import test from 'node:test'
import assert from 'node:assert/strict'
import {essayBank} from '../src/essayBank.js'
import {essaySignals,essaySummary,createEssayLab} from '../src/essayLab.js'

const books=essayBank.find(q=>q.id==='FI.D2.P')
const response={text:'15 − 4 = 11. Dos quinze volumes, restaram 11 livros.',quantity:'11'}
const grade=(points,a=response,quote='11 livros')=>essaySummary([books],[a],[points.map(value=>({value,quote}))])

test('Escrita · 79 e 80 pontos declarados, critérios críticos e evidência da própria entrega',()=>{
 const below=grade([35,40,4]),target=grade([35,40,5]),missing=grade([34,40,25])
 assert.equal(below.points,79)
 assert.equal(below.selfTarget,false)
 assert.equal(target.points,80)
 assert.equal(target.selfTarget,true)
 assert.equal(target.passed,false)
 assert.equal(target.historical,null)
 assert.equal(missing.points,99)
 assert(missing.criticalMissing&&!missing.selfTarget&&!missing.passed)
 for(const bad of [grade([35,40,25],response,'inexistente'),grade([35,40,26]),grade([35,40,null])]){
   assert(!bad.complete&&!bad.selfTarget&&!bad.passed)
 }
 assert.equal(grade([35,40,25],{...response,quantity:'110'}).selfTarget,false)
})

test('Escrita · a conferência exata é isolada do julgamento do raciocínio',()=>{
 for(const quantity of ['11','11,0','11.00','+11']){
   const parsed=essaySignals(books,{...response,quantity})
   assert(parsed.exact.match&&!parsed.passed)
 }
 for(const quantity of ['','5 + 6','11.1','1.1e1','11 livros','<img src=x>','11,0,3']){
   const parsed=essaySignals(books,{...response,quantity})
   assert(!parsed.exact.match&&!parsed.passed)
 }
 const denied=essaySignals(books,{quantity:'11',text:'Não restaram 11 livros. A conta 15 - 4 = 20 mostra o motivo.'})
 assert(denied.concerns.some(x=>x.includes('negação')))
 assert(denied.concerns.some(x=>x.includes('igualdade')))
 assert(!denied.passed)
 const wrongEquation=grade([35,40,25],{quantity:'11',text:'15 − 4 = 9. Restam 11 livros.'})
 assert(!wrongEquation.selfTarget&&wrongEquation.blocked&&!wrongEquation.passed)
 const alternative=essaySignals(books,{quantity:'11',text:'11 + 4 = 15. Restarão onze livros.'})
 assert(!alternative.blocked&&!alternative.passed)
})

test('Escrita · nenhum texto livre ganha aprovação automática por repetição, extensão ou palavra-chave',()=>{
 for(const text of ['',books.context,books.command,books.model,books.model.split(' ').reverse().join(' '),'quantidade livros '.repeat(45)]){
   const r=grade([35,40,25],{text,quantity:'11'},text.slice(0,4))
   assert(!r.passed&&r.blocked&&!r.selfTarget&&!r.complete)
 }
 for(const text of ['Quantidade e lógica.','Há 11 livros.','Resposta propositadamente irrelevante. '.repeat(300),
 'Não é verdade que restem livros.','11 livrus, pois saíram quatro.','15 − 4 = 9.','Ficaram onze exemplares na estante.']){
   assert.equal(essaySignals(books,{text,quantity:'11'}).passed,false)
 }
})

test('Receita · 2 × 30 e 1 × 30, corte histórico sobre o total sem arredondamento ou concessão de domínio',()=>{
 for(const role of ['auditor','analista'])for(const form of ['A','B']){
   const qs=essayBank.filter(q=>q.role===role&&q.form===form)
   const max=role==='auditor'?60:30
   for(const points of [max/2-1,max/2,max]){
     let left=points
     const marks=qs.map(q=>q.criteria.map(c=>{
       const value=Math.min(c.points,left)
       left-=value
       return {value,quote:'Esta explicação'}
     }))
     const report=essaySummary(qs,qs.map(()=>({text:'Esta explicação deve ser conferida com o caso.',quantity:''})),marks)
     assert.equal(report.points,points)
     assert.equal(report.max,max)
     assert.equal(report.historical,points>=max/2)
     assert.equal(report.selfTarget,points===max)
     assert.equal(report.passed,false)
   }
 }
})

function backup(){
 const marks=books.criteria.map(c=>({value:c.points,quote:'11 livros'}))
 return {writingLab:{
   version:1,filter:{band:'FI',level:2,mode:'practice',genre:'',minutes:0},
   active:{key:books.id,version:1,when:1,minutes:15,pos:0,panel:1,
     answers:[{text:'Teste',quantity:'',plan:'',caret:2,scroll:0,planCaret:0,planScroll:0}]},
   history:[{key:books.id,version:1,id:'leitura-1225',started:1,when:2,answers:[response],marks:[marks],notes:'',minutes:0}]
 }}
}

test('Escrita · importação antiga, entrega, rascunho e cópias alteradas',()=>{
 const {validate}=createEssayLab({bank:essayBank})
 assert.doesNotThrow(()=>validate({}))
 assert.doesNotThrow(()=>validate(backup()))
 for(const tamper of [
   lab=>{lab.active.pos=2},lab=>{lab.active.minutes='15'},lab=>{lab.filter.level=8},
   lab=>{lab.history[0].passed=true},lab=>{lab.history[0].marks[0][0].value=36},
   lab=>{lab.history[0].key='__proto__'},lab=>{lab.history[0].version=90},
   lab=>{lab.history.push(lab.history[0])},lab=>{lab.active.answers[0].plan='a'.repeat(8001)},
   lab=>{lab.active.answers[0].text='a'.repeat(16001)},lab=>{lab.active.answers[0].caret=99}
 ]){
   const copy=structuredClone(backup())
   tamper(copy.writingLab)
   assert.throws(()=>validate(copy),/laboratório/)
 }
})
