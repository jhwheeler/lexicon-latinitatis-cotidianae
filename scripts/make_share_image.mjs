// Draws the picture that a link to the site shows where it is pasted (src/share.png, 1200 by 630; the
// tags that name it are written by scripts/sharing.py): the site's name, what it is, and two entries
// from the lexicon's own data, in the site's serif, in ink and red on paper. Some apps show the middle
// square only, so everything that matters stands inside the central 630 by 630.
// Run from the repository root after `npm ci`: node scripts/make_share_image.mjs
// The design is Claude's, for Jack to judge; of the words he chose for the front page two are shown.
import { chromium } from 'playwright';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const face = (file, weight, style) => `@font-face { font-family: L; font-weight: ${weight}; font-style: ${style};
  src: url(data:font/woff2;base64,${readFileSync(`${root}src/fonts/${file}.woff2`).toString('base64')}); }`;
const entry = id => {
  const record = JSON.parse(readFileSync(`${root}data/concepts/${id}.json`, 'utf-8'));
  const latin = record.terms.find(term => term.status === 'recommended').latin, comma = latin.indexOf(',');
  return `<p><span>${record.english}</span><b>${comma < 0 ? latin : latin.slice(0, comma)}</b></p>`;
};
const browser = await chromium.launch({
  executablePath: process.env.LEXICON_CHROMIUM_EXECUTABLE || undefined,
  args: JSON.parse(process.env.LEXICON_CHROMIUM_ARGS || '[]')
});
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.setContent(`<!doctype html><meta charset="utf-8"><style>
  ${face('lexicon-serif-400', 400, 'normal')} ${face('lexicon-serif-700', 700, 'normal')}
  * { margin: 0; }
  body { width: 1200px; height: 630px; overflow: hidden; background: #ffffff; color: #141414; font-family: L; text-align: center; }
  main { width: 610px; margin: 0 auto; padding-top: 78px; }
  h1 { font: 700 99px/1.1 L; white-space: nowrap; }
  h2 { margin-top: 10px; color: #b0171f; font: 400 38px/1.2 L; font-variant-caps: small-caps; letter-spacing: .03em; white-space: nowrap; }
  h3 { margin-top: 20px; font: 400 35px/1.2 L; }
  hr { height: 5px; margin: 32px 0 20px; border: 0; background: #b0171f; }
  p { padding: 7px 0; font: 400 41px/1.2 L; white-space: nowrap; }
  p b { margin-left: .5em; font-size: 1.12em; }
</style><main lang="la"><h1>Latīnē dīcitur</h1><h2>Lexicon Latīnitātis Cotīdiānae</h2><h3 lang="en">English–Latin dictionary<br>of everyday life</h3><hr>
${entry('hiccup')}${entry('the-day-after-tomorrow')}</main>`);
await page.evaluate(() => document.fonts.ready);
const over = await page.evaluate(() => [...document.querySelectorAll('h1, h2, h3, p')]
  .filter(n => n.scrollWidth > n.clientWidth || n.getBoundingClientRect().bottom > 600).map(n => `${n.textContent} (${n.scrollWidth} wide, to ${Math.round(n.getBoundingClientRect().bottom)})`));
if (over.length) throw new Error('Wider or lower than the middle square allows: ' + over.join('; '));
await page.screenshot({ path: root + 'src/share.png' });
await browser.close();
