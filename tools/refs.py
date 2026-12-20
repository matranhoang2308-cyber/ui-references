#!/usr/bin/env python3
"""One entry point for every research step on references/ (see references/README.md, "Quy trình research").
Source of truth: the `ui-references-setup` skill (scripts/refs.py). Projects hold a synced copy in tools/refs.py.

Usage (always from the project root):
  python3 <skill>/scripts/refs.py sync                        # set up / update references/ + tools/ from the skill, data untouched
  python3 tools/refs.py find chip [--all]                     # which component.gallery page holds it (name, alias, example names)
  python3 tools/refs.py crawl button tabs [--force]           # component.gallery -> components/<slug>/ (pages cached 30 days)
  python3 tools/refs.py crawl chip --from badge               # merged page: only the examples named chip
  python3 tools/refs.py add patterns/onboarding items.json    # items from any source (Mobbin…) -> <kind>/<slug>/
  python3 tools/refs.py report components/text-input r.json  # set/replace a topic's report (items untouched)
  python3 tools/refs.py check [--offline]                     # validate every topic + source links (200 only), rebuild manifest
  python3 <skill>/scripts/refs.py index                       # refresh the NN/g + Laws of UX list (monthly), then sync
  python3 tools/refs.py find-source skeleton screens          # look up a real NN/g / Laws of UX url offline
  python3 tools/refs.py self-test

Every write goes through save_topic(): validate -> merge by url (never drops) -> write data.js -> rebuild manifest.
component.gallery: robots.txt respected, 1 request / DELAY s, metadata only, images hotlinked (ai-train=no).
Mobbin: image links expire after 30 days, so `add` downloads them into <kind>/<slug>/img/.
"""
import datetime, glob, hashlib, http.client, json, os, re, sys, time, urllib.error, urllib.parse, urllib.request, urllib.robotparser
from html.parser import HTMLParser

BASE = "https://component.gallery"
UA = "ui-references-research/1.0 (personal UX research)"
DELAY = 3  # seconds between requests
ROOT = os.getcwd()  # always run from the project root
REF = os.path.join(ROOT, "references")
SKILL = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))  # skill folder when run from the skill
SYNCED = [("assets/conventions.js", "references/conventions.js"),
          ("assets/index.html", "references/index.html"), ("assets/README.md", "references/README.md"),
          ("scripts/refs.py", "tools/refs.py")]  # skill file -> project file; data is never synced
VOID = {"img", "br", "hr", "meta", "link", "input", "source", "wbr"}

# Shared schema: single source of truth for consistency. Change here + README together.


def conventions():
    """All rules live in references/conventions.js (shared with index.html). No rule is hard-coded here."""
    src = open(os.path.join(REF, "conventions.js"), encoding="utf-8").read()
    return json.loads(src[src.index("{"): src.rindex("}") + 1])


def get(url, tries=3, raw=False):
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    for i in range(tries):
        try:
            with urllib.request.urlopen(req, timeout=30) as r:
                body = r.read()
                return (body, r.headers.get_content_type()) if raw else body.decode("utf-8", "replace")
        except http.client.IncompleteRead:  # some proxies cut chunked responses; retry
            if i == tries - 1:
                raise
            time.sleep(DELAY)


def clean(s):
    return re.sub(r"\s+", " ", s).strip()


# --- validation ---------------------------------------------------------------------------------

def validate(kind, slug, items):
    """Raise ValueError listing every problem, so bad data never reaches data.js."""
    c = conventions()
    errs = []
    if kind not in c["kinds"]:
        errs.append(f"kind '{kind}' not in {sorted(c['kinds'])}")
    if not re.match(c["slug_pattern"], slug):
        errs.append(f"slug '{slug}' must be lowercase-with-dashes")
    for n, i in enumerate(items):
        where = f"item {n} ({i.get('owner', '?')} / {i.get('name', '?')})"
        missing = [f for f in c["fields"] if f not in i]
        extra = [f for f in i if f not in c["fields"] + c.get("optional_fields", [])]
        if missing or extra:
            errs.append(f"{where}: missing {missing} extra {extra}")
            continue
        if i["type"] not in c["types"]:
            errs.append(f"{where}: type '{i['type']}' not in {c['types']}")
        if i["platform"] not in c["platforms"]:
            errs.append(f"{where}: platform '{i['platform']}' not in {c['platforms']}")
        if not str(i["url"]).startswith("http"):
            errs.append(f"{where}: url must be http(s)")
        if not (i["owner"] and i["name"]):
            errs.append(f"{where}: owner and name must not be empty")
        if not re.match(r"^\d{4}-\d{2}-\d{2}$", str(i["fetched"])):
            errs.append(f"{where}: fetched must be YYYY-MM-DD")
        if not (isinstance(i["images"], list) and isinstance(i["tags"], list)):
            errs.append(f"{where}: images and tags must be lists")
        # alts: one description per image, written from the real screen; required for images we keep (download_sources)
        alts = i.get("alts")
        if alts is None and i["source"] in c["download_sources"] and i["images"]:
            errs.append(f"{where}: needs alts, one per image, describing what that screen shows")
        elif alts is not None and not (isinstance(alts, list) and len(alts) == len(i["images"])
                                       and all(isinstance(a, str) and a.strip() for a in alts)):
            errs.append(f"{where}: alts must be {len(i['images'])} non-empty texts, one per image")
        elif alts and any(re.fullmatch(r"(.*[—-]\s*)?(bước|step|màn|screen)\s*\d+", a.strip(), re.I) for a in alts):
            errs.append(f"{where}: alts must describe the screen, not just number it (\"bước 1\")")
    if errs:
        raise ValueError(f"{kind}/{slug}: " + "; ".join(errs))


