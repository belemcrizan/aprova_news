// A justificativa segue o índice gravado na montagem e permanece ligada ao
// distrator mesmo que duas alternativas de um item legado tenham texto igual.
export function optionReason(q,j,notes,reason=q.item.reason){
 const source=q.layout[1][q.proposal?0:j]
 if(!q.proposal)return source===0?reason:notes?.[source-1]||''
 if(source===0)return j===q.answer?reason:'A proposta coincide com a solução. '+reason
 const comment=notes?.[source-1]||'A proposta diverge da solução explicada acima.'
 return j===q.answer?comment:'Ao aceitar a proposta, observe a divergência. '+comment
}

// Ajustes de clareza na apresentação não mexem no enunciado usado para
// reconstituir o layout das tentativas antigas.
export function displayPrompt(item){
 if(item.id==='D39.M06.T02.Q1')return item.prompt.replace('Qual erro evita a resposta correta?','Qual conduta constitui um erro ao aplicar a lei penal ao caso?')
 return item.prompt
}

// O tempo ativo é uma aproximação opcional. Uma lacuna longa no timer pode
// indicar suspensão do aparelho. Não contabilizar o intervalo sem observação.
export function mockDuration(from,to,touched){
 if(from===null||to<from||to-from>15000)return {elapsed:0,active:0}
 const elapsed=Math.round(to-from)
 const active=Math.round(Math.max(0,Math.min(to,touched+120000)-from))
 return {elapsed,active}
}

export function mockBlocks(rows,penalty){
 const blocks=[]
 for(let start=0;start<rows.length;start+=10){
   const items=rows.slice(start,start+10)
   const correct=items.filter(q=>q.correct).length,blank=items.filter(q=>q.blank).length
   const wrong=items.length-correct-blank
   blocks.push({first:start+1,last:start+items.length,correct,wrong,blank,net:correct-penalty*wrong})
 }
 return blocks
}

export function mockIllustration(q,index){
 return q.item.illustrations?.[q.layout[1][q.proposal?0:index]]||''
}

// A revisão usa o índice original do item e o layout da tentativa já salva.
export function mockMatch(s,rows,goals,{status='all',subject='',level='',query='',block=''}={}){
 const fold=x=>x.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim()
 const word=fold(query)
 return rows.flatMap(({item,correct,blank},i)=>{
   const statusOK=status==='all'||(status==='wrong'&&!correct&&!blank)||(status==='blank'&&blank)||
    (status==='doubt'&&correct&&s.flow?.uncertain[i])||(status==='marked'&&s.marks?.[i])||(status==='right'&&correct)||
    (status==='changed'&&s.flow?.changes?.[i]>0)
   if(!statusOK||block&&Number(block)!==Math.floor(i/10)+1||subject&&!item.module.startsWith(subject+'.')||level&&item.level!==Number(level))return []
   if(word&&!fold([item.id,item.topicId,displayPrompt(item),goals[item.topicId].goal].join(' ')).includes(word))return []
   return [i]
 })
}

export function mockFlow(mode,immediate,size){
 return {version:1,mode,immediate,clockHidden:false,mapOpen:size<=20,
    changes:Array(size).fill(0),checked:Array(size).fill(false),uncertain:Array(size).fill(false)}
}

// Caderno repetido de forma deliberada. Os índices e a semente permanecem
// intactos, mas não se importam marcações, rascunhos, relógio ou respostas.
export function mockReplay(rounds,from,origin,started=Date.now()){
 const old=rounds[from]
 if(!old?.finished||rounds.some(r=>!r.finished))throw Error('Conclua o simulado atual antes de repetir.')
 const {edition,school,board,target,area,focus,seed,selection}=old
 return {edition,school,board,target,area,focus,seed,started,finished:null,pos:0,repeat:true,origin,
   ids:[...old.ids],layout:old.layout.map(([r,a,k,h])=>[r,[...a],k,h]),answers:old.ids.map(()=>null),marks:old.ids.map(()=>false),
   selection:selection?{...selection,kind:selection.kind==='focus'?'all':selection.kind}:undefined,
   flow:{...mockFlow('replay',false,old.ids.length),from}}
}

const mockModes=[
 ['quick','Treino rápido','5 ou 10 questões com retorno imediato','all',5,true],
 ['sprint','Simulado rápido','5, 10 ou 15 questões · gabarito só no fim','all',5,false],
 ['guided','Treino comentado','Correção por questão · escolha filtros e quantidade','all',10,true],
 ['diagnostic','Diagnóstico','3, 5 ou 10 questões de L1 a L3','diagnostic',5,false],
 ['realistic','Simulado','Correção final · recorte no formato da prova','document',20,false],
 ['subject','Matéria ou banca','Escolha o assunto, o formato e o nível','all',10,false],
 ['review','Revisar dificuldades','Questões novas em assuntos a retomar','mistakes',5,true],
 ['document','Por edital','Escolha um concurso e veja a cobertura','document',10,false],
 ['personal','Simulado personalizado','Correção final · combine filtros ou use aulas já vistas','all',10,false],
 ['blocks','Maratona por blocos','Pontos de pausa a cada dez questões','all',60,false],
 ['plan','Meu foco','Somente os assuntos do seu plano','focus',10,false],
 ['topic','Prática dirigida','Uma questão deste assunto','all',1,true]
]
const diagnosticLabel=kind=>kind==='diagnostic'?'Diagnóstico (correção final)':'Simulado (correção final)'
const mockKinds=['all','focus','mistakes','cumulative','document','diagnostic']
const mockStatus={all:'Todas',wrong:'Erros',blank:'Em branco',doubt:'Acertos com dúvida',marked:'Marcadas',right:'Acertos',changed:'Escolhas alteradas'}
const modeById=id=>mockModes.find(m=>m[0]===id)
const getFlow=s=>s.flow??mockFlow('personal',false,s.ids.length)
const training=(mode,kind)=>kind!=='diagnostic'&&(mode==='guided'||(['quick','subject','review','topic'].includes(mode)&&!['document','focus'].includes(kind)))
const activityLabel=s=>getFlow(s).immediate?'Treino comentado':s.selection?.kind==='diagnostic'?'Diagnóstico':'Simulado'
const selected=on=>on?'selected':''
const checked=on=>on?'checked':''

