import {readdirSync, readFileSync, writeFileSync} from 'node:fs'
import {strict as assert} from 'node:assert'
import {portuguese} from '../src/portuguese.js'
import {math} from '../src/math.js'
import {reading} from '../src/reading.js'
import {writingLessons} from '../src/writing.js'

// Fonte editorial legível. A geração só valida e ordena os registros autorais.
export function compile(modules){
 const base={...portuguese,...math,...reading,...writingLessons}
 const pending=new Set(modules.filter(m=>!base[m.id]).map(m=>m.id))
 const data={}
 for(const file of readdirSync('content').filter(n=>n.endsWith('.txt')).sort()){
   let current
   for(const [i,raw] of readFileSync('content/'+file,'utf8').split(/\r?\n/).entries()){
     const line=raw.trim()
     if(!line)continue
     const field=line.split('|').map(x=>x.trim())
     const where=file+':'+(i+1)
     assert(field.every(x=>x&& !/<\/script/i.test(x)),where+' campo inválido')
     if(line.startsWith('@')){
       const id=field[0].slice(1)
       assert(field.length===2&&pending.delete(id)&&field[1].length>50,where+' módulo desconhecido, repetido ou sem introdução '+id)
       current=data[id]={source:file,intro:field[1],cards:[]}
     }else{
       assert(current&&field.length===5,where+' esperados cinco campos')
       current.cards.push(field)
     }
   }
 }
 for(const [id,{cards}] of Object.entries(data)){
   assert.equal(cards.length,5,id+' precisa de cinco partes')
   for(let i=0;i<5;i++)
     assert.equal(new Set(cards.map(c=>c[i].toLocaleLowerCase('pt-BR'))).size,5,id+' campo repetido '+(i+1))
 }
 assert.equal(pending.size,0,'Faltam '+[...pending].join(', '))
 const prompts=new Set()
 for(const file of readdirSync('content').filter(n=>n.endsWith('.casos')).sort()){
   for(const [i,line] of readFileSync('content/'+file,'utf8').split(/\r?\n/).entries()){
     if(!line.trim())continue
     const [id,...item]=line.split('|').map(x=>x.trim())
     const where=file+':'+(i+1)
     assert(data[id]&&!data[id].transfer,where+' caso sem módulo ou repetido '+id)
     assert(item.length===8&&item.every(x=>x&&!/<\/script/i.test(x)),where+' caso inválido')
     assert.equal(new Set(item.slice(1,6).map(x=>x.toLocaleLowerCase('pt-BR'))).size,5,where+' opções repetidas')
     assert(!prompts.has(item[0])&&!data[id].cards.some(c=>c[2]===item[0]),where+' enunciado repetido')
     prompts.add(item[0])
     data[id].caseSource=file
     data[id].transfer=item
   }
 }
 assert.equal(prompts.size,350,'Caso ausente em '+Object.keys(data).filter(id=>!data[id].transfer).join(', '))
 const previous=readFileSync('content/historico/D60.M01.05.txt','utf8').trim().split('|')
 assert.equal(previous.length,5)
 assert.equal(previous[0],data['D60.M01'].cards[2][0])
 data['D60.M01'].beforeEC142=previous
 const ordered=Object.fromEntries(modules.filter(m=>data[m.id]).map(m=>[m.id,data[m.id]]))
 writeFileSync('src/courseData.js','// Gerado a partir de content/.\nexport const courseData = '+JSON.stringify(ordered)+'\n')
 console.log(Object.keys(data).length,'aulas adicionais validadas')
 return ordered
}
