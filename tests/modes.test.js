import test from 'node:test'
import assert from 'node:assert/strict'
import {catalog} from '../src/catalog.js'
import {corpus} from '../src/corpus.js'
import {focusModel,coverageOf,focusList,latestFocus,planFor,safeReference} from '../src/focus.js'
import {materialize} from '../src/expansion.js'
import {courseData} from '../src/courseData.js'
import {math} from '../src/math.js'
import {writingLessons} from '../src/writing.js'
import {studyMode,mastery,studyOrigin,canStudy,canWrite,writingCredit,plans,fresh,createSession,submit,assess,unlocked,passed,replaySession} from '../src/engine.js'
import {serializeProgress,restoreItems} from '../src/progress.js'
import {blueprints} from '../src/blueprints.js'
import {depthItems,documentaryBank} from '../src/depthData.js'
import {shuffle} from '../src/engine.js'
import {createCalibration} from '../src/calibration.js'

const model=focusModel(catalog,corpus,plans),content={...math,...materialize(courseData)}
const custom=(options={})=>({id:'foco-1234',name:'Plano',revision:1,school:'Superior',changed:12,
 date:'2027-02-15',agency:'',role:'',region:'',version:'',board:'',cutoff:'',changes:'',url:'',sourceId:'',
 preset:'balanced',days:[1,4],minutes:30,text:'',digest:'',selected:['D14','D08.M07','D14.M01.T01'],priority:['D08.M07.T01'],...options})
