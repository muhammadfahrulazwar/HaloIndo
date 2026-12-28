"""v1.0 redesign: same-origin upgrade, responsive theme, functional jump buttons and PWA identity."""
import json,sys
from pathlib import Path
from playwright.sync_api import sync_playwright, expect
from audio_upgrade_support import serve_upgrade, cache_snapshot, save_lesson, download_unit

ROOT=Path(__file__).resolve().parents[1]
VERSION=json.loads((ROOT/'package.json').read_text())['version']
LEGACY=Path(sys.argv[1]).resolve()
directory=LEGACY
server,base=serve_upgrade(lambda:directory)
KEYS=['katanusa.progress.v1','haloindo.more.v1','haloindo.exams.v1','haloindo.audio.voice','haloindo.audio.rate']
def state(page):
    return page.evaluate('(keys)=>Object.fromEntries(keys.map(k=>[k,localStorage.getItem(k)]))',KEYS)
def route(page,path):
    page.goto(base+path)
    page.wait_for_timeout(100)
    page.locator('main h1').wait_for()
    assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'),path
    assert page.locator('nav [aria-current=page]').count()==1,path

try:
    with sync_playwright() as playwright:
        browser=playwright.chromium.launch(args=['--no-sandbox','--autoplay-policy=no-user-gesture-required'])
        context=browser.new_context(viewport={'width':390,'height':844},is_mobile=True,has_touch=True)
        context.add_init_script("""if ((location.protocol === 'http:' || location.protocol === 'https:') && !localStorage.getItem('haloindo.reader.v1')) localStorage.setItem('haloindo.reader.v1', JSON.stringify({version:1, mode:'full'}));""")
        page=context.new_page();errors=[]
        page.on('pageerror',lambda error:errors.append(str(error)))
        page.goto(base)
        page.get_by_role('heading',name='Learn Indonesian. Discover Indonesia.').wait_for()
        page.wait_for_function('!!navigator.serviceWorker.controller')
        save_lesson(page,'a1-01-01','Halo')
        page.locator('#audio-voice').select_option('omar')
        page.locator('#audio-rate').select_option('0.75')
        download_unit(page)
        audio_before=cache_snapshot(page)
        route(page,'#more/article/batik')
        page.locator('[data-save-article]').click()
        route(page,'#more/appearance')
        page.locator('input[name=more-theme][value=night]').check()
        page.locator('input[name=reading-size][value=large]').check()
        # Persist a real completed exam and an untouched active attempt.
        route(page,'#exam/A1')
        page.locator('[data-exam-start]').click()
        page.locator('#level-exam').wait_for()
        answers=page.evaluate("async()=> (await import('./src/exam-bank.js?v=0.10.0')).examFor('A1').questions.map(q=>q.answer)")
        for i,n in enumerate(answers):page.locator(f'input[name=exam-{i}][value="{n}"]').check()
        page.get_by_role('button',name='Submit exam').click()
        page.locator('#exam-writing').fill('Saya suka belajar.')
        page.get_by_role('button',name='Save self-assessment').click()
        page.get_by_text('Self-assessment saved on this device.').wait_for()
        route(page,'#exam/B1')
        page.locator('[data-exam-start]').click()
        page.locator('#level-exam').wait_for()
        page.locator('input[name=exam-0]').first.check()
        before=state(page)
        assert all(before[k] for k in KEYS)
        directory=ROOT
        page.reload()
        page.wait_for_function("version => document.querySelector('script[type=module]').src.includes('v='+version)",arg=VERSION)
        page.wait_for_url('**/#exam/BIPA3/take')
        page.locator('#level-exam').wait_for()
        page.wait_for_function("async version => (await caches.keys()).includes('haloindo-v'+version) && !(await caches.keys()).includes('haloindo-v0.10.0') && !!navigator.serviceWorker.controller",arg=VERSION)
        assert state(page)==before
        assert cache_snapshot(page)==audio_before
        assert page.locator('html').get_attribute('data-theme')=='night'
        assert page.locator('html').get_attribute('data-reading-size')=='large'
        assert page.locator('input[name=exam-0]').first.is_checked()
        route(page,'#exam/BIPA1')
        page.get_by_text('100% · Passed').wait_for()
        route(page,'#more/saved')
        page.get_by_role('link',name='Batik: stories in cloth',exact=False).wait_for()
        route(page,'#lesson/bipa1-01-01')
        expect(page.locator('[data-card="Halo"]')).to_have_attribute('aria-pressed','true')
        page.get_by_role('button',name='Notes',exact=True).click()
        page.wait_for_function("document.activeElement.id==='lesson-notes'")
        page.get_by_role('button',name='Vocabulary',exact=True).click()
        page.wait_for_function("document.activeElement.id==='lesson-vocabulary'")
        # All major pages remain available at narrow mobile and desktop widths.
        routes=['#home','#course/BIPA1','#course/BIPA6','#lesson/bipa1-01-01','#lesson/bipa6-01-01','#cards','#progress','#exam/BIPA1','#exam/BIPA3/take','#more','#more/explore','#more/category/history','#more/article/batik','#more/quiz','#more/slang','#more/language','#more/audio','#more/appearance','#more/offline','#more/settings','#more/sources','#more/about']
        for width,height in [(320,740),(390,844),(768,1024),(1280,900)]:
            page.set_viewport_size({'width':width,'height':height})
            for path in routes:
                route(page,path)
                assert page.locator('nav a').count()==5
                assert page.locator('.brand-word').inner_text()=='HaloIndo.'
                assert page.locator('.brand-mark').evaluate('el=>el.complete && el.naturalWidth===192')
                if width<=720:
                    assert page.locator('nav a').first.bounding_box()['height']>=48
        # Dark and light are both real opt-in themes.
        route(page,'#more/appearance')
        page.locator('input[name=more-theme][value=classic]').check()
        assert page.locator('html').get_attribute('data-theme')=='classic'
        page.locator('input[name=reading-size][value=standard]').check()
        page.set_viewport_size({'width':390,'height':844})
        for path in routes:route(page,path)
        route(page,'#home')
        assert page.locator('.path-stage').count()==3
        assert page.locator('.level-card').count()==7
        assert page.locator('.study-card .primary').count()==1
        assert page.locator('.study-card .primary').bounding_box()['y']+page.locator('.study-card .primary').bounding_box()['height']<page.locator('nav').bounding_box()['y']
        assert page.locator('nav a[href="#cards"]').get_attribute('href')=='#cards'
        assert page.locator('.j-link').get_attribute('href')=='#more/explore'
        assert page.locator('.j-place img').first.get_attribute('src').endswith('scene1.webp')
        route(page,'#progress')
        assert page.locator('.level-breakdown-list>a').count()==7
        for width in (320, 360, 384, 390):
            page.set_viewport_size({"width":width,"height":844})
            assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
            assert page.locator(".level-breakdown-list>a>strong").evaluate_all("""labels =>
                labels.length === 7 && labels.every(label => {
                    const range = document.createRange();
                    range.selectNodeContents(label);
                    return range.getClientRects().length === 1 && label.scrollWidth <= label.clientWidth;
                })"""), width
        route(page,'#cards')
        page.locator('[data-flip]').click()
        assert page.locator('.card-face [lang=en]').count()==1
        page.locator('[data-flip]').click()
        route(page,'#home')
        page.wait_for_function("document.querySelector('.j-place img').complete && document.querySelector('.j-place img').naturalWidth>0")
        page.wait_for_function("document.fonts.check('400 16px Halo Sans')")
        page.get_by_role('link',name='Explanation language: English').click()
        page.get_by_role('heading',name='Language',exact=True).wait_for()
        route(page,'#more')
        page.wait_for_function("document.querySelector('.more-hero-photo img').complete && document.querySelector('.more-hero-photo img').naturalWidth>0")
        assert page.locator('.more-hero-photo img').get_attribute('src').endswith('scene2.webp')
        manifest=page.evaluate("async()=>await (await fetch('manifest.webmanifest')).json()")
        assert [i['sizes'] for i in manifest['icons']]==['192x192','512x512','512x512']
        assert manifest['name']=='HaloIndo' and manifest['short_name']=='HaloIndo'
        assert manifest['icons'][-1]['purpose']=='maskable'
        # Reuse previously downloaded audio and logo with the network disabled.
        context.set_offline(True)
        route(page,'#home')
        page.reload()
        page.wait_for_function("document.querySelector('.j-place img')?.complete && document.querySelector('.j-place img')?.naturalWidth>0 && document.fonts.check('400 16px Halo Sans')")
        route(page,'#lesson/bipa1-01-01')
        page.reload()
        page.locator('[data-lesson-id="bipa1-01-01"]').wait_for()
        page.locator('[data-speak]').first.click()
        page.wait_for_function("document.querySelector('#audio-status').textContent.includes('Playing') || document.querySelector('#audio-status').textContent==='Finished.'")
        assert page.locator('.brand-mark').evaluate('el=>el.complete && el.naturalWidth===192')
        context.set_offline(False)
        assert not errors,errors
        print('PASS v0.10.0 migration: progress, flashcards, saved articles, exam history/active timer, theme, voice, speed and audio bytes preserved')
        print('PASS 22 routes × 4 widths in dark mode, 22 light mobile routes, section jumps, mobile primary action, level breakdown, flashcard reveal and PWA offline')
        # Screenshots are review artifacts, not new production assets.
        shots=ROOT/'redesign-screenshots';shots.mkdir(exist_ok=True)
        for w,h in [(390,844),(1280,900)]:
            page.set_viewport_size({'width':w,'height':h})
            for name,path in [('overview','#home'),('course','#course/BIPA1'),('lesson','#lesson/bipa1-01-01'),('vocabulary','#cards'),('progress','#progress'),('exam','#exam/BIPA1'),('more','#more'),('explore','#more/explore')]:
                route(page,path)
                page.screenshot(path=str(shots/f'{w}-{name}.png'),full_page=False)
            route(page,'#home')
            page.locator('.path-section summary').click(); page.locator('.path-section').scroll_into_view_if_needed()
            page.screenshot(path=str(shots/f'{w}-path.png'),full_page=False)
            route(page,'#more/appearance')
            page.locator('input[name=more-theme][value=night]').check()
            route(page,'#home')
            page.screenshot(path=str(shots/f'{w}-dark.png'),full_page=False)
            route(page,'#more/appearance')
            page.locator('input[name=more-theme][value=classic]').check()
        browser.close()
finally:server.shutdown()
