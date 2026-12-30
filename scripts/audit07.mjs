// Ledger automático. Gere --full para investigar por ID, sem incluir dados de alunos.
import assert from 'node:assert/strict'
import {readFileSync,writeFileSync} from 'node:fs'
import {catalog} from '../src/catalog.js'
import {depthItems,documentaryBank,additionalBank,reinforcementBank,depthData} from '../src/depthData.js'
import {memoryDeck} from '../src/memory.js'
import {modules,objectiveIds,currentForms,formsOf} from './registry.mjs'
const check=process.argv.includes('--check')
const csv=rows=>rows.map(row=>row.map(s=>'"'+String(s??'').replaceAll('"','""')+'"').join(',')).join('\n')+'\n'
function publish(file,rows){
 if(check)assert.ok(readFileSync(file,'utf8')===csv(rows),'Atualize '+file+' com npm run coverage.')
 else writeFileSync(file,csv(rows))
}
const simple=x=>x.normalize('NFC').trim().toLowerCase().replace(/\s+/g,' ')
function canonical(x){
 const v=x.normalize('NFC').trim().replaceAll('−','-').replace(/\s+/g,' ')
 // Preserve caixa na ortografia e pares ordenados com separador espaçado.
 if(v.includes(' / '))return v
 // Apenas valores puros, na notação decimal do português.
 const parts=v.match(/^(-?(?:\d{1,3}(?:\.\d{3})+|\d+)(?:,\d+)?)\s*(%|\/\s*\d+)?$/)
 if(!parts)return v
 const n=Number(parts[1].replaceAll('.','').replace(',','.'))
 const denom=parts[2]==='%'?100:parts[2]?Number(parts[2].slice(1)):1
 return denom?String(n/denom):v
}
const patterns={longo:q=>q.prompt.length>600,
 absoluto:q=>/\b(?:nunca|sempre|jamais|exclusivamente)\b/i.test(q.prompt),
 negativo:q=>/\b(?:exceto|incorret[ao]s?)\b/i.test(q.prompt),
 extensao:q=>Math.max(...q.options.map(s=>s.length))>Math.max(100,4*Math.min(...q.options.map(s=>s.length))),
 equivalente:q=>new Set(q.options.map(canonical)).size<q.options.length}
