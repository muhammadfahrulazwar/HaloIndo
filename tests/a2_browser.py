"""BIPA2 real browser smoke: navigation, quizzes, retained BIPA1 progress, both voices and offline audio."""
from pathlib import Path
import functools
import http.server
import json
import threading
from playwright.sync_api import sync_playwright, expect

ROOT=Path(__file__).resolve().parents[1]
FULL=(ROOT/"docs/A2_AUDIO_BUILD.json").is_file()
class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*args): pass
server=http.server.ThreadingHTTPServer(("127.0.0.1",0),functools.partial(Quiet,directory=ROOT.parent))
threading.Thread(target=server.serve_forever,daemon=True).start()
base=f"http://127.0.0.1:{server.server_port}/{ROOT.name}/"
try:
    with sync_playwright() as p:
        browser=p.chromium.launch(headless=True,args=["--no-sandbox","--autoplay-policy=no-user-gesture-required"])
        ctx=browser.new_context(viewport={"width":360,"height":800},is_mobile=True,has_touch=True)
        ctx.add_init_script("""if ((location.protocol === 'http:' || location.protocol === 'https:') && !localStorage.getItem('haloindo.reader.v1')) localStorage.setItem('haloindo.reader.v1', JSON.stringify({version:1, mode:'full'}));""")
        page=ctx.new_page();errors=[];page.on("pageerror",lambda error:errors.append(str(error)))
        page.add_init_script("""const NativeAudio=window.Audio;window.Audio=function(...args){const a=new NativeAudio(...args);window.testPlayer=a;return a;};
        if(!localStorage.getItem('katanusa.progress.v1'))localStorage.setItem('katanusa.progress.v1',JSON.stringify({version:1,completed:{'a1-01-01':100},cards:{Halo:true}}));""")
        page.goto(base)
        page.locator('.path-section summary').click()
        page.locator('.level-card[href="#course/BIPA2"]').get_by_text("Available",exact=True).wait_for()
        assert page.locator('.level-card.active[href="#course/BIPA1"]').count()==1
        page.locator('.level-card[href="#course/BIPA2"]').click()
        page.get_by_role("heading",name="BIPA 2 · Basic 2 · Dasar").wait_for()
        assert page.locator(".unit.ready").count()==11
        assert page.locator(".lesson-row").count()==44
        for unit in range(1,12):
            for idx in range(1,5):
                lesson=f"bipa2-{unit:02}-{idx:02}"
                page.goto(base+"#lesson/"+lesson)
                page.locator(f'[data-lesson-id="{lesson}"]').wait_for()
                page.get_by_role("heading",name="Speak or write",exact=True).wait_for()
                assert page.locator(".utterance").count()==4
                assert page.locator(".question").count()==4
                assert page.evaluate("document.documentElement.scrollWidth <= innerWidth"),lesson
                assert page.locator("[data-download-level]").get_attribute("data-download-level")=="BIPA2"
        print("PASS all 44 BIPA2 lesson routes at 360px: dialog, 4 quiz questions, practice task and no horizontal overflow")
        page.goto(base+"#lesson/bipa2-01-01")
        page.get_by_role("heading",name="A busy weekday").wait_for()
        page.locator('[data-card="Biasanya"]').click()
        for i,j in enumerate([2,0,0,0]):page.locator(f'input[name=q{i}][value="{j}"]').check()
        page.get_by_role('button',name='Check answers').click()
        expect(page.locator('#quiz-result')).to_contain_text('50%')
        page.locator('input[name=q2][value="1"]').check()
        page.get_by_role('button',name='Check answers').click()
        expect(page.locator('#quiz-result')).to_contain_text('75%')
        page.locator('nav a[data-view="progress"]').click()
        page.get_by_role("heading",name="BIPA 1 · Basic 1 · Pemula course").wait_for()
        page.get_by_role("heading",name="BIPA 2 · Basic 2 · Dasar course").wait_for()
        page.locator(".progress-detail > summary").nth(1).click()
        assert "75%" in page.locator('.lesson-list').filter(has_text="A busy weekday").first.inner_text()
        assert page.evaluate("JSON.parse(localStorage.getItem('katanusa.progress.v1')).completed['bipa1-01-01']")==100
        assert page.evaluate("JSON.parse(localStorage.getItem('katanusa.progress.v1')).cards.Halo")
        print("PASS BIPA1 progress and flashcards preserved; BIPA2 scoring 50%/75%, independent progress and saved vocabulary")
        page.goto(base+"#lesson/bipa2-01-01")
        page.evaluate("navigator.serviceWorker.ready.then(()=>true)")
        page.reload();page.wait_for_function("!!navigator.serviceWorker.controller")
        if FULL:
            btn=page.locator(".utterance .audio-btn").first
            btn.click();page.wait_for_function("document.querySelector('#audio-status').textContent.includes('Playing Nina')")
            page.wait_for_function("window.testPlayer.currentTime>0")
            btn.click();page.locator("#audio-voice").select_option("omar");page.locator("#audio-rate").select_option("0.75")
            btn.click();page.wait_for_function("document.querySelector('#audio-status').textContent.includes('Playing Omar')")
            assert page.evaluate("window.testPlayer.playbackRate")==0.75
            btn.click()
            page.locator("[data-download-unit]").click()
            page.get_by_text("Unit audio available offline.",exact=True).wait_for(timeout=120000)
            page.wait_for_function("document.querySelector('[data-download-unit]').disabled")
            count=page.evaluate("caches.open('haloindo-audio-v1').then(c=>c.keys()).then(k=>k.length)")
            expected=page.evaluate("""async()=>{const {unitClips}=await import('./src/audio.js');const {lessonsForUnit}=await import('./src/curriculum.js');return unitClips(lessonsForUnit('BIPA2',0)).length}""")
            assert count==expected,(count,expected)
            assert page.evaluate("caches.open('haloindo-audio-v1').then(c=>c.keys()).then(k=>k.some(r=>r.url.includes('/audio/a1/')))")
            assert page.evaluate("caches.open('haloindo-audio-v1').then(c=>c.keys()).then(k=>k.some(r=>r.url.includes('/audio/a2/')))")
            ctx.set_offline(True);page.reload()
            page.locator(".utterance .audio-btn").nth(2).click()
            page.wait_for_function("document.querySelector('#audio-status').textContent.includes('Playing Omar')")
            page.wait_for_function("window.testPlayer.currentTime>0")
            page.locator('nav a[data-view="cards"]').click()
            page.get_by_role("heading",name="Your vocabulary").wait_for()
            if not page.locator('[data-speak="Biasanya"]').count():
                page.get_by_role("button",name="Next").click()
            page.locator('[data-speak="Biasanya"]').click()
            page.wait_for_function("document.querySelector('#audio-status').textContent.includes('Playing Omar')")
            print(f"PASS BIPA2 actual MP3 playback, both voices, slow speed, {count} exact unit clips (including BIPA1 reuse), offline playback and flashcard")
        else:
            assert page.locator("[data-download-unit]").is_disabled()
            print("PASS source-only build indicates incomplete BIPA2 audio; no false offline-ready status")
        assert not errors,errors
        browser.close()
finally:
    server.shutdown()
