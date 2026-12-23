# Hanashimashō 1.6.0 (folder and file names keep "1.3"; the live app was 1.5.0 when this build started) — fixed facts and specs (decided by the design lead; do not change, report if a source disagrees)

Her choices (9 Dec 2026): Living in Japan, N1 example sentences, a grammar pattern finder, dictionary entries for name words.
(New practice patients come in a later build; not in this one.)

Repo /home/claude/japanese is READ ONLY for writers and reviewers: read it and run its checkers on files outside it, never
write in it. Drafts live in /home/claude/work/new-1.3/. Touch only the file(s) named in your task. No git commands. Do not
start servers. Write every sentence by hand (no generating scripts or templates).

General rules (every file): first line `/* DRAFT: all Japanese here is a draft until a native Japanese-speaking clinician reviews it. */`
(art files: no Japanese at all, so no DRAFT line needed); Japanese notation of /home/claude/japanese/tools/AUTHORING.md on
EVERY Japanese string (reading in 《》 after every kanji run, one space between words, particles separate, は / へ / を always
alone, space after 、 and 。 inside a string, no romaji); English strings contain no kanji without a reading; fictional
people only; no method detail, no medicine or product names, no brand or shop-chain names, no doses, no vital-sign or lab
numbers; crisis = "the local crisis line" / 地域《ちいき》 の 相談窓口《そうだんまどぐち》 and ｜119番《ひゃくじゅうきゅうばん》 only;
law = "follow local law and your hospital's policy" (no claim about Japanese law, insurance, visas, residence status,
deadlines, fees or named public services: rules differ by town, so say "ask at the counter" or "check your town's guide");
no statistics or study claims; no sentence that depends on today's date; keep everyday examples away from wounds and from
anything that reads as encouragement to harm. No risk (suicide or self-harm) content anywhere in this build.
Spacing conventions: する-nouns joined (勉強《べんきょう》します), て-form + auxiliary separate (食《た》べて います), な separate
after な-adjectives, auxiliary endings joined to their verb.
Names with fixed facts elsewhere (do not use for new people): 佐藤, 田中, 高橋, 山田, 山本, 中村, 伊藤, 小林, 井上, 岡田, 松本,
木村, 長谷川, 石井, 森, 藤田, 小川, 林, 西村, 大野, 近藤, 鈴木, 岡本, 福田, 三浦, 太田, 坂本, 青木. The learner is サントス
(a doctor from the Philippines who lives in Japan); in Living in Japan he or she is off duty, an ordinary resident.

