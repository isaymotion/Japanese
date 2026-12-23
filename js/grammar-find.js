/* Find a grammar pattern (#/grammar-find?q=…&lv=…, 1.6.0). A search over every lesson's patterns, built at run time from
   window.LESSONS (nothing stored but the last level chip, state.gfindLevel, as the Lessons page keeps state.lessonLevel).
   Patterns of a lesson: the part of its title before the first ":" split on ", " and " / " (the part after it when only
   that part has Japanese, as in "Polite verbs: ます, ません"; the whole title when it has no ":"), plus the first-column cells of every table whose first header is "Pattern" (gist = that row's second cell).
   English gist of a title pattern: the title after ":", else the summary. A pattern is listed once per lesson.
   Matching ignores 〜, spaces and punctuation: Japanese by surface form (readings removed) and by reading (kana typed
   finds kanji patterns), romaji by the app's own romaji (JA.romaji), English by word starts in the gist, the meaning
   and the summary. Review lessons are results only when nothing else matches. At most 60 results are shown.
   With an empty box: "Browse by unit", one collapsible block per level, units in lesson order with their patterns. */
(function () {
  const { esc, norm, flat, hira } = App;
  const V = App.views, S = () => App.state;
  const MAX = 60;
  const LVS = ['N5', 'N4', 'N3', 'N2', 'N1'];
  const ORDER = ['Starter', 'N5', 'N4', 'N3', 'N2', 'N1'];
  const deHtml = (h) => String(h || '').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/\s+/g, ' ').trim();
  const rjFlat = (s) => flat(JA.romaji(s)).replace(/~/g, '').replace(/[āīūēō]/g, (c) => ({ ā: 'aa', ī: 'ii', ū: 'uu', ē: 'ee', ō: 'ou' }[c]));
  let INDEX = null;

  function build() {
    if (INDEX) return INDEX;
    const out = [];
    (Array.isArray(window.LESSONS) ? window.LESSONS : []).forEach((l, li) => {
      if (!l || !l.id || !l.title) return;
      const seen = new Set();
      const at = l.title.indexOf(':');
      let head = at >= 0 ? l.title.slice(0, at) : l.title, meaning = at >= 0 ? l.title.slice(at + 1).trim() : '';
      // About a fifth of the titles put the English first ("Polite verbs: ます, ません, ました"): then the patterns are after the ":".
      if (at >= 0 && !JA.hasJa(head) && JA.hasJa(meaning)) { const x = head.trim(); head = meaning; meaning = x; }
      const add = (p, gist, fromTitle) => {
        p = String(p || '').trim(); if (!p) return;
        const k = flat(p.replace(/\s*\([A-Za-z ,'-]+\)/g, '')); if (!k || seen.has(k)) return; seen.add(k);   // "〜ため に (purpose)" = "〜ため に"
        const ja = JA.hasJa(p);
        out.push({ p, ja, gist: gist || '', l, li, title: fromTitle, surf: k, read: ja ? hira(p) : '', rj: ja ? rjFlat(p) : '',
          en: ' ' + norm([gist, meaning, l.summary].filter(Boolean).join(' ')) + ' ', gistN: ' ' + norm(gist || '') + ' ' });
      };
      (at >= 0 || JA.hasJa(head) ? head.split(/, | \/ /) : [head]).forEach((p) => add(p, meaning || l.summary || '', true));
      const re = /<table>([\s\S]*?)<\/table>/g; let m;
      while ((m = re.exec(l.body || ''))) {
        const rows = m[1].match(/<tr>[\s\S]*?<\/tr>/g) || [];
        const cells = (r) => (r.match(/<t[hd][^>]*>([\s\S]*?)<\/t[hd]>/g) || []).map((c) => deHtml(c.replace(/^<t[hd][^>]*>|<\/t[hd]>$/g, '')));
        if (!rows.length || (cells(rows[0])[0] || '').toLowerCase() !== 'pattern') continue;
        // A cell with alternatives ("〜に 関《かん》して / 〜に 関《かん》する + noun") gives one pattern each when every part is Japanese.
        rows.slice(1).forEach((r) => { const c = cells(r); if (!c[0]) return; const parts = c[0].split(' / '); (parts.length > 1 && parts.every((x) => JA.hasJa(x)) ? parts : [c[0]]).forEach((x) => add(x, c[1] || '', false)); });
      }
    });
    return (INDEX = out);
  }
  App.grammarIndex = build;   // for QA

  function score(hay, q, loose) {
    if (!hay || !q) return 0;
    if (hay === q) return 100;
    if (hay.startsWith(q)) return 75;
    if (loose && hay.includes(q)) return 45;
    return 0;
  }
  const words = (s) => norm(s).split(/[\s,;:/()]+/).filter((w) => w.length > 1 || /[0-9]/.test(w));
  const wordAt = (hay, w) => new RegExp('[^a-z0-9]' + w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).test(hay);
  function search(q, lv) {
    const raw = String(q || '').trim(); if (!raw) return [];
    const fq = flat(raw), hasJa = JA.hasJa(raw) || /[ぁ-ヿ]/.test(raw), hq = hasJa ? hira(raw) : '';
    const latin = /^[a-z' -]+$/i.test(raw), ws = latin ? words(raw) : [];
    const res = [];
    build().forEach((e) => {
      if (lv && e.l.level !== lv) return;
      let s = 0;
      if (hasJa && fq) s = Math.max(score(e.surf, fq, true), score(e.read, hq, true));
      if (latin) {
        if (e.ja && fq.length >= 2) s = Math.max(s, score(e.rj, fq, fq.length >= 3) - 2);
        if (ws.length && ws.every((w) => wordAt(e.en, w))) s = Math.max(s, ws.every((w) => wordAt(e.gistN, w)) ? 60 : 30);
        if (!e.ja && score(flat(e.p), fq, true)) s = Math.max(s, 35);
      }
      if (s) res.push({ e, s });
    });
    const main = res.filter((r) => !r.e.l.review);
    const list = main.length ? main : res;
    return list.sort((a, b) => b.s - a.s || ORDER.indexOf(a.e.l.level) - ORDER.indexOf(b.e.l.level) || a.e.li - b.e.li);
  }
  App.grammarFind = search;   // for QA

  const lvPill = (lv) => '<span class="pill lv">' + esc(lv) + '</span>';
  const rv = (l) => (l.review ? '<span class="pill rv">Review</span>' : '');
  const result = (e) => '<div class="entry gf-hit"><div class="w"><a href="#/lessons/' + esc(e.l.id) + '">' + esc(e.p) + '</a></div>' +
    '<div class="d">' + esc(e.gist || e.l.summary || '') + '</div>' +
    '<div class="nn row" style="gap:6px">' + lvPill(e.l.level) + rv(e.l) + '<span>' + esc(e.l.unit || '') + (e.title ? '' : ' · <a href="#/lessons/' + esc(e.l.id) + '">' + esc(e.l.title) + '</a>') + '</span></div></div>';

  function browse(lv) {
    const idx = build(), lvs = ORDER.filter((k) => (!lv || k === lv) && idx.some((e) => e.l.level === k));
    return '<h2 style="margin-top:18px">Browse by unit</h2><p class="muted small" style="margin-top:0">Every lesson by level and unit, with the patterns it teaches. Tap a level to open it.</p>' +
      lvs.map((k) => {
        const units = [];
        idx.filter((e) => e.l.level === k).forEach((e) => {
          let u = units.find((x) => x.name === e.l.unit); if (!u) units.push((u = { name: e.l.unit, ls: [] }));
          let le = u.ls.find((x) => x.l === e.l); if (!le) u.ls.push((le = { l: e.l, ps: [] }));
          if (e.ja) le.ps.push(e.p);
        });
        const nL = units.reduce((a, u) => a + u.ls.length, 0);
        return '<details class="card gf-lv" style="margin-top:10px"' + (lv ? ' open' : '') + '><summary style="min-height:44px;display:flex;align-items:center;gap:10px;font-weight:600">' + lvPill(k) + '<span>' + units.length + ' unit' + (units.length === 1 ? '' : 's') + ' · ' + nL + ' lesson' + (nL === 1 ? '' : 's') + '</span></summary>' +
          units.map((u) => '<div class="gf-unit" style="margin-top:12px"><span class="eyebrow">' + esc(u.name) + '</span>' +
            u.ls.map(({ l, ps }) => '<div class="entry"><div class="w"><a href="#/lessons/' + esc(l.id) + '">' + esc(l.title) + '</a></div>' + rv(l) +
              (ps.length > 1 || (ps.length && !l.title.includes(ps[0])) ? '<div class="nn" data-norj>' + ps.slice(0, 14).map(esc).join('<span aria-hidden="true"> · </span>') + (ps.length > 14 ? ' …' : '') + '</div>' : '') + '</div>').join('') + '</div>').join('') +
          '</details>';
      }).join('');
  }

  V.grammarFind = (el, p, q) => {
    q = q || {};
    const all = build();
    const avail = LVS.filter((k) => all.some((e) => e.l.level === k));
    let lv = q.lv === 'all' ? '' : avail.includes(q.lv) ? q.lv : avail.includes(S().gfindLevel) && !q.lv ? S().gfindLevel : '';
    let term = q.q || '';
    const remember = () => { if ((S().gfindLevel || '') !== lv) { S().gfindLevel = lv; App.save(); } };
    remember();
    el.innerHTML = '<div class="breadcrumb"><a href="#/lessons">Lessons</a> / Find a grammar pattern</div><h1>Find a grammar pattern</h1>' +
      '<p class="muted" data-norj>Type a pattern in Japanese (kana is enough: <span>ため</span> finds <span>〜ため に</span>), in romaji (<i>tame</i>), or an English word (<i>because</i>). ' + all.length + ' patterns from ' + new Set(all.map((e) => e.l.id)).size + ' lessons.</p>' +
      '<div class="stack"><label class="sr-only" for="gfq">Pattern, romaji or English</label><input class="input" id="gfq" type="search" autocomplete="off" spellcheck="false" placeholder="ため, tame, because…" value="' + esc(term) + '">' +
      '<div class="seg" role="group" aria-label="Level" data-norj>' + [['', 'All']].concat(avail.map((k) => [k, k])).map(([k, t]) => '<button type="button" data-gflv="' + (k || 'all') + '" aria-pressed="' + (lv === k) + '" class="' + (lv === k ? 'on' : '') + '">' + esc(t) + '</button>').join('') + '</div></div>' +
      '<div id="gfres" style="margin-top:12px" aria-live="polite"></div>';
    const box = el.querySelector('#gfres'), inp = el.querySelector('#gfq');
    const sync = () => { const qs = new URLSearchParams(); if (term) qs.set('q', term); const h = '#/grammar-find' + (qs.toString() ? '?' + qs : ''); if (location.hash !== h) try { history.replaceState(history.state, '', h); } catch (x) {} };
    const draw = () => {
      if (!term.trim()) { box.innerHTML = browse(lv); return; }
      const res = search(term, lv), shown = res.slice(0, MAX);
      box.innerHTML = '<p class="muted small" id="gfcount" data-norj>' + (res.length ? res.length + ' pattern' + (res.length === 1 ? '' : 's') + (res.length > MAX ? ' (showing ' + MAX + ')' : '') : 'No pattern found') + ' for “' + esc(term.trim()) + '”' + (lv ? ' in ' + esc(lv) : '') + '.' +
        (res.length && res.every((r) => r.e.l.review) ? ' Only review lessons match.' : '') + '</p>' +
        (shown.length ? '<div class="card">' + shown.map((r) => result(r.e)).join('') + '</div>' : '<div class="notice info">Try the plain form without endings, kana instead of kanji, or one English word.' + (lv ? ' Or choose All levels.' : '') + '</div>');
    };
    let t;
    inp.oninput = () => { clearTimeout(t); t = setTimeout(() => { term = inp.value; sync(); draw(); }, 120); };
    inp.onkeydown = (e) => {
      if (e.key === 'Enter') { e.preventDefault(); clearTimeout(t); term = inp.value; sync(); draw(); const a = box.querySelector('.gf-hit a'); if (a && term.trim()) a.focus(); }
      else if (e.key === 'ArrowDown') { const a = box.querySelector('.gf-hit a, details summary'); if (a) { e.preventDefault(); a.focus(); } }
      else if (e.key === 'Escape' && inp.value) { e.preventDefault(); inp.value = ''; term = ''; sync(); draw(); }
    };
    box.addEventListener('keydown', (e) => {   // arrow keys move between results; Up from the first goes back to the box
      if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
      const links = [...box.querySelectorAll('.gf-hit .w a')], i = links.indexOf(document.activeElement);
      if (i < 0) return;
      e.preventDefault();
      if (e.key === 'ArrowDown' && links[i + 1]) links[i + 1].focus();
      else if (e.key === 'ArrowUp') (links[i - 1] || inp).focus();
    });
    el.querySelectorAll('[data-gflv]').forEach((b) => (b.onclick = () => {
      lv = b.dataset.gflv === 'all' ? '' : b.dataset.gflv; remember();
      el.querySelectorAll('[data-gflv]').forEach((x) => { const on = x === b; x.classList.toggle('on', on); x.setAttribute('aria-pressed', String(on)); });
      draw();
    }));
    draw();
    if (window.innerWidth > 860) setTimeout(() => inp.focus(), 0);
  };
})();
