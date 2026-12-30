import test from 'node:test'
import assert from 'node:assert/strict'
import {centerItems} from '../src/centerCases.js'
import {auditForms} from '../src/forms.js'
import {plans} from '../src/engine.js'
import {currentForms,formsOf,reserveSize} from '../scripts/registry.mjs'

const range=(first,last)=>Array.from({length:last-first+1},(_,i)=>i+first)
const repeat=(count,n)=>Array(count).fill(n)
const sum=values=>values.reduce((a,b)=>a+b,0)
const mean=values=>sum(values)/values.length
const median=values=>{
 const a=values.slice().sort((x,y)=>x-y)
 return mean([a[Math.floor((a.length-1)/2)],a[Math.floor(a.length/2)]])
}
const modes=values=>{
 const freq=new Map()
 for(const v of values)freq.set(v,(freq.get(v)??0)+1)
 const peak=Math.max(...freq.values())
 return Array.from(freq.keys()).filter(v=>freq.get(v)===peak)
}
const onlyMode=(values,n)=>{
 const m=modes(values)
 return m.length===1&&m[0]===n
}
const geometric=values=>values.reduce((a,b)=>a*b,1)**(1/values.length)
const harmonic=values=>1/mean(values.map(x=>1/x))
const rounded=n=>Math.round(n*100)/100
const expectedPercent=factor=>(factor-1)*100
const rows=code=>centerItems(code,reserveSize)

// Percorre todas as listas sem depender da solução algébrica do banco.
// A ordem não interfere nas medidas e as repetições são permitidas.
function* sortedLists(n,lo,hi,history=[]){
 if(n===0){yield history;return}
 for(let x=lo;x<=hi;x++)yield*sortedLists(n-1,x,hi,[...history,x])
}
function verify(code,values){
 const form=rows(code)
 assert.equal(values.length,42)
 assert.equal(form.length,values.length)
 for(const [i,q] of form.entries()){
   const choices=q.options.map(text=>Number(text.replaceAll('.','').replace(',','.')))
   const matches=choices.flatMap((x,j)=>Math.abs(x-values[i])<1e-7?[j]:[])
   assert.deepEqual(matches,[q.answer],q.itemId+' · '+q.prompt+' · cálculo independente = '+values[i])
 }
}

test('Centralidade · 42 chaves numéricas da forma A, inclusive limites de mediana, moda, classes e taxas',()=>{
 const votes=range(0,20).find(n=>onlyMode([...repeat(8,1),...repeat(6,2),...repeat(3+n,3)],3))
 const trades=range(0,6).find(n=>onlyMode([...repeat(6-n,5),...repeat(5,6),...repeat(4+n,7)],7))
 const mixed=range(0,240).find(n=>mean([...repeat(n,19),...repeat(240-n,7)])===10)
 const missing=[]
 for(const triple of sortedLists(3,1,17)){
   const set=[2,2,5,9,...triple]
   if(mean(set)===5&&onlyMode(set,5))missing.push(...triple)
 }
 let shortest=Infinity
 for(const values of sortedLists(7,2,15)){
   if(values[3]===8&&mean(values)===9&&onlyMode(values,8))shortest=Math.min(shortest,values.at(-1))
 }
 const removed=range(0,6).find(n=>(24*16+36*11-30*n)/(60-n)<12)
 const originalTimes=[5,8,6,20,4,9,7]
 const salaries=[1500,1700,1900,2100,2200,2300,2500,2600,2700,2800,3000,4000]
 verify('AP6-A',[
   mean([12,17,10]),median([44,21,32,27,19]),modes([38,41,39,38,39,39,42])[0],
   geometric([2,18]),harmonic([10,15]),mean([9,9,3]),median([620,410,580,450]),
   modes([...repeat(14,8),...repeat(11,9),...repeat(19,10)])[0],

   range(0,150).find(x=>mean([15,22,30,28,x])===26),
   median(originalTimes.map(t=>t===20?200:t))-median(originalTimes),
   sum(modes([6,4,4,3,6,8,6,4])),expectedPercent(Math.sqrt(121/100)),harmonic([8,24]),
   mean([...repeat(12,6),...repeat(18,9)]),median([1,1,2,2,2,3,3,3,3,8]),(8*20+16)/8,

   votes,(6*135+114-144)/6,median([14,9,25,18,11,12]),geometric([2,4,8]),harmonic([20,30]),
   range(0,20).map(n=>n/2).find(x=>mean([7,7,7,x,x])===8),
   median([11,8,16,40,10,12,18].filter(v=>v!==40)),
   modes([...repeat(15-4,4),...repeat(13,8),...repeat(10+4,9)])[0],
   range(16,100).find(n=>geometric([16,n])===20),(40*25-10*19)/30,

   range(5,13).find(x=>median([3,5,x,13,16,19])===11),
   mean([...repeat(3,5),...repeat(5,15),...repeat(2,25)]),
   range(1,100).find(n=>harmonic([15,n])===20),trades,expectedPercent(geometric([0.8,1.8])),
   range(0,100).find(n=>mean([...repeat(6,67),...repeat(10,n)])===52),

   rounded(360/(360/harmonic([30,40,60])+0.5)),10+(40*0.5-6)*(30-10)/20,mixed,Math.max(...missing),

   range(0,2000).map(n=>n/10).find(x=>Math.round(10*x/20)===73),
   60/(6-30/60-30/10),median([...salaries.slice(0,-2),2000,2000]),expectedPercent(1.2**3/(1.5*0.9)),

   shortest,removed
 ])
})

