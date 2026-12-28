"""The forms of a word, in full, for the table on a Latin word's page (Jack, 28 December 2026).

paradigm(latin, grammar) takes a term's dictionary form ("lexicon, lexicī n.") and gives its forms
as blocks of tables, or nothing where the dictionary form does not say how the word inflects: no
table is better than a wrong one. Every form is made by rule from the parts the dictionary form
gives, so a macron wrong there is wrong here; the words that keep no rule are written out.

A table: {'title', 'heads' (the columns), 'rows' ([label, cell, …]), 'group' (Active, Passive, …
or nothing)}; a paradigm: {'tables': […], 'note': a line under them or nothing}. scripts/paradigm_check.py
compares the tables with the forms found in the authors.
"""

import re

_SHORT = dict(zip('āēīōūȳ', 'aeiouy'))
CASES = ('Nom.', 'Gen.', 'Dat.', 'Acc.', 'Abl.')
NUMBERS = ('Singular', 'Plural')
NONE = '—'


def _syllables(word):
    text = re.sub(r'qu', 'q', word.lower())
    text = re.sub(r'(?<=g)u(?=[aeiouāēīōū])', '', re.sub(r'ae|oe|au|eu(?=[^ms]|s$)', 'a', text))
    return len(re.findall(r'[aeiouyāēīōūȳëï]', text))


# Nouns ------------------------------------------------------------------------------------------
_NOUN = re.compile(r'^(?P<head>[^\s,]+), (?P<gen>-?[^\s,]+)(?: or [^\s,]+)? (?P<gender>[mfnc])\.(?:\s*(?:/|or)\s*[mfnc]\.)?(?P<pl> pl\.)?$')

# The third declension's genitive plural in -ium where the rules below would give -um, and the reverse.
_IUM = set('nix faux līs mās glīs mūs fraus dōs cōs imber ūter venter linter Quirīs optimās nostrās carō'.split())
_UM = set('canis juvenis vātēs senex pānis sēdēs apis volucris ambāgēs struēs parēns pater māter frāter accipiter lynx '
          'sphīnx Arabs gigās elephās horīzōn'.split())
_IM_I = set('sitis tussis vīs būris rāvis Tiberis secūris cannabis sināpis Albis Tigris Tamesis Hispalis'.split())           # sitim, sitī
_IM_BOTH = set('febris puppis turris restis pelvis'.split())                                        # turrim (turrem), turrī (turre)
_ABL_BOTH = set('ignis nāvis clāvis cīvis amnis imber avis classis fīnis orbis unguis fūstis messis strigilis sēmentis'.split())
_UBUS = {'tribus': 1, 'partus': 1, 'artus': 1, 'arcus': 1, 'lacus': 1, 'specus': 1, 'quercus': 1, 'acus': 1, 'portus': 2, 'verū': 2}
_FIFTH_BOTH = {'aciēs', 'effigiēs', 'faciēs', 'glaciēs', 'seriēs', 'speciēs', 'spēs', 'ēluviēs'}
# The names of peoples, which have a plural in the table; other names have the singular only.
_PEOPLES = set('Albānus Anglus Arabs Batāvus Bavarus Belga Bohēmus Britannus Bulgarus Camber Chrīstiānus Croāta Danus Flander Gallus '
               'Germānus Graecus Hungarus Indus Macedo Maurus Normannus Norvegus Olympionīcēs Pakistanus Persa Pharisaeus Poenus Rōmānus '
               'Russus Samarītānus Scōtus Suecus Thrāx'.split())

_WRITTEN = {   # head: (singular, plural), each nom. gen. dat. acc. abl., or None
    'vīs': ('vīs — — vim vī', 'vīrēs vīrium vīribus vīrēs vīribus'),
    'bōs': ('bōs bovis bovī bovem bove', 'bovēs boum bōbus/būbus bovēs bōbus/būbus'),
    'sūs': ('sūs suis suī suem sue', 'suēs suum suibus/subus suēs suibus/subus'),
    'Juppiter': ('Juppiter Jovis Jovī Jovem Jove', None),
    'Jēsūs': ('Jēsūs Jēsū Jēsū Jēsum Jēsū', None),
    'deus': ('deus deī deō deum deō', 'dī/deī deōrum/deum dīs/deīs deōs dīs/deīs'),
    'plūs': ('plūs plūris — plūs plūre', 'plūra plūrium plūribus plūra plūribus'),
    'pār': ('pār paris parī pār parī', 'paria parium paribus paria paribus'),
    'domus': ('domus domūs domuī/domō domum domō', 'domūs domōrum/domuum domibus domōs/domūs domibus'),
    'senex': ('senex senis senī senem sene', 'senēs senum senibus senēs senibus'),
    'iter': ('iter itineris itinerī iter itinere', 'itinera itinerum itineribus itinera itineribus'),
    'vās': ('vās vāsis vāsī vās vāse', 'vāsa vāsōrum vāsīs vāsa vāsīs'),
    'nēmō': ('nēmō nūllīus nēminī nēminem nūllō', None),
    'āēr': ('āēr āëris āërī āëra/āërem āëre', None),
    'aethēr': ('aethēr aetheris aetherī aethera/aetherem aethere', None),
    'rēspūblica': ('rēspūblica reīpūblicae reīpūblicae rempūblicam rēpūblicā', 'rēspūblicae rērumpūblicārum rēbuspūblicīs rēspūblicās rēbuspūblicīs'),
    'jūsjūrandum': ('jūsjūrandum jūrisjūrandī jūrījūrandō jūsjūrandum jūrejūrandō', None),
    'paterfamiliās': ('paterfamiliās patrisfamiliās patrīfamiliās patremfamiliās patrefamiliās',
                      'patrēsfamiliās patrumfamiliās patribusfamiliās patrēsfamiliās patribusfamiliās'),
    'māterfamiliās': ('māterfamiliās mātrisfamiliās mātrīfamiliās mātremfamiliās mātrefamiliās',
                      'mātrēsfamiliās mātrumfamiliās mātribusfamiliās mātrēsfamiliās mātribusfamiliās'),
}


def _alternatives(cell):
    return cell.replace('/', ', ')


_LOCATIVE = {'domus': 'domī', 'humus': 'humī', 'rūs': 'rūrī'}


def _noun_table(sing, plur, voc=None):
    table = _noun_rows(sing, plur, voc)
    if sing and sing[0] in _LOCATIVE:
        table['rows'].append(['Loc.', _LOCATIVE[sing[0]]] + ([NONE] if plur else []))
    return table


def _noun_rows(sing, plur, voc):
    if sing and plur:
        rows = [[c, _alternatives(s), _alternatives(p)] for c, s, p in zip(CASES, sing, plur)]
        if voc:
            rows.append(['Voc.', voc, plur[0].split('/')[0]])
        return {'title': '', 'heads': list(NUMBERS), 'rows': rows}
    one = sing or plur
    rows = [[c, _alternatives(s)] for c, s in zip(CASES, one)]
    if voc:
        rows.append(['Voc.', voc])
    return {'title': '', 'heads': [NUMBERS[0] if sing else NUMBERS[1]], 'rows': rows}


