import test from 'node:test'
import assert from 'node:assert/strict'
import {modules} from '../scripts/registry.mjs'
import {lessonGoal,lessonPart} from '../src/sectionNames.js'

const numeric=/^(?:R\$ )?[−-]?\d+(?:[,/]\d+)?(?: litros)?$/u
const matching=Object.entries(modules).filter(([,m])=>m.sections.every(s=>numeric.test(s.title)))

test('Aula · a abertura e os títulos apresentam a tarefa, e a conclusão apresenta a resposta',()=>{
 const labels=new Set()
 const objectives=new Set()
 assert.equal(matching.length,23)
 for(const [id,m] of matching){
  assert.equal(m.sections.length,5)
  const goal=lessonGoal(id,m.objective)
  assert.notEqual(goal,m.objective)
  assert.doesNotMatch(goal,/Aplicar e distinguir|·|\d|undefined/)
  objectives.add(goal)
  for(const [i,section] of m.sections.entries()){
    const part=lessonPart(id,section,i)
    assert.equal(part.example,section.example)
    assert.equal(part.misconception,section.misconception)
    assert.equal(part.id,section.id)
    assert.notEqual(part.body,section.body)
    assert.ok(part.body.length>65,section.id)
    assert.match(part.solution,/\.$/)
    assert.ok(part.solution.split('. ').at(-1).includes(section.title),section.id+' — '+part.solution)
    assert.doesNotMatch(part.title,/\d|R\$|\|/)
    assert.ok(part.title.length>12&&part.title.length<68,part.title)
    labels.add(part.title)
  }
 }
 assert.equal(objectives.size,23)
 assert.equal(labels.size,115)
})

test('Aula · o texto de ensino fica separado do banco original, inclusive nos retornos à tela',()=>{
 for(const [id,m] of Object.entries(modules)){
  const revised=matching.some(([key])=>key===id)
  if(!revised)assert.equal(lessonGoal(id,m.objective),m.objective)
  for(const [i,section] of m.sections.entries()){
    const snapshot=structuredClone(section)
    const copy=lessonPart(id,section,i)
    if(!revised)assert.strictEqual(copy,section)
    assert.strictEqual(lessonPart(id,copy,i),copy)
    assert.deepEqual(section,snapshot)
  }
 }
 const updated={id:'D08.M07.P01',title:'Preço por unidade',body:'Texto atualizado.'}
 assert.strictEqual(lessonPart('D08.M07',updated,0),updated)
 assert.strictEqual(lessonPart('D08.M07',modules['D08.M07'].sections[0],1),modules['D08.M07'].sections[0])
})

test('Aula · o percurso explica a pergunta do exemplo e não um cálculo independente com o mesmo valor',()=>{
 const pick=(id,i)=>lessonPart(id,modules[id].sections[i],i)
 const price=pick('D08.M07',0)
 assert.match(price.title,/preço unitário/)
 assert.match(price.solution,/8 ÷ 4 = 2.*6 × 2 = R\$ 12/)
 const time=pick('D08.M07',1)
 assert.match(time.solution,/3 × 8 = 24.*24 ÷ 4 = 6 dias/)
 const gdp=pick('D53.M04',0)
 assert.match(gdp.title,/PIB/)
 assert.match(gdp.solution,/30 − 40 = −10.*260 − 10 = 250 bilhões/)
 const priceIndex=pick('D53.M04',2)
 assert.match(priceIndex.solution,/120 ÷ 100 = 1,20.*240 ÷ 1,20 = 200/)
 assert.match(pick('D54.M05',4).solution,/900 − 400 = 500.*650 − 500 = R\$ 150/)
})
