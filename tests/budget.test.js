import test from 'node:test'
import assert from 'node:assert/strict'
import {readBudgetValue,compareBudget,budgetLab,bindBudget,explainBudget} from '../src/budget.js'

const A={price:1250n,rate:1200n,freight:2190n}
const B={price:1200n,rate:500n,freight:490n}
const original={quantity:24n,limit:28000n,payment:30000n,A,B}

test('Leitura de preços, unidades e taxas usa inteiros e rejeita entradas ambíguas',()=>{
 for(const [text,value] of [[' 12,50 ',1250n],['9.999.999,99',999999999n],['0,1',10n],['0,01',1n],['0',0n]]){
   assert.equal(readBudgetValue(text),value)
 }
 for(const text of ['','R$ 10','1e3','-50','12.5','1.000.000,005','1.00.000','10.000.000','<b>','NaN']){
   assert.equal(readBudgetValue(text),null)
 }
 assert.equal(readBudgetValue('99,99','rate'),9999n)
 assert.equal(readBudgetValue('100','rate'),10000n)
 for(const text of ['100,01','1.000','2.5','12%'])assert.equal(readBudgetValue(text,'rate'),null)
 for(const text of ['1,0','0','1.000','10000'])assert.equal(readBudgetValue(text,'quantity'),null)
 assert.equal(readBudgetValue('9999','quantity'),9999n)
})

test('Conferência dos dois orçamentos separa saldo, troco e menor custo',()=>{
 const r=compareBudget(original)
 assert.deepEqual(r.a,{...A,subtotal:30000n,discount:3600n,rounded:false,net:26400n,total:28590n,balance:-590n,change:1410n})
 assert.deepEqual(r.b,{...B,subtotal:28800n,discount:1440n,rounded:false,net:27360n,total:27850n,balance:150n,change:2150n})
 assert.equal(r.answer,'B')
 assert.equal(r.difference,740n)
 const review=explainBudget(r,'B')
 assert.match(review.status,/Sua escolha confere/)
 assert.match(review.status,/R\$ 7,40/)
 assert.match(review.html,/R\$ 21,50/)
 assert.match(review.html,/R\$ 1,50/)
 assert.doesNotMatch(explainBudget(r,'<img src=x>').status,/<img/)
})

test('Arredonda o desconto uma vez por lote e mantém o frete mesmo com desconto integral',()=>{
 const oneCent={price:1n,rate:5000n,freight:2n}
 const input={quantity:3n,limit:3n,payment:2n,A:oneCent,B:{...oneCent,rate:4999n}}
 const result=compareBudget(input)
 assert.equal(result.answer,'A')
 assert.equal(result.a.discount,2n)
 assert.equal(result.a.total,3n)
 assert.equal(result.b.discount,1n)
 assert.equal(result.b.total,4n)
 assert.equal(result.a.balance,0n)
 assert.equal(result.a.change,-1n)
 assert.match(explainBudget(result).html,/Faltam R\$ 0,01/)
 const full=compareBudget({...input,A:{...oneCent,rate:10000n}})
 assert.equal(full.a.total,2n)
 assert.equal(full.a.change,0n)
 assert.match(explainBudget(full).html,/pagamento é exato/)
})

test('Empate e extrapolação do orçamento independem do valor em caixa',()=>{
 assert.equal(compareBudget({...original,limit:27849n}).answer,'none')
 assert.equal(compareBudget({...original,limit:27850n,payment:0n}).answer,'B')
 assert.equal(compareBudget({...original,A:B}).answer,'tie')
 assert.equal(compareBudget({...original,B:A}).answer,'none')
 const zero={price:1n,rate:10000n,freight:0n}
 const free=compareBudget({...original,A:zero,B:zero,limit:0n,payment:0n})
 assert.equal(free.answer,'tie')
 assert.doesNotMatch(explainBudget(free).html,/max="0"/)
})

test('Todas as contas se recompõem até o limite aceito e recusam dados fora da escala',()=>{
 const lot={price:999999999n,rate:3333n,freight:999999999n}
 for(const n of [1n,2n,3n,24n,9999n]){
   const r=compareBudget({...original,A:lot,quantity:n})
   for(const q of [r.a,r.b]){
     assert.equal(q.total+q.balance,r.limit)
     assert.equal(q.total+q.change,r.payment)
     assert.equal(q.subtotal+q.freight-q.discount,q.total)
     const residual=q.subtotal*q.rate-q.discount*10000n
     assert.ok(residual>=-5000n&&residual<5000n)
   }
 }
 for(const patch of [{quantity:0n},{quantity:10000n},{limit:-1n},{payment:1000000000n},
   {A:{...A,price:0n}},{B:{...B,rate:10001n}},{B:{...B,freight:0.1}}]){
   assert.throws(()=>compareBudget({...original,...patch}),RangeError)
 }
})

test('Laboratório é opcional, contém rótulos e não depende de serviços ou eventos globais',()=>{
 const html=budgetLab()
 assert.match(html,/^<details/)
 assert.equal(html.match(/<input /g).length,9)
 assert.equal(html.match(/<label>/g).length,10)
 assert.match(html,/role="status"/)
 assert.match(html,/role="alert"/)
 assert.match(html,/sem nota/)
 assert.doesNotMatch(html,/data-do=|https?:|<script/)
 bindBudget({querySelector:()=>null})
})
