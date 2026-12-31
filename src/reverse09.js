// Banco formativo separado. Este módulo não recebe as chaves de prova ou funções de aprovação.
const questionsFor=(u,c)=>c.variant?u.variants[c.variant-1].questions:u.questions
const phases=['first','reason','learn','apply','explain','write','done']
const modes=['simples','passos','exemplo']
const issues=['Prefiro não indicar','Entender a pergunta','Lembrar a regra','Organizar os dados','Calcular','Distinguir alternativas','Entender uma palavra','Reconhecer o conceito','Interpretar o texto','Identificar uma exceção','Manter a atenção','Responder por palpite']
const emptyAnswer=()=>({pick:null,submitted:false,help:false,notes:'',confidence:0})
const available=u=>u?.questions?.length===2&&u.questions.every(q=>!q.void&&!q.retired)
const current=u=>u?.questions?.[0]?.id===u.topic+'.R092.A'
const moduleOf=u=>u.topic.slice(0,7)
const own=(o,k)=>!!o&&typeof k==='string'&&Object.hasOwn(o,k)
const integer=(v,min,max)=>Number.isSafeInteger(v)&&v>=min&&v<=max
const date=v=>integer(v,0,8640000000000000)
const dictionary=v=>!!v&&typeof v==='object'&&!Array.isArray(v)
const text=(s,n)=>typeof s==='string'&&s.length<=n
export function newCycle(u,now=Date.now()){
 if(!available(u))throw Error('Esta habilidade aguarda outro par de questões.')
 return {id:u.id,topic:u.topic,edition:1,...(current(u)?{keyVersion:2}:{}),phase:'first',started:now,updated:now,view:'simples',
    first:emptyAnswer(),apply:emptyAnswer(),issue:0,recall:'',draft:'',checks:[],due:0}
}
export function reverseKey(c,side){
 return c.topic+(c.variant?'.R091.V'+c.variant+'.':c.keyVersion===2||current(c)?'.R092.':'.R09.')+(side==='apply'?'B':'A')
}
export function reverseStep(c,u,action,now=Date.now()){
 if(!available(u)||c.id!==u.id||c.topic!==u.topic||c.edition!==1)throw Error('Unidade indisponível.')
 const phase=c.phase
 if(['first','apply'].includes(phase)&&['confirm','skip','study'].includes(action)){
   const record=c[phase]
   if(record.submitted)throw Error('Resposta já registrada.')
   if(action==='confirm'&&!integer(record.pick,0,questionsFor(u,c)[phase==='first'?0:1].options.length-1))throw Error('Escolha uma opção ou use “Não sei ainda”.')
   if(action!=='confirm')record.pick=null
   if(action==='study')record.help=true
   record.submitted=true
   record.at=now
   c.phase=phase==='first'?'reason':'explain'
 }else if(phase==='reason'&&action==='learn')c.phase='learn'
 else if(['learn','reason'].includes(phase)&&action==='apply')c.phase='apply'
 else if(phase==='explain'&&action==='finish')c.phase=u.writing?'write':'done'
 else if(phase==='write'&&action==='finish'&&c.draft.trim())c.phase='done'
 else throw Error('Revise esta etapa antes de continuar.')
 c.updated=now
 if(c.phase==='done')c.completed=now
}
export function reverseEvidence(c,u,side){
 const a=c[side]
 if(!a.submitted)return 'Em andamento'
 if(a.pick===null)return a.help?'Solução consultada':'Ainda não sabia'
 if(a.pick!==questionsFor(u,c)[side==='first'?0:1].answer)return 'Rever a escolha'
 return a.help?'Acerto com ajuda':'Acerto sem dica'
}
export function validateReverse(state,bank){
 const r=state.reverse
 if(r===undefined)return
 const check=v=>{if(!v)throw Error('Os dados de estudo reverso não conferem. Preserve a cópia e confira a edição.')}
 const known=k=>own(bank,k)
 check(dictionary(r)&&r.version===1&&dictionary(r.cycles)&&Array.isArray(r.log)&&r.log.length<=300)
 check((r.last===null||own(r.cycles,r.last))&&Array.isArray(r.saved)&&r.saved.every(known)&&new Set(r.saved).size===r.saved.length)
 check(Array.isArray(r.queue)&&r.queue.length<=10&&r.queue.every(known)&&new Set(r.queue).size===r.queue.length)
 check(r.minutes===undefined||[0,5,10,20,30].includes(r.minutes))
 check(r.archive===undefined||(Array.isArray(r.archive)&&r.archive.every(c=>c?.phase==='done')))
 for(const [id,c] of [...Object.entries(r.cycles),...(r.archive||[]).map(c=>[c?.id,c])]){
   const u=bank[id]
   check(known(id)&&dictionary(c)&&c.id===id&&c.topic===u.topic&&c.edition===1&&phases.includes(c.phase)&&modes.includes(c.view))
   check(current(u)?c.keyVersion===2:c.keyVersion===undefined)
   check((c.variant===undefined||integer(c.variant,0,u.variants?.length||0))&&(c.repeat===undefined||typeof c.repeat==='boolean'))
   check(c.completed===undefined||date(c.completed))
   check(c.drafts===undefined||(u.writing&&Array.isArray(c.drafts)&&c.drafts.every(t=>text(t,3000))))
   check(date(c.updated)&&date(c.started)&&date(c.due)&&integer(c.issue,0,issues.length-1)&&text(c.recall,800)&&text(c.draft,3000))
   check((u.writing||(!c.draft&&c.phase!=='write'))&&Array.isArray(c.checks)&&new Set(c.checks).size===c.checks.length&&c.checks.every(i=>integer(i,0,(u.writing?.criteria.length||0)-1)))
   for(const side of ['first','apply']){
     const a=c[side],i=side==='first'?0:1
     check(dictionary(a)&&typeof a.help==='boolean'&&text(a.notes,2000)&&integer(a.confidence,0,2))
     check(a.at===undefined||a.submitted&&date(a.at))
     check(a.pick===null||integer(a.pick,0,questionsFor(u,c)[i].options.length-1))
     check(a.submitted===(phases.indexOf(c.phase)>(i?3:0)))
   }
 }
 for(const row of r.log){
   check(dictionary(row)&&known(row.id)&&date(row.at)&&integer(row.issue,0,issues.length-1))
   for(const k of ['first','apply'])check(text(row[k],45))
 }
}
export function reverseQueue(units,count,minutes=0){
 const selected=[]
 let left=minutes||Infinity
 for(const u of units){
   const cost=u.writing?10:5
   if(!available(u)||selected.includes(u.id)||cost>left)continue
   if(selected.length>=Math.min(count,10))break
   selected.push(u.id)
   left-=cost
 }
 return selected
}
export function reverseUI({visual,bank,depthData={},getState,esc,link,back,button,title,icon,subjects,byId,render,go,save,notify,scope,errors,dt,reader}){
 const $=s=>document.querySelector(s)
 const units=Object.values(bank)
 const topics=new Map(units.map(u=>[u.topic,u]))
 const find=id=>own(bank,id)?bank[id]:topics.get(id)
 const canonical=id=>find(id)?.id||id
 const related=u=>units.filter(other=>moduleOf(other)===moduleOf(u)&&other.id!==u.id)
 const detail=u=>depthData[u.topic]
 function more(u){
   const list=related(u)
   return list.length?`<details class="rvRelated"><summary>Outras habilidades deste módulo · ${list.length}</summary>${list.map(t=>'<p>'+link(route(t.id),esc(t.title),'inline')+'</p>').join('')}</details>`:''
 }
 function example2(u){
   const sample=detail(u)?.examples?.find(x=>x[0]!==u.example)
   return sample?`<h3>Outro contexto</h3><p>${esc(sample[0])}</p><p>${esc(sample[1])}</p>`:''
 }
 const data=()=>getState().reverse??={version:1,cycles:{},last:null,saved:[],queue:[],log:[]}
 const name=u=>subjects[u.id.slice(0,3)].title
 const access=id=>!!find(id)
 const fold=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()
 const choice=(action,label,cls='btn ghost',attrs='')=>`<button type="button" class="${cls}" data-r09="${action}" ${attrs}>${label}</button>`
 const route=id=>'reverso/'+id
 const label=c=>({first:'Questão inicial',reason:'Entender a resposta',learn:'Estudar o conceito',apply:'Outro caso',explain:'Conferir a aplicação',write:'Escrever',done:'Revisar'})[c.phase]
 function shortcut(id,cls='inline'){
   const u=find(id)||(id.length===7&&units.find(u=>u.id.slice(0,3)===id.slice(0,3)))
   return !u?'':link(route(u.id),u.id===canonical(id)?'Estudo reverso · '+esc(u.title):'Outro tema da matéria · '+esc(u.title),cls)
 }
 function home(){
   const r=getState().reverse,c=r?.cycles[r.last]
   const due=Object.values(r?.cycles||{}).filter(x=>x.due&&x.due<=Date.now()).length
   return `<div class="journey09">${[
     ['materias','LibraryBig','Aulas','Buscar um assunto'],
     [c&&c.phase!=='done'?route(c.id):'reverso','BookOpenCheck','Estudo reverso',c&&c.phase!=='done'?label(c)+' · '+bank[c.id].title:due?due+' para revisar':'Começar por uma questão'],
     ['simulados','Target','Simulados','Escolher uma sessão'],
     ['tribunais','FileText','Tribunais','Explorar editais e casos']
   ].map(([to,ic,h,t])=>link(to,icon(ic,22)+'<span><b>'+h+'</b><small>'+esc(t)+'</small></span>','card entry09')).join('')}</div>`
 }
 const sources=u=>(u.sources||[]).filter(x=>typeof x==='string'&&x.startsWith('https://')).map((url,i)=>`<p><a class="inline" href="${esc(url)}" target="_blank" rel="noreferrer">Fonte ${i+1} (abre em outra aba)</a></p>`).join('')
 const steps=u=>'<ol class="rvSteps">'+u.steps.map(step=>'<li>'+esc(step)+'</li>').join('')+'</ol>'
 function lesson(id){
   if(!access(id))return ''
   const u=find(id)
   return `<details class="rvLesson"><summary>Entender por outro caminho · ${esc(u.title)}</summary>
   <p>${esc(u.concept)}</p>${steps(u)}
   <details><summary>Um exemplo resolvido</summary><p>${esc(u.example)}</p></details>
   <details><summary>Onde a questão pode confundir</summary><p>${esc(u.trap)}</p><p><strong>Pista para lembrar</strong> · ${esc(u.tip)}</p>${sources(u)}</details>
   <div class="actions">${link(route(u.id),'Testar este conceito')+button('settings','Ajustar leitura','inline')}</div>${more(u)}</details>`
 }
 const filters={q:'',group:'all',level:'',count:'3',minutes:'0'}
 function library(id){
   const r=data(),waiting=r.cycles[r.last],requested=own(byId,id)?byId[id]:own(depthData,id)?byId[id.slice(0,7)]:null
   if(r.minutes!==undefined)filters.minutes=String(r.minutes)
   if(requested){filters.q=subjects[requested.discipline].title;filters.group='all'}
   const queue=r.queue.filter(i=>r.cycles[i]?.phase!=='done')
   return title('Estudo reverso','Primeiro a questão. Depois, uma explicação e outro caso para testar a ideia.',button('settings',icon('Type',18)+'Ajustar esta tela','btn ghost'))+
   `<section class="rvHead card"><div><h2>${waiting&&waiting.phase!=='done'?'Continue no seu ritmo':'Por onde começar?'}</h2>
   ${waiting&&waiting.phase!=='done'?'<p>'+esc(bank[r.last].title)+' · '+label(waiting)+'</p>'+link(route(r.last),'Retomar estudo'):'<p>Escolha uma habilidade ou monte uma fila. Você pode pausar a qualquer momento. A prática não concede domínio.</p>'}
   ${queue.length?'<p>'+queue.length+' temas na fila. '+link(route(queue[0]),'Abrir o próximo','inline')+'</p>':''}</div>
   <div class="rvPath"><b>1. Tentar</b><span>2. Entender</span><span>3. Aplicar</span></div></section>
   ${requested?'<p class="callout">Ainda não há um par próprio para '+esc(requested.title)+'. Confira o tema disponível nessa matéria ou '+link(own(depthData,id)?'topico/'+id:'aula/'+id,'abra a aula exata','inline')+'.</p>':''}
   <section class="card rvFind"><h2>Encontre uma habilidade</h2>
   <div class="rvFilters"><label>Pesquisar matéria ou conceito<input type="search" id="rvQuery" value="${esc(filters.q)}" placeholder="Ex. porcentagem"></label>
   <label>Mostrar<select id="rvFilter">${Object.entries({all:'Todas as matérias',due:'Revisões marcadas',errors:'Dificuldades',scope:'No meu edital',saved:'Favoritos',fresh:'Ainda não vistos'}).map(([v,t])=>`<option value="${v}" ${filters.group===v?'selected':''}>${t}</option>`).join('')}</select></label></div>
   <div class="actions"><label>Tempo disponível<select id="rvMinutes">${[0,5,10,20,30].map(v=>'<option value="'+v+'" '+(String(v)===filters.minutes?'selected':'')+'>'+(v?v+' min':'Sem estimativa')+'</option>').join('')}</select></label>
   <label>Nível do par<select id="rvLevel">${['','1','2','3','4','5','6','7','legacy'].map(v=>'<option value="'+v+'" '+(v===filters.level?'selected':'')+'>'+(v==='legacy'?'Sem nível registrado':v?'L'+v:'Todos')+'</option>').join('')}</select></label><label>Temas na fila<select id="rvCount">${['1','3','5','10'].map(n=>`<option ${filters.count===n?'selected':''}>${n}</option>`).join('')}</select></label>${choice('queue','Montar minha fila','btn')}${choice('clear','Limpar filtros','inline')}</div>
   <p class="sub">Cada tema traz duas questões. Reserve cerca de 5 minutos por tema ou 10 quando houver escrita. A estimativa limita apenas a sugestão de fila. Não há cronômetro. Primeiro vêm as revisões vencidas, depois as dificuldades e os temas novos.</p>
   <p id="rvStatus" role="status"></p><div id="rvList"></div></section>${history()}`
 }
 function difficulty(c,u){
   return !!c&&['first','apply'].some((k,i)=>c[k].submitted&&(c[k].help||c[k].confidence===2||c[k].pick!==questionsFor(u,c)[i].answer))
 }
 function filtered(){
   const r=data(),set=scope(),missed=new Set(errors()),now=Date.now()
   const priority=u=>{
     const c=r.cycles[u.id]
     return c?.due&&c.due<=now?0:missed.has(moduleOf(u))||difficulty(c,u)?1:!c?2:c.phase==='done'?4:3
   }
   const tokens=fold(filters.q).trim().split(/\s+/)
   return units.filter(u=>{
     const c=r.cycles[u.id],hay=fold([u.id,name(u),u.title,u.concept,u.topic,byId[moduleOf(u)].title,detail(u)?.goal].join(' '))
     if(filters.level&&!questionsFor(u,c||{}).some(q=>String(q.level||'legacy')===filters.level))return false
     return tokens.every(t=>hay.includes(t))&&({all:true,errors:missed.has(moduleOf(u))||difficulty(c,u),due:!!c?.due,
       saved:r.saved.includes(u.id),scope:!!set?.has(u.topic),fresh:!c})[filters.group]
   }).sort((a,b)=>priority(a)-priority(b)||a.id.localeCompare(b.id))
 }
 function refresh(){
   const result=filtered(),r=data()
   $('#rvStatus').textContent=result.length+' de '+units.length+' habilidades disponíveis. '+(Object.keys(depthData).length?'Cobertura de '+topics.size+' entre '+Object.keys(depthData).length+' tópicos do catálogo. ':'')+(result.length?'Cada par trabalha o mesmo objetivo.':filters.group==='scope'?'Confira se há um edital ativo com temas disponíveis.':'Altere a busca ou limpe os filtros.')
   $('#rvList').innerHTML=result.map(u=>{
     const c=r.cycles[u.id]
     return link(route(u.id),`<span class="grow"><b>${esc(u.title)}</b><small>${esc(name(u))} · ${u.topic}${r.saved.includes(u.id)?' · Favorito':''}</small></span><small>${u.questions.map(q=>q.level?'L'+q.level:'').filter(Boolean).join(' → ')} · ${u.writing?'10':'5'} min<br>${c?label(c):'Começar'}${c?.due?' · '+dt(c.due):''}</small>${icon('ChevronRight',16)}`,'row')
   }).join('')||link('editais','Meus editais','inline')
 }
 function history(){
   const r=getState().reverse
   const cycles=Object.values(r?.cycles||{}).filter(c=>c.first.submitted).sort((a,b)=>b.updated-a.updated)
   if(!cycles.length&&!r?.archive?.length&&!r?.log?.length)return ''
   const row=(u,first,second,at,issue)=>`<li>${link(route(u.id),esc(u.title),'inline')} · ${dt(at)}<br>${esc(first)} → ${esc(second)}${issue?' · '+esc(issues[issue]):''}</li>`
   return `<section class="card prose rvRecap"><h2>Meu estudo reverso</h2><p>Este registro de prática fica separado das aprovações.</p>
   <ul>${cycles.slice(0,5).map(c=>row(bank[c.id],reverseEvidence(c,bank[c.id],'first'),reverseEvidence(c,bank[c.id],'apply'),c.updated,c.issue)).join('')}</ul>
   ${cycles.length>5?'<details><summary>Mais rodadas registradas · '+(cycles.length-5)+'</summary><ul>'+cycles.slice(5).map(c=>row(bank[c.id],reverseEvidence(c,bank[c.id],'first'),reverseEvidence(c,bank[c.id],'apply'),c.updated,c.issue)).join('')+'</ul></details>':''}
   ${r.archive?.length?'<details><summary>Rodadas guardadas · '+r.archive.length+'</summary>'+r.archive.slice().reverse().map(c=>`<details><summary>${esc(bank[c.id].title)} · ${dt(c.completed||c.updated)} · Par ${1+(c.variant||0)}</summary>
   ${['first','apply'].map((side,i)=>`<p>${esc(questionsFor(bank[c.id],c)[i].prompt)}</p><p>Resposta · ${esc(questionsFor(bank[c.id],c)[i].options[c[side].pick]??'Em branco')} · ${reverseEvidence(c,bank[c.id],side)}</p><p>${esc(c[side].notes)}</p>`).join('')}
   ${[c.recall,...(c.drafts||[]),c.draft].filter(Boolean).map(t=>'<p class="preserve">'+esc(t)+'</p>').join('')}</details>`).join('')+'</details>':''}
   ${r.log.length?'<details><summary>Ciclos anteriores · últimos '+r.log.length+'</summary><ul>'+r.log.slice().reverse().map(x=>row(bank[x.id],x.first,x.apply,x.at,x.issue)).join('')+'</ul></details>':''}
   ${link('reverso','Consultar todas as habilidades','inline')}</section>`
 }
 function ask(c,u,side){
   const q=questionsFor(u,c)[side==='first'?0:1],a=c[side]
   return `<h2>${side==='first'?'Tente com o que já sabe':'Aplique a ideia em outro caso'}</h2>
   <fieldset><legend>${esc(q.prompt)}</legend>
   ${q.options.map((o,i)=>`<label class="option"><input name="rvOption" type="radio" value="${i}" ${a.pick===i?'checked':''}><span>${String.fromCharCode(65+i)}</span>${esc(o)}</label>`).join('')}</fieldset>
   <div class="actions">${choice('confirm','Responder','btn')}${choice('skip','Não sei ainda','btn ghost')}${choice('hint','Uma pista','inline')}</div>
   ${a.help?'<p class="callout" id="rvHint" tabindex="-1">'+esc(u.tip)+' Esta resposta fica registrada como prática com ajuda.</p>':''}
   <details ${a.notes?'open':''}><summary>Rascunho e confiança</summary>
   <label>Minhas anotações<textarea maxlength="2000" id="rvNotes">${esc(a.notes)}</textarea></label>
   <label>Como estou me sentindo nesta questão?<select id="rvConfidence">${['Prefiro não indicar','Tenho segurança','Estou em dúvida'].map((t,i)=>`<option value="${i}" ${a.confidence===i?'selected':''}>${t}</option>`).join('')}</select></label></details>
   ${choice('study','Quero entender antes · revelar a solução','inline')}
   <p class="sub">“Não sei ainda” também abre a explicação. Você pode parar e voltar à mesma questão.</p>`
 }
 function correction(c,u,side){
   const q=questionsFor(u,c)[side==='first'?0:1],a=c[side]
   return `<h2>${reverseEvidence(c,u,side)}</h2><p>${esc(q.prompt)}</p>
    ${a.pick!==null?'<p><b>Sua escolha</b> · '+esc(q.options[a.pick])+'</p>':''}
    ${a.pick!==null&&a.pick!==q.answer?'<p>'+esc(q.why[a.pick])+'</p>':''}
    <div class="callout sage"><strong>Resposta · ${esc(q.options[q.answer])}</strong><p>${esc(q.why[q.answer])}</p></div>
    <p><b>O que a questão avalia</b> · ${esc(detail(u)?.goal||u.title)}</p>
    <details class="rvWhy" ${current(u)&&!getState().profile.quietScreen?'open':''}><summary>Comparar todas as opções</summary><ol type="A">${q.options.map((opt,i)=>`<li><b>${esc(opt)}</b> · ${i===q.answer?'Correta':'Incorreta'}${i===a.pick?' · sua escolha':''}<p>${esc(q.why[i])}</p></li>`).join('')}</ol></details>
    <details><summary>Ver o caminho em etapas</summary>${steps(u)}<p>${esc(u.example)}</p></details>
    ${visual?.disclosure(u.topic)||''}${link('apostila/'+u.topic+'/reverso','Abrir teoria na apostila','inline')} ${link('guia/'+u.topic,'Rever o fundamento desta questão','inline')}
    ${a.notes?'<details><summary>Reler meu raciocínio</summary><p class="preserve">'+esc(a.notes)+'</p></details>':''}`
 }
 function learn(c,u){
   return `<h2>${esc(u.title)}</h2>
    <p>${esc(u.concept)}</p>
    <div class="actions rvModes">${modes.map((v,i)=>choice('view-'+v,['Ideia central','Por etapas','Outro exemplo'][i],'btn ghost','aria-pressed="'+(c.view===v)+'"')).join('')}</div>
    <div class="worked" id="rvExplanation">${c.view==='simples'?'<strong>Uma pista para lembrar</strong><p>'+esc(u.tip)+'</p>':c.view==='passos'?steps(u):'<strong>Exemplo resolvido</strong><p>'+esc(u.example)+'</p>'+example2(u)}</div>
    <details><summary>Onde posso me confundir?</summary><p>${esc(u.trap)}</p></details>
    <p>${scope()?.has(u.topic)?'Este tópico faz parte do seu recorte ativo. ':''}${link('guia/'+u.topic,'Ler o guia desta habilidade','inline')} · ${link('apostila/'+u.topic+'/reverso','Estudar na apostila','inline')}</p>
    ${sources(u)}<label>Como você explicaria essa ideia sem olhar o exemplo? (opcional)<textarea id="rvRecall" maxlength="800" rows="2">${esc(c.recall)}</textarea></label>
    <div class="actions">${choice('apply','Testar em outro caso','btn')}${link('topico/'+u.topic,'Aprofundar na aula','inline')}</div>`
 }
 function writing(c,u){
   const task=u.writing
   return `<h2>Agora escreva um trecho</h2><p>${esc(task.task)}</p>
    <label>Meu texto<textarea id="rvDraft" rows="7" maxlength="3000">${esc(c.draft)}</textarea></label>
    <fieldset><legend>O que já consigo identificar no meu texto?</legend>${task.criteria.map((x,i)=>`<label class="check"><input type="checkbox" name="rvCriterion" value="${i}" ${c.checks.includes(i)?'checked':''}>${esc(x)}</label>`).join('')}</fieldset>
    <p>Após concluir, compare com um exemplo e reescreva. A revisão é sua, sem pontuação automática.</p>${choice('finish','Concluir e comparar','btn')}`
 }
 function stage(c,u){
   if(c.phase==='first'||c.phase==='apply')return ask(c,u,c.phase)
   if(c.phase==='learn')return learn(c,u)
   if(c.phase==='write')return writing(c,u)
   if(c.phase==='reason'||c.phase==='explain'){
     const initial=c.phase==='reason'
     return correction(c,u,initial?'first':'apply')+
       `<p><b>Conceito em jogo</b> · ${esc(u.concept)}</p>
       <div class="actions">${initial?choice('learn','Estudar o conceito','btn')+choice('apply','Já entendi · testar outro caso','inline'):choice('finish',u.writing?'Escrever com esta ideia':'Ver meu resumo','btn')}</div>
       <label>O que merece mais atenção? (opcional)<select id="rvIssue">${issues.map((x,i)=>`<option value="${i}" ${i===c.issue?'selected':''}>${x}</option>`).join('')}</select></label>`
   }
   const independent=!c.repeat&&c.apply.pick!==null&&!c.apply.help
   const outcome=c.repeat?'Esta é uma repetição do mesmo par. Use-a para lembrar, sem tratá-la como um caso novo.':
     c.apply.help?'A pista apoiou a segunda etapa. Tente explicar o passo decisivo sem olhar a resposta.':
     c.apply.pick===null?'O segundo caso ficou em branco. A solução segue disponível para estudo.':
     c.apply.pick===questionsFor(u,c)[1].answer?'Você acertou o segundo caso sem pedir pista. Uma única aplicação não prova retenção em outro dia.':
     'A segunda situação ainda trouxe uma dificuldade. Confira um exemplo antes de marcar a revisão.'
   const next=data().queue.find(id=>data().cycles[id]?.phase!=='done')
   return `<h2>O que mudou nesta rodada?</h2>
    <ol>${['first','apply'].map((side,i)=>`<li><b>${i?'Outro caso':'Questão inicial'}</b> · ${reverseEvidence(c,u,side)}<details><summary>Ver correção</summary>${correction(c,u,side)}</details></li>`).join('')}</ol>
    ${u.writing?`<h3>Compare os textos</h3><p class="preserve">${esc(c.draft)}</p><p>${esc(u.writing.model)}</p><p>${c.checks.length} de ${u.writing.criteria.length} pontos identificados por você.</p>${choice('rewrite','Reescrever meu texto','inline')}`:''}
    <p>${difficulty(c,u)?'Releia o ponto de atenção antes da próxima revisão. '+esc(u.trap):'Explique o raciocínio com suas palavras e retome em outro dia.'}</p>
    <div class="worked"><h3>Como foi a aplicação?</h3><p>${outcome}</p>
    ${!independent||difficulty(c,u)?'<details><summary>Retomar em passos menores</summary>'+steps(u)+example2(u)+'</details>':''}
    <p>${link('guia/'+u.topic,'Abrir o guia do tópico','inline')} · ${link('flashcards/'+u.topic,'Praticar nos cartões','inline')}</p></div>
    ${c.recall?'<p><b>Minha explicação</b> · '+esc(c.recall)+'</p>':''}
    ${next?link(route(next),'Próximo tema · '+esc(bank[next].title)):link('reverso','Escolher outra habilidade')}
    <div class="actions">${u.writing?link('texto/'+moduleOf(u),'Oficina de escrita','inline'):button('exam:'+moduleOf(u),'Fazer a prova de domínio','inline')}${link('aula/'+moduleOf(u),'Rever a aula','inline')}</div>
    ${(c.variant||0)<(u.variants?.length||0)?choice('alternative','Resolver outro par inédito','btn'):'<p>Você chegou ao último par deste tema. Escolha outra habilidade para ver perguntas novas.</p>'}
    ${c.drafts?.length?'<details><summary>Versões do meu texto</summary>'+c.drafts.map(t=>'<p class="preserve">'+esc(t)+'</p>').join('')+'</details>':''}
    <details><summary>Repetir o par de questões</summary><p>As questões serão as mesmas. Suas respostas e seus rascunhos ficam guardados no histórico local.</p>${choice('restart','Confirmar repetição')}</details>`
 }
 function page(id){
   id=canonical(id)
   if(!access(id))return library(id)
   const r=data(),u=bank[id]
   if(!available(u))return title('Par em revisão','Os itens suspensos não serão usados.')+link('aula/'+moduleOf(u),'Estudar pela aula')
   if(!own(r.cycles,id)){
     const cycle=newCycle(u)
     cycle.view=({visual:'passos',guided:'simples',direct:'simples'})[getState().profile.explanation]||'simples'
     r.cycles[id]=cycle
   }
   const c=r.cycles[id]
   r.last=id
   save()
   const n=['first','reason'].includes(c.phase)?1:c.phase==='learn'?2:3
   return back('reverso','Estudo reverso')+title(u.title,name(u)+' · '+u.topic,
     button('settings',icon('Type',18)+'Ajustar esta tela','btn ghost'))+
   `<div class="rvLayout"><section class="card prose rvSession"><div class="spread"><small>Prática sem nota · ${label(c)}${c.repeat?" · Repetição":c.variant?" · Par "+(1+c.variant):""}</small>${choice('read',icon('Volume2',18)+'Ouvir','inline')}</div>
     <ol class="rvTrack" aria-label="Etapas do estudo">${['Tentar','Entender','Aplicar'].map((s,i)=>`<li ${i+1===n?'aria-current="step"':''}>${i+1}. ${s}</li>`).join('')}</ol>
     <div id="rvContent">${stage(c,u)}</div>
     <div class="actions rvFooter">${link('reverso','Pausar e sair','inline')}${choice('favorite',r.saved.includes(id)?'Remover dos favoritos':'Guardar nos favoritos','inline')}</div>
   </section>
   <aside class="card rvAside"><h2>Próxima revisão</h2>
    <p>${c.due?'Você marcou uma revisão para '+dt(c.due)+'.':'Escolha quando retomar. Sem prazo obrigatório.'}</p>
    <div class="actions">${choice('tomorrow','Amanhã','btn ghost')}${choice('in3','Em 3 dias','btn ghost')}${choice('week','Em 7 dias','btn ghost')}${[14,30,60].map(n=>choice('in'+n,'Em '+n+' dias','btn ghost')).join('')}${c.due?choice('remove','Desmarcar','inline'):''}</div>
    ${c.phase==='done'?'<p>Sugestão de intervalo · '+(difficulty(c,u)?'amanhã, para rever o que trouxe dificuldade.':'em sete dias, para tentar lembrar depois de uma pausa.')+' Você decide quando voltar.</p>':''}
    <p>Suas respostas ficam neste dispositivo. Esta prática não concede domínio.</p>
    ${link('guia/'+u.topic,'Guia da habilidade','inline')}<br>${link('aula/'+moduleOf(u),'Abrir a aula','inline')}<br>${link('topico/'+u.topic,'Aprofundar o tópico','inline')}<br>${link('flashcards/'+u.topic,'Revisar com cartões','inline')}<br>${link('erros','Caderno de erros','inline')}${more(u)}</aside></div>`
 }
 function bind(id){
   id=canonical(id)
   if($('#rvQuery')){
     $('#rvQuery').oninput=e=>{filters.q=e.target.value;refresh()}
     $('#rvLevel').onchange=e=>{filters.level=e.target.value;refresh()}
     $('#rvFilter').onchange=e=>{filters.group=e.target.value;refresh()}
     $('#rvMinutes').onchange=e=>{filters.minutes=e.target.value;data().minutes=Number(filters.minutes);save()}
     $('#rvCount').onchange=e=>{filters.count=e.target.value}
     refresh()
   }
   const r=data(),c=r.cycles[id],u=bank[id]
   if($('#rvContent')){
     const a=c[c.phase]
     for(const input of document.querySelectorAll('[name=rvOption]'))input.onchange=()=>{a.pick=Number(input.value);save()}
     for(const [sel,obj,k] of [['rvNotes',a,'notes'],['rvRecall',c,'recall'],['rvDraft',c,'draft']]){
       const el=$('#'+sel)
       if(el)el.oninput=()=>{obj[k]=el.value;save()}
     }
     if($('#rvConfidence'))$('#rvConfidence').onchange=e=>{a.confidence=Number(e.target.value);save()}
     if($('#rvIssue'))$('#rvIssue').onchange=e=>{c.issue=Number(e.target.value);save()}
     for(const input of document.querySelectorAll('[name=rvCriterion]'))input.onchange=()=>{
       c.checks=[...document.querySelectorAll('[name=rvCriterion]:checked')].map(x=>Number(x.value));save()
     }
   }
   for(const el of document.querySelectorAll('[data-r09]'))el.onclick=()=>{
     const k=el.dataset.r09
     try{
       if(k==='clear'){filters.q='';filters.group='all';filters.level='';filters.minutes='0';r.minutes=0;save();render(true);return}
       if(k==='queue'){
         const all=filtered().filter(x=>available(x)&&r.cycles[x.id]?.phase!=='done')
         if(!all.length){notify('Sem pares novos ou em curso neste recorte. Escolha outro filtro ou reveja uma rodada.');return}
         const proposed=reverseQueue(all,Number(filters.count),Number(filters.minutes))
         if(!proposed.length)return notify('O primeiro par inclui escrita. Reserve cerca de 10 minutos ou abra-o diretamente no seu ritmo.')
         r.queue=proposed
         save()
         notify('Fila com '+r.queue.length+' temas disponíveis de '+filters.count+' solicitados.')
         go(route(r.queue[0]));return
       }
       if(k==='read'){reader.play(el,$('#rvContent').innerText,getState().profile.rate||1);return}
       let keep=true
       if(k==='favorite')r.saved=r.saved.includes(id)?r.saved.filter(x=>x!==id):[...r.saved,id]
       else if(k==='hint')c[c.phase].help=true
       else if(k.startsWith('view-'))c.view=k.slice(5)
       else if(['tomorrow','week','remove','in3','in14','in30','in60'].includes(k)){
         const d=new Date();d.setDate(d.getDate()+(k==='week'?7:k.startsWith('in')?Number(k.slice(2)):1));d.setHours(0,0,0,0)
         c.due=k==='remove'?0:+d
         notify(c.due?'Revisão marcada para '+dt(c.due)+'.':'Revisão desmarcada.')
        }else if(k==='restart'||k==='alternative'){
         const variant=(c.variant||0)+(k==='alternative'?1:0)
         if(c.phase!=='done'||variant>(u.variants?.length||0))throw Error('O par ainda não está disponível.')
         ;(r.archive??=[]).push(c)
         r.cycles[id]={...newCycle(u),variant,repeat:k==='restart'}
         keep=false
       }else if(k==='rewrite'){(c.drafts??=[]).push(c.draft);c.phase='write';keep=false}
       else {reverseStep(c,u,k);keep=false}
       save();render(keep)
       if(keep){
         const target=k==='hint'?$('#rvHint'):$('[data-r09="'+k+'"]')||$('[data-r09="tomorrow"]')
         target?.focus()
       }
     }catch(err){notify(err.message)}
   }
 }
 return {page,bind,home,lesson,shortcut,history,access}
}
