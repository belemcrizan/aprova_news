import {serializeProgress,restoreItems} from "../src/progress.js"
import test from 'node:test'
import assert from 'node:assert/strict'
import {catalog} from '../src/catalog.js'
import {courseData} from '../src/courseData.js'
import {materialize} from '../src/expansion.js'
import {math} from '../src/math.js'
import {portuguese} from '../src/portuguese.js'
import {reading} from '../src/reading.js'
import {writingLessons} from '../src/writing.js'
import {plans,formats,fresh,createSession,submit,assess,passed,unlocked,replaySession,makeItem} from '../src/engine.js'

const extra=materialize(courseData)
const content={...math,...portuguese,...reading,...extra}
const pairs=Object.entries(extra)
const ids=list=>Object.keys(list).sort()
const study=(s,id)=>{s.studied[id]=Date.now()}
function deliver(s,exam,n){
 s.sessions.exam=exam
 for(const q of exam.items.slice(0,n))exam.answers[q.id]=q.answer
 submit(s,exam,content)
}
test('364 módulos, 350 novos sem colisão, 1.750 partes e 350 casos exclusivos de prova',()=>{
 assert.equal(pairs.length,350)
 assert.equal(ids(content).length,359)
 assert.deepEqual(ids({...content,...writingLessons}),catalog.modules.map(m=>m.id).sort())
 assert.equal(catalog.modules.flatMap(m=>m.topics).length,594)
 const cases=new Set(),examples=new Set()
 for(const [id,l] of pairs){
   assert.equal(l.status,'pilot_available')
   assert.equal(l.sections.length,5)
   assert.equal(l.guide.steps.length,3)
   const check=l.guide.check
   assert.equal(check.choices.length,3)
   assert.equal(check.feedback.filter(Boolean).length,3)
   assert.ok(check.choices[check.correct])
   assert.ok(l.guide.glossary.some(([term,rule])=>term===check.choices[check.correct]&&check.prompt.endsWith(rule)))
   for(const part of l.sections){
     assert.ok(part.title&&part.body&&part.example&&part.solution&&part.misconception,id)
     examples.add(part.example)
   }
   assert.ok(l.transfer,id)
   assert.equal(l.transfer.family,id+'.C01')
   cases.add(l.transfer.prompt)
   for(const f of formats)makeItem(l.transfer,f,13)
 }
 assert.equal(cases.size,350)
 for(const prompt of cases)assert.ok(!examples.has(prompt),prompt)
})
test('Sete níveis de prática com dicas, cinco partes, revisão focada e correção sem acesso ao caso da prova',()=>{
 for(const [id,l] of pairs){
   // Exercite o gerador sem dispensar os pré-requisitos da aplicação.
   for(let level=1;level<=7;level++){
     const skills=new Set()
     for(let i=0;i<5;i++){
       const q=l.make(level,i,251,'practice')
       assert.notEqual(q.prompt,l.transfer.prompt)
       assert.equal(q.skill,l.sections[q.section-1].title)
       skills.add(q.skill)
       const retry=l.make(level,0,124,'recovery',q.skill)
       assert.equal(retry.skill,q.skill)
       assert.notEqual(retry.prompt,l.transfer.prompt)
       for(const f of formats){
         const question=makeItem(q,f,384+i)
         assert.ok(question.hint&&question.explanation)
         assert.ok(question.options.every((_,j)=>question.answer===j||question.errors[j]))
       }
     }
     assert.equal(skills.size,5,id)
   }
 }
})
// Percorre as trilhas verdadeiras desde o primeiro módulo, inclusive quando a
// expansão só começa no meio da matéria. Uma aprovação nunca é injetada no estado.
for(const [school,plan] of Object.entries(plans))for(const format of formats){
 test(school+' · '+format+' · duas tentativas nas 350 aulas, corte exato e sequência recomendada',()=>{
   let count=0
   for(const d of catalog.disciplines){
     const s=fresh()
     Object.assign(s.profile,{school,format})
     const modules=catalog.modules.filter(m=>m.discipline===d.id&&content[m.id])
     for(const [i,{id}] of modules.entries()){
       const next=modules[i+1]?.id
       assert.equal(unlocked(s,id,content),true,id)
       if(next)assert.equal(unlocked(s,next,content),false)
       study(s,id)
       const size=plan.reduce((a,b)=>a+b), cutoff=size*4/5
       const seed=1+(i*379+Number(d.id.slice(1))*547)%99000
       const form=()=>createSession(s,content,id,'exam',1,'',seed)
       if(!extra[id]){
         const base=form()
         deliver(s,base,size)
         continue
       }
       count++
       const first=form()
       assert.equal(first.items.filter(q=>q.family===id+'.C01').length,1,id)
       assert.deepEqual(plan.map((_,j)=>first.items.filter(q=>q.level===j+1).length),plan)
       assert.ok(first.items.every(q=>q.options.length===[5,4,2][formats.indexOf(format)]))
       deliver(s,first,cutoff-1)
       assert.equal(assess(first).pass,false,id)
       if(next){
         assert.equal(unlocked(s,next,content),false)
         study(s,next)
         assert.equal(createSession(s,content,next,'practice').module,next)
       }
       const second=form(), seen=new Set(first.items.map(q=>q.prompt))
       assert.ok(second.items.every(q=>!seen.has(q.prompt)),id)
       assert.equal(assess(second).objectives.length,5)
       deliver(s,second,cutoff)
       assert.equal(assess(second).ok,cutoff)
       assert.equal(passed(s,id),true)
       if(next)assert.equal(unlocked(s,next,content),true)
     }
   }
   assert.equal(count,350)
 })
}
test('A tentativa pode ser reconstruída, inclusive após repetir a semente e trocar de perfil',()=>{
 const id='D46.M01',s=fresh()
 study(s,id)
 const first=createSession(s,content,id,'exam',1,'',99997)
 const replay=(form)=>{
   const restored=replaySession(s,content,form)
   assert.deepEqual(form.items.map(({id,...q})=>q),restored.items.map(({id,...q})=>q))
 }
 replay(first)
 deliver(s,first,24)
 const second=createSession(s,content,id,'exam',1,'',99997)
 s.profile.school='Superior'
 s.profile.format=formats[2]
 replay(second)
 assert.equal(unlocked(s,'D46.M02',content),false)
 const recovery=createSession(s,content,id,'practice',4,first.items[1].skill,123)
 assert.equal(recovery.items[0].skill,first.items[1].skill)
 replay(recovery)
 const noSection=structuredClone(second)
 noSection.items.filter(q=>q.section===2).forEach(q=>{q.void=true})
 assert.throws(()=>assess(noSection),/Faltam|válid/)
})

