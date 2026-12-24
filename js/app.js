/* App shell: routing, navigation (rail, tab bar, More drawer), back/forward, theme, text size, universal search,
   backup, shell strings, global events. Shared isaymotion patterns (theme, footer backup, drawer) adapted to
   this app's own navigation (shared engine with Usap Tayo and Hablemos). Also the reading-aid switches (furigana, romaji, word spacing). */
(function () {
  const { esc, icons } = App;
  const V = App.views;
  const $ = (s) => document.querySelector(s);
  const view = $('#view');
  const root = document.documentElement;
  // Every localStorage key this app writes starts with PREFIX: 'hanashimasho.v1' (all progress and settings, js/core.js)
  // and the shell's 'hanashimasho.lastBackup'. The backup panel exports and restores everything under it.
  const PREFIX = 'hanashimasho.';
  const HAS = { dict: !!(App.DICT && App.DICT.length), lessons: !!(window.LESSONS || []).length, reading: !!(window.READING || []).length, speak: !!(window.DIALOGUES || []).length || !!(window.PSYCH_CASES || []).length, placement: !!(window.PLACEMENT || []).length };
  const META = window.APP_META || {};
  const CHANGELOG = (App.CHANGELOG = window.APP_CHANGELOG || []);

  // Imports put the old blob back and reload; nothing may write the in-memory state over it in between.
  const coreSave = App.save;
  App.save = () => { if (!App.frozen) coreSave(); };

  /* ---------- Shell strings (data/strings.js). The content is already bilingual; this covers the app's own labels. ---------- */
  const STR = window.STRINGS || {};
  const own = (o, k) => !!o && Object.prototype.hasOwnProperty.call(o, k);
  const lang = () => (App.state.settings.uiLang === 'tl' ? 'tl' : 'en');   // 'tl' = the second shell language, Japanese here (Settings, About)
  const t = (k) => { let s = own(STR[lang()], k) ? STR[lang()][k] : null; if (typeof s !== 'string' || !s) s = own(STR.en, k) ? STR.en[k] : null; return typeof s === 'string' && s ? s : k; };
  const tf = (k, v) => t(k).replace(/\{(\w+)\}/g, (m, x) => (v && own(v, x) ? String(v[x]) : m));
  // Japanese strings are in the app's notation (furigana in 《》, spaces between words). On the page js/ja.js turns it into
  // ruby; anything that is not page text (attributes, confirm boxes, the share sheet) gets the plain form instead.
  const plainStr = (s) => (lang() === 'en' ? s : JA.speak(s));
  // Menu item and tab labels: English lives in NAV below, the second language under 'item.<key>' / 'tab.<key>'.
  const lbl = (key, en) => (lang() !== 'en' && own(STR[lang()], key) && STR[lang()][key] ? STR[lang()][key] : en);
  App.t = t; App.tf = tf; App.uiLang = lang;
  function applyStatic() {
    document.querySelectorAll('[data-i18n]').forEach((el) => { const v = t(el.dataset.i18n); if (v !== el.dataset.i18n) el.textContent = v; });
    document.querySelectorAll('[data-i18n-attr]').forEach((el) => el.dataset.i18nAttr.split(';').forEach((pair) => {
      const at = pair.indexOf(':'), key = pair.slice(at + 1);
      if (at > 0 && t(key) !== key) el.setAttribute(pair.slice(0, at), plainStr(t(key)));
    }));
  }

  /* ---------- Routes ---------- */
  const routes = [
    [/^\/how-to-use(?:\/(?<id>[\w-]+))?$/, (el, p) => { el.innerHTML = HowTo.page(p.id); }, 'how-to-use'],
    [/^\/$/, V.home, 'home'],
    [/^\/search$/, V.search, ''],
    [/^\/dict$/, V.dict, 'dict'],
    [/^\/dict\/(?<id>d\d+)$/, V.word, 'dict'],
    [/^\/flash$/, V.flash, 'flash'],
    [/^\/flash\/(?<deck>[\w-]+)$/, V.review, 'flash'],
    [/^\/lessons$/, V.lessons, 'lessons'],
    [/^\/lessons\/(?<id>[\w-]+)$/, V.lesson, 'lessons'],
    [/^\/reading$/, V.reading, 'reading'],
    [/^\/reading\/(?<id>[\w-]+)$/, V.passage, 'reading'],
    [/^\/speak$/, V.speak, 'speak'],
    [/^\/speak\/(?<id>[\w-]+)$/, V.dialogue, 'speak'],
    [/^\/psych$/, V.psych, 'psych'],
    [/^\/psych\/s\/(?<id>[\w-]+)$/, V.psychSection, 'psych'],
    [/^\/psych\/cases$/, V.psychCases, 'psych'],
    [/^\/psych\/case\/(?<id>[\w-]+)$/, V.psychCase, 'psych'],
    [/^\/psych\/interp$/, V.psychInterp, 'psych'],
    [/^\/psych\/listen$/, V.psychListen, 'psych'],
    [/^\/psych\/point$/, V.psychPoint, 'psych'],
    [/^\/psych\/sud$/, V.sud, 'psych'],
    [/^\/psych\/mood$/, V.moodEpisode, 'psych'],
    [/^\/psych\/withdrawal$/, V.withdrawal, 'psych'],
    [/^\/psych\/deesc$/, V.deesc, 'psych'],
    [/^\/psych\/discharge$/, V.discharge, 'psych'],
    [/^\/psych\/dcases$/, V.dischargeCases, 'psych'],
    [/^\/psych\/mcases$/, V.mseCases, 'psych'],
    [/^\/psych\/mcase\/(?<id>[\w-]+)$/, V.mseCase, 'psych'],
    [/^\/psych\/dcase\/(?<id>[\w-]+)$/, V.dischargeCase, 'psych'],
    [/^\/psych\/eot$/, V.eotCases, 'psych'],
    [/^\/psych\/ecase\/(?<id>[\w-]+)$/, V.eotCase, 'psych'],
    [/^\/psych\/handout$/, V.handout, 'psych'],
    [/^\/psych\/mse-sheet$/, V.mseSheet, 'psych'],
    [/^\/kana$/, V.kana, 'kana'],
    [/^\/kanji$/, V.kanji, 'kanji'],
    [/^\/kanji\/k\/(?<ch>[^/?]+)$/, V.kanjiPage, 'kanji'],
    [/^\/write$/, V.write, 'write'],
    [/^\/verbs$/, V.verbs, 'verbs'],
    [/^\/verbs\/(?<kind>v|a)\/(?<i>\d+)$/, V.verbPage, 'verbs'],
    [/^\/particles$/, V.particles, 'particles'],
    [/^\/vocab$/, V.vocab, 'vocab'],
    [/^\/listen$/, V.listen, 'listen'],
    [/^\/numbers$/, V.numbers, 'numbers'],
    [/^\/build$/, V.build, 'build'],
    [/^\/cloze$/, V.cloze, 'cloze'],
    [/^\/transform$/, V.transform, 'transform'],
    [/^\/test$/, V.leveltest, 'test'],
    [/^\/pairs$/, V.pairs, 'pairs'],
    [/^\/sounds$/, V.sounds, 'sounds'],
    [/^\/pictures$/, V.pictures, 'pictures'],
    [/^\/pictures\/bodymap$/, V.pictureBodymap, 'pictures'],
    [/^\/pictures\/(?<id>[\w-]+)$/, V.pictures, 'pictures'],
    [/^\/signs$/, V.signs, 'signs'],
    [/^\/life$/, V.life, 'life'],
    [/^\/grammar-find$/, V.grammarFind, 'gfind'],
    [/^\/errors$/, V.errors, 'errors'],
    [/^\/reply$/, V.reply, 'reply'],
    [/^\/immersion$/, V.immersion, 'immersion'],
    [/^\/today$/, V.today, 'today'],
    [/^\/placement$/, V.placement, 'placement'],
    [/^\/progress$/, V.progress, 'progress'],
    [/^\/settings$/, V.settings, 'settings'],
    [/^\/new$/, V.whatsnew, 'new'],
    [/^\/about$/, V.about, 'about']
  ];
  const TITLES = { home: '', 'how-to-use': 'How to Use', practice: 'Practice', kana: 'Kana', kanji: 'Kanji', write: 'Writing practice', verbs: 'Verb trainer', particles: 'Particles', vocab: 'Vocabulary quiz', listen: 'Listening', numbers: 'Numbers and counters', build: 'Sentence builder', cloze: 'Fill the blank', transform: 'Transform the sentence', test: 'Level review test', pairs: 'Word pairs', sounds: 'Sound-symbolic words', pictures: 'Picture words', signs: 'Signs and buttons', life: 'Living in Japan', gfind: 'Find a grammar pattern', errors: 'Find the mistake', reply: 'Listen and reply', immersion: 'Immersion', today: "Today's practice", dict: 'Dictionary', flash: 'Flashcards', lessons: 'Lessons', reading: 'Reading', speak: 'Speaking', psych: 'Psychiatry', placement: 'Placement', progress: 'Progress', settings: 'Settings', new: "What's New", about: 'About' };

  /* ---------- Navigation: one grouped list for the desktop rail, the phone drawer (More) and the #/more page ----------
     [key, href, label, icon]. Group labels are shell strings (data/strings.js); item labels are the app's own. */
  const NAV = [
    ['', [['home', '#/', 'Home', icons.home], ['practice', '#/practice', 'Practice', icons.target], ['today', '#/today', "Today's practice", icons.spark]]],
    ['nav.learn', [['lessons', '#/lessons', 'Lessons', icons.lesson], ['gfind', '#/grammar-find', 'Find a grammar pattern', icons.search], ['kana', '#/kana', 'Kana trainer', icons.affix], ['kanji', '#/kanji', 'Kanji', icons.kanji], ['write', '#/write', 'Writing practice sheet', icons.pen], ['reading', '#/reading', 'Reading', icons.read], ['speak', '#/speak', 'Speaking', icons.speak], ['dict', '#/dict', 'Dictionary', icons.book]]],
    ['nav.drill', [['flash', '#/flash', 'Flashcards', icons.cards], ['vocab', '#/vocab', 'Vocabulary quiz', icons.book], ['pairs', '#/pairs', 'Word pairs', icons.cards], ['sounds', '#/sounds', 'Sound-symbolic words', icons.ear], ['pictures', '#/pictures', 'Picture words', icons.eye], ['signs', '#/signs', 'Signs and buttons', icons.info], ['life', '#/life', 'Living in Japan', icons.home], ['listen', '#/listen', 'Listening practice', icons.sound], ['reply', '#/reply', 'Listen and reply', icons.ear], ['immersion', '#/immersion', 'Immersion', icons.play || icons.sound], ['numbers', '#/numbers', 'Numbers and counters', icons.chart], ['verbs', '#/verbs', 'Verb and adjective trainer', icons.verb], ['particles', '#/particles', 'Particle drill', icons.spark], ['build', '#/build', 'Sentence builder', icons.affix], ['cloze', '#/cloze', 'Fill the blank', icons.pen], ['transform', '#/transform', 'Transform the sentence', icons.verb], ['errors', '#/errors', 'Find the mistake', icons.eye], ['test', '#/test', 'Level review test', icons.check], ['placement', '#/placement', 'Placement test', icons.target]]],
    ['nav.interview', [['psych', '#/psych', 'Psychiatry ' + LANG.name, icons.brain], ['p-cases', '#/psych/cases', 'Case simulations', icons.case], ['p-interp', '#/psych/interp', 'What is the patient saying?', icons.ear], ['p-listen', '#/psych/listen', 'Listening drill', icons.sound], ['p-mcases', '#/psych/mcases', 'Admission MSE practice', icons.eye], ['p-dcases', '#/psych/dcases', 'Discharge practice', icons.check], ['p-eot', '#/psych/eot', 'End-of-treatment review', icons.check]]],
    ['nav.tools', [['p-point', '#/psych/point', 'Point board', icons.speak], ['p-mood', '#/psych/mood', 'Mood episode checker', icons.chart], ['p-sud', '#/psych/sud', 'Substance use screen', icons.target], ['p-wd', '#/psych/withdrawal', 'Withdrawal and agitation', icons.spark], ['p-deesc', '#/psych/deesc', 'De-escalation', icons.speak], ['p-discharge', '#/psych/discharge', 'Discharge assessment', icons.check], ['p-mse', '#/psych/mse-sheet', 'MSE interviewer sheet', icons.lesson], ['p-ho', '#/psych/handout', 'Printable handout', icons.read]]],
    ['nav.app', [['how-to-use', '#/how-to-use', 'How to Use', '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M9.6 9.4a2.5 2.5 0 1 1 3.6 2.3c-.8.4-1.2.9-1.2 1.8M12 16.8v.2"/></svg>'], ['progress', '#/progress', 'Progress', icons.chart], ['settings', '#/settings', 'Settings', icons.gear], ['new', '#/new', "What's New", icons.spark], ['about', '#/about', 'About', icons.info]]]
  ];
  App.NAV = NAV;
  /* Page headings in the second shell language (0.14.0). A heading or tile title whose English text is a menu label
     (item.<key>) or has a 'head.<English text>' string is shown in Japanese with the English underneath, as in the
     menu. Views keep writing English; this runs after every render and whenever a view redraws itself. The English
     stays in data-en, which pins, breadcrumbs and the recent list read. */
  const HEAD = {};
  NAV.forEach((g) => g[1].forEach(([k, , l]) => { HEAD[l] = 'item.' + k; }));
  Object.keys(STR.tl || {}).forEach((k) => { if (k.indexOf('head.') === 0) HEAD[k.slice(5)] = k; });
  App.heads = (root) => {
    if (lang() === 'en' || !root) return;
    root.querySelectorAll('h1, h2, .tile h3').forEach((h) => {
      if (h.dataset.en || h.children.length) return;
      const en = h.textContent.trim(), key = own(HEAD, en) ? HEAD[en] : '', ja = key && own(STR.tl, key) ? STR.tl[key] : '';
      if (!ja) return;
      h.dataset.en = en;
      h.innerHTML = '<span class="hd-tx" data-norj><span>' + esc(ja) + '</span><small class="hd-en">' + esc(en) + '</small></span>';
    });
  };
  const headText = (h1) => (h1.dataset.en || JA.speak(JA.textOf(h1))).trim();
  if (window.MutationObserver) new MutationObserver(() => App.heads(view)).observe(view, { childList: true });
  const NAV_HREFS = NAV.reduce((a, g) => a.concat(g[1].map((i) => i[1])), []);
  // Deep pages light up their list page in the menu.
  const PARENT = { '/psych/dcase': ['Discharge practice', '#/psych/dcases'], '/psych/ecase': ['End-of-treatment review', '#/psych/eot'], '/psych/mcase': ['Admission MSE practice', '#/psych/mcases'], '/psych/case': ['Case simulations', '#/psych/cases'], '/psych/s': null, '/verbs/v': null, '/verbs/a': null, '/kanji/k': null };
  function activeHref(path) {
    if (NAV_HREFS.includes('#' + path)) return '#' + path;
    const segs = path.split('/').filter(Boolean);
    const mid = PARENT['/' + segs.slice(0, 2).join('/')];
    return mid ? mid[1] : '#/' + (segs[0] || '');
  }
  const navItem = (k, h, label, ic) => '<li><a class="nav-item' + (k === 'psych' ? ' psy' : '') + '" href="' + h + '" data-nav="' + k + '">' + ic + (lbl('item.' + k, label) !== label ? '<span class="nav-tx"><span>' + esc(lbl('item.' + k, label)) + '</span><small class="nav-en">' + esc(label) + '</small></span>' : '<span>' + esc(label) + '</span>') +
    (k === 'new' ? '<span class="badge" data-badge="news" hidden></span>' : '') + '</a></li>';
  function otherApps() {   // off until the apps are interlinked (window.SHOW_OTHER_APPS in data/app-meta.js)
    if (!window.SHOW_OTHER_APPS) return '';
    const me = String(META.repo || '').toLowerCase();
    const list = (window.APP_LINKS || []).filter((a) => a && /^https?:\/\//i.test(a.href || '') && String(a.href).replace(/[?#].*$/, '').replace(/\/+$/, '').split('/').pop().toLowerCase() !== me);
    return list.length ? '<div class="nav-group"><p class="nav-label">' + esc(t('nav.otherApps')) + '</p><ul>' + list.map((a) => '<li><a class="nav-item" href="' + esc(a.href) + '" target="_blank" rel="noopener">' + icons.read + '<span>' + esc(a.name) + '</span><span class="sr-only"> ' + esc(t('nav.newTab')) + '</span></a></li>').join('') + '</ul></div>' : '';
  }
  // Last group of the menu: Display (opens the Display sheet) and Back up your data (scrolls to the footer panel).
  function moreGroup() {
    return '<div class="nav-group nav-group--more"><ul>' +
      '<li><button type="button" class="nav-item" data-more="display"><span class="nav-item__aa" aria-hidden="true">A<small>A</small></span><span>' + esc(t('menu.display')) + '</span></button></li>' +
      '<li><button type="button" class="nav-item" data-more="backup">' + icons.check + '<span>' + esc(t('menu.backup')) + '</span></button></li></ul></div>';
  }
  function buildNav() {
    $('#railBody').innerHTML = NAV.map(([g, items]) => '<div class="nav-group">' + (g ? '<p class="nav-label">' + esc(t(g)) + '</p>' : '') + '<ul>' + items.map((i) => navItem.apply(null, i)).join('') + '</ul></div>').join('') + otherApps() + moreGroup();
    $('#tabbar').innerHTML = [['home', '#/', 'Home', icons.home], ['lessons', '#/lessons', 'Lessons', icons.lesson], ['practice', '#/practice', 'Practice', icons.target], ['psych', '#/psych', 'Psychiatry', icons.brain]]
      .map(([k, h, l, ic]) => '<a href="' + h + '" data-nav="' + k + '"><span class="tabbar__ico">' + ic + '</span><span>' + esc(lbl('tab.' + k, l)) + '</span></a>').join('') +
      '<button type="button" id="tabMore" data-nav="more" aria-controls="rail" aria-expanded="' + (document.body.classList.contains('drawer-open') ? 'true' : 'false') + '"><span class="tabbar__ico">' + icons.info + '<span class="badge tab-badge" data-badge="news" hidden></span></span><span>' + esc(t('nav.more')) + '</span></button>';
    $('#tabMore').onclick = () => (document.body.classList.contains('drawer-open') ? closeDrawer(true) : openDrawer());
    updateBadges();
  }
  // "What's New" badge: shown until the What's New page has been opened for this version (state.seenVersion, as in 2.x).
  function unseenCount() {
    const seen = App.state.seenVersion || '';
    if (seen === META.version) return 0;
    const i = CHANGELOG.findIndex((e) => e.version === seen);
    return i > 0 ? i : 0;
  }
  function updateBadges() {
    const unseen = App.state.seenVersion !== META.version, n = unseenCount();
    document.querySelectorAll('[data-badge="news"]').forEach((b) => { b.textContent = n || t('nav.new'); b.hidden = !unseen; });
  }
  App.updateBadges = updateBadges;

  /* ---------- Drawer (phones and tablets, under 1000px): the rail slides in from the More tab ---------- */
  const rail = $('#rail'), backdrop = $('#navBackdrop');
  const drawerMode = () => matchMedia('(max-width: 999px)').matches;
  const CLOCK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>';
  function fillRecent() {
    const rec = (App.state.recent || []).filter((r) => r.hash !== '#/more' && r.hash !== location.hash).slice(0, 5);
    $('#railRecent').innerHTML = rec.length ? '<div class="nav-group nav-recent"><p class="nav-label">' + esc(t('nav.recent')) + '</p><ul>' +
      rec.map((r) => '<li><a class="nav-item" href="' + esc(r.hash) + '">' + CLOCK + '<span>' + esc(r.title) + '</span></a></li>').join('') + '</ul></div>' : '';
  }
  function openDrawer() {
    if (!drawerMode()) { App.go('#/more'); return; }
    fillRecent();
    document.body.classList.add('drawer-open');
    backdrop.hidden = false;
    const b = $('#tabMore'); if (b) b.setAttribute('aria-expanded', 'true');
    const mb = $('#menu-btn'); if (mb) mb.setAttribute('aria-expanded', 'true');
    setTimeout(() => $('#navClose').focus(), 60);
  }
  function closeDrawer(restoreFocus) {
    if (!document.body.classList.contains('drawer-open')) return;
    document.body.classList.remove('drawer-open');
    backdrop.hidden = true;
    const mb = $('#menu-btn'); if (mb) mb.setAttribute('aria-expanded', 'false');
    const b = $('#tabMore'); if (b) { b.setAttribute('aria-expanded', 'false'); if (restoreFocus) { const vis = mb && mb.offsetParent !== null ? mb : b; vis.focus(); } }
  }
  App.openDrawer = openDrawer; App.closeDrawer = closeDrawer;
  $('#navClose').onclick = () => closeDrawer(true);
  $('#menu-btn').onclick = () => (document.body.classList.contains('drawer-open') ? closeDrawer(true) : openDrawer());
  backdrop.onclick = () => closeDrawer(true);
  rail.addEventListener('click', (e) => {
    const m = e.target.closest('[data-more]');
    if (m) {
      const k = m.dataset.more;
      closeDrawer(false);
      if (k === 'display') setTimeout(() => window.openDisplayPanel(), 30);
      else { const b = document.getElementById('backup'); if (b) setTimeout(() => { b.scrollIntoView({ behavior: 'smooth', block: 'start' }); const f = b.querySelector('button, label'); if (f && f.focus) try { f.focus({ preventScroll: true }); } catch (x) {} }, 280); }
      return;
    }
    const a = e.target.closest('a'); if (a && a.getAttribute('href') === location.hash) closeDrawer(false); });
  window.addEventListener('hashchange', () => closeDrawer(false));
  window.addEventListener('resize', () => { if (!drawerMode()) closeDrawer(false); });
  document.addEventListener('keydown', (e) => {
    if (!document.body.classList.contains('drawer-open')) return;
    if (e.key === 'Escape') { e.preventDefault(); closeDrawer(true); return; }
    if (e.key === 'Tab') {   // keep focus inside the open drawer
      const f = [...rail.querySelectorAll('a[href], button:not([disabled])')].filter((x) => x.offsetParent !== null);
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && (document.activeElement === first || !rail.contains(document.activeElement))) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && (document.activeElement === last || !rail.contains(document.activeElement))) { e.preventDefault(); first.focus(); }
    }
  }, true);

  /* ---------- Practice and More pages ---------- */
  const later = 'Coming in a later release';
  const BLURB = {
    dict: HAS.dict ? App.DICT.length + ' words with furigana; search in kanji, kana, romaji or English' : later, flash: 'Spaced repetition across every deck',
    lessons: HAS.lessons ? (window.LESSONS || []).length + ' grammar lessons from zero, each with a quiz' : later, kana: 'Hiragana and katakana charts with sound, and a drill', kanji: (App.KANJI || []).length ? App.KANJI.length + ' kanji by level, with readings, example words and a drill' : later, reading: HAS.reading ? 'Graded passages with furigana' : later, speak: HAS.speak ? 'Dialogues with listening and recording' : later,
    vocab: 'Meaning, recall and reading quizzes on any deck, and sound-to-meaning matching by topic', listen: 'Hear words and sentences, dictation with kana tiles, sound pairs, questions on dialogues and readings', numbers: 'Numbers, times, dates and counters with their sound changes',
    build: 'Put the words of a sentence in order, from the lessons and example sentences, by level', cloze: 'Choose the word or ending that fills the blank, by level or by lesson',
    transform: 'Change a sentence as asked: negative, past, polite, joined and more', test: 'A timed mixed review of one level, N5 to N1',
    pairs: 'Opposites, near-synonyms and words that go together: match and quiz', sounds: 'Giongo and gitaigo for pain, sleep, mood and more, with examples',
    pictures: 'Words from pictures: tap to learn, find, label and point, a printable body map', signs: 'Signs in the hospital, station and street, and the buttons on machines',
    life: 'Everyday Japanese off duty: the shop, rubbish day, the clinic, the city office, 119', gfind: 'Search every lesson by pattern, kana, romaji or English meaning',
    errors: 'Tap the one wrong word in a sentence, then see it put right', reply: 'Hear what someone says and choose the natural reply, everyday and on the ward',
    immersion: 'YouTube, radio, podcasts and easy reading by level, with a look-up box for words you hear',
    today: 'One mixed round of 12 from your mistakes in every drill',
    write: 'Printable stroke-order sheets for kana and kanji, with squares to trace and write in',
    verbs: 'Conjugation tables and drills for verbs and adjectives', particles: 'A guide to each particle and a fill-in drill',
    practice: 'Every drill on one page', psych: (window.PSYCH_SECTIONS || []).length + ' interview sections, polite and plain', 'p-cases': (window.PSYCH_CASES || []).length + ' branching interviews with feedback', 'p-interp': 'Idioms and indirect statements, and what to ask next', 'p-listen': 'Hear a patient reply, choose the meaning', 'p-mcases': 'Document an admission MSE from a simulated interview', 'p-dcases': 'Interview on the day of discharge and document it', 'p-eot': 'The last planned outpatient session: review, relapse plan, end or continue', 'p-mood': 'Depressive and manic episode criteria as questions', 'p-sud': 'DSM-5-TR criteria, severity, brief intervention', 'p-wd': 'Alcohol, cannabis and opioid withdrawal; agitation', 'p-deesc': 'A 12-step checklist with what to say', 'p-discharge': 'Field by field, with what to ask', 'p-mse': 'Screening questions for the clinic and wards, to print', 'p-ho': 'Interview flow, MSE table and checklists, to print', 'p-point': 'The patient points to a reply; the phone speaks it',
    placement: HAS.placement ? (window.PLACEMENT || []).length + ' questions to find where to start' : later, progress: 'Streak, stats, backup', settings: 'Furigana, romaji, voice, theme', new: 'What changed in each version', about: 'Credits and disclaimers'
  };
  V.practice = (el) => {
    const s = App.state, due = App.decks().find((d) => d.id === 'due').ids.length;
    const T = (h, eyebrow, title, p) => '<a class="tile" href="' + h + '"><span class="eyebrow">' + eyebrow + '</span><h3>' + title + '</h3><p>' + p + '</p></a>';
    const LESSONS = window.LESSONS || [];
    const tb = App.todayBest ? App.todayBest() : null, tm = App.todayMistakes ? App.todayMistakes() : 0;
    el.innerHTML = '<h1>Practice</h1><p class="muted">Short drills you can finish in a few minutes. Scores feed your streak and XP.</p>' +
      '<div class="grid td-first">' + T('#/today', tb != null ? 'Done today: ' + tb + '%' : tm ? tm + ' mistake' + (tm === 1 ? '' : 's') + ' to review' : 'Daily', "Today's practice", 'One mixed round of 12 from your mistakes in every drill, topped up with new questions.') + '</div>' +
      '<h2 style="margin-top:18px">Reading and grammar</h2><div class="grid" data-norj>' +
      T('#/kana', 'Read', 'Kana trainer', 'Hiragana and katakana, a row at a time.') +
      ((App.KANJI || []).length ? T('#/kanji?tab=drill', 'Read', 'Kanji drill', 'Meanings and readings, a group at a time.') : '') +
      T('#/write', 'Write', 'Writing practice sheet', 'Print stroke-order sheets for kana and kanji.') +
      T('#/particles', 'Grammar', 'Particle drill', 'Choose the particle the sentence needs.') +
      T('#/verbs', 'Grammar', 'Verb trainer', 'The polite, て, ない and other forms, by rule.') +
      T('#/verbs?tab=adj', 'Grammar', 'Adjective trainer', 'Present, negative and past of both adjective types.') +
      (HAS.lessons ? T('#/grammar-find', 'Grammar', 'Find a grammar pattern', 'Look up a pattern in kana, romaji or English and open its lesson.') : '') +
      (HAS.lessons ? T('#/lessons', 'Quiz', 'Lesson quizzes', Object.keys(s.done.lessons).length + ' of ' + LESSONS.length + ' lessons done.') : '') + '</div>' +
      '<h2 style="margin-top:18px">Grammar drills</h2><div class="grid">' +
      T('#/build', 'Build', 'Sentence builder', 'Put the words of a sentence in the right order.') +
      T('#/cloze', 'Grammar', 'Fill the blank', 'Choose the particle, form or ending that fits.') +
      T('#/transform', 'Grammar', 'Transform the sentence', 'Make it negative, past, polite, joined and more.') +
      T('#/errors', 'Grammar', 'Find the mistake', 'Tap the one wrong word, then see the sentence put right.') +
      T('#/test', 'Test', 'Level review test', 'A timed mixed review of one level.') + '</div>' +
      '<h2 style="margin-top:18px">Pictures</h2><div class="grid">' +
      T('#/pictures', 'Picture', 'Picture words', 'Learn words from pictures: the body, home, town, animals and more.') +
      T('#/pictures/bodymap', 'Clinic', 'Body map', 'The patient points to where it hurts; print a handout.') +
      T('#/signs', 'Read', 'Signs and buttons', 'Hospital and station signs, and the buttons on machines.') +
      T('#/life', 'Everyday', 'Living in Japan', 'The shop, rubbish day, the clinic, the city office and calling 119: pictures, signs and dialogues.') + '</div>' +
      '<h2 style="margin-top:18px">Listening</h2><div class="grid">' +
      T('#/reply', 'Listen', 'Listen and reply', 'Hear what someone says, choose the natural reply.') +
      T('#/listen', 'Listen', 'Listening practice', 'Words and sentences by level, dictation, sound pairs.') + '</div>' +
      '<h2 style="margin-top:18px">Immersion</h2><div class="grid">' +
      T('#/immersion', 'Watch · listen · read', 'Immersion', 'Real ' + esc(LANG.name) + ' by level: YouTube, radio, podcasts and easy news, with a look-up box.') + '</div>' +
      '<h2 style="margin-top:18px">Vocabulary and skills</h2><div class="grid">' +
      T('#/flash/due', 'Review', due ? due + ' cards due' : 'Flashcards', 'Spaced repetition across every deck.') +
      T('#/flash', 'Decks', 'Vocabulary decks', 'By topic and by JLPT level.') +
      T('#/vocab', 'Quiz', 'Vocabulary quiz', 'Meaning, recall and reading, from any deck.') +
      T('#/vocab?tab=match', 'Match', 'Topic matching', 'Match the sound to the meaning: body, symptoms, feelings.') +
      T('#/pairs', 'Words', 'Word pairs', 'Opposites, near-synonyms and words that go together.') +
      T('#/sounds', 'Words', 'Sound-symbolic words', 'Throbbing, queasy, on edge: the sound words patients use.') +
      T('#/numbers', 'Count', 'Numbers and counters', 'Times, dates, ages and counters, with sound.') +
      (HAS.reading ? T('#/reading', 'Read', 'Reading', 'Graded passages with questions.') : '') +
      (HAS.speak ? T('#/speak', 'Speak', 'Speaking', 'Dialogues with listening and recording.') : '') + '</div>' +
      ((window.PSYCH_SECTIONS || []).length ? '<h2 style="margin-top:18px">Clinical</h2><div class="grid">' +
      ((window.PSYCH_CASES || []).length ? T('#/psych/cases', 'Simulate', 'Case simulations', 'Choose what to say next and get feedback.') : '') +
      ((window.PSYCH_INTERP || []).length ? T('#/psych/interp', 'Understand', 'What is the patient saying?', 'Idioms and indirect statements.') : '') +
      T('#/psych/listen', 'Listen', 'Listening drill', 'Hear a patient reply, choose the meaning.') +
      T('#/flash/psych', 'Memorize', 'Psychiatry flashcards', 'Interview phrases with spaced repetition.') + '</div>' : '');
  };
  // The same grouped list as the drawer, as a page: for deep links and for desktop.
  V.more = (el) => {
    const recent = (App.state.recent || []).filter((r) => r.hash !== '#/more');
    const pins = (App.state.pins || []).slice().reverse();
    el.innerHTML = '<h1>More</h1>' +
      (pins.length ? '<h2>Pinned</h2><div class="row" style="margin-bottom:6px">' + pins.map((p) => '<a class="btn sm" href="' + esc(p.hash) + '">' + icons.starOn + ' ' + esc(p.title) + '</a>').join('') + '</div>' : '') +
      (recent.length ? '<h2 data-norj>' + esc(t('nav.recent')) + '</h2><div class="row" style="margin-bottom:6px">' + recent.slice(0, 6).map((r) => '<a class="btn sm" href="' + esc(r.hash) + '">' + esc(r.title) + '</a>').join('') + '</div>' : '') +
      NAV.map(([g, items]) => '<section class="more-grp">' + (g ? '<h2 data-norj>' + esc(t(g)) + '</h2>' : '') + '<div class="grid">' + items.map(([k, h, l, ic]) => '<a class="tile" href="' + h + '"><h3 class="row" data-norj style="gap:8px">' + ic + '<span>' + esc(lbl('item.' + k, l)) + '</span></h3>' + (BLURB[k] ? '<p>' + esc(BLURB[k]) + '</p>' : '') + '</a>').join('') + '</div></section>').join('') +
      '<section class="more-grp"><div class="grid"><a class="tile" href="#/psych"><h3>All psychiatry sections and phrases</h3></a></div></section>';
  };
  routes.push([/^\/more$/, V.more, 'more']);
  routes.push([/^\/practice$/, V.practice, 'practice']);
  const MORE_KEYS = ['how-to-use', 'flash', 'vocab', 'listen', 'numbers', 'build', 'cloze', 'transform', 'test', 'pairs', 'sounds', 'pictures', 'signs', 'life', 'gfind', 'errors', 'reply', 'immersion', 'today', 'dict', 'kana', 'kanji', 'write', 'verbs', 'particles', 'reading', 'speak', 'placement', 'progress', 'settings', 'new', 'about', 'more'];
  App.HAS = HAS;

  /* ---------- Header height -> --top (the search drops to a second row on phones) ---------- */
  function setTopVar() { const h = $('.topbar'); if (h) root.style.setProperty('--top', h.offsetHeight + 'px'); }
  window.addEventListener('resize', setTopVar);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(setTopVar);

  /* ---------- Back / forward tracking ----------
     The browser history is the source of truth. Each entry gets an index so the
     buttons know whether there is somewhere to go; scroll is restored on back/forward. */
  let curIdx = 0;
  const maxKey = 'hanashimasho.navmax';
  const getMax = () => { try { return +sessionStorage.getItem(maxKey) || 0; } catch (e) { return 0; } };
  const setMax = (n) => { try { sessionStorage.setItem(maxKey, n); } catch (e) {} };
  try { if ('scrollRestoration' in history) history.scrollRestoration = 'manual'; } catch (e) {}
  const scrollAt = {};
  window.addEventListener('scroll', () => { scrollAt[curIdx] = window.scrollY; }, { passive: true });
  function syncHistory() {
    const st = history.state;
    if (st && typeof st.idx === 'number') curIdx = st.idx;
    else { curIdx = (curIdx || 0) + (document.readyState === 'complete' ? 1 : 0); setMax(curIdx); try { history.replaceState({ idx: curIdx }, ''); } catch (e) {} }
    $('#navBack').disabled = curIdx <= 0;
    $('#navFwd').disabled = curIdx >= getMax();
  }
  $('#navBack').onclick = () => history.back();
  $('#navFwd').onclick = () => history.forward();

  App.go = (hash) => { if (location.hash === hash) render(); else location.hash = hash; };

  /* ---------- Render ---------- */
  function parse() {
    const h = location.hash.replace(/^#/, '') || '/';
    const [path, qs] = h.split('?');
    const q = Object.fromEntries(new URLSearchParams(qs || ''));
    return { path: path || '/', q };
  }
  function render() {
    App.keyHandler = null;
    if (App.onLeave) { try { App.onLeave(); } catch (e) {} App.onLeave = null; }
    App.stopSpeech();
    const st = history.state;
    const back = st && typeof st.idx === 'number' && st.idx !== curIdx ? scrollAt[st.idx] : null;   // arrived by back/forward
    const { path, q } = parse();
    let hit = null;
    for (const [re, fn, key] of routes) { const m = path.match(re); if (m) { hit = [fn, m.groups || {}, key]; break; } }
    if (!hit) { view.innerHTML = '<h1>Page not found</h1><p><a href="#/">Go home</a></p>'; syncHistory(); return; }
    const [fn, params, key] = hit;
    try { fn(view, params, q); } catch (e) { console.error(e); view.innerHTML = '<h1>Something went wrong</h1><p class="muted">' + esc(e.message) + '</p><p><a href="#/">Go home</a></p>'; }
    const act = activeHref(path);
    document.querySelectorAll('#railBody .nav-item').forEach((a) => { const on = a.getAttribute('href') === act; a.classList.toggle('on', on); if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    document.querySelectorAll('#tabbar [data-nav]').forEach((a) => { const on = a.dataset.nav === key || (a.dataset.nav === 'more' && MORE_KEYS.includes(key)); a.classList.toggle('on', on); if (on && a.tagName === 'A') a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    App.heads(view);
    document.title = (TITLES[key] ? plainStr(lbl('item.' + key, TITLES[key])) + ' · ' : '') + (META.name || 'Hanashimashō');
    App.decorate(view, path, q, key);
    if (key && key !== 'how-to-use' && !(window.HowTo && HowTo.running()) && key !== 'home' && key !== 'more' && key !== '') { // remember the last pages visited for the More screen and drawer
      const h1 = view.querySelector('h1'); const title = (h1 ? headText(h1) : TITLES[key] || key).trim().slice(0, 40);
      const hash = '#' + path + (q && Object.keys(q).length && !q.p ? '?' + new URLSearchParams(q) : '');
      App.state.recent = [{ hash, title, sec: App._section || '' }].concat((App.state.recent || []).filter((r) => r.hash !== hash)).slice(0, 8); App.save(); fillRecent();
    }
    if (back != null) requestAnimationFrame(() => window.scrollTo(0, back));
    else if (!q.p) window.scrollTo(0, 0);
    syncHistory();
    updateBadges();
    hideSuggest(); closeSearch();
  }
  App.render = render;
  window.addEventListener('hashchange', render);
  // hashchange (and so render) follows popstate for every hash traversal; render reads the entry's index itself.
  window.addEventListener('popstate', () => setTimeout(syncHistory, 50));

  /* ---------- Breadcrumbs and pins, the same on every page ----------
     A view that draws its own .breadcrumb keeps it. Otherwise a deep page (two or more path segments) gets
     "Section / Page" built from the route, and nested practice pages get their list page in between. */
  const NO_PIN = new Set(['how-to-use', 'home', 'more', 'search', 'settings', 'progress', 'new', 'about', 'placement', '']);
  App.decorate = (view, path, q, key) => {
    const h1 = view.querySelector('h1');
    App._section = TITLES[key] || '';
    const segs = path.split('/').filter(Boolean);
    if (h1 && !view.querySelector('.breadcrumb') && segs.length >= 2) {
      const top = TITLES[key] || segs[0];
      const mid = PARENT['/' + segs.slice(0, 2).join('/')];
      const items = [[top, '#/' + segs[0]]].concat(mid ? [mid] : [], [[headText(h1).slice(0, 48)]]);
      h1.insertAdjacentHTML('beforebegin', '<div class="breadcrumb">' + items.map(([tt, h]) => (h ? '<a href="' + h + '">' + esc(tt) + '</a>' : esc(tt))).join(' / ') + '</div>');
    }
    if (h1 && !NO_PIN.has(key)) {
      const hash = '#' + path + (q && Object.keys(q).length && !q.p ? '?' + new URLSearchParams(q) : '');
      const title = headText(h1).slice(0, 40);
      const b = document.createElement('button');
      const bc = view.querySelector('.breadcrumb'); const sec = bc ? [...bc.querySelectorAll('a')].map((a) => a.textContent).pop() || '' : App._section; App._section = sec; b.className = 'pin'; b.type = 'button';
      const draw = () => { const on = App.isPinned(hash); b.innerHTML = (on ? icons.starOn : icons.star); b.title = on ? 'Unpin from Home' : 'Pin to Home'; b.setAttribute('aria-label', b.title); b.classList.toggle('on', on); };
      b.onclick = () => { App.togglePin(hash, title, sec); draw(); App.toast(App.isPinned(hash) ? 'Pinned to Home' : 'Unpinned'); };
      // The title goes in one wrapper so a Japanese title (several spans) wraps as text beside the pin instead of becoming a row of flex items.
      const tw = document.createElement('span'); tw.style.minWidth = '0'; while (h1.firstChild) tw.appendChild(h1.firstChild); h1.appendChild(tw);
      draw(); h1.classList.add('has-pin'); h1.appendChild(b);
    }
  };
  App.isPinned = (hash) => (App.state.pins || []).some((p) => p.hash === hash);
  App.togglePin = (hash, title, sec) => {
    const pins = App.state.pins || [];
    App.state.pins = App.isPinned(hash) ? pins.filter((p) => p.hash !== hash) : pins.concat({ hash, title, sec: sec || '' }).slice(-12);
    App.save();
  };

  /* ---------- Text size (Aa panel; the same four sizes as the other apps, saved in settings.textSize) ---------- */
  const TEXT_SIZES = [['90', 'textsize.smaller'], ['100', 'textsize.default'], ['112.5', 'textsize.larger'], ['125', 'textsize.largest']];
  App.applyTextSize = () => {
    const v = App.state.settings.textSize || '100';
    root.style.fontSize = TEXT_SIZES.some(([k]) => k === v) && v !== '100' ? v + '%' : '';
    setTopVar();
  };
  App.textSizeSeg = () => '<div class="seg" data-norj role="group" aria-label="' + esc(plainStr(t('textsize.title'))) + '">' + TEXT_SIZES.map(([k, l], i) => '<button type="button" data-ts="' + k + '" aria-pressed="' + ((App.state.settings.textSize || '100') === k) + '" class="' + ((App.state.settings.textSize || '100') === k ? 'on' : '') + '" style="font-size:' + (0.82 + i * 0.1).toFixed(2) + 'rem">' + esc(t(l)) + '</button>').join('') + '</div>';
  /* ---------- Display sheet (Aa): text size, theme, colour. Bottom sheet on phones, popover beside the bar elsewhere. ---------- */
  const THEME_MODES = [['system', 'theme.auto'], ['light', 'theme.light'], ['dark', 'theme.dark']];
  (() => {
    const btn = $('#textSizeBtn'), panel = $('#textSizePanel');
    const build = () => {
      const cur = App.state.settings.textSize || '100', th = themeMode();
      panel.setAttribute('aria-label', plainStr(t('display.title')));
      panel.innerHTML = '<div class="sheet__grip" aria-hidden="true"></div><div class="sheet__head"><h2 class="sheet__title">' + esc(t('display.title')) + '</h2><button type="button" class="btn sheet__done" data-close-panel>' + esc(t('display.done')) + '</button></div>' +
        '<span class="eyebrow">' + esc(t('textsize.title')) + '</span>' + App.textSizeSeg() +
        '<span class="eyebrow eyebrow--gap">' + esc(t('theme.title')) + '</span><div class="seg seg--radio" role="radiogroup" aria-label="' + esc(plainStr(t('theme.title'))) + '">' +
        THEME_MODES.map(([m, k]) => '<label><input type="radio" name="panelTheme" value="' + m + '"' + (th === m ? ' checked' : '') + '><span>' + esc(t(k)) + '</span></label>').join('') + '</div>' +
        Skins.pickerHTML(plainStr(t('skin.title'))) + '<span class="eyebrow eyebrow--gap">Reading aids</span>' + App.aidsHTML();
      App.bindAids(panel, build);
      void cur;
      panel.querySelectorAll('[data-ts]').forEach((b) => (b.onclick = () => {   // updated in place, so the click still counts as inside the sheet
        App.state.settings.textSize = b.dataset.ts; App.save(); App.applyTextSize();
        panel.querySelectorAll('[data-ts]').forEach((x) => { const on = x === b; x.classList.toggle('on', on); x.setAttribute('aria-pressed', String(on)); });
      }));
    };
    const open = () => { if (!panel.hidden) return; closeSearch(); build(); panel.hidden = false; btn.setAttribute('aria-expanded', 'true'); const on = panel.querySelector('.seg .on'); if (on) on.focus(); };
    const close = () => { if (panel.hidden) return; panel.hidden = true; btn.setAttribute('aria-expanded', 'false'); };
    btn.onclick = (e) => { e.stopPropagation(); if (panel.hidden) open(); else close(); };
    panel.addEventListener('click', (e) => { if (e.target.closest('[data-close-panel]')) { close(); btn.focus(); } });
    panel.addEventListener('change', (e) => {
      if (e.target.name === 'panelTheme') { App.state.settings.theme = e.target.value; App.save(); App.applyTheme(); if (location.hash.startsWith('#/settings')) render(); }
    });
    window.openDisplayPanel = () => setTimeout(open, 0);
    document.addEventListener('click', (e) => { if (!panel.hidden && e.target.isConnected && !panel.contains(e.target) && !btn.contains(e.target)) close(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !panel.hidden) { close(); btn.focus(); } });
    window.addEventListener('hashchange', close);
    App.applyTextSize();
  })();

  /* ---------- Theme: match device / light / dark (settings.theme 'system' | 'light' | 'dark'; no attribute = match device) ---------- */
  const THEME_ICONS = {
    system: '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 4a8 8 0 0 1 0 16z" fill="currentColor"/></svg>',
    dark: '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>',
    light: '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>'
  };
  const darkMQ = matchMedia('(prefers-color-scheme: dark)');
  const themeMode = () => { const m = App.state.settings.theme; return m === 'light' || m === 'dark' ? m : 'system'; };
  App.themeName = (m) => t(m === 'system' ? 'theme.auto' : 'theme.' + m);
  App.applyTheme = () => {
    const m = themeMode();
    if (m === 'system') root.removeAttribute('data-theme'); else root.setAttribute('data-theme', m);
    const dark = m === 'dark' || (m === 'system' && darkMQ.matches);
    const meta = $('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', getComputedStyle(root).getPropertyValue('--night').trim() || (dark ? '#160E20' : '#421C6E'));
    document.querySelectorAll('input[name="panelTheme"]').forEach((r) => { r.checked = r.value === m; });
    const b = $('#themeBtn'), label = tf('theme.label', { name: App.themeName(m) });
    b.innerHTML = THEME_ICONS[m]; b.title = plainStr(label); b.setAttribute('aria-label', plainStr(label));
  };
  $('#themeBtn').onclick = () => {
    App.state.settings.theme = { system: 'light', light: 'dark', dark: 'system' }[themeMode()];
    App.save(); App.applyTheme();
    if (location.hash.startsWith('#/settings')) render();
  };
  if (darkMQ.addEventListener) darkMQ.addEventListener('change', App.applyTheme); else if (darkMQ.addListener) darkMQ.addListener(App.applyTheme);

  /* ---------- Backup: export / import / undo of everything under PREFIX (footer panel; Progress and Settings use the same functions) ----------
     File: { app: 'hanashimasho', format: 1, exported, attribution, summary, data: { 'v1': '<progress JSON>', ... } }.
     Import also accepts a bare progress object ({ settings, srs, done, … }). */
  const BK_APP = 'hanashimasho', BK_UNDO = BK_APP + ':undo-import';
  const pad2 = (n) => (n < 10 ? '0' : '') + n;
  function bkCollect() {
    App.save();
    const data = {};
    try { for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k && k.indexOf(PREFIX) === 0) data[k.slice(PREFIX.length)] = localStorage.getItem(k); } } catch (e) {}
    return data;
  }
  function bkReplace(data) {
    const keys = [];
    for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k && k.indexOf(PREFIX) === 0) keys.push(k); }
    keys.forEach((k) => localStorage.removeItem(k));
    Object.keys(data).forEach((k) => localStorage.setItem(PREFIX + k, data[k]));
  }
  function bkSummary(data) {
    let s = null; try { s = data && data.v1 ? JSON.parse(data.v1) : null; } catch (e) {}
    if (!s || typeof s !== 'object') return t('backup.nothing');
    const done = (s.done && typeof s.done === 'object') ? s.done : {};
    // Practice scores (0.19.0): one per deck/mode, listening set or numbers group with a best result; old backups have none.
    // 0.23.0 drill stores also hold non-score keys (miss arrays, pairs 'time:<lv>' records): only number values count there.
    const OLD = ['vocab', 'listen2', 'numbers'];
    const n = OLD.concat(['build', 'cloze', 'transform', 'test', 'pairs', 'sounds', 'pictures', 'signs', 'errors', 'reply', 'today']).reduce((a, k) => a + (done[k] && typeof done[k] === 'object' ? Object.keys(done[k]).filter((x) => (OLD.indexOf(k) >= 0 ? done[k][x] != null : typeof done[k][x] === 'number')).length : 0), 0);
    return tf('backup.sum', { cards: Object.keys(s.srs || {}).length, lessons: Object.keys(done.lessons || {}).length, xp: +s.xp || 0 }) + (n ? tf('backup.sumPractice', { n }) : '');
  }
  function bkDate(v) {
    const d = new Date(v);
    if (v == null || isNaN(d.getTime())) return '';
    const loc = lang() === 'es' ? 'es' : undefined;
    return d.toLocaleDateString(loc, { year: 'numeric', month: 'short', day: 'numeric' }) + ', ' + d.toLocaleTimeString(loc, { hour: 'numeric', minute: '2-digit' });
  }
  function bkStatus(msg, isErr) {
    const el = $('#bk-status'); if (!el) return;
    el.textContent = msg || ''; el.classList.toggle('is-error', !!isErr);
  }
  function bkPaint() {
    const meta = $('#bk-meta'), un = $('#bk-undo');
    let last = null; try { last = JSON.parse(localStorage.getItem(PREFIX + 'lastBackup')); } catch (e) {}
    if (meta) meta.textContent = tf('backup.onDevice', { summary: bkSummary(bkCollect()) }) + ' ' + (last && bkDate(last) ? tf('backup.lastExported', { date: bkDate(last) }) : t('backup.notExported'));
    let has = false; try { has = !!localStorage.getItem(BK_UNDO); } catch (e) {}
    if (un) un.hidden = !has;
  }
  function bkPayload() {
    const data = bkCollect();
    return { app: BK_APP, format: 1, version: META.version, exported: new Date().toISOString(), attribution: META.attribution, summary: bkSummary(data), data };
  }
  function bkExport() {
    const now = new Date();
    try { localStorage.setItem(PREFIX + 'lastBackup', JSON.stringify(now.toISOString())); } catch (e) {}
    const payload = bkPayload();
    const name = 'hanashimasho-backup-' + now.getFullYear() + '-' + pad2(now.getMonth() + 1) + '-' + pad2(now.getDate()) + '.json';
    const json = JSON.stringify(payload, null, 1);
    const standalone = (window.matchMedia && matchMedia('(display-mode: standalone)').matches) || navigator.standalone;
    let file = null; try { file = new File([json], name, { type: 'application/json' }); } catch (e) {}
    if (standalone && file && navigator.canShare && navigator.canShare({ files: [file] })) {
      // Installed apps on phones cannot always download files; the share sheet can save to Files or send it on.
      navigator.share({ files: [file], title: plainStr(tf('backup.shareTitle', { app: META.name })) }).then(() => { bkStatus(t('backup.shared')); bkPaint(); }).catch(() => bkStatus(t('backup.exportCancelled')));
      return payload;
    }
    const url = URL.createObjectURL(new Blob([json], { type: 'application/json' }));
    const a = document.createElement('a'); a.href = url; a.download = name; a.rel = 'noopener';
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
    bkStatus(tf('backup.saved', { name })); App.toast(tf('backup.saved', { name }));
    bkPaint();
    return payload;
  }
  // Returns { exported, data } for a valid backup of either format, else null.
  function bkParse(text, fallbackDate) {
    let p; try { p = JSON.parse(text); } catch (e) { return null; }
    if (p && p.app === BK_APP && p.data && typeof p.data === 'object') {
      let ok = Object.keys(p.data).every((k) => typeof p.data[k] === 'string' && k.length < 80);
      if (ok) Object.keys(p.data).forEach((k) => { try { JSON.parse(p.data[k]); } catch (e) { ok = false; } });
      if (ok && p.data.v1) { try { const v = JSON.parse(p.data.v1); if (!v || typeof v !== 'object' || !v.settings) ok = false; } catch (e) { ok = false; } }
      return ok ? { exported: p.exported, data: p.data } : null;
    }
    if (p && typeof p === 'object' && !Array.isArray(p) && p.settings && typeof p.settings === 'object' && !('app' in p)) {   // bare progress object
      return { exported: fallbackDate || null, data: { v1: JSON.stringify(p) } };
    }
    return null;
  }
  function bkImportText(text, fallbackDate) {
    const bad = tf('backup.notBackup', { app: META.name });
    const p = bkParse(text, fallbackDate);
    if (!p) { bkStatus(bad, true); App.toast(bad); return false; }
    const msg = tf('backup.confirmImport', { date: bkDate(p.exported) || t('backup.unknownDate'), backup: bkSummary(p.data), device: bkSummary(bkCollect()) });
    if (!window.confirm(plainStr(msg))) { bkStatus(t('backup.importCancelled')); return false; }
    try {
      localStorage.setItem(BK_UNDO, JSON.stringify({ saved: new Date().toISOString(), data: bkCollect() }));
      App.frozen = true;
      bkReplace(p.data);
    } catch (e) { App.frozen = false; bkStatus(t('backup.importFailed'), true); return false; }
    bkStatus(t('backup.imported')); App.toast(t('backup.imported'));
    setTimeout(() => location.reload(), 700);
    return true;
  }
  function bkImportFile(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onerror = () => bkStatus(t('backup.unreadable'), true);
    reader.onload = () => bkImportText(String(reader.result), file.lastModified ? new Date(file.lastModified).toISOString() : null);
    reader.readAsText(file);
  }
  function bkUndo() {
    let snap; try { snap = JSON.parse(localStorage.getItem(BK_UNDO)); } catch (e) {}
    if (!snap || !snap.data) { bkPaint(); return; }
    if (!window.confirm(plainStr(tf('backup.confirmUndo', { summary: bkSummary(snap.data) })))) return;
    try { App.frozen = true; bkReplace(snap.data); localStorage.removeItem(BK_UNDO); } catch (e) { App.frozen = false; bkStatus(t('backup.undoFailed'), true); return; }
    bkStatus(t('backup.restored')); App.toast(t('backup.restored'));
    setTimeout(() => location.reload(), 700);
  }
  App.backup = { export: bkExport, payload: bkPayload, importFile: bkImportFile, importText: bkImportText, undo: bkUndo, paint: bkPaint, summary: () => bkSummary(bkCollect()) };
  (() => {
    const fi = $('#bk-file');
    $('#bk-export').addEventListener('click', bkExport);
    fi.addEventListener('change', () => { bkImportFile(fi.files && fi.files[0]); fi.value = ''; });
    $('#bk-undo').addEventListener('click', bkUndo);
  })();

  /* ---------- Reading aids: furigana, romaji line, word spacing (js/ja.js does the rendering; classes on <html>) ---------- */
  App.applyAids = () => JA.apply(App.state.settings);
  App.aidsHTML = () => {
    const s = App.state.settings;
    const seg = (key, opts) => '<div class="seg" role="group">' + opts.map(([v, l]) => '<button type="button" data-aid="' + key + '" data-v="' + v + '" aria-pressed="' + (String(s[key]) === v) + '" class="' + (String(s[key]) === v ? 'on' : '') + '">' + l + '</button>').join('') + '</div>';
    return '<div class="aids"><div class="aid-sample tl">夜《よる》 は よく 眠《ねむ》れて います か。</div>' +
      '<div class="aid"><span>Furigana <small class="muted" style="font-weight:400">readings above kanji</small></span>' + seg('furigana', [['on', 'Always'], ['tap', 'On tap'], ['off', 'Off']]) + '</div>' +
      '<div class="aid"><span>Romaji <small class="muted" style="font-weight:400">Latin letters under sentences</small></span>' + seg('romaji', [['true', 'On'], ['false', 'Off']]) + '</div>' +
      '<div class="aid"><span>Spaces between words</span>' + seg('spacing', [['true', 'On'], ['false', 'Off']]) + '</div></div>';
  };
  App.bindAids = (el, redraw) => el.querySelectorAll('[data-aid]').forEach((b) => (b.onclick = (e) => {
    e.stopPropagation();
    const k = b.dataset.aid, v = b.dataset.v;
    App.state.settings[k] = k === 'furigana' ? v : v === 'true';
    App.save(); App.applyAids(); redraw && redraw();
  }));

  /* ---------- Language of the shell (Settings and About): English or Japanese ---------- */
  App.setLang = (l) => {
    App.state.settings.uiLang = l === 'tl' ? 'tl' : 'en'; App.save();
    applyStatic(); buildNav(); fillRecent(); App.applyTheme(); bkPaint(); render();
  };
  App.langSeg = () => '<div data-norj><div class="seg" role="group" aria-label="' + esc(plainStr(t('about.language'))) + '">' +
    [['en', 'about.langEn'], ['tl', 'about.langTl']].map(([k, l]) => '<button type="button" data-lang="' + k + '" aria-pressed="' + (lang() === k) + '" class="' + (lang() === k ? 'on' : '') + '">' + esc(t(l)) + '</button>').join('') + '</div>' +
    '<p class="muted small" style="margin:8px 0 0">' + esc(t('about.langNote')) + ' ' + esc(t('about.langHint')) + '</p></div>';
  App.bindLang = (el) => el.querySelectorAll('[data-lang]').forEach((b) => (b.onclick = () => App.setLang(b.dataset.lang)));

  /* ---------- Universal search ---------- */
  const gs = $('#gsearch'), sug = $('#gsuggest');
  let active = -1, results = [];
  function hideSuggest() { sug.hidden = true; active = -1; }
  /* Phones: the search icon (#search-btn) opens the field full width at the top (body.search-open); Cancel, Escape or any navigation closes it. */
  const phoneBar = () => matchMedia('(max-width: 720px)').matches;
  function closeSearch() { document.body.classList.remove('search-open'); }
  function openSearch() {
    const pd = $('#textSizePanel'); if (pd && !pd.hidden) { pd.hidden = true; $('#textSizeBtn').setAttribute('aria-expanded', 'false'); }
    if (document.body.classList.contains('drawer-open')) closeDrawer(false);
    if (phoneBar()) { document.body.classList.add('search-open'); gs.focus(); if (gs.value.trim()) showSuggest(); }
    else { gs.focus(); gs.select(); }
  }
  window.openSearch = openSearch;
  $('#search-btn').onclick = openSearch;
  $('#search-cancel').onclick = () => { closeSearch(); hideSuggest(); gs.blur(); };
  window.addEventListener('resize', () => { if (!phoneBar()) closeSearch(); });
  function showSuggest() {
    const v = gs.value.trim();
    if (!v) { hideSuggest(); return; }
    results = App.searchAll(v, 8);
    sug.innerHTML = results.map((r, i) => '<a href="' + r.route + '" role="option" data-i="' + i + '"' + (i === active ? ' class="active"' : '') + '><div class="stype">' + esc(r.type) + '</div><div data-norj><b class="' + (r.type === 'Dictionary' || r.type === 'Phrase' ? 'tl' : '') + '">' + esc(r.title) + '</b></div><div class="small muted">' + esc(r.sub || '') + '</div></a>').join('') +
      '<a href="#/search?q=' + encodeURIComponent(v) + '"><b>See all results for “' + esc(v) + '”</b></a>';
    sug.hidden = false;
  }
  let st;
  gs.addEventListener('input', () => { clearTimeout(st); st = setTimeout(() => { active = -1; showSuggest(); }, 120); });
  gs.addEventListener('focus', () => { if (gs.value.trim()) showSuggest(); });
  gs.addEventListener('keydown', (e) => {
    const n = sug.querySelectorAll('a').length;
    if (e.key === 'ArrowDown') { e.preventDefault(); active = Math.min(n - 1, active + 1); showSuggest(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); active = Math.max(-1, active - 1); showSuggest(); }
    else if (e.key === 'Enter') {
      e.preventDefault();
      const a = sug.querySelectorAll('a')[active];
      App.go(a ? a.getAttribute('href') : '#/search?q=' + encodeURIComponent(gs.value.trim()));
      gs.blur(); hideSuggest(); closeSearch();
    } else if (e.key === 'Escape') { hideSuggest(); gs.blur(); closeSearch(); }
  });
  document.addEventListener('click', (e) => { if (!e.target.closest('.searchwrap')) hideSuggest(); else if (e.target.closest('.suggest a')) { hideSuggest(); gs.blur(); closeSearch(); } });

  /* ---------- Global events ---------- */
  document.addEventListener('click', (e) => {
    const s = e.target.closest('[data-say]');
    if (s) { e.preventDefault(); e.stopPropagation(); App.speak(s.dataset.say); return; }
    const a = e.target.closest('[data-addcard]');
    if (a) {
      const id = a.dataset.addcard;
      if (!App.state.srs[id]) { App.state.srs[id] = { e: 2.5, i: 0, r: 0, due: Date.now() }; App.save(); App.toast('Added to flashcards. It will appear in All due reviews.'); }
      else App.toast('Already in your flashcards.');
      if (a.classList.contains('say')) a.innerHTML = icons.check; else a.innerHTML = icons.check + ' In deck';
    }
  }, true);
  document.addEventListener('keydown', (e) => {
    if (e.altKey && (e.key === 'ArrowLeft' || e.key === 'ArrowRight') && !e.target.matches('input,textarea,select,[contenteditable]')) {
      e.preventDefault(); if (e.key === 'ArrowLeft') history.back(); else history.forward(); return;
    }
    if (e.key === '/' && !e.target.matches('input,textarea,select')) { e.preventDefault(); openSearch(); return; }
    App.keyHandler && App.keyHandler(e);
  });

  /* Sidebar choice is kept in this app's progress blob (settings.navCollapsed), so backups carry it. */
  var store = { get: function (k, d) { var s = App.state.settings || {}; return Object.prototype.hasOwnProperty.call(s, k) ? s[k] : d; },
                set: function (k, v) { App.state.settings[k] = v; App.save(); } };
  /* ---------- Sidebar button: three views on iPad and desktop ----------
     Wide screens (sidebar docked, 1000px and up): sidebar shown -> sidebar hidden -> full screen -> shown.
     iPad portrait (721-999px, where the sidebar is a drawer): normal -> full screen -> normal.
     Full screen hides the top bar, sidebar, bottom tabs and chapter contents rail so only the page shows.
     A small floating button in the top-right corner (or Esc) brings everything back, out of the way of
     the page's own buttons. Full screen is never remembered across reloads: the app
     always opens with its navigation in place. */
  var viewRoot = document.documentElement;
  var collapseBtn = document.getElementById('collapse-btn');
  var wideNav = window.matchMedia('(min-width: 1000px)');
  var ICON_PANEL = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="4.5" width="17" height="15" rx="3" fill="none" stroke="currentColor" stroke-width="2"/><path d="M9.5 5v14" stroke="currentColor" stroke-width="2"/></svg>';
  var ICON_EXPAND = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var ICON_SHRINK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var focusExit = document.createElement('button');
  focusExit.type = 'button'; focusExit.className = 'focus-exit'; focusExit.id = 'focus-exit'; focusExit.hidden = true;
  focusExit.innerHTML = ICON_SHRINK;
  document.body.appendChild(focusExit);
  var collapsedBeforeFocus = false, focusIdle = null;
  viewRoot.classList.toggle('nav-collapsed', !!store.get('navCollapsed', false));
  function inFocus() { return viewRoot.classList.contains('focus-mode'); }
  function nextView() {
    if (inFocus()) return 'show';
    if (wideNav.matches && !viewRoot.classList.contains('nav-collapsed')) return 'hide';
    return 'focus';
  }
  function labelCollapse() {
    var n = nextView(), key = n === 'hide' ? 'sidebar.hide' : n === 'focus' ? 'sidebar.focus' : 'sidebar.show';
    collapseBtn.setAttribute('aria-label', t(key));
    collapseBtn.setAttribute('title', t(key));
    collapseBtn.setAttribute('aria-expanded', String(!viewRoot.classList.contains('nav-collapsed') && !inFocus()));
    collapseBtn.innerHTML = n === 'hide' ? ICON_PANEL : ICON_EXPAND;
    focusExit.setAttribute('aria-label', t('focus.exit'));
    focusExit.setAttribute('title', t('focus.exit') + ' (Esc)');
  }
  function topPx() { return parseFloat(viewRoot.style.getPropertyValue('--top')) || 0; }
  /* Keep the line you were reading in the same place while the bars come and go. */
  function keepPlace(change) {
    var main = document.getElementById('main') || document.body, el = null, before = 0, gap = 0;
    if (window.scrollY > 0) {
      var r = main.getBoundingClientRect(), y0 = topPx();
      el = document.elementFromPoint(Math.min(Math.max(r.left + r.width / 2, 1), window.innerWidth - 1), y0 + 12);
      if (el && el.closest('.topbar, .sidenav, .focus-exit, .tabbar')) el = null;
      if (el) { before = el.getBoundingClientRect().top; gap = before - y0; }
    }
    change();
    if (el && el.isConnected) {
      var diff = el.getBoundingClientRect().top - (topPx() + gap);
      if (Math.abs(diff) > 1) window.scrollTo({ top: window.scrollY + diff, behavior: 'instant' });
    }
  }
  var standaloneApp = (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || window.navigator.standalone === true;
  function fsElement() { return document.fullscreenElement || document.webkitFullscreenElement || null; }
  function enterBrowserFullscreen() {   // also hides the browser's own bars where the browser allows it
    if (standaloneApp || fsElement()) return;
    var go = viewRoot.requestFullscreen || viewRoot.webkitRequestFullscreen;
    if (!go) return;
    try { var p = go.call(viewRoot); if (p && p.catch) p.catch(function () {}); } catch (e) { /* not allowed here: in-app full screen still works */ }
  }
  function leaveBrowserFullscreen() {
    if (!fsElement()) return;
    var stop = document.exitFullscreen || document.webkitExitFullscreen;
    try { var p = stop.call(document); if (p && p.catch) p.catch(function () {}); } catch (e) { /* already left */ }
  }
  function wakeExit() {
    if (!inFocus()) return;
    focusExit.classList.remove('is-idle');
    clearTimeout(focusIdle);
    focusIdle = setTimeout(function () { focusExit.classList.add('is-idle'); }, 2500);
  }
  function setNavView(v) {
    keepPlace(function () {
      if (v === 'focus') {
        if (document.body.classList.contains('drawer-open') && typeof closeDrawer === 'function') closeDrawer();
        collapsedBeforeFocus = viewRoot.classList.contains('nav-collapsed');
        viewRoot.classList.add('focus-mode', 'nav-collapsed');
        focusExit.hidden = false;
      } else {
        var collapsed = v === 'hidden' || (v === 'restore' && collapsedBeforeFocus);
        viewRoot.classList.remove('focus-mode');
        viewRoot.classList.toggle('nav-collapsed', collapsed);
        store.set('navCollapsed', collapsed);
        focusExit.hidden = true;
        focusExit.classList.remove('is-idle');
      }
      setTopVar();
    });
    if (v === 'focus') { enterBrowserFullscreen(); wakeExit(); } else leaveBrowserFullscreen();
    labelCollapse();
  }
  /* Leaving full screen: back to "sidebar shown" on wide screens (end of the cycle); elsewhere, as it was. */
  function exitFocus() { setNavView(wideNav.matches ? 'shown' : 'restore'); }
  collapseBtn.addEventListener('click', function () {
    var n = nextView();
    setNavView(n === 'hide' ? 'hidden' : n === 'focus' ? 'focus' : 'shown');
  });
  focusExit.addEventListener('click', function () { exitFocus(); collapseBtn.focus(); });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape' || !inFocus() || document.body.classList.contains('drawer-open') || document.querySelector('dialog[open]')) return;
    exitFocus(); collapseBtn.focus();
  });
  ['fullscreenchange', 'webkitfullscreenchange'].forEach(function (ev) {
    document.addEventListener(ev, function () { if (!fsElement() && inFocus()) exitFocus(); });   // browser's own Esc / X
  });
  ['mousemove', 'touchstart'].forEach(function (ev) { document.addEventListener(ev, wakeExit, { passive: true }); });
  if (wideNav.addEventListener) wideNav.addEventListener('change', labelCollapse); else if (wideNav.addListener) wideNav.addListener(labelCollapse);
  labelCollapse();
  /* Keyboard: Ctrl/Cmd+\ presses the sidebar button (shown -> hidden -> full screen -> shown);
     "/" jumps to the search box from anywhere that is not a text field. */
  document.addEventListener('keydown', function (e) {
    if (e.key === '\\' && (e.ctrlKey || e.metaKey) && !e.altKey) {
      if (inFocus()) { e.preventDefault(); exitFocus(); return; }
      if (collapseBtn.offsetParent !== null) { e.preventDefault(); collapseBtn.click(); }
      return;
    }
    if (e.key !== '/' || e.ctrlKey || e.metaKey || e.altKey || e.defaultPrevented) return;
    var tg = e.target, tag = tg && tg.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || (tg && tg.isContentEditable)) return;
    var q = document.getElementById('gsearch');
    if (!q) return;
    e.preventDefault();
    if (inFocus()) exitFocus();
    if (document.body.classList.contains('drawer-open') && typeof closeDrawer === 'function') closeDrawer();
    window.openSearch();
  }, true);   // capture: runs before the app's own "/" handler, so full screen closes first

  /* ---------- Install + offline ---------- */
  window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); App.installPrompt = e; });
  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
    window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
  }

  applyStatic();
  App.applyAids();
  buildNav();
  App.applyTheme();
  Skins.init({ get: () => App.state.settings.skin || 'app', set: (v) => { if (v === 'app') delete App.state.settings.skin; else App.state.settings.skin = v; App.save(); } });
  document.addEventListener('change', (e) => { if (e.target && e.target.name === 'skin') Skins.set(e.target.value); });
  setTopVar();
  bkPaint();
  // Recorded audio pack (audio/manifest.json); without it the device's Japanese voice is used.
  App.loadAudioPack().then(() => { if (/^#\/(settings|speak)/.test(location.hash)) render(); });
  if (!location.hash) { try { history.replaceState({ idx: 0 }, '', '#/'); } catch (e) { location.hash = '#/'; } }
  render();
  // Voices load asynchronously in some browsers; refresh voice-dependent pages once.
  if (window.speechSynthesis) speechSynthesis.addEventListener && speechSynthesis.addEventListener('voiceschanged', () => { if (/^#\/(settings|speak)/.test(location.hash)) render(); }, { once: true });
})();
