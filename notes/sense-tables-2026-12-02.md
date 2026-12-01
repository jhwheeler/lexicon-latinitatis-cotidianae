# Sense tables: the first pass, 1–2 December 2026

Jack, 1 December 2026, on finding that a Latin word's page gave only the gloss of the one entry it stood under (*dēprehendō*: "catch (in the act)"): each Latin word gets a table of its main senses, drawn from Lewis & Short and written in our own words, with the senses left out under "Other senses" and notes for the reader; and where a sense is useful in daily life and the lexicon lacked it, the word goes under the right English entry too. He approved the shape from eleven samples and asked for the first 1,400 words (the frequent words whose pages were thinnest: one or two entries against four or more divisions in Lewis & Short), verbs first.

How it was done. Report-only drafters (Opus) read each article whole and wrote a table, with proposals for new terms and entries and notes on existing records; a second pass marked the Latin in the prose fields; a third set of agents, one group of about fifteen words each, checked every proposal and note against Lewis & Short and acted on it, declined it, or left it for Jack. Every example was compared by script with Lewis & Short's text or the record it came from (`verify3.py` in the session's working folder; not in the repository), and the ones that were not word for word were corrected. The coordinating session read samples, not every table: the tables are drafts until they are reviewed.

This note covers the first 162 words (the eleven samples and 151 verbs). In all: 424 changes applied (34 of them new entries), 61 proposals or notes declined, 80 points left for Jack, and 32 notes for the builder.

## For Jack

