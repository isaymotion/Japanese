"""1.6.0 Living in Japan (#/life, js/life.js) and what it links to. Phone 390x844 light and dark, small phone 360x740,
desktop 1280x800: the hub (sections, tiles), every link on it opens a page without errors / raw notation / overflow /
"not found"; Speaking topic chip (?topic=life shows only topic 'life' dialogues, combines with the level, is remembered);
Pictures shows the "Living in Japan" group; Signs shows the two new groups (life, safety) and a quiz runs on one of them.
Screenshots /tmp/qa-out/life_*.png. Last line: life: <n> overflow, errors [...]"""
import os
from playwright.sync_api import sync_playwright
URL = 'http://localhost:' + os.environ.get('QA_PORT', '8765') + '/index.html'
OUT = '/tmp/qa-out/'
os.makedirs(OUT, exist_ok=True)
problems, overflow = [], [0]
ANS = """()=>{const box=document.querySelector('#sgq'); const S=SIGNS.signs; const sp=s=>JA.speak(s);
  const qb=box.querySelector('.sg-qboard .sg-board');
  const xs=qb ? S.filter(y=>sp(y.ja)===qb.textContent.trim()) : S.filter(y=>y.en===box.querySelector('.sg-q').textContent.trim());
  const os=[...box.querySelectorAll('.opt')];
  return os.findIndex(o=> qb ? xs.some(x=>JA.textOf(o).replace(/^\\s*\\d\\s*/,'').trim()===x.en) : xs.some(x=>o.querySelector('.sg-board').textContent.trim()===sp(x.ja)))}"""