test('Centralidade · 42 chaves numéricas da forma B, com busca independente dos custos mínimos',()=>{
 const accumulated=[4,11,18,29,34]
 const frequency=accumulated.map((v,i)=>v-(accumulated[i-1]||0))
 const base=[5,9,12,14,16,20]
 const largest=Math.max(...range(-50,100).filter(v=>median([...base,v])===12).map(v=>mean([...base,v])))
 const explicit=[4,8,9,10,17,26]
 const highest=range(0,26).filter(v=>median([...explicit,v,v])<=median(explicit)).at(-1)
 const costs=[]
 for(const deadline of range(4,10))for(const quality of range(7,10)){
   if(mean([...repeat(2,deadline),...repeat(3,quality)])>=8)costs.push((deadline-4)*60+(quality-7)*100)
 }
 let maxSum=-Infinity
 for(const values of sortedLists(8,1,5)){
   if(median(values)===3&&onlyMode(values,2))maxSum=Math.max(maxSum,sum(values))
 }
 const fees=new Map([[15,30],[20,55],[30,100]]),budgets=[]
 for(const [rateA,costA] of fees)for(const [rateB,costB] of fees){
   if(360/(120/12+120/rateA+120/rateB)>=18)budgets.push(costA+costB)
 }
 const receipts=[3,10,10,10,27]
 verify('AP6-B',[
   modes([0,3,0,1,0,4,5])[0],54/4,geometric([9,25]),median([6,7,7,8,10,12,14,16,19]),
   harmonic([3,6]),mean([18,0,27]),median([4,-3,0,-1]),Math.max(...[12,18,11].map(v=>[12,18,11,12,11,11].filter(x=>x===v).length)),

   geometric([5,80]),mean([8,6,6,6]),5*[20,32,21].indexOf(Math.max(20,32,21)),
   median([2600,2850,3200].map(n=>n+120)),rounded(harmonic([15,20])),65*3-54-72,
   mean(receipts)-median(receipts),mean([150,150,200,200,200]),

   mean([...repeat(240/60,60),...repeat(150/75,75)]),frequency.indexOf(Math.max(...frequency))+1,
   median([...repeat(8,3),7,...repeat(9,14)])-3,expectedPercent(geometric([1.5,1/1.5])),
   rounded(harmonic([12,20,20])),mean([9,7,10,4,8].sort((a,b)=>a-b).slice(1,-1)),
   median([8,1,2,6,3].map(x=>4+3*x)),modes([...repeat(8+12,1),...repeat(10+9,2),...repeat(6+10,3)])[0],
   12**2,(10*35-8*34)/2,

   (25*8-32)/(25-1),range(1,30).find(n=>median([4,7,8,12,14,15,20,30,n])===13),
   harmonic([9,18]),range(0,20).filter(n=>onlyMode([...repeat(4+n,10),...repeat(8,12),...repeat(6,16)],12)).at(-1),
   expectedPercent(geometric([1.21,1,1.21,1])),mean([...repeat(2,12),...repeat(3,18),...repeat(5,21)]),

   rounded(largest),mean([...repeat(4,1999),...repeat(6,2999)]),
   range(1,200).find(v=>Math.abs(harmonic([12,18,v])-18)<1e-8),
   range(0,16).find(n=>onlyMode([...repeat(8,1),...repeat(6,2),...repeat(n,3),...repeat(16-n,4)],3)),

   range(0,100).find(t=>geometric([1.25,0.9,1+t/100])>=1.08),
   highest,Math.min(...costs),range(0,120).filter(m=>120/60+m/60<60/40+60/60).at(-1),

   maxSum,Math.min(...budgets)
 ])
})

test('Centralidade · estímulos disjuntos entre A, B e os cadernos antigos, com todos os planos preservados',()=>{
 const combined=['AP6-A','AP6-B'].flatMap(rows)
 assert.deepEqual(currentForms('D14.M03').flatMap(f=>f.rows),combined)
 assert.deepEqual(auditForms(combined),{items:84,families:84})
 const old=new Set(formsOf('D14.M03').flatMap(f=>f.rows).map(q=>q.prompt))
 assert(combined.every(q=>!old.has(q.prompt)&&q.rights==='autoral'&&q.revision===2&&q.hint))
 assert.equal(new Set(combined.map(q=>q.stimulusId)).size,84)
 for(const code of ['AP6-A','AP6-B'])for(const plan of Object.values(plans)){
   const set=centerItems(code,plan)
   assert.deepEqual(plan.map((_,i)=>set.filter(q=>q.level===i+1).length),plan)
   assert.equal(new Set(set.map(q=>q.section)).size,5)
 }
})
