"""Rewrite <site>/offline-files.json (the list js/offline.js uses for the Offline copy panel).

Usage: python3 offline-files.py <site dir> [out file]
  out file defaults to <site dir>/offline-files.json (give a path in /tmp to compare without writing).

Same rules as the shared isaymotion-app-design make_offline_list.py, which wrote the 1.4.0/1.5.0 lists, so the
output is byte-identical to theirs:
  - "prefix", "cache" (= sw.js PREFIX + VERSION) and "keep" come from sw.js; "audioSeparate" is true when KEEP is set;
  - "files" = './' (size of index.html), then every site file walking the folder in sorted order (skipping .git,
    .github, tools, audio when KEEP is set, *.md / *.py, dot files, offline-files.json), then ['./offline-files.json', 0];
  - "bytes" = sum of sizes. Sizes are real byte sizes read from disk.
Then it cross-checks against sw.js FILES: every FILES entry must be in the list and exist on disk (exit 1 if not),
and it lists site files the service worker does not precache (informational: those are cached on first use).
Run it AFTER the version bump in sw.js (check_sw.py fails if the cache name and sw.js disagree)."""
import json, os, re, sys

SKIP_DIRS = {'.git', '.github', 'tools', 'scripts', 'build', 'src', 'qa', '_qa', 'node_modules', '__pycache__', 'test', 'tests'}
SKIP_EXT = {'.md', '.py', '.sh', '.zip', '.epub', '.psd', '.ai', '.sketch', '.fig', '.map', '.log', '.bak', '.orig'}
SKIP_FILES = {'.nojekyll', '.gitignore', '.gitattributes', '.DS_Store', 'CNAME', 'LICENSE', 'offline-files.json', 'package.json', 'package-lock.json'}
MAX_FILE = 30 * 1024 * 1024


def read_sw(site):
    s = open(os.path.join(site, 'sw.js'), encoding='utf-8').read()
    p = re.search(r'''const PREFIX\s*=\s*["']([^"']+)["']''', s)
    v = re.search(r'''const VERSION\s*=\s*PREFIX\s*\+\s*["']([^"']+)["']''', s)
    if not (p and v):
        raise SystemExit('sw.js: no PREFIX / VERSION = PREFIX + \'x.y.z\'')
    k = re.search(r"const KEEP\s*=\s*\[([^\]]*)\]", s)
    keep = re.findall(r'''["']([^"']+)["']''', k.group(1)) if k else []
    f = re.search(r"const FILES\s*=\s*\[(.*?)\];", s, re.S)
    files = re.findall(r'''["']([^"']+)["']''', f.group(1)) if f else []
    return p.group(1), p.group(1) + v.group(1), keep, files


def norm(path):
    path = path.strip()
    if path in ('./', '.', ''): return './'
    return './' + path[2:] if path.startswith('./') else './' + path


def main(site, out):
    prefix, cache, keep, sw_files = read_sw(site)
    skip_dirs = SKIP_DIRS | ({'audio'} if keep else set())
    files = [['./', os.path.getsize(os.path.join(site, 'index.html'))]]
    for root, dirs, names in os.walk(site):
        dirs[:] = sorted(d for d in dirs if d not in skip_dirs and not d.startswith('.'))
        for n in sorted(names):
            if n in SKIP_FILES or os.path.splitext(n)[1].lower() in SKIP_EXT or n.startswith('.'):
                continue
            full = os.path.join(root, n); size = os.path.getsize(full)
            if size > MAX_FILE:
                print('  skipped (over 30 MB):', os.path.relpath(full, site)); continue
            files.append(['./' + os.path.relpath(full, site).replace(os.sep, '/'), size])
    files.append(['./offline-files.json', 0])
    data = {'prefix': prefix, 'cache': cache, 'keep': keep, 'audioSeparate': bool(keep),
            'bytes': sum(f[1] for f in files), 'files': files}
    listed = {f[0] for f in files}
    bad = []
    for f in sw_files:
        n = norm(f)
        if n not in listed or (n != './' and not os.path.isfile(os.path.join(site, n[2:]))):
            bad.append(f)
    extra = sorted(listed - {norm(f) for f in sw_files} - {'./sw.js'})
    with open(out, 'w', encoding='utf-8') as fh:
        json.dump(data, fh, separators=(',', ':'))
    print('%s: %d files, %.1f MB, cache %s -> %s' % (os.path.basename(os.path.abspath(site)), len(files), data['bytes'] / 1048576, cache, out))
    if extra:
        print('  not precached by sw.js (fetched on first use; listed here so Download saves them):', ', '.join(extra))
    if bad:
        print('  ERROR: sw.js FILES entries missing from the site:', ', '.join(bad))
        sys.exit(1)


if __name__ == '__main__':
    if len(sys.argv) < 2:
        raise SystemExit(__doc__)
    site = sys.argv[1]
    main(site, sys.argv[2] if len(sys.argv) > 2 else os.path.join(site, 'offline-files.json'))
