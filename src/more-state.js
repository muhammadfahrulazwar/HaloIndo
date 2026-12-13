import {resolveLocale} from './locales.js?v=1.0.0-rc.5';
// Separate from katanusa.progress.v1 and the existing voice/rate keys.
export const MORE_KEY='haloindo.more.v1';
export const defaultMore=()=>({version:1,theme:'classic',readingSize:'standard',language:'en',saved:[],bestQuiz:null});
export function parseMore(raw,articleIds){
  try{
    const x=JSON.parse(raw);
    if(x?.version!==1)return defaultMore();
    return {
      version:1,
      theme:['classic','night'].includes(x.theme)?x.theme:'classic',
      readingSize:['standard','large'].includes(x.readingSize)?x.readingSize:'standard',
      language:resolveLocale(x.language),
      saved:Array.isArray(x.saved)?[...new Set(x.saved.filter(id=>articleIds.includes(id)))]:[],
      bestQuiz:Number.isInteger(x.bestQuiz)&&x.bestQuiz>=0&&x.bestQuiz<=100?x.bestQuiz:null
    };
  }catch{return defaultMore();}
}
export function loadMore(storage,articleIds){try{return parseMore(storage.getItem(MORE_KEY),articleIds);}catch{return defaultMore();}}
export function saveMore(storage,state){try{storage.setItem(MORE_KEY,JSON.stringify(state));return true;}catch{return false;}}
export function toggleArticle(state,id,articleIds){
  if(!articleIds.includes(id))return state;
  return {...state,saved:state.saved.includes(id)?state.saved.filter(x=>x!==id):[...state.saved,id]};
}
export function scoreCulture(quiz,answers){
  if(!quiz.length||answers.length!==quiz.length||answers.some((n,i)=>!Number.isInteger(n)||n<0||n>=quiz[i].options.length))return null;
  const correct=quiz.filter((q,i)=>answers[i]===q.answer).length;
  return {correct,total:quiz.length,percent:Math.round(100*correct/quiz.length)};
}
