import {essayBank,writing092} from './essayBank.js'
import {createEssayLab} from './essayLab.js'
import {focusModel,latestFocus,focusList,coverageOf,planFor,mappingLabels,safeReference} from './focus.js'
import {booksA094} from './booksA094.js'
import {booksB094} from './booksB094.js'
import {booksC094} from './booksC094.js'
import {booksExtra094} from './booksExtra094.js'
import {maps094} from './maps094.js'
import {panels094} from './panels094.js'
import {validateReader094,bookUI094} from './reader094.js'
import {courseIndex,searchCourses,searchText,searchTerms} from './experience.js'
import {mappingTools,bindMapping,filterDocuments} from './mapping.js'
import {budgetLab,bindBudget} from './budget.js'
import {focusUI} from './plan.js'
import {lessonGoal,lessonPart} from './sectionNames.js'
import {humanize,spokenMath} from './human.js'
import {extraLinks} from './extraLinks.js'
import {memoryUI} from './memory.js'
import {corpus} from './corpus.js'
import {additionalCorpus} from './additional.js'
import {registerEdition,asJudgment} from './editorial.js'
import {independentData} from './independentData.js'
import {registerIndependent} from './independent.js'
import {centerItems} from './centerCases.js'
import {measureItems} from './measures.js'
import {attachReserves} from './reserves.js'
import {languageModules,languageForm} from './languageForms.js'
import {placeForm} from './placeForms.js'
import {calculationModules,calculationForm} from './calculationForms.js'
import {evidenceForm} from './evidence.js'
import {evidenceData} from './evidenceData.js'
import {formModules,passageForm} from './forms.js'
import {adminCases} from './courtAdmin091.js'
import {extraCourts} from './courtExtras091.js'
import {stfCases} from './courtSTF091.js'
import {tstCases} from './courtTST091.js'
import {tribunalUI,tribunalEditions,expandCourts} from './tribunais.js'
import {general092} from './general092.js'
import {general091} from './general091.js'
import {reasons091} from './reasons091.js'
import {notesB091} from './notesB091.js'
import {notesC091} from './notesC091.js'
import {notesD091} from './notesD091.js'
import {notes091} from './notes091.js'
import {comments091} from './comments091.js'
import {mockComments09} from './mockComments09.js'
import {art093,artPaper093,artLabels093} from './art093.js'
import {scenes093} from './scenes093.js'
import {labs093,lab093,bindLabs093} from './labs093.js'
import {nav093,visualUI093} from './visual093.js'
import {schoolUI,validateSchool,tutorGuard} from './school092.js'
import {cases092} from './cases092.js'
import {pairs092} from './pairs092.js'
import {deepPairs} from './deepPairs091.js'
import {units09} from './units09.js'
import {reverseUI,validateReverse} from './reverse09.js'
import {studyUI} from './study.js'
import {createCalibration} from './calibration.js'
import {blueprints} from './blueprints.js'
import {depthData,depthItems,documentaryBank,additionalBank,reinforcementBank} from './depthData.js'
import {proportionLab,bindProportion} from './proportion.js'
import {textLab,bindTextLab} from './textlab.js'
import {sizes,readingPreferences,applyReading,readingForm,previewReading,starterGuide,explainChoice,localReader,spell,difficultyHelp,recoverySummary} from './support.js'
import {guides} from './guides.js'
import {numberLab,bindNumbers} from './numbers.js'
import {serializeProgress,restoreItems,portableBackup,resumeExam,resumeMocks} from './progress.js'
import {courseData} from './courseData.js'
import {materialize} from './expansion.js'
import {references} from './references.js'
import {catalog} from './catalog.js'
import {icons} from './icons.js'
import {extendSkills092,skillsUI,validateSkills,skillsEvidence} from './skills091.js'
import {statsUI} from './stats091.js'
import {lessons091,cardFor,units091,percentVariants} from './learn091.js'
import {reading} from './reading.js'
import {math} from './math.js'
import {portuguese} from './portuguese.js'
import {writing,writingLessons,review} from './writing.js'
import {confirmAnswer,validateConfirmations,allowConsultation,studyModes,studyMode,studyOrigin,originMode,mastery,canStudy,canWrite,guidedWriting,writingCredit,shuffle,levels,plans,formats,fresh,uid,day,previous,attempts,reviewPlan,passed,unlocked,assess,score,submit,createSession,replaySession} from './engine.js'

extendSkills092()
const units={...units09,...units091,...deepPairs,...pairs092,'D08.M07':{...units09['D08.M07'],variants:percentVariants}}
const $=q=>document.querySelector(q)
const root=$('#app'),modal=$('#modal'),storageKey='aprova.news.estudos.v1'
const expanded=materialize(courseData)
const content={...portuguese,...math,...reading,...expanded}
const objectiveIds=attachReserves(content,{courseData,evidenceData,evidenceForm,formModules,passageForm,
 languageModules,languageForm,calculationModules,calculationForm,placeForm})