def _third(head, gen, neuter):
    """The third declension from its nominative and genitive singular."""
    stem = gen[:-2]
    pure = neuter and (head.endswith(('e', 'al')) or head.endswith('ar') and stem.endswith('ār')) and not head.endswith('ēr')
    same = _syllables(head) == _syllables(gen)
    cluster = bool(re.search(r'(?:[bcdfgklmnpqrstvx]{2}|x)$', re.sub(r'(?:qu|ch|ph|th|rh)$', 'q', stem))) and not stem.endswith(('tr', 'br', 'cr', 'dr', 'gr'))
    if neuter:
        if head.endswith('ma') and stem.endswith('mat'):
            return ([head, gen, stem + 'ī', head, stem + 'e'], [stem + 'a', stem + 'um', stem + 'īs/' + stem + 'ibus', stem + 'a', stem + 'īs/' + stem + 'ibus'])
        if pure:
            abl = stem + 'ī/' + stem + 'e' if head == 'rēte' else stem + 'ī'
            return [head, gen, stem + 'ī', head, abl], [stem + 'ia', stem + 'ium', stem + 'ibus', stem + 'ia', stem + 'ibus']
        um = 'ium' if head == 'os' and stem == 'oss' else 'um'
        return [head, gen, stem + 'ī', head, stem + 'e'], [stem + 'a', stem + um, stem + 'ibus', stem + 'a', stem + 'ibus']
    greek = head == gen and re.search(r'(?:[aeiouyāēīōūȳ]s|[xl]l?y?s)is$', head) and head not in ('messis', 'vīsis') and not head.endswith(('nsis', 'ssis'))
    um = 'um' if head in _UM else 'ium' if head in _IUM or (same and head.endswith(('is', 'ēs'))) or cluster else 'um'
    acc, abl = stem + 'em', stem + 'e'
    if head in _IM_I or greek or head.endswith('polis'):
        acc, abl = stem + 'im', stem + 'ī'
    elif head in _IM_BOTH:
        acc, abl = f'{stem}im/{stem}em', f'{stem}ī/{stem}e'
    elif head in _ABL_BOTH:
        abl = f'{stem}e/{stem}ī'
    return ([head, gen, stem + 'ī', acc, abl],
            [stem + 'ēs', stem + um, stem + 'ibus', stem + 'ēs' + (f'/{stem}īs' if um == 'ium' else ''), stem + 'ibus'])


def _plural_noun(head, gen, neuter):
    if head.endswith('ae') and gen == head[:-2] + 'ārum':
        s = head[:-2]
        return [head, gen, s + 'īs', s + 'ās', s + 'īs']
    if head.endswith('ī') and gen in (head[:-1] + 'ōrum', head[:-1] + 'um'):
        s = head[:-1]
        return [head, gen, s + 'īs', s + 'ōs', s + 'īs']
    if head.endswith('a') and gen == head[:-1] + 'ōrum':
        s = head[:-1]
        return [head, gen, s + 'īs', head, s + 'īs']
    if head.endswith('ūs') and gen == head[:-2] + 'uum':
        s = head[:-2]
        return [head, gen, s + ('ubus' if s in ('art',) else 'ibus'), head, s + ('ubus' if s in ('art',) else 'ibus')]
    if head.endswith('ēs') and gen in (head[:-2] + 'um', head[:-2] + 'ium'):
        s = head[:-2]
        return [head, gen, s + 'ibus', head + (f'/{s}īs' if gen.endswith('ium') else ''), s + 'ibus']
    if neuter and head.endswith('ia') and gen in (head[:-1] + 'um', head[:-1] + 'ōrum'):
        s = head[:-2]
        return [head, gen, s + 'ibus', head, s + 'ibus'] if gen.endswith('ium') else None
    if neuter and head.endswith('a') and gen in (head[:-1] + 'um', head[:-1] + 'ium'):
        s = head[:-1]
        return [head, gen, s + 'ibus', head, s + 'ibus']
    return None


def _noun(head, gen, gender, plural):
    if head in _WRITTEN:
        sing, plur = _WRITTEN[head]
        if gen == dict(vās='vāsis', plūs='plūris', pār='paris').get(head, gen) and (head != 'pār' or gender == 'n'):
            return _noun_table(sing.split(), plur.split() if plur else None)
    neuter = gender == 'n'
    if gen.startswith('-'):
        gen = (head[:-2] if head.endswith(('us', 'um', 'on')) else head) + gen[1:]
    if plural or head.endswith(('ae', 'ī', 'a', 'ēs')) and re.search(r'(?:ārum|ōrum|um)$', gen):
        found = _plural_noun(head, gen, neuter)
        return _noun_table(None, found) if found else None
    sing = plur = voc = None
    if head.endswith('a') and gen == head + 'e':
        s = head[:-1]
        sing = [head, gen, gen, s + 'am', s + 'ā']
        dat = f'{s}īs/{s}ābus' if head in ('fīlia', 'dea') else s + 'īs'
        plur = [gen, s + 'ārum', dat, s + 'ās', dat]
    elif head.endswith('ē') and gen == head + 's':                      # Greek: Daphnē, Daphnēs
        s = head[:-1]
        sing, plur = [head, gen, s + 'ae', s + 'ēn', head], [s + 'ae', s + 'ārum', s + 'īs', s + 'ās', s + 'īs']
    elif head.endswith(('ās', 'ēs')) and gen == head[:-2] + 'ae' and gender in 'mc':
        s, v = head[:-2], head[-2]
        sing = [head, gen, gen, s + ('am' if v == 'ā' else 'ēn'), s + ('ā' if v == 'ā' else 'ē')]
        plur, voc = [gen, s + 'ārum', s + 'īs', s + 'ās', s + 'īs'], s + ('ā' if v == 'ā' else 'ē')
    elif gen.endswith('ī') and not head.endswith('ēs'):
        s = gen[:-1]
        if head.endswith('ius') and gen == head[:-2] + 'ī':
            s = head[:-2]
        elif head.endswith(('ius', 'ium')) and gen == head[:-3] + 'ī':
            s = head[:-2]
        if neuter and head.endswith('us') and head[:-2] == s:           # vulgus, vīrus, pelagus
            return _noun_table([head, gen, s + 'ō', head, s + 'ō'], None)
        if neuter and head in (s + 'um', s + 'on'):
            sing, plur = [head, gen, s + 'ō', head, s + 'ō'], [s + 'a', s + 'ōrum', s + 'īs', s + 'a', s + 'īs']
        elif not neuter and (head in (s + 'us', s + 'os') or head.endswith(('er', 'ir')) and (s == head or s == head[:-2] + 'r')):
            sing = [head, gen, s + 'ō', s + ('on' if head.endswith('os') and not s.endswith(('v', 'u')) else 'um'), s + 'ō']
            plur = [s + 'ī', s + 'ōrum', s + 'īs', s + 'ōs', s + 'īs']
            if head.endswith('us'):
                voc = (head if head == 'Deus' else s[:-1] + 'ī' if (head == 'fīlius' or head[0].isupper()) and s.endswith('i') else None if s.endswith('i') else s + 'e')
    elif gen.endswith('ūs') and head in (gen[:-2] + 'us', gen[:-2] + 'ū'):
        s = gen[:-2]
        b = {None: s + 'ibus', 1: s + 'ubus', 2: f'{s}ibus/{s}ubus'}[_UBUS.get(head)]
        if neuter:
            sing, plur = [head, gen, head, head, head], [s + 'ua', s + 'uum', b, s + 'ua', b]
        else:
            sing, plur = [head, gen, s + 'uī', s + 'um', s + 'ū'], [gen, s + 'uum', b, gen, b]
    elif head.endswith('ēs') and gen in (head[:-2] + 'ēī', head[:-2] + 'eī'):
        s = head[:-2]
        sing = [head, gen, gen, s + 'em', s + 'ē']
        plur = ([head, s + 'ērum', s + 'ēbus', head, s + 'ēbus'] if head in ('rēs', 'diēs')
                else [head, NONE, NONE, head, NONE] if head in _FIFTH_BOTH else None)
    elif gen.endswith('is') and len(gen) > 3:
        if head[0].lower() != gen[0].lower():
            return None
        sing, plur = _third(head, gen, neuter)
    else:
        return None
    if not sing:
        return None
    # The name of a place, a feast, or one person is not put in the plural; the name of a people is.
    if head[0].isupper() and head not in _PEOPLES:
        plur = None
    return _noun_table(sing, plur, voc)