const seen=new Map(),skeletons=new Map(),ids=new Set()
const summary=[['modulo','objetivos','secao_aula','niveis','amostras_treino','treino_reformulado','formas','itens','enunciado_alterado','situacoes_recorrentes','triagem','revisao_docente']]
const detailed=[['id','banco','versao','fonte','nivel','objetivo','estímulos','enunciado_novo','justificativas_dos_erros','alertas','parecido_com','humana']]
const warnings=[detailed[0]],mocks=[['id','grupo','familia','nivel','fonte','origem','justificativas','alertas','humana']]
const counts={}
const codes=['longo','absoluto','negativo','extensao','equivalente','igual','esqueleto']
const masks=[['modulo','prefixo','ids_do_lote','alertas_por_posicao','revisao_humana']]
const groups=new Map()
function record(id,bank,flags){
 if(bank==='simulado')return
 const cut=id.lastIndexOf('.')+1
 const prefix=id.slice(0,cut)
 if(!groups.has(prefix))groups.set(prefix,[])
 const mask=flags.map(key=>'LANTVIE'[codes.indexOf(key)]).join('')||'-'
 groups.get(prefix).push([id.slice(cut),mask])
}
let transfers=0,samples=0,revised=0,changes=0,shared=0
function inspect(q,id,bank,level,changed,stimuli){
 assert(!ids.has(id)&&id,id)
 ids.add(id)
 const key=simple(q.prompt),skeleton=key.replace(/\d+(?:[.,]\d+)*/g,'#')
 assert(key&&q.options.length===5&&Number.isInteger(q.answer)&&q.options[q.answer]&&q.explanation,id)
 assert(!/\b(?:undefined|NaN)\b/.test(q.prompt+' '+q.explanation),id)
 const flags=Object.entries(patterns).filter(([,test])=>test(q)).map(([code])=>code)
 const previous=seen.get(key)||skeletons.get(skeleton)||''
 if(bank!=='treino'){
  if(seen.has(key))flags.push('igual')
  else if(previous)flags.push('esqueleto')
  seen.set(key,id)
  skeletons.set(skeleton,id)
 }
 const feedback=q.errors?.filter((x,i)=>x&&i!==q.answer).length||0
 if(bank==='reserva'||q.source==='reforco.banco')assert.equal(feedback,4,id)
 if(['src/measures.js','src/centerCases.js','reforco.banco'].includes(q.source))assert(!flags.some(x=>['igual','equivalente'].includes(x)),id)
 for(const flag of flags)counts[flag]=(counts[flag]||0)+1
 const row=[id,bank,q.revision||1,q.source,level,q.objectiveId||q.objective||q.skill,stimuli,changed,feedback,flags.join(' '),previous,'pendente']
 record(id,bank,flags)
 detailed.push(row)
 if(flags.length)warnings.push(row)
 return flags
}
for(const id of objectiveIds){
 const group=modules[id],prior=formsOf(id).flatMap(f=>f.rows),forms=currentForms(id,undefined,'0.7.0'),rows=forms.flatMap(f=>f.rows)
 const start=warnings.length
 let modified=0,training=0
 const stimuli=new Set()
 rows.forEach((q,i)=>{
   const change=Number(prior[i].prompt!==q.prompt)
   modified+=change
   const cases=q.stimulusIds||[q.stimulusId||q.itemId]
   cases.forEach(k=>stimuli.add(k))
   inspect(q,q.itemId,'reserva',q.level,change,cases.join(' '))
 })
 assert([10,84].includes(stimuli.size),id)
 shared+=Number(stimuli.size===10)
 changes+=modified
 for(let level=1;level<=7;level++){
  for(let j=0;j<5;j++){
   const base=group.make(level,j,37,'practice'),q=group.currentTraining(base)
   const change=Number(base.prompt!==q.prompt)
   training+=change
   samples++
   inspect(q,id+'.T.L'+level+'.'+(j+1),'treino',level,change,'')
  }
 }
 if(group.transfer){
  inspect(group.transfer,id+'.C01','transferencia',3,0,'')
  transfers++
 }
 revised+=training
 summary.push([id,catalog.modules.find(m=>m.id===id).topics.map(t=>t.id).join(' '),group.sections.length,7,35,training,forms.map(f=>f.code).join(' '),rows.length,modified,stimuli.size===10?10:0,warnings.length-start,'pendente'])
}
for(const q of [...depthItems,...documentaryBank,...additionalBank,...reinforcementBank]){
 const flags=inspect({...q,answer:0,explanation:q.reason,errors:['',...q.distractions||[]]},q.id,'simulado',q.level,Number(q.source==='reforco.banco'),q.family)
 mocks.push([q.id,q.corpusId||'geral',q.family,q.level,q.source,'autoral',q.distractions?.length||0,flags.join(' '),'pendente'])
}
assert.equal(shared,346)
assert.equal(mocks.length,911)
assert.equal(transfers,350)
assert.equal(ids.size,359*(84+35)+910+transfers)
const buckets=new Map()
for(const [prefix,rows] of groups){
 const module=prefix.slice(0,7)
 if(!buckets.has(module))buckets.set(module,[])
 const suffix=rows.map(([s])=>s)
 const range=suffix.every((s,i)=>/^\d+$/.test(s)&&s===String(i+Number(suffix[0])).padStart(suffix[0].length,'0'))
 const indices=range&&suffix.length>1?suffix[0]+'-'+suffix.at(-1):suffix.join(' ')
 buckets.get(module).push([prefix.slice(7),indices,rows.map(([,mask])=>mask).join(' ')])
}
for(const [module,bucket] of buckets){
 masks.push([module,...[0,1,2].map(i=>bucket.map(row=>row[i]).join('|')),'pendente'])
}
publish('docs/ALERTAS_07.csv',masks)
publish('docs/REVISAO_07.csv',summary)
publish('docs/ITENS_07.csv',mocks)
if(process.argv.includes('--full')){
 writeFileSync('reports/itens-completos.csv',csv(detailed))
 writeFileSync('reports/triagem.csv',csv(warnings))
}
console.log({transfers,samples,revised,changes,shared,total:ids.size,warnings:warnings.length-1,counts,cards:memoryDeck(depthData).size})
