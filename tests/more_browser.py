"""More navigation, culture guide and same-origin v0.8.0 migration."""
import json
from pathlib import Path
import sys
from playwright.sync_api import sync_playwright
from audio_upgrade_support import serve_upgrade, cache_snapshot, download_unit, save_lesson

ROOT = Path(__file__).resolve().parents[1]
LEGACY = Path(sys.argv[1]).resolve() if len(sys.argv)>1 else ROOT
VERSION = json.loads((ROOT / 'package.json').read_text())['version']
directory = LEGACY
server, base = serve_upgrade(lambda: directory)
try:
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(args=['--no-sandbox'])
        context = browser.new_context(viewport={'width':360,'height':800},is_mobile=True,has_touch=True,accept_downloads=True)
        context.add_init_script("""if ((location.protocol === 'http:' || location.protocol === 'https:') && !localStorage.getItem('haloindo.reader.v1')) localStorage.setItem('haloindo.reader.v1', JSON.stringify({version:1, mode:'full'}));""")
        page = context.new_page()
        errors = []
        page.on('pageerror',lambda err: errors.append(str(err)))
        page.goto(base)
        heading='Selamat datang!' if LEGACY==ROOT else 'Learn Indonesian. Discover Indonesia.'
        page.get_by_role('heading',name=heading).wait_for()
        page.evaluate('navigator.serviceWorker.ready.then(()=>true)')
        page.wait_for_function('!!navigator.serviceWorker.controller')
        save_lesson(page,'bipa1-01-01' if LEGACY==ROOT else 'a1-01-01','Halo')
        page.locator('#audio-voice').select_option('omar')
        page.locator('#audio-rate').select_option('0.75')
        download_unit(page)
        before=cache_snapshot(page)
        state=page.evaluate("localStorage.getItem('katanusa.progress.v1')")
        directory=ROOT
        page.reload()
        page.locator('nav [data-view=more]').wait_for()
        page.wait_for_function("""async version => (await caches.keys()).includes('haloindo-v'+version)
          && (version==='0.8.0' || !(await caches.keys()).includes('haloindo-v0.8.0'))""",arg=VERSION)
        assert page.evaluate("localStorage.getItem('katanusa.progress.v1')")==state
        assert cache_snapshot(page)==before
        assert page.locator('nav a').count()==5
        page.locator('nav [data-view=more]').click()
        page.get_by_role('heading',name='More',exact=True).wait_for()
        assert page.locator('nav [data-view=more]').get_attribute('aria-current')=='page'
        ids=page.evaluate("""async version=>(await import('./src/indonesia.js?v='+version)).articles.map(a=>a.id)""",arg=VERSION)
        assert len(ids)>=20
        assert page.locator('#culture-query').count()==0
        assert page.get_by_role('link',name='Explore Indonesia →').count()==1
        page.get_by_role('link',name='Explore Indonesia →').click()
        page.get_by_role('heading',name='Explore Indonesia',exact=True).wait_for()
        assert page.locator('.culture-tile img').count()>=10
        assert page.get_by_role('link',name='Cultural Quiz',exact=False).count()==1
        assert page.get_by_role('link',name='Indonesian Slang',exact=False).count()==1
        assert page.get_by_text('Survival Indonesian').count()==0
        page.locator('#culture-query').fill('batik')
        page.get_by_role('button',name='Search',exact=True).click()
        page.get_by_role('heading',name='Search Indonesia').wait_for()
        page.get_by_role('link',name='Batik: stories in cloth',exact=False).click()
        page.get_by_role('heading',name='Batik: stories in cloth',exact=True).wait_for()
        page.get_by_role('button',name='+ Save',exact=True).click()
        assert page.locator('[data-save-article]').get_attribute('aria-pressed')=='true'
        page.reload()
        assert page.locator('[data-save-article]').get_attribute('aria-pressed')=='true'
        page.goto(base+'#more/saved')
        page.get_by_role('link',name='Batik: stories in cloth',exact=False).wait_for()

        page.goto(base+'#more/quiz')
        answers=page.evaluate("""async version=>(await import('./src/indonesia.js?v='+version)).culturalQuiz.map(q=>q.answer)""",arg=VERSION)
        for i,n in enumerate(answers):
            page.locator(f'input[name=culture-{i}][value="{n}"]').check()
        page.get_by_role('button',name='Check answers').click()
        assert '100%' in page.locator('#culture-result').inner_text()
        assert page.locator('[data-explanation]:visible').count()==len(answers)
        page.get_by_role('button',name='Start over').click()
        assert page.locator('#culture-quiz input:checked').count()==0
        assert page.locator('[data-explanation]:visible').count()==0
        page.reload()
        assert '100%' in page.locator('.more-best').inner_text()
        assert page.evaluate("localStorage.getItem('katanusa.progress.v1')")==state

        page.goto(base+'#more/appearance')
        page.locator('input[name=more-theme][value=night]').check()
        page.locator('input[name=reading-size][value=large]').check()
        page.reload()
        assert page.locator('html').get_attribute('data-theme')=='night'
        assert page.locator('html').get_attribute('data-reading-size')=='large'
        page.goto(base+'#more/article/batik')
        assert page.locator('.culture-copy p').first.evaluate("el=>parseFloat(getComputedStyle(el).fontSize)")>16
        page.goto(base+'#more/appearance')
        page.locator('input[name=more-theme][value=classic]').check()
        page.locator('input[name=reading-size][value=standard]').check()
        page.goto(base+'#more/audio')
        assert page.locator('#audio-voice').input_value()=='omar'
        assert page.locator('#audio-rate').input_value()=='0.75'
        page.locator('#audio-voice').select_option('nina')
        page.locator('#audio-rate').select_option('1.25')
        page.goto(base+'#lesson/bipa1-01-01')
        assert page.locator('#audio-voice').input_value()=='nina'
        assert page.locator('#audio-rate').input_value()=='1.25'
        page.goto(base+'#more/language')
        assert page.locator('input[name=more-language][value=en]').is_checked()
        assert page.locator('input[name=more-language]').count()==10
        page.goto(base+'#more/settings')
        with page.expect_download() as saved:
            page.get_by_role('button',name='Export culture, preferences & exams').click()
        assert saved.value.suggested_filename=='haloindo-culture-preferences.json'
        payload=json.loads(Path(saved.value.path()).read_text())
        assert payload['culture']['bestQuiz']==100 and 'batik' in payload['culture']['saved']
        page.goto(base+'#more/offline')
        page.get_by_text('App content is available offline.',exact=True).wait_for()
        page.get_by_role('button',name='✓ Unit audio downloaded').wait_for()
        page.locator('#offline-level').select_option('BIPA6')
        page.wait_for_url('**/#more/offline/BIPA6/1')
        page.goto(base+'#more/offline/C2/1')
        page.wait_for_url('**/#more/offline/BIPA6/1')
        page.locator('#offline-unit').select_option('2')
        page.wait_for_url('**/#more/offline/BIPA6/2')
        page.locator('#download-status').get_by_text('clips saved',exact=False).wait_for()
        assert 'MB total' in page.locator('#download-status').inner_text()
        download_unit(page)
        assert len(cache_snapshot(page))>len(before)
        print('PASS v0.8.0 upgrade, course data/audio preservation, search, bookmarks, quiz, appearance, audio preferences, export and offline downloads')

        categories=page.evaluate("""async version=>(await import('./src/indonesia.js?v='+version)).categories.map(c=>c.id)""",arg=VERSION)
        routes=['','#more/saved','#more/quiz','#more/explore','#more/language','#more/slang','#more/settings','#more/audio','#more/appearance','#more/offline','#more/about','#more/feedback','#more/sources','#more/search/batik']+['#more/category/'+c for c in categories]+['#more/article/'+i for i in ids]
        for width in (320,360,390):
            page.set_viewport_size({'width':width,'height':800})
            for slug in routes:
                page.goto(base+(slug or '#more'))
                page.locator('main h1').wait_for()
                assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'),(width,slug)
                assert page.locator('nav a').last.bounding_box()['x']+page.locator('nav a').last.bounding_box()['width']<=width+1,(width,slug)
        context.set_offline(True)
        page.goto(base+'#more/article/batik');page.reload()
        page.get_by_role('heading',name='Batik: stories in cloth',exact=True).wait_for()
        page.goto(base+'#more/quiz')
        assert page.locator('.question').count()==len(answers)
        assert page.evaluate("localStorage.getItem('katanusa.progress.v1')")==state
        context.set_offline(False)
        desktop=browser.new_context(viewport={'width':1280,'height':850})
        dp=desktop.new_page();dp.goto(base+'#more')
        dp.get_by_role('heading',name='More',exact=True).wait_for()
        for slug in routes:
            dp.goto(base+(slug or '#more'))
            dp.locator('main h1').wait_for()
            assert dp.evaluate('document.documentElement.scrollWidth <= innerWidth'),slug
        assert not errors,errors
        print(f'PASS {len(routes)} routes at 320, 360, 390 and 1280 px; culture offline after reload')
        browser.close()
finally:
    server.shutdown()
