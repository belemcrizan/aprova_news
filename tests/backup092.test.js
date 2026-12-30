import test from 'node:test'
import assert from 'node:assert/strict'
import {modules} from '../scripts/registry.mjs'
import {fresh,createSession,confirmAnswer,validateConfirmations,submit,assess,replaySession,plans,shuffle,originMode,studyOrigin} from '../src/engine.js'
import {restoreItems,serializeProgress,portableBackup,resumeExam,resumeMocks} from '../src/progress.js'
import {createCalibration} from '../src/calibration.js'
import {mockFlow} from '../src/study.js'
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

test('Cópia transportável omite enunciados, alternativas e resultado do que está em andamento',()=>{
 for(const school of Object.keys(plans)){
   const {s,q,state}=prepare('D46.M01',school)
   s.answers[q.id]=miss(q)
   confirmAnswer(s,q.id)
   s.answers[s.items[1].id]=0
   const json=portableBackup(state,modules)
   const {sessions:{exam}}=JSON.parse(json)
   assert.equal(exam.items,undefined)
   assert.equal(exam.confirmations[q.id].optionId,undefined)
   assert.equal(exam.confirmations[q.id].status,undefined)
   assert.equal(s.confirmations[q.id].status,'incorrect')
   const original=replaySession(fresh(),modules,exam)
   assert.throws(()=>resumeExam({...structuredClone(exam),answers:{}},original))
   resumeExam(exam,original)
   validateConfirmations(exam)
   assert.deepEqual(exam,s)
 }
})
test('Identificador de correção e data são recuperados nas duas versões e conferidos contra o catálogo',()=>{
 for(const edition of ['0.9.1','0.9.2']){
   const {state,s,q}=prepare()
   s.origin.edition=edition
   s.answers[q.id]=q.answer
   confirmAnswer(s,q.id)
   s.answers[s.items[1].id]=0
   submit(state,s,modules)
   const [copy]=JSON.parse(portableBackup(state,modules)).history
   assert.equal(copy.lockFormat,edition==='0.9.1'?undefined:'relative-1')
   const original=replaySession(fresh(),modules,copy)
   restoreItems(copy,original,modules)
   assert.deepEqual(copy,s)
   assert.deepEqual(assess(copy),assess(s))
 }
})
test('Em um simulado em curso a ordem e a chave são reconstruídas localmente',()=>{
 const cal=createCalibration(catalog,blueprints,[...depthItems,...documentaryBank,...additionalBank,...reinforcementBank],plans,shuffle)
 const m=cal.make([],{board:'B02',school:'Médio',target:3,area:'',repeat:false,size:30},()=>true,4,72)
 m.origin=studyOrigin(fresh())
 m.flow=mockFlow('personal',false,30)
 const {mocks}=JSON.parse(portableBackup({...fresh(),mocks:[m]},modules))
 assert.ok(mocks[0].resumeCheck&&!mocks[0].layout)
 const copy=structuredClone(mocks)
 copy[0].ids.reverse()
 assert.throws(()=>resumeMocks(copy,cal))
 resumeMocks(mocks,cal)
 assert.deepEqual(mocks,[m])
})
