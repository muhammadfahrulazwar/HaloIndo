// Keep the existing storage key so the Halo Indo rebrand does not reset saved progress.
export const STORAGE_KEY='katanusa.progress.v1';
export function emptyProgress(){return {version:1,completed:{},cards:{}};}
export function parseProgress(raw){
  try { const x=JSON.parse(raw); if(x?.version!==1||!x.completed||typeof x.completed!=='object'||Array.isArray(x.completed)||!x.cards||typeof x.cards!=='object'||Array.isArray(x.cards)) return emptyProgress(); const completed=Object.fromEntries(Object.entries(x.completed).filter(([id,score])=>/^[abc][12]-\d{2}-\d{2}$/.test(id)&&Number.isFinite(score)&&score>=0&&score<=100)); const cards=Object.fromEntries(Object.entries(x.cards).filter(([name,value])=>name.length<=300&&value===true&&name!=='__proto__'&&name!=='constructor'&&name!=='prototype')); return {version:1,completed,cards}; } catch{return emptyProgress()}
}
export function loadProgress(storage){try{return parseProgress(storage.getItem(STORAGE_KEY));}catch{return emptyProgress();}}
export function saveProgress(storage,p){try{storage.setItem(STORAGE_KEY,JSON.stringify(p));return true;}catch{return false;}}
export function calculateScore(quiz,answers){return quiz.length?Math.round(100*quiz.filter((q,i)=>answers[i]===q.answer).length/quiz.length):0;}
export function recordResult(progress,id,score){return {...progress,completed:{...progress.completed,[id]:Math.max(progress.completed[id]??0,score)}};}
export function isComplete(progress,id){return (progress.completed[id]??0)>=70;}
export function toggleCard(progress,word){const cards={...progress.cards};if(cards[word])delete cards[word];else cards[word]=true;return {...progress,cards};}