# Adjectives and pronouns ---------------------------------------------------------------------------
GENDERS = ('Masc.', 'Fem.', 'Neut.')
_PRONOMINAL = {'ūnus': 'ūnīus ūnī', 'sōlus': 'sōlīus sōlī', 'tōtus': 'tōtīus tōtī', 'ūllus': 'ūllīus ūllī', 'nūllus': 'nūllīus nūllī',
               'alter': 'alterīus alterī', 'uter': 'utrīus utrī', 'neuter': 'neutrīus neutrī', 'uterque': None}
_E_UM = set('vetus pauper prīnceps superstes sōspes compos dēses reses pūbes impūbes impūbēs caelebs dīves particeps jūnior senior'.split())  # abl. -e, gen. pl. -um
_I_UM = set('memor immemor inops vigil supplex ūber dēgener cicur'.split())                                       # abl. -ī, gen. pl. -um


def _adjective_tables(sing, plur):
    tables = []
    for title, rows in (('Singular', sing), ('Plural', plur)):
        if rows:
            tables.append({'title': title, 'heads': list(GENDERS),
                           'rows': [[c] + [_alternatives(x) for x in r] for c, r in zip(CASES, rows)]})
    return tables


def _a12(masc, stem, pronominal=None, only=None):
    gen, dat = pronominal.split() if pronominal else (None, None)
    sing = [[masc, stem + 'a', stem + 'um'], [gen] * 3 if gen else [stem + 'ī', stem + 'ae', stem + 'ī'],
            [dat] * 3 if dat else [stem + 'ō', stem + 'ae', stem + 'ō'], [stem + 'um', stem + 'am', stem + 'um'],
            [stem + 'ō', stem + 'ā', stem + 'ō']]
    plur = [[stem + 'ī', stem + 'ae', stem + 'a'], [stem + 'ōrum', stem + 'ārum', stem + 'ōrum'], [stem + 'īs'] * 3,
            [stem + 'ōs', stem + 'ās', stem + 'a'], [stem + 'īs'] * 3]
    return _adjective_tables(None if only == 'pl' else sing, None if only == 'sg' else plur)


def _a3(masc, fem, neut, stem, abl='ī', um='ium', only=None):
    a = 'ia' if um == 'ium' else 'a'
    e, neuter_plural = stem + 'ēs', stem + a
    acc = f'{e}/{stem}īs' if um == 'ium' else e
    ablative = '/'.join(stem + x for x in abl.split('/'))
    sing = [[masc, fem, neut], [stem + 'is'] * 3, [stem + 'ī'] * 3, [stem + 'em', stem + 'em', neut], [ablative] * 3]
    plur = [[e, e, neuter_plural], [stem + um] * 3, [stem + 'ibus'] * 3, [acc, acc, neuter_plural], [stem + 'ibus'] * 3]
    return _adjective_tables(None if only == 'pl' else sing, plur)


def _grid(sing, plur=None):
    """Written-out tables: rows parted by |, cells by spaces."""
    return _adjective_tables([r.split() for r in sing.split('|')] if sing else None, [r.split() for r in plur.split('|')] if plur else None)


_PRONOUNS = {
    'is': ('is ea id|ejus ejus ejus|eī eī eī|eum eam id|eō eā eō', 'iī/eī eae ea|eōrum eārum eōrum|iīs/eīs iīs/eīs iīs/eīs|eōs eās ea|iīs/eīs iīs/eīs iīs/eīs'),
    'hic': ('hic haec hoc|hujus hujus hujus|huic huic huic|hunc hanc hoc|hōc hāc hōc', 'hī hae haec|hōrum hārum hōrum|hīs hīs hīs|hōs hās haec|hīs hīs hīs'),
    'ille': ('ille illa illud|illīus illīus illīus|illī illī illī|illum illam illud|illō illā illō', 'illī illae illa|illōrum illārum illōrum|illīs illīs illīs|illōs illās illa|illīs illīs illīs'),
    'iste': ('iste ista istud|istīus istīus istīus|istī istī istī|istum istam istud|istō istā istō', 'istī istae ista|istōrum istārum istōrum|istīs istīs istīs|istōs istās ista|istīs istīs istīs'),
    'ipse': ('ipse ipsa ipsum|ipsīus ipsīus ipsīus|ipsī ipsī ipsī|ipsum ipsam ipsum|ipsō ipsā ipsō', 'ipsī ipsae ipsa|ipsōrum ipsārum ipsōrum|ipsīs ipsīs ipsīs|ipsōs ipsās ipsa|ipsīs ipsīs ipsīs'),
    'īdem': ('īdem eadem idem|ejusdem ejusdem ejusdem|eīdem eīdem eīdem|eundem eandem idem|eōdem eādem eōdem',
             'īdem/eīdem eaedem eadem|eōrundem eārundem eōrundem|īsdem/eīsdem īsdem/eīsdem īsdem/eīsdem|eōsdem eāsdem eadem|īsdem/eīsdem īsdem/eīsdem īsdem/eīsdem'),
    'quī': ('quī quae quod|cujus cujus cujus|cui cui cui|quem quam quod|quō quā quō', 'quī quae quae|quōrum quārum quōrum|quibus quibus quibus|quōs quās quae|quibus quibus quibus'),
    'alius': ('alius alia aliud|alterīus alterīus alterīus|aliī aliī aliī|alium aliam aliud|aliō aliā aliō', 'aliī aliae alia|aliōrum aliārum aliōrum|aliīs aliīs aliīs|aliōs aliās alia|aliīs aliīs aliīs'),
    'uterque': ('uterque utraque utrumque|utrīusque utrīusque utrīusque|utrīque utrīque utrīque|utrumque utramque utrumque|utrōque utrāque utrōque', None),
    'quīdam': ('quīdam quaedam quiddam/quoddam|cujusdam cujusdam cujusdam|cuidam cuidam cuidam|quendam quandam quiddam/quoddam|quōdam quādam quōdam',
               'quīdam quaedam quaedam|quōrundam quārundam quōrundam|quibusdam quibusdam quibusdam|quōsdam quāsdam quaedam|quibusdam quibusdam quibusdam'),
    'duo': (None, 'duo duae duo|duōrum duārum duōrum|duōbus duābus duōbus|duōs/duo duās duo|duōbus duābus duōbus'),
    'ambō': (None, 'ambō ambae ambō|ambōrum ambārum ambōrum|ambōbus ambābus ambōbus|ambōs ambās ambō|ambōbus ambābus ambōbus'),
    'trēs': (None, 'trēs trēs tria|trium trium trium|tribus tribus tribus|trēs trēs tria|tribus tribus tribus'),
}
_TWO = {   # two columns: heads, rows
    'quis': (('Who', 'What'), 'quis quid|cujus cujus|cui cui|quem quid|quō quō'),
    'aliquis': (('Someone', 'Something'), 'aliquis aliquid|alicujus alicujus|alicui alicui|aliquem aliquid|aliquō aliquō'),
    'quisquam': (('Anyone', 'Anything'), 'quisquam quicquam|cujusquam cujusquam|cuiquam cuiquam|quemquam quicquam|quōquam quōquam'),
    'quisque': (('Each person', 'Each thing'), 'quisque quidque|cujusque cujusque|cuique cuique|quemque quidque|quōque quōque'),
}
_PERSONAL = {'ego': 'ego meī mihi mē mē', 'tū': 'tū tuī tibi tē tē', 'nōs': 'nōs nostrī/nostrum nōbīs nōs nōbīs',
             'vōs': 'vōs vestrī/vestrum vōbīs vōs vōbīs', 'suī': '— suī sibi sē/sēsē sē/sēsē', 'sē': '— suī sibi sē/sēsē sē/sēsē'}


