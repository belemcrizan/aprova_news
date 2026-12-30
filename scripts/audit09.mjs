// Reproduz o grafo do primeiro lote. Perguntas, posições, temas e comentários são indicadores distintos.
import assert from 'node:assert/strict'
import {readFileSync,writeFileSync} from 'node:fs'
import {currentForms,objectiveIds} from './registry.mjs'
import {catalog} from '../src/catalog.js'
import {plans} from '../src/engine.js'
import {reverseKey} from '../src/reverse09.js'
import {units09} from '../src/units09.js'
import {tribunalEditions} from '../src/tribunais.js'
import {mockComments09} from '../src/mockComments09.js'
import {depthItems,additionalBank,reinforcementBank,documentaryBank,depthData} from '../src/depthData.js'
const mock=[...depthItems,...additionalBank,...reinforcementBank,...documentaryBank]
const units=Object.values(units09)
const topics=catalog.modules.flatMap(m=>m.topics)
const courts=tribunalEditions.flatMap(c=>c.items)
const unique=list=>new Set(list).size
const norm=x=>x.normalize('NFC').trim().toLowerCase().replace(/\s+/g,' ')
const file=(name,s)=>{
 if(process.argv.includes('--check'))assert.ok(readFileSync(name,'utf8')===s,name+' desatualizado')
 else writeFileSync(name,s)
}
const csv=(name,rows)=>file('docs/'+name+'_09.csv',rows.map(row=>row.map(x=>'"'+String(x).replaceAll('"','""')+'"').join(',')).join('\n')+'\n')
const used=new Set(mock.map(q=>norm(q.prompt)))
for(const t of Object.values(depthData))for(const [prompt] of t.examples)used.add(norm(prompt))
const diversity=[['modulo','posicoes_AB','com_reuso','contextos_A','contextos_B','fundamental_A_B','medio_tecnico_A_B','superior_A_B','avaliacao']]
const matrix=[...new Map(Object.values(plans).map(a=>[a.length,a])).values()]
let recurring=0,capacity=0
for(const id of objectiveIds){
 const forms=currentForms(id)
 const all=forms.flatMap(f=>f.rows)
 capacity+=all.length
 for(const q of all)used.add(norm(q.prompt))
 const shared=all.some(q=>q.stimulusIds)
 if(shared)recurring++
 const stimuli=rows=>rows.flatMap(q=>q.stimulusIds||[q.stimulusId]).filter(Boolean)
 const contexts=forms.map(f=>shared?unique(stimuli(f.rows)):'')
 const details=matrix.map(plan=>currentForms(id,plan).map(f=>{
   assert.equal(f.rows.length,plan.reduce((s,n)=>s+n,0))
   const each=plan.map((_,i)=>unique(stimuli(f.rows.filter(q=>q.level===i+1))))
   if(shared)assert.equal(unique(stimuli(f.rows)),7)
   return shared?each.join('.'):''
 }).join('/'))
 diversity.push([id,all.length,shared?'sim':'outro banco',...contexts,...(shared?details:['','','']),shared?'ampliar':'revisar separadamente'])
}
assert.equal(recurring,346)
assert.equal(capacity,30156)
const graph=[['objetivo','modulo','disciplina','pergunta','material','transferencia','revisao','estado']]
const byTopic=new Map(units.map(u=>[u.topic,u]))
const authored=new Set()
const register=q=>{
 const n=norm(q.prompt)
 assert(!used.has(n)&&!authored.has(n),'Conflito de enunciado · '+n)
 authored.add(n)
}
for(const m of catalog.modules){
 for(const t of m.topics){
   const u=byTopic.get(t.id)
   if(u){
     assert.equal(u.id,m.id)
     assert.equal(u.questions.length,2)
     for(const q of u.questions){
       assert(!q.retired&&!q.void)
       register(q)
       assert(q.options.length===q.why.length&&q.why.every(x=>x.trim().length>0))
     }
   }
   graph.push([t.id,m.id,m.discipline,u?reverseKey(u,'first'):'',u?'#reverso/'+u.id:'#topico/'+t.id,
     u?reverseKey(u,'apply'):'','pendente',u?'par formativo':'par pendente'])
 }
}
assert.equal(byTopic.size,60)
assert.equal(unique(units.map(u=>u.id.slice(0,3))),60)
assert.equal(authored.size,120)
for(const item of courts){
 register(item)
 assert(item.options.every(([t,why])=>t.trim()&&why.trim()))
}
assert.equal(tribunalEditions.length,8)
assert.equal(courts.length,56)
const detailed=mock.filter(q=>{
 const reasons=q.distractions||mockComments09[q.id]
 if(!reasons)return false
 assert(reasons.length===q.options.length-1&&reasons.every(x=>x?.trim()),q.id)
 return true
})
assert.equal(mock.length,910)
assert.equal(detailed.length,280)
const report={
 edition:'0.9.0',modules:catalog.modules.length,subjects:catalog.disciplines.length,topics:topics.length,
 reverse:{units:units.length,pendingTopics:topics.length-units.length,writing:units.filter(u=>u.writing).length,
    questions:units.length*2,optionNotes:units.reduce((n,u)=>n+u.questions.reduce((x,q)=>x+q.why.length,0),0),
    withSource:units.filter(u=>u.sources?.length).length},
 courts:{editions:tribunalEditions.map(x=>x.id),units:tribunalEditions.reduce((n,c)=>n+c.units.length,0),
   questions:courts.length,optionNotes:courts.reduce((n,x)=>n+x.options.length,0)},
 mocks:{total:mock.length,withDistractorNotes:detailed.length,pending:mock.length-detailed.length},
 reserved:{modules:objectiveIds.length,forms:objectiveIds.length*2,capacity,recurring,contextsPerRecurringForm:7},
 newPrompts:authored.size,externalReview:false
}
csv('DIVERSIDADE',diversity)
csv('GRAFO_REVERSO',graph)
file('reports/coverage09.json',JSON.stringify(report,null,2)+'\n')
console.log(JSON.stringify(report))