def validate_report(where, r, kind, items):
    """Report = the parts conventions' reports[kind] lists + sources + written (+ tldr if the kind has one).
    Every entry has a name (short heading) and text. Every claim has evidence: refs (numbers into sources)
    and/or shots ("item:screen" into this topic's images); tone "gap" (not in the data) needs none.
    Every source is cited at least once."""
    c = conventions()
    if kind not in c["reports"]:
        raise ValueError(f"{where}: no report format for kind '{kind}'")
    parts = c["reports"][kind]["parts"]
    errs = []
    keys = list(parts) + ["sources", "written"] + (["tldr"] if "tldr" in c["reports"][kind] else [])
    if not isinstance(r, dict) or sorted(r) != sorted(keys):
        raise ValueError(f"{where}: report keys must be exactly {keys}")
    src = r["sources"]
    if not (isinstance(src, list) and all(isinstance(s, dict) and {"title", "url"} <= set(s) <= {"title", "url", "note"}
            and s["title"] and str(s["url"]).startswith("http") and isinstance(s.get("note", ""), str) for s in src)):
        errs.append("sources must be a list of {title, url(http), note?}")
        src = []
    if "tldr" in keys and not (isinstance(r["tldr"], str) and r["tldr"].strip()):
        errs.append("tldr must be a non-empty string")
    cited = set()

    def shot_ok(s):
        m = re.match(r"^(\d+):(\d+)$", str(s))
        return m and int(m[1]) < len(items) and 1 <= int(m[2]) <= len(items[int(m[1])]["images"])

    def entry(at, e):
        if not (isinstance(e, dict) and e.get("text") and set(e) <= {"name", "text", "refs", "shots", "tone"}):
            return errs.append(f"{at}: needs text, only name/text/refs/shots/tone allowed")
        if "tone" in e and e["tone"] not in c["report_tones"]:
            errs.append(f"{at}: tone must be one of {list(c['report_tones'])}")
        if not e.get("name"):
            errs.append(f"{at}: needs a name (short heading)")
        refs, shots = e.get("refs", []), e.get("shots", [])
        if isinstance(refs, list):
            cited.update(refs)
        if not (refs or shots or e.get("tone") == "gap"):
            errs.append(f"{at}: needs evidence: refs and/or shots")
        if not (isinstance(refs, list) and all(isinstance(x, int) and 1 <= x <= len(src) for x in refs)):
            errs.append(f"{at}: refs must cite sources by number 1..{len(src)}")
        if not (isinstance(shots, list) and all(shot_ok(s) for s in shots)):
            errs.append(f"{at}: shots must be \"item:screen\" of this topic (item 0..{len(items) - 1}, screen from 1)")

    for p, part in parts.items():
        if not (isinstance(r[p], list) and r[p]):
            errs.append(f"{p}: must be a non-empty list")
            continue
        if part["layout"] == "journey" and len(r[p]) < 2:
            errs.append(f"{p}: journey is the goal then at least one stage")
        if part["layout"] == "groups":  # every item (app) in exactly one group
            got = sorted(i for g in r[p] if isinstance(g, dict) for i in g.get("items") or [])
            if got != list(range(len(items))):
                errs.append(f"{p}: every item 0..{len(items) - 1} must be in exactly one group, got {got}")
        for n, e in enumerate(r[p]):
            if part["layout"] == "groups":
                if not (isinstance(e, dict) and set(e) == {"name", "items", "cells"} and e["name"]
                        and isinstance(e["items"], list) and e["items"] and all(isinstance(i, int) for i in e["items"])
                        and isinstance(e["cells"], dict) and e["cells"]):
                    errs.append(f"{p}[{n}]: groups rows are {{name, items: [item index], cells: {{aspect: entry}}}}")
                else:
                    for k, cell in e["cells"].items():
                        entry(f"{p}[{n}].cells[{k}]", cell)
            elif part["layout"] != "matrix":
                entry(f"{p}[{n}]", e)
            elif not (isinstance(e, dict) and set(e) == {"name", "cells"} and e["name"]
                      and isinstance(e["cells"], dict) and e["cells"]):
                errs.append(f"{p}[{n}]: matrix rows are {{name, cells: {{item index: entry}}}}")
            else:
                for i, cell in e["cells"].items():
                    if not (i.isdigit() and int(i) < len(items)):
                        errs.append(f"{p}[{n}]: cell key '{i}' is not an item index 0..{len(items) - 1}")
                    else:
                        entry(f"{p}[{n}].cells[{i}]", cell)
    if not re.match(r"^\d{4}-\d{2}-\d{2}$", str(r["written"])):
        errs.append("written must be YYYY-MM-DD")
    unused = [n for n in range(1, len(src) + 1) if n not in cited]
    if unused:
        errs.append(f"sources {unused} are cited by no entry: cite or remove them")
    if errs:
        raise ValueError(f"{where} report: " + "; ".join(errs))

# --- storage: references/<kind>/<slug>/data.js = REF_LOAD({...}); (loadable from file://) ---------

def topic_file(kind, slug):
    return os.path.join(REF, kind, slug, "data.js")


def read_topic(path):
    src = open(path, encoding="utf-8").read()
    return json.loads(src[src.index("(") + 1: src.rindex(")")])


