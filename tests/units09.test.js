// Para regerar a planilha depois de uma revisão, execute
// node tests/units09.test.js --atualizar na raiz com o catálogo compilado.
import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync,writeFileSync} from 'node:fs'
import {units09} from '../src/units09.js'
import {catalog} from '../src/catalog.js'
import {currentForms,objectiveIds} from '../scripts/registry.mjs'
import {newCycle,reverseEvidence,reverseKey,reverseStep} from '../src/reverse09.js'
import {depthData,depthItems,documentaryBank,additionalBank,reinforcementBank} from '../src/depthData.js'

const units=Object.values(units09)
const questions=units.flatMap(u=>u.questions)
const norm=s=>s.normalize('NFC').toLowerCase().replace(/\d+(?:[.,]\d+)*/g,'#').replace(/[^\p{L}#]+/gu,' ').trim()
const words=s=>s.trim().split(/\s+/).length
const mocks=[...depthItems,...documentaryBank,...additionalBank,...reinforcementBank]

test('Reverso · o inventário distingue os 60 pilotos dos demais tópicos da matriz',()=>{
 const rows=[['eixo','disciplina','modulo','topico','exemplos_anteriores_do_topico','estado_do_par','titulo_do_card','palavras_do_card',
 'passos','exemplo_autoral','pergunta_inicial','aplicacao','justificativas','proposta_escrita','referencias_do_card','parecer_externo']]
 const found=new Set()
 const disciplines=new Map(catalog.disciplines.map(d=>[d.id,d]))
 for(const m of catalog.modules){
   for(const t of m.topics){
     const entry=units09[m.id]
     const u=entry?.topic===t.id?entry:null
     const more=u?[u.title,words([u.concept,...u.steps,u.example,u.trap,u.tip].join(' ')),u.steps.length,1,
       reverseKey(u,'first'),reverseKey(u,'apply'),u.questions.reduce((n,q)=>n+q.why.length,0),
       Number(!!u.writing),u.sources?.join(' ')||'autoral sem fonte externa','pendente']:['','',0,0,'','',0,0,'','']
     rows.push([disciplines.get(m.discipline).axis,m.discipline,m.id,t.id,depthData[t.id].examples.length,
       u?'par disponível':'sem par próprio',...more])
     if(u){
       assert.equal(u.id,m.id)
       assert(!found.has(u.topic))
       found.add(u.topic)
     }
   }
 }
 assert.equal(rows.length-1,594)
 assert.equal(found.size,units.length)
 assert.equal(found.size,60)
 assert.deepEqual(new Set(units.map(u=>u.id.slice(0,3))),new Set(disciplines.keys()))
 const path=new URL('../docs/INVENTARIO_PEDAGOGICO_09.csv',import.meta.url)
 const csv=rows.map(row=>row.map(x=>'"'+String(x).replaceAll('"','""')+'"').join(',')).join('\n')+'\n'
 if(process.argv.includes('--atualizar'))writeFileSync(path,csv)
 assert.ok(readFileSync(path,'utf8')===csv,'Inventário desatualizado. Rode node tests/units09.test.js --atualizar')
})

test('Reverso · 60 caminhos de questão para explicação, parte focal, aplicação independente e fechamento',()=>{
 const seen=new Set()
 const writing=[]
 for(const u of units){
   assert.equal(u.questions.length,2)
   assert.equal(u.steps.length,3)
   const material=[u.title,u.concept,...u.steps,u.example,u.trap,u.tip]
   assert(material.every(x=>typeof x==='string'&&x.trim()))
   assert.equal(new Set(material).size,material.length)
   for(const source of u.sources||[])assert.equal(new URL(source).protocol,'https:')
   const discipline=Number(u.id.slice(1,3))
   if((discipline>=37&&discipline<=45)||[22,24,30,56,58,60].includes(discipline))assert(u.sources?.length,u.id)
   const cycle=newCycle(u,100)
   for(const side of ['first','apply']){
     const key=reverseKey(cycle,side)
     assert(!seen.has(key))
     seen.add(key)
   }
   cycle.first.pick=(u.questions[0].answer+1)%4
   reverseStep(cycle,u,'confirm',101)
   assert.equal(reverseEvidence(cycle,u,'first'),'Rever a escolha')
   reverseStep(cycle,u,'learn',102)
   assert.equal(cycle.topic,u.topic)
   assert.equal(cycle.phase,'learn')
   reverseStep(cycle,u,'apply',103)
   assert.equal(cycle.apply.pick,null)
   cycle.apply.pick=u.questions[1].answer
   reverseStep(cycle,u,'confirm',104)
   assert.equal(reverseEvidence(cycle,u,'apply'),'Acerto sem dica')
   reverseStep(cycle,u,'finish',105)
   if(u.writing){
     writing.push(u.id)
     assert.equal(cycle.phase,'write')
     assert(u.writing.task&&u.writing.criteria.length===3&&u.writing.model)
     assert.throws(()=>reverseStep(cycle,u,'finish',106))
     cycle.draft='Proposta escrita para o exercício.'
     reverseStep(cycle,u,'finish',107)
   }
   assert.equal(cycle.phase,'done')
 }
 assert.equal(seen.size,120)
 assert.deepEqual(writing,['D05.M01'])
})

test('Reverso · 120 comandos distintos, 480 motivos e nenhum enunciado igual à reserva ou aos simulados',()=>{
 const known=new Set(mocks.map(q=>norm(q.prompt)))
 for(const id of objectiveIds){
   for(const form of currentForms(id)){
     for(const q of form.rows)known.add(norm(q.prompt))
   }
 }
 const position=[0,0,0,0]
 const seen=new Set()
 for(const q of questions){
   const key=norm(q.prompt)
   assert(q.prompt.endsWith('?')&&key,q.prompt)
   assert(!seen.has(key)&&!known.has(key),q.prompt)
   seen.add(key)
   assert(Number.isInteger(q.answer)&&q.answer>=0&&q.answer<4)
   position[q.answer]++
   assert.equal(q.options.length,4)
   assert.equal(new Set(q.options).size,4)
   assert.equal(new Set(q.why).size,4)
   assert.equal(q.why.length,4)
   assert(q.options.every((o,i)=>o.trim()&&q.why[i].trim()&&o.trim()!==q.why[i].trim()))
 }
 assert.deepEqual(position,[30,30,30,30])
 assert.equal(seen.size,120)
})

test('Reverso · cálculos independentes e comparação com todas as opções apresentadas',()=>{
 const select=(id,i,want)=>{
   const q=units09[id].questions[i]
   assert.deepEqual(q.options.map(x=>x===want),q.options.map((x,j)=>j===q.answer),id+' · '+q.prompt)
 }
 const reais=n=>'R$ '+n.toLocaleString('pt-BR')
 const percent=n=>Math.round(n*100)+'%'
 const ratio=360/(1-.2)
 select('D08.M07',0,reais(80*1.25*.80))
 select('D08.M07',1,percent((ratio-360)/360))
 select('D09.M02',0,reais((50-6)/4))
 select('D12.M02',0,reais(Math.round(200*1.1**2)))
 select('D12.M02',1,percent((920-800)/(800*3)))
 const groups=new Set()
 for(const x of 'ABCD')for(const y of 'ABCD')if(x!==y)groups.add([x,y].sort().join(''))
 select('D13.M01',0,String(groups.size))
 const plates=[]
 for(const x of 'PQ')for(const y of 'PQRST')if(x!==y)plates.push(x+y)
 select('D13.M01',1,String(plates.length))
 select('D14.M02',0,(100-95)+' atendimentos')
 select('D16.M02',0,percent(36/30-1))
 select('D16.M02',1,percent(.12+.04))
 select('D18.M02',0,'+'+(60-15)+' m')
 select('D25.M01',0,(6*25000/100000).toLocaleString('pt-BR')+' km')
 select('D25.M01',1,'1 para '+(300000/2).toLocaleString('pt-BR'))
 select('D27.M03',0,String(150/5000*1000))
 select('D27.M03',1,(90/3000>200/10000?'Baixo':'Alto')+', com '+Math.max(90/3,200/10)+' por mil')
 const diff=100*4-30*12
 select('D49.M02',0,(diff>0?'Cabos':'Lâmpadas')+', em '+reais(Math.abs(diff)))
 select('D49.M02',1,(Math.floor(600/15)+1)+' peças')
 select('D53.M01',1,(140-60+30)+' caixas')
 select('D55.M01',0,reais((80-50)*5))
 select('D56.M03',1,'Admite-se empenho global de '+reais(8*750)+'.')
})
