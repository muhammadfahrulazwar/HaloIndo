import {articles,categories,articleById,categoryById,articlesFor,searchArticles,dailyArticle,culturalQuiz,survival,slang,sources} from './indonesia.js?v=0.9.0';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
const repo='https://github.com/muhammadfahrulazwar/HaloIndo';
const route=(id='')=>'#more'+(id?'/'+id:'');
const external=(url,title)=>`<a class="text-link" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(title)} ↗</a>`;
const back=(title='More',id='')=>`<div class="breadcrumbs"><a href="${route(id)}">← ${esc(title)}</a></div>`;
const heading=(title,description,label='')=>`<div class="header"><div>${label?`<div class="eyebrow">${esc(label)}</div>`:''}<h1>${esc(title)}</h1>${description?`<p class="muted">${esc(description)}</p>`:''}</div></div>`;
const row=(id,title,description,glyph)=>`<a class="more-row" href="${route(id)}"><span class="more-glyph" aria-hidden="true">${glyph}</span><span class="more-row-copy"><strong>${esc(title)}</strong>${description?`<span class="muted small">${esc(description)}</span>`:''}</span><span class="more-arrow" aria-hidden="true">›</span></a>`;
const search=(term='')=>`<form class="more-search" id="culture-search" role="search"><label for="culture-query">Search articles</label><div><input id="culture-query" type="search" name="query" value="${esc(term)}" placeholder="Try batik or food" maxlength="100"><button class="primary" type="submit">Search</button></div></form>`;
const articleRow=x=>row('article/'+x.id,x.title,x.summary,categoryById(x.category).glyph);
function home(state){
  const fact=dailyArticle();
  return `${heading('More','Discover more of Indonesia.')}
  <section class="hero more-hero"><div><div class="eyebrow">Explore Indonesia</div><h2>Get to know Indonesia.</h2><p>Discover the country beyond its language, one story at a time.</p><a class="primary" href="#more/category/basics">Start with Indonesia 101 →</a></div><div class="hero-side" aria-hidden="true"><div class="word">Nusantara.</div><p>Many islands, many stories.</p></div></section>
  <section class="panel more-fact"><div class="eyebrow">Did you know?</div><h2>${esc(fact.fact)}</h2><a href="#more/article/${esc(fact.id)}" class="text-link">Read the story →</a></section>
  <section class="mar-top"><div class="section-head"><h2>Explore Indonesia</h2><a class="text-link small" href="#more/saved">Saved (${state.saved.length})</a></div>${search()}<div class="more-grid">${categories.map(c=>row('category/'+c.id,c.title,c.description,c.glyph)).join('')}</div></section>
  <section class="mar-top"><h2>Practice beyond the course</h2><div class="more-grid more-section">${row('quiz','Cultural Quiz',state.bestQuiz===null?'Test your knowledge of Indonesia.':`Best score: ${state.bestQuiz}% · Play again.`,'✓')}${row('survival','Survival Indonesian','Useful phrases for real situations.','⌖')}${row('slang','Indonesian Slang','Understand casual conversations.','☷')}</div></section>
  <section class="mar-top"><h2>Preferences</h2><div class="more-group more-section">${row('settings','Settings','Manage your learning preferences.','⚙')}${row('audio','Audio Preferences','Voice and playback speed.','♪')}${row('appearance','Appearance','Theme and article reading size.','◐')}${row('offline','Offline Learning','Download audio for your chosen unit.','↓')}</div></section>
  <section class="mar-top"><h2>About</h2><div class="more-group more-section">${row('about','About HaloIndo','','H.')}${row('feedback','Feedback & Support','','?')}${row('sources','Credits & Sources','','↗')}</div></section>`;
}
function category(id){
  const c=categoryById(id);
  if(!c)return missing();
  return `${back()}${heading(c.title,c.description,'Explore Indonesia')}<div class="more-grid">${articlesFor(id).map(articleRow).join('')}</div>`;
}
function article(id,state){
  const x=articleById(id);
  if(!x)return missing();
  const c=categoryById(x.category),saved=state.saved.includes(x.id);
  return `${back(c.title,'category/'+c.id)}<article class="culture-article"><div class="header"><div><div class="eyebrow">${esc(c.title)}</div><h1>${esc(x.title)}</h1><p class="muted">${esc(x.summary)}</p></div><button class="small-btn more-save" data-save-article="${esc(x.id)}" aria-pressed="${saved}">${saved?'✓ Saved':'+ Save'}</button></div><p id="more-status" class="small muted" role="status"></p>
  <section class="panel culture-copy">${x.paragraphs.map(p=>`<p>${esc(p)}</p>`).join('')}</section>
  <section class="panel mar-top"><h2>Words to know</h2><dl class="culture-words">${x.words.map(([id,en])=>`<div><dt lang="id">${esc(id)}</dt><dd>${esc(en)}</dd></div>`).join('')}</dl></section>
  <section class="panel mar-top"><div class="eyebrow">Did you know?</div><p>${esc(x.fact)}</p></section>
  <section class="mar-top"><h2>Sources & further reading</h2><ul class="source-list">${x.refs.map(ref=>`<li>${external(sources[ref][1],sources[ref][0])}</li>`).join('')}</ul><p class="small muted">Sources open online. This article is available offline after the app is cached.</p></section></article>
  <section class="mar-top"><h2>Keep exploring</h2><div class="more-grid more-section">${articlesFor(c.id).filter(a=>a.id!==x.id).map(articleRow).join('')}</div><div class="actions"><a class="secondary" href="#more/quiz">Try the cultural quiz →</a></div></section>`;
}
function searchPage(term){
  const results=searchArticles(term);
  return `${back()}${heading('Search Indonesia','Find topics and Indonesian words.','Explore Indonesia')}${search(term)}<p class="muted small" role="status">${results.length} article${results.length===1?'':'s'} found</p><div class="more-grid more-section">${results.map(articleRow).join('')}</div>${results.length?'':'<div class="panel empty"><h2>No results</h2><p>Try a shorter word, such as batik or Java.</p></div>'}`;
}
function savedPage(state){
  const saved=articles.filter(x=>state.saved.includes(x.id));
  return `${back()}${heading('Saved articles','Return to your favorite discoveries.','Explore Indonesia')}${saved.length?`<div class="more-grid">${saved.map(articleRow).join('')}</div>`:'<section class="panel empty"><h2>No saved articles yet</h2><p>Save any article from Explore Indonesia to find it here.</p><a class="primary" href="#more">Explore articles</a></section>'}`;
}
function quiz(state){
  return `${back()}${heading('Cultural Quiz','Check what you know about Indonesia. This score is separate from your language course.','Practice')}${`<p class="muted small more-best">${state.bestQuiz===null?'No attempt yet.':'Best score: '+state.bestQuiz+'%'}</p>`}<section class="panel"><h2>${culturalQuiz.length} questions</h2><p class="muted small">Choose one answer for each question.</p><form class="quiz" id="culture-quiz">${culturalQuiz.map((q,i)=>`<fieldset class="question"><legend>${i+1}. ${esc(q.question)}</legend>${q.options.map((o,j)=>`<label class="option"><input required type="radio" name="culture-${i}" value="${j}"><span>${esc(o)}</span></label>`).join('')}<div class="culture-explanation small" data-explanation="${i}" hidden></div></fieldset>`).join('')}<div class="actions"><button type="submit" class="primary">Check answers</button><button type="button" class="secondary" data-retry-culture>Start over</button></div></form><div id="culture-result" role="status" tabindex="-1"></div></section>`;
}
function phrases(audio,audioSettings){
  return `${back()}${heading('Survival Indonesian','Practical phrases for traveling and everyday situations.','Phrasebook')}${audioSettings()}${survival.map(g=>`<section class="panel more-section"><h2>${esc(g.title)}</h2><div class="culture-words">${g.items.map(([id,en])=>`<div class="phrase"><div><strong lang="id">${esc(id)}</strong><p class="muted">${esc(en)}</p></div>${audio(id)}</div>`).join('')}</div></section>`).join('')}<p class="small muted more-section">Audio appears where an existing recording is available. The phrases are language practice, not a substitute for local emergency or medical advice. ${external(sources.language[1],sources.language[0])}</p>`;
}
function slangPage(){
  return `${back()}${heading('Indonesian Slang','Recognize informal expressions and when to use them.','Everyday speech')}<p class="muted">These forms vary by region and relationship. Use neutral or polite Indonesian in professional settings and with people you do not know well.</p><div class="more-grid more-section">${slang.map(([word,formal,meaning,example,translation,note])=>`<article class="panel slang-card"><h2 lang="id">${esc(word)}</h2><p class="muted">${esc(meaning)}</p><p class="small">Neutral: <strong lang="id">${esc(formal)}</strong></p><div class="slang-example"><p lang="id"><strong>${esc(example)}</strong></p><p class="small muted">${esc(translation)}</p></div><p class="small">${esc(note)}</p></article>`).join('')}</div><p class="small muted more-section">${external(sources.slang[1],sources.slang[0])} · ${external(sources.colloquial[1],sources.colloquial[0])}</p>`;
}
function settings(){
  return `${back()}${heading('Settings','Your preferences and data stay on this device.')}<div class="more-group">${row('audio','Audio Preferences','Voice and playback speed.','♪')}${row('appearance','Appearance','Theme and article reading size.','◐')}${row('offline','Offline Learning','Manage downloaded unit audio.','↓')}</div><section class="panel mar-top"><h2>Learning data</h2><p class="muted">Course progress and saved vocabulary are stored locally. Export a backup from Progress. Your saved articles and cultural quiz score are separate.</p><div class="actions"><a class="secondary" href="#progress">Course progress</a><button class="secondary" data-export-more>Export culture & preferences</button></div></section>`;
}
function appearance(state){
  return `${back('Settings','settings')}${heading('Appearance','The original HaloIndo design is the default.')}<section class="panel"><fieldset class="question"><legend>Theme</legend>${[['classic','Classic · Red & cream'],['night','Night · Muted red & charcoal']].map(([v,t])=>`<label class="option"><input type="radio" name="more-theme" value="${v}" ${state.theme===v?'checked':''}>${t}</label>`).join('')}</fieldset><fieldset class="question more-section"><legend>Article reading size</legend>${[['standard','Standard'],['large','Large']].map(([v,t])=>`<label class="option"><input type="radio" name="reading-size" value="${v}" ${state.readingSize===v?'checked':''}>${t}</label>`).join('')}</fieldset><div class="culture-copy appearance-preview"><p>Learn Indonesian. Discover Indonesia.</p><p class="muted">Preview your article text size here.</p></div><div id="more-status" role="status" class="small muted"></div></section>`;
}
function offline(parts,ctx){
  const level=ctx.levels.find(l=>l.id===parts[1])||ctx.levels[0];
  const n=Number(parts[2]);const unit=Number.isInteger(n)&&n>=1&&n<=level.units.length?n:1;
  return `${back('Settings','settings')}${heading('Offline Learning','Read lessons and culture articles offline after the app has been cached. Download only the audio you need.')}<section class="panel"><h2>App content</h2><p id="shell-cache-status" class="muted" role="status">Checking offline availability…</p><button class="secondary more-section" data-check-offline>Check availability</button></section><section class="panel mar-top"><h2>Unit audio</h2><p class="muted">Choose any A1–C2 unit to view its download size and availability.</p><div class="more-selects more-section"><label>Level <select id="offline-level">${ctx.levels.map(l=>`<option value="${l.id}" ${l===level?'selected':''}>${l.id} · ${esc(l.name)}</option>`).join('')}</select></label><label>Unit <select id="offline-unit">${level.units.map((u,i)=>`<option value="${i+1}" ${i+1===unit?'selected':''}>${i+1}. ${esc(u)}</option>`).join('')}</select></label></div>${ctx.audioSettings(level.id,unit)}<a class="text-link" href="#course/${level.id}/${String(unit).padStart(2,'0')}">Open this unit →</a></section><p class="small muted more-section">Browser storage limits may apply. Existing downloaded audio is kept during HaloIndo updates; clearing browser site data may remove it.</p>`;
}
function about(){
  return `${back()}${heading('About HaloIndo','Learn Indonesian. Discover Indonesia.')}<section class="panel"><h2>Indonesian language & culture</h2><p>Halo Indo is an independent learning app for international learners, with English explanations, Indonesian vocabulary, recorded audio, and courses from A1 to C2.</p><p class="more-section">The culture guide introduces Indonesia’s diversity and living traditions. It is an introduction, not a comprehensive account of every community.</p><p class="more-section">No account or backend is required. Course materials are original curriculum candidates; formal educator and native-speaker review are pending. Halo Indo does not issue CEFR or BIPA certification.</p><div class="actions">${external(repo,'Project repository')}</div></section>`;
}
function feedback(){
  return `${back()}${heading('Feedback & Support','Help make HaloIndo better.')}<section class="panel"><h2>Report an issue</h2><p class="muted">Visit the project’s GitHub issues to share a bug, suggest a lesson improvement, or correct a cultural article. GitHub may require an account. Include the page title and steps to reproduce a problem.</p><div class="actions"><a class="primary" href="${repo}/issues/new" target="_blank" rel="noopener noreferrer">Open GitHub issues ↗</a></div><p class="small muted more-section">Do not include personal data, exported progress, or private information in a public issue.</p></section>`;
}
function credits(){
  return `${back()}${heading('Credits & Sources','References for the English culture guide and learning materials.')}<section class="panel"><h2>Project & audio</h2><p>Halo Indo uses original curriculum content and prerecorded ArboTTS voices, synthesized with Piper during the build.</p><p class="more-section">${external(repo+'/blob/main/docs/A1_AUDIO.md','Audio provenance and attribution')}</p></section><section class="panel mar-top"><h2>Culture references</h2><p class="muted">Articles and example sentences are original educational summaries. Individual articles also link their sources. External resources require internet access.</p><ul class="source-list">${Object.values(sources).map(([name,url])=>`<li>${external(url,name)}</li>`).join('')}</ul></section>`;
}
function missing(){return `${back()}${heading('Page not found','This page is not available.')}<a href="#more" class="primary">Back to More</a>`;}
export function renderMore(parts,state,ctx){
  switch(parts[0]||''){
    case '':return home(state);
    case 'category':return category(parts[1]);
    case 'article':return article(parts[1],state);
    case 'search':{let term='';try{term=decodeURIComponent(parts[1]||'').slice(0,100);}catch{}return searchPage(term);}
    case 'saved':return savedPage(state);
    case 'quiz':return quiz(state);
    case 'survival':return phrases(ctx.phraseAudio,ctx.audioSettings);
    case 'slang':return slangPage();
    case 'settings':return settings();
    case 'audio':return `${back('Settings','settings')}${heading('Audio Preferences','Choose the voice and speed used in your lessons and vocabulary.')}<section class="panel">${ctx.audioSettings()}<p class="muted small">Preferences also apply to available phrasebook recordings.</p></section>`;
    case 'appearance':return appearance(state);
    case 'offline':return offline(parts,ctx);
    case 'about':return about();
    case 'feedback':return feedback();
    case 'sources':return credits();
    default:return missing();
  }
}
export function displayCultureResult(form,answers,score,output,saved){
  culturalQuiz.forEach((q,i)=>{
    const field=form.querySelectorAll('fieldset')[i];
    field.querySelectorAll('.option').forEach((option,j)=>{
      option.classList.toggle('correct',j===q.answer);
      option.classList.toggle('wrong',j===answers[i]&&j!==q.answer);
    });
    const explanation=field.querySelector('[data-explanation]');
    explanation.hidden=false;
    explanation.innerHTML=`<p><strong>${answers[i]===q.answer?'Correct':'Correct answer: '+esc(q.options[q.answer])}.</strong> ${esc(q.explanation)} <a class="text-link" href="#more/article/${q.article}">Read more →</a></p>`;
  });
  output.innerHTML=`<div class="result ${score.percent<70?'fail':''}">${score.correct} / ${score.total} correct · ${score.percent}%</div><p class="muted small">${saved?'Best score saved on this device.':'Score could not be saved on this device.'} Review the explanations above or try again.</p>`;
  output.focus();
}
