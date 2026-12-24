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
def place_and_focus_come_back(b, c):
    v, p = home(b, c); p.evaluate("scrollTo(0,900)"); p.wait_for_timeout(200)
    p.evaluate("document.querySelector('.way button:not(.way-c)').focus({preventScroll:true});document.querySelector('.way button:not(.way-c)').click()"); p.wait_for_selector("#cv h1")
    until(lambda: p.evaluate("document.activeElement.tagName") == "H1"); assert p.title().endswith(", CV")
    p.go_back(); p.wait_for_selector("#hero h1"); until(lambda: abs(p.evaluate("scrollY") - 900) < 3)
    until(lambda: p.evaluate("document.activeElement.matches('.way button')")); v.clean()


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
        at = lambda k: p.evaluate("k=>JJ.map.at()[k]", k); assert at("on") == -1, "it begins before anybody sees it"
        keys, on = at("keys"), lambda: p.inner_text(".map-p.on"); assert keys == ["studies", "title", "2001", "2003", "2005"], "the years end today, the studies come first"
        go = lambda s: p.evaluate("s=>scrollTo(0,document.querySelector('.map').getBoundingClientRect().top+scrollY+s*document.querySelector('.map-stage').clientHeight)", s)
        go(0); until(lambda: at("ready")[0] and at("on") == 0 and "Studied" in on(), 60)      # the scroll chooses the chapter
        go(at("long")); until(lambda: at("on") == 1 and "Some years away" in on(), 5); p.wait_for_timeout(700); assert at("on") == 1, "a flick skips the title"      # it has its time even then
        until(lambda: at("on") == 4 and at("chapter") == 4 and "2005" in on(), 30); go(at("long") * .3); until(lambda: at("on") == 1 and "Some years away" in on(), 30)
        assert p.locator(".map-go[aria-current]").count() == 0
        p.locator(".map-years .map-go").nth(1).click(); until(lambda: at("on") == 3 and "2003" in on() and p.locator(".map-go[aria-current]").inner_text() == "2003", 30)      # a tap scrolls the page there
        def still():
            was = -1
            while was != p.evaluate("scrollY"): was = p.evaluate("scrollY"); p.wait_for_timeout(400)
        still(); assert at("chapter") == at("target") == 3; p.keyboard.press("ArrowRight"); until(lambda: at("chapter") == 4 and at("on") == 4, 30); still()
        for i, t in enumerate(("Studied", "Some years away", "2001", "2003", "2005")): p.evaluate("i=>JJ.map.at(i)", i); assert p.locator(".map-p.on").count() == 1 and t in on() and at("chapter") == i and not at("moving"), (i, on(), p.evaluate("JJ.map.at()"))
        assert all(q[0] >= 43.5 and q[1] >= 44 for q in p.evaluate("[...document.querySelectorAll('.map-go')].map(e=>{let r=e.getBoundingClientRect(),a=parseFloat(getComputedStyle(e,'::after').right)||0;return [r.width-Math.min(0,a),r.height]})"));      # the last one's finger room is an ::after assert not err, err; x.close()


@test
def the_line_walks_and_lights(b, c):
    one, two = "Invented sentence number 3 about nothing in particular.", "Invented sentence number 8 about nothing in particular."
    v, p = home(b, c); assert p.locator(".line.plain").count() and p.inner_text(".line-say") == one and p.inner_text(".line-rest") == two and not p.locator(".line-run").count()
    assert one not in p.inner_text(".role") and p.evaluate("innerWidth>=document.querySelector('.line-say').scrollWidth"); v.x.close()
    for w, h in ((1440, 900), (320, 568)):
        x = b.new_context(viewport={"width": w, "height": h}); p = x.new_page(); err = []; p.on("pageerror", lambda e: err.append(str(e))); p.goto(c.url + "#k=" + c.code); p.wait_for_selector("#hero h1"); p.wait_for_timeout(4500)
        at = lambda k: p.evaluate("k=>JJ.line.at()[k]", k); left = lambda: p.evaluate("document.querySelector('.line-run').getBoundingClientRect().left"); right = lambda: p.evaluate("document.querySelector('.line-run').getBoundingClientRect().right")
        go = lambda s: (p.evaluate("s=>scrollTo(0,document.querySelector('.line-hold').getBoundingClientRect().top+scrollY+s*document.querySelector('.line-stage').clientHeight)", s), until(lambda: not at("running") and abs(at("pos") - s) < .01, 20))
        assert not at("running") and at("lit") == 0; seen = []
        for s in (-.2, .1, .4, .68): go(s); seen.append((at("lit"), left())); assert p.evaluate("document.documentElement.scrollWidth") <= w
        assert [q[0] for q in seen] == sorted({q[0] for q in seen}) and [q[1] for q in seen] == sorted({q[1] for q in seen}, reverse=True), seen      # more ink, further along
        go(at("long")); assert at("lit") == at("all") and 0 < right() < w, (at("lit"), right())      # the end of the sentence is there, and dark
        go(.1); assert at("lit") == seen[1][0]      # and back again
        assert p.locator(".line-say .unseen").text_content() == one and p.locator(".line-run").get_attribute("aria-hidden") == "true"
        p.emulate_media(media="print"); assert p.evaluate("[...document.querySelectorAll('.line-w>span')].every(e=>getComputedStyle(e).color==='rgb(0, 0, 0)')&&!document.querySelector('.line-pic').offsetWidth&&document.querySelector('.line-run').offsetWidth<=innerWidth"); assert not err, err; x.close()


