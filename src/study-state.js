// Independently stored reader preferences and the last unfinished lesson.
// No change to the existing progress, exam, saved-word, or audio schemas.
export const READER_KEY='haloindo.reader.v1';
export const STUDY_STEPS=['dialogue','notes','vocabulary','check'];
export const defaultReader=()=>({version:1,mode:'guided',lesson:null,step:'dialogue',answers:{}});
export function parseReader(raw){
 try{
  const v=JSON.parse(raw);
  if(v?.version!==1)return defaultReader();
  const lesson=typeof v.lesson==='string'&&/^(?:[abc][12]|bipa[1-7])-\d{2}-\d{2}$/.test(v.lesson)?v.lesson:null;
  const answers=v.answers&&typeof v.answers==='object'&&!Array.isArray(v.answers)?Object.fromEntries(Object.entries(v.answers).filter(([k,n])=>/^\d{1,2}$/.test(k)&&Number.isInteger(n)&&n>=0&&n<20)):{};
  return {version:1,mode:v.mode==='full'?'full':'guided',lesson,step:lesson&&STUDY_STEPS.includes(v.step)?v.step:'dialogue',answers:lesson?answers:{}};
 }catch{return defaultReader();}
}
export function loadReader(storage){try{return parseReader(storage.getItem(READER_KEY));}catch{return defaultReader();}}
export function saveReader(storage,state){try{storage.setItem(READER_KEY,JSON.stringify(state));return true;}catch{return false;}}
export function enterLesson(state,id){return state.lesson===id?state:{...state,lesson:id,step:'dialogue',answers:{}};}
export function finishLesson(state){return {...state,lesson:null,step:'dialogue',answers:{}};}
export function validAnswer(state,quiz,index){const answer=state.answers[index];return Number.isInteger(answer)&&answer>=0&&answer<quiz[index]?.options.length?answer:null;}