def save_topic(kind, slug, title, items):
    """Validate, then merge by url: same url -> updated, new url -> appended, nothing is ever dropped."""
    validate(kind, slug, items)
    path = topic_file(kind, slug)
    topic = read_topic(path) if os.path.exists(path) else {"kind": kind, "slug": slug, "title": title, "items": []}
    by_url = {i["url"]: i for i in topic["items"]}
    for i in items:
        by_url[i["url"]] = i
    topic.update(title=title, items=list(by_url.values()))  # other keys (report) are kept
    return write_topic(path, topic)

def write_topic(path, topic):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, "w", encoding="utf-8") as f:
        f.write("REF_LOAD(" + json.dumps(topic, ensure_ascii=False, indent=1).replace("</", "<\\/") + ");\n")
    return path

def save_report(target, report_file, net=True):
    """Set or replace the report of an existing topic. Items are never touched. Source links are checked first."""
    kind, slug = target.strip("/").split("/")
    path = topic_file(kind, slug)
    if not os.path.exists(path):
        raise SystemExit(f"{kind}/{slug} does not exist yet: crawl or add items first")
    report = json.load(open(report_file, encoding="utf-8"))
    topic = read_topic(path)
    validate_report(f"{kind}/{slug}", report, kind, topic["items"])
    if net:
        report_links(f"{kind}/{slug}", report)
    topic["report"] = report
    write_topic(path, topic)
    print(f"{kind}/{slug}: report saved -> {os.path.relpath(path, ROOT)}")


def build_manifest():
    topics = [read_topic(p) for p in sorted(glob.glob(os.path.join(REF, "*", "*", "data.js")))]
    rows = [{"kind": t["kind"], "slug": t["slug"], "title": t["title"], "count": len(t["items"])} for t in topics]
    with open(os.path.join(REF, "manifest.js"), "w", encoding="utf-8") as f:
        f.write("MANIFEST = " + json.dumps(rows, ensure_ascii=False, indent=1) + ";\n")
    print(f"manifest: {len(rows)} topics, {sum(r['count'] for r in rows)} items")


def check(net=False):
    """Re-validate every topic on disk; local images must exist; with net, report source links must answer 200."""
    bad = 0
    for path in sorted(glob.glob(os.path.join(REF, "*", "*", "data.js"))):
        t = read_topic(path)
        try:
            validate(t["kind"], t["slug"], t["items"])
            if "report" in t:
                validate_report(f"{t['kind']}/{t['slug']}", t["report"], t["kind"], t["items"])
            elif t["kind"] in conventions()["reports"]:
                raise ValueError(f"{t['kind']}/{t['slug']}: missing report (write it, then refs.py report {t['kind']}/{t['slug']} <file.json>)")
            folder = os.path.dirname(path)
            lost = [p for i in t["items"] for p in i["images"]
                    if not p.startswith("http") and not os.path.exists(os.path.join(folder, p))]
            if lost:
                raise ValueError(f"{t['kind']}/{t['slug']}: missing local images {lost}")
            if net and "report" in t:
                report_links(f"{t['kind']}/{t['slug']}", t["report"])
            print(f"ok   {t['kind']}/{t['slug']}: {len(t['items'])} items{' + report' if 'report' in t else ''}")
        except ValueError as e:
            bad += 1
            print("FAIL", e)
    build_manifest()
    note = index_age_note()
    if note:
        print(note)
    return bad


# --- source: any (Mobbin via MCP, manual…) ------------------------------------------------------

def add(target, items_file, title=None):
    """Add items (shared schema, images as URLs) to <kind>/<slug>; download images of conventions' download_sources."""
    kind, slug = target.strip("/").split("/")
    items = json.load(open(items_file, encoding="utf-8"))
    validate(kind, slug, items)  # fail before downloading anything
    folder = os.path.dirname(topic_file(kind, slug))
    for i in items:
        if i["source"] not in conventions()["download_sources"]:
            continue
        tag = hashlib.sha1(i["url"].encode()).hexdigest()[:6]
        stem = re.sub(r"[^a-z0-9]+", "-", i["owner"].lower()).strip("-") + "-" + tag
        local = []
        for n, src in enumerate(i["images"], 1):
            if not src.startswith("http"):
                local.append(src)
                continue
            body, ctype = get(src, raw=True)
            name = f"img/{stem}-{n}.{ {'image/png': 'png', 'image/webp': 'webp'}.get(ctype, 'jpg') }"
            os.makedirs(os.path.join(folder, "img"), exist_ok=True)
            open(os.path.join(folder, name), "wb").write(body)
            local.append(name)
            time.sleep(1)
        i["images"] = local
    title = title or slug.replace("-", " ").capitalize()
    path = save_topic(kind, slug, title, items)
    print(f"{kind}/{slug}: +{len(items)} items -> {os.path.relpath(path, ROOT)}")
    build_manifest()


# --- source: component.gallery ------------------------------------------------------------------

