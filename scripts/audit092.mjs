// Inventário dos bancos ativos. Confirmar com node scripts/audit092.mjs --check.
import assert from 'node:assert/strict'
import {readFileSync,writeFileSync} from 'node:fs'
import {memoryDeck} from '../src/memory.js'
import {makeItem,plans,formats} from '../src/engine.js'
import {modules,currentForms,objectiveIds} from './registry.mjs'
import {catalog} from '../src/catalog.js'
import {writingLessons} from '../src/writing.js'
import {depthItems,additionalBank,reinforcementBank,documentaryBank,depthData} from '../src/depthData.js'
import {mockComments09} from '../src/mockComments09.js'
import {general091} from '../src/general091.js'
import {comments091 as firstBatch} from '../src/comments091.js'
import {reasons091} from '../src/reasons091.js'
import {notesB091} from '../src/notesB091.js'
import {notesC091} from '../src/notesC091.js'
import {notesD091} from '../src/notesD091.js'
import {notes091} from '../src/notes091.js'
import {blueprints} from '../src/blueprints.js'
import {reverseKey} from '../src/reverse09.js'
import {units09} from '../src/units09.js'
import {deepPairs} from '../src/deepPairs091.js'
import {units091,percentVariants,lessons091} from '../src/learn091.js'
import {pairs092} from '../src/pairs092.js'
import {general092} from '../src/general092.js'
import {writing092,essayBank} from '../src/essayBank.js'
import {cases092} from '../src/cases092.js'
import {skillsBank as firstSkills,skillsExtra092} from '../src/skills091.js'
import {expandCourts} from '../src/tribunais.js'
import {adminCases} from '../src/courtAdmin091.js'
import {extraCourts} from '../src/courtExtras091.js'
import {stfCases} from '../src/courtSTF091.js'
import {tstCases} from '../src/courtTST091.js'
const skillsBank=[...firstSkills,...skillsExtra092]
const file=(name,text)=>{
 if(process.argv.includes('--check'))assert.ok(readFileSync(name,'utf8')===text,name+' desatualizado')
 else writeFileSync(name,text)
}
const csv=(name,rows)=>file('docs/'+name+'_092.csv',rows.map(row=>row.map(x=>'"'+String(x??'').replaceAll('"','""')+'"').join(',')).join('\n')+'\n')
const comments091={...firstBatch,...notes091,...reasons091,...notesB091,...notesC091,...notesD091}
assert.equal(Object.keys(comments091).length,[firstBatch,notes091,reasons091,notesB091,notesC091,notesD091].reduce((n,b)=>n+Object.keys(b).length,0))
const units=Object.values({...units09,...units091,...deepPairs,...pairs092,'D08.M07':{...units09['D08.M07'],variants:percentVariants}})
assert.equal(units.length,Object.keys(units09).length+Object.keys(units091).length+Object.keys(deepPairs).length+Object.keys(pairs092).length)
const pairs=new Map(units.map(u=>[u.topic,u]))
const topics=new Set(Object.keys(depthData))
const lessons={...modules,...writingLessons}
const courts=expandCourts(id=>[...adminCases(id),...extraCourts(id),...tstCases(id),...stfCases(id)])
const mock=[...depthItems,...additionalBank,...reinforcementBank,...documentaryBank,...general091,...general092]
const norm=x=>x.normalize('NFC').toLowerCase().replace(/[^\p{L}\p{N}]/gu,'')
const origins=[['id','banco','topico','familia_ou_contexto','nivel','arquivo_em_src','origem','parecer_externo']]
const notes=[['id','banco','alternativas','com_motivo','com_exemplo_por_opcao','referencia_no_codigo','revisao_externa']]
const graph=[['objetivo','modulo','disciplina','pergunta','material','transferencia','variante','estado','parecer_externo']]
const pedagogy=[['eixo','disciplina','modulo','topico','objetivo','exemplos_topico','fonte_topico','titulo_do_par','exemplo_curto','passos','variantes_adicionais','escrita','links_do_par','parecer_externo']]
const ids=new Set(),prompts=new Set()
const commentFile=id=>notesB091[id]?'notesB091.js':notesC091[id]?'notesC091.js':notesD091[id]?'notesD091.js':firstBatch[id]?'comments091.js':notes091[id]?'notes091.js':reasons091[id]?'reasons091.js':mockComments09[id]?'mockComments09.js':null
const oldIDs=new Set(mock.slice(0,910).map(q=>q.id))
for(const id of Object.keys(comments091)){
 assert(oldIDs.has(id)&&!mockComments09[id]&&!mock.find(q=>q.id===id).distractions,id)
}
const count=list=>new Set(list).size
function register(q,kind,topic,path,why,examples=false){
 assert(topics.has(topic),q.id+' · '+topic)
 assert(q.prompt?.trim()&&!ids.has(q.id)&&!prompts.has(norm(q.prompt)),'ID ou enunciado repetido · '+q.id)
 ids.add(q.id)
 prompts.add(norm(q.prompt))
 const n=q.options.length
 assert((kind==='reverso'&&q.level===undefined)||(Number.isInteger(q.level)&&q.level>=1&&q.level<=7),q.id)
 assert(why.length===n||kind==='geral'&&why.length===1,q.id)
 assert(why.every(x=>x?.trim()),q.id)
 origins.push([q.id,kind,topic,q.family||topic,q.level??'sem nível',path,'autoral','pendente'])
 notes.push([q.id,kind,n,why.length,examples?n:'não aferido',(commentFile(q.id)||path)+' · '+q.id,'pendente'])
}
for(const q of mock){
 const distractors=q.distractions||mockComments09[q.id]||comments091[q.id]||[]
 register(q,'geral',q.topicId,oldIDs.has(q.id)?'depthData.js':q.source==='general092.js'?q.source:'general091.js',[q.reason,...distractors],q.illustrations?.length===5)
 if(!oldIDs.has(q.id))assert.equal(distractors.length,4,q.id)
}
for(const q of skillsBank)register(q,'habilidades',q.topic,'skills091.js',q.why)
for(const e of courts){
 assert(e.bank.length>=150,e.id)
 for(const q of e.bank){
   const path=e.bank.indexOf(q)<50?'tribunais':
     {STF13:'courtSTF091',TST17:'courtTST091',TJDFT22:'courtAdmin091',CPNUJE24:'courtAdmin091',STJ24:'courtAdmin091'}[e.id]||'courtExtras091'
   register(q,e.id,q.topic,path+'.js',q.options.map(o=>o[1]),q.options.every(o=>!!o[2]))
 }
}
const bySubject=[]
for(const d of catalog.disciplines){
 const tally={id:d.id,main:0,short:0,topics:0}
 for(const m of catalog.modules.filter(m=>m.discipline===d.id)){
   const lesson=lessons091(m.id,lessons[m.id])
   tally.main+=lesson.sections.filter(s=>s.example?.trim()&&s.solution?.trim()).length
   for(const t of m.topics){
     const dep=depthData[t.id],u=pairs.get(t.id)
     tally.topics++
     tally.main+=dep.examples.length
     if(u)tally.short++
     pedagogy.push([d.axis,d.id,m.id,t.id,dep.goal,dep.examples.length,dep.source,u?.title,Number(!!u?.example),u?.steps.length,
       u?.variants?.length||0,Number(!!u?.writing),u?.sources?.length||0,'pendente'])
     if(!u){
       graph.push([t.id,m.id,d.id,'','#topico/'+t.id,'','','par pendente','pendente'])
       continue
     }
     assert.equal(u.id.slice(0,7),m.id)
     for(const [variant,pair] of [u,...(u.variants||[])].entries()){
       const keys=['first','apply'].map(side=>reverseKey({...u,variant},side))
       graph.push([t.id,m.id,d.id,keys[0],'#reverso/'+u.id,keys[1],variant,'par ativo','pendente'])
       assert.equal(pair.questions.length,2)
       const path=pairs092[u.id]?'pairs092.js':variant||units091[m.id]?'learn091.js':deepPairs[m.id]?'deepPairs091.js':'units09.js'
       for(const [index,q] of pair.questions.entries()){
         assert(!q.void&&!q.retired&&q.options[q.answer],keys[index])
         register({...q,id:keys[index]},'reverso',t.id,path,q.why)
       }
     }
   }
 }
 bySubject.push(tally)
}
const sum=field=>bySubject.reduce((s,t)=>s+t[field],0)
assert.equal(sum('topics'),594)
assert.equal(sum('short'),units.length)
const cards=[...memoryDeck(depthData,Object.fromEntries(Object.entries(modules).map(([id,l])=>[id,lessons091(id,l)])),true).values()]
assert.equal(count(cards.map(c=>norm(c.front))),cards.length)
const detailed=notes.filter(r=>r[1]==='geral'&&r[2]===r[3]).length
const baseline=JSON.parse(readFileSync('reports/coverage09.json','utf8'))
// Cada forma é montada com a mesma matriz passada pelo motor. A quantidade
// de famílias e a quantidade de estímulos explícitos são métricas diferentes.
const diversity=[['modulo','forma','perfil','posicoes','familias','contextos_documentados','por_nivel_L1_em_diante','alvo','faltam','formatos_conferidos','limite']]
const reserved={modules:objectiveIds.length,forms:0,capacity:0,recurring:0,contextsPerRecurringForm:7,withoutContextIds:0,
  profiles:Object.keys(plans).length,formats:formats.length,assemblies:0,positionsChecked:0}