const start=(s,id='D14.M03',mode='exam')=>s.sessions[mode]=createSession(s,content,id,mode,7,'',94136)
function deliver(s,t,hits){
 for(const q of t.items.slice(0,hits))t.answers[q.id]=q.answer
 submit(s,t,content)
 submit(s,t,content)
}
test('MODE-01 · modo guiado é padrão. Todos os modos permitem acesso sem crédito',()=>{
 const s=fresh(),id='D14.M03'
 for(const old of [undefined,'unknown','constructor',{},null]){
  s.studyMode=old
  assert.equal(studyMode(s),'guided')
  assert(canStudy(s,id,content)&&!unlocked(s,id,content))
  assert.equal(start(s,id).module,id)
 }
 for(const mode of ['free','edital']){
  s.studyMode=mode
  assert.equal(canStudy(s,id,content),true)
  assert.equal(canStudy(s,'D99.M03',content),false)
  const t=start(s,id,'practice')
  assert(t.items.every(q=>q.level===7))
  deliver(s,t,5)
  assert(!passed(s,id)&&!unlocked(s,id,content)&&!mastery(s).size)
 }
})
test('MODE-03/05/06 · acesso direto, perfil alterado, nota preservada e retomada na matriz original',()=>{
 for(const [school,cut] of [['Fundamental incompleto',16],['Fundamental completo',16],['Médio',24],['Técnico',24],['Superior',24]]){
  const s=fresh(),id='D14.M03'
  s.profile.school=school;s.studyMode='free'
  const first=start(s)
  assert.equal(s.studied[id],undefined)
  s.studyMode='guided';s.profile.school=school==='Superior'?'Médio':'Superior'
  deliver(s,first,cut)
  assert.equal(s.history.length,1)
  assert.equal(mastery(s).size,0)
  assert.equal(mastery(s,school).get(id).ok,cut)
  s.profile.school=school
  assert(canStudy(s,id,content)&&!unlocked(s,id,content))
  assert(!passed(s,'D14.M01')&&!passed(s,'D14.M02')&&!unlocked(s,'D14.M04',content))
  s.studyMode='edital'
  const second=start(s)
  deliver(s,second,cut-1)
  assert(!assess(second).pass)
  assert.equal(mastery(s).get(id).id,first.id)
  assert.equal(s.history.length,2)
  const parsed=JSON.parse(serializeProgress(s,content)),back=fresh()
  for(const record of parsed.history){
    const original=replaySession(back,content,record)
    restoreItems(record,original,content);back.history.push(record)
  }
  assert.deepEqual(back.history,s.history)
  assert.throws(()=>replaySession(fresh(),content,{...first,origin:undefined}))
  assert.throws(()=>replaySession(fresh(),content,{...first,origin:{...first.origin,mode:'qualquer'}}))
 }
})
test('GATE-02 · acesso livre mantém crítica de Numeração, brancos e insuficiência de evidências',()=>{
 const s={...fresh(),studyMode:'free'}
 const exam=start(s,'D08.M01')
 const critical=exam.items.filter(q=>q.criticalSkill)
 assert.equal(critical.length,5)
 for(const item of exam.items.filter(q=>!critical.slice(3).includes(q)))exam.answers[item.id]=item.answer
 assert.equal(assess(exam).ok,28)
 assert.equal(assess(exam).pass,false)
 critical[3].void=true
 assert.throws(()=>submit(s,exam,content),/inconclusiva/)
 assert.equal(s.sessions.exam,exam)
 assert.equal(mastery(s).size,0)
 delete critical[3].void
 deliver(s,exam,0)
 assert.equal(mastery(s).size,0)
})
test('Oficinas diretas mantêm a nota e a revisão exigida sem aprovar a oficina anterior',()=>{
 const s=fresh(),id='D05.M05'
 assert(canWrite(s,id,writingLessons)&&!mastery(s).size)
 s.studyMode='edital'
 assert(canWrite(s,id,writingLessons))
 const evaluate=(score,needsReview)=>writingCredit(s.essays,id,{score,needsReview},studyOrigin(s))
 assert(!evaluate(79,false)&&!evaluate(100,true)&&evaluate(80,false))
 s.essays.push({id:'resposta-045',module:id,score:80,passed:true,pending:false,when:5,origin:studyOrigin(s)})
 s.studyMode='guided'
 assert(canWrite(s,id,writingLessons)&&canWrite(s,'D05.M04',writingLessons))
 assert.equal(mastery(s).size,1)
})
test('EDIT-01/02 · recortes se sobrepõem sem contar o mesmo módulo duas vezes',()=>{
 const s=fresh(),a=custom(),b=custom({id:'foco-1235',selected:['D08.M07','D37.M01']})
 s.focuses=[a,b,{...a,revision:2,version:'retificação'}];s.activeFocus=a.id;s.studyMode='edital'
 model.validate(s)
 assert.equal(focusList(s).length,2)
 assert.equal(latestFocus(s).revision,2)
 const t=start(s,'D08.M07')
 const snapshot=structuredClone(t.origin)
 s.activeFocus=b.id
 deliver(s,t,24)
 assert.deepEqual(t.origin,snapshot)
 for(const f of focusList(s)){
  const x=coverageOf(model.detail(f),mastery(s),['D08.M07'])
  assert.equal(x.proven.length,1);assert.equal(x.withForm,1)
 }
 assert.equal(mastery(s).size,1)
 assert.throws(()=>model.validate({...s,focuses:[a,b]}))
})
test('EDIT-03/04 · exclusão justificada, pendências visíveis, links externos seguros e versões',()=>{
 const text='Porcentagem | D08.M07.T01.O1 | full | p. 2\nNorma local\nCargo | | excluded | p. 3 | Específico\nMédia | D14.M01 | partial'
 const f=custom({text})
 const c=coverageOf(model.detail(f),new Map(),[])
 assert.deepEqual([c.total,c.inScope,c.mapped,c.counts.partial,c.counts.excluded,c.counts.unmapped],[4,3,1,1,1,1])
 for(const link of ['javascript:alert(1)','data:text/html,test','https://user:x@host.test/','/local'])assert(!safeReference(link))
 for(const entry of ['Tema | D99 | full','Tema | | excluded','Tema | | full','Tema | D08 | outro'])assert.throws(()=>model.parseRequirements(entry))
 for(const patch of [{minutes:0},{days:[7]},{date:'2027-02-29'},{sourceId:'Falso'},{url:'javascript:void(0)'},{selected:['D99']}]){
   assert.throws(()=>model.validateFocus(custom(patch)))
 }
 for(const doc of corpus){
  const sample=custom({selected:[],priority:[],sourceId:doc.id,school:doc.school,agency:doc.institution,role:doc.role,board:doc.board,version:String(doc.version),url:doc.url||doc.documents[0].url})
  model.validateFocus(sample)
  assert.throws(()=>model.validateFocus({...sample,role:"Cargo falso"}))
  assert(model.detail(sample).selected.length>0)
 }
})
test('PLAN-01/02 · plano cabe na disponibilidade e acolhe adiamento, prioridade e pausa sem crédito',()=>{
 const f=custom(),detail=model.detail(f),today='2027-01-04'
 const msg={weekday:1,today,due:new Set(['D14.M01']),wrong:new Set(),studied:{},credits:new Map()}
 const plan=planFor(f,detail,msg)
 assert.equal(plan.total,30);assert.equal(plan.fit.length,2);assert(plan.remaining>0)
 assert.equal(plan.fit[0].topic,'D08.M07.T01')
 const edits={day:today,top:[plan.candidates.at(-1).topic],deferred:['D08.M07.T01']}
 const edited=planFor(f,detail,{...msg,edits})
 assert.equal(edited.fit[0].topic,edits.top[0]);assert(!edited.fit.some(t=>t.topic===edits.deferred[0]))
 assert.equal(planFor(f,detail,{...msg,weekday:0}).total,0)
 assert.equal(msg.credits.size,0)
})
test('SIM-01/02/03 · os 690 itens iniciais e os novos permitem treino sem repetição oculta',()=>{
 const all=[...depthItems,...documentaryBank],cal=createCalibration(catalog,blueprints,all,plans,shuffle)
 assert.equal(new Set(all.map(q=>q.id)).size,all.length)
 const params={board:'B02',school:'Médio',area:'',size:10,repeat:false,target:3,topics:['D08.M07.T01']}
 assert.throws(()=>cal.make([],params,()=>true,12),/Há 1 questões/)
 const study=cal.make([],{...params,topics:null,size:120},()=>true,183)
 assert.equal(study.ids.length,120)
 assert.equal(cal.score(study).blank,120)
 study.marks=study.ids.map((_,i)=>i===3)
 cal.validate([study])
 assert.throws(()=>cal.validate([{...study,marks:[1]}]))
 const small=cal.make([],{...params,size:1},()=>true,233)
 assert.equal(small.ids[0].slice(0,11),'D08.M07.T01')
})

test('MODE-07 · a volta ao modo guiado permite recuperar um erro real da prova direta sem aprovar o módulo',()=>{
 const s=fresh(),id='D14.M03'
 s.studyMode='free'
 const exam=start(s,id)
 deliver(s,exam,0)
 s.studyMode='guided'
 const q=exam.items[0]
 assert.throws(()=>createSession(s,content,id,'practice',q.level,'habilidade diferente'))
 const retry=s.sessions.practice=createSession(s,content,id,'practice',q.level,q.skill)
 deliver(s,retry,5)
 assert(!passed(s,id)&&canStudy(s,id,content)&&!mastery(s).size)
 assert.equal(start(s,id).module,id)
})
