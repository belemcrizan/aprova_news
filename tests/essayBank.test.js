import test from 'node:test'
import assert from 'node:assert/strict'
import {catalog} from '../src/catalog.js'
import {essayBank} from '../src/essayBank.js'

const regular=essayBank.filter(p=>p.mode!=='rfb')
const technical=essayBank.filter(p=>p.mode==='rfb')
const byId=id=>essayBank.find(p=>p.id===id)
const normalize=s=>s.normalize('NFC').toLocaleLowerCase('pt-BR').replace(/\s+/g,' ').trim()
const total=rubric=>rubric.reduce((sum,criterion)=>sum+criterion.points,0)

test('Escrita · 42 células, uma proposta de treino e uma reserva inédita por célula',()=>{
 assert.equal(regular.length,84)
 for(const band of ['FI','FC','M','T','S','SA']){
  for(let level=1;level<=7;level++){
   const cell=regular.filter(p=>p.band===band&&p.level===level)
   assert.equal(cell.length,2,band+' D'+level)
   for(const [mode,suffix] of [['practice','P'],['exam','E']]){
    const proposal=cell.find(p=>p.mode===mode)
    assert.equal(proposal?.id,[band,'D'+level,suffix].join('.'))
    assert.equal(total(proposal.criteria),100,proposal.id)
   }
  }
 }
})

test('Escrita · autoria, vínculos curriculares e exemplos distintos incluindo as seis discursivas técnicas',()=>{
 const topics=new Set(catalog.modules.flatMap(m=>m.topics.map(t=>t.id)))
 const fields=['id','title','context','command','model','partial','poor','alternative','pitfall','help']
 for(const field of fields){
  const texts=essayBank.map(p=>normalize(p[field]))
  assert.ok(texts.every(Boolean),field)
  assert.equal(new Set(texts).size,essayBank.length,field)
 }
 for(const p of essayBank){
  assert.ok(topics.has(p.topicId),p.id)
  assert.equal(p.version,1)
  assert.ok(p.genre.trim()&&p.steps.length&&p.steps.every(s=>s.trim()),p.id)
  assert.equal(new Set([p.model,p.partial,p.poor].map(normalize)).size,3,p.id)
  assert.ok(p.criteria.length>=3&&p.criteria.some(c=>c.critical),p.id)
  assert.equal(new Set(p.criteria.map(c=>c.label)).size,p.criteria.length,p.id)
  for(const c of p.criteria){
   assert.ok(c.label.trim()&&c.expected.trim(),p.id)
   assert.ok(Number.isInteger(c.points)&&c.points>0,p.id)
   assert.equal(typeof c.critical,'boolean',p.id)
  }
  if(p.source){
   assert.equal(p.source.asOf,'19/03/2023')
   assert.ok(p.source.title.trim())
   assert.match(p.source.url,/^https:\/\/www\.planalto\.gov\.br\/ccivil_03\//)
  }
 }
})

test('Escrita · livros, aviso sem horário confirmado e média de concluídos com atrasos pendentes',()=>{
 const books=byId('FI.D2.P')
 assert.deepEqual(books.exact,{value:15-4,unit:'livros'})
 assert.deepEqual(books.criteria.map(c=>c.points),[35,40,25])
 assert.match(books.model,/11 livros/)
 assert.match(books.alternative,/11 \+ 4 = 15/)
 const notice=byId('M.D4.P')
 assert.match(notice.model,/\[horário a confirmar\]/)
 assert.match(notice.alternative,/confirmar 17h/)
 const delays=byId('S.D5.P')
 assert.equal(total(delays.referenceScale),30)
 assert.deepEqual(delays.referenceScale.map(c=>c.points),[8,5,5,8,4])
 assert.match(delays.context,/25%/)
 assert.match(delays.pitfall,/25%/)
 assert.match(delays.alternative,/taxa de conclusão/)
 assert.equal(total(delays.criteria),100)
})

test('Escrita · Receita, dois cadernos de 60 e dois de 30 pontos, cada questão com fonte e rubrica própria',()=>{
 assert.equal(technical.length,6)
 for(const [role,count] of [['auditor',2],['analista',1]]){
  for(const form of ['A','B']){
   const questions=technical.filter(p=>p.role===role&&p.form===form)
   assert.equal(questions.length,count)
   for(let i=1;i<=count;i++){
    const p=questions.find(q=>q.order===i)
    assert.equal(p?.id,['RFB',role,form,i].join('.'))
    assert.equal(p.band,'S')
    assert.ok(p.level>=5&&p.level<=7)
    assert.ok(p.source&&p.steps.length>=3,p.id)
    assert.equal(total(p.criteria),30,p.id)
   }
  }
 }
})
