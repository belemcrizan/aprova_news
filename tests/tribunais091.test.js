// Rode node tests/tribunais091.test.js --atualizar após uma revisão de conteúdo.
import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync,writeFileSync} from 'node:fs'
import {catalog} from '../src/catalog.js'
import {expandCourts,tribunalUI,courtSelection} from '../src/tribunais.js'
import {adminCases} from '../src/courtAdmin091.js'
import {extraCourts} from '../src/courtExtras091.js'
import {stfCases} from '../src/courtSTF091.js'
import {tstCases} from '../src/courtTST091.js'

const courts=expandCourts(id=>[...adminCases(id),...extraCourts(id),...tstCases(id),...stfCases(id)])
const norm=s=>s.normalize('NFC').toLowerCase().replace(/\d+(?:[.,]\d+)*/g,'#').replace(/[^\p{L}#]/gu,'')
const write=(name,rows)=>{
 const url=new URL('../docs/'+name+'_091.csv',import.meta.url)
 const csv=rows.map(row=>row.map(x=>'"'+String(x).replaceAll('"','""')+'"').join(',')).join('\n')+'\n'
 if(process.argv.includes('--atualizar'))writeFileSync(url,csv)
 assert.equal(readFileSync(url,'utf8')===csv,true,'Revisar '+name+' e regerar depois da conferência')
}

test('Tribunais 091 · programa, quantidade exclusiva de casos, justificativas e eixos de cada recorte',()=>{
 const topics=new Map(catalog.modules.flatMap(m=>m.topics.map(t=>[t.id,t.title])))
 const metadata=[['edicao','ano','banca','cargo','escolaridade_na_edicao','fonte','consulta','estrutura_de_referencia','documentos_e_retificacoes','direitos','itens_autorais','legado','novos','meta','faltam','simulado_parcial','formas_integrais_validadas','revisao','lacunas']]
 const coverage=[['edicao','grupo','exigencia_recortada','habilidade_curricular','localizador','fonte','fundamento','ids_autorais','itens','alternativas_com_motivo','niveis','estado','versao_historica']]
 const optional={TJSP25:'Bloco III',TRF324:'Conhecimentos gerais, p. 22',TRT225:'Anexo II, p. 40',TST17:'Conhecimentos básicos, p. 11',STF13:'Conhecimentos básicos, p. 32',TJDFT22:'Conhecimentos específicos, p. 53',CPNUJE24:'Cargo 19, p. 65',STJ24:'Cargo 1, p. 44'}
 const ids=new Set(),stems=new Set()
 for(const e of courts){
  assert.ok(e.bank.length>=150,e.id)
  assert.equal(e.bank.filter(q=>q.section==='P').length,35)
  assert.equal(e.bank.filter(q=>q.section==='A'||q.section==='B').length,15)
  assert.equal(e.byId.size,e.bank.length)
  metadata.push([e.id,e.year,e.board,e.role,e.school,e.docs[0][1],'2026-12-30',e.exam,e.docs.slice(1).map(d=>d.join(' · ')).join(' / '),'Autoria local. Documentos externos por link, sem licença presumida de reprodução.',e.bank.length,7,e.bank.length-7,150,Math.max(0,150-e.bank.length),'seleção de estudo com entrega final',0,'jurídica, pedagógica e psicométrica pendentes',e.gap])
  for(const q of e.bank){
   assert.ok(q.id.startsWith(e.id+'.')&&!ids.has(q.id),q.id)
   assert.ok(!stems.has(norm(q.prompt)),q.id+' '+q.prompt)
   ids.add(q.id);stems.add(norm(q.prompt))
   assert.ok(topics.has(q.topic),q.id+' '+q.topic)
   assert.ok(Number.isInteger(q.level)&&q.level>=1&&q.level<=7,q.id)
   assert.ok(q.options[q.answer]&&Number.isInteger(q.answer),q.id)
   assert.equal(q.options.length,e.items[0].options.length,q.id)
   if(q.options.length===2)assert.deepEqual(q.options.map(x=>x[0]),['Certo','Errado'])
   assert.equal(new Set(q.options.map(x=>x[0])).size,q.options.length,q.id)
   assert.equal(new Set(q.options.map(x=>x[1])).size,q.options.length,q.id)
   assert.ok(q.options.every(([label,motive])=>String(label).trim()&&motive?.trim()),q.id)
   if(!e.items.some(x=>x.id===q.id))assert.ok(q.example&&q.tip&&q.subject,q.id)
  }
  for(const key of new Set(e.bank.map(q=>q.section+'|'+q.topic))){
   const [section,topic]=key.split('|'),list=e.bank.filter(q=>q.section===section&&q.topic===topic)
   const unit=section==='A'?e.units[0]:section==='B'?e.units[1]:null
   const ref=unit?e.program:section==='P'?e.languageSource:optional[e.id]
   coverage.push([e.id,list[0].subject,unit?.name||topics.get(topic),topic,ref,e.docs[0][1],unit?[unit.source,unit.articles,unit.url].join(' · '):'exercício autoral',list.map(q=>q.id).join(' '),list.length,list.reduce((n,q)=>n+q.options.length,0),list.map(q=>q.level).join(' '),'parcial',unit?'texto consolidado consultado em 30/12/2026, confronto histórico pendente':'sem reprodução de caderno oficial'])
  }
 }
 write('TRIBUNAIS',metadata)
 write('COBERTURA_EDITAIS',coverage)
})

test('Tribunais 091 · sem repetição silenciosa, vazamento na seleção ou inclusão de questões de outro tribunal',()=>{
 for(const e of courts){
  const ids=courtSelection(e,[],{size:10}).ids
  const h={edition:e.id,ids,answers:ids.map((id,i)=>i?e.byId.get(id).answer:null),marked:[ids[1]]}
  h.answers[2]=(h.answers[2]+1)%e.byId.get(ids[2]).options.length
  const pick=seen=>courtSelection(e,[h],{seen,size:e.bank.length})
  assert.deepEqual(pick('wrong').ids,[ids[2]])
  assert.deepEqual(pick('blank').ids,[ids[0]])
  assert.deepEqual(pick('marked').ids,[ids[1]])
  assert.equal(pick('fresh').total,e.bank.length-10)
  assert.equal(pick('all').repeats,10)
  assert.equal(pick('fresh').repeats,0)
  const first=courtSelection(e,[],{kind:'Língua Portuguesa',level:'1'})
  assert.ok(first.ids.every(id=>e.byId.get(id).subject==='Língua Portuguesa'&&e.byId.get(id).level===1))
 }
})

test('Tribunais 091 · restauração de históricos, simulados e treinos validados sem confiar em gabarito importado',()=>{
 const validate=tribunalUI({}).validate
 const e=courts[0],ids=e.bank.slice(0,5).map(q=>q.id)
 const s={version:2,pos:0,choice:null,ids,mode:'mock',answers:[null,1,4,3,null],marked:[ids[2]],started:5,finished:0}
 const active=patch=>({courtTraining:{[e.id]:{...s,...patch}}})
 validate(active({}))
 validate(active({mode:'training',answers:[1],choice:1}))
 for(const patch of [{score:1},{answers:[]},{mode:'exam'},{ids:ids.map(()=>ids[0])},{marked:[ids[2],ids[2]]},{pos:5},{finished:7},{started:-2},{ids:[courts[1].items[1].id,...ids.slice(1)]}]){
   assert.throws(()=>validate(active(patch)))
 }
 const h={edition:e.id,ids,answers:s.answers,marked:s.marked,started:5,finished:8,mode:'mock'}
 const done=patch=>({...active({pos:ids.length,finished:8}),courtHistory:[{...h,...patch}]})
 validate(done({}))
 for(const patch of [{finished:1},{edition:'TJDFT22'},{ids:[]},{marked:[ids[1],ids[1]]},{answers:[1,1,1,1,1]},{grade:100}])assert.throws(()=>validate(done(patch)))
})
