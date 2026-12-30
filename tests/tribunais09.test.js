import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {catalog} from '../src/catalog.js'
import {tribunalEditions as courts,matchCourts,tribunalUI} from '../src/tribunais.js'
import {serializeProgress} from '../src/progress.js'
import {depthItems,documentaryBank,additionalBank,reinforcementBank} from '../src/depthData.js'
import {independentData} from '../src/independentData.js'

test('Tribunais · fontes, duas unidades por edição, escolha por filtros e siglas',()=>{
 assert.deepEqual(courts.map(e=>e.court),['TJSP','TJDFT','TRF3','TSE','TST','TRT2','STJ','STF'])
 assert.deepEqual(matchCourts({query:'tecnico',branch:'Trabalho',school:'Superior'}).map(e=>e.court),['TRT2'])
 assert.deepEqual(matchCourts({board:'Cebraspe',year:'2024'}).map(e=>e.court),['TSE','STJ'])
 assert.equal(matchCourts({query:'  Regiao TRF3  '})[0].id,'TRF324')
 assert.equal(matchCourts({query:'TCE despesas'}).length,0)
 const legal=url=>assert.match(url,/^https:\/\/[\w.-]+\.(jus|gov|org)\.br\/|^https:\/\/conhecimento\.fgv\.br\//)
 const ids=new Set(catalog.modules.flatMap(m=>m.topics.map(t=>t.id)))
 for(const e of courts){
   assert.equal(e.units.length,2)
   assert.ok(e.docs.length>0&&e.program&&e.exam&&e.gap)
   for(const [label,url] of e.docs){assert.ok(label);legal(url)}
   for(const unit of e.units){
     assert.ok(ids.has(unit.topic),unit.topic)
     legal(unit.url)
     assert.ok(unit.rule.length>100&&unit.example.length>90&&unit.trap.length>55,unit.name)
   }
 }
})

test('Tribunais · 56 casos próprios e 217 comentários com vínculo à chave em cada formato',()=>{
 const lexical=s=>s.toLowerCase().replace(/[^\p{L}]/gu,'')
 const prior=[...depthItems,...documentaryBank,...additionalBank,...reinforcementBank].map(q=>q.prompt)
 const oldCases=Object.values(independentData).flatMap(group=>[...group.A,...group.B].map(row=>row[1]))
 const seen=new Set([...prior,...oldCases].map(lexical)),ids=new Set()
 let feedback=0
 for(const e of courts){
   assert.deepEqual(e.items.map(q=>q.level),[1,2,3,4,5,6,7])
   assert.equal(new Set(e.items.map(q=>q.section)).size,2)
   for(const q of e.items){
     assert.ok(q.prompt.length>=55&&!seen.has(lexical(q.prompt)),q.id)
     assert.ok(!ids.has(q.id)&&q.id.startsWith(e.id+'.'+q.section+'.v1.'))
     seen.add(lexical(q.prompt));ids.add(q.id)
     const n=e.board.startsWith('Ce')||e.board==='CESPE/UnB'?2:5
     assert.equal(q.options.length,n)
     assert.equal(new Set(q.options.map(pair=>pair[0])).size,n)
     assert.equal(new Set(q.options.map(pair=>pair[1])).size,n)
     assert.ok(q.options[q.answer])
     if(n===2)assert.deepEqual(q.options.map(pair=>pair[0]),['Certo','Errado'])
     for(const pair of q.options){
       assert.ok(pair.length===2&&pair[0].trim()&&pair[1].length>=25,q.id)
       feedback++
     }
   }
 }
 assert.equal(ids.size,56)
 assert.equal(feedback,217)
})

test('Tribunais · prazos, hora extra, órgãos e distinções têm chaves fixas na revisão 1',()=>{
 const key=(court,num)=>{
   const q=courts.find(e=>e.court===court).items[num-1]
   return q.options[q.answer][0]
 }
 assert.equal(key('TJSP',2),'Acórdão')
 assert.match(key('TJDFT',6),/sem efeito suspensivo/)
 assert.equal(key('TRF3',3),'Na segunda seguinte')
 assert.equal(key('TRF3',7),'Na sexta')
 assert.equal(key('TRT2',5),(20+6-4)+' de janeiro')
 assert.equal(key('TST',4),'R$ '+24*1.5)
 assert.equal(key('TST',6),(22+11-24)+'h')
 assert.equal(key('TST',7),'R$ '+32*0.5*3+' e R$ '+32*1.5*3)
 assert.equal(key('STF',7),'Errado')
 assert.equal(key('TSE',4),'Certo')
 assert.equal(key('STJ',6),'Errado')
})

test('Tribunais · progresso opcional, retoma a sessão e rejeita posições, notas ou chaves injetadas',()=>{
 const {validate}=tribunalUI({})
 validate({})
 for(const e of courts){
   for(let pos=0;pos<=e.items.length;pos++){
     const answers=e.items.slice(0,pos).map(q=>q.answer)
     const data={version:1,pos,answers,choice:null}
     const snapshot=JSON.parse(serializeProgress({history:[],courtTraining:{[e.id]:data}},{}))
     validate(snapshot)
     if(pos===e.items.length)continue
     for(const choice of [-1,0,e.items[pos].answer]){
       validate({courtTraining:{[e.id]:{...data,choice,answers:[...answers,choice]}}})
     }
   }
 }
 const empty={version:1,pos:0,answers:[],choice:null}
 for(const bad of [null,[],false,{unknown:empty},JSON.parse('{"__proto__":{}}')]){
   assert.throws(()=>validate({courtTraining:bad}))
 }
 for(const patch of [{pos:1},{pos:-1},{pos:8},{version:2},{answers:[2],choice:2},{score:100},{answers:[0],choice:1},
   {choice:2},{choice:-1},{choice:'0'},{answers:null},{answers:[0,1]},{answers:[-2],choice:-2},{pos:0.5}]){
   assert.throws(()=>validate({courtTraining:{STJ24:{...empty,...patch}}}),JSON.stringify(patch))
 }
})

test('Tribunais · as matrizes públicas incluem as oito edições, os cartões e as questões de origem',()=>{
 const index=readFileSync(new URL('../docs/TRIBUNAIS_09.csv',import.meta.url),'utf8')
 const coverage=readFileSync(new URL('../docs/COBERTURA_EDITAIS_09.csv',import.meta.url),'utf8')
 for(const e of courts){
  assert.ok(index.includes(e.docs[0][1])&&index.includes(e.id),e.id)
  for(const u of e.units)assert.ok(coverage.includes(u.topic)&&coverage.includes(u.name))
  for(const q of e.items)assert.ok(coverage.includes(q.id))
 }
})
