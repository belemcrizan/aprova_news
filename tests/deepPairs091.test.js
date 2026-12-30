import test from 'node:test'
import assert from 'node:assert/strict'
import {deepPairs} from '../src/deepPairs091.js'
import {catalog} from '../src/catalog.js'
import {units09} from '../src/units09.js'
import {units091} from '../src/learn091.js'
import {skillsBank} from '../src/skills091.js'
import {stfCases} from '../src/courtSTF091.js'
import {newCycle,reverseEvidence,reverseKey,reverseStep} from '../src/reverse09.js'
import {depthItems,documentaryBank,additionalBank,reinforcementBank} from '../src/depthData.js'
import {currentForms,objectiveIds} from '../scripts/registry.mjs'

const units=Object.values(deepPairs)
const norm=s=>s.normalize('NFC').toLowerCase().replace(/\d+(?:[.,]\d+)*/g,'#').replace(/[^\p{L}#]+/gu,' ').trim()

test('Reverso 0.9.1 · 28 percursos novos, sem sobrescrever os demais, da dúvida à aplicação',()=>{
 assert.equal(units.length,28)
 const keys=new Set()
 for(const u of units){
   assert(!units09[u.id]&&!units091[u.id])
   assert(catalog.modules.find(m=>m.id===u.id)?.topics.some(t=>t.id===u.topic),u.id)
   assert.equal(u.steps.length,3)
   assert.equal(u.questions.length,2)
   const text=[u.title,u.concept,...u.steps,u.example,u.trap,u.tip]
   assert(text.every(t=>t.trim()))
   assert.equal(new Set(text).size,text.length)
   assert(text.join(' ').split(/\s+/).length>=120)
   const c=newCycle(u,100)
   for(const side of ['first','apply'])keys.add(reverseKey(c,side))
   c.first.pick=(u.questions[0].answer+1)%4
   reverseStep(c,u,'confirm',101)
   assert.equal(reverseEvidence(c,u,'first'),'Rever a escolha')
   reverseStep(c,u,'learn',102)
   assert.equal(c.topic,u.topic)
   reverseStep(c,u,'apply',103)
   assert.equal(c.apply.pick,null)
   c.apply.pick=u.questions[1].answer
   reverseStep(c,u,'confirm',104)
   assert.equal(reverseEvidence(c,u,'apply'),'Acerto sem dica')
   reverseStep(c,u,'finish',105)
   assert.equal(c.phase,'done')
 }
 assert.equal(keys.size,56)
})

test('Reverso 0.9.1 · 56 situações independentes, gabaritos distribuídos e 224 comentários',()=>{
 const base=[...depthItems,...documentaryBank,...additionalBank,...reinforcementBank,...skillsBank,...stfCases('STF13'),
  ...Object.values({...units09,...units091}).flatMap(u=>u.questions)]
 const known=new Set(base.map(q=>norm(q.prompt)))
 for(const id of objectiveIds)for(const form of currentForms(id))for(const q of form.rows)known.add(norm(q.prompt))
 const counts=[0,0,0,0]
 const why=new Set()
 for(const u of units){
   assert(u.questions[0].level<u.questions[1].level)
   for(const q of u.questions){
     assert(!known.has(norm(q.prompt)),q.prompt)
     known.add(norm(q.prompt))
     assert(q.prompt.endsWith('?'))
     assert.equal(q.options.length,4)
     assert.equal(new Set(q.options).size,4)
     assert.equal(q.why.length,4)
     for(const reason of q.why){
       assert(reason.trim())
       why.add(reason)
     }
     counts[q.answer]++
   }
 }
 assert.deepEqual(counts,[14,14,14,14])
 assert.equal(why.size,224)
})

test('Reverso 0.9.1 · conferência dos cálculos depois de posicionar os gabaritos',()=>{
 function check(id,first,next){
   const answers=deepPairs[id].questions.map(q=>q.options[q.answer])
   assert.deepEqual(answers,[first,next].map(String),id)
 }
 const range=Array.from({length:180},(_,i)=>i+1)
 const format=n=>n.toLocaleString('pt-BR')
 const end=8*60+50+2.25*60+20
 check('D08.M02',Math.ceil(51/8),9-94%9)
 check('D08.M03',range.find(n=>[6,8,12].every(x=>n%x===0)),Math.max(...range.filter(x=>180%x===0&&252%x===0))+' cm')
 check('D08.M04',(3+8/4)+'/8','Na segunda, por '+(55*3/5-45*2/3)+' cadeiras.')
 check('D08.M06',60-48+23+' minutos',Math.floor(end/60)+'h'+end%60)
 check('D08.M08',format((8+5)*100)+' livros',((28+42)-(18+32))*100/(18+32)+'%')
 check('D09.M03','26 + 9h',format(860-2*(650-860)/(5-2))+' litros')
 check('D09.M04',11+7*(8-1),range.find(n=>44+(n-3)*(19-44)/(8-3)<0)+'ª')
 check('D13.M02',range.slice(0,12).filter(n=>n%3!==0).length/4+'/3',100-10*20/100+'%')
 const sorted=[17,9,13,9,24,21].sort((a,b)=>a-b)
 assert.equal((50-20)/5,6)
 check('D14.M03','R$ '+(sorted[2]+sorted[3])/2,'A média sobe seis minutos e a mediana fica igual.')
 assert(18/300>24/600)
 check('D16.M03','B, com '+(18*100/300)+'%.',(36+48)*100/(40+60)+'%')
 check('D25.M03',73-48+' pessoas','Menos '+(95-45-(2530-2500))+' pessoas')
})
