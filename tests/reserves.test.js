import test from 'node:test'
import assert from 'node:assert/strict'
import {modules, objectiveIds, formsOf, reserveSize} from '../scripts/registry.mjs'
import {auditForms} from '../src/forms.js'
import {confirmAnswer, fresh, plans, formats, createSession, replaySession, submit, assess, passed, mastery} from '../src/engine.js'
import {serializeProgress, restoreItems} from '../src/progress.js'

const previousBanks=new Set(['D01.M04','D08.M07'])
const codes=id=>previousBanks.has(id)?['AP5-A','AP5-B']:['AP6-A','AP6-B']
const profiles=Object.entries(plans).flatMap(([school,plan])=>
 formats.map((format,i)=>({school,plan,format,optionCount:[5,4,2][i]})))

function student(school,format){
 const state=fresh()
 state.studyMode='free'
 Object.assign(state.profile,{school,format})
 return state
}

test('Registro de passagem · 357 novos pares e dois pares AP5 com 42 tarefas em cada caderno',()=>{
 assert.equal(objectiveIds.length,359)
 assert.deepEqual(objectiveIds,Object.keys(modules).sort())
 assert.deepEqual(reserveSize,[8,8,10,6,4,4,2])
 const ids=new Set()
 for(const id of objectiveIds){
   const pair=formsOf(id)
   assert.deepEqual(pair.map(f=>f.code),codes(id),id)
   assert.deepEqual(auditForms(pair.flatMap(f=>f.rows)),{items:84,families:84},id)
   for(const {rows,code} of pair){
     assert.deepEqual(reserveSize.map((_,i)=>rows.filter(q=>q.level===i+1).length),reserveSize,id+' '+code)
     for(const q of rows){
       assert.ok(q.module===id&&q.bank==='exam'&&q.code===code&&q.levelReason,q.itemId)
       ids.add(q.itemId)
     }
   }
 }
 assert.equal(ids.size,30156)
})

// Responder também as questões erradas permite distinguir erro de omissão.
// O requisito extra de numeração é exercitado isoladamente no teste abaixo.
function answer(exam,hits){
 const order=exam.critical.length
   ? [...exam.items.filter(q=>q.criticalSkill),...exam.items.filter(q=>!q.criticalSkill)]
   : exam.items
 for(const [i,q] of order.entries())exam.answers[q.id]=i<hits?q.answer:(q.answer+1)%q.options.length
}

function roundTrip(state,id){
 const copy=JSON.parse(serializeProgress(state,modules))
 const saved=copy.history
 copy.history=[]
 for(const exam of saved){
   assert.equal(exam.items,undefined,id)
   assert.ok(exam.layout.every(row=>row[4]),id)
   const expected=replaySession(copy,modules,exam)
   restoreItems(exam,expected,modules)
   copy.history.push(exam)
 }
 assert.deepEqual(copy.history,state.history,id)
 assert.equal(mastery(copy).get(id)?.id,saved[1].id,id)
 // Mesmo mudando de escolaridade e formato, nenhuma reserva se renova.
 const next=profiles.find(p=>p.plan.length!==plans[copy.profile.school].length&&p.format!==copy.profile.format)
 Object.assign(copy.profile,{school:next.school,format:next.format})
 assert.equal(passed(copy,id),false,id)
 assert.equal(modules[id].passageForm(id,copy.history,next.plan),null,id)
 assert.equal(createSession(copy,modules,id,'exam',1,'',5803).formCode,'classic',id)
}