registerEdition(content,courseData,evidenceData,measureItems,centerItems,catalog)
registerIndependent(content,courseData,independentData,lessonPart,catalog)
const lessons={...content,...writingLessons}
const byId=Object.fromEntries(catalog.modules.map(m=>[m.id,m]))
const subjects=Object.fromEntries(catalog.disciplines.map(d=>[d.id,d]))
const listModules=id=>catalog.modules.filter(m=>m.discipline===id)
const mini=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()
const esc=t=>String(t??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;')
const pad=n=>String(n).padStart(2,'0')
const dt=t=>new Date(t).toLocaleDateString('pt-BR',{day:'2-digit',month:'short',year:'numeric'})
const pct=(a,b)=>b?Number((100*a/b).toFixed(2)).toLocaleString('pt-BR')+'%':'—'
const icon=(id,size=20)=>`<svg width="${size}" height="${size}" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${(icons[id]||icons.BookOpen).map(([tag,attrs])=>`<${tag} ${Object.entries(attrs).map(([k,v])=>k+'="'+v+'"').join(' ')}/>`).join('')}</svg>`
const link=(to,label,cls='btn')=>`<a class="${cls}" href="#${esc(to)}">${label}</a>`
const button=(act,label,cls='btn',attrs='')=>`<button type="button" data-do="${esc(act)}" class="${cls}" ${attrs}>${label}</button>`
const close=()=>button('close',icon('X'),'icon','aria-label="Fechar"')
const opt=(arr,sel)=>arr.map(x=>`<option ${x===sel?'selected':''} value="${esc(x)}">${esc(x)}</option>`).join('')
const badge=(ic,color='jade')=>`<span class="tile ${color}">${icon(ic,23)}</span>`
const subIcon=id=>badge(...({D01:['BookA','blue'],D02:['BookOpen','jade'],D08:['Calculator','orange'],D05:['PenLine','purple']}[id]||['BookOpen','jade']))
const row=(ic,title,sub,trail=icon('ChevronRight',18))=>`${ic}<span class="grow"><b>${esc(title)}</b><small>${esc(sub)}</small></span>${trail}`
const empty=(ic,t,s,cta='')=>`<div class="card empty">${badge(ic)}<h2>${t}</h2><p>${s}</p>${cta}</div>`
const back=(target,label)=>link(target,icon('ArrowLeft',17)+esc(label),'back')
const title=(heading,sub='',act='')=>`<div class="title"><div><h1>${esc(heading)}</h1>${sub?`<p>${esc(sub)}</p>`:''}</div>${act}</div>`
const cardhead=(h,cta='')=>`<div class="spread gap"><h2>${h}</h2>${cta}</div>`
let blocked=false,state=fresh(),rows=[],due=[],filter={text:'',axis:'',ready:false},stored='',flashTimer
const can=id=>canStudy(state,id,content)
const wrote=id=>state.essays.some(e=>e.module===id&&e.passed)
const signed=id=>id.startsWith('D05')?wrote(id):passed(state,id)
const openable=id=>id.startsWith('D05')?canWrite(state,id,writingLessons):can(id)
const guidedEligible=id=>id.startsWith('D05')?guidedWriting(state.essays,id):unlocked(state,id,content)
const independentExam=()=>state.sessions.exam&&!state.sessions.exam.consultation
function notify(message){
 const node=$('#flash')
 node.textContent=message
 node.className='visible'
 clearTimeout(flashTimer);flashTimer=setTimeout(()=>node.className='',4300)
}
const boardLabel=()=>state.profile.board==='Outra banca'&&state.profile.custom?.trim()?state.profile.custom.trim():state.profile.board
const reader=localReader(notify,icon,spokenMath)
const visual=visualUI093({getState:()=>state,esc,link,icon,title,reader,subjects,byId,depthData,art093,artPaper093,
 artLabels093,scenes093,labs093,lab093,bindLabs093,tutorGuard,humanize})
visual.watch(root)
const documents=[...corpus,...additionalCorpus.map(c=>({...c,mockRequirements:extraLinks[c.id]}))]
const model=focusModel(catalog,documents,plans)
const planner=focusUI({maps094,mappingTools,bindMapping,filterDocuments,catalog,corpus:documents,depthData,model,latestFocus,focusList,coverageOf,planFor,mappingLabels,safeReference,
 getState:()=>state,getReview:()=>({rows,due}),formModules:objectiveIds,subjects,byId,content,blueprints,plans,studyModes,studyMode,mastery,day,uid,
 title,link,row,badge,button,back,dt,pct,esc,icon,go,render,save,notify,download})
const memory=memoryUI({moreCases:true,catalog,depthData,lessonCases:Object.fromEntries(Object.entries(content).map(([id,l])=>[id,lessons091(id,l)])),esc,link,button,title,back,icon,uid,save,render,go,pop,notify,reader,download,
 getState:()=>state,getFocus:planner.scope,getErrors:()=>rows.filter(r=>!r.correct).map(r=>r.s.module),canRead:openable})
const calibration=createCalibration(catalog,blueprints,[...depthItems,...documentaryBank,...additionalBank,...reinforcementBank,...general091,...general092],plans,shuffle)
expandCourts(id=>[...adminCases(id),...extraCourts(id),...tstCases(id),...stfCases(id)])
const skills=skillsUI({visual,units,tribunalEditions,getState:()=>state,esc,link,title,subjects,byId,render,go,save,notify,dt,reader,download,documents,
 scope:()=>{const f=latestFocus(state);return f?{name:f.name,selected:model.detail(f).selected}:null}})
const stats=statsUI({getState:()=>state,esc,link,subjects,byId,dt,pct,download,calibration,tribunalEditions,skillsEvidence,units})
const tribunals=tribunalUI({visual,esc,link,title,getState:()=>state,save,reader})
const study=studyUI({visual,mockComments09:{...mockComments09,...comments091,...notes091,...reasons091,...notesB091,...notesC091,...notesD091},calibration,corpus:documents,planner,studyOrigin,originMode,getErrors:()=>rows.filter(r=>!r.correct),depthData,catalog,blueprints,byId,subjects,levels,difficultyHelp,
 esc,back,link,button,row,badge,title,icon,dt,pct,readingList,openable,shuffle,getState:()=>state,save,go,pop,render,notify,download,humanize,reverseShortcut:id=>reverse.shortcut(id,'btn ghost')})
const essayLab=createEssayLab({bank:[...essayBank,...writing092],getState:()=>state,save,go,render,notify,esc,link,button,back,title,icon,download,uid,pop})
const reverse=reverseUI({visual,bank:units,depthData,getState:()=>state,esc,link,back,button,title,icon,subjects,byId,render,go,save,notify,dt,reader,
 scope:()=>{const f=latestFocus(state);return f?new Set(model.detail(f).selected):null},
 errors:()=>rows.filter(r=>!r.correct).map(r=>r.s.module)})
const school=schoolUI({visual,getState:()=>state,rows:()=>rows,save,esc,link,button,title,icon,byId,subjects,depthData,cases092,units,lessonView,readingList,reader,download,humanize,dt,documents})
const articles={...booksA094,...booksB094,...booksC094,...booksExtra094}
const books=bookUI094({catalog,byId,subjects,lessons,lessonView,articles,depthData,visual,cases092,
 documents,maps094,mappingLabels,scope:planner.scope,activePlan:planner.active,link,esc,icon,button,go,getState:()=>state,save,title,reader,notify,download,
 tutorGuard,searchTerms,searchText,readingList,panels:panels094,
 reversePath:id=>units[id]?id:units[id.slice(0,7)]?.topic===id?id.slice(0,7):null})
let partToFocus=0
function validData(x){
 const cleanId=id=>typeof id==='string'&&/^[a-z0-9-]{8,80}$/i.test(id)
 const bag=obj=>obj&&typeof obj==='object'&&!Array.isArray(obj)
 const requireValid=cond=>{if(!cond)throw Error('Cópia de dados inconsistente.')}
 if(x?.version!==1||!x.profile||!Object.hasOwn(plans,x.profile.school)||!formats.includes(x.profile.format)||!Array.isArray(x.history)||!Array.isArray(x.essays)||!Object.hasOwn(content,x.last))throw Error('Backup incompatível.')
 for(const k of ['name','board','sphere','body'])if(typeof x.profile[k]!=='string'||x.profile[k].length>150)throw Error('Perfil inválido.')
 requireValid(!x.readDays||Array.isArray(x.readDays)&&x.readDays.every(d=>typeof d==='string'&&d.length===10))
 requireValid(bag(x.profile)&&typeof x.profile.dark==='boolean'&&(x.profile.custom==null||typeof x.profile.custom==='string'&&x.profile.custom.length<=70))
 if(x.lastLesson!==undefined)requireValid(typeof x.lastLesson==='string'&&Object.hasOwn(lessons,x.lastLesson))
 if(x.profile.interests!==undefined)requireValid(Array.isArray(x.profile.interests)&&x.profile.interests.length<=catalog.disciplines.length&&
   x.profile.interests.every(id=>typeof id==='string'&&Object.hasOwn(subjects,id)))
 if(x.readingAt!==undefined){
   requireValid(bag(x.readingAt))
   for(const [k,v] of Object.entries(x.readingAt))requireValid(Object.hasOwn(lessons,k)&&Number.isInteger(v)&&v>=1&&v<=lessons[k].sections.length)
 }
 if(!sizes.includes(x.profile.zoom))throw Error('Fonte inválida.')
 for(const key of ['sessions','notes','studied','drafts'])if(!x[key]||typeof x[key]!=='object'||Array.isArray(x[key]))throw Error('Dados incompletos.')
 Object.assign(x.profile,readingPreferences(x.profile))
 if(x.studyMode!==undefined&&studyMode(x)!==x.studyMode)x.modeRecovered=true
 x.studyMode=studyMode(x)
 const test=fresh(),used=new Set()
 for(const [k,v] of Object.entries(x.sessions))requireValid(['exam','practice'].includes(k)&&v?.mode===k&&v.finished===null)
 for(const h of x.history)requireValid(Number.isFinite(h?.finished)&&h.finished>0)
 for(const [k,v] of Object.entries(x.drafts))requireValid(Object.hasOwn(writingLessons,k)&&typeof v==='string'&&v.length<=16000)
 for(const [k,v] of Object.entries(x.studied))requireValid(Object.hasOwn(lessons,k)&&Number.isFinite(v))
 for(const v of Object.values(x.notes))requireValid(typeof v==='string'&&v.length<=2000)
 for(const s of [...x.history,...Object.values(x.sessions)]){
   if(!s||!cleanId(s.id)||used.has(s.id)||!['exam','practice'].includes(s.mode)||!Object.hasOwn(content,s.module)||!s.answers||!s.checked||!s.notes||!s.marked||!s.hints||!s.confidence||(!s.items?.[s.pos]&&!s.layout&&!s.resumeCheck))throw Error('Tentativa inconsistente.')
   if(!s.finished&&x.sessions[s.mode]!==s)throw Error('Tentativa incompleta.')
   requireValid(Number.isInteger(s.seed)&&s.seed>0&&s.seed<=99997&&typeof s.focus==='string'&&s.focus.length<500&&Number.isInteger(s.pos)&&Number.isFinite(s.started)&&Object.hasOwn(plans,s.school))
   const original=replaySession(test,content,s)
   requireValid(original.formCode===s.formCode)
   resumeExam(s,original)
   restoreItems(s,original,content)
   requireValid(Array.isArray(s.items)&&s.items[s.pos])
   requireValid(['answers','checked','notes','marked','hints','confidence'].every(k=>bag(s[k])&&Object.keys(s[k]).every(id=>s.items.some(q=>q.id===id))))
   requireValid(Object.values(s.checked).every(Number.isFinite)&&Object.values(s.notes).every(v=>typeof v==='string'&&v.length<=3000))
   if(s.mode==='exam')requireValid(!Object.keys(s.checked).length&&!Object.keys(s.hints).length&&!s.focus)
   if(original.items.length!==s.items.length||JSON.stringify(s.critical)!==JSON.stringify(original.critical)) throw Error('Tamanho da prova inválido.')
   for(const [i,q] of s.items.entries()){
     const ref=original.items[i]
     if(q.id!==s.id+'-'+i||JSON.stringify({...q,id:ref.id})!==JSON.stringify(ref))throw Error('A versão ou o gabarito dos itens é incompatível.')
     const a=s.answers[q.id]
     if(a!=null&&(!Number.isInteger(a)||a<0||a>=q.options.length)) throw Error('Resposta inconsistente.')
   }
   used.add(s.id)
   if(s.mode==='exam')assess(s)
   else validateConfirmations(s)
   if(s.finished)test.history.push(s)
 }
 for(const e of x.essays){
  if(!e||!cleanId(e.id)||used.has(e.id)||typeof e.text!=='string'||!writing.some(t=>t.moduleId===e.module)||!Number.isFinite(e.when))throw Error('Discursiva inválida.')
  requireValid(e.text.length<=16000);used.add(e.id)
  const task=writing.find(t=>t.moduleId===e.module)
  const check=review(task,e.text)
  e.passed=writingCredit(test.essays,e.module,check,e.origin)
  e.score=check.score;e.pending=check.needsReview
  test.essays.push(e)
 }
 resumeMocks(x.mocks,calibration)
 study.validate(x)
 model.validate(x)
 for(const f of x.focuses||[])if(f.sourceId)requireValid(f.board===blueprints.find(b=>b.id===model.detail(f).doc.board)?.name)
 validateSchool(x,depthData)
 validateReader094(x.book094,byId,lessons,articles)
 memory.validate(x)
 essayLab.validate(x)
 validateReverse(x,units)
 validateSkills(x,byId,documents,tribunalEditions)
 tribunals.validate(x)
 return x
}
try{stored=localStorage.getItem(storageKey)||'';if(stored)state=validData(JSON.parse(stored.replace(/^\uFEFF/,'')))}catch{blocked=true}
function save(){
 try{
   if(blocked || (localStorage.getItem(storageKey)||'')!==stored)throw Error()
   const next=serializeProgress(state,content)
   localStorage.setItem(storageKey,next)
   stored=next
 }catch{blocked=true;$('#storage')?.removeAttribute('hidden');notify('Gravação suspensa. Exporte o progresso antes de sair.')}
}
window.addEventListener('storage',e=>{if(e.key===storageKey&&e.newValue!==stored){blocked=true;$('#storage')?.removeAttribute('hidden')}})
function go(to){if(modal.open)modal.close();if(location.hash==='#'+to)render();else location.hash=to}
function pop(heading,body){
 reader.stop()
 if(modal.open)modal.close()
 modal.innerHTML=`<div class="spread"><h2 id="modalTitle">${esc(heading)}</h2>${close()}</div>${body}`
 humanize(modal)
 modal.setAttribute('aria-labelledby','modalTitle');modal.showModal()
}
const pages=[['inicio','Início'],['materias','Matérias'],['reverso','Estudo reverso'],['praticar','Questões'],['habilidades','Teste de habilidades'],['editais','Meus editais'],['tribunais','Tribunais'],['simulados','Simulados'],['redacao','Discursivas'],['evolucao','Minha evolução'],['flashcards','Cartões'],['erros','Caderno de erros'],['caderno','Meu caderno'],['fontes','Editais e fontes']]
function nav(page){
 const active=({apostila:'materias',biblioteca:'materias',quadro:'materias',laboratorios:'materias',guia:'caderno',foco:'editais',diagnostico:'materias',ajuda:'materias',topico:'materias',simulado:'simulados',balanco:'simulados',aula:'materias',materia:'materias',prova:'praticar',treino:'praticar',resultado:'evolucao',escrita:'redacao',correcao:'redacao',texto:'redacao'})[page]||page
 return `<div class="brand">${link('inicio','<span class="mark">'+icon('BookOpenCheck',25)+'</span>Aprova','logo')}<small>CONCURSOS</small></div>
 <nav aria-label="Áreas de estudo">${pages.map(([url,name],i)=>`${i===0?'<small>Aprender</small>':url==='editais'?'<small>Preparar concurso</small>':url==='evolucao'?'<small>Evoluir</small>':''}<a href="#${url}" ${active===url?'aria-current="page"':''}>${nav093(url)}${name}${url==='erros'&&rows.some(r=>!r.correct)?'<em>'+(rows.filter(r=>!r.correct).length>99?'99+':rows.filter(r=>!r.correct).length)+'</em>':''}</a>`).join('')}</nav>
 <div class="sidefoot">${button('settings',icon('Settings2')+'Preferências','navbtn')}${button('profile',row('<span class="avatar">'+(esc(state.profile.name[0]?.toUpperCase())||icon('UserRound'))+'</span>',state.profile.name||'Meu perfil','Nível '+state.profile.school.toLowerCase(),icon('ChevronRight',17)),'profile')}</div>`
}
function activity(){
 const scores=rows.filter(r=>r.correct).length
 const days=Array.from({length:7},(_,i)=>{const date=new Date();date.setDate(date.getDate()-((date.getDay()+6)%7)+i);return date})
 const active=new Set([...rows.map(r=>r.when),...state.essays.map(e=>e.when),...Object.values(state.studied)].map(day).concat(state.readDays||[]))
 return `<section class="card week">${cardhead('Sua semana',link('evolucao',icon('ArrowUpRight',18)+'<span class="sr">Ver evolução</span>','icon small'))}
 <div class="dates">${days.map((d,i)=>{
   const studied=active.has(day(d)),today=day(d)===day()
   const label=d.toLocaleDateString('pt-BR',{weekday:'long',day:'numeric',month:'long'})+(today?' · hoje':'')+(studied?' · estudou':'')
   return `<div class="${today?'today':''}" title="${label}"><span class="sr">${label}</span><small aria-hidden="true">${['Seg','Ter','Qua','Qui','Sex','Sáb','Dom'][i]}</small><span aria-hidden="true" class="${studied?'active':''}">${studied?icon('Check',17):d.getDate()}</span></div>`
 }).join('')}</div>
 <div class="weekstats">${[[rows.length,'Questões'],[pct(scores,rows.length),'Acertos'],[mastery(state).size,'Aprovações']].map(([n,t])=>`<div><strong>${n}</strong><small>${t}</small></div>`).join('')}</div><small class="total">Totais desde o início dos estudos</small></section>`
}
function subjectCard(id){
 const d=subjects[id],ms=listModules(id),count=ms.filter(m=>signed(m.id)).length
 return link('materia/'+id,`${visual.art(id,'homeCover')}<div class="spread homeLine093">${subIcon(id)}${icon('ArrowUpRight',19)}</div><h3>${esc(({D02:'Interpretação de texto',D05:'Redação e discursivas',D08:'Matemática'})[id]||d.title)}</h3><small>${esc(ms[0].title)}</small><progress aria-label="Módulos aprovados" value="${count}" max="${ms.length}"></progress><small>${count} de ${ms.length} com aprovação</small>`,'card course')
}
function home(){
 const session=state.sessions.exam||state.sessions.practice
 const mock=state.mocks?.find(s=>!s.finished)
 const last=state.lastLesson||state.last
 const available=listModules(last.slice(0,3)).filter(m=>openable(m.id))
 const id=session?.module||(openable(last)?last:available.find(m=>!signed(m.id))?.id||available[0].id)
 const m=byId[id],part=state.readingAt?.[id]||1
 const target=session?(session.mode==='exam'?'prova':'treino'):'aula/'+id
 const first=!session&&!mock&&!rows.length&&!Object.keys(state.studied).length&&!state.essays.length
 const resume=!!session||!!state.studied[id]
 const kind=session?(session.mode==='exam'?'Prova':'Treino')+' · Questão '+(session.pos+1)+' de '+session.items.length:
   first?'Sua primeira aula':(resume?'Aula':'Aula sugerida')+' · Parte '+part+' de '+lessons[id].sections.length
 const waiting=due.filter(r=>day(r.due)<=day())
 const now=new Date(),period=now.getHours()<12?'Bom dia':now.getHours()<18?'Boa tarde':'Boa noite'
 const person=state.profile.name.trim().split(' ')[0]
 const interests=[...new Set([...(state.profile.interests||[]),'D01','D02','D08','D05'])].slice(0,4)
 return `${title(person?period+', '+person+'!':first?'Vamos começar?':'Meu estudo','',button('profile',icon('Target',18)+'<span>'+esc(state.profile.school)+' · '+esc(boardLabel())+'</span>'+icon('ChevronDown',16),'btn ghost target'))}
 ${reverse.home()}
 <div class="dashboard">
 <section class="hero"><img id="team091" width="660" height="440" src="assets/equipe091.webp" alt=""><div>
 <div class="kicker">${icon(session?'ListChecks':'BookOpen',17)} ${kind}</div>
 <h2>${esc(subjects[m.discipline].title)}</h2><p>Módulo ${id.slice(-2)} · ${esc(m.title)}</p>
 ${link(target,(resume?'Continuar de onde parei':'Começar aula')+icon('ArrowRight',18),'btn bright')}</div></section>
 ${first?`<section class="card welcome"><h2>Como avançar</h2><ol>
 <li>Escolha qualquer tema.</li><li>Comece pela aula ou por uma questão.</li><li>Faça a prova. Acerte ao menos <strong>80%</strong> e cumpra os critérios do módulo.</li></ol>
 ${link('habilidades','Descobrir por onde começar '+icon('ArrowRight',16),'inline')}</section>`:activity()}</div>
 <div class="startLine">
 ${button('tour',icon('CircleHelp',18)+'Por onde começo?','inline')}
 <span>${button('settings',icon('Type',18)+'Ajustar leitura','inline')+button('focus',icon('Focus',17)+(state.profile.focusMode?'Sair do modo foco':'Modo foco'),'inline','aria-pressed="'+!!state.profile.focusMode+'"')}</span></div>
 ${mock?link('simulado',icon('Target',17)+'Continuar simulado','btn ghost draftLink'):''}
 ${Object.keys(state.drafts).some(id=>state.drafts[id]?.trim()&&openable(id)&&state.drafts[id]?.trim()!==state.essays.filter(e=>e.module===id).at(-1)?.text)?link('redacao',icon('NotebookPen',17)+'Continuar uma resposta em rascunho','btn ghost draftLink'):''}
 ${books.resume()||(!session&&!mock&&visual.canTeach()?'<div class="resume094">'+icon('BookOpen',19)+'<span>Apostilas digitais</span>'+link('biblioteca','Buscar por capítulo ou assunto '+icon('ArrowRight',16),'inline')+'</div>':'')}${essayLab.resume()}${planner.switcher()}${planner.now()}
 ${waiting.length?`<div class="card rows priority">${link('erros',row(badge('History','orange'),'Revisar hoje · '+waiting.length+(waiting.length===1?' habilidade':' habilidades'),waiting[0].q.objective||waiting[0].q.skill),'row')}</div>`:''}
 <section class="block">${cardhead('Matérias em destaque',link('materias','Ver todas as 60 '+icon('ArrowRight',16),'inline'))}
 <div class="cards subjects">${interests.map(subjectCard).join('')}</div></section>
 <section class="block">${cardhead('Próximos passos')}<div class="card rows">
 ${link('praticar',row(badge('ListChecks','jade'),'Treino rápido','5 questões com dicas e correção comentada'),'row')}
 ${link('flashcards',row(badge('BookMarked'),'Revisar com cartões','Tente lembrar antes de revelar a resposta'),'row')}
 ${link('redacao',row(badge('PenLine','purple'),'Oficina de discursivas','Escreva, confira os critérios e reescreva sua resposta'),'row')}</div></section>`
}
// Só o texto do catálogo é imutável. Atualize o recorte no retorno à tela.
let searchIndex,searchProgress,returnToResult
function catalogProgress(){
 const started=new Set([...Object.keys(state.studied),...state.essays.map(e=>e.module),
   ...state.history.map(s=>s.module),...Object.values(state.sessions).map(s=>s.module),
   ...Object.keys(state.drafts).filter(k=>state.drafts[k].trim())])
 const review=new Set(due.map(r=>r.s.module))
 for(const [topic,status] of Object.entries(state.topicReview||{}))if(status===1)review.add(topic.slice(0,7))
 const mastered=mastery(state)
 for(const s of state.history)if(s.mode==='exam'&&!mastered.has(s.module))review.add(s.module)
 for(const e of state.essays)if(!mastered.has(e.module))review.add(e.module)
 return {selected:new Set(planner.scope()||[]),interests:new Set(state.profile.interests),
   restricted:independentExam()?state.sessions.exam.module:null,objective:new Set(Object.keys(content)),started,mastered,review}
}
function resultRow(hit){
 const {id,topic,discipline:d,part,label,where}=hit
 const allowed=openable(id),blocked=id===searchProgress.restricted
 const whereText=(topic||id)+' · '+d.title+' · '+where
 const text=row(badge(blocked||!allowed?'LockKeyhole':'BookOpen'),label,whereText+(blocked?' · Prova em andamento':!allowed?' · Ver pré-requisito':''))
 if(part&&allowed&&!blocked)return button('reviewPart:'+id+':'+part,text,'row')
 return link(topic?'topico/'+topic:'aula/'+id,text,'row')
}
function catalogList(){
 searchIndex??=courseIndex(catalog,id=>{
   const lesson=lessonView(id)
   return {...lesson,glossary:[...((guides[id]||lesson.guide)?.glossary||[]),...(reverse.access(id)?[[units[id].title,units[id].concept]]:[])]}
 },depthData,documents,blueprints)
 const {hits,courses,exams}=searchCourses(searchIndex,filter,searchProgress)
 const total=courses.reduce((n,x)=>n+x.modules.length,0)
 const shown=hits.slice(0,filter.limit||8)
 const terms=mini(filter.text.trim()).split(/\s+/).filter(Boolean)
 const courts=terms.length&&!filter.axis&&!filter.status&&!filter.scope&&!filter.ready?tribunalEditions.filter(e=>{
   const words=mini([e.id,e.name,e.court,e.role,e.board,e.year,...e.units.flatMap(u=>[u.name,u.articles,u.source])].join(' '))
   return terms.every(t=>words.includes(t))
 }):[]
 const status=courses.length+' de '+catalog.disciplines.length+' matérias · '+total+(total===1?' módulo':' módulos')+' no recorte'+
   (exams.length?' · '+exams.length+(exams.length===1?' edital':' editais'):'')
 const byAxis=catalog.axes.map(a=>{
   const group=courses.filter(x=>x.d.axis===a.id)
   if(!group.length)return ''
   return `<section class="catalogGroup"><div class="axisHeader093">${visual.art(a.id,'axisCover')}<div><small>Eixo ${esc(a.id)}</small><h2>${esc(a.title)}</h2></div></div><div class="courseGrid">${group.map(({d,modules})=>{
     const approved=modules.filter(m=>searchProgress.mastered.has(m.id)).length
     const saved=searchProgress.interests.has(d.id)
     const progress='Aprovações · '+approved+' de '+modules.length
     return link('materia/'+d.id,`${visual.art(d.id)}<div class="spread"><h3>${esc(d.title)}</h3>${saved?icon('Star',19)+'<span class="sr">Matéria de interesse</span>':''}</div>
     <p>${esc(d.goal)}</p><div class="spread"><small>${progress}</small><span>Abrir trilha ${icon('ArrowRight',16)}</span></div>`,'card row courseLink')
   }).join('')}</div></section>`
 }).join('')
 const advice=filter.status==='saved'?'Abra a trilha de uma matéria e escolha “Marcar interesse”.':
   filter.status==='review'?'Assuntos marcados para revisão, erros em acompanhamento e provas pendentes de nova tentativa aparecem aqui.':
   filter.status==='started'?'Aulas e atividades iniciadas sem aprovação aparecem aqui.':
   'Use um termo curto, como “fração”, “crase” ou “IBGE”. Se preferir, remova os filtros.'
 return {status:status+(courts.length?' · '+courts.length+' em Tribunais':''),body:`
 ${courts.length?'<section class="catalogGroup"><h2>Tribunais</h2><div class="card rows">'+courts.map(e=>link('tribunais/'+e.id,row(badge('FileText'),e.court+' · '+e.year,e.role+' · '+e.board),'row')).join('')+'</div></section>':''}
 ${exams.length?`<section class="catalogGroup"><h2>Editais de referência</h2><div class="card rows">${exams.map(({doc,board})=>link('foco/'+doc.id,row(badge('FileText','blue'),doc.title,[doc.role,board,doc.year,'Ver recorte'].filter(Boolean).join(' · ')),'row')).join('')}</div></section>`:''}
 ${shown.length?`<section class="catalogGroup"><h2>Acesso direto</h2><div class="card rows" id="directHits">${shown.map(resultRow).join('')}</div>
 ${shown.length<hits.length?button('moreHits','Mostrar mais resultados · '+shown.length+' de '+hits.length,'inline'):''}</section>`:''}
 ${byAxis||exams.length||courts.length?'':empty('SearchX','Sem resultados',advice,button('clearSearch','Ver todas as matérias','btn ghost'))}
 ${byAxis}`}
}
function refreshResults(limit=8){
 filter.limit=limit
 const result=catalogList()
 $('#resultStatus').textContent=result.status
 $('#resultList').innerHTML=result.body
 visual.paint($('#resultList'))
}
function library(){
 if(!planner.active())filter.scope=false
 searchProgress=catalogProgress()
 const result=catalogList()
 const options=[['','Todo o catálogo'],['started','Em andamento'],['pending','Aprovação pendente'],['review','A revisar'],['saved','Meus interesses']]
 if(returnToResult){
   const selected=returnToResult
   returnToResult=null
   requestAnimationFrame(()=>{
     const item=Array.from(document.querySelectorAll('#results .row')).find(x=>(x.getAttribute('href')||x.dataset.do)===selected)
     item?.focus({preventScroll:true});item?.scrollIntoView({block:'center'})
   })
 }
 return `${title('Matérias','10 eixos · 60 matérias · 364 módulos no catálogo nacional',visual.canTeach()?'<div class="actions">'+link('biblioteca','Buscar nas apostilas','inline')+link('quadro','Comparar conceitos','inline')+link('laboratorios','Laboratórios '+icon('ArrowUpRight',17),'btn ghost')+'</div>':'')}
 <form id="catalogSearch" class="card catalogSearch" role="search" aria-label="Pesquisar no catálogo">
 <div class="searchLine"><label class="search">${icon('Search')}<input aria-label="Buscar matéria ou assunto" type="search" id="query" maxlength="120" placeholder="Assunto ou edital" value="${esc(filter.text)}" aria-controls="results"></label>
 <button class="btn">Ver resultados</button>
 ${button('clearSearch',icon('RotateCcw',16)+'Limpar filtros','inline')}</div>
 <div class="courseFilters">
 <label>Eixo<select id="axis"><option value="">Todos os eixos</option>${catalog.axes.map(a=>`<option value="${a.id}" ${a.id===filter.axis?'selected':''}>${esc(a.title)}</option>`).join('')}</select></label>
 <label>Situação<select id="progressFilter">${options.map(([key,label])=>`<option value="${key}" ${key===filter.status?'selected':''}>${label}</option>`).join('')}</select></label>
 <label class="check"><input type="checkbox" id="ready" ${filter.ready?'checked':''}> Com prova objetiva</label>
 ${planner.active()?'<label class="check"><input type="checkbox" id="scopeOnly" '+(filter.scope?'checked':'')+'> Somente matérias do meu edital</label>':''}</div></form>
 ${planner.switcher()}
 <div id="results"><p class="muted" role="status" id="resultStatus" tabindex="-1">${result.status}</p><div id="resultList">${result.body}</div></div>`
}

function discipline(d){
 const ms=listModules(d.id),progress=catalogProgress()
 const saved=progress.interests.has(d.id)
 const interest=button('interest:'+d.id,icon('Star',17)+(saved?'Remover interesse':'Marcar interesse'),'btn ghost interest','aria-pressed="'+saved+'"')
 const approved=ms.filter(m=>progress.mastered.has(m.id)).length
 const next=ms.find(m=>!progress.mastered.has(m.id)&&openable(m.id))
 const recommended=next?link('aula/'+next.id,(state.studied[next.id]?'Continuar':'Começar')+' módulo '+next.id.slice(-2)+' '+icon('ArrowRight',17),'btn'):''
 return back('materias','Matérias')+visual.intro(d,interest)+books.course(d)+planner.switcher()+`<section class="trail">
 <div class="spread gap"><div><h2>Trilha de estudo</h2><small>${approved} de ${ms.length} com aprovação · Abra cada módulo para ver os assuntos.</small></div>${recommended}</div>
 <div class="card rows">${ms.map((m,i)=>{
 const allowed=openable(m.id),done=progress.mastered.has(m.id),inFocus=m.topics.some(t=>progress.selected.has(t.id))
 const review=progress.review.has(m.id)
 const status=[next===m?'Recomendado':'',done?'Dominado':progress.started.has(m.id)?'Em andamento':'',review?'A revisar':'',
   !allowed?'Pré-requisito pendente':!guidedEligible(m.id)?'Fundamento para revisar':'',inFocus?'No edital':'',expanded[m.id]?'Piloto':''].filter(Boolean)
 const lead=`<span class="num ${allowed?'jade':''}">${done?icon('Check'):!allowed?icon('LockKeyhole',16):pad(i+1)}</span>`
 const practice=content[m.id]?button('exam:'+m.id,'Fazer avaliação direta','btn ghost')+button('configure:'+m.id,'Treinar','inline'):link('texto/'+m.id,'Responder agora','btn ghost')
 return `<details class="module${next===m?' recommended':''}"><summary class="row">${row(lead,m.title,['Módulo '+pad(i+1),lessons[m.id].sections.length+' partes',...status].join(' · '),icon('ChevronDown'))}</summary>
 <div class="details"><ul>${m.topics.map(t=>'<li>'+(allowed?link('topico/'+t.id,esc(t.title),'inline'):esc(t.title))+'</li>').join('')}</ul>
 <div class="actions">${link('aula/'+m.id,(done||review?'Rever aula':state.readingAt?.[m.id]?'Continuar na parte '+state.readingAt[m.id]:'Abrir aula')+icon('ArrowRight',16))+practice}${reverse.access(m.id)?reverse.shortcut(m.id):''}</div></div></details>`
 }).join('')}</div></section>`
}

const taskFor=id=>writing.find(t=>t.moduleId===id)
const formsz=()=>plans[state.profile.school].reduce((a,b)=>a+b)
function ruleFor(id){
 const n=formsz()
 const extra=id==='D08.M01'&&n===30?' Nessa prova, acerte também pelo menos 4 das 5 questões de composição e valor posicional. Elas já fazem parte das 30.':''
 return 'Acerte pelo menos '+Math.ceil(n*.8)+' de '+n+' questões (80%) para avançar.'+extra
}
function studyNotes(id){
 return expanded[id]?'<p class="sub"><strong>Aula piloto</strong> · O treino retoma os exemplos. Os cadernos A e B trazem situações reservadas à prova, ainda em revisão editorial.</p>':''
}
function readingList(m){
 const links=references(m.id,catalog.sources)
 return `<p>Recorte do currículo nacional · ${esc(m.id)}. Confira o programa completo abaixo. A aula trabalha uma seleção dos assuntos.</p>
 <ul>${m.topics.map(t=>'<li>'+esc(t.title)+'</li>').join('')}</ul>
 ${links.length?'<p>Para consultar e aprofundar (abre em outra aba)</p>'+links.map(([name,url])=>`<p><a href="${esc(url)}" target="_blank" rel="noreferrer">${esc(name)} ${icon('ExternalLink',14)}</a></p>`).join(''):''}
 <p>Consulte o edital do seu cargo para confirmar a banca, a versão e a data de referência.</p>`
}
function recallPart(x,i,id){
 const question=x.misconception?'Que erro há nesta afirmação?':'Qual é o primeiro passo para resolver o exemplo?'
 return `<div class="recall">
    <b>Antes de seguir</b>
    <p>${question}${x.misconception?' “'+esc(x.misconception)+'”':''}</p>
    <details><summary>Onde posso me confundir? Conferir sem nota</summary>
     <p><b>Ideia central</b> · ${esc(x.body)}</p><p><b>Aplicação</b> · ${esc(x.solution)}</p>
    </details>
    <div class="actions">${button('reviewPart:'+id+':'+(i+1),'Revisar esta parte','inline')}${button('partIndex','Ir ao sumário','inline')}</div>
   </div>`
}
// Preserve os rótulos numéricos da geração de exercícios e dos backups.
function lessonView(id){
 const original=lessons091(id,lessons[id])
 if(id==='D37.M05')return original
 const sections=original.sections.map((x,i)=>lessonPart(id,x,i))
 if(sections[0]===original.sections[0])return original
 const objective=lessonGoal(id,original.objective)
 const guide={...original.guide,goal:objective,
   steps:['Comece por “'+sections[0].title+'”. Tente resolver o exemplo no papel.',...original.guide.steps.slice(1)],
   glossary:sections.map(s=>[s.title,s.body])}
 return {...original,sections,objective,guide}
}
function lesson(id){
 const m=byId[id],d=subjects[m.discipline],l=lessonView(id),task=taskFor(id),g=guides[id]??l.guide
 const ref=catalog.sources.find(o=>o.id===(task?'E09':['D01.M02','D01.M03','D02.M02','D08.M03','D08.M04'].includes(id)?'E02':'E04'))
 const sequence=listModules(d.id),next=sequence[sequence.findIndex(x=>x.id===id)+1]
 const whole=!!state.profile.wholeLesson
 const total=l.sections.length,part=state.readingAt?.[id]||1
 const after=l.sections[part],before=l.sections[part-2]
 const actions=task?button('startwriting:'+id,'Responder à proposta '+icon('ArrowRight',16)):button('configure:'+id,'Treinar 5 questões '+icon('ArrowRight',16))+button('exam:'+id,'Fazer a prova','btn ghost')
 const index=`<label class="partPicker">Parte da aula
   <select id="part" name="part">${l.sections.map((x,i)=>`<option value="${i+1}" ${part===i+1?'selected':''}>${i+1} de ${total} · ${esc(x.title)}</option>`).join('')}</select></label>`
 const summary=`<section class="sideGuide">
   <h2>${task?'Sua atividade':'Como demonstrar domínio'}</h2>
   <p>${task?'Escreva sua resposta e confira os comentários. Para avançar, alcance 80 de 100 pontos e resolva os alertas de revisão.':ruleFor(id)}</p>
   ${task?'<small>Você pode guardar um rascunho e voltar depois.</small>':`<small>${esc(state.profile.school)} · ${plans[state.profile.school].length} níveis na prova</small>${button('profile','Ajustar objetivo','textlink')}`}
   <div class="actions">${actions}</div>
 </section>`
 return back('materia/'+d.id,d.title)+title(m.title,'Módulo '+id.slice(-2)+' · '+total+' partes',button('voice',icon('Volume2',17)+(whole?'Ouvir aula':'Ouvir esta parte'),'btn ghost'))+
 `<div class="reading lesson">
 <article class="card prose" id="listen">
   <p class="lead">${esc(g?.goal||l.objective)}</p>
   ${visual.canTeach()?'<div class="entry094">'+link('apostila/'+id,icon('BookOpen',18)+' Ler apostila','btn ghost')+'<span>Capítulo completo, exemplos e revisão</span></div>':''}
   ${school.lesson(m)}
   ${id==='D60.M01'?'<p class="callout">Confira a data indicada pela questão. A <a class="inline" href="https://planalto.gov.br/ccivil_03/constituicao/emendas/emc/emc142.htm" target="_blank" rel="noreferrer">EC 142/2026 (abre em outra aba)</a> mudou a competência ferroviária. Compare o texto anterior com o atual na parte 3.</p>':''}
   <div class="sectionNav">${index}${button('whole',whole?'Uma parte por vez':'Ver aula inteira','inline')}</div>
   ${l.sections.map((x,i)=>`<section class="unit" id="part-${i+1}" ${!whole&&part!==i+1?'hidden':''}>
       <h2 tabindex="-1"><span>${i+1}.</span> ${esc(x.title)}</h2><p>${esc(x.body)}</p>
       <div class="worked"><b>Exemplo resolvido</b><p>${esc(x.example)}</p><strong>Como resolver</strong><p>${esc(x.solution)}</p></div>
       ${cardFor(m,i,depthData,esc,link)}
       ${i===0?school.sample(m.topics[0].id):''}
       ${recallPart(x,i,id)}
     </section>`).join('')}
   ${!whole?`${after?`<p class="bridge"><b>A seguir · ${esc(after.title)}</b><br>${esc(after.body)}</p>`:''}
   <div class="spread gap partActions">
    ${part>1?button('part:'+(part-1),icon('ArrowLeft',16)+'Voltar para '+esc(before.title),'btn ghost'):'<span></span>'}
    <small role="status">Parte ${part} de ${total}</small>
    ${part<total?button('part:'+(part+1),'Continuar para '+esc(after.title)+' '+icon('ArrowRight',16)):button('part:1','Voltar ao início','btn ghost')}
   </div>`:''}
   ${baseAdvice(id)}
   ${reverse.lesson(id)}
   <div class="actions lessonTools">${reverse.access(id)?reverse.shortcut(id):''}${link('flashcards/'+id,'Cartões','inline')}${link('diagnostico/'+id,'Diagnóstico opcional','inline')}${link('ajuda/'+id,'Preciso de ajuda','inline')}</div>
   ${button('depthJump',icon('BookOpen',17)+(m.topics.length===1?'Ver aprofundamento':'Ver '+m.topics.length+' aprofundamentos'),'inline')}
   ${g?`<div id="guide"><h2>Pratique e relembre</h2>${starterGuide(g,esc,button)}</div>`:''}
   ${id==='D08.M01'?numberLab():id==='D08.M07'?proportionLab():id==='D08.M06'?budgetLab():textLab(id)}
   ${study.links(m)}
   ${whole||part===total?`<div class="callout amber"><b>${icon('Lightbulb')} Atenção na prova</b><p>${esc(l.trap)}</p></div>
   <h2>Agora é sua vez</h2><p>${task?'Faça uma primeira versão. Você poderá reescrever depois.':'Comece pelo treino para receber dicas. Quando se sentir pronto, faça a prova. Você pode pausar e retornar.'}</p>
   <div class="actions">${actions}</div>
   <p><b>${signed(id)?'Domínio demonstrado.':'A leitura não dá nota de domínio.'}</b> ${task?'Confira os critérios da oficina.':ruleFor(id)}</p>
   <div class="actions">${next&&openable(next.id)?link('aula/'+next.id,'Estudar '+esc(next.title),'inline'):link('materia/'+d.id,'Ver minha trilha','inline')}${planner.active()?link('editais','Voltar ao edital','inline'):''}</div>`:''}
   <details class="lessonInfo"><summary>Objetivo completo e fonte</summary><p>${esc(l.objective)}</p>
   ${l.expanded?readingList(m):`<p class="source">Exemplo de edital da área · <a href="${esc(ref.url)}" target="_blank" rel="noreferrer">${esc(ref.name)} ${icon('ExternalLink',14)}</a> (abre em outra aba)</p>`}</details>
 </article>
 <aside class="card studybox" aria-label="Controles da atividade">
   <h2>Seu ritmo</h2>
   <small>${whole?'Todas as partes estão visíveis.':'Você pode sair e retomar esta parte.'}</small>
   <div class="lessonTools">${button('focus',icon('Focus',17)+(state.profile.focusMode?'Sair do modo foco':'Modo foco'),'inline','aria-pressed="'+!!state.profile.focusMode+'"')+button('settings',icon('Type',17)+'Ajustar leitura','inline')}</div>
   ${studyNotes(id)}${summary}
 </aside></div>`
}
function movePart(id,n){
 if(!lessons[id]?.sections[n-1]||!openable(id))return
 state.readingAt??={}
 state.readingAt[id]=n
 save()
 if(route()[0]!=='aula'||route()[1]!==id){
   partToFocus=n
   go('aula/'+id)
   return
 }
 render(true)
 focusPart(n)
}
function focusPart(n){
 const headline=$('#part-'+n+' h2')
 if(headline){
   headline.focus({preventScroll:true})
   headline.scrollIntoView({block:'start'})
 }
}
function readSection(q,trigger){
 let text=''
 if(trigger.dataset.do==='spell'&&q){
   text=q.proposal?'Proposta. '+spell(q.proposal):q.options.map((x,i)=>'Opção '+String.fromCharCode(65+i)+'. '+spell(x)).join('\n')
 }else if(trigger.dataset.do==='readCorrection'){
   text=trigger.closest('.callout').querySelector('.explanation').innerText
 }else if(q&&$('.question')){
   text=$('.question legend').innerText+'\n'+q.options.map((x,i)=>String.fromCharCode(65+i)+'. '+x).join('\n')
 }else if($('.lesson')){
   text=Array.from(document.querySelectorAll('.lesson .lead,.guide li,.guide details[open] p,.guide details[open] dl,.unit:not([hidden]),.lesson .callout'))
    .filter(el=>el.getClientRects().length).map(el=>el.innerText).join('\n')
 }else if($('#depthListen'))text=$('#depthListen').innerText
 else if($('#essayPrompt'))text=$('#essayPrompt').innerText
 else if($('#essayReview'))text=$('#essayReview').innerText
 reader.play(trigger,text,state.profile.rate||1)
}
function tour(){
 pop('Por onde começar?',`<ol class="quickTour">
   <li><b>Escolha uma matéria.</b> Comece pelo primeiro módulo disponível. Em “Meu objetivo”, escolha o nível do concurso.</li>
   <li><b>Aprenda no seu ritmo.</b> Leia uma parte por vez. Abra os exemplos e experimente uma pergunta sem nota. Em “Ajustar leitura”, mude a letra, o espaço ou o contraste.</li>
   <li><b>Pratique com ajuda.</b> No treino, use dicas e veja por que cada resposta está certa ou errada. O treino não vale nota para avançar.</li>
   <li><b>Faça a prova.</b> Você precisa de pelo menos 80%. Confirmar fixa uma resposta e informa se acertou. Pode pausar e revisar escolhas em rascunho. O gabarito vem na entrega.</li>
   <li><b>Reveja o que faltou.</b> Em “Minha evolução”, consulte o resultado. No “Caderno de erros”, refaça atividades e guarde suas anotações.</li>
 </ol><p class="sub">Os dados ficam neste navegador. Em Preferências, exporte uma cópia se for trocar de aparelho ou arquivo.</p>
 <div class="actions">${link('materias','Escolher matéria')+button('settings','Ajustar leitura','btn ghost')}</div>`)
}

function config(id,level=1){
 const base=byId[id]
 pop('Treino rápido',`<form id="trainForm" data-id="${id}"><p>${esc(base.title)} · 5 questões com dicas e comentários.</p><label>Dificuldade<select name="level" aria-describedby="levelInfo">${levels.map((v,i)=>`<option value="${i+1}" ${i+1===level?'selected':''}>L${i+1} · ${v}</option>`).join('')}</select></label><p class="sub" id="levelInfo" role="status">${difficultyHelp[level-1]}</p><label>Formato<select name="format">${opt(formats,state.profile.format)}</select></label><p class="sub">O treino é livre. Você escolhe o nível e pode pedir dicas. A aprovação em cada módulo exige uma prova independente.</p><button class="btn wide">Começar treino ${icon('ArrowRight',17)}</button></form>`)
}
function setupExam(id){
 const form=content[id]?.passageForm?.(id,state.history,plans[state.profile.school])
 const common=['D08.M06','D14.M03'].includes(id)?' Cada questão traz uma situação própria. Confira a unidade ou a medida pedida.':Object.hasOwn(evidenceData,id)?' Há dois casos independentes, um de aplicação e outro de interpretação. As demais tarefas retomam cinco situações. Use o rascunho para organizar uma resposta por vez.':''
 const context=form?'Caderno '+form.code+' · Questões reservadas à avaliação.'+common+' Em revisão editorial.':content[id]?.passageForm?'Você concluiu os cadernos A e B. A próxima prova usa o banco clássico e pode repetir situações das aulas. O critério de aprovação permanece o mesmo.':''

 pop('Prova de passagem',`<p class="lead">${esc(byId[id].title)} · ${esc(state.profile.school)}</p><p><b>${ruleFor(id)}</b></p><p>Você pode pular questões e voltar para mudar escolhas em rascunho. <b>Confirmar resposta</b> fixa a escolha e informa se você acertou. Você não poderá alterar essa resposta. A solução completa aparece no final.</p>
 <label class="check"><input type="checkbox" id="hideFeedback"> Prefiro saber se acertei só na entrega</label>
 <p class="sub">O resultado usa ao menos 15 questões válidas. Em branco vale zero. Anuladas ficam fora do cálculo. Quando há critério crítico, ele exige pelo menos cinco itens válidos.</p>
 <p>${esc(studyModes[studyMode(state)])} · Só a aprovação concede nota de domínio neste módulo. A tentativa não aprova módulos anteriores.</p>
 ${context?'<p>'+esc(context)+'</p>':studyNotes(id)}<p>${esc(state.profile.format)} · Sem limite de tempo. Pode pausar e retornar.</p>
 <p class="sub">${plans[state.profile.school].map((v,i)=>v+' no nível '+(i+1)+' ('+levels[i].toLowerCase()+')').join(' · ')}</p><div class="actions">${button('close','Voltar','btn ghost')+button('startExam:'+id,'Iniciar prova '+icon('ArrowRight',16))}</div>`)
}
function start(id,mode,level=1,skill='',format=state.profile.format){
 if(mode==='practice'&&independentExam()&&state.sessions.exam.module===id)return go('aula/'+id)
 if(state.sessions[mode]){
  const s=state.sessions[mode]
  if(s.confirmedCount)return pop('Sua prova tem respostas confirmadas',`<p>Retome ${esc(byId[s.module].title)} para continuar ou entregar a prova. As escolhas confirmadas não podem ser desfeitas.</p><div class="actions">${link('prova','Retomar prova')}${button('close','Voltar','btn ghost')}</div>`)
  return pop('Tentativa em andamento',`<p>Há uma tentativa aberta em ${esc(byId[s.module].title)}. Você pode retomá-la ou descartar esta tentativa para começar outra.</p>${mode==='exam'&&s.formCode&&s.formCode!=='classic'?'<p>Descartar apaga suas respostas. Ao recomeçar este módulo, você verá o mesmo caderno. Para receber o resultado, retome e entregue a prova.</p>':''}
   <div class="actions">${button('discard:'+mode,'Descartar tentativa','btn ghost danger')+link(mode==='exam'?'prova':'treino','Retomar')}</div>`)
 }
 const s=createSession({...state,profile:{...state.profile,format}},content,id,mode,level,skill)
 s.focus=skill
 if(s.feedbackPolicy==='binary-v1')s.hideFeedback=!!$('#hideFeedback')?.checked
 state.sessions[mode]=s;state.last=id;save();go(mode==='exam'?'prova':'treino')
}
let practiceSubject
function practice(){
 const selected=practiceSubject||byId[state.last]?.discipline||'D01'
 const choices=catalog.disciplines.filter(d=>listModules(d.id).some(m=>content[m.id]))
 return title('Questões','Escolha uma aula para praticar ou fazer a prova de passagem.',button('profile',icon('Settings2',17)+'Formato','btn ghost'))+
 link('simulados',row(badge('Target'),'Simulados por banca','Dificuldade ajustável e correção comentada'),'card row continuation')+
 Object.values(state.sessions).map(s=>link(s.mode==='exam'?'prova':'treino',row(badge('Play'),'Retomar '+(s.mode==='exam'?'prova':'treino'),byId[s.module].title),'card row continuation')).join('')+
 `<div class="card prose"><label>Matéria do treino
 <select id="practiceSubject">${choices.map(d=>`<option value="${d.id}" ${selected===d.id?'selected':''}>${d.id} · ${esc(d.title)}</option>`).join('')}</select></label>
 <p>Para escrever e revisar um texto, abra a ${link('redacao','Oficina de discursivas','inline')}.</p></div>`+
 [selected].map(id=>`<section class="block">${cardhead(subjects[id].title)}<div class="card rows">${listModules(id).filter(m=>content[m.id]).map(m=>`<div class="row flexwrap">${row(badge(can(m.id)?'BookOpen':'LockKeyhole',can(m.id)?'jade':'neutral'),m.title,!can(m.id)?'Requer aprovação no módulo anterior':passed(state,m.id)?'Aprovado · Revisão disponível':'Módulo '+m.id.slice(-2),'')}
 ${!can(m.id)?link('materia/'+id,'Ver trilha','inline'):'<div class="actions">'+link('aula/'+m.id,'Aula','inline')+button('configure:'+m.id,'Treinar','btn ghost')+button('exam:'+m.id,'Fazer prova')+'</div>'}</div>`).join('')}</div></section>`).join('')+
 '<p class="muted">Questões autorais. A banca do seu perfil serve como referência de estudo. A regra de aprovação é da plataforma.</p>'
}
function optionReview(q,choice){
 const label=q.proposal?'Conferir os dois julgamentos':'Conferir cada alternativa'
 const entries=q.options.map((option,i)=>{
   const verdict=i===q.answer?'Correta':'Incorreta'
   const picked=choice===i?' · sua escolha':''
   const reason=i===q.answer?q.explanation:q.errors[i]
   return `<li><b>${esc(option)}</b><p>${verdict}${picked}. ${esc(reason)}</p></li>`
 })
 return `<details class="reasons"><summary>${label}</summary><ol type="A">${entries.join('')}</ol></details>`
}
function feedback(q,choice){
 const correct=q.answer===choice
 const section=q.review?.[choice]??q.section
 return `<div class="callout ${correct?'sage':'amber'}" tabindex="-1"><div class="explanation"><b>${icon(correct?'CircleCheck':'Lightbulb')} ${correct?'Resposta correta':choice==null?'Questão em branco':'Vamos rever este ponto'}</b>
 ${choice!=null&&!correct?`<p><strong>Você marcou</strong> · ${esc(q.options[choice])}</p><p>${esc(q.errors[choice])}</p>`:''}
 <p><strong>Resposta</strong> · ${esc(q.options[q.answer])}${q.proposal?' — solução do item original: '+esc(q.right):''}</p><p class="preserve">${esc(q.explanation)}</p>
 ${q.proposal&&q.answer===1&&choice!==0?`<p><strong>Por que a proposta falha</strong> · ${esc(q.errors[0])}</p>`:''}
 ${q.stimulusId?`<p><strong>Habilidade</strong> · ${esc(q.operation)}. Para revisar, volte à parte ${section} da aula.</p>`:''}
 ${optionReview(q,choice)}${school.recovery(q,section)}</div>
 <div class="actions">${button('readCorrection',icon('Volume2',17)+'Ouvir explicação','inline')}
 ${(!correct||q.stimulusId)&&section&&can(q.module)?button('reviewPart:'+q.module+':'+section,icon('BookOpen',17)+'Rever parte '+section+' da aula','inline'):''}</div></div>`
}
function examText(q){
 const text=q.prompt+(q.context?' '+q.context:'')
 if(!q.review)return esc(text)
 const [command,...cases]=text.split('\n\n')
 return esc(command)+cases.map(c=>'<span class="caseLine">'+esc(c)+'</span>').join('')
}
function verdict(s,q){
 const event=s.confirmations[q.id]
 if(!event)return `<div class="examConfirm">
   ${button('confirmAnswer','Confirmar resposta','btn','aria-describedby="lockRule" '+(s.answers[q.id]==null?'disabled':''))}
   <small id="lockRule">Você pode avançar e voltar. Confirmar fixa a resposta${s.hideFeedback?'. O resultado aparece na entrega.':' e mostra se você acertou.'}</small></div>`
 const message=s.hideFeedback?'Resposta confirmada. Veja o resultado na entrega.':
   event.status==='void'?'Questão anulada. Ela fica fora da nota.':
   event.status==='correct'?'Você acertou esta questão.':'Esta resposta não está correta. Você pode rever a explicação ao concluir.'
 // O foco anuncia uma vez. Não duplique a mensagem em uma região aria-live.
 return `<p class="examConfirm" id="itemVerdict" tabindex="-1">${message}</p>`
}
function examCell(s,q,j){
 const confirmed=!!s.confirmations?.[q.id],selected=s.answers[q.id]!=null
 const label=confirmed?', resposta confirmada':selected?s.feedbackPolicy?', respondida em rascunho':', respondida':', em branco'
 const cls='cell'+(selected?' selected':'')+(confirmed?' confirmed':'')+(j===s.pos?' current':'')+(s.marked[q.id]?' marked':'')
 return button('jump:'+j,j+1,cls,`${j===s.pos?'aria-current="step"':''} aria-label="Questão ${j+1}${label}${s.marked[q.id]?', marcada':''}"`)
}
function question(s){
 const i=s.pos, exam=s.mode==='exam',q=s.items[i],checked=!!s.checked[q.id],choice=s.answers[q.id]
 const binary=exam&&s.feedbackPolicy==='binary-v1',locked=checked||!!s.confirmations?.[q.id]
 const option=(x,j)=>`<label class="option ${checked&&j===q.answer?'right':''}"><input type="radio" name="choice" value="${j}" ${locked?'disabled':''} ${choice===j?'checked':''}><span>${String.fromCharCode(65+j)}</span>${esc(x)}</label>`
 const total=s.items.length,done=Object.values(s.answers).filter(x=>x!=null).length
 return back('praticar','Pausar e sair')+title(exam?'Prova de passagem':'Treino rápido',byId[s.module].title+' · '+s.school+' · '+s.format,button('voice',icon('Volume2')+'Ouvir questão','btn ghost'))+
 `${s.consultation?'<p class="callout amber">Prova com consulta · prática sem nota de domínio.</p>':''}<div class="reading"><div class="card prose question"><div class="spread"><strong>Questão ${pad(i+1)} de ${total}</strong>${exam?button('mark',icon(s.marked[q.id]?'BookmarkCheck':'Bookmark',17)+(s.marked[q.id]?'Revisar depois':'Marcar'),'inline'):'<small>L'+q.level+' · '+levels[q.level-1]+'</small>'}</div>
 <progress aria-label="Posição na atividade" value="${i+1}" max="${total}"></progress><div id="listen"><fieldset><legend>${examText(q)}${q.proposal?`<span class="proposition">${esc(asJudgment(q.prompt,q.proposal))}</span>`:''}</legend>
 ${q.options.map(option).join('')}</fieldset></div>
 <div class="actions minor">${locked?'':button('clearChoice','Limpar escolha','inline')}${exam||checked?'':button('hint',icon('Lightbulb',17)+'Ver dica','inline')}
 ${q.module.startsWith('D01.')?button('spell',icon('Type',16)+(q.proposal?'Soletrar proposta':'Soletrar opções'),'inline'):''}
 ${button('scratch',icon('NotebookPen',16)+'Rascunho','inline')}</div>
 <div id="scratch" ${!s.notes[q.id]?'hidden':''}><label>Anotações da questão<small>O rascunho é só seu. Ele não influencia o resultado.</small><textarea id="scratchText" rows="3" maxlength="3000">${esc(s.notes[q.id])}</textarea></label></div>
 ${!exam&&s.hints[q.id]?`<p class="worked" tabindex="-1"><strong>Dica</strong> · ${esc(q.hint)}</p>`:''}
 ${binary?verdict(s,q):checked?feedback(q,choice):''}
 ${!exam&&!checked?`<label class="confidence">Como você chegou à resposta? <select id="confidence">${opt(['Prefiro não informar','Tenho certeza','Estou em dúvida','Chutei'],s.confidence[q.id])}</select></label>`:''}
 <div class="spread bottom">${exam?button('prev',icon('ArrowLeft',16)+'Anterior','btn ghost',i===0?'disabled':''):checked?'<span></span>':button('dontknow','Ainda não sei','btn ghost')}
 ${exam?(i===total-1?button('confirmSubmit','Revisar e enviar'):button('next','Próxima '+icon('ArrowRight',16),binary&&!locked?'btn ghost':'btn')):checked?button('next',i===total-1?'Ver resultado':'Continuar '+icon('ArrowRight',17)):button('check','Conferir resposta','btn',choice==null?'disabled':'')}</div></div>
 <aside class="card studybox" aria-label="Controles da atividade"><h2>${exam?'Mapa da prova':'Seu treino'}</h2>
 ${exam?`<div class="map${binary?' binaryMap':''}">${s.items.map((x,j)=>examCell(s,x,j)).join('')}</div><p>${done} de ${total} respondidas</p><small>${binary?'Confirmações · '+s.confirmedCount+'. O ponto indica rascunho. O sinal ✓ indica resposta confirmada.':'A marca de seleção indica uma resposta salva. A correção aparece na entrega.'} A estrela marca uma questão para rever.</small>${button('confirmSubmit','Entregar prova','btn wide')}`:`<p>${Object.keys(s.checked).length} de ${total} corrigidas</p><small>Uma dica pode ajudar a escolher a estratégia. Use quando quiser.</small>`}
 </aside></div>`
}
function guardExamTab(){
 // A aba antiga ainda pode exportar sua própria cópia. Não mostre nela outro
 // resultado para uma escolha que a aba mais recente já pode ter fixado.
 let conflict=false
 try{conflict=(localStorage.getItem(storageKey)||'')!==stored}catch{/* O aviso de gravação cobre o modo sem armazenamento. */}
 if(conflict)throw Error('O progresso mudou em outra aba. Reabra a versão mais recente antes de confirmar.')
}
function finish(s){
 if(s.mode==='exam')guardExamTab()
 submit(state,s,content)
 save();go('resultado/'+s.id)
}
function result(s){
 const exam=s.mode==='exam',r=exam?assess(s):score(s.items,s.answers),m=byId[s.module]
 const seq=listModules(m.discipline),next=seq[seq.indexOf(m)+1]
 const approved=exam&&r.pass
 const wrong=s.items.filter(q=>!q.void&&q.answer!==s.answers[q.id])
 const counts=Object.fromEntries([...new Set(s.items.map(q=>q.level))].map(n=>[n,s.items.filter(q=>!q.void&&q.level===n)]))
 const canAdvance=approved&&next&&content[next.id]&&guidedEligible(next.id)
 const missing=Math.max(0,Math.ceil(r.n*4/5)-r.ok)
 const message=r.assisted?'Tentativa com consulta. Suas respostas e a correção ficam disponíveis para estudar. Para obter domínio, faça outra prova sem consultar o conteúdo.':!exam?'Treino formativo. Esta tentativa não concede nota de domínio.':
   approved?'Nota de domínio adquirida · '+pct(r.ok,r.n)+'. '+(canAdvance?'Próxima aula sugerida · '+next.title:seq.every(x=>signed(x.id))?'Matéria concluída.':'A aprovação vale para este módulo e sua matriz. Outros pré-requisitos permanecem como estavam.'):
   'Resultado da tentativa — não aprovado. '+(missing?('Para chegar a 80%, '+(missing===1?'faltou um acerto.':'faltaram '+missing+' acertos.')):'O percentual global foi suficiente. Falta atingir o mínimo em uma habilidade.')+
   (passed(state,s.module)?' Sua aprovação anterior permanece válida.':' Sem nota de domínio. Você pode revisar e tentar de novo.')
 const criteria=(r.checks||[]).map(c=>`<p class="callout ${5*c.ok>=4*c.n?'sage':'amber'}"><b>${esc(c.skill)}</b><br>${c.ok} de ${c.n} acertos. Mínimo de ${Math.ceil(.8*c.n)} para avançar.</p>`).join('')
 const breakdown=r.objectives?.length?`<details class="breakdown"><summary>Ver o resultado por habilidade</summary>${expanded[m.id]?'<p>Quando a questão envolve mais de um assunto, ela conta uma vez na parte inicial. Na correção, você pode rever a primeira parte em que sua resposta divergiu.</p>':''}${r.objectives.map(o=>`<div class="spread gap"><span>${esc(o.title)} · <b>${o.ok} de ${o.n}</b></span>${o.section?button('reviewPart:'+m.id+':'+o.section,'Rever parte '+o.section,'inline'):link('aula/'+m.id,'Rever aula','inline')}</div>`).join('')}</details>`:''
 return back('evolucao','Minha evolução')+title(approved?'Módulo aprovado':exam?'Resultado da prova':'Treino concluído',m.title+' · '+dt(s.finished))+
 `<div class="card prose"><div class="resultbig">${r.ok} de ${r.n} <span>${pct(r.ok,r.n)}</span></div><p>${r.wrong} erros · ${r.blank} em branco · ${s.items.length-r.n} anuladas</p>${exam?'<small>Corte de 80% · '+Math.ceil(r.n*4/5)+' de '+r.n+' válidas. '+(s.feedbackPolicy==='binary-v1'?'Confirmação por questão.':'Correção na entrega.')+'</small>':''}<p>${esc(message)}</p><small>${s.consultation?'Consulta · ':''}${esc(studyModes[originMode(s.origin)])} · ${esc(s.school)} · ${esc(s.formCode||s.origin?.edition||'Edição anterior')}</small>
 ${next&&!canAdvance?link('aula/'+next.id,'Estudar o próximo módulo','inline'):''}${criteria}${breakdown}
 <div class="levelscores">${Object.entries(counts).map(([n,items])=>`<small>L${n} · ${items.filter(x=>s.answers[x.id]===x.answer).length}/${items.length}</small>`).join('')}</div>
 <div class="actions">${canAdvance?link('aula/'+next.id,'Avançar '+icon('ArrowRight',16)):can(m.id)?button('exam:'+m.id,exam?'Nova tentativa':'Fazer prova'):button('profile','Rever objetivo')}${link('aula/'+m.id,'Rever aula','btn ghost')}${reverse.access(m.id)?reverse.shortcut(m.id):''}${wrong.length?button('retry:'+s.id+':'+s.items.indexOf(wrong[0]),'Treinar dificuldade','btn ghost'):''}</div></div>
 <section class="block"><h2>Correção comentada</h2><div class="card rows">${s.items.map((q,i)=>{
 if(q.void)return `<p>Questão ${i+1} anulada. Ela foi retirada da nota.</p>`
 const good=s.answers[q.id]===q.answer
 return `<details class="module"><summary class="row">${row(badge(good?'Check':'Lightbulb',good?'jade':'orange'),pad(i+1)+' · '+(q.objective||q.skill),good?'Acerto':s.answers[q.id]==null?'Em branco':'Revisar',icon('ChevronDown'))}</summary><div class="details prose"><p class="preserve">${esc(q.prompt+(q.context?' '+q.context:''))} ${q.proposal?'Proposta — '+esc(q.proposal):''}</p>${feedback(q,s.answers[q.id])}</div></details>`
 }).join('')}</div></section>`
}


function lab(){
 return title('Oficina de discursivas','Leia o exemplo, responda à proposta e use os comentários para reescrever.')+
 `<section class="card prose"><h2>Aprova Escrita</h2>
 <p>Escolha uma das seis faixas de estudo e uma dificuldade de D1 a D7. Planeje a resposta, escreva e compare sua versão com o espelho de correção.</p>
 <div class="actions">${link('escrita','Escolher proposta')}${link('reverso/D05.M01','Começar com uma questão','btn ghost')}${link('escrita/receita','Discursivas da Receita Federal','btn ghost')}</div>
 ${essayLab.resume()}</section><h2>Cinco oficinas para escolher</h2><div class="card rows">${listModules('D05').map(m=>{
 const t=taskFor(m.id),active=openable(m.id)
 return link(active?(state.drafts[m.id]?.trim()?'texto/':'aula/')+m.id:'materia/D05',row(badge(active?'PenLine':'Lock',active?'purple':'neutral'),m.id.slice(-2)+' · '+t.title,active?(state.drafts[m.id]?.trim()?'Continuar texto · ':'')+m.title+' · '+t.genre+' · '+t.minWords+' a '+t.maxWords+' palavras':'Conclua a proposta anterior com 80% para avançar.'),'row')
 }).join('')}</div><p class="muted">As cinco propostas são autorais. A análise local oferece uma estimativa por critérios. Uma paráfrase válida pode precisar de leitura humana.</p>`+essayHistory()
}
function essayHistory(){
 return state.essays.length?`<section class="block"><h2>Minhas versões</h2><div class="card rows">${[...state.essays].reverse().map(e=>link('correcao/'+e.id,row(badge('ScrollText','purple'),taskFor(e.module).title,dt(e.when)+' · '+(e.pending?'Revisão necessária':e.score+'/100 · '+(e.passed?'Aprovada':'Rever texto'))),'row')).join('')}</div></section>`:''
}
function editor(id){
 const t=taskFor(id)
 return back('aula/'+id,'Voltar à aula')+title(t.title,t.genre+' · '+t.theme,button('voice',icon('Volume2',17)+'Ouvir proposta','btn ghost'))+`<div class="reading"><div class="card prose"><h2>Proposta</h2><p id="essayPrompt">${esc(t.prompt)}</p><details><summary>Critérios da correção</summary><p>O conteúdo vale 60 pontos, em quatro quesitos de 15. O atendimento ao comando vale 15, a organização vale 15 e a linguagem vale 10. A análise usa indícios do texto e pode exigir revisão.</p></details>
 <label>Sua resposta<textarea id="writing" rows="11" maxlength="16000" placeholder="Escreva sua resposta aqui…">${esc(state.drafts[id])}</textarea></label>
 <div class="spread gap"><small><span id="words">${(state.drafts[id]||'').trim().split(/\s+/).filter(Boolean).length}</span> palavras · Faixa de ${t.minWords} a ${t.maxWords}</small>${button('evaluate:'+id,'Corrigir texto '+icon('ArrowRight',17))}</div>
 <small class="sub">A estimativa é local. Com 80 de 100 pontos e sem alertas de revisão, você conquista a aprovação nesta oficina.</small></div>
 <aside class="card studybox" aria-label="Controles da atividade"><h2>Como desenvolver</h2><p>${esc(t.guide)}</p>${t.hints.map((h,i)=>`<details><summary>Dica ${i+1}</summary><p>${esc(h)}</p></details>`).join('')}<details><summary>Exemplo de outro tema</summary><p>${esc(t.example)}</p></details></aside></div>`
}
function responsePage(e){
 const t=taskFor(e.module),r=review(t,e.text),next=listModules('D05')[Number(e.module.slice(-2))]
 return back('redacao','Oficina de discursivas')+title('Correção por critérios',t.title,button('voice',icon('Volume2',17)+'Ouvir correção','btn ghost'))+`<div class="card prose" id="essayReview"><div class="resultbig">${r.needsReview?'Revisão necessária':r.score+'/100'} <span>${e.passed?'Aprovada':r.needsReview?'Sem nota final':'Reescreva'}</span></div>
 <p>${esc(r.message)}</p><details open><summary>Sua versão</summary><p class="preserve">${esc(e.text)}</p></details>
 ${r.criteria.map(c=>`<section class="criterion">${cardhead(esc(c.title),'<b>'+c.score+'/'+c.max+'</b>')}<progress aria-label="${esc(c.title)}" value="${c.score}" max="${c.max}"></progress>${c.excerpt?'<blockquote>'+esc(c.excerpt)+'</blockquote>':''}<p>${esc(c.feedback)}</p></section>`).join('')}
 <h2>Resposta de referência</h2><p class="preserve">${esc(t.model)}</p><div class="callout sage">${esc(r.rewrite)}</div>
 <div class="actions">${button('rewrite:'+e.id,'Reescrever esta versão')+button('copyessay:'+e.id,'Baixar para revisão','btn ghost')}${e.passed&&next&&openable(next.id)?link('aula/'+next.id,'Próxima aula →','inline'):''}</div>
 <small>A correção usa padrões de texto. Se a análise divergir do seu argumento, baixe o relatório para uma segunda leitura. Não há envio automático a um corretor.</small></div>`
}
function diagnostics(){
 const byLevel=levels.map((label,i)=>{
  const all=rows.filter(r=>r.q.level===i+1),total=all.length,ok=all.filter(r=>r.correct).length
  if(!total)return ''
  return `<div class="metric"><div class="spread"><b>L${i+1} · ${label}</b><b>${pct(ok,total)}</b></div><progress aria-label="Acertos" value="${ok}" max="${total}"></progress><small>${ok} de ${total} acertos · ${all.filter(x=>x.help).length} com dica · ${all.filter(x=>x.choice===null).length} em branco</small></div>`
 }).join('')
 const lastMistake=!state.sessions.exam&&rows.find(r=>!r.correct)
 const all=state.history.filter(m=>m.mode==='exam').slice().reverse()
 const newest=all[0],older=newest?all.slice(1).find(m=>m.module===newest.module&&m.school===newest.school&&m.format===newest.format&&m.engineVersion===newest.engineVersion):null
 let change=''
 if(older){
   const a=assess(older),b=assess(newest)
   const diff=100*(b.ok/b.n-a.ok/a.n)
   const label=diff===0?'A taxa de acerto se manteve.':'A taxa de acerto '+(diff>0?'subiu ':'caiu ')+Number(Math.abs(diff).toFixed(2)).toLocaleString('pt-BR')+' pontos percentuais.'
   change=`<p><strong>${label}</strong> ${a.ok}/${a.n} em ${dt(older.finished)} e ${b.ok}/${b.n} em ${dt(newest.finished)}.</p><small>${esc(byId[newest.module].title)} · ${esc(newest.school)} · ${esc(newest.format)}. Comparação das duas últimas provas desse mesmo perfil e módulo. A dificuldade dos itens pode variar.</small>`
 } else if(newest)change='<p class="sub">Faça outra prova do mesmo módulo, com a mesma escolaridade e formato, para comparar os resultados.</p>'
 return (lastMistake?`<section class="block"><h2>Último ponto a rever</h2><div class="card prose">
 <strong>${esc(lastMistake.q.objective||lastMistake.q.skill)}</strong><p class="preserve">${esc(lastMistake.q.prompt+(lastMistake.q.context?' '+lastMistake.q.context:''))}${lastMistake.q.proposal?' Proposta — '+esc(lastMistake.q.proposal):''}</p>${feedback(lastMistake.q,lastMistake.choice)}
 <div class="actions">${button('retry:'+lastMistake.s.id+':'+lastMistake.s.items.indexOf(lastMistake.q),'Treinar este ponto')+link('aula/'+lastMistake.s.module,'Rever aula','btn ghost')}</div></div></section>`:'')+
 (change?`<section class="block"><h2>Comparação de provas</h2><div class="card metric">${change}</div></section>`:'')+
 `<section class="block"><h2>Acertos por dificuldade</h2><div class="card rows">${byLevel}</div></section>`
}

function evolution(){
 const all=rows.length,good=rows.filter(x=>x.correct).length
 const follow=recoverySummary(rows)
 const groups=[...new Set(rows.map(r=>r.s.module))]
 const exams=state.history.filter(s=>s.mode==='exam')
 const labels=[['Acertos nos módulos',pct(good,all),good+' de '+all],['Sem dica',rows.filter(r=>r.correct&&!r.help&&!r.s.consultation).length,'acertos sem pista ou consulta'],['Provas',exams.length,exams.filter(s=>assess(s).pass).length+' aprovações']]
 return title('Minha evolução','Resultados deste dispositivo, desde o início.',link('erros',icon('BookMarked',18)+'Caderno de erros','btn ghost'))+
 stats.view()+`<section class="cards"><h2 class="sr">Treinos e provas de módulos</h2>${labels.map(([l,v,sub])=>`<div class="card kpi"><small>${l}</small><strong>${v}</strong><small>${sub}</small></div>`).join('')}</section>
 ${creditSummary()}${study.tracking()}
 ${all<5?'<p class="muted">Ainda há poucos dados para estimar tendências.</p>':''}
 ${!all?empty('TrendingUp','Sua evolução começa no treino','Responda às primeiras questões para descobrir o que revisar.',link('praticar','Escolher treino')):`<section class="block"><h2>Desempenho por módulo</h2><div class="card rows">${groups.map(id=>{
 const group=rows.filter(x=>x.s.module===id),ok=group.filter(x=>x.correct).length
 return `<div class="metric"><div class="spread"><b>${esc(byId[id].title)}</b><b>${pct(ok,group.length)}</b></div><progress aria-label="Acertos" value="${ok}" max="${group.length}"></progress><small>${ok} de ${group.length} acertos · ${group.filter(x=>x.choice===null).length} em branco · ${group.filter(x=>!x.correct&&x.s.confidence[x.q.id]==='Tenho certeza').length} erros com certeza</small></div>`
 }).join('')}</div></section>`}
 ${follow?`<section class="block"><h2>Depois de revisar</h2>
 <div class="card prose"><strong>${esc(follow.skill)}</strong>
 <p>Você voltou a uma dificuldade de ${dt(follow.when)}. No treino de revisão, acertou ${follow.correct} de ${follow.total} questões desse tipo. Acertos sem dica · ${follow.unaided}.</p>
 <p>${follow.unaided===follow.total?'Na próxima revisão, tente explicar como chegou ao resultado.':'Releia o exemplo com calma e tente novamente sem a dica quando quiser.'}</p>
 ${link('resultado/'+follow.id,'Ver treino corrigido','inline')}</div></section>`:''}
 ${all?diagnostics():''}
 ${state.history.length?`<section class="block"><h2>Histórico de tentativas</h2><div class="card rows">${[...state.history].reverse().map(s=>{
 const exam=s.mode==='exam',r=exam?assess(s):score(s.items,s.answers)
 return link('resultado/'+s.id,row(badge(exam?'ListChecks':'BookOpen'),byId[s.module].title+' · '+r.ok+'/'+r.n,dt(s.finished)+' · '+(exam?(r.pass?'Nota de domínio adquirida':'Resultado da tentativa — não aprovado'):'Treino')+' · '+s.school),'row')
 }).join('')}</div></section>`:''}${essayHistory()}`
}
function notebook(){
 const mistakes=rows.filter(r=>!r.correct)
 const tags=[...new Set(mistakes.map(r=>r.s.module))]
 return title('Caderno de erros','Reveja a resposta, entenda o motivo e treine outra questão.')+study.tracking(true)+(!mistakes.length?empty('BookMarked','Sem erros em treinos e provas de passagem','Suas respostas incorretas e em branco aparecerão aqui após a correção.',link('praticar','Ir para questões')):`
 ${due.length?`<div class="card rows"><div class="metric">${cardhead('Revisões programadas','<small>'+due.length+' habilidades</small>')}</div>${due.slice(0,4).map(r=>button('retry:'+r.s.id+':'+r.s.items.indexOf(r.q),row(badge('History','jade'),r.q.skill,day(r.due)<=day()?'Revisar hoje':'Próxima revisão · '+dt(r.due)),'row')).join('')}</div>`:''}
 <section class="block">${cardhead(mistakes.length+' registros',`<select id="errFilter" aria-label="Filtrar erros"><option value="">Todos os módulos</option>${tags.map(t=>'<option value="'+t+'">'+esc(byId[t].title)+'</option>').join('')}</select>`)}
 <div class="card rows">${mistakes.map(({q,s,choice,when})=>`<details class="module" data-module="${s.module}"><summary class="row">${row(badge('Lightbulb','orange'),q.skill,dt(when)+' · '+byId[s.module].title+' · L'+q.level+(choice==null?' · Em branco':''),icon('ChevronDown'))}</summary>
 <article class="details prose"><p class="preserve">${esc(q.prompt+(q.context?' '+q.context:''))} ${q.proposal?'Proposta — '+esc(q.proposal):''}</p>${feedback(q,choice)}<label>Minha anotação<textarea data-note="${esc(q.id)}" rows="2" maxlength="2000">${esc(state.notes[q.id])}</textarea></label>
 <div class="actions">${button('retry:'+s.id+':'+s.items.indexOf(q),'Treinar novamente')}${link('aula/'+s.module,'Rever aula','inline')}${reverse.shortcut(s.module)}</div></article></details>`).join('')}</div></section>`)
}
function sources(){
 const selected=catalog.boards.find(b=>b.name===state.profile.board)
 return title('Editais e fontes','Amostra de referências do currículo. As questões da plataforma são autorais.',button('profile',icon('SlidersHorizontal',17)+'Objetivo','btn ghost'))+
 `<div class="card prose"><h2>${esc(boardLabel())}</h2><p>${esc(selected?.note||'Defina sua banca e confirme o formato da sua prova no edital.')}</p><small>${esc(state.profile.school)} · ${esc(state.profile.sphere)} · ${esc(state.profile.body)} · ${esc(state.profile.format)}</small><p class="sub">As escolhas de banca, esfera e instituição registram seu objetivo. A escolaridade define a matriz da prova e o formato define as alternativas. Esta versão ainda não reproduz pesos de cada concurso.</p></div>
 <section class="block"><h2>Documentos de referência</h2><label class="search">${icon('Search')}<input id="searchRefs" placeholder="Pesquisar órgão ou assunto" aria-label="Filtrar documentos"></label><div class="card rows">${catalog.sources.map(s=>`<a class="row sourceRow" target="_blank" rel="noreferrer" href="${esc(s.url)}">${row(badge('FileText','neutral'),s.name,s.description,icon('ExternalLink',16))}</a>`).join('')}</div></section>`
}
function profile(){
 const p=state.profile
 const field=(name,label,options)=>`<label>${label}<select name="${name}">${opt(options,p[name])}</select></label>`
 pop('Meu objetivo',`<form id="profile"><label>Como quer ser chamado? <input name="name" placeholder="Nome opcional" value="${esc(p.name)}" maxlength="40"></label>
 ${planner.switcher(true)}
 ${field('school','Escolaridade',Object.keys(plans))}
 <div class="two">${field('sphere','Esfera',['Todas as esferas','Municipal','Estadual','Distrital','Federal'])}${field('body','Instituição',['Qualquer órgão','Administração direta','Autarquia','Fundação','Estatal','Tribunal','Universidade','Conselho','Segurança pública'])}</div>
 ${field('board','Banca',['Todas as bancas',...catalog.boards.map(b=>b.name),'Outra banca'])}<label id="other" ${p.board==='Outra banca'?'':'hidden'}>Nome da banca<input name="custom" maxlength="70" value="${esc(p.custom)}"></label>
 ${field('format','Formato dos itens',formats)}
 <p class="sub">Escolha a escolaridade do cargo que você quer. Ao mudar para uma prova com outros níveis, suas notas ficam no histórico. Você pode precisar fazer outra prova para avançar. As tentativas abertas mantêm as regras originais.</p><button class="btn wide">Salvar objetivo</button></form>`)
}
function download(name,text,mime='text/plain'){
 const a=document.createElement('a'),url=URL.createObjectURL(new Blob([text],{type:mime+';charset=utf-8'}))
 a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),2000)
}
function settings(){
 pop('Leitura e preferências',`${readingForm(state.profile)}
 <hr><h3>Dados locais</h3><p>Progresso, respostas e textos ficam neste navegador. Exporte uma cópia antes de trocar de dispositivo ou arquivo. Guarde-a em local privado.</p>
 <div class="actions">${button('backup',icon('Download',16)+'Exportar','btn ghost')+button('import',icon('Upload',16)+'Restaurar','btn ghost')}</div>
 <input type="file" accept=".json" id="backupFile" hidden>${button('clear',icon('Trash2',16)+'Apagar dados locais','inline danger')}`)
 previewReading($('#settings'))
}


