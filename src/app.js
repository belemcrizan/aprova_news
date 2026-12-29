import {studyUI} from './study.js'
import {createCalibration} from './calibration.js'
import {blueprints} from './blueprints.js'
import {depthData,depthItems} from './depthData.js'
import {proportionLab,bindProportion} from './proportion.js'
import {textLab,bindTextLab} from './textlab.js'
import {sizes,readingPreferences,applyReading,readingForm,previewReading,starterGuide,explainChoice,localReader,spell,difficultyHelp,recoverySummary} from './support.js'
import {guides} from './guides.js'
import {numberLab,bindNumbers} from './numbers.js'
import {serializeProgress,restoreItems} from './progress.js'
import {courseData} from './courseData.js'
import {materialize} from './expansion.js'
import {references} from './references.js'
import {catalog} from './catalog.js'
import {icons} from './icons.js'
import {landscape} from './scenery.js'
import {reading} from './reading.js'
import {math} from './math.js'
import {portuguese} from './portuguese.js'
import {writing,writingLessons,review} from './writing.js'
import {shuffle,levels,plans,formats,fresh,uid,day,previous,attempts,reviewPlan,passed,unlocked,assess,score,submit,createSession,replaySession} from './engine.js'

const $=q=>document.querySelector(q)
const root=$('#app'),modal=$('#modal'),storageKey='aprova.news.estudos.v1'
const expanded=materialize(courseData)
const content={...portuguese,...math,...reading,...expanded}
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
const can=id=>unlocked(state,id,content)
const wrote=id=>state.essays.some(e=>e.module===id&&e.passed)
const signed=id=>id.startsWith('D05')?wrote(id):passed(state,id)
const openable=id=>id.startsWith('D05')?!!writingLessons[id]&&(!previous(id)||wrote(previous(id))):can(id)
function notify(message){
 const node=$('#flash')
 node.textContent=message
 node.className='visible'
 clearTimeout(flashTimer);flashTimer=setTimeout(()=>node.className='',4300)
}
const boardLabel=()=>state.profile.board==='Outra banca'&&state.profile.custom?.trim()?state.profile.custom.trim():state.profile.board
const reader=localReader(notify,icon)
const calibration=createCalibration(catalog,blueprints,depthItems,plans,shuffle)
const study=studyUI({calibration,depthData,catalog,blueprints,byId,subjects,levels,difficultyHelp,
 esc,back,link,button,row,badge,title,icon,dt,pct,readingList,openable,shuffle,getState:()=>state,save,go,pop,render,notify})
