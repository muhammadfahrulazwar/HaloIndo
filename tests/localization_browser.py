"""Exercise all ten languages, old progress, and offline switching in Chromium."""
import json
from pathlib import Path

from playwright.sync_api import expect, sync_playwright
from audio_upgrade_support import serve_upgrade

ROOT = Path(__file__).resolve().parents[1]
LOCALES = ['en', 'zh-Hans', 'es', 'de', 'ja', 'ko', 'fr', 'nl', 'ar', 'ru']
LEVELS = ['BIPA1', 'BIPA2', 'BIPA3', 'BIPA4', 'BIPA5', 'BIPA6', 'BIPA7']
VERSION = json.loads((ROOT / 'package.json').read_text())['version']
STORAGE_KEYS = ['katanusa.progress.v1', 'haloindo.exams.v1', 'haloindo.audio.voice', 'haloindo.audio.rate']
server, base = serve_upgrade(lambda: ROOT)


def route(page, path, selector):
    page.goto(base + path)
    page.locator(selector).first.wait_for()


def select(page, locale):
    route(page, '#more/language', 'input[name=more-language]')
    page.locator(f'input[name=more-language][value="{locale}"]').check()
    expect(page.locator('html')).to_have_attribute('lang', locale)
    expect(page.locator('html')).to_have_attribute('dir', 'rtl' if locale == 'ar' else 'ltr')


def stored(page):
    return page.evaluate('keys => keys.map(key => localStorage.getItem(key))', STORAGE_KEYS)


try:
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(headless=True, args=['--no-sandbox'])
        ctx = browser.new_context(viewport={'width': 390, 'height': 844}, has_touch=True)
        ctx.add_init_script("""if (!localStorage.getItem('haloindo.reader.v1'))
            localStorage.setItem('haloindo.reader.v1', JSON.stringify({version:1, mode:'full'}));""")
        page = ctx.new_page()
        errors = []
        page.on('pageerror', lambda error: errors.append(str(error)))

        route(page, '#lesson/bipa1-01-01', '.lesson-title')
        page.locator('[data-card="Halo"]').click()
        audio_urls = []
        page.on('response', lambda response: audio_urls.append(response.url)
                if '/assets/audio/' in response.url and response.ok else None)
        page.locator('.dialogue [data-speak]').first.click()
        page.wait_for_function("performance.getEntriesByType('resource').some(r=>r.name.includes('/assets/audio/'))")
        assert audio_urls
        for i, correct in enumerate([1, 0, 2]):
            page.locator(f'input[name=q{i}][value="{correct}"]').check()
        page.locator('#quiz button[type=submit]').click()
        expect(page.locator('#quiz-result')).to_contain_text('100%')

        route(page, '#exam/BIPA3', '[data-exam-start]')
        page.locator('[data-exam-start]').click()
        page.locator('input[name=exam-0][value="1"]').check()
        route(page, '#more/article/batik', '[data-save-article]')
        page.locator('[data-save-article]').click()
        before = stored(page)
        page.wait_for_function('() => !!navigator.serviceWorker.controller')
        ctx.set_offline(True)

        english_title = 'HaloIndo — Learn Indonesian'
        for locale in LOCALES:
            select(page, locale)
            if locale != 'en':
                data = json.loads((ROOT / 'localization' / 'runtime' / f'{locale}.json').read_text())['data']
                assert page.title() != english_title
                for level in LEVELS:
                    route(page, f'#lesson/{level.lower()}-01-01', '.lesson-title')
                    sample = next(l for l in data['lessons'] if l['id'] == f'{level.lower()}-01-01')
                    expect(page.locator('.lesson-title')).to_have_text(sample['title'])
                    expect(page.locator('.dialogue [data-speak]').first).to_have_attribute('data-speak', sample['dialogue'][0][1])
                    assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'), (locale, level)
                route(page, '#more/saved', '.more-row[href="#more/article/batik"]')
                expect(page.locator('.more-row[href="#more/article/batik"] strong')).to_have_text(
                    next(a for a in data['articles'] if a['id'] == 'batik')['title'])
                route(page, '#exam/BIPA3/take', '#level-exam')
                question = next(e for e in data['exams'] if e['level'] == 'BIPA3')['questions'][0]
                expect(page.locator('.exam-question legend').first).to_contain_text(question['question'])
                expect(page.locator('input[name=exam-0][value="1"]')).to_be_checked()
                route(page, '#cards', '[data-flip]')
                page.locator('[data-flip]').click()
                expect(page.locator('.card-face strong')).to_contain_text(data['lessons'][0]['words'][0][1])

        select(page, 'ar')
        route(page, '#lesson/bipa1-01-01', '.lesson-title')
        expect(page.locator('#quiz .option span').first).to_have_attribute('dir', 'ltr')
        page.reload()
        expect(page.locator('html')).to_have_attribute('lang', 'ar')
        expect(page.locator('.lesson-title')).to_be_visible()
        assert stored(page) == before
        assert not errors, errors
        ctx.close()

        failed = browser.new_context(service_workers='block')
        failure_page = failed.new_page()
        failure_page.route(f'**/localization/runtime/ar.json?v={VERSION}', lambda route: route.abort())
        route(failure_page, '#more/language', 'input[name=more-language]')
        failure_page.locator('input[name=more-language][value="ar"]').check()
        expect(failure_page.locator('#more-status')).to_have_text('Could not load this language. Try again.')
        expect(failure_page.locator('input[name=more-language][value="en"]')).to_be_checked()
        expect(failure_page.locator('html')).to_have_attribute('lang', 'en')
        browser.close()
    print('PASS 10 interface languages, BIPA 1–7 lessons, exam resume, saved culture and cards, Arabic RTL, offline reload, and failed-load recovery')
finally:
    server.shutdown()
