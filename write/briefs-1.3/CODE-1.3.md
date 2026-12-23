# Hanashimashō 1.6.0 (folder and file names keep "1.3"; the live app was 1.5.0 when this build started) — coder task (one Opus coder)

Read first: /home/claude/work/briefs-1.3/FACTS-1.3.md (what the writers are making), /home/claude/japanese/tools/AUTHORING.md,
and the isaymotion design rules already followed by the app (reuse its classes: .btn, .card, .row, .pill, .seg, .filter,
.callout, .page__head …; no new button styles). Study js/app.js (routes, NAV, TITLES, BLURB, V.practice), js/views.js
(V.lessons, Speaking page around line 376, dictionary page), js/pictures.js (GROUPS), js/signs.js, js/core.js (search,
App.CATS, decks), js/vocab.js, js/today.js, data/strings.js (`en` and `tl` = JAPANESE menu text), index.html, sw.js.

Work ONLY in /home/claude/ja-code (a copy of the site; `audio` is a symlink: never write into it). /home/claude/japanese is
READ ONLY. No git commands. Serve your copy with `(cd /home/claude/ja-code && setsid nohup python3 -m http.server 8770 >/dev/null 2>&1 &)`.
Writers are drafting the content files now in /home/claude/work/new-1.3/; until they finish, make SMALL seed files yourself
in /home/claude/ja-code/js/data/ with the shapes in FACTS-1.3.md (2 life picture sets with a trivial art, 2 dialogues with
`topic: 'life'`, a signs-life.js with the two groups and 3 signs, a dict-names.js with 5 names) and list them in your report
so the main chat replaces them. Seeds must pass `node tools/check-ja.js`.

## 1. Living in Japan
- Picture group `life` titled "Living in Japan" in js/pictures.js GROUPS (place it after 'town').
- Speaking page: dialogues with `topic: 'life'` get a "Living in Japan" filter chip next to the level chips (a topic filter
  that combines with level; remembered like the level filter if that one is remembered). Dialogue pages unchanged.
- Signs: the new file js/data/signs-life.js pushes 2 groups (`life`, `safety`) and signs into window.SIGNS; make sure
  the Signs page, its quiz and any print/QA code accept groups added this way (it reads SIGNS.groups dynamically: check).
- New hub page `#/life` (V.life in a new js/life.js), title "Living in Japan": a short intro (everyday Japanese for living in
  Japan off duty; "Rules differ by town: check your town's guide."), then cards linking to: the life picture sets
  (and the related existing sets: station, shops, pharmacy-counter, hospital-floor, street, buildings), the sign groups
  (life, safety, plus existing station, shop, medicine-bag), the machine panels that fit daily life (ticket machine, cash
  machine, vending machine, microwave, washing machine, air conditioner: use their real ids from signs-panels.js),
  the Living in Japan dialogues (link to each), and "Calling 119" pointing at the 119 dialogue. Build the lists from
  the data (ids above as a curated list in life.js; skip any id that does not exist, so the page never breaks).
- Register: route, NAV entry (Practice group, near Pictures and Signs), TITLES, a BLURB line, a tile on the Practice page,
  a `tl` menu string (Japanese: 日本《にほん》 の 暮《く》らし) and a `head.` string if the page heading uses one, search entry
  (core.js push like other pages), sw.js FILES, offline-files.json (added in 1.4.0: every file the app needs offline, with sizes; read js/offline.js to see how it is used and keep it exact), index.html script tags (data files before js/audio-key.js, as the others).

## 2. Grammar pattern finder
- New page `#/grammar-find` (V.grammarFind in js/grammar-find.js), title "Find a grammar pattern"; also a prominent link
  on the Lessons page ("Find a pattern") and in NAV next to Lessons.
- Index built at run time from window.LESSONS (all 277) and LESSON_EXTRA if useful: for each lesson its patterns (the part
  of the title before the first ":" split on ", " and " / "; plus the first-column cells of any table whose first header is
  "Pattern"), its English meaning (title after ":", and the summary), level, unit, review flag. Skip review lessons as
  results of their own unless nothing else matches; never list a pattern twice for the same lesson.
