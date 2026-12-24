/* What's New. Newest entry FIRST. version = semver string (also the key for the unseen badge on Home,
   the menu and the footer). date = ISO: YYYY-MM-DD. Item type: feature | update | correction | content.
   For every release: add an entry here, then bump APP_META.version (data/app-meta.js) and VERSION in sw.js. */
window.APP_CHANGELOG = [
  {
    version: '1.7.0',
    date: '2026-12-24',
    title: 'How to Use, with a guided tour',
    items: [
      { type: 'feature', text: 'New How to Use page in the menu: short guides to each part of the app. Tap Show me on a topic and the app points to the real buttons, one step at a time. New users are offered a short tour the first time they open the app.', href: '#/how-to-use' }
    ]
  },
  {
    version: '1.6.0', date: '2026-12-23', title: 'Living in Japan and Find a grammar pattern',
    items: [
      { type: 'feature', text: 'Living in Japan (Practice → Living in Japan): one page for everyday Japanese off duty, with the picture sets, signs, machine buttons and dialogues you need at home, in shops, at a clinic and at the city office, and a direct link to the 119 call. Rules differ by town: check your town\'s guide.' },
      { type: 'feature', text: 'Six new picture sets with their own drawings, in a new Living in Japan group: a convenience store, a clinic reception, rubbish sorting, a city office counter, being ready for an earthquake at home, and post and parcels (93 words, 60 sentences to listen and point).' },
      { type: 'feature', text: 'Seven Living in Japan dialogues on the Speaking page, with a new Living in Japan filter: at the convenience store, asking at the station, rubbish day, at a pharmacy for a cold, a first visit at a clinic reception, at the city office, and calling 119 for a neighbour.' },
      { type: 'feature', text: '32 new signs in two new groups: At home and in the neighbourhood, and Earthquakes and staying safe.' },
      { type: 'feature', text: 'Find a grammar pattern (Lessons → Find a pattern): search all 277 lessons by pattern in kana, kanji or romaji, or by meaning in English, filter by level, or browse by unit (about 1,980 patterns).' },
      { type: 'update', text: 'Example sentences for the 956 N1 dictionary words that had none, so every N1 word now has one.' },
      { type: 'update', text: 'Dictionary: 82 new everyday words for living in Japan (rubbish sorting, deliveries, the city office, earthquakes), each with an example, and a new Names topic with 257 surnames, given names and place names met on the kanji pages. Names stay out of quizzes and decks.' }
    ]
  },
  {
    version: '1.5.0',
    date: '2026-12-23',
    title: 'Cleaner top bar and Home',
    items: [
      { type: 'update', text: 'Cleaner top bar on phones, the same as the Kaplan and Stahl apps: menu, back, forward, the app name, a search button and Aa. Tap the search button to search; Cancel closes it.' },
      { type: 'update', text: 'Light, dark and match device now sit in Aa on phones, with text size and colour.' },
      { type: 'update', text: 'Calmer Home: search, your next lesson, today’s review, then the interview sections and drills.' }
    ]
  },
  {
    version: '1.4.0',
    date: '2026-12-17',
    title: 'Save the app for offline use',
    items: [
      { type: 'feature', text: 'New Offline copy panel at the bottom of every page, under Back up your data: see whether the whole app is saved on this device, how big it is and whether an update is waiting, then download it (or remove it) in one tap. Once saved, the app opens with no signal.' }
    ]
  },
  {
    version: '1.3.0', date: '2026-12-15', title: 'Colour themes',
    items: [
      { type: 'feature', text: 'Colour themes: tap Aa to pick one of 12 colours for the app — App colour, Pocket LCD, 8-bit Red, Indigo, Pastel, Sepia, High contrast, OLED black, Ube, Mango, Jeepney and Manila Bay sunset. Each works in light and dark mode (Pocket LCD is light only, OLED black is dark only). Your choice is saved on this device and in backups.' }
    ]
  },
  {
    version: '1.2.0', date: '2026-12-06', title: 'Sidebar button and full screen',
    items: [
      { type: 'feature', text: 'On iPad and computers, a new sidebar button sits at the left of the top bar: press once to hide the menu, again for full screen (top bar, menu and bottom tabs hidden, the page across the whole screen), and the round button in the top-right corner or Esc brings everything back. The menu now stays open beside the page from 1000px wide, Recent pages show at the top of it on computers too, and Ctrl+\\ (Cmd+\\ on a Mac) presses the sidebar button.' }
    ]
  },
  {
    version: '1.1.2', date: '2026-11-21', title: 'Support card on Home and About',
    items: [
      { type: 'update', text: 'A “Support on Ko-fi” card now sits at the end of Home and About, as well as the link at the bottom of every page.' }
    ]
  },
  {
    version: '1.1.1', date: '2026-11-21', title: 'Support this app',
    items: [
      { type: 'update', text: 'This app stays free. If it helps you, there is now a “Support this app on Ko-fi” link at the bottom of every page.' }
    ]
  },
  {
    version: '1.1.0', date: '2026-11-21', title: 'Immersion: watch, listen and read real Japanese, with a captions guide and a look-up box',
    items: [
      { type: 'feature', text: 'Immersion (Practice → Immersion): real Japanese to watch, hear and read, sorted by level from Starter to N1. Watch: 36 YouTube channels (lessons explained in English, lessons in easy Japanese, JLPT grammar and workplace Japanese, official news channels, cooking and science, public health channels). Listen: 15 podcasts for learners and for Japanese listeners, and 3 radio sources. Read: easy news, free graded readers and courses, magazines and libraries, dictionaries, and health and care Japanese. 71 sources, each with its level, a one-line description and a tip on how to use it.' },
      { type: 'feature', text: 'Play here: YouTube channels can play inside the app with captions switched on, in English or in Japanese. Nothing is loaded from YouTube until you tap Play here, and every source also opens in its own site or app.' },
      { type: 'feature', text: 'Captions and translation guide (Immersion → Captions): the app cannot translate speech itself, so this tab shows the free tools that can, step by step: YouTube captions and Auto-translate, Live Captions on iPhone and iPad, Live Caption on Android, Chrome, Windows 11 and Mac, and the Google Translate app held near a speaker. Each card says plainly where Japanese or an English translation is not available, and links to the maker\'s own help page.' },
      { type: 'feature', text: 'Look up a word you hear: a box at the top of the Immersion page searches this app\'s dictionary by kana, kanji, romaji or English and opens the word\'s page; when the word is not there it offers a search on Jisho.org.' },
      { type: 'update', text: 'Star the sources you use and they collect under Mine; your stars are part of the backup. Choose a level to see a short note on how to immerse at that level.' },
      { type: 'content', text: 'Immersion needs internet and opens other sites, which this app does not control. Every link was opened and checked twice on 20 November 2026; tell us if one stops working. Most radio from Japan plays only inside Japan, and the public broadcaster\'s easy news may ask for a region on first visit. The Japanese names of the sources carry draft readings, like all Japanese in the app.' }
    ]
  },
  {
    version: '1.0.0', date: '2026-11-19', title: 'Version 1.0: N1 with common mistakes, more practice and unit reviews; the course from kana to N1 is complete',
    items: [
      { type: 'feature', text: 'Version 1.0: the course from the kana to N1 is complete. Every level from N5 to N1 now has its grammar lessons with common mistakes, extra examples and a second quiz, a review at the end of every unit, kanji with stroke order, dictionary words, readings, dialogues, listening and drills, next to the full psychiatric interview, practice cases and clinical tools. 1.0 means the build is complete; it does not mean the Japanese has been approved (see the note below).' },
      { type: 'feature', text: 'Deeper N1 lessons: each of the 48 N1 lessons now has three common mistakes (the wrong form struck through, the right one with sound and the reason), six more example sentences (three clinical, three everyday) and a second quiz, More practice, of six new questions. That is 144 mistakes, 288 examples and 288 questions.' },
      { type: 'feature', text: 'Unit reviews for N1: each of the 16 N1 units now ends with a review lesson: one table of the unit\'s patterns with the register of each (say or understand; spoken, formal or written) and the plain form to say instead, the commonest mix-ups, mixed examples that set two patterns side by side, and a quiz of 12. 16 new reviews, 192 questions; 277 lessons in all (Starter 6, N5 47, N4 64, N3 32, N2 64, N1 64), 64 of them reviews.' },
      { type: 'update', text: 'The new examples and review sentences also feed the Sentence builder, the listening sentences and the Level review test at N1, and the right line of every mistake pair is recorded. Forms that criticise (such as 〜始末 だ and 〜きらい が ある) appear about a patient or family only as a struck-through mistake or a wrong option, with the neutral wording to use instead.' },
      { type: 'update', text: 'About page: a short note on what version 1.0 means.' },
      { type: 'content', text: 'All Japanese is still a draft until a native Japanese-speaking clinician has reviewed it, and the nurse sections are still pending Nursing Service review. Every new file was written by one writer and checked by a separate reviewer.' }
    ]
  },
  {
    version: '0.29.0', date: '2026-11-18', title: 'N1 complete: 24 more lessons, the other 576 kanji, readings, dialogues and drills',
    items: [
      { type: 'feature', text: 'N1 lessons, second half: 24 new grammar lessons in eight units (261 lessons in all; N1 has 48): Purpose, dependence and defiance; Occasions, pretexts and turning points; Surprise, emphasis and giving up; Concession and half-commitment; Relations, lists and word-building; Limits, missed chances and restraint; Old forms that are still alive; Formal Japanese at work (top-level keigo, the written style of case reports, speeches and formal greetings). Each form is marked say or understand, with the plain form to say instead.' },
      { type: 'feature', text: 'N1 kanji complete: the other 576 N1 kanji (2,225 kanji in all) on the N1 chart, each with its page, readings, example words, stroke-order diagram and writing sheet. Many of them are met mainly in names, and their pages say so.' },
      { type: 'content', text: 'Dictionary: 1,202 words from the new kanji pages (about 7,250 in all).' },
      { type: 'feature', text: 'N1 reading and speaking: eight N1 reading passages (40 in all: a sample case report, a sample consent form, a patient-safety newsletter, a patient\'s notes on getting better, an editorial, a ceremony speech, a literary essay, an essay after one year of training) and six N1 dialogues (28 in all: conference questions, a family\'s complaint, an older patient who speaks formally, a discharge-support meeting, reporting a near miss, a farewell speech), with 42 listening questions.' },
      { type: 'content', text: 'Example sentences for 788 N1 words (about 4,070 in all), eight N1 topic-matching sets (60), and 44 N1 verbs and 15 N1 adjectives in the trainer (572 and 322).' },
      { type: 'feature', text: 'N1 in the drills: Fill the blank (192 N1 questions, four for every N1 lesson), Transform the sentence (40), Find the mistake (40), Word pairs (60) and Listen and reply (30). The Level review test now has every section at N1.' },
      { type: 'update', text: 'The N1 stroke-order data is in two files so that each stays a reasonable size; both are saved for offline use.' }
    ]
  },
  {
    version: '0.28.0', date: '2026-11-18', title: 'N1, first half: 24 lessons, the first 600 N1 kanji, 1,324 dictionary words',
    items: [
      { type: 'feature', text: 'N1 lessons, first half: 24 new grammar lessons in eight units (237 lessons in all): The moment something happens, Reaching the extreme, If and only if, Even so, Grounds and standards, How it looks and sounds, Must, must not, cannot, Judging and summing up. Most N1 forms belong to notices, speeches, case reports and the careful speech of older patients, so each one is marked say or understand and comes with the plain form to say instead; each lesson has clinical examples and a quiz.' },
      { type: 'feature', text: 'N1 kanji, first 600: the 600 most frequent N1 kanji (1,649 in all) on a new N1 chart, each with its page, readings, example words, stroke-order diagram and writing sheet, in the kanji drill and as flashcard decks. The other N1 kanji come in the next version; 56 N1 kanji were already in the Clinical set and the N1 chart links to them.' },
      { type: 'content', text: 'Dictionary: 1,324 words from the new kanji pages (about 6,050 in all), so they can be searched, studied as flashcards and used in the vocabulary quiz.' },
      { type: 'update', text: 'Placement test: five N1 questions (35 in all) and an N1 result that points to the first N1 lesson.' },
      { type: 'update', text: 'N1 in the level filters of the lessons, kanji chart, writing sheet, dictionary, vocabulary quiz, listening practice, sentence builder and level review test. The other drills, readings and dialogues get N1 in the next version.' }
    ]
  },
  {
    version: '0.27.0', date: '2026-11-18', title: 'More picture sets, Picture mode in the Vocabulary quiz, two drawings redrawn',
    items: [
      { type: 'feature', text: 'Six new picture sets, each with its own line drawing (Picture words): a shopping street (13 words: bakery, greengrocer, fish shop, butcher, florist, bookshop, shoe shop, barber\'s, supermarket, till, bag, shop assistant, vending machine), the pharmacy counter (16 words: pharmacist, prescription, medicine bag, medicine notebook, tablet, capsule, powder, syrup, eye drops, ointment, compress and more; kinds of medicine only, no names or doses), kitchen tools (14), a bed space on the ward (14: curtain, pillow, sheet, blanket, nurse call button, over-bed table, drawer, locker and more), sports and hobbies (16) and the clock and calendar (14: yesterday, today, tomorrow, last week, this week, next week, weekend, public holiday and more). 87 new words and 60 new Listen and point sentences; Picture words now has 44 sets, 592 words and 29 drawings. Every set has Learn, Identify, Label it, Listen and point and a print sheet.' },
      { type: 'feature', text: 'Picture mode in the Vocabulary quiz: choose any deck, then Picture. You see a picture (an emoji card, or a drawing with one pin marked) and choose the Japanese word; the other choices come from the same picture when possible. After each answer you can listen, open the word page or open the picture. Best scores are kept per deck like the other modes, misses go to My mistakes, and the Progress page lists the mode.' },
      { type: 'improvement', text: 'Two drawings redrawn: the arm and hand is now a whole arm from the shoulder with a bent elbow, a wrist and an open hand with five separate fingers and nails; the kitchen stove now has two visible burners with the pot and the frying pan on them and an oven door below. The words and sentences of both sets are unchanged.' },
      { type: 'note', text: 'All Japanese is a draft until a native Japanese-speaking clinician reviews it. Each new set was written and drawn by one writer and checked by a separate reviewer.' }
    ]
  },
  {
    version: '0.26.0', date: '2026-11-18', title: 'Deeper N3 and N2 lessons',
    items: [
      { type: 'feature', text: 'Deeper N3 and N2 lessons: each of the 72 N3 and N2 lessons now has three common mistakes (the wrong form struck through, the right one with sound and the reason), six more example sentences (three clinical, three everyday) and a second quiz, More practice, of six new questions. That is 216 mistakes, 432 examples and 432 questions, the same extras the N5 and N4 lessons got in 0.23.0.' },
      { type: 'feature', text: 'Unit reviews for N3 and N2: every one of the 8 N3 units and 16 N2 units now ends with a review lesson: one table of the unit\'s patterns (for N2 with the register: say or understand, spoken, formal or written), the commonest mix-ups, mixed examples that set two patterns side by side, and a quiz of 12. 24 new reviews, 288 questions; 213 lessons in all (Starter 6, N5 47, N4 64, N3 32, N2 64), 48 of them reviews.' },
      { type: 'improvement', text: 'The new examples and review sentences also feed the Sentence builder, the listening sentences and the Level review test for N3 and N2, and the right line of every mistake pair is recorded. A mistake is only shown as a mistake when most native speakers would reject it; where a line is grammatical but the wrong register for a patient, the note says so.' },
      { type: 'note', text: 'All new Japanese is a draft: written by AI and checked by a second, independent AI pass, not yet reviewed by a native Japanese-speaking clinician.' }
    ]
  },
  {
    version: '0.25.0', date: '2026-11-18', title: 'Today\'s practice, Find the mistake, Listen and reply, listening on every case',
    items: [
      { type: 'type', text: 'text' },
      { type: 'type', text: 'text' },
      { type: 'type', text: 'text' },
      { type: 'type', text: 'text' },
      { type: 'type', text: 'text' },
      { type: 'type', text: 'text' }
    ]
  },
  {
    version: '0.24.0', date: '2026-11-17', title: 'Picture words, signs and buttons, picture lessons',
    items: [
      { type: 'feature', text: 'Picture words (Practice → Pictures): 38 picture sets with 505 words, from N5 and N4. 23 labelled drawings (the body front and back, face, hand and arm, leg and foot, inside the body; the house, living room, kitchen, bathroom, bedroom; a street, a station, a hospital floor, position words; a dog and a bird; a car, a bicycle, a computer and phone; a meal tray; clothes; a landscape; a family tree) and 15 sets of picture cards (animals, vehicles, things on the ward, appliances, buildings, food and drink, colours, weather, seasons, feelings, the daily routine, the desk).' },
      { type: 'feature', text: 'Four ways to practise each picture: Learn (tap a number or card to hear the word), Identify (read or hear the word, tap the right place), Label it (choose or type the word for the highlighted place) and Listen and point (378 recorded sentences: hear one, tap what it is about). Scores are on the Progress page.' },
      { type: 'feature', text: 'Signs and buttons (Practice → Pictures): 120 real-style signs in seven groups (hospital, station, street, buildings, shops, toilets, the medicine bag), shown without furigana as on a real sign, with a quiz both ways; and ten machine panels (washing machine, air conditioner remote, toilet panel, ticket machine, cash machine, rice cooker, microwave, lift, vending machine, bed and nurse call) where you press the right control for each task.' },
      { type: 'feature', text: 'Body map (Practice → Pictures, and from the Body pictures): the patient taps where it hurts on the front or back figure and the word is shown large in Japanese and English; eight questions about the pain and ten words for kinds of pain, all with sound. Nothing is saved. Prints as a one-page handout with a plain 0 to 10 number line.' },
      { type: 'feature', text: 'Thirteen picture lessons in three new units, each with its pictures inside the lesson. N5: where things are (上, 下, 中, 前, 後ろ, 隣, 間); body words with 〜が 痛い; describing with 〜は 〜が; choosing the counter; colours and wearing verbs; giving directions; how to read signs. N4: machine instructions with 〜と and 〜方; describing how a room is (開いて います, 置いて あります); explaining with a diagram. A review ends each unit. 189 lessons in all.' },
      { type: 'feature', text: 'Dictionary: 321 new words with an example sentence each (animals, things and machines, clothes, the house, the town, sign and button words), three new topics (Animals, Things and machines, Clothes) and ten new topic-matching sets (52 in all).' },
      { type: 'feature', text: 'Print sheets: every picture set prints as a labelling sheet (numbered picture with blank lines, or filled in) with an answer key, on A4 or Letter.' },
      { type: 'fix', text: 'Vocabulary quiz, In context: a question on 来《く》る or する showed only two choices; it now always has four.' },
      { type: 'note', text: 'All Japanese in this version is a draft written and second-checked by AI, not yet reviewed by a native speaker. The drawings are simple line drawings made for this app; the picture cards use your device\'s own emoji, so they look a little different on each phone.' }
    ]
  },
  {
    version: '0.23.0', date: '2026-11-17', title: 'More N5 and N4 grammar, unit reviews and six new drills',
    items: [
      { type: 'feature', text: 'More N5 grammar: ten new lessons in two units (N5 now has 38 lessons). Likes, amounts and frequency: liking, skill and understanding with が; how often and how much; だけ and しか; someone, no one, anything; まだ and もう. Linking and nuance: going somewhere to do something; rules and gentle ways to say no; adverbs from adjectives; linking words; ね and よ.' },
      { type: 'feature', text: 'More N4 grammar: eleven new lessons in three units (N4 now has 60 lessons). Listing, conditions and time: 〜たり, なら, 場合, 間 and まで に. Wishes, feelings and reported speech: 〜て ほしい, 〜がる, と いう, passing on a request. Degree, measure and compound verbs: ほど and 同じ, 〜始める and 〜続ける, 〜さ and 〜み for asking how bad something is.' },
      { type: 'feature', text: 'Unit reviews: every N5 and N4 unit now ends with a review lesson (21 in all): one table of the unit\'s patterns, the commonest mix-ups, and a quiz of 12 mixed questions. 176 lessons in all.' },
      { type: 'feature', text: 'Every older N5 and N4 lesson (56 lessons) has three new parts: Common mistakes (the wrong sentence struck through, the right one, and why), More examples (six, with audio) and More practice (a second quiz of six questions).' },
      { type: 'feature', text: 'Sentence builder (Practice): tap shuffled word tiles into the right order, from about 3,900 lesson and dictionary sentences, N5 to N2. You can hear the sentence first, hide the furigana, or ask for a hint.' },
      { type: 'feature', text: 'Fill the blank (Practice): 620 grammar questions, N5 to N2, mixed by level or one lesson at a time. Each answer shows the full sentence with audio, the reason, and a link to the lesson. Lessons link to their own questions.' },
      { type: 'feature', text: 'Transform the sentence (Practice): 250 exercises: make it negative, past, plain or polite, join two sentences, use the potential, passive or causative, change to keigo or to written style. Choose the answer or type it in kana or romaji.' },
      { type: 'feature', text: 'Level review test (Practice): a mixed test for N5, N4, N3 or N2 with grammar, sentence order, vocabulary, kanji and a reading passage, an optional 25-minute timer, and a result by area that points to what to practise next.' },
      { type: 'feature', text: 'Vocabulary quiz: two new modes. In context: choose the word that fits an example sentence (about 2,900 words). Type it: see the English and type the Japanese word.' },
      { type: 'feature', text: 'Word pairs (Practice): 280 pairs, N5 to N2: opposites, similar words with the difference explained, and words that go together (熱 が 出る, 予約 を 取る). Learn, match and quiz.' },
      { type: 'feature', text: 'Sound-symbolic words (Practice): 90 words patients use for pain, the stomach, the heart, dizziness, mood, anxiety and sleep (ズキズキ, ムカムカ, ドキドキ, イライラ), each with an example sentence. Learn, quiz (including listen and choose) and match.' },
      { type: 'note', text: 'All new Japanese is a draft: written and second-checked by AI, not yet reviewed by a native Japanese-speaking clinician.' }
    ]
  },
  {
    version: '0.22.0', date: '2026-11-17', title: 'N2 complete: lessons, readings, dialogues, examples, trainer',
    items: [
      { type: 'feature', text: 'N2 lessons, second half: 24 new grammar lessons in eight units (134 lessons in all; N2 now has 48): Timing and turning points, Contrast and supposition, Appearance and difficulty, Topic, dependence and addition, Advice, wishes and negative guesses, Emphasis and limits, Keigo, letters and chart style, Connectors and set phrases. They include working keigo for the phone and reception, how to read a referral letter and a chart note (with labelled samples), and written connectors. Each section says whether a form is one to say or only to understand.' },
      { type: 'feature', text: 'N2 reading: eight passages (32 in all): an admission guide, a sample referral letter, minutes of a discharge-planning conference, a family-group newsletter, a resident\'s diary, a newspaper column on sleep, a local festival feature and a thank-you letter. N2 speaking: six dialogues (22 in all): phoning a referring clinic, recommending admission to a family, the case conference, a request the ward cannot grant, asking a senior for advice, planning a return to work. Each has listening questions (42 new).' },
      { type: 'content', text: 'Example sentences for 401 N2 dictionary words (2,965 words now have one).' },
      { type: 'content', text: 'Trainer: 53 N2 verbs and 13 N2 adjectives (528 verbs and 307 adjectives in all), with N2 in the trainer\'s level filter. Topic matching: eight N2 sets (42 in all).' },
      { type: 'feature', text: 'End-of-treatment review: a fourth case, Daiki at his last session after twelve sessions of therapy for panic attacks.' }
    ]
  },
  {
    version: '0.21.0', date: '2026-11-16', title: 'N2 lessons and kanji (first half of N2)',
    items: [
      { type: 'feature', text: 'N2 lessons, first half: 24 new grammar lessons in eight units (110 lessons in all): Change and progress, Scope and range, Viewpoint and basis, Reasons and results, Possibility and limits, No choice and strong feeling, もの, こと and ところ, Comparison and surprise. Each section says whether a form is one to say or only to understand, since many N2 forms belong to notices, consent forms, letters and chart notes; each lesson has clinical examples and a quiz.' },
      { type: 'feature', text: 'N2 kanji: 330 new kanji (1,049 in all) on a new N2 chart, each with its page, readings, example words, stroke-order diagram and writing sheet, in the kanji drill and as flashcard decks. 37 more N2 kanji were already in the Clinical set; the N2 chart links to them.' },
      { type: 'content', text: 'Dictionary: N2 words from the new kanji pages, so they can be searched, studied as flashcards and used in the vocabulary quiz.' },
      { type: 'update', text: 'Placement test: five N2 questions (30 in all) and an N2 result that points to the first N2 lesson.' },
      { type: 'update', text: 'N2 in the level filters of the lessons, kanji chart, dictionary, vocabulary quiz, topic matching and listening practice.' }
    ]
  },
  {
    version: '0.20.0', date: '2026-11-16', title: 'End-of-treatment review, listening on the new cases, topic sets by level',
    items: [
      { type: 'feature', text: 'End-of-treatment review: a new practice format for outpatients. At the last planned session, review the course of treatment, change in the target symptoms, mood, safety and insight, daily functioning, early warning signs and medicines, then decide whether regular sessions can end. Three cases: Takumi after exposure and response prevention, Mariko after trauma-focused therapy, and Hinata, 14, whose review decides to continue. The questions are also a new interview section (End-of-treatment review).' },
      { type: 'feature', text: 'Listening practice: the first-visit MSE cases of Takumi, Mariko, Daiki and Hinata and Daiki\'s emergency department discharge can now be heard as a whole interview, with 23 questions on what the patient says.' },
      { type: 'content', text: 'What is the patient saying?: 16 more interpretation items (64 in all) from the worlds of the new patients: reassurance seeking and family accommodation in OCD, numbing and avoidance after an accident, fear of the heart in panic, and a teenager who stops going to school, with the parent\'s words.' },
      { type: 'feature', text: 'Topic matching by level: choose All, N5, N4 or N3 to play each set with only the words of your level, and a new Quiz mode (Meaning or Recall) on every set.' },
      { type: 'content', text: 'Topic matching: 10 more sets (34 in all): thinking and memory, how often and how much, daily activities, course of an illness, relationships and support, directions, nature and animals, money and shopping, trips, greetings.' },
      { type: 'update', text: 'The first-visit MSE cases link to the same patient\'s end-of-treatment review.' }
    ]
  },
  {
    version: '0.19.0', date: '2026-11-14', title: 'Practice cases for the new patients, nurse scripts in two more tools',
    items: [
      { type: 'content', text: 'Admission MSE practice: four first-visit cases (12 in all) for the patients added in 0.18.0: Takumi Kobayashi (OCD, clinic), Mariko Inoue (after a car crash, clinic), Daiki Okada (panic attacks, emergency department) and Hinata Matsumoto, 14, with her mother (child and adolescent clinic).' },
      { type: 'content', text: 'Discharge practice: Daiki Okada leaving the emergency department the same night (nine cases in all).' },
      { type: 'feature', text: 'Nurse view in the Mood episode checker (watching mood on the ward, and when to tell the doctor) and in the MSE interviewer sheet (the nursing admission interview). Pending Nursing Service review.' },
      { type: 'content', text: '44 more likely patient replies for the six nurse sections, in the voices of the nurse case simulations: on the point board and in the listening drill.' },
      { type: 'content', text: 'Topic matching: 10 more sets (24 in all): mind and mood, the ward day, people in the hospital, tests and checks, daily care, weather, getting around, work and school, clothes, hobbies.' },
      { type: 'update', text: 'The backup summary now also counts your practice scores from the vocabulary, listening and numbers pages.' }
    ]
  },
  {
    version: '0.18.0', date: '2026-11-14', title: 'Nurse-side practice, new patients, more example sentences',
    items: [
      { type: 'content', text: 'Seven new case simulations (15 in all). Played as the ward nurse: Shota arriving on the ward with his mother, Ren refusing his evening medicine, Tetsuo at night in alcohol withdrawal. New patients, played as the doctor: Takumi Kobayashi (washing and checking, OCD), Mariko Inoue (after a car crash, PTSD), Daiki Okada (panic attacks, in the emergency department) and Hinata Matsumoto, 14, with her mother (not going to school). The case list now shows the doctor and nurse cases in two groups.' },
      { type: 'feature', text: 'Nurse scripts in the De-escalation and Discharge tools: the Resident / Nurse switch now also shows what the nurse says when calling the doctor on duty, asking the team for help, talking with the patient and the other patients afterwards, and on discharge day (belongings, medicines with teach-back, the next appointment, warning signs, family). Pending Nursing Service review.' },
      { type: 'feature', text: 'Nurse pocket card: a printable A6 card (three sides) with the most used phrases of the six nurse sections. Print it from Psychiatry → Interview (Nurse view), the nurse tool pages or the handout builder.' },
      { type: 'feature', text: 'Listening practice → Dialogues and readings now includes all 15 case simulations (69 questions): hear the interview and answer questions about it. The case result page links to them.' },
      { type: 'feature', text: 'Progress page: practice scores for the vocabulary quiz, topic matching, listening, numbers and counters, case simulations and the admission and discharge practice.' },
      { type: 'content', text: 'Example sentences for 1,762 more dictionary words: every N4 and N3 word now has one (2,564 in all), except words about risk, which are left out on purpose.' },
      { type: 'content', text: 'Dictionary: 113 new words. Trainer: 71 more verbs (475) and 41 more adjectives (294). The \'make someone swallow\' and \'make someone sign\' forms are not shown.' },
      { type: 'correction', text: 'A leftover Spanish example in the discharge assessment\'s mood field is now Japanese.' }
    ]
  },
  {
    version: '0.17.0', date: '2026-11-14', title: 'Vocabulary quiz, listening practice, numbers and counters',
    items: [
      { type: 'feature', text: 'Vocabulary quiz (Practice, and Drills in the menu): choose any deck (a JLPT level, a topic, the clinical vocabulary or My mistakes) and a mode: Meaning (Japanese to English), Recall (English to Japanese) or Reading (the word in kanji without furigana; choose its reading in kana). 10 or 20 questions, best score per mode; misses go to My mistakes.' },
      { type: 'feature', text: 'Topic matching: 14 sets (body parts, physical symptoms, feelings, pain and sensation words such as ズキズキ and チクチク, sleep, the hospital, medicine words, family, time, food, the house, places in town, everyday verbs, describing words). Tap a sound, then its meaning; Show words makes it easier.' },
      { type: 'content', text: 'Example sentences: 802 dictionary words (all N5 words and the most useful N4 words) now have an example sentence with its English, on the word page and on the back of the word\'s flashcard. About a third are set in a clinic or on a ward.' },
      { type: 'feature', text: 'Listening practice (new page): Hear (a word or one of about 1,900 recorded sentences by level: choose the meaning, at slower, natural or fast speed); Dictation (hear a word and build it from kana tiles, or type it in kana or romaji); Sound pairs (104 pairs: long vowels, small っ, ん, small ゃゅょ and voicing, such as 病院 and 美容院); Dialogues and readings (hear a whole dialogue or reading, then answer three questions; 120 questions on all 16 dialogues and 24 readings, linked from each dialogue and reading page).' },
      { type: 'feature', text: 'Numbers and counters (new page): 21 tables (numbers, hundreds and thousands, times, dates, months, lengths of time, weekdays, ages, people, things, and the counters 本, 錠, 回, 杯, 階, 枚, 匹, 時間) with every sound change marked and spoken; a Read and Listen quiz; and In the clinic, 40 sentences from patients and nurses where you catch the number (how many times she wakes at night, since the 14th, two tablets after meals).' },
      { type: 'update', text: 'About 990 new lines (example sentences, sound pairs, numbers) are recorded in the same voice as the rest of the app.' }
    ]
  },
  {
    version: '0.16.0', date: '2026-11-13', title: 'Nurse view and a complete set of practice patients',
    items: [
      { type: 'feature', text: 'Nurse view: Psychiatry → Interview now has a Resident / Nurse switch (shared with the substance use and withdrawal tools). The Nurse view shows six new nurse sections — arriving on the ward, giving medicines and checking side effects, sleep, appetite and hygiene, safety checks for suicide risk and agitation, calming things down on the ward, and teaching patients and families — then the resident sections nurses use most. 125 phrases and 60 likely replies; pending Nursing Service review.' },
      { type: 'content', text: 'Case simulation: Chiyoko Ito with her son and daughter-in-law (dementia with a delusion of theft and night wandering; compare Shigeru\'s delirium). Eight simulations in all.' },
      { type: 'content', text: 'Admission MSE practice: Daisuke Sato on the evening of admission, and Shigeru Yamada with delirium on the medical ward. Discharge practice: Shigeru Yamada on day 8, delirium resolved. Every practice patient now has a full set.' },
      { type: 'content', text: 'Interpretation drill: 16 more patient and family lines (48 in all). 30 more patient replies on the point board and in the listening drill.' },
      { type: 'correction', text: 'Daisuke\'s simulation summary now records the footsteps and his name being called, to match his admission and discharge cases.' }
    ]
  },
  {
    version: '0.15.1', date: '2026-11-13', title: 'Yumiko, Tetsuo and Shigeru made consistent',
    items: [
      { type: 'correction', text: 'Yumiko (case simulation, admission and discharge practice): two details left over from the Spanish app this one was built from are gone. Her brother\'s hunting rifle was the main means to restrict; now it is medicines: her sister keeps and gives Yumiko\'s medicines, and her brother has cleared the medicines out of the family home. Her faith is now her family\'s temple and visits to her mother\'s grave, the priest who visited her is the priest of the family temple, and her guilt is the idea that this is a punishment (罰《ばち》) for being a bad mother, not God\'s.' },
      { type: 'correction', text: 'Tetsuo\'s discharge practice: his own account and the adverse-event note now agree with the rest of his story: after about two days without a drink he was shaking and sweating, his daughter took him to the emergency department, and the seizure happened there (not a fall at the work site).' },
      { type: 'correction', text: 'Shigeru Yamada is 78 everywhere: the nursing notes reading said 82.' },
      { type: 'correction', text: 'Yumiko\'s discharge practice: her sleep is now keyed as frequent awakenings (she wakes at 3 a.m.), not difficulty falling asleep. The crisis line no longer has to "offer help in Japanese"; it is the local line.' }
    ]
  },
  {
    version: '0.15.0', date: '2026-11-13', title: 'Six admission cases, seven discharge cases, stroke order on word cards, more trainer words',
    items: [
      { type: 'content', text: 'Admission MSE practice: three new cases (six in all). Yumiko on the day of her admission, a week after an overdose, with ongoing suicidal thoughts she cannot promise not to act on (level N4); Tetsuo on day 1 of alcohol withdrawal, shaky and low, with a brief illusion he corrects himself and a passive wish not to wake up (level N3); and a new patient, Chiyoko Ito, 79, a retired teacher with Alzheimer\'s disease who believes her daughter-in-law steals her purse and has been leaving the house at night (level N3). Chiyoko\'s case teaches ruling out delirium first and interviewing the family alongside the patient.' },
      { type: 'content', text: 'Discharge practice: two new cases (seven in all). Daisuke Sato ten days after the emergency visit in his case simulation: paranoia gone with abstinence, craving down, a plan built around his trigger (night shifts), and an honest answer when he asks who will be told. Chiyoko Ito after three and a half weeks: calmer nights, a low-dose medicine to be reviewed and stopped, day care, a door sensor, and help for her daughter-in-law as a carer.' },
      { type: 'feature', text: 'Flashcards: the back of every vocabulary card now has a Stroke order button for each kanji in the word (for example 合 and 鍵 in 合鍵). Each opens the same diagram as the kanji page; tap it again to close.' },
      { type: 'content', text: 'Dictionary: 120 new words (3,557 in all), 76 verbs and 44 adjectives such as to throw away, to pick up, to wipe, to pack, to visit someone in hospital, to stay with a patient, to ease, to comfort, to look back on; sleepy, queasy, awkward, guilty, listless, oversensitive, forward-looking.' },
      { type: 'content', text: 'Verb and adjective trainer: 60 more verbs (404 in all) and 43 more adjectives (253 in all), all taken from the new dictionary words, each with example sentences. Words whose "let\'s" or "please" form would sound odd or unkind to a patient (to withdraw from people, to agonise, to endure, to scold, to give in to it) were kept in the dictionary but not added to the trainer.' },
      { type: 'correction', text: 'Admission MSE practice: the chief-complaint step said to ask a family member even in cases where the patient is the one asked. It now says whom to ask.' },
      { type: 'update', text: 'The new lines are recorded for the voice pack automatically after this update.' }
    ]
  },
  {
    version: '0.14.0', date: '2026-11-13', title: 'Stroke order in lessons, drills and cards; Japanese headings; Ayaka on admission; more trainer words',
    items: [
      { type: 'feature', text: 'Stroke order in more places. The hiragana and katakana lessons now end with a "How to write them" card: tap any kana to hear it and see its stroke order. In the kanji drill a Stroke order button appears after each answer, and kanji flashcards have the same button on the back of the card. Each opens the same diagram as the kanji page, with a link to a writing practice sheet.' },
      { type: 'feature', text: 'Menu language: when the menu is set to Japanese, page headings, the section headings on Home, Practice and Settings, and the titles on the tiles are now in Japanese with furigana too, each with its English underneath. Explanations and lesson text stay in English. 34 new labels.' },
      { type: 'content', text: 'Admission MSE practice: a third case, Ayaka Nakamura on the evening of her admission (over-the-counter medicine misuse, level N3). She is frightened, tearful and restless, denies any wish to die, and is not ready to talk about a past event; the case teaches asking about suicide directly even when an overdose is described as unintentional, and not pressing about the event. No product names or doses appear. The same patient is in the case simulations and the discharge practice.' },
      { type: 'content', text: 'Verb and adjective trainer: 44 more verbs (344 in all) and 30 more adjectives (210 in all), each with example sentences. Thirty of the new verbs are everyday words (to quit, to pass an exam, to climb, to fly, to stop, to hand over, to try, to check, to turn down); fourteen are for the interview and the ward (to hope for, to grieve, to plan, to rest, to avoid, to snack, to give up alcohol). The adjectives include light (sleep), worn out, vague, specific, careful and sudden.' },
      { type: 'correction', text: 'Admission MSE practice: four help lines under the domains still mentioned Spanish from the app this one was built from. They now describe Japanese-speaking patients.' },
      { type: 'update', text: 'The new words and the new case are recorded for the voice pack automatically after this update.' }
    ]
  },
  {
    version: '0.13.0', date: '2026-11-13', title: 'Japanese menu, more trainer words, a fifth discharge case',
    items: [
      { type: 'feature', text: 'Menu language: in Settings (and on About) the app\'s own menu can now be shown in Japanese. The menu, the tabs at the bottom, the footer, the theme and text-size controls and the backup messages are in Japanese with furigana, and each menu item shows its English meaning underneath. Lessons and tools are unchanged. The Japanese labels are a draft.' },
      { type: 'content', text: 'Verb and adjective trainer: 100 more verbs (300 in all) and 60 more adjectives (180 in all), each with example sentences. Fifty of the new verbs are everyday N5 and N4 words (to choose, to compare, to move, to order, to introduce); fifty are ward and clinic words (to confirm, to take medicine, to rest, to return to work, to take a temperature, to interpret). About half of the new adjectives are for feelings and clinical descriptions.' },
      { type: 'content', text: 'Discharge practice: a fifth case, Ayaka Nakamura, 20, over-the-counter medicine misuse. She goes home with no medicines, her mother keeps the household medicines locked away, and she has an outpatient appointment in three days. No product names or doses appear.' },
      { type: 'update', text: 'The new words and the new case are recorded for the voice pack automatically after this update.' }
    ]
  },
  {
    version: '0.12.2', date: '2026-11-13', title: 'Some verb forms hidden',
    items: [
      { type: 'update', text: 'Verb trainer and dictionary: a few verbs no longer show, drill or speak the forms that would sound like encouragement to harm. For to die (shinu), the let\'s, please, make-or-let and can forms are hidden; for to hurt (kizutsukeru) the let\'s, please and make-or-let forms; for to vomit (haku) and to gamble (kakeru) the let\'s forms. Their other forms stay, including shinitai (I want to die), which a patient may say and a clinician must recognise.' }
    ]
  },
  {
    version: '0.12.1', date: '2026-11-13', title: 'Menu scrolling fixed; a Psychiatry tab',
    items: [
      { type: 'correction', text: 'The menu that opens from More now scrolls on phones and tablets. Before, it was taller than the screen and could not be scrolled, so everything below the Learn group (the drills, the psychiatry pages, the clinical tools, Settings) could not be reached from it.' },
      { type: 'update', text: 'Psychiatry has its own tab at the bottom of the screen, in place of Cards. Flashcards are still under Practice and in the menu.' },
      { type: 'update', text: 'On the Home page, the Psychiatry section is now near the top, right after Today, and starts with a link to the whole psychiatry track.' }
    ]
  },
  {
    version: '0.12.0', date: '2026-11-13', title: 'Writing practice sheets, and twice as many trainer words',
    items: [
      { type: 'feature', text: 'Writing practice sheet (Learn menu): print a sheet to practise writing by hand. Choose hiragana or katakana rows, kanji groups from any level, or type your own characters. Each character has a numbered model, a small picture for every stroke, grey characters to trace and empty squares. You choose the square size, the number of rows, how many characters to trace, and A4 or Letter paper. Use Print or save as PDF.' },
      { type: 'feature', text: 'Every kanji page and the stroke-order panel on the kana chart now link to a writing practice sheet for that character.' },
      { type: 'content', text: 'Verb and adjective trainer: 100 more verbs (200 in all) and 60 more adjectives (120 in all), each with its full table of forms and example sentences. Half of the new words are clinical: feelings, symptoms, medicines, treatment and ward routines. Some are N3 or from the clinical set.' },
      { type: 'feature', text: 'The trainer has a level filter (N5, N4, N3, clinical set) for both the word list and the drill.' },
      { type: 'update', text: 'The new words and sentences are drafts for review, like the rest of the Japanese. Their recorded voice clips are added automatically after this update; until then the device voice reads them.' }
    ]
  },
  {
    version: '0.11.0', date: '2026-11-13', title: 'N3 dialogues and N3 placement questions',
    items: [
      { type: 'content', text: 'Six N3 dialogues on the Speaking page, each with Listen, Shadow and Role-play: handover to the night nurse, explaining to a patient\'s mother, a patient who wants to stop her medicine, presenting a patient at the morning conference, a friend who is not sleeping (casual speech), and a phone call about a late appointment. There are now 16 dialogues.' },
      { type: 'feature', text: 'The Speaking page has a level filter (All, Starter, N5, N4, N3), like Lessons and Reading.' },
      { type: 'content', text: 'The placement test now goes up to N3: five new questions (25 in all). If you pass the N4 questions it sends you to the first N3 unit, Time and sequence; if you pass N3 as well, to the psychiatry track.' },
      { type: 'update', text: 'The new dialogue lines are drafts for review, like the rest of the Japanese. Their recorded voice clips are added automatically a few minutes after this update; until then the device voice reads them.' }
    ]
  },
  {
    version: '0.10.1', date: '2026-11-13', title: 'Recorded voice pack complete',
    items: [
      { type: 'correction', text: 'The recorded voice pack is complete: all 10,118 clips are installed. Its real size is about 210 MB, not the 150 MB estimated in the notes for 0.9.0; Save all audio for offline use downloads that much.' }
    ]
  },
  {
    version: '0.10.0', date: '2026-11-13', title: 'Stroke order for kanji and kana',
    items: [
      { type: 'feature', text: 'Stroke order for kanji. Every kanji page (all 719) now has a Stroke order card: a large diagram with numbered strokes, Play to watch the kanji being written, Next stroke to go one stroke at a time, and a row of small pictures, one for each stroke, with a dot where the stroke starts. Tap a small picture to see the kanji up to that stroke.' },
      { type: 'feature', text: 'Stroke order for kana. In the Kana trainer, tapping a hiragana or katakana on the chart still says it, and now also opens How to write under the table, with the same diagram. Combinations such as きゃ show both kana.' },
      { type: 'update', text: 'The diagrams work offline once the app has been opened online, and print with the kanji page. Stroke data comes from KanjiVG by Ulrich Apel (Creative Commons Attribution-Share Alike 3.0); the credit is on each diagram and on the About page.' }
    ]
  },
  {
    version: '0.9.0', date: '2026-11-13', title: 'Recorded Japanese voice',
    items: [
      { type: 'feature', text: 'Recorded voice. The app can now play recorded clips of a natural Japanese voice (Nanami) instead of the voice on your device: about 10,100 clips covering every dictionary word, lesson example, reading, dialogue, kana, kanji word, every form of the 100 verbs and 60 adjectives in the trainer, and every interview phrase (polite and plain), patient reply, case and clinical-tool line. The clips are recorded on GitHub after this release; until they arrive, and for anything without a clip, the app uses the device voice as before.' },
      { type: 'feature', text: 'Settings → Voice shows whether the recorded voice is installed, lets you switch between Recorded Japanese voice and Device voice, and has Save all audio for offline use (about 210 MB). Without saving, each clip is kept after the first time you play it.' },
      { type: 'update', text: 'The recorded voice follows the furigana. Where a kanji can be read in more than one way (何, 七時, 十分, 方), the voice is given that word in kana, so what you hear matches the reading you see. Words written the same but read differently (方 as かた or ほう, 一日 as いちにち or ついたち) each have their own clip.' },
      { type: 'correction', text: 'Practice cases: when a simulated patient has no specific answer, the default reply is now Japanese (はい、先生。) instead of a leftover Spanish line; a Spanish example in the goal box of the substance use screen is now English.' }
    ]
  },
  {
    version: '0.8.1', date: '2026-11-13', title: 'Japanese drinks in the alcohol notes',
    items: [
      { type: 'content', text: 'Alcohol: the drink-counting note (substance use screen, AUDIT-C, and the printed MSE sheet) now gives Japanese drinks. One standard drink of 14 g is about 120 ml of sake, so one gō (180 ml) is about 1.5; 70 ml of shōchū; 45 ml of whisky, so a single highball is about 0.7 and a double about 1.4; 250 ml of 7% chūhai; 150 ml of umeshu or wine; 350 ml of beer.' },
      { type: 'content', text: 'The questions about what a patient drinks now name sake, whisky, highballs and umeshu as well as beer, chūhai, shōchū and wine, and the withdrawal question asks for sake in gō (何合).' }
    ]
  },
  {
    version: '0.8.0', date: '2026-11-13', title: 'More reading and a bigger dictionary',
    items: [
      { type: 'content', text: 'The dictionary has more than doubled, from 1,600 to about 3,440 words. New: every example word on the kanji pages now has its own dictionary entry (about 1,130 words), about 350 N3 verbs, adjectives, adverbs, linking words and sound-symbolic words, about 150 N3 nouns, 72 N3 grammar patterns with an example each, and about 130 words for the ward and for reading charts (for example 申し送り, 所見, 訴え, 検温, 付き添い, 不穏, 独語).' },
      { type: 'content', text: '14 new reading passages, for 24 in all (Starter 2, N5 4, N4 7, N3 11). N4: a convenience store, a first visit to a clinic, a sister\'s diary. N3: commuting, stress at work, a hometown, sleep habits, a first admission, a mother\'s letter to the ward, a patient thinking about alcohol, getting ready to go home, a chat between friends in casual speech, a day of nursing notes, and a ward notice in formal written style. Each has a translation, a glossary and five questions.' },
      { type: 'feature', text: 'Reading has a level filter, and the dictionary\'s level menu and the flashcard decks by level now include N3. A new dictionary topic, "Society, ideas and abstract words".' },
      { type: 'update', text: 'Words you already saved as flashcards keep their place: word ids no longer change when the dictionary grows.' },
      { type: 'content', text: 'As with the rest of the Japanese, the new words and passages were written and then checked by a second AI reviewer, and are a draft until a native Japanese speaker reviews them.' }
    ]
  },
  {
    version: '0.7.0', date: '2026-11-13', title: 'Printable handouts',
    items: [
      { type: 'feature', text: 'Printable handout (Psychiatry → Print): build a reference sheet from the interview flow, the key or full phrases of any section, the MSE table, the 32 "what the patient may be saying" expressions, the de-escalation checklist, the discharge guide and a blank MSE write-up form. Seven ready-made sets, including a pocket booklet on A5 and a de-escalation pocket card on A6. Choose polite or plain form, English shown, hidden or as an answer key, furigana on or off, romaji on or off, paper and text size.' },
      { type: 'feature', text: 'MSE interviewer sheet: the screening questions for the clinic and wards in polite Japanese, with pages for substance use screening and brief intervention. Furigana, romaji and English can each be switched on or off before printing.' },
      { type: 'feature', text: 'Print button on every lesson and reading passage, and a new List view in Kanji that prints the kanji of a level as a table with readings and example words.' },
      { type: 'update', text: 'Printing uses the browser\'s own print window, so there is nothing to download: choose a printer, or "Save as PDF" to make a PDF file. Japanese prints with the fonts already on the phone or computer.' },
      { type: 'content', text: 'The interview-flow tips were rewritten for Japanese-speaking patients. All Japanese on the sheets is a draft for review by a native Japanese-speaking clinician; the sheets print no hospital name or crisis line unless data/hospital.js is filled in.' }
    ]
  },
  {
    version: '0.6.0', date: '2026-11-13', title: 'N3 grammar',
    items: [
      { type: 'content', text: 'A new N3 level with 24 lessons in eight units, each with a six-question quiz: Time and sequence (〜間 に, 〜うち に, 〜たび に, 〜とおり, 〜ついで に, 〜て 以来, 〜た とたん, 〜次第); Limits and extent (だけ, しか, ばかり, さえ, こそ, ほど, くらい, compound verbs such as 〜始める and 〜続ける); Causes and obligations (〜おかげ で, 〜せい で, わけ, べき, もの だ, こと だ); Conditions and relations (なら, 〜ば よかった, 〜さえ 〜ば, and compound particles such as 〜に ついて, 〜に 対して, 〜に とって, 〜に よって, 〜と して, 〜に 比べて); Contrast and concession (〜一方, 〜わり に, 〜くせ に, たとえ 〜ても, 〜と して も); Hearsay and judgement (〜そう だ, 〜との こと, 〜に 違いない, 〜おそれ が ある, 〜がち, 〜気味, 〜っぽい, 〜と いう); Feelings and attempts (〜て たまらない, 〜ず に, 〜よう と する, patterns with こと); and Casual and written styles.' },
      { type: 'content', text: 'Two of the N3 lessons are for the ward: understanding casual patient speech (〜ちゃう, 〜てる, 〜なきゃ, 〜っけ, 〜もん), and reading chart and notice Japanese (the である style, noun-ending notes, 〜あり / 〜なし, formal words).' },
      { type: 'content', text: 'The app now has 86 lessons: 6 Starter, 21 at N5, 35 at N4 and 24 at N3. The lessons page has an N3 filter. All of the Japanese is a draft for review by a native Japanese speaker.' }
    ]
  },
  {
    version: '0.5.0', date: '2026-11-13', title: 'N4 grammar, in full',
    items: [
      { type: 'content', text: '24 new N4 lessons in eight units, each with a six-question quiz: Clauses and descriptions (describing a noun with a sentence, の and こと, questions inside sentences, 〜やすい / 〜にくい / 〜すぎる); How things seem (〜そう, 〜よう, 〜みたい, 〜らしい; でしょう, かも しれません, はず); Giving and receiving (あげる, くれる, もらう and their て-forms); More て-forms (〜て しまう, 〜て おく, 〜て みる, 〜て いく, 〜て くる, 〜て ある, transitive and intransitive pairs, 〜ながら, 〜た まま, ところ, 〜た ばかり); Plans, advice and rules (the volitional form, 〜こと に する / なる, 〜よう に する / なる, advice, commands and signs); Purpose and contrast (〜ため に, 〜よう に, 〜ても, 〜の に, 〜し); Passive and causative (four lessons); and Respect language (honorific and humble forms).' },
      { type: 'content', text: 'About a third of the examples in the new lessons are lines for the clinic or ward. The app now has 62 lessons. Like the rest of the Japanese, they are a draft for review by a native Japanese speaker.' },
      { type: 'correction', text: 'On phones, a long lesson title and the previous and next lesson buttons now wrap instead of running off the side of the screen.' },
      { type: 'correction', text: 'Lesson examples now show the English under the Japanese sentence at full width. Before, the two sat side by side and long sentences were squeezed into a narrow column.' }
    ]
  },
  {
    version: '0.4.0', date: '2026-11-13', title: 'Kanji study',
    items: [
      { type: 'feature', text: 'Kanji study: 719 kanji on a chart by level (80 at JLPT N5, 166 at N4, 367 at N3 and a clinical set of 106 that the psychiatry phrases use), grouped by theme. Each kanji has its own page with meanings, on and kun readings, stroke count, example words with furigana and sound, and more words from the dictionary.' },
      { type: 'feature', text: 'Kanji drill, a group at a time, in four modes: see the kanji and choose the meaning, see the meaning and choose the kanji, see a word and choose its reading, see a word and choose its meaning. A kanji turns green on the chart after three correct answers in a row.' },
      { type: 'feature', text: 'Kanji flashcard decks for each level, and a button on every kanji page to add it to your cards. Dictionary word pages now list the kanji in the word, and a kanji typed in the search box opens its page.' },
      { type: 'content', text: 'New lesson in Foundations, "How kanji work": meanings, on and kun readings, okurigana, and how to learn kanji inside words.' },
      { type: 'update', text: 'Lessons can be filtered by level, and the app remembers the level you chose.' },
      { type: 'content', text: 'The kanji readings, meanings and example words are a draft for review by a native Japanese speaker. JLPT levels for kanji are approximate, because there is no official list.' }
    ]
  },
  {
    version: '0.3.0', date: '2026-11-13', title: 'Clinical tools',
    items: [
      { type: 'feature', text: 'Mood episode checker: the DSM-5-TR major depressive and manic or hypomanic episode criteria as questions in Japanese, with duration, impairment and specifiers, and interview paraphrases of the PHQ-9 and MDQ.' },
      { type: 'feature', text: 'Substance use screen: the DSM-5-TR criteria as questions for alcohol, tobacco, cannabis, methamphetamine, cocaine, opioids, other substances and gambling, with severity and codes, AUDIT-C and Fagerström add-ons, and a guided motivational interview.' },
      { type: 'feature', text: 'Withdrawal and agitation: what to ask and how to explain alcohol, cannabis and opioid withdrawal in Japanese (PAWSS, CIWA-Ar and COWS scorers), the agitated patient from de-escalation to restraint, a nurse monitoring script and practice cases. The English teaching reference is the same as in Hablemos.' },
      { type: 'feature', text: 'De-escalation checklist with what to say at each step, a listen-and-repeat drill and timed practice; 28 more de-escalation phrases.' },
      { type: 'feature', text: 'Discharge assessment, field by field, with 58 questions in Japanese and wording to document.' },
      { type: 'feature', text: 'Practice with simulated patients: two admission MSE cases and four discharge cases, using the same patients as the case simulations.' },
      { type: 'content', text: 'The psychiatry track now has 39 sections and 707 phrases. All of the Japanese is a draft for review by a native Japanese-speaking clinician. The tools use generic forms: no hospital name, form numbers or crisis line are preset (data/hospital.js).' }
    ]
  },
  {
    version: '0.2.0', date: '2026-11-12', title: 'The full interview, and case simulations',
    items: [
      { type: 'feature', text: 'Thirteen more interview sections (155 phrases): trauma, de-escalation, family history, personal and social history, collateral history, the MSE (abstraction, judgment and insight; describing observations), explaining diagnosis and treatment, medication, admission and discharge, children and adolescents, elderly patients, and Shea\'s validity techniques. The track now has all 27 sections and 352 phrases, in the same order as Usap Tayo.' },
      { type: 'feature', text: 'Seven case simulations: first-episode psychosis, depression with suicide risk, a manic episode, delirium in an older adult, alcohol withdrawal, an agitated patient, and over-the-counter medicine misuse with motivational interviewing. Choose what to say next and get feedback on each choice. The same cases can be role-played in Speaking.' },
      { type: 'feature', text: '"What is the patient saying?": 32 idioms, indirect statements and body-first descriptions of distress, with what each may mean and what to ask next.' },
      { type: 'feature', text: 'The point board and the listening drill now cover every section (314 patient replies). Technique notes at the top of each section link to the matching chapter of the Psychiatric Interviewing Trainer.' },
      { type: 'correction', text: 'Sentences with an ellipsis (…) now show their romaji on one line under the sentence.' },
      { type: 'content', text: 'All of this Japanese is a draft for review by a native Japanese-speaking clinician.' }
    ]
  },
  {
    version: '0.1.0', date: '2026-11-12', title: 'First version: the learn track',
    items: [
      { type: 'feature', text: 'Furigana on every kanji, a romaji line under every sentence and spaces between words. Each can be switched off in Settings or under the Aa button as you need it less; furigana can also be set to show only when you tap a word.' },
      { type: 'feature', text: 'Kana trainer: hiragana and katakana charts with sound, and a drill a row at a time (see the kana and choose the sound, see the sound and choose the kana, or listen and choose).' },
      { type: 'feature', text: '37 grammar lessons with quizzes, from the writing system and first sentences to particles, verbs, adjectives, the te-form, plain forms, keigo and the sentence patterns of a psychiatric interview.' },
      { type: 'feature', text: 'Verb and adjective trainer: 100 verbs and 60 adjectives with full conjugation tables made by rule, example sentences, and three drills (choose the form, name the form, type the form in kana or romaji).' },
      { type: 'feature', text: 'Particle guide and drill: 18 particles explained with examples, and 130 fill-in sentences.' },
      { type: 'feature', text: 'Dictionary of about 1,600 words with furigana, searchable in kanji, kana, romaji or English, with topic and JLPT-level filters. Verb and adjective entries show their conjugation. Every word can go into spaced-repetition flashcards; decks by topic and by level.' },
      { type: 'feature', text: 'Ten graded readings with glossaries and questions, ten dialogues with listen, shadow and role-play modes, and a 20-question placement test.' },
      { type: 'feature', text: 'Psychiatry track, first pass: 14 interview sections (197 phrases) in polite and plain forms, from opening and consent to mood, psychosis, risk, substances, history, cognition and closing, with the point board and the listening drill (189 patient replies).' },
      { type: 'content', text: 'All Japanese in this version is a draft for review by a native Japanese-speaking clinician. Clinical tools, case simulations and printable handouts come in later versions.' }
    ]
  }
];
