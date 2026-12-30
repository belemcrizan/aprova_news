import test from 'node:test'
import assert from 'node:assert/strict'
import {modules} from '../scripts/registry.mjs'
import {fresh,createSession,confirmAnswer,validateConfirmations,attempts,submit,assess,allowConsultation,mastery,replaySession,plans,shuffle,originMode,studyOrigin} from '../src/engine.js'
import {restoreItems,serializeProgress} from '../src/progress.js'
import {createCalibration} from '../src/calibration.js'
import {mockFlow,studyUI} from '../src/study.js'
import {catalog} from '../src/catalog.js'
import {depthItems,documentaryBank,additionalBank,reinforcementBank} from '../src/depthData.js'
import {blueprints} from '../src/blueprints.js'

function prepare(id='D46.M01',school='Médio'){
 const state=fresh()
 state.profile.school=school
 const s=state.sessions.exam=createSession(state,modules,id,'exam',1,'',100)
 return {state,s,q:s.items[0]}
}
const miss=q=>(q.answer+1)%q.options.length

test('Confirmação individual, rascunho editável, pulo, retomada e confirmação coletiva sem créditos intermediários',()=>{
 const {s,state,q}=prepare()
 assert.equal(s.origin.edition,'0.9.2')
 assert.equal(s.hideFeedback,false)
 assert.throws(()=>confirmAnswer(s,q.id))
 s.answers[q.id]=miss(q)
 assert.equal(s.confirmedCount,0)
 s.answers[q.id]=q.answer
 const e=confirmAnswer(s,q.id)
 assert.equal(e.status,'correct')
 assert.equal(e.optionId,q.optionIds[q.answer])
 assert.equal(confirmAnswer(s,q.id,e.at+50),e)
 assert.throws(()=>confirmAnswer(s,s.items[1].id))
 s.pos=1
 const other=s.items[1]
 s.answers[other.id]=miss(other)
 s.marked[q.id]=true
 s.hideFeedback=true
 const copy=JSON.parse(serializeProgress(state,modules))
 const active=copy.sessions.exam
 validateConfirmations(active)
 assert.deepEqual(active,s)
 assert.deepEqual(attempts(copy),[])
 assert.equal(mastery(copy).size,0)
 copy.profile.school='Superior'
 submit(copy,active,modules)
 submit(copy,active,modules)
 assert.equal(copy.history.length,1)
 assert.equal(active.school,'Médio')
 assert.equal(active.confirmedCount,2)
 assert.deepEqual(active.confirmations[q.id],e)
 assert.equal(active.confirmations[other.id].status,'incorrect')
 assert.equal(active.confirmations[other.id].via,'delivery')
 assert.equal(active.confirmations[other.id].at,active.finished)
 assert.throws(()=>confirmAnswer(active,other.id))
 const {ok,n,blank,wrong,pass}=assess(active)
 assert.deepEqual({ok,n,blank,wrong,pass},{ok:1,n:30,blank:28,wrong:1,pass:false})
 assert.equal(attempts(copy).length,30)
})

test('Cópias com alteração de escolha, opção, política, data ou evento de item inexistente são rejeitadas',()=>{
 const {state,s,q}=prepare()
 s.answers[q.id]=miss(q)
 confirmAnswer(s,q.id)
 for(const tamper of [
  t=>delete t.answers[q.id], t=>t.answers[q.id]=q.answer, t=>t.answers[q.id]=(q.answer+2)%5,
  t=>delete t.confirmations[q.id], t=>t.confirmations['fora-do-caderno']=t.confirmations[q.id],
  t=>t.confirmations[q.id].optionId='outra', t=>t.confirmations[q.id].status='correct',
  t=>t.confirmations[q.id].at=t.started-1, t=>t.confirmations[q.id].via='delivery',
  t=>t.feedbackPolicy='deferred', t=>delete t.feedbackPolicy, t=>t.hideFeedback=1,
  t=>t.origin.edition='0.9.0', t=>t.confirmedCount=3, t=>t.confirmations=[],
 ]){
   const modified=structuredClone(s)
   tamper(modified)
   assert.throws(()=>assess(modified),/confirmação/)
 }
 submit(state,s,modules)
 const [saved]=JSON.parse(serializeProgress(state,modules)).history
 assert(saved.locks&&!saved.items&&!saved.confirmations)
 const restore=x=>{
   const original=replaySession(fresh(),modules,x)
   restoreItems(x,original,modules)
   assess(x)
   return x
 }
 for(const tamper of [t=>t.locks[0][0]=q.answer,t=>t.locks[0][1]='falsa',t=>t.locks[0][3]=s.finished+1,
   t=>t.locks[0]=null,t=>t.locks.pop(),t=>t.locks[1]=t.locks[0],t=>t.confirmations={},t=>delete t.locks]){
   const modified=structuredClone(saved)
   tamper(modified)
   assert.throws(()=>restore(modified))
 }
 assert.deepEqual(restore(saved),s)
})

