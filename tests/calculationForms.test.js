import test from 'node:test'
import assert from 'node:assert/strict'
import {calculationModules,calculationForm} from '../src/calculationForms.js'
import {auditForms} from '../src/forms.js'
import {math} from '../src/math.js'
import {depthData,depthItems} from '../src/depthData.js'
import {plans,formats,makeItem} from '../src/engine.js'

const capacity=[8,8,10,6,4,4,2]
const attempt=(module,formCode='AP6-A')=>({mode:'exam',module,formCode})
const pair=(id,p)=>[calculationForm(id,[],p),calculationForm(id,[attempt(id)],p)]
const items=calculationModules.flatMap(id=>pair(id,capacity).flatMap(f=>f.rows))
function numeric(option){
 const [n,d=1]=option.replace('−','-').replace(',','.').replace('%','').split('/').map(Number)
 return n/d/(option.endsWith('%')?100:1)
}

test('Cálculos · 252 situações separadas do treino com alternativas distintas inclusive em valor',()=>{
 assert.deepEqual(calculationModules,['D08.M02','D08.M03','D08.M04'])
 assert.deepEqual(auditForms(items),{items:252,families:252})
 const outside=new Set([
  ...depthItems.map(q=>q.prompt),
  ...Object.values(depthData).flatMap(t=>t.examples.map(pair=>pair[0])),
  ...Object.values(math).flatMap(m=>m.sections.map(s=>s.example)),
  ...Object.values(math).flatMap(m=>Array.from({length:7},(_,i)=>
   Array.from({length:30},(_,n)=>m.make(i+1,n,717).prompt)).flat())
 ])
 for(const q of items){
   assert.ok(!outside.has(q.prompt),q.itemId)
   const lesson=math[q.module]
   assert.equal(q.objective,lesson.sections[q.section-1].title)
   assert.ok(depthData[q.topicId]&&q.topicId.startsWith(q.module+'.T'))
   assert.equal(q.objectiveId,q.module+'.S0'+q.section)
   assert.equal(q.answer,0)
   assert.equal(q.bank,'exam')
   assert.equal(q.review,'pending')
   assert.equal(new Set(q.optionIds).size,5)
   assert.equal(new Set(q.errors).size,5)
   assert.equal(new Set(q.options.map(numeric)).size,5)
   assert.ok(q.options.map(numeric).every(Number.isFinite))
   assert.ok(q.levelReason&&q.operation&&q.source)
   assert.doesNotMatch(JSON.stringify(q),/undefined|\bNaN\b|<\/script|□/i)
   assert.ok(Array.from({length:8},(_,i)=>lesson.make(q.level,i,74).skill).includes(q.skill),q.itemId+' — '+q.skill)
   for(const format of formats)for(const seed of [2,103,476,911]){
     const item=makeItem(q,format,seed)
     assert.ok(item.options.every((x,i)=>i===item.answer||item.errors[i]))
     assert.equal(item.right,q.options[0])
     if(item.proposal)assert.equal(item.options[item.answer],item.proposal===item.right?'Certo':'Errado')
     else assert.equal(item.options[item.answer],q.options[0])
   }
   // Os dados da comparação também precisam aparecer no enunciado, pois
   // no formato Certo ou Errado o candidato vê só a proposta sorteada.
   if(q.prompt.startsWith('Considere '))for(const v of q.options)assert.ok(q.prompt.includes(v),q.itemId+' — '+v)
 }
})

test('Cálculos · cobertura das seções, distribuição por nível e esgotamento sem reutilizar formulários',()=>{
 for(const id of calculationModules){
  for(const plan of Object.values(plans)){
   const [a,b]=pair(id,plan)
   assert.deepEqual([a.code,b.code],['AP6-A','AP6-B'])
   for(const f of [a,b]){
    assert.deepEqual(plan.map((_,i)=>f.rows.filter(q=>q.level===i+1).length),plan)
    assert.equal(new Set(f.rows.map(q=>q.section)).size,math[id].sections.length)
    for(const q of f.rows)assert.deepEqual(q,items.find(x=>x.itemId===q.itemId))
   }
   assert.equal(calculationForm(id,[attempt(id),attempt(id,b.code)],plan),null)
   assert.deepEqual(calculationForm(id,[attempt(id,'legado'),attempt('D08.M01'),{...attempt(id),mode:'practice'}],plan),a)
   assert.deepEqual(calculationForm(id,[attempt(id,b.code)],plan),a)
  }
  for(const p of [[9,7,4],[],[1.5],[1],[8,8,10,6,4,4,2,1]])assert.throws(()=>calculationForm(id,[],p))
 }
 assert.equal(calculationForm('D08.M01',[],capacity),null)
})