## A. Living in Japan picture sets (3 writers, 2 sets each; group `life`)
Shapes, art rules, render and checks: /home/claude/work/briefs-0.27/PLAN-0.27.md ("Rules that matter most", "Render and look",
"Checks"), which points to /home/claude/work/briefs-0.24/PLAN-0.24.md A1 and A2 and /home/claude/work/briefs-0.24/W-sets.md.
Read those, and model files /home/claude/japanese/js/data/picture-sets-more-1.js and /home/claude/japanese/pictures/art-more-1.js.
Replace "new-0.27" by "new-1.3" everywhere. Every set: `group: 'life'`, kind 'diagram', its own drawing (`art` = set id),
12 to 16 parts, 10 `say` sentences (at least three about health, a clinic or safety where the topic allows; gentle).
Levels N5 / N4, at most a quarter N3. Words already in another set are allowed only when the picture needs them.
Rules differ by town in Japan: the `intro` may say so ("Rules differ by town: check your town's chart."); never state a rule
as law, never name a company, chain, card brand or app.
| files (in new-1.3/) | set id | lv | idea |
|---|---|---|---|
| picture-sets-life-1.js + art-life-1.js | konbini | N5 | inside a convenience store: till (レジ), shop assistant, rice balls, boxed lunch, drinks fridge, microwave, magazine rack, copy machine, cash machine (ATM), parcel counter or delivery slip, plastic bag, receipt, chopsticks, rubbish bins with sorting … NO brand marks |
| | clinic-reception | N4 | the reception of a local clinic: reception desk, receptionist, health insurance card (保険証), patient card (診察券), medical questionnaire on a clipboard (問診票) and pen, number ticket, waiting room bench, hand sanitiser, slippers and shoe shelf, umbrella stand, payment window (会計), prescription (処方箋), mask … calm and ordinary |
| picture-sets-life-2.js + art-life-2.js | gomi | N4 | rubbish sorting at a neighbourhood collection point: burnable rubbish, non-burnable rubbish, recyclables, PET bottle, can, glass bottle, cardboard, newspaper bundle, bottle cap, label, rubbish bag, the collection point net or cage, the collection-day calendar board, oversized rubbish (a chair) … |
| | city-office | N4 | a counter at a city or ward office: counter window, staff member, number ticket machine, number display screen, application form, writing desk with sample sheet, pen, seal (印鑑), envelope, waiting chairs, information desk, certificate … generic, no named documents beyond 住民票 or 証明書 |
| picture-sets-life-3.js + art-life-3.js | bousai | N4 | being ready for an earthquake at home: emergency bag, bottled water, torch, portable radio, batteries, helmet, first-aid box, whistle, blanket, map of the evacuation area, fire extinguisher, a table to shelter under, shelves fixed to the wall, shoes by the bed … nothing frightening: no fire, no damage, no injured people |
| | delivery | N5 | post and parcels at home: letterbox, parcel delivery box, cardboard box, missed-delivery slip (不在票), envelope, postcard, stamp, address, the delivery person, doorbell or intercom, seal or signature, phone (to rebook) … |

## B. Living in Japan dialogues (file dialogues-5.js, 7 dialogues, every dialogue has `topic: 'life'`)
Brief: /home/claude/work/DIALOGUE-BRIEF.md, model /home/claude/japanese/js/data/dialogues.js (N5 and N4 dialogues).
12 to 16 lines each, speakers alternate, the learner サントス is speaker 0 (`you: 0`). Each dialogue object also has
`topic: 'life'` (put it right after `level`). Grammar the app teaches at the level given; natural spoken Japanese
of shop staff, station staff, neighbours and officials (店員 keigo: いらっしゃいませ, 〜で よろしい です か, 〜に なります is fine).
Header: `/* Dialogues part 5: Living in Japan (1.6.0). DRAFT FOR REVIEW by a native Japanese speaker. Shape: see js/data/dialogues.js. */`
1. `konbini-de` N5 "At the convenience store": warming a boxed lunch, chopsticks, a bag, paying, the receipt.
2. `eki-de-kiku` N5 "Asking at the station": which platform for a town, how long, buying or topping up a travel card (generic 交通系 IC カード is fine, no brand).
3. `gomi-no-hi` N5 "Rubbish day": a neighbour (野口《のぐち》さん, new) kindly explains which days and how to sort; サントス thanks her; "every town is different" is said.
4. `yakkyoku-de` N4 "At a pharmacy, for a cold": サントス describes symptoms; the pharmacist asks about allergies, other medicines and how long it has lasted, suggests seeing a doctor if it lasts or gets worse, and says to follow the instructions on the box. No product names, no doses, no numbers of tablets.
5. `kurinikku-uketsuke` N4 "First visit at a clinic reception": insurance card, the questionnaire, the patient card, waiting, paying.
6. `shiyakusho-de` N4 "At the city office": asking which counter, taking a number, a form to fill in, a missing item, coming back another day. Generic only.
7. `kyuukyuu-119` N4 "Calling 119 for a neighbour": the operator asks fire or ambulance, the address, what happened (an older neighbour, 森下《もりした》さん, new, felt faint and is breathing and answering), age; the operator says help is on the way, to stay with him and unlock the door, and will call back if needed. Calm. No CPR steps, no medicine.

