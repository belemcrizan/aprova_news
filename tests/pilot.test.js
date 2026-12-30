import test from 'node:test'
import assert from 'node:assert/strict'
import {math} from '../src/math.js'
import {assess,createSession,formats,fresh,passed,plans,replaySession,submit,unlocked} from '../src/engine.js'

const moduleId='D08.M01'
const next='D08.M02'
function profile(school='Médio',format=formats[0]){
 const s=fresh()
 Object.assign(s.profile,{school,format})
 s.studied[moduleId]=1
 s.studied[next]=1
 return s
}
function attempt(state,seed=33,mode='exam',level=1,skill='',id=moduleId){
 const s=createSession(state,math,id,mode,level,skill,seed)
 state.sessions[mode]=s
 return s
}
function answer(s,n=s.items.length){
 for(const item of s.items.slice(0,n))s.answers[item.id]=item.answer
}
function sameForm(a,b){
 assert.deepEqual(a.critical,b.critical)
 const strip=s=>s.items.map(({id,...rest})=>rest)
 assert.deepEqual(strip(a),strip(b))
}

test('A matriz de numeração identifica objetivos e protege o corte exato nos cinco perfis e nos três formatos',()=>{
 for(const school of Object.keys(plans))for(const format of formats){
   const state=profile(school,format)
   const s=attempt(state)
   const fundamental=plans[school].length===3
   const minimum=fundamental?16:24
   assert.equal(s.engineVersion,2)
   assert.ok(s.items.every(q=>q.bank==='exam'&&q.section>=1&&q.section<=6&&q.objectiveId.startsWith(moduleId+'.T01.')))
   assert.equal(assess(s).objectives.length,fundamental?7:8)
   answer(s,minimum-1)
   assert.equal(assess(s).pass,false)
   answer(s,minimum)
   const report=assess(s)
   assert.equal(report.pass,true)
   assert.equal(report.checks.length,fundamental?0:1)
   assert.equal(report.objectives.reduce((n,x)=>n+x.ok,0),minimum)
   assert.equal(report.objectives.reduce((n,x)=>n+x.n,0),s.items.length)
   if(!fundamental){
     const evidence=s.items.filter(q=>q.criticalSkill)
     assert.equal(evidence.length,5)
     assert.equal(new Set(evidence.map(q=>q.family)).size,5)
   }
   sameForm(s,replaySession(state,math,s))
 }
})

test('O resultado de 28/30 não compensa 3/5 no valor posicional. Com 4/5 a pessoa pode avançar',()=>{
 const state=profile()
 const s=attempt(state)
 answer(s)
 const [a,b]=s.items.filter(q=>q.criticalSkill)
 delete s.answers[a.id]
 delete s.answers[b.id]
 assert.deepEqual(assess(s).checks,[{skill:'Composição e valor posicional',ok:3,n:5}])
 assert.equal(assess(s).ok,28)
 assert.equal(assess(s).pass,false)
 s.answers[a.id]=a.answer
 assert.equal(assess(s).checks[0].ok,4)
 assert.equal(assess(s).pass,true)
 b.void=true
 assert.throws(()=>submit(state,s,math),/válidos suficientes/)
 assert.equal(state.history.length,0)
 assert.equal(s.finished,null)
 assert.equal(unlocked(state,next,math),false)
})

test('Objetivos ausentes e metadados incompatíveis impedem uma decisão definitiva',()=>{
 const state=profile()
 const s=attempt(state)
 answer(s)
 for(const change of [
   x=>x.critical=[],
   x=>x.items[0].section=4,
   x=>x.items[0].bank='practice',
   x=>x.items[0].objectiveId='inválido',
   x=>x.items.filter(q=>q.skill==='Ordem entre negativos').forEach(q=>q.void=true),
   x=>x.items.filter(q=>q.level===5).forEach(q=>q.void=true)
 ]){
   const changed=structuredClone(s)
   change(changed)
   assert.throws(()=>submit(state,changed,math))
   assert.equal(state.history.length,0)
 }
 assert.throws(()=>replaySession(state,math,{...s,engineVersion:987}),/Versão/)
})

test('A aula seguinte usa a distribuição do objetivo atual, preservando o histórico e a tentativa em curso',()=>{
 const state=profile('Fundamental incompleto')
 const first=attempt(state)
 answer(first)
 submit(state,first,math)
 state.profile.school='Fundamental completo'
 assert.equal(unlocked(state,next,math),true)
 const second=attempt(state,40,'exam',1,'',next)
 state.profile.school='Superior'
 state.profile.format=formats[2]
 assert.equal(unlocked(state,next,math),false)
 assert.equal(passed(state,moduleId),false)
 assert.equal(createSession(state,math,next,'exam').school,'Superior')
 sameForm(second,replaySession(state,math,second))
 answer(second)
 submit(state,second,math)
 assert.equal(passed(state,next),false)
 state.profile.school='Fundamental completo'
 assert.equal(passed(state,next),true)
 state.profile.school='Médio'
 const third=attempt(state,71)
 answer(third)
 submit(state,third,math)
 state.profile.school='Técnico'
 assert.equal(unlocked(state,next,math),true)
 assert.equal(state.history.length,3)
})

