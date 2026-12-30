import {test} from 'node:test'
import assert from 'node:assert/strict'
import {catalog} from '../src/catalog.js'
import {skillsBank,skillsExtra092,extendSkills092,skillPlan,skillsEvidence,startSkills,skillStep,skillSummary,
        skillBand092,skillPriority092,validateSkills} from '../src/skills091.js'
import {depthItems,documentaryBank,additionalBank,reinforcementBank} from '../src/depthData.js'
import {units09} from '../src/units09.js'

const byId=Object.fromEntries(catalog.modules.map(m=>[m.id,m]))
const goals=catalog.modules.flatMap(m=>m.topics.map(t=>t.id))
const now=1800000000000
const day=86400000
const spec={name:'Diagnóstico',topics:goals,size:20,source:'geral'}
const legacy={}
const old=startSkills(legacy,spec,now)
skillStep(legacy,'skip',now)
const bank=extendSkills092()
const index=new Map(bank.map(q=>[q.id,q]))
const current=s=>s.skills.sessions.at(-1)
const latest=s=>current(s).blocks.at(-1)
function respond(s,confidence='',hit=true){
 const b=latest(s)
 const item=index.get(b.ids.at(-1))
 b.draft=(item.answer+(hit?0:1))%3
 if(current(s).edition)b.certainty=confidence
 assert(skillStep(s,'confirm',now))
}