def _adjective(parts):
    head = parts[0]
    if len(parts) == 3:
        _, fem, neut = parts
        if fem == '-a' and neut == '-um' and head.endswith('us'):
            fem, neut = head[:-2] + 'a', head[:-2] + 'um'
        if fem.endswith('a') and neut == fem[:-1] + 'um' and (head == fem[:-1] + 'us' or head.endswith(('er', 'ur'))):
            if head in ('ūnus', 'sōlus', 'tōtus', 'ūllus', 'nūllus', 'alter', 'uter', 'neuter'):
                return _a12(head, fem[:-1], _PRONOMINAL[head])
            return _a12(head, fem[:-1])
        if (head.endswith('er') or head == fem) and fem.endswith('is') and neut == fem[:-2] + 'e':
            return _a3(head, fem, neut, fem[:-2])
        if head.endswith('ī') and fem == head[:-1] + 'ae' and neut == head[:-1] + 'a':
            return _a12(head, head[:-1], only='pl')
        return None
    if len(parts) == 2:
        other = parts[1]
        if head.endswith('is') and other == head[:-2] + 'e':
            return _a3(head, head, other, head[:-2])
        if head.endswith('or') and other == head[:-2] + 'us':
            return _a3(head, head, other, head[:-2] + 'ōr', 'e', 'um')
        if head.endswith(('plūrēs', 'iōrēs')) and other == head[:-2] + 'a':
            if head.endswith('iōrēs'):
                return _a3('', '', '', head[:-2], 'e', 'um', only='pl')
            t = _a3('', '', '', head[:-2], 'e', 'ium', only='pl')
            t[0]['rows'][0][3] = t[0]['rows'][3][3] = other
            return t
        if head.endswith('ēs') and other == head[:-2] + 'ia':
            return _a3('', '', '', head[:-2], only='pl')
        if other.endswith('is') and head[:2].lower() == other[:2].lower() and head.endswith(('x', 'ns', 'r', 's', 'l')):
            stem = other[:-2]
            if head in ('jūnior', 'senior'):            # said of people only: no neuter
                tables = _a3(head, head, NONE, stem, 'e', 'um')
                for case in (0, 3):
                    tables[1]['rows'][case][3] = NONE
                return tables
            if head in _E_UM or head.endswith('pēs'):
                return _a3(head, head, head, stem, 'e', 'um')
            if head in _I_UM or head.endswith('color'):
                return _a3(head, head, head, stem, 'ī', 'um')
            return _a3(head, head, head, stem, 'ī/e' if head.endswith('ns') else 'ī')
    return None


# Verbs --------------------------------------------------------------------------------------------
def _act(base, first='m'):
    """The six persons on a base in a long vowel: amābā- gives amābam, amābās, amābat …"""
    s = base[:-1] + _SHORT[base[-1]]
    return [s + first, base + 's', s + 't', base + 'mus', base + 'tis', s + 'nt']


def _pas(base):
    s = base[:-1] + _SHORT[base[-1]]
    return [s + 'r', f'{base}ris/{base}re', base + 'tur', base + 'mur', base + 'minī', s + 'ntur']


def _present(kind, s):
    """The present system of a regular verb on its stem: am-, mon-, reg-, cap-, aud-, d- (dare)."""
    f = {}
    if kind in ('v1', 'dare'):
        a, short = ('ā', 'a')
        f['pres'] = [s + 'ō', s + 'ās', s + 'at', s + 'āmus', s + 'ātis', s + 'ant']
        f['presp'] = [s + 'or', f'{s}āris/{s}āre', s + 'ātur', s + 'āmur', s + 'āminī', s + 'antur']
        f['impf'], f['subj'], f['fut'] = s + 'ābā', s + 'ē', s + 'āb'
        f['inf'], f['infp'], f['imp'], f['impl'], f['impp'], f['impplp'] = s + 'āre', s + 'ārī', s + 'ā', s + 'āte', s + 'āre', s + 'āminī'
        f['part'], f['ger'] = s + 'āns', s + 'and'
        f['partgen'] = s + 'antis'
        f['futimp'] = [s + 'ātō', s + 'ātōte', s + 'antō']
    elif kind == 'v2':
        f['pres'] = [s + 'eō', s + 'ēs', s + 'et', s + 'ēmus', s + 'ētis', s + 'ent']
        f['presp'] = [s + 'eor', f'{s}ēris/{s}ēre', s + 'ētur', s + 'ēmur', s + 'ēminī', s + 'entur']
        f['impf'], f['subj'], f['fut'] = s + 'ēbā', s + 'eā', s + 'ēb'
        f['inf'], f['infp'], f['imp'], f['impl'], f['impp'], f['impplp'] = s + 'ēre', s + 'ērī', s + 'ē', s + 'ēte', s + 'ēre', s + 'ēminī'
        f['part'], f['partgen'], f['ger'] = s + 'ēns', s + 'entis', s + 'end'
        f['futimp'] = [s + 'ētō', s + 'ētōte', s + 'entō']
    else:
        i = 'i' if kind in ('v3i', 'v4') else ''
        long = kind == 'v4'
        v = 'ī' if long else 'i'
        f['pres'] = [s + i + 'ō', s + v + 's', s + 'it', s + v + 'mus', s + v + 'tis', s + (i or '') + 'unt']
        second = 'īr' if long else 'er'
        f['presp'] = [s + i + 'or', f'{s}{second}is/{s}{second}e', s + v + 'tur', s + v + 'mur', s + v + 'minī', s + i + 'untur']
        f['impf'], f['subj'], f['fut'] = s + i + 'ēbā', s + i + 'ā', None
        f['futa'] = [s + i + 'am'] + _act(s + i + 'ē')[1:]
        f['futp'] = [s + i + 'ar'] + _pas(s + i + 'ē')[1:]
        f['inf'], f['infp'] = (s + 'īre', s + 'īrī') if long else (s + 'ere', s + 'ī')
        f['imp'], f['impl'] = (s + 'ī', s + 'īte') if long else (s + 'e', s + 'ite')
        f['impp'], f['impplp'] = (s + 'īre', s + 'īminī') if long else (s + 'ere', s + 'iminī')
        f['part'], f['partgen'], f['ger'] = s + i + 'ēns', s + i + 'entis', s + i + 'end'
        f['futimp'] = [s + v + 'tō', s + v + 'tōte', s + i + 'untō']
    if f.get('fut'):
        b = f['fut']
        f['futa'] = [b + 'ō', b + 'is', b + 'it', b + 'imus', b + 'itis', b + 'unt']
        f['futp'] = [b + 'or', f'{b}eris/{b}ere', b + 'itur', b + 'imur', b + 'iminī', b + 'untur']
    f['impfa'], f['impfp'] = _act(f['impf']), _pas(f['impf'])
    f['subja'], f['subjp'] = _act(f['subj']), _pas(f['subj'])
    r = f['inf'][:-1] + 'ē'
    f['isubja'], f['isubjp'] = _act(r), _pas(r)
    if kind == 'dare':                          # the a is short but in dās, dā, and dāns
        def short(x):
            return '/'.join(w if w in (s + 'ās', s + 'ā', s + 'āns') else s + re.sub('^ā', 'a', w[len(s):]) for w in x.split('/'))
        f = {k: [short(x) for x in v] if isinstance(v, list) else short(v) if isinstance(v, str) else v for k, v in f.items()}
    return f


