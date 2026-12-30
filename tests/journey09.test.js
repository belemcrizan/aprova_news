import assert from 'node:assert/strict'
import test from 'node:test'
import {canStudy,canWrite,studyModes,studyOrigin,writingCredit,plans,fresh,submit,mastery,assess,createSession,allowConsultation,replaySession} from '../src/engine.js'
import {catalog} from '../src/catalog.js'
import {writingLessons} from '../src/writing.js'
import {modules} from '../scripts/registry.mjs'
import {serializeProgress,restoreItems} from '../src/progress.js'
import {newCycle,reverseKey,reverseStep,reverseEvidence,validateReverse} from '../src/reverse09.js'
import {units09} from '../src/units09.js'

test('Acesso direto em 4 modos × 364 módulos, sem marca de leitura ou crédito',()=>{
 assert.deepEqual(Object.keys(studyModes),['guided','free','edital','reverse'])
 let count=0
 for(const mode of Object.keys(studyModes)){
   const s={...fresh(),studyMode:mode}
   for(const m of catalog.modules){
     if(m.discipline==='D05'){
       assert(canWrite(s,m.id,writingLessons))
       for(const [score,needsReview,pass] of [[79,false,false],[80,true,false],[80,false,true]]){
         assert.equal(writingCredit(s.essays,m.id,{score,needsReview},studyOrigin(s)),pass)
       }
     }else{
       assert(canStudy(s,m.id,modules))
       const t=createSession(s,modules,m.id,'exam')
       assert.equal(t.origin.mode,mode)
       assert.equal(t.origin.edition,'0.9.0')
       assert.equal(t.items.length,30)
       assert.equal(createSession(s,modules,m.id,'practice').items.length,5)
     }
     count++
   }
   assert.deepEqual(s.studied,{})
   assert.equal(mastery(s).size,0)
   assert(!canStudy(s,'constructor',modules))
 }
 assert.equal(count,1456)
})
test('Consulta é irreversível e persiste mesmo após acertar tudo e reimportar A. B independente continua elegível',()=>{
 for(const school of Object.keys(plans)){
   const s=fresh(),id='D08.M07'
   s.profile.school=school
   const a=s.sessions.exam=createSession(s,modules,id,'exam')
   for(const item of a.items)a.answers[item.id]=item.answer
   assert(assess(a).pass)
   allowConsultation(a)
   assert.equal(assess(a).pass,false)
   assert.throws(()=>assess({...a,consultation:false}))
   submit(s,a,modules)
   assert.throws(()=>allowConsultation(a))
   assert.equal(mastery(s).size,0)
   const restored=JSON.parse(serializeProgress(s,modules))
   const item=restored.history[0]
   restoreItems(item,replaySession(fresh(),modules,item),modules)
   assert.equal(mastery(restored).size,0)
   assert.equal(assess(item).ok,a.items.length)
   const b=restored.sessions.exam=createSession(restored,modules,id,'exam')
   assert.notEqual(a.formCode,b.formCode)
   for(const q of b.items.slice(0,b.items.length*.8))b.answers[q.id]=q.answer
   submit(restored,b,modules)
   assert.equal(mastery(restored).get(id).id,b.id)
   assert.equal(mastery(restored).size,1)
 }
})
test('Acertar com ajuda, pular e consultar são evidências formativas. Os dois estímulos têm IDs distintos',()=>{
 for(const u of Object.values(units09)){
   const c=newCycle(u),one=reverseKey(c,'first')
   assert.notEqual(one,reverseKey(c,'apply'))
   const r={version:1,last:u.id,cycles:{[u.id]:c},saved:[u.id],queue:[u.id],log:[]}
   const s={...fresh(),reverse:r}
   const check=()=>{validateReverse(JSON.parse(serializeProgress(s,modules)),units09);assert.equal(mastery(s).size,0)}
   check()
   assert.throws(()=>reverseStep(c,u,'confirm'))
   assert.throws(()=>reverseStep(c,u,'apply'))
   reverseStep(c,u,'study')
   assert.equal(reverseEvidence(c,u,'first'),'Solução consultada')
   check()
   reverseStep(c,u,'learn');check()
   reverseStep(c,u,'apply');check()
   c.apply.pick=u.questions[1].answer
   c.apply.help=true
   reverseStep(c,u,'confirm')
   assert.equal(reverseEvidence(c,u,'apply'),'Acerto com ajuda')
   check()
   reverseStep(c,u,'finish')
   if(u.writing){
     assert.equal(c.phase,'write')
     assert.throws(()=>reverseStep(c,u,'finish'))
     c.draft='Versão sintética';reverseStep(c,u,'finish')
   }
   check()
   assert.equal(c.phase,'done')
   assert.throws(()=>reverseStep(c,u,'confirm'))
   const second=newCycle(u)
   reverseStep(second,u,'skip')
   assert.equal(reverseEvidence(second,u,'first'),'Ainda não sabia')
   reverseStep(second,u,'apply')
   second.apply.pick=u.questions[1].answer
   reverseStep(second,u,'confirm')
   assert.equal(reverseEvidence(second,u,'apply'),'Acerto sem dica')
   assert.throws(()=>newCycle({...u,questions:[{void:true},u.questions[1]]}))
   assert.throws(()=>newCycle({...u,questions:[{retired:true},u.questions[1]]}))
   assert.throws(()=>newCycle({...u,questions:[u.questions[0]]}))
 }
})
test('Não restaurar IDs de fora do acervo, chaves de reserva, etapas impossíveis ou entradas acima do limite',()=>{
 const u=units09['D08.M07'],c=newCycle(u)
 for(const patch of [{id:'constructor'},{phase:'done'},{topic:'D08.M07.AP5-A'},{edition:2},{draft:'x'.repeat(3001)},
   {first:{...c.first,pick:4}},{first:{...c.first,submitted:true}},{issue:-2},{view:'__proto__'}]){
    const r={version:1,last:u.id,cycles:{[u.id]:{...c,...patch}},saved:[],queue:[],log:[]}
    assert.throws(()=>validateReverse({reverse:r},units09))
 }
})
