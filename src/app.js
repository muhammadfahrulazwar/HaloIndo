import {t,h,setUiLocale, getUiLocale, updateShell} from './ui.js?v=1.1.0';
import {levels,lessons,lessonById,totalUnits,targetLessons,lessonsForUnit,vocabularyCards,
  articles,articleById,culturalQuiz,examFor,loadLocaleContent,useLocaleContent,localeContentURL,choiceAttributes} from './content.js?v=1.1.0';
import {audioManifest,AudioPlayer,clipFor,voiceFor,unitClips,isUnitAudioReady,downloadClips,cachedClips} from './audio.js?v=1.1.0';
import {loadProgress,saveProgress,isComplete,recordResult,calculateScore,toggleCard} from './progress.js?v=1.1.0';
import {renderMore,displayCultureResult} from './more.js?v=1.1.0';
import {loadMore,saveMore,toggleArticle,scoreCulture} from './more-state.js?v=1.1.0';
import {loadExams,saveExams,startExam,answerExam,finishExam,expireExams,updateSelfReview} from './exam-state.js?v=1.1.0';
import {examOverview,renderExam,remainingTime} from './exams.js?v=1.1.0';
import {loadReader,saveReader,enterLesson,validAnswer,STUDY_STEPS} from './study-state.js?v=1.1.0';
import {locales,resolveLocale} from './locales.js?v=1.1.0';
const main=document.getElementById('main');const storage={getItem:k=>window.localStorage.getItem(k),setItem:(k,v)=>window.localStorage.setItem(k,v)};let progress=loadProgress(storage);let reader=loadReader(storage);let cardIndex=0,cardFlipped=false;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
const articleIds=articles.map(a=>a.id);
let moreState=loadMore(storage,articleIds);
let examState=loadExams(storage),examTimer=null;
function persistExams(){
 const saved=saveExams(storage,examState),status=main.querySelector('#exam-persist-status');
 if(status&&!saved)status.textContent=t("Exam could not be saved on this device.");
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
  if(!clips.length){b.disabled=true;status.textContent=t("Recorded audio is unavailable in this build.");return;}
  b.disabled=count===clips.length;b.textContent=b.disabled?t("✓ Exam audio downloaded"):t("↓ Download exam audio");
  status.textContent=b.disabled?t("Exam audio available offline."):t('{count} / {total} clips saved · {size} KB total',{count,total:clips.length,size:Math.ceil(clips.reduce((n,c)=>n+c.bytes,0)/1024)});
 }catch{if(status.isConnected)status.textContent=t("Offline storage is unavailable.");}
}
async function downloadExam(b){
 if(downloadAbort){downloadAbort.abort();return;}
 const status=main.querySelector('#exam-download-status'),clips=examClips(b.dataset.examDownload),ctrl=new AbortController();
 downloadAbort=ctrl;b.textContent=t("Cancel download");
 try{await downloadClips(clips,{signal:ctrl.signal,onProgress:(n,total)=>{if(status)status.textContent=t('Downloading {count} / {total} clips…',{count:n,total});}});if(status)status.textContent=t("Exam audio available offline.");}
 catch(error){if(status)status.textContent=error.name==='AbortError'?t("Download paused. Saved clips are kept."):t("Download failed. Connect and try again.");}
 finally{if(downloadAbort===ctrl)downloadAbort=null;if(b.isConnected)b.textContent=t("↓ Download exam audio");refreshExamDownloads();}
}