class Page(HTMLParser):
    """Reads the page in order: h1 = component; after 'N Examples', each h2 > a[external] opens a card,
    the img just before it is the screenshot, next plain text = design system, h3 Tech/Features + leaf <li> = facets."""

    def __init__(self):
        super().__init__()
        self.name, self.examples = None, []
        self.stack, self.lis, self.buf = [], [], ""  # lis: open <li> as [text, wraps_heading]
        self.card, self.section = None, None
        self.in_examples = self.done = self.await_system = False
        self.last_img = ""

    def handle_starttag(self, tag, attrs):
        if tag == "img" and self.in_examples:
            self.last_img = dict(attrs).get("src") or ""
        if tag in VOID:
            return
        self.stack.append(tag)
        if tag in ("h1", "h2", "h3"):
            self.buf = ""
            for li in self.lis:
                li[1] = True
        elif tag == "li":
            self.lis.append(["", False])
        href = dict(attrs).get("href") or ""
        if tag == "a" and "h2" in self.stack and self.in_examples and not self.done \
                and href.startswith("http") and "component.gallery" not in href:
            img = self.last_img
            self.card = {"name": "", "url": href, "design_system": "", "tech": [], "features": [],
                         "image": BASE + img if img.startswith("/") else img}
            self.last_img = ""
            self.examples.append(self.card)
            self.section, self.await_system = None, False

    def handle_endtag(self, tag):
        if tag in VOID:
            return
        text = clean(self.buf)
        if tag == "h1" and not self.name:
            self.name = text
        elif tag == "h2" and self.card is not None and not self.card["name"]:
            self.card["name"], self.await_system = text, True
        elif tag == "h3" and self.card is not None:
            self.section = {"Tech": "tech", "Features": "features"}.get(text)
        elif tag == "li" and self.lis:
            li_text, wraps_heading = self.lis.pop()
            if self.card is not None and self.section and not wraps_heading and clean(li_text):
                self.card[self.section].append(clean(li_text))
        if tag in self.stack:
            while self.stack.pop() != tag:
                pass

    def handle_data(self, data):
        self.buf += data
        for li in self.lis:
            li[0] += data
        t = data.strip()
        if not t:
            return
        if re.match(r"^\d+ Examples", t):
            self.in_examples = True
        elif t.startswith("No examples found"):
            self.done, self.card = True, None
        elif self.await_system and self.stack and self.stack[-1] not in ("h1", "h2", "h3", "li", "a"):
            self.card["design_system"], self.await_system = t, False


def parse(html):
    p = Page()
    p.feed(html)
    return {"component": p.name, "examples": [e for e in p.examples if e["design_system"]]}


def to_items(examples, fetched):
    """component.gallery card -> shared schema."""
    return [{"source": "component.gallery", "type": "component", "platform": "web",
             "owner": e["design_system"], "name": e["name"], "url": e["url"],
             "images": [e["image"]] if e["image"] else [], "tags": e["tech"] + e["features"],
             "fetched": fetched} for e in examples]


def component_urls():
    xml = get(BASE + "/sitemap-0.xml")
    return sorted(set(re.findall(r"<loc>(https://component\.gallery/components/[^/<]+/)</loc>", xml)))

# Cache: parsed pages in tools/cache/ (git-ignored), reused for CACHE_DAYS so nothing is fetched twice.
CACHE = os.path.join(ROOT, "tools", "cache")
CACHE_DAYS = 30
_robots = None

def polite_get(url):
    """component.gallery fetch: robots.txt respected, DELAY after every request."""
    global _robots
    if _robots is None:
        _robots = urllib.robotparser.RobotFileParser()
        _robots.parse(get(BASE + "/robots.txt").splitlines())
    if not _robots.can_fetch(UA, url):
        raise ValueError(f"robots.txt disallows {url}")
    body = get(url)
    time.sleep(DELAY)
    return body

def cached(name, fetch, force=False):
    """Read tools/cache/<name>.json if younger than CACHE_DAYS, else run fetch() and store it."""
    path = os.path.join(CACHE, name + ".json")
    if not force and os.path.exists(path):
        data = json.load(open(path, encoding="utf-8"))
        if (datetime.date.today() - datetime.date.fromisoformat(data["fetched"])).days <= CACHE_DAYS:
            return data
    data = dict(fetch(), fetched=datetime.date.today().isoformat())
    os.makedirs(CACHE, exist_ok=True)
    json.dump(data, open(path, "w", encoding="utf-8"), ensure_ascii=False)
    return data

def page(slug, force=False):
    return cached(slug, lambda: parse(polite_get(f"{BASE}/components/{slug}/")), force)

def parse_list(html):
    """component.gallery/components/: every card = slug, name, example count, aliases (the italic line)."""
    out = []
    for chunk in html.split("<h2")[1:]:
        m = re.search(r'<a href="/components/([a-z0-9-]+)/?"[^>]*>([^<]+)</a>', chunk[:600])
        if not m:
            continue
        alias = re.search(r"<p[^>]*\bitalic\b[^>]*>([^<]*)</p>", chunk)
        out.append({"slug": m[1], "name": clean(m[2]),
                    "aliases": [clean(a) for a in alias[1].split(",") if clean(a)] if alias else []})
    return out

def name_hit(term, name):
    """Does an example/page name mean <term>? One word: a whole word of the name (plural ok), so "tab"
    is not "Table". Several words: the merged key contains it ("text field" ~ "TextField")."""
    ign = conventions()["name_merge_ignore"]
    key = lambda t: "".join(ch for ch in t.lower() if ch not in ign)
    t = key(term)
    if len(term.split()) > 1:
        return t in key(name)
    words = re.findall(r"[a-z0-9]+", re.sub(r"([a-z])([A-Z])", r"\1 \2", name).lower())
    return any(w in (t, t + "s", t + "es") for w in words)