def _perfect(p):
    return {'perf': [p + 'ī', p + 'istī', p + 'it', p + 'imus', p + 'istis', f'{p}ērunt/{p}ēre'],
            'plup': _act(p + 'erā'), 'futperf': [p + 'erō', p + 'eris', p + 'erit', p + 'erimus', p + 'eritis', p + 'erint'],
            'perfs': [p + 'erim', p + 'erīs', p + 'erit', p + 'erīmus', p + 'erītis', p + 'erint'], 'plups': _act(p + 'issē'),
            'infperf': p + 'isse'}


_SUM = {'pres': 'sum es est sumus estis sunt', 'impf': 'eram erās erat erāmus erātis erant', 'fut': 'erō eris erit erimus eritis erunt',
        'subj': 'sim sīs sit sīmus sītis sint', 'isubj': 'essem essēs esset essēmus essētis essent'}


def _compound(stem, tense, neuter=False):
    """The perfect passive: laudātus sum … laudātī sumus."""
    one, many = (stem + 'um', stem + 'a') if neuter else (stem + 'us', stem + 'ī')
    return [f'{one if i < 3 else many} {x}' for i, x in enumerate(_SUM[tense].split())]


def _tense(title, forms, group, third_only=False):
    if third_only:
        return {'title': title, 'heads': list(NUMBERS), 'rows': [['3', _alternatives(forms[2]), _alternatives(forms[5])]], 'group': group}
    return {'title': title, 'heads': list(NUMBERS), 'group': group,
            'rows': [[str(i + 1), _alternatives(forms[i]), _alternatives(forms[i + 3])] for i in range(3)]}


def _list(title, rows, group):
    return {'title': title, 'heads': [], 'rows': [[a, _alternatives(b)] for a, b in rows if b], 'group': group}


_INCHOATIVE_TRANSITIVE = set('agnōscō ascīscō compescō concupīscō dīgnōscō cognōscō rescīscō internōscō recognōscō nōscō pertimēscō poscō '
                             'dēposcō reposcō discō addiscō dēdiscō ēdiscō condiscō perdiscō pāscō dēpāscō'.split())
# Verbs that take no object (or take the dative), whose passive is only impersonal: ītur, ventum est. The
# list is Claude's, for the editor to correct. Verbs in -scō are taken so by rule, but for those above.
INTRANSITIVE = set('''aberrō abundō accidō accubō accumbō accurrō accēdō adhaereō adhinniō adjaceō adnatō adveniō adventō advolō
aegrōtō aestuō affluō albeō algeō ambulō antistō appropinquō appāreō arrīdeō assideō assiliō assistō assurgō assīdō astō balbūtiō
barriō bellō blaterō bombilō bombītō boō bulliō bālō būbilō būbulō būcinō cachinnō cadō caleō candeō careō cernuō certō cessō
circumcursō circumstrepō circumvolitō circumvolō clangō claudicō coaxō cohaereō collūdō commeō concertō concordō concumbō concurrō
concursō concidō condoleō condormiō conglaciō congruō conquinīscō consentiō cōnsentiō cōnsistō cōnsonō cōnspīrō cōnstō cōnsurgō
contremō convolō corruō coruscō crepitō crepō crocitō crōciō cubō cuculō currō cursitō cursō cāneō cēdō cōnfluō cōnflīgō cōnfugiō
cōnfīdō cōnīveō cūcūriō deambulō dēcertō dēcidō dēcumbō dēcurrō dēcēdō dēflagrō dēfluō dējerō dēlīrō dēmigrō dēpendeō dēscendō
dēsideō dēsiliō dēsipiō dēsistō dēsquāmō diffluō diffīdō discordō discrepō discumbō discurrō discēdō dissentiō dissiliō distō
dormiō dormītō effluō effulgeō egeō ejulō equitō errō excidō excurrō excēdō exsiliō exsistō exstō exsultō exsurgō exundō exūberō
faveō febrīcitō ferveō flagrō fluitō fluō flāveō flōreō formīcō fremō fritinniō frondeō frāgrō frīgeō frūctificō fulgeō furō fūmō
fēteō fīdō ganniō garriō gaudeō gemmō germinō gestiō gingriō glōciō gracillō grunniō gruō haereō haesitō hebeō hiemō hinniō hiō
horreō hībernō hīscō illūceō immigrō immineō immurmurō impendeō inambulō incidō incumbō incurrō incēdō indigeō indulgeō ineptiō
ingruō inhaereō inhiō innatō innuō inserviō īnserviō īnsiliō īnsistō īnsonō īnstō īnsultō īnsurgō īnsāniō intercēdō interfluō interveniō
invideō invigilō involō irradiō irrumpō irruō irrēpō jaceō jejūnō jentō jūbilō labō labōrō lacrimō langueō lascīviō lateō latitō
luxuriō lāpsō lītigō līveō lūceō madeō maereō maneō marceō merīdiō micō migrō mintriō miaulō moechissō mussitō mussō muttiō mūceō
mūgiō mānō mīlitō natō nauseō nictō niteō noceō nō nūbō nīdificō nūtō obambulō obdormiō oboediō obrēpō obsistō obstrepō obstō
obtemperō obtingō obveniō occidō occurrō occursō officiō oleō palleō palpitō parcō pateō patrissō paveō pavitō peccō pejerō pendeō
pergō permaneō pernoctō persevērō persuādeō perstō pertineō perveniō pervigilō pervolitō pīpilō pīpiō pīpō placeō plīpiō
praefulgeō praesideō praetervolō prandeō prōcidō prōcumbō prōcurrō prōcēdō prōficiō prōfugiō prōmineō properō propinquō prōrēpō prōsiliō
prōstō prōveniō prūriō pugnō pullulō pāreō quadrupedō quirītō radiō recidō recubō recumbō recurrō recēdō reclāmō redambulō redoleō
redormiō redundō relūceō remaneō remeō rēmigō renāvigō renīdeō repugnō resideō resiliō resistō resonō respondeō restō resultō
resurgō resīdō resūdō reticeō revolō rictō rigeō rubeō rudō rugiō ruō rutilō rēpō rēptō rōrō saeviō saliō saltitō saltō salveō
sapiō satagō satisfaciō scateō scintillō sedeō serpō serviō sileō singultiō singultō somniō sonō sordeō splendeō spīrō spūmō
spūtō squāleō sternuō stertō stillō strepō strīdeō studeō stupeō stō subrīdeō subsiliō subsistō subsultō subsīdō subveniō subvolō succumbō
succurrō succēnseō suscēnseō superbiō supervolō suppetō supplicō surgō suspīrō susurrō sūdō taceō tepeō tetrinniō tinniō titubō torpeō
tremō trepidō tripudiō triumphō tumeō turgeō tussiō tābeō ululō vacillō vacō valedīcō valeō veniō vergō vernō vigeō vigilō vireō
volitō vādō vāgiō vāpulō vīvō ardeō ārdeō āreō āvolō ēmergō ēmicō ēmigrō ēmineō ēnatō ēsuriō ēveniō ēvigilō ēvolō rēgnō zēlō conveniō
abscēdō volō soleō'''.split())
_FUTURE = {'morior': 'moritūr', 'orior': 'oritūr', 'nāscor': 'nāscitūr', 'pariō': 'paritūr', 'ruō': 'ruitūr', 'juvō': 'juvātūr', 'adjuvō': 'adjūtūr',
           'secō': 'secātūr', 'sonō': 'sonātūr', 'fruor': 'fruitūr', 'oborior': 'oboritūr', 'exorior': 'exoritūr'}
