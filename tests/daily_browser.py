"""Default Daily Edition: one learning step at a time, navigation and actual resumable work."""
from pathlib import Path
import json
from playwright.sync_api import sync_playwright, expect
from audio_upgrade_support import serve_upgrade
ROOT=Path(__file__).resolve().parents[1]
VERSION=json.loads((ROOT/'package.json').read_text())['version']
server,base=serve_upgrade(lambda:ROOT)
try:
 with sync_playwright() as p:
  browser=p.chromium.launch(args=['--no-sandbox','--autoplay-policy=no-user-gesture-required'])
  context=browser.new_context(viewport={'width':390,'height':844},is_mobile=True,has_touch=True)
  page=context.new_page()
  errors=[]
  page.on('pageerror',lambda error:errors.append(str(error)))
  def route(path):
   page.goto(base+path)
   page.wait_for_function("expected=>document.querySelector('main')?.dataset.view===expected",arg=path[1:].split('/')[0])
   page.locator('main h1').wait_for()
   assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'),path
  def visible_step(name):
   page.locator('#lesson-'+name).wait_for()
   assert page.locator('.lesson-panel:visible').count()==1
   assert page.locator('[data-jump="lesson-'+name+'"]').get_attribute('aria-current')=='step'
  route('#home')
  page.get_by_role('heading',name='Selamat datang!').wait_for()
  assert not page.locator('.path-section').evaluate('el=>el.open')
  assert page.locator('.study-card .primary').bounding_box()['y']+page.locator('.study-card .primary').bounding_box()['height'] < page.locator('nav').bounding_box()['y']
  page.locator('.path-section summary').click()
  assert page.locator('.level-card:visible').count()==7
  page.locator('.path-section summary').click()
  page.get_by_role('link',name='Start lesson').click()
  visible_step('dialogue')
  assert not page.locator('.reader-audio').evaluate('el=>el.open')
  page.locator('.utterance .audio-btn').first.click()
  page.wait_for_function("document.querySelector('#audio-status').textContent.includes('Playing') || document.querySelector('#audio-status').textContent==='Finished.'")
  page.locator('[data-reader-next]').click()
  visible_step('notes')
  page.locator('[data-reader-next]').click()
  visible_step('vocabulary')
  page.locator('[data-card="Halo"]').click()
  page.locator('[data-reader-next]').click()
  visible_step('check')
  answers=page.evaluate("""async version=>(await import('./src/curriculum.js?v='+version)).lessonById('bipa1-01-01').quiz.map(q=>q.answer)""",VERSION)
  page.locator(f'input[name=q0][value="{answers[0]}"]').check()
  route('#home')
  page.get_by_role('link',name='Resume lesson').click()
  visible_step('check')
  assert page.locator(f'input[name=q0][value="{answers[0]}"]').is_checked()
  page.reload()
  visible_step('check')
  assert page.locator(f'input[name=q0][value="{answers[0]}"]').is_checked()
  for i,n in enumerate(answers):page.locator(f'input[name=q{i}][value="{n}"]').check()
  page.get_by_role('button',name='Check answers').click()
  expect(page.locator('#quiz-result')).to_contain_text('100%')
  page.get_by_role('link',name='Next lesson').click()
  visible_step('dialogue')
  assert page.locator('input[name=q0]:checked').count()==0
  page.locator('button[data-reader-mode]').click()
  assert page.locator('.lesson-panel:visible').count()==4
  assert page.locator('.reader-audio').evaluate('el=>el.open')
  page.reload()
  assert page.locator('.lesson-panel:visible').count()==4
  page.locator('button[data-reader-mode]').click()
  visible_step('dialogue')
  route('#cards')
  page.locator('[data-flip]').click()
  assert page.locator('.card-face [lang="en"]').count()==1
  route('#home')
  page.locator('.exam-shortcut').click()
  expect(page.locator('.exam-card:visible')).to_have_count(7)
  route('#progress')
  assert not page.locator('.progress-detail').first.evaluate('el=>el.open')
  page.locator('.progress-detail > summary').first.click()
  assert '100%' in page.locator('.lesson-list').first.inner_text()
  page.wait_for_function('!!navigator.serviceWorker.controller')
  context.set_offline(True)
  route('#lesson/bipa1-01-02')
  page.reload()
  visible_step('dialogue')
  context.set_offline(False)
  print('PASS guided steps, real audio, pause/resume + quiz draft, scoring, full-reader preference, flashcards, level exams, progress and offline')
  # Fresh guide screenshots, distinct from legacy full-reader regression screenshots.
  shots=ROOT/'redesign-screenshots';shots.mkdir(exist_ok=True)
  routes=[('today','#home'),('course','#course/BIPA1'),('dialogue','#lesson/bipa1-01-02'),('review','#cards'),('progress','#progress'),('exam','#exam/BIPA1'),('more','#more'),('explore','#more/explore')]
  for w,h in [(320,740),(390,844),(768,1024),(1280,900)]:
   page.set_viewport_size({'width':w,'height':h})
   for name,path in routes:
    route(path)
    if w in [390,1280]:
     page.wait_for_timeout(150)
     page.screenshot(path=str(shots/f'daily-{w}-{name}.png'))
   route('#more/appearance')
   page.locator('input[name=more-theme][value=night]').check()
   for name,path in routes:route(path)
   if w in [390,1280]:
    route('#home');page.screenshot(path=str(shots/f'daily-{w}-night.png'))
   route('#more/appearance')
   page.locator('input[name=more-theme][value=classic]').check()
  assert not errors,errors
  print('PASS 8 Daily routes × 4 widths × both themes; screenshots recorded')
  browser.close()
finally:server.shutdown()
