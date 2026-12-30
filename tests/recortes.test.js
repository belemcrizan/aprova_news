import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {additionalCorpus} from '../src/additional.js'
import {extraLinks} from '../src/extraLinks.js'
import {documentaryItems} from '../src/corpus.js'
import {catalog} from '../src/catalog.js'
import {blueprints} from '../src/blueprints.js'
import {additionalBank,depthData,depthItems,documentaryBank} from '../src/depthData.js'
import {createCalibration} from '../src/calibration.js'
import {fresh,mastery,plans,shuffle} from '../src/engine.js'

const raw=readFileSync(new URL('../content/trilhas/adicional.banco',import.meta.url),'utf8')
const docs=additionalCorpus.map(c=>({...c,requirements:extraLinks[c.id]}))
const all=[...depthItems,...documentaryBank,...additionalBank]
const cal=createCalibration(catalog,blueprints,all,plans,shuffle)
const key=(id,n)=>additionalBank.find(q=>q.id.endsWith('.DOC.'+id+'.'+String(n).padStart(2,'0'))).options[0]
const amount=(id,n)=>Number(key(id,n).replace(/^R\$ /,'').replaceAll('.','').replace(',','.').split(' ')[0].replace('%',''))

test('Seis recortes novos têm vinte famílias por prova, comentários individuais e vínculos localizáveis',()=>{
 assert.deepEqual(additionalBank,documentaryItems(raw,docs,'adicional.banco'))
 assert.equal(additionalBank.length,120)
 assert.equal(new Set(additionalBank.map(q=>q.family)).size,90)
 assert.equal(new Set(all.map(q=>q.id)).size,all.length)
 assert.equal(new Set(all.map(q=>q.prompt.normalize('NFC').toLowerCase().replace(/\s+/g,' '))).size,all.length)
 assert.deepEqual(Object.keys(extraLinks),docs.map(d=>d.id))
 for(const d of docs){
   const cases=additionalBank.filter(q=>q.corpusId===d.id)
   const topics=d.requirements.flatMap(r=>r.topics)
   assert.equal(topics.length,20,d.id)
   assert.equal(new Set(topics).size,20,d.id)
   assert.equal(cases.length,20,d.id)
   assert.deepEqual(cases.map(q=>q.family),topics)
   for(const [i,req] of d.requirements.entries()){
     assert.equal(req.id,d.id+'.S'+(i+1))
     assert.equal(req.status,'partial')
     assert.ok(req.title&&req.locator&&req.note&&req.scope==='U')
     assert.ok(d.documents.some(doc=>doc.id===req.documentId&&doc.url.startsWith('https://')))
   }
   for(const [i,q] of cases.entries()){
     assert.equal(q.id,q.topicId+'.DOC.'+d.id+'.'+String(i+1).padStart(2,'0'))
     assert.ok(d.requirements.find(r=>r.id===q.requirementId)?.topics.includes(q.topicId))
     assert.ok(depthData[q.topicId]&&q.reason&&q.levelReason&&q.skill)
     assert.equal(q.bank,'simulado')
     assert.equal(q.review,'pending')
     assert.equal(new Set(q.options).size,5)
     assert.equal(new Set(q.distractions).size,4)
     assert.doesNotMatch(q.reason,/\d\s*[*/]\s*\d/)
   }
 }
})

test('A chave de cada caso é preservada em quatro e cinco opções e em julgamento, nos 32 perfis',()=>{
 for(const b of blueprints)for(const item of additionalBank){
   const q=cal.question(b.id,80803,item.id)
   assert.equal(new Set(q.options).size,b.choices)
   const correct=item.options[0]
   assert.equal(q.options[q.answer],b.choices===2?(q.proposal===correct?'Certo':'Errado'):correct)
   for(const index of q.layout[1])if(index!==0)assert.ok(item.distractions[index-1])
 }
})

