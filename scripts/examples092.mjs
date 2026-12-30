// Execute depois de npm run coverage. Um identificador aponta para o material
// original, sem replicar o conteúdo das aulas nos relatórios de auditoria.
import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import {readFileSync,writeFileSync} from 'node:fs'
import {modules} from './registry.mjs'
import {catalog} from '../src/catalog.js'
import {depthData,depthItems,additionalBank,reinforcementBank,documentaryBank} from '../src/depthData.js'
import {lessons091,units091,percentVariants} from '../src/learn091.js'
import {writingLessons} from '../src/writing.js'
import {cases092} from '../src/cases092.js'
import {pairs092} from '../src/pairs092.js'
import {deepPairs} from '../src/deepPairs091.js'
import {units09} from '../src/units09.js'
import {general091} from '../src/general091.js'
import {general092} from '../src/general092.js'
import {skillsBank,skillsExtra092} from '../src/skills091.js'
import {reverseKey} from '../src/reverse09.js'
import {courtReading092,courtApplications092,expandCourts} from '../src/tribunais.js'
import {adminCases} from '../src/courtAdmin091.js'
import {extraCourts} from '../src/courtExtras091.js'
import {stfCases} from '../src/courtSTF091.js'
import {tstCases} from '../src/courtTST091.js'

function save(file,body){
 if(process.argv.includes('--check'))assert.equal(readFileSync(file,'utf8')===body,true,file)
 else writeFileSync(file,body)
}
const csv=rows=>rows.map(r=>r.map(v=>'"'+String(v).replaceAll('"','""')+'"').join(',')).join('\n')+'\n'
const fold=s=>s.toLowerCase().normalize('NFC').replace(/[^\p{L}\p{N}]/gu,'')
const digest=s=>createHash('sha256').update(s).digest('hex').slice(0,16)
const data=[['id','tipo','rota','objetivo_ou_unidade','texto_sha256_16','resolucao_sha256_16','revisao_externa']]
const seen=new Map(),counts={},units={...units09,...units091,...deepPairs,...pairs092}
const exact=[]
function example(id,type,path,ref,text,answer){
 assert.ok(text?.trim()&&answer?.trim(),id)
 counts[type]=(counts[type]||0)+1
 const key=fold(text)
 if(seen.has(key))exact.push([seen.get(key),id])
 else seen.set(key,id)
 data.push([id,type,'#'+path,ref,digest(text),digest(answer),'pendente'])
}
for(const mod of catalog.modules){
 const {id}=mod
 const lesson=lessons091(id,modules[id]||writingLessons[id])
 lesson.sections.forEach((part,i)=>{
   const ref=id+'.P'+String(i+1).padStart(2,'0')
   example(ref,'parte','aula/'+id,ref,part.example,part.solution)
 })
 for(const t of mod.topics){
   depthData[t.id].examples.forEach(([q,a],i)=>example(t.id+'.E'+(i+1),'tópico','topico/'+t.id,t.id,q,a))
 }
}
assert.equal(data.length-1,2999)
for(const c of Object.values(cases092)){
 const id=c.topic
 example(id+'.G','guiado','guia/'+id,id,c.prompt,c.first+' '+c.second)
 example(id+'.T','transferência','guia/'+id,id,c.practice,c.solution)
}
const core={entries:data.length-1,distinctPrompts:seen.size}
for(const [id,g] of Object.entries(courtReading092)){
 example(id+'.L','ficha','tribunais/'+id,id,g.prompt,g.options[g.answer][1])
 example(id+'.V','variação','tribunais/'+id,id,g.next,g.check)
 courtApplications092[id].forEach((r,i)=>example(id+'.U'+(i+1),'aplicação','tribunais/'+id,id+'.U'+(i+1),r.prompt,r.step))
}
for(const u of Object.values(units)){
 if(u.example)example(u.topic+'.R','curto','reverso/'+u.id,u.topic,u.example,u.steps.join(' '))
}
assert.equal(new Set(data.slice(1).map(r=>r[0])).size,data.length-1)
save('docs/EXEMPLOS_092.csv',csv(data))

// Triagem editorial de paralelismo textual. Sequências de palavras após trocar
// números por um marcador, sem usar a resposta para inferir equivalência.
const candidates=[['id_a','id_b','intersecao','uniao','jaccard','revisao_de_contexto']]
const inventory=[],index=new Map()
function cross(id,stem){
 const words=stem.toLowerCase().normalize('NFC').replace(/\d+(?:[.,]\d+)*/g,' n ').match(/\p{L}+/gu)||[]
 const phrases=new Set(words.map((w,i)=>[w,words[i+1],words[i+2]].join(' ')))
 const matches=new Map()
 for(const tri of phrases){
   const group=index.get(tri)||[]
   for(const i of group)matches.set(i,(matches.get(i)||0)+1)
   group.push(inventory.length)
   index.set(tri,group)
 }
 for(const [i,n] of matches){
   const old=inventory[i],union=old.size+phrases.size-n
   if(n>=5&&n/union>=.50)candidates.push([old.id,id,n,union,(n/union).toFixed(3),'pendente'])
 }
 inventory.push({id,size:phrases.size})
}
for(const q of [...depthItems,...additionalBank,...reinforcementBank,...documentaryBank,...general091,...general092,...skillsBank,...skillsExtra092])cross(q.id,q.prompt)
for(const e of expandCourts(id=>[...adminCases(id),...extraCourts(id),...tstCases(id),...stfCases(id)]))
 for(const q of e.bank)cross(q.id,q.prompt)
for(const u of Object.values(units)){
 for(const [variant,pair] of [u,...(u.id==='D08.M07'?percentVariants:[])].entries()){
   pair.questions.forEach((q,i)=>cross(reverseKey({...u,variant},i?'apply':'first'),q.prompt))
 }
}
assert.equal(new Set(inventory.map(q=>q.id)).size,3148)
// Um candidato acima do limiar forte exige decisão editorial antes da publicação.
for(const [a,b,n,union] of candidates.slice(1))assert(n/union<.65,'Estrutura quase idêntica entre '+a+' e '+b)
save('docs/SEMELHANCA_092.csv',csv(candidates))
const report={counts,core,all:{entries:data.length-1,distinctPrompts:seen.size},exact,
 questions:inventory.length,similarPairs:candidates.length-1,externalReview:false}
save('reports/examples092.json',JSON.stringify(report,null,2)+'\n')
console.log(core,counts,'Pares para inspeção',report.similarPairs)
