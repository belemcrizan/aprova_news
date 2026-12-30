import assert from 'node:assert/strict'
import test from 'node:test'
import {units09} from '../src/units09.js'
import {units091} from '../src/learn091.js'
import {deepPairs} from '../src/deepPairs091.js'
import {pairs092} from '../src/pairs092.js'
import {newCycle,reverseKey,reverseStep,reverseEvidence,validateReverse,reverseQueue} from '../src/reverse09.js'

const original={...units09,...units091,...deepPairs}
const bank={...original,...pairs092}
const added=Object.values(pairs092)

test('72 tópicos inéditos e 576 razões distintas preservam os 93 percursos',()=>{
 assert.equal(added.length,72)
 assert.equal(added.filter(u=>u.id.length===7).length,39)
 assert.equal(Object.keys(bank).length,165)
 assert.equal(new Set(Object.values(bank).map(u=>u.topic)).size,165)
 const prompts=new Set(Object.values(original).flatMap(u=>u.questions.map(q=>q.prompt)))
 const reasons=new Set(),balance=[0,0,0,0]
 for(const [key,u] of Object.entries(pairs092)){
   assert.equal(key,u.id)
   assert.equal(u.questions.length,2)
   assert.ok(u.questions[0].level<u.questions[1].level,u.topic)
   for(const q of u.questions){
     assert.ok(!prompts.has(q.prompt),q.id)
     prompts.add(q.prompt)
     assert.equal(new Set(q.options).size,4)
     assert.equal(q.why.length,4)
     for(const why of q.why)reasons.add(why)
     assert.deepEqual(q.optionIds,q.options.map((_,i)=>q.id+'.'+i))
     balance[q.answer]++
   }
 }
 assert.equal(reasons.size,576)
 assert.deepEqual(balance,[36,36,36,36])
})

test('Ciclos salvos por tópico mantêm identidade, versão, tempo e evidência',()=>{
 for(const u of Object.values(bank)){
   const c=newCycle(u,100)
   const state={reverse:{version:1,last:u.id,cycles:{[u.id]:c},saved:[u.id],queue:[u.id],log:[]}}
   validateReverse(state,bank)
   if(original[u.id]){
     assert.equal(c.keyVersion,undefined)
     assert.equal(reverseKey(c,'apply'),u.topic+'.R09.B')
     continue
   }
   for(const [i,side] of ['first','apply'].entries()){
     assert.equal(reverseKey(c,side),u.questions[i].id)
     c[side].pick=u.questions[i].answer
     reverseStep(c,u,'confirm',111+i)
     assert.equal(c[side].at,111+i)
     assert.equal(reverseEvidence(c,u,side),'Acerto sem dica')
     validateReverse(JSON.parse(JSON.stringify(state)),bank)
     if(!i){
       reverseStep(c,u,'learn',111)
       reverseStep(c,u,'apply',111)
     }
   }
   delete c.keyVersion
   assert.throws(()=>validateReverse(state,bank))
 }
})

test('Uma fila curta respeita a duração e ignora itens retirados e repetidos',()=>{
 const text=added.find(u=>u.writing),a=added[0],b=added[1]
 const dead={...a,questions:a.questions.map(q=>({...q,retired:true}))}
 assert.deepEqual(reverseQueue([text,dead,b,b,a],5,5),[b.id])
 assert.deepEqual(reverseQueue([text,dead,b,b,a],5,20),[text.id,b.id,a.id])
 assert.equal(reverseQueue(added,20).length,10)
})

test('Amostragem independente do gabarito de cálculo, medidas e geometria',()=>{
 for(const [topic,a,b] of [
   ['D08.M02.T02',String(67%9),String(Math.ceil((85-24)/12))],
   ['D08.M05.T01','11 e 12','50 m'],
   ['D08.M06.T01','3 L','3,4 kg'],
   ['D08.M06.T03','R$ 6,15','R$ 16,70'],
   ['D08.M08.T01','24 m','40 dm²'],
   ['D09.M04.T02','7','48 cm'],
   ['D09.M05.T01','15 cm','27 cm²'],
   ['D09.M07.T01','42 m³','12 cm']
 ]){
   const pair=added.find(u=>u.topic===topic)
   assert.deepEqual(pair.questions.map(q=>q.options[q.answer]),[a,b],topic)
 }
})
