import {general092} from '../src/general092.js'
import {general091} from '../src/general091.js'
import {strict as assert} from 'node:assert'
import {readFileSync, readdirSync, writeFileSync} from 'node:fs'
import {corpus,documentaryItems} from '../src/corpus.js'
import {additionalCorpus} from '../src/additional.js'
import {extraLinks} from '../src/extraLinks.js'
import {blueprints} from '../src/blueprints.js'

const norm=s=>s.normalize('NFC').toLowerCase().replace(/\s+/g,' ').trim()
export function deepen(catalog,base){
 const ids=catalog.modules.flatMap(m=>m.topics).map(t=>t.id)
 const topics=new Map(),bank=new Map(),prompts=new Set(),examples=new Set()
 for(const unit of Object.values(base)){
   prompts.add(norm(unit.transfer[0]))
   for(const c of unit.cards)examples.add(norm(c[2]))
 }
 const files=readdirSync('content/trilhas').sort()
 for(const ext of ['.txt','.extra']){
  for(const file of files.filter(f=>f.endsWith(ext))){
   const primary=ext==='.txt'
   for(const [n,line] of readFileSync('content/trilhas/'+file,'utf8').split(/\r?\n/).entries()){
    if(!line.trim())continue
    const [id,...fields]=line.split('|').map(s=>s.trim()),where=file+':'+(n+1)+' '+id
    assert(ids.includes(id)&&fields.length===(primary?14:8)&&fields.every(s=>s&&!/<\/script/i.test(s)),where+' registro inválido')
    if(primary){
     const [goal,lesson,a,b,c,d]=fields.splice(0,6)
     assert(!topics.has(id)&&norm(a)!==norm(c)&&norm(b)!==norm(d),where+' tópico ou exemplo repetido')
     topics.set(id,{id,goal,lesson,examples:[[a,b],[c,d]],source:file})
     examples.add(norm(a));examples.add(norm(c))
    }
    const [prompt,right,...rest]=fields,level=Number(rest.pop()),reason=rest.pop()
    const options=[right,...rest]
    assert(topics.has(id)&&Number.isInteger(level)&&level>=1&&level<=7,where+' tópico ausente ou nível inválido')
    assert(!prompts.has(norm(prompt)),where+' enunciado repetido')
    assert.equal(new Set(options.map(x=>x.normalize("NFC"))).size,5,where+' alternativas repetidas')
    prompts.add(norm(prompt))
    const key=id+(primary?'.Q1':'.X'+level)
    assert(!bank.has(key),where+' id de questão repetido')
    bank.set(key,{id:key,topicId:id,module:id.slice(0,7),objective:id+'.O1',family:id,revision:1,source:file,prompt,options,reason,level})
   }
  }
 }
 assert.equal(topics.size,ids.length,'Falta aprofundar '+ids.filter(id=>!topics.has(id)))
 for(const q of bank.values())assert(!examples.has(norm(q.prompt)),q.id+' repete um exercício')
 assert.deepEqual(blueprints.map(b=>b.name),catalog.boards.map(b=>b.name))
 assert.equal(new Set(blueprints.map(b=>b.id)).size,32)
 for(const b of blueprints)assert([2,4,5].includes(b.choices)&&b.penalty===Number(b.choices===2)&&b.reference&&new URL(b.url).protocol==='https:')
 const documentary=documentaryItems(readFileSync('content/trilhas/documental.banco','utf8'))
 const exams=additionalCorpus.map(d=>({...d,requirements:extraLinks[d.id]}))
 const extra=documentaryItems(readFileSync('content/trilhas/adicional.banco','utf8'),exams,'adicional.banco')
 for(const exam of exams){
   const subset=extra.filter(q=>q.corpusId===exam.id)
   assert.equal(subset.length,20,exam.id+' precisa de 20 casos')
   assert.equal(new Set(subset.map(q=>q.family)).size,20,exam.id+' repete uma família')
 }
 const reinforcement=documentaryItems(readFileSync('content/trilhas/reforco.banco','utf8'),[...corpus,...exams],'reforco.banco')
 for(const exam of [...corpus,...exams]){
   const more=reinforcement.filter(q=>q.corpusId===exam.id)
   assert.deepEqual(more.map(q=>q.id.split('.').at(-1)),['21','22'])
   assert.equal(new Set(more.map(q=>q.family)).size,2)
 }
 for(const q of [...documentary,...extra,...reinforcement]){
   assert(topics.has(q.topicId)&&!bank.has(q.id)&&!prompts.has(norm(q.prompt))&&!examples.has(norm(q.prompt)),q.id+' vínculo inválido ou repetido')
   prompts.add(norm(q.prompt))
 }
 const items=[...bank.values()].sort((a,b)=>a.id.localeCompare(b.id))
 assert.equal(new Set(items.map(q=>q.level)).size,7)
 writeFileSync('src/depthData.js','// Gerado a partir de content/trilhas/.\nexport const depthData = '+JSON.stringify(Object.fromEntries(ids.map(id=>[id,topics.get(id)])))+'\nexport const depthItems = '+JSON.stringify(items)+'\nexport const documentaryBank = '+JSON.stringify(documentary)+'\nexport const additionalBank = '+JSON.stringify(extra)+'\nexport const reinforcementBank = '+JSON.stringify(reinforcement)+'\n')
 console.log(topics.size,'aprofundamentos,',2*topics.size,'exemplos e',items.length+documentary.length+extra.length+reinforcement.length+general091.length+general092.length,'questões autorais de simulado (inclui general091 e general092)')
}