const cardFronts=new Set(cards.map(c=>norm(c.front)))
for(const id of objectiveIds){
 const bank=currentForms(id).flatMap(f=>f.rows)
 reserved.forms+=2
 reserved.capacity+=bank.length
 const shared=bank.some(q=>q.stimulusIds)
 if(shared)reserved.recurring++
 if(!bank.some(q=>q.stimulusIds||q.stimulusId))reserved.withoutContextIds++
 for(const q of bank){
   assert(!prompts.has(norm(q.prompt)),'Coincidência de enunciado com reserva '+q.itemId)
   assert(!cardFronts.has(norm(q.prompt)),'Frente igual a enunciado de prova '+q.itemId)
 }
 for(const [profile,plan] of Object.entries(plans)){
   for(const f of currentForms(id,plan)){
     const {rows}=f,goal=rows.length===20?16:24
     const contexts=list=>count(list.flatMap(q=>q.stimulusIds||[q.stimulusId]).filter(Boolean))
     const documented=rows.every(q=>q.stimulusIds?.length||q.stimulusId)
     const n=contexts(rows)
     if(shared)assert(documented&&n===7,id)
     assert.deepEqual(plan.map((_,i)=>rows.filter(q=>q.level===i+1).length),plan)
     for(const format of formats){
       for(const [pos,raw] of rows.entries()){
         const q=makeItem(raw,format,7919*(27+pos*911)>>>0)
         assert(q.options[q.answer]&&q.right===raw.options[0],raw.itemId)
         assert(q.proposal?q.answer===(q.proposal===q.right?0:1):q.options[q.answer]===q.right,raw.itemId)
       }
       reserved.assemblies++
       reserved.positionsChecked+=rows.length
     }
     diversity.push([id,f.code,profile,rows.length,count(rows.map(q=>q.family)),documented?n:'',
       documented?plan.map((_,i)=>contexts(rows.filter(q=>q.level===i+1))).join('.'):'',goal,documented?Math.max(0,goal-n):'',
       formats.length,documented?'IDs a revisar':'sem ID de contexto'])
   }
 }
}
for(const [key,value] of Object.entries(baseline.reserved))assert.equal(reserved[key],value)
// Comparar as montagens com a edição histórica sem duplicar o arquivo.
const historical=readFileSync('docs/DIVERSIDADE_091.csv','utf8')
assert.equal(diversity.map(row=>row.map(x=>'"'+String(x??'').replaceAll('"','""')+'"').join(',')).join('\n')+'\n'===historical,true)
const newExamples=[['tipo','objetivo','titulo','enunciado','resolucao','limite','fonte','data','revisao']]
const unique=new Set()
for(const c of Object.values(cases092)){
 assert.ok(topics.has(c.topic))
 for(const [type,stem,answer] of [['guiado',c.prompt,c.first+' '+c.second],['transferência',c.practice,c.solution]]){
   const key=norm(stem)
   assert(!unique.has(key)&&!prompts.has(key)&&!cardFronts.has(key)&&answer.trim(),stem)
   unique.add(key)
   newExamples.push([type,c.topic,c.title,stem,answer,c.trap,c.source?.url,c.source?.date,'pendente'])
 }
}
assert.equal(unique.size,120)
csv('CASOS',newExamples)
const essayItems=[...essayBank,...writing092]
assert.equal(count(essayItems.map(q=>q.id)),essayItems.length)
csv('ESCRITA_ADICIONAL',[['id','faixa','nivel','modalidade','topico','titulo','peso','revisao'],
 ...writing092.map(q=>[q.id,q.band,q.level,q.mode,q.topicId,q.title,q.criteria.reduce((n,c)=>n+c.points,0),'pendente'])])