test('O histórico compacto preserva prova, respostas e revisão e detecta composição incompatível',()=>{
 const id='D34.M01',s=fresh()
 study(s,id)
 const first=createSession(s,content,id,'exam',1,'',123)
 deliver(s,first,24)
 const transfer=first.items.find(q=>q.family===id+'.C01')
 assert.ok(transfer)
 const train=createSession(s,content,id,'practice',3,transfer.skill,456)
 assert.equal(train.items[0].skill,transfer.skill)
 assert.notEqual(train.items[0].prompt,transfer.prompt)
 s.sessions.practice=train
 const compact=serializeProgress(s,content)
 const parsed=JSON.parse(compact)
 assert.ok(!parsed.history[0].items&&parsed.sessions.practice.items)
 const original=replaySession(fresh(),content,parsed.history[0])
 const wrong=structuredClone(parsed.history[0])
 wrong.layout[3][2]+=1
 assert.throws(()=>restoreItems(wrong,original,content))
 restoreItems(parsed.history[0],original,content)
 assert.deepEqual(parsed,s)
 assert.ok(compact.length<JSON.stringify(s).length/2)
})

test('Uma prova por módulo objetivo cabe no histórico compacto e pode ser reconstituída',()=>{
 const s=fresh()
 s.profile.school='Superior'
 for(const {id} of catalog.modules.filter(m=>content[m.id])){
   study(s,id)
   const exam=createSession(s,content,id,'exam',1,'',1283)
   deliver(s,exam,exam.items.length)
 }
 const json=serializeProgress(s,content)
 assert.equal(s.history.length,359)
 assert.ok(Buffer.byteLength(json)<2500000)
 const restored=fresh()
 for(const exam of JSON.parse(json).history){
   const original=replaySession(restored,content,exam)
   restoreItems(exam,original,content)
   assert.equal(assess(exam).pass,true)
   restored.history.push(exam)
 }
 assert.deepEqual(restored.history,s.history)
})

test('Conferência de cálculos com base independente das opções e revisão da primeira divergência',()=>{
 const samples={
   'D08.M05':30000/400,'D08.M06':3*4/(0.5*0.5),'D09.M02':Math.floor((74-8)/5),
   'D36.M01':[[51,52],[50],[]].flat().filter(x=>x>50).length,
   'D46.M05':200*0.25+40*0.75,'D48.M01':480/(30*2),'D49.M02':9*5+12,
   'D49.M06':100*(65-10)/80,'D52.M01':Math.min(24,12,16),'D52.M02':3+Math.max(5,8)+2,
   'D55.M03':96-2*(96-16)/4,'D56.M03':70-40
 }
 for(const [id,n] of Object.entries(samples)){
   const q=extra[id].transfer
   assert.equal(Number.parseFloat(q.options[q.answer].replace(',','.')),n,id)
 }
 const l=extra['D08.M05']
 const q=l.make(3,0,25,'exam')
 const second=q.options[0].split(' → ')[1]
 assert.equal(l.sections[q.review[3]-1].title,second)
})
