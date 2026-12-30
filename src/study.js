// A interface recebe os mesmos controles, preferências e bloqueios das aulas.
export function studyUI({calibration:cal,corpus,planner,studyOrigin,originMode,getErrors,depthData,catalog,blueprints,byId,subjects,levels,difficultyHelp,
 esc,back,link,button,row,badge,title,icon,dt,pct,readingList,openable,shuffle,getState,save,go,pop,render,notify}){
 const $=s=>document.querySelector(s)
 const rounds=()=>getState().mocks||[]
 const active=()=>rounds().find(s=>!s.finished)
 const voices=label=>button('voice',icon('Volume2',17)+label,'btn ghost')
 const statuses=['Ainda vou estudar','Quero revisar','Consigo explicar']
 const status=id=>getState().topicReview?.[id]||0
 function validate(x){
   cal.validate(x.mocks)
   for(const s of x.mocks||[]){
    originMode(s.origin)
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
   ${tests.length?`<p>${tests.length} simulado(s) concluído(s). Essas notas ficam separadas das provas de passagem.</p>`:''}
   ${errors.length?`<details ${onlyErrors?'open':''}><summary>Erros e questões em branco nos simulados</summary>${errors.reverse().map(([s,i,wrong])=>`<p>${link('balanco/'+i,esc(cal.profiles.get(s.board).name)+' · '+dt(s.finished)+' · Rever '+wrong.length+' questões','inline')}</p>`).join('')}</details>`:''}
   ${link('simulados',active()?'Continuar simulado':'Ver simulados por banca','inline')}</section>`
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
   const data=new FormData(form)
   const kind=data.get('kind')||'all',reference=corpus.find(x=>x.id===data.get('document'))
   const doc=kind==='document'?reference:null,f=kind==='focus'?planner.active():null
   const board=doc?.board||form.elements.organizer.value,school=doc?.school||f?.school||getState().profile.school,area=data.get('area')
   const errors=getErrors(),wrong=new Set(errors.map(r=>r.s.module))
   const misses=new Set(rounds().filter(s=>s.finished).flatMap(s=>cal.score(s).rows.filter(q=>!q.correct).map(q=>q.item.topicId)))
   const topics=kind==='focus'?planner.scope()||[]:kind==='mistakes'?Object.keys(depthData).filter(t=>wrong.has(t.slice(0,7))||misses.has(t)):
     kind==='cumulative'?Object.keys(depthData).filter(t=>getState().studied[t.slice(0,7)]):null
   const suggestion=cal.recommend(rounds(),board,school)
   const diagnostic=kind==='diagnostic'
   const target=diagnostic?2:Number(data.get('target'))||suggestion.target
   return {board,school,area,target,topics,auto:!Number(data.get('target')),subject:data.get('subject')||'',exact:!diagnostic&&data.has('exact'),document:doc?.id||'',kind,focus:form.dataset.focus,repeat:data.has('repeat'),size:diagnostic?5:Number(data.get('size')),minutes:Number(data.get('minutes')),suggestion}
 }
 let seed
 function preview(form){
   const paramsNow=params(form),{board,target,size,suggestion:r}=paramsNow
   const b=cal.profiles.get(board)
   const doc=corpus.find(d=>d.id===paramsNow.document)
   form.querySelector('[data-source-picker]').hidden=!doc
   for(const name of ['target','size','exact'])form.elements[name].closest('label').hidden=paramsNow.kind==='diagnostic'||(name==='size'&&!!paramsNow.focus)
   form.elements.organizer.disabled=!!doc
   if(doc)form.elements.organizer.value=doc.board
   const ids=cal.select(rounds(),paramsNow,openable,seed)
   const stock=cal.inventory(rounds(),paramsNow,openable)
   const potential=doc?cal.inventory(rounds(),paramsNow,()=>true).eligible:stock.eligible
   const blocked=potential-stock.eligible
   const guidance=blocked>0?`<p>Na trilha guiada, ${blocked} ${blocked===1?'questão ainda depende':'questões ainda dependem'} da sequência de aulas. Para treinar todos os assuntos, escolha Estudo livre ou Foco no edital em ${link('materias','Matérias','inline')} e volte ao ${link('simulados/'+doc.id,'recorte deste concurso','inline')}.</p>`:''
   const limitation=paramsNow.kind==='diagnostic'?'<p>Cinco questões de L1 a L3 para localizar o que revisar. Essa sondagem fica fora do ajuste individual e não libera módulos.</p>':doc?`<p><strong>Recorte autoral · ${esc(doc.title)}</strong></p><p>O caderno de referência tem ${doc.blueprint.total} itens. Este recorte não representa a prova completa. ${esc(doc.note)}</p><p>${docLink(doc)}</p>`:
    paramsNow.kind==='focus'?'<p>Somente os assuntos do plano '+esc(planner.active()?.name)+'. A apresentação e a pontuação seguem o perfil de treino selecionado.</p>':''
   const canStart=ids.length===size
   $('#beginMock').disabled=!canStart
   $('#adaptiveRule').textContent='A cada 10 casos elegíveis, '+r.up+' ou mais acertos sobem um nível, até '+r.down+' reduzem um e os demais mantêm. No julgamento certo ou errado pedimos um acerto a mais, pois há mais chance de acertar ao acaso. Essa escolha editorial afeta apenas a sugestão de treino.'
   const first=r.levels.reduce((n,b)=>n+b.count,0)
   $('#boardStats').innerHTML=first?`<p>Primeiro contato por assunto · ${first} em ${esc(b.name)} no nível ${esc(paramsNow.school)}. Contamos também as práticas dirigidas, separadas do ajuste.</p>
    <ul>${r.levels.map((bin,i)=>bin.count?`<li>L${i+1} · ${bin.correct} de ${bin.count} acertos · ${bin.blanks} em branco</li>`:'').join('')}</ul>
    <p>Os resultados são individuais e dependem dos assuntos escolhidos. Amostras pequenas podem variar muito.</p>`:'<p>Ainda não há respostas para esta banca e escolaridade.</p>'
   $('#boardInfo').innerHTML=`${limitation}${guidance}<p>${esc(paramsNow.school)} · ${stock.pool.length} itens disponíveis em ${stock.eligible} famílias. Uma por assunto.</p><p><b>${esc(b.name)} · ${rules(b)}</b></p><p>Referência de formato · ${doc?docLink(doc):source(b)}</p>
   <p>${b.penalty?'O formato de julgamento foi adaptado para avaliar respostas propostas.':'Usamos pontos iguais para treinar. O edital pode atribuir pesos diferentes.'}</p>
   <p>Sugestão individual · L${r.target}. ${r.previous?'Último bloco em L'+r.previous.target+' com '+r.previous.hits+' de 10 acertos.':'Ponto de partida pela escolaridade.'} Bloco atual com ${r.n} de 10 questões elegíveis.</p>
   ${paramsNow.focus?'<p>Na prática dirigida com ajuste automático, o primeiro item do assunto tem prioridade. A resposta fica fora da calibração.</p>':''}
   <p><strong>Alvo L${target} · ${levels[target-1]}</strong><br>${esc(difficultyHelp[target-1])}</p>
   ${canStart?`<p>Distribuição disponível · ${distribution(ids)}</p>`:`<p>Há ${ids.length} questões disponíveis para esta escolha. ${paramsNow.focus?'Permita repetições para refazer este assunto.':'Reduza a quantidade, mude o eixo ou permita repetições.'}</p>`}`
 }
 function docLink(doc){
   const file=doc.documents.find(x=>x.type==='prova')||doc.documents[0]
   return `<a href="${esc(file.url)}" class="inline" target="_blank" rel="noreferrer">${esc(file.title)} ${icon('ExternalLink',14)}<span class="sr"> (abre em outra aba)</span></a>`
 }
 function hub(focus='',usePlan=false,referenceId=''){
   const current=active(),profile=getState().profile
   const plan=planner.active()
   const docs=corpus.filter(d=>[...cal.bank.values()].some(q=>q.corpusId===d.id))
   const assigned=docs.find(d=>d.id===referenceId)
   const preferred=blueprints.find(b=>b.name===(usePlan?plan?.board:profile.board))||cal.profiles.get(rounds().at(-1)?.board)||blueprints[0]
   seed=1+Math.floor(Math.random()*2147483646)
   const tests=rounds().filter(s=>s.finished)
   return title('Simulados por banca','Treine com questões autorais. Uma nota de simulado não aprova módulos. A aprovação continua em 80% na avaliação de cada módulo.')+
   (current?link('simulado',row(badge('Play'),'Continuar simulado · '+roundName(current),'Questão '+(current.pos+1)+' de '+current.ids.length),'card row continuation'):
    `<div class="reading"><form id="mockForm" class="card prose" data-focus="${focus}">
    ${focus?`<h2>Uma questão sobre o assunto</h2><p>${esc(depthData[focus].goal)}</p>${link('simulados','Usar todos os assuntos','inline')}`:'<h2>Monte seu simulado</h2>'}<p>${esc(profile.school)} · ${button('profile','Ajustar perfil','inline')}</p>
    <label ${focus?'hidden':''}>Seleção<select name="kind">
    <option value="all">Todos os assuntos disponíveis</option>
    ${plan?`<option value="focus" ${usePlan?'selected':''}>Meu foco · ${esc(plan.name)}</option>`:''}
    <option value="document" ${assigned?'selected':''}>Recorte de prova real · questões autorais</option>
    <option value="diagnostic">Diagnóstico inicial · 5 questões de L1 a L3</option>
    <option value="mistakes">Lacunas · módulos com erros e assuntos a rever</option>
    <option value="cumulative">Cumulativo · aulas já consultadas</option></select></label>
    <label data-source-picker hidden>Concurso de referência<select name="document">${docs.map(d=>`<option value="${d.id}" ${d.id===(assigned?.id||plan?.sourceId)?'selected':''}>${esc(d.title)}</option>`).join('')}</select></label>
    <label>Organizadora<select name="organizer">${blueprints.map(b=>`<option value="${b.id}" ${b===preferred?'selected':''}>${esc(b.name)}</option>`).join('')}</select></label>
    <label ${focus?'hidden':''}>Eixo de estudo<select name="area"><option value="">Todos os eixos</option>${catalog.axes.map(a=>`<option value="${a.id}">${esc(a.title)}</option>`).join('')}</select></label>
    <label ${focus?'hidden':''}>Matéria<select name="subject"><option value="">Todas as matérias</option>${catalog.disciplines.map(d=>`<option value="${d.id}">${esc(d.title)}</option>`).join('')}</select></label>
    <div class="mockPick"><label>Nível de referência<select name="target"><option value="0">Ajuste individual</option>${levels.map((l,i)=>`<option value="${i+1}">L${i+1} · ${l}</option>`).join('')}</select></label>
    <label ${focus?'hidden':''}>Questões<select name="size">${focus?'<option value="1">1</option>':optSizes()}</select></label></div>
    <label class="check"><input type="checkbox" name="exact"> Somente o nível de referência</label>
    <label class="check"><input type="checkbox" name="repeat"> Permitir questões já vistas</label>
    <label>Meta de tempo opcional<select name="minutes"><option value="0">Sem relógio</option>${[5,10,15,30,60,120].map(n=>`<option value="${n}">${n} minutos</option>`).join('')}</select></label>
    <p>O relógio pausa ao sair ou ocultar a página. A meta serve para praticar o ritmo. Só você envia a prova.</p>
    <div class="worked" role="status" id="boardInfo"></div>
    <button type="submit" class="btn" id="beginMock">Iniciar simulado ${icon('ArrowRight',16)}</button></form>
    <aside class="card studybox" aria-label="Critérios do simulado"><h2>Como funciona</h2>
    <p>Sem limite de tempo. Você pode pausar. O gabarito só aparece após o envio.</p>
    <p>A dificuldade é uma estimativa editorial. O formato vale para a referência selecionada. Outros concursos podem adotar regras diferentes.</p>
    <details><summary>Como o nível muda?</summary>
    <p>O início é L2 no fundamental, L3 no médio ou técnico e L4 no superior. Cada banca e escolaridade têm um histórico pessoal.</p>
    <p>Contamos o primeiro contato com cada assunto neste banco, mesmo em branco, quando o alvo coincide com a sugestão e o nível real fica a até um nível dela.</p>
    <p id="adaptiveRule"></p></details>
    <details><summary>Meus acertos nesta banca</summary><div id="boardStats"></div></details>
    <details><summary>Como as questões são escolhidas?</summary><p>Buscamos questões próximas ao alvo, com revisão e desafio. Se faltarem, usamos os níveis disponíveis e mostramos a distribuição antes do início. Cada assunto aparece uma vez por rodada.</p></details>
    </aside></div>`)+
    (tests.length?`<section class="block"><h2>Histórico e correções</h2><div class="card rows">${tests.map((s,i)=>{
     const score=cal.score(s)
     return link('balanco/'+i,row(badge('ListChecks'),roundName(s)+' · '+dt(s.finished),score.correct+' de '+s.ids.length+' acertos · '+s.school+' · Alvo L'+s.target),'row')
    }).reverse().join('')}</div></section>`:'')
 }
 function optSizes(){return [1,5,10,15,20,30,40,60,80,100,120].map(n=>`<option value="${n}" ${n===10?'selected':''}>${n}</option>`).join('')}
 function prompt(q){
   return esc(q.item.prompt)+(q.proposal?`<span class="proposition">Julgue se esta resposta atende ao enunciado — “${esc(q.proposal)}”.</span>`:'')
 }
 function running(){
   const s=active()
   if(!s)return hub()
   const i=s.pos,total=s.ids.length,q=cal.question(s.board,s.seed,s.ids[i]),b=cal.profiles.get(s.board)
   return back('simulados','Pausar e sair')+title('Simulado · '+roundName(s),s.school+' · '+rules(b),voices('Ouvir questão'))+
    `<div class="reading"><article class="card prose question">
    ${s.clock?'<p id="mockClock" role="timer" aria-live="off"></p>':''}
    <strong>Questão ${i+1} de ${total}</strong>
    <progress value="${i+1}" max="${total}" aria-label="Posição no simulado"></progress>
    <div id="depthListen"><fieldset><legend>${prompt(q)}</legend>${q.options.map((o,j)=>`<label class="option"><input type="radio" name="mockAnswer" value="${j}" ${s.answers[i]===j?'checked':''}><span>${String.fromCharCode(65+j)}</span>${esc(o)}</label>`).join('')}</fieldset></div>
    <div class="actions">${button('mockFlag',s.marks?.[i]?'Desmarcar revisão':'Marcar para revisar','inline','aria-pressed="'+!!s.marks?.[i]+'"')}${button('mockClear','Limpar escolha','inline')}${button('spellMock','Soletrar '+(q.proposal?'proposta':'opções'),'inline')}</div>
    <details><summary>Rascunho da questão</summary><label>Minhas anotações<textarea rows="4" maxlength="2000" data-note="mock-${rounds().length}-${i}">${esc(getState().notes['mock-'+rounds().length+'-'+i])}</textarea></label></details>
    <div class="spread bottom">${button('mockGo:'+(i-1),'Anterior','btn ghost',i?'':'disabled')}
    ${i+1<total?button('mockGo:'+(i+1),'Próxima '+icon('ArrowRight',17)):button('mockConfirm','Revisar e enviar')}</div></article>
    <aside class="card studybox" aria-label="Navegação do simulado"><h2>Meu progresso</h2>
    <p id="mockCount" role="status">${s.answers.filter(v=>v!==null).length} de ${total} respondidas</p>
    <div class="mockMap">${s.ids.map((_,j)=>button('mockGo:'+j,String(j+1)+(s.marks?.[j]?' ★':''),'cell'+(s.answers[j]!=null?' selected':''),'aria-label="Questão '+(j+1)+(s.marks?.[j]?', revisar':'')+(s.answers[j]!=null?', respondida':', em branco')+'" '+(i===j?'aria-current="step"':''))).join('')}</div>
    ${button('mockConfirm','Revisar envio','btn ghost')}</aside></div>`
 }
 function result(index){
   const s=rounds()[index]
   if(!s?.finished)return hub()
   const b=cal.profiles.get(s.board),{rows,correct,wrong,blank,net}=cal.score(s)
   const before=new Set(rounds().slice(0,index).flatMap(r=>r.ids))
   const families=new Set([...before].map(id=>cal.bank.get(id).family))
   const first=rows.filter(q=>!families.has(q.item.family))
   const scoreLevels=levels.map((_,i)=>{
    const items=rows.filter(r=>r.item.level===i+1)
    return items.length?`<li>L${i+1} · ${items.filter(r=>r.correct).length} de ${items.length} acertos · ${items.filter(r=>r.blank).length} em branco</li>`:''
   }).join('')
   const breakdown=Array.from(new Set(rows.map(r=>r.item.module.slice(0,3)))).map(id=>{
    const part=rows.filter(r=>r.item.module.startsWith(id))
    return `<li>${esc(subjects[id].title)} · ${part.filter(r=>r.correct).length} de ${part.length}</li>`
   }).join('')
   return back('simulados','Meus simulados')+title('Correção · '+roundName(s),s.school+' · '+dt(s.finished)+' · Alvo L'+s.target,voices('Ouvir correções abertas'))+
   `<section class="card prose"><h2>${correct} de ${rows.length} acertos · ${pct(correct,rows.length)}</h2>
   <p>Erros · ${wrong} &nbsp; Em branco · ${blank} &nbsp; Pontuação líquida · ${net} de ${rows.length}</p>
   <p>${rules(b)} ${s.selection?.document?docLink(corpus.find(d=>d.id===s.selection.document)):source(b)}</p>
   ${s.clock?`<p>${clockLabel(s.clock)}</p>`:''}
   <p>Primeiro contato com o assunto em simulados · ${first.length?first.filter(q=>q.correct).length+' de '+first.length+' acertos':'nenhum assunto novo'}. Assuntos já praticados · ${rows.length-first.length}.</p>
   <p>Esta nota orienta seus estudos. Para avançar, faça a avaliação do módulo.</p>
   <details><summary>Acertos por matéria e níveis praticados</summary><ul>${breakdown}</ul><ul>${scoreLevels}</ul></details></section>
   <section class="block" id="depthListen"><h2>Confira seu raciocínio</h2>
   ${rows.map((q,i)=>{
    const {item,correct,blank,choice,options,answer}=q
    const doc=corpus.find(d=>d.id===item.corpusId)
    const alignment=(doc?.mockRequirements||doc?.requirements)?.find(r=>r.id===item.requirementId)
    const why=correct||blank?'':item.distractions?.[item.options.indexOf(q.proposal||options[choice])-1]
    return `<details class="card prose mockReview" ${!correct?'open':''}>
     <summary>Questão ${i+1} · ${correct?'Acerto':blank?'Em branco':'Revisar'} · L${item.level}${before.has(item.id)?' · Repetida':''}</summary>
     <p>${prompt(q)}</p><p><b>Sua escolha</b> · ${blank?'Em branco':esc(options[choice])}</p>
     <p><b>Gabarito</b> · ${esc(options[answer])}${q.proposal?' · '+esc(item.options[0]):''}</p>
     ${why?`<p><strong>Onde a escolha se desvia</strong> · ${esc(why)}</p>`:''}
     ${doc?`<p>Questão autoral · ${esc(doc.title)}. ${docLink(doc)}</p>${alignment?`<p>Assunto do concurso · ${esc(alignment.title)}. ${esc(alignment.locator)}</p>`:''}<p>Exigência de raciocínio · ${esc(item.levelReason)}</p>`:''}
     <div class="worked"><b>Como resolver</b><p>${esc(item.reason)}</p></div>
     <details><summary>Alternativas e anotações</summary><ol type="A">${options.map(o=>{
       const i=item.options.indexOf(o)
       const note=q.proposal?'':i===0?'Resposta correta.':item.distractions?.[i-1]
       return '<li>'+esc(o)+(note?' — '+esc(note):'')+'</li>'
     }).join('')}</ol>
     <p>${esc(getState().notes['mock-'+(Number(index)+1)+'-'+i]||'Sem anotações.')}</p></details>
     <small>${item.id} · Revisão ${item.revision}</small><p>Rever o assunto · ${revisit(item.topicId)}</p>
     ${!active()&&openable(item.module)?link('simulados/'+item.topicId,'Praticar o assunto','btn ghost'):''}</details>`
   }).join('')}</section>${link('simulados','Voltar aos simulados')}`
 }
 function begin(form){
   const settings=params(form)
   const s=cal.make(rounds(),settings,openable,seed)
   const {kind,document,subject,exact}=settings
   if(settings.minutes)s.clock={minutes:settings.minutes,elapsed:0}
   s.selection={kind,document,subject,exact}
   s.marks=s.ids.map(()=>false)
   s.origin=studyOrigin(getState())
   ;(getState().mocks??=[]).push(s)
   save();go('simulado')
 }
 function change(el){
   if(el.closest('#mockForm'))preview($('#mockForm'))
   if(el.name==='matchExample'){
    $('#matchMessage').textContent=el.value==='0'?'Isso mesmo. Compare seu raciocínio com o segundo caso.':'Esse é o caso que você vai resolver a seguir. Compare o que ele pede com os dados usados na resolução acima.'
   }
   if(el.id==='topicReview'){
    ;(getState().topicReview??={})[el.dataset.topic]=Number(el.value)
    save();notify('Autoavaliação registrada.')
   }
   if(el.name==='mockAnswer'){
    const s=active()
    s.answers[s.pos]=Number(el.value);save()
    $('#mockCount').textContent=s.answers.filter(v=>v!==null).length+' de '+s.ids.length+' respondidas'
    const cell=$('.mockMap [aria-current]')
    cell.classList.add('selected');cell.setAttribute('aria-label','Questão '+(s.pos+1)+(s.marks?.[s.pos]?', revisar':'')+', respondida')
   }
 }
 function action(key,id,read){
   const s=active()
   if(!s)return
   if(key==='mockFlag'){
    s.marks??=s.ids.map(()=>false)
    s.marks[s.pos]=!s.marks[s.pos]
    save();render(true);$('[data-do=mockFlag]').focus()
   }
   if(key==='mockGo'&&s.ids[Number(id)]){s.pos=Number(id);save();render()}
   if(key==='mockClear'){s.answers[s.pos]=null;save();render()}
   if(key==='spellMock')read(cal.question(s.board,s.seed,s.ids[s.pos]))
   if(key==='mockConfirm'){
    const blanks=s.answers.flatMap((v,i)=>v===null?[i+1]:[])
    const flags=(s.marks||[]).flatMap((v,i)=>v?[i+1]:[])
    pop('Enviar o simulado?',`${flags.length?'<p>Marcadas para revisar · '+flags.join(', ')+'</p>':''}<p>${blanks.length?'Em branco · '+blanks.join(', ')+'. Essas questões valem zero.':'Todas as questões foram respondidas.'}</p>
     <p>Depois de enviar, você poderá consultar o gabarito. As respostas enviadas não poderão ser alteradas.</p>
     <div class="actions">${button('close','Voltar','btn ghost')}${button('mockSend','Enviar e corrigir')}</div>`)
   }
   if(key==='mockSend'){
    stopClock()
    s.finished=Math.max(s.started,Date.now());save()
    go('balanco/'+(rounds().length-1))
   }
 }
 function clockLabel({elapsed,minutes}){
   const secs=Math.floor(elapsed/1000)
   return 'Tempo de estudo · '+Math.floor(secs/60)+' min '+secs%60+' s · meta de '+minutes+' min'+(secs>=minutes*60?' atingida. Continue no seu ritmo.':'')
 }
 let stopClock=()=>{}
 function bind(){
   stopClock()
   if($('#mockForm'))preview($('#mockForm'))
   const element=$('#mockClock'),s=active()
   if(!element||!s?.clock)return
   let last=document.hidden?null:performance.now()
   let saved=s.clock.elapsed
   function tick(){
     const now=performance.now()
     if(last!==null)s.clock.elapsed+=Math.max(0,Math.round(now-last))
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
     document.removeEventListener('visibilitychange',visibility)
     window.removeEventListener('pagehide',pause)
     window.removeEventListener('pageshow',visibility)
     if(s===active())pause()
     stopClock=()=>{}
   }
 }
 return {validate,links,topic,hub,running,result,tracking,action,begin,change,bind}
}
