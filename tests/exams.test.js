import test from 'node:test';
import assert from 'node:assert/strict';
import {examFor,examLevels} from '../src/exam-bank.js';
import {clipFor} from '../src/audio.js';
import {examScore,emptyExams,startExam,answerExam,finishExam,expireExams,parseExams,saveExams,loadExams,bestExam,updateSelfReview,EXAM_KEY} from '../src/exam-state.js';
import {renderExam} from '../src/exams.js';
test('Seven distinct BIPA exams cover four objectively scored skills plus writing and speaking',()=>{
 assert.deepEqual(examLevels,['BIPA1','BIPA2','BIPA3','BIPA4','BIPA5','BIPA6','BIPA7']);
 const all=new Set();
 for(const level of examLevels){const exam=examFor(level);assert.equal(exam.questions.length,24);assert.equal(new Set(exam.questions.map(q=>q.id)).size,24);
  for(const skill of exam.skills)assert.equal(exam.questions.filter(q=>q.skill===skill).length,6);
  for(const q of exam.questions){assert.equal(q.options.length,3);assert.equal(new Set(q.options).size,3);assert.ok(q.options[q.answer]);assert.ok(q.explanation);assert.ok(!all.has(q.question));all.add(q.question);
   if(q.audio)for(const voice of ['nina','omar'])assert.ok(clipFor(q.audio.text,voice),level+' '+q.audio.lessonId+' '+voice);}
  assert.ok(exam.writing&&exam.speaking&&exam.sample);assert.equal(examScore(exam,exam.questions.map(q=>q.answer)).percent,100);
  assert.equal(examScore(exam,Array(24).fill(null)).percent,0);
 }
 assert.equal(examFor('__proto__'),null);
});
test('Timed attempts persist, resume, expire, and score unanswered questions as incorrect',()=>{
 const e=examFor('BIPA1'),now=1700000000000;let state=startExam(emptyExams(),'BIPA1',now,'test');
 const map=new Map([['katanusa.progress.v1','old']]);const store={getItem:k=>map.get(k),setItem:(k,v)=>map.set(k,v)};
 assert.equal(state.active.BIPA1.deadline,now+20*60000);assert.equal(startExam(state,'BIPA1',now+1),state);
 for(let i=0;i<17;i++)state=answerExam(state,'BIPA1',i,e.questions[i].answer,now+1000);
 assert.equal(saveExams(store,state),true);state=loadExams(store);assert.equal(state.active.BIPA1.answers.filter(a=>a!==null).length,17);
 assert.equal(answerExam(state,'BIPA1',17,e.questions[17].answer,state.active.BIPA1.deadline),state);
 state=expireExams(state,now+20*60000);assert.equal(state.active.BIPA1,undefined);const a=state.history.BIPA1[0];assert.equal(a.expired,true);assert.equal(bestExam(state,'BIPA1'),71);assert.equal(examScore(e,a.answers).passed,true);
 assert.equal(examScore(e,a.answers.map((v,i)=>i===16?null:v)).passed,false);
 state=updateSelfReview(state,'BIPA1',a.id,'writing','Halo!');state=updateSelfReview(state,'BIPA1',a.id,'speakingChecks',[true,false,true,false]);
 assert.equal(state.history.BIPA1[0].writing,'Halo!');assert.equal(state.history.BIPA1[0].speakingChecks[2],true);
 assert.equal(map.get('katanusa.progress.v1'),'old');assert.ok(map.has(EXAM_KEY));
 assert.match(renderExam(['BIPA1','result',a.id],state),/71%/);assert.match(renderExam(['BIPA1','result',a.id],state),/Halo!/);
 const old=JSON.stringify({...state,history:{BIPA1:[{...a,answers:[99,-1],writing:'x'.repeat(7000)}]}});
 const parsed=parseExams(old);assert.equal(parsed.history.BIPA1[0].answers[0],null);assert.equal(parsed.history.BIPA1[0].writing.length,6000);
});
test('Timed exam screen does not reveal transcripts, answers, or explanations before submission',()=>{
 const state=startExam(emptyExams(),'BIPA5'),html=renderExam(['BIPA5','take'],state),e=examFor('BIPA5');
 assert.equal((html.match(/data-exam-listen/g)||[]).length,6);assert.equal((html.match(/class="question exam-question"/g)||[]).length,24);
 for(const q of e.questions.filter(q=>q.audio))assert.ok(!html.includes(q.audio.text));
 assert.doesNotMatch(html,/Correct answer:|Answer review/);
});
