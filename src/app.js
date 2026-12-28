import {label, glyph, unitIcon, illustration, refreshChrome, welcome, practiceLinks, audioControls} from './journal.js?v=1.2.0';
import {t,h,setUiLocale, getUiLocale, updateShell} from './ui.js?v=1.2.0';
import {levels,lessons,lessonById,totalUnits,targetLessons,lessonsForUnit,vocabularyCards,
  articles,articleById,culturalQuiz,examFor,loadLocaleContent,useLocaleContent,localeContentURL,choiceAttributes} from './content.js?v=1.2.0';
import {audioManifest,AudioPlayer,clipFor,voiceFor,unitClips,isUnitAudioReady,downloadClips,cachedClips} from './audio.js?v=1.2.0';
import {STORAGE_KEY,loadProgress,updateProgress,isComplete,recordResult,calculateScore,setCard,migrateLevelId,migrateLessonId} from './progress.js?v=1.2.0';
import {renderMore,displayCultureResult} from './more.js?v=1.2.0';
import {loadMore,saveMore,toggleArticle,scoreCulture} from './more-state.js?v=1.2.0';
import {loadExams,saveExams,startExam,answerExam,finishExam,expireExams,updateSelfReview} from './exam-state.js?v=1.2.0';
import {examOverview,renderExam,remainingTime} from './exams.js?v=1.2.0';
import {loadReader,saveReader,enterLesson,validAnswer,STUDY_STEPS} from './study-state.js?v=1.2.0';
import {locales,resolveLocale} from './locales.js?v=1.2.0';
import {bipaLevelProfile,bipaUnitGuide} from './bipa-skl.js?v=1.2.0';
import {at} from './active-i18n.js?v=1.2.0';
import {loadSrs,saveSrs,reviewCard,previewIntervals,cumulativeDeck,dueCards,srsStats} from './srs.js?v=1.2.0';
import {renderActivePracticePanel} from './active-practice.js?v=1.2.0';
import {ShadowingRecorder,renderShadowingWidget} from './shadowing.js?v=1.2.0';
const main=document.getElementById('main');const storage={getItem:k=>window.localStorage.getItem(k),setItem:(k,v)=>window.localStorage.setItem(k,v)};let progress=loadProgress(storage);let reader=loadReader(storage);let cardIndex=0,cardFlipped=false;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
const articleIds=articles.map(a=>a.id);
let moreState=loadMore(storage,articleIds);
let srsState=loadSrs(storage);
let activePracticeState={lessonId:null,tab:'builder',index:0,picked:[],typed:'',checked:false,revealed:false};
const shadowRecorder=new ShadowingRecorder();
function persistSrs(){return saveSrs(storage,srsState);}
function resetActivePractice(lessonId,tab='builder',index=0){
  activePracticeState={lessonId,tab,index,picked:[],typed:'',checked:false,revealed:false};
}
function rerenderActiveStudio(l){
  const existing=main.querySelector('#active-practice-studio');
  if(!existing||!l)return;
  const wrap=document.createElement('div');
  wrap.innerHTML=renderActivePracticePanel(l,activePracticeState);
  const nextNode=wrap.firstElementChild;
  if(existing.hidden)nextNode.hidden=true;
  existing.replaceWith(nextNode);
}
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
  refreshChrome(moreState.theme==='night');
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
    const shell='haloindo-v1.2.0';
    const ready=navigator.serviceWorker.controller&&await caches.has(shell);
    const cache=ready?await caches.open(shell):null;
    const translations=locales.filter(l=>l.available&&l.id!=='en').map(l=>localeContentURL(l.id));
    const assets=['./index.html','./src/app.js?v=1.2.0','./src/content.js?v=1.2.0',
      './src/ui.js?v=1.2.0','./src/ui-messages.js?v=1.2.0',...translations];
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
  clearDialogue();
  audioPlayer.stop();
  shadowRecorder.stopPlayback();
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

let dialogueQueue=[];
function clearDialogue(){
 dialogueQueue=[];
 const button=main.querySelector('[data-dialogue-play]');
 if(button){
   button.innerHTML=glyph('play')+label('play');
   button.setAttribute('aria-pressed','false');
 }
}
async function advanceDialogue(){
 const button=dialogueQueue.shift();
 if(!button){clearDialogue();return;}
 const queue=dialogueQueue;
 const voice=voiceFor(voiceChoice,button.dataset.speaker);
 const started=await audioPlayer.play(button.dataset.speak,voice,playRate,button);
 if(!started&&queue===dialogueQueue)clearDialogue();
}
audioPlayer.audio.addEventListener('ended',advanceDialogue);
audioPlayer.audio.addEventListener('error',clearDialogue);
function toggleDialogue(b){
 const stop=b.getAttribute('aria-pressed')==='true';
 stopPlayback();
 if(stop)return;
 b.setAttribute('aria-pressed','true');
 b.textContent=t('■ Stop');
 dialogueQueue=[...main.querySelectorAll('.utterance [data-speak]')];
 advanceDialogue();
}

