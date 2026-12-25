"""Rewrite the "Repositories & licences" table in README.md from what each public repository says today.

Reads, for every public, non-fork, non-archived repository of the owner (except this profile repository):
GitHub's detected licence, the first lines of LICENSE, and whether COMMERCIAL.md, NOTICE.md, LICENSING.md or a
documents licence exist. Only the text between the two LICENCES markers in README.md is replaced.
"""
import base64
import json
import os
import re
import sys
import urllib.error
import urllib.request

OWNER = os.environ.get("OWNER", "keyur140")
API = "https://api.github.com"
TOKEN = os.environ.get("GH_TOKEN", "")
START, END = "<!-- LICENCES:START -->", "<!-- LICENCES:END -->"
# Used only while a repository has no description on GitHub. The repository's own description wins.
FALLBACK = {
    "MEWS": "Open Migration Early-Warning and Scenario System: forecasts irregular border crossings and migrant "
            "deaths 1 to 24 months ahead from free public data. Monthly totals only, never individuals.",
}

ICON = {"early-act-kp26": "🌾", "ai-to-learner-ecg-age": "🫀", "meaning-translator": "🗣️", "monoculture-alarm": "🌱",
        "keyurtattva-orchestra": "🎻", "logic-x-ai": "🧠", "discovery-horizon": "🔭", "wakeup-engine": "😴",
        "FS-AI-OPEN": "🏎️", "kp26-method": "📐", "MEWS": "🌊",
        "regional-opportunity-finder-kp26": "🧭",
        "Vidya-Open": "📚", "Charter-Eval": "🕉️", "charter-eval": "🕉️",
        "Replication-Oracle": "🔮", "kp26-shrink": "🗜️"}
CC = re.compile(r"CC BY 4\.0|Creative Commons Attribution 4\.0", re.I)
CC_NCND = re.compile(r"CC BY-NC-ND 4\.0|Attribution-NonCommercial-NoDerivatives 4\.0", re.I)
# CC BY-SA counts only when a LICENSE-CONTENT or LICENSE-DOCS file grants it (a passing mention elsewhere does not).
CC_BYSA = re.compile(r"CC BY-SA 4\.0|Attribution-ShareAlike 4\.0", re.I)


def get(path):
    req = urllib.request.Request(API + path, headers={"Accept": "application/vnd.github+json", "User-Agent": "profile-licence-table",
                                                     **({"Authorization": f"Bearer {TOKEN}"} if TOKEN else {})})
    try:
        with urllib.request.urlopen(req, timeout=60) as r:
            return json.load(r)
    except urllib.error.HTTPError as e:
        if e.code == 404:
            return None
        raise


def text(repo, branch, name):
    d = get(f"/repos/{OWNER}/{repo}/contents/{name}?ref={branch}")
    return base64.b64decode(d["content"]).decode("utf-8", "replace") if d and d.get("encoding") == "base64" else ""


def code_licence(spdx, lic_text):
    if spdx and spdx not in ("NOASSERTION", "NONE"):
        return {"AGPL-3.0": "AGPL-3.0-only"}.get(spdx, spdx)
    head = lic_text[:600]
    if "AFFERO GENERAL PUBLIC LICENSE" in head.upper():
        return "AGPL-3.0-only"
    if "MIT License" in head or "MIT LICENSE" in head.upper():
        return "MIT"
    return "see LICENSE" if lic_text else "none"


def row(r):
    name, branch = r["name"], r["default_branch"]
    files = {x["name"] for x in (get(f"/repos/{OWNER}/{name}/contents?ref={branch}") or []) if x["type"] == "file"}
    base = f"https://github.com/{OWNER}/{name}/blob/{branch}/"
    lic_text = text(name, branch, "LICENSE") if "LICENSE" in files else ""
    code = code_licence((r.get("license") or {}).get("spdx_id"), lic_text)
    notice = next((f for f in ("NOTICE.md", "LICENSING.md") if f in files), None)
    if code.startswith("AGPL") and notice and "MIT" in text(name, branch, notice):
        code += f" · earlier MIT releases stay MIT ([{notice[:-3]}]({base}{notice}))"
    docs_src = lic_text + "".join(text(name, branch, f) for f in sorted(files) if f.startswith(("LICENSE-DOCS", "LICENSE-CONTENT")) or f == notice)
    content_src = "".join(text(name, branch, f) for f in sorted(files) if f.startswith(("LICENSE-DOCS", "LICENSE-CONTENT")))
    if not (CC.search(docs_src) or CC_NCND.search(docs_src) or CC_BYSA.search(content_src)) and "README.md" in files:
        docs_src += text(name, branch, "README.md")
    docs = ("CC BY-NC-ND 4.0" if CC_NCND.search(docs_src) else "CC BY 4.0" if CC.search(docs_src)
            else "CC BY-SA 4.0" if CC_BYSA.search(content_src) else "")
    com = f"✅ [COMMERCIAL.md]({base}COMMERCIAL.md)" if "COMMERCIAL.md" in files else ""
    what = (r.get("description") or FALLBACK.get(name, "")).replace("|", "/").strip()
    return f"| {ICON.get(name, '📦')} [{name}]({r['html_url']}) | {what} | {code} | {docs} | {com} |"


def main(readme):
    repos = [r for r in get(f"/users/{OWNER}/repos?type=owner&per_page=100&sort=full_name")
             if not r["private"] and not r["fork"] and not r["archived"] and r["name"].lower() != OWNER.lower()]
    lines = ["| Repository | What it is | Code licence | Documents & data | Commercial option |", "|:---|:---|:---|:---|:---|"]
    agpl = [row(r) for r in repos]
    lines += sorted(agpl, key=lambda l: (0 if "AGPL" in l.split("|")[3] else 1, l.lower()))
    block = "\n".join([START, *lines, END])
    s = open(readme, encoding="utf-8").read()
    if s.count(START) != 1 or s.count(END) != 1:
        sys.exit("markers missing in README.md")
    new = re.sub(re.escape(START) + r".*?" + re.escape(END), lambda m: block, s, flags=re.S)
    if not new.strip():
        sys.exit("refusing to write an empty README")
    if new != s:
        open(readme, "w", encoding="utf-8").write(new)
    print(f"{len(repos)} public repositories listed; README {'changed' if new != s else 'unchanged'}")


if __name__ == "__main__":
    main(sys.argv[1] if len(sys.argv) > 1 else "README.md")
