import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {currentForms,modules,objectiveIds} from '../scripts/registry.mjs'
import {parseCase,readCases} from '../scripts/independent.mjs'
import {independentData} from '../src/independentData.js'
import {courseData} from '../src/courseData.js'
import {formats,plans,makeItem,assess,submit,fresh,replaySession,createSession} from '../src/engine.js'
import {serializeProgress,restoreItems} from '../src/progress.js'

const subset=readFileSync('docs/INVENTARIO_07.csv','utf8').trim().split('\n').slice(1)
 .map(s=>s.slice(1,-1).split('","')).filter(fields=>fields[12]==='5').map(fields=>fields[1])
const isNew=q=>q.itemId.includes('.I08.')
test('Cada módulo com cinco situações por caderno em 0.7 recebe quatro novos casos, sem alterar outras posições',()=>{
 assert.equal(subset.length,346)
 assert.deepEqual(Object.keys(independentData).sort(),subset.slice().sort())
 assert.deepEqual(independentData,readCases(courseData).bank)
 const all=new Set(),sections=new Set()
 for(const id of objectiveIds){
   const before=currentForms(id,undefined,'0.7.0'),after=currentForms(id)
   for(const [f,form] of after.entries()){
    assert.equal(form.code,before[f].code)
    const added=form.rows.filter(isNew)
    assert.deepEqual(added.map(q=>q.level),subset.includes(id)?[2,3]:[])
    for(const [i,q] of form.rows.entries()){
     const old=before[f].rows[i]
     if(!isNew(q)){assert.deepEqual(q,old);continue}
     assert.equal(old.level,q.level)
     assert.notEqual(q.prompt,old.prompt)
     assert.equal(q.objectiveId,id+'.P0'+q.section)
     assert.equal(q.code,form.code)
     assert(!/^(?:R\$ *)?[-−\d][\d.,]*$/.test(q.skill),q.itemId)
     assert(!all.has(q.stimulusId))
     all.add(q.stimulusId)
     assert(!sections.has(q.family))
     sections.add(q.family)
     assert.equal(q.errors.filter(Boolean).length,4)
    }
   }
 }
 assert.equal(all.size,1384)
})
test('Os 1.384 casos conservam chave e justificativa por opção nos três formatos',()=>{
 let count=0
 for(const id of subset){
   for(const raw of currentForms(id).flatMap(f=>f.rows).filter(isNew)){
    count++
    for(const seed of [1,2,17,312,978,2026]){
     for(const format of formats){
      const q=makeItem(raw,format,seed)
      assert.equal(q.right,raw.options[0])
      assert.equal(q.explanation,raw.explanation)
      if(q.proposal){
       const index=raw.options.indexOf(q.proposal)
       assert(index>=0)
       assert.equal(q.answer,index===0?0:1)
       if(index)assert.equal(q.errors[0],raw.errors[index])
      }else{
       assert.equal(q.options[q.answer],q.right)
       assert.deepEqual(q.errors,q.options.map(text=>raw.errors[raw.options.indexOf(text)]))
      }
     }
    }
   }
 }
 assert.equal(count,1384)
})
test('Todos os perfis recebem os dois casos por prova com os mesmos IDs apesar da mudança de tamanho',()=>{
 for(const id of subset){
  const expected=currentForms(id).map(f=>f.rows.filter(isNew).map(q=>q.itemId))
  for(const plan of Object.values(plans)){
    const pair=currentForms(id,plan)
    assert.deepEqual(pair.map(f=>f.rows.filter(isNew).map(q=>q.itemId)),expected)
    for(const form of pair){
     assert.equal(new Set(form.rows.map(q=>q.section)).size,5)
     assert.equal(new Set(form.rows.flatMap(q=>q.stimulusIds||[q.stimulusId])).size,7)
    }
  }
 }
})
test('Cópia 0.7 reabre a mesma prova A e segue para B na edição nova sem nova exposição à forma A',()=>{
 for(const [i,id] of subset.entries()){
  const s=fresh()
  s.studyMode='free'
  const school=Object.keys(plans)[i%5],format=formats[i%3]
  Object.assign(s.profile,{school,format})
  const a=s.sessions.exam=replaySession(s,modules,{module:id,school,engineVersion:2,mode:'exam',level:1,formCode:'AP6-A',format,seed:44,
     origin:{edition:'0.7.0',mode:'free',revision:null,focusId:null}})
  assert(!a.items.some(isNew))
  assert.deepEqual(a.items.map(q=>q.prompt),currentForms(id,plans[school],'0.7.0')[0].rows.map(q=>q.prompt))
  submit(s,a,modules)
  const b=s.sessions.exam=createSession(s,modules,id,'exam',1,'',143)
  assert.equal(b.formCode,'AP6-B')
  assert.equal(b.origin.edition,'0.9.1')
  assert.equal(b.items.filter(isNew).length,2)
  const cut=plans[school].length===3?16:24
  for(const q of b.items.slice(0,cut-1))b.answers[q.id]=q.answer
  assert.equal(assess(b).pass,false)
  b.answers[b.items[cut-1].id]=b.items[cut-1].answer
  assert.equal(assess(b).pass,true)
  submit(s,b,modules)
  const freshState=fresh()
  for(const attempt of JSON.parse(serializeProgress(s,modules)).history){
   const rebuilt=replaySession(freshState,modules,attempt)
   restoreItems(attempt,rebuilt,modules)
   assert.deepEqual(attempt.items,s.history[freshState.history.length].items)
   freshState.history.push(attempt)
  }
  assert.equal(createSession(s,modules,id,'exam',1,'',172).formCode,'classic')
 }
})
test('Validação de autoria barra entradas malformadas, comandos injetados e ausência de explicação',()=>{
 const original=readFileSync('content/provas/direito08.itens','utf8').split('\n')[0]
 const fields=original.split('|')
 assert.equal(parseCase(original,'exemplo').id,'D37.M01')
 for(const [index,bad] of [[1,'9'],[2,'</script>'],[3,fields[5].split('~')[0]],[5,'incorreta~'],[7,'sem separador'],[8,'A~A']]){
  assert.throws(()=>parseCase(fields.with(index,bad).join('|'),'exemplo'))
 }
})
