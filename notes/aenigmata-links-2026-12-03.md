# Aenigmata: every word a link (3 December 2026)

Jack: "Velim ut omnia verba in aenigmatīs vincula sint, quaesō." Until then the words of a riddle were
linked only once it was answered or shown, and only where the builder's linker could choose the word
safely: 795 of the 928 words of the 44 riddles. Now all 928 are linked, before the answer as after.

## The breves

The breves Jack chose on 30 November 2026 (*afferŏ*, *pandŏ*, *prŏfēcī*) were on the branch `breves`,
which had never been merged. Its commit is the first of this branch.

## Why 133 words were not linked, and what was done

- **Ambiguous forms** (about 90): the linker will not choose between two words of the same form
  (*clausās*: *claudō* or *clausus*; *altō*: *altus*, *altum*, or *alō*; *quod*: *quod* or *quī*). Each was
  read in its line and chosen by hand in the riddle's `links`. Participles used as verbs go to the verb
  (*solūta*, *positō*, *nātus*); those the lexicon has as adjectives in that sense go to the adjective
  (*doctus*, *parātus*, *apertus*, *acūtus*, *armātus*, *mortuus*, *rigēns*); a noun or adjective of the
  same form to itself (*partū* to *partus*, *sēnsū* to *sēnsus*, *altō tēctō* to *altus* but *in altō*
  to *altum*). *quod* in riddles 10, 25, and 62 is the relative, so *quī*. Two forms that the new entry
  for *mordeō* made ambiguous (*morsum*, *morsū*) go to the noun *morsus*.
- **Words without an entry** (about 40). New records: *weave* (*texō*), *peplos* (*peplum*), *heddle*
  (*līcium*), *winter solstice* (*brūma*), *stolen* (*fūrtīvus*), *fattening* (*sagīna*), *step* in
  walking (*gradus*, *gressus*), *on one's back* (*supīnus*), *hanging* (*pendulus*), *resound*
  (*resonō*, *resultō*), *turf* (*caespes*), and the gods *Minerva* (with *Pallas*), *Diana* (with
  *Cynthia*), *Mars*, and *Jupiter*, filed with *goddess* under the church. Words added to existing
  records: *exedō* (eat up), *conterreō* (frighten), *compleō* (fill), *culmen* (summit), *noxa*
  (damage), *exīlis* (thin), *respuō* (spit out), *frondicomus* (leafy, late), *subolēs* (offspring),
  *lympha* (water), *immōbilis* (motionless), *inhaereō* (adhere), *patulus* (wide), *radiō* (shine),
  *coruscus* (flash), *raucisonus* and Symphosius's own *raucisonāns* (hoarse). All are drafts.
- **Dictionary forms the linker could not read**: *mordeō* had no principal parts (so *mordentēs* was
  not found), *dēlābor* no perfect (*dēlāpsa*), and *ō* stood only as the saying *Ō …!*, which has no
  word page; it is now the interjection *ō*.
- **Spellings of the text and a defective form**: *exul*, *submoveor*, *convītia*, *pulcrō*, *cēspite*,
  and *rabiē* are linked by a choice with a `why` (the spelling, or the case the linker does not read).
- *respuō* is written with a short *e*, as *respiciō* and *respondeō* are; Lewis & Short's *rē-spŭo*
  marks it long (`data/quantity-exceptions.json`).

## Checks

The builder refuses a head the linker does not find for the form, a choice not used, a choice the
linker makes itself, and a choice without a `why` where the linker finds nothing; a word left unlinked
is printed, and the unit tests refuse it (the build cannot: the tests build copies of the data without
the frequency list, with which the linker chooses less). The unit tests try each case. Before the answer a link must not give it away: no linked word's page lists the
answer's entry, and none is of the answer's family (checked by script on 3 December 2026, for all 44).
*nexum* in riddle 55 is the noun *nexus* (a joining), which the lexicon lacks; it goes to *nectō*, as
the linker had it.