let partToFocus=0
function validData(x){
 const cleanId=id=>typeof id==='string'&&/^[a-z0-9-]{8,80}$/i.test(id)
 const bag=obj=>obj&&typeof obj==='object'&&!Array.isArray(obj)
 const requireValid=cond=>{if(!cond)throw Error('Cópia de dados inconsistente.')}
 if(x?.version!==1||!x.profile||!Object.hasOwn(plans,x.profile.school)||!formats.includes(x.profile.format)||!Array.isArray(x.history)||!Array.isArray(x.essays)||!Object.hasOwn(content,x.last))throw Error('Backup incompatível.')
 for(const k of ['name','board','sphere','body'])if(typeof x.profile[k]!=='string'||x.profile[k].length>150)throw Error('Perfil inválido.')
 requireValid(!x.readDays||Array.isArray(x.readDays)&&x.readDays.every(d=>typeof d==='string'&&d.length===10))
 requireValid(bag(x.profile)&&typeof x.profile.dark==='boolean'&&(x.profile.custom==null||typeof x.profile.custom==='string'&&x.profile.custom.length<=70))
 if(x.readingAt!==undefined){
   requireValid(bag(x.readingAt))
   for(const [k,v] of Object.entries(x.readingAt))requireValid(Object.hasOwn(lessons,k)&&Number.isInteger(v)&&v>=1&&v<=lessons[k].sections.length)
 }
 if(!sizes.includes(x.profile.zoom))throw Error('Fonte inválida.')
 for(const key of ['sessions','notes','studied','drafts'])if(!x[key]||typeof x[key]!=='object'||Array.isArray(x[key]))throw Error('Dados incompletos.')
 Object.assign(x.profile,readingPreferences(x.profile))
 const test=fresh(),used=new Set()
 for(const [k,v] of Object.entries(x.sessions))requireValid(['exam','practice'].includes(k)&&v?.mode===k&&v.finished===null)
 for(const h of x.history)requireValid(Number.isFinite(h?.finished)&&h.finished>0)
 for(const [k,v] of Object.entries(x.drafts))requireValid(Object.hasOwn(writingLessons,k)&&typeof v==='string'&&v.length<=16000)
 for(const [k,v] of Object.entries(x.studied))requireValid(Object.hasOwn(lessons,k)&&Number.isFinite(v))
 for(const v of Object.values(x.notes))requireValid(typeof v==='string'&&v.length<=2000)
 for(const s of [...x.history,...Object.values(x.sessions)]){
   if(!s||!cleanId(s.id)||used.has(s.id)||!['exam','practice'].includes(s.mode)||!Object.hasOwn(content,s.module)||!s.answers||!s.checked||!s.notes||!s.marked||!s.hints||!s.confidence||(!s.items?.[s.pos]&&!s.layout))throw Error('Tentativa inconsistente.')
   if(!s.finished&&x.sessions[s.mode]!==s)throw Error('Tentativa incompleta.')
   requireValid(Number.isInteger(s.seed)&&s.seed>0&&s.seed<=99997&&typeof s.focus==='string'&&s.focus.length<500&&Number.isInteger(s.pos)&&Number.isFinite(s.started)&&Object.hasOwn(plans,s.school))
   const original=replaySession(test,content,s)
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
   if(s.finished)test.history.push(s)
 }
 for(const e of x.essays){
  if(!e||!cleanId(e.id)||used.has(e.id)||typeof e.text!=='string'||!writing.some(t=>t.moduleId===e.module)||!Number.isFinite(e.when))throw Error('Discursiva inválida.')
  requireValid(e.text.length<=16000);used.add(e.id)
  const task=writing.find(t=>t.moduleId===e.module)
  const check=review(task,e.text)
  e.passed=check.score>=80&&!check.needsReview&&(!previous(e.module)||test.essays.some(p=>p.module===previous(e.module)&&p.passed))
  e.score=check.score;e.pending=check.needsReview
  test.essays.push(e)
 }
 study.validate(x)
 return x
}
try{stored=localStorage.getItem(storageKey)||'';if(stored)state=validData(JSON.parse(stored))}catch{blocked=true}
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
 modal.setAttribute('aria-labelledby','modalTitle');modal.showModal()
}
const pages=[['inicio','House','Início'],['materias','LibraryBig','Matérias'],['praticar','ListChecks','Questões'],['redacao','NotebookPen','Discursivas'],['simulados','Target','Simulados'],['evolucao','TrendingUp','Minha evolução'],['erros','BookMarked','Caderno de erros'],['fontes','FileText','Editais e fontes']]
function nav(page){
 const active=({topico:'materias',simulado:'simulados',balanco:'simulados',aula:'materias',materia:'materias',prova:'praticar',treino:'praticar',resultado:'evolucao',texto:'redacao'})[page]||page
 return `<div class="brand">${link('inicio','<span class="mark">'+icon('BookOpenCheck',25)+'</span>Aprova','logo')}<small>CONCURSOS</small></div>
 <nav>${pages.map(([url,ic,name],i)=>`${i===0?'<small>ESTUDOS</small>':url==='evolucao'?'<small>ACOMPANHAMENTO</small>':''}<a href="#${url}" ${active===url?'aria-current="page"':''}>${icon(ic)}${name}${url==='erros'&&rows.some(r=>!r.correct)?'<em>'+(rows.filter(r=>!r.correct).length>99?'99+':rows.filter(r=>!r.correct).length)+'</em>':''}</a>`).join('')}</nav>
 <div class="sidefoot">${button('settings',icon('Settings2')+'Preferências','navbtn')}${button('profile',row('<span class="avatar">'+(esc(state.profile.name[0]?.toUpperCase())||icon('UserRound'))+'</span>',state.profile.name||'Meu perfil','Nível '+state.profile.school.toLowerCase(),icon('ChevronRight',17)),'profile')}</div>`
}
function activity(){
 const scores=rows.filter(r=>r.correct).length
 const days=Array.from({length:7},(_,i)=>{const date=new Date();date.setDate(date.getDate()-((date.getDay()+6)%7)+i);return date})
 const active=[...rows.map(r=>r.when),...state.essays.map(e=>e.when),...Object.values(state.studied)].map(day).concat(state.readDays||[])
 return `<section class="card week">${cardhead('Sua semana',link('evolucao',icon('ArrowUpRight',18)+'<span class="sr">Ver evolução</span>','icon small'))}
 <div class="dates">${days.map((d,i)=>`<div class="${day(d)===day()?'today':''}"><small>${['S','T','Q','Q','S','S','D'][i]}</small><span class="${active.includes(day(d))?'active':''}" title="${dt(d)}">${active.includes(day(d))?icon('Check',17):d.getDate()}</span></div>`).join('')}</div>
 <div class="weekstats">${[[rows.length,'Questões'],[pct(scores,rows.length),'Acertos'],[new Set(state.history.filter(h=>h.mode==='exam'&&assess(h).pass).map(h=>h.module).concat(state.essays.filter(e=>e.passed).map(e=>e.module))).size,'Aprovações']].map(([n,t])=>`<div><strong>${n}</strong><small>${t}</small></div>`).join('')}</div><small class="total">Totais desde o início dos estudos</small></section>`
}
function subjectCard(id){
 const d=subjects[id],ms=listModules(id),arr=ms.filter(m=>lessons[m.id]),count=arr.filter(m=>signed(m.id)).length
 return link('materia/'+id,`<div class="spread">${subIcon(id)}${icon('ArrowUpRight',19)}</div><h3>${esc(({D02:'Interpretação de texto',D05:'Redação e discursivas',D08:'Matemática'})[id]||d.title)}</h3><small>${arr.length} ${arr.length===1?'módulo com aula':'módulos com aulas'}</small><progress aria-label="Módulos concluídos" value="${count}" max="${ms.length}"></progress><small>${count} de ${ms.length} módulos concluídos</small>`,'card course')
}
function home(){
 let id=state.last
 const following=listModules(id.slice(0,3)).find(m=>can(m.id)&&!passed(state,m.id))
 if((!can(id)||passed(state,id))&&following)id=following.id
 const session=state.sessions.exam||state.sessions.practice
 if(session)id=session.module
 const m=byId[id],target=session?(session.mode==='exam'?'prova':'treino'):'aula/'+id
 const label=session?(session.mode==='exam'?'Retomar prova':'Retomar treino'):state.studied[id]?'Continuar aula':'Começar aula'
 const waiting=due.filter(r=>day(r.due)<=day())
 const now=new Date(),period=now.getHours()<12?'Bom dia':now.getHours()<18?'Boa tarde':'Boa noite'
 const person=state.profile.name.trim().split(' ')[0]
 return `${title(person?period+', '+person+'!':'Meu painel','',button('profile',icon('Target',18)+'<span>'+esc(state.profile.school)+' · '+esc(boardLabel())+'</span>'+icon('ChevronDown',16),'btn ghost target'))}
 ${Object.keys(state.drafts).some(id=>state.drafts[id]?.trim()&&openable(id)&&state.drafts[id]?.trim()!==state.essays.filter(e=>e.module===id).at(-1)?.text)?link('redacao',icon('NotebookPen',17)+'Continuar uma resposta em rascunho','btn ghost draftLink'):''}
 <div class="dashboard">
 <section class="hero"><canvas id="scene" aria-hidden="true"></canvas><div>
 <div class="kicker">${icon('BookOpen',17)} ${session?'Em andamento':state.studied[id]?'Retomar estudos':Object.keys(state.studied).length?'Próxima aula':'Sua primeira aula'}</div>
 <h2>${subjects[m.discipline].title}</h2><p>Módulo ${id.slice(-2)} · ${esc(m.title)}</p>
 ${link(target,label+icon('ArrowRight',18),'btn bright')}</div></section>
 ${activity()}</div>
 <div class="startLine">
 ${button('tour',icon('CircleHelp',18)+'Por onde começo?','inline')}
 <span>${button('settings',icon('Type',18)+'Ajustar leitura','inline')+button('focus',icon('Focus',17)+(state.profile.focusMode?'Sair do modo foco':'Modo foco'),'inline','aria-pressed="'+!!state.profile.focusMode+'"')}</span></div>
 <section class="block">${cardhead('Matérias em destaque',link('materias','Ver todas as 60 '+icon('ArrowRight',16),'inline'))}
 <div class="cards subjects">${['D01','D02','D08','D05'].map(subjectCard).join('')}</div></section>
 <section class="block">${cardhead('Próximos passos')}<div class="card rows">
 ${waiting.length?link('erros',row(badge('History','orange'),'Revisar '+waiting.length+' habilidade(s)',waiting[0].q.skill),'row'):link('praticar',row(badge('ListChecks','jade'),'Treino rápido','5 questões com dicas e correção comentada'),'row')}
 ${link('redacao',row(badge('PenLine','purple'),'Oficina de discursivas','Escreva, confira os critérios e reescreva sua resposta'),'row')}</div></section>`
}
function catalogList(){
 const matches=catalog.disciplines.filter(d=>!filter.axis||d.axis===filter.axis).filter(d=>!filter.ready||listModules(d.id).some(m=>content[m.id])).filter(d=>mini([d.id,d.title,...listModules(d.id).flatMap(m=>[m.id,m.title,...m.topics.map(t=>t.title),...(lessons[m.id]?.sections.map(s=>s.title)||[])])].join(' ')).includes(mini(filter.text.trim())))
 return `<p class="muted" role="status">${matches.length} de 60 matérias · ${matches.reduce((a,d)=>a+listModules(d.id).length,0)} módulos no recorte</p>
 ${matches.length?`<div class="card rows">${matches.map(d=>{
 const ms=listModules(d.id),count=ms.filter(m=>lessons[m.id]).length
 return link('materia/'+d.id,row(subIcon(d.id),d.title,ms.length+' módulos · '+(count?count+' com aula':'Somente ementa')),'row')
 }).join('')}</div>`:empty('SearchX','Sem resultados','Tente pesquisar outro assunto ou escolha todos os eixos.')}`
}
function library(){
 return `${title('Matérias','10 eixos · 60 matérias · 364 módulos no catálogo nacional')}
 <div class="filters"><label class="search">${icon('Search')}<input aria-label="Buscar matéria ou assunto" id="query" placeholder="Buscar matéria ou assunto" value="${esc(filter.text)}"></label>
 <select id="axis" aria-label="Eixo"><option value="">Todos os eixos</option>${catalog.axes.map(a=>`<option value="${a.id}" ${a.id===filter.axis?'selected':''}>${a.title}</option>`).join('')}</select>
 <label class="check"><input type="checkbox" id="ready" ${filter.ready?'checked':''}> Com prova objetiva</label></div>
 <section id="results">${catalogList()}</section>`
}
function discipline(d){
 const ms=listModules(d.id)
 return back('materias','Matérias')+title(d.title,d.goal)+`<div class="card rows">${ms.map((m,i)=>{
 const ready=!!lessons[m.id],allowed=openable(m.id),done=signed(m.id)
 const status=done?'Concluído':!ready?'Somente ementa':!allowed?'Requer 80% no módulo anterior':state.studied[m.id]?'Em estudo':'Disponível'
 const lead=`<span class="num ${allowed?'jade':''}">${done?icon('Check'):!ready?icon('BookText'):!allowed?icon('LockKeyhole',16):pad(i+1)}</span>`
 return `<details class="module"><summary class="row">${row(lead,m.title,'Módulo '+pad(i+1)+' · '+status+(expanded[m.id]?' · Piloto':''),icon('ChevronDown'))}</summary><div class="details"><ul>${m.topics.map(t=>'<li>'+esc(t.title)+'</li>').join('')}</ul>${allowed?link('aula/'+m.id,(state.studied[m.id]?'Rever aula':'Abrir aula')+icon('ArrowRight',16)):'<p class="muted">'+(ready?'A conclusão do módulo anterior libera esta aula.':'Este conteúdo está catalogado e ainda não tem aula publicada.')+'</p>'}</div></details>`
 }).join('')}</div>`
}