@test
def larger_text_still_fits_a_phone(b, c):
    for big in (False, True):      # as some phones and apps enlarge all text by a third, and nothing the page says about it is heard
        for w, h in ((402, 758), (320, 568)):
            x = b.new_context(viewport={"width": w, "height": h}, has_touch=True, is_mobile=True); p = x.new_page(); err = []; p.on("pageerror", lambda e: err.append(str(e)))
            if big: p.route("**/a/*.css", lambda r: (lambda q: r.fulfill(response=q, body=q.text() + "html{-webkit-text-size-adjust:130%!important;text-size-adjust:130%!important}"))(r.fetch()))
            p.goto(c.url + "#k=" + c.code); p.wait_for_selector("#hero h1"); p.wait_for_timeout(4500)
            assert (p.evaluate("JJ.text") > 1.25) == big, p.evaluate("JJ.text"); assert p.evaluate("document.documentElement.scrollWidth") <= w
            q = p.locator("#hero h1").bounding_box(); assert p.evaluate("(()=>{let r=document.createRange();r.selectNodeContents(document.querySelector('#hero h1'));return r.getBoundingClientRect().right})()") <= w - 10, (w, big, q)
            assert not err, err; x.close()


@test
def the_hand_opens(b, c):
    v, p = home(b, c); assert p.locator(".ai.plain").count() and all(p.locator(".ai-p").nth(i).is_visible() for i in range(4)) and "100" in p.inner_text(".ai-fig"); v.x.close()
    for w, h in ((1440, 900), (390, 844)):
        x = b.new_context(viewport={"width": w, "height": h}); p = x.new_page(); err = []; p.on("pageerror", lambda e: err.append(str(e))); p.goto(c.url + "#k=" + c.code); p.wait_for_selector("#hero h1"); p.wait_for_timeout(4500)
        go = lambda s: p.evaluate("s=>scrollTo(0,document.querySelector('.ai').getBoundingClientRect().top+scrollY+s*document.querySelector('.ai-stage').clientHeight)", s); go(0)
        until(lambda: p.evaluate("JJ.ai.at().loaded>=(innerWidth<700?24:JJ.ai.at().all)"), 40)
        k = p.evaluate("JJ.ai.at().long") / 2.5
        for s, t in ((.2 * k, "First"), (1.2 * k, "Counted"), (1.7 * k, "Third"), (2.4 * k, "Last")): go(s); until(lambda: p.locator(".ai-p.on").count() == 1 and t in p.inner_text(".ai-p.on") and p.evaluate("s=>Math.abs(JJ.ai.at().pos-s)<.01", s), 20)
        go(1.25 * k); until(lambda: p.evaluate("document.querySelector('.ai-fig>span:nth-child(2)').textContent") == "100", 20); assert not err, err; x.close()


@test
def three_ways_to_reach_him(b, c):
    v, p = home(b, c); assert p.get_attribute(".way.mail a", "href") == "mailto:test@example.com" and p.locator(".way a[target=_blank]").count() == 1
    assert all(p.locator(".way").nth(i).bounding_box()["height"] >= 64 for i in range(3)); p.locator(".way button:not(.way-c)").click(); p.wait_for_selector("#cv h1"); v.clean()


@test
def cards_move_only_while_seen(b, c):
    v = Page(b, c); v.x.close(); x = b.new_context(viewport={"width": 1440, "height": 900}); p = x.new_page(); err = []; p.on("pageerror", lambda e: err.append(str(e)))
    p.goto(c.url + "#k=" + c.code); p.wait_for_selector("#hero h1"); p.wait_for_timeout(4500)
    def runs():      # the shore moves in CSS, the other two by a clock of their own
        now = lambda: p.evaluate("[...document.querySelectorAll('.card .table')].map(e=>e.now||0)")
        a = now(); p.wait_for_timeout(250); return [p.evaluate("document.querySelector('.card.shore').getAnimations({subtree:true}).every(a=>a.playState==='running')")] + [y > x for x, y in zip(a, now())]
    assert not any(runs()); p.evaluate("document.querySelector('.cards').scrollIntoView({block:'center'})"); until(lambda: runs() == [True] * 3)
    p.locator(".card.flight").click(position={"x": 60, "y": 60}); until(lambda: runs() == [True, False, True]); p.evaluate("scrollTo(0,0)"); until(lambda: not any(runs())); assert not err, err; x.close()
    v, p = home(b, c); p.evaluate("document.querySelector('.cards').scrollIntoView()"); p.wait_for_timeout(400); assert p.evaluate("document.querySelector('.cards').getAnimations({subtree:true}).length") == 0 and p.evaluate("[...document.querySelectorAll('.card .table')].every(e=>!e.now)"); v.clean()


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
