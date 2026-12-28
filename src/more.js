import {t,h} from './ui.js?v=1.2.1';
import {articles,categories,articleById,categoryById,articlesFor,searchArticles,dailyArticle,culturalQuiz,slang,sources,newsStories,photos,choiceAttributes} from './content.js?v=1.2.1';
import {locales} from './locales.js?v=1.2.1';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
const repo='https://github.com/muhammadfahrulazwar/HaloIndo';
const route=(id='')=>'#more'+(id?'/'+id:'');
const external=(url,title)=>`<a class="text-link" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(title)} ↗</a>`;
const back=(title=t('More'),id='')=>`<div class="breadcrumbs"><a href="${route(id)}">${h('← {title}',{title})}</a></div>`;
const heading=(title,description,label='')=>`<div class="header"><div>${label?`<div class="eyebrow">${esc(label)}</div>`:''}<h1>${esc(title)}</h1>${description?`<p class="muted">${esc(description)}</p>`:''}</div></div>`;
const iconPaths={
 settings:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M19 5l-2 2M7 17l-2 2"/>',
 language:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c4 4 4 14 0 18-4-4-4-14 0-18z"/>',
 audio:'<path d="M4 10v4h4l5 4V6L8 10H4zM16 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14"/>',
 appearance:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l2 2m10 10 2 2M19 5l-2 2M7 17l-2 2"/>',
 offline:'<path d="M12 3v12m-5-5 5 5 5-5M4 17v4h16v-4"/>',
 about:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6m0-10v1"/>',
 feedback:'<path d="M4 4h16v13H9l-5 4zM8 9h8M8 12h6"/>',
 sources:'<path d="M13 4h7v7m0-7-9 9M10 5H4v15h15v-6"/>',
 quiz:'<rect x="4" y="3" width="16" height="18" rx="3"/><path d="m7 11 3 3 7-7M8 18h8"/>',
 slang:'<path d="M4 5h16v12H9l-5 4zM8 10h8M8 13h5"/>',
 article:'<path d="M5 3h11l4 4v14H5zM16 3v5h4M9 12h7M9 16h7"/>'
};
const rowIcon=id=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${iconPaths[id.split('/')[0]]||iconPaths.article}</svg>`;
const row=(id,title,description,glyph)=>`<a class="more-row" href="${route(id)}"><span class="more-glyph" aria-hidden="true">${rowIcon(id)}</span><span class="more-row-copy"><strong>${esc(title)}</strong>${description?`<span class="muted small">${esc(description)}</span>`:''}</span><span class="more-arrow" aria-hidden="true">›</span></a>`;
const search=(term='')=>`<form class="more-search" id="culture-search" role="search"><label for="culture-query">${h("Search articles")}</label><div><input id="culture-query" type="search" name="query" value="${esc(term)}" placeholder="${h("Try batik or food")}" maxlength="100"><button class="primary" type="submit">${h("Search")}</button></div></form>`;
const articleRow=x=>row('article/'+x.id,x.title,x.summary,categoryById(x.category).glyph);
const coverFor=id=>photos[id==='languages'?'language':id];
const photo=(p,cls='',eager=false)=>p?`<img class="${cls}" src="./${esc(p.path)}" alt="${esc(p.caption)}" width="${p.width}" height="${p.height}" loading="${eager?'eager':'lazy'}" decoding="async">`:'';
const photoFigure=(p,label='')=>p?`<figure class="culture-photo">${photo(p)}<figcaption>${label?esc(label)+': ':''}${esc(p.caption)} · <a href="${esc(p.source)}" target="_blank" rel="noopener noreferrer">${esc(p.author)}</a> · <a href="#more/sources">${esc(p.license)}</a></figcaption></figure>`:'';
const categoryTile=c=>`<a class="culture-tile" href="#more/category/${c.id}">${photo(coverFor(c.id))}<div><h3>${esc(c.title)}</h3><p class="small muted">${esc(c.description)}</p></div></a>`;
const articlePhoto=x=>photos[x.id]||(x.id==='batik'?photos.arts:x.id==='rendang-and-padang'?photos.food:x.id==='komodo-nature'?photos.facts:x.id==='temples-and-the-past'?photos.history:null);
function home(state){
  return `${heading(t("More"),'')}
  <section class="more-hero"><div class="hero-copy"><p class="welcome">${h("Culture & language")}</p><h2>${h('Get to know <em>Indonesia.</em>').replace('&lt;em&gt;','<em>').replace('&lt;/em&gt;','</em>')}</h2><p class="hero-description">${h("Discover the country beyond its language, one story at a time.")}</p><a class="primary" href="#more/explore">${h("Explore Indonesia →")}</a></div><figure class="more-hero-photo"><img src="assets/journal/scene2.webp" alt="${h("Editorial artwork inspired by a pinisi sailing through the Indonesian archipelago")}" width="1536" height="1024" decoding="async" fetchpriority="high"><figcaption>${h("Indonesian archipelago · Editorial artwork")}</figcaption></figure></section>
  <div class="more-home-settings"><section class="mar-top"><h2>${h("Preferences")}</h2><div class="more-group more-section">${row('settings',t("Settings"),t("Manage your learning preferences."),'⚙')}${row('language',t('Language'),locales.find(l=>l.id===state.language)?.native||'English','Aa')}${row('audio',t("Audio Preferences"),t("Voice and playback speed."),'♪')}${row('appearance',t("Appearance"),t("Theme and article reading size."),'◐')}${row('offline',t("Offline Learning"),t("Download audio for your chosen unit."),'↓')}</div></section>
  <section class="mar-top"><h2>${h("About")}</h2><div class="more-group more-section">${row('about',t("About HaloIndo"),'','H.')}${row('feedback',t("Feedback & Support"),'','?')}${row('sources',t("Credits & Sources"),'','↗')}</div></section></div>`;
}
function explore(state){
 const fact=dailyArticle(),featured=newsStories[0];
 return `${back()}<div class="explore-masthead"><div>${heading(t("Explore Indonesia"),t("Discover its languages, people, culture and places."))}</div><figure><img src="assets/brand/batik-studio.webp" alt="${h("Editorial artwork inspired by Indonesian batik craft")}" width="1440" height="960" decoding="async"><figcaption>${h("Editorial artwork")}</figcaption></figure></div><div class="explore-search">${search()}<a class="secondary saved-link" href="#more/saved">${h('Saved ({count}) →',{count:state.saved.length})}</a></div>
 <section class="panel more-fact"><div class="eyebrow">${h("Did you know?")}</div><h2>${esc(fact.fact)}</h2><a href="#more/article/${esc(fact.id)}" class="text-link">${h("Read the story →")}</a></section>
 <section class="mar-top explore-practice"><h2>${h("Practice beyond the course")}</h2><div class="more-grid more-section">${row('quiz',t("Cultural Quiz"),state.bestQuiz===null?t("Test your knowledge of Indonesia."):t('Best score: {score}% · Play again.',{score:state.bestQuiz}),'✓')}${row('slang',t("Indonesian Slang"),t("Understand casual conversations."),'☷')}</div></section><section class="mar-top news-section"><h2>${h("Indonesia in the news")}</h2><p class="small muted">${h("Selected cultural and language milestones · dated, offline stories.")}</p><div class="news-feature more-section"><a href="#more/article/${featured.id}" class="culture-tile">${photo(photos.tempe)}<div><p class="small muted">${esc(featured.date)} · ${esc(featured.publisher)}</p><h3>${esc(featured.headline)}</h3></div></a></div><div class="more-group more-section">${newsStories.slice(1).map(n=>row('article/'+n.id,n.headline,n.date+' · '+n.publisher,'↗')).join('')}</div></section>
 <section class="mar-top"><h2>${h("Explore by topic")}</h2><div class="culture-tiles more-section">${categories.map(categoryTile).join('')}</div></section>`;
}
function category(id){
  const c=categoryById(id);
  if(!c)return missing();
  return `${back(t("Explore Indonesia"),'explore')}${heading(c.title,c.description,t("Explore Indonesia"))}${photoFigure(coverFor(c.id))}<div class="more-grid">${articlesFor(id).map(articleRow).join('')}</div>`;
}
function article(id,state){
  const x=articleById(id);
  if(!x)return missing();
  const c=categoryById(x.category),saved=state.saved.includes(x.id);
  return `${back(c.title,'category/'+c.id)}<article class="culture-article"><div class="header"><div><div class="eyebrow">${esc(c.title)}</div><h1>${esc(x.title)}</h1><p class="muted">${esc(x.summary)}</p></div><button class="small-btn more-save" data-save-article="${esc(x.id)}" aria-pressed="${saved}">${saved?t("✓ Saved"):t("+ Save")}</button></div><p id="more-status" class="small muted" role="status"></p>
  ${photoFigure(articlePhoto(x)||coverFor(c.id),articlePhoto(x)?'':t("Category photo"))}
  <section class="panel culture-copy">${x.paragraphs.map(p=>`<p>${esc(p)}</p>`).join('')}</section>
  <section class="panel mar-top"><h2>${h("Words to know")}</h2><dl class="culture-words">${x.words.map(([id,en])=>`<div><dt lang="id" dir="ltr">${esc(id)}</dt><dd>${esc(en)}</dd></div>`).join('')}</dl></section>
  <section class="panel mar-top"><div class="eyebrow">${h("Did you know?")}</div><p>${esc(x.fact)}</p></section>
  <section class="mar-top"><h2>${h("Sources & further reading")}</h2><ul class="source-list">${x.refs.map(ref=>`<li>${external(sources[ref][1],sources[ref][0])}</li>`).join('')}</ul><p class="small muted">${h("Sources open online. This article is available offline after the app is cached.")}</p></section></article>
  <section class="mar-top"><h2>${h("Keep exploring")}</h2><div class="more-grid more-section">${articlesFor(c.id).filter(a=>a.id!==x.id).map(articleRow).join('')}</div><div class="actions"><a class="secondary" href="#more/quiz">${h("Try the cultural quiz →")}</a></div></section>`;
}
function searchPage(term){
  const results=searchArticles(term);
  return `${back(t("Explore Indonesia"),'explore')}${heading(t("Search Indonesia"),t("Find topics and Indonesian words."),t("Explore Indonesia"))}${search(term)}<p class="muted small" role="status">${h(results.length===1?'{count} article found':'{count} articles found',{count:results.length})}</p><div class="more-grid more-section">${results.map(articleRow).join('')}</div>${results.length?'':`<div class="panel empty"><h2>${h("No results")}</h2><p>${h("Try a shorter word, such as batik or Java.")}</p></div>`}`;
}
function savedPage(state){
  const saved=articles.filter(x=>state.saved.includes(x.id));
  return `${back(t("Explore Indonesia"),'explore')}${heading(t("Saved articles"),t("Return to your favorite discoveries."),t("Explore Indonesia"))}${saved.length?`<div class="more-grid">${saved.map(articleRow).join('')}</div>`:`<section class="panel empty"><h2>${h("No saved articles yet")}</h2><p>${h("Save any article from Explore Indonesia to find it here.")}</p><a class="primary" href="#more/explore">${h("Explore articles")}</a></section>`}`;
}
function quiz(state){
  return `${back(t("Explore Indonesia"),'explore')}${heading(t("Cultural Quiz"),t("Check what you know about Indonesia. This score is separate from your language course."),t("Practice"))}${`<p class="muted small more-best">${state.bestQuiz===null?t("No attempt yet."):t('Best score: {score}%',{score:state.bestQuiz})}</p>`}<section class="panel"><h2>${h('{number} questions',{number:culturalQuiz.length})}</h2><p class="muted small">${h("Choose one answer for each question.")}</p><form class="quiz" id="culture-quiz">${culturalQuiz.map((q,i)=>`<fieldset class="question"><legend>${i+1}. ${esc(q.question)}</legend>${q.options.map((o,j)=>`<label class="option"><input required type="radio" name="culture-${i}" value="${j}"><span${choiceAttributes('cultureQuiz.'+i+'.option.'+j)}>${esc(o)}</span></label>`).join('')}<div class="culture-explanation small" data-explanation="${i}" hidden></div></fieldset>`).join('')}<div class="actions"><button type="submit" class="primary">${h("Check answers")}</button><button type="button" class="secondary" data-retry-culture>${h("Start over")}</button></div></form><div id="culture-result" role="status" tabindex="-1"></div></section>`;
}
function slangPage(){
  return `${back(t("Explore Indonesia"),'explore')}${heading(t("Indonesian Slang"),t("Recognize informal expressions and when to use them."),t("Everyday speech"))}<p class="muted">${h("These forms vary by region and relationship. Use neutral or polite Indonesian in professional settings and with people you do not know well.")}</p><div class="more-grid more-section">${slang.map(([word,formal,meaning,example,translation,note])=>`<article class="panel slang-card"><h2 lang="id" dir="ltr">${esc(word)}</h2><p class="muted">${esc(meaning)}</p><p class="small">${h("Neutral:")} <strong lang="id" dir="ltr">${esc(formal)}</strong></p><div class="slang-example"><p lang="id" dir="ltr"><strong>${esc(example)}</strong></p><p class="small muted">${esc(translation)}</p></div><p class="small">${esc(note)}</p></article>`).join('')}</div><p class="small muted more-section">${external(sources.slang[1],sources.slang[0])} · ${external(sources.colloquial[1],sources.colloquial[0])}</p>`;
}
function languagePage(state){
 return `${back()}${heading(t("Language"),t("Choose the language used for explanations and navigation. You are still learning Indonesian."))}<section class="panel"><fieldset class="question"><legend>${h("Explanation language")}</legend>${locales.map(l=>`<label class="option locale-option"><input type="radio" name="more-language" value="${esc(l.id)}" ${state.language===l.id?'checked':''} ${l.available?'':'disabled'}><span><strong lang="${esc(l.id)}" dir="auto">${esc(l.native)}</strong></span>${l.available?'':`<span class="pill planned">${h("Planned")}</span>`}</label>`).join('')}</fieldset><p class="small muted" id="more-status" role="status"></p></section>`;
}
function settings(){
  return `${back()}${heading(t("Settings"),t("Your preferences and data stay on this device."))}<div class="more-group">${row('language',t("Language"),t("Choose explanation language."),'Aa')}${row('audio',t("Audio Preferences"),t("Voice and playback speed."),'♪')}${row('appearance',t("Appearance"),t("Theme and article reading size."),'◐')}${row('offline',t("Offline Learning"),t("Manage downloaded unit audio."),'↓')}</div><section class="panel mar-top"><h2>${h("Learning data")}</h2><p class="muted">${h("Course progress and saved vocabulary are stored locally. Export a backup from Progress. Your saved articles, cultural quiz score, and level exam history are separate.")}</p><div class="actions"><a class="secondary" href="#progress">${h("Course progress")}</a><button class="secondary" data-export-more>${h("Export culture, preferences & exams")}</button></div></section>`;
}
function appearance(state){
  return `${back(t("Settings"),'settings')}${heading(t("Appearance"),t("Choose a theme and comfortable article text size."))}<section class="panel"><fieldset class="question"><legend>${h("Theme")}</legend>${[['classic',t("Classic · Ivory & crimson")],['night',t("Night · Deep charcoal")]].map(([v,t])=>`<label class="option"><input type="radio" name="more-theme" value="${v}" ${state.theme===v?'checked':''}>${t}</label>`).join('')}</fieldset><fieldset class="question more-section"><legend>${h("Article reading size")}</legend>${[['standard',t("Standard")],['large',t("Large")]].map(([v,t])=>`<label class="option"><input type="radio" name="reading-size" value="${v}" ${state.readingSize===v?'checked':''}>${t}</label>`).join('')}</fieldset><div class="culture-copy appearance-preview"><p>${h("Learn Indonesian. Discover Indonesia.")}</p><p class="muted">${h("Preview your article text size here.")}</p></div><div id="more-status" role="status" class="small muted"></div></section>`;
}
function offline(parts,ctx){
  const level=ctx.levels.find(l=>l.id===parts[1])||ctx.levels[0];
  const n=Number(parts[2]);const unit=Number.isInteger(n)&&n>=1&&n<=level.units.length?n:1;
  return `${back(t("Settings"),'settings')}${heading(t("Offline Learning"),t("Read lessons and culture articles offline after the app has been cached. Download only the audio you need."))}<section class="panel"><h2>${h("App content")}</h2><p id="shell-cache-status" class="muted" role="status">${h("Checking offline availability…")}</p><button class="secondary more-section" data-check-offline>${h("Check availability")}</button></section><section class="panel mar-top"><h2>${h("Unit audio")}</h2><p class="muted">${h("Choose any BIPA 1–7 unit to view its download size and availability.")}</p><div class="more-selects more-section"><label>${h("Level")} <select id="offline-level">${ctx.levels.map(l=>`<option value="${l.id}" ${l===level?'selected':''}>${l.id.replace(/^BIPA(\d)$/,'BIPA $1')} · ${esc(l.name)}</option>`).join('')}</select></label><label>${h("Unit")} <select id="offline-unit">${level.units.map((u,i)=>`<option value="${i+1}" ${i+1===unit?'selected':''}>${i+1}. ${esc(u)}</option>`).join('')}</select></label></div>${ctx.audioSettings(level.id,unit)}<a class="text-link" href="#course/${level.id}/${String(unit).padStart(2,'0')}">${h("Open this unit →")}</a></section><p class="small muted more-section">${h("Browser storage limits may apply. Existing downloaded audio is kept during HaloIndo updates; clearing browser site data may remove it.")}</p>`;
}
function about(){
  return `${back()}${heading(t("About HaloIndo"),t("Learn Indonesian. Discover Indonesia."))}<section class="panel"><h2>${h("Indonesian language & culture")}</h2><p>${h("HaloIndo is an independent app for international learners, with Indonesian vocabulary, recorded audio, and courses from BIPA 1 to BIPA 7.")}</p><p class="more-section">${h("The culture guide introduces Indonesia’s diversity and living traditions. It is an introduction, not a comprehensive account of every community.")}</p><p class="more-section">${h("No account or backend is required. Course materials are original curriculum candidates; formal educator and native-speaker review are pending. HaloIndo does not issue CEFR or BIPA certification.")}</p><div class="actions">${external(repo,t("Project repository"))}</div></section>`;
}
function feedback(){
  return `${back()}${heading(t("Feedback & Support"),t("Help make HaloIndo better."))}<section class="panel"><h2>${h("Report an issue")}</h2><p class="muted">${h("Visit the project’s GitHub issues to share a bug, suggest a lesson improvement, or correct a cultural article. GitHub may require an account. Include the page title and steps to reproduce a problem.")}</p><div class="actions"><a class="primary" href="${repo}/issues/new" target="_blank" rel="noopener noreferrer">${h("Open GitHub issues ↗")}</a></div><p class="small muted more-section">${h("Do not include personal data, exported progress, or private information in a public issue.")}</p></section>`;
}
function credits(){
  return `${back()}${heading(t("Credits & Sources"),t("References for the culture guide and learning materials."))}<section class="panel"><h2>${h("Project & audio")}</h2><p>${h("HaloIndo uses original curriculum content and prerecorded ArboTTS voices, synthesized with Piper during the build.")}</p><p class="more-section">${external(repo+'/blob/main/docs/A1_AUDIO.md',t("Audio provenance and attribution"))}</p></section><section class="panel mar-top"><h2>${h("Culture references")}</h2><p class="muted">${h("Articles and example sentences are original educational summaries. Individual articles also link their sources. External resources require internet access.")}</p><ul class="source-list">${Object.values(sources).map(([name,url])=>`<li>${external(url,name)}</li>`).join('')}</ul></section><section class="panel mar-top"><h2>${h("Editorial artwork & typography")}</h2><p class="small muted">${h("The Today and More covers and the textile texture are AI-generated editorial artwork inspired by everyday Indonesian conversation, the Indonesian archipelago, and batik kawung motifs. They are not documentary photographs. Earlier studio covers inspired by Borobudur and batik craft are also AI-generated. DM Sans and Fraunces are locally hosted under the SIL Open Font License 1.1:")} <a class="text-link" href="./assets/fonts/dm-sans-OFL.txt">${h("DM Sans license")}</a> · <a class="text-link" href="./assets/fonts/fraunces-OFL.txt">${h("Fraunces license")}</a>.</p></section><section class="panel mar-top"><h2>${h("Photography")}</h2><p class="small muted">${h("Original Wikimedia Commons photographs, resized and converted to WebP. Individual derivative images retain their source license.")}</p><ul class="source-list">${Object.values(photos).map(p=>`<li>${external(p.source,p.caption)} · ${esc(p.author)} · ${p.licenseUrl?external(p.licenseUrl,p.license):esc(p.license)}</li>`).join('')}</ul></section>`;
}
function missing(){return `${back()}${heading(t("Page not found"),t("This page is not available."))}<a href="#more" class="primary">${h("Back to More")}</a>`;}
export function renderMore(parts,state,ctx){
  switch(parts[0]||''){
    case '':return home(state);
    case 'explore':return explore(state);
    case 'language':return languagePage(state);
    case 'category':return category(parts[1]);
    case 'article':return article(parts[1],state);
    case 'search':{let term='';try{term=decodeURIComponent(parts[1]||'').slice(0,100);}catch{}return searchPage(term);}
    case 'saved':return savedPage(state);
    case 'quiz':return quiz(state);
    case 'survival':return explore(state);
    case 'slang':return slangPage();
    case 'settings':return settings();
    case 'audio':return `${back(t("Settings"),'settings')}${heading(t("Audio Preferences"),t("Choose the voice and speed used in your lessons and vocabulary."))}<section class="panel">${ctx.audioSettings()}<p class="muted small">${h("Preferences also apply to recorded exam listening.")}</p></section>`;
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
    explanation.innerHTML=`<p><strong>${answers[i]===q.answer?t("Correct"):h('Correct answer: {answer}',{answer:q.options[q.answer]})}.</strong> ${esc(q.explanation)} <a class="text-link" href="#more/article/${q.article}">${h("Read more →")}</a></p>`;
  });
  output.innerHTML=`<div class="result ${score.percent<70?'fail':''}">${h('{count} / {total} correct',{count:score.correct,total:score.total})} · ${score.percent}%</div><p class="muted small">${saved?t("Best score saved on this device."):t("Score could not be saved on this device.")} ${h('Review the explanations above or try again.')}</p>`;
  output.focus();
}