async function persist(change){
  let result;
  try{result=await updateProgress(storage,change,{locks:navigator.locks,fallback:progress});}
  catch{result={progress:change(progress),saved:false};}
  progress=result.progress;
  if(!result.saved){const status=document.getElementById('status');if(status)status.textContent=t("Progress could not be saved on this device.");}
}
window.addEventListener('storage',event=>{
  if(event.storageArea!==window.localStorage||![STORAGE_KEY,null].includes(event.key))return;
  // Do not rerender an active quiz or stop audio. The next render uses the
  // latest state, and each write rereads again under the lock.
  progress=loadProgress(storage);
});
function setNav(view){document.querySelectorAll('nav a').forEach(a=>{if(a.dataset.view===view)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});}
const levelLabel=id=>String(id).replace(/^BIPA(\d)$/,'BIPA $1');
const stages=[
  {name:'Basic',range:'BIPA 1–2',ids:['BIPA1','BIPA2'],className:'foundation'},
  {name:'Intermediate',range:'BIPA 3–4',ids:['BIPA3','BIPA4'],className:'independent'},
  {name:'Advanced',range:'BIPA 5–7',ids:['BIPA5','BIPA6','BIPA7'],className:'proficient'}
];
const percentage=(done,total)=>total?Math.round(done*1000/total)/10:0;
const arrowIcon='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6"/></svg>';
const bookIcon='<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 6a8 8 0 0 0-9-2v15a8 8 0 0 1 9 2 8 8 0 0 1 9-2V4a8 8 0 0 0-9 2v15M6 8l3 1m-3 3 3 1m6-4 3-1m-3 5 3-1"/></svg>';
function levelCards(currentLevel){
  return `<div class="path-stages">${stages.map(stage=>`<section class="path-stage ${stage.className}"><div class="stage-heading"><h3>${h(stage.name)}</h3><span>${stage.range}</span></div><div class="level-grid">${stage.ids.map(id=>{const l=levels.find(x=>x.id===id),group=lessonsInLevel(id),done=completed(group),ready=group.length>0;return `<a class="level-card ${ready?'active':''} ${id===currentLevel?'current-level':''}" href="#course/${id}"><div class="level-top"><span class="level-no">${levelLabel(id)}</span>${arrowIcon}</div><div class="level-body"><h3>${esc(l.name)}</h3><p>${h('{units} units · {done}/{total} lessons',{units:l.units.length,done,total:group.length})}</p><div class="level-progress">${progressBar(group)}</div><span class="pill ${ready?'':'planned'}">${done===group.length&&ready?t("Complete"):id===currentLevel?(done?t("In progress"):t("Start here")):ready?t("Available"):t("Planned")}</span></div></a>`}).join('')}</div></section>`).join('')}</div>`;
}
function progressBar(group=lessons){return `<div class="bar" role="progressbar" aria-label="${h("Lessons completed")}" aria-valuenow="${completed(group)}" aria-valuemin="0" aria-valuemax="${group.length||1}"><span style="width:${group.length?100*completed(group)/group.length:0}%"></span></div>`}
function unitOf(lesson){
 const [key,number]=lesson.id.split('-');
 const level=levels.find(item=>item.id===key.toUpperCase());
 const unit=Number(number)-1;
 return {level,unit,group:lessonsForUnit(level.id,unit)};
}

function unitPanel(next){
 const {level,unit,group}=unitOf(next);
 const done=completed(group);
 return `<section class="j-panel j-path">
   <a class="j-kicker" href="#course/${level.id}/${unit+1}">${levelLabel(level.id)} · ${h('Unit')} ${unit+1}</a>
   <h2>${esc(level.units[unit])}</h2>
   <div class="j-between"><span>${h('{done} of {total} lessons',{done,total:group.length})}</span><b>${percentage(done,group.length)}%</b></div>
   ${progressBar(group)}
   ${group.map((lesson,i)=>{
     const done=isComplete(progress,lesson.id);
     const active=!done&&next.id===lesson.id;
     const status=done?'done':active?'now':'';
     const marker=done?glyph('check'):active?glyph('play'):i+1;
     return `<a class="j-step ${status}" href="${lessonLink(lesson)}"><span class="j-node">${marker}</span><span>${esc(lesson.title)}</span>${glyph('next')}</a>`;
   }).join('')}
 </section>`;
}

function storyLinks(){
 const ids=['rice-and-street-food','islands-and-regions','temples-and-the-past'];
 return `<section><div class="j-between"><h2>${h("Explore Indonesia")}</h2><a class="j-link" href="#more/explore">${label('all')}</a></div>
 <div class="j-places">${ids.map((id,i)=>`<a class="j-place" href="#more/article/${id}"><img src="${illustration(i+1)}" alt=""><b>${esc(articleById(id).title)}</b></a>`).join('')}</div></section>`;
}

function dailyWord(next){
 const {group}=unitOf(next);
 const date=new Date();
 const days=Date.UTC(date.getFullYear(),date.getMonth(),date.getDate())/86400000;
 const words=group.flatMap(item=>item.words);
 const [word,meaning]=words[days%words.length];
 const saved=Boolean(progress.cards[word]);
 return `<section class="j-panel j-note">
 <div class="j-between"><span class="j-kicker">${label('daily')}</span>
 <button class="j-bookmark" data-card="${esc(word)}" aria-label="${h('Saved words')}" aria-pressed="${saved}">${glyph('bookmark')}</button></div>
 <h3 lang="id" dir="ltr">${esc(word)}</h3><p>${esc(meaning)}</p>
 ${audio(word)}<div id="audio-status" class="small muted" role="status"></div>
 </section>`;
}