- **īnferō**: case-law: lītem alicui īnferre ("to sue someone") rests on Traupman 196 alone. In Cicero lītem īnferre seems to be the assessment of damages (Clu. 116), so the phrase may be Traupman's own. Keep it, or set lītem alicui intendere (Cic. de Or. 1.42, already in the record) in its place?
- **poscō**: demand: flāgitō leads, and poscō is now an alternative. Lewis & Short treats poscō as the general verb ("to ask for urgently; to beg, demand"), with flāgitō as its intensive (Cic. Planc. 48 poscō atque adeō flāgitō). Should poscō lead?
- **committō**: take-care-not-to is a new entry: is the headword right? The proposal suggested "not let it happen", which is now its sense and among its `also`.
- **cupiō**: eager: cupienter keeps the period "classical", since the lexicon has no period for early Latin (Plautus is filed as classical elsewhere). It has no classical-period citation. Leave it as it is, demote it to `avoid`, or remove it?
- **jungō**: fold-ones-hands: manūs jungere is labelled classical and recommended, but has no evidence. Lewis & Short s.v. jungō has no such phrase (the nearest, Ov. F. 5.433 digitis medio cum pollice junctis, is a ritual gesture). Traupman and Morgan–Owens have nothing under fold or clasp. The church phrase jūnctīs manibus of the Missal's rubrics would make it post-classical or later, but I could not read a text of the rubrics here. Which period and source should it have?
- **vincō**: Cic. Fin. 5.42. The defeat record has *sī vīcērunt*, which matches the Latin Library text (Clark), which I read. The depress record has *sī vīcerint*, as Lewis & Short prints it s.v. *dēmittō*, and it carries the Lewis & Short mark. So each record matches its own source. Which edition to follow is your choice.
- **dōnō**: donate: dōnō is filed there with Hor. S. 1.5.65, a gift to the household gods. Lewis & Short has no sense of giving to a cause. Keep it, or leave it only under give?
- **nesciō**: know (reviewed) gives *nesciō, nescīre, nescīvī, nescītum*, while not-know adds *(nesciī)*. Lewis & Short has both perfects. I did not touch your reviewed record for a variant. Do you want them made the same?
- **recipiō**: undertake-responsibility: *cūram suscipere* has no evidence. Lewis & Short has the phrase neither s.v. *cūra* nor s.v. *suscipiō*.
- **recipiō**: accept-blame: *culpam in sē recipere* is labelled classical with no evidence. Lewis & Short does not have it; the nearest is *in sēmet ipsum religiōnem recipere* (Liv. 10.40). Should it stay?
- **tangō**: hit-the-nail-on-the-head and spot-on still overlap: same phrase, same Plautus example. Merge them?
- **cōgō**: *coāctum* is classical and *coāctilia*, the recommended term, is post-classical (Digest). Should *coāctum* lead?
- **abeō**: Whether to add *Abī, lūdis mē* (L&S has *Abi, lūdis me, credo*) to `youre-kidding` once the line is checked in an edition.
- **abeō**: Principal parts. L&S gives *abeō* as "ivi or ii"; we write *abiī* only. The record for *eō* writes *iī (īvī)*, but *redeō* also has only *rediī*. Should every compound of *eō* get "(…īvī)", or none? I left this alone so the compounds stay consistent.
- **abeō**: The short *i* of the supine *abitum* (against L&S *ītum*) is already what we write. No action needed.
- **audiō**: on understood-grammar, the only recommended term is late *subaudiō*, while Quintilian's *audīrī* is classical. Should it lead?
- **dēcernō**: "vote (of a senator)" is still under propose, where *cēnseō* answers it. Should "decree (of the senate)" have a record of its own?
- **dubitō**: on dont-do-that, Plin. Ep. 1.18.5 is quoted as *Quod dubitēs, nē fēcerīs*, but L&S prints *quod dubitas, ne feceris*. Check an edition (I could not reach one).
- **nōscō**: "Plaut. As. 464" for *at nōsce sānē* (L&S As. 2.4.58) was not checked against a line-numbered text.
- **possum**: the records cite Cicero's Laelius as "Cic. Amic." (78 files) and as "Cic. Lael." (93 files). Which should it be? This is a sweep across the whole lexicon, not one fix.
- **redeō**: none. (L&S's "Cic. Att. 17, 1" is garbled and was not used.)
- **cōnferō**: undertake: Traupman's `in sē cōnferre (+ inf.)` answers no sense in L&S (the nearest is II.B.1, *sē cōnferre ad*, "devote oneself to"). The record's comment already says so. Keep it, or drop it?
- **cōnferō**: The table puts *ut in pauca cōnferam* (I.B.5) and the military sense (I.B.3) under "other" so as to stay at seven senses. Keeping either one would mean dropping the sense "devote, bestow".
- **dō**: Ter. And. 211 is quoted in two spellings. trick-deceive has *quoi verba dare difficilest*; word-promise has *Cui verba dare difficile est.* (and trick-deception has *cui … difficile est*, citing L&S's And. 1.3.6). Choosing between them needs the edition's text, which is not available here.
- **dō**: summons: `diem dare` is now labelled honestly (modern, with the classical sense in the comment). Should it be dropped altogether?
- **cōnscrībō**: draft-military leads with *dīlēctus / dīlēctum habēre*, while recruit has *dēlēctum habēre*. L&S enters the word as *dēlēctus or dīlēctus* and names editors on both sides. Which form should lead in both records?
- **accēdō**: The sense table's example *accēdit enim, quod patrem amō* is cited as Cic. Att. 13.21, Lewis & Short's reference, which gives no section. Whose father is meant could not be checked here. The English reads "I love the father".
- **cōnsistō**: The supine. The sense table writes *cōnstitī, cōnstitum*, from Lewis & Short's "stĭtum", and the records write three parts. Should the table drop the supine?
- **obtineō**: Should *obtineō* stay in "extend" at all? Lewis & Short has no "extend over" sense, only holding a territory (I.B.1).
- **relinquō**: whether *Accēde hūc!* or *lēgō* should lead anywhere. I did not change who leads.
- **statuō**: decide (reviewed): its second piece of evidence for *statuō*, Cic. Off. 3.70, is L&S II.C.1 (settling a question between others). It fits the gloss's "settle (a question)", so I left it. If he wants a passage for "make up one's own mind", Cic. Fam. 4.4.4 (*nam statueram in perpetuum tacēre*, II.E) would serve. Changing it would set the record back to draft.
- **accidō**: tell-me-what-happened: *Mihi dīc quid acciderit.* is labelled classical, has no evidence, and its sources say the phrase is composed. I found no ancient passage for it (loci, records). About 30 phrase records are like this: a composed sentence of classical words labelled classical, such as *Tēcum sum.* and *Oculōs claude.* Relabelling them `ours` would make each a coinage that needs a reason, so it needs a ruling for the whole class.
- **accidō**: The euphemism example cited as "Cic. Phil. 1.4" (L&S's chapter) probably stands at 1.10. That needs a text to check; I left it.
- **accidō**: *accīdō* ("cut into, fell") is not in the lexicon: nothing to do now.
- **dēligō, dēligāre**: Verr. 2.5.161: L&S prints "2, 5, 62", which is the chapter. Section 161 falls within chapter 62, so the citation looks right, but it has not been read in a text.
- **dēligō, dēligāre**: bandage: *ligō* is the recommended verb, but L&S says *ligō* is "perh. only poet. and post-Aug. prose" and calls *dēligō* "good prose". *dēligō* may deserve to lead.
- **ēripiō**: The record "word" keeps "you took the words right out of my mouth" in `also` and Traupman's example, so search finds both. He should say whether to drop them from "word".
- **ēripiō**: The Plautine line itself (its wording and tense) was not read. It is cited only as L&S gives it, with its act and scene number.
- **patior**: i-cant-take-any-more: *Patī nequeō amplius.* is labelled classical, but its only evidence is Traupman 109, and the patior article has no such phrase. It is the same question as tell-me-what-happened: keep it as classical, call it modern (Traupman's), or find a passage.
- **remittō**: let-up leads with Traupman's modern *imber dētumēscit*. The classical *remittō* is only an alternative there, and probably ought to lead.
- **accūsō**: blame: culpō leads the record, but its own comment says it is rare, mostly post-Augustan, and that Cicero says *reprehendere* or *accūsāre*. Should *accūsō* or *reprehendō* lead instead?
- **careō**: Sense 4 (stay away from a place): the example is L&S's fragment *aspectū cīvium* (Cic. Cat. 1.17). A full sentence needs the text of Cicero, which I don't have here. A fragment is allowed by the rules, so I left it.
- **careō**: lack: the evidence line Liv. 3.29.2 *carēbis … praedae parte, mīles* is not among L&S's citations, and I could not check it against Livy here.
- **dēprehendō**: Quantity of the contracted form: L&S leaves *dēprendō* unmarked. Our records write *prendō* with a short e, the table writes *dēprendō*, and the participle is *dēprēnsus* (long before -ns-). A ruling for *prendō* and its compounds would settle it.
- **dēprehendō**: The Quintilian "declension" example (1.6.5) is the detect sense. It sits correctly as an example in the declension record.
- **dēprehendō**: Citation styles: the table already writes "Caes. BC".
- **exerceō**: business: running a shop or an inn is attested in L&S only from the Digest. Is that enough for the term to stand with period "classical"?
- **occīdō (occido-caedo)**: the register label is my own choice.
- **stō**: side: the drafter proposed adding *stāre ab (cum, prō) aliquō* (Cic. Brut. 273, Liv. 26.41.17, Liv. 2.12, all in L&S II.B.3). I did not add it. The record is reviewed and is about the physical side (*latus, īlia*), so a verb for "side with" would put a second sense into it. Its `also` list carries "be on the side of, side with" with only Traupman's example. Would you rather have a separate record "side with", with those aliases moved to it, or the term added to side?
- **stō**: agreement: L&S prints *conditionibus*. I wrote the house *condiciōnibus*.
- **videō**: *vīderit*: business-concern calls *ipse vīderit* a perfect subjunctive, while leave-it-to-me calls it a future perfect. L&S II.B.1 names no tense. The two records should agree, and the choice decides the house spelling of the second person: *vīderīs* if perfect subjunctive, *vīderis* if future perfect (Cic. de Or. 1.246).
- **videō**: ensure and see-to-it overlap in their aliases. ensure has *vidē ut*; see-to-it does not. Merge them, or cross-link them?
- **videō**: "look out on / overlook" (of a room or house): L&S I.A.2.b has Plin. Ep. 2.17.13 *triclīnium hortum et gestātiōnem videt* (post-Augustan). No entry covers this; it is a candidate if you want one.
- **vīvō**: Should *vīvō* lead live-on-food ahead of *vēscor*? It is the plainer and commoner word.
- **vīvō**: L&S quotes no text for *in diem vīvere*, so the new record's recommended term has bare references and no example.
- **exspectō**: Should *exspectō* lead wait-for? It is the ordinary word.
- **exspectō**: Or should wait and wait-for be merged?
- **occupō**: Cic. Fin. 3.67, the theatre passage. The editor quoted it from memory, and it is the natural example for "the seat is taken". I could not check the text here, so I added only L&S's bare *locum*.
- **percipiō**: derive-get (reviewed): the *percipiō* gloss "receive, gather; feel (pleasure, grief)" could be narrowed to "get, feel (pleasure, grief) from". That is a matter of taste on a reviewed record, so I left it.
- **prōmittō**: In hair, the example *comam in gradūs frangere* has the same kind of mixed source line (Quintilian and Traupman).
- **respondeō**: shade: *umbrae respondēre* and *arbor umbrae decem pedum respondit* rest on Traupman 287 alone. Neither L&S *respondeō* nor *umbra* has them. Is there an ancient source (Pliny?), or should they be dropped?
- **sum**: exist, Cic. Top. 27: the record has *tangīque*, while L&S prints *cerni tangive*. Which does the edition read?
- **sum**: Should *id est* be promoted to a kept sense in the *sum* table?
- **vocō**: no-thank-you, Plaut. Men. 2.3.36: L&S prints *tam grātia est* s.v. *tam* but *tum gratia'st* (Brix) s.v. *vocō*. An edition is needed. The Stichus variant (*Vocata est* / *Locata'st*) appears in no record.
- **occurrō**: liquid (Plin. Ep. 2.17.25): the editor thinks the text reads *quōcumque locō*, not *quācumque*. The loci collection (`loci-plinius.md`, row II 17, 25) has *quācumque* too, and I could not read an edition here. Check against Mynors.
- **occurrō**: meet-by-chance (Phaedr. 3.7.2–3, *forte occurrit*): L&S cites this line for *occucurrit*, and `loci-phaedrus.md` notes that Müller prints *occucurrit*. Decide which edition the record follows, and either name it or change the reading in both the example and the evidence.
- **subeō**: undergo: its `also` list mixes "go under", "come up to", "face", and "take upon oneself", so the motion senses are hidden under a headword that fits only sense 5. The editor suggests trimming `also` to the "undergo, face" names. This is a matter of how the record is laid out.
- **cernō**: Should Ennius's line lead the record instead of Plautus's *Is est amīcus quī in rē dubiā rē juvat…*? The drafter argues it is better known. I added it only as an alternative.
- **mittō**: The composed kitchen examples with *mittere* "put in, add" (beat-eggs, cup, ferment, fry, leaven) use Apicius's and Palladius's sense (L&S II.K, Pall. only), not classical prose's. Are they meant as kitchen Latin, or should they use *indere / addere* (Cato Agr. 120 *in amphoram mustum inditō*)?
- **offerō**: *Bis est grātum quod opus est, ultrō sī offerās* stands in offer, if, and initiative with three slightly different translations ("twice as welcome" / "twice welcome"). Should they share one wording?
- **properō**: the-rest and we cite *haec properantēs scrīpsimus* as Cic. Att. 4.4.1, which is how `loci-cicero-epistulae.md` gives it. L&S cites it as Att. 4.4a. Check the letter number against Purser/Perseus.
- **restituō**: rebuild is led by *ā fundāmentīs renovāre*, which has no evidence. *restituō* is the plain classical verb (Caesar, Velleius, Suetonius) and arguably should lead. I left it as an alternative, as the brief requires.
- **amo**: Sense 3's example *Alexidis manum amābam* is cited "Cic. Att. 7.2 (Lewis & Short)". The drafter thinks the section is 7.2.3, but no text was available here to check it.
- **jubeo**: In have-something-done, *jubeō* leads and *cūrō* + gerundive is the alternative. L&S calls *cūrō* + gerundive "very freq., predominant in Caesar", so it could reasonably share the lead.
- **moneo**: Cicero's *Laelius* is cited two ways across the lexicon: "Cic. Amic." about 125 times, "Cic. Lael." about 110 (warn has Amic. 88, tell-off has Lael. 88). One form should be chosen and applied everywhere.
- **omitto**: stop-it has no *omittō*. *omitte* + infinitive, "stop doing", is Plautus's (Pers. 3.3.26 *īrātus esse*) and Cicero's (Cael. 54 *cūrāre*) (L&S II.B.2). It could go into stop-it as an alternative if he wants it there.
- **suscipio**: Adding *pariō* as an alternative in have-a-child was my own choice, so that a mother's "have a baby" is covered; it was not in the proposal.
- **veniō**: whether to standardise *Verg. E./Ecl.* and *Q. fr./Q. Fr.* across the whole lexicon. Both forms are still widespread; I fixed only the records named in the note.
- **discēdō**: introduce cites Cic. Amic. 1 and stay-close cites Cic. Lael. 1 for the same passage. The lexicon uses both forms about equally (125 *Amic.*, 110 *Lael.*), so which one to standardise on is your call.
- **fleō**: In Suet. Caes. 81 the horses *ūbertim flēre*. L&S files this under "neigh", but the drafter reads it as weeping (an omen). The senses table follows L&S for now.

## For the builder

A word's page takes its examples by form, so it can pick up another word's: these were noticed.

- **taceō**: None of the group's notes was a page-pickup note.
- **tangō**: None of the notes for my words were page-pickup notes.
- **tegō**: concēdō: the page should not pick up the massage example Plaut. Poen. 219–220 (*concessāmus*, from *concessō*).
- **tegō**: concēdō: the allow example Plaut. Men. 158 (*Concēde hūc ā foribus*) uses *concēdō* in the movement sense, not "allow". It can stay as an example of *concēdō*, but should not be taken as evidence for "allow".
- **tegō**: sedeō: many composed and Libellus examples, and look-alike words (*sēditiō, possideō, obsideō, sēdēs, cōnsīdō*), come up for "sed"; the page should take only forms of *sedeō*.
- **vēndō**: absum: `ours.py la absum` also returns *absūmō* examples (consume, donate). The page for *absum* must not pick them up.
- **vēndō**: dō: L&S's homographs *dō*² (-dō, "put", in compounds) and *dō*³ (an archaic form of *domus*) are not in the lexicon. Nothing to do.
- **vēndō**: Seen in passing, not changed: the sense table for *cōnferō* (I.A) cites *impedīmenta in ūnum locum contulērunt* as "Caes. BG 1.24 (Lewis &amp; Short)", copied from the hindrance record. The quotation is in L&S s.v. *impedīmentum*, not s.v. *cōnferō*.
- **cōnsistō**: see below.
- **eō (adverb)**: see below.
- **incidō (cadō)**: see below.
- **vereor**: cōnsistō / cōnstō / cōnstituō: the "constit" examples in amaze, apply-for, distance, walker, market-stall, and land belong to cōnsistō. The one in cost-a-lot belongs to cōnstō.
- **vereor**: eō (adverb): in eō est ut (consist-in, going-to), eō tempore (then-at-that-time), and ex eō tempore (lived-happily-ever-after) are the pronoun *is*.
- **vereor**: incidō: in the record not, Hor. Ep. 1.14.36 *nōn incīdere lūdum* belongs to *incīdō*. In the record his, *superincidentibus* is another compound.
- **vereor**: spargō: *aspargī* (after-a-time, after-conjunction) belongs to *aspergō*, and *cōnspargitō* (pastry-case) to *cōnspergō*.
- **vetō**: cōnstō: six examples are of *cōnsistō* ("stop, stand still"; the two verbs share the perfect *cōnstitī*): amaze, apply-for, distance, land, market-stall, walker. The page for *cōnstō* should not pick them up.
- **vetō**: The new one-word term *cōnstat* (it-is-agreed) has a page of its own (`l/constat.html`), apart from *cōnstō*. Whether a form-headword like this should fold into its verb's page, as *est* does, is for the builder.
- **meminī**: see the end of this report.
- **proficīscor**: see the end of this report.
- **videō**: metuō: harvest's composed example *Jam orȳzam metunt agricolae* is *metō* "reap"; the metuō page should not show it.
- **videō**: meminī: mention's Cic. Amic. 71 example has *meminisse* "remember"; it should not be shown on the page as meminī "mention".
- **videō**: proficīscor: examples of *profectō* "certainly" and *prōficiō / prōfectus* "progress" (castrate, checkmate, consistent, development, human, profit, true, whoever, shot-goal, when-is-the-next-train, certainly) should not appear on the proficīscor page.
- **Examples that are not word for word (`verify3.py`)**: subeō: most hits for "subi" in the lexicon are *subitō*, *subitus*, *subjiciō*, *subigō*, and *subinde*. The page for *subeō* should not pick them up.
- **Examples that are not word for word (`verify3.py`)**: contendō: *contentus* "satisfied" belongs to *contineō*. Only *contentō fūne* (hollow), *contentīs corporibus* (pressure-physical), and the adverb *contentius* (by-the-means, walk-verb, while) belong to *contendō*.
- **Examples that are not word for word (`verify3.py`)**: dēsīderō: the *such* example (Sen. Ep. 75.1, *dēsidērēmus*) is *dēsideō*, not *dēsīderō*.
- **Examples that are not word for word (`verify3.py`)**: pereō: *perītus*, *perītia*, and *ūsū perītus* (chemical, experience, familiar-with, practical, professional, skill, define, lawyer, legal-of-the-law) must not be picked up by the page for *pereō*.
- **Examples that are not word for word (`verify3.py`)**: subeo and contendo (old layout) list records in `concepts` where the word appears only in an example (e.g. race, speed, value, heavy, be-cross). docs/records.md says `concepts` is for records where the word is a term. I left those lists alone and only added the new term records.
- **Reviewed records set back to draft**: contingo: the Lucr. 1.936–938 examples in sweet and yucky belong to contingō 2, "moisten", and should not be shown on the page for contingō "touch; happen".
- **Reviewed records set back to draft**: desino: matches under "desin"/"desit" that are forms of dēsum (even-if Ov. Pont. 3.4.79; bah and where-to Ter. Haut. 587; provide-for Cic. Att. 11.3.3) should not be shown on dēsinō's page.
- **sustineō**: *trānseō*: the page picks up *trānsēgit* (Tac. Agr. 4.2, from *trānsigō*) in rear-bring-up and youth-time-of-life, and the *trānsenna* examples in nap, roller-shutter, and with-the-light-off.
- **sustineō**: *colligō, colligere*: the page picks up examples of *colligō, colligāre* (Plaut. Epid. 5.2.29 *conligā* in closely; Cic. ND 1.9 *conligātae* in series).
- **sustineō**: *convertō*: the page picks up *converrō* (Cato Agr. 143 *conversam*, in chore and tidy-up).

## What each group did

### Group A

## Group A: sense-table follow-ups applied

### exigō
**Applied**
- throw-out: exigō added as alternative (drive out, turn out), with Plaut. Aul. 3.1.7 and Liv. 39.11.2 as evidence.
- demand: exigō added as alternative (demand as one's due), with Cic. Fam. 2.6.1 and Fin. 2.119; example Cic. Fam. 15.16.1.
- spend-time: exigō added as alternative (live out a span of time), with Plaut. Trin. 4.2.111 and Sall. J. 14.15; that line of Plautus as example.
- exact-demand: "demand" taken out of `also`, now that the demand record has exigō.
- divorce: Cic. Phil. 2.69 (… clāvēs adēmit; exēgit) added as an example, marked s.v. exigō.
- senses/exigo: concepts added to I.A, II.B.1, II.B.2.

**Declined**
- Notes on exāctus, exiguus, the grouping of poenās exigere, the Plautus numbering, and the merged "measure" sense: remarks on the table itself, nothing to change in a record.

**For Jack**
- Nothing.

### īnferō
**Applied**
- serve: īnferō added as alternative (bring in, serve a dish or course), with Plin. NH 9.120 and Apic. 5.8.1; Pliny's īnferrī mēnsam secundam jussī as example.
- serve: ministrō given its full principal parts (ministrāvī, ministrātum, from Lewis & Short); it stood as "ministrō, ministrāre".
- charge-accusation: Traupman's crīmina alicui īnferre now has "cf. Cic. Verr. 2.5.106: crīmen prōditiōnis alicui (Lewis & Short s.v. īnferō)".
- green-beans: the English of Apic. 5.8.1 corrected: ex sale … is "served in a dressing of salt …", not "with salt".
- senses/infero: serve added to I.A.

**Declined**
- carry-in: the "(Lewis & Short)" inside the example sources is the house style, not a fault.
- war: the cf. Caes. BG 4.16 is right as it stands: Lewis & Short s.v. bellum, the record's own word, quotes it (qui sibi Galliaeque bellum intulissent).
- case-law: no cf. added to Traupman's lītem alicui īnferre. Cic. Clu. 116 (lītem capitis in aliquem īnferre) is the technical phrase of assessing damages, not "to sue", so it would not support the example.

**For Jack**
- case-law: lītem alicui īnferre ("to sue someone") rests on Traupman 196 alone. In Cicero lītem īnferre seems to be the assessment of damages (Clu. 116), so the phrase may be Traupman's own. Keep it, or set lītem alicui intendere (Cic. de Or. 1.42, already in the record) in its place?

### pōnō
**Applied**
- serve: pōnō added as alternative (serve up), with Hor. S. 2.2.23 and Plin. Ep. 2.6.3, and a comment that Lewis & Short calls it rarer than appōnere in classical prose; Pliny's eadem omnibus pōnō as example.
- spend-time: pōnō added as alternative (spend time on something, with in + abl.), with Cic. de Or. 3.17 and Brut. 87; example tempus in cōgitātiōne pōnere.
- example: exemplum pōnere added as alternative (give an example), with Cic. Top. 50 and Quint. 5.11.11; example Cic. Inv. 1.68. The record was reviewed and is now a draft again.
- be-located: positus, posita, positum added as alternative (situated), with Cic. Agr. 2.96 and Imp. Pomp. 55; example Liv. 45.5 portus ex adversō urbī positus.
- name: nōmen pōnere added as alternative, with Cic. N.D. 1.44 and Hor. S. 2.3.48.
- install-fit: the term pōnō had no evidence; given Caes. BC 1.28 (the text the ladder record quotes) and Liv. 38.35.4 (Lewis & Short), with the Lewis & Short link under Sources.
- emotion, excite: "Quīnt." corrected to "Quint." (three places).
- senses/pono: concepts added to I.B.8, II.B.2, and II.B.3.

**Declined**
- Nothing.

**For Jack**
- Nothing.

### poscō
**Applied**
- demand: poscō added as alternative (demand, claim), with Cic. Planc. 48 and Liv. 2.45.6; example Cic. Verr. 2.1.7.
- require: poscō added as alternative (of a situation that calls for something), with Caes. BG 7.1 and 4.2; example quod rēs poscere vidēbātur.
- order-restaurant: the recommended poscō had no evidence; given Plin. Ep. 3.1.4 (the text the hour record quotes) and Cic. de Or. 1.29 (Lewis & Short), with a short comment.
- senses/posco: concepts added to I.a… and I.B.

**Declined**
- Nothing.

**For Jack**
- demand: flāgitō leads, and poscō is now an alternative. Lewis & Short treats poscō as the general verb ("to ask for urgently; to beg, demand"), with flāgitō as its intensive (Cic. Planc. 48 poscō atque adeō flāgitō). Should poscō lead?

### committō
**Applied**
- do-wrong: committō added as alternative (do wrong, be guilty of), with Cic. Mil. 61 and Verr. 2.1.110; Cic. Mil. 61 as example.
- take-care-not-to (new record, "take care not to", sense "not let it happen", phrase, verba): nōn committere ut (+ subj.) recommended, with Cic. Fam. 5.5.3 and Off. 2.50; caveō (nē) as alternative, with Ter. Hec. 3.5.20. Examples: Ter. Ad. 2.1.5 (nōn committet hodiē iterum ut vāpulet), Cic. de Or. 2.233 (copied from collection-money), and one composed (Nōn committam ut iterum sērō veniāmus).
- keep-it-to-yourself: dīxeris corrected to dīxerīs (prohibitive perfect subjunctive) in the evidence and the example, as private-confidential already prints it.
- senses/committo: concepts added to I.B.4.a–g and I.B.4.d.

**Declined**
- Nothing.

**For Jack**
- take-care-not-to is a new entry: is the headword right? The proposal suggested "not let it happen", which is now its sense and among its `also`.

### cupiō
**Applied**
- eager: the comment on cupienter corrected. It said "early Latin (Plautus) and late", but Lewis & Short has "only ante-class.", and the late comparative belongs to the participle cupiēns. The comment now names Ennius, Accius, and Plautus and points to cupidē. Ennius's cupienter cupere and Plaut. Ps. 2.3.17 (Lewis & Short) added to the evidence beside Traupman 152.

**Declined**
- No proposals.

**For Jack**
- eager: cupienter keeps the period "classical", since the lexicon has no period for early Latin (Plautus is filed as classical elsewhere). It has no classical-period citation. Leave it as it is, demote it to `avoid`, or remove it?

### doceō
- No proposals and no editor's notes. verify3 lists nothing. Nothing to do.

### fugiō
**Applied**
- escape: fugiō added as alternative (run away, take flight), with Ter. Heaut. 5.2.47 and Caes. BG 1.53.1; example senex exit forās: ego fugiō.
- forget: the comment on fugit mē (+ inf.) no longer claims a present in Cic. Att. 7.18.3. It now says the form could be either, and that anteā points to the perfect.
- escape-notice: Dionysiō corrected to Dionȳsiō (Lewis & Short Dĭŏnȳsĭus), and "Cic. Rep. 2, 12" to "Cic. Rep. 2.12".
- avoid: the term fugiō, which had only Publilius as evidence, now also has Cic. Lael. 47 and Caes. BG 7.30.1 (Lewis & Short II.B).
- senses/fugio: escape added to I.A.

**Declined**
- Nothing.

**For Jack**
- Nothing.

### jungō
**Applied**
- join: the recommended jungō had no evidence; given Caes. BC 2.10 and Cic. N.D. 2.115 (Lewis & Short I.A).
- adjacent: jūnctus now has Ov. Tr. 4.10.110 and Front. Strat. 2.5.6 (Lewis & Short s.v. jungō I.B.3) before the Traupman lines, and a comment that this use is poetic and post-Augustan. The record's sources listed Lewis & Short's conterminus, jungo, and adjungo twice (on lines of their own and again in a combined line); the single lines were removed.
- shake-hands: dextrās jungere now has Verg. A. 3.83 (quās jūnximus hospitiō dextrās) beside M-O.
- connect: conjungō given its full principal parts (it stood as "conjungō, conjungere"; every other record has conjūnxī, conjūnctum).

**Declined**
- Nothing.

**For Jack**
- fold-ones-hands: manūs jungere is labelled classical and recommended, but has no evidence. Lewis & Short s.v. jungō has no such phrase (the nearest, Ov. F. 5.433 digitis medio cum pollice junctis, is a ritual gesture). Traupman and Morgan–Owens have nothing under fold or clasp. The church phrase jūnctīs manibus of the Missal's rubrics would make it post-classical or later, but I could not read a text of the rubrics here. Which period and source should it have?

### nāscor
**Applied**
- grow-of-plants (new record, "grow", sense "of plants: come up, be found growing", verb, natura): nāscor recommended, with Verg. E. 3.92 and Cic. Verr. 2.3.147 (frūmenta nāta sunt), and a comment that sets it apart from crēscō and colō. Examples: Verg. E. 3.92–93 and G. 2.110–111, copied from the strawberry and alder records.
- result: nāscor added as alternative (arise from), with Cic. Off. 2.16 and Caes. BG 7.43; example Cic. Fam. 15.4.13.
- situation: prō rē nātā added as alternative (as things stand), with Cic. Att. 7.14.3 and 7.8.2; example Cic. Att. 14.6.1.
- be-born: the recommended nāscor had only Traupman 282; given Cic. Rep. 2.37 and de Or. 1.183 (Lewis & Short I.1) before it.
- senses/nascor: concepts added to I.B, II.A, and P.a. B.2.b.b.

**Declined**
- age: the note itself finds that Cic. Rosc. Am. 39 is right. No change.

**For Jack**
- Nothing.

### optō
**Applied**
- choose: optō added as alternative (choose, take one's pick), with the register "ante-classical and poetic (Lewis & Short)" and evidence Plaut. Rud. 3.6.14 and Verg. A. 1.425; examples utrum vīs, optā, dum licet, and Ovid's sed tū sapientius optā ("but you, choose more wisely"), moved here from wish.
- wish: Ov. Met. 2.102, which Lewis & Short files under "choose", replaced in optō's evidence by Ter. Hec. 4.4.29 (hunc vidēre saepe optābāmus diem). The example from Ovid was replaced by that line of Terence.
- wise: the English of Ov. Met. 2.102 changed to "but you, choose more wisely".
- senses/opto: choose added to I.

**Declined**
- The Lewis & Short slip ("id. Pis." after Seneca, really Cic. Pis. 46): the passage is cited nowhere in the lexicon, so there is nothing to change.

**For Jack**
- Nothing.

### perveniō
- No proposals and no editor's notes. verify3 lists nothing. Nothing to do.

### rapiō
**Applied**
- grab: rapiō added as alternative (snatch, grab), with Hor. Ep. 1.17.45 and Verg. A. 7.340; Publilius's Rapere est, nōn petere … (as under despite) as example, with its line under Sources.
- grab, catch-with-a-hook: prehendō given its full principal parts (prehendī, prehēnsum, as in grasp); it stood as "prehendō, prehendere".
- rob: rapiō, which had only Traupman 196, now has Cic. Phil. 2.62 (Lewis & Short) and Publil. Sent. R 26 as evidence, with the Publilius line under Sources.
- senses/rapio: grab added to I.A, I.B.

**Declined**
- Nothing.

**For Jack**
- Nothing.

### sciō
**Applied**
- let-me-tell-you (new record, "let me tell you", phrase, sermo; also "I'll have you know", "for your information", …): scītō (+ acc. and inf.) recommended, with Cic. Q. Fr. 2.4.1 and Verr. 2.3.62 (scītōte). Examples copied from the consul, shock, and sour records: Cic. Fam. 7.30.1, Fam. 5.7.1, Cato Agr. 108.
- senses/scio: let-me-tell-you added to the imperative sense (the second I.A.b).

**Declined**
- Nothing.

**For Jack**
- Nothing.

### taceō
**Applied**
- keep-it-to-yourself: Hoc tacētō. added as alternative (keep this quiet), with Plaut. Pers. 2.2.64 (et tū hoc tacētō) and Ter. Eun. 102–103 (as the condition-stipulation record quotes it).
- be-quiet: the English of Plaut. Curc. 95 ended with a usage note ("All right; for a game in the dark"); it now ends at "All right." The source's stray `<em>` (Plaut. <em>Curc.</em> 95) was also made plain, in the house style.
- keep-it-to-yourself: dīxerīs, already corrected under committō.
- senses/taceo: keep-it-to-yourself added to II.

**Declined**
- Nothing.

**For Jack**
- Nothing.

### Builder
- None of the group's notes was a page-pickup note.

### Checks
- `python3 scripts/build.py --out /tmp/site-A`: passes (17,833 files). The first two runs failed: once on another group's file (relinquo.json: unknown concept leave-somewhere), and once killed for lack of memory while other builds were running.
- `python3 scripts/consonantal_j.py --check`: passes. `python3 scripts/check_quantities.py`: 0 unexplained.
- verify3: nothing listed for any of the 15 words.

### Totals
44 changes applied (3 of them new records: take-care-not-to, grow-of-plants, let-me-tell-you), 6 declined, 5 for Jack.

### Group B

## Group B: applied, declined, for Jack

The build (`--out /tmp/site-B`), `consonantal_j.py --check`, and `check_quantities.py` (0 unexplained) all pass. `verify3.py` reports 0 for all fifteen words. Every reviewed record I changed was set back to draft (decide had already been set back by another agent).

### prohibeō
**Applied**
- keep-off: added prohibeō as an alternative (Caes. BG 1.11, 1.1, from Lewis & Short) and the example *cum suīs fīnibus eōs prohibent*.
- ban: added prohibeō, "forbid" (Plaut. Curc. 1.1.33; Cic. ND 1.36), and the example Plaut. Trin. 2.2.89.
- god-forbid: added *Quod dī prohibeant!* (Ter. And. 3.3.36; Hec. 2.1.10).
- prevent: the grammar line now gives the accusative and infinitive (Lewis & Short I.A.6).
- Sense table: concepts added for keep-off, ban, and god-forbid.

**Declined**: none. **For Jack**: none.

### sinō
**Applied**
- have-it-your-way: added *Sinō.* (Ter. Haut. 947–948; And. 5.3.24).
- leave-me-alone: added *Sine mē!* (Ter. Heaut. 1.1.38; Ad. 3.2.23) and an example.
- god-forbid: added *Nē dī sīrint!* (Plaut. Merc. 3.4.28; Plin. Ep. 2.2.3), labelled as comic.
- Sense table: concepts added.

**Declined**: none. **For Jack**: none.

### vincō
**Applied**
- keep-ones-temper: added *animum vincere* (Cic. Marc. 8, from Lewis & Short s.v. *animus*).
- mood: the citation "Cic. Marcell. 3" is now "Cic. Marc. 8".
- i-give-up: added *Vincor.* (Ter. Heaut. 4.1.31) with an example.
- exceed: added vincō, "surpass; beat (expectations)" (Cic. Rep. 6.16; Ac. 2.1; Verr. 2.5.11) with an example.
- have-it-your-way: added *Vīceris.* (Ter. And. 5.3.21; Caes. BG 5.30) with an example.
- Sense table: concepts added.

**Declined**
- The *exspectātiōnem vincere* proposal is not a separate term. It went in as vincō's sense "surpass", with the phrase mentioned in the comment.
- The mood gloss "get over one's mood" stays: it is Traupman's (p. 156), and he is cited.

**For Jack**
- Cic. Fin. 5.42. The defeat record has *sī vīcērunt*, which matches the Latin Library text (Clark), which I read. The depress record has *sī vīcerint*, as Lewis & Short prints it s.v. *dēmittō*, and it carries the Lewis & Short mark. So each record matches its own source. Which edition to follow is your choice.

### aspiciō
**Applied**
- see: added aspiciō, "catch sight of, spot" (Ter. And. 1.1.91; Plaut. Am. 1.1.164; Cic. Div. 1.73) with an example.
- look: added *Aspice (ut, quam …)!* (Plaut. Most. 3.2.168; Verg. E. 5.6) with an example.
- look-me-in-the-eye: the bare "Plaut." is now Plaut. Most. 5.1.56, with the quotation and the Lewis & Short mark.
- the-gods-above: Ov. Met. 13.70 is now quoted whole as Lewis & Short prints it s.v. *aspiciō* (*aspiciunt oculīs Superī mortālia jūstīs*), with the English to match. Lewis & Short s.v. *superus* prints the cut line.
- Sense table: concepts added.

**Declined**: none. **For Jack**: none.

### comprehendō
**Applied**
- summarize: added *breviter comprehendere* (Cic. Fin. 2.20; de Or. 1.34) with an example.
- Sense table (old layout): the four example citations are in the records' style now (Caes. BG 5.31, Hirt. BG 8.43, Cic. Tusc. 1.50, Cic. de Or. 1.34). The summarize concept was added.

**Declined**
- The note on "understand": nothing to do.
- capture-catch: its gloss already reads "seize, arrest", so no change.

**For Jack**: none.

### damnō
**Applied**
- punishment: the example *aliquem capitis damnāre* now also cites "cf. Caes. BC 3.83.4 (Lewis & Short s.v. *damnō*)", as death-penalty does.

**Declined**
- *dampnō*: not worth recording.
- Quint. 10.1.26: the record's *intellegunt* matches the Latin Library text, so no change.

**For Jack**: none.

### dōnō
**Applied**
- bestow: added dōnō, "present (someone) with" (*aliquem aliquā rē*; Cic. Verr. 2.3.80; Caes. BG 1.47.4), with the example Sall. J. 54.1.
- rent-money: the English now names Caelius ("one (of Caelius's two laws) …").
- Sense table: concept added.

**Declined**: none.

**For Jack**
- donate: dōnō is filed there with Hor. S. 1.5.65, a gift to the household gods. Lewis & Short has no sense of giving to a cause. Keep it, or leave it only under give?

### fundō, fundere
**Applied**
- pour: the term now reads *fundō, fundere, fūdī, fūsum*, with Cato Agr. 80 as evidence.
- knock-down: Cic. Phil. 14.27 is quoted from the Latin Library text: *hostēsque nefāriōs … prōstrāvit, fūdit, occīdit*. The text agrees with neither Lewis & Short article.

**Declined**
- *fundō, fundāre*: no action needed.

**For Jack**: none.

### laudō
**Applied**
- well-done-praise: added *Laudō (tē)!* (Ter. Haut. 1065; Ad. 564; Plaut. Mil. 241b, as verified in the loci collections) with the example *Nunc laudō tē, gnāte.* Source lines added for Terence and Plautus.
- Sense table: concept added.

**Declined**: none. **For Jack**: none.

### nesciō
**Applied**
- probably: added *nesciō an (+ subjunctive)* (Cic. Lig. 26; Liv. 23.16) with an example.
- Sense table: concept added.

**Declined**: none.

**For Jack**
- know (reviewed) gives *nesciō, nescīre, nescīvī, nescītum*, while not-know adds *(nesciī)*. Lewis & Short has both perfects. I did not touch your reviewed record for a variant. Do you want them made the same?

### orior
**Applied**
- break-out: added orior, "arise, start (of a shout, a quarrel)" (Caes. BG 5.53; Cic. Clu. 161) with an example.
- through: *orītur* is now *oritur*.
- fan-supporter: the same error was in its comment (*fautōribus orītur*), now *oritur*.
- rise-river: exorior is now classical, with the gloss "rise, spring (of a river)" and evidence Lucr. 6.723. Its comment was rewritten.
- Sense table: concept added.

**Declined**
- The proposal said orior is "commoner than coorior". I did not claim that, since the article does not say it.
- get-fetch: the "(Lewis & Short)" mark is right. The quotation is in the evidence of the record's own term *exciō*, and it comes from Lewis & Short's article on *exciō*.

**For Jack**: none.

### placeō
**Applied**
- self-confidence: added *sibi placēre* (Cic. de Or. 2.15; Petr. 126) with an example.
- decide: added *placuit (mihi)* (Cic. de Or. 1.155; Phil. 14.38).
- satisfy: placeō now has evidence (Ter. Phorm. 3.2.43; Cic. Phil. 2.12).
- like-find-pleasing: Ter. Ad. 911, which is assent, was replaced by Cic. Q. fr. 3.1.1 and Hor. Ep. 2.1.101. Ad. 911 stays in agree-to.
- Sense table: concepts added.

**Declined**: none. **For Jack**: none.

### recipiō
**Applied**
- regain: added recipiō (Cic. de Or. 2.273; Liv. 3.3; Quint. 5.10.111) with an example.
- withdraw: added *sē recipere* (Caes. BG 2.11; Cic. Att. 4.15.2), with the example Plaut. Trin. 4.3.20.
- pull-oneself-together:
  - *animam recipere* is now "catch one's breath"; the Livy line was taken out of it.
  - New *animum recipere* (Liv. 2.50.10; Curt. 6.9.2).
  - New *sē recipere* (Cic. Rep. 6.18; Caes. BG 2.12), with an example.
- guarantee: added recipiō (Cic. Fam. 13.10.3; Phil. 5.51), with the example Ter. Heaut. 5.5.12.
- undertake-responsibility: evidence for *in sē recipere* (Liv. 7.14.1; Cic. Fam. 13.10.3).
- receive-guest: added prose evidence (Cic. Arch. 5; Sall. J. 16.3).
- Sense table: concepts added.

**Declined**: none.

**For Jack**
- undertake-responsibility: *cūram suscipere* has no evidence. Lewis & Short has the phrase neither s.v. *cūra* nor s.v. *suscipiō*.
- accept-blame: *culpam in sē recipere* is labelled classical with no evidence. Lewis & Short does not have it; the nearest is *in sēmet ipsum religiōnem recipere* (Liv. 10.40). Should it stay?

### scrībō
**Applied**
- spelling: added scrībō, "spell" (Quint. 1.7.26; 1.7.5; Traupman 29, 248).
- heir: added *hērēdem scrībere* (Cic. Mil. 48; Sall. J. 65.1) with an example.
- write: classical evidence added to scrībō (Cic. Cat. 3.10; Att. 14.12.3).
- compose: classical evidence added to scrībō (Cic. Tusc. 5.112; Plaut. Cas. prol. 33).
- Sense table: the Tusc. 5.112 example is now *Graecam scrībēbat historiam*, words Lewis & Short prints together, which avoids dropping its bracket. Concepts added.

**Declined**
- spelling page numbers: I checked Traupman and both are right. P. 29 has *rēctē scrībere*, p. 31 *orthographia*, and p. 248 both.
- Military sense: no example to add.

**For Jack**: none.

### tangō
**Applied**
- affect: added tangō (Cic. Att. 2.19.1; Liv. 1.5.6; Verg. A. 1.462) with an example.
- hit-the-nail-on-the-head:
  - The recommended term is now *Tetigistī acū.* (classical, Plaut. Rud. 1305–1306).
  - *Rem acū tetigistī.* is now an alternative, period renaissance (Traupman 257), as spot-on has it.
- Sense table: concept added.

**Declined**: none.

**For Jack**
- hit-the-nail-on-the-head and spot-on still overlap: same phrase, same Plautus example. Merge them?

### Builder
- None of the notes for my words were page-pickup notes.

### Group C

## Group C: what was done with the editor's notes

Words: claudō, cōgō, abeō, audiō, concēdō, dēcernō, dubitō, gaudeō, liceor, nōscō, ostendō, possum, redeō, sedeō, tegō.
Build `--out /tmp/site-C` passed; `consonantal_j.py --check` passed; `check_quantities.py` reports 0 unexplained. The checkout is on branch `word-senses-2`, not `word-senses` as the brief says; I did not switch.

### claudō
**Applied**
- rear-back: new alternative *agmen claudere*, "bring up the rear" (Caes. BG 1.25, L&S s.v. claudō). Sense I.B.2 → concepts `rear-back`.
- close (was reviewed, now draft): the evidence for *claudō* gains Cic. Tusc. 5.59 *forem cubiculī* (L&S), placed before Traupman 378.

**Declined**: none. **For Jack**: none.

### cōgō
**Applied**
- rear-back: new alternative *agmen cōgere* (Liv. 34.28.7; Cic. Att. 15.13.1 *ut nec ducēs sīmus, nec agmen cōgāmus*, L&S), and that line added as an example. The comment on *novissimum agmen* now points to both phrases. L&S cogo added to sources. Sense I.B.3/II.B.4 → `rear-back`.
- felt: new classical alternative *coāctum, coāctī n.* (Caes. BC 3.44; Plin. NH 8.192 *vestis coācta*; both L&S s.v. cōgō), and L&S cogo added to sources.

**Declined**: none.
**For Jack**: *coāctum* is classical and *coāctilia*, the recommended term, is post-classical (Digest). Should *coāctum* lead?

### abeō
**Applied**
- new record `wear-off` ("wear off", of a pain or an illness). The recommended term is *abeō* (Cic. Att. 14.10.2 *nausea jam plānē abiit?*; Fam. 9.20). The alternative is *dēcēdō* (Nep. Att. 22.3 *febrēs*; Cic. Att. 7.2 *quartāna*, L&S s.v. dēcēdō). Sense I.B.1.b–c → `wear-off`.

**Declined**
- The term "Abī, lūdis mē." under talk-nonsense. L&S misprints the line (*Indis*), I could not reach an edition of Plaut. Most. 5.1.32, and the record `youre-kidding` already has *Lūdis mē.*

**For Jack**
- Whether to add *Abī, lūdis mē* (L&S has *Abi, lūdis me, credo*) to `youre-kidding` once the line is checked in an edition.
- Principal parts. L&S gives *abeō* as "ivi or ii"; we write *abiī* only. The record for *eō* writes *iī (īvī)*, but *redeō* also has only *rediī*. Should every compound of *eō* get "(…īvī)", or none? I left this alone so the compounds stay consistent.
- The short *i* of the supine *abitum* (against L&S *ītum*) is already what we write. No action needed.

### audiō
**Applied**
- new record `study-under` ("study under", be the pupil of a teacher), with *audiō* + acc. (Cic. Off. 1.1, Ac. 1.34, L&S). Sense II.A.2 → `study-under`.
- follow-advice: alternative *audiō*, "listen to, heed" (Cic. Fam. 2.7.2; Hor. C. 1.13.13, L&S). Sense II.C → `follow-advice`.
- reputation: alternative *bene (male) audīre* (Ter. Ph. 20; Cic. Tusc. 5.116, L&S), plus the example *erat surdaster M. Crassus; sed aliud molestius quod male audiēbat*. Sense II.D → `reputation`.
- understood-grammar: alternative *audiō* in the passive, "be understood", classical (Quint. 9.3.58 *simul enim audītur coepit*; 8.5.12, L&S).
- listener: alternative *audientēs, audientium m. pl.* (Cic. Brut. 89; Liv. 21.10, L&S).

**Declined**: none.
**For Jack**: on understood-grammar, the only recommended term is late *subaudiō*, while Quintilian's *audīrī* is classical. Should it lead?

### concēdō
**Applied**
- youre-in-the-way: alternative "Concēde istūc paululum." (Ter. Eun. 706, already an example in the record). Sense I.A/II → `youre-in-the-way`.
- humour-someone: alternative *concēdō* + dat., "give in to" (Ter. Hec. 2.2.3; Cic. Mur. 47, L&S). Sense I.B.2 → `humour-someone`.

**Declined**: none. **For Jack**: none.
**verify3**: the example of sense 6 (Cic. Lig. 37) is L&S's text without its bracketed "(sc. Marcellum)" and "(sc. Ligarium)", as the sense-table rules require. Left as it is.

### dēcernō
**Applied**
- decide (was reviewed, now draft): the evidence for *dēcernō* now leads with Caes. BG 4.17 *Caesar hīs dē causīs Rhēnum trānsīre dēcrēverat* (L&S). "decide (of the senate)" was moved from propose's `also` to decide's, because decide already has *dēcernō* and *cēnseō* glossed "of a body, decree". Sense I.A (decree) → `decide`.

**Declined**: none.
**For Jack**: "vote (of a senator)" is still under propose, where *cēnseō* answers it. Should "decree (of the senate)" have a record of its own?
**verify3**: the example of sense 2 (Caes. BG 6.13.5) is L&S's text without its bracketed "(Druides)". Left as it is.

### dubitō
**Applied**
- doubt: the comment on the accusative and infinitive was corrected after L&S I.A.η. It now says the construction is not found in Plautus, Terence, or Cicero, and is usual only from Nepos and Livy on, mostly after a negative.

**Declined**: none.
**For Jack**: on dont-do-that, Plin. Ep. 1.18.5 is quoted as *Quod dubitēs, nē fēcerīs*, but L&S prints *quod dubitas, ne feceris*. Check an edition (I could not reach one).

### gaudeō
**Applied**
- enjoy: alternative *gaudeō* + abl. (Cic. Lael. 82; Hor. S. 1.10.45, L&S), plus the example *gaudē sorte tuā* (Hor. Epod. 14.15). Sense I.g → `enjoy`.
- new record `like-plant` ("like", of a plant: do well in) with *gaudeō* (Plin. NH 19.131 *ūmōre omnia hortēnsia gaudent*; Col. 3.2.16, L&S). Sense I.B → `like-plant`.

**Declined**: none. **For Jack**: none.

### liceor
Nothing to do: the note confirms that the record is right, and that L&S's "B. C." is a slip.

### nōscō
**Applied**
- know-person: removed the duplicate "Traupman 102" from *nōscō*'s evidence.
- new record `acquaintance-person` ("acquaintance", a person one knows). The recommended term is *nōtus, nōtī m.* (Caes. BC 1.74.5; Cic. Cael. 3; Hor. S. 1.1.85, L&S s.v. nōscō). The alternative is *familiāris, familiāris m.* (Cic. Fam. 3.1.2, L&S).

**Declined**: none.
**For Jack**: "Plaut. As. 464" for *at nōsce sānē* (L&S As. 2.4.58) was not checked against a line-numbered text.

### ostendō
**Applied**
- prove: alternative *ostendō*, "show (that)" (Quint. 1.6.6 as the diminutive record has it; Caes. BG 1.21, L&S). Sense II.B.1 → `prove`.
- show: the evidence for *ostendō* gains Plaut. Aul. 640b–641 and Cic. Verr. 2.4.132, copied from records.

**Declined**: none. **For Jack**: none.

### possum
**Applied**
- possible: alternative *quantum potest* (Plaut. Men. 5.2; Ter. Eun. 5.1.20, L&S), plus the example *ībō atque arcessam medicum, quantum potest*. Sense "as … as one can" → `possible`.
- new record `cant-help` ("can't help"). The recommended term is *facere nōn possum quīn* + subj. (Cic. Fam. 6.13.1, Att. 8.14.1); the alternative is *nōn possum nōn* + inf. (Cic. Fam. 1.9.26, 5.14.2; all L&S). Sense "can't help" → `cant-help`.
- influence: corrected the comment. Plautus's *quae in mē plūs potest* cannot show the accusative, because *mē* could be either case. The remark against Traupman is gone.
- no-one-is-obliged-to-do-the-impossible: the comment now says that the noun use of *posse* is Ovid's (Ov. M. 2.483, L&S).

**Declined**: none.
**For Jack**: the records cite Cicero's Laelius as "Cic. Amic." (78 files) and as "Cic. Lael." (93 files). Which should it be? This is a sweep across the whole lexicon, not one fix.

### redeō
**Applied**
- new record `come-round` ("come round", come to after fainting) with *ad sē redīre* (Liv. 1.41; Ter. Ad. 5.3.8; Lucr. 4.1023, L&S), and Publ. I 44 as the example, copied from himself. Sense I.B → `come-round`.
- return: the evidence for *redeō* gains Cic. Sest. 126 (L&S) and Ter. Ad. 579 (from the record), and L&S redeo is added to sources.
- make-up-reconcile: the evidence for *in grātiam redīre* gains Cic. Prov. Cons. 20 and Caes. BC 1.4 (L&S s.v. redeō), and L&S redeo is added to sources.
- come-back-soon: the evidence "Plaut. <em>Men.</em> 225" is now "Plaut. Men. 225b–225c", as the other records cite it.

**Declined**: none.
**For Jack**: none. (L&S's "Cic. Att. 17, 1" is garbled and was not used.)

### sedeō
**Applied**
- inside: alternative *domī sedēre* (Plaut. Aul. 1.1.34; Ter. Ad. 4.5.38; Liv. 3.68, L&S s.v. sedeō), and L&S sedeo added to sources. Sense I.B.2 → `inside`.

**Declined**: none. **For Jack**: none (the note on sit confirms that the record is right).
**verify3**: the example of sense 5 (Ov. F. 1.576) is L&S's text without its bracketed "(Herculis)". Left as it is.

### tegō
**Applied**
- hide-conceal: alternative *tegō*, "cover up, keep secret" (Cic. Sest. 22; Hor. Ep. 1.18.38 *commissum*, L&S). Sense I.B.1/II.B.1 → `hide-conceal`.

**Declined**: none. **For Jack**: none.

### Builder
- concēdō: the page should not pick up the massage example Plaut. Poen. 219–220 (*concessāmus*, from *concessō*).
- concēdō: the allow example Plaut. Men. 158 (*Concēde hūc ā foribus*) uses *concēdō* in the movement sense, not "allow". It can stay as an example of *concēdō*, but should not be taken as evidence for "allow".
- sedeō: many composed and Libellus examples, and look-alike words (*sēditiō, possideō, obsideō, sēdēs, cōnsīdō*), come up for "sed"; the page should take only forms of *sedeō*.

### Group D

## Group D: what was applied

Build: `python3 scripts/build.py --out /tmp/site-D` passes; `consonantal_j.py --check` passes; `check_quantities.py`: 0 unexplained. `verify3.py` was run for all fifteen words (one hit, under dēficiō).

### cōnferō
**Applied**
- collect: `in ūnum locum cōnferre` (alternative; Caes. BG 1.24, Col. 1.6.7, L&S), example *impedīmenta in ūnum locum contulērunt* (Caes. BG 1.24, L&S s.v. *impedīmentum*); sense I.A → collect.
- discuss: `inter nōs cōnferre` (Cic. Att. 1.20.1, Fam. 6.21.2, L&S), with the Att. example; sense I.B.2 → discuss.
- go: `sē cōnferre` (Cic. de Or. 3.213, Caes. BG 2.13, L&S), example *quō mē miser cōnferam?* (Gracch. ap. Cic. de Or. 3.214); sense II.A.1 → go.
- responsible-to-blame: `culpam in aliquem cōnferre` (Plaut. Am. 2.2.156, Ter. Eun. 2.3.97, Cic. Att. 9.2a.1, L&S; Traupman 94, 280). Page 280 added to the record's one Traupman line. Sense II.B.3 → responsible-to-blame.

**Declined**: none.

**For Jack**
- undertake: Traupman's `in sē cōnferre (+ inf.)` answers no sense in L&S (the nearest is II.B.1, *sē cōnferre ad*, "devote oneself to"). The record's comment already says so. Keep it, or drop it?
- The table puts *ut in pauca cōnferam* (I.B.5) and the military sense (I.B.3) under "other" so as to stay at seven senses. Keeping either one would mean dropping the sense "devote, bestow".

### dō
**Applied**
- dinner-party: `cēnam dare (alicui)` (Plaut. Capt. 4.4.2, Cic. Fam. 9.20.2, Mur. 75, L&S), with the Plautus example; sense 1 → dinner-party.
- responsible-to-blame: `vitiō dare (alicui aliquid)` (Ter. And. 8, Cic. Off. 1.71, 2.58, Brut. 277, L&S), example *hoc vitiō datur* (Ter. Ad. 3.3.64, L&S); sense II.K → responsible-to-blame.
- noise: `turbās dare` changed from modern to classical, with the evidence Caecil. ap. Non. 525.4, *ebrius turbam aliquam dare* (L&S s.v. *turba*). The old comment said that L&S does not quote the phrase, which is wrong; it now says what L&S has.
- summons: added to the comment on `diem dare` that classically the phrase means "grant a respite" (Plin. Ep. 3.9.32, L&S s.v. *dō*).

**Declined / no action**
- excite: "Quīnt." had already been changed to "Quint." by another agent.
- BG 1.4 → 1.14: the hostage record already cites BG 1.14.

**For Jack**
- Ter. And. 211 is quoted in two spellings. trick-deceive has *quoi verba dare difficilest*; word-promise has *Cui verba dare difficile est.* (and trick-deception has *cui … difficile est*, citing L&S's And. 1.3.6). Choosing between them needs the edition's text, which is not available here.
- summons: `diem dare` is now labelled honestly (modern, with the classical sense in the comment). Should it be dropped altogether?

### absum
**Applied**
- far: `longē abesse` (alternative; Plaut. Am. 1.1.166 (L&S), Cic. Caec. 20, Traupman 353); sense I.B → far.
- away-absent: the dictionary form is now `absum, abesse, āfuī, āfutūrus`. L&S misprints the future participle as *āfŭtārus*. `check_quantities.py` passes.

**Declined**: none.

### auferō
**Applied**
- steal: `auferō, auferre, abstulī, ablātum` (alternative; Cic. Div. Caec. 19, Verr. 2.4.16, L&S), with the Verr. example.
- nonsense: `Aufer nūgās!` (alternative, *vōx cōmica*; Plaut. Truc. 861, Curc. 2.1.30, L&S); sense II.B → nonsense.
- get-off-scot-free: `inultum auferre` (Ter. And. 3.5.4, Ad. 3.4.8, L&S), with the example *id inultum numquam auferet*; sense II.C → get-off-scot-free.
- remove: the form is now `auferō, auferre, abstulī, ablātum`, with the evidence Ter. And. 1.1.1, *vōs istaec intrō auferte* (L&S).

**Declined**: none.

### cōnscrībō
**Applied**
- compose: `cōnscrībō, …` (alternative; Cic. Att. 13.50.1 *epistulam*, Brut. 132 *librum dē cōnsulātū*, L&S); sense II → compose.

**For Jack**
- draft-military leads with *dīlēctus / dīlēctum habēre*, while recruit has *dēlēctum habēre*. L&S enters the word as *dēlēctus or dīlēctus* and names editors on both sides. Which form should lead in both records?

### dēficiō
**Applied**
- depress: `animō dēficere` (Caes. BC 3.112, BG 7.30, Cic. Rosc. Am. 10, L&S), with the BC example; sense "lose heart" → depress.

**Declined**
- verify3 flagged the example *ā senātū, ā rē pūblicā, ā bonīs omnibus dēfēcerant* (Cic. Planc. 35). It differs from L&S only in word division: L&S prints *republica*. The house's two-word *rē pūblicā* (35 times in the records) was kept.

### eō
**Applied**
- New record `go-to-seed` ("go to seed", of a vegetable; domain natura): `in sēmen īre` (Cato Agr. 161.3, Plin. NH 18.159, L&S s.v. *eō*), with one composed example. Sense I.A.b → go-to-seed.
- successful: `rēs melius it` (Cic. Att. 14.15, 14.20, L&S), with the example *incipit rēs melius īre quam putāram*; sense II.B.4 → successful.
- go-to-bed: the bare evidence "Cic." under `cubitum īre` is now "Cic. Div. 2.122; Cic. Rosc. Am. 64; Plaut. Cas. 4.4.27 (L&S s.v. *eō*)", and an L&S line for *eō* was added.

### impleō
**Applied**
- fill: the form is now `impleō, implēre, implēvī, implētum`. The duplicate L&S *impleo* source line (the www.alatius copy) was removed.

### licet
**Applied**
- even-if: `licet (+ subjunctive)` (Cic. Rosc. Am. 31, Quint. 6.4.15, L&S), with the Quintilian example; sense II → even-if.
- concern-matter: "Cic. Ac. 2.29.93" → "Cic. Ac. 2.93", and the mark is now in house style, "(Lewis &amp; Short s.v. *per*)".

**No action**
- The two *Licet.* replies under allow can stay where they are, as the note itself says.
- *liceō* and *licitus* are informational only.

### nūntiō
**Applied**
- news: `nūntiātum est (mihi)` (Cic. Ac. 1.1, Fam. 15.1.1, L&S; Traupman 350), with the Ac. example; sense I.B → news.
- news: `Bene nūntiās!` (*vōx cōmica*; Ter. Hec. 4.4.20, L&S), with its example; sense I.A.4 → news.

### parcō
**Applied**
- expense: `sūmptū nōn parcere`. This is Cicero's form, the old dative, in place of the proposed *sūmptuī* (Cic. Fam. 16.4.2), with the full Fam. sentence as example; sense I.A → expense.
- New record `spare` ("spare", not harm, show mercy to; verb; domain verba): `parcō, parcere, pepercī, parsum` + dat. (Caes. BG 7.28, Cic. Rep. 3.12, L&S; Phaedr. 1.22.2). Examples: Phaedr. 1.22.2–3, Mart. 14.172.1–2 (both from the loci), and Caes. BG 7.28. Sense II.A → spare.
- leave-no-stone-unturned: `labōrī (operae) nōn parcere` (Cic. Att. 2.14.2, Fam. 13.27.1, L&S), with the example *nōn parcam operae*; sense II.B → leave-no-stone-unturned.
- religious-sacred: Verr. 2.4.129 → 2.4.120 (term evidence and example). L&S s.v. *parcō* gives § 120; s.v. *sacer* misprints it.
- opportunity: the English of Phaedr. 2.8.8–9 is now "“only spare me,” he said; “when I get the chance I’ll slip out again”". *Parcite* does not mean "keep quiet"; the escape record already renders it this way.

### praebeō
**Applied**
- behave: `sē praebēre (+ adjective)` (Cic. Caecin. 26, Cat. 4.12, L&S), with the Caecin. example; sense II.B → behave.

**Declined**
- active: the note asked for "(L&S s.v. *impiger*)" on *sē praebēbat patientem atque impigrum*. *Impiger* is that record's own leading word, so the plain mark is already correct under records.md.

### regō
Nothing to act on.

### sentiō
**Applied**
- notice: `sentiō, …` (alternative; Caes. BG 5.32, Cic. Lael. 103, L&S), with the Caesar example; sense II.A → notice.
- think-believe: `sentiō, …` (Cic. Rep. 1.15, Tusc. 1.6, L&S), with the Rep. example; sense III.A → think-believe.
- agree: `sentīre cum aliquō` (Plaut. Most. 3.3.24, Cic. Att. 7.1.3, L&S), with the example *tēcum sentiō*; sense "agree with" → agree.
- aware: added evidence to the *sentiō* term (Plaut. Truc. 2.6.64, Caes. BG 5.32, L&S).

### vēndō
**Applied**
- sell: added the evidence Cic. Off. 3.51, *vēndō meum nōn plūris quam cēterī, fortasse etiam minōris* (L&S).

### Builder
- absum: `ours.py la absum` also returns *absūmō* examples (consume, donate). The page for *absum* must not pick them up.
- dō: L&S's homographs *dō*² (-dō, "put", in compounds) and *dō*³ (an archaic form of *domus*) are not in the lexicon. Nothing to do.
- Seen in passing, not changed: the sense table for *cōnferō* (I.A) cites *impedīmenta in ūnum locum contulērunt* as "Caes. BG 1.24 (Lewis &amp; Short)", copied from the hindrance record. The quotation is in L&S s.v. *impedīmentum*, not s.v. *cōnferō*.

### Group E

## Group E: what was done with the editor's notes

Build (`build.py --out /tmp/site-E`) passes; `consonantal_j.py --check` passes; `check_quantities.py`: 0 unexplained. `verify3.py` listed one example for all fifteen words (cōnsistō, Cic. Rosc. Com. 48). Its only difference is the house *j*: *injicit* for Lewis & Short's *inicit*. So nothing was changed. All new records and new terms are drafts. Records that were reviewed and that I changed went back to draft, dated 2026-12-02.

### frangō
**Applied**
- New record `break-verb` ("break: damage a thing by breaking it", verb): *frangō* recommended, with evidence Hor. S. 2.8.72 *patinam* and Cic. Att. 4.3.2 *domus frācta conjectū lapidum* (Lewis & Short). The examples are Hor. S. 1.2.128 *jānua frangātur, lātret canis* and one composed sentence (*Cavē nē pōculum frangās!*). Sense 1 now lists it.
- word-promise: new term *fidem frangere* (Cic. Rosc. Com. 16, Lewis & Short s.v. *frangō*; Traupman 111, 408). The bare example *fidem frangere* (Traupman 408) is replaced by Cicero's clause, copied from associate-partner. The frangō sense "break a treaty" now lists word-promise.
- hair, haircut: the English of *comam in gradūs frangere* was "to layer the hair" / "to cut the hair in layers". It now reads "to dress the hair in tiers; in modern Latin, to layer it (cut it in layers)". Lewis & Short s.vv. *frangō* and *gradus*: braids or tiers.

**Declined**
- promise, peace, rule-regulation: *prōmissa*, *pācem*, and *rēgulam frangere* stay credited to Traupman alone. Lewis & Short has no citation for them, so there is nothing to add.

**For Jack**: none.

### laedō
**Applied**
- emotion: new term *laedō, laedere, laesī, laesum*, "hurt, upset, offend (someone)", with evidence Hor. A. P. 103 and Cic. Mur. 87 (Lewis & Short). New example from the loci, Ps.-Publ. A 23: *Amīcum laedere nē jocō quidem licet.* Sense 3 lists it.
- word-promise: new term *fidem laedere* (Cic. Rosc. Am. 111 and Caes. BC 2.44, Lewis & Short s.v. *laedō*). Sense 4 lists it.
- injure: the evidence for *laedō* was a quotation of Lewis & Short's definition. It is now Phaedr. 4.8.6 and Plaut. Truc. 4.3.9 (Lewis & Short).

**Declined**: none. **For Jack**: none.

### accēdō
**Applied**
- come-here: new term *Accēde hūc!*, with evidence Plaut. Men. 432 and Ter. Ad. 970, both from the loci collections, read in a text, so they carry no Lewis & Short mark. Lewis & Short's article does not quote the imperative. New example: *ehō, accēde hūc ad mē* (Ter. Ad. 970). Sense 1 lists it.

**Declined**
- The note on Cic. Lig. 38 is only an explanation; no change.

**For Jack**
- The sense table's example *accēdit enim, quod patrem amō* is cited as Cic. Att. 13.21, Lewis & Short's reference, which gives no section. Whose father is meant could not be checked here. The English reads "I love the father".

### augeō
**Applied**
- volume-sound: new term *sonum augēre*, alternative, period modern. Evidence: M-O s.v. volume (sound), and Suet. Claud. 33 *vōcem* (Lewis & Short s.v. *augeō*) for the classical sense. Sense 1 lists it.

**Declined**: none. **For Jack**: none.

### cōnsistō
**Applied**
- halt: new term *cōnsistō, cōnsistere, cōnstitī*, with evidence Caes. BG 4.5 and Ter. Ad. 2.1.2 (Lewis & Short). New example: Hor. S. 1.9.9 *īre modo ōcius, interdum cōnsistere*. Sense 1 lists it.
- consist-in: new term *cōnsistō* "with in and the ablative", with evidence Caes. BG 6.21 and Cic. Quint. 32 (Lewis & Short), and the Caesar line as an example. Sense 5 lists it.
- lets-stop-here: the term *Hīc cōnsistāmus.* had no evidence. It now has Ter. Ad. 2.1.2 *ōtiōsē nunc jam īlicō hīc cōnsiste* (Lewis & Short s.v. *cōnsistō*), and a Lewis & Short link under sources.
- form-shape: the English of Ov. Tr. 3.10.23–24 now reads "the wine stands frozen solid, bare of its jar, keeping the jar's shape".

**For Jack**
- The supine. The sense table writes *cōnstitī, cōnstitum*, from Lewis & Short's "stĭtum", and the records write three parts. Should the table drop the supine?

**Builder**: see below.

### dēligō (legere)
**Applied**
- choose: the evidence line "Cic. Rosc. Am. 3 fin." now reads "Cic. Rosc. Am. 8", as jury already has it.

### eō (adverb)
**Applied**
- New record `all-the-more` ("all the more", adverb). Terms: *eō magis*, recommended (Cic. Fam. 3.11.7, Lewis & Short s.v. *eō*), and *eō minus*, alternative (Caes. BG 5.9). Examples: the Cicero passage and one composed sentence. The eō sense "by so much" lists it.

**Builder**: see below.

### incidō (cadō)
**Applied**
- meet-by-chance: new term *incidō, incidere, incidī* "with in and the accusative", with evidence Cic. Planc. 99 and Caes. BG 1.53.5 (Lewis & Short) and the Caesar sentence as an example. The comment tells it apart from *incīdō*. Sense 2 lists it.
- New record `fall-on-date` ("fall on", of a date or a feast; domain tempus): *incidō* recommended, with evidence Cic. Pis. 8 and Att. 6.1.26 (Lewis & Short), the Pis. 8 line, and one composed sentence about a birthday on a Sunday. Sense 6 lists it.
- happen: Cic. de Or. 1.26 (Lewis & Short) added beside Traupman 353 as evidence for *incidō*.

**Declined**
- The notes on the homograph and on the supine *incāsum* are explanations; no change.

**Builder**: see below.

### loquor
**Applied**
- fact: new term *Rēs loquitur ipsa.*, with evidence Cic. Mil. 53 (Lewis & Short s.v. *loquor*). Sense 6 lists it.
- contradict-oneself had already been corrected (period classical, Tusc. 1.13 as evidence). I only added the record to sense 3 of the table.

### obtineō
**Applied**
- extend-reach: the gloss of *obtineō* was "extend over, cover (an area)" and is now "occupy, cover (an area)". Liv. 29.27 is added as evidence (Lewis & Short). A new comment says that the word is classically "hold, occupy" and that its use of a region covering an area is Traupman's.

**For Jack**
- Should *obtineō* stay in "extend" at all? Lewis & Short has no "extend over" sense, only holding a territory (I.B.1).

### pāreō
**Applied**
- do-as-youre-told: new term *dictō pārēre*, with evidence Enn. in Cic. Rab. Post. 29 *animadverte ac dictō pārē* (Lewis & Short s.v. *pāreō*), also given as an example. Sense 1 lists it.

**Declined**
- necessity: the note was wrong. The Fam. 4.9.2 passage *temporī cēdere, id est necessitātī pārēre* is in Lewis & Short s.v. *necessitās*, the record's own word, so the plain mark is right.

### precor
**Applied**
- wish: new term *precor, precārī, precātus sum*, "wish (someone something good)", with the dative and the accusative. Evidence: Cic. Pis. 33 and Liv. 24.16.10 (Lewis & Short). The Pis. 33 sentence is a new example. Sense 4 lists it.

**Declined**
- revere: the note was wrong. Lewis & Short s.v. *veneror*, the record's own word, prints exactly *dī quōs nōs colere precārī venerārīque soleāmus* (N.D. 1.119).

### relinquō
**Applied**
- New record `leave-somewhere` ("leave: put something somewhere and not take it with you"). *relinquō* recommended, with evidence Plaut. Men. prol. 28 and Ps. 1.1.53. Examples: Ter. Heaut. 1.1.88 *nihil relinquō in aedibus*, and *Calceōs ad jānuam relinque.* (composed).
- New record `leave-in-a-will` ("leave: at one's death, in a will"; "bequeath" under also). *relinquō* recommended (Cic. Off. 3.93, Ter. Heaut. 3.3.41), and *lēgō, lēgāre* as an alternative (Cic. Caecin. 11). Example: Ter. Eun. 1.2.40.
- New record `leave-some` ("leave: not eat or use it all"). *relinquō* with the dative (Caes. BG 7.34, Hor. S. 2.6.89). Examples: Hor. Ep. 1.7.19 and *Relinque aliquid sorōrī!* (composed).
- New record `drop-everything` (phrase): *omnibus relictīs rēbus* (Plaut. Cist. 1.1.6; Ter. And. 2.5.1; Cic. de Or. 3.51). Examples: Plaut. Rud. 4.6.8 and one composed sentence.
- abandon: the evidence for *relinquō* was the neutral Ter. Phorm. 1.2.22. It is now Ter. And. 4.4.5 and Plaut. Most. 1.3.45, both in the sense "desert" (II.B.1). The comment now points to the leave entries, which are added to related.
- In the sense table, senses 1, 2, 3, and 7 list the new records.

**Declined**
- open: *apertum relinquere*. Lewis & Short has no citation of it, and the record already has a composed example of it.
- The note that the lexicon's examples with *relinquō* (tip, workbench, and others) would fit the new entries: moving examples between records was left alone.

**For Jack**: whether *Accēde hūc!* or *lēgō* should lead anywhere. I did not change who leads.

### spargō
**Applied**
- sprinkle: new term *spargō, spargere, sparsī, sparsum*, with evidence Hor. S. 2.8.87 *gruem sale multō* and Hor. Epod. 5.26 (Lewis & Short). Sense 2 lists it.
- scatter: the term had no perfect, no supine, no gloss, and no evidence. It now has the full form, a gloss, and Cic. Phil. 3.16 and Rosc. Am. 50 as evidence, with a Lewis & Short link.
- splash: Hor. Epod. 5.26 added as evidence.

**Declined**
- The late noun *spargō, -inis* is not in the lexicon; no table.

### vereor
**Applied**
- shy: new term *vereor* with the infinitive, "be shy of, hold back from", with evidence Ter. And. 2.1.23 and Plaut. Mil. 4.4.32 (Lewis & Short) and the Plautus line as an example. Sense 3 lists it.
- be-afraid: the evidence line "Cic. Att. 7.12.3: *vereor nē*" is not in Lewis & Short's article. It is replaced by Cic. Rep. 1.70 *sed vereor nē videātur ōrātiō mea* (Lewis & Short).

### Builder (a word's page should not pick up another word's examples)
- cōnsistō / cōnstō / cōnstituō: the "constit" examples in amaze, apply-for, distance, walker, market-stall, and land belong to cōnsistō. The one in cost-a-lot belongs to cōnstō.
- eō (adverb): in eō est ut (consist-in, going-to), eō tempore (then-at-that-time), and ex eō tempore (lived-happily-ever-after) are the pronoun *is*.
- incidō: in the record not, Hor. Ep. 1.14.36 *nōn incīdere lūdum* belongs to *incīdō*. In the record his, *superincidentibus* is another compound.
- spargō: *aspargī* (after-a-time, after-conjunction) belongs to *aspergō*, and *cōnspargitō* (pastry-case) to *cōnspergō*.

### Group F

## Group F: what was done with the proposals and editor's notes

Build: `python3 scripts/build.py --out /tmp/site-F` passes (17,832 files); `consonantal_j.py --check` passes; `check_quantities.py`: 0 unexplained. The two pending tables (`incido-caedo`, `deligo-ligare`) are now in `data/senses/`, and the build takes them: `l/incido-2.html` (*incīdō*, beside *incidō* at `l/incido.html`) and `l/deligo.html` show their tables. `verify3.py` reported nothing for any of the 16 words, so no example needed re-quoting.

### impōnō
**Applied**
- put: *impōnō* added as an alternative ("put on, set on or in"), with Cic. Tusc. 1.85 and Att. 5.15.3 as evidence and the example Caes. BG 1.51 (*eō mulierēs imposuērunt*). Added the L&S link.
- load: *impōnō* added as an alternative ("put on board, load into"), with Caes. BC 3.103.1 and 3.14.1, and a comment on how it differs from *onerō*. Example: Cic. Div. 2.84.
- name: *nōmen impōnere* added as an alternative (Cic. Verr. 2.3.197; Liv. 35.47.5, Quint. 8.3.7, Tac. A. 4.34).
- trick-deceive: *impōnō* + dative of the person added as an alternative (Cic. Q. Fr. 2.6.5; Nep. Eum. 5.7).
- impose (editor's note): moved the example *Catōnī ēgregiē imposuit Milō noster* from impose to trick-deceive. The comment in impose that explains the "deceive" sense stays.
- senses/impono: put, load, name, and trick-deceive added to the matching senses.

**Declined**: none.
**For Jack**: none.

### statuō
**Applied**
- put: *statuō* added as an alternative ("set up, stand"), with Plaut. Pers. 5.1.7 (*statuite hīc lectulōs*) and Verg. A. 1.724. Example: the Plautus line.
- schedule-verb: *statuō* added as an alternative (Liv. 24.27.1 *statūtus est comitiīs diēs*; Sall. C. 36.2).
- park-car (editor's note): added Plaut. Bacch. 2.3.57 (*nāvem extemplō statuimus*, L&S I.B "bring to a stand") to the evidence, with a comment that the use for a car is modern. The term stays modern.
- senses/statuo: put and schedule-verb added.

**Declined**
- *modum statuere* as a term in limit: the comment on *modus* there already gives it, with Hor. S. 1.2.111.
- remain-stay, Liv. 5.55.1 or 5.55.2: no change needed. The Livy loci collection, checked against Conway and Walters, numbers it V 55, 2, as the record does.
- statūtus/status: only a remark; nothing in a record is wrong.

**For Jack**
- decide (reviewed): its second piece of evidence for *statuō*, Cic. Off. 3.70, is L&S II.C.1 (settling a question between others). It fits the gloss's "settle (a question)", so I left it. If he wants a passage for "make up one's own mind", Cic. Fam. 4.4.4 (*nam statueram in perpetuum tacēre*, II.E) would serve. Changing it would set the record back to draft.

### accidō
**Applied**: none.
**Declined**: none.
**For Jack**
- tell-me-what-happened: *Mihi dīc quid acciderit.* is labelled classical, has no evidence, and its sources say the phrase is composed. I found no ancient passage for it (loci, records). About 30 phrase records are like this: a composed sentence of classical words labelled classical, such as *Tēcum sum.* and *Oculōs claude.* Relabelling them `ours` would make each a coinage that needs a reason, so it needs a ruling for the whole class.
- The euphemism example cited as "Cic. Phil. 1.4" (L&S's chapter) probably stands at 1.10. That needs a text to check; I left it.
- *accīdō* ("cut into, fell") is not in the lexicon: nothing to do now.

### caedō
**Applied**
- New record **cut-down-tree** ("cut down", sense "a tree"; natura, also listed under aedificatio). *caedō* is recommended (Cic. Div. 2.33; Caes. BG 3.29) and *succīdō* is an alternative (Caes. BG 5.9; Liv. 23.24; L&S: rare, not in Cicero). Examples: Caes. BG 3.29 (L&S s.v. *deinceps*) and Curt. 8.2.24 (L&S s.v. *congerō*). Related: chop-wood, tree, axe.
- senses/caedo: cut-down-tree added to I.A.1.

**Declined / For Jack**: none.

### cōnstō
**Applied**
- New record **it-is-agreed** (phrase, sermo). *cōnstat* is recommended (Caes. BG 4.29; Cic. Mil. 15) and *inter omnēs cōnstat* is an alternative (Cic. Phil. 2.106; Caes. BG 7.44, Nep. Alc. 1.1, Quint. 6.1.8). Examples: Cic. Mil. 15 and Phil. 2.106.
- it-doesnt-add-up: *ratiō nōn cōnstat* added as an alternative (Cic. Flac. 69; Plin. Ep. 1.9.1). Example: Plin. Ep. 1.9.1.
- senses/consto: it-is-agreed added to II.B.2 and it-doesnt-add-up to I.B.4.

**Declined**: the notes on *cōnstātūrus*, cost-a-lot, *cōnstāns*, and the "dub." in Inv. 1.62 all confirm that the records are right. No action.
**For Jack**: none.

### dēligō, dēligāre
**Applied**
- bandage: the bare "ligāre" and "dēligāre" are now the full forms *ligō, ligāre, ligāvī, ligātum* and *dēligō, dēligāre, dēligāvī, dēligātum*, as L&S gives them. I added L&S evidence beside Traupman: Ov. M. 7.849 and Phaedr. 5.7.36 for *ligō*; Quint. 2.17.9 and Cels. 2.10 for *dēligō*. I also added a note that *dēligō* is not *dēligere*, "choose", and the L&S links.
- tie: *dēligō* added as an alternative ("tie fast to; moor"), with Caes. BG 1.53.3 and Liv. 2.5. Example: Cic. Verr. 2.5.161.
- The pending table was copied to `data/senses/deligo-ligare.json`, with tie added to sense 1.

**For Jack**
- Verr. 2.5.161: L&S prints "2, 5, 62", which is the chapter. Section 161 falls within chapter 62, so the citation looks right, but it has not been read in a text.
- bandage: *ligō* is the recommended verb, but L&S says *ligō* is "perh. only poet. and post-Aug. prose" and calls *dēligō* "good prose". *dēligō* may deserve to lead.

### ēripiō
**Applied**
- New record **take-the-words-out-of-someones-mouth** (phrase, sermo). Its term is *ōrātiōnem alicui ex ōre ēripere*, with Plaut. Merc. 1.2.64 (L&S) and Traupman 408 as evidence. Example: Traupman's sentence.
- senses/eripio: the new record added to sense 2.

**For Jack**
- The record "word" keeps "you took the words right out of my mouth" in `also` and Traupman's example, so search finds both. He should say whether to drop them from "word".
- The Plautine line itself (its wording and tense) was not read. It is cited only as L&S gives it, with its act and scene number.

### incīdō (cut)
**Applied**
- carve: *incīdō* added as an alternative ("engrave, inscribe"), with Cic. Verr. 2.4.74 and Verg. E. 10.53, and a note on the homograph *incidō*. Example: Cic. Sen. 61.
- break-off: *incīdō* added as an alternative ("break off, interrupt"), with Cic. Q. Fr. 3.1.11 and Hor. Ep. 1.14.36. Example: the Horace line, as quoted in the not record and the loci.
- The pending table was copied to `data/senses/incido-caedo.json`, with carve and break-off added to their senses. The build gives it its own page (`l/incido-2.html`).

**Declined**: the notes on the homograph, *incīsa*, *poēma*, and *incīsōrium* are already right in the records and tables. No action.

### maneō
**Applied**
- spend-the-night: *maneō, manēre, mānsī, mānsum* added as an alternative ("stay the night, stop over"), with Cic. Att. 7.13.7 (*eō diē mānsit Venāfrī*) and Att. 4.18.3.
- spend-the-night (editor's note): the Horace example now reads *in Māmurrārum* (L&S Māmurra; the metre needs the long syllable).
- senses/maneo: spend-the-night added to I.B.1.

### occidō (fall)
**Applied**
- im-done-for: *Occidī!* added as an alternative (vōx cōmica), with Ter. And. 3.4.26 and Plaut. Cas. 3.5.1, and a note telling it apart from *occīdī*, "I killed". Example: Plaut. Cas. 3.5.1.
- senses/occido-cado: im-done-for added to II.A.

### patior
**Applied**
- mind-object: *facile (aequō animō) patī* added as an alternative ("not mind"), with Cic. Fam. 5.7.2 and Plaut. As. 2.2.108. The comment gives the opposite, *molestē / inīquō animō patī* (Cic. Fam. 12.18.1). Example: Cic. Att. 15.2.2.
- suffer-undergo (editor's note): the grammar line now reads "verb, third conjugation (-iō), deponent", the house wording. That is how allow already wrote it, and how the other records write such verbs.
- senses/patior: mind-object added to II.A (end).

**Declined**: passive-voice. The note was only a remark.

**For Jack**
- i-cant-take-any-more: *Patī nequeō amplius.* is labelled classical, but its only evidence is Traupman 109, and the patior article has no such phrase. It is the same question as tell-me-what-happened: keep it as classical, call it modern (Traupman's), or find a passage.

### premō
**Applied**
- overwhelm: *premō* added as an alternative ("weigh down, burden"), with Caes. BG 6.13 and Sall. J. 14.22. Example: the Sallust passage.
- pressure-urging: *premō* added as an alternative ("press, urge"), with Nep. Ages. 6.1 and Cic. Att. 6.1.3.
- press (editor's note): the term now has its full parts, *premō, premere, pressī, pressum*, and Plaut. As. 4.1.30 and Cic. Verr. 2.4.53 were added to its evidence beside Traupman.
- im-sleepy (editor's note): *Somnus mē premit.* now has evidence, Ov. M. 15.21 (*pressus gravitāte sopōris*) and Plin. NH 9.42 (*graviōre somnō premitur*), and the L&S link.
- senses/premo: overwhelm and pressure-urging added.

**Declined**: effort-attempt (the note was only a remark), iron (*vestīmenta premere* is already marked modern), and the etymology (a remark).

### remittō
**Applied**
- New record **send-back** (verb, verba). *remittō* is recommended, with Cic. Att. 9.9.2, Caes. BG 5.47, and BG 1.43. Examples: Cic. Att. 9.9.2 and Plaut. Cist. 2.1.29 (L&S, gaps marked). Related: send, return, refund.
- let-up: *remittō* (intransitive) added as an alternative, with Liv. 40.33.4 (*imbrēs*) and Caes. BC 3.26. Example: the Caesar passage. I used the verb rather than the proposed "imber remittit", since L&S gives only the plural *imbrēs* as subject.
- forgive (editor's note): the term *remittō* went from period "late" to "classical". Its gloss is now "let off, forgive (an offence or a penalty); in the Vulgate, forgive (sins)", with Plaut. Most. 5.2.47, Liv. 40.10.9, and Cic. Phil. 11.18 added before the Vulgate references. The comment says that *peccāta remittere* is the Vulgate's.
- lower-your-voice (editor's note): Cic. Or. 59 added to the evidence.
- relax (editor's note): Nep. Alc. 1 and Cic. Verr. 2.4.137 added to the evidence for *sē remittere*.
- senses/remitto: send-back added to I.A.1 and let-up to II.

**For Jack**
- let-up leads with Traupman's modern *imber dētumēscit*. The classical *remittō* is only an alternative there, and probably ought to lead.

### spectō
**Applied**
- look-at-me: *Hūc ad mē spectā!* added as an alternative, with Plaut. Most. 3.2.149 and Afran. ap. Isid. Orig. 12.8.16. Example: the Plautus line.
- "What are you getting at?": I did not make a new entry. The record point-of-a-matter already answers it with *Quō pertinet?* ("what is it driving at?"), so I added *Quō spectat haec ōrātiō?* there as an alternative, with Cic. Att. 8.2.4 and Phil. 7.26, and added "what are you getting at?" and "what are you driving at?" to its `also`. Example: Cic. Phil. 7.26.
- senses/specto: look-at-me added to I.A and point-of-a-matter to II.B.1 (the sense "tend towards", of things).

**Declined**: the new entry, for the reason above (same sense as an existing record).

### vetō
No proposals or notes, and `verify3` reported nothing.

### Builder
- cōnstō: six examples are of *cōnsistō* ("stop, stand still"; the two verbs share the perfect *cōnstitī*): amaze, apply-for, distance, land, market-stall, walker. The page for *cōnstō* should not pick them up.
- The new one-word term *cōnstat* (it-is-agreed) has a page of its own (`l/constat.html`), apart from *cōnstō*. Whether a form-headword like this should fold into its verb's page, as *est* does, is for the builder.

### Group G

## Group G: applied, declined, for Jack

Checkout note: the repository is on branch `word-senses-2`, not `word-senses` as the brief says. I did not switch branches. Build (`--out /tmp/site-G`), `consonantal_j.py --check`, and `check_quantities.py` all pass (0 unexplained). `verify3.py` listed one example for my words (timeō, Caes. BC 1.64). It is a false positive: the only difference is house *objicere* against L&S's *obicere*.

### metuō
**Applied**
- anxious: added the term *metuō, metuere, metuī, metūtum* (alternative): "fear for, be anxious about", with *dē* + abl. Evidence: Cic. Att. 10.4.6 and Plaut. Am. 5.1.60 (L&S). Added the example *neque tam dē suā vītā quam dē mē metuit* and an L&S source link. Sense table: `anxious` added to sense 5.
- be-afraid: gave the metuō term classical evidence before Traupman: Cic. Sen. 37 *metuēbant servī, verēbantur līberī* and Ter. Ad. 1.2.5 *nec metuit quemquam* (L&S).

**Declined**: none.
**For Jack**: none.

### timeō
**Applied**
- anxious: added the term *timeō, timēre, timuī* (alternative): "be afraid for, worry about", with the dative (*tibi timeō*). Evidence: Ter. Heaut. 3.2.20 *tibi timuī* and Caes. BC 3.27 *quī sibi timuerant* (L&S). Sense table: `anxious` added to the "fear for" sense.
- dont: changed the citation "Jo. 6, 20" to "Vulg. Jo. 6.20" in both the evidence and the example, to match dont-be-afraid.

**Declined**: none.
**For Jack**: none.

### accūsō
**Applied**
- blame: added the term *accūsō, accūsāre, accūsāvī, accūsātum* (alternative): "blame, reproach, take to task". Evidence: Plaut. As. 1.3.21 *quid mē accūsās?* and Cic. Att. 3.13 (L&S). Added the example *Quid mē accūsās?* and a source link. Sense table: `blame` added to sense 1.
- charge-accusation: added Cic. Cael. 7 *numquam, sī sē ambitū commaculāsset, ambitūs alterum accūsāret* (L&S) as the first evidence for the legal sense. Kept Traupman and Publilius.

**For Jack**
- blame: culpō leads the record, but its own comment says it is rare, mostly post-Augustan, and that Cicero says *reprehendere* or *accūsāre*. Should *accūsō* or *reprehendō* lead instead?

### careō
**Applied**
- long-for: added the term *careō, carēre, caruī, caritūrus* (alternative): "miss, feel the loss of". Evidence: Cic. Tusc. 1.88 and Ter. Heaut. 2.4.20 *tuī carendum quod erat* (L&S). Added the example Cic. Att. 7.2.3 *itaque careō aegrē …*, copied from the anxious record, with its source line. Sense table: `long-for` added to the "miss" sense.
- i-feel-better: changed the citation "Cic. Fam. 16.15" to "16.15.1".

**For Jack**
- Sense 4 (stay away from a place): the example is L&S's fragment *aspectū cīvium* (Cic. Cat. 1.17). A full sentence needs the text of Cicero, which I don't have here. A fragment is allowed by the rules, so I left it.
- lack: the evidence line Liv. 3.29.2 *carēbis … praedae parte, mīles* is not among L&S's citations, and I could not check it against Livy here.

### cōnsulō
**Applied**
- care-look-after: added the term *cōnsulō, cōnsulere, cōnsuluī, cōnsultum* (alternative): "look after, see to (someone's interests)", with the dative. Evidence: Ter. Heaut. 4.3.37 and Cic. Off. 1.85 (L&S). The comment sets it against *cūrō* and notes *sibi cōnsulere* and the sense "consult" with the accusative. Added the example *quid mē fīat, parvī pendis, dum illī cōnsulās* and a source link. Sense table: `care-look-after` added to the "look after" sense.

**For Jack**: none.

### dēprehendō
**Applied**
- New record `detect` ("detect: find out what is wrong", verb, verba). It is answered by *dēprehendō*, with evidence from Cic. Cael. 6 and Quint. 12.1.34 (L&S). The comment says this sense is chiefly post-Augustan in prose. Example: Quint. 12.1.34. Related: notice, catch-red-handed, learn-find-out, mistake. Sense table: `detect` added to sense 4.
- surprise: changed the dēprehendō gloss from "catch (in the act)" to "catch unawares, take by surprise". Replaced the bare "Lewis & Short" evidence with Sen. Ep. 11.1 *subitō dēprehēnsus locūtus est* and Caes. BG 7.52.2 (L&S), and adjusted the comment.

**Declined**
- "Caught in the rain" entry: the drafter did not propose it either. L&S's citations for that sense are poets and Curtius only.

**For Jack**
- Quantity of the contracted form: L&S leaves *dēprendō* unmarked. Our records write *prendō* with a short e, the table writes *dēprendō*, and the participle is *dēprēnsus* (long before -ns-). A ruling for *prendō* and its compounds would settle it.

**No action**
- The Quintilian "declension" example (1.6.5) is the detect sense. It sits correctly as an example in the declension record.
- Citation styles: the table already writes "Caes. BC".

### exerceō
**Applied**
- business: added the term *exerceō, exercēre, exercuī, exercitum* (alternative): "run (a business, a shop, an inn); practise (a trade)". Evidence: Dig. 4.9.1.5 *caupōnam vel stabulum*, Dig. 26.7.58, and Cic. Clu. 178 (L&S), plus Traupman 131. The comment says the shop and inn examples are from the Digest jurists. Sense table: `business` added to sense 3.
- trouble-bother:
  - Added Cic. Fam. 12.4.1 and Cic. Tusc. 5.3 (L&S) as evidence for exerceō.
  - Corrected the comment: *exercitus* is "harassed; trying", while *exercitātus* is "practised" and only very rarely "troubled" (L&S).
  - Replaced the Traupman example "*exercitātus* = troubled; trying, tough" with Cic. Mil. 5 *quid magis sollicitum, magis exercitum dīcī potest?* (L&S s.v. *exerceō*).
  - Took page 399 out of the Traupman source line, since nothing else cites it.

**For Jack**
- business: running a shop or an inn is attested in L&S only from the Digest. Is that enough for the term to stand with period "classical"?

### interficiō
**No action**: the one note says the table's translation of Caes. BG 1.12.5 (taken from the kill record) is the drafter's own. Nothing needs fixing.

### meminī
**Applied**
- mention: added Plin. Ep. 1.5.13 *sed tū, quī hujus jūdiciī meministī, cūr oblītus es illīus* (L&S) as an example of meminī "mention". The existing Cic. Amic. 71 example rightly illustrates *commemorō* and stays.

**Builder**: see the end of this report.

### occīdō (occido-caedo)
**Applied**
- youre-killing-me: added the term *Occīdis mē.* (alternative). Register: *vōx sermōnis cotīdiānī: Plaut.; Hor.* Evidence: Plaut. Ps. 4.1.21 and Hor. Epod. 14.5 (L&S). The comment says this sense is very rare and not in Cicero or Caesar. Added the example *occīdis mē, cum istuc rogitās* and a source link. Sense table: `youre-killing-me` added to sense 2.

**Declined**: the drafter's Ter. Ad. 900 *occīdunt mē* is not in L&S's article, so I did not use it.

**For Jack**: the register label is my own choice.

### pellō
**Applied**
- banish: added the term *pellō, pellere, pepulī, pulsum* (alternative): "drive away (worries, sadness, pain, hunger)". Evidence: Cic. Fin. 1.43, Plaut. Most. 3.2.27, and Hor. C. 1.7.31, all as L&S prints them (fragments without the verb). Added a source link but no example, because L&S prints no full sentence. Sense table: `banish` added to sense 3.
- drive-away: the Liv. 1.40 evidence now reads "(Lewis & Short s.v. *rēgnum*)".

### proficīscor
**No action**: the table gives I.B no label, which already deals with L&S's doubtful "ante-class." label.
**Builder**: see the end of this report.

### reperiō
**Applied**
- learn-find-out: added the term *reperiō, reperīre, repperī, repertum* (alternative): "find out, learn, ascertain (that)". Evidence: Caes. BG 1.18 and 6.9 (L&S; *Suēvīs* as L&S prints it). Added the example Caes. BG 2.15 *quōrum dē mōribus Caesar cum quaereret, sīc reperiēbat* and a source link. Sense table: `learn-find-out` added to sense 3.
- find: added Cic. Brut. 197 *quī in lītore ambulāns scalmum repperisset* to the reperiō term's evidence. It is copied from the shore record, where it was read in the text.

### stō
**Applied**
- agreement: added the term *conventīs (condiciōnibus) stāre* (alternative): "keep to an agreement, stick to the terms". Evidence: Cic. Off. 3.95 and Att. 7.15.2 (L&S). Added a source link. Sense table: `agreement` added to sense 3.
- cost-a-lot: added the term *magnō (parvō) stāre* (alternative). Evidence: Hor. S. 1.2.122 and Liv. 23.30 (L&S). The comment notes "mostly post-Augustan". Added the example Liv. 23.30 and a source link. Sense table: `cost-a-lot` added to the "cost" sense.
- stand: changed the term from *stō, stāre* to *stō, stāre, stetī, statum* (L&S). Added Cic. Div. 1.104 *cum virgō stāret et Caecilia in sellā sedēret* (L&S) as evidence.
- here-location: changed *Stātur* to *Statur* (Plaut. Ps. 457b), as the loci file has it.
- responsible-to-blame: put Caes. BC 1.41 *per Afrānium stāre, quōminus proeliō dīmicārētur* (L&S) first. Quintilian's rarer use stays second.

**Declined**: goosebumps / hair standing on end, which is poetic (the drafter said so too).

**For Jack**
- side: the drafter proposed adding *stāre ab (cum, prō) aliquō* (Cic. Brut. 273, Liv. 26.41.17, Liv. 2.12, all in L&S II.B.3). I did not add it. The record is reviewed and is about the physical side (*latus, īlia*), so a verb for "side with" would put a second sense into it. Its `also` list carries "be on the side of, side with" with only Traupman's example. Would you rather have a separate record "side with", with those aliases moved to it, or the term added to side?
- agreement: L&S prints *conditionibus*. I wrote the house *condiciōnibus*.

### videō
**Applied**
- visit: added the term *videō, vidēre, vīdī, vīsum* (alternative): "see (someone), go and see". Register: *vōx sermōnis cotīdiānī: Cic. in epistulīs; Plin. Ep.* Evidence: Cic. Att. 12.14.1 and Plin. Ep. 1.5.8 (L&S). Added the example *quā rē etiam Othōnem vidē* (Att. 12.37.4, L&S) and a source link. Sense table: `visit` added to sense 2.
- understand: added the term *videō* (alternative): "see, realise (that)". Evidence: Cic. Att. 2.2.2 and Lael. 99 (L&S). Added the example *apertē enim adūlantem nēmō nōn videt* and a source link. Sense table: `understand` added to sense 3.
- see: the comment's cross-reference "(see I get it)" now reads "(see understand)", and `understand` is added to `related`.
- how-did-you-find-it: evidence "Hor. *Epist.* I 11, 1" changed to "Hor. Ep. 1.11.1".

**For Jack**
- *vīderit*: business-concern calls *ipse vīderit* a perfect subjunctive, while leave-it-to-me calls it a future perfect. L&S II.B.1 names no tense. The two records should agree, and the choice decides the house spelling of the second person: *vīderīs* if perfect subjunctive, *vīderis* if future perfect (Cic. de Or. 1.246).
- ensure and see-to-it overlap in their aliases. ensure has *vidē ut*; see-to-it does not. Merge them, or cross-link them?
- "look out on / overlook" (of a room or house): L&S I.A.2.b has Plin. Ep. 2.17.13 *triclīnium hortum et gestātiōnem videt* (post-Augustan). No entry covers this; it is a candidate if you want one.

### Builder (page pick-up)
- metuō: harvest's composed example *Jam orȳzam metunt agricolae* is *metō* "reap"; the metuō page should not show it.
- meminī: mention's Cic. Amic. 71 example has *meminisse* "remember"; it should not be shown on the page as meminī "mention".
- proficīscor: examples of *profectō* "certainly" and *prōficiō / prōfectus* "progress" (castrate, checkmate, consistent, development, human, profit, true, whoever, shot-goal, when-is-the-next-train, certainly) should not appear on the proficīscor page.

### Group H

## Group H: applied proposals and editor's notes

Build `python3 scripts/build.py --out /tmp/site-H`: passed. `consonantal_j.py --check`: passed. `check_quantities.py`: 0 unexplained.

### morior
**Applied**
- be-hungry: new alternative term *famē morior, morī, mortuus sum* (evidence Cic. Att. 6.1.6, L&S), with an example (*ut famē senātōrēs quīnque morerentur*) and the L&S link. The four Traupman examples now have *famē* with its long ablative ending (it was *fame*), as L&S marks it.
- ill-be-damned-if: new alternative *Moriar, sī …* (Cic. Att. 8.6.4, L&S).
- Sense table: be-hungry added to sense 2, ill-be-damned-if to sense 4.

**Declined**
- die: add *moritūrus* to the dictionary form. The grammar line already says "future participle moritūrus". Also, the builder takes only the first participle among the parts (*mortuus*), so adding it would link nothing.

**For Jack**: none.

### vīvō
**Applied**
- live-on-food: new alternative *vīvō, vīvere, vīxī, vīctum*, "live on (a food, a means of support)", with the ablative (Caes. BG 4.10; Hor. Ep. 1.12.8; both L&S). The Caesar example *lacte atque pecore vīvunt* (BG 4.1.8) moved here from live-be-alive, as the editor's note asked.
- New record **live-from-hand-to-mouth**: *in diem vīvere* recommended (Cic. de Or. 2.169; Tusc. 5.33; Phil. 2.86, L&S references only). *in hōram vīvere* is an alternative, with the example Cic. Phil. 5.25 (L&S).
- ill-be-damned-if: new alternative *Nē vīvam, sī …* (Cic. Att. 4.16.8, L&S), with the example *… Nē vīvam, sī sciō*.
- Sense table: live-on-food added to sense 3, live-from-hand-to-mouth to sense 4, ill-be-damned-if to sense 7.

**For Jack**
- Should *vīvō* lead live-on-food ahead of *vēscor*? It is the plainer and commoner word.
- L&S quotes no text for *in diem vīvere*, so the new record's recommended term has bare references and no example.

### ajō
**Applied**
- yes: new alternative *ajō, ais, ait*, "say yes, affirm" (Ter. Eun. 252), and the L&S *aio* link. Sense table sense 1 now lists yes.

**Declined / no action**
- The headword is spelled *ajō* by the house rule: nothing to change.
- say: "Ter. And. 1.2.21: *ita ajunt*" matches L&S s.v. *ita*, and the record marks it so. The odd "id. ib. 2, 1, 21" in L&S's *aio* article is cited by no record.

### caveō
**Applied**
- cautious: classical evidence added to the *caveō* term: Cic. Ac. 2.93, *erunt, nisi cavētis* (L&S).
- regulate: *lēge cavēre* now has evidence: Cic. Verr. 2.2.123 and Plin. NH 16.15 (L&S).

### contemnō
**Applied**
- make-light-of: new alternative *contemnō, contemnere, contempsī, contemptum*, with the example Cic. Div. Caec. 39 (L&S). Sense table sense 1 now lists it.

**Not word for word (no change)**
- Sense 2, Cic. Sen. 65: L&S prints *contemni se putant (senes), despici, illudi*. The table leaves out L&S's bracketed *(senes)*, as the rules for sense tables require.

### dēserō, intersum
No proposals or notes. The verify3 check was clean.

### exspectō
**Applied**
- wait-for: new alternative *exspectō, exspectāre, exspectāvī, exspectātum* (Plaut. Bacch. 5.2.86, L&S), with that example.
- wait and wait-for now cross-reference each other in `related`.
- Found on the way: *praestōlor*'s only evidence in wait-for was "L&amp;S". It now has Cic. Att. 2.15.3 and Ter. Eun. 5.5.5 (L&S).
- Sense table sense 1 now lists wait-for.

**For Jack**
- Should *exspectō* lead wait-for? It is the ordinary word.
- Or should wait and wait-for be merged?

### misceō
**Applied**
- mix: the *misceō* term now has evidence: Hor. S. 2.4.24 *mella Falernō* and Ov. M. 4.140 *flētum cruōrī* (L&S).
- topsy-turvy: Sall. Cat. 10.1 is now quoted with *Fortūna*, as L&S prints it and as the cruel record already had it.
- cocktail: added the example *alterī miscēre mulsum* (Cic. Fin. 2.17, L&S s.v. *misceō*).

**Declined**
- New entry "mix a drink": too marginal, and cocktail already covers "mixed drink". The Cicero went into cocktail as an example instead.

**Not word for word (no change)**
- Sense 3, Cic. Leg. 3.19: L&S has a typo there ("om nia"). Our text is right.

### occupō
**Applied**
- New record **get-in-first**: *occupō* + infinitive, "be first to do, beat someone to it". Evidence: Plaut. Ps. 4.1.15, Liv. 1.14, Hor. C. 2.12.28 (all L&S); example from the Plautus line.
- investment: new alternative *occupō*, "lay out, lend at interest" (Cic. Fl. 51; Col. 1.8.13; L&S), with the Cicero example. Traupman p. 394 (*argentum occupātum*) added to the record's sources.
- occupy-seize: the comment now separates two senses. "Be first to do" (with the infinitive) points to get in first. Horace's *occupet extrēmum scabiēs* is filed as "come over (of an illness)". Also added Cic. Fin. 3.67 *locum* (L&S) as evidence, and get-in-first to `related`.
- Horace citation form: race and occupy-seize now have "Hor. Ars 417", as last-final does. "Hor. Ars" is the form most used in the data (52 uses, beside 28 "Hor. AP", 14 "A. P.", and 5 "A.P.").
- Sense table: get-in-first added to sense 2, investment to sense 6.

**For Jack**
- Cic. Fin. 3.67, the theatre passage. The editor quoted it from memory, and it is the natural example for "the seat is taken". I could not check the text here, so I added only L&S's bare *locum*.

### percipiō
**Applied**
- harvest: new alternative "gather in (the crops)" (Cic. Sen. 24, L&S), with an example.
- feel-perceive: new alternative "perceive, notice; hear, catch" (Cic. Or. 8; Caes. BC 3.84; L&S), with an example.
- learn: new alternative "master, take in (an art, rules)" (Cic. Off. 1.60; de Or. 1.127; L&S), with the example Hor. Ars 335–336 in a closer English rendering.
- Found on the way: the sense table listed seven records where *percipiō* stands only in an example, not as a term: produce-food, weakness, floorboards, terrible-frightening, whatever, prove, and air. I removed them.

**Declined / no action**
- The note on Plaut. Amph. word order (editions differ) and the note on "Cic. Or. 2, 8" (our "Cic. Or. 8" is already right): nothing to change.

**For Jack**
- derive-get (reviewed): the *percipiō* gloss "receive, gather; feel (pleasure, grief)" could be narrowed to "get, feel (pleasure, grief) from". That is a matter of taste on a reviewed record, so I left it.

### prōmittō
**Applied**
- New record **accept-an-invitation**: *prōmittō* (*ad cēnam*), "promise to come". Evidence: Plin. Ep. 1.15.1; Cic. de Or. 2.27 (L&S); Plaut. Stich. 596. Examples: Pliny, Plaut. Most. 1131, Plaut. Stich. 596.
- hair: the example "*capillum prōmittere*" had a source mixing Livy and Traupman, and neither prints that phrase. It is now Livy's own words, *satis cōnstat multōs mortālēs capillum ac barbam prōmīsisse*, Liv. 6.16.4 (L&S).
- Sense table sense 2 now lists accept-an-invitation in place of promise, where *prōmittō* answers only sense 1.

**For Jack**
- In hair, the example *comam in gradūs frangere* has the same kind of mixed source line (Quintilian and Traupman).

### respondeō
**Applied**
- New record **live-up-to**: *respondeō* + dative. Evidence: Cic. Fam. 2.5.2 and Fin. 3.8 (L&S); examples Fin. 3.8 and Tusc. 1.3 (L&S). Sense table sense 5 now lists it.
- tit-for-tat: "Ter. Phorm. 1.4.35" changed to "Ter. Ph. 1.4.35".

**For Jack**
- shade: *umbrae respondēre* and *arbor umbrae decem pedum respondit* rest on Traupman 287 alone. Neither L&S *respondeō* nor *umbra* has them. Is there an ancient source (Pliny?), or should they be dropped?

### sum
**Applied**
- how-much-is-it: new alternative *Quantī est?* (Ter. Ad. 5.9.20; Cic. Verr. 2.3.194; L&S), with the Verrines example. Sense table sense 6 now lists it.
- exist: dictionary form changed to *sum, esse, fuī, futūrus*, the same as in be.
- New record **that-is-to-say**: *id est* recommended (Cic. Brut. 172, Lael. 97; L&S s.v. *sum*), *hoc est* alternative (Cic. Quint. 76; L&S s.v. *hic*), with two examples. No concept was added to the sense table, because *id est* stands under the table's "other", which has no concepts.

**For Jack**
- exist, Cic. Top. 27: the record has *tangīque*, while L&S prints *cerni tangive*. Which does the edition read?
- Should *id est* be promoted to a kept sense in the *sum* table?

### vocō
**Applied**
- New record **call-summon** ("call: call someone, call someone over"): *vocō*. Evidence: Caes. BG 1.20 and Plaut. Capt. 2.2.110 (L&S). Examples: Plaut. Aul. 269–270, Plaut. Capt. (L&S), and the composed *ministrum vocā*. Sense table sense 1 now lists it.

**For Jack**
- no-thank-you, Plaut. Men. 2.3.36: L&S prints *tam grātia est* s.v. *tam* but *tum gratia'st* (Brix) s.v. *vocō*. An edition is needed. The Stichus variant (*Vocata est* / *Locata'st*) appears in no record.

### Builder
No page-pickup notes in this group.

### Found in passing (not acted on)
- Several sense tables (*morior*, *vīvō*, *caveō*, *sum*, and others) list phrase records whose term contains a form of the word, such as *Cavē!* or *est mihi*. Those are legitimate and were left. Only *percipiō* had records with no form of the word at all.

### Group I

## Group I: proposals and editor's notes applied

Words: occurrō, subeō, āmittō, cernō, contendō, dēsīderō, fallō, inveniō, mittō, offerō, pereō, properō, restituō, supersum. Every Latin citation added below was read in Lewis & Short's article (via `ls.py`), in the loci collections, or in a record. Build (`--out /tmp/site-I`) and `consonantal_j.py --check` pass; `check_quantities.py`: 0 unexplained.

### occurrō
**Applied**
- mind-the-mind: new alternative term *mihi occurrit* ("it occurs to me"), evidence Cic. Tusc. 1.49 and de Or. 2.104 (L&S), with the example Liv. 25.24.14 *ea cum ūniversa occurrerent animō* (L&S). L&S link added. senses/occurro sense 6 now lists mind-the-mind.

**Declined**
- none.

**For Jack**
- liquid (Plin. Ep. 2.17.25): the editor thinks the text reads *quōcumque locō*, not *quācumque*. The loci collection (`loci-plinius.md`, row II 17, 25) has *quācumque* too, and I could not read an edition here. Check against Mynors.
- meet-by-chance (Phaedr. 3.7.2–3, *forte occurrit*): L&S cites this line for *occucurrit*, and `loci-phaedrus.md` notes that Müller prints *occucurrit*. Decide which edition the record follows, and either name it or change the reading in both the example and the evidence.

### subeō
**Applied**
- mind-the-mind: new alternative term *animum subit*, evidence Liv. 36.20, Liv. 37.49.3, and Ov. H. 18.62 (L&S), with the example Liv. 36.20 *deinde cōgitātiō animum subiit*. L&S link added. senses/subeo sense 4 now lists mind-the-mind.
- risk: example Cic. Rosc. Am. 31 *omnēs terrōrēs perīculaque omnia succurram atque subībō* (L&S II.B.2.c, the division L&S calls "a favorite expression of Cic.").
- house-number (Mart. 1.117.9): the English "go down the Argiletum" is now "go into the Argiletum". L&S has *subīre* + acc. of place as "enter, go up to", not "go down".

**Declined**
- perfect *subīvī* / short-i supine *subitum*: nothing is wrong. The undergo term leaves *subitum* unmarked, which is right, and the table's forms already give *subīvī*.
- *subitus/subitō* note: for information only, no action.
- *perīculum subīre* as a phrase-term: L&S's "favorite expression of Cic." is about *subīre* with evils in general. It cites *perīculum* itself only from the Vulgate (2 Macc. 11.7). So I added Cicero's *perīcula … subībō* as an example at risk instead (above).

**For Jack**
- undergo: its `also` list mixes "go under", "come up to", "face", and "take upon oneself", so the motion senses are hidden under a headword that fits only sense 5. The editor suggests trimming `also` to the "undergo, face" names. This is a matter of how the record is laid out.

### āmittō
**Applied**
- opportunity: new alternative term *occāsiōnem āmittere*, evidence Ter. Eun. 3.5.58, Cic. Caecin. 15, Caes. B.G. 3.18, and Cic. Att. 8.3.6 (L&S), with the example Cic. Att. 8.3.6 (worded as in the sense table). senses/amitto sense 2 now lists opportunity.
- lose-weight: *corpus āmittere* changed from period modern to classical, with the gloss "lose flesh, grow thin" and the evidence "Lucr. 1.1038; Cic. Fam. 7.26.2 (Lewis & Short s.v. *corpus*)" beside M-O. L&S *corpus* link added.

**Declined**
- miss-ones-turn *vicem suam āmittere* labelled modern: L&S has no instance, so the label stands. No change.

**For Jack**
- none.

### cernō
**Applied**
- a-friend-in-need: new alternative term *Amīcus certus in rē incertā cernitur.* (Ennius in Cic. Amic. 64, as read in `loci-cicero-philosophica.md`), with a comment. Source lines added. senses/cerno sense 3 now lists a-friend-in-need.
- see: the evidence for *cernō* was only "L&S s.v. *videō*: syn. *cernō*". It is replaced with Ter. Ad. 3.3.85 *sī satis cernō, is hercle'st* and Cic. Ac. 2.80 *ego Catulī Cūmānum ex hōc locō cernō, Pompejānum nōn cernō* (both L&S). L&S *cerno* link added.

**Declined**
- none.

**For Jack**
- Should Ennius's line lead the record instead of Plautus's *Is est amīcus quī in rē dubiā rē juvat…*? The drafter argues it is better known. I added it only as an alternative.

### contendō
**Applied**
- effort: new alternative term *contendō*, "strive, try hard (to)", evidence Cic. Lig. 6 and Caes. B.G. 5.21 (L&S), with the example Cic. Off. 3.42 (copied from race). senses/contendo sense 2 now lists effort.
- head-for: new alternative term *contendō*, "hurry, march, make for", evidence Caes. B.G. 1.10 and 2.24 (L&S), with the example Caes. B.G. 1.37.4 (copied from speed). Sense 3 now lists head-for.
- competition-rivalry: new alternative term *contendō*, "compete, vie (with someone)", evidence Caes. B.G. 5.17 and Hor. S. 1.9.42 (L&S), with the example Phaedr. 4.25.1–2 (copied from value). Sense 4 now lists competition-rivalry.
- senses/contendo sense 3: the example *in Italiam magnīs itineribus contendit* was not word for word, because L&S prints the phrase without *contendit*. It is replaced with Caes. B.G. 1.37.4 as the speed record gives it.

**Declined**
- compare (Phaedr. 4.25.1–3): no change. In the example *contendēbant* does mean "argue", but the example goes on to *cōnferre … tē*, and *cōnferō* is a term of compare, so the example earns its place there.
- main-street (Plaut. Cist. 534): the editor only notes that he counted it under "hurry". No action needed.

**For Jack**
- none.

### dēsīderō
**Applied**
- require: term changed from *dēsīderō, dēsīderāre* to *dēsīderō, dēsīderāre, dēsīderāvī, dēsīderātum* (L&S, as long-for has it).

**Declined / For Jack**
- none.

### fallō
**Applied**
- wrong-incorrect: new alternative term *fallor, fallī, falsus sum*, "be mistaken (of oneself)", written as the lexicon writes *vincor, vincī, victus sum*. Evidence Verg. A. 5.49, Hor. A. P. 42, and Cic. Rep. 3.35 (L&S I.A.a, "Pass. in mid. force"), with the example Hor. A. P. 42 *…aut ego fallor*. senses/fallo sense 2 now lists wrong-incorrect. This gives *fallor* a word page of its own, as *vincor* has.
- aware: new alternative term *nōn mē fallit*, evidence Cic. Att. 3.23.4, Ter. Heaut. 3.2.3, and Plaut. Bacch. 2.3.64 (L&S II.B.2), with the example Cic. Att. 3.23.4. senses/fallo sense 5 now lists aware.
- pass-the-time: *tempus fallere* had only Traupman as evidence. It now leads with Ov. Met. 8.652 and Hor. S. 2.7.114 (L&S II.C), and gains the register "vōx plērumque poētica: Ov., Hor.; in ōrātiōne solūtā post Augustum" (L&S: "poet. and in post-Aug. prose"), the gloss "while away the time", and a comment that the phrase itself is the reference works'.

**Declined / For Jack**
- none.

### inveniō
**Applied**
- find: the leading term *inveniō* had no gloss and no evidence. It now has the gloss "find, come upon" and the evidence Plaut. Am. 4.1.2 and Caes. B.G. 5.5 (L&S I).
- invent: the Cic. Dom. 1 evidence keeps the name Cicero, but the mark now reads "(Lewis & Short, as Auct. Or. pro Dom. 1)".
- solution: the comment on *remedium* now names the verb: "to find one is *remedium invenīre*".

**Declined**
- *remedium invenīre* as a term at solution: it is a plain combination, and both of the record's quotations (Ter. Ph. 616, And. 468) already show it. I named it in the comment instead and added no term, so no concept goes into senses/invenio.

**For Jack**
- none.

### mittō
**Applied**
- throw: new alternative term *mittō*, "throw, let fly", evidence Caes. B.C. 3.93 and Ov. Met. 11.8 (L&S II.K) and Sen. Ben. 2.17.4, with the example Sen. Ben. 2.17.4 (copied from pass-ball). Also fixed along the way: the recommended term *jaciō, jacere* lacked its perfect and supine, and is now *jaciō, jacere, jēcī, jactum* (L&S). senses/mitto sense 4 now lists throw.
- let-go: new alternative term *mittō*, "let go (of), release", evidence Plaut. Rud. 4.3.77, Hor. A. P. 476, and Ter. Ad. 5.2.5 (L&S II.G), with the example *mitte rudentem, sceleste. — Mittam.* L&S link added. senses/mitto sense 5 now lists let-go.
- let-me-go: in *Mitte mē!* the bare "Plaut." is replaced with Plaut. Cas. 231 (from the loci) and Ter. Ad. 5.2.5 (L&S). The Casina exchange is added as an example, with its source line. In *Mitte mē, sīs!* the bare "Plaut." was removed: I found no passage with *sīs*, so Traupman alone stands.
- dedicate: *librum ad aliquem mittere* gains the evidence Cic. Sen. 3 *hunc librum dē Senectūte ad tē mīsimus* and N.D. 1.16 (L&S s.v. *mittō* II.B). L&S *mitto* link added.

**Declined**
- not-to-mention: the comment on *ut mittam* already says that bare *mittō* "pass over" is Cicero's (Mur. 15) and that no classical *ut mittam* has been found. The period stays modern. I added no separate term, since the record already answers the point.

**For Jack**
- The composed kitchen examples with *mittere* "put in, add" (beat-eggs, cup, ferment, fry, leaven) use Apicius's and Palladius's sense (L&S II.K, Pall. only), not classical prose's. Are they meant as kitchen Latin, or should they use *indere / addere* (Cato Agr. 120 *in amphoram mustum inditō*)?

### offerō
**Applied**
- appear: new alternative term *sē offerre*, "turn up, present oneself (just when wanted)", evidence Ter. Ad. 3.2.24 *opportūnē tē obtulistī mihi obviam* and Cic. Att. 3.10.2 (L&S I), with that line as an example. L&S link added. senses/offero sense 2 now lists appear.
- if: source "Publ. B 1" changed to "Publil. Sent. B 1".

**Declined**
- none.

**For Jack**
- *Bis est grātum quod opus est, ultrō sī offerās* stands in offer, if, and initiative with three slightly different translations ("twice as welcome" / "twice welcome"). Should they share one wording?

### pereō
**Applied**
- die: new alternative term *pereō, perīre, periī, peritum*, "perish, lose one's life", evidence Cic. Cat. 2.21, Cic. Deiot. 25, and Hor. Ep. 1.7.86 (L&S II.B.1), with the example Cic. Cat. 2.21 (as in the sense table). L&S link added. senses/pereo sense 2 now lists die.

**Declined**
- lose-something principal parts: the editor confirms they are correct (*perīvī* is Apuleius only). No change.

**For Jack**
- none.

### properō
**Applied**
- hurry: term changed from *properō, properāre* to *properō, properāre, properāvī, properātum* (L&S). Added the example *erat nihil, cūr properātō opus esset*, "there was no reason why he needed to hurry" (Cic. Mil. 49, L&S).

**Declined**
- none.

**For Jack**
- the-rest and we cite *haec properantēs scrīpsimus* as Cic. Att. 4.4.1, which is how `loci-cicero-epistulae.md` gives it. L&S cites it as Att. 4.4a. Check the letter number against Purser/Perseus.

### restituō
**Applied**
- rebuild: new alternative term *restituō*, "rebuild, set up again", evidence Caes. B.G. 1.28 *oppida vīcōsque, quōs incenderant* and Vell. 2.45.3 *domum ā Clōdiō disjectam* (L&S I.A), with the example Cic. Fam. 12.25a.1 (Minerva). L&S link added. senses/restituo sense 1 now lists rebuild.
- give-back: new alternative term *restituō*, "give back, return", evidence Ter. Eun. 1.2.67, Liv. 3.68, and Caes. B.C. 1.87 (L&S II.A). Also fixed along the way: the recommended term *reddō, reddere* lacked its perfect and supine, and is now *reddō, reddere, reddidī, redditum*, as four other records write it. senses/restituo sense 3 now lists give-back.

**Declined**
- none.

**For Jack**
- rebuild is led by *ā fundāmentīs renovāre*, which has no evidence. *restituō* is the plain classical verb (Caesar, Velleius, Suetonius) and arguably should lead. I left it as an alternative, as the brief requires.

### supersum
**Applied**
- the-rest: new alternative term *quod superest*, "as for the rest", evidence Cic. Att. 9.19.3 and Verg. A. 5.691 (L&S I.A.1), with the example Cic. Att. 9.19.3. L&S link added. senses/supersum sense 1 now lists the-rest.

**Declined / For Jack**
- none.

### Examples that are not word for word (`verify3.py`)
- contendo: fixed (above).
- amitto sense 3, *stultē fēcī, quī hunc āmīsī* (Plaut. Mil. 4.8.66): L&S prints *qui hunc (servum) amisi*. The only difference is L&S's bracketed explanation, which docs/records.md says to drop. Left as it is.
- All the other words: 0 listed.

### Builder
- subeō: most hits for "subi" in the lexicon are *subitō*, *subitus*, *subjiciō*, *subigō*, and *subinde*. The page for *subeō* should not pick them up.
- contendō: *contentus* "satisfied" belongs to *contineō*. Only *contentō fūne* (hollow), *contentīs corporibus* (pressure-physical), and the adverb *contentius* (by-the-means, walk-verb, while) belong to *contendō*.
- dēsīderō: the *such* example (Sen. Ep. 75.1, *dēsidērēmus*) is *dēsideō*, not *dēsīderō*.
- pereō: *perītus*, *perītia*, and *ūsū perītus* (chemical, experience, familiar-with, practical, professional, skill, define, lawyer, legal-of-the-law) must not be picked up by the page for *pereō*.
- subeo and contendo (old layout) list records in `concepts` where the word appears only in an example (e.g. race, speed, value, heavy, be-cross). docs/records.md says `concepts` is for records where the word is a term. I left those lists alone and only added the new term records.

### Group J

## Group J: what was applied

Build (`build.py --out /tmp/site-J`), `consonantal_j.py --check`, and `check_quantities.py` (0 unexplained) all pass. `verify3.py` reports 0 for every word in the group.

### oro
**Applied**
- please: added the term *ōrō tē* (alternative, classical), with evidence Cic. Att. 4.8.1 *dīc, ōrō tē, clārius* (L&S II.B.b) and the same line as an example; added the L&S line for oro. senses/oro: sense 2 → please.

**Declined**: none. **For Jack**: none.

### rogo
**Applied**
- please: added rogō (alternative). Its evidence is Cic. Fam. 10.26 *rogō tē, vidēte, …* and Suet. Claud. 40 *rogō vōs, quis potest sine offulā vīvere?* (L&S II.a "parenthet."), and the Suetonius line is now an example. It is written in its full form *rogō, rogāre, rogāvī, rogātum*, with a grammar line saying how it is used: the bare *rogō* made the builder split it into two words (families.json). senses/rogo: sense 4 → please.
- borrow: added *ūtendum rogāre* (alternative) with Plaut. Aul. 1.2.18 *quae ūtenda vāsa semper vīcīnī rogant* (L&S) and Cato Agr. 5.4. *ūtendum petere*'s comment no longer says "Also ūtendum rogāre". senses/rogo: sense 5 → borrow.
- ask: rogō's comment now says that for asking a question it is the general word of early Latin and less frequent in Cicero, who uses it mostly for asking for something (L&S I.A, II). The gloss is unchanged.

**Declined**: none. **For Jack**: none.

### amo
**Applied**
- like-find-pleasing: added *amō, amāre, amāvī, amātum* (alternative) with Nep. Att. 1.2 *amābat litterās* and Hor. Ep. 2.2.77 (L&S II.C). The comment says it is warmer than *placet*, and that with an infinitive it is poetic and post-Augustan. Added the example Hor. Ep. 2.2.58 *nōn omnēs eadem mīrantur amantque*. senses/amo: sense 3 → like-find-pleasing.
- deservedly: the English of Ter. Ad. 945–946 is now "That is good of you. — Thank you, as you deserve." (L&S II.D).
- thank-you: *Amō tē.* had only the bare "Plaut."; it now cites Plaut. Poen. 1.2.40 *ergō amō tē* (L&S), Ter. Ad. 945–946, and Ter. Ph. 54.
- please: *amābō* had only the bare "Plaut.", "Ter."; it now cites Ter. Eun. 1.2.70 *id, amābō, adjūtā mē* (L&S prints *adjuta*, not *adjuva* as the note had it) and Cic. Att. 2.2.1. The comment adds that Terence always writes it without *tē* and that Cicero uses it only in his letters.
- i-love-you: *Tē amō* had no evidence; it now cites Ter. Ad. 4.5.67 (L&S) and Ter. Ph. 478.
- senses/amo: the straight apostrophe in sense 3's English is now ’.

**Declined**
- The Traupman golf and skating examples (*amō* + infinitive): the note itself says they are fine as Traupman's.

**For Jack**
- Sense 3's example *Alexidis manum amābam* is cited "Cic. Att. 7.2 (Lewis & Short)". The drafter thinks the section is 7.2.3, but no text was available here to check it.

### cognosco
**Applied**
- performance-show: Ter. Hec. 1–3 *neque spectārī neque cognōscī potuerit* now reads "could neither be watched nor given a hearing" (L&S III.A.2, the audience as judges).

### contingo
**Applied**
- touch: added *contingō, contingere, contigī, contāctum* (alternative) with Liv. 1.56.12 *terram ōsculō contigit* and Verg. A. 2.239 (L&S I.A); the Livy line is now an example. senses/contingo: sense 1 → touch.
- adjacent: added *contingō* (alternative), "border on", with Caes. BG 7.7 *quī fīnēs Arvernōrum contingunt* and Caes. BG 1.38 (L&S I.B.3). Plin. NH 3.29, copied from widen, is now an example. senses/contingo: sense 2 → adjacent.
- madness: Liv. 21.48.4 became 21.48.3, to match L&S, since the example carries the L&S mark.
- happen (reviewed, now draft): the Gell. 9.3.5 evidence had left out a word without marking the gap; it now reads *quod eum nāscī contigit …*.
- sweet: the English of Lucr. 1.936–938 now says "coat the rims" instead of "touch" (this is the other contingō, "moisten").

### desino
**Applied**
- stop-cease: the term now has its full form, *dēsinō, dēsinere, dēsiī, dēsitum*.

### fateor
**Applied**
- recognize-acknowledge: the comment on fateor now adds the plain accusative (*vērum fatērī*, *peccātum*) and the use on its own or thrown into a sentence (*lēnō sum, fateor*, Ter. Ad. 2.1.34), all from L&S.

**Declined**
- indicative: the Varro citation is already in the evidence.

### jubeo
**Applied**
- New record **have-something-done** ("have something done", sense "by someone else", verb, verba). *jubeō* leads (acc. + passive inf.), with evidence Liv. 27.16.8 (L&S I.a), Plaut. Stich. 608–609, and Caes. BG 1.7.2. *cūrō* + gerundive is an alternative, with evidence Caes. BG 1.13 and Cic. Att. 8.5.1 (L&S). The examples are Plaut. Stich. 608–609, Plaut. Aul. 244, and Caes. BG 1.7.2, all copied from existing records. senses/jubeo: sense 2 → have-something-done.
- prescription: added *jubeō* (alternative), "tell (the patient) to take", with Ter. And. 3.2.4 and Cic. N.D. 3.78 (L&S II.C), and the Cicero line as an example. senses/jubeo: sense 5 → prescription.

**Declined**
- The L&S misprint (Livy references printed under Terence): the note says these references are not used here.

**For Jack**
- In have-something-done, *jubeō* leads and *cūrō* + gerundive is the alternative. L&S calls *cūrō* + gerundive "very freq., predominant in Caesar", so it could reasonably share the lead.

### moneo
**Applied**
- remind: added *moneō, monēre, monuī, monitum* (alternative) with Cic. Att. 11.16.5 *ōrō, ut Terentiam moneātis dē testāmentō* and Cic. Fam. 3.3.1 (L&S I.b, I.g), and the first as an example. senses/moneo: sense 1 → remind.

**For Jack**
- Cicero's *Laelius* is cited two ways across the lexicon: "Cic. Amic." about 125 times, "Cic. Lael." about 110 (warn has Amic. 88, tell-off has Lael. 88). One form should be chosen and applied everywhere.

### omitto
**Applied**
- The proposed new entry "leave out" was not made: skip-leave-out ("skip", sense "leave out (a page, a question, a part)") already covers it. omittō went there as an alternative instead, with Cic. Brut. 266 *ut omittam cētera quae sunt innumerābilia* and Cic. Att. 8.3.3 *omittō illa vetera* (L&S II.B.1). Added the example Cic. Quinct. 70 *ut alia omittam* and "leave out (a word, a detail)" to `also`. senses/omitto: sense 2 → skip-leave-out. This record was created today by another agent; I re-read it before editing.
- cancel: omittō had no evidence; it now cites Liv. 37.10 *apparātum*, "give up the preparations" (L&S II.A). Its gloss already said "drop (a plan)".
- leave-me-alone: added Plaut. Mil. 4.3.2, Plaut. Stich. 2.2.11, and Ter. Ad. 2.1.18 (L&S I) as evidence for *Omitte mē!*, with a comment that the literal sense is "let go of me" and "leave me alone" is a stretch of it.

**Declined**
- A separate "leave out" entry: it would duplicate skip-leave-out.

**For Jack**
- stop-it has no *omittō*. *omitte* + infinitive, "stop doing", is Plautus's (Pers. 3.3.26 *īrātus esse*) and Cicero's (Cael. 54 *cūrāre*) (L&S II.B.2). It could go into stop-it as an alternative if he wants it there.

### permitto
**Applied**
- leave-it-to: added *permittō, permittere, permīsī, permissum* (alternative) with Cic. Q. fr. 2.9.2 *tōtum eī negōtium permīsī* and Caes. BC 1.36 (L&S II.2), and the Cicero line as an example. senses/permitto: sense 2 → leave-it-to. The proposal's "*Tibi permittō*, I leave it to you (Ter. Ad.)" was not found in L&S in that sense, so it was not used.

**Declined**
- The note about the table's numbering is information only; no action needed.

### pugno
**Applied**
- contradict-oneself: *pugnantia loquī* is now `classical`, not modern; its evidence leads with Cic. Tusc. 1.13 (L&S s.v. pugnō); the comment's "not found in Lewis & Short" clause is gone; and "Don't" in the example's English is now "Don’t". Added the term *sēcum pugnāre* (alternative) with Cic. Phil. 2.18 and Hor. Ep. 1.1.97 (L&S II.A), and Phil. 2.18 as an example. The senses table already linked this record.

### retineo
**Applied**
- delay-linger: added *retineō, retinēre, retinuī, retentum* (alternative) with Cic. Att. 13.14.1 and Caes. BC 3.102 *bīduum tempestāte retentus* (L&S I.A). Added the example Plaut. Ep. 1.1.61 *quid nunc mē retinēs?*. senses/retineo: sense 1 → delay-linger.
- maintain: retineō's gloss now reads "keep up, preserve (a custom, a standard, a limit)", and a comment says it is not used of keeping a thing in repair (that is *tuērī*).
- senses/retineo, sense 1: the example Plaut. Men. 1.2.5 now has the *ego* that L&S prints (the only not-word-for-word example in the group).

### suscipio
**Applied**
- accept-blame: added *culpam in sē suscipere* (alternative) with Cic. Verr. 2.4.91 and Phil. 11.9 (L&S I.B.2.b), and the Verrines line as an example. senses/suscipio: sense 2 → accept-blame; that sense's English apostrophe is now ’.
- New record **have-a-child** ("have a child", sense "become a parent", verb, sermo). *suscipiō* leads ("fīlium … ex aliquā suscipere"), with Plaut. Ep. 4.1.34 and Cic. Phil. 3.17 (L&S II.B.1–b). *pariō* is an alternative "of the mother", with Sulp. ap. Cic. Fam. 4.5.3 (L&S). The examples are Plaut. Ep. 4.1.34 and Cic. Verr. 2.3.161. senses/suscipio: sense 3 → have-a-child.

**For Jack**
- Adding *pariō* as an alternative in have-a-child was my own choice, so that a mother's "have a baby" is covered; it was not in the proposal.

### Reviewed records set back to draft
- happen is the only record I changed that was `reviewed`; it is now `draft`, 2026-12-02. The other records I edited were already drafts.

### Builder
- contingo: the Lucr. 1.936–938 examples in sweet and yucky belong to contingō 2, "moisten", and should not be shown on the page for contingō "touch; happen".
- desino: matches under "desin"/"desit" that are forms of dēsum (even-if Ov. Pont. 3.4.79; bah and where-to Ter. Haut. 587; provide-for Cic. Att. 11.3.3) should not be shown on dēsinō's page.

### Other things noticed (not acted on)
- adjacent repeats several Lewis & Short links in `sources` (jungo, adjungo, conterminus). This was already there; I did not touch it.

### Group K

## Group K: applied, declined, for Jack

Build (`--out /tmp/site-K`) passed; `consonantal_j.py --check` passed; `check_quantities.py`: 0 unexplained.
I did not touch the checkout's branch (it is `word-senses-2`, not `word-senses` as the brief says).

### trānseō
**Applied**
- anyway-moving-on: new alternative term *trānseāmus ad (+ accusative)* (Cic. Inv. 1.30; Liv. 45.37.11, L&S), example *ad partītiōnem trānseāmus*, L&S link; senses II.B.4.a → anyway-moving-on.
- skip-leave-out (new record, "skip: leave out a page, a question, a part"): *praetermittō* recommended (Cic. de Or. 2.111; Caes. BG 7.25, L&S); *trānseō* alternative (Cic. Att. 2.19.3; Plin. Ep. 5.3.6), with a comment that the sense is chiefly post-Augustan; examples Cael. ap. Cic. Fam. 8.11.4 *multa trānsī*, Quint. 12.2.4. Senses II.A.2/II.B.4 → skip-leave-out.

**Declined**
- Principal parts (*trānsiī* vs *trānsīvī*): nothing to fix. The records' *trānsiī* is a choice and the senses table already shows *(trānsīvī)*.

**For Jack**: none.

### veniō
**Applied**
- anyway-moving-on: new alternative term *veniō (nunc) ad (+ accusative)* (Cic. Att. 14.19.5; Rep. 3.33.45, L&S), example *veniō ad recentiōrēs litterās*; senses II.B.2 → anyway-moving-on.
- Citation style: im-glad-youre-back *Catull. 9, 5* → *9.5*; have-lunch *Jo. 21, 12* → *Vulg. Jo. 21.12* (evidence and example); no-thank-you *Verg. <em>Ecl.</em> 10, 77* → *Verg. E. 10.77*, and come-home *Verg. Ecl. 10.77* → *Verg. E. 10.77* (the lexicon has about 170 *Verg. E.* against 40 *Ecl.*); out *Cic. Q. Fr.* → *Q. fr.* (98 against 45).

**Declined**
- L&S's garbled *Cic. Q. Fr. 3, 14, 12*: it is not used anywhere, so there is nothing to change.

**For Jack**: whether to standardise *Verg. E./Ecl.* and *Q. fr./Q. Fr.* across the whole lexicon. Both forms are still widespread; I fixed only the records named in the note.

### arbitror
**Applied**
- i-think-so: new alternative term *Equidem arbitror.* (Ter. Ad. 4.7.30; Eun. 1.2.30 *Arbitror: Certum nōn scīmus.*, L&S), example *Sānumne crēdis tē esse? — Equidem arbitror.*, L&S link; senses II.B.2 → i-think-so.
- think-believe: added Caes. BG 3.28 *arbitrātus id bellum celeriter cōnficī posse* (L&S) to the evidence for *arbitror*.

**Declined**: none. **For Jack**: none.

### colligō (legere)
**Applied**
- collect: the term *colligō* gets its evidence, Caes. BG 3.18 *sarmenta virgultaque* and Ter. Ad. 5.3.62 *stipulam* (L&S).

**Declined / For Jack**: none.

### convertō
**Applied**
- attention: the term *oculōs in sē convertere* becomes *oculōs ad sē (in sē) convertere*. Its evidence is now Nep. Alc. 3.5 *omnium oculōs ad sē*, Cic. Cat. 4.1 (L&S's wording), and Vell. 2.31.1 *tōtum in sē terrārum orbem*, all L&S, with a comment on the construction.

**Declined / For Jack**: none.

### discēdō
**Applied**
- winner: new alternative term *victor discēdere* "come off the winner" (Caes. BC 3.47.6; BC 1.47.1 *superiōrēs*, L&S s.v. *discēdō*), with a comment covering *superior*, *victus*, and *aequā manū*; senses II.A.2.b → winner.
- check-out: the period of *ā dēversōriō discēdere post ratiōnem compōnendam* goes from classical to modern. The whole phrase is Traupman's: I checked it on his p. 215 in the text.
- draw-tie: the evidence for *aequā manū discēdere* is now Sall. Cat. 39.4 plus Caes. BC 3.112.7 *aequō proeliō*, both L&S s.v. *discēdō*; added a link to *discedo*.
- go-away: added Cic. Rep. 6.26 *ille discessit, ego somnō solūtus sum* (L&S) as the first evidence for *discēdō*.

**Declined**
- New entry "come out of it (well or badly)". It is close to performance and draw-tie, so I put the commonest case, *victor discēdere*, under winner instead.

**For Jack**
- introduce cites Cic. Amic. 1 and stay-close cites Cic. Lael. 1 for the same passage. The lexicon uses both forms about equally (125 *Amic.*, 110 *Lael.*), so which one to standardise on is your call.

### fleō
**Applied**
- cry-weep: *fleō* gets classical evidence, Cic. Rep. 6.14 and Caes. BG 1.20.5 (L&S), ahead of Traupman.
- cry-weep: the source of the example *ūbertim flēre* is now "Traupman 280; Suet. Tit. 10 (L&S s.v. *ūbertim*)".

**For Jack**
- In Suet. Caes. 81 the horses *ūbertim flēre*. L&S files this under "neigh", but the drafter reads it as weeping (an omen). The senses table follows L&S for now.

### jūdicō, queror
No proposals, notes, or examples to fix.

### moror
**Applied**
- keep-someone-waiting: new alternative term *moror* (Ter. Heaut. 1.1.120 *egomet convīvās moror*, L&S), with that line as an example; senses II → keep-someone-waiting.
- make-a-long-story-short: new alternative term *nē multīs morer* (Cic. Verr. 2.4.104; Ter. And. 1.1.87 *quid multīs moror?*, L&S); senses sense 5 → make-a-long-story-short.

**Declined**
- *Nōlī nōs morārī*: it has no citation, so I did not add it.

### opprimō
**Applied**
- be-quiet: new alternative term *Ōs opprime!* with register *vōx cōmica: Plaut., Ter.* (Plaut. As. 3.2.40; Ter. Phorm. 5.8.93, L&S); senses I/II.A → be-quiet.
- overwhelm: the bare "Caes. BG 4.15" is replaced by Cic. Cat. 2.8 *opprimī aere aliēnō* (L&S).
- surprise: added Ter. And. 1.3.22 (L&S) beside the M-O line.

### pertineō
**Applied**
- as-for: new alternative term *quod pertinet ad (+ accusative)* (Caes. BC 3.17.3; Sen. Helv. 10.2, L&S), with a note that it is mostly post-Augustan; example Curt. 6.11.30 *quod ad Dymnum pertinet, nihil sciō*.
- point-of-a-matter: new alternative term *Quō pertinet?* (Cic. Agr. 2.20; ND 3.60, L&S), with *illud quō pertineat, vidēte* as an example.
- Senses: the two II.B.2 senses now point to as-for and point-of-a-matter.

**Declined**
- The extend-reach note: nothing to change (L&S's *BG 6, 9* is L&S's own slip).

### revocō
**Applied**
- invite: new alternative term *revocō* "invite back" (Cic. Rosc. Am. 52, L&S; Phaedr. 1.26.7 from the loci), example Rosc. Am. 52.
- take-back-retract (new record, "take back: what one has said, promised, or done"): *revocō* recommended, with a comment that the sense starts with Ovid (Ov. M. 9.617; Sen. Ben. 4.39.2, L&S); *retractō* alternative, chiefly poetic (Verg. A. 12.11, L&S, also used as the example).
- encore (new record, verb, ludi): *revocō* (Cic. Arch. 18; Tusc. 4.63, L&S), with a comment that Latin uses the verb and has no noun; examples Liv. 7.2 and Cic. Sest. 123 *Mīliēs revocātum est.*
- Senses: II → invite, I.B.2.b → take-back-retract, I.A.2.b → encore.

**Left as they are**
- verify3 flags senses 4 and 6. The only difference is L&S's bracketed explanations, *(homines)* in Caes. BG 3.17 and *(Andronicus)* in Liv. 7.2, which records.md says to leave out. Otherwise both examples are word for word.

### sustineō
**Applied**
- provide-for: new alternative term *sustineō* (Cic. Rab. Post. 43, also used as an example; Verg. G. 2.514–515, L&S).
- suffer-undergo: new alternative term *sustineō* (Cic. Tusc. 5.16; Caes. BG 1.31, L&S), example Plaut. Merc. 2.4.8.
- Senses: II.B.1 → provide-for, II.B.2/3 → suffer-undergo.
- support: added sense "hold up, bear the weight of", a gloss, a grammar line, evidence Cic. Sen. 33 and ND 2.101 (L&S), and two more names under `also`.

**Declined**
- The exam note on the page numbers: both are right. In Traupman's text *probātiōnem sustinēre* is on p. 30 and again on p. 392 (and in the glossary near p. 357).

### Builder (pages that pick up another word's examples)
- *trānseō*: the page picks up *trānsēgit* (Tac. Agr. 4.2, from *trānsigō*) in rear-bring-up and youth-time-of-life, and the *trānsenna* examples in nap, roller-shutter, and with-the-light-off.
- *colligō, colligere*: the page picks up examples of *colligō, colligāre* (Plaut. Epid. 5.2.29 *conligā* in closely; Cic. ND 1.9 *conligātae* in series).
- *convertō*: the page picks up *converrō* (Cato Agr. 143 *conversam*, in chore and tidy-up).
