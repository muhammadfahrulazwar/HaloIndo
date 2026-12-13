"""Test a real same-origin mobile upgrade from the pinned production v0.4.1."""
import http.server
import json
import os
from pathlib import Path
import sys
import threading

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
LEGACY = Path(sys.argv[1]).resolve()
VERSION = json.loads((ROOT / "package.json").read_text())["version"]
FULL = (ROOT / "docs/B1_AUDIO_BUILD.json").is_file()
assert "haloindo-v0.4.1" in (LEGACY / "sw.js").read_text()
assert FULL or os.environ.get("REQUIRE_B1_AUDIO") != "1", "The B1 browser audio gate needs the verified manifest"
directory = LEGACY


class Handler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=directory, **kwargs)

    def send_head(self):
        # Different deployment roots can have the same filesystem mtime.
        if "If-Modified-Since" in self.headers:
            del self.headers["If-Modified-Since"]
        return super().send_head()

    def end_headers(self):
        self.send_header("Cache-Control", "no-cache")
        super().end_headers()

    def log_message(self, *_):
        pass


def cache_snapshot(page):
    return page.evaluate("""async () => {
        const cache = await caches.open('haloindo-audio-v1');
        const hashes = await Promise.all((await cache.keys()).map(async request => {
            const bytes = await (await cache.match(request)).arrayBuffer();
            const hash = Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', bytes)));
            return [new URL(request.url).pathname, bytes.byteLength, hash];
        }));
        return hashes.sort((left, right) => left[0].localeCompare(right[0]));
    }""")


def save_lesson(page, route, word):
    page.goto(base + "#lesson/" + route)
    page.locator(f'[data-lesson-id="{route}"]').wait_for()
    page.locator(f'[data-card="{word}"]').click()
    answers = page.evaluate("""async () => {
        const script = document.querySelector('script[type=module]').src;
        const app = new URL(script);
        const {lessonById} = await import(new URL('./curriculum.js' + app.search, app));
        return lessonById(location.hash.split('/')[1]).quiz.map(question => question.answer);
    }""")
    for index, answer in enumerate(answers):
        page.locator(f'input[name=q{index}][value="{answer}"]').check()
    page.get_by_role("button", name="Check answers").click()
    assert "100%" in page.locator("#quiz-result").inner_text()


def download_unit(page):
    page.locator("[data-download-unit]").click()
    page.get_by_text("Unit audio available offline.", exact=True).wait_for(timeout=90000)
    page.wait_for_function("document.querySelector('[data-download-unit]').disabled")


def play(page, button, voice, rate=1):
    button.click()
    page.wait_for_function("""expected =>
        document.querySelector('#audio-status').textContent.includes('Playing ' + expected) &&
        window.testPlayer.currentTime > 0 && !window.testPlayer.paused
    """, arg=voice)
    assert page.evaluate("window.testPlayer.src.startsWith('blob:')")
    assert page.evaluate("window.testPlayer.playbackRate") == rate
    button.click()


