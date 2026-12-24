"""python3 tests/lock.py [part of a name]: the lock, in a throwaway copy with an invented person."""
import http.server, json, re, subprocess, sys, time, traceback, urllib.parse
from playwright.sync_api import sync_playwright
from person import ARGS, CHROME, CV, ROOT, SITE, Copy, run, wrong

TESTS = []
test = lambda f: TESTS.append(f) or f


def until(ok, seconds=8):  # Playwright's own wait_for_function needs eval, which the page's policy forbids
    end = time.time() + seconds
    while not ok():
        assert time.time() < end, "it did not happen in time"
        time.sleep(.1)


class Page:
    """A new visitor. Collects every request, console error and policy report."""

    def __init__(self, b, c, w=390, h=844, init=None, **kw):
        self.c, self.x = c, b.new_context(viewport={"width": w, "height": h}, reduced_motion="reduce", **kw)
        self.x.add_init_script("window.__csp=[];addEventListener('securitypolicyviolation',e=>__csp.push(e.violatedDirective+' '+e.blockedURI))")
        if init:
            self.x.add_init_script(init)
        self.asked, self.errors = [], []
        self.x.on("request", lambda r: self.asked.append(r.url))
        self.new()

    def new(self):
        self.p = self.x.new_page()
        self.p.on("console", lambda m: m.type in ("error", "warning") and "GPU stall" not in m.text and "GL Driver" not in m.text and self.errors.append(m.text))
        self.p.on("pageerror", lambda e: self.errors.append(str(e)))
        return self.p

    def go(self, tail=""):
        self.p.goto(self.c.url + tail)
        return self.p

    def sign(self, code, name="Testi Henkilö"):
        self.p.wait_for_selector(".lk")
        self.p.fill("#name", name)
        self.p.fill("#password", code)
        self.p.press("#password", "Enter")

    def opened(self, name=None):
        self.p.wait_for_selector("#hero h1", timeout=20000)
        assert self.p.text_content("#hero h1") == SITE["hero"]["title"]
        self.p.wait_for_selector(".lk", state="detached")

    def clean(self):
        assert not self.errors, self.errors
        assert not self.p.evaluate("__csp"), self.p.evaluate("__csp")
        away = [u for u in self.asked if not u.startswith((self.c.url, "blob:" + self.c.url, "data:"))]
        assert not away, away
        self.x.close()


@test
def wrong_then_right(b, c):
    v = Page(b, c); p = v.go()
    v.sign(wrong(c.code))
    p.wait_for_selector(".lk-wrong:text-is('Incorrect password.')")
    assert p.get_attribute("#password", "aria-invalid") == "true" and p.evaluate("document.activeElement.id") == "password"
    assert p.locator("#hero h1").count() == 0
    p.keyboard.type("x")
    assert p.text_content(".lk-wrong") == ""
    v.sign(c.code); v.opened(); v.clean()


@test
def typed_carelessly(b, c):
    for s in (c.code.replace("-", ""), "  " + c.code.upper().replace("-", " ") + " ", c.code.replace("-", "\u2013")):
        v = Page(b, c); v.go(); v.sign(s); v.opened(); v.clean()


@test
def remembered(b, c):
    v = Page(b, c); p = v.go(); v.sign(c.code); v.opened()
    p.wait_for_timeout(300); p.reload()
    v.opened(); assert p.locator(".lk").count() == 0
    kept = p.evaluate("""() => new Promise(ok => { const o = indexedDB.open('jj'); o.onsuccess = () => { const r = o.result.transaction('k').objectStore('k').get('key');
        r.onsuccess = async () => { const k = r.result; let out = 'refused'; try { await crypto.subtle.exportKey('raw', k.key); out = 'exported'; } catch (e) {}
        ok([out, k.key.extractable, JSON.stringify(k), JSON.stringify(localStorage) + JSON.stringify(sessionStorage) + document.cookie]); } } })""")
    assert kept[0] == "refused" and kept[1] is False
    assert c.code not in str(kept) and c.code.replace("-", "") not in str(kept)
    p.evaluate("JJ.vault.forget()"); p.reload(); p.wait_for_selector(".lk"); v.clean()


@test
def share_link(b, c):
    v = Page(b, c); p = v.go("#k=" + c.code); v.opened()
    assert "k=" not in p.url and c.code not in p.url, "the code stays in the address bar"
    v.clean()
    v = Page(b, c); p = v.go("#k=" + wrong(c.code)); p.wait_for_selector(".lk"); assert "k=" not in p.url; v.clean()
    v = Page(b, c); p = v.go("#k=%E0%A4%A"); p.wait_for_selector(".lk", timeout=5000); v.clean()
    assert not any(c.code in h for h in c.hits), "the code reached the server"


