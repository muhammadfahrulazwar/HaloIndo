import {levels,lessons,lessonById,allWords,totalUnits,targetLessons,lessonsForUnit,vocabularyCards} from './curriculum.js?v=1.0.0';
import {audioManifest,AudioPlayer,clipFor,voiceFor,unitClips,isUnitAudioReady,downloadClips,cachedClips} from './audio.js?v=1.0.0';
import {loadProgress,saveProgress,isComplete,recordResult,calculateScore,toggleCard} from './progress.js?v=1.0.0';
import {renderMore,displayCultureResult} from './more.js?v=1.0.0';
import {articles,articleById,culturalQuiz} from './indonesia.js?v=1.0.0';
import {loadMore,saveMore,toggleArticle,scoreCulture} from './more-state.js?v=1.0.0';
import {examFor} from './exam-bank.js?v=1.0.0';
import {loadExams,saveExams,startExam,answerExam,finishExam,expireExams,updateSelfReview} from './exam-state.js?v=1.0.0';
import {examOverview,renderExam,remainingTime} from './exams.js?v=1.0.0';
import {resolveLocale} from './locales.js?v=1.0.0';
const main=document.getElementById('main');const storage={getItem:k=>window.localStorage.getItem(k),setItem:(k,v)=>window.localStorage.setItem(k,v)};let progress=loadProgress(storage);let cardIndex=0,cardFlipped=false;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
const articleIds=articles.map(a=>a.id);
let moreState=loadMore(storage,articleIds);
let examState=loadExams(storage),examTimer=null;
function persistExams(){
 const saved=saveExams(storage,examState),status=main.querySelector('#exam-persist-status');
 if(status&&!saved)status.textContent='Exam could not be saved on this device.';
 return saved;
}
function expireAttempts(){const next=expireExams(examState);if(next!==examState){examState=next;persistExams();}}
function finishAttempt(level){
 const active=examState.active[level];if(!active)return;
 examState=finishExam(examState,level);persistExams();location.hash='#exam/'+level+'/result/'+active.id;
}
function tickExam(level){
 const active=examState.active[level];if(!active)return;
 if(Date.now()>=active.deadline){finishAttempt(level);return;}
 const timer=main.querySelector('#exam-time'),count=main.querySelector('#exam-count');
 if(timer)timer.textContent=remainingTime(active);
 if(count)count.textContent=active.answers.filter(a=>a!==null).length+' / '+active.answers.length;
}
const examClips=level=>[...new Map((examFor(level)?.questions||[]).filter(q=>q.audio).flatMap(q=>['nina','omar'].map(v=>clipFor(q.audio.text,v))).filter(Boolean).map(c=>[c.path,c])).values()];
async function refreshExamDownloads(){
 const b=main.querySelector('[data-exam-download]'),status=main.querySelector('#exam-download-status');if(!b||!status)return;
 const clips=examClips(b.dataset.examDownload);
 try{const count=await cachedClips(clips);if(!b.isConnected||downloadAbort)return;
  if(!clips.length){b.disabled=true;status.textContent='Recorded audio is unavailable in this build.';return;}
  b.disabled=count===clips.length;b.textContent=b.disabled?'✓ Exam audio downloaded':'↓ Download exam audio';
  status.textContent=b.disabled?'Exam audio available offline.':count+' / '+clips.length+' clips saved · '+Math.ceil(clips.reduce((n,c)=>n+c.bytes,0)/1024)+' KB total';
 }catch{if(status.isConnected)status.textContent='Offline storage is unavailable.';}
}
async function downloadExam(b){
 if(downloadAbort){downloadAbort.abort();return;}
 const status=main.querySelector('#exam-download-status'),clips=examClips(b.dataset.examDownload),ctrl=new AbortController();
 downloadAbort=ctrl;b.textContent='Cancel download';
 try{await downloadClips(clips,{signal:ctrl.signal,onProgress:(n,total)=>{if(status)status.textContent='Downloading '+n+' / '+total+' clips…';}});if(status)status.textContent='Exam audio available offline.';}
 catch(error){if(status)status.textContent=error.name==='AbortError'?'Download paused. Saved clips are kept.':'Download failed. Connect and try again.';}
 finally{if(downloadAbort===ctrl)downloadAbort=null;if(b.isConnected)b.textContent='↓ Download exam audio';refreshExamDownloads();}
}

