import test from 'node:test'
import assert from 'node:assert/strict'
import {memoryDeck,filterCards,validateMemory,rateCard} from '../src/memory.js'
import {modules} from '../scripts/registry.mjs'
import {depthData} from '../src/depthData.js'
import {lessons091} from '../src/learn091.js'

const lessons=Object.fromEntries(Object.entries(modules).map(([id,l])=>[id,lessons091(id,l)]))
const deck=memoryDeck(depthData,lessons)
const rows=[...deck.values()].map(card=>({card,deleted:false,phase:'new'}))
test('Cartões · 618 IDs antigos preservados, 594 exemplos de aplicação e 359 casos sem nível inferido',()=>{
 const old=memoryDeck(depthData)
 for(const [id,card] of old)assert.deepEqual(deck.get(id),card)
 assert.equal(deck.size,1571)
 assert.equal(filterCards(rows,{kind:'Aplicação'}).length,594)
 assert.equal(filterCards(rows,{kind:'Caso de aula'}).length,359)
 assert.equal(filterCards(rows,{kind:'Caso de aula',scope:'D37.M05.T01'}).length,0)
 assert.equal(filterCards(rows,{kind:'Caso de aula',scope:'D37.M05'}).length,1)
 const fronts=new Set()
 for(const [id,c] of deck){
   assert(!fronts.has(c.front)&&c.back.trim()&&c.explanation.trim(),id)
   fronts.add(c.front)
   if(old.has(id))continue
   assert.equal(c.level,0)
   if(c.kind==='Aplicação'){
     assert.deepEqual([c.front,c.back],depthData[c.topic].examples[1])
     assert.notEqual(c.front,depthData[c.topic].examples[0][0])
   }else assert.equal(c.back,lessons[c.topic].sections[0].solution)
 }
})
test('Cartões · alternar um caso de aula e um exemplo de tópico preserva as avaliações',()=>{
 const ids=['FC.D37.M05.P01.R091','FC.D37.M05.T01.D']
 const memory={version:1,cards:[],events:[],favorites:[],suspended:[],trash:[],notes:{},undo:null,
   session:{id:'session91',ids,pos:0,revealed:true,answer:''}}
 for(const [i,id] of ids.entries()){
   memory.session.revealed=true
   rateCard(memory,'session91',id,2,1,1767000000000+i,180)
   validateMemory(structuredClone(memory),deck)
 }
 assert.equal(memory.events.length,2)
 assert.equal(memory.session,null)
})