function home(){
 const next=nextLesson();
 const {level,unit}=unitOf(next);
 const lessonNo=Number(next.id.split('-')[2]);
 const done=completed();
 const hasResume=reader.lesson===next.id&&!isComplete(progress,next.id);
 const srsInfo=srsStats(cumulativeDeck(lessons,progress),srsState);
 const srsShortcut=srsInfo.due>0?`<a class="today-row srs-shortcut" href="#cards/srs"><span class="today-icon srs-icon" aria-hidden="true">↻</span><span><strong>${esc(at('dueHomeTitle'))}</strong><small>${esc(at('dueHomeSub',{count:srsInfo.due}))}</small></span>${arrowIcon}</a>`:'';
 const start=done===lessons.length?t('Review lessons'):hasResume?t('Resume lesson'):done?t('Continue learning'):t('Start lesson');
 return `<div class="j-home">
 <div class="j-top">
  <a href="#course/${level.id}"><span class="welcome-flag" aria-hidden="true"></span> Bahasa Indonesia <b>${levelLabel(level.id)}</b></a>
 </div>
 ${welcome()}
 <div class="j-dashboard">
  <div class="j-content">
   <section class="j-feature study-card ${next.id==='bipa1-01-01'?'first':''}">
    ${next.id==="bipa1-01-01"?'<img src="assets/journal/scene0.webp" alt="" fetchpriority="high">':unitIcon(level.id,unit)}
    <div class="j-copy">
      <div class="j-kicker">${h('Unit')} ${unit+1} · ${h('Lesson {number}',{number:lessonNo})}</div>
      <h2>${esc(next.title)}</h2><p>${esc(next.subtitle)}</p>
      <a class="primary" href="${lessonLink(next)}">${glyph('play')}${start}</a>
    </div>
   </section>
   ${practiceLinks(next.id)}
   ${storyLinks()}
  </div>
  <div class="j-right">${unitPanel(next)}${dailyWord(next)}</div>
 </div></div>
 <section class="learn-library"><h2>${h("Learn at your pace")}</h2><details class="quiet-disclosure path-section"><summary><span>${bookIcon}<span><strong>${h("Browse all levels")}</strong><small>${h("BIPA 1–7 · 80 units")}</small></span></span></summary>${levelCards(level.id)}</details>${srsShortcut}<a class="today-row exam-shortcut" href="#exam"><span class="today-icon exam-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="5" y="3" width="14" height="18" rx="2"/><path d="m8 11 3 3 5-5M8 17h8" stroke-linecap="round" stroke-linejoin="round"/></svg></span><span><strong>${h("Level exams")}</strong><small>${h("BIPA 1–7 practice assessments")}</small></span>${arrowIcon}</a></section>`
}
function sklPanel(levelId){
  const p=bipaLevelProfile(levelId);if(!p)return '';
  return `<details class="panel quiet-disclosure mar-top skl-panel"><summary><strong>Standar Kompetensi Lulusan (SKL) · ${esc(p.level)} (${esc(p.band)})</strong><small class="small muted">${esc(p.sklRef)}</small></summary><p class="muted">${esc(p.competency)}</p><div class="note"><h3>4 Keterampilan Berbahasa</h3><p><strong>Menyimak:</strong> ${esc(p.skills.listening)}</p><p><strong>Berbicara:</strong> ${esc(p.skills.speaking)}</p><p><strong>Membaca:</strong> ${esc(p.skills.reading)}</p><p><strong>Menulis:</strong> ${esc(p.skills.writing)}</p></div><div class="note"><h3>Pokok Tata Bahasa SKL BIPA</h3><ul>${p.grammarCore.map(item=>`<li>${esc(item)}</li>`).join('')}</ul></div><div class="note"><h3>Wawasan Keindonesiaan</h3><p>${esc(p.culturalDomain)}</p></div></details>`;
}
function unitSklSummary(levelId,unitIndex){
  const g=bipaUnitGuide(levelId,unitIndex);if(!g)return '';
  return `<div class="note"><h3>Tata Bahasa SKL · ${esc(g.sklGrammar.title)}</h3><p>${esc(g.sklGrammar.explanation)}</p></div><div class="note"><h3>Wawasan Keindonesiaan · ${esc(g.wawasan.title)}</h3><p>${esc(g.wawasan.explanation)}</p></div>`;
}
function course(levelId,unitNo){const l=levels.find(x=>x.id===levelId)||levels[0];const groups=l.units.map((unit,i)=>({unit,lessons:lessonsForUnit(l.id,i)}));const available=groups.filter(g=>g.lessons.length).length;const activeUnit=Number(unitNo)||Math.max(1,groups.findIndex(g=>g.lessons.some(ls=>!isComplete(progress,ls.id)))+1);return `<div class="header course-header" data-level="${l.id}"><div><div class="eyebrow">${h("Course")}</div><h1>${levelLabel(l.id)} · ${esc(l.name)}</h1><p class="muted">${esc(l.goal)}</p></div><div class="course-count"><strong>${completed(lessonsInLevel(l.id))}/${lessonsInLevel(l.id).length}</strong><span class="small muted">${h("Lessons completed")}</span>${progressBar(lessonsInLevel(l.id))}</div></div><div class="levels" aria-label="${h("Course levels")}">${levels.map(x=>`<a href="#course/${x.id}" class="${x.id===l.id?'selected':''}" ${x.id===l.id?'aria-current="page"':''}>${levelLabel(x.id)}</a>`).join('')}</div>${sklPanel(l.id)}<div class="section-head"><h2>${h("Units")}</h2><span class="small muted">${h('{count} of {total} available',{count:available,total:l.units.length})}</span></div><div class="unit-list">${groups.map((g,i)=>{const ready=g.lessons.length>0;const passed=g.lessons.filter(ls=>isComplete(progress,ls.id)).length;const summary=`<div class="unit-title">${unitIcon(l.id,i)}<span class="unit-num">${String(i+1).padStart(2,'0')}</span><div><h3>${esc(g.unit)}</h3><p class="small muted">${ready?h('{done} / {total} completed',{done:passed,total:g.lessons.length}):t("Not released yet")}</p></div></div><span class="pill ${ready?'':'planned'}">${ready?(passed===g.lessons.length?t("Complete"):t("Available")):t("Planned")}</span>`;return ready?`<details class="unit ready ${activeUnit===i+1?'current-unit':''}" ${activeUnit===i+1?'open':''}><summary class="unit-summary">${summary}</summary><div class="lesson-list">${unitSklSummary(l.id,i)}${g.lessons.map((ls,j)=>`<a class="lesson-row" href="${lessonLink(ls)}"><div><strong>${j+1}. ${esc(ls.title)}</strong><p class="small muted">${esc(ls.subtitle)}</p></div><span class="lesson-check" aria-label="${isComplete(progress,ls.id)?h("Completed"):h("Open lesson")}">${isComplete(progress,ls.id)?'✓':'→'}</span></a>`).join('')}</div></details>`:`<section class="unit"><div class="unit-summary">${summary}</div></section>`}).join('')}</div>`}
function lesson(l){if(activePracticeState.lessonId!==l.id)resetActivePractice(l.id);const [levelKey,unitNo,lessonNo]=l.id.split("-");const level=levels.find(x=>x.id===levelKey.toUpperCase());const unit=level.units[Number(unitNo)-1];return `<div class="breadcrumbs"><a href="#course/${level.id}">${levelLabel(level.id)}</a> / <a href="#course/${level.id}/${unitNo}">${esc(unit)}</a> / ${h('Lesson {number}',{number:Number(lessonNo)})}</div><div class="lesson-heading reader-heading"><div><h1 class="lesson-title" data-lesson-id="${esc(l.id)}">${esc(l.title)}</h1><p class="lesson-sub">${esc(l.subtitle)}</p></div>${isComplete(progress,l.id)?`<span class="pill">${h("✓ Completed")}</span>`:''}</div>
 ${l.id==="bipa1-01-01"?'<img class="j-lesson-art" src="assets/journal/scene0.webp" alt="">':""}
 <div class="reader-tools"><span id="reader-step-label" aria-live="polite"></span><button type="button" class="reader-mode" data-reader-mode aria-pressed="false">${h("Full lesson")}</button></div><div class="reader-steps lesson-jumps" aria-label="${h("Lesson sections")}">${STUDY_STEPS.map((step,i)=>`<button class="jump-button" type="button" data-jump="lesson-${step}" aria-label="${h(studySection[step])}"><span>${i+1}</span><span>${h(studyLabels[step])}</span></button>`).join('')}</div><section class="panel lesson-panel" id="lesson-dialogue" tabindex="-1"><div class="section-head"><h2>${h("Dialogue")}</h2><span class="small muted">${h("Read & listen")}</span></div>${audioControls()}<div class="dialogue">${l.dialogue.map(([speaker,id,en])=>`<div class="utterance"><div class="avatar" aria-label="${h('Speaker {speaker}',{speaker})}">${speaker}</div><div class="line"><strong lang="id" dir="ltr">${esc(id)}</strong><p>${esc(en)}</p></div>${audio(id,speaker)}</div>`).join('')}</div>${renderShadowingWidget(shadowRecorder)}<p id="status" role="status" class="status"></p><details class="reader-audio"><summary>${h("Audio settings & offline download")}</summary>${audioSettings(level.id,unitNo).replace(/<p class="small muted" id="audio-status"[^>]*>.*?<\/p>/,'')}</details></section><section class="panel mar-top lesson-panel" id="lesson-notes" tabindex="-1"><div class="section-head"><h2>${h("Language notes")}</h2></div>${l.notes.map(([title,note])=>`<div class="note"><h3>${esc(title)}</h3><p>${esc(note)}</p></div>`).join('')}${unitSklSummary(level.id,Number(unitNo)-1)}</section><section class="panel mar-top lesson-panel" id="lesson-vocabulary" tabindex="-1"><h2>${h("Vocabulary")}</h2><div class="words">${l.words.map(([id,en])=>`<div class="word-row"><div class="word-copy"><strong lang="id" dir="ltr">${esc(id)}</strong><p>${esc(en)}</p></div>${audio(id)}<button class="small-btn card-btn" data-card="${esc(id)}" aria-pressed="${Boolean(progress.cards[id])}">${progress.cards[id]?t("✓ Saved"):t("+ Save")}</button></div>`).join('')}</div></section>${l.task?`<section class="panel mar-top reader-task" data-practice-task tabindex="-1"><h2>${h("Speak or write")}</h2><p class="muted">${h("Practice independently. This task is not automatically scored.")}</p><p class="practice-task">${esc(l.task)}</p></section>`:''}${renderActivePracticePanel(l,activePracticeState)}<section class="panel mar-top lesson-panel" id="lesson-check" tabindex="-1"><h2>${h("Check your understanding")}</h2><p class="small muted">${h("Answer all questions. A score of 70% or higher completes the lesson.")}</p><form id="quiz" class="quiz">${l.quiz.map((q,i)=>`<fieldset class="question"><legend>${i+1}. ${esc(q.q)}</legend>${q.options.map((o,j)=>`<label class="option"><input type="radio" name="q${i}" value="${j}" ${validAnswer(reader,l.quiz,i)===j?'checked':''} required><span${choiceAttributes('lesson.'+l.id+'.quiz.'+i+'.option.'+j)}>${esc(o)}</span></label>`).join('')}</fieldset>`).join('')}<div><button class="primary" type="submit">${h("Check answers")}</button></div></form><div id="quiz-result" aria-live="polite"></div></section><p class="small muted reader-audio-status" id="audio-status" role="status"></p><div class="reader-footer" id="reader-footer"></div>`}
