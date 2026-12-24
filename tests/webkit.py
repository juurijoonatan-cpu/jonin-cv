"""Pictures of the page in WebKit, the engine of every iPhone browser, with the text enlarged as an app does it (text only). Chrome does not show Safari's faults.
apt-get install gir1.2-webkit2-4.1 python3-gi python3-gi-cairo xvfb; node build.mjs --preview
WEBKIT_DISABLE_COMPOSITING_MODE=1 xvfb-run -a /usr/bin/python3.12 tests/webkit.py file://$PWD/out/preview.html -1.3 /tmp/wk 402 758 '#hero@0' '.track@0'
zoom: 1.3 from the start, -1.3 only after the page has come (what Joonatan's phone may do). A stop is selector@screens. Never commit the pictures: the texts are open in them"""
import sys,gi,json
gi.require_version('Gtk','3.0'); gi.require_version('WebKit2','4.1')
from gi.repository import Gtk,WebKit2,GLib
import cairo
url,z,out,W,H=sys.argv[1],float(sys.argv[2]),sys.argv[3],int(sys.argv[4]),int(sys.argv[5]); stops=sys.argv[6:]
cm=WebKit2.UserContentManager(); pre="window.matchMedia=(o=>q=>/coarse/.test(q)?{matches:true,addListener(){},addEventListener(){}}:o.call(window,q))(window.matchMedia);"
cm.add_script(WebKit2.UserScript.new(pre,WebKit2.UserContentInjectedFrames.ALL_FRAMES,WebKit2.UserScriptInjectionTime.START,None,None))
v=WebKit2.WebView.new_with_user_content_manager(cm); s=v.get_settings(); s.set_zoom_text_only(True); s.set_enable_write_console_messages_to_stdout(True); s.set_allow_file_access_from_file_urls(True); s.set_enable_webgl(True)
s.set_user_agent('Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148'); LATE=z<0; z=abs(z); v.set_zoom_level(1 if LATE else z)
w=Gtk.OffscreenWindow(); w.set_default_size(W,H); v.set_size_request(W,H); w.add(v); w.show_all(); n=[0]
def shot(i):
    def done(o,r):
        sf=v.get_snapshot_finish(r); sf.write_to_png(f'{out}_{i}.png'); go(i+1)
    v.get_snapshot(WebKit2.SnapshotRegion.VISIBLE,WebKit2.SnapshotOptions.NONE,None,done)
def js(t,cb): v.evaluate_javascript(t,-1,None,None,None,lambda o,r:cb(v.evaluate_javascript_finish(r)))
def go(i):
    if i>=len(stops): Gtk.main_quit(); return
    q,k=stops[i].split('@'); js(f"(()=>{{let e=document.querySelector({json.dumps(q)});if(e)scrollTo(0,e.getBoundingClientRect().top+scrollY+{k}*innerHeight);return 1}})()",lambda r:GLib.timeout_add(1800,lambda:(shot(i),False)[1]))
INFO="JSON.stringify({text:window.JJ&&JJ.text,inner:[innerWidth,innerHeight],wide:document.documentElement.scrollWidth,adj:document.documentElement.getAttribute('style'),h1:(()=>{let h=document.querySelector('#hero h1');if(!h)return 0;let r=document.createRange();r.selectNodeContents(h);r=r.getBoundingClientRect();return [r.left,r.right,getComputedStyle(h).fontSize]})(),probe:(()=>{let s=document.createElement('span');s.textContent='MMMMMMMMMM';s.style.cssText='position:absolute;font:400 40px monospace;white-space:nowrap;padding-left:1em';document.body.append(s);let c=document.createElement('canvas').getContext('2d');c.font='400 40px monospace';let o=[s.getBoundingClientRect().width,getComputedStyle(s).paddingLeft,getComputedStyle(s).fontSize,c.measureText('MMMMMMMMMM').width];s.remove();return o})()})"
def loaded(o,e):
    if e==WebKit2.LoadEvent.FINISHED and LATE: GLib.timeout_add(2500,lambda:(v.set_zoom_level(z),False)[1])
    if e==WebKit2.LoadEvent.FINISHED: GLib.timeout_add(5000,lambda:(js(INFO,lambda r:(print(z,r.to_string(),flush=True),go(0))),False)[1])
v.connect('load-changed',loaded); GLib.timeout_add_seconds(100,Gtk.main_quit); v.load_uri(url); Gtk.main()