// Segundo caminho para conferir cada gabarito. Nos ciclos e nas sobras
// enumeramos as possibilidades em vez de reaplicar as fórmulas da resolução.
const seq=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i)
const divs=n=>seq(1,n).filter(i=>n%i===0)
const prime=n=>divs(n).length===2
const gcd=(a,b)=>divs(a).filter(i=>b%i===0).at(-1)
const lcm=(a,b)=>seq(1,a*b).find(i=>i%a===0&&i%b===0)
const count=(a,b,f)=>seq(a,b).filter(f).length
const {floor,ceil,sqrt,min,max}=Math
function check(id,code,values){
 const rows=items.filter(q=>q.module===id&&q.code==='AP6-'+code)
 assert.equal(rows.length,42)
 assert.equal(values.length,42)
 for(const [i,q] of rows.entries()){
  const results=q.options.filter(v=>Math.abs(numeric(v)-values[i])<1e-10)
  assert.deepEqual(results,[q.options[0]],q.itemId+' — '+q.prompt+' → '+values[i])
 }
}

test('Operações · inversas, reservas de capacidade, sobreposições e exclusões',()=>{
 check('D08.M02','A',[
  34+18,35-8,6*9,56/7,6*10*2,-6+11,26+13,24+5,
  37-23,49*8,51/3,59%8,8+6*4,9*8,11*9,30-(-4),
  27-3*(8-4),72/6*3,ceil(73/12),5*3*2,60/3-4,36*8/2,ceil((121-25)/11),3*4*4,(12+9)/3+4,12+9-3,
  (11-5)*4+7,8*11+3,-4-(8-11)*(-2),28+23-8,11*11+4-2+2,6*(5+2)-24,
  (9*16+12)/12,80-38-34+9,ceil(220/(53-8-7)),4*(9-2),
  (14*12+6-13)/7,150-68-57+8,1+ceil((280-8)/24),count(10,99,n=>n%10!==5&&floor(n/10)!==n%10),
  seq(1,30).find(n=>n*12-4*floor(n/4)>=177),100-45-36-30+18+13+12-5
 ])
 check('D08.M02','B',[
  29+44,45-9,7*12,90/10,3*100,5-7,60/4,17+2*2,
  100-75,25**2,27-9,39%7,48/(7-3),sqrt(36),302%25,60+35-52,
  2*7+36/3,100/5/4,ceil(1001/100),7*6/2,(18+6)/2,16*18/3,ceil((41-5)/6),5*7*3,5*(11-24/4),18+20-6,
  (42+8)/2-5,9*(4+3)+4,-6*(2-7),35-11,6*18-1,3-(8-2*(-1+3)),
  floor(8*(25-2)/11),120-53-39,ceil(235/(35-5)),12*(10-2),
  2+(17*14+9)/13,93+90-(200-34),2+ceil((210-2*15)/23),8*6-3*2,
  seq(1,30).find(n=>20*n-8-10*floor(n/4)>=237),32+29+24-7-6-5+2
 ])
})