// A interface recebe os mesmos controles, preferências e bloqueios das aulas.
export function studyUI({visual,calibration:cal,corpus,planner,studyOrigin,originMode,getErrors,depthData,catalog,blueprints,byId,subjects,levels,difficultyHelp,
 esc,back,link,button,row,badge,title,icon,dt,pct,readingList,openable,shuffle,getState,save,go,pop,render,notify,download,humanize=()=>{},reverseShortcut,mockComments09={}}){
 const $=s=>document.querySelector(s)
 const rounds=()=>getState().mocks||[]
 const active=()=>rounds().find(s=>!s.finished)
 // Uma repetição deliberada pode conter os mesmos itens de um relatório anterior.
 function overlapsActive(prior){
   const current=active()
   return !!current&&!getFlow(current).immediate&&prior.ids.some(id=>current.ids.includes(id))
 }
 const voices=label=>button('voice',icon('Volume2',17)+label,'btn ghost')
 const statuses=['Ainda vou estudar','Quero revisar','Consigo explicar']
 const status=id=>getState().topicReview?.[id]||0
 function validate(x){
   cal.validate(x.mocks)
   const d=x.mockDraft
   if(d!==undefined){
     const ok=d&&modeById(d.mode)&&d.mode!=='topic'&&mockKinds.includes(d.kind)&&cal.profiles.has(d.organizer)&&
      (!d.document||corpus.some(c=>c.id===d.document))&&(!d.subject||Object.hasOwn(subjects,d.subject))&&
      (d.module===undefined||typeof d.module==='string'&&(!d.module||!!d.subject&&byId?.[d.module]?.discipline===d.subject))&&
      (d.topic===undefined||typeof d.topic==='string'&&(!d.topic||!!d.module&&d.topic.startsWith(d.module+'.')&&Object.hasOwn(depthData,d.topic)))&&
      (!d.area||catalog.axes.some(a=>a.id===d.area))&&[d.area,d.document,d.subject,d.place].every(v=>typeof v==='string'&&v.length<=80)&&
      [d.size,d.target,d.minutes].every(v=>typeof v==='string'&&/^\d{1,3}$/.test(v))&&
      [d.repeat,d.exact,d.immediate,d.open].every(v=>typeof v==='boolean')
     if(!ok)throw Error('Filtros do simulado inválidos.')
   }
   const r=x.mockView
   if(r!==undefined&&!(r&&Number.isInteger(r.index)&&r.index>=0&&x.mocks?.[r.index]?.finished&&
     Object.hasOwn(mockStatus,r.status)&&typeof r.status==='string'&&typeof r.level==='string'&&/^[1-7]?$/.test(r.level)&&
     typeof r.subject==='string'&&(!r.subject||Object.hasOwn(subjects,r.subject))&&
     (r.block===undefined||typeof r.block==='string'&&(!r.block||/^(?:[1-9]|1[012])$/.test(r.block)&&Number(r.block)<=Math.ceil(x.mocks[r.index].ids.length/10)))&&
     typeof r.query==='string'&&r.query.length<=100&&Number.isInteger(r.pos)&&r.pos>=0&&r.pos<x.mocks[r.index].ids.length&&typeof r.all==='boolean')){
     throw Error('Filtros da correção inválidos.')
   }
   for(const s of x.mocks||[]){
    originMode(s.origin)
    if(['0.9.1','0.9.2'].includes(s.origin?.edition)&&(!s.flow||s.flow.immediate&&!training(s.flow.mode,s.selection?.kind)))
      throw Error('Momento da correção incompatível com a atividade.')
    if(s.selection?.kind==='document'){
     const ref=corpus.find(c=>c.id===s.selection.document)
     if(!ref||s.board!==ref.board||s.school!==ref.school)throw Error('A prova de referência não confere com o simulado.')
    }
    if(s.selection?.kind==='focus'){
     const f=x.focuses?.find(f=>f.id===s.origin?.focusId&&f.revision===s.origin?.revision)
     if(!f||s.school!==f.school||s.origin.mode!=='edital'||!s.ids.every(id=>planner.inScope(f,cal.bank.get(id).topicId)))throw Error('O recorte desta tentativa não confere.')
    }
   }
   if(x.topicReview!==undefined&&(!x.topicReview||typeof x.topicReview!=='object'||Array.isArray(x.topicReview)||
    !Object.entries(x.topicReview).every(([t,n])=>Object.hasOwn(depthData,t)&&[0,1,2].includes(n))))throw Error('Revisões de subtópicos inválidas.')
 }
 function links(m){
   return `<section class="depthList"><h2 tabindex="-1">Aprofunde por assunto</h2>
   <p>Escolha uma habilidade para ver dois exemplos resolvidos. Volte à aula quando quiser.</p>
   ${m.topics.map((t,i)=>link('topico/'+t.id,row(`<span class="num jade">${i+1}</span>`,depthData[t.id].goal,statuses[status(t.id)]),'row')).join('')}</section>`
 }
 function topic(id){
   const t=depthData[id],m=byId[id.slice(0,7)],d=subjects[m.discipline]
   const index=m.topics.findIndex(x=>x.id===id)
   const prior=rounds().findLastIndex(s=>s.finished&&s.ids.some(key=>cal.bank.get(key).topicId===id))
   const [first,second]=t.examples,all=getState().profile.wholeLesson
   const note=getState().notes[id]||''
   const options=shuffle(t.examples.map(([text],i)=>({text,i})),Math.imul(Number(id.replace(/\D/g,'')),2654435761))
   const length=(t.lesson+' '+t.examples.flat().join(' ')).split(/\s+/).length
   return back('aula/'+m.id,m.title)+title(t.goal,'Assunto '+(index+1)+' de '+m.topics.length+' · Cerca de '+(3+Math.ceil(length/120))+' min, sem limite',voices('Ouvir conteúdo visível'))+
    `<div class="reading"><article class="card prose" id="depthListen">
    <h2>Ideia central</h2><p>${esc(t.lesson)}</p>
    <details class="lessonInfo"><summary>Antes de resolver</summary><p>${esc(d.pre)}</p><p>Leia o primeiro caso e explique com suas palavras o que ele pede. Se tiver dúvida, consulte a ideia central.</p></details>
    <section class="worked"><h2>1. Reconheça o raciocínio</h2><p>Leia esta resolução.</p><p>${esc(first[1])}</p>
    <fieldset><legend>A qual destes casos a resolução se aplica?</legend>${options.map((o,i)=>`<label class="option"><input type="radio" name="matchExample" value="${o.i}"><span>${i?'B':'A'}</span>${esc(o.text)}</label>`).join('')}</fieldset>
    <p role="status" id="matchMessage"></p><details ${all?'open':''}><summary>Ver o primeiro exemplo completo</summary><p>${esc(first[0])}</p><p>${esc(first[1])}</p></details></section>
    <h2>2. Resolva por conta própria</h2><p>${esc(second[0])}</p>
    <label>Meu raciocínio em etapas <small>Opcional · Fica neste dispositivo e pode ser editado.</small>
    <textarea rows="4" data-note="${id}" maxlength="2000">${esc(note)}</textarea></label>
    <details class="lessonInfo" ${all?'open':''}><summary>Conferir o segundo exemplo</summary><p>${esc(second[1])}</p></details>
    ${link('flashcards/'+id,'Revisar com cartões','inline')}
    ${prior>=0?link('balanco/'+prior,'Voltar à correção do simulado','btn ghost'):''}
    <h2>3. Explique sem consultar</h2>
    <p>Que palavra ou dado mudou entre os exemplos? Explique por que cada resposta se aplica ao seu caso. Depois, volte às resoluções para conferir.</p>
    <label>Como foi para você?<select id="topicReview" data-topic="${id}">${statuses.map((s,i)=>`<option value="${i}" ${status(id)===i?'selected':''}>${s}</option>`).join('')}</select></label>
    <small>Esta escolha organiza sua revisão em Minha evolução. Só a avaliação do módulo permite avançar.</small>
    <div class="actions">${active()?link('simulado','Continuar simulado'):link('simulados/'+id,'Praticar este assunto '+icon('ArrowRight',16))}</div>
    <div class="actions">${index?link('topico/'+m.topics[index-1].id,'Assunto anterior','btn ghost'):''}
    ${index+1<m.topics.length?link('topico/'+m.topics[index+1].id,'Próximo assunto'):link('aula/'+m.id,'Voltar à aula','btn ghost')}</div></article>
    <aside class="card studybox" aria-label="Sobre o assunto"><h2>Na ementa</h2><small>${id}</small><p>${esc(m.topics[index].title)}</p>
    ${link('aula/'+m.id,'Estudar a aula','inline')}
    <details><summary>Programa e referências</summary>${readingList(m)}</details>
    <p>Material autoral em revisão. Confira a versão do edital que vale para você.</p></aside></div>`
 }
 function tracking(onlyErrors=false){
   const reviewed=Object.entries(getState().topicReview||{}).filter(([,v])=>v)
   const marked=reviewed.filter(([,v])=>v===1)
   const tests=rounds().filter(s=>s.finished)
   const errors=tests.map((s,i)=>[s,i,cal.score(s).rows.filter(r=>!r.correct)]).filter(a=>a[2].length)
   return `<section class="card prose depthReport"><h2>Assuntos e simulados</h2>
   ${reviewed.length?`<p>Autoavaliação · ${reviewed.length-marked.length} assuntos que consigo explicar. ${marked.length} para revisar.</p>`:''}
   ${marked.length?`<details><summary>Assuntos que marquei para revisar</summary>${marked.map(([id])=>`<p>${revisit(id)}</p>`).join('')}</details>`:''}
   ${tests.length?`<p>${tests.length} atividade(s) de treino ou simulado. Essas notas ficam separadas das provas de passagem.</p>`:''}
   ${errors.length?`<details ${onlyErrors?'open':''}><summary>Erros e questões em branco nos simulados</summary>${errors.reverse().map(([s,i,wrong])=>`<p>${link('balanco/'+i,esc(cal.profiles.get(s.board).name)+' · '+dt(s.finished)+' · Rever '+wrong.length+' questões','inline')}</p>`).join('')}</details>`:''}
   ${link('simulados',active()?'Continuar atividade':'Ver simulados por banca','inline')}</section>`
 }
 function revisit(id){
   return openable(id.slice(0,7))?link('topico/'+id,esc(depthData[id].goal),'inline'):link('materia/'+id.slice(0,3),'Ver pré-requisitos · '+esc(depthData[id].goal),'inline')
 }
 function roundName(s){
   const b=cal.profiles.get(s.board)
   const doc=corpus.find(d=>d.id===s.selection?.document)
   return doc?b.name+' · '+doc.title:b.name
 }
 const format=b=>b.choices===2?'Certo ou errado':b.choices+' alternativas'
 const source=b=>`<a class="inline" href="${esc(b.url)}" target="_blank" rel="noreferrer">${esc(b.reference)} ${icon('ExternalLink',14)}<span class="sr"> (abre em outra aba)</span></a>`
 const rules=b=>format(b)+' · +1 por acerto, '+(b.penalty?'−1':'zero')+' por erro e zero em branco.'
 function distribution(ids){
   const list=levels.map((_,i)=>ids.filter(id=>cal.bank.get(id).level===i+1).length)
   return list.map((n,i)=>n?'L'+(i+1)+' × '+n:'').filter(Boolean).join(' · ')
 }
 function params(form){
   const f=form.elements,kind=f.kind.value,mode=form.dataset.mode
   const doc=kind==='document'?corpus.find(x=>x.id===f.document.value):null
   const plan=kind==='focus'?planner.active():null
   const board=doc?.board||f.organizer.value,school=doc?.school||plan?.school||getState().profile.school
   let topics=null
   if(kind==='focus')topics=planner.scope()||[]
   if(kind==='mistakes'){
     const wrong=new Set(getErrors().map(r=>r.s.module))
     const misses=new Set()
     for(const s of rounds())if(s.finished){
       cal.score(s).rows.forEach((q,i)=>{
         if(!q.correct||s.flow?.uncertain[i]||s.marks?.[i])misses.add(q.item.topicId)
       })
     }
     topics=Object.keys(depthData).filter(t=>status(t)===1||status(t)!==2&&(wrong.has(t.slice(0,7))||misses.has(t)))
   }
   if(kind==='cumulative')topics=Object.keys(depthData).filter(t=>getState().studied[t.slice(0,7)])
   const suggestion=cal.recommend(rounds(),board,school),diagnostic=kind==='diagnostic'
   const target=diagnostic?2:Number(f.target.value)||suggestion.target
   return {board,school,area:f.area.value,target,topics,auto:!Number(f.target.value),subject:f.subject.value,module:f.module.value,topic:f.topic.value,exact:!diagnostic&&f.exact.checked,
     document:doc?.id||'',kind,mode,focus:form.dataset.focus,repeat:f.repeat.checked,size:Number(f.size.value),
     minutes:Number(f.minutes.value),suggestion,immediate:training(mode,kind)&&(mode==='guided'||f.immediate.checked)}
 }
 let seed
 function saveDraft(form){
   if(form.dataset.focus)return
   const f=form.elements
   const data={mode:form.dataset.mode,place:form.dataset.place,open:$('#mockOptions').open}
   for(const name of ['kind','document','organizer','subject','module','topic','area','target','size','minutes'])data[name]=f[name].value
   for(const name of ['repeat','exact','immediate'])data[name]=f[name].checked
   getState().mockDraft=data
   save()
 }
 function docLink(doc){
   const file=doc.documents.find(x=>x.type==='prova')||doc.documents[0]
   return `<a href="${esc(file.url)}" class="inline" target="_blank" rel="noreferrer">${esc(file.title)} ${icon('ExternalLink',14)}<span class="sr"> (abre em outra aba)</span></a>`
 }
 function reference(doc){
   const p=doc.blueprint
   return `<h3>${esc(doc.title)}</h3><p>${esc(p.booklet)} · ${p.total} questões · ${p.minutes} minutos na referência.</p>
    <p>${esc(p.scoring)}</p>
    <p>${p.annulled?.length?'Itens anulados ou com pontuação para todos no caderno original · '+p.annulled.join(', ')+'. A numeração é da prova publicada.':'Sem lista de anulações registrada aqui.'}</p>
    <p>${esc(doc.note)} ${docLink(doc)}</p>
    <p>Os itens autorais têm numeração própria. Este treino usa pontos unitários, sem transferir cortes, anulações, pesos ou classificação da prova original.</p>`
 }
 function referenceCoverage(doc,ids){
   const outline=doc.mockRequirements||doc.requirements
   if(!outline?.length)return ''
   const touched=new Set(ids.map(id=>cal.bank.get(id).requirementId))
   const count=outline.filter(r=>touched.has(r.id)).length
   return `<p>Recorte de ${ids.length} itens · ${count} de ${outline.length} tópicos do mapeamento local representados. Essa contagem não mede o edital inteiro nem o domínio da matéria.</p>`
 }
 function sizeChoices(mode,kind,n){
   const ns=kind==='diagnostic'?[3,5,10]:mode==='quick'?[5,10]:mode==='sprint'?[5,10,15]:
    mode==='topic'?[1]:[1,2,3,4,5,6,7,8,9,10,12,15,20,25,30,40,50,60,80,100,120]
   return ns.map(x=>`<option value="${x}" ${selected(x===Number(n))}>${x}</option>`).join('')
 }
 function loadTopics(form,module='',topic=''){
   const f=form.elements,subject=f.subject.value
   const mods=subject?Object.values(byId).filter(m=>m.discipline===subject&&(openable(m.id)||m.id===module)):[]
   const option=(id,label,value)=>`<option value="${id}" ${selected(id===value)}>${esc(label)}</option>`
   f.module.innerHTML=option('','Todos os módulos abertos','')+mods.map(m=>option(m.id,m.title+(openable(m.id)?'':' · pré-requisito pendente'),module)).join('')
   f.module.closest('label').hidden=!subject
   const available=byId[f.module.value]?.topics||[]
   f.topic.innerHTML=option('','Todos os objetivos','')+available.map(t=>option(t.id,depthData[t.id].goal,topic)).join('')
   f.topic.closest('label').hidden=!available.length
 }
 function preview(form){
   const o=params(form),{board,target,size,suggestion:r,mode,kind}=o
   const f=form.elements,b=cal.profiles.get(board)
   const doc=corpus.find(d=>d.id===o.document)
   form.querySelector('[data-source-picker]').hidden=!doc
   for(const name of ['target','exact'])f[name].closest('label').hidden=kind==='diagnostic'
   f.immediate.closest('label').hidden=mode==='guided'||!training(mode,kind)
   for(const choice of f.kind.options){
     choice.disabled=mode==='guided'&&choice.value==='diagnostic'||mode==='sprint'&&!['all','mistakes','cumulative'].includes(choice.value)
     choice.hidden=mode==='sprint'&&choice.disabled
   }
   f.organizer.disabled=!!doc
   if(doc)f.organizer.value=doc.board
   const ids=cal.select(rounds(),o,openable,seed)
   const stock=cal.inventory(rounds(),o,openable)
   const canReduce=[...f.size.options].some(option=>Number(option.value)<=ids.length)
   const canStart=ids.length===size,seen=ids.filter(id=>stock.seen.has(id)).length
   $('#beginMock').disabled=!canStart
   const sprint=$('[data-do=mockSprint]')
   if(sprint){
    sprint.hidden=mode!=='quick'||!canStart||!o.immediate
    sprint.textContent='Simulado rápido · '+size+' com correção final'
   }
   $('#beginMock').innerHTML='Começar · '+size+(size===1?' questão ':' questões ')+icon('ArrowRight',16)
   const condition=kind==='diagnostic'?'Sondagem de L1 a L3, fora do ajuste individual.':kind==='mistakes'?'Considera erros, brancos, dúvidas e assuntos marcados para revisão.':kind==='cumulative'?'Somente aulas já consultadas.':
     doc?'Recorte autoral de '+doc.blueprint.total+' questões de referência. A cobertura é parcial.':kind==='focus'?'Somente o plano '+planner.active()?.name+'.':''
   $('#boardInfo').innerHTML=`<p><strong>${esc(b.name)} · ${format(b)}</strong> · ${esc(o.school)} · Alvo L${target}</p>
    <p><b>${o.immediate?'Treino comentado (correção por questão)':diagnosticLabel(kind)}</b></p>
    <p>${o.immediate?'Confira uma questão por vez. A resposta conferida fica salva e não poderá ser alterada.':'A correção aparece só depois da entrega.'} ${b.penalty?'+1 por acerto e −1 por erro.':'1 ponto por acerto e zero por erro.'} Em branco vale zero.</p>
    <p>${o.minutes?'Meta de '+o.minutes+' min, com pausas, sem envio automático.':'Sem relógio. Referência de planejamento de '+size*2+' min, no seu ritmo.'} ${esc(condition)}</p>
    <p>${stock.pool.length} itens de autoria própria · até <strong>${stock.eligible} assuntos</strong>, um por questão. ${seen?seen+' itens já vistos neste caderno.':'Sem repetir itens já vistos.'}</p>
    ${!canStart?`<p class="mockShort">Há ${ids.length} questões disponíveis. ${canReduce?button('mockReduce','Reduzir a quantidade','inline'):''}
      ${!stock.eligible&&kind==='mistakes'?'Marque assuntos para rever ou volte ao treino rápido. ':''}${o.repeat?'Amplie o recorte nas opções.':button('mockOptions','Ajustar filtros ou permitir repetição','inline')}
      ${!canReduce&&ids.length&&['quick','sprint'].includes(mode)?button('mockShorter','Configurar uma sessão menor','inline'):''}</p>`:''}`
   $('#mockMatrix').innerHTML=`<p>${distribution(ids)||'Sem questões elegíveis'}</p>
    ${ids.length?`<p>${ids.length<=10?'Um bloco':Math.ceil(ids.length/10)+' blocos de até dez'}. ${Object.entries(ids.reduce((counts,id)=>{
      const key=cal.bank.get(id).module.slice(0,3)
      counts[key]=(counts[key]||0)+1
      return counts
    },{})).map(([id,n])=>esc(subjects[id].title)+' × '+n).join(' · ')}</p>`:''}
    ${doc?reference(doc)+referenceCoverage(doc,ids):`<p>Referência de formato · ${source(b)}</p><p>${b.penalty?'O julgamento avalia uma resposta proposta. A regra de pontos vale para o perfil escolhido.':'A prática usa pesos iguais. Outros certames podem usar pesos diferentes.'}</p>`}
    ${ids.length?`<details><summary>Assuntos selecionados (${ids.length})</summary><ul>${ids.map(id=>' <li>'+esc(depthData[cal.bank.get(id).topicId].goal)+'</li>').join('')}</ul></details>`:''}`
   const first=r.levels.reduce((n,v)=>n+v.count,0)
   $('#boardStats').innerHTML=`<p>Sugestão · L${r.target}. ${r.previous?'Último bloco em L'+r.previous.target+' com '+r.previous.hits+' de 10 acertos.':'Ponto de partida pela escolaridade.'} Bloco atual com ${r.n} de 10 questões elegíveis.</p>
    <p>Em 10 contatos elegíveis, ${r.up} ou mais acertos sobem um nível e até ${r.down} reduzem um. Nos julgamentos, o limite é mais alto pela possibilidade de acerto ao acaso.</p>
    <p>Alvo L${target} · ${esc(levels[target-1])}. ${esc(difficultyHelp[target-1])}</p>
    ${first?`<p>Primeiro contato por assunto · ${first} em ${esc(b.name)}, ${esc(o.school)}. Inclui também treinos sem ajuste.</p>
      <ul>${r.levels.map((bin,i)=>bin.count?' <li>L'+(i+1)+' · '+bin.correct+' de '+bin.count+' acertos · '+bin.blanks+' em branco</li>':'').join('')}</ul>`:'<p>Ainda não há respostas nesse perfil.</p>'}`
 }
 function hub(focus='',usePlan=false,referenceId=''){
   const current=active(),profile=getState().profile,plan=planner.active()
   const docs=corpus.filter(d=>[...cal.bank.values()].some(q=>q.corpusId===d.id))
   const assigned=docs.find(d=>d.id===referenceId)
   const place=assigned?.id||(usePlan&&plan?'edital':'')
   const preferred=blueprints.find(b=>b.name===(usePlan?plan?.board:profile.board))||cal.profiles.get(rounds().at(-1)?.board)||blueprints[0]
   const draft=getState().mockDraft
   const saved=!focus&&draft?.place===place&&(!assigned||draft.kind==='document'&&draft.document===assigned.id)&&(!usePlan||draft.kind==='focus')&&(draft.kind!=='focus'||plan)&&draft
   const preset=modeById(focus?'topic':saved?.mode||(assigned?'document':usePlan&&plan?'plan':'quick'))
   const [mode,name]=preset,kind=saved?.kind||preset[3]
   const option=(id,label,value)=>`<option value="${esc(id)}" ${selected(id===value)}>${esc(label)}</option>`
   seed=1+Math.floor(Math.random()*2147483646)
   const tests=rounds().filter(s=>s.finished)
   const docsPicker=docs.map(d=>option(d.id,d.title,assigned?.id||saved?.document||plan?.sourceId)).join('')
   const choices=mockModes.filter(([v])=>v!=='topic'&&(v!=='plan'||plan))
   return title('Simulados','Pratique sem compromisso de nota. O domínio exige a prova de passagem do módulo e pelo menos 80% de acertos.')+
    (current?link('simulado',row(badge('Play'),'Continuar · '+activityLabel(current)+' · '+roundName(current),'Questão '+(current.pos+1)+' de '+current.ids.length+' · '+current.answers.filter(v=>v!==null).length+' respondidas · '+(current.marks?.filter(Boolean).length||0)+' marcadas · '+(getFlow(current).immediate?'Correção por questão':'Correção final')),'card row continuation'):
    `<section class="mockHub">
    ${!focus?`<div class="mockKinds" role="group" aria-label="Como quer praticar?">${choices.map(([v,t,h])=>button('mockMode:'+v,'<b>'+esc(t)+'</b><small>'+esc(h)+'</small>','mockKind','aria-pressed="'+(mode===v)+'" aria-controls="mockForm"')).join('')}</div>`:''}
    <form id="mockForm" class="card prose" data-place="${esc(place)}" data-mode="${mode}" data-focus="${focus}">
     <h2 id="mockSetup" tabindex="-1">${esc(name)}</h2>
     ${focus?`<p>${esc(depthData[focus].goal)}</p>${link('simulados','Usar todos os assuntos','inline')}`:''}
     <label data-source-picker hidden>Concurso de referência<select name="document">${docsPicker}</select></label>
     <div class="mockPick">
     <label ${focus?'hidden':''}>Questões<select name="size">${sizeChoices(mode,kind,saved?.size||preset[4])}</select></label>
     <label>Organizadora<select name="organizer">${blueprints.map(b=>option(b.id,b.name,saved?.organizer||preferred.id)).join('')}</select></label></div>
     <details id="mockOptions" ${(saved?saved.open:['personal','guided','subject','plan'].includes(mode))?'open':''}>
      <summary>Ajustar assunto, dificuldade e tempo</summary>
      <div class="mockOptionsGrid">
       <label ${focus||!['personal','guided','sprint'].includes(mode)?'hidden':''}>Seleção<select name="kind">
        ${option('all','Todos os assuntos disponíveis',kind)}
        ${plan?option('focus','Meu foco · '+plan.name,kind):''}
        ${option('document','Recorte de prova real · questões autorais',kind)}
        ${option('diagnostic','Diagnóstico inicial · L1 a L3',kind)}
        ${option('mistakes','Lacunas · erros e assuntos a rever',kind)}
        ${option('cumulative','Cumulativo · aulas consultadas',kind)}</select></label>
       <label ${focus?'hidden':''}>Eixo de estudo<select name="area"><option value="">Todos os eixos</option>${catalog.axes.map(a=>option(a.id,a.title,saved?.area)).join('')}</select></label>
       <label ${focus?'hidden':''}>Matéria<select name="subject"><option value="">Todas as matérias</option>${catalog.disciplines.map(d=>option(d.id,d.title,saved?.subject)).join('')}</select></label>
       <label hidden>Módulo<select name="module"></select></label>
       <label hidden>Objetivo · uma questão<select name="topic"></select></label>
       <label>Nível de referência<select name="target"><option value="0">Ajuste individual</option>${levels.map((l,i)=>option(String(i+1),'L'+(i+1)+' · '+l,saved?.target)).join('')}</select></label>
       <label>Meta de tempo opcional<select name="minutes"><option value="0">Sem relógio</option>${[5,10,15,30,60,120].map(n=>option(String(n),n+' minutos',saved?.minutes)).join('')}</select></label>
      </div>
      <label class="check"><input type="checkbox" name="exact" ${checked(saved?.exact)}> Somente o nível de referência</label>
      <label class="check"><input type="checkbox" name="repeat" ${checked(saved?.repeat)}> Permitir questões já vistas</label>
      <label class="check"><input type="checkbox" name="immediate" ${checked(saved?saved.immediate:preset[5])}> Conferir após cada questão</label>
      <p>O relógio opcional soma o tempo em primeiro plano e pausa ao sair ou ocultar a página. A estimativa de tempo ativo pausa após dois minutos sem interação. Só você encerra a sessão. ${button('profile','Ajustar perfil','inline')}</p>
     </details>
     <div role="status" id="boardInfo"></div>
     <button type="submit" class="btn" id="beginMock">Começar</button>
     ${!focus?button('mockSprint','Simulado rápido','btn ghost','hidden'):''}
     <details><summary>Ver distribuição e origens</summary><div id="mockMatrix"></div>
      <p>Os itens ficam no dispositivo para uso offline. A interface guarda a solução até a correção. A atividade é de estudo pessoal e não tem fiscalização externa.</p></details>
     <details><summary>Como ajustamos a dificuldade?</summary>
      <p>O início é L2 no fundamental, L3 no médio ou técnico e L4 no superior. O nível é uma estimativa editorial. Buscamos um item por família próximo ao alvo, usando outros níveis quando faltam questões.</p>
      <p>Contamos o primeiro contato com o assunto, mesmo em branco, se o alvo coincide com a sugestão e o nível está a até um ponto dela. Diagnóstico, prática dirigida e correção imediata ficam fora desse ajuste.</p>
      <div id="boardStats"></div></details>
    </form></section>`)+
    `<div class="actions mockLinks">${link('reverso','Estudo reverso · questão, aula e novo caso','btn ghost')}${link('tribunais','Treinar por tribunal','btn ghost')}</div>`+
    (tests.length?`<section class="block"><h2>Histórico e correções</h2><div class="card rows">${tests.map((s,i)=>{
      const score=cal.score(s)
      return link('balanco/'+i,row(badge('ListChecks'),activityLabel(s)+' · '+roundName(s)+' · '+dt(s.finished),score.correct+' de '+s.ids.length+' acertos · '+s.school+' · Alvo L'+s.target),'row')
    }).reverse().join('')}</div></section>`:'')
 }
 function prompt(q){
   return esc(displayPrompt(q.item))+(q.proposal?`<span class="proposition">Julgue se esta resposta atende ao enunciado — “${esc(q.proposal)}”.</span>`:'')
 }
 function solution(item){
   if(item.id==='D04.M01.T01.Q1')return item.reason.replace('A primeira redação','O aviso que especifica 12 de maio')
   if(item.id==='D60.M01.T01.Q1')return 'A alternativa descreve parte das atribuições da PRF. Após a EC 142/2026, o art. 144, § 2º, usa a expressão “policiamento ostensivo” e inclui rodovias, ferrovias e hidrovias federais, ressalvadas as competências das Forças Armadas. Confira a redação exigida no seu edital.'
   return item.reason
 }
 function commentary(q,choice){
   const {item,options,answer,proposal}=q,ok=choice===answer
   const notes=item.distractions||mockComments09[item.id],reason=solution(item)
   const doc=corpus.find(d=>d.id===item.corpusId)
   const alignment=(doc?.mockRequirements||doc?.requirements)?.find(r=>r.id===item.requirementId)
   const why=j=>optionReason(q,j,notes,reason)
   const error=ok||choice===null?'':why(choice)
   const sample=j=>mockIllustration(q,j)?`<span class="mockSample"><b>Exemplo</b> · ${esc(mockIllustration(q,j))}</span>`:''
   return `<p><b>Sua escolha</b> · ${choice===null?'Em branco':esc(options[choice])}</p>
     <p><b>Gabarito</b> · ${esc(options[answer])}${proposal?' · '+esc(item.options[0]):''}</p>
     ${error?'<p><strong>Onde a escolha se desvia</strong> · '+esc(error)+'</p>':''}
     <div class="worked"><b>Como resolver</b><p>${esc(reason)}</p>${sample(answer)}</div>
     ${item.skill?`<p><b>Habilidade</b> · ${esc(item.skill)}. ${esc(item.levelReason)}</p>`:''}
     <details class="mockReasons"><summary>${proposal?'Entender os dois julgamentos':'Conferir as alternativas'}</summary>
     <ol type="A">${options.map((o,j)=>{
       const note=why(j)
       return `<li><b>${esc(o)}</b> · ${j===answer?'Correta':'Incorreta'}${j===choice?' · sua escolha':''}. ${esc(note)}${sample(j)}</li>`
     }).join('')}</ol>
     ${!notes?'<p>Esta questão tem resolução geral. Os comentários específicos de cada distrator ainda estão em revisão.</p>':''}</details>
     <details><summary>Rever a ideia e um exemplo</summary><h3>${esc(depthData[item.topicId].goal)}</h3>
      <p>${esc(depthData[item.topicId].lesson)}</p><p>${esc(depthData[item.topicId].examples[0][0])}</p>
      <p>${esc(depthData[item.topicId].examples[0][1])}</p></details>
     ${doc?`<details><summary>Origem da questão</summary><p>Questão autoral · ${esc(doc.title)}. ${docLink(doc)}</p>${alignment?`<p>Assunto do concurso · ${esc(alignment.title)}. ${esc(alignment.locator)}</p>`:''}<p>Exigência de raciocínio · ${esc(item.levelReason)}</p></details>`:''}
     ${visual?.disclosure(item.topicId)||''}<p>Rever o assunto · ${revisit(item.topicId)}</p>
     <div class="actions">${reverseShortcut?.(item.module)||link('reverso/'+item.module,'Estudo reverso','btn ghost')}${button('mockReviewTopic:'+item.topicId,status(item.topicId)===1?'Retirar da revisão':'Rever mais tarde','inline','aria-pressed="'+(status(item.topicId)===1)+'"')}</div>`
 }
 const noteField=(index,i)=>{
   const key='mock-'+(Number(index)+1)+'-'+i
   return `<label>Minhas anotações<textarea rows="4" maxlength="2000" data-note="${key}">${esc(getState().notes[key])}</textarea></label>`
 }
 function mapCell(s,j){
   const marked=!!s.marks?.[j],answered=s.answers[j]!==null,current=s.pos===j
   const label='Questão '+(j+1)+(marked?', marcada para revisar':'')+(answered?', respondida':', em branco')+(current?', atual':'')
   const indicator=(current?'› ':'')+(answered?'✓':'○')+(marked?' ★':'')
   return button('mockGo:'+j,`${j+1}<span aria-hidden="true">${indicator}</span>`,'cell'+(answered?' selected':''),'aria-label="'+label+'" '+(current?'aria-current="step"':''))
 }
 function progressText(s){
   const total=s.ids.length,count=s.answers.filter(v=>v!==null).length
   return count+' de '+total+' respondidas · '+(total-count)+' em branco · '+(s.marks?.filter(Boolean).length||0)+' marcadas'
 }
 function chooseAnswer(s,value){
   const old=s.answers[s.pos]
   if(old!==null&&old!==value&&s.flow?.changes)s.flow.changes[s.pos]++
   s.answers[s.pos]=value
   save()
 }
 function running(){
   const s=active()
   if(!s)return hub()
   const i=s.pos,total=s.ids.length,q=cal.question(s.board,s.seed,s.ids[i]),b=cal.profiles.get(s.board)
   const f=getFlow(s),locked=f.checked[i],block=f.mode==='blocks'
   const pause=block&&(i+1)%10===0&&i+1<total
   const next=i+1===total?button('mockConfirm','Revisar e enviar'):button('mockGo:'+(i+1),'Próxima '+icon('ArrowRight',17))
   return back('simulados','Pausar e sair')+title(activityLabel(s)+' · '+roundName(s),(f.immediate?'Correção por questão':'Correção final')+' · '+s.school+' · '+rules(b),voices(locked?'Ouvir questão e correção':'Ouvir questão'))+
    `<div class="reading"><article class="card prose question">
    ${s.clock?`<div class="actions"><span id="mockClock" role="timer" aria-live="off" ${f.clockHidden?'hidden':''}></span>${button('mockClock',f.clockHidden?'Mostrar relógio':'Ocultar relógio','inline')}</div>`:''}
    <p class="mockSubject">${esc(subjects[q.item.module.slice(0,3)].title)} · Bloco ${Math.floor(i/10)+1} de ${Math.ceil(total/10)}${block?' · pausas opcionais':''}</p>
    <strong>Questão ${i+1} de ${total}</strong>
    <progress value="${i+1}" max="${total}" aria-label="Posição no simulado"></progress>
    <div id="depthListen"><fieldset><legend>${prompt(q)}</legend>${q.options.map((o,j)=>`<label class="option"><input type="radio" name="mockAnswer" value="${j}" ${checked(s.answers[i]===j)} ${locked?'disabled':''}><span>${String.fromCharCode(65+j)}</span>${esc(o)}</label>`).join('')}</fieldset>
    ${locked?`<section class="mockInstant"><h2 tabindex="-1">${s.answers[i]===q.answer?'Resposta correta':'Vamos conferir o raciocínio'}</h2>${commentary(q,s.answers[i])}</section>`:''}</div>
    <div class="actions">${button('mockFlag',s.marks?.[i]?'Desmarcar revisão':'Marcar para revisar','inline','aria-pressed="'+!!s.marks?.[i]+'"')}
     ${!locked?button('mockClear','Deixar em branco','inline')+button('mockDoubt',f.uncertain[i]?'Retirar dúvida':'Tenho dúvida','inline','aria-pressed="'+f.uncertain[i]+'"'):''}
     ${button('spellMock','Soletrar '+(q.proposal?'proposta':'opções'),'inline')}</div>
    <details><summary>Rascunho da questão</summary>${noteField(rounds().length-1,i)}</details>
    ${pause?`<p class="callout sage">Fim do bloco. ${link('simulados','Pausar aqui','inline')} ou continue quando quiser.</p>`:''}
    <div class="spread bottom">${button('mockGo:'+(i-1),'Anterior','btn ghost',i?'':'disabled')}
    ${f.immediate&&!locked?`${i+1<total?button('mockGo:'+(i+1),'Continuar sem conferir','inline'):''}${button('mockCheck','Conferir resposta','btn',s.answers[i]===null?'disabled':'')}`:next}</div>
    ${f.immediate&&!locked?'<small>Confira para ver a solução e encerrar esta resposta. Se preferir, avance e confira na entrega.</small>':''}</article>
    <aside class="card studybox mockSide" aria-label="Navegação do simulado"><h2>Meu progresso</h2>
    <p id="mockCount" role="status">${progressText(s)}</p>
    <small class="mockSaveState">Progresso salvo neste navegador</small>
    <div class="mockSteps">
     ${button('mockBlank','Próxima em branco','inline',s.answers.includes(null)?'':'disabled')}
     ${button('mockMarked','Próxima marcada','inline',s.marks?.some(Boolean)?'':'disabled')}
    </div>
    ${button('mockConfirm','Revisar envio','btn ghost')}
    <details id="mockJump" ${f.mapOpen?'open':''}><summary>Mapa · ${s.marks?.filter(Boolean).length||0} para revisar</summary>
     <p class="mockLegend">› Atual · ✓ Respondida · ○ Em branco · ★ Marcada</p>
     <div class="mockMap">${s.ids.map((_,j)=>mapCell(s,j)).join('')}</div>
    </details>${link('simulados','Pausar e sair','inline')}</aside></div>`
 }
 function reviewState(index){
   const last=getState().mockView
   if(last?.index===Number(index))return last
   return {index:Number(index),pos:0,status:'all',subject:'',level:'',query:'',all:false}
 }
 function correction(s,q,index,i,open){
   const {item,correct,blank,choice}=q
   return `<details class="card prose mockReview" ${open?'open':''}><summary>Questão ${i+1} · ${correct?'Acerto':blank?'Em branco':'Revisar'} · L${item.level}${s.marks?.[i]?' · marcada':''}${s.flow?.uncertain[i]?' · dúvida':''}${rounds().slice(0,index).some(r=>r.ids.includes(item.id))?' · repetida':''}</summary>
    <small>${item.id} · Revisão ${item.revision}</small>
    <p>${prompt(q)}</p>${commentary(q,choice)}
    <details><summary>Anotações da questão</summary>${noteField(index,i)}</details>
    <div class="actions">${!active()?link('simulados/'+item.topicId,'Praticar o assunto','btn ghost'):''}
    ${link('aula/'+item.module,'Aula e avaliação do módulo','inline')}</div></details>`
 }
 function renderCorrections(index,s,rows,v){
   const ids=mockMatch(s,rows,depthData,v),i=ids.includes(v.pos)?v.pos:ids[0],at=ids.indexOf(i)
   if(!ids.length)return `<p role="status">Nenhuma questão nesse filtro. ${button('mockReset','Limpar filtros','inline')}</p>`
   // Mesmo em uma maratona, materializar só a página consultada.
   const start=v.all?Math.floor(at/20)*20:at
   const step=v.all?20:1
   const group=ids.slice(start,start+step)
   const nav=`<div class="actions mockReviewNav">${button('mockItem:'+ids[start-step],'Anterior','btn ghost',start?'':'disabled')}
    ${button('mockItem:'+ids[start+step],'Próxima','btn ghost',start+step<ids.length?'':'disabled')}
    ${button('mockAll',v.all?'Uma por vez':ids.length>20?'Revisar em grupos de 20':'Ver todas juntas','inline','aria-pressed="'+v.all+'"')}</div>`
   return `<p role="status">${v.all?'Questões '+(start+1)+' a '+(start+group.length):'Correção '+(start+1)} de ${ids.length} neste filtro.</p>
    ${nav}<label>Ir à questão<select id="mockJumpReview">${ids.map(j=>`<option value="${j}" ${selected(j===i)}>${j+1} · ${rows[j].blank?'Em branco':rows[j].correct?'Acerto':'Erro'} · ${esc(depthData[rows[j].item.topicId].goal)}</option>`).join('')}</select></label>
    <div id="depthListen">${group.map(j=>correction(s,rows[j],index,j,true)).join('')}</div>`
 }
 function result(index){
   const s=rounds()[index]
   if(!s?.finished)return hub()
   if(overlapsActive(s))return title('Revisão após a entrega','Este relatório tem questões da atividade em andamento. Termine a atividade para rever as soluções.')+link('simulado','Retomar atividade')
   const b=cal.profiles.get(s.board),{rows,correct,wrong,blank,net}=cal.score(s)
   const doc=corpus.find(d=>d.id===s.selection?.document)
   const before=new Set(rounds().slice(0,index).flatMap(r=>r.ids))
   const families=new Set([...before].map(id=>cal.bank.get(id).family))
   const first=rows.filter(q=>!families.has(q.item.family))
   const answered=correct+wrong,blocks=mockBlocks(rows,b.penalty)
   const blockText=({first,last,correct,wrong,blank,net})=>
     'Questões '+first+' a '+last+' · '+correct+' acertos · '+wrong+' erros · '+blank+' em branco · '+net+' pontos'
   const changed=s.flow?.changes?.filter(n=>n>0).length
   const v=reviewState(index),subjectIds=[...new Set(rows.map(q=>q.item.module.slice(0,3)))]
   const units=rows.map(({item,correct,blank},i)=>({item,i,issue:blank?'Em branco':!correct?'Resposta diferente do gabarito':s.flow?.uncertain[i]?'Acerto com dúvida':s.marks?.[i]?'Você marcou para rever':''}))
   const errorsBySubject=subjectIds.flatMap(id=>{
     const errors=units.filter(({item,i})=>item.module.startsWith(id+'.')&&!rows[i].blank&&!rows[i].correct)
     return errors.length?[{id,errors}]:[]
   })
   const priority=units.filter(q=>q.issue).sort((a,b)=>Number(rows[a.i].correct)-Number(rows[b.i].correct)).slice(0,3)
   const subset=field=>field.filter(r=>r.correct).length+' de '+field.length+' acertos · '+field.filter(r=>r.blank).length+' em branco'
   function line(label,items){
     return items.length?'<li>'+esc(label)+' · '+subset(items)+'</li>':''
   }
   return back('simulados','Meus simulados')+title('Correção · '+roundName(s),s.school+' · '+dt(s.finished)+' · Alvo L'+s.target,voices('Ouvir correções abertas'))+
    `<div class="reading mockResult"><section class="card prose"><h2>${correct} de ${rows.length} acertos · ${pct(correct,rows.length)}</h2>
    <p>Erros · ${wrong} &nbsp; Em branco · ${blank} &nbsp; Anuladas neste treino · 0</p>
    <p>Pontuação líquida · ${net} de ${rows.length}</p>
    <p>Taxa geral sobre ${rows.length} questões válidas, incluindo brancos. Precisão entre respondidas · ${answered?correct+' de '+answered+' ('+pct(correct,answered)+')':'sem amostra'}.</p>
    <p>${rules(b)} ${s.clock?clockLabel(s.clock):''}</p>
    <p>Resultado de treino. Para demonstrar domínio, faça a avaliação do módulo.</p>
    <details><summary>Como interpretar este resultado</summary>
      ${doc?reference(doc)+referenceCoverage(doc,s.ids):source(b)}
      <p>Primeiro contato com o assunto em simulados · ${first.length?first.filter(q=>q.correct).length+' de '+first.length+' acertos':'nenhum assunto novo'}. Assuntos já praticados · ${rows.length-first.length}.</p>
      <p>${s.selection?.kind==='diagnostic'?'O diagnóstico destaca o que investigar. ':''}Uma questão isolada não mede domínio. O resultado não prevê aprovação em concurso.</p></details>
    <details><summary>Resultados por bloco e escolhas</summary>
      <ol>${blocks.map(block=>'<li>'+blockText(block)+'</li>').join('')}</ol>
      <p>${changed===undefined?'Esta sessão não registrou trocas de resposta.':'Respostas alteradas ou apagadas em '+changed+' de '+rows.length+' questões. Só vale a escolha enviada.'}</p>
      ${s.clock?.active!==undefined?'<p>Tempo de estudo é o tempo observado em primeiro plano. A atividade estimada desconta pausas de interação acima de dois minutos. Você pode ter continuado a ler.</p>':''}
    </details>
    ${wrong?`<details class="mockNotebook"><summary>Caderno de erros · ${wrong} ${wrong===1?'questão':'questões'}</summary>
      <p>Escolha a habilidade para conferir a resposta. Os itens em branco ficam em um filtro separado.</p>
      ${errorsBySubject.map(({id,errors})=>`<h3>${esc(subjects[id].title)}</h3><ul>
        ${errors.map(({item,i})=>`<li>${button('mockOpen:'+i,'Questão '+(i+1)+' · '+esc(item.skill||depthData[item.topicId].goal),'inline')}</li>`).join('')}
      </ul>`).join('')}</details>`:''}
    <details><summary>Acertos por matéria, nível e habilidade</summary>
      <ul>${subjectIds.map(id=>line(subjects[id].title,rows.filter(q=>q.item.module.startsWith(id)))).join('')}</ul>
      <ul>${levels.map((_,i)=>line('L'+(i+1),rows.filter(q=>q.item.level===i+1))).join('')}</ul>
      <ol>${units.map(({item,issue})=>'<li>'+esc(depthData[item.topicId].goal)+' · '+(issue||'Acerto')+'</li>').join('')}</ol></details>
    <div class="actions">${button('mockExport:'+index,'Baixar relatório em texto','inline')}${button('mockPrint:'+index,'Imprimir esta vista','inline')}${!active()?button('mockReplay:'+index,'Repetir este caderno','inline'):''}</div></section>
    <aside class="studybox card"><h2>O que estudar agora</h2>
     ${priority.length?`<p>Escolha um ponto para rever.</p><ol>${priority.map(({item,issue,i})=>`<li>${button('mockOpen:'+i,esc(depthData[item.topicId].goal),'inline')}<small>${issue}</small></li>`).join('')}</ol>`:'<p>Relembre como chegou à resposta e experimente outros contextos.</p>'}
     ${active()?link('simulado','Continuar simulado'):button('mockNextRound:'+index,priority.length?'Buscar itens sobre dificuldades':'Experimentar novas questões','btn ghost')}
     ${planner.active()?link('editais','Voltar ao meu plano','inline'):''}
     ${link('inicio','Voltar ao painel','inline')}</aside></div>
    <section class="block card prose mockCorrections" id="mockCorrections" data-index="${Number(index)}">
    <h2 tabindex="-1">Revisar no meu ritmo</h2>
    <div class="mockOptionsGrid">
     <label>Mostrar<select id="mockFilter">${Object.entries(mockStatus).map(([k,label])=>`<option value="${k}" ${selected(k===v.status)}>${label} (${mockMatch(s,rows,depthData,{status:k}).length})</option>`).join('')}</select></label>
     <label>Matéria<select id="mockSubject"><option value="">Todas</option>${subjectIds.map(id=>`<option value="${id}" ${selected(id===v.subject)}>${esc(subjects[id].title)}</option>`).join('')}</select></label>
     <label>Nível<select id="mockLevel"><option value="">Todos</option>${[...new Set(rows.map(q=>q.item.level))].sort().map(n=>`<option value="${n}" ${selected(String(n)===v.level)}>L${n}</option>`).join('')}</select></label>
     <label ${blocks.length===1?'hidden':''}>Bloco<select id="mockBlock"><option value="">Todos</option>${blocks.map(({first,last},i)=>`<option value="${i+1}" ${selected(String(i+1)===v.block)}>${i+1} · questões ${first} a ${last}</option>`).join('')}</select></label>
     <label>Buscar habilidade, ID ou trecho<input type="search" id="mockQuery" maxlength="100" value="${esc(v.query)}"></label>
    </div>
    <div id="mockPage">${renderCorrections(index,s,rows,v)}</div>
    </section>${link('simulados','Voltar aos simulados')}`
 }
 function append(s){
   if(active())return
   ;(getState().mocks??=[]).push(s)
   save();go('simulado')
 }
 function begin(form){
   if(active())return
   const settings=params(form)
   const s=cal.make(rounds(),settings,openable,seed)
   const {kind,document,subject,module,topic,exact}=settings
   if(settings.minutes)s.clock={minutes:settings.minutes,elapsed:0,active:0}
   s.selection={kind,document,subject,module,topic,exact}
   s.marks=s.ids.map(()=>false)
   s.flow=mockFlow(settings.mode,settings.immediate,s.ids.length)
   s.origin=studyOrigin(getState())
   append(s)
 }
 function chooseMode(mode,shorten=false){
   const form=$('#mockForm'),preset=modeById(mode)
   if(!form||!preset)return
   const f=form.elements
   if(!shorten){
    const organizer=f.organizer.value,doc=f.document.value
    form.reset()
    f.area.value='';f.subject.value='';loadTopics(form);f.document.value=doc;f.organizer.value=organizer
    f.kind.value=preset[3];f.minutes.value='0';f.target.value='0'
    f.repeat.checked=false;f.exact.checked=false;f.immediate.checked=preset[5]
   }
   form.dataset.mode=mode
   for(const node of document.querySelectorAll('.mockKind'))node.setAttribute('aria-pressed',String(node.dataset.do==='mockMode:'+mode))
   f.kind.closest('label').hidden=!['personal','guided','sprint'].includes(mode)
   const n=shorten?cal.inventory(rounds(),params(form),openable).eligible:preset[4]
   f.size.innerHTML=sizeChoices(mode,f.kind.value,n)
   if(!f.size.querySelector('[value="'+n+'"]')){
     const smaller=[...f.size.options].filter(x=>Number(x.value)<=n).pop()
     if(smaller)f.size.value=smaller.value
   }
   $('#mockSetup').textContent=preset[1]
   $('#mockOptions').open=['personal','guided','subject','plan'].includes(mode)
   saveDraft(form);preview(form)
   $('#mockSetup').focus()
 }
 function refreshView(action,value){
   const root=$('#mockCorrections')
   if(!root)return
   const index=Number(root.dataset.index),s=rounds()[index],{rows}=cal.score(s)
   const v=reviewState(index)
   if(action==='filter'){
     Object.assign(v,{query:$('#mockQuery').value.slice(0,100),status:$('#mockFilter').value,subject:$('#mockSubject').value,level:$('#mockLevel').value,block:$('#mockBlock').value,pos:0,all:false})
   }
   if(action==='mockAll')v.all=!v.all
   if(action==='mockReset'||action==='mockOpen'){
     Object.assign(v,{pos:0,query:'',status:'all',subject:'',level:'',block:'',all:false})
     for(const id of ['#mockLevel','#mockQuery','#mockSubject','#mockBlock'])$(id).value=''
     $('#mockFilter').value='all'
   }
   if((action==='mockItem'||action==='mockOpen')&&rows[Number(value)])v.pos=Number(value)
   const matching=mockMatch(s,rows,depthData,v)
   if(!matching.includes(v.pos))v.pos=matching[0]??0
   getState().mockView=v
   save()
   $('#mockPage').innerHTML=renderCorrections(index,s,rows,v)
   humanize($('#mockPage'))
   if(action!=='filter'){
    const summary=$('#mockPage .mockReview summary')
    const dest=summary||root.querySelector('h2')
    dest.focus({preventScroll:true});dest.scrollIntoView({block:'start'})
   }
 }
 function exportMock(index){
   const s=rounds()[index],score=cal.score(s),doc=corpus.find(d=>d.id===s.selection?.document)
   const report=['APROVA · '+activityLabel(s).toUpperCase()+' AUTORAL',roundName(s),s.school+' · '+dt(s.finished),
    'Treino pessoal. Não concede domínio ou aprovação oficial.',rules(cal.profiles.get(s.board)),
    'Acertos '+score.correct+' · erros '+score.wrong+' · brancos '+score.blank+' · pontos '+score.net,
    'Taxa geral '+pct(score.correct,score.rows.length)+' · Precisão entre respondidas '+(score.correct+score.wrong?pct(score.correct,score.correct+score.wrong):'sem amostra'),
    s.clock?clockLabel(s.clock):'Sem relógio.',doc?doc.documents[0].url:cal.profiles.get(s.board).url]
   for(const block of mockBlocks(score.rows,cal.profiles.get(s.board).penalty)){
    report.push('Questões '+block.first+' a '+block.last+' · '+block.correct+' acertos · '+block.wrong+' erros · '+block.blank+' em branco · '+block.net+' pontos')
   }
   for(const [i,q] of score.rows.entries()){
    report.push('',(i+1)+'. '+q.item.id+' · L'+q.item.level+' · '+depthData[q.item.topicId].goal,displayPrompt(q.item))
    if(q.proposal)report.push('Proposta · '+q.proposal)
    report.push('Sua escolha · '+(q.blank?'Em branco':q.options[q.choice]),'Resposta · '+q.options[q.answer]+(q.proposal?' · '+q.item.options[0]:''),
     solution(q.item),s.marks?.[i]?'Marcada para revisão.':'',s.flow?.uncertain[i]?'Com dúvida.':'')
    for(const [j,text] of q.options.entries()){
      const evidence=optionReason(q,j,q.item.distractions||mockComments09[q.item.id],solution(q.item))
      report.push(String.fromCharCode(65+j)+'. '+text+' · '+(j===q.answer?'Correta. ':'Incorreta. ')+evidence)
      if(mockIllustration(q,j))report.push('Exemplo · '+mockIllustration(q,j))
    }
   }
   download('Simulado-'+(Number(index)+1)+'.txt',report.join('\n'))
 }
 function change(el){
   const form=el.closest('#mockForm')
   if(form){
     if(el.name==='subject')loadTopics(form)
     if(el.name==='module')loadTopics(form,form.elements.module.value)
     if(el.name==='kind')form.elements.size.innerHTML=sizeChoices(form.dataset.mode,el.value,el.value==='diagnostic'?5:10)
     if(el.name==='kind'&&el.value==='diagnostic')form.elements.immediate.checked=false
     preview(form);saveDraft(form)
   }
   if(el.id==='mockJumpReview')refreshView('mockItem',el.value)
   if(['mockFilter','mockSubject','mockLevel','mockBlock'].includes(el.id))refreshView('filter')
   if(el.name==='matchExample'){
    $('#matchMessage').textContent=el.value==='0'?'Isso mesmo. Compare seu raciocínio com o segundo caso.':'Esse é o caso que você vai resolver a seguir. Compare o que ele pede com os dados usados na resolução acima.'
   }
   if(el.id==='topicReview'){
    ;(getState().topicReview??={})[el.dataset.topic]=Number(el.value)
    save();notify('Autoavaliação registrada.')
   }
   if(el.name==='mockAnswer'){
    const s=active()
    if(!s||s.flow?.checked[s.pos]||!el.isConnected)return
    chooseAnswer(s,Number(el.value))
    $('#mockCount').textContent=progressText(s)
    $('[data-do=mockBlank]').disabled=!s.answers.includes(null)
    const cell=$('.mockMap [aria-current]')
    cell.outerHTML=mapCell(s,s.pos)
    if($('[data-do=mockCheck]'))$('[data-do=mockCheck]').disabled=false
   }
 }
 function action(key,id,read){
   const s=active()
   if(key==='mockMode')return chooseMode(id)
   if(key==='mockReduce')return chooseMode($('#mockForm').dataset.mode,true)
   if(key==='mockShorter')return chooseMode(params($('#mockForm')).immediate?'guided':'personal',true)
   if(key==='mockOptions'){
     $('#mockOptions').open=true
     $('#mockOptions summary').focus()
     return
   }
   if(key==='mockSprint'&&!s){
     const form=$('#mockForm')
     if(!form||form.dataset.mode!=='quick'||$('#beginMock').disabled)return
     form.dataset.mode='sprint'
     begin(form)
     return
   }
   if(key==='mockReviewTopic'&&Object.hasOwn(depthData,id)){
     const wanted=status(id)!==1
     ;(getState().topicReview??={})[id]=wanted?1:0
     save()
     for(const node of document.querySelectorAll('[data-do="mockReviewTopic:'+id+'"]')){
       node.setAttribute('aria-pressed',String(wanted));node.textContent=wanted?'Retirar da revisão':'Rever mais tarde'
     }
     notify(wanted?'Assunto adicionado à revisão em Minha evolução.':'Assunto retirado da revisão.')
     return
   }
   if(['mockItem','mockAll','mockReset','mockOpen'].includes(key))return refreshView(key,id)
   if(key==='mockPrint'&&rounds()[id]?.finished&&!overlapsActive(rounds()[id]))return window.print()
   if(key==='mockExport'&&rounds()[id]?.finished&&!overlapsActive(rounds()[id]))return exportMock(id)
   if(!s&&key==='mockNextRound'&&rounds()[id]?.finished){
     const prior=rounds()[id]
     const review=cal.score(prior).rows.some((q,j)=>!q.correct||prior.flow?.uncertain[j]||prior.marks?.[j])
     getState().mockDraft={mode:review?'review':'quick',kind:review?'mistakes':'all',place:'',organizer:prior.board,
       subject:'',area:'',document:'',size:'5',target:'0',minutes:'0',repeat:false,exact:false,immediate:true,open:false}
     save();go('simulados');return
   }
   if(!s&&key==='mockReplay'&&rounds()[id]?.finished){
     pop('Repetir este caderno?',`<p>Você verá as mesmas ${rounds()[id].ids.length} questões na ordem original, em outra tentativa. A correção aparece na entrega e esta repetição fica fora do ajuste individual.</p>
      <div class="actions">${button('close','Cancelar','btn ghost')}${button('mockRepeat:'+id,'Começar repetição')}</div>`)
     return
   }
   if(!s&&key==='mockRepeat')return append(mockReplay(rounds(),Number(id),studyOrigin(getState())))
   if(!s)return
   const f=s.flow??=getFlow(s)
   if(key==='mockFlag'||key==='mockDoubt'||key==='mockClock'){
    if(key==='mockClock')f.clockHidden=!f.clockHidden
    else{
      const list=key==='mockFlag'?(s.marks??=s.ids.map(()=>false)):f.uncertain
      list[s.pos]=!list[s.pos]
    }
    save();render(true);$('[data-do='+key+']')?.focus()
   }
   if(key==='mockGo'&&s.ids[Number(id)]){s.pos=Number(id);save();render()}
   if(key==='mockClear'&&!f.checked[s.pos]){chooseAnswer(s,null);render()}
   if(key==='mockBlank'||key==='mockMarked'){
     for(let step=1;step<=s.ids.length;step++){
       const pos=(s.pos+step)%s.ids.length
       if(key==='mockBlank'?s.answers[pos]===null:s.marks?.[pos]){
         s.pos=pos;save();render();break
       }
     }
   }
   if(key==='mockCheck'&&f.immediate&&s.answers[s.pos]!==null&&!f.checked[s.pos]){
     f.checked[s.pos]=true;save();render(true);$('.mockInstant h2')?.focus()
   }
   if(key==='spellMock')read(cal.question(s.board,s.seed,s.ids[s.pos]))
   if(key==='mockConfirm'){
    const blanks=s.answers.flatMap((v,i)=>v===null?[i+1]:[])
    const flags=(s.marks||[]).flatMap((v,i)=>v?[i+1]:[])
    pop('Concluir a atividade?',`<p>Respondidas · ${s.ids.length-blanks.length} de ${s.ids.length}</p><p>Marcadas para revisar · ${flags.length}${flags.length?' (números '+flags.join(', ')+')':''}.</p><p>Em branco · ${blanks.length}${blanks.length?' (números '+blanks.join(', ')+'). Essas questões valem zero.':'. Todas as questões foram respondidas.'}</p>
     <div class="actions">
       ${blanks.length?button('mockGo:'+(blanks[0]-1),'Voltar à primeira em branco','inline'):''}
       ${flags.length?button('mockGo:'+(flags[0]-1),'Voltar à primeira marcada','inline'):''}
     </div>
     <p>Depois de enviar, você poderá consultar o gabarito. As respostas enviadas não poderão ser alteradas.</p>
     <div class="actions">${button('close','Voltar','btn ghost')}${button('mockSend','Enviar e corrigir')}</div>`)
   }
   if(key==='mockSend'){
    stopClock()
    s.finished=Math.max(s.started,Date.now());save()
    go('balanco/'+(rounds().length-1))
   }
 }
 function clockLabel({elapsed,minutes,active}){
   const secs=Math.floor(elapsed/1000)
   return 'Tempo de estudo · '+Math.floor(secs/60)+' min '+secs%60+' s · meta de '+minutes+' min'+(secs>=minutes*60?' atingida. Continue no seu ritmo.':'')+
    (active!==undefined?' · atividade estimada '+Math.floor(active/60000)+' min '+Math.floor(active/1000)%60+' s':'')
 }
 let stopClock=()=>{}
 function bind(){
   stopClock()
   const form=$('#mockForm'),map=$('#mockJump'),search=$('#mockQuery')
   if(form){
     const draft=getState().mockDraft,f=form.elements
     loadTopics(form,f.subject.value&&draft?.module,draft?.topic)
     preview(form)
     $('#mockOptions').addEventListener('toggle',()=>{if(form.isConnected)saveDraft(form)})
   }
   if(search)search.addEventListener('input',()=>refreshView('filter'))
   if(map)map.addEventListener('toggle',()=>{
     const s=active()
     if(!s||!map.isConnected||getFlow(s).mapOpen===map.open)return
     const f=s.flow??=getFlow(s)
     f.mapOpen=map.open
     save()
   })
   const element=$('#mockClock'),s=active()
   if(!element||!s?.clock)return
   let last=document.hidden?null:performance.now()
   let saved=s.clock.elapsed,touched=performance.now()
   const interactions=['pointerdown','keydown','input','scroll']
   const touch=()=>{touched=performance.now()}
   for(const event of interactions)document.addEventListener(event,touch,{passive:true,capture:true})
   function tick(){
     const now=performance.now()
     const slice=mockDuration(last,now,touched)
     s.clock.elapsed+=slice.elapsed
     if(s.clock.active!==undefined)s.clock.active+=slice.active
     last=document.hidden?null:now
     element.textContent=clockLabel(s.clock)
     if(s.clock.elapsed-saved>=10000){save();saved=s.clock.elapsed}
   }
   const pause=()=>{tick();last=null;save()}
   const visibility=()=>document.hidden?pause():tick()
   const interval=setInterval(tick,1000)
   document.addEventListener('visibilitychange',visibility)
   window.addEventListener('pagehide',pause)
   window.addEventListener('pageshow',visibility)
   tick()
   stopClock=()=>{
     clearInterval(interval)
     for(const event of interactions)document.removeEventListener(event,touch,true)
     document.removeEventListener('visibilitychange',visibility)
     window.removeEventListener('pagehide',pause)
     window.removeEventListener('pageshow',visibility)
     if(s===active())pause()
     stopClock=()=>{}
   }
 }
 return {validate,links,topic,hub,running,result,tracking,action,begin,change,bind}
}
