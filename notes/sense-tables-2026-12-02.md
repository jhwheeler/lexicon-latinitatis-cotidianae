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


# The second pass: 183 more verbs

The next 183 verbs by frequency (182 tables in the repository; the table for *comparō* "get ready, buy" waits until the builder can tell it from *comparō* "compare", whose dictionary form is the same). In all: 370 changes applied, 50 proposals or notes declined, 69 points left for Jack, and 22 notes for the builder.

## For Jack

- **cōnsuēscō**: punctuation: the Seneca reading (assuēvimus) was checked only against the Latin Library text, not against Reynolds's OCT, which may print adsuēvimus.
- **excutiō**: search-luggage: its only other source line names the readers. The phrase sarcinās excutere itself is a combination of excutere (to search) with a noun. Should it stay a term, or become an example?
- **habitō**: Ter. Eun.: address-postal cites "320c–321" and live-dwell "322" for the same exchange. In the Perseus (Parry) text, Unde est? … Ubi habitat? is 320 (parts c–e) and Nē id quidem … In viā is 321. The Oxford numbering, which the records use, could not be checked here. address-postal's "320c" is a Perseus part label in any case.
- **intendō**: point: digitō intentō has no evidence, and its only example is from a reader. It is a plain combination of attested words: keep it as a term, or move it to the examples?
- **prōdūcō**: sleep-in: somnum in multum diem prōdūcere is still marked modern. The construction is ancient (Suet. Aug. 78), but the words in multum diem are Morgan–Owens's. Keep it modern, or relabel it post-classical?
- **requīrō**: Should the records settle on one abbreviation for De amicitia, Cic. Amic. or Cic. Lael.?
- **volvō**: Ter. Eun. 5.9.55: the Perseus (Parry) text reads "satis diu hoc iam saxum volvo", so the line is volvō in that edition, though not in Lewis & Short's word order. The drafter remembered the Oxford text as reading vorsō, and I could not check that. The volvo sense table cites the line only "as L&S cites it", so nothing quotes it as an example.
- **appetō**: The sense table puts `desire` under sense 1 ("reach for"), because the desire term's gloss begins "reach for" and its first evidence is Div. 1.46 (*sōlem manibus adpetere*). Is "reach for" right under desire?
- **īnstō**: present-tense: should *tempus īnstāns* (now post-classical, Charisius only) cite Quint. 5.10.42 and be called classical? L&S cites that passage, but I couldn't read it here (the Latin Library didn't answer). It may be about time in argument (past, present, future) rather than the grammatical tense.
- **commendō**: Publilius is cited "Publ." in 32 records and "Publil." in 55. Which should be used everywhere? That is a sweep across other agents' records, so I left it.
- **contrahō**: pucker: *ōs contrahere* (recommended, classical) has no evidence. It isn't in L&S s.v. *contrahō* (which has *frontem, supercilia, collum*), nor anywhere in the L&S text, Morgan–Owens, or Traupman. The record comes from the readers. Mark it ours, with a comment, or leave it?
- **contrahō**: debt: the *aes aliēnum* term still has a bare "Cic." evidence line. It wasn't in the notes, so I left it.
- **expediō**: solve: the example Cic. Fam. 13.26.2 (*explicēs et expediās*) belongs to the "settle affairs" sense (II.B.1). The editor suggests dropping it in favour of the Phaedrus line. In this record it illustrates *explicō* "sort out, settle", which is glossed to match, and you had reviewed the record, so I left it.
- **expediō**: solve: the *expediō* gloss joins "get out of a difficulty" (Pis. 74) with "work out" (Phaedrus). Should it be narrowed to "work out, explain", with Pis. 74 dropped?
- **hauriō**: breathe: *īnspīrō* "breathe in" is Traupman's alone, and its classical sense differs. Should it be marked `avoid`, as drafting.md has it for a phrase book's Latin that doesn't mean its English? It stays an alternative (modern) for now.
- **dūrō**: the Pliny passage for *ōvum dūrātum* is given only as L&S cites it (*ōva in aquā* under *dūrāre*). I could not reach a text of Pliny here. If the passage says something else, the term should go back to modern.
- **hortor**: a-willing-horse-needs-no-spur, which you have reviewed: should *currentem hortārī* become an alternative term? L&S has it at Cic. Fin. 5.6 and Att. 13.45.2 (s.v. *hortor*) and at Att. 5.9.1, 6.7.1 (s.v. *currō*). The record already names it in the comment of *currentem incitāre*. I left the record alone, so it stays reviewed.
- **minuō**: make-smaller and decrease now overlap: both lead with *minuō* in the sense "make less". Should they be merged, or make-smaller kept for the literal "cut up, make physically smaller"?
- **perficiō**: The records disagree on *ascīscō*. Recruit and adopt-take-up write *ascīscō, ascīscere*; integrate deliberately leaves *asciscō* unmarked, with a note ("Left unmarked until checked"), and its Archias example has *asciscendum*. I left integrate as its note says. One spelling should be chosen, and the note removed or applied everywhere.
- **comparō (from *parō*; the table is held back in `pending/`)**: alternate: in *tandem ita comparātum est ut alternīs diēbus summam imperiī habērent* (Liv. 4.46), which verb is it? It could be *comparō* "compare" II.B (*comparāre inter sē*, colleagues dividing duties) or this verb's I.B (*ita comparātum est*). It is not in L&S, and Livy's context needs reading.
- **abduco**: hijack: the evidence line "Cic. Verr. 2.3.34: *vī abductam*" takes over Lewis & Short's "2, 3, 34", in which 34 is the chapter. In the records' style that reads as § 34. The passage (Tertia, daughter of Isidorus) should be about § 78, but I could not open a text to check it, so the line is unchanged.
- **agnōscō**: recognize-acknowledge: the evidence line cites Fam. 5.20.5, but L&S cites the passage as Fam. 5.20.3. I could not read an edition with section numbers here, so I left it unchanged.
- **agnōscō**: accept-blame: the recommended term "culpam in sē recipere / culpam agnōscere" has no gloss and no evidence. Neither phrase is in Lewis & Short or Traupman (I searched the whole L&S text). L&S has *crīmen agnōscere* ("admit the charge"; Tac. Ann. 6.8, Cic. Rab. Perd. 6), which is not quite "accept blame". Changing or replacing a recommended term is your decision.
- **complector**: with-pleasure: cites *Complectere. — Faciō lubēns.* as Plaut. Asin. 615–615b. L&S's similar exchange is Truc. 2.4.19, a different passage. The "615b" suggests the line was read in Leo's text, but I could not check it here.
- **exstinguō**: switch-off: you last saved this record (it was still a draft), so you may want to look at the change of period.
- **invideō**: Cicero's *Pro Flacco* is cited as both "Cic. Fl." and "Cic. Flacc." across the records. Which one should be the standard?
- **ulcīscor**: get-even: the note suggests quoting Caesar's actual words, from BG 1.14.5: *quōs prō scelere eōrum ulcīscī velint*. I could not check this against an edition here.
- **ulcīscor**: Publilius is cited in at least four forms across many records: "Publ. S 48", "Publil. A 41", "Publil. Sent. A 41", and "Publil. Syr. A 41". "Publ." and "Publil. Sent." are the most common. Making them uniform is a sweep across all the records, and which form to use is your choice.
- **accendō**: switch-on: confirm that the ruling of 16 November reaches *accendō* for a light switch. The change is made and is easy to undo.
- **accendō**: candle lists "light a candle" among its names but has no verb as a term. I did not add one.
- **dēcēdō**: The English of Off. 2.64 differs from record to record ("one's right" / "one's rights" / "your rights", "generous" / "gentlemanly"): generous, gentleman, oneself, sometimes, and now compromise. This is a matter of taste, so I left it.
- **efferō**: Cic. Fin. 5.42 has two readings: *sī vīcērunt* in defeat and weaken, *sī vīcerint* in depress (which is what Lewis & Short prints s.v. *dēmittō*). An edition must decide, and I cannot read one here.
- **impediō**: radio and television-set, Traupman 53. The printed page (PDF p. 53), radio: "turn on (off) the radio radiophōnum excitāre or impediō -īre -īvī -ītus (expedīre)". Television: "turn on (turn off) the television tēlevīsōrium excitāre (impediō -īre -īvī -ītus) (expedīre)". The page itself is ambiguous: the radio entry makes *impedīre* a second word for "on", while the television entry puts it in brackets like an "off" word. Lewis & Short has no such sense of *impediō*. The examples were left as they are.
- **mūniō**: wrap-up-warm leads with the modern *sē bene operīre* (Traupman). The classical *mūnīrī* now stands beside it as an alternative. Should it lead?
- **mūniō**: pave-the-way leads with *viam facere (ad)* (Velleius and Traupman). Cicero's *viam mūnīre* is the same image as the English and could lead.
- **dēdō**: check the idle replacement. If he prefers to keep *ōtiō sē dēdere*, it has to become a composed phrase, because we found no citation for it.
- **faveō**: couple-a-few's translation of the Catullus line differs from the other records on purpose (see above). Say if it should match them.
- **jūrō**: the Cic. Sull. 34 example (also the jūrātus evidence) reads *quae jūrātus in maximā contiōne dīxissem*. L&S prints *haec, quae jūrātus in maximā contiōne dīxī* and cites it as "Sull. 11", which is the chapter, so section 34 is consistent. Whether the edition reads *dīxī* or *dīxissem* has to be checked in a text, and none is available here.
- **recitō**: optionally, drop "say by heart" from recitō's gloss in his mind. The data needs no change.
- **ūrō**: say if he wants "the shoe pinches" as an entry of its own.
- **adjungō**: The join record mixes two senses now: joining things (*jungō*, magnetic tiles) and joining people (*sē adjungere*). Should it get a `sense`, or should the people sense have its own record?
- **cingō**: surround: Caesar's text (BG 1.38.4) has *ut circinō circumductum* between *Dūbis* and *paene*, which is where the ellipsis came from. Do you want the line re-quoted from an edition, without the L&S mark? No edition can be read here.
- **condemnō**: evil: the example Cic. Cat. 1.4 is quoted as L&S prints it s.v. *inertia*, *mē ipsum inertiae nēquitiaeque condemnō*. The drafter recalls *sed jam mē ipse inertiae nēquitiaeque condemnō* in the modern editions (Clark, Maslowski). This needs an edition, so nothing was changed.
- **egeō**: The records cite the *Laelius* as "Cic. Amic." about 125 times and as "Cic. Lael." about 116 times. Which abbreviation do you want throughout? Changing it is a repo-wide pass, which I did not do.
- **portō**: Should *umerīs portāre* (Horace) become the recommended term, with *in umerīs portāre* (ours) deleted? Under "a coinage that says what an attested word says is not entered" it should. But the record's `review.by` is you, so I left the decision to you. Horace's phrase is about a traveller carrying bread, not a child.
- **recūsō**: sing-a-lullaby: L&S numbers the line Pers. 3.17 and prints *iratus mammae, lallare recusas* with a comma. The record has 3.18, presumably the modern line number, and no comma, but keeps the L&S mark. Should it be checked in an edition, and should the mark go?
- **simulō**: Should *simulō*, the ordinary verb for pretending that something is so, lead pretend? Or should *fingō* stay first because of the play sense of the record?
- **vacō**: upper: *tōta domus superior vacat* is cited "Cic. Att. 12.10 (Lewis & Short)", but L&S s.v. *vacō* prints "id. ib. 13, 12, 10", after Att. 13.52.1. The record's reference is not L&S's, so either the mark or the reference is wrong. The letter needs checking in Purser/Perseus, which cannot be read here.
- **possideo**: The Latin Library text of Aul. 3–4 is *hanc domum / iam multos annos est cum possideo et colo* ("cum", and "et colo" at the end). Both records quote Lewis & Short's shortened *quom* form, with the mark. Should they quote the edition instead?
- **sterno**: `spread-cover` leads with *sternō*, whose sense "lay out a covering" is mostly poetic and post-Augustan in Lewis & Short. Keep it as the leader, or prefer a plainer prose verb?
- **cōnfīdō**: Terence's play is written two ways in the data: "Ter. Heaut." about 165 times, "Ter. Haut." about 91 times (the confidence record uses Haut.; moment-time uses Heaut.). Making them one form touches about 60 files, so it needs your choice of form and a separate pass.
- **ērigō**: Should `sit-up` lead with *sē ērigere*? Lewis & Short's citations show a person raising himself up, not "sitting up" in so many words; the passage that comes nearest is Horace's diners. You may prefer another phrase, for example one with *in cubitum*, which I did not find attested in Lewis & Short.
- **inclūdō**: prison is a noun record, and this verb phrase now stands among its terms (the record already lists "put in prison, lock up" among its other English names). Keep it there, or move it to the examples?
- **inclūdō**: Not a group J change: the prison record's sources already list the custodiarius link twice. I left that alone.
- **praeferō**: basketball: Traupman 43's *Corbifolle intus lūdere praeferō* uses *praeferō* + infinitive. Lewis & Short has that construction only in Hor. Ep. 2.2.184 and Columella. Do you want a note that this is a modern idiom, with *mālō* as the classical way to say it? It is Traupman's own sentence, so I did not change it.
- **rēgnō**: No record has Lewis & Short's frequent bad sense, "lord it, domineer". No entry was proposed, because it is mostly said of political tyranny.
- **oppōnō**: — the Q. Fr. letter is cited as L&S numbers it ("2, 8 (10), 1" → 2.8.1). The house cites Cicero's letters by Purser's sections, which may be 2.10.1, and that could not be checked here.
- **adveniō**: Abbreviation of the *Heauton timorumenos*. The records use both forms: `Ter. Heaut.` in about 120 files, `Ter. Haut.` in 56 (91 citations, e.g. confidence, how, and the adveniō table itself). The majority is *Heaut.*. Making them all one form means a repo-wide replace across files other agents are editing now, so it is not done here. Which form should stand?
- **coeō**: split-the-bill: the record quotes Ter. Eun. 539–540 with *coiimus*; L&S (Eun. 3.4.1) prints *coimus*. The edition could not be read here. The line should follow the edition the record cites.
- **ēvertō**: destroy: the evidence line "Cic. Off. 1, 24 (Lewis & Short)" uses L&S's chapter number. The section (82–84?), where *urbēs ēvertere* stands beside *dīripere*, needs the text, which I could not read here.
- **ēvertō**: flip-over (not one of my notes, seen in passing): it sits in domain `corpus` and has an unsourced term *sē invertere*. Worth a look.
- **flectō**: Should *dextrōrsum sē flectere* stand in turn-right by analogy with Caesar's *sinistrōrsus sē flectit*? I found no instance of it.
- **ingredior**: in-over-your-head: L&S I.A.2 cites Quint. 12 prooem. 4 *hoc mare (ingredī)* as a possible ancient parallel to *Magnum mare ingrederis*. I could not read the passage, so the comment is unchanged.
- **surgō**: loins: Plaut. Epid. 733 reads *Lumbōs porgite atque exsurgite*. L&S (Ep. 5.2.68) quotes the line as *lumbos surgite atque extollite*, which is an edition difference. Should the record name its edition?
- **surgō**: steam: the record has three composed examples (*Vapor surgit.*, *Vapor exit.*, *Vapor ex aquā fervente surgit.*). That is one more than the drafting rule allows. L&S has *surgō* only of a flame, and in poetry of night and darkness, not of steam. Which, if any, should be cut?
- **violō**: violate: the gloss is L&S's Victorian string ("treat with violence, injure, dishonour, outrage, violate"). The proposed shorter gloss is "violate, do violence to; break (a law, a treaty)". That is wording, so it is left for you.
- **aequō**: Should "match" (be as good as) have its own verb entry? For now, aequō is an alternative under equal, and that entry is found by "match (be as good as)".
- **collocō**: A "put to bed (a child)" entry: no record covers it. Tuck-in has operiō, and go-to-bed covers only the person going. The evidence is Ter. Eun. 593 (L&S 3.5.45) "deinde eam in lectum illae conlocant", with Donatus calling the verb the proper word, and Cic. Tusc. 2.39 aliquem in cubīlī (collocāre). Do you want the entry, with in lectō collocāre?
- **reprehendō**: blame: culpō leads, yet its own comment says Lewis & Short calls it rare, mostly post-Augustan and not Ciceronian, and that Cicero says reprehendere. Should reprehendō be recommended beside culpō, or lead?

## For the builder

- **volvō**: cōnsuēscō: a search for "consue" also finds cōnsuēfaciō and cōnsuō (sew). Neither belongs on the page for cōnsuēscō.
- **torqueō**: None of these notes was about pages picking up another word's examples.
- **comparō (from *parō*; the table is held back in `pending/`)**: restō: the example in encourage-hearten (Phaedr. App. 23.4–6, *cōnfirmātus restitit*) is *resistō*, not *restō*. The page for *restō* should not pick it up.
- **comparō (from *parō*; the table is held back in `pending/`)**: The two verbs *comparō* have the same forms and are now both terms in records: "compare" in compare; "get ready, buy" in prepare, buy, and prepare-oneself. Under `word_homographs` they will be read as one word with one page until the builder can tell them apart.
- **comparō (from *parō*; the table is held back in `pending/`)**: The examples of *comparō* in army, car, crew, dwelling, finances, head-for, influence, petrol, petrol-station, proofread, speed, ticket, and war belong to the page of *comparō* "get ready, buy", not to the page of *comparō* "compare".
- **comparō (from *parō*; the table is held back in `pending/`)**: comparō "compare", they-make-a-pair: *Pār bene comparātum* belongs to "compare" (I.A); nothing to change.
- **tribuo**: comparo-paro: the examples of *comparō* "get ready, buy" (army, car, crew, dwelling, finances, head-for, influence, petrol, petrol-station, proofread, speed, ticket, war) should go on this word's page, not on the page of *comparō* "compare". The two have identical forms. (This is group C's word as well.)
- **tribuo**: pergo: the page for *pergō* should not pick up *aspergō, dispergō, expergīscor, expergēfaciō, pergrātus, pergraecor, pergula, pergamēna,* or *experrēctus*.
- **tribuo**: provideo: the page for *prōvideō* should not pick up the *prōvīsō* example (Plaut. Men. 704, how-soon), the adverb *prōvidē* (Comen. OP 110, carefully-cautiously), or the *imprōvīsus/imprōvidus* examples (bitter, officer-military, set-foot-on, shot-gun, sudden, suddenly, surprise, surprise-unexpected-thing).
- **ulcīscor**: complector: *complexāns* (Vulg. Mc. 10.16, in bless) is from *complexor*, and the noun *complexus, complexūs* appears in always, he, let-him, in-someones-arms, how-much, hug, wish, car-door, and grandfather. A page for *complector* should not pick these up.
- **ulcīscor**: ēducō: the examples in adopt-child, childhood, and since-a-time (Ter. Ad. 47–48 *ēdūxī*) belong to *ēdūcō, ēdūcere*. A page for *ēducō, ēducāre* built from the spelling alone may file them wrongly.
- **urgeō**: None of my words had a page-pickup note.
- **urgeō**: For whoever does the next style sweep: about 75 records still write "Caes. B.G." against more than 800 places that write "Caes. BG". I fixed only severe-harsh, where the note asked for it.
- **ūrō**: dēdō: `ours.py la dedit` returns about thirty examples of *dedit* (from *dō*). The page for dēdō should not pick them up.
- **ūrō**: narrō: ēnarrō, renarrō, narrātiō, narrātor, and ēnarrātiō should not be listed on narrō's page.
- **vacō**: None of my words' notes was a page-pickup note.
- **vexo**: egredior: Quint. 1.1.27 *extrā praescrīptum ēgredī* (the line-drawn example) is literal. On *ēgredior*'s page it belongs with I.A.1 (go out, beyond a line), not with "digress".
- **vexo**: vexo: the masseur example (Plin. Ep. 10.5.1 *gravissimā valētūdine … vexātus*) and the cough example (Mart. 11.86.1) show the illness sense (table sense 3). They should be filed there on *vexō*'s page.
- **vinciō**: None of group J's notes were page-pickup notes.
- **vindicō**: oppōnō: the records `eclipse` and `theory` (Cic. Rep. 1.25 *lūnae oppositū*) have the noun *oppositus, -ūs*, not the verb. The page for *oppōnō* should not pick them up.
- **violō**: ōrnō: the page for *ōrnō* should not pick up examples of cornū, cornīx, cornus, fornix, fornāx, ornus, Cornificius, ornithōn, exōrnō, subōrnō, adōrnō, ōrnātus (noun), ōrnāmentum, ōrnātrīx, or ōrnātrīna. Only the examples in decorate, available, possibility, massage, occupy-busy, off, reform, pastry-case, christmas-tree, inheritance, kitchen-foil, vine-leaf, and adjective are of *ōrnō* or its participle.
- **vīsō**: None. None of this group's notes were about pages picking up examples of another word.

## What each group did

### Group A

## Group A: sense-table follow-ups applied

### admittō
**Applied**
- gallop: equō admissō added as alternative (at full gallop), with Caes. BG 1.22 and BC 2.34; Caes. BG 1.22 as example.
- do-wrong: admittō added as alternative (commit, be guilty of a wrong), with Ter. Heaut. 5.2.83 and Cic. Fam. 3.10.7; the Heauton line as example.
- admit-let-in: Cic. Phil. 2.105 (Casīnō salūtātum veniēbant; admissus est nēmō) added as evidence beside Nepos and Cic. Att. 13.52.
- senses/admitto: gallop added to I.B.4, do-wrong to II.C.

**Declined**
- Nothing.

**For Jack**
- Nothing.

### peccō
**Applied**
- do-wrong: peccō added as alternative (do wrong, be at fault), with Cic. Par. 20 and Att. 3.15.4; Ter. And. 139 as example, worded as in sin.
- wrong-incorrect: peccō added as alternative (get something wrong, make a mistake), with Cic. N.D. 1.29 and Plaut. Bacch. 3.3.29; peccāvī, fateor, vincor (Ter. Heaut. 4.1.31) as example. I added the verb, not the bare form peccāvī the proposal named. The comment gives peccāvī, "I was wrong".
- sin: the evidence line "Cic. Par. 3.20: peccāre est tamquam trānsilīre līneās (Lewis & Short)" is now "Cic. Par. 20: est peccāre tamquam trānsīre līneās". That is the reading of the Latin Library text (CLTK mirror), the same as line-drawn has. Lewis & Short's wording is a paraphrase.
- senses/pecco: do-wrong added to the first sense (I, do wrong), wrong-incorrect to the second (I, make a mistake).

**Declined**
- Nothing.

**For Jack**
- Nothing.

### attingō
**Applied**
- dont-touch: Nē mē attingās! added as alternative (don't touch me, hands off me), with Plaut. As. 2.2.106 and Truc. 2.2.21.
- touch: the citation mark on Ter. Eun. 4.6.1 is now in house style, "(Lewis & Short s.v. atquī)".
- senses/attingo: dont-touch added to I.B.1.

**Declined / For Jack**
- Nothing.

### commemorō
**Declined**
- The two translations of Cic. Sen. 38 (every, in-the-evening) are both correct, and each one stresses what its own record is about, so I did not make them match. It is a matter of taste.

### cōnsuēscō
**Applied**
- as-usual: Ut cōnsuēvī. added as alternative, written as a saying like the record's Ut soleō. Evidence is Caes. in Cic. Att. 9.16.3 and Cic. Fam. 5.12.4, with Cic. Fam. 5.12.4 as example.
- get-used-to: the gloss now puts the transitive "accustom" last and labels it "(early and post-Augustan)", as Lewis & Short does.
- punctuation: Sen. Ep. 40 is now 40.11, and the quotation is now the text as printed. In the Latin Library text it reads "nōs etiam cum scrībimus interpungere assuēvimus", not Lewis & Short's "cum scrībimus, interpungere cōnsuēvimus". I corrected the example, the evidence line, and the comment, and the English now gives Seneca's sense: marking off words with points even in writing.
- senses/consuesco: as-usual added to II.A.a–b.

**Declined**
- Nothing.

**For Jack**
- punctuation: the Seneca reading (assuēvimus) was checked only against the Latin Library text, not against Reynolds's OCT, which may print adsuēvimus.

### dīligō
**Applied**
- fond-of: dīligō added as alternative (be fond of, think highly of a person), with Ter. And. 1.5.57, Cic. Fam. 2.13.2, and Traupman 98; the Appius example copied from bury-the-hatchet. The record's Traupman line now reads pp. 98, 317.
- love: the second, repeated "Traupman 98" evidence line removed.
- senses/diligo: fond-of added to I.

### excutiō
**Applied**
- search-luggage: sarcinās excutere now has evidence: Cic. Rosc. Am. 97, and Asinius Pollio in Cic. Fam. 10.31.4. Rosc. Am. 97 is added as an example, and a Lewis & Short link is added to the sources.

**For Jack**
- search-luggage: its only other source line names the readers. The phrase sarcinās excutere itself is a combination of excutere (to search) with a noun. Should it stay a term, or become an example?

### habitō
**Applied**
- rent-money: habitō added as alternative (live at so much rent), with the ablative of price; evidence Cic. Cael. 17 and Vell. 2.10.1.
- New entry practically-live ("practically live", be always in a place): habitō with in + abl. Evidence is Cic. Mur. 21 and Brut. 305, and Mur. 21 is the example.
- senses/habito: rent-money added to the second sense (II.A.2), practically-live to II.B.

**Declined**
- Cic. Rep. 6.20 (vidēs habitārī in terrā …) is right as it stands. In the Perseus text it is section 20, chapter 19.

**For Jack**
- Ter. Eun.: address-postal cites "320c–321" and live-dwell "322" for the same exchange. In the Perseus (Parry) text, Unde est? … Ubi habitat? is 320 (parts c–e) and Nē id quidem … In viā is 321. The Oxford numbering, which the records use, could not be checked here. address-postal's "320c" is a Perseus part label in any case.

### intendō
**Applied**
- point: digitum ad aliquem intendere now has Plaut. Ps. 4.7.45 (In hunc intende digitum, hic lēnōst) as evidence and as an example, with a comment that Plautus uses in + acc. and Traupman ad + acc.
- anxious: the comment on intentus now says that classically the word is about attention, not anxiety (a bow "on the stretch", Cic. Sen. 37; of people, "attentive, eager").

**Declined**
- The two heads (intentum, and intentum (intēnsum)) are both right by Lewis & Short, and both have the same second form, so the builder treats them as one word.

**For Jack**
- point: digitō intentō has no evidence, and its only example is from a reader. It is a plain combination of attested words: keep it as a term, or move it to the examples?

### memorō
**Applied**
- say: memorō added as alternative (tell, relate; memorā mihi, tell me). Evidence is Plaut. Trin. 883, Aul. 321, and Cic. Verr. 2.4.107; Aul. 321 is the example, copied from which-question. The verb went in, not the phrase memorā mihi on its own.
- senses/memoro: say added to I.a, I.b, I.d.

### peragō
**Applied**
- complete: peragō added as alternative (see a task through to the end), with Sen. Ep. 64.8, Plin. Ep. 2.17.2, and Traupman 274 (pēnsum peragere; Traupman prints "perigō"); Sen. Ep. 64.8 as example. The record's Traupman line now includes p. 274.
- senses/perago: complete added to III.A.

**Declined**
- perform-stage: I did not add "(Lewis & Short)" to Cic. Sen. 70. Lewis & Short gives only "fabulam"; the full sentence comes from the loci collection (loci-cicero-philosophica), which was read in a text.

### prōdūcō
**Applied**
- lead-out: prōdūcō added as alternative (lead out, bring out in front of a place), with Caes. BG 1.48 and Ter. Ad. 4.2.22; the Adelphoe line as example.
- sleep-in: Suet. Aug. 78 (somnum ultrā prīmam lūcem) added as evidence, with a Lewis & Short link.
- senses/produco: lead-out added to I.A, I.A.f, I.A.h.

**For Jack**
- sleep-in: somnum in multum diem prōdūcere is still marked modern. The construction is ancient (Suet. Aug. 78), but the words in multum diem are Morgan–Owens's. Keep it modern, or relabel it post-classical?

### requīrō
**Applied**
- look-for: requīrō added as alternative (look for someone or something missing), with Plaut. Ep. 3.4.56 and Cist. 4.2.58; Ep. 3.4.56 as example.
- long-for: requīrō added as alternative (miss, feel the want of), with Cic. Tusc. 1.87 and Mil. 1; Cic. Sen. 33 as example.
- senses/requiro: look-for added to I, long-for to II, II.B.

**Declined**
- animal: I left "Cic. Amic. 81" as it is. The records write Amic. 126 times and Lael. 117 times, so there is no one house style to correct it to.

**For Jack**
- Should the records settle on one abbreviation for De amicitia, Cic. Amic. or Cic. Lael.?

### tolerō
- No proposals or notes.

### volvō
**Applied**
- roll: the gloss of volvō no longer includes "turn over in the mind", which is not this record's sense.

**For Jack**
- Ter. Eun. 5.9.55: the Perseus (Parry) text reads "satis diu hoc iam saxum volvo", so the line is volvō in that edition, though not in Lewis & Short's word order. The drafter remembered the Oxford text as reading vorsō, and I could not check that. The volvo sense table cites the line only "as L&S cites it", so nothing quotes it as an example.

### Builder
- cōnsuēscō: a search for "consue" also finds cōnsuēfaciō and cōnsuō (sew). Neither belongs on the page for cōnsuēscō.

### Group B

## Group B: proposals and editor's notes applied (2 December 2026)

Build (`--out /tmp/site-B`) passes; `consonantal_j.py --check` passes; `check_quantities.py`: 0 unexplained.

### appetō
**Applied**
- attack: *appetō* added as alternative ("go for, fall on"), evidence Cic. Dom. 13, Caes. BC 2.35; example *aquila aquāticās avēs adpetit* (Plin. NH 10.9, L&S); L&S link. Sense I.B gets `attack`.
- approach: *appetō* added as alternative (time only), evidence Caes. BG 6.35, Liv. 8.38; example *cum appetit merīdiēs* (Plaut. Most. 3.1.116, L&S). Sense II gets `approach`.
- desire: evidence Cic. ND 2.100 (the sea pressing on the land, I.A) replaced by Cic. Tusc. 4.13 (I.C).
- accompany: Cic. Sen. 63 *adpetī* now "to have one's hand kissed" (L&S I.A), not "sought out".

**Declined**
- the-days-are-getting-shorter: backing the composed *vēr appetit* with Caes. BG 6.35 / Liv. 34.13. A composed example needs no citation, and Caesar's *diēs adpetēbat* (day breaking) isn't about the days lengthening. The usage is now in approach.

**For Jack**
- The sense table puts `desire` under sense 1 ("reach for"), because the desire term's gloss begins "reach for" and its first evidence is Div. 1.46 (*sōlem manibus adpetere*). Is "reach for" right under desire?

### īnstō
**Applied**
- approach: *īnstō* added (of a time, an event, or a danger), evidence Cic. Pis. 27, Att. 13.23; example Cic. Cat. 2.5 (*īnstāre … aut certē jam appropinquāre*). Sense I.A.γ gets `approach`.
- demand: *īnstō, īnstāre, īnstitī, īnstātum* added, with *ut/nē* + subjunctive in its grammar line. Evidence Cic. Quinct. 10, Plaut. Cas. 2.5.33; example Cic. Quinct. 10. I entered the verb in its dictionary form, not as the proposed *īnstāre ut*. Sense II.B gets `demand`.
- pressure-urging: dictionary form completed with *īnstātum* (L&S *stātum*), now the same as in emphasize.

**For Jack**
- present-tense: should *tempus īnstāns* (now post-classical, Charisius only) cite Quint. 5.10.42 and be called classical? L&S cites that passage, but I couldn't read it here (the Latin Library didn't answer). It may be about time in argument (past, present, future) rather than the grammatical tense.

### āvertō
**Applied**
- embezzle: *āvertō* added as alternative ("make off with, embezzle"), evidence Cic. Verr. 2.1.4, Tac. H. 1.53; example Tac. H. 1.53; L&S link. The *ēvertō* (avoid) comment now says that L&S gives this sense to *āvertere*, which Traupman's form probably stands for. Sense I.B gets `embezzle`.
- turn-away: the bare "Caes. BG 1.16 (Lewis & Short)" now quotes *quod iter ab Ararī Helvētiī āverterant*.

**Declined**
- disease: changing the *ībēs āvertunt pestem* source to "s.v. pestis". The passage is in the article *pestis*, and *pestis* is a term of that record, so the plain mark is already right.
- verify3 lists sense 5's *ipse Pompejus tōtum sē ab ejus amīcitiā āverterat*. It is word for word apart from L&S's bracket "(sc. Caesaris)", which the table rules leave out. No change.

### commendō
**Applied**
- entrust: *commendō* added as alternative (leave someone in someone's care), evidence Cic. Dom. 145, Ter. Ad. 3.4.11; example Ter. Eun. 5.2.47 (*ego mē tuae commendō et committō fideī*). Sense I.B gets `entrust`.
- introduce: *commendāticiae* changed to *commendātīciae* in the comment, as reference-recommendation rules.

**Declined**
- The notes on introduce, reference-recommendation, and mention say nothing needs correcting.

**For Jack**
- Publilius is cited "Publ." in 32 records and "Publil." in 55. Which should be used everywhere? That is a sweep across other agents' records, so I left it.

### contrahō
**Applied**
- disease: *morbum contrahere* added as alternative ("catch, contract a disease"), evidence Plin. NH 30.65 and Quint. 7.3.38 (both L&S s.v. *contrahō*) and Traupman 296. Sense I.B.1 gets `disease`.
- draw-together: the fragment "Caes. BC 1.15" replaced by Caes. BG 4.22 *nāvibus circiter LXXX coāctīs contractīsque*.
- debt: the *aes aliēnum* term gains a comment: *aes aliēnum contrahere* (Cic. Q. Fr. 1.1.25, L&S s.v. *contrahō*) or *cōnflāre*; L&S link for contraho.
- frown: the bare "Hor." is now Hor. S. 2.2.125.

**For Jack**
- pucker: *ōs contrahere* (recommended, classical) has no evidence. It isn't in L&S s.v. *contrahō* (which has *frontem, supercilia, collum*), nor anywhere in the L&S text, Morgan–Owens, or Traupman. The record comes from the readers. Mark it ours, with a comment, or leave it?
- debt: the *aes aliēnum* term still has a bare "Cic." evidence line. It wasn't in the notes, so I left it.

### dispōnō
**Applied**
- set-out-arrange: term completed as *dispōnō, dispōnere, disposuī, dispositum*, with a gloss and evidence (Cic. Att. 4.8a *librōs cōnfūsōs anteā*, Col. 12.2.3, both L&S); L&S link.

### expediō
**Applied**
- explain: *expediō* added as alternative ("tell, explain"), register *vōx cōmica et poētica: Plaut., Ter., Verg.; Sall., Tac.*, evidence Ter. Eun. 4.4.27 and Plaut. Men. 4.2.50, and a comment that L&S says this sense is not in Cicero, Caesar, or Quintilian. Example *agedum, hoc mihi expedī*. I entered the verb, not the saying *Hoc mihi expedī.* as a term. Sense II.B.2 gets `explain`.
- interest-advantage: *expedit* (impersonal, dat. + inf.) added, evidence Cic. Off. 3.76, Phil. 13.16; example Ter. Heaut. 2.4.8. Sense II.B.4 gets `interest-advantage`.
- solve: the *expediō* comment now says that in the "work out, explain" sense L&S marks it as mostly poetic and post-Augustan. You had reviewed this record, so it is set back to draft.

**For Jack**
- solve: the example Cic. Fam. 13.26.2 (*explicēs et expediās*) belongs to the "settle affairs" sense (II.B.1). The editor suggests dropping it in favour of the Phaedrus line. In this record it illustrates *explicō* "sort out, settle", which is glossed to match, and you had reviewed the record, so I left it.
- solve: the *expediō* gloss joins "get out of a difficulty" (Pis. 74) with "work out" (Phaedrus). Should it be narrowed to "work out, explain", with Pis. 74 dropped?

### hauriō
**Applied**
- breathe: *spīritum haurīre* added as alternative ("breathe in, draw breath"), evidence Cic. ND 2.136 (as in the breath record) and Quint. 6 pr. 12 *auramque commūnem haurīre* (L&S s.v. *hauriō*); the ND 2.136 example; L&S link. The *īnspīrō* term gains a comment: classically "blow or breathe into", poetic and post-Augustan (L&S). Sense I.B.2 gets `breathe`.
- draw-water: Cic. Div. 1.112 *haustam aquam dē jūgī puteō* (L&S) added before Traupman 38. The Isaiah example's source is now "Vulg. Is. 12.3", and the usage note is gone from its English.
- with-joy (found along the way): evidence "Is. 12, 3" changed to "Vulg. Is. 12.3".

**For Jack**
- breathe: *īnspīrō* "breathe in" is Traupman's alone, and its classical sense differs. Should it be marked `avoid`, as drafting.md has it for a phrase book's Latin that doesn't mean its English? It stays an alternative (modern) for now.

### interrogō
**Applied**
- ask: "Plaut. (Lewis & Short)" changed to "Plaut. Merc. 1.2.70: *hoc quod tē interrogō, respondē* (Lewis & Short)".

### mereō
**Applied**
- favour-kindness: *bene merērī dē (+ abl.)* added as alternative, evidence Caes. BC 1.13 and Cic. Fam. 10.5.2 (L&S s.v. *mereō*); example Cic. Lael. 90 (*melius dē quibusdam acerbōs inimīcōs merērī …*). Sense II.D gets `favour-kindness`.
- military-service: the evidence "Cic. Cael. 11: *stīpendia merēre*" (L&S prints the deponent there) replaced by Cic. Mur. 12 *meruit stīpendia in eō bellō*. Traupman's example *dē rē pūblicā merēre* "to serve one's country" is removed. L&S always gives that phrase with an adverb, meaning "deserve well/ill of the state", and never of military service. The right phrase is now in favour-kindness.

**Declined**
- The note on the table's head (*mereō* and *mereor* as one article) needs no action.

### perdūcō
**Applied**
- bring: the evidence Cic. Verr. 2.5.31 (L&S I.B.1, a woman brought to a lover) replaced by Cic. Fam. 12.19.2 *legiōnēs ad aliquem* (I.A).

**Declined**
- The note on diagonal and semicircle says those examples are fine.

### profiteor
**Applied**
- offer-to-do: *operam (suam) profitērī* added as alternative ("offer one's help, volunteer"), evidence Cic. Rosc. Am. 153 and Caes. BG 5.38; example Cic. Fam. 5.8.4 (*tibi profiteor atque polliceor …*); L&S link. Plautus's *quis profitētur?* is not quoted, because I couldn't find it in the article. Sense II.D gets `offer-to-do`.
- apply-for: the term now has register-enrol's form, *nōmen profiteor, profitērī, professus sum*. Sall. Cat. 18.3 moved out of its evidence and into a comment: the bare verb used of a candidate (*quod intrā lēgitimōs diēs profitērī nequīverit*).

### respiciō
**Applied**
- New record **look-back** ("look back", sense "turn to look behind", verb, domain verba). *respiciō* is the recommended term, evidence Caes. BG 5.43 and Plaut. Capt. 4.2.54. Examples: Plaut. Capt. 4.2.54 (*Respice … respice ad mē*), Verg. E. 8.102 (*nec respexeris*), and Liv. 21.22. Related: look-around, turn-around, look. Draft dated 2 Dec. Sense I gets `look-back`. (No record had it: look-around is *circumspiciō*.)
- consider: the *respiciō* evidence Hor. A. P. 317 (L&S II.A.b, "have in view") replaced by Cic. Verr. 2.3.127 *populī Rōmānī commoda*, and Ter. Phorm. 2.3.87 *aetātem tuam* added (both II.B.2). You had reviewed this record, so it is set back to draft.

**Declined**
- The dirty-look note only says where the phrase is filed, so there is nothing to do.

### torqueō
**Applied**
- torment: *torqueō, torquēre, torsī, tortum* added as alternative (of cares and worry; *torqueor*), evidence Cic. Att. 7.9.4 and Par. 18; example *equidem diēs noctēsque torqueor*; L&S link. The proposal also cited Att. 8.14.1 *exspectātiōne torqueor*, which is not in L&S, so I didn't use it. Sense II.B gets `torment`.

### Builder
- None of these notes was about pages picking up another word's examples.

### Group C

## Group C: the editor's notes acted on

Words: mandō, praecipiō, bibō, comparō, corripiō, dūrō, expetō, hortor, intueor, minuō, perficiō, prōspiciō, restō, tremō, comparō (from *parō*).
The build `--out /tmp/site-C` passed (17,866 files). `consonantal_j.py --check` passed. `check_quantities.py` reports 0 unexplained. `verify3.py` now lists nothing for any of these words. Nothing was committed.

### mandō
**Applied**
- order-command: new alternative *mandō*, "ask, instruct (someone to do something); give someone an errand", with the dative and *ut/nē*. Evidence Caes. BG 4.21 and BG 6.10.3 (L&S). Added the example *mandat ut explōrātōrēs in Suēbōs mittant* and the L&S link. Sense I.α–δ → `order-command`.
- instructions: *mandāta* gains Cic. Fam. 3.1.2 (*omnibus eī dē rēbus, quās agī ā mē volēs, mandāta dēs, velim*) and Cic. Q. fr. 2.14.2 (*mandāta persequī*), both L&S, placed before Traupman 333.

**Declined**
- Splitting the grammar line of leave-it-to and moving Caes. BG 4.21 out of it. L&S puts *alicui aliquid* and *ut* + subj. under one sense (I). The record lists "leave it up to someone to" among its names, and Traupman 102 gives *alicui mandāre* + subj. for that very use.

**For Jack**: none.

### praecipiō
**Applied**
- teach: new alternative *praecipiō*, "teach by rules, give instructions or advice". Evidence Ter. Ad. 5.9.6 and Ov. Tr. 2.486 *artem nandī* (L&S). Example *quidquid praecipiēs, estō brevis* (Hor. Ars 335), copied as short-in-time has it. Sense II.B (instruct) → `teach`.
- order-command: new alternative *praecipiō*, "instruct, direct", with the dative and *ut/nē*. Evidence Cic. Lael. 60 and Caes. BG 5.58 (L&S). Example *tibi hoc praecipiō ut niteant aedēs.* (Plaut. Ps. 161), copied from neat-tidy. Sense II.B (order) → `order-command`.

**Declined / For Jack**: none.

### bibō
**Applied**
- could-we-have: new alternative *Dā (mihi) bibere.*, "Give me a drink." Evidence Plaut. Pers. 821, Ter. And. 3.2.4 and Liv. 40.47.5 (L&S, which calls *dare bibere* a Grecism). Sense V.2 → `could-we-have`.
- new record `soak-up` ("soak up", verb, domus, also under culina):
  - recommended *bibō*: Cato Agr. 100, Verg. G. 2.218, Plin. NH 8.193 (L&S);
  - alternative *combibō*: Ov. Met. 13.410, Col. 12.50.17 (L&S);
  - alternative *sorbeō* (in the form the sip record gives it): Plin. NH 13.81 *minus sorbet polītūra charta* (L&S);
  - two L&S examples. Sense I.7 → `soak-up`.
- drink: the *bibō* term had no evidence. It now has Ter. Eun. 4.5.1 *vīcit vīnum quod bibī* and Cic. Tusc. 5.97 (L&S).

**Declined**
- The homograph *bibō, bibōnis* m., "tippler". It is late (Firmicus) and has no use in daily speech.

**For Jack**: none.

### comparō ("compare")
All three notes say there is nothing to correct, and I agree after checking L&S comparo 1 I.A, II.B. No change.

### corripiō
**Applied**
- tell-off: new alternative *corripiō*, "rebuke, take to task". Evidence Quint. 11.1.68 and Hor. S. 2.3.257 *imprānsī correptus vōce magistrī* (L&S). Comment: in this sense frequent only after Augustus, and not in Cicero (L&S). Added the Quintilian example and the L&S link. Sense II.A → `tell-off`.
  - I left out the drafter's claim that it is "the usual word in the Vulgate": I could not check it, and the Vulgate loci file has no instance.
- ill (draft): *morbō corripī* changed from modern to classical. Suet. Jul. 45 *morbō bis inter rēs agendās correptus est* and Plin. Ep. 1.12.4 *pedum dolōre* (L&S) added before Traupman, with the L&S link.

**Declined / For Jack**: none (the other three notes need no action).

### dūrō
**Applied**
- new record `toughen-up` ("toughen (up)", verb, corpus): *dūrō*, "toughen, make hardy, inure". Evidence Caes. BG 6.28.3 *hōc sē labōre dūrant hominēs adolēscentēs* and Hor. S. 1.4.119 (L&S), with the Caesar line as the example. Sense II.A.1 → `toughen-up`.
- new record `keep-food` ("keep", sense "of food: stay good", verb, culina): *dūrō*. Evidence Cato Agr. 58 (L&S) and Varro RR 1.59.3 (from the Cato–Varro loci file). Examples: Cato Agr. 108 (as the records have it) and the Varro line. Sense II.A.2.b → `keep-food`.
- hard-boiled-egg: *ōvum dūrātum* changed from modern to classical. New evidence line: "Plin. NH 29.45 (Lewis & Short s.v. *dūrō*: *ōva in aquā*, eggs hardened in water)", placed before M-O.

**Declined**: none.
**For Jack**: the Pliny passage for *ōvum dūrātum* is given only as L&S cites it (*ōva in aquā* under *dūrāre*). I could not reach a text of Pliny here. If the passage says something else, the term should go back to modern.

### expetō
No proposals or notes; all examples are word for word.

### hortor
**Applied**
- encourage (draft): the grammar line now reads "with ut or nē and the subjunctive, or ad and the accusative" (L&S: Caes. BG 5.38.2, BC 1.19.1; Ter. Hec. 1.1.7).
- encourage: the comment now reads "Rarely also with an infinitive (Nepos, Ovid, Horace, Suetonius): *hortāturque sequī* (Ov. Met. 8.215)", as L&S I.z has it.

**Declined**: none.
**For Jack**
- a-willing-horse-needs-no-spur, which you have reviewed: should *currentem hortārī* become an alternative term? L&S has it at Cic. Fin. 5.6 and Att. 13.45.2 (s.v. *hortor*) and at Att. 5.9.1, 6.7.1 (s.v. *currō*). The record already names it in the comment of *currentem incitāre*. I left the record alone, so it stays reviewed.

### intueor
**Applied**
- watch-observe: new alternative *intueor*, "look at closely, gaze at, watch". Evidence Cic. Rep. 6.19 *sōlem* and Cic. Tusc. 5.61 *nūtum illīus dīligenter* (L&S). Example Cic. Planc. 1 *cum intueor et contemplor ūnumquemque vestrum* (L&S), and the L&S link. Sense I → `watch-observe`.
- stare: the evidence line "Cic. Cat. 3.13: *terram intuērī*" (the infinitive was supplied by us) is replaced by "Ter. Eun. 3.5.32: *terram intuēns modestē* (Lewis & Short)".

**Declined / For Jack**: none.

### minuō
**Applied**
- tide: new alternative *minuente aestū*, "as the tide goes out, on the ebb". Evidence Caes. BG 3.12.1 (L&S s.v. *minuō*). Added "ebb" to `also`, plus the L&S link. Sense I.B, II (grow less) → `tide`.
- make-smaller: the term had only "minuō, minuere". It now reads *minuō, minuere, minuī, minūtum*, as in decrease, with the gloss "make smaller, lessen, reduce" and two L&S citations: Cic. Fam. 3.8.2 *sūmptūs cīvitātum*, and Ov. Met. 8.645 *rāmāliaque ārida tēctō dētulit, et minuit*, the literal sense.

**Declined**
- *sonum minuere* as a term of volume-sound. Morgan–Owens gives only *sonum augēre* and *sonum intendere*; the record's own comment calls *sonum minuere* "our pairing", and L&S has no such phrase. It is already an example (*Sonum minue: īnfāns dormit.*).

**For Jack**
- make-smaller and decrease now overlap: both lead with *minuō* in the sense "make less". Should they be merged, or make-smaller kept for the literal "cut up, make physically smaller"?

### perficiō
**Applied**
- integrate: the example source and the evidence line "Cic. Arch. 2 fin." (L&S's form under *ascīscō*) now read "Cic. Arch. 4".

**Declined**: none. Sense II.C already has a good example (Cic. de Or. 1.260), so I did not change it.
**For Jack**
- The records disagree on *ascīscō*. Recruit and adopt-take-up write *ascīscō, ascīscere*; integrate deliberately leaves *asciscō* unmarked, with a note ("Left unmarked until checked"), and its Archias example has *asciscendum*. I left integrate as its note says. One spelling should be chosen, and the note removed or applied everywhere.

### prōspiciō
**Applied**
- new record `look-out` ("look out", sense "of a window, into the distance", verb, verba): *prōspiciō*. Evidence Caes. BC 2.5 and Nep. Hann. 12.4 (L&S), and Traupman 341 *ex fenestrā prōspicere*. Examples: the Traupman phrase and *puer ab jānuā prōspiciēns*. Sense I.A, I.B.1 → `look-out`.
- provide-for: new alternative *prōspiciō*, "see to, look after", with the dative or *ut/nē*. Evidence Ter. Ad. 4.2.50 *ego jam prōspiciam mihi* and Cic. Cat. 4.3 *cōnsulite vōbīs, prōspicite patriae* (L&S). Added that example and the L&S link. Sense I.B.2 → `provide-for`.
- face-direction: new alternative *prōspiciō*, "look out on, overlook (of a house, a room)". Evidence Hor. Ep. 1.10.23 *domus prōspicit agrōs* and Plin. Ep. 2.17.12 (L&S), with the Pliny line as the example. Sense II.A.b → `face-direction`.
- haggle: in Quint. 4.2.41, *nāvem prōspexī* is now translated "looked out for a ship" instead of "looked over a ship" (L&S II.B.3, "look out for, procure").

**Declined / For Jack**: none.

### restō
**Applied**
- senses/resto.json, sense 4: the example *quia summā vī restāre nūntiābantur* left out L&S's bracketed word and respelled its *nunciabantur*. I replaced it with another citation from the same division: *sōlā virtūte mīlitum restantēs caeduntur caeduntque* (Liv. 6.30, L&S).

**Declined**
- *Nihil restat.* as a term of all-gone. No author has it in this sense: Ter. Ph. 1.2.35 *restābat aliud nihil, nisi …* means "nothing else was left to do". It is a plain combination of attested words, and it is already in the record as a composed example.

**For Jack**: none.

### tremō
**Applied**
- wobble: new alternative *tremō*, "quiver, shake (of something soft or shaken)". Evidence Verg. A. 1.212 (pieces of meat, as L&S reads it) and Ov. Met. 4.136 *aequor* (L&S). Example *Jamne concrēvit? — Nōndum; adhūc tremit.*, copied from set-solidify, and the L&S link. Sense I.B → `wobble`.
- shiver: *tremō* gains Ter. Eun. 1.2.4 *tōtus tremō horreōque* and Cic. Ac. 2.48 (L&S), placed before Traupman.

**Declined / For Jack**: none.

### comparō (from *parō*; the table is held back in `pending/`)
**Applied**
- prepare: new alternative *comparō, comparāre, comparāvī, comparātum*, "prepare, get ready, make ready". Evidence Cic. Verr. 2.1.65 *magnificē et ōrnātē convīvium comparat* and Nep. Alc. 10.3 (L&S). The comment tells it apart from *comparō* "compare". Added the Cicero example and the L&S link.
- buy: new alternative *comparō*, "get, procure, buy". Evidence Ter. Heaut. 4.8.15 and Suet. Cal. 27 (L&S), with the same comment. Example Plaut. Poen. 1.2.2 *negōtī sibi quī volet vim parāre, nāvem et mulierem haec duo conparātō*, in L&S's spelling.
- `/home/claude/work/pending/comparo-paro.json`: the file stays where it was. Its senses I.A (prepare) and II.A (get) now list `prepare` and `buy` under `concepts`. The copy in `/home/claude/work/final/` was not changed.

**Declined**: none. The note on prepare-oneself says the citation is right, and it is.
**For Jack**
- alternate: in *tandem ita comparātum est ut alternīs diēbus summam imperiī habērent* (Liv. 4.46), which verb is it? It could be *comparō* "compare" II.B (*comparāre inter sē*, colleagues dividing duties) or this verb's I.B (*ita comparātum est*). It is not in L&S, and Livy's context needs reading.

### Builder
- restō: the example in encourage-hearten (Phaedr. App. 23.4–6, *cōnfirmātus restitit*) is *resistō*, not *restō*. The page for *restō* should not pick it up.
- The two verbs *comparō* have the same forms and are now both terms in records: "compare" in compare; "get ready, buy" in prepare, buy, and prepare-oneself. Under `word_homographs` they will be read as one word with one page until the builder can tell them apart.
- The examples of *comparō* in army, car, crew, dwelling, finances, head-for, influence, petrol, petrol-station, proofread, speed, ticket, and war belong to the page of *comparō* "get ready, buy", not to the page of *comparō* "compare".
- comparō "compare", they-make-a-pair: *Pār bene comparātum* belongs to "compare" (I.A); nothing to change.

### Group D

## Group D: proposals and editor's notes applied (2 December 2026)

Build (`--out /tmp/site-D`) passes, `consonantal_j.py --check` passes, and `check_quantities.py` reports 0 unexplained. `verify3.py` listed no examples that are not word for word for any of the fourteen words. Nothing was committed.

### abduco
**Applied**
- distract (new record): *āvocō* recommended (Plin. Ep. 9.2.1, Cic. Arch. 12; Lewis & Short calls this "the usual signif. of the word"), *abdūcō* alternative (Cic. Fam. 4.4.5, Plaut. Rud. 1.2.1), and three examples (Plin. Ep. 9.2.1, Plin. Ep. 9.36.2 *ab iīs quae āvocant abductus*, Cic. Fam. 4.4.5). Sense II.A/II.B.2 → `distract`.
- lead-away: "abduct" and "kidnap" added to `also`, a comment on the term (force is *vī abdūcere*, see hijack), and hijack added to `related`.

**Declined**
- Nothing.

**For Jack**
- hijack: the evidence line "Cic. Verr. 2.3.34: *vī abductam*" takes over Lewis & Short's "2, 3, 34", in which 34 is the chapter. In the records' style that reads as § 34. The passage (Tertia, daughter of Isidorus) should be about § 78, but I could not open a text to check it, so the line is unchanged.

### afficio
**Applied**
- ill: new term *graviter affectus* (alternative), with evidence Cic. Att. 14.17 *Caesarem Neapolī adfectum graviter videam* and Liv. 28.26, plus the example Liv. 28.26 *quem adfectum vīsūrōs crēdiderant*. Sense P. a. II.A → `ill`.
- old-of-people: new term *aetāte affectus* (alternative), with evidence Cic. Sen. 47 (worded as the sexual record has it) and Cat. 2.20. The comment notes *senectūte affectus* (de Or. 3.68). Sense P. a. II.B → `old-of-people`.
- suffer-from: *afficiō* in the evidence line is now wrapped in a `lang="la"` span, written "s.v." as the other records write it.

**Declined / For Jack**
- None.

### carpo
**Applied**
- attack-criticize: *carpō* added as an alternative ("run down, criticize", with a comment pointing to pick on). Evidence: Liv. 45.35.5 *Paulum obtrectātiō carpsit* (also given as an example) and Plin. Ep. 1.9.5. Lewis & Short link added, and pick-on added to `related`. Sense II.B.1.b.α → `attack-criticize` as well.
- pick-on: *Curiōne* corrected to *Cūriōne* (Lewis & Short *Cūrĭo*, the surname).
- pick: Verg. G. 4.134 and Ov. M. 5.392 (both already among the record's examples) added before Traupman 359 as evidence for *carpō*.

**Declined / For Jack**
- None.

### comparo-paro
- Not acted on: this word was also given to group C, and C had already added *comparō* to prepare and to buy when I reached it. I left the word to C so that the records are not edited twice. The editor's notes (the Liv. 4.46 example under alternate, and the page mixing the two homographs) are C's to report.

### creo
**Applied**
- have-a-child: *creō* added as an alternative ("father, beget; of the mother, bear"), with evidence Liv. 1.3.7 *Aenēān Silvium creat* and Hor. Ep. 1.2.44, and the example Phaedr. 1.6.9 (copied from going-to). Sense I.A → `have-a-child`.

**Declined**
- The note on the proper name *Creō* (Creon) needs no action.

### educo
**Applied**
- rear-bring-up: *ēdūcō, ēdūcere, ēdūxī, ēductum* added as an alternative, with evidence Ter. Ad. 48 and Plaut. Curc. 4.2.32. Its comment gives Lewis & Short's distinction (bodily care as against the mind, not strictly kept). The example Ter. Ad. 47–48 is copied from childhood. Sense II.A.4.b → `rear-bring-up`.

**Declined**
- lead-out note: it says itself that nothing needs to change.

### expono
**Applied**
- expose-danger: *expōnō* added as an alternative ("leave exposed, lay open"), with evidence Tac. H. 3.5, Liv. 9.35.6 *ad ictūs*, and Plin. NH 15.21 *expositō sōlibus locō*. The comment gives Lewis & Short's "not ante-Aug.", and Tac. H. 3.5 is added as an example. Sense I.B.4 → `expose-danger`.
- desire (Liv. 1.6.3): "where they had been left" changed to "where they had been exposed as babies" (*expositī*, L&S I.B.1).

**Declined**
- The notes on exhibit, explain, quay, and premise say the records are fine. I agree, so nothing changed.

### immineo
- No proposals. The citation note (Caes. BC 1.80, not BG) applies only if the passage is ever cited, and no record cites it. No action.

### invado
**Applied**
- come-over (new record, "of a feeling or an illness: seize someone"): *invādō* recommended, with evidence Caes. BC 1.14 *tantus repente terror invāsit*, Plaut. As. 1.1.40, and Sall. Cat. 31.1. *capiō* is an alternative, with evidence Liv. 1.6.3 *cupīdō cēpit*, the passage as the desire record quotes it. Three examples: Sall. Cat. 31.1 and Traupman 327, both copied from records, and Liv. 1.6.3. Sense II.B → `come-over`.

**Declined**
- The note on the health record (Traupman 327 is good Latin) needs no action.

### molior
**Applied**
- old-age and not-only-but-also (Cic. Sen. 26): "always doing and building something" changed to "always doing something, always at work on something". *mōliēns* is L&S's sense of working at or undertaking something, not building.

### pergo
**Applied**
- head-for: *pergō* added as an alternative ("go, make one's way; come this way"), with evidence Caes. BG 3.18 and Cic. Planc. 98, and the example Ter. Eun. 2.1.22 *quis hic est, quī hūc pergit?*. Sense II.A → `head-for`.
- anyway-moving-on: new term *pergāmus ad reliqua* (alternative), with evidence Cic. Brut. 158 and Tusc. 5.13, and the same phrase as an example. Sense II.B → `anyway-moving-on`.
- continue: the comment said that Cicero uses *pergō* only with an infinitive. It now says that holds only in the sense "go on doing", and that the verb alone is often "go, proceed" (Lewis & Short's predominant sense).

### provideo
**Applied**
- ensure: *prōvideō* added as an alternative ("see to it in advance that", with *ut*/*nē* and the subjunctive). Evidence: Cic. Fam. 1.2.4 (also given as an example) and Att. 11.3.3. Sense I.B.2/II.B.2 → `ensure` as well.

**Declined**
- The notes on anticipate, provide-for, and the correctly placed examples say "fine as is". No action.

### rideo
**Applied**
- laugh: Cic. Fin. 5.92 *M. Crassum semel ait in vītā rīsisse Lūcīlius* and Cic. Verr. 2.3.62 *rīdēre convīvae, cachinnāre ipse Aprōnius* added as evidence before Traupman 338.
- make-fun-of: in the *rīdeō* evidence, Cic. Quinct. 55 now comes before Ter. Ad. 4.2.9.

### tribuo
**Applied**
- devote: new term *tempus tribuere (+ dat.)* (alternative), with evidence Caes. BC 3.78 and Nep. Att. 4.3, and the example Caes. BC 3.78 *hīs rēbus tantum temporis tribuit*. Sense II.B.5 → `devote`.
- bestow: "attribute (to)" added to the *tribuō* gloss, with Cic. Att. 3.4 as new evidence. The bare "Caes. BC 3.4" line is replaced by Caes. BG 5.7 *quod tantum dignitātis cīvitātī Aeduae tribuerat*.

### Builder
- comparo-paro: the examples of *comparō* "get ready, buy" (army, car, crew, dwelling, finances, head-for, influence, petrol, petrol-station, proofread, speed, ticket, war) should go on this word's page, not on the page of *comparō* "compare". The two have identical forms. (This is group C's word as well.)
- pergo: the page for *pergō* should not pick up *aspergō, dispergō, expergīscor, expergēfaciō, pergrātus, pergraecor, pergula, pergamēna,* or *experrēctus*.
- provideo: the page for *prōvideō* should not pick up the *prōvīsō* example (Plaut. Men. 704, how-soon), the adverb *prōvidē* (Comen. OP 110, carefully-cautiously), or the *imprōvīsus/imprōvidus* examples (bitter, officer-military, set-foot-on, shot-gun, sudden, suddenly, surprise, surprise-unexpected-thing).

### Group E

## Group E: applied notes and proposals

Build: `python3 scripts/build.py --out /tmp/site-E` passed (17,864 files). `consonantal_j.py --check` passed. `check_quantities.py` reported nothing in the files I touched. `verify3.py` found 0 examples that were not word for word, for all 14 words.

### absolvō
**Applied**
- pay-off: added `absolvō, absolvere, absolvī, absolūtum` as an alternative, glossed "settle up with, pay off (the person owed)", register `vōx cōmica: Plaut., Ter.`. Evidence: Plaut. Epid. 631 (copied from the record count) and Plaut. Most. 3.1.120 *absolve hunc* (Lewis & Short). The comment says it takes the person, where *exsolvō* takes the debt. Added the Epid. 631–632 example from count, an L&S link, and a Plautus source line. Put the record id in senses II.B.
- complete: the absolvō evidence is now one line, "Traupman 99, 315, 320: *negōtium absolvere*", plus Cic. Off. 3.10 *quī Cōae Veneris … absolveret* (Lewis & Short).
- innocent: the absolvō comment now gives Lewis & Short's constructions: used absolutely, with the ablative (Liv. 2.8), the genitive (Auct. Her. 2.13), or *dē* (Cic. Q. Fr. 2.16).

**Declined**
- Did not add Cic. Pis. 39 *bis absolūtus*. L&S's number may be a chapter, and the comment does not need it.

**For Jack**: none.

### agnōscō
**Applied**
- recognize-acknowledge: the comment no longer gives *culpam agnōscere* as if it came from Lewis & Short. It now gives L&S's list (a deed, a debt, a child, a charge), with Cic. Rab. Perd. 6 *susciperem hoc crīmen, agnōscerem, cōnfitērer*.

**Declined**: none.

**For Jack**
- recognize-acknowledge: the evidence line cites Fam. 5.20.5, but L&S cites the passage as Fam. 5.20.3. I could not read an edition with section numbers here, so I left it unchanged.
- accept-blame: the recommended term "culpam in sē recipere / culpam agnōscere" has no gloss and no evidence. Neither phrase is in Lewis & Short or Traupman (I searched the whole L&S text). L&S has *crīmen agnōscere* ("admit the charge"; Tac. Ann. 6.8, Cic. Rab. Perd. 6), which is not quite "accept blame". Changing or replacing a recommended term is your decision.

### celebrō
**Applied**
- celebrate: removed the repeated evidence line "Traupman 288".

### complector
**Applied**
- summarize: added `breviter complectī` as an alternative, glossed "sum up briefly, cover in a few words". Evidence: Cic. Brut. 14 and Quint. 8.3.82 (both Lewis & Short), plus an L&S link. Put the record id in senses II.C. No example: L&S gives only verbless fragments.
- hug: the complector evidence now has Ter. And. 1.1.106 *adcurrit; mediam mulierem complectitur* and Cic. Att. 16.5.2 *complexus ōsculātusque dīmīserit* (both Lewis & Short), beside Traupman 330.
- he: the English of Cic. Fam. 14.4.3 now reads "in my lap and in my arms". The record was reviewed (by Jack), so it is now a draft dated 2026-12-02.

**For Jack**
- with-pleasure: cites *Complectere. — Faciō lubēns.* as Plaut. Asin. 615–615b. L&S's similar exchange is Truc. 2.4.19, a different passage. The "615b" suggests the line was read in Leo's text, but I could not check it here.

### currō
Nothing to do.

### ēducō (ēducāre)
**Applied**
- education: added `ēducō, ēducāre, ēducāvī, ēducātum` as an alternative, glossed "educate, train, form (a child, an orator, a gift)". Evidence: Cic. Rep. 1.4 and Quint. 9.2.81 (both Lewis & Short). The comment tells it apart from *ēdūcō*. Added the Rep. 1.4 example. Put the record id in senses II.
- The note that rear-bring-up agrees with the article needed no change.

### exstinguō
**Applied**
- fire: added `ignem exstinguere` as an alternative, glossed "put out a fire". Evidence: Ov. F. 2.712 and Cic. Fam. 4.13.2 *incendium* (both Lewis & Short). The comment covers *incendium exstinguere* and *ignis exstinguitur*. Added the example Cic. Sen. 71 *senēs morī sīc videntur ut … ignis exstinguitur* (Lewis & Short) and an L&S link. Put the record id in senses I.
- switch-off: the term is now `exstinguō, exstinguere, exstīnxī, exstīnctum`. The gloss is now "put out (a lamp, a fire); switch off (a light, a machine)". Following the ruling of 16 Nov (a classical word used of a modern thing keeps its period), the period changed from modern to classical. New evidence: Plaut. Most. 487 and Cic. Fam. 4.3.2 *exstīncta lūmina* (Lewis & Short). The comment says the use for lights and machines is modern.
- The spelling note (ex-stinguo) needed no action.

**For Jack**
- switch-off: you last saved this record (it was still a draft), so you may want to look at the change of period.

### immittō
**Applied**
- send-in: added two examples. Caes. BC 2.10.6 *canālibus aqua immissa* (Lewis & Short) shows "let in". Caes. BG 5.44.6 *Pullō pīlum in hostēs immittit*, copied from the record medium, shows "throw into".

### invideō
**Applied**
- envy: changed "Cic. Fl. 29.70" to "Cic. Fl. 70". The note suggested "Flacc.", but the records write "Fl." 26 times and "Flacc." 10 times, so I used "Fl.".
- envy: the comment now adds the dative of the thing (Verg. A. 5.541 *honōrī*, Cic. Balb. 15 *virtūtī*) and the plain ablative beside the dative of the person (Liv. 2.40.11 *laude suā mulieribus*) (Lewis & Short).

**For Jack**
- Cicero's *Pro Flacco* is cited as both "Cic. Fl." and "Cic. Flacc." across the records. Which one should be the standard?

### mōnstrō
**Applied**
- point: the proposed new entry "point (at)" already exists (point, "with a finger"), so I added `digitō mōnstrāre` to it instead. It is an alternative, glossed "point out with the finger", register `vōx plērumque poētica: Hor., Pers.`. L&S says *mōnstrō* is very rare in classical prose. Evidence: Hor. S. 2.8.26 and Hor. C. 4.3.22 (both Lewis & Short). Added the example *quod mōnstror digitō praetereuntium* and an L&S link. Put the record id in the "point at" sense (I).
- show: added Enn. ap. Cic. Off. 1.51 *quī errantī cōmiter mōnstrat viam* to the mōnstrō evidence, before Traupman 378. The example's source already read Enn. ap. Cic. Off. 1.51.

**Declined**
- The new entry: a record for it already exists (see above).

### persequor
**Applied**
- chase: the term is now `persequor, persequī, persecūtus sum`, with evidence Caes. BG 7.67 *fugientēs ūsque ad flūmen persequuntur* (Lewis & Short).
- prosecutor: the cf. on *aliquem jūdiciō persequī* now reads Cic. Fl. 47 (L&S's place for *aliquem jūdiciō*).
- fast-quick: Plaut. Aul. 600 is in L&S under *cieō* (citus), Aul. 4.1.14, not under *persequor*. The mark on both the evidence and the example now reads "(Lewis & Short s.v. *cieō*)".

### quatiō
**Applied**
- shake: the citation is now Liv. 8.7.10, the same sentence as the excutiō evidence. Added the example Liv. 21.28.1 *quatientēs scūta super capita*, copied from the record shield.

**Declined**
- The Varro RR 1.55.1 example: it means "beat down olives", a different sense from "shake".

### ruō
**Applied**
- hurry: added `ruō, ruere, ruī, rutum` as an alternative, glossed "rush, dash, charge (of people, a crowd)". Evidence: Cic. Att. 7.20.1 and Verg. A. 6.305 (both Lewis & Short). The comment says it is headlong haste, not *festīnō*'s plain hurry. Moved the example *hūc omnis turba ruēbat* here from collapse, as the editor's note asked, and added an L&S link. Senses I.A.2 now points to hurry instead of collapse.
- collapse: the ruō gloss no longer adds "also rush headlong", the Verg. A. 6.305 evidence line is removed, and the comment points to hurry. The Terence example is now cited as Ter. Heaut. 719, the line number used in the record sky and in the sense table. The L&S mark is dropped, as for any Terence line cited by the line of the play.

**Declined**
- *Quō ruis?* as a term. L&S gives it only as a clipped fragment: Verg. A. 10.811 reads *quō moriture ruis*, and Hor. Epod. 7.1 has *quō scelestī ruitis*. L&S files these under I.B.2, rushing headlong to ruin, in poetry. That is not the friendly "where are you off to?" the proposal wanted. Plain *ruō* went in instead.

### ulcīscor
**Applied**
- get-even: the evidence line now reads "Caes. BG 1.14, the construction *aliquem prō scelere* (Lewis & Short)", so it no longer looks like Caesar's words.

**For Jack**
- get-even: the note suggests quoting Caesar's actual words, from BG 1.14.5: *quōs prō scelere eōrum ulcīscī velint*. I could not check this against an edition here.
- Publilius is cited in at least four forms across many records: "Publ. S 48", "Publil. A 41", "Publil. Sent. A 41", and "Publil. Syr. A 41". "Publ." and "Publil. Sent." are the most common. Making them uniform is a sweep across all the records, and which form to use is your choice.

### Builder
- complector: *complexāns* (Vulg. Mc. 10.16, in bless) is from *complexor*, and the noun *complexus, complexūs* appears in always, he, let-him, in-someones-arms, how-much, hug, wish, car-door, and grandfather. A page for *complector* should not pick these up.
- ēducō: the examples in adopt-child, childhood, and since-a-time (Ter. Ad. 47–48 *ēdūxī*) belong to *ēdūcō, ēdūcere*. A page for *ēducō, ēducāre* built from the spelling alone may file them wrongly.

### Group F

## Group F: records acted on (2 December 2026)

Words: accendo animadverto celo concipio decedo effero-ferre fatigo impedio jacio munio perspicio recedo sapio urgeo.
`verify3.py` found no examples that were not word for word, for any of the fourteen words. The build to `/tmp/site-F` passed, `consonantal_j.py --check` passed, and `check_quantities.py` reported 0 unexplained.

### accendō
**Applied**
- kindle-a-fire: added *ignem accendere* (alternative, classical, "light a fire, set a fire alight"; evidence Verg. A. 5.4, Lewis & Short s.v. *accendō*), a comment setting it beside *ignem excitāre*, and a Lewis & Short source for accendo. Sense I of the table now lists kindle-a-fire.
- switch-on: the *accendō* term's period goes from modern to classical, as the ruling on a classical word used of a modern thing requires (*mendum*, *statiō*, *cubus*). Gloss: "light (a lamp, a fire): switch on (a light, a stove)". New evidence line: Phaedr. 3.19.4 *tandemque invēnit ubi lucernam accenderet* (read in the text, as candle cites it). The comment now says that the electric use is modern, and ours. Traupman stays.
- shine (evidence and example) and show (example): Cic. Off. 1.51 is now cited as "Enn. ap. Cic. Off. 1.51", as in show-the-way, the monstro table, and the other "ap." citations in the records.

**Declined**
- The homograph *accendō, -ōnis*: no action. Lewis & Short itself rejects the reading.

**For Jack**
- switch-on: confirm that the ruling of 16 November reaches *accendō* for a light switch. The change is made and is easy to undo.
- candle lists "light a candle" among its names but has no verb as a term. I did not add one.

### animadvertō
**Applied**
- pay-attention: added *Animadverte (animadvertite).* (alternative, classical). Evidence: Enn. ap. Cic. Rab. Post. 29 *animadverte ac dictō pārē* (Lewis & Short s.v. *pāreō*) and Plaut. Mil. 3.1.169 *nunc hūc animum advortite ambo* (Lewis & Short s.v. *advertō*). Also added the Ennius line as an example and a comment on early *animum advorte*. The duplicate Lewis & Short attendo source line (at logeion.org) became the animadverto line. Sense I.A of the table now lists pay-attention.

### cēlō, perspiciō, sapiō
No proposals or notes.

### concipiō
**Applied**
- burn-set-fire: added *ignem concipere* (alternative, "catch fire"; evidence Cic. de Or. 2.190, Lewis & Short s.v. *ignis*, and Caes. BC 2.14 *flammam*, Lewis & Short) and a Lewis & Short source for concipio. Sense I.A ("catch (fire)") now lists burn-set-fire.
- imagine: added *animō concipere* (alternative; evidence Plin. Ep. 3.9.24 and Liv. 1.36.3, both from Lewis & Short), the Pliny line as an example ("you can imagine how tired we are"), and the source. Sense II.B now lists imagine.
- conceive: added the examples Cic. de Or. 2.190 (copied from burn-set-fire) and Plin. Ep. 3.9.24, for the senses its other names claim.

**Declined**
- Note on whether (Petr. 33.2): the note itself finds the English right. No action.

### dēcēdō
**Applied**
- compromise: the term *dē suō jūre dēcēdere* now has Cic. Off. 2.64 *paulum nōn numquam dē suō jūre dēcēdere* as its first evidence line, and the full sentence as an example. The English is copied from sometimes.

**For Jack**
- The English of Off. 2.64 differs from record to record ("one's right" / "one's rights" / "your rights", "generous" / "gentlemanly"): generous, gentleman, oneself, sometimes, and now compromise. This is a matter of taste, so I left it.

### efferō
**Applied**
- New record **carry-out** ("carry out", sense "take outside"; verba, also under domus). *efferō, efferre, extulī, ēlātum* is recommended. Evidence: Plaut. Bacch. 1.1.62, Caes. BG 1.5.3, and Ter. Eun. 4.6.15, all from Lewis & Short. Examples: the Bacchides line, Cic. Verr. 2.4.52 (copied from case-container), and one composed sentence (copied from rubbish). It is related to carry-in, which it pairs with. I used this headword because take-out (*eximō*, out of the oven) already holds "take out". Sense I.A now lists it.
- praise: added *laudibus efferre* (alternative; evidence Cic. Off. 2.36, copied from admire, and Cic. Fam. 9.14 *aliquem summīs laudibus ad caelum*, Lewis & Short), the Off. 2.36 example, "praise to the skies" under also, and the source. Sense II.C now lists praise.
- get-carried-away (evidence and example) and the efferō table's own example: "Cic. Sen. 23.83" is now "Cic. Sen. 83".
- lose-ones-temper: *īrācundiā efferrī* now has Cic. de Or. 2.305 *īrācundiā efferrī* (Lewis & Short s.v. *īrācundia*, which prints the phrase) and Lucil. ap. Cic. Tusc. 4.21 *… efferor īrā* before Traupman 392, and the record has a Lewis & Short effero source.
- proud-arrogant: *ēlātus* now has Caes. BC 3.59.3 and Cic. Agr. 2.97 (Lewis & Short s.v. *efferō*) before Traupman 153.

**For Jack**
- Cic. Fin. 5.42 has two readings: *sī vīcērunt* in defeat and weaken, *sī vīcerint* in depress (which is what Lewis & Short prints s.v. *dēmittō*). An edition must decide, and I cannot read one here.

### fatīgō
**Applied**
- trouble-bother: added *precibus fatīgāre* (alternative, "pester (someone) with requests"; evidence Liv. 9.20.3 and Hor. C. 1.2.26, from Lewis & Short), the Livy line as an example, and the source. Sense II.A now lists trouble-bother.
- exhaust-tire: added Caes. BC 3.95.1 *magnō aestū fatīgātī* and Liv. 8.10.3 *pugnā atrōcī cum sēmet ipsī fatīgāssent* (Lewis & Short) to the *fatīgō* evidence.

### impediō
**Applied**
- severe-harsh: "Caes. B.G. 7.8.2" is now "Caes. BG 7.8.2" in the evidence, the example, and the sources line.

**For Jack**
- radio and television-set, Traupman 53. The printed page (PDF p. 53), radio: "turn on (off) the radio radiophōnum excitāre or impediō -īre -īvī -ītus (expedīre)". Television: "turn on (turn off) the television tēlevīsōrium excitāre (impediō -īre -īvī -ītus) (expedīre)". The page itself is ambiguous: the radio entry makes *impedīre* a second word for "on", while the television entry puts it in brackets like an "off" word. Lewis & Short has no such sense of *impediō*. The examples were left as they are.

### jaciō
**Applied**
- foundations: added *fundāmenta jacere* (alternative, "lay the foundations"; evidence Liv. 1.12 *urbī fundāmenta* and Suet. Calig. 22 *novae domūs fundāmenta*, Lewis & Short s.v. *jaciō*), a comment on the figurative use (Cic. Phil. 1.1), and a Lewis & Short jacio source. The composed example stays: Lewis & Short's citations print no verb, so they make no example. Sense I.B.1 now lists foundations.
- throw: *jaciō* had no evidence. It now has Cic. Mil. 15 *lapidēs* and Caes. BG 7.24 *āridam māteriam dē mūrō in aggerem* (Lewis & Short), and the record has a Lewis & Short jacio source.

### mūniō
**Applied**
- wrap-up-warm: added *mūniō, mūnīre, mūnīvī (mūniī), mūnītum* (alternative, classical, "protect, cover (against the cold); in the passive, wrap up"), in the dictionary form fortify gives it. Evidence: Suet. Aug. 82 *hieme quaternīs tunicīs et tībiālibus mūniēbātur* (Lewis & Short) and Plin. Ep. 3.5.15 (copied from gloves). Also added the Suetonius line as an example and the source. Sense I.B.1 now lists it.
- pave-the-way: added *viam mūnīre* (alternative; evidence Cic. Mur. 48 and Verr. 2.1.64, Lewis & Short), the Mur. 48 line as the record's first example, and the source. Sense II.B now lists it.
- road: added the example *quasi Appius Caecus viam mūnierit* (Cic. Mil. 17, Lewis & Short s.v. *mūniō*), "build a road", and the source.

**Declined**
- The false article *munio, -ōnis*: no action.
- The fortify gloss is unchanged. The road sense now lives under road and pave-the-way.

**For Jack**
- wrap-up-warm leads with the modern *sē bene operīre* (Traupman). The classical *mūnīrī* now stands beside it as an alternative. Should it lead?
- pave-the-way leads with *viam facere (ad)* (Velleius and Traupman). Cicero's *viam mūnīre* is the same image as the English and could lead.

### recēdō
**Applied**
- withdraw: in Phaedr. App. 19.6, "he said" is now "she said" (the sow speaks, as in further-farther). The second evidence line, Cic. Off. 3.19 *ab officiō recēdere* (figurative, Lewis & Short II.B), is replaced by Plaut. Mil. 2.4.4 *ego abs tē procul recēdam* (Lewis & Short I.A).

### urgeō
**Applied**
- New record **theres-no-hurry** ("there's no hurry", phrase, sermo). *Nihil urget.* is recommended, classical. Evidence: Cic. Att. 13.27.2 *nihil urget* (Lewis & Short s.v. *urgeō*). Example: Cic. Mil. 49 (copied from hurry). Related to hurry, hurry-up, and slowly. Sense I.B.1.c now lists it.

### Builder
- None of my words had a page-pickup note.
- For whoever does the next style sweep: about 75 records still write "Caes. B.G." against more than 800 places that write "Caes. BG". I fixed only severe-harsh, where the note asked for it.

### Group G

## Group G: records acted on (2 December 2026)

Build `scripts/build.py --out /tmp/site-G`: passes. `consonantal_j.py --check`: passes. `verify3.py` reports 0 examples that are not word for word for every word of the group. Nothing committed.

### adhibeō
**Applied**
- force: new alternative term `vim adhibeō, adhibēre, adhibuī, adhibitum` ("use force, apply force"). Evidence: Cic. Off. 3.110; Cat. 1.19 (L&S s.v. vīs), Traupman 317. L&S adhibeo link added to sources.
- consult: new alternative term `in cōnsilium adhibeō, …` ("consult, bring into one’s counsel"). Evidence: Plin. Ep. 6.11.1 and Cic. Fam. 4.7 *ā tuīs reliquīs nōn adhibēmur* (L&S). New example: that Cicero line. Caes. BG 7.77.3 is left out because it says *concilium*, not *cōnsilium*.
- treatment-people: new alternative term adhibeō ("treat, deal with (someone, kindly or strictly)", used with an adverb). Evidence: Cic. Att. 10.12 *Quīntum fīlium sevērius adhibēbō* (L&S). New example: the same line. L&S link added.
- Sense table: force added to II.F/E, consult to II.B, treatment-people to II.C.

**Declined:** none. **For Jack:** none.

### aperiō
**Applied**
- expose-reveal: new alternative term aperiō ("reveal, disclose, make known"). Evidence: Sall. Cat. 40.6 and Cic. de Or. 1.84 (L&S). New example: Sall. Cat. 40.6. L&S link added. Sense II.C → expose-reveal.
- uncover: the term had no perfect or supine; it now has its full form, `aperiō, aperīre, aperuī, apertum`. Added the gloss "uncover, lay bare" and evidence: Cic. Off. 1.129 and Plaut. Ps. 3.2.51 *patinās* (L&S). The comment "A modern sand-play application." is replaced by one that describes the word.
- open: added classical evidence ahead of Traupman 261: Cic. Att. 5.11.7 and Ter. Ad. 4.4.26 (L&S). No gloss added, because the headword already says it.
- themselves: the source "Cic. Div. 1.37.74" now reads "Cic. Div. 1.74 (Lewis & Short)".

**Declined:** none. **For Jack:** none.

### certō
**Applied**
- competition-rivalry: new alternative term `certō, certāre, certāvī, certātum` ("compete, vie"). Evidence: Sall. J. 6.1 *cursū cum aequālibus certāre* and Cic. Fam. 7.31.1 (L&S). New example: Cic. Off. 1.87 *ut sī nautae certārent, …*. L&S link added. Sense II → competition-rivalry.
- The editor's note (the verb was in no record) is settled by this.

**Declined:** none. **For Jack:** none.

### concurrō
**Applied**
- New record coincide (verb, "happen at the same time", domain verba). Its term is concurrō, recommended. Evidence: Ter. And. 3.2.31 *multa concurrunt simul*, Cic. Div. 2.141, and Cic. Att. 16.3.5 *ut nōn concurrerent nōmina* (all L&S). Two quoted examples: Ter. And., Cic. Off. 1.45. Related: happen, same, run-together. Sense II.B → coincide.

**Declined:** none. **For Jack:** none.

### dēdō
**Applied**
- mean-intend: new alternative term *dēditā operā* ("on purpose, deliberately"). Evidence: Plaut. Trin. 1.2.29; Ter. Eun. 5.2.2; Cic. Att. 10.3; Liv. 2.29 (L&S s.v. dēdō, which gives references only, so the term has no quoted example). Sense II.A.b → mean-intend.
- idle: the term *ōtiō mē dēdō* had no evidence, and none exists in L&S (searched the whole dictionary for *ōtiō* with forms of *dēdere*). Replaced it with Cicero's attested phrase `languōrī sē dēsidiaeque dēdere`, "give oneself up to listlessness and sloth" (Cic. Off. 1.123, L&S s.v. languor). L&S links for dedo and languor added.
- devote: new example from Cic. Att. 9.4 *nē mē tōtum aegritūdinī dēdam* (L&S), as the note suggested.

**Declined:** none.

**For Jack:** check the idle replacement. If he prefers to keep *ōtiō sē dēdere*, it has to become a composed phrase, because we found no citation for it.

### effugiō
**Applied**
- escape-notice: new alternative term `effugiō, effugere, effūgī` ("escape (someone’s notice), get past"). Evidence: Cic. de Or. 2.34 *nihil tē effugiet* and Liv. 22.33 (L&S). New example: *nihil tē effugiet*. L&S link added. Sense II.A (the notice sense) → escape-notice.

**Declined:** none. **For Jack:** none.

### faveō
**Applied**
- New record support-team ("support", sense "a team or a player: be a fan of"; verb; domain ludi). Its term is faveō, recommended. Evidence: Liv. 1.25.9, Suet. Calig. 30, and Hor. C. 3.24.46 *turba faventium* (L&S). Examples: composed *Cui favēs?*, Liv. 1.25.9, and Suet. Calig. 30. Related: fan-supporter, favour-goodwill, team, cheer-shout. Sense I.A.α and II.B → support-team.
- god-willing: new alternative term *sī dī favent*. Evidence: Catull. 13.2 (from the Catullus loci) and Suet. Galb. 10 *faventibus diīs* (L&S). New examples: Catull. 13.1–2, and *Deō favente nāvigēs vel vīmine* (Ps.-Publil. D 5, from the Publilius loci). L&S faveo link added. Sense I.A.β/I.B → god-willing.
- favour-goodwill: added Cic. Rosc. Com. 29 *quī dīligēbant hunc, illī favēbant* (L&S) as the faveō term's classical evidence.
- Catullus 13.1–2: dine (it had a straight apostrophe and "my dear") and at-the-house-of ("you will") now use come-to-dinner's wording: "you’ll dine well at my house, my Fabullus, in a few days, if the gods are kind to you". couple-a-few keeps "Fabullus … a couple of days", which matches its headword.

**Declined:** none.

**For Jack:** couple-a-few's translation of the Catullus line differs from the other records on purpose (see above). Say if it should match them.

### impetrō
**Applied**
- talk-round: new alternative term impetrō ("get (someone) to do something", used with *ab* and *ut*). Evidence: Caes. BG 1.9 and Cic. Att. 9.2a.1 (L&S). New example: Caes. BG 1.9 *ā Sēquanīs impetrat, ut …*. L&S link added. Sense I.b → talk-round.
- oh-all-right: new alternative term *Impetrās.* (register vōx cōmica: Plaut.). Evidence: Plaut. Pers. 2.2.63 *Facile impetrās* and Cas. 2.2.39 (L&S). New example: *adproperā! age, amābō! — Impetrās, abeō.* (Cas. 2.2.39, L&S). Sense I.d (Esp.) → oh-all-right.
- The two editor's notes say nothing needs changing, and nothing was changed.

**Declined:** none. **For Jack:** none.

### jūrō
**Applied**
- swear-oath: the jūrō comment's "(Plaut. Am. 281)" now reads "(Plaut. Amph. 437)". "Caes. B.C. 3.13" now reads "Caes. BC 3.13", and "Caes. B.C. 1.76" in the jūs jūrandum comment now reads "Caes. BC 1.76".

**Declined:** none.

**For Jack:** the Cic. Sull. 34 example (also the jūrātus evidence) reads *quae jūrātus in maximā contiōne dīxissem*. L&S prints *haec, quae jūrātus in maximā contiōne dīxī* and cites it as "Sull. 11", which is the chapter, so section 34 is consistent. Whether the edition reads *dīxī* or *dīxissem* has to be checked in a text, and none is available here.

### narrō
**Applied**
- news: new alternative term *Bene narrās!* (vōx sermōnis cotīdiānī: Cic. in epistulīs). Evidence: Cic. Att. 13.33.2 and 16.14.4 (L&S). New example: *male narrās dē Nepōtis fīliō*. L&S link added.
- truly: new alternative term *narrō tibi* ("I tell you, honestly"). Evidence: Cic. Att. 2.11.1 and Att. 15.21.1 (L&S). New example: Att. 2.11.1. L&S link added. Att. 15.16 is not cited, because I could not settle its letter suffix.
- tell-a-story: added Cic. Fam. 9.6.6 and Fam. 6.1.6 (L&S) ahead of Traupman 392, and changed the gloss to "tell, narrate, recount".
- Sense table: news → the bene/male narrās sense; truly → the narrō tibi sense.

**Declined:** none. **For Jack:** none.

### polliceor
**Applied:** none. The note is about a slip in L&S itself; offer-to-do already cites Caes. BG 4.21.5. **Declined:** none. **For Jack:** none.

### recitō
**Applied:** none. In recite, the "say by heart" sense is carried by reddō, the recommended term. recitō is an alternative, and its comment already says that its from-memory sense rests on Celsus. **Declined:** none.

**For Jack:** optionally, drop "say by heart" from recitō's gloss in his mind. The data needs no change.

### serviō
**Applied**
- health: new alternative term *valētūdinī servīre* ("look after one’s health"). Evidence: Cic. Fam. 16.18.1 (L&S s.v. serviō) and Fam. 16.4.4 *omnia dēpōne, corporī servī* (from the Cicero letters loci). New example: Fam. 16.4.4. L&S link added. Sense II (devote oneself to) → health.
- rest: the source "Cic. Fam. 16.4" now reads "Cic. Fam. 16.4.4", and the English now matches everything and abandon-plan ("drop everything and look after your health").

**Declined:** none. **For Jack:** none.

### ūrō
**Applied**
- pinch: the ūrō term already had the shoe gloss. Added a comment (*calceus ūrit*; *vellicō* is pinching with the fingers) and the Horace example *calceus … sī pede minor, ūret* (Hor. Ep. 1.10.43, L&S).
- The note on sense I.B.3 is only an explanation, so no action.

**Declined:** moving "the shoe pinches" to a separate record led by ūrō. The comment and example make the record clear enough.

**For Jack:** say if he wants "the shoe pinches" as an entry of its own.

### Builder
- dēdō: `ours.py la dedit` returns about thirty examples of *dedit* (from *dō*). The page for dēdō should not pick them up.
- narrō: ēnarrō, renarrō, narrātiō, narrātor, and ēnarrātiō should not be listed on narrō's page.

### Group H

## Group H: applied proposals and editor's notes

Build `python3 scripts/build.py --out /tmp/site-H`: passed. `consonantal_j.py --check`: passed. `check_quantities.py`: 0 unexplained. `verify3.py` listed no examples for any of the fourteen words, so no example had to be re-quoted.

### adjungō
**Applied**
- join: new alternative *sē adjungere (alicui)*, "join (someone), attach oneself to (a person, a side)". Evidence: Plaut. Aul. 2.2.59 and Cic. Att. 9.10.2 (L&S). Example: Plaut. As. 2.2.22 *socium quaerit, quem adjungat sibi* (L&S). Also added the L&S adjungo link, and accompany and party-political under related. Sense table sense 3 now lists join.
- attach: the recommended *adjungō* had no gloss and no evidence. It now has the gloss "join, attach, add (to)", a grammar line, and two evidence lines: Cic. Off. 1.138, as the record addition has it, and Verg. G. 1.2 *ulmīs vītēs* (L&S). Added the L&S adjungo link.
- adjacent: *adjungor* changed from modern to classical. It now has the evidence Cic. Caec. 4 *huic fundō continentia quaedam praedia et adjūncta mercātur* (L&S), and the gloss "adjoin; adjūnctus, adjoining". The comment that said "no classical instance" is replaced: L&S calls the participle especially frequent of places.

**For Jack**
- The join record mixes two senses now: joining things (*jungō*, magnetic tiles) and joining people (*sē adjungere*). Should it get a `sense`, or should the people sense have its own record?

### appāreō
**Applied**
- appear: "it appears that" taken out of `also`. The record is "come into sight", and its own comment says *appāret* means "it is clear that".
- obviously: "it is apparent that" added to `also`. This is the record led by *appāret*.
- disappear: the Terence line was unmarked *adparet* and cited Ter. Eun. 4.3.18 (L&S). Both the evidence line and the example now use appear's wording and reference: *Ille autem bonus vir nusquam appāret.*, Ter. Eun. 660, with that record's English.

### cingō
**Applied**
- New record **put-on-a-belt** (verb, vestitus). Recommended *cingō, cingere, cīnxī, cīnctum*, "put a belt on (someone); in the passive, put on one's belt". Evidence: Quint. 11.3.138 and Plaut. Curc. 2.1.5 (L&S). Examples: Suet. Caes. 45 *ut cingerētur flūxiōre cīnctūrā* (L&S; *flūxus* as the house spells it) and Liv. 7.10.5 (L&S). Related: belt, girdle, tuck-up, and put-on. belt now lists it under related, and sense table sense 2 lists it.
- surround: L&S prints Caes. BG 1.38 with no ellipsis, and the line is marked as L&S's. The ellipsis is now gone, so the line is L&S's text.

**For Jack**
- surround: Caesar's text (BG 1.38.4) has *ut circinō circumductum* between *Dūbis* and *paene*, which is where the ellipsis came from. Do you want the line re-quoted from an edition, without the L&S mark? No edition can be read here.

### condemnō
**Applied**
- disapprove: new alternative *condemnō, condemnāre, condemnāvī, condemnātum*, "condemn, blame (a person or an act)", with the genitive of the fault. Evidence: Cic. N.D. 2.73 and Caes. BG 7.19 (L&S). Example: Cic. N.D. 2.73 *vestra amātis; ceterōs causā incognitā condemnātis* (L&S). Also the L&S link, and condemn under related. Sense table sense 2 now lists disapprove.

**For Jack**
- evil: the example Cic. Cat. 1.4 is quoted as L&S prints it s.v. *inertia*, *mē ipsum inertiae nēquitiaeque condemnō*. The drafter recalls *sed jam mē ipse inertiae nēquitiaeque condemnō* in the modern editions (Clark, Maslowski). This needs an edition, so nothing was changed.

### dēleō
**Applied**
- destroy: the comment no longer says that blotting out writing is the "first sense". It now reads "It is also the word for blotting out writing, erasing (Cic. Clu. 41)." L&S I begins with the destruction of cities.

### egeō
**Applied**
- lack: the *egeō* term's only evidence was Gell. 13.24.1, which is L&S's example of the rare sense "do without" (II.B). It is replaced by two lines that show the gloss "be in want of, need", both copied from records: Cic. Amic. 10 *sed nōn egeō medicīnā* (L&S) and Cic. Att. 11.3.3 *etsī egeō rēbus omnibus*.

**For Jack**
- The records cite the *Laelius* as "Cic. Amic." about 125 times and as "Cic. Lael." about 116 times. Which abbreviation do you want throughout? Changing it is a repo-wide pass, which I did not do.

### feriō
**Applied**
- strike: the second evidence line was Hor. C. 1.1.36, which is L&S's poetic "touch, reach" and was unmarked. It is replaced by Cic. Top. 64 *jacere tēlum voluntātis est; ferīre quem nōlueris, fortūnae* (L&S).

**Declined**
- borrow: no action needed. The note itself confirms that the citation and the comment are right.

### incēdō
**Applied**
- the-rest: the English of Liv. 21.33.1 now matches the-top-of: "the camp was struck, and the rest of the column began to move".
- floorboards: the composed *Axēs, cum incēdis, crepant.* is now *Axēs, cum ambulās, crepant.* L&S defines *incēdō* as stately walking, and Seneca contrasts it with *ambulāre*. The note marked this optional; it was a one-word fix, so I made it.

### lateō
No proposals or notes.

### numerō
**Applied**
- pay: new alternative *numerō, numerāre, numerāvī, numerātum*, "count out, pay (money)". Evidence: Cic. Pis. 88 and Caes. BC 3.3 (L&S). The comment adds *dē suō numerāre* (Cic. Att. 16.16a.5, L&S). Example: Plaut. Epid. 631–632, copied from count. Also the L&S link. Sense table sense 2 now lists pay.
- consider-regard: new alternative *numerō*, "count as, count among", with two accusatives, *in* + abl., or *inter*. Evidence: Cic. Fam. 12.2.3 and Rosc. Am. 16 (L&S). Example: *hōs nōn numerō cōnsulārēs* (L&S). Also the L&S link. Sense table sense 3 now lists consider-regard.

### portō
**Applied**
- carry-on-ones-shoulders: new alternative *umerīs portāre*, period classical. Evidence: Hor. S. 1.5.90, with carry's wording. Also the L&S porto link. The recommended *in umerīs portāre* (ours) is untouched.

**For Jack**
- Should *umerīs portāre* (Horace) become the recommended term, with *in umerīs portāre* (ours) deleted? Under "a coinage that says what an attested word says is not entered" it should. But the record's `review.by` is you, so I left the decision to you. Horace's phrase is about a traveller carrying bread, not a child.

### recūsō
**Applied**
- mind-object: new alternative *nōn recūsō quōminus (quīn)*, "I don't object to (someone doing something), I don't mind if", with the subjunctive. Evidence: Cic. Fin. 1.7 and Ac. 2.7 (L&S). Example: *nec recūsābō, quōminus omnēs mea legant* (L&S, with L&S's comma). Also the L&S link. Sense table sense 3 now lists mind-object.
- deny-refuse: the gloss is widened to "refuse, decline (something, or to do something)", and Cic. Off. 3.100 *sententiam nē dīceret, recūsāvit* (L&S) is added beside the noun-object line.

**Declined**
- sing-a-lullaby: the Persius example comes from L&S s.v. *lallō*, which is the record's own word, so the plain "(Lewis & Short)" mark is correct.

**For Jack**
- sing-a-lullaby: L&S numbers the line Pers. 3.17 and prints *iratus mammae, lallare recusas* with a comma. The record has 3.18, presumably the modern line number, and no comma, but keeps the L&S mark. Should it be checked in an edition, and should the mark go?

### simulō
**Applied**
- pretend: new alternative *simulō, simulāre, simulāvī, simulātum*, "pretend (that), make out, feign". Evidence: Ter. Hec. 184, Caes. BG 4.4 (L&S), and Liv. 25.8.12 (L&S). The comment separates earnest pretence from make-believe play. Example: Liv. 25.8.12 *Hannibal aegrum simulābat*. Also the L&S link. Sense table sense 1 now lists pretend.
- pretend: the recommended *fingō, fingere* now has its full form, *fingō, fingere, fīnxī, fictum*, as other records write it.
- fake: *simulō* had only Traupman as evidence. It now has Caes. BG 4.4 and Liv. 25.8.12 (L&S) as well.
- fake: the straight apostrophe in the English of Ter. Hec. 184 is now curly (she’s).

**For Jack**
- Should *simulō*, the ordinary verb for pretending that something is so, lead pretend? Or should *fingō* stay first because of the play sense of the record?

### vacō
**Applied**
- i-havent-got-time: new alternative *Nōn vacat.*, with the register *vōx plērumque poētica et post Augustum (Lewis & Short)*. Evidence: Ov. Tr. 2.216 and Quint. 1.12.12 (L&S). Example: Plin. Ep. 9.16.1 *nōbīs vēnārī nec vacat nec libet* (L&S), as available-free has it. Also the L&S link, and available-free under related. Sense table sense 5 (II.A.2.c) now lists i-havent-got-time.

**For Jack**
- upper: *tōta domus superior vacat* is cited "Cic. Att. 12.10 (Lewis & Short)", but L&S s.v. *vacō* prints "id. ib. 13, 12, 10", after Att. 13.52.1. The record's reference is not L&S's, so either the mark or the reference is wrong. The letter needs checking in Purser/Perseus, which cannot be read here.

### Builder
- None of my words' notes was a page-pickup note.

### Group I

## Group I: proposals and editor's notes applied

Build `python3 scripts/build.py --out /tmp/site-I` passes; `consonantal_j.py --check` passes; `check_quantities.py`: 0 unexplained. `verify3.py`: one example listed (redūcō), left as it is (see below).

### adjuvo
**Applied**
- help: the term *adjuvō* had no evidence; added Ter. And. 3.3.10 *mē adjuvēs in hāc rē* (Lewis & Short).
- help: Traupman 111 and 404 both print *istōcine pactō mē adjuvās?* (checked in the text), so the Plautus line (*adjūtās*, Plaut. Ps. 1.1.81, Lewis & Short) no longer cites Traupman 111. The *adjuvās* line keeps its place as Traupman's adaptation, now cited "Traupman 111, 404".

**Declined**: none. **For Jack**: none.

### arcesso
**Applied**
- possible: Lewis & Short's "Plaut. Men. 5.2" is line 875 (Latin Library text, read: *ibo atque accersam medicum iam quantum potest.*, numbered 875). The evidence line and the example now quote the text as get-fetch does: *ībō atque accersam medicum jam quantum potest*, Plaut. Men. 875, without the Lewis & Short mark. The English now has "right away".
- far-fetched: added *arcessītus, arcessīta, arcessītum* as an alternative (evidence Cic. de Or. 2.256 *cavendum est, nē arcessītum dictum putētur*, and Quint. 10.1.78, both Lewis & Short), with the Cicero line as an example and a Lewis & Short link. The sense table has *arcessītus* only under "other", so no `concepts` was added there.

**Declined**
- get-fetch "names no source for its fuller text": its text is the Latin Library's word for word, so it is covered by the standing note. Nothing to change.

**For Jack**: none.

### circumdo
**Applied**
- surround: the evidence "Caes. BG 1.38: *mūrus circumdatus*" (participle only) became Cic. Tusc. 5.59 *cum fossam lātam cubiculārī lectō circumdedisset*, as the footbridge record quotes it. It shows the *aliquid alicui* construction; the term's other line (Tac. Germ. 16.2) already shows *aliquid aliquā rē*.

**Declined**: none. **For Jack**: none.

### conduco
**Applied**
- benefit: added *condūcō, condūcere, condūxī, conductum* as an alternative: "be of advantage, pay (to someone)", third person only, with the dative. Evidence Plaut. Bacch. 1.1.22 *huic aetātī nōn condūcit latebrōsus locus* and Cic. Off. 3.101 (both Lewis & Short). Also an example and a Lewis & Short link. `concepts: ["benefit"]` on sense II of the table.

**Declined**: none. **For Jack**: none.

### demitto
**Applied**
- lower: the term is now *dēmittō, dēmittere, dēmīsī, dēmissum*, with Cic. Tusc. 5.62 (as the sword record quotes it) added beside Traupman 102.
- depress: Cic. Fin. 5.42. The Latin Library text reads *si vicerunt, efferunt se laetitia, victi …*, as defeat and weaken have it; only Lewis & Short prints *vicerint* and the colon. So I brought depress into line with the edition (*sī vīcērunt, … laetitiā, victī …*, Cic. Fin. 5.42, no Lewis & Short mark) instead of changing defeat and weaken to *vīcerint*, which the note had proposed.
- depress: took "(of children at play)" out of the example's English and put "Cicero says it of children beaten at play (Fin. 5.42)" into the comment on *animum dēmittere*.
- fail: *Hor. Epist.* became *Hor. Ep.* in the evidence and in the example. (Twelve *Hor. Epist.* citations remain in other records.)

**Declined**
- Changing defeat and weaken to *vīcerint*: it would take them away from the edition (see above).

**For Jack**: none.

### egredior
**Applied**
- out: added *ēgredior, ēgredī, ēgressus sum* as an alternative ("go out, come out (of a house, a room, a town)"). Evidence Cic. Att. 12.1.1 and Ter. Heaut. 1023, both quoted as the existing records have them. Also the Heaut. line as an example and a Lewis & Short link. `concepts: ["out"]` on sense I.A.1.

**Declined**: none. **For Jack**: none.

### figo
**Applied**
- fix-fasten: added the prose evidence Cic. Div. 1.74 *arma quae fīxa in parietibus fuerant* (Lewis & Short) to *fīgō*.
- final-definitive: the Clu. 132 line is in Lewis & Short s.v. *reor* (under the participle *ratus*), not s.v. *ratus*. The mark now reads "(Lewis & Short s.v. *reor*)".

**Declined**: none. **For Jack**: none.

### incendo
**Applied**
- angry: added *īrā incēnsus* as an alternative ("furious, burning with anger"). Evidence: Cic. Mil. 56 *in quōs incēnsōs īrā* (Lewis & Short s.v. *haereō*) and Cic. Verr. 2.2.89 *īrātus iste vehementer Stheniō et incēnsus* (Lewis & Short). The example is Ter. Hec. 4.1.47 *incendor īrā, …* (Lewis & Short), and the record gains a Lewis & Short link. `concepts: ["angry"]` on sense 3 (II.A, "be inflamed").

**Declined**: none. **For Jack**: none.

### levo
No proposals or notes.

### obruo
**Applied**
- bury: the term is now *obruō, obruere, obruī, obrutum*. Gloss "bury, cover over (with earth or sand)". Evidence Cic. Sen. 21 (as the forget record quotes it) and Cic. N.D. 2.125 *rānae marīnae dīcuntur obruere sēsē harēnā solēre* (Lewis & Short). The comment "A modern sand-play application." is replaced: classically the verb means to bury under a heap, which is what a child does on the beach; for burying the dead, *sepelīre*.
- be-snowed-under: *fluctū* became *flūctū* in the comment, matching the evidence line and the lexicon's majority spelling.

**Declined**
- The Traupman page (105 against 355): I checked the text, and the phrase is on both pages (also pp. 108 and 381). Neither citation is wrong.

**For Jack**: none.

### possideo
**Applied**
- own-possess: added the Plautus line *hanc domum jam multōs annōs est quom possideō* (Plaut. Aul. prol. 4, Lewis & Short), copied as since-from-the-time-when has it.

**Declined**: none.

**For Jack**
- The Latin Library text of Aul. 3–4 is *hanc domum / iam multos annos est cum possideo et colo* ("cum", and "et colo" at the end). Both records quote Lewis & Short's shortened *quom* form, with the mark. Should they quote the edition instead?

### reduco
**Applied**
- accompany: added *domum redūcere* as an alternative ("see (someone) home"). Evidence Cic. Lael. 12 *cum senātū dīmissō domum reductus ad vesperum est ā patribus cōnscrīptīs*, read in the Latin Library text. Also the example Ter. Phorm. 1.2.36 *in lūdum dūcere et redūcere* (Lewis & Short) and a Lewis & Short link. `concepts: ["accompany"]` on sense I.A.2.a.
- `verify3.py` lists that table example because Lewis & Short prints *in ludum (puellulam) ducere et reducere*. The bracketed word is Lewis & Short's explanation, not text, so leaving it out is right by the table rules. I left it unchanged.

**Declined**
- sleeve: citing Quint. 11.3.131 beside the composed *Manicās redūc*. The passage is a bare object (*sinum dextrā usque ad lumbos*), about a fold of the toga, not sleeves; a composed sentence needs no citation.
- order-command: the note itself says the mark is correct. No change.

**For Jack**: none.

### sterno
**Applied**
- New record `spread-cover` ("spread", sense: lay a cloth, a blanket, or a towel over a surface; domus). *sternō* is recommended, with evidence Ov. F. 4.654 and Cic. Mur. 75 (Lewis & Short); the comment says this use is mostly poetic and post-Augustan, in prose chiefly of couches. *substernō* is the alternative, with evidence Cic. N.D. 2.129 and Varr. RR 1.57.2 (Lewis & Short). Examples: Verg. G. 3.297–298 (as sheaf has it), Cic. N.D. 2.129, and the composed beach-towel sentence from bath-towel. `concepts` on sense 1.
- New record `pave` ("pave"; aedificatio). *sternō* with the ablative of the stone, evidence Liv. 10.23 and Cic. Att. 14.15.2 (Lewis & Short) and M-O s.v. pave a road (*viam sternere*). Examples: Liv. 9.35.2 and Liv. 10.23 (Lewis & Short). `concepts` on sense 4. Lewis & Short's "id. 10, 23 fin." gives no section, so the citation is "Liv. 10.23".
- make-the-bed: added classical evidence to *lectum sternere*: Ter. Heaut. 5.1.30 *lectus vestīmentīs strātus est* and Plin. Ep. 7.27.7 *jubet sternī sibi in prīmā domūs parte* (both Lewis & Short). The comment now says the bed is often a dining couch. The Terence line is also an example.

**Declined**
- *pavīmentō* for pave: Lewis & Short marks it *păvĭmento* against its own *păvīmentum*. Entering it would need a quantity note, so I left it out.

**For Jack**
- `spread-cover` leads with *sternō*, whose sense "lay out a covering" is mostly poetic and post-Augustan in Lewis & Short. Keep it as the leader, or prefer a plainer prose verb?

### vexo
**Applied**
- abuse-mistreat: added Cic. Verr. 1.12 *Siciliam ita vexāvit ac perdidit …*, copied as state-condition has it, as a classical example beside the composed one.

**Declined**: none. **For Jack**: none.

### Builder
- egredior: Quint. 1.1.27 *extrā praescrīptum ēgredī* (the line-drawn example) is literal. On *ēgredior*'s page it belongs with I.A.1 (go out, beyond a line), not with "digress".
- vexo: the masseur example (Plin. Ep. 10.5.1 *gravissimā valētūdine … vexātus*) and the cough example (Mart. 11.86.1) show the illness sense (table sense 3). They should be filed there on *vexō*'s page.

### Group J

## Group J: proposals and editor's notes applied

Words: admoneō, ārdeō, circumveniō, cōnfīdō, dēscendō, ērigō, fīniō, inclūdō, libet, obsecrō, praeferō, rēgnō, suādeō, vinciō. `verify3.py` reported 0 examples that are not word for word, for all fourteen tables. Build to /tmp/site-J passed; `consonantal_j.py --check` passed; `check_quantities.py` gives 0 unexplained.

### admoneō
**Applied**
- warn: replaced the bare "Lewis & Short s.v. admoneō" evidence of the admoneō term with Caes. BC 2.14 *proximī diēī cāsū admonitī omnia ad dēfēnsiōnem parāvērunt* (Lewis & Short).
- remind: replaced Liv. 35.13 *admonēre aliquem foederis* (Lewis & Short's paraphrase, not Livy's words) with Sall. Cat. 21 *admonēbat alium egestātis, alium cupiditātis suae* (Lewis & Short).

**Declined**: none. **For Jack**: none.

### ārdeō
**Applied**
- hob: the composed example now reads *Nōlī discum tangere; calet!*, not *ārdet!* (a hot plate that is not on fire). I chose *calet* over the note's *fervet* because Lewis & Short gives *caleō* as plain objective heat (*calet aqua*, *calēre ignem*), while *ferveō* means boiling or glowing.
- high: added Lucr. 6.1172 *ārdentia morbō membra* (Lewis & Short) to the evidence of *ārdēns*, which until now rested on Traupman 328 alone.

**Declined**: none. **For Jack**: none.

### circumveniō
**Applied**
- cheat: added *circumveniō, circumvenīre, circumvēnī, circumventum* as an alternative, glossed "cheat, take in, ruin (by fraud, bribery, or usury)". Evidence: Cic. Clu. 79 and Liv. 6.36.12, both (Lewis & Short). Added the example *fēnore circumventa plēbs* (Liv. 6.36.12) and a Lewis & Short source link. *fraudō* still leads. The table's sense II.B now lists `cheat`.
- surround: the gloss is now "surround, encircle; beset". Added a comment that the neutral sense is rare and the hostile sense far more frequent (Lewis & Short). Gave the Tac. Ann. 15.11 evidence its quotation, *dōnec ignium jactū circumvenīrētur*.

**Declined**: none. **For Jack**: none.

### cōnfīdō
**Applied**
- depend-rely: replaced Cic. Att. 8.13.2 with Caes. BG 1.40 *huic legiōnī Caesar cōnfīdēbat maximē* (dative of a person) and Caes. BG 3.9 *nātūrā locī* (ablative of a thing), both (Lewis & Short). The Att. passage was the rare ablative of a person.
- self-confidence: rewrote the comment on *cōnfīdēns*, which had misquoted Lewis & Short, as a paraphrase. It now says the word has a good and (more often) a bad sense, and that the good sense is perhaps only ante-classical. It quotes Cic. Tusc. 3.14 (*cōnfīdēns malā cōnsuētūdine loquendī in vitiō pōnitur*) and says the plain "self-confident" rests on Traupman.

**For Jack**
- Terence's play is written two ways in the data: "Ter. Heaut." about 165 times, "Ter. Haut." about 91 times (the confidence record uses Haut.; moment-time uses Heaut.). Making them one form touches about 60 files, so it needs your choice of form and a separate pass.

### dēscendō
**Applied**
- mount: added *ex equō dēscendere* as an alternative, glossed "dismount, get off a horse". Evidence: Cic. Sen. 34 (the record's own passage) and Plaut. As. 3.3.120 *astā ut dēscendam* (Lewis & Short). The table's sense I.A now lists `mount`.
- New record `stoop-to` ("stoop to", sense "lower oneself", verb, domain verba). The term is *dēscendō*, glossed "stoop to, lower oneself to", with *ad* + accusative. Evidence: Caes. BG 7.33 *ad vim atque ad arma* and Cic. Mur. 56 *ad accūsandum*, both (Lewis & Short). Examples: those two fragments, plus Cic. de Or. 2.22, copied as the collect record has it. Related: resort-to, go-down. The table's sense II.B.2 now lists `stoop-to`.
- go-down:
  - The bare *dēscendō* term now has the gloss "go down, come down" and the evidence Cic. Ac. 2.148 *nōs ad nāviculās nostrās dēscendimus* (Lewis & Short).
  - *scālās dēscendere* is now period modern, not classical. Lewis & Short gives no accusative of the way, and a comment points to *per* (*per clīvum*) and to Traupman's own *per scālās dēscendere*.
  - The evidence of *in īmum tabulātum dēscendere* now says the phrase is put together from Traupman 123's *in īmō tabulātō est* and *scālās dēscendere*. I checked that page in the Traupman text.
- climb-down: the *dēscendō* term gained the evidence Sall. Jug. 50.2 *sīcut monte dēscenderat* (Lewis & Short).
- satisfy-need: the Phaedrus example's citation 4.9.3–9 is now 4.9.8–9, which matches the loci table and quality-grade.

**Declined**: none. **For Jack**: none.

### ērigō
**Applied**
- New record `sit-up` ("sit up", sense "from lying down", domain sermo).
  - The recommended term is *sē ērigere*, also in the passive *ērigor*. Evidence: Hor. S. 2.8.57–58 *postquam nihil esse perīclī sēnsimus, ērigimur* (diners sitting up again; checked in loci-horatius) and Cic. Fin. 5.42 *cōnītunturque, ut sēsē ērigant*.
  - The alternative is *resideō, residēre, resēdī*, period late, from Vulg. Luc. 7.15 *et resēdit quī erat mortuus* (Lewis & Short: "to sit up", late Latin).
  - Examples: the Horace and the Cicero passages, plus one composed sentence, *Ērige tē paulisper, ut bibās.*
  - The table's sense I.A.b now lists `sit-up`.
- erect: the term is now *ērigō, ērigere, ērēxī, ērēctum*. Evidence: Liv. 32.14 *scālās ad moenia* and Caes. BC 1.26.1 *turrēs*, both (Lewis & Short). Added a comment that the word properly means "set upright", that Lewis & Short marks its use for building as rare, and that the ordinary word for building is *aedificāre*.
- attentive: replaced the bare "Lewis & Short s.v. ērigō" evidence of *ērēctus* with Cic. Brut. 200 (of *jūdicēs*) and Liv. 2.54 and 3.47 (of *plēbs* and *cīvitās*, with *exspectātiōne*), marked (Lewis & Short s.v. ērigō).

**For Jack**
- Should `sit-up` lead with *sē ērigere*? Lewis & Short's citations show a person raising himself up, not "sitting up" in so many words; the passage that comes nearest is Horace's diners. You may prefer another phrase, for example one with *in cubitum*, which I did not find attested in Lewis & Short.

### fīniō
**Applied**
- natural: the English of the Liv. 21.4.6 example now matches the pleasure record: "the measure of his food and drink was set by natural need, not by pleasure".
- how-soon: the English of the Caes. BG 6.18 example is now "they (the Gauls) measure every span of time…". The record format gives an example no comment field, so I moved the explanation into a bracketed subject instead of a comment.

### inclūdō
**Applied**
- prison: added *in carcerem inclūdere* as an alternative, glossed "put in prison, lock up". Evidence: Liv. 38.59 *aliquem in carcerem*, Liv. 38.60.6 *aliquem carcere*, and Cic. Att. 2.1.8 *cōnsule in carcere inclūsō*, all (Lewis & Short). Added the Cicero passage as an example and a Lewis & Short link for includo. The table's sense I.A now lists `prison`.
- coop-up: added Cic. Div. 2.73 *avis inclūsa in caveā* (Lewis & Short) beside Traupman 297.
- sauna: the source "Seneca, Ep. 51.6" is now "Sen. Ep. 51.6".

**For Jack**
- prison is a noun record, and this verb phrase now stands among its terms (the record already lists "put in prison, lock up" among its other English names). Keep it there, or move it to the examples?
- Not a group J change: the prison record's sources already list the custodiarius link twice. I left that alone.

### libet
**Applied**
- want: removed the duplicate line "Traupman 98: quia mihi libitum est". I checked the Traupman text: page 98 has both *libuit* and *quia mihi libitum est*, and page 314 has *quia mihi libitum est*, so both page numbers are right and the example citing 314 stands.
- have-it-your-way: the grammar line of *Ut libet.* is now "ut + libet (impersonal): “as it pleases (you)”".

**Declined**
- The note that *libēns* and *libenter* are sub-entries of libet needs no change: with-pleasure already links Lewis & Short s.v. libet.

### obsecrō
**Applied**
- appeal-plea: added *obsecrō, obsecrāre, obsecrāvī, obsecrātum* as an alternative, glossed "beg, implore (someone to do or not to do something)", with *ut/nē* + subjunctive. Evidence: Cic. Verr. 2.2.42 *cum eum ōrāret atque obsecrāret* and Ter. Heaut. 5.5.5 *pater, obsecrō, ut mihi ignōscās*, both (Lewis & Short). Added the Terence line as an example and a Lewis & Short link. The table's sense I now lists `appeal-plea`. This also gives the verb a full dictionary form somewhere in the lexicon, which note 1 said was missing.

**Declined**
- Notes 2–4 (please, good-heavens, help-cry): each says there is nothing to correct, and I confirmed that.

### praeferō
**Declined**
- spoils: no change. The record's own word is *spolium*, so the plain "(Lewis & Short)" mark on Caes. BC 2.39 is right; the "s.v." form is only for a quotation taken from another word's article.

**For Jack**
- basketball: Traupman 43's *Corbifolle intus lūdere praeferō* uses *praeferō* + infinitive. Lewis & Short has that construction only in Hor. Ep. 2.2.184 and Columella. Do you want a note that this is a modern idiom, with *mālō* as the classical way to say it? It is Traupman's own sentence, so I did not change it.

### rēgnō
**Applied**
- rule-govern: the gloss of *rēgnō* is now "reign, be king; be one’s own master", which covers the Publilius line (Lewis & Short I.B).

**For Jack**
- No record has Lewis & Short's frequent bad sense, "lord it, domineer". No entry was proposed, because it is mostly said of political tyranny.

### suādeō
**Applied**
- put-a-finger-to-ones-lips: added a comment that Ovid has the poetic plural *silentia* and that the singular is our adjustment for everyday speech. Added a Lewis & Short link for suadeo.

### vinciō
Nothing to do: no proposals and no notes.

### builder
- None of group J's notes were page-pickup notes.

### Group K

## Group K: what was done with the proposals and editor's notes

Build `scripts/build.py --out /tmp/site-K` passes; `consonantal_j.py --check` passes; `check_quantities.py` reports 0 unexplained.

### admoveō
**Applied**
- new record `eavesdrop` (verb, sermo): *subauscultō* recommended (Cic. Att. 10.18.1, Top. 75), *aurem admovēre* alternative (Ter. Phorm. 5.6.28; Cic. de Or. 2.153 *admovēre aurēs et subauscultandō excipere vōcēs*), *auscultō* alternative in L&S's sense II.B "overhear" (Plaut. Merc. 2.4.9); examples Plaut. Mil. 4.2.3 and Ter. Phorm. 5.6.28 (all Lewis & Short). The verb leads because *subauscultāre* is the plain word for eavesdropping; *aurem admovēre* is the proposal's phrase.
- `bring-near`: evidence line for the everyday sense, Cic. de Or. 2.190 *admōtō ignī ignem concipere* (Lewis & Short s.v. *ignis*); "hold (something) to" added to `also` ("put one's ear to" went into `eavesdrop`); related `eavesdrop`.
- senses/admoveo: sense 3 → `eavesdrop`.
- verify3: both items checked and left as they are. In Ter. Phorm. 5.6.28, L&S's own bracketed English "(my breath)" is left out, as the rules require. In Cic. Agr. 1.4, L&S prints the abbreviation "Rom.", which the example writes out in full as *Rōmānī*. Neither changes a Latin word.

**Declined** —  
**For Jack** —

### arguō
**Applied**
- `charge-accusation`: the *arguō* term gains Cic. Verr. 2.5.18 *tē hōc crīmine nōn arguō* and Cic. Rosc. Am. 37 *occīdisse patrem Sex. Roscius arguitur* (Lewis & Short). *Roscius* stays unmarked, as L&S prints it.

**Declined** — · **For Jack** —

### clāmō
**Applied**
- `cackle`: the *clāmat* term gets its evidence, Cic. Rosc. Am. 57 *ānserēs, quī tantummodo clāmant, nocēre nōn possunt* (Lewis & Short).
- `hoot`, `quack`: the comment now says that L&S cites *clāmāre* of geese and of the cicada, but not of owls or ducks, so here it is the general verb for a cry.
- `meow`: the *fēlēs clāmat* comment "Attested ancient vocabulary." is replaced with the same honest statement (L&S has nothing on cats).
- verify3 item (Cic. Verr. 2.2.104): only L&S's bracketed "(tabulae)" is left out. It is word for word apart from that, so no change.

**Declined** — · **For Jack** — the term *clāmat* (a bare 3rd singular, not a dictionary form) heads `cackle`, `hoot`, and `quack`. That was left alone because it is the records' existing design.

### cōnfiteor
**Applied**
- `recognize-acknowledge`: the *cōnfiteor* gloss becomes "admit, grant (that)", and its evidence becomes L&S I.(b): Ter. And. 3.5.1 *hoc cōnfiteor jūre mī obtigisse* and Cic. Fam. 5.2.2 *mē abs tē cupīsse laudārī apertē atque ingenuē cōnfitēbar*.
- `confession-admission`: Cic. N.D. 2.11 *peccātum suum* (Lewis & Short) added before Mart. 4.49.10.
- `person-grammar`: Quint. 1.6.15 English "would admit" → "would show" (L&S II.(b) "reveal, show").
- senses/confiteor: sense 1 now lists only `confession-admission`, because the `recognize-acknowledge` term now answers sense 2.

**Declined** — · **For Jack** —

### dēsignō
**Applied**
- new record `elect-designate` ("elect", sense "after a title: chosen but not yet in office", adjective, res-publica): *dēsignātus, -a, -um* (Cic. Fam. 11.6 *cōnsul dēsignātus*; Cic. Agr. 2.11 *tribūnus plēbis*; example Sall. C. 26), all Lewis & Short s.v. *dēsignō*. The comment uses *praeses dēsignātus* only as an illustration ("so …").
- senses/designo: sense 4 + `elect-designate`.

**Declined** — · **For Jack** — `president-country` still lists "president-elect" in `also` without a word of its own. It could point to `elect-designate` through `related`; it was left untouched.

### ēveniō
**Applied**
- `turn-out-well`: added *bene ēvenīre* (alternative) with Cic. Mur. 1 *ut ea rēs mihi magistrātuīque bene atque fēlīciter ēvenīret* and Liv. 31.5 (Lewis & Short); added the example Plaut. Men. 5.9.89 *quoniam haec ēvēnērunt nostrā ex sententiā* (Lewis & Short); added the L&S *evenio* link.
- new record `come-true` (verb, verba): *ēveniō* (Cic. Div. 2.52 *quota enim quaeque rēs ēvenit praedicta ab istīs?* (Lewis & Short); Plaut. Mil. 381); example Plaut. Mil. 381–382, copied from `dream`.
- senses/evenio: sense 4 → `turn-out-well`, sense 5 → `come-true`.

**Declined** — · **For Jack** —

### firmō
**Applied**
- `secure`: the term is now *firmō, firmāre, firmāvī, firmātum* (as in `strengthen`), with evidence Caes. BG 6.29.3 *locum magnīs mūnītiōnibus* (*firmat*) and Tac. Ann. 4.73 *aestuāria aggeribus et pontibus* (*firmāre*) (Lewis & Short).

**Declined** — · **For Jack** —

### ineō
**Applied**
- `plan`: added *cōnsilium inīre* (alternative, after *cōnsilium capere*) with Caes. BG 7.43 *cōnsilia inībat, quemadmodum ā Gergoviā discēderet* and Cic. Deiot. 4 *cōnsilium facinoris contrā vītam alicujus* (Lewis & Short s.v. *ineō*), plus Traupman 360; L&S *ineo* link added.
- `estimate`: the *ratiōnem inīre* comment no longer says that Traupman's "take steps" sense is "not found in Lewis & Short". It now cites L&S s.v. *ineō* "to calculate, consider, find out, devise, contrive" with Cic. Fam. 13.28.2. The Caes. BG 7.71.4 citation was checked: it is in L&S s.v. *ratiō*, and is now marked so.
- senses/ineo: sense 4 → `plan`.

**Declined** — · **For Jack** —

### linquō
**Applied**
- `abandon`: the *linquō* term gets the register *vōx plērumque poētica: Plaut., Lucr., Verg., Hor., Ov.*, a comment (L&S cites Cicero for it only three times: Planc. 26, de Or. 3.38, 3.180; in prose, *relinquere*), and the Hor. Ars 285 evidence quoted (*nīl intentātum nostrī līquēre poētae*).
- `faint`: *animō linquī* gains Suet. Caes. 45 (Lewis & Short) and Ov. H. 2.130 *linquor et ancillīs excipienda cadō* (Lewis & Short), beside M-O.

**Declined** — · **For Jack** — the register label rests on the run of L&S's citations, not on an explicit L&S label.

### oppōnō
**Applied**
- new record `object-raise-objection` ("object", sense "raise an objection, say something against", verb): *oppōnō* with Cic. Phil. 2.8 *quid habēs quod mihi oppōnās?* and Cic. Q. Fr. 2.8.1 *opposuistī semel Cicerōnis nostrī valētūdinem: conticuī*, plus examples Phil. 2.8 *quid oppōnās, sī negem* and the Q. Fr. line (Lewis & Short).
- `oppose`: the *oppōnō* term gets a grammar line ("with the accusative and the dative"); the bare Caes. BC 3.30 evidence is quoted (*sē venientibus in itinere*); related `object-raise-objection`.
- senses/oppono: sense 5 + `object-raise-objection`.

**Declined** —  
**For Jack** — the Q. Fr. letter is cited as L&S numbers it ("2, 8 (10), 1" → 2.8.1). The house cites Cicero's letters by Purser's sections, which may be 2.10.1, and that could not be checked here.

### praemittō
**Applied** — none needed: the table already cites Tac. Ann. 12.6 for L&S's misprint "Am. 12, 6".  
**Declined** — · **For Jack** —

### removeō
**Applied**
- `turn-down-the-heat`: added *ab igne removēre* (alternative) with Col. 12.48.3 *statim ab igne removētō*, the record's own example, which was read in the text; the *ignem subdūcere* comment now points to it; L&S *removeo* link added. Note that L&S's *removeō* article has no *ab igne* passage. The evidence is Columella, as the record already quoted him.
- `remove`: the bare "Cic. Rep. 2.27" now quotes *sūmptum remōvit*; added the example Plaut. Mil. 3.1.163 *tolle hanc patinam, removē pernam* (Lewis & Short).
- senses/removeo: sense 1 + `turn-down-the-heat`. A macron error in the table's own example was fixed: *remove pernam* → *removē pernam*, since the imperative's ē is long.

**Declined** — · **For Jack** —

### sufficiō
**Applied**
- `enough`: added *sufficiō, sufficere, suffēcī, suffectum* (alternative; "be enough, suffice, be adequate") with Quint. 9.2.56 *haec exemplī grātiā sufficient* and Caes. BG 7.20 *nec jam vīrēs sufficere cuiquam* (Lewis & Short); added the example Quint. 2.9.3, copied from `neither`; L&S link added.
- `replace-succeed`: the *sufficiō* term gains Liv. 2.8.4 *suffectus in Lucrētiī locum M. Horātius Pulvillus* and Tac. Ann. 4.16 *fīlius patrī suffectus* (Lewis & Short); its grammar adds "or the dative"; its comment says that "take the place of" is the passive (*in locum alicujus sufficī*).
- senses/sufficio: sense 1 → `enough`.

**Declined** — · **For Jack** —

### vindicō
**Applied**
- `punish`: added *vindicō* (alternative; punish a wrong, of the offence rather than the person, *in aliquem* + impersonal passive) with Cic. Rosc. Am. 12 and Caes. BG 3.16 (Lewis & Short); added the example Cic. Verr. 2.3.4 *omnia quae vindicāris in alterō, sibi ipsī vehementer fugienda sunt* (Lewis & Short), with *vindicāris* left short by the house rule for an ambiguous form; L&S link added. This went beyond the note, which made no proposal but suggested the addition.
- senses/vindico: sense 3 → `punish`.

**Declined** — · **For Jack** —

### Builder
- oppōnō: the records `eclipse` and `theory` (Cic. Rep. 1.25 *lūnae oppositū*) have the noun *oppositus, -ūs*, not the verb. The page for *oppōnō* should not pick them up.

### Group L

## Group L: acting on the sense tables

Build: `python3 scripts/build.py --out /tmp/site-L` passed (17,866 files). `consonantal_j.py --check` and `check_quantities.py` passed, with nothing unexplained. Every record I touched was already a draft, so no review status changed.

### adveniō
**applied**: none.
**declined**: none.
**for Jack**
- Abbreviation of the *Heauton timorumenos*. The records use both forms: `Ter. Heaut.` in about 120 files, `Ter. Haut.` in 56 (91 citations, e.g. confidence, how, and the adveniō table itself). The majority is *Heaut.*. Making them all one form means a repo-wide replace across files other agents are editing now, so it is not done here. Which form should stand?

### armō
No notes and no proposals.

### coeō
**applied**
- cooperation: new term `societātem coīre (cum aliquō)`, alternative, classical. Evidence: Cic. Phil. 2.24 (the full sentence) and Cic. Rosc. Am. 20 *ad eam rem societās coitur*. The Phil. 2.24 sentence was also added as an example, and an L&S link for coeo. Table II.B.2–3 now has `concepts: [cooperation]`.
- cooperation: the societās evidence line quoted L&S's summary formula as if it were Cicero's words. It now quotes Cicero's sentence, marked "(Lewis & Short s.v. coeō)".
- unite: the term *in ūnum (cōgere, coīre, cōnsentīre)* gained evidence for *coīre*: Liv. 6.3.6 *neque sē conglobandī coeundīque in ūnum datur spatium* (L&S s.v. coeō).
**declined**: none.
**for Jack**
- split-the-bill: the record quotes Ter. Eun. 539–540 with *coiimus*; L&S (Eun. 3.4.1) prints *coimus*. The edition could not be read here. The line should follow the edition the record cites.

### cōnsīdō
**applied**
- immigrant: new term `cōnsīdō, cōnsīdere, cōnsēdī, cōnsessum`, alternative, gloss "settle (in a place), make one's home there". Evidence: Caes. BG 2.4 and Cic. Att. 5.14.1. The Caesar line was also added as an example, and an L&S link. Table I.B.3/II.B.1 now has `concepts: [immigrant]`.
**declined / for Jack**: none.

### dēspiciō
**applied**
- New entry `look-down` ("look down", sense "from a height", verb, domain verba). Recommended: dēspiciō, labelled mostly poetic in this sense. Evidence: Ov. M. 11.504, Hor. C. 3.7.30, and Caes. BG 7.36.2. The comment gives the constructions and says that with a bare accusative the verb usually means "despise", and that Lachmann, Ribbeck, and Munro read *dispicere* there. Alternative: dēspectō, poetic (Ov. M. 4.624, Verg. A. 7.740). Examples: Cic. Rep. 3.14 (from L&S) and Mart. 13.98.1–2, copied from cliff. Related: look-up-at, look, despise, and cliff. look-up-at now lists look-down among its related records. Table I.A now has `concepts: [look-down]`.
- despise: the dēspiciō term gained classical evidence: Cic. Rosc. Am. 46 (quoted) and Caes. BG 1.13.5. Traupman is kept.
- contempt: dēspiciēns (+ gen.) gained Cic. de Or. 2.89 *dēspiciēns suī* as evidence, and a comment that the genitive construction is rare.
**declined / for Jack**: none. Note that the Cicero example in look-down is one of the passages with the accusative that Lachmann would read as *dispicere*; the comment says so.

### ēvertō
**applied**
- New entry `overturn` ("overturn", sense "tip over", verb, domain verba). The also list has "tip over", "knock over", "upset (a boat, a cart, a pot)", "capsize", and "turn over". Recommended: ēvertō, with evidence Cic. de Or. 1.174 *nāviculam*, Cic. Par. 20, and Curt. 4.15 *currum*. Alternatives:
  - subvertō: Suet. Ner. 47 and Hor. Ep. 1.10.43; "not in Cic. or Caes." (L&S).
  - pervertō: Plaut. Cas. 4.1.16 *aulās pervortunt* and Cic. Div. 1.49.

  Examples: Hor. Ep. 1.10.43 (from L&S) and one composed sentence, *Cavē nē pōculum ēvertās!* Related: flip-over, knock-down, destroy, and outrigger. Table I.B.1 now has `concepts: [overturn]`.
- state-country: the English of Cic. Amic. 23 now matches destroy ("so firm … from the ground up"), which is closer to *firma* and *funditus*.
**for Jack**
- destroy: the evidence line "Cic. Off. 1, 24 (Lewis & Short)" uses L&S's chapter number. The section (82–84?), where *urbēs ēvertere* stands beside *dīripere*, needs the text, which I could not read here.
- flip-over (not one of my notes, seen in passing): it sits in domain `corpus` and has an unsourced term *sē invertere*. Worth a look.

### flectō
**applied**
- bend-verb: the flectō term now gives the full principal parts, `flectō, flectere, flexī, flexum`, as influence has them. It gained classical evidence: Cic. Div. 1.120 (quoted) and Ov. M. 4.340 *flexum genū*. Traupman 202 is kept.
- turn-left: new term `sinistrōrsus sē flectere`, alternative. Evidence: Caes. BG 6.25 *hinc sē flectit sinistrōrsus* (L&S s.v. sinistrorsus) and Ov. Tr. 1.10.17 *cursūs in laevum*. The comment says that Caesar says it of the line of a forest, and that bare *flectere* is used of people turning (Liv. 28.16.3). An L&S link for flecto was added. Table II.A now has `concepts: [turn-left]`.
- turn-left and turn-right: both gained the example Hor. S. 2.3.50 *ille sinistrōrsum, hic dextrōrsum abit* (L&S s.v. sinistrorsus).
**declined**
- The term *ad dextram flectere* (and *ad sinistram flectere*) as proposed: L&S has no instance of either phrase. On the right side only the Horace example went in.
**for Jack**
- Should *dextrōrsum sē flectere* stand in turn-right by analogy with Caesar's *sinistrōrsus sē flectit*? I found no instance of it.

### ingredior
**applied**
- career: new term `viam vīvendī ingredī`, alternative, gloss "embark on a career, choose one's walk of life". Evidence: Cic. Off. 1.118 (quoted) and Off. 3.6 *vītam* (both L&S s.v. ingredior). The comment says that Latin uses a verb here. An L&S link was added. Table I.B now also lists career.
- walk-verb: new term `ingredior, ingredī, ingressus sum`, alternative, gloss "walk, step along (as against standing or running); walk in a given way". Evidence: Cic. Att. 2.23.3 and Tusc. 1.75 *tardius*. An L&S link was added. Table II.A now also lists walk-verb.
- New entry `follow-in-someones-footsteps` ("follow in someone's footsteps", a phrase, domain sermo). Recommended: *vestīgiīs alicujus ingredī* (Cic. Rep. 6.26). Alternative: *vestīgia alicujus ingredī* (Liv. 37.53.11). One composed example. Related: imitate, trail-tracks, and follow. Table II.B.1–2 now has `concepts: [follow-in-someones-footsteps]`.
**for Jack**
- in-over-your-head: L&S I.A.2 cites Quint. 12 prooem. 4 *hoc mare (ingredī)* as a possible ancient parallel to *Magnum mare ingrederis*. I could not read the passage, so the comment is unchanged.

### locō
**applied**
- have-something-done: new term `locō, locāre, locāvī, locātum`, alternative, gloss "have (something) made or done by contract, for a fee", grammar "with an accusative and a gerundive". Evidence: Cic. Phil. 9.16 *statuam faciendam* and Cic. Verr. 2.1.154 *majōre pecūniā columnās dealbandās*. The comment notes that the worker *condūcit*. An L&S link was added. L&S had no short, clean example sentence, so none was added. Table I.B.2.b now has `concepts: [have-something-done]`.
**declined**
- consist-in: *locātum esse in* as a term. The editor's note itself says the example is fine as it is. Left alone.
- The Cato Agr. 4 line in community and employer: both translations are right. No action.

### ōrnō
**applied / declined**: none. The notes on decorate, massage, and occupy-busy all say the records are fine. (The note on the page picking up other words is under builder.)

### praetereō
**applied**
- aware: new term `nōn mē praeterit`, alternative, gloss "I am well aware (that), it does not escape me". Evidence: Cic. Caecin. 101 and Fam. 1.8.2 (quoted). Plin. Ep. 6.29.4 was added as an example, copied word for word from practice. An L&S link was added. Table II.B.2 now has `concepts: [aware]`.
- skip-leave-out: new term `praetereō, praeterīre, praeteriī, praeteritum`, alternative. Evidence: Cic. Verr. 2.3.106 and Att. 6.3.5. Example: Att. 6.3.5 *et quod paene praeteriī, Brūtī tuī causā fēcī omnia*. An L&S link was added. Table II.B.3.a/c now has `concepts: [skip-leave-out]`.
- past-place: the Aul. 474 citation is right, as the note says. No change.

### reor
**applied**
- think-believe: the bare evidence line "Cic. Tusc. 1.94 (Lewis & Short)" now quotes the passage: *nam, reor, nōn ūllīs, sī vīta longior darētur, posset esse jūcundior*.
**declined**: the note on the first footnote's wording needs no change.

### surgō
**applied**
- come-home: *Surge, amātor, ī domum.* is now cited Plaut. Asin. **921b**, in the evidence, the example, and the source line. This matches go and the verified loci collection (`loci-plautus.md`).
**for Jack**
- loins: Plaut. Epid. 733 reads *Lumbōs porgite atque exsurgite*. L&S (Ep. 5.2.68) quotes the line as *lumbos surgite atque extollite*, which is an edition difference. Should the record name its edition?
- steam: the record has three composed examples (*Vapor surgit.*, *Vapor exit.*, *Vapor ex aquā fervente surgit.*). That is one more than the drafting rule allows. L&S has *surgō* only of a flame, and in poetry of night and darkness, not of steam. Which, if any, should be cut?

### violō
**applied**
- Table II.C example: *indūtiās per scelus* (Caes. BC 2.15) was a fragment without the verb, and L&S spells it *inducias*. It is replaced by another citation from the same division: Auct. Her. 4.35 *injūriae sunt, quae aut pulsātiōne corpus aut convīciō aurēs aut aliquā turpitūdine vītam cujuspiam violant* (L&S), with new English. verify3 now reports 0.
- violate: law, treaty, and truce added to related, the records whose examples carry *lēgem*, *foedus*, and *indūtiās violāre*.
**for Jack**
- violate: the gloss is L&S's Victorian string ("treat with violence, injure, dishonour, outrage, violate"). The proposed shorter gloss is "violate, do violence to; break (a law, a treaty)". That is wording, so it is left for you.

### builder
- ōrnō: the page for *ōrnō* should not pick up examples of cornū, cornīx, cornus, fornix, fornāx, ornus, Cornificius, ornithōn, exōrnō, subōrnō, adōrnō, ōrnātus (noun), ōrnāmentum, ōrnātrīx, or ōrnātrīna. Only the examples in decorate, available, possibility, massage, occupy-busy, off, reform, pastry-case, christmas-tree, inheritance, kitchen-foil, vine-leaf, and adjective are of *ōrnō* or its participle.

### Group M

## Group M: sense-table follow-ups applied

verify3.py reported no examples that were not word for word for any of the fourteen words, so no table examples needed re-quoting.

### aequō
**Applied**
- equal: aequō, aequāre, aequāvī, aequātum added as alternative (be equal to, match, come up to; + acc., less often + dat.), with Plin. NH 35.126 and Liv. 1.53 as evidence. Pliny's line (eam pictūram imitātī sunt multī, aequāvit nēmō) added as an example, "match (be as good as)" added to `also`, and the L&S aequo link added.
- flatten: the term now has its full principal parts (aequāvī, aequātum). It now has evidence: Verg. G. 1.178, unmarked as in paint-roller, and Cic. Verr. 2.4.48 aequāta agrī plānitiēs (Lewis & Short). Its comment "A modern sand-play application" now says the verb is classical for levelling ground and is used here of sand. The composed phrase is corrected to "Aequā harēnam."
- senses/aequo: equal added to sense II.

**Declined**
- New entry "match": I added the verb to equal instead. That record already lists "be equal to" and "a match for", and the headword "match" belongs to the record for lighting fires.

**For Jack**
- Should "match" (be as good as) have its own verb entry? For now, aequō is an alternative under equal, and that entry is found by "match (be as good as)".

### assequor
**Applied**
- catch-up-with: assequor (adsequor), assequī, assecūtus sum added as alternative (catch up with, by hurrying after someone), with Cic. Att. 3.5 and Tac. A. 2.75 as evidence. The comment gives Lewis & Short's distinction from cōnsequor. Sen. Ep. 83.4 is added as an example, copied from hardly.
- catch-the-bus: the dictionary form now has "(adsequor)", to match achieve and the table.
- senses/assequor: catch-up-with added to I.B.

**Declined**
- Nothing.

**For Jack**
- Nothing.

### collocō
**Applied**
- put: collocō added as alternative (place, set where it is to stay; in + abl.). The evidence is Plaut. As. 657, read in Leo's text, and Cic. Brut. 261 (Lewis & Short). The comment mentions in cubīlī (Cic. Tusc. 2.39). Plautus's line hīc pōne, hīc istam collocā crumīnam in collō plānē is added as an example, with the L&S colloco link.
- senses/colloco: put added to I.A. The English of the I.A example was wrong: it is the speaker's own neck (Argyrippus, As. 657), so "hang that purse right round your neck" became "set that purse right on my neck".

**Declined**
- investment, conlocātās in Cic. Imp. Pomp. 18: the spelling is the edition's. The Perseus text (Clark) reads conlocatas, and the quotation is unmarked as read in a text, so it stands.

**For Jack**
- A "put to bed (a child)" entry: no record covers it. Tuck-in has operiō, and go-to-bed covers only the person going. The evidence is Ter. Eun. 593 (L&S 3.5.45) "deinde eam in lectum illae conlocant", with Donatus calling the verb the proper word, and Cic. Tusc. 2.39 aliquem in cubīlī (collocāre). Do you want the entry, with in lectō collocāre?

### cōnspiciō
**Applied**
- attention: cōnspicī (velle) added as alternative (be noticed, attract attention). The evidence is Cic. Pis. 60 (captāre plausūs, vehī per urbem, cōnspicī velle) and Liv. 1.47.5, both (Lewis & Short). The Pis. 60 sentence ("delights almost of children") is added as an example, with the L&S conspicio link.
- see: the cōnspiciō term's evidence "Ter., Cic., Caes. (Lewis & Short)" was not borne out by the article, so I replaced it with Caes. BG 4.12 (Lewis & Short) and Plaut. Curc. 274, the latter as good-heavens quotes it.
- senses/conspicio: attention added to the passive sense (I.A.b, I.B.b).

**Declined**
- The augural noun cōnspiciō, -ōnis f. (Varro only): it is not in the lexicon and is too rare to add.

**For Jack**
- Nothing.

### dēstinō
**Applied**
- mean-intend: added Caes. BC 1.33 (īnfectīs iīs, quae agere dēstināverat) and Liv. 43.7 (Lewis & Short) beside Traupman 333.
- decide: dēstinātum mihi est now has a classical citation beside Traupman 155: Liv. 6.6.7 sibique dēstinātum in animō esse Camillō submittere imperium, read in the Perseus text. Lewis & Short gives only the reference.
- senses/destino: sense 1 now has an example. Caes. BG 3.14.6, fūnēs quī antemnās ad mālōs dēstinābant, was checked in the Perseus text (Rice Holmes), section 6 confirmed.
- Liv. 9.16.19 for the Papirius example is confirmed in the Perseus Livy as book 9, chapter 16, section 19. No change was needed.

**Declined**
- Nothing.

**For Jack**
- Nothing.

### excēdō
**Applied**
- go-away: excēdō added as alternative (go out, leave, withdraw; ex + abl. or abl. alone). The evidence is Cic. Cat. 2.1 and Caes. BG 6.8.8 (Lewis & Short). The example is abiit, excessit, ēvāsit, ērūpit, and the L&S excedo link is added.
- die: ē vītā excēdere added as alternative (depart this life, pass away). The evidence is Cic. Rep. 2.27, checked in the Perseus text (Lewis & Short's "2, 14 fin." is section 27), plus Cic. Fin. 3.60 and Tusc. 1.29 (Lewis & Short). The comment says that excēdere alone in this sense is post-Augustan.
- when-youre-big: ex puerīs excēdere added as alternative (leave childhood behind), with Cic. Arch. 4 checked in the Perseus text. That line is added as an example, and the comment gives cum ex puerīs excesseris.
- senses/excedo: go-away, die, and when-youre-big added to I.A.1, I.A.2.b, and I.B.2.a.

**Declined**
- The battle/last-final note on Liv. 21.4.8 needs no action: the note itself finds it correct.

**For Jack**
- Nothing.

### fluō
**Applied**
- bald: capillī fluunt added as alternative (the hair is falling out). The evidence is Cels. 6.1 and Plin. NH 27.17 (Lewis & Short), with the L&S fluo link.
- flow: Caes. BG 1.6.2 (Rhodanus fluit, Lewis & Short) added as the first evidence line, before the bare Varr. LL 5.27.
- senses/fluo: bald added to I.B.b.

**Declined**
- The composed Nāsus (tibi) fluit and Sanguis fluit under cold-illness, nose, blood, and injure: they are marked composed and are fair uses, so nothing changes.

**For Jack**
- Nothing.

### īnsequor
**Applied**
- chase: īnsequor added as alternative (pursue, press hard on an enemy or someone fleeing). The evidence is Liv. 26.6.7 and Cic. Phil. 2.21 (Lewis & Short). The proverb Leporēs duo quī īnsequitur, is neutrum capit (Ps.-Publil. L 3) is copied from neither as an example, with the L&S insequor link.
- follow: the īnsequor gloss "follow hard after; chase" became "follow, come next; pursue". The quotation of Verg. A. 5.321 (Lewis & Short) is now in the evidence, and a comment points to chase.
- senses/insequor: chase added to I.B.

**Declined**
- The participle spelling īnsequūtus: the note itself says no change is needed.

**For Jack**
- Nothing.

### mandō (mandere)
No proposals or notes.

### pāscō
**Applied**
- quite-fairly: the English of Cato's answer (Cic. Off. 2.89) was "good grazing", which can be read as good pasture land. It now reads "feeding stock well" / "feeding stock fairly well".

**Declined**
- glade, Verg. G. 3.143 saltibus in vacuīs pāscunt, translated "they graze them": I read the passage in the Perseus text and kept the transitive reading. The subjects of the paragraph, lines 125–137 (secant, ministrant, tenuant, quatiunt, faciunt), are the herdsmen, and illās (line 140) is the mares. Lewis & Short files the line under intransitive "graze", but the context supports the record's reading.

**For Jack**
- Nothing.

### prōdō
No proposals or notes.

### reprehendō
**Applied**
- criticism: reprehendō added as alternative (criticize, find fault with), with Caes. BC 1.14 and Cic. Planc. 86 (Lewis & Short). Cic. Att. 10.3a.1 (… nec reprehendō, quippe cum ipse istam reprehēnsiōnem nōn fūgerim) is added as an example, with the L&S reprehendo link.
- blame: the reprehendō term's bare evidence "Lewis & Short" is replaced by Cic. Att. 10.3a.1 nec reprehendō and Caes. BC 1.14, both (Lewis & Short).
- senses/reprehendo: criticism added to II.B.

**Declined**
- Nothing.

**For Jack**
- blame: culpō leads, yet its own comment says Lewis & Short calls it rare, mostly post-Augustan and not Ciceronian, and that Cicero says reprehendere. Should reprehendō be recommended beside culpō, or lead?

### terreō
No proposals or notes.

### vīsō
No proposals or notes.

### Builder
- None. None of this group's notes were about pages picking up examples of another word.

### Checks
- `build.py --out /tmp/site-M`: the build passes. A first run failed on another group's file (senses/sterno.json, unknown concept spread-cover), and the run a minute later passed.
- `consonantal_j.py --check`: passes.
- `check_quantities.py`: 0 unexplained.


# The third pass: 101 more verbs

The next 101 verbs by frequency. In all: 184 changes applied, 49 proposals or notes declined, 46 points left for Jack, and 8 notes for the builder.

## For Jack

- **dēpellō**: whether ablactō (late, but the Bible's word for weaning a child) should lead rather than dēpellō (classical, of animals). Suet. Tib. 44, the one classical use of a child, was not quoted (its context is obscene).
- **īnspiciō**: examine-patient: whether aegrum īnspicere should stay labelled classical or become modern (M-O's construction on Plautus's morbum īnspicere).
- **īnspiciō**: check-the-time: hōrās īnspicere is labelled classical on Traupman 89, 395 alone; Lewis & Short has no such phrase under hōra or īnspiciō. Probably modern; not changed without a source either way.
- **meditor**: policy: the example "haec ego ad tē … ut jam dē tuā quoque ratiōne meditēre" is cited as Cic. Fam. 1.8.3; Lewis & Short cites the same words as Fam. 1, 8, 4. The Latin Library text has no section numbers, and Purser's could not be read here; left as it is.
- **repōnō**: the store record was drafted by Jack (review "by": "Jack"); his condō line was only completed (principal parts, evidence), not otherwise changed.
- **admīror**: Should the headword "be surprised at nothing" change? L&S reads *nīl admīrārī* as not being carried away by anything into wonder or desire, and the headword catches only the wonder. The gloss and search names now say so.
- **concīdō**: I couldn't read Cato's or Columella's text here. Both terms rest on L&S's citations, and in each L&S gives only the adverb, with the verb understood.
- **dēprecor**: The headword "beg off" means "excuse oneself" in current English, which *dēprecor* never means. Should it become "plead to be spared"? I left the headword and id alone.
- **exhauriō**: Should *exhauriō* lead "empty"? L&S calls *exināniō* "rare but class.", while *exhaurīre* is the usual word for emptying out water.
- **vigilō**: keep-watch's `also` names ("keep an eye on", "keep an eye on that guy", "keep one's eyes on") want a transitive verb, but its recommended *vigilō* is intransitive. Should they move to a record led by *adservō*, or should *adservō* lead here?
- **advertō**: pay-attention: the existing term *Animadverte* carries as its second evidence line the Plautine *animum advortite*, which now belongs rather to the new term; moving it is a matter of taste, left as it is.
- **captō**: sponger: the drafter suggests Mart. 2.18.1 *Captō tuam, pudet heu, sed captō, Maxime, cēnam* as a classical source for *cēnam captāre*; it was quoted from memory, is not in Lewis & Short s.v. *captō*, and is not in the Martial loci file, so it was not added. If the line checks out in an edition, it would be a better example than Traupman’s phrase.
- **intermittō**: "not a day goes by without": if Ter. Ad. 293 (Lewis & Short 3.1.6) reads in the Oxford text with a negative and *quīn* (as the drafter believes), it would make a good entry or example, with Cato Agr. 38.2 *ignem cavētō nē intermittās quīn semper siet* (in the Cato loci) beside it.
- **mergō**: dive-underwater: the drafter thinks *sē mergere* should lead, since *ūrīnor* is rare (Varro, a fragment of Cicero, the elder Pliny) while *sē mergere* is Cicero’s and Seneca’s. It was added as an alternative, as the brief requires; whether it should displace *ūrīnor* is yours to say.
- **mergō**: drown: Morgan–Owens gives *fluctibus haurīrī* (1652) and *suffōcārī* (Marco Polo) for "drown (v.i.)"; neither was entered, since the classical verbs serve.
- **pingō**: draw-picture: the drafter argues that *pingō* should lead, since *dēlīneō* has one passage in Lewis & Short (Plin. NH 35.89 *imāginem in pariete carbōne*, then Tertullian) and the lexicon’s own drawing examples already use *pingō*. Added as an alternative; whether it should lead is yours. (*dēlīneō*’s only evidence is Traupman 306; Plin. NH 35.89 could be added.)
- **redimō**: The records cite Cicero’s letters to Quintus both as "Q. fr." (107) and "Q. Fr." (49); only supplier was changed. A pass to make them one style is for you to order.
- **saeviō**: angry: *saeviō* might sit as well, or better, under lose-ones-temper (a child’s tantrum, "don’t rage so"); it went to angry as proposed.
- **dīripiō**: plunder: the Quintilian example shows "scramble for" (Lewis & Short II.B), not plundering, and no record covers "scramble for". Keep it with a note, or remove it?
- **signō**: Cato Agr. 155 has three different translations, in coal, leak, and stop-raining, and leak prints it as a full sentence with a capital. Unify them? It is a matter of taste.
- **signō**: sign is a noun record, but it lists the verbs *notō* and *signō* as alternatives. Should they get an entry of their own, "mark (put a mark on)"?
- **amplector**: Sense 1's example in the table, Cic. Rep. 6.14 *ille mē amplexus atque ōsculāns flēre prohibēbat*: Lewis & Short notes that Orelli reads *complexus* there. Keep it (the commoner reading, and a good line), or swap it for Plaut. Most. 1.4.9 *vīsne ego tē ac tūte mē amplectāre?* or Tac. H. 3.25 *exsanguem amplexus*? I left it as it is.
- **coërceō**: (none). The arceo table's note (not one of my words) still writes *coerceō* without the diaeresis.
- **custōdiō**: (none)
- **dispergō**: (none)
- **excīdō**: (none)
- **extendō**: roll-out: the recommended term is *in orbēs tenuēs extendere*, marked ours. Lewis & Short has *extendere* classically of flattening a material: Plin. NH 13.82 *chartam malleō* and NH 32.65 *cutem*. Should those stand as evidence, and is the phrase then a composed example rather than a coinage? I changed nothing.
- **foveō**: (none)
- **indō**: (none)
- **lūgeō**: (none)
- **obligō**: Apicius's *amylō obligāre*, "thicken (a sauce)", is a phrase in the starch record. Should starch gain it as a term, labelled Apicius, if the cookbook wants a verb for thickening? I did not add it.
- **prōdeō**: (none)
- **remaneō**: (none)
- **sileō**: (none)
- **testor**: (none)
- **excidō (excido-cado)**: on-the-tip-of-my-tongue: the composed example *Excidit mihi verbum* could first be heard as "a word slipped out (of my mouth)", which is sense II.A. A clearer version would be *Verbum mihi dē memoriā excidit*: Lewis & Short has *excidere dē memoriā*, Liv. 29.19. This is a matter of taste in a composed sentence, so I did not change it.
- **extollō**: build-up: *extollō* is the recommended term, labelled classical. Lewis & Short gives the building sense (I.2) as ante- and post-classical only: one figurative line of Plautus and the Digest. *exstruō* is the classical verb and now has the classical evidence. Should *exstruō* lead, and should *extollō* be relabelled or dropped?
- **extollō**: lay-it-on-thick: should *in majus extollere* lead, ahead of the rare adjective *pūtidiusculus*? It is a phrase, as the headword is.
- **extollō**: The table's example Plaut. Most. 1.3.21 prints *vituperārier*. Lewis & Short has the misprint *virtuperarier*. I kept the correct form, against the brief's "exactly as Lewis & Short prints".
- **lūstrō**: look-over: *lūstrō* is recommended for a sense Lewis & Short calls poetic. Prose has only Cic. Off. 1.57, and that use is figurative. Keep it as the leader?
- **lūstrō**: go-shopping: Traupman's *Per tabernās lūstrāvī* uses *lūstrō* intransitively with *per*. Lewis & Short has the verb only as transitive (*Aegyptum lūstrāvit*); the classical shape would be *tabernās lūstrāvī*. The example is already sourced to Traupman 378. Keep it, recast it, or add a classical one beside it?
- **renovō**: rebuild: the recommended *ā fundāmentīs renovāre* is labelled classical but has no citation. Lewis & Short does not have *renovō* with *ā fundāmentīs*. Attested nearby: *villa ā fundāmentīs inchoāta* (Suet. Caes. 46), *ā fundāmentīs prōruere* (Liv. 26.13.16), and Vives's *ā fundāmentīs ērigere* (loci, Exerc. 12). Options:
- **renovō**: relabel it as ours, though a coinage beside the attested *restituō* conflicts with the rule on coinages;
- **renovō**: recommend *restituō* instead;
- **renovō**: give the phrase as an example with its parts' sources.
- **sistō**: stop-cease: now that stop-halt exists, should *sistō* come out of stop-cease, whose sense is "cease, leave off"? It stays there for now, corrected.

## For the builder

- **trādūcō**: none: no note for these fifteen words was a page-pickup note.
- **vigilō**: horreō: the page should not pick up *horrēscō referēns* (look) or the adjectives *horridus*, *horrendus*, and *horribilis* (grim, in-general, lair, monster, rude-impolite, terrible-bad, terrible-frightening). The comet record's *horrentēs crīne sanguineō* (Plin. NH 2.89) is this verb, sense 1.
- **Checks**: captō: the word page should not pick up examples of *captus* (from *capiō*), *captīvus*, or *captiō* (army, for-a-time, no-not-any, occupy-seize, wonderful, proud-of, magic-wand, lair, destructive, defeat, sex); the real *captō* examples are attention, aware, complain, look-up-at, shady, snare, that-way, whole-in-one-piece, whenever, fish-verb (and now catch-out, sponger).
- **Checks**: pingō: the word page should not pick up lines of *pinguis*, *impingō*, *compingō*, or *dēpingō* (creamy, greasy, abandon, feed, satay, prison, shackles, carefully-cautiously, and others).
- **subdūcō**: cōnsīderō: the page for *cōnsīderō* should not pick up the examples of *cōnsīdō* in winter-adjective (Cic. Rep. 1.18 *cōnsīderent*), dizziness, or free-unoccupied (*cōnsīdere*).
- **subigō**: None of my notes were page-pickup notes.
- **testor**: (none: no page-pickup notes for these words)
- **tingō**: No page-pickup notes in this group.

## What each group did

### Group A

## Group A: proposals and editor's notes acted on (2 December 2026)

Build (`--out /tmp/site-A`) passes. `consonantal_j.py --check` passes. `check_quantities.py` reports 0 unexplained. `verify3.py` listed one example not word for word (comprimō, Cic. Ac. 2.145, which had dropped Lewis & Short's "(digitōs)"); it is fixed and all 15 tables now pass. No record I changed was `reviewed`, so no review state was reset. Two new records: `wean` and `view-house`. Passages marked as read in a text were read in the Latin Library texts (CLTK mirror) on 2 December 2026.

### invītō
**Applied**
- attract: added invītō (alternative, classical; evidence Cic. Sen. 57, Ov. Met. 11.604, L&S II.B), example Ov. Met. 11.604, L&S link in sources; sense 4 of the table linked to attract.
- get-fetch: Cic. Att. 5.1.3 aligned to the checked text (loci collection, Latin Library/Purser) "tū invītā mulierēs, ego virōs accīverō" in the acciō evidence and the example (English "men"), L&S mark dropped since the text was read; L&S prints puerōs (s.v. acciō).
- invite: evidence Cic. Att. 5.1.3 given its quotation "tū invītā mulierēs".
**Declined**
- none
**For Jack**
- none


### sollicitō
**Applied**
- disturb: added sollicitō (alternative, classical; evidence Plaut. Ep. 5.2.15, Ov. Ars 1.484, Liv. 1.21.2, L&S II.A.2.g), example Plaut. Ep. 5.2.15; L&S link; table sense 2 linked.
- attract: added sollicitō (alternative, classical; evidence Plin. Ep. 3.19.1, Sen. Ep. 88.7, L&S II.B.2; comment: chiefly poetic and post-Augustan in this sense), example Plin. Ep. 3.19.1; L&S link; table sense 5 linked.
**Declined**
- none
**For Jack**
- none


### comprimō
**Applied**
- control-restrain: added comprimō (alternative, classical; evidence Cic. Pis. 59, Liv. 2.23.10, Plaut. Cas. 2.3.32 comprime tē, L&S II.B), example Liv. 26.10.10; L&S link; table senses 3 and 4 (II.B.1, II.B.2) linked.
- squeeze: term comprimō given evidence Cic. Ac. 2.145 and Phaedr. 4.2.14 (L&S I).
- table example Cic. Ac. 2.145 made word for word: L&S prints "(digitōs)"; English adjusted.
**Declined**
- none
**For Jack**
- none


### dēpellō
**Applied**
- wean (new entry, verb, domain sermo like baby and nappy): dēpellō recommended (classical; Varr. RR 2.2.17, Verg. E. 7.15, Verg. G. 3.187, read in the Latin Library texts; comment that it is the farmers' word, of a child only Suet. Tib. 44); ablactō alternative (late; Vulg. Gen. 21.8 crēvit igitur puer et ablactātus est, the Bible's word for a child); examples Varr. RR 2.2.17 and Verg. E. 3.82; related breast-female, baby, milk. Table sense 6 linked.
**Declined**
- none
**For Jack**
- whether ablactō (late, but the Bible's word for weaning a child) should lead rather than dēpellō (classical, of animals). Suet. Tib. 44, the one classical use of a child, was not quoted (its context is obscene).


### distinguō
**Applied**
- punctuation: added distinguō (alternative, classical; evidence Quint. 1.8.1, Quint. 11.2.27, L&S I.B.2.a), example Quint. 1.8.1; L&S link; table sense 2 linked.
- editor's note on distīnctiō: nothing to do (the noun is already quoted from Isidore under colon-punctuation; Diomedes is late and L&S gives only "distinctio est silentii nota, etc.").
**Declined**
- none
**For Jack**
- none


### exclūdō
**Applied**
- exclude: Ter. Eun. 49 (Exclūsit: revocat., as the record shall quotes it) added to the evidence of exclūdō for the literal "shut the door on (someone)".
**Declined**
- none
**For Jack**
- none


### exuō
**Applied**
- take-off: exuō given classical evidence beside Traupman: Plaut. Men. 1.3.16 (sī nōn saltās, exue igitur), Petr. 62 (ille exuit sē, as the record along quotes it), Lucr. 4.61 (serpēns exuit in spīnīs vestem).
**Declined**
- none
**For Jack**
- none


### gemō
**Applied**
- sigh: term gemō given its full form gemō, gemere, gemuī, gemitum (as in pigeon, after L&S), and evidence Cic. Att. 2.21.2 (the record's own example) beside Traupman.
- pigeon: Verg. E. 1.59 corrected to 1.58 (checked in the Latin Library text, whose line numbers put "nec gemere āëriā cessābit turtur ab ulmō" at 58, as turtle-dove has it); the evidence now quotes the whole line and drops the Lewis & Short mark, since it was read in the text.
**Declined**
- none
**For Jack**
- none


### īnspiciō
**Applied**
- view-house (new entry "view", sense "a house or flat one might buy or rent", verb, domain domus-structura): īnspiciō recommended (classical; Plaut. Most. 753 and Suet. Oth. 6, both read in the Latin Library texts, and Cic. Fam. 9.7.2 praedium suum, L&S I.B.1); examples Plaut. Most. 752–754 (… Nōn sunt vēnālēs) and Suet. Oth. 6 (quasi vēnālem domum īnspectūrus abscessit); the proposed domum vēnālem īnspicere is not a term but stands in the comment and the Suetonius example; related house, apartment, buy, rent-hire. Table sense 2 linked.
- examine-patient: comment added that only morbum īnspicere is attested (Plautus) and aegrum īnspicere is built on it (Morgan–Owens offers aegrōtum, aegrōtantem, or morbum īnspicere).
**Declined**
- none
**For Jack**
- examine-patient: whether aegrum īnspicere should stay labelled classical or become modern (M-O's construction on Plautus's morbum īnspicere).
- check-the-time: hōrās īnspicere is labelled classical on Traupman 89, 395 alone; Lewis & Short has no such phrase under hōra or īnspiciō. Probably modern; not changed without a source either way.


### meditor
**Applied**
- think-ponder: added meditor (alternative, classical; evidence Cic. Att. 9.17.1 and Cic. N.D. 3.1, L&S I.ζ), example Cic. Att. 9.17.1; L&S link; table sense 1 linked. Hor. S. 1.9.2, named in the proposal, is not quoted in the L&S article and was not used.
- practice: meditor given further evidence, Cic. Brut. 302 and Quint. 10.3.30 (L&S II).
**Declined**
- none
**For Jack**
- policy: the example "haec ego ad tē … ut jam dē tuā quoque ratiōne meditēre" is cited as Cic. Fam. 1.8.3; Lewis & Short cites the same words as Fam. 1, 8, 4. The Latin Library text has no section numbers, and Purser's could not be read here; left as it is.


### ostentō
**Applied**
- none
**Declined**
- none (both notes are remarks, not corrections: the archaic ostentārier is rightly left out of the table as a bare form, and nūllō pactō, Cic. Agr. 2.18, is quoted nowhere in the data)
**For Jack**
- none


### quiēscō
**Applied**
- sleep: added quiēscō (alternative, classical; evidence Cic. Verr. 2.4.32 and Plaut. Amph. 2.2.100, L&S I.B.2; comment: the gentler word, as in Bene quiēvistī?), example Cic. Verr. 2.4.32; L&S line; table sense 2 linked. Plin. Ep. 3.16, named in the proposal, is not in the L&S article and was not used.
- rest: the recommended quiēscō given evidence Cic. Rep. 6.11 and Plaut. Mil. 2.2.59 (L&S I.A).
- sport: Hor. Ars 379–381 "quiēscit" retranslated "he keeps out of it" for "he stays still" (L&S II.B, cease, desist).
**Declined**
- none
**For Jack**
- none


### repōnō
**Applied**
- store: added repōnō (alternative, classical; evidence Cic. N.D. 2.156 and Quint. 2.16.16, L&S I.C.1), example Verg. A. 4.403 as L&S prints it (formīcae farris acervum tēctō repōnunt); L&S link; table sense 4 linked. Also gave the recommended condō its full form condō, condere, condidī, conditum (as in create and establish) and the evidence Cato Agr. 99, the record's own example.
- depend-rely: added the phrase spem in aliquō repōnere (alternative, classical; evidence Caes. BC 2.41, Cic. Tusc. 5.36, Liv. 1.49, L&S II.B), example Caes. BC 2.41; L&S link; table sense 7 linked.
- replace: repōnō given Cic. Fam. 7.18.2 (nōn putō tē meās epistulās dēlēre, ut repōnās tuās, L&S I.D, substitute) as evidence beside the restore-sense citations; gloss "replace (what was lost or broken); put back" changed to "…; substitute" ("put back" is the sense of put-away).
- put-away: recommended repōnō given evidence Cato Agr. 68 (as position quotes it) and Cic. Verr. 2.1.146 (L&S I.A.1).
**Declined**
- none
**For Jack**
- the store record was drafted by Jack (review "by": "Jack"); his condō line was only completed (principal parts, evidence), not otherwise changed.


### stringō
**Applied**
- pick: added stringō (alternative, classical; evidence Cato Agr. 65.1, Verg. G. 1.305, Caes. BC 3.58, L&S I.B.2; comment: stripping by hand, against legere and carpere), example Cato Agr. 65.1; L&S link; table sense 3 linked. (Record drafted by Jack; nothing of his changed.)
- draw-tight: evidence Liv. 22.51 given its quotation (stricta mātūtīnō frīgore vulnera), and that passage added as the first example, so that the headword sense is illustrated (the Ovid example, of grazing, stays: the term's gloss covers it). Plaut. Ps. 1.1.66 (tē stringam ad carnārium) not used: L&S has no article for carnārium to check its form.
**Declined**
- none
**For Jack**
- none


### trādūcō
**Applied**
- convince: added the phrase ad suam sententiam trādūcere (alternative, classical; evidence Cic. Clu. 144 and Cic. Fin. 4.2, L&S II.B.1), example Cic. Fin. 4.2; L&S link; table sense 4 linked.
- spend-time: added trādūcō (alternative, classical; evidence Cic. Sen. 82, Cic. Planc. 31, Hor. Ep. 1.18.97, L&S II.B.4), example Cic. Tusc. 3.25; L&S link; table sense 5 linked.
- lead-across: "pass (time)" dropped from the gloss, now that spend-time carries that sense.
**Declined**
- by-the-means, Caes. BG 1.12.2: no change; the Latin Library text reads "trēs jam partēs cōpiārum Helvētiōs id flūmen trādūxisse", as the record has it (Lewis & Short's word order and trānsdūxisse are its own).
**For Jack**
- none

### Builder
- none: no note for these fifteen words was a page-pickup note.

### Group B

## Group B: proposals and editor's notes acted on (2 December 2026)

Build (`--out /tmp/site-B`) passes. `consonantal_j.py --check` passes. `check_quantities.py` reports 0 unexplained. `verify3.py` listed no example in any of the 15 tables that isn't word for word, so no example had to be re-quoted. No record I changed was `reviewed`, so no review state was reset.

### admīror
**Applied**
- be-surprised: added *admīror, admīrārī, admīrātus sum* as an alternative ("be surprised at, wonder (why, how)"), with its constructions in a comment. Evidence: Cic. Att. 6.9.1 and Plaut. Am. 99 (*quid admīrātī estis?*), both from L&S II.B. Example: *admīrātus sum brevitātem epistulae*. Added an L&S link. Also completed *mīror, mīrārī* to *mīror, mīrārī, mīrātus sum*, the form admire uses. Sense II.B now lists `be-surprised`.
- admire: the bare "Hor. Ep. 1.6.1" evidence line (L&S II.A, not admiring) is replaced by Cic. de Or. 1.51. "Cic. de Or. 1.20 fin." is now "1.20". The Horace example moved to be-surprised-at-nothing.
- be-surprised-at-nothing: the term now has the gloss "be dazzled by nothing, be carried away by nothing (into wonder or desire)". "be dazzled by nothing" and "be moved by nothing" were added to `also`. The record now has the Horace passage as its example and an L&S link.

**For Jack**
- Should the headword "be surprised at nothing" change? L&S reads *nīl admīrārī* as not being carried away by anything into wonder or desire, and the headword catches only the wonder. The gloss and search names now say so.

### cantō
**Applied**
- crow-rooster: added *cantō* as an alternative ("of a cock or other bird, crow, sing"). Evidence: Plaut. Mil. 3.1.96 and Cic. Div. 2.57 (L&S I.B). Example: *prius quam gallī cantent*. Added an L&S link. Sense I.B now lists `crow-rooster`.
- the-same-old-song: added *cantō* as an alternative ("keep telling, harp on, din into (someone)"), with *ut* + subjunctive for a warning. Evidence: Plaut. Trin. 2.2.12 and Ter. Heaut. 2.3.19 (L&S II.C.2). Example: *haec diēs noctēs cantō, ut caveās*. Also linked how-many-times-do-i-have-to-tell-you under `related`. Sense II.C.2 now lists `the-same-old-song`.
- labour: changed *canta, sed ambulā* to *cantā* (imperative).
- fall-on-deaf-ears: the comment on *ad surdās aurēs cantāre* no longer says "no classical instance". It now says the phrase is Ovid's too (Am. 3.7.61) and that Propertius has *surdō cantāre* (4.8.47), both from L&S.
- sing: the *cantō* term gained evidence Cic. Cat. 2.23 (*saltāre et cantāre*) and Verg. E. 7.5.
- play-instrument: the *cantāre + abl.* term gained evidence Nep. Epam. 2.1 (*tībiīs*) and Plaut. Epid. 3.4.64. Its comment now says that L&S calls it less common than *canere* for instruments.

**Declined**
- New entry "keep telling (someone)". The-same-old-song already covers it (its `also` has "harp on" and "keep on about"), so I added the word there instead.
- The note on sing's comment (*canere* is the usual word for birds). The note itself says it isn't wrong, and *cantō* is now under crow-rooster.

### concīdō
**Applied**
- chop: the *concīdō* term had no evidence. It now has Ov. F. 2.647 (*ligna*) and Col. 12.22 (*haec minūtē*) from L&S, plus Apic. 5.3.4 from the record's own example.
- chop-finely: *minūtim concīdere* was "modern" on "M-O" alone. L&S s.v. *minuō* cites *minūtim concidere* from Cato Agr. 123, and M-O cites Cato too. So the term is now `classical`, with that evidence and "M-O s.v. chop". A comment gives L&S's labels: *minūtim* is ante-classical and post-Augustan, *minūtē* classical. I added *minūtē concīdere* as an alternative (Col. 12.22, L&S s.v. *concīdō*) and L&S links for *minuō* and *concīdō*.

**For Jack**
- I couldn't read Cato's or Columella's text here. Both terms rest on L&S's citations, and in each L&S gives only the adverb, with the verb understood.

### dēprecor
**Applied**
- beg-off: the evidence "Suet. Caes. 29" (L&S I.A.b, "beg someone not to") is replaced by Sall. J. 24.10, which fits the record's main sense. The Tusc. 2.52 example now reads "who pleaded to be spared no kind of punishment, and refused none". Added "plead to be spared" to `also`.

**For Jack**
- The headword "beg off" means "excuse oneself" in current English, which *dēprecor* never means. Should it become "plead to be spared"? I left the headword and id alone.

### distō
Nothing to act on.

### exhauriō
**Applied**
- empty: added *exhauriō* as an alternative ("empty by drawing off or bailing (water); drain (a vessel)"). Evidence: Cic. Sen. 17 (*sentīnam exhauriant*) and Cic. Clu. 31 (*exhaustum pōculum*). The Sen. 17 example moved here from exhaust-use-up, with the English corrected to "(while) others bail out the bilge". Added an L&S link. Also completed *exināniō, exinānīre* to *exināniō, exinānīre, exinānīvī, exinānītum* (L&S).
- drain: added *exhauriō* as an alternative ("drink up, drain"). Evidence: Cic. Phil. 2.63 (*vīnum*) and Clu. 31. The Schottennius example *Prōsit, sed nōn exhauriās tōtum.* moved here from exhaust-use-up; cheers keeps its own copy. Added an L&S link.
- exhaust-use-up: both literal examples moved out, as above. The record now has no examples; its comment still names the literal senses.
- The table's sense I now lists `empty` and `drain`.

**For Jack**
- Should *exhauriō* lead "empty"? L&S calls *exināniō* "rare but class.", while *exhaurīre* is the usual word for emptying out water.

### festīnō
**Applied**
- boat-trip: "Cic. Fam. 16.4" is now "16.4.3" in the evidence, the example, and the source line. This matches care-about's citation of the same sentence, and the Latin Library text confirms it is the same letter.
- complete: "Gell. 16.14.2 (Cato)" is now "Cato in Gell. 16.14.2", the style of different and of the records in general.

### horreō
**Applied**
- bristle-verb: added evidence for the prose senses: Cic. Tusc. 5.85, Cic. Agr. 2.101, and Ter. Eun. 1.2.4 (L&S). A comment says the literal "bristle" is chiefly poetic and not in Cicero's prose. Added the Tusc. 5.85 example.

### intereō
**Applied**
- die: the Caes. BG 5.30 evidence now says "s.v. *ferrum*". Added Cic. ND 3.14 (*corpora intereant*) from L&S s.v. *intereō*.
- im-done-for: *Interiī!* gained Ter. Hec. 3.1.42 and Plaut. Most. 4.3.36 (L&S II.B) before Traupman. Added an L&S link.

### mentior
Nothing to act on.

### penetrō
**Applied**
- penetrate: added classical intransitive evidence before Tacitus: Cic. Brut. 142 and Cic. Verr. 2.5.96 (*in ipsum portum*). Added the Brut. 142 example. A comment says the plain accusative is poetic and post-Augustan.

**Declined**
- The quantity note: unmarked *penetrō* is right as it stands.
- The note on the Plautine reflexive under guts-courage: it is information only.

### redigō
**Applied**
- remind: added *in memoriam redigere* as an alternative ("recall (something) to someone's mind"). Evidence: Ter. Phorm. 2.3.36 and Cic. Phil. 2.18 (L&S I.B). Example: *tū, quī ais, redige in memoriam*. Added an L&S link. Sense I.B now lists `remind`.
- tidy-up: added *in ōrdinem redigere* as an alternative ("put in order, arrange"). Evidence: Auct. Her. 3.9.16 (L&S's number; the note said 3.16) and Quint. 8.3.9. Added an L&S link. Sense II.B now lists `tidy-up`.
- bring-back: the *redigō* gloss is now "drive back; bring back (to a former state); reduce (to a state)", without "collect (money)". The table's II.A sense no longer lists `bring-back`.

**Declined**
- Replacing the composed example in order (*Omnia in ōrdinem redigāmus.*). That record has no *redigō* term, and the cited evidence now stands in tidy-up.

### repugnō
**Applied**
- consistent-with: added *inter sē repugnāre* as an alternative ("be inconsistent, contradict each other"). Evidence: Cic. Tusc. 3.72 and ND 1.30 (L&S II.B.3). The example is the table's Tusc. 3.72 sentence. Added an L&S link. Sense II.B.3 now lists `consistent-with`.
- oppose: "Caes. B.C. 1.32" is now "Caes. BC 1.32".

### struō
**Applied**
- build: the *struō* term gained Caes. BC 2.10 and Cato Agr. 38.1 (L&S) before Traupman. A comment says the word is properly to pile one thing on another, and that L&S's citations for "build" are mostly from poets.

### vigilō
**Applied**
- keep-watch: *vigilō, vigilāre* is completed to *vigilō, vigilāre, vigilāvī, vigilātum*, with the gloss "keep watch, be on guard" and evidence Cic. Phil. 6.18 (L&S I.B.2). A comment says the verb is intransitive, and that "keep an eye on" is *adservāre* or *custōdīre*. Added an L&S link.
- be-awake: added Cic. Rep. 6.10 and Ter. Eun. 2.2.46 (L&S I.A) before Traupman.

**For Jack**
- keep-watch's `also` names ("keep an eye on", "keep an eye on that guy", "keep one's eyes on") want a transitive verb, but its recommended *vigilō* is intransitive. Should they move to a record led by *adservō*, or should *adservō* lead here?

### Builder
- horreō: the page should not pick up *horrēscō referēns* (look) or the adjectives *horridus*, *horrendus*, and *horribilis* (grim, in-general, lair, monster, rude-impolite, terrible-bad, terrible-frightening). The comet record's *horrentēs crīne sanguineō* (Plin. NH 2.89) is this verb, sense 1.

### Group C

## Group C: proposals and editor's notes applied

### advertō
**Applied**
- pay-attention: added `Animum adverte (advertite).` (alternative, classical; evidence Ter. And. 8 and Dolab. ap. Cic. Fam. 9.9, both from Lewis & Short II; comment names the comic spelling *advortite*); example Plaut. Mil. 3.1.169 *nunc hūc animum advortite ambō*; Lewis & Short line for *advertō* in sources. Sense II.A of the table now lists pay-attention. The term is written in the classical spelling, which Dolabella's letter attests, rather than the proposal's archaic *advorte*.

**Declined**
- notice: an example of *advertō* itself: the record already has two (Cic. Tusc. 5.65, Cato Agr. 1.2 *id animum advertitō*), so Caes. BG 5.18 is not needed.
- verify3: Caes. BG 5.18 in the table is reported only because Lewis & Short prints "copiashostium" run together; the table's separated words are right. No change.

**For Jack**
- pay-attention: the existing term *Animadverte* carries as its second evidence line the Plautine *animum advortite*, which now belongs rather to the new term; moving it is a matter of taste, left as it is.

### captō
**Applied**
- opportunity: added `occāsiōnem captāre` (alternative, classical, "watch for one’s chance, wait for the right moment"; evidence Liv. 38.44.3; Suet. Caes. 7, Lewis & Short II.A); "watch for one’s chance" and "wait for the right moment" added to `also`; Lewis & Short line for *captō*. Lewis & Short quotes no sentence, so no example. Table sense "listen out for, watch for" now lists opportunity.
- catch-out (new entry, verb, sense "try to trip someone up", domain verba): *captō* recommended, evidence Cic. Ac. 2.94 and Plaut. Amph. 2.2.189 (Lewis & Short II.B.1); examples Plaut. Amph. 795–796 (copied from that-way) and Ter. Hec. 1.1.16 (Lewis & Short); related detect, trick-deceive, catch-snag. Table sense II.B.1 lists it.
- sponge / sponger: Traupman’s `cēnam captāre`, "to sponge a meal", moved from the noun *sponge* (bath sponge) to *sponger*, with "sponge a meal" and "cadge a dinner" in its `also` and Traupman p. 384 under its sources; taken out of sponge’s `also` and `phrases` (sponge keeps its Traupman line, which *spongia* cites).

**Declined**
- none.

**For Jack**
- sponger: the drafter suggests Mart. 2.18.1 *Captō tuam, pudet heu, sed captō, Maxime, cēnam* as a classical source for *cēnam captāre*; it was quoted from memory, is not in Lewis & Short s.v. *captō*, and is not in the Martial loci file, so it was not added. If the line checks out in an edition, it would be a better example than Traupman’s phrase.

### concutiō
**Applied**
- shock: added *concutiō, concutere, concussī, concussum* (alternative, classical, "shake, alarm (someone); be badly shaken"; evidence Sall. C. 24.1 and Verg. A. 5.700, Lewis & Short II.B.2.a); example Sall. C. 24.1 *quod factum prīmō populārēs conjūrātiōnis concusserat*; Lewis & Short line. Table sense II.B.2 lists shock.

**Declined**
- none.

**For Jack**
- none.

### dētineō
**Applied**
- delay-linger: added *dētineō, dētinēre, dētinuī, dētentum* (alternative, classical, "hold (someone) up, detain, keep"; evidence Caes. BG 3.12 and Lentul. ap. Cic. Fam. 12.15, Lewis & Short s.vv. *dētineō*, *dēmoror*); example Caes. BG 3.12 *nāvēs tempestātibus dētinēbantur*; Lewis & Short line; am-i-keeping-you added to `related`. Table sense I lists delay-linger.

**Declined**
- am-i-keeping-you: Fam. 12.5.5 in Lewis & Short s.v. *dētineō* is indeed a misprint for 12.15 (its article on *dēmoror* and the letter itself); the record already cites 12.15, which is right. The section (12.15.5) was not added, since Lewis & Short does not give it and the letter could not be read here.

**For Jack**
- none.

### dormiō
No proposals or notes; verify3 reports nothing. No change.

### expleō
**Applied**
- age: added `… annum explēre` (alternative, classical, "complete one’s …th year, reach the age of …"; evidence Tac. H. 1.48 and Plin. NH 7.154, Lewis & Short II.B.2.c; the comment says *annum trīgēsimum explēre* is to turn thirty); examples Tac. H. 1.48 *explēbat annum trīgēsimum* and Traupman’s *annum explēre* (moved from complete); "turn thirty" and "complete one’s thirtieth year" in `also`; Traupman p. 294 added to the record’s Traupman line; Lewis & Short line for *expleō*. Table sense II.B.2.c lists age.
- complete: Traupman’s `annum explēre`, "to complete a year", taken out of the examples (time sense, not finishing a task) and moved to age; Traupman p. 294 stays under its sources, which *cōnficiō* still cites.

**Declined**
- none.

**For Jack**
- none.

### flagrō
**Applied**
- hot: the term *flagrāns, flagrantis* had as evidence only "Lewis & Short s.v. flagrō"; replaced with Liv. 44.36.7 *flagrantissimō aestū* and Hor. C. 3.13.9 *flagrantis hōra Canīculae* (both Lewis & Short s.v. *flagrō*).
- catch-red-handed: the modern term *flagrantī dēlictō dēprehendere* now cites its late antecedent, Cod. Just. 9.13.1 *adhūc flagrantī crīmine comprehēnsī* (Lewis & Short s.v. *flagrō*); its comment, which said Lewis & Short "has no such phrase", now says it has only that late antecedent; Lewis & Short link for *flagrō* added to the sources line.

**Declined**
- none.

**For Jack**
- none.

### incitō
**Applied**
- encourage: added *incitō, incitāre, incitāvī, incitātum* (alternative, classical, "spur on, rouse (someone to act)"; evidence Cic. de Or. 1.262 and Caes. BG 3.10.1, Lewis & Short II.A); example Cic. Div. 2.5 *quōrum studiō legendī meum scrībendī studium in diēs incitātur*; Lewis & Short line. Table sense II.A lists encourage.
- gallop: added `equō incitātō` (alternative, classical, "at full speed, at a gallop"; evidence Cic. N.D. 3.15 and Caes. BG 4.12, Lewis & Short s.v. *incitō*, P. a. A); example Cic. N.D. 3.15; Lewis & Short line. Table sense P. a. lists gallop.
- stimulate: the term *incitō* had only Col. 4.22.3 (not ante-Augustan, the plant sense); Cic. de Or. 1.90 *ēloquendī celeritātem incitat* (Lewis & Short II.B.3) added before it. Cic. Div. 2.5, which the note also suggests, went to encourage, since it is already under motivate.

**Declined**
- none.

**For Jack**
- none.

### intermittō
**Applied**
- pause: the term *intermittō* cited as evidence Traupman 386 *opus intermittere*, "to go on strike", which is strike-work’s sense (and is already there); replaced with Cic. Fam. 7.12.1 *quod tū mihi litterās mittere intermīsissēs* and Cic. Div. 1.74 *ut nihil intermitterent* (both Lewis & Short); p. 386 taken out of the record’s Traupman line (nothing else in it cites that page).

**Declined**
- new entry "not a day goes by without", term `nūllum diem intermittere quīn`: Lewis & Short gives only *ūnum diem, quīn veniat* (Ter. Ad. 3.1.6), *tempus, quīn* (Plaut. Bacch. 2.2.31), and *diem* (Cic. Att. 9.16.1, without *quīn*); the negation the phrase needs is not in the article, and the full line of Terence could not be read here. No citation, no term.

**For Jack**
- "not a day goes by without": if Ter. Ad. 293 (Lewis & Short 3.1.6) reads in the Oxford text with a negative and *quīn* (as the drafter believes), it would make a good entry or example, with Cato Agr. 38.2 *ignem cavētō nē intermittās quīn semper siet* (in the Cato loci) beside it.

### mergō
**Applied**
- dive-underwater: added `sē mergere (mergī)` (alternative, classical, "dive, go under"; evidence Cic. N.D. 2.124 *avēs, quae sē in marī mergunt* and Sen. Dial. 4.12.4 *in immēnsam altitūdinem mergī …*, of divers, both Lewis & Short s.v. *mergō*); example Cic. N.D. 2.124; plunge added to `related`; Lewis & Short link for *mergō*. The bare evidence line "Pliny" under *ūrīnor* now reads "Plin. NH 11.188; participle *ūrīnantēs*, NH 9.91 (Lewis & Short)". Table sense "dive, go under" lists dive-underwater.
- drown (new entry, verb, domain verba): *mergō* recommended ("drown (someone), sink; passive, drown, go under"; evidence Verg. A. 6.348, Curt. 4.8.8), *summergō (submergō), summergere, summersī, summersum* alternative (Cic. Div. 1.73, Liv. 24.8.13), all from Lewis & Short; examples Verg. A. 6.348 and Liv. 24.8.13; related plunge, dive-underwater, swim, die. Table sense "sink (a ship); drown" lists drown.

**Declined**
- Plin. Ep. 9.33.5 (the dolphin, *mergitur*), proposed as evidence: not in Lewis & Short s.v. *mergō*, so not cited.

**For Jack**
- dive-underwater: the drafter thinks *sē mergere* should lead, since *ūrīnor* is rare (Varro, a fragment of Cicero, the elder Pliny) while *sē mergere* is Cicero’s and Seneca’s. It was added as an alternative, as the brief requires; whether it should displace *ūrīnor* is yours to say.
- drown: Morgan–Owens gives *fluctibus haurīrī* (1652) and *suffōcārī* (Marco Polo) for "drown (v.i.)"; neither was entered, since the classical verbs serve.

### pingō
**Applied**
- draw-picture: added *pingō, pingere, pīnxī, pictum* (alternative, classical, "make a picture (of), portray; properly, paint"; evidence Cic. de Or. 2.69 and Cic. Inv. 2.1, Lewis & Short I; the comment sets it beside *dēlīneāre*, the drawing of outlines); Lewis & Short link. Table sense I.A lists draw-picture.
- paint: the term’s dictionary form `pingō, pingere` completed to `pingō, pingere, pīnxī, pictum` (Lewis & Short; as the table and draw-picture write it); classical evidence added before Traupman: Cic. de Or. 2.69 *pingere hominis speciem*, Cic. Brut. 75 *tabula picta* (Lewis & Short).
- embroider: the bare evidence line "Ov." now reads Ov. M. 6.23 *pingere acū* (Lewis & Short s.v. *pingō*); Verg. A. 9.582 marked as Lewis & Short s.v. *acus* cites it (for *acū pingere*); Cic. Tusc. 5.61 *textile strāgulum, magnificīs operibus pictum* added to `acū pictus` as classical prose evidence; Lewis & Short link for *acus*.

**Declined**
- embroider: moving Verg. A. 9.582 (*pictus acū chlamydem*) from *acū pingere* to *acū pictus*: Lewis & Short s.v. *acus* cites it for *acū pingere* and does not quote the words, which could not be read here; left where it is.

**For Jack**
- draw-picture: the drafter argues that *pingō* should lead, since *dēlīneō* has one passage in Lewis & Short (Plin. NH 35.89 *imāginem in pariete carbōne*, then Tertullian) and the lexicon’s own drawing examples already use *pingō*. Added as an alternative; whether it should lead is yours. (*dēlīneō*’s only evidence is Traupman 306; Plin. NH 35.89 could be added.)

### redimō
**Applied**
- supplier: the term `redemptor, redemptōris m.` corrected to `redēmptor, redēmptōris m.` (the house’s *ēmpt-*, as in contractor, ransom, buy), with *redēmptōrī* in its evidence line and example; the citation "Cic. Q. Fr. 2.4.2" made "Cic. Q. fr. 2.4.2", the style of build and of most records (107 against 49).
- build: *redemptōrī* in the example from Cic. Q. fr. 2.4.2 corrected to *redēmptōrī*.

**Declined**
- verify3: Cic. Phil. 13.10 and Cic. Fam. 2.16.4 in the table are reported only because Lewis & Short has a bracketed explanation inside each, *eam (domum)* and *quam (acerbitātem)*, which the rules for tables leave out; the Latin is otherwise word for word. No change.

**For Jack**
- The records cite Cicero’s letters to Quintus both as "Q. fr." (107) and "Q. Fr." (49); only supplier was changed. A pass to make them one style is for you to order.

### saeviō
**Applied**
- angry: added *saeviō, saevīre, saeviī, saevītum* (alternative, classical, "be in a rage, rage (at someone)", grammar with *in* + acc.; evidence Ter. And. 5.2.27 *ah, nē saevī tantopere* and Plaut. Cas. 3.5.20 *here mī, nimium saevīs*, Lewis & Short II.A; the comment says it is stronger than *īrāscor*, comedy’s word, and, by Lewis & Short, not Cicero’s); example Ter. And. 5.2.27; Lewis & Short line. Table sense "be in a rage" lists angry.
- cruel: the *saeviō* term, a verb under an adjective headword, now has the gloss "be cruel to, vent one’s fury on", the construction *in* + acc. in its grammar line, and a comment that Latin uses a verb here; its first evidence line, Sall. Cat. 10.1 (Fortune raging, not cruelty to anyone), replaced with Liv. 1.1.1 *cōnstat Trōjā captā in cēterōs saevītum esse Trōjānōs* (Lewis & Short II.A). Liv. 3.45 stays; the Sallust passage stays among the examples.

**Declined**
- none.

**For Jack**
- angry: *saeviō* might sit as well, or better, under lose-ones-temper (a child’s tantrum, "don’t rage so"); it went to angry as proposed.

### studeō
**Applied**
- study (new entry, verb, sense "apply oneself to learning", domain schola): *studeō, studēre, studuī* recommended ("study, be at one’s books, be a student"; evidence Quint. 12.11.19 (Lewis & Short II.B) and Plin. Ep. 2.8.1, as the or record quotes it; the comment says the bare verb is first-century usage and Cicero’s is *litterīs studēre*), `litterīs studēre` alternative (Cic. Brut. 322, Lewis & Short I.d); examples Plin. Ep. 4.13.3 (copied from student) and Quint. 12.11.19; related learn, student, study-under, subject-school, homework. Table sense II.B lists study. The form *studeō, studēre, studuī* is the one the lexicon uses elsewhere (Lewis & Short gives no supine).
- student: *studēns, studentis* was marked modern with the comment "not classical"; Lewis & Short cites the noun from Plin. Ep. 5.5.5 *in habitū studentis*, so the period is now classical, that line stands beside Traupman, and the comment says it is once in the younger Pliny and the usual modern word; study added to `related`.
- interest-curiosity: the *studeō* term had the line "Traupman 101: *mūsicae studeō*" twice; the bare repeat dropped, and Caes. BG 3.10.3 *omnēs autem hominēs nātūrā lībertātī studēre* (as the freedom record quotes it) added as the ancient citation.

**Declined**
- speak-a-language: Traupman’s *Ubi Latīnē studuistī?* is a modern turn but correctly marked as Traupman’s; the note itself asks for no change.
- compost-heap, big: Cato Agr. 5.8 *studē ut habeās* is rendered "make sure you have", "be sure to have", which fits the rare *studeō ut* + subj.; nothing to change.

**For Jack**
- none.

### vulnerō
No proposals or notes; verify3 reports nothing. No change.

### Checks
`python3 scripts/build.py --out /tmp/site-C` builds (17,884 files); `consonantal_j.py --check` passes; `check_quantities.py`: 0 unexplained.

### Builder
- captō: the word page should not pick up examples of *captus* (from *capiō*), *captīvus*, or *captiō* (army, for-a-time, no-not-any, occupy-seize, wonderful, proud-of, magic-wand, lair, destructive, defeat, sex); the real *captō* examples are attention, aware, complain, look-up-at, shady, snare, that-way, whole-in-one-piece, whenever, fish-verb (and now catch-out, sponger).
- pingō: the word page should not pick up lines of *pinguis*, *impingō*, *compingō*, or *dēpingō* (creamy, greasy, abandon, feed, satay, prison, shackles, carefully-cautiously, and others).

### Group D

## Group D: proposals and editor's notes acted on (2 December 2026)

Build: `python3 scripts/build.py --out /tmp/site-D` passed; `consonantal_j.py --check` passed; `check_quantities.py` 0 unexplained.

verify3: for dirigo, exsequor, floreo (2), porrigo, and subduco, the flagged examples are L&S's text with its bracketed glosses removed ((Etesiis), (Pompei), (lentiscus), (magna Graecia), (loci), (tunicis)), as the sense-table rules require. They were left as they are. The reficio one (Cic. Opt. Gen. 19) corrects L&S's misprint *pecumā* to *pecūniā* and was also kept. No other words were flagged.

### advocō
- applied: none
- declined: none
- for Jack: none

### cēnō
- applied:
  - after-a-time: added the term *cēnātus, cēnāta, cēnātum* (alternative, classical), evidence Cic. Fam. 16.9.2 *nōs eō diē cēnātī solvimus* and Cic. Deiot. 20 (L&S); example Fam. 16.9.2; L&S link. Added to sense 2 concepts.
  - dine: evidence beside Traupman: Plaut. Am. 310–311 *cēnāvī modo* (from the Plautus loci, read in the text) and Nep. Att. 14.1 *apud eum cēnātum est* (L&S, for the impersonal in the comment); Plautus added to sources.
  - whats-for-dinner: added Petr. 76.1 *quid prīdiē cēnāveram* as an example (wording copied from had-auxiliary); sources line now "66.1, 76.1".
- declined: the term *Quid cēnābimus?* (whats-for-dinner). It is unattested as a phrase; the record got the Petronius example instead.
- for Jack: dine/eat-out, Cic. Q. fr. 3.1.19 *cum Pompōnia forīs cēnāret*. L&S cites the same passage for *forās*. One of the two is a variant, and we need Purser's reading before it can stand as evidence for *forīs cēnāre*. I could not check the edition here.

### cōnsīderō
- applied:
  - examine-closely: added *cōnsīderō, cōnsīderāre, cōnsīderāvī, cōnsīderātum* (alternative), evidence Cic. Verr. 2.4.33 (L&S) and Gell. 2.21.2; Gellius example (wording copied from star); L&S link; related: consider. Added to sense 1 concepts.
  - consider: added Cic. Verr. 2.4.33 (L&S) and Gell. 2.21.2 to the term's evidence. The record was already a draft, dated today.
- declined: none
- for Jack: none

### dīrigō
- applied:
  - straighten: added evidence for "direct" and "aim": Caes. BC 3.25.4 *cursum ad lītora* and Liv. 2.6 *equum in cōnsulem* (both L&S).
- declined: none
- for Jack: whether the record should be headed "direct" rather than "straighten", since L&S calls I.B the commonest use.

### ērumpō
- applied:
  - burst-out-laughing: added *rīsus ērumpit* (alternative, classical), evidence and example Cic. de Or. 2.235 *rīsus quō pactō ita repente ērumpat* (L&S); L&S link. Added to sense 2 concepts.
  - teething: added *dentēs ērumpunt* (alternative), evidence Plin. NH 11.170 (L&S). Added to sense 5 concepts. While there, I replaced the vague evidence "Plin." for *dentītiō* with Plin. NH 28.257 (L&S) and changed the logeion.org link to logeion.uchicago.edu.
  - escape and opportunity: both now translate Phaedr. 2.8.8–9 the same way, with the speech marked: "“Only spare me,” he said; “when I get the chance I’ll break out again.”"
- declined: none
- for Jack: burst-out-laughing's only recommended term is modern (Traupman's *rīsum effundere*); the classical *rīsus ērumpit* has the laugh as its subject, so it stays an alternative.

### exsequor
- applied: none (the note only records a check)
- declined: none
- for Jack: none

### flōreō
- applied:
  - thrive: added *flōreō, flōrēre, flōruī* (alternative), evidence Cic. Lael. 13 and Cic. Flacc. 16 (L&S); Laelius example; L&S link. Added to sense 2 concepts.
  - bloom: replaced the bare evidence "Lewis & Short" with Cic. Div. 1.16 and Cic. N.D. 2.19 (L&S).
  - boom-prosperity: replaced Cic. de Or. 1.1 (which is about a person's honours, L&S II.A.a) with Cic. Lael. 13 (L&S).
- declined: none
- for Jack: none

### increpō
- applied: none
- declined: none
- for Jack: none

### lacerō
- applied: none
- declined: none
- for Jack: none

### nūbō
- applied:
  - marriage: added *nūptum dare (collocāre)* (alternative), evidence Liv. 1.49 *Mamiliō fīliam nūptum dat* and Caes. BG 1.18 *nūptum … collocāsse* (L&S); Livy example; L&S link. Added to sense 3 concepts.
  - marry: completed the term as *nūbō, nūbere, nūpsī, nūptum*; gave the "+ dat." comment an evidence line, Cic. Div. 1.104 (L&S); changed the logeion.org link to logeion.uchicago.edu.
- declined: none
- for Jack: none

### porrigō
- applied:
  - stretch-out: added *porrigō, porrigere, porrēxī, porrēctum* (alternative), evidence Cic. Div. 1.120 and Liv. 8.8 (L&S); example Cic. Div. 1.120 *animal membra porrigit, contrahit*; L&S link; related: pass-hand. Added to sense 1 concepts.
  - not-lift-a-finger: the evidence now cites Cic. Fin. 3.57 (L&S s.v. *digitus*), keeping L&S's definition.
- declined: none (the note about the homograph *porrīgō*, "dandruff", needs no action)
- for Jack: none

### reficiō
- applied:
  - rest: added *sē reficere* (alternative), evidence Caes. BG 3.5 and Cic. Q. fr. 3.1.1 (L&S); Q. fr. example; L&S link. Added to sense 3 concepts.
  - repair: changed "Pliny, Ep. 9.39.1" to "Plin. Ep. 9.39.1"; added Cic. Opt. Gen. 19 and Caes. BG 4.29 (L&S).
- declined: none
- for Jack: none

### scindō
- applied:
  - New record carve-meat ("carve", sense "meat at table", culina): *scindō* is recommended (Sen. Vit. Beat. 17; Sen. Brev. Vit. 12, both L&S) and *secō* is an alternative (Juv. 5.124; Verg. A. 1.212, both L&S). The comment mentions *scissor* and *carptor*. Related: carve, slice-verb, roast, roast-dish, cut. Added to sense 5 concepts.
  - carve: added `"sense": "in wood, stone, or metal"` so that the two "carve" entries can be told apart (a draft; nothing else changed).
  - tear: added Cic. Fam. 5.20.9 *epistulam* and Liv. 3.58 *vestem* (L&S) before Traupman 391; changed the logeion.org link to logeion.uchicago.edu.
- declined: none
- for Jack: carve-meat has no example. The obvious one, Sen. Ep. 47.6 *alius pretiōsās avēs scindit*, is not in L&S or the loci, so I could not verify it here.

### subdūcō
- applied:
  - New record pull-up-clothes ("pull up", sense "clothes", vestitus): *subdūcō, subdūcere, subdūxī, subductum*, evidence Hor. S. 1.2.26 and Liv. 27.28.10 (L&S). The comment says that L&S calls the sense rare. Its examples are the two composed sentences already in trousers and socks, copied word for word. Added to sense 1 concepts. The proposal's term *subdūcere (brācās, pedūlia)* was not used: those objects are our own combination.
  - sum-calculation: added *ratiōnem subdūcere* (alternative), evidence Plaut. Curc. 371 and Cic. Fam. 1.9.10 (L&S). Added to sense 7 concepts.
  - slip-away: removed the bare term *subdūcō*, whose gloss and evidence (beaching ships, taking food away) were not "slip away". The verb keeps its page through pull-up-clothes. Gave *sē subdūcere* classical evidence beside Traupman: Cic. Q. fr. 3.4.1 and Ter. Eun. 4.7.25 (L&S). Removed the Tusc. 2.40 example, which is sense II.A, "take away".
  - night-light and nocturnal: Mart. 14.42 now has one translation in both, "…for your slave has had his lamp stolen" (L&S II.C.1).
- declined: none
- for Jack:
  - roller-shutter: the note proposes citing Liv. 27.28.10 *cataractam fūnibus subdūcere* in the comment on *trānsenna* as the classical model for "pull up the shutter". I did not touch it, because that comment calls the term a house ruling.
  - pull-up-clothes rests on a sense L&S calls rare, and the Horace passage is a risqué one. Is it the word you want for trousers and socks?

### builder
- cōnsīderō: the page for *cōnsīderō* should not pick up the examples of *cōnsīdō* in winter-adjective (Cic. Rep. 1.18 *cōnsīderent*), dizziness, or free-unoccupied (*cōnsīdere*).

### Group E

## Group E: what I did with the sense-table notes

The build (`--out /tmp/site-E`), `consonantal_j.py --check`, and `check_quantities.py` (0 unexplained) all pass. Where the brief needed an edition, I read the Perseus text of Caesar BG, Cicero's *De officiis*, and Quintilian, and the Latin Library's Varro LL 6.

### afflīgō
**Applied**
- knock-down: added afflīgō (adflīgō), afflīgere, afflīxī, afflīctum as an alternative (dash to the ground, knock down). Evidence: Plaut. Pers. 5.2.15 and Cic. Pis. 38. The Plautus line is now an example, and the Lewis & Short link is under sources.
- senses/affligo: knock-down added to sense I.

**Declined**
- come-on, "Plaut. Most. 332–333c": this is not a typo. Leo numbers split lines with letters, and the loci collection cites the passage as 332–333c. The less exact one is hold-my-hand's "332–333", which I left as it is.

**For Jack**
- Nothing.

### circumeō
**Applied**
- detour: added circumeō, circumīre, circumiī, circumitum as an alternative (go round, go the long way round). Evidence: Quint. 2.13.16 and Plaut. As. 3.3.152. The Quintilian sentence is now an example (*incīderint* from *incīdō*, "cut off"), and the Lewis & Short link is under sources.
- around: added Nep. Hann. 12.4 (*ut omnēs forēs aedificiī circumīret*) as evidence for the transitive use. A short comment now gives the other spelling *circueō*, the perfect *circumīvī*, and the supine *circuitum*. The dictionary form stays as it was.
- senses/circumeo: detour added to sense I.A.

**Declined / For Jack**
- Nothing.

### cūnctor
**Applied**
- hesitate: removed the second copy of Cic. Amic. 44 (the one marked Lewis & Short). The first copy, read in a text, stays.

**Declined / For Jack**
- Nothing.

### dīripiō
**Applied**
- plunder: the Caesar passage is BG 2.17.3 in the Perseus text (Rice Holmes), and the edition reads *quā pulsā impedīmentīsque dīreptīs*. The evidence line and the example are now that fragment, cited as Caes. BG 2.17.3 without the Lewis & Short mark, with new English.
- plunder: the gloss now leads with "plunder, sack, lay waste", and "tear apart" comes last.

**Declined**
- The Quintilian text (Quint. 6.1.47, *quōs illī dīripere coepērunt*) matches the Perseus edition word for word, so I left it unchanged.

**For Jack**
- plunder: the Quintilian example shows "scramble for" (Lewis & Short II.B), not plundering, and no record covers "scramble for". Keep it with a note, or remove it?

### ēvocō
**Applied**
- army: added ēvocō, ēvocāre, ēvocāvī, ēvocātum as an alternative (call up troops). Evidence: Caes. BC 1.8.1 and BC 1.23.2, plus Traupman 186. The Lewis & Short link is under sources.
- senses/evoco: army added to sense 2 (I.A, I.B.2).

**Declined / For Jack**
- Nothing.

### exstō
**Applied**
- stand-out: added exstō, exstāre as an alternative (stick out of water or the ground; be prominent). Evidence: Caes. BG 5.18.5 and Cic. de Or. 3.101 (*exstāre atque ēminēre*). The Caesar clause is now an example, and the Lewis & Short link is under sources.
- exist: added Cic. Off. 2.48 as an example, the whole clause as the Perseus text has it (*exstant epistulae et Philippī ad Alexandrum et Antipatrī … fīlium*).
- senses/exsto: stand-out added to senses I and I.B.

**Declined**
- exist, the dictionary form: the note itself says *exstō, exstāre* can stay as it is.

**For Jack**
- Nothing.

### for
**Declined**
- talk, Varr. LL 6.52 *faciunt*: the Latin Library text (CLTK mirror) reads *cum id faciunt, jam fārī*, so the record already follows an edition. Lewis & Short's *faciant* is Müller's reading.

**For Jack**
- Nothing.

### incumbō
**Declined**
- look, Verg. A. 2.203–205 "lean on the sea": the note itself calls this defensible, so it is a matter of taste.
- cube-shape, Vitr.: the note asks for no change.
- senses/incumbo, flagged by verify3 (Verg. A. 1.84): *incubuēre marī* is Lewis & Short's *incubuere (venti) mari* without the bracketed word, as the table rules require.

**For Jack**
- Nothing.

### lacessō
**Applied**
- provoke: added lacessō, lacessere, lacessīvī, lacessītum as an alternative (provoke, pick a quarrel, start it). Evidence: Cic. Phil. 2.1 (worded as in it-wasnt-me) and Ter. Phorm. prol. 14. The Phil. 2.1 sentence is now an example, copied from it-wasnt-me, and the Lewis & Short link is under sources.
- challenge: added Cic. Pis. 55 (*sponsiōne mē … lacessīvit*) as evidence, before Off. 1.20.
- senses/lacesso: provoke added to sense 1.

**Declined**
- Tusc. 5.121: the sense table already cites it so, so nothing was needed.

**For Jack**
- Nothing.

### obeō
**Applied**
- go-to-school: *scholam obīre* is now marked modern, with a comment saying it is Traupman's phrase and why (what Lewis & Short gives for *obīre* and for *schola*).
- go-to-school: added Suet. Gram. 7 (*scholam alicujus*, Lewis & Short s.v. *frequentō*) as evidence for *scholam frequentāre*, and the Lewis & Short link for frequento under sources.
- die: added Plaut. Men. 62 (*quom ipse obiit diem*) as evidence for obeō.

**Declined / For Jack**
- Nothing.

### praepōnō
**Applied**
- priority: this record already covers "put first" (it is in its `also`). I added praepōnō, praepōnere, praeposuī, praepositum to it as an alternative (put first, rank one thing above another), with a grammar line (accusative and dative). Evidence: Cic. Phil. 9.15 and Plaut. Rud. 4.2.11. The Rudens line is now an example, and the Lewis & Short link is under sources.
- in-charge: the gloss of praepōnō is now "put in charge of, set over", and it has the same grammar line as praeficiō.
- senses/praepono: priority added to sense II.

**Declined**
- New entry "put first": the priority record already covers it.

**For Jack**
- Nothing.

### refugiō
- No notes or proposals, and verify3 found nothing.

### signō
**Applied**
- sign: signō has two new evidence lines: Cato Agr. 155 (*et signāre carbōne*), a prose citation, and Cic. Att. 11.1.1 (*accēpī ā tē signātum libellum*), for "seal".

**Declined**
- senses/signo, flagged by verify3 (Quint. 8.6.19): it differs only by the house spelling *subjiciendīs* for Lewis & Short's *subiciendis*, so it stands.

**For Jack**
- Cato Agr. 155 has three different translations, in coal, leak, and stop-raining, and leak prints it as a full sentence with a capital. Unify them? It is a matter of taste.
- sign is a noun record, but it lists the verbs *notō* and *signō* as alternatives. Should they get an entry of their own, "mark (put a mark on)"?

### subigō
**Applied**
- dig: added subigō, subigere, subēgī, subāctum as an alternative (dig over, break up the ground). Evidence: Cato Agr. 161.1, Cic. Leg. 2.45, and Verg. G. 1.125. The Cato sentence is now an example, and the Lewis & Short link is under sources.
- knead: the term now has its full dictionary form, subigō, subigere, subēgī, subāctum. Its evidence is Cato Agr. 74 (*aquae paulātim additō subigitōque pulchrē*), and the Lewis & Short link is under sources.
- senses/subigo: dig added to sense I.B (dig over).

**Declined / For Jack**
- Nothing.

### Builder
- None of my notes were page-pickup notes.

### Group F

## Group F: what was done

Build `scripts/build.py --out /tmp/site-F` passes; `consonantal_j.py --check` passes; `check_quantities.py`: 0 unexplained.

### amplector
**applied**
- hug: the term is now `amplector, amplectī, amplexus sum` (Lewis & Short "exus, 3, v. dep."). No other record has the verb.

**declined**
- (none)

**for Jack**
- Sense 1's example in the table, Cic. Rep. 6.14 *ille mē amplexus atque ōsculāns flēre prohibēbat*: Lewis & Short notes that Orelli reads *complexus* there. Keep it (the commoner reading, and a good line), or swap it for Plaut. Most. 1.4.9 *vīsne ego tē ac tūte mē amplectāre?* or Tac. H. 3.25 *exsanguem amplexus*? I left it as it is.

### coërceō
**applied**
- performance (example Cic. Leg. agr. 1.26), control-restrain (evidence Tac. Agr. 4.4), further-additional (evidence Caes. BC 3.57), and the table's sense 4 example: *coercēre, coercuisset, coercendum* are now *coërc-*, as the head and Lewis & Short write it, so the forms link to the word.
- Table sense 5 example (verify3): *ut quasi extrā rīpās…* became *ut nōs quasi extrā rīpās diffluentēs coërcēret*. Lewis & Short prints *(nos)*, and the word is in Cicero's text; the English "to rein us in" already assumed it.

**declined**
- (none)

**for Jack**
- (none). The arceo table's note (not one of my words) still writes *coerceō* without the diaeresis.

### custōdiō
**applied**
- watch-observe → keep-watch: *custōdiō* was a term under "watch (look at, observe)", backed only by Traupman 404, whose entry is "watch tr (guard)". It is now gone from watch-observe (along with its L&S source link) and added to keep-watch as an alternative, glossed "keep an eye on, watch over (someone)". Evidence: Cic. Cat. 1.6 *multōrum tē oculī et aurēs nōn sentientem … speculābuntur atque custōdient* (L&S II.A) and Traupman 404. The same line is added as an example, and the sources gain the L&S link and p. 404.
- Table sense 3 now points to `keep-watch`, not `watch-observe`.

**declined**
- yourself: Fam. 9.14.8 and Att. 14.17A.8 are the same letter, so there is nothing to fix.

**for Jack**
- (none)

### dispergō
**applied**
- (none)

**declined**
- The note about the missing *dispersī* of scattered soldiers: Lewis & Short prints no text for those citations, so there is no example to add.
- verify3 lists senses 1 and 3. Both drop only Lewis & Short's bracketed explanations, *(deus)* and *(duo milia evocatorum)*, which the table rules say to leave out. They are otherwise word for word, so I left them.

**for Jack**
- (none)

### excīdō
**applied**
- cut-down-tree: *excīdō, excīdere, excīdī, excīsum* added as an alternative, glossed "cut down, fell (trees); cut out (a tree, a root)". Evidence: Caes. BC 2.15.1 *omnēs arborēs longē lātēque* and Cic. Att. 15.4.2 *excīsa enim est arbor, nōn ēvulsa* (both L&S). The comment warns against *excidō*, "fall out". The Cicero line is added as an example, and the L&S link to the sources. Table sense "cut down, fell (trees)" → `cut-down-tree`.
- cut-out and table sense 1: Liv. 9.16 → Liv. 9.16.18 in the evidence, the example, and the Sources line. I read the Perseus text of Livy: book 9, chapter 16, section 18.
- Sest. 95 (table sense "raze"): checked against Peterson's text (Perseus). *oppugnavit excidit incendit* is in section 95, chapter 44, so the citation stands.

**declined**
- (none)

**for Jack**
- (none)

### extendō
**applied**
- extend-lengthen: *extendō, extendere, extendī, extentum (extēnsum)*, written as in stretch-out, added as an alternative, glossed "draw out, keep (a fight, a party, work) going into a later hour". Evidence: Liv. 27.2.6 and Suet. Tit. 7 *cōmissātiōnēs ad mediam noctem* (both L&S). A comment gives the *ad/in* + acc. construction; the Livy line is added as an example, and the L&S link to the sources. Table sense II.B → `extend-lengthen`.

**declined**
- (none)

**for Jack**
- roll-out: the recommended term is *in orbēs tenuēs extendere*, marked ours. Lewis & Short has *extendere* classically of flattening a material: Plin. NH 13.82 *chartam malleō* and NH 32.65 *cutem*. Should those stand as evidence, and is the phrase then a composed example rather than a coinage? I changed nothing.

### foveō
**applied**
- New record `keep-warm` (verb, culina): *foveō, fovēre, fōvī, fōtum*, recommended. Evidence: Cic. N.D. 2.129 *ut et pennīs foveant, nē frīgore laedantur* and Plaut. Capt. 4.2.67 *lāridum atque epulās fovērī foculīs ferventibus* (both L&S). Both lines are also examples. Related: heat, hot, wrap-up-warm, hen. Draft, 2026-12-02. Before writing it I searched the lexicon for warm, keep warm, heat, incubate, and brood; heat covers only warming up (*calefaciō*). Table sense I → `keep-warm`.
- bathe-sore-limb: added Cels. 6.8, Col. 6.12.4 *genua calidō acētō*, and Verg. A. 12.420 *vulnus lymphā* (all L&S II.A) before Traupman 61–62, and the Celsus line as an example.

**declined**
- The logeion.org link: 1,049 records use logeion.org, so it is not a mistake.

**for Jack**
- (none)

### indō
**applied**
- (none)

**declined**
- name: the Men. 263 evidence line carries no "(Lewis & Short)" mark, so its modern-edition text is fine as it is.

**for Jack**
- (none)

### lūgeō
**applied**
- fall-down: the composed line now reads *Ānsa dēcidit! — Nōlī flēre; eam glūtinābimus.* In every Lewis & Short citation *lūgeō* is mourning, not a child crying.
- grief: the *lūgeō* term gains Cic. Mil. 20 *lūget senātus, maeret equester ōrdō* and Liv. 2.7 *mātrōnae annum, ut parentem, eum lūxērunt* (both L&S) before Traupman 156.

**declined**
- (none)

**for Jack**
- (none)

### obligō
**applied**
- bandage: *obligō, obligāre, obligāvī, obligātum* added as an alternative, glossed "bind up, bandage (a wound, a broken leg)". Evidence: Cic. N.D. 3.57 *vulnus* and Plaut. Men. 5.3.9 *crūs frāctum* (both L&S I.C). Example: Cic. Tusc. 2.38 *medicum requīrēns, ā quō obligētur* (L&S). The L&S link is added. Table sense I.C → `bandage`.
- mortgage: the bare verb *obligō* added as an alternative rather than the proposed *pignorī obligāre*, because the verb alone is the classical usage (Plautus, Cicero, Suetonius) and *pignorī* is the Digest's. Gloss "mortgage, pledge (land, a house)". Evidence: Cic. Agr. 3.9 *obligāta praedia*, Suet. Vesp. 4 *omnia praedia frātrī*, and Dig. 39.2.44 *aedēs pignorī* (all L&S); the comment explains *pignorī*. Example: Plaut. Truc. 2.1.4. Table sense II.B.2.b → `mortgage`.
- fracture and table sense 1: in the Plautus line *obligāsse* is now "bandaged", not "set" (L&S I.C cites this passage).
- Table sense II.B.2.b and the new mortgage example (verify3): *aedēs* → *aedīs*, as Lewis & Short prints it (*aedis*); the long *ī* is mine, for the old i-stem plural.

**declined**
- (none)

**for Jack**
- Apicius's *amylō obligāre*, "thicken (a sauce)", is a phrase in the starch record. Should starch gain it as a term, labelled Apicius, if the cookbook wants a verb for thickening? I did not add it.

### prōdeō
**applied**
- out: *forās prōdīre* added as an alternative, glossed "come out (of the house), come out of doors". Evidence: Plaut. Poen. 5.2.158 and Cic. de Or. 2.353 (L&S s.v. *prōdeō*, which gives no text). Table sense I → `out`.
- public: *in pūblicum prōdīre* added as an alternative, glossed "appear in public, go out in public". Evidence: Cic. Att. 8.11.7 (L&S) and Traupman 366. Table sense "appear" → `public`.
- sprout-verb: *prōdeō* added as an alternative, glossed "come up (of seeds and plants)". Evidence: Varr. RR 1.45 *ea seges sērius prōdit*, Col. 11.3.9 *prōdeuntia sēmina*, and Ov. F. 1.154 *herba* (all L&S). The Varro line is added as an example. Table sense I.B.1 → `sprout-verb`.
- come-out: the second evidence line, "Ov. F. 1.33 (Lewis & Short)" (*uterō mātris prōdīre*, "be born"), is replaced by Cic. Fam. 14.5.1 *quam longissimē poteris obviam nōbīs prōdeās*, as meet-by-chance has it.

**declined**
- (none)

**for Jack**
- (none)

### remaneō
**applied**
- remain-stay: the comment now adds that the verb is used of things that are left or last (*animōs remanēre post mortem*, Cic. Tusc. 1.26, L&S).

**declined**
- remain-stay evidence Cic. Att. 7.14.3: *praeter cēterās* is in the edition (Perseus text checked), and the line is not marked "(Lewis & Short)", so it stands.
- verify3, table sense 3 (Caes. BG 7.35): it drops only L&S's bracketed *(sublicarum)*, so I left it.

**for Jack**
- (none)

### sileō
**applied**
- keep-it-to-yourself: *Tū hoc silēbis.* added as an alternative, glossed "you’ll say nothing of this", with a grammar line. Evidence: Cic. Att. 2.18.3 (L&S s.v. *sileō*). The comment says the future works as a friendly command and that *silēre* is stronger than *tacēre*. The L&S link is added. Table sense I.b–d → `keep-it-to-yourself`.

**declined**
- (none)

**for Jack**
- (none)

### testor
**applied**
- so-help-me: *deōs testor* added as an alternative, glossed "I call the gods to witness, as heaven is my witness". Evidence: Ter. Hec. 3.5.26 *id testor deōs* and Cic. Caecin. 83 *ego omnēs hominēs deōsque testor* (L&S). The Cicero line is added as an example, and the L&S link to the sources. Table sense II → `so-help-me`.
- will-testament: *testor, testārī, testātus sum* added as an alternative, glossed "make a will". Evidence: Liv. 1.34.3 *immemor in testandō nepōtis dēcessisset* and Cic. Inv. 2.62 (L&S). The L&S link is added. Table sense I.B.2 → `will-testament`.
- witness: the *testor* term gains Ov. Pont. 4.15.11 *testēre licet* and Quint. 11.3.172 *quasi inclāmāret aut testārētur locūtus est* (L&S I.A), placed before the existing remark and Traupman 197.

**declined**
- (none)

**for Jack**
- (none)

### builder
- (none: no page-pickup notes for these words)

No record I changed was `reviewed`, so no review status was reset.

### Group G

## Group G: records acted on (2 December 2026)

Build `--out /tmp/site-G`: passes. `consonantal_j.py --check`: passes. `check_quantities.py`: 0 unexplained.

### arceō
**applied**
- keep-off: term now `arceō, arcēre, arcuī, arctum` (Lewis & Short's supine; matches the table's head). Added Sen. Ep. 8.5 (*vestis arceat frīgus*, copied from against) as an example of "keep out the cold".
- verify3 listed Ov. Met. 12.427. Left as it is: the only difference is Lewis & Short's bracketed *(dicta)*, which the rules leave out.

**declined**: none. **for Jack**: none.

### comitor
**applied**
- accompany: the comitor term gets Caes. BG 6.8 (*comitātī eōs ex cīvitāte excessērunt*) as classical prose evidence, ahead of Suetonius and Pliny.
- accompany: the example's source `Ter. Phorm. 1.2.36` is now `Ter. Ph. 1.2.36` (the style 43 other act-scene citations use).

**declined**
- Cic. Rep. 2.44 (*prospera fortūna comitāta est*). It shows the non-personal sense, and the record covers only the personal one. It is already the table's example for that sense.

**for Jack**: none.

### dēclārō
**applied**
- winner: new alternative term *victōrem dēclārāre*, with evidence and example Verg. A. 5.245 (Lewis & Short s.v. *dēclārō*). The table's sense I.B is linked to winner.
- opinion: new example *facere nōn potuī quīn tibi sententiam dēclārārem meam* (Cic. Fam. 6.13.1, Lewis & Short s.v. *possum*). It goes in as an example, not as a term (see declined).
- illustrate-explain: the dēclārō term had no evidence. Added Cic. Lael. 24 and Fam. 5.13.1 (Lewis & Short II).
- verify3 listed Cic. Fin. 2.13. Left as it is: the script cannot match the Greek ἡδονή (Lewis & Short has it in beta code), and the bracketed *(verbum)* is left out by rule.

**declined**
- *sententiam suam dēclārāre* as a term of opinion. Lewis & Short's *dēclārō* article does not have the phrase, so it went in as a quoted example instead.

**for Jack**: none.

### disputō
**applied**
- debate: new alternative term *disputō, disputāre, disputāvī, disputātum*, with evidence Cic. de Or. 1.158 (*dē omnī rē in contrāriās partēs*) and Caes. BC 1.67 (*disputātur in cōnsiliō*). The table's sense II is linked to debate.
- discuss: replaced the evidence line Cic. Rep. 1.10, a fragment without the verb, with Cic. N.D. 3.95 (*ea, quae disputāvī, disserere māluī quam jūdicāre*).

**declined**
- The note on N.D. 3, 40 fin. = 3.95 was only for information. Nothing to do.

**for Jack**: none.

### excidō (excido-cado)
**applied**
- fall-down: new alternative term *excidō, excidere, excidī*, "fall out (of the hand, a pocket), drop". Evidence: Cic. Pis. 9 fin. (*gladiī dē manibus excidērunt*) and Plaut. Bacch. 4.4.17 (*num quī nummī excidērunt, here, tibi*), both cited by Lewis & Short's own reference, with the mark. The Plautus line is also added as an example. The table's sense I.A is linked to fall-down.

**declined**
- The note on the file name was only for information.

**for Jack**
- on-the-tip-of-my-tongue: the composed example *Excidit mihi verbum* could first be heard as "a word slipped out (of my mouth)", which is sense II.A. A clearer version would be *Verbum mihi dē memoriā excidit*: Lewis & Short has *excidere dē memoriā*, Liv. 29.19. This is a matter of taste in a composed sentence, so I did not change it.

### extollō
**applied**
- lay-it-on-thick: new alternative term *in majus extollere*, with evidence Liv. 28.31 and Plin. Ep. 3.11.1 (Lewis & Short s.v. *extollō*) and Traupman 311. The table's sense "praise highly; exaggerate" is linked to it.
- build-up: added evidence to both terms. *extollō* gets the only citation Lewis & Short has for the sense (Plaut. Most. 1.2.41). *exstruō* gets Cic. Mil. 74 (*aedificium in aliēnō*) and Caes. BG 6.17.4 (*tumulōs*).

**declined**: none.

**for Jack**
- build-up: *extollō* is the recommended term, labelled classical. Lewis & Short gives the building sense (I.2) as ante- and post-classical only: one figurative line of Plautus and the Digest. *exstruō* is the classical verb and now has the classical evidence. Should *exstruō* lead, and should *extollō* be relabelled or dropped?
- lay-it-on-thick: should *in majus extollere* lead, ahead of the rare adjective *pūtidiusculus*? It is a phrase, as the headword is.
- The table's example Plaut. Most. 1.3.21 prints *vituperārier*. Lewis & Short has the misprint *virtuperarier*. I kept the correct form, against the brief's "exactly as Lewis & Short prints".

### fulgeō
**applied**
- lightning: the *fulget* term gets Cic. Div. 2.149 (*sī fulserit, sī tonuerit*), beside Traupman.

**declined**: none. **for Jack**: none.

### indulgeō
**applied**
- New entry spoil-child ("spoil", sense "a child: be too soft on"). No record had the sense: spoil goes to damage and to food gone off, and humour-someone is going along with someone.
  - Recommended: *indulgeō*, with Cic. Lael. 89 and Att. 9.9.2 (*nimis indulgenter*).
  - Alternatives: *dēlicātum habēre* (Plaut. Men. 1.2.10, Lewis & Short s.v. *dēlicātus*: "I have spoiled you"; also M-O s.v. spoil) and *indulgentia* (Cic. Fam. 10.23.4, *nimia indulgentia*).
  - Examples: Plautus, and Vives Exerc. 1 (*Adeōne es jam dēlicātus?*, from the loci collection, where it is checked against one transcription only).
  - The table's sense I.A is linked to it.

**declined**: none. **for Jack**: none.

### lūstrō
**applied**
- look-over: the form is now `lūstrō, lūstrāre, lūstrāvī, lūstrātum`, as explore has it. The gloss now reads "look over, survey (with the eyes); think over", where it used to mix II.B and II.D. Register *vōx plērumque poētica: Verg.*, since Lewis & Short marks II.D as poetic. Evidence: Verg. A. 8.153 and Cic. Off. 1.57.

**declined**
- The homograph *lustrō, lustrōnis* has no record. Nothing to do.

**for Jack**
- look-over: *lūstrō* is recommended for a sense Lewis & Short calls poetic. Prose has only Cic. Off. 1.57, and that use is figurative. Keep it as the leader?
- go-shopping: Traupman's *Per tabernās lūstrāvī* uses *lūstrō* intransitively with *per*. Lewis & Short has the verb only as transitive (*Aegyptum lūstrāvit*); the classical shape would be *tabernās lūstrāvī*. The example is already sourced to Traupman 378. Keep it, recast it, or add a classical one beside it?

### onerō
**applied**
- load: the recommended term had no gloss and no evidence, and its comment was "An ancient verb used for toy vehicles". Now:
  - gloss "load (a cart, a ship, an animal)";
  - evidence Caes. BG 5.1 (*ad celeritātem onerandī*) and Verg. G. 1.273–274;
  - comment on the construction (the vehicle as object, the load in the ablative; Plaut. Men. 25), in place of the old one.

**declined**
- The charge-battery note only confirms the record. Nothing to do.

**for Jack**: none.

### prōsequor
**applied**
- accompany: the *prōsequor* term gets Caes. BC 3.91 (*eum mīlitēs ēlēctī circiter CXX sunt prōsecūtī*) as prose evidence.

**declined**: none. **for Jack**: none.

### renovō
**applied**
- restore: new alternative term *renovō*, "do up (an old building), make new again", with Cic. N.D. 2.61 and Agr. 2.34. Linked to sense I.1.
- New entry renew ("take up again"). Recommended *renovō*, with evidence Cic. Fam. 12.28.2 (*societātem*), Liv. 34.31, and Caes. BG 3.2, and examples Verg. A. 2.3 and Cic. Quinct. 70. Linked to sense II.
- New entry refresh ("restore someone's strength").
  - Recommended *reficiō*, the natural leader (Caes. BG 7.32.1, Liv. 1.7.4).
  - Alternatives *recreō* (Caes. BC 3.74, Cic. Planc. 2) and *renovō* (Liv. 21.21, Quint. 1.3.9).
  - Three examples.
  - Linked to sense II.B.2.
  - Another group has meanwhile added the intransitive *sē reficere* to rest. refresh is the transitive sense, and it does not repeat their citations.

**declined**
- update: the note on the comment ("temples restored and fields ploughed afresh"). The comment is accurate; the fallow sense is a nuance, not an error.

**for Jack**
- rebuild: the recommended *ā fundāmentīs renovāre* is labelled classical but has no citation. Lewis & Short does not have *renovō* with *ā fundāmentīs*. Attested nearby: *villa ā fundāmentīs inchoāta* (Suet. Caes. 46), *ā fundāmentīs prōruere* (Liv. 26.13.16), and Vives's *ā fundāmentīs ērigere* (loci, Exerc. 12). Options:
  - relabel it as ours, though a coinage beside the attested *restituō* conflicts with the rule on coinages;
  - recommend *restituō* instead;
  - give the phrase as an example with its parts' sources.

### sistō
**applied**
- New entry stop-halt ("stop", sense "bring to a halt"). It answers stopping the car, a machine, or the bleeding.
  - Recommended *sistō*, with Liv. 1.12.5 (*fugam foedam siste*), Tac. A. 15.54 (*quibus sistitur sanguis*), and Traupman 215, 286.
  - Alternative *sustineō*, "rein in" (Caes. BG 4.33, Cic. Lael. 63).
  - The comment says the sense is not ante-Augustan.
  - Linked to sense III.B.
- stop-cease, *sistō* term: gloss "bring to a stop, check; put an end to", where it used to read "come to a stop; bring to a stop". Evidence Liv. 1.12.5 and Ov. Met. 14.803 (*pāce tamen sistī bellum placet*) beside Traupman 385. A comment says it is not the word for leaving off an activity or for halting oneself.
- active: Cic. Att. 10.16.6 changed in the evidence and in the example from *siste* to *sistās*, as Lewis & Short prints it. The English is now "(that) you present yourself to us in Greece fit and well".
- turn-off-tap, *aquam sistere*: evidence Verg. A. 4.489 and Ov. Am. 3.6.2. A comment says the phrase is classically used of rivers and that its use for a tap is ours. The term itself (house ruling *taps*) is untouched. Added the Lewis & Short link for *sisto*.

**declined**: none.

**for Jack**
- stop-cease: now that stop-halt exists, should *sistō* come out of stop-cease, whose sense is "cease, leave off"? It stays there for now, corrected.

### tingō
**applied**
- plunge: new alternative term `tingō (tinguō), tingere, tīnxī, tīnctum`, "dip, wet", with Ov. Met. 4.343 and Plin. NH 8.169. The Pliny passage is also added as an example. Linked to sense I.A.
- colour: the term's form now matches dye, `tingō (tinguō), …`. Evidence Ov. Met. 6.9 and Hor. C. 2.16.36 (as dye cites it) added beside Traupman 293.

**declined**: none. **for Jack**: none.

### builder
- No page-pickup notes in this group.


# The fourth pass: 91 more words

The last 82 verbs of the list and the first nine other words (among them *tum*, *nunc*, *tamen*, *bonus*, *vir*, *Deus*, and *pūblicus*). In all: 150 changes applied, 30 proposals or notes declined, 38 points left for Jack, and 7 notes for the builder.

## For Jack

- **prōnūntiō**: Table, sense "promise publicly": the example *praemia mīlitī* is cited as L&S cites it, "Liv. 2.20", with no section number. It was not checked against a text.
- **renūntiō**: cancel: is the composed *Volātum nostrum renūntiāvērunt* right? In L&S II the subject of *renūntiō* is always the party that withdraws from its own engagement (a guest, a host, an ally). Read like that, an airline cancelling its own flight still fits, but a stricter reading would not allow it. No replacement was drafted.
- **nectō**: knot: should the record have a verb term *nōdum nectere* beside the noun *nōdus*? Two of its examples already use it. A noun headword gets a noun answer, so I added nothing.
- **praetermittō**: exclude: should *praetermittō* stay in the record at all? Its sense, leaving something out in speech or writing, is covered by skip-leave-out, where it leads. I kept it and narrowed its gloss.
- **succurrō**: `data/senses/subeo.json` (line 69, not one of my words) still has the shortened sentence. It needs the same fix.
- **vir**: husband: should *vir* lead instead of *marītus*? L&S marks *vir* "husband" as "very freq." (comedy, Cicero, Livy), and *marītus* at present rests on Traupman alone.
- **vir**: man: Cic. Tusc. 2.34 follows the loci table, *hoc puerī possunt, virī nōn poterunt?*, where L&S prints *pueri hoc possunt, viri non potuerunt?*. Cicero's text was not checked here, so it is unchanged.
- **tamen**: deny-refuse: whether *abnuō* should rank higher. I kept it below *negō*, *dēnegō*, and *recūsō*, as the brief asks.
- **tamen**: deus sum (be-in-seventh-heaven) and per deōs (please) are short sayings given as terms. Check that you want them as headwords on word pages.
- **attineō**: concern-matter, Plaut. Pers. 497: the record reads *Istae quid ad mē?*, and Lewis & Short (Pers. 4.3.27) prints *Hae quid ad me?* The record cites by the play's line, so it presumably follows Leo. I could not check that edition here.
- **commūtō**: cycle and revolution translate Rep. 1.45 differently. Both are accurate, so I left the two as they are.
- **dīdūcō**: The Ars Poetica is cited four ways across the data: "Hor. Ars" 58 times, "Hor. AP" 28, "Hor. A. P." 17, and "Hor. A.P." 6. Choosing one is a house-style decision across many records. The note took "A. P." to be the majority, but it is not.
- **dīdūcō**: The table's example for sense 3 is cited Cic. Inv. 1.109, from Lewis & Short's "Inv. 1, 55 fin.". I could not check the section in an edition here.
- **ērubēscō**: embarrass: should *ērubēscō* leave this transitive record now that it stands under im-ashamed? I left it in place with the new comment.
- **exsolvō**: pay-off: the comment cites *exsolvite istum* (Plaut. Bacch. 862). Lewis & Short's Bacchides citation for "set free" is *jube sīs mē exsolvī cito* (4.8.16 sq.). The comment's words need checking against an edition.
- **nunc**: Terence's Heauton Timorumenos is cited both "Heaut." (154 times) and "Haut." (87 times) across the records. Making it uniform is a house-style decision.
- **pūrgō**: The table's Cels. 2.12 is cited by chapter only, as Lewis & Short gives it. I could not check the section here.
- **tum**: therefore: its `also` has "then (in that case)", but none of its terms is the *tum* of an apodosis (*sī …, tum …*). Either drop the alias, or add *tum* (Lewis & Short I.A.3.g, II.M) as a term. The drafter did not propose it.
- **antecēdō**: *in antecessum* (*dare, accipere*) "in advance": should it go in as a term or an entry (pay in advance)? It is post-Augustan: Sen. Ep. 118, Sen. Ben. 4.32, Flor. (L&S s.v. antecēdō, P.a. 2). No record has it. ahead-in-time is about foresight (*prōspiciō*).
- **bonus**: *bonā veniā* "by your leave, if I may": should there be an entry (with your permission, if I may say so)? Sources: Ter. Ph. 2.3.31, Cic. Leg. 3.34 *bonā tuā veniā dīxerim*, Liv. 7.41.3 (L&S I.B.2.k.α). No record has it.
- **coquō**: enjoy-your-meal: Cic. Att. 13.52.1 *bene coctō et condītō, sermōne bonō*. The record reads it as food and talk. L&S (coquō III.A) treats it as Lucilius and takes *coctō, condītō* with *sermōne* ("well-digested talk"). This needs a commentary, which I can't check here.
- **intercēdō**: intervention: "Cic. Leg. 3.8" for *nisi mihi levissimus tribūnus plēbis intercessisset* copies L&S's "Leg. 3, 8". I couldn't reach a text of De Legibus to check whether that is a chapter or a section, or whether the work is right.
- **pōtō**: its-on-me: I couldn't reach the Oxford text of the Adelphoe. If the house text of Terence reads otherwise at line 117, re-quote from it.
- **adigo**: swear-oath: Liv. 21.1.4 *jūre jūrandō adāctum* ("made to swear") is filed under taking an oath, under *jūs jūrandum*. The term's comment already says that *jūre jūrandō adigere* means making someone swear, so I left it. Moving it to swear-in is your call.
- **capesso**: take-in-hand: the bracketed perfect *capessiī*. L&S gives *-iī* (citing Tac. A. 12.30, Diomedes, and Charisius) "but apparently erroneously", and attests *capessīvī* (Sall. H. 3.68, Tac. A. 15.49). Should it be dropped from the dictionary form here and in the sense table, or kept with a note?
- **decurro**: Caes. BC 1.5.3: L&S prints *… S. C.*, and I wrote the abbreviation out as *senātūs cōnsultum*. That is the sense, but I did not check it against an edition, because no texts can be reached here.
- **discutio**: The example *quod rem tōtam discusseram* is cited "Cic. Q. fr. 2.12", L&S's book and letter only. The letter's number (old or modern numbering) and the section need checking against a text, which cannot be reached here.
- **exclamo**: The sense-table example cited Cic. Rep. 1.29 (L&S "1, 17", the chapter). The section number needs confirming against a text. `verify3` listed this example only because L&S's bracketed gloss *(geometricas formas)* is left out, which the drafting rules allow, so the Latin is unchanged.
- **interpono**: Caes. BG 4.9 (L&S "4, 9, fin.") and BG 1.42 are cited by chapter only. The sections need a text.
- **mano**: Liv. 2.49 has no section number in L&S. It is unchecked.
- **cieō**: disappear gives *vēnātor citus nōn intellēxit sēque ē cōnspectū abstulit* as Phaedr. App. 28.7–10, and range-reach gives the same line as Phaedr. App. 28.10. The loci collection cites 28, 7–10 for the whole passage from *quaesō, bubulce* to *abstulit*, so the line is the end of that passage, probably 28.9–10 in Müller's numbering. I could not read Müller's text here (no network access to Perseus or the Latin Library), so both are left as they are.
- **cieō**: move-game (a noun record: *mōtus*, *tractus*, both modern from Morgan–Owens): Lewis & Short s.v. *cieō* I.A has *calcem ciēre*, "make a move" in a board game, Plaut. Poen. 4.2.86. It occurs once and is a verb phrase. It could be a classical alternative ("make a move") or go in the comment. That is a matter of taste, so nothing was added.
- **conciliō**: the record's `sense` is "with charm or soft words". *conciliō* also covers winning people over with money and favours. The record may want a wider sense line, or a note that this term goes beyond it.
- **dēnūntiō**: verify3 lists the table's example from Cic. Fam. 11.25, *ut ad tē scrīberem*, because Lewis & Short prints "ad to". That is a misprint, so the example keeps *ad tē*. Copying the dictionary's misprint word for word would be wrong.
- **implicō**: Sense 6 of the table (*implicātus*, intricate) stays on implicō's table while complex has *implicātus* as its own recommended term. Whether to move it once *implicātus* has a table of its own is a structural choice.
- **natō**: float-on-water still has a standing-note source line ("Pliny and Cato checked against the Perseus Latin texts and the Latinitas loci collections"). The builder accepts it, but it reads like the kind of line "Sources are citations" excludes. I did not touch it.
- **praeficiō**: mayor: *praefectus urbī* (recommended) has the period `modern`, though its comment calls it a classical title (Lewis & Short s.v. *praeficiō* II.B: Varro in Gellius, Tacitus, Suetonius). Under the rulings on classical words used of modern things (*mendum*; *aestimātor, statiō, sellula, cubus*) it might be `classical`, with the gloss "prefect of the city: mayor". But records.md says that whether those rulings reach words stretched further has not been asked, and the prefect of Rome is a long way from a town mayor. So this is his decision.
- **resolvō**: untie: resolvō is the only term and is recommended, but Lewis & Short says "not freq. till after the Aug. per.". *solvō* is the classical word for loosing bonds, reins, and letters (L&S *solvō* I.A.1.a–b: Ter. And. 5.4.52 *jubē solvī*, Cic. Verr. 2.5.11 *ad pālum adligātī repente solūtī sunt*, Nep. Hann. 11.3). Should *solvō* lead, with resolvō as an alternative? I did not change the order, since this would displace the recommended term.

## For the builder

- **vir**: astō: drive (Plaut. Men. 865 *jam adstitī in currum*) and eavesdrop (Ter. Ph. *accessī, adstitī …*): *adstitī* is also the perfect of *assistō*. The Plautus line, with *in* + acc., is *assistō*, so the page for *astō* should not pick it up.
- **vir**: vir: the page for *vir* should not pick up forms of *vīs* (*vīribus, vīrium*) or of *Quirītēs*.
- **tamen**: largior: the word page should not pick up the reasonable record's *pōtus largius aequō* (Hor. Ep. 2.2.215). *largius* is the comparative adverb of *largus*.
- **tum**: in-exchange-for: Tac. Ann. 4.18 spells the word *exolvī*. The page for *exsolvō* will not pick it up unless that spelling is mapped to *exsolvō*.
- **vāstō**: none. No note in group D is a page-pickup note.
- **velo**: (none: no page-pickup notes in group E)
- **Noticed in passing (not in my notes)**: (none: no page-pickup notes among group F's words)

## What each group did

### Group A

## Group A: proposals and editor's notes applied (2 December 2026)

Build `scripts/build.py --out /tmp/site-A` passes; `consonantal_j.py --check` passes; `check_quantities.py`: 0 unexplained. `verify3.py` reports nothing now for any of the 16 words. Nothing committed.

### prōnūntiō
**Applied**
- announce: added `prōnūntiō, prōnūntiāre, prōnūntiāvī, prōnūntiātum` (alternative, classical, "announce publicly, proclaim, give out"), with evidence Caes. BG 5.34 and Cic. Fam. 5.12.8 (both L&S I.A), a comment that sets it apart from *nūntiō*, the example Caes. BG 5.34, and an L&S source line. Sense 1 of the table → `announce`.
- pronounce: added Quint. 1.5.60 *Castorem mediā syllabā prōductā* (L&S II.C, the "pronounce a word" sense) to the evidence, ahead of the Cicero line (which is II.A, "deliver").

**Declined**: none.

**For Jack**
- Table, sense "promise publicly": the example *praemia mīlitī* is cited as L&S cites it, "Liv. 2.20", with no section number. It was not checked against a text.

### renūntiō
**Applied**
- announce: added `renūntiō, renūntiāre, renūntiāvī, renūntiātum` (alternative, "report back, bring back word"), with evidence Plaut. Bacch. 4.2.10 *abī et renūntiā* and Caes. BG 4.21 (both L&S I.A/B), the example Caes. BG 4.32, and an L&S source line. Sense 1 of the table → `announce`.
- cancel: added Sen. Suas. 2.12 *prandium renūntiāssem* (L&S II) to the term's evidence.

**Declined**: none.

**For Jack**
- cancel: is the composed *Volātum nostrum renūntiāvērunt* right? In L&S II the subject of *renūntiō* is always the party that withdraws from its own engagement (a guest, a host, an ally). Read like that, an airline cancelling its own flight still fits, but a stricter reading would not allow it. No replacement was drafted.

### astō
Nothing to apply. **Builder**: listed below.

### circumspiciō
Nothing in the notes.

### congerō
**Applied**
- pile-up: added evidence to the *congerō* term: Ter. Eun. 2.3.18 *in cellulam patris penum omnem congerēbam* and Cic. Div. 1.78 *Midae dormientī formīcae in ōs trīticī grāna congessērunt* (both L&S I.b).

**Declined**
- The homograph *congerō, congerōnis* m. "thief" (Plautus only) is not a daily word, so no record.

### dēsistō
**Applied**
- stop-cease: added `dēsistō, dēsistere, dēstitī, dēstitum` (alternative, "leave off, stop (doing something)", with the infinitive or ablative), with evidence Cic. Tusc. 1.117 and Caes. BG 6.2 (L&S II.B, + inf.), the example Cic. Fam. 5.11.1 (as the table and grateful.json have it), and an L&S source line. Sense 2 of the table → `stop-cease`.
- abandon-plan: added the missing supine, so the form is now `dēsistō, dēsistere, dēstitī, dēstitum` (L&S "stĭti, stĭtum").
- stop-it: added Plaut. Ps. 1.5.81 *dēsiste; rēctē ego rem meam sapiō* (L&S, absolute use) to the evidence of *Dēsiste!*, which until now had only Traupman.

**Declined**: none.

### ēdīcō
**Applied**
- proclaim: added Cic. Verr. 2.2.27 *ēdīxit, sēsē jūdicium injūriārum nōn datūrum* (L&S I.A, acc. and inf.) to the evidence, and added it as an example ("he gave public notice that he would not grant an action for personal injury"). The bare "Liv. 10.36" line is still there; it supports *ēdictō, ut*.

### explōrō
**Applied**
- investigate: added `explōrō, explōrāre, explōrāvī, explōrātum` (alternative, "look into, find out, check", with an object or an indirect question), with evidence Cic. Att. 6.8.5 *explōrā rem tōtam* and Liv. 37.28.6 *explōrāns quid hostēs agerent* (L&S), the example *explōrā rem tōtam*, and an L&S source line. Sense 1 of the table → `investigate` (beside `explore`).
- know: added the term `mihi explōrātum est` (alternative, "I am certain, I know for sure"), with evidence Cic. Fam. 2.16.6 (L&S) and Cic. Sen. 67, a comment on *explōrātum habeō*, the example Sen. 67 (copied from stupid.json), and an L&S source line. **know was reviewed by Jack. It is now set back to draft, 2026-12-02, by Jack.** Sense 4 of the table → `know`.

### indignor
**Applied**
- take-it-hard: added `indignor, indignārī, indignātus sum` (alternative, "resent, be indignant at (as unfair)"), with evidence Caes. BG 7.19.4 and Sulp. in Cic. Fam. 4.5.4 (L&S I.A), a comment on the constructions and on how it differs from *aegrē ferre*, the example Fam. 4.5.4, and an L&S source line. Sense 1 of the table → `take-it-hard` (beside `indignant`).
- indignant: the *indignor* term now has the same two evidence lines and a comment on its constructions (acc., *quod*, *sī*, acc. and inf.).

### irrumpō
Nothing in the notes.

### nectō
**Applied**
- tie: replaced the evidence line "Liv. 8.28" (in L&S that passage is I.B, debt-bondage) with Verg. A. 4.239 *(nectere) pedibus tālāria* (L&S I.A).

**For Jack**
- knot: should the record have a verb term *nōdum nectere* beside the noun *nōdus*? Two of its examples already use it. A noun headword gets a noun answer, so I added nothing.

### perfundō
**Applied**
- drench: added the evidence Cic. Verr. 2.1.67 *aquā ferventī Philodamus perfunditur* (L&S I). The name is left unmarked, as L&S prints it.
- drench: changed the English of Verg. G. 3.445–446 to "So the shepherds dip the whole flock in fresh streams."
- Table, sense 2: the example is now *Venāfrānō … piscem perfundere*, "to pour Venafran (oil) over a fish" (Juv. 5.86). The gap stands where L&S has its bracketed *(oleo)*.

### praetermittō
**Applied**
- exclude: the gloss is now "leave out, omit (in speaking or writing)", and the comment adds that the word is not used of shutting a person out or ruling a thing out (see skip).
- ignore: the gloss is now "overlook, let pass; neglect (a duty)" (L&S I.B.1, I.B.3), and Ter. Ad. 1.1.26 *dō, praetermittō* (L&S) has been added to the evidence.

**For Jack**
- exclude: should *praetermittō* stay in the record at all? Its sense, leaving something out in speech or writing, is covered by skip-leave-out, where it leads. I kept it and narrowed its gloss.

### salūtō
**Applied**
- say-hello: added the term `salūtāre aliquem nostrīs verbīs` (alternative, "greet someone for me"), with evidence Curius in Cic. Fam. 7.29.2 *Tīrōnemque meum salūtā nostrīs verbīs* (L&S II.A). Its comment notes that *meīs* or *nostrīs verbīs* means "from me", and quotes *Dionȳsius tē omnēsque vōs salūtat* (Cic. Att. 4.11.2). Also added the example Fam. 7.29.2 and an L&S source line. Sense 2 of the table → `say-hello`. I wrote the term as the attested *nostrīs verbīs* phrase, not the proposal's *salūtā eum meīs verbīs*.

### succurrō
**Applied**
- help: replaced the evidence line "Lewis & Short s.v. succurrō II" (the wrong division) with Cic. de Or. 1.169 *ut labōrantibus succurrat* (L&S I.B).
- risk and undergo: the shortened Rosc. Am. 31 sentence now reads as L&S prints it, *licet undique omnēs in mē terrōrēs perīculaque impendeant omnia, succurram atque subībō*: in risk's example, in undergo's example, and in the evidence of undergo's *subeō* term. The English is now "though every terror and every danger hang over me on every side, I will meet them and take them on".

**For Jack / coordinator**
- `data/senses/subeo.json` (line 69, not one of my words) still has the shortened sentence. It needs the same fix.

### vir
**Applied**
- husband: added `vir, virī m.` (alternative, classical), with evidence Cic. Tusc. 3.31 and Liv. 1.48 (L&S II.A), a comment ("very common … *vir meus*"), the example Plaut. Men. 704 (copied from how-soon), and an L&S source line. Sense 2 of the table → `husband`.
- keep-a-stiff-upper-lip: added the term `Virum tē praebē!` (alternative, "be a man! pull yourself together!"), with evidence Cic. Fam. 5.18.1 *tē ōrō, tē colligās virumque praebeās* (L&S II.C), the same passage as an example, and an L&S source line. Sense 4 of the table → `keep-a-stiff-upper-lip`. The imperative is our wording of Cicero's subjunctive phrase, like the record's leading term.

**For Jack**
- husband: should *vir* lead instead of *marītus*? L&S marks *vir* "husband" as "very freq." (comedy, Cicero, Livy), and *marītus* at present rests on Traupman alone.
- man: Cic. Tusc. 2.34 follows the loci table, *hoc puerī possunt, virī nōn poterunt?*, where L&S prints *pueri hoc possunt, viri non potuerunt?*. Cicero's text was not checked here, so it is unchanged.

### Builder
- astō: drive (Plaut. Men. 865 *jam adstitī in currum*) and eavesdrop (Ter. Ph. *accessī, adstitī …*): *adstitī* is also the perfect of *assistō*. The Plautus line, with *in* + acc., is *assistō*, so the page for *astō* should not pick it up.
- vir: the page for *vir* should not pick up forms of *vīs* (*vīribus, vīrium*) or of *Quirītēs*.

### Group B

## Group B: what was applied

Build (`build.py --out /tmp/site-B`) passes; `consonantal_j.py --check` passes; `check_quantities.py`: 0 unexplained. All records touched were drafts already, so no review status changed.

### abnuō
**Applied**
- deny-refuse: added `abnuō, abnuere, abnuī, abnuitum (abnūtum)` as an alternative ("refuse, turn down, say no to"; aliquid alicui). Evidence: Cic. Fat. 3 and Cic. Fin. 2.3 (Lewis & Short). The comment notes the pairing with *recūsō* and that Cicero gives it only a general object. Example: Cic. Fat. 3. Added an L&S link. The sense table's sense 2 now has `concepts: ["deny-refuse"]`.
- nod: the term now carries the supine, `abnuō, abnuere, abnuī, abnuitum (abnūtum)` (L&S *ŭĭtum* or *ūtum*). It now matches the sense table's head and the new term. The bracketed second supine follows *extendō … extentum (extēnsum)*.

**Declined**: none. **For Jack**: none.

### alloquor
**Applied**
- Sense table, sense 2: the example's source is now Liv. 10.35.8 (Lewis & Short). I found the section in the Perseus text of Livy (Weissenborn), where *adloquendosque* stands in §8.

### attendō
**Applied**
- thrifty: added `attentus, attenta, attentum` as an alternative ("careful with money, close (of a householder)").
  - Evidence: Cic. Quinct. 11, *pater familiās et prūdēns et attentus*, read in the Perseus text (L&S's "Quinct. 3" is the chapter, and Perseus prints *pater familias* as two words). Also Cic. Fam. 9.16.7, *quaesticulus tē faciēbat attentiōrem* (Lewis & Short).
  - Example: *attentiōrēs sumus ad rem omnēs quam sat est*, Ter. Ad. 5.3.48 (Lewis & Short). It is line 835 in Parry; I kept L&S's numbering because the Oxford line can differ by one.
  - Added a sources line, "Cicero, *Pro Quinctio* 11.", and an L&S link.
- The sense table is unchanged: *attentus* is a note there, not a sense.

### cohibeō
**Applied**
- abstain: added `manūs cohibēre (ab aliquā rē)` as an alternative ("keep one's hands off (something)").
  - Evidence: Plaut. Trin. 4.3.12 (Lewis & Short), and Cic. Imp. Pomp. 66, read in the Latin Library text (§66): *ab aurō gāzāque rēgiā manūs, oculōs, animum cohibēre*.
  - Example: *quī ab aurō gāzāque rēgiā manūs, oculōs, animum cohibēre possit*.
  - Added a sources line and an L&S link. The sense table's sense 4 (II.B.2) has `concepts: ["abstain"]`.
- hiccup: took ": a herbal remedy" out of the English of Plin. NH 20.196.
- verify3 listed Cic. N.D. 2.35 because L&S prints the bracket "(universa natura)". Our Latin rightly leaves the bracket out, so I left it alone.

### cōnsentiō
**Applied**
- consistent-with: added `cōnsentiō, cōnsentīre, cōnsēnsī, cōnsēnsum` as an alternative ("agree, match, square (with)"; cum + abl. or dat.).
  - Evidence: Caes. BC 1.19 and Cic. Part. Or. 32 (Lewis & Short).
  - Example: Caes. BC 1.19, *cum vultus Domitiī cum ōrātiōne nōn cōnsentīret*. Added an L&S link.
  - The sense table's sense 4 (II.B) has the concept.
- agree: added the classical example Cic. Lael. 86 (Lewis & Short), *dē amīcitiae ūtilitāte omnēs ūnō ōre cōnsentiunt*, beside the two Traupman sentences.
- unite: no action. The note says our Livy wording is right and asks that it stay.

### Deus
**Applied**
- please: added `per deōs` as an alternative ("for heaven's sake (pressing a request)"). Evidence: Cic. Att. 16.6.3 and Off. 2.2 (Lewis & Short). Example: Att. 16.6.3, copied from pay-off. Added an L&S link. The sense table's sense 5 (I.B.2, oaths) has the concept.
- be-in-seventh-heaven: added `deus sum` as an alternative ("I'm in heaven! (at good news)"; register *vōx cōmica: Plaut., Ter.*). Evidence: Ter. Hec. 5.4.3 and Plaut. Curc. 1.3.11 (Lewis & Short). Example: *deus sum, sī hoc ita est*. Added an L&S link. The sense table's sense 6 (II) has the concept.
- god: added the classical evidence Cic. Rab. Perd. 5, *ab Jove cēterīsque dīs deābusque immortālibus* (Lewis & Short). The comment now also gives the genitive *deōrum/deum* and the dative *dīs* (*deīs* mostly after Augustus, per L&S).

### ēmineō
**Applied**
- Tusc. 5.65 in sphere, notice, and the sense table: the English is now "a little column rising only slightly above the brambles".
- Sense table, sense 3: added the example *Dēmosthenēs ūnus ēminet inter omnēs in omnī genere dīcendī*, Cic. Or. 104 (Lewis & Short). Section 104, the end of chapter 29, comes from the Latin Library text.

### expugnō
No notes; verify3 found nothing.

### ingerō
**Applied**
- abuse-insults: added `convīcia ingerere (+ dat.)` as an alternative ("hurl abuse at").
  - Evidence: Hor. S. 1.5.11–12, *puerīs convīcia nautae ingerere*, read in the Latin Library text. Also Tac. A. 1.39, *contumēliās* (Lewis & Short s.v. *ingerō*).
  - Example: *tum puerī nautīs, puerīs convīcia nautae ingerere*.
  - Added a sources line and an L&S link. The sense table's sense 3 (II.A) has the concept.
- take-medicine: added the evidence Plin. NH 31.40, *aquā frīgidā ingestā sistitur sanguis* (Lewis & Short). The comment now says that classically the verb is to give or pour in a dose, and that "take" is the 19th-century medical use. The period stays modern. Added an L&S link.
- The ablative-absolute note needed no action: the sense table already writes *aquā frīgidā ingestā*.

### largior
**Applied**
- give-generously: the evidence for Quint. 1.2.14 now quotes the passage: *sōl ūniversīs idem lūcis largītur* (Lewis & Short).

### nūdō
**Applied**
- expose-danger: Caesar (BG 2.6, Latin Library) reads *murusque defensoribus nudatus est*, so the record's order was Caesar's, not L&S's. The evidence is now *mūrusque dēfēnsōribus nūdātus est*, without the "(Lewis & Short)" mark.

### permisceō
**Applied**
- mix: added the evidence Cato Agr. 75, *ōvum ūnum additō et ūnā permiscētō bene*, checked in the Latin Library text and loci-cato.

### pūblicus
**Applied**
- inside: added `pūblicō carēre` as an alternative ("not go out, stay indoors"). The grammar uses the lexicon's form *careō, carēre, caruī, caritūrus*.
  - Evidence: Cic. Mil. 18 and Tac. A. 3.3, *abstinēre pūblicō* (Lewis & Short s.v. *pūblicus*).
  - Example: Cic. Verr. 2.5.92, *in pūblicō esse nōn audet, inclūdit sē domī* (Lewis & Short).
  - Added an L&S link. The sense table's sense 4 (II.2.b) has the concept.
- public: added the classical evidence Cic. Mur. 76, *pūblica magnificentia* (Lewis & Short), before Traupman 366.

**Declined**
- national (L&S's older chapter number for BG 6.13.4): our citation is right, so nothing to do.
- The two translations of Ov. Met. 6.349–351 in general and nature-world: harmless, as the note says.

verify3 listed Verr. 2.3.105 because L&S prints a bracket inside the passage. Our Latin leaves it out, so it is correct as it stands.

### satiō
**Declined**
- New entry "can't get enough of": declined because it is the same as satisfy-need, which already has *satiō* and the Phaedrus example. Instead I added "can't get enough of" and "never tire of" to satisfy-need's `also`, and the example *satiārī dēlectātiōne nōn possum*, Cic. Sen. 52 (Lewis & Short). The sense table already lists satisfy-need.
- The noun *satiō, satiōnis* has no record: no action, as the note says.

**Applied**
- quality-grade: the English of Phaedr. 4.9.8–9 now matches satisfy-need ("I can't get enough of it").

### tamen
**Applied**
- however-no-matter-how: the example's source Mart. 13.81 is now 13.81.1–2, as in despite.
- after-all needed nothing; the note confirms it.

### For Jack (all groups' words)
- deny-refuse: whether *abnuō* should rank higher. I kept it below *negō*, *dēnegō*, and *recūsō*, as the brief asks.
- deus sum (be-in-seventh-heaven) and per deōs (please) are short sayings given as terms. Check that you want them as headwords on word pages.

### Builder
- largior: the word page should not pick up the reasonable record's *pōtus largius aequō* (Hor. Ep. 2.2.215). *largius* is the comparative adverb of *largus*.

### Group C

## Group C: proposals and editor's notes applied

### abrumpō
**Applied**
- depth: the English of Liv. 21.36.2 now reads like recent's: "had been broken away by a recent landslide to a depth of nearly a thousand feet". The passive keeps *recentī lāpsū terrae* as the cause. The example in the sense table (P. a. A) has the same wording now.

**Declined**
- none.

**For Jack**
- none.

### ambulō
**Applied**
- where-are-you-off-to: added `Quō ambulās tū?` (alternative, classical, evidence Plaut. Amph. 341, quoted as where-to quotes it; the comment says that *ambulō* here just means "go"). Added a Lewis & Short line for *ambulō*. Table sense I.C now lists where-are-you-off-to. The proposal said where-to, but the phrase record "where are you off to?" is the exact sense, and where-to is an adverb record that already has the line as an example.
- walk-verb: the comment cited "*ambulātum īre* (Cic. Leg. 1.14, as Lewis & Short reads it)". That passage is the impersonal *cum satis erit (de)ambulātum*, not the supine with *īre* (Lewis & Short s.vv. *spatium*, *deambulō*). It now cites Plaut. Mil. 251–252 *abiit ambulātum* (Lewis & Short I.B; the line is quoted under occupy-busy).
- goodbye: in Plaut. Merc. 2.2.55, *Bene ambulātō* is now "Safe journey", not "Have a good walk". That matches Lewis & Short I.C and safe-journey.

**Declined**
- none.

**For Jack**
- none.

### attineō
**Applied**
- pointless: added `nihil attinet (+ inf.)` (alternative, classical, "there is no point (in doing), it is no use"). Evidence: Cic. Fam. 4.7.3 and Liv. 23.3.13 (Lewis & Short II.B.3). The comment says that Latin uses a verb here, and gives *quid attinet …?* (Hor. Epod. 4.17). Example: Cic. Fam. 4.7.3, copied from the sense table. Added a Lewis & Short line. Table sense II.B.3 now lists pointless.

**Declined**
- none.

**For Jack**
- concern-matter, Plaut. Pers. 497: the record reads *Istae quid ad mē?*, and Lewis & Short (Pers. 4.3.27) prints *Hae quid ad me?* The record cites by the play's line, so it presumably follows Leo. I could not check that edition here.

### commūtō
**Applied**
- trade-exchange: added *commūtō, commūtāre, commūtāvī, commūtātum* (alternative, classical, "exchange, swap (one thing for another)"). Evidence: Cic. Off. 1.39 *captīvōs* and Plaut. Trin. 1.2.21 *vīn' conmūtēmus?* (Lewis & Short II.A.1, II.A.5). The comment covers the construction and exchanging prisoners. Example: *vīn' conmūtēmus? Tuam ego dūcam et tū meam?*, copied from the table. Added a Lewis & Short line. Table sense II.A.2–5 now lists trade-exchange.
- cycle: Cic. Rep. 1.45 now reads *circumitūs* like revolution. Lewis & Short s.v. *circuitus* names Rep. 1.29.45 as a place for the form *circumitus*.
- snap-ones-fingers: the Latin and English of Plaut. Mil. 206 are now identical to position-posture's and the table's: lower case, no final stop, typographic apostrophe.

**Declined**
- none.

**For Jack**
- cycle and revolution translate Rep. 1.45 differently. Both are accurate, so I left the two as they are.

### cōnsurgō
No proposals or notes, and verify3 reports nothing. No change.

### dīdūcō
**Applied**
- none.

**Declined**
- curtain: the note only warns about the composed example. Nothing to do while *dīdūcō* is not a term there.

**For Jack**
- The Ars Poetica is cited four ways across the data: "Hor. Ars" 58 times, "Hor. AP" 28, "Hor. A. P." 17, and "Hor. A.P." 6. Choosing one is a house-style decision across many records. The note took "A. P." to be the majority, but it is not.
- The table's example for sense 3 is cited Cic. Inv. 1.109, from Lewis & Short's "Inv. 1, 55 fin.". I could not check the section in an edition here.

### ērubēscō
**Applied**
- im-ashamed: added *ērubēscō, ērubēscere, ērubuī* (alternative, classical, "blush, be ashamed (to do something)"). Evidence: Cic. N.D. 1.111 and Liv. 10.8 (Lewis & Short I.B.a–b). The comment says that the infinitive construction is post-Augustan. Example: Liv. 10.8 *nōlī ērubēscere collēgam habēre*, from the table. Added a Lewis & Short line, and dropped a duplicate *pudeō* source line (logeion.org beside logeion.uchicago.edu). Table senses I.B.a and I.B.b now list im-ashamed.
- blush: the bare evidence "Cic." is now Cic. Fam. 5.12.1 *epistula enim nōn ērubēscit*, checked in the Cicero letters loci file.
- embarrass: added a comment to the term saying that it is intransitive ("to blush, to be embarrassed oneself, not to embarrass someone"), pointing to I'm ashamed.

**Declined**
- Cic. Leg. 1.50: no record cites it.

**For Jack**
- embarrass: should *ērubēscō* leave this transitive record now that it stands under im-ashamed? I left it in place with the new comment.

### exsolvō
**Applied**
- none.

**Declined**
- none.

**For Jack**
- pay-off: the comment cites *exsolvite istum* (Plaut. Bacch. 862). Lewis & Short's Bacchides citation for "set free" is *jube sīs mē exsolvī cito* (4.8.16 sq.). The comment's words need checking against an edition.

### īnserō
**Applied**
- put-into: added the "put in" verb *īnserō, īnserere, īnseruī, īnsertum* (alternative, classical, "put in, insert, thread"; grammar line *in* + acc. or the dative). Evidence: Cic. Verr. 2.4.37 *collum in laqueum* and Caes. BG 3.14 *falcēs longuriīs* (Lewis & Short s.v. *īnserō* 2). The comment separates it from *īnserō, īnsēvī, īnsitum*, "graft". Example: Quint. 2.20.3, copied from needle. Added "put in" and "insert" to `also`, put-between and graft to `related`, and a Lewis & Short line. The word now has its own dictionary form, so the builder can tell the two verbs apart. The many examples of the "insert" verb (battery, bead, needle, and others) no longer have only the grafting verb to fall to. I added it to an existing record rather than writing a new one: put-into is the same sense. The table `insero.json` is the grafting verb's, so it gets no concepts.

**Declined**
- graft: the note confirms that the record is correct. No change.

**For Jack**
- none.

### lavō
**Applied**
- wash: added Cic. de Or. 2.246 *manūs lavā* (Lewis & Short) as evidence before Traupman. The comment now says what Lewis & Short says: classical prose uses *lautus* and the supine *lavātum*; *lōtus* is later (Petronius, Pliny); *lavere* is ante-classical and poetic.

**Declined**
- pollution and stain, Cato Agr. 65.1 *lavātō* against Lewis & Short's *lavitō*: the Cato loci file, checked against its edition, has *lavātō*. The records follow it.

**For Jack**
- none.

### nunc
**Applied**
- as-things-stand (new entry, phrase, sermo): *ut nunc est* is the recommended term, classical. Evidence: Cic. Att. 12.29.1 (Lewis & Short I.C.1) and Hor. S. 1.9.5. Examples: Cic. Att. 12.29.1 (from the table) and Hor. S. 1.9.4–5 *quid agis, dulcissime rērum? — suāviter, ut nunc est* (Horace loci file). Related: now. Table sense I.C.1–3 now lists it.
- deaf: Ter. Heaut. 222 now reads *nae* like fall-on-deaf-ears and Lewis & Short s.v. *surdus*. The English is corrected to "he little knows how deaf a man he is telling his tale to now"; the old rendering misread *quam*.
- verify3: the table's Att. 12.29.1 is listed only because Lewis & Short's bracketed *(causae)* is left out, as the table rules require. No change.

**Declined**
- sometimes / *nunc … nunc*: the drafter proposed no change. *tum … tum* went in instead (see *tum*).

**For Jack**
- Terence's Heauton Timorumenos is cited both "Heaut." (154 times) and "Haut." (87 times) across the records. Making it uniform is a house-style decision.

### permoveō
**Applied**
- influence: added *permoveō, permovēre, permōvī, permōtum* (alternative, classical, "sway, win over, prevail on"). Evidence: Caes. BC 3.9 *pollicitātiōnibus* (Lewis & Short) and Caes. BG 1.3.1. The comment covers the ablative of means. Added a Lewis & Short line. The record's Caesar example already illustrates it. Table sense 2 (II.A) now lists influence.
- move-deeply: the gloss now reads "move deeply, rouse; prevail upon". The literal "stir thoroughly" is very rare (Lewis & Short I). The bare evidence Cic. Verr. 2.3.144 now carries Lewis & Short's quotation.

**Declined**
- influence, Caes. BG 1.3.1 *et* against Lewis & Short's *atque*: the record cites the text, not Lewis & Short. It is right as it stands.

**For Jack**
- none.

### pūrgō
**Applied**
- period-menstruation: *purgātiō mēnstrua* is now *pūrgātiō mēnstrua*, as every other record writes the family.

**Declined**
- none.

**For Jack**
- The table's Cels. 2.12 is cited by chapter only, as Lewis & Short gives it. I could not check the section here.

### sortior
**Applied**
- draw-lots: added the adverb *sortītō* (alternative, classical, "by lot"). Evidence: Cic. Verr. 2.2.126 *sacerdōtem sortītō capere* and Suet. Aug. 30 (Lewis & Short, at the end of *sortior*). It answers "decide by lot" in `also`. No table concept was added: in the table, *sortītō* stands under "other", which takes no concepts.

**Declined**
- none.

**For Jack**
- none.

### tum
**Applied**
- sometimes: added `tum … tum` (alternative, classical, "sometimes … sometimes, now … now"). Evidence: Cic. Ac. 2.134 and Plaut. Truc. 1.1.17 (Lewis & Short I.C.2.b). The comment gives its distribution: frequent in Cicero, not in Caesar, rare in Livy. Example: Cic. Ac. 2.134, from the table. Added a Lewis & Short line. Table sense I.C.2.b–g now lists sometimes.
- then-next: Cic. Rep. 1.18 *Tum Scīpiō ē cubiculō est ēgressus* (Lewis & Short I.B.1.a) now stands as evidence before Verg. G. 4.187, a plainer instance of "then, next".

**Declined**
- then-at-that-time: the note confirms that the comment on *tunc* is right. No change.

**For Jack**
- therefore: its `also` has "then (in that case)", but none of its terms is the *tum* of an apodosis (*sī …, tum …*). Either drop the alias, or add *tum* (Lewis & Short I.A.3.g, II.M) as a term. The drafter did not propose it.

### Builder
- in-exchange-for: Tac. Ann. 4.18 spells the word *exolvī*. The page for *exsolvō* will not pick it up unless that spelling is mapped to *exsolvō*.

Build (`--out /tmp/site-C`), `consonantal_j.py --check`, and `check_quantities.py` (0 unexplained) all pass.

### Group D

## Group D: proposals and editor's notes acted on (2 December 2026)

The build (`--out /tmp/site-D`) passes, `consonantal_j.py --check` passes, and `check_quantities.py` reports 0 unexplained. I ran `verify3.py` on all 15 words. It listed only intercēdō sense 1 (see below), and that one now rests on the edition. No record I changed was `reviewed`, so I reset no review states. I wrote one new record, `hear-prayer`. Where a passage is described as "read in the text", I read it in the Perseus canonical-latinLit texts (Leo's Plautus, Parry's Terence, Purser's letters, Rice Holmes's Caesar, Livy) or in the Latin Library's text (CLTK mirror) on 2 December 2026. Quotations read that way are cited by the edition's section and carry no Lewis & Short mark.

### abscondō
**Applied**
- hide-conceal: abscondō evidence changed from Cic. Rosc. Am. 41 to 121. L&S gives chapter 41; I read the passage in the text, where it is §121.
**Declined**
- none
**For Jack**
- none

### antecēdō
**Applied**
- table sense 1: Caes. BG 7.35 changed to 7.35.6, read in the text (the words agree). L&S mark dropped.
**Declined**
- Cic. Sen. 64 translated two ways (each, leadership): no change. Each English fits its own record: "each" shows *quisque*, and "first say" shows *prīncipātus*.
- Cels. 1.2: section not checked. I found no Celsus text here, so the chapter and the L&S mark stay.
**For Jack**
- *in antecessum* (*dare, accipere*) "in advance": should it go in as a term or an entry (pay in advance)? It is post-Augustan: Sen. Ep. 118, Sen. Ben. 4.32, Flor. (L&S s.v. antecēdō, P.a. 2). No record has it. ahead-in-time is about foresight (*prōspiciō*).

### bonus
**Applied**
- positive-optimistic: added *spē bonā esse* (alternative, classical). Evidence: Cic. Fam. 12.28.2 *ego sum spē bonā* (read in Purser, where it is §2; L&S has §3) and Fam. 12.11.2 *optimā spē* (L&S). The comment sets it against *bonō animō esse*. Added the Fam. 12.28.2 example, the L&S bonus link, and Fam. 12.28.2 on the Cicero line. Table sense 3 linked.
- interpretation: added *in bonam partem accipere* (alternative, classical). Evidence: Cic. Rosc. Am. 45 *quaesō, Erucī, ut hoc in bonam partem accipiās*, read in the text (L&S leaves out *Erucī*), and Att. 10.3a.2 *in optimam partem id accipere* (L&S). Added the full Rosc. Am. 45 sentence as an example, "take it in good part" under `also`, and the L&S bonus link. Table sense 5 linked.
- table sense 3 example: Cic. Fam. 12.28.3 (L&S) changed to Fam. 12.28.2 (Purser).
- encourage-hearten: Plaut. Asin. 638 changed to 638c in the evidence and the example, to agree with cheer-up and not. Leo numbers the line 638c.
**Declined**
- god-forbid, *Bona verba (quaesō)!* glossed "words of good omen": no change. The note itself calls this the usual reading, and the evidence (Ter. And. 204) rests on the text, not on L&S.
- the noun *bonum* records: none needed, by the note itself.
**For Jack**
- *bonā veniā* "by your leave, if I may": should there be an entry (with your permission, if I may say so)? Sources: Ter. Ph. 2.3.31, Cic. Leg. 3.34 *bonā tuā veniā dīxerim*, Liv. 7.41.3 (L&S I.B.2.k.α). No record has it.

### compellō
**Applied**
- force-compel: added Cic. Fam. 1.9.21 *in hunc sēnsum compellor injūriīs* (L&S) as the first evidence line of compellō. It shows the construction with *in*. Purser's text reads *in hunc sēnsum et alliciar beneficiīs hominum et compellar injūriīs*; I kept L&S's wording, marked as L&S, as the table does.
**Declined**
- the homograph note: no action needed.
**For Jack**
- none

### coquō
**Applied**
- cook: coquō's gloss changed to "cook: boil, bake, roast". Evidence added: Nep. Cim. 4.3 *cottīdiē sīc cēna eī coquēbātur* and Cic. Tusc. 5.98 *quī illa coxerat* (both L&S), ahead of the Traupman lines. Added the Nep. Cim. 4.3 example.
**Declined**
- none
**For Jack**
- enjoy-your-meal: Cic. Att. 13.52.1 *bene coctō et condītō, sermōne bonō*. The record reads it as food and talk. L&S (coquō III.A) treats it as Lucilius and takes *coctō, condītō* with *sermōne* ("well-digested talk"). This needs a commentary, which I can't check here.

### discernō
No proposals or notes; verify3 clean.

### exaudiō
**Applied**
- new record `hear-prayer`: "hear (a prayer: listen to it and grant it)", verb, domain ecclesia. exaudiō is recommended (classical). Evidence: Ov. M. 13.856 and Verg. A. 11.157 (L&S II.B), and Vulg. Ps. 142 (143), 1 *Domine, exaudī ōrātiōnem meam* (the text of the Psalmī collection, Clementine). The comment covers the liturgical *exaudī nōs* and the everyday sense. Examples: Ps. 142 (143), 1 in full, and Ov. M. 13.856. Related: pray, prayer, hear, amen. Table sense 2 linked. I made *exaudiō* the term rather than *precēs exaudīre*, which is a plain combination.
- hear: the Epid. citations now agree. I read the passage in Leo: it is line 239, and the text has *exaudībam*, not L&S's *exaudiēbam*. The evidence now reads "Plaut. Epid. 239: *nec satis exaudībam*". The example now reads *nec satis exaudībam, nec sermōnis fallēbar tamen, quae loquerentur*, "Plaut. Epid. 239–240", with no L&S mark. Table sense 1 example copied from the record.
**Declined**
- none
**For Jack**
- none

### exstruō
**Applied**
- pile-up: added exstruō (alternative, classical; "pile up, stack; load (a table with food)"). Evidence: Cic. Att. 2.2.2 *magnum acervum Dicaearchī mihi ante pedēs exstrūxeram*, read in the text, and Tusc. 5.62 *mēnsae conquīsītissimīs epulīs exstruēbantur* (L&S). Added the Att. 2.2.2 example and the L&S link. Table sense 1 linked.
- build-up: exstruō's comment now reads "Use it where a perfect is needed (*exstrūximus*, “we raised the walls”), since *extollō* has none."
**Declined**
- none
**For Jack**
- none

### intercēdō
**Applied**
- pass-of-time: added intercēdō (alternative, classical; "pass, go by (of the time between two events)"). Evidence: Liv. 2.64.8 *intercessēre paucī diēs*, read in the text, and Cic. Clu. 72 *ūnus et alter diēs intercesserat*, as couple-a-few has it. The comment gives *vix annus intercesserat, cum …* (De Or. 2.21, L&S). Added the Liv. 2.64.8 example and the L&S link. Table sense 3 linked.
- table sense 1 (from verify3): *silvae palūdēsque intercēdēbant*. L&S prints *sylvae*; Rice Holmes's text has *silvae*, so the citation is now Caes. BG 5.52.1 with no L&S mark. verify3 still lists it because it checks only L&S and the records.
- table sense 5: Cic. Fam. 1.7 changed to Fam. 1.7.4, after reading Purser. The wording is still L&S's paraphrase (*dē reductiōne rēgis*; the text has *dē eā*), so the L&S mark stays.
- factor: the English of Caes. BC 1.21.1 is now "because in war great reverses often come about through small factors" (it was "turn on").
**Declined**
- none
**For Jack**
- intervention: "Cic. Leg. 3.8" for *nisi mihi levissimus tribūnus plēbis intercessisset* copies L&S's "Leg. 3, 8". I couldn't reach a text of De Legibus to check whether that is a chapter or a section, or whether the work is right.

### laxō
**Applied**
- relax: added *animum laxāre* (alternative, classical; with *ā/ab*). Evidence: Liv. 32.5.2 *ab adsiduīs labōribus itinerum pugnārumque laxāverat animum*, read in the text in the edition's spelling, and Cic. De Or. 3.230 *ā contentiōne disputātiōnis animōs cūramque laxēmus* (L&S). Added the De Or. 3.230 example and the L&S links for relaxo and laxo. Table sense 4 linked.
- relax: *animum relaxāre* changed from period modern to classical. Evidence added: Cic. Off. 1.122 (L&S) and Phaedr. 3 prol. 13 *animum relaxēs* (the record's own example).
- relax: *sē ex labōre relaxāre* changed from modern to classical. Evidence added: Cic. Fam. 7.1.5 *occupātiōnēs meās. quibus sī mē relaxārō*, read in the text, and Leg. 1.11 (L&S). Added a comment that Cicero puts what one rests from in the bare ablative or with *ā*.
- unfasten: laxō evidence: added Nep. Paus. 4 *vincula epistolae laxāvit* (L&S).
**Declined**
- the same citation on unbutton: undoing a letter's fastening is not unbuttoning.
**For Jack**
- none

### operiō
**Applied**
- cover: operiō evidence: added Cic. Sen. 34 *capite opertō esse* and Nep. Hann. 9.3 *summās amphorās aurō et argentō* (both L&S).
- wrap-up-warm: *sē bene operīre* changed from period modern to classical. Evidence added: Cels. 3.7 *aeger multā veste operiendus est* and Quint. 11.3.141 *operīrī umerum cum tōtō jugulō* (both L&S). The Traupman lines stay.
- on-top-of: "Cato, Agr. 76" changed to "Cato Agr. 76".
**Declined**
- none
**For Jack**
- none

### pōtō
**Applied**
- drunk: added *bene pōtus* (alternative, classical). Evidence: Cic. Fam. 7.22 *etsī domum bene pōtus sērōque redieram*, read in the text, and Mil. 56 *pōtī, ōscitantis ducis* (L&S). The comment points to Horace's *pōtus largius aequō* under reasonable. Added the Fam. 7.22 example and the L&S link. Table sense 5 linked.
- its-on-me: Ter. Ad. 117 corrected to *obsōnat, pōtat, olet unguenta; dē meō* in the evidence and the example, with new English. This is Parry's text, read in Perseus, and agrees with L&S. *scortātur* and the question mark have no support in either.
**Declined**
- none
**For Jack**
- its-on-me: I couldn't reach the Oxford text of the Adelphoe. If the house text of Terence reads otherwise at line 117, re-quote from it.

### relēgō
**Applied**
- send-off: gave *ā campō (lūsōriō) relēgāre* the gloss "send (a player) off the field".
**Declined**
- the file-name note: no action needed.
**For Jack**
- none

### stupeō
**Applied**
- amaze: removed the stupeō evidence line Ter. And. 2.1.4, which is about a mind numbed by worry. In its place: Hor. S. 1.4.28 *stupet Albius aere* and Cic. Rep. 6.18 *quae cum intuērer stupēns* (both L&S). Prud. Cath. 7.130 stays.
**Declined**
- none
**For Jack**
- none

### vāstō
**Applied**
- plunder: vāstō's gloss is now "lay waste, ravage (an enemy’s land)". The evidence Liv. 3.32.2 and Cic. N.D. 2.99 (L&S sense I, "leave desolate") is replaced by Caes. BG 5.19.2 *cum equitātus noster līberius praedandī vāstandīque causā sē in agrōs ējēcerat* and BG 1.11.3 *paene in cōnspectū exercitūs nostrī agrī vāstārī*, both read in the text. A comment gives the first sense, with Liv. 3.32.2; I read it in the text, and the land lies waste from famine and plague. The example *vāstātī agrī sunt* ("the fields were laid waste") is replaced by the BG 5.19.2 sentence.
**Declined**
- Cic. Sest. 53: already in the records' style; nothing to do.
**For Jack**
- none

### builder
- none. No note in group D is a page-pickup note.

### Group E

## Group E: proposals and editor's notes applied

Build `python3 scripts/build.py --out /tmp/site-E` passed; `consonantal_j.py --check` passed. `verify3.py` listed one example (exclamo, below); all the other words had 0. No record I touched was `reviewed`, so no review state changed.

### adigo
**Applied**
- youre-killing-me: new alternative term *Adigis mē ad īnsāniam.* ("you’re driving me mad"), evidence Ter. Ad. 1.2.31 (Lewis & Short s.v. *adigō*), with that line as an example and the adigo L&S link added to sources. senses/adigo sense 3 (II.A) now lists `youre-killing-me`.
- drive-to: the second evidence line, Cic. Top. 43 (the legal *adigere arbitrum*), replaced by Ter. Ad. 1.2.31 *tū, homō, adigis mē ad īnsāniam* (Lewis & Short), which shows the "force to" of the gloss.

**Declined**
- (none)

**For Jack**
- swear-oath: Liv. 21.1.4 *jūre jūrandō adāctum* ("made to swear") is filed under taking an oath, under *jūs jūrandum*. The term's comment already says that *jūre jūrandō adigere* means making someone swear, so I left it. Moving it to swear-in is your call.

### aro
**Applied**
- wasting-your-time: new alternative *lītus arāre* ("plough the shore: labour in vain"), register *vōx poētica: Ov., Juv.*, evidence Ov. H. 5.116 and Tr. 5.4.48 (Lewis & Short s.v. *arō*), with the Ovid line as an example and the aro L&S link added to sources. senses/aro sense 3 (I.B.4) now lists it.

**Declined / For Jack**
- (none)

### capesso
**Applied**
- politics: new alternative *rem pūblicam capessere* ("go into politics"), evidence Nep. Them. 2.1 (quoted, as the record's own example has it), Cic. Sest. 14, and Sall. C. 52.5 (Lewis & Short s.v. *capessō*). The comment says it is a verb phrase and gives L&S's contrast with *accēdere ad rem pūblicam*. senses/capesso sense 4 (II.A) now lists `politics`.
- take-in-hand: added evidence for the main sense (II.A): Verg. A. 1.77 *jussa*, carry out orders, and Liv. 1.25.7 *fugam*, take to flight (Lewis & Short).

**Declined**
- war: the note itself says no change is needed.

**For Jack**
- take-in-hand: the bracketed perfect *capessiī*. L&S gives *-iī* (citing Tac. A. 12.30, Diomedes, and Charisius) "but apparently erroneously", and attests *capessīvī* (Sall. H. 3.68, Tac. A. 15.49). Should it be dropped from the dictionary form here and in the sense table, or kept with a note?

### compello-compellare
- No action. Both notes are information only (the call-phone comment is already right; the file naming is explained).

### decurro
**Applied**
- resort-to: new alternative *dēcurrō, dēcurrere, dēcucurrī (dēcurrī), dēcursum* ("resort to, fall back on"; *ad* + acc., often impersonal passive). The dictionary form is the one run-down uses. Evidence: Cic. Quint. 15 and Hor. C. 3.29.59 (Lewis & Short). Example: Caes. BC 1.5.3 *dēcurritur ad illud extrēmum atque ultimum senātūs cōnsultum* (Lewis & Short). The decurro L&S link is added to sources. senses/decurro sense 5 now lists `resort-to`.

**For Jack**
- Caes. BC 1.5.3: L&S prints *… S. C.*, and I wrote the abbreviation out as *senātūs cōnsultum*. That is the sense, but I did not check it against an edition, because no texts can be reached here.

### discutio
**For Jack**
- The example *quod rem tōtam discusseram* is cited "Cic. Q. fr. 2.12", L&S's book and letter only. The letter's number (old or modern numbering) and the section need checking against a text, which cannot be reached here.

### exclamo
**Applied**
- stadium: the example *ut in stadiō cursōrēs exclāmant*, marked "(Lewis & Short)", becomes *in stadiō cursōrēs exclāmant*, as L&S prints it, with the English adjusted.
- shout: the evidence line for Cic. Tusc. 2.56 had the L&S mark before the quotation; it now stands at the end, in the records' style.

**For Jack**
- The sense-table example cited Cic. Rep. 1.29 (L&S "1, 17", the chapter). The section number needs confirming against a text. `verify3` listed this example only because L&S's bracketed gloss *(geometricas formas)* is left out, which the drafting rules allow, so the Latin is unchanged.

### flagito
- Nothing to do.

### interpono
**Applied**
- word-promise: new alternative *fidem interpōnere* ("pledge one’s word, vouch"; *in* + acc.), evidence Caes. BG 5.36.2 and Cic. Rosc. Am. 114 (Lewis & Short s.v. *interpōnō*). The Cicero line is added as an example and the interpono L&S link to sources. senses/interpono sense 5 now lists `word-promise`.
- put-between: the gloss "bring in, interpose" is now "insert (words); let (time) pass; put forward (a pretext)".

**Declined**
- Cic. Lael. 3: the note only records the conversion from L&S's chapter to the section. No action.

**For Jack**
- Caes. BG 4.9 (L&S "4, 9, fin.") and BG 1.42 are cited by chapter only. The sections need a text.

### mano
**Applied**
- spread-news: added the verb itself, *mānō, mānāre, mānāvī, mānātum* ("of a rumour or news: spread, get about"), as an alternative, not the proposal's phrase *mānat rūmor*, so that the word has its full dictionary form. Evidence: Liv. 2.49 *mānat tōtā urbe rūmor* and Cic. Phil. 4.15 *cum trīstis ā Mutinā fāma mānāret* (Lewis & Short). The Livy line is added as an example and the mano L&S link to sources. senses/mano sense 3 now lists `spread-news`.

**Declined**
- Etymology (de Vaan against L&S's *\*mad-no*): no record or table shows an etymology, so there is nothing to change now.

**For Jack**
- Liv. 2.49 has no section number in L&S. It is unchecked.

### pando
**Applied**
- raisin: the evidence now has Plaut. Poen. 1.2.99 *ūva passa pendilis* and Col. 12.39.4 (Lewis & Short s.v. *pandō*) before Traupman 72. The pando L&S link is added to sources.

**Declined**
- The other three notes (the first-conjugation *pandō* skipped, the Pliny citation style, Liv. 21.37 merged into one "other" item) are information only.

### praecipito
**Applied**
- throw-headlong: added evidence for the intransitive "rush, fall headlong": Cic. ND 1.90 *praecipitāre istuc quidem est, nōn dēscendere* and Cic. Leg. 2.6 *Fībrēnus … statim praecipitat in Līrem* (Lewis & Short). The quantities are L&S's *Fībrēnus* and *Līris*.

### relego-relegere
- Nothing to do.

### subdo
**Applied**
- turn-down-the-heat: new alternative *ignem subdere* ("put on the heat, light the fire under the pot"; grammar line as for the record's other verbs), evidence Cato Agr. 105 *ignem subditō* (as the record already quotes it), Cato Agr. 38.4, and Cic. ND 2.27 (Lewis & Short s.v. *subdō*). It is placed before *ignem subdūcere*. senses/subdo sense 1 now lists `turn-down-the-heat`.
- put-under: "kindle (feelings)" added to the gloss (L&S I.B, as the record's Quintilian example shows).

### velo
**Applied**
- senses/velo, sense 3 example: "Sen. Phaed. 721" becomes "Sen. Phaedr. 721", the abbreviation the records already use (keep-your-own-secret: Sen. Phaedr. 876).

### builder
- (none: no page-pickup notes in group E)

### Group F

## Group F: what was done with the sense-table notes

Build `scripts/build.py --out /tmp/site-F` passed; `consonantal_j.py --check` passed; `check_quantities.py`: 0 unexplained. `verify3.py` was run for all fifteen words: only one example is listed (dēnūntiō, see below).

### aedificō
**applied**
- build: the aedificō term had only Traupman as evidence. Added Cato Agr. 3.1 *aedificāre diū cōgitāre oportet* (Lewis & Short) and Cic. Q. fr. 2.4.2 *domus utrīusque nostrum aedificātur strēnuē* (the record's own example).
- build: the example from Cic. Q. fr. 2.4.2 now reads *utrīusque* (it had *utriusque*), as in the record we.
- like-prep: the example's source is now "Vulg. Mt. 7.26" (it was "Mt. 7.26"), as in castles-in-the-air.
- castles-in-the-air: the comment now says that the image is the house built on sand in Vulg. Mt. 7.26 (the record's own example), and that we found no ancient source for the saying itself.

**declined**: none. **for Jack**: none.

### assūmō
**applied**
- adopt-take-up: added assūmō (adsūmō), assūmere, assūmpsī, assūmptum as an alternative, "take over, adopt (rites, a custom) from elsewhere", with evidence Cic. Balb. 55 *sacra Cereris adsūmpta dē Graeciā* (Lewis & Short), the same as an example, and an L&S link. Senses table sense 3: `adopt-take-up` added.
- take-to-oneself: Cic. Fam. 1.9.17 now has its quotation in the evidence (*neque mihi quicquam assūmpsī neque hodiē adsūmō*). Added two examples of the main senses: the same passage (claim), and Plin. Ep. 10.5.1 (*iātralīptēn assūmpsī*), copied from masseur.

**declined**: Plin. Ep. 7.21.3 (the bath) as a further example: two new examples were enough. **for Jack**: none.

### cieō
**applied**: none.

**declined**: none.

**for Jack**
- disappear gives *vēnātor citus nōn intellēxit sēque ē cōnspectū abstulit* as Phaedr. App. 28.7–10, and range-reach gives the same line as Phaedr. App. 28.10. The loci collection cites 28, 7–10 for the whole passage from *quaesō, bubulce* to *abstulit*, so the line is the end of that passage, probably 28.9–10 in Müller's numbering. I could not read Müller's text here (no network access to Perseus or the Latin Library), so both are left as they are.
- move-game (a noun record: *mōtus*, *tractus*, both modern from Morgan–Owens): Lewis & Short s.v. *cieō* I.A has *calcem ciēre*, "make a move" in a board game, Plaut. Poen. 4.2.86. It occurs once and is a verb phrase. It could be a classical alternative ("make a move") or go in the comment. That is a matter of taste, so nothing was added.

### conciliō
**applied**
- win-over: added conciliō, conciliāre, conciliāvī, conciliātum as an alternative, "win over, gain the goodwill of", with evidence Cic. Off. 2.17 *conciliāre animōs hominum* and Cic. Fam. 12.23.2 *quās sibi conciliāre pecūniā cōgitābat* (both Lewis & Short). The Fam. passage is also an example. A comment sets it apart from *dēleniō*, and an L&S link was added. Senses table sense 1: `win-over` added.

**declined**: none.

**for Jack**: the record's `sense` is "with charm or soft words". *conciliō* also covers winning people over with money and favours. The record may want a wider sense line, or a note that this term goes beyond it.

### dēnūntiō
**applied**
- warn: added dēnūntiō, dēnūntiāre, dēnūntiāvī, dēnūntiātum as an alternative, "give fair warning, tell someone firmly to do or not to do". Evidence: Liv. 8.30 *dictātor magistrō equitum dēnūntiāvit, ut sēsē locō tenēret* and Cic. Fam. 4.3 *monente et dēnūntiante tē* (both Lewis & Short). The Livy passage is also an example. Added a comment (stronger than *moneō*) and an L&S link. Senses table sense 2: `warn` added.
- announce: the second evidence line, Tac. Ann. 11.37, illustrated the sense "order". It is replaced by Cic. Quinct. 27 *Sex. Alfēnus dēnūntiat, sēsē prōcūrātōrem esse* (Lewis & Short). (Another agent has also added prōnūntiō and renūntiō to this record.)

**declined**
- Cic. Verr. 1.12 *ante dēnūntiō, abstineant*, which the proposal cited: Lewis & Short gives only chapter 12 "fin.", and I could not turn that into the section the records use, so I used Livy instead.

**for Jack**
- verify3 lists the table's example from Cic. Fam. 11.25, *ut ad tē scrīberem*, because Lewis & Short prints "ad to". That is a misprint, so the example keeps *ad tē*. Copying the dictionary's misprint word for word would be wrong.

### dissentiō
**applied**
- disagree: the evidence from Cic. de Or. 1.5 now reads *nōnnumquam* as one word, as Lewis & Short prints it (it had *nōn numquam*).

**declined**
- An example for sense 2 (open enmity): Lewis & Short cites Caes. BC 1.20.4, BG 5.29, 7.29.6, and Cic. Phil. 12.27 without quoting any of them, so there is no usable citation.

**for Jack**: none.

### exorior
**applied**
- break-out: added exorior, exorīrī, exortus sum as an alternative, "break out, spring up suddenly (of wars, quarrels, a rumour)". Evidence: Liv. 31.40.7 *tot bella repente aliīs ex locīs exorta sunt* and Verg. A. 12.583 *exoritur trepidōs inter discordia cīvēs* (both Lewis & Short). The Livy passage is also an example. Added an L&S link. Senses table sense 3: `break-out` added. This was done on the editor's note (there was no proposal): it is the word's commonest use, and the record is about exactly this.

**declined**
- The first note (rise-river: exorior is rightly an alternative) only confirms the record, so nothing was changed.
- Sunrise: *sōle ortō* and the plainer words already answer it.

**for Jack**: none.

### implicō
**applied**
- ill: added *morbō implicārī* as an alternative, "be taken ill". Evidence: Caes. BC 3.18.1 *graviōre morbō implicitus* and Liv. 3.2.1 *quiēs necessāria morbō implicitum exercitum tenuit* (Lewis & Short s.v. *implicō*). The grammar line says the participle *morbō implicitus* is the usual form. The comment notes *implicitus in morbum* (Livy, Nepos). Caes. BC 3.18.1 was added as an example, with an L&S link. Senses table sense 4: `ill` added.

**declined**: none.

**for Jack**
- Sense 6 of the table (*implicātus*, intricate) stays on implicō's table while complex has *implicātus* as its own recommended term. Whether to move it once *implicātus* has a table of its own is a structural choice.

### invehō
**applied**
- import: added Cic. Off. 2.76 *tantum in aerārium pecūniae invexit* (Lewis & Short) as the first evidence of the invehō term.

**declined**: none. **for Jack**: none.

### natō
**applied**
- float-on-water: the evidence "Cato, Agr. 88" and the example's source "Cato, <em>Agr.</em> 88" are now "Cato Agr. 88", as in the record or.
- swim: added Cic. Fam. 7.10.2 *quī neque in Ōceanō natāre voluerīs studiōsissimus homō natandī* (Lewis & Short) to the evidence (*voluerīs*: perfect subjunctive, long *ī*).

**declined**: none.

**for Jack**
- float-on-water still has a standing-note source line ("Pliny and Cato checked against the Perseus Latin texts and the Latinitas loci collections"). The builder accepts it, but it reads like the kind of line "Sources are citations" excludes. I did not touch it.

### percellō
No notes and no proposals.

### praeficiō
**applied**: none.

**declined**: none.

**for Jack**
- mayor: *praefectus urbī* (recommended) has the period `modern`, though its comment calls it a classical title (Lewis & Short s.v. *praeficiō* II.B: Varro in Gellius, Tacitus, Suetonius). Under the rulings on classical words used of modern things (*mendum*; *aestimātor, statiō, sellula, cubus*) it might be `classical`, with the gloss "prefect of the city: mayor". But records.md says that whether those rulings reach words stretched further has not been asked, and the prefect of Rome is a long way from a town mayor. So this is his decision.

### resolvō
**applied**
- untie: the evidence (Sen. Ep. 36.1 and Verg. A. 6.422, both L&S I.B.1, "enfeeble, stretch out") is replaced by I.A citations: Ov. Met. 1.382 *cīnctās vestēs* and Cels. 7.4.4 *nōdum* (Lewis & Short). The gloss is cut to "untie, unfasten, loosen". The only example (Sen. Ep. 36.1) is replaced by Col. 1.8.16 *quem suā sponte vīnxerit, nōn resolvat* (Lewis & Short).

**declined**: none.

**for Jack**
- untie: resolvō is the only term and is recommended, but Lewis & Short says "not freq. till after the Aug. per.". *solvō* is the classical word for loosing bonds, reins, and letters (L&S *solvō* I.A.1.a–b: Ter. And. 5.4.52 *jubē solvī*, Cic. Verr. 2.5.11 *ad pālum adligātī repente solūtī sunt*, Nep. Hann. 11.3). Should *solvō* lead, with resolvō as an alternative? I did not change the order, since this would displace the recommended term.

### subveniō
**applied**
- help: the term's dictionary form was "subveniō, subvenīre, subvēnī, subventum (+ dat.)". The "(+ dat.)" went into a new grammar line, "verb, fourth conjugation, with the dative", so the dictionary form matches the table's.

**declined**: none. **for Jack**: none.

### veneror
**applied**
- revere: the gloss is cut to "worship, revere, venerate"; "entreat reverently" (L&S II, chiefly Plautus and prayer formulas) does not answer the headword. The evidence Liv. 36.17.15 now has its quotation, *quīn omne hūmānum genus secundum deōs nōmen Rōmānum venerētur* (Lewis & Short).

**declined**: none. **for Jack**: none.

### Noticed in passing (not in my notes)
- strait-of-gibraltar: the term is written *fretum Gāditānum* but the example *fretum Gādītānum*. Lewis & Short (s.v. *Gādēs*) has *Gādītānus*, so the term is probably missing a macron. Left for its owner.

### builder
- (none: no page-pickup notes among group F's words)


# The fifth pass: 92 nouns, adjectives, and adverbs

The 92 most frequent of the words that are not verbs (*populus*, *bellum*, *corpus*, *pater*, *nōmen*, *rēx*, *urbs*, *vīta*, *domus*, *terra*, *virtūs*, *bene*, *semper*, …). In all: 121 changes applied, 30 proposals or notes declined, 21 points left for Jack, and 7 notes for the builder.

## For Jack

- **corpus**: corpse: should *corpus*, Caesar's and Livy's ordinary word for the bodies of the dead, lead over *cadāver*? L&S has *cadāver* also as a term of contempt. Left as an alternative, as the brief requires.
- **honor**: The unified form leads with *honor*, as L&S's headword does. If you prefer Cicero's *honōs* first, both records and the table must change together.
- **navis**: launch-boat lists "put out to sea" under also. That is really *solvere* (set-sail), not *dēdūcere*; I left the record alone.
- **navis**: in-the-same-boat rests on one letter of Cicero, a political image; keep it or drop it.
- **parvus**: childhood: should the plain *ā parvō* (Liv. 1.39 *puer in domō ā parvō ēductus*) and *ā parvīs* (Cic. Leg. 2.9) stand beside *ā parvulō*? This is a matter of taste, so I left it.
- **rex**: The chess, cards, and draughts king (king-game, checkmate) is filed under sense 4 (B.2, the "king" of a game). Should it instead be a sixth sense labelled modern?
- **umquam**: ever: add "than ever" and "ever before" to also (L&S II, Plaut. Epid. 1.1.63)? Not done: the record is reviewed by you, and a search nicety is not worth unreviewing it.
- **pater**: Cato Agr. 2.1 is spelt *paterfamiliās* in head-of-the-family (as Lewis & Short cites it s.v. *familia*) but *pater familiās* in greet (a full quotation). Which spelling to use for this passage depends on the edition, so I did not change either.
- **urbs**: go-into-town: the term `in urbem īre` rests on Ovid's *ībis in urbem*, where the city is Rome, and on Vergil's verbless *in urbem*. Lewis & Short's own articles have no instance of *in urbem īre* for going into town from the country.
- **deinde**: I could not check Cic. Agr. 3.11 against a text here. It is quoted as then-next quotes it, without the L&S mark.
- **miser**: Terence abbreviations: "Ter. Heaut." (50) beside "Ter. Haut." (39), and "Ter. Ph." (100) beside "Ter. Phorm." (6). Which form is the house's is your choice. "Ter. Andr." still stands in split-the-bill, i-want-a-word-with-you, and tear-weeping. Those records are not mine, so I did not touch them.
- **miser**: do-wrong cites Heaut. by act, scene, and line (L&S), while disappoint cites the same play by continuous line. Both styles are allowed; whether to unify them is for you.
- **scelus**: im-done-for, and the table's sense 2: the example writes *ubi illic est scelus, quī mē perdidit?* (Ter. And. 3.5.1, marked L&S), but L&S prints *quid* (evidently a misprint). Either cite it from an edition by its line (And. 607) and drop the mark, or keep the mark with a word that the Latin follows the edition. I could not read an edition here.
- **tam**: like-two-peas-in-a-pod: L&S cites the milk proverb as Plaut. Mil. 2.2.87 s.v. *tam* and as 2.2.85 s.v. *lac*; the record follows *lac*. Leo's line number would settle it, and I had no text of Plautus here.
- **vērus**: The De amicitia is cited "Cic. Amic." 125 times and "Cic. Lael." 126 times. Which one to use is a house-style choice.
- **cōpia**: access and available, `cōpiam facere`: the evidence quotes Ter. Ph. 113 as *sibi ut ejus faciat cōpiam*. Lewis & Short (Phorm. 1.2.63) prints *obsecrat, ut sibi ejus faciat copiam*. No edition of Terence could be reached here (no local text; the Perseids text failed to load), so the word order is unchecked. If the Oxford text has *ut sibi*, the two records should be changed to match.
- **mare**: I wrote *mare superum, inferum, nostrum* in lower case, as Lewis & Short and the along example do. The lexicon capitalises *mare Internum*. Say if these should be capitalised too.
- **mōs**: Whether Traupman's *in mōrem venīre* should leave the fashion record altogether. It is kept there for now, with the corrected English.
- **terra**: ground: whether `terra` should lead (or be recommended beside `solum` and `humus`) for everyday "on the ground", "pick it up off the ground". It went in as an alternative only, as the brief requires.
- **virtūs**: *Macte virtūte*: well-done-praise cites Cic. Att. 12.6.3, while congratulations and Lewis & Short both have 12.6.2. I could not check the Purser/Perseus sections here, so I kept each record's number and only changed the style.
- **virtūs**: guts-courage example: the table and the new example spell it *cottīdiānīs*, as Lewis & Short prints it; the house mostly writes *cotīdiānus*. Say which you want there.

## For the builder

- **For the coordinating session**: vita: the word page for *vīta* should not pick up words that merely contain the string (*vītō, invītō, invītus, cīvitās, gravitās*, the *-itās* nouns, *vītāmīnum, lēvīta, pītuīta, avītus, fortuītus, grātuītus*); *aqua vītae* (whisky) is a set phrase, not filed.
- **For the coordinating session**: domus: the word page for *domus* should not pick up *dominus, domina, dominor, dominium, dominātiō, domicilium, domō* "tame", *indomitus, abdōmen*, or *Dominus* in Christian phrases.
- **vultus**: urbs: the word page for *urbs* should not pick up words that only contain the string *urbi* (*turbō, turbidus, cucurbita, suburbia*, and others). *suburbia* is its own word.
- **verbum**: none in this group
- **vērus**: None of the notes for these words were page-pickup notes.
- **vetus**: vetus: the page for *vetus* should not use the recognize example Verg. A. 5.575–576 (*veterum parentum*) to illustrate either sense. L&S files it under I.A ("aged"); the record translates it "forebears".
- **Records changed**: terra: the word page for *terra* should not pick up *subterrāneus* and *mediterrāneus* (basement, metro, metro-train, inland, internal, mediterranean).

## What each group did

### Group A

## Group A: sense-table follow-ups applied (2 December 2026)

Build: `build.py --out /tmp/site-A` passes; `consonantal_j.py --check` passes; `standing_notes.py` clean. `verify3.py` listed two examples (corpus), both fixed. `check_quantities.py` reports one new unexplained disagreement, see "in-the-same-boat" under navis.

### amor
**Applied**
- darling: added `amor, amōris m.` (alternative, "the beloved, darling", chiefly pl. *amōrēs*), evidence Cic. Div. 1.36 and Cic. Att. 2.19 (L&S); example *amōrēs et dēliciae tuae* (Cic. Div. 1.36, L&S); L&S link. Entered under the lexicon's dictionary form, not as the proposed *amōrēs meī*, which L&S does not quote. Sense II.A now lists `darling`.

**Declined**: none. **For Jack**: none.

### oculus
**Applied**
- darling: added `ocule mī` (alternative, vōx cōmica), evidence Plaut. Curc. 203 (loci) and Plaut. Ps. 1.2.46 (L&S); example *Bene valē, ocule mī.* (Curc. 203); L&S link; Curculio 203 added to the Plautus source line. Sense "darling" lists `darling`.
- sleep-well: dropped the example *Bene valē, ocule mī.* (a farewell, nothing about sleep; it stands under goodbye) and the source line "Plautus, Curculio 203", now cited by nothing.
- goodbye: example source `Plaut. <em>Curc.</em> 203` changed to plain `Plaut. Curc. 203`.

**Declined**: none. **For Jack**: none.

### vita
**Applied**
- darling: added `mea vīta` (alternative), evidence Cic. Fam. 14.4.1 (quoted, in the loci) and Cic. Fam. 14.2.3, Plaut. Stich. 4.2.6 (L&S); example Cic. Fam. 14.4.1; L&S link. Sense II.D lists `darling`.

**Declined**
- Note on practical (*ad ūsum vītae pertinēns* filed under II.B): only a report of the filing, so nothing to do.

**For Jack**: none.

### corpus
**Applied**
- corpse: added `corpus, corporis n.` (alternative, "a dead body"), evidence Caes. BG 2.10; 2.27; Liv. 32.13.8 (L&S, which gives no quotation), with a comment setting it against *cadāver*; L&S link. Sense I.B.2 lists `corpse`.
- body: the editor's note was wrong. L&S does cite Juv. 10.356, s.v. *mēns* ("mens sana in corpore sano, Juv 10, 356"). Made the evidence exact: `Juv. 10.356: mēns sāna in corpore sānō (Lewis & Short s.v. mēns)`.
- frame: `corpus birotāle` keeps "LLH" and gains Caes. BC 1.54, *corpus* of the framework of boats (L&S s.v. *corpus*); L&S link.
- Table corpus: sense I.B.5 example → *quī līberum corpus … in servitūtem addīxissent* (L&S has "(sc. Virginiam)" there); sense II example → *quae … coalēscere in populī ūnīus corpus poterat* (L&S has "(multitudo)").

**Declined**: none.

**For Jack**
- corpse: should *corpus*, Caesar's and Livy's ordinary word for the bodies of the dead, lead over *cadāver*? L&S has *cadāver* also as a term of contempt. Left as an alternative, as the brief requires.

### domus
**Applied**
- family-wife-and-children: the term `domus, domūs f.` gets the gloss "one’s household, one’s family" and evidence Cic. Att. 4.12 *domus tē nostra tōta salūtat* and Liv. 3.32 (L&S II.B); L&S link added to sources.

**Declined**
- Note on manufacturer (*domus fabricātōria* filed under sense 1): only a report of the filing, so nothing to do.

**For Jack**: none.

### fortis
**Applied**
- olympic-games: example *sīc ut fortis equus* → *sīcut fortis equus* (L&S and the loci collection, Cic. Sen. 14, both read *sīcut*). English "like a brave horse" → "like a powerful horse" (L&S I, the physical sense, "a powerful horse").
- brave: `fortis, forte` gets the evidence Caes. BG 1.1.3 *hōrum omnium fortissimī sunt Belgae* (L&S). Comment "Brave and strong;" → "Brave; of bodily strength only rarely (Lewis & Short);".
- courageous: the same Caesar evidence added to `fortis, forte`.

**Declined**
- Plin. Ep. 4.1.7 in the table: checked against the Perseus text (Mynors), where *contingat modo tē fīliamque tuam fortēs invenīre* is §7 of 4.1. The citation is right and needs no change.

**For Jack**: none.

### honor
**Applied**
- honour: `honor (honōs), honōris m.` gets the evidence Cic. Tusc. 1.4 *honōs alit artēs* (L&S).
- office-public: dictionary form `honōs (honor), honōris m.` → `honor (honōs), honōris m.`, as in honour and in the sense table. The two heads would otherwise have split the word's page.

**Declined**
- office-public, Cic. Verr. 2.5.35: checked against the Perseus text (Peterson, OCT). It reads *ita quaestor sum factus ut mihi illum honōrem tum nōn sōlum datum, sed etiam crēditum et commissum putārem*, in §35, exactly as the record has it. L&S's wording is its own; no change.

**For Jack**
- The unified form leads with *honor*, as L&S's headword does. If you prefer Cicero's *honōs* first, both records and the table must change together.

### ira
**Applied**
- anger: evidence "Cic. Tusc. 4.21 (Lewis & Short)" now quotes L&S: *īra est libīdō poeniendī ejus quī videātur laesisse injūriā*.
- lover: `Ter. And. 3.3.23 … integrātiōst (Lewis & Short, s.v. amō)` (evidence and example) → `Ter. And. 555`, *amantium īrae amōris integrātiō est*, as in lovers-quarrels and the verified loci collection (And. 555).

**Declined**
- L&S's misplaced "acuere iram, id. ib. 12, 590": the citation is not used in the lexicon.

**For Jack**: none.

### mater
**Applied**
- mistress-of-the-house: added `māterfamiliās, mātrisfamiliās f.` (alternative, "the lady of the house"), modelled on *paterfamiliās* in head-of-the-family (grammar line, plural *mātrēs familiās*). Evidence: Cic. Cael. 32; Cic. Top. 14 *uxōris duae fōrmae: ūna mātrumfamiliās* (L&S s.v. *familia*). Also an L&S link, and head-of-the-family under related. Table sense "mistress of a household" lists the record.
- mother: `māter, mātris f.` gets the evidence Ter. Eun. 107 *Samia mihi māter fuit* (checked in the Perseus text, line 107) and Cic. Lael. 11 *dē pietāte in mātrem* (L&S).

**Declined**: none. **For Jack**: none.

### navis
**Applied**
- New record **set-sail** ("set sail", verb, vectura). Recommended `nāvem solvō, solvere, solvī, solūtum`, evidence Plaut. Merc. 1.1.91 and Caes. BG 4.36 (L&S s.v. *solvō* I.B.2.d). Alternative `solvō, solvere, solvī, solūtum` used with no object, evidence Cic. Fam. 16.9.2 and Cic. Off. 3.50 (L&S). Examples Cic. Fam. 16.9.2 and Plaut. Am. 1.1.259 (L&S). Related: launch-boat, boat-trip, departure, ship, sail. Table sense I lists it.
- New record **in-the-same-boat** ("in the same boat", phrase, sermo). Term `ūna nāvis est` with a genitive, evidence and example Cic. Fam. 12.25.5 *ūna nāvis est jam bonōrum omnium* (L&S s.v. *nāvis* II). Table sense II lists it.
- ship: `nāvis, nāvis f.` gets the evidence Cic. Sen. 72 *nāvem cōnstruere* and Caes. BG 4.28 *nāvēs lēnī ventō solvērunt* (L&S).

**Declined**: none.

**For Jack**
- launch-boat lists "put out to sea" under also. That is really *solvere* (set-sail), not *dēdūcere*; I left the record alone.
- in-the-same-boat rests on one letter of Cicero, a political image; keep it or drop it.

### parvus
**Applied**
- make-light-of: added `parvī facere` (alternative, "think little of, care little for"), with the grammar line "genitive of value: parvī facere, dūcere, pendere, aestimāre". Written without the proposed bracket "(dūcere, pendere)", because a comma inside the term would cut its head. Evidence Plaut. Mil. 4.8.41 and Cic. Fin. 2.24 (L&S); example *parvī ego illōs faciō* (L&S); L&S link. Table sense "slight, unimportant" lists it.
- young: `parvus, parva, parvum` gets the evidence Cic. Fin. 3.16 *salūtāria appetant parvī* and Cic. Leg. 2.9 *ā parvīs didicimus* (L&S).
- younger: `minor nātū` gets the evidence Cic. Lael. 32 *quī minor est nātū* (L&S s.v. *parvus*); L&S link.
- youngest: `minimus nātū` gets the evidence Cic. de Or. 2.58 *minimus nātū hōrum omnium* and Sall. Jug. 11.3 *quī minimus ex illīs erat* (L&S s.v. *parvus*); L&S link.

**Declined**: none.

**For Jack**
- childhood: should the plain *ā parvō* (Liv. 1.39 *puer in domō ā parvō ēductus*) and *ā parvīs* (Cic. Leg. 2.9) stand beside *ā parvulō*? This is a matter of taste, so I left it.

### poena
No proposals or notes.

### rex
**Declined**
- The homograph note (the cognomen *Rēx*) is a report, so nothing to do.
- Hor. Ep. 1.1.59–60 rendered differently in five records: each rendering suits its record. Not changed.

**For Jack**
- The chess, cards, and draughts king (king-game, checkmate) is filed under sense 4 (B.2, the "king" of a game). Should it instead be a sixth sense labelled modern?

### simul
**Applied**
- together: added `simul` (alternative, "together, at the same time, all at once"), evidence Cic. Inv. 2.14 and Ter. And. 3.2.31 (L&S), with a comment on *simul cum* = *ūnā cum*; example Cic. Lael. 67 *multōs modiōs salis simul … edendōs esse* (L&S); L&S link. Table sense 1 lists it.
- hold-my-hand: the example source "Plaut. Most. 332–333" → "332–333c", as in come-on and the loci collection.

**Declined**
- come-on: "332–333c" is not a stray letter. It is Leo's half-line 333c, as in the loci collection; left as it is.
- same: *simul* kept there for its also-name "at the same time".
- you-cant-have-it-both-ways: the record already cites Most. 791–792 by the line of the play, and its source line names Plautus's play. Which edition the line numbers follow is a standing matter ("How the sources were read"), not for a record. No change.

**For Jack**: none.

### umquam
**Applied**
- may-it-turn-out-well: example source "Verg. <em>Ecl.</em> 8, 7–8" → "Verg. E. 8.7–8". The English loses its usage note "(for waiting at the oven)" and reads "Will that day ever come?".

**Declined**: none.

**For Jack**
- ever: add "than ever" and "ever before" to also (L&S II, Plaut. Epid. 1.1.63)? Not done: the record is reviewed by you, and a search nicety is not worth unreviewing it.

### voluptas
No proposals or notes.

### For the coordinating session
- `check_quantities.py`: in-the-same-boat's *ūna* (the feminine of *ūnus* in *ūna nāvis*) is read as the adverb *ūnā*. `data/quantity-exceptions.json` needs `"ūna": "the feminine of ūnus (ūna nāvis), not the adverb ūnā"`. That file is outside what this brief lets me edit.

### Builder
- vita: the word page for *vīta* should not pick up words that merely contain the string (*vītō, invītō, invītus, cīvitās, gravitās*, the *-itās* nouns, *vītāmīnum, lēvīta, pītuīta, avītus, fortuītus, grātuītus*); *aqua vītae* (whisky) is a set phrase, not filed.
- domus: the word page for *domus* should not pick up *dominus, domina, dominor, dominium, dominātiō, domicilium, domō* "tame", *indomitus, abdōmen*, or *Dominus* in Christian phrases.

### Group B

## Group B: proposals and editor's notes applied (2 December 2026)

`scripts/build.py --out /tmp/site-B` passes. `consonantal_j.py --check` passes. `check_quantities.py` finds 1 unexplained disagreement, and it is not in any record touched here (`c/in-the-same-boat`, *ūna*). `verify3.py` reports 0 for all 16 words, before and after. Nothing committed.

Passages marked "read in Perseus" were checked in the Perseus `canonical-latinLit` texts: Leo's Plautus, Purser's Cicero letters, and Rice Holmes's Caesar. Those passages are cited by line or section, without the Lewis & Short mark.

### aciēs
**Applied**
- point-of-a-sword: added `aciēs, aciēī f.` (alternative, classical, "the cutting edge of a blade"), with evidence Cic. Verr. 2.5.113 *(aciēs) secūrium* and Verg. G. 2.365 *(aciēs) falcis* (both L&S I.A), a comment on how it differs from *mūcrō*, and an L&S source link. Lewis & Short gives only bare genitives, so the record has no example. Table sense 1 → `point-of-a-sword`.
- battle: added Caes. BG 7.29 *in aciē vincere* (L&S I.B.2.c) to the *aciēs* term, for its gloss "a pitched battle".

**Declined**
- The note that Verg. A. 2.333–334 uses *aciēs* of a line of blades: the note itself says the example is right for *mūcrō*, so nothing was changed.

**For Jack**: none.

### aqua
**Applied**
- stuck: added `mihi aqua haeret` (alternative, "I'm stuck, I'm at a loss (literally, the water stops for me)"), with evidence Cic. Off. 3.117 (L&S II.F) and Cic. Q. fr. 2.6.1. It has a comment on the water-clock, the example from Q. fr. 2.6.1 (copied from problem), and an L&S source link. Table sense 5 → `stuck`.
- water: added Plaut. Curc. 313 *Vīn' aquam?* (copied from want) as evidence, in front of Traupman.
- sprinkle: the example *adspersistī aquam*, "Plaut. Truc., quoted by L&S", is now the full line read in Perseus. The Latin is *Ah, aspersistī aquam. Jam rediit animus.* (Plaut. Truc. 366–367, Leo's spelling), and the English gives the figurative sense with the literal picture in brackets. A duplicate Lewis & Short *aspergo* source line (logeion.org) was removed.
- like-two-peas-in-a-pod: added the example *ex ūnō puteō similior numquam potis aqua aquāī sūmī quam haec est atque ista hospita*, read in Perseus as Plaut. Mil. 551–552. Lewis & Short cites the passage as "Mil. 1, 6, 70".

**Declined**: none. **For Jack**: none.

### bene
**Applied**
- thank-you: added `Bene facis.` (alternative, "thanks! that's kind of you", register *vōx sermōnis cotīdiānī: Plaut., Ter.; Cic.*). Evidence: Ter. Eun. 1.2.106, Plaut. Rud. 3.6.43, and Cic. Ac. 1.25 (all L&S I.A.2.f). It has a comment pointing to *Bene fēcistī* + *quod*, the example *Bene sānē facis, sed ēnītar ut Latīnē loquar* (Cic. Ac. 1.25, L&S), and an L&S *bene* source link. Table sense 6 → `thank-you`.
- very: added `bene` (alternative, "very, quite, well and truly (with an adjective or adverb)", with the same grammar line as well-adverb). Evidence: Cic. Att. 4.9.2 *bene māne haec scrīpsī* and Cic. Mur. 69 *bene magna caterva* (L&S II). It has the example from Att. 4.9.2 and an L&S source link. Table sense 7 → `very`.
- no-thank-you: the evidence line "Plaut. Men. 2.3.36 (L&S s.v. *tam*)" was checked in Leo's Menaechmi and is now *Plaut. Men. 387: Bene vocās: tam grātiast.*, read in the text. The two Lewis & Short numbers (2.3.36 and 2.3.41) were both act-and-scene numbers, and the line is 387 in Leo.

**Declined**
- Writing the well-adverb term as `bene, melius, optimē`: the comparison is already in its grammar line. Every other record writes plain `bene`, and the builder treats two dictionary forms with different second forms as different words, so the change would split the word's page.

**For Jack**: none.

### crīmen
Nothing in the notes.

### eques
**Applied**
- New record **rider** (sense "on a horse", domain *ludi*): `eques, equitis m.` is recommended, written as knight-chess writes it. Evidence: Liv. 1.27.7 and Hor. Ep. 1.2.65 (L&S I). The example is Liv. 1.27.7, copied from gallop. Related: horse-riding, horse, cavalry, and gallop. Table sense 1 → `rider`.
- social-class: the `equitēs` gloss "the knights, the Roman middle class" (Traupman's equation) now reads "the knights, the equestrian order (ranking between the senate and the people)", after L&S II.B. Added Cic. Clu. 152 and Caes. BC 1.23.2 (L&S) as evidence in front of Traupman.
- cavalry: the `equitēs` evidence "Lewis & Short s.v. eques" is replaced by Caes. BG 1.48 *equitum mīlia erant sex…* (as so-many has it) and Caes. BG 1.15.3 (L&S). A duplicate *equitatus* source line was removed.

**Declined**: Liv. 8.7.10 *equus excussit equitem*, which the proposal named: it is not in Lewis & Short's article and I could not read it here, so it is not used. **For Jack**: none.

### fortūna
**Applied**
- good-heavens: added evidence for *Per fortūnās!* from texts read in Perseus (Purser): Cic. Att. 5.11.1 *nē prōvincia nōbīs prōrogētur, per fortūnās! dum ades, quicquid prōvidērī poterit prōvidē* and Cic. Att. 3.20.1 *ad quae reciperanda, per fortūnās! incumbe*. Att. 5.11.1 was also added as an example.

### hostis
**Applied**
- enemy: the gender now reads `hostis, hostis m./f.`, the lexicon's way of writing a common noun (L&S "comm."; the feminine of a woman, as in Ter. Hec. 5.2.23). The table's `forms` was changed to match. Added the evidence Cic. Imp. Pomp. 28 *quī saepius cum hoste cōnflīxit quam quisquam cum inimīcō concertāvit* (L&S II.A) and the example Cic. Off. 1.39 (copied from word-promise). **enemy had been reviewed by Jack. It is now set back to draft, 2026-12-02, by Jack.**

### laus
**Applied**
- glory: added `laus, laudis f.` (alternative, "credit, good name, renown (earned by deeds)"), with evidence Cic. Fam. 15.6.1 *in laude vīvere* and Cic. Tusc. 1.3 *Fabiō laudī datum est, quod pingeret* (L&S I). It has a comment on *laudī dare*, the example Liv. 21.46.8 (copied from young), and an L&S source link. Table sense 2 → `glory`.
- praise: added Cic. Off. 2.47 *laude afficere aliquem* (L&S) to the *laus* term, in front of the Quintilian line.

**Declined**
- The note that the town *Laus, Laudis* has no file: it is not an everyday word, so no record was made.

### metus
**Applied**
- fear: Lewis & Short's definition, Cic. Tusc. 5.52 *est metus futūrae aegritūdinis sollicita exspectātiō*, now stands first in the evidence. Tusc. 4.64 (L&S "cf.") stays after it.

### nōmen
**Applied**
- reputation: added `nōmen, nōminis n.` (alternative, "a name, renown: a big name"). Evidence: Cic. Brut. 238 *hujus magnum nōmen fuit* and Cic. Or. 22 *magnum in ōrātōribus nōmen habēre* (L&S II.A). It has a comment that gives *nōmen habēre*, the example from Brut. 238, and an L&S source link. The proposal asked for the term *nōmen habēre*; I entered the noun because the headword is a noun, and the phrase is in the comment. Table sense 4 → `reputation`.
- im-done-for: the English of Ter. Ph. 386 was "Help, I've lost the name!", which reads as if the name were mislaid. It is now "Heavens, I'm done for: I've forgotten the name.", in line with by-hercules and the other three records.

**Declined**
- The note on which records the table files under senses 1 and 3: it only describes the filing and asks for nothing, so there was nothing to change.

### pater
**Applied**
- ancestors: added `patrēs, patrum m. pl.` (alternative, "our fathers, the generations before us"). Evidence: Cic. Or. 18 *patrum nostrōrum aetās* and Cic. Div. Caec. 69 *patrēs majōrēsque nostrī* (L&S II.B). It has a comment on *nostrī* and *majōrēs*, and an L&S *pater* source link. Table sense 3 → `ancestors`.
- head-of-the-family: in Cato Agr. 2.1, the perfect is now marked: *ubi ad vīllam vēnit*, not *venit*.
- father: added Cic. Amic. 1 *ā patre ita eram dēductus ad Scaevolam* (as introduce has it) and Ter. Ad. 901 *Ehem, pater mī, tū hīc erās?* (as my has it) as evidence, in front of Traupman.

**For Jack**
- Cato Agr. 2.1 is spelt *paterfamiliās* in head-of-the-family (as Lewis & Short cites it s.v. *familia*) but *pater familiās* in greet (a full quotation). Which spelling to use for this passage depends on the edition, so I did not change either.

### pōpulus
**Applied**
- poplar: the term had no evidence. It now has Verg. E. 7.66 *pōpulus in fluviīs, abiēs in montibus altīs* (as fir has it) and Plin. NH 16.85 (L&S). The comment now names *pōpulus alba*, the white or silver poplar (Hor. C. 2.3.9, L&S). The sources line was a sentence, not a citation; it is replaced by the L&S link ("populus (pōpulus, poplar)").

### sanguis
**Applied**
- blood: added Cic. ND 2.138 *sanguis per vēnās in omne corpus diffunditur* (as artery has it) and Plaut. Most. 2.2.76 *guttam haut habeō sanguinis* (L&S I) as evidence, and an L&S *sanguis* source link.

### sōl
**Applied**
- east: added `sōl oriēns, sōlis orientis m.` (alternative, "the east (literally, the rising sun)"). Evidence, read in Perseus: Caes. BG 1.1.6 *spectant in septentriōnem et orientem sōlem* and BG 7.69 *quae pars collis ad orientem sōlem spectābat*. Table sense 4 → `east`.
- west: added `sōl occidēns, sōlis occidentis m.` (alternative). Evidence: Caes. BG 5.13 *alterum vergit ad Hispāniam atque occidentem sōlem* (read in Perseus) and Varr. RR 1.13 (L&S). Table sense 4 → `west`.
- face-direction: Caes. BG 1.1.6 was checked in Rice Holmes's text. The singular *septentriōnem* is right: Lewis & Short's *sōl* article has it, and its *spectō* article's *septentriōnēs* is wrong. The evidence now reads *Belgae … spectant in septentriōnem et orientem sōlem*, without the L&S mark. The same misquotation in **northward** was corrected the same way.

### urbs
**Applied**
- New record **go-into-town** (pos verb, domain *urbs*): `in urbem īre` is recommended. Evidence: Verg. E. 9.1 *quō tē, Moeri, pedēs? an, quō via dūcit, in urbem?* and Ov. Tr. 1.1.1 *sine mē, liber, ībis in urbem* (both from the latinitas loci collections). The comment says that *urbs* is the town as against *rūs*, and names *in urbem commeāre*. Examples: Verg. E. 9.1, Mor. 81–82 (as heavy has it), and Ter. Hec. 174–175 (as commute has it). Table sense 1 → `go-into-town`.

**Declined**
- The capital-city note: it only confirms that *urbs prīnceps* is correctly marked modern, so there was nothing to change.

**For Jack**
- go-into-town: the term `in urbem īre` rests on Ovid's *ībis in urbem*, where the city is Rome, and on Vergil's verbless *in urbem*. Lewis & Short's own articles have no instance of *in urbem īre* for going into town from the country.

### vultus
**Applied**
- face: added Cic. de Or. 3.221 *imāgō animī vultus est, indicēs oculī* (L&S I.A) to the *vultus* term, in front of Traupman.
- terrible-frightening: the source "Ov. M. 1.264–269" of *madidīs Notus ēvolat ālīs, terribilem … vultum* is now "Ov. Met. 1.264–265", in the records' usual style.

### Builder
- urbs: the word page for *urbs* should not pick up words that only contain the string *urbi* (*turbō, turbidus, cucurbita, suburbia*, and others). *suburbia* is its own word.

### Group C

## Group C: proposals and editor's notes acted on (2 December 2026)

The build (`--out /tmp/site-C`) and `consonantal_j.py --check` pass. `check_quantities.py` reports one unexplained disagreement, *ūna* in in-the-same-boat, which is not in this group's records. Every record changed was a draft before, so no review status was reset.

### amicus
- **applied**: none
- **declined**: the note that the adjective has its own table needs no action
- **for Jack**: senses/amicus, sense I.B: Lewis & Short gives only "Liv. 37, 54" for *sociō atque amīcō rēgī*. The section number needs an edition, and no Livy text could be reached here.

### arma
- **applied**: weapon: the *arma* comment now says what Lewis & Short I.B says: properly arms for defence and close fighting, as against *tēla*, missiles, with which they are often paired. "Then weapons of every kind" was not in the article and is gone. weapon: Cicero's *arma alia ad tegendum, alia ad nocendum* (Cic. Caec. 21, Lewis & Short) added as an example beside Traupman's *tēla ad tegendum et ad nocendum*. senses/arma, sense II: the example now reads as printed, *tenēre semper arma … quibus vel tēctus ipse esse possīs, vel …*, without the bracketed *sc. eloquentiae*.
- **declined**: none
- **for Jack**: Traupman's *tēla ad tegendum et ad nocendum* stays. *Tēlum* is properly an offensive weapon, but Traupman also lists *tēla* for "offensive weapons". Should Cicero's wording replace Traupman's?

### beneficium
- **applied**: due-to: new alternative term *beneficiō + gen.* ("thanks to, by the kindness or help of"), with Cic. Fam. 11.22.1 *beneficiō tuō salvus* and Caes. BG 1.53 *sortium beneficiō* (both Lewis & Short), an example, and the L&S link. pension: comment on *beneficium annuum* saying that it is a modern extension, since Lewis & Short has no sense of a pension. senses/beneficium I.B.1 now lists due-to.
- **declined**: none
- **for Jack**: none

### cur
- **applied**: reason: new alternative term *causa nūlla est cūr (+ subjunctive)*, with Cic. Rosc. Am. 146 and N.D. 3.9 (Lewis & Short s.v. *cūr*). reason: the English of Cic. N.D. 1.115 corrected to "what reason is there, then, for you to say …", and the source restyled to "Cic. N.D.". not-lift-a-finger: the English of Liv. 7.13.7 now keeps the second person ("why you, a veteran general … sit"). why: the *cūr* comment adds the early spelling *quor*. senses/cur I.A, I.B now lists reason.
- **declined**: the Cic. Leg. 1.4 *tandem* note needs no change, since the record already corrects L&S's misprint
- **for Jack**: none

### equus
- **applied**: tooth-and-nail: new alternative term *equīs virīsque*, with Liv. 5.37 and Cic. Phil. 8.21 (Lewis & Short s.v. *equus*); the comment mentions Cicero's order *virīs equīsque*. horse: classical evidence added from the record's own text, Cic. Sen. 34 *in equum omnīnō nōn ascendere*. hippopotamus: the bare "Plin." became "Plin. NH 8.95 (Lewis & Short)", and Pliny's *equus fluviātilis* was added as an alternative (Plin. NH 8.73, L&S s.v. *equus*). senses/equus I.B.1 now lists tooth-and-nail.
- **declined**: horse: the left-over line under Sources that names the readers stays. AGENTS.md keeps such lines in the data, and the site does not show them. Examples for senses I.B.1 and II.C: Lewis & Short quotes no text for either, and the suggested passages could not be read here.
- **for Jack**: the Cicero passage for *virīs equīsque*, which L&S cites as "Off. 3, 33", is not given with a section number (the proposal's 3.116 could not be checked in a text).

### frater
- **applied**: new record **siblings** (noun, sermo). *frātrēs, frātrum m. pl.* is recommended (classical: Tac. Ann. 12.4, with Dig. 10.2.38, both L&S s.v. *frāter*). *frātrēs sorōrēsque* is an alternative (post-classical: Dig. 38.10.10.8, L&S s.v. *latus*). The one example is Dig. 10.2.38 *Lūcius et Titia frātrēs*. brother: classical evidence added, Cic. Q. Fr. 1.3.1 *mī frāter, mī frāter, mī frāter* (Lewis & Short). senses/frater II.B now lists siblings.
- **declined**: none
- **for Jack**: Lewis & Short's evidence for *frātrēs* meaning brother and sister is thin: the Digest, Tacitus (of an incestuous pair, which is why it is not quoted as an example), and an inscription. I marked it classical on the strength of Tacitus. Should *frātrēs sorōrēsque* lead instead, since it is unambiguous?

### ignis
- **applied**: stew: the term is now *lentō ignī coquere*, with a form note (L&S: the ablative is usually *ignī*; Col. 12.42.2, Cato Agr. 95) saying that Traupman 385 has *igne*. kindle-a-fire: *ignem excitāre* gained evidence, Caes. BG 7.24.4 and Lucr. 6.308 (Lewis & Short s.v. *excitō*). fail-give-out: "Publ. N 31" became "Publil. Sent. N 31". no-thank-you: "Hor. *Epist.* I 7, 15–16" became "Hor. Ep. 1.7.15–16".
- **declined**: none
- **for Jack**: about 20 other records still cite Publilius as "Publ. X n". Those were outside this note and were left as they are.

### legio
- **applied**: legion: the gloss now says what a legion was ("a Roman army unit of ten cohorts, between 4,200 and 6,000 men", after L&S I). In the evidence, the bare "Lewis & Short s.v. *legiō*" became Cic. Phil. 4.2 *Mārtia* (Lewis & Short), and Caes. BG 1.42.5 was added.
- **declined**: none
- **for Jack**: none

### miles
- **applied**: knight-chess: the *mīles* comment now cites the classical board-game piece, Ov. Tr. 2.477 *discolor ut rēctō grassētur līmite mīles* (Lewis & Short).
- **declined**: *mīles* as a term on pawn. Ovid's piece in *latrunculī* is not a pawn as such.
- **for Jack**: *mīles* as a classical alternative on counter-playing-piece. It is Ovid only, a single poetic use, so I did not add it. senses/miles I.B: the example writes *mīsit* where Lewis & Short misprints *inisit* (Caes. BG 5.10). It is kept corrected, so verify3 will keep listing it.

### nox
- nothing to do

### pax
- **applied**: new record **with-all-due-respect** (phrase, sermo). The term is *pāce tuā*, with Cic. Tusc. 5.12 *pāce tuā dīxerim* and Liv. 3.19.7 *C. Claudī pāce loquar* (L&S), and the examples are Cic. Tusc. 5.12 and Ov. Am. 3.2.60. thats-enough: new alternative *Pāx!* (*vōx cōmica: Plaut., Ter.*), with Plaut. Mil. 3.1.213 *pāx, abī* and Ter. Heaut. 2.3.49 (L&S), and the example *pāx, abī*. peace: the comment keeps Traupman's *domī mīlitiaeque* and adds *pāce bellōque* (Suet. Aug. 61) and *bellō ac pāce* (Liv. 8.35). Lewis & Short s.v. *domus* itself glosses *domī mīlitiaeque* as "in war and peace", so it was not called wrong. security: comment added on *pāx* as peace at home, against robbers and riots. senses/pax I.B.2 now lists with-all-due-respect, and I.B.4 lists thats-enough.
- **declined**: none (the homograph *Pāx*, a slave's name, needs no action)
- **for Jack**: none

### populus-populi
- **applied**: common-people: new alternative *populus, populī m.*, with Hor. S. 1.1.66 *populus mē sībilat* and Mart. 8.15.3 (L&S), a comment setting it against *vulgus*, and the Horace as an example. front-forepart: the English of Ov. F. 1.136 now says "the street", after L&S II.3. senses/populus-populi I.B.3, II.2 now lists common-people.
- **declined**: none
- **for Jack**: border: the section number of Liv. 27.17 (*ut cujusque populī fīnēs trānsīret*) could not be checked here, since no text could be reached.

### satis
- **applied**: content-satisfied: new alternative *satis habēre*, with Sall. J. 31.20 *vōs satis habēbātis animam retinēre* and Quint. 6.5.11 (L&S s.v. *satis*), and the Sallust as an example. enough: the two Latin quotations in the evidence of *satis superque* are now wrapped in `<span lang="la">`. thats-enough: the duplicated evidence of *Ohē, jam satis est!* was cut to "Hor. S. 1.5.12–13" and "Mart. 4.89.1". senses/satis I.A.1.a.β now lists content-satisfied.
- **declined**: none
- **for Jack**: none

### superus
- **applied**: upper: *inferumque* became *īnferumque* in Plaut. Merc. 5.1.1, after the house rule of a long vowel before *nf*. Lewis & Short prints *infĕrus* with the *i* unmarked, and the lexicon writes *īnfer-* in most places.
- **declined**: the note that *superior, suprēmus, summus* are pointers needs no action
- **for Jack**: *inferus* and *inferum* still stand unmarked in some other records (5 and 2 instances), beside *īnferī, īnferior*.

### verbum
- **applied**: example: new alternative *verbī causā (verbī grātiā)*, with Cic. Fat. 12 and Fin. 5.30 (Lewis & Short s.v. *verbum*), and the Fat. 12 sentence as an example. proverb: new alternative *vetus verbum*, with Ter. Ad. 803 (from the records) and Plaut. Truc. 4.4.32 (Lewis & Short), and the Terence as an example. how-do-you-say-it-in-latin: *par Graecō* became *pār Graecō*. literal: "Cic. Fin. 1.2.4" became "Cic. Fin. 1.4". senses/verbum I.B.1–5 now also lists example, and II.A.1–2 lists proverb.
- **declined**: none
- **for Jack**: equal.json cites the *pār Graecō* passage as Fin. 2.12 (Lewis & Short's own "2, 4, 12"), while three other records give 2.13. Which section is right needs a text.

### builder
- none in this group

### Group D

## Group D: proposals and editor's notes applied (2 December 2026)

Build `scripts/build.py --out /tmp/site-D` passes; `consonantal_j.py --check` passes; `check_quantities.py`: 0 unexplained. Nothing committed. Records that were reviewed and that I changed went back to draft, dated 2026-12-02 (`by` kept).

`verify3.py` still lists four examples. I left all four as they are:
- auctōritās sense 3 (Cic. Off. 3.100), gēns sense 1 (Sall. Jug. 95.3), and tam sense 5 (Plaut. Men. 2.3.36) differ from L&S only because L&S's bracketed explanations are left out: *(Reguli)*, *(sc. Corneliae)*, and *(ad prandium)*. The sense-table rules require that.
- vērus sense 4 (Caes. BG 4.8) writes *esse* where L&S misprints *esso*.

### amīcus
**Applied**
- friendly: *amīcus* now has the evidence Cic. Fam. 1.8.5 and Ter. Ad. 3.3.86 (L&S I), placed ahead of Traupman. *amīcē* now has Cic. Amic. 9 *facis amīcē* (L&S b).

### auctōritās
**Applied**
- influence: Cic. Off. 3.105 *id maximā auctōritāte philosophī adfirmant* (L&S II.E) is now the first evidence line. The Lael. 13 and BG 1.3.1 lines stay, since they still fit loosely.
- influence: added "authority (standing, weight)" to `also`.

### cīvis
Nothing in the notes.

### deinde
**Applied**
- what-now: *Quid deinde?* changed from modern to classical. Its evidence is now Cic. Agr. 3.11 and Plaut. Amph. 1098, copied from then-next. I removed the comment "not found…" and added source lines (the L&S link for deinde, Cicero *De lege agraria* 3.11, Plautus *Amphitruo* 1098).

**For Jack**
- I could not check Cic. Agr. 3.11 against a text here. It is quoted as then-next quotes it, without the L&S mark.

### exercitus
**Declined**
- A record or table for the participle *exercitus, -a, -um*: L&S has only a cross-reference to *exerceō*, and it is not a daily word.

### gēns
**Declined**
- The suggestion to write *ubi tū's gentium* in where, world, and hide-and-seek. The loci-plautus collection was checked against Leo's text, and it prints *ubi tū es gentium?* (Rud. 469). L&S's *tu's* is a different edition's reading, so the records stand.

### imperium
**Applied**
- command-military: the gloss "command, the supreme power" now reads "command (of troops), the supreme command" (L&S II.B.3, which is what Suet. Tib. 12 shows).

### lībertās
Nothing in the notes.

### miser
**Applied**
- alas: new alternative term *Mē miserum!* (classical, "poor me! oh, misery!", grammar: accusative of exclamation; a woman says *mē miseram*). Evidence:
  - Cic. Q. Fr. 1.4.4 (L&S s.v. *exitium*)
  - Cic. Fam. 3.11.3 (as the excite record has it)
  - Ov. M. 1.653 (L&S s.v. *ingeminō*)

  L&S's article on *miser* itself does not cite the phrase. Also added the example Cic. Q. Fr. 1.4.4 *mē miserum! ego omnibus meīs exitiō fuerō*, the L&S link for miser, and a source line for Fam. 3.11.3. The table's sense 1 now lists alas.
- perspective: "Ter. An. 646" → "Ter. And. 646" (evidence and example).

**For Jack**
- Terence abbreviations: "Ter. Heaut." (50) beside "Ter. Haut." (39), and "Ter. Ph." (100) beside "Ter. Phorm." (6). Which form is the house's is your choice. "Ter. Andr." still stands in split-the-bill, i-want-a-word-with-you, and tear-weeping. Those records are not mine, so I did not touch them.
- do-wrong cites Heaut. by act, scene, and line (L&S), while disappoint cites the same play by continuous line. Both styles are allowed; whether to unify them is for you.

### numquam
**Applied**
- always: the evidence for *numquam nōn* now also has Cic. de Or. 1.112 *numquam nōn ineptum* and Quint. 7.2.33 *probī mōrēs numquam nōn plūrimum prōfuerint* (L&S I.B.2), plus the L&S link for numquam.

### pectus
**Applied**
- chest-body (was reviewed, now draft): added the evidence Quint. 11.3.141 *dignitās, quae est in lātitūdine pectoris* (L&S I), ahead of Traupman.
- breast-poultry (was reviewed, now draft): added the evidence Mart. 13.52.2 and the example Mart. 13.52.1–2, copied from yum-yum, plus the source lines L&S pectus and Martial *Epigrams* 13.52.
- from-the-heart: *tōtō pectore* now also has Cic. Leg. 1.49 *sī nōn ipse amīcus per sē amātur tōtō pectore ut dīcitur* (L&S II.B).

### praesidium
**Applied**
- protect: "Nep. Ages. 3 (Lewis &amp; Short): *praesidiō suīs*" → "Nep. Ages. 3: *proficīscī praesidiō suīs* (Lewis &amp; Short)". This is L&S's text, with the mark at the end where the records put it.

**Declined**
- Varro LL 5.90 as an etymology: no record or note asks for it now.

### scelus
**Applied**
- rascal: new alternative term *scelus, sceleris n.* ("villain, scoundrel (properly a crime)", register *vōx convīciī: Plaut., Ter.*). Evidence: Plaut. Bacch. 5.1.9 *is mē scelus attondit* and Plaut. Truc. 2.7.60 *scelus virī* (L&S II.B). Its comment says it is neuter but taken up by a masculine pronoun. Also added the example Plaut. Pers. 5.2.15 *tē ad terram, scelus, adflīgam*, copied from knock-down, and the L&S link. The table's sense 2 now lists rascal.

**For Jack**
- im-done-for, and the table's sense 2: the example writes *ubi illic est scelus, quī mē perdidit?* (Ter. And. 3.5.1, marked L&S), but L&S prints *quid* (evidently a misprint). Either cite it from an edition by its line (And. 607) and drop the mark, or keep the mark with a word that the Latin follows the edition. I could not read an edition here.

### tam
**Applied**
- New record **not-so-much-as** ("not so much … as", conjunction, verba). Its term is *nōn tam … quam* (recommended, classical), with evidence Ter. Heaut. 4.3.8, Cic. Fam. 7.3.2 (both L&S I.C), and Cic. Or. 90. Examples:
  - Heaut. 4.3.8 (L&S)
  - Or. 90, copied from sarcastic
  - Plin. Ep. 9.36.3, copied from purpose
  - Fam. 7.3.2 (L&S)

  Related: as-as, rather, more-degree. Draft. The table's sense 3 now lists it.
- so-very: the evidence Ter. Heaut. 4.3.8 was the *nōn tam … quam* use, so it moved to not-so-much-as. In its place: Cic. Sen. 44 *quōrsum igitur tam multa dē voluptāte?* and Cic. Rep. 1.14 *quid tū, inquit, tam māne?* (L&S II.B).
- why-so-sad: added the evidence Plaut. Bacch. 4.4.17 *quid vōs maestōs tam trīstīsque cōnspicor?* (L&S II.B.1) and the L&S link for tam.
- not-so-fast: added the example Plaut. Pers. 4.6.11 *quid tam properās?* ("why are you in such a hurry?", L&S II.B.3) and the L&S link for tam. I did not add it as evidence for *Eho, nōn tam cito!*, because it is not the same phrase.

**Declined**
- Ter. Ad. 2.4.14 *nē tam quidem*: it only makes sense with a gesture, so it is not a usable example.

**For Jack**
- like-two-peas-in-a-pod: L&S cites the milk proverb as Plaut. Mil. 2.2.87 s.v. *tam* and as 2.2.85 s.v. *lac*; the record follows *lac*. Leo's line number would settle it, and I had no text of Plautus here.

### vērus
**Applied**
- truth: "Ter. An. 2.6.6" → "Ter. And. 2.6.6", and "Ter. An. 68, quoted in Cic. Amic. 89" → "Ter. And. 68, …".

**Declined**
- The *esso* misprint: the example already writes *esse*. Nothing to change.

**For Jack**
- The De amicitia is cited "Cic. Amic." 125 times and "Cic. Lael." 126 times. Which one to use is a house-style choice.

### Builder
- None of the notes for these words were page-pickup notes.

### Group E

## Group E: records acted on (2 December 2026)

Words: annus aurum consul denique filius hinc inde littera mors oppidum pecunia proelium semper telum vetus. Build `--out /tmp/site-E` passes; `consonantal_j.py --check` passes. Nothing committed.

### annus
- **applied**: none needed.
- **declined**: none.
- **for Jack**: none.
- Note: `verify3.py annus` lists Liv. 37.2.11 *prōrogātum in annum imperium est*, but only because the L&S text has an OCR break ("im perium"). The example is word for word, so I left it unchanged.

### aurum
No proposals and no notes.

### consul
No proposals and no notes.

### denique
- **applied**
  - in-short: added *dēnique* as an alternative term ("in short, in a word; indeed (capping a list)"), with the evidence Cic. Pis. 45 *nēmō bonus, nēmō dēnique cīvis est* (L&S II.B.2). Its comment sets it apart from *ad summam*. Added the example Sall. J. 76 *arma, tēla, locōs, tempora, dēnique nātūram ipsam industriā vīcerat* (L&S) and the L&S line for *denique*.
  - only-then (new record, adverb, tempus): *tum dēnique* is recommended (Plaut. Capt. 1.2.39 and Cic. Att. 16.5.5, both through L&S) and *tum dēmum* is an alternative (Plaut. Mil. 4.8.56 *sī id faciēs, tum dēmum scībis*; Caes. BG 1.17; L&S s.v. *dēmum*). It has a comment for *nunc dēnique*, the Cicero example, and one composed sentence. I checked first that no record covers it: finally-at-last has *dēmum* glossed "only then", but its headword is "at last".
  - finally-lastly: replaced the second piece of evidence for *dēnique*, Cic. Att. 1.6.2 *tum dēnique*. It illustrates L&S I.B.d ("only then"), not this sense. The new evidence is Caes. BC 1.72.2 *cūr dēnique fortūnam perīclitārētur?* (L&S II.B).
  - senses/denique.json: added `in-short` to sense II.B.2 and `only-then` to sense I.B.d.
- **declined**: none.
- **for Jack**: none.

### filius
- **applied**
  - son: the term *fīlius* had only "Traupman 24" as evidence. I added Hor. C. 3.27.68 *Venus et remissō fīlius arcū* (L&S). The record was **reviewed**, so it is now a draft dated 2026-12-02.
- **declined**: none.
- **for Jack**
  - stepbrother: *vitricī fīlius* and *novercae fīlius* are marked `modern` because they are Traupman's phrases (p. 385). The comment says every word is classical. Under the rule on ordinary combinations, they could be marked classical, or moved to the phrases, but then the record would have no term. You need to decide which.

### hinc
- **applied**
  - therefore: added *hinc* as an alternative term ("hence, from this (of a cause); that is why"), with the evidence Cic. Off. 3.36 *hinc sīcae, hinc venēna, hinc falsa testāmenta nāscuntur* and Quint. 1.1.32 *hinc enim accidit dubitātiō* (both L&S I.B.2). Its comment says that *hinc* points back to a cause and does not draw a conclusion as *itaque* does, and gives *hinc illae lacrimae*. Added the Cicero sentence as an example and the L&S line for *hinc*.
  - from-here: the gloss of *hinc* is now "from here" instead of "from here, hence", since the causal sense now has its own place under therefore.
  - tear-weeping: "Ter. Andr. 125–126" is now "Ter. And. 125–126". I made the same fix in split-the-bill ("Ter. Andr. 88–89", twice) and i-want-a-word-with-you ("Ter. Andr. 29"). With those, "Andr." is gone; the house form, "And.", is in 178 files.
  - senses/hinc.json: added `therefore` to sense I.B.2.
- **declined**: none.
- **for Jack**
  - Ter. And. 126 is quoted with two spellings. aha and tear-weeping have *lacrumae*; from-here has *lacrimae*. The OCT (Kauer–Lindsay) prints *lacrumae*. The latinitas loci-terentius prints *lacrimae* and notes "(OCT *lacrumae*)". Which edition's form should the lexicon use? (tear-weeping also has *attat,* where the other two have *attat!*.)
  - The Heauton timorumenos is cited as "Ter. Haut." in 52 files and "Ter. Heaut." in 107. The latinitas AGENTS.md uses *Heaut.* Choose one; the change would touch about 52 files, some of them reviewed.
  - senses/hinc.json sense 4 ("from this point on; after this, next") puts together *jam hinc* (I.A), the Quintilian citations at the end of I.B.2, and the post-Augustan time sense II.A. L&S has no such division. Should it stay as it is, or be split?

### inde
- **applied**
  - since-a-time: added the term *jam inde ā, ab + abl.* as an alternative ("ever since, right from (a time)"), with the evidence Cic. N.D. 2.124 *jam inde ab ortū* and Liv. 4.36 *jam inde ab incūnābulīs* (L&S s.v. *inde*, II.A and II.C), plus Ter. Heaut. 183–184, which is already among the record's examples. Added the L&S line for *inde*.
  - adopt-child: the English of Ter. Ad. 46–48 now reads "of them I adopted the elder as my own" instead of "then I adopted…". L&S cites this line under I.C, "of them".
  - childhood and rear-bring-up: the English of Ter. Ad. 47–48 is now "of the two, I adopted the elder as my own; …" instead of "so I adopted…".
  - from-there: in the comment, the example of the time sense was Cic. Fam. 16.9.2, but there *inde* means "from there". It is now *altera castra sunt adortī, inde tertia* (Caes. BC 3.9, L&S II.B), with a pointer to then (next).
  - senses/inde.json: added `since-a-time` to sense II.A, II.C.
- **declined**: none.
- **for Jack**: none.

### littera
- **applied**
  - letter-alphabet: "Cic. Div. 1.13.23" is now "Cic. Div. 1.23" (book and section).
- **declined**: none. **for Jack**: none.

### mors
- **applied**
  - senses/mors.json: the example is now word for word as L&S prints it: *mortem ejus (Clōdiī) lacerārī*, "that his (Clodius’s) corpse was mangled".

### oppidum
- **applied**
  - town: added the evidence Cic. Verr. 2.4.72 *Segesta est oppidum pervetus in Siciliā* (L&S). I also merged the two Traupman lines into one ("Traupman 174, 180, 206, 396").
- **declined**
  - Varro's etymology from *ops* needs no action: no record or sense table repeats it (searched).
- **for Jack**: none.

### pecunia
- **applied**
  - money: replaced the evidence "Lewis & Short s.v. pecūnia" with Cic. Verr. 2.3.171 *pecūniam cōgere ā cīvitātibus* and Plaut. Capt. 2.2.8 *praesentī pecūniā mercārī aliquid* (both L&S II). Traupman 131 is kept.
  - earn: the gloss of *pecūniam facere* is now "make money, amass wealth", with the comment "Of building up a fortune rather than earning a wage." (L&S I, Cic. Div. 1.111.)
- **declined**: none. **for Jack**: none.

### proelium
- **applied**
  - appeal-plea: "Caes. B.G. 1.51.3" is now "Caes. BG 1.51.3", in the example and in the sources.
- **for Jack**
  - 74 other records still write "Caes. B.G.", against 543 that write "Caes. BG". A mechanical sweep would fix them. I didn't run it because other agents are editing many of those files at the same time.

### semper
- **applied**
  - available: "Ennius in Gell. 2.29.20" is now "Enn. in Gell. 2.29.20", as in yourself and one other record.
  - senses/semper.json: the II.B example is now word for word as L&S prints it: *horrēscō semper, ubi pultāre hasce (forēs) occipiō miser*, with the English adjusted to match.
- **declined**
  - The note on always and forever agreeing with L&S needs no change.
- **for Jack**
  - Publilius is cited in several forms: "Publil. Sent." (76 citations), "Publ." (53), "Publil." (12), "Publil. Syr." (10), and "Publ. Syr." (2). idea writes "Publ. S 31"; lack and most-degree write "Publil. Sent. S 31". Choose one form for a sweep.

### telum
- **applied**
  - shot-gun: under *tēla conjicere*, the evidence quoted words L&S does not print (*tēla in nostrōs*) and was written "B.G.". It is now "Caes. BG 1.26 (Lewis & Short s.v. *tēlum*, under *tēla … conjicere*)", with a second line, Liv. 38.26.7 *nūbēs levium tēlōrum conjecta obruit aciem Gallōrum* (L&S s.v. *tēlum*). Added the L&S line for *telum*. I couldn't read the text of BG 1.26.3 here, so it is cited by reference only and not quoted.

### vetus
- **applied**
  - old-of-things: the comment on *vetus* now reads: "Of a person it can mean aged (*senex, vetus, dēcrepitus*, Plaut. Merc. 2.2.20, Lewis & Short), but more often one of long standing; for old people the everyday word is *senex*." This follows L&S I.A.
  - ancient: the grammar line of *vetus* is now "adjective, third declension, one ending; comparative vetustior", as in old-of-things. The evidence is now cited from L&S s.v. *vetus* I.C, with *ut ajunt*: *crēdendum est veteribus et prīscīs, ut ajunt, virīs*.
- **declined**: none. **for Jack**: none (see builder).

### Builder
- vetus: the page for *vetus* should not use the recognize example Verg. A. 5.575–576 (*veterum parentum*) to illustrate either sense. L&S files it under I.A ("aged"); the record translates it "forebears".

### Group F

## Group F: applied notes and proposals (2 December 2026)

Words: ante, bellum, cōpia, diū, flūmen, honestus, injūria, mare, mōs, parum, pēs, rēgnum, servus, terra, virtūs.
`verify3.py` reported nothing for any of the fifteen tables (0 examples not word for word). Build to /tmp/site-F passed; `consonantal_j.py --check` passed; `check_quantities.py` reports nothing in these records (its one unexplained case, in-the-same-boat, is not ours).

### ante
**applied**
- previously: the adverb `ante` had Cic. Sen. 19 (*annō ante mē cēnsōrem*) as evidence, where *ante* is the preposition. Replaced it with Cic. Lael. 42 *vīgintī annīs ante* and Cic. Phil. 2.40 *paucīs diēbus ante* (Lewis & Short II.B.1.c).
- before-a-time: the grammar of `annō ante` now says that *ante* is either an adverb (*annīs ante*) or governs an accusative (*annō ante mē cēnsōrem*). Added Cic. Lael. 42 as adverbial evidence. Sen. 19 stays.
- carthage: Plin. NH 15.75 *tertium ante diem*: the English "three days ago" is now "the day before yesterday", as in before-a-time.
- in-front-of: added Cic. Mil. 10 *ante suum fundum* (Lewis & Short) before the Traupman evidence.

**declined**
- *ōstium* / *ostium*: the note is mistaken. The Latin of every record writes *ōstium*. The grep hits for "ostium" are Logeion link targets (which keep their spelling) and *hostium*.

**for Jack**: none.

### bellum
**applied**
- war: the double account of the verbs of war in the `bellum` comment is cut to one sentence; "the regular expression" now stands after *bellum indīcere*.
- war: `duellum` gets citations in place of the bare note: Cic. Leg. 2.21 *quīque agent rem duellī* and Hor. C. 3.5.38 *pācem duellō miscuit* (both Lewis & Short). Also a one-line comment: archaic, used in prose only in old formulas, otherwise poetic.

**declined**: none. **for Jack**: none.

### cōpia
**applied**
- vocabulary: new term `cōpia verbōrum` (alternative, classical), evidence Cic. de Or. 3.125 and Quint. 1.8.8 (Lewis & Short s.v. *cōpia* II.A). The table's sense II.A gets `concepts: ["vocabulary"]`. The existing example, which cites Traupman 402, is untouched.
- possibility: new term `cōpia, cōpiae f.` (alternative), with the gerund genitive or the infinitive and *cōpia est*. Evidence Sall. C. 17.6 and Plaut. Aul. 2.2.76 (Lewis & Short II.B); added the Sallust sentence as an example. Sense II.B now has `concepts: ["available", "possibility"]`.

**declined**
- The goddess or town *Cōpia*: an information note only; no action.

**for Jack**
- access and available, `cōpiam facere`: the evidence quotes Ter. Ph. 113 as *sibi ut ejus faciat cōpiam*. Lewis & Short (Phorm. 1.2.63) prints *obsecrat, ut sibi ejus faciat copiam*. No edition of Terence could be reached here (no local text; the Perseids text failed to load), so the word order is unchecked. If the Oxford text has *ut sibi*, the two records should be changed to match.

### diū
**applied**
- day-and-night: new term `noctū diūque (diū noctūque)` (alternative, classical). Evidence Sall. J. 38.3 and Tac. Ann. 15.12 *diū noctūque iter properābunt* (Lewis & Short s.v. *diū* 1); the Tacitus is also added as an example, with the same English as the sense table. Added Lewis & Short links for *diū* and *noctū*. Sense 1 of the table gets `concepts: ["day-and-night"]`.
- fiercely: Caes. BG 1.26 is now 1.26.1, in the evidence and in the example's source.

**declined**
- "No record has diū in senses 2 or 3 as a term": an information note; nothing to do.

**for Jack**: none.

### flūmen
**applied**
- river: `flūmen` gets Caes. BG 1.12.1 *flūmen est Arar* and Cic. Leg. 2.6 *nec ūllum hōc frīgidius flūmen attigī* (Lewis & Short) before the Traupman pages.
- current-water: BG 7.58 and 7.60 are now 7.58.5 and 7.60.3, in the evidence and in the source line.

**declined**: none. **for Jack**: none.

### honestus
**applied**
- honourable: `honestus` gets Caes. BG 5.45.2 *locō nātus honestō*. `honestē` gets Cic. Rep. 4.3 *beātē et honestē vīvere* (Lewis & Short s.v. *honestus*).
- moral-good: `honestē` gets Cic. Sen. 70 *ad bene honestēque vīvendum* (the record's own example) and Cic. Rep. 4.3.

**declined**: none. **for Jack**: none.

### injūria
**applied**
- deservedly: new term `nec injūriā` (alternative, classical, "and rightly so"), evidence Cic. Q. Fr. 3.8.6 *hoc horret Milō: nec injūriā* (Lewis & Short I), also added as an example. Sense "unjustly" gets `concepts: ["deservedly"]`.

**declined**: none. **for Jack**: none.

### mare
**applied**
- sea: `mare` gets Ter. Hec. 3.4.5 *numquam ingressus es mare* (Lewis & Short, act and scene numbering) before Traupman 206.
- mediterranean: new term `mare nostrum` (alternative, classical), cited as Caes. BG 5.1 and Sall. J. 17 (Lewis & Short s.v. *mare* I.B). The quotations are not given, since Lewis & Short cites only the lemma form.
- adriatic: new term `mare superum` (alternative), evidence Cic. de Or. 3.69 (Lewis & Short) and Cic. Att. 16.8.2 (the along record's quotation).
- tyrrhenian-sea: new term `mare inferum` (alternative), evidence Cic. de Or. 3.69 and Att. 8.3.5 (Lewis & Short).
- The table's sense I.B already listed all three records.

**declined**: none.

**for Jack**
- I wrote *mare superum, inferum, nostrum* in lower case, as Lewis & Short and the along example do. The lexicon capitalises *mare Internum*. Say if these should be capitalised too.

### mōs
**applied**
- like-prep: new term `mōre + gen.` (alternative, classical), evidence Cic. Fam. 12.17.3 *omnium mōre* and Hor. C. 4.2.27–28 *apis Matīnae mōre modōque* (Lewis & Short III.A). Example: Cic. Verr. 2.1.66 *Graecō mōre bibere*. Sense III.A gets `concepts: ["like-prep"]`.
- practice-custom: `mōs` gets Cic. Brut. 84 *mōs est hominum, ut nōlint eundem plūribus rēbus excellere* (Lewis & Short) as its first evidence. Added the example Liv. 42.21.7 *quod jam in mōrem vēnerat*, "which had by then become customary".
- style-fashion: Traupman's *in mōrem venīre* is now glossed "to come into use, become customary", which is its classical sense (Liv. 42.21.7, Lewis & Short), in place of "to come into fashion". *mōre fierī* is untouched.

**declined**: none.

**for Jack**
- Whether Traupman's *in mōrem venīre* should leave the fashion record altogether. It is kept there for now, with the corrected English.

### parum
**applied**
- too-little: *leporis parum* is now *lepōris parum* (Cic. Brut. 240), from *lepor, lepōris*, "charm", not *lepus*, "hare".

**declined**: none. **for Jack**: none.

### pēs
**applied**
- out: new term `pedem efferre` (alternative, classical; the place left in the ablative). Evidence Cic. Att. 8.2.4 *pedem portā nōn plūs extulit quam domō suā* and Cic. Cael. 34 *pedem līmine efferre* (Lewis & Short s.v. *pēs* I.A). The Atticus sentence is also added as an example. The step sense now has `concepts: ["escape", "out"]`.
- New record **leg-furniture** ("leg", of a table, a chair, or a bed; domain domus-structura). Term `pēs, pedis m.`, with evidence Ov. M. 8.661 and Sen. Ben. 2.34.2 (Lewis & Short II.A); the Ovid line, the same as the table's, is the example. Related: leg, table, chair, stool, bed, furniture. Sense II.A gets `concepts: ["leg-furniture"]`, and the leg record now links to it.
- escape: `sē in pedēs conjicere` gets Ter. Eun. 5.2.5 *ego mē in pedēs* (Lewis & Short s.v. *pēs*).
- pump: the gloss of our description `pedēs porrigere / retrahere` now reads "stretch out / pull back the feet (and with them the legs)". The comment adds that *pēs* is classically the foot.

**declined**
- ground-level / *plānō pede*: the table already lists it under other senses as "not in this article"; nothing to fix.
- Metrical-foot example, Cic. de Or. 3.182: the note only confirms that our section number is right against Lewis & Short's misprint; nothing to fix.

**for Jack**: none.

### rēgnum
**applied**
- tyranny: added `rēgnum, rēgnī n.` (alternative, classical, "one-man rule, despotism") in place of the proposed saying *Hoc vērō rēgnum est!* as a term. A noun record should get the noun, and the saying goes in as the example: Cic. Att. 2.12.1 *hoc vērō rēgnum est, et ferrī nūllō pactō potest*, with the table's English. Further evidence: Cic. Lael. 41 *Ti. Gracchus rēgnum occupāre cōnātus est* (Lewis & Short I.B.2). Sense I.B.2 gets `concepts: ["tyranny"]`.

**declined**
- The saying as a term of its own: see above. It stands as the example.

**for Jack**: none.

### servus
**applied**
- slave: "*serva* is rare" now reads "*serva* is mostly ante-classical, chiefly in Plautus" (Lewis & Short I.B: "mostly anteclass. for ancilla"). I did not use the editor's "Plautine and poetic", because Lewis & Short also cites Livy.

**declined**
- The adjective *servus*, a homograph: an information note; no record needs it now.

**for Jack**: none.

### terra
**applied**
- ground: added `terra, terrae f.` (alternative, "the ground that things fall on and are picked up from"). Evidence Cic. Caecin. 60 *tollere saxa dē terrā* and Plaut. Poen. 2.38 (Lewis & Short I); the Cicero is also added as an example. Since the record was being revised, `solum` and `humus` got citations too: solum, Liv. 24.47 and Cic. Par. 49; humus, Sall. J. 101 and Cic. Sen. 59. Solum's empty comment ("Material and surface vocabulary.") gave way to a gloss. Added Lewis & Short links for *solum* and *terra*. The table's ground sense gets `ground` in `concepts`.
- New record **earth-planet** ("Earth", the planet; domain natura). Term `terra, terrae f.`, with evidence Cic. Tusc. 1.40 *terra in mediō mundō sita* and Cic. Rep. 1.22 *umbra terrae*; the example is Cic. N.D. 2.98 (Lewis & Short). The comment points to world for *orbis terrārum*. The table's "the earth, the world" sense gets `earth-planet` in `concepts`.

**declined**
- earthquake under the ground sense: both senses rest on Lewis & Short I.A, and "the ground shakes" is a fair reading, so the filing stands.

**for Jack**
- ground: whether `terra` should lead (or be recommended beside `solum` and `humus`) for everyday "on the ground", "pick it up off the ground". It went in as an alternative only, as the brief requires.

### virtūs
**applied**
- guts-courage: added `virtūs, virtūtis f.` (alternative, "courage, valour (above all in war)"), evidence Caes. BG 1.1.4 and Cic. Fam. 5.2.8 (Lewis & Short II.C). The Caesar sentence, as the table has it, is also added as an example. Sense II.C gets `concepts: ["guts-courage"]`.
- New record **virtue** (domain verba). Term `virtūs, virtūtis f.`, with evidence Cic. Rep. 1.2 *virtūs in ūsū suī tōta posita est* and Cic. Fam. 13.28a.2 (Lewis & Short II.B.1); the Rep. passage is the example. Related: moral-good, quality-trait, guts-courage, chastity, honourable. Sense II.B.1 gets `concepts: ["virtue"]`.
- well-done-praise: the citations are now in the records' style: Liv. 2.12.14, Cic. Att. 12.6.3, Verg. A. 9.641, Verg. E. 5.34.

**declined**
- congratulations and well-done-praise filed under "merit": the formula praises any achievement, so the filing stands.
- The notes on examples elsewhere (depend-rely, freedom, worth-doing): information only.

**for Jack**
- *Macte virtūte*: well-done-praise cites Cic. Att. 12.6.3, while congratulations and Lewis & Short both have 12.6.2. I could not check the Purser/Perseus sections here, so I kept each record's number and only changed the style.
- guts-courage example: the table and the new example spell it *cottīdiānīs*, as Lewis & Short prints it; the house mostly writes *cotīdiānus*. Say which you want there.

### Records changed
New: earth-planet, leg-furniture, virtue. Changed: adriatic, before-a-time, carthage, current-water, day-and-night, deservedly, escape, fiercely, ground, guts-courage, honourable, in-front-of, leg, like-prep, mediterranean, moral-good, out, possibility, practice-custom, previously, pump, river, sea, slave, style-fashion, too-little, tyranny, tyrrhenian-sea, vocabulary, war, well-done-praise. All were drafts already; none needed setting back. Tables changed: copia, diu, injuria, mos, pes, regnum, terra, virtus (`concepts` only).

### builder
- terra: the word page for *terra* should not pick up *subterrāneus* and *mediterrāneus* (basement, metro, metro-train, inland, internal, mediterranean).


# The sixth pass: 99 more nouns, adjectives, and adverbs

The next 99 words by frequency (*fātum*, *mōns*, *templum*, *silva*, *somnus*, *lūmen*, *forum*, *opera*, *vīnum*, *ventus*, *memoria*, *lūx*, …). In all: 170 changes applied, 24 proposals or notes declined, 33 points left for Jack, and 7 notes for the builder.

## For Jack

- **nobilis**: noble: should *nōbilis*, the usual classical word for noble birth, lead over *generōsus*? Left as an alternative, as the brief requires.
- **prior**: first-come-first-served: the source line "the Decretals of Gregory IX, book 3." still lacks its title and chapter, and the comment quotes *quī prior est tempore, jūre potior esse vidētur* from them. The text isn't available here to give the reference. (The familiar form *quī prior est tempore, potior est jūre* is usually cited from the Liber Sextus's regulae iuris, not Gregory IX's Decretals; that's worth checking too.)
- **adhūc**: *Etiam vigilās? — Vigilō.* (still-yet, be-awake) is a splice of Most. 383 and 373b, and *Vigilō* is cut short. It should either be cited as two lines or reduced to Most. 383 alone. The sense also needs deciding. Lewis & Short (s.v. *etiam* II.E) takes *etiam vigilās?* (Most. 2.1.35) as an impatient question: "at once, immediately", i.e. "will you wake up?". The record's English "Are you awake yet?" is close to that reading. The still-yet comment instead offers the line for "are you still awake?", and that is what L&S's reading contradicts.
- **commūnis**: Sen. Ep. 119.1 is cited on Lewis & Short's word alone. The Seneca loci collection does not have the passage, so its words were not read.
- **commūnis**: One hit: Cic. Lael. 65. The table leaves out L&S's bracketed *(amicum)*, as the rules for sense tables require. No change.
- **membrum**: fatigue and senses/membrum cite Plautus as "Plaut. Stich. 2.2.12". That is act and scene numbering with no Lewis & Short mark, against drafting.md. I did not copy that example into limb.
- **procul**: dish-of-the-day: Hor. S. 2.6.105 *procul exstrūctīs … canistrīs* is translated "close by". Lewis & Short gives *procul* no sense "near". Deciding between the old gloss "near at hand" and "some way off" needs a commentary I cannot read here.
- **victor**: Across the lexicon Publilius is cited about 50 times as "Publ." and about 80 times as "Publil. Sent.". The builder accepts both. A single form needs a lexicon-wide pass.
- **victor**: One hit: Cic. Div. 2.56. The table leaves out L&S's bracketed *(aves)*, as the rules for sense tables require. No change.
- **auris**: A possible new entry, "sleep easy (have nothing to worry about)": *in utramvīs aurem dormīre* (Ter. Heaut. 342; Plaut. Ps. 1.1.122; Plin. Ep. 4.29; L&S I). The drafter left this to you. The phrase is comic and proverbial, and today it appears only as an example under either and whichever.
- **prope**: The same Terence passage is cited three ways: "Ter. Ph. 211–211f" (almost, example), "Ter. Ph. 211c–211d" (almost, evidence), and "Ter. Ph. 210–211" (no-answer). The right numbering depends on the Oxford text's lettered lines, which I cannot read here.
- **religio**: Cicero's *De natura deorum* is cited in three styles across the records: "Cic. N.D." 172 times, "Cic. ND" 144, "Cic. N. D." 48. Unifying them is a global pass and a choice of style, not a small fix.
- **victoria**: Publilius Syrus is cited five ways: "Publil. Sent." 77, "Publ." 52, "Publil." 16, "Publil. Syr." 10, "Publ. Syr." 2. For example, *Bis vincit quī sē vincit in victōriā* is "Publil. Sent. B 21" in victory but "Publ. B 21" in himself. One form should be chosen; this is a global pass.
- **amicitia**: The *Laelius* is cited as both "Cic. Lael." and "Cic. Amic." (about 130 each). Which should be used everywhere? Changing it means editing about 260 lines in many records, so it waits for his choice.
- **libido**: whim: *libīdō* as the answer for "whim" is right by L&S II.A, but the word chiefly means desire and, in the plural, lust. Does he want it leading a record for something often said about a child's fancies? If not, *ad libīdinem (suam)* can lead and the headword become "on a whim".
- **opera**: Ter. Ph. 363–364 is *cui* in usually and *quoi* in after-all. Which one the edition prints can't be checked here, so neither was changed.
- **usque**: The source "Plaut. Most. 448–449c" was left as it stands. The note calls the "c" stray, but other Plautus citations here carry letters too (question: "Plaut. Men. 914c"), so it may be a line number of Leo's text in the Perseus edition. This needs checking against the text.
- **vinum**: *vīnum ātrum* rests on the Plautus line only: L&S's *āter* does not cite wine. Should it stand as a term, and should it lead over the modern *vīnum rubrum* and *vīnum sanguineum*?
- **vinum**: rum (*vīnum Indicum*) and gin (*vīnum jūniperum*) are spirits, but the table files them under sense II.C, "wine made from other fruit". Should they be taken out of that sense's concepts?
- **dignitās**: Sense 4's example *praeclāra et plēna dignitātis domus* is word for word from Lewis & Short, and the table already cites Off. 1.138 in place of L&S's "1, 39". But L&S has recast the text: as I remember it, Cicero wrote *quod praeclāram aedificāsset in Palātiō et plēnam dignitātis domum*, in the accusative. I could not check this against an edition here. Keep it as L&S's line, quote the accusative from a text, or drop it.
- **rūrsus**: The same Terence line is cited as Hec. 315 in forward and in the table, and as Hec. 314 in frantic. L&S has Hec. 3.1.35. If Act III scene 1 begins at line 281, that is line 315, but I could not check an edition. The new *rūrsum prōrsum* term carries L&S's own number with its mark.
- **tribūnus**: Table sense 4: L&S's "id. ib. 2, 16, 3" (*ā tribūnīs aerāriīs absolūtus*) is read as Cic. Q. Fr. 2.16.3. This needs a check against a text.
- **vix**: "hardly ever" stays listed under ever's `also` with no Latin there. *vix umquam* is not in L&S's *vix* article, so I added nothing.
- **anima**: Ter. Ph. 868 = L&S's 5.6.28 by counting from the scene's first line (841); I could not open a text of the Phormio to confirm the line.
- **integer**: L&S cites the two De finibus passages by chapter (Fin. 1, 21 and 1, 9); probably sections 1.71 and 1.30, which I could not check, so I gave no evidence line with numbers. Once confirmed, both impartial and fair-just could take them as evidence.
- **supplicium**: *ultimum supplicium* still rests only on Caes. BC 1.84; L&S gives no clearer instance. Keep it, find a clearer one, or replace it with *suppliciō afficere/afficī*?
- **uxor**: should *uxōrem dūcere* ("very frequent", L&S) lead over *in mātrimōnium dūcere* for the man's side? Left as an alternative, as the brief requires.
- **arbor**: *arbōs*: only the `lepos` ruling's reasoning covers it, and its `forms` list has just *lepōs*. Should *arbōs* (and *honōs*) be added to that ruling's forms, or get a ruling of their own? L&S prints *arbŏs* and de Vaan leaves it unmarked.
- **familia**: pick-on: Traupman 36's example *Cūr omnēs in hāc familiā mē carpunt?* uses *familia* for the modern family, against the house rule. It is a quotation from Traupman, so I can't reword it to *in hāc domō*. Keep it, drop it, or mark it?
- **familia**: obedient: the example is cited as Cic. Rep. 1.61 with *valdē*; L&S has it at Rep. 1.39 (old numbering) without *valdē*. I could not reach a text of *De re publica* here, so I couldn't check the reading or the section.
- **hūc**: come-here: the lead *Ōcius hūc ades!* rests on Vergil alone, and L&S marks *hūc* with *adesse* as poetic (Verg. E. 2.45; 7.9; 9.39). The comic "come here", *Accēde hūc!* (Plaut. Men. 432; Ter. Ad. 970) or *Concēde hūc!*, may be the better lead. Both are already alternatives.
- **tandem**: after-all: should *tandem* leave this record altogether? L&S's "in the end, after all" rests on Lucr. 5.137 alone, and *tandem* already stands in finally-at-last.
- **tunc**: Publilius Syrus is cited in four styles across the records (about 31 "Publ.", 47 "Publil. Sent.", 6 "Publil. Syr.", 1 bare "Publil."; grateful has "Publil. D 4" in its evidence and "Publ. D 4" in its phrases). One form should be chosen; `docs/records.md` uses "Publil." / "Ps.-Publil.". This is a change across the whole lexicon, outside this brief.

## For the builder

- **victor**: None of my words had a page-pickup note.
- **victoria**: No page-pickup notes for group C.
- **vinum**: cursus: the word page should not pick up court-law, protest-demonstration, space, effort-attempt (Caes. BG 1.8.4), safe, sledge, ascension, hell, or the postal records' *cursuālis* (compounds of *currō* and the adjective *cursuālis*).
- **vinum**: opera: the page for *opera, operae f.* should not list collected-works (*opera omnia*, from *opus*), nor the examples in agricultural, rural, complete, whether, the-rest, grant-money, bring-near, display, saint, do-you-have-in-a-shop, and wake-someone-up, where *opera* is a form of *opus*.
- **vix**: None of group E's notes were page-pickup notes.
- **voluntas**: lumen: headlights and rear-lights use *lūmināria*, *lūmināre*, a different word (*lūmināre, lūmināris* n.); the page for *lūmen* should not list them among its forms.
- **vōtum**: interim: the kill record's *interimō* term and its example (Cic. Mur. 27, *interimendōrum sacrōrum causā*) should not be picked up by the page for *interim*.

## What each group did

### Group A

## Group A: sense-table follow-ups applied (2 December 2026)

Build: `build.py --out /tmp/site-A` passes; `consonantal_j.py --check` passes; `check_quantities.py` 0 unexplained. `verify3.py` listed one example (plebs), fixed.

### multitudo
**Applied**
- common-people: added `multitūdō, multitūdinis f.` (alternative, "the masses, the many (as against the few)"), evidence Cic. Off. 1.65 *ex errōre imperītae multitūdinis* and Cic. Fin. 1.25 *sed multitūdinem haec maximē allicit* (L&S II.A.2); the Off. line added as an example; L&S link. Sense II.A.2 lists `common-people`.
- population: Traupman phrase *regiō überrimae multitūdinis* → *ūberrimae* (German ü).

**Declined**: none. **For Jack**: none.

### plebs
**Applied**
- common-people: added `plēbs, plēbis f.` (alternative, "the common people, the masses"), evidence Cic. Tusc. 1.108 and Cic. Mil. 95 *plēbem et īnfimam multitūdinem dēlēnīre* (L&S II.A), comment on the Roman order vs. any people's commons; example Tusc. 1.108; L&S link. Sense "II.A, II.B" lists `common-people`.
- Table plebs: sense I example → *nōn enim populī, sed plēbis eum … magistrātum esse* (L&S has "(sc.: tribunum plebis)" there).

**Declined**: none. **For Jack**: none.

### comes
**Applied**
- New entry `companion` ("a person who goes with someone", noun, sermo): `comes, comitis m./f.` recommended, evidence Cic. Fam. 13.71, Cic. Verr. 2.1.64, Ov. M. 2.588 (L&S); examples Cic. Fam. 13.71 and Hor. C. 1.7.26 *ībimus, ō sociī comitēsque*; related company-companionship, accompany, friend. No record covered the person (company-companionship is the abstract). Sense I.A.a, I.A.b lists `companion`.

**Declined**: none. **For Jack**: none.

### fatum
**Applied**
- fate: bare evidence "Cic. Fat. 20 (Lewis & Short)" now quotes *mentem hominis voluntāte līberā spoliātam necessitāte fātī dēvinciunt*.
- Table fatum: note added on the masculine *fātus malus meus* in Petronius's freedmen (Petr. 42, 77).

**Declined**: none. **For Jack**: none.

### ibi
Nothing to do.

### invidia
**Applied**
- New entry `unpopular` ("disliked by many", adjective, verba): `invidiōsus, invidiōsa, invidiōsum` recommended (an adjective for an adjective headword; L&S III: Cic. Clu. 58, Cic. Att. 8.3.6), `in invidiā esse` alternative as proposed (Cic. Div. Caec. 14; Sall. J. 25.5, L&S II, citations only: L&S quotes no words); example Cic. Clu. 58; related popular, hatred, envy. Sense II lists `unpopular`.

**Declined**
- Note on L&S filing *sine invidiā* (Ter. And. 66) under the active sense: a remark on L&S's arrangement; the table's "other" gloss already gives both readings, and nothing in the lexicon depends on it.

**For Jack**: none.

### magnitudo
**Applied**
- size: removed the duplicate evidence line "Traupman 206" under *magnitūdō*.

### nobilis
**Applied**
- noble: added `nōbilis, nōbile` (alternative, "high-born, of a noble family; as a noun, a nobleman"), evidence Sen. Ep. 44.5 and Cic. Cael. 31 (L&S II.B); example Sen. Ep. 44.5 *nōn facit nōbilem ātrium plēnum fūmōsīs imāginibus*; L&S link. Sense II.B lists `noble`.
- classic-lasting: evidence "Lewis & Short, s.v. nōbilis" → Liv. 2.5 *ut arcendīs sceleribus exemplum nōbile esset* (L&S).
- famous: gloss "well known, famous; of noble birth" → "well known, famous" (the comment already explains the noble sense).

**Declined**: none.

**For Jack**
- noble: should *nōbilis*, the usual classical word for noble birth, lead over *generōsus*? Left as an alternative, as the brief requires.

### prior
**Applied**
- get-in-first: added `prior, prius` (alternative, "first (of two), the one who does it first", grammar "adjective, comparative, agreeing with the subject of the verb"), evidence Caes. BC 1.66 and 1.82 (L&S I.A); example Caes. BC 1.66; L&S link. Sense 2 (I.A, "first (of two to act)") lists `get-in-first`.
- front-forepart: Plin. NH 11.131 *ā priōre parte capitis* → *ā priōrī parte capitis*, as L&S prints (line marked L&S).
- first-come-first-served: stray comma in "the Decretals of Gregory IX, book 3,." removed.

**Declined**
- Genitive for *prior, prius* in the records: the house writes comparatives without it (*melior, melius*; *major, majus*; *superior, superius*), so the records are consistent; the table's fuller form is only its heading.
- L&S's "Vell." for Livy under *prius potiusque*: nothing in the lexicon cites the wrong references; priority already cites Liv. 8.29.2.

**For Jack**
- first-come-first-served: the source line "the Decretals of Gregory IX, book 3." still lacks its title and chapter, and the comment quotes *quī prior est tempore, jūre potior esse vidētur* from them. The text isn't available here to give the reference. (The familiar form *quī prior est tempore, potior est jūre* is usually cited from the Liber Sextus's regulae iuris, not Gregory IX's Decretals; that's worth checking too.)

### quare
**Applied**
- why: the term `quārē` → `quārē (quā rē)`, as in therefore, so the word has one head; its grammar "adverb (quā rē)" → "adverb".

### secundus
Nothing to do.

### templum
**Applied**
- temple: evidence "Cic. Verr. 2.4.94: *Herculis*" (a bare genitive) → Hor. C. 3.6.2 *dōnec templa refēceris* (L&S).

### turpis
**Applied**
- disgraceful: `turpis, turpe` gets evidence Cic. Fin. 2.97 and Cic. Off. 1.123 (L&S III).
- disgraceful: added `turpe est` (alternative, "it is a disgrace, it is shameful (to do something)", impersonal with the infinitive), evidence Cic. Off. 2.77 and Lael. 61 (L&S III.c); example Lael. 61 *benevolentiam adsentandō colligere turpe est*. Sense III.c lists `disgraceful`.

**Declined**: none. **For Jack**: none.

### vestis
**Applied**
- change-clothes: added `vestem mūtāre` (alternative, "change one's clothes"), evidence Ter. Eun. 3.5.61, Liv. 22.1.3, Sen. Ep. 18.2 (L&S s.v. *vestis* I.A.2.b, citations only), comment on the mourning sense; L&S link. Sense I.A.2 lists `change-clothes`.
- bedspread: added `strāgula vestis` (alternative), evidence Hor. S. 2.3.118–119 (the quotation the rot record has) and Cic. Rosc. Am. 133, Liv. 39.6 (L&S s.v. *strāgulus*); the Horace line added as an example; L&S link. Sense II.1 lists `bedspread`.
- clothes: *vestītus muliebris* put in a `lang="la"` span; `vestis` gets Cic. Verr. 2.4.103 and Plaut. Most. 1.3.10 (L&S) before Traupman 117; L&S vestis link.

**Declined**: none. **For Jack**: none. (Seen in passing: bedspread's *peristrōma* and *opertōrium* have bare evidence lines "Plaut.", "Cic.", "Sen."; not touched.)

### vulnus
**Applied**
- wound: evidence lines "Ter." and "Cic." → Ter. Eun. 4.7.9 *quī abstergērem volnera?* and Cic. Mil. 65 *vulnus in latere* (L&S); example added, Cic. de Or. 2.249 *claudicāre ex vulnere ob rem pūblicam acceptō*.

### builder
- none.

### Group B

## Group B: proposals and editor's notes acted on (2 December 2026)

Words: adhuc aura communis femina ideo juvenis membrum numen procul regio sidus tergum umbra victor.
Build `--out /tmp/site-B` passes; `consonantal_j.py --check` passes; `check_quantities.py`: 0 unexplained.

### adhūc
**applied**
- not-yet: added the term `adhūc nōn` (alternative, classical, gloss "not as yet, not so far"). Evidence: Cic. Verr. 2.2.65 *cupidissimī veniendī maximīs injūriīs affectī, adhūc nōn vēnērunt* (Lewis & Short). Short comment. Example: Petr. 74.2 *quid vōs, adhūc nōn cēnāstis?*, copied from you-plural. Added the L&S adhuc link to the sources. The record was reviewed, so it is set back to draft (2026-12-02, by Jack kept).
- senses/adhuc II.B: concepts ["not-yet"].
- still-yet and be-awake: example source `Plaut. <em>Most.</em> 383, 373b` changed to plain `Plaut. Most. 383, 373b`.
- still-yet: added a sentence to the comment saying that, of a state that still goes on, *adhūc* is apparently not Cicero's (Lewis & Short), though Terence and Livy have it.

**declined**
- "One of the two line numbers should go": both numbers are right. The exchange puts together two different lines of the play, Most. 383 *Etiam vigilās?* and Most. 373b *Vigilō, cedo bibam* (latinitas loci-plautus, "Prīmum discenda" 2). Dropping either number would misattribute half of it.

**for Jack**
- *Etiam vigilās? — Vigilō.* (still-yet, be-awake) is a splice of Most. 383 and 373b, and *Vigilō* is cut short. It should either be cited as two lines or reduced to Most. 383 alone. The sense also needs deciding. Lewis & Short (s.v. *etiam* II.E) takes *etiam vigilās?* (Most. 2.1.35) as an impatient question: "at once, immediately", i.e. "will you wake up?". The record's English "Are you awake yet?" is close to that reading. The still-yet comment instead offers the line for "are you still awake?", and that is what L&S's reading contradicts.

### aura
Nothing to do. verify3: 0.

### commūnis
**applied**
- New record `halves` ("halves!", a claim to a share of something found; phrase; sermo). Term `In commūne!` (recommended, classical). Evidence:
  - Phaedr. 5.6.3 *heja, inquit, in commūne quodcumque est lucrī!* This was read in a text: the latinitas loci-phaedrus, checked against Müller's Teubner, numbers it V 6, 3, where Lewis & Short has 5.7.3.
  - Sen. Ep. 119.1 (Lewis & Short).
  - Example: Phaedr. 5.6.1–3. related: share, find.
- senses/communis I.B: concepts ["halves"]. Added the cry *in commūne!* "halves!" to the sense's construction line.

**for Jack**
- Sen. Ep. 119.1 is cited on Lewis & Short's word alone. The Seneca loci collection does not have the passage, so its words were not read.

**verify3**
- One hit: Cic. Lael. 65. The table leaves out L&S's bracketed *(amicum)*, as the rules for sense tables require. No change.

### fēmina
**applied**
- New record `female` (of the sex that bears young; noun/adjective; verba, also under natura). It is modelled on male.
  - Term `fēmina, fēminae f.`, with a grammar line on its use beside an animal's name.
  - Evidence: Cic. N.D. 2.128 *aliae marēs, aliae fēminae sunt* and Cic. Leg. 2.57 *porcō fēminā piāculum patī* (both Lewis & Short).
  - Examples: Varr. LL 9.56 and Liv. 22.1.13, copied from male.
  - male.json: "female" added to related.
- senses/femina I.B: concepts ["female"].
- woman: gave the fēmina term the evidence Cic. Fam. 5.8.2 *praestantissima omnium fēminārum* (Lewis & Short).
- nut-bolt: the comment on *cochlea fēmina* now names Vitruvius's *cardō fēmina*, the socket that takes the tenon *cardō masculus* (L&S s.vv. *cardō*, *fēmina*). Added L&S links for cardo and femina to the sources.

### ideō
**applied**
- have-possess: the citation Phaedr. 4.25.16–21 is now 4.25.16, in both the evidence and the example. The quoted words are line 16 alone.
- The text *nihil labōrās? ideō, cum opus est, nīl habēs* stays as it is. The loci collection checked that reading (the question mark and *nīl*) against Müller and the Latin Library. L&S's 4.23.16 and *nihil* belong to an older text.

### juvenis
**applied**
- young: the grammar line now reads "adjective and noun of common gender (m./f.), third declension; comparative jūnior" (macron added, per L&S *jūnĭor*).
- young: added evidence Cic. Sen. 33 *ferōcitās juvenum* (Lewis & Short).

**declined**
- Writing the dictionary form as `juvenis, juvenis m./f.`. The term answers an adjective headword. Adding a gender would make the builder read it as a noun. It would also split it from the same form in youthful.json. The gender now stands in the grammar line instead.

### membrum
**applied**
- New record `limb` (an arm or a leg; noun; corpus).
  - Term `membrum, membrī n.` (recommended). Evidence: Cic. Fin. 3.18 *jam membrōrum, id est partium corporis, … ut manūs, crūra, pedēs* (Lewis & Short).
  - Example: Cic. Div. 1.120 *animal membra porrigit, contrahit*, copied from stretch-out.
  - related: arm, leg, body, stretch-out.
- senses/membrum I: concepts ["limb"].
- member: the register of the membrum term changed from "in hōc sēnsū vōx plērumque poētica: Ov." to "in hōc sēnsū vōx poētica et post Augustum: Ov., Sen., Suet.". The wording follows an existing label of the same kind.

**for Jack**
- fatigue and senses/membrum cite Plautus as "Plaut. Stich. 2.2.12". That is act and scene numbering with no Lewis & Short mark, against drafting.md. I did not copy that example into limb.

### nūmen
Nothing to do. verify3: 0.

### procul
**applied**
- away-from: the grammar line now reads "with ab + ablative, or the ablative alone (Livy, Tacitus, verse)", per Lewis & Short's citations.

**declined**
- Note 2, the L&S "not in Cic., Cæs., or Sall." restriction: it concerns only how the sense table reads L&S. Nothing in a record to change.

**for Jack**
- dish-of-the-day: Hor. S. 2.6.105 *procul exstrūctīs … canistrīs* is translated "close by". Lewis & Short gives *procul* no sense "near". Deciding between the old gloss "near at hand" and "some way off" needs a commentary I cannot read here.

### regiō
**applied**
- opposite: added the term `ē regiōne (+ gen.)` (alternative, classical, gloss "opposite, facing, directly across from", grammar "with the genitive, sometimes the dative"). Evidence: Caes. BG 7.36 *erat ē regiōne oppidī collis* and Cic. N.D. 2.103 *cum est ē regiōne sōlis* (both Lewis & Short s.v. *regiō*). Example: Caes. BG 7.36. Added the L&S regio link to the sources.
- senses/regio I.B: concepts ["opposite"].
- area: deleted the second, bare "Traupman 206" from the regiō term's evidence.
- population: *überrimae* was already corrected to *ūberrimae* by another agent before I reached it.

**declined**
- "One of the two Traupman pages may be wrong": both are right. The phrase is on Traupman p. 203 (the topical list) and p. 302 (the English–Latin vocabulary), by the BOOKPAGE markers in the text.

### sīdus
**applied**
- star: gave the sīdus term the evidence Cic. Rep. 6.15 *illī sempiternī ignēs, quae sīdera et stēllās vocātis* (Lewis & Short). Added a comment: only plural in Cicero, Caesar, and Quintilian; the singular is chiefly poetic (Hor. C. 4.8.31, Ov. M. 3.594).
- sky: the source "Ov. <em>Met.</em> 1.84–86" is now plain "Ov. Met. 1.84–86".

### tergum
**applied**
- back-body: gave the tergum term the evidence Liv. 3.55.14 *tergō ac capite pūnīrī* and Cic. N.D. 2.159 *boum terga* (both Lewis & Short), beside Traupman 57.
- back-body: removed a repeated L&S tergum link from the second line of the sources.

### umbra
**applied**
- shade: gave the umbra term the evidence Cic. de Or. 1.28 *illa platanus, cujus umbram secūtus est Sōcratēs* (Lewis & Short) and Verg. E. 1.4 *tū, Tītyre, lentus in umbrā* (the record's own example).

### victor
**applied**
- himself: "Publ. B 21" changed to "Publil. Sent. B 21", to match victory and the form most records use.

**for Jack**
- Across the lexicon Publilius is cited about 50 times as "Publ." and about 80 times as "Publil. Sent.". The builder accepts both. A single form needs a lexicon-wide pass.

**verify3**
- One hit: Cic. Div. 2.56. The table leaves out L&S's bracketed *(aves)*, as the rules for sense tables require. No change.

### builder
- None of my words had a page-pickup note.

### Group C

## Group C: sense-table follow-ups applied (2 December 2026)

Build: `build.py --out /tmp/site-C` passes; `consonantal_j.py --check` passes; `standing_notes.py` clean; `check_quantities.py` reports 0 unexplained. Every record I touched was a draft already, so no `review` field changed (the new record is a draft dated 2026-12-02).

`verify3.py` listed three examples (agmen ×2, laetus ×1). All three already match Lewis & Short. The script was thrown by OCR slips in the article (*formi cas*, *Brundisic nsque*) and by L&S's own explanatory "(proelii)" in Tac. Ann. 12.40, which the example rightly leaves out. Nothing changed.

### agmen
**Applied**: none (no proposals or notes). `verify3` mismatches are OCR only (see above).
**Declined**: none. **For Jack**: none.

### auris
**Applied**
- in-a-low-voice: added `in aurem dīcere` (alternative, classical, "say in someone’s ear, whisper to someone"). Evidence: Cic. Fragm. ap. Macr. S. 3.12 *in aurem Pontius, Scīpiō, inquit, vidē quid agās*, and Hor. S. 1.9.9 (both L&S s.v. *auris*). The comment notes *ad aurem* (Cic. Fin. 2.69). Added the Pontius example and the L&S *auris* source line. Sense "in someone’s ear" now lists `in-a-low-voice`.
- ear: `auris, auris f.` had only Traupman. Put two L&S citations before it: Plaut. Ps. 1.5.52 *Face, sīs, vocīvās aedīs aurium* and Cic. Fin. 2.69 *eam tantum ad aurem admonērent*.

**Declined**: none.

**For Jack**
- A possible new entry, "sleep easy (have nothing to worry about)": *in utramvīs aurem dormīre* (Ter. Heaut. 342; Plaut. Ps. 1.1.122; Plin. Ep. 4.29; L&S I). The drafter left this to you. The phrase is comic and proverbial, and today it appears only as an example under either and whichever.

### cupiditas
**Applied**
- greed: added `cupiditās, cupiditātis f.` (alternative, "greed, covetousness"). Evidence: Cic. Rosc. Am. 101 *nisi ipsōs caecōs redderet cupiditās et avāritia et audācia* and Quint. 5.12.6 *cupiditās causa sceleris fuit* (L&S II.B.1). The comment notes *cupiditās pecūniae* (Caes. BG 6.22). Added the Quintilian example and the L&S *cupiditas* source line. Sense II.B.1 lists `greed`.
- desire, less: Liv. praef. 12 (*adeō quantō rērum minus, tantō minus cupiditātis erat*) now uses the wording of the-more-the-more in all three records: "so true was it that the less wealth there was, the less greed". This restores the past tense and the sense of greed.

**Declined**
- fortify: the note asked whether the Verr. 2.5.39 example (marked "(Lewis & Short)") came from the article *mūniō*. It does, under *mūnītus*. *mūniō* is the record's own word, so the plain mark is right by the rules. I reverted the s.v. I had briefly added.

**For Jack**: none.

### flamma
**Applied**
- burn-set-fire: added `flammam concipere` (alternative, classical, "catch fire, take fire"), next to `ignem concipere`. Evidence: Caes. BC 2.14.2 (L&S s.v. *flamma*). Added the L&S *flamma* link to the dictionary line. Sense I lists `burn-set-fire`.
- flame: `flamma, flammae f.` had only Traupman. Put two L&S citations before it: Caes. BG 6.16.4 *circumventī flammā* and Cic. de Or. 2.222 *flammam ā sapiente facilius ōre in ārdente opprimī quam bona dicta teneat*.

**Declined**
- milky-way, *circus* vs L&S's *circulus* (Cic. Rep. 6.16): the Latin Library text reads *inter flammās circus ēlūcēns*, and so does the record, which is not marked as L&S's. No change.
- darling and the surname Flamma: the notes themselves say no change is needed.

**For Jack**: none.

### immortalis
**Applied**: see memoria (eternal).

**Declined**
- The suggestion to mark the eternal example "(Lewis & Short s.v. *sempiternus*)": *sempiternus* is a term of that record, so the plain mark was correct. The point is moot anyway, since the quotation has been replaced by the text itself (see memoria).
- L&S's "Sall. J. 90, 49" for *nēmō ignāviā immortālis factus est* (really Jug. 85.49): no record or table uses it.

**For Jack**: none.

### laetus
**Applied**
- pour-rain: Verg. G. 1.324–326 *sata laeta*: changed "the happy crops" to "the thriving crops" (L&S II.G and 2).

**Declined**
- weed and water-plants: the note itself finds their English right. The late-Latin homograph needs nothing.

**For Jack**: none.

### memoria
**Applied**
- today-nowadays: added `nostrā memoriā` (alternative, classical, "in our time, within living memory"). Evidence: Cic. Font. 13 *quod persaepe et nostrā, et patrum memoriā accidit* (L&S s.v. *memoria*). The comment sets it apart from *hodiē*. Added the example and the L&S *memoria* link. Sense II.B.1 lists `today-nowadays`.
- eternal: *immortālis memoria et sempiterna* (Plaut. Mil. 3.3.15) is L&S's summary under *sempiternus*, not Plautus's words. I read the Latin Library text: *Sī quid faciendum est mulierī male atque malitiōsē, / ea sibi immortālis memoriast meminisse et sempiterna* (887–888). The evidence is now `Plaut. Mil. 888: ea sibi immortālis memoriast meminisse et sempiterna`. The example now quotes both lines (Plaut. Mil. 887–888) with new English. The L&S mark was dropped because the lines were read in the text. The line numbers come from the Latin Library page, which labels only every fifth line.

**Declined**: none. **For Jack**: none.

### odium
**Applied**: none. **Declined**: the note on the homograph *ōdīum* (concert hall) needs nothing; *opera* has *ōdēum*. **For Jack**: none.

### prope
**Applied**
- it-wont-be-long: added `Prope adest (cum …).` (alternative, classical, "the time is near (when …), it won’t be long (before …)"). Evidence: Ter. And. 1.1.125 *prope adest, quom aliēnō mōre vīvendum est mihi* and Plaut. Men. 5.6.25 *prope est, quandō herus pretium exsolvet* (L&S s.v. *prope*, I.B.1). The comment covers *cum/quandō/ut* and *prope est*. Added the Terence example and the L&S *prope* link. Sense I.B.1 lists `it-wont-be-long`.
- almost-there: the note was right. In Aul. 100–102 (Latin Library) it is Good Fortune who "never comes to our house, though she is close by". The maid says it; no shrine is meant. I rewrote the comment to match.

**Declined**: none.

**For Jack**
- The same Terence passage is cited three ways: "Ter. Ph. 211–211f" (almost, example), "Ter. Ph. 211c–211d" (almost, evidence), and "Ter. Ph. 210–211" (no-answer). The right numbering depends on the Oxford text's lettered lines, which I cannot read here.

### religio
**Applied**
- New entry `qualms` (noun, sermo): `religiō, religiōnis f.` (recommended, classical, "a scruple, a qualm"). Evidence: Ter. Heaut. 2.1.16 *nihil esse mihi, religiōst dīcere* and Plaut. Curc. 2.3.71 *religiō fuit, dēnegāre nōluī* (L&S II.A.1). The comment covers *religiō est (mihi)* + infinitive and *nūlla mihi religiō est* (Hor. S. 1.9.71). Both quotations are examples. Related: conscience, hesitate, against-my-better-judgment, religion. I first checked "qualm(s)", "scruple(s)", "conscience", "hesitate", "feel right", and "reluctant"; no record covered it. I wrote *religiōst* joined, as the loci collections write prodelision (L&S prints *religio'st*). Sense II.A.1 lists `qualms`.

**Declined**: none.

**For Jack**
- Cicero's *De natura deorum* is cited in three styles across the records: "Cic. N.D." 172 times, "Cic. ND" 144, "Cic. N. D." 48. Unifying them is a global pass and a choice of style, not a small fix.

### silva
**Applied**: none (no proposals or notes). **Declined**: none. **For Jack**: none.

### tertius
**Applied**
- third: put Plaut. Bacch. 4.4.66 *vōs duo eritis, atque amīca tua erit tēcum tertia* (L&S) before Traupman 253 as the term's evidence.

**Declined**: none. **For Jack**: none.

### unda
**Applied**
- wave: `unda, undae f.` had no evidence. Added Plaut. Mil. 2.6.33 *mare plēnum undārum* and Liv. 24.34.11 *prōra remissa subitō nāvem undae adflīgēbat* (L&S).

**Declined**: none. **For Jack**: none.

### victoria
**Applied**: none.

**Declined**: none.

**For Jack**
- Publilius Syrus is cited five ways: "Publil. Sent." 77, "Publ." 52, "Publil." 16, "Publil. Syr." 10, "Publ. Syr." 2. For example, *Bis vincit quī sē vincit in victōriā* is "Publil. Sent. B 21" in victory but "Publ. B 21" in himself. One form should be chosen; this is a global pass.

### Builder
- No page-pickup notes for group C.

### Group D

## Group D: sense-table follow-ups applied (2 December 2026)

Build: `build.py --out /tmp/site-D` passes; `consonantal_j.py --check` passes; `check_quantities.py` 0 unexplained; `standing_notes.py` clean. `verify3.py` listed one example (cursus), fixed. No reviewed record was touched, so no review state changed.

### amicitia
**Applied**
- make-friends (new record, sermo, verb): `amīcitiam jungere (cum aliquō)` recommended (Cic. Deiot. 9; Lucr. 5.1019, L&S, which gives no quotation), `amīcitiam contrahere (cum aliquō)` (Cic. Am. 14, L&S) and `amīcitiam incipere` (Ter. And. 3.3.7, L&S) as alternatives; comment points to *in grātiam redīre* for making friends again. No example: L&S quotes none for these phrases. Sense I lists `make-friends`.
- friendship: the term gains the evidence Plaut. Ps. 1.3.4 *jam diū ego huic bene et hic mihi volumus, et amīcitia est antīqua* (L&S), and the record gains the example Cic. Amic. 20 (*est enim amīcitia nihil aliud nisi …*), copied word for word from favour-goodwill.

**Declined**: none.

**For Jack**
- The *Laelius* is cited as both "Cic. Lael." and "Cic. Amic." (about 130 each). Which should be used everywhere? Changing it means editing about 260 lines in many records, so it waits for his choice.

### auxilium
**Applied**
- help: `auxilium, auxiliī n.` gains the evidence Ter. Phorm. 5.1.2 *unde auxilium petam?* (L&S), and a comment on *auxiliō esse* + dat. (Ter. Heaut. 5.2.39), *auxilium ferre* + dat. (Ter. And. 1.1.115), and *auxilium petere ab aliquō* (L&S). The note's "Caes. BG 1.13" for *auxilium ferre* is not in L&S's article, so Terence is cited instead.

**Declined**: none. **For Jack**: none.

### cursus
**Applied**
- run: added `cursus, cursūs m.` (alternative, "running, a run (the noun)"), evidence Hor. Ep. 1.18.51 *cursū superāre canem* and Caes. BG 2.23 *mīlitēs cursū exanimātī* (L&S); comment on *cursū*, *magnō cursū* (Caes. BG 3.19). Example *cursū superāre canem* (L&S); L&S link added. Sense I.A.1 lists `run`. (The proposal's Cic. Sen. 58 is not in L&S's article, so it is not used.)
- Table, sense II: *cursus vōcis per omnēs sonōs* → *per omnīs sonōs*, as L&S prints it (*omnis*).

**Declined**
- Note on career (Cic. Off. 1.117, Fam. 3.11.2): the note itself found nothing to change.
- Note on the modern uses (development-cycle, email, the postal records) not being filed under any sense: a remark only, nothing to change.

**For Jack**: none.

### forum
**Applied**
- market: added `forum, forī n.` (alternative, "market, market-place (as a place for buying and selling)"), evidence Varr. LL 5.145 *quae vēndere vellent quō cōnferrent, forum appellārunt* and Sall. Jug. 47.1 *forum rērum vēnālium* (L&S), with a comment setting it against *mercātus* and *macellum*. Example Sall. Jug. 47.1 *forum rērum vēnālium tōtīus rēgnī maximē celebrātum* (L&S); L&S link added. Sense II.A lists `market`.
- forum: the term gains the evidence Liv. 23.19.18 *statua ejus Praeneste in forō statūta* (L&S).
- vegetable-market: the evidence lines "Varr. L.L. 5.146" and "Liv." are now one line, "Varr. LL 5.146; Liv. 21.63.3 (Lewis & Short s.v. *forum*)"; L&S *forum* link added.
- fish-market: "Plaut. Curc. 4.1.13, as cited by L&S" → "Plaut. Curc. 4.1.13; Varr. LL 5.146; Liv. 26.27.3 (Lewis & Short s.v. *forum*)"; L&S *forum* link added.

**Declined**: none. **For Jack**: none.

### imperator
**Applied**
- general-military: removed the two repeated L&S lines (*dux*, *imperātor*) from the sources; the *imperātor* term's bare "Lewis & Short s.v. *imperātor*" is now Caes. BC 3.51.4 *aliae sunt lēgātī partēs, aliae imperātōris* (L&S).

**Declined**: none. **For Jack**: none.

### libido
**Applied**
- whim (new record, verba, noun): `libīdō, libīdinis f.` recommended ("whim, caprice, wilfulness"; Cic. Fam. 9.16.3, L&S II.A), `ad libīdinem (suam)` ("at one's whim, just as one pleases"; Cic. Rosc. Am. 49.141, Liv. 25.21, L&S), and `ex libīdine` ("arbitrarily"; Sall. C. 8, quoted as L&S prints it, *ex lubīdine magis, quam ex vērō*), all alternatives after the first. The comment warns that the plural is usually "lust". Example Sall. C. 8 (L&S). Sense II.A lists `whim`.
- lustful: the *libīdō* evidence "Cic. Tusc. 4.11" (desire in general, L&S I) is now Liv. 1.57 *mala libīdō Lucrētiae per vim stuprandae* (L&S II.B).
- labour: Ter. And. 1.1.51 brought to L&S's words (*ingenium est omnium hominum ab labōre prōclīve ad libīdinem*; the record had *ut … ā labōre*), and the English now has "self-indulgence" for "pleasure".

**Declined**: none.

**For Jack**
- whim: *libīdō* as the answer for "whim" is right by L&S II.A, but the word chiefly means desire and, in the plural, lust. Does he want it leading a record for something often said about a child's fancies? If not, *ad libīdinem (suam)* can lead and the headword become "on a whim".

### mons
**Applied**
- mountain: the evidence lines "Traupman 204–206" and "Traupman 205" are now one line, and Cic. N.D. 2.98 *montium altitūdinēs* (L&S) stands before it.

**Declined**
- ridiculous (*parturient* against L&S's *parturiunt*): the note itself says the record is right.

**For Jack**: none.

### opera
**Applied**
- available-free: added `operae est (mihi)` (alternative, "I have time (for it)", impersonal with a dative), evidence Plaut. Truc. 4.4.30 *operae ubi mihi erit, ad tē vēnerō* and Liv. 5.15 *sī operae illī esset* (L&S). The comment says the idiom belongs to early Latin and Livy (L&S) and gives *operae nōn est* (Plaut. Merc. 5.2.77) and Cicero's *deest mihi opera* (Q. Fr. 3.4.4). Example Truc. 4.4.30 (L&S); L&S link added. Sense II.B lists `available-free`.
- fishing-boat: *Mea operā, labōre …* → *Meā operā, labōre et rēte et horiā?*
- usually: *cui opera vīta erat* → *cui operā vīta erat* (ablative, as in after-all).

**Declined**: none.

**For Jack**
- Ter. Ph. 363–364 is *cui* in usually and *quoi* in after-all. Which one the edition prints can't be checked here, so neither was changed.

### pudor
**Applied**
- shame-feeling (new record "shame", sense "the feeling", sermo, noun): `pudor, pudōris m.` recommended, evidence Plaut. Ep. 2.1.1 *ibi eōs pudor dēserit* and Cic. Tusc. 4.19 *ut pudōrem rubor, terrōrem pallor cōnsequātur* (L&S). The comment points to *mē pudet*, *dēdecus*, and shyness. Example Cic. Tusc. 4.19 (L&S). Sense I (the feeling) lists `shame-feeling`.
- what-a-shame: *Prō pudor!* is now period `post-classical`. Its only evidence is Petronius and Martial, and its comment already says that L&S's instances are all post-Augustan. This also brings it into line with *prīmā faciē* (apparently-seemingly).

**Declined**: none. **For Jack**: none.

### reus
**Applied**
- charge-accusation: *aliquem reī capitālis reum facere* now has the source "Cic. Verr. 2.2.94 (Lewis & Short s.v. *reus*); Traupman 193, 268". The duplicate in the other order (*aliquem reum capitālis reī facere*, Traupman 268) is removed. Three repeated L&S lines in the sources (*accusatio*, *insimulatio*, *calumnia*) are also removed.

**Declined**: none. **For Jack**: none.

### somnus
**Applied**
- sleep: `somnus, somnī m.` gains the evidence Cic. Rep. 6.12 *nē mē ē somnō excitētis* (L&S).

**Declined**: none. **For Jack**: none.

### timor
**Applied**
- dont-be-afraid: added `Omitte timōrem!` (alternative, "stop being afraid, put away your fear"), evidence Cic. Rep. 6.10 *ades animō et omitte timōrem* (L&S), with a comment on the *Dream of Scipio*. Example Rep. 6.10 (L&S); L&S *timor* link added. Sense I.A lists `dont-be-afraid`.
- fear: the *timor* evidence "Cic. Tusc. 4.19 (L&S)" now quotes the passage: *dēfīniunt timōrem metum malī appropinquantis*.

**Declined**: none. **For Jack**: none.

### usque
**Applied**
- great-excellent: *ūsquīn valuistī?* → *Ūsquin' valuistī?*, under the house rule for clipped *-ne* (as in im-glad-youre-back).

**Declined**: none.

**For Jack**
- The source "Plaut. Most. 448–449c" was left as it stands. The note calls the "c" stray, but other Plautus citations here carry letters too (question: "Plaut. Men. 914c"), so it may be a line number of Leo's text in the Perseus edition. This needs checking against the text.

### vinum
**Applied**
- wine: `vīnum, vīnī n.` gains the evidence Cic. Sen. 65 *ut enim nōn omne vīnum, sīc nōn omnis nātūra vetustāte coacēscit* (copied from every). Added `vīnum ātrum` (alternative, classical, "red wine (dark wine)"), and `vīnum album` gains Plautus as evidence. Both rest on Plaut. Men. 914c *album an ātrum vīnum pōtās?*, copied from question. L&S links for *vinum* and *ater* added.

**Declined**: none.

**For Jack**
- *vīnum ātrum* rests on the Plautus line only: L&S's *āter* does not cite wine. Should it stand as a term, and should it lead over the modern *vīnum rubrum* and *vīnum sanguineum*?
- rum (*vīnum Indicum*) and gin (*vīnum jūniperum*) are spirits, but the table files them under sense II.C, "wine made from other fruit". Should they be taken out of that sense's concepts?

### builder
- cursus: the word page should not pick up court-law, protest-demonstration, space, effort-attempt (Caes. BG 1.8.4), safe, sledge, ascension, hell, or the postal records' *cursuālis* (compounds of *currō* and the adjective *cursuālis*).
- opera: the page for *opera, operae f.* should not list collected-works (*opera omnia*, from *opus*), nor the examples in agricultural, rural, complete, whether, the-rest, grant-money, bring-near, display, saint, do-you-have-in-a-shop, and wake-someone-up, where *opera* is a form of *opus*.

### Group E

## Group E: applied, declined, for Jack

Build (`--out /tmp/site-E`) and `consonantal_j.py --check` pass; `check_quantities.py` reports 0 unexplained.

### amnis
**Applied**
- river: the evidence line "Cic. Or. 39" (a simile for Herodotus's style, L&S II.C) replaced by a literal one, Verg. A. 4.164 *ruunt dē montibus amnēs* (Lewis & Short, I).

**Declined**: none. **For Jack**: none.

### caedēs
No proposals, no notes, verify3 clean.

### dignitās
**For Jack**
- Sense 4's example *praeclāra et plēna dignitātis domus* is word for word from Lewis & Short, and the table already cites Off. 1.138 in place of L&S's "1, 39". But L&S has recast the text: as I remember it, Cicero wrote *quod praeclāram aedificāsset in Palātiō et plēnam dignitātis domum*, in the accusative. I could not check this against an edition here. Keep it as L&S's line, quote the accusative from a text, or drop it.

### fuga, impetus
No proposals, no notes, verify3 clean.

### lītus
**Applied**
- shore: *lītus* had only Traupman 277 as evidence. Added Cic. Top. 32 *solēbat Aquilius quaerentibus, quid esset lītus, ita dēfīnīre: quā flūctus ēlūderet* (Lewis & Short) and the record's own Cic. Brut. 197 line ahead of it.

### mora
**Applied**
- New record `delay-noun` ("delay", sense "a holding up, a wait", noun, tempus). *mora, morae f.* is recommended (Caes. BC 3.75; Cic. Mil. 54). *dīlātiō, dīlātiōnis f.* is an alternative for a postponement (Liv. 21.52; Cic. Phil. 3.2). Three Lewis & Short examples (Ter. And. 3.4.14 *per mē nūlla est mora*; Cic. ad Brut. 1.18.1 *sine morā*; Caes. BC 3.75). It is related to delay-linger, put-off, immediate-time, keep-someone-waiting, and delayed-flight. Sense I.A of the table now lists it.
- keep-someone-waiting: *(alicui) in morā esse* now has classical evidence ahead of M-O: Ter. And. 3.1.9 *nē in morā illī sīs* (Lewis & Short) and Plaut. Trin. 277–279 *neque tibi erō in morā*.
- pause: the evidence for *mora* now reads *morae, respīrātiōnēsque*, with Lewis & Short's comma, matching its "(Lewis & Short)" mark and the table.
- verify3 flagged sense 4 (Liv. 30.16.14). This is a false alarm: the example has the house *trājiceret* for L&S's *traiceret*, and the script folds j to i, so it compares *traiiceret* with *traiceret*. No change.

**Declined**
- The homographs *mora* (the fish) and *mora* (the Spartan division): they are not everyday words and need no record. The table's note already names them.

### plēnus
**Applied**
- on-the-double: added *plēnō gradū* as an alternative, "at full pace, at the double (of marching)", with Liv. 4.32.10 *peditum aciem īnstrūctam plēnō gradū in hostem indūcit* (Lewis & Short s.v. *gradus*) as evidence and as an example. The comment sets the quick march apart from *curriculō*, running. L&S *gradus* added to the sources. Table sense I.B.4.
- comprehensive: added *plēnus, plēna, plēnum* as an alternative, "full, detailed (of a letter, an account, a speech)", chiefly comparative. Evidence: Cic. Fam. 11.12.1 *… ūnam brevem, duās plēniōrēs* and Caes. BC 1.53 *plēniōra scrībere* (both Lewis & Short). The Cicero line is also an example. L&S *plenus* added to the sources. Table sense I.B.8, II.B.1.
- full-moon: the bare "Plin." is replaced by Caes. BG 4.29.1 *eādem nocte accidit ut esset lūna plēna*.
- full-of: Cic. Font. 11 *Gallia est plēna cīvium Rōmānōrum* (Lewis & Short) now stands before Traupman 319.

### puella
**Applied**
- there-direction: the English of Hor. C. 4.11.9–10 now reads "maids mixed with serving boys run this way and that". It was "girls and boys together"; L&S files the passage under *puella* "maidservant" (II.B).

### rūrsus
**Applied**
- forward: added *rūrsum prōrsum* as an alternative, "back and forth, to and fro", register *vōx cōmica: Ter.*, with Varro's *rūrsus ac prōrsus*. Evidence: Ter. Hec. 3.1.35 and Varr. ap. Non. 384.32 (Lewis & Short s.v. *rūrsus*). The comment says L&S has this sense only before the classical period. L&S *rursus* added to the sources. Table sense I.
- again: the term is now *rūrsus (rūrsum)*, so that the many *rūrsum* examples get linked. The early-Latin "back" is dropped from the gloss. The bare "Lewis & Short s.v. rūrsus" is replaced by Caes. BG 1.25 *rūrsus īnstāre et proelium redintegrāre coepērunt* (Lewis & Short).

**For Jack**
- The same Terence line is cited as Hec. 315 in forward and in the table, and as Hec. 314 in frantic. L&S has Hec. 3.1.35. If Act III scene 1 begins at line 281, that is line 315, but I could not check an edition. The new *rūrsum prōrsum* term carries L&S's own number with its mark.

### soror
**Applied**
- sister: the term now has Plaut. Curc. 5.2.57 *Salvē, mea soror. — Frāter mī, salvē.* (Lewis & Short) ahead of Traupman, and the same line as an example. The sources line "The grouped card gave no source for this word." was not a citation, so it is replaced by the Lewis & Short link for *soror*.

### tribūnus
**Applied**
- tribune: the comment no longer says that the word needs its genitive or adjective. It now says that alone, especially in the plural, it usually means the tribunes of the people (L&S V), and that the others take *mīlitum*, *mīlitāris*, or *aerārius*, the last being the paymasters who assisted the quaestors and later sat as jurors. In the gloss, "of the treasury" becomes "(tribūnī aerāriī) paymasters". Liv. 3.21.3 *tribūnī reclāmantibus cōnsulibus refectī* is added as evidence for the tribune of the people.

**For Jack**
- Table sense 4: L&S's "id. ib. 2, 16, 3" (*ā tribūnīs aerāriīs absolūtus*) is read as Cic. Q. Fr. 2.16.3. This needs a check against a text.

### ūtilis
**Applied**
- worth-doing: added *ūtile est* as an alternative, "it pays, it is to one's advantage (to)", with an infinitive or a clause, the person in the dative. Evidence: Cic. Off. 3.64 *numquam est ūtile peccāre* and Hor. Ep. 2.2.141 *sapere est abjectīs ūtile nūgīs* (both Lewis & Short). The Cicero line is also an example. The comment sets it apart from *operae pretium est*. L&S *utilis* added to the sources. Table sense I.A.1, I.B, I.C.

### vix
**Applied**
- as-soon-as: added *vix … cum* as an alternative, "hardly (had one thing happened) when (another followed), no sooner … than". The grammar note says the pluperfect usually goes with *vix* and the perfect indicative with *cum*. Evidence: Caes. BG 6.8, Cic. Verr. 2.4.86, and Verg. A. 6.190 (Lewis & Short). Caes. BG 6.8 is also an example, and L&S *vix* is added to the sources. Table sense II.B.1–3.
- hardly: dropped the pointer "for 'hardly ever' see ever", which led nowhere because ever has no Latin for it. *vix tandem* now cites Cic. Fam. 3.9.1 *vix tandem lēgī litterās* (Lewis & Short) in place of Catullus.
- hardly: added *vixdum* as an alternative, "hardly yet, only just". Evidence: Cic. Cat. 1.10 and Cic. Fam. 12.4.2 (Lewis & Short s.v. *vix*). It is not entered in the *vix* table's concepts because the term is another word.

**For Jack**
- "hardly ever" stays listed under ever's `also` with no Latin there. *vix umquam* is not in L&S's *vix* article, so I added nothing.

### builder
- None of group E's notes were page-pickup notes.

### Group F

## Group F: sense-table follow-ups applied (2 December 2026)

Build: `build.py --out /tmp/site-F` passes; `consonantal_j.py --check` passes; `check_quantities.py` 0 unexplained; `standing_notes.py` clean. `verify3.py` listed nothing for any of the fourteen words.

### anima
**Applied**
- darling: added `meae cārissimae animae` (alternative, classical, "my dearest hearts (in address, to more than one person)"), evidence Cic. Fam. 14.14.2 (quoted from the loci collection) and Hor. C. 1.3.8 *animae dīmidium meae* (L&S); example Cic. Fam. 14.14.2; L&S link. Entered in Cicero's plural, not as the proposed *mea anima*: L&S quotes no singular in address (the comment says so and points to *anime mī*). Sense II.C.4 lists `darling`.
- previously: English of Phaedr. 3.1.5–6 now "O sweet breath!", as in such (the bouquet of the wine jar, L&S II.C.2).
- hold-ones-breath, eavesdrop: "Ter. Ph. 5.6.28" / "Ter. Phorm. 5.6.28" made "Ter. Ph. 868", as in breath (mark "(Lewis & Short)" kept).

**Declined**: none.
**For Jack**: Ter. Ph. 868 = L&S's 5.6.28 by counting from the scene's first line (841); I could not open a text of the Phormio to confirm the line.

### carus
**Applied**
- love: added `cārum habēre` (alternative, "hold dear, be fond of"), evidence Cic. Att. 10.11.1 *omnīs suōs cārōs habet, mē quidem sē ipsō cāriōrem* and Cic. Fam. 1.7.11; Balb. 59 (L&S s.v. *cārus*); comment on the agreement; example Cic. Off. 1.12 *…quōs cārōs habeat tuērīque dēbeat* (copied from the records that have it); L&S link. Sense I lists `love`.
- dear-beloved: *cārus* gains Cic. Off. 1.57 *cārī sunt parentēs, cārī līberī, propinquī, familiāres* (L&S) beside Traupman.
- expensive: *cārus* gains Plaut. Aul. 373–376 *indicant cārōs; agnīnam cāram, cāram būbulam* (the record's own example).

**Declined**: none. **For Jack**: none.

### facies
**Applied**
- appearance (new entry, "how someone or something looks", noun, verba): *faciēs* recommended (Plaut. Rud. 4.4.111; Sen. Ep. 33, L&S), *speciēs* (Cic. Sen. 57; Plaut. Rud. 2.4.2, L&S) and *fōrma* (Plaut. Poen. 5.2.154; Liv. 1.9.11, L&S) alternatives; two L&S examples (Plaut. Rud. 2.4.2, Sall. C. 31.1); related what-does-he-look-like, form-shape, beauty, scene-sight, first-impressions-are-deceptive. Sense I.A, I.A.2 lists `appearance`.
- face: *faciēs* gains Sall. C. 15.5 *prōrsus in faciē vultūque vēcordia inerat* (L&S).

**Declined**: none. **For Jack**: none.

### gratus
**Applied**
- grateful: grammar line now gives both constructions ("…; of the thing, with the dative of the person (grātum mihi est)"); the Fam. 1.5a.1 quotation now begins with *ut*, as L&S prints it (1.5a kept: Purser's numbering, which the records follow); example source "Publ. D 4" made "Publil. D 4", as in the evidence.
- pleasing: *grātus* gains the grammar line "adjective: with the dative of the person (mihi grāta est)".

**Declined**: none. **For Jack**: none.

### integer
**Applied**
- neutral: added `integrum sē servāre` (alternative, "keep oneself neutral, stay out of a quarrel"), evidence Cic. Att. 7.26.2 (L&S s.v. *integer*); L&S link. Sense II.B.1 lists `neutral`.
- up-in-the-air: added `rem integram relinquere` (alternative, "leave a matter undecided, leave it open"), evidence Cic. Att. 5.21.13 and Off. 2.82 (L&S s.v. *integer*); L&S link. Sense II.D lists `up-in-the-air`.
- impartial: *incorruptus et integer* now "classical" (as in fair-just); the comment "no classical instance" replaced by Cicero's pairings with *atque* (L&S s.vv. *integer*, *integrē*).

**Declined**: none.
**For Jack**: L&S cites the two De finibus passages by chapter (Fin. 1, 21 and 1, 9); probably sections 1.71 and 1.30, which I could not check, so I gave no evidence line with numbers. Once confirmed, both impartial and fair-just could take them as evidence.

### lumen
**Applied**
- light-lamp: *lūmen* gains Cic. Sen. 36 *lūminī oleum īnstillāre* and Cic. Div. 1.79 *lūmine appositō* (L&S); example Plaut. Curc. 95 *Tacē, occultēmus lūmen et vōcem. — Licet.* copied from be-quiet, with its source line.

**Declined**: none. **For Jack**: none.

### murus
**Applied**
- city-walls: added `mūrus, mūrī m.` (alternative, "a wall, above all a town wall (mostly in the plural)"), evidence Cic. N.D. 3.94 and Caes. BG 7.65 (L&S); comment against *moenia*; example Caes. BG 7.65; L&S link. The record was reviewed: now draft, 2026-12-02 (by Jack kept). Sense I (town wall) lists `city-walls`.
- wall: *mūrus* gains Sen. Ep. 86.4 *…mūrum circumdatum silvae* (as in surround) and Cic. Att. 2.4.7 (L&S); a second, duplicate L&S link to *murus* in its sources removed.

**Declined**: none. **For Jack**: none.

### postea
**Applied**
- so-what: added `Quid posteā?` (alternative, "so what? what of it? what then?"), evidence Cic. Rosc. Am. 94, Liv. 4.4, Ter. Eun. 4.7.23 (L&S); example Cic. Rosc. Am. 94; L&S link. Sense II.B already listed `so-what`.

**Declined**: none. **For Jack**: none.

### pugna, saevus
No proposals or notes; nothing to do.

### supplicium
**Applied**
- punishment: *supplicium capitis* now "modern", with the sentence "we have found no classical instance of the phrase", as in death-penalty (not in L&S under *supplicium*, *caput*, or anywhere in the dictionary).
- death-penalty: *ultimum supplicium* gains a comment that L&S s.v. *supplicium* takes Caes. BC 1.84 of men driven to take their own lives, and that Caesar's phrase for being put to death is *suppliciō afficī* (BG 1.27).

**Declined**: none.
**For Jack**: *ultimum supplicium* still rests only on Caes. BC 1.84; L&S gives no clearer instance. Keep it, find a clearer one, or replace it with *suppliciō afficere/afficī*?

### tristis
**Applied**
- sad: *trīstis* gains Ter. Hec. 355 *quid es tam trīstis?* and Cic. Div. 1.59 *quaerere ex tē, quid trīstis essēs* (L&S).

**Declined**: none. **For Jack**: none.

### uxor
**Applied**
- marry: added `uxōrem dūcere` (alternative, "marry, take a wife (of the man)"), evidence Plaut. Mil. 3.1.86 (L&S s.v. *uxor*) and Ter. And. 780–781; example Ter. And. 780–781 (from force-compel) with its source line; *in mātrimōnium dūcere* gains Cic. Clu. 125 (L&S s.v. *mātrimōnium*); L&S links. Sense I lists `marry`.
- wife: *uxor* gains Plaut. Mil. 3.1.86 *licuit uxōrem dōtātam dūcere* (L&S).

**Declined**: none.
**For Jack**: should *uxōrem dūcere* ("very frequent", L&S) lead over *in mātrimōnium dūcere* for the man's side? Left as an alternative, as the brief requires.

### voluntas
**Applied**
- will-wishes (new entry: "will", "what someone wants: one's wishes, consent", noun, verba): *voluntās* recommended, evidence Cic. Rep. 1.47, Att. 4.2.4, Fam. 13.29.7 (L&S); examples Cic. Pis. 46 and Fin. 2.65 (L&S). Sense I.A, I.A.2.b lists `will-wishes`.
- voluntary: added `meā (tuā, suā) voluntāte` (alternative), in the record's own pattern beside *meā (tuā, suā) sponte*, evidence Cic. Fin. 2.65 and Div. Caec. 27 (L&S); example Fin. 2.65; L&S link. Sense I.A.2.a lists `voluntary`.
- favour-goodwill: added `voluntās, voluntātis f.` (alternative, "goodwill, affection (towards someone)"), evidence Cic. Q. fr. 3.1.20, Fam. 5.2.1, Caes. BG 1.19 (L&S); L&S link. Sense I.B.2 lists `favour-goodwill`.
- attitude: the *voluntās* term gains Cic. Agr. 1.27 and Liv. 38.14.7 (L&S).
- wish: example *ex Caesaris voluntāte* (Cic. Fam. 13.29.7, L&S) beside Traupman's *secundum voluntātem tuam*; L&S link.

**Declined**: none. **For Jack**: none.

### Builder
- lumen: headlights and rear-lights use *lūmināria*, *lūmināre*, a different word (*lūmināre, lūmināris* n.); the page for *lūmen* should not list them among its forms.

### Group G

## Group G: sense-table follow-ups applied (2 December 2026)

Build: `build.py --out /tmp/site-G` passes; `consonantal_j.py --check` passes; `standing_notes.py` clean; `check_quantities.py` 0 unexplained. `verify3.py` listed nothing for any of the fourteen words. Every record touched was already a draft; no review status changed.

### arbor
**Applied**
- tree: evidence Caes. BG 6.27 *arborēs ab rādīcibus subruere* (L&S) added before Traupman 397.
- Table arbor: the note on the old nominative now writes *arbōs*, not *arbos*. Jack's ruling `lepos` (12 Nov) says "Like *honōs* and *arbōs*, the old nominative in -ōs keeps its long vowel", so the house already writes *arbōs*, as the mistletoe example (Verg. A. 6.206) does.

**Declined**
- *Arbor īnfēlīx* the town (Arbon): a place name, not wanted.

**For Jack**
- *arbōs*: only the `lepos` ruling's reasoning covers it, and its `forms` list has just *lepōs*. Should *arbōs* (and *honōs*) be added to that ruling's forms, or get a ruling of their own? L&S prints *arbŏs* and de Vaan leaves it unmarked.

### cohors
**Applied**
- farmyard: the bare evidence "Col." is now "Varr. RR 1.13.2; Col. 8.3.8; *cors*: Col. 2.14.18 (Lewis & Short)".

**Declined**
- Different dictionary forms in farmyard ("cohors (cors), cohortis f.") and cohort ("cohors, cohortis f."): both have the genitive and gender *cohortis f.*, so the builder treats them as one word. The variant belongs with the farmyard sense, so I left it.

**For Jack**: none.

### familia
**Applied**
- background-origins (proposal): added `familia, familiae f.` (alternative, "family, house (a line within a clan)"), evidence Cic. Mur. 17 *ex familiā vetere et illūstrī* (L&S), with a comment saying it does not mean wife and children. Example Cic. Rab. Post. 2 *quā in familiā laus aliqua forte flōruerit, …* (L&S). Added the L&S link. Sense II.A.2 now lists `background-origins`.
- family-wife-and-children: the *familia* (avoid) term gains L&S's own warning as evidence (s.v. I, "not = family, i. e. wife and children…"). Its comment now adds that L&S allows the sense = *domus* only rarely (Plaut. Pers. 4.3.32; Nep. Eum. 6.3). The house rule is unchanged.

**Declined**
- suit-cards: this was only a remark, so there was nothing to do.

**For Jack**
- pick-on: Traupman 36's example *Cūr omnēs in hāc familiā mē carpunt?* uses *familia* for the modern family, against the house rule. It is a quotation from Traupman, so I can't reword it to *in hāc domō*. Keep it, drop it, or mark it?
- obedient: the example is cited as Cic. Rep. 1.61 with *valdē*; L&S has it at Rep. 1.39 (old numbering) without *valdē*. I could not reach a text of *De re publica* here, so I couldn't check the reading or the section.

### hūc
**Applied**
- come-here: evidence "Verg. *Ecl.* 7, 8–9, via Ranieri" changed to "Verg. Ecl. 7.8–9".

**Declined**: none.

**For Jack**
- come-here: the lead *Ōcius hūc ades!* rests on Vergil alone, and L&S marks *hūc* with *adesse* as poetic (Verg. E. 2.45; 7.9; 9.39). The comic "come here", *Accēde hūc!* (Plaut. Men. 432; Ter. Ad. 970) or *Concēde hūc!*, may be the better lead. Both are already alternatives.

### interim
**Applied**: none.

**Declined**
- accent-mark: Quint. 1.7.2 is already translated "sometimes" (L&S II). No change needed.

**For Jack**: none.

### lūx
**Applied**
- light (proposal, new entry): `data/concepts/light.json`, "light (brightness, as against darkness)", noun, sermo. Terms: *lūx, lūcis f.* (recommended; Cic. Div. 1.6, Verg. A. 2.694, both L&S) and *lūmen, lūminis n.* (alternative, "light (to see by)"; Cic. Brut. 261 *in bonō lūmine*, L&S). Examples: Cic. Brut. 261 *tabulās bene pictās conlocāre in bonō lūmine* and Cic. Div. 1.6. Related: darkness, daylight, light-lamp, shine, bright-light. Sense I.1 lists `light`.
- daybreak (proposal): added *prīmā lūce* (alternative, "at first light, at daybreak", ablative of time), evidence Caes. BG 1.22 and Cic. Att. 4.3.4 (L&S s.v. *lūx*). The composed example *prīmā lūce* is replaced by Cic. Att. 4.3.4 *Metellus cum prīmā lūce in campum currēbat* (L&S). Added the L&S link. Sense I.2 lists `daybreak`. This also settles the editor's note about the phrase being marked "composed".
- by-day (proposal): added *lūce (lūcī)* (alternative, "by daylight, in the daytime"), evidence Cic. Off. 3.93 and Cic. Phil. 12.25 (L&S). Example Cic. Rosc. Am. 56 *quodsī lūce quoque canēs lātrent* (L&S). Added the L&S link. Sense I.2.b lists `by-day`.
- daylight: the *lūx* term gains Cic. Att. 4.3.4 and Cic. Off. 3.93 (L&S) before Traupman 301.

**Declined**
- A record for *lūx* "a day" (Cic. Mil. 98 *centēsima lūx*): this is a reading sense (chiefly poetic), not everyday speech, and the sense table already gives it.

**For Jack**: none.

### necesse
**Applied**
- necessary (proposal and editor's note): added *necesse habēre* (alternative, "think it necessary, need (to)"; with an infinitive, mostly *nōn necesse habeō*), evidence Cic. Att. 10.1.4 and Ter. Ad. 1.1.26 (L&S). Example Cic. Att. 16.2.5 *Oppiō scrīpsī nē necesse habuerīs reddere* (L&S). Sense I.A.2 lists `necessary`.

**Declined**
- Adding it to "must" as well: it was not proposed there, and "needn't" belongs to "necessary".

**For Jack**: none.

### praeda
**Applied**
- game-prey: *praeda* gains Hor. C. 4.4.50 *cervī, lupōrum praeda rapācium* (L&S). Its comment now gives L&S's label (poetic and post-Augustan prose: Horace, Phaedrus, Vergil, the elder Pliny, Ovid) in place of "(Ov.)".
- tithe and vow: I checked Liv. 5.21.2 in the Perseus text (Weissenborn–Müller), which reads *tibi hinc decimam partem praedae voveō*. In tithe the evidence and example now read *decimam* (was *decumam*) with the source "Liv. 5.21.2" (was "Liv. 5.21"). Since the line has now been read in a text, I took the "(Lewis & Short)" mark off it in both records.

**Declined**: none. **For Jack**: none.

### quandō
**Applied**
- since-because (proposal): added *quandō* (alternative, "since, seeing that", conjunction with the indicative), evidence Plaut. Cist. 1.1.118 and Liv. 2.15.5 (L&S). Comment: frequent in comedy and Livy, otherwise mostly poetic and post-Augustan. Example Ter. And. 4.5.23 *dūc mē ad eam, quandō hūc vēnī* (L&S). Added the L&S link. Sense II.B lists `since-because`.

**Declined**: none. **For Jack**: none.

### saxum
**Applied**
- between-a-rock-and-a-hard-place: the example's English is now "Now I stand between the victim and the knife, …", to match the term's comment and L&S s.v. *sacer*.
- rock: *saxum* gains evidence Caes. BG 2.29 *magnī ponderis saxa* and Liv. 21.40 *inter saxa rūpēsque* (L&S), and a comment on L&S's distinction from *rūpēs*.

**Declined**: none. **For Jack**: none.

### tandem
**Applied**
- really (proposal): added *Ain' tandem?* (alternative, "you don't say? really?"), evidence Plaut. Aul. 2.4.19 *ain' tandem ita esse ut dīcis?* and Ter. And. 5.3.4, Cic. Att. 9.21.1 (L&S). The comment mentions *Itane tandem?* (Terence). Example Plaut. Aul. 2.4.19 (L&S). Added the L&S link. Sense I.B lists `really`.
- after-all: *tandem*'s gloss narrowed from "at last, in the end; in questions, pray (quid tandem?)" to "in the end, at last".

**Declined**
- then-next: the Comenius example (*… tandem silicernium*) is cited as Comenius, visibly post-classical, and *tandem* is not a term there. Nothing to change.

**For Jack**
- after-all: should *tandem* leave this record altogether? L&S's "in the end, after all" rests on Lucr. 5.137 alone, and *tandem* already stands in finally-at-last.

### tunc
**Applied**
- only-then (proposal): added *tunc dēmum* (alternative, "only then, not until then"), evidence Liv. 41.3.5 (quoted) and Liv. 21.59.6, Ov. H. 11.91, Curt. 4.13.20 (L&S). The comment lists the authors L&S cites. Example Phaedr. 1.13.12, copied from trick-deceive. Added the L&S link. Sense III lists `only-then`.
- then-at-that-time: *tunc* gains evidence Cic. Clu. 154 and Caes. BC 3.104 (L&S). Its comment now says that *tunc maximē* "just then" (the example from Traupman 393) is post-Augustan (Curtius, Seneca; L&S) and that the classical phrase is *cum maximē* (see just).

**Declined**: none.

**For Jack**
- Publilius Syrus is cited in four styles across the records (about 31 "Publ.", 47 "Publil. Sent.", 6 "Publil. Syr.", 1 bare "Publil."; grateful has "Publil. D 4" in its evidence and "Publ. D 4" in its phrases). One form should be chosen; `docs/records.md` uses "Publil." / "Ps.-Publil.". This is a change across the whole lexicon, outside this brief.

### ventus
**Applied**
- come-what-may (proposal): added *quīcumque ventī erunt* (alternative, "whichever way the wind blows, whatever happens"), evidence Cic. Fam. 12.25.5 (L&S s.v. *ventus*), with that passage as the example. Added the L&S link. Sense II lists `come-what-may`.
- wind: *ventus* gains Cic. Clu. 138 *mare ventōrum vī agitārī atque turbārī* (L&S) and an L&S link for *ventus*. The record had none.

**Declined**: none. **For Jack**: none.

### vōtum
**Applied**
- wish (proposal): added `vōtum, vōtī n.` (alternative, "a wish, a hope, a prayer"), evidence Liv. 2.15.3 and Hor. C. 4.13.1 (L&S). The comment says the "wish" sense is perhaps not ante-Augustan and gives *hoc erat in vōtīs*. Example Hor. S. 2.6.1 *hoc erat in vōtīs: modus agrī nōn ita magnus* (L&S). Added the L&S link. Sense B.1 lists `wish`.
- vow: the unquoted "Cic. ND 3.93 (Lewis & Short)" is replaced by Cic. Att. 8.16.1 *cum dē illō aegrōtō vōta faciēbant* (L&S).

**Declined**: none. **For Jack**: none.

### Builder
- interim: the kill record's *interimō* term and its example (Cic. Mur. 27, *interimendōrum sacrōrum causā*) should not be picked up by the page for *interim*.


# The seventh pass: 102 more nouns, adjectives, and adverbs

The next 102 words by frequency (*hōra*, *porta*, *lingua*, *mulier*, *gladius*, *dōnum*, *īnsula*, *nūbēs*, *gaudium*, *hodiē*, *dulcis*, *niger*, …). The two *patrius* (from *pater* and from *patria*) and the two *comparō* (from *compār* and from *parō*) now share one table each, their senses labelled by origin: the builder allows one table per dictionary form. In all: 231 changes applied, 35 proposals or notes declined, 34 points left for Jack, and 11 notes for the builder.

## For Jack

- **aureus**: golden-age: in prose, the attested phrase for a happy age is *aureum saeculum*: Tacitus, the elder Seneca, and Quintilian (L&S). Ovid's *aurea aetās* leads because it names the age of the myth. Should *aureum saeculum* lead instead?
- **incertus**: indecisive: Liv. 1.7.6 *cōnfūsus atque incertus animī* is not among L&S's citations. It could not be checked against a text here.
- **lingua**: *linguam continēre* is cited "Cic. Q. Fr. 1.1.13", which is L&S's chapter number. The records cite Cicero's letters by Purser's sections; the section number needs a text of the letter.
- **post**: behind: the *post* term's comment reads "One of the card's useful spatial words for building." It is a leftover from the conversion. Noticed in passing and not changed.
- **vinculum**: Cic. Arch. 2 is quoted with *commūne vinculum* in culture-arts and *commūne vinclum* in link-connection, with different punctuation. L&S does not quote the passage. The edition's reading has to be checked before the two are made to agree.
- **divinus**: "Cic. ND" against "Cic. N.D.": the same lexicon-wide choice as under *undique*. Not changed piecemeal.
- **divinus**: Not my word: `data/senses/voluptas.json` still translates the same Cic. Sen. 44 line "for Plato, inspired, calls …". It should get the same fix.
- **ingratus**: none. verify3: 0.
- **moenia**: none. verify3: 0.
- **posterus**: future still files the Horace line under a record whose term is *in posterum*, which the line does not contain. Keep it there as a general illustration, or move it?
- **sors**: If Leo's text of Most. 3.1.122 prints *faenus*, the line could be cited from Leo, without the Lewis & Short mark, and keep *faenus*. I could not read Leo here.
- **undique**: "Cic. ND" (about 135 uses) against "Cic. N.D." (about 165): choose one and apply it throughout. That is a lexicon-wide pass, not a fix for one word.
- **aedēs**: Citation style is split across the records: about 140 citations read "Cic. ND" and about 175 read "Cic. N.D."; *De amicitia* is cited both as "Amic." and as "Lael.". One form for each should be settled (dedicate has "Cic. ND 3.13"). In my own new lines I wrote "Cic. N.D." and "Hor. A. P." (the commoner form).
- **patrius (both adjectives, one table)**: possessive: I followed Lewis & Short's reading of Quintilian's *patrium* as a patronymic. If you prefer a modern commentary's reading, that is your call.
- **praeceps**: steep is led by *arduus* and *clīvōsus*, both resting on Traupman alone. *Praeceps* is the better-attested classical word for a sheer slope, but "steep" in general (a climb) is *arduus*, so I left the order as it is.
- **vīvus**: senses/vivus.json, sense 2, quotes the same passage as Lewis & Short does: *Catō affirmat* (no *tamen*), "Cic. Att. 4.16.2 (Lewis & Short)". It is consistent as a Lewis & Short citation, so I left it. Purser's text and number are *Catō tamen adfirmat*, Att. 4.18.4, if you want the table to match the record.
- **initium**: begin: should the bare noun `initium, initiī n.` (evidence only Traupman 384) stay as a term of a verb record? beginning already has it with L&S's citations. Dropping it is more than a small fix, so I left it.
- **mortalis**: L&S gives the noun as common gender ("comm."). The lexicon writes `mortālis, mortālis m.` and `mortālēs, mortālium m. pl.`. Changing the dictionary form ("m. (rarely f.)" or "c.") touches linking in every record, so I left it.
- **mortalis**: No entry "mortal" (adjective) exists, though immortal does. One with `mortālis, mortāle` (Cic. Leg. 1.61 *quid in iīs mortāle et cadūcum*; Cic. N.D. 3.32 *animal*, L&S I) would let immortal point to its opposite. Not written, because a new entry is beyond an editor's fix.
- **salvus**: care-about cites *nihil labōrō, nisi ut salvus sīs* as Cic. Fam. 16.4.3; concern cites it as Fam. 16.4.4 (L&S s.v. *labōrō*: "Fam. 16, 4, 4"). The house cites Purser's sections, and I could not read a text of the letter here, so neither was changed.
- **summa**: amount-money and total-sum both lead with *summa* and give the same citations. Should amount-money be narrowed to "a sum of money" and "total" left to total-sum, as L&S separates II.B.2 from II.B.1? That would mean dropping "total" from its names and probably its two examples about totals (Plaut. Mil. 46, Cic. Off. 1.59), so I did not do it.
- **vulgus**: Ter. And. 2.5.15 is L&S's act-and-scene number (the note gives it as And. 426). I left L&S's number with its mark.
- **ignōtus**: strange-unfamiliar lists "stranger" under `also`, so a noun headword is answered by an adjective. Should there be a separate noun entry, "stranger" (a person one does not know)? *ignōtus* used as a noun (Liv. 21.43.18 *adversus ignōtōs inter sē ignōrantēsque*) and *aliēnus* would answer it, perhaps with *hospes* or *peregrīnus* for "foreigner". I did not write it, because the note made no proposal and the choice of leading word is yours.
- **ara**: none. (The editor's note that *lār* and *penātēs* have no evidence still holds; the new term only gives the record its first ancient citation.)
- **cito-citare**: Columella's own wording at 11.1.22 cannot be checked here (no text available). The bracket marks the verb as supplied.
- **dulcis**: sweets: with *dulcia* now marked late, should a classical word lead? *cuppēdia* (neuter plural) is already there; *bellāria* (Suet. Ner. 25, in M-O) is not in the record.
- **dulcis**: sweets: L&S gives the noun as *dulcia, ōrum* (heteroclite), and M-O as *dulcia, orum*. The record writes *dulcia, dulcium n.* I left the form alone because changing it changes the word's links. Which genitive should we write?
- **illic**: none. The pronoun *illic, illaec, illuc* has no entry, so these forms stay unlinked, as they already were in good-heavens and see.
- **tempestas**: time: the example *quā tempestāte* "at the time when" (Traupman 394) uses a sense L&S calls "mostly ante-classical and poetic", in prose chiefly Sallust and Livy (*eā, illā tempestāte*). Should a word on its register go with it, or should it go? I left it as it is (a question of taste).
- **argentum**: silverware: *argentum* is the classical word for the household silver. The recommended *argentea ēscāria* rests only on Traupman 125. Should *argentum* lead?
- **līmen**: lintel: *jugūmentum* rests on one passage of Cato. Should *līmen superum*, Plautus's word, lead? The Merc. line is cited only by Lewis & Short's act and scene. If you have the Leo line number, it should replace that citation.
- **portus**: The table's third sense, "port (on a computer)", is not in Lewis & Short. It is there only to reach port-computer. Should tables hold Lewis & Short's senses alone? If so, drop it and keep its note.
- **portus**: Note that 1,045 records link to logeion.org, so this is not a stray. Normalising the domain is a decision for the whole lexicon.
- **vestīgium**: For *stirps* I chose "splinter" over "thorn". *stirps* is a woody stem; "thorn" is the usual retelling. This is a matter of taste.

## For the builder

- **vinculum**: None of group A's notes were page-pickup notes.
- **virgo**: (no page-pickup notes among group B's words)
- **vīvus**: praeceps (off): the Plautine example *dēcidō dē lectō praecipes* (Cas. 931) has the old form *praecipes*, so a word page that gathers examples by spelling will miss it for *praeceps*.
- **vulgus**: No page-pickup notes in this group.
- **vulgus**: Observation: the new adverb `initiō` shares its page (`l/initio.html`) with the verb `initiō, initiāre` (boot up). Both are listed with their grammar lines, but not set apart as homographs as *volō, velle* and *volō, volāre* are, because the adverb has no second form.
- **nūdus (verify3)**: *īnsidiae*: the word's page should not pick up past-place (*īnsīdit*, from *īnsīdō*) or spare / towards (*īnsidiōsē*, from *īnsidiōsus*).
- **nūdus (verify3)**: *quō* (adverb): the word's page should not list the-more-the-more, by-what-right, how-are-you, state-condition, when-were-you-born, or whats-your-job, where *quō* is the ablative of *quī, quod*.
- **venenum**: None of my words had a note about page pickup.
- **venenum**: Outside my files: `scripts/consonantal_j.py` KEEP has *dēiotarus/-ō/-um* but not the genitive *dēiotarī*, so it refuses the genitive.
- **venenum**: Outside my files: the sources of `as-in-the-way-that` still have a line naming the Latinitas loci collection ("The quotation of Varro … is from the appendix of … loci-cato"). It looks like a working-note line of the kind `docs/records.md` rules out. I did not touch it.
- **vestīgium**: decus: Lewis & Short's second article *decus, ī* (= *decussis*) is not a term and should not be picked up as one.

## What each group did

### Group A

## Group A: sense-table follow-ups applied (2 December 2026)

Build `--out /tmp/site-A` passes; `consonantal_j.py --check` passes; `check_quantities.py`: 0 unexplained. `verify3.py`: one item still listed (adversus, below), and it is word for word in Lewis & Short.

### adversus
**applied**
- current-water: new alternative term *adversō flūmine* (against the current, upstream), evidence Lucr. 6.720 (L&S s.v. *advertō*); L&S *adverto* link added to sources. Sense 2 → `current-water`.
- disaster: new alternative term *rēs adversae, rērum adversārum f. pl.* (misfortune, hard times, setbacks), evidence Cic. Off. 1.90 (L&S s.v. *advertō*), plus that passage as an example; *adverto* link added. Sense 5 → `disaster`.
- negative: the evidence line "Caes. B.C. 2.31.3: *rēs adversae* (Lewis & Short)" is not in L&S. Replaced it with Cic. Off. 1.90 *ut adversās rēs, sīc secundās immoderātē ferre levitātis est* (L&S s.v. *advertō*).
- opposite: the *ex adversō* evidence now reads "s.v. *advertō*", where L&S has the passage; *adverto* link added to sources.
- Sense table: verify3 listed two examples. Both are word for word in L&S s.v. *advertō*, where the adjective is treated. The tool searches only the *adversus* article, so it still lists *advorsus nēminī* (Ter. And. 1.1.37). No change.

**declined**: none. **for Jack**: none.

### aureus
**applied**
- New record `golden-age` (noun, domain tempus):
  - recommended: *aurea aetās, aureae aetātis f.*, evidence Ov. Met. 1.89 (L&S).
  - alternative: *aureum saeculum, aureī saeculī n.*, evidence Tac. Dial. 12 and Verg. A. 6.792 (L&S s.v. *saeculum*).
  - Sense 4 → `golden-age`.
- golden: two classical citations added to the *aureus* evidence (Liv. 23.12.1, copied from pour-out; Ov. Met. 12.395, L&S). The *aureolus* line "Plaut. Ep. 5.1.34: *ānellus*" became "Plaut. Epid. 639–640: *ānellum aureolum*", to match crescent. L&S *aureus* link added.
- orange-colour: *aureus* now follows the ruling on classical words used in new senses:
  - period classical (was modern);
  - gloss "golden, gold-coloured; used of orange";
  - evidence Ov. Met. 12.395 and Verg. G. 1.232 (L&S) beside M-O;
  - a comment saying that the use for orange is Mattioli's (1571, in M-O);
  - link added.
- Sense table, sense 2: *sella aurea* was supplied wording, because L&S prints only *sella*. Replaced with Naev. 1.12 *victimam auream polcram immolābat* (L&S).

**for Jack**
- golden-age: in prose, the attested phrase for a happy age is *aureum saeculum*: Tacitus, the elder Seneca, and Quintilian (L&S). Ovid's *aurea aetās* leads because it names the age of the myth. Should *aureum saeculum* lead instead?

### collum
**applied**
- neck: evidence Cic. Phil. 2.77 *in collum invāsit* (L&S) added before Traupman. Added one example, Verg. A. 6.700 *collō dare bracchia circum* (L&S). No gloss is needed: the headword is the gloss.

### dives
**applied**
- rich: the comment now names the contracted form *dīs, dīte* (L&S), from which *dītior* and *dītissimus* come.

**declined**
- The Hor. AP 421 evidence: the note confirms it is right; no change.
- crop (Ov. F. 5.263): the note confirms the translation; no change.

### facinus
**applied**
- crime: the *facinus* gloss now reads "a misdeed, a crime; with an adjective, any deed, good or bad" (L&S I.A: Caes. BG 7.38.8, Cic. Rab. Perd. 19, Sall. J. 2.2).
- what-a-shame: register now "vōx cōmica: Plaut., Ter.; Cic. in epistulīs" (L&S II.A: Cic. Att. 2.13 init., Quint. 5.12.12).

### gladius
**applied**
- sword: removed the italics from the work titles in the citations and in the comment (Tusc., BC, Phil., A., Cal.). Caes. BC 3.93 → 3.93.1, as L&S has it.

### incertus
**applied**
- sure: new alternative term *incertus sum* (I'm not sure where, what, whether), with an indirect question. Evidence Cic. Att. 1.9.1 and Ter. Hec. 3.4.36 (L&S). Example *quid dīcam hīsce, incertus sum*. L&S *incertus* link added. Sense 2 → `sure`.
- unclear-uncertain: *hoc ipsō diē* → *hōc ipsō diē* in the evidence and in the example (the ablative).
- a-friend-in-need: the evidence now reads "Enn. ap. Cic. Amic. 64": the line is Ennius's, as L&S says.
- indecisive: grammar now "often with animī (not in Cicero), or with an indirect question". L&S: "With gen. (not in Cic.)".

**declined**
- The note that the a-friend-in-need term is filed under sense 3 is information only; no change.

**for Jack**
- indecisive: Liv. 1.7.6 *cōnfūsus atque incertus animī* is not among L&S's citations. It could not be checked against a text here.

### lingua
**applied**
- be-silent: new alternative term *linguam continēre* (hold one's tongue), evidence Cic. Q. Fr. 1.1.13 (L&S s.v. *lingua*). The comment adds Ovid's *linguam tenēre* (F. 2.602). L&S *lingua* and *contineo* links added. Sense 2 → `be-silent`.
- tongue-body: evidence Cic. N.D. 2.149 *in ōre sita lingua est, fīnīta dentibus* (L&S) added.
- stick-out-ones-tongue:
  - the Livy evidence now carries its words, *linguam etiam ab inrīsū exserentem* (Liv. 7.10.5, from the loci collection);
  - Cic. de Or. 2.266 *lingua ējecta* (L&S s.v. *lingua*) added;
  - the Livy line added as the record's first classical example;
  - L&S *lingua* link added.

**declined**
- bark-dog Phaedrus numbering: no change. The lexicon and the loci consistently use the modern numbering: 1.22 is the weasel (spare, capture-catch), 1.23 the faithful dog (bark-dog, thief, sudden, profit, faithfully). L&S's 1.22 is the older numbering.

**for Jack**
- *linguam continēre* is cited "Cic. Q. Fr. 1.1.13", which is L&S's chapter number. The records cite Cicero's letters by Purser's sections; the section number needs a text of the letter.

### nemus
Nothing in the notes; the table's examples are word for word.

### onus
**applied**
- impose-on: new alternative term *onerī esse* (be a burden to someone; double dative), evidence Liv. 23.43 (L&S s.v. *onus*). L&S *onus* link added. Sense 3 → `impose-on`.
- burden: ancient example added, Cic. Sen. 4 *quae plērīsque senibus sīc odiōsa est, ut onus sē Aetnā gravius dīcant sustinēre* (L&S; the bracketed *senectus* left out).

### post
**applied**
- after-a-time:
  - the second evidence line of *paucīs post diēbus* was Cic. Sen. 19, where *post* is the preposition. Replaced with Cic. Flacc. 56 *multīs post annīs* (L&S).
  - the sources line "Cicero's letters to Atticus and *De senectute*" became "Cicero's letters to Atticus", since *De senectute* is no longer cited.
- behind: evidence Caes. BG 7.83 *post montem sē occultāre* (L&S) added before Traupman.
- in-days-time: *post quīnque diēs* had no evidence; added Cato Agr. 120 *post diēs XXX eximitō* (as for-a-time quotes it).

**for Jack**
- behind: the *post* term's comment reads "One of the card's useful spatial words for building." It is a leftover from the conversion. Noticed in passing and not changed.

### rarus
**applied**
- New record `rare-uncommon` ("rare", sense "uncommon, seldom found", adjective, domain verba):
  - recommended: *rārus, rāra, rārum*, evidence Cic. Amic. 79 and Caes. BG 3.12 (L&S);
  - alternative: *rārum est (ut …)*, evidence Quint. 5.11.42 and 3.10.3 (L&S);
  - two examples: Cic. Amic. 79, as the sense table has it, and Quint. 5.11.42;
  - related: rarely, unusual, few.
  - It shows beside rare (of meat) under "Other senses". Sense 4 → `rare-uncommon`.

### sensus
**applied**
- mean-signify: new alternative term *sēnsus, sēnsūs m.* (the meaning of a word or a text):
  - register "in hōc sēnsū vōx poētica et post Augustum: Ov., Quīnt.";
  - evidence Ov. F. 5.484 and Quint. 6.3.48 (L&S);
  - example *verba duōs sēnsūs significantia*;
  - L&S *sensus* link added;
  - the sentence on *sēnsus* in the *significātiō* comment was removed, since the term now says it.
  - Sense 6 → `mean-signify`.
- sense-good-sense: evidence Cic. de Or. 1.12 *ā cōnsuētūdine commūnis sēnsūs abhorrēre* (L&S) added to *sēnsus commūnis*.

### ultro
**applied**
- New record `to-and-fro` (adverb, sense "both ways, between two sides", domain verba):
  - recommended: *ultrō citrōque*, evidence Caes. BG 1.42 and Cic. Off. 1.56 (L&S s.v. *citer*, where *citrō* is treated);
  - two examples: Caes. BG 1.42 and Cic. Rep. 6.9;
  - related: commute, forward, here-and-there, up-and-down.
  - Sense 4 gains the Caesar example and → `to-and-fro`.

**declined**
- *ultrō* with its long final vowel: the note confirms the records; no change.
- The war record's "cf. Liv. 31.18.2": the note says the "cf." should stay; no change.

### vinculum
**applied**
- coupler: the term is now *vinculum (vinclum), vinculī n.*, as in link-connection.

**for Jack**
- Cic. Arch. 2 is quoted with *commūne vinculum* in culture-arts and *commūne vinclum* in link-connection, with different punctuation. L&S does not quote the passage. The edition's reading has to be checked before the two are made to agree.

### builder
- None of group A's notes were page-pickup notes.

### Group B

## Group B: proposals and editor's notes acted on (2 December 2026)

Build: `python3 scripts/build.py --out /tmp/site-B` passes. `consonantal_j.py --check` reports one form, *Dēiotarī* in `c/hearth-home`. That record is not one of mine (another agent is editing it). `check_quantities.py`: 0 unexplained. Every record changed below was already a draft, so no `review` field was touched.

### adversus-preposition
**applied**
- opposite: the term's form is now `adversus (adversum) + acc.`, matching *against* and Lewis & Short's headword order (*adversus or adversum*). Added the evidence line Cels. 3.6 *medicus dēbet residēre illūstrī locō adversus aegrum* (Lewis & Short), beside Traupman 354.
- against: added the evidence line Cic. Verr. 2.3.195 *adversum lēgēs, adversum rem pūblicam* (Lewis & Short) to the preposition, ahead of the two post-Augustan lines.

**declined**: none. **for Jack**: none. verify3: 0.

### barbarus
**applied**
- translate: the English of Plaut. Trin. 18–19 now ends "Plautus translated it into “barbarian” (that is, Latin)".

**declined**
- Head and homograph note: informational. No action needed.

**for Jack**: none.
verify3 lists sense 4 (Cic. Or. 160). Checked: the only difference is Lewis & Short's own bracketed "(f)", which the table rules leave out. Kept as it is.

### consularis
**declined**: the note on Lewis & Short's misprint "ortio" is informational. Nothing uses it. **applied / for Jack**: none. verify3: 0.

### divinus
**applied**
- like-prep: the English of Cic. Sen. 44 now reads "for Plato admirably calls pleasure …", after Lewis & Short's *dīvīnē* II.2.b.
- divine: added the evidence line Cic. Amic. 64 *ex maximē rārō genere hominum et paene dīvīnō* (Lewis & Short). Lewis & Short cites it as "Lael. 18", which is chapter 18; I took that as § 64.

**for Jack**
- "Cic. ND" against "Cic. N.D.": the same lexicon-wide choice as under *undique*. Not changed piecemeal.
- Not my word: `data/senses/voluptas.json` still translates the same Cic. Sen. 44 line "for Plato, inspired, calls …". It should get the same fix.

verify3: 0.

### fax
**applied**
- shooting-star: added the term `fax, facis f.` (alternative, classical), glossed "a meteor, a fireball (literally a torch)". Evidence: Cic. N.D. 2.14 *tum facibus vīsīs caelestibus*, and Plin. NH 2.96 *ēmicant et facēs nōn nisi cum dēcidunt vīsae* (both Lewis & Short, I.B.3). It has a short comment, and the Pliny line is also added as an example. Added the Lewis & Short link for *fax* to the sources.
- senses/fax.json: sense 3 (I.B.3) now lists the concept `shooting-star`.

**declined / for Jack**: none. verify3: 0.

### hodie
**applied**
- today-nowadays: the comment on *hodiēque* no longer credits Plin. NH 16.15 to Lewis & Short. It now reads "(Sen. Ep. 90.16, Lewis & Short; Plin. NH 16.15); in Cicero it is only *et hodiē*, “and today”".
- today: the comment "From *hōc diē*" now says "A compound of *hic* and *diēs*, “this day” (de Vaan 287, s.v. *hodiē*)". Added the de Vaan line to the sources. The page number comes from de Vaan's index.

**declined / for Jack**: none. verify3: 0.

### ingratus
**applied**
- unpleasant: added the term `ingrātus, ingrāta, ingrātum` (alternative, classical), glossed "unwelcome, disagreeable (of a thing)". Evidence: Cic. Fam. 5.5.3 *sīn autem ingrāta esse sentiam* and Caes. BG 7.30 *fuit haec ōrātiō nōn ingrāta Gallīs* (both Lewis & Short I.A). The comment covers "ungrateful" of persons and the understatement *nōn ingrātus*. The Caesar line is also added as an example, and the Lewis & Short link to the sources.
- senses/ingratus.json: sense 2 (I.A) now lists the concept `unpleasant`.

**declined**
- grateful: I did not widen the gloss to "ungrateful; unwelcome". That record is about the person's sense, and the "unwelcome" sense now has its own place under *unpleasant*.
- The Phaedr. 1.8 line appears in both *reward* and *wage*: a harmless duplicate.

**for Jack**: none. verify3: 0.

### moenia
**applied**
- city-walls: added the evidence line Cic. N.D. 3.94 *dīligentius urbem religiōne quam ipsīs moenibus cingitis* (Lewis & Short), beside Traupman.

**declined**
- The cross-reference to *mūnia*, and the Verg. A. 6.541 translation: the notes themselves say no change is needed.

**for Jack**: none. verify3: 0.

### niger
**applied**
- black: *niger* now has the gloss "black, properly glossy black" (Lewis & Short s.v. *āter*; Traupman 251). Added the evidence line Cic. Div. 2.9 *quae alba sint, quae nigra, dīcere* (Lewis & Short).

**declined / for Jack**: none. verify3: 0.

### palam
**applied**
- make-common: added the term `palam facere` (alternative, classical), glossed "make public, make known". Evidence: Cic. Att. 13.21.3 *palam factum est* and Nep. Hann. 11.1 *palam facere suīs, quō locō Eumenēs esset* (both Lewis & Short II.A). It has a short comment, and the example Liv. 1.41 *tum dēmum palam factum est* (Lewis & Short). Added the Lewis & Short link for *palam* to the sources.
- indicate: added the evidence line Nep. Hann. 11.1 (Lewis & Short) to `palam facere`, beside Traupman 337.
- senses/palam.json: sense 2 (II.A) now also lists `make-common`.

**declined / for Jack**: none. verify3: 0.

### posterus
**applied**
- offspring: added the term `posterī, posterōrum m. pl.` (alternative, classical), glossed "descendants, those who come after, posterity". Evidence: Cic. N.D. 3.90 *expetantur eae poenae ā līberīs, ā nepōtibus, ā posterīs* (Lewis & Short). The comment says it is the prose word, not used of an animal's young. Added the Lewis & Short link to the sources.
- generation: added the same Cic. N.D. 3.90 evidence line to *posterī*.
- future: the English of Hor. C. 1.11.7–8 now ends "trust as little as you can to tomorrow". Lewis & Short reads *posterō* as *posterō diē*, and *opportunity* already translates it that way.
- senses/posterus.json: sense 2 (I.2) now also lists `offspring`.

**declined**
- subsequent: Hor. C. 1.11.8 stays as evidence for *posterus*. It is the adjective used as a noun, still a form of the word.

**for Jack**
- future still files the Horace line under a record whose term is *in posterum*, which the line does not contain. Keep it there as a general illustration, or move it?

verify3: 0.

### regius
**applied**
- royal: the comment now adds that *rēgia* "from Livy on also [means] the court, the royal family (Liv. 1.46, Lewis & Short)". This accounts for "royal family" and "royalty" in the record's `also`.
- senses/regius.json: removed the example *rēgiae mōlēs* from sense 4 (II). Lewis & Short prints only *moles*, with *regiae* implied, and division II has no fuller citation of the adjective. The construction line still names the phrase.

**declined / for Jack**: none.

### sors
**applied**
- fate: added the term `sors, sortis f.` (alternative, classical), glossed "one’s lot, the share of fortune that falls to one". Evidence: Verg. A. 10.501 *nescia mēns hominum fātī sortisque futūrae*, and Hor. S. 1.1.1–3 *quī fit, ut nēmō, quam sibi sortem seu ratiō dederit seu fors objēcerit, illā contentus vīvat* (both Lewis & Short II.D). It has a comment that sets it against *fātum*, and the Horace as an example. Added the Lewis & Short link to the sources.
- senses/sors.json: sense 3 (II.D) now lists `fate`.
- swell: the English of Mart. 14.144.1–2 now reads "is your prize in the draw", matching *for-the-sake-of* (the Apophoreta were handed out by lot).
- interest-money: the evidence line credited to Lewis & Short now reads *et sors et fēnus*, as Lewis & Short prints it (it was *faenus*). The sense table already had *fēnus*. Side effect: *fēnus* will not link to the *faenus* page.

**for Jack**
- If Leo's text of Most. 3.1.122 prints *faenus*, the line could be cited from Leo, without the Lewis & Short mark, and keep *faenus*. I could not read Leo here.

verify3 lists sense 1, *conjiciam sortēs in sitellam* (Plaut. Cas. 2.5.34). Checked: Lewis & Short prints *coniciam*, and the house spelling is *conjiciō*. That is a j difference only, so I kept it.

### undique
**declined**
- Cic. Tusc. 5.64 is translated three ways, and the duplicates under risk/undergo and appear/sea: the notes call these harmless. No action.

**for Jack**
- "Cic. ND" (about 135 uses) against "Cic. N.D." (about 165): choose one and apply it throughout. That is a lexicon-wide pass, not a fix for one word.

verify3: 0.

### virgo
**declined**: both notes say nothing needs changing (no everyday *virgō* sense; the chess queen rests on Morgan–Owens and Du Cange). verify3: 0.

### builder
- (no page-pickup notes among group B's words)

### Group C

## Group C: records acted on (2 December 2026)

Words: aedes centurio contio divitiae fluctus hora iniquus morbus nimis patrius (both adjectives) praeceps sacer spiritus utrum vivus.
Build `--out /tmp/site-C` passes; `consonantal_j.py --check` passes; `check_quantities.py`: 0 unexplained. None of the records changed had been reviewed.

### aedēs
**applied**
- temple: the term *aedēs, aedis f.* had only "Lewis & Short s.v. aedēs" as evidence. I replaced it with Cic. Cat. 2.6, *senātum in aedem Jovis Statōris vocāvī* (Lewis & Short). The article does not cite N.D. 3.13, the passage the note offered, so I used the Cicero citation the article does have.

**declined**
- forms note (the variant nominative *aedis*): this was an observation only, and both terms are correct as they stand.

**for Jack**
- Citation style is split across the records: about 140 citations read "Cic. ND" and about 175 read "Cic. N.D."; *De amicitia* is cited both as "Amic." and as "Lael.". One form for each should be settled (dedicate has "Cic. ND 3.13"). In my own new lines I wrote "Cic. N.D." and "Hor. A. P." (the commoner form).

### centuriō
**applied**
- century-company: its only phrase was the bare dictionary form *centuriō, centuriōnis m.* (Traupman 186), which is not an example. I replaced it with Cincius ap. Gell. 16.4.6, *in legiōne sunt centuriae sexāgintā, manipulī trīgintā, cohortēs decem* (Lewis & Short s.v. *centuria*), and dropped the now unused *centurio* link from sources.
- officer-military: the bare evidence line "Caes. BG 1.40 (Lewis & Short)" for *centuriō* is now Caes. BC 1.39.3, *ā tribūnīs mīlitum centuriōnibusque mūtuās pecūniās sūmpsit*, copied as the borrow record has it.

**declined**
- The homograph verb *centuriō, centuriāre* is not a term anywhere. That is a gap, not an error, so no action now.

### contiō
**applied**
- speech: added Caes. BC 3.73, *contiōnem apud mīlitēs habuit* (Lewis & Short), to the evidence for *contiō*.

### dīvitiae
**declined (verified, no change)**
- resources: the note doubted *superō Crassum dīvitiīs* (Att. 1.4.3). I checked it in the Latin Library text (CLTK mirror), which reads *Quod sī adsequor, supero Crassum divitiis atque omnium vicos et prata contemno*. The record is right as it stands.

### flūctus
No notes; verify3 clean.

### hōra
**applied**
- clock: the term *hōrae, hōrārum f. pl.* is now period classical (it was renaissance). Gloss: "the clock (a sundial or water clock; later a tower clock)". Evidence added: Cic. N.D. 2.97, *cum māchinātiōne quādam movērī aliquid vidēmus, ut sphaeram, ut hōrās*, and Cic. Brut. 200, *mittentem ad hōrās* (both Lewis & Short s.v. *hōra*), beside Vives. The comment is rewritten (it said "not a classical use"), and a *hora* link is added to sources.
- live-from-hand-to-mouth: added a Lewis & Short *hora* link to sources. The evidence was already right, so it is unchanged.

**declined**
- working-hours: the record reads *conterit* (Mart. 4.8.1) where Lewis & Short prints *continet*. Modern editions read *conterit*, so no change.

### inīquus
**applied**
- take-it-hard: added *inīquō animō ferre* as an alternative. Gloss "take ill, resent"; evidence Cic. Tusc. 2.5, *inīquō animō ferre aliquid* (Lewis & Short). Example Cic. Fam. 12.20, copied from impatient. Added a Lewis & Short *iniquus* link. Senses: added take-it-hard to sense II.D.
- unfair: the gloss of *inīquus* is now "unfair, unjust" ("unequal" is attested only in the poets, I.A–B). Added Cic. Quint. 8, *quid hoc inīquius dīcī potest* (Lewis & Short).

**declined**
- impatient keeps *inīquō animō ferre*, as the note allows.

### morbus
**applied**
- ill: added Cic. Clu. 175, *in morbum incidere* (Lewis & Short s.v. *morbus*), to the evidence for that term, which had only Traupman. Added a *morbus* link to sources.
- senses/morbus.json, sense 2: the example source "Plin. NH 17.116 (Lewis & Short)" is now "Plin. NH 17.216". I checked it in Mayhoff's text (Perseus): *infestantur namque et arbores morbis* opens § 216 (chapter 37) of book 17. Lewis & Short's § number is a misprint. Because the reference is now the edition's, I dropped the Lewis & Short mark.

### nimis
**applied**
- its-too-early: the gloss is now "it’s almost too early", to match the record's own example and the *paene* in the line.
- very: the comment on *nimis* now says that in classical prose *nōn nimis* means "not very, not particularly", with *praesidium nōn nimis firmum* (Caes. BG 7.36, Lewis & Short).

### patrius (both adjectives, one table)
**applied**
- paternal: added *patrius, patria, patrium* (from *pater*) as an alternative. Gloss: "a father’s, fatherly (of a father’s feelings and authority)". Evidence: Cic. Fin. 1.23, *cum ipsī nātūrae patriōque amōrī praetulerit jūs majestātis atque imperiī* (checked in the Latin Library text), and Cic. Rosc. Am. 46, *animus patrius* (Lewis & Short). The comment says *paternus* is usual for one father's own things, as Lewis & Short has it. Example: Ter. Ad. 74–75, *Hoc patrium est…*, copied from the sense table. Senses: paternal added to sense "1. I.A".
- language (from the patrius-patria notes): added *patrius sermō* as an alternative, "one’s native language, mother tongue". Evidence: Cic. Fin. 1.4, *cūr in gravissimīs rēbus nōn dēlectet eōs sermō patrius* (checked in the Latin Library text), and Hor. A. P. 57 (Lewis & Short s.v. *patrius*). Example: the Fin. 1.4 sentence. Senses: language added to sense "2. I".
- traditional: the evidence line Curt. 3.3.9 belongs to the *patria* adjective in Lewis & Short, so I replaced it with Cic. de Or. 1.84, *mōs patrius* (Lewis & Short 1. II.A). "; native" is gone from the gloss. The comment now tells the two adjectives apart and points to national. The Curtius example ("traditional hymn") is removed, since national already has it as "national hymn", Lewis & Short's reading. The sources line no longer names Curtius.
- possessive: the English of Quint. 1.5.45 now reads "where a patronymic is used for a possessive, or the reverse", and the comment says Quintilian sets the possessive against *patrium*, a patronymic (Lewis & Short s.v. *patrius* II.C.2). Added a *patrius* link.

**declined**
- The patrius-patria note on national: it confirms that the record is right, so there is nothing to do.

**for Jack**
- possessive: I followed Lewis & Short's reading of Quintilian's *patrium* as a patronymic. If you prefer a modern commentary's reading, that is your call.

### praeceps
**applied**
- steep: added *praeceps, praecipitis* as an alternative. Gloss "steep, sheer, precipitous"; evidence Caes. BG 4.33, *in dēclīvī ac praecipitī locō* (Lewis & Short), also given as the example. Added a Lewis & Short link. Senses: steep added to I.B.1.
- headlong: the gloss now adds "of people and plans, hasty, rash". The bare line Cic. Verr. 2.4.86 now quotes *aliquem praecipitem dējicere* (Lewis & Short), and Cic. Phil. 5.37, *homō in omnibus cōnsiliīs praeceps* (Lewis & Short), is added.

**for Jack**
- steep is led by *arduus* and *clīvōsus*, both resting on Traupman alone. *Praeceps* is the better-attested classical word for a sheer slope, but "steep" in general (a climb) is *arduus*, so I left the order as it is.

### sacer
**applied**
- religious-sacred: I checked Cic. Verr. 2.4.120 in the Latin Library text: the number is right (Lewis & Short's § 129 is a misprint), and the text has commas between the pairs. The example is now *aedificiīs omnibus, pūblicīs prīvātīs, sacrīs profānīs, sīc pepercit*, and the evidence line carries the same commas. The Lewis & Short mark is dropped, since the passage was read in a text.
- holy: the term *sacer* had no evidence. Added Cic. Verr. 2.1.48, *illa īnsula eōrum deōrum sacra putātur* (Lewis & Short).
- mass-service: added Liv. 1.7, *sacrum Herculī facere* (Lewis & Short s.v. *sacer*), to the evidence for *sacrum, sacrī n.*. The comment now says the sense "the Mass" and *sacrum audīre* are Renaissance. The period stays classical, under the ruling on classical words used of new things.
- verify3 lists sense 1's example (Cic. Verr. 2.1.48) only because Lewis & Short has a bracket inside it, *(sc. Delos)*, which the house rules leave out. The Latin is otherwise word for word, so I left it unchanged.

### spīritus
**applied**
- breathe: added *spīritum dūcere* as an alternative, "breathe, draw breath; be alive". Evidence: Cic. Inv. 1.86, *sī spīritum dūcit, vīvit*, and Cic. Arch. 30, *tranquillum atque ōtiōsum spīritum dūcere* (both Lewis & Short s.v. *spīritus*). Example: Inv. 1.86. Added a *spiritus* link. Its sense already listed breathe.
- breath: the gloss on Hor. Epod. 11.10 is now "a deep-drawn breath" (Lewis & Short files it under I.B.3, not "a sigh"). The comment now gives Cic. Inv. 1.86 (Lewis & Short) beside Fam. 10.1.1. I checked Fam. 10.1.1 in the Latin Library text: *ut possimus ad id tempus reī pūblicae spīritum dūcere*, so it stays.

### utrum
**applied**
- whether-or: Cic. Ac. 2.95, *utrum ea vestra an nostra culpa est?* (Lewis & Short), now stands first in the evidence for bare *utrum*, before the *-ne* type of Fin. 2.60.

### vīvus
**applied**
- live-be-alive: added *mē vīvō*, "while I live, in my lifetime" (ablative absolute). Evidence: Cic. Att. 4.18.4, *Catō tamen adfirmat sē vīvō illum nōn triumphātūrum* (read in the Latin Library text; Lewis & Short's "Att. 4, 16, 2" is the old numbering of the same letter), and Plaut. Bacch. 3.3.15, *mē vīvō* (Lewis & Short s.v. *vīvus*). Example: the Att. sentence. Senses: live-be-alive added to the second I.A.1 sense.

**for Jack**
- senses/vivus.json, sense 2, quotes the same passage as Lewis & Short does: *Catō affirmat* (no *tamen*), "Cic. Att. 4.16.2 (Lewis & Short)". It is consistent as a Lewis & Short citation, so I left it. Purser's text and number are *Catō tamen adfirmat*, Att. 4.18.4, if you want the table to match the record.

### builder
- praeceps (off): the Plautine example *dēcidō dē lectō praecipes* (Cas. 931) has the old form *praecipes*, so a word page that gathers examples by spelling will miss it for *praeceps*.

### Group D

## Group D: sense-table follow-ups applied (2 December 2026)

Build: `build.py --out /tmp/site-D` passes; `consonantal_j.py --check` passes; `check_quantities.py` 0 unexplained. `verify3.py` listed one example (summa), now fixed. No reviewed record was touched (all were drafts).

### aes
**Applied**
- bronze-metal: the evidence line Cic. Fam. 5.6 *habēre aes aliēnum* (debt, not the metal) replaced by Plin. NH 34.15 *simulacrum ex aere factum* (L&S I.b).
- debt: removed the bare evidence line "Cic." (Cic. Cat. 2.9 already follows).

**Declined**: none. **For Jack**: none.

### certamen
**Applied**
- competition-rivalry: added `certāmen, certāminis n.` (alternative, "a rivalry, a struggle (for honour, power, or advantage)"), evidence Cic. Lael. 34 *certāmen honōris et glōriae* and Liv. 1.17.1 *patrum animōs certāmen rēgnī ac cupīdō versābat* (L&S I.B); the Livy line added as an example; L&S link. Sense I.B lists `competition-rivalry`.
- conflict-dispute: evidence Cic. Tusc. 2.62 (athletic games, I.A) replaced by Cic. N.D. 3.94 *est mihi tēcum prō ārīs et focīs certāmen* (I.B).

**Declined**: none. **For Jack**: none.

### cornu
**Applied**
- fight: Plin. NH 9.95 *cornibus inter sē dīmicant* now reads "they (spiny lobsters) fight one another with their feelers". L&S files it under I.B.2.n (feelers of an insect), and the Pliny loci collection, checked against Mayhoff, glosses it as the lobsters'.
- horn-instrument: `cornū` gets the gloss "a horn, a curved trumpet" and a quoted first evidence line, Varr. LL 5.117 *cornua, quod ea, quae nunc sunt ex aere, tunc fīēbant būbulō ē cornū* (L&S I.B.2.b).

**Declined**
- antler: no quotation added to the bare Plin. NH 11.123 and Cic. N.D. 2.121 lines. L&S quotes no words there, the term already has a quoted antler line (Verg. E. 7.30), and the suggested Cic. Fin. 5.42 is about oxen's horns.

**For Jack**: none.

### donum
**Declined**
- flower-offering "has only composed phrases": no longer true. The record has Plaut. Aul. 385–387 and Cato Agr. 143.2. L&S gives the offering sense as bare references, so no quotation to add.
- banquet's Verg. A. 3.301 *trīstia dōna* as a second example for flower-offering: these are offerings to the dead, not flowers. Nothing to do.

**For Jack**: none.

### fructus
**Applied**
- income: the bare "Cic. Off. 1.25" now quotes *M. Crassus negābat ūllam satis magnam pecūniam esse eī … cujus frūctibus exercitum alere nōn posset* (L&S).
- harvest: L&S's paraphrase *serere, percipere, condere frūctūs* (s.v. *percipiō*) is replaced in both the `percipiō` evidence and the example by Cicero's words as L&S s.v. *frūctus* prints them, *nōn serendīs, nōn percipiendīs, nōn condendīs frūctibus* (Sen. 24), with English to match; L&S *fructus* link added.

**Declined**
- The homograph *frūctus, a, um*: a remark only. Nothing to do.

**For Jack**: none.

### humus
**Applied**
- dirt-earth: added `humus, humī f.` (alternative, "earth, soil (that is dug and planted)"), evidence Cic. Sen. 59 *(humus) subācta atque pūra* and Verg. G. 4.115 *ipse ferācēs fīgat humō plantās* (L&S I); L&S link. Sense I lists `dirt-earth`.
- New entry `on-the-floor` ("on the floor", sense "on the ground, of sitting, lying, or dropping things", adverb, verba). The term is `humī` (recommended, grammar "adverb (the locative of humus)"), with evidence Cic. Cat. 1.26, Sall. Jug. 85.33, and Ov. M. 3.105 (L&S III), and a comment on *ab humō* and *in humum*. Examples: Liv. 21.4.7 (copied from military) and Cic. Rep. 6.17 (as in how-long). Related: ground, floor, lie-down, sit. No record had it: lie-down only lists "lie on the ground" among its other names. Sense III lists `on-the-floor`.
- ground: "Sall. J. 101" changed to "Sall. Jug. 101.11" (L&S "J. 101 fin.").

**Declined**: none. **For Jack**: none.

### initium
**Applied**
- original-first: added `initiō` (alternative, adverb, "at first, in the beginning"), evidence Cic. Fam. 1.7.4 and 1.7.5 (L&S I.A, abl. adverbial); example Fam. 1.7.5 *redeō ad illud quod initiō scrīpsī*; L&S link. Sense 2 (the adverb) lists `original-first`.
- begin: removed the evidence line Caes. BG 1.1.5 *initium capit ā flūmine Rhodanō* from the term *initium facere*. It is *initium capere*, which beginning already cites.
- beginning: the `initium` term gets a comment on the adverb *initiō* "at first" (Cic. Fam. 1.7.4, L&S; see original).

**Declined**
- early-beginning: the note only points to the proposal applied above. Nothing more to do.

**For Jack**
- begin: should the bare noun `initium, initiī n.` (evidence only Traupman 384) stay as a term of a verb record? beginning already has it with L&S's citations. Dropping it is more than a small fix, so I left it.

### mortalis
**Applied**
- human: the noun `mortālis` had as its only evidence Verg. A. 1.327–328, where *mortālis* is the adjective. That line is replaced by Liv. 3.17.6 *ego, quantum mortālis deum possum, tē ac tua vestīgia sequar* and Plaut. Truc. 5.57 *lepidus ēcastor mortālis est Strabax* (L&S, subst.).

**For Jack**
- L&S gives the noun as common gender ("comm."). The lexicon writes `mortālis, mortālis m.` and `mortālēs, mortālium m. pl.`. Changing the dictionary form ("m. (rarely f.)" or "c.") touches linking in every record, so I left it.
- No entry "mortal" (adjective) exists, though immortal does. One with `mortālis, mortāle` (Cic. Leg. 1.61 *quid in iīs mortāle et cadūcum*; Cic. N.D. 3.32 *animal*, L&S I) would let immortal point to its opposite. Not written, because a new entry is beyond an editor's fix.

### nubes
**Applied**
- cloud: `nūbēs` had only Traupman as evidence. Added Cic. N.D. 2.101 *āēr concrētus in nūbēs cōgitur* and Hor. C. 2.16.2 *ātra nūbēs condidit lūnam* (L&S I), plus the L&S link.

**Declined**: none. **For Jack**: none.

### pietas
**Applied**
- New entry `piety` (sense "devoutness towards God", noun, ecclesia). The term is `pietās, pietātis f.` (recommended), with evidence Cic. N.D. 1.115, Cic. Off. 2.11, and Vulg. 2 Pet. 1.6 (L&S I.A, I.A.2), and a comment on the Roman and the Christian sense. Example: Off. 2.11. Related: religious-devout, religion, sense-of-duty, pray. No record had the noun: religion is the system of worship, and religious-devout has the adjective. Sense I.A lists `piety`.
- sense-of-duty: the gloss is now in our own words, "dutiful love and loyalty (to parents, family, country, the gods)". Took "responsibility" out of the other names: it is not *pietās*, and the responsibility and undertake-responsibility records answer it. Added the evidence lines Cic. Planc. 80 and Cic. Part. 78 (L&S I.B), and Planc. 80 as the record's first example.

**Declined**: none. **For Jack**: none.

### principium
**Applied**
- basic: added `prīncipia, prīncipiōrum n. pl.` (alternative, "first principles, foundations (of a subject or of nature)"), evidence Cic. Leg. 1.18 *(prīncipia) jūris* and Cic. Ac. 2.117 *prīncipia rērum, ex quibus omnia cōnstant* (L&S II.A); example Cic. Leg. 1.37; L&S link. Sense II.A lists `basic`.
- beginning: `firstly` added to related. original-first and all-along were there already, so the entries that have *prīncipiō* and *ā prīncipiō* as terms are now linked from it.

**Declined**
- nip-it-in-the-bud: L&S's filing of *prīncipiīs obstā* under II.A is a remark only. The record and table already read it as "resist the beginnings".

**For Jack**: none.

### salvus
**For Jack**
- care-about cites *nihil labōrō, nisi ut salvus sīs* as Cic. Fam. 16.4.3; concern cites it as Fam. 16.4.4 (L&S s.v. *labōrō*: "Fam. 16, 4, 4"). The house cites Purser's sections, and I could not read a text of the letter here, so neither was changed.

### summa
**Applied**
- to-this-effect: added `summa, summae f.` (alternative, "the gist, the main point"), evidence Cic. Inv. 1.28 *cujus reī satis erit summam dīxisse* and Cic. Leg. 2.18 *ipsae summae rērum atque sententiae* (L&S II.A); example Inv. 1.28; L&S link. Sense 3 (II.A, II.B.3) lists `to-this-effect`.
- in-short → overall: moved the term `in summam`. L&S II.C has *in summam* as "taken as a whole" (Quint. 4.2.90), and Traupman 111 and 407 give "taken as a whole: *in summam*"; neither has it as "in short". Its Traupman evidence now cites 111 and 407 only. Overall's Traupman line gained pp. 111 and 407; in-short's line is unchanged, since those pages are still cited there. Sense II.C now lists `overall` instead of `in-short`.
- amount-money: added a money citation as the first evidence line, Liv. 22.61.1 *pecūniae summa hominēs mōvit* (L&S II.B.2.a).
- Table summa, sense II.C.2: example made word for word, *ad hunc … tōtīus bellī summam omnium voluntāte dēferrī* (L&S has "(regem)" after *hunc*).

**For Jack**
- amount-money and total-sum both lead with *summa* and give the same citations. Should amount-money be narrowed to "a sum of money" and "total" left to total-sum, as L&S separates II.B.2 from II.B.1? That would mean dropping "total" from its names and probably its two examples about totals (Plaut. Mil. 46, Cic. Off. 1.59), so I did not do it.

### vacuus
**Applied**
- available-free: added `vacuus, vacua, vacuum` (alternative, "free, not busy, at leisure"), evidence Cic. Leg. 1.13 *quoniam vacuī sumus, dīcam* and Cic. Brut. 20 (L&S II.A); example Brut. 20 *hunc ēlēgimus diem, cum tē scīrēmus esse vacuum*; L&S link. Sense II.A lists `available-free`.
- spare-time: added `tempus vacuum` (alternative, "free time, time with nothing else to do"), evidence Cic. Att. 2.23.1 *cum vacuī temporis nihil habērem* and Cic. Verr. 1.56 *vacuōsque diēs* (L&S II.B); example Att. 2.23.1; L&S link. Sense II.B lists `spare-time`.
- Table vacuus, sense I.A.a: added `empty-not-full` to its concepts. That record, new and still uncommitted from another agent today, has `vacuus` as an alternative term.

**Declined**
- New entry "empty" (adjective): empty-not-full (another agent's new record) now covers it, with *inānis* leading and *vacuus* beside it.

**For Jack**: none.

### vulgus
**Applied**
- in-general: `vulgō` had only Traupman 320 as evidence. Added Cic. Att. 16.10.1 *vulgō loquēbantur* and Ter. And. 2.5.15 *vērum illud verbum est, vulgō quod dīcī solet* (L&S, by its act and scene); L&S link.
- popular: added Cic. Att. 16.10.1 *vulgō loquēbantur* before the Gellius line. The note was only half right: popular already had Gell. 16.5.1.

**For Jack**
- Ter. And. 2.5.15 is L&S's act-and-scene number (the note gives it as And. 426). I left L&S's number with its mark.

### builder
- No page-pickup notes in this group.
- Observation: the new adverb `initiō` shares its page (`l/initio.html`) with the verb `initiō, initiāre` (boot up). Both are listed with their grammar lines, but not set apart as homographs as *volō, velle* and *volō, volāre* are, because the adverb has no second form.

### Group E

## Group E: applied, declined, for Jack

Build (`--out /tmp/site-E`) passes. `check_quantities.py` reports 0 unexplained. `consonantal_j.py --check` fails on one item only, *Dēiotarī* in `c/hearth-home`, which is not one of my files (another group is editing that record).

### anteā, culpa, frūstrā
No proposals and no notes; verify3 is clean.

### cito
**Applied**
- soon: added *cito* as an alternative, "soon, before long". Evidence: Cic. Fam. 16.20 *cōnfīdō … cito tē firmum fore*, a line take-care already has, and Phaedr. 3.14.10 *cito rumpēs arcum, semper sī tēnsum habueris* (Lewis & Short s.v. *cieō*). The Phaedrus line is also an example. Added the L&S *cieo* link to the sources. The record was reviewed and is now a draft (2026-12-02). Table sense 2 now lists `soon`.
- quickly: the *cito* term had only Traupman 367 as evidence. Cic. Verr. 2.1.26 *cito absolvere, tardē condemnāre* (Lewis & Short s.v. *cieō*) now stands ahead of it.
- verify3 flagged senses 1, 3, and 4. All three are false alarms: L&S treats *cito* under *cieō*, so the script did not search the right article. All three examples are word for word there.

### dubius
**Applied**
- in-a-pinch: *in rē dubiā* was labelled modern, and its comment said L&S has the phrase only of a doubtful question. Both were wrong. The period is now classical. The evidence is now Plaut. Epid. 113 and Plaut. Poen. 1.1.2 *rēs dubiās, egēnās, inopiōsās cōnsilī* (Lewis & Short s.v. *dubius*, I.B.3 "critical condition"), followed by Traupman 105. The comment is rewritten.
- indecisive: removed the Curt. 4.12.21 line. L&S does not cite it s.v. *dubius*. In its place is Verg. G. 3.289 *nec sum animī dubius, verbīs ea vincere magnum quam sit* (Lewis & Short).
- unclear-uncertain: Cic. Div. 2.106 *quae dubia sint, ea sūmī prō certīs atque concessīs* (Lewis & Short) is now the first evidence for *dubius*.

**Declined**
- The suspected clash between Traupman 360 and 105: both pages print *in rē dubiā* (checked in the Traupman text), so nothing changes.

### ignōtus
**For Jack**
- strange-unfamiliar lists "stranger" under `also`, so a noun headword is answered by an adjective. Should there be a separate noun entry, "stranger" (a person one does not know)? *ignōtus* used as a noun (Liv. 21.43.18 *adversus ignōtōs inter sē ignōrantēsque*) and *aliēnus* would answer it, perhaps with *hospes* or *peregrīnus* for "foreigner". I did not write it, because the note made no proposal and the choice of leading word is yours.

### īnsidiae
**Applied**
- plot-conspiracy: the evidence line was reordered so that it read like a quotation, which it is not. It now follows L&S's order: Cic. Q. Fr. 2.3.4 *īnsidiās … facere vītae alicujus* (Lewis & Short).

**Declined**
- An "ambush" entry (military, not daily speech). The translation of *ex īnsidiīs* under ignore is correct as it stands.

### mulier
**Applied**
- woman: the gloss now reads "also a married woman" instead of "also a wife" (L&S I.B: a wife as against a maid). Cic. Att. 5.1.3 *tū invītā mulierēs, ego virōs accīverō* is now the first evidence.
- lady: the same Cicero line added as the first evidence for *mulier*.
- man: the English of Cic. Att. 5.1.3 now reads "and I’ll have fetched the men", as in invite, which keeps the future perfect.

### nūdus
**Declined**
- *nūdus arā, sere nūdus* under naked: the record's comment already explains the sense "in one's tunic", so no change.
- barefoot: the citation Hor. S. 1.8.24 is already correct.

### pondus
**Applied**
- influence: added *pondus habēre (apud)* as an alternative, "carry weight (with someone)". Evidence: Cic. Fam. 13.25 *hanc meam commendātiōnem magnum apud tē pondus habuisse* and Att. 11.6.1 *quī pondus habent* (both Lewis & Short). The Fam. line is also an example. Added the L&S *pondus* link to the sources. Table sense 4 (II.A) now lists `influence`.
- weight: *pondus* had no evidence. Added Caes. BG 2.29 *magnī ponderis saxa* (Lewis & Short). Plautus's *quot pondō tē cēnsēs esse nūdum?* (Plaut. As. 2.2.33, Lewis & Short s.v. *pondō*) is now the first example, with the L&S *pondo* link in the sources.

### quō
**Applied**
- purpose: added *quō?* as an alternative, "what for? to what end?". Its grammar line explains the verbless use, *quō mihi …?*. Evidence: Hor. Ep. 1.5.12 *quō mihi fortūnam, sī nōn concēditur ūtī?* and Cic. Verr. 2.2.137 *quō tantam pecūniam?* (both Lewis & Short). The Horace line is also an example. Added the L&S *quo* link to the sources. Table sense 2 now lists `purpose`.
- not: added *nōn quō (+ subj.)* as an alternative, "not that …, not because …". Evidence: Cic. de Or. 2.305 *nōn quō libenter male audiam, sed quia …* and Att. 10.1.3 *nōn quō ipse audierīs* (both Lewis & Short). The de Or. line is also an example. Added the L&S *quo* link to the sources. Table sense 5 now lists `not`.
- so-that-purpose: the grammar line of *quō (+ comparative and subjunctive)* now says "usually where the clause has a comparative" (L&S II.B.2 shows it without one too).

**Declined**
- The L&S OCR slip "flat": the table already reads *fīat*. verify3 flagged sense 3 only because of this slip.

### semel
**Applied**
- as-soon-as: added *ut semel (ubi semel, cum semel)* as an alternative, "once (something has happened), as soon as ever". Evidence: Cic. Att. 1.19.6, Ter. Heaut. 1.2.34, and Cic. Lael. 41 (all Lewis & Short s.v. *semel*). The Terence line is also an example. Added the L&S *semel* link to the sources. Table sense 5 now lists `as-soon-as`.
- once: Cic. Fin. 5.92 *quem semel ait in vītā rīsisse Lūcīlius* (Lewis & Short) added ahead of Traupman. A new comment says that classical Latin uses plain *semel* for "once and for all" (Ov. H. 5.104, Cic. Deiot. 9) and that *semel in perpetuum* is Florus's.
- verify3 flagged sense 1 because L&S prints "(Crassum)" inside the line. That is a bracketed explanation, rightly left out, so no change.

### tellūs
**Applied**
- land-not-sea: the *tellūs* evidence now leads with Ov. Met. 1.291 and Ov. Met. 1.15 *quāque fuit tellūs, illīc et pontus et āēr* (both Lewis & Short). Cic. Rep. 6.17 (the earth as a globe, I.A) stays last, covered by the gloss "the earth".
- Table sense 4: the example *Gnōsia tellūs* had *tellūs* supplied (L&S prints only "Gnosia, Verg. A. 6, 23"). It is replaced by a line from the same division that L&S prints in full: *tellūs barbara Scythiae*, "the barbarous land of Scythia", Tib. 3.4.91 (Lewis & Short).

### validus
**Applied**
- powerful: the comment no longer says that Caesar "would say *valēns*". It now reads "very rare in Cicero, not in Caesar (Lewis & Short); compare *valēns*".
- health: Ter. Hec. 3.5.7 *salvus atque validus* and Cic. Fam. 16.4.3 *sī, ut spērō, tē validum vīderō* (both Lewis & Short) added ahead of Traupman.
- ill: Hor. S. 2.5.45 *validus male fīlius* (Lewis & Short) added ahead of Traupman 65 for *male validus*.

### nūdus (verify3)
- Sense 7 was flagged because of L&S's bracketed "(Caesaris)", rightly left out, so no change.

### Builder
- *īnsidiae*: the word's page should not pick up past-place (*īnsīdit*, from *īnsīdō*) or spare / towards (*īnsidiōsē*, from *īnsidiōsus*).
- *quō* (adverb): the word's page should not list the-more-the-more, by-what-right, how-are-you, state-condition, when-were-you-born, or whats-your-job, where *quō* is the ablative of *quī, quod*.

### Group F

## Group F: sense-table follow-ups applied (2 December 2026)

Build: `build.py --out /tmp/site-F` passes. `consonantal_j.py --check` passes. `check_quantities.py` reports 0 unexplained. `verify3.py` listed nothing for any of the 14 words.

### ara
**Applied**
- hearth-home: added `ārae et focī` (alternative, "hearth and home, all one holds dear"). Grammar: noun phrase, plural. Evidence: Sall. C. 59.5 and Liv. 5.30 (L&S s.v. *āra* I). Example: Cic. Cat. 4.24 *dē vestrīs conjugibus ac līberīs, dē ārīs ac focīs, dēcernite*. Added the L&S link. Sense 2 now lists `hearth-home`.
  - First drafted with Cic. Deiot. 3 (*Dēiotarī rēgis*). `consonantal_j.py` refuses the genitive *Dēiotarī* because its KEEP list has only *-us/-ō/-um*, so I used Livy instead. The script needs `dēiotarī` added to KEEP (a script, not my file).

**Declined**: none.

**For Jack**: none. (The editor's note that *lār* and *penātēs* have no evidence still holds; the new term only gives the record its first ancient citation.)

### cito-citare
**Applied**
- quote: added `citō, citāre, citāvī, citātum` (alternative, "cite (an author as authority), call to witness"). Evidence: Liv. 4.20.8 and Cic. Off. 1.75 (L&S II.B.1.b). Example: Liv. 4.20.8. Added the L&S link. Sense 3 now lists `quote`.
- call-the-roll: in the Col. 11.1.22 quotation, the verb that L&S only implies is now in brackets: *mancipia ergastulī cottīdiē per nōmina* [*citāre*].
- summons: gloss of *citō* cut to "call, summon (the senate, the judges, a party to a suit)". The dropped "set in quick motion, rouse" is a poetic, post-Augustan sense that does not belong in this record.

**Declined**: none.

**For Jack**: Columella's own wording at 11.1.22 cannot be checked here (no text available). The bracket marks the verb as supplied.

### custos
**Applied**
- New entry `caretaker` ("someone in charge of a place", noun, labor). Term: `custōs, custōdis m./f.`. Evidence: Suet. Calig. 59 and Cic. Verr. 2.4.94 (*custōs hortōrum*, *custōs fānī*) and Liv. 44.26.12 (L&S I.A.1). Example: Liv. 44.26.12. Related: guard, doorkeeper, gardener, car-park. Sources: L&S link and Traupman p. 217. No record covered it before (checked *caretaker, keeper, warden, groundskeeper, custodian, attendant*). Sense 2 now lists `caretaker`.
- tutor: added `custōs, custōdis m./f.` (alternative, "a boy's minder, attendant"). Evidence: Mart. 11.39.2 *et puerī custōs assiduusque comes* (from the loci collection), Hor. Ars 161, Ter. Ph. 2.1.57 and Hor. S. 1.4.118 (L&S). Example: Mart. 11.39.1–2. Added the L&S link. Sense 3 now lists `tutor`.
- guard (was reviewed, now set back to draft): `custōs, custōdis m.` → `m./f.`, as L&S ("comm.") has it and as security-officer and Traupman write it. Removed the evidence line "Traupman 195: guards, *custōdiārius*", which names another word (prison already has it), and dropped p. 195 from the Traupman source line.
- prison: added `custōs carceris` (alternative, "a jailer, warder"). Evidence: Plaut. Mil. 2.2.57, Nep. Eum. 11.1, Nep. Alc. 4.4, and Hor. Ep. 1.16.77 (L&S II.B). Added the L&S link. Removed a duplicate source line for *custodiarius* (it already stood in the second line). Sense 5 now lists `prison`.

**Declined**: none.

**For Jack**: none.

### dulcis
**Applied**
- dear-beloved: added `dulcis, dulce` (alternative, "dear, sweet (of friends and family, and in loving address)"). Evidence: Cic. Att. 6.2.9 and Cic. Leg. 3.11 (L&S II.B). Example: Hor. S. 1.9.4–5, copied from the sense table. Added the L&S link. Sense 3 now lists `dear-beloved`.
- sweets: `dulcia` changed from classical to late, with the gloss "sweet cakes, honey-cakes". The evidence line "Lewis & Short under *dulcis*" is replaced by Vop. Tac. 6, Lampr. Heliog. 26, and Prud. Psych. 429. Added a comment that classical *dulcia* are only "sweet things" (Cic. N.D. 3.32).
- sweet: added evidence Cic. N.D. 3.32 *sentit et dulcia et amāra* (L&S).
- fresh-water: added evidence Cic. Verr. 2.4.118 *fōns aquae dulcis* (wording from street-name) and Lucr. 6.890 *dulcis aquāī* (wording from gush).
- wine: added evidence "Hor. C. 3.12.1 (Lewis & Short s.v. *dulcis*)" with no quotation, since L&S prints only *vinum*. Added the L&S link.

**Declined**: none.

**For Jack**
- sweets: with *dulcia* now marked late, should a classical word lead? *cuppēdia* (neuter plural) is already there; *bellāria* (Suet. Ner. 25, in M-O) is not in the record.
- sweets: L&S gives the noun as *dulcia, ōrum* (heteroclite), and M-O as *dulcia, orum*. The record writes *dulcia, dulcium n.* I left the form alone because changing it changes the word's links. Which genitive should we write?

### funus
Nothing to do.

### illic
**Applied**
- there-location: the first evidence line, Plaut. Aul. 655 *quis illīc est?*, is the pronoun. Replaced it with Caes. BC 3.102.6 *cīvēs Rōmānī, quī illīc negōtiārentur* (L&S).
- who: the Aul. 655 example now reads *quis illic est?* (pronoun, no macron).
- bleary-eyed: Plaut. Bacch. 913 now reads *Lippī illic oculī servos est simillimus* (pronoun *illic servos*).

**Declined**: none.

**For Jack**: none. The pronoun *illic, illaec, illuc* has no entry, so these forms stay unlinked, as they already were in good-heavens and see.

### insula
**Applied**
- apartment-building: added evidence Cic. Off. 3.66 *Claudius prōscrīpsit īnsulam* (wording from advertise) and Cic. Cael. 17 *intellegō Clōdiī īnsulam esse vēnālem* (L&S II). Added the L&S link to the sources.
- island: added evidence Caes. BG 4.21.5 *ā complūribus īnsulae cīvitātibus ad eum lēgātī veniunt* (wording from offer-to-do).

**Declined**: none. **For Jack**: none.

### necessarius
**Applied**
- relative: added `necessārius, necessāriī m.; necessāria, necessāriae f.` (alternative, "a relation or close friend, anyone one is bound to"). Evidence: Cic. Sull. 2 and Cic. Fam. 13.72.1 (L&S II.b). Comment: it is wider than *cognātus*. Example: Cic. Fam. 13.29.1. Added the L&S link. Sense 3 now lists `relative`.
- necessary:
  - Gloss of *necessārius* → "necessary, indispensable; unavoidable".
  - Added evidence Caes. BC 1.40 *necessāriā rē coāctus*.
  - Added "unavoidable" and "inevitable" to `also` (no record had them).
  - The bare line "Cic. Fam. 6.10.5 (L&S)" now quotes *necessāriō revīvīscere* (long *ī* in *-īscō*, as the lexicon writes *obdormīscō*, *proficīscor*).
  - Sense 2 now lists `necessary`.

**Declined**: none. **For Jack**: none.

### nuper
**Applied**
- lately: added evidence Cic. Att. 14.7.2 *dē quō sum nūper tēcum locūtus* under *nūper*. Under *modo*: added Cic. Verr. 2.4.6 *nūper, et quid dīcō nūper? immō vērō modo, ac plānē paulō ante vīdimus* (L&S s.v. *nūper*), and a short comment that *modo* is nearer in time than *nūper*.

**Declined**: none. **For Jack**: none.

### porta
**Applied**
- gate:
  - Comment "An ancient noun used for playground surroundings." → classically the gate of a town, a camp, or an estate (*vīllārum portae*, Plin. NH 28.157); the door of a house is *jānua* or *forēs*.
  - Added evidence Cic. Att. 8.2.4 *pedem portā efferre* and Caes. BG 3.25 *ab decumānā portā* (L&S).
  - Added the example Cic. Att. 8.2.4, copied from out.
  - In the sources, the stale line "The grouped card gave no source for this word." is replaced by L&S links (*porta*, *pēs*).

**Declined**: none. **For Jack**: none. (The goal note needs no action.)

### quomodo
**Applied**
- as-in-the-way-that: added `quōmodo (quō modō)` (alternative, "in the way that, as"). Grammar: relative adverb with the indicative, answered by *sīc*. Evidence: Cic. Tusc. 5.18 and Cic. Fam. 7.5.3 (L&S II.A, II.B). Comment on *quōmodo … sīc*. Example: Sen. Ep. 77.20, from the sense table. Added the L&S link. Sense 3 now lists `as-in-the-way-that`.
  - I entered the word in its dictionary form, not the bare pattern "quōmodo … sīc" that was proposed, to match how quemadmodum is entered.
- how: added Cic. Fam. 2.5.1 *haec negōtia quōmodo sē habeant, nē epistulā quidem narrāre audeō* (L&S) as the first evidence line for *quōmodo*.

**Declined**: none. **For Jack**: none.

### semen
Nothing to do. Both notes are only information: Phil. 2.55 was left out as corrupt in L&S, and the examples in develop-grow, disease, and frequent are filed correctly.

### tempestas
**Applied**
- weather: "Caes. B.G. 4.23" → "Caes. BG 4.23.1", both in the evidence and in the example. No other "B.G." in the record.

**For Jack**
- time: the example *quā tempestāte* "at the time when" (Traupman 394) uses a sense L&S calls "mostly ante-classical and poetic", in prose chiefly Sallust and Livy (*eā, illā tempestāte*). Should a word on its register go with it, or should it go? I left it as it is (a question of taste).

### venenum
**Applied**
- magic: added `venēnum, venēnī n.` (alternative, "a magic potion, a philtre"). Evidence: Plaut. Ps. 3.2.81 (L&S II.A.2) and Verg. A. 7.190. Example: Verg. A. 7.189–191, from the sense table. Added "magic potion", "potion", "love potion", and "philtre" to `also` (no record had them). Added the L&S link. Sense 3 now lists `magic`.

**Declined**: none. **For Jack**: none.

### Builder
- None of my words had a note about page pickup.
- Outside my files: `scripts/consonantal_j.py` KEEP has *dēiotarus/-ō/-um* but not the genitive *dēiotarī*, so it refuses the genitive.
- Outside my files: the sources of `as-in-the-way-that` still have a line naming the Latinitas loci collection ("The quotation of Varro … is from the appendix of … loci-cato"). It looks like a working-note line of the kind `docs/records.md` rules out. I did not touch it.

### Group G

## Group G: proposals and editor's notes applied

Build `--out /tmp/site-G` passes. `consonantal_j.py --check` reports one item, in a file that is not mine (`hearth-home`: *Dēiotarī*). `check_quantities.py`: 0 unexplained. `verify3.py` lists nothing for any of the fourteen words.

### argentum
**Applied**
- silver (new record, `silver`, "the metal"): *argentum, argentī n.*, recommended. Evidence: Caes. BG 6.28 and Cic. Tusc. 5.91 (the second is Lewis & Short s.v. *vīs*). Examples: Tac. Germ. 5.3 (copied from whether-or) and Cic. Tusc. 5.91. Domain natura, also under pecunia, modelled on `gold`. Table I.A → `silver`.
- silverware: *argentum, argentī n.* added as an alternative ("the silver: silver plate, dishes, and cups"). Evidence: Plin. Ep. 3.1.9 and Plaut. Ps. 162. Example: Plaut. Ps. 162 (copied from wash-up). Lewis & Short link added. Table I.B.1 → `silverware`.
- money: the bare "Lewis & Short s.v. argentum" evidence is replaced by Ter. Ph. 2.1.69 *nōn ratiō, vērum argentum deerat*, marked Lewis & Short s.v. *dēsum*, where the dictionary actually cites it.
- wipe: the English of Juv. 14.62 now reads "let one polish the smooth silver, another wipe the embossed vessels".
- The table's own example (Cic. Tusc. 5.91) is now marked s.v. *vīs*.

**Declined**: none.

**For Jack**
- silverware: *argentum* is the classical word for the household silver. The recommended *argentea ēscāria* rests only on Traupman 125. Should *argentum* lead?

### cīvīlis
**Applied**
- civil: in the comment, "from Augustus on" becomes "from the Augustan age on" (Lewis & Short: "not before the Aug. per.", citing Ovid and Livy).

**Declined**
- polite: no change. The note itself recommends none: *cīvīlis* II is said of a great man who does not stand on his rank.

**For Jack**: none.

### decus
**Applied / declined / for Jack**: none. The second Lewis & Short article (*decus, ī*, a cross-reference to *decussis*) needs no action.

### equitātus, necessitās
Nothing to apply.

### gaudium
**Applied**
- exult: *gaudiō exsiliō, exsilīre, exsiluī* added as an alternative ("jump for joy"). Evidence and example: *tuīs litterīs perlēctīs exsiluī gaudiō*, Q. Cic. in Cic. Fam. 16.16.1 (Lewis & Short). Lewis & Short links added. Table I.A.a → `exult`.
- jump: the missing perfect is added from Lewis & Short, *exsiliō, exsilīre, exsiluī*, so that the form above is the same word in both records.
- joy: *gaudium* gets classical evidence beside Traupman: Cic. Tusc. 4.13, the definition set against *laetitia*.
- The table's example is now cited "Q. Cic. in Cic. Fam. 16.16.1". The letter is Quintus's.

**Declined / for Jack**: none.

### inānis
**Applied**
- empty (new record, `empty-not-full`, "with nothing in it", adjective, domain verba). *inānis, ināne* is recommended: Cic. Fat. 24 *vās ināne*, and Caes. BG 5.23.4, of ships. *vacuus, vacua, vacuum* is an alternative for a place with no one in it: Caes. BG 7.45, Liv. 39.14.2. Examples: Cic. Fat. 24 (the definition of an empty jar) and Cic. Att. 14.3.1 (*inānēs rediērunt*). Table I.A/I.A.b and I.A (empty-handed) → `empty-not-full`.
- worthless: Cic. Mil. 94 added as evidence for *inānis*.
- pointless: Cic. de Or. 3.7 *ō inānēs nostrās contentiōnēs!* added as evidence for *inānis*. This is a better fit than the note's Brut. 34, which is about rhythm.
- fall-flat: "seemed empty to the rogues" becomes "gave the rogues nothing".

**Declined**
- The note's Mart. 10.37.17 *sportā inānī*: Lewis & Short does not cite it in this article, so it is not used.

**For Jack**: none.

### līmen
**Applied**
- lintel: *līmen superum, līminis superī n.* added as an alternative. Evidence: Plaut. Merc. 5.1.1 and Novius in Non. 336.14 (both Lewis & Short). Example: *līmen superum īnferumque, salvē*. Table I → `lintel`.
- entrance: *līmen, līminis n.* added as an alternative ("the doorway, the door"). Evidence: Caes. BC 3.105 and Plaut. Mil. 596. Example: Plaut. Mil. 596 (copied from inside). Table I.B.1 → `entrance`.
- threshold: gloss "threshold, doorstep, sill" added. Evidence and example: Plaut. Cas. 4.4.1 (Lewis & Short).

**Declined**: none.

**For Jack**
- lintel: *jugūmentum* rests on one passage of Cato. Should *līmen superum*, Plautus's word, lead? The Merc. line is cited only by Lewis & Short's act and scene. If you have the Leo line number, it should replace that citation.

### ōlim
**Applied**
- already: *ōlim* added as an alternative, marked post-classical ("for a long time now, for ages"). Lewis & Short: "mostly post-Aug.; not in Cic." Evidence: Plin. Ep. 8.9.1 and Sen. Ep. 77.3. Example: Plin. Ep. 8.9.1. Table I.B.2 → `already`.
- too-small: "as with a shoe once upon a time" becomes "as with a shoe". Lewis & Short files the line under I.B.1, "at times".
- once-upon-a-time: Plaut. Stich. 4.1.33 *fuit ōlim senex* and Cic. de Or. 2.183 added before Traupman. The Lewis & Short link now goes to logeion.uchicago.edu.
- someday: Cic. Att. 11.4.1 added as the prose citation.

**Declined**
- former (Phaedr. 3.12): the note itself says the translation is right.

**For Jack**: none.

### portus
**Applied**
- harbour: evidence added (Caes. BG 4.22, Cic. Sen. 71). Examples added: Quint. 4.2.41 and Ov. Ars 2.9–10, copied from haggle and far. The link is now logeion.uchicago.edu.

**Declined**: none.

**For Jack**
- The table's third sense, "port (on a computer)", is not in Lewis & Short. It is there only to reach port-computer. Should tables hold Lewis & Short's senses alone? If so, drop it and keep its note.
- Note that 1,045 records link to logeion.org, so this is not a stray. Normalising the domain is a decision for the whole lexicon.

### quondam
**Applied**
- previously: *quondam* added as an alternative ("once, at one time (and no longer)"). Evidence: Cic. de Or. 1.187 and Cic. Clu. 188. Example: de Or. 1.187. Lewis & Short link added. Table I → `previously`.

**Declined**
- former: no prose citation needed. The term already has Cic. Rosc. Am. 154 beside Tibullus.
- focus (Verg. A. 7.378): the note itself says the English is acceptable.

**For Jack**: none.

### senectūs
**Applied**
- improve-get-better: "Hor. Epist. 2.2.211" and "2.2.210–211" become "Hor. Ep." (300 records write Ep., 10 Epist.).

**Declined / for Jack**: none.

### tener
**Applied**
- tender (new record, `tender-food`, "of food: easy to chew", domain culina). *tener, tenera, tenerum* is recommended. Evidence: Hor. S. 2.4.20, of a chicken, and Sen. Ep. 123.2, of bread. Examples: Hor. S. 2.4.17–20 (copied from chewy) and Sen. Ep. 123.2 (loci collection). Table I.A → `tender-food`.
- childhood: *ā tenerīs unguiculīs* added as an alternative. Evidence: Cic. Fam. 1.6.2 (Lewis & Short). Lewis & Short link (unguiculus) added. Table I.B → `childhood`.
- sensitive: the *tener* term's bare evidence is replaced by Cic. Tusc. 3.12 and Cic. Fam. 5.21.3. *tenera cutis* is dropped from the comment, because it has no source. The gloss now says "of the mind, easily hurt". In the table, `sensitive` moved from I.A to II.A/II.B.
- soft: Hor. S. 2.4.20 added beside Cato's *terra tenera*, to show the food sense.

**Declined / for Jack**: none.

### vestīgium
**Applied**
- follow-in-someones-footsteps: the evidence now quotes Cic. Rep. 6.26 in full, *ā pueritiā vestīgiīs ingressus patriīs et tuīs*, marked Lewis & Short s.v. *vestīgium*.
- huge, stuck, tear: Gell. 5.14.22 now has one translation in all three: "a huge splinter … in the sole of his paw".

**For Jack**
- For *stirps* I chose "splinter" over "thorn". *stirps* is a woody stem; "thorn" is the usual retelling. This is a matter of taste.

### Builder
- decus: Lewis & Short's second article *decus, ī* (= *decussis*) is not a term and should not be picked up as one.


# The eighth pass: 103 more nouns, adjectives, and adverbs

The next 103 words by frequency (*lapis*, *mēnsis*, *canis*, *avis*, *lūna*, *hiems*, *mēnsa*, *flōs*, *digitus*, *avus*, *imber*, *lectus*, …). The noun *artus, artūs* is now a term (under limb and joint), beside the adjective *artus, arta, artum*. In all: 175 changes applied, 19 proposals or notes declined, 31 points left for Jack, and 13 notes for the builder.

## For Jack

- **aer**: none. verify3: 0.
- **capillus**: none. verify3: 0.
- **exsilium**: No record covers "go into exile" or "recall from exile". Lewis &amp; Short s.v. *exsilium* has *īre, proficīscī in exsilium* (Cic. Cat. 1.20; Mur. 89), *esse in exsiliō* (Cic. N.D. 3.80), *dē exsiliō redūcere* (Cic. Att. 9.14.2), and *revocāre dē exsiliō* (Liv. 27.34.14). Lewis &amp; Short gives no full sentence, and the loci have none. Should "go into exile" become an entry of its own (phrase, *in exsilium īre*), or should *in exsilium īre* stand under *banish* as an alternative?
- **imber**: rain is led by *pluvia*, and its only evidence is Traupman 136. The proposal argues that *imber* is the commoner classical word for rain. I have not counted, so I left *pluvia* leading. Should *imber* lead?
- **lectus**: sofa is led by Traupman's modern phrase *torus tōmentō fartus*. *lectus* is the classical word for a couch, so it may deserve to lead.
- **mensa**: none. verify3: 0.
- **natio**: none. verify3: 0.
- **pecus**: none. verify3: 0.
- **sanus**: sane: the headword is a phrase ("in one's right mind", led by *apud sē esse*), and "sane" is only one of its other names. *sānus* stays an alternative. Whether "sane" (adjective) should be an entry of its own, led by *sānus*, is for you.
- **lentus**: chewy's comment still ends "for that, see *lentus*", but *lentus* is no longer on that page. Keep the pointer, or reword it?
- **purus**: pure: the gloss still runs the physical, moral, and stylistic senses together. Rewriting it is a matter of taste.
- **versus-adv**: *in* + accusative + *versus* phrases that only Traupman has are now all labelled modern. The other option is to call them all classical, on the grounds that every word and the construction are attested. And *in occidentem versus* in Tacitus may be the participle agreeing with *Rhēnus*, as *versus* always is in Livy.
- **aevum**: Should *in (omne) aevum* become a term of forever (beside *in aeternum*), with Hor. Ep. 1.2.42–43 as its example? It was not added, since forever has no *aevum* term.
- **bis**: How Publilius is cited is mixed across the whole lexicon: "Publ." 54 times, "Publ. Syr." 4, "Publil." 14, "Publil. Sent." 84, "Publil. Syr." 10. Choose one style. It is a global pass, not done here.
- **colōnia**: Homograph file naming: `colonia.json` holds the common noun and `Colonia-coloniae.json` the city name. Swap them only if the capital in the task was meant to pick the proper name.
- **digitus**: index-finger: the record carries the middle, ring, and little fingers and the fingertip as recommended terms. Should they move to finger or to a record of their own ("names of the fingers"), leaving *index* alone? That is a restructuring, so it was not done.
- **fās**: violate: for Caes. BG 6.23, L&S (s.v. *violō*) has *hospitēs violāre fās nōn putant*, while modern texts are said to read *Hospitem*. This needs an edition; not changed.
- **fūrtum**: Quantity of *fūrtum*: L&S leaves it unmarked. De Vaan (s.v. *fūr*) only reports Forssman's short vowel. The long ū rests on *fūr* alone. Keep it, or note it?
- **nimius**: immoderate: should *nimius* lead? It is the plain classical word, and L&S has *immodicus* perhaps not before Augustus.
- **quārtus**: Quantity of *quārtus*: neither L&S nor de Vaan marks it, and Bennett has not been checked. The usual marking is kept.
- **vicis**: take-turns: should *in vicem* (Caesar, Livy) lead instead of *per vicēs*? L&S calls adverbial *per vicēs* post-Augustan and very rare (Quint. 2.4.6). Its *per vicis*, "alternately", is Ovid's (M. 4.40, F. 4.483) and the elder Pliny's.
- **arx**: make-mountains-out-of-molehills: L&S I.D has the proverb *arcem facere ē cloācā*, "to make a mountain of a mole-hill", cited only as "Cic. Planc. 40". I could not reach a text of *Pro Plancio* to check the section (an English translation of §§ 1–57 does not have it, so 40 may be wrong). Add it as an alternative once the place is checked.
- **edictum**: Sense 2 (the praetor's edict) still has no example: L&S prints no Latin for Cic. Verr. 2.1.105, Quinct. 19, or Flacc. 67, and I had no edition to take one from.
- **luna**: sintra: it is filed under sense 1 only because *Mōns Lūnae* names the moon. Why the place was called that has not been checked.
- **moles**: I recall that modern editions of Caesar read *mōlēs atque aggerem* there, but I have not checked. If an edition confirms *mōlēs*, quote the edition and drop the L&S mark.
- **obscurus**: darkness: the adjective *obscūrus* is still an alternative term under the noun headword, with evidence only "Lewis & Short s.v. obscūrus" and Traupman. It does not break the answer rule, since it is not the first term, and the adjective now has its own entry. Should it be removed from darkness?
- **potentia**: role: Traupman also asks the same question with *Cujus est potestātis?* That is on p. 240, not p. 241 as the editor's note said. Should *potestās* stand beside the modern *potentia* in role? That is a matter of taste, so I left it.
- **ratis**: *schedia* has no article in Lewis & Short, and Morgan–Owens gives only "(DIG.)". The one place L&S quotes the word, Vitr. 7.10 *schedias taedā comburere* (s.v. *taeda*), is not about rafts. The term needs a precise passage, or it should be dropped.
- **āter**: Liv. 22.10: L&S cites only the chapter. I could not read a text of Livy here, so the section number (probably 22.10.6) is unchecked and the citation stays "Liv. 22.10".
- **flōs**: cream, *flōs lactis*: L&S I.B.2.a lists the word "of cream" at Vitr. 8.3. I could not read the Vitruvius passage here, so the term stays modern with Traupman and M-O. If the passage bears the sense out, the period could become classical with Vitr. 8.3 as evidence.
- **rōbur**: The strength record itself is odd: domain culina, and the *vīrēs* gloss speaks of food energy. Its only source link goes to alatius.com. I did not change it.

## For the builder

- **Examples not word for word (verify3)**: canis: the composed example *Quōs modōs canis?* under tune is *canō*, and should not appear on the page for the noun *canis*.
- **Examples not word for word (verify3)**: paternus: Hor. C. 1.20.5–8 (*paternī flūminis*, under echo) belongs on the *paternus* page under sense 2 ("native"), not sense 1.
- **versus**: avis: generation's Hor. Carm. 3.6.46 *pejor avīs* (from *avus*) should not appear on the page of *avis*.
- **versus**: avis: bird's example *Ave, ecce avēs!*: *Ave* there is the vocative of *avus* (grandfather), so it should not be linked to *avis*.
- **versus**: pecus: go-before (Cic. Off. 1.105 *pecudibus*) and throughout (Verg. A. 8.27 *pecudum*) are forms of *pecus, pecudis*, and should not be picked up by the page of *pecus, pecoris*.
- **versus-adv**: None of my notes was of the page-pickup kind.
- **fās**: `secus n. (indeclinable)` and `māne n. indecl.` give the heads "secus n." and "māne n. indecl." in `term_head`, the same trap as *fās*. These are not my words, so they were not touched.
- **vicis**: None of the page-pickup kind came with these words.
- **vicis**: Found along the way: the `term_head` trap with an indeclinable written "X n. (indecl.)" or "X n. indecl." (`secus`, `māne`); see under fās.
- **silentium**: minae: the examples under owe (Plaut. Most. 1021–1022), reproach-with (Plaut. Most. 300), security-pledge (Ter. Ph. 661–662), and in-exchange-for (Ter. Ad. 191) are *mina* "a sum of money", not *minae* "threats". The minae page must not pick them up.
- **vastus**: luna / brand: Mart. 13.30.1–2 (*Etruscae … Lūnae*) is the town Luna, not the moon, so the page for *lūna* should not show it as the moon.
- **vātēs**: ōra: Cic. Off. 1.102 (angry), Cic. Cat. 4.1 (attention), Verg. A. 5.575–576 (recognize), and Ov. Met. 11.726 (tear) have *ōra*, the plural of *ōs* "face". The page for *ōra* should not list them.
- **vātēs**: taurus: Cic. Att. 5.21.14 (june; the Taurus range) and Gell. 17.8.17 (begin, meanwhile; the philosopher Taurus) are proper names. The page for *taurus* should not pick them up.

## What each group did

### Group A

## Group A: records applied (2 December 2026)

Build: `python3 scripts/build.py --out /tmp/site-A` passes (17,942 files); `consonantal_j.py --check` passes. The first build attempt failed on `data/senses/nefas.json`, which is not ours; it passed a few minutes later. Nothing committed.

### adversarius
- **applied**
  - notepad: new alternative term *adversāria, adversāriōrum n. pl.* ("a rough notebook, a jotter"), evidence Cic. Rosc. Com. 7 (L&S), comment on the day-book against the *tabulae*; example *Quid est quod neglegenter scrībāmus adversāria?*; L&S source link added; the sense table's I now links to notepad.
- **declined**: none
- **for Jack**: none

### audax
- **applied**
  - foolhardy: new alternative term *audāx, audācis*, evidence Cic. Fin. 1.61 *aliī audācēs, protervī* (L&S), comment that Cicero pairs it with *temerārius*; L&S source link; the table's bad sense now links to foolhardy.
  - dont: the English of Catull. 50.18 is now "now mind you’re not hard-hearted" (L&S III, violent or proud; Catullus is asking his friend not to spurn his prayers).
  - cheeky → bold: Plaut. Amph. 837 (*audācem esse, cōnfīdenter prō sē et protervē loquī*) is the good sense, so I moved it from cheeky to bold (bold had no examples). The source lines are split to match: cheeky now cites Plautus, *Bacchides* 612 only, and bold adds *Amphitruo* 837.
- **declined**: none
- **for Jack**: Cicero's *temerārius et audāx* (L&S "Inv. 1, 3") would make the better example. But L&S gives only book and chapter, I could not confirm the section number here, and so I left it out.

### canis
- **applied**
  - dog: the *canis* term gains Cic. Tusc. 1.108 as evidence (worded as in common-people) and the same passage as an example (until now the record's only example was a composed one); L&S source link.
- **declined**: Ter. Ph. 706 not added, because L&S cites it by act and scene (4, 4, 25) and I could not check the line number. The second L&S article, the river *Canis*, needs no action: it is not in the lexicon.
- **for Jack**: none

### currus
- **applied**
  - carriage: the *currus* term gains a comment: classically a chariot or light carriage (L&S); Traupman uses it for a railway carriage and for a car (see car). The record was **reviewed**, so it is back to draft (2026-12-02).
- **declined**: none · **for Jack**: re-read carriage.

### exiguus
- **applied**
  - small: the *exiguus* term gains Cic. Arch. 23 (*Latīna suīs fīnibus exiguīs sānē continentur*, the passage greek-language quotes) as its prose evidence, and a source line for *Pro Archia* 23.
- **declined**: none. The note on *exiguum* + gen. ("post-Aug." in L&S, but cited from Livy and Ovid) needs no change, because the table rightly gives it no label.
- **for Jack**: none

### fraus
- **applied**
  - fraud: the evidence "Cic. Off. 1.13 fin." becomes "Cic. Off. 1.41".
- **declined**: none. *Fraus* personified needs no action.
- **for Jack**: none

### ignarus
- **applied**
  - aware: new alternative term *ignārus, ignāra, ignārum* ("unaware, not knowing (that, what)"), evidence Cic. Tusc. 2.3 and Liv. 8.36.2 (L&S); example Liv. 8.36.2 *ignārī vēnisse dictātōrem*; L&S link.
  - aware: the term *nōn mē praeterit* had two `comment` keys. I merged the first with the true half of the second ("the thing known is the subject, and the person who knows is the object"). The rest of the second ("“It does not escape me” … Also with the perfect, *nōn mē fefellit*") was clearly written for *nōn mē fallit*, which had no comment, so it now stands there.
  - knowledge-awareness: new alternative term *mē ignārō* (ablative absolute; likewise *tē, eō ignārō*), evidence Cic. Planc. 40 *tū mē ignārō nec opīnante, īnsciō* (L&S); L&S link.
  - The table's senses I.b/I.g and I.e now link to aware and knowledge-awareness.
- **declined**: none. The doubt about L&S II.A is already handled in the table (under Other senses, with that note).
- **for Jack**: none

### lapis
- **applied**
  - mile: new alternative term *lapis, lapidis m.* ("a milestone; with an ordinal, a distance in miles"), with evidence Varr. RR 3.2.14, Tac. A. 3.45 and Ov. F. 6.682 (L&S), and a comment on *ad tertium lapidem* and Tacitus's ellipsis. Example: *ad quārtum et vīcēsimum lapidem ā Rōmā*. I entered the noun rather than the phrase "ad tertium (quārtum …) lapidem" because the headword is a noun.
  - stone: the *lapis* term had no evidence; it now has Caes. BG 2.6 and Lucr. 1.313 (L&S). Caes. BG 2.6 is also added as an ancient example. The duplicate source line for L&S *lapis* (alatius.com beside logeion) is removed.
- **declined**: none · **for Jack**: none

### maritus
- **applied**
  - husband: the *marītus* term gains Cic. Inv. 1.52 *ut marītus sīs quam optimae* and Cic. Cat. 1.26 *somnō marītōrum* (L&S) before Traupman.
  - brother-in-law: *marītus sorōris* gains Cic. Rab. Perd. 8 (L&S s.v. *marītus*); L&S source line.
  - bride: *marītus* (Traupman's "bridegroom") keeps its place. It gains Plaut. Cas. 5.1.6 *novus marītus* as evidence and a comment that the bridegroom of the day is *novus marītus*, with Pliny's *recēns marītus* (Ep. 8.23.8); L&S link.
  - Table (verify3): the example of sense II.B.1 is now L&S's exact text, *aegram (Dīdō) nūllī quondam flexēre marītī*.
- **declined**: none. The adjective *marītus, -a, -um* gets no table, as the note says.
- **for Jack**: whether the bride record's term should be *novus marītus* itself, in place of bare *marītus* (the note's suggestion). I added it as evidence and comment instead, so as not to override Traupman's term.

### munitio
- **applied**
  - roadworks (new entry, `data/concepts/roadworks.json`, domain urbs). Recommended term: *viārum mūnītiō, viārum mūnītiōnis f.* (Cic. Font. 7; Suet. Cal. 27, L&S). Alternative: *viam mūnīre* (Cic. Mil. 17, L&S s.v. *mūniō*). The record has two quoted examples and draft review. The table's I.B.2 links to it. No earlier record covered roadworks, road repair or roadwork.
- **declined**: none · **for Jack**: the new entry.

### paternus
- **applied**
  - paternal: the *paternus* term gains Cic. Cael. 34 *bona paterna et avīta* (L&S). The record already had Horace's *paternum salīnum* as an example of property.
- **declined**: none · **for Jack**: none

### propinquus
- **applied**
  - relative: new alternative term *propinquus, propinquī m.; propinqua, propinquae f.*, evidence Cic. Rosc. Am. 96, Off. 1.53 and Mur. 73 (L&S); example *tot propinquī cognātīque*; L&S link. The table's noun sense (II.C) now links to relative.
- **declined**: none. The short *o* note needs no change.
- **for Jack**: whether *propinquī* rather than *cognātus* should lead (the note calls it the commonest classical noun). I left *cognātus* recommended.

### saeculum
- **applied**
  - forever: new alternative term *in saecula saeculōrum* (period late), evidence Vulg. Rom. 16.27, Vulg. Apoc. 1.6 and Tert. ad Uxor. 1.1 (L&S s.v. *saeculum*), comment on the doxology; L&S link. The table's "for ever" sense now links to forever. Another agent was editing forever at the same time; I added only this term and the link.
  - century: *saeculum* gains Varr. LL 6.11 *saeclum spatium annōrum centum vocārunt* and Cic. de Or. 2.154 *duōbus prope saeculīs ante* (L&S) before Traupman.
- **declined**: none
- **for Jack**: Cicero's *Laelius* is cited two ways, "Amic." (about 84 files) and "Lael." (about 111). One should be chosen for the whole lexicon. Not touched.

### tenebrae
- **applied**
  - darkness: *tenebrae* gains Cic. Rep. 1.25 *cum obscūrātō sōle tenebrae factae essent repente* (L&S) as evidence. The examples *Tenebrae factae sunt repente.* and *Mihi tenebrae sunt.* now name Cicero beside Traupman ("Traupman 135; cf. Cic. Rep. 1.25 …", "Traupman 300; cf. Cic. Att. 7.11.1 …").
- **declined**: no change for *prīmīs tenebrīs*, because Traupman's text has the phrase on both pages (135 and 300). L&S's placing of Att. 7.11.1 needs no action: our table already files it under bewilderment.
- **for Jack**: none

### venia
- **applied**
  - with-all-due-respect: new alternative term *bonā tuā veniā* (grammar: often with *dīxerim*; *bonā veniā* + gen.), evidence Cic. Leg. 3.34, Div. 1.25 and de Or. 1.242 (L&S); example Leg. 3.34 *atquī, frāter, bonā tuā veniā dīxerim, ista sententia maximē fallit imperītōs*; L&S link. The table's I.C now links to it.
  - come-on: Ter. Ad. 937 is now "Come on, do the boy this favour."
  - crazy: Ter. Ad. 937 is now "Come on, give the boy what he asks. — Are you quite all there?"
  - forgiveness: the evidence Cic. Rab. Perd. 5 (the prayer formula, L&S I) is replaced by Cic. Lig. 1 *errātī veniam impetrāre* and Phil. 8.32 *veniam et impūnitātem dare* (L&S II).
- **declined**: none · **for Jack**: none

### artus (noun, *artus, artūs m.*)
- **applied**
  - limb: new alternative term *artus, artūs m.* ("the limbs (mostly plural)"), evidence Cic. de Or. 1.121, Verg. A. 2.173 and Tac. G. 17 (L&S), comment on *artūs, artuum, artubus* and the adjective; example *artubus omnibus contremīscam*; L&S link.
  - joint-body: new alternative term *artus, artūs m.* ("a joint (mostly plural)"), evidence Cic. N.D. 2.150, Brut. 217 (*dolor artuum*) and Tac. H. 4.81 (L&S); example *ēlāpsī in prāvum artūs*; L&S link.
  - Table: copied `pending-11/artus.json` to `data/senses/artus.json`. Its `forms` already begins exactly "artus, artūs m.", and the builder accepted it (one page, `l/artus.html`, with the noun beside the adjective). Its senses II and I.A link to limb and joint-body.
- **declined**: none · **for Jack**: none

### Examples not word for word (verify3)
All my words now report 0. The only one listed was *marītus* (sense II.B.1), fixed above.

### builder
- canis: the composed example *Quōs modōs canis?* under tune is *canō*, and should not appear on the page for the noun *canis*.
- paternus: Hor. C. 1.20.5–8 (*paternī flūminis*, under echo) belongs on the *paternus* page under sense 2 ("native"), not sense 1.

### Group B

## Group B: proposals and editor's notes acted on (2 December 2026)

Build: `python3 scripts/build.py --out /tmp/site-B` passes. The first run failed in `data/senses/nefas.json`, which is not my file; it passed a minute later. `consonantal_j.py --check`: all clear. `check_quantities.py`: 0 unexplained. Every record changed below was already a draft, so no `review` field was touched.

### aer
**applied**
- air: the bare evidence line "Cic. N.D. 2.91" now carries *cui nōmen est āēr, Graecum illud quidem*. It has no Lewis & Short mark, matching the record's own example of the passage.

**declined**
- *aera, aerae* f., darnel (Plin. NH 18.156): a weed of grain fields, not an everyday word. Not entered.

**for Jack**: none. verify3: 0.

### avis
**applied**
- bird: added the evidence line Cic. Div. 2.144 *istā enim avī volat nūlla vehementius* (Lewis &amp; Short) before Traupman, and the Lewis &amp; Short link for *avis* to the sources.

**declined / for Jack**: none.
verify3 lists sense 1 (Cic. Div. 2.144). The only difference is Lewis &amp; Short's bracketed "(sc. aquilā)", which the table rules leave out. Kept as it is.

### capillus
**applied**
- hair: the gloss is now "the hair (of the head); a hair". The comment now says the singular is collective in classical prose (pointing to the record's Liv. 6.16.4 example), and that the plural *capillī* in the same sense is frequent from the Augustan poets on. Added the evidence line Cic. Tusc. 5.58 *virginēs tondēbant barbam et capillum patris* (Lewis &amp; Short) before Traupman.

**declined**
- Publilius E 13 as an early "a hair" that Lewis &amp; Short misses: no action needed. The line is already the table's example for I.B and stands in *even*, *shade*, and its own record.

**for Jack**: none. verify3: 0.

### damnum
**applied**
- damage: added the evidence line Cic. Leg. 1.51 *propter damna aut dētrīmenta* (Lewis &amp; Short) beside Cato.

**declined**
- loss: *damnum facere* "inflict a penalty" (Digest, Ov. F. 5.311). The note itself says it is not needed.

**for Jack**: none.
verify3 lists sense 2 (Cic. Off. 3.23). The only difference is Lewis &amp; Short's bracketed "(leges)". Kept as it is.

### exsilium
**applied**
- banish: added Cic. de Or. 2.56 *pulsus in exsilium* (Lewis &amp; Short s.v. *exsilium*) as the first evidence line of *in exsilium pellere*. The Lael. 42 line (*expulsus*) stays below it.

**declined**
- call-back: *revocātus dē exsiliō Camillus* (Liv. 5.46). Checked: it is in Lewis &amp; Short s.v. *revocō*, so the citation is right. No change.

**for Jack**
- No record covers "go into exile" or "recall from exile". Lewis &amp; Short s.v. *exsilium* has *īre, proficīscī in exsilium* (Cic. Cat. 1.20; Mur. 89), *esse in exsiliō* (Cic. N.D. 3.80), *dē exsiliō redūcere* (Cic. Att. 9.14.2), and *revocāre dē exsiliō* (Liv. 27.34.14). Lewis &amp; Short gives no full sentence, and the loci have none. Should "go into exile" become an entry of its own (phrase, *in exsilium īre*), or should *in exsilium īre* stand under *banish* as an alternative?

verify3: 0.

### frequens
**applied**
- crowded: "Liv. 38.18" is now 38.18.11 in the evidence, the example, and the sources line. The same example in `data/senses/frequens.json` is changed to match. Added the evidence line Cic. Div. 1.59 *frequentissimō theātrō*. Lewis &amp; Short has only "frequentissimum theatrum, Div. 1, 28 fin.", so I read the passage in the Latin Library text of De divinatione I (§ 59, ablative) and cite it unmarked. *De divinatione* 1.59 is added to the record's Cicero sources line.

**declined / for Jack**: none. verify3: 0.

### imber
**applied**
- rain (proposal): added `imber, imbris m.` (alternative, classical), glossed "rain as it falls, often heavy: a shower, a downpour". Evidence: Cic. Att. 7.20.1 *maximō imbrī Capuam vēnī* and Cato Agr. 2.3 *quae opera per imbrem fierī potuerint* (both Lewis &amp; Short I). The comment notes both ablatives and how the word differs from *pluvia*. The Cicero line is also added as an example, with the table's English, and the Lewis &amp; Short link for *imber* to the sources.
- senses/imber.json: sense 1 (I) now lists `rain`.
- shower-rain: added the evidence lines Cic. Att. 7.20.1 (above) and Cic. Att. 13.16.1 *ita magnōs et assiduōs imbrēs habēbāmus* (Lewis &amp; Short) before Traupman 136.

**declined**: none.

**for Jack**
- rain is led by *pluvia*, and its only evidence is Traupman 136. The proposal argues that *imber* is the commoner classical word for rain. I have not counted, so I left *pluvia* leading. Should *imber* lead?

verify3: 0.

### lectus
**applied**
- sofa (proposal): added `lectus, lectī m.` (alternative, classical), glossed "a couch: for reclining at meals, or for reading and resting by day". Evidence: Hor. Ep. 1.5.1 *Archiacīs convīva recumbere lectīs* (read in the text: Lewis &amp; Short's *lecto recumbere* is its own paraphrase, not Horace's words) and Sen. Ep. 72.2 (Lewis &amp; Short). The comment says it is the plain word for any couch, the bed included. The example is Hor. Ep. 1.5.1–3, copied exactly from come-to-dinner. Added the Lewis &amp; Short link for *lectus*.
- senses/lectus.json: sense II.B, II.C now lists `sofa`.
- bed: added the evidence lines Cic. Fam. 9.23 *in lectō esse* and Cic. Verr. 2.5.16 *lectō tenērī* (both Lewis &amp; Short) before Traupman. I did not add Hor. Ep. 1.5.1 here, since it is now under sofa.

**declined**: none.

**for Jack**
- sofa is led by Traupman's modern phrase *torus tōmentō fartus*. *lectus* is the classical word for a couch, so it may deserve to lead.

verify3: 0.

### mensa
**applied**
- dining-table: `mēnsa escāria` is now `mēnsa ēscāria`, with the head in the evidence line now *ēscārius*. This is the house spelling of *ēsca* (de Vaan s.v. *edō*); Lewis &amp; Short leaves the vowel unmarked, and every other record writes *ēscāria*.

**declined**
- may-i-leave-the-table: checked Plaut. Ps. 296 in the Latin Library text (Leo's line numbering). It reads *postquam hercle isti a mensa surgunt satis poti / viri*, so the record's text and line are right. Lewis &amp; Short's *surgunt ā mēnsā saturī, pōtī* is another edition's reading. No change.

**for Jack**: none. verify3: 0.

### natio
**applied**
- race-people: added the evidence line Cic. Phil. 10.20 *omnēs nātiōnēs servitūtem ferre possunt: nostra cīvitās nōn potest* (Lewis &amp; Short). It is not added as an example: the record already has two examples with *nātiō*.

**declined**
- The note on Lewis &amp; Short's irregular numbering is informational. No action needed.

**for Jack**: none. verify3: 0.

### pecus
**applied**
- flock (proposal): added `pecus, pecoris n.` (alternative, classical), glossed "a flock, especially of sheep; livestock as a whole", in the same form as cattle and livestock. Evidence: Cato Agr. 5.7 *scabiem pecorī et jūmentīs cavētō* and Suet. Tib. 32 *bonī pāstōris est pecus tondēre nōn dēglūbere* (both Lewis &amp; Short I.B). The comment says the word is collective and that a single beast is *pecus, pecudis* f. The record gets its first example (Suet. Tib. 32, with the table's English), the Lewis &amp; Short link for *pecus*, and `livestock` under related.
- senses/pecus.json: sense 2 (I.B) now lists `flock`.
- largely: "Caes. BG 4.1" is now "Caes. BG 4.1.8" in the evidence and the example, matching live-on-food.
- livestock: added the evidence lines Caes. BG 4.1.8 *maximam partem lacte atque pecore vīvunt* (unmarked, as live-on-food has the passage) and Varr. RR 2.1.12 *pecus majus et minus* (Lewis &amp; Short) before Traupman.

**declined**
- The homographs note (*pecus, pecudis* f. is in no record as a term; *pecus, ūs* m. is Lucilius only) is informational. No record is needed for now.

**for Jack**: none. verify3: 0.

### protinus
**applied**
- at-once: *prōtinus*'s evidence line "Lewis &amp; Short s.v. prōtinus: immediately, at once" is replaced by Caes. BG 2.9 *hostēs prōtinus ex eō locō ad flūmen contendērunt* (Lewis &amp; Short II.B). Added the comment "Classical, but rare in prose until after Augustus (Lewis &amp; Short); its first sense is “forward, onward”."

**declined / for Jack**: none. verify3: 0.

### sanus
**applied**
- safe-unharmed (proposal): added the term `salvus et sānus` (alternative, classical), glossed "safe and sound". Evidence: Plaut. Ep. 4.1.36 *domī meae eccam salvam et sānam* (Lewis &amp; Short s.v. *sānus*) and Traupman 196. The comment says the pair agrees with its noun and that Plautus has it in either order. The Plautus line is also added as an example, and the Lewis &amp; Short link for *sānus* to the sources.
- sane (proposal): added `sānus, sāna, sānum` (alternative, classical), glossed "sane, of sound mind". Evidence: Cic. Tusc. 3.11 *eōs sānōs intellegī necesse est, quōrum mēns mōtū quasi morbī perturbāta nūllō sit* and Plaut. Amph. 1.1.246 *hic homō sānus nōn est* (both Lewis &amp; Short). The comment covers *sānus nōn est*, *sānun' es?*, and *satin' sānus es?*. The record gets its first example, *satin' sānus es?* (Ter. Heaut. 4.3.29, Lewis &amp; Short), and the Lewis &amp; Short link for *sānus*.
- senses/sanus.json: sense 1 (I) now lists `safe-unharmed`, and sense 2 (II.A) lists `sane`.
- health: *sānus*'s evidence line Hor. Ep. 1.1.108 (Lewis &amp; Short has it under II.A, of the mind, and it rests on a joke) is replaced by Cic. Off. 3.92 *sī eō medicāmentō sānus factus sit* (Lewis &amp; Short I).

**declined**: none.

**for Jack**
- sane: the headword is a phrase ("in one's right mind", led by *apud sē esse*), and "sane" is only one of its other names. *sānus* stays an alternative. Whether "sane" (adjective) should be an entry of its own, led by *sānus*, is for you.

verify3: 0.

### ter
**applied**
- three-times: added the evidence lines Cic. Rosc. Am. 132 *ter in annō audīre nūntium* and Caes. BG 1.53 (both Lewis &amp; Short) before Traupman.
- three-times: removed the example *deciēs* "ten times" and the other name "ten times". Both belong to ten-times, which already has *deciēs*. The example's source "Traupman 395" was also wrong: page 395 has only *ter nec amplius*, and *deciēs* is on pp. 392 and 231. Nothing was added to ten-times.

**declined / for Jack**: none. verify3: 0.

### versus
No notes to act on (the drafter found line-of-text sound). verify3: 0.

### builder
- avis: generation's Hor. Carm. 3.6.46 *pejor avīs* (from *avus*) should not appear on the page of *avis*.
- avis: bird's example *Ave, ecce avēs!*: *Ave* there is the vocative of *avus* (grandfather), so it should not be linked to *avis*.
- pecus: go-before (Cic. Off. 1.105 *pecudibus*) and throughout (Verg. A. 8.27 *pecudum*) are forms of *pecus, pecudis*, and should not be picked up by the page of *pecus, pecoris*.

### Group C

## Group C: sense-table follow-ups applied (2 December 2026)

Build `--out /tmp/site-C` passes. `consonantal_j.py --check` passes. `check_quantities.py`: 0 unexplained. `verify3.py` lists two examples, and both are word for word:
- cervix: L&S *subicere* is written *subjicere* in the house spelling.
- versus-adv: L&S has the passage s.v. *vertō*, which the tool does not search.

No change was needed for either.

### aeternus
**applied**
- forever: added two classical evidence lines to *in aeternum*, Liv. 4.4 *urbs in aeternum condita* and Quint. 5.11.41 *dūrant in aeternum* (L&S III.1.B). The Vulgate line stays. The comment now names the prose use as well.

**declined**: none. **for Jack**: none.

### avus
**applied**
- grandfather: added the evidence Plaut. Pers. 1.2.5 *pater, avus, proavus, abavus, atavus, tritavus* (L&S). Removed the stale source line "The grouped card gave no source for this word."

### cervix
**applied**
- neck: new alternative term *cervīx, cervīcis f.*:
  - gloss: the neck, above all its strong back;
  - evidence: Cic. Tusc. 5.62 (L&S) and Traupman 58;
  - a comment on Cicero's plural *cervīcēs*;
  - example Cic. Sest. 90 *aliquō praesidiō caput et cervīcēs et jugulum tūtārī* (L&S);
  - L&S *cervix* link added.
  - Sense 1 → `neck`.
- New record `neck-of-a-bottle` (english "neck", sense "of a bottle or jar", domain culina):
  - recommended: *collum, collī n.*, evidence Phaedr. 1.26.10 (loci text) and Cato Agr. 88.1 (L&S *collum* II). *Collum* leads because L&S gives it more authors for this sense.
  - alternative: *cervīx*, evidence Petr. 34 (worded as the existing records have it) and Mart. 12.32 (L&S).
  - two examples (Phaedrus, Petronius).
  - Sense 4 → `neck-of-a-bottle`.
- nape: added Cic. Tusc. 5.62 (L&S) and Quint. 11.3.82 (L&S, for the singular) beside Traupman 58.

**declined**
- Making the English of Petr. 34 agree across best-before-date, price-tag, and sticker: the note itself calls it harmless, and it is a matter of wording only.

### defensio
No notes and no proposals.

### fames
**applied**
- hunger: gloss "hunger; starvation". Added the evidence Cic. Fin. 1.37 *cum cibō et pōtiōne famēs sitisque dēpulsa est* (L&S) and the example Cic. Fin. 2.90 *cibī condīmentum esse famem, pōtiōnis sitim* (L&S).

**declined**
- Verg. A. 3.56–57: the citation in the table is already right, so there is nothing to change.
- famine: the drafter proposed no entry, and none was made.

### fretum
**applied**
- strait-of-gibraltar: the term is now *fretum Gādītānum* and the evidence *ā Gādītānō fretū*, with long ī as in L&S s.v. *Gādēs* and as the strait record already writes it. The Charisius citation now gives its page, "p. 103 P.". Added Plin. NH 3 pr. 3 (L&S s.v. *Gādēs*) as evidence.

### impius
No notes and no proposals.

### lentus
**applied**
- slow: "Cic. Brut. 48" became **Cic. Brut. 178**. I read the passage in the Latin Library text (*nimis ille quidem lentus in dīcendō*); the line now quotes it, and the L&S mark was dropped because the text was read.
- chewy → sticky: in Plaut. Men. 94–95 *lenta* means tenacious, not chewy, so the example moved to `sticky`, with its source line. Sticky gains the alternative term *lentus, lenta, lentum* (sticky, clinging, tenacious), evidence Verg. G. 4.41 *glūten viscō et pice lentius* (L&S), and the L&S *lentus* link. Sense 2 → `sticky`.

**declined**
- slowly (*asinī lentissimē mandunt*): the note confirms that the citation is right.

**for Jack**
- chewy's comment still ends "for that, see *lentus*", but *lentus* is no longer on that page. Keep the pointer, or reword it?

### mensis
**applied**
- month: added the evidence Cic. Lael. 41 *rēgnāvit is quidem paucōs mēnsēs* (L&S). Added the example Cic. Att. 1.2.2, copied exactly from january. I left out N.D. 2.69, because L&S's *mensa spatia* is doubtful as printed.

### nefas
**applied**
- wrong-morally: the term is now *nefās, indecl. n.*, the pattern of *fās, indecl. n.* The table's forms were changed to match, since the builder requires that. Its old wording, "nefās n. (indecl.)", matched no record.

### perpetuus
**applied**
- whole: new alternative term *perpetuus, perpetua, perpetuum*, glossed "whole (of a stretch of time)":
  - evidence Ter. Ad. 521–522 *hunc diem … perpetuom in laetitiā dēgere* and Ad. 520 *triduō hōc perpetuō*, both read in the Latin Library text (L&S cites them as Ad. 4.1.5 and 4.1.4);
  - a comment on *diem perpetuum* beside *tōtum diem*;
  - the full lines as an example;
  - L&S link added.
  - The proposal's bare phrase *diem perpetuum* went into the comment and the example, not in as a term.
- constant-continual (*perpetuus*):
  - deleted the repeated bare "Traupman 296";
  - added Cic. Fam. 6.13.2 *assidua et perpetua cūra* and Cic. Phil. 13.13 (L&S);
  - gloss now "constant, unceasing".
- attack-criticize, and the sense table's sense 3: *ōrātiōne perpetuā* is now "in a set speech" (was "in a long speech").
- forever (*perpetuō*): added the evidence Caes. BG 1.31 *perpetuō sub imperiō esse* (L&S).
- Sense table, sense 1: I checked Caes. BC 1.21 in the Latin Library text. It reads *mīlitēs dispōnit … sed perpetuīs vigiliīs statiōnibusque*. That is present tense, with no *-que* after *vigiliīs*: L&S's *disposuit … vigiliīsque* is its own paraphrase. The example now quotes the text, and the L&S mark is dropped.

### purus
**applied**
- clean: new alternative term *pūrus, pūra, pūrum* (clean, unstained), evidence Tib. 2.1.14 and Plaut. Truc. 2.7.6 (L&S). Example Cato Agr. 76 *crībrum farīnārium pūrum sūmitō …*, from the loci collection. L&S link added. Sense 1 → `clean`.
- pure: added a literal citation, Cic. Caecin. 78 (L&S).

**for Jack**
- pure: the gloss still runs the physical, moral, and stylistic senses together. Rewriting it is a matter of taste.

### securus
**applied**
- safe: the period stays post-classical. Livy's evidence line now quotes the passage, and Plin. Pan. 62.7 and Tac. H. 1.86 (L&S) were added. The comment now says "apart from one passage of Livy, later than Augustus".

### tormentum
**applied**
- agony: new alternative term *tormentum, tormentī n.* (torment, anguish), evidence Cic. Tusc. 5.1 and Plin. Ep. 8.23.9 (L&S). Example Plin. Ep. 1.12.6 *incrēdibilēs cruciātūs et indignissima tormenta patī* (L&S). L&S link added. Sense 5 → `agony`.
- catapult: new alternative term *tormentum*, the general word for such engines, evidence Cic. Phil. 8.20 and Caes. BG 2.8 (L&S). L&S link added. Sense 1 → `catapult`, added to artillery and gun.

### versus-adv
**applied**
- westward: added the evidence Tac. Germ. 1 *Rhēnus … modicō flexū in occidentem versus* (L&S s.v. *flexus*) and the L&S link. This is the one classical instance of these phrases that turns up in L&S.
- northward: the period goes from classical to **modern**, because only the construction is attested. The comment now adds the line that eastward and southward already carry: "Every word is classical; we have found no classical instance of the phrase." The three entries now agree.

**declined**
- southward (Livy's participle), opposite (the *avoid* term), and the file name: the notes say these are already right.

**for Jack**
- *in* + accusative + *versus* phrases that only Traupman has are now all labelled modern. The other option is to call them all classical, on the grounds that every word and the construction are attested. And *in occidentem versus* in Tacitus may be the participle agreeing with *Rhēnus*, as *versus* always is in Livy.

### builder
- None of my notes was of the page-pickup kind.

### Group D

## Group D: what was done with the sense-table notes (2 December 2026)

Words: aevum, bis, colōnia, digitus, fās, fūrtum, incendium, lībertus, mīlitia, nimius, pius, quārtus, servitūs, torus, vicis. No record touched was `reviewed`, so no review state changed. Build to /tmp/site-D passes; `consonantal_j.py --check` passes; `check_quantities.py`: 0 unexplained.

### aevum
**Applied**
- age: the term *aevum, aevī n.* had evidence that did not show the sense (Tac. Ann. 16.1, Hor. C. 4.14.3). It now has Hor. Ep. 1.20.26 *meum sī quis tē percontābitur aevum* (Lewis & Short I.B), the gloss "a lifetime, a time of life; (poetic) one's age", and the register *vōx plērumque poētica: Lucr., Verg., Hor., Ov.* (going by L&S's citations for I.B). The Horace line was also added as an example.
- age: removed the example Hor. Ep. 1.2.42–43 (*in omne volūbilis aevum*), which shows "for all time", not age.

**Declined**: none.

**For Jack**
- Should *in (omne) aevum* become a term of forever (beside *in aeternum*), with Hor. Ep. 1.2.42–43 as its example? It was not added, since forever has no *aevum* term.

### bis
**Applied**
- double: added *bis tantum (bis tantō)* as an alternative: Varr. RR 3.2.15 *bis tantum quam tuus fundus reddit*, Plaut. Am. 3.2.62 *bis tantō amīcī sunt inter sē quam prius* (both L&S s.v. *bis*). Added the Varro line as an example and an L&S link. Senses table II.E → double.
- twice: added classical evidence ahead of Traupman: Cic. Verr. 2.3.179 *nōn semel sed bis* (L&S) and Cic. Tusc. 5.100 *bis in diē saturum fierī* (as in per).

**For Jack**
- How Publilius is cited is mixed across the whole lexicon: "Publ." 54 times, "Publ. Syr." 4, "Publil." 14, "Publil. Sent." 84, "Publil. Syr." 10. Choose one style. It is a global pass, not done here.

### colōnia
**Applied**
- settlement: the comment "can also be any dwelling or farm" now reads "Rarely, an estate or a dwelling (Columella, Plautus; Lewis & Short)".

**For Jack**
- Homograph file naming: `colonia.json` holds the common noun and `Colonia-coloniae.json` the city name. Swap them only if the capital in the task was meant to pick the proper name.

### digitus
**Applied**
- count: added *digitīs computāre* (alternative): Plaut. Mil. 2.2.51 *digitīs ratiōnem* (L&S s.v. *computō*) and Plin. NH 34.88 (L&S s.v. *digitus*). The comment points to Ovid's *per digitōs* line, which is already an example. Senses I → count.
- stick-to-ones-guns: added *digitum (trānsversum) nōn discēdere ab* (alternative): Cic. Ac. 2.58 and Cic. Att. 7.3.11 (L&S s.v. *digitus*). Also added the Att. example, "not budge an inch" to `also`, and an L&S link. Senses II.C → stick-to-ones-guns.
- Senses table example: Plaut. Stich. 5.4.24 is now as L&S prints it, *tot … quot digitī sunt tibi in manū* (the bracketed *cyathos bibimus* is left out, as a gap).

**Declined**
- The full Plautus line *dextera digitīs ratiōnem computat* is not printed by L&S, so it was not quoted.

**For Jack**
- index-finger: the record carries the middle, ring, and little fingers and the fingertip as recommended terms. Should they move to finger or to a record of their own ("names of the fingers"), leaving *index* alone? That is a restructuring, so it was not done.

### fās
**Applied**
- law: the form is now *fās, indecl. n.* (L&S's order; written so that the builder reads the head as *fās* and the grammar as "noun"; *fās n. (indecl.)* would make the head "fās n."). The senses table's `forms` were changed to match. Added the evidence Cic. Att. 1.16.6 *jūs ac fās omne dēlēre* (L&S).

**For Jack**
- violate: for Caes. BG 6.23, L&S (s.v. *violō*) has *hospitēs violāre fās nōn putant*, while modern texts are said to read *Hospitem*. This needs an edition; not changed.

**Builder (found along the way)**
- `secus n. (indeclinable)` and `māne n. indecl.` give the heads "secus n." and "māne n. indecl." in `term_head`, the same trap as *fās*. These are not my words, so they were not touched.

### fūrtum
**Applied**
- theft: the bare phrase *fūrtum facere* with two citations was replaced by the Clu. 179 sentence *Stratō domī fūrtum fēcit*, "Strato committed a theft in the house" (L&S). In the evidence and the senses table, *Strātō* was corrected to *Stratō* (L&S *Strătō*).
- Senses table: Ov. Met. 2.423 keeps *conjūnx*, the spelling of the lexicon and of the editions (Lewis & Short prints *conjux*).

**For Jack**
- Quantity of *fūrtum*: L&S leaves it unmarked. De Vaan (s.v. *fūr*) only reports Forssman's short vowel. The long ū rests on *fūr* alone. Keep it, or note it?

### incendium
**Applied**
- fire: removed the repeated "Traupman 315" line and added Caes. BG 7.55.8 *frūmentum flūmine atque incendiō corrūpērunt* (L&S).

### lībertus
**Applied**
- freedman: added *līberta, lībertae f.*, citing Suet. Claud. 40 *mātris meae līberta* (L&S s.v. *lībertus*) and Plaut. Epid. 465–466. Added *lībertīnus, lībertīnī m.*, the class word, citing Quint. 5.10.60 and Cic. de Or. 1.38 (L&S s.v. *lībertīnus*). Added a comment on *lībertus* setting the two apart, "freedwoman" and "freedmen (as a class)" to `also`, and an L&S link. Senses I.B → freedman.

### mīlitia
**Applied**
- military: the gloss now reads "military service; (gen. mīlitiae) in the field, at war", to fit its evidence (*domī mīlitiaeque*).

### nimius
**Applied**
- immoderate: added *nimius, nimia, nimium* (alternative): Caes. BC 1.85 *nimiā pertināciā atque arrogantiā* and Cic. Off. 1.131 *nimiae celeritātēs* (L&S s.v. *nimius*). Added the Caesar example and an L&S link. Senses I.1 → immoderate.
- too-excessively: Cic. Off. 1.89 (the neuter noun) was replaced by Cic. Sen. 52 *nē in omnēs partēs nimia fundātur* (L&S).
- set-menu: Suet. Aug. 74 now reads "at no excessive cost, but with the greatest good cheer".

**For Jack**
- immoderate: should *nimius* lead? It is the plain classical word, and L&S has *immodicus* perhaps not before Augustus.

### pius
No notes.

### quārtus
**Applied**
- New record `quarter` ("a fourth part"; domain verba, also under culina). Terms: *quārta pars* (recommended), citing Cato Agr. 14.4 and 14.5 from the loci and Caes. BG 1.12 (L&S s.v. *quārtus*); *quadrāns, quadrantis m.* (alternative), citing Vell. 2.23.2 and Suet. Caes. 83 (L&S). It has two Cato examples and one from Velleius, plus related records and sources. Senses I.B.1 → quarter.
- only-sole: the source is now "Matius ap. Gell. 10.24.10" (evidence and example).

**For Jack**
- Quantity of *quārtus*: neither L&S nor de Vaan marks it, and Bennett has not been checked. The usual marking is kept.

### servitūs
**Applied**
- slave: the comment on *servitium* now says that it is not in Cicero in the sense "slavery", but that Cicero uses it of slaves as a body (Pis. 9, L&S).

**Declined**
- emotion (Phaedr. 3 prol.): no change is needed. It is only an example, not tied to the abstract sense in the table.

### torus
**Applied**
- bed: added Ov. Met. 8.655–656 *torum … impositum lectō* to the *torus* evidence.
- mattress: added a comment naming *torus* as the poets' word (Plin. NH 8.193, L&S). The bare evidence lines "Cato" and "Cic. Tusc. 3.46" were made into "Cato Agr. 10 (Lewis & Short)" and "Cic. Tusc. 3.46 (Lewis & Short)".

### vicis
**Applied**
- instead: added *vice (+ genitive)* (alternative, with a post-Augustan comment): Plin. NH 31.115 and Col. 6.2.7 (L&S s.v. *vicis*), and Plin. NH 15.82 (as in lately). Added the 15.82 example, an L&S link, and a Pliny line under sources. Senses II.2.a–c → instead.
- shift-work: for *in vicem*, Caes. BG 4.1.5 is now cited first (L&S s.v. *vicis*), with BG 7.85.5 marked s.v. *invicem*. The comment now says "rare in Cicero, who says *vicissim*" (Att. 5.10.5 has *invicem*).
- miss-ones-turn: added Gell. 18.13.1 *tesserulās in medium vice suā quisque jaciēbāmus* (L&S s.v. *vicis*), with a comment that *vicis* "one's turn" is ancient although the phrase is modern, and an L&S link.

**For Jack**
- take-turns: should *in vicem* (Caesar, Livy) lead instead of *per vicēs*? L&S calls adverbial *per vicēs* post-Augustan and very rare (Quint. 2.4.6). Its *per vicis*, "alternately", is Ovid's (M. 4.40, F. 4.483) and the elder Pliny's.

### Builder
- None of the page-pickup kind came with these words.
- Found along the way: the `term_head` trap with an indeclinable written "X n. (indecl.)" or "X n. indecl." (`secus`, `māne`); see under fās.

### Group E

## Group E: proposals and editor's notes applied (2 December 2026)

Build (`--out /tmp/site-E`) passes; `consonantal_j.py --check` passes; `check_quantities.py` reports nothing in the records touched. No record touched was `reviewed`, so no review state changed.

### artus-arta
- **applied**: none.
- **declined**: none.
- **for Jack**: three examples in `data/senses/artus-arta.json` carry Lewis & Short's references without a section: Liv. 39.32 (*artior petītiō*) and Liv. 26.17 (*nē in artō rēs esset*). These need an edition to supply the section. Cic. Rep. 6.10 (*artior somnus*) is Scipio's dream, and that reference is right as it stands.

### caecus
- **applied**:
  - obviously: added *appāret id etiam caecō* (alternative, classical, "even a blind man can see that"), with Liv. 32.34.3 and Quint. 12.7.9 as evidence, and the example *caecīs hoc, ut ajunt, satis clārum est* (Quint. 12.7.9, Lewis & Short). Senses I.A → obviously.
  - New record `windowless` (adjective, domus-structura): *caecus, caeca, caecum*, with Varr. LL 9.58 (*cubiculum sī fenestram nōn habet, dīcitur caecum*, also given as the example) and Cic. Or. 224 (*domus*) as evidence. Senses III.A → windowless.
- **declined**: none. The note on haste-makes-waste says the citation agrees, so nothing was needed. The note on citation style was only information, and the new record follows that style.
- **for Jack**: none.

### colonia-coloniae
- Nothing to do (the note only says why the sense has no example).

### dolus, ferus, nobilitas, utinam
- No proposals or notes, and verify3 found nothing.

### grandis
- **applied**:
  - verify3: sense I.A's example re-quoted as Lewis & Short prints it: *ita, quicquid (olerum) erat, grande erat*. The English now reads "so whatever (vegetables) there were, they were big".
  - when-youre-big: added *grandis, grande* (alternative, "grown-up, big (of a child)"), with Cic. Pis. 87 *grandis jam puer* and Ter. Ad. 4.5.39 *virginem tam grandem* as evidence. The comment names the comparative *grandior nātū* "older". Added the example *vīderās grandis jam puer bellō Italicō* (Cic. Pis. 87) and a Lewis & Short source link. Senses I.B.a → when-youre-big.
  - intense: the comment on grandis now says that Lewis & Short has the figurative "great, strong" of a voice, an example, a reward, or an evil, but not of a feeling, so the use with feelings is Traupman's. Added the evidence Cic. Brut. 289 *grandiōrem et plēniōrem vōcem*.
- **declined**: the bare term *grandior* that the proposal asked for. Lewis & Short has no *grandior* meaning "when you're bigger" (only *grandior nātū/aetās*, "older"), so the attested positive went in instead, with the comparative named in the comment.
- **for Jack**: none.

### indignus
- **applied**: unfortunately: corrected the English of Ter. Ad. 165–166. Sannio is mimicking the young man, so the oath is offered to Sannio: "I know your sort: “I’m sorry it happened”; and you’ll be given an oath that you didn’t deserve such treatment".
- **declined**: none.
- **for Jack**: none.

### luctus
- **applied**: grief:
  - Added *in lūctū esse* (alternative, "be in mourning"), with Cic. Sest. 32 as evidence. Its comment quotes Liv. 22.56 *senātūs cōnsultō diēbus trīgintā lūctus est fīnītus*.
  - Added the example *erat in lūctū senātus, squālēbat cīvitās, pūblicō cōnsiliō mūtātā veste* (Cic. Sest. 32, Lewis & Short).
  - The evidence of *lūctus* now reads "Cic. Rosc. Am. 23: *fīlius lūctū perditus*" (it was Rosc. Am. 8.23).
  - The gloss of *lūctus* now reads "grief, mourning (above all for the dead)".
  - Senses II.A → grief.
- **declined**: none.
- **for Jack**: none.

### minae
- **applied**: threat: the comment now says that the battlements sense is one Lewis & Short calls only poetic (Verg. A. 4.88).
- **declined**: none.
- **for Jack**: should a *mina, minae* f. (the sum of money) record exist one day, for example under ancient money? There is none now.

### porro
- **applied**: forward: the comment on *porrō* now says that Lewis & Short calls the spatial use rare and mostly ante-classical, and that it stands chiefly with verbs of going (*porrō īre*, Livy). With verbs of speaking it is "go on" (*perge porrō dīcere*, Plautus).
- **declined**: none. The note on dice-for-games says the translation fits, so nothing was needed.
- **for Jack**: should *porrō* "henceforth" (Ter. And. prol. 22 *dehinc ut quiēscant porrō moneō*; Ter. Hec. 5.1.38; Liv. 40.36) go into `future` as an alternative beside *posthāc*? The editor did not propose it, so it was left out.

### quies
- **applied**:
  - rest: added *quiēs, quiētis f.* (alternative, "a rest, a break (from work or cares)"), with Caes. BC 2.14 *ex diūtinō labōre quiētī sē dare* and Caes. BG 6.27 *quiētem capere* as evidence. Added the example *tribus hōrīs exercituī ad quiētem datīs* (Caes. BG 7.41, Lewis & Short) and a Lewis & Short link. Senses I.A → rest.
  - peace-and-quiet: the evidence of *quiēs* now carries quotations (Cic. de Or. 1.2 *locus quiētis et tranquillitātis plēnissimus*; Ov. Met. 11.623 *Somne, quiēs rērum*). The stray `<em>` in those lines is gone.
- **declined**: moving Liv. 1.13.4 into peace-and-quiet as well. It is already the example of silence, and the record has two good examples.
- **for Jack**: none.

### silentium
- **applied**:
  - skip-leave-out: added *silentiō praeterīre* (alternative, "pass over in silence, say nothing about", grammar line on *praetereō*), with Cic. Sull. 62 *praeterīre silentiō* and Plin. Ep. 5.20.6 as evidence. The comment names *silentiō trānsīre* (Cic. Att. 2.19.3). Added a Lewis & Short link. Senses I.A ("saying nothing…") → skip-leave-out.
  - silence: the comment now gives both senses of *silentium facere*: "to keep silence" (as in *Fac silentium!*) and "to call for silence" (Liv. 2.45).
  - quiet: the evidence "Plaut. Pers. 4.3.50" is now "Plaut. Pers. 518–519", matching the record's example.
- **declined**: none.
- **for Jack**: the line number of *Fac silentium* in Persa was taken from the record's own example (518–519) and was not checked in an edition.

### builder
- minae: the examples under owe (Plaut. Most. 1021–1022), reproach-with (Plaut. Most. 300), security-pledge (Ter. Ph. 661–662), and in-exchange-for (Ter. Ad. 191) are *mina* "a sum of money", not *minae* "threats". The minae page must not pick them up.

### Group F

## Group F: sense-table follow-ups applied (2 December 2026)

Build: `build.py --out /tmp/site-F` passes; it failed at first because another agent was halfway through editing `nefas`/`wrong-morally`, and it passed on a later run. `consonantal_j.py --check` passes. `check_quantities.py`: 0 unexplained. `verify3.py` listed nothing for any of the 14 words.

### arx
**Applied**
- citadel: the evidence line "Lewis & Short s.v. arx" is replaced by Cic. de Or. 2.273 *cum Tarentō āmissō arcem tamen Līvius retinuisset* and Liv. 45.28 *arx intrā moenia in immānem altitūdinem ēdita* (both L&S I.A).

**Declined**: none.

**For Jack**
- make-mountains-out-of-molehills: L&S I.D has the proverb *arcem facere ē cloācā*, "to make a mountain of a mole-hill", cited only as "Cic. Planc. 40". I could not reach a text of *Pro Plancio* to check the section (an English translation of §§ 1–57 does not have it, so 40 may be wrong). Add it as an alternative once the place is checked.

### calamitas
**Applied**
- disaster: the comment now cites Servius on Verg. G. 1.151 for "blight", beside Donatus (both quoted in L&S I).

### creber
Nothing to do.

### edictum
**Applied**
- edict: added evidence Liv. 8.34 and Caes. BC 2.19 (L&S A, citations only, since L&S prints no Latin for them). Added the example Cic. Flacc. 67 (*Flaccus sānxit ēdictō …*), with the wording of the export record and the sense table.
- announcement: the comment now says that using *ēdictum* for a notice from a council, a school, or a company is our extension, because L&S has only magistrates, emperors, and the playbill.

**For Jack**
- Sense 2 (the praetor's edict) still has no example: L&S prints no Latin for Cic. Verr. 2.1.105, Quinct. 19, or Flacc. 67, and I had no edition to take one from.

### flagitium
**Applied**
- rascal: added `flāgitium hominis` (alternative, classical, "a disgrace of a man, a scoundrel", register *vōx convīciī: Plaut.*). Evidence: Plaut. Asin. 473 (wording from the disgrace record) and Plaut. Cas. 2.1.8 *flāgitium illud hominis!* (L&S II.C). Added an example (Asin. 473) and the L&S link. Sense II.C now lists `rascal`.

**Declined**: none.

### hasta
Nothing to do.

### infelix
**Applied**
- poor-pitiable: added `Ō mē īnfēlīcem!` (alternative, classical, "poor me!", exclamation with the accusative). Evidence: Phaedr. 1.12.13 (as the understand record quotes it), Ter. Hec. 3.1.2 *heu mē īnfēlīcem!* (L&S s.v. *heu*), and Plaut. Cist. 4.2.17 (L&S s.v. *agō*). L&S s.v. *īnfēlīx* itself does not quote the exclamation. Added the Phaedrus example, the L&S links (*infelix*, *heu*), and a Phaedrus source line. Sense II.A now lists `poor-pitiable`.
- barren, weed, dominate: in Verg. E. 5.37 and G. 1.153–154, *īnfēlīx lolium* now reads "fruitless darnel", not "wretched darnel". L&S files the line under I, "unfruitful".
- unhappy: added the evidence Cic. Rosc. Am. 119 *homō miserrimus atque īnfēlīcissimus* and Liv. 5.12.1 *īnfēlīcior domī quam mīlitiae* (L&S II.A).

### luna
**Applied**
- moon: `lūna crēscēns / dēcrēscēns` cited only "Col."; it now has Col. 2.15 (*crēscēns*) and Col. 2.5 (*dēcrēscēns*), as L&S prints them.
- new-moon: `lūna nova` cited only "Plin."; it now has Plin. NH 18.322 (L&S).
- Sense table, first note: checked against de Vaan, who agrees (from *louksnā*, Praenestine *losna*, root of *lūx*). The note now says so.

**For Jack**
- sintra: it is filed under sense 1 only because *Mōns Lūnae* names the moon. Why the place was called that has not been checked.

### moles
**Applied**
- pier: the Caes. BC 1.25 evidence line read *mōlēs atque aggerem* without a source mark. It now reads *mōlem atque aggerem …*, as Lewis & Short prints it, and carries "(Lewis & Short)".

**For Jack**
- I recall that modern editions of Caesar read *mōlēs atque aggerem* there, but I have not checked. If an edition confirms *mōlēs*, quote the edition and drop the L&S mark.

### obscurus
**Applied**
- New entry `dark` ("without light", adjective, sermo). Before writing it I checked *dark, darkness, dim, gloomy*: the lexicon had only the noun darkness, dark-colour, and it's-getting-dark. Terms:
  - *obscūrus* (recommended). Evidence: Liv. 24.21 *jam obscūrā lūce*, Verg. A. 2.420 (L&S I.A), and Traupman 135, 300 ("dark adj obscūrus").
  - *tenebricōsus* (alternative, "pitch-dark, gloomy (of a place)"). Evidence: Varr. RR 3.9.19 *locus angustus et tenebricōsus* and Cic. Pis. 18 (L&S). Its comment quotes Cic. Ac. 2.73 *nōn obscūrōs sed tenebricōsōs*.
  - Examples: Liv. 24.21, and one composed sentence, *Cubiculum obscūrum est; lūmen accende.*
  - Related: darkness, light, its-getting-dark, dark-colour.
  - Sense I.A lists `dark`, and darkness's `related` now includes `dark`.
- low-born: added `obscūrō locō nātus` (alternative). Evidence: Cic. Verr. 2.5.181 *Pompejus humilī atque obscūrō locō nātus* and Sall. C. 23.1 *nātus haud obscūrō locō* (L&S II.B). The proposal had Sallust's words in the wrong order; this is L&S's order. Added the Verrines example and the L&S link. Sense II.B now lists `low-born`.

**For Jack**
- darkness: the adjective *obscūrus* is still an alternative term under the noun headword, with evidence only "Lewis & Short s.v. obscūrus" and Traupman. It does not break the answer rule, since it is not the first term, and the adjective now has its own entry. Should it be removed from darkness?

**Not acted on**: L&S's "Cic. Off. 3, 13, 5" for *obscūrus et astūtus homō* looks garbled. It was not used anywhere.

### potentia
**Applied**
- New entry `power-political` ("power", "political power, sway in the state", noun, res-publica). No record covered it: I checked *power, political, influence, government*. Terms:
  - *potentia, potentiae f.* (recommended). Evidence: Sall. C. 12.1 and Cic. Mur. 25 *erant in magnā potentiā, quī cōnsulēbantur* (L&S II.B). The comment sets it against *potestās*.
  - *potestās, potestātis f.* (alternative, "power, rule; the authority of an office"). Evidence: Nep. Pelop. 5.1 and Cic. Imp. Pomp. 69 *potestās praetōria* (L&S s.v. *potestās* II.A–B).
  - Example: Sall. C. 12.1. Related: influence, government, powerful, politics.
  - Sense II.B now lists `power-political`.
- role: added the evidence "Traupman 242: *Cujus potentiae est?*" (checked in Traupman's text) and put p. 242 on the Traupman source line.

**For Jack**
- role: Traupman also asks the same question with *Cujus est potestātis?* That is on p. 240, not p. 241 as the editor's note said. Should *potestās* stand beside the modern *potentia* in role? That is a matter of taste, so I left it.

### ratis
**Applied**
- raft: *ratis* had only Traupman as evidence; added Caes. BG 6.35 *trānseunt Rhēnum nāvibus ratibusque* (L&S). For *schedia*, the bare "Dig." line is merged into "M-O s.v. raft, citing the Digest without a passage".

**For Jack**
- *schedia* has no article in Lewis & Short, and Morgan–Owens gives only "(DIG.)". The one place L&S quotes the word, Vitr. 7.10 *schedias taedā comburere* (s.v. *taeda*), is not about rafts. The term needs a precise passage, or it should be dropped.

### superbus
Nothing to do.

### vastus
**Applied**
- huge: the two evidence lines for *vāstus* (Sall. Jug. 48.3 and Liv. 28.11.10) are L&S's "empty, waste" sense. They are replaced by Caes. BG 3.12 *summa erat vāstō atque apertō marī, difficultās nāvigandī* and Cic. Div. 1.49 *vāsta et immānis bēlua* (L&S, the sense "vast").
- huge: the example Liv. 1.4.6 (*vāstae … sōlitūdinēs*, most likely "desolate", and not cited by L&S) is replaced by the Caesar line. The Livy line still stands under area and then-at-that-time.
- The citation-style note needed nothing: the sense table already uses the records' style.

### Builder
- luna / brand: Mart. 13.30.1–2 (*Etruscae … Lūnae*) is the town Luna, not the moon, so the page for *lūna* should not show it as the moon.

### Group G

## Group G: sense-table follow-ups applied (2 December 2026)

Build `--out /tmp/site-G` passes (the first run failed on `data/senses/nefas.json`, another group's file; it passed a minute later). `consonantal_j.py --check` passes. `check_quantities.py` reports 0 unexplained. After the changes, `verify3.py` lists one example for cultus and one for flōs. Both are Lewis & Short's words with its bracketed gloss left out (see below).

### āter
**applied**
- New record `black-day` (noun, domain tempus):
  - recommended: *diēs āter, diēī ātrī m.*, with evidence Liv. 22.10 *sī ātrō diē faxit īnsciēns* and Varr. LL 6.29, Liv. 6.1, Gell. 5.17, Ov. Ars 1.418 (all L&S s.v. *āter*).
  - The comment gives the calendar sense and the poetic feminine *ātra diēs* (Verg. A. 6.429).
  - Example: the Livy line.
  - Sense 3 (II.A) → `black-day`.
- black: the *āter* evidence now leads with Cic. Tusc. 5.114 *alba et ātra discernere nōn poterat* (L&S). The two Traupman lines, which repeated each other, are now one ("Traupman 251–252: dull black"). L&S *ater* link added.

**declined**
- The derivation of *ātrāmentum* and *ātrātus* from *āter*: no change needed. L&S gives *āter* as the origin in both articles.

**for Jack**
- Liv. 22.10: L&S cites only the chapter. I could not read a text of Livy here, so the section number (probably 22.10.6) is unchecked and the citation stays "Liv. 22.10".

### candidus
**applied**
- white:
  - *candidus* evidence: added Hor. C. 1.9.1 *altā nive candidum Sōracte* and Verg. E. 7.38 *candidior cygnīs* (L&S).
  - New example *aut violās aut candida līlia carpit* (Ov. M. 5.391–392, copied from pick).
  - L&S *candidus* link added.
- direct-frank: the *candidus* evidence now includes Plin. Ep. 2.9.4 *nihil vērius, nihil simplicius, nihil candidius nōvī* (L&S). The comment now says that of character the word is poetic and post-Augustan prose (L&S).
- egg-white:
  - new alternative *candidum ōvī*, evidence Plin. NH 29.40 (L&S); L&S *candidus* link added.
  - Fixed along the way: the *albumen* link pointed to logeion.org and now points to logeion.uchicago.edu.
  - No concept link: in the sense table this use is under "other", which takes no `concepts`.

### cultus
**applied**
- involve: "Cic. N. D. 1.117" (three places) changed to "Cic. N.D. 1.117", as in religion and most records.

**declined**
- The homograph note (the participle of *colō* is not a term): nothing to do.
- verify3, sense 5: *quōs nūlla ērudītiō, nūllus litterārum cultus imbuerat* is L&S's text without its bracketed gloss *(barbaros reges)*. That is correct by the rule, so no change.

### error
**applied**
- mistake: the *error* evidence now leads with Cic. Leg. 2.43 *opīniōnibus vulgī rapimur in errōrem* (L&S) and Cic. Phil. 12.5 *nūllīus nisi īnsipientis persevērāre in errōre* (as in anyone-whoever).
- one-people: Catull. 22.20–21 now reads "his own delusion", not "his own fault". **for Jack**: `loci-catullus.md` in the latinitas repo still glosses it "his own fault". I did not change it: that file is outside what I may edit.

### flōs
**applied**
- New record `prime-of-life` (noun, domain tempus):
  - recommended: *flōs aetātis, flōris aetātis m.*, with evidence Cic. Phil. 2.3 *nōn virtūtis spē, sed aetātis flōre collēctam* and Lucr. 3.770, 5.847 (L&S s.v. *flōs*).
  - The comment covers *in flōre* and L&S's warning about the "virginity" sense.
  - Examples: Liv. 42.15.2 and Plin. Ep. 5.9.5.
  - Sense 4 (II.A) → `prime-of-life`.
- flower: evidence added, Cic. Sen. 54 *flōrum omnium varietās* (L&S) and Caes. BG 7.73 *ex similitūdine flōris* (copied from likeness). L&S *flos* link added.
- verify3, sense 5: Cic. de Or. 3.96 is L&S's text without its bracketed *(oratio)*. That is correct, so no change.

**for Jack**
- cream, *flōs lactis*: L&S I.B.2.a lists the word "of cream" at Vitr. 8.3. I could not read the Vitruvius passage here, so the term stays modern with Traupman and M-O. If the passage bears the sense out, the period could become classical with Vitr. 8.3 as evidence.

### hiems
**applied**
- winter: evidence added, Caes. BC 3.9.8 *jamque hiems appropinquābat* and Cic. Div. 1.94 *hieme et aestāte* (L&S).
- rainy-season: Hor. C. 1.4.1, which shows only winter, is replaced by Verg. A. 5.11 *imber noctem hiememque ferēns* and Cic. Planc. 40 *maritimōs cursūs praeclūdēbat hiemis magnitūdō* (L&S). The sources line for Horace is removed.

### innocēns
**applied**
- innocent, *absolūtiō*: of the two lines for one passage, only "Cic. Clu. 74: *sententiīs decem et sex absolūtiō cōnficī poterat* (Lewis & Short)" is kept. L&S's "Clu. 27" is the chapter.

### maestus
**applied**
- gloomy:
  - gloss "sad, downcast, gloomy";
  - evidence Cic. de Or. 2.195 *maestus ac sordidātus senex* and Plaut. Bacch. 4.4.18 *quid vōs maestōs tam trīstēsque esse cōnspicor?* (L&S);
  - the logeion.org link now points to logeion.uchicago.edu.
- sad: the same two L&S citations added to the *maestus* evidence.

### monumentum
**applied**
- monument: evidence added, Cic. Phil. 14.41 *placet mihi, legiōnis Mārtiae mīlitibus monumentum fierī quam amplissimum* (L&S). The logeion.org link now points to logeion.uchicago.edu.
- grave: Cic. Mil. 17 (which L&S gives under I.A) is replaced by Nep. Att. 22.4 *sepultus est in monumentō avunculī suī* (L&S I.B.1).

### ōra
**applied**
- edge:
  - *ōra* now has the gloss "edge, rim, border" and evidence Cic. N.D. 2.101 *extrēma ōra et dēterminātiō mundī* and Lucr. 4.12 *ōrās pōcula circum* (L&S);
  - L&S *ora* link added;
  - the line "The grouped card gave no source for this word." is removed, since both terms now have dictionary links.
- coast: evidence added, Cic. Fam. 12.5.1 *Graeciae (ōra)* (L&S, which prints only *Graeciae* under the headword). L&S *ora* link added.

**declined**
- The haggle/harbour and ready-steady-go/sweet-and-yucky citations: the note itself finds them correct. No change.
- *Hŏra (Ŏra)*, the deified Hersilia: a proper name, not for the lexicon.

### praeclārus
**applied**
- great-excellent: new alternative *praeclārē*, "very good! splendid! (in assent)", evidence Cic. Phil. 13.8 *pācem vult M. Lepidus: praeclārē, sī …* (L&S s.v. *praeclārus*, A.2). The comment notes that Cicero's assent carries a condition. L&S *praeclarus* link added.

### rōbur
**applied**
- strength:
  - new alternative *rōbur, rōboris n.*, "strength, toughness, vigour (of a grown body or a firm mind)", evidence Cic. Rosc. Am. 149 and Cic. Off. 1.14 (L&S);
  - example Cic. Cael. 73 *paululum jam rōboris accessit aetātī* (L&S);
  - L&S *robur* link added;
  - sense 2 (II.B.1–2) → `strength`.
- carve: the example's citation corrected from Cic. Ac. 2.100 to 2.101 (L&S: 2, 31, 101).
- army: beside Traupman's *rōbora peditum*, added the classical example Caes. BC 3.87 *quod fuit rōboris, duōbus proeliīs interiit* (L&S s.v. *rōbur*) and the L&S *robur* link. I did not add it to infantry, because the passage is not about foot soldiers.

**for Jack**
- The strength record itself is odd: domain culina, and the *vīrēs* gloss speaks of food energy. Its only source link goes to alatius.com. I did not change it.

### taurus
**applied**
- bull:
  - evidence added, "Cic. Div. 2.36; Caes. BG 6.28; Verg. G. 3.212 (Lewis & Short)" (references only: L&S quotes no text);
  - one example, Verg. E. 7.39 *cum prīmum pāstī repetent praesēpia taurī* (copied from manger);
  - the logeion.org link now points to logeion.uchicago.edu.
- Sense table note: "the uncastrated bull" went beyond L&S ("a bull, bullock, ox, steer"). It now quotes L&S and says that the ordinary word for an ox is *bōs*.

### vātēs
No notes; verify3 clean.

### builder
- ōra: Cic. Off. 1.102 (angry), Cic. Cat. 4.1 (attention), Verg. A. 5.575–576 (recognize), and Ov. Met. 11.726 (tear) have *ōra*, the plural of *ōs* "face". The page for *ōra* should not list them.
- taurus: Cic. Att. 5.21.14 (june; the Taurus range) and Gell. 17.8.17 (begin, meanwhile; the philosopher Taurus) are proper names. The page for *taurus* should not pick them up.


# The ninth pass: 101 more nouns, adjectives, and adverbs

The next 101 words by frequency (*cēna*, *pōns*, *dēns*, *medicus*, *vīlla*, *lacus*, *leō*, *albus*, *pauper*, *aeger*, *celer*, *tardus*, …). The adjective *habitus, habita, habitum* has a table drafted but no page: the lexicon has it only inside the phrase *bene (male) habitus*. In all: 120 changes applied, 32 proposals or notes declined, 29 points left for Jack, and 13 notes for the builder.

## For Jack

- **affectus**: none. verify3: 0.
- **conscius**: The comment of *sibi cōnscius esse* (aware) gives "I'm not aware of having done anything wrong" as *nūllīus culpae mihi cōnscius sum*. That is our first-person version of Cicero's *sibi nūllīus culpae (cōnscius)*, and it is said to be "after" him. Keep it, or cut it to the bare citation?
- **gravitas**: none. verify3: 0.
- **monstrum**: No text of Cicero's letters can be read here, so *mera mōnstra narrābat* (in the new record and the table) rests on Lewis &amp; Short alone. Check it against an edition when convenient.
- **ornamentum**: none. verify3: 0.
- **pestis**: The citation of Cicero's *De natura deorum* is split across the records: about 190 citations are "Cic. N.D." and about 143 are "Cic. ND", in roughly 100 records, disease among them. Making them one is a sweep across the whole lexicon, not a fix for one word. Which form should it be?
- **singularis**: one-of-a-kind is led by *suī generis*, which is modern (Traupman 257) and whose own comment says no classical instance was found. *singulāris* is Cicero's ordinary word for it. The record's `pos` is `phrase`, so I left the order alone. Should *singulāris* lead?
- **vilis**: load: the example Verg. G. 1.273–274 renders *vīlibus … pōmīs* as "cheap fruit". Lewis &amp; Short files the passage under II.B, "abundant, common". "Cheap" is a defensible reading, so I did not change it. Keep "cheap fruit", or follow Lewis &amp; Short with "common fruit"?
- **vilis**: discount: whether *vīlius vēnīre*, the form actually attested, should replace *vīlius vēndere* as the term.
- **habitus**: different (and habitus sense 2, which copies it): Sen. Ep. 123.14 reads *nōn vidēs quam dīversus sit dēscendentium habitus et ēscendentium?*. L&S, at "123 fin.", has *dīversus est ascendentium habitus et dēscendentium*. I could not reach a text of Seneca here. Check it against Reynolds's OCT. I did not cite Seneca in position-posture for the same reason.
- **habitus-habita (adjective; its table stays in pending-12)**: The record's own evidence is Masurius Sabinus, a jurist of the 1st century AD, quoted by Gellius, while L&S still calls the word ante-classical. I chose *vōx prīsca*, a label the house already uses, over the drafter's suggested *vōx sermōnis cotīdiānī*. Say if you prefer the other.
- **philosophia**: The same Varro sentence is an example in three records (amount, effort, and your). Whether all three should keep it is your call.
- **albus**: Phil. 2.41: L&S cites "Phil. 2, 16" (the chapter). I gave the section as 41, the standard number, in the new record and in the table. It was not checked against an edition: I could not reach a text here.
- **albus**: *album, albī n.*: should the noun get a sense table of its own? If so, senses III.A and III.B (with egg-white, beat-eggs, and album) would move there from albus.
- **celer**: Sense "hasty, rash" has no example. L&S gives only bare nouns (Liv. 9.32.3 *cōnsilia*, Caes. BG 7.47.3 *victōria*, Hor. C. 1.16.24 *iambī*). A full sentence would have to come from an edition.
- **cruor**: Senses table, sense 2: L&S cites the example (*hinc cruor, hinc caedēs*) as "Tib. 2, 3 (38), 60", and the table gives it as Tib. 2.3.60. Editions number this elegy differently, and modern texts may well have it as line 38. It needs a modern text.
- **hērēs**: House style for speech inside quotations: the Ovid examples from Met. 3.588–591 use ‘ ’ under except, but «» with a colon before the speech under skill. Which style should they share?
- **medicus**: medicinal-herbs: *herbae medicae* (recommended, classical) has no evidence, and I found the phrase nowhere in L&S. L&S calls the adjective *medicus* poetic and post-Augustan. The attested options:
- **medicus**: *medica, medicōrum n.* (Plin. NH 19.89);
- **medicus**: *salūtārēs herbae* (Tib. 2.3.13 *cūrās salūtāribus herbīs*, L&S s.v. *sānō*);
- **medicus**: *Paeoniae herbae* (Verg. A. 7.769, poetic).
- **medicus**: surgeon: should *medicus vulnerārius* stay classical, given that it is L&S's phrase and not an author's? *vulnerārius* or *medicus vulnerum* could take its place.
- **placidus**: calm-person: the evidence cites Ter. Ad. 5.4.10, L&S's act-scene-line form. The modern line is probably 864 (*clēmēns, placidus*), but I could not check it in a text here.
- **reditus**: Cic. Att. 2.2.3: L&S prints *reditus in grātiam cum inimīcīs* as a phrase. It was not checked against the text of the letter. It is now evidence in make-up-reconcile, marked as L&S's.
- **fundus**: bottom-part has the noun headword "bottom" but is answered by the adjective *īmus*. By the rule that the answer answers the headword, *fundus* might lead. I left *īmus* first as the brief requires. The record's domain is also `ludi` (play).
- **lacus**: opposite: Ter. Ad. 583 *apud ipsum lacum* is translated "by the pool". The editor suggests "by the basin" or "by the fountain basin", after L&S III (the town's public basins). L&S does not cite this line. It is a matter of taste, so I left it unchanged.
- **pons**: The pons sense table quotes Caes. BG 1.13 as L&S prints it s.v. *pōns*: *in Arare*. L&S s.v. *Arar*, and modern editions, have *in Ararī*. The records that cite the passage (have-something-done, organise) already write *Ararī*. The sense table's construction line also shows "(in Arare)". Should the table keep L&S's printed form?
- **subsidium**: The Livy passage under fund is quoted from L&S and has not been checked against an edition.
- **valetudo**: *mental* is an adjective record, and this term is a noun phrase answering its `also` "mental health". If he would rather have a separate "mental health" entry, the term can move there.

## For the builder

- **veritas**: vēritās: the examples under apply-rule, humour, jury, decrease, former-of-two, and severe-strict are *sevēritās*. The page for *vēritās* should not pick them up.
- **villa**: vīlla: the page for *vīlla* should not pick up the dry-yourself example Verg. A. 1.701–702 (*tōnsīsque … villīs*), which is *villus*.
- **celer**: The homographs *Celer* (the cognomen, and the cross-reference to *Celerēs*) have no term and no table. No action is needed.
- **fīdus**: L&S's second article *fīdus* (= *foedus*) is a cross-reference only. No action is needed.
- **juventūs**: ancient and other (Ov. Ars 3.121 *prīsca juvent aliōs*) are forms of *juvō*. The page for *juventūs* should not pick them up.
- **nepōs**: The homograph *Nepōs* (the cognomen) has no term and no table. It occurs as a name in the examples of visitor and news, and those pages should not treat it as *nepōs*.
- **vīscus**: The homograph *viscus, -ī* is a cross-reference to *viscum*. The lexicon has that word as *viscum, viscī n.*, so no table was made for it, and no action is needed.
- **vīscus**: juventūs: the examples of ancient and other (Ov. Ars 3.121 *prīsca juvent aliōs*) belong to *juvō*. The *juventūs* page should not pick them up.
- **vīscus**: nepōs: the name *Nepōs* in the examples of visitor (Mart. 10.48.5) and news (Cic. Att. 16.14.4) should not count as the noun *nepōs*.
- **valetudo**: None of the notes for these words was a page-pickup note.
- **vānus**: None of the notes for these words were page-pickup notes.
- **vena**: leo: a search for "leon" picks up *Leōnida* (Plaut. Asin. 265, out-of-breath). The page for *leō* should not list it.
- **vena**: pontus: the page for *pontus* should not pick up the proper name *Pontus* (drive-to, Tac. Hist. 2.83; hibernate, Plin. NH 8.132 *Ponticī*; mountain-range, *ad Pontum*), or the forms of *pōns* and *sponte*. A sense table for the proper name *Pontus* would collide with the file name *pontus*, so it would need another name.

## What each group did

### Group A

## Group A: records applied (2 December 2026)

Build: `python3 scripts/build.py --out /tmp/site-A` passes (17,952 files). `consonantal_j.py --check` passes, and `check_quantities.py` reports 0 unexplained. Nothing was committed. `verify3.py` flagged one example (ōmen, below). The passages from Plautus, Terence, Cicero, Pliny, and Vergil that are named as "read in a text" were read in the Perseus canonical-latinLit texts.

### aeger
- **applied**
  - ill: the term *aeger* gains Cic. Cat. 1.31 *hominēs aegrī morbō gravī* (L&S) as evidence.
  - patient-sick-person: "Cic. N.D. 2.4" becomes "Cic. N.D. 2.12".
  - derive-get: the line is Amph. 641 in Leo's text, read in Perseus, with the same words. The evidence and the example now read "Plaut. Amph. 641", without the L&S mark, and a source line "Plautus, *Amphitruo* 641." was added. The record was **reviewed**, so it is back to draft (2026-12-02).
  - aeger table: the *aegrum* example's source now reads "Plaut. Amph. 641", matching the record.
- **declined**
  - The note that the recover example (N.D. 2.12) is "fuller than L&S" is wrong. L&S s.v. *convalēscō* prints the whole sentence, so the mark stands.
  - Div. 1.25 *graviter aegrum fuisse* was not added: L&S's "Div. 1, 25" gives only the chapter, not the section.
- **for Jack**: re-read derive-get.

### conscientia
- **applied**
  - guilty-feeling: the Phil. 5.15 mark becomes "(Lewis & Short s.v. *maleficium*)". Added Cic. Par. 18 *tē cōnscientiae stimulant maleficiōrum tuōrum* (L&S).
  - conscience: the bare evidence line "Lewis & Short s.v. *cōnscientia*" is replaced by Cic. Mil. 61 *magna vīs est cōnscientiae* and Cic. Att. 12.28.2 *mea mihi cōnscientia plūris est quam omnium sermō* (both L&S). Att. 12.28.2 was also added as the record's first ancient example.
- **declined**: none · **for Jack**: none

### dens
- **applied**
  - tooth: new alternative term *dentēs canīnī* ("the canine teeth, eye-teeth"), evidence Varr. RR 2.7.3, Cels. 8.1, and Plin. NH 11.160 (L&S). Added "canines" and "eye-teeth" to `also`, and an L&S link for *caninus*.
  - tooth: new alternative term *dentēs genuīnī* ("the back teeth, molars"), evidence Cic. N.D. 2.134 (L&S s.v. *genuīnus*), with an L&S link.
  - tooth: *dēns* gains XII Tab. 10.9 *cui aurō dentēs jūnctī escunt* and Cic. N.D. 2.134 (both L&S) beside Traupman.
  - tooth: *dentēs māxillārēs* gains Cels. 6.9 and Plin. NH 11.166 (L&S s.v. *māxillāris*) and Cels. 8.1 (L&S). Its comment now says that the adjective is post-Augustan and that Cicero's word is *genuīnī*.
- **declined**
  - The *prīmōrēs* "Plin. 7.70 vs § 68" note needs no change. I read Mayhoff in Perseus: § 68 has *editīs prīmōrēs septimō mēnse gignī dentēs*, and § 70 has *prīmōrēs tenent* (the front teeth govern speech). Both are real uses.
  - The phrase *dentēs molārēs* (Traupman 347) stays as Traupman's example. The new *genuīnī* term answers the note.
- **for Jack**: none

### ensis
- **applied**: none
- **declined**: no change needed. The bad L&S citation (Ov. Tr. 1.1.484) is used nowhere in the lexicon. The sword record cites only Verg. A. 2.393 and Liv. 7.10.9, and the table rightly has no example.
- **for Jack**: none

### gemma
- **applied**
  - gem: added Cic. Verr. 2.4.62 *pōcula ex aurō gemmīs distīncta clārissimīs* and Hor. Ep. 2.2.180 *gemmās sunt quī nōn habeant* (both L&S) beside Traupman.
- **declined**: none
- **for Jack**: Verg. E. 7.48 in bud and vine-shoot reads *jam lentō turgent in palmite gemmae*. That is the reading of the Perseus text (Greenough), which I checked and which is the edition the records cite for Vergil. L&S prints *laetō* three times, and the drafter thinks modern texts read *laetō*. Do you want to keep Greenough's *lentō*, or change to *laetō* and translate "now the buds are swelling on the glad vine shoot"? This needs an edition choice.

### incredibilis
- **applied**: none
- **declined**: making the English of Quint. 1.1.32 the same in incredible and how-much. Both translations are right, and each brings out its own headword.
- **for Jack**: none

### licentia
- **applied**
  - spoil-child: added the example *vērum nimia illaec licentia profectō ēvādet in aliquod magnum malum*, "but that excess of freedom will surely end in some great trouble" (Ter. Ad. 508–509, read in Perseus; L&S omits *profectō*). Added a source line for *Adelphoe* 508–509.
- **declined**: *nimia licentia* as a **term** of spoil-child. It names the son's lawlessness, not the father's act of spoiling. It is also a noun under a verb headword, and *indulgentia* already covers the parent's side. So it went in as an example, and the table is unchanged.
- **for Jack**: none

### modicus
- **applied**: none
- **declined**
  - The medium note itself says no change is needed.
  - affect: the fuller Att. 2.19.1 line is exactly what L&S prints s.v. *tangō* (the record's own word), so the mark is right.
- **for Jack**: none

### omen
- **applied**
  - omen: added the example Cic. Div. 1.103 *Accipiō, inquit, mea fīlia, ōmen.* (L&S), for "take as an omen".
- **declined**
  - The Vulgate's *quod accēpērunt prō ōmine* was not added: it is late, and Cicero's line is enough.
  - `verify3` flagged the table's Fam. 3.12.2 example. L&S prints *quam (rem) tū ipse…*, and the table rightly leaves out L&S's bracketed *(rem)*, so there is no change.
- **for Jack**: none

### penitus
- **applied**
  - deeply: added Cic. Clu. 4 *opīniō tam penitus īnsita* and Cic. Rosc. Com. 20 *caput et supercilia penitus abrāsa* (both L&S) for the figurative sense and for "thoroughly".
- **declined**: a record for the homograph *pēnītus* ("having a tail"). It is found only in Festus and Arnobius and is no everyday word.
- **for Jack**: none

### popularis
- **applied**
  - New record **compatriot** (`data/concepts/compatriot.json`, domain res-publica, draft). The term is *populāris, populāris m./f.*, recommended and classical. Evidence: Cic. Att. 10.1.2 and Ac. 2.118 (L&S), and Plaut. Poen. 1039 *Ō mī populāris, salvē.* (read in Perseus). Examples: Plaut. Poen. 1038–1039 (the dialogue, with *Et tū edepol, quisquis es*) and Cic. Att. 10.1.2. Related: citizen, companion.
  - The table's sense II.A.2 now links to compatriot.
  - democracy: the term *populāris, populāre* gains Cic. Rep. 2.41 (L&S) beside Traupman 302.
- **declined**: none
- **for Jack**: check the new record. Its gender is written "m./f." as *cīvis* is.

### simulacrum
- **applied**
  - statue: new alternative term *simulācrum, simulācrī n.* ("a statue, an image, especially of a god"). Evidence: Cic. Div. Caec. 3 *deōrum simulācra sānctissima*, and Caes. BG 6.16 and Liv. 9.44 (all L&S). Example: Cic. Verr. 2.4.72 *simulācrum Diānae singulārī opere artificiōque perfectum* (L&S s.v. *artificium*). Added an L&S link. The table's sense I.A now links to statue.
  - technique (a slip found along the way): the Diana example and its evidence were cited "Cic. Verr. 2.4.33". L&S has "2, 4, 33, § 72", and its bibl reference agrees, so both now read "Verr. 2.4.72".
- **declined**: none · **for Jack**: none

### totiens
- **applied**
  - so-often: the Liv. 2.13.2 evidence and example are now whole, ending *…totiēns, quot conjūrātī superessent*. The new English is "the prospect of having to fight as many times as there were conspirators left had shaken him". The gloss adds "with quot, as many times as".
- **declined**: none · **for Jack**: none

### veritas
- **applied**
  - truth: "Cic. Clu. 63 (Lewis & Short)" becomes "Cic. Clu. 176 (Lewis & Short s.v. *maneō*)".
- **declined**: filing the sense "integrity" under integrity. The note itself proposes no addition.
- **for Jack**: the records cite Cicero's *De amicitia* both as "Amic." and as "Lael." (about 130 times each; truth has "Cic. Amic. 89"). Which abbreviation should be standard? A global pass would then follow.

### builder
- vēritās: the examples under apply-rule, humour, jury, decrease, former-of-two, and severe-strict are *sevēritās*. The page for *vēritās* should not pick them up.

### Group B

## Group B: proposals and editor's notes acted on (2 December 2026)

Build: `python3 scripts/build.py --out /tmp/site-B` passes. `consonantal_j.py --check`: all clear. `check_quantities.py`: 0 unexplained. Every record changed below was already a draft, so no `review` field was touched. Two new records: `in-on-it`, `tell-tall-tales`.

### affectus
**applied**
- mood: Cic. Tusc. 5.47 *quālis cujusque animī adfectus esset* (Lewis &amp; Short s.v. *affectus*) is now the first evidence line of *affectus animī*, before the Ovid line. It keeps Lewis &amp; Short's *adfectus*, since quotations keep the printed spelling.

**declined**
- Homograph *affectus, a, um*: the note only explains why no table was written. No action needed.

**for Jack**: none. verify3: 0.

### avidus
**applied**
- eager (proposal): added `avidus, avida, avidum` (alternative, classical), glossed "eager for, keen on, longing for". The grammar says it takes the genitive. Evidence: Cic. Imp. Pomp. 7 *avidī laudis* and Liv. 1.8.6 *turba avida novārum rērum* (both Lewis &amp; Short I.a). The comment sets it beside the milder *cupidus* and *studiōsus*. The example is Cic. Imp. Pomp. 7 *Rōmānī semper appetentēs glōriae praeter cēterās gentēs atque avidī laudis*. Also added the Lewis &amp; Short link for *avidus*.
- senses/avidus.json: sense 1 (I) now lists `eager`.
- greedy: added the evidence line Ter. Heaut. 3.2.15 *habet patrem quendam avidum, miserum atque āridum* (Lewis &amp; Short II.A) for the money sense.

**declined / for Jack**: none. verify3: 0.

### conscius
**applied**
- in-on-it (proposal, new record): "in on it" (sharing a secret or a plan), adjective, domain `verba`. The terms are:
  - `cōnscius, cōnscia, cōnscium` (recommended). Evidence: Sall. C. 22.2 and Cic. Att. 2.24.3 *hīs dē rēbus cōnscium esse Pīsōnem* (Lewis &amp; Short I).
  - the noun `cōnscius, cōnsciī m.` (alternative), for an accomplice or confidant. Evidence: Curt. 8.6.24 and Nep. Dion 9.1 (Lewis &amp; Short).

  The examples are Plaut. Cist. 2.3.46 *fac mē cōnsciam*, Sall. C. 22.2, and Cic. Att. 2.24.3. "Accomplice" and "confidant" are in `also`, since no record had them.
- aware (proposal): added `sibi cōnscius esse` (alternative, classical), glossed "be aware of (something in oneself)". Evidence: Cic. Off. 3.73 and Cic. Tusc. 2.10 (Lewis &amp; Short II.A). The example is Tusc. 2.10 with the table's English. The *conscius* link is added to the record's first Lewis &amp; Short line.
- guilty-feeling: the comment now says that *cōnscius* without *sibi*, meaning "guilty", is a use Lewis &amp; Short calls "rare, and mostly poet." (II.B).
- senses/conscius.json: senses 1 and 2 list `in-on-it`; sense 3 now also lists `aware`.

**declined**: none.

**for Jack**
- The comment of *sibi cōnscius esse* (aware) gives "I'm not aware of having done anything wrong" as *nūllīus culpae mihi cōnscius sum*. That is our first-person version of Cicero's *sibi nūllīus culpae (cōnscius)*, and it is said to be "after" him. Keep it, or cut it to the bare citation?

verify3: 0.

### densus
**applied**
- density: added Caes. BG 4.38.3 *dēnsissimae silvae* (Lewis &amp; Short) as the first evidence line of *dēnsus*, before Traupman 302.

**declined**
- The note on Lewis &amp; Short's "poëta ap. Cic. Att. 12, 15" only records that the table cites the passage as Cicero's own prose. No action needed.
- verify3 lists sense 2 (Caes. BG 7.46.3). The only difference is Lewis &amp; Short's bracketed "(sc. trinis)", which the table rules leave out. Kept as it is.

**for Jack**: none.

### ferox
**applied**
- aggressive: in the comment, "(Plautus)" is now "(Cicero, Sallust, Horace, Livy)". These are the authors Lewis &amp; Short's good-sense division I rests on.
- violent: added the evidence line Cic. Vat. 4 *nimium es vehemēns ferōxque nātūrā* (Lewis &amp; Short) before Traupman 314.

**declined / for Jack**: none. verify3: 0.

### gravitas
**applied**
- climate (proposal): added `gravitās caelī` (alternative, classical), glossed "an unhealthy, oppressive climate". Evidence: Cic. Att. 11.22.2 *corpore vix sustineō gravitātem hujus caelī* and Liv. 23.34.11 (Lewis &amp; Short I.B.2). The Cicero line is also added as an example, and the *gravitas* link to the sources. *caelum*'s comment had named the phrase in passing; it now points to the new term.
- senses/gravitas.json: sense 2 (I.B.2) now lists `climate`.
- dignity: added the evidence lines Cic. Sen. 10 *erat in illō virō cōmitāte condīta gravitās* and Cic. Mur. 6 *illam vērō gravitātis sevēritātisque persōnam nōn appetīvī* (both Lewis &amp; Short) before Traupman.

**declined**
- The note on Sen. Ep. 104.6 in air, as-soon-as, and feel-well-or-ill confirms that those records are right. No action.

**for Jack**: none. verify3: 0.

### inopia
**applied**
- lack: added the evidence line Caes. BG 5.2 *summa rērum omnium inopia* (Lewis &amp; Short) after the Livy line. Removed "helplessness" from `also`, because none of lack's terms means that.
- poverty: helplessness is now answered here. *inopia*'s gloss is now "lack of means, need; helplessness, having no one to stand up for one". Added the evidence line Cic. Quinct. 5 *praesidiō esse contrā vim et grātiam sōlitūdinī atque inopiae* (Lewis &amp; Short II.B.1). "helplessness" was already in poverty's `also`.
- senses/inopia.json: sense 3 (II.B.1) now lists `poverty`.

**declined / for Jack**: none. verify3: 0.

### luxuria
**applied**
- luxury: the comment on *luxuria* now says that Cicero uses the fifth-declension form *luxuriēs, luxuriēī* f. beside it in the same sense (Rosc. Am. 75; Agr. 1.20, Lewis &amp; Short). I put it in the comment and not in the term's dictionary form, so that the word's links and family are not disturbed.

**declined / for Jack**: none. verify3: 0.

### monstrum
**applied**
- tell-tall-tales (proposal, new record): "tell tall tales", phrase, domain `sermo`. The recommended term is `mōnstra narrāre`. Evidence and example: Cic. Att. 4.7.1 *mera mōnstra narrābat* (Lewis &amp; Short II.B). The comment mentions *mōnstra dīcere* (Tusc. 4.54). Related: lay-it-on-thick, lie-tell, tell-a-story, monster.
- senses/monstrum.json: sense 5 (II.B, plural) now lists `tell-tall-tales`.
- monster: the gloss is now "a monster, a monstrous thing; (originally) an omen of evil, a portent". The headword's sense now comes first, so the gloss says what the word means here.

**declined**
- The note that Att. 4.7.1 was not checked against an edition: the example carries the Lewis &amp; Short mark, which says exactly that. No action.

**for Jack**
- No text of Cicero's letters can be read here, so *mera mōnstra narrābat* (in the new record and the table) rests on Lewis &amp; Short alone. Check it against an edition when convenient.

verify3: 0.

### ornamentum
**applied**
- glory (proposal): added `ōrnāmentum, ōrnāmentī n.` (alternative, classical), glossed "a credit, the pride (of someone or something)". Evidence: Cic. Mil. 37 and Cic. de Or. 1.199 *decus atque ōrnāmentum senectūtis* (Lewis &amp; Short II.B). The comment gives *ōrnāmentō esse* with Caes. BG 7.15. The example is Cic. Mil. 37 *Q. Hortēnsius, lūmen atque ōrnāmentum reī pūblicae*. Also added the *ornamentum* link.
- senses/ornamentum.json: sense 4 now lists `glory`.
- ornament: added Cic. Cat. 2.24 *cēterae cōpiae, ōrnāmenta, praesidia* (Lewis &amp; Short I) as the first evidence line, for the equipment sense.

**declined**
- Lewis &amp; Short's "de Or. 2, 28, 22": no record or table uses it. No action.

**for Jack**: none. verify3: 0.

### pestis
**applied**
- disease: *pestis*'s gloss is now "a plague, a deadly epidemic". It has a new comment: classical in this sense but rare beside *pestilentia* (Lewis &amp; Short), and more often ruin or a curse.

**declined**: none.

**for Jack**
- The citation of Cicero's *De natura deorum* is split across the records: about 190 citations are "Cic. N.D." and about 143 are "Cic. ND", in roughly 100 records, disease among them. Making them one is a sweep across the whole lexicon, not a fix for one word. Which form should it be?

verify3: 0.

### possessio
Nothing to act on. verify3: 0.

### singularis
**applied**
- one-of-a-kind (proposal): added `singulāris, singulāre` (alternative, classical), glossed "unique, matchless, remarkable". Evidence: Cic. Brut. 293 *Catō, summus et singulāris vir* and Cic. Ac. 2.132 (Lewis &amp; Short II). The example is Brut. 293, and the *singularis* link is added to the sources.
- senses/singularis.json: sense 4 (II) now lists `one-of-a-kind`. Its example (verify3) is now as Lewis &amp; Short prints it: *Trēvirī* (Lewis &amp; Short's quantities, *Trēvĭri*) in place of *Trēverī*, and "the Treviri" in the English.

**declined**: none.

**for Jack**
- one-of-a-kind is led by *suī generis*, which is modern (Traupman 257) and whose own comment says no classical instance was found. *singulāris* is Cicero's ordinary word for it. The record's `pos` is `phrase`, so I left the order alone. Should *singulāris* lead?

### triumphus
Nothing to act on. verify3: 0.

### vilis
**applied**
- worthless (proposal): added `vīlis, vīle` (alternative, classical), glossed "of little worth, paltry; held cheap". Evidence: Cic. Rosc. Am. 71 *nihil tam vīle neque tam vulgāre* and Liv. 40.9 *nec adeō vīlis tibi vīta esset nostra* (Lewis &amp; Short II.A). The example is Hor. S. 2.5.8 *et genus et virtūs nisi cum rē vīlior algā est* (Lewis &amp; Short), and the *vilis* link is added.
- senses/vilis.json: sense 2 (II.A) now lists `worthless`.
- cheap: added the evidence lines Cic. Verr. 2.3.195 *frūmentum quoniam vīlius erat* and Cic. Fin. 2.91 *rēs vīlissimae* (both Lewis &amp; Short) before Traupman.
- discount: the comment on *vīlius vēndere* now says the phrase is not quoted as it stands. Martial has *vīlī vēndere* and Plautus *vēnīre … vīlius*.

**declined**: none.

**for Jack**
- load: the example Verg. G. 1.273–274 renders *vīlibus … pōmīs* as "cheap fruit". Lewis &amp; Short files the passage under II.B, "abundant, common". "Cheap" is a defensible reading, so I did not change it. Keep "cheap fruit", or follow Lewis &amp; Short with "common fruit"?
- discount: whether *vīlius vēnīre*, the form actually attested, should replace *vīlius vēndere* as the term.

verify3: 0.

### builder
- none.

### Group C

## Group C: sense-table follow-ups applied (2 December 2026)

`build.py --out /tmp/site-C` passes. `consonantal_j.py --check` passes. `check_quantities.py`: 0 unexplained.

`verify3.py` lists six examples. Five are word for word:
- habitus sense 1 (Cic. Cael. 59): only Lewis & Short's bracketed "(Q. Metellus)" is left out, as the table rules say.
- ornatus senses 1–4: the passages are s.v. *orno*, which the tool does not search. In sense 1 I put back Lewis & Short's comma (*parātissimae, atque*).

The sixth is sollicitus sense 5, changed on purpose (see sollicitus below).

### ala
**applied**
- wing-bird: the gloss of *āla* is now "a wing (of a bird)". The army sense came out.
- armpit: two lines added to the evidence of *āla*: Hor. Ep. 1.13.12 *aliquid sub ālā portāre* (L&S), and Liv. 9.41; 30.34 (L&S). Traupman 57 stays.

**declined**: none. **for Jack**: none.

### carcer
**applied**
- back-to-square-one: the term is now *ad carcerēs ā calce revocārī*, with the evidence quoted in that order. I read Cic. Sen. 83 in the Latin Library text (CLTK mirror): *nec vero velim quasi decurso spatio ad carceres a calce revocari*. That is also the order of L&S s.v. *carcer* and s.v. *calx*, of Traupman, and of the example under `again`. The *spatium* article is the odd one out. The L&S mark came off because the text was read. The comment about Traupman's different order was dropped, since the orders now match.
- ready-steady-go: the source became "Enn. ap. Cic. Div. 1.107", the style other records use for Ennius quoted by Cicero.

**declined**
- prison: the record keeps *compēgerint*. Its example is cited by the line of the play (Amph. 155), and Leo's text (Perseus) prints *compegerint* there. L&S's *conpegerint* is its own text.

### crinis
**applied**
- hair: the gloss of *crīnis* is now "the hair, tresses". L&S gives "a hair" only from Martial, and the comment already says "often plural". The bare evidence line "Lewis & Short s.v. crīnis" became "Caes. BG 1.51; Liv. 1.13.1 (Lewis &amp; Short)".

### desiderium
**applied**
- darling: new alternative term *meum dēsīderium*:
  - gloss: "my darling, the one I miss (in address)";
  - evidence: Cic. Fam. 14.2.2 *mea lux, meum dēsīderium* (L&S) and Catull. 2.5 *dēsīderiō meō nitentī* (L&S);
  - comment: Cicero writing from exile, and the plural *mea dēsīderia*;
  - example: *mea lux, meum dēsīderium … valēte, mea dēsīderia, valēte* (Cic. Fam. 14.2.2, L&S);
  - the L&S *desiderium* link went into the sources.
  - Sense 2 now lists `darling`.
- long-for: added Cic. Fam. 2.11.1 *mē dēsīderium tenet urbis* (L&S) before Traupman 155.

**declined**: none. The note on the other records said they were fine, and they need nothing.

### fiducia
Nothing to do. Both notes say the records are right.

### habitus
**applied**
- position-posture: new alternative term *habitus, habitūs m.*:
  - gloss: "bearing, carriage, posture";
  - evidence: Suet. Claud. 4 *cujus mōtum et habitum et incessum imitārētur* (L&S);
  - comment: *habitus* is how the body is held and carried, also in movement, while *status* is the position held;
  - the L&S *habitus* link went into the sources.
  - Sense 2 now lists `position-posture`.

**declined**
- features: nothing to fix. The note itself confirms the translation "expression".
- outfit: the comment's "from the Augustan writers on" matches L&S, which files Cic. Verr. 2.4.5 under deportment and appearance, not dress. I left it.

**for Jack**
- different (and habitus sense 2, which copies it): Sen. Ep. 123.14 reads *nōn vidēs quam dīversus sit dēscendentium habitus et ēscendentium?*. L&S, at "123 fin.", has *dīversus est ascendentium habitus et dēscendentium*. I could not reach a text of Seneca here. Check it against Reynolds's OCT. I did not cite Seneca in position-posture for the same reason.

### habitus-habita (adjective; its table stays in pending-12)
**applied**
- state-condition: added the register *vōx prīsca: Plaut., Ter.* to *bene (male) habitus*. L&S marks the participial adjective "ante-class."

**declined**
- The first two notes, on L&S having no article of its own and the head given as *habitus, habita, habitum*, are about the table, not a record. As the brief says, I did not make the adjective a term.

**for Jack**
- The record's own evidence is Masurius Sabinus, a jurist of the 1st century AD, quoted by Gellius, while L&S still calls the word ante-classical. I chose *vōx prīsca*, a label the house already uses, over the drafter's suggested *vōx sermōnis cotīdiānī*. Say if you prefer the other.

### justitia
**applied**
- justice: the evidence lines "Traupman 155, 195", "Traupman 195", and "Traupman 336" became one line, "Traupman 155, 195, 336".

**declined**
- The note on L&S's sense II (clemency) only reports what L&S cites. There is nothing to change.

### manifestus
**applied**
- obviously: *manifestē* is now `post-classical`, as L&S says. New evidence: Apul. M. 6, p. 180 *manifestē comperīre* (L&S) and Sulp. Sev. Chron. 2.7.5; Dig. 50.16.243 (L&S), with Traupman 311 kept. New comment: L&S calls the form post-classical, and the classical adverb is *manifestō*.
- guilty: the evidence now reads Sall. J. 35 *(manifestus) sceleris* (L&S). L&S prints only *sceleris*, and the bracket shows the word it implies, as other records do.

**declined**
- guilty: a grammar note saying the use is "mostly poetic and post-Augustan, not Ciceronian". L&S does not say this, and it cites Plautus and Sallust for the genitive.
- The Verr. 1.48 note and the "no adjective term" note are information only. They agree with the records.

### nempe
**applied**
- The new entry "you mean …?" was folded into the existing `mean-signify`, which already has *dīcō* for "Who do you mean?". I did not make a new record. Added:
  - the alternative term *nempe … dīcis*, with gloss "you mean …, I take it (checking what the other person means)" and register *vōx sermōnis cotīdiānī: Plaut.* (L&S: "esp. in colloq. lang.");
  - evidence: Plaut. Mil. 1.1.16 *nempe illum dīcis cum armīs aureīs* (L&S) and Plaut. Aul. 2.4.14 *nempe huic dīmidium dīcis, dīmidium domī?* (L&S);
  - a comment on *Nempe uterque?* (Trin., L&S II.1);
  - the Mil. line as an example;
  - "you mean …?" in `also`, and the L&S *nempe* link in the sources.
  - Sense 2 now lists `mean-signify`.

### ornatus
**declined**
- decorate: adding "distinguished" to the gloss of *ōrnātus*. That record is about adorning, so "distinguished" would be a sense the record does not answer. The sense table already shows it as sense 3.

### philosophia
**applied**
- amount: the source "Gell. 15.19.2, quoting Varro" became "Varro in Gell. 15.19.2", like effort and your. The three English renderings stay, since each fits its record.

**for Jack**
- The same Varro sentence is an example in three records (amount, effort, and your). Whether all three should keep it is your call.

### ramus
**applied**
- branch: added the evidence Cic. Caecin. 60 *quī praetereuntēs rāmum dēfringerent arboris* (L&S). The ambiguous comment now reads "Accusative plural *rāmōs*, with both vowels long." The rest of the comment stays.

### sollicitus
**applied**
- anxious: the evidence of *sollicitus* is now Cic. Fam. 2.12.1 *sollicitus eram dē rēbus urbānīs* (L&S) and Cic. Fam. 16.7.1 *(sollicitus) dē tuā valētūdine* (L&S). These replace Cic. Fin. 2.55, which L&S files as "afflicted by remorse", not "worried".
- noise and wake-someone-up: Liv. 5.47.3 *sollicitum animal* is now translated "creatures alert to noises in the night", as in escape-notice and in line with L&S's "watchful".
- sollicitus sense 5: in the Perseus text (Quint. 8.3.13) the passage reads *ne decet quidem, ubi maxima rerum momenta versantur*. So *nē decet quidem* is confirmed. L&S's *monumenta* is a slip, and the table's English ("the greatest records of events") had followed it. The example now reads *mōmenta*, with the English "where matters of the greatest moment are at stake, it is not even proper to fuss over words". The source is "Quint. 8.3.13" without the L&S mark, since the text was read.

**declined**
- trouble-bother, Cic. Mil. 5: the note itself says the record need not change.

### tumultus
Nothing to do. The note confirms that "uprising" in then-and-there is right.

### villa
**applied**
- villa: added the evidence line "Ter. Heaut. 4.4.9; Cato Agr. 4 (Lewis &amp; Short)".

### builder
- vīlla: the page for *vīlla* should not pick up the dry-yourself example Verg. A. 1.701–702 (*tōnsīsque … villīs*), which is *villus*.

### Group D

## Group D: what was done with the sense-table notes (2 December 2026)

Words: albus, celer, cruor, dexter, fīdus, hērēs, juventūs, medicus, nepōs, ōrnātus (ōrnātūs), placidus, reditus, sordidus, ultrā, vīscus. None of the records I touched was `reviewed`, so no review state changed. `verify3.py` found no example that was not word for word, for any of the fifteen. Build to /tmp/site-D passes; `consonantal_j.py --check` passes; `check_quantities.py`: 0 unexplained.

### albus
**Applied**
- not-know-someone-from-adam (new record, phrase, sermo): *albus an āter sit nesciō*, recommended, classical. Evidence: Cic. Phil. 2.41 *vidē quam tē amārit is, quī albus āterve fuerīs ignōrāns, frātris fīlium praeteriit* and Phaedr. 3.15.10 *unde illa scīvit, āter an albus nāscerer?* (both L&S s.v. *albus* I.B.3.b). The comment names the other verbs (*ignōrō*, *nōn cūrō*) and Catullus and Quintilian. The Cicero line is the example. Related: strange-unfamiliar, care-about, not-know. Senses table I.B.3.b → not-know-someone-from-adam.
- white: added Cic. Leg. 2.45 *color albus praecipuē decōrus deō est* (L&S) before Traupman.
- vote: added the classical idiom as an example beside Traupman's modern one: *alicui reī album calculum adjicere*, Plin. Ep. 1.2.5 (L&S s.v. *albus*). This is L&S's wording, marked so. Traupman's *alicui calculum album ferre* stays, since it is cited to him.

**Declined**
- Cic. Div. 2.3 (*quae alba sint, quae nigra*) for white: L&S gives only the chapter, so I used Leg. 2.45 instead.

**For Jack**
- Phil. 2.41: L&S cites "Phil. 2, 16" (the chapter). I gave the section as 41, the standard number, in the new record and in the table. It was not checked against an edition: I could not reach a text here.
- *album, albī n.*: should the noun get a sense table of its own? If so, senses III.A and III.B (with egg-white, beat-eggs, and album) would move there from albus.

### celer
**For Jack**
- Sense "hasty, rash" has no example. L&S gives only bare nouns (Liv. 9.32.3 *cōnsilia*, Caes. BG 7.47.3 *victōria*, Hor. C. 1.16.24 *iambī*). A full sentence would have to come from an edition.

**Builder**
- The homographs *Celer* (the cognomen, and the cross-reference to *Celerēs*) have no term and no table. No action is needed.

### cruor
**Applied**
- blood: added Cic. Rosc. Am. 19 *cruor inimīcī recentissimus* (L&S) to the *cruor* term, before Traupman 57.

**Declined**
- Changing the link from logeion.org to logeion.uchicago.edu: 1,041 records use logeion.org, so this is no slip in this one record. If the domain is to be made uniform, it is a pass over the whole lexicon.

**For Jack**
- Senses table, sense 2: L&S cites the example (*hinc cruor, hinc caedēs*) as "Tib. 2, 3 (38), 60", and the table gives it as Tib. 2.3.60. Editions number this elegy differently, and modern texts may well have it as line 38. It needs a modern text.

### dexter
**Applied**
- right-side: added classical evidence before Traupman. Liv. 27.18 *parte dextrā tumulī* (the record's own example under find-ones-way), Caes. BG 1.52.2 and 2.23.4 *cornū* (L&S), and Cic. Div. 1.46 *manus* (L&S).
- on-the-right: *dextrā* gained Caes. BC 2.15.3 and Sall. J. 101.9 (L&S s.v. *dextera*). Added an L&S link for *dextera*.
- to-the-right: *ad dextram* had no evidence. It now has Caes. BC 1.69.3 (L&S s.v. *dextera*) and Ter. Ad. 583 *ītō ad dextram* (from the record's own example, Ter. Ad. 581–583). Added an L&S link for *dextera*.

**Declined**
- The adverb *dextrē* (Liv. 1.34, Hor. S. 1.9.45 *dexterius*): no record asks for it. The note was for information only.

### fīdus
**Applied**
- faithfully: the comment on *fidēlis* said *fīdus* is "more often in verse". That is not in either article. It now says that, of persons, *fīdus* is Cicero's and Livy's word as well as the poets', and that only of things is it mostly poetic and post-Augustan (L&S).
- faithfully: the comment on *fīdissimē* now says that the reading at Cic. Fam. 2.16.4 is disputed, with some texts having *fidēlissimē* (L&S).
- loyal: Cic. Lael. 53 now quotes its words: *tum sē intellēxisse, quōs fīdōs amīcōs habuisset, quōs īnfīdōs* (L&S).
- trustworthy: the Lael. 53 citation was replaced by Cic. N.D. 2.158 *canum tam fīda custōdia* (L&S), which fits the sense better.

**Declined**
- frighten: the example from Cic. Fam. 2.16.4 (with *fīdissimē*) is there to show *terrēre*, so the disputed reading does not touch its point. I left it alone.

**Builder**
- L&S's second article *fīdus* (= *foedus*) is a cross-reference only. No action is needed.

### hērēs
**For Jack**
- House style for speech inside quotations: the Ovid examples from Met. 3.588–591 use ‘ ’ under except, but «» with a colon before the speech under skill. Which style should they share?

### juventūs
**Applied**
- youth-time-of-life: added Vulg. Ps. 42 (43), 4 *Et introībō ad altāre Deī, ad Deum quī laetificat juventūtem meam.*, copied from the altar record. The record had no example of *juventūs*.

**Builder**
- ancient and other (Ov. Ars 3.121 *prīsca juvent aliōs*) are forms of *juvō*. The page for *juventūs* should not pick them up.

### medicus
**Applied**
- doctor: the bare "Cic." became Cic. Clu. 57 *medicus nōbilissimus atque optimus quaeritur* (L&S).
- doctor: *medica* is now post-classical, as L&S labels it, and has the evidence Apul. Met. 5 (L&S).
- doctor: the example *medicum arcessere* (L&S's summary, with `<em>` in its source) was replaced by the line itself: *ībō atque accersam medicum jam quantum potest.*, Plaut. Men. 875. The wording was copied from get-fetch.
- surgeon: added a comment to *medicus vulnerārius*. It says the phrase is L&S's gloss on *chīrurgus*, and that the authors have *vulnerārius* alone (Plin. NH 29.13) and *medicus vulnerum* (Plin. NH 29.22, L&S s.v. *medicus*). Added an L&S link for *medicus*. (The note was half right: L&S does print *medicus vulnerārius*, but only as its own gloss.)

**For Jack**
- medicinal-herbs: *herbae medicae* (recommended, classical) has no evidence, and I found the phrase nowhere in L&S. L&S calls the adjective *medicus* poetic and post-Augustan. The attested options:
  - *medica, medicōrum n.* (Plin. NH 19.89);
  - *salūtārēs herbae* (Tib. 2.3.13 *cūrās salūtāribus herbīs*, L&S s.v. *sānō*);
  - *Paeoniae herbae* (Verg. A. 7.769, poetic).
  Which should lead? Or should *herbae medicae* become a composed phrase?
- surgeon: should *medicus vulnerārius* stay classical, given that it is L&S's phrase and not an author's? *vulnerārius* or *medicus vulnerum* could take its place.

### nepōs
**Applied**
- grandson: added Cic. Tusc. 1.85 *Metellum multī fīliī, fīliae, nepōtēs, neptēs in rogum imposuērunt* and Cic. Brut. 263 *Q. Pompejī ex fīliā nepōs* (both L&S), before Traupman.

**Declined**
- nephew: no change. The note agrees that *nepōs* should not be added there.

**Builder**
- The homograph *Nepōs* (the cognomen) has no term and no table. It occurs as a name in the examples of visitor and news, and those pages should not treat it as *nepōs*.

### ōrnātus (ōrnātūs)
- No proposals and no notes.

### placidus
**For Jack**
- calm-person: the evidence cites Ter. Ad. 5.4.10, L&S's act-scene-line form. The modern line is probably 864 (*clēmēns, placidus*), but I could not check it in a text here.

### reditus
**Applied**
- make-up-reconcile: added *reditus in grātiam* (alternative, classical), glossed "a reconciliation, a making-up". Evidence: Cic. Att. 2.2.3 *reditus in grātiam cum inimīcīs* and Cic. Har. Resp. 52 *grātiae* (both L&S s.v. *reditus*). The comment gives the construction (*cum* + ablative) and Cicero's *reditus grātiae*. Also added "reconciliation" to `also` (no record had it) and an L&S link for *reditus*. Senses table I.B → make-up-reconcile.
- return: *reditus, reditūs m.* now has the gloss "a return, a coming back" and the evidence Cic. Att. 15.5.3 *noster itus, reditus* and Caes. BG 6.29 *nē metum reditūs suī barbarīs tolleret* (both L&S), before Traupman.

**Declined**
- Income label: no change. The income record's comment already reads L&S right, and the table says only "not in Cicero".

**For Jack**
- Cic. Att. 2.2.3: L&S prints *reditus in grātiam cum inimīcīs* as a phrase. It was not checked against the text of the letter. It is now evidence in make-up-reconcile, marked as L&S's.

### sordidus
**Applied**
- dirty: added Verg. A. 6.301 *sordidus ex umerīs nōdō dēpendet amictus* (as quoted under hang-down) and Hor. Ep. 1.5.22 *mappa* (L&S), before Traupman.
- stingy: the gloss is now "mean, stingy, miserly". The comment still begins with "dirty".

**Declined**
- Plaut. Bacch. 5.2.6: L&S cites it only by act and scene, and the Vergil line needed no checking, so I used Vergil.
- Filing the sense "low-born" under low-born or low: the drafter proposed nothing here either, since the use is contemptuous.

### ultrā
**Applied**
- no-longer: added *nec ultrā* (alternative, classical), glossed "and no longer, and no further". Evidence: Liv. 2.19.2 *nec ultrā bellum Latīnum dīlātum* and Quint. 9.4.30 *jam nihil ultrā exspectantibus* (both L&S s.v. *ultrā*). The comment mentions *nihil ultrā*. The Livy line is the example, and there is an L&S link. Senses table I.B.2 → no-longer, beside further-farther.
- beyond → further-farther: moved the example Liv. 21.22.9 *pergeret porrō īre nec ultrā inquīreret*. It shows the adverb of degree, not the preposition "beyond".

**Declined**
- The proposed form *nec (nōn) ultrā*: L&S has *nōn ultrā* only as the preposition (*nōn ultrā hēminam*), so I entered *nec ultrā*.

### vīscus
**Applied**
- organ-body: added Cels. praef. *mortuī praecordia et vīscus omne* (L&S) for the singular, and Cels. 4.11 and Lucr. 3.249 for the plural (L&S), before Traupman 59.

**Builder**
- The homograph *viscus, -ī* is a cross-reference to *viscum*. The lexicon has that word as *viscum, viscī n.*, so no table was made for it, and no action is needed.

### Builder (page-pickup notes)
- juventūs: the examples of ancient and other (Ov. Ars 3.121 *prīsca juvent aliōs*) belong to *juvō*. The *juventūs* page should not pick them up.
- nepōs: the name *Nepōs* in the examples of visitor (Mart. 10.48.5) and news (Cic. Att. 16.14.4) should not count as the noun *nepōs*.

### Group E

## Group E: proposals and editor's notes acted on (2 December 2026)

`verify3.py` found no examples that were not word for word for any of the fourteen words. The build to /tmp/site-E passed, and so did `consonantal_j.py --check` and `check_quantities.py` (0 unexplained).

### angustus
**Applied**
- in-a-fix: added `rēs est in angustō` as an alternative. Evidence is Caes. BG 2.25 (Lewis & Short s.v. *angustus*). The comment says that Caesar's own words are *rem esse in angustō vīdit* and gives *in angustum cōgī* (Ter. Heaut. 4.2.2, L&S). Added the L&S *angustus* link to sources. In senses/angustus.json, sense II.E now lists the concept.
- narrow: corrected the comment. It now reads "of means, scanty (*rēs angusta domī*, Juvenal); of times, hard (*rēbus angustīs*, Horace)" (L&S II.D and II.E).
- narrow: changed "Caes. B.C. 1.25" to "Caes. BC 1.25".

**Declined**
- economy: no change. The note only confirms that Caes. BC 3.1.2 is L&S II.E and that the English fits.

**For Jack**: none.

### cena
**Applied**
- dinner: added Plin. Ep. 3.1.9 *cēna nōn minus nitida quam frūgī* and Cic. Fam. 9.26.1 (on the hour of dinner) as evidence, both marked L&S.
- main-dish: added Cic. Fin. 2.25 *caput cēnae* and Mart. 10.31.4 *mullus cēnae caput* (L&S s.v. *cēna*) as evidence, and added the L&S *cena* link to sources. The M-O line stays.

**Declined**
- Cic. Verr. 2.1.49 as evidence: the passage is not in L&S's article *cēna*.

**For Jack**: none.

### cupido
**Applied**
- desire: "masculine in the poets" now reads "sometimes masculine in the poets". L&S's head lists only some places as masculine (Plaut. Am., Horace, Ov. M. 8.74 and 9.734, Silius).

**Declined / For Jack**: none.

### discordia
There were no notes for this word.

### fundus
**Applied**
- bottom-part: added `fundus, fundī m.` as an alternative, glossed "the bottom (of a vessel, a chest, the sea, a river)". Evidence is Cic. Clu. 179 *armāriī fundum exsecuit* and Plin. NH 15.60 *ōllae* (L&S). The Cicero passage was also added as an example, and the L&S link to sources. In senses/fundus.json, sense I.A now lists the concept.
- farm: added Cic. de Or. 1.249 *cui nostrum nōn licet fundōs nostrōs obīre?* (L&S) as evidence.

**Declined**: none.

**For Jack**
- bottom-part has the noun headword "bottom" but is answered by the adjective *īmus*. By the rule that the answer answers the headword, *fundus* might lead. I left *īmus* first as the brief requires. The record's domain is also `ludi` (play).

### humilis
**Applied**
- low: added Caes. BG 7.39.1 *quem Caesar ex humilī locō ad summam dignitātem perdūxerat* (L&S) as evidence of the "lowly" sense.
- low-born: the editor's note was half wrong. L&S prints the passage s.v. *obscūrus*, and it does include *Pompeius* ("Pompeius humili atque obscuro loco natus", Verr. 2, 5, 70, § 181). So the name stays. The mark on the evidence line and on the example now reads "(Lewis & Short s.v. *obscūrus*)".

**Declined**
- Adding *humilī locō nātus* to low-born as a separate example: the example already there contains it.

**For Jack**: none.

### lacus
**Applied**
- lake: added Cic. Agr. 3.7 *agrī, aedificia, lacūs, stagna* and Cic. Div. 1.100 *lacus Albānus* (L&S) as evidence.
- tank: the comment now also mentions the town's public basins and cisterns (Liv. 39.44, Hor. S. 1.4.37; L&S III).

**For Jack**
- opposite: Ter. Ad. 583 *apud ipsum lacum* is translated "by the pool". The editor suggests "by the basin" or "by the fountain basin", after L&S III (the town's public basins). L&S does not cite this line. It is a matter of taste, so I left it unchanged.

### memor
**Applied**
- mindful: the gloss now reads "mindful of, remembering (+ genitive); grateful". The second evidence line, Cic. Fam. 13.25, is the absolute "grateful" use (L&S I.d).
- i-hate-a-drinking-companion-with-a-memory: the comment now gives the classical "having a good memory" sense, *homō ingeniōsus ac memor* (Cic. de Or. 3.194, L&S II.A). Added the L&S *memor* link to sources.
- on-time: checked Plaut. Capt. 191 against the Latin Library text (CLTK mirror). The line number and the speakers (Ergasilus, Hegio, Ergasilus) are right, so nothing was changed.

**Declined**
- Memor the surname: it is known from one inscription, so no entry was made.

### nex
**Applied**
- escape: the English of Phaedr. 2.8.1–3 now keeps *necem*: "…to escape the death the hunters were pressing on him".

**Declined**
- murder: no change needed. The comment says only "Caesar", and no record copies L&S's wrong reference (BG 1.10).

### passus
**Applied**
- pace: the comment no longer calls the pace a "double step", which is not in L&S. It now reads "as a measure of length the pace of five Roman feet".

**Declined**
- The participle homographs of *pandō* and *patior* need no entry.

### pons
**Applied**
- bridge: added evidence, Cic. Verr. 2.4.117 *pars oppidī marī disjūncta angustō, ponte rūrsus adjungitur et continētur* (L&S).
- bridge: the Plin. Ep. 8.8.6 example (*Is terminus…*) had no word for "bridge". It is now joined to the 8.8.5 sentence that comes just before it (contiguous in the Latin Library text) as one example, "Plin. Ep. 8.8.5–6". This also merged the two "Pliny, *Letters*" source lines into one, which the one-line-per-work rule requires.
- scaffold-platform: the gloss of *pontēs* was "high gangways". It now reads "raised floors of a tower; walkways between towers". Added Verg. A. 9.170 *explōrant pontīsque et prōpugnācula jungunt* (checked in the Latin Library text; L&S II.F) and rewrote the comment to match. "Vergil, A. 9.530" is now "Verg. A. 9.530".

**For Jack**
- The pons sense table quotes Caes. BG 1.13 as L&S prints it s.v. *pōns*: *in Arare*. L&S s.v. *Arar*, and modern editions, have *in Ararī*. The records that cite the passage (have-something-done, organise) already write *Ararī*. The sense table's construction line also shows "(in Arare)". Should the table keep L&S's printed form?

### rumor
**Applied**
- rumour: removed "gossip (person)" from `also`. The gossip-person record covers that sense, and *fāmigerātor* stays as a term here.

**Declined**
- L&S I.B (reputation): *fāma* leads the reputation record, so no proposal was made.

### subsidium
**Applied**
- fund: added `subsidium, subsidiī n.` as an alternative, glossed "a reserve, provision kept against bad times". Evidence is Liv. 22.32 *aurum ad subsidium fortūnae relictum* and Caes. BG 4.31 *ad omnēs cāsūs subsidia comparāre* (L&S). The Livy passage was also added as an example, and the L&S link to sources. In senses/subsidium.json, sense II.b now lists the concept.
- reinforcements: shortened the gloss to "the reserve, reinforcements; relief, help in battle".

**Declined**
- Livy 27.5 *fīdissimum annōnae subsidium* as evidence for "fund": the passage is about grain supply, not money.

**For Jack**
- The Livy passage under fund is quoted from L&S and has not been checked against an edition.

### valetudo
**Applied**
- mental: added `valētūdō animī` as an alternative, glossed "mental health, soundness of mind". Evidence is Sen. Ep. 10.4 and Cic. Tusc. 4.80 (L&S II). Added the L&S *valetudo* link to sources. In senses/valetudo.json, sense II.A now lists the concept.
- disease: added Caes. BC 1.31 *affectus valētūdine* and Cic. Fam. 6.2.1 *gravitās valētūdinis* (L&S) as evidence.

**For Jack**
- *mental* is an adjective record, and this term is a noun phrase answering its `also` "mental health". If he would rather have a separate "mental health" entry, the term can move there.

### builder
- None of the notes for these words was a page-pickup note.

### Group F

## Group F: what was done

Build (`--out /tmp/site-F`), `consonantal_j.py --check`, and `check_quantities.py` (0 unexplained) all pass. `verify3.py` found no examples that were not word for word, for any of the 14 words.

### arbitrium
- **applied**
  - choice: added `arbitrium, arbitriī n.` (alternative, classical) with the evidence Cic. Att. 15.13 *ejus custōdiendae et prōferendae arbitrium tuum* (Lewis & Short). Also added the example *ōrātiōnem tibi mīsī: ejus custōdiendae et prōferendae arbitrium tuum* and a Lewis & Short source line. senses II.B now lists `choice`.
- **declined**
  - The proposed term *arbitrium tuum est*. Cicero has no *est*, so the bare word went in as the term, and the comment gives *arbitrium tuum*.
- **for Jack**: none.

### clādēs
- **applied**
  - disaster: added `clādēs, clādis f.` (alternative) with the evidence Sall. Cat. 39.4 and Liv. 5.21.16 (Lewis & Short), plus the Sallust example and a source link. senses I.A now lists `disaster`.
  - defeat: the evidence line Sall. Jug. 59.3 now carries Lewis & Short's quotation *nī peditēs cum equitibus permixtī magnam clādem in congressū facerent*.
- **declined**: none. The note's point on Liv. 22.51.11 needs no change.
- **for Jack**: none.

### cūria
- **applied**
  - senate: the term `cūria` had only Traupman as evidence. It now also has Cic. Mil. 89 and Liv. 1.30.2 (Lewis & Short), and Cic. Att. 1.20.3 *ā cūriā nūlla mē rēs dīvellet*. The note said Mil. 90, but Lewis & Short has Mil. 33, 89. The gloss is now "the senate house; by extension, the senate itself", and the L&S source link was added. senses II.D now lists `senate`.
- **declined**: none.
- **for Jack**: none.

### dīvus
- **applied**
  - inside-or-outside: in the Pliny quotation and in the comment, *sub diō* is now *sub dīō*. The grounds: Lewis & Short's main article "dīvus … also dīus", the scansion of Lucr. 1.22 *dīās in lūminis ōrās*, and de Vaan s.v. *deus*.
- **declined**
  - The notes on saint, fairy, and the homograph were information only.
- **for Jack**
  - Lewis & Short's cross-reference "dĭus, v. divus" carries a breve against its own article. We followed the article.

### geminus
- **applied**
  - distinguish: "Cic. Ac. 2.18 (by chapter)" is now "Cic. Ac. 2.56: *ut māter geminōs internōscit* (Lewis & Short s.v. *geminus*)".
  - twins:
    - *geminī* had the bare "L&S" as evidence. It now has Cic. Ac. 2.56 and Cic. Div. 2.90 (Lewis & Short).
    - *gemellī* had the same. It now has Ov. M. 11.316 *namque est ēnīxa gemellōs* (Lewis & Short), and the register "vōx plērumque poētica: Catull., Verg., Hor., Ov.", because L&S says "mostly poet."
    - The two duplicate Lewis & Short lines for geminus (logeion.org and uchicago) are now one line, with gemellus.
- **declined**
  - The example Plaut. Amph. 615 *geminus Sōsia hīc factust tibi* for twins. It is not in Lewis & Short's article, and I could not read the line in an edition here.
- **for Jack**: none.

### immānis
Nothing to do.

### lēgātiō
- **applied**
  - New entry `delegation` (sense "people sent to speak for others"; also: deputation, delegates; domain res-publica). It has `lēgātiō` as the recommended term, with the evidence Caes. BG 3.8 and Liv. 45.13 (Lewis & Short), two examples, related embassy and ambassador, and a draft review dated 2026-12-02. senses II now lists `delegation`.
  - embassy: the gloss is now "an embassy: the mission, or the envoys sent".
- **declined**: none.
- **for Jack**
  - Whether delegation should stay a separate entry or fold into embassy's `also`. In Latin it is the same word; in English it is another sense.

### misericordia
- **applied**
  - compassion: added `misericordia, misericordiae f.` (alternative) with the evidence Cic. Tusc. 4.18 and Cic. Mur. 86 (Lewis & Short), and a comment on how it differs from *clēmentia*. Also added the example *vestram misericordiam implōrat* and an L&S source line. Both senses of the table now list `compassion`, since both carry ls "I".
- **declined**: none.
- **for Jack**
  - Should *misericordia* lead compassion over *clēmentia*? The English "compassion" is closer to *misericordia*, while *clēmentia* is clemency.
  - pity is a verb record and also carries the noun *misericordia*. I left it there.

### obvius
- **applied**
  - prevent: removed the example *obvius esse* "to be in the way" (Traupman 404). Traupman's line, read in his text, is "be in the way: obvius -a -um esse; (to hinder) obstāre". So *obvius esse* is about being in someone's path, not about hindering. The record keeps Traupman's *obstāre* example. *obvius* is already a term of meet-by-chance.
- **declined**
  - The reading in liquid, *quācumque locō*, Plin. Ep. 2.17.25. The Perseus text of the Letters reads *quacumque loco* (*quācumque* is the adverb), so it stands as it is.
- **for Jack**: none.

### pauper
- **applied**
  - employment and unemployment: the example "pauperēs hominēs, quibus nec quaestus est" (Plaut. Rud. 2.1.2, L&S) was Lewis & Short's abridgement. It is now Leo's text, read in Perseus: *Omnibus modīs quī pauperēs sunt hominēs miserī vīvont, praesertim quibus nec quaestus est, nec didicēre artem ūllam* (Plaut. Rud. 290–291), with new English. employment's evidence now reads "Plaut. Rud. 291: *praesertim quibus nec quaestus est*", and unemployment's comment now cites Rud. 291.
  - poor-needy: "Ter. Phorm. 2.3.16 (Lewis & Short)" is now "Ter. Ph. 363: *pauper, cui operā vīta erat*", read in the Perseus text (Parry).
  - after-all: *quoi operā* is now *cui operā* in both places, to match Parry's text (Perseus), which `docs/records.md` names as the Terence text, and the other records.
- **declined**: none.
- **for Jack**
  - If the Oxford text's *quoi* is wanted instead, all three Terence records should change together.

### pontifex
- **applied**
  - pontiff: added the evidence Vulg. Lev. 21.10 *Pontifex, id est, sacerdōs maximus* (Lewis & Short), with the comment "In the Vulgate also the Jewish high priest". "High priest" in `also` is now true of the record. senses II.A now lists `pontiff`.
- **declined**: none.
- **for Jack**: none.

### sagitta
Nothing to do.

### tardus
- **applied**
  - slow: "Cic. Inv. 1.24.35" is now "Cic. Inv. 1.35".
  - slowly: added the evidence Cic. N.D. 2.51 *tardius movērī* (Lewis & Short) before *tardē percipere*.
- **declined**
  - Moving the example *tardē percipere* out of slowly. Lewis & Short files it first under "Slowly, tardily", so it stays.
  - The Heaut. note. The drafter says no change is needed.
- **for Jack**: none.

### vānus
Nothing to do.

### builder
- None of the notes for these words were page-pickup notes.

### Group G

## Group G: records applied (2 December 2026)

Build: `python3 scripts/build.py --out /tmp/site-G` passes (17,952 files); `consonantal_j.py --check` passes; `check_quantities.py` reports nothing in the files touched here. `verify3.py` found no examples that were not word for word for any of the fourteen words. Nothing committed.

### arcus
- **applied**
  - arch (new record, domain urbs, also under aedificatio): *arcus, arcūs m.* recommended (Ov. Met. 3.30; Suet. Claud. 1 *marmoreus arcus*, L&S), with a comment that this sense runs from Ovid on and that Cicero's word is *fornix*. *fornix, fornicis m.* is the alternative (Cic. Top. 22; Verg. A. 6.631, L&S), with a comment on the Arch of Fabius and on the word's other sense, brothel. Examples: Ov. Met. 3.30; Quint. 6.3.67 (copied from hit-bump); one composed sentence. The sense table's I.C now links to arch.
  - rainbow: *arcus caelestis* goes from period modern to classical, with Plin. NH 21.41 (the passage the iris-flower record quotes) as evidence. A new alternative term, the bare *arcus, arcūs m.* (Cic. N.D. 3.51; Verg. A. 5.88, L&S). New example Plaut. Curc. 132, copied from it-looks-like-rain. New source lines for Pliny and Plautus.
- **declined**
  - arrow (*Trin.* 3.2.98, *quom … mī*): I made the change and then undid it. The record quotes Lewis & Short **s.v. *sagitta***, word for word and with its number (*cum arcum mihi et pharetram et sagittas sumpsero, Plaut. Trin. 3, 2, 99*). The note's reading comes from L&S s.v. *arcus*. The record is faithful to the article it links. See "for Jack".
- **for Jack**
  - arrow: Lewis & Short gives Plaut. Trin. in two forms. S.v. *sagitta*: *cum arcum mihi et pharetram et sagittas sumpsero*, 3.2.99. S.v. *arcus*: *quom arcum et pharetram mi et sagittas sumpsero*, 3.2.98. Settling it needs an edition (Leo's line number), which I could not read here.
  - chair: the example *arcus sellae* is cited only to Traupman 122. Tac. A. 15.57 is the one classical instance (L&S *arcus* II.A gives the reference, not the text). Should the source name Tacitus too, given that the phrase as written is Traupman's?

### cogitatio
- **applied**
  - thought (new record, sense "thinking, reflection", domain verba): *cōgitātiō, cōgitātiōnis f.* recommended (Cic. Off. 1.156; Cic. N.D. 1.105, L&S). Examples: Cic. Fam. 3.11.2; Cic. de Or. 3.17 (copied from spend-time); one composed sentence. Related: think-ponder, idea-notion, mind-the-mind, imagination. The table's first sense (I.1–3) now links to thought.
- **declined**: none
- **for Jack**: none

### demum
- **applied**
  - only-then: new alternative term *nunc dēmum* ("only now, now at last"), evidence Cic. Att. 16.3 and Plin. Ep. 5.8.8 (L&S s.v. *dēmum*), with a comment pointing to that-makes-sense. New example Plin. Ep. 5.8.8. The table's sense "now at last, only now" now links to only-then too.
  - impersonal-verb: Quint. 1.4.28 becomes 1.4.29 in the example and the comment. Lewis & Short has 1.4.29, and so does the Perseus text (the sentence follows its milestone 29). form-grammar already had 1.4.29.
- **declined**: none
- **for Jack**: none

### domesticus
- **applied**: none
- **declined**: both notes are about the sense table's missing examples (II.B.2, the household). Lewis & Short gives only references there, or a quotation that runs into a list of Cicero references, so there is no text to quote. No record is affected.
- **for Jack**: none

### gemitus
- **applied**
  - sigh-noun (new record, "sigh", sense "a sigh, a groan", pos noun, domain corpus): *suspīrium, suspīriī n.* recommended (Cic. Tusc. 4.72; Ov. Met. 1.656, L&S), with a comment on *suspīrium trahere* and *suspīria dūcere*. *gemitus, gemitūs m.* is the alternative, glossed "a groan, a moan; also a sigh", with Cic. Rosc. Am. 24 and Cic. Phil. 2.85 (L&S) added before Traupman. Examples: Ter. Heaut. 373 (copied from clear-your-throat); one composed sentence.
  - sigh (the verb record): the noun *gemitus* moved out to sigh-noun, with its L&S link. "groan (noun)" moved from `also` to the new record, and related now points to sigh-noun. The gemitus table now links to sigh-noun, not sigh.
- **declined**: none
- **for Jack**: the gloss of *gemitus*. L&S's own order is "a sighing, a sigh, a groan". Following the editor's note, I put the groan first, "a groan, a moan; also a sigh".

### immensus
- **applied**
  - huge: the evidence for *immēnsus*, Cic. de Or. 3.70, is now the passage as Lewis & Short prints it (*ex ingentī quōdam ōrātōrem immēnsōque campō in exiguum sānē gȳrum compellitis*). It replaces the recast nominative.
- **declined**: none · **for Jack**: none

### leo
- **applied**
  - lion: the *leō* term gains Plin. NH 8.42 *leōnī praecipua generōsitās* (L&S) before Traupman. New example Ov. Met. 1.304 (worded as in among). L&S *leo* link and a source line for Ovid.
- **declined**: the homographs *leō, lēre* and *Leō* (Mithraic priests) need no action, since neither is in the lexicon.
- **for Jack**: none

### mitis
- **applied**
  - lenient (new record, adjective, domain sermo): *lēnis, lēne* recommended (Cic. Fam. 5.2.9; Caes. BC 1.2, L&S, whose own gloss includes "lenient"). The alternatives are *mītis, mīte* (Cic. Verr. 2.1.26; Ov. Tr. 2.185) and *clēmēns, clēmentis* (Cic. Cat. 1.4; Suet. Aug. 67). Examples: Cic. Verr. 2.1.26; Cic. Rosc. Am. 154; one composed sentence. Related: severe-strict, compassionate, compassion, gentle, humour-someone. I put *lēnis* first because L&S glosses it "lenient". The table's II.B/II.C now links to lenient.
  - gentle: the *mītis* term gains Cic. Cat. 4.10 and Cic. Att. 5.1.3 (L&S) before Traupman.
  - warm-weather: the bare "Lewis & Short s.v. mītis" is replaced by Tac. Ann. 4.67 *caelī temperiēs hieme mītis* (the passage under climate), plus a source line for the *Annals*.
  - Sense table: Verg. E. 1.80 is confirmed as line 80 in the Latin Library text (L&S has 81), so its source is now "Verg. E. 1.80" without the L&S mark.
- **declined**: none
- **for Jack**: whether *mītis* (the drafter's choice) should lead lenient rather than *lēnis*.

### occasio
- **applied**
  - opportunity: in the comment on *occāsiōnem āmittere*, *complectī* becomes *amplectī* (Pliny, Ep. 2.13.1, as L&S cites it s.v. *occāsiō*), and the comment says that L&S s.v. *āmittō* prints *complectī*. The *occāsiō* term gains Afran. ap. Non. 308.13 (*occāsiōnem nancīscī*) and Caes. BC 3.79 (*nōn deesse occāsiōnī*), both from L&S, as evidence. Its comment adds Caesar's phrase.
- **declined**: none · **for Jack**: none

### paupertas
- **applied**
  - poverty: the comment now reads "Usually slender means rather than want …", and notes that L&S also cites the word for want itself (Cic. Div. 1.31).
- **declined**: none · **for Jack**: none

### pontus
- **applied**: none
- **declined**: the note on *Pontus* in the sea record needs no change: nothing is wrong there.
- **for Jack**: none (see builder)

### sestertius
- **applied**
  - cheap: new alternative term *nummō sēstertiō* ("for a song, for next to nothing"), with grammar "ablative of price …; also sēstertiō nummō". Evidence: Cic. Rab. Post. 45 and Sen. Ep. 95.59 (L&S s.v. *sēstertius*). The comment sets it against *vīlis*. New example Cic. Rab. Post. 45 (*ecquis est …*), "for a song" and "for next to nothing" added to `also`, and an L&S *sestertius* link. The table's I.C.a now links to cheap.
  - sesterce: the gloss of *sēstertium, sēstertiī n.* was "a thousand sesterces". It now reads "(pl. sēstertia) thousands of sesterces; (sg., with a numeral adverb) a hundred thousand sesterces: sēstertium deciēs, a million". This follows L&S I.B.2 and I.B.3.c; only its prefatory note says 1000. Evidence: Hor. Ep. 1.7.80 now has its words, and Caes. BC 1.23.4 *sēstertium sexāgiēs* is added. A comment explains the two uses.
- **declined**: none
- **for Jack**: the sense table's note writes the genitive plural *sēstertium* with a short ending, against L&S's *sēstertiūm*, and so departs from Lewis & Short. Confirm the house practice, or record it as a quantity exception. (The long first *ē* of *sēstertius* is the lexicon's existing spelling, from *sēmis*.)

### thalamus
- **applied**: none
- **declined**
  - bedroom: the spelling of Verg. G. 4.189 is right as it stands. *composuēre* is Greenough's reading, checked here in the Perseus text, and the example is not marked as L&S's. The placement question (bees' cells under bedroom) I left alone: the term's gloss is "an inner room, a bedchamber", and the English says "(of bees)". See "for Jack".
  - L&S I.B gives no text, so the bedchamber sense has no example: no action is possible.
- **for Jack**: whether to keep Verg. G. 4.189–190 as an example under bedroom, or move it into a comment.

### vena
- **applied**: none
- **declined**: the note on Ov. Tr. 3.7.16 concerns only the table, where the line was rightly left unused. No record is affected.
- **for Jack**: none

### builder
- leo: a search for "leon" picks up *Leōnida* (Plaut. Asin. 265, out-of-breath). The page for *leō* should not list it.
- pontus: the page for *pontus* should not pick up the proper name *Pontus* (drive-to, Tac. Hist. 2.83; hibernate, Plin. NH 8.132 *Ponticī*; mountain-range, *ad Pontum*), or the forms of *pōns* and *sponte*. A sense table for the proper name *Pontus* would collide with the file name *pontus*, so it would need another name.


# The tenth pass: 104 more nouns, adjectives, and adverbs

The next 104 words by frequency (*hortus*, *nix*, *aestās*, *cubiculum*, *pōculum*, *venter*, *odor*, *rādīx*, *calidus*, *siccus*, *viridis*, *rūsticus*, …). The adjective *rudis, rude* is now a term (under inexperienced), kept apart in the word families from the noun *rudis, rudis* f. In all: 78 changes applied, 12 proposals or notes declined, 14 points left for Jack, and 12 notes for the builder.

## For Jack

- **contrarius**: Ovid's *Metamorphoses* is cited as "Ov. Met." in 259 places and as "Ov. M." in 89. Unifying them is a pass over many records and a choice of house style. Which form should be kept?
- **fidelis**: Under trustworthy, *fīdus* leads and *fidēlis* is an alternative. Lewis &amp; Short marks *fidēlis* "class." with *fīdus* as its synonym, and *fidēlis* is the commoner word in prose. Should *fidēlis* lead?
- **hortus**: park: the term is labelled classical as `hortī (pūblicī)`. *pūblicī* is Traupman's and Morgan–Owens's addition, not in the article, so only *hortī* is classical. Split it as *hortī* (classical) with *hortī pūblicī* (modern)? Also, the *viridārium* term's evidence is a bare "Cic. Att." with no place. That is outside this group's word.
- **insigne**: The quantity in *gentilīcius*. Lewis &amp; Short prints *gentĭlīcĭus*, short *i* after the *t*, while it prints *gentīlis* long. Following Lewis &amp; Short, the record writes *gentilīcium*. De Vaan's OCR is unreadable at that point (s.v. *gēns*). The proposal had *gentīlicium*. Which should stand?
- **insigne**: Morgan–Owens takes *scūtum gentilīcium* from Du Cange's own definition. Is "renaissance" the right period for that, or "modern"?
- **aethēr**: The text reads *quae oriantur in ardōre caelestī*, with the subjunctive; Lewis & Short prints *oriuntur*. The example and the evidence keep the dictionary's wording and are marked (Lewis & Short). Should they be changed to the text?
- **clēmentia**: compassionate (an adjective) has the noun *clēmentia* as an alternative, and *hūmānitās* too. Its `also` deliberately catches "compassion" and "mercy", and *clēmentia* already leads the record compassion. Should the nouns come out of compassionate under "the answer answers the headword"? I left them in, because the record seems built to collect them.
- **rādīx**: radish is led by *rādīcula* (Traupman 72). L&S gives *rādīcula* only as "a small kind of radish" (Columella, Celsus), while Horace and Ovid call the radish plainly *rādīx*. Should *rādīx* lead?
- **tabella**: notepad also has the domain "vectura". It was not in my notes, so I left it alone. It probably needs the same move as writing-tablet.
- **intervallum**: Is there a real classical source for *ex intervallō* "from a distance"? No text was available here to search. The same phrase is solid for time: Quint. 11.2.5 and Liv. 3.38 have *tantō ex intervallō* (L&S).
- **mūtuus**: Plaut. Mil. 4.6.38 is cited only by L&S's act and scene. It is roughly line 1238 in Leo, but I had no text to confirm the line.
- **rapidus**: In the senses table, Liv. 22.12.12 (*rapidus in cōnsiliīs*): L&S gives only "22, 12 fin.". The section number needs an edition to confirm.
- **temere**: bell and ring-bell print Plaut. Trin. 1004 as *tinnit*. L&S has *tinniit* (Trin. 4.2.162). The edition decides which is right.
- **viridis**: Fresh cheese, *cāseus viridis* (Col. 7.8.1): L&S gives only the bare word. Columella's text needs checking before a record is made.

## For the builder

- **venter**: none (no page-pickup notes in this group)
- **forsitan**: the shared example in confession-admission and forgive (Pont. Progymn. 1.4, *forsitan … faciet*) should not appear on *forsitan*'s page as a model. That construction is not Cicero's.
- **vigilia**: forsitan: the Pontanus example (*forsitan … faciet*, from confession-admission and forgive) should not be taken onto *forsitan*'s page as a model of the word.
- **concordia**: L&S's second article *Concordia* (the goddess and the place names) has no term. No action is needed.
- **intervallum**: The table puts Cic. Fam. 15.14.2 under the time sense (L&S files it under "pause"), and gives sections for de Or. 3.185 and Agr. 2.89. Both are only for information.
- **rapidus**: The "scorching" sense has no example, because L&S gives only bare nouns.
- **viridis**: concordia: the second L&S article (*Concordia*, the goddess and the places) has no term, so its page should not take examples or senses from it.
- **viridis**: intervallum: no page-pickup notes.
- **vitis**: gener: the examples in charge-accusation (Plaut. Amph. 820 *nostrō generī nōn decet*) and pet-food (Col. 7.12.10 *utrīque generī*) have *generī* from *genus*, not *gener*. The *gener* page should not pick them up.
- **utrimque**: severus: the word page should not pick up *sēvērunt* (perfect of *serō*) from the sow record.
- **utrimque**: severus: the word page should not pick up the *persevērō* terms and examples (continue, determination, dont-give-up, anyone-whoever, as-in-the-way-that).
- **vadum**: Lines on page pickup: none of my words had any.

## What each group did

### Group A

## Group A: records applied (2 December 2026)

Build: `python3 scripts/build.py --out /tmp/site-A` passes (17,960 files). `consonantal_j.py --check` passes. `check_quantities.py` reports 1 unexplained disagreement, *sērā* in late-at-night, which is not one of my records; it flags none of mine. Nothing was committed. Every record I changed was already a draft, so no `review` field was touched. Passages marked "read in a text" were read in the Perseus canonical-latinLit texts: Terence (Parry), *De senectute*, *De natura deorum*, *De oratore*, and Horace's *Odes*.

### aequitas
- **applied**: none (no notes) · **declined**: none · **for Jack**: none

### aspectus
- **applied**
  - appearance: new alternative term *aspectus, aspectūs m.* ("the look of a person or thing"). Evidence: Cic. N.D. 2.158 *pōmōrum jūcundus aspectus* and Nep. Iphicr. 3.1 *ut ipsō aspectū cuivīs injiceret admīrātiōnem suī* (both L&S). Added the example N.D. 2.158 and an L&S link. In the table, sense 4 (II.B.1) now lists appearance.
  - vision-sight: the evidence was Att. 7.3.1 *prīmō aspectū*, which belongs to I.A.a, "a look". It is now Cic. Tusc. 1.73 *aspectum omnīnō āmittere* and Cic. Tim. 5 *ut sub aspectum et tactum cadat* (L&S I.C). The gloss now reads "sight, the sense of sight; the range of sight". In the table, vision-sight is taken off sense 1 and stays on sense 3.
  - glance: the bare "Cic. Brut. 200" becomes Brut. 200 with the quotation *ūnō aspectū et praeteriēns*, and Att. 7.3.1 gains its quotation *prīmō aspectū*. Both carry the L&S mark.
- **declined**: the note on the participle *aspectus*. Nothing to do.
- **for Jack**: none

### cinis
- **applied**: ashes: the bare evidence line "Suet. Tib. 74 (L&S)" now has L&S's quotation, *cinis ē favillā et carbōnibus … exārsit repente* (given in full).
- **declined**: none · **for Jack**: none

### continuo-continuare
- **applied**: none (no notes) · **declined**: none · **for Jack**: none

### eventus
- **applied**: none
- **declined**: verify3 lists the Cic. Amic. 14 example. The only difference is L&S's bracket *(sc. Scipionis)*, which the table rightly leaves out. Cicero's text has no such words, so the example is word for word and stays.
- **for Jack**: none

### horridus
- **applied**: shaggy: new alternative term *horridus, horrida, horridum* ("bristly, prickly, unkempt"). Evidence: Cic. Cael. 33 *nōn hāc barbulā … sed illā horridā, quam in statuīs antīquīs et imāginibus vidēmus* and Col. 9.3.1 *apēs horridī pilī* (both L&S). The Caelius line was also added as an example, with an L&S link. In the table, sense 1 now lists shaggy.
- **declined**
  - The rude-impolite gloss "rough, uncouth": the note itself says it is accurate and rightly only an alternative.
  - The Caesar BG 5.14 wording: it is used nowhere.
- **for Jack**: none

### insanus
- **applied**: none (no notes) · **declined**: none · **for Jack**: none

### lenis
- **applied**
  - gentle: new alternative term *lēnis, lēne* ("gentle, mild, easy-going"). Evidence: Cic. Fam. 5.2.9 *homō lēnis et facilis* and Fam. 5.15.1 *lēnissima verba* (both L&S). Added Fam. 5.2.9 as an example. The record's L&S line now covers lenis too. In the table, sense 4 (II.A) now lists gentle.
  - bland: the gloss of *lēnis* goes from "bland, mild" to "mild, smooth (not harsh or sharp)". It gains the evidence of Terence, read in the text, and a comment: it is a word of praise, the opposite of *asper*, and food that tastes of nothing is *īnsulsus* or *ēlūtus*. The record also gets the line as an example and a source line.
  - **L&S's Terence line is not Terence's wording.** L&S prints *vīnum hoc asperum est: aliud lēnius, sōdēs, vidē* (Heaut. 3.1.48). The text reads *asperum, pater, hoc est; aliud lēnius, sōdēs, vidē* (Heaut. 458–459 in Parry's numbering, read in Perseus). The new bland evidence, the new example, and the table's sense 1 example all now quote the real text, cited by line without the L&S mark.
  - lenis table, sense 5: verify3 flagged Cic. de Or. 2.183. It now reads *ōrātiō placida, submissa, lēnis*, as L&S prints it, instead of *summissa*.
- **declined**: none
- **for Jack**
  - Heaut. 458–459 is Parry's line numbering, from Perseus. I could not check the Oxford text, which the records follow and which can run one line off.
  - Should *lēnis* still lead bland? Traupman 70 and 280 give it for "bland". In Latin it means "smooth, not harsh", while the record's other English names (tasteless, insipid, tastes of nothing) are *īnsulsus* and *ēlūtus*.

### majestas
- **applied**: treason: the bare evidence line "L&S s.v. *majestās*" for *crīmen majestātis* is replaced by Cic. Verr. 2.4.88 *crīmen majestātis* and Cic. Clu. 97 *condemnātus majestātis* (both L&S).
- **declined**: none
- **for Jack**: none. Seen in passing: in the same record, *perduelliō* also has only a bare "L&S s.v." line as evidence.

### odor
- **applied**: smell: the term had only Traupman 381. It gains Cic. N.D. 2.141 *omnis odor ad supera fertur* (L&S).
- **declined**: the note's *odōrēs flōrum* (Cic. Sen. 59) was not added. L&S prints only *florum*, and the text of Sen. 59 reads *suāvitātem odōrum quī afflārentur ex flōribus*, so the phrase is not Cicero's.
- **for Jack**: none

### poculum
- **applied**
  - cup: *pōculum* gains Verg. E. 3.44 *et nōbīs īdem Alcimedōn duo pōcula fēcit* and Cic. Verr. 2.1.66 *poscunt majōribus pōculīs* (both L&S) beside Traupman. The Vergil line was also added as an example.
  - glass-drinking: *pōculum* gains Cic. Verr. 2.1.66 (L&S).
- **declined**
  - traditional, Sen. 46 *in pōculō*: the Perseus text reads *in poculo*, so the record follows its edition. L&S's *in pōculīs* is another reading.
  - The note that sense 4 has no example: L&S gives no usable quotation, so there is still no example.
- **for Jack**: none

### puppis
- **applied**: stern-of-a-ship: the English of Cic. Fam. 9.15.3 now ends "(Cicero of his part in governing the state)". The literal stern of Cic. Sen. 17 was added, copied from sit-still, with a source line.
- **declined**: none
- **for Jack**: should table sense 2 ("ship") have an example? L&S prints only its own nominative, *pictae puppes*. Horace (Perseus) reads *nīl pictīs timidus nāvita puppibus / fīdit* (C. 1.14.14–15). The table rules allow only L&S's words or a record's, so I did not add it.

### rusticus
- **applied**: rude-impolite: new alternative term *rūsticus, rūstica, rūsticum* ("boorish, uncouth, unpolished; as a noun, a lout"). Evidence: Cic. de Or. 3.44 *neque sōlum rūsticam asperitātem, sed etiam peregrīnam īnsolentiam fugere discāmus* (section checked in Perseus), Quint. 2.21.16 *rūsticus inlitterātusque lītigātor*, and Verg. E. 2.56 *rūsticus es, Corydōn* (all L&S). A comment says the sense is common only after Augustus and that Cicero mostly says *agrestis*. Added the example E. 2.56 and an L&S link. In the table, sense 4 (II) now lists rude-impolite.
- **declined**
  - Note on sense II, and the Rosc. Am. 48 note: no change needed.
  - *gallīna rūstica*: there is no record for the woodcock or the hazel grouse to put it in.
- **for Jack**: none. Note that illiterate quotes the same Quintilian line as *illitterātusque*, while L&S s.v. *rūsticus* prints *inlitterātusque*, which I kept.

### solidus
- **applied**: solid: the comment on *solidus* now says that *solidus cibus*, "solid food", is the Vulgate's phrase (Heb. 5.12, L&S). The record keeps "solid food" in `also`.
- **declined**
  - circle-shape, N.D. 2.47: the Perseus text (Plasberg) reads *cumque duae formae praestantissimae sint*, as the record does. L&S's *praestantēs* is another reading.
  - The earth-planet N.D. 2.98 note: no change needed.
- **for Jack**: none

### venter
- **applied**: pregnant: new alternative term *ventrem ferō, ferre, tulī, lātum* ("be with child, be expecting"). Evidence: Liv. 1.34.2 *ignōrāns nurum ventrem ferre* (L&S). A comment says it is a verbal phrase and the plain way is *gravida est*. Added the Livy example and an L&S link. In the table, sense 3 now lists pregnant.
- **declined**: none
- **for Jack**: none. Seen in passing, and left alone: in the pregnant record *gravida* stands as the recommended term with no dictionary form, gloss, or evidence, beside a fuller *gravidus, gravida, gravidum*, and L&S's *gravidus* is linked twice under Sources.

### builder
- none (no page-pickup notes in this group)

### Group B

## Group B: proposals and editor's notes acted on (2 December 2026)

Build: `python3 scripts/build.py --out /tmp/site-B` passes. `consonantal_j.py --check`: all clear. `check_quantities.py`: 0 unexplained. Every record changed below was already a draft, so no `review` field was touched. One new record: `coat-of-arms`. verify3 reported 0 for all fifteen words.

### aestas
**applied**
- summer: added Cic. Div. 1.42 *Arabēs campōs et montēs hieme et aestāte peragrantēs* (Lewis &amp; Short) as the first evidence line of *aestās*, before the Traupman pages. Added the example *ego locum aestāte umbrōsiōrem vīdī numquam* (Cic. Q. fr. 3.1.3), copied as the record never has it.

**declined**
- The standing-note line on the Libellī under Sources. That line names the readers, so it stays in the data and is not shown (AGENTS.md, "Examples from the Theodōrus et pater readers"). 509 records carry it. Any change belongs in one pass over all of them, not in this record alone.

**for Jack**: none.

### astrum
**applied**
- praise (proposal): added `in astra tollere` (alternative, classical), glossed "praise to the skies". Evidence: Cic. Att. 2.25.1 *Hortalus nostrās laudēs in astra sustulit* and Hor. S. 2.7.29 *absentem rūsticus urbem tollit ad astra* (both Lewis &amp; Short s.v. *astrum* II.B). The comment says that Cicero raises the praises *in astra* and Horace raises the thing itself *ad astra*. The Cicero line is also an example, and the *astrum* link is in the sources.
- star: added the literal example *quem vērō astrōrum ōrdinēs, quem diērum noctiumque vicissitūdinēs … nōn grātum esse cōgunt* (Cic. Leg. 2.16), copied from the cycle record. It stands after the figurative *sīc ītur ad astra*, which stays because it is also the term of through-hardship-to-the-stars.
- senses/astrum.json: sense 3 (II.B) now lists `praise`.

**declined / for Jack**: none.

### circiter
**applied**
- about-roughly: "Caes. B.G." is now "Caes. BG" in all three places. The same change is in the sense table's example source, so it still matches the record.
- about-roughly: added "around (a time)" to `also`. Added the example of the preposition, Caes. BG 1.50 *circiter merīdiem exercitum in castra dēdūxit* (Lewis &amp; Short II.B), "at about noon he led the army back into camp".

**declined / for Jack**: none.

### contrarius
**applied**
- reverse: the gloss of *contrārius* was Lewis &amp; Short's wording. It is now "opposite, facing; contrary, opposed (to)".

**for Jack**
- Ovid's *Metamorphoses* is cited as "Ov. Met." in 259 places and as "Ov. M." in 89. Unifying them is a pass over many records and a choice of house style. Which form should be kept?

### fidelis
**applied**
- trustworthy (proposal): added `fidēlis, fidēle` (alternative, classical), glossed "trustworthy, reliable (of a friend, an ally, a servant, a doctor)". Evidence: Cic. Cael. 14 *firmus amīcus ac fidēlis* and Hor. S. 2.3.147 *medicus multum celer atque fidēlis* (both Lewis &amp; Short I.A.a). The comment calls it the same in sense as *fīdus* and the commoner word in Cicero's and Caesar's prose. The Horace line is the example, and the *fidelis* link is in the sources.
- loyal: added the evidence line Caes. BG 4.21.7 *quem sibi fidēlem arbitrābātur* (Lewis &amp; Short I.A.b). A comment on the dative now cites *fidēlis populō Rōmānō* (Cic. Phil. 11.34, Lewis &amp; Short). The faithfully record is not changed, since loyal is the record for the adjective.
- senses/fidelis.json: sense 1 now also lists `trustworthy`.

**for Jack**
- Under trustworthy, *fīdus* leads and *fidēlis* is an alternative. Lewis &amp; Short marks *fidēlis* "class." with *fīdus* as its synonym, and *fidēlis* is the commoner word in prose. Should *fidēlis* lead?

### hortus
**applied**
- garden: added classical evidence before the Traupman pages: Plaut. Truc. 2.1.37 *per hortum trānsiit ad nōs* (Lewis &amp; Short), and Plaut. Aul. 244 *hīc apud mē hortum cōnfodere jussī*, cited by line as the at-the-house-of record has it.
- park: added the evidence line "Lewis &amp; Short s.v. *hortus* I: *Hortī Caesaris, Agrippīnae, Domitiae*, the parks of Rome; *Hortī Maecēnātis*, on the Esquiline", and the *hortus* link in the sources.

**for Jack**
- park: the term is labelled classical as `hortī (pūblicī)`. *pūblicī* is Traupman's and Morgan–Owens's addition, not in the article, so only *hortī* is classical. Split it as *hortī* (classical) with *hortī pūblicī* (modern)? Also, the *viridārium* term's evidence is a bare "Cic. Att." with no place. That is outside this group's word.

### insigne
**applied**
- coat of arms (proposal, new record `coat-of-arms`; noun, domain `res-publica`). Its terms:
  - `īnsigne gentilīcium` (recommended, modern; M-O s.v. heraldry: coat of arms, after Egger). The comment names the two classical words it is built on, with Cic. Verr. 2.1.152 and Liv. 5.52.4 (Lewis &amp; Short).
  - `scūtum gentilīcium` (alternative, renaissance; M-O, Du Cange).
  - `arma, armōrum n. pl.` (alternative, renaissance; M-O, Tursellinus 1652). The comment says the heraldic sense is early modern.

  There are no examples. Related: badge, shield, flag, castle.
- badge: added a comment on the plural *īnsignia* as the word for the trappings of office: *īnsignia imperātōris* (Caes. BC 3.96) and *sacerdōtum* (Liv. 3.39), both Lewis &amp; Short. The comment points to *īnsigne gentilīcium*, and coat-of-arms is added to `related`.
- senses/insigne.json: sense I.B now also lists `coat-of-arms`.

**declined**
- sceptre: the wording *sedēns cum purpurā et scēptrō et illīs īnsignibus rēgiīs* is exactly how Lewis &amp; Short quotes Cic. Sest. 57 s.v. *sceptrum*, the record's own word. So the mark is right. Lewis &amp; Short quotes the passage differently s.v. *īnsigne*, which is where the sense table's example comes from.

**for Jack**
- The quantity in *gentilīcius*. Lewis &amp; Short prints *gentĭlīcĭus*, short *i* after the *t*, while it prints *gentīlis* long. Following Lewis &amp; Short, the record writes *gentilīcium*. De Vaan's OCR is unreadable at that point (s.v. *gēns*). The proposal had *gentīlicium*. Which should stand?
- Morgan–Owens takes *scūtum gentilīcium* from Du Cange's own definition. Is "renaissance" the right period for that, or "modern"?

### liberalitas
**applied**
- generous: replaced the evidence line Ter. Ad. 1.1.32, which Lewis &amp; Short files under the rare sense I, "kindness", with two lines from sense II, "generosity": Cic. Off. 1.20 *beneficentia, quam eandem vel benignitātem vel līberālitātem appellārī licet* and Cic. Off. 1.43 *ut eā līberālitāte ūtāmur, quae prōsit amīcīs, noceat nēminī* (both Lewis &amp; Short).

**declined / for Jack**: none.

### modestia
**applied**
- moderation (proposal): added `modestia, modestiae f.` (alternative, classical), glossed "moderation, restraint (above all in conduct)". Evidence: Cic. Tusc. 3.16 *quam soleō equidem tum temperantiam, tum moderātiōnem appellāre, nōnnumquam etiam modestiam* and Sall. C. 11.4 *neque modum neque modestiam victōrēs habent* (both Lewis &amp; Short). The comment calls it Cicero's Latin for *sōphrosynē* and points to modest. The Sallust line is the example, and the *modestia* link is in the sources.
- senses/modestia.json: senses I and II.A now list `moderation`.

**declined / for Jack**: none.

### orator
**applied**
- speaker: the evidence line "Liv. 1.15 (Lewis &amp; Short): envoys sent to sue for peace" now reads Liv. 1.15.5 *Vejentēs pācem petītum ōrātōrēs Rōmam mittunt*, as the ambassador record has it. That record read the passage in a text, so there is no Lewis &amp; Short mark.

**declined**
- acceptable (Cic. Brut. 263): the note only records where the sense table's example comes from. The quotation is from Lewis &amp; Short s.v. *probābilis*, the record's own word, so its plain mark is right. No action.

**for Jack**: none.

### potis
**applied**
- possible (proposal): added `quantum pote` (alternative, classical), glossed "as soon as possible". Evidence: Cic. Att. 4.13.1 (Lewis &amp; Short s.v. *potis*). The comment says that *pote* stands for *potest*. Lewis &amp; Short quotes no more than the two words, so there is no example. The *potis* link is in the sources.
- senses/potis.json: the example *nihil pote suprā* was cited "Ter. Ad. 2.3.11 (Lewis &amp; Short)". It is now "Ter. Ad. 264". Checked in the Perseus text (Parry), where line 264 reads *Nihil pote supra. Quidnam foris crepuit?*. The out and wait-a-moment records cite the same line as 264.
- senses/potis.json: the "possible" sense now also lists `possible`.

**declined / for Jack**: none.

### querela
**applied**
- The sense table's example for II.B had Lewis &amp; Short's *querellam*. Greenough's Georgics, the edition the records follow, reads *querelam* at Verg. G. 1.378 (checked in the Perseus text). The mud record already has *querēlam*, so the table now copies the mud record's example word for word (*querēlam*, its English, the source "Verg. G. 1.378").

**declined / for Jack**: none.

### saevitia
**applied**
- cruel: added the evidence line Ter. Eun. 5.2.15 *num meam saevitiam veritus?* (Lewis &amp; Short II.A), for a person's harshness. Perseus (Parry) has it at line 853 as *Num meam saevitiam veritus es?*. Lewis &amp; Short's act-scene form is kept, with its mark, because the Oxford line number may differ by one.

**declined / for Jack**: none.

### superbia
**applied**
- proud-arrogant: the bare line "Cic. Part. 81 (Lewis &amp; Short)" is replaced by Cic. Off. 1.90 *in rēbus prosperīs superbiam magnō opere, fastīdium arrogantiamque fugiāmus* (Lewis &amp; Short).

**declined / for Jack**: none.

### vetustas
**applied**
- antiquity: the term's gloss is now "great age, long standing; ancient times". It was Lewis &amp; Short's wording, with a misleading "old age".
- antiquity: the English of Liv. 7.6.6 is now "now we must stand by the tradition, where the lapse of time denies us certainty".

**declined**
- Lewis &amp; Short's misprint *familiarnm* (Cic. Rep. 1.47): the sense table already writes *familiārum*. No action.

**for Jack**: none.

### builder
- none.

### Group C

## Group C: proposals and editor's notes applied

Build: `python3 scripts/build.py --out /tmp/site-C` passes; `consonantal_j.py --check` passes. No reviewed record was touched (all the edited records were already drafts).

### aethēr
**Applied**
- sky: the aethēr term gets a first evidence line for the literal sense: Cic. N.D. 2.41 *oriuntur in ardōre caelestī, quī aethēr vel caelum nōminātur* (Lewis & Short).
- senses/aether: the section number §41 is confirmed. In the Latin Library text of N.D. 2 the words stand at the end of §41 (L&S's "2, 15" is the chapter).

**Declined**: none.

**For Jack**
- The text reads *quae oriantur in ardōre caelestī*, with the subjunctive; Lewis & Short prints *oriuntur*. The example and the evidence keep the dictionary's wording and are marked (Lewis & Short). Should they be changed to the text?

### auspicium
No notes or proposals. verify3: clean.

### clēmentia
**Applied**
- climate: added the alternative term *caelī clēmentia* (classical; register "post-Augustan (Lewis & Short)"). Evidence: Luc. 8.366 *ēmollit gentēs clēmentia caelī* and Flor. 3.3.18 (both Lewis & Short). There is a comment, a new example (Plin. Ep. 5.6.5 *aestātis mīra clēmentia …*, worded as in the record air), and an L&S link under sources. Sense I in senses/clementia now has `concepts: ["climate"]`.
- senses/clementia, sense II example: the source is now "Cic. Lig. 6 (Lewis & Short s.v. *admīrābilis*)". The quotation comes from that article, not from *clēmentia*'s. In the record impressive it is already under its own word, so nothing changed there.

**Declined**: none.

**For Jack**
- compassionate (an adjective) has the noun *clēmentia* as an alternative, and *hūmānitās* too. Its `also` deliberately catches "compassion" and "mercy", and *clēmentia* already leads the record compassion. Should the nouns come out of compassionate under "the answer answers the headword"? I left them in, because the record seems built to collect them.

### cruentus
**Applied**
- senses/cruentus sense 3: the example is now word for word as L&S prints it: *ille (Achilles) ferōx bellōque cruentior ipsō* (English adjusted).
- senses/cruentus sense 2: new example *illum cruentissimum Rōmānō nōminī diem*, "that day, bloodiest of all for the Roman name", Vell. 2.52.3. I checked it in the Latin Library text: it has the dative *nōminī*, the passage is in the accusative, and it is §3, not §2. L&S's *cruentissimus Rōmānō nōmine diēs* is a tidied nominative. Note: verify3 will list this example because it quotes the text and not L&S. That is deliberate, and it carries no L&S mark.
- bloody: the editor found nothing to change.

### forsitan
**Builder**: the shared example in confession-admission and forgive (Pont. Progymn. 1.4, *forsitan … faciet*) should not appear on *forsitan*'s page as a model. That construction is not Cicero's.

### idcircō
**Applied**
- therefore: the *idcircō* grammar line is now "adverb: usually answered by quod, quia, quoniam, sī, ut, or nē" (L&S: the correlative use is the most frequent, the bare use rare). Added a correlative citation as the first evidence: Cic. Lael. 32 *quia nātūra mūtārī nōn potest, idcircō vērae amīcitiae sempiternae sunt* (Lewis & Short).

### interior
**Applied**
- inland: the interior term gets the grammar line that internal has ("adjective, comparative in form; genitive interiōris"). It also gets classical evidence before Traupman: Cic. Imp. Pomp. 22 *nātiōnēs* (interiōrēs), and Liv. 42.39.1 *in interiōra rēgnī sē recēpit* (both Lewis & Short).
- internal: the comment's evidence for the neuter plural *interiōra* now leads with Cic. Att. 4.3.3 *interiōra aedium*, beside Vulg. Jon. 1.5.

**Declined**
- Writing the dictionary form as "interior, interius, interiōris". Every comparative in the lexicon is written "-ior, -ius" (melior, superior, prior, exterior …), and the genitive goes in the grammar line, which inland now has.
- "One of the Traupman page numbers is probably wrong": both are right. Traupman prints the phrase on p. 204 (the chapter) and on p. 333 (the vocabulary), and "interior adj" on p. 334.

### liquidus
**Applied**
- liquid: the gloss of the term *liquidus* is now "liquid (adjective); as a noun, liquidum, a liquid". Added evidence for the noun: Hor. S. 1.1.54 *tibi sī sit opus liquidī nōn amplius urnā* and Ov. Met. 5.454 *cum liquidō mixtā polentā* (both Lewis & Short).
- liquid: removed the example Liv. 22.6.9 *tum liquidā jam lūce*. It shows the sense "clear (of light)", and it remains the example of that sense in senses/liquidus.

### molestus
**Applied**
- annoy: Cic. Att. 1.12.3 *quod tē molestē ferre certō sciō* is verified in the Latin Library text of Att. 1.12 (the Clodius passage). The wrong attribution "(Lewis & Short s.v. molestus)" is removed.

### pālus, praetōrius
No notes or proposals. verify3: clean.

### rādīx
**Applied**
- radish: added the alternative *rādīx, rādīcis f.* ("a root; an edible root, a radish"). Evidence: Ov. Met. 8.666 *intibaque et rādīx et lactis massa coāctī* (checked in the Latin Library text), plus Hor. S. 2.8.8 and Pall. 1.35.5 (Lewis & Short). It has a comment and an example, Hor. S. 2.8.7–9 *ācria circum rāpula, lactūcae, rādīcēs, quālia lassum pervellunt stomachum* (checked in the text), and an L&S link. Sense I.2 in senses/radix now has `concepts: ["radish"]`.
- root: the comment now says "of the tongue or of a feather", not "of a hair" (L&S *plūmae*, Ov. M. 2.583). Its last sentence now says that Cicero uses *rādīcēs* figuratively too (Off. 2.43; Tusc. 3.13), with *fōns*/*orīgō* for the source of a matter. In the evidence, the figurative Off. 2.43 is replaced by the literal Caes. BG 6.27.4 *arborēs ab rādīcibus subruere* (Lewis & Short).

**For Jack**
- radish is led by *rādīcula* (Traupman 72). L&S gives *rādīcula* only as "a small kind of radish" (Columella, Celsus), while Horace and Ovid call the radish plainly *rādīx*. Should *rādīx* lead?

### secūris
**Applied**
- axe: the term had no evidence. Added Cato Agr. 10.3 (Lewis & Short), Plaut. Ps. 158 *tē cum secūrī caudicālī praeficiō prōvinciae* (as in the record chop-wood), and Verg. A. 6.180 *sonat icta secūribus īlex* (checked in the text).
- The second note (the joke in Ps. 158) needs no change.

### tabella
**Applied**
- senses/tabella sense 5: the example is now word for word as L&S prints it: *ea (exhedria) volēbam tabellīs ōrnāre*, "I wanted to decorate them (the sitting rooms) with pictures".
- writing-tablet: the domain was "vectura" (travel and transport), with also_under schola. It is now "schola", and also_under is removed. The post records (envelope, stamp, post office) are under urbs, so there was no "post" reason for vectura.
- tax: "Cic. Man." becomes "Cic. Imp. Pomp." in its four places (evidence, comment, example, sources line), to match the 45 other records.

**Declined**
- The note that sense I's modern concepts (cards, menu, toolbar) are stretches of "small board". It is a remark on the filing, and nothing needs fixing.

**For Jack**
- notepad also has the domain "vectura". It was not in my notes, so I left it alone. It probably needs the same move as writing-tablet.

### vigilia
**Applied**
- i-cant-sleep: added the alternative *vigilia, vigiliae f.* (the form the lexicon uses in shift-work), glossed "wakefulness, lying awake; in the plural, sleepless or late nights". Evidence: Cic. Tusc. 4.44 *cui nōn sunt audītae Dēmosthenis vigiliae?* (checked in the Latin Library text) and Cels. 1 init. *corporum rōbora nocturnā vigiliā minuere* (Lewis & Short). It has a comment, the Tusculan line as an example, and an L&S link. Sense I.A in senses/vigilia now has `concepts: ["i-cant-sleep"]`.

**Declined**
- The proposal's plural-only form "vigiliae, vigiliārum f. pl.". I used the lexicon's existing dictionary form, and the gloss explains the plural. The proposal's Verr. 2.3.31 is not under I.A in L&S. It is already the example in the sense table.

### Builder
- forsitan: the Pontanus example (*forsitan … faciet*, from confession-admission and forgive) should not be taken onto *forsitan*'s page as a model of the word.

### Group D

## Group D: what was done with the sense-table notes (2 December 2026)

Words: agger, blandus, concordia, cubiculum, gelidus, illūstris, intervallum, līs, mūtuus, palūs, prōlēs, rapidus, sērus, temere, viridis. None of the records I touched was `reviewed`, so no review state changed. `verify3.py` listed one example (sērus, sense 2, Gell. 11.7.3). It is word for word: the script drops the Greek *ὀψιμαθίαν*, which Lewis & Short prints in Beta Code. Build to /tmp/site-D passes. `consonantal_j.py --check` passes. `check_quantities.py` reports 0 unexplained, and `standing_notes.py` is clean.

### agger
**Applied**
- snow: new alternative term *agger niveus*, glossed "a snowdrift". Evidence: Verg. G. 3.354 *aggeribus niveīs īnfōrmis terra* (L&S s.v. *agger*) and Traupman 381. The Traupman phrase is now the term's evidence, so the example became the Vergil quotation. Added "snowdrift" to `also` and an L&S link for *agger*. Senses II.A → snow.
- causeway: the leading *agger* gloss now reads "a causeway (across marsh or low ground)". This matches its evidence (Tac. Ann. 1.61) and L&S II.B.4, which says *agger* alone for a road is later Latin.

### blandus
**Applied**
- flatter: added Cic. Lael. 95 *blandum amīcum ā vērō sēcernere* (L&S) before Traupman 316.
- flattery: added Cic. Phil. 7.26 *nē blandā aut supplicī ōrātiōne fallāmur* (L&S) before Traupman 152.
- basic, give, letter-alphabet: Hor. S. 1.1.25–26 now has one English rendering in all three records and in the senses table: "as coaxing teachers sometimes give children biscuits, so that they will want to learn their ABC".

### concordia
**Applied**
- harmony: the gloss was copied from L&S. It now reads "harmony, unity, agreement between people".

**Builder**
- L&S's second article *Concordia* (the goddess and the place names) has no term. No action is needed.

### cubiculum
**Applied**
- bedroom: the recommended *cubiculum* had no evidence. It now has Varr. LL 9.58 *cubiculum sī fenestram nōn habet, dīcitur caecum* (L&S s.v. *caecus*) and Cic. Verr. 2.3.56 (L&S).
- room: the gloss now gives the classical sense first: "a bedroom, a room to rest in; any room". Varro is added as evidence. The comment now says that classically it is a room for lying down or sleeping (L&S), and that using it for any room is modern (Traupman 125) and ours.

### gelidus
**Applied**
- cold: the bare "Lewis & Short s.v. gelidus" is replaced by Plin. Ep. 5.6.4 *caelum est hieme frīgidum et gelidum* and Cic. Cat. 1.31 *aquam gelidam bibere* (both L&S).

### illūstris
**Applied**
- bright-light: new alternative term *illūstris, illūstre*, glossed "full of light, well-lit (of a house, a room, a star)". Evidence: Cic. N.D. 2.95 *habitāre bonīs et illūstribus domiciliīs* and Varr. RR 3.5.5 *ōstiō et lūmine illūstriōre* (both L&S). Added an L&S link. Senses I → bright-light.
- famous: new alternative term *illūstris, illūstre*, glossed "distinguished, eminent (of people)". Evidence: Caes. BG 7.32.4 *flōrēns et illūstris adulēscēns* and Cic. Brut. 74 (both L&S). It has a short comment and an L&S link. Senses II.B → famous.
- distinguished: the gloss "bright; distinguished, famous" is now "distinguished, famous".
- compatriot (found along the way): the record had *Sōlōnis* in three places. L&S has *Sŏlon, ōnis* (Greek Σόλων), so it is now *Solōnis*.

### intervallum
**Applied**
- distance: the comment credited *ex intervallō* "from a distance" to "Liv.". L&S's reference for it is "Liv. 48, 44, 8", which cannot be right, so the comment now credits it to Lewis & Short.

**For Jack**
- Is there a real classical source for *ex intervallō* "from a distance"? No text was available here to search. The same phrase is solid for time: Quint. 11.2.5 and Liv. 3.38 have *tantō ex intervallō* (L&S).

**Builder / no action**
- The table puts Cic. Fam. 15.14.2 under the time sense (L&S files it under "pause"), and gives sections for de Or. 3.185 and Agr. 2.89. Both are only for information.

### līs
Nothing to do.

### mūtuus
**Applied**
- mutual: new alternative saying *Mūtuum fit.*, glossed "the feeling is mutual, I feel the same", register *vōx cōmica: Plaut.* Evidence: Plaut. Mil. 4.6.38 *ut amōre perdita est haec misera! — Mūtuum fit.* (L&S). The comment adds *mūtuum facere* (Trin. 2.4.37, L&S). Senses II (comedy) → mutual.
- mutual: removed "shared (mutual)" from `also`. Neither *mūtuus* nor *mūtuō* means shared (L&S II).
- lend: added the alternative *pecūniam mūtuam dare* "lend money". Evidence: Cic. Att. 11.3.3, as the loan record has it, and Cic. Agr. 2.83 *mūtuum frūmentum dare* (L&S s.v. *mūtuus*). Added "loan" to related and an L&S link. Found along the way: *commodō* lacked its perfect and supine, so it is now *commodō, commodāre, commodāvī, commodātum*. It also has evidence, Cic. Off. 1.51 (L&S), and a comment on L&S's distinction between *commodāre* and *mūtuum dare*. Senses I → lend.

**For Jack**
- Plaut. Mil. 4.6.38 is cited only by L&S's act and scene. It is roughly line 1238 in Leo, but I had no text to confirm the line.

### palūs
**Applied**
- swamp: added Caes. BG 2.9 *palūs erat nōn magna inter nostrum atque hostium exercitum* (L&S) before Traupman 206.

**Declined**
- Cic. Phil. 5.7 *palūdēs siccāre*: it is not in L&S's article on *palūs*, so I could not check it.

### prōlēs
**Applied**
- offspring: added Cic. Rep. 6.23 *prōlēs illa futūrōrum hominum* (L&S) as evidence. A new comment says the word is mostly poetic, but Cicero uses it in prose in the *Republic* (2.40, 6.23) and Sallust in the *Histories* (L&S). The register label stays as it was.

### rapidus
**Applied**
- fast-quick: the evidence "Lewis & Short: of waters, winds, and fire" is replaced by Caes. BC 1.50 *flūmen*, Hor. S. 1.10.62 *amnis* (both L&S), and the torrent record's Verg. A. 2.305–306. The register now reads "frequent in the poets (Verg., Ov.); in prose of rivers (Caes.)". L&S calls this sense the main classical one.

**For Jack**
- In the senses table, Liv. 22.12.12 (*rapidus in cōnsiliīs*): L&S gives only "22, 12 fin.". The section number needs an edition to confirm.

**Builder / no action**
- The "scorching" sense has no example, because L&S gives only bare nouns.

### sērus
**Applied**
- late-at-night: new alternative term *sērā nocte*, with evidence Liv. 1.57.9 and Prop. 1.3.10 (L&S s.v. *sērus*) and an L&S link. `check_quantities` confused it with L&S's *sĕra* "bar"; a line in `data/quantity-exceptions.json` now says so. Senses I → late-at-night.
- late: the *sērus* term now has Cic. Fam. 2.7.1 *sēra grātulātiō* and Quint. 12.6.3 *incipere jam sērum est* (both L&S) before Traupman. Added the full Quint. 12.6.3 sentence as an example of "too late". Removed the duplicate L&S *serus* link on logeion.org.
- Senses table: the Quint. 12.6.3 example now has L&S's comma after *dēlīberāmus*.

**Declined**
- Putting Prudentius's *sērum est cubīle spernere* under late: Quintilian is the classical instance and now serves.

### temere
**Applied**
- rashly (new record, adverb, verba): *temere* is the recommended term, glossed "rashly, without thinking". It carries the short-*e* note copied from random (de Vaan 609). Evidence: Cic. Off. 1.103 and Caes. ap. Cic. Att. 10.8B.1 (both L&S). The comment warns that *nōn temere* means "hardly ever". Examples: Ter. And. 204–205 *nē temere faciās* (copied from warn), Caes. ap. Cic. Att. 10.8B.1 (L&S), and Cato Agr. 1.4 (copied from system). Related: rashness, foolhardy, imprudent, random, warn. Senses I.B/I.C → rashly.
- not-for-nothing (new record, phrase, sermo): *nōn temere est* is the recommended term, often with *quod* and the indicative. Evidence: Plaut. Aul. 624, Ter. Heaut. 4.1.7 and Eun. 2.2.59 (L&S). The comment names *haud temere est* (Ennius, Verg. A. 9.375, Livy). The example is Plaut. Aul. 624–625, copied from croak-raven. Senses II.A → not-for-nothing.

**Declined**
- random: no second example from Cato, since that sense now has its own record, rashly.

**For Jack**
- bell and ring-bell print Plaut. Trin. 1004 as *tinnit*. L&S has *tinniit* (Trin. 4.2.162). The edition decides which is right.

### viridis
**Applied**
- hale (new record, adjective, corpus): *viridis, viride* is the recommended term, glossed "hale, still vigorous (of an old person)". Evidence: Plin. Ep. 7.24.1 *ūsque ad novissimam valētūdinem viridis* and Sen. Ep. 66.1 *senex, sed mehercule viridis animō ac vigēns* (both L&S). The alternative *viridis senectūs* "a hale old age" cites Verg. A. 6.304 and Col. praef. 12 by reference only (L&S). The two L&S quotations are the examples. Related: old-of-people, old-age, health, green. Senses II → hale.
- green: added Cic. Leg. 1.15 *viridis opācaque rīpa* and Cic. Verr. 2.3.47 *collēs nitidissimī viridissimīque* (both L&S) before Traupman.

**Declined**
- Quoting Vergil's line (*crūda deō viridisque senectūs*): L&S prints only the reference, and the proposal quoted it from memory. Verg. A. 6.304 is cited without the words.

**For Jack**
- Fresh cheese, *cāseus viridis* (Col. 7.8.1): L&S gives only the bare word. Columella's text needs checking before a record is made.

### Builder
- concordia: the second L&S article (*Concordia*, the goddess and the places) has no term, so its page should not take examples or senses from it.
- intervallum: no page-pickup notes.

### Group E

## Group E: records applied (2 December 2026)

Build: `python3 scripts/build.py --out /tmp/site-E` passes (17,970 files). `consonantal_j.py --check` passes, and `check_quantities.py` reports 0 unexplained. `verify3.py` flagged no example for any of the fifteen words. Nothing was committed. Passages marked "read in a text" were read in the Perseus canonical-latinLit texts (a sparse clone in /tmp/E-dl).

### alioqui
- **applied**
  - new record **otherwise-in-other-respects** ("otherwise", sense "in other respects, apart from that"). *cēterum* is the recommended term: it is the word of good prose for this sense (L&S *cēterus* II.A.1). Its evidence is Cic. Q. Fr. 2.12.1, read in Perseus, which prints *praeter quam*, and Liv. 1.24.3 (L&S). *aliōquī (aliōquīn)* is an alternative, with Liv. 37.46 and 30.29.10 (L&S). The examples are Q. Fr. 2.12.1, Liv. 37.46, and Hor. Ep. 1.10.50 *cētera laetus* (L&S s.v. *cēterus*).
  - otherwise: the gloss of the *aliōquī* term is narrowed to "otherwise, or else". Its grammar line "first in its clause" is now true for the record's own sense, as the editor's note asked. The comment points to the new record, and the new record is added to `related`.
  - alioqui table: sense I's `concepts` is now otherwise-in-other-respects in place of otherwise.
- **declined**: none
- **for Jack**: whether *cēterum* should lead the new entry ahead of the proposed *aliōquī*. I put it first because Cicero does not use *aliōquī*.

### calidus
- **applied**
  - new record **hot-water**: *calida (calda), calidae f.* (L&S I.B.1). Evidence is Tac. G. 22 and Sen. Ep. 77.9, both read in Perseus at the places Lewis & Short gives. The examples are Tac. G. 22 and Cels. 6.8, copied from bathe-sore-limb. The table's sense I.B.1 now has `concepts: ["hot-water"]`.
  - hot: the *calidus* term gains Cic. N.D. 2.23 *omne quod est calidum et igneum* (L&S).
  - warm-clothes: I read the passage in Leo's text. It runs over two lines (687 *pallium*, 688 *malacum et calidum*), so the evidence now reads "Plaut. Mil. 687–688: *pallium malacum et calidum*", and a source line *Miles gloriosus* 687–688 was added.
- **declined**: none · **for Jack**: none

### conjuratio
- **applied**: none
- **declined**: the Off. 3.44 *sint … sint* note. Perseus (Miller) reads *sint … sint*. The example carries no L&S mark, so it is right as it stands.
- **for Jack**: one style for Sallust's *Catiline*. The records use "Sall. C." about 36 times and "Sall. Cat." about 64 times.

### decimus
- **applied**: tenth gains Caes. BG 1.42.5 *legiōnis decimae* and Cic. Fam. 7.26.1 *cum decimum jam diem graviter ex intestīnīs labōrārem*, beside Traupman. Both are copied from the legion, suffer-from, and guts-intestines records.
- **declined**: an entry for the praenomen *Decimus* and the goddess *Decima*. They are proper names and not wanted here.
- **for Jack**: none

### gener
- **applied**: son-in-law gains Cic. Off. 1.129 *cum socerīs generī nōn lavantur* (L&S) as evidence and as an example, and Catull. 72.3–4 as a second example, copied from the love record.
- **declined**: *gener* as a term of brother-in-law (L&S II.B, Nepos and Justin). It is too rare, as the drafter said.
- **for Jack**: none

### iners
- **applied**: lazy. The gloss of *iners* is now "idle, sluggish, inactive", and the comment adds that its first sense is "unskilled, inept".
- **declined**: none
- **for Jack**: Ter. And. 608 is in the record's evidence. I read it in Perseus, and the line is right, but there *tam iners, tam nūllī cōnsilī* means "so helpless, so lacking in sense". That is L&S's sense I, not "lazy". Keep it, or drop it from the evidence (and its source line)?

### irritus
- **applied**: fail. "Liv. 2.6 (L&S): *spēs ad irritum cadēns*" is L&S's paraphrase. I replaced it with the text as read: "Liv. 2.6.1: *incēnsus Tarquinius nōn dolōre sōlum tantae ad inritum cadentis speī*". This keeps the edition's *inritum*. I also added a source line "Livy 2.6.1."
- **declined**: no record for the homograph *irrītus, -ūs* (a dog's snarl). I also added no *irritus redīre* under empty-not-full: the drafter did not propose it, and *inānis* and *vacuus* answer that record.
- **for Jack**: none

### locuples
- **applied**: trustworthy. The *locuplēs* term's gloss is now "reliable, sound (of a witness, an authority, or a guarantor)", and it gains Cic. Off. 3.10 and Div. 2.119 (both L&S). Another agent is editing the same record and added *fidēlis* in the same run; I changed only my lines.
- **declined**: the rich note. I read Plaut. Trin. 565 in Leo's text, and the line stands as the record has it.
- **for Jack**: none

### navigium
- **applied**: in-the-same-boat gains Liv. 44.22.12 *quī in eōdem velut nāvigiō participēs sunt perīculī* as an example. I found the section in the Perseus text. A source line for Livy and a Lewis & Short link for *navigium* were added. It went in as an example only, so the table is unchanged.
- **declined**: none · **for Jack**: none

### patientia
- **applied**: patience gains "endurance" in `also`.
- **declined**: "stamina". The word means physical capacity, which is closer to *vīrēs* and *dūrāre* (toughen-up) than to *patientia*.
- **for Jack**: none

### pronus
- **applied**
  - new record **prone-to** ("prone to", sense "inclined to, apt to"). *prōclīvis, prōclīve* leads: Lewis & Short calls it "freq. and class." in this sense. Its evidence is Ter. And. 77–78, read in the text, and Cic. Tusc. 4.81 (L&S). *prōnus* is an alternative, with Cic. Rep. 2.47 and Hor. Ep. 1.18.10 (L&S). The examples are And. 77–78 and Hor. Ep. 1.18.10.
  - prone gains `related` prone-to. The pronus table's sense II.A gains prone-to.
- **declined**: the gay note and the Caes. BG 4.17 / Liv. 21.28 notes are information only, and nothing uses those citations.
- **for Jack**: whether *prōclīvis* or *prōnus* should lead the new entry.

### remus
- **applied**: oar. The *rēmus* term gains Cic. de Or. 1.153 (L&S) and Caes. BG 3.14.6 *nāvigiō rēmīs incitātō*, read in the text: L&S's *rēmīs nāvem incitāre* is not Caesar's wording. The Lewis & Short link now goes to logeion.uchicago.edu.
- **declined**: none · **for Jack**: none

### servitium
- **applied**: slave. The *servitium* term's gloss is now "slavery, servitude; the slaves as a body".
- **declined**: none · **for Jack**: none

### urbanus
- **applied**
  - polite: new alternative term *urbānus, urbāna, urbānum*, "polished, well-mannered, refined (of a person)", with Cic. Fam. 3.8.3 (L&S) and a Lewis & Short link.
  - witty: new alternative term *urbānus*, "witty, clever with words", with Cic. Cael. 36 and Hor. S. 1.4.90 (L&S). Plin. Ep. 4.25.3 *in senātū dicāx et urbānus et bellus* (L&S) was added as an example, with a Lewis & Short link.
  - urban: `also` gains "city dweller", "townsman", and "townspeople". The *urbānus* term's comment now gives the noun use, *omnēs urbānī, rūsticī* (Cic. Fin. 2.77, L&S).
  - urbanus table: II.A.1 gains polite, and II.A.2.b gains witty.
- **declined**: none · **for Jack**: none

### vitis
- **applied**: none
- **declined**: none
- **for Jack**: an example for the centurion's staff (II.A.2). Lewis & Short gives references only, so under the table rule it can have none. If you want one, Tac. Ann. 1.23 (read in Perseus) has *quia frāctā vīte in tergō mīlitis alteram clārā vōce ac rūrsus aliam poscēbat*, "because when he had broken his staff on a soldier's back he would loudly call for another, and then another".

### builder
- gener: the examples in charge-accusation (Plaut. Amph. 820 *nostrō generī nōn decet*) and pet-food (Col. 7.12.10 *utrīque generī*) have *generī* from *genus*, not *gener*. The *gener* page should not pick them up.

### Group F

## Group F: records applied (2 December 2026)

Build: `python3 scripts/build.py --out /tmp/site-F` passes (17,970 files). `consonantal_j.py --check` passes, and `check_quantities.py` reports 0 unexplained. Nothing was committed. Passages marked "read in the text" were read in the Perseus canonical-latinLit texts, fetched raw from GitHub. None of the records I changed was reviewed, so no review state was reset.

`verify3.py` still lists three examples. In each case I read the passage in the text and quote the edition, not Lewis & Short's version, which has its own glosses in brackets or a different word order. They are gladiator (Phil. 5.32), retro (Quint. 11.3.15), and severus (Brut. 117); details are under each word.

### ardor
- **applied**
  - ardour: added the literal sense's evidence, Cic. N.D. 2.41 *ārdor caelestis, quī aethēr vel caelum nōminātur* (L&S).
- **declined (no change needed)**
  - The Balb. 49 example is correct: *ille imperātōrius ārdor oculōrum* is § 49 in the Perseus text (Clark).
  - Cat. 3.18 (*ardōremque caelī*) is confirmed as the section. No change was needed, since nothing cites it.
- **for Jack**: none

### captivus
- **applied**: none
- **declined**: both notes say that the record (prisoner-jail) is right, or that L&S has no example to give.
- **for Jack**: none

### consensus
- **applied**
  - New record **consensus** (noun): *cōnsēnsus, cōnsēnsūs m.*, recommended. Evidence: Cic. Tusc. 1.35 (read in the text) and Caes. BG 1.30 *ex commūnī cōnsēnsū* (L&S). Example: Tusc. 1.35. It is linked from agree and unanimously.
  - unanimously: new alternative term *omnium cōnsēnsū*. Evidence: Cic. de Or. 3.3 *omnium cōnsēnsū sīc esse tum jūdicātum* (read in the text; L&S s.v. *cōnstō* drops *tum*). The comment gives *ex commūnī cōnsēnsū*. Added an L&S link and the related link.
  - Sense table: consensus is added to sense I.A, and unanimously to I.A.b.
- **declined**
  - I gave the unanimously term no example. L&S's Livy for this phrase is a misquotation: L&S s.v. *bellum* prints Liv. 4.55.7 *bellum omnium cōnsēnsū apparārī*, but the text reads *omnium ordinum cōnsēnsū*. L&S's 3.35.7 *inpingunt* is *injungunt* in the text.
  - The homograph note and the thin division I.B need no action.
- **for Jack**: agree still lists the noun *cōnsēnsus* as an alternative term under a verb headword. The editor suggests that consensus should now carry it alone, with agree keeping only the cross-reference. I left it in agree, since taking out a term is your call.

### dedecus
- **applied**
  - disgrace: *dēdecus* gains Sall. C. 20.9 *vītam per dēdecus āmittere* and Cic. Fin. 1.47 *in dēdecora incurrunt* (both L&S), beside Traupman.
  - grand: in both the *amplus* evidence and the example, Off. 1.139 now reads *ampla domus dēdecorī saepe dominō fit, sī est in eā sōlitūdō*, marked "(Lewis & Short s.v. *sōlitūdō*)". The English now reads "…is often a disgrace…". *saepe* is confirmed in the Perseus text (Miller).
- **declined**: none · **for Jack**: none

### gladiator
- **applied**
  - gladiator: the gloss, which was L&S's wording, is now "a gladiator, one who fought with weapons in the arena". A comment now covers the plural as the show: *gladiātōrēs dare, ēdere* (Suet. Aug. 45; Tac. A. 1.76), *locum gladiātōribus dare* (Att. 2.1.5), and *gladiātōribus* "at the games" (Att. 2.19.3). The Atticus passages were read in the text.
  - gladiator table: Phil. 5.32 matches the text word for word. L&S's own "(i. e. Antonii)" is rightly left out, so the source is now "Cic. Phil. 5.32" without the L&S mark.
- **declined**: none
- **for Jack**: the second prologue of the Hecyra is cited three ways across the records ("prol. alt. 39", "prol. 4", and plain line numbers, as in the table's "Hec. 39–40", which is right in Parry). Should one style be chosen for all of them?

### infinitus
- **applied**
  - New record **endless** (adjective):
    - *īnfīnītus, īnfīnīta, īnfīnītum*, recommended. Evidence: Cic. de Or. 1.1 *īnfīnītus forēnsium rērum labor* and Balb. 62 *quibus īnfīnītum sit odium*, both read in the text. The de Or. 1.1 sentence is the example.
    - *sine fīne*, alternative. Evidence: Verg. A. 1.279 and Ov. M. 2.387 (L&S s.v. *fīnis*).
  - countless: new alternative term *īnfīnītus* (the editor's third note). Evidence: Cic. Off. 1.52 and Tusc. 2.6 (*multitūdō īnfīnīta*), both read in the text, with a comment that it goes with *multitūdō* or *numerus*.
  - Sense table: endless is added to senses I and II.A, and countless to II.B.
- **declined**
  - II.C.1 has no example to give, since L&S has only bare words.
  - The examples of senses I and II.A come from records and verify, so they need no action.
- **for Jack**: none

### latro
- **applied**
  - thief: *latrō* gains Cic. Mil. 55 *nōn semper viātor ā latrōne, nōn numquam etiam latrō ā viātōre occīditur* (§ 55, read in the text).
- **declined**: the notes on the homographs and the quantity of *a* need no action.
- **for Jack**: none

### lucrum
- **applied**
  - profit: the example *lucrum facere* "Plaut. Capt. 2.2.77" was L&S's gloss, not Plautus's words, and duplicated the Capt. 327 example. I replaced it with Plaut. Pers. 503 *ego valeō rēctē et rem gerō et faciō lucrum* (Leo, read in the text; L&S's Pers. 4.3.34).
- **declined**: the note on Hor. C. 1.9.14 (*fors*/*sors*) itself says the record is right.
- **for Jack**: none

### nervus
- **applied**
  - New record **string-instrument** ("string", of a musical instrument):
    - *nervus, nervī m.*, recommended. Evidence: Cic. de Or. 3.216 *ut nervī in fidibus* and Rosc. Am. 134 *cantū vōcum et nervōrum et tībiārum*, both read in the text, plus M-O s.v. string (of musical instrument).
    - *chorda, chordae f.*, alternative. Evidence: de Or. 3.216 *vōcēs ut chordae sunt intentae* (L&S has 3.214, but the text has § 216) and Phaedr. App. 14.2.
    - Example: de Or. 3.216.
  - effort: new alternative term *omnibus nervīs contendere*. Evidence: Cic. Verr. 2.3.130 (read in the text) and Verr. 1.35 (L&S). New example: Ter. Eun. 2.3.20 *digna rēs est ubi tū nervōs intendās tuōs* (L&S). Added an L&S link for *nervus*, and removed a repeated line "Lewis & Short: opera" from the sources.
  - refund: the English of Curc. 717–718 now reads "lying in the stocks", not "in chains".
  - Sense table: string-instrument is added to sense I.B.2, and effort to II.A.
- **declined**: the puppet note says the example is filed correctly.
- **for Jack**: Eun. 311 is the line in Parry. I cited L&S's act and scene because Parry's numbering can run one off the Oxford text.

### pignus
- **applied**: none
- **declined**
  - security-pledge: the two references do agree. The evidence quotes only *ager oppositust pignorī*, which stands in line 661 (661b in Perseus), and the example runs on into line 662.
  - II.A and II.B.1 were not proposed.
- **for Jack**: none

### prudens
- **applied**
  - knowledge-awareness: new alternative term *prūdēns et sciēns* ("knowingly, with one's eyes open"). Evidence: Cic. Fam. 6.6.6 (read in the text) and Ter. Eun. 1.1.27 (L&S). The Fam. 6.6.6 sentence is the example. Added "with my eyes open" to `also`, and an L&S link.
  - wise: the *prūdēns* term gains Cic. Or. 18 *vir nātūrā peracūtus et prūdēns* (read in the text) as its first evidence. Lael. 6 stays, since the gloss also says "experienced".
  - Sense table: knowledge-awareness is added to sense II.A.2.b.
- **declined**: the forms note needs no action.
- **for Jack**: none

### retro
- **applied**
  - New record **backwards** (adverb, of movement):
    - *retrō*, recommended. Evidence: Cic. Fin. 5.35 (read in the text) and Liv. 30.10 (L&S).
    - *retrōrsum*, alternative. Evidence: Hor. Ep. 1.1.75 (L&S s.v. *retrōversus*).
    - *pedem referre*, alternative ("step back"). Evidence: Caes. BG 1.25.5, quoted from the text with a gap. L&S's shortened wording was not used.
    - Example: Fin. 5.35.
  - reverse: took "backwards" out of `also`, and added backwards to `related`.
  - retro table, II.B: the example now reads as in the text, *ab īmā ad summam ac retrō sunt multī gradūs* (Quint. 11.3.15). L&S has *(vōce)* and *multī sunt*.
  - Sense table: backwards is added to sense I.a.
- **declined**: none
- **for Jack**: reverse still has the term *retrō* glossed "backwards, in reverse (of movement)", with Traupman's *retrō agere* for a car. The editor suggests regearing it to L&S II.B ("the other way round", Quint. 5.10.74 *idem retrō*, confirmed in the text) or moving the movement sense to backwards. Which do you prefer?

### severus
- **applied**
  - treatment-people: the evidence and the example are now cited as Att. 10.12.3 without the L&S mark. The full sentence *Quīntum fīlium sevērius adhibēbō* is in the text at § 3.
  - severus table: the Brut. 117 example now quotes the text, *Q. Aelius Tūberō … nūllō in ōrātōrum numerō, sed vītā sevērus*, with the English to match. L&S prints *Tubero (Stoicus) vitā severus*.
- **declined**: notes 1 and 3 are for the builder or need no action.
- **for Jack**: `data/senses/adhibeo.json`, which is not mine, still cites the Atticus example as "Cic. Att. 10.12 (Lewis & Short)" and could take "10.12.3".

### utrimque
- **applied**
  - either: new alternative term *utrimque* ("on either side, on both sides; at both ends"). Evidence: Caes. BG 4.17.6 *bīnīs utrimque fībulīs ab extrēmā parte distinēbantur* (read in the text) and Quint. 1.1.27. The comment cites Liv. 29.32.4 (L&S). Added an L&S link.
  - Sense table: either is added to sense I.
- **declined**: to-and-fro keeps "on both sides" in `also`. Its gloss and the example Cic. Rep. 6.9 (*multīs verbīs ultrō citrōque habitīs*, "after much talk on both sides") use the phrase of an exchange, so it is not wrong there.
- **for Jack**: none

### builder
- severus: the word page should not pick up *sēvērunt* (perfect of *serō*) from the sow record.
- severus: the word page should not pick up the *persevērō* terms and examples (continue, determination, dont-give-up, anyone-whoever, as-in-the-way-that).

### Group G

## Group G: records applied (2 December 2026)

Build: `python3 scripts/build.py --out /tmp/site-G` passes (17,966 files). `consonantal_j.py --check` passes. `check_quantities.py` reports nothing in the files touched here. After the fixes, `verify3.py` finds nothing for any of the words. It listed two *continuō* examples, but both are word for word in Lewis & Short s.v. *continuus* (the tool looked under *continuō*), so they were left as they are. Nothing committed.

### arduus
- **applied**
  - steep: the *arduus* term had only Traupman 206. It now has Cic. de Or. 1.261 *ascēnsū ingrediēns arduō* (as the ramp record quotes it) and Varr. RR 1.18.4 *cōnfragōsus atque arduus clīvīs* (L&S) before Traupman. Added an L&S *arduus* link and a source line for *De oratore*.
- **declined**
  - difficult, Cic. Or. 33 with *Brūte*: the record does not mark the line as from L&S, so it needs no change.
  - Etymology: the table already follows de Vaan, and no record is affected.
- **for Jack**: none

### castus
- **applied**
  - chaste: the bare line "Lewis & Short s.v. castus" is replaced by Col. 9.14.3 *castus ab rēbus venereīs* (L&S), which shows sense II.A, sexual chastity.
- **declined**: none
- **for Jack**
  - sexual: Col. 9.14.3 is quoted there (not from L&S) as *veneriīs*, but L&S has *venereīs*. Which edition the record follows can't be checked here.

### continuo
- **applied**
  - necessary: new alternative term *nōn continuō*, "not necessarily, it does not follow (that)". Evidence: Cic. Rosc. Am. 94 (L&S s.v. *continuus*) and Cic. Fin. 2.24 (worded as in enjoy-your-meal). Comment: with a negative only, very frequent in Cicero. Rosc. Am. 94 is added as an example. "not necessarily" is added to `also`, plus an L&S *continuus* link. The table's sense 2 now links to necessary.
  - constant-continual: *continuē* had only Traupman 296. It now has Varr. LL 5.27 *flūmen quod fluit continuē* (as in flow), a comment that L&S gives only Varro and Nonius and takes it as ante- and post-classical, for *continenter*/*assiduē*, and a source line for Varro.
- **declined**
  - needle / put-into (Quint. 2.20.3): the note itself says no change is needed.
- **for Jack**: none

### equester
- **applied**
  - cavalry: added Caes. BG 2.8.2 (L&S) for the cavalry sense. Cic. Planc. 87 now reads "of the knights' order", which the gloss also covers.
- **declined**: none · **for Jack**: none

### hereditas
- **applied**
  - legacy (new record, sense "a bequest in a will", noun, domain pecunia): *lēgātum, lēgātī n.* recommended. Evidence: Cic. Att. 7.3.9 *Hortēnsiī lēgāta cognōvī* and Quint. 4.2.6 *lēgātum petō ex testāmentō* (L&S s.v. *lēgō*). The comment uses Cicero's definition (Top. 29) to set it against *hērēditās*. Example: Quint. 4.2.6. Related: inheritance, leave-in-a-will, will-testament, heir.
  - inheritance: "legacy" and "bequest" taken out of `also` and legacy added to related. leave-in-a-will: "legacy" taken out of `also` and legacy added to related. The hērēditās table is unchanged: this is not one of its senses.
- **declined**: none
- **for Jack**: whether the legacy record should exist at all. I wrote it from the editor's note, not from a proposal.

### inops
- **applied**
  - poor-needy: added Liv. 9.1.8 *nihil cum potentiōre jūris hūmānī relinquitur inopī* (L&S) as a prose citation.
- **declined**
  - powerless/"helpless" with *inops*: the note itself does not propose it (literary).
- **for Jack**
  - Publilius is cited three ways across the records ("Publ. I 6", "Publil. Sent. I 7", "Publil. I 42"; about 20 records). Making it uniform is a sweep, not a small fix. Which form should stand?

### latro-latrare
- **applied**
  - bark-dog: *lātrō, lātrāre* is now *lātrō, lātrāre, lātrāvī, lātrātum* (L&S, and the table's forms). Added Cic. Rosc. Am. 56 *sī canēs lātrent* and Hor. S. 1.2.128 *nē lātret canis* (L&S) before Traupman. Removed a repeated evidence line under *lātrātus* (a second, bare "Verg. G. 3.411 (Lewis & Short)").
- **declined**: none
- **for Jack**
  - New entry "rumble (of a hungry stomach)" with *stomachus lātrat*: left for you. The only instance is Horace's participle *lātrantem stomachum* (S. 2.2.17–18, already an example under stomach and soften). L&S files it under "demand vehemently", not as a stomach noise. A finite *stomachus lātrat* would be ours, built on one poetic line.
  - stomach and soften give the same Horace line two English versions ("soothe … nicely", "quiet … well enough"). Choosing one is a matter of taste.

### lucus
- **applied**
  - grove: the evidence line is marked (Lewis & Short) but read *saeptus*. It now reads *sēptus*, as L&S prints it (*saepiō (sēp-)*).
- **declined**
  - The homographs (the town; *lūcus, lūcūs*) need no action.
- **for Jack**
  - Liv. 24.3.4: if you would rather keep the Livy edition's spelling, the line needs checking against an edition and the L&S mark dropping.

### nix
- **applied**
  - snow: *nix* had only Traupman 136. It now has Cic. N.D. 1.24 *pars terrārum obriguit nive pruīnāque* (L&S) first. Another agent had already edited this record today (*agger niveus*), and that edit is untouched.
- **declined**
  - The Livy section number, and the note on which concepts the table lists: neither needs action.
- **for Jack**: none

### pinguis
- **applied**
  - fat-overweight: new alternative *pinguis, pingue*, "fat, plump, well-fed (of people and animals)". Evidence: Hor. Ep. 1.4.15 and Cic. Fat. 7 *pinguēs Thēbānī* (L&S). The comment covers *macer* and fattened animals. Hor. Ep. 1.4.15 is added as an example, plus an L&S link.
  - productivity: new alternative *pinguis, pingue*, "rich, fertile (of soil, a field, a garden)". Evidence: Col. 1.4 *ager* and Verg. G. 4.118 *hortus* (L&S). The comment mentions *fimō pinguī*. Added an L&S link.
  - greasy: *pinguis* had no evidence. It now has Hor. S. 2.4.65 *merum*, rich, oily wine, and Plin. NH 11.212 *pingue* n., fat, grease (L&S).
  - Table: I.A links to fat-overweight, and the soil sense (I.B.1) to productivity.
- **declined**
  - "Siout" in L&S II.B: a misprint in the dictionary. Nothing in the lexicon to fix.
- **for Jack**: none

### prudentia
- **applied**
  - Table, sense II: the example *prūdentia jūris pūblicī* added the head word, which L&S only implies (it prints *juris publici*, Cic. de Or. 1.256). Every citation in II is a bare genitive, so no usable example is left, and the example was removed.
- **declined**: none · **for Jack**: none

### rudis-rudis (noun) and rudis (adjective)
- **applied**
  - spatula: new alternative *rudis, rudis f.* (the form the sword record uses), "a stirring stick (in cooking)". Evidence: Cato Agr. 79 *versātō crēbrō duābus rudibus* (L&S). Comment: the plain word of which *rudicula* is the diminutive. *rudicula* had no evidence and now has Cato Agr. 95 *rudiculā agitātō crēbrō* (as in turn-down-the-heat) and Col. 12.46.3 *rudiculā ligneā peragitāre* (L&S). Cato Agr. 95 is added as an example, plus an L&S *rudis* link. The noun table's sense I links to spatula.
  - fry: Cato Agr. 79 is now translated "with two stirring sticks", not "with two spoons".
  - inexperienced: new alternative *rudis, rude*, "untrained, new to, unversed in", with the grammar "+ genitive, or in + ablative". Evidence: Cic. Fl. 16 *imperītī hominēs rērum omnium rudēs ignārīque* and Cic. de Or. 1.40 *in jūre cīvīlī* (L&S). Comment on *rudis Graecārum litterārum*, *rudis in rē pūblicā*. Cic. Fl. 16 is added as an example.
  - The adjective's table is copied from `pending-13/rudis.json` to `data/senses/rudis.json`. Its `forms` is "rudis, rude", the same as the term, and its sense 3 links to inexperienced. The build accepts it: `l/rudis.html` shows both words apart. The pending copy is left where it was.
- **declined**
  - The note on Livy 26.51 and the variant *sudibus*: the example is from 26.51 itself, so nothing to change.
- **for Jack**
  - Word families: with the adjective now a term, `family_sample.py --word rudis` joins the noun *rudis, rudis f.* (and *rudicula*) to the adjective as "the adjective as a noun". L&S gives the noun no etymology and keeps it in a separate article, and de Vaan treats only the adjective. They are now kept `apart` in `data/families.json`, with *rudicula* on the noun's side.
  - Cic. Fl. vs Cic. Flacc.: the records use both (36 against 19). The new table keeps the drafter's "Flacc.", and the record uses "Fl.".

### siccus
- **applied**
  - dry-adjective: *siccus* had no gloss or evidence. It now has the gloss "dry, not wet", Cato Agr. 117 *manibus siccīs* (as in with-tool), and Quint. 2.4.8 *siccum et sine ūmōre ūllō solum* (L&S). The comment gives L&S's remark ("mostly poet. and in post-Aug. prose; cf. aridus") and notes that Cato's prose uses the word. The order *siccus*, *āridus* is kept.
- **declined**
  - cough: *tussis sicca* in Celsus is not verified (L&S cites no words), so no term.
  - sober: *siccus* as Horace's and Plautus's word for "sober" is figurative and literary, and L&S gives the Cicero passages without text, so I did not add it.
- **for Jack**: none

### vadum
- **applied**
  - home-and-dry: new alternative *in vadō esse*, "be in the shallows: be safe now, be out of the woods", register *vōx cōmica: Plaut., Ter.* Evidence: Ter. And. 5.2.4 *omnis rēs est jam in vadō* and Plaut. Aul. 4.10.73 (L&S s.v. *vadum*). Ter. And. 5.2.4 is added as an example, plus an L&S *vadum* link. The table's II.A links to home-and-dry.
  - escape: the Phaedrus example is now cited 4.9.10–12, not 11–12. The loci collection gives lines 10–12, with *tum vulpēcula* in line 10.
  - shallow: the bare "Lewis & Short s.v. vadum" is replaced by Liv. 26.45 *adeō nūdāverat vada* (as in here-and-there) and Caes. BG 2.9 *ibi vadīs repertīs partem suārum cōpiārum trānsdūcere cōnātī sunt* (L&S).
- **declined**
  - The English "shut-in water" / "stuck in the water" in escape and stuck: the note itself calls both acceptable, so they are unchanged.
- **for Jack**
  - Terence and Plautus are cited by L&S's act and scene (And. 5.2.4, Aul. 4.10.73). The line numbers of the play could not be checked here.

### builder
- Lines on page pickup: none of my words had any.


# The eleventh pass: 101 more nouns, adjectives, and adverbs

The next 101 words by frequency (*stēlla*, *piscis*, *lac*, *sāl*, *oleum*, *toga*, *jānua*, *rota*, *ovis*, *pāstor*, *vēr*, *theātrum*, …). The two *lacertus* (arm and lizard) and the two *secus* (adverb and noun) share one table each. The humour record now writes *sāl* with its long vowel, as the salt record does. In all: 154 changes applied, 37 proposals or notes declined, 29 points left for Jack, and 10 notes for the builder.

## For Jack

- **nympha**: The lexicon has no record for an insect's pupa or chrysalis, so `ours.py en` finds nothing for pupa, chrysalis, or cocoon. If one is wanted, Lewis &amp; Short's *chrȳsallis, chrȳsallidis* f. (Plin. 11.112, 11.117, of the butterfly) fits better than *nympha*, which Pliny uses of bees (11.71). This would be a new record, which is more than a small fix, so it was not made.
- **splendor**: Lewis &amp; Short prints the Asinaria line with *dare* s.v. *splendor* and with *darī* s.v. *bulla*. *Jussīne … darī* ("did I order these studs to be polished?") is the easier grammar and probably the editions' reading, but I could not check an edition here. The record and the table follow the *splendor* article (*dare*).
- **ambitus**: Sense II.C uses the example *relinque ambitum: tumida rēs est vāna, ventōsa*, which L&S cites as "Sen. Ep. 84" with no section. The drafter thinks it is 84.11, but I could not check that here because no Seneca text is available. It is left as "Sen. Ep. 84".
- **catena**: chain is filed under `vectura` (the bicycle chain). The main classical sense is a fetter or a dog's chain. A change of domain is your call.
- **mutus**: *illicō* vs *īlicō*: L&S prints *illico* in the mutus article but calls it "less correctly" under its own headword *īlicō*. I followed the brief and kept L&S's print. Say if quotations should take the house spelling *īlicō* instead.
- **mutus**: silent: the evidence line "Cic. post Red. 1.3: *mūtum forum, ēlinguem cūriam*" uses L&S's chapter-and-section reference. It should be rewritten as "Cic. Red. Sen. N", but I could not look up the section here.
- **mutus**: maimed: the example Plaut. Merc. 630 (*claudus caecus mūtus mancus dēbilis*) differs from L&S's text of the line (*mancus est, caecus, mutus*). This is an edition difference. Checking it needs Leo's text.
- **sal**: humour now writes *sāl, salis m.*, as salt does, and the stale line for `sal` in `data/families.json` is gone.
- **simplex**: The Sen. Ep. 49.12 sentence is still one of direct-frank's examples. It is about plain speech, which is arguably still in place there, so I left it.
- **stella**: The note `stella` (in star and starfish) says only "The house spelling." The drafter suggests Romance evidence for the long *ē* (French *étoile*, Italian *stella*, Spanish *estrella*; Meyer-Lübke, *REW*). REW cannot be read here, and de Vaan s.v. *stella* says nothing about the quantity, so I added nothing.
- **toga**: Cicero's Laelius is cited as both "Cic. Lael." and "Cic. Amic." across the records (about 138 and 131). Which form to standardise on is your choice.
- **nātūrālis**: Lewis & Short calls *mors necessāria* (Cic. Mil. 16) the classical phrase and Pliny's *mors nātūrālis* the later one. I could not read Mil. 16 here to see how the phrase is used, so I led with Pliny's clear phrase and labelled it classical (as the lexicon mostly labels the elder Pliny). Should *mors necessāria* lead, or should Pliny's phrase be marked post-classical?
- **trabs**: The better fix is to start the hinge quotation at *nexaeque* (Verg. A. 1.448–449). I had no text here to confirm line 448, so I only changed the English.
- **benevolentia**: Cicero's *De amicitia* is cited in the records as both "Cic. Amic." (about 131) and "Cic. Lael." (about 138). Lewis & Short writes Lael. Settling this means changing about 130 citations across many records, some of them reviewed, so it should be a single pass once you have chosen.
- **jānua**: lock-verb: is *occlūdō* (shut, close fast) the right lead word for "lock"? Lewis & Short gives "shut up", and its "locked" sense rests on Cic. de Or. 2.248 *nec obsignātum nec occlūsum*. The Most. 425 example (*clāvem cedo … occlūde ōstium*, rendered "lock") was left alone.
- **jānua**: The three copies of Aul. 89 differ in capitalisation (*abī … jam* in enter and go-away, *Abī … Jam* in lock-verb).
- **magnificus**: The sense table cites Plaut. Bacch. 4.9.42 (Lewis & Short), which is act, scene, and line. The line number in a modern edition (said to be about 966) could not be read here. The mark "(Lewis & Short)" makes it allowable as it stands.
- **radius**: Whether a school-geometry entry for "radius" is wanted at all. It is a marginal one.
- **tumidus**: bombastic: should *tumidus* lead? It is the critics' ordinary word (Livy, Quintilian, Pliny's letters, Gellius). *bullātus*, the current lead, rests on one line of Persius, which Lewis & Short also reads another way.
- **caelestis**: Should rainwater get a record of its own after all, led by *aqua pluvia* (Cic. Mur. 22, already evidence for *pluvius* under rain)? I did not make one.
- **frūmentārius**: 79 files in `data/concepts/` and `data/senses/` still write "B.G.", among them the table `data/senses/contendo.json`. I fixed only the records the note named.
- **ovis**: There is no record for a ram, only for a battering ram. If one is wanted: *ariēs, arietis m.*, with Varro's *ovis mās* at most a note.
- **rīsus**: Leo's line 582 has *nimis aegre risum contini*, with the old perfect *contini*. The record keeps Lewis & Short's *continuī* under Lewis & Short's reference. Cite it by Leo's line and text instead? Say if so.
- **concilium**: Fin. 2.77: Lewis & Short quotes it two ways. S.v. *coitus* it has *quae (opīniōnēs) in senātū, quae in omnī coetū conciliōque profitendae sint*; s.v. *concilium* it has *… quae apud populum, quae in omnī coetū conciliōque prōferendae sunt*. I could not reach an edition (Perseus and the Latin Library were unreachable from here) to say which is Cicero's text.
- **gena**: Both records give the word in the plural form, *mālae, mālārum f. pl.*. Lewis & Short's lemma is *māla, mālae f.*, "usually in plur." Should it change to the singular in both, so that *mālam* links?
- **secus (adverb)**: otherwise: the evidence line and example quote Plaut. Aul. 436 as *quid fēcimus, quid dīximus tibi secus quam vellēs?*. Lewis & Short (Aul. 3.2.22) prints *sequius quam velles*. If the edition reads *sequius*, the Latin needs correcting, and the line then illustrates the comparative. I could not reach an edition.
- **super**: One style for the three *super* terms: on-top-of has bare *super*, over has *super (+ accusative)*, about-concerning has *super + abl.*. This is a matter of style, and changing it alters term heads and links. Also, no record has the adverb *super* as a term.
- **unguis**: *unguēs praesecāre* is still labelled `classical`, but no classical author has the verb phrase with nails. Horace's *praesectum … ad unguem* is figurative and the reading is disputed. Should it be `modern` (Morgan–Owens)?
- **unguis**: bite-ones-nails: the Horace edition probably prints the accusative *unguīs* where Lewis & Short has *unguēs*. I could not check, so the example keeps Lewis & Short's form and mark.

## For the builder

- **Seen in passing (not acted on)**: eodem: the page for the adverb *eōdem* should not show examples whose *eōdem* is the ablative of *īdem* (against, as-in-the-role-of, diminutive, flounder-struggle, greet, in-the-same-boat, itself, manner, moment-time, pause, pentecost, pick, possible, suburbs, sweeten). Only state-condition, get-lost, zest, lemongrass, and now in-the-same-place have the adverb.
- **pastor**: senses/pecus.json (not this group's word) still has the direct-speech form, marked (Lewis &amp; Short). It is word for word in the *pecus* article, so it is not wrong. It no longer matches the flock record, though, and whoever owns *pecus* may want Suetonius's form.
- **vas**: conventus: the participle *conventus, -a, -um* (*conventīs stāre* under agreement) is another word. The page for the noun *conventus* should not pick it up.
- **vas**: vas: the candle example (Vulg. Lc. 8.16, *operit eam vāsō*) uses the old o-stem singular *vāsum*. The word page for *vās* should count *vāsō* as its form.
- **ver**: stella: the example in visitor, Mart. 10.48.5–6, has *Stella* as a man's name. The word page for *stēlla* should not pick it up.
- **virga**: No notes for the builder in this group.
- **tumidus**: No page-pickup notes in this group.
- **turbidus**: dēfēnsor: defender-player is a term of this word in a modern sense that Lewis & Short lacks. The table mentions it only in a note, and the word page should still link that record.
- **turbidus**: ovis: the page for *ovis* should not pick up forms of *ōvum* (custard, hatch, tortoise, useful, omelette) or of *prōvideō, nōvī, novus*.
- **unguis**: secus: the adverb's page should not pick up *cecidit secus viam* (Vulg. Lc. 8.5, in bird), which is the late preposition.

## What each group did

### Group A

## Group A: records applied (2 December 2026)

Build: the shared checkout would not build, because of another agent's file (`cenabis-bene`: "the record humour has no term sal"). It still failed after a minute's wait. So I built a copy of HEAD with only my 25 files laid over it. `python3 scripts/build.py --out /tmp/site-A` passes there (17,973 files). `consonantal_j.py --check` passes, `check_quantities.py` reports 0 unexplained, and `standing_notes.py` is clean. Nothing was committed. Every record I changed was already a draft, so no `review` field was touched.

Passages marked "read in a text" were read in the Perseus canonical-latinLit texts in `/tmp/E-dl/cl`: Livy, Caesar's *Gallic War*, Cicero (*Att.*, *Q. fr.*, *Fam.*, *N.D.*, *Rep.*, *Fin.*, *Off.*, *Lael.*, *Tusc.*, *Clu.*, *Quinct.*, *Verr.*, *Ac.*), Plautus (Leo), and Pliny's *NH* (Mayhoff).

### ales
- **applied**
  - bird: the term is now *āles, ālitis m./f.*, the lexicon's usual way of writing common gender. The table's forms line is changed to match.
  - bird: new register *vōx plērumque poētica: Verg., Ov.; in ōrātiōne solūtā Liv., Plin.* The second evidence line, Verg. A. 8.430, was the adjective; it is replaced by Liv. 7.26.5 *dictū mīrābile, tenuit nōn sōlum āles captam semel sēdem* (read in a text).
- **declined**: none · **for Jack**: none

### calor
- **applied**
  - heat-weather: new alternative term *calor, calōris m.* ("summer heat; in the plural, the hot days"). Evidence: Cic. Att. 13.34.1 *vītandī enim calōris causā Lānuvī trīs hōrās acquiēveram* (read in a text: L&S drops *enim*) and Q. fr. 3.1.1 (L&S s.v. *reficiō*). The Att. line is added as an example, with an L&S link. In the table, sense 2 now lists heat-weather.
  - heat (verb) had *calor* as a second recommended term, with no gloss or evidence. It moves to a new noun record, **heat-warmth** (heat, "warmth"; natura), as recommended. Evidence: Liv. 21.4.6 *calōris ac frīgoris patientia pār* and Cic. N.D. 2.40 *sōlis calor et candor inlūstrior est quam ūllīus ignis* (both read in a text). The Libellus IV example (*Apertō furnō calor odorque exiērunt…*) moves with it, together with its source line. heat keeps *calefaciō* and *tepefaciō*. In the table, sense 1 now lists heat-warmth in place of heat.
  - calor table, sense 1: the example's citation is corrected from Liv. 21.4.5 to 21.4.6, where the words stand in the text.
- **declined**: the river *Calor*. It is not in the lexicon, and the table's note already mentions it.
- **for Jack**: the heat-warmth record is new, made from an editor's note, and the Libellus example was moved into it.

### continuus
- **applied**: new record **in-a-row** (in a row, "one after another"; adverb; tempus). Its terms:
  - *deinceps*, recommended. Evidence: Cic. Fam. 2.18.2 (L&S).
  - *continuus, continua, continuum*, also recommended, with a comment on the accusative of time. Evidence: Caes. BG 4.34.4 and Cic. Imp. Pomp. 54 (both L&S).
  - Examples, both read in a text: Plaut. Mil. 741–742 (*ubi trīduom continuom fuerit, jam odiōsus siet*), on guests, and Caes. BG 5.13.3 (*diēs continuōs trīgintā*).
  - In the table, sense 1 now lists in-a-row.
- **declined**: none
- **for Jack**: *deinceps* leads because the headword is an adverb, but *continuus* is the natural word for "three days in a row", so both are recommended. Also, row-of-seats lists "in a row, three in a row" under `also`, with Traupman 372's *trēs ex ōrdine*. That phrase is really the "consecutive" sense, so it could move here.

### eodem
- **applied**
  - in-the-same-place: added Petr. 6 *Itaque quōcumque ieram, eōdem revertēbar* as an example, worded as in get-lost, with a Petronius source line.
  - state-condition: the comment now says that *eōdem locī* is the adverb *eōdem* with the genitive, literally "at the same point" (L&S s.v. *eōdem*).
- **declined**: none · **for Jack**: none

### hostilis
- **applied**
  - hostile: the *hostīlis* evidence "Cic. Inv. 1.55.108: *terra*" is replaced by Cic. Clu. 12 *in hunc hostīlī odiō est* and Prov. Cons. 5 *hostīlem in modum vexāre* (both L&S). The gloss is now "of the enemy; hostile, such as an enemy shows".
  - hostile: the *inimīcus* evidence "Verr. 2.2.61.149" is now Verr. 2.2.149.
- **declined**: none
- **for Jack**: the *īnfēnsus* evidence and the record's example quote L&S's paraphrase, *īnfēnsō atque inimīcō animō venīre*. The text of Verr. 2.2.149 reads *quod eōs īnfēnsō animō atque inimīcō vēnisse dīcātis* (read in a text). Both carry the L&S mark, so I left them.

### laevus
- **applied**
  - on-the-left: *ā laevā* gains Enn. ap. Cic. Ac. 2.89 *Dīāna facem jacit ā laevā* (L&S; Cicero's text agrees). There is a new alternative term *laevā* ("on the left, without a preposition"), with evidence Liv. 4.32.8 and 21.43.4 (read in a text). The record gains the example Liv. 21.43.4 *dextrā laevāque duo maria claudunt*, an L&S link, and a Livy source line.
  - left-side: "Cic. Ac. 2.47.145" is now Ac. 2.145. A comment says that the adjective is mostly poetic, but the noun *laeva* and the adverb *laevā* are good prose.
- **declined**: none · **for Jack**: none

### mobilis
- **applied**: loose-tooth: the bare "Plin." becomes Plin. NH 21.180 *remedium ad dentium mōbilēs firmandōs* (read in Mayhoff). It is not garbled: *dentium* is partitive, "the loose ones among the teeth". Added L&S and Pliny source lines.
- **declined**: clearly, Plaut. Mil. 630. Leo's text reads *clare oculis video, pernix sum manibus, pedibus mobilis*, as the record has it; L&S s.v. *mōbilis* misquotes it.
- **for Jack**: none

### nusquam
- **applied**
  - nowhere: the example source "Plaut. Rud. 465–470" is now Rud. 470. In Leo, *nusquam hercle equidem illam video* is line 470, and hide-and-seek's 469–470 is right.
  - nowhere: the term's comment now mentions *nusquam esse*, "be no more", citing Hor. S. 2.5.101.
- **declined**: the Q. fr. note. Purser's text, section 3.1.3, reads *praestabo sumptum nusquam melius posse poni*, so guarantee and spend-money are right and L&S has the order and the section wrong.
- **for Jack**: none

### partus
- **applied**
  - offspring: new alternative term *partus, partūs m.* ("young, offspring; an unborn child"). Evidence: Cic. Tusc. 5.79 and Verg. A. 7.321 (both L&S). Added an L&S link. In the table, sense 2 now lists offspring.
  - pregnant: the Clu. 31 example and the *gravidus* evidence read *gravida uxor*. The text reads *cum esset gravida Auria, frātris uxor, et jam appropinquāre partus putārētur* (read in a text). Both now quote it, without the L&S mark, and the English says "when Auria, his brother's wife, was pregnant…".
- **declined**
  - The childbirth gloss note: the offspring sense now has its own record, and the gloss is accurate as it stands.
  - The homographs note: nothing to do.
- **for Jack**: none

### priscus
- **applied**: none (no notes) · **declined**: none · **for Jack**: none

### rota
- **applied**: none (no notes) · **declined**: none · **for Jack**: none

### seges
- **applied**: produce-food: *seges* gains Verg. G. 1.1 *quid faciat laetās segetēs* (L&S) and Liv. 2.5.3 *seges farris dīcitur fuisse mātūra messī* (read in a text: L&S cites "2, 5"). A comment says that it is narrower than the headword (grain in the field) and points to crop.
- **declined**: none · **for Jack**: none

### splendidus
- **applied**
  - elegant: in the Nep. Att. 13.5 example, "refined, not extravagant" is now "fine, not extravagant".
  - bright-light: *splendidus* gains Cic. Rep. 6.16 *erat autem is splendidissimō candōre inter flammās circus ēlūcēns* (read in a text, worded as in milky-way).
- **declined**: none · **for Jack**: none

### suspectus
- **applied**
  - suspect-verb gains two alternative terms, with an L&S link for *suspectus*. The two comments that sent the reader to "the suspect" now point to these terms. In the table, both senses now list suspect-verb.
    - *aliquem suspectum habēre*: Plaut. Bacch. 3.6.43 and Sall. Jug. 71.5 (both L&S s.v. *suspiciō*), with a comment.
    - *suspectus, suspecta, suspectum* ("suspicious, questionable", of a thing): Cic. Fin. 2.12 and Lael. 52 (both read in a text).
  - suspectus table, sense 1 (verify3): *cum fīlius jamjam patrī suspectus esset dē novercā* is L&S's paraphrase. It is now Cicero's text, *cum is patrī suspectus esset dē novercā* (Off. 3.94, read in a text).
- **declined**
  - verify3's Fin. 2.12 line: it is word for word in L&S's article under *suspiciō* and in the text.
  - The editor's notes on the L&S article's location and on the homograph: nothing to do.
- **for Jack**: none

### unicus
- **applied**
  - one-of-a-kind: new alternative term *ūnicus, ūnica, ūnicum* ("unique, unequalled, outstanding"). Evidence: Cic. Quinct. 41 *aut summa neglegentia tibi obstiterit aut ūnica līberālitās* and Liv. 7.1.9 *fuit enim vērē vir ūnicus in omnī fortūnā* (both read in a text). Added an L&S link. In the table, sense 2 now lists one-of-a-kind.
  - unicus table, sense 2: the example *eximius imperātor, ūnicus dux* (Liv. 7.12.13, L&S) is L&S's nominative recasting. Livy has *ēlēctum esse eximium imperātōrem, ūnicum ducem*, and it is the soldiers' sneer, ironic. It is replaced by Liv. 7.1.9 from the same division.
- **declined**: queue, Traupman 33 *agmen ūnicum (duplex)*. The example is already marked as Traupman's, so nothing is claimed for it as classical.
- **for Jack**: none

### Seen in passing (not acted on)
- heat: *calefaciō, calefacere* lacks its perfect and supine.
- hostile: two `sources` lines both link *infestus* and *inimicus*.

### builder
- eodem: the page for the adverb *eōdem* should not show examples whose *eōdem* is the ablative of *īdem* (against, as-in-the-role-of, diminutive, flounder-struggle, greet, in-the-same-boat, itself, manner, moment-time, pause, pentecost, pick, possible, suburbs, sweeten). Only state-condition, get-lost, zest, lemongrass, and now in-the-same-place have the adverb.

### Group B

## Group B: proposals and editor's notes acted on (2 December 2026)

Build: `python3 scripts/build.py --out /tmp/site-B` passes. `consonantal_j.py --check`: all clear. `check_quantities.py`: 0 unexplained. Every record changed below was already a draft, so no `review` field was touched. No new records. verify3 reported one example (theatrum, below) and 0 for the other thirteen words.

### altitudo
**applied**
- height: the term had no evidence. Added Cic. Off. 3.66 *altitūdō aedium* and Nep. Them. 6.5 *altitūdō mūrī* (both Lewis &amp; Short; L&S's "Off. 3, 16" is the chapter, and §66 is the Centumalus story the apartment-building record already cites). Added the example Liv. 21.32.7 *ex propinquō vīsa montium altitūdō …*, copied from the landscape record, before the composed sentence.

**declined / for Jack**: none.

### carina
Nothing to act on.

### conventus
**applied**
- gathering (proposal): added `conventus, conventūs m.` (alternative, classical), glossed "a gathering, an assembly (of people met for company, a feast, a festival)". Evidence: Cic. Verr. 2.4.107 *celeberrimō virōrum mulierumque conventū* (Lewis &amp; Short I.A.1). Added the example Cic. Verr. 2.1.94 *pudentissimās fēminās in tantum virōrum conventum prōdīre cōgis* (Lewis &amp; Short), the same one the sense table uses. Added the *conventus* link to the sources.
- senses/conventus.json: sense I.A.1 now also lists `gathering`.

**declined**
- The note on meeting and community: it confirms both records are right, so there is nothing to do.
- The note on Caes. BG 5.1 *conventibus perāctīs*: the example is L&S's citation and carries the mark. It is not an error.

**for Jack**: none.

### fastigium
**applied**
- gable: the only evidence was Traupman 396. Added Cic. de Or. 3.180 *Capitōliī fastīgium illud* and Liv. 40.2.3 *fastīgia aliquot templōrum ā culminibus abrupta* (both Lewis &amp; Short) before it. The comment ("not a uniquely precise modern ridge specification") was hard to read. It now says: "Classically the triangular gable or pediment of a temple or house; by extension the top of anything, and also a slope."
- slope: "Caesar, BC 1.45.5" is now "Caes. BC 1.45.5". The evidence now quotes L&S's full clause, *ab oppidō dēclīvis locus tenuī fastīgiō vergēbat*, with the mark (Lewis &amp; Short). This matches the sense table.

### ignavus
**applied**
- cowardly: the evidence was only a quotation of L&S's English. It is now Cic. Tusc. 2.54 *ignāvus mīles ac timidus* (Lewis &amp; Short).
- lazy: added Cic. Verr. 2.2.192 *homō inertior, ignāvior* (Lewis &amp; Short) before the Traupman pages.
- damage: the English of Ov. Pont. 1.5.5–6 is now "…and how water goes bad if it doesn't move". The second *ut* is parallel to the first, and the bad-food record already reads this way.

### largitio
**applied**
- bribe: the gloss of *largītiō* was "bribery (with gifts), largesse". It is now "bribery, corruption by gifts (the practice, not a single bribe)", since "largesse" is L&S I.A.

**declined**
- The editor suggested Caes. BC 3.31 *maximās largītiōnēs fēcit* as evidence. Lewis &amp; Short files it under I.A, generous giving in general, not under bribery (I.B.1), so it would misattribute the sense. Cic. Planc. 37 stays as the evidence.

### momentum
**applied**
- in-a-moment: *mōmentō temporis* had only Traupman 87. Added "Liv. 21.33; 35.11.13: *mōmentō temporis* (Lewis &amp; Short)" before it. L&S gives no section for 21.33, so none was supplied.

### nympha
**applied**
- nymph: the only evidence was Traupman 352. Added Verg. A. 8.71 *Nymphae, genus amnibus unde est* (Lewis &amp; Short) before it. Added a comment on the Greek form *nymphē, nymphēs*, with *vōcālis Nymphē*, Echo (Ov. Met. 3.357, Lewis &amp; Short).

**for Jack**
- The lexicon has no record for an insect's pupa or chrysalis, so `ours.py en` finds nothing for pupa, chrysalis, or cocoon. If one is wanted, Lewis &amp; Short's *chrȳsallis, chrȳsallidis* f. (Plin. 11.112, 11.117, of the butterfly) fits better than *nympha*, which Pliny uses of bees (11.71). This would be a new record, which is more than a small fix, so it was not made.

### pastor
**applied**
- shepherd: the only evidence was Traupman 144. Added Caes. BC 1.24 *servōs pāstōrēs armat* and Hor. C. 3.29.21 *jam pāstor umbrās … quaerit* (both Lewis &amp; Short) before it. Added the gloss "a herdsman, above all a shepherd" and `also` ["herdsman", "shepherds"]. No other record has herdsman as a headword or in `also`.
- flock: Suetonius reports Tiberius's saying indirectly. The record had L&S s.v. *pecus*'s direct-speech version. Evidence and example now give the form L&S prints s.v. *pastor*: *bonī pāstōris esse tondēre pecus, nōn dēglūbere*, "that it is a good shepherd's part to shear his flock, not to skin it", marked "(Lewis &amp; Short s.v. *pāstor*)". Added the *pastor* link to the sources.

**builder / note**
- senses/pecus.json (not this group's word) still has the direct-speech form, marked (Lewis &amp; Short). It is word for word in the *pecus* article, so it is not wrong. It no longer matches the flock record, though, and whoever owns *pecus* may want Suetonius's form.

### probrum
**applied**
- disgrace: the evidence Plaut. Amph. 477 *atque īnsimulābit eam probrī* illustrates L&S I.B, unchastity. It is replaced by Sall. C. 12.1 *postquam dīvitiae honōrī esse coepērunt, paupertās probrō habērī* (Lewis &amp; Short II). The gloss dropped "a reproach, an insult", since disgrace does not answer that sense (L&S II.B). It now reads "a shameful act; the shame of it, disgrace".

**declined**
- Adding *probra ingerere / jactāre* to abuse-insults: the editor did not propose it, and *convīcium* and *maledictum* are the everyday words.
- debauchery: the Amph. 882–883 example stays. It shows *probrum* in sense I.B, and *probrum* need not be a term there.

### similitudo
Nothing to act on.

### splendor
**applied**
- brightness: the record had no literal evidence or example. Added Ov. F. 5.366 *splendor flammae* and Hor. S. 1.4.28 *splendor argentī* (both Lewis &amp; Short) before the two figurative lines. A new comment says the literal sense is mostly poetic and post-Augustan, and that Cicero mostly uses the figurative senses (distinction, Clu. 198; clearness of voice, Brut. 239). Added two literal examples before Clu. 198:
  - Plaut. As. 2.4.20 *jussīne in splendōrem dare bullās hās foribus nostrīs?* (Lewis &amp; Short), word for word with the sense table.
  - Phaedr. 3.12.4–5, copied from the former record.
- Removed "brightness" from the record's `also`, where it repeated the headword.

**for Jack**
- Lewis &amp; Short prints the Asinaria line with *dare* s.v. *splendor* and with *darī* s.v. *bulla*. *Jussīne … darī* ("did I order these studs to be polished?") is the easier grammar and probably the editions' reading, but I could not check an edition here. The record and the table follow the *splendor* article (*dare*).

### theatrum
**applied**
- theatre: added Cic. Att. 2.19.3 *populī sēnsus maximē theātrō et spectāculīs perspectus est* (Lewis &amp; Short) as the first evidence line. The same line is now the first example, before the composed one. Both are copied from the sense table.

**verify3**
- Sense I.B.2's example, *quī tōtīs theātrīs maestitiam īnferunt* (Cic. Tusc. 1.106), was flagged because L&S prints *qui (modi) totis…*. The bracketed *(modi)* is L&S's own supplement, which the table rules say is not kept, so the example is correct as it stands and was left unchanged.

### vas
**applied**
- pack (proposal): added `vāsa colligere` (alternative, classical), glossed "pack up one's baggage to leave (properly of soldiers breaking camp)". Evidence: Cic. Verr. 2.4.40 *ille ex Siciliā jam castra commōverat et vāsa collēgerat*, and Liv. 21.47.2 (both Lewis &amp; Short s.v. *vās*). The comment cites Sen. Ep. 19.1, *vāsa in senectūte colligere*. The record's bare example *vāsa colligere* is now that full Cicero sentence, with the sense table's English. Added the *vas* link to the sources.
- senses/vas.json: sense I.2 now lists `pack`.
- dishes: added classical evidence before Traupman: Plaut. Ps. 2.2.61 *vāsa ahēna ex aedibus* and Cic. Verr. 2.4.62 *vāsa argentea* (both Lewis &amp; Short).
- dishes: *vāsa ēscāria* had a bare "M-O". It is now "M-O s.v. dish: dishes", checked in the Adumbratio. Plin. NH 37.18 *vāsa ēscāria* (Lewis &amp; Short s.v. *vās*) was added beside it.

**declined**
- *Vās, vadis* m., "surety, bail" (homograph): no proposal was made. The bail record leads with *vadimōnium*, and a new term is not needed for everyday use.
- Cic. Rosc. Am. 133 *vāsa Corinthia et Dēliaca* as evidence for dishes: these are collectors' bronzes, not tableware.

### builder
- conventus: the participle *conventus, -a, -um* (*conventīs stāre* under agreement) is another word. The page for the noun *conventus* should not pick it up.
- vas: the candle example (Vulg. Lc. 8.16, *operit eam vāsō*) uses the old o-stem singular *vāsum*. The word page for *vās* should count *vāsō* as its form.

### Group C

## Group C: sense-table follow-up applied to the records

Build `python3 scripts/build.py --out /tmp/site-C`: passed. `consonantal_j.py --check`: passed. `check_quantities.py`: 0 unexplained. `verify3.py`: 0 for all fifteen words.

### ambitus
**Applied**
- circumference: added `ambitus, ambitūs m.` (alternative, classical; Suet. Claud. 21 *ambitus lacūs*, Tac. A. 1.61 *castra lātō ambitū*, both L&S), plus the example *folia ambitū serrātō* (Plin. NH 25.66, L&S) and the L&S link. Sense II.A in `senses/ambitus.json` now has `concepts: ["circumference"]`.

**Declined**: none.

**For Jack**
- Sense II.C uses the example *relinque ambitum: tumida rēs est vāna, ventōsa*, which L&S cites as "Sen. Ep. 84" with no section. The drafter thinks it is 84.11, but I could not check that here because no Seneca text is available. It is left as "Sen. Ep. 84".

### catena
**Applied**
- chain: added evidence from L&S for *catēna*: Caes. BG 1.47 *in catēnās conjicere* and Cic. Verr. 2.5.106 *catēnās injicere*. Added the example Petr. 29.1 *canis ingēns, catēnā vīnctus, in pariete erat pictus*, copied from on-place. Added `shackles` and `handcuffs` to related, and the L&S link for catena.

**Declined**
- Moving "necklace chain" from `also`: the search term finds the record whose alternative *catella* is glossed as jewellery, so nothing is wrong.

**For Jack**
- chain is filed under `vectura` (the bicycle chain). The main classical sense is a fetter or a dog's chain. A change of domain is your call.

### cruciatus
**Applied**
- go-to-the-devil: added `Abī in malum cruciātum!` (alternative, classical, vōx cōmica: Plaut.; Plaut. Aul. 3.3.11 and Pers. 4.4.25, L&S s.v. *cruciātus*) and the L&S link. Sense I.B now has `concepts: ["go-to-the-devil"]`.
- agony: the Plin. Ep. 1.12.6 example's source now reads "(Lewis &amp; Short s.v. *tormentum*)". The passage is quoted in L&S's article on tormentum, not the one on cruciātus.

### favor, pavidus
No notes and no proposals.

### infirmus
**Applied**
- ill: added `īnfirmus, īnfirma, īnfirmum` (alternative, classical, gloss "unwell, poorly, not strong"; Cic. Ac. 1.14 *sum admodum īnfirmus*, L&S), with that sentence as an example and the L&S link.
- weak-feeble: the īnfirmus gloss is now "weak, feeble". Its evidence line "Lewis &amp; Short s.v. īnfirmus" is replaced by Cic. Verr. 2.4.95 *vīribus īnfirmīs* and Caes. BG 7.17 *cīvitās exigua et īnfirma* (both L&S).
- Sense 2 ("unwell") in `senses/infirmus.json` now points to `ill` instead of `weak-feeble`.

**Declined**
- A comment on Christian usage (*īnfirmus* as the ordinary word for a sick person): I did not verify it beyond the drafter's claim, so it was left out.

### liberalis
**Applied**
- culture-arts: added `artēs līberālēs, artium līberālium f. pl.` (alternative, classical; Cic. Inv. 1.35 and Cic. de Or. 3.127, L&S s.v. *līberālis*) and the L&S link. With this, the comment in liberal-political ("see culture") is now true. Sense II.A ("fit for a free person") now has `concepts: ["culture-arts"]`.
- generous: added Cic. Off. 2.56 *līberālēs, quī suīs facultātibus aut captōs ā praedōnibus redimunt, aut aes aliēnum suscipiunt amīcōrum* (L&S) as evidence for *līberālis*.
- gentleman: removed the evidence line "Cic. Off. 2.64: *līberāle*" and the Off. 2.64 example rendered "gentlemanly". In context the passage means generosity (L&S II.B.1), and generous, compromise, sometimes, and oneself already carry it. Ter. Ad. 464 remains.

**Declined**
- The homograph *Līberālis* "of Liber": nothing to do.

### mutus
**Applied**
- New record `speechless` (adjective, domain verba). Terms:
  - `mūtus, mūta, mūtum`, recommended (Ter. Eun. 3.1.27, L&S)
  - `obmūtēscō, obmūtēscere, obmūtuī`, alternative (Verg. A. 4.279 and Cic. de Or. 2.27, L&S)
  - `ēlinguis, ēlingue`, alternative (Cic. Fl. 22 and Liv. 10.19, L&S)

  Examples: Ter. Eun. 3.1.27 and Verg. A. 4.279. Related: silent, amaze, be-silent. Sense 2 of `senses/mutus.json` now has `speechless` in its concepts.
- verify3: the Ter. Eun. example in `senses/mutus.json` now reads *Mūtus illicō*, as L&S prints it in this article (it was *īlicō*). The new record quotes it the same way.

**For Jack**
- *illicō* vs *īlicō*: L&S prints *illico* in the mutus article but calls it "less correctly" under its own headword *īlicō*. I followed the brief and kept L&S's print. Say if quotations should take the house spelling *īlicō* instead.
- silent: the evidence line "Cic. post Red. 1.3: *mūtum forum, ēlinguem cūriam*" uses L&S's chapter-and-section reference. It should be rewritten as "Cic. Red. Sen. N", but I could not look up the section here.
- maimed: the example Plaut. Merc. 630 (*claudus caecus mūtus mancus dēbilis*) differs from L&S's text of the line (*mancus est, caecus, mutus*). This is an edition difference. Checking it needs Leo's text.

### obsequium
**Applied**
- compliance: the source of *obsequium amīcōs, vēritās odium parit* now reads "Ter. And. 68, quoted in Cic. Amic. 89", as in the truth record.

### pulvis
**Applied**
- New record `powder` (noun, sense "a fine dry substance", domain domus). One term, `pulvis, pulveris m.`, recommended (Ov. Tr. 3.3.69 and Ov. Ars 3.628, L&S). Related: dust, baking-powder, icing-sugar, detergent. No example, since this is the name of a thing. Sense I in `senses/pulvis.json` now has `powder` in its concepts.
- dust: added a gloss and the evidence Cic. Inv. 1.47 *sī multus erat in calceīs pulvis* (L&S).
- gravel: put three citations into house style: "Cicero, Q. fr. 3.1.4" to "Cic. Q. fr. 3.1.4", "Cato, Agr. 18.7" to "Cato Agr. 18.7", and "Vitruvius 2.4.2" to "Vitr. 2.4.2".

**Declined**
- An example *glaebam in pulverem resolvere* (Col. 11.2.60): L&S's spelling *glaebam* differs from the house *glēba*, and a noun record does not need the example.

### sal
**Applied**
- verify3: the sense II.A example now reads *Caesar vīcit omnīs*, the accusative as L&S prints it (it was *omnēs*).

**For Jack / builder**
- humour now writes *sāl, salis m.*, as salt does, and the stale line for `sal` in `data/families.json` is gone.

### simplex
**Applied**
- direct-frank: the *simplex* evidence now quotes Cic. Rep. 3.26 *quem apertum et simplicem volumus esse* (L&S). The Sen. Ep. 49.12 line (sense "plain", not "frank") is replaced by Cic. Phil. 2.111 *tuum hominis simplicis pectus vīdimus* (L&S).

**For Jack**
- The Sen. Ep. 49.12 sentence is still one of direct-frank's examples. It is about plain speech, which is arguably still in place there, so I left it.

### stella
**Applied**
- star: added evidence for *stēlla*: Cic. N.D. 2.118 *sunt stēllae nātūrā flammeae* and Cic. Rep. 6.15 *quae sīdera et stēllās vocātis* (both L&S).
- starfish: "Plin. IX 183" became two lines, both read in Mayhoff's text (Perseus): Plin. NH 9.183 *stēllam in marī* and Plin. NH 32.44 *stēlla marīna*. So *stēlla marīna* is Pliny's own phrase, and the period stays classical.

**For Jack**
- The note `stella` (in star and starfish) says only "The house spelling." The drafter suggests Romance evidence for the long *ē* (French *étoile*, Italian *stella*, Spanish *estrella*; Meyer-Lübke, *REW*). REW cannot be read here, and de Vaan s.v. *stella* says nothing about the quantity, so I added nothing.

### toga
**Applied**
- toga: the *toga pīcta* example now reads "an embroidered toga (worn by a general in his triumph)", and its source is "Liv. 10.7.9 (L&S s.v. toga); Traupman 395". "With stars" came from Traupman 395 ("embroidered with silver stars"), and L&S does not support it. Added "toga libera" to `also` (L&S: Prop. 4.1.132, Ov. F. 3.771).

**For Jack**
- Cicero's Laelius is cited as both "Cic. Lael." and "Cic. Amic." across the records (about 138 and 131). Which form to standardise on is your choice.

### ver
**Applied**
- spring-season: added the evidence Cato Agr. 50 *prīmō vēre* (L&S) and the example Verg. G. 4.134 *Prīmus vēre rosam atque autumnō carpere pōma*, copied from pick. The composed *vēre* example is kept beside it.

### Builder
- stella: the example in visitor, Mart. 10.48.5–6, has *Stella* as a man's name. The word page for *stēlla* should not pick it up.

### Group D

## Group D: what was done with the sense-table notes (2 December 2026)

Words: ānxius, cavus, crūs, ferreus, innocentia, lignum, nātūrālis, oleum, philosophus, purpureus, saltem, sinister, sublīmis, trabs, virga. None of the records I touched was `reviewed`, so no review state changed. The build to /tmp/site-D passes; the first try failed on `data/families.json` (*sal*), which is not my file, and it passed a minute later. `consonantal_j.py --check` passes, `check_quantities.py` reports 0 unexplained, and `standing_notes.py` is clean. `verify3.py` listed one example (sinister, sense 4). After my fix it still lists it, because the new quotation is in Lewis & Short's article on *mōs*, not the one on *sinister* (see sinister).

### ānxius
Nothing to do.

### cavus
**Applied**
- hollow: the bare citations are now evidence with text. Added Cic. N.D. 2.138 *vēna cava* (L&S), and gave the Vergil and Ovid lines their nouns: *(cava) concha*, *(cava) būcina*. Added the Suet. Aug. 91.2 example *cavam manum … praebēns*, worded as in alms.

**Declined**
- The *catillus cavus* note only explains the table, so nothing changes.

### crūs
**Applied**
- leg: evidence now Caes. BG 6.27 and Cic. N.D. 1.101 (both L&S), plus Plaut. Men. 885–886 *crūs frāctum*, before Traupman 58. Added the Men. 885–886 example as worded in fracture.
- drumstick: evidence is Enn. Ann. 545 Vahlen *mollia crūra repōnunt*, of cranes (L&S). Added an L&S link for *crūs* to sources. I did not use Verg. G. 3.76, which is about a foal.

### ferreus
**Applied**
- iron (for clothes): removed the misfiled term *ferreus*, its phrase Caes. BG 5.12.4, and its L&S *ferreus* source line.
- steel: new alternative *ferreus, ferrea, ferreum*, "made of iron or steel, iron". Evidence: Caes. BG 5.12.4 *tāleīs ferreīs* and BG 3.13.4 *(ferreī) clāvī* (L&S). Its comment notes *ferrātus* for things only fitted with iron. The Caesar example moved here, with an L&S *ferreus* link. Also gave *ferrum* evidence: Caes. BG 5.12.5 and Cic. N.D. 2.151 (L&S). Senses I → steel.
- callous: new alternative *ferreus*, "hard-hearted, heartless". Evidence: Cic. Verr. 2.5.121 *quis tam fuit dūrus et ferreus, quis tam inhūmānus* and Att. 13.30.2 *ō tē ferreum, quī illīus perīculīs nōn movēris!* (L&S). Its comment says it often stands beside *dūrus* and *ferus*. Added the example *ferreus essem, sī tē nōn amārem* (Cic. Fam. 15.21.4, L&S) and an L&S link. Senses II.A → callous.

### innocentia
**Applied**
- integrity: new alternative *innocentia, innocentiae f.*, "integrity, clean hands (above all in office)". Evidence: Cic. Imp. Pomp. 36 and Caes. BG 1.40 (L&S). Its comment gives the opposite, *avāritia*. Added the example *quantā innocentiā dēbent esse imperātōrēs* (English as in the table) and an L&S link. Senses II.B → integrity.
- innocent: the *innocentia* term now has Cic. Tusc. 3.16 and Imp. Pomp. 36 (L&S) before Traupman.

### lignum
**Applied**
- wood: evidence for *lignum* is now Vitr. 2.7.1 *utī lignum secātur*, Gell. 10.12.9 *simulācrum columbae ē lignō* (both as our records quote them), and Juv. 11.118 *hōs lignum stābat in ūsūs* (L&S). Removed the duplicate Lewis & Short source (alatius without www).

**Declined**
- Verr. 2.1.45: "Cic. Verr. 2.1.45" is already the house form of L&S's "2, 1, 17, § 45", so nothing changes.

### nātūrālis
**Applied**
- New entry natural-death ("natural death", noun, verba). Terms:
  - *mors nātūrālis*, recommended: Plin. NH 7.180 (L&S s.v. *nātūrālis*).
  - *mors necessāria*, alternative: Cic. Mil. 16 (L&S s.v. *nātūrālis*).
  - *suā morte morī*, alternative: Sen. Ep. 69.6 *bella rēs est morī suā morte* (L&S s.v. *mors*), also given as the example.
  
  Draft, 2026-12-02. Senses II → natural-death.

**For Jack**
- Lewis & Short calls *mors necessāria* (Cic. Mil. 16) the classical phrase and Pliny's *mors nātūrālis* the later one. I could not read Mil. 16 here to see how the phrase is used, so I led with Pliny's clear phrase and labelled it classical (as the lexicon mostly labels the elder Pliny). Should *mors necessāria* lead, or should Pliny's phrase be marked post-classical?

### oleum
**Applied**
- waste-time: new alternative *oleum et operam perdere*, "waste one's time and trouble". Evidence: Plaut. Poen. 332b *Tum pol ego et oleum et operam perdidī.* and Cic. Att. 2.17.1 *nē et opera et oleum philologiae nostrae perierit* (L&S). Its comment explains the lamp oil and cites Fam. 7.1.3 (L&S). Added the Plautus line as an example and an L&S link. Senses I (Prov.) → waste-time.
- Poen. 332 / 332b: the loci collection, checked against Leo, cites the split line as 332b. So effort (evidence and example), waste-time, and the oleum table now say 332b, like both-and and have-auxiliary.
- oil: evidence is Cic. Sen. 36 *īnstillāre oleum lūminī* and Verg. A. 5.135 *nūdātōs umerōs oleō perfūsa nitēscit* (both L&S).
- olive-oil: added Cato Agr. 3.2 *olea ubi lēcta siet, oleum fīat continuō* (as quoted in bad-food) before Traupman 72.

### philosophus
Nothing to do: the note only explains the table.

### purpureus
**Applied**
- purple: removed the duplicate "Traupman 251, 252". Added Cic. Div. 2.37 *(purpureus) vestītus* and Cic. Ac. 2.105 *mare illud, quod nunc Favōniō nāscente purpureum vidētur* (both L&S), and an L&S *purpureus* link.

**Declined**
- The narcissus/thistle note itself says nothing needs to change.

### saltem
Nothing to do.

### sinister
**Applied**
- left-side: the *sinister* term now has Caes. BG 1.25 *sinistrā impedītā satis commodē pugnāre nōn poterant* and Ter. Eun. 4.7.5 *(sinistrum) cornū* (both L&S) before Traupman.
- Table, sense 4 (II.A): *sinistra līberālitās* is not printed in L&S, which gives only "liberalitas, Cat. 29, 16". No citation in II.A is printed in full, so I replaced it with Juv. 2.87 *mōre sinistrō*, "by a perverse custom" (L&S s.v. *mōs*, "by a perverted custom"). This is word for word in L&S, but under *mōs*, so `verify3.py` still lists it.

### sublīmis
**Applied**
- upward: new alternative *in sublīme*, "up into the air, aloft". Evidence: Phaedr. 2.6.4 *aquila in sublīme sustulit testūdinem* (loci collection) and Suet. Claud. 27 *pirō per lūsum in sublīme jactātō* (L&S). Its comment covers *in sublīme jactāre, tollere* and the noun use. Added the Suetonius example (English as in the table) and an L&S link. Senses I.D → upward.
- The kitten record's *in sublīmī quercū* is the adjective, as the note says, so nothing changes.

### trabs
**Applied**
- beam: evidence now Caes. BG 7.23 *alternīs trabibus ac saxīs* (L&S) and Ov. F. 1.158 *luteum celsā sub trabe fīgit opus* (as in fix-fasten), before Traupman. Removed the empty comment "Also ancient architectural usage."
- hinge: Verg. A. 1.449 is now translated without "bound", which belongs to *nexae* in line 448: "beams with bronze, and the hinge creaked on the bronze doors".

**For Jack**
- The better fix is to start the hinge quotation at *nexaeque* (Verg. A. 1.448–449). I had no text here to confirm line 448, so I only changed the English.

### virga
**Applied**
- rod: evidence is Cic. Verr. 2.5.161 *virgās expedīrī jubet* (L&S) and Verg. G. 1.266 *rubeā texātur fiscina virgā* (as in basket).
- straighten, and the virga table's streak sense: Sen. NQ 1.10 is now "if you divide a ring of light, it will be an arc; if you straighten it, a straight streak". That is the sense the word has in the source (L&S II.B).

**Declined**
- magic-wand: the A. 4.242 evidence line has no Lewis & Short mark, so it does not claim to come from L&S. Nothing to change.

**For another group**
- `data/senses/dirigo.json` (not my word) has the same Sen. NQ 1.10 example with "a rod". It may want the same English.

### Builder
- No notes for the builder in this group.

### Group E

## Group E: records acted on (2 December 2026)

Build `--out /tmp/site-E` passes; `consonantal_j.py --check` passes; `check_quantities.py`: 0 unexplained. `verify3.py` listed no non-verbatim examples for any of the 14 words.

### benevolentia
**applied**
- favour-goodwill: the evidence line "Cic. Amic. 20; Amic. 26" split in two, and §26 given its quotation from Lewis & Short (*amor, ex quō amīcitia nōmināta, prīnceps est ad benevolentiam conjungendam*). The record's own abbreviation, Amic., is kept.

**declined**: none.

**for Jack**
- Cicero's *De amicitia* is cited in the records as both "Cic. Amic." (about 131) and "Cic. Lael." (about 138). Lewis & Short writes Lael. Settling this means changing about 130 citations across many records, some of them reviewed, so it should be a single pass once you have chosen.

### circum
**applied**: none.

**declined**
- around: no change to Ter. Heaut. 290–291. The record agrees with the Perseus text (Parry), *capillus passus, prolixus, circum caput reiectus negligenter*. Lewis & Short's *sparsus, promissus* is another reading.
- The note that the head form *circum* names only the preposition is information only. Nothing to do.

**for Jack**: none.

### decōrus
**applied**
- appropriate: in the comment, "(poetic)" for the sense "handsome, adorned" becomes "not so in Cicero, but frequent in the poets and historians (Lewis & Short)".

**declined**
- appropriate: Cic. Sen. 28 stays as *est decōrus senī sermō quiētus et remissus*. That is what the Perseus edition prints, and it is also in the loci collection, checked against the Latin Library. Lewis & Short's *decōrus est senis sermō* is its own paraphrase.

**for Jack**: none.

### fēstus
**applied / declined / for Jack**: none. Both notes are information only: *fēstum* is kept under *fēstus*, and the surname has no table.

### jānua
**applied**
- lock-verb: the English of the Plaut. Aul. 89 example changed from "Go in and lock the door" to "Go inside and shut the door". *occlūde* means shut (Lewis & Short "shut or close up"), and go-away already renders it that way.

**declined**
- access / in-front-of: the same Gell. 16.5.3 rendered with different English in each. Harmless, so left as it is.

**for Jack**
- lock-verb: is *occlūdō* (shut, close fast) the right lead word for "lock"? Lewis & Short gives "shut up", and its "locked" sense rests on Cic. de Or. 2.248 *nec obsignātum nec occlūsum*. The Most. 425 example (*clāvem cedo … occlūde ōstium*, rendered "lock") was left alone.
- The three copies of Aul. 89 differ in capitalisation (*abī … jam* in enter and go-away, *Abī … Jam* in lock-verb).

### magnificus
**applied**
- grand: the evidence "Cic. Leg. 2.1.2" becomes "Cic. Leg. 2.2", as the impressive record writes it.

**declined**: none.

**for Jack**
- The sense table cites Plaut. Bacch. 4.9.42 (Lewis & Short), which is act, scene, and line. The line number in a modern edition (said to be about 966) could not be read here. The mark "(Lewis & Short)" makes it allowable as it stands.

### necessitūdō
**applied**
- be-on-good-terms: added an evidence line from the word's own article: Cic. Sest. 39, *sunt mihi cum illō omnēs amīcitiae necessitūdinēs* (Lewis & Short). The existing line from the article on *cognātiō* stays, since it is correctly marked.

**declined**
- The concrete plural "relatives" is post-Augustan, and relative already has *necessārius*. The drafter made no proposal either.

**for Jack**: none.

### orīgō
**applied**
- background-origins: added *orīgō, orīginis f.* as an alternative, glossed "origin, descent, where someone comes from". Evidence: Suet. Vit. 1 and Verg. A. 10.618, both from Lewis & Short. The comment gives *orīginem dūcere ab* (Hor. C. 3.17.5). Example: Suet. Vit. 1 *Vitelliōrum orīginem aliī aliam trādunt: partim veterem et nōbilem, …*. Added a Lewis & Short source link, and the record id under sense 2 of `senses/origo.json`.

**declined**
- The woman's name Orīgō (homograph) is information only.

**for Jack**: none.

### piscis
**applied**
- fish: the *piscis* term had only Traupman as evidence. Added Cic. N.D. 2.129 *etsī piscēs, ut ajunt, ōva cum genuērunt, relinquunt* and Plin. Ep. 2.8.1 *lacus piscem suggerit*, both (Lewis & Short).
- fish: the Plin. NH 9.4 example (*Plūrima autem et maxima animālia in Indicō marī*) has no word for fish in it. Replaced it with Cic. Off. 3.59 *tantumne piscium? tantumne cumbārum?*, copied exactly from the thing record, and changed the source line from Pliny to Cicero, *De officiis* 3.59.

**declined / for Jack**: none.

### radius
**applied**
- New record **ray-light**: "ray (of light)", noun, natura. Term: *radius, radiī m.*, recommended, classical. Evidence: Cic. Fin. 5.71 and Verg. A. 4.119 (Lewis & Short II), and Tac. Ann. 2.61. Example: Tac. Ann. 2.61 *Memnonis saxea effigiēs, ubi radiīs sōlis icta est, vōcālem sonum reddēns*, from the verified loci collection for Tacitus. `also` includes "sunbeam". Its id is added under sense 2 of `senses/radius.json`.
- New record **radius**: "radius (of a circle)", noun, schola. Term: *radius, radiī m.*, recommended, classical. Evidence: Cic. Univ. 6 (Lewis & Short I.B.2.b), and M-O s.v. radius (geometry), *circulī radius*. Its id is added under sense 3 of `senses/radius.json`.
- spoke: added evidence Curt. 4.9.5 *inter radiōs rotārum*, Verg. G. 2.444, and Ov. Met. 2.108, all (Lewis & Short).

**declined**: none.

**for Jack**
- Whether a school-geometry entry for "radius" is wanted at all. It is a marginal one.

### saucius
**applied**
- emotion: added *animus saucius* as an alternative, glossed "hurt feelings, a wounded mind". Evidence: Cic. Att. 1.17.1 *sauciumque ejus animum* (Lewis & Short II.B), and Traupman 314. Example: Cic. Att. 1.17.1 *subesse nescio quid opīniōnis incommodae sauciumque ejus animum īnsēdisse quāsdam odiōsās suspīciōnēs* (Lewis & Short). Added a Lewis & Short source link, and the record id under sense 4 of `senses/saucius.json`.

**declined**
- The note about the "drunk" uses being placed under other at I.B.1 is information only.

**for Jack**: none.

### sitis
Nothing to act on.

### sūcus
**applied**
- juice: added evidence for *sūcus*: Cic. N.D. 2.120 *stirpēs ex terrā sūcum trahunt* (Lewis & Short).
- juice: replaced the stray comment "Not an exact synonym for a whole-food smoothie." with the word's classical range: juice, sap, other liquids; also flavour, and, of style, vigour.
- juice: the example's source changed from "Cic. ND" to "Cic. N.D." to match the new line.

**declined / for Jack**: none.

### tumidus
**applied**
- bombastic: added *tumidus, tumida, tumidum* as an alternative, glossed "inflated, bombastic (of style, or of a speaker)". Evidence: Liv. 45.23.16 and Quint. 8.3.18, both (Lewis & Short). Example: Plin. Ep. 9.26.5 *vīsus es mihi in scrīptīs meīs annotāsse quaedam ut tumida, quae ego sublīmia arbitrābar* (Lewis & Short; *annotāsse* as Lewis & Short prints it). Added a Lewis & Short source link, and the record id under sense 4 of `senses/tumidus.json`.
- swollen: the evidence "Cic." becomes Cic. Tusc. 3.19 *membrum tumidum ac turgidum* (Lewis & Short), placed before Traupman 66.

**declined**: none.

**for Jack**
- bombastic: should *tumidus* lead? It is the critics' ordinary word (Livy, Quintilian, Pliny's letters, Gellius). *bullātus*, the current lead, rests on one line of Persius, which Lewis & Short also reads another way.

### builder
- No page-pickup notes in this group.

### Not done
- No review statuses changed: every record edited was already a draft.
- Nothing committed.

### Group F

## Group F: what was done with the editor's notes

Words: caelestis, cliēns, dēfēnsor, frūmentārius, lac, mātūrus, nēquitia, ovis, plāga, rīsus, scēptrum, situs, suffrāgium, turbidus.

I checked passages marked "read in text" against the Perseus canonical-latinLit texts (Livy, Weissenborn; Vergil, Greenough; Cicero, *Imp. Pomp.*, *Rab. Perd.*, and *Tusc.*; Plautus, *Asinaria*, Leo; Terence, *Adelphoe*, Parry). Those quotations carry no Lewis & Short mark. The rest are given as Lewis & Short prints them, with the mark.

`verify3.py` reported nothing for any word except situs, and for situs both examples are word for word in Lewis & Short's article on *sinō*, where the participle is treated. The script looked only under *situs*. The sources of those examples now name *sinō* (see situs).

Build (`--out /tmp/site-F`) passed. `consonantal_j.py --check` passed. `check_quantities.py` found 0 unexplained.

### caelestis
**Applied**
- rain: added *aqua caelestis* (alternative, classical, "rainwater, rain (water from the sky)"). Evidence: Liv. 4.30.7 *nec caelestēs modo dēfuērunt aquae* (read in text), and Hor. C. 3.10.20 (Lewis & Short s.v. *caelestis*). Added the Livy passage as an example, the Lewis & Short link, and "rainwater" to `also`.
- divine: gloss of *caelestis* changed to "of the gods, divine; heavenly". Its evidence was the physical sense, so I replaced it with Verg. A. 1.11 *tantaene animīs caelestibus īrae?* (read in text) and Liv. 7.2.3 *caelestis īrae plācāmina* (Lewis & Short s.v. *plācāmen*). The comment points to the gods above for the plural noun. The example *urbēs igne caelestī flagrāsse* (lightning) is replaced by Verg. A. 1.11.
- the-gods-above: added *caelestēs, caelestium m. pl.* (alternative). Evidence: Cic. Leg. 2.19 and Cic. Off. 3.25 (Lewis & Short s.v. *caelestis*).
- Sense table: added `rain` to sense 1 and `the-gods-above` to sense 2. Also changed the construction note from *caelestēs īrae* to *caelestis īra*. The note had suggested Liv. 2.36.6 for *caelestēs īrae*, but that passage reads *deōrum īra*. Lewis & Short's reference is wrong, and the phrase is at Liv. 7.2.3, in the singular.

**Declined**
- New entry "rainwater": the rain record already lists "rain water" under `also`, and its comment says *pluvia* is also rainwater. I put *aqua caelestis* into rain rather than making a near-duplicate record.

**For Jack**
- Should rainwater get a record of its own after all, led by *aqua pluvia* (Cic. Mur. 22, already evidence for *pluvius* under rain)? I did not make one.

### cliēns
**Applied**
- client: the evidence "Lewis & Short s.v. cliēns" is replaced by XII Tab. ap. Serv. A. 6.609 *patrōnus sī clientī fraudem fēcerit, sacer estō* (Lewis & Short).
- client: I kept "m./f." (de Vaan gives m., f.). The comment now says that Lewis & Short treats the word as masculine and that a woman client is usually *clienta*. The form stays as it is, so the record and the table agree.

**Declined**: none. **For Jack**: none.

### dēfēnsor
**Applied**
- champion-defender: added *dēfēnsor, dēfēnsōris m.* (alternative). Evidence: Cic. Rab. Perd. 12 *jūris et lībertātis* (*dēfēnsor*) (Lewis & Short; the text reads *custōs dēfēnsorque jūris et lībertātis*), and Cic. Mil. 39. The comment says how it differs from *vindex*. Added the Mil. 39 example, copied from opposition-political, and the Lewis & Short link. Table sense 1 now lists `champion-defender`.
- lawyer: the evidence "Lewis & Short s.v. dēfēnsor II" is narrowed to II.1, with Quint. 7.2.31 (opposed to *accūsātor*), Quint. 4.2.132 (opposed to *petītor*), and Cic. Verr. 2.4.82.

**Declined**: none. **For Jack**: whether *dēfēnsor* should lead champion-defender in place of *vindex*. Lewis & Short shows it as the plain word, but I left it as an alternative, as the brief requires.

### frūmentārius
**Applied**
- head-for and speed: every "Caes. B.G." is now "Caes. BG": 1.37.4 everywhere, plus 1.10 and 2.24 in head-for, 5.53 in speed, and speed's comment and source line.
- inflation: checked Cic. Imp. Pomp. 44 in Clark's text (Perseus). The text has *tanta repente vīlitās ex summā inopiā et cāritāte reī frūmentāriae cōnsecūta est*. *annōnae* is a manuscript variant ("cett."), and Lewis & Short printed it without *ex summā inopiā et*. inflation's example now gives the edition's text, the same as total-complete's, with its English adjusted and the Lewis & Short mark removed.

**Declined**: none.

**For Jack**
- 79 files in `data/concepts/` and `data/senses/` still write "B.G.", among them the table `data/senses/contendo.json`. I fixed only the records the note named.

### lac
**Applied**
- milk: put classical evidence before Traupman: Caes. BG 4.1.8 *maximam partem lacte atque pecore vīvunt* (as in live-on-food) and Cic. Tusc. 3.2 *cum lacte nūtrīcis errōrem sūxisse* (Lewis & Short).

**Declined**: none. **For Jack**: none.

### mātūrus
**Applied**
- early: added *mātūrus, mātūra, mātūrum* (alternative, "early, coming before the usual time"). Evidence: Caes. BG 4.20.1 *mātūrae sunt hiemēs* (read in text) and Col. 2.10 *mātūra faba* (Lewis & Short). Added the Caesar sentence as an example. The record is adverb and adjective, and now has an adjective term. Table sense 2 lists `early`.
- ripe: the term now has evidence: Cic. Sen. 71 (as in extract) and Liv. 2.5.3 *seges farris dīcitur fuisse mātūra messī* (read in text).
- ripe: removed the source line "Pliny, *Naturalis historia* 15.82.", which no term or example used.

**Declined**: none. **For Jack**: none.

### nēquitia
**Applied**
- evil: the evidence was in senses II.A and II.C. It is replaced with II.E: Cic. Rosc. Am. 134 *officīna nēquitiae* and Cic. Pis. 12 *istīus īnsignem nēquitiam* (Lewis & Short). The gloss now leads with wickedness.
- evil → lazy: moved the Cat. 1.4 example (*mē ipsum inertiae nēquitiaeque condemnō*). The English is now "idleness and slackness", as in the sense table.

**Declined**
- Phaedr. 3.8.15 reads more like "bad conduct": Lewis & Short files it under II.D, and the table follows Lewis & Short and does not quote it. A matter of taste; no change.

**For Jack**: none.

### ovis
**Applied**
- sheep: put classical evidence before Traupman: Cic. Amic. 62 (as in able) and Ter. Ad. 4.1.18 *tam placidum quasi ovem reddō* (Lewis & Short). Parry's text, line 534, reads *quam ovem*, so I left the line under Lewis & Short's reference. Added the Lewis & Short link to sources.

**Declined**: none.

**For Jack**
- There is no record for a ram, only for a battering ram. If one is wanted: *ariēs, arietis m.*, with Varro's *ovis mās* at most a note.

### plāga
No proposals or notes. verify3 reported nothing.

### rīsus
**Applied**
- New record `laughing-stock` (noun, sermo, draft 2026-12-02):
  - *lūdibrium, lūdibriī n.*, recommended, with the same form as under toy. Evidence: Liv. 1.56.9 (read in text) and Sall. C. 13 (Lewis & Short).
  - *rīsuī esse (+ dat.)*, alternative. Evidence: Liv. 6.34.6 *rīsuī sorōrī fuit* and Liv. 4.35.10 *rīsuī patribus fuisse*, both read in text. The comment gives Ovid's *deus omnibus rīsus erat* (F. 1.438).
  - Two Livy examples.
  - I put *lūdibrium* first because a noun headword needs a noun answer. Table sense 2 lists the record.
- risus table: the example's citation "Liv. 6.34 (Lewis & Short)" is now Liv. 6.34.6, checked in text.
- hardly: Plaut. As. 3.2.36 now reads *nimis aegrē rīsum continuī* in both the evidence and the example, marked (Lewis & Short s.v. *rīsus*). This is the order of Leo's text (As. 582). Lewis & Short prints *aegrē nimis* s.v. *aeger*, which is where the old order came from.

**Declined**: none.

**For Jack**
- Leo's line 582 has *nimis aegre risum contini*, with the old perfect *contini*. The record keeps Lewis & Short's *continuī* under Lewis & Short's reference. Cite it by Leo's line and text instead? Say if so.

### scēptrum
**Applied**
- sceptre: Verg. A. 1.57 (a poetic plural for one sceptre) is replaced by Verg. A. 1.78–79 *tū mihi quodcumque hoc rēgnī, tū scēptra Jovemque conciliās* (read in text), which supports the "kingly rule" part of the gloss.

**Declined**: none. **For Jack**: none.

### situs
**Applied**
- depend: added *in aliquō situm esse* (alternative), next to *in aliquō positum esse*. Evidence: Cic. Mur. 83 and Cic. Arch. 1 (Lewis & Short s.v. *sinō*). Added the Mur. 83 example and the Lewis & Short link to *sinō*.
- consist-in: added *situm esse in* (alternative). Evidence: Cic. Off. 1.4 and Cic. Tusc. 5.35 (Lewis & Short s.v. *sinō*). Added the Off. 1.4 example and the link.
- Table sense 5 lists `depend` and `consist-in`. The table's examples taken from Lewis & Short now carry the mark "(Lewis & Short s.v. *sinō*)".
- be-located: the Liv. 30.24.9 example and evidence printed Lewis & Short's own insertion "(sinū)". They now quote Livy's text, *sinum ab altō claudit, in quō sita Carthāgō est* (read in text), with new English and no mark.

**Declined**
- available: the note asked whether Gellius has *exspectēs* or *expectēs*. loci-gellius (II 29, 20) was checked against the edition and notes "text: *expectēs*". No change.

**For Jack**: none.

### suffrāgium
**Declined**
- Label on II.B.2: the table already says "chiefly post-Augustan (L&S), though Horace already has it". Nothing to do.
- do-as-youre-told: the Plaut. Bacch. example is correctly filed. The note itself says no change is needed, and I added no second example to vote.

**For Jack**: none.

### turbidus
**Applied**
- muddy: added *turbidus, turbida, turbidum* (alternative, "muddy, cloudy, murky (of water that has been stirred up)"). Evidence: Cic. Tusc. 5.97 *aquam turbidam et cadāveribus inquinātam* and Verg. A. 6.296 *turbidus hīc caenō vāstāque vorāgine gurges*, both read in text. The comment explains how it differs from *līmōsus* and *lutulentus*. Added the Tusc. 5.97 example and the link. Table sense 2 lists `muddy`.
- rough: added Plin. Ep. 8.17.1 *num istīc quoque immīte et turbidum caelum?* to the evidence for *turbidus*.

**Declined**: none. **For Jack**: none.

### Builder
- dēfēnsor: defender-player is a term of this word in a modern sense that Lewis & Short lacks. The table mentions it only in a note, and the word page should still link that record.
- ovis: the page for *ovis* should not pick up forms of *ōvum* (custard, hatch, tortoise, useful, omelette) or of *prōvideō, nōvī, novus*.

### Group G

## Group G: records acted on (2 December 2026)

Build (`--out /tmp/site-G`) passes; `consonantal_j.py --check` passes; `check_quantities.py`: 0 unexplained. No reviewed record was touched (all were drafts), so no review status changed.

### caeruleus
**applied**
- blue: *caeruleus* gets classical evidence, Caes. BG 5.14 (*omnēs sē Britannī vitrō īnficiunt, quod caeruleum efficit colōrem*) and Tac. G. 4 (*(caeruleī) oculī*), both (Lewis & Short), before Traupman 251.
- senses/caeruleus: verify3 flagged sense II.A (Verg. G. 1.453). The Latin is right: Lewis & Short's bracketed *(color)* is left out, as the table rules say. I took the supplied "(in the sun)" out of the English.

**declined**
- The homograph Caeruleus (the aqueduct): this is information only. Nothing to do.

**for Jack**: none.

### concilium
**applied**
- gathering: the Cic. Fin. 2.77 example (*… profitendae sint*) and the coetus evidence turned out to be Lewis & Short's wording s.v. *coitus*, not s.v. *concilium*. Their mark now says "(Lewis & Short s.v. *coitus*)", which matches the record's source line.

**declined**
- Caes. BG 1.40 for *concilium convocāre*: no record uses it. Nothing to do.

**for Jack**
- Fin. 2.77: Lewis & Short quotes it two ways. S.v. *coitus* it has *quae (opīniōnēs) in senātū, quae in omnī coetū conciliōque profitendae sint*; s.v. *concilium* it has *… quae apud populum, quae in omnī coetū conciliōque prōferendae sunt*. I could not reach an edition (Perseus and the Latin Library were unreachable from here) to say which is Cicero's text.

### effigies
**applied**
- portrait: the *effigiēs* comment ("more formal than *imāgō*") had no support. It now says what Lewis & Short says: the classical sense is a likeness made by copying its original, and of a statue or portrait in general the word is poetic and post-Augustan.
- model-copy: "Cic. N. D. 1.103" is now "Cic. N.D. 1.103", the commoner style in the records (206 against 45) and the one portrait uses.

**declined**: none. **for Jack**: none.

### gena
**applied**
- jaw: *malae, malārum* is now *mālae, mālārum f. pl.* (Lewis & Short *māla*). Added Cels. 8.1 (*mālae cum tōtō osse … immōbilēs sunt*, Lewis & Short) as classical evidence.
- cheek: *mālae, mālārum f. pl.* added as an alternative, with Plin. NH 11.157 (*īnfrā oculōs mālae hominī tantum, quās prīscī genās vocābant*) and Plaut. Cas. 2.6.55 (*ferī mālam illī rursum*), both (Lewis & Short), and the Lewis & Short source line for *mala*.
- cheek: the evidence line Cic. N.D. 2.143 now quotes *genae ab īnferiōre parte tūtantur subjectae lēniterque ēminentēs* (Lewis & Short).

**declined**: none.

**for Jack**
- Both records give the word in the plural form, *mālae, mālārum f. pl.*. Lewis & Short's lemma is *māla, mālae f.*, "usually in plur." Should it change to the singular in both, so that *mālam* links?

### lacertus (arm)
**applied**
- arm: *lacertus, lacertī m.* added as an alternative ("the arm, above all as strong and muscular"), with Cic. Tusc. 2.37 and Cic. Sen. 27 (both Lewis & Short), a comment, the Tusc. 2.37 example, and the Lewis & Short source line. I also removed a duplicate source line for *bracchium* (the same article cited at logeion.org and at logeion.uchicago.edu). senses/lacertus sense "1. II.A" now lists `arm`.
- upper-arm: Ov. Met. 1.501 (*bracchiaque et nūdōs mediā plus parte lacertōs*, Lewis & Short) added before Traupman 57.

**declined**
- The note giving Lewis & Short's numbering for Tusc. 2.37 and Brut. 64 is information only. Nothing to do.

**for Jack**: none.

### lacertus (lizard)
**applied**
- lizard: "Verg. Ecl. 2.9" is now "Verg. E. 2.9", as in undergrowth and the commoner style (161 against 42).
- senses/lacertus: the lizard's example is copied word for word from undergrowth. verify3 checks only the *lacertus* key; I checked the lizard against *lacerta* and the records.

**declined**
- The note on file naming and the *lacerta* divisions is information only. Nothing to do.

**for Jack**: none.

### miseria
**applied**
- misery: the bare "Cic." in the evidence is now its own line, Cic. Fin. 5.95: *ubi virtūs est, ibi esse miseria et aerumna nōn potest* (Lewis & Short).

**declined**: none. **for Jack**: none.

### nitidus
**applied**
- neat-tidy: the *nitidus* evidence now reads "Plaut. Stich. 65: *facite sultis, nitidae ut aedēs meae sint*". That is the line-number style and wording of the record's own example, which was read in a text, so the Lewis & Short mark and act-scene number are gone.

**declined**: none. **for Jack**: none.

### pabulum
**applied**
- fodder: the gloss is now "food for animals, fodder, pasture" (I dropped "; nourishment"). Added the example Cato Agr. 54.1 *būbus pābulum parāre*, "to get fodder ready for the oxen" (Lewis & Short).
- thought: I added Cicero's sentence as an example for "food for thought": *est enim animōrum ingeniōrumque nātūrāle quoddam quasi pābulum cōnsīderātiō contemplātiōque nātūrae* (Cic. Ac. 2.127, Lewis & Short s.v. *pābulum*).

**declined**
- The proposed term *animī pābulum* for thought. It would be our recasting of Cicero's *animōrum … quasi pābulum*, and no author has the phrase. Cicero's own sentence went in as an example instead, so senses/pabulum gets no concept.

**for Jack**: none.

### pravus
**applied**
- crooked: the *prāvus* gloss is now "crooked, misshapen; morally crooked, wrong". Added Cic. Fin. 5.46 (*sī quae in membrīs prāva aut dēbilitāta aut imminūta sunt*) and Hor. S. 1.3.48 (*(prāvus) tālus*), both (Lewis & Short). senses/pravus sense I now lists `crooked`.
- wrong-morally: added adjectival evidence ahead of the adverbial Ac. 1.37 line: Cic. Rosc. Com. 30 *nihil prāvum, perversum* and Cic. Tusc. 3.80 *quō prāvius nihil esse possit* (both Lewis & Short). I kept the Ac. 1.37 line because it supports the comment on *prāvē*.

**declined**: none. **for Jack**: none.

### rostrum
**applied**
- New record **snout** (`data/concepts/snout.json`, natura). Its term is *rōstrum, rōstrī n.* (recommended, classical), with evidence Cic. Div. 1.23 (*sus rōstrō*, Lewis & Short s.v. *littera*) and Cic. Div. 2.48 and Ov. Met. 1.536 (Lewis & Short). Example: *sus rōstrō sī humī A litteram impresserit*. Also "muzzle (of an animal)". Related: beak, pig, dog, nose, trunk-elephant. senses/rostrum sense I.A now lists `snout`.
- senses/rostrum: verify3 flagged II.B (Caes. BG 3.13). It is right as it stands: only Lewis & Short's bracketed *(navibus)* is left out.

**declined**: none. **for Jack**: none.

### secus (adverb)
**applied**
- New record **go-wrong** ("go wrong", sense "turn out badly", verb, verba). Terms: *secus accidere* (recommended; Cic. Fam. 6.21.2 *etiam sī secus acciderit*), *secus cēdere* (Sall. Jug. 20.5) and *secus cadere* (Tac. A. 2.80, 6.22), all (Lewis & Short). Example: Sall. Jug. 20.5. Related: turn-out-well, fail, badly, otherwise. senses/secus sense "1. II.A.2" now lists `go-wrong`.
- if-not: the *sīn* term is now *sīn (sīn minus, sīn aliter, sīn secus)*, with Plaut. Cas. 2.6.25 *sīn secus, patiēmur animīs aequīs* (Lewis & Short s.v. *secus*) and the comment to match. senses/secus sense 1 now lists `if-not`.
- otherwise (found along the way): a source line read "Cicero, *Ad Atticum* 1.2.1, checked for the lexicon's record *else* against the Perseus Latin texts". That is a standing note of method, and it now reads "Cicero, *Epistulae ad Atticum* 1.2.1."

**declined**
- The note on adding *sequius*/*sētius* to the table is information only. Nothing to do.

**for Jack**
- otherwise: the evidence line and example quote Plaut. Aul. 436 as *quid fēcimus, quid dīximus tibi secus quam vellēs?*. Lewis & Short (Aul. 3.2.22) prints *sequius quam velles*. If the edition reads *sequius*, the Latin needs correcting, and the line then illustrates the comparative. I could not reach an edition.

### secus (noun)
**applied**
- Nothing needed. The example (Liv. 26.47.1) matches both Lewis & Short s.v. *sexus* I.(b) and the record sex.

**declined**
- The two notes (drawn from *sexus*; file name) are information only. Nothing to do.

**for Jack**: none.

### situs
**applied**
- position: added the example *Messāna, quae sitū moenibus portūque ōrnāta est* (Cic. Verr. 2.4.3, Lewis & Short).

**declined**
- archaeology: Traupman's *hunc situm excavāvērunt* uses a modern sense. It is already sourced to Traupman, so no change.

**for Jack**: none.

### super
**applied**
- a-little: the English of Hor. S. 2.6.1–3 now ends "and a bit of woodland besides", as in where and Lewis & Short II.B.2.c.
- senses/super: verify3 flagged I.A (Caes. BC 2.10). It is right as it stands: Lewis & Short's *iniciunt* is our house *injiciunt*.

**declined**
- The homograph handling (the *superus* cross-reference and the split compounds) is information only. Nothing to do.

**for Jack**
- One style for the three *super* terms: on-top-of has bare *super*, over has *super (+ accusative)*, about-concerning has *super + abl.*. This is a matter of style, and changing it alters term heads and links. Also, no record has the adverb *super* as a term.

### unguis
**applied**
- New record **bite-ones-nails** ("bite one's nails", verb, corpus). Its term is *unguēs rōdere* (classical), with evidence Hor. S. 1.10.71 (Lewis & Short s.v. *unguis*) and a comment naming Propertius's *unguēs corrumpere dentibus*. Examples: the Horace line as Lewis & Short prints it, and a composed *Nōlī unguēs rōdere.* senses/unguis sense I.A.1 now lists `bite-ones-nails`.
- fingernail: *unguis* gets classical evidence ahead of Traupman: Hor. Ep. 1.7.51 (quoted as cut-ones-nails has it, read in a text) and Hor. S. 1.3.101 and Ov. Am. 1.7.64 (Lewis & Short).
- cut-ones-nails, *unguēs praesecāre*: the evidence now quotes Hor. AP 294 *praesectum … ad unguem* (Lewis & Short s.v. *praesecō*). A comment says the words are figurative, Lewis & Short prefers the reading *perfectum*, and the phrase itself is Morgan–Owens's.
- cut-ones-nails, *unguēs resecāre* (found along the way): the period went from `modern` to `classical`, with Val. Max. 3.2.15 (Lewis & Short s.v. *resecō*) as evidence, as fingernail already has it. Added the Lewis & Short source line for *reseco*.

**declined**: none.

**for Jack**
- *unguēs praesecāre* is still labelled `classical`, but no classical author has the verb phrase with nails. Horace's *praesectum … ad unguem* is figurative and the reading is disputed. Should it be `modern` (Morgan–Owens)?
- bite-ones-nails: the Horace edition probably prints the accusative *unguīs* where Lewis & Short has *unguēs*. I could not check, so the example keeps Lewis & Short's form and mark.

### builder
- secus: the adverb's page should not pick up *cecidit secus viam* (Vulg. Lc. 8.5, in bird), which is the late preposition.


# The twelfth pass: the last 160 words

The last words of the list: 93 more nouns, adjectives, and adverbs (*lupus*, *pānis*, *ūva*, *folium*, *īnfāns*, *ānulus*, *pellis*, *cēra*, …) and the 67 function words kept for the end (*atque*, *aut*, *dē*, *ex*, *sī*, *sed*, *enim*, *nam*, *ego*, *tū*, *noster*, *īdem*, *nihil*, *inter*, *sub*, …). In all: 153 changes applied, 34 proposals or notes declined, 27 points left for Jack, and 16 notes for the builder.

## For Jack

- **at**: The parser labels L&S's last two divisions of *at* (repeated *at*; *at* second in its clause) "!*?". The table cites them as `!*?.A` and `!*?.B`. They probably make a third main division in the printed dictionary. The `ls` values need to be checked against the printed page.
- **ergo**: diligent: the example Cic. Tusc. 1.31 *ergō arborēs seret dīligēns agricola, quārum aspiciet bācam ipse numquam* is the first half of a rhetorical question. As I recall the text, the sentence goes on *; vir magnus lēgēs, īnstitūta, rem pūblicam nōn seret?* L&S s.v. *serō* cites *lēgēs, īnstitūta, rem pūblicam* for this passage. Our English reads the clause as a plain conclusion ("So the diligent farmer will plant …"). You can quote the whole sentence ("Shall the diligent farmer plant trees …, and a great man not plant laws, institutions, the state?"), or keep the fragment, which does show *dīligēns*. I could not read the full text here, so I left it.
- **inter**: L&S cites Cic. Att. 2.4 (in keep-it-to-yourself) with no section, and I have not checked the section. Caes. BG 1.2.3: L&S gives "1, 2". The section 3 was added from the text by the drafter, and the passage is at 1.2.3 as I know it.
- **pretiosus**: value still lists "valuable" among its other names. Now that `valuable` has its own record, "valuable" could come off value's list ("be valuable" stays with *pretium habēre*).
- **quoad**: *De amicitia* is cited as both "Cic. Lael." (about 139 times) and "Cic. Amic." (about 132 times) across the records, the same passage under both labels in stay-close and introduce. This is a choice of house style, so I left it.
- **quoad**: L&S gives Caes. BG 4.11 and Liv. 2.25 without sections, and I have not checked the sections.
- **uterque**: The quantity of the genitive *utriusque*. L&S says "always with ĭ" and cites the poets. The term in both writes *utriusque*, but the records write *utrīusque* in bilingual (both the term *utrīusque linguae* and its evidence), build, we, sex, fan-supporter, negotiation, and classic-author. One of these is clearly wrong as it stands: bilingual's evidence Hor. C. 3.8.5 *docte sermōnēs utrīusque linguae* is a Sapphic line, and it scans only with a short *i* (*ŭ-trĭ-ŭs-quĕ*). You need to decide: either *utriusque* throughout, after L&S, or a ruling for the long *ī* in prose, with verse quoted as it scans. The term in both should then match. I did not change any of it, so that the records stay consistent until you decide.
- **ex**: The forms of the preposition: "ē, ex (+ ablative)" in from-place, out-of, and off; "ex, ē + abl." in of; "ex + abl." in according-to-rule and since-a-time; "ex (+ ablative)" in basis and due-to. The sense table needs a page headed *ex*, which only the forms beginning *ex* give. One form, e.g. "ex, ē (+ ablative)" everywhere, would make the page *ex* and drop the page *ē*. Which form leads is your decision.
- **intra**: L&S's references "Cic. Fam. 4, 4, 14" (*intra modum*) and "Fam. 9, 26, 9" (*epulari intra legem*) cannot be Purser sections. Both passages stand near the end of their letters (Latin Library text, which prints no section numbers here), probably 4.4.4 and 9.26.4. The new term is cited without a section. The sense table's example still reads "Cic. Fam. 9.26.9 (Lewis & Short)", in L&S's paraphrase *epulārī intrā lēgem*. The section needs checking in Purser.
- **sin**: else: *sīn aliter* answers only its alias "or else". The record's headword sense is *alius*, and if-not and otherwise already have *sīn aliter*. Drop it from else, or keep it with its present gloss ("or else, but if not, otherwise")?
- **sin**: Att. 1.2.1 *sīn aliter acciderit* (if-not, otherwise, else) is not the elliptical "but if not", since *aliter* goes with *acciderit*. The glosses still fit loosely. I added Ter. Ph. 116 to otherwise. Whether to change the English of the three examples is left to you.
- **sin**: Plaut. Merc. 3.4.2 in but-if is L&S's act-and-scene reference. The line number needs checking against Leo.
- **circā**: emotion, Quint. 6.2.26: the example and the loci row both begin *circā movendōs adfectūs in hoc posita est…*. That leaves *posita est* without its subject (*summa*), and the English "the secret … lies" translates that missing word. The drafter recalls the text as *Summa enim, quantum ego quidem sentiō, circā…*. I could not read Quintilian here. If the drafter is right, the example (and the loci row) should begin with *summa*.
- **extrā**: your-turn: the example *extrā ōrdinem* = "out of turn" is Traupman 399. Classically, *extrā ōrdinem* means "outside the regular order, as an exception" (Cic. Prov. Cons. 19, Clu. 85, Fam. 6.5.6, per L&S), not a player going out of turn. An example cannot carry a comment. Should it stay as Traupman's modern use, or go?
- **istīc**: *Quid istīc?* "oh, all right" is in a note of the table, not a sense, because Lewis & Short's adverb article lacks it. Do you want it as a sense labelled comedy? The oh-all-right record's evidence (Plaut. Trin. 573, Rud. 1331b) would serve.
- **nisi**: The table's note on comic *nisi* "only, but" (Ter. Ph. 475, and Ter. Heaut. 541–542 under encourage-hearten) rests on the text and the OLD, not on Lewis & Short. Lewis & Short's nearest division is I.C.6, *nisi quia*. Keep the note or drop it?
- **āridus**: dried-fruit's only term is our *frūctūs siccī*. Lewis & Short shows *āridus* as the attested adjective for dried fruit and figs (Plaut. Rud. 3.4.59; *fīcus ārida*, Vulg. Marc. 11.20). Should the description be *frūctūs āridī*? No instance of that phrase was found.
- **clam**: suspect-noun: Ter. Hec. 4.2.1 (= 577) is quoted as Lewis & Short prints it, *nōn clam mē est, tibi mē esse suspectam*. The editor says the line has *gnāte mī* after *est*. No edition of Terence is available here, so this is unchecked. If the editor is right, the line should be marked *nōn clam mē est, … tibi …* or quoted in full.
- **dūdum**: long-ago: the *dūdum* term still stands under "long ago", which it does not mean. Lewis & Short I.A has "a short time ago", and the record's own comment says so too. Now that it is under a-little-while-ago, I recommend deleting it from long-ago. *jamdūdum* stays. I did not delete a term without asking.
- **dūdum**: im-glad-youre-back: once the English is right, Amph. 683 shows someone puzzled by a welcome, not a glad welcome. Should it stay in that record?
- **īdem**: The editor says modern editions number the Sallust passage 20.4. I cannot check an edition here, so the citation follows Lewis & Short (20.5).
- **sollemnis**: No record has *sollemne* in the sense "usual, customary" (Lewis & Short II.B, chiefly post-Augustan). If you want it, Cic. Att. 7.6.1 *nostrum illud sollemne servēmus* would fit practice-custom. The drafter did not propose it and I did not add it.
- **fīnitimus**: senses/finitimus I.B cites "Cic. Rep. 2.9 (Lewis & Short)", which is Lewis & Short's book and chapter. The records cite *De re publica* by section, and I cannot check the section here. It may be 2.16; this is not verified.
- **sed**: enjoy: should the example *Sed etiam mē dēlectat basipilā lūdere.* ("But I also like to play baseball.", Traupman 42) stay? I checked it in Traupman's text: it is quoted word for word and the page is right. The objection is idiom: the sentence opens with *sed etiam* as English "But also …". Lewis & Short has *sed etiam* only after *nōn modo*, or as a climax inside one sentence (II.C: Cic. Att. 3.15.5). The record also has Aug. Conf. 1.9.15 *sed dēlectābat lūdere*. This is a matter of taste on a modern book's line, so I left it in place.
- **callidus**: none. Lewis & Short prints Cic. Ac. 2.94 as *ad fidem*, where Cicero's text reads *ad fīnem*. That example is not used anywhere, so nothing was done.
- **cubīle**: Lewis & Short gives only bare citations for the dog's bed, and neither text could be read here, so the record has no example.
- **porticus**: whether *porticus* should lead porch over the modern *pergula*.

## For the builder

- **uterque**: inter: Ter. Eun. 232–233 *quid inter est?* in difference is *interest* written in tmesis. A page for the preposition *inter* should not pick it up.
- **uva**: quoniam: greedy's Plaut. Aul. 9–10 (*is quoniam moritur*) is temporal "when", so it should not be shown as an example of causal "since" on the page for *quoniam*.
- **uva**: uva: flexible's Verg. G. 4.557–558 (*lentīs ūvam dēmittere rāmīs*) is a cluster of bees (L&S II.D), not a grape example.
- **uva**: mancipium: the sense table's forms read "mancipium (mancupium), mancipiī n." while the record has "mancipium, mancipiī n.". Check that the page joins them.
- **vapor**: tribus: the word's page should not pick up *tribus* "three" (cup, freelance, knot, multiply, or, pencil, rest, shopping-basket, storey, tie, trouble-bother) or words ending in *-tribus* (*mātribus, patribus, frātribus, lintribus*, …). Only donate (Suet. Aug. 57.2) and tribe have the noun.
- **vapor**: nihil: *nīl* in the nothing record is the same word as *nihil* (the table's forms line is *nihil (nīl), n. indecl.*). It should share the *nihil* table, not get a page of its own.
- **vīctus**: circā: doubt (Cic. Off. 1.30) and oppose (Hor. S. 2.2.135–136) contain *quōcircā*, not *circā*. The page for *circā* should not pick them up.
- **vīctus**: peccātum: mistake, people, and we have Petr. 75.1 *nēmō nostrum nōn peccat*, which is the verb *peccō*. The page for *peccātum* should not take it as an example of the noun.
- **vīctus**: peccātum: recognize-acknowledge, Ter. Heaut. 158 *peccātum ā mē maximum est*, may be the impersonal perfect passive of *peccō*. It should not be taken as an example of the noun without that caution.
- **vidēlicet**: aliquis: the table's head reads *aliquis, aliquid*, but *aliquid* has its own page (as a term of "something"). The two pages could share this table: its sense 2 and the adverbial sense 6 are *aliquid*.
- **virilis**: secundum: *quem Micipsa testāmentō secundum hērēdem scrīpsit* is the adjective *secundus* ("second heir"). The page for the preposition *secundum* should not pick it up.
- **tuus**: none from these notes. (fētus: the note on its examples elsewhere says they are filed correctly.)
- **ūllus**: (no page-pickup notes in this group)
- **unde**: infans: the examples under talk (Gell. 5.9.1) and powerless (Cic. Fin. 1.52) use *īnfāns* in the sense "mute, speechless". A page that lists the word's examples should file them there, not under "baby".
- **usquam**: None of the editor's notes for these words was a note about one word's page picking up another word's examples.
- **uter**: None of the notes for these words was a page-pickup note.

## What each group did

### Group A

## Group A: proposals and editor's notes applied (2 December 2026)

Words: at, quidem, census, decem, ergo, fulgor, inter, maleficium, neque, opportunus, pretiosus, quoad, sicut, totidem, uterque.

The build (`--out /tmp/site-A`) and `consonantal_j.py --check` pass. `check_quantities.py` reports nothing in the files I touched. verify3 now finds 0 examples that are not word for word for all fifteen words.

### at
**applied**
- at-least: added *sī nōn … at (certē) …* (alternative, classical, "if not …, at least …"), with evidence Cato Agr. 2.1, Catull. 30.11, and Quint. 12.11.31 (L&S II.C–D), and the example *sī tū oblītus es, at dī meminērunt*. The term is written without a comma so that `term_head` does not cut it at "sī nōn …". Added the L&S *at* link. senses/at sense 3 now lists `at-least`.

**declined**
- Ter. Eun. 3.1.41 (= Eun. 431) in sense 4: when only L&S's act-scene-line number is to hand, the drafting rules keep it with the (Lewis & Short) mark, and it already has that mark. I could not check the play's line here, so I left it.
- The *at enim* term (avoid) in actually: the note only gives information, and nothing needs doing.

**for Jack**
- The parser labels L&S's last two divisions of *at* (repeated *at*; *at* second in its clause) "!*?". The table cites them as `!*?.A` and `!*?.B`. They probably make a third main division in the printed dictionary. The `ls` values need to be checked against the printed page.

### quidem
**applied**
- at-least: added *quidem* (alternative, classical, "at least, at any rate (of the word it follows)"), with evidence Cic. N.D. 1.57 *ex mē quidem nihil audīre potuissēs* (L&S II) and that example. The comment gives *meā quidem sententiā*. This changes the proposal: the proposal named the phrase *meā quidem sententiā*, but that phrase is not in L&S's article (it is Ter. Ph. 335, in in-exchange-for). The word itself is what L&S supports for "at least". senses/quidem sense 2 now lists `at-least`. Added the L&S *quidem* link.
- truly: put Cic. Att. 6.5.1 *nunc quidem profectō Rōmae es* (L&S) before Traupman 332 as evidence for *quidem*.

**declined**
- Cic. Att. 9.2a.2 (*hōc quidem tempore*) as evidence: L&S s.v. *quidem* quotes it with *quidem*, but s.v. *nam* it quotes the same passage as *hoc tempore*, without *quidem*. The two articles disagree on the reading, so I did not use it.

**for Jack**: nothing.

### census
**applied**
- population: Liv. 3.22.1, 40.46.8 *cēnsum agere* (L&S) now stands first in the *cēnsus* evidence, then Caes. BG 1.29.3. The line Liv. 1.44.2, which shows the participle *cēnsa*, now comes third and is kept as supporting evidence.
- statistic: the *cēnsus* term had no evidence. It now has the same Livy line.

**declined**: nothing. (The participle homograph is noted only, and needs no action.)

**for Jack**: nothing.

### decem
No proposals or notes.

### ergo
**applied**
- so-what: added *Quid ergō?* (alternative, classical, "what then? why then? so?"), with evidence Plaut. Mil. 4.2.17 *quid ergō hanc dubitās colloquī?* and Cic. Off. 3.61, 3.81 (L&S II.B.2.b, "esp. freq."). Also added the example Cic. Att. 12.1.2 *… quid ergō opus erat epistulā?*, copied from therefore. Added the L&S *ergo* link. senses/ergo sense 2 now lists `so-what`.
- Plaut. Rud. 184b–c: follow (two places) and senses/ergo now write "184b–184c", as therefore does and as 36 of the 38 such citations in the records do.

**declined**: nothing.

**for Jack**
- diligent: the example Cic. Tusc. 1.31 *ergō arborēs seret dīligēns agricola, quārum aspiciet bācam ipse numquam* is the first half of a rhetorical question. As I recall the text, the sentence goes on *; vir magnus lēgēs, īnstitūta, rem pūblicam nōn seret?* L&S s.v. *serō* cites *lēgēs, īnstitūta, rem pūblicam* for this passage. Our English reads the clause as a plain conclusion ("So the diligent farmer will plant …"). You can quote the whole sentence ("Shall the diligent farmer plant trees …, and a great man not plant laws, institutions, the state?"), or keep the fragment, which does show *dīligēns*. I could not read the full text here, so I left it.

### fulgor
**applied**
- flash: the evidence Hor. C. 2.1.19 now quotes *fulgor armōrum*, not L&S's shorthand *armōrum*.
- lightning: added *fulgor, fulgōris m.* (alternative, classical, register *vōx plērumque poētica: Lucr., Verg., Ov.*), with evidence Lucr. 6.170 and Cic. Div. 2.44 (L&S I), and a comment that it is the poets' word for prose *fulgur*. Added the L&S *fulgor* link. senses/fulgor sense 2 now lists `lightning`.

**declined**: nothing. **for Jack**: nothing.

### inter
**applied**
- verify3: sense 1's example is now *quī … est inter Sēquanōs et Helvētiōs*, with the gap marked where L&S's bracketed *(mons Jura)* stands.
- between: the term *inter* had no gloss and no evidence, and its comment was a working note ("One of the card's useful spatial words for building."). It now has the gloss "between (two places, things, or people)", the grammar "preposition + acc.", and the evidence Caes. BG 1.2.3 and Liv. 5.35 *inter Padum atque Alpēs* (L&S II.A.1.a). I deleted the comment. The example Cic. Att. 6.1.12 (*inter sē*, "each other", already in among and each-other) is replaced by Caes. BG 1.2.3 and by Cic. Off. 1.89 *… quae est inter nimium et parum*, copied from excess. In the sources, the Cicero line is replaced by the L&S *inter* link.
- keep-it-to-yourself: added *quod inter nōs sit* (alternative, classical, "between ourselves, between you and me"), with evidence Sen. Ep. 12.2 and Cic. Att. 2.4 *quod inter nōs liceat dīcere* (L&S s.v. *inter* II.B.2.g), and the example Cic. N.D. 1.74 *nec cōnsultō dīcis occultē, sed quod inter nōs liceat, nē tū quidem intellegis*. Added the L&S *inter* link. senses/inter sense 5 now lists `keep-it-to-yourself`.

**declined**
- The parser's second "inter" article (*interordinium*): it is not a homograph and is not in the lexicon, so nothing needs doing.

**for Jack**
- L&S cites Cic. Att. 2.4 (in keep-it-to-yourself) with no section, and I have not checked the section. Caes. BG 1.2.3: L&S gives "1, 2". The section 3 was added from the text by the drafter, and the passage is at 1.2.3 as I know it.

### maleficium
No proposals or notes.

### neque
**applied**
- neither-nor: the example from Catull. 7.11–12 is now the whole couplet, *quae nec pernumerāre cūriōsī possint nec mala fascināre lingua*, "which neither the curious could count nor an evil tongue bewitch". The first line is as the latinitas loci collection has it. L&S s.v. *fascinō* cites *mala … lingua* with *fascināre* at Cat. 7.12, and the couplet scans as two hendecasyllables.

**declined**: nothing. **for Jack**: nothing.

### opportunus
**applied**
- suitable: added Caes. BG 2.8.3 *locō prō castrīs ad aciem īnstruendam opportūnō atque idōneō* (L&S s.v. *idōneus*) to the *opportūnus* evidence. The gloss is now "convenient, well-timed, well placed; suitable", which puts the senses of time and place first, as L&S I does.

**declined**: nothing. **for Jack**: nothing.

### pretiosus
**applied**
- New record `valuable` (adjective, pecunia): *pretiōsus, pretiōsa, pretiōsum* is recommended (classical), with evidence Cic. Fin. 2.91 *rēs pretiōsissimae* (opposed to *vīlissimae*) and Cic. Off. 3.89 (L&S I). The example is Ov. Am. 3.8.3 *ingenium quondam fuerat pretiōsius aurō*. Its other names are "precious (worth a lot)", "of great value", and "worth a lot". It is related to value, expensive, and cheap, and value and expensive now list `valuable` as related. senses/pretiosus sense 1 now lists `valuable`.
- expensive: put Sen. Ep. 87.4 *quī sordidō vehiculō ērubēscit, pretiōsō glōriābitur* (L&S II.A) before the Traupman pages in the *pretiōsus* evidence.

**declined**
- dear-beloved: "precious" there means "loved" (*cārus*), so nothing needs changing.

**for Jack**
- value still lists "valuable" among its other names. Now that `valuable` has its own record, "valuable" could come off value's list ("be valuable" stays with *pretium habēre*).

### quoad
**applied**
- extent: added *quoad possum (quoad ejus fierī potest)* (alternative, classical, "as far as I can (as far as possible)"), with evidence Cic. de Or. 2.291 *quoad facere potuī*, Tusc. 4.82, and Inv. 2.20 *ut quoad ejus fierī possit* (L&S I.II.B.2). The example Cic. Att. 12.15 *cui repugnō, quoad possum, …* is copied from cope. Added the L&S *quoad* link. senses/quoad sense 3 now lists `extent`.
- know: the comment on *quod sciam* now says that *quoad* means "as far as" only of what one can do (*quoad possum*, *quoad ejus fierī poterit*), not of what one knows. Before, it said that this happened only in phrases with *ejus*, which L&S I.II.B.2 contradicts.
- until-conjunction: added Caes. BG 4.11 *quoad ipse cum exercitū propius accessisset* (L&S) to the *quoad* evidence.

**declined**: nothing.

**for Jack**
- *De amicitia* is cited as both "Cic. Lael." (about 139 times) and "Cic. Amic." (about 132 times) across the records, the same passage under both labels in stay-close and introduce. This is a choice of house style, so I left it.
- L&S gives Caes. BG 4.11 and Liv. 2.25 without sections, and I have not checked the sections.

### sicut
**applied**
- funny: Cic. Fam. 7.32 is now Cic. Fam. 7.32.3 (L&S "7, 32, 3"), in the evidence, the example, and the line of sources.

**declined**: nothing. **for Jack**: nothing.

### totidem
No proposals or notes.

### uterque
**applied**
- "argue both sides": I added the phrase to debate and did not write a new entry, because it is a sense of debating that the record already touches (*disputō … in contrāriās partēs*). I added *in utramque partem disserere* (alternative, classical, "argue both sides, argue for and against"), with evidence Cic. de Or. 3.107 and Ac. 2.124 (L&S s.v. *uterque* I.A.1.b), and the example *utramque in partem multa dīcuntur*. I also added "argue both sides" and "for and against" to its other names, and the L&S *uterque* link. senses/uterque sense 2 now lists `debate`.
- both: the grammar line now says "usually with a singular verb" (L&S I.B.1: a plural verb occurs in Plautus, Cato, Caesar, and Sallust).

**declined**: nothing.

**for Jack**
- The quantity of the genitive *utriusque*. L&S says "always with ĭ" and cites the poets. The term in both writes *utriusque*, but the records write *utrīusque* in bilingual (both the term *utrīusque linguae* and its evidence), build, we, sex, fan-supporter, negotiation, and classic-author. One of these is clearly wrong as it stands: bilingual's evidence Hor. C. 3.8.5 *docte sermōnēs utrīusque linguae* is a Sapphic line, and it scans only with a short *i* (*ŭ-trĭ-ŭs-quĕ*). You need to decide: either *utriusque* throughout, after L&S, or a ruling for the long *ī* in prose, with verse quoted as it scans. The term in both should then match. I did not change any of it, so that the records stay consistent until you decide.

### builder
- inter: Ter. Eun. 232–233 *quid inter est?* in difference is *interest* written in tmesis. A page for the preposition *inter* should not pick it up.

### Group B

## Group B: proposals and editor's notes applied (2 December 2026)

Words: atque, quasi, cera, defectio, ex, gurges, intra, mancipium, ni, otiosus, principatus, quoniam, sin, tribunal, uva.

### atque
**applied**
- as-if: added *ac sī* (alternative, classical), with evidence Cic. Fam. 13.43 and Cic. N.D. 3.8 (L&S s.v. *atque* II.C), and the example *Egnatiī absentis rem ut tueāre, aequē ā tē petō ac sī mea negōtia essent*. Added the L&S *atque* link to sources. senses/atque sense 3 now lists `as-if`.
- and: the grammar of *atque (ac)* now ends "and hardly ever before c, g, or q" (L&S I.A.2: before c "very rare", before g and q "does not occur").

**declined**
- verify3 lists sense 5's example (Cic. Cat. 2.12) as not word for word. The only difference is that L&S prints *quis (eum) ita aspexit*: *(eum)* is L&S's bracketed explanation, and the drafting rules leave those out. Left as it is.

**for Jack**: nothing.

### quasi
**applied**
- as-if: added *quasi vērō* (alternative, classical, "as if (indeed)!"), with evidence Cic. Fam. 3.7.3 and Off. 3.39 (L&S I), and the example *quasi vērō venīre dēbuerint*. senses/quasi sense 2 now lists `as-if`.

**declined**: nothing. **for Jack**: L&S glosses *quasi vero* only as "just as though". The scornful sense, as the gloss and comment put it, is drawn from how Cicero uses it in the passages cited, not from anything L&S says.

### cera
No proposals or notes.

### defectio
**applied**
- revolt: the *dēfectiō* gloss is trimmed to "a falling away: desertion, revolt" (the "failing, giving out" half is L&S II and does not answer "revolt"). The evidence line Cic. Q. Fr. 1.4.4 now quotes *subita dēfectiō Pompejī*.

**declined**
- Tacitus Ann. 6.50 in the sense table: that is the modern chapter, where L&S has "6, 56 (50)". Citing the modern number is right, so no change.

### ex
**applied**
- from-day-to-day (not day, which the proposal named; this record is the exact sense, L&S's own "from day to day"): added *diem ex diē* (alternative, classical), with evidence Cic. Att. 7.26 and Caes. BG 1.16.5 (L&S s.v. *diēs*), and the example *diem ex diē exspectābam*. Added the L&S *dies* link. senses/ex sense 2 now lists `from-day-to-day`.
- due-to: added *ex (+ ablative)* (alternative, classical, "from, because of (the cause of a state)"), with evidence Cic. Rep. 2.21 *ex vulnere aeger* and Cic. Tusc. 2.25 *ex rēnibus labōrāre* (L&S III.E), and that example. Added the L&S *ex* link. senses/ex sense 6 now lists `due-to`.
- since-a-time: the evidence Liv. 26.19.5 (*ex quō*, the conjunction) is replaced by Cic. Phil. 14.20 *mē ex Kalendīs Jānuāriīs ad hanc hōram invigilāsse reī pūblicae* (L&S II.B).
- basis: added the evidence Cic. Att. 6.9.3 *intellēxī ex tuīs litterīs tē ex Turanniō audīsse* (L&S III.A) before Traupman 92.
- be-located: the example *portus ex adversō urbī positus* was cited as "Liv. 45.5 (L&S s.v. pōnō)". I checked Livy's text (the Latin Library's Book 45) and the passage is in 45.10: *qui portus … ex adverso urbi ipsi positus*. The example is now *portus … ex adversō urbī ipsī positus*, source "Liv. 45.10", English adjusted. opposite already cites 45.10 and is correct.

**declined**
- Bringing the preposition to one dictionary form: I made the change, then took it back. Under "ē, ex (+ ablative)" in every record, the word's page is "ē" and nothing is headed *ex*, so the build fails ("data/senses/ex.json is for “ex”, which has no page"). The forms stay as they were, and the new due-to term uses the existing "ex (+ ablative)". See for Jack.

**for Jack**
- The forms of the preposition: "ē, ex (+ ablative)" in from-place, out-of, and off; "ex, ē + abl." in of; "ex + abl." in according-to-rule and since-a-time; "ex (+ ablative)" in basis and due-to. The sense table needs a page headed *ex*, which only the forms beginning *ex* give. One form, e.g. "ex, ē (+ ablative)" everywhere, would make the page *ex* and drop the page *ē*. Which form leads is your decision.

### gurges
**applied**
- whirlpool: the evidence line "Liv. 21.5.14" now quotes *per mediōs gurgitēs* (Lewis & Short).

**declined**
- The surname *Gurges*: a name, not wanted in the lexicon.

### intra
**applied**
- limit: added *intrā modum* (alternative, classical, "within limits, short of the full measure"). I read it in Cicero's text (the Latin Library's Fam. book 4): *modicē hoc faciam aut etiam intrā modum*. It is cited as "Cic. Fam. 4.4", with that example. Added the L&S *intra* link. senses/intra sense 3 now lists `limit`.

**for Jack**
- L&S's references "Cic. Fam. 4, 4, 14" (*intra modum*) and "Fam. 9, 26, 9" (*epulari intra legem*) cannot be Purser sections. Both passages stand near the end of their letters (Latin Library text, which prints no section numbers here), probably 4.4.4 and 9.26.4. The new term is cited without a section. The sense table's example still reads "Cic. Fam. 9.26.9 (Lewis & Short)", in L&S's paraphrase *epulārī intrā lēgem*. The section needs checking in Purser.

### mancipium
**applied**
- slave: *mancipium, mancipiī n.* now has evidence: Hor. Ep. 1.6.39 *mancipiīs locuplēs eget aeris Cappadocum rēx* (L&S II.B.2), and Liv. 39.6.9 *vīlissimum antīquīs mancipium* (the record's own source in ancient and estimate).

**declined**
- The variant *mancupium* (the sense table's forms have it in brackets): no change to the records.

### ni
**applied**
- unless: the *nī* comment wrongly gave L&S as saying "frequent in comedy and poetry". It now reads that *nī* is the older form, from which *nisi* was made, and that L&S cites it from comedy and verse and from Cicero and Livy alike (Cic. Fam. 6.6.4, Liv. 32.31.2).

**declined**
- *Quidnī?* beside *Quid nī nōverim?* (know-the-way): the latter is a quotation of Ter. Ad. 573 and keeps its edition's spelling. Both spellings are in L&S.

### otiosus
**applied**
- take-it-easy: *Ōtiōsus estō.* now has the evidence Ter. Ad. 533 *Quīn tū ōtiōsus estō* (the record's own example) before Traupman 19.
- either: the example *in aurem utramvīs ōtiōsē dormīre* mixed L&S's *auris* phrase with *ōtiōsē*. It now reads as Terence and whichever have it: *in aurem utramvīs ōtiōsē ut dormiās*, source "Ter. Heaut. 342", English adjusted.

**declined**
- alone / available-free and Cic. Off. 3.1: L&S I.B.1 is "free from public business", a kind of leisure. The gloss "at leisure" covers it, so no change.
- The two abbreviations "Heaut." and "Haut." are both in wide use (176 and 85 times), so I made no change here.

### principatus
No proposals or notes.

### quoniam
**applied**
- give-thanks: the Ps. 135 example's source is now "Ps. 135 (136), 1" in the house style. The staging note ("said responsively, Dad … Theo …") is taken out of its English.

**declined**: none. The greedy note goes under builder.

### sin
**applied**
- New record **but-if** ("but if", conjunction, domain verba, draft 2026-12-02). The recommended term is *sīn*, with evidence Cic. Cat. 1.18 (L&S) and Cic. Fam. 14.4.3. *sīn autem* is an alternative, with evidence Cic. Lael. 14 and Plaut. Pers. 4.1.6 (L&S s.v. *sīn* I.A.3). Examples: Plaut. Merc. 3.4.2 (L&S) and Cic. Fam. 14.4.3 (copied from if-not). Related: if, if-not, otherwise. senses/sin sense 1 now lists `but-if`.
- otherwise: added the evidence Ter. Ph. 116 *sīn aliter, negat* (the elliptical use) beside Att. 1.2.1.

**for Jack**
- else: *sīn aliter* answers only its alias "or else". The record's headword sense is *alius*, and if-not and otherwise already have *sīn aliter*. Drop it from else, or keep it with its present gloss ("or else, but if not, otherwise")?
- Att. 1.2.1 *sīn aliter acciderit* (if-not, otherwise, else) is not the elliptical "but if not", since *aliter* goes with *acciderit*. The glosses still fit loosely. I added Ter. Ph. 116 to otherwise. Whether to change the English of the three examples is left to you.
- Plaut. Merc. 3.4.2 in but-if is L&S's act-and-scene reference. The line number needs checking against Leo.

### tribunal
No change: both notes confirm the records (court-law; run-down's *dē tribūnālī dēcurrit* is cited correctly s.v. *dēcurrō*).

### uva
**applied**
- grape: *ūva* now has classical evidence before Traupman: Cic. Sen. 53 *ā quā oriēns ūva sē ostendit* (the example in early-beginning), and Verg. G. 1.54 *hīc segetēs, illīc veniunt fēlīcius ūvae*, read in the Latin Library's text.

### builder
- quoniam: greedy's Plaut. Aul. 9–10 (*is quoniam moritur*) is temporal "when", so it should not be shown as an example of causal "since" on the page for *quoniam*.
- uva: flexible's Verg. G. 4.557–558 (*lentīs ūvam dēmittere rāmīs*) is a cluster of bees (L&S II.D), not a grape example.
- mancipium: the sense table's forms read "mancipium (mancupium), mancipiī n." while the record has "mancipium, mancipiī n.". Check that the page joins them.

### Group C

## Group C: records applied (2 December 2026)

Build: the shared checkout would not build because of another agent's file ("data/senses/ex.json is for “ex”, which has no page"), and it still failed a minute later. So I built a copy of HEAD with only my 25 files laid over it. `python3 scripts/build.py --out /tmp/site-C` passes there (17,984 files). In the checkout, `consonantal_j.py --check` passes and `check_quantities.py` reports 0 unexplained.

Passages marked "read in a text" were read in the Perseus canonical-latinLit texts in `/tmp/E-dl/cl`: Plautus (Leo), Caesar's *Gallic War*, and Livy. Every other quotation was taken from Lewis & Short and carries its mark. `verify3.py` lists no examples for any of my 15 words, either before or after my changes. Nothing was committed. Every record I changed was already a draft, so no `review` field was touched.

### vel
- **applied**
  - example: new alternative term *vel* ("for instance, take (bringing in one case among many)"; conjunction). Evidence: Cic. Fam. 2.13.1 *sed suāvīs accipiō litterās, vel quās proximē accēperam, quam prūdentīs!* and Ter. Heaut. 3.3.7 *vel heri in vīnō quam inmodestus fuistī* (both Lewis & Short). The Fam. sentence is added as an example. There is a new L&S link, and in the table sense II.C now lists example.
  - vel table, sense II.C: the example had *herī*. It now has *heri*, the house spelling (short final i, as in every record).
- **declined**: none · **for Jack**: none

### velut
- **applied**: example: new alternative term *velut* ("for instance, as for example"; adverb). Evidence: Cic. Verr. 2.4.95 *… velutī in hāc rē ajēbant* and Quint. 2.21.8 *aliae quoque artēs minōrēs habent multiplicem māteriam, velut architectonicē* (both Lewis & Short). The Quintilian line is added as an example. There is a new L&S link, and in the table sense II.B.1 now lists example. The dictionary form is bare *velut*, as in like-prep. The comment names *velutī*.
- **declined**: none
- **for Jack**: the editor's note on the table's forms line *velut (velutī)* only explains it, and needs no action. The long final *ī* follows *utī*, against Lewis & Short, which leaves it unmarked. `check_quantities.py` does not object.

### chorus
- **applied**
  - choir: the *chorus* term had only Traupman 290 as evidence. Cic. Phil. 5.15 *saltātōrēs, citharistās, tōtum dēnique cōmissātiōnis Antōniānae chorum* and Hor. A. P. 193 *āctōris partēs chorus officiumque virīle dēfendat* (both Lewis & Short) now stand before it.
  - choir: removed the second, duplicate Lewis & Short line (`logeion.org/chorus`).
- **declined**: none
- **for Jack**: choir leads with Morgan–Owens's modern *canentium chorus* rather than classical *chorus*. Now that *chorus* has classical evidence for a band of singers, it might lead.

### detrimentum
- **applied**
  - damage: new alternative term *dētrīmentum, dētrīmentī n.* ("harm, damage done"). Evidence: Cic. Mil. 70 *nē quid rēs pūblica dētrīmentī caperet* (L&S s.v. *committō*) and Cic. Brut. 4 *nostrō incommodō dētrīmentōque doleāmus* (L&S). The comment gives *afferre/īnferre*, *capere/accipere*, and *nihil dētrīmentī*. The Mil. 70 sentence is copied from entrust as an example. There are L&S links for *detrimentum* and *committo*, and in the table sense II.A now lists damage.
  - loss: the *dētrīmentum* evidence (Cic. Leg. 1.51) is now marked "(Lewis & Short s.v. *damnum*)".
  - loss: added the Caes. BC 1.59 sentence (*aut aliquō acceptō dētrīmentō …*), copied from halfway, as the word's own example.
- **declined**: none · **for Jack**: none

### extemplo
- **applied**
  - as-soon-as: new alternative term *extemplō ubi* ("the moment (that), the minute"), with register *vōx cōmica: Plaut.* Evidence: Plaut. Capt. 559 *crēdidī esse īnsānum extemplō, ubi tē appellāvit Tyndarum* (read in a text) and Traupman 87. The comment covers *extemplō* after *ut/postquam* (Ter. Hec. 3.3.13) and Plautus's *quom extemplō*. The Capt. line is added as an example. There is a new L&S link, and in the table sense 2 now lists as-soon-as.
  - at-once: the *extemplō* term had only Traupman 331. Plaut. Rud. 841 *quīn occīdistī extemplō?* and Liv. 39.48.1 *extemplō in invidiam, mox etiam in perniciem adulēscentī vertērunt* (both read in a text) now stand before it. The register is now *vōx sermōnis cotīdiānī: Plaut.; et in historiīs (Liv.)*: Terence was dropped, since Lewis & Short cites him once.
- **declined**: the proposed form *extemplō ubi (ut, postquam)*. With *ut* and *postquam*, *extemplō* stands in the main clause, so these are not one phrase. The comment mentions them instead.
- **for Jack**: none

### haud
- **applied**
  - certainly: new alternative term *haud dubiē* ("undoubtedly, without question"). Evidence: Sall. J. 102.1 and Quint. 10.1.85 (both L&S). The Quintilian line is added as an example, with an L&S link. In the table sense I.a, I.b now lists certainly.
  - probably: new alternative term *haud sciō an (+ subjunctive)*. Evidence: Cic. Tusc. 2.41 and Off. 3.6 (both L&S s.v. *an*). The Tusculans sentence is added as an example, with an L&S link for *an*. In the table sense I.d now lists probably.
  - not-bad: *Haud male.* was labelled classical with only Traupman as evidence. It has an ancient instance: Plaut. Epid. 359, where Stratippocles answers *Haud male.* (read in a text: Leo). That line is now the first evidence and an example. The sources gain lines for L&S *haud*, L&S *male*, and *Epidicus* 359. The phrase also occurs at Pers. 593 and Ps. (*hau male*), and at Stich. 118 in a line Leo deletes.
  - not: added Ter. Ad. 373–374 *Hem, Dēmea, haud aspexeram tē.* as an example of *haud* with a verb in comedy.
  - haud table, sense I.d: the example (Ter. And. 3.2.45) is quoted in Lewis & Short s.v. *an*, so it is now marked so.
- **declined**: none · **for Jack**: none

### inutilis
- **applied**
  - pointless: new alternative term *inūtilis, inūtile* ("useless, of no use, no good (for a job)"; with *ad* + gerund or the dative). Evidence: Caes. BG 4.29.3 *ad nāvigandum inūtilēs* (read in a text) and BG 2.16 *per aetātem ad pugnam inūtilēs* (L&S). The full BG 4.29.3 clause is added as an example. There are new lines for L&S and Caesar, and in the table sense I.A, I.B now lists pointless. This also answers the second note: the "useless" listed under pointless's `also` now has a term that means it.
  - worthless: the *inūtilis* term had only Traupman 409. Cic. Off. 3.31 *homō iners atque inūtilis* (L&S) now stands before it, with an L&S link.
- **declined**: none · **for Jack**: none

### marmor
- **applied**: none · **declined**: none · **for Jack**: none (no notes; verify3 clean)

### nihil
- **applied**
  - no-way: new alternative term *Nihil minus.* ("not in the least, nothing of the kind"). Evidence: Cic. Off. 3.81 *cadit ergō in virum bonum mentīrī, fallere? Nihil minus.* and Font. 23 *nihil vērō minus* (both L&S). The Off. line is added as an example, with an L&S link. In the table sense I.B.1, I.π now lists no-way.
  - nothing: the *nihil* comment now says that a second-declension adjective "usually" goes into the genitive. Lewis & Short has *nihil exspectātiōne vestrā dignum* (Cic. de Or. 1.137). something already said "usually".
  - rascal: the evidence "Cic. Tusc. 3.32.77 … (Lewis & Short), s.v. *homō*" is now "Cic. Tusc. 3.77 … (Lewis & Short s.v. *homō*)".
- **declined**: none
- **for Jack**: in comedy, *Nihil est.* means "it's no use" (Plaut. Truc. 4.3.76, Capt. 2.2.94; L&S I.ν). The composed examples under bruise and dont-worry use it for "it's nothing, it's all right", which Sen. Ep. 78.13 supports. The table already lists the comic sense under Other senses. Whether those examples need a word is yours to judge.

### panis
- **applied**
  - bread: the *pānis* term had only Traupman as evidence. Plaut. Asin. 200 *quom ā pistōre pānem petimus, vīnum ex oenopōlīō* (read in a text: Leo) and Sen. Ep. 90.23 *… fīnxitque pānem* (L&S) now stand before it, with a source line for *Asinaria*.
  - masculine-grammar: the English of Quint. 1.6.5 now reads "… whether fūnis is masculine or feminine, pānis would be the like word that settles it". The macron is restored, and the loose "may be its like" is gone.
- **declined**: none
- **for Jack**: L&S marks *oenopōlīum* with a long *ī* (Greek -εῖον). Two other records write *oenopolium* unmarked, so the word's links may split.

### pristinus
- **applied**: none needed. Both former and original-first are already listed under sense 1, and the Columella homograph is already in the table's notes.
- **declined**: none · **for Jack**: none

### quot
- **applied**: none · **declined**: none · **for Jack**: none (no notes; verify3 clean)

### sive
- **applied**: none · **declined**: none · **for Jack**: none (no notes; verify3 clean)

### tribus
- **applied**: none · **declined**: none · **for Jack**: none (page-pickup note only; see builder)

### vapor
- **applied**: steam: the term had no evidence. It now has Cic. N.D. 2.118 *aquārum vapōrēs, quī ā sōle ex agrīs tepefactīs et ex aquīs excitantur* (L&S). Cels. 6.8 *nārēs exulcerātās fovēre oportet vapōre aquae calidae* (L&S s.v. *foveō*), worded as in hot-water, is added as the first example, with an L&S link for *foveo*.
- **declined**: none
- **for Jack**: steam still has four composed examples (*Vapor surgit.* etc.), and the drafting rule allows two. I left them alone, since removing them was not asked.

### builder
- tribus: the word's page should not pick up *tribus* "three" (cup, freelance, knot, multiply, or, pencil, rest, shopping-basket, storey, tie, trouble-bother) or words ending in *-tribus* (*mātribus, patribus, frātribus, lintribus*, …). Only donate (Suet. Aug. 57.2) and tribe have the noun.
- nihil: *nīl* in the nothing record is the same word as *nihil* (the table's forms line is *nihil (nīl), n. indecl.*). It should share the *nihil* table, not get a page of its own.

### Group D

## Group D: what was done with the sense-table notes (2 December 2026)

Words: adulter, arbiter, circā, dōnec, extrā, honestās, istīc, mediocris, nisi, peccātum, propter, rīvus, sodālis, trīstitia, vīctus. None of the records I touched was `reviewed`, so no review state changed. My first two builds to /tmp/site-D failed on `data/senses/ex.json`, which is not my file. A copy without that file built cleanly, and the third build of the real checkout passed. `consonantal_j.py --check` passes, `check_quantities.py` reports 0 unexplained, and `standing_notes.py` is clean. `verify3.py` listed one example (arbiter, sense 4), which is fixed; it now lists none for any of my words.

### adulter
**Applied**
- adulterer: added Cic. Cat. 2.7 *quis gāneō, quis nepōs, quis adulter* (Lewis & Short) as the first evidence line. It is worded as in the debauchee record. Lewis & Short's "Cat. 2, 4" is the chapter; § 7 is the section.

### arbiter
**Applied**
- private-confidential: new alternative *remōtīs arbitrīs*, "with no one listening, with onlookers sent away". Evidence: Cic. Off. 3.112 and Liv. 2.4 (L&S s.v. *arbiter*). Its comment adds *sine arbitrō* (Liv. 27.28). Added an L&S *arbiter* link. Senses I → private-confidential.
- New entry arbitrator ("arbitrator", noun, res-publica). Terms:
  - *arbiter, arbitrī m.*, recommended: Cic. Off. 1.33 and Leg. 1.53 (L&S).
  - *disceptātor, disceptātōris m.*, alternative: Cic. Rep. 5.2 and Caes. BG 7.37.5 (L&S).
  
  Its example is Ter. Heaut. 3.1.90 *Vīcīnī nostrī hīc ambigunt dē fīnibus: mē cēpēre arbitrum.* (L&S), copied from the table. Draft, 2026-12-02. Senses II.A → arbitrator.
- referee: added Hor. C. 3.20.11 *arbiter pugnae* (L&S) as evidence before Traupman.
- judge / referee: "judge of a contest" moved from judge's `also`, where no term answered it, to referee's `also`.
- Sense table, sense 4 (II.C): the example *arbiter bibendī* supplied a word Lewis & Short only implies. I replaced it with Tac. A. 15.24 *dī potentium populōrum arbitrī*, "the gods, the rulers of mighty peoples" (L&S).

**Declined**
- witness (Att. 15.16a) and *Acadēmia* (a common vowel left unmarked): both notes say nothing needs changing.

### circā
**Applied**
- about-roughly: new alternative *circā (+ accusative)*, "about, around (a time or a number)". Evidence: Liv. 42.57.10 (L&S) and Plin. Ep. 9.36.1. Its comment says it is used of times from Livy on, with Cels. 2.6 for numbers, and that Cicero and Caesar say *circiter*. Added the Livy example *posterō diē circā eandem hōram…* (L&S) and an L&S link. Senses II.B.1–2 → about-roughly.

**Declined**
- *Circa* as a form of *Circē*, and the around note: nothing to do.

**For Jack**
- emotion, Quint. 6.2.26: the example and the loci row both begin *circā movendōs adfectūs in hoc posita est…*. That leaves *posita est* without its subject (*summa*), and the English "the secret … lies" translates that missing word. The drafter recalls the text as *Summa enim, quantum ego quidem sentiō, circā…*. I could not read Quintilian here. If the drafter is right, the example (and the loci row) should begin with *summa*.

### dōnec
**Applied**
- as-long-as: the comment now reads "In this sense Augustan and later (Horace, Ovid, Livy, Tacitus); Cicero has *dōnec* only for 'until' (Lewis & Short)." The old "ante-classical, poetic, and post-Augustan" applied Lewis & Short's general remark to sense I, where it says "perh. not till the Aug. period".

**Declined**
- Ov. Tr. 1.9.5 *sōspes* against L&S's *fēlix*: the records already follow modern editions.

### extrā
**Applied**
- serious-earnest: new alternative *extrā jocum*, "joking apart, seriously". Evidence: Cic. Fam. 7.16.2 (L&S s.v. *extrā*). Added the example *extrā jocum homō bellus est*, copied from joke, and an L&S link. Senses II.A (sense 3) → serious-earnest.
- outside:
  - The comment "One of the card's useful spatial words for building." is replaced. It now explains the adverb and the preposition with the accusative, and gives *intrā* as the opposite.
  - Added the grammar line, and evidence Cic. Leg. 2.58 *extrā portam Collīnam* and Hor. Ep. 2.1.31 (L&S).
  - Added a prepositional example: Cic. Quinct. 35 *fīnēs terminīque, extrā quōs ēgredī nōn possim* (L&S).
  - Added an L&S source link.

**For Jack**
- your-turn: the example *extrā ōrdinem* = "out of turn" is Traupman 399. Classically, *extrā ōrdinem* means "outside the regular order, as an exception" (Cic. Prov. Cons. 19, Clu. 85, Fam. 6.5.6, per L&S), not a player going out of turn. An example cannot carry a comment. Should it stay as Traupman's modern use, or go?

### honestās
**Applied**
- integrity: new alternative *honestās, honestātis f.*, "uprightness, moral goodness; in philosophy, the morally right". Evidence: Cic. Att. 7.11.1 *ubi est autem dignitās, nisi ubi honestās?* and Fin. 2.48 (L&S). Added the Att. 7.11.1 example and an L&S link. Senses II.A → integrity, beside honourable.
- honourable: the bare "Cic. Arch. 14 (Lewis & Short)" now has its quotation: *nihil esse in vītā magnopere expetendum nisi laudem atque honestātem*.

### istīc
**Applied**
- speak-up: new alternative *Istīc sum.*, "I'm listening, go on". Evidence: Ter. Hec. 1.2.39 *Auscultā. — Istīc sum.* and Cic. Fin. 5.78 (L&S s.v. *istīc*). Added the Cicero example (English as in the table) and an L&S link. Senses II → speak-up.
- speak-up: also corrected a source label that read "Lewis & Short: Lewis & Short: cedo (2)".

**Declined**
- The pronoun *istic, istaec, istuc* and the 'yes' example: the notes only explain; nothing to do.

**For Jack**
- *Quid istīc?* "oh, all right" is in a note of the table, not a sense, because Lewis & Short's adverb article lacks it. Do you want it as a sense labelled comedy? The oh-all-right record's evidence (Plaut. Trin. 573, Rud. 1331b) would serve.

### mediocris
Nothing to do: BG 5.44.6 is correct as the record has it.

### nisi
**Applied**
- only-merely: new alternative *nōn nisi*, "only (only if, only when, only by)". Evidence: Cic. Verr. 2.1.98 and Tac. A. 2.26 (L&S s.v. *nisi*, in its spelling *aput*). Its comment says the joined form is mostly post-Augustan, with Cicero's split *nisi … nōn* (de Or. 2.338). Added the example Plin. NH 2.96 *ēmicant et facēs nōn nisi cum dēcidunt vīsae*, copied from shooting-star, and an L&S link. Senses I.B.2–3 → only-merely.
- unless: new alternative *nisi forte*, "unless perhaps, unless of course". Evidence: Cic. Sen. 33 and Fat. 37 (L&S). Its comment covers the ironic use and *nisi vērō*. Added the de Or. 2.367 example, copied from adjourn. Senses II → unless.
- survey-questionnaire: "Caes. B.G. 5.13.4" → "Caes. BG 5.13.4", in the evidence and the example.

**Declined**
- unless, the "except" examples (Plin. Ep. 9.40.2, Tac. Agr. 30.5): the record already lists "except that" and "nothing but" under `also`, and its comment explains *nihil nisi* and *nisi quod*. That was the note's own alternative, so I changed nothing.
- Fam. 13.1.2 and the etymology: nothing to do.
- The Caesar line the proposal quoted (*nāvēs nisi in altō…*, BG 4.24) is not in Lewis & Short's *nisi* article; I did not use it for the new term. It stays as the table's example, word for word as the sea record has it.

**For Jack**
- The table's note on comic *nisi* "only, but" (Ter. Ph. 475, and Ter. Heaut. 541–542 under encourage-hearten) rests on the text and the OLD, not on Lewis & Short. Lewis & Short's nearest division is I.C.6, *nisi quia*. Keep the note or drop it?

### peccātum
Nothing applied (both notes are for the builder).

### propter
**Applied**
- stand-by: "Ter. Ad. 2.1.15 (Lewis & Short)" → "Ter. Ad. 170", in the evidence and the example. It is the same verse, which next-to cites by line from a text that was read.

**Declined**
- whether-or (Varr. RR 3.2.11, "by means of"): the English is right; it is only a caution for anyone reading the word page.

### rīvus
**Applied**
- stream: added Caes. BC 3.49 *omnia flūmina atque omnēs rīvōs, quī ad mare pertinēbant* (L&S) before the Traupman pages.
- channel-water: added Cic. Top. 33 *rīvōrum ā fonte dēductiō* (L&S) as a prose citation for the irrigation sense. Gave Verg. Ecl. 3.111 its text, *claudite jam rīvōs* (L&S).

### sodālis
Nothing to do.

### trīstitia
Nothing to do: both notes confirm the records.

### vīctus
**Applied**
- provide-for and provide: Cic. Off. 1.12 *ad cultum et ad victum* → *ad vīctum*, the noun with its long ī as diet writes it.

**Declined**
- The participle *victus* (homograph): no table needed.

### builder
- circā: doubt (Cic. Off. 1.30) and oppose (Hor. S. 2.2.135–136) contain *quōcircā*, not *circā*. The page for *circā* should not pick them up.
- peccātum: mistake, people, and we have Petr. 75.1 *nēmō nostrum nōn peccat*, which is the verb *peccō*. The page for *peccātum* should not take it as an example of the noun.
- peccātum: recognize-acknowledge, Ter. Heaut. 158 *peccātum ā mē maximum est*, may be the impersonal perfect passive of *peccō*. It should not be taken as an example of the noun without that caution.

### Group E

## Group E: records acted on (2 December 2026)

The build (`--out /tmp/site-E`) passes. At first it failed on `data/senses/ex.json`, which is not my file ("no entry has it as a word"); a later run went through. `consonantal_j.py --check` passes. `check_quantities.py` reports 0 unexplained. `verify3.py` lists one example for vidēlicet (see there); none for the other words.

### aliquis
**applied**
- thats-something (new entry, "that’s something"): *Est aliquid.*, recommended and classical. Evidence: Cic. Att. 3.15 *quod tē cum Culeōne scrībis dē prīvilēgiō locūtum, est aliquid* and Ov. F. 6.27 *est aliquid nupsisse Jovī* (both Lewis & Short). The Att. passage is the example. Added to `concepts` of aliquis sense II.C.1–2.
- something-will-turn-up: evidence Plaut. Truc. 2.4.15 *manē, aliquid fīet, nē abī* (Lewis & Short s.v. *aliquis*) added.

**declined**
- Plaut. Merc. 2.4.25 not added to something-will-turn-up. There *aliquid fiet, metuo* is "something bad will happen", which is not the hopeful sense of the record.

**for Jack**: none.

### āridus
**applied**
- dried-fruit: the example Plaut. Rud. 3.4.59 *fīcīs vīctitāmus āridīs*, "we live on dried figs" (Lewis & Short s.v. *āridus*), added with the Lewis & Short source line. No term was added and the sense table is unchanged.

**declined**
- *fīcī āridae* as a term of dried-fruit. It is one kind (dried figs), not the general noun, and it is a plain combination of words. Cato Agr. 99 is not in Lewis & Short's article.

**for Jack**
- dried-fruit's only term is our *frūctūs siccī*. Lewis & Short shows *āridus* as the attested adjective for dried fruit and figs (Plaut. Rud. 3.4.59; *fīcus ārida*, Vulg. Marc. 11.20). Should the description be *frūctūs āridī*? No instance of that phrase was found.

### clam
**applied**
- secretly: the grammar line becomes "adverb; preposition with the accusative (the ablative rare)", and the accusative citation (Plaut. Merc. 2.3.8 *clam patrem*) now comes first. Lewis & Short has the ablative only at Lucr. 1.476 and Caes. BC 2.32.

**declined**: none.

**for Jack**
- suspect-noun: Ter. Hec. 4.2.1 (= 577) is quoted as Lewis & Short prints it, *nōn clam mē est, tibi mē esse suspectam*. The editor says the line has *gnāte mī* after *est*. No edition of Terence is available here, so this is unchecked. If the editor is right, the line should be marked *nōn clam mē est, … tibi …* or quoted in full.

### dūdum
**applied**
- a-little-while-ago: *dūdum* added as an alternative, classical.
  - Gloss: "a little while ago, earlier (today), just now".
  - Register: the same as in long-ago.
  - Evidence: Plaut. Capt. 3.1.18 *nam ut dūdum hinc abiī, accessī ad adolēscentēs in forō* (Lewis & Short) and Plaut. Amph. 963.
  - Comment: it is not to be confused with *jam dūdum*.
  - Example: Amph. 963, copied from make-fun-of.
  - Added to `concepts` of dudum sense I.A, I.C, II.1.
- long-ago: the evidence quotation now reads *factum'st*, as Lewis & Short prints it.
- im-glad-youre-back: the English of Plaut. Amph. 683 becomes "…as if you hadn’t seen me just a little while ago".
- ahead-in-front: the English of Plaut. Amph. 602 becomes "for when you sent me on ahead home from the harbour earlier, before dawn". It keeps "on ahead" for *praemīsistī*.
- how-long-ago: *Quam dūdum?* gains the evidence Ter. Eun. 697 (*Quandō? — Hodiē. — Quam dūdum? — Modo.*, as when-question has it), with its source line.

**declined**: none.

**for Jack**
- long-ago: the *dūdum* term still stands under "long ago", which it does not mean. Lewis & Short I.A has "a short time ago", and the record's own comment says so too. Now that it is under a-little-while-ago, I recommend deleting it from long-ago. *jamdūdum* stays. I did not delete a term without asking.
- im-glad-youre-back: once the English is right, Amph. 683 shows someone puzzled by a welcome, not a glad welcome. Should it stay in that record?

### fascis
**applied**
- bundle: the example Hirt. BG 8.15.6 *fascēs strāmentōrum ac virgultōrum*, "bundles of straw and brushwood" (Lewis & Short), added before Pliny's figurative use.

**declined / for Jack**: none.

### īdem
**applied**
- also: *īdem, eadem, idem* added as an alternative, classical, in the lexicon's dictionary form, so it links to the existing word page.
  - Gloss: "also, at the same time (of one person or thing with a second quality)".
  - Grammar: "usually īdemque or et īdem".
  - Evidence: Cic. ND 3.80 *vir innocentissimus īdemque doctissimus* and Cic. Brut. 273 *ōrātiō splendida et grandis et eadem in prīmīs facēta* (both Lewis & Short).
  - Example: ND 3.80.
  - Added to `concepts` of idem sense II.A.1.
- same: the comment's "Sall. C. 20, Lewis & Short" becomes "Sall. C. 20.5, Lewis & Short".
- same: the example Cic. Div. 2.97 *exitus quidem omnium ūnus et īdem fuit* (Lewis & Short) added next to Traupman's *ūnus et īdem*. Traupman's example is kept.

**declined**
- *īdemque* not entered as a term of its own. It would have made a separate page for a form of *īdem*.

**for Jack**
- The editor says modern editions number the Sallust passage 20.4. I cannot check an edition here, so the citation follows Lewis & Short (20.5).

### itaque
**applied**
- therefore: "later in the sentence only from Livy on" becomes "later in the sentence rarely, and not before the Augustan age (Livy, Horace; Lewis & Short)".

**declined / for Jack**: none.

### mendācium
**applied**
- lie-tell: the evidence Cic. Mur. 62 *mendāciō fallere* (Lewis & Short) added after Plaut. Asin. 30.

**declined / for Jack**: none.

### noster
Nothing to act on.

### pellis
**applied**
- leather: *pellis, pellis f.* added as an alternative, classical, in the form fur gives it.
  - Gloss: "a hide, a skin (of an animal), raw or dressed; leather".
  - Evidence: Caes. BG 3.13 *pellēs prō vēlīs* and Juv. 3.150 *ruptā calceus alter pelle patet* (both Lewis & Short).
  - Example: Juv. 3.150, "one shoe gapes where the leather has split".
  - Added to `concepts` of pellis senses I and II.A, II.B.
- skin-and-bone (new entry, "skin and bone"): *ossa atque pellis*, recommended and classical, register *vōx cōmica: Plaut.*
  - Evidence: Plaut. Aul. 3.6.28 *ossa atque pellis tōta est* and Capt. 1.2.32 (Lewis & Short).
  - Example: Aul. 3.6.28, said of a lamb.
  - Added to `concepts` of the pellis sense "a person’s skin".
- camping: the `<em>` tags in "Caes. BC 3.13" and "Cic. Clu. 37" removed, in the evidence and in the example's source.
- camping: the comment now says *sub pellibus* is the phrase "of Caesar, Cicero, Livy, and Tacitus" (Lewis & Short: Cic. Ac. 2.4; Tac. Ann. 13.35, 14.38).

**declined / for Jack**: none.

### purpura
Nothing to act on.

### scūtum
**declined**
- The note on coat-of-arms (*scūtum gentilīcium* filed under the shield sense) is only information about the table. Nothing to do.

### sollemnis
**applied**
- formal-ceremonial: the comment's opening "First ‘yearly’" becomes: Lewis & Short puts "yearly" first, deriving the word from *sollus* and *annus*, and de Vaan (572, s.v. *sollus*) finds "with all due rites" more likely. De Vaan was read; the Nussbaum sentence is on p. 572. He is added to the record's sources.

**declined**: none.

**for Jack**
- No record has *sollemne* in the sense "usual, customary" (Lewis & Short II.B, chiefly post-Augustan). If you want it, Cic. Att. 7.6.1 *nostrum illud sollemne servēmus* would fit practice-custom. The drafter did not propose it and I did not add it.

### tū
Nothing to act on.

### vidēlicet
**applied**
- that-is-to-say: *vidēlicet* added as an alternative, classical.
  - Gloss: "namely, to wit, I mean".
  - Evidence: Cic. Leg. 2.24 *castē jubet lēx adīre ad deōs, animō vidēlicet* and Cic. Sest. 28 *conjūrātōs vidēlicet dīcēbat* (both Lewis & Short).
  - Comment: *scīlicet* has this sense only after Augustus.
  - Example: Leg. 2.24, worded as in the sense table.
  - Added to `concepts` of videlicet sense II.
- obviously: the ironic Cic. Fin. 2.75 is replaced as evidence by Cic. Caecin. 44 *quid metuēbant? Vim vidēlicet.* (Lewis & Short, I.A.γ). Fin. 2.75 is also taken out of the record's source line.
- like-prep: the English of Cic. Sen. 44 becomes "…because, you see, men are caught by it like fish".

**declined**
- verify3 lists sense I.B, Cic. Cat. 2.12 *homō vidēlicet timidus et permodestus vōcem cōnsulis ferre nōn potuit*. It differs from Lewis & Short only by leaving out Lewis & Short's own bracketed *(Catilina)*. docs/records.md says those brackets are not kept, so it is left unchanged.
- The note that the frequency list calls *vidēlicet* a conjunction needs no action: the record already has "adverb".
- The other examples of *vidēlicet* (sunshine, noun, rashness) need no change, as the editor says.

**for Jack**: none.

### builder
- aliquis: the table's head reads *aliquis, aliquid*, but *aliquid* has its own page (as a term of "something"). The two pages could share this table: its sense 2 and the adverbial sense 6 are *aliquid*.

### Group F

## Group F: what was done with the sense-table notes

The build on the shared checkout fails in a file that isn't ours: `data/senses/ex.json` is for "ex", which has no page. It still failed after a minute's wait. I copied the checkout, left `ex.json` out of the copy, and built that to `/tmp/site-F`: it built (18,000 files). `check_quantities.py` reports 0 unexplained, `consonantal_j.py --check` passes, and `verify3.py` lists 0 examples for all 15 words.

### ambiguus
- **applied**
  - up-in-the-air: new alternative term *in ambiguō esse*, with the evidence Tac. Agr. 5 *nōn sānē aliās magis in ambiguō Britannia fuit* (L&S s.v. ambiguus). The same line went in as an example, and the L&S ambiguus link under Sources.
  - The table's sense II.A now has concepts → up-in-the-air.
- **declined**: none.
- **for Jack**: none.

### armentum
- **applied**
  - cattle: new alternative term *armentum, armentī n.* (the same form as under herd), glossed as mostly plural *armenta*. Evidence: Cic. Phil. 3.31 and Lucr. 5.228 (L&S). The Cicero line went in as an example, and the L&S link under Sources.
  - The table's sense I now has concepts + cattle.
- **declined**: none. **for Jack**: none.

### clipeus
- **applied**: shield: the evidence is now in the plain style, "Cic. Fin. 2.97" and "Verg. A. 2.443", without italics.
- **declined**: none. **for Jack**: none.

### duplex
- **applied**: deceitful, the term *duplex*: added the evidence Hor. C. 1.6.7 (of Ulysses) and Catull. 68.51 (L&S II.2), and the register *hōc sēnsū vōx poētica: Hor., Catull.*
- **declined**: the "twice as much" note. The record's comment already sends amounts to *duplus*, and the gloss is right, so there was nothing to fix.
- **for Jack**: none.

### fecundus
- **applied**: productivity: Tac. Ann. 4.65 now carries L&S's quotation *mōns silvae frequēns fēcundusque*. I kept "Tac. Ann.": the records have 106 of it against 36 of "Tac. A.".
- **declined**: the note on a possible future entry for fertile or prolific. It made no proposal.
- **for Jack**: whether to settle on one style for Tacitus's Annals (Ann. or A.) across the lexicon.

### igitur
- **declined**: no action needed. The table already reads L&S III.A as meaning II.G.

### languidus
- **applied**: languid: the gloss is now in our own words ("faint, limp, sluggish, listless"), and Cic. Cat. 2.10 carries the quotation *hominēs vīnō languidī* (L&S).
- **declined**: the Martial 9.86/9.85 note. The example is marked as L&S's number, and the mark covers it.

### mille
- **applied**: thousand: the comment's "agrees like any number" became "is used like any number, as an adjective that does not change". **The record was reviewed, so it is set back to draft (2026-12-02).**
- **declined**: the note that the forms line differs. The record keeps *mīlia* as a term of its own on purpose, so I left both forms as they are.

### noverca
- **applied**: stepmother: the bare evidence "Cic." is now Cic. Clu. 199 *uxor generī, noverca fīliī, fīliae paelex* (L&S).
- **declined**: switching stepmother and take-it-easy from logeion.org to logeion.uchicago.edu. 1,036 records use logeion.org, so changing two would settle nothing.
- **for Jack**: whether to do one pass over the whole lexicon to a single Logeion host.

### peregrinus
- **applied**
  - New record **stranger** (sense "someone not from here", domain vectura). The recommended term is *peregrīnus, peregrīnī m.* (Plaut. As. 2.4.58, Cic. de Or. 1.249, L&S), with *hospes, hospitis m.* as alternative (Cic. Rab. Perd. 28, Brut. 172, L&S s.v. hospes II.B). It has three quoted examples.
  - The proposal's term *peregrīnus sum* is an example (*peregrīnus ego sum*), not a term.
  - immigrant: new alternative term *peregrīnus, peregrīnī m.*, a foreign resident (Cic. Off. 1.124, Verr. 2.4.77, L&S), with the L&S link and related → stranger.
  - foreign: the duplicated bare "Traupman 318" lines are gone from both terms, and the *peregrīnus* term now has Cic. de Or. 1.249 as L&S evidence for the noun.
  - The table now has I.A.2 concepts + stranger and I.B concepts → immigrant.
- **declined**: none.
- **for Jack**: whether *peregrīnus* should lead stranger. I put it first because L&S calls the noun "very freq. and class."

### qualis
- **declined**: no error. Traupman 147 has the dialogue *Quālis homō est illa?*, and 336 has "what kind of person is … ? *quālis homō est …?*", so both pages are right. (Traupman 155 gives *quī homō est …?*)

### secundum
- **applied**
  - dream: new alternative term *secundum quiētem*, "in one's sleep, in a dream". Evidence: Cic. Div. 1.48 and Suet. Aug. 94 (L&S s.v. secundum), and Cic. Div. 2.135 (L&S s.v. quiēs). L&S has no quotation to give as an example. I added L&S links for secundum and quies.
  - The table's sense "(straight) after (in time)" now has concepts → dream.
- **declined**: none.
- **for Jack**: the two records write the preposition differently. according-to-rule has *secundum + acc.* and along has *secundum (+ accusative)*. The whole lexicon mixes the two styles (about 52 "+ acc." against 43 "+ accusative"), so it is a house-style decision, not a one-record fix.

### solus
- Nothing to act on.

### tutela
- **applied**
  - adult: new alternative term *in suam tūtēlam venīre*, "come of age". Evidence: Cic. de Or. 1.180, Top. 44, and Brut. 195 (L&S s.v. tūtēla I.B). The comment gives Seneca's *tūtēlae suae fierī*. I added the L&S tutela link.
  - maintain: Plin. Ep. 2.17.3 is now 2.17.4, in the evidence and in the example. L&S s.v. capāx cites "Ep. 2, 17, 4". I also added Plin. NH 18.31 *ut vīllārum tūtēla nōn sit onerī* (L&S).
  - The table's sense I.B now has concepts → adult.
- **declined**: a comment on maintain that the sense is post-Augustan. That is a matter of taste, and the table already labels the sense.
- **for Jack**: the latinitas loci table `src/loci-plinius.md`, line 50, has the same slip (II 17, 3 for II 17, 4). That file is outside this repository, so I did not touch it.

### virilis
- **applied**
  - ability, *prō virīlī parte*: the evidence is now Cic. Sest. 138, with *haec quī prō virīlī parte dēfendunt, optimātēs sunt*, and Cic. Phil. 13.8 (L&S s.v. virīlis). That replaces "Cic. Sest. 138; Liv. praef. 2 (L&S s.v. pars)": L&S's pars article only points to virīlis. Liv. 10.8.4 has the other word order, *prō parte virīlī*, so I left it out. I added the L&S virilis link.
  - toga, *toga virīlis*: the bare "Lewis & Short s.v. virīlis" is now Cic. Lael. 1 *sūmptā virīlī togā* (L&S s.v. toga) and Cic. Phil. 2.44 *sūmpsistī virīlem togam quam statim muliebrem stolam reddidistī* (L&S s.v. virīlis), with the L&S virilis link.
- **declined**: none. **for Jack**: none.

### builder
- secundum: *quem Micipsa testāmentō secundum hērēdem scrīpsit* is the adjective *secundus* ("second heir"). The page for the preposition *secundum* should not pick it up.

### Group G

## Group G: records and tables acted on (2 December 2026)

Build `--out /tmp/site-G` passed, and so did `consonantal_j.py --check` and `check_quantities.py`. Texts that Lewis & Short only cites were checked against the Perseus texts (Parry's Terence, Magnus's Ovid, Fairclough's Horace, Purser's Cicero letters) where that was possible.

### ambō
- applied: none (no proposals or notes)
- declined: none
- for Jack: none

### atquī
- applied: however: the second evidence line of *atquī* was Cic. Sen. 66, which is the minor-premise *atquī* (L&S II.D). Replaced with Cic. Sest. 79 *Atquī nē ex eō quidem tempore id ēgit Sēstius* (L&S I).
- declined: the note doubting the example *Quīn ego maneō. — Atquī jam dabitur.* (Ter. Heaut. 737–738). Parry's text has it exactly so (737d, 738), so no change was needed.
- for Jack: none

### concursus
- applied: gathering: *concursus, concursūs m.* added as an alternative (a crowd that collects of itself). Evidence: Caes. BC 1.76 and Cic. Att. 5.16.3. Example: Att. 5.16.3. The table's sense I now lists it.
- applied: crash-collision: *concursus* added as an alternative ("a collision, a clash"). Evidence: Caes. BC 2.6 (of ships) and Cic. N.D. 1.66 (of atoms), both marked Lewis & Short. Table sense II.A.1 now lists it.
- applied: protest-demonstration: Cic. Att. 5.16.3 (L&S I) added as evidence ahead of Verr. 2.4.52. "Often with populī" was taken out of the grammar line, since it rests only on Morgan–Owens, whom the comment already credits. The English of the Verrines example changed from "what a gathering" to "what an uproar", which is L&S I.B.
- for Jack: on crash, the classical noun *concursus* stands below Traupman's post-classical *collīsiō* (recommended). Should *concursus* lead the noun?

### ecquis
- applied: yes-no-question: *ecquid* (adverb) added as an alternative. Evidence: Plaut. Aul. 269–270 *ecquid audīs?*, which the lexicon already has, and Cic. Clu. 71 (L&S). The Plautus line was added as an example, and the table's sense II.A now lists the record.
- applied: someone: the term changed from bare *ecquis* to *ecquis, ecquid*, L&S's headword and the table's form.
- for Jack: none

### fētus
- applied: offspring: the evidence line Cic. Leg. 1.25 (the earth's bearing, L&S I.B) was replaced with Cic. N.D. 2.128 *quae multiplicēs fētūs prōcreant, ut suēs, ut canēs*.
- applied: new record **litter-young** ("litter", young animals born at one birth; natura). *fētus* is recommended, with N.D. 2.128 as evidence. The example is Phaedr. 1.19.3–5, copied from get-obtain. Table sense II now lists it.
- verify3: the N.D. 2.128 example differs from L&S only by L&S's bracketed *(bestiae)*, which the rules leave out. No change.
- declined: none. The adjective homograph needs no action.

### impār
- applied: lopsided: *impār, imparis* added as an alternative. Evidence: Hor. Ep. 1.1.96 and Ov. M. 8.661, both read in the text. Example: *vel sī toga dissidet impār, rīdēs* (Hor. Ep. 1.1.96–97). Table sense 2 now lists it.
- applied: cope: the repeated "Traupman 297" line was removed, and Liv. 27.1.7 *pār audāciā Rōmānus, cōnsiliō et vīribus impār* (L&S) added.
- applied: leg-furniture: Ov. M. 8.661 *mēnsae sed erat pēs tertius impār* checked against Magnus's text, and right as the record has it (L&S s.v. *impār* misquotes it as 8.662). The "(Lewis & Short)" mark was dropped from the evidence and the example, and from the impār table.

### largus
- applied: reasonable: Hor. Ep. 2.2.215 is now quoted as printed, *nē pōtum largius aequō rīdeat*, in the example (English adjusted to match) and in the comment. drunk: the comment now has *pōtum largius aequō* and explains the accusative.
- for Jack / other group: the table **largior.json** (not mine) still has *pōtus largius aequō* in a note.

### modius
- applied: together: the ellipsis that L&S does not print was removed (*multōs modiōs salis simul edendōs esse*). many: "bushels" changed to "pecks".
- for Jack: the lexicon cites De amicitia as both "Cic. Lael." (about 114 records) and "Cic. Amic." (about 84). Which should it use throughout? The tables expleo, multus, and sal (not mine) still say "bushels".
- declined: removing "bushel" from corn-measure's search names. It does no harm.

### nurus
- applied: daughter-in-law: added Ter. Hec. 201 *ūnō animō omnēs socrūs ōdērunt nurūs*, read in Parry. The table's source changed from "Ter. Hec. 2.1.4 (Lewis & Short)" to "Ter. Hec. 201".

### piger
- applied: lazy: added Cic. Fam. 7.17.1 *interdum piger, interdum timidus in rē mīlitārī vidēbāre* (L&S) as the first evidence for *piger*.
- declined: rowing, Tac. Agr. 10. The record is right, as the note itself says.

### quantus
- applied: new record **as-far-as-i-can-tell** (phrase; sermo):
  - *quantum suspicor*, recommended, from Ter. Eun. 142, read in Parry, where it stands as *ego quantum suspicor*.
  - *quantum audiō*, alternative, from Ter. And. 423b, read in Parry (*Herus, quantum audiō, uxōre excidit*).
  - *quod sciam*, alternative, copied from know.
  - Two Terence examples. Table sense II.A now lists the record.
- applied: possible: *quantum pote* is confirmed in Purser's text of Cic. Att. 4.13.1 (*scrībās ad mē quantum pote*), so L&S s.v. *quantus*'s *quantum potest* is the slip. The evidence now quotes Purser, without the L&S mark.
- for Jack: should the table's L&S act-scene citations (Ter. And. 2.5.12 = 423b; Heaut. 3.1.15) be changed to line numbers? The table's wording is L&S's (*erus*), while Parry has *Herus*, so I left them.

### sēcūritās
- applied: new record **peace-of-mind** (verba):
  - *sēcūritās* recommended, with Cic. Tusc. 5.42 and N.D. 1.53 as evidence.
  - *tranquillitās animī* as an alternative, from Cic. Off. 1.69.
  - Example: Off. 1.69 (L&S). Table sense I.A now lists the record.
- applied: security: the evidence was reordered so that Vell. 2.98.1 (the record's sense) comes before Tusc. 5.42.

### sub
- applied: foot-of-a-mountain: *sub monte (sub colle)* added as an alternative, with Caes. BG 1.48 and 7.49 (L&S) as evidence. Table sense I.A.2 now lists it.
- applied: by-a-time: the evidence Liv. 42.45.1 *sub idem tempus*, wrongly marked as from L&S s.v. *sub*, was replaced with Caes. BC 1.28 *Pompejus sub noctem nāvēs solvit* (L&S II.B.1).
- applied: just-now: the term *sub (+ acc.)* ("just before an event") was removed, since *sub* never means "a moment ago", together with its now-unused L&S source line. *just-now* was also taken out of the table's sense II.B.1.
- for Jack: just-now still lists "just before" among its search names, but nothing in it answers that now. Remove it?
- declined: reach-range *sub meō ictū* (Traupman 369). L&S does not support the ablative, but it does not contradict it either; this is a matter for Jack, and I left it unchanged.

### tuus
- applied: obligation: *tuum (meum) est + infinitive* added as an alternative. Evidence: Ter. And. 678, read in Parry, and Plaut. Stich. 5.4.36 (L&S). The And. 678 line was added as an example, and the table's sense I.A.2 now lists the record.

### builder
- none from these notes. (fētus: the note on its examples elsewhere says they are filed correctly.)

### Group H

## Group H: records acted on (2 December 2026)

Build: the plain run of `build.py --out /tmp/site-H` failed twice, a minute apart, on `data/senses/ex.json` ("ex" has no page), which is not one of my files. A copy of the checkout with that one file taken out built cleanly (17,999 files) with all my changes. `consonantal_j.py --check` passes. `verify3.py` reports 0 for all fifteen words after the fix under convīcium.

### anceps
**Applied**
- unclear-uncertain: evidence Cic. Marcell. 5 → Cic. Marcell. 15. Lewis & Short s.v. *bellum* cites the same line as "Marcell. 5, 15".
- risk: the evidence of the *anceps* term, Traupman 371 → Traupman 372. "risky anceps, ancipitis" stands after the BOOKPAGE 372 marker. The page list in `sources` already had 372.

**Declined:** none. **For Jack:** none.

### aut
**Applied**
- rather: new term *aut potius* (alternative, classical, "or rather (correcting oneself)"). Evidence: Cic. Verr. 2.3.119 and Cic. Leg. 1.40 (Lewis & Short). Also an example, *Errāvit, aut potius īnsānīvit Aprōnius?*, and a Lewis & Short link for *aut* in `sources`. Senses: added `rather` to the II.C, II.F.4 sense.

**Declined:** none. **For Jack:** none.

### convīcium
**Applied**
- noise: new term *convīcium, convīciī n.* (alternative, "an uproar, the din of shouting or quarrelling voices"). Evidence: Cic. Verr. 2.5.28 and Cic. Arch. 12 (Lewis & Short). Its comment covers the frogs in Phaedrus and the spelling *convītium*. Also an example, Plaut. Bacch. 4.8.33 *nē clāmōrem hīc faciās neu convītium*, and a Lewis & Short link. Senses: added `noise` to sense I, II.A.
- abuse-insults: the evidence line "Ter. Ad. 2.1.26: convīcium facere" is filed by Lewis & Short under the noise sense. Replaced it with "Cic. Att. 1.14.5: alicui convīcium facere (Lewis & Short)".
- senses/convicium: the II.B example now reads *convītiō*, as Lewis & Short prints it (verify3).

**Declined**
- The note on the spelling *convītium*: nothing to do. The table's notes and the new comment already say it.

**For Jack:** none.

### ego
**Applied**
- i: the *egomet* evidence now reads "Plaut. Amph. 2.1.60", the abbreviation the records mostly use.

**Declined:** none. **For Jack:** none.

### fīnitimus
**Applied**
- neighbour: the noun term's evidence was Cic. Planc. 22, which Lewis & Short files under the adjective. Replaced it with Cic. Sull. 58 *fīnitimī ac vīcīnī* (Lewis & Short, substantive). This also removes the misspelt *Atīnātibus*.
- adjacent: the bare "Lewis & Short s.v." became two citations, Cic. Planc. 22 *sumus enim fīnitimī Ātīnātibus* (with long Ā) and Caes. BG 2.2.3 *Gallī Belgīs*. Added a comment: "With the dative, bordering on a place or people."

**Declined**
- The variant *fīnitumus*: optional, so left out.
- Rep. 2.9 as the noun's evidence: I used Sull. 58 instead, whose section is certain.

**For Jack**
- senses/finitimus I.B cites "Cic. Rep. 2.9 (Lewis & Short)", which is Lewis & Short's book and chapter. The records cite *De re publica* by section, and I cannot check the section here. It may be 2.16; this is not verified.

### inermis
**Applied**
- expose-danger: the English of the Tac. H. 3.5 example now reads "so that the provinces should not be left without troops, exposed to the barbarian peoples". Lewis & Short I.A.2 gives this passage the sense "without an army".

**Declined**
- The variant *inermus*: the note itself says it is not needed.

**For Jack:** none.

### latebra
No proposals or notes; verify3 clean.

### muliebris
**Applied**
- effeminate: new term *muliebris, muliebre* (alternative, "womanish, unmanly (as a reproach)"). Evidence: Cic. Tusc. 2.15 (Lewis & Short). Also the example *muliebris ēnervātaque sententia* and a Lewis & Short link. Senses: added `effeminate` to I.B.

**Declined**
- Rewording the gloss of *certāmen muliebre* in senses `other`. "A contest over whose wife was best" is a fair reading of Liv. 1.57 (the princes' wager settled by Lucretia), and Lewis & Short's "dē mulieribus" fits it.

**For Jack:** none.

### nūtrīx
**Applied**
- nanny: the evidence of *nūtrīx*, a bare "Cic.", is now Cic. Tusc. 3.2 *cum lacte nūtrīcis errōrem sūxisse* (Lewis & Short). The gloss "nurse, nanny" is now "wet-nurse, nurse". The gloss of *nūtrīcula* is now "a nurse (diminutive)".

**Declined:** none. **For Jack:** none.

### plānus
**Applied**
- plain-land: new term *plānum, plānī n.* (alternative, "level ground, the flat (as against the hills)"). Evidence: Sall. J. 49.6 (Lewis & Short) and Liv. 21.37.6. The Livy line is copied from the three-days record. Added that line as an example, and a Lewis & Short link. Senses: added `plain-land` to I.B.
- prove: new term *plānum facere* (alternative, "make plain, show clearly", grammar "phrase: faciō, facere, fēcī, factum"). Evidence: Cic. Verr. 1.40 and Lucr. 2.932 (Lewis & Short). No example: Lewis & Short gives only fragments. Senses: added `prove` to II.B.

**Declined:** none. **For Jack:** none.

### quemadmodum
**Applied**
- how: the second evidence line (Sen. Ep. 47.11, the "as … so" use) is replaced by Cic. Rosc. Com. 55 *quemadmodum ab eō posteā exēgistī?* (Lewis & Short). The gloss is narrowed to "how, in what way". The comment now reads: "In direct and indirect questions. Answered by *sīc*, it means 'as' (see as)."

**Declined:** none. **For Jack:** none.

### sed
**Applied**
- but: added to the *sed* comment: "Old texts also write *set*."

**Declined:** none.

**For Jack**
- enjoy: should the example *Sed etiam mē dēlectat basipilā lūdere.* ("But I also like to play baseball.", Traupman 42) stay? I checked it in Traupman's text: it is quoted word for word and the page is right. The objection is idiom: the sentence opens with *sed etiam* as English "But also …". Lewis & Short has *sed etiam* only after *nōn modo*, or as a climax inside one sentence (II.C: Cic. Att. 3.15.5). The record also has Aug. Conf. 1.9.15 *sed dēlectābat lūdere*. This is a matter of taste on a modern book's line, so I left it in place.

### tālis
**Applied**
- such, previously: the two records now give Phaedr. 3.1.5–6 one translation, the closer one, which keeps *dīcam*: "O sweet breath! How good must I say you were before, when your leavings are such as these?"
- such: added to the *tālis* comment: "Alone it is often emphatic: *tālis vir*, a man like you, so distinguished a man." (Lewis & Short II.)

**Declined:** none. **For Jack:** none.

### ūllus
**Applied**
- any: the comment credits Lewis & Short with *ūllus* after *vix*, which the article does not give. It now reads "So after *nōn, nec, nēmō*, and *sine*, and in questions that expect the answer no", which is what the article cites.

**Declined:** none. **For Jack:** none.

### builder
- (no page-pickup notes in this group)

### Group I

## Group I: what was done with the sense tables' notes

The build (`--out /tmp/site-I`) passed on the second try. The first try failed in `data/senses/ex.json`, which is not one of my files. `consonantal_j.py --check` is clean, and `check_quantities.py` reports 0 unexplained. `verify3.py` listed nothing for any of the fourteen words.

### anguis
- **applied**: snake: two classical evidence lines for *anguis* beside Traupman 144 (Cic. N.D. 1.101, which Lewis & Short cites as N. D. 1, 36; Hor. A. P. 187).
- **declined**: none.
- **for Jack**: none.

### autem
- **applied**: look: new alternative term *Ecce autem!* ("but look!"), with evidence from Ter. Eun. 2.3.6, Cic. Clu. 14, and Liv. 7.35.10 (Lewis & Short s.v. *autem*), and the *autem* link added to sources. The senses table's sense II.B.9 now lists `look`.
- **applied**: however: the evidence for *autem* (Cic. Fam. 14.18.2 *maximē autem date operam*, which is transitional, not contrastive) is replaced by Cic. Fam. 16.22 *ego hīc cessō … legō autem libentissimē* (Lewis & Short I). The record had been reviewed, so it is set back to draft, 2026-12-02.
- **declined**: none.
- **for Jack**: none.

### crux
- **applied**: cross-shape: the only evidence for *crux* was "Traupman 51, 286: the suit of clubs", which belongs to the clubs record. It is replaced by Cic. Verr. 2.1.7, Cic. Pis. 42, Tac. Ann. 15.44, and Hor. Ep. 1.16.48 (Lewis & Short I.B, references only), and by Prud. Cath. 6.129–132 *crucis figūra* (the quotation the sign record already has). The Traupman line under Sources went with it, since nothing else in the record cites it.
- **declined**: the notes on clubs and on the gibbet having no example need no action.
- **for Jack**: none.

### enim
- Nothing proposed or noted.

### folium
- **applied**: leaf: evidence added for *folium* (Cic. de Or. 3.179; Caes. B.C. 3.58.3; both Lewis & Short). The repeated Lewis & Short *folium* line under Sources is removed.
- **declined**: none.
- **for Jack**: Lewis & Short's Plaut. Men. 2.3.24 is thought to be Men. 375 in line numbering, but that was not checked against an edition.

### infans
- **applied**: child: the evidence Cic. Div. 1.121 *cum īnfāns esset* is filed by Lewis & Short under I, "mute" (Croesus's son). It is replaced by Caes. B.G. 7.28 *nōn mulieribus, nōn īnfantibus pepercērunt* (Lewis & Short III.a).
- **applied**: baby: Cic. Fin. 2.33 *nātūra movet īnfantem* (Lewis & Short) added beside Traupman.
- **declined**: none.
- **for Jack**: none.

### latrocinium
- Both notes say the records are right. Nothing to do.

### multus
- **applied**: very-early: new alternative *multō māne* (Cic. Att. 5.4.1, Lewis & Short s.v. *multus*), and the *multus* link added.
- **applied**: average: new alternative *ūnus ē multīs* (Cic. Fin. 2.62; Cic. Brut. 274; both Lewis & Short s.v. *multus*), with *ūnus dē multīs* (Off. 1.109) in the comment.
- **applied**: make-a-long-story-short: new alternative *nē multa* (Cic. Clu. 181; *nē multīs*, Clu. 47; both Lewis & Short s.v. *multus*).
- **applied**: long-winded: new alternative *multus, multa, multum* in the sense "of a speaker: going on at length", with the grammar "with esse or vidērī; in + abl." (Cic. de Or. 2.358; Cic. N.D. 2.119; both Lewis & Short I.B.2). I entered the dictionary form, as the record does for *longus*, not the phrase *multus esse (in aliquā rē)*.
- **applied**: a-lot: Cic. Pis. 67 and Cic. Tusc. 5.100 added as evidence for *multus*. The evidence for *multō (+ comparative)*, Cic. Fam. 4.1.1 *multō ante*, is not a comparative, so it is replaced by Caes. B.G. 1.6 *multō facilius atque expedītius iter*; the comment already covers *ante* and *post*. The record had been reviewed, so it is set back to draft, 2026-12-02.
- **applied**: many: the bare "Lewis & Short, s.v. multus" for *plūrimī* is replaced by Caes. B.G. 6.17 and Cic. Rep. 1.26.
- **applied**: say-hello: Plaut. Poen. 1.2.194 is now cited without the dictionary-form "quotation".
- **applied**: sleep-in: classical support for *multus diēs* added (Cic. Att. 13.9.1 *ad multum diem*; Sall. J. 51.2 *multum diēī prōcesserat*), and the *multus* link added.
- The senses table now lists `very-early`, `average`, and `long-winded` under their senses (`make-a-long-story-short` was already there).
- **declined**: none.
- **for Jack**: whether *multō māne* (Cicero's own phrase) should lead very-early beside *bene māne*. Both are Cicero's.

### ob
- **applied**: therefore: new alternative *quam ob rem (quamobrem)* (Cic. Lael. 36, Lewis & Short s.v. *ob* II.B.4), and the *ob* link added. The senses table's sense II.B.4 now lists `therefore`.
- **applied**: due-to: the comment on *ob* now reads "Most often in set phrases (…), but used with any noun of cause: *ob īram*, *ob avāritiam* (Lewis & Short)."
- **declined**: none.
- **for Jack**: none.

### planus-plani
- **applied**: fraud: the evidence quotation for the noun now reads *ille planus improbissimus* (short *a*, as Lewis & Short has *plănus*), no longer *plānus*.
- **declined**: none.
- **for Jack**: none.

### quia
- **applied**: because: the grammar of *quia* is now "conjunction: with the indicative; with the subjunctive for a reason reported", and Plaut. Cist. 1.1.103 *māter īrāta est, quia nōn redierim* (Lewis & Short) is added as evidence.
- **declined**: none.
- **for Jack**: none.

### septem
- **applied**: seven: classical evidence added (Hor. C.S. 7 *dīs, quibus septem placuēre collēs*; Cic. Rep. 1.12 *eōs vērō septem, quōs Graecī sapientēs nōmināvērunt*; both Lewis & Short).
- **declined**: the note on *Septem Stellae* (Lewis & Short wrongly says "the Pleiades") needs no action, since no record has the sense.
- **for Jack**: none.

### tamquam
- **applied**: sort-of: new alternative *tamquam* ("as it were, so to speak"), with evidence Cic. N.D. 2.140 *nam oculī tamquam speculātōrēs …* (Lewis & Short) and Cic. Amic. 80 *est enim is quī est tamquam alter īdem* (already in other records), plus Amic. 80 as an example and the *tamquam* link. The senses table's softening sense now lists `sort-of`.
- **applied**: make-yourself-at-home: the example's source Cic. Fam. 13.69 is now Cic. Fam. 13.69.1.
- **applied**: occupy-busy: Cicero's own sentence is added as an example beside Traupman's adaptation: *nēve tē obruī tamquam flūctū, sīc magnitūdine negōtiī sinās*, Cic. Q. Fr. 1.1.4 (Lewis & Short s.v. *tamquam*). The *tamquam* link is added.
- **applied**: as-if: Cic. Phil. 2.106 *ut istum, tamquam sī esset cōnsul, salūtārent* (Lewis & Short) is added as a clausal instance of *tamquam sī*. I kept Att. 8.14.2, because the term's gloss and grammar also cover the verbless "like".
- **declined**: none.
- **for Jack**: whether Att. 8.14.2 should leave as-if altogether, since it already stands in like-prep.

### unde
- **applied**: afford: new alternative *habēre unde (+ subjunctive)* (Cic. Har. Resp. 29; Ter. Ad. 1.2.42; both Lewis & Short s.v. *unde*), and the *unde* link added. The senses table's sense II.A.1 ("the means") now lists `afford`.
- **declined**: none. The where-from note says nothing needs changing.
- **for Jack**: the frequency list calls *unde* a "conjunction", but Lewis & Short has it as an adverb throughout. The label fits only its relative and "hence" uses. This is outside `data/concepts` and `data/senses`.

### builder
- infans: the examples under talk (Gell. 5.9.1) and powerless (Cic. Fin. 1.52) use *īnfāns* in the sense "mute, speechless". A page that lists the word's examples should file them there, not under "baby".

### Group J

## Group J: records acted on (2 December 2026)

verify3: all fourteen words came out word for word except one example of *tantus* (fixed, below).

### ānulus
**applied**
- curtain-ring: Pliny's *ānulus vēlāris* (plural *vēlārēs ānulī*, Plin. NH 13.62, Lewis & Short s.vv. *ānulus*, *vēlāris*) is now the recommended classical term. Our *ānulus aulaeī* (period ours) is deleted, following the rule that a coinage saying what an attested word says is not entered. Its Traupman and M-O source lines, which only backed the deleted comment, went with it, and a Lewis & Short link for *vēlāris* was added.
- ring: Ter. Heaut. 650–651 (*dē digitō ānulum dētrahō*) and Cic. Off. 3.38 (*(Gȳgēs) ānulum dētrāxit*, Lewis & Short) added as evidence beside Traupman 117.

**declined**: none. **for Jack**: none.

### callidus
**applied**
- cunning: *callidus, callida, callidum* added as an alternative ("crafty, sly, scheming"). Evidence: Ter. Phorm. 4.2.1 and Cic. Off. 2.10 (Lewis & Short). Added the example *ego hominem callidiōrem vīdī nēminem* and an L&S link. Sense table II.A, II.B now lists `cunning`.
- clever: Cic. Or. 23 (*Dēmosthene nec gravior exstitit quisquam nec callidior*, Lewis & Short) added as evidence.

**declined**: none.
**for Jack**: none. Lewis & Short prints Cic. Ac. 2.94 as *ad fidem*, where Cicero's text reads *ad fīnem*. That example is not used anywhere, so nothing was done.

### cubīle
**applied**
- New record `dog-bed` ("dog bed"; also pet bed, cat bed, dog basket), domain natura. Its term is *cubīle, cubīlis n.*, with the evidence "Varr. RR 2.9.12; Phaedr. 1.19.9: of dogs (Lewis & Short)". Sense table I.2 now lists `dog-bed`.

**declined**: none.
**for Jack**: Lewis & Short gives only bare citations for the dog's bed, and neither text could be read here, so the record has no example.

### equidem
**applied**
- New record `for-my-part` ("for my part", sense "speaking for myself"), led by *equidem*. Evidence: Caes. BC 2.32 and Cic. Att. 6.3.4 (Lewis & Short). Examples: Caes. BC 2.32, Cic. Att. 7.9.4, and *quod equidem sciam* (Plin. NH 2.91). Sense table II.B now lists it.
- ability: the alias "for my part" now reads "for my part (doing my share)", so that search tells the two senses apart. The term *prō meā parte* is kept.
- do-emphatic: the gloss of *equidem* changed from "I for my part, I really" to "indeed, really". Its grammar line already says "mostly with the first person".

**declined**: *ego quidem* as a second term. Lewis & Short's articles for *equidem* and *quidem* give no citation of it in this sense.
**for Jack**: none.

### fortitūdō
**applied**
- guts-courage: Cic. Imp. Pomp. 29 and Caes. BG 1.2.5 (Lewis & Short) added as evidence.

### ingenuus
**applied**
- direct-frank: *ingenuē* added as an alternative ("frankly, openly, as a free man would"), with the evidence Cic. Fam. 5.2.2 *apertē atque ingenuē cōnfitērī* (Lewis & Short s.v. *ingenuus*). The same phrase was added as an example, with an L&S link. The sense table's "frank, open, candid" (II.B.1) now lists `direct-frank`.

**declined**: none. **for Jack**: none. The two editor's notes said nothing needed changing, and that is correct.

### levitās
**applied**
- lightness: Plin. NH 13.123 *nūllī fruticum levitās major* (Lewis & Short) added as evidence for the weight sense.

### nam
Nothing to do.

### obsidiō
**applied**
- besiege: the noun *obsidiō* is removed from this verb record (it already leads siege), and so is its L&S link. `related: ["siege"]` was added. `besiege` is removed from the concepts of sense I.A in the obsidio sense table.
- siege: the source of *obsidiōnem solvere* is now "Liv. 26.7.8: *tōtam solūtūrōs obsidiōnem* (Lewis & Short)". Liv. 24.41.11, which the note offered, is not in the article.

### porticus
**applied**
- New record `colonnade` (also: arcade (covered walk), covered walkway, stoa), domain urbs. Its term is *porticus, porticūs f.*, with the evidence Cic. Rep. 1.18 (Lewis & Short) and Ter. Ad. 573. Examples: Ter. Ad. 573 (as in know-the-way), Cic. Rep. 1.18, and the composed sentence from shelter (*Pluit: sub porticū suffugium petāmus.*). Sense table I now lists it.
- porch: Plaut. Most. 3.2.69 *porticum aedificāre* (Lewis & Short) added as evidence, and `colonnade` added to related.

**declined**: "cloister" as a name for the new record. It is monastic, and Morgan–Owens gives *peristȳlium* for it.
**for Jack**: whether *porticus* should lead porch over the modern *pergula*.

### quippe
Nothing to do.

### septimus
**applied**
- seventh: Cic. Tusc. 3.63 *septimō diē* and Plaut. Ps. 2.2.3 *septimās esse aedēs ā portā* (Lewis & Short) added as evidence.

### tantus
**applied**
- better: *Tantō melior!* added as an alternative ("so much the better! well done!"), with the register *vōx sermōnis cotīdiānī: Plaut., Ter.; Sen. in epistulīs*. Evidence: Plaut. Pers. 2.5.24 and Ter. Heaut. 3.2.38 (Lewis & Short s.v. *tantus*), and Sen. Ep. 31.4. The comment names its reverse, *tantō nēquior!* (Ter. Ad. 4.1.12). Added the Persa exchange as an example, with an L&S link. Sense table I.C.3… now lists `better`.
- able: the English of Cic. Fam. 14.1.5 changed from "the tears are too many" to "there is such a flood of tears".
- Sense table, I.1 example: the Latin is now exactly as Lewis & Short prints it, *nūllam (contiōnem) umquam vīdī tantam, quanta nunc vestrum est* (house spelling *contiō*), and the English matches.

### usquam
**applied**
- "Cic. Flac." changed to "Cic. Flacc." in somewhere (50), it-doesnt-add-up (69), insight (4), and profit (91).

No record touched was marked reviewed, so no review status changed. `build.py --out /tmp/site-J` passes. The first two runs failed on `data/senses/ex.json`, another group's file, and the third passed. `consonantal_j.py --check` and `check_quantities.py` pass.

### builder
- None of the editor's notes for these words was a note about one word's page picking up another word's examples.

### Group K

## Group K: records applied (2 December 2026)

Build: `python3 scripts/build.py --out /tmp/site-K` passes (18,001 files). `consonantal_j.py --check` passes, `check_quantities.py` reports 0 unexplained, and `standing_notes.py` is clean. Nothing was committed. Every record I touched was already a draft, so no `review` field changed. `verify3.py` now reports 0 for all fifteen words.

Passages marked "read in a text" were read in the Perseus canonical-latinLit texts in `/tmp/E-dl/cl` (Plautus in Leo, Terence, Cicero, Caesar, Livy, Pliny's *NH*, Seneca, Martial). A passage marked "(L&S)" carries the Lewis & Short mark in the record.

### aper
- **applied**
  - wild-boar: the evidence was Traupman alone. It now also has Plin. Ep. 1.6.1 *aprōs trēs et quidem pulcherrimōs cēpī* (worded as in know-person) and Cic. Tusc. 4.50 *aper Erymanthius* (L&S). Traupman stays.
- **declined**: none. The homograph *Aper* and the proverb's wording need no action.
- **for Jack**: none

### canus
- **applied**
  - grey-haired: new alternative term *cānī, cānōrum m.* ("grey hairs"). Evidence and example: Cic. Sen. 62 *nōn cānī, nōn rūgae repente auctōritātem arripere possunt* (L&S). In the table, sense 3 now lists grey-haired.
  - grey-haired: the bare evidence lines "Plaut." and "Hor." are now Plaut. Bacch. 1101 *cānō capite atque albā barbā* (read in a text; L&S's 5.1.15) and Hor. C. 2.11.15 *capillī* (L&S).
  - grey: the *cānus* gloss now reads "whitish grey, hoary (of hair, frost)", in place of "light grey, of hair".
  - Table, sense 4: the example *cāna Fidēs* added a word Lewis & Short only implies (it prints *Fides*). It is replaced by *cāna vēritās*, Varr. ap. Non. 243.1 (L&S).
- **declined**: none · **for Jack**: none

### de
- **applied**
  - as-for: new alternative term *dē + abl.* ("as for, about (opening a sentence)"). Evidence: Ter. Ad. 204 *dē argentō somnium* and Cic. Fam. 3.12.2 *dē mē autem suscipe paulisper meās partīs* (both read in a text). The Terence line is also an example. I added a Lewis & Short link for *dē*, and the table's sense 4 now lists as-for. The proposal's other citation, *dē Dionȳsiō sum admīrātus* (Att. 9.12 in L&S), is not in the Perseus *Att.*, so I did not use it.
  - late-at-night: *multā dē nocte* gets Cic. Sest. 75 (read in a text) beside Traupman.
  - one-of: *ūnus ex (ē, dē)* gets Cic. Mil. 65 *sē gladiō percussum esse ab ūnō dē illīs* (read in a text) for its *dē* form.
  - again: "Ter. Haut. 674" is now "Ter. Heaut. 674" in both the evidence and the example. *Heaut.* is the majority form (228 places against 97).
- **declined**: none
- **for Jack**
  - Ninety-seven other places, in about fifty records and ten tables, still write "Ter. Haut.". Making the whole lexicon uniform is a scripted pass, not a small fix.
  - The records write *dē* two ways: "dē + abl." (about-concerning, as-for) and "dē (+ ablative)" (from-place, off). Whether to make them one is a matter of house style.

### erga
- **applied**
  - towards: both evidence lines of *ergā* came from outside the gloss's classical sense (Tac. Ann. 4.74, Curt. 10.1.40). They are replaced by Cic. Fam. 7.1.6 *nōn ōtī abundantiā sed amōris ergā tē* (the record's own example) and Cic. Lael. 56 *ut nostra in amīcōs benevolentia illōrum ergā nōs benevolentiae pariter aequaliterque respondeat* (read in a text). L&S's "Lael. 16" is the chapter, and it leaves out *aequaliterque*.
- **declined**: N.D. 2.60 *dīvīna bonitās ergā hominēs*, which I could not find in the local text.
- **for Jack**: none

### frenum
- **applied**
  - New record **bridle** (noun, vectura): *frēnum, frēnī n.*, recommended, with a comment on the masculine prose plural (the note on the plural is answered here). Evidence: Cic. Top. 36 *equus equa quae frēnōs recipere solet* and Sen. Ep. 41.6 *nōn faciunt meliōrem equum aureī frēnī*. Examples: Sen. Ep. 41.6 and Liv. 4.33.7 *frēnōs ut dētrahant equīs, imperat*. All three were read in a text. rein now lists bridle under related, and the table's sense 1 lists bridle.
- **declined**: none
- **for Jack**
  - brake: *frēnum* (recommended, period modern) and *frēnāre* (alternative, modern) have no evidence. Traupman and Morgan–Owens give only *sufflāmen* and *rotās sufflāmināre*. The record's sources include a *Lexicon Latinum Hodiernum* link (bicycle parts), which I could not read here and which may be the source. Three choices: cite it if it has the word; mark the terms ours; or rule that bridle-to-brake falls under the ruling on classical words for modern things (period classical, gloss "a bridle: a brake"). Also, should *frēnum* stay recommended beside *rotās sufflāmināre*?

### intactus
- **applied**
  - untouched: Liv. 5.15 was the figurative "untouched by a scruple". It is replaced by Liv. 2.12.14 *līberum tē intāctum inviolātumque hinc dīmittō* (read in a text; L&S cites it as 2.12).
- **declined**: none. The Lucretian *intāctus, -ūs* gets no table.
- **for Jack**: none

### lupus
- **applied**
  - sea-bass: the evidence lines "Hor." and "Mart." are now:
    - Hor. S. 2.2.31 (L&S);
    - Mart. 13.89.1 *lāneus Euganeī lupus excipit ōra Timāvī* (read in a text);
    - Plin. NH 9.169 *sīcut lupī piscēs in Tiberī amne inter duōs pontēs* (read in a text).
  - wolf: the evidence was Traupman alone. It now also has Liv. 21.46.2 *lupus intrāverat castra* (read in a text) and Verg. E. 2.63 *torva leaena lupum sequitur, lupus ipse capellam* (L&S).
- **declined**: none. *vēnit* in Att. 13.33.4 stays, since the note itself finds the perfect right.
- **for Jack**: none

### nemo
- **applied**
  - nobody and none: the *nēmō* grammar line now reads "pronoun; dat. nēminī (rare but classical); in classical Latin gen. nūllīus, abl. nūllō" (L&S: Caes. BC 1.85.12, Sall. Cat. 13.1).
  - none: Verg. A. 5.305 *nēmō ex hōc numerō* is really *nēmō … nōn*. It is replaced by Cic. Leg. 3.24 *in quō nēmō ē decem sānā mente sit* (L&S), and the comment's example becomes *nēmō ē decem*, "none of the ten".
  - Table, sense 2: the example was flagged only because it drops L&S's bracketed *(collegio)*, as the table rules require. It now matches the record word for word, so it stands.
- **declined**: none · **for Jack**: none

### occasus
- **applied**
  - west: new alternative term *occāsus, occāsūs m.* ("the west, where the sun sets; in full, occāsus sōlis"). Evidence: Caes. BG 1.1.7 *spectat inter occāsum sōlis et septentriōnēs* and Cic. N.D. 2.49 *ab ortū ad occāsum commeāns* (both read in a text). The example is Vulg. Ps. 112 (113), 3, copied from from-place. I added a Lewis & Short link, and the table's sense 2 lists west.
  - sunset: the gloss of *occāsus, occāsūs m.* is now "a setting, sunset", in place of the whole article.
- **declined**: none · **for Jack**: none

### postis
- **applied**
  - doorpost: the evidence was Traupman alone. It now also has Cic. Att. 3.15.6 *quoddam caput lēgis Clōdium in cūriae poste fīxisse* (read in a text, as in the section record) and Hor. Ep. 1.1.5 *armīs Herculis ad postem fīxīs* (L&S).
- **declined**: none · **for Jack**: none

### quisquam
- **applied**
  - someone: the term is now *quisquam, quaequam, quicquam (quidquam)*, as in the table. The bare evidence "Ter. Hec. 3.1.13 (L&S)" now quotes *an quisquam usquam gentium est aequē miser?*. It is Hec. 293 in Parry's text; I kept L&S's reference because the Oxford number may differ by one.
- **declined**: none · **for Jack**: none

### si
- **applied**
  - be-surprised: new alternative term *nec mīrum, sī …* ("no wonder (that) …"), with a comment on *sī* of a fact. Evidence: Cic. Quinct. 18 *nec mīrum, sī ejus ūtēbātur cōnsiliō cūjus auxilium sibi parātum putābat* (read in a text) and Cic. de Or. 2.55 *minimē mīrum, sī …* (L&S). Quinct. 18 is also an example. I added a Lewis & Short link, and the table's sense 5 lists be-surprised. I did not use the proposal's Liv. 32.20.2: the text reads *neque mīrum, sī, quibus …* where L&S garbles it.
  - would: the evidence of *facerem, sī possem* and *fēcissem, sī potuissem* were *nisi*-sentences. They are replaced by Cic. Rep. 2.39 *quae dēscrīptiō sī esset ignōta vōbīs, explicārētur ā mē* and Cic. Rep. 1.64 *mānsisset eadem voluntās in eōrum posterīs, sī rēgum similitūdō permānsisset* (both L&S). I chose Rep. 1.64 over the suggested Lael. 25 because Lael. 25 mixes tenses (*dīcerēs … affuissēs*).
  - if: an example for "in case": Liv. 5.8.10 *in armīs mīlitēs tenuit, sī opus foret auxiliō* (read in a text).
  - whether: an example: Plaut. Bacch. 529 *ībō ut vīsam hūc ad eum, sī forte est domī* (read in a text; L&S prints *ībō et vīsam*).
- **declined**: take-it-hard, the English of the Sulpicius example ("resent it when…" to "…that…"). The note itself calls the present English acceptable, so this is a matter of taste.
- **for Jack**: none

### tot
- **applied**
  - so-very: "so many" is dropped from `also`, along with the bare phrase *tot* = "so many" (Traupman 382), which so-many covers. so-many is added to related (the note said it was there already; it was not).
- **declined**: none
- **for Jack**
  - so-very still lists "so to speak". The note proposes dropping it, but so-very has the phrase *ut ita dīcam* (Traupman 382), and sort-of, which also lists "so to speak", has only *quasi* and its relatives. Dropping it would lose *ut ita dīcam* from the search. My suggestion is to move *ut ita dīcam* to sort-of and then drop the name from so-very.

### uter
- **applied**
  - any and without: the phrase from Liv. 21.27.5 now has *in ūtrēs*. It follows Lewis & Short's *ūter, ūtris* and agrees with the table's note; de Vaan does not discuss the quantity, so Lewis & Short decides.
- **declined**: none. The homographs get no table.
- **for Jack**: none. Bennett was not checked; if he marks the *u* short, the *ū* could be reopened.

### builder
- None of the notes for these words was a page-pickup note.
