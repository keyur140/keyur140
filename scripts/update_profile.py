# KP26 profile auto-update: public GitHub repos (profile excluded) + ORCID works.
# OSF registrations and papers in review are manual/KP26-cron reconciled, not auto-fetched.
import json, re, urllib.request, html, datetime, pathlib
ROOT = pathlib.Path(__file__).resolve().parent.parent
USER = 'keyur140'
ORCID = '0009-0008-5261-043X'
def get(url):
    req = urllib.request.Request(url, headers={'Accept': 'application/json', 'User-Agent': 'kp26-profile-auto'})
    with urllib.request.urlopen(req, timeout=30) as r:
        return json.load(r)
def repos():
    out, page = [], 1
    while True:
        data = get(f'https://api.github.com/users/{USER}/repos?per_page=100&type=owner&page={page}')
        if not data:
            break
        out += [r for r in data if not r.get('private') and r['name'].lower() != USER]
        page += 1
    return sorted(out, key=lambda r: r.get('pushed_at', ''), reverse=True)
def orcid_works():
    try:
        return len(get(f'https://pub.orcid.org/v3.0/{ORCID}/works').get('group', [])) or None
    except Exception:
        return None
def main():
    rs = repos(); n = len(rs); works = orcid_works(); today = datetime.date.today().isoformat()
    lines = ['<!-- KP26-AUTO:START -->', '', '## Auto-updated public projects', '', f'_Auto-fetched {today} from the public GitHub API (profile repo excluded). OSF registrations and papers in review are reconciled manually by KP26, not auto-fetched._', '', f'**{n} public projects**' + (f' · **{works} ORCID works**' if works else ''), '']
    for r in rs:
        desc = (r.get('description') or '').strip()
        lines.append(f"- [{r['name']}]({r['html_url']})" + (f' — {desc}' if desc else ''))
    lines += ['', '<!-- KP26-AUTO:END -->', '']
    section = '\n'.join(lines)
    readme = ROOT / 'README.md'; t = readme.read_text()
    t = re.sub(r'(public(?:_|%20)projects)-\d+', rf'\g<1>-{n}', t)
    t = re.sub(r'\b\d+ public projects\b', f'{n} public projects', t)
    t = re.sub(r'\b\d+ projects\b', f'{n} projects', t)
    if works:
        t = re.sub(r'ORCID(?:(?:_|%20)public)?(?:_|%20)works-\d+', lambda m: m.group(0).rsplit('-', 1)[0] + f'-{works}', t)
        t = re.sub(r'\b\d+ ORCID (public )?works\b', lambda m: f"{works} ORCID {m.group(1) or ''}works", t)
        t = re.sub(r'ORCID — \d+ public works', f'ORCID — {works} public works', t)
    if '<!-- KP26-AUTO:START -->' in t:
        t = re.sub(r'<!-- KP26-AUTO:START -->.*?<!-- KP26-AUTO:END -->\n?', section, t, flags=re.S)
    else:
        t = t.rstrip() + '\n\n' + section
    readme.write_text(t)
    docs = ROOT / 'docs' / 'index.html'
    if docs.exists():
        d = docs.read_text()
        d = re.sub(r'(data-n=")\d+(">0</b><span>public projects)', rf'\g<1>{n}\g<2>', d)
        if works:
            d = re.sub(r'(data-n=")\d+(">0</b><span>ORCID public works)', rf'\g<1>{works}\g<2>', d)
            d = re.sub(r'ORCID — \d+ public works', f'ORCID — {works} public works', d)
        items = ''.join(f'<li><a href="{r["html_url"]}">{html.escape(r["name"])}</a></li>' for r in rs)
        auto = f'<!-- KP26-AUTO:START --><section><h2>Auto-updated public projects</h2><p>{n} public projects' + (f' · {works} ORCID works' if works else '') + f' (auto-fetched {today}; OSF/papers reconciled manually by KP26).</p><ul>{items}</ul></section><!-- KP26-AUTO:END -->'
        if '<!-- KP26-AUTO:START -->' in d:
            d = re.sub(r'<!-- KP26-AUTO:START -->.*?<!-- KP26-AUTO:END -->', auto, d, flags=re.S)
        elif '</body>' in d:
            d = d.replace('</body>', auto + '</body>', 1)
        docs.write_text(d)
    hero = ROOT / 'assets' / 'kp26-hero.svg'
    if hero.exists():
        hero.write_text(re.sub(r'\b\d+ projects\b', f'{n} projects', hero.read_text()))
    print(f'public_projects={n} orcid_works={works}')
if __name__ == '__main__':
    main()
