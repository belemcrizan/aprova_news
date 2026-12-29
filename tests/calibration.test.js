import test from 'node:test'
import assert from 'node:assert/strict'
import {catalog} from '../src/catalog.js'
import {depthData,depthItems} from '../src/depthData.js'
import {blueprints} from '../src/blueprints.js'
import {createCalibration} from '../src/calibration.js'
import {fresh,plans,shuffle,passed} from '../src/engine.js'
import {serializeProgress} from '../src/progress.js'

const cal=createCalibration(catalog,blueprints,depthItems,plans,shuffle)
const defaults={board:'B02',area:'',school:'Médio',size:10,repeat:false,target:3}
const all=()=>true
const build=(params={},s=[],isOpen=all)=>cal.make(s,{...defaults,...params},isOpen,34213,1234)
function finish(s,hits){
 const {rows}=cal.score(s)
 s.answers=rows.map((r,i)=>i<hits?r.answer:(r.answer+1)%r.options.length)
 s.finished=s.started+150
 return s
}

test('Todos os registros da matriz, inclusive os de escrita, têm dois exemplos e questão própria',()=>{
 const catalogIds=catalog.modules.flatMap(m=>m.topics.map(t=>t.id))
 assert.deepEqual(Object.keys(depthData),catalogIds)
 assert.equal(depthItems.length,690)
 assert.equal(new Set(depthItems.map(q=>q.prompt)).size,690)
 assert.equal(new Set(depthItems.map(q=>q.family)).size,594)
 const examples=new Set()
 for(const id of catalogIds){
  const t=depthData[id],q=cal.bank.get(id+'.Q1')
  assert.ok(t.goal&&t.lesson&&q.reason&&q.topicId===id&&q.objective===id+'.O1',id)
  assert.equal(t.examples.length,2)
  for(const [a,b] of t.examples){assert.ok(a&&b&&a!==b);examples.add(a)}
 }
 assert.ok(depthItems.every(q=>!examples.has(q.prompt)))
 assert.deepEqual([...new Set(depthItems.map(q=>q.level))].sort(),[1,2,3,4,5,6,7])
})
test('32 recortes × 690 itens preservam a resposta e a revisão, sem alternativas duplicadas',()=>{
 assert.deepEqual(blueprints.map(b=>b.name),catalog.boards.map(b=>b.name))
 for(const b of blueprints){
  assert.match(b.url,/^https:\/\//)
  assert.ok(b.reference)
  const keys=new Set()
  for(const q of depthItems){
   const {answer,options,proposal,layout}=cal.question(b.id,76231,q.id)
   assert.deepEqual(options,cal.question(b.id,76231,q.id).options)
   assert.equal(options.length,b.choices)
   assert.equal(new Set(options).size,b.choices)
   assert.equal(layout[0],q.revision)
   keys.add(answer)
   if(b.choices===2)assert.equal(options[answer],proposal===q.options[0]?'Certo':'Errado')
   else assert.equal(options[answer],q.options[0])
  }
  assert.equal(keys.size,b.choices,b.name)
 }
})
test('Ajuste pessoal sobe com 8, mantém com 6 ou 7, desce com 5 e aguarda dez observações',()=>{
 for(const [hits,expected] of [[8,4],[7,3],[6,3],[5,2]]){
   const s=finish(build(),hits),r=cal.recommend([s],'B02','Médio')
   assert.equal(r.total,10);assert.equal(r.target,expected)
   assert.deepEqual(r.previous,{target:3,hits})
   assert.equal(cal.recommend([s],'B01','Médio').total,0)
   assert.equal(cal.recommend([s],'B02','Técnico').total,0)
 }
 const short=finish(build({size:5}),5)
 const repeat=finish(build({size:5,repeat:true}),5)
 assert.equal(cal.recommend([short,repeat],'B02','Médio').n,5)
 assert.equal(cal.recommend([short,build({},[short])],'B02','Médio').total,5)
 assert.equal(cal.recommend([finish(build({target:6}),10)],'B02','Médio').total,0)
 assert.equal(cal.recommend([],'B01','Superior').target,4)
 assert.equal(cal.recommend([],'B01','Fundamental completo').target,2)
})
test('Família reapresentada em outra banca ou em nova versão não aumenta a amostra',()=>{
 const first=finish(build({size:1}),1)
 const again=finish(build({size:1,board:'B03',repeat:true}),1)
 assert.equal(cal.recommend([first,again],'B03','Médio').total,0)
 const q=depthItems.find(q=>q.level===6&&q.id.endsWith('.X6'))
 const r=cal.recommend([{...first,ids:[q.topicId+'.Q1']},{...again,ids:[q.id]}],'B03','Médio')
 assert.equal(r.total,0)
})
test('Nota líquida e acerto bruto ficam fora do gate. Brancos valem zero e o reenvio não cria passagem',()=>{
 for(const board of blueprints){
  const s=finish(build({board:board.id}),8)
  s.answers[9]=null
  const score=cal.score(s)
  assert.deepEqual([score.correct,score.blank,score.wrong,score.net],[8,1,1,8-board.penalty])
  const state={...fresh(),mocks:[s]}
  assert.equal(passed(state,'D01.M01'),false)
  assert.deepEqual(state.history,[])
  assert.equal(cal.score(finish(build({board:board.id}),0)).net,board.penalty?-10:0)
 }
})
test('Recorte por eixo e desbloqueio, uma questão por família, cronologia e falta de estoque explícita',()=>{
 const count=Object.keys(depthData).filter(id=>id.includes('.M01.')).length
 assert.ok(count>=30)
 const s=finish(build({size:30},[],id=>id.endsWith('.M01')),16)
 assert(s.ids.every(id=>id.includes('.M01.')))
 assert.equal(new Set(s.ids.map(id=>cal.bank.get(id).family)).size,30)
 const t=build({board:'B01'},[s])
 assert(t.ids.every(id=>!s.ids.includes(id)))
 const r=build({area:'II'})
 assert(r.ids.every(id=>catalog.disciplines.find(d=>d.id===id.slice(0,3)).axis==='II'))
 assert.throws(()=>build({},[],()=>false),/Há 0 questões/)
 const one=id=>id==='D31.M01'
 const f=finish(build({size:1},[],one),1)
 assert.throws(()=>build({},[f],one),/disponíveis/)
 assert.throws(()=>build({},[t]))
})
test('Backups antigos e simulados em andamento passam. Adulteração de layout e estrutura é recusada',()=>{
 cal.validate(undefined)
 const s=finish(build(),6),t=build({board:'B01'},[s])
 t.answers[0]=1;t.pos=3
 const restored=JSON.parse(serializeProgress({...fresh(),mocks:[s,t]},{})).mocks
 cal.validate(restored)
 assert.deepEqual(restored,[s,t])
 const edits=[x=>x.layout[0][2]=99,x=>x.finished=1,x=>x.ids[0]=x.ids[1],x=>x.answers[0]=2,x=>x.answers.pop(),x=>x.pos=10,
  x=>x.ids[0]='fake',x=>x.edition='outro',x=>x.target=9,x=>x.seed=0,x=>x.school='constructor',x=>x.area='0',x=>x.board='fake',x=>x.repeat=0]
 for(const edit of edits){
  const copy=structuredClone(restored);edit(copy[1])
  assert.throws(()=>cal.validate(copy),Error,String(edit))
 }
 assert.throws(()=>cal.validate([t,s]))
 assert.throws(()=>cal.validate([s,s]))
})

test('O ajuste do julgamento exige nove acertos, com efeito exclusivo na sugestão',()=>{
 for(const board of blueprints){
  const t=finish(build({board:board.id}),8)
  const r=cal.recommend([t],board.id,'Médio')
  assert.equal(r.target,board.choices===2?3:4)
  assert.equal(r.levels.reduce((sum,bin)=>sum+bin.count,0),10)
  assert.equal(r.levels.reduce((sum,bin)=>sum+bin.correct,0),8)
  assert.equal(cal.recommend([finish(build({board:board.id}),9)],board.id,'Médio').target,4)
 }
})
test('Prática dirigida por subtópico respeita bloqueios, seleção e exclusão da adaptação',()=>{
 const params={size:1,focus:'D08.M07.T01'}
 const s=finish(build(params),1)
 assert.equal(s.ids[0],'D08.M07.T01.Q1')
 cal.validate([s])
 assert.equal(cal.recommend([s],s.board,s.school).total,0)
 assert.throws(()=>build(params,[],m=>m.endsWith('.M01')))
 assert.throws(()=>build({...params,size:5}))
 assert.throws(()=>cal.validate([{...s,focus:'D08.M01.T01'}]))
 const second=finish(build(params,[s]),0)
 assert.equal(second.ids[0],'D08.M07.T01.X7')
 assert.throws(()=>build(params,[s,second]),/Há 0 questões/)
 assert.deepEqual(build({...params,repeat:true},[s,second]).ids,s.ids)
})
test('Alteração do conteúdo ou da regra quebra a assinatura de reprodução do simulado',()=>{
 const s=finish(build(),6)
 const items=depthItems.map(q=>q.id===s.ids[0]?{...q,reason:q.reason+' Texto alterado.'}:q)
 assert.throws(()=>createCalibration(catalog,blueprints,items,plans,shuffle).validate([s]))
 const boards=blueprints.map(b=>b.id===s.board?{...b,penalty:1}:b)
 assert.throws(()=>createCalibration(catalog,boards,depthItems,plans,shuffle).validate([s]))
})