const taskFor=id=>writing.find(t=>t.moduleId===id)
const formsz=()=>plans[state.profile.school].reduce((a,b)=>a+b)
function ruleFor(id){
 const n=formsz()
 const extra=id==='D08.M01'&&n===30?' Nessa prova, acerte também pelo menos 4 das 5 questões de composição e valor posicional. Elas já fazem parte das 30.':''
 return 'Acerte pelo menos '+Math.ceil(n*.8)+' de '+n+' questões (80%) para avançar.'+extra
}
function studyNotes(id){
 return expanded[id]?'<p class="sub"><strong>Aula piloto</strong> · Os casos são autorais e ainda estão em revisão. Treino e prova podem explorar o mesmo exemplo de formas diferentes.</p>':''
}
function readingList(m){
 const links=references(m.id,catalog.sources)
 return `<p>Recorte do currículo nacional · ${esc(m.id)}. Confira o programa completo abaixo. A aula trabalha uma seleção dos assuntos.</p>
 <ul>${m.topics.map(t=>'<li>'+esc(t.title)+'</li>').join('')}</ul>
 ${links.length?'<p>Para consultar e aprofundar (abre em outra aba)</p>'+links.map(([name,url])=>`<p><a href="${esc(url)}" target="_blank" rel="noreferrer">${esc(name)} ${icon('ExternalLink',14)}</a></p>`).join(''):''}
 <p>Consulte o edital do seu cargo para confirmar a banca, a versão e a data de referência.</p>`
}
function lesson(id){
 const m=byId[id],d=subjects[m.discipline],l=lessons[id],task=taskFor(id),g=guides[id]??l.guide
 const ref=catalog.sources.find(o=>o.id===(task?'E09':['D01.M02','D01.M03','D02.M02','D08.M03','D08.M04'].includes(id)?'E02':'E04'))
 const whole=!!state.profile.wholeLesson
 const total=l.sections.length,part=state.readingAt?.[id]||1
 const actions=task?button('startwriting:'+id,'Responder à proposta '+icon('ArrowRight',16)):button('configure:'+id,'Treinar 5 questões '+icon('ArrowRight',16))+button('exam:'+id,'Fazer a prova','btn ghost')
 const index=`<label class="partPicker">Parte da aula
   <select id="part" name="part">${l.sections.map((x,i)=>`<option value="${i+1}" ${part===i+1?'selected':''}>${i+1} de ${total} · ${esc(x.title)}</option>`).join('')}</select></label>`
 const summary=`<section class="sideGuide">
   <h2>${task?'Sua atividade':'Como avançar'}</h2>
   <p>${task?'Escreva sua resposta e confira os comentários. Para avançar, alcance 80 de 100 pontos e resolva os alertas de revisão.':ruleFor(id)}</p>
   ${task?'<small>Você pode guardar um rascunho e voltar depois.</small>':`<small>${esc(state.profile.school)} · ${plans[state.profile.school].length} níveis na prova</small>${button('profile','Ajustar objetivo','textlink')}`}
   <div class="actions">${actions}</div>
 </section>`
 return back('materia/'+d.id,d.title)+title(m.title,'Módulo '+id.slice(-2)+' · '+total+' partes',button('voice',icon('Volume2',17)+(whole?'Ouvir aula':'Ouvir esta parte'),'btn ghost'))+
 `<div class="reading lesson">
 <article class="card prose" id="listen">
   <p class="lead">${esc(g?.goal||l.objective)}</p>
   ${button('depthJump',icon('BookOpen',17)+(m.topics.length===1?'Ver aprofundamento':'Ver '+m.topics.length+' aprofundamentos'),'inline')}
   ${g?`<details id="guide" ${part===1&&!whole?'open':''}><summary>Passo a passo e exemplo rápido</summary>${starterGuide(g,esc,button)}</details>`:''}
   <div class="sectionNav">${index}${button('whole',whole?'Uma parte por vez':'Ver aula inteira','inline')}</div>
   ${l.sections.map((x,i)=>`<section class="unit" id="part-${i+1}" ${!whole&&part!==i+1?'hidden':''}>
       <h2 tabindex="-1"><span>${i+1}.</span> ${esc(x.title)}</h2><p>${esc(x.body)}</p>
       <div class="worked"><b>Exemplo resolvido</b><p>${esc(x.example)}</p><strong>Como resolver</strong><p>${esc(x.solution)}</p></div>
       ${x.misconception?`<details class="lessonInfo"><summary>Onde posso me confundir?</summary>
         <p><b>Ideia incorreta</b> · ${esc(x.misconception)}</p><p><b>Como conferir</b> · ${esc(x.body)} ${esc(x.solution)}</p></details>`:''}
     </section>`).join('')}
   ${!whole?`<div class="spread gap partActions">
    ${part>1?button('part:'+(part-1),icon('ArrowLeft',16)+'Voltar','btn ghost'):'<span></span>'}
    <small role="status">Parte ${part} de ${total}</small>
    ${part<total?button('part:'+(part+1),'Próxima parte '+icon('ArrowRight',16)):button('part:1','Voltar ao início','btn ghost')}
   </div>`:''}
   ${id==='D08.M01'?numberLab():id==='D08.M07'?proportionLab():textLab(id)}
   ${study.links(m)}
   ${whole||part===total?`<div class="callout amber"><b>${icon('Lightbulb')} Atenção na prova</b><p>${esc(l.trap)}</p></div>
   <h2>Agora é sua vez</h2><p>${task?'Faça uma primeira versão. Você poderá reescrever depois.':'Comece pelo treino para receber dicas. Quando se sentir pronto, faça a prova. Você pode pausar e retornar.'}</p>
   <div class="actions">${actions}</div>`:''}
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
   <li><b>Faça a prova.</b> Você precisa de pelo menos 80%. Confira os critérios antes de começar. Pode pausar, revisar e tentar outra vez.</li>
   <li><b>Reveja o que faltou.</b> Em “Minha evolução”, consulte o resultado. No “Caderno de erros”, refaça atividades e guarde suas anotações.</li>
 </ol><p class="sub">Os dados ficam neste navegador. Em Preferências, exporte uma cópia se for trocar de aparelho ou arquivo.</p>
 <div class="actions">${link('materias','Escolher matéria')+button('settings','Ajustar leitura','btn ghost')}</div>`)
}

