import test from 'node:test'
import assert from 'node:assert/strict'
import {formModules,passageForm,auditForms} from '../src/forms.js'
import {depthItems,depthData} from '../src/depthData.js'
import {courseData} from '../src/courseData.js'
import {materialize} from '../src/expansion.js'
import {serializeProgress,restoreItems} from '../src/progress.js'
import {plans,formats,fresh,createSession,replaySession,assess,passed,submit,makeItem} from '../src/engine.js'

const content=materialize(courseData)
for(const id of formModules)content[id].passageForm=passageForm
const plan=Array.from({length:7},(_,i)=>Math.max(...Object.values(plans).map(p=>p[i]||0)))
function inventory(id){
 const a=passageForm(id,[],plan)
 const b=passageForm(id,[{module:id,mode:'exam',formCode:a.code}],plan)
 return a.rows.concat(b.rows)
}

test('BANK-01 · cada par tem estratégias e textos distintos, com detector negativo e controle de exposição',()=>{
 const outside=new Set([
   ...depthItems.map(q=>q.prompt),
   ...Object.values(depthData).flatMap(t=>t.examples.map(([ask])=>ask)),
   ...Object.values(courseData).flatMap(m=>[m.transfer[0],...m.cards.map(c=>c[2])])
 ])
 for(const id of formModules){
   const rows=inventory(id)
   assert.deepEqual(auditForms(rows),{items:84,families:84})
   assert.throws(()=>auditForms([rows[0],{...rows[1],family:rows[0].family}]),/Família repetida/)
   assert.throws(()=>auditForms([rows[0],{...rows[1],prompt:rows[0].prompt.toLowerCase()}]),/Enunciado repetido/)
   assert.throws(()=>auditForms([{...rows[0],options:Array(5).fill('1')}]),/inválidos/)
   assert.throws(()=>passageForm(id,[],[8,8,11]),/suficientes/)
   for(const q of rows){
     assert.equal(outside.has(q.prompt),false,q.itemId)
     assert.ok(q.skill===content[id].sections[q.section-1].title&&depthData[q.topicId],q.itemId)
     assert.ok(q.explanation&&q.source&&q.operation&&q.levelReason&&q.review==='pending')
     assert.equal(new Set(q.optionIds).size,5)
     for(const format of formats){
      const v=makeItem(q,format,7293)
      assert.equal(v.right,q.options[0])
      assert.ok(v.options.every((o,i)=>i===v.answer||v.errors[i]))
      if(v.proposal)assert.equal(v.options[v.answer],v.proposal===q.options[0]?'Certo':'Errado')
      else assert.equal(v.options[v.answer],q.options[0])
     }
   }
 }
})
test('BANK-04 · 5 escolaridades e 3 formatos mantêm planos, seções, corte, retentativa, histórico e recuperação sem revelar a prova',()=>{
 for(const id of formModules)for(const [school,size] of Object.entries(plans))for(const format of formats){
   const s=fresh()
   s.studyMode='free'
   Object.assign(s.profile,{school,format})
   const cutoff=size.reduce((a,b)=>a+b)*4/5
   const previous=new Set(),past=new Set()
   for(const [code,hits] of [['AP5-A',cutoff-1],['AP5-B',cutoff],['classic',0]]){
    const exam=createSession(s,content,id,'exam',1,'',3749)
    assert.equal(exam.formCode,code)
    assert.deepEqual(size.map((_,i)=>exam.items.filter(q=>q.level===i+1).length),size)
    const seen=exam.items[0]
    for(const q of exam.items){
     assert.ok(!previous.has(q.prompt))
     if(code==='classic')continue
     previous.add(q.prompt)
     assert.ok(q.itemId&&!past.has(q.family));past.add(q.family)
    }
    const train=createSession(s,content,id,'practice',seen.level,seen.skill,526)
    assert.equal(train.items[0].skill,seen.skill)
    assert.ok(!train.formCode&&train.items.every(q=>!past.has(q.family)&&!previous.has(q.prompt)))
    const invalid=structuredClone(exam)
    invalid.items.filter(q=>q.section===1).forEach(q=>q.void=true)
    assert.throws(()=>assess(invalid),/Faltam|válid/)
    for(const q of exam.items.slice(0,hits))exam.answers[q.id]=q.answer
    s.sessions.exam=exam;submit(s,exam,content)
    assert.equal(assess(exam).pass,hits>=cutoff)
    assert.equal(passed(s,id),code!=='AP5-A')
   }
   const copy=JSON.parse(serializeProgress(s,content)),reconstructed=fresh()
   assert.throws(()=>replaySession(reconstructed,content,{...copy.history[0],formCode:'AP5-B'}),/incompatível/)
   for(const exam of copy.history){
    const original=replaySession(reconstructed,content,exam)
    restoreItems(exam,original,content)
    reconstructed.history.push(exam)
   }
   assert.deepEqual(reconstructed.history,s.history)
 }
})
test('Versão clássica e mudança de perfil não apagam nem reabrem o primeiro caderno',()=>{
 for(const id of formModules){
   const s=fresh(),old=materialize(courseData)
   s.studyMode='free'
   const prior=createSession(s,old,id,'exam')
   assert.equal(prior.formCode,undefined)
   // Fixe a versão do cenário legado. A partir de 0.6 todos os módulos
   // objetivos têm código, inclusive o banco clássico após esgotar A e B.
   assert.throws(()=>replaySession(s,content,prior),/versão/)
   prior.origin.edition='0.5.0'
   const replay=replaySession(s,content,prior)
   const discardIds=exam=>exam.items.map(({id,...fields})=>fields)
   assert.deepEqual(discardIds(replay),discardIds(prior))
   const initial=createSession(s,content,id,'exam')
   assert.equal(initial.formCode,'AP5-A')
   s.sessions.exam=initial
   s.profile.school='Superior';s.profile.format='Certo ou errado'
   submit(s,initial,content)
   assert.equal(createSession(s,content,id,'exam').formCode,'AP5-B')
 }
})
test('Proporcionalidade · cálculos independentes e busca exaustiva para os limites inteiros das formas A e B',()=>{
 const rows=inventory('D08.M07')
 const max=Math.max(...Array.from({length:24},(_,a)=>Array.from({length:20},(_,b)=>
  3*a+b<=70&&a+3*b<=58&&2*a>=3*b?a+b:0)).flat())
 const min=Math.min(...Array.from({length:14},(_,p)=>Array.from({length:8},(_,q)=>{
   const n=p*8+q*12
   return 96<=n&&n<=104?27*p+q*(q>=5?36:39):Infinity
 })).flat())
 const round=n=>Number(n.toFixed(7))
 const pct=f=>round(100*f).toLocaleString('pt-BR',{maximumFractionDigits:7})+'%'
 const growth=f=>'Aumento de '+pct(f-1)
 const weight=(.99-.90)/(1.05-.90)
 const expected=[
  72/9,18/3,7+5,250,7/100,0,'2 para 3',pct(1-.32),
  18*45/30,24*750/600,27+27/3*7,36*100/300,pct(300/240-1),15*10/6,168*60/144,140*(1/5)/(.5+.2),
  84*5*4/(4*3),60/(1/6+1/4),70*15/(8+12+15),3*5*2**2,pct(24/15-1),11+(80-20)*(20-11)/(50-20),
  Math.ceil(108/(7*1.2)),330*3/6,24000/1.5,pct(1-150*1.2/250),
  24/(.7-.625),pct((90*.8+210*.6)/300),60*720/240,(7.5*8+15)/5,1710/.855,200+1800*2/9,
  180/(60/30+120/80-.5),.4*125,(Math.ceil(875/114)-1)*18,pct(1.26/1.12-1),
  2700+600*.6,Math.ceil((450-4*40)/60),(2000/.8-300)*.8+300,2*10*(5/1.25+2.4/.8),
  max,pct(.3*(2*Math.sqrt(.192/.3)-1)),
  'Litros por minuto','Comprimento vezes largura','2/5','4 para 1',100-92,13*4,1/.5,370*.1,
  Math.floor(150/16),720/24,27/(7-4)*4,4000/8,pct(14/80),27/6-34/8,20/5,480*.85,
  2.4*150/15,Math.ceil(1200/(5*38)),30/2-10,35*40000/1e6,54/.3-54,48/12*10-90/30*10,
  120/15,1800*24/36,54/27,growth(1.25*.9*1.1),
  1+Math.floor(12/.3),6+15-9-10,500-11*Math.floor(465/11),Math.max(8400/24,5400/18),pct((2000*.08+2000*.14)/5000),4*4.8*7/2,
  180/(3-.75),8*(24-12)/(10-9),Math.hypot(240,70),pct(1-.6-.55+.6*.4),
  Math.ceil(29*4/12),Math.ceil(1004/(2.5*.98*1.6)),20*90/12/1.25,135/162*108,
  min,growth(1.05*weight+.9*1.25*(1-weight))
 ]
 assert.equal(expected.length,rows.length)
 rows.forEach((q,i)=>{
  const answer=q.options[q.answer]
  if(typeof expected[i]==='number')assert.equal(round(Number(answer.replaceAll('.','').replace(',','.'))),round(expected[i]),q.itemId)
  else assert.equal(answer,expected[i],q.itemId)
 })
})