test('A versão inicial mantém enunciados, opções e gabarito e reproduz sua progressão entre perfis',()=>{
 const state=profile('Superior')
 const old={school:'Fundamental completo',format:formats[0],module:moduleId,mode:'exam',level:1,seed:7151,focus:''}
 const s=replaySession(state,math,old)
 // Vetor observado na versão 0.1.0 do projeto antes da migração.
 assert.equal(s.engineVersion,undefined)
 assert.equal(s.items[0].prompt,'Quanto vale o algarismo 2 no número 278?')
 assert.deepEqual(s.items[0].options,['278','20','2','2.000','200'])
 assert.deepEqual(s.items.map(q=>q.answer),[4,0,3,1,0,1,4,0,3,1,4,2,0,2,0,1,4,1,0,2])
 assert.ok(s.items.every(q=>q.bank===undefined))
 answer(s,16)
 state.sessions.exam=s
 submit(state,s,math)
 assert.equal(assess(s).pass,true)
 const historical={...old,school:'Superior',module:next}
 assert.doesNotThrow(()=>replaySession(state,math,historical))
 assert.throws(()=>replaySession(state,math,{...historical,engineVersion:2}))
 assert.equal(unlocked(state,next,math),false)
})

test('Treino, recuperação e passagem usam enunciados separados. O foco reaparece após dois exercícios',()=>{
 const state=profile('Superior')
 const prompts=new Set()
 for(const level of [1,2,3,4,5,6,7]){
   const train=attempt(state,22,'practice',level)
   for(const q of train.items){
     assert.equal(q.bank,'practice')
     prompts.add(q.prompt)
   }
   const skill=train.items[2].skill
   submit(state,train,math)
   const recovery=attempt(state,22,'practice',level,skill)
   assert.deepEqual(recovery.items.map(q=>q.skill===skill),[true,false,false,true,false])
   for(const q of recovery.items){
     assert.equal(q.bank,'recovery')
     assert.ok(!prompts.has(q.prompt))
     prompts.add(q.prompt)
   }
   sameForm(recovery,replaySession(state,math,recovery))
   submit(state,recovery,math)
 }
 for(let i=0;i<3;i++){
   const exam=attempt(state,22)
   sameForm(exam,replaySession(state,math,exam))
   for(const q of exam.items){
     assert.ok(!prompts.has(q.prompt))
     prompts.add(q.prompt)
   }
   submit(state,exam,math)
 }
})

test('Em julgamento o comando de comparação conserva a lista necessária à escolha',()=>{
 const state=profile('Fundamental completo','Certo ou errado')
 const s=attempt(state)
 const comparisons=s.items.filter(q=>['Ordem dos naturais','Ordem entre negativos'].includes(q.skill))
 assert.equal(comparisons.length,4)
 for(const item of comparisons){
   const original=math[moduleId].make(item.level,item.index,item.seed)
   assert.ok(original.options.every(option=>item.context.includes(option)))
   assert.ok(item.context.includes(item.proposal))
 }
})

test('As comparações com quatro alternativas conservam o extremo pedido e comentários compatíveis',()=>{
 const state=profile('Fundamental completo',formats[1])
 for(const seed of [1,127,128,500,99997]){
   const s=attempt(state,seed)
   for(const q of s.items){
     if(!['Ordem dos naturais','Ordem entre negativos'].includes(q.skill))continue
     const extreme=q.skill==='Ordem dos naturais'?Math.min:Math.max
     assert.equal(q.options.length,4)
     assert.equal(Number(q.right),extreme(...q.options.map(Number)))
     assert.ok(q.errors.every(e=>!e.includes('dos cinco')))
   }
 }
})

test('Uma troca de escolaridade permite recuperar o erro anterior, treinar diretamente e manter a matriz de origem',()=>{
 const state=profile('Fundamental completo')
 const first=attempt(state)
 answer(first)
 submit(state,first,math)
 const second=attempt(state,51,'exam',1,'',next)
 answer(second)
 const item=second.items.at(-1)
 delete second.answers[item.id]
 submit(state,second,math)
 state.profile.school='Superior'
 assert.equal(unlocked(state,next,math),false)
 assert.equal(attempt(state,5,'practice',item.level,'',next).school,'Superior')
 assert.throws(()=>attempt(state,5,'practice',item.level,'Outra habilidade',next))
 assert.throws(()=>attempt(state,5,'exam',item.level,item.skill,next))
 const retry=attempt(state,42,'practice',item.level,item.skill,next)
 assert.equal(retry.items[0].skill,item.skill)
 sameForm(replaySession(state,math,retry),retry)
 answer(retry)
 submit(state,retry,math)
 assert.equal(unlocked(state,next,math),false)
 assert.equal(passed(state,next),false)
})
