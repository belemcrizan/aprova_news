import assert from 'node:assert/strict'
import {readFileSync,readdirSync,writeFileSync} from 'node:fs'
import {assessmentCase} from '../src/independent.js'
import {auditForms} from '../src/forms.js'

const root='content/provas/'
const norm=s=>s.normalize('NFC').trim().replace(/\s+/g,' ')
const skeleton=s=>norm(s).toLowerCase().replace(/[0-9]+(?:[.,]\d+)*/g,'#')
export const sources=()=>readdirSync(root).filter(f=>/08(?:base)?\.itens$/.test(f)).sort()
export function parseCase(text,at){
 const fields=text.split('|').map(x=>x.trim())
 assert.equal(fields.length,9,at+' · campos')
 assert(fields.every(s=>s&&!/<\/script|\b(?:undefined|NaN)\b/i.test(s)),at+' · conteúdo')
 const [key,section,prompt,correct,solution,...reasons]=fields
 assert(/^D\d{2}\.M\d{2}\.[AB]$/.test(key)&&/^[1-5]$/.test(section),at+' · endereço')
 assert(prompt.length>=32&&solution.length>=15,at+' · comando ou solução curta')
 const pairs=reasons.map(s=>{
    const [label,why,...rest]=s.split('~').map(v=>v.trim())
    assert(label&&why?.length>=5&&!rest.length&&norm(why)!==norm(label),at+' · distrator '+s)
    return [label,why]
 })
 assert.equal(new Set([correct,...pairs.map(p=>p[0])].map(norm)).size,5,at+' · opções')
 return {id:key.slice(0,7),side:key.at(-1),entry:[Number(section),prompt,correct,solution,...pairs]}
}
export function readCases(data){
 const bank={},origins={},seen=new Map()
 for(const source of sources()){
   const level=source.endsWith('base.itens')?2:3
   const lines=readFileSync(root+source,'utf8').split(/\r?\n/)
   for(const [i,line] of lines.entries()){
     if(!line.trim())continue
     const at=source+'#L'+(i+1)
     const {id,side,entry}=parseCase(line,at)
     assert(Object.hasOwn(data,id),at+' · módulo')
     const slot=(bank[id]??={A:[],B:[]})[side]
     assert(!slot[level-2],at+' · ID repetido')
     const item=assessmentCase(id,'AP6-'+side,level,entry,data[id])
     const signature=skeleton(item.prompt)
     assert(!seen.has(signature),at+' · cenário repetido com '+seen.get(signature))
     seen.set(signature,at)
     slot[level-2]=entry
     origins[item.itemId]=at
   }
 }
 return {bank,origins}
}
export function compileCases(data,shared){
 const {bank}=readCases(data)
 const ids=Object.keys(shared).filter(id=>!['D08.M06','D14.M03'].includes(id)).sort()
 assert.equal(ids.length,346)
 assert.deepEqual(Object.keys(bank).sort(),ids,'Cobertura diferente do lote de módulos compostos')
 for(const id of ids){
   const pair=bank[id],group=data[id]
   const questions=[]
   for(const level of [2,3]){
     for(const side of ['A','B']){
       const entry=pair[side][level-2]
       assert(entry,id+' '+side+' L'+level+' ausente')
       questions.push(assessmentCase(id,'AP6-'+side,level,entry,group))
     }
     assert.notEqual(pair.A[level-2][0],pair.B[level-2][0],id+' · A e B precisam de diferentes seções em L'+level)
   }
   assert.equal(new Set(questions.map(q=>q.section)).size,4,id+' · cobrir quatro habilidades distintas')
   assert.equal(auditForms(questions).items,4)
 }
 writeFileSync('src/independentData.js','// Gerado por scripts/independent.mjs. Edite content/provas/*.itens.\nexport const independentData = '+JSON.stringify(bank)+'\n')
 console.log(ids.length+' módulos com '+ids.length*4+' casos autorais reservados em L2 e L3.')
}
