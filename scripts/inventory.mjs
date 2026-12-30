// Inventário reproduzível de textos estáticos e reservas. Não estima proficiência.
import assert from 'node:assert/strict'
import {readFileSync,writeFileSync} from 'node:fs'
import {catalog} from '../src/catalog.js'
import {writingLessons} from '../src/writing.js'
import {modules,currentForms as formsOf} from './registry.mjs'
import {lessonPart} from '../src/sectionNames.js'
import {depthData,depthItems,documentaryBank,additionalBank,reinforcementBank} from '../src/depthData.js'
import {evidenceData} from '../src/evidenceData.js'
import {displayMath} from '../src/human.js'
import {formModules} from '../src/forms.js'

const path='docs/INVENTARIO_08.csv'
const list=[['disciplina','modulo','titulo','partes','partes_reescritas','exemplos_principais','aprofundamentos','exemplos_adicionais','simulados','banco','formas','tarefas_disponiveis','casos_compartilhados_por_forma','textos_verificados','textos_com_numeros','candidatos_formatacao','sinais_a_conferir','revisao_semantica_externa']]
const mocks=[...depthItems,...documentaryBank,...additionalBank,...reinforcementBank]
function texts(value){
 if(typeof value==='string')return value?[value]:[]
 if(Array.isArray(value))return value.flatMap(texts)
 if(typeof value==='object'&&value)return Object.values(value).flatMap(texts)
 return []
}
const redFlags=/\d\s*(?:[⋅*]|\s[.·]\s)\s*\d|\d [0-9]{1,2}\s*=/u
let tasks=0,parts=0,examples=0,updated=0,amount=0,candidates=0
for(const m of catalog.modules){
 const id=m.id,lesson=modules[id]??writingLessons[id]
 const sections=lesson.sections.map((x,i)=>lessonPart(id,x,i))
 const changed=sections.filter((s,i)=>s!==lesson.sections[i])
 const depth=m.topics.map(t=>depthData[t.id])
 const items=mocks.filter(q=>q.module===id)
 const forms=modules[id]?formsOf(id):[]
 const rows=forms.flatMap(f=>f.rows)
 const author=({"D08.M06":"measures.js","D14.M03":"centerCases.js"})[id]
 const shared=!author&&evidenceData[id]
 const bank=author?author:shared?shared.source+' + reserva08':formModules.includes(id)?'forms.js':!forms.length?'oficina':id==='D08.M01'?'placeForms.js':id.startsWith('D08.')?'calculationForms.js':'languageForms.js'
 const fields=texts([
  sections.map(s=>[s.title,s.body,s.example,s.solution,s.misconception]),
  depth.map(d=>[d.goal,d.lesson,d.examples]),
  items.map(q=>[q.prompt,q.options,q.reason,q.distractions]),
  rows.map(q=>[q.prompt,q.options,q.errors,q.explanation,q.hint])
 ])
 const numeric=fields.filter(v=>/\d/.test(v))
 const format=numeric.filter(v=>displayMath(v)!==v)
 const check=numeric.filter(v=>redFlags.test(displayMath(v)))
 const extra=depth.reduce((n,d)=>n+d.examples.length,0)
 const primary=sections.filter(s=>s.example&&s.solution).length
 list.push([m.discipline,id,m.title,sections.length,changed.length,primary,depth.length,extra,items.length,bank,
  forms.map(f=>f.code).join(' / '),rows.length,shared?shared.pairs.length:0,fields.length,numeric.length,format.length,check.length,'pendente'])
 tasks+=rows.length
 parts+=primary
 examples+=extra
 updated+=changed.length
 amount+=items.length
 candidates+=check.length
}
assert.equal(tasks,359*84)
assert.equal(examples+parts,2999)
assert.equal(list.length,365)
assert.equal(amount,910)
const quote=v=>'"'+String(v).replaceAll('"','""')+'"'
const output=list.map(row=>row.map(quote).join(',')).join('\n')+'\n'
if(process.argv.includes('--check'))assert.ok(readFileSync(path,'utf8')===output,'Inventário desatualizado. Execute npm run coverage.')
else writeFileSync(path,output)
console.log({modules:list.length-1,updated,parts,examples,amount,tasks,candidates})
