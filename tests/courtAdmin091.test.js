import test from 'node:test'
import assert from 'node:assert/strict'
import {catalog} from '../src/catalog.js'
import {adminCases} from '../src/courtAdmin091.js'

const courts=['TJDFT22','CPNUJE24','STJ24']
const knownTopics=new Set(catalog.modules.flatMap(m=>m.topics.map(t=>t.id)))
const normalize=s=>s.normalize('NFD').toLowerCase().replace(/\d+/g,'#').replace(/[^a-z#]/g,'')

test('Gestão tem 300 casos, exemplos, comentários corretos e dicas distintos mesmo sem números',()=>{
 const all=courts.flatMap(adminCases)
 assert.equal(all.length,300)
 for(const get of [q=>q.prompt,q=>q.example,q=>q.options[q.answer][1],q=>q.tip]){
  const seen=new Set()
  for(const q of all){
   const key=normalize(get(q))
   assert.ok(!seen.has(key),q.id+' repete '+get(q))
   seen.add(key)
  }
 }
 for(const id of ['STJ23','toString','__proto__',''])assert.deepEqual(adminCases(id),[])
})

for(const id of courts)test(id+' · objetivos reais, nível, alternativas e retornos por resposta',()=>{
 const items=adminCases(id)
 const multiple=id==='TJDFT22'
 const frequencies=Array(multiple?5:2).fill(0)
 assert.equal(items.length,100)
 assert.deepEqual([...new Set(items.map(q=>q.level))].sort(),[1,2,3,4,5,6,7])
 for(const [i,q] of items.entries()){
  assert.equal(q.id,id+'.G.v1.Q'+(i+1))
  assert.equal(q.section,'G')
  assert.ok(knownTopics.has(q.topic),q.id)
  assert.ok(q.prompt.length>=60 && q.example.length>=35 && q.tip.length>=20,q.id)
  assert.ok(Number.isInteger(q.answer)&&q.answer>=0&&q.answer<frequencies.length,q.id)
  frequencies[q.answer]++
  assert.equal(q.options.length,frequencies.length)
  for(const part of [0,1])assert.equal(new Set(q.options.map(o=>o[part])).size,q.options.length,q.id)
  if(!multiple)assert.deepEqual(q.options.map(o=>o[0]),['Certo','Errado'])
  for(const [text,reason] of q.options){
   assert.ok(text.trim().length>0&&reason.length>=20,q.id)
   assert.notEqual(text,reason)
  }
 }
 assert.deepEqual(frequencies,multiple?[20,20,20,20,20]:[50,50])
})

test('Gestão FGV · cálculos independentes de indicadores, orçamento e pessoal',()=>{
 const items=adminCases('TJDFT22')
 const expect=(n,label)=>assert.equal(items[n-1].options[items[n-1].answer][0],label,'Q'+n)
 expect(9,100*60/80+'%')
 expect(21,'Queda de '+(100*24/1200-100*30/2000).toFixed(1).replace('.',',')+' ponto percentual')
 assert.ok(36/40>17/20&&10/20>38/80&&20/60<80/100)
 assert.match(items[22].options[items[22].answer][0],/A teve taxas maiores nas duas categorias/)
 expect(30,100*((150/50)/(120/60)-1)+'%')
 expect(35,100*(20+15)/(200+50)+'%')
 expect(40,100*(20-14)/(20-12)+'%')
 expect(44,100*(12+4)/(96+104)+'%')
 expect(45,Math.ceil(2400*15/(120*60))+' servidores')
 expect(49,100*(90+6)/(100+20)+'%')
 expect(63,(50-30)+' mil e '+(70-50)+' mil')
 expect(68,100*240/300+'%')
 expect(70,String(8*(10+15+25+30)))
 expect(73,String(6*5/2))
 expect(75,String(40-(26+22-15)))
 expect(80,100*(135-120)/30+'%')
 expect(82,90000/450+' reais')
 expect(90,String(30*(8-5)/(5-2)))
 expect(95,String((8*10-8*5-7*3)/2).replace('.',','))
})

test('Gestão Cebraspe · recálculo de proposições com taxas, prazos e riscos',()=>{
 const check=(id,pairs)=>{
  const items=adminCases(id)
  for(const [n,truth] of pairs)assert.equal(items[n-1].answer,truth?0:1,id+' Q'+n)
 }
 check('CPNUJE24',[
  [41,1900/(2500*.8)===.95&&1900/2500===.76],
  [42,Math.min(95,90)===95+90-100],
  [43,(60+18)/(80+20)===.78&&.78<(60/80+18/20)/2],
  [44,Math.max(12,10)-Math.max(8,10)===4],
  [65,6/(4+12+8)===.5],[68,3+5===8],[77,1/1.25===.8],[92,30/50===.6],
  [93,90*96===86*100],[94,60/500===.12],[97,200-(150+90-60)===20],[100,3+Math.max(4+2,6)+2===11]
 ])
 check('STJ24',[
  [28,540/6>400/4],[29,200+450-520===130],[34,.05*40000>.2*8000],
  [42,8*6+6*4>6*6+8*4],[46,10+20===28],[47,3+Math.max(6,4+3)===10],
  [50,[1,2,2,3,32][2]===2&&(1+2+2+3+32)/5===8],[75,20+.25*12<24],
  [84,8+.25*4===9],[85,(90+19)/(100+20)===.925],[89,60/80>1],
  [91,10000-80*80===4000],[92,.1*50000-.04*50000-2000===1000],
  [95,Math.min(8,9)>Math.min(6,15)],[99,8+7>6+9],[100,30*80*80===18*10000]
 ])
})