function applyMorePreferences(){
  document.documentElement.lang=resolveLocale(moreState.language);
  document.documentElement.dataset.theme=moreState.theme;
  document.querySelector('meta[name=theme-color]')?.setAttribute('content',moreState.theme==='night'?'#21191A':'#F7F3EB');
  document.documentElement.dataset.readingSize=moreState.readingSize;
}
applyMorePreferences();
function persistMore(){
  const saved=saveMore(storage,moreState);
  const status=main.querySelector('#more-status');
  if(status)status.textContent=saved?'Saved on this device.':'Could not save preferences on this device.';
  return saved;
}
async function refreshOfflineStatus(){
  const status=main.querySelector('#shell-cache-status');
  if(!status)return;
  try{
    if(!('serviceWorker' in navigator)||!('caches' in window)){
      status.textContent='Offline app storage is unavailable in this browser.';return;
    }
    const shell='haloindo-v1.0.0';
    const ready=navigator.serviceWorker.controller&&await caches.has(shell);
    const cache=ready?await caches.open(shell):null;
    const complete=cache&&await Promise.all(['./index.html','./src/more.js?v=1.0.0','./src/indonesia.js?v=1.0.0','./src/app.js?v=1.0.0','./src/exams.js?v=1.0.0','./src/exam-bank.js?v=1.0.0','./src/culture-photos.js?v=1.0.0'].map(u=>cache.match(u))).then(hits=>hits.every(Boolean));
    if(status.isConnected)status.textContent=complete?'App content is available offline.':'App content is not ready offline yet. Connect, reload the app, then check again.';
  }catch{if(status.isConnected)status.textContent='Could not check offline storage.';}
}
function exportJson(data,filename){
  const blob=new Blob([JSON.stringify(data,null,2)],{type:'application/json'});const url=URL.createObjectURL(blob);
  const link=document.createElement('a');link.href=url;link.download=filename;link.click();setTimeout(()=>URL.revokeObjectURL(url),0);
}
const availableLevels=()=>levels.filter(level=>lessons.some(l=>l.id.startsWith(level.id.toLowerCase()+'-')));
const lessonsInLevel=id=>lessons.filter(l=>l.id.startsWith(id.toLowerCase()+'-'));
const completed=(group=lessons)=>group.filter(l=>isComplete(progress,l.id)).length;
const nextLesson=()=>lessons.find(l=>!isComplete(progress,l.id))||lessons[0];
const lessonLink=(l)=>`#lesson/${l.id}`;
let voiceChoice='auto',playRate=1,activeAudioButton=null,downloadAbort=null;
try{
  const v=localStorage.getItem('haloindo.audio.voice');if(['auto','nina','omar'].includes(v))voiceChoice=v;
  const r=Number(localStorage.getItem('haloindo.audio.rate'));if([.75,1,1.25].includes(r))playRate=r;
}catch{}
const audio=(word,speaker='')=>`<button class="audio-btn" data-speak="${esc(word)}" data-speaker="${esc(speaker)}" aria-label="Listen to ${esc(word)}" aria-pressed="false">▶ Listen</button>`;
const audioReady=Object.keys(audioManifest.clips).length>0;
const setAudioStatus=text=>{const status=document.getElementById('audio-status');if(status)status.textContent=text;};
const audioPlayer=new AudioPlayer({status:setAudioStatus,onActive:b=>{
  if(activeAudioButton){activeAudioButton.setAttribute('aria-pressed','false');activeAudioButton.textContent='▶ Listen';}
  activeAudioButton=b;
  if(b){b.setAttribute('aria-pressed','true');b.textContent='■ Stop';}
}});
const audioSettings=(levelId,unitNo)=>`<div class="audio-settings"><div class="audio-options"><label>Voice <select id="audio-voice"><option value="auto" ${voiceChoice==='auto'?'selected':''}>Auto (dialogue)</option><option value="nina" ${voiceChoice==='nina'?'selected':''}>Nina · Female</option><option value="omar" ${voiceChoice==='omar'?'selected':''}>Omar · Male</option></select></label><label>Speed <select id="audio-rate">${[.75,1,1.25].map(r=>`<option value="${r}" ${playRate===r?'selected':''}>${r}×</option>`).join('')}</select></label></div>${unitNo?`<button class="small-btn download-audio" data-download-unit="${unitNo}" data-download-level="${esc(levelId)}" ${isUnitAudioReady(lessonsForUnit(levelId,Number(unitNo)-1))?'':'disabled'}>↓ Download unit audio</button><p id="download-status" class="small muted" role="status"></p>`:''}<p class="small muted" id="audio-status" role="status">${unitNo&&!isUnitAudioReady(lessonsForUnit(levelId,Number(unitNo)-1))?'Some recorded audio is pending; device voice may be available.':audioReady?'Listen to Indonesian pronunciation.':'Recorded audio is pending; device voice may be available.'}</p></div>`;
function stopPlayback(){
  audioPlayer.stop();
  if('speechSynthesis' in window)window.speechSynthesis.cancel();
}
function refreshDownloadStatus(){
  const b=main.querySelector('[data-download-unit]'),status=main.querySelector('#download-status');
  if(!b||!status||!audioReady)return;
  const group=lessonsForUnit(b.dataset.downloadLevel,Number(b.dataset.downloadUnit)-1);
  if(!isUnitAudioReady(group)){status.textContent='Unit audio is not complete in this build.';return;}
  const clips=unitClips(group);
  cachedClips(clips).then(count=>{
    if(!b.isConnected||downloadAbort)return;
    const mb=(clips.reduce((n,c)=>n+c.bytes,0)/1048576).toFixed(1);
    status.textContent=count===clips.length?'Unit audio available offline.':count+' / '+clips.length+' clips saved · '+mb+' MB total';
    b.disabled=count===clips.length;
    if(b.disabled)b.textContent='✓ Unit audio downloaded';
  }).catch(()=>{if(b.isConnected)status.textContent='Offline storage is unavailable.';});
}
async function downloadUnit(b){
  if(downloadAbort){downloadAbort.abort();return;}
  const group=lessonsForUnit(b.dataset.downloadLevel,Number(b.dataset.downloadUnit)-1);
  if(!isUnitAudioReady(group))return;
  const clips=unitClips(group);
  const status=main.querySelector('#download-status');
  const ctrl=new AbortController();downloadAbort=ctrl;b.textContent='Cancel download';
  try{
    await downloadClips(clips,{signal:ctrl.signal,onProgress:(n,total)=>{if(status)status.textContent='Downloading '+n+' / '+total+' clips…';}});
    if(status)status.textContent='Unit audio available offline.';
  }catch(error){if(status)status.textContent=error.name==='AbortError'?'Download paused. Saved clips are kept.':'Download failed. Connect to the internet and try again.';}
  finally{downloadAbort=null;if(b.isConnected)b.textContent='↓ Download unit audio';refreshDownloadStatus();}
}

