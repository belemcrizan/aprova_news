// Triagem da edição vigente. A auditoria de 0.7 continua reproduzível isoladamente.
import {readFileSync,writeFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {currentForms,objectiveIds,modules} from './registry.mjs'
import {courseData} from '../src/courseData.js'
import {readCases} from './independent.mjs'
import {auditForms} from '../src/forms.js'
import {depthData,depthItems,documentaryBank,additionalBank,reinforcementBank} from '../src/depthData.js'
import {memoryDeck} from '../src/memory.js'

const {bank,origins}=readCases(courseData)
const rows=[['id','rev','familia','secao','nivel','forma','fonte','alertas','revisao_externa','origem','estimulo','prioridade_de_leitura']]
const records=[['modulo','capacidade_AB','casos_novos','objetivos_novos_distintos','situacoes_recorrentes_por_forma','avaliacao_de_diversidade','contextos_por_forma','faltam_para_16','faltam_para_24']]
const norm=s=>s.normalize('NFC').toLowerCase().replace(/[\s.!?…]+/g,' ').trim()
const prior=new Set()
const remember=s=>{if(s)prior.add(norm(s))}
const seen=new Set()
const tally={}
const nitems=Object.keys(bank).length*4
const csv=table=>table.map(line=>line.map(x=>'"'+String(x).replaceAll('"','""')+'"').join(',')).join('\n')+'\n'
function report(name,table){
 const path='docs/'+name+'_08.csv'
 if(process.argv.includes('--check'))assert.ok(readFileSync(path,'utf8')===csv(table),'Inventário desatualizado em '+path)
 else writeFileSync(path,csv(table))
}
for(const q of [...depthItems,...documentaryBank,...additionalBank,...reinforcementBank])remember(q.prompt)
for(const card of memoryDeck(depthData).values())remember(card.front)
for(const t of Object.values(depthData))for(const [prompt] of t.examples)remember(prompt)
for(const id of objectiveIds){
 const group=modules[id]
 for(const q of currentForms(id,undefined,'0.7.0').flatMap(f=>f.rows))remember(q.prompt)
 for(const section of group.sections)remember(section.example)
 remember(group.transfer?.prompt)
 for(let level=1;level<=7;level++)for(let j=0;j<5;j++){
   for(const type of ['practice','recovery','exam']){
     const q=group.make(level,j,37,type)
     remember(group.currentTraining(q).prompt)
   }
 }
}
function number(v){
 const s=v.trim().replaceAll('−','-')
 const m=/^(-?\d+(?:,\d+)?)(%|\/[1-9]\d*)?$/.exec(s)
 if(!m)return s
 return Number(m[1].replace(',','.'))/(m[2]==='%'?100:m[2]?Number(m[2].slice(1)):1)
}
let contexts=0,shared=0
for(const id of objectiveIds){
 const forms=currentForms(id),all=forms.flatMap(f=>f.rows)
 const additions=all.filter(q=>q.source==='reserva08')
 assert.equal(additions.length,bank[id]?4:0,id)
 assert.equal(auditForms(all).items,84)
 const distinct=new Set(additions.map(q=>q.section)).size
 const repeated=forms.map(f=>new Set(f.rows.flatMap(q=>q.stimulusIds||[])).size)
 assert.deepEqual(repeated,bank[id]?[5,5]:[0,0])
 if(bank[id])shared++
 const contextsPerForm=bank[id]?repeated[0]+additions.length/2:null
 const remaining=goal=>contextsPerForm===null?'':Math.max(0,goal-contextsPerForm)
 records.push([id,84,additions.length,distinct,repeated[0],bank[id]?'ampliar':'outro banco',contextsPerForm??'',remaining(16),remaining(24)])
 for(const q of additions){
   const key=norm(q.prompt),at=origins[q.itemId]
   assert(!prior.has(key)&&!seen.has(key),at+' · enunciado reutilizado')
   seen.add(key)
   assert.equal(new Set(q.options.map(number)).size,5,at+' · equivalência numérica')
   assert(q.errors.every((x,i)=>i===q.answer||!!x)&&at)
   const alerts=[]
   if(!q.prompt.endsWith('?'))alerts.push('comando')
   if(/\b(sempre|nunca|exceto|incorreta|exclusivamente)\b/i.test(q.prompt))alerts.push('ênfase')
   if(q.prompt.length>350)alerts.push('extensão')
   if(new Set(q.errors.slice(1)).size<4)alerts.push('justificativa')
   if(q.options.some(x=>x.length>105))alerts.push('opção longa')
   for(const alert of alerts)tally[alert]=(tally[alert]||0)+1
   rows.push([q.itemId,q.revision,q.family,q.section,q.level,q.code.at(-1),at,alerts.join(' '),'pendente','autoral genérico',q.stimulusId,alerts.length?'conferir comando':'revisão regular'])
 }
 contexts+=all.length
}
assert.equal(seen.size,nitems)
assert.equal(shared,346)
assert.equal(contexts,30156)
report('CASOS',rows)
report('DIVERSIDADE',records)
console.log(JSON.stringify({modules:objectiveIds.length,expanded:shared,items:seen.size,capacity:contexts,feedback:seen.size*5,alerts:tally}))
