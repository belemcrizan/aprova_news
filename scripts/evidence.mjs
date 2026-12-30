import assert from 'node:assert/strict'
import {readdirSync,readFileSync,writeFileSync} from 'node:fs'
import {formModules,auditForms} from '../src/forms.js'
import {evidenceForm} from '../src/evidence.js'

// Conferir as reservas completas mesmo quando a matriz utiliza somente parte dos itens.
const norm=s=>s.normalize('NFC').toLowerCase().replace(/[\s.!?…]+/g,' ').trim()
export function readPairs(data){
 const pending=new Set(Object.keys(data).filter(id=>!formModules.includes(id)))
 const entries={}
 for(const source of readdirSync('content/provas').filter(s=>s.endsWith('.pares')).sort()){
   const lines=readFileSync('content/provas/'+source,'utf8').split(/\r?\n/)
   for(const [i,line] of lines.entries()){
     if(!line.trim())continue
     const [id,...fields]=line.split('|').map(s=>s.trim())
     const where=source+':'+(i+1)+' '+id
     assert(pending.delete(id),where+' ID inválido ou repetido')
     assert.equal(fields.length,10,where+' precisa de cinco pares')
     const seen=new Set(data[id].cards.flatMap(c=>c.slice(1)).concat(data[id].transfer[0]).map(norm))
     const rows=fields.map(field=>{
       const parts=field.split('~').map(x=>x.trim())
       assert(parts.length<=2&&parts.every(p=>p&&!/<\/script/i.test(p)),where+' situação inválida')
       const value=norm(parts[0])
       assert(value&&!seen.has(value),where+' situação repetida: '+value)
       seen.add(value)
       return parts
     })
     const material={source,pairs:Array.from({length:5},(_,i)=>rows.slice(2*i,2*i+2))}
     const plan=[8,8,10,6,4,4,2]
     const forms=[[],[{mode:'exam',module:id,formCode:'AP6-A'}]].map(history=>evidenceForm(id,data[id],material,history,plan))
     auditForms(forms.flatMap(f=>f.rows))
     entries[id]=material
   }
 }
 return {entries,pending}
}
export function compileEvidence(data){
 const {entries,pending}=readPairs(data)
 assert.equal(pending.size,0,'Falta reserva para '+[...pending].join(', '))
 writeFileSync('src/evidenceData.js','// Gerado por scripts/evidence.mjs a partir de content/provas/.\nexport const evidenceData = '+JSON.stringify(entries)+'\n')
 console.log(Object.keys(entries).length+' módulos com duas colunas de situações reservadas')
}
