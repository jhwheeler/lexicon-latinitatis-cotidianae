# Everyday words that were badly answered, 25 December 2026

A list of 2,270 words and phrases that parents say to small children in most weeks, from waking to bedtime, was asked of the site's own search, and each first answer was read. The list was composed for the purpose, by situation; it was not taken from a frequency list. Every word, the sense asked for where it has several, the first answer before and after, and the verdict on each are in `everyday-words-2026-12-25.tsv`.

## How the search was asked

`node scripts/first_answer.mjs words.txt`, after a build, runs `src/search.js` itself over the built `assets/search-data.js` and prints the entry that comes first. Nothing is guessed from file names. A verdict was given by reading the list, not by a rule, so it can be disputed word by word.

## Counts

| | before | after |
| --- | ---: | ---: |
| fine | 1896 | 2039 |
| name wanting | 38 | 0 |
| hidden | 63 | 11 |
| wrong sense first | 99 | 45 |
| ours | 64 | 68 |
| doubtful | 2 | 0 |
| missing | 108 | 107 |
| all | 2270 | 2270 |

The "after" column was read again by an auditor the same day, who found 38 words marked fine whose first answer is not the sense asked for: by the audit's count 2,033 were fine, not 2,071, and 51 had the wrong sense first, not 13. Six of the 38 have been put right since (*bottom* of the body, *careful it's hot*, *fix*, *I'm lost*, *stop fighting*, *store*), and the counts above are those after the repair. The "before" column was not read again, and may be too kind in the same way.

Of the 32 that remain:

- **23 cannot be avoided**, since a word with several everyday senses can put only one of them first, and the others stand next below: calf (leg), wave (hand), cold (illness), cut (wound), watch (timepiece), plug (bath), roll (bread), draw (tie), bark (tree), trunk (car), trunk (elephant), bill (banknote), change (money), fall (season), kid (goat), chicken (bird), swallow (bird), fly (insect), letter (alphabet), light (weight), hide (something), tear (rip), empty (verb).
- **9 lead to another thing altogether** and want an entry or a name: jump on the bed, put it in the cart, graze (a skinned knee), counter (in the kitchen), wind up (a toy), catch up, take after (a parent), leave it, get up there.

"Name wanting" is an entry that was there and answered well, but not under the name typed (*fire truck*, *stomachache*). "Ours" is a first answer of our own formation.

## What was done

- **The everyday sense first.** Of several entries with one headword the search puts first the one without a sense in brackets, and then goes by the order of the categories and the alphabet. So the everyday sense lost its brackets and its first word's gloss says the sense (*slide*, *kite*, *spring*, *bank*, *orange*, *duck*, *more*, *no*). Where the word belongs first to an entry that has it only as another name, the less common entry was renamed (*pitcher* is now "baseball pitcher", *bug* "software bug", *pool* "billiards") and keeps the short name with its sense in brackets.
- **Records of their own** for words that stood under an entry that says something else: `git log` has the list; most took over a term that stood lower in the old entry, with its evidence.
- **Our own formation.** A word of an author now leads where ours did: bedtime and it's time to sleep (Seneca's *somnī tempus est*), sweet dreams (Corderius), sleep well (Erasmus), I'm here (*Adsum*, *Ecce mē*, which stood below ours). The others were read with their comments, each of which says what was searched; nothing better was found in Traupman, Morgan–Owens, Levi–Bini, or Lewis & Short, and they were left. *Backpack* and *rolling pin* are marked as our choice and keep their words.
- **Doubtful answers.** *Quack* led with *clāmō*, which no author has of a duck; *tetrinniō* leads now. *Batter* was a name of the pancake and is not.

## What only the search could mend

- An English headword that is also a Latin word when typed without macrons ties with it or loses: *jam* (already), *cave* (*cavē*), *plane* (*plānē*), *later* (a brick), *plus*, *minus*, *lego*.
- An exact other name loses to a headword that is reached by leaving out "my" or "it's": "it's my turn" finds the verb *turn*, though "my turn" has the phrase among its names.

## Left

- The words that are missing altogether were handed to the pass on new words the same day, in a list outside the repository.
- Still under another entry, and tolerable there: drool, hold hands, costume, messy, hike, red light, green light, flat tire, blow out the candles, roll up your sleeves.
- *Knight* has only the chess piece, and *date* finds the fruit before the day.