function applyMorePreferences(){
  const id=resolveLocale(moreState.language);
  const locale=locales.find(entry=>entry.id===id);
  setUiLocale(id);
  document.documentElement.lang=id;
  document.documentElement.dir=locale.dir||'ltr';
  updateShell(document,locale);
  document.documentElement.dataset.theme=moreState.theme;
  document.querySelector('meta[name=theme-color]')?.setAttribute('content',moreState.theme==='night'?'#241D20':'#F6F1E9');
  document.documentElement.dataset.readingSize=moreState.readingSize;
}
function persistMore(){
  const saved=saveMore(storage,moreState);
  const status=main.querySelector('#more-status');
  if(status)status.textContent=saved?t("Saved on this device."):t("Could not save preferences on this device.");
  return saved;
}
let localeRequest=0;
async function selectLocale(input){
  const request=++localeRequest,locale=input.value,fieldset=input.closest('fieldset');
  fieldset.disabled=true;
  let content;
  try{
    content=await loadLocaleContent(locale);
  }catch{
    if(request===localeRequest&&fieldset.isConnected){
      fieldset.disabled=false;
      fieldset.querySelector(`input[value="${moreState.language}"]`).checked=true;
      input.focus();
      main.querySelector('#more-status').textContent=t('Could not load this language. Try again.');
    }
    return;
  }
  if(request!==localeRequest)return;
  useLocaleContent(content);
  cardFlipped=false;
  moreState={...moreState,language:locale};
  applyMorePreferences();
  render();
  persistMore();
  main.querySelector(`input[name="more-language"][value="${locale}"]`)?.focus({preventScroll:true});
}
async function refreshOfflineStatus(){
  const status=main.querySelector('#shell-cache-status');
  if(!status)return;
  try{
    if(!('serviceWorker' in navigator)||!('caches' in window)){
      status.textContent=t("Offline app storage is unavailable in this browser.");return;
    }
    const shell='haloindo-v1.1.0';
    const ready=navigator.serviceWorker.controller&&await caches.has(shell);
    const cache=ready?await caches.open(shell):null;
    const translations=locales.filter(l=>l.available&&l.id!=='en').map(l=>localeContentURL(l.id));
    const assets=['./index.html','./src/app.js?v=1.1.0','./src/content.js?v=1.1.0',
      './src/ui.js?v=1.1.0','./src/ui-messages.js?v=1.1.0',...translations];
    const complete=cache&&(await Promise.all(assets.map(url=>cache.match(url)))).every(Boolean);
    if(status.isConnected)status.textContent=complete?t("App content is available offline."):t("App content is not ready offline yet. Connect, reload the app, then check again.");
  }catch{if(status.isConnected)status.textContent=t("Could not check offline storage.");}
}
function exportJson(data,filename){
  const blob=new Blob([JSON.stringify(data,null,2)],{type:'application/json'});const url=URL.createObjectURL(blob);
  const link=document.createElement('a');link.href=url;link.download=filename;link.click();setTimeout(()=>URL.revokeObjectURL(url),0);
}
const availableLevels=()=>levels.filter(level=>lessons.some(l=>l.id.startsWith(level.id.toLowerCase()+'-')));
const lessonsInLevel=id=>lessons.filter(l=>l.id.startsWith(id.toLowerCase()+'-'));
const completed=(group=lessons)=>group.filter(l=>isComplete(progress,l.id)).length;
const nextLesson=()=>{const resume=reader.lesson&&lessonById(reader.lesson);return resume&&!isComplete(progress,resume.id)?resume:lessons.find(l=>!isComplete(progress,l.id))||lessons[0];};
function persistReader(){return saveReader(storage,reader);}
const studyLabels={dialogue:'Listen',notes:'Understand',vocabulary:'Words',check:'Practice'};
const studySection={dialogue:'Dialogue',notes:'Notes',vocabulary:'Vocabulary',check:'Practice'};
const studyContinue={notes:'Continue to notes',vocabulary:'Continue to vocabulary',check:'Continue to practice'};
const nextStep=step=>STUDY_STEPS[STUDY_STEPS.indexOf(step)+1];
const lessonLink=(l)=>`#lesson/${l.id}`;
let voiceChoice='auto',playRate=1,activeAudioButton=null,downloadAbort=null;
try{
  const v=localStorage.getItem('haloindo.audio.voice');if(['auto','nina','omar'].includes(v))voiceChoice=v;
  const r=Number(localStorage.getItem('haloindo.audio.rate'));if([.75,1,1.25].includes(r))playRate=r;
}catch{}
const audio=(word,speaker='')=>`<button class="audio-btn" data-speak="${esc(word)}" data-speaker="${esc(speaker)}" aria-label="${h('Listen to {word}',{word})}" aria-pressed="false">${h("▶ Listen")}</button>`;
const audioReady=Object.keys(audioManifest.clips).length>0;
const setAudioStatus=text=>{const status=document.getElementById('audio-status');if(status)status.textContent=text;};
const audioPlayer=new AudioPlayer({status:setAudioStatus,onActive:b=>{
  if(activeAudioButton){activeAudioButton.setAttribute('aria-pressed','false');activeAudioButton.textContent=t("▶ Listen");}
  activeAudioButton=b;
  if(b){b.setAttribute('aria-pressed','true');b.textContent=t("■ Stop");}
}});
const audioSettings=(levelId,unitNo)=>`<div class="audio-settings"><div class="audio-options"><label>${h("Voice")} <select id="audio-voice"><option value="auto" ${voiceChoice==='auto'?'selected':''}>${h("Auto (dialogue)")}</option><option value="nina" ${voiceChoice==='nina'?'selected':''}>${h("Nina · Female")}</option><option value="omar" ${voiceChoice==='omar'?'selected':''}>${h("Omar · Male")}</option></select></label><label>${h("Speed")} <select id="audio-rate">${[.75,1,1.25].map(r=>`<option value="${r}" ${playRate===r?'selected':''}>${r}×</option>`).join('')}</select></label></div>${unitNo?`<button class="small-btn download-audio" data-download-unit="${unitNo}" data-download-level="${esc(levelId)}" ${isUnitAudioReady(lessonsForUnit(levelId,Number(unitNo)-1))?'':'disabled'}>${h("↓ Download unit audio")}</button><p id="download-status" class="small muted" role="status"></p>`:''}<p class="small muted" id="audio-status" role="status">${unitNo&&!isUnitAudioReady(lessonsForUnit(levelId,Number(unitNo)-1))?t("Some recorded audio is pending; device voice may be available."):audioReady?t("Listen to Indonesian pronunciation."):t("Recorded audio is pending; device voice may be available.")}</p></div>`;
function stopPlayback(){
  audioPlayer.stop();
  if('speechSynthesis' in window)window.speechSynthesis.cancel();
}
function refreshDownloadStatus(){
  const b=main.querySelector('[data-download-unit]'),status=main.querySelector('#download-status');
  if(!b||!status||!audioReady)return;
  const group=lessonsForUnit(b.dataset.downloadLevel,Number(b.dataset.downloadUnit)-1);
  if(!isUnitAudioReady(group)){status.textContent=t("Unit audio is not complete in this build.");return;}
  const clips=unitClips(group);
  cachedClips(clips).then(count=>{
    if(!b.isConnected||downloadAbort)return;
    const mb=(clips.reduce((n,c)=>n+c.bytes,0)/1048576).toFixed(1);
    status.textContent=count===clips.length?t("Unit audio available offline."):t('{count} / {total} clips saved · {size} MB total',{count,total:clips.length,size:mb});
    b.disabled=count===clips.length;
    if(b.disabled)b.textContent=t("✓ Unit audio downloaded");
  }).catch(()=>{if(b.isConnected)status.textContent=t("Offline storage is unavailable.");});
}
async function downloadUnit(b){
  if(downloadAbort){downloadAbort.abort();return;}
  const group=lessonsForUnit(b.dataset.downloadLevel,Number(b.dataset.downloadUnit)-1);
  if(!isUnitAudioReady(group))return;
  const clips=unitClips(group);
  const status=main.querySelector('#download-status');
  const ctrl=new AbortController();downloadAbort=ctrl;b.textContent=t("Cancel download");
  try{
    await downloadClips(clips,{signal:ctrl.signal,onProgress:(n,total)=>{if(status)status.textContent=t('Downloading {count} / {total} clips…',{count:n,total});}});
    if(status)status.textContent=t("Unit audio available offline.");
  }catch(error){if(status)status.textContent=error.name==='AbortError'?t("Download paused. Saved clips are kept."):t("Download failed. Connect to the internet and try again.");}
  finally{downloadAbort=null;if(b.isConnected)b.textContent=t("↓ Download unit audio");refreshDownloadStatus();}
}

