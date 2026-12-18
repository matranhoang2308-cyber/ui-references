#!/usr/bin/env python3
"""One entry point for every research step on references/ (see references/README.md, "Quy trình research").
Source of truth: the `ui-references-setup` skill (scripts/refs.py). Projects hold a synced copy in tools/refs.py.

Usage (always from the project root):
  python3 <skill>/scripts/refs.py sync                        # set up / update references/ + tools/ from the skill, data untouched
  python3 tools/refs.py crawl button tabs                     # component.gallery -> components/<slug>/
  python3 tools/refs.py add patterns/onboarding items.json    # items from any source (Mobbin…) -> <kind>/<slug>/
  python3 tools/refs.py report components/text-input r.json  # set/replace a topic's report (items untouched)
  python3 tools/refs.py check                                 # validate every topic, rebuild manifest
  python3 tools/refs.py self-test

Every write goes through save_topic(): validate -> merge by url (never drops) -> write data.js -> rebuild manifest.
component.gallery: robots.txt respected, 1 request / DELAY s, metadata only, images hotlinked (ai-train=no).
Mobbin: image links expire after 30 days, so `add` downloads them into <kind>/<slug>/img/.
"""
import datetime, glob, hashlib, http.client, json, os, re, sys, time, urllib.request, urllib.robotparser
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

def save_report(target, report_file):
    """Set or replace the report of an existing topic. Items are never touched."""
    kind, slug = target.strip("/").split("/")
    path = topic_file(kind, slug)
    if not os.path.exists(path):
        raise SystemExit(f"{kind}/{slug} does not exist yet: crawl or add items first")
    report = json.load(open(report_file, encoding="utf-8"))
    topic = read_topic(path)
    validate_report(f"{kind}/{slug}", report, kind, topic["items"])
    topic["report"] = report
    write_topic(path, topic)
    print(f"{kind}/{slug}: report saved -> {os.path.relpath(path, ROOT)}")


def build_manifest():
    topics = [read_topic(p) for p in sorted(glob.glob(os.path.join(REF, "*", "*", "data.js")))]
    rows = [{"kind": t["kind"], "slug": t["slug"], "title": t["title"], "count": len(t["items"])} for t in topics]
    with open(os.path.join(REF, "manifest.js"), "w", encoding="utf-8") as f:
        f.write("MANIFEST = " + json.dumps(rows, ensure_ascii=False, indent=1) + ";\n")
    print(f"manifest: {len(rows)} topics, {sum(r['count'] for r in rows)} items")


def check():
    """Re-validate every topic on disk; local images must exist."""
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
            print(f"ok   {t['kind']}/{t['slug']}: {len(t['items'])} items{' + report' if 'report' in t else ''}")
        except ValueError as e:
            bad += 1
            print("FAIL", e)
    build_manifest()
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


def crawl(slugs):
    rp = urllib.robotparser.RobotFileParser()
    rp.parse(get(BASE + "/robots.txt").splitlines())
    urls = [f"{BASE}/components/{s}/" for s in slugs] or component_urls()
    today = datetime.date.today().isoformat()
    for n, url in enumerate(urls, 1):
        slug = url.rstrip("/").rsplit("/", 1)[-1]
        if not rp.can_fetch(UA, url):
            print("robots.txt disallows", url)
            continue
        try:
            page = parse(get(url))
            if not page["examples"]:  # never touch good data with an empty result
                print(f"[{n}/{len(urls)}] {slug}: 0 examples, skipped (page markup may have changed)")
            else:
                path = save_topic("components", slug, page["component"], to_items(page["examples"], today))
                todo = "" if "report" in read_topic(path) else " (needs report)"
                print(f"[{n}/{len(urls)}] {slug}: {len(page['examples'])} examples -> {os.path.relpath(path, ROOT)}{todo}")
        except Exception as e:
            print(f"[{n}/{len(urls)}] FAIL {url}: {e}")
        time.sleep(DELAY)
    build_manifest()


# --- set up / update a project from the skill ---------------------------------------------------

def sync(root=None):
    """Copy template, conventions and this script from the skill into the project. Never touches data."""
    root = root or ROOT
    if not os.path.exists(os.path.join(SKILL, "assets", "index.html")):
        raise SystemExit("sync must run from the skill: python3 <skill>/scripts/refs.py sync")
    import shutil
    for src, dst in SYNCED:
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
    save_report("patterns/signup", f)
    json.dump(sample("patterns", 3), open(f, "w"))
    save_report("patterns/login", f)
    save_topic("patterns", "signup", "Signup", [dict(items[1], url="https://more.io")])
    t = read_topic(topic_file("patterns", "signup"))
    assert t["report"] == rep and len(t["items"]) == 2, t  # merging items keeps the report
    save_topic("components", "chip", "Chip", items)
    assert check() == 2  # chip has no report; signup's new item is in no group (review must be redone)
    json.dump(sample("patterns", 2), open(f, "w"))
    save_report("patterns/signup", f)
    assert check() == 1
    json.dump(sample("components"), open(f, "w"))
    save_report("components/chip", f)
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
    print("self-test ok")


if __name__ == "__main__":
    cmd, args = (sys.argv[1], sys.argv[2:]) if len(sys.argv) > 1 else ("", [])
    if cmd in ("crawl", "add", "report", "check") and not os.path.isdir(REF):
        raise SystemExit(f"No references/ in {ROOT}. Run from the project root, or set it up first: "
                         "python3 <skill>/scripts/refs.py sync")
    if cmd == "crawl":
        crawl(args)
    elif cmd == "add" and len(args) in (2, 3):
        add(*args)
    elif cmd == "report" and len(args) == 2:
        save_report(*args)
    elif cmd == "check":
        sys.exit(1 if check() else 0)
    elif cmd == "sync":
        sync()
    elif cmd == "self-test":
        self_test()
    else:
        print(__doc__)
        sys.exit(2)