test('Cada caderno admite retomada, expõe falta de estoque, respeita isolamento e não concede domínio',()=>{
 for(const c of docs){
   const state=fresh(),scheduled={board:c.board,school:c.school,document:c.id,area:'',target:3,repeat:false}
   const make=(size,history=[],repeat=false)=>cal.make(history,{...scheduled,size,repeat},()=>true,7145,121)
   const round=make(20)
   state.mocks=[round]
   round.selection={kind:'document',document:c.id,subject:'',exact:false}
   round.marks=round.ids.map((_,i)=>i===7)
   round.pos=7
   assert.equal(new Set(round.ids.map(id=>cal.bank.get(id).family)).size,20)
   const first=round.ids.map(id=>cal.question(c.board,round.seed,id))
   assert.ok(first.every(q=>q.item.corpusId===c.id&&q.options.length===c.blueprint.choices))
   round.answers=first.map((q,i)=>i<7?q.answer:null)
   cal.validate(JSON.parse(JSON.stringify(state.mocks)))
   assert.equal(cal.score(round).correct,7)
   assert.throws(()=>cal.validate([{...round,selection:{...round.selection,document:'RASCUNHO'}}]))
   assert.throws(()=>make(30),/20 questões/)
   assert.throws(()=>make(1,state.mocks))
   round.answers=first.map(q=>q.answer)
   round.finished=122
   const result=cal.score(round)
   assert.equal(result.correct,20)
   assert.equal(result.net,20)
   assert.equal(mastery(state).size,0)
   assert.equal(state.history.length,0)
   assert.throws(()=>make(1,state.mocks),/0 questões/)
   assert.equal(make(20,state.mocks,true).ids.length,20)
 }
})

test('Perolândia e UFPR · conferir operações, proporções, tempo e frequências sem usar o gerador',()=>{
 const p=n=>amount('PEROLANDIA24',n)
 const u=n=>amount('UFPR23',n)
 assert.deepEqual([11,12,13,14,15,17,18,19,20].map(p),[
  Math.trunc(3482/100)%10*100,6*8+5,Math.ceil(38/6),5/20*100,2000/250,20-3*4.5,9/3*5,58-46,2*(6+4)])
 const elapsed=(10*60+15)-(8*60+45)
 assert.equal(key('PEROLANDIA24',16),Math.trunc(elapsed/60)+' hora e '+elapsed%60+' minutos')
 const unknown=Array.from({length:20},(_,n)=>n).filter(k=>(2*4+3*8+10*k)/(5+k)===8)
 assert.deepEqual(unknown,[u(11)])
 assert.deepEqual([8,9,10,12,13,14,15].map(u),[
  1440*5/(3+5+8),(150-120)*100/150,40*25*30*0.6/1000,14+3*7,12*9-10*7,800*(15+25)/100,(17+35)/2])
 assert.equal(key('UFPR23',19),'=B4*$F$1')
})

test('Receita e UFERSA · conferir médias, dispersão, multiplicidade, competência e mensuração',()=>{
 const f=n=>amount('RFB22',n)
 assert.equal(f(8),(18*40+13*60)/100)
 assert.equal(f(9),100*(60+50-15)/200)
 const population=[2,4,4,6],mean=population.reduce((a,b)=>a+b)/population.length
 const variance=population.reduce((a,b)=>a+(b-mean)**2,0)/population.length
 assert.equal(key('RFB22',10),'√'+variance+' minutos')
 assert.equal(f(11),(180+20)-(110+20))
 const joined=['A','B','C'].flatMap(id=>{
   const lines=['A','A','B','B','B'].filter(x=>x===id)
   return lines.length?lines:[null]
 })
 assert.equal(f(17),joined.length)
 assert.match(key('RFB22',19),/60% para 80%/)
 assert.equal(90*0.25+50*0.75,60)
 assert.equal(90*0.75+50*0.25,80)
 assert.equal(amount('UFERSA24',11),86+54)
 assert.equal(amount('UFERSA24',13),(54000-6000)/(4*12)*6)
 assert.match(key('UFERSA24',20),/patrimonial não muda/)
})

test('SEF/MG · conferir todas as ordens possíveis e recalcular os resultados em reais',()=>{
 function permutations(s){
  return s?[...s].flatMap(l=>permutations(s.replace(l,'')).map(p=>l+p)):['']
 }
 const valid=permutations('ABCD').filter(s=>s.includes('DB')&&s.indexOf('A')<s.indexOf('C')&&s[3]!=='C'&&s[0]!=='D')
 assert.deepEqual(valid,[key('SEFMG22',7).replaceAll(', ','')])
 const v=n=>amount('SEFMG22',n)
 const cents=n=>Math.round(100*n)/100
 assert.equal(v(5),2*(130-18)-78-59)
 assert.equal(v(11),150+30-20-(90-20))
 assert.equal(v(14),12000/12*3)
 assert.equal(140-2*v(15),20+3*v(15))
 assert.equal(v(16),cents(100*(1.02**2-1)))
 assert.equal(v(17),cents(1000*1.1**2+1100*1.1))
 assert.equal(v(18),cents(1260-1260/1.06))
 assert.equal(v(19),24000/12+(24000-3*24000/12)*0.01)
 assert.equal(v(20),cents(5500/1.1+(6292-12100)/1.1**2))
})
