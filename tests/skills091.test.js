import {test} from 'node:test'
import assert from 'node:assert/strict'
import {catalog} from '../src/catalog.js'
import {skillsBank,skillPlan,skillsEvidence,startSkills,skillStep,skillSummary,validateSkills} from '../src/skills091.js'
import {corpus} from '../src/corpus.js'
import {additionalCorpus} from '../src/additional.js'
import {extraLinks} from '../src/extraLinks.js'
import {depthItems,documentaryBank,additionalBank,reinforcementBank} from '../src/depthData.js'
import {units09} from '../src/units09.js'
import {fresh} from '../src/engine.js'

const documents=[...corpus,...additionalCorpus.map(d=>({...d,mockRequirements:extraLinks[d.id]}))]
const byId=Object.fromEntries(catalog.modules.map(m=>[m.id,m]))
const all=[...new Set(skillsBank.map(q=>q.topic))]
const byKey=new Map(skillsBank.map(q=>[q.id,q]))
const spec={name:'Exemplo',topics:all,size:5,source:'geral'}
const time=1800000000000
const simulate=(s,hit=true,now=time)=>{
 const b=s.skills.sessions.at(-1).blocks.at(-1)
 const item=byKey.get(b.ids.at(-1))
 b.draft=(item.answer+(hit?0:1))%3
 assert(skillStep(s,'confirm',now))
}
test('Habilidades · banco próprio, tópicos reais, famílias, justificativas e faixas',()=>{
 const norm=s=>s.normalize('NFC').toLowerCase().replace(/[0-9]+/g,'#').replace(/[^\p{L}#]/gu,' ')
 const known=new Set([...depthItems,...documentaryBank,...additionalBank,...reinforcementBank,...Object.values(units09).flatMap(u=>u.questions)].map(q=>norm(q.prompt)))
 assert.equal(skillsBank.length,154)
 assert.equal(byKey.size,skillsBank.length)
 assert.equal(all.length,134)
 assert.equal(new Set(skillsBank.map(q=>q.axis)).size,10)
 assert.equal(new Set(skillsBank.map(q=>q.level)).size,7)
 assert.equal(new Set(skillsBank.map(q=>q.family)).size,skillsBank.length)
 for(const q of skillsBank){
   assert.equal(byId[q.module].topics.some(t=>t.id===q.topic),true,q.id)
   assert.equal(catalog.disciplines.find(d=>d.id===byId[q.module].discipline).axis,q.axis,q.topic)
   assert.equal(new Set(q.options).size,3)
   assert.equal(new Set(q.why).size,3)
   assert(q.why.every(x=>x&&x.length>=18)&&q.options[q.answer],q.id)
   assert.equal(known.has(norm(q.prompt)),false,q.id)
   known.add(norm(q.prompt))
   if(q.axis==='VI')assert.match(q.source,/^https:\/\/www\.planalto\.gov\.br\//)
 }
 const first=skillPlan({},all).slice(0,10)
 assert.equal(new Set(first.map(x=>x.axis)).size,10)
})
test('Habilidades · todos os tópicos explicitamente mapeados nos dez recortes e lacunas fora da seleção',()=>{
 assert.equal(documents.length,10)
 for(const d of documents){
   const topics=[...new Set([...d.requirements,...(d.mockRequirements||[])].flatMap(r=>r.topics))]
   const plan=skillPlan({},topics)
   assert(plan.length>=20,d.id)
   assert.deepEqual(new Set(plan.map(q=>q.topic)),new Set(topics),d.id)
   const state=fresh()
   const current=startSkills(state,{source:d.id,name:d.title,topics,size:30},time)
   assert.equal(current.requested,Math.min(plan.length,30))
   validateSkills(state,byId,documents)
 }
 assert.throws(()=>startSkills({}, {...spec,topics:['D03.M01.T01']}))
})
test('Habilidades · amostras de 5, 10, 20, 30, 40 e 60, sem revelar bloco aberto, com retomada e sem domínio',()=>{
 for(const size of [5,10,20,30,40,60]){
   const s=fresh(),before=JSON.stringify(s)
   const exam=startSkills(s,{...spec,size},time)
   assert.equal(skillStep(s,'confirm',time),false)
   while(!exam.closed){
     const b=exam.blocks.at(-1)
     const n=skillsEvidence(s).length
     if(b.closed)assert(skillStep(s,'next',time))
     else{
       simulate(s,true)
       assert.equal(skillsEvidence(s).length,b.closed?n+b.ids.length:n)
     }
     validateSkills(JSON.parse(JSON.stringify(s)),byId,documents)
   }
   const rows=skillsEvidence(s)
   assert.equal(rows.length,size)
   assert(rows.every(x=>x.correct&&!x.assisted&&!x.blank&&!x.exposed))
   assert.equal(new Set(rows.map(x=>x.family)).size,size)
   assert.equal(skillStep(s,'finish'),false)
   delete s.skills
   assert.equal(JSON.stringify(s),before)
 }
})
test('Habilidades · apoio e brancos fora da evidência, limiar por faixa, recência e reteste sem repetição',()=>{
 const s=fresh(),topic='D08.M07.T01',config={...spec,topics:[topic]}
 const first=startSkills(s,config,time)
 assert.equal(skillStep(s,'skip',time),true)
 assert.equal(skillStep(s,'help',time),true)
 simulate(s,true)
 skillStep(s,'finish',time)
 assert.equal(first.closed,true)
 const prior=skillsEvidence(s)
 const st=skillSummary(prior,time)
 assert.equal(st.assisted,3)
 assert.equal(st.blank,2)
 assert.equal(st.n,0)
 assert.equal(st.status,'Não avaliado')
 const next=startSkills(s,config,time)
 while(!next.closed)simulate(s,true)
 const now=skillsEvidence(s)
 assert.equal(skillSummary(now,time).n,5)
 assert.equal(skillSummary(now,time+31*86400000).n,0)
 assert.equal(skillSummary(now,time).status,'Indício inicial')
 const other=fresh()
 const goal=startSkills(other,config,time)
 while(!goal.closed)simulate(other,true)
 const measured=skillSummary(skillsEvidence(other),time)
 assert.equal(measured.status,'Desempenho observado')
 assert.equal(measured.levels[0].level,3)
 assert.equal(measured.levels[0].n,5)
 assert.equal(skillPlan(other,[topic],3,time)[0].level,4)
 assert(!skillPlan(other,[topic]).some(x=>skillsEvidence(other).some(y=>x.family===y.family)))
 const last=startSkills(s,{...config,size:60},time)
 assert.equal(last.requested,skillPlan({},[topic]).length-now.length)
 while(!last.closed)simulate(s,false)
 assert.deepEqual(skillPlan(s,[topic]),[])
 assert.throws(()=>startSkills(s,config,time))
})
test('Habilidades · validação de versão, escopo, integridade de bloco, chaves desconhecidas e legado',()=>{
 const s=fresh()
 validateSkills(s)
 const first=startSkills(s,spec,time)
 simulate(s)
 assert.equal(first.closed,false)
 for(const change of [
   x=>x.version=200,x=>x.sessions[0].blocks[0].picks.push(2),x=>x.sessions[0].blocks[0].ids.reverse(),
   x=>x.sessions[0].blocks[0].draft='1',x=>x.sessions[0].source='UFPR23',x=>x.sessions[0].topics.push('D99.M99.T99'),
   x=>x.sessions[0].hidden=['<script>'],x=>x.sessions[0].grade=100,x=>x.sessions[0].closed=true
 ]){
   const copy=structuredClone(s)
   change(copy.skills)
   assert.throws(()=>validateSkills(copy,byId,documents))
 }
})
test('Habilidades · recálculo de 14 aplicações de proporcionalidade sem recorrer às chaves',()=>{
 const resolve=(id,value)=>{
   const q=byKey.get('H091.'+id)
   assert.equal(q.options[q.answer],String(value),id)
 }
 resolve('porcento',120*15/100)
 resolve('pontos',1/(5-1)*100+'%')
 resolve('ritmo',6*15/10)
 resolve('divisao',99/11*4)
 resolve('concentracao',(3*10+2*25)/5+'%')
 resolve('descontos',100-90*7/10+'%')
 resolve('pessoas',45-2*18)
 resolve('escalas',7.5*200/100)
 resolve('ajuste','16 e 2/3 por cento')
 resolve('trocaAgua','1/3')
 resolve('producao',12*15/12)
 resolve('capacidade',(480/0.6-480)+' litros')
 resolve('etapas',Math.round(1200/(0.5-0.7*2/3)).toLocaleString('pt-BR'))
 resolve('pondera',(0.45*80+0.55*50).toLocaleString('pt-BR')+'%')
})