server = http.server.ThreadingHTTPServer(("127.0.0.1", 0), Handler)
threading.Thread(target=server.serve_forever, daemon=True).start()
base = f"http://127.0.0.1:{server.server_port}/"
try:
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(args=["--no-sandbox", "--autoplay-policy=no-user-gesture-required"])
        ctx = browser.new_context(viewport={"width": 360, "height": 800}, is_mobile=True, has_touch=True)
        ctx.add_init_script("""const NativeAudio = window.Audio;
          window.Audio = function (...args) { window.testPlayer = new NativeAudio(...args); return window.testPlayer; };
          speechSynthesis.speak = () => { throw new Error('Unexpected browser speech fallback'); };
        """)
        errors = []

        def monitor(page):
            page.on("pageerror", lambda error: errors.append(str(error)))
            page.on("console", lambda message: errors.append(message.text) if message.type == "error" else None)
            page.on("response", lambda response: errors.append(f"{response.status} {response.url}")
                    if response.status >= 400 and response.url.startswith(base) else None)

        ctx.on("page", monitor)
        page = ctx.new_page()
        page.goto(base + "#course/B1")
        page.get_by_text("0 of 12 available", exact=True).wait_for()
        page.evaluate("navigator.serviceWorker.ready.then(() => true)")
        page.wait_for_function("!!navigator.serviceWorker.controller")
        save_lesson(page, "a1-01-01", "Halo")
        download_unit(page)
        save_lesson(page, "a2-01-01", "Biasanya")
        download_unit(page)
        before = cache_snapshot(page)
        assert {path.split("/")[3] for path, _, _ in before} == {"a1", "a2"}
        progress_before = page.evaluate("localStorage.getItem('katanusa.progress.v1')")

        old = ctx.new_page()
        old.goto(base + "#course/B1")
        old.get_by_text("0 of 12 available", exact=True).wait_for()
        page.goto(base + "#course/B1")
        directory = ROOT
        page.reload()
        page.get_by_text("12 of 12 available", exact=True).wait_for()
        assert page.locator(".unit.ready").count() == 12
        assert page.locator(".lesson-row").count() == 48
        page.wait_for_function("""async version => {
            const keys = await caches.keys();
            return keys.includes('haloindo-v' + version) && !keys.includes('haloindo-v0.4.1') &&
                navigator.serviceWorker.controller?.state === 'activated';
        }""", arg=VERSION)
        assert not old.is_closed()
        old.get_by_text("0 of 12 available", exact=True).wait_for()
        assert page.evaluate("localStorage.getItem('katanusa.progress.v1')") == progress_before
        assert cache_snapshot(page) == before
        print(f"PASS v0.4.1 → v{VERSION}: B1 0/12 → 12/12, 48 lessons, old tab open, "
              f"A1/A2 progress and flashcards plus {len(before)} cached clips preserved byte-for-byte")

        for unit in range(1, 13):
            for slot in range(1, 5):
                route = f"b1-{unit:02}-{slot:02}"
                page.goto(base + "#lesson/" + route)
                page.locator(f'[data-lesson-id="{route}"]').wait_for()
                page.get_by_role("heading", name="Speak or write", exact=True).wait_for()
                assert page.locator(".utterance").count() >= 5
                assert page.locator(".word-row").count() == 5
                assert page.locator(".question").count() == 4
                assert page.locator("[data-download-level]").get_attribute("data-download-level") == "B1"
                assert page.evaluate("document.documentElement.scrollWidth <= innerWidth"), route
        print("PASS all 48 B1 lesson routes, practice, quizzes and no overflow at 360 px")

        save_lesson(page, "b1-01-01", "Awalnya")
        page.get_by_role("link", name="Next lesson →").click()
        page.locator('[data-lesson-id="b1-01-02"]').wait_for()
        page.goto(base + "#progress")
        for heading in ["A1 · Beginner course", "A2 · Elementary course", "B1 · Intermediate course"]:
            page.get_by_role("heading", name=heading).wait_for()
        assert page.evaluate("JSON.parse(localStorage.getItem('katanusa.progress.v1')).completed") == {
            "a1-01-01": 100, "a2-01-01": 100, "b1-01-01": 100,
        }

        page.goto(base + "#lesson/b1-01-01")
        page.locator('[data-lesson-id="b1-01-01"]').wait_for()
        if FULL:
            dialogue = page.locator(".utterance .audio-btn")
            play(page, dialogue.first, "Nina")
            play(page, dialogue.nth(1), "Omar")
            page.locator("#audio-voice").select_option("omar")
            page.locator("#audio-rate").select_option("0.75")
            play(page, page.locator(".word-row .audio-btn").first, "Omar", 0.75)
            download_unit(page)
            expected_b1 = page.evaluate("""async version => {
                const {unitClips} = await import('./src/audio.js?v=' + version);
                const {lessonsForUnit} = await import('./src/curriculum.js?v=' + version);
                return unitClips(lessonsForUnit('B1', 0)).map(clip => '/' + clip.path);
            }""", VERSION)
            after = cache_snapshot(page)
            expected_paths = {path for path, _, _ in before}.union(expected_b1)
            assert {path for path, _, _ in after} == expected_paths
        else:
            assert page.locator("[data-download-unit]").is_disabled()
            print("Source-only B1: offline audio is not advertised as available")

        ctx.set_offline(True)
        page.reload()
        page.locator('[data-lesson-id="b1-01-01"]').wait_for()
        if FULL:
            play(page, page.locator(".utterance .audio-btn").nth(2), "Omar", 0.75)
        # Both old levels are still playable offline after the shell upgrade.
        for route in ("a1-01-01", "a2-01-01"):
            page.goto(base + "#lesson/" + route)
            page.get_by_text("Unit audio available offline.", exact=True).wait_for()
            play(page, page.locator(".utterance .audio-btn").first, "Omar" if FULL else "Nina", 0.75 if FULL else 1)
        page.goto(base + "#cards")
        page.get_by_role("heading", name="Your vocabulary").wait_for()
        for _ in range(3):
            if page.locator('[data-speak="Awalnya"]').count():
                break
            page.get_by_role("button", name="Next", exact=True).click()
        page.get_by_role("button", name="Reveal meaning").click()
        assert "At first" in page.locator(".card-face").inner_text()
        if FULL:
            play(page, page.locator('[data-speak="Awalnya"]'), "Omar", 0.75)
            print(f"PASS prerecorded B1 dialogue, vocabulary and flashcards; both voices, slow speed, "
                  f"{len(expected_b1)} unit clips and offline playback across all three levels")
        assert not errors, errors
        browser.close()
finally:
    server.shutdown()