function cards(mode,unitLesson){
 const current=unitLesson||nextLesson();
 const {level,unit,group}=unitOf(current);
 const allUrl='#cards/unit/'+current.id;
 const cum=cumulativeDeck(lessons,progress);
 const stats=srsStats(cum,srsState);
 const srsQueue=dueCards(cum,srsState);
 const choose=`<div class="j-decks">
  <a class="${mode==='srs'?'primary':'secondary'}" href="#cards/srs">${esc(at('srsDeck'))} · ${stats.due}</a>
  <a class="${mode==='cumulative'?'primary':'secondary'}" href="#cards/cumulative">${esc(at('cumulativeDeck'))} · ${cum.length}</a>
  <a class="${mode==='unit'?'primary':'secondary'}" href="${allUrl}">${levelLabel(level.id)} · ${h('Unit')} ${unit+1}</a>
  <a class="${mode==='saved'?'primary':'secondary'}" href="#cards">${h('Saved words')} · <span data-saved-count aria-live="polite">${Object.keys(progress.cards).length}</span></a>
 </div>`;
 const saved=mode==='unit'
  ?group.flatMap(item=>item.words.map(([id,en])=>({id,en})))
  :mode==='srs'
   ?srsQueue
   :mode==='cumulative'
    ?cum
    :vocabularyCards(progress.cards);
 if(!saved.length){
  if(mode==='srs'&&cum.length){
   return `<div class="header"><div><div class="eyebrow">${h("Practice")}</div><h1>${h("Your vocabulary")}</h1></div></div>${choose}<div class="panel empty"><div class="empty-icon" aria-hidden="true">✓</div><h2>${esc(at('allCaughtUp'))}</h2><p>${esc(at('dueCount',{due:stats.due,mastered:stats.mastered}))}</p><a class="primary" href="#cards/cumulative">${esc(at('cumulativeDeck'))}</a></div>`;
  }
  if(mode==='srs'||mode==='cumulative'){
   return `<div class="header"><div><div class="eyebrow">${h("Practice")}</div><h1>${h("Your vocabulary")}</h1></div></div>${choose}<div class="panel empty"><div class="empty-icon" aria-hidden="true">Aa</div><h2>${esc(at(mode==='srs'?'srsDeck':'cumulativeDeck'))}</h2><p>${esc(at('emptyCumulative'))}</p><a class="primary" href="#course/BIPA1">${h("Open first unit")}</a></div>`;
  }
  return `<div class="header"><div><div class="eyebrow">${h("Practice")}</div><h1>${h("Your vocabulary")}</h1></div></div>${choose}<div class="panel empty"><div class="empty-icon" aria-hidden="true">Aa</div><h2>${h("No saved words yet")}</h2><p>${h("Save words from any lesson to practice them here.")}</p><a class="primary" href="#course/BIPA1">${h("Open first unit")}</a></div>`;
 }
 cardIndex=((cardIndex%saved.length)+saved.length)%saved.length;
 let c=saved[cardIndex];
 const subtitle=mode==='unit'?esc(level.units[unit]):mode==='srs'?esc(at('dueCount',{due:stats.due,mastered:stats.mastered})):mode==='cumulative'?`${esc(at('cumulativeDeck'))} · ${saved.length}`:h('{count} saved words · Flashcard practice',{count:saved.length});
 const srsRatings=cardFlipped?`<div class="srs-ratings" role="group" aria-label="${esc(at('ratePrompt'))}"><p class="small muted">${esc(at('ratePrompt'))}</p><div class="srs-rating-grid">${previewIntervals(srsState,c.id).map(p=>{const lbl=p.grade===1?at('again'):p.grade===2?at('hard'):p.grade===3?at('good'):at('easy');const iv=p.unit==='min'?at('inMin',{n:p.n}):at('inDays',{n:p.n});return `<button type="button" class="srs-btn grade-${p.grade}" data-srs-grade="${p.grade}" data-srs-word="${esc(c.id)}"><strong>${esc(lbl)}</strong><small>${esc(iv)}</small></button>`;}).join('')}</div></div>`:'';
 return `<div class="header"><div><div class="eyebrow">${h("Practice")}</div><h1>${h("Your vocabulary")}</h1><p class="muted">${subtitle}</p></div></div>${choose}<section class="panel vocabulary-workspace"><div class="section-head"><h2>${h("Review cards")}</h2><span class="srs-badge">${esc(at('dueCount',{due:stats.due,mastered:stats.mastered}))}</span><span class="small muted">${cardIndex+1} / ${saved.length}</span></div><div class="card-face"><div><span class="card-language">${cardFlipped?h(locales.find(entry=>entry.id===getUiLocale()).native):'Bahasa Indonesia'}</span><strong lang="${cardFlipped?getUiLocale():'id'}" dir="auto">${esc(cardFlipped?c.en:c.id)}</strong><p class="muted">${cardFlipped?h("Meaning"):t("Think of the meaning")}</p></div></div><div class="flashcard-actions"><button class="primary" data-flip>${cardFlipped?t("Show Indonesian"):t("Reveal meaning")}</button><div class="flashcard-controls"><button class="secondary" data-card-prev>${h("Previous")}</button>${audio(c.id)}<button class="secondary" data-card-next>${h("Next")}</button></div><button class="small-btn card-btn flashcard-remove" data-card="${esc(c.id)}" aria-pressed="${Boolean(progress.cards[c.id])}">${mode==='saved'?h('Remove'):(progress.cards[c.id]?h('✓ Saved'):h('+ Save'))}</button></div>${srsRatings}${audioSettings()}</section>`;}
