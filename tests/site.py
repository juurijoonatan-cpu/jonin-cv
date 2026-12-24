"""python3 tests/site.py [part of a name]: the opened site. Each test is a fault that was found once (24 Dec 2026) and must not come back."""
import sys, time, traceback
from playwright.sync_api import sync_playwright
from person import ARGS, CHROME, Copy
from lock import Page, until

TESTS = []
test = lambda f: TESTS.append(f) or f
minutes = lambda p: int(p.inner_text(".clock .t")[:2]) * 60 + int(p.inner_text(".clock .t")[3:])


def home(b, c, **kw):
    v = Page(b, c, **kw); p = v.go("#k=" + c.code); v.opened(); p.wait_for_timeout(300); return v, p


@test
def cv_with_an_open_message(b, c):
    v, p = home(b, c); p.click(".notch .go"); p.wait_for_selector("#cv h1"); p.go_back(); p.wait_for_selector("#hero h1")
    p.locator(".touch-do .go").click(); p.wait_for_selector("dialog[open]"); p.go_forward(); p.wait_for_selector("#cv h1")
    assert p.locator("dialog[open]").count() == 0
    p.click(".cv-back", timeout=3000); p.wait_for_selector("#hero h1"); v.clean()


@test
def place_and_focus_come_back(b, c):
    v, p = home(b, c); p.evaluate("scrollTo(0,900)"); p.wait_for_timeout(200)
    p.evaluate("document.querySelector('.touch-do .link').focus({preventScroll:true});document.querySelector('.touch-do .link').click()"); p.wait_for_selector("#cv h1")
    until(lambda: p.evaluate("document.activeElement.tagName") == "H1"); assert p.title().endswith(", CV")
    p.go_back(); p.wait_for_selector("#hero h1"); until(lambda: abs(p.evaluate("scrollY") - 900) < 3)
    until(lambda: p.evaluate("document.activeElement.className") == "link"); v.clean()


@test
def link_into_an_open_tab(b, c):
    v = Page(b, c); p = v.go(); p.wait_for_selector(".lk"); p.evaluate("k=>{location.hash='k='+k}", c.code); v.opened(); assert "k=" not in p.url; v.clean()


@test
def link_kept_while_offline(b, c):
    v = Page(b, c); v.x.route("**/v/**", lambda r: r.abort()); p = v.go("#k=" + c.code); p.wait_for_selector(".lk"); assert "k=" in p.url
    v.x.unroute("**/v/**"); p.reload(); v.opened(); assert "k=" not in p.url; v.x.close()


@test
def two_fingers(b, c):
    v, p = home(b, c); now = minutes(p)
    p.evaluate("""() => { const h = document.getElementById('hero'), f = (t, id, x, el) => (el || window).dispatchEvent(new PointerEvent(t, {pointerId: id, clientX: x, clientY: 300, bubbles: true, isPrimary: id === 1}));
        f('pointerdown', 1, 100, h); f('pointermove', 1, 160); f('pointerdown', 2, 250, h); f('pointermove', 1, 200); f('pointerup', 2, 250); f('pointerup', 1, 200); }""")
    p.wait_for_timeout(300); assert minutes(p) != now
    until(lambda: (minutes(p) - now) % 1440 <= 1, 9); assert "pull" not in (p.get_attribute("#hero", "class") or ""); v.clean()


@test
def a_mouse_can_pull_the_photo(b, c):
    v, p = home(b, c, w=1440, h=900); now = minutes(p); r = p.locator(".h-pic").bounding_box(); x, y = r["x"] + 200, r["y"] + 100
    p.mouse.move(x, y); p.mouse.down(); p.mouse.move(x - 100, y, steps=5); p.mouse.move(x - 200, y, steps=5); p.wait_for_timeout(200)
    assert 30 < (now - minutes(p)) % 1440 < 900; p.mouse.up(); v.clean()


@test
def every_day_has_a_sun(b, c):
    v, p = home(b, c); g = lambda: p.evaluate("""() => { const o = document.getElementById('hero'), got = []; return new Promise(ok => {
        const day = JJ.day.dayOf(Date.now()); for (let k = -3; k <= 3; k++) got.push(JJ.day.altitude(day.noon + k * 864e5) > 0); ok(got.every(Boolean)); }) }""")
    assert g(); p.focus(".clock")
    for _ in range(12): p.keyboard.press("PageUp")
    p.wait_for_timeout(300); assert p.locator("#hero h1").is_visible(); v.clean()