def run(b, w, h, name, dark):
    ctx = b.new_context(viewport={'width': w, 'height': h}, color_scheme='dark' if dark else 'light')
    pg = ctx.new_page()
    errs = []
    pg.on('console', lambda m: errs.append(m.text) if m.type == 'error' and '403' not in m.text and 'net::ERR_' not in m.text else None)
    pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.goto(URL + '#/'); pg.wait_for_timeout(500)
    pg.evaluate("()=>{localStorage.clear()}"); pg.reload(); pg.wait_for_timeout(800)

    def go(hh): pg.evaluate("h=>{location.hash=h}", hh); pg.wait_for_timeout(380)

    def check(tag):
        ov = pg.evaluate("document.documentElement.scrollWidth>innerWidth+1")
        raw = pg.evaluate("document.querySelector('#view').innerText.includes('《')")
        bad = pg.evaluate("(()=>{const t=(document.querySelector('#view h1')||{}).textContent||''; return !document.querySelector('#view h1') || /not found|went wrong/i.test(t) || /not found/i.test(document.querySelector('#view').innerText.slice(0,200))})()")
        if ov: overflow[0] += 1; problems.append(f'{name} {tag} overflow')
        if raw: problems.append(f'{name} {tag} raw notation')
        if bad: problems.append(f'{name} {tag} page missing or not found')

    # Hub
    go('#/life'); check('hub')
    h2 = pg.evaluate("[...document.querySelectorAll('#view h2')].map(x=>x.textContent.trim())")
    tiles = pg.locator('#view a.tile').count()
    print(name, 'hub sections', h2, '| tiles', tiles)
    for want in ['Picture words', 'Signs', 'Machine buttons', 'Dialogues', 'In an emergency']:
        if want not in h2: problems.append(f'{name} hub section {want} missing')
    if not pg.evaluate("/Rules differ by town/.test(document.querySelector('#view').innerText)"): problems.append(f'{name} hub intro')
    pg.screenshot(path=OUT + f'life_hub_{name}.png', full_page=False)
    if name == 'phone-light': pg.screenshot(path=OUT + 'life_hub_full_phone-light.png', full_page=True)
    hrefs = pg.evaluate("[...new Set([...document.querySelectorAll('#view a[href^=\"#/\"]')].map(a=>a.getAttribute('href')))]")
    need = pg.evaluate("""(()=>{const s=App.pictures.sets().filter(x=>x.group==='life').map(x=>'#/pictures/'+x.id);
      const d=DIALOGUES.filter(x=>x.topic==='life').map(x=>'#/speak/'+x.id); return s.concat(d,['#/signs?tab=learn&g=life','#/signs?tab=learn&g=safety','#/speak/kyuukyuu-119'])})()""")
    miss = [x for x in need if x not in hrefs]
    if miss: problems.append(f'{name} hub links missing {miss}')
    for hh in hrefs:
        go(hh); check('link ' + hh)
    print(name, 'links opened', len(hrefs))
    # Speaking topic chip
    go('#/speak?topic=life&lv=all')
    want = pg.evaluate("DIALOGUES.filter(d=>d.topic==='life').map(d=>'#/speak/'+d.id).sort()")
    got = sorted(pg.evaluate("[...document.querySelectorAll('#view .grid a.tile')].map(a=>a.getAttribute('href')).filter(h=>!/case-/.test(h))"))
    if got != want: problems.append(f'{name} topic chip shows {len(got)} tiles, want {len(want)}')
    on = pg.evaluate("(document.querySelector('[data-topic].on')||{}).dataset ? document.querySelector('[data-topic].on').dataset.topic : ''")
    if on != 'life': problems.append(f'{name} topic chip not on ({on})')
    check('speak topic'); pg.screenshot(path=OUT + f'life_speak_{name}.png')
    go('#/speak?lv=N4')   # topic remembered, combined with the level
    got4 = sorted(pg.evaluate("[...document.querySelectorAll('#view .grid a.tile')].map(a=>a.getAttribute('href')).filter(h=>!/case-/.test(h))"))
    want4 = pg.evaluate("DIALOGUES.filter(d=>d.topic==='life'&&d.level==='N4').map(d=>'#/speak/'+d.id).sort()")
    if got4 != want4: problems.append(f'{name} topic + N4 shows {len(got4)}, want {len(want4)}')
    go('#/speak?topic=all&lv=all')
    alln = pg.evaluate("[...document.querySelectorAll('#view .grid a.tile')].filter(a=>!/case-/.test(a.getAttribute('href'))).length")
    if alln <= len(want): problems.append(f'{name} topic all shows {alln}')
    print(name, 'speak: life', len(got), '| life N4', len(got4), '| all', alln)
    # Pictures
    go('#/pictures'); check('pictures')
    if not pg.evaluate("[...document.querySelectorAll('#view h2')].some(h=>h.textContent.trim()==='Living in Japan')"): problems.append(f'{name} pictures group missing')
    # Signs: the two new groups, then a quiz on 'life'
    go('#/signs?tab=learn&g=all'); check('signs learn')
    titles = pg.evaluate("SIGNS.groups.filter(g=>g.id==='life'||g.id==='safety').map(g=>g.title)")
    h2s = pg.evaluate("[...document.querySelectorAll('#sgbox h2')].map(x=>x.textContent.trim())")
    for t in titles:
        if t not in h2s: problems.append(f'{name} signs group {t} not shown')
    if len(titles) != 2: problems.append(f'{name} signs groups life/safety: {titles}')
    go('#/signs?tab=learn&g=safety'); check('signs safety'); pg.screenshot(path=OUT + f'life_signs_safety_{name}.png')
    go('#/signs?tab=quiz&g=life'); pg.locator('#sggo').click(); pg.wait_for_timeout(300)
    n = 0
    while pg.locator('#sgq .opt').count() and pg.locator('#sgq [data-act=next]').count() == 0:
        right = pg.evaluate(ANS)
        if right < 0: problems.append(f'{name} life quiz q{n} no right option'); break
        pg.locator(f'#sgq .opt[data-k="{right if n else (right + 1) % 4}"]').click()
        check(f'life quiz q{n}')
        pg.locator('#sgq [data-act=next]').click(); pg.wait_for_timeout(60); n += 1
        if n > 25: break
    best = pg.evaluate("App.state.done.signs && App.state.done.signs['quiz:life:ja-en']")
    print(name, 'life quiz questions', n, '| best', best)
    if not isinstance(best, (int, float)): problems.append(f'{name} life quiz score not saved')
    ctx.close()
    return errs


with sync_playwright() as p:
    b = p.chromium.launch()
    errors = []
    for w, h, name, dark in [(390, 844, 'phone-light', False), (390, 844, 'phone-dark', True), (360, 740, 'small', False), (1280, 800, 'desk', False)]:
        errors += run(b, w, h, name, dark)
    b.close()
print('problems', problems)
print(f'life: {overflow[0]} overflow, errors {sorted(set(errors)) + ["FAIL " + x for x in problems if "overflow" not in x]}')
