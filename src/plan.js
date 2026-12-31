// Navegação e planejamento. Nenhuma destas ações grava uma nota ou libera uma prova.
export function focusUI({maps094={},mappingTools,bindMapping,filterDocuments,catalog,corpus,depthData,model,latestFocus,focusList,coverageOf,planFor,mappingLabels,safeReference,
  getState,getReview,formModules,subjects,byId,content,blueprints,plans,studyModes,studyMode,mastery,day,uid,
  title,link,row,badge,button,back,dt,pct,esc,icon,go,render,save,notify,download}){
 const $=s=>document.querySelector(s)
 const current=()=>latestFocus(getState())
 const active=()=>studyMode(getState())==='edital'?current():undefined
 const scope=()=>active()?model.detail(active()).selected:null
 const option=(v,name,selected)=>`<option value="${esc(v)}" ${selected?'selected':''}>${esc(name)}</option>`
 const external=(url,name)=>`<a class="inline" href="${esc(url)}" target="_blank" rel="noreferrer">${esc(name)} ${icon('ExternalLink',14)}<span class="sr"> (abre em outra aba)</span></a>`
 const docFor=id=>corpus.find(c=>c.id===id)
 const todayPlan=f=>{
   const state=getState(),today=day(),{due,rows}=getReview()
   return planFor(f,model.detail(f),{today,weekday:new Date().getDay(),credits:mastery(state,f.school),
    due:new Set(due.filter(r=>day(r.due)<=today).map(r=>r.s.module)),
    wrong:new Set(rows.filter(r=>!r.correct).map(r=>r.s.module)),studied:state.studied,edits:state.planEdits?.[f.id]})
 }
 function setMode(mode){
   if(!Object.hasOwn(studyModes,mode))return
   getState().studyMode=mode
   save()
 }
 function switcher(profile=false,onPlans=false){
   const mode=studyMode(getState()),focus=active()
   const picker=`<label>Modo de estudo<select ${profile?'name="studyMode"':'id="studyMode"'}>${Object.entries(studyModes).map(([key,label])=>option(key,label,key===mode)).join('')}</select></label>`
   if(profile)return picker
   const desc=mode==='reverse'?'Resolva, entenda e experimente outro caso.':mode==='guided'?'Siga a sequência ou explore outro assunto.':mode==='free'?'Abra qualquer assunto e faça a avaliação quando quiser.':focus?focus.name:'Escolha um concurso ou monte seu plano.'
   return `<div class="modeBar">${picker}<div class="grow"><b>${esc(desc)}</b><small>Para demonstrar domínio, alcance 80% e cumpra os critérios da avaliação.</small></div>
   ${onPlans?'':link('editais',icon('Target',17)+(focus?'Meu plano':'Meus editais'),'btn ghost')}</div>`
 }
 function now(){
   const f=active()
   if(!f||getState().sessions.exam||getState().sessions.practice)return ''
   const plan=todayPlan(f),first=plan.fit[0]
   return `<div class="actions planNext">${first?link('topico/'+first.topic,'Estudar agora · '+esc(depthData[first.topic].goal),'inline'):link('editais',plan.active?'Ver assuntos do plano':'Dia de descanso · Explorar meu edital','inline')}</div>`
 }
 function docInfo(d){
  const b=d.blueprint
  return `<details class="card prose docInfo"><summary>${esc(d.title)}</summary><p>${esc(d.institution)} · ${esc(d.role)} · ${esc(d.school)} · ${esc(d.year)} · ${esc(blueprints.find(b=>b.id===d.board)?.name)}</p>
  <p>Versão ${esc(d.version)} · Verificação documental em ${esc(d.verifiedAt)}. Mapeamento parcial, em revisão.</p>
  <p><strong>Prova de referência</strong> · ${esc(b.booklet)} · ${b.total} itens · ${b.minutes} minutos</p>
  <ul>${b.blocks.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>
  <p>${esc(b.scoring)}</p>
  ${b.annulled?.length?`<p>Itens anulados identificados nesse caderno · ${b.annulled.join(', ')}.</p>`:''}
  <p>Essas condições descrevem o concurso. No Aprova, o simulado é um treino autoral e a prova do módulo exige ao menos 80%.</p>
  <ul>${d.documents.map(x=>`<li>${external(x.url,x.title)} · ${esc(x.locator)}</li>`).join('')}</ul>
  <p>${esc(d.note||'Confira o caderno e as retificações para o seu cargo.')}</p>
  ${d.id==='RFB22'?link('escrita/receita','Praticar discursivas da Receita','btn ghost'):''}
  <details><summary>O que está mapeado neste recorte</summary><ul>${d.requirements.map(r=>`<li>${esc(r.title)} · ${esc(mappingLabels[r.status])}${r.topics.length?' · '+r.topics.map(t=>esc(t)).join(', '):''}</li>`).join('')}</ul></details>
  ${d.mockRequirements?`<p>Assuntos adicionais do treino documental</p><ul>${d.mockRequirements.map(r=>`<li>${esc(r.title)} · ${esc(r.locator)}</li>`).join('')}</ul>`:''}
  <div class="actions">${link('foco/'+d.id,'Usar este recorte')}${link('simulados/'+d.id,'Treinar este concurso','btn ghost')}</div></details>`
 }
 function mapping(f,detail,cov){
  const {requirements:req,doc}=detail
  return `<section class="card prose planBlock">
    <h2>O que está mapeado</h2>
    <p>${esc(f.agency)} ${esc(f.role)} · ${esc(f.version)} ${f.url?external(f.url,'Consultar documento'):''}</p>
    <p>${doc?'Recorte documental. Abrange parte do programa original.':f.text?'Texto informado por você. O mapeamento é pessoal.':'Plano personalizado. Não há cobertura oficial calculada.'}</p>
    ${doc?docInfo(doc):''}
    ${req.length?`<p>${cov.total} exigências no recorte. ${cov.inScope} no escopo e ${cov.counts.excluded} específicas excluídas. Vínculo integral · ${cov.inScope?pct(cov.mapped,cov.inScope):'não calculado'} (${cov.mapped} de ${cov.inScope}).</p>
     <p>${Object.entries(cov.counts).filter(([,n])=>n).map(([label,n])=>esc(mappingLabels[label])+' · '+n).join(' / ')}</p>
     <details><summary>Conferir exigências e lacunas</summary><label class="check"><input type="checkbox" id="onlyPending"> Apenas pendências</label>
     <ol>${req.map(r=>`<li data-map="${esc(r.status)}"><b>${esc(r.title)}</b><br>${esc(mappingLabels[r.status])} · ${esc(r.locator||'localização pendente')}<p>${esc(r.note)}</p>${r.topics.map(t=>link('topico/'+t,t,'inline')+' '+link('apostila/'+t+'/editais','Ler na apostila · '+esc(depthData[t].goal),'inline')).join(' ')}</li>`).join('')}</ol>
     ${f.digest?`<small>Identificação SHA-256 do texto · ${esc(f.digest)}</small>`:''}</details>`:''}
    ${doc&&maps094[doc.id]?`<details class="map094"><summary>Leitura complementar do programa · ${maps094[doc.id].length} itens</summary>
     <p>Recorte de 30/12/2026, com cobertura parcial. Estes links adicionais não alteram o plano salvo ou os indicadores acima.</p>
     <ol>${maps094[doc.id].map(r=>`<li><b>${esc(r.title)}</b> · ${esc(r.locator)}
      <p>${esc(r.note)}</p>${r.topics.map(id=>link('apostila/'+id+'/editais',esc(depthData[id].goal),'inline')).join(' · ')}</li>`).join('')}</ol></details>`:''}
    <p>${cov.linked} assuntos associados, incluindo eventuais escolhas adicionais. ${cov.withForm} de ${detail.modules.length} módulos com formas adicionais de avaliação em piloto.</p>
    <small>O progresso conta módulos aprovados na matriz compatível. Uma prova de módulo não comprova cada objetivo isolado. Cobertura pedagógica e de avaliações independentes ainda sem validação editorial.</small>
   </section>`
 }
 function planSection(f){
   const state=getState(),detail=model.detail(f),credits=mastery(state,f.school)
   const cov=coverageOf(detail,credits,formModules),p=todayPlan(f)
   const revisions=state.focuses.filter(x=>x.id===f.id)
   const compatible=plans[state.profile.school].join()===plans[f.school].join()
   const changes=revisions.map((r,i)=>{
    const t=model.detail(r).selected,prior=i?model.detail(revisions[i-1]).selected:[]
    return `<li>Versão ${r.revision} · ${dt(r.changed)} · ${esc(r.version)} · ${t.filter(x=>!prior.includes(x)).length} inclusões e ${prior.filter(x=>!t.includes(x)).length} retiradas. ${esc(r.changes)}</li>`
   }).join('')
   return `<section class="card prose planBlock">
    <small>${detail.doc?'Recorte documental':f.text?'Edital pessoal':'Plano personalizado'} · Versão ${f.revision}</small>
    <h2>${esc(f.name)}</h2>
    <p>${esc(f.school)} · ${esc(f.board||'Banca a definir')} ${f.date?' · '+(p.daysLeft<0?'Data informada já passou':p.daysLeft===0?'Prova hoje':p.daysLeft+' dias até a data escolhida'):''}</p>
    ${compatible?'':`<p class="callout amber">Seu perfil usa a matriz de ${esc(state.profile.school)}. Para uma nova prova na matriz deste foco, ${button('focusSchool','usar '+esc(f.school),'inline')}. As tentativas em andamento permanecem como estão.</p>`}
    <p><strong>${cov.proven.length} de ${detail.modules.length} módulos aprovados</strong> · ${detail.modules.length?pct(cov.proven.length,detail.modules.length):'sem módulos associados'}</p>
    ${detail.modules.length?`<progress aria-label="Módulos aprovados no plano" value="${cov.proven.length}" max="${detail.modules.length}"></progress>`:''}
    <div class="actions">${link('foco/'+f.id,'Editar plano','btn ghost')}${button('exportPlan','Baixar plano','inline')}${button('exportFocus','Exportar versões','inline')}</div>
    <details><summary>Histórico do plano</summary><ol>${changes}</ol></details>
    ${!active()?button('activate:'+f.id,'Usar como foco'):'<div class="actions">'+link('simulados/edital','Simular este recorte')+link('flashcards/edital','Revisar cartões','btn ghost')+'</div>'}
   </section>
   <section class="card prose planBlock"><h2>Plano de hoje</h2>
    <p>${p.active?`${p.total} de ${p.budget} minutos planejados. ${p.remaining} assuntos fora da sessão.${p.remaining?' Troque a prioridade ou reserve outro dia.':''}`:'Dia de descanso. Pode escolher qualquer assunto abaixo.'}</p>
    <small>Estimativa por bloco de ${p.length} minutos. O plano prioriza suas escolhas, revisões vencidas e dificuldades registradas. Nenhum peso da banca foi presumido.</small>
    ${p.fit.map(task=>`<article class="planTask"><h3>${esc(task.action)} · ${esc(depthData[task.topic].goal)}</h3><p>${task.minutes} min · ${esc(task.reasons)}</p>
    <div class="actions">${link('topico/'+task.topic,'Estudar agora')}${link('apostila/'+task.topic+'/editais','Estudar na apostila','inline')}${link('diagnostico/'+task.id,'Diagnóstico','inline')}
    ${button('pin:'+task.topic,'Colocar no início','inline')}${button('later:'+task.topic,'Deixar para depois','inline')}</div></article>`).join('')}
    ${button('planReset','Restaurar ordem e adiamentos','inline')}
    <details><summary>Todos os assuntos do plano (${p.candidates.length})</summary>
    ${p.candidates.map(t=>`<div class="planTask">${link('topico/'+t.topic,esc(depthData[t.topic].goal),'inline')}<small>${t.topic} · ${credits.has(t.id)?'Módulo aprovado':'Sem aprovação nesta matriz'}</small>
    <div class="actions">${link('aula/'+t.id,'Aula','inline')}${button('pin:'+t.topic,'Priorizar','inline')}${active()&&content[t.id]?button('exam:'+t.id,'Fazer avaliação','inline'):''}</div></div>`).join('')}</details>
   </section>${mapping(f,detail,cov)}`
 }
 function page(){
   const state=getState(),f=current(),list=focusList(state)
   return title('Meus editais','Monte um plano por assunto ou use um recorte documentado. Você pode manter mais de um concurso.')+
    switcher(false,true)+`<div class="actions planBlock">${link('foco','Montar meu foco')}${link('materias','Explorar catálogo','btn ghost')}</div>
    ${list.length>1?`<section class="card prose planBlock"><h2>Meus planos</h2><div class="actions">${list.map(x=>button('activate:'+x.id,esc(x.name),x===active()?'btn':'btn ghost','aria-pressed="'+(x===active())+'"')).join('')}</div></section>`:''}
    ${f?planSection(f):''}
    <section class="block"><h2>Concursos documentados</h2><p class="muted">Abra um recorte para verificar os documentos, a versão e os limites antes de montar seu plano.</p><label>Buscar por cargo, órgão, ano ou banca<input id="filterDoc" type="search" placeholder="Exemplo · Receita Federal"></label><p role="status" id="foundDoc"></p>${corpus.map(docInfo).join('')}</section>
    <details class="card prose planBlock"><summary>Mais ${catalog.sources.length} referências curriculares</summary>
    <p>Consulte o documento e use a seleção manual. Cada referência ainda precisa de mapeamento para o cargo escolhido.</p>
    <ul>${catalog.sources.map(s=>'<li>'+external(s.url,s.name)+'</li>').join('')}</ul></details>`
 }
 function editor(id){
  const state=getState(),old=focusList(state).find(f=>f.id===id)
  const doc=docFor(old?.sourceId||id),preset=old?.preset||'balanced'
  const field=(name,label,val='',type='text',max=120)=>`<label>${label}<input name="${name}" type="${type}" maxlength="${max}" value="${esc(old?.[name]??val)}" ${name==='name'?'required':''} ${doc&&['agency','role','version','board','url'].includes(name)?'readonly':''}></label>`
  return back('editais','Meus editais')+title(old?'Editar plano':doc?'Preparar recorte':'Montar meu foco','Salve seu foco para estudar em qualquer ordem. O histórico de provas permanece intacto.')+
   `<form class="card prose planForm" id="focusForm" data-existing="${old?.id||''}" data-source="${doc?.id||''}">
   ${field('name','Nome do plano',doc?.title||'')}
   <div class="two">
   <label>Escolaridade do cargo<select name="school" ${doc?'disabled':''}>${Object.keys(plans).map(v=>option(v,v,(old?.school||doc?.school||state.profile.school)===v)).join('')}</select></label>
   ${field('date','Data da prova (opcional)','','date')}</div>
   ${doc?`<p>Recorte de ${esc(doc.title)} com ${doc.requirements.length} exigências registradas. Os vínculos documentais ficam preservados. Inclua abaixo os assuntos extras que quiser.</p>`:''}
   <details><summary>Dados do edital e retificações</summary>
    ${field('agency','Órgão',doc?.institution)}${field('role','Cargo',doc?.role)}${field('region','Esfera ou região')}
    ${field('board','Organizadora',blueprints.find(b=>b.id===doc?.board)?.name||'')}${field('version','Número, ano e versão',doc?.version)}
    ${field('url','Referência oficial (https)',doc?.url||doc?.documents[0]?.url,'url',1500)}
    ${field('cutoff','Data de referência das normas')}${field('changes','O que mudou nesta versão?','','text',600)}
   </details>
   <h2>Conteúdo que cai</h2><p>Inclua uma matéria inteira ou selecione um módulo ou assunto. Você pode repetir a seleção em outras matérias.</p>
   <label>Matéria<select id="pickSubject">${catalog.disciplines.map(d=>option(d.id,d.id+' · '+d.title,false)).join('')}</select></label>
   <label>Módulo<select id="pickModule"></select></label>
   <label>Assunto<select id="pickTopic"></select></label>
   <div class="actions">${button('addScope','Incluir no plano','btn ghost')}</div>
   <div id="focusPicks" role="status"></div>
   ${doc?'':`<details><summary>Colar exigências de um edital (opcional)</summary>
     <p>Use uma exigência por linha. Um texto sem código fica como pendência. Para incluir vínculos, separe com uma barra vertical o texto, os códigos, o estado, a página ou seção e a justificativa.</p>
     <p>Exemplo · Porcentagens | D08.M07.T01 | partial | Anexo II | Revisar índices</p>
     <label>Texto e vínculos<textarea name="text" maxlength="40000" rows="6">${esc(old?.text)}</textarea></label>
     ${mappingTools()}
     <ul>${Object.entries(mappingLabels).map(([k,v])=>`<li>${k} · ${v}</li>`).join('')}</ul>
     <p>Use apenas texto que possa guardar neste dispositivo. Confira os vínculos, as exceções e as retificações antes de salvar.</p>
    </details>`}
   <h2>Seu ritmo</h2>
   <div class="two"><label>Tipo de plano<select name="preset">${[['balanced','Equilibrado · até 15 min por assunto'],['intensive','Intensivo · até 25 min por assunto'],['final','Revisão final · até 5 min por assunto']].map(([v,n])=>option(v,n,preset===v)).join('')}</select></label>
   <label>Minutos por dia<input type="number" name="minutes" required min="1" max="480" value="${old?.minutes||30}"></label></div>
   <fieldset><legend>Dias disponíveis</legend><div class="actions">${['Dom','Seg','Ter','Qua','Qui','Sex','Sáb'].map((d,i)=>`<label class="check"><input name="days" value="${i}" type="checkbox" ${!old||old.days.includes(i)?'checked':''}>${d}</label>`).join('')}</div></fieldset>
   <small>Para pausar o planejamento, desmarque todos os dias. Você poderá voltar a estudar quando quiser.</small>
   <div role="alert" id="focusError" tabindex="-1"></div>
   <div class="actions"><button type="submit" class="btn">Salvar e focar neste edital</button>${link('editais','Cancelar','btn ghost')}</div></form>`
 }
 function bind(){
  if($('#filterDoc'))filterDocuments($('#filterDoc'))
  const form=$('#focusForm')
  if(!form)return
  if(form.elements.text)bindMapping(form,catalog,esc)
  const doc=docFor(form.dataset.source),old=focusList(getState()).find(f=>f.id===form.dataset.existing)
  const selected=new Set(old?.selected),priority=new Set(old?.priority)
  const d=$('#pickSubject'),m=$('#pickModule'),t=$('#pickTopic')
  const fillTopics=()=>{
    t.disabled=!m.value
    t.innerHTML=option('','Todos os assuntos',true)+(byId[m.value]?.topics||[]).map(x=>option(x.id,x.id+' · '+depthData[x.id].goal,false)).join('')
  }
  const fillModules=()=>{
   m.innerHTML=option('','Todos os módulos',true)+catalog.modules.filter(x=>x.discipline===d.value).map(x=>option(x.id,x.id+' · '+x.title,false)).join('')
   fillTopics()
  }
  const draw=()=>{
   $('#focusPicks').innerHTML=`<p>${selected.size} seleções manuais. Use a caixa para priorizar um grupo.</p>${[...selected].map(id=>`<div class="planTask"><b>${id} · ${esc(subjects[id]?.title||byId[id]?.title||depthData[id]?.goal)}</b><div class="actions"><label class="check"><input type="checkbox" data-priority="${id}" ${model.expand(id).every(t=>priority.has(t))?'checked':''}> Priorizar</label>${button('removeScope:'+id,'Retirar','inline','aria-label="Retirar '+id+'"')}</div></div>`).join('')}`
  }
  fillModules();draw()
  d.onchange=fillModules;m.onchange=fillTopics
  form.addEventListener('change',e=>{
   const id=e.target.dataset.priority
   if(id)for(const topic of model.expand(id))e.target.checked?priority.add(topic):priority.delete(topic)
  })
  form.addEventListener('click',e=>{
   const b=e.target.closest('[data-do]')
   if(!b)return
   e.stopPropagation()
   const [action,id]=b.dataset.do.split(':')
   if(action==='addScope')selected.add(t.value||m.value||d.value)
   if(action==='removeScope'){
    selected.delete(id)
    for(const topic of model.expand(id))priority.delete(topic)
   }
   draw()
   if(action==='removeScope')form.querySelector('[data-do="addScope"]').focus()
  })
  form.addEventListener('submit',async e=>{
   e.preventDefault();e.stopPropagation()
   const submit=form.querySelector('button[type=submit]')
   if(submit.disabled)return
   submit.disabled=true
   const data=new FormData(form),s=getState()
   try{
    const f=Object.fromEntries(data)
    for(const k of Object.keys(f))f[k]=f[k].trim()
    Object.assign(f,{id:old?.id||uid(),revision:(old?.revision||0)+1,changed:Date.now(),
     selected:[...selected],priority:[],minutes:Number(f.minutes),days:data.getAll('days').map(Number),
     sourceId:doc?.id||'',text:f.text||'',digest:'',school:doc?.school||f.school})
    if(f.url&&!safeReference(f.url))throw Error('Confira o endereço. Use https e um endereço sem dados de acesso.')
    const detail=model.detail(f)
    if(!detail.selected.length&&!detail.requirements.length)throw Error('Inclua uma matéria, um módulo ou uma exigência para salvar.')
    f.priority=detail.selected.filter(t=>priority.has(t))
    if(f.text&&globalThis.crypto?.subtle){
      const digest=await globalThis.crypto.subtle.digest('SHA-256',new TextEncoder().encode(f.text))
      f.digest=Array.from(new Uint8Array(digest),b=>b.toString(16).padStart(2,'0')).join('')
    }
    if(!form.isConnected||s!==getState())return
    model.validateFocus(f)
    ;(s.focuses??=[]).push(f)
    s.activeFocus=f.id
    if(s.planEdits)delete s.planEdits[f.id]
    setMode('edital');go('editais')
   }catch(err){
    const alert=$('#focusError')
    if(alert){alert.textContent=err.message;alert.focus()}
   }finally{submit.disabled=false}
  })
 }
 function action(key,id){
  const s=getState(),f=current()
  if(key==='activate'&&focusList(s).some(x=>x.id===id)){
   s.activeFocus=id;setMode('edital');go('editais');return
  }
  if(!f)return
  if(key==='focusSchool'){s.profile.school=f.school;save();render();return}
  if(key==='exportFocus')return download('Edital-'+day()+'.json',JSON.stringify(s.focuses.filter(x=>x.id===f.id),null,2),'application/json')
  if(key==='exportPlan'){
   const p=todayPlan(f)
   return download('Plano-'+day()+'.txt',[f.name,day(),p.total+' de '+p.budget+' min',...p.fit.map(t=>t.action+' · '+t.topic+' · '+depthData[t.topic].goal+' · '+t.minutes+' min · '+t.reasons),'Assuntos para outro bloco · '+p.remaining].join('\n'))
  }
  const edits=s.planEdits??={}
  if(key==='planReset')delete edits[f.id]
  else{
   const p=edits[f.id]??={day:day(),top:[],deferred:[]}
   if(p.day!==day()){p.day=day();p.deferred=[]}
   if(key==='later'&&!p.deferred.includes(id))p.deferred.push(id)
   if(key==='pin'){p.top=[id,...p.top.filter(t=>t!==id)];p.deferred=p.deferred.filter(t=>t!==id)}
  }
  save();render()
  notify(key==='later'?'Assunto adiado por hoje.':'Ordem do plano atualizada.')
 }
 return {switcher,setMode,page,editor,bind,action,scope,active,now,inScope:(f,t)=>model.detail(f).selected.includes(t)}
}