const route=()=>location.hash.slice(1).split('/')
function session(){
 const view=route()[0]
 return view==='prova'?state.sessions.exam:view==='treino'?state.sessions.practice:null
}
function creditSummary(){
 const credits=mastery(state)
 const approved=[...credits].sort(([a],[b])=>a.localeCompare(b))
 return `<section class="card prose planBlock" id="mastery">
 <h2>Notas de domínio</h2><p><strong>${credits.size} de ${catalog.modules.length} módulos aprovados</strong> · ${esc(state.profile.school)}</p>
 <p>Uma nota por módulo, usando o melhor resultado aprovado na matriz compatível. As oficinas usam a própria rubrica. As demais tentativas continuam no histórico.</p>
 ${approved.length?`<details><summary>Consultar aprovações</summary>${approved.map(([id,r])=>`<p>${link((r.type==='exam'?'resultado/':'correcao/')+r.id,esc(byId[id].title)+' · '+pct(r.ok,r.n),'inline')}<small>${id} · ${dt(r.when)} · ${esc(r.school||'Oficina')} · Edição ${esc(r.edition)}</small></p>`).join('')}</details>`:''}
 <small>${Object.keys(state.studied).length} aulas consultadas · ${state.diagnostics?.length||0} diagnósticos sem nota</small>
 </section>`
}
function ideaFor(id){
 const prior=previous(id)
 const related={D14:'D08.M07',D15:'D14.M01',D16:'D08.M07',D32:'D31.M01',D38:'D37.M01',D55:'D54.M01',D56:'D55.M01'}
 const base=related[id.slice(0,3)]
 if(base&&openable(base))return base
 return prior&&openable(prior)?prior:id
}
function baseAdvice(id){
 if(guidedEligible(id))return ''
 if(state.hiddenBases?.includes(id))return button('showBase:'+id,'Mostrar sugestão de revisão','inline')
 return `<section class="worked"><b>Antes de começar</b><p>Há fundamentos sem aprovação registrada. Se ajudar, reveja ${esc(byId[ideaFor(id)].title)} e volte a esta parte.</p>
 <div class="actions">${link('ajuda/'+id,'Revisão curta','inline')}${button('hideBase:'+id,'Ir direto ao assunto','inline')}</div></section>`
}
function helpPage(id,diagnose){
 const m=byId[id],basis=ideaFor(id),first=depthData[byId[basis].topics[0].id]
 const g=guides[basis]??lessons[basis].guide,check=g?.check
 const part=state.readingAt?.[id]||1
 const nav=link('aula/'+id,'Voltar à parte '+part,'btn ghost')
 const options=`<div class="actions">${nav}${link('topico/'+m.topics[0].id,'Outra explicação','inline')}${content[id]?button('exam:'+id,'Fazer avaliação direta','inline'):''}</div>`
 if(diagnose&&check)return back('aula/'+id,m.title)+title('Diagnóstico opcional','Uma pergunta de aquecimento sobre '+byId[basis].title+'. Você pode pular. Esta atividade não vale nota.',button('voice',icon('Volume2')+'Ouvir pergunta','btn ghost'))+
  `<section class="card prose" id="depthListen"><form id="diagnostic" data-id="${id}" data-basis="${basis}">
  <fieldset><legend>${esc(check.prompt)}</legend>${check.choices.map((v,i)=>`<label class="option"><input type="radio" name="response" value="${i}" required><span>${String.fromCharCode(65+i)}</span>${esc(v)}</label>`).join('')}</fieldset>
  <div class="actions"><button class="btn">Conferir</button>${link('aula/'+id,'Pular e continuar','inline')}</div></form>
  <div tabindex="-1" role="status" id="diagnosticFeedback"></div><div id="afterDiagnostic" hidden>${link('ajuda/'+id,'Rever fundamento')}${options}</div></section>`
 return back('aula/'+id,m.title)+title('Revisão curta',byId[basis].title,button('voice',icon('Volume2')+'Ouvir explicação','btn ghost'))+
  `<section class="card prose" id="depthListen"><h2>${esc(first.goal)}</h2><p>${esc(first.lesson)}</p>
   <div class="worked"><b>Exemplo</b><p>${esc(first.examples[0][0])}</p><p>${esc(first.examples[0][1])}</p></div>
   <details><summary>Conferir outro caso</summary><p>${esc(first.examples[1][0])}</p><p>${esc(first.examples[1][1])}</p></details>
   ${g?.glossary?.length?`<details><summary>Palavras que ajudam</summary><dl>${g.glossary.map(([k,v])=>'<dt>'+esc(k)+'</dt><dd>'+esc(v)+'</dd>').join('')}</dl></details>`:''}
   ${options}</section>`
}
function checkDiagnostic(form,index){
 const {id,basis}=form.dataset
 if(independentExam()||!openable(id)||!openable(basis)||form.hidden)return
 const check=(guides[basis]??lessons[basis].guide).check
 if(!check.choices[index])return
 const correct=check.correct===index
 ;(state.diagnostics??=[]).push({module:basis,target:id,correct,time:Date.now()})
 save()
 form.hidden=true
 const output=$('#diagnosticFeedback')
 output.textContent=(correct?'Acertou. ':'Vale rever este ponto. ')+check.feedback[index]+' Este resultado orienta o estudo e não concede aprovação.'
 $('#afterDiagnostic').hidden=false
 output.focus()
}
function examNotice(){
 return `<p>Você pausou a prova. As respostas e a posição estão guardadas. Para estudar este conteúdo agora, mude a tentativa para prática com consulta. Ela continuará com correção e resultado, sem conceder domínio. Essa mudança vale só para esta tentativa e não pode ser desfeita.</p>
 <p>Ajustar a leitura, ouvir a questão ou usar o rascunho mantém a prova independente.</p>
 <div class="actions">${link('prova','Retomar prova')}${button('consult','Quero consultar o conteúdo','btn ghost')}${link('materias','Explorar a biblioteca','inline')}</div>`
}
function protectedByExam(view,id){
 const exam=state.sessions.exam
 if(!independentExam())return false
 if(['apostila','biblioteca','laboratorios','quadro','guia','caderno','habilidades','diagnostico','ajuda','erros','balanco','simulados','simulado','flashcards','reverso','tribunais'].includes(view))return true
 if(['aula','topico'].includes(view))return id?.slice(0,7)===exam.module
 if(view==='treino')return state.sessions.practice?.module===exam.module
 if(view==='resultado')return state.history.some(s=>s.id===id&&s.module===exam.module)
 return false
}