test('Caderno 0.9.0 conserva a regra de entrega. Treino rejeita metadados de prova',()=>{
 const {state,s}=prepare()
 const source={engineVersion:2,module:s.module,mode:s.mode,level:s.level,seed:s.seed,school:s.school,format:s.format,
   origin:{...s.origin,edition:'0.9.0',mode:'reverse'},formCode:s.formCode}
 const prior=state.sessions.exam=replaySession(state,modules,source)
 assert.equal(prior.feedbackPolicy,undefined)
 assert.deepEqual(prior.items.map(q=>q.itemId),s.items.map(q=>q.itemId))
 assert.throws(()=>confirmAnswer(prior,prior.items[0].id))
 for(const q of prior.items.slice(0,24))prior.answers[q.id]=q.answer
 submit(state,prior,modules)
 assert.equal(mastery(state).get(s.module).ok,24)
 const next=state.sessions.exam=createSession(state,modules,s.module,'exam')
 assert.notEqual(next.formCode,prior.formCode)
 for(const [i,q] of next.items.entries()){
   next.pos=i
   next.answers[q.id]=q.answer
   confirmAnswer(next,q.id)
 }
 allowConsultation(next)
 submit(state,next,modules)
 assert.equal(assess(next).ok,30)
 assert(!assess(next).pass)
 assert.equal(attempts(state).filter(r=>r.s===next&&r.help).length,30)
 assert.equal(mastery(state).get(s.module).id,prior.id)
 const practice=createSession(state,modules,s.module,'practice')
 assert.throws(()=>confirmAnswer(practice,practice.items[0].id))
 assert.throws(()=>validateConfirmations({...practice,confirmedCount:0}))
})

test('Anulação sai da nota, brancos ficam no denominador e falha no mínimo não confirma rascunhos',()=>{
 const {s,q,state}=prepare('D08.M06','Fundamental completo')
 q.void=true
 s.answers[q.id]=q.answer
 assert.equal(confirmAnswer(s,q.id).status,'void')
 for(const x of s.items.slice(1,16))s.answers[x.id]=x.answer
 const {n,ok,pass,blank}=assess(s)
 assert.deepEqual({n,ok,pass,blank},{n:19,ok:15,pass:false,blank:4})
 for(const x of s.items.slice(1,6))x.void=true
 assert.throws(()=>submit(state,s,modules))
 assert.equal(s.confirmedCount,1)
 assert.equal(s.finished,null)
 assert(!state.history.length)
})

test('Simulado de 5, 10, 30, 60 e 120 só admite conferência final. Política legada permanece na origem',()=>{
 const all=[...depthItems,...documentaryBank,...additionalBank,...reinforcementBank]
 const cal=createCalibration(catalog,blueprints,all,plans,shuffle)
 const ui=studyUI({calibration:cal,catalog,originMode,corpus:[]})
 for(const size of [5,10,30,60,120]){
   const s=cal.make([],{board:'B02',school:'Médio',target:3,area:'',repeat:false,size},()=>true,4,72)
   s.origin=studyOrigin(fresh())
   s.flow=mockFlow('personal',false,size)
   ui.validate({mocks:[s]})
   s.flow.immediate=true
   assert.throws(()=>ui.validate({mocks:[s]}))
   s.origin.edition='0.9.0'
   ui.validate({mocks:[s]})
 }
})
