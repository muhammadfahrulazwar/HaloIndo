const $ = s => document.querySelector(s);
const list = s => [...document.querySelectorAll(s)];
const copy = {
  'Skip to content':'Ke konten utama',Home:'Beranda','How it works':'Cara belajar',Levels:'Tingkatan',FAQ:'Tanya jawab',
  'Open app':'Buka aplikasi','Learn Indonesian,':'Belajar bahasa','one word':'Indonesia','at a time.':'tiap hari.',
  'Build confidence in everyday conversations with bite-sized lessons, audio practice, and stories from across Indonesia.':'Belajar mengobrol sehari-hari lewat pelajaran singkat, latihan menyimak, dan cerita dari berbagai daerah di Indonesia.',
  'Start learning':'Mulai belajar','Try a lesson':'Coba latihan','100% free':'100% gratis','No sign-up required':'Tanpa daftar','Good morning!':'Sapaan di pagi hari',
  'Make learning a daily habit':'Belajar sedikit setiap hari',
  'Set a goal of 1, 2, 3 or 5 lessons a day. Pass a quiz with 70% or more to keep your streak going.':'Pilih target 1, 2, 3, atau 5 pelajaran per hari. Lulus kuis dengan nilai minimal 70% setiap hari untuk menjaga rentetan belajarmu.',
  'Earn 10 XP the first time you pass each lesson. Follow your progress across seven levels and collect milestone badges.':'Dapatkan 10 XP saat pertama kali lulus setiap pelajaran. Pantau progres di tujuh tingkat dan kumpulkan lencana pencapaian.',
  'View my progress':'Lihat progres saya',
  '320 lessons':'320 pelajaran','80 units · BIPA 1–7':'80 unit · BIPA 1–7','Real conversations':'Percakapan','Everyday situations':'Situasi sehari-hari',
  'Audio practice':'Latihan audio','Listen and repeat':'Simak dan tirukan','10 languages':'10 bahasa','Learn in your language':'Pilihan bahasa pengantar',
  'Your first conversation':'Percakapan pertamamu','Meet someone on a morning walk. What do you say?':'Kamu bertemu tetangga saat jalan pagi. Bagaimana kamu menyapanya?',
  'Listen to the dialogue':'Dengarkan dialog','Review the phrases':'Pelajari ungkapan','Take a quick quiz':'Coba kuis singkat',
  'Course levels':'Tingkatan belajar','Where will you start?':'Mau mulai dari mana?','Common questions':'Pertanyaan umum',
  'Ready to say halo?':'Siap menyapa?','Made in Indonesia':'Dibuat di Indonesia','Audio credits':'Kredit audio',
  'BIPA 1 · Morning greetings':'BIPA 1 · Sapaan pagi','Listen':'Dengarkan','Flip card':'Balik kartu','Previous':'Sebelumnya','Next':'Lanjut',
  'Correct!':'Benar!','Not quite. Try again.':'Belum tepat. Coba lagi.','Finish':'Selesai','Try again':'Ulangi kuis',
  'You did it!':'Berhasil!', 'lessons':'pelajaran','units':'unit','Start':'Mulai','Audio unavailable. Please try again.':'Audio tidak tersedia. Coba lagi.'
};
const lines = [
  ['Selamat pagi!', 'Good morning!', 'Sapaan di pagi hari'],
  ['Selamat pagi! Apa kabar?', 'Good morning! How are you?', 'Menyapa dan menanyakan kabar'],
  ['Baik, terima kasih.', 'Fine, thank you.', 'Menjawab dengan sopan'],
  ['Sama-sama.', 'You’re welcome.', 'Membalas ucapan terima kasih']
];
const quiz = [
  ['How do you greet someone in the morning?','Bagaimana kamu menyapa seseorang di pagi hari?',['Selamat malam','Selamat pagi','Apa kabar?'],1],
  ['How do you reply to “Terima kasih”?','Apa balasan untuk “Terima kasih”?',['Sama-sama','Selamat sore','Halo'],0],
  ['What does “Apa kabar?” mean?','Apa yang ditanyakan lewat “Apa kabar?”',['Where are you?','What is your name?','How are you?'],2,['Lokasi seseorang','Nama seseorang','Keadaan seseorang']]
];
const levels = [
  ['BIPA 1','Basic 1','Pemula','Greet a neighbor, order a meal and ask for directions.','Sapa tetangga, pesan makanan, dan tanyakan arah.',11],
  ['BIPA 2','Basic 2','Dasar','Make plans with friends, shop at a market and talk about your weekend.','Buat janji dengan teman, belanja di pasar, dan ceritakan akhir pekanmu.',11],
  ['BIPA 3','Intermediate 1','Pra-Madya','Tell a story, give advice and explain why you disagree.','Ceritakan pengalaman, beri saran, dan sampaikan alasanmu berbeda pendapat.',13],
  ['BIPA 4','Intermediate 2','Madya','Negotiate a plan at work, write a formal letter and discuss social issues.','Rundingkan rencana kerja, tulis surat resmi, dan diskusikan isu sosial.',13],
  ['BIPA 5','Advanced 1','Pra-Mahir','Evaluate research, build a persuasive argument and analyze literature.','Kaji hasil penelitian, susun argumen yang meyakinkan, dan analisis karya sastra.',11],
  ['BIPA 6','Advanced 2','Mahir','Interpret figurative language, translate across contexts and defend a position in a debate.','Tafsirkan bahasa kiasan, terjemahkan teks sesuai konteks, dan pertahankan pendapat dalam debat.',11],
  ['BIPA 7','Mastery','Paripurna','Draft proposals, interpret literature and write reports for different audiences.','Susun proposal, tafsirkan karya sastra, dan tulis laporan untuk beragam pembaca.',10]
];
const faq = [
 ['Is HaloIndo free?','Yes. You can open all seven levels without paying or creating an account. Your progress and saved cards stay in the browser you use.','Apakah HaloIndo gratis?','Ya. Kamu bisa membuka ketujuh tingkatan tanpa membayar atau membuat akun. Progres dan kartu belajarmu tersimpan di peramban yang kamu gunakan.'],
 ['Can I start with no Indonesian?','Yes. Start at BIPA 1 with greetings and introductions. You can listen to each line again or slow down the audio in the app.','Bisa mulai dari nol?','Bisa. Mulailah di BIPA 1 dengan sapaan dan perkenalan. Di aplikasi, kamu bisa mengulang setiap kalimat atau memperlambat audio.'],
 ['Which languages can I learn in?','The app offers explanations in English, Simplified Chinese, Spanish, German, Japanese, Korean, French, Dutch, Arabic and Russian. Choose your language in the app’s language settings.','Bahasa pengantar apa saja yang tersedia?','Aplikasi menyediakan penjelasan dalam bahasa Inggris, Mandarin sederhana, Spanyol, Jerman, Jepang, Korea, Prancis, Belanda, Arab, dan Rusia. Pilih bahasa lewat pengaturan bahasa di aplikasi.'],
 ['Can I study offline?','Open the app online first. Download the audio for the units you want before going offline. Use the same browser and device to access your downloads.','Bisakah belajar tanpa internet?','Buka aplikasi dengan koneksi internet terlebih dahulu. Unduh audio per unit sebelum belajar luring. Gunakan peramban dan perangkat yang sama untuk membuka hasil unduhan.'],
 ['Do I get a certificate?','Pass every lesson in a level, then open Progress to print or save a HaloIndo completion certificate as a PDF. It is a personal study record, not an official BIPA qualification.','Apakah saya mendapat sertifikat?','Setelah lulus semua pelajaran dalam satu tingkat, buka halaman progres untuk mencetak atau menyimpan sertifikat penyelesaian HaloIndo sebagai PDF. Sertifikat ini merupakan catatan belajar mandiri, bukan sertifikat resmi BIPA.']
];
let id=false, mode='listen', card=0, flipped=false, question=0, choice=-1, level=0;
const t = s=>id ? copy[s]||s : s;
const icon = name=>`<svg aria-hidden="true" class="ico"><use href="#${name}"/></svg>`;
const audio = new Audio();
let active, noticeTimer;
function stop(){
  audio.pause();
  active?.classList.remove('playing');
  active=null;
}
audio.onended=stop;
function play(button){
  stop();
  active=button;
  active.classList.add('playing');
  audio.src='assets/'+button.dataset.audio+'.mp3';
  audio.play().catch(error=>{
    if(error.name==='AbortError'||active!==button)return;
    stop();
    $('#notice').textContent=t('Audio unavailable. Please try again.');
    clearTimeout(noticeTimer);
    noticeTimer=setTimeout(()=>$('#notice').textContent='',3500);
  });
}
const demo=$('#demo');
function renderDemo(focus){
  stop();
  list('#steps button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.mode===mode));
  let content='';
  if(mode==='listen'){
    content=lines.map(([phrase,en,indo],i)=>`<button class="dialogue" data-audio="${i}" aria-label="${t('Listen')} · ${phrase} · ${id?indo:en}"><span class="listen">${icon('sound')}</span><span><b lang="id">${phrase}</b><small>${id?indo:en}</small></span></button>`).join('')+
      `<button class="next" data-mode="review">${t('Review the phrases')}</button>`;
  }else if(mode==='review'){
    content=`<button class="card" data-do="flip" aria-pressed="${flipped}"><small>${card+1} / 4</small><span lang="${flipped&&!id?'en':'id'}">${lines[card][flipped?(id?2:1):0]}</span><small>${t('Flip card')}</small></button>
    <div class="card-nav"><button class="next" data-do="prev" ${!card?'disabled':''}>${t('Previous')}</button>${card===3?`<button class="next" data-mode="quiz">${t('Take a quick quiz')}</button>`:`<button class="next" data-do="next">${t('Next')}</button>`}</div>`;
  }else if(question<quiz.length){
    const q=quiz[question], correct=choice===q[3];
    content=`<p>${question+1} / ${quiz.length}</p><h3>${q[+id]}</h3>`+(id&&q[4]||q[2]).map((a,i)=>`<button class="option ${i===choice?(correct?'right':'wrong'):''}" data-answer="${i}" ${correct?'disabled':''}>${a}</button>`).join('')+
    `<div class="quiz-foot"><b role="status">${choice<0?'':t(correct?'Correct!':'Not quite. Try again.')}</b>${correct?`<button class="next" data-do="advance">${t(question===2?'Finish':'Next')}</button>`:''}</div>`;
  }else{
    content=`<h3>${t('You did it!')} 3 / 3</h3><p>${id?'Sekarang kamu bisa menyapa, menanyakan kabar, dan membalas ucapan terima kasih.':'You can now greet someone, ask how they are and respond to a thank you.'}</p><br><a class="btn compact" href="https://haloindo.vercel.app/#course/BIPA1">${t('Start learning')}</a><button class="next" data-mode="quiz">${t('Try again')}</button>`;
  }
  demo.innerHTML=(mode!=='quiz'?`<h3>${t('BIPA 1 · Morning greetings')}</h3>`:'')+content;
  if(focus)(demo.querySelector(focus)||demo).focus({preventScroll:true});
}
function setMode(newMode){
  mode=newMode;card=0;flipped=false;question=0;choice=-1;
  renderDemo();
}
function showLevel(){
  list('#choices button').forEach((b,i)=>b.setAttribute('aria-pressed',level===i));
  const row=levels[level];
  $('#levels').style.setProperty('--tone',getComputedStyle(list('#choices button')[level]).getPropertyValue('--tone'));
  $('.level-details').innerHTML=`<h3>${row[0]} · ${row[1+Number(id)]}</h3><p>${row[3+Number(id)]}</p><span>${row[5]} ${t('units')} · ${row[5]*4} ${t('lessons')}</span><a class="btn compact" href="https://haloindo.vercel.app/#course/BIPA${level+1}">${t('Start')} ${row[0]}</a>`;
}
$('#choices').innerHTML=levels.map(([name],i)=>`<button data-level="${i}">${name}</button>`).join('');
function translate(){
  const lang=id?'id':'en';
  document.documentElement.lang=lang;
  $('select').value=lang;
  $('#locale').textContent=lang.toUpperCase();
  document.title=id?'HaloIndo — Belajar bahasa Indonesia tiap hari':'HaloIndo — Learn Indonesian, one word at a time';
  list('[data-t]').forEach(e=>e.textContent=t(e.dataset.t));
  $('.scenery>img').alt=id?'Berkendara di antara Candi Borobudur dan persawahan Jawa pada pagi hari':'A morning scooter ride past Borobudur and the rice fields of Java';
  $('.bubble').setAttribute('aria-label',t('Listen')+' · Selamat pagi! · '+t('Good morning!'));
  const open=list('details').map(x=>x.open);
  $('#questions').innerHTML=faq.map((r,i)=>`<details ${open[i]?'open':''}><summary>${r[id?2:0]}</summary><p>${r[id?3:1]}</p></details>`).join('');
  renderDemo();showLevel();
}
try{id=localStorage.getItem('landing-language')==='id'}catch{}
translate();
$('select').onchange=e=>{
  id=e.target.value==='id';
  try{localStorage.setItem('landing-language',e.target.value)}catch{}
  translate();
};
const hamburger=$('.hamburger'),menu=$('#menu');
function toggle(open){
  menu.classList.toggle('open',open);
  hamburger.setAttribute('aria-expanded',open);
}
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&menu.classList.contains('open')){toggle(false);hamburger.focus()}
});
document.addEventListener('click',e=>{
  const b=e.target.closest('button,a');
  if(b===hamburger){toggle(!menu.classList.contains('open'));return}
  toggle(false);
  if(!b)return;
  const d=b.dataset;
  if(b.id==='try'){setMode('listen');demo.focus({preventScroll:true})}
  if(d.audio!==undefined){play(b);return}
  if(d.mode){
    const fromDemo=demo.contains(b);
    setMode(d.mode);
    if(fromDemo)demo.focus({preventScroll:true});
    if(matchMedia('(max-width:800px)').matches)$('#steps').scrollIntoView({block:'start'});
  }
  if(d.do){
    if(d.do==='flip')flipped=!flipped;
    else if(d.do==='advance'){question++;choice=-1}
    else{card+=d.do==='next'?1:-1;flipped=false}
    renderDemo(mode==='review'?'.card':'h3');
  }
  if(d.answer!==undefined){
    choice=Number(d.answer);
    renderDemo(choice===quiz[question][3]?'.next':'.wrong');
  }
  if(d.level!==undefined){level=Number(d.level);showLevel()}
});
const links=list('nav a');
function markSection(){
  const section=links.filter(a=>document.querySelector(a.hash).getBoundingClientRect().top<=window.innerHeight*.33).pop()||links[0];
  links.forEach(a=>{
    a.classList.toggle('current',a===section);
    if(a===section)a.setAttribute('aria-current','location');
    else a.removeAttribute('aria-current');
  });
}
window.addEventListener('scroll',markSection,{passive:true});
markSection();