_IMPERATIVE = {'dīcō': 'dīc', 'dūcō': 'dūc', 'faciō': 'fac'}


def _imperative(head, regular):
    for verb, form in _IMPERATIVE.items():
        if head.endswith(verb) and (verb != 'faciō' or head == verb or re.search(r'[eē]faciō$', head) or head in ('satisfaciō', 'olfaciō')):
            return head[:-len(verb)] + form
    return regular


def _verb(parts, latin):
    head, inf = parts[0], parts[1]
    impersonal = bool(re.search(r'[aei]t$', head)) and inf.endswith('re') and not head.endswith('ō')
    deponent = head.endswith('or') and inf.endswith('ī')
    if impersonal:
        kind, stem = (('v1', inf[:-3]) if inf.endswith('āre') else ('v2', inf[:-3]) if inf.endswith('ēre') else ('v4', inf[:-3])
                      if inf.endswith('īre') else ('v3', inf[:-3]) if inf.endswith('ere') else (None, None))
        if not kind or kind == 'v1' and not head == stem + 'at' or kind == 'v2' and head != stem + 'et':
            return None
    elif deponent:
        kind, stem = (('v1', inf[:-3]) if inf.endswith('ārī') else ('v2', inf[:-3]) if inf.endswith('ērī') else ('v4', inf[:-3])
                      if inf.endswith('īrī') else ('v3i', inf[:-1]) if head.endswith('ior') else ('v3', inf[:-1]))
        if head != stem + {'v1': 'or', 'v2': 'eor', 'v3': 'or', 'v3i': 'ior', 'v4': 'ior'}[kind]:
            return None
    elif head.endswith('ō'):
        if inf.endswith('dare') and head.endswith('dō'):
            kind, stem = 'dare', inf[:-3]
        else:
            kind, stem = (('v1', inf[:-3]) if inf.endswith('āre') else ('v2', inf[:-3]) if inf.endswith('ēre') else ('v4', inf[:-3])
                          if inf.endswith('īre') else (None, None) if not inf.endswith('ere') else ('v3i' if head.endswith('iō') and
                          not inf[:-3].endswith('i') else 'v3', inf[:-3]))
        if not kind or head != stem + {'v1': 'ō', 'dare': 'ō', 'v2': 'eō', 'v3': 'ō', 'v3i': 'iō', 'v4': 'iō'}[kind]:
            return None
    else:
        return None
    f = _present(kind, stem)
    rest = parts[2:]
    third = next((p for p in rest if p.endswith(' sum')), None)
    perfect = next((p[:-1] for p in rest if p.endswith('ī')), None)
    if impersonal:
        perfect = next((p[:-2] for p in rest if p.endswith('it')), None)
        third = None
    supine = next((p[:-2] for p in rest if p.endswith('um') and ' ' not in p), None)
    future = next((p[:-2] for p in rest if p.endswith('ūrus')), None)
    participle = third[:-6] if third and third.endswith('us sum') else None
    future = future or _FUTURE.get(head) or ((participle or supine) + 'ūr' if participle or supine else None)
    tables = []
    if impersonal:
        for title, forms in (('Present', f['pres']), ('Imperfect', f['impfa']), ('Future', f['futa'])):
            tables.append((title, forms[2]))
        if perfect:
            p = _perfect(perfect)
            tables += [('Perfect', p['perf'][2]), ('Pluperfect', p['plup'][2]), ('Future perfect', p['futperf'][2])]
        sub = [('Present', f['subja'][2]), ('Imperfect', f['isubja'][2])] + ([('Perfect', p['perfs'][2]), ('Pluperfect', p['plups'][2])] if perfect else [])
        return {'tables': [_list('Indicative', tables, ''), _list('Subjunctive', sub, ''),
                           _list('Infinitive', [('Present', inf)] + ([('Perfect', p['infperf'])] if perfect else []), '')],
                'note': 'Used in the third person singular.'}
    if deponent:
        g = 'Indicative'
        tables = [_tense('Present', f['presp'], g), _tense('Imperfect', f['impfp'], g), _tense('Future', f['futp'], g)]
        if participle:
            tables += [_tense('Perfect', _compound(participle, 'pres'), g), _tense('Pluperfect', _compound(participle, 'impf'), g),
                       _tense('Future perfect', _compound(participle, 'fut'), g)]
        g = 'Subjunctive'
        tables += [_tense('Present', f['subjp'], g), _tense('Imperfect', f['isubjp'], g)]
        if participle:
            tables += [_tense('Perfect', _compound(participle, 'subj'), g), _tense('Pluperfect', _compound(participle, 'isubj'), g)]
        if perfect:                             # revertor, revertī, perfect revertī
            p = _perfect(perfect)
            tables.insert(3, _tense('Perfect', p['perf'], 'Indicative'))
        g = 'Imperative, infinitives, participles'
        tables += [_list('Imperative', [('Singular', f['impp']), ('Plural', f['impplp'])], g),
                   _list('Infinitives', [('Present', inf), ('Perfect', participle and participle + 'us esse'), ('Future', future and future + 'us esse')], g),
                   _list('Participles', [('Present', f['part'] + ', ' + f['partgen']), ('Perfect', participle and participle + 'us, -a, -um'),
                                         ('Future', future and future + 'us, -a, -um')], g),
                   _list('Gerund and gerundive', [('Gerund', f['ger'] + 'ī'), ('Gerundive', f['ger'] + 'us, -a, -um')], g)]
        return {'tables': tables, 'note': 'Passive in form, active in meaning.'}
    p = _perfect(perfect) if perfect else None
    intransitive = head in INTRANSITIVE or head.endswith(('scō',)) and head not in _INCHOATIVE_TRANSITIVE
    ind, sub = ('Active indicative', 'Active subjunctive') if not intransitive else ('Indicative', 'Subjunctive')
    tables = [_tense('Present', f['pres'], ind), _tense('Imperfect', f['impfa'], ind), _tense('Future', f['futa'], ind)]
    semi = participle is not None and not perfect
    if p:
        tables += [_tense('Perfect', p['perf'], ind), _tense('Pluperfect', p['plup'], ind), _tense('Future perfect', p['futperf'], ind)]
    elif semi:
        tables += [_tense('Perfect', _compound(participle, 'pres'), ind), _tense('Pluperfect', _compound(participle, 'impf'), ind),
                   _tense('Future perfect', _compound(participle, 'fut'), ind)]
    tables += [_tense('Present', f['subja'], sub), _tense('Imperfect', f['isubja'], sub)]
    if p:
        tables += [_tense('Perfect', p['perfs'], sub), _tense('Pluperfect', p['plups'], sub)]
    elif semi:
        tables += [_tense('Perfect', _compound(participle, 'subj'), sub), _tense('Pluperfect', _compound(participle, 'isubj'), sub)]
    if not intransitive and not semi:
        g = 'Passive indicative'
        tables += [_tense('Present', f['presp'], g), _tense('Imperfect', f['impfp'], g), _tense('Future', f['futp'], g)]
        if supine:
            tables += [_tense('Perfect', _compound(supine, 'pres'), g), _tense('Pluperfect', _compound(supine, 'impf'), g),
                       _tense('Future perfect', _compound(supine, 'fut'), g)]
        g = 'Passive subjunctive'
        tables += [_tense('Present', f['subjp'], g), _tense('Imperfect', f['isubjp'], g)]
        if supine:
            tables += [_tense('Perfect', _compound(supine, 'subj'), g), _tense('Pluperfect', _compound(supine, 'isubj'), g)]
    g = 'Imperative, infinitives, participles'
    imperative = _imperative(head, f['imp'])
    tables.append(_list('Imperative', [('Singular', 'scītō' if head == 'sciō' else imperative), ('Plural', 'scītōte' if head == 'sciō' else f['impl'])], g))
    transitive = not intransitive and not semi
    tables.append(_list('Infinitives', [
        ('Present', inf), ('Perfect', p and p['infperf'] or semi and participle + 'us esse' or None), ('Future', future and future + 'us esse'),
        ('Present passive', f['infp'] if transitive else None), ('Perfect passive', supine + 'us esse' if transitive and supine else None)], g))
    tables.append(_list('Participles', [
        ('Present', f['part'] + ', ' + f['partgen']), ('Perfect', supine + 'us, -a, -um' if transitive and supine else semi and participle + 'us, -a, -um' or None),
        ('Future', future and future + 'us, -a, -um')], g))
    tables.append(_list('Gerund and gerundive', [('Gerund', f['ger'] + 'ī'), ('Gerundive', f['ger'] + 'us, -a, -um' if transitive else None)], g))
    note = ''
    if intransitive and not semi:
        said = f['presp'][2] + (f', {supine}um est' if supine else '')
        note = f'It takes no object: a passive is only impersonal ({said}).'
    return {'tables': tables, 'note': note}


