import test from 'node:test'
import assert from 'node:assert/strict'
import {optionReason,displayPrompt} from '../src/study.js'
import {general091} from '../src/general091.js'
import {mockComments09} from '../src/mockComments09.js'
import {comments091 as firstBatch} from '../src/comments091.js'
import {reasons091} from '../src/reasons091.js'
import {notesB091} from '../src/notesB091.js'
import {notesC091} from '../src/notesC091.js'
import {notesD091} from '../src/notesD091.js'
import {notes091} from '../src/notes091.js'
import {depthData,depthItems,additionalBank,documentaryBank,reinforcementBank} from '../src/depthData.js'
import {blueprints} from '../src/blueprints.js'
import {catalog} from '../src/catalog.js'
import {createCalibration} from '../src/calibration.js'
import {plans,shuffle} from '../src/engine.js'

const comments091={...firstBatch,...notes091,...reasons091,...notesB091,...notesC091,...notesD091}
assert.equal(Object.keys(comments091).length,[firstBatch,notes091,reasons091,notesB091,notesC091,notesD091].reduce((n,b)=>n+Object.keys(b).length,0))
const old=[...depthItems,...documentaryBank,...additionalBank,...reinforcementBank]
const items=[...old,...general091]
const cal=createCalibration(catalog,blueprints,items,plans,shuffle)

test('Geral · preservar as famílias, as chaves e os comentários da base no acréscimo de casos',()=>{
 assert.equal(old.length,910)
 assert.equal(cal.bank.size,items.length)
 assert.equal(new Set(items.map(q=>q.family)).size,594)
 assert.equal(general091.length,30)
 assert.equal(Object.keys(comments091).length,630)
 for(const q of general091){
   assert(depthData[q.topicId]&&q.family===q.topicId&&q.module===q.topicId.slice(0,7))
   assert.equal(new Set(q.options).size,5)
   assert.equal(q.distractions.length,4)
   assert.equal(new Set(q.distractions).size,4)
   assert(q.reason.trim()&&q.distractions.every(x=>x.trim()))
 }
 for(const id of Object.keys(comments091)){
   const item=cal.bank.get(id)
   assert(item&&!item.distractions&&!mockComments09[id])
   assert.equal(comments091[id].length,4)
   assert(comments091[id].every(x=>x.trim()))
 }
 const previous=createCalibration(catalog,blueprints,old,plans,shuffle)
 const attempt=previous.make([],{board:'B02',school:'Médio',target:3,area:'',repeat:false,size:120},()=>true,897,120)
 cal.validate([attempt])
 assert.deepEqual(cal.score(attempt),previous.score(attempt))
})

test('Geral · justificativa acompanha o distrator sorteado nos 32 perfis, inclusive julgamento',()=>{
 for(const q of items){
   const notes=q.distractions||comments091[q.id]||mockComments09[q.id]
   assert.equal(notes?.length,4,q.id)
   for(const board of blueprints){
     const row=cal.question(board.id,24,q.id)
     for(const [index,label] of row.options.entries()){
       const original=q.options.indexOf(row.proposal||label)
       const expected=original===0?q.reason:notes[original-1]
       assert(expected&&optionReason(row,index,notes).includes(expected),q.id+' '+board.id)
     }
   }
 }
})
test('Redação da pergunta · revisão não invalida o enunciado na assinatura do histórico',()=>{
 const item=cal.bank.get('D39.M06.T02.Q1')
 assert.match(displayPrompt(item),/Qual conduta constitui um erro/)
 assert.match(item.prompt,/Qual erro evita/)
})