## C. Living in Japan signs (file signs-life.js, about 30 signs in 2 new groups)
Brief: /home/claude/work/briefs-0.24/W-signs.md (shape and rules), model /home/claude/japanese/js/data/signs.js (READ ALL 120
signs: do not repeat a sign that is already there). File wrapper (the base file defines SIGNS):
```
/* DRAFT: … */
/* Signs added in 1.6.0: Living in Japan. Shape: see js/data/signs.js. Ids continue from sg-120; append only. */
window.SIGNS.groups.push(
  { id: 'life', title: 'At home and in the neighbourhood', note: '…' },
  { id: 'safety', title: 'Earthquakes and staying safe', note: '…' });
window.SIGNS.signs.push( { id: 'sg-121', g: 'life', ja: …, en: …, lv: …, style: …, note: … }, … );
```
`life` (about 18): rubbish-day board, sort your rubbish, take your shoes off here, indoor shoes, priority seats, phones on
silent, no phone calls, women-only car, no photographs, smoking area, closed today / regular holiday, in preparation (not
open yet), cash only, free (無料), please wait here, ring the bell, staff only … `safety` (about 12): evacuation site,
evacuation area, tsunami evacuation building, emergency exit route, AED, fire extinguisher, first-aid, drinking water,
emergency phone, earthquake: stay away from windows, gather here (集合場所) … Each with a short `note` that says what to do.
Never state a law, a fine or a fee.

## D. Example sentences for N1 words (files examples-24.js … examples-27.js; lists new-1.3/ex-words-N1-00 … -03.txt)
Exactly as section C of /home/claude/work/briefs-0.29/FACTS-0.29.md (brief W-examples.md + COMMON-WRITE.md, wrapper,
6–16 words, put written words in the kind of sentence where they live, at least a quarter clinical or hospital-flavoured
where the word allows), with: your file new-1.3/examples-<n>.js, header "part <n> (1.6.0)"; one sentence for EVERY word in
your list (skip only if no safe, natural sentence exists: report it); keys copied EXACTLY. No risk content.
List 00 → examples-24.js, 01 → 25, 02 → 26, 03 → 27.
Checks (from /home/claude/japanese, RELATIVE paths): `node --check ../work/new-1.3/<file>`,
`node tools/check-ja.js ../work/new-1.3/<file>` (0 errors), `node ../work/chk-017.js . /home/claude/work/new-1.3/<file>` (0 errors).

## E. Name words in the dictionary (file dict-names.js; input new-1.3/names.txt, 257 lines `N1 | kanji | word | gloss`)
Brief: /home/claude/work/DICT-BRIEF.md (shape and columns); model /home/claude/japanese/js/data/dict-n1-4.js. Wrapper as the
model, header "Dictionary part: names met on the kanji pages (1.6.0)", first line of the block `# names`.
One line per input line, same order: `word | English | n | names | level | note`.
- English: "Sato (surname)", "Kanazawa (city in Ishikawa)", "Taro (boy's given name)": the kind of name in brackets;
  for a place say which prefecture or region in a few words when it is a well-known city or prefecture; never facts that
  change (population, mayor).
- Check every reading: common surnames, given names and places can have more than one reading: give the commonest in
  the word column and the others in the note ("also read …").
- Level: N5 for names a beginner meets on day one (東京, 大阪, 日本, 京都 if present), N4/N3 for very common surnames and big
  cities, N1 otherwise (the kanji level).
- Note: a short help line when useful (e.g. "a very common surname", "an old province name, now in place names").
- Skip only non-names or exact duplicates of a line already in the dictionary (search js/data/dict-*.js): list them.
Checks: `node --check ../work/new-1.3/dict-names.js`, `node tools/check-ja.js ../work/new-1.3/dict-names.js` (0 errors).

## F. Code (one coder, working copy /home/claude/ja-code, port 8770): see CODE-1.3.md.

## G. Later, after A–C are reviewed: dict-life.js and examples-28.js (dictionary lines and one example each for the new
Living in Japan words that are not yet in the dictionary).
