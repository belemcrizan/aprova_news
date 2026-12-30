import test from 'node:test'
import assert from 'node:assert/strict'
import {extraCourts} from '../src/courtExtras091.js'

// Chaves de conferência em ordem de publicação. Ler o valor da alternativa,
// sem assumir que a letra é a mesma após a permutação.
const answerKeys={
 TJSP25:[[3,2,4,5,1],[Math.ceil(18/7),5,2,1,3],[8,7,9,10,6],[25,30,15,20,10],[24,12,18,36,30],[16,32,24,20,28]],
 TRF324:[[2,4,5,3,1],[1,3,5,2,4],[10,7,8,6,9],[20,10,25,15,30],[30,18,36,24,12],[28,24,16,32,20]],
 TRT225:[[4,5,1,2,3],[2,4,2,5,3],[6,8,9,7,10],[15,30,25,20,10],[36,12,26+24-(40-8),30,24],[24,20,28,16,32]]
}
const days=['','Segunda-feira','Terça-feira','Quarta-feira','Quinta-feira','Sexta-feira']
for(const [edition,groups] of Object.entries(answerKeys)){
 test(edition+' · conferir 30 chaves de calendário, contagem, cálculo e conjuntos',()=>{
   const bank=extraCourts(edition)
   assert.equal(bank.length,100)
   for(const [g,key] of groups.entries()){
     const offset=[20,40,45,50,80,95][g]
     key.forEach((value,i)=>{
       const q=bank[offset+i]
       assert.equal(q.options[q.answer][0],g?String(value):days[value],q.id)
     })
   }
 })
}
