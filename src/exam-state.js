import {examFor,examLevels} from './exam-bank.js?v=1.2.0';
export const EXAM_KEY='haloindo.exams.v1';
const LEGACY_EXAM_LEVEL={A1:'BIPA1',A2:'BIPA2',B1:'BIPA3',B2:'BIPA4',C1:'BIPA5',C2:'BIPA6'};
export const emptyExams=()=>({version:1,active:{},history:{}});
const validNumber=n=>Number.isSafeInteger(n)&&n>=0;
const sanitizeAnswers=(answers,exam)=>exam.questions.map((q,i)=>Number.isInteger(answers?.[i])&&answers[i]>=0&&answers[i]<q.options.length?answers[i]:null);
const selfCheck=v=>Array.from({length:4},(_,i)=>v?.[i]===true);
const validId=id=>typeof id==='string'&&/^\d+-[a-z0-9]{1,12}$/.test(id);
export function examScore(exam,answers){
 const sections=Object.fromEntries(exam.skills.map(skill=>[skill,{correct:0,total:0}]));
 exam.questions.forEach((q,i)=>{sections[q.skill].total++;if(q.answer===answers[i])sections[q.skill].correct++;});
 const correct=Object.values(sections).reduce((sum,s)=>sum+s.correct,0),total=exam.questions.length;
 return {correct,total,percent:Math.round(100*correct/total),passed:100*correct>=70*total,sections};
}
export function parseExams(raw){
 const state=emptyExams();
 try{
  const x=JSON.parse(raw);if(x?.version!==1)return state;
  const legacyFor=Object.fromEntries(Object.entries(LEGACY_EXAM_LEVEL).map(([oldL,newL])=>[newL,oldL]));
  for(const level of examLevels){
   const exam=examFor(level),oldLevel=legacyFor[level];
   const a=x.active?.[level]||(oldLevel?x.active?.[oldLevel]:undefined);
   if(validId(a?.id)&&validNumber(a.started)&&validNumber(a.deadline)&&a.deadline===a.started+exam.minutes*60000)
    state.active[level]={id:a.id,started:a.started,deadline:a.deadline,answers:sanitizeAnswers(a.answers,exam)};
   const used=new Set();
   const rawHistory=[...(Array.isArray(x.history?.[level])?x.history[level]:[]),...(oldLevel&&Array.isArray(x.history?.[oldLevel])?x.history[oldLevel]:[])];
   state.history[level]=rawHistory.filter(a=>validId(a?.id)&&validNumber(a.started)&&validNumber(a.finished)&&a.finished>=a.started&&!used.has(a.id)&&used.add(a.id)).slice(0,20).map(a=>({id:a.id,started:a.started,finished:a.finished,expired:a.expired===true,answers:sanitizeAnswers(a.answers,exam),writing:typeof a.writing==='string'?a.writing.slice(0,6000):'',writingChecks:selfCheck(a.writingChecks),speakingChecks:selfCheck(a.speakingChecks)}));
  }
 }catch{}
 return state;
}
export function loadExams(storage){try{return parseExams(storage.getItem(EXAM_KEY));}catch{return emptyExams();}}
export function saveExams(storage,state){try{storage.setItem(EXAM_KEY,JSON.stringify(state));return true;}catch{return false;}}
export function startExam(state,level,now=Date.now(),suffix=Math.random().toString(36).slice(2,10)){
 const exam=examFor(level);if(!exam||state.active[level])return state;
 return {...state,active:{...state.active,[level]:{id:now+'-'+suffix,started:now,deadline:now+exam.minutes*60000,answers:Array(exam.questions.length).fill(null)}}};
}
export function answerExam(state,level,index,answer,now=Date.now()){
 const exam=examFor(level),active=state.active[level];
 if(!exam||!active||now>=active.deadline||!Number.isInteger(index)||!exam.questions[index]||!Number.isInteger(answer)||answer<0||answer>=exam.questions[index].options.length)return state;
 const answers=active.answers.slice();answers[index]=answer;
 return {...state,active:{...state.active,[level]:{...active,answers}}};
}
export function finishExam(state,level,now=Date.now()){
 const active=state.active[level];if(!active)return state;
 const {id,started,deadline,answers}=active,previous=state.history[level]||[],copy={...state.active};delete copy[level];
 return {...state,active:copy,history:{...state.history,[level]:[{id,started,finished:Math.max(started,Math.min(now,deadline)),expired:now>=deadline,answers,writing:'',writingChecks:selfCheck(),speakingChecks:selfCheck()},...previous].slice(0,20)}};
}
export function expireExams(state,now=Date.now()){for(const level of examLevels)if(state.active[level]?.deadline<=now)state=finishExam(state,level,now);return state;}
export function updateSelfReview(state,level,id,field,value){
 if(!['writing','writingChecks','speakingChecks'].includes(field))return state;
 const history=state.history[level];if(!history?.some(a=>a.id===id))return state;
 const safe=field==='writing'?String(value).slice(0,6000):selfCheck(value);
 return {...state,history:{...state.history,[level]:history.map(a=>a.id===id?{...a,[field]:safe}:a)}};
}
export const bestExam=(state,level)=>{const exam=examFor(level),scores=(state.history[level]||[]).map(a=>examScore(exam,a.answers));return scores.length?Math.max(...scores.map(s=>s.percent)):null;};