def _written_verb(rows, note=''):
    """A verb that keeps no rule, from {(group, title): six forms} and lists."""
    tables = []
    for (group, title), forms in rows:
        tables.append(_tense(title, forms.split() if isinstance(forms, str) else forms, group) if title in
                      ('Present', 'Imperfect', 'Future', 'Perfect', 'Pluperfect', 'Future perfect') else _list(title, forms, group))
    return {'tables': tables, 'note': note}


def _irregular(head, inf, parts):
    """sum, possum, volō, nōlō, mālō, fīō, eō, ferō, edō and their compounds, inquam, ajō, and the perfects alone."""
    I, S, G = 'Indicative', 'Subjunctive', 'Imperative, infinitives, participles'
    perfect = next((p[:-1] for p in parts[2:] if p.endswith('ī')), None)
    p = _perfect(perfect) if perfect else None

    def assemble(pres, impf, fut, sub, isub, lists, note=''):
        rows = [((I, 'Present'), pres), ((I, 'Imperfect'), impf), ((I, 'Future'), fut)]
        rows += [((I, 'Perfect'), p['perf']), ((I, 'Pluperfect'), p['plup']), ((I, 'Future perfect'), p['futperf'])] if p else []
        rows += [((S, 'Present'), sub), ((S, 'Imperfect'), isub)]
        rows += [((S, 'Perfect'), p['perfs']), ((S, 'Pluperfect'), p['plups'])] if p else []
        rows += [((G, title), rows_) for title, rows_ in lists]
        return _written_verb([r for r in rows if r[1]], note)
    if head == 'possum':
        return assemble('possum potes potest possumus potestis possunt', _act('poterā'), 'poterō poteris poterit poterimus poteritis poterunt',
                        _act('possī'), _act('possē'), [('Infinitives', [('Present', 'posse'), ('Perfect', 'potuisse')])])
    if head.endswith('sum') and inf.endswith('esse'):
        x = head[:-3]
        d = x + 'd' if x == 'prō' else x
        # dēsum, īnsum, but deest, inest
        vowel = {'dē': 'de', 'īn': 'in'}.get(x, d)
        def on(forms):
            return [(vowel if w[0] == 'e' else x) + w for w in forms.split()]
        future = next((q for q in parts[2:] if q.endswith('ūrus')), None)
        imperative = [('Singular', vowel + 'es' + ('' if x else ', estō')), ('Plural', vowel + 'este')]
        return assemble(on(_SUM['pres']), on(_SUM['impf']), on(_SUM['fut']), on(_SUM['subj']), on(_SUM['isubj']),
                        [('Imperative', imperative), ('Infinitives', [('Present', inf), ('Perfect', p and p['infperf']), ('Future', future and future + ' esse' + ('' if x else ', fore'))]),
                         ('Participle', [('Future', future and future + ', -a, -um')])])
    if (head, inf) in (('volō', 'velle'), ('nōlō', 'nōlle'), ('mālō', 'mālle')):
        pres = {'volō': 'volō vīs vult volumus vultis volunt', 'nōlō': ['nōlō', 'nōn vīs', 'nōn vult', 'nōlumus', 'nōn vultis', 'nōlunt'],
                'mālō': 'mālō māvīs māvult mālumus māvultis mālunt'}[head]
        s, c = head[:-1], {'volō': 'vel', 'nōlō': 'nōl', 'mālō': 'māl'}[head]
        lists = [('Imperative', [('Singular', 'nōlī'), ('Plural', 'nōlīte')])] if head == 'nōlō' else []
        lists += [('Infinitives', [('Present', inf), ('Perfect', p and p['infperf'])])]
        lists += [('Participle', [('Present', s + 'ēns, ' + s + 'entis')])] if head != 'mālō' else []
        return assemble(pres, _act(s + 'ēbā'), [s + 'am'] + _act(s + 'ē')[1:], _act(c + 'ī'), _act(inf[:-1] + 'ē'), lists)
    if head.endswith('fīō') and inf.endswith('fierī'):
        x = head[:-3]
        sup = next((q[:-6] for q in parts[2:] if q.endswith('us sum')), None)
        rows = [((I, 'Present'), [x + w for w in 'fīō fīs fit fīmus fītis fīunt'.split()]), ((I, 'Imperfect'), _act(x + 'fīēbā')),
                ((I, 'Future'), [x + 'fīam'] + _act(x + 'fīē')[1:])]
        if sup:
            rows += [((I, 'Perfect'), _compound(sup, 'pres')), ((I, 'Pluperfect'), _compound(sup, 'impf')), ((I, 'Future perfect'), _compound(sup, 'fut'))]
        rows += [((S, 'Present'), _act(x + 'fīā')), ((S, 'Imperfect'), _act(x + 'fierē'))]
        if sup:
            rows += [((S, 'Perfect'), _compound(sup, 'subj')), ((S, 'Pluperfect'), _compound(sup, 'isubj'))]
        rows += [((G, 'Imperative'), [('Singular', x + 'fī'), ('Plural', x + 'fīte')]),
                 ((G, 'Infinitives'), [('Present', inf), ('Perfect', sup and sup + 'us esse')]),
                 ((G, 'Participle'), [('Perfect', sup and sup + 'us, -a, -um')])]
        return _written_verb([r for r in rows if not isinstance(r[1], list) or not isinstance(r[1][0], tuple) or any(b for _, b in r[1])])
    if head.endswith('eō') and inf == head[:-2] + 'īre' or head in ('queō', 'nequeō'):
        x = head[:-2]
        if p:
            q = perfect                         # iī, redīstī, redīsse
            short = q[:-1] + 'ī' if q.endswith('i') else q
            p.update(perf=[q + 'ī', short + 'stī', q + 'it', q + 'imus', short + 'stis', f'{q}ērunt/{q}ēre'], plups=_act(short + 'ssē'), infperf=short + 'sse')
        supine = next((s[:-2] for s in parts[2:] if s.endswith('um')), None)
        lists = [('Imperative', [('Singular', x + 'ī'), ('Plural', x + 'īte')]),
                 ('Infinitives', [('Present', inf), ('Perfect', p and p['infperf']), ('Future', supine and supine + 'ūrus esse')]),
                 ('Participles', [('Present', x + 'iēns, ' + x + 'euntis'), ('Future', supine and supine + 'ūrus, -a, -um')]), ('Gerund', [('Gerund', x + 'eundī')])]
        if head in ('queō', 'nequeō'):
            lists = lists[1:2]
        said = '' if head in ('queō', 'nequeō', 'vēneō', 'pereō', 'intereō') else f'The impersonal passive is {x}ītur' + (f', {supine}um est.' if supine else '.')
        return assemble([x + w for w in 'eō īs it īmus ītis eunt'.split()], _act(x + 'ībā'), [x + w for w in 'ībō ībis ībit ībimus ībitis ībunt'.split()],
                        _act(x + 'eā'), _act(x + 'īrē'), lists, said)
    if head.endswith('ferō') and inf.endswith('ferre'):
        x = head[:-1]
        supine = next((s[:-2] for s in parts[2:] if s.endswith('um')), None)
        A, P = 'Active indicative', 'Passive indicative'
        AS, PS = 'Active subjunctive', 'Passive subjunctive'
        rows = [((A, 'Present'), [x + w for w in 'ō s t imus tis unt'.split()]), ((A, 'Imperfect'), _act(x + 'ēbā')), ((A, 'Future'), [x + 'am'] + _act(x + 'ē')[1:])]
        rows += [((A, 'Perfect'), p['perf']), ((A, 'Pluperfect'), p['plup']), ((A, 'Future perfect'), p['futperf'])] if p else []
        rows += [((AS, 'Present'), _act(x + 'ā')), ((AS, 'Imperfect'), _act(x + 'rē'))]
        rows += [((AS, 'Perfect'), p['perfs']), ((AS, 'Pluperfect'), p['plups'])] if p else []
        rows += [((P, 'Present'), [x + 'or', x + 'ris/' + x + 're', x + 'tur', x + 'imur', x + 'iminī', x + 'untur']), ((P, 'Imperfect'), _pas(x + 'ēbā')),
                 ((P, 'Future'), [x + 'ar'] + _pas(x + 'ē')[1:])]
        rows += [((P, 'Perfect'), _compound(supine, 'pres')), ((P, 'Pluperfect'), _compound(supine, 'impf')), ((P, 'Future perfect'), _compound(supine, 'fut'))] if supine else []
        rows += [((PS, 'Present'), _pas(x + 'ā')), ((PS, 'Imperfect'), _pas(x + 'rē'))]
        rows += [((PS, 'Perfect'), _compound(supine, 'subj')), ((PS, 'Pluperfect'), _compound(supine, 'isubj'))] if supine else []
        rows += [((G, 'Imperative'), [('Singular', x), ('Plural', x + 'te')]),
                 ((G, 'Infinitives'), [('Present', inf), ('Perfect', p and p['infperf']), ('Future', supine and supine + 'ūrus esse'), ('Present passive', x + 'rī'),
                                       ('Perfect passive', supine and supine + 'us esse')]),
                 ((G, 'Participles'), [('Present', x + 'ēns, ' + x + 'entis'), ('Perfect', supine and supine + 'us, -a, -um'), ('Future', supine and supine + 'ūrus, -a, -um')]),
                 ((G, 'Gerund and gerundive'), [('Gerund', x + 'endī'), ('Gerundive', x + 'endus, -a, -um')])]
        return _written_verb(rows)
    if head in ('ōdī', 'coepī', 'meminī') and inf == head[:-1] + 'isse':
        q = _perfect(head[:-1])
        names = (('Present', 'Imperfect', 'Future') if head != 'coepī' else ('Perfect', 'Pluperfect', 'Future perfect'))
        subs = (('Present', 'Imperfect') if head != 'coepī' else ('Perfect', 'Pluperfect'))
        rows = [((I, names[0]), q['perf']), ((I, names[1]), q['plup']), ((I, names[2]), q['futperf']), ((S, subs[0]), q['perfs']), ((S, subs[1]), q['plups'])]
        if head == 'meminī':
            rows.append(((G, 'Imperative'), [('Singular', 'mementō'), ('Plural', 'mementōte')]))
        rows.append(((G, 'Infinitive'), [(names[0] if head != 'coepī' else 'Perfect', inf)]))
        return _written_verb(rows, 'Perfect in form, present in meaning.' if head != 'coepī' else 'It has the perfect tenses only; the present is incipiō.')
    return None


