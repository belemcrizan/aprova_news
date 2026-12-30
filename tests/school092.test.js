import test from 'node:test'
import assert from 'node:assert/strict'
import {cases092} from '../src/cases092.js'
import {depthData} from '../src/depthData.js'
import {catalog} from '../src/catalog.js'
import {memoryDeck} from '../src/memory.js'
import {lessons091} from '../src/learn091.js'
import {modules} from '../scripts/registry.mjs'
import {parseBR,vary,explainVariation,validateSchool,tutorGuard} from '../src/school092.js'

test('Um caso e uma transferência por disciplina com tópico, raciocínio e limite explícitos',()=>{
 const texts=new Set()
 for(const d of catalog.disciplines){
   const id=d.id+'.M01.T01',c=cases092[id]
   assert.equal(c.topic,id)
   assert.ok(depthData[id].lesson)
   for(const field of ['title','prompt','first','second','solution','trap','practice'])assert.ok(c[field].trim().length>8,id+field)
   texts.add(c.prompt);texts.add(c.practice)
   if(c.source)assert.equal(new URL(c.source.url).hostname,'www.planalto.gov.br')
 }
 assert.equal(texts.size,120)
})
test('Cartões mantêm as chaves de 0.9.1 e remetem a seções reais sem repetir a frente',()=>{
 const lessons=Object.fromEntries(Object.entries(modules).map(([k,v])=>[k,lessons091(k,v)]))
 const old=memoryDeck(depthData,lessons),now=memoryDeck(depthData,lessons,true)
 assert.equal(old.size,1571);assert.equal(now.size,3008)
 for(const [k,v] of old)assert.deepEqual(now.get(k),v)
 for(const [k,v] of now)if(!old.has(k)){
   const section=lessons[v.topic].sections[Number(k.slice(-7,-5))-1]
   assert.equal(v.front,section.example)
   assert.equal(v.back,section.solution)
 }
 assert.equal(new Set([...now.values()].map(c=>c.front.toLowerCase().replace(/[^\p{L}\p{N}]/gu,''))).size,now.size)
})
test('Mudanças sucessivas respeitam o padrão brasileiro, a base atual e o arredondamento por etapa',()=>{
 for(const invalid of ['','10.00','10,00.30','0.1','1,020','+7','0x20','2e3','<b>3</b>',undefined,Infinity])assert.equal(parseBR(invalid),null)
 assert.equal(parseBR('1.234,5'),123450)
 const result=vary(parseBR('10.000,00'),parseBR('20'),parseBR('20,0'))
 assert.deepEqual(result,{base:1000000,up:2000,down:2000,rise:200000,peak:1200000,cut:240000,final:960000,diff:-40000})
 assert.match(explainVariation(result)[4],/-4,00%/)
 assert.match(explainVariation(vary(0,500,10))[4],/indefinida/)
 assert.equal(vary(1,5000,5000).final,1)
 assert.equal(vary(999999999999,100000,10000).final,0)
 assert.throws(()=>vary(1,100001,0))
 assert.throws(()=>vary(1,1,10001))
 assert.throws(()=>vary(-1,0,0))
})
test('Caderno aceita perfil anterior, rejeita chaves estranhas e protege avaliações ativas',()=>{
 validateSchool({},depthData)
 const id='D08.M07.T01',page={star:true,doubt:false,layer:0,draft:'',updated:42}
 const check=(last,patch)=>validateSchool({school092:{version:1,last,pages:{[last]:{...page,...patch}}}},depthData)
 check(id,{})
 for(const patch of [{star:1},{draft:'x'.repeat(1501)},{updated:0},{layer:3},{layer:'0'}])assert.throws(()=>check(id,patch))
 assert.throws(()=>check('__proto__',{}))
 assert.equal(tutorGuard({sessions:{exam:{}}})[0],'prova')
 assert.equal(tutorGuard({sessions:{},mocks:[{}]})[0],'simulado')
 assert.ok(tutorGuard({sessions:{},courtTraining:{STF13:{mode:'mock'}}}))
 assert.equal(tutorGuard({sessions:{exam:{consultation:true}},mocks:[{flow:{immediate:true}}]}),null)
})

import {writing092,essayBank} from '../src/essayBank.js'
test('Escrita adicional tem seis faixas, treino e prova com rubricas próprias de 100 pontos',()=>{
 assert.equal(writing092.length,12)
 const all=[...essayBank,...writing092]
 for(const k of ['id','context','model','partial','poor'])assert.equal(new Set(all.map(q=>q[k])).size,all.length,k)
 for(const band of ['FI','FC','M','T','S','SA'])for(const mode of ['exam','practice']){
   const q=writing092.find(q=>q.mode===mode&&q.band===band)
   assert.ok(q&&depthData[q.topicId]&&q.steps.length>=2)
   assert.equal(q.criteria.reduce((s,c)=>s+c.points,0),100)
   assert.ok(q.criteria.some(c=>c.critical))
   for(const c of q.criteria)assert.ok(c.expected?.length>12&&c.label)
   for(const key of ['pitfall','help','alternative'])assert.ok(q[key].length>25)
 }
})
