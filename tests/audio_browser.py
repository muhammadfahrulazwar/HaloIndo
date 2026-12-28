"""Test real MP3 playback, user controls, offline unit download, and saved flashcard playback."""
from pathlib import Path
import functools
import http.server
import threading
from playwright.sync_api import sync_playwright

ROOT=Path(__file__).resolve().parents[1]
class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*args): pass

# Serve under a repository prefix, as on GitHub Pages.
server=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=ROOT.parent))
threading.Thread(target=server.serve_forever,daemon=True).start()
base=f'http://127.0.0.1:{server.server_port}/{ROOT.name}/'
try:
    with sync_playwright() as p:
        browser=p.chromium.launch(headless=True,args=['--no-sandbox','--autoplay-policy=no-user-gesture-required'])
        ctx=browser.new_context(viewport={'width':390,'height':844},is_mobile=True,has_touch=True)
        ctx.add_init_script("""if ((location.protocol === 'http:' || location.protocol === 'https:') && !localStorage.getItem('haloindo.reader.v1')) localStorage.setItem('haloindo.reader.v1', JSON.stringify({version:1, mode:'full'}));""")
        page=ctx.new_page(); errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
        page.add_init_script("""const NativeAudio=window.Audio;window.Audio=function(...args){const a=new NativeAudio(...args);window.testPlayer=a;return a;};""")
        page.goto(base+'#lesson/bipa1-01-01')
        page.evaluate('navigator.serviceWorker.ready.then(()=>true)')
        page.reload();page.wait_for_function('!!navigator.serviceWorker.controller')
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
        # No audio fetched or cached at install.
        assert page.evaluate("caches.open('haloindo-audio-v1').then(c=>c.keys()).then(k=>k.length)") == 0
        first=page.locator('.utterance .audio-btn').first
        first.click()
        page.wait_for_function("document.querySelector('#audio-status').textContent.includes('Playing Nina')")
        page.wait_for_function('window.testPlayer.currentTime > 0',timeout=5000)
        first.click()
        assert first.get_attribute('aria-pressed')=='false'
        assert page.evaluate('window.testPlayer.paused')
        page.locator('#audio-voice').select_option('omar')
        page.locator('#audio-rate').select_option('0.75')
        first.click()
        page.wait_for_function("document.querySelector('#audio-status').textContent.includes('Playing Omar')")
        assert page.evaluate('window.testPlayer.playbackRate')==0.75
        first.click()
        page.locator('[data-download-unit]').click()
        page.get_by_text('Unit audio available offline.',exact=True).wait_for(timeout=120000)
        page.wait_for_function("document.querySelector('[data-download-unit]').disabled")
        count=page.evaluate("caches.open('haloindo-audio-v1').then(c=>c.keys()).then(k=>k.length)")
        assert 60<=count<=120,count
        # Reload and play a different clip while totally offline.
        ctx.set_offline(True)
        page.reload()
        page.wait_for_function('!!navigator.serviceWorker.controller')
        assert page.locator('#audio-voice').input_value()=='omar'
        assert page.locator('#audio-rate').input_value()=='0.75'
        page.locator('.utterance .audio-btn').nth(2).click()
        page.wait_for_function("document.querySelector('#audio-status').textContent.includes('Playing Omar')")
        page.wait_for_function('window.testPlayer.currentTime>0')
        page.locator('[data-card="Halo"]').click()
        page.locator('nav a[data-view="cards"]').click()
        page.locator('[data-speak="Halo"]').click()
        page.wait_for_function("document.querySelector('#audio-status').textContent.includes('Playing Omar')")
        page.wait_for_function('window.testPlayer.currentTime>0')
        assert not errors,errors
        print(f"PASS: real MP3 decode/play, voice and speed, stop, {count} downloaded clips, reload offline and saved flashcard playback")
        browser.close()
finally:server.shutdown()
