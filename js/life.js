/* Living in Japan (#/life, 1.6.0): a hub page for everyday Japanese off duty. It holds no content of its own: every list
   is built from the data (picture sets with group 'life' plus a curated list of related sets, sign groups, machine panels,
   dialogues with topic 'life'), so an id that does not exist is skipped and the page never breaks.
   Links: #/pictures/<set id>, #/signs?tab=learn&g=<group> (and ?tab=quiz), #/signs?tab=panels&p=<panel id>,
   #/speak/<dialogue id>, #/speak?topic=life. */
(function () {
  const { esc } = App;
  const V = App.views;
  // Curated ids (existing data, in the order shown). Life picture sets come first, found by their group.
  const RELATED_SETS = ['station', 'shops', 'pharmacy-counter', 'hospital-floor', 'street', 'buildings'];
  const SIGN_GROUPS = ['life', 'safety', 'station', 'shop', 'medicine-bag'];
  const PANELS = ['ticket', 'atm', 'vending', 'microwave', 'washer', 'aircon'];
  const CALL_119 = 'kyuukyuu-119';
  const arr = (x) => (Array.isArray(x) ? x : []);
  const crumb = (items) => '<div class="breadcrumb">' + items.map(([t, h]) => (h ? '<a href="' + h + '">' + esc(t) + '</a>' : esc(t))).join(' / ') + '</div>';
  const tile = (href, pills, title, p, ja) => '<a class="tile" href="' + href + '">' + (pills ? '<div class="row" style="gap:6px">' + pills + '</div>' : '') +
    '<h3' + (ja ? ' class="tl"' : '') + (pills ? ' style="margin-top:6px"' : '') + '>' + esc(title) + '</h3>' + (p ? '<p>' + esc(p) + '</p>' : '') + '</a>';
  const lvPill = (lv) => (lv ? '<span class="pill lv">' + esc(lv) + '</span>' : '');
  const section = (h, intro, body) => (body ? '<h2 style="margin-top:18px">' + esc(h) + '</h2>' + (intro ? '<p class="muted small" style="margin-top:0">' + intro + '</p>' : '') + body : '');

  V.life = (el) => {
    const P = App.pictures && typeof App.pictures.sets === 'function' ? App.pictures : null;
    const sets = P ? P.sets() : [];
    const setTiles = sets.filter((s) => s.group === 'life').concat(RELATED_SETS.map((id) => sets.find((s) => s.id === id)).filter(Boolean))
      .map((s) => { const n = arr(s.parts).length; return tile('#/pictures/' + encodeURIComponent(s.id), lvPill(s.lv) + '<span class="muted small">' + n + ' word' + (n === 1 ? '' : 's') + '</span>' + (s.group === 'life' ? '' : '<span class="pill">also useful</span>'), s.title || s.id, s.intro || ''); });

    const SG = window.SIGNS && typeof window.SIGNS === 'object' ? window.SIGNS : {};
    const signs = arr(SG.signs).filter((x) => x && x.id && x.ja && x.en);
    const groupTiles = SIGN_GROUPS.map((id) => arr(SG.groups).find((g) => g && g.id === id)).filter((g) => g && signs.some((x) => x.g === g.id))
      .map((g) => { const n = signs.filter((x) => x.g === g.id).length; return tile('#/signs?tab=learn&g=' + encodeURIComponent(g.id), '<span class="muted small">' + n + ' sign' + (n === 1 ? '' : 's') + '</span>', g.title || g.id, g.note || ''); });
    const quizLinks = SIGN_GROUPS.filter((id) => signs.some((x) => x.g === id)).length
      ? '<p class="small" style="margin:8px 0 0">Quiz yourself: ' + SIGN_GROUPS.map((id) => arr(SG.groups).find((g) => g && g.id === id)).filter((g) => g && signs.some((x) => x.g === g.id))
        .map((g) => '<a href="#/signs?tab=quiz&g=' + encodeURIComponent(g.id) + '">' + esc(g.title || g.id) + '</a>').join(' · ') + '</p>' : '';

    const panels = arr(window.SIGN_PANELS).filter((p) => p && p.id && Array.isArray(p.rows));
    const panelTiles = PANELS.map((id) => panels.find((p) => p.id === id)).filter(Boolean)
      .map((p) => tile('#/signs?tab=panels&p=' + encodeURIComponent(p.id), lvPill(p.lv), p.title || p.id, p.note ? String(p.note).split(/(?<=\.)\s/)[0] : ''));

    const dlgs = arr(window.DIALOGUES).filter((d) => d && d.id && d.topic === 'life' && Array.isArray(d.lines));
    const done = (App.state.done && App.state.done.dialogues) || {};
    const dlgTiles = dlgs.filter((d) => d.id !== CALL_119)
      .map((d) => tile('#/speak/' + encodeURIComponent(d.id), lvPill(d.level) + (done[d.id] != null ? '<span class="pill good">' + done[d.id] + '%</span>' : ''), d.title || d.id, d.lines.length + ' lines · you are ' + ((d.roles || [])[d.you] || 'you')));
    const call = dlgs.find((d) => d.id === CALL_119);

    el.innerHTML = crumb([['Practice', '#/practice'], ['Living in Japan']]) + '<h1>Living in Japan</h1>' +
      '<p class="muted">Everyday Japanese for living in Japan off duty: the convenience store, rubbish day, the station, the pharmacy and the local clinic, the city office, post and parcels, and being ready for an earthquake. Rules differ by town: check your town\'s guide.</p>' +
      section('Picture words', 'Tap a part of the picture to hear it, then find it, label it and point to it.', setTiles.length ? '<div class="grid">' + setTiles.join('') + '</div>' : '') +
      section('Signs', 'Notices at home, in the neighbourhood and on the way, with what to do.', groupTiles.length ? '<div class="grid">' + groupTiles.join('') + '</div>' + quizLinks : '') +
      section('Machine buttons', 'Press the right button: ticket machine, cash machine, vending machine and the machines at home.', panelTiles.length ? '<div class="grid">' + panelTiles.join('') + '</div>' : '') +
      section('Dialogues', 'Listen, shadow, then role-play your part. <a href="#/speak?topic=life">All Living in Japan dialogues</a>', dlgTiles.length ? '<div class="grid">' + dlgTiles.join('') + '</div>' : '') +
      section('In an emergency', '', call ? '<div class="grid">' + tile('#/speak/' + encodeURIComponent(call.id), lvPill(call.level) + (done[call.id] != null ? '<span class="pill good">' + done[call.id] + '%</span>' : ''), 'Calling 119', 'Practise a calm call for a neighbour who feels faint: fire or ambulance, the address, what happened. ' + (call.title ? '(' + call.title + ')' : '')) + '</div>' : '') +
      (setTiles.length + groupTiles.length + panelTiles.length + dlgTiles.length || call ? '' : '<div class="notice info">The Living in Japan pictures, signs and dialogues arrive with the next data update.</div>');
  };
})();
