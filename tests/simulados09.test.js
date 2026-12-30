import {test} from 'node:test'
import assert from 'node:assert/strict'
import {mockReplay,mockMatch,mockFlow,studyUI} from '../src/study.js'
import {mockComments09} from '../src/mockComments09.js'
import {createCalibration} from '../src/calibration.js'
import {depthData,depthItems,documentaryBank,additionalBank,reinforcementBank} from '../src/depthData.js'
import {blueprints} from '../src/blueprints.js'
import {catalog} from '../src/catalog.js'
import {fresh,originMode,studyOrigin,plans,shuffle,passed} from '../src/engine.js'
import {serializeProgress} from '../src/progress.js'

const all=[...depthItems,...documentaryBank,...additionalBank,...reinforcementBank]
const cal=createCalibration(catalog,blueprints,all,plans,shuffle)
const options={board:'B02',school:'Médio',target:3,area:'',repeat:false,size:5}
const subjects=Object.fromEntries(catalog.disciplines.map(d=>[d.id,d]))
const ui=studyUI({calibration:cal,depthData,catalog,subjects,originMode,corpus:[]})
const origin=studyOrigin(fresh())
function make(mode='quick',size=5){
 const kind=mode==='diagnostic'?'diagnostic':'all'
 const s=cal.make([],{...options,size,kind,target:kind==='diagnostic'?2:3},()=>true,43,72)
 s.flow=mockFlow(mode,['quick','guided','review'].includes(mode),size)
 s.selection={kind,document:'',exact:false,subject:''}
 s.origin=origin
 s.marks=s.ids.map(()=>false)
 return s
}
function done(s){
 s.answers=cal.score(s).rows.map(r=>r.answer)
 s.finished=95
 return s
}

test('Simulados · famílias, seleção dirigida e repetição só por escolha explícita',()=>{
 assert.equal(all.length,910)
 assert.equal(new Set(all.map(q=>q.family)).size,594)
 const first=done(make('blocks',120))
 assert.equal(first.flow.mapOpen,false)
 assert.equal(new Set(first.ids.map(id=>cal.bank.get(id).family)).size,120)
 const p={...options,topics:first.ids.map(id=>cal.bank.get(id).topicId),kind:'mistakes',size:120}
 const ids=cal.select([first],p,()=>true,7)
 assert(ids.length&&ids.length<120)
 assert(ids.every(id=>!first.ids.includes(id)&&p.topics.includes(cal.bank.get(id).topicId)))
 assert.throws(()=>cal.make([first],p,()=>true,7),/disponíveis/)
 assert.equal(cal.select([first],{...p,repeat:true},()=>true,7).length,120)
})

test('Simulados · conferir não aumenta a calibração, o domínio ou as evidências da prova de passagem',()=>{
 const s=done(make('guided',10))
 s.flow.checked.fill(true)
 cal.validate([s])
 assert.equal(cal.recommend([s],s.board,s.school).total,0)
 const data={...fresh(),mocks:[s]}
 assert.equal(cal.score(s).correct,10)
 assert.equal(passed(data,cal.bank.get(s.ids[0]).module),false)
 assert.deepEqual(data.history,[])
 for(const size of [3,5,10]){
   const d=done(make('diagnostic',size))
   assert(d.ids.every(id=>cal.bank.get(id).level<=3))
   cal.validate([d])
   assert.equal(cal.recommend([d],d.board,d.school).total,0)
 }
 const earlier=done(make('personal',10))
 delete earlier.flow
 cal.validate([earlier])
 assert.equal(cal.recommend([earlier],earlier.board,earlier.school).total,10)
})
test('Simulados · repetição deliberada isola respostas, relógio, notas e ordem de alternativas',()=>{
 const p=done(make())
 p.clock={minutes:5,elapsed:300}
 p.marks[2]=true
 p.flow.checked.fill(true)
 const next=mockReplay([p],0,origin,100)
 const rounds=[p,next]
 assert.deepEqual(p.layout,next.layout)
 assert.notEqual(p.layout[0][1],next.layout[0][1])
 assert(next.answers.every(a=>a===null)&&next.marks.every(x=>!x)&&!next.clock&&!next.flow.immediate)
 cal.validate(rounds)
 assert.throws(()=>mockReplay(rounds,0,origin))
 const data=JSON.parse(serializeProgress({...fresh(),mocks:rounds},{}))
 ui.validate(data)
 assert.deepEqual(data.mocks,rounds)
 for(const edit of [
   s=>s.flow.from=1,s=>s.flow.version=2,s=>s.flow.checked[0]=true,s=>s.flow.uncertain.pop(),
   s=>s.flow.clockHidden=1,s=>s.flow.mode='realistic',s=>s.ids.reverse(),s=>s.flow.mapOpen=null,
 ]){
   const clone=structuredClone(rounds)
   edit(clone[1])
   assert.throws(()=>cal.validate(clone))
 }
})
test('Simulados · busca e revisão usam índices da prova, inclusive depois de filtrar e restaurar',()=>{
 const s=done(make())
 s.answers[2]=null
 s.answers[1]=(s.answers[1]+1)%5
 s.marks[2]=true
 s.flow.uncertain[3]=true
 const rows=cal.score(s).rows
 const find=x=>mockMatch(s,rows,depthData,x)
 assert.deepEqual(find({status:'blank'}),[2])
 assert.deepEqual(find({status:'marked'}),[2])
 assert.deepEqual(find({status:'doubt'}),[3])
 assert.deepEqual(find({status:'wrong'}),[1])
 assert.deepEqual(find({status:'right'}),[0,3,4])
 const item=rows[2].item
 const view={status:'blank',query:item.topicId.toLowerCase(),level:String(item.level),subject:item.module.slice(0,3),pos:2,index:0,all:false}
 assert.deepEqual(find(view),[2])
 assert.deepEqual(find({...view,status:'right'}),[])
 ui.validate({mocks:[s],mockView:view})
 for(const bad of [{index:1},{level:'-1'},{all:1},{query:'a'.repeat(101)},{status:'__proto__'},{subject:'constructor'}]){
   assert.throws(()=>ui.validate({mocks:[s],mockView:{...view,...bad}}))
 }
 assert.throws(()=>ui.validate({mockDraft:{mode:'<img onerror="alert(1)">'}}))
})

test('Simulados · 240 justificativas adicionais cobrem uma questão de cada matéria e seguem a opção',()=>{
 const additions=Object.keys(mockComments09)
 assert.equal(additions.length,60)
 assert.deepEqual(additions.map(id=>id.slice(0,3)),catalog.disciplines.map(d=>d.id))
 assert.equal(new Set(Object.values(mockComments09).flat()).size,240)
 assert.equal(all.filter(q=>(q.distractions||mockComments09[q.id])?.length===4).length,280)
 for(const id of additions){
   const item=cal.bank.get(id),notes=mockComments09[id]
   assert(item&&!item.distractions)
   assert(notes.length===4&&notes.every(note=>note.length>=22))
   for(const board of blueprints){
     const q=cal.question(board.id,21,id)
     const offered=q.proposal?[q.proposal]:q.options
     for(const o of offered){
       const i=item.options.indexOf(o)
       assert(i>=0)
       assert(i===0?!!item.reason:!!notes[i-1])
     }
   }
 }
})
