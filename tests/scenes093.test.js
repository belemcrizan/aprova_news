import test from 'node:test'
import assert from 'node:assert/strict'
import {scenes093} from '../src/scenes093.js'
import {depthData} from '../src/depthData.js'
import {catalog} from '../src/catalog.js'
import {cases092} from '../src/cases092.js'

const cards=Object.entries(scenes093)
const bySubject=Object.fromEntries(cards.map(([topic,c])=>[topic.slice(0,3),c]))
const normalized=s=>s.normalize('NFC').toLowerCase().replace(/[^\p{L}\p{N}]/gu,'')
test('Quadros didáticos · um por disciplina e 192 linhas em objetivos válidos',()=>{
 assert.equal(cards.length,60)
 assert.deepEqual(Object.keys(bySubject).sort(),catalog.disciplines.map(d=>d.id).sort())
 assert.equal(cards.reduce((n,[,c])=>n+c.rows.length,0),192)
 for(const [topic,c] of cards){
   assert.ok(depthData[topic]?.goal,topic)
   assert.ok(catalog.modules.find(m=>m.id===topic.slice(0,7)).topics.some(t=>t.id===topic))
   assert.equal(new Set(c.headers).size,3,topic)
   assert.ok(c.rows.length>=3&&c.rows.length<=5,topic)
   assert.equal(new Set(c.rows.map(r=>r.join('|'))).size,c.rows.length,topic)
   for(const line of [c.headers,...c.rows]){
     assert.equal(line.length,3,topic)
     assert.ok(line.every(field=>field.trim().length>0&&field.length<=92&&!/[<>|]/.test(field)),topic)
   }
   for(const field of ['title','lead','lesson','trap','transfer','solution']){
     assert.ok(c[field].trim().length>12,topic+' · '+field)
     assert.ok(!/[<>|]/.test(c[field]),topic)
   }
 }
})
test('Aplicações independentes dos enunciados de ensino, com explicações próprias',()=>{
 const prompts=new Set([...Object.values(depthData).flatMap(t=>t.examples.map(e=>e[0])),
   ...Object.values(cases092).flatMap(x=>[x.prompt,x.practice])].map(normalized))
 for(const key of ['title','lead','lesson','trap','transfer','solution']){
   const unique=new Set(cards.map(([,c])=>normalized(c[key])))
   assert.equal(unique.size,cards.length,key)
 }
 for(const [topic,c] of cards){
   assert.ok(!prompts.has(normalized(c.transfer)),topic)
   assert.notEqual(normalized(c.lesson),normalized(c.solution))
   assert.notEqual(normalized(c.transfer),normalized(c.solution))
 }
})
test('Referências científicas e jurídicas, limites do CPC e pontuação preservada',()=>{
 assert.equal(cards.filter(([,c])=>c.source).length,15)
 for(const [topic,c] of cards){
   if(/^D(3[789]|4[0-5]|56|60)\./.test(topic))assert.equal(new URL(c.source.url).hostname,'www.planalto.gov.br')
   if(!c.source)continue
   assert.equal(new URL(c.source.url).protocol,'https:')
   assert.equal(c.source.date,'2026-12-30')
   assert.ok(c.source.label.length>15)
 }
 const cpc=scenes093['D42.M05.T01']
 assert.deepEqual(cpc.rows.map(r=>r[0]),['Sentença','Decisão interlocutória','Acórdão'])
 assert.match(cpc.trap,/individual/)
 assert.match(cpc.source.url,/l13105\.htm$/)
 assert.match(cpc.lesson,/485 ou 487/)
 assert.deepEqual(bySubject.D01.rows.slice(0,2).map(r=>r[0]),['Não espere.','Não, espere.'])
 assert.deepEqual(bySubject.D32.rows.map(r=>r[1]),[2,3,4].map(i=>'=B'+i+'*$E$1'))
})
test('Lógica e matemática · tabelas conferidas por cálculo independente',()=>{
 for(const [a,b,c] of bySubject.D10.rows)assert.equal(c==='Verdadeira',a==='Não'||b==='Sim')
 for(const row of bySubject.D08.rows){
   const [n,d]=row[2].split('/').map(Number)
   assert.equal(n/d,.375)
   assert.equal(parseInt(row[1]),n)
   assert.equal(parseInt(row[0]),d)
 }
 for(const [i,[,a,b]] of bySubject.D09.rows.entries()){
   assert.equal(Number(a.split(' ').at(-1)),4+3*i)
   assert.equal(Number(b.split(' ').at(-1)),4*2**i)
 }
 const answers=bySubject.D12.lesson
 assert.ok(answers.includes((200*(1+2*.1)).toFixed(2).replace('.',',')))
 assert.ok(answers.includes((200*(1+.1)**2).toFixed(2).replace('.',',')))
 const sample=[2,3,3,4,18]
 assert.equal(parseInt(bySubject.D14.rows[0][2]),sample.reduce((n,x)=>n+x)/sample.length)
 assert.equal(parseInt(bySubject.D14.rows[1][2]),sample[2])
 const decimal=x=>x.toFixed(2).replace('.',',')
 for(const [i,sign] of [-1,1].entries()){
   assert.ok(bySubject.D15.rows[i+1][2].includes(decimal(50+sign*1.96*3)))
   assert.ok(bySubject.D15.solution.includes(decimal(50+sign*1.96*1.5)))
 }
})
test('Dados, escalas e gestão · medidas comparáveis e unidades conferidas',()=>{
 const num=s=>Number(s.replaceAll('.','').replace(',','.').replace(/[^\d.]/g,''))
 for(const [length,cm,m] of bySubject.D25.rows){
   assert.equal(num(length)*25000,num(cm))
   assert.equal(num(cm)/100,num(m))
 }
 for(const [,label,density] of bySubject.D26.rows){
   const [people,area]=label.split(' em ').map(num)
   assert.equal(people/area,num(density))
 }
 assert.deepEqual(bySubject.D21.rows.map(r=>parseInt(r[2])),[12,6,-8,-4].map((_,i,a)=>a.slice(0,i+1).reduce((x,y)=>x+y,90)))
 assert.equal(num(bySubject.D43.rows[2][2]),24*1.5)
 assert.equal(Number(bySubject.D49.rows[2][1].split(' ').at(-1)),12*4+15)
 assert.equal(bySubject.D52.rows.reduce((a,r)=>a+Number(r[2].split(' ').at(-1)),0),80-55)
 assert.equal(num(bySubject.D56.rows[2][2]),650-500)
 assert.equal(Number(bySubject.D59.rows[2][1].split(' ').at(-1)),70-50)
})
