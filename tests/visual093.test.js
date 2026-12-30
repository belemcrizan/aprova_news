import test from 'node:test'
import assert from 'node:assert/strict'
import {changeRows093,visualUI093,nav093,pictograms093} from '../src/visual093.js'
import {vary,tutorGuard} from '../src/school092.js'
import {depthData} from '../src/depthData.js'
import {scenes093} from '../src/scenes093.js'
import {labs093} from '../src/labs093.js'
import {readingPreferences} from '../src/support.js'

const esc=str=>str.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const view=state=>visualUI093({getState:()=>({profile:{},sessions:{},...state}),esc,depthData,
  scenes093,labs093,tutorGuard,icon:()=>'',link:(path,text)=>text,title:x=>x})

test('Cada destino tem pictograma vetorial próprio e silencioso',()=>{
 assert.equal(new Set(Object.values(pictograms093)).size,14)
 for(const [route,path] of Object.entries(pictograms093)){
   assert.match(path,/^[MmZzCcLlHhVvAaQqTt0-9 .,-]+$/)
   assert.match(nav093(route),/aria-hidden="true" focusable="false"/)
 }
})
test('Saldos e escala comum · oráculo em centavos, incluindo zero e arredondamento',()=>{
 for(const [base,up,down,expected] of [
   [1000000,2000,2000,[1000000,1200000,960000]],
   [80000,2500,1000,[80000,100000,90000]],
   [1,5000,2500,[1,2,1]],[0,100000,10000,[0,0,0]],
   [999999999999,100000,10000,[999999999999,10999999999989,0]]
 ]){
   const rows=changeRows093(vary(base,up,down))
   assert.deepEqual(rows.map(r=>r.amount),expected)
   for(const [i,r] of rows.entries()){
     assert.ok(Math.abs(r.width-(expected[i]/(Math.max(...expected)||1))*100)<1e-9)
     assert.match(r.value,/^R\$ [0-9.]+,\d\d$/)
   }
 }
})
test('Prova, simulado e tribunal suprimem também atalhos, texto e descrição',()=>{
 const id='D01.M14.T02'
 for(const state of [{sessions:{exam:{}}},{mocks:[{}]},{courtTraining:{TJSP25:{mode:'mock'}}}]){
   const ui=view(state)
   for(const f of ['scene','compare','section','disclosure','extra'])assert.equal(ui[f](id),'')
   for(const key of ['quadro','laboratorios'])assert.doesNotMatch(ui.studio(id,key),/figure093|lab093|data-study093/)
 }
 assert.ok(view({sessions:{exam:{consultation:true}}}).canTeach())
 assert.ok(view({mocks:[{finished:true}]}).canTeach())
})
test('Preferências visuais compatíveis com cadastro ausente e reimportação',()=>{
 for(const k of ['hideCovers093','noVisual093','tables093','single093','describe093']){
   assert.equal(readingPreferences({})[k],false)
   const prefs=readingPreferences({[k]:'on',zoom:2})
   assert.equal(prefs[k],true)
   assert.deepEqual(readingPreferences(prefs),prefs)
 }
})
test('594 pares existentes e 60 quadros mantêm as relações no modo textual',()=>{
 const cards=view({}),text=view({profile:{tables093:true}})
 assert.equal(Object.keys(depthData).length,594)
 for(const [id,t] of Object.entries(depthData)){
   const a=cards.compare(id),b=text.compare(id)
   assert.equal(t.examples.length,2)
   assert.match(b,/role="table"/)
   for(const str of t.examples.flat())assert.ok(a.includes(esc(str))&&b.includes(esc(str)),id)
 }
 for(const [id,s] of Object.entries(scenes093)){
   const b=text.scene(id)
   for(const str of [s.trap,s.solution,...s.rows.flat()])assert.ok(b.includes(esc(str)),id)
   assert.match(b,/details class="detail093" open/)
 }
 assert.equal(cards.compare('__proto__'),'')
})