def find(term, scan_all=False, force=False):
    """Which component.gallery pages hold <term>: by main name, by alias (merged page), by example names."""
    pages = cached("_list", lambda: {"pages": parse_list(polite_get(BASE + "/components/"))}, force)["pages"]
    if scan_all:
        for n, p in enumerate(pages, 1):
            print(f"\r[{n}/{len(pages)}] {p['slug']:30}", end="", flush=True)
            page(p["slug"], force)
        print()
    hits = []
    for p in pages:
        how = ("tên chính" if name_hit(term, p["name"]) else
               "tên gọi khác" if any(name_hit(term, a) for a in p["aliases"]) else None)
        if how is None and not os.path.exists(os.path.join(CACHE, p["slug"] + ".json")):
            continue
        ex = page(p["slug"])["examples"]
        matched = [e for e in ex if name_hit(term, e["name"])]
        if how is None and matched:
            how = "tên trong ví dụ"
        if how:
            hits.append((p, how, len(matched), len(ex)))
    for p, how, m, n in hits:
        cmd = f"crawl {p['slug']}" if how == "tên chính" else f"crawl {re.sub(r'[^a-z0-9]+', '-', term.lower()).strip('-')} --from {p['slug']}  (trang gộp)"
        print(f"{p['slug']:24} {p['name']:24} khớp theo {how:16} {m}/{n} ví dụ tên \"{term}\"  -> {cmd}")
    if not hits:
        print(f"không thấy \"{term}\"" + ("" if scan_all else ": thử lại với --all để dò tên trong ví dụ của mọi trang"))
    return hits

def crawl(slugs, source=None, force=False):
    """Whole pages; with source: only the examples of that (merged) page whose name means the slug."""
    urls = [f"{BASE}/components/{s}/" for s in slugs] or component_urls()
    today = datetime.date.today().isoformat()
    for n, url in enumerate(urls, 1):
        slug = url.rstrip("/").rsplit("/", 1)[-1]
        try:
            pg = page(source or slug, force)
            examples, title = pg["examples"], pg["component"]
            if source:
                term = slug.replace("-", " ")
                examples, title = [e for e in examples if name_hit(term, e["name"])], term.capitalize()
            if not examples:  # never touch good data with an empty result
                print(f"[{n}/{len(urls)}] {slug}: 0 examples, skipped" + ("" if source else " (page markup may have changed)"))
                continue
            path = save_topic("components", slug, title, to_items(examples, today))
            todo = "" if "report" in read_topic(path) else " (needs report)"
            frm = (f" from merged page {source} ({len(examples)}/{len(pg['examples'])}): cite "
                   f"{BASE}/components/{source}/ in the report, not its guidelines") if source else ""
            print(f"[{n}/{len(urls)}] {slug}: {len(examples)} examples -> {os.path.relpath(path, ROOT)}{todo}{frm}")
        except Exception as e:
            print(f"[{n}/{len(urls)}] FAIL {url}: {e}")
    build_manifest()

# --- source index (NN/g, Laws of UX) and link check -----------------------------------------------
# A local list of article/law names + urls (no content), so reports cite real pages instead of guessed urls.
# Lives in the skill (assets/source-index.json), synced to references/. Refresh about once a month.

INDEX_MAX_AGE = 30  # days

class Links(HTMLParser):
    """Every <a href> with its text."""
    def __init__(self):
        super().__init__()
        self.links, self.cur = [], None

    def handle_starttag(self, tag, attrs):
        if tag == "a":
            self.cur = [dict(attrs), ""]

    def handle_data(self, data):
        if self.cur:
            self.cur[1] += data

    def handle_endtag(self, tag):
        if tag == "a" and self.cur:
            self.links.append((self.cur[0], clean(self.cur[1])))
            self.cur = None

def parse_nngroup(xml):
    urls = re.findall(r"<loc>\s*(https://www\.nngroup\.com/articles/([a-z0-9-]+)/?)\s*</loc>", xml)
    seen = {}
    for url, slug in urls:
        seen.setdefault(slug, url if url.endswith("/") else url + "/")
    return [{"slug": k, "url": v} for k, v in seen.items()]

LAWS_NAV = {"about", "articles", "book", "cards", "info"}  # site menu links on lawsofux.com, not laws

def parse_lawsofux(html):
    p = Links()
    p.feed(html)
    links = [(a, t) for a, t in p.links if t and re.fullmatch(r"(https://lawsofux\.com)?/[a-z0-9-]+/", a.get("href") or "")]
    if any("data-page-link" in a for a, _ in links):  # the site marks law cards; use only those when present
        links = [(a, t) for a, t in links if "data-page-link" in a]
    laws = {}
    for a, t in links:
        slug = a["href"].rstrip("/").rsplit("/", 1)[-1]
        if slug not in LAWS_NAV:
            laws.setdefault(slug, {"name": t, "url": f"https://lawsofux.com/{slug}/"})
    return list(laws.values())

