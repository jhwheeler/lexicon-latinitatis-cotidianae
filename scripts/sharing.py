"""What a link to a page of the site shows where it is pasted (WhatsApp, Discord, and the like): the
Open Graph tags in the head of every page, and the one picture they name.

Jack, 24 December 2026: "Bonum cōnsilium est titulum et imāginem nexuum facere". What the tags say is
Claude's choice, for Jack to judge. The builder calls `tag` once, when every page is written; the
tags stand after the page's canonical link, which every page has, and say what is at that address:

- an entry (c/): the English headword with its first Latin term in dictionary form ("hiccup: singultus,
  singultūs m."), then its sense and gloss, its other words, and an example that has the answer in it;
- a Latin word (l/): its dictionary form, then its senses;
- a game: its English title with its Latin name, and the line that says what one does in it;
- any other page: its own title and description.

The title leaves out the site's name, which has a tag of its own. An example that names the
character of the readers is passed over: outside its entry nothing says that he is one.
"""
import re
from html import escape, unescape

IMAGE = 'share.png'          # src/share.png, drawn by scripts/make_share_image.mjs
IMAGE_SIZE = (1200, 630)
IMAGE_ALT = 'Latīnē dīcitur, Lexicon Latīnitātis Cotīdiānae: English–Latin dictionary of everyday life'
LONGEST = 200                # characters of a description: about what the apps show before they cut it

_CHARACTER = re.compile(r'\bTheo(?:d[oō]r|\b)')
_CANONICAL = re.compile(r'<link rel="canonical" href="([^"]*)">\n')
_TITLE = re.compile(r'<title>(.*?)</title>', re.S)
_DESCRIPTION = re.compile(r'<meta name="description" content="([^"]*)">')


def joined(name, answer):
    """"hiccup: singultus", but "how are you? Quid agis?": a mark that ends the name is stop enough."""
    return f'{name}{" " if name[-1] in "?!.…" else ": "}{answer}'


def sentence(text):
    text = text.strip()
    return text[:1].upper() + text[1:] + ('' if re.search(r'[.?!…][”’»)]*$', text) else '.')


def shortened(text, longest=LONGEST):
    """The text, cut after a whole word where it is too long."""
    return text if len(text) <= longest else text[:longest].rsplit(' ', 1)[0].rstrip(' ,;:.–—') + '…'


def of_record(record, site, b):
    """An entry's title and description."""
    terms = b.ordered_terms(record)
    main, name = terms[0], record['english']
    parts = [sentence(record['sense'])] if 'sense' in record else []
    gloss = main.get('gloss', '').strip()
    if gloss and gloss.lower() not in (name.lower(), record.get('sense', '').lower()):
        parts.append(sentence(gloss))
    if main['period'] == 'ours':
        parts.append('Our formation.')
    others = list(dict.fromkeys(b.term_head(term['latin']) for term in terms[1:] if term['status'] != 'avoid'))[:3]
    if others:
        listed = ', '.join(others)
        parts.append('Also ' + listed + ('' if listed[-1] in '.?!…' else '.'))
    said = ' '.join(parts)
    phrases = [p for p in record.get('phrases', []) if not _CHARACTER.search(p['latin'] + ' ' + p['english'])
               and len(said) + len(p['latin']) + len(p['english']) + 5 <= LONGEST]
    if phrases:
        answers = b.answer_test(main, site['answer_forms'])
        example = next((p for p in phrases if answers(b.example_words(p['latin']))), None)
        if example:
            parts.append(f'“{example["latin"]}” {sentence(example["english"])}')
    if len(' '.join(parts)) < 60:
        parts.append('From an English–Latin dictionary of everyday life.')
    return joined(name, main['latin']), ' '.join(parts)


def of_word(info):
    """A Latin word's title and description, as render_word_page left them."""
    said = 'Latin word: ' + '; '.join(info['meanings'])
    return ' · '.join(info['shown']), said + ('' if re.search(r'[.?!…]”?$', said) else '.')


def tag(outputs, site, games, b):
    """Put the tags into every page of `outputs`."""
    words = {info['slug']: info for info in site['words'].values()}
    lines = {game['file']: (joined(game['english'], game['name']), game['line']) for game in games}
    for path, page in outputs.items():
        if not path.endswith('.html'):
            continue
        found = _CANONICAL.search(page)
        b.require(found, f'{path} has no canonical link, after which the tags of a shared link stand')
        address = found[1]
        there = address[len(b.SITE_URL):]
        folder, _, name = there.rpartition('/')
        if folder == 'c':
            title, description = of_record(site['records'][name[:-5]], site, b)
        elif folder == 'l':
            title, description = of_word(words[name[:-5]])
        elif there in lines:
            title, description = lines[there]
        else:
            title = unescape(_TITLE.search(page)[1]).removesuffix(' · ' + b.SITE_NAME)
            description = unescape(_DESCRIPTION.search(page)[1])
        tags = (('og:site_name', b.SITE_NAME), ('og:type', 'article' if folder in ('c', 'l') else 'website'),
                ('og:url', address), ('og:title', title), ('og:description', shortened(b.plain(description))),
                ('og:image', b.SITE_URL + IMAGE), ('og:image:width', IMAGE_SIZE[0]), ('og:image:height', IMAGE_SIZE[1]),
                ('og:image:alt', IMAGE_ALT))
        text = ''.join(f'<meta property="{key}" content="{escape(str(value))}">\n' for key, value in tags)
        outputs[path] = page[:found.end()] + text + '<meta name="twitter:card" content="summary_large_image">\n' + page[found.end():]