function config(id,level=1){
 const base=byId[id]
 pop('Treino rápido',`<form id="trainForm" data-id="${id}"><p>${esc(base.title)} · 5 questões com dicas e comentários.</p><label>Dificuldade<select name="level" aria-describedby="levelInfo">${levels.map((v,i)=>`<option value="${i+1}" ${i+1===level?'selected':''}>L${i+1} · ${v}</option>`).join('')}</select></label><p class="sub" id="levelInfo" role="status">${difficultyHelp[level-1]}</p><label>Formato<select name="format">${opt(formats,state.profile.format)}</select></label><p class="sub">O treino é livre. Você escolhe o nível e pode pedir dicas. Só a prova libera o próximo módulo.</p><button class="btn wide">Começar treino ${icon('ArrowRight',17)}</button></form>`)
}
function setupExam(id){
 pop('Prova de passagem',`<p class="lead">${esc(byId[id].title)} · ${esc(state.profile.school)}</p><p><b>${ruleFor(id)}</b></p><p>Você pode pular uma questão e voltar depois. As respostas em branco valem zero. A correção aparece depois da entrega.</p>
 ${studyNotes(id)}<p>${esc(state.profile.format)} · Sem limite de tempo. Pode pausar e retornar.</p>
 <p class="sub">${plans[state.profile.school].map((v,i)=>v+' no nível '+(i+1)+' ('+levels[i].toLowerCase()+')').join(' · ')}</p><div class="actions">${button('close','Voltar','btn ghost')+button('startExam:'+id,'Iniciar prova '+icon('ArrowRight',16))}</div>`)
}
function start(id,mode,level=1,skill='',format=state.profile.format){
 if(state.sessions[mode]){
  const s=state.sessions[mode]
  return pop('Tentativa em andamento',`<p>Há uma tentativa aberta em ${esc(byId[s.module].title)}. Você pode retomá-la ou descartar esta tentativa para começar outra.</p>
   <div class="actions">${button('discard:'+mode,'Descartar tentativa','btn ghost danger')+link(mode==='exam'?'prova':'treino','Retomar')}</div>`)
 }
 const s=createSession({...state,profile:{...state.profile,format}},content,id,mode,level,skill)
 s.focus=skill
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
 ${!can(m.id)?link('materia/'+id,'Ver trilha','inline'):!state.studied[m.id]?link('aula/'+m.id,'Estudar aula '+icon('ArrowRight',15),'btn ghost'):'<div class="actions">'+link('aula/'+m.id,'Aula','inline')+button('configure:'+m.id,'Treinar','btn ghost')+button('exam:'+m.id,'Fazer prova')+'</div>'}</div>`).join('')}</div></section>`).join('')+
 '<p class="muted">Questões autorais. A banca do seu perfil serve como referência de estudo. A regra de aprovação é da plataforma.</p>'
}
function feedback(q,choice){
 const correct=q.answer===choice
 const section=q.review?.[choice]??q.section
 return `<div class="callout ${correct?'sage':'amber'}" tabindex="-1"><div class="explanation"><b>${icon(correct?'CircleCheck':'Lightbulb')} ${correct?'Resposta correta':choice==null?'Questão em branco':'Vamos rever este ponto'}</b>
 ${choice!=null&&!correct?`<p><strong>Você marcou</strong> · ${esc(q.options[choice])}</p><p>${esc(q.errors[choice])}</p>`:''}
 <p><strong>Resposta</strong> · ${esc(q.options[q.answer])}${q.proposal?' — solução do item original: '+esc(q.right):''}</p><p class="preserve">${esc(q.explanation)}</p></div>
 <div class="actions">${button('readCorrection',icon('Volume2',17)+'Ouvir explicação','inline')}
 ${!correct&&section&&can(q.module)?button('reviewPart:'+q.module+':'+section,icon('BookOpen',17)+'Rever parte '+section+' da aula','inline'):''}</div></div>`
}
function question(s){
 const i=s.pos, exam=s.mode==='exam',q=s.items[i],checked=!!s.checked[q.id],choice=s.answers[q.id]
 const option=(x,j)=>`<label class="option ${checked&&j===q.answer?'right':''}"><input type="radio" name="choice" value="${j}" ${checked?'disabled':''} ${choice===j?'checked':''}><span>${String.fromCharCode(65+j)}</span>${esc(x)}</label>`
 const total=s.items.length,done=Object.values(s.answers).filter(x=>x!=null).length
 return back('praticar','Pausar e sair')+title(exam?'Prova de passagem':'Treino rápido',byId[s.module].title+' · '+s.school+' · '+s.format,button('voice',icon('Volume2')+'Ouvir questão','btn ghost'))+
 `<div class="reading"><div class="card prose question"><div class="spread"><strong>Questão ${pad(i+1)} de ${total}</strong>${exam?button('mark',icon(s.marked[q.id]?'BookmarkCheck':'Bookmark',17)+(s.marked[q.id]?'Revisar depois':'Marcar'),'inline'):'<small>L'+q.level+' · '+levels[q.level-1]+'</small>'}</div>
 <progress aria-label="Posição na atividade" value="${i+1}" max="${total}"></progress><div id="listen"><fieldset><legend>${esc(q.prompt+(q.context?' '+q.context:''))}${q.proposal?`<span class="proposition">Julgue a resposta proposta — “${esc(q.proposal)}”.</span>`:''}</legend>
 ${q.options.map(option).join('')}</fieldset></div>
 <div class="actions minor">${checked?'':button('clearChoice','Limpar escolha','inline')}${exam||checked?'':button('hint',icon('Lightbulb',17)+'Ver dica','inline')}
 ${q.module.startsWith('D01.')?button('spell',icon('Type',16)+(q.proposal?'Soletrar proposta':'Soletrar opções'),'inline'):''}
 ${button('scratch',icon('NotebookPen',16)+'Rascunho','inline')}</div>
 <div id="scratch" ${!s.notes[q.id]?'hidden':''}><label>Anotações da questão<small>O rascunho é só seu. Ele não influencia o resultado.</small><textarea id="scratchText" rows="3" maxlength="3000">${esc(s.notes[q.id])}</textarea></label></div>
 ${!exam&&s.hints[q.id]?`<p class="worked" tabindex="-1"><strong>Dica</strong> · ${esc(q.hint)}</p>`:''}
 ${checked?feedback(q,choice):''}
 ${!exam&&!checked?`<label class="confidence">Como você chegou à resposta? <select id="confidence">${opt(['Prefiro não informar','Tenho certeza','Estou em dúvida','Chutei'],s.confidence[q.id])}</select></label>`:''}
 <div class="spread bottom">${exam?button('prev',icon('ArrowLeft',16)+'Anterior','btn ghost',i===0?'disabled':''):checked?'<span></span>':button('dontknow','Ainda não sei','btn ghost')}
 ${exam?(i===total-1?button('confirmSubmit','Revisar e enviar'):button('next','Próxima '+icon('ArrowRight',16))):checked?button('next',i===total-1?'Ver resultado':'Continuar '+icon('ArrowRight',17)):button('check','Conferir resposta','btn',choice==null?'disabled':'')}</div></div>
 <aside class="card studybox" aria-label="Controles da atividade"><h2>${exam?'Mapa da prova':'Seu treino'}</h2>
 ${exam?`<div class="map">${s.items.map((x,j)=>button('jump:'+j,j+1,'cell '+(s.answers[x.id]!=null?'selected ':'')+(i===j?'current ':'')+(s.marked[x.id]?'marked':''),`${i===j?'aria-current="step"':''} aria-label="Questão ${j+1}${s.answers[x.id]!=null?', respondida':''}${s.marked[x.id]?', marcada':''}"`)).join('')}</div><p>${done} de ${total} respondidas</p><small>A estrela marca uma questão para rever. A marca de seleção indica uma resposta salva.</small>${button('confirmSubmit','Entregar prova','btn wide')}`:`<p>${Object.keys(s.checked).length} de ${total} corrigidas</p><small>Uma dica pode ajudar a escolher a estratégia. Use quando quiser.</small>`}
 </aside></div>`
}
function finish(s){
 submit(state,s,content)
 save();go('resultado/'+s.id)
}
function result(s){
 const exam=s.mode==='exam',r=exam?assess(s):score(s.items,s.answers),m=byId[s.module]
 const seq=listModules(m.discipline),next=seq[seq.indexOf(m)+1]
 const approved=exam&&r.pass
 const wrong=s.items.filter(q=>q.answer!==s.answers[q.id])
 const counts=Object.fromEntries([...new Set(s.items.map(q=>q.level))].map(n=>[n,s.items.filter(q=>q.level===n)]))
 const canAdvance=approved&&next&&content[next.id]&&can(next.id)
 const missing=Math.max(0,Math.ceil(r.n*4/5)-r.ok)
 const message=!exam?'O treino serve para praticar. A prova é o que libera a próxima aula.':
   approved?canAdvance?'Próxima aula liberada — '+next.title:!next?'Matéria concluída.':!content[next.id]?'Aprovação registrada. A próxima aula ainda está em preparação.':'Aprovação registrada em '+s.school+'. O objetivo atual tem outros requisitos.':
   (missing?('Para chegar a 80%, '+(missing===1?'faltou um acerto.':'faltaram '+missing+' acertos.')):'Você alcançou 80% no total. Falta atingir o mínimo em uma habilidade.')+(passed(state,s.module)?' Sua aprovação anterior permanece válida.':' Você pode revisar e tentar de novo.')
 const criteria=(r.checks||[]).map(c=>`<p class="callout ${5*c.ok>=4*c.n?'sage':'amber'}"><b>${esc(c.skill)}</b><br>${c.ok} de ${c.n} acertos. Mínimo de ${Math.ceil(.8*c.n)} para avançar.</p>`).join('')
 const breakdown=r.objectives?.length?`<details class="breakdown"><summary>Ver o resultado por habilidade</summary>${expanded[m.id]?'<p>Quando a questão envolve mais de um assunto, ela conta uma vez na parte inicial. Na correção, você pode rever a primeira parte em que sua resposta divergiu.</p>':''}${r.objectives.map(o=>`<div class="spread gap"><span>${esc(o.title)} · <b>${o.ok} de ${o.n}</b></span>${o.section?button('reviewPart:'+m.id+':'+o.section,'Rever parte '+o.section,'inline'):link('aula/'+m.id,'Rever aula','inline')}</div>`).join('')}</details>`:''
 return back('evolucao','Minha evolução')+title(approved?'Módulo aprovado':exam?'Resultado da prova':'Treino concluído',m.title+' · '+dt(s.finished))+
 `<div class="card prose"><div class="resultbig">${r.ok} de ${r.n} <span>${pct(r.ok,r.n)}</span></div><p>${r.wrong} erros · ${r.blank} em branco</p><p>${esc(message)}</p>${criteria}${breakdown}
 <div class="levelscores">${Object.entries(counts).map(([n,items])=>`<small>L${n} · ${items.filter(x=>s.answers[x.id]===x.answer).length}/${items.length}</small>`).join('')}</div>
 <div class="actions">${canAdvance?link('aula/'+next.id,'Avançar '+icon('ArrowRight',16)):can(m.id)?button('exam:'+m.id,exam?'Nova tentativa':'Fazer prova'):button('profile','Rever objetivo')}${link('aula/'+m.id,'Rever aula','btn ghost')}${wrong.length?button('retry:'+s.id+':'+s.items.indexOf(wrong[0]),'Treinar dificuldade','btn ghost'):''}</div></div>
 <section class="block"><h2>Correção comentada</h2><div class="card rows">${s.items.map((q,i)=>{
 const good=s.answers[q.id]===q.answer
 return `<details class="module"><summary class="row">${row(badge(good?'Check':'Lightbulb',good?'jade':'orange'),pad(i+1)+' · '+q.skill,good?'Acerto':s.answers[q.id]==null?'Em branco':'Revisar',icon('ChevronDown'))}</summary><div class="details prose"><p class="preserve">${esc(q.prompt+(q.context?' '+q.context:''))} ${q.proposal?'Proposta — '+esc(q.proposal):''}</p>${feedback(q,s.answers[q.id])}</div></details>`
 }).join('')}</div></section>`
}