def _parts(latin):
    """A dictionary form without its brackets and its construction, cut at the commas."""
    text = re.sub(r'\s*\([^)]*\)', '', latin).strip()
    return [re.sub(r'\s*\+.*$', '', p).strip() for p in text.split(',')]


def paradigm(latin, grammar=''):
    """The tables of a word's forms, or None. A table without a row (a verb with no participle) is left out."""
    found = _paradigm(latin, grammar)
    if found:
        found['tables'] = [t for t in found['tables'] if t['rows']]
    return found


def _paradigm(latin, grammar):
    if 'indecl' in grammar or 'indecl' in latin:
        return None
    latin = re.sub(r'; plural .*$', '', latin)
    if ';' in latin:                            # magister, magistrī m.; magistra, magistrae f.
        both = [paradigm(chunk.strip(), 'noun') if re.search(r' [mfn]\.$', chunk) else None for chunk in latin.split(';')]
        if not all(both):
            return None
        for chunk, found in zip(latin.split(';'), both):
            found['tables'][0]['title'] = _parts(chunk)[0]
        return {'tables': [t for found in both for t in found['tables']], 'note': ''}
    parts = _parts(latin)
    head = parts[0]
    if not head or re.search(r"[\s.!?’'\-]", head):
        return None
    if head in _PERSONAL and not re.match(r'(adjective|adverb)', grammar):
        return {'tables': [_noun_table(_PERSONAL[head].split(), None) if head not in ('nōs', 'vōs') else _noun_table(None, _PERSONAL[head].split())], 'note': ''}
    if head in _TWO:
        heads, rows = _TWO[head]
        return {'tables': [{'title': '', 'heads': list(heads), 'rows': [[c] + r.split() for c, r in zip(CASES, rows.split('|'))]}], 'note': ''}
    if head in _PRONOUNS:
        return {'tables': _grid(*_PRONOUNS[head]), 'note': ''}
    if len(parts) < 2 or '—' in parts[1]:
        return None
    if head == 'nēmō':
        return {'tables': [_noun_table(_WRITTEN[head][0].split(), None)], 'note': ''}
    match = _NOUN.match(', '.join(parts))
    if match:
        table = _noun(match['head'], match['gen'], match['gender'], bool(match['pl']))
        return {'tables': [table], 'note': ''} if table else None
    if re.search(r'(?:ō|or|sum|ī|[aei]t)$', head) and re.search(r'(?:re|rī|ī|sse|lle)$', parts[1]) and not (parts[1].endswith('ae')):
        return _irregular(head, parts[1], parts) or _verb(parts, latin)
    tables = _adjective(parts)
    return {'tables': tables, 'note': ''} if tables else None


def all_forms(found):
    """Every single form of a paradigm, for the check: the words of the cells."""
    forms = set()
    for table in found['tables']:
        for row in table['rows']:
            for cell in row[1:]:
                for item in cell.split(', '):
                    forms.update(w for w in item.split() if w not in (NONE, '-a', '-um') and not w.startswith('-'))
    return forms