@test
def the_old_link_goes_on(b, c):
    key = "Old-link_key7"
    subprocess.run(["node", "tools/vault.mjs", "link"], cwd=c.at, input=key, text=True, check=True, capture_output=True)
    v = Page(b, c); p = v.go("?k=" + key); v.opened(); p.wait_for_timeout(400); assert "k=" not in p.url
    p.evaluate("scrollTo(0, 3000)"); p.wait_for_timeout(300); p.reload(); v.opened(); p.wait_for_timeout(500)
    assert p.evaluate("scrollY") == 0, "a reload does not start from the top"
    assert p.locator(".lk").count() == 0; v.clean()
    v = Page(b, c); v.go(); v.sign(c.code); v.opened(); v.clean()                 # the password still works beside it
    v = Page(b, c); p = v.go("?k=" + wrong(key)); p.wait_for_selector(".lk"); assert "k=" not in p.url; v.clean()
    v = Page(b, c, init="Object.defineProperty(window,'indexedDB',{get(){throw 0}})"); p = v.p
    v.go("?k=" + key); v.opened(); p.wait_for_timeout(300); p.reload(); v.opened(); v.clean()     # nothing can be kept: the reload still opens
    was = (c.at / "v/key.json").read_text(); run(c.at, "node", "tools/vault.mjs", "new"); c.code = (c.at / ".pass").read_text().strip()
    assert was != (c.at / "v/key.json").read_text()
    v = Page(b, c); v.go("?k=" + key); v.opened(); v.clean()                        # a new password does not break the link


@test
def new_code_forgets(b, c):
    v = Page(b, c); p = v.go(); v.sign(c.code); v.opened(); p.wait_for_timeout(300)
    old = c.code
    run(c.at, "node", "tools/vault.mjs", "new"); c.code = (c.at / ".pass").read_text().strip()
    assert old != c.code
    p.reload(); p.wait_for_selector(".lk")
    v.sign(old); p.wait_for_selector(".lk-wrong:not(:empty)")
    v.sign(c.code); v.opened(); v.clean()


@test
def storage_blocked(b, c):
    for init in ("Object.defineProperty(window,'indexedDB',{get(){throw new DOMException('no','SecurityError')}});Object.defineProperty(window,'localStorage',{get(){throw new DOMException('no','SecurityError')}})",
                 "IDBFactory.prototype.open=function(){return {}}",  # a browser that never answers
                 "IDBObjectStore.prototype.put=function(){throw new DOMException('no','DataCloneError')}"):
        v = Page(b, c, init=init); v.go(); v.sign(c.code); v.opened(); v.clean()


@test
def keyboard_only(b, c):
    v = Page(b, c, 1440, 900); p = v.go(); p.wait_for_selector(".lk")
    here = lambda: p.evaluate("(document.activeElement.id||document.activeElement.className||document.activeElement.tagName)")
    p.keyboard.press("Tab"); assert here() == "name", here()
    p.keyboard.type("Testi"); p.keyboard.press("Tab"); assert here() == "password", here()
    p.keyboard.type(wrong(c.code)); p.keyboard.press("Tab"); assert here() == "go", here()
    ring = p.evaluate("getComputedStyle(document.activeElement).outlineStyle"); assert ring != "none"
    p.keyboard.press("Enter"); p.wait_for_selector(".lk-wrong:not(:empty)"); assert here() == "password"
    p.keyboard.type(c.code); p.keyboard.press("Enter"); v.opened(); v.clean()


@test
def empty_fields(b, c):
    v = Page(b, c); p = v.go(); p.wait_for_selector(".lk")
    p.click(".go"); assert p.evaluate("document.activeElement.id") == "name"
    p.fill("#name", "Testi"); p.click(".go"); assert p.evaluate("document.activeElement.id") == "password"
    assert p.text_content(".lk-wrong") == ""; v.clean()


@test
def small_screens(b, c):
    for w, h in ((320, 568), (375, 667), (390, 844), (667, 375), (768, 1024), (1440, 900)):
        v = Page(b, c, w, h); p = v.go(); p.wait_for_selector(".lk")
        assert p.evaluate("Math.max(document.documentElement.scrollWidth, document.querySelector('.lk').scrollWidth)") <= w, (w, h)
        for s in ("#name", "#password", ".go", ".lk h1", ".lk-help"):
            r = p.locator(s).bounding_box(); assert r["x"] >= 0 and r["x"] + r["width"] <= w + .5, (w, h, s, r)
            if (w, h) != (667, 375): assert r["y"] >= 0 and r["y"] + r["height"] <= h, (w, h, s, r)
        assert p.evaluate("[...document.querySelectorAll('.lk input')].every(e=>parseFloat(getComputedStyle(e).fontSize)>=16)")
        top, card = p.locator(".lk-top p").bounding_box(), p.locator(".lk-card").bounding_box()
        assert w >= 760 or h < 500 or top["y"] + top["height"] < card["y"], (w, h, "the name is under the glass")
        v.clean()


