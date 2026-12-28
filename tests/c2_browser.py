"""Exercise C2 and the v0.7.0 production upgrade on one mobile Chromium origin."""
import json
from pathlib import Path
import sys

from playwright.sync_api import sync_playwright

from audio_upgrade_support import cache_snapshot, download_unit, play, save_lesson, serve_upgrade

ROOT = Path(__file__).resolve().parents[1]
LEGACY = Path(sys.argv[1]).resolve()
VERSION = json.loads((ROOT / "package.json").read_text())["version"]
assert "haloindo-v0.7.0" in (LEGACY / "sw.js").read_text()
assert (ROOT / "docs/C2_AUDIO_BUILD.json").is_file(), "C2 offline tests require the published recordings"
directory = LEGACY
server, base = serve_upgrade(lambda: directory)

try:
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(args=["--no-sandbox", "--autoplay-policy=no-user-gesture-required"])
        context = browser.new_context(viewport={"width": 360, "height": 800}, is_mobile=True, has_touch=True)
        context.add_init_script("""if ((location.protocol === 'http:' || location.protocol === 'https:') && !localStorage.getItem('haloindo.reader.v1')) localStorage.setItem('haloindo.reader.v1', JSON.stringify({version:1, mode:'full'}));""")
        context.add_init_script("""const NativeAudio = window.Audio;
          window.Audio = function (...args) { window.testPlayer = new NativeAudio(...args); return window.testPlayer; };
          speechSynthesis.speak = () => { throw new Error('Unexpected browser speech fallback'); };
        """)
        page = context.new_page()
        errors = []
        page.on("pageerror", lambda error: errors.append(str(error)))
        page.on("console", lambda message: errors.append(message.text) if message.type == "error" else None)
        page.on("response", lambda response: errors.append(f"{response.status} {response.url}")
                if response.status >= 400 and response.url.startswith(base) else None)
        page.goto(base + "#course/C2")
        page.get_by_text("0 of 10 available", exact=True).wait_for()
        page.evaluate("navigator.serviceWorker.ready.then(() => true)")
        page.wait_for_function("!!navigator.serviceWorker.controller")

        legacy_cards = {"a1-01-01": "Halo", "a2-01-01": "Biasanya", "b1-01-01": "Awalnya", "b2-01-01": "Terkonfirmasi", "c1-01-01": "Keterlihatan"}
        for route, word in legacy_cards.items():
            save_lesson(page, route, word)
            download_unit(page)
        before = cache_snapshot(page)
        assert {path.split("/")[3] for path, _, _ in before} == {"a1", "a2", "b1", "b2", "c1"}
        old_state = page.evaluate("localStorage.getItem('katanusa.progress.v1')")

        old_tab = context.new_page()
        old_tab.goto(base + "#course/C2")
        old_tab.get_by_text("0 of 10 available", exact=True).wait_for()
        page.goto(base + "#course/C2")
        directory = ROOT
        page.reload()
        page.get_by_text("11 of 11 available", exact=True).wait_for()
        assert page.locator(".unit.ready").count() == 11
        assert page.locator(".lesson-row").count() == 44
        page.wait_for_function("""async version => {
            const keys = await caches.keys();
            return keys.includes('haloindo-v' + version) && !keys.includes('haloindo-v0.7.0') &&
                navigator.serviceWorker.controller?.state === 'activated';
        }""", arg=VERSION)
        old_tab.get_by_text("0 of 10 available", exact=True).wait_for()
        assert page.evaluate("localStorage.getItem('katanusa.progress.v1')") == old_state
        assert cache_snapshot(page) == before
        print(f"PASS v0.7.0 → v{VERSION}, C2 0/10 → BIPA 6 11/11 with old tab open and {len(before)} cached clips preserved")

        for unit in range(1, 12):
            for slot in range(1, 5):
                route = f"bipa6-{unit:02}-{slot:02}"
                page.goto(base + "#lesson/" + route)
                page.locator(f'[data-lesson-id="{route}"]').wait_for()
                page.get_by_role("heading", name="Speak or write", exact=True).wait_for()
                assert page.locator(".utterance").count() == 4
                assert page.locator(".word-row").count() == (6 if unit == 11 else 5)
                assert page.locator(".question").count() == 4
                assert page.evaluate("document.documentElement.scrollWidth <= innerWidth"), route
        print("PASS all 44 BIPA6 routes at 360 px")

        migrated_cards = [f"bipa{level}-01-01" for level in range(1, 6)]
        save_lesson(page, "bipa6-01-01", "Pangkal persoalan")
        state = page.evaluate("JSON.parse(localStorage.getItem('katanusa.progress.v1'))")
        assert state["completed"] == {route: 100 for route in (*migrated_cards, "bipa6-01-01")}
        assert state["cards"] == {word: True for word in (*legacy_cards.values(), "Pangkal persoalan")}
        dialogue = page.locator(".utterance .audio-btn")
        play(page, dialogue.first, "Nina")
        play(page, dialogue.nth(1), "Omar")
        page.locator("#audio-voice").select_option("omar")
        page.locator("#audio-rate").select_option("0.75")
        play(page, page.locator(".word-row .audio-btn").first, "Omar", 0.75)
        download_unit(page)
        expected = page.evaluate("""async version => {
            const {unitClips} = await import('./src/audio.js?v=' + version);
            const {lessonsForUnit} = await import('./src/curriculum.js?v=' + version);
            return unitClips(lessonsForUnit('BIPA6', 0)).map(clip => '/' + clip.path);
        }""", VERSION)
        assert {path for path, _, _ in cache_snapshot(page)} == {path for path, _, _ in before}.union(expected)

        context.set_offline(True)
        page.reload()
        play(page, dialogue.nth(2), "Omar", 0.75)
        page.goto(base + "#lesson/bipa5-01-01")
        play(page, dialogue.first, "Omar", 0.75)
        page.goto(base + "#cards")
        page.get_by_role("heading", name="Your vocabulary").wait_for()
        for _ in range(len(state["cards"])):
            card_audio = page.locator('[data-speak="Pangkal persoalan"]')
            if card_audio.count():
                break
            page.get_by_role("button", name="Next", exact=True).click()
        page.get_by_role("button", name="Reveal meaning").click()
        assert "Root of the problem" in page.locator(".card-face").inner_text()
        play(page, card_audio, "Omar", 0.75)
        assert not errors, errors
        print(f"PASS BIPA6 Nina/Omar playback, 75% speed, {len(expected)} unit clips, offline reload, saved vocabulary and retained BIPA5 playback")
        browser.close()
finally:
    server.shutdown()