function lab(){
 return title('Oficina de discursivas','Leia o exemplo, responda à proposta e use os comentários para reescrever.')+
 `<div class="card rows">${listModules('D05').map(m=>{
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
 <small class="sub">A estimativa é local. Com 80 de 100 pontos e sem alertas de revisão, a próxima proposta é liberada.</small></div>
 <aside class="card studybox" aria-label="Controles da atividade"><h2>Como desenvolver</h2><p>${esc(t.guide)}</p>${t.hints.map((h,i)=>`<details><summary>Dica ${i+1}</summary><p>${esc(h)}</p></details>`).join('')}<details><summary>Exemplo de outro tema</summary><p>${esc(t.example)}</p></details></aside></div>`
}
function responsePage(e){
 const t=taskFor(e.module),r=review(t,e.text),next=listModules('D05')[Number(e.module.slice(-2))]
 return back('redacao','Oficina de discursivas')+title('Correção por critérios',t.title,button('voice',icon('Volume2',17)+'Ouvir correção','btn ghost'))+`<div class="card prose" id="essayReview"><div class="resultbig">${r.needsReview?'Revisão necessária':r.score+'/100'} <span>${e.passed?'Aprovada':r.needsReview?'Sem nota final':'Reescreva'}</span></div>
 <p>${esc(r.message)}</p><details open><summary>Sua versão</summary><p class="preserve">${esc(e.text)}</p></details>
 ${r.criteria.map(c=>`<section class="criterion">${cardhead(esc(c.title),'<b>'+c.score+'/'+c.max+'</b>')}<progress aria-label="${esc(c.title)}" value="${c.score}" max="${c.max}"></progress>${c.excerpt?'<blockquote>'+esc(c.excerpt)+'</blockquote>':''}<p>${esc(c.feedback)}</p></section>`).join('')}
 <h2>Resposta de referência</h2><p class="preserve">${esc(t.model)}</p><div class="callout sage">${esc(r.rewrite)}</div>
 <div class="actions">${button('rewrite:'+e.id,'Reescrever esta versão')+button('copyessay:'+e.id,'Baixar para revisão','btn ghost')}${e.passed&&next?link('aula/'+next.id,'Próxima aula →','inline'):''}</div>
 <small>A correção usa padrões de texto. Se a análise divergir do seu argumento, baixe o relatório para uma segunda leitura. Não há envio automático a um corretor.</small></div>`
}
function diagnostics(){
 const byLevel=levels.map((label,i)=>{
  const all=rows.filter(r=>r.q.level===i+1),total=all.length,ok=all.filter(r=>r.correct).length
  if(!total)return ''
  return `<div class="metric"><div class="spread"><b>L${i+1} · ${label}</b><b>${pct(ok,total)}</b></div><progress aria-label="Acertos" value="${ok}" max="${total}"></progress><small>${ok} de ${total} acertos · ${all.filter(x=>x.help).length} com dica · ${all.filter(x=>x.choice===null).length} em branco</small></div>`
 }).join('')
 const lastMistake=rows.find(r=>!r.correct)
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
 <strong>${esc(lastMistake.q.skill)}</strong><p class="preserve">${esc(lastMistake.q.prompt+(lastMistake.q.context?' '+lastMistake.q.context:''))}${lastMistake.q.proposal?' Proposta — '+esc(lastMistake.q.proposal):''}</p>${feedback(lastMistake.q,lastMistake.choice)}
 <div class="actions">${button('retry:'+lastMistake.s.id+':'+lastMistake.s.items.indexOf(lastMistake.q),'Treinar este ponto')+link('aula/'+lastMistake.s.module,'Rever aula','btn ghost')}</div></div></section>`:'')+
 (change?`<section class="block"><h2>Comparação de provas</h2><div class="card metric">${change}</div></section>`:'')+
 `<section class="block"><h2>Acertos por dificuldade</h2><div class="card rows">${byLevel}</div></section>`
}

function evolution(){
 const all=rows.length,good=rows.filter(x=>x.correct).length
 const follow=recoverySummary(rows)
 const groups=[...new Set(rows.map(r=>r.s.module))]
 const exams=state.history.filter(s=>s.mode==='exam')
 const labels=[['Acertos',pct(good,all),good+' de '+all],['Sem dica',rows.filter(r=>r.correct&&!r.help).length,'acertos independentes de dica'],['Provas',exams.length,exams.filter(s=>assess(s).pass).length+' aprovações']]
 return title('Minha evolução','Resultados deste dispositivo, desde o início.',link('erros',icon('BookMarked',18)+'Caderno de erros','btn ghost'))+
 `<section class="cards">${labels.map(([l,v,sub])=>`<div class="card kpi"><small>${l}</small><strong>${v}</strong><small>${sub}</small></div>`).join('')}</section>
 ${study.tracking()}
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
 return link('resultado/'+s.id,row(badge(exam?'ListChecks':'BookOpen'),byId[s.module].title+' · '+r.ok+'/'+r.n,dt(s.finished)+' · '+(exam?(r.pass?'Prova aprovada':'Revisar prova'):'Treino')+' · '+s.school),'row')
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
 <div class="actions">${button('retry:'+s.id+':'+s.items.indexOf(q),'Treinar novamente')}${link('aula/'+s.module,'Rever aula','inline')}</div></article></details>`).join('')}</div></section>`)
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
function render(keep=false){
 if(modal.open)modal.close()
 reader.stop()
 const [page='inicio',id]=route(),view=page||'inicio'
 rows=attempts(state);due=reviewPlan(rows)
 const p=state.profile
 applyReading(p)
 const known=Object.hasOwn(byId,id)
 const m=known?byId[id]:null
 let body
 if(view==='materias')body=library()
 else if(view==='materia'&&Object.hasOwn(subjects,id))body=discipline(subjects[id])
 else if(view==='aula'&&m){
  if(openable(id)){
   if(day(state.studied[id]||0)!==day()){state.studied[id]=Date.now();state.readDays=[...new Set([...(state.readDays||[]),day()])].slice(-14);save()}
   if(content[id])practiceSubject=m.discipline
   if(content[id]&&state.last!==id){state.last=id;save()}
   body=lesson(id)
  } else body=discipline(subjects[m.discipline])
 }
 else if(view==='topico'&&Object.hasOwn(depthData,id))body=openable(id.slice(0,7))?study.topic(id):discipline(subjects[id.slice(0,3)])
 else if(view==='simulados')body=study.hub(Object.hasOwn(depthData,id)&&openable(id.slice(0,7))?id:'')
 else if(view==='simulado')body=study.running()
 else if(view==='balanco'&&/^\d+$/.test(id))body=study.result(id)
 else if(view==='praticar')body=practice()
 else if(['prova','treino'].includes(view))body=session()?question(session()):practice()
 else if(view==='resultado'){const s=state.history.find(h=>h.id===id);body=s?result(s):evolution()}
 else if(view==='redacao')body=lab()
 else if(view==='texto')body=m&&taskFor(id)&&openable(id)&&state.studied[id]?editor(id):lab()
 else if(view==='correcao'){const e=state.essays.find(h=>h.id===id);body=e?responsePage(e):lab()}
 else if(view==='evolucao')body=evolution()
 else if(view==='erros')body=notebook()
 else if(view==='fontes')body=sources()
 else body=home()
 const today=new Date().toLocaleDateString('pt-BR',{weekday:'long',day:'numeric',month:'long'})
 root.innerHTML=`<aside class="sidebar" aria-label="Menu principal">${nav(view)}</aside><div class="shell">
 <header><div class="mobile">${button('menu',icon('Menu',24),'icon','aria-label="Abrir menu"')+link('inicio',icon('BookOpenCheck',24)+'Aprova','logo')}</div>
 <span class="date">${icon('CalendarDays',17)} ${today.charAt(0).toUpperCase()+today.slice(1)}</span>
 <div class="actions">${button('search',icon('Search',19)+'<span>Buscar matéria</span>','searchBtn','aria-label="Buscar matéria"')}${button('theme',icon(p.dark?'Sun':'Moon',19),'icon','aria-label="Alternar tema" title="Alternar tema"')}
 ${button('settings',icon('Type',19)+'<span>Leitura</span>','icon readButton','aria-label="Leitura e preferências" title="Leitura e preferências"')}</div></header>
 <main id="main" tabindex="-1"><div id="storage" class="callout amber" ${blocked?'':'hidden'}>Gravação local suspensa. Se houver outra aba, reabra a versão mais recente. Exporte antes de sair. ${button('backup','Exportar','inline')}</div>
 ${body}<footer>${button('tour',icon('CircleHelp',16)+'Como estudar','inline')}<br>Estudo individual · Dados neste dispositivo</footer></main></div>`
 landscape($('#scene'))
 bindNumbers(root)
 bindProportion(root)
 bindTextLab(root)
 study.bind()
 document.title=($('#main h1')?.textContent||'Estudos')+' · Aprova'
 if(!keep){
   window.scrollTo(0,0)
   if(view!=='inicio')$('#main').focus({preventScroll:true})
   else if(location.hash)$('#main').focus({preventScroll:true})
 }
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
 switch(key){
 case 'depthJump':$('.depthList h2')?.focus();break
 case 'focus':state.profile.focusMode=!state.profile.focusMode;save();restoreAction='focus';render(true);notify(state.profile.focusMode?'Modo foco ativado. Use o menu no topo para navegar.':'Modo foco desativado.');break
 case 'whole':state.profile.wholeLesson=!state.profile.wholeLesson;save();restoreAction='whole';render(true);focusPart(state.readingAt?.[route()[1]]||1);break
 case 'part':movePart(route()[1],Number(id));break
 case 'reviewPart':movePart(id,Number(idx));break
 case 'tour':tour();break
 case 'warm':explainChoice((guides[route()[1]]??lessons[route()[1]].guide).check,Number(id),$('#warmup'));break
 case 'resetReading':$('#settings').outerHTML=readingForm({});previewReading($('#settings'));$('#settings select').focus();break
 case 'menu':pop('Navegação',nav(route()[0]||'inicio'));break
 case 'close':modal.close();break
 case 'settings':settings();break
 case 'profile':profile();break
 case 'search':filter={text:'',axis:'',ready:false};go('materias');setTimeout(()=>$('#query')?.focus(),50);break
 case 'theme':state.profile.dark=!state.profile.dark;save();document.documentElement.classList.toggle('dark',state.profile.dark);$('button[data-do=theme]').innerHTML=icon(state.profile.dark?'Sun':'Moon',19);break
 case 'configure':config(id);break
 case 'exam':setupExam(id);break
 case 'startExam':start(id,'exam');break
 case 'discard':delete state.sessions[id];save();render();notify('Tentativa descartada. Selecione o próximo treino ou prova.');break
 case 'voice':case 'spell':case 'readCorrection':readSection(q,trigger);break
 case 'mark':restoreAction='mark';s.marked[q.id]=!s.marked[q.id];save();render(true);break
 case 'hint':s.hints[q.id]=true;save();render(true);$('.question .worked')?.focus();break
 case 'scratch':$('#scratch').hidden=!$('#scratch').hidden;if(!$('#scratch').hidden)$('#scratchText').focus();break
 case 'clearChoice':delete s.answers[q.id];save();render(true);$('.option input')?.focus();break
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
   pop('Entregar prova?',`<p>${s.items.length-blanks} de ${s.items.length} respondidas · ${blanks} em branco · ${s.items.filter(x=>s.marked[x.id]).length} marcadas para revisão.</p><p>Ao confirmar, as questões sem resposta valem zero e a tentativa será encerrada.</p><div class="actions">${button('close','Voltar à prova','btn ghost')+button('finish:'+s.id,'Confirmar entrega')}</div>`);break
 }
 case 'finish':if(s?.mode==='exam'&&s.id===id)finish(s);break
 case 'retry':{const old=[...state.history,state.sessions.practice].find(h=>h?.id===id),item=old.items[Number(idx)];start(old.module,'practice',item.level,item.skill);break}
 case 'startwriting':go('texto/'+id);break
 case 'evaluate':{
  const text=$('#writing').value.trim()
  if(!text)return notify('Escreva uma resposta antes de pedir a correção.')
  if(!openable(id))return
  const check=review(taskFor(id),text),e={id:uid(),when:Date.now(),module:id,text,score:check.score,pending:check.needsReview,passed:check.score>=80&&!check.needsReview}
  state.essays.push(e);state.drafts[id]=text;save();go('correcao/'+e.id);break
 }
 case 'rewrite':{const e=state.essays.find(x=>x.id===id);state.drafts[e.module]=e.text;save();go('texto/'+e.module);break}
 case 'copyessay':{
  const e=state.essays.find(x=>x.id===id),t=taskFor(e.module),check=review(t,e.text)
  download('Revisao-'+e.module+'.txt',[t.title,t.prompt,e.text,check.needsReview?'Sem nota final · revisão necessária':check.score+'/100',check.message,...check.criteria.map(c=>c.title+' ('+c.score+'/'+c.max+') — '+c.feedback)].join('\n\n'));break}
 case 'backup':download('Aprova-'+day()+'.json',serializeProgress(state,content),'application/json');break
 case 'import':$('#backupFile').click();break
 case 'applyBackup':{
  if(!candidate)break
  const json=serializeProgress(candidate,content)
  localStorage.setItem(storageKey,json);stored=json;state=candidate;candidate=null;blocked=false;go('inicio');notify('Progresso restaurado.');break
 }
 case 'clear':pop('Apagar o progresso?',`<p>As respostas, aprovações, preferências e redações deste navegador serão excluídas. Esta ação é irreversível.</p><div class="actions">${button('backup','Exportar cópia','btn ghost')+button('erase','Apagar tudo','btn danger')}</div>`);break
 case 'erase':localStorage.removeItem(storageKey);stored='';state=fresh();blocked=false;go('inicio');notify('Dados locais apagados.');break
 }
}
document.addEventListener('click',e=>{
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
 if(f.id==='mockForm'){study.begin(f);return}
 if(f.id==='trainForm'){start(f.dataset.id,'practice',Number(val.level),'',val.format);return}
 if(f.id==='profile'){
  if(val.board==='Outra banca'&&!val.custom.trim()){const input=f.elements.custom;input.required=true;input.value='';input.reportValidity();return}
  Object.assign(state.profile,val)
 }
 if(f.id==='settings')Object.assign(state.profile,readingPreferences(val))
 restoreAction=f.id==='profile'?'profile':'settings'
 save();render(true);notify('Preferências atualizadas.')
 }catch(err){notify(err.message)}
})
document.addEventListener('input',e=>{
 const el=e.target
 if(el.id==='query'){filter.text=el.value;$('#results').innerHTML=catalogList();return}
 if(el.id==='searchRefs'){for(const x of document.querySelectorAll('.sourceRow'))x.hidden=!mini(x.textContent).includes(mini(el.value));return}
 if(el.id==='writing'){state.drafts[route()[1]]=el.value;$('#words').textContent=el.value.trim().split(/\s+/).filter(Boolean).length;save()}
 if(el.id==='scratchText'){const s=session();s.notes[s.items[s.pos].id]=el.value;save()}
 if(el.dataset.note){state.notes[el.dataset.note]=el.value;save()}
})
document.addEventListener('change',async e=>{
 const el=e.target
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
 if(el.name==='board'){$('#other').hidden=el.value!=='Outra banca';$('#other input').required=!$('#other').hidden}
 if(el.id==='axis'||el.id==='ready'){filter.axis=$('#axis').value;filter.ready=$('#ready').checked;$('#results').innerHTML=catalogList()}
 if(el.id==='errFilter')for(const x of document.querySelectorAll('[data-module]'))x.hidden=!!el.value&&x.dataset.module!==el.value
 if(el.name==='choice'){
   const s=session(),id=s.items[s.pos].id
   if(s.checked[id])return
   s.answers[id]=Number(el.value);save()
   if(s.mode==='exam'){
    const cells=document.querySelectorAll('.cell');cells[s.pos].classList.add('selected');cells[s.pos].setAttribute('aria-label','Questão '+(s.pos+1)+', respondida'+(s.marked[id]?', marcada':''))
    $('.studybox p').textContent=Object.values(s.answers).filter(x=>x!=null).length+' de '+s.items.length+' respondidas'
   }else $('[data-do=check]').disabled=false
 }
 if(el.id==='confidence'){const s=session();s.confidence[s.items[s.pos].id]=el.value;save()}
 if(el.id==='backupFile'&&el.files[0])try{
   if(el.files[0].size>12000000)throw Error('Arquivo muito grande.')
   candidate=validData(JSON.parse(await el.files[0].text()))
   pop('Restaurar cópia?',`<p>Esta cópia contém ${candidate.history.length} tentativas e ${candidate.essays.length} textos. O histórico local será substituído.</p><div class="actions">${button('backup','Salvar cópia atual','btn ghost')+button('applyBackup','Restaurar')}</div>`)
 }catch{candidate=null;el.value='';notify('Arquivo inválido ou incompatível. Nenhum dado alterado.')}
})
window.addEventListener('hashchange',()=>render())
render()