@test
def phone_keyboard(b, c):
    """The visible part gets smaller, the layout does not: that is what an iPhone does."""
    for w, h, left in ((390, 844, 460), (320, 568, 252)):
        fake = "(()=>{const v=new EventTarget();Object.assign(v,{width:%d,height:%d,offsetTop:0,scale:1});Object.defineProperty(window,'visualViewport',{value:v})})()" % (w, h)
        v = Page(b, c, w, h, init=fake); p = v.go(); p.wait_for_selector(".lk")
        p.focus("#password"); p.evaluate("([h,t])=>{visualViewport.height=h;visualViewport.offsetTop=t;visualViewport.dispatchEvent(new Event('resize'))}", [left, 60])
        for s in ("#name", "#password", ".go"):
            until(lambda: (r := p.locator(s).bounding_box())["y"] >= 60 and r["y"] + r["height"] <= 60 + left, 3)
        v.clean()


@test
def words_on_the_lock(b, c):
    v = Page(b, c); p = v.go(); p.wait_for_selector(".lk")
    said = re.sub(r"\s+", " ", p.inner_text(".lk")).strip()
    assert said == "Joni Juuri. Access by invitation. Your name Password Sign in Enter the password you were sent. To request access, write to joni@juuri.me.", said
    assert p.get_by_label("Your name").count() == 1 and p.get_by_label("Password").count() == 1
    v.clean()


@test
def files_open(b, c):
    v = Page(b, c); p = v.go(); v.sign(c.code); v.opened()
    until(lambda: p.evaluate("document.querySelector('.h-pic img').naturalWidth") == 110)
    p.evaluate("location.hash='cv'"); p.wait_for_selector("#cv h1"); p.wait_for_timeout(500)
    assert p.evaluate("document.documentElement.scrollWidth") <= 390
    v.clean()


@test
def lost_connection(b, c):
    v = Page(b, c, service_workers="block"); n = []
    v.x.route("**/v/*.bin", lambda r: (n.append(1), r.abort())[1] if len(n) < 2 else r.continue_())
    v.go(); v.sign(c.code); v.opened()
    assert "Incorrect" not in " ".join(v.errors); v.x.close()


@test
def mail(b, c):
    """One mail for a typed code and for a link, none for a remembered visit, none from another address. Nothing leaves the machine."""
    def visit(host):
        x = b.new_context(reduced_motion="reduce"); sent = []
        def serve(r):
            u = urllib.parse.urlparse(r.request.url); f = c.at / (u.path.strip("/") or "index.html")
            if u.hostname == "api.web3forms.com":
                if r.request.method == "POST": sent.append(json.loads(r.request.post_data))
                return r.fulfill(status=200, headers={"access-control-allow-origin": "*", "access-control-allow-headers": "*"}, body="{}")
            if u.hostname != host or not f.is_file(): return r.fulfill(status=404)
            r.fulfill(body=f.read_bytes(), content_type={".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json"}.get(f.suffix, "application/octet-stream"))
        x.route("**/*", serve)
        return x, sent
    x, sent = visit("juuri.me"); p = x.new_page(); p.goto("https://juuri.me/"); p.wait_for_selector(".lk")
    p.fill("#name", "Testi Henkilö"); p.fill("#password", wrong(c.code)); p.press("#password", "Enter"); p.wait_for_selector(".lk-wrong:not(:empty)")
    assert not sent
    p.fill("#password", c.code); p.press("#password", "Enter"); p.wait_for_selector("#hero h1"); p.wait_for_timeout(300)
    assert len(sent) == 1 and sent[0]["subject"] == "[juuri.me] Sign-in: Testi Henkilö" and sent[0]["access_key"] == SITE["mailKey"], sent
    assert c.code not in json.dumps(sent)
    p.reload(); p.wait_for_selector("#hero h1"); p.wait_for_timeout(300); assert len(sent) == 1; x.close()
    x, sent = visit("juuri.me"); p = x.new_page(); p.goto("https://juuri.me/#k=" + c.code); p.wait_for_selector("#hero h1"); p.wait_for_timeout(300)
    assert [m["name"] for m in sent] == ["Shared link"], sent; x.close()
    x, sent = visit("juuri.me.example.com"); p = x.new_page(); p.goto("https://juuri.me.example.com/#k=" + c.code); p.wait_for_selector("#hero h1"); p.wait_for_timeout(300)
    assert not sent; x.close()


