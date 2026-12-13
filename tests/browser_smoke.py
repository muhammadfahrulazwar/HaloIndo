"""Optional smoke suite: Python Playwright + installed Chromium. Run from repository root."""
from pathlib import Path
import http.server, threading, functools, tempfile, shutil
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[1]
class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*args): pass
server = http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=ROOT))
threading.Thread(target=server.serve_forever,daemon=True).start()
base=f'http://127.0.0.1:{server.server_port}/'
try:
    with sync_playwright() as p:
        browser=p.chromium.launch(headless=True,args=['--no-sandbox'])
        ctx=browser.new_context(viewport={'width':1280,'height':850})
        ctx.add_init_script("""if ((location.protocol === 'http:' || location.protocol === 'https:') && !localStorage.getItem('haloindo.reader.v1')) localStorage.setItem('haloindo.reader.v1', JSON.stringify({version:1, mode:'full'}));""")
        page=ctx.new_page(); errors=[];page.on('pageerror',lambda error: errors.append(str(error)))
        page.goto(base);page.get_by_role('heading',name='Selamat datang!').wait_for()
        assert page.locator('.level-card').count()==6
        assert page.title()=='HaloIndo — Learn Indonesian'
        assert page.get_by_role('link', name='HaloIndo home').is_visible()
        page.get_by_role('link',name='Start lesson').click();page.get_by_role('heading',name='Hello!',exact=True).wait_for()
        page.locator('[data-card="Halo"]').click(); assert page.locator('[data-card="Halo"]').get_attribute('aria-pressed')=='true'
        for i,j in enumerate([0,0,2]): page.locator(f'input[name=q{i}][value="{j}"]').check()
        page.get_by_role('button',name='Check answers').click();assert '67%' in page.locator('#quiz-result').inner_text()
        page.locator('input[name=q0][value="1"]').check();page.get_by_role('button',name='Check answers').click();assert '100%' in page.locator('#quiz-result').inner_text()
        page.get_by_role('link',name='Next lesson').click();page.get_by_role('heading',name='My name is…',exact=True).wait_for()
        page.locator('nav a[data-view="cards"]').click();page.get_by_text('Halo',exact=True).wait_for();page.get_by_role('button',name='Reveal meaning').click();page.get_by_text('Hello',exact=True).wait_for()
        page.locator('nav a[data-view="progress"]').click();page.locator('.progress-detail > summary').first.click();assert '100%' in page.locator('.lesson-list').first.inner_text();page.reload();page.locator('.progress-detail > summary').first.click();assert '100%' in page.locator('.lesson-list').first.inner_text();assert page.evaluate("JSON.parse(localStorage.getItem('katanusa.progress.v1')).completed['a1-01-01']")==100
        with page.expect_download() as download:page.get_by_role('button',name='Export progress').click()
        assert download.value.suggested_filename=='haloindo-progress.json'
        page.goto(base+'#course/A1/02');page.get_by_role('heading',name='A1 · Beginner').wait_for();assert page.locator('.unit.ready').count()==10;assert page.locator('.lesson-row').count()==40;page.get_by_role('link',name='1. Counting to ten').click();page.get_by_role('heading',name='Counting to ten').wait_for();assert 'Numbers and prices' in page.locator('.breadcrumbs').inner_text();page.goto(base+'#lesson/a1-10-04');page.get_by_role('heading',name='Review: an everyday trip').wait_for();page.goto(base+'#course/C2');page.get_by_role('heading',name='C2 · Proficient').wait_for();assert page.locator('.unit.ready').count()==10;assert page.locator('.lesson-row').count()==40
        # Make sure SW is active and subsequent navigation is cached when offline.
        page.evaluate('navigator.serviceWorker.ready.then(()=>true)');page.reload();page.wait_for_function('!!navigator.serviceWorker.controller');ctx.set_offline(True);page.goto(base+'#lesson/a1-01-03');page.reload();page.get_by_role('heading',name='Where are you from?',exact=True).wait_for();ctx.set_offline(False)
        assert not errors,errors
        print('PASS desktop lesson, quiz, cards, progress, export, C2 roadmap, offline')
        mobile=browser.new_context(viewport={'width':390,'height':844},is_mobile=True,device_scale_factor=2,has_touch=True);mp=mobile.new_page();mp.goto(base)
        for route in ['#home','#course/A1','#course/C2','#lesson/a1-01-01','#cards','#progress']:
            mp.goto(base+route);mp.wait_for_timeout(150);assert mp.evaluate('document.documentElement.scrollWidth <= innerWidth'),route
        mp.screenshot(path='/tmp/haloindo-mobile.png',full_page=True)
        print('PASS 6 mobile routes: no horizontal overflow')
        browser.close()
finally:server.shutdown()