// Só campos dos experimentos. Nenhuma resposta de prova entra neste estado temporário.
function rememberExperiment(){
 const form=root.querySelector('#vary092,#lab093 form')
 if(!form)return
 const fields=f=>[...f.querySelectorAll('input,select')]
 const values=fields(form).map(el=>el.value)
 const invalid=form.querySelector('[aria-invalid=true]')
 const pending=form.id==='vary092'?!$('#varyResult li'):$('.lx-output')?.hidden
 const box=form.closest('#lab093')||form
 const boxHeight=box.offsetHeight,top=box.getBoundingClientRect().top
 return ()=>{
   const next=root.querySelector('#vary092,#lab093 form')
   if(!next||fields(next).length!==values.length)return
   fields(next).forEach((el,i)=>{el.value=values[i]})
   if(pending&&!invalid)next.dispatchEvent(new Event('input',{bubbles:true}))
   else next.dispatchEvent(new Event('submit',{cancelable:true}))
   if(top<innerHeight&&top>-boxHeight)window.scrollBy(0,(next.closest('#lab093')||next).getBoundingClientRect().top-top)
 }
}
function render(keep=false){
 const resume=keep&&rememberExperiment()
 if(modal.open)modal.close()
 reader.stop()
 const [page='inicio',id]=route(),view=page||'inicio'
 rows=attempts(state);due=reviewPlan(rows)
 const p=state.profile
 applyReading(p)
 const known=Object.hasOwn(byId,id)
 const m=known?byId[id]:null
 let body
 if(['apostila','biblioteca','laboratorios','quadro','guia','caderno','aula','topico','treino','resultado','balanco','erros','simulados','simulado','tribunais','reverso','flashcards','diagnostico','ajuda','escrita'].includes(view)&&!protectedByExam(view,id))skills.consult()
 if(protectedByExam(view,id))body=title('Prova em andamento')+'<section class="card prose">'+examNotice()+'</section>'
 else if(view==='apostila')body=books.page(id,route()[2],route()[3])
 else if(view==='biblioteca')body=books.library(id)
 else if(view==='laboratorios'&&id==='D08.M07.T01')body=school.page(id)
 else if(view==='laboratorios'||view==='quadro')body=visual.studio(id,view)
 else if(view==='guia')body=school.page(id)
 else if(view==='caderno')body=school.notebook()+books.notes()
 else if(view==='habilidades')body=skills.page(id)
 else if(view==='tribunais')body=tribunals.page()
 else if(view==='reverso')body=reverse.page(id)
 else if(view==='editais')body=planner.page()
 else if(view==='foco')body=planner.editor(id)
 else if(view==='flashcards')body=memory.page(id)
 else if(['diagnostico','ajuda'].includes(view)&&m)body=openable(id)?helpPage(id,view==='diagnostico'):discipline(subjects[m.discipline],id)
 else if(view==='materias')body=library()
 else if(view==='materia'&&Object.hasOwn(subjects,id))body=discipline(subjects[id])
 else if(view==='aula'&&m){
  if(openable(id)){
   if(day(state.studied[id]||0)!==day()){state.studied[id]=Date.now();state.readDays=[...new Set([...(state.readDays||[]),day()])].slice(-14);save()}
   if(content[id])practiceSubject=m.discipline
   if(state.lastLesson!==id||content[id]&&state.last!==id){state.lastLesson=id;if(content[id])state.last=id;save()}
   body=lesson(id)
  } else body=discipline(subjects[m.discipline],id)
 }
 else if(view==='topico'&&Object.hasOwn(depthData,id)){
   const mid=id.slice(0,7)
   body=study.topic(id)+'<div class="actions">'+(visual.canTeach()?link('apostila/'+id,'Abrir na apostila'):'')+school.launch(id,'Abrir guia de estudo','btn ghost')+(units[id]||units[mid]?.topic===id?reverse.shortcut(units[id]?id:mid,'btn ghost'):'')+'</div>'
 }
 else if(view==='simulados')body=study.hub(Object.hasOwn(depthData,id)&&openable(id.slice(0,7))?id:'',id==='edital',id)
 else if(view==='simulado')body=study.running()
 else if(view==='balanco'&&/^\d+$/.test(id))body=study.result(id)
 else if(view==='praticar')body=practice()
 else if(['prova','treino'].includes(view))body=session()?question(session()):practice()
 else if(view==='resultado'){const s=state.history.find(h=>h.id===id);body=s?result(s):evolution()}
 else if(view==='escrita')body=essayLab.page(id,route()[2])
 else if(view==='redacao')body=lab()
 else if(view==='texto')body=m&&taskFor(id)&&openable(id)?editor(id):lab()
 else if(view==='correcao'){const e=state.essays.find(h=>h.id===id);body=e?responsePage(e):lab()}
 else if(view==='evolucao')body=evolution()+reverse.history()
 else if(view==='erros')body=notebook()+reverse.history()
 else if(view==='fontes')body=sources()
 else body=home()
 const today=new Date().toLocaleDateString('pt-BR',{weekday:'long',day:'numeric',month:'long'})
 root.innerHTML=`<aside class="sidebar" aria-label="Menu principal">${nav(view)}</aside><div class="shell">
 <header><div class="mobile">${button('menu',icon('Menu',24),'icon','aria-label="Abrir menu"')+link('inicio',icon('BookOpenCheck',24)+'Aprova','logo')}</div>
 <span class="date">${icon('CalendarDays',17)} ${today.charAt(0).toUpperCase()+today.slice(1)}</span>
 <div class="actions">${button('search',icon('Search',19)+'<span>Buscar matéria</span>','searchBtn','aria-label="Buscar matéria"')}${button('theme',icon(p.dark?'Sun':'Moon',19),'icon','aria-label="Alternar tema" title="Alternar tema"')}
 ${button('settings',icon('Type',19)+'<span>Leitura</span>','icon readButton','aria-label="Leitura e preferências" title="Leitura e preferências"')}</div></header>
 <main id="main" tabindex="-1"><div id="storage" class="callout amber" ${blocked?'':'hidden'}>Gravação local suspensa. Se houver outra aba, reabra a versão mais recente. Exporte antes de sair. ${button('backup','Exportar','inline')}</div>
 ${body}<footer>${button('tour',icon('CircleHelp',16)+'Como estudar','inline')}<br>Aprova 0.9.4 · Estudo individual · Dados neste dispositivo</footer></main></div>`
 humanize(root)
 visual.bind(root)
 if(view==='escrita')essayLab.bind()

 bindNumbers(root)
 bindProportion(root)
 bindBudget(root)
 bindTextLab(root)
 study.bind()
 planner.bind()
 if(!protectedByExam(view,id)){
   if(['guia','aula','caderno','laboratorios'].includes(view))school.bind()
   if(view==='flashcards')memory.bind(root)
   if(view==='reverso')reverse.bind(id)
   if(view==='habilidades')skills.bind(id)
   if(view==='tribunais')tribunals.bind()
   if(view==='evolucao')stats.bind()
 }
 if(resume)resume()
 if(state.modeRecovered){delete state.modeRecovered;notify('Modo desconhecido. Restauramos a trilha guiada e preservamos seus resultados.')}
 document.title=($('#main h1')?.textContent||'Estudos')+' · Aprova'
 if(!keep){
   window.scrollTo(0,0)
   if(view!=='inicio')$('#main').focus({preventScroll:true})
   else if(location.hash)$('#main').focus({preventScroll:true})
 }
 books.bind(root)
 if(partToFocus){focusPart(partToFocus);partToFocus=0}
 if(keep&&restoreAction){
   const targets=Array.from(root.querySelectorAll('[data-do]')).filter(x=>x.dataset.do===restoreAction&&x.getClientRects().length)
   ;(targets.at(-1)||$('#main')).focus({preventScroll:true})
 }
 restoreAction=''
}
let candidate,restoreAction=''
function act(action,trigger){
 const [key,id,idx]=action.split(':'),s=session(),q=s?.items[s.pos]
 const next=()=>{save();render()}
 if(key.startsWith('mock')||key==='spellMock')return study.action(key,id,item=>reader.play(trigger,item.proposal?spell(item.proposal):item.options.map((x,i)=>'Opção '+String.fromCharCode(65+i)+'. '+spell(x)).join('\n'),state.profile.rate||1))
 if(['activate','focusSchool','planReset','pin','later','exportPlan','exportFocus'].includes(key))return planner.action(key,id)
 switch(key){
 case 'consult':if(independentExam())pop('Transformar em prática com consulta?',`<p>Você conservará as respostas e o caderno. Mesmo com 80% ou mais, esta tentativa não contará como aprovação.</p><div class="actions">${button('close','Cancelar','btn ghost')+button('acceptConsult','Confirmar consulta')}</div>`);break
 case 'acceptConsult':if(independentExam()){allowConsultation(state.sessions.exam);save();render();notify('Consulta registrada. A prova foi mantida como prática.')}break
 case 'hideBase':state.hiddenBases=[...new Set([...(state.hiddenBases||[]),id])];next();break
 case 'showBase':state.hiddenBases=(state.hiddenBases||[]).filter(x=>x!==id);next();break
 case 'depthJump':$('.depthList h2')?.focus();break
 case 'focus':state.profile.focusMode=!state.profile.focusMode;save();restoreAction='focus';render(true);notify(state.profile.focusMode?'Modo foco ativado. Use o menu no topo para navegar.':'Modo foco desativado.');break
 case 'partIndex':$('#part')?.focus();break
 case 'whole':state.profile.wholeLesson=!state.profile.wholeLesson;save();restoreAction='whole';render(true);focusPart(state.readingAt?.[route()[1]]||1);break
 case 'part':movePart(route()[1],Number(id));break
 case 'reviewPart':movePart(id,Number(idx));break
 case 'tour':tour();break
 case 'warm':explainChoice((guides[route()[1]]??lessons[route()[1]].guide).check,Number(id),$('#warmup'));break
 case 'resetReading':$('#settings').outerHTML=readingForm({},true);previewReading($('#settings'));$('#confirmDefaults').focus();break
 case 'menu':pop('Navegação',nav(route()[0]||'inicio'));break
 case 'close':modal.close();break
 case 'settings':settings();break
 case 'profile':profile();break
 case 'interest':{
   if(!Object.hasOwn(subjects,id))return
   const interests=new Set(state.profile.interests)
   if(interests.has(id))interests.delete(id);else interests.add(id)
   state.profile.interests=[...interests]
   restoreAction=action;save();render(true)
   if(!blocked)notify(interests.has(id)?'Matéria adicionada aos seus interesses.':'Matéria removida dos seus interesses.')
   break
 }
 case 'moreHits':{
   const count=filter.limit||8
   refreshResults(count+8)
   $('#directHits')?.children[count]?.focus()
   break
 }
 case 'clearSearch':filter={text:'',axis:'',ready:false};render(true);$('#query')?.focus();break
 case 'search':returnToResult=null;go('materias');setTimeout(()=>$('#query')?.focus(),50);break
 case 'theme':state.profile.dark=!state.profile.dark;save();document.documentElement.classList.toggle('dark',state.profile.dark);$('button[data-do=theme]').innerHTML=icon(state.profile.dark?'Sun':'Moon',19);break
 case 'configure':config(id);break
 case 'exam':setupExam(id);break
 case 'startExam':start(id,'exam');break
 case 'discard':if(state.sessions[id]?.confirmedCount)return;delete state.sessions[id];save();render();notify('Tentativa descartada. Selecione o próximo treino ou prova.');break
 case 'voice':case 'spell':case 'readCorrection':readSection(q,trigger);break
 case 'mark':restoreAction='mark';s.marked[q.id]=!s.marked[q.id];save();render(true);break
 case 'hint':s.hints[q.id]=true;save();render(true);$('.question .worked')?.focus();break
 case 'scratch':$('#scratch').hidden=!$('#scratch').hidden;if(!$('#scratch').hidden)$('#scratchText').focus();break
 case 'confirmAnswer':
   if(s?.mode!=='exam'||s.confirmations?.[q.id]||!trigger.isConnected)return
   guardExamTab()
   confirmAnswer(s,q.id)
   save()
   render(true)
   $('#itemVerdict')?.focus()
   break
 case 'clearChoice':if(s.confirmations?.[q.id]||s.checked[q.id])return;delete s.answers[q.id];save();render(true);$('.option input')?.focus();break
 case 'jump':s.pos=Number(id);next();break
 case 'prev':if(s.pos>0)s.pos--;next();break
 case 'check':case 'dontknow':
   if(s.mode!=='practice'||s.checked[q.id])return
   if(key==='dontknow')s.answers[q.id]=null
   else if(s.answers[q.id]==null)return
   s.checked[q.id]=Date.now();save();render(true);$('.question .callout')?.focus();break
 case 'next':if(s.pos<s.items.length-1){s.pos++;next()}else if(s.mode==='practice'&&s.checked[q.id])finish(s);break
 case 'confirmSubmit':{
   const blanks=s.items.filter(x=>s.answers[x.id]==null).length
   const pending=s.items.filter(x=>s.answers[x.id]!=null&&!s.confirmations?.[x.id])
   const review=s.feedbackPolicy==='binary-v1'?`<p>Confirmadas · ${s.confirmedCount}. Em rascunho · ${pending.length}.</p>${pending.length?'<p>Ao entregar, você confirma também as escolhas em rascunho. Ainda pode revisá-las.</p>'+button('reviewDraft','Rever primeira escolha em rascunho','inline'):''}`:''
   pop('Entregar prova?',`<p>${s.items.length-blanks} de ${s.items.length} respondidas · ${blanks} em branco · ${s.items.filter(x=>s.marked[x.id]).length} marcadas para revisão.</p>${review}${s.consultation?'<p>Esta tentativa com consulta não concede domínio.</p>':''}<p>Ao confirmar, as questões sem resposta valem zero e a tentativa será encerrada.</p><div class="actions">${button('close','Voltar à prova','btn ghost')+button('finish:'+s.id,'Confirmar entrega')}</div>`);break
 }
 case 'reviewDraft':{
   const pos=s.items.findIndex(x=>s.answers[x.id]!=null&&!s.confirmations?.[x.id])
   if(pos>=0){s.pos=pos;next()}
   break
 }
 case 'finish':if(s?.mode==='exam'&&s.id===id)finish(s);break
 case 'retry':{const old=[...state.history,state.sessions.practice].find(h=>h?.id===id),item=old.items[Number(idx)];start(old.module,'practice',item.level,item.skill);break}
 case 'startwriting':go('texto/'+id);break
 case 'evaluate':{
  const text=$('#writing').value.trim()
  if(!text)return notify('Escreva uma resposta antes de pedir a correção.')
  if(!openable(id))return
  const check=review(taskFor(id),text),origin=studyOrigin(state),e={id:uid(),when:Date.now(),module:id,text,origin,score:check.score,pending:check.needsReview,passed:writingCredit(state.essays,id,check,origin)}
  state.essays.push(e);state.drafts[id]=text;save();go('correcao/'+e.id);break
 }
 case 'rewrite':{const e=state.essays.find(x=>x.id===id);state.drafts[e.module]=e.text;save();go('texto/'+e.module);break}
 case 'copyessay':{
  const e=state.essays.find(x=>x.id===id),t=taskFor(e.module),check=review(t,e.text)
  download('Revisao-'+e.module+'.txt',[t.title,t.prompt,e.text,check.needsReview?'Sem nota final · revisão necessária':check.score+'/100',check.message,...check.criteria.map(c=>c.title+' ('+c.score+'/'+c.max+') — '+c.feedback)].join('\n\n'));break}
 case 'backup':download('Aprova-'+day()+'.json',portableBackup(state,content),'application/json');break
 case 'import':$('#backupFile').click();break
 case 'applyBackup':{
  if(!candidate)break
  if((localStorage.getItem(storageKey)||'')!==stored)throw Error('Outra aba modificou o progresso. Exporte e reabra antes de restaurar.')
  const json=serializeProgress(candidate,content)
  localStorage.setItem(storageKey,json);stored=json;state=candidate;candidate=null;blocked=false;go('inicio');notify('Progresso restaurado.');break
 }
 case 'clear':pop('Apagar o progresso?',`<p>As respostas, aprovações, preferências e redações deste navegador serão excluídas. Esta ação é irreversível.</p><div class="actions">${button('backup','Exportar cópia','btn ghost')+button('erase','Apagar tudo','btn danger')}</div>`);break
 case 'erase':localStorage.removeItem(storageKey);stored='';state=fresh();blocked=false;go('inicio');notify('Dados locais apagados.');break
 }
}
document.addEventListener('click',e=>{
 const selected=e.target.closest('#results .row')
 if(selected)returnToResult=selected.getAttribute('href')||selected.dataset.do
 const b=e.target.closest('[data-do]')
 if(b&&!b.disabled)try{act(b.dataset.do,b)}catch(error){notify(error.message)}
 if(e.target.closest('.skip')){e.preventDefault();$('#main')?.focus()}
 if(e.target.closest('a[href^="#"]')&&modal.open)modal.close()
})
modal.addEventListener('click',e=>{if(e.target===modal&&e.clientX<modal.getBoundingClientRect().left)modal.close()})
document.addEventListener('submit',e=>{
 e.preventDefault()
 const f=e.target, val=Object.fromEntries(new FormData(f))
 try{
 if(f.id==='catalogSearch'){$('#resultStatus').focus();$('#resultStatus').scrollIntoView({block:'start'});return}
 if(f.id==='diagnostic'){checkDiagnostic(f,Number(val.response));return}
 if(f.id==='mockForm'){study.begin(f);return}
 if(f.id==='trainForm'){start(f.dataset.id,'practice',Number(val.level),'',val.format);return}
 if(f.id==='profile'){
  if(val.board==='Outra banca'&&!val.custom.trim()){const input=f.elements.custom;input.required=true;input.value='';input.reportValidity();return}
  state.studyMode=val.studyMode;delete val.studyMode
  Object.assign(state.profile,val)
 }
 if(f.id==='settings')Object.assign(state.profile,readingPreferences(val))
 if(!['settings','profile'].includes(f.id))return
 restoreAction=f.id==='profile'?'profile':'settings'
 save();render(true);notify('Preferências atualizadas.')
 }catch(err){notify(err.message)}
})
document.addEventListener('input',e=>{
 const el=e.target
 if(el.id==='query'){filter.text=el.value;refreshResults();return}
 if(el.id==='searchRefs'){for(const x of document.querySelectorAll('.sourceRow'))x.hidden=!mini(x.textContent).includes(mini(el.value));return}
 if(el.id==='writing'){state.drafts[route()[1]]=el.value;$('#words').textContent=el.value.trim().split(/\s+/).filter(Boolean).length;save()}
 if(el.id==='scratchText'){const s=session();s.notes[s.items[s.pos].id]=el.value;save()}
 if(el.dataset.note){state.notes[el.dataset.note]=el.value;save()}
})
document.addEventListener('change',async e=>{
 const el=e.target
 if(el.id==='studyMode'){
   planner.setMode(el.value)
   if(el.value==='reverse')return go('reverso')
   render(true);$('#studyMode')?.focus()
   notify(studyModes[studyMode(state)]+' ativado. Suas notas foram preservadas.')
   return
 }
 if(el.id==='onlyPending')for(const li of document.querySelectorAll('[data-map]'))li.hidden=el.checked&&['full','excluded'].includes(li.dataset.map)
 if(el.id==='scopeOnly'){filter.scope=el.checked;refreshResults()}
 study.change(el)
 if(el.name==='level'&&$('#levelInfo'))$('#levelInfo').textContent=difficultyHelp[Number(el.value)-1]
 if(el.id==='practiceSubject'){
   practiceSubject=el.value
   render(true)
   $('#practiceSubject')?.focus()
   return
 }
 if(el.id==='part'){movePart(route()[1],Number(el.value));return}
 if(el.closest('#settings'))previewReading($('#settings'))
 if(el.name==='board'&&el.closest('#profile')){$('#other').hidden=el.value!=='Outra banca';$('#other input').required=!$('#other').hidden}
 if(['axis','ready','progressFilter'].includes(el.id)){
   filter.axis=$('#axis').value;filter.ready=$('#ready').checked;filter.status=$('#progressFilter').value;refreshResults()
 }
 if(el.id==='errFilter')for(const x of document.querySelectorAll('[data-module]'))x.hidden=!!el.value&&x.dataset.module!==el.value
 if(el.name==='choice'&&el.closest('.question')&&session()){
   const s=session(),id=s.items[s.pos].id
   if(s.checked[id]||s.confirmations?.[id])return
   s.answers[id]=Number(el.value);save()
   if(s.mode==='exam'){
    $('.map .current').outerHTML=examCell(s,s.items[s.pos],s.pos)
    const confirm=$('[data-do=confirmAnswer]')
    if(confirm)confirm.disabled=false
    $('.studybox p').textContent=Object.values(s.answers).filter(x=>x!=null).length+' de '+s.items.length+' respondidas'
   }else $('[data-do=check]').disabled=false
 }
 if(el.id==='confidence'){const s=session();s.confidence[s.items[s.pos].id]=el.value;save()}
 if(el.id==='backupFile'&&el.files[0])try{
   candidate=null
   if(el.files[0].size>12000000)throw Error('Arquivo muito grande.')
   candidate=validData(JSON.parse((await el.files[0].text()).replace(/^\uFEFF/,'')))
   pop('Restaurar cópia?',`<p>Esta cópia contém ${candidate.history.length} tentativas, ${candidate.essays.length} textos das oficinas, ${candidate.writingLab?.history?.length||0} entregas de escrita, ${candidate.mocks?.length||0} simulados e ${focusList(candidate).length} planos. O histórico local será substituído.</p><div class="actions">${button('backup','Salvar cópia atual','btn ghost')+button('applyBackup','Restaurar')}</div>`)
 }catch{candidate=null;el.value='';notify('Arquivo inválido ou incompatível. Nenhum dado alterado.')}
})
window.addEventListener('hashchange',()=>render())
render()