function persist(){if(!saveProgress(storage,progress)){const status=document.getElementById('status');if(status)status.textContent='Progress could not be saved on this device.';}}
function setNav(view){document.querySelectorAll('nav a').forEach(a=>{if(a.dataset.view===view)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});}
const stages=[
  {name:'Foundation',range:'A1–A2',ids:['A1','A2'],className:'foundation'},
  {name:'Independent',range:'B1–B2',ids:['B1','B2'],className:'independent'},
  {name:'Proficient',range:'C1–C2',ids:['C1','C2'],className:'proficient'}
];
const percentage=(done,total)=>total?Math.round(done*1000/total)/10:0;
const arrowIcon='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6"/></svg>';
const bookIcon='<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 6a8 8 0 0 0-9-2v15a8 8 0 0 1 9 2 8 8 0 0 1 9-2V4a8 8 0 0 0-9 2v15M6 8l3 1m-3 3 3 1m6-4 3-1m-3 5 3-1"/></svg>';
function levelCards(currentLevel){
  return `<div class="path-stages">${stages.map(stage=>`<section class="path-stage ${stage.className}"><div class="stage-heading"><h3>${stage.name}</h3><span>${stage.range}</span></div><div class="level-grid">${stage.ids.map(id=>{const l=levels.find(x=>x.id===id),group=lessonsInLevel(id),done=completed(group),ready=group.length>0;return `<a class="level-card ${ready?'active':''} ${id===currentLevel?'current-level':''}" href="#course/${id}"><div class="level-top"><span class="level-no">${id}</span>${arrowIcon}</div><div class="level-body"><h3>${esc(l.name)}</h3><p>${l.units.length} units · ${done}/${group.length} lessons</p><div class="level-progress">${progressBar(group)}</div><span class="pill ${ready?'':'planned'}">${done===group.length&&ready?'Complete':id===currentLevel?(done?'In progress':'Start here'):ready?'Available':'Planned'}</span></div></a>`}).join('')}</div></section>`).join('')}</div>`;
}
function progressBar(group=lessons){return `<div class="bar" role="progressbar" aria-label="Lessons completed" aria-valuenow="${completed(group)}" aria-valuemin="0" aria-valuemax="${group.length||1}"><span style="width:${group.length?100*completed(group)/group.length:0}%"></span></div>`}
function home(){
  const next=nextLesson(),done=completed(),percent=percentage(done,lessons.length),[lev,unitNo,lessonNo]=next.id.split('-'),level=levels.find(l=>l.id===lev.toUpperCase()),group=lessonsInLevel(level.id);
  const unit=level.units[Number(unitNo)-1],allDone=done===lessons.length;
  return `<div class="overview-masthead"><div><p class="welcome" lang="id"><span class="welcome-flag" aria-hidden="true"></span> Selamat datang</p><h1>Learn Indonesian.<br><em>Discover Indonesia.</em></h1><p class="hero-description">From your first words to everyday conversations.</p></div><a class="masthead-level" href="#course/${level.id}"><span>Current level</span><strong>${level.id}</strong><span>${esc(level.name)} ${arrowIcon}</span></a></div>
  <div class="learning-dashboard">
    <section class="study-card home-hero" aria-label="Next lesson"><figure class="study-art"><img class="home-cover" src="assets/brand/conversation-atelier.webp" alt="Editorial artwork of two Indonesians sharing coffee and conversation" width="1536" height="1024" decoding="async" fetchpriority="high"><a class="art-caption" href="#more/sources">Editorial artwork <span aria-hidden="true">ⓘ</span></a></figure>
    <div class="study-content"><div class="study-head"><div><p class="eyebrow">${allDone?'Review':'Next lesson'} · ${level.id}</p><h2>${esc(next.title)}</h2><p class="small muted">${esc(unit)} · Lesson ${Number(lessonNo)} of 4</p></div><span class="study-icon" aria-hidden="true">${bookIcon}</span></div><p class="lesson-preview">${esc(next.subtitle)}</p><div class="study-progress"><div><span>Level ${level.id}</span><span>${completed(group)} of ${group.length} completed</span></div>${progressBar(group)}</div><a class="primary" href="${lessonLink(next)}">${allDone?'Review lessons':done?'Continue learning':'Start lesson'} ${arrowIcon}</a></div></section>
    <div class="daily-workspace"><section class="home-progress"><div class="progress-copy"><div><p class="eyebrow">Your progress</p><h2>${done}<span> / ${lessons.length}</span></h2><p class="muted small">Lessons completed</p></div><span class="progress-ring" style="--value:${percent}%" aria-label="${percent}% completed"><strong>${percent}%</strong></span></div><a href="#progress" class="text-link">View progress ${arrowIcon}</a></section>
    <a class="quick-review" href="#cards"><div class="quick-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="3" width="14" height="17" rx="2"/><path d="M3 6v13a3 3 0 0 0 3 3M10 8h6m-6 4h4"/></svg></div><div><strong>Review vocabulary</strong><p>${Object.keys(progress.cards).length} saved words</p></div>${arrowIcon}</a></div>
  </div>
  <section class="mar-top path-section"><div class="section-head"><h2>Your learning path</h2><span class="small muted">A1–C2</span></div>${levelCards(level.id)}</section>
  ${examOverview(examState)}
  <section class="overview-discovery mar-top"><img src="assets/brand/archipelago-atelier.webp" alt="" width="1536" height="1024" loading="lazy" decoding="async"><div><p class="eyebrow">Culture & language</p><h2>Beyond the words.</h2><p>Discover Indonesian culture, stories, and everyday language.</p><a class="primary" href="#more/explore">Explore Indonesia ${arrowIcon}</a></div><a class="art-caption" href="#more/sources">Editorial artwork <span aria-hidden="true">ⓘ</span></a></section>
  <section class="panel mar-top course-summary"><div class="section-head"><h2>Available now</h2><a class="text-link small" href="#course/A1">View course</a></div><div class="stats"><div class="stat"><strong>${lessons.length}</strong><span>Available lessons</span></div><div class="stat"><strong>${allWords.length}</strong><span>Vocabulary entries</span></div><div class="stat"><strong>${totalUnits}</strong><span>Target units</span></div></div></section>`
}
function course(levelId,unitNo){const l=levels.find(x=>x.id===levelId)||levels[0];const groups=l.units.map((unit,i)=>({unit,lessons:lessonsForUnit(l.id,i)}));const available=groups.filter(g=>g.lessons.length).length;const activeUnit=Number(unitNo)||Math.max(1,groups.findIndex(g=>g.lessons.some(ls=>!isComplete(progress,ls.id)))+1);return `<div class="header course-header" data-level="${l.id}"><div><div class="eyebrow">Course</div><h1>${l.id} · ${l.name}</h1><p class="muted">${l.goal}</p></div><div class="course-count"><strong>${completed(lessonsInLevel(l.id))}/${lessonsInLevel(l.id).length}</strong><span class="small muted">Lessons completed</span>${progressBar(lessonsInLevel(l.id))}</div></div><div class="levels" aria-label="Course levels">${levels.map(x=>`<a href="#course/${x.id}" class="${x.id===l.id?'selected':''}" ${x.id===l.id?'aria-current="page"':''}>${x.id}</a>`).join('')}</div><div class="section-head"><h2>Units</h2><span class="small muted">${available} of ${l.units.length} available</span></div><div class="unit-list">${groups.map((g,i)=>{const ready=g.lessons.length>0;const passed=g.lessons.filter(ls=>isComplete(progress,ls.id)).length;const summary=`<div class="unit-title"><span class="unit-num">${String(i+1).padStart(2,'0')}</span><div><h3>${g.unit}</h3><p class="small muted">${ready?`${passed} / ${g.lessons.length} completed`:'Not released yet'}</p></div></div><span class="pill ${ready?'':'planned'}">${ready?(passed===g.lessons.length?'Complete':'Available'):'Planned'}</span>`;return ready?`<details class="unit ready ${activeUnit===i+1?'current-unit':''}" ${activeUnit===i+1?'open':''}><summary class="unit-summary">${summary}</summary><div class="lesson-list">${g.lessons.map((ls,j)=>`<a class="lesson-row" href="${lessonLink(ls)}"><div><strong>${j+1}. ${ls.title}</strong><p class="small muted">${ls.subtitle}</p></div><span class="lesson-check" aria-label="${isComplete(progress,ls.id)?'Completed':'Open lesson'}">${isComplete(progress,ls.id)?'✓':'→'}</span></a>`).join('')}</div></details>`:`<section class="unit"><div class="unit-summary">${summary}</div></section>`}).join('')}</div>`}
function lesson(l){const [levelKey,unitNo,lessonNo]=l.id.split("-");const level=levels.find(x=>x.id===levelKey.toUpperCase());const unit=level.units[Number(unitNo)-1];return `<div class="breadcrumbs"><a href="#course/${level.id}">${level.id}</a> / <a href="#course/${level.id}/${unitNo}">${unit}</a> / Lesson ${Number(lessonNo)}</div><div class="lesson-heading" data-level="${level.id}"><div><p class="eyebrow">${level.id} · Unit ${Number(unitNo)} · Lesson ${Number(lessonNo)}</p><h1 class="lesson-title" data-lesson-id="${esc(l.id)}">${esc(l.title)}</h1><p class="lesson-sub">${esc(l.subtitle)}</p><div class="lesson-sequence" aria-label="Lesson ${Number(lessonNo)} of 4">${[1,2,3,4].map(n=>`<span class="${n<=Number(lessonNo)?'reached':''}"></span>`).join('')}</div></div>${isComplete(progress,l.id)?'<span class="pill">✓ Completed</span>':''}</div><div class="lesson-jumps" aria-label="Lesson sections"><button type="button" class="jump-button" data-jump="lesson-dialogue"><span class="jump-symbol" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M4 4h16v12H9l-5 4zm4 5h8m-8 3h5" stroke-linecap="round" stroke-linejoin="round"/></svg></span> Dialogue</button><button type="button" class="jump-button" data-jump="lesson-notes"><span class="jump-symbol" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M7 3h10l3 3v15H4V3zm1 6h8m-8 4h8m-8 4h5" stroke-linecap="round" stroke-linejoin="round"/></svg></span> Notes</button><button type="button" class="jump-button" data-jump="lesson-vocabulary"><span class="jump-symbol" aria-hidden="true">Aa</span> Vocabulary</button><button type="button" class="jump-button" data-jump="lesson-check"><span class="jump-symbol" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="4" y="3" width="16" height="18" rx="3"/><path d="m8 11 3 3 5-6" stroke-linecap="round" stroke-linejoin="round"/></svg></span> Practice</button></div><section class="panel lesson-panel" id="lesson-dialogue" tabindex="-1"><div class="section-head"><h2>Dialogue</h2><span class="small muted">Read & listen</span></div>${audioSettings(level.id,unitNo)}<div class="dialogue">${l.dialogue.map(([speaker,id,en])=>`<div class="utterance"><div class="avatar" aria-label="Speaker ${speaker}">${speaker}</div><div class="line"><strong lang="id">${esc(id)}</strong><p>${esc(en)}</p></div>${audio(id,speaker)}</div>`).join('')}</div><p id="status" role="status" class="status"></p></section><section class="panel mar-top lesson-panel" id="lesson-notes" tabindex="-1"><div class="section-head"><h2>Language notes</h2></div>${l.notes.map(([title,note])=>`<div class="note"><h3>${esc(title)}</h3><p>${esc(note)}</p></div>`).join('')}</section><section class="panel mar-top lesson-panel" id="lesson-vocabulary" tabindex="-1"><h2>Vocabulary</h2><div class="words">${l.words.map(([id,en])=>`<div class="word-row"><div class="word-copy"><strong lang="id">${esc(id)}</strong><p>${esc(en)}</p></div>${audio(id)}<button class="small-btn card-btn" data-card="${esc(id)}" aria-pressed="${Boolean(progress.cards[id])}">${progress.cards[id]?'✓ Saved':'+ Save'}</button></div>`).join('')}</div></section>${l.task?`<section class="panel mar-top"><h2>Speak or write</h2><p class="muted">Practice independently. This task is not automatically scored.</p><p lang="en" class="practice-task">${esc(l.task)}</p></section>`:''}<section class="panel mar-top lesson-panel" id="lesson-check" tabindex="-1"><h2>Check your understanding</h2><p class="small muted">Answer all questions. A score of 70% or higher completes the lesson.</p><form id="quiz" class="quiz">${l.quiz.map((q,i)=>`<fieldset class="question"><legend>${i+1}. ${esc(q.q)}</legend>${q.options.map((o,j)=>`<label class="option"><input type="radio" name="q${i}" value="${j}" required><span>${esc(o)}</span></label>`).join('')}</fieldset>`).join('')}<div><button class="primary" type="submit">Check answers</button></div></form><div id="quiz-result" aria-live="polite"></div></section>`}
function cards(){const saved=vocabularyCards(progress.cards);if(!saved.length)return `<div class="header"><div><div class="eyebrow">Practice</div><h1>Your vocabulary</h1></div></div><div class="panel empty"><div class="empty-icon" aria-hidden="true">Aa</div><h2>No saved words yet</h2><p>Save words from any lesson to practice them here.</p><a class="primary" href="#course/A1">Open first unit</a></div>`;cardIndex=((cardIndex%saved.length)+saved.length)%saved.length;let c=saved[cardIndex];return `<div class="header"><div><div class="eyebrow">Practice</div><h1>Your vocabulary</h1><p class="muted">${saved.length} saved words · Flashcard practice</p></div></div><section class="panel vocabulary-workspace"><div class="section-head"><h2>Review cards</h2><span class="small muted">${cardIndex+1} / ${saved.length}</span></div><div class="card-face"><div><span class="card-language">${cardFlipped?'English':'Bahasa Indonesia'}</span><strong lang="${cardFlipped?'en':'id'}">${esc(cardFlipped?c.en:c.id)}</strong><p class="muted">${cardFlipped?'English meaning':'Think of the meaning'}</p></div></div><div class="flashcard-actions"><button class="primary" data-flip>${cardFlipped?'Show Indonesian':'Reveal meaning'}</button><div class="flashcard-controls"><button class="secondary" data-card-prev>Previous</button>${audio(c.id)}<button class="secondary" data-card-next>Next</button></div><button class="small-btn card-btn flashcard-remove" data-card="${esc(c.id)}" aria-pressed="true">Remove</button></div>${audioSettings()}</section>`}
function progressPage(){
  const sections=availableLevels().map(level=>{
    const group=lessonsInLevel(level.id);
    return `<section class="panel mar-top"><h2>${level.id} · ${esc(level.name)} course</h2><p class="muted">${completed(group)} / ${group.length} completed</p>${progressBar(group)}<div class="unit-list">${level.units.map((u,i)=>{
      const unit=lessonsForUnit(level.id,i);
      return `<details class="unit ready" ${i===0?"open":""}><summary class="unit-summary"><div class="unit-title"><div><h3>${esc(u)}</h3><p class="small muted">${completed(unit)} / ${unit.length} completed</p></div></div></summary><div class="lesson-list">${unit.map(l=>`<a class="lesson-row" href="${lessonLink(l)}"><div><strong>${esc(l.title)}</strong><p class="small muted">${progress.completed[l.id]===undefined?'Not attempted':`Best score: ${progress.completed[l.id]}%`}</p></div><span class="lesson-check">${isComplete(progress,l.id)?'✓':'→'}</span></a>`).join('')}</div></details>`;
    }).join('')}</div></section>`;
  }).join('');
  return `<div class="header"><div><div class="eyebrow">Your learning</div><h1>Progress</h1><p class="muted">Progress is saved on this device.</p></div></div><div class="panel progress-summary"><div class="progress-hero-tag"><span class="welcome-flag" aria-hidden="true"></span> Bahasa Indonesia</div><div class="section-head"><h2>Course completion</h2><strong class="progress-percent">${percentage(completed(),lessons.length)}%</strong></div>${progressBar()}<div class="stats"><div class="stat"><strong>${completed()}/${lessons.length}</strong><span>Lessons completed</span></div><div class="stat"><strong>${Object.keys(progress.cards).length}</strong><span>Saved words</span></div><div class="stat"><strong>${targetLessons}</strong><span>Target lessons</span></div></div></div><section class="level-breakdown mar-top"><div class="section-head"><h2>Progress by level</h2></div><div class="level-breakdown-list">${availableLevels().map(l=>{const g=lessonsInLevel(l.id);return `<a href="#course/${l.id}"><strong>${l.id}</strong><div><h3>${esc(l.name)}</h3>${progressBar(g)}</div><span>${completed(g)}/${g.length}</span></a>`}).join('')}</div></section>${examOverview(examState)}${sections}<section class="panel mar-top"><p id="status" role="status" class="status"></p><button class="secondary" id="export">Export progress</button></section>`;
}
function render({scroll=false}={}){clearInterval(examTimer);examTimer=null;stopPlayback();downloadAbort?.abort();let [view,id,unitNo]=location.hash.slice(1).split('/');main.dataset.view=view||'home';
 const expiredId=view==='exam'&&unitNo==='take'&&examState.active[id]?.deadline<=Date.now()?examState.active[id].id:null;
 expireAttempts();
 if(expiredId){location.replace('#exam/'+id+'/result/'+expiredId);return;}
if(view==='lesson'){let l=lessonById(id);if(l){setNav('course');main.innerHTML=lesson(l);refreshDownloadStatus();if(scroll)window.scrollTo(0,0);return}else view='course';}if(view==='course')main.innerHTML=course(id,unitNo);else if(view==='cards')main.innerHTML=cards();else if(view==='progress')main.innerHTML=progressPage();else if(view==='exam'){
  main.innerHTML=renderExam(location.hash.slice(1).split('/').slice(1),examState);
  view='home';if(main.querySelector('#level-exam')){tickExam(id);examTimer=setInterval(()=>tickExam(id),500);}else refreshExamDownloads();
}else if(view==='more'){
  const parts=location.hash.slice(1).split('/').slice(1);
  main.innerHTML=renderMore(parts,moreState,{levels:availableLevels(),audioSettings,});
  if(parts[0]==='offline'){refreshDownloadStatus();refreshOfflineStatus();}
}else{view='home';main.innerHTML=home()}setNav(view);if(scroll)window.scrollTo(0,0);}
async function speak(word,speaker,b){
  if(activeAudioButton===b){stopPlayback();setAudioStatus('Stopped.');return;}
  stopPlayback();
  const voice=voiceFor(voiceChoice,speaker);
  if(clipFor(word,voice))return audioPlayer.play(word,voice,playRate,b);
  // Only used by source-only builds or future lessons without recorded audio.
  if(!('speechSynthesis' in window)||!('SpeechSynthesisUtterance' in window)){setAudioStatus('Speech is not supported by this browser.');return;}
  const installed=speechSynthesis.getVoices().find(v=>v.lang.toLowerCase().startsWith('id'));
  if(!installed){setAudioStatus('Recorded audio is pending and no Indonesian device voice is installed.');return;}
  const u=new SpeechSynthesisUtterance(word);u.lang='id-ID';u.voice=installed;u.rate=playRate;
  audioPlayer.onActive(b);u.onend=()=>{audioPlayer.onActive(null);setAudioStatus('Finished.');};
  u.onerror=()=>{audioPlayer.onActive(null);setAudioStatus('Device speech could not be played.');};
  speechSynthesis.speak(u);setAudioStatus('Playing device-generated Indonesian speech.');
}
main.addEventListener('change',e=>{
  if(e.target.name==='more-language'&&resolveLocale(e.target.value)===e.target.value){
    moreState={...moreState,language:e.target.value};applyMorePreferences();persistMore();return;
  }
  if(/^exam-\d+$/.test(e.target.name)&&e.target.closest('#level-exam')){
    const level=e.target.closest('#level-exam').dataset.level,index=Number(e.target.name.slice(5)),active=examState.active[level];
    if(active&&Date.now()>=active.deadline){finishAttempt(level);return;}
    examState=answerExam(examState,level,index,Number(e.target.value));persistExams();tickExam(level);return;
  }

  if(e.target.name==='more-theme'&&['classic','night'].includes(e.target.value)){
    moreState={...moreState,theme:e.target.value};applyMorePreferences();persistMore();return;
  }
  if(e.target.name==='reading-size'&&['standard','large'].includes(e.target.value)){
    moreState={...moreState,readingSize:e.target.value};applyMorePreferences();persistMore();return;
  }
  if(e.target.id==='offline-level'){
    location.hash='#more/offline/'+e.target.value+'/1';return;
  }
  if(e.target.id==='offline-unit'){
    const level=main.querySelector('#offline-level').value;
    location.hash='#more/offline/'+level+'/'+e.target.value;return;
  }
  if(e.target.id==='audio-voice'){voiceChoice=e.target.value;stopPlayback();setAudioStatus('Voice selected.');try{localStorage.setItem('haloindo.audio.voice',voiceChoice);}catch{}}
  if(e.target.id==='audio-rate'){playRate=Number(e.target.value);audioPlayer.setRate(playRate);try{localStorage.setItem('haloindo.audio.rate',String(playRate));}catch{}}
});
main.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
  if(b.dataset.jump){const target=document.getElementById(b.dataset.jump);if(target){target.focus({preventScroll:true});target.scrollIntoView({block:'start',behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});}return;}
  if(b.dataset.examStart&&examFor(b.dataset.examStart)){
    expireAttempts();examState=startExam(examState,b.dataset.examStart);persistExams();location.hash='#exam/'+b.dataset.examStart+'/take';return;
  }
  if(b.hasAttribute('data-exam-download')){downloadExam(b);return;}
  if(b.hasAttribute('data-exam-listen')){
    const [,level]=location.hash.split('/'),q=examFor(level)?.questions[Number(b.dataset.examListen)];
    if(q?.audio)speak(q.audio.text,q.audio.speaker,b);return;
  }
  if(b.hasAttribute('data-save-review')){
    const [,level,,id]=location.hash.split('/');
    examState=updateSelfReview(examState,level,id,'writing',main.querySelector('#exam-writing').value);
    for(const field of ['writingChecks','speakingChecks'])examState=updateSelfReview(examState,level,id,field,[...main.querySelectorAll('[data-self-check="'+field+'"]')].map(c=>c.checked));
    const saved=persistExams();main.querySelector('#review-save-status').textContent=saved?'Self-assessment saved on this device.':'Could not save self-assessment.';return;
  }
  if(b.dataset.saveArticle&&articleById(b.dataset.saveArticle)){
    moreState=toggleArticle(moreState,b.dataset.saveArticle,articleIds);persistMore();
    const saved=moreState.saved.includes(b.dataset.saveArticle);b.setAttribute('aria-pressed',String(saved));b.textContent=saved?'✓ Saved':'+ Save';return;
  }
  if(b.hasAttribute('data-export-more')){
    exportJson({culture:moreState,exams:examState,audio:{voice:voiceChoice,rate:playRate}},'haloindo-culture-preferences.json');return;
  }
  if(b.hasAttribute('data-check-offline')){refreshOfflineStatus();return;}
  if(b.hasAttribute('data-retry-culture')){
    const form=main.querySelector('#culture-quiz');if(!form)return;
    form.reset();form.querySelectorAll('.option').forEach(o=>o.classList.remove('correct','wrong'));
    form.querySelectorAll('[data-explanation]').forEach(o=>{o.hidden=true;o.textContent='';});
    main.querySelector('#culture-result').textContent='';form.querySelector('input')?.focus();return;
  }
  if(b.dataset.speak){speak(b.dataset.speak,b.dataset.speaker,b);return}if(b.hasAttribute('data-download-unit')){downloadUnit(b);return}if(b.dataset.card){progress=toggleCard(progress,b.dataset.card);persist();if(location.hash==='#cards'){cardFlipped=false;render()}else{b.setAttribute('aria-pressed',Boolean(progress.cards[b.dataset.card]));b.textContent=progress.cards[b.dataset.card]?'✓ Saved':'+ Save'}return}if(b.hasAttribute('data-flip')){cardFlipped=!cardFlipped;render();return}if(b.hasAttribute('data-card-prev')||b.hasAttribute('data-card-next')){cardIndex+=b.hasAttribute('data-card-prev')?-1:1;cardFlipped=false;render();return}if(b.id==='export'){const blob=new Blob([JSON.stringify(progress,null,2)],{type:'application/json'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='haloindo-progress.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),0)}});
main.addEventListener('submit',e=>{
  if(e.target.id==='level-exam'){e.preventDefault();finishAttempt(e.target.dataset.level);return;}

  if(e.target.id==='culture-search'){
    e.preventDefault();const query=String(new FormData(e.target).get('query')||'').trim().slice(0,100);
    const hash='#more/search/'+encodeURIComponent(query);
    if(location.hash===hash)render({scroll:true});else location.hash=hash;
    return;
  }
  if(e.target.id==='culture-quiz'){
    e.preventDefault();const data=new FormData(e.target);
    const answers=culturalQuiz.map((_,i)=>data.has('culture-'+i)?Number(data.get('culture-'+i)):null);
    const score=scoreCulture(culturalQuiz,answers);if(!score)return;
    moreState={...moreState,bestQuiz:Math.max(moreState.bestQuiz??0,score.percent)};
    const saved=persistMore();displayCultureResult(e.target,answers,score,main.querySelector('#culture-result'),saved);
    const best=main.querySelector('.more-best');if(best)best.textContent='Best score: '+moreState.bestQuiz+'%';
    return;
  }
  if(e.target.id!=='quiz')return;e.preventDefault();const l=lessonById(location.hash.split('/')[1]);if(!l)return;const form=new FormData(e.target);const answers=l.quiz.map((_,i)=>Number(form.get('q'+i)));const score=calculateScore(l.quiz,answers);progress=recordResult(progress,l.id,score);persist();e.target.querySelectorAll('fieldset').forEach((f,i)=>{f.querySelectorAll('.option').forEach((op,j)=>{op.classList.remove('correct','wrong');if(j===l.quiz[i].answer)op.classList.add('correct');else if(j===answers[i])op.classList.add('wrong')})});const next=lessons[lessons.indexOf(l)+1];const output=document.getElementById('quiz-result');output.innerHTML=`<div class="result ${score<70?'fail':''}">${score}% · ${score>=70?'Lesson completed!':'Keep practicing. Try again.'}</div>${score>=70?`<div class="actions"><a class="primary" href="${next?lessonLink(next):'#progress'}">${next?'Next lesson →':'View progress'}</a></div>`:''}`;});
document.querySelector('.skip').addEventListener('click',e=>{e.preventDefault();main.focus();});
window.addEventListener('hashchange',()=>{render({scroll:true});window.scrollTo(0,0);main.focus({preventScroll:true})});render();
if('serviceWorker'in navigator){navigator.serviceWorker.addEventListener('controllerchange',refreshOfflineStatus);navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}).then(registration=>registration.update()).catch(()=>{});}