def index():
    """Refresh assets/source-index.json from nngroup.com/sitemap.xml and lawsofux.com (names + urls only)."""
    out = os.path.join(SKILL, "assets", "source-index.json")
    if not os.path.isdir(os.path.dirname(out)) or not os.path.exists(os.path.join(SKILL, "assets", "index.html")):
        raise SystemExit("index must run from the skill: python3 <skill>/scripts/refs.py index, then sync")
    try:
        nng = parse_nngroup(get("https://www.nngroup.com/sitemap.xml"))
        time.sleep(DELAY)
        laws = parse_lawsofux(get("https://lawsofux.com/"))
    except OSError as e:  # URLError included
        raise SystemExit(f"index: không tải được ({getattr(e, 'reason', e)}). Cần mạng tới www.nngroup.com và "
                         "lawsofux.com: chạy trong Terminal của bạn, hoặc thêm 2 host vào danh sách cho phép.")
    if len(nng) < 500 or len(laws) < 10:  # page changed or blocked: keep the old file
        raise SystemExit(f"index looks wrong ({len(nng)} NN/g articles, {len(laws)} laws): old file kept")
    data = {"fetched": datetime.date.today().isoformat(), "nngroup": nng, "lawsofux": laws}
    json.dump(data, open(out, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    print(f"source-index.json: {len(nng)} NN/g articles, {len(laws)} Laws of UX. Now run sync.")

def read_index():
    path = os.path.join(REF, "source-index.json")
    return json.load(open(path, encoding="utf-8")) if os.path.exists(path) else None

def index_age_note():
    idx = read_index()
    if not idx:
        return "source-index: chưa có. Chạy python3 <skill>/scripts/refs.py index rồi sync"
    age = (datetime.date.today() - datetime.date.fromisoformat(idx["fetched"])).days
    return f"source-index: tải {age} ngày trước, nên tải lại (refs.py index rồi sync)" if age > INDEX_MAX_AGE else ""

def find_source(words, idx=None):
    """Offline lookup: every word must appear in the article slug or law name."""
    idx = idx or read_index()
    if not idx:
        raise SystemExit(index_age_note())
    key = lambda t: re.sub(r"[^a-z0-9]+", " ", t.lower())
    ws = [key(w).strip() for w in words if key(w).strip()]
    rows = [("Laws of UX", l["name"], l["url"]) for l in idx["lawsofux"]] + \
           [("NN/g", a["slug"].replace("-", " "), a["url"]) for a in idx["nngroup"]]
    return [r for r in rows if all(w in key(r[1]) for w in ws)]

def check_links(urls):
    """GET each url once. Returns (broken: [(url, status)], unreachable: [(url, reason)]).
    Only 200 is good. Broken = the site answered with another status. Unreachable = no answer
    (blocked by the network allowlist, timeout): not proof the page is gone, so never dropped for it."""
    broken, unreachable = [], []
    for url in dict.fromkeys(urls):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": UA}), timeout=15) as r:
                if r.status != 200:
                    broken.append((url, r.status))
        except urllib.error.HTTPError as e:
            broken.append((url, e.code))
        except Exception as e:
            unreachable.append((url, str(getattr(e, "reason", e))[:60]))
    return broken, unreachable

def report_links(where, report):
    """Check a report's source urls; raise on broken links, print unreachable hosts."""
    broken, unreachable = check_links(s["url"] for s in report.get("sources", []))
    if unreachable:
        hosts = sorted({urllib.parse.urlparse(u).netloc for u, _ in unreachable})
        print(f"warn {where}: {len(unreachable)} link không kiểm được (mạng chặn?): {', '.join(hosts)}")
    if broken:
        raise ValueError(f"{where}: broken source links (only 200 is kept): " + "; ".join(f"{u} -> {c}" for u, c in broken))

# --- set up / update a project from the skill ---------------------------------------------------

def sync(root=None):
    """Copy template, conventions and this script from the skill into the project. Never touches data."""
    root = root or ROOT
    if not os.path.exists(os.path.join(SKILL, "assets", "index.html")):
        raise SystemExit("sync must run from the skill: python3 <skill>/scripts/refs.py sync")
    import shutil
    for src, dst in SYNCED + [("assets/source-index.json", "references/source-index.json")]:
        if not os.path.exists(os.path.join(SKILL, src)):  # source index exists only after the first `index`
            continue
        os.makedirs(os.path.dirname(os.path.join(root, dst)), exist_ok=True)
        shutil.copyfile(os.path.join(SKILL, src), os.path.join(root, dst))
        print("synced", dst)
    claude = os.path.join(root, "CLAUDE.md")
    if not os.path.exists(claude):  # only create; never overwrite a project's own CLAUDE.md
        shutil.copyfile(os.path.join(SKILL, "assets", "CLAUDE.md"), claude)
        print("created CLAUDE.md")
    mf = os.path.join(root, "references", "manifest.js")
    if not os.path.exists(mf):
        open(mf, "w").write("MANIFEST = [];\n")


# --- self-test ----------------------------------------------------------------------------------

def self_test():
    global REF
    import tempfile
    html = """<h1>Button</h1><h2><a href="/x">Related</a></h2><p>3 Examples (3 shown)</p><ul>
    <li><img src="/a.webp"><h2><a href="https://ds.one/button">Button</a></h2><p>DS One</p>
      <h3>Tech</h3><ul><li>React</li><li>CSS</li></ul><h3>Features</h3><ul><li>Open source</li></ul></li>
    <li><h2><a href="https://two.io/btn">Icon button</a></h2><span>Two</span>
      <h3>Features</h3><ul><li>Code examples</li></ul></li></ul>
    <p>No examples found matching your chosen filters.</p><h2><a href="https://res.com">Resource</a></h2>"""
    r = parse(html)
    assert r["component"] == "Button", r
    items = to_items(r["examples"], "2026-01-01")
    assert items[0] == {"source": "component.gallery", "type": "component", "platform": "web", "owner": "DS One",
                        "name": "Button", "url": "https://ds.one/button", "images": ["https://component.gallery/a.webp"],
                        "tags": ["React", "CSS", "Open source"], "fetched": "2026-01-01"}, items[0]
    assert items[1]["images"] == [] and items[1]["tags"] == ["Code examples"], items[1]

    src = os.path.join(SKILL, "assets", "conventions.js")  # run from the skill: test the skill's own rules
    if not os.path.exists(src):  # run from a project copy (tools/refs.py)
        src = os.path.join(REF, "conventions.js")
    rules = open(src, encoding="utf-8").read()
    REF = tempfile.mkdtemp()
    open(os.path.join(REF, "conventions.js"), "w", encoding="utf-8").write(rules)
    # merge never drops: second batch updates one url, adds one, keeps the other
    save_topic("patterns", "login", "Login", items)
    save_topic("patterns", "login", "Login", [dict(items[0], name="Button v2"), dict(items[1], url="https://new.io")])
    got = read_topic(topic_file("patterns", "login"))["items"]
    assert [(i["url"], i["name"]) for i in got] == [
        ("https://ds.one/button", "Button v2"), ("https://two.io/btn", "Icon button"), ("https://new.io", "Icon button")], got

    # validation blocks bad data before it is written
    for bad_kind, bad_slug, bad_items in [
        ("screens", "login", items), ("patterns", "Log In", items),
        ("patterns", "login", [dict(items[0], type="page")]),
        ("patterns", "login", [{k: v for k, v in items[0].items() if k != "url"}]),
        ("patterns", "login", [dict(items[0], fetched="16/12/2026")]),
        ("patterns", "login", [dict(items[0], source="mobbin")]),                       # kept image without alt
        ("patterns", "login", [dict(items[0], alts=[])]),                               # alts count != images
        ("patterns", "login", [dict(items[0], source="mobbin", alts=["DS One — bước 1"])]),  # numbering, not a description
    ]:
        try:
            save_topic(bad_kind, bad_slug, "x", bad_items)
            raise AssertionError(f"accepted bad data: {bad_kind}/{bad_slug}")
        except ValueError:
            pass

    # add() with already-local images: no download, lands in the right folder, check() passes
    os.makedirs(os.path.join(REF, "patterns", "signup", "img"))
    open(os.path.join(REF, "patterns", "signup", "img", "a.jpg"), "wb").write(b"x")
    f = os.path.join(REF, "items.json")
    json.dump([dict(items[0], source="mobbin", type="flow", platform="ios", images=["img/a.jpg"], alts=["DS One — màn chào"])], open(f, "w"))
    add("patterns/signup", f)
    assert read_topic(topic_file("patterns", "signup"))["title"] == "Signup"
    assert check() == 2  # every kind in conventions' reports needs a report: login and signup have none yet

    # report: one sample per kind, built from conventions so it follows any format change
    def sample(kind, n=1):  # n = number of items in the topic (groups must cover them all)
        cell = {"name": "X", "text": "t", "shots": ["0:1"]}
        shape = {"matrix": [{"name": "X", "cells": {"0": cell}}],
                 "groups": [{"name": "X", "items": list(range(n)), "cells": {"Tính năng": cell}}],
                 "journey": [{"name": "Goal", "text": "t", "refs": [1]}, cell]}
        r = {p: shape.get(part["layout"], [{"name": "X", "text": "t", "refs": [1]}])
             for p, part in conventions()["reports"][kind]["parts"].items()}
        r.update(sources=[{"title": "Doc", "url": "https://doc.io", "note": "tóm tắt bằng máy"}], written="2026-01-01")
        if "tldr" in conventions()["reports"][kind]:
            r["tldr"] = "t"
        return r
    rep = sample("patterns")
    json.dump(rep, open(f, "w"))
    save_report("patterns/signup", f, net=False)
    json.dump(sample("patterns", 3), open(f, "w"))
    save_report("patterns/login", f, net=False)
    save_topic("patterns", "signup", "Signup", [dict(items[1], url="https://more.io")])
    t = read_topic(topic_file("patterns", "signup"))
    assert t["report"] == rep and len(t["items"]) == 2, t  # merging items keeps the report
    save_topic("components", "chip", "Chip", items)
    assert check() == 2  # chip has no report; signup's new item is in no group (review must be redone)
    json.dump(sample("patterns", 2), open(f, "w"))
    save_report("patterns/signup", f, net=False)
    assert check() == 1
    json.dump(sample("components"), open(f, "w"))
    save_report("components/chip", f, net=False)
    first = next(p for p, part in conventions()["reports"]["patterns"]["parts"].items() if part["layout"] == "dodont")
    step = next(p for p, part in conventions()["reports"]["patterns"]["parts"].items() if part["layout"] == "matrix")
    grp = next(p for p, part in conventions()["reports"]["patterns"]["parts"].items() if part["layout"] == "groups")
    jr = next(p for p, part in conventions()["reports"]["patterns"]["parts"].items() if part["layout"] == "journey")
    table = next(p for p, part in conventions()["reports"]["patterns"]["parts"].items() if part["layout"] == "table")
    validate_report("x", dict(rep, **{first: [{"name": "X", "text": "t", "tone": "gap"}]}), "patterns", items[:1])  # gap: no evidence
    for bad in [dict(rep, **{first: [{"name": "X", "text": "t", "refs": [2]}]}),  # ref out of range
                dict(rep, **{first: [{"name": "X", "text": "t"}]}),           # no evidence
                dict(rep, **{table: [{"text": "t", "refs": [1]}]}),           # entry without name
                dict(rep, **{step: [{"name": "X", "cells": {"0": {"text": "t", "refs": [1]}}}]}),  # cell without name
                dict(rep, **{table: [{"name": "X", "text": "t", "refs": [1], "tone": "ok"}]}),
                dict(rep, **{first: [{"name": "X", "text": "t", "shots": ["0:9"]}]}),  # screen that does not exist
                dict(rep, **{step: [{"name": "X", "cells": {"7": {"name": "X", "text": "t", "refs": [1]}}}]}),  # unknown item
                {k: v for k, v in rep.items() if k != first},                  # missing part
                dict(rep, **{grp: []}),                                        # app in no group
                dict(rep, **{grp: rep[grp] * 2}),                              # app in two groups
                dict(rep, **{jr: rep[jr][:1]})]:                               # goal without stages
        try:
            validate_report("x", bad, "patterns", items[:1])
            raise AssertionError(f"accepted bad report: {bad}")
        except ValueError:
            pass
    crep = sample("components")
    for bad in [dict(crep, sources=crep["sources"] * 2),                      # source cited by no entry
                dict(crep, sources=[dict(crep["sources"][0], by="me")])] + (  # unknown source key
               [dict(crep, tldr=" "), {k: v for k, v in crep.items() if k != "tldr"}]  # empty / missing tldr
               if "tldr" in crep else []):
        try:
            validate_report("x", bad, "components", items)
            raise AssertionError(f"accepted bad report: {bad}")
        except ValueError:
            pass
    assert check() == 0

    # component.gallery list page + name matching for merged pages
    lst = ('<h2 class="x"> <a href="/components/badge" class="primary-link">Badge</a> </h2><span>123</span>'
           '<p class="text-sm italic"> Tag, Label, Chip </p><h2> <a href="/components/table/">Table</a></h2>')
    assert parse_list(lst) == [{"slug": "badge", "name": "Badge", "aliases": ["Tag", "Label", "Chip"]},
                               {"slug": "table", "name": "Table", "aliases": []}], parse_list(lst)
    assert all(name_hit("chip", n) for n in ["Chip", "Chips", "Filter chip", "ChipGroup", "InputChip"])
    assert not any(name_hit("chip", n) for n in ["Badge", "Chipmunk"]) and not name_hit("tab", "Table")
    assert name_hit("text field", "TextField") and name_hit("text field", "Text Field Wrapper")

    # source index: parsers read sitemap / home page; lookup is offline, every word must match
    xml = ("<url><loc>https://www.nngroup.com/articles/skeleton-screens/</loc></url>"
           "<url><loc>https://www.nngroup.com/articles/skeleton-screens/</loc></url>"
           "<url><loc>https://www.nngroup.com/courses/ux-basics/</loc></url>")
    assert parse_nngroup(xml) == [{"slug": "skeleton-screens", "url": "https://www.nngroup.com/articles/skeleton-screens/"}]
    home = ('<a href="/about/">About</a><a href=https://lawsofux.com/fittss-law/ data-page-link>Fitts’s Law</a>'
            '<a href="https://lawsofux.com/about/" data-page-link>About</a><a href="/hicks-law/">x</a><a href="/book/" data-page-link>Book</a>')
    assert parse_lawsofux(home) == [{"name": "Fitts’s Law", "url": "https://lawsofux.com/fittss-law/"}]
    idx = {"fetched": "2026-01-01", "nngroup": parse_nngroup(xml), "lawsofux": parse_lawsofux(home)}
    assert [r[2] for r in find_source(["Skeleton", "screens"], idx)] == ["https://www.nngroup.com/articles/skeleton-screens/"]
    assert [r[1] for r in find_source(["fitts"], idx)] == ["Fitts’s Law"] and not find_source(["skeleton", "law"], idx)
    print("self-test ok")


if __name__ == "__main__":
    cmd, args = (sys.argv[1], sys.argv[2:]) if len(sys.argv) > 1 else ("", [])
    if cmd in ("crawl", "find", "add", "report", "check") and not os.path.isdir(REF):
        raise SystemExit(f"No references/ in {ROOT}. Run from the project root, or set it up first: "
                         "python3 <skill>/scripts/refs.py sync")
    flags = {a for a in args if a.startswith("--")}
    if cmd == "crawl":
        src = args[args.index("--from") + 1] if "--from" in args else None
        slugs = [a for n, a in enumerate(args) if not a.startswith("--") and not (n and args[n - 1] == "--from")]
        crawl(slugs, src, "--force" in flags)
    elif cmd == "find" and [a for a in args if not a.startswith("--")]:
        find(" ".join(a for a in args if not a.startswith("--")), "--all" in flags, "--force" in flags)
    elif cmd == "add" and len(args) in (2, 3):
        add(*args)
    elif cmd == "report" and len([a for a in args if a != "--offline"]) == 2:
        save_report(*[a for a in args if a != "--offline"], net="--offline" not in args)
    elif cmd == "check":
        sys.exit(1 if check(net="--offline" not in args) else 0)
    elif cmd == "index":
        index()
    elif cmd == "find-source" and args:
        for src, name, url in find_source(args)[:20]:
            print(f"{src:10}  {name}  {url}")
    elif cmd == "sync":
        sync()
    elif cmd == "self-test":
        self_test()
    else:
        print(__doc__)
        sys.exit(2)
