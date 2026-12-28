"""Mobile level exam flow, persisted timing, review, audio and offline navigation."""
from pathlib import Path
import json
from playwright.sync_api import sync_playwright
from audio_upgrade_support import serve_upgrade
ROOT=Path(__file__).resolve().parents[1]
VERSION=json.loads((ROOT/'package.json').read_text())['version']
server,base=serve_upgrade(lambda:ROOT)
try:
    with sync_playwright() as p:
        browser=p.chromium.launch(args=['--no-sandbox','--autoplay-policy=no-user-gesture-required'])
        ctx=browser.new_context(viewport={'width':360,'height':800},is_mobile=True,has_touch=True)
        page=ctx.new_page();errors=[]
        page.on('pageerror',lambda e:errors.append(str(e)))
        page.goto(base);page.get_by_role('heading',name='Selamat datang!').wait_for()
        assert page.locator('.level-card').count()==7
        page.locator('.exam-shortcut').click();page.get_by_role('heading',name='Level Exams').wait_for()
        assert page.locator('.exam-card').count()==7
        page.wait_for_function('!!navigator.serviceWorker.controller')
        for level in ('BIPA1','BIPA2','BIPA3','BIPA4','BIPA5','BIPA6','BIPA7'):
            page.goto(base+'#exam/'+level)
            page.get_by_role('heading',name=f'BIPA {level[-1]} Practice Exam').wait_for()
            page.get_by_role('button',name='Start timed exam').click()
            page.locator('#level-exam').wait_for()
            assert page.locator('.exam-question').count()==24
            assert page.locator('[data-exam-listen]').count()==6
            assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
            if level=='BIPA1':
                answers=page.evaluate("""async v=>(await import('./src/exam-bank.js?v='+v)).examFor('BIPA1').questions.map(q=>q.answer)""",VERSION)
                page.locator('input[name=exam-0][value="'+str(answers[0])+'"]').check()
                deadline=page.evaluate("JSON.parse(localStorage.getItem('haloindo.exams.v1')).active.BIPA1.deadline")
                page.reload()
                assert page.locator('input[name=exam-0][value="'+str(answers[0])+'"]').is_checked()
                assert page.evaluate("JSON.parse(localStorage.getItem('haloindo.exams.v1')).active.BIPA1.deadline")==deadline
                page.locator('[data-exam-listen]').first.click()
                page.wait_for_function("document.querySelector('#audio-status').textContent.includes('Playing') || document.querySelector('#audio-status').textContent==='Finished.'")
                for i,n in enumerate(answers):page.locator(f'input[name=exam-{i}][value="{n}"]').check()
                page.get_by_role('button',name='Submit exam').click()
                page.get_by_role('heading',name='BIPA 1 · Practice passed').wait_for()
                assert '100%' in page.locator('.result').inner_text()
                page.locator('#exam-writing').fill('Saya belajar bahasa Indonesia.')
                page.locator('[data-self-check=writingChecks]').first.check()
                page.get_by_role('button',name='Save self-assessment').click()
                page.reload()
                assert page.locator('#exam-writing').input_value()=='Saya belajar bahasa Indonesia.'
                assert page.locator('[data-self-check=writingChecks]').first.is_checked()
                page.goto(base+'#exam/BIPA1')
                page.get_by_role('button',name='Download exam audio').click()
                page.get_by_role('button',name='✓ Exam audio downloaded').wait_for(timeout=30000)
                page.get_by_role('link',name='100% · Passed',exact=False).wait_for()
            else:
                page.get_by_role('button',name='Submit exam').click()
                page.get_by_role('heading',name=f'BIPA {level[-1]} · Keep practicing').wait_for()
                assert '0%' in page.locator('.result').inner_text()
        page.goto(base+'#exam/BIPA1')
        page.get_by_role('button',name='Start timed exam').click()
        page.locator('#level-exam').wait_for()
        page.evaluate("""()=>{let x=JSON.parse(localStorage.getItem('haloindo.exams.v1')); x.active.BIPA1.started=Date.now()-21*60000;x.active.BIPA1.deadline=x.active.BIPA1.started+20*60000;localStorage.setItem('haloindo.exams.v1',JSON.stringify(x));}""")
        page.reload()
        page.get_by_role('heading',name='BIPA 1 · Keep practicing').wait_for()
        assert 'Time expired' in page.locator('.header').inner_text()
        ctx.set_offline(True)
        page.goto(base+'#exam/BIPA1');page.reload()
        page.get_by_role('button',name='✓ Exam audio downloaded').wait_for()
        page.get_by_role('button',name='Start timed exam').click()
        page.locator('[data-exam-listen]').first.click()
        page.wait_for_function("document.querySelector('#audio-status').textContent.includes('Playing') || document.querySelector('#audio-status').textContent==='Finished.'")
        assert not errors,errors
        print('PASS BIPA 1–7 exam screens, full score, incomplete score, timer persistence/expiry, self-assessment, downloaded and offline audio')
        browser.close()
finally:server.shutdown()