@test
def the_form_says_what_happens(b, c):
    v, p = home(b, c); sent = []
    v.x.route("https://api.web3forms.com/**", lambda r: (sent.append(r.request.post_data_json), r.fulfill(json={"success": len(sent) > 1}, headers={"Access-Control-Allow-Origin": "*"})))
    p.locator(".touch-do .go").click(); say = lambda: p.inner_text(".say"); f = p.locator(".sheet form")
    f.locator("[name=name]").fill("   "); f.locator(".go").click(); assert say() == "Fill in every field." and not sent
    f.locator("[name=name]").fill("Testi"); f.locator("[name=email]").fill("x"); f.locator("[name=message]").fill("Hei"); f.locator(".go").click(); assert say() == "Check the email address." and not sent
    f.locator("[name=email]").fill("testi@example.com"); f.locator(".go").click(); until(lambda: say().startswith("Could not send.")); f.locator(".go").click(); until(lambda: say() == "Message sent.")
    p.keyboard.press("Escape"); p.locator(".touch-do .go").click(); assert say() == ""; v.x.close()


@test
def no_screen_is_wider_than_itself(b, c):
    for w, h in ((320, 568), (390, 844), (844, 390), (820, 1180), (1440, 900), (2200, 1200)):
        v, p = home(b, c, w=w, h=h); d = "document.documentElement.scrollWidth"; assert p.evaluate(d) <= w, (w, p.evaluate(d))
        cut = p.evaluate("[...document.querySelectorAll('.card')].filter(e=>e.scrollHeight>e.clientHeight+1).length"); assert not cut, w
        p.click(".notch .go"); p.wait_for_selector("#cv h1"); assert p.evaluate(d) <= w, ("cv", w); v.clean()


@test
def paper(b, c):
    v, p = home(b, c); p.emulate_media(media="print"); assert not p.locator("#sea").is_visible() and p.locator("#hero h1").is_visible()
    assert p.evaluate("getComputedStyle(document.querySelector('.touch h2')).color") == "rgb(0, 0, 0)"; v.x.close()


@test
def the_flight_says_every_place(b, c):
    v, p = home(b, c); assert p.evaluate("document.querySelector('.map').classList.contains('plain')") and all(p.locator(".map-stop h3").nth(i).is_visible() for i in range(3)) and p.locator(".map-what").nth(1).is_visible(); v.x.close()
    for w, h in ((1440, 900), (390, 844)):
        x = b.new_context(viewport={"width": w, "height": h}); p = x.new_page(); err = []; p.on("pageerror", lambda e: err.append(str(e))); p.goto(c.url + "#k=" + c.code); p.wait_for_selector("#hero h1"); p.wait_for_timeout(4500)
        p.evaluate("scrollTo(0,document.querySelector('.map').getBoundingClientRect().top+scrollY)"); until(lambda: p.evaluate("JJ.map.at().ready[1]"), 60); said = []
        for s, on in p.evaluate("JJ.map.at().keys"):
            p.evaluate("s=>scrollTo(0,document.querySelector('.map').getBoundingClientRect().top+scrollY+s*document.querySelector('.map-stage').clientHeight)", s); until(lambda: p.evaluate("s=>Math.abs(JJ.map.at().pos-s)<.02&&document.querySelectorAll('.map-p.on').length===1", s), 40); said.append(p.inner_text(".map-p.on"))
        assert all(any(t in q for q in said) for t in ("Some years away", "2001", "2003", "2005", "Studied")), said; assert not err, err; x.close()


@test
def cards_move_only_while_seen(b, c):
    v = Page(b, c); v.x.close(); x = b.new_context(viewport={"width": 1440, "height": 900}); p = x.new_page(); err = []; p.on("pageerror", lambda e: err.append(str(e)))
    p.goto(c.url + "#k=" + c.code); p.wait_for_selector("#hero h1"); p.wait_for_timeout(4500)
    runs = lambda: p.evaluate("[...document.querySelectorAll('.card')].map(e=>{let a=e.getAnimations({subtree:true});return a.length>0&&a.every(a=>a.playState==='running')})")
    assert not any(runs()); p.evaluate("document.querySelector('.cards').scrollIntoView({block:'center'})"); until(lambda: runs() == [True] * 3)
    p.locator(".card.flight").click(position={"x": 60, "y": 60}); until(lambda: runs() == [True, False, True]); p.evaluate("scrollTo(0,0)"); until(lambda: not any(runs())); assert not err, err; x.close()
    v, p = home(b, c); p.evaluate("document.querySelector('.cards').scrollIntoView()"); p.wait_for_timeout(400); assert p.evaluate("document.querySelector('.cards').getAnimations({subtree:true}).length") == 0; v.clean()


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
                failed += 1; print(f"FAIL  {t.__name__}\n{traceback.format_exc(limit=3)}", flush=True)
        b.close()
    print("All passed." if not failed else f"{failed} failed."); sys.exit(1 if failed else 0)
