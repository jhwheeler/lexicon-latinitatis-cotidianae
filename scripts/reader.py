"""reader.html (Jack, 28 December 2026: «ita!», to Claude's proposal): a Latin text of the reader's own, pasted or
typed, whose words open their entries at a tap. src/reader.js reads it on the device; nothing is sent anywhere.

assets/reader-data.js has every Latin word that has a page: a line to each, its columns parted by "|": the head, the
slug of its page (nothing where the head without its macrons gives it), its dictionary form (nothing where that is the
head), what it means, how common it is (its count in the frequency list), its stems by their class of endings, and the
forms the stems do not reach. The stems and the endings are the linker's (FormIndex), folded as the search folds.
"""
import json

LONGEST = 110           # of a word's meaning, in signs


def _meanings(info, b):
    """What a word means, the plainest first: the senses of its table, where it has one, and then the glosses of the
    entries it answers, those it is the first word of before the others."""
    tables = info.get('senses', {})
    said = [b.plain(sense['gloss']) for n in sorted(tables) for sense in tables[n]['senses'][:3]]
    order = lambda use: (use[1]['status'] != 'recommended', b.ordered_terms(use[0])[0] is not use[1], 'sense' in use[0], len(use[0]['english']))
    for record, term in sorted(info['uses'], key=order):
        said.append(b.plain(term.get('gloss') or record['english']))
    return list(dict.fromkeys(said))


def script(site, b):
    index, words, classes, other = site['forms'], [], set(), {}
    for bare, found in index.other.items():
        for _, head in found:
            other.setdefault(head, set()).add(b.uv_fold(bare))
    for head, info in sorted(site['words'].items()):
        if b._SAYING.search(head) or '|' in head:
            continue
        bare = b.uv_fold(b.bare_key(head))
        stems = sorted(index.paradigm.get(head, ()))
        classes |= {cls for cls, _ in stems}
        said = ''
        for meaning in _meanings(info, b):
            if said and len(said) + len(meaning) + 2 > LONGEST:
                break
            said += ('; ' if said else '') + meaning
        shown = '; '.join(dict.fromkeys(info.get('shown') or [head]))
        words.append('|'.join(cell.replace('|', '/').replace('\n', ' ') for cell in (
            head, '' if info['slug'] == b.fold(head) else info['slug'], '' if shown == head else shown, said[:200],
            str(index.count(head)[1] if index.count(head)[0] or index.count(head)[1] > index.floor else 0),
            ' '.join(f'{cls}:{b.uv_fold(stem)}' for cls, stem in stems), ' '.join(sorted(other.get(head, set()) - {bare})))))
    data = {'words': '\n'.join(words),
            'endings': {cls: ' '.join(sorted({b.uv_fold(ending) or '-' for ending in b._LINK_ENDINGS[cls]})) for cls in sorted(classes)}}
    return 'window.readerData = ' + json.dumps(data, ensure_ascii=False, separators=(',', ':')) + ';\n'


def page(b):
    """The page's English is Claude's, for Jack's review."""
    return b.page_shell(f'Read a Latin text · {b.SITE_NAME}',
                        'Paste a Latin text, with or without macrons, and tap any word for its meaning, its dictionary form, and the form it stands in.',
                        'reader.html', '',
                        '<h1 class="page-title">Read a Latin text</h1><p class="lq-title"><span lang="la">Lēctiō</span></p>'
                        '<p class="lead">Paste or type a Latin text, with or without macrons, and tap a word: its meaning, its dictionary form, and the form it stands in.</p>'
                        '<p class="noscript-note">This page needs JavaScript. Without it, look a word up among <a href="latin.html">the Latin words</a>, or read '
                        '<a href="texts.html">a poem or a prayer</a> whose words are links.</p>'
                        '<div id="reader" class="rd" hidden><form id="rd-form"><textarea id="rd-in" lang="la" rows="6" autocapitalize="sentences" autocomplete="off" '
                        'spellcheck="false" aria-label="Your Latin text"></textarea><p class="rd-row"><button type="submit" class="rd-go">Read</button>'
                        '<button type="button" id="rd-example">Give me an example</button><span id="rd-status" role="status" aria-live="polite"></span></p></form>'
                        '<div id="rd-text" class="rd-text" lang="la" hidden></div>'
                        '<p class="rd-row" id="rd-after" hidden><button type="button" id="rd-edit">Change the text</button></p>'
                        '<p class="rd-keep">The text stays on your device and is sent nowhere.</p></div>'
                        '<section id="rd-card" class="rd-card" aria-label="The word" aria-live="polite" hidden></section>',
                        scripts=('reader',))
