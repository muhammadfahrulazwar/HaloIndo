from playwright.sync_api import expect
"""Shared browser server and actions for same-origin release migration tests."""
import http.server
import threading


def serve_upgrade(current_root):
    class Handler(http.server.SimpleHTTPRequestHandler):
        def __init__(self, *args, **kwargs):
            super().__init__(*args, directory=current_root(), **kwargs)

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

    server = http.server.ThreadingHTTPServer(("127.0.0.1", 0), Handler)
    threading.Thread(target=server.serve_forever, daemon=True).start()
    return server, f"http://127.0.0.1:{server.server_port}/"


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
    page.goto(page.url.split("#", 1)[0] + "#lesson/" + route)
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
    expect(page.locator('#quiz-result')).to_contain_text('100%')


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
