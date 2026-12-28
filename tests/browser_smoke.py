"""Optional smoke suite: Python Playwright + installed Chromium. Run from repository root."""
from pathlib import Path
import http.server, threading, functools, tempfile, shutil
from playwright.sync_api import sync_playwright, expect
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
        assert page.locator('.level-card').count()==7
        assert page.title()=='HaloIndo — Learn Indonesian'
        assert page.get_by_role('link', name='HaloIndo home').is_visible()
        page.get_by_role('link',name='Start lesson').click();page.get_by_role('heading',name='Hello!',exact=True).wait_for()
        page.locator('[data-card="Halo"]').click(); expect(page.locator('[data-card="Halo"]')).to_have_attribute('aria-pressed','true')
        for i,j in enumerate([0,0,2]): page.locator(f'input[name=q{i}][value="{j}"]').check()
        page.get_by_role('button',name='Check answers').click();expect(page.locator('#quiz-result')).to_contain_text('67%')
        page.locator('input[name=q0][value="1"]').check();page.get_by_role('button',name='Check answers').click();expect(page.locator('#quiz-result')).to_contain_text('100%')
        page.get_by_role('link',name='Next lesson').click();page.get_by_role('heading',name='My name is…',exact=True).wait_for()
        page.locator('nav a[data-view="cards"]').click();page.get_by_text('Halo',exact=True).wait_for();page.get_by_role('button',name='Reveal meaning').click();page.get_by_text('Hello',exact=True).wait_for()
        page.locator('nav a[data-view="progress"]').click();page.locator('.progress-detail > summary').first.click();assert '100%' in page.locator('.lesson-list').first.inner_text();page.reload();page.locator('.progress-detail > summary').first.click();assert '100%' in page.locator('.lesson-list').first.inner_text();assert page.evaluate("JSON.parse(localStorage.getItem('katanusa.progress.v1')).completed['bipa1-01-01']")==100
        with page.expect_download() as download:page.get_by_role('button',name='Export progress').click()
        assert download.value.suggested_filename=='haloindo-progress.json'
        page.goto(base+'#course/BIPA1/02');page.get_by_role('heading',name='BIPA 1 · Basic 1 · Pemula').wait_for();assert page.locator('.unit.ready').count()==11;assert page.locator('.lesson-row').count()==44;page.get_by_role('link',name='1. Counting to ten').click();page.get_by_role('heading',name='Counting to ten').wait_for();assert 'Numbers and prices' in page.locator('.breadcrumbs').inner_text();page.goto(base+'#lesson/bipa1-10-04');page.get_by_role('heading',name='Review: an everyday trip').wait_for();page.goto(base+'#course/BIPA6');page.get_by_role('heading',name='BIPA 6 · Advanced 2 · Mahir').wait_for();assert page.locator('.unit.ready').count()==11;assert page.locator('.lesson-row').count()==44
        # Make sure SW is active and subsequent navigation is cached when offline.
        page.evaluate('navigator.serviceWorker.ready.then(()=>true)');page.reload();page.wait_for_function('!!navigator.serviceWorker.controller');ctx.set_offline(True);page.goto(base+'#lesson/bipa1-01-03');page.reload();page.get_by_role('heading',name='Where are you from?',exact=True).wait_for();ctx.set_offline(False)
        assert not errors,errors
        print('PASS desktop lesson, quiz, cards, progress, export, BIPA6 roadmap, offline')
        mobile=browser.new_context(viewport={'width':390,'height':844},is_mobile=True,device_scale_factor=2,has_touch=True);mp=mobile.new_page();mp.goto(base)
        for route in ['#home','#course/BIPA1','#course/BIPA6','#lesson/bipa1-01-01','#cards','#progress']:
            mp.goto(base+route);mp.wait_for_timeout(150);assert mp.evaluate('document.documentElement.scrollWidth <= innerWidth'),route
        mp.screenshot(path='/tmp/haloindo-mobile.png',full_page=True)
        print('PASS 6 mobile routes: no horizontal overflow')
        # Two already-open views share storage but initialize independently.
        shared=browser.new_context(viewport={'width':390,'height':844},is_mobile=True,device_scale_factor=2,has_touch=True)
        a,z=shared.new_page(),shared.new_page()
        for view in (a,z):
            view.goto(base+'#lesson/bipa1-01-01')
            expect(view.locator('.lesson-title')).to_have_text('Hello!')
        assert a.evaluate('!!navigator.locks')
        a.locator('[data-jump="lesson-check"]').click()
        z.locator('[data-jump="lesson-vocabulary"]').click()
        word=z.locator('#lesson-vocabulary [data-card="Halo"]')
        for i,answer in enumerate([1,0,2]):
            a.locator(f'input[name=q{i}][value="{answer}"]').check()
        a.get_by_role('button',name='Check answers').click()
        expect(a.locator('#quiz-result')).to_contain_text('100%')
        word.click()
        expect(word).to_have_attribute('aria-pressed','true')
        key="JSON.parse(localStorage.getItem('katanusa.progress.v1'))"
        a.reload()
        expect(a.locator('.lesson-heading')).to_contain_text('Completed')
        day=a.evaluate("()=>{const d=new Date();return Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000}")
        activity={"day":day,"ids":["bipa1-01-01"],"streak":1}
        assert a.evaluate(key)=={**activity,'version':1,'completed':{'bipa1-01-01':100},'cards':{'Halo':True}}
        # A subsequent score must keep the best score and must not restore a removed word.
        word.click()
        expect(word).to_have_attribute('aria-pressed','false')
        a.locator('[data-jump="lesson-check"]').click()
        for i,answer in enumerate([0,0,2]):
            a.locator(f'input[name=q{i}][value="{answer}"]').check()
        a.get_by_role('button',name='Check answers').click()
        expect(a.locator('#quiz-result')).to_contain_text('67%')
        z.reload()
        expect(z.locator('.lesson-heading')).to_contain_text('Completed')
        assert z.evaluate(key)=={**activity,'version':1,'completed':{'bipa1-01-01':100},'cards':{}}
        print('PASS two open mobile tabs preserve best quiz score and saved/removed vocabulary')
        browser.close()
finally:server.shutdown()