test('Divisibilidade · enumeração independente de fatores, intervalos e congruências',()=>{
 check('D08.M03','A',[
  [32,34,36,38,42].find(n=>n%7===0),[4,6,7,8,9].find(n=>30%n===0),seq(81,85).find(n=>n%5===0),
  [19,23,28,31,35].find(n=>n%2===0),seq(31,50).find(n=>n%9===0),13*0,gcd(8,9),count(11,20,n=>n%5===0),
  [21,25,27,29,33].find(prime),[341,351,352,354,355].find(n=>n%9===0),[716,718,722,726,730].find(n=>n%4===0),
  [135,136,138,140,145].find(n=>n%6===0),[1,2,3,4,6,9].filter(prime).length,[90,99,109,117].filter(n=>n%9===0).length,
  seq(320,329).filter(n=>n%4===0).at(-1)%10,ceil(51/6)*6,
  max(...divs(84).filter(prime)),seq(0,9).find(n=>(509+10*n)%9===0),gcd(54,90),lcm(12,15),
  3+2,count(410,419,n=>n%3===0),gcd(42,56),lcm(8,18),divs(150).filter(prime).length,seq(720,729).filter(n=>n%6===0).at(-1)%10,
  lcm(lcm(8,12),16),(36+48)/gcd(36,48),divs(60).filter(n=>n%2===0&&n>10).length,seq(40,50).find(n=>n%5===2&&n%9===2),
  lcm(10,15)-5,gcd(gcd(40,56),72),
  count(30,180,n=>n%12===0&&n%18===0),divs(96).filter(n=>144%n===0&&96/n>=7).at(-1),
  divs(180).filter(n=>n%6===0).length,seq(60,85).find(n=>n%8===1&&n%9===1),
  count(0,120,n=>n%6===0&&n%10===0&&n%15===0&&(n<30||n>60)),
  divs(108).filter(n=>162%n===0&&108/n>=10&&108/n<=15).at(-1),divs(360).filter(n=>n%12===0&&n%24!==0).length,
  seq(101,200).find(n=>n%6===4&&n%10===4&&n%4===0),
  count(25,168,n=>n%8===0&&n%12===0&&n%36!==0),seq(101,300).find(n=>n%12===5&&n%10===9&&n%7===2)
 ])
 check('D08.M03','B',[
  24+4,[3,4,5,6,8].find(n=>21%n===0),seq(40,44).find(n=>n%5===0),13%2,8*floor(53/8),floor(50/11),max(...divs(17)),9*10,
  seq(9,20).find(prime),712%9,count(125,133,n=>n%4===0),seq(67,75).find(n=>n%6===0),
  seq(1,20).find(n=>prime(n)&&n%2===0),9*floor(999/9),[216,232,250,264].filter(n=>n%4===0).length,6-115%6,
  divs(120).filter(n=>n>1&&Number.isInteger(Math.log2(n))).length,count(0,9,n=>(802+10*n)%12===0),gcd(45,63),lcm(6,7),
  divs(72).length,seq(230,239).find(n=>n%9===0)%10,50/gcd(30,50),lcm(15,20)/15,min(...divs(175).filter(prime)),seq(0,9).filter(n=>(302+10*n)%3===0).at(-1),
  lcm(18,24),77/gcd(44,77),divs(90).filter(n=>n>1&&n%2!==0).length,seq(50,59).find(n=>n%8===4&&n%5===2),
  2*lcm(9,12)/9,divs(27).filter(n=>45%n===0&&27/n>=2).at(-1),
  count(-60,60,n=>n%4===0&&n%10===0),divs(60).filter(n=>90%n===0&&90/n>=8).at(-1),
  divs(240).filter(n=>n%5===0&&n<40).length,seq(75,90).find(n=>n%8===3&&(n+2)%5===0),
  count(5,230,n=>n%15===0&&(n-5)%20===0),divs(144).filter(n=>216%n===0&&360/n>=17&&360/n<=24).at(-1),
  divs(540).filter(n=>n%9===0&&n%2===0&&n%5!==0).length,seq(100,999).find(n=>n%8===1&&n%15===1&&String(n).split('').reduce((a,b)=>a+Number(b),0)===4),
  count(6,180,n=>n%12===0&&(n-6)%18===0&&n%48!==0),seq(101,500).find(n=>n%10===3&&n%12===5&&n%7===0)
 ])
})

test('Frações e decimais · conferência de equivalência, referência, geratrizes, arredondamento e sobras',()=>{
 check('D08.M04','A',[
  3/8,7/100,42/100,2+1/3,9*3,1-1/6,0.53*100,floor(11/4),
  18/24,max(7/10,3/5,2/5,1/2,1/4),30*3/5,0.08,2/5*30,min(.71,.74,.8,.89,.9),60*7/12,12.5/100,
  1/3+1/4,.75/.125,.222222222222,[4,9,13,16,25].find(n=>!Number.isInteger(sqrt(n))),
  7/8-.5,(3/4)/(1/3),.363636363636,floor(sqrt(55)),.45+2/5,1.25/2,
  2/3*3/4,(240%45)/100,1-.444444444444,1.75-3/5+.15,18*2*5/3,(3.8-.3)/.5,
  18/((1-1/4)*(1-2/3)),floor(560/(2*20)),.166666666666,(2.25+1.5)/5,
  (72*3/2-12)*5/4,floor((840-90)/(7*35)),.277777777777+.133333333333,(2.4-3/5)/4*2,
  (48*5/2-30)/.75*3/2,floor((1920*7/8-60)/(6*50+15))
 ])
 check('D08.M04','B',[
  .5*.5,30/100,1-.35,floor(17/5),12*2,2/5,.09*100,5+.5,
  15/(3/4),min(3/5,3/7,3/8,3/10,3/11),56*6/8,1.25,.70,[7/10,3/4,5/6,4/5,2/3].find(n=>n>.8),28*(1-3/7),4.5/100,
  2/5+1/3,2/(3/4),.454545454545,[24,30,36,42,48].find(n=>Number.isInteger(sqrt(n))),
  5/6-7/24,(3/4)/(5/4),2+.333333333333,ceil(sqrt(110)),.5+1/3,2.5/(5/8),
  .5*3/5,ceil(3.1/(3/8)),1-.818181818181,1.5-5/8,12*5/2*4/3,(5-6*.75)/.25,
  .4+.6/2,floor(360/31),.311111111111,(2.5-3*.75)/2,
  .5/3+2/3*3/8,floor(18*.6*11/12/.75),.233333333333/.466666666666,6.5/2-3/4*2,
  .75*.8*2/3,floor((floor(440/85)+floor(360/85))/2)
 ])
})