function progressPage(){
  const sections=availableLevels().map(level=>{
    const group=lessonsInLevel(level.id);
    return `<details class="panel quiet-disclosure progress-detail"><summary><h2>${h('{level} · {name} course',{level:levelLabel(level.id),name:level.name})}</h2></summary><p class="muted">${h('{done} / {total} completed',{done:completed(group),total:group.length})}</p>${progressBar(group)}<div class="unit-list">${level.units.map((u,i)=>{
      const unit=lessonsForUnit(level.id,i);
      return `<details class="unit ready" ${i===0?"open":""}><summary class="unit-summary"><div class="unit-title"><div><h3>${esc(u)}</h3><p class="small muted">${h('{done} / {total} completed',{done:completed(unit),total:unit.length})}</p></div></div></summary><div class="lesson-list">${unit.map(l=>`<a class="lesson-row" href="${lessonLink(l)}"><div><strong>${esc(l.title)}</strong><p class="small muted">${progress.completed[l.id]===undefined?t("Not attempted"):h('Best score: {score}%',{score:progress.completed[l.id]})}</p></div><span class="lesson-check">${isComplete(progress,l.id)?'✓':'→'}</span></a>`).join('')}</div></details>`;
    }).join('')}</div></details>`;
  }).join('');
  return `<div class="header"><div><div class="eyebrow">${h("Your learning")}</div><h1>${h("Progress")}</h1><p class="muted">${h("Progress is saved on this device.")}</p></div></div><div class="panel progress-summary"><div class="progress-hero-tag"><span class="welcome-flag" aria-hidden="true"></span> Bahasa Indonesia</div><div class="section-head"><h2>${h("Course completion")}</h2><strong class="progress-percent">${percentage(completed(),lessons.length)}%</strong></div>${progressBar()}<div class="stats"><div class="stat"><strong>${completed()}/${lessons.length}</strong><span>${h("Lessons completed")}</span></div><div class="stat"><strong>${Object.keys(progress.cards).length}</strong><span>${h("Saved words")}</span></div><div class="stat"><strong>${availableLevels().length}</strong><span>${h("Course levels")}</span></div></div></div><section class="level-breakdown mar-top"><div class="section-head"><h2>${h("Progress by level")}</h2></div><div class="level-breakdown-list">${availableLevels().map(l=>{const g=lessonsInLevel(l.id);return `<a href="#course/${l.id}"><strong>${levelLabel(l.id)}</strong><div><h3>${esc(l.name)}</h3>${progressBar(g)}</div><span>${completed(g)}/${g.length}</span></a>`}).join('')}</div></section><a class="today-row exam-shortcut" href="#exam"><span><strong>${h("Exam history & practice")}</strong><small>${h("All seven levels")}</small></span>${arrowIcon}</a><section class="progress-details mar-top"><h2>${h("Lesson details")}</h2>${sections}</section><section class="panel mar-top"><p id="status" role="status" class="status"></p><button class="secondary" id="export">${h("Export progress")}</button></section>`;
}
function syncReader({focus=false}={}){
 if(main.dataset.view!=='lesson')return;
 main.dataset.step=reader.step;
 const guided=reader.mode==='guided',step=reader.step,index=STUDY_STEPS.indexOf(step);
 main.dataset.readerMode=reader.mode;
 for(const part of STUDY_STEPS){const panel=document.getElementById('lesson-'+part);if(panel)panel.hidden=guided&&part!==step;}
 const task=main.querySelector('[data-practice-task]');if(task)task.hidden=guided&&step!=='check';
 const studio=main.querySelector('[data-active-studio]');if(studio)studio.hidden=guided&&step!=='check';
 main.querySelectorAll('[data-jump]').forEach(b=>{const current=b.dataset.jump==='lesson-'+step;b.toggleAttribute('data-current',guided&&current);if(guided&&current)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current');});
 const toggle=main.querySelector('[data-reader-mode]');toggle.textContent=guided?t("Full lesson"):t("Step by step");toggle.setAttribute('aria-pressed',String(!guided));
 main.querySelector('#reader-step-label').textContent=guided?t('Step {number} of {total}',{number:index+1,total:STUDY_STEPS.length}):t("All lesson sections");
 const audioPanel=main.querySelector('.reader-audio');if(!guided&&audioPanel)audioPanel.open=true;
 main.querySelector('#reader-footer').innerHTML=guided?`<div class="reader-footer-inner">${index?`<button type="button" class="secondary" data-reader-prev>${h("Back")}</button>`:`<a class="secondary" href="#home">${h("Pause")}</a>`}${nextStep(step)?`<button type="button" class="primary" data-reader-next>${h(studyContinue[nextStep(step)])} ${arrowIcon}</button>`:`<a href="#home" class="reader-pause">${h("Pause lesson")}</a>`}</div>`:'';
 if(focus){const panel=step==='check'&&task?task:document.getElementById('lesson-'+step);if(panel){panel.focus({preventScroll:true});panel.scrollIntoView({behavior:'instant',block:'start'});}}
}
function selectReaderStep(step){if(!STUDY_STEPS.includes(step))return;stopPlayback();reader={...reader,step};persistReader();syncReader({focus:true});}
function currentRoute(){
 const hash=location.hash.slice(1);
 const parts=hash.split('/');
 const [view,id,detail]=parts;
 if(view==='lesson'&&id)parts[1]=migrateLessonId(id)??id;
 else if((view==='course'||view==='exam')&&id)parts[1]=migrateLevelId(id);
 else if(view==='cards'&&id==='unit'&&detail)parts[2]=migrateLessonId(detail)??detail;
 else if(view==='more'&&id==='offline'&&detail)parts[2]=migrateLevelId(detail);
 const canonical=parts.join('/');
 if(canonical!==hash)history.replaceState(history.state,'','#'+canonical);
 return parts;
}
function render({scroll=false}={}){clearInterval(examTimer);examTimer=null;stopPlayback();downloadAbort?.abort();let [view,id,unitNo,...remaining]=currentRoute();if(view!=='lesson'||id!==activePracticeState.lessonId)shadowRecorder.dispose();main.dataset.view=view||'home';delete main.dataset.readerMode;
 const expiredId=view==='exam'&&unitNo==='take'&&examState.active[id]?.deadline<=Date.now()?examState.active[id].id:null;
 expireAttempts();
 if(expiredId){location.replace('#exam/'+id+'/result/'+expiredId);return;}
if(view==='lesson'){let l=lessonById(id);if(l){setNav('course');reader=enterLesson(reader,l.id);
  if(['dialogue','check'].includes(unitNo)){
    reader={...reader,step:unitNo,mode:'guided'};
    history.replaceState(null,'',lessonLink(l));
  }
  persistReader();main.innerHTML=lesson(l);syncReader();refreshDownloadStatus();if(scroll)window.scrollTo(0,0);return}else view='course';}if(view==='course'){const level=levels.find(l=>l.id===id)||(id?levels[0]:levels.find(l=>l.id===nextLesson().id.split('-')[0].toUpperCase())||levels[0]);main.innerHTML=course(level.id,unitNo)+`<a class='today-row exam-shortcut' href='#exam/${esc(level.id)}'><span><strong>${h("Practice exam")}</strong><small>${h("Test your understanding of this level")}</small></span>${arrowIcon}</a>`;}else if(view==='cards'){
  if(scroll){cardIndex=0;cardFlipped=false;}
  const cardMode=id==='unit'?'unit':id==='srs'?'srs':id==='cumulative'?'cumulative':'saved';
  main.innerHTML=cards(cardMode,id==='unit'?lessonById(unitNo):null);
 }else if(view==='progress')main.innerHTML=progressPage();else if(view==='exam'){
  main.innerHTML=renderExam([id,unitNo,...remaining],examState);
  view='home';if(main.querySelector('#level-exam')){tickExam(id);examTimer=setInterval(()=>tickExam(id),500);}else refreshExamDownloads();
}else if(view==='more'){
  const parts=[id,unitNo,...remaining];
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
main.addEventListener('input',e=>{
  if(e.target.id==='ap-dictation-input'||e.target.id==='ap-cloze-input'){
    activePracticeState.typed=e.target.value;
  }
});
main.addEventListener('keydown',e=>{
  if(e.key==='Enter'&&(e.target.id==='ap-dictation-input'||e.target.id==='ap-cloze-input')){
    e.preventDefault();
    const l=lessonById(activePracticeState.lessonId);
    if(l){activePracticeState.checked=true;rerenderActiveStudio(l);}
  }
});
main.addEventListener('click',async e=>{const b=e.target.closest('button');if(!b)return;
  if(b.dataset.apTab){
    const l=lessonById(activePracticeState.lessonId);
    if(l){resetActivePractice(l.id,b.dataset.apTab,activePracticeState.index);rerenderActiveStudio(l);}
    return;
  }
  if(b.dataset.apPick!==undefined){
    const l=lessonById(activePracticeState.lessonId);
    const bankIdx=Number(b.dataset.apPick);
    if(l&&!activePracticeState.picked.includes(bankIdx)){
      activePracticeState.picked=[...activePracticeState.picked,bankIdx];
      activePracticeState.checked=false;
      rerenderActiveStudio(l);
    }
    return;
  }
  if(b.dataset.apUnpick!==undefined){
    const l=lessonById(activePracticeState.lessonId);
    const pos=Number(b.dataset.apUnpick);
    if(l){
      activePracticeState.picked=activePracticeState.picked.filter((_,i)=>i!==pos);
      activePracticeState.checked=false;
      rerenderActiveStudio(l);
    }
    return;
  }
  if(b.hasAttribute('data-ap-check')){
    const l=lessonById(activePracticeState.lessonId);
    if(l){activePracticeState.checked=true;rerenderActiveStudio(l);}
    return;
  }
  if(b.hasAttribute('data-ap-reset')){
    const l=lessonById(activePracticeState.lessonId);
    if(l){resetActivePractice(l.id,activePracticeState.tab,activePracticeState.index);rerenderActiveStudio(l);}
    return;
  }
  if(b.hasAttribute('data-ap-reveal')){
    const l=lessonById(activePracticeState.lessonId);
    if(l){activePracticeState.revealed=true;rerenderActiveStudio(l);}
    return;
  }
  if(b.hasAttribute('data-ap-next')){
    const l=lessonById(activePracticeState.lessonId);
    if(l){resetActivePractice(l.id,activePracticeState.tab,(activePracticeState.index+1)%l.dialogue.length);rerenderActiveStudio(l);}
    return;
  }
  if(b.dataset.apSlow){
    stopPlayback();
    const voice=voiceFor(voiceChoice,b.dataset.speaker);
    if(clipFor(b.dataset.apSlow,voice))audioPlayer.play(b.dataset.apSlow,voice,0.75,b);
    else speak(b.dataset.apSlow,b.dataset.speaker,b);
    return;
  }
  if(b.dataset.srsGrade){
    srsState=reviewCard(srsState,b.dataset.srsWord,Number(b.dataset.srsGrade));
    persistSrs();
    cardFlipped=false;
    if(!location.hash.startsWith('#cards/srs'))cardIndex+=1;
    render();
    return;
  }
  if(b.hasAttribute('data-shadow-toggle')){
    const status=main.querySelector('#shadow-status');
    const playBtn=main.querySelector('[data-shadow-play]');
    if(shadowRecorder.recording){
      await shadowRecorder.stop();
      b.textContent=at('recordBtn');
      b.classList.remove('primary','recording');
      b.classList.add('secondary');
      if(playBtn)playBtn.disabled=!shadowRecorder.blobUrl;
      if(status)status.textContent=shadowRecorder.blobUrl?at('recordedMsg'):'';
    }else{
      stopPlayback();
      try{
        await shadowRecorder.start();
        b.textContent=at('stopBtn');
        b.classList.remove('secondary');
        b.classList.add('primary','recording');
        if(playBtn)playBtn.disabled=true;
        if(status)status.textContent=at('recordingMsg');
      }catch{
        if(status)status.textContent=at('micDeniedMsg');
      }
    }
    return;
  }
  if(b.hasAttribute('data-shadow-play')){
    stopPlayback();
    shadowRecorder.play();
    return;
  }
  if(b.hasAttribute('data-dialogue-play')){toggleDialogue(b);return;}
  if(b.hasAttribute('data-translation')){
    const hidden=b.getAttribute('aria-pressed')!=='true';
    b.setAttribute('aria-pressed',String(hidden));
    b.textContent=label(hidden?'show':'hide');
    main.querySelectorAll('.utterance .line p').forEach(line=>line.hidden=hidden);
    return;
  }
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
  if(b.dataset.speak){speak(b.dataset.speak,b.dataset.speaker,b);return}if(b.hasAttribute('data-download-unit')){downloadUnit(b);return}if(b.dataset.card){
  const word=b.dataset.card,wantsSaved=b.getAttribute('aria-pressed')!=='true';
  b.disabled=true;
  try{await persist(current=>setCard(current,word,wantsSaved));}
  finally{b.disabled=false;}
  if(!b.isConnected)return;
  if(main.dataset.view==='cards'&&location.hash==='#cards'){
    cardFlipped=false;
    render();
  }else{
    const saved=Boolean(progress.cards[b.dataset.card]);
    const count=main.querySelector('[data-saved-count]');
    if(count) count.textContent=String(Object.keys(progress.cards).length);
    b.setAttribute('aria-pressed',String(saved));
    if(!b.classList.contains('j-bookmark'))b.textContent=saved?t('✓ Saved'):t('+ Save');
  }return}if(b.hasAttribute('data-flip')){cardFlipped=!cardFlipped;render();return}if(b.hasAttribute('data-card-prev')||b.hasAttribute('data-card-next')){cardIndex+=b.hasAttribute('data-card-prev')?-1:1;cardFlipped=false;render();return}if(b.id==='export'){const blob=new Blob([JSON.stringify(progress,null,2)],{type:'application/json'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='haloindo-progress.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),0)}});
main.addEventListener('submit',async e=>{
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
  if(e.target.id!=='quiz')return;e.preventDefault();const l=lessonById(location.hash.split('/')[1]);if(!l)return;const form=new FormData(e.target);const answers=l.quiz.map((_,i)=>Number(form.get('q'+i)));const score=calculateScore(l.quiz,answers);await persist(current=>recordResult(current,l.id,score));if(!e.target.isConnected)return;if(score>=70){reader={...reader,answers:{}};persistReader();}e.target.querySelectorAll('fieldset').forEach((f,i)=>{f.querySelectorAll('.option').forEach((op,j)=>{op.classList.remove('correct','wrong');if(j===l.quiz[i].answer)op.classList.add('correct');else if(j===answers[i])op.classList.add('wrong')})});const next=lessons[lessons.indexOf(l)+1];const output=document.getElementById('quiz-result');output.innerHTML=`<div class="result ${score<70?'fail':''}">${score}% · ${score>=70?t("Lesson completed!"):t("Keep practicing. Try again.")}</div>${score>=70?`<div class="actions"><a class="primary" href="${next?lessonLink(next):'#progress'}">${next?t("Next lesson →"):t("View progress")}</a></div>`:''}`;});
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
