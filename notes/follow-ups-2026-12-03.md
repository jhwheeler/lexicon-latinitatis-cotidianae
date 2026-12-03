# Follow-ups to the sense-table rulings (3 December 2026)

Jack, asked what was still open after `notes/sense-tables-rulings-2026-12-02.md`, answered "Ad libitum". This note records what was then done, by whom, and what is still open. The work was done by Opus agents, one per slice, and read over in the main session (Fable), which settled what the slices left between them.

## Terence to the Oxford text

Jack's ruling of 2 December: Terence is quoted and numbered after the Oxford text (Kauer and Lindsay), read in the Latin Library. A script compared every Terence quotation in `data/concepts` and `data/senses` with that text: of 1,685 quotations, 708 already agreed and 977 did not (545 in other words or spellings, 316 in the old act–scene–line numbering, 112 not found, and 4 with another line number). Fourteen agents took the 702 files between them.

- About 250 quotations were re-quoted because the words really differed (Parry's or Lewis & Short's reading against the edition's).
- About 310 were respelled only, to the edition's forms (*quom, vostrī, maxumē, adloquī, inmodestus*, run-together *est* as *-st*). The edition's dropped final *s* (*eiu', Dāvo'*) is written out, as before; its run-together *es* is kept (*Frūgī homō's*, Ad. 959, like *gāneō's*, Heaut. 1034).
- About 570 citations were renumbered to the continuous line numbers.
- One reviewed record went back to draft: `own`. No other reviewed record was touched in this pass (the second pass, below, sent back `house`).
- After the pass the script finds 1,673 quotations: 1,503 agree outright, and the 170 it still flags were each read against the text. They are its own false alarms: the dropped *s*, the editor's brackets (*sī[ve] ista uxor*), cuts we mark with an ellipsis, the house's *j* (*conjiciō, rejiciat*), words too few to find, and three misprints in the Latin Library's Adelphoe (*ueque* for *neque*, *hae* for *hāc*, *m* for *in*).

### Line numbers of the Adelphoe

The Latin Library's Adelphoe prints no line numbers, and it leaves out verses 118–119, 199, and 601 (whether the Oxford text brackets or omits them was not seen). The agents numbered its lines in three ways: by counting, from Parry's text (Perseus), and from Sloman's Clarendon edition (1892). The main session then checked every Adelphoe citation that quotes words against Parry's numbered text and, where the two could differ, against Sloman, whose numbers are the traditional ones: Parry agrees with them as far as the lyric passage at 610 and runs one ahead from 618 to the end (as the loci collection's note has it: "one line ahead of the OCT in Ad. 618–997"). Ten citations were corrected on that ground: Ad. 170 → 169 (`next-to`, `stand-by`), 728 → 727 (`shout`), 836 → 835 (`stimulate`), 964 → 963 (`senses/praecipio`), 978 → 977 (`that`, `due-to`, `how-much-is-it`), 616 → 617 (`information`), and 622–623 → 623–624 (`senses/reprehendo`). The numbers of the lyric passage 610–617 follow Sloman's. No printed Oxford text was seen for any Adelphoe number.

### Evidence that no longer supported its word

The edition's reading took the ground from under these, and each was replaced, moved, or removed (details under the slices below):

- data/concepts/involve.json: afferō — the Oxford text at And. 189 has *nunc hic diēs aliam vītam dēfert*, not *affert*. I took the line off afferō, which then had no evidence. In its place is Lewis & Short's Cic. Fin. 1.37 *ipsa dētractiō molestiae cōnsecūtiōnem adfert voluptātis*, with the mark. The sources line, which had wrongly named the *Andria*, now names the *Eunuchus*. The line is already quoted correctly with *dēfert* in data/concepts/different.json. data/concepts/require.json still has the example *Nunc hic diēs aliam vītam affert, aliōs mōrēs postulat.* (Ter. And. 189). That file is in slice 00, so I did not touch it, and its English, "brings a different life with it", would need to follow the change.
- data/concepts/pay-attention.json: *Animum adverte (advertite).* The Oxford text at And. 8 reads *animum adtendite*, not *advortite*. I moved the line to the term *animum attendere* in the same record, as its first evidence. *Animum adverte* keeps its Dolabella evidence, and its comment now says "Plautus spells it advortite", without Terence.
- data/concepts/ah.json: *Āh!* At And. 828 the Oxford text reads *at rogitās?*, not *ah! rogitās?*. I took the example out. The comment's Lewis & Short example of indignation (*āh, rogitās?*) came out too: it now says "of indignation or reproach". The term still has Heaut. 934b.
- data/concepts/quite-fairly.json: the And. 447 example now shows *aliquantum*. It was only an example, not evidence for *aliquantulum*, which keeps its Traupman 312.
- Outside my slice, not edited: data/concepts/slightly.json uses the same And. 447 line, with *aliquantulum*, as evidence and as an example. It needs *aliquantum*, and the evidence may no longer support its term.
- data/concepts/belly.json: abdōmen. The Oxford text at Eun. 460 has *ex homine hunc natum dicas?*, with no *abdōminī*. I removed the example (it was the record's only phrase) and the Terence line under Sources. In its place I put Cicero, read in the Latin Library text (cicero/piso.txt, chapter XVII, section 41, the passage Lewis & Short cites for this sense): "ille gurges atque helluō, nātus abdōminī suō nōn laudī et glōriae" (Cic. Pis. 41). The term's gloss "and so gluttony" still has an example. The term's evidence (Plaut. Curc. 323, Juv. 4.107) was untouched.
- None of the other changes takes away a word: *lubet*, *advorsārī*, and *oportēbant* are the same words as the terms they support.
- data/concepts/address-speak-to.json: *alloquor* — the Oxford text at And. 343 reads *cessās conloquī?*. I took it out of the term, the example, and the sources line, and put in Ter. Ph. 252 *sed quid cessās hominem adīre et blandē in prīncipiō adloquī?* (Lewis & Short s.v. *alloquor*, read in the Oxford text) in all three places. The And. 343 line with *conloquī* would serve a *colloquor* record, but none is in my slice.
- data/concepts/ignore.json: the example at Ter. Ad. 607 (no term's evidence) — the Oxford text has *propter suam inpotentiam sē semper crēdunt lūdier*, "they always think they are being made fun of", not *negligī*. Example removed. It would suit a record for "make fun of" / *lūdō*, which is not in my slice.
- data/concepts/suit-convenient.json: *commodum est* — Ad. 118 (*amat? dabitur ā mē argentum dum erit commodum*) is not in the Latin Library's text, which leaves out 118–119. The line was removed from the evidence. The term keeps Cic. Att. 13.48.2 (Lewis & Short), so no new passage was needed.
- data/concepts/mean-intend.json: *Quī istuc?*: Heaut. 251 reads *Quid istuc? quae res te sollicitat autem?*, so the line was taken off this term. In its place: Ter. Eun. 121, *utrumque hoc falsumst: effluet. — Quī istuc?*, read in the Latin Library text. Not Lewis & Short. Ph. 330 *quī istuc?* would also serve.
- data/senses/saxum.json: saxum volvere (other/0). The Oxford text reads saxum vorsō, not volvō. There is no other passage for the proverb, so I changed the gloss to "saxum vorsāre (Lewis & Short saxum volvere), “keep rolling the stone” (like Sisyphus): toil in vain". The note now quotes Eun. 1085 with vorsō and says that Lewis & Short quotes it with volvō.
- data/concepts/its-all-over.json: Āctum est! — At Ad. 324 the Oxford text has only Geta's "periimus." The next verse is Sostrata's question "Eloquere ergo, te obsecro, quid actumst?" ("what has happened?"), so the record's "Periimus: āctum est" was the older text's reading. I removed that evidence line and the matching example (Ad. 323–325). The term keeps its Plautus (Cist.) and Traupman evidence. Other files quote the same passage (data/concepts/why-so.json, data/senses/pereo.json) and may have the same problem.
- data/senses/tuus.json: sense II ("for you, towards you"). At Heaut. 307 the Oxford text deletes the word: "ut facile scires desiderio id fieri [tuo]". I replaced the example with Lewis & Short's other passage for this sense, read in the Oxford text: Ter. Ph. 1016, "nam neque neglegentiā tuā neque odiō id fēcit tuō.", "for he did it neither out of neglect of you nor out of hatred for you." The construction line still names dēsīderium tuum as a pattern.
- data/concepts/well-well.json: Hui! — the Oxford text at Ph. 663–664 has *oiei / nimiumst*, with no *hui*. I took the evidence line and the phrase off the term. Hui! keeps its Cicero evidence (Att. 5.11.1) and the And. 474 phrase. *oiei! nimiumst* would suit data/concepts/oh-dear.json (Oiei!), which is not in my slice: reported only. (data/concepts/shout.json also cites "Ter. Ph. 664b": not my slice, and that is Parry's numbering.)
- data/concepts/leave-me-alone.json: Sine mē! — L&S read Heaut. 1.1.38 as the elliptical "Sine mē" (let me be). The Oxford text (Heaut. 89–90) reads «adpone, ne labora. ME. minime. CH. quam rem agis? ME. sine me vocivom tempus nequod dem mihi laboris». There *sine mē* opens a clause ("let me give myself no time free from toil") and is not an exclamation. I removed it. The term keeps Ad. 321 *quisquis es, sine mē*, which does support it.
- data/concepts/whats-for-dinner.json: *Quid cēnae est?* rested only on Heaut. 211–212, where the Oxford text reads *quid in cēnā siet*. I found no *quid cēnae* in Lewis & Short (s.v. cēna), in the loci, or in the Latin Library texts. So the term now has no evidence: its period is set to `ours`, and its comment explains this. The Terence line moved to the alternative *Quid in cēnā habēbimus?*, whose comment now cites it too. For Jack: should *Quid in cēnā est?* (Terence's construction) lead, rather than the composed *Quid cēnae est?* that the household phrases use? I recommend making the attested *in cēnā* form the leader.
- data/senses/alloquor.json: And. 343 has *conloquī*; replaced as above.
- data/senses/irrumpo.json: Eun. 996 has *rumpere*; replaced as above.
- data/concepts/punch-blow.json: Ad. 199 (Parry) is not in the Oxford text; replaced as above.
- The same three lines are quoted elsewhere in records outside my slice: data/concepts/address-speak-to.json (And. 343b, slice 04), and data/concepts/from-here.json and data/senses/cena.json (Heaut. 211–212, slices 09 and 02). I did not touch them.
- data/senses/pando.json: sense "passus: loose (of hair)". At Heaut. 290 the Oxford text has *capillus pexus prōlixus* (combed hair: data/concepts/around.json already quotes it so). I replaced the example with the passage Lewis & Short cites for *capillus passus*: Ter. Ph. 106, "capillus passus, nūdus pēs, ipsa horrida", "her hair let down, her feet bare, herself unkempt".
- data/concepts/another.json: the evidence is for *alius*, which the line still has. Only *aggrediēmur* became *adoriēmur*. The same line, with *aggrediēmur*, also stands in fail.json, success.json (slice 00), and successful.json (slice 01). Not edited here.
- data/concepts/approach-method.json: aggredior. The Oxford text has *adoriēmur* at And. 670. I removed that evidence line from aggredior, which keeps Cic. Att. 12.33 (Lewis & Short). The via evidence stays, re-quoted, and via's comment now gives *aliā viā adorīrī* (Terence). *adorior* has a record in attack.json, which is not in my slice and was left alone. The line could be added there as evidence for adorior.

### What the slices could not settle

Read with the section above: the Adelphoe numbers were settled afterwards as said there, and *homo's* is now written as the edition prints it.

#### Slice 00

- Adelphoe numbering (prepare, secretly, lead-out, waist, how-are-you, too-little, require, adigo, divus): I could not count it from the Latin Library file, and WebFetch of thelatinlibrary.com/ter.adel.html was blocked (no answer to the permission request). The numbers rest on Sloman's 1892 edition, as described above. If the Oxford numbering differs anywhere in the Adelphoe, 900 and 965 are the ones to check: the records had 901 and 966 before.
- self.json, And. 937–938: the Latin Library prints metū on a line of its own, so whether it ends 937 or begins 938 is unclear. The range covers both.
- Not in the slice, left untouched: now.json still cites "Ter. Eun. 5.2.59 (Lewis & Short)" and obligation.json "Ter. Ad. 1.1.44" (both act.scene.line, with no Latin quoted). data/senses/vas.json quotes the same line as leave-somewhere (Heaut. 140–141, still "nihil … 1.1.89"); it is in slice 04, so I left it to that agent. Two generic phrases were also left as they are: require.json's comment, which gives "quid factō opus est?" as a Lewis & Short phrase, and divus.json's construction line "prō dīvum fidem!".

#### Slice 01

- data/concepts/make-fun-of.json: Ad. 547 — counted by hand. It depends on *Syre! — Quid est? — Men quaerit? — Vērum. — Periī. — Quīn tu animō bonō es* being one verse. The Latin Library prints it as two lines. Counting it as one fits Lewis & Short's 4.2.9 and 4.2.43 and Parry. If they are two verses, the line is 548. The other Ad. numbers were counted the same way. They agree with every fixed point I had, but none could be checked against a printed number. thelatinlibrary.com/ter.adel.html, the online copy, was blocked: the permission request timed out.
- data/concepts/promise-the-moon.json (in no slice): its evidence still reads "Ter. Ph. 1.2.18 (Lewis & Short s.v. aurum)", which is Ph. 68. Its example (Ph. 67–68) is already the Oxford text. I left it alone.
- terence_check.py still lists 13 of these quotations as "differs". Every one is a dropped final *s* that we write out (scimu', incertu', intu', suo', Philoti', deceptu', potiu', damnosu', and ganeo's). The words are the edition's.

#### Slice 02

- data/concepts/deny.json and since-a-time.json, data/senses/filius.json, data/concepts/drive-to.json, ah.json, how-much-is-it.json, whole.json, yes.json: Adelphoe line numbers. See Renumbered: there are no Oxford numbers in the local file, so Parry's numbers stand. 799 and 978 are the least certain.
- Outside my slice, not edited: the same quotations in their old form in other files. Unless another slice has them, they should be made to agree:
  - punishment.json and a-little.json: *paulum* at And. 903
  - rear-bring-up.json and senses/educo.json: *parvulō* at Ad. 48
  - where.json: Hec. 84 word order
  - fortune-favours-the-brave.json and senses/fortuna.json: *Fortēs*
  - lose-ones-temper.json and angry.json: *tantopere*, still cited as And. 5.2.27
  - i.json: Ph. 846 *hīc quid … Nihil*
  - no-way.json: *minimē* at Ad. 342
  - deaf.json: *nae* at Heaut. 222
  - whats-for-dinner.json and from-here.json: *quid cēnae siet*, Heaut. 211–212
  - senses/inde.json: *magna cum eō* at Heaut. 183–184
  - slightly.json: see above

#### Slice 03

- data/concepts/meal.json and data/concepts/truth.json: the Plautus halves keep Lewis & Short’s act-scene references (Trin. 4.2.60, Am. 1.1.89). They are Plautus, outside this brief. The Latin Library has the Trinummus passage at its line 905–906 (*quīcum ūnā cibum capere soleō*), but I did not check that against Leo’s numbering.
- These are the same quotations in files in other slices, which I left to those agents. Each needs the same change:
  - leave-somewhere (00) and vas (04): Heaut. 140–141 *nīl relinquō …*
  - leave-in-a-will (01): Heaut. 602 *ea mortuast*
  - abandon (10): And. 744
  - bristle-verb, horreo, and tremo (08/11/12): Eun. 83–84
  - eavesdrop and comprimo: *astitī*
  - disease and old-age-is-a-disease: *Senectūs ipsast morbus.*
  - because-i-said-so (12): And. 862 *Quam ob rem? — Quia lubet.* Its comment says only Plautus writes *lubet*.
  - at-the-end-of-ones-tether (11): its term *Ad restim rēs rediit.* stands on Ph. 686, where the edition reads *redit*.

#### Slice 04

- data/concepts/simple-plain.json, data/concepts/well-behaved.json: Ad. 959 — the edition prints *frugi homo's* (*es* run together). I left *Frūgī homō es*, because the brief lists a spelling only for run-together *est* (*homōst*), and the data has no way yet of writing *homo's*. Jack should say whether it should read *homō's* / *homōs*.
- data/concepts/smell-a-rat.json: Ph. 474 — the English "Nothing at all" for *nīl etiam* probably should be "Nothing yet" (Lewis & Short cites it under *etiam* = *adhuc*). I left it, since the words' meaning did not change with the re-quoting.
- Not in my slice's items but in its files, old act–scene–line citations with no quotation: responsible-to-blame (Ter. And. 2.3.5; Ter. Eun. 2.3.97), better (comment: Ter. Ad. 4.1.12), greedy (Ter. Heaut. 5.4.10), and pity (Ter. Hec. 1.2.54). Left as they are. unfortunately.json cites "Eun. 328–328b", which another pass should check.
- data/concepts/fortune-favours-the-brave.json (not in my slice): its term is the proverb *Fortēs fortūna adjuvat.* with bare evidence "Ter. Ph. 203". The edition reads *fortīs fortūna adjuvat*. I changed the sense table's example (senses/fortuna.json) to *Fortīs*. I left the record's term, since that is the proverb as it is said, but a comment or the evidence could note the edition's *fortīs*.
- One web fetch, the Latin Library's ter.adel.html, was refused at the permission prompt (not answered in time). The local copy was used.

#### Slice 05

- data/concepts/recognize-acknowledge.json: Heaut. 158 *maxumest*. I took it as *maxumē est*, not a prodelided *maxumum est*, and changed the English. Worth a look.
- Same lines quoted in files outside every slice, not edited: data/concepts/suffer-undergo.json and chance-luck.json have Ph. 138 *quod fors feret, ferēmus …*. The edition has no comma after *feret*. since-a-time, example, badly, and senses/inde quote lines changed here (Heaut. 183–184, Heaut. 568, Eun. 634), but those files are in slices 02, 12, 10, and 03.
- Old act–scene–line citations in my files that were not slice items, left alone:
  - recognize-acknowledge comment: Ad. 2.1.34, which is Oxford 188
  - i-dont-feel-well comment: Eun. 2.3.36
  - get-off-scot-free: Ad. 3.4.8
  - mean-intend: Eun. 5.2.2
  - youre-right: And. 1.1.114; Eun. 2.2.57, 3.1.37
  - excedo note: And. 4.4.21
  - fraus note: Heaut. 5.4.10
  - audio: Ph. prol. 20
- the-same-old-song: the bare evidence line "Ter. Ph. 495" was taken out, because the quoted line now carries that number.

#### Slice 06

- data/concepts/*.json, Ad. citations: the Adelphoe line numbers rest on Parry plus the loci collection's offset rule, because the Latin Library file has no numbers. I could not compare them with a numbered OCT. The WebFetch to thelatinlibrary.com was not answered, and I did not retry it.
- Outside my slice: the same quotations still stand in their old form in so-many-men-so-many-minds, everyone, opinion, how-many, tot (tot sententiae); old-age-is-a-disease (ipsa est morbus); paternal and patrius (Hoc patrium est); you-singular (omne est exedendum); serious-earnest (illaec dīcat); lets-stop-here (nunc jam īlicō); praetereo (imprūdēns vīllam); prohibeo; quisquam (gentium est); sane, sanus, and satis (satin' sānus es). I did not edit them. They belong to whichever slices hold them.

#### Slice 07

- Lines outside my slice: several other files quote the same lines in the old wording. I did not edit them; they belong to other slices or none:
  - Ad. 48: adopt-child, rear-bring-up, tiny, since-a-time, senses/educo
  - Heaut. 183–184 *magna*: since-a-time, senses/inde, senses/semper
  - Ad. 884 *Optimē est*: hello
  - Ad. 866 *saevus*: senses/saevus
  - Ph. 318 *omne est*: you-singular, yourself
  - Ph. 478 *omnēs*: i-love-you, you-plural, senses/amo
  - Ph. 27 *partēs*: actor
  - Ph. 846 *hīc quid*: i, senses/narro
  - And. 189 *affert*: require, involve
  - Ad. 995–996 *quid factō opus est*: require, senses/permitto, senses/moneo
  - Ad. 696 *inquam*: attitude, what-exclamation, senses/bonus
  - Eun. 290 *Pīraeeō*: wonder
  - And. 607 and Hec. 322: im-done-for
  - Ad. 803–804 *quidem est*: general, friend, senses/communis
  - Ad. 80 *Salvum*: you-singular, at-the-right-time
  - Ph. 867 *adstitī*: eavesdrop, senses/admoveo, senses/comprimo
  - Eun. 86–87 *tūne … cūr … intrōībās*: direct-straight (slice 13), here-location, oh
- terence_check.py still lists 16 of my quotations. These are expected: elided *-u'* forms the script does not expand, *illic[e]st* (it does not drop the bracketed letter), and And. 139 (see above).
- check_quantities: 0 unexplained. The archaic dative *fidē* (And. 296) passed without comment.

#### Slice 08

- The Adelphoe numbering, as above: it was taken from the Perseus text because the Latin Library file has no numbers. Someone with the printed Oxford text should check it.
- data/senses/liberalis.json, Ad. 463: the Latin Library reads "ueque boni", an obvious typo for "neque" (Perseus has neque). I wrote neque. terence_check still lists this as "differs".
- terence_check still lists 9 quotations. All of them are expected: the dropped s written out (scīmus, asinus, suos, redāctus), conjiciō for the edition's conicio (the house spelling: the data writes conjiciō 11 times), the "ueque" typo, and the script's estimate at And. 862.
- The same lines are quoted in files outside my slice, which I did not edit: equidem.json (Sānumne crēdis), give-it-here.json (cedo, cape), committo.json (fideī), obligation.json (mihi ignōscere), relationship-by-marriage.json (affīnitātem), gentleman.json (Ad. 463–464), pretend.json and quasi.json (assimulābō), the-rest.json (apparandīs), i-love-you.json, tu.json and amo.json (omnēs vōs amō), speak-of-the-devil.json (Hem tibi autem), it-makes-no-difference.json (aequī bonīque faciō), could-we-have.json and bibo.json (jussī eī darī), its-burnt.json (Hoc salsum est), so-many-men-so-many-minds.json and others (suus cuique), and disease.json, old-age.json and old-age-is-a-disease.json (ipsa est morbus). They should be brought into line wherever their own slices did not already do it.
- check_quantities did not flag any of the archaic forms (suos, quoique, minumē, sacruficandī, paullulum, conrādet): 0 unexplained.

#### Slice 09

- data/concepts/provide-for.json: Ad. 589 (was 4.2.50, *ego jam prōspiciam mihi*). No record gives an anchor between Ad. 583 and 605, and the file's count runs one verse short of the Oxford numbers somewhere in that stretch. 589 may be 588. It needs checking in a numbered Oxford text.
- data/concepts/information.json: Ad. 616 (*id anus mī indicium fēcit*). This falls in Aeschinus' lyric, where the lineation is uncertain. 616 matches Parry's 4.4.7 counted from *Discrucior* (610), but 615 is possible.
- I could not reach the Latin Library website: the fetch of ter.adel.html was not approved in time. Everything here is from the local copies.
- Not in the slice, left as they stand (old act–scene numbers without quoted words, in my files): no-way "Ter. Heaut. 1.2.1"; im-done-for "Ter. Ph. 5.8.50" and "Ter. And. 3.4.26"; help's comment "Ter. Heaut. 5.2.39" and "Ter. And. 1.1.115"; long-for's comment "Ter. Eun. 1.2.113"; screw-sexual "Ter. Heaut. 3.3.6"; praetereo's note "Ter. Hec. 3.4.4" (this is the line before Hec. 419, i.e. Hec. 418); sentio's note "Ter. And. 5.3.11"; intueor's note "Ter. Heaut. 2.4.23".
- The Ad. 696 example (*Bonō animō es: dūcēs uxōrem hanc. — Hem. — Bonō animō es, inquam.*) still stands in its old words in other files outside this slice.
- have-auxiliary (And. 139, line-differs): the record was right (*quid fēcī? quid commeruī…* is And. 139). Left unchanged.

#### Slice 10

- The Adelphoe numbers rest on the cross-count above, not on numbers printed in the Latin Library file. If an Oxford text with printed numbers can be read, check Ad. 172, 246, 321, 540, 672–673, and 731.
- Other records and sense tables quote some of the same lines and were not touched, because they are outside my slice (they are probably other agents' items). They should be brought into line wherever they still carry the old words or numbers: senses/tam (meāpte), senses/amitto, senses/umquam, senses/omitto, senses/remitto, senses/extra, concepts/it, concepts/forgive (Eun. 852–853 *amitte*), senses/adversus-preposition (Ph. 78 *advorsus*), senses/expedio (Eun. 694), concepts/lovers-quarrels, concepts/lover (And. 555), concepts/common-people (And. 583 *volgus*), concepts/nowhere (Ad. 246, 540), senses/mare (Hec. 419 order), senses/lacesso, concepts/it-wasnt-me (Ph. 13), concepts/nothing-new-under-the-sun (Eun. 41), senses/pergo (Eun. 228), senses/grandis (Ad. 672–673), concepts/help (Ph. 729), concepts/long-for (Eun. 193), senses/nervus (Ph. 325 *nervom*), senses/relinquo (And. 744), senses/stupeo (And. 304), senses/concedo (Eun. 706), senses/respicio (Ph. 434), senses/virgo (Ad. 466–467), concepts/severe-strict, senses/egredior (Heaut. 1023).
- Side effect: I ran /home/claude/work/terence_check.py once without `--files`, and that rewrote /home/claude/work/terence-check.json from the data as it stood at that moment. Rerun it if that file is needed in its original state.

#### Slice 11

- Adelphoe numbers (above) were counted, not read: the local file has none. My confidence is high, but no printed number confirms them.
- data/concepts/access.json: Ph. 113. The words were already the edition's (*ejus* for *eiu'*), so nothing changed.

#### Slice 12

- data/senses/reprehendo.json: Ad. 622–623 comes from a verse count in a file without numbers, in the canticum region (Ad. 610 onwards), so it could be one out. Lewis & Short's 4.4.16 would give 625 under the older division of the lyric lines.
- data/concepts/because-i-said-so.json: the term stays "Quia libet." while its evidence now reads *lubet*. Whether the term should take the edition's spelling is a headword question for Jack.
- data/concepts/old-age-is-a-disease.json: the term stays "Senectūs ipsa est morbus." (the saying in plain form), and its evidence and example read *ipsast*. Same kind of question.
- These are not in my items but are in my files, and were left alone: anxiety.json "Ter. Ph. 4.1.22" (old numbering, a bare reference) and somewhere.json comment "alicunde sūmere (Ter. Ph. 2.1.70, Lewis & Short)" (old numbering, Lewis & Short's phrase).
- The same lines in their old form stand outside my slice. lovers-quarrels.json (slice 13) has *integrātiō est*. could-we-have.json (00) has *eī darī bibere*. accompany.json (00) has *redūcere*. eavesdrop.json (04) has *adstitī*. expose-reveal.json (01) has *cēlātur … sum*. research.json (00) has *Nihil tam difficile est*. a-little.json (09) has *paulum supplicī*. The loci-terentius.md table in the latinitas repository has Ad. 36–38 with *aut perfrēgerit* and And. 669–70 with *aggrediēmur*.
- hear.json (Eun. 571, "Tacitus citius audiēs."): the script did not find it, but the quotation and its number are right. Nothing changed.

#### Slice 13

- data/concepts/because.json: And. 862. The script puts it at 863. Counting from the printed 855 and 865, *quem? — Davom. — quam ob rem? — quia lubet. rape inquam. — quid feci? — rape.* is one verse, 862, so I left 862 as it was.
- data/concepts/contribution.json: Eun. 540. The words and the number are already the edition's. The script's "differs" comes only from *essemu'*. Nothing changed.
- Not mine, for cross-checking: these files outside my slice still quote the same lines in the old readings. If no other slice covers them, they need the same changes: fail, success, successful, another (*aggrediēmur*); want, because-i-said-so (*Quia libet*); is-everything-all-right and senses/satis (*satin' salvē*); lover and senses/ira (*integrātiō est*); prepare (*apparāre dē diē*, *in apparandō*); quite-fairly (*aliquantulum mihi*); you-plural and senses/amo (*omnēs vōs amō*); complicate (*impedītum*); launch-bring-out (*ancillam prōdūxit*); cry-weep (*lacrimās*); senses/restituo (*restituere ac reddere*); shall (*Quid agerem*); paternal, rather, and senses/patrius (*Hoc patrium est*).

### Every re-quotation

#### Slice 00

- data/concepts/require.json: Ter. Ad. 996: quid factō opus est / Plūs scīs quid factō opus est. → quod opus factōst / Plūs scīs quod opus factōst. (evidence and example; English unchanged)
- data/concepts/require.json: Ter. And. 189: Nunc hic diēs aliam vītam affert, … → Nunc hic diēs aliam vītam dēfert, … (English "brings" still right)
- data/concepts/fail.json, data/concepts/success.json: Ter. And. 669–670 / 670: aggrediēmur → adoriēmur; dēfatīgātus → dēfetīgātus (evidence and examples in both; English unchanged; both still support nōn succēdere / succēdō)
- data/concepts/human.json: Ter. Heaut. 77: hūmānī nihil ā mē aliēnum putō → hūmānī nīl ā mē aliēnum putō (evidence and example); the Sources line rewritten to say the quotation follows the Oxford text, which reads nīl where Parry prints nihil
- data/concepts/lead-out.json: Ter. Ad. 4.2.22 → Ad. 560–561: … prōdūxe ajēbās? → … prōdūxe aibās? (evidence and example; L&S mark dropped)
- data/concepts/obligation.json: Ter. And. 678: Tuum est sī quid praeter spem ēvēnit mihi ignōscere. → Tuomst, sī quid praeter spem ēvēnit, mī ignōscere. (evidence and example; the number 678 was right, the script's 677 was wrong)
- data/concepts/secretly.json: Ter. Heaut. 472: illōs ibi esse et id agere inter sē clanculum → illōs ibi esse, id agere inter sē clanculum
- data/concepts/certainly.json: Ter. Eun. 268: nīmīrum hominēs frīgent → nīmīrum hīc hominēs frīgent
- data/concepts/could-we-have.json: Ter. And. 3.2.4 → And. 484: quod jussī eī darī bibere → quod jussī darī bibere (L&S mark dropped)
- data/concepts/dozen.json: Ter. Ph. 668: sexcentās proinde scrībitō jam mihi dicās → sescentās perinde scrībitō jam mihi dicās
- data/concepts/excited.json: Ter. Eun. 558–559: … Quid est quod laetus sīs? → … Quid est quod laetus es? (English unchanged)
- data/concepts/give-it-here.json: Ter. Ph. 950: Nōlō, volō; volō, nōlō rūrsum; cedo, cape → … cape, cedo
- data/concepts/invent.json: Ter. Heaut. 3.3.35: quandam fallāciam (Lewis & Short's abridgement) → Ter. Heaut. 596–597: dē fallāciā dīcis? est: invēnī nūper quandam. (still evidence for inveniō)
- data/concepts/leave-somewhere.json: Ter. Heaut. 1.1.88 → Heaut. 140–141: nihil relinquō in aedibus, Nec vās, nec vestīmentum → nīl relinquō in aedibus nec vās nec vestīmentum
- data/concepts/research.json: Ter. Heaut. 675: Nihil tam difficile est quīn … → Nīl tam difficilest quīn …
- data/concepts/shout.json: Ter. Ph. 664b → Ph. 664: Nē clāmā: petītō hāsce ā mē decem. → Nē clāmā: repetītō hāsce ā mē decem. English "ask me for these ten" → "claim these ten back from me"; the Sources line "Phorm. 664b" → "Ph. 664"
- data/concepts/waist.json: Ter. Ad. 3.2.18: medium arripere aliquem (Lewis & Short's paraphrase) → Ter. Ad. 316: sublīmen medium arriperem (still evidence for medius)
- data/senses/restituo.json: Ter. Eun. 1.2.67: virginem suīs restituere ac reddere (Lewis & Short's paraphrase) → Ter. Eun. 146–147: ut suīs restituam ac reddam. English → "so that I can give her back to her family"
- data/senses/umquam.json: Ter. Eun. 851–852 → 852–853: Ūnam hanc noxiam mitte: … → Ūnam hanc noxiam āmitte: … (English unchanged)

#### Slice 01

- data/concepts/see.json: Ter. Ad. 439 (was 3.3.85): sī satis cernō, is hercle'st → sī satis cernō, is est hercle
- data/concepts/debauchee.json: Ter. Heaut. 1034: Gāneō, damnōsus (evidence and example) → gāneō's damnōsus (the edition has *ganeo's* = *ganeo es*); example English now "You’re a debauchee, a wastrel: …"
- data/concepts/be-afraid.json: Ter. Ph. 564 (was 3.3.32): exanimāta metū (Lewis & Short's paraphrase) → quam ego nunc intus sciō esse exanimātam metū; English "who I know is indoors now, frightened out of her wits"
- data/concepts/successful.json: Ter. And. 669–670: dēfatīgātus … aggrediēmur → dēfetīgātus … adoriēmur (evidence and example); English "we’ll attack by another road"
- data/senses/at.json: Ter. And. 669: dēfatīgātus → dēfetīgātus
- data/concepts/serious-earnest.json: Ter. Heaut. 541: illaec dīcat, nesciō → ille haec dīcat nesciō (evidence and example); "Parry’s text" taken out of the sources line
- data/concepts/where.json: Ter. Hec. 84: Dīc mihi, Philōtis, ubi … → Dīc mī, ubi, Philōtis, …
- data/concepts/active.json: Ter. Ph. 476 (was 3.1.12): homō → tum Phormiō itidem in hāc rē ut in aliīs strēnuom hominem praebuit
- data/concepts/beat-around-the-bush.json: Ter. And. 202 (was 1.2.31): nīl circuitiōne ūsus es → nīl circum itiōne ūsus es (the Oxford text has *circumitio*, written as two words, which is the record's own term *circumitiōne ūtī*)
- data/concepts/expose-reveal.json: Ter. Ph. 825 (was 5.4.6): sī hoc cēlātur, … in probrō sum → sī hoc cēlētur, … in probrō sim (example; the evidence line had only the citation)
- data/concepts/gold.json: Ter. Ph. 68 (was 1.2.18): montēs aurī pollicērī (paraphrase) → pellexit modo nōn montīs aurī pollicēns
- data/concepts/involve.json: Ter. And. 189: Nunc hic diēs aliam vītam affert → the edition has *dēfert*; see below
- data/concepts/left-side.json: Ter. Eun. 775 (was 4.7.5): (sinistrum) cornū → tū, Simaliō, in sinistrum cornum; tū, Syrisce, in dexterum
- data/concepts/reward.json: Ter. Eun. 1057 (was 5.8.27): dōnum et praemium (paraphrase) → quodvīs dōnum praemium ā mē optātō
- data/concepts/touch.json: Ter. Eun. 740 (was 4.6.1): … digitō attigerit, oculī illī īlicō … → … digitō attigerit ūnō, oculī īlicō …
- data/senses/persequor.json: Ter. And. 935 (was 5.4.32): mē in Asiam persequēns → is bellum hinc fugiēns meque in Asiam persequēns proficīscitur; English "fleeing the war here and following me to Asia, he sets out". The same words in the construction line were changed to match.
- data/senses/incedo.json: Ter. And. 730 (was 4.3.15): nova nunc religiō unde istaec incessit? → nova nunc religiō in tē istaec incessit.; English "this is a new scruple that has come over you."
- data/senses/libertus.json: Ter. And. 37 (was 1.1.10): fēcī, ē servō … → fēcī ex servō …
- data/senses/retro.json: Ter. Heaut. 902 (was 5.1.29): est mihi in ultimīs conclāve aedibus → est mihi ultimīs conclāve in aedibus
- data/senses/usquam.json: Ter. And. 420 (was 2.5.9): tibi usquam erit → tibi erit usquam

#### Slice 02

- data/concepts/yes.json: Ter. Ph. 316: Phaniam relictam ais? — Sīc. (Lewis & Short) → Phanium relictam sōlam? — Sīc. (the mark is dropped)
- data/concepts/since-a-time.json: Ter. Heaut. 183–184: nam mihi magna cum eō jam inde … → nam mihi cum eō jam inde ūsque ā pueritiā fuit semper familiāritās (no *magna* in the Oxford text; the English still fits)
- data/concepts/deny.json: Ter. Ad. 799: Factum est; nōn negō. → Respondē, factumst? — Nōn negō. (*factumst?* is Demea's question, so the English is now "Answer me: was it so? — I don’t deny it."; evidence and example both changed)
- data/concepts/long-time.json: Ter. Hec. 84: Dīc mihi, Philōtis, ubi tē oblectāstī tam diū? → Dīc mī, ubi, Philōtis, tē oblectāstī tam diū?; the evidence is now ubi … tē oblectāstī tam diū?
- data/concepts/prone-to.json: Ter. And. 77–78: ita ut ingenium est omnium hominum ā labōre prōclīve ad libīdinem → ita ut ingeniumst omnium hominum ab labōre prōclīve ad lubīdinem (evidence and example)
- data/concepts/grateful.json: Ter. And. 41–42: … quod placet, Simō, et grātum id fuisse … → … quod placeat, Simō, et id grātum fuisse … (the English still fits)
- data/concepts/pay-attention.json: Ter. And. 8: … animum advortite (Lewis & Short s.v. advertō) → nunc quam rem vitiō dent quaesō animum adtendite (see Evidence below)
- data/concepts/quite-fairly.json: Ter. And. 447: Subtristis vīsus est esse aliquantulum mihi. → … esse aliquantum mihi. The English is now "He seemed to me rather on the glum side."
- data/concepts/rival-in-love.json: Ter. Eun. 1072: mīlitem ego rīvālem recipiendum cēnseō (Lewis & Short) → mīlitem rīvālem ego recipiundum cēnseō
- data/concepts/shyness.json: Ter. And. 262 (it was 1.5.27): patris (Lewis & Short) → tum patris pudor
- data/concepts/trouble-misfortune.json: Ter. Ph. 184: Quid istuc malī est? → the Oxford text at Ph. 184 has *quid illuc malist?*. The example now gives the line where the edition has *istuc*: Quid istuc malist? at Ter. Heaut. 82. The comment now cites Heaut. 82 for *istuc* and Ph. 184 for *illuc*.
- data/senses/cena.json: Ter. Heaut. 211: … quid cēnae siet. → … quid in cēnā siet. (it was 211–212; the English still fits)
- data/senses/congero.json: Ter. Eun. 310: in cellulam patris penum omnem congerēbam (Lewis & Short) → in cellulam ad tē patris penum omnem congerēbam. The English is now "I used to carry all my father’s food to you in the little storeroom".
- data/senses/narro.json: Ter. Ph. 846: Num tū intellegis hīc quid narret? — … — Nihil. … → Num tū intellegis quid hīc narret? — Num tū? — Nīl. — Tantundem ego.
- data/senses/quando.json: Ter. Eun. 696–697: Venit Chaerea. — Quandō? — Hodiē. (Lewis & Short) → Venit Chaerea. — … — Quandō? — Hodiē. (*fraterne? ita.* is cut; the English gets the same "…")
- data/senses/stupeo.json: Ter. And. 303–304: animus lassus cūrā cōnfectus stupet (Lewis & Short) → animus … lassus cūrā cōnfectus stupet (the edition has eleven words between *animus* and *lassus*)
- data/senses/uterque.json: Ter. Heaut. 440–441: vēmēns in utramque partem es nimis, … (Lewis & Short) → vehemēns in utramque partem, Menedēme, es nimis aut largitāte nimiā aut parsimōniā. The English adds "Menedemus".
- data/concepts/is-everything-all-right.json: Ter. Eun. 977–978 (it was 976–978): … satin' salvē? … → … satine salvē? …

#### Slice 03

- data/concepts/be-supposed-to.json: Ter. Heaut. 536: haec facta ab illō oportēbat(, Syre) → haec facta ab illō oportēbant(, Syre) (evidence and example). The comment now says that Terence makes the verb plural here, to agree with *haec*.
- data/concepts/describe.json: Ter. Ad. 364 → 364–365: omnem rem modo senī, quō pactō sē habēret, ēnarrāmus ōrdine → omnem rem modo senī quō pactō habēret ōrdine ēnarrāvimus (evidence: omnem rem … ōrdine ēnarrāvimus).
- data/concepts/how.json: Ter. Heaut. 406–407: … Ō mī exspectāte, salvē … Salvum advēnisse gaudeō → … Ō mī Clīnia, salvē … Salvom vēnisse gaudeō. English corrected ("Oh, my Clinia, hello … I’m glad you’ve come back safe").
- data/concepts/take-care-not-to.json: Ter. Hec. 3.5.20 → 470–471: … fierī ā nōbīs posset → … fierī ā vōbīs posset (comma before nē dropped). Lewis & Short mark dropped.
- data/concepts/take-care-not-to.json: Ter. Ad. 2.1.5 → 159: nōn committet hodiē iterum ut vāpulet → nōn committet hodiē umquam iterum ut vāpulet. English: "he’ll never let himself …".
- data/concepts/it-irks-me.json: Ter. Ad. 3.3.37 → 391–392: frātris mē quidem piget pudetque → frātris mē quidem pudet pigetque.
- data/concepts/belly.json: Ter. Eun. 460: Abdōminī hunc nātum dīcās → the Oxford text reads *ex homine hunc natum dicas?* (see below).
- data/concepts/cruel.json and data/senses/saevitia.json: Ter. Eun. 5.2.15 → 854: num meam saevitiam veritus? → num meam saevitiam veritus es?
- data/concepts/pile-up.json: Ter. Eun. 2.3.18 → 310: in cellulam patris penum omnem congerēbam → in cellulam ad tē patris penum omnem congerēbam.
- data/concepts/fan.json: Ter. Eun. 3.5.47 → 595: cape hoc flābellum, et ventulum huic sīc facitō → cape hoc flābellum, ventulum huic sīc facitō. The bare duplicate evidence line "Ter. <em>Eun.</em> 595" has been merged into it.
- data/senses/cerno.json: Ter. Ad. 3.3.85 → 438–439: estne hic Hēgiō? sī satis cernō, is hercle'st → estne Hēgiō tribulis noster? sī satis cernō, is est hercle. English corrected.
- data/senses/consulo.json: Ter. Heaut. 3.1.28 → 437: pessimē istuc in tē atque in illum cōnsulis → pessumē istuc in tē atque illum cōnsulis (the editor deletes the second *in*).
- data/senses/inde.json: Ter. Heaut. 183–184: nam mihi magna cum eō … → nam mihi cum eō … (no *magna*). English: "close" dropped.
- data/senses/permitto.json: Ter. Ad. 995–996: plūs scīs quid factō opus est → plūs scīs quod opus factōst.
- data/senses/redeo.json: Ter. Ph. 685–686: ad restim mihi quidem rēs rediit plānissimē → ad restim mīquidem rēs redit plānissumē.
- data/concepts/shiver.json: Ter. Eun. 1.2.4 → 83–84: tōtus tremō horreōque → tōtus … tremō horreōque (the verse has *Parmenō* in between). Lewis & Short mark dropped.
- data/senses/utrum.json: Ter. Ph. 4.3.54 → 659–660: … an malitiā dīcam, incertus sum → … an malitiā dīcam, … incertus sum (*scientem an inprudentem* is left out). Lewis & Short mark dropped.
- data/concepts/meal.json: "Plaut. Trin. 4.2.60; Ter. Eun. 2.3.77: cibum capere (Lewis & Short)" is now two lines. The Plautus line keeps the dictionary's phrase and mark. The new Terence line is "Ter. Eun. 368: cibum nōn numquam capiet cum eā".
- data/concepts/truth.json: "Plaut. Am. 1.1.89; Ter. And. 2.6.6: vērum dīcere (Lewis & Short)" is now two lines. The Plautus line keeps the dictionary's phrase and mark. The new Terence line is "Ter. And. 437: potin' es mihi vērum dīcere?".
- data/concepts/why.json (a note, not a slice item): "quā mē propter addūxī (Ter. Hec. 3.3.4, as Lewis & Short cites it)" → "quā mē propter exanimātum citius ēdūxī forās (Ter. Hec. 364)". The tmesis the note is about still stands.

#### Slice 04

- data/concepts/responsible-to-blame.json: Ter. Hec. 535 (was 4.1.20): culpa, quae tē est penes → ego etiam illōrum esse hanc culpam crēdidī, quae tēst penes (whole verse; L&S's words were a paraphrase; still supports *culpa est penes*; L&S mark dropped)
- data/concepts/address-speak-to.json: Ter. And. 343 (was "343b"): Cessās adloquī? → the Oxford text has *cessās conloquī?*, so it no longer supports *alloquor* (see below). Replaced, in the evidence, the example, and the sources line, by Ter. Ph. 252: sed quid cessās hominem adīre et blandē in prīncipiō adloquī? ("But why don’t you go up to the man and speak to him nicely to begin with?"), the passage Lewis & Short cites s.v. *alloquor* (Phorm. 2, 1, 22), read in the Oxford text.
- data/concepts/anywhere.json: Ter. Heaut. 928 (was 5.1.55): immō abeat quōvīs gentium → immō abeat multō mālō quōvīs gentium (evidence and example; English now "no, I would much rather he went off anywhere in the world"; L&S mark dropped). Also the comment's (Ter. Hec. 3.1.4) → (Ter. Hec. 284).
- data/concepts/bone-a-fish.json: Ter. Ad. 377–378: Congrum istum maximum … lūdere paulisper: ubi ego vēnerō, exossābitur → Gongrum istum maxumum … lūdere tantisper; ubi ego redierō, exossābitur (evidence at 378 too; English "for the time being")
- data/concepts/gentleman.json: Ter. Ad. 463–464: Quem frātrī adoptandum dedistī … officium est virī → Quem adoptandum dedistī frātrī … officiumst virī (matches data/senses/liberalis.json)
- data/concepts/ignore.json: Ter. Ad. 607: … sē semper crēdunt negligī → the Oxford text has *lūdier* (being made fun of); example removed (see below)
- data/concepts/orphan.json: Ter. Ph. 125–126: ut orbae quī sunt genere proximī eīs nūbant → ut orbae, quī sint genere proxumī, īs nūbant (evidence, cited 125 before, now 125–126; and example)
- data/senses/iniquus.json: Ter. Heaut. 213 (was 2.1.7): quam inīquī sunt patrēs omnēs in adulēscentēs jūdicēs → quam inīquī sunt patrēs in omnīs adulēscentīs jūdicēs! (English now "how unfair fathers are as judges of all young men!")
- data/senses/rumor.json: Ter. Ph. 911 (was 5.7.18): quī erit rūmor populī, sī id fēceris? → quī erit rūmor populī … sī id fēceris? (the edition puts *inquit* between them)
- data/concepts/it-makes-no-difference.json: Ter. Heaut. 787–788 (was 4.5.40): istuc aequī bonīque faciō → istuc … aequī bonīque faciō (the edition has *Chreme* between them)
- data/concepts/meet-by-chance.json: Ter. Eun. 1064–1065 (was 5.8.34): … hāc post umquam, periistī → … hāc post umquam … periistī (L&S had left out the words between, unmarked). Also the comment's (Ter. Eun. 4.4.5) → (Ter. Eun. 673).
- data/senses/perpetuus.json: Ter. Ad. 521–522 (was 4.1.5): diem perpetuum in laetitiā dēgere → diem … perpetuom in laetitiā dēgere
- data/concepts/unfortunately.json: Ter. Ad. 165–166: … jūsjūrandum dabitur tē esse indignum injūriā hāc → Nōvī ego vostra haec: «Nōllem factum»; jūs jūrandum injūriā hāc tē esse indignum dabitur (the Latin Library prints "hae", an obvious misprint for *hac*)
- data/concepts/suit-convenient.json: Ter. Ad. 1.2.38 (= Ad. 118): dum erit commodum → removed (see below)

#### Slice 05

- data/concepts/appeal-plea.json: Ter. Heaut. 1049 (was 5.5.5): pater, obsecrō, ut mihi ignōscās → pater, obsecrō mī ignōscās (evidence and example; "(Lewis & Short)" dropped)
- data/concepts/get-off-scot-free.json: Ter. And. 610 (was 3.5.4): id inultum numquam auferet → inultum numquam id auferet (evidence and example; mark dropped)
- data/concepts/invite.json: Ter. Heaut. 185–186: Quam vellem Menedēmum invītātum ut nōbīscum esset hodiē amplius → Quam vellem Menedēmum invītātum ut nōbīscum esset, amplius ut hanc laetitiam necopīnantī prīmus objicerem eī domī! (the edition has no *hodiē*; English rewritten to match)
- data/concepts/mean-intend.json: Ter. Heaut. 251 (was 2.3.10): Quī istuc? Quae rēs tē sollicitat autem? → the edition reads *Quid istuc?*; see below
- data/concepts/worth-doing.json: Ter. Eun. 312: sīve adeō digna rēs est … → sī adeō digna rēst ubi tū nervōs intendās tuōs
- data/concepts/effort.json: Ter. Eun. 312 (was 2.3.20): digna rēs est … → digna rēst ubi tū nervōs intendās tuōs (example, mark dropped; the comment's citation also changed to "Ter. Eun. 312")
- data/concepts/recognize-acknowledge.json: Ter. Heaut. 158: peccātum ā mē maximum est → peccātum ā mē maxumēst (the edition prints *maxumest*, read as *maxumē est*; English now "the fault is chiefly mine")
- data/concepts/it.json: Ter. Eun. 850–853: aufūgistīne? … Satin' id … mitte → aufūgistīn'? … Satine id … āmitte
- data/concepts/plot-story.json: Ter. And. 11–12: sed tamen → et tamen (the edition prints "[s]et"); English "and yet"
- data/concepts/blue.json: Ter. Heaut. 1061–1062 (was 5.5.18): virgō caesia (Lewis & Short's paraphrase) → rūfamne illam virginem, caesiam, sparsō ōre, aduncō nāsō?
- data/concepts/i-dont-feel-well.json: Ter. Eun. 634 (was 4.2.6): male sē habēre (paraphrase) → redeō rūrsum, male mē vērō habēns, with an English gloss
- data/concepts/surprise.json: Ter. And. 227 (was 1.3.22): imprūdentem (opprimere) → nē dē hāc rē pater inprūdentem opprimat
- data/concepts/the-same-old-song.json: Ter. Heaut. 260 (was 2.3.19): harum mōrēs (cantāre) → quī harum mōrēs cantābat mihi
- data/senses/semper.json: Ter. Heaut. 183–184: nam mihi magna cum eō … → nam mihi cum eō jam inde ūsque ā pueritiā fuit semper familiāritās (no *magna* in the edition)
- data/senses/semper.json: Ter. Ad. 633 (was 4.4.24): … pultāre hasce (forēs) occipiō … → … pultāre hasce occipiō … (Lewis & Short's "(forēs)" taken out; English "this door")
- data/senses/sanguis.json: Ter. Eun. 779: sine sanguine hoc fierī nōn posse → sine sanguine hoc nōn posse fierī
- data/senses/adverto.json: Ter. Eun. 343–344: illa sēsē hūc advorterat … → illa sē interea commodum hūc advorterat in hanc nostram platēam (the edition deletes the second *se*; English "had just then turned")
- data/senses/quo.json: Ter. Eun. 150: id adjūtā mē … → id amābō adjūtā mē, quō id fīat facilius (English "please help me")
- data/senses/fraus.json: Ter. And. 911: imperītōs in fraudem illicis → inperītōs … in fraudem inlicis
- data/senses/vel.json: Ter. Heaut. 568: vel heri … → vel here in vīnō quam inmodestus fuistī (the construction line's "vel herī …" changed to "vel here …" to match)
- data/concepts/what-a-shame.json and data/senses/circumeo.json: Ter. Ph. 613–614: facinus indignum, sīc circumīrī → facinus indignum, … sīc circumīrī (the left-out *Chreme* now marked)

#### Slice 06

- data/concepts/around.json: Ter. Heaut. 290–291: capillus passus, prōlixus, circum caput rejectus neglegenter → capillus pexus prōlixus circum caput rejectus neglegenter (evidence and example). The English now reads "her hair combed, long, thrown carelessly back round her head".
- data/concepts/thank-you.json: Ter. Eun. 186 (was 1.2.106, L&S's paraphrase): meritō amō tē. — Bene facis. → meritō tē amō, bene facis. Thais says both, so there is no dash. It still supports Bene facis.
- data/concepts/there-direction.json: Ter. Eun. 706: …etiam nunc paululum: sat est → Concēde istūc paullulum: audīn'? etiam paullulum: sat est. The editor deletes [nunc]. The evidence line is respelled to paullulum.
- data/concepts/attitude.json: Ter. Ad. 696: Bonō animō es: dūcēs uxōrem hanc. — Hem. — Bonō animō es, inquam. → Bonō animō es, dūcēs uxōrem hanc. — Hem! — Bonō, inquam, animō es. The English has a comma for the colon.
- data/concepts/delay-noun.json: Ter. And. 593 (was 3.4.14, L&S's paraphrase): per mē nūlla est mora → nunc per hunc nūllast mora. The English now reads "now there's no delay on his part".
- data/concepts/encourage-hearten.json: Ter. Heaut. 541–542: Jocōne an sēriō illaec dīcat, nesciō; … animum, quō lubeat magis. → Jocōne an sēriō ille haec dīcat nesciō; nisi mihi quidem addit animum quō lubeat magis.
- data/concepts/for-the-first-time.json: Ter. And. 936 (was 5.4.33): post illa nunc prīmum audiō → postillā nunc prīmum audiō
- data/concepts/halt.json: Ter. Ad. 156 (was 2.1.2): ōtiōsē nunc jam īlicō hīc cōnsiste → ōtiōsē nuncjam īlicō hīc cōnsiste. The edition has nunciam. Our nuncjam is the house spelling, as in at-once.json.
- data/concepts/i.json: Ter. Ph. 846: Num tū intellegis hīc quid narret? — Num tū? — Nihil. — … → Num tū intellegis quid hīc narret? — Num tū? — Nīl. — Tantundem ego.
- data/concepts/sane-of-sound-mind.json: the example was Ter. Heaut. 4.3.29 (L&S), satin' sānus es? That place is Heaut. 707, where the Oxford text reads "sati' sanus es et sobrius?". The exact words satin' sānus es? stand at Heaut. 986, so I moved the citation there ("Ter. Heaut. 986", without the L&S mark). The Latin and English are unchanged.
- data/senses/sino.json: Ter. And. 895 (was 5.3.24): At tandem dīcat sine. — Age dīcat; sinō. → At tandem dīcat. — Age dīcat, sinō. The Oxford text has no sine. The English now reads "But do let him speak, at least. — All right, let him speak, I allow it." The sense (absolute sinō) is still illustrated.
- data/senses/advoco.json: Ter. Ph. 312–313 (was 2.1.83): aliquot mihi amīcōs advocābō → aliquōs mihi amīcōs advocābō
- data/senses/maleficium.json: Ter. Ph. 335–336: …edācem; et sapiunt, meā quidem sententiā, prō… → Alere nōlunt hominem edācem et sapiunt meā sententiā, prō maleficiō sī beneficium summum nōlunt reddere. There is no quidem. The English has a comma for the semicolon.
- data/senses/numquam.json: Ter. Eun. 1092 (was 5.9.62): numquam fuī usquam, quīn … → numquam etiam fuī usquam quīn mē omnēs amārent plūrimum
- data/senses/saxum.json: Ter. Eun. 1085 (was 5.8.55): satis diū hoc jam saxum volvō → satis diū hoc jam saxum vorsō. See below.

#### Slice 07

- data/concepts/childhood.json: Ter. Heaut. 183–184: nam mihi magna cum eō jam inde … → nam mihi cum eō jam inde … (no *magna* in the edition)
- data/concepts/tooth-and-nail.json: Ter. And. 161 → 161–162: manibus pedibus obnīxē omnia factūrum → manibus pedibusque obnīxē omnia factūrum. The term's comment ("Terence has the two words without -que") was no longer true. It now says Terence has the phrase both ways: with *-que* at And. 161, and without it at And. 676.
- data/concepts/different.json: Ter. And. 189: nunc hic diēs aliam vītam affert → … dēfert (evidence for *alius*, still good)
- data/concepts/more-degree.json: Ter. Ad. 995–996: plūs scīs quid factō opus est → plūs scīs quod opus factōst (English unchanged)
- data/concepts/positive-optimistic.json: Ter. Ad. 696: … — Hem. — Bonō animō es, inquam. → … — Hem! — Bonō, inquam, animō es.
- data/senses/fundo-fundere.json: Ter. Ad. 5.2.7 → Ad. 769: jam tū verba fundis hīc, sapientia? → jam tū verba fundēs hīc, sapientia? The English is now "so now you're going to pour out words here, Wisdom?" The (Lewis & Short) mark is dropped.
- data/concepts/role-part.json: Ter. Ph. 27–28: Quia, prīmās partēs … per quem rēs agētur maximē → Quia prīmās partīs … per quem rēs gerētur maxumē. The evidence for Ph. 27 is respelled to *partīs*.
- data/concepts/understand.json, data/concepts/yes-no-question.json: Ter. Ph. 846: Num tū intellegis hīc quid narret? — Num tū? — Nihil. — Tantundem ego. → Num tū intellegis quid hīc narret? — Num tū? — Nīl. — Tantundem ego. This was changed in the phrases, in the evidence, and in understand's comment.
- data/concepts/slow-to-learn.json: Ter. Heaut. 4.5.28 → Heaut. 776: Prōrsum nihil intellegō. — Hui, tardus es. → nam prōrsum nīl intellegō. — Vah, tardus es. The mark is dropped, and the quotation now agrees with the record's own example.
- data/concepts/hand-out.json: Ter. Ad. 3.3.17 → Ad. 371. The evidence was Lewis & Short's bare object *argentum*, which is not the object in the text. It is replaced by the real line: id distribūtum sānēst ex sententiā (the object is *id*, the half-mina of 370; *argentum* stands in 369). The mark is dropped.
- data/concepts/open.json: Ter. Ad. 4.4.26 → Ad. 634: aperīte aliquis ōstium → aperīte aliquis āctūtum ōstium. The mark is dropped.
- data/senses/aes.json: Ter. Ph. 3.2.26 → Ph. 511: ancilla aere suō empta (Lewis & Short's paraphrase) → ancillam aere emptam suō. The mark is dropped.
- data/senses/commemoro.json: Ter. Ph. 5.9.42 → Ph. 1031–1032: quid ego nunc commemorem singillātim, quālis … → quid ego nunc commemorem, Dēmiphō, singulātim quālis …. The English now has "Demipho", and the mark is dropped.
- data/senses/mando-mandare.json: Ter. And. 1.5.61 → And. 296: tuae mandō fideī → tuae mandō fidē (the edition deletes the final *i*). The mark is dropped.

#### Slice 08

- data/concepts/i-think-so.json: Ter. Ad. 749: Sānumne crēdis tē esse? — Equidem arbitror. → Sānum tē crēdis esse? — Equidem arbitror. (evidence and example; "(Lewis & Short)" dropped)
- data/concepts/i-think-so.json: Ter. Eun. 110–111: Arbitror: Certum nōn scīmus. → Cīvemne? — Arbitror; certum nōn scīmus. (the question it answers added; mark dropped)
- data/concepts/want.json: Ter. Ph. 950: Nōlō, volō; volō, nōlō rūrsum; cedo, cape. → Nōlō volō; volō nōlō rūrsum; cape cedo. (English reordered: "take it, give it here"; the evidence line respelled to match)
- data/concepts/entrust.json, data/senses/commendo.json: Ter. Ad. 457: ille tibi moriēns nōs commendāvit senex → tibi moriēns ille nōs commendāvit senex (mark dropped in both)
- data/concepts/entrust.json: Ter. Eun. 886: ego mē tuae commendō et committō fideī → … fidē (the editor deletes the final i: fide[i])
- data/concepts/wedding.json: Ter. Ph. 701–702: apparandīs nūptiīs … vocandī, sacrificandī dabitur paululum → apparandī nūptiās, vocandī sacruficandī dabitur paullulum (evidence and example; the comment's "nūptiās apparāre (Ter. Ph. 701)" already fits)
- data/senses/liberalis.json: Ter. Ad. 463–464: Quem frātrī adoptandum dedistī, … officium est virī → Quem adoptandum dedistī frātrī, … officiumst virī
- data/senses/tuus.json: Ter. And. 678: tuomst, sī quid praeter spem ēvēnit, mihi ignōscere → tuomst, sīquid praeter spem ēvēnit, mī ignōscere (mark dropped)
- data/concepts/disaster.json: Ter. Eun. 79: Sed ecca ipsa ēgreditur → Sed eccam ipsa ēgreditur
- data/concepts/eternal.json: Ter. And. 959: deōrum vīta sempiterna (Lewis & Short's paraphrase) → ego deōrum vītam propterea sempiternam esse arbitror
- data/concepts/kiss.json: Ter. Eun. 456: meum suāvium, quid agitur? → meum sāvium, quid agitur? (the comment now says the editions print sāvium "in Plautus and Terence")
- data/concepts/log-wood.json (comment): Ter. Heaut. 877: caudex, stīpes, asinus → caudex stīpes asinus plumbeus
- data/concepts/motherly.json: Ter. Heaut. 637: animus → misericordia, animus māternus
- data/concepts/prescription.json: Ter. And. 484–485: quod jussī eī darī bibere, date → quod jussī darī bibere et quantum imperāvī, date
- data/concepts/scrape-together.json: Ter. Ad. 242: alicunde corrādere (paraphrase) → minās decem conrādet alicunde, "he will scrape together ten minae from somewhere"
- data/concepts/thats-fair.json: Ter. Heaut. 787–788: istuc aequī bonīque faciō → ceterum equidem istuc, Chreme, aequī bonīque faciō
- data/concepts/vice-fault.json: Ter. Heaut. 973–974: quae ista est prāvitās? → quae istast prāvitās quaeve āmentiast, quod peccāvī ego, id obesse huic?
- data/concepts/whats-the-matter.json: Ter. Ad. 537: Hem tibi autem. — Quidnam est? … → Em tibi autem! — Quidnam est? — Lupus in fābulā. (and the citation in the Quidnam est? evidence narrowed to 537)
- data/senses/intermitto.json: Ter. Ad. 293–294: ūnum diem, quīn veniat → nam numquam ūnum intermittit diem quīn semper veniat; English now "for he never lets a single day go by without coming"
- data/senses/redigo.json: Ter. Eun. 237–238: hem! Quō redāctus sum! → em quō redāctus sum.; English now "look what I have been brought to."
- data/senses/veto.json: Ter. Ph. 709: vetat haruspex (paraphrase) → haruspex vetuit; English now "the soothsayer forbade it"
- data/concepts/its-all-over.json: Ter. Ad. 323–325: the example "Quid est? quid trepidās? … — Periimus: āctum est." was taken out (see below)
- data/senses/tuus.json: Ter. Heaut. 307: dēsīderiō tuō was replaced (see below)

#### Slice 09

- data/concepts/im-done-for.json: Ter. Hec. 322 (was 3.1.42): interiī! cūr mihi id nōn dīxtī? → interiī; quor mihi id nōn dīxtī? ("(Lewis & Short)" dropped)
- data/concepts/what-exclamation.json: Ter. Ad. 700 (evidence and example): Quid? jam uxōrem? — Jam. — Jam? — Jam, quantum potest. → Quid? eam uxōrem? — Eam. — Jam? — Jam quantum potis. (English now "What? Her, as my wife? — Her. — Now? — Now, as fast as can be.")
- data/concepts/what-exclamation.json: Ter. Ad. 696: Bonō animō es: dūcēs uxōrem hanc. — Hem. — Bonō animō es, inquam. → Bonō animō es, dūcēs uxōrem hanc. — Hem! — Bonō, inquam, animō es.
- data/concepts/strange-unfamiliar.json: Ter. Ph. 548 (evidence and example): in ignōtum hinc abdūcet locum → in ignōtum abdūcet locum (English loses "from here")
- data/concepts/well-done-praise.json: Ter. Heaut. 1065 (evidence and example): Nunc laudō tē, gnāte. → Nunc laudō, gnāte.
- data/concepts/almost.json: Ter. Ph. 211: Satin' sīc est? … — Quid sī sīc? — Sat est. → Satine sīc est? … — Quid sīc? — Sat est.
- data/concepts/business-concern.json and concern-matter.json: Ter. Heaut. 75–76: tantumne est ab rē tuā ōtī tibi, aliēna ut cūrēs(,) eaque nihil quae ad tē attinent? → tantumne ab rē tuāst ōtī tibi, aliēna ut cūrēs, ea quae nīl ad tē attinent? (concern-matter's "(Parry’s text)" removed from its source)
- data/concepts/disgrace.json: Ter. Heaut. 334 (was 2.3.93): dēdecorī est → sī ūna haec dēdecorīst parum ("(Lewis & Short)" dropped)
- data/concepts/eunuch.json: Ter. Eun. 167–168: ūtuntur hīs rēgīnae → ūtuntur īs rēgīnae
- data/concepts/from-here.json: Ter. Heaut. 211–212: quid cēnae siet → quid in cēnā siet
- data/concepts/information.json: Ter. Ad. 616 (was 4.4.7): id anus mihi indicium fēcit → id anus mī indicium fēcit ("(Lewis & Short)" dropped)
- data/concepts/knock-out.json: Ter. Ad. 571 (was 4.2.32): cerebrum tibi (Lewis & Short's fragment) → dimminuētur tibi quidem jam cerebrum
- data/concepts/screw-sexual.json: Ter. Hec. 393: concubuisse eam mēnsibus → concubuisse mēnsibus (the editor deletes *eam*). The same passage's bare evidence ref "Ter. Hec. 3.3.33" became "Ter. Hec. 393".
- data/senses/abduco.json: Ter. Heaut. 182–183 (was 1.2.9): advenientem īlicō abdūxī ad cēnam → advenientem, ē nāvī ēgredientem, īlicō abdūxī ad cēnam (English expanded to match)
- data/senses/committo.json: Ter. Eun. 886 (was 5.2.47): committō fideī → committō fidē (the edition brackets the *i*)
- data/senses/equidem.json: Ter. Ad. 749 (was 4.7.30): Sānumne crēdis tē esse? → Sānum tē crēdis esse?
- data/senses/mare.json: Ter. Hec. 419 (was 3.4.5): numquam ingressus es mare → quī numquam es ingressus mare
- data/senses/opportunus.json: Ter. Eun. 1076–1078 (was 5.8.47): ad omnia haec magis opportūnus nēmō est → ad omnia haec magis opportūnus nec magis ex ūsū tuō nēmōst (English adds "or more useful to you")
- data/senses/regio.json: Ter. Eun. 1062 (was 5.8.32): cūr in hīs ego tē cōnspicor regiōnibus? → quor tē ergō in hīs ego cōnspicor regiōnibus? (English "so why do I see you round here?")

#### Slice 10

- data/concepts/leave-me-alone.json: Ter. Ad. 172 (was 2.1.18): (omittere) mulierem → omitte mulierem (the gloss "let go of the woman" stays; the "(Lewis & Short)" mark is gone)
- data/concepts/in-exchange-for.json: Ter. Ph. 335–336: Alere nōlunt hominem edācem; et sapiunt, meā quidem sententiā, … → Alere nōlunt hominem edācem et sapiunt meā sententiā, … (the edition has no *quidem*; the English still fits)
- data/senses/admitto.json, data/concepts/ever.json: Ter. Eun. 852–853 (was 851–852): Ūnam hanc noxiam mitte: … → Ūnam hanc noxiam amitte: … (in ever.json the evidence is now Eun. 853)
- data/concepts/as-soon-as.json: Ter. Heaut. 208 (was 1.2.34), in both the evidence and the example: ubi animus semel cupiditāte sē dēvīnxit malā → ubi animus semel sē cupiditāte dēvīnxit malā
- data/concepts/explain.json: Ter. Eun. 694 (was 4.4.27), in both the evidence and the example: agedum, hoc mihi expedī → agedum hoc mī expedī
- data/concepts/kick-against-the-pricks.json: Ter. Ph. 77–78, in both the evidence and the example: Namque īnscītia est, adversum stimulum calcēs. → Namque īnscītiast advorsus stimulum calcēs.
- data/concepts/pounce.json: Ter. Eun. 859–860 (was 5.2.20), in both the evidence and the example: vix mē contineam, quīn involem in capillum → vix mē contineō quīn involem in capillum (English now "I can hardly keep myself …")
- data/concepts/save-money.json: Ter. Ph. 43–44, in both the evidence and the example: … suō, suum dēfrūdāns genium, comparsit miser → … suō suom dēfrūdāns genium conpersit miser. Its comment now says that the perfect is comparsī or compersī and that Terence's line reads conpersit. The term comparcō still stands, since L&S treats comperco as the same verb.
- data/concepts/strongly.json: Ter. Eun. 1069 (was 5.8.39), in both the evidence and the example: vōs crēdere hoc mihi vehementer velim → vōs ambōs crēdere hoc mihi vehementer velim (English now "you both")
- data/concepts/youre-in-the-way.json: Ter. Eun. 706: … etiam nunc paululum: sat est. → Concēde istūc paullulum: audīn'? etiam paullulum: sat est. (the editor deletes *nunc*; the evidence now reads paullulum)
- data/concepts/amaze.json: Ter. Ph. 284 (was 2.1.54): eum timidum obstupefēcit pudor → ita eum tum timidum ibi obstupefēcit pudor (L&S had dropped words from the middle of the verse)
- data/concepts/badly.json: Ter. Eun. 634 (was 4.2.6; this was L&S's paraphrase): male sē habēre → redeō rursum, male mē vērō habēns
- data/concepts/refute.json: Ter. Ph. 400–401 (was 2.3.54): sī id falsum fuerat, fīlius cūr nōn refellit? → id sī falsum fuerat, fīlius quor nōn refellit?
- data/concepts/sea.json: Ter. Hec. 419 (was 3.4.5): numquam ingressus es mare → numquam es ingressus mare
- data/senses/religio.json: Ter. Heaut. 228 (was 2.1.16): nihil esse mihi, religiō'st dīcere → nīl esse mihi religiōst dīcere
- data/concepts/well-well.json: Ter. Ph. 663–664: Oi! hui! Nimium est. → removed (see below)
- data/concepts/leave-me-alone.json: Ter. Heaut. 89–90 (was 1.1.38): Nē labōrā. — Sine mē. → removed (see below)

#### Slice 11

- data/concepts/no-answer.json: Ter. Ph. 211: Satin' sīc est? — Nōn. — Quid sī sīc? — Propemodum. — Quid sī sīc? — Sat est. → Satine sīc est? — Nōn. — Quid sī sīc? — Propemodum. — Quid sīc? — Sat est.
- data/concepts/at-the-end-of-ones-tether.json: Ter. Ph. 686 and 685–686 (evidence and example): ad restim mihi quidem rēs rediit plānissimē → ad restim mīquidem rēs redit plānissumē. English left as it is ("has come"), because *redit* can be read as present or as the contracted perfect, so it is left without a macron.
- data/concepts/fact.json: Ter. Eun. 5.4.19 → 941: dicta et facta (Lewis & Short's abridgement) → prō istīs dictīs et factīs. Mark dropped.
- data/concepts/kind-kindly.json: Ter. Hec. 5.1.35 → 761: facilis benevolusque → facilem benivolumque lingua tua jam tibi mē reddidit. Mark dropped. It still supports *facilis*.
- data/concepts/praise.json: Ter. Heaut. 1065 (evidence and example): Nunc laudō tē, gnāte. → Nunc laudō, gnāte. (the edition has no *tē*). English "Now I'm proud of you, my son." → "Now I approve, my son."
- data/concepts/stupid.json: Ter. Eun. 2.2.1 → 232–233 (example and the bare evidence ref): stultō intellegēns quid interest! → stultō intellegēns quid inter est? (the edition prints *inter est* as two words). Marks dropped.
- data/concepts/whats-for-dinner.json: Ter. Heaut. 211–212: ut videam nōbīs quid cēnae siet → ut videam nōbīs quid in cēnā siet (evidence and example). See under Evidence.
- data/senses/offero.json: Ter. Ad. 3.2.24 → 322: opportūnē tē obtulistī mihi obviam → oppidō opportūnē tē optulistī mī obviam. Ter. Ad. 5.9.21 → 978: dī tibi semper omnia optāta offerant → dī tibi, Dēmea, omnia omnēs semper optāta offerant! (English now "may all the gods always bring you all you wish for, Demea!"). Marks dropped.
- data/concepts/divorce.json: Ter. Ph. 5.7.35 → 928–929: "Plaut. Aul. 4.10.69; Ter. Ph. 5.7.35: repudium remittere" split in two. The Plautus line keeps Lewis & Short's phrase and mark, and a new line reads "Ter. Ph. 928–929: quom ego vostrī honōris causā repudium alterae remīserim".
- data/concepts/health.json: Ter. Hec. 3.5.7 → 457: salvus atque validus → salvom atque validum. Mark dropped. (data/senses/validus.json names the phrase *salvus atque validus* in its construction, in citation form, with no reference. Left alone.)
- data/concepts/reject.json: Ter. Ph. 717: forsitan nōs rejiciat → fors sit an nōs rejiciat. Also "Phorm. 717" → "Ph. 717" in its sources line.
- data/concepts/shall.json: Ter. Ad. 214–214c → 214: Tua culpa. — Quid agerem? — … → Tua culpa. — Quid facerem? — … (English unchanged).
- data/concepts/speak-of-the-devil.json: Ter. Ad. 537–538: Hem tibi autem. — … — Ipsus est. → Em tibi autem! — … — Is est ipsus.
- data/concepts/bah.json: Ter. Ad. 412–413: Syre, praeceptōrum plēnus istōrum ille. — Phy. — … → Syre, praeceptōrum plēnust istōrum ille. — Phy! — …; evidence "Ter. Ad. 412b" → "Ter. Ad. 412".
- data/senses/bonus.json: Ter. Ad. 696: … — Hem. — Bonō animō es, inquam. → Bonō animō es, dūcēs uxōrem hanc. — Hem! — Bonō, inquam, animō es.
- data/senses/traduco.json: Ter. Ad. 5.7.12 → 910: trāduce et mātrem … → trānsdūc et mātrem et familiam omnem ad nōs (the edition's *transduc*, the same verb). Mark dropped.
- data/concepts/punch-blow.json: Ter. Ad. 199: plūs quīngentōs colaphōs īnfrēgit mihi. This line is Parry's and is not in the Oxford text (Oxford 199 is *domī mē arripuit, verberāvit…*), so it was removed and replaced by Ter. Ad. 245: praetereā colaphīs tūber est tōtum caput (Lewis & Short s.v. colaphus cites it as Ad. 2.2.37). The comment's "(Ter. Ph. 5.7.95)" → "(Ter. Ph. 988)".
- data/senses/alloquor.json: Ter. And. 343b: Cessās adloquī? The Oxford text reads *cessās conloquī?* (And. 343), which is another verb. Replaced by Ter. And. 845: Cessō adloquī?, "Why don't I speak to him?".
- data/senses/irrumpo.json: Ter. Eun. 5.6.26: cessō hūc intrō inrumpere? The Oxford text reads *cesso huc intro rumpere?* (Eun. 996), which is *rumpō*. Replaced by Caes. BG 6.37.1: eōdem illō, quō vēnerant, cursū ab decumānā portā in castra irrumpere cōnantur (read in the Latin Library text; Lewis & Short has *in castra* with Caes. B. G. 6, 36). In the construction, "with adverbs (hūc intrō)" → "with adverbs (quō, Ov.)", after Lewis & Short's *nec inrumpo, quo non licet ire*.

#### Slice 12

- data/concepts/somewhere.json: Ter. Ad. 36–38: nē aut ille alserit, aut uspiam ceciderit, aut perfrēgerit aliquid → nē aut ille alserit aut uspiam ceciderit ac praefrēgerit aliquid (English now "or fallen somewhere and broken something")
- data/concepts/another.json: Ter. And. 670 (example and evidence): aliā aggrediēmur viā → aliā adoriēmur viā
- data/concepts/terrible-bad.json: Ter. Heaut. 437: quia pessimē istōc in tē atque in illum cōnsulis → quia pessumē istuc in tē atque illum cōnsulis (the edition deletes the second *in*)
- data/concepts/sheep.json: Ter. Ad. 4.1.18 → 534: tam placidum quasi ovem reddō → tam placidum quam ovem reddō
- data/concepts/be-awake.json: Ter. Eun. 2.2.46 → 278: ūsque ad lūcem (vigilāre) (Lewis & Short's phrase) → nēve ūsque ad lūcem vigilēs
- data/concepts/carry-out.json: Ter. Eun. 4.6.15 → 753: cistellam domō (Lewis & Short's cut) → cistellam … domō ecfer
- data/concepts/get-along.json: Ter. Ph. 2.3.86 → 433: concordāre cum aliquō (Lewis & Short's paraphrase) → sī concordābis cum illā, habēbis quae tuam senectūtem oblectet
- data/senses/bibo.json: Ter. And. 3.2.4 → 484: quod jussī eī darī bibere → quod jussī darī bibere
- data/senses/ambo.json: Ter. Heaut. 1.1.67 → 119: ambō accūsandī estis → ambō accūsandī (English "both are to blame"; the construction note's example changed to match)
- data/senses/justitia.json: Ter. Heaut. 4.1.33 → 646: ut meae stultitiae jūstitia tua sit aliquid praesidī → ut meae stultitiae in jūstitiā tuā sit aliquid praesidī (English "so that in your clemency there may be some protection for my foolishness")
- data/senses/probrum.json: Ter. Ph. 5.4.6 → 825: sī hoc cēlātur, in metū, sīn patefit, in probrō sum → sī hoc cēlētur, in metū, sīn patefit, in probrō sim
- data/senses/reprehendo.json: Ter. Ad. 4.4.16 → 622–623: sed reprendī mē tamen → sed mē reprehendī tamen (order and spelling)
- data/senses/sive.json: Ter. And. 1.3.11 → 216: sī ista uxor sīve amīca est → sī ista uxor sīve amīcast (the edition deletes *-ve* in the first *sī*)
- data/senses/tremo.json: Ter. Eun. 1.2.4 → 83–84: tōtus tremō horreōque → tōtus, Parmenō, tremō horreōque
- data/senses/pando.json: Ter. Heaut. 290–291: the edition reads *capillus pexus*, not *passus* (see below)

#### Slice 13

- data/concepts/approach-method.json, data/concepts/dont-give-up.json: Ter. And. 669–670: Dēceptus sum, at nōn dēfatīgātus. … Hāc nōn successit, aliā aggrediēmur viā. → Dēceptus sum, at nōn dēfetīgātus. … Hāc nōn successit, aliā adoriēmur viā. (also the via evidence at And. 670: aliā adoriēmur viā)
- data/concepts/i-love-you.json: Ter. Ad. 701 (was 4.5.67): magis tē quam oculōs nunc amō meōs → magis tē quam oculōs nunc ego amō meōs ("(Lewis & Short)" dropped)
- data/concepts/qualms.json: Ter. Heaut. 228 (was 2.1.16), evidence and example: nihil esse mihi, religiōst dīcere → nīl esse mihi religiōst dīcere (mark dropped)
- data/concepts/slightly.json: Ter. And. 447, evidence and example: Subtristis vīsus est esse aliquantulum mihi. → Subtristis vīsus est esse aliquantum mihi.
- data/concepts/without-a-dowry.json: Ter. Ad. 728–729 / 729: Et dūcenda indōtāta est? → Et dūcenda indōtātast. (the edition has a statement, not a question; English changed to match: "And she is to be married without a dowry.")
- data/concepts/give-back.json: Ter. Eun. 146–147 (was 1.2.67): virginem suīs restituere ac reddere (Lewis & Short's paraphrase) → praetereā ut suīs restituam ac reddam
- data/concepts/should.json: Ter. Ad. 214 (was "214–214c", Parry's split numbering): Tua culpa. — Quid agerem? — … → Tua culpa. — Quid facerem? — … (English "What was I to do?" still fits)
- data/concepts/split-ones-sides-laughing.json: Ter. Eun. 432 (was 3.1.42): rīsū ēmorīrī → rīsū omnēs quī aderant ēmorīrī (mark dropped)
- data/concepts/friend.json: Ter. Ph. 5.8.60; 1.1.1; And. 5.6.6: amīcus summus (Lewis & Short) → Ter. Ph. 35: amīcus summus meus et populāris Geta; Ph. 1049; And. 969: pater amīcus summus nōbīs
- data/senses/disputo.json: Ter. And. 15–16: istī in eō disputant, contāminārī nōn decēre fābulās (words left out silently) → id istī vituperant factum atque in eō disputant contāminārī nōn decēre fābulās (English adjusted; mark dropped)
- data/senses/extemplo.json: Ter. Hec. 373 (was 3.3.13): postquam intrōiī, extemplō … → postquam intrō advēnī, extemplō ejus morbum cognōvī miser (English "got inside"; mark dropped)
- data/senses/laetus.json: Ter. Ph. 820 (was 5.4.1): laetus sum, frātrī obtigisse quod volt (words left out silently) → Laetus sum, utut meae rēs sēsē habent, frātrī optigisse quod volt. (whole verse; English adjusted; mark dropped)
- data/senses/molior.json: Ter. Heaut. 239–240 (was 2.2.11): … dum mōliuntur, dum cōmuntur, annus est → … dum mōliuntur, dum cōnantur, annus est (English "do their hair" → "get themselves going"; mark dropped; still supports mōlior)
- data/senses/produco.json: Ter. Eun. 133–134 (was 1.2.54): ancillam prōdūxit, vēndidit (Lewis & Short's paraphrase) → pretium spērāns īlicō prōdūcit, vēndit (English: "hoping for a good price, he puts her up for sale at once and sells her"; mark dropped)
- data/senses/resto.json: Ter. Ph. 85 (was 1.2.35): restābat aliud nihil, nisi … → restābat aliud nīl nisi oculōs pāscere (mark dropped)

## Terence's places in act, scene, and line

A second pass, by five agents, took the 194 citations of Terence in 175 files that still stood in Lewis & Short's act–scene–line form, most of them a bare place after a word. For each, the words Lewis & Short quote there were found in the Oxford text, and the citation now gives its line. A bare place keeps its "(Lewis & Short)" mark. One record keeps the old form on purpose: `favour-kindness` says how the dictionary cites the line ("as Ad. 2.3.1"). One reviewed record went back to draft, because a reference changed: `house`.

### Words changed

- data/senses/servitus.json: Ter. And. 36: apud mē jūsta et clēmēns servitūs → apud mē jūsta et clēmēns fuerit servitūs (the edition has *fuerit*; L&S's quotation left it out without marking the cut; this note carried no "(Lewis & Short)" mark)
- data/concepts/popular.json: the comment's "Lewis & Short s.v. grātia" → "s.v. bene". L&S cites Eun. 5, 8, 61 (*gratiam habeo maximam*) under *bene*, not under *gratia*. This is a citation fix, not a change to the Latin.
- data/concepts/favour-kindness.json: Hec. 390: hanc grātiam ut sibi dēs → hanc grātiam tē utī sibi dēs; "(Lewis & Short)" dropped; English "grant him this favour" → "grant her this favour" (sibi is Philumena, for whom her mother asks: "pro illa nunc rogat"; "him" was wrong before)
- data/concepts/i-dont-feel-well.json: Eun. 328–329: fit mihi obviam īnfēlīciter (Lewis & Short's run-together, words from two speeches) → fit mī obviam … immō enimvērō īnfēlīciter
- data/concepts/launch-bring-out.json: Eun. 134: ancillam prōdūxit, vēndidit (Lewis & Short's paraphrase) → prōdūcit, vēndit; "(old numbering)" and "(Lewis & Short)" dropped
- data/concepts/recognize-acknowledge.json: Ad. 188: lēnō sum, fateor → lēnō sum, perniciēs commūnis, fateor, adulēscentium (Oxford's order; still shows fateor thrown into the sentence). The comment's final "(Lewis & Short)" was left in place, because it covers the whole comment's account of usage, not only this quotation
- data/senses/opto.json: Eun. 1057: ā mē optātō, id optātum ferēs → ā mē optātō: id optātum auferēs
- data/senses/quoad.json: Ph. 147–148: senem quoad exspectātis vestrum? → senem quoad exspectātis vostrum?
- data/senses/simulo.json: And. 375: cūr simulat? → quor simulat?
- feel-cold.json: Ter. Ad. 36: *nē ille alserit* (Lewis & Short) → *nē aut ille alserit* (the edition's words; mark dropped, Latin wrapped in a `lang="la"` span like the other evidence lines; somewhere.json already quotes the line this way)
- senses/dedo.json (gloss): *Dāvō istuc dēdam negōtī* → *Dāvō ego istuc dēdam jam negōtī* (the Oxford text and L&S agree on this)
- senses/praecipito.json (gloss): *hāc tē praecipitātō*, “dash off this way!” → *istāc praecipitātō*, “dash down that way!” (Oxford Ad. 575 reads *istac praecipitato*, with no *te*; L&S and Parry have *hac te praecipitato*)
- data/concepts/tiny.json: And. 35: ā parvulō (Lewis & Short) → ā parvolō (the edition's spelling; the Lewis & Short mark dropped)
- data/senses/placeo.json: Hec. 241: placita est condiciō → placitast condiciō (the edition's run-together form; still shows the perfect placitus sum)
- data/concepts/poke.json: Hec. 467: the comment "Terence has the simple verb, latus fodere" → "Terence has the simple verb, nōlī fodere, don’t dig me in the side" (latus is not in the line; nōlī fodere is the edition's and L&S's words alike, so "by Lewis & Short" stays)

### Evidence that no longer supported its word

- im-done-for.json: *Nūllus sum!*. The record cited "Ter. Ph. 5.8.50 (Lewis & Short s.v. nūllus)", but L&S s.v. *nūllus* cites only Ph. 1, 4, 1 (*nullus es, Geta*, Ph. 179) and And. 3, 4, 20 (And. 599), and no L&S article cites Phorm. 5, 8, 50. In L&S's scene division (their 5.8 is Parry's 5.7: 5.8.93 = Ph. 986), 5.8.50 is Ph. 943, *sepultus sum*. *nullu' sum* stands one verse before, at Ph. 942. I replaced the place with "Ter. Ph. 942: *nūllus sum*", read today, and dropped the false L&S mark.
- nonsense.json: *Aufer nūgās!*. The comment said "Terence has *Aufer!* alone, “stop it!” (Ad. 5.8.14, Lewis & Short)". The Oxford text at Ad. 937 (Parry 938) reads *Insanis: aufer te*, “take yourself off”, which no longer illustrates *auferre* as “drop, leave off”. I removed the clause, so the comment now reads only “*Auferre* here is “drop, leave off”.” Not my file and not changed: senses/aufero.json gives an absolute *Aufer!* “Stop it!” in its gloss and construction, presumably on the strength of this same passage. Whoever owns that table should check it.
- data/concepts/so-what.json: Quid posteā? — the Oxford text at Eun. 793 has "quid tum postea?", not "quid postea?". Removed the place from Quid posteā? (it keeps Cic. Rosc. Am. 94 and Liv. 4.4) and added it to Quid tum posteā? in the same record as "Ter. Eun. 793: quid tum posteā?" (read in the edition, no mark).
- data/senses/aufero.json (main session): the absolute *Aufer!*, "Stop it!", rested on Ad. 937 alone (Lewis & Short: *Īnsānīs? Aufer!*), where the Oxford text reads *aufer tē*. It was taken out of the gloss and the construction; *aufer nūgās* and the rest stand.

### Left unsettled, or worth knowing

- data/concepts/favour-kindness.json: the evidence line "Ter. Ad. 254: beneficium accipere (Lewis & Short, as Ad. 2.3.1)" was already in Oxford numbering, and the words are at Ad. 254. The "as Ad. 2.3.1" records Lewis & Short's own citation, in the way other records do ("as Fin. 1.7"), so I left it. Delete it if no old-style place should stand anywhere
- data/concepts/obligation.json: "(Lewis & Short: officium suum facere, “to do one’s duty”)" is Lewis & Short's lemma phrase, attributed to them, and was left as it is. The Oxford text has "qui suom officium facit"

### Every place renumbered

#### Slice 00

- data/concepts/abortion.json: Ter. Hec. 3.3.38 → 398 (dicam abortum esse)
- data/concepts/away-off.json: Ter. Eun. 5.2.65 → 904 (quicquam dare ausim neque te servare: apage te)
- data/concepts/bless-you.json: Ter. Ad. 5.7.20 → 917–918 (Di tibi, Demea, / bene faciant; Parry 918b–919)
- data/concepts/change-clothes.json: Ter. Eun. 3.5.61 → 609 (muta vestem; ubi mutem / ubi mutes follow at 610, 612)
- data/concepts/drop-everything.json: Ter. And. 2.5.1 → 412 (erus me relictis rebus iussit)
- data/concepts/factory.json: Ter. Ad. 4.2.45 → 584 (est pistrilla, ei exaduorsum fabrica)
- data/concepts/fondle.json: Ter. Heaut. 3.3.6 → 567 (atque eius amicam subigitare)
- data/concepts/get-off-scot-free.json: Ter. Ad. 3.4.8 → 454 (haud sic auferent)
- data/concepts/hello.json: Ter. And. 4.5.7 → 802 (o Mysis, salve! salvos sis, Crito)
- data/concepts/however.json: Ter. And. 3.2.27 → 507 (sed nilo setius referetur; the edition writes the contracted *nilo*, the same word)
- data/concepts/india.json: Ter. Eun. 3.1.23 → 413 (elephantis quem Indicis praefecerat)
- data/concepts/last-final.json: Ter. And. 2.1.22 → 322 (hodie postremum me vides; quoted words match the edition, mark kept)
- data/concepts/madness.json: Ter. Ad. 4.7.40 → 758 (hoscin mores! hanc dementiam!; Parry 759)
- data/concepts/no-thank-you.json: Ter. Hec. 3.2.20 → 355 (quid es tam tristis? recte, mater)
- data/concepts/nowhere.json: Ter. Ad. 2.2.38 → 246 (nusquam abeo; a comment)
- data/concepts/opportunity.json: Ter. Eun. 3.5.58 → 604–606 (an ego occasionem … amitterem?)
- data/concepts/popular.json: Ter. Eun. 5.8.61 → 1091 (gratiam habeo maxumam; a comment)
- data/concepts/really.json: Ter. And. 5.3.4 → 875 (ain tandem, civis Glyceriumst?)
- data/concepts/screw-sexual.json: Ter. Heaut. 3.3.6 → 567 (amicam subigitare)
- data/concepts/somehow.json: Ter. Ph. 5.1.19 → 746 (id porro aliqua uxor mea rescisceret)
- data/concepts/suitcase.json: Ter. Eun. 4.6.16 → 754 (in risco)
- data/concepts/thats-enough.json: Ter. Heaut. 2.3.49 → 291 (reiectus neglegenter; pax; L&S's place starts at 290, capillus …, but *pax* stands in 291)
- data/concepts/too-excessively.json: Ter. Heaut. 5.5.1 → 1045 (nimis graviter cruciat; a comment)
- data/concepts/visible.json: Ter. Eun. 2.3.2 → 293 (illam e conspectu amisi meo; quoted words match, mark kept)
- data/senses/assequor.json: Ter. Ph. 5.8.89 → 982 (adsequere, retine)
- data/senses/comparo.json: Eun. 2.3.63 → 355 (quod donum huic dono contra conparet)
- data/senses/edictum.json: Heaut. 4.1.10 → 623 (me advorsum edictum tuom)
- data/senses/fallo.json: Ter. And. 3.2.24 → 505 (tibi verba censes. falso!)
- data/senses/gratus.json: Ter. Heaut. 2.3.21 → 262 (tum quom gratum mi esse potuit nolui)
- data/senses/miser.json: Eun. 5.2.7 → 846–847 (ita miserrimus / fui fugitando)
- data/senses/operio.json: Ad. 2.1.28 → 182 (usque ad necem operiere loris)
- data/senses/possum.json: Ter. Eun. 4.4.44 → 712–713 (possumne ego hodie ex te exsculpere / verum?)
- data/senses/quiesco.json: And. 4.2.8 → 691 (quam facile potuerat quiesci)
- data/senses/servitus.json: Ter. And. 1.1.9 → 36 (apud me iusta et clemens fuerit servitus)
- data/senses/tu.json: Eun. 4.3.22 → 664 (tam infandum facinus, mea tu, ne audivi quidem)

#### Slice 01

- data/concepts/affable.json: Ter. Ad. 5.6.8 → 896 (meditor esse adfabilis)
- data/concepts/badly.json: Ter. Hec. 3.2.2 → 337 (male metuo ne Philumenae)
- data/concepts/bold.json: Ter. Eun. 4.4.42 → 709 (o scelestum atque audacem hominem)
- data/concepts/chant-repeated.json: Ter. Ad. 4.7.32 → 750 (ut habeas quicum cantites)
- data/concepts/enable.json: Ter. Hec. 2.1.31 → 228 (non mea opera neque pol culpa evenit)
- data/concepts/favour-kindness.json: Ter. Eun. 4.4.56 → 723 (illi gratum feceris)
- data/concepts/favour-kindness.json: Ter. Hec. 3.3.30 → 390 (hanc gratiam te uti sibi des; words changed too, see below)
- data/concepts/friend.json: Ter. Hec. 4.2.16 → 592 (tuas amicas te et cognatas deserere)
- data/concepts/girl.json: Ter. Ph. 1.2.31 → 81 (quandam nactus est puellulam)
- data/concepts/help.json: Ter. Heaut. 5.2.39 → 992–993 (auxilio in paterna iniuria / solent esse)
- data/concepts/help.json: Ter. And. 1.1.115 → 142 (vitae qui auxilium tulit)
- data/concepts/i-dont-feel-well.json: Ter. Eun. 2.3.36 → 328–329 (fit mi obviam … immo enimvero infeliciter; words changed too)
- data/concepts/is-that-how-you-treat-me.json: Ter. Eun. 1.2.19 → 99 (sicin agi', Parmeno?)
- data/concepts/launch-bring-out.json: Ter. Eun. 1.2.54 → 134 (producit, vendit; words changed too)
- data/concepts/make-friends.json: Ter. And. 3.3.7 → 538–539 (nostram amicitiam … quae incepta a parvis)
- data/concepts/no-way.json: Ter. Heaut. 1.2.1 → 175 (haudquaquam etiam cessant)
- data/concepts/obligation.json: Ter. Ad. 1.1.44 → 69 (qui suom officium facit)
- data/concepts/pimp.json: Ter. Ad. 2.1.34 → 188 (leno sum, pernicies communis)
- data/concepts/possible.json: Ter. Eun. 5.1.20 → 836 (conprendi iube, quantum potest)
- data/concepts/recognize-acknowledge.json: Ter. Ad. 2.1.34 → 188 (leno sum … fateor; words changed too)
- data/concepts/shrew.json: Ter. Eun. 5.6.23 → 1024 (quasi sorex hodie perii)
- data/concepts/somewhere.json: Ter. Ph. 2.1.70 → 299–300 (sumeret / alicunde)
- data/concepts/suspect-verb.json: Ter. Ad. 4.3.15 → 606, twice (evidence and comment) (suspitiosi)
- data/concepts/thats-not-so.json: Ter. Ph. 2.1.35 → 265 (haud itast)
- data/concepts/trick-deception.json: Ter. Eun. 4.4.51 → 718 (tam scio esse hanc technam)
- data/concepts/walk.json: Ter. Heaut. 4.6.2 → 806 (vel me haec deambulatio)
- data/senses/caedo.json: Heaut. 2.3.1 → 242 (dum sermones caedimus)
- data/senses/conjuratio.json: Ter. Hec. 2.1.1 → 198 (quae haec est coniuratio)
- data/senses/everto.json: Heaut. 2.3.131 → 372 (eversas cervices tuas)
- data/senses/fidus.json: Donatus on Ter. Ph. 1.2.26 → Ph. 76 (seni fidelis dum sum, Donatus's lemma)
- data/senses/hinc.json: Ter. Ad. 3.3.7 → 361 (iam hinc scibo ubi siet)
- data/senses/monumentum.json: Ter. Eun. 4.6.16 → 753 (cistellam … cum monumentis)
- data/senses/opto.json: Ter. Eun. 5.8.27 → 1057 (a me optato: id optatum auferes; words changed too)
- data/senses/praebeo.json: Ter. Eun. 5.6.9 → 1010 (quos ludos praebueris intus)
- data/senses/quoad.json: Ter. Ph. 1.2.98 → 147–148 (senem / quoad exspectatis vostrum; words changed too)
- data/senses/simulo.json: Ter. And. 2.3.1 → 375 (quor simulat?; words changed too)
- data/senses/uro.json: Ter. Eun. 2.2.42 → 274 (uro hominem)

#### Slice 02

- anger.json: Ter. Heaut. 5.1.47 → 920–921 (prae iracundia, / Menedeme, non sum apud me; Oxford has *non sum*, L&S *vix sum*: bare place, mark kept)
- be-quiet.json: Ter. Ph. 5.8.93 → 986 (os opprime)
- bolt-the-door.json: Ter. Eun. 3.5.55 → 603 (pessulum ostio obdo)
- come-round.json: Ter. Ad. 5.3.8 → 794 (reprime iracundiam atque ad te redi; Parry 795)
- escape.json: Ter. Hec. 3.4.10 → 424 (denique hercle aufugerim)
- escape.json: Ter. Ph. 1.4.13 → 190 (hinc me conicerem protinam in pedes)
- feel-cold.json: Ter. Ad. 1.1.11 → 36 (ne aut ille alserit; Parry 36)
- frighten.json: Ter. Eun. 5.3.13 → 922 (hunc perterrebo sacrilegum)
- go-to-the-devil.json: Ter. Ph. 2.3.21 → 368 (in' malam crucem? The Oxford text has the curse as a question with *in'*, not L&S's *i in malam crucem*; still the curse, so kept with its mark)
- hey.json: Ter. And. 5.4.5 → 908 (men quaeris? eho tu, Glycerium hinc civem esse ais?)
- im-done-for.json: Ter. And. 3.4.26 → 605 (sed eccum ipsum video: occidi)
- im-done-for.json: Ter. Ph. 5.8.50 → 942 (Lemni habuit aliam, nullus sum); see "Evidence" below
- judge-assess.json: Ter. Heaut. 5.2.23 → 986 (ego dicam quod mi in mentemst: tu diiudica). The record had 5.2.23, a slip for L&S's "Heaut. 5, 2, 33" (s.v. dījūdicō); Heaut. 976 (= 5.2.23) has *nil succenseo*, no *diiudico*
- let-me-go.json: Ter. Ad. 5.2.5 → 780 (quo abis? mitte me; Parry 781)
- mean-intend.json: Ter. Eun. 5.2.2 → 840 (quasi dedita opera domi erant)
- nonsense.json: Ter. Heaut. 2.3.95 → 336 (fabulae!)
- nonsense.json: Ter. And. 1.3.19 → 224 (patrem recepisse orbam parvam. fabulae!)
- oh-dear.json: Ter. Eun. 4.4.47 → 716 (oiei); Ph. 4.3.58 → 663 (oiei). "in its numbering" dropped from that evidence line, since the numbers are now the Oxford text's
- pity.json: Ter. Hec. 1.2.54 → 128–129 (ipsam Bacchidem, / si adesset, credo ibi eius commiseresceret)
- promise-the-moon.json: Ter. Ph. 1.2.18 → 68 (modo non montis auri pollicens)
- responsible-to-blame.json: Ter. And. 2.3.5 → 379 (ibi culpam in te transferet)
- responsible-to-blame.json: Ter. Eun. 2.3.97 → 388–389 (ne post conferas / culpam in me)
- silly.json: Ter. Ad. 5.8.11 → 934 (Ineptis; Parry 935)
- silly.json: Ter. Ad. 4.7.31 → 749 (ut tuam ego uideo ineptiam; Parry 750)
- spendthrift.json: Ter. Heaut. 5.4.11 → 1034 (ganeo's damnosus)
- swear-oath.json: Ter. Eun. 2.3.39 → 331 (illum liquet mihi deierare)
- three-days.json: Ter. And. 2.6.9 → 440 (biduist aut tridui)
- tutor.json: Ter. Ph. 2.1.57 → 287 (bone custos, salve)
- wasting-your-time.json: Ter. Ph. 1.4.8 → 186 (laterem lavem)
- senses/careo.json: Ter. Heaut. 2.4.20 → 400 (praeter quam tui carendum quod erat; agrees with long-for.json, which already has Heaut. 400)
- senses/dedo.json: Ter. And. 5.4.50 → 953 (Davo ego istuc dedam iam negoti)
- senses/excedo.json: Ter. And. 4.4.21 → 760 (cave quoquam ex istoc excessis loco)
- senses/flamma.json: Ter. Eun. 3.2.38 → 491 (e flamma petere te cibum)
- senses/inopia.json: Heaut. 2.3.126 → 367 (ut illius animum cupidum inopia incenderet)
- senses/moror.json: Eun. 1.2.104 → 184 ("aut" nil moror)
- senses/ovis.json: Ter. Eun. 5.1.16 → 832 (ovem lupo commisisti)
- senses/praecipito.json: Ad. 4.2.36 → 575 (istac praecipitato; Parry 575); see "Words changed"
- senses/scio.json: Ter. Eun. 1.1.27 → 72 (prudens sciens)
- senses/spargo.json: Heaut. 5.5.18 → 1062 (caesiam, sparso ore, adunco naso)
- senses/uterque.json: Ter. Ph. 5.3.17 → 800 (quia uterque utrique est cordi)

#### Slice 03

- data/concepts/anxiety.json: Ter. Ph. 4.1.22 → 588 (istaec mihi res sollicitudinist)
- data/concepts/better.json: Ter. Ad. 4.1.12 → 528 (Tanto nequior; Parry 528, under 609)
- data/concepts/borrow.json: Ter. Ph. 1.1.13 → 47 (ferietur alio munere)
- data/concepts/confectioner.json: Ter. Eun. 2.2.25 → 256 (concurrunt laeti mi obviam cuppedenarii omnes; see below on the spelling)
- data/concepts/evil.json: Ter. Eun. 4.4.41 → 709 (o scelestum atque audacem hominem!; the words are the dictionary's and the edition's alike, so the mark stays)
- data/concepts/fiction.json: Ter. And. 1.3.20 → 225 (atque ipsis commentum placet)
- data/concepts/from-the-heart.json: Ter. And. 4.4.55 → 794–795 (paullum interesse censes ex animo omnia, / ut fert natura, facias an de industria?, which is L&S's quotation)
- data/concepts/from-the-heart.json: Ter. Ad. 1.1.47 → 72 (ille quem beneficio adiungas ex animo facit; Parry 72)
- data/concepts/great-excellent.json: Ter. Ph. 3.1.14 → 478 (eu Phormio!)
- data/concepts/hoe.json: Ter. Heaut. 1.1.36 → 88 (at istos rastros interea tamen)
- data/concepts/in-a-fix.json: Ter. Heaut. 4.2.2 → 669 (ita hac re in angustum oppido nunc meae coguntur copiae)
- data/concepts/just-now.json: Ter. Eun. 2.3.52 → 342–343 (quom huc respicio ad virginem, / illa sese interea commodum huc advorterat, which is L&S's quotation)
- data/concepts/lick.json: Ter. Eun. 5.4.14 → 936 (quae cum amatore quom cenant ligurriunt)
- data/concepts/mistress-of-the-house.json: Ter. Heaut. 2.3.57 → 298 (signumst dominam esse extra noxiam)
- data/concepts/not-for-nothing.json: Ter. Heaut. 4.1.7 → 620 (non temerest)
- data/concepts/not-for-nothing.json: Ter. Eun. 2.2.59 → 291 (non temere est; et properans venit; one past the count from the scene's start, but the words are at 291)
- data/concepts/oho.json: Ter. And. 5.4.5 → 908 (men quaeris? eho tu, Glycerium hinc civem esse ais?)
- data/concepts/plot-conspiracy.json: the comment already gave Hec. 198 (quae haec est coniuratio!). I dropped the trailing "at Hec. 2.1.1", so it now reads "(Ter. Hec. 198, Lewis &amp; Short)"
- data/concepts/prostitute.json: Ter. Eun. 3.1.34 → 424 (forte habui scortum)
- data/concepts/safe.json: Ter. Heaut. 4.3.30 → 708 (nam qui ille poterit esse in tuto)
- data/concepts/situation.json: Ter. Ad. 3.1.8 → 295 (E re nata melius fieri haud potuit; Parry 295)
- data/concepts/spoil-child.json: Heaut. 5.2.34 → 988 (te indulgebant, tibi dabant)
- data/concepts/take-care.json: Ter. Ad. 5.1.1 → 763 (Syrisce, te curasti molliter; Parry 764, minus one)
- data/concepts/time-heals-all-wounds.json: Ter. Heaut. 3.1.13 → 422 (diem adimere aegritudinem hominibus; the record's phrase example already cites Heaut. 420–422)
- data/concepts/unhappy.json: Ter. Ad. 4.5.5 → 544 (Quid hoc malum infelicitatis!; Parry 544). This was a surprise: the only infelicitas in the Adelphoe is in 4.2, not 4.5, so L&S's "4, 5, 5" is a misprint for 4, 2, 5
- data/concepts/well-interjection.json: Ter. Eun. 3.2.6 → 459 (em alterum)
- data/senses/clam.json: Ter. Eun. 2.3.28 → 319 (vel vi vel clam vel precario)
- data/senses/clam.json: Hec. 4.4.35 → 657 (non clam me haberet quae celasse intellego)
- data/senses/dispergo.json: Ter. Ad. 5.2.7 → 782 (an tibi iam mavis cerebrum dispergam hic?; Parry 783, minus one. The Latin Library reads dispergam, as the note quotes it; Parry has dispergi)
- data/senses/dispergo.json: "3.2.19" (Ad., in the same note) → 317 (ut cerebro dispergat viam; Parry 317). This one was not in the slice list, but it stood in the same note beside the Ad. place, so I renumbered it too
- data/senses/excludo.json: Ter. Eun. 1.2.79 → 159 (ego excludor, ille recipitur)
- data/senses/excludo.json: Ter. Ph. 5.7.96 → 989 (vel oculum exclude)
- data/senses/excludo.json: Eun. 1.2.18 → 98 (misera prae amore exclusti hunc foras)
- data/senses/forum.json: Ter. Ph. 1.2.29 → 79 (scisti uti foro)
- data/senses/intendo.json: Ter. Eun. 3.3.19 → 525 (soror, hanc se intendit esse)
- data/senses/nescio.json: Ter. Heaut. 4.4.26 → 748 (tu nescis id quod scis, Dromo)
- data/senses/nescio.json: Eun. 4.4.55 → 722 (quod scis nescis)
- data/senses/peregrinus.json: Ter. And. 1.1.119 → 146 (pro uxore habere hanc peregrinam)
- data/senses/praetereo.json: Ter. Hec. 3.4.4 → 418–419 (nescis quid mali / praeterieris, which is L&S's quotation)
- data/senses/scribo.json: And. 1.5.48 → 283 (scripta illa dicta sunt in animo)
- data/senses/sucus.json: Ter. Eun. 2.3.27 → 318 (corpus solidum et suci plenum)
- data/senses/vereor.json: Ter. And. 2.1.23 → 323 (vereor dicere)

#### Slice 04

- data/concepts/as-soon-as.json: Ter. Hec. 3.3.13 → 373 (postquam intro adveni, extemplo ejus morbum cognovi)
- data/concepts/big-mouth.json: Ter. Eun. 4.7.36 → 806 (meam sororem. — os durum)
- data/concepts/care-about.json: Ter. Heaut. 4.5.45 → 793 (illuc confugies: "quid mea? …"; the edition has illuc where L&S has eo nunc, but quid mea stands)
- data/concepts/day.json: Ter. Hec. 1.2.82 → 157 (ibatne ad Bacchidem? — cotidie)
- data/concepts/expensive.json: Ter. Ph. 3.3.25 → 558 (triginta? hui percarast)
- data/concepts/fisherman.json: Ter. Eun. 2.2.26 → 257 (cetarii lanii coqui fartores piscatores)
- data/concepts/gently.json: Ter. Ph. 5.6.27 → 867 (suspenso gradu placide ire perrexi; the words "īre" kept with the mark)
- data/concepts/greedy.json: Ter. Heaut. 5.4.10 → 1033 (gerro iners fraus helluo)
- data/concepts/house.json: Ter. Heaut. 5.1.29 → 902 (est mihi ultimis conclave in aedibus quoddam retro)
- data/concepts/in-a-moment.json: Ter. Eun. 4.6.26 → 765 (omitte: iam adero)
- data/concepts/lady.json: Ter. Heaut. 2.3.57 → 298 (signumst dominam esse extra noxiam)
- data/concepts/long-for.json: Ter. Eun. 1.2.113 → 193 (dies noctesque me ames, me desideres)
- data/concepts/mop.json: Ter. Eun. 4.7.7 → 777 (peniculon pugnare … cogitas?)
- data/concepts/now.json: Ter. Eun. 5.2.59 → 898 (recipere posthac?)
- data/concepts/on-the-double.json: Ter. Heaut. 4.4.11 → 733 (curriculo percurre)
- data/concepts/poke.json: Ter. Hec. 3.5.17 → 467 (noli fodere. iussi; see Words changed)
- data/concepts/reaction.json: Ter. And. 2.3.23 → 397 (sed si te aequo animo ferre accipiet)
- data/concepts/sandal.json: Ter. Eun. 5.7.4 → 1028 (utinam tibi conmitigari videam sandalio caput)
- data/concepts/so-what.json: Ter. Eun. 4.7.23 → 793 (quid tum postea?; see Evidence)
- data/concepts/stick-to-ones-guns.json: Ter. Eun. 2.1.18 → 224 (stat sententia)
- data/concepts/talk.json: Ter. Hec. 1.2.107 → 182 (siquando ad eam accesserat / confabulatum, 181–182; the word is at 182)
- data/concepts/tiny.json: Ter. And. 1.1.8 → 35 (a parvolo ut semper tibi; see Words changed)
- data/concepts/villa.json: Ter. Heaut. 4.4.9 → 731 (quam villam demonstravit)
- data/concepts/youre-right.json: Ter. And. 1.1.114 → 141 (honesta oratiost. — recte putas)
- data/concepts/youre-right.json: Ter. Eun. 2.2.57, 3.1.37 → 288, 427 (facete dictum; facete lepide laute nil supra). 3.1.37 was not in the slice but stood in the same citation.
- data/senses/colloco.json: Ter. Eun. 3.5.45 → 593 (deinde eam in lecto illae conlocarunt; the edition has in lecto where L&S has in lectum, the sense "put to bed" stands)
- data/senses/dubius.json: Ph. 2.2.28 → 342 (cena dubia apponitur)
- data/senses/exigo.json: Ter. Hec. 2.1.45 → 242 (vostro inpulsu easdem exigunt; uxorem in 241)
- data/senses/fraus.json: Ter. Heaut. 5.4.10 → 1033 (gerro iners fraus helluo)
- data/senses/intueor.json: Ter. Heaut. 2.4.23 → 403 (qui intuitur nos? — the third-conjugation form, as the note says)
- data/senses/occido-caedo.json: Ter. Ad. 4.2.20 → 558–559 (Ctesipho me pugnis miserum … / usque occidit; Parry 558–559, below 609 so unchanged)
- data/senses/occido-caedo.json: Ter. Ph. 4.3.67 → 672 (occidisti me tuis fallaciis; words already the edition's)
- data/senses/placeo.json: Ter. Hec. 2.1.44 → 241 (quae vobis placitast condicio datur; see Words changed)
- data/senses/prodo.json: Ter. Heaut. 3.1.70 → 479–480 (prius proditurum te tuam vitam et prius / pecuniam omnem)
- data/senses/sentio.json: Ter. And. 5.3.11 → 882 (modone id demum sensti)
- data/senses/tego.json: Heaut. 4.2.5 → 672 (triumpho si licet me latere tecto abscedere)
- data/senses/vincio.json: Eun. 2.3.23 → 314 (demissis umeris esse, vincto pectore)

## The passages left unchecked on 2 December, and three loose ends

Texts read: the local Perseus copy (/tmp/E-dl/cl/data), the local Latin Library mirror (/home/claude/lat_text_latin_library), Perseus's Tibullus through raw.githubusercontent.com, and Spencer's Loeb Celsus (1935) at LacusCurtius (penelope.uchicago.edu). Three WebFetch permission requests went unanswered and were not retried: thelatinlibrary.com/celsus/celsus2.shtml, dcc.dickinson.edu (Allen and Greenough), and en.wikisource.org (Allen and Greenough).

### Checked and corrected
- the-rest: "Liv. 2.25.2: *reliquum diēī* (Lewis & Short)" was wrong. In both Perseus Livies, 2.25.2 reads *reliquum noctis utrimque quieti datum*. The phrase is at 3.62.5 in Conway–Walters and in Weissenborn–Müller: *reliquum diei apparandis armis consumptum est*. The evidence is now "Liv. 3.62.5: *reliquum diēī apparandīs armīs cōnsūmptum est*", without the mark. (The phrase is also at 7.39.9, 24.14.10 (*diei reliquum*), and 25.38.23.) In the same term, "Liv. 39.13 … (Lewis & Short)" became "Liv. 39.13.6", without the mark (Weissenborn–Müller, same words).
- senses/amicus: "Liv. 37.54 (Lewis & Short)" became "Liv. 37.54.8", without the mark. Weissenborn (books 31–45) and Weissenborn–Müller both read *socio atque amico regi* at 37.54.8.
- policy: Cic. Fam. 1.8.3 became 1.8.4, in the evidence and the example. In Purser's Perseus text, section 4 begins *haec ego ad te ob eam causam maxime scribo, ut iam de tua quoque ratione meditere*.
- senses/cruor: "Tib. 2.3.60 (Lewis & Short)" became "Tib. 2.3.38", without the mark. Perseus's Postgate (OCT, 1915) has *hinc cruor, hinc caedes mors propiorque uenit* as l. 38, after 37 *praeda feras acies cinxit discordibus armis*. This was read through WebFetch: the line numbers and the lines on either side were reported, not seen as raw XML.
- senses/purgo: "Cels. 2.12 (Lewis & Short)" became "Cels. 2.12.2". The Latin is now the edition's: *sī is, quī saepe vel sponte vel cāsū pūrgātus est, subitō habet alvum suppressam* (Lewis & Short leaves out *vel sponte vel casu*). The English and the mark were changed to match. Source: Spencer's Loeb (1935) at LacusCurtius, section [2], read through WebFetch.
- hard-boiled-egg: Plin. NH 29.45 was read in Mayhoff (Perseus). It has *item ambustis durata in aqua, mox in pruna putaminibus exustis, tum lutea ex rosaceo inlinuntur*, which is about eggs. The evidence now quotes *item ambustīs dūrāta in aquā* without the L&S mark. The whole clause went in as an example, and "Pliny, *Natural History* 29.45." was added to the sources. The leader is unchanged (Traupman's *ōvum dūrum*). Whether one medical passage of Pliny counts as "ordinary use", which would let *ōvum dūrātum* lead, is still Jack's question.
- punctuation (cōnsuēscō): Sen. Ep. 40.11 now reads *adsuēvimus*, in all three places. That is what Gummere's text (Perseus) prints; the Latin Library has *assuevimus*. Reynolds's OCT itself is still unread.
- to-the-left: the evidence "Ter. Ad. 581–583" became 581–582. In Perseus's Terence the quoted words are 581c–582, and *ītō ad dextram* begins 583. The example (581–583) and the other records citing 581–584 are right. The Oxford line numbers could not be seen (the Latin Library has none), but the verse numbering is the standard one.

### Checked and right as it stood
- lack (careō): Liv. 3.29.2 is right. Both Perseus Livies have *carebis inquit praedae parte, miles* in §2.

### Still unchecked
- first-come-first-served (the Decretals of Gregory IX against Liber Sextus 5.12, reg. 54): left unchecked, as allowed.
- dish-of-the-day (*procul*, Hor. S. 2.6.105): no commentary read. Left unchecked, as allowed.
- punctuation: Reynolds's OCT of Sen. Ep. 40.11 itself (the record now follows Gummere).

### B, C, D
- B (genitive-plural-um): not done, and the ruling is unchanged. Allen and Greenough could not be read: dcc.dickinson.edu and Wikisource were blocked (permission requests unanswered), and there is no local copy.
- C (choice-act): the term is now *dīlēctus (dēlēctus), dīlēctūs m.*, the levy's form. Lewis & Short enters "dēlectus or dīlectus" and quotes *delectus*. The editions read today all print *dilectus*: Miller at Off. 1.49, Wilkins at Brut. 253 and De or. 3.150, and Schiche at Fin. 5.90. The record's quotations already had *dīlēctus*. The comment was rewritten, and a form note citing the ruling was added. The ruling `dilectus` gained a sentence on the sense of choice in `decision`, the editions in `html`, a `history` line, and a new title: "dīlēctus, with dēlēctus in brackets, for the levy and for choice".
- D (album): *album, albī n.* (modern, Levi–Bini p. 3) now leads alone. Levi and Bini give *album* for the Italian *album*, beside *tabulae* and *cōdicillī*, and the Italian word covers the photograph album. Its gloss and comment now give the classical sense from Lewis & Short. *liber imāginum* was an ordinary combination of attested words, not a household word, so it moved to `phrases` as a composed example.

Checks: build.py --out /tmp/site-F1 passed; consonantal_j --check passed; check_quantities: 0 unexplained.

In passing (not touched): basket cites "Tib. 2.3.15 (L&S)" and sheer-fabric "Tib. 2.3.53". Postgate's numbering of 2.3 differs from Lewis & Short's (60 against 38), so both may be wrong.

## The case of a preposition, in brackets

### Changed

- about-concerning: dē + abl. → dē (+ abl.)
- about-roughly: ad + acc. → ad (+ acc.)
- according-to-rule: secundum + acc. → secundum (+ acc.)
- adjacent: adjungor, adjungī, adjūnctus sum + dat. → adjungor, adjungī, adjūnctus sum (+ dat.)
- after-a-time: post + acc. → post (+ acc.)
- against: contrā + acc. → contrā (+ acc.)
- against: in + acc. → in (+ acc.)
- as-for: dē + abl. → dē (+ abl.)
- as-in-the-role-of: prō + abl. → prō (+ abl.)
- be-located: appositus, apposita, appositum + dat. → appositus, apposita, appositum (+ dat.)
- before-a-time: ante + acc. → ante (+ acc.)
- block-sports: obstō, obstāre, obstitī + dat. → obstō, obstāre, obstitī (+ dat.)
- block-sports: obsistō, obsistere, obstitī + dat. → obsistō, obsistere, obstitī, obstitum (+ dat.) (supine added, as *oppose* gives the word)
- border: attingō, attingere, attigī, attāctum + acc. → attingō, attingere, attigī, attāctum (+ acc.)
- by-a-time: ad + acc. → ad (+ acc.)
- by-a-time: sub + acc. → sub (+ acc.)
- by-the-doer: ā, ab + abl. → ā, ab (+ abl.)
- by-the-means: per + acc. → per (+ acc.)
- due-to: operā + gen. → operā (+ gen.)
- due-to: beneficiō + gen. → beneficiō (+ gen.)
- during: per + acc. → per (+ acc.)
- during: inter + acc. → inter (+ acc.)
- during: in + abl. → in (+ abl.)
- end-in-letter: exeō in + acc. → exeō in (+ acc.)
- equivalent: instar + gen. → instar (+ gen.)
- except: praeter + acc. → praeter (+ acc.)
- for-a-time: per + acc. → per (+ acc.)
- for-a-time: in + acc. → in (+ acc.)
- for-on-behalf-of: prō + abl. → prō (+ abl.)
- for-on-behalf-of: nōmine + gen. → nōmine (+ gen.)
- for-the-sake-of: causā + gen. → causā (+ gen.)
- for-the-sake-of: grātiā + gen. → grātiā (+ gen.)
- for-the-sake-of: ad + acc. → ad (+ acc.)
- in-exchange-for: prō + abl. → prō (+ abl.)
- like-prep: īnstar + gen. → īnstar (+ gen.)
- like-prep: mōre + gen. → mōre (+ gen.)
- make-fun-of: rīdeō, rīdēre, rīsī, rīsum + acc. → rīdeō, rīdēre, rīsī, rīsum (+ acc.)
- more: plūs, plūris n. + gen. → plūs, plūris n. (+ gen.)
- next-to: propter + acc. → propter (+ acc.)
- no-not-any: nihil + gen. → nihil (+ gen.)
- obligation: est + genitive → est (+ gen.)
- of: dē + abl. → dē (+ abl.)
- opposite: exadversum + acc. → exadversum (+ acc.)
- per: in + acc. → in (+ acc.)
- per: in + abl. → in (+ abl.)
- play-instrument: canō, canere, cecinī + abl. → canō, canere, cecinī (+ abl.)
- play-instrument: cantāre + abl. → cantō, cantāre, cantāvī, cantātum (+ abl.) (the infinitive alone made a page *cantāre* apart from *cantō*; now the dictionary form the three other records give)
- sensitive: impatiēns + gen. → impatiēns, impatientis (+ gen.) (genitive added, as *impatient* gives the word; without it the two were set apart as homographs)
- since-a-time: ā, ab + abl. → ā, ab (+ abl.)
- since-a-time: jam inde ā, ab + abl. → jam inde ā, ab (+ abl.)
- the-rest: reliquum, reliquī n. + gen. → reliquum, reliquī n. (+ gen.)
- the-top-of: magna (maxima) pars + gen. → magna (maxima) pars (+ gen.)
- the-top-of: medium, mediī n. + gen. → medium, mediī n. (+ gen.)
- thousand: mīlia, mīlium n. pl. + gen. → mīlia, mīlium n. pl. (+ gen.)
- until-a-time: ūsque ad + acc. → ūsque ad (+ acc.)
- until-a-time: ad + acc. → ad (+ acc.)
- with-company: ūnā cum + abl. → ūnā cum (+ abl.)
- within-a-time: intrā + acc. → intrā (+ acc.)
- without: sine + abl. → sine (+ abl.)
- without: absque + abl. → absque (+ abl.)
- data/praelectio/dies-in-tuscis.json (words, line 74): circā (+ accusative) → circā (+ acc.). Builder and `scripts/praelectio_check.py` pass (9 passages, 0 problems).

### Left as it was

- against, opposite: *adversus (adversum) + acc.* (both). `TERM_HEAD` cuts "X (Y) + acc." correctly at the first bracket (head *adversus*, already on the page of *adversus*), but "adversus (adversum) (+ acc.)" would give the head *adversus (adversum)*. One shape to choose for Jack or the builder: "adversus, adversum (+ acc.)" (like *ex, ē (+ abl.)*), or teach `TERM_HEAD` to cut before a second bracket.
- one-of: *ūnus ex (ē, dē) + abl.* Today's head is *ūnus ex*; bracketed, "ūnus ex (ē, dē) (+ abl.)" would be cut at the comma inside the bracket, giving the head *ūnus ex (ē*. Same remedy as above.
- with-company: *cum + abl.* (the preposition). Tried on a test build (/tmp/site-F3-cum, then put back): "cum (+ abl.)" joins the page of the conjunction *cum (+ subjunctive)*, adding "with, together with" to its senses, since the two heads have no second form to tell them apart. A homograph: it needs a `homographs` entry in `data/families.json` or a builder rule before it can be bracketed. (*ūnā cum (+ abl.)* in the same record was changed.)
- data/praelectio/dies-in-tuscis.json, line 217: the dictionary form of *plūra* is still "plūs, plūris n. + gen." (the brief allowed me only the *circā* line). It should be "plūs, plūris n. (+ gen.)" like the record *more*.
- Sense tables: none touched; the builder refused no `forms` line.
- Noticed, not mine to decide (a quantity): *equivalent* writes *instar (+ gen.)* and *like-prep* *īnstar (+ gen.)*, so they now have two pages (l/instar.html, l/instar-2.html). Lewis & Short has *instar* unmarked; the vowel before *ns* is long by the house rule for hidden quantities (*īnstar*). One spelling for both records is needed (a ruling or a note for whichever is chosen).

### Reviewed records touched

- none: all 43 records changed are drafts. Review fields were not touched.

### Checks

- `python3 scripts/build.py --out /tmp/site-F3`: passes (clean build).
- Pages: every changed term is now on its word's page (by `grep -l c/<id>.html` in /tmp/site-F3/l/): e.g. about-concerning on de.html, opposite on exadversum.html, sensitive on impatiens.html, play-instrument on canto.html, due-to on opera-2.html and beneficio.html, for-the-sake-of on gratia-2.html and causa-2.html, without on sine.html and absque.html, obligation on est.html (with *est, sunt*, the same verb; the page now shows "est (+ gen.)" as its first form). New pages: absque, beneficio, exadversum, gratia-2, instar, instar-2, more (*mōre*), opera-2, sine-2 (*sine* is now the preposition's page; the saying *Sine!* takes -2).
- Links in the texts: linked 151,035 → 150,799, ambiguous 16,140 → 16,357. This is mostly *sine*: before, it had no page as a preposition, so its forms went to *sinō*. Other agents' edits were in the tree at the same time.
- `consonantal_j.py --check`: all j. `check_quantities.py`: 152 disagreements, 0 unexplained.
- `family_sample.py --list > /tmp/fam-F3.txt`; `--word` for obsistō, impatiēns, cantō, appositus, sine, absque, exadversum, instar, īnstar, mōre, operā, beneficiō, grātiā, est: none got worse. The new heads have no family, obsistō is in the *sistō* family, and impatiēns is with *patior*.

## The old address of a replaced record

Pull request #173 (separate from this one): a record that takes over another's ID through `replaces` now leaves a page at the old address, `c/<old id>.html`, that leads to the new one. Old cards' anchors, which never had a page, get none.

## Decisions taken in the main session

- *redeō, prōdeō, dēpereō* keep one perfect each.
- `choice-act` takes the levy's form, *dīlēctus (dēlēctus)*, and the ruling `dilectus` now covers both senses.
- Terms and proverbs keep their ordinary spelling beside evidence in the edition's: *Quia libet.* (And. 862 *lubet*), *Senectūs ipsa est morbus.* (Ph. 575 *ipsast*), *Fortēs fortūna adjuvat.* (Ph. 203 *fortīs*), *Ad restim rēs rediit.* (Ph. 686 *redit*).

## Still open

- **For Jack: `whats-for-dinner`.** The Oxford text at Heaut. 211–212 reads *quid in cēnā siet*, not *quid cēnae siet*, and no ancient *quid cēnae* was found, so *Quid cēnae est?* is now marked `ours` and still leads, because it is the household's phrase. By the ruling that the classical word leads, *Quid in cēnā est?* would take its place.
- **For Jack: `hard-boiled-egg`.** Whether Pliny's *dūrāta in aquā* (NH 29.45) is enough for *ōvum dūrātum* to lead.
- The source of the ruling on the genitive plural in *-um* (Allen and Greenough) is still unread.
- Unchecked: `first-come-first-served` (the Decretals), `dish-of-the-day` (*procul*, Hor. S. 2.6.105), and Reynolds's Oxford text at Sen. Ep. 40.11. In passing: `basket` (Tib. 2.3.15) and `sheer-fabric` (Tib. 2.3.53) cite Tibullus in Lewis & Short's numbering, which differs from Postgate's.
- In the latinitas repository, not touched from here: `loci-terentius.md` still has Heaut. 211–12 (*quid cēnae siet*), Ad. 36–38, and And. 669–70 in Parry's wording, beside the two fixes noted on 2 December (`loci-catullus.md`, `loci-quintilianus.md`).
