"""1.6.0 Find a grammar pattern (#/grammar-find, js/grammar-find.js). Phone 390x844 light and dark, small phone 360x740,
desktop 1280x800: kana query finds a kanji-free or kanji pattern (ため → 〜ため), romaji ("tame"), English ("because"),
a kana query that only matches by reading (かんする → 〜に 関《かん》する), level chip (N1 only, remembered), unit browse (empty box,
collapsible levels with units), result link opens the lesson, Enter focuses the first result, at most 60 results with a count,
the Lessons page link. 0 horizontal overflow, no raw 《. Screenshots /tmp/qa-out/gfind_*.png.
Last line: grammar-find: <n> overflow, errors [...]"""
import os
from playwright.sync_api import sync_playwright
URL = 'http://localhost:' + os.environ.get('QA_PORT', '8765') + '/index.html'
OUT = '/tmp/qa-out/'
os.makedirs(OUT, exist_ok=True)
problems, overflow = [], [0]
HITS = "[...document.querySelectorAll('#gfres .gf-hit')].map(h=>({p:JA.speak(JA.textOf(h.querySelector('.w'))).replace(/\\s+/g,''),href:h.querySelector('.w a').getAttribute('href'),lv:(h.querySelector('.pill.lv')||{}).textContent}))"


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
        if pg.evaluate("document.documentElement.scrollWidth>innerWidth+1"): overflow[0] += 1; problems.append(f'{name} {tag} overflow')
        if pg.evaluate("document.querySelector('#view').innerText.includes('《')"): problems.append(f'{name} {tag} raw notation')

    def query(q):
        pg.fill('#gfq', q); pg.wait_for_timeout(350)
        return pg.evaluate(HITS)

    # Lessons page link
    go('#/lessons')
    if not pg.locator('#view a[href="#/grammar-find"]').count(): problems.append(f'{name} no Find a pattern link on Lessons')
    pg.locator('#view a[href="#/grammar-find"]').first.click(); pg.wait_for_timeout(400)
    if pg.evaluate("location.hash") != '#/grammar-find': problems.append(f'{name} lessons link did not open the finder')
    n_idx = pg.evaluate("App.grammarIndex().length"); n_les = pg.evaluate("new Set(App.grammarIndex().map(e=>e.l.id)).size")
    print(name, 'index', n_idx, 'patterns from', n_les, 'lessons')
    if n_les < 270: problems.append(f'{name} index covers {n_les} lessons')
    # Unit browse (empty box)
    check('browse'); lv_blocks = pg.locator('#gfres details.gf-lv').count()
    if lv_blocks < 5: problems.append(f'{name} browse has {lv_blocks} level blocks')
    pg.locator('#gfres details.gf-lv summary').nth(1).click(); pg.wait_for_timeout(200)
    units = pg.locator('#gfres details.gf-lv[open] .gf-unit').count()
    if units < 3: problems.append(f'{name} browse N5 opened {units} units')
    check('browse open'); pg.screenshot(path=OUT + f'gfind_browse_{name}.png')
    # kana → pattern
    r = query('ため'); check('ため')
    if not r or not any(x['p'] in ('〜ため', '〜ために') for x in r[:3]): problems.append(f'{name} ため top: {[x["p"] for x in r[:3]]}')
    cnt = pg.locator('#gfcount').inner_text()
    pg.screenshot(path=OUT + f'gfind_results_{name}.png')
    print(name, 'ため:', cnt, [x['p'] for x in r[:4]])
    # kana that matches only by reading (kanji pattern)
    r = query('かんする')
    if not any('関する' in x['p'] for x in r): problems.append(f'{name} かんする did not find 関する: {[x["p"] for x in r[:3]]}')
    print(name, 'かんする:', [x['p'] for x in r[:3]])
    # romaji
    r = query('tame'); check('tame')
    if not r or not any('ため' in x['p'] for x in r[:3]): problems.append(f'{name} romaji tame: {[x["p"] for x in r[:3]]}')
    # English
    r = query('because'); check('because')
    if len(r) < 3: problems.append(f'{name} because: {len(r)} results')
    print(name, 'tame / because:', len(query('tame')), '/', len(r))
    # count and the cap
    r = query('ni'); cnt = pg.locator('#gfcount').inner_text()
    if len(r) > 60 or ('showing 60' not in cnt and len(r) == 60): problems.append(f'{name} cap: {len(r)} shown, "{cnt}"')
    # level chip, remembered
    query('ため'); pg.locator('[data-gflv="N1"]').click(); pg.wait_for_timeout(250)
    r = pg.evaluate(HITS)
    if not r or any(x['lv'] != 'N1' for x in r): problems.append(f'{name} N1 chip: {[x["lv"] for x in r]}')
    go('#/'); go('#/grammar-find')
    if pg.evaluate("App.state.gfindLevel") != 'N1' or pg.locator('[data-gflv="N1"].on').count() != 1: problems.append(f'{name} level chip not remembered')
    pg.locator('[data-gflv="all"]').click(); pg.wait_for_timeout(150)
    # Enter focuses the first result; the link opens the lesson
    pg.fill('#gfq', 'わけ'); pg.press('#gfq', 'Enter'); pg.wait_for_timeout(250)
    foc = pg.evaluate("document.activeElement && document.activeElement.getAttribute('href')")
    if not foc or not foc.startswith('#/lessons/'): problems.append(f'{name} Enter did not focus a result ({foc})')
    pg.keyboard.press('Enter'); pg.wait_for_timeout(450)
    h1 = pg.evaluate("location.hash + ' | ' + ((document.querySelector('#view h1')||{}).textContent||'')")
    if not h1.startswith(foc or '#/lessons/x') or 'not found' in h1.lower(): problems.append(f'{name} result link: {h1}')
    check('lesson'); print(name, 'opened', h1[:70])
    # deep link with a query survives a reload
    go('#/grammar-find?q=because'); n = len(pg.evaluate(HITS))
    if n < 3: problems.append(f'{name} deep link q=because: {n}')
    ctx.close()
    return errs


with sync_playwright() as p:
    b = p.chromium.launch()
    errors = []
    for w, h, name, dark in [(390, 844, 'phone-light', False), (390, 844, 'phone-dark', True), (360, 740, 'small', False), (1280, 800, 'desk', False)]:
        errors += run(b, w, h, name, dark)
    b.close()
print('problems', problems)
print(f'grammar-find: {overflow[0]} overflow, errors {sorted(set(errors)) + ["FAIL " + x for x in problems if "overflow" not in x]}')