function persist(){if(!saveProgress(storage,progress)){const status=document.getElementById('status');if(status)status.textContent=t("Progress could not be saved on this device.");}}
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
  return `<div class="path-stages">${stages.map(stage=>`<section class="path-stage ${stage.className}"><div class="stage-heading"><h3>${h(stage.name)}</h3><span>${stage.range}</span></div><div class="level-grid">${stage.ids.map(id=>{const l=levels.find(x=>x.id===id),group=lessonsInLevel(id),done=completed(group),ready=group.length>0;return `<a class="level-card ${ready?'active':''} ${id===currentLevel?'current-level':''}" href="#course/${id}"><div class="level-top"><span class="level-no">${id}</span>${arrowIcon}</div><div class="level-body"><h3>${esc(l.name)}</h3><p>${h('{units} units · {done}/{total} lessons',{units:l.units.length,done,total:group.length})}</p><div class="level-progress">${progressBar(group)}</div><span class="pill ${ready?'':'planned'}">${done===group.length&&ready?t("Complete"):id===currentLevel?(done?t("In progress"):t("Start here")):ready?t("Available"):t("Planned")}</span></div></a>`}).join('')}</div></section>`).join('')}</div>`;
}
function progressBar(group=lessons){return `<div class="bar" role="progressbar" aria-label="${h("Lessons completed")}" aria-valuenow="${completed(group)}" aria-valuemin="0" aria-valuemax="${group.length||1}"><span style="width:${group.length?100*completed(group)/group.length:0}%"></span></div>`}
function home(){
 const next=nextLesson(),done=completed(),[lev,unitNo,lessonNo]=next.id.split('-'),level=levels.find(l=>l.id===lev.toUpperCase()),group=lessonsInLevel(level.id);
 const unit=level.units[Number(unitNo)-1],allDone=done===lessons.length,hasResume=reader.lesson===next.id&&!isComplete(progress,next.id),savedWords=Object.keys(progress.cards).length;
 return `<div class="today-header"><div><div class="today-context"><span class="welcome-flag" aria-hidden="true"></span> Bahasa Indonesia</div><h1 lang="id" dir="ltr">Selamat datang<span class="brand-dot">!</span></h1><p>${h("Learn Indonesian, at your pace.")}</p></div><a class="today-level" href="#course/${level.id}"><strong>${level.id}</strong><span>${esc(level.name)}</span>${arrowIcon}</a></div>
 <div class="today-layout"><section class="study-card calm-study" aria-label="${h("Next lesson")}"><div class="signature-cover"><img class="home-cover" src="assets/brand/conversation-atelier.webp" alt="${h("Editorial illustration of a conversation over coffee")}" width="1536" height="1024" decoding="async" fetchpriority="high"><p class="section-kicker">${allDone?t("Review a lesson"):hasResume?t("Pick up where you left off"):t("Your next lesson")}</p><a class="art-info" href="#more/sources" aria-label="${h("About the editorial artwork")}">${h("Artwork")} <span aria-hidden="true">ⓘ</span></a></div><div class="signature-study-body"><p class="study-unit">${h('{unit} · Lesson {number} of 4',{unit,number:Number(lessonNo)})}</p><h2>${esc(next.title)}</h2><p class="study-goal">${esc(next.subtitle)}</p><div class="calm-progress"><div><span>${h("Level")} ${level.id}</span><span>${h('{done} of {total} lessons',{done:completed(group),total:group.length})}</span></div>${progressBar(group)}</div><a class="primary" href="${lessonLink(next)}">${allDone?t("Review lessons"):hasResume?t("Resume lesson"):done?t("Continue learning"):t("Start lesson")} ${arrowIcon}</a></div></section>
 <div class="today-secondary"><div class="section-head"><h2>${h("Your practice")}</h2></div><div class="signature-shortcuts"><a class="today-row quick-review" href="#cards"><span class="today-icon review-icon" aria-hidden="true">Aa</span><span><strong>${h("Review words")}</strong><small>${savedWords?h(savedWords===1?'{count} saved word':'{count} saved words',{count:savedWords}):t("Save words as you learn")}</small></span>${arrowIcon}</a><a class="today-row" href="#progress"><span class="today-icon progress-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M4 19h16M7 15v-4m5 4V7m5 8V4" stroke-linecap="round"/></svg></span><span><strong>${h("Your progress")}</strong><small>${h('{done} of {total} lessons complete',{done,total:lessons.length})}</small></span>${arrowIcon}</a></div>
 <a class="today-discover overview-discovery" href="#more/explore"><img src="assets/brand/archipelago-atelier.webp" alt="" width="1536" height="1024" loading="lazy"><span><strong>${h("Explore Indonesia")}</strong><small>${h("Culture, stories & everyday language")}</small></span><span class="discover-arrow">${arrowIcon}</span></a></div></div>
 <section class="learn-library"><h2>${h("Learn at your pace")}</h2><details class="quiet-disclosure path-section"><summary><span>${bookIcon}<span><strong>${h("Browse all levels")}</strong><small>${h("A1–C2 · 64 units")}</small></span></span></summary>${levelCards(level.id)}</details><a class="today-row exam-shortcut" href="#exam"><span class="today-icon exam-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="5" y="3" width="14" height="18" rx="2"/><path d="m8 11 3 3 5-5M8 17h8" stroke-linecap="round" stroke-linejoin="round"/></svg></span><span><strong>${h("Level exams")}</strong><small>${h("A1–C2 practice assessments")}</small></span>${arrowIcon}</a></section>`
}
function course(levelId,unitNo){const l=levels.find(x=>x.id===levelId)||levels[0];const groups=l.units.map((unit,i)=>({unit,lessons:lessonsForUnit(l.id,i)}));const available=groups.filter(g=>g.lessons.length).length;const activeUnit=Number(unitNo)||Math.max(1,groups.findIndex(g=>g.lessons.some(ls=>!isComplete(progress,ls.id)))+1);return `<div class="header course-header" data-level="${l.id}"><div><div class="eyebrow">${h("Course")}</div><h1>${l.id} · ${esc(l.name)}</h1><p class="muted">${esc(l.goal)}</p></div><div class="course-count"><strong>${completed(lessonsInLevel(l.id))}/${lessonsInLevel(l.id).length}</strong><span class="small muted">${h("Lessons completed")}</span>${progressBar(lessonsInLevel(l.id))}</div></div><div class="levels" aria-label="${h("Course levels")}">${levels.map(x=>`<a href="#course/${x.id}" class="${x.id===l.id?'selected':''}" ${x.id===l.id?'aria-current="page"':''}>${x.id}</a>`).join('')}</div><div class="section-head"><h2>${h("Units")}</h2><span class="small muted">${h('{count} of {total} available',{count:available,total:l.units.length})}</span></div><div class="unit-list">${groups.map((g,i)=>{const ready=g.lessons.length>0;const passed=g.lessons.filter(ls=>isComplete(progress,ls.id)).length;const summary=`<div class="unit-title"><span class="unit-num">${String(i+1).padStart(2,'0')}</span><div><h3>${esc(g.unit)}</h3><p class="small muted">${ready?h('{done} / {total} completed',{done:passed,total:g.lessons.length}):t("Not released yet")}</p></div></div><span class="pill ${ready?'':'planned'}">${ready?(passed===g.lessons.length?t("Complete"):t("Available")):t("Planned")}</span>`;return ready?`<details class="unit ready ${activeUnit===i+1?'current-unit':''}" ${activeUnit===i+1?'open':''}><summary class="unit-summary">${summary}</summary><div class="lesson-list">${g.lessons.map((ls,j)=>`<a class="lesson-row" href="${lessonLink(ls)}"><div><strong>${j+1}. ${esc(ls.title)}</strong><p class="small muted">${esc(ls.subtitle)}</p></div><span class="lesson-check" aria-label="${isComplete(progress,ls.id)?h("Completed"):h("Open lesson")}">${isComplete(progress,ls.id)?'✓':'→'}</span></a>`).join('')}</div></details>`:`<section class="unit"><div class="unit-summary">${summary}</div></section>`}).join('')}</div>`}
function lesson(l){const [levelKey,unitNo,lessonNo]=l.id.split("-");const level=levels.find(x=>x.id===levelKey.toUpperCase());const unit=level.units[Number(unitNo)-1];return `<div class="breadcrumbs"><a href="#course/${level.id}">${level.id}</a> / <a href="#course/${level.id}/${unitNo}">${esc(unit)}</a> / ${h('Lesson {number}',{number:Number(lessonNo)})}</div><div class="lesson-heading reader-heading"><div><h1 class="lesson-title" data-lesson-id="${esc(l.id)}">${esc(l.title)}</h1><p class="lesson-sub">${esc(l.subtitle)}</p></div>${isComplete(progress,l.id)?`<span class="pill">${h("✓ Completed")}</span>`:''}</div>
 <div class="reader-tools"><span id="reader-step-label" aria-live="polite"></span><button type="button" class="reader-mode" data-reader-mode aria-pressed="false">${h("Full lesson")}</button></div><div class="reader-steps lesson-jumps" aria-label="${h("Lesson sections")}">${STUDY_STEPS.map((step,i)=>`<button class="jump-button" type="button" data-jump="lesson-${step}" aria-label="${h(studySection[step])}"><span>${i+1}</span><span>${h(studyLabels[step])}</span></button>`).join('')}</div><section class="panel lesson-panel" id="lesson-dialogue" tabindex="-1"><div class="section-head"><h2>${h("Dialogue")}</h2><span class="small muted">${h("Read & listen")}</span></div><div class="dialogue">${l.dialogue.map(([speaker,id,en])=>`<div class="utterance"><div class="avatar" aria-label="${h('Speaker {speaker}',{speaker})}">${speaker}</div><div class="line"><strong lang="id" dir="ltr">${esc(id)}</strong><p>${esc(en)}</p></div>${audio(id,speaker)}</div>`).join('')}</div><p id="status" role="status" class="status"></p><details class="reader-audio"><summary>${h("Audio settings & offline download")}</summary>${audioSettings(level.id,unitNo).replace(/<p class="small muted" id="audio-status"[^>]*>.*?<\/p>/,'')}</details></section><section class="panel mar-top lesson-panel" id="lesson-notes" tabindex="-1"><div class="section-head"><h2>${h("Language notes")}</h2></div>${l.notes.map(([title,note])=>`<div class="note"><h3>${esc(title)}</h3><p>${esc(note)}</p></div>`).join('')}</section><section class="panel mar-top lesson-panel" id="lesson-vocabulary" tabindex="-1"><h2>${h("Vocabulary")}</h2><div class="words">${l.words.map(([id,en])=>`<div class="word-row"><div class="word-copy"><strong lang="id" dir="ltr">${esc(id)}</strong><p>${esc(en)}</p></div>${audio(id)}<button class="small-btn card-btn" data-card="${esc(id)}" aria-pressed="${Boolean(progress.cards[id])}">${progress.cards[id]?t("✓ Saved"):t("+ Save")}</button></div>`).join('')}</div></section>${l.task?`<section class="panel mar-top reader-task" data-practice-task tabindex="-1"><h2>${h("Speak or write")}</h2><p class="muted">${h("Practice independently. This task is not automatically scored.")}</p><p class="practice-task">${esc(l.task)}</p></section>`:''}<section class="panel mar-top lesson-panel" id="lesson-check" tabindex="-1"><h2>${h("Check your understanding")}</h2><p class="small muted">${h("Answer all questions. A score of 70% or higher completes the lesson.")}</p><form id="quiz" class="quiz">${l.quiz.map((q,i)=>`<fieldset class="question"><legend>${i+1}. ${esc(q.q)}</legend>${q.options.map((o,j)=>`<label class="option"><input type="radio" name="q${i}" value="${j}" ${validAnswer(reader,l.quiz,i)===j?'checked':''} required><span${choiceAttributes('lesson.'+l.id+'.quiz.'+i+'.option.'+j)}>${esc(o)}</span></label>`).join('')}</fieldset>`).join('')}<div><button class="primary" type="submit">${h("Check answers")}</button></div></form><div id="quiz-result" aria-live="polite"></div></section><p class="small muted reader-audio-status" id="audio-status" role="status"></p><div class="reader-footer" id="reader-footer"></div>`}
