// Keep the existing storage key so the BIPA 1–7 upgrade preserves saved progress.
export const STORAGE_KEY='katanusa.progress.v1';
const LEGACY_PREFIX={a1:'bipa1',a2:'bipa2',b1:'bipa3',b2:'bipa4',c1:'bipa5',c2:'bipa6'};
export function migrateLevelId(id){
  const key=id?.toLowerCase();
  return Object.hasOwn(LEGACY_PREFIX,key)?LEGACY_PREFIX[key].toUpperCase():id;
}
export function migrateLessonId(id){
  if(typeof id!=='string')return null;
  if(/^bipa[1-7]-\d{2}-\d{2}$/.test(id))return id;
  const match=id.match(/^(a1|a2|b1|b2|c1|c2)(-\d{2}-\d{2})$/);
  return match?LEGACY_PREFIX[match[1]]+match[2]:null;
}
export function emptyProgress(){return {version:1,completed:{},cards:{}};}
export function parseProgress(raw){
  try {
    const x=JSON.parse(raw);
    if(x?.version!==1||!x.completed||typeof x.completed!=='object'||Array.isArray(x.completed)||!x.cards||typeof x.cards!=='object'||Array.isArray(x.cards)) return emptyProgress();
    const completed={};
    for(const [id,score] of Object.entries(x.completed)){
      const normalized=migrateLessonId(id);
      if(normalized&&Number.isFinite(score)&&score>=0&&score<=100){
        completed[normalized]=Math.max(completed[normalized]??0,score);
      }
    }
    const cards=Object.fromEntries(Object.entries(x.cards).filter(([name,value])=>name.length<=300&&value===true&&name!=='__proto__'&&name!=='constructor'&&name!=='prototype'));
    const state={version:1,completed,cards};
    if([1,2,3,5].includes(x.goal))state.goal=x.goal;
    if(Number.isInteger(x.day)&&Number.isSafeInteger(x.streak)&&x.streak>0&&Array.isArray(x.ids)){
      const ids=[...new Set(x.ids.filter(id=>typeof id==="string"&&completed[id]>=70))];
      if(ids.length)Object.assign(state,{day:x.day,ids,streak:x.streak});
    }
    return state;
  } catch{return emptyProgress();}
}
export function loadProgress(storage){try{return parseProgress(storage.getItem(STORAGE_KEY));}catch{return emptyProgress();}}
export function saveProgress(storage,p){try{storage.setItem(STORAGE_KEY,JSON.stringify(p));return true;}catch{return false;}}
export function calculateScore(quiz,answers){return quiz.length?Math.round(100*quiz.filter((q,i)=>answers[i]===q.answer).length/quiz.length):0;}
export function recordResult(progress,id,score){const normalized=migrateLessonId(id)||id;return {...progress,completed:{...progress.completed,[normalized]:Math.max(progress.completed[normalized]??0,score)}};}
export function isComplete(progress,id){const normalized=migrateLessonId(id)||id;return (progress.completed[normalized]??0)>=70;}
export function toggleCard(progress,word){return setCard(progress,word,!Object.hasOwn(progress.cards,word));}

export function setCard(progress,word,saved){
  const cards={...progress.cards};
  if(saved)return {...progress,cards:{...cards,[word]:true}};
  delete cards[word];
  return {...progress,cards};
}

// Serialize read-modify-write across cooperating views on this origin. On
// browsers without Web Locks, still read just before the synchronous write.
export async function updateProgress(storage,change,{locks,fallback=emptyProgress()}={}){
  const write=()=>{
    let current;
    try{current=parseProgress(storage.getItem(STORAGE_KEY));}
    catch{return {progress:change(fallback),saved:false};}
    const progress=change(current);
    return {progress,saved:saveProgress(storage,progress)};
  };
  if(!locks?.request)return write();
  return locks.request(STORAGE_KEY,write);
}

// Calendar days in the learner's timezone, independent of DST.
function dayNumber(date){
  return Date.UTC(date.getFullYear(),date.getMonth(),date.getDate())/86400000;
}
export function dailyStats(state,date=new Date()){
  const day=dayNumber(date), gap=day-state.day;
  return {day,ids:gap===0?state.ids:[],streak:gap===0||gap===1?state.streak:0};
}
export function studyResult(state,id,score,date=new Date()){
  const next=recordResult(state,id,score);
  if(score<70)return next;
  const {day,ids,streak}=dailyStats(state,date);
  return {...next,day,ids:[...new Set([...ids,id])],streak:streak+Number(state.day!==day)};
}