test('0.9.2 · 460 itens complementares e inéditos para completar os 594 tópicos em 60 disciplinas',()=>{
 assert.equal(extendSkills092(),bank)
 assert.equal(skillsBank.length,154)
 assert.equal(skillsExtra092.length,460)
 assert.equal(index.size,614)
 assert.equal(new Set(bank.map(q=>q.family)).size,614)
 assert.deepEqual(new Set(bank.map(q=>q.topic)),new Set(goals))
 assert.equal(new Set(bank.map(q=>q.module.slice(0,3))).size,60)
 assert.equal(new Set(skillPlan({},goals).slice(0,10).map(q=>q.axis)).size,10)
 const norm=s=>s.normalize('NFC').toLowerCase().replace(/[0-9]+/g,'#').replace(/[^\p{L}#]+/gu,' ').trim()
 const known=new Set([...depthItems,...documentaryBank,...additionalBank,...reinforcementBank,...Object.values(units09).flatMap(u=>u.questions),...skillsBank].map(q=>norm(q.prompt)))
 const axes=new Map(catalog.disciplines.map(d=>[d.id,d.axis]))
 for(const q of skillsExtra092){
   assert(byId[q.module].topics.some(t=>t.id===q.topic),q.topic)
   assert.equal(q.axis,axes.get(byId[q.module].discipline),q.id)
   assert.equal(q.id,'H092.'+q.topic.replace(/[DMT]/g,''))
   assert.equal(new Set(q.options).size,3,q.id)
   assert.equal(new Set(q.why).size,3,q.id)
   assert(q.why.every(w=>w.length>=18)&&q.options.every(v=>v.trim())&&q.options[q.answer],q.id)
   assert(q.demand&&q.level>=1&&q.level<=7,q.id)
   assert(!known.has(norm(q.prompt)),q.id)
   known.add(norm(q.prompt))
   if(q.axis==='VI')assert.match(q.source,/^https:\/\/www\.planalto\.gov\.br\//)
 }
 assert.equal(skillsExtra092.filter(q=>q.source).length,149)
})

test('0.9.2 · retoma dois blocos 0.9.1 na ordem original e inicia sessão nova sem reaproveitar questões',()=>{
 assert.equal(old.edition,undefined)
 assert.equal(old.blocks[0].ids.length,2)
 validateSkills(legacy,byId)
 const s=structuredClone(legacy)
 while(!current(s).closed){
   if(latest(s).closed)assert(skillStep(s,'next',now))
   else respond(s)
   validateSkills(s,byId)
 }
 const rows=skillsEvidence(s)
 assert(rows.length===20&&rows.every(r=>r.id.startsWith('H091.')))
 const fresh=startSkills(s,{...spec,topics:['D03.M01.T01']},now)
 assert.equal(fresh.edition,'0.9.2')
 assert.equal(fresh.requested,1)
 assert.equal(latest(s).ids[0],'H092.03.01.01')
 respond(s,'duvida')
 validateSkills(s,byId)
 assert.equal(skillsEvidence(s).at(-1).confidence,'duvida')
 assert.throws(()=>startSkills(s,{...spec,topics:['D03.M01.T01']},now))
})

test('0.9.2 · confiança é opcional, sai no branco, persiste na retomada e não muda notas nem revela respostas',()=>{
 const s={}
 startSkills(s,{...spec,topics:['D08.M07.T01'],size:5},now)
 respond(s,'duvida')
 latest(s).certainty='seguro'
 validateSkills(structuredClone(s),byId)
 assert.deepEqual(skillsEvidence(s),[])
 assert(skillStep(s,'skip',now))
 assert.deepEqual(latest(s).confidence,['duvida',''])
 respond(s)
 respond(s,'seguro')
 respond(s,'duvida')
 validateSkills(structuredClone(s),byId)
 const summary=skillSummary(skillsEvidence(s),now)
 assert.equal(summary.hits,4)
 assert.equal(summary.n,4)
 assert.equal(skillBand092(summary),'Indício inicial')
 for(const change of [
   copy=>current(copy).edition='0.9.3',copy=>current(copy).pace='extra',
   copy=>latest(copy).confidence.pop(),copy=>latest(copy).confidence[0]=2,
   copy=>latest(copy).confidence[1]='duvida',copy=>latest(copy).certainty='seguro',
   copy=>latest(copy).ids[0]='H092.03.01.01'
 ]){
   const copy=structuredClone(s)
   change(copy)
   assert.throws(()=>validateSkills(copy,byId))
 }
})

test('0.9.2 · prioridades proporcionais, janela de 30 dias e faixas por nível com cinco observações',()=>{
 const sample=(n,hits,days=0)=>Array.from({length:n},(_,i)=>({level:3,correct:i<hits,time:now-days*day}))
 const band=rows=>skillBand092(skillSummary(rows,now))
 assert(skillPriority092(sample(100,90),now)<skillPriority092(sample(5,0),now))
 assert(skillPriority092(sample(2,0),now)>skillPriority092(sample(2,0,8),now))
 assert.equal(skillPriority092([{time:now,blank:true},{time:now,assisted:true},{time:now,exposed:true},...sample(10,0,31)],now),0.5)
 assert.equal(band(sample(5,5,31)),'Sem evidência recente')
 assert.equal(band([...sample(4,4),{time:now,level:4,correct:true}]),'Indício inicial')
 assert.equal(band(sample(5,2)),'Precisa de base')
 assert.equal(band(sample(5,3)),'Em desenvolvimento')
 assert.equal(band(sample(5,4)),'Consistente na amostra')
 assert.equal(band(sample(5,5)),'Pronto para desafiar-se')
})

test('0.9.2 · recálculo independente de 15 aplicações numéricas',()=>{
 const check=(id,value)=>{
   const q=index.get('H092.'+id)
   assert.equal(q.options[q.answer],String(value),id)
 }
 check('08.03.01',12*18/6+' s')
 check('08.05.01',Math.floor(Math.sqrt(70))+' e '+Math.ceil(Math.sqrt(70)))
 check('09.01.02',Math.hypot(-5,12))
 check('09.04.02',(31-7)/4)
 check('09.04.03',6*2**2)
 check('09.06.01',7/0.5+' cm')
 check('09.07.02',(30*20*2/1000).toLocaleString('pt-BR')+' L')
 check('09.09.01',2+1)
 check('09.09.02',20-(4-5)**2+' m')
 check('10.05.02',1/(1/6+1/3)+' h')
 check('11.01.01',28*3)
 check('12.01.02',500/1.25)
 check('12.03.02','R$ '+(200-20)*0.9)
 check('14.01.02',45-17)
 check('14.02.02',20/4)
})

test('0.9.2 · dúvida voluntária pode adiar o aumento da faixa, sem alterar o resultado',()=>{
 const topic='D08.M07.T01'
 for(const [certainty,expected] of [['duvida',2],['seguro',4],['',4]]){
   const s={}
   startSkills(s,{...spec,topics:[topic],size:5},now)
   while(!current(s).closed)respond(s,certainty)
   assert.equal(skillSummary(skillsEvidence(s),now).hits,5)
   assert.equal(skillPlan(s,[topic],3,now)[0].level,expected)
 }
})
