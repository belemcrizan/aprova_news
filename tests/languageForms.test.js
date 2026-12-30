import test from 'node:test'
import assert from 'node:assert/strict'
import {languageModules,languageForm} from '../src/languageForms.js'
import {auditForms} from '../src/forms.js'
import {reading} from '../src/reading.js'
import {portuguese} from '../src/portuguese.js'
import {depthData,depthItems} from '../src/depthData.js'
import {plans,formats,makeItem} from '../src/engine.js'

const lessons={...reading,...portuguese}
const cap=[8,8,10,6,4,4,2]
const history=id=>[{mode:'exam',module:id,formCode:'AP6-A'}]
const forms=(id,p)=>[languageForm(id,[],p),languageForm(id,history(id),p)]
const all=languageModules.flatMap(id=>forms(id,cap).flatMap(f=>f.rows))
test('Linguagens · estímulos próprios, dados completos e associação com seção e tópico',()=>{
 assert.deepEqual(Object.keys(lessons).sort(),[...languageModules].sort())
 assert.deepEqual(auditForms(all),{items:420,families:420})
 const outside=new Set([
  ...depthItems.map(q=>q.prompt),
  ...Object.values(depthData).flatMap(t=>t.examples.map(pair=>pair[0])),
  ...Object.values(lessons).flatMap(m=>m.sections.map(s=>s.example)),
  ...Object.values(lessons).flatMap(m=>Array.from({length:7},(_,i)=>
   Array.from({length:20},(_,n)=>m.make(i+1,n,717).prompt)).flat())
 ])
 for(const q of all){
   assert.ok(!outside.has(q.prompt),q.itemId)
   assert.equal(q.objective,lessons[q.module].sections[q.section-1].title)
   assert.ok(depthData[q.topicId]&&q.topicId.startsWith(q.module+'.T'))
   assert.equal(q.objectiveId,q.module+'.S0'+q.section)
   assert.equal(q.answer,0)
   assert.equal(q.bank,'exam')
   assert.equal(q.review,'pending')
   assert.equal(new Set(q.optionIds).size,5)
   assert.ok(q.levelReason&&q.operation&&q.source)
   assert.doesNotMatch(JSON.stringify(q),/undefined|\bNaN\b|<\/script/i)
   assert.ok(Array.from({length:8},(_,i)=>lessons[q.module].make(q.level,i,74).skill).includes(q.skill),q.itemId+' — '+q.skill)
   for(const format of formats)for(const seed of [2,103,476,911]){
     const item=makeItem(q,format,seed)
     assert.ok(item.options.every((x,i)=>i===item.answer||item.errors[i]))
     assert.equal(item.right,q.options[0])
     if(item.proposal)assert.equal(item.options[item.answer],item.proposal===item.right?'Certo':'Errado')
     else assert.equal(item.options[item.answer],q.options[0])
   }
 }
})

test('Linguagens · as duas formas cobrem todas as partes em cada escolaridade e esgotam de modo explícito',()=>{
 for(const id of languageModules){
  for(const plan of Object.values(plans)){
   const [a,b]=forms(id,plan)
   assert.deepEqual([a.code,b.code],['AP6-A','AP6-B'])
   for(const f of [a,b]){
    assert.deepEqual(plan.map((_,i)=>f.rows.filter(q=>q.level===i+1).length),plan)
    assert.equal(new Set(f.rows.map(q=>q.section)).size,lessons[id].sections.length)
    for(const q of f.rows)assert.deepEqual(q,all.find(x=>x.itemId===q.itemId))
   }
   assert.equal(languageForm(id,[...history(id),{mode:'exam',module:id,formCode:b.code}],plan),null)
   assert.deepEqual(languageForm(id,[{mode:'practice',module:id,formCode:a.code}],plan),a)
  }
  assert.throws(()=>languageForm(id,[],[9,7,4]))
  assert.throws(()=>languageForm(id,[],[]))
 }
 assert.equal(languageForm('D05.M01',[],cap),null)
})

test('Linguagens · conferências independentes de contagem, grafia, fichas, percursos e escopo',()=>{
 const find=(id,key,number)=>all.find(x=>x.module===id&&x.code==='AP6-'+key&&x.itemId.endsWith('.'+String(number).padStart(2,'0')))
 // O ponto interno de dra. não encerra a frase.
 assert.equal(find('D01.M01','A',27).options[0],'10 / 3 / 2')
 assert.equal(find('D01.M01','B',11).options[0],'tela')
 assert.equal(find('D01.M02','B',7).options[0],'hiato')
 assert.equal(find('D01.M02','A',11).options[0],'tritongo')
 assert.equal(find('D01.M03','B',2).options[0],'Curitiba')
 assert.equal(find('D01.M03','A',3).options[0].split(' / ')[0],'por que')
 for(const q of all.filter(q=>q.prompt.startsWith('Mapa em'))){
  const rows=q.prompt.split('\n').slice(1,4).map(x=>x.split(' — ')[1].split(', '))
  assert.ok(rows.every(r=>r.length===3))
  assert.equal(new Set(rows.flat()).size,9)
  if(!q.prompt.includes('Parta de'))continue
  const path=q.prompt.split('instrução — ')[1].split('.')[0].split(', ')
  let x=1,y=1
  const points=path.map(direction=>{
    if(direction==='norte')y--
    if(direction==='sul')y++
    if(direction==='leste')x++
    if(direction==='oeste')x--
    assert.ok(rows[y]?.[x])
    return rows[y][x]
  })
  const selected=q.prompt.split('após os passos ')[1]?.split(', nessa')[0].split(', ').map(i=>points[i-1])||[points.at(-1)]
  assert.equal(q.options[0],selected.join(' / '))
 }
 assert.equal(find('D02.M02','A',5).options[0],'queda de bandejas da primeira para a segunda semana')
})