- Search box: matches Japanese with or without the 《》 readings (compare the surface form and the reading form; kana input
  finds kanji patterns), romaji (use the app's own romaji helper), and English words; ignore 〜 and spaces when matching.
  Level chips (All, N5 … N1) and "Browse by unit" (collapsible list of units by level with their patterns) when the box
  is empty. Each result: the pattern rendered with JA notation (furigana follows the reading-aid setting), its English
  gist, level pill, unit, and a link to `#/lessons/<id>`. Show at most 60 results with a count.
- Keyboard friendly; works offline; nothing stored except the last level chip in settings if the app does that elsewhere.
- Register as in 1 (route, NAV, TITLES, BLURB, tile, `tl` string 文法《ぶんぽう》 さがし, search entry, sw.js, offline-files.json, index.html).

## 3. Name words in the dictionary
- New category `names` ("Names") in App.CATS. Dictionary filters and word pages show it like other categories.
- Exclude `names` from: Vocabulary quiz pools (every mode), Today's practice, flashcard "all words" style decks, topic
  matching, Sentence builder sources, In context, Type it, Listening "Hear words" pools. Keep them in search, the
  dictionary page and kanji-page links. Find every place that pools dictionary words (grep App.DICT) and decide each.
- Kanji pages: name words that are now dictionary entries should link to their word page as other example words do
  (check how kanji pages link words; names were plain text before).

## 4. QA (write into /home/claude/devtools/qa/, then run against :8770 with QA_PORT=8770)
- New scripts qa/life.py and qa/grammar-find.py in the style of qa/vocab-picture.py: phone 390×844 light and dark, 360 small,
  desktop 1280; 0 horizontal overflow; console errors collected, ignoring messages containing '403' or 'net::ERR_'; no raw
  《 visible; screenshots to /tmp/qa-out/ (life_*.png, gfind_*.png); print one summary line `life: 0 overflow, errors [...]`.
  grammar-find.py must test: kana query finds a kanji pattern (e.g. ため → 〜ため), romaji query (e.g. "tame"), English
  query (e.g. "because"), level chip, unit browse, result link opens the lesson. life.py: every link on #/life opens a
  page without errors; the Speaking topic chip shows only life dialogues; Pictures shows the Living in Japan group;
  Signs shows the two new groups and the quiz runs on one of them.
- Add both scripts to qa/all.sh (after vocab-picture), with the same echo style.
- Run on :8770 and fix: routes.py, flows.py, pictures.py, signs.py (needs dispatch_event fix already in place), vocab-picture.py,
  vocab.py, vocab-modes.py, today.py, build.py, listen.py, drawer.py, heads.py, shell-lang.py (QA_PORT=8770 where supported;
  for scripts with a hard-coded 8765, run a copy with the port replaced in /tmp, do not edit them for this). Update an
  existing script's expectation ONLY when the new feature legitimately changes a count (new group, new tile, new route) and
  say which. Also: python3 $SK/scripts/check_design.py /home/claude/ja-code --browser (SK=/root/.claude/skills/synced/d9ce56c6-b800-46c9-b560-e5ffc25176bd_5c4c0173-46af-4d5d-9a6f-6634a1b1d9a1/isaymotion-app-design; delete _qa after) and
  check_sw.py: both PASS.
- `node tools/check-ja.js` 0 errors; `node --check` on every changed js file; node /home/claude/work/chk-024.js accepts the
  new group (if it warns about unknown group `life`, update chk-024 in /home/claude/devtools/write/chk-024.js AND
  /home/claude/work/chk-024.js to know it).
- Do NOT bump the version or edit the changelog (the main chat does that).

## Report (under 40 lines)
Files changed and added (paths relative to the site), seed files to replace, QA expectations you changed and why,
screenshots worth looking at (phone light: life hub, grammar finder with a result list, dictionary filtered to Names),
anything left undone.

## Changed since this brief was written (23 Dec)
Other chats shipped 1.3.0 colour themes (skins.js), 1.4.0 Offline copy panel (js/offline.js + offline-files.json) and 1.5.0 a new phone top bar and calmer Home. /home/claude/ja-code was re-copied from that main on 23 Dec: any edits you made before are gone; start again there. Use the theme tokens (new pages must look right in all 12 themes, light and dark). Add offline.py, skins/theme and top-bar related QA scripts if they exist in qa/ to the list you run.
There is no generator for offline-files.json in the repo: write one at /home/claude/devtools/write/offline-files.py
(`python3 offline-files.py <site dir>` rewrites the list from sw.js FILES with real byte sizes, keeping the other keys and
setting "cache" from sw.js VERSION). Check first that it reproduces the current file exactly for the 1.5.0 main
(/home/claude/japanese, read only: write output to /tmp and diff). The main chat will run it after the version bump.