const report={
 edition:'0.9.2',modules:catalog.modules.length,subjects:bySubject.length,topics:topics.size,
 cards:{total:cards.length,fromExamples:cards.filter(c=>!c.level).length,fromLessons:cards.filter(c=>c.kind==='Caso de aula').length},
 writing:{items:essayItems.length,added:writing092.length},
 guides:{topics:topics.size,paths:3,subjectsWithExtraCase:Object.keys(cases092).length},
 examples:{main:sum('main'),guided:unique.size/2,transfer:unique.size/2,short:sum('short'),bySubject},
 reverse:{topics:units.length,variants:percentVariants.length,pending:topics.size-units.length,
  writing:units.filter(u=>u.writing).length,questions:2*(units.length+percentVariants.length),withSource:units.filter(u=>u.sources?.length).length},
 courts:{byEdition:Object.fromEntries(courts.map(e=>[e.id,e.bank.length])),
  items:courts.flatMap(e=>e.bank).length,optionNotes:courts.flatMap(e=>e.bank.flatMap(q=>q.options)).length,fullPapers:0},
 skills:{items:skillsBank.length,topics:count(skillsBank.map(q=>q.topic)),modules:count(skillsBank.map(q=>q.module)),
  subjects:count(skillsBank.map(q=>q.module.slice(0,3))),axes:count(skillsBank.map(q=>q.axis))},
 mocks:{items:mock.length,profiles:blueprints.length,families:count(mock.map(q=>q.family)),withDistractorNotes:detailed,pending:mock.length-detailed},
 reserved,distinctStemsInAuditedPools:prompts.size,externalReview:false
}
assert.equal(report.mocks.families,594)
assert.equal(report.mocks.pending,0)
assert.equal(report.mocks.items,1000)
assert.equal(report.cards.total,3008)
assert.equal(report.skills.topics,topics.size)
assert.equal(report.reverse.topics,165)
csv('GRAFO_REVERSO',graph)
csv('INVENTARIO_PEDAGOGICO',pedagogy)
csv('ORIGEM_QUESTOES',origins)
csv('CORRECOES',notes)
file('reports/coverage092.json',JSON.stringify(report,null,2)+'\n')
console.log('0.9.2 ·',prompts.size,'enunciados distintos nos quatro bancos ·',report.courts.items,'itens de tribunais ·',report.reverse.topics,'tópicos reversos ·',detailed,'simulados comentados por opção')
