"""Upgrade an actual v0.3.0 installation in place, without clearing user data."""
from pathlib import Path
import http.server
import json
import threading
import sys
from playwright.sync_api import sync_playwright, expect

ROOT=Path(__file__).resolve().parents[1]
LEGACY=Path(sys.argv[1]).resolve()
VERSION=json.loads((ROOT/'package.json').read_text())['version']
assert "haloindo-v0.3.0" in (LEGACY/"sw.js").read_text()
current=[LEGACY]
class Handler(http.server.SimpleHTTPRequestHandler):
    def __init__(self,*args,**kwargs):
        super().__init__(*args,directory=current[0],**kwargs)
    def log_message(self,*args):
        if current[0]==ROOT and (self.path.startswith('/src/') or self.path in ('/','/sw.js','/index.html')):
            print(args[0] % args[1:],flush=True)
    def send_head(self):
        # File mtimes on the two Actions checkouts are not deployment versions:
        # the older checkout is made *later*. Do not let Python's mtime-only
        # conditional GET return a false 304 for the new release.
        if "If-Modified-Since" in self.headers:
            del self.headers["If-Modified-Since"]
        return super().send_head()
    def end_headers(self):
        self.send_header("Cache-Control","no-cache")
        super().end_headers()

server=http.server.ThreadingHTTPServer(("127.0.0.1",0),Handler)
threading.Thread(target=server.serve_forever,daemon=True).start()
base=f"http://127.0.0.1:{server.server_port}/"
try:
    with sync_playwright() as p:
        browser=p.chromium.launch(headless=True,args=["--no-sandbox","--autoplay-policy=no-user-gesture-required"])
        ctx=browser.new_context(viewport={"width":360,"height":800},is_mobile=True,has_touch=True)
        ctx.add_init_script("""if ((location.protocol === 'http:' || location.protocol === 'https:') && !localStorage.getItem('haloindo.reader.v1')) localStorage.setItem('haloindo.reader.v1', JSON.stringify({version:1, mode:'full'}));""")
        page=ctx.new_page()
        errors=[];page.on("pageerror",lambda error:errors.append(str(error)))
        page.goto(base+"#course/A2")
        page.get_by_text("0 of 10 available",exact=True).wait_for()
        page.evaluate("navigator.serviceWorker.ready.then(()=>true)")
        page.reload()
        page.wait_for_function("!!navigator.serviceWorker.controller")
        assert page.evaluate("caches.keys().then(k=>k.includes('haloindo-v0.3.0'))")
        # Save genuine progress via the old UI, and download a real A1 unit.
        page.goto(base+"#lesson/a1-01-01")
        page.locator('[data-card="Halo"]').click()
        for i,j in enumerate([1,0,2]):page.locator(f'input[name=q{i}][value="{j}"]').check()
        page.get_by_role('button',name='Check answers').click()
        expect(page.locator('#quiz-result')).to_contain_text('100%')
        page.locator('[data-download-unit]').click()
        page.wait_for_function("document.querySelector('[data-download-unit]').disabled && document.body.innerText.includes('Unit audio available offline.')",timeout=60000)
        before=page.evaluate("""async()=>{const c=await caches.open('haloindo-audio-v1');const entries=await c.keys();return (await Promise.all(entries.map(async r=>[r.url,(await (await c.match(r)).arrayBuffer()).byteLength]))).sort((a,b)=>a[0].localeCompare(b[0]));}""")
        assert before and all('/assets/audio/a1/' in path and size>0 for path,size in before)
        # Keep another v0.3.0 tab open so activation cannot depend on closing tabs.
        old=ctx.new_page();old.goto(base+"#course/A2")
        old.get_by_text("0 of 10 available",exact=True).wait_for()
        current[0]=ROOT
        page.goto(base+"#course/BIPA2")
        page.reload()
        try:
            page.get_by_text("11 of 11 available",exact=True).wait_for(timeout=10000)
        except Exception:
            print("Upgrade diagnostics:",page.url,page.locator("script[type=module]").get_attribute("src"),page.locator("main").inner_text()[:400],errors,flush=True)
            raise
        assert page.locator(".unit.ready").count()==11
        assert page.locator(".lesson-row").count()==44
        page.wait_for_function("""async version=>{
            const controller=navigator.serviceWorker.controller;
            if(controller?.state!=='activated')return false;
            const actual=await new Promise(resolve=>{
                const channel=new MessageChannel();
                const timer=setTimeout(()=>{channel.port1.close();resolve(null)},200);
                channel.port1.onmessage=event=>{clearTimeout(timer);channel.port1.close();resolve(event.data)};
                controller.postMessage('shell-version',[channel.port2]);
            });
            const keys=await caches.keys();
            return actual==='haloindo-v'+version&&!keys.includes('haloindo-v0.3.0');
        }""",arg=VERSION)
        assert page.evaluate("JSON.parse(localStorage.getItem('katanusa.progress.v1')).completed['a1-01-01']")==100
        assert page.evaluate("JSON.parse(localStorage.getItem('katanusa.progress.v1')).cards.Halo")
        after=page.evaluate("""async()=>{const c=await caches.open('haloindo-audio-v1');const entries=await c.keys();return (await Promise.all(entries.map(async r=>[r.url,(await (await c.match(r)).arrayBuffer()).byteLength]))).sort((a,b)=>a[0].localeCompare(b[0]));}""")
        assert before==after
        # The updated course and preserved progress must work without network.
        assert page.evaluate("""async version=>{
            const index=new URL('index.html',navigator.serviceWorker.controller.scriptURL);
            const response=await caches.match(index.href,{cacheName:'haloindo-v'+version});
            return Boolean(response && (await response.text()).includes('src/app.js?v='+version));
        }""", VERSION)
        ctx.set_offline(True);page.reload()
        page.get_by_text("11 of 11 available",exact=True).wait_for()
        page.goto(base+"#lesson/a2-01-01")
        page.wait_for_url("**/#lesson/bipa2-01-01")
        page.get_by_role("heading",name="A busy weekday").wait_for()
        page.goto(base+"#lesson/bipa1-01-01")
        expect(page.locator(".lesson-heading")).to_contain_text("Completed")
        page.locator('[data-download-unit]').wait_for()
        page.wait_for_function("document.body.innerText.includes('Unit audio available offline.')")
        assert not errors,errors
        print(f"PASS real v0.3.0 → v{VERSION} mobile upgrade with legacy tab open; BIPA2 11/11 units, 44 lessons, progress, flashcards and {len(before)} downloaded BIPA1 clips preserved offline")
        browser.close()
finally:server.shutdown()