function cards(){const saved=vocabularyCards(progress.cards);if(!saved.length)return `<div class="header"><div><div class="eyebrow">${h("Practice")}</div><h1>${h("Your vocabulary")}</h1></div></div><div class="panel empty"><div class="empty-icon" aria-hidden="true">Aa</div><h2>${h("No saved words yet")}</h2><p>${h("Save words from any lesson to practice them here.")}</p><a class="primary" href="#course/A1">${h("Open first unit")}</a></div>`;cardIndex=((cardIndex%saved.length)+saved.length)%saved.length;let c=saved[cardIndex];return `<div class="header"><div><div class="eyebrow">${h("Practice")}</div><h1>${h("Your vocabulary")}</h1><p class="muted">${h('{count} saved words · Flashcard practice',{count:saved.length})}</p></div></div><section class="panel vocabulary-workspace"><div class="section-head"><h2>${h("Review cards")}</h2><span class="small muted">${cardIndex+1} / ${saved.length}</span></div><div class="card-face"><div><span class="card-language">${cardFlipped?h(locales.find(entry=>entry.id===getUiLocale()).native):'Bahasa Indonesia'}</span><strong lang="${cardFlipped?getUiLocale():'id'}" dir="auto">${esc(cardFlipped?c.en:c.id)}</strong><p class="muted">${cardFlipped?h("Meaning"):t("Think of the meaning")}</p></div></div><div class="flashcard-actions"><button class="primary" data-flip>${cardFlipped?t("Show Indonesian"):t("Reveal meaning")}</button><div class="flashcard-controls"><button class="secondary" data-card-prev>${h("Previous")}</button>${audio(c.id)}<button class="secondary" data-card-next>${h("Next")}</button></div><button class="small-btn card-btn flashcard-remove" data-card="${esc(c.id)}" aria-pressed="true">${h("Remove")}</button></div>${audioSettings()}</section>`}
function progressPage(){
  const sections=availableLevels().map(level=>{
    const group=lessonsInLevel(level.id);
    return `<details class="panel quiet-disclosure progress-detail"><summary><h2>${h('{level} · {name} course',{level:level.id,name:level.name})}</h2></summary><p class="muted">${h('{done} / {total} completed',{done:completed(group),total:group.length})}</p>${progressBar(group)}<div class="unit-list">${level.units.map((u,i)=>{
      const unit=lessonsForUnit(level.id,i);
      return `<details class="unit ready" ${i===0?"open":""}><summary class="unit-summary"><div class="unit-title"><div><h3>${esc(u)}</h3><p class="small muted">${h('{done} / {total} completed',{done:completed(unit),total:unit.length})}</p></div></div></summary><div class="lesson-list">${unit.map(l=>`<a class="lesson-row" href="${lessonLink(l)}"><div><strong>${esc(l.title)}</strong><p class="small muted">${progress.completed[l.id]===undefined?t("Not attempted"):h('Best score: {score}%',{score:progress.completed[l.id]})}</p></div><span class="lesson-check">${isComplete(progress,l.id)?'✓':'→'}</span></a>`).join('')}</div></details>`;
    }).join('')}</div></details>`;
  }).join('');
  return `<div class="header"><div><div class="eyebrow">${h("Your learning")}</div><h1>${h("Progress")}</h1><p class="muted">${h("Progress is saved on this device.")}</p></div></div><div class="panel progress-summary"><div class="progress-hero-tag"><span class="welcome-flag" aria-hidden="true"></span> Bahasa Indonesia</div><div class="section-head"><h2>${h("Course completion")}</h2><strong class="progress-percent">${percentage(completed(),lessons.length)}%</strong></div>${progressBar()}<div class="stats"><div class="stat"><strong>${completed()}/${lessons.length}</strong><span>${h("Lessons completed")}</span></div><div class="stat"><strong>${Object.keys(progress.cards).length}</strong><span>${h("Saved words")}</span></div><div class="stat"><strong>${availableLevels().length}</strong><span>${h("Course levels")}</span></div></div></div><section class="level-breakdown mar-top"><div class="section-head"><h2>${h("Progress by level")}</h2></div><div class="level-breakdown-list">${availableLevels().map(l=>{const g=lessonsInLevel(l.id);return `<a href="#course/${l.id}"><strong>${l.id}</strong><div><h3>${esc(l.name)}</h3>${progressBar(g)}</div><span>${completed(g)}/${g.length}</span></a>`}).join('')}</div></section><a class="today-row exam-shortcut" href="#exam"><span><strong>${h("Exam history & practice")}</strong><small>${h("All six levels")}</small></span>${arrowIcon}</a><section class="progress-details mar-top"><h2>${h("Lesson details")}</h2>${sections}</section><section class="panel mar-top"><p id="status" role="status" class="status"></p><button class="secondary" id="export">${h("Export progress")}</button></section>`;
}
function syncReader({focus=false}={}){
 if(main.dataset.view!=='lesson')return;
 const guided=reader.mode==='guided',step=reader.step,index=STUDY_STEPS.indexOf(step);
 main.dataset.readerMode=reader.mode;
 for(const part of STUDY_STEPS){const panel=document.getElementById('lesson-'+part);if(panel)panel.hidden=guided&&part!==step;}
 const task=main.querySelector('[data-practice-task]');if(task)task.hidden=guided&&step!=='check';
 main.querySelectorAll('[data-jump]').forEach(b=>{const current=b.dataset.jump==='lesson-'+step;b.toggleAttribute('data-current',guided&&current);if(guided&&current)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current');});
 const toggle=main.querySelector('[data-reader-mode]');toggle.textContent=guided?t("Full lesson"):t("Step by step");toggle.setAttribute('aria-pressed',String(!guided));
 main.querySelector('#reader-step-label').textContent=guided?t('Step {number} of {total}',{number:index+1,total:STUDY_STEPS.length}):t("All lesson sections");
 const audioPanel=main.querySelector('.reader-audio');if(!guided&&audioPanel)audioPanel.open=true;
 main.querySelector('#reader-footer').innerHTML=guided?`<div class="reader-footer-inner">${index?`<button type="button" class="secondary" data-reader-prev>${h("Back")}</button>`:`<a class="secondary" href="#home">${h("Pause")}</a>`}${nextStep(step)?`<button type="button" class="primary" data-reader-next>${h(studyContinue[nextStep(step)])} ${arrowIcon}</button>`:`<a href="#home" class="reader-pause">${h("Pause lesson")}</a>`}</div>`:'';
 if(focus){const panel=step==='check'&&task?task:document.getElementById('lesson-'+step);if(panel){panel.focus({preventScroll:true});panel.scrollIntoView({behavior:'instant',block:'start'});}}
}
function selectReaderStep(step){if(!STUDY_STEPS.includes(step))return;stopPlayback();reader={...reader,step};persistReader();syncReader({focus:true});}
function render({scroll=false}={}){clearInterval(examTimer);examTimer=null;stopPlayback();downloadAbort?.abort();let [view,id,unitNo]=location.hash.slice(1).split('/');main.dataset.view=view||'home';delete main.dataset.readerMode;
 const expiredId=view==='exam'&&unitNo==='take'&&examState.active[id]?.deadline<=Date.now()?examState.active[id].id:null;
 expireAttempts();
 if(expiredId){location.replace('#exam/'+id+'/result/'+expiredId);return;}
if(view==='lesson'){let l=lessonById(id);if(l){setNav('course');reader=enterLesson(reader,l.id);persistReader();main.innerHTML=lesson(l);syncReader();refreshDownloadStatus();if(scroll)window.scrollTo(0,0);return}else view='course';}if(view==='course'){const level=levels.find(l=>l.id===id)||(id?levels[0]:levels.find(l=>l.id===nextLesson().id.slice(0,2).toUpperCase())||levels[0]);main.innerHTML=course(level.id,unitNo)+`<a class='today-row exam-shortcut' href='#exam/${esc(level.id)}'><span><strong>${h("Practice exam")}</strong><small>${h("Test your understanding of this level")}</small></span>${arrowIcon}</a>`;}else if(view==='cards')main.innerHTML=cards();else if(view==='progress')main.innerHTML=progressPage();else if(view==='exam'){
  main.innerHTML=renderExam(location.hash.slice(1).split('/').slice(1),examState);
  view='home';if(main.querySelector('#level-exam')){tickExam(id);examTimer=setInterval(()=>tickExam(id),500);}else refreshExamDownloads();
}else if(view==='more'){
  const parts=location.hash.slice(1).split('/').slice(1);
  main.innerHTML=renderMore(parts,moreState,{levels:availableLevels(),audioSettings,});
  if(parts[0]==='offline'){refreshDownloadStatus();refreshOfflineStatus();}
}else{view='home';main.innerHTML=home()}setNav(view);if(scroll)window.scrollTo(0,0);}
async function speak(word,speaker,b){
  if(activeAudioButton===b){stopPlayback();setAudioStatus(t('Stopped.'));return;}
  stopPlayback();
  const voice=voiceFor(voiceChoice,speaker);
  if(clipFor(word,voice))return audioPlayer.play(word,voice,playRate,b);
  // Only used by source-only builds or future lessons without recorded audio.
  if(!('speechSynthesis' in window)||!('SpeechSynthesisUtterance' in window)){setAudioStatus(t("Speech is not supported by this browser."));return;}
  const installed=speechSynthesis.getVoices().find(v=>v.lang.toLowerCase().startsWith('id'));
  if(!installed){setAudioStatus(t("Recorded audio is pending and no Indonesian device voice is installed."));return;}
  const u=new SpeechSynthesisUtterance(word);u.lang='id-ID';u.voice=installed;u.rate=playRate;
  audioPlayer.onActive(b);u.onend=()=>{audioPlayer.onActive(null);setAudioStatus(t('Finished.'));};
  u.onerror=()=>{audioPlayer.onActive(null);setAudioStatus(t("Device speech could not be played."));};
  speechSynthesis.speak(u);setAudioStatus(t("Playing device-generated Indonesian speech."));
}
main.addEventListener('change',e=>{
  if(/^q\d+$/.test(e.target.name)&&e.target.closest('#quiz')){
    reader={...reader,answers:{...reader.answers,[Number(e.target.name.slice(1))]:Number(e.target.value)}};persistReader();return;
  }
  if(e.target.name==='more-language'&&resolveLocale(e.target.value)===e.target.value){
    selectLocale(e.target);return;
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
  if(e.target.id==='audio-voice'){voiceChoice=e.target.value;stopPlayback();setAudioStatus(t("Voice selected."));try{localStorage.setItem('haloindo.audio.voice',voiceChoice);}catch{}}
  if(e.target.id==='audio-rate'){playRate=Number(e.target.value);audioPlayer.setRate(playRate);try{localStorage.setItem('haloindo.audio.rate',String(playRate));}catch{}}
});
main.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
  if(b.hasAttribute('data-reader-mode')){reader={...reader,mode:reader.mode==='guided'?'full':'guided'};persistReader();syncReader({focus:false});return;}
  if(b.hasAttribute('data-reader-next')||b.hasAttribute('data-reader-prev')){const index=STUDY_STEPS.indexOf(reader.step)+(b.hasAttribute('data-reader-next')?1:-1);selectReaderStep(STUDY_STEPS[index]);return;}
  if(b.dataset.jump){if(reader.mode==='guided'){selectReaderStep(b.dataset.jump.replace('lesson-',''));return;}const target=document.getElementById(b.dataset.jump);if(target){target.focus({preventScroll:true});target.scrollIntoView({block:'start',behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});}return;}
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
    const saved=persistExams();main.querySelector('#review-save-status').textContent=saved?t("Self-assessment saved on this device."):t("Could not save self-assessment.");return;
  }
  if(b.dataset.saveArticle&&articleById(b.dataset.saveArticle)){
    moreState=toggleArticle(moreState,b.dataset.saveArticle,articleIds);persistMore();
    const saved=moreState.saved.includes(b.dataset.saveArticle);b.setAttribute('aria-pressed',String(saved));b.textContent=saved?t("✓ Saved"):t("+ Save");return;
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
  if(b.dataset.speak){speak(b.dataset.speak,b.dataset.speaker,b);return}if(b.hasAttribute('data-download-unit')){downloadUnit(b);return}if(b.dataset.card){progress=toggleCard(progress,b.dataset.card);persist();if(location.hash==='#cards'){cardFlipped=false;render()}else{b.setAttribute('aria-pressed',Boolean(progress.cards[b.dataset.card]));b.textContent=progress.cards[b.dataset.card]?t("✓ Saved"):t("+ Save")}return}if(b.hasAttribute('data-flip')){cardFlipped=!cardFlipped;render();return}if(b.hasAttribute('data-card-prev')||b.hasAttribute('data-card-next')){cardIndex+=b.hasAttribute('data-card-prev')?-1:1;cardFlipped=false;render();return}if(b.id==='export'){const blob=new Blob([JSON.stringify(progress,null,2)],{type:'application/json'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='haloindo-progress.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),0)}});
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
    const best=main.querySelector('.more-best');if(best)best.textContent=t('Best score: {score}%',{score:moreState.bestQuiz});
    return;
  }
  if(e.target.id!=='quiz')return;e.preventDefault();const l=lessonById(location.hash.split('/')[1]);if(!l)return;const form=new FormData(e.target);const answers=l.quiz.map((_,i)=>Number(form.get('q'+i)));const score=calculateScore(l.quiz,answers);progress=recordResult(progress,l.id,score);persist();if(score>=70){reader={...reader,answers:{}};persistReader();}e.target.querySelectorAll('fieldset').forEach((f,i)=>{f.querySelectorAll('.option').forEach((op,j)=>{op.classList.remove('correct','wrong');if(j===l.quiz[i].answer)op.classList.add('correct');else if(j===answers[i])op.classList.add('wrong')})});const next=lessons[lessons.indexOf(l)+1];const output=document.getElementById('quiz-result');output.innerHTML=`<div class="result ${score<70?'fail':''}">${score}% · ${score>=70?t("Lesson completed!"):t("Keep practicing. Try again.")}</div>${score>=70?`<div class="actions"><a class="primary" href="${next?lessonLink(next):'#progress'}">${next?t("Next lesson →"):t("View progress")}</a></div>`:''}`;});
document.querySelector('.skip').addEventListener('click',e=>{e.preventDefault();main.focus();});
async function start(){
  const requested=moreState.language;
  try{
    useLocaleContent(await loadLocaleContent(requested));
  }catch{
    moreState={...moreState,language:'en'};
  }
  applyMorePreferences();
  window.addEventListener('hashchange',()=>{render({scroll:true});window.scrollTo(0,0);main.focus({preventScroll:true});});
  render();
  if(requested!==moreState.language){
    const status=main.querySelector('#more-status');
    if(status)status.textContent=t('Could not load this language. Try again.');
  }
}
start();
if('serviceWorker'in navigator){navigator.serviceWorker.addEventListener('controllerchange',refreshOfflineStatus);navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}).then(registration=>registration.update()).catch(()=>{});}