test('10.770 provas · cinco escolaridades e três formatos, um acerto abaixo e exatamente no corte',()=>{
 assert.equal(Object.keys(plans).length,5)
 assert.equal(formats.length,3)
 let count=0
 for(const [index,id] of objectiveIds.entries()){
   for(const [p,{school,plan,format,optionCount}] of profiles.entries()){
     const state=student(school,format)
     const n=plan.reduce((a,b)=>a+b)
     const cut=n===20?16:24
     const label=[id,school,format].join(' · ')
     const seen=new Set()
     // Um perfil rotativo por módulo passa também pela persistência e pela terceira tentativa.
     const checkStorage=index%profiles.length===p
     for(const [i,code] of codes(id).entries()){
       const exam=state.sessions.exam=createSession(state,modules,id,'exam',1,'',++count)
       assert.equal(exam.formCode,code,label)
       assert.deepEqual(plan.map((_,l)=>exam.items.filter(q=>q.level===l+1).length),plan,label)
       for(const q of exam.items){
         assert.ok(q.bank==='exam'&&q.itemId&&q.family&&q.objectiveId&&q.section,label)
         seen.add(q.itemId)
         assert.equal(q.options.length,optionCount,label)
         assert.equal(q.proposal!==null,optionCount===2,label)
       }
       const hits=cut-1+i
       answer(exam,hits)
       assert.equal(exam.feedbackPolicy,'binary-v1',label)
       for(const pos of [0,n-1]){
         exam.pos=pos
         const q=exam.items[pos]
         const e=confirmAnswer(exam,q.id)
         assert.equal(e.optionId,q.optionIds[exam.answers[q.id]],label)
         assert.equal(e.status,exam.answers[q.id]===q.answer?'correct':'incorrect',label)
         assert.equal(confirmAnswer(exam,q.id),e,label)
       }
       assert.equal(exam.confirmedCount,2,label)
       const result=assess(exam)
       assert.deepEqual([result.ok,result.wrong,result.blank,result.pass],[hits,n-hits,0,i===1],label)
       assert.equal(result.objectives.reduce((total,o)=>total+o.n,0),n,label)
       submit(state,exam,modules)
       assert.equal(exam.confirmedCount,n,label)
       assert.equal(Object.values(exam.confirmations).filter(e=>e.via==='delivery').length,n-2,label)
       assert.equal(state.sessions.exam,undefined,label)
       assert.equal(state.history.length,i+1,label)
       if(checkStorage)assert.equal(passed(state,id),i===1,label)
     }
     assert.equal(seen.size,n*2,label)
     if(checkStorage)roundTrip(state,id)
   }
 }
 assert.equal(count,10770)
})

test('Numeração · 24 de 30 ainda exigem quatro das cinco tarefas críticas nas duas reservas',()=>{
 const state=student('Superior',formats[2])
 for(const code of codes('D08.M01')){
   const exam=state.sessions.exam=createSession(state,modules,'D08.M01','exam',1,'',1429)
   assert.equal(exam.formCode,code)
   const critical=exam.items.filter(q=>q.criticalSkill)
   const others=exam.items.filter(q=>!q.criticalSkill)
   assert.equal(critical.length,5)
   for(const hits of [3,4]){
     const correct=new Set([...critical.slice(0,hits),...others.slice(0,24-hits)])
     for(const q of exam.items)exam.answers[q.id]=correct.has(q)?q.answer:1-q.answer
     const r=assess(exam)
     assert.deepEqual([r.ok,r.checks[0].ok,r.pass],[24,hits,hits===4])
   }
   submit(state,exam,modules)
 }
})

test('Importação AP6 · rejeita troca da forma, do item, da família ou da origem',()=>{
 const state=student('Médio',formats[0])
 const exam=state.sessions.exam=createSession(state,modules,'D01.M05','exam',1,'',481)
 submit(state,exam,modules)
 submit(state,exam,modules)
 assert.equal(state.history.length,1)
 const [saved]=JSON.parse(serializeProgress(state,modules)).history
 const restored=fresh()
 for(const formCode of ['AP5-A','AP6-B','classic']){
   assert.throws(()=>replaySession(restored,modules,{...saved,formCode}),/incompatível/)
 }
 assert.throws(()=>replaySession(restored,modules,{...saved,origin:undefined}),/versão/)
 assert.throws(()=>replaySession(restored,modules,{...saved,formCode:undefined}),/versão/)
 assert.throws(()=>replaySession(restored,modules,{...saved,origin:{...saved.origin,edition:'0.5.0'}}),/versão/)
 const expected=replaySession(restored,modules,saved)
 saved.layout[0][4]=saved.layout[1][4]
 assert.throws(()=>restoreItems(saved,expected,modules),/composição/)
 for(const key of ['family','itemId']){
   const tampered=structuredClone(exam)
   tampered.items[0][key]=tampered.items[1][key]
   assert.throws(()=>assess(tampered),/distintas/)
 }
})
