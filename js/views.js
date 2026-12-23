/* Views: home, search, dictionary, flashcards, lessons, reading, speaking, placement, progress, settings, What's New, About.
   Shared engine with Usap Tayo: language words come from js/lang.js (LANG); the dictionary, lessons, reading and
   dialogue data are optional and the pages say so when they are empty. */
(function () {
  const { esc, norm, shuffle, pick, icons } = App;
  const V = (App.views = {});
  const S = () => App.state;
  const LESSONS = window.LESSONS || [], READING = window.READING || [], DIALOGUES = window.DIALOGUES || [], PLACEMENT = window.PLACEMENT || [];
  const PSYCH_SECTIONS = window.PSYCH_SECTIONS || [], PSYCH_CASES = window.PSYCH_CASES || [];
  // Pages whose data has not arrived yet draw a notice instead of running on empty data (used by every module view).
  App.notYet = (el, title, what, crumbTo) => { el.innerHTML = (crumbTo ? '<div class="breadcrumb"><a href="#/psych">Psychiatry</a> / ' + esc(title) + '</div>' : '') + '<h1>' + esc(title) + '</h1>' + soon(what); return true; };
  const soon = (what) => '<div class="notice info">' + esc(what) + ' arrives in a later release of ' + esc(APP_META.name) + '. ' + esc(LANG.review) + '</div>';
  const lvPill = (lv) => '<span class="pill lv">' + esc(lv) + '</span>';
  const crumb = (items) => '<div class="breadcrumb">' + items.map(([t, h]) => (h ? '<a href="' + h + '">' + esc(t) + '</a>' : esc(t))).join(' / ') + '</div>';
  // 0.17.0: example sentence of a dictionary word (window.DICT_EX, key "tl|en" = the first two fields of its line),
  // [ja, en] or null. Indexed on first use; the first sentence for a key wins.
  let exIdx = null;
  App.exampleFor = (e) => {
    if (!e) return null;
    if (!exIdx) { exIdx = new Map(); (window.DICT_EX || []).forEach((x) => { if (x && x[0] && x[1] && !exIdx.has(x[0])) exIdx.set(x[0], [x[1], x[2] || '']); }); }
    return exIdx.get(e.tl + '|' + e.en) || null;
  };
  // Links a dialogue or reading to its listening questions (window.LISTEN_Q, 0.17.0), if it has any.
  const listenLink = (id) => (window.LISTEN_Q && Array.isArray(LISTEN_Q[id]) && LISTEN_Q[id].length ? '<a class="btn" href="#/listen?tab=story&id=' + encodeURIComponent(id) + '">' + icons.ear + ' Listening questions</a>' : '');

  /* ---------- Reusable quiz ---------- */
  // qs: [{q, opts, a, exp, cardId}]
  App.runQuiz = function (el, qs, opts) {
    opts = opts || {};
    let i = 0, right = 0;
    const draw = () => {
      if (i >= qs.length) {
        const pct = Math.round((100 * right) / qs.length);
        el.innerHTML = '<div class="card stack"><h3>' + (pct >= 80 ? LANG.quiz.great : pct >= 50 ? LANG.quiz.ok : LANG.quiz.keepGoing) + ' ' + right + ' / ' + qs.length + '</h3>' +
          '<div class="progress"><i style="width:' + pct + '%"></i></div>' +
          '<div class="row"><button class="btn primary" data-act="retry">Try again</button>' + (opts.after || '') + '</div></div>';
        el.querySelector('[data-act=retry]').onclick = () => { i = 0; right = 0; qs = shuffle(qs); draw(); };
        opts.onDone && opts.onDone(right, qs.length);
        return;
      }
      const q = qs[i];
      const order = shuffle(q.opts.map((o, k) => k));
      // q.hideQ: listening item. The text is hidden until answered; the clip plays on load and from the big button.
      const play = () => App.speak(q.say, q.rate ? { rate: q.rate } : undefined);
      el.innerHTML = '<div class="card stack"><div class="spread"><span class="eyebrow">Question ' + (i + 1) + ' of ' + qs.length + '</span>' + (q.say && !q.hideQ ? App.sayBtn(q.say) : '') + '</div>' +
        (q.hideQ
          ? '<div class="listen-q"><button class="btn primary" data-act="play" aria-label="Play again">' + App.icons.sound + ' Play again</button><span class="muted small">' + esc(q.hideQ === true ? 'Listen, then choose what the patient means.' : q.hideQ) + '</span></div><div class="tl" data-qtext hidden style="font-size:1.12rem;font-weight:600">' + esc(q.q) + '</div>'
          : '<div class="' + (q.tlq ? 'tl' : '') + '" style="font-size:1.12rem;font-weight:600">' + esc(q.q) + '</div>') + (q.sub ? '<div class="muted">' + esc(q.sub) + '</div>' : '') +
        '<div class="opts">' + order.map((k) => '<button class="opt' + (q.tlo ? ' tl' : '') + '" data-k="' + k + '">' + esc(q.opts[k]) + '</button>').join('') + '</div><div data-fb></div></div>';
      if (q.hideQ) { el.querySelector('[data-act=play]').onclick = play; setTimeout(play, 150); }
      el.querySelectorAll('.opt').forEach((b) => (b.onclick = () => {
        const k = +b.dataset.k, ok = k === q.a;
        if (ok) right++;
        App.recordAnswer(ok, q.cardId);
        el.querySelectorAll('.opt').forEach((x) => { x.disabled = true; if (+x.dataset.k === q.a) x.classList.add('right'); });
        if (!ok) b.classList.add('wrong');
        if (q.hideQ) { const qt = el.querySelector('[data-qtext]'); if (qt) qt.hidden = false; }
        el.querySelector('[data-fb]').innerHTML = '<div class="feedback ' + (ok ? 'ok' : 'no') + '">' + '<b>' + (ok ? LANG.quiz.right : LANG.quiz.wrong) + '</b> ' + esc(q.exp || '') + '</div>' +
          '<div class="row" style="margin-top:10px"><button class="btn primary" data-act="next">' + (i + 1 < qs.length ? 'Next' : 'See score') + '</button></div>';
        el.querySelector('[data-act=next]').onclick = () => { i++; draw(); };
        el.querySelector('[data-act=next]').focus();
      }));
    };
    draw();
  };

  /* ---------- Home ---------- */
  V.home = (el) => {
    const s = S();
    const decks = App.decks();
    const due = decks.find((d) => d.id === 'due').ids.length;
    const lessonsDone = Object.keys(s.done.lessons).length;
    const nextLesson = LESSONS.find((l) => !(l.id in s.done.lessons));
    const isNew = s.seenVersion !== APP_META.version;
    const tile = (h, eyebrow, title, p) => '<a class="tile" href="' + h + '"><span class="eyebrow">' + eyebrow + '</span><h3>' + title + '</h3>' + (p ? '<p>' + p + '</p>' : '') + '</a>';
    const pins = (s.pins || []).slice().reverse();
    const recent = (s.recent || []).filter((r) => !/^#\/(more|settings|progress|new|about|search)/.test(r.hash) && !App.isPinned(r.hash)).slice(0, 4);
    const sec = (id) => PSYCH_SECTIONS.find((x) => x.id === id);
    const kanaKnown0 = Object.keys(s.kana || {}).filter((k) => (s.kana[k] || 0) >= 3).length;
    // One quick drill a day, rotating so the Home screen nudges different skills (only drills that have content).
    const quick = [['#/kana', 'Kana trainer', 'Ten kana, one minute'], (App.KANJI || []).length && kanaKnown0 >= 46 && ['#/kanji?tab=drill', 'Kanji drill', 'Ten kanji from your next group'], ['#/particles', 'Particle drill', 'Ten sentences, one particle each'], ['#/verbs', 'Verb trainer', 'Ten verb forms'],
      PSYCH_SECTIONS.length && ['#/psych/listen', 'Listening drill', 'Hear 10 replies, pick the meaning'], PSYCH_SECTIONS.length && ['#/flash/psych', 'Psychiatry flashcards', 'A quick review']].filter(Boolean);
    const kanaKnown = Object.keys(s.kana || {}).filter((k) => (s.kana[k] || 0) >= 3).length;
    const qd = quick.length ? quick[Math.floor(Date.now() / 864e5) % quick.length] : null;
    // Dec 2026 hub home, the same order as Usap Tayo: headline, search, next lesson, review, sections.
    const nLessons = (window.LESSONS || []).length, streak = App.streakNow();
    const mode = (h, c, title, meta) => '<a class="hub hub--mode" href="' + h + '" style="--c:' + c + '"><span class="hub__t"><span class="hub__dot" aria-hidden="true"></span>' + title + '</span><span class="hub__m">' + meta + '</span></a>';
    const sw = (h, title, meta) => '<a class="hub" href="' + h + '"><span class="hub__t">' + title + '</span><span class="hub__m">' + meta + '</span></a>';
    const resume = nextLesson
      ? '<div class="resume"><p class="resume__k">Next lesson · ' + esc(nextLesson.level) + '</p><h2 class="resume__t">' + esc(nextLesson.title) + '</h2>' +
        '<p class="resume__m">' + esc(nextLesson.summary || '') + ' · ' + lessonsDone + '/' + nLessons + ' lessons</p>' +
        '<div class="progress" aria-hidden="true"><i style="width:' + (nLessons ? Math.round(100 * lessonsDone / nLessons) : 0) + '%"></i></div>' +
        '<a class="btn primary resume__go" href="#/lessons/' + esc(nextLesson.id) + '">' + (lessonsDone ? 'Continue lesson' : 'Start lesson') + '</a>' +
        (!s.level && PLACEMENT.length ? '<a class="resume__alt" href="#/placement"><span>Studied before?</span> Take the placement test</a>' : '') + '</div>'
      : '<div class="resume"><p class="resume__k">All lessons done</p><h2 class="resume__t">Review any lesson</h2><p class="resume__m">' + lessonsDone + '/' + nLessons + ' lessons</p>' +
        '<div class="progress" aria-hidden="true"><i style="width:100%"></i></div><a class="btn primary resume__go" href="#/lessons">Open lessons</a></div>';
    el.innerHTML = '<div class="home2">' +
      '<div><p class="home2__eyebrow">Japanese for clinicians</p><h1 class="home2__h">Japanese from zero, up to the psychiatric interview</h1></div>' +
      '<button type="button" class="home2__search" id="homeSearch"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg><span>Search kana, romaji, English</span></button>' +
      resume +
      '<div class="duo">' +
      '<a class="duo__card" href="' + (due ? '#/flash/due' : '#/flash') + '"><span class="duo__k">Today’s review</span><span class="duo__v"><b>' + due + '</b> cards due</span>' + (streak ? '<span class="duo__s">' + streak + '-day streak</span>' : '') + '</a>' +
      (V.today ? (() => { const tb = App.todayBest ? App.todayBest() : null, tm = App.todayMistakes ? App.todayMistakes() : 0;
        return '<a class="duo__card" href="#/today"><span class="duo__k">Today’s practice</span><span class="duo__s">' + (tb != null ? 'Done today: ' + tb + '%. Go again.' : tm ? tm + ' mistake' + (tm === 1 ? '' : 's') + ' first, 12 questions' : '12 mixed questions') + '</span></a>'; })() : '') + '</div>' +
      (kanaKnown < 46 ? '<div><h2 class="home2__label">Start here</h2><div class="hubs hubs--modes">' +
        mode('#/lessons/writing-systems', 'var(--sky)', 'How Japanese is written', 'Three scripts, lesson 1') +
        mode('#/kana', 'var(--good)', 'Kana trainer', kanaKnown ? kanaKnown + ' kana learned' : 'Learn hiragana') +
        mode('#/settings', 'var(--gold)', 'Reading aids', 'Furigana, romaji, spacing') + '</div></div>' : '') +
      (pins.length ? '<div><h2 class="home2__label">Pinned</h2><div class="grid">' + pins.map((p) => tile(esc(p.hash), esc(p.sec || 'Pinned'), esc(p.title))).join('') + '</div></div>' : '') +
      (recent.length ? '<div><h2 class="home2__label">Continue</h2><div class="grid">' + recent.map((r) => tile(esc(r.hash), esc(r.sec || 'Recent'), esc(r.title))).join('') + '</div></div>' : '') +
      '<div><h2 class="home2__label">Psychiatry in ' + esc(LANG.name) + '</h2><div class="hubs hubs--modes">' +
      (sec('hallucinations') ? mode('#/psych/s/hallucinations', 'var(--sky)', 'Hallucinations', 'Voices, visions, commands') : '') +
      (sec('suicide') ? mode('#/psych/s/suicide', 'var(--bad)', 'Suicide risk', 'From ideation to plan') : '') +
      (window.PSYCH_MSE_CASES && PSYCH_MSE_CASES.length ? mode('#/psych/mcases', 'var(--gold)', 'Admission MSE practice', 'Interview, then document') : '') +
      (PSYCH_SECTIONS.length ? mode('#/psych/point', 'var(--good)', 'Point board', 'The phone speaks the reply') : '') + '</div>' +
      '<p class="home2__morewrap"><a class="home2__more" href="#/psych">All ' + PSYCH_SECTIONS.length + ' interview sections ›</a></p></div>' +
      '<div><h2 class="home2__label">Learn and drill</h2><div class="swipe">' + sw('#/lessons', 'Lessons', nLessons + ' lessons') + sw('#/dict', 'Dictionary', 'Words and phrases') + (qd ? sw(qd[0], qd[1], qd[2]) : '') + sw('#/verbs', 'Verb trainer', 'Verb forms') + '</div></div>' +
      '<a class="home2__news" href="#/new">' + (isNew ? '<span class="home2__dot" aria-hidden="true"></span>' : '') + '<span>What’s new' + (APP_CHANGELOG[0] ? ': ' + esc(APP_CHANGELOG[0].title) : '') + '</span><span class="home2__see">See ›</span></a>' +
      '</div>';
    el.querySelector('#homeSearch').onclick = () => window.openSearch && window.openSearch();
  };

  /* ---------- Search results ---------- */
  V.search = (el, p, q) => {
    const term = q.q || '';
    const res = App.searchAll(term);
    const groups = {};
    res.forEach((r) => (groups[r.type] = groups[r.type] || []).push(r));
    el.innerHTML = '<h1>Search</h1><div class="row"><input class="input" id="sq" type="search" value="' + esc(term) + '" placeholder="Search ' + esc(LANG.name) + ' or English" style="flex:1;min-width:0"></div>' +
      '<p class="muted small">' + res.length + ' results' + (term ? ' for “' + esc(term) + '”' : '') + '. ' + esc(LANG.name) + ' can be typed in kanji, kana or romaji (<i>nemui</i> finds <span>眠《ねむ》い</span>).</p>' +
      Object.entries(groups).map(([g, items]) => '<h2>' + esc(g) + ' <span class="muted small">' + items.length + '</span></h2><div class="card">' +
        items.slice(0, 40).map((r) => '<div class="entry"><div class="w"><a href="' + r.route + '">' + esc(r.title) + '</a></div><div class="d muted">' + esc(r.sub || '') + '</div></div>').join('') + '</div>').join('');
    const inp = el.querySelector('#sq');
    inp.onkeydown = (e) => { if (e.key === 'Enter') App.go('#/search?q=' + encodeURIComponent(inp.value)); };
  };

  /* ---------- Dictionary ---------- */
  V.dict = (el, p, q) => {
    let dir = q.dir || 'both', cat = q.cat || '', term = q.q || '', letter = q.l || '', lvf = q.lv || '';
    const draw = () => {
      let list;
      if (term) list = App.searchDict(term, dir === 'both' ? null : dir).map((r) => Object.assign({ why: r.why }, r.e));
      else {
        list = App.DICT.filter((e) => (!cat || e.cat === cat) && (!lvf || e.lv === lvf) && (!letter || App.kanaRow(e.kn) === letter));
        if (dir === 'en') list = list.slice().sort((a, b) => a.nen.localeCompare(b.nen));
      }
      const shown = list.slice(0, 200);
      el.querySelector('#dres').innerHTML = '<p class="muted small">' + list.length + ' entries' + (list.length > 200 ? ' (showing 200)' : '') + '</p><div class="card">' +
        (shown.length ? shown.map((e) => entryHTML(e, dir === 'en')).join('') : '<p>No match. Try the dictionary form, kana or romaji.</p>') + '</div>';
    };
    const letters = LANG.letters;
    el.innerHTML = '<h1>Dictionary</h1>' + (App.DICT.length ? '' : soon('The clinical ' + LANG.name + ' dictionary')) +
      '<div class="stack"><input class="input" id="dq" type="search" placeholder="Type ' + esc(LANG.name) + ' or English (' + esc(LANG.searchExample) + ')" value="' + esc(term) + '">' +
      '<div class="spread"><div class="seg" role="group" aria-label="Direction">' +
      [['both', 'Both'], ['tl', LANG.dictDir.tl], ['en', LANG.dictDir.en]].map(([k, t]) => '<button data-dir="' + k + '" class="' + (dir === k ? 'on' : '') + '">' + t + '</button>').join('') + '</div>' +
      '<select class="input" id="dcat" style="width:auto;max-width:100%"><option value="">All topics</option>' + Object.entries(App.CATS).filter(([k]) => k === cat || App.DICT.some((e) => e.cat === k)).map(([k, t]) => '<option value="' + k + '"' + (cat === k ? ' selected' : '') + '>' + esc(t) + '</option>').join('') + '</select><select class="input" id="dlv" style="width:auto;max-width:100%"><option value="">All levels</option>' + Object.entries(App.LEVELS).filter(([k]) => App.DICT.some((e) => e.lv === k)).map(([k, t]) => '<option value="' + k + '"' + (lvf === k ? ' selected' : '') + '>' + esc(t) + '</option>').join('') + '</select></div>' +
      '<div class="letters" data-norj aria-label="Browse by kana row">' + letters.map((L) => '<button data-l="' + L + '" class="' + (letter === L ? 'on' : '') + '">' + L.toUpperCase() + '</button>').join('') + '</div></div><div id="dres" style="margin-top:12px"></div>';
    const dq = el.querySelector('#dq');
    let t;
    dq.oninput = () => { clearTimeout(t); t = setTimeout(() => { term = dq.value; letter = ''; draw(); }, 150); };
    el.querySelectorAll('[data-dir]').forEach((b) => (b.onclick = () => { dir = b.dataset.dir; el.querySelectorAll('[data-dir]').forEach((x) => x.classList.toggle('on', x === b)); draw(); }));
    el.querySelector('#dcat').onchange = (e) => { cat = e.target.value; term = ''; dq.value = ''; draw(); };
    el.querySelector('#dlv').onchange = (e) => { lvf = e.target.value; term = ''; dq.value = ''; draw(); };
    el.querySelectorAll('[data-l]').forEach((b) => (b.onclick = () => { letter = letter === b.dataset.l ? '' : b.dataset.l; term = ''; dq.value = ''; el.querySelectorAll('[data-l]').forEach((x) => x.classList.toggle('on', x.dataset.l === letter)); draw(); }));
    draw();
    if (!term) setTimeout(() => window.innerWidth > 860 && dq.focus(), 0);
  };
  function entryHTML(e, enFirst) {
    const inDeck = !!S().srs[e.id];
    const head = enFirst ? '<div class="w" style="font-family:var(--font-ui)">' + esc(e.en) + '</div>' : '<div class="w"><a href="#/dict/' + e.id + '">' + esc(e.tl) + '</a></div>';
    const body = enFirst ? '<div class="d"><a class="tl" href="#/dict/' + e.id + '" style="font-weight:600">' + esc(e.tl) + '</a> <span class="muted small">' + esc(App.POS[e.pos] || '') + '</span></div>' : '<div class="d">' + esc(e.en) + ' <span class="muted small">' + esc(App.POS[e.pos] || '') + (e.lv ? ' · ' + esc(e.lv) : '') + '</span></div>';
    return '<div class="entry">' + head + '<div class="acts">' + App.sayBtn(e.tl, e.tl) +
      '<button class="say" data-addcard="' + e.id + '" title="' + (inDeck ? 'In your review deck' : 'Add to flashcards') + '" aria-label="Add to flashcards">' + (inDeck ? icons.check : icons.plus) + '</button></div>' +
      body + (e.note ? '<div class="nn">' + esc(e.note) + '</div>' : '') + (e.why ? '<div class="nn">Matched by ' + esc(e.why) + '</div>' : '') + '</div>';
  }
  App.entryHTML = entryHTML;

  V.word = (el, p) => {
    const e = App.dictById[p.id];
    if (!e) { el.innerHTML = '<p>Word not found. <a href="#/dict">Back to dictionary</a></p>'; return; }
    const phrases = [];
    if (e.ftl.length > 1) PSYCH_SECTIONS.forEach((s) => s.phrases.forEach((ph, i) => { if (App.flat(ph.f + ' ' + (ph.c || '')).includes(e.ftl)) phrases.push([s, ph, i]); }));
    // Verbs and adjectives get their conjugation table from the rules in js/conjugate.js.
    const vg = JConj.groupFor(e.tl, e.pos), isAdj = e.pos === 'ai' || e.pos === 'an';
    const ex = App.exampleFor(e);
    const conj = vg && !/ /.test(e.tl) ? App.conjTable(JConj.verb(e.pos === 'vs' ? e.tl + 'する' : e.tl, vg), JConj.VERB_FORMS, 2) : isAdj && !/ /.test(e.tl) ? App.conjTable(JConj.adj(e.tl, e.pos === 'ai' ? 'i' : 'na'), JConj.ADJ_FORMS, 2) : '';
    el.innerHTML = crumb([['Dictionary', '#/dict'], [JA.speak(e.tl)]]) +
      '<div class="card stack"><div class="spread"><h1 class="tl" style="margin:0">' + esc(e.tl) + '</h1><div class="row">' + App.sayBtn(e.tl) +
      '<button class="btn sm" data-addcard="' + e.id + '">' + (S().srs[e.id] ? icons.check + ' In deck' : icons.plus + ' Add to flashcards') + '</button></div></div>' +
      '<div class="muted" data-noja>' + esc(JA.compact(JA.kana(e.tl))) + ' · ' + esc(JA.romaji(e.tl)) + '</div>' +
      '<div style="font-size:1.15rem">' + esc(e.en) + '</div><div class="row"><span class="pill">' + esc(App.POS[e.pos] || e.pos) + '</span><a class="pill" href="#/dict?cat=' + e.cat + '">' + esc(App.CATS[e.cat] || e.cat) + '</a>' + (e.lv ? '<a class="pill" href="#/dict?lv=' + e.lv + '">' + esc(e.lv) + '</a>' : '') + '</div>' +
      (ex ? '<div class="word-ex"><span class="eyebrow">Example</span><div class="row word-ex-ja"><span class="tl">' + esc(ex[0]) + '</span>' + App.sayBtn(ex[0], ex[0]) + '</div><div class="muted">' + esc(ex[1]) + '</div></div>' : '') +
      (e.note ? '<div class="notice info">' + esc(e.note) + '</div>' : '') +
      (App.kanjiChips && App.kanjiChips(e.tl) ? '<div><div class="small muted" style="margin-bottom:6px">Kanji in this word</div>' + App.kanjiChips(e.tl) + '</div>' : '') + '</div>' +
      (conj ? '<h2 style="margin-top:18px">' + (isAdj ? 'Forms' : 'Conjugation') + '</h2><div class="card">' + conj + '</div><p class="small muted">Formed by rule from the dictionary form. Practise these in the <a href="#/verbs' + (isAdj ? '?tab=adj' : '') + '">' + (isAdj ? 'adjective' : 'verb') + ' trainer</a>.</p>' : '') +
      (phrases.length ? '<h2 style="margin-top:18px">In psychiatry phrases</h2><div class="card">' + phrases.slice(0, 8).map(([s, ph, i]) => '<div class="entry"><div class="w"><a href="#/psych/s/' + s.id + '?p=' + i + '">' + esc(ph.f) + '</a></div><div class="d muted">' + esc(ph.en) + '</div></div>').join('') + '</div>' : '');
  };
  // Table of forms: rows [id, label, gloss, tier]; tiers above maxTier go behind "More forms".
  App.conjTable = (forms, defs, maxTier) => {
    if (!forms) return '';
    const row = ([k, label, gloss]) => (forms[k] ? '<tr><th><span>' + esc(label) + '</span>' + (gloss ? '<small>' + esc(gloss) + '</small>' : '') + '</th><td class="tl">' + esc(forms[k]) + ' ' + App.sayBtn(forms[k]) + '</td></tr>' : '');
    const main = defs.filter((d) => d[3] <= (maxTier || 9)), more = defs.filter((d) => d[3] > (maxTier || 9));
    return '<table class="conj-table">' + main.map(row).join('') + '</table>' + (more.length ? '<details style="margin-top:8px"><summary class="small">More forms</summary><table class="conj-table">' + more.map(row).join('') + '</table></details>' : '');
  };

  /* ---------- Flashcards ---------- */
  // Back of a dictionary-word card: one button per kanji of the word that has a stroke-order diagram (0.15.0).
  // Each opens the same panel as on a kanji card, under this row; a second tap on the same kanji closes it.
  const wordStrokes = (tl) => {
    const ks = [...new Set([...String(tl || '').replace(/《[^》]*》/g, '')].filter((ch) => App.kanjiBy && App.kanjiBy[ch] && App.strokes.has(ch)))];
    if (!ks.length) return '';
    return '<div class="row so-fc so-fc-word" data-noja style="justify-content:center"><span class="small muted">Stroke order:</span>' +
      ks.map((ch) => '<button type="button" class="btn sm so-fc-k" lang="ja" data-so-open="' + esc(ch) + '" aria-expanded="false" aria-label="Stroke order of ' + esc(ch) + '">' + esc(ch) + '</button>').join('') + '</div>';
  };

  V.flash = (el) => {
    const decks = App.decks();
    const groups = {};
    decks.forEach((d) => (groups[d.group] = groups[d.group] || []).push(d));
    const now = Date.now();
    el.innerHTML = '<h1>Flashcards</h1><p class="muted">Spaced repetition: cards you know come back less often, cards you miss come back sooner. Wrong answers anywhere in the app go to <b>My mistakes</b>.</p>' +
      '<div class="row" style="margin-bottom:12px"><span class="muted small">Card front:</span><div class="seg" role="group">' +
      [['tl-en', LANG.cardDir['tl-en']], ['en-tl', LANG.cardDir['en-tl']]].map(([k, t]) => '<button data-dirc="' + k + '" class="' + (S().settings.cardDir === k ? 'on' : '') + '">' + t + '</button>').join('') + '</div></div>' +
      Object.entries(groups).map(([g, ds]) => '<h2>' + esc(g) + '</h2><div class="grid">' + ds.map((d) => {
        const seen = d.ids.filter((id) => S().srs[id]).length;
        const due = d.ids.filter((id) => S().srs[id] && S().srs[id].due <= now).length;
        const disabled = !d.ids.length;
        return '<a class="tile" href="' + (disabled ? '#/flash' : '#/flash/' + d.id) + '"' + (disabled ? ' aria-disabled="true" style="opacity:.6"' : '') + '><h3>' + esc(d.name) + '</h3><p>' + d.ids.length + ' cards · ' + seen + ' learned</p><div class="meta row">' + (due ? '<span class="pill warn">' + due + ' due</span>' : '') + (d.id === 'mistakes' && !d.ids.length ? '<span class="pill good">No mistakes yet</span>' : '') + '</div></a>';
      }).join('') + '</div>').join('');
    el.querySelectorAll('[data-dirc]').forEach((b) => (b.onclick = () => { S().settings.cardDir = b.dataset.dirc; App.save(); V.flash(el); }));
  };

  V.review = (el, p) => {
    const deck = App.decks().find((d) => d.id === p.deck);
    if (!deck) { el.innerHTML = '<p>Deck not found. <a href="#/flash">All decks</a></p>'; return; }
    let queue = p.deck === 'mistakes' ? shuffle(deck.ids) : App.srsQueue(deck.ids);
    let i = 0, flipped = false, done = 0;
    const enFirst = S().settings.cardDir === 'en-tl';
    const draw = () => {
      if (i >= queue.length) {
        el.innerHTML = crumb([['Flashcards', '#/flash'], [deck.name]]) + '<div class="card stack" style="text-align:center"><h2>' + (done ? LANG.quiz.done + ' ' + done + ' cards reviewed.' : 'Nothing due in this deck right now.') + '</h2>' +
          '<p class="muted">' + (done ? 'Come back tomorrow for the next reviews.' : 'You have reviewed everything due and reached today\'s new-card limit for this deck.') + '</p>' +
          '<div class="row" style="justify-content:center"><a class="btn primary" href="#/flash">All decks</a><button class="btn" data-act="cram">Practice anyway</button></div></div>';
        el.querySelector('[data-act=cram]').onclick = () => { queue = pick(deck.ids, 20); i = 0; draw(); };
        return;
      }
      const c = App.cardFor(queue[i]);
      if (!c) { i++; draw(); return; }
      const front = enFirst ? esc(c.en) : esc(c.tl), back = enFirst ? esc(c.tl) : esc(c.en);
      const cex = c.id.startsWith('d') ? App.exampleFor(App.dictById[c.id]) : null;
      el.innerHTML = crumb([['Flashcards', '#/flash'], [deck.name]]) +
        '<div class="spread" style="margin-bottom:8px"><span class="muted small">' + (i + 1) + ' / ' + queue.length + (S().srs[c.id] ? '' : ' · <span class="pill">new</span>') + '</span>' + App.sayBtn(c.say || c.tl) + '</div>' +
        '<div class="progress" style="margin-bottom:12px"><i style="width:' + Math.round((100 * i) / queue.length) + '%"></i></div>' +
        '<div class="card flash" id="fc" tabindex="0" role="button" aria-label="Flip card"><div>' +
        '<div class="front" style="' + (enFirst ? 'font-family:var(--font-ui);font-size:1.35rem' : '') + '">' + front + '</div>' +
        (flipped ? '<div class="back ' + (enFirst ? 'tl' : '') + '">' + back + '</div>' + (cex ? '<div class="fc-ex"><div class="row fc-ex-ja"><span class="tl">' + esc(cex[0]) + '</span>' + App.sayBtn(cex[0], cex[0]) + '</div><div class="muted">' + esc(cex[1]) + '</div></div>' : '') + (c.alt ? '<div class="hint tl">Also: ' + esc(c.alt) + '</div>' : '') + (c.note ? '<div class="hint">' + esc(c.note) + '</div>' : '') + (c.sub ? '<div class="hint">' + esc(c.sub) + '</div>' : '') : '<div class="hint">Tap or press Space to show the answer</div>') +
        '</div></div>' +
        (flipped ? '<div class="grade" style="margin-top:12px">' + [['again', 'Again', 0], ['', 'Hard', 1], ['good', 'Good', 2], ['', 'Easy', 3]].map(([cls, t, g]) => '<button class="' + cls + '" data-g="' + g + '">' + t + '<small>' + App.nextLabel(c.id, g) + '</small></button>').join('') + '</div><p class="muted small" style="text-align:center">Keys: 1 Again · 2 Hard · 3 Good · 4 Easy</p>' +
          (c.id.startsWith('k:') && App.strokes ? '<div class="row so-fc" style="justify-content:center">' + App.strokes.button(c.id.slice(2), 'Stroke order', 'btn sm') + '</div>' : '') +
          (c.id.startsWith('d') && App.strokes ? wordStrokes(c.tl) : '') : '');
      const fc = el.querySelector('#fc');
      fc.onclick = (ev) => { if (ev.target.closest('.say')) return; if (!flipped) { flipped = true; if (!enFirst) App.speak(c.say || c.tl); draw(); } };
      el.querySelectorAll('[data-g]').forEach((b) => (b.onclick = () => grade(+b.dataset.g, c)));
    };
    const grade = (g, c) => { App.srsGrade(c.id, g); done++; if (g === 0) queue.push(c.id); i++; flipped = false; draw(); };
    App.keyHandler = (e) => {
      if (e.target.matches('input,textarea,select')) return;
      if (e.key === ' ' && !flipped) { e.preventDefault(); flipped = true; draw(); }
      else if (flipped && ['1', '2', '3', '4'].includes(e.key)) { const c = App.cardFor(queue[i]); c && grade(+e.key - 1, c); }
    };
    draw();
  };

  /* ---------- Lessons ---------- */
  V.lessons = (el, p, q) => {
    // Level filter (?lv=N5 …): with many lessons, one level at a time is easier to scan. The choice is remembered.
    const lvs = LANG.levels.filter((lv) => LESSONS.some((l) => l.level === lv));
    q = q || {};
    const lv = q.lv === 'all' ? '' : lvs.includes(q.lv) ? q.lv : lvs.includes(S().lessonLevel) && !q.lv ? S().lessonLevel : '';
    if ((S().lessonLevel || '') !== lv) { S().lessonLevel = lv; App.save(); }
    const units = {};
    LESSONS.filter((l) => !lv || l.level === lv).forEach((l) => (units[l.unit] = units[l.unit] || []).push(l));
    const doneIn = (k) => LESSONS.filter((l) => (!k || l.level === k) && l.id in S().done.lessons).length + ' / ' + LESSONS.filter((l) => !k || l.level === k).length;
    el.innerHTML = '<h1>Lessons</h1>' + (LESSONS.length ? '<p class="muted">Short grammar lessons in order, from the writing system to the forms you need for an interview, each with a quiz. Tap the speaker on any example to hear it.</p>' : soon('The ' + LANG.name + ' lessons')) +
      (LESSONS.length ? '<p class="noprint" style="margin:0 0 12px"><a class="btn" href="#/grammar-find" id="lfind">' + icons.search + ' Find a pattern</a> <span class="muted small">Look up any grammar pattern by its Japanese, romaji or English meaning.</span></p>' : '') +
      (lvs.length > 1 ? '<div class="row" style="flex-wrap:wrap;gap:8px;margin-bottom:4px"><div class="seg" role="group" aria-label="Level">' + [['', 'All']].concat(lvs.map((k) => [k, k])).map(([k, t]) => '<a role="button" href="#/lessons?lv=' + (k || 'all') + '" class="' + (lv === k ? 'on' : '') + '">' + esc(t) + '</a>').join('') + '</div><span class="pill">' + doneIn(lv) + ' done</span></div>' : '') +
      Object.entries(units).map(([u, ls]) => '<h2>' + esc(u) + '</h2><div class="grid">' + ls.map((l) => {
        const sc = S().done.lessons[l.id];
        return '<a class="tile" href="#/lessons/' + l.id + '"><div class="row">' + lvPill(l.level) + (l.review ? reviewPill : '') + (sc != null ? '<span class="pill good">' + icons.check.replace('<svg', '<svg width="12" height="12"') + ' ' + sc + '%</span>' : '') + '</div><h3 style="margin-top:6px">' + esc(l.title) + '</h3><p>' + esc(l.summary) + '</p></a>';
      }).join('') + '</div>').join('');
  };
  /* 0.23.0 lesson extras (window.LESSON_EXTRA[id], js/data/lesson-extra-*.js): "Common mistakes" and "More examples" after
     the body (inside .lesson-body, so they print and get speaker buttons like the body's examples), and a second quiz
     "More practice" after the lesson's own, best score in state.done.lessonMore[id] (lesson completion stays
     done.lessons). The WRONG line of a mistake is struck through and never spoken: it is not an .ex and has no data-say.
     Review lessons (review: true) get a "Review" pill here and on the lessons list; they count as lessons everywhere.
     App.lessonLinks: functions (lesson) => HTML, drawn in a row under the quizzes (e.g. a "Practise this grammar" link
     from a drill module); each returns '' when it has nothing for that lesson. */
  const reviewPill = '<span class="pill rv">Review</span>';
  App.lessonLinks = App.lessonLinks || [];
  const lessonExtra = (id) => { const x = window.LESSON_EXTRA && Object.prototype.hasOwnProperty.call(LESSON_EXTRA, id) ? LESSON_EXTRA[id] : null; return x && typeof x === 'object' ? x : null; };
  const extraHTML = (x) => {
    const mis = (x.mistakes || []).filter((m) => Array.isArray(m) && m[0] && m[1]), more = (x.more || []).filter((m) => Array.isArray(m) && m[0]);
    if (!mis.length && !more.length) return '';
    return '<div class="lesson-body lx">' +
      (mis.length ? '<h2>Common mistakes</h2><div class="lx-mist">' + mis.map(([bad, good, why]) =>
        '<div class="lx-m"><div class="lx-bad"><span class="lx-mk" aria-hidden="true">✗</span><span class="sr-only">Wrong: </span><s>' + esc(bad) + '</s></div>' +
        '<div class="ex lx-ok"><b>' + esc(good) + '</b><span>' + esc(why || '') + '</span></div></div>').join('') + '</div>' : '') +
      (more.length ? '<h2>More examples</h2>' + more.map(([ja, en]) => '<div class="ex"><b>' + esc(ja) + '</b><span>' + esc(en || '') + '</span></div>').join('') : '') +
      '</div>';
  };
  // 0.24.0: picture embeds in a lesson body (<div class="pic-embed" data-pic="<set id>">) are mounted by the pictures module
  // (js/pictures.js); they stay in the page, so App.printPage prints them too. An unknown set id shows nothing, logs nothing.
  App.mountPics = (root) => {
    if (!root || !App.pictures || typeof App.pictures.embed !== 'function') return;
    root.querySelectorAll('.pic-embed[data-pic]').forEach((d) => { try { App.pictures.embed(d, d.dataset.pic); } catch (e) { d.innerHTML = ''; } });
  };
  V.lesson = (el, p) => {
    const l = LESSONS.find((x) => x.id === p.id);
    if (!l) { el.innerHTML = '<p>Lesson not found.</p>'; return; }
    const idx = LESSONS.indexOf(l), next = LESSONS[idx + 1], prev = LESSONS[idx - 1];
    const x = lessonExtra(l.id), xq = x && Array.isArray(x.quiz) ? x.quiz.filter((k) => Array.isArray(k) && Array.isArray(k[1])) : [];
    const links = App.lessonLinks.map((f) => { try { return f(l) || ''; } catch (e) { return ''; } }).join('');
    el.innerHTML = crumb([['Lessons', '#/lessons'], [l.title]]) + '<div class="row">' + lvPill(l.level) + (l.review ? reviewPill : '') + '<span class="muted small">' + esc(l.unit) + '</span><button class="btn sm noprint" id="lprint" style="margin-left:auto">' + icons.book + ' Print</button></div><h1 style="margin-top:6px">' + esc(l.title) + '</h1>' +
      (l.draft ? '<div class="notice warn" style="margin-bottom:12px">Draft for review: the ' + esc(LANG.name) + ' lines in this lesson are practice wording pending review by a native Japanese speaker.</div>' : '') +
      '<div class="lesson-body">' + l.body.replace(/<table>/g, '<div class="tablewrap"><table>').replace(/<\/table>/g, '</table></div>') + '</div>' +
      (App.strokes && App.strokes.kanaCard ? App.strokes.kanaCard(l) : '') +
      (x ? extraHTML(x) : '') +
      '<h2 style="margin-top:20px">Check yourself</h2><div id="lq"></div>' +
      (xq.length ? '<h2 style="margin-top:20px">More practice</h2><div id="lq2"></div>' : '') +
      (links ? '<div class="row noprint lx-links" style="margin-top:14px">' + links + '</div>' : '') +
      '<div class="spread prevnext" style="margin-top:16px">' + (prev ? '<a class="btn" href="#/lessons/' + prev.id + '">← ' + esc(prev.title) + '</a>' : '<span></span>') + (next ? '<a class="btn" href="#/lessons/' + next.id + '">' + esc(next.title) + ' →</a>' : '') + '</div>';
    el.querySelector('#lprint').onclick = () => App.printPage();
    App.mountPics(el);
    // speak buttons for examples
    el.querySelectorAll('.lesson-body .ex').forEach((ex) => { const b = ex.querySelector('b'); if (b) { ex.style.gridTemplateColumns = 'minmax(0,1fr) auto'; const btn = document.createElement('div'); btn.innerHTML = App.sayBtn(b.textContent); btn.style.gridRow = '1 / span 2'; btn.style.gridColumn = '2'; ex.appendChild(btn.firstChild); } });
    App.runQuiz(el.querySelector('#lq'), l.quiz.map(([q, opts, a, exp]) => ({ q, opts, a, exp })), {
      onDone: (r, n) => { const pct = Math.round((100 * r) / n); S().done.lessons[l.id] = Math.max(pct, S().done.lessons[l.id] || 0); App.activity(10); }
    });
    if (xq.length) App.runQuiz(el.querySelector('#lq2'), xq.map(([q, opts, a, exp]) => ({ q, opts, a, exp })), {
      onDone: (r, n) => { const d = S().done, m = d.lessonMore && typeof d.lessonMore === 'object' ? d.lessonMore : (d.lessonMore = {}); m[l.id] = Math.max(Math.round((100 * r) / n), m[l.id] || 0); App.activity(5); }
    });
  };

  /* ---------- Reading ---------- */
  V.reading = (el, p, q) => {
    // Level filter (?lv=N4 …), remembered like the one on the lessons page.
    const lvs = LANG.levels.filter((k) => READING.some((r) => r.level === k));
    q = q || {};
    const lv = q.lv === 'all' ? '' : lvs.includes(q.lv) ? q.lv : lvs.includes(S().readingLevel) && !q.lv ? S().readingLevel : '';
    if ((S().readingLevel || '') !== lv) { S().readingLevel = lv; App.save(); }
    const doneN = READING.filter((r) => (!lv || r.level === lv) && S().done.reading[r.id] != null).length, allN = READING.filter((r) => !lv || r.level === lv).length;
    el.innerHTML = '<h1>Reading</h1>' + (READING.length ? '' : soon(LANG.name + ' reading passages')) + '<p class="muted">Read the ' + esc(LANG.name) + ' first. Reveal the translation only when you need it, then answer the questions. Passages marked <span class="pill warn">clinical</span> practice psychiatric content.</p>' +
      (lvs.length > 1 ? '<div class="row" style="flex-wrap:wrap;gap:8px;margin-bottom:10px"><div class="seg" role="group" aria-label="Level">' + [['', 'All']].concat(lvs.map((k) => [k, k])).map(([k, t]) => '<a role="button" href="#/reading?lv=' + (k || 'all') + '" class="' + (lv === k ? 'on' : '') + '">' + esc(t) + '</a>').join('') + '</div><span class="pill">' + doneN + ' / ' + allN + ' done</span></div>' : '') + '<div class="grid">' +
      READING.filter((r) => !lv || r.level === lv).map((r) => '<a class="tile" href="#/reading/' + r.id + '"><div class="row">' + lvPill(r.level) + (r.psych ? '<span class="pill warn">clinical</span>' : '') + (S().done.reading[r.id] != null ? '<span class="pill good">' + S().done.reading[r.id] + '%</span>' : '') + '</div><h3 class="tl" style="margin-top:6px">' + esc(r.title) + '</h3><p>' + esc(r.titleEn) + '</p></a>').join('') + '</div>';
  };
  V.passage = (el, p) => {
    const r = READING.find((x) => x.id === p.id);
    if (!r) { el.innerHTML = '<p>Passage not found.</p>'; return; }
    let showTr = false;
    const draw = () => {
      el.querySelector('#pbody').innerHTML = r.tl.map((t, i) => '<p>' + esc(t) + '</p>' + (showTr ? '<p class="tr">' + esc(r.en[i]) + '</p>' : '')).join('');
      el.querySelector('#trbtn').textContent = showTr ? 'Hide translation' : 'Show translation';
    };
    el.innerHTML = crumb([['Reading', '#/reading'], [r.title]]) + '<div class="row">' + lvPill(r.level) + '</div><h1 class="tl" style="margin-top:6px">' + esc(r.title) + '</h1><p class="muted">' + esc(r.titleEn) + '</p>' +
      '<div class="row noprint"><button class="btn" id="readall">' + icons.sound + ' Listen</button><button class="btn" id="trbtn"></button><button class="btn" id="rprint">' + icons.book + ' Print</button>' + listenLink(r.id) + '</div>' +
      '<div class="card passage" id="pbody" style="margin-top:12px"></div>' +
      '<h2 style="margin-top:16px">Glossary</h2><div class="gloss">' + r.gloss.map(([t, e]) => '<span><b>' + esc(t) + '</b> — ' + esc(e) + '</span>').join('') + '</div>' +
      '<h2 style="margin-top:16px">Questions</h2><div id="rq"></div>';
    el.querySelector('#trbtn').onclick = () => { showTr = !showTr; draw(); };
    el.querySelector('#readall').onclick = () => App.speakAll(r.tl, 350);
    el.querySelector('#rprint').onclick = () => App.printPage();
    draw();
    App.runQuiz(el.querySelector('#rq'), r.q.map(([q, opts, a, exp]) => ({ q, opts, a, exp, tlq: JA.hasJa(q) && !/[A-Za-z]{3}/.test(q) })), {
      onDone: (rt, n) => { S().done.reading[r.id] = Math.max(Math.round((100 * rt) / n), S().done.reading[r.id] || 0); App.activity(10); }
    });
  };

  /* ---------- Speaking ---------- */
  const TOPICS = [['life', 'Living in Japan']];   // dialogue topics with a filter chip (d.topic)
  V.speak = (el, p, q) => {
    // Level filter (?lv=N3 …), remembered like the ones on the lessons and reading pages. It applies to the dialogues, not the clinical cases.
    q = q || {};
    const lvs = LANG.levels.filter((k) => DIALOGUES.some((d) => d.level === k));
    const lv = q.lv === 'all' ? '' : lvs.includes(q.lv) ? q.lv : lvs.includes(S().speakLevel) && !q.lv ? S().speakLevel : '';
    if ((S().speakLevel || '') !== lv) { S().speakLevel = lv; App.save(); }
    // 1.6.0: topic filter (?topic=life …, "Living in Japan" dialogues carry topic: 'life'); combines with the level and is remembered like it.
    const tps = TOPICS.filter(([k]) => DIALOGUES.some((d) => d.topic === k)).map(([k]) => k);
    const tp = q.topic === 'all' ? '' : tps.includes(q.topic) ? q.topic : tps.includes(S().speakTopic) && !q.topic ? S().speakTopic : '';
    if ((S().speakTopic || '') !== tp) { S().speakTopic = tp; App.save(); }
    const shown = DIALOGUES.filter((d) => (!lv || d.level === lv) && (!tp || d.topic === tp)), doneN = shown.filter((d) => S().done.dialogues[d.id] != null).length;
    el.innerHTML = '<h1>Speaking</h1>' + (DIALOGUES.length || PSYCH_CASES.length ? '' : soon(LANG.name + ' dialogues')) + speechSupportNote() +
      '<p class="muted">Each dialogue has three modes: <b>Listen</b> to the whole conversation, <b>Shadow</b> each line after the audio, and <b>Role-play</b>, where your lines are hidden and you say them from the English cue. </p>' +
      (lvs.length > 1 || tps.length ? '<div class="row" style="flex-wrap:wrap;gap:8px;margin-bottom:10px">' + (lvs.length > 1 ? '<div class="seg" role="group" aria-label="Level">' + [['', 'All']].concat(lvs.map((k) => [k, k])).map(([k, t]) => '<a role="button" href="#/speak?lv=' + (k || 'all') + '" class="' + (lv === k ? 'on' : '') + '">' + esc(t) + '</a>').join('') + '</div>' : '') +
        (tps.length ? '<div class="seg" role="group" aria-label="Topic">' + [['', 'All topics']].concat(TOPICS.filter(([k]) => tps.includes(k))).map(([k, t]) => '<a role="button" href="#/speak?topic=' + (k || 'all') + '" data-topic="' + (k || 'all') + '" class="' + (tp === k ? 'on' : '') + '"' + (tp === k ? ' aria-current="true"' : '') + '>' + esc(t) + '</a>').join('') + '</div>' : '') +
        '<span class="pill">' + doneN + ' / ' + shown.length + ' done</span></div>' : '') +
      (shown.length ? '' : '<div class="notice info">No dialogues for this level and topic yet.</div>') + '<div class="grid">' +
      shown.map((d) => '<a class="tile" href="#/speak/' + d.id + '"><div class="row">' + lvPill(d.level) + (d.topic === 'life' ? '<span class="pill">Living in Japan</span>' : '') + (S().done.dialogues[d.id] != null ? '<span class="pill good">' + S().done.dialogues[d.id] + '%</span>' : '') + '</div><h3 style="margin-top:6px">' + esc(d.title) + '</h3><p>' + d.lines.length + ' lines · you are ' + esc(d.roles[d.you]) + '</p></a>').join('') + '</div>' +
      (PSYCH_CASES.length ? '<h2 style="margin-top:18px">Clinical dialogues</h2><div class="grid">' + PSYCH_CASES.map((c) => '<a class="tile" href="#/speak/case-' + c.id + '"><div class="row">' + lvPill(c.level) + '<span class="pill warn">clinical</span>' + (c.role === 'nurse' ? '<span class="pill">nurse</span>' : '') + '</div><h3 style="margin-top:6px">' + esc(c.title) + '</h3><p>Role-play the best-practice interview lines.</p></a>').join('') + '</div>' : '');
  };
  function speechSupportNote() {
    const st = App.audioStatus();
    const parts = [];
    if (st.pack) { /* recorded audio covers the app's phrases */ }
    else if (st.voiceKind === 'native' || st.voiceKind === 'chosen') { /* device voice for the language */ }
    
    else parts.push(App.canSpeak ? 'No ' + LANG.voiceName + ' voice was found on this device, so audio will not sound right. See Settings → Voice for how to add one.' : 'This browser has no text-to-speech.');
    if (!App.canListen) parts.push('Speech scoring isn\'t available in this browser (it works best in Chrome). You can still use <b>Record</b> to compare.');
    return parts.length ? '<div class="notice" style="margin-bottom:12px">' + parts.join(' ') + ' <a href="#/settings">Voice settings</a></div>' : '';
  }

  App.speechSupportNote = speechSupportNote;
  // Turn a case into a dialogue: patient line + best clinician response
  App.caseDialogue = (c) => {
    const lines = [];
    c.steps.forEach((s) => { lines.push([1, s.line[0], s.line[1], null, s.who]); const best = s.choices.find((x) => x.score === 2); lines.push([0, best.tl, best.en]); });
    return { id: 'case-' + c.id, level: c.level, title: c.title + ' (clinical)', roles: [c.role === 'nurse' ? 'You (nurse)' : 'You (doctor)', 'Patient/family'], role: c.role === 'nurse' ? 'nurse' : 'doctor', you: 0, lines, setting: c.setting };
  };
  V.dialogue = (el, p) => {
    const d = p.id.startsWith('case-') ? App.caseDialogue(PSYCH_CASES.find((c) => 'case-' + c.id === p.id) || PSYCH_CASES[0]) : DIALOGUES.find((x) => x.id === p.id);
    if (!d) { el.innerHTML = '<p>Dialogue not found.</p>'; return; }
    let mode = 'listen', step = 0, scores = [], rec = null, recUrl = {};
    const reg = S().settings.register;
    const textOf = (l) => (reg === 'c' && l[3] ? l[3] : l[1]);
    const draw = () => {
      const lines = d.lines.map((l, i) => {
        const me = l[0] === d.you, hidden = mode === 'role' && me && i >= step, active = mode !== 'listen' && i === step;
        const who = l[4] || d.roles[l[0]];
        return '<div class="line' + (me ? ' me' : '') + (hidden ? ' masked' : '') + '"' + (active ? ' style="outline:2px solid var(--gold)"' : '') + (mode !== 'listen' && i > step ? ' hidden' : '') + '>' +
          '<div class="spread"><span class="who">' + esc(who) + '</span>' + (hidden ? '' : App.sayBtn(textOf(l))) + '</div>' +
          '<div class="t">' + esc(textOf(l)) + '</div><div class="e">' + esc(l[2]) + '</div>' +
          (scores[i] != null ? '<div class="small"><span class="score">' + scores[i].s + '%</span> match · heard: <i>' + esc(scores[i].heard) + '</i></div>' : '') +
          (recUrl[i] ? '<audio controls src="' + recUrl[i] + '" style="width:100%;height:36px"></audio>' : '') + '</div>';
      }).join('');
      const cur = d.lines[step];
      const myTurn = mode !== 'listen' && cur && (mode === 'shadow' || cur[0] === d.you);
      el.querySelector('#dlg').innerHTML = lines;
      el.querySelector('#dctl').innerHTML = mode === 'listen'
        ? '<button class="btn primary" id="playall">' + icons.sound + ' Play all</button>'
        : (cur ? (myTurn
          ? '<span class="muted small">' + (mode === 'role' ? 'Your line: say it in ' + LANG.name + '.' : 'Repeat after the audio.') + '</span>' +
            (mode === 'shadow' ? '<button class="btn" id="hear">' + icons.sound + ' Hear</button>' : '') +
            (App.canListen ? '<button class="btn primary" id="mic">' + icons.mic + ' Speak</button>' : '') +
            (App.canRecord ? '<button class="btn" id="rec">' + icons.rec + ' Record</button>' : '') +
            '<button class="btn" id="reveal">' + (mode === 'role' ? 'Reveal & next' : 'Next') + '</button>'
          : '<button class="btn primary" id="nextline">' + icons.sound + ' Play their line</button>')
          : '<span class="pill good">Finished</span>' + (scores.filter(Boolean).length ? ' <span class="muted small">Average match ' + avg() + '%</span>' : '') + '<button class="btn" id="restart">Start over</button>');
      bind();
    };
    const avg = () => { const s = scores.filter(Boolean).map((x) => x.s); return s.length ? Math.round(s.reduce((a, b) => a + b, 0) / s.length) : 0; };
    const advance = () => { step++; if (step >= d.lines.length) { const a = avg(); if (a) S().done.dialogues[d.id] = Math.max(a, S().done.dialogues[d.id] || 0); App.activity(10); } draw(); const c = d.lines[step]; if (c && mode === 'role' && c[0] !== d.you) setTimeout(() => App.speak(textOf(c)), 250); };
    const bind = () => {
      const q = (s) => el.querySelector(s);
      if (q('#playall')) q('#playall').onclick = () => App.speakAll(d.lines.map(textOf), 300);
      if (q('#hear')) q('#hear').onclick = () => App.speak(textOf(d.lines[step]));
      if (q('#nextline')) q('#nextline').onclick = () => { App.speak(textOf(d.lines[step])); advance(); };
      if (q('#reveal')) q('#reveal').onclick = advance;
      if (q('#restart')) q('#restart').onclick = () => { step = 0; scores = []; recUrl = {}; draw(); };
      if (q('#mic')) q('#mic').onclick = () => {
        const target = textOf(d.lines[step]); const i = step;
        q('#mic').innerHTML = '<span class="recdot"></span> Listening…'; q('#mic').disabled = true;
        const r = App.listen((alts) => { const best = alts.map((a) => ({ heard: a, s: App.similarity(target, a) })).sort((a, b) => b.s - a.s)[0]; scores[i] = best; App.recordAnswer(best.s >= 70); draw(); }, () => { const m = q('#mic'); if (m) { m.disabled = false; m.innerHTML = icons.mic + ' Speak'; } });
        if (!r) App.toast('Could not start speech recognition.');
      };
      if (q('#rec')) q('#rec').onclick = async () => {
        if (rec) { const url = await rec.stop(); rec = null; recUrl[step] = url; draw(); return; }
        try { rec = await App.record(); q('#rec').innerHTML = '<span class="recdot"></span> Stop'; } catch (e) { App.toast('Microphone unavailable or permission denied.'); }
      };
    };
    el.innerHTML = crumb([['Speaking', '#/speak'], [d.title]]) + '<div class="row">' + lvPill(d.level) + '</div><h1 style="margin-top:6px">' + esc(d.title) + '</h1>' + (d.setting ? '<p class="muted">' + esc(d.setting) + '</p>' : '') + (listenLink(d.id) ? '<div class="row noprint" style="margin-bottom:12px">' + listenLink(d.id) + '</div>' : '') + speechSupportNote() +
      '<div class="seg" role="group" aria-label="Mode" style="margin-bottom:12px">' + [['listen', 'Listen'], ['shadow', 'Shadow'], ['role', 'Role-play']].map(([k, t]) => '<button data-m="' + k + '" class="' + (mode === k ? 'on' : '') + '">' + t + '</button>').join('') + '</div>' +
      '<div class="dlg" id="dlg"></div><div class="row" id="dctl" style="margin-top:14px;position:sticky;bottom:calc(70px + env(safe-area-inset-bottom,0px));background:var(--bg);padding:8px 0"></div>';
    el.querySelectorAll('[data-m]').forEach((b) => (b.onclick = () => { mode = b.dataset.m; step = 0; scores = []; recUrl = {}; el.querySelectorAll('[data-m]').forEach((x) => x.classList.toggle('on', x === b)); draw(); const c = d.lines[0]; if (mode === 'role' && c[0] !== d.you) setTimeout(() => App.speak(textOf(c)), 250); }));
    draw();
  };

  /* ---------- Placement ---------- */
  V.placement = (el) => {
    if (!PLACEMENT.length) { el.innerHTML = '<h1>Placement test</h1>' + soon('The placement test'); return; }
    const LV = LANG.placementLevels, keys = LV.map((x) => x[0]);
    el.innerHTML = '<h1>Placement test</h1><p class="muted">' + PLACEMENT.length + ' questions from the kana to JLPT N1. If you are new to Japanese, skip this and start with Lesson 1. Choose "I don\'t know" rather than guessing; guessing only hides your real level.</p><div id="pq" data-norj></div>';
    const qs = PLACEMENT.map(([lv, q, opts, a]) => ({ lv, q, opts: opts.concat(["I don't know"]), a }));
    let i = 0; const got = {}, tot = {};
    keys.forEach((k) => { got[k] = 0; tot[k] = 0; });
    qs.forEach((q) => tot[q.lv]++);
    const box = el.querySelector('#pq');
    const draw = () => {
      if (i >= qs.length) {
        // Your level is the first band you have not yet mastered (80% for the starter band, 60% after).
        let n = 0;
        while (n < keys.length && tot[keys[n]] && got[keys[n]] / tot[keys[n]] >= (n === 0 ? 0.8 : 0.6)) n++;
        const level = n === 0 ? 'Starter' : n <= 2 ? 'N5' : n === 3 ? 'N4' : n === 4 ? 'N3' : n === 5 ? 'N2' : n === 6 ? 'N1' : 'N1+';
        S().level = level; App.activity(20);
        const firstOf = (unit) => { const l = LESSONS.find((x) => x.unit === unit); return l ? '#/lessons/' + l.id : '#/lessons'; };
        const rec = [['#/lessons/writing-systems', 'Start with the first lessons and the kana trainer.'], [firstOf('First sentences'), 'You can read kana. Start at First sentences and work through the particles.'], [firstOf('Adjectives'), 'Review adjectives and the て-form, then the plain forms.'],
          [firstOf('Plain forms'), 'Work through the plain forms and Saying more, then open the psychiatry track.'], [firstOf('Time and sequence'), 'You have the N4 grammar. Start the N3 lessons at Time and sequence; you can open the psychiatry track alongside them.'],
          [firstOf('Change and progress'), 'You have the N3 grammar. Start the N2 lessons at Change and progress; you can open the psychiatry track alongside them.'],
          [firstOf('The moment something happens'), 'You have the N2 grammar. Start the N1 lessons at The moment something happens; you can open the psychiatry track alongside them.'], ['#/psych', 'You are ready for the psychiatry track. Use the N1 lessons as review.']][n];
        box.innerHTML = '<div class="card stack"><span class="eyebrow">Your level</span><h2 style="margin:0">' + level + '</h2>' +
          '<div class="tablewrap"><table><tr><th>Band</th><th>Score</th></tr>' + LV.map(([k, name]) => '<tr><td>' + esc(name) + '</td><td>' + got[k] + ' / ' + tot[k] + '</td></tr>').join('') + '</table></div>' +
          '<p>' + rec[1] + '</p><div class="row"><a class="btn primary" href="' + rec[0] + '">Go there</a><a class="btn" href="#/">Home</a></div></div>';
        return;
      }
      const q = qs[i];
      box.innerHTML = '<div class="card stack"><span class="eyebrow">' + (i + 1) + ' / ' + qs.length + '</span><div style="font-weight:600;font-size:1.08rem">' + esc(q.q) + '</div><div class="opts">' +
        q.opts.map((o, k) => '<button class="opt" data-k="' + k + '">' + esc(o) + '</button>').join('') + '</div></div>';
      box.querySelectorAll('.opt').forEach((b) => (b.onclick = () => { if (+b.dataset.k === q.a) got[q.lv]++; i++; draw(); }));
    };
    draw();
  };

  /* ---------- Progress ---------- */
  /* Practice scores (0.18.0): best results each practice page keeps in state.done (vocab, listen2, numbers, cases, mcases,
     dcases; 0.20.0 ecases). Every read tolerates a missing key (old backups). */
  const pctPill = (v) => (v == null ? '<span class="muted">—</span>' : '<span class="pill ' + (v >= 80 ? 'good' : v >= 50 ? 'warn' : 'bad') + '">' + v + '%</span>');
  const avg = (vs) => (vs.length ? Math.round(vs.reduce((a, b) => a + b, 0) / vs.length) : null);
  const bar = (label, a, b, extra) => '<div><div class="spread small"><span>' + label + '</span><span class="muted">' + a + ' / ' + b + (extra ? ' · ' + extra : '') + '</span></div><div class="progress"><i style="width:' + Math.round((100 * a) / Math.max(1, b)) + '%"></i></div></div>';
  const tbl = (head, rows) => '<div class="tablewrap ps-tw"><table class="ps-table"><thead><tr>' + head.map((h, k) => '<th' + (k ? ' class="ps-n"' : '') + '>' + esc(h) + '</th>').join('') + '</tr></thead><tbody>' +
    rows.map((r) => '<tr>' + r.map((c, k) => '<td' + (k ? ' class="ps-n"' : '') + '>' + c + '</td>').join('') + '</tr>').join('') + '</tbody></table></div>';
  const block = (title, href, linkText, body) => '<div class="card stack ps-block"><div class="spread"><h3 style="margin:0">' + esc(title) + '</h3><a class="btn sm" href="' + href + '">' + esc(linkText) + '</a></div>' +
    (body || '<p class="muted" style="margin:0">Not tried yet. <a href="' + href + '">Start</a></p>') + '</div>';
  function practiceScores(s) {
    const done = s.done || {}, vocab = done.vocab || {}, l2 = done.listen2 || {}, nums = done.numbers || {};
    const out = [];
    // Vocabulary quiz: '<deckId>:<mode>' = best %
    const MODES = [['meaning', 'Meaning'], ['recall', 'Recall'], ['reading', 'Reading'], ['context', 'In context'], ['type', 'Type it'], ['picture', 'Picture']];
    const decks = {}; try { App.decks().forEach((d) => (decks[d.id] = d.name)); } catch (e) { /* decks need the dictionary */ }
    const vd = {};
    Object.keys(vocab).forEach((k) => { if (k.startsWith('match:') || typeof vocab[k] !== 'number') return; const at = k.lastIndexOf(':'); if (at < 0) return; (vd[k.slice(0, at)] = vd[k.slice(0, at)] || {})[k.slice(at + 1)] = vocab[k]; });
    const vIds = Object.keys(vd).sort((a, b) => String(decks[a] || a).localeCompare(String(decks[b] || b)));
    out.push(block('Vocabulary quiz', '#/vocab', 'Open', vIds.length ? '<p class="small muted" style="margin:0">' + vIds.length + (vIds.length === 1 ? ' deck' : ' decks') + ' tried. Best score per mode.</p>' +
      tbl(['Deck'].concat(MODES.map((m) => m[1])), vIds.map((id) => [esc(decks[id] || id)].concat(MODES.map((m) => pctPill(vd[id][m[0]]))))) : ''));
    // Topic matching: 'match:<setId>' = { m, t }
    const sets = window.TOPIC_SETS || [];
    const mt = sets.filter((x) => vocab['match:' + x.id] && typeof vocab['match:' + x.id] === 'object');
    out.push(block('Topic matching', '#/vocab?tab=match', 'Open', mt.length ? bar('Sets completed', mt.length, sets.length) +
      tbl(['Set', 'Misses', 'Time'], mt.map((x) => { const r = vocab['match:' + x.id]; return [esc(x.title), r.m != null ? String(r.m) : '—', r.t != null ? r.t + ' s' : '—']; })) : ''));
    // Listening: listen2[tab + ':' + variant]
    const LT = [['hear', 'Hear'], ['dict', 'Dictation'], ['pairs', 'Sound pairs']];
    const lrows = LT.map(([k, t]) => { const vs = Object.keys(l2).filter((x) => x.startsWith(k + ':')).map((x) => l2[x]).filter((v) => typeof v === 'number'); return vs.length ? [esc(t), String(vs.length), pctPill(Math.max.apply(null, vs)), pctPill(avg(vs))] : null; }).filter(Boolean);
    const storyIds = App.listenStoryIds ? App.listenStoryIds() : [];
    const sv = storyIds.filter((id) => typeof l2['story:' + id] === 'number').map((id) => l2['story:' + id]);
    out.push(block('Listening', '#/listen', 'Open', lrows.length || sv.length ? (lrows.length ? tbl(['Tab', 'Sets tried', 'Best', 'Average'], lrows) : '') +
      (storyIds.length ? bar('Dialogues, readings and cases with questions', sv.length, storyIds.length, sv.length ? 'average ' + avg(sv) + '%' : '') + '<a class="small" href="#/listen?tab=story">Listening questions</a>' : '') : ''));
    // Numbers and counters: '<group>:<mode>' and 'clinic'
    const groups = ((window.JA_COUNTERS || {}).groups || []).concat([{ id: 'mixed', title: 'All groups mixed' }]);
    const nrows = groups.filter((g) => nums[g.id + ':read'] != null || nums[g.id + ':listen'] != null).map((g) => [esc(g.title), pctPill(nums[g.id + ':read']), pctPill(nums[g.id + ':listen'])]);
    out.push(block('Numbers and counters', '#/numbers', 'Open', nrows.length || nums.clinic != null ? (nrows.length ? tbl(['Group', 'Read', 'Listen'], nrows) : '') +
      (nums.clinic != null ? '<div class="spread small"><a href="#/numbers?tab=clinic">In the clinic</a><span>Best ' + pctPill(nums.clinic) + '</span></div>' : '') : ''));
    // 0.23.0 drills: done.build['<lv>'], done.cloze['<lv>' | 'l:<lesson id>'], done.test['<lv>'] = best %;
    // done.transform['<lv>:<mode>'] (choose | type), done.pairs['<mode>:<lv>'] (match | quiz), done.sounds['<mode>:<group | all>'] (quiz | match).
    const num = (v) => (typeof v === 'number' ? v : v && typeof v === 'object' && typeof v.p === 'number' ? v.p : null);
    const lvName = (k) => (k === 'all' ? 'All levels' : k);
    const LV_ORDER = ['Starter', 'N5', 'N4', 'N3', 'N2', 'N1', 'all'];
    const lvSort = (a, b) => { const x = LV_ORDER.indexOf(a), y = LV_ORDER.indexOf(b); return (x < 0 ? 99 : x) - (y < 0 ? 99 : y) || String(a).localeCompare(String(b)); };
    const store = (k) => (done[k] && typeof done[k] === 'object' ? done[k] : {});
    const oneCol = (title, key, href, head, label, sortFn) => {
      const st = store(key), ks = Object.keys(st).filter((k) => num(st[k]) != null).sort(sortFn || lvSort);
      out.push(block(title, href, 'Open', ks.length ? tbl([head, 'Best'], ks.map((k) => [esc(label(k)), pctPill(num(st[k]))])) : ''));
    };
    const twoCol = (title, key, href, head, modes, modeFirst, label, sortFn) => {
      const st = store(key), rows = {};
      Object.keys(st).forEach((k) => { if (num(st[k]) == null) return; const at = modeFirst ? k.indexOf(':') : k.lastIndexOf(':'); if (at < 0) return;
        const m = modeFirst ? k.slice(0, at) : k.slice(at + 1), x = modeFirst ? k.slice(at + 1) : k.slice(0, at);
        if (!modes.some((mm) => mm[0] === m)) return; (rows[x] = rows[x] || {})[m] = num(st[k]); });
      const xs = Object.keys(rows).sort(sortFn || lvSort);
      out.push(block(title, href, 'Open', xs.length ? tbl([head].concat(modes.map((m) => m[1])), xs.map((x) => [esc(label(x))].concat(modes.map((m) => pctPill(rows[x][m[0]]))))) : ''));
    };
    const lessonTitle = (k) => { if (k.indexOf('l:') !== 0) return lvName(k); const l = LESSONS.find((x) => x.id === k.slice(2)); return l ? l.title : k.slice(2); };
    const cloRank = (k) => (k.indexOf('l:') === 0 ? 100 + LESSONS.findIndex((x) => x.id === k.slice(2)) : LV_ORDER.indexOf(k));
    const sgroups = ((window.SOUND_WORDS || {}).groups || []);
    const groupTitle = (g) => { if (g === 'all') return 'All groups'; const x = sgroups.find((y) => y.id === g); return x ? x.title : g; };
    const gRank = (g) => (g === 'all' ? -1 : sgroups.findIndex((y) => y.id === g));
    oneCol('Sentence builder', 'build', '#/build', 'Level', lvName);
    oneCol('Fill the blank', 'cloze', '#/cloze', 'Level or lesson', lessonTitle, (a, b) => cloRank(a) - cloRank(b));
    twoCol('Transform the sentence', 'transform', '#/transform', 'Level', [['choose', 'Choose'], ['type', 'Type']], false, lvName);
    oneCol('Level review test', 'test', '#/test', 'Level', lvName);
    twoCol('Word pairs', 'pairs', '#/pairs', 'Level', [['match', 'Match'], ['quiz', 'Quiz']], true, lvName);
    twoCol('Sound-symbolic words', 'sounds', '#/sounds', 'Group', [['quiz', 'Quiz'], ['match', 'Match']], true, groupTitle, (a, b) => gRank(a) - gRank(b));
    // 0.24.0: done.pictures['<mode>:<set id>'] (identify | label | listen) = best %, plus a miss array (skipped: not a number);
    // done.signs['quiz:<group | all>:<mode>'] and ['panel:<panel id>'] = best %.
    const psets = Array.isArray(window.PICTURE_SETS) ? window.PICTURE_SETS : [];
    const psTitle = (id) => { const x = psets.find((y) => y && y.id === id); return x ? x.title : id; };
    const psRank = (id) => { const i = psets.findIndex((y) => y && y.id === id); return i < 0 ? 9999 : i; };
    twoCol('Picture words', 'pictures', '#/pictures', 'Picture', [['identify', 'Identify'], ['label', 'Label it'], ['listen', 'Listen and point']], true, psTitle, (a, b) => psRank(a) - psRank(b) || String(a).localeCompare(String(b)));
    {
      const st = store('signs'), SG = window.SIGNS || {}, sgs = Array.isArray(SG.groups) ? SG.groups : [], pans = Array.isArray(window.SIGN_PANELS) ? window.SIGN_PANELS : [];
      const gT = (g) => { if (g === 'all') return 'All signs'; const x = sgs.find((y) => y && y.id === g); return x ? x.title : g; };
      const pT = (id) => { const x = pans.find((y) => y && y.id === id); return x ? x.title : id; };
      const rows = [];
      Object.keys(st).filter((k) => num(st[k]) != null).sort().forEach((k) => {
        const c = k.split(':');
        if (c[0] === 'quiz' && c.length >= 3) rows.push(['Quiz: ' + gT(c[1]) + ' (' + c.slice(2).join(':') + ')', num(st[k])]);
        else if (c[0] === 'panel' && c.length >= 2) rows.push(['Panel: ' + pT(c.slice(1).join(':')), num(st[k])]);
      });
      out.push(block('Signs and buttons', '#/signs', 'Open', rows.length ? tbl(['Quiz or panel', 'Best'], rows.map((r) => [esc(r[0]), pctPill(r[1])])) : ''));
    }
    // 0.25.0: done.errors['<lv>' | 'all'], done.reply['<everyday|clinical|all>:<lv|all>'], done.today['YYYY-MM-DD'] = best %.
    oneCol('Find the mistake', 'errors', '#/errors', 'Level', lvName);
    {
      const st = store('reply'), KN = { everyday: 'Everyday', clinical: 'Clinical', all: 'All' }, rows = {};
      Object.keys(st).forEach((k) => { if (num(st[k]) == null) return; const c = k.split(':'); if (c.length !== 2 || !KN[c[0]]) return; (rows[c[1]] = rows[c[1]] || {})[c[0]] = num(st[k]); });
      const xs = Object.keys(rows).sort(lvSort);
      out.push(block('Listen and reply', '#/reply', 'Open', xs.length ? tbl(['Level'].concat(Object.values(KN)), xs.map((x) => [esc(lvName(x))].concat(Object.keys(KN).map((m) => pctPill(rows[x][m]))))) : ''));
    }
    {
      const st = store('today'), ds = Object.keys(st).filter((k) => /^\d{4}-\d{2}-\d{2}$/.test(k) && num(st[k]) != null).sort().reverse();
      out.push(block("Today's practice", '#/today', 'Open', ds.length ? bar('Days done in the last 90', ds.length, 90, 'average ' + avg(ds.map((d) => st[d])) + '%') + tbl(['Day', 'Best'], ds.slice(0, 7).map((d) => [esc(d), pctPill(st[d])])) : ''));
    }
    // Case simulations, admission MSE, discharge practice: done[store][id] = best %
    [['Case simulations', 'cases', window.PSYCH_CASES, '#/psych/cases'], ['Admission MSE practice', 'mcases', window.PSYCH_MSE_CASES, '#/psych/mcases'], ['Discharge practice', 'dcases', window.PSYCH_DISCHARGE_CASES, '#/psych/dcases'], ['End-of-treatment review', 'ecases', window.PSYCH_EOT_CASES, '#/psych/eot']].forEach(([t, key, list, href]) => {
      if (!Array.isArray(list) || !list.length) return;
      const st = done[key] || {}, tried = list.filter((c) => typeof st[c.id] === 'number');
      out.push(block(t, href, 'Open', tried.length ? bar('Cases done', tried.length, list.length, 'average ' + avg(tried.map((c) => st[c.id])) + '%') +
        tbl(['Case', 'Best'], tried.map((c) => [esc(c.title), pctPill(st[c.id])])) : ''));
    });
    return '<div class="stack ps-scores">' + out.join('') + '</div>';
  }
  V.progress = (el) => {
    const s = S();
    const learned = Object.keys(s.srs).length;
    const mature = Object.values(s.srs).filter((c) => c.i >= 21).length;
    const acc = s.stats.answered ? Math.round((100 * s.stats.correct) / s.stats.answered) : 0;
    const days = new Set(s.streak.days || []);
    const cal = Array.from({ length: 84 }, (_, k) => { const d = new Date(Date.now() - (83 - k) * 864e5); const key = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); return '<i title="' + key + '" style="display:block;aspect-ratio:1;border-radius:3px;background:' + (days.has(key) ? 'var(--gold)' : 'var(--surface-2)') + '"></i>'; }).join('');
    const sec = PSYCH_SECTIONS.length, secSeen = Object.keys(s.done.sections).length;
    el.innerHTML = '<h1>Progress</h1><div class="stats">' +
      [[App.streakNow(), 'day streak'], [s.streak.best || 0, 'best streak'], [s.xp, 'XP'], [s.level || '—', 'level'], [learned, 'cards learned'], [mature, 'cards mature (21d+)'], [acc + '%', 'accuracy'], [s.mistakes.length, 'in mistakes deck']]
        .map(([b, t]) => '<div class="stat"><b>' + esc(b) + '</b><span>' + t + '</span></div>').join('') + '</div>' +
      '<h2 style="margin-top:18px">Last 12 weeks</h2><div class="card"><div style="display:grid;grid-template-columns:repeat(21,1fr);gap:3px;max-width:520px">' + cal + '</div></div>' +
      '<h2 style="margin-top:18px">Completion</h2><div class="card stack">' +
      [['Lessons', Object.keys(s.done.lessons).length, LESSONS.length], ['Kana learned (hiragana and katakana)', Object.keys(s.kana || {}).filter((k) => s.kana[k] >= 3).length, (window.KANA ? KANA.all.length : 0)], ['Kanji learned', App.kanjiLearned ? App.kanjiLearned() : 0, (App.KANJI || []).length], ['Reading passages', Object.keys(s.done.reading).length, READING.length], ['Dialogues', Object.keys(s.done.dialogues).length, DIALOGUES.length + PSYCH_CASES.length], ['Psychiatry sections opened', secSeen, sec]]
        .map(([t, a, b]) => '<div><div class="spread small"><span>' + t + '</span><span class="muted">' + a + ' / ' + b + '</span></div><div class="progress"><i style="width:' + Math.round((100 * a) / Math.max(1, b)) + '%"></i></div></div>').join('') + '</div>' +
      '<h2 style="margin-top:18px">Practice scores</h2>' + practiceScores(s) +
      '<h2 style="margin-top:18px">Backup</h2><div class="card stack"><p style="margin:0">Progress is saved on this device. Export a backup file to move it to another phone or browser. The same buttons are in the footer of every page.</p>' +
      '<div class="row"><button class="btn" id="exp">Export backup</button><label class="btn" for="imp">Import backup</label><input type="file" id="imp" class="sr-only" accept="application/json,.json"></div>' +
      '<p class="small muted" style="margin:0">' + esc(App.t('backup.onDevice').replace('{summary}', App.backup.summary())) + '</p>' +
      '<details><summary class="small muted">Copy backup as text instead</summary><textarea class="input" id="bk" rows="4" style="margin-top:8px;font-family:ui-monospace,monospace;font-size:.75rem"></textarea><div class="row" style="margin-top:6px"><button class="btn sm" id="bkload">Load from text</button></div></details></div>';
    // Same functions as the footer backup panel (js/app.js App.backup): confirm before replacing, undo from the footer.
    el.querySelector('#bk').value = JSON.stringify(App.backup.payload());
    el.querySelector('#exp').onclick = () => App.backup.export();
    el.querySelector('#imp').onchange = (e) => { const f = e.target.files[0]; if (f) App.backup.importFile(f); e.target.value = ''; };
    el.querySelector('#bkload').onclick = () => App.backup.importText(el.querySelector('#bk').value);
  };

  /* ---------- Settings ---------- */
  V.settings = (el) => {
    const s = S().settings;
    const voices = App.voices();
    el.innerHTML = '<h1>Settings</h1><div class="stack">' +
      '<div class="card stack"><h2 style="margin:0">Appearance</h2><div class="seg" data-norj role="group" aria-label="Theme">' + ['system', 'light', 'dark'].map((k) => '<button type="button" data-theme="' + k + '" aria-pressed="' + ((s.theme || 'system') === k) + '" class="' + ((s.theme || 'system') === k ? 'on' : '') + '">' + esc(App.themeName(k)) + '</button>').join('') + '</div><p class="muted small" style="margin:10px 0 6px">Text size (also under the <b>Aa</b> button in the top bar)</p>' + App.textSizeSeg() + Skins.pickerHTML(App.t('skin.title')) + '</div>' +
      '<div class="card stack"><h2 style="margin:0">Menu language</h2><p class="muted" data-norj style="margin:0">' + esc(App.t('about.language')) + '</p>' + App.langSeg() + '</div>' +
      '<div class="card stack"><h2 style="margin:0">Reading aids</h2><p class="muted" style="margin:0">Three helpers for reading Japanese. Start with all of them on; switch romaji off first, then word spacing, then set furigana to show on tap.</p>' + App.aidsHTML() + '</div>' +
      '<div class="card stack"><h2 style="margin:0">Register</h2><p class="muted" style="margin:0">Which version of each psychiatry phrase to show first. ' + LANG.registers.f.short + ' ' + LANG.registers.f.help + '. ' + LANG.registers.c.short + ' ' + LANG.registers.c.help + '.</p>' +
      '<div class="seg" role="group" aria-label="Register">' + [['f', LANG.registers.f.label], ['c', LANG.registers.c.label]].map(([k, t]) => '<button data-reg="' + k + '" class="' + (s.register === k ? 'on' : '') + '">' + t + '</button>').join('') + '</div></div>' +
      '<div class="card stack"><h2 style="margin:0">Voice</h2>' + voiceCard(s, voices) + '</div>' +
      '<div class="card stack"><h2 style="margin:0">Flashcards</h2><label>New cards per day <input class="input" type="number" id="npd" min="5" max="100" value="' + s.newPerDay + '" style="width:120px"></label></div>' +
      '<div class="card stack"><h2 style="margin:0">Install</h2><p style="margin:0">Add ' + esc(APP_META.name) + ' to your home screen to use it like an app, even offline. iPhone: Safari → Share → <b>Add to Home Screen</b>. Android: Chrome menu → <b>Install app</b>.</p><div class="row"><button class="btn" id="install" hidden>Install now</button></div></div>' +
      '<div class="card stack"><h2 style="margin:0">Backup</h2><p class="muted" style="margin:0">Save your progress to a file, or restore one . You can undo an import from the footer.</p><div class="row"><button class="btn" type="button" id="sexp">Export backup</button><label class="btn" for="simp">Import backup</label><input type="file" id="simp" class="sr-only" accept="application/json,.json"></div></div>' +
      '<div class="card stack"><h2 style="margin:0">Reset</h2><p class="muted" style="margin:0">Erase all progress on this device. Export a backup first if you want to keep it.</p><div class="row"><button class="btn" id="reset1">Erase progress…</button><span id="reset2" hidden><span class="small">Are you sure? </span><button class="btn sm" id="resetyes" style="color:var(--bad);border-color:var(--bad)">Yes, erase everything</button> <button class="btn sm" id="resetno">Cancel</button></span></div></div>' +
      '</div>';
    el.querySelectorAll('[data-theme]').forEach((b) => (b.onclick = () => { s.theme = b.dataset.theme; App.save(); App.applyTheme(); V.settings(el); }));
    el.querySelectorAll('[data-ts]').forEach((b) => (b.onclick = () => { s.textSize = b.dataset.ts; App.save(); App.applyTextSize(); V.settings(el); }));
    App.bindAids(el, () => V.settings(el));
    el.querySelectorAll('[data-reg]').forEach((b) => (b.onclick = () => { s.register = b.dataset.reg; App.save(); V.settings(el); }));
    el.querySelector('#sexp').onclick = () => App.backup.export();
    el.querySelector('#simp').onchange = (e) => { const f = e.target.files[0]; if (f) App.backup.importFile(f); e.target.value = ''; };
    el.querySelector('#voice').onchange = (e) => { s.voice = e.target.value; App.save(); };
    el.querySelectorAll('[data-vsrc]').forEach((b) => (b.onclick = () => { s.voiceSource = b.dataset.vsrc; App.save(); V.settings(el); }));
    const dl = el.querySelector('#dlAudio');
    if (dl) dl.onclick = async () => {
      const keys = [...App.pack.keys], stat = el.querySelector('#dlStat');
      dl.disabled = true; let n = 0, fail = 0;
      let cache = null; try { cache = await caches.open('hanashimasho-audio'); } catch (e) {}
      for (let i = 0; i < keys.length; i += 8) {
        await Promise.all(keys.slice(i, i + 8).map(async (k) => {
          const url = 'audio/' + k + '.mp3';
          try { if (cache && (await cache.match(url))) { n++; return; } const r = await fetch(url); if (!r.ok) throw 0; if (cache) await cache.put(url, r); n++; } catch (e) { fail++; }
        }));
        stat.textContent = 'Saved ' + n + ' of ' + keys.length + (fail ? ' (' + fail + ' failed)' : '');
      }
      stat.textContent = fail ? 'Saved ' + n + ' of ' + keys.length + '. Some failed; tap again to retry.' : 'All ' + n + ' clips saved for offline use.';
      dl.disabled = false;
    };
    el.querySelector('#rate').oninput = (e) => { s.rate = +e.target.value; App.save(); };
    el.querySelector('#npd').onchange = (e) => { s.newPerDay = Math.max(5, Math.min(100, +e.target.value || 20)); App.save(); };
    el.querySelector('#test').onclick = () => App.speak(LANG.testLine);
    if (App.installPrompt) { const b = el.querySelector('#install'); b.hidden = false; b.onclick = () => App.installPrompt.prompt(); }
    el.querySelector('#reset1').onclick = () => { el.querySelector('#reset2').hidden = false; };
    el.querySelector('#resetno').onclick = () => { el.querySelector('#reset2').hidden = true; };
    App.bindLang(el);
    el.querySelector('#resetyes').onclick = () => { App.reset(); App.applyTheme(); App.applyTextSize(); JA.apply(S().settings); App.backup.paint(); App.updateBadges(); App.toast('Progress erased.'); V.settings(el); };
    if (!voices.length && App.canSpeak) setTimeout(() => { if (App.voices().length && location.hash.startsWith('#/settings')) V.settings(el); }, 600);
  };

  function voiceCard(s, voices) {
    const st = App.audioStatus(), info = App.pack.info;
    const packLine = info
      ? '<span class="pill good">Installed</span> ' + info.count + ' recorded clips · ' + esc(info.voice) + ' · ' + esc(info.generated) + ' · ' + (info.bytes / 1e6).toFixed(0) + ' MB'
      : (App.pack.ready ? '<span class="pill warn">Not recorded yet</span> The clips are recorded by a job on GitHub (see "Audio pack" in the README). Until they arrive, the app uses the Japanese voice on your device.' : 'Checking…');
    const packHelp = info ? '<p class="small muted" style="margin:0">The recorded voice covers the dictionary, lesson examples, readings, dialogues, kana, the verb and adjective trainer, kanji words and every interview phrase and reply. Anything without a clip (for example the conjugation table on a dictionary page) is spoken by the device voice. Choose <b>Device voice</b> to hear everything with the voice on this device.</p>' : '';
    const dev = App.bestVoice();
    const devLine = dev.kind === 'native' || dev.kind === 'chosen' ? LANG.voiceName + ' voice: ' + esc(dev.voice.name) : dev.kind === 'near' ? 'No ' + LANG.voiceName + ' voice on this device. Closest match: ' + esc(dev.voice.name + ' (' + dev.voice.lang + ')') + '.' : 'No usable voice on this device.';
    return (info ? '<div class="seg" role="group" aria-label="Voice source" style="display:flex;flex-wrap:wrap">' + [['pack', 'Recorded ' + LANG.voiceName + ' voice'], ['device', 'Device voice']].map(([k, t]) => '<button data-vsrc="' + k + '" class="' + (s.voiceSource === k ? 'on' : '') + '">' + t + '</button>').join('') + '</div>' : '') +
      '<div class="small"><b>Audio pack:</b> ' + packLine + '</div>' +
      packHelp +
      (info ? '<div class="row"><button class="btn sm" id="dlAudio">Save all audio for offline use</button><span class="small muted" id="dlStat"></span></div>' : '') +
      '<div class="small"><b>Device voice:</b> ' + devLine + '</div>' +
      '<details><summary class="small">Choose a device voice</summary><label class="small" style="display:block;margin-top:6px">Voice <select class="input" id="voice"><option value="">Automatic</option>' + voices.map((v) => '<option value="' + esc(v.name) + '"' + (s.voice === v.name ? ' selected' : '') + '>' + esc(v.name + ' (' + v.lang + ')') + '</option>').join('') + '</select></label>' +
      '<p class="small muted" style="margin:6px 0 0">' + LANG.deviceVoiceHelp + '</p></details>' +
      '<label>Speed <input type="range" id="rate" min="0.5" max="1.2" step="0.05" value="' + s.rate + '" style="width:100%"></label>' +
      '<div class="row"><button class="btn" id="test">' + icons.sound + ' Test the voice</button></div><div class="tl">' + esc(LANG.testLine) + '</div>';
  }

  /* ---------- What's New ---------- */
  V.whatsnew = (el) => {
    S().seenVersion = APP_META.version; App.save(); App.updateBadges();
    const label = { feature: ['New', 'good'], update: ['Improved', ''], correction: ['Fixed', 'warn'], content: ['Content', ''] };
    const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    const when = (d) => { const m = /^(\d{4})-(\d{2})(?:-(\d{2}))?$/.exec(d || ''); return m ? (m[3] ? MONTHS[+m[2] - 1] + ' ' + (+m[3]) + ', ' + m[1] : MONTHS[+m[2] - 1] + ' ' + m[1]) : esc(d || ''); };
    el.innerHTML = '<h1>What\'s New</h1><p class="muted">Latest version ' + esc(APP_META.version) + ' · ' + esc(APP_META.updated) + '</p>' +
      APP_CHANGELOG.map((r) => '<div class="card stack" style="margin-bottom:12px"><div class="spread"><h2 style="margin:0">Version ' + esc(r.version) + ' · ' + esc(r.title) + '</h2><time class="muted small" datetime="' + esc(r.date) + '">' + when(r.date) + '</time></div><div class="chg">' +
        r.items.map((it) => '<span class="pill ' + (label[it.type] || ['', ''])[1] + '">' + (label[it.type] || [it.type])[0] + '</span><span>' + esc(it.text) + '</span>').join('') + '</div></div>').join('') +
      '<p class="muted small">Suggestions or corrections? Email <span style="user-select:all">' + esc(APP_META.email) + '</span>.</p>';
  };

  /* ---------- About ---------- */
  V.about = (el) => {
    const H = window.HOSPITAL || {}, crisis = H.crisis || {};
    el.innerHTML = '<div class="card stack" style="text-align:center;align-items:center;justify-items:center"><img src="icons/icon-192.png" alt="' + esc(APP_META.name) + ' icon" width="96" height="96" style="border-radius:22px"><h1 style="margin:0">' + esc(APP_META.name) + '</h1><p class="muted" style="margin:0">' + esc(APP_META.tagline) + ' · version ' + esc(APP_META.version) + '</p>' +
      '<p style="margin:8px 0 0"><b>App created by ' + esc(APP_META.author) + '.</b><br>Latest version ' + esc(APP_META.updated) + '.<br><a href="mailto:' + esc(APP_META.email) + '">' + esc(APP_META.email) + '</a></p>' +
      '<div class="row" style="justify-content:center"><a class="btn" href="#/new">What\'s New</a><button class="btn" id="copymail">Copy email</button></div></div>' +
      '<h2 data-norj style="margin-top:18px">' + esc(App.t('about.settings')) + '</h2><div class="card stack"><div><p data-norj style="margin:0 0 8px;font-weight:600">' + esc(App.t('about.language')) + '</p>' + App.langSeg() + '</div>' +
        '<p class="small" style="margin:0">Furigana, romaji, word spacing, theme, text size, voice and register: <a href="#/settings">Settings</a>.</p></div>' +
      '<h2 style="margin-top:18px">About the content</h2><div class="card stack"><p style="margin:0"><span>話《はな》しましょう</span> means "let\'s talk." The app is the Japanese sister of <a href="https://isaymotion.github.io/Tagalog/" target="_blank" rel="noopener">Usap Tayo</a> (Tagalog) and Hablemos (Spanish): the same engine, with a learn track that starts from zero. ' + esc(LANG.variety) + '</p>' +
      '<p style="margin:0"><b>Reading aids.</b> Every kanji carries furigana (its reading in small hiragana). The romaji line under a sentence and the spaces between words are added by the app for beginners; Japanese is normally written without either. Romaji follows the kana spelling (<i>ou</i>, <i>ei</i>, <i>uu</i>), with a macron only for the katakana long mark.</p>' +
      '<p style="margin:0"><b>What version 1.0 means.</b> The course is complete from the kana to N1: lessons with reviews, kanji, vocabulary, reading, listening and drills at every level, with the psychiatric interview, practice cases and clinical tools. It does not mean the Japanese has been approved: see the next paragraph.</p>' +
      '<p style="margin:0">' + esc(LANG.review) + ' Lessons, vocabulary and readings are original teaching material written for this app; they are drafts until a native speaker has checked them.</p>' +
      '<p style="margin:0">Psychiatry phrases are practice phrasings written for training. They are <b>not</b> validated translations of research instruments; use the published Japanese versions where a scale is required. Confirm wording with your supervisors, interpreters and patients.</p>' +
      '<p style="margin:0">' + esc(LANG.interpreter) + '</p>' +
      '<p style="margin:0"><b>Stroke order.</b> The stroke-order diagrams for kanji and kana use data from <a href="https://kanjivg.tagaini.net" target="_blank" rel="noopener">KanjiVG</a>, copyright Ulrich Apel, under the <a href="https://creativecommons.org/licenses/by-sa/3.0/" target="_blank" rel="noopener">Creative Commons Attribution-Share Alike 3.0</a> licence. The stroke data files in the app (folder <code>strokes/</code>) are shared under the same licence.</p>' +
      '<p style="margin:0">The cognitive questions are bedside items written for this app and do not reproduce copyrighted tests.</p>' +
      (crisis.number ? '<p style="margin:0">Crisis line: ' + esc(crisis.name) + ' <b>' + esc(crisis.number) + '</b>. ' + esc(crisis.note || '') + ' Verify current numbers locally; edit data/hospital.js for your own service.</p>' : '') +
      (H.name ? '<p style="margin:0">Configured for ' + esc(H.name) + (H.program ? ', ' + esc(H.program) : '') + '.</p>' : '') + '</div>' +
      '<h2 style="margin-top:18px">Keyboard shortcuts</h2><div class="card"><p style="margin:0"><span class="kbd">/</span> search · <span class="kbd">Alt</span>+<span class="kbd">←</span>/<span class="kbd">→</span> back/forward · <span class="kbd">Space</span> flip flashcard · <span class="kbd">1</span>–<span class="kbd">4</span> grade card</p></div>';
    App.bindLang(el);
    el.querySelector('#copymail').onclick = () => { navigator.clipboard && navigator.clipboard.writeText(APP_META.email).then(() => App.toast('Email copied.'), () => App.toast(APP_META.email)); };
  };

  /* Ko-fi support card at the end of Home and About. The address is APP_META.kofi; without one nothing is shown. */
  const supportCard = () => {
    const m = window.APP_META || {}, u = String(m.kofi || '');
    if (!/^https:\/\/ko-fi\.com\/[\w-]+\/?$/.test(u)) return '';
    const name = String(m.name || 'this app').replace(/[&<>"]/g, '');
    return '<div class="card support-card"><h2>Enjoying ' + name + '?</h2><p>It is free, with no ads and no tracking. If it helps you, you can buy me a coffee.</p><p><a class="btn primary" href="' + u + '" target="_blank" rel="noopener">♥ Support on Ko-fi</a></p></div>';
  };
  ['home', 'about'].forEach((k) => {
    const draw = V[k];
    V[k] = function (el) {
      const out = draw.apply(this, arguments);
      if (el && el.insertAdjacentHTML && !el.querySelector('.support-card')) el.insertAdjacentHTML('beforeend', supportCard());
      return out;
    };
  });
})();
