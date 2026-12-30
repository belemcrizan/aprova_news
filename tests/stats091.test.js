import test from 'node:test'
import assert from 'node:assert/strict'
import {measure,compareEvidence,evidence091,selectEvidence} from '../src/stats091.js'
import {modules} from '../scripts/registry.mjs'
import {createSession,fresh,submit} from '../src/engine.js'
import {tribunalEditions} from '../src/tribunais.js'
import {skillsEvidence} from '../src/skills091.js'
import {newCycle,reverseStep,validateReverse,reverseEvidence} from '../src/reverse09.js'
import {deepPairs} from '../src/deepPairs091.js'
import {units09} from '../src/units09.js'
import {units091,percentVariants,lessons091,cardFor} from '../src/learn091.js'
import {catalog} from '../src/catalog.js'
import {depthData} from '../src/depthData.js'
import {writingLessons} from '../src/writing.js'

const units={...units09,...units091,...deepPairs,'D08.M07':{...units09['D08.M07'],variants:percentVariants}}
const ctx={skillsEvidence,units,tribunalEditions}
const items=(n,spec)=>Array.from({length:n},(_,i)=>({...spec,id:i,pos:i}))

test('Estatísticas · denominadores, todos em branco, ajuda, anulação e taxa agregada por item',()=>{
 const all=[...items(24,{correct:true}),...items(4,{correct:false}),{blank:true},{void:true,correct:true}]
 const result=measure(all)
 assert.equal(result.valid,29)
 assert.equal(result.answered,28)
 assert.equal(result.rate.toFixed(2),'82.76')
 assert.equal(result.attemptedRate.toFixed(2),'85.71')
 assert.equal(result.correct-result.wrong,20)
 assert.equal(result.valid,result.correct+result.blank+result.wrong)
 assert.equal(measure([]).rate,null)
 assert.equal(measure([{void:true}]).rate,null)
 assert.equal(measure([{blank:true}]).attemptedRate,null)
 assert.equal(measure([{blank:true}]).rate,0)
 assert.equal(measure([...items(9,{correct:true}),{assisted:true}]).rate,90)
 assert.equal(measure([{assisted:true,correct:true}]).help,1)
})

test('Estatísticas · aberturas, sessão incompleta, repetição, importação e idempotência',()=>{
 const state=fresh(),s=createSession(state,modules,'D08.M07','exam')
 state.sessions.exam=s
 s.answers[s.items[0].id]=s.items[0].answer
 assert.equal(evidence091(state,ctx).length,0)
 submit(state,s,modules)
 state.history.push(structuredClone(s))
 const ed=tribunalEditions[0],q=ed.bank[0]
 const court={edition:ed.id,ids:[q.id],answers:[q.answer],mode:'mock',finished:Date.now()}
 state.courtHistory=[court,{...court,finished:court.finished+1,answers:[null]}]
 const before=JSON.stringify(state),rows=evidence091(state,ctx)
 assert.equal(rows.length,32)
 assert.equal(JSON.stringify(state),before)
 assert.equal(measure(rows).correct,2)
 assert.equal(measure(rows).blank,30)
 assert.equal(measure(rows).repeated,1)
 assert.equal(selectEvidence(rows,{scope:ed.id,novelty:'Repetida'}).length,1)
 assert.equal(rows.at(-1).route,'tribunais/TJSP25/revisao/1')
 assert.deepEqual(evidence091(JSON.parse(before),ctx),rows)
})

test('Estatísticas · dia civil, data desconhecida, séries com regra e distribuição equivalentes',()=>{
 const now=new Date(2026,11,30,14)
 const a={kind:'Simulado',rule:'a',session:1,objective:'ex',format:'C/E',level:'L1',time:+new Date(2026,11,24,0),correct:false}
 const b={...a,session:2,time:+now,correct:true}
 assert.equal(selectEvidence([a,b,{...a,time:0},{...a,time:a.time-1}],{days:7},now).length,2)
 assert.equal(compareEvidence([a,b])[0].points,100)
 for(const patch of [{rule:'b'},{scope:'outro'},{objective:'z'},{time:0},{void:true},{level:'L2'},{format:'5 opções'},{assisted:true},{novelty:'Repetida'}]){
   assert.equal(compareEvidence([a,{...b,...patch}]).length,0)
 }
 assert.equal(compareEvidence([a,a,b]).length,0)
 const bulk=items(12000,a)
 assert.equal(measure(selectEvidence(bulk,{kind:'Simulado'})).wrong,12000)
})

test('Aulas · partes, exemplos visíveis, código de tópico, cinco oficinas e rodadas independentes',()=>{
 for(const m of catalog.modules){
   const old=modules[m.id]||writingLessons[m.id],lesson=lessons091(m.id,old)
   assert.equal(lesson.sections.length,old.sections.length)
   const intro=cardFor(m,0,depthData,String,String)
   if(m.id==='D37.M05')assert.match(intro,/presidente da República/)
   else for(const t of m.topics)assert.ok(intro.includes(depthData[t.id].examples[0][1]),m.id)
 }
 assert.equal(Object.values(units).filter(u=>u.writing).length,5)
 const all=Object.values(units).flatMap(u=>[u,...u.variants||[]].flatMap(pair=>pair.questions))
 assert.equal(new Set(all.map(x=>x.prompt)).size,all.length)
 const u=units['D08.M07']
 for(const variant of [0,1,2]){
   const c={...newCycle(u),variant}
   const q=variant?u.variants[variant-1].questions:u.questions
   for(const side of ['first','apply']){
     c[side].pick=q[side==='first'?0:1].answer
     reverseStep(c,u,'confirm')
     assert.equal(reverseEvidence(c,u,side),'Acerto sem dica')
     reverseStep(c,u,side==='first'?'apply':'finish')
   }
   const reverse={version:1,cycles:{},saved:[],last:null,queue:[],log:[],archive:[c]}
   validateReverse({reverse},units)
   assert.equal(measure(evidence091({reverse},ctx)).correct,2)
   c.variant=3
   assert.throws(()=>validateReverse({reverse},units))
 }
})