@test
def tools(b, c):
    """lock changes only what changed, unlock gives the same back, a swapped file does not open, check finds slips."""
    v = c.at / "v"; snap = lambda: {f.name: f.read_bytes() for f in v.iterdir()}
    a = snap(); run(c.at, "node", "tools/vault.mjs", "lock"); assert snap() == a
    s = json.loads((c.at / "content/site.json").read_text()); s["credit"][0] = "Built by "; (c.at / "content/site.json").write_text(json.dumps(s))
    index = json.loads((v / "key.json").read_text())["index"]
    assert run(c.at, "node", "tools/vault.mjs", "unlock", ok=False).returncode == 1, "unlock threw local edits away"
    run(c.at, "node", "tools/vault.mjs", "lock"); z = snap(); assert [n for n in z if z[n] != a.get(n)] == [index] and a[index][:12] != z[index][:12]
    old = {f.name: f.read_bytes() for f in (c.at / "content/files").iterdir()}
    import shutil; shutil.rmtree(c.at / "content"); run(c.at, "node", "tools/vault.mjs", "unlock")
    assert {f.name: f.read_bytes() for f in (c.at / "content/files").iterdir()} == old
    assert json.loads((c.at / "content/site.json").read_text()) == s and json.loads((c.at / "content/cv.json").read_text()) == CV
    run(c.at, "node", "build.mjs"); run(c.at, "git", "init", "-q"); (c.at / ".gitignore").write_text("content/\n.pass\nout/\n")
    good = run(c.at, "node", "tools/check.mjs", ok=False); assert good.returncode == 0, good.stdout + good.stderr
    flat = c.code.replace("-", "")
    slips = {"code": "x " + c.code, "code without dashes": flat, "link": "https://juuri.me/#k=" + wrong(c.code), "sentence": "<p>" + CV["summary"]["body"] + "</p>", "phone": "+" + "358 40 " + "123 4567"}
    for k, text in slips.items():
        (c.at / "slip.md").write_text(text); r = run(c.at, "node", "tools/check.mjs", ok=False); (c.at / "slip.md").unlink()
        assert r.returncode == 1 and "slip.md" in r.stderr, k
        assert c.code not in r.stdout + r.stderr and flat not in r.stdout + r.stderr
    css = c.at / "src/css/base.css"; was = css.read_text(); css.write_text(was + "\nb{color:red}"); r = run(c.at, "node", "tools/check.mjs", ok=False); css.write_text(was)
    assert r.returncode == 1 and "npm run build" in r.stderr
    names = [n for n in z if n not in ("key.json", index)]; (v / names[0]).write_bytes(z[names[1]])
    r = run(c.at, "node", "tools/check.mjs", ok=False); (v / names[0]).write_bytes(z[names[0]]); assert r.returncode == 1
    for f in v.iterdir():
        assert b"nvented" not in f.read_bytes() and "photo" not in f.name


@test
def preview(b, c):
    run(c.at, "node", "build.mjs", "--preview"); u = (c.at / "out/preview.html").as_uri(); asked = []
    x = b.new_context(reduced_motion="reduce", viewport={"width": 390, "height": 844}); x.on("request", lambda r: asked.append(r.url)); p = x.new_page(); err = []; p.on("pageerror", lambda e: err.append(str(e)))
    p.goto(u); p.wait_for_selector("#hero h1"); p.wait_for_function("document.querySelector('.h-pic img').naturalWidth === 110"); x.close()
    x = b.new_context(reduced_motion="reduce"); x.on("request", lambda r: asked.append(r.url)); p = x.new_page(); p.on("pageerror", lambda e: err.append(str(e)))
    p.goto(u + "#lock"); p.wait_for_selector(".lk"); p.fill("#name", "T"); p.fill("#password", wrong(c.code)); p.press("#password", "Enter"); p.wait_for_selector(".lk-wrong:not(:empty)")
    p.fill("#password", c.code); p.press("#password", "Enter"); p.wait_for_selector("#hero h1"); x.close()
    assert not err, err; assert not [a for a in asked if a.startswith("http")], asked


if __name__ == "__main__":
    only, failed = " ".join(sys.argv[1:]), 0
    with sync_playwright() as pw:
        b = pw.chromium.launch(executable_path=CHROME, args=ARGS)
        for t in TESTS:
            if only and only not in t.__name__: continue
            at = time.time()
            try:
                with Copy() as c: t(b, c)
                print(f"ok    {t.__name__} ({time.time() - at:.1f} s)", flush=True)
            except Exception:
                failed += 1; print(f"FAIL  {t.__name__}\n{traceback.format_exc(limit=4)}", flush=True)
        b.close()
    print("All passed." if not failed else f"{failed} failed."); sys.exit(1 if failed else 0)
