// Uma linha por item encerrado. Toda métrica é reconstruída do estado local.
// Não registrar texto, alternativas, nome, notas pessoais ou perfil clínico.
export function measure(items){
 const result={total:0,valid:0,correct:0,wrong:0,blank:0,void:0,help:0,repeated:0,untracked:0}
 for(const e of items){
   result.total++
   if(e.void){result.void++;continue}
   result.valid++
   if(e.blank)result.blank++
   else if(e.correct)result.correct++
   else result.wrong++
   if(e.assisted)result.help++
   if(e.novelty==='Repetida')result.repeated++
   if(e.novelty==='Sem ID estável')result.untracked++
 }
 result.answered=result.correct+result.wrong
 result.rate=result.valid?100*result.correct/result.valid:null
 result.attemptedRate=result.answered?100*result.correct/result.answered:null
 return result
}
function group(list,key){
 const groups=new Map()
 for(const item of list){
   const name=key(item)
   if(!groups.has(name))groups.set(name,[])
   groups.get(name).push(item)
 }
 return groups
}
export function evidence091(state,{calibration,tribunalEditions,skillsEvidence,units}){
 const list=[],recorded=new Set(),courtIndexes=new Map()
 const add=(info,item)=>{
   const e={...info,...item}
   if(!e.session)return
   const key=e.session+'|'+e.pos
   if(recorded.has(key))return
   recorded.add(key)
   e.module=e.module||e.topic?.slice(0,7)||''
   e.subject=e.module.slice(0,3)
   e.level=e.level?'L'+e.level:'Sem nível'
   e.help=e.assisted?'Com ajuda registrada':'Sem ajuda registrada'
   e.scope=e.scope||'Sem recorte'
   e.objective=e.topic||e.module
   list.push(e)
 }
 for(const s of state.history||[]){
   if(!s.finished)continue
   const info={kind:s.mode!=='exam'?'Treino de módulo':s.consultation?'Prova convertida em treino':'Prova de passagem',
     session:'m-'+s.id,time:s.finished,module:s.module,format:s.format,revision:s.origin?.edition||'legado',
     rule:[s.school,s.format,s.mode,s.consultation||'',s.origin?.edition,s.module].join('|'),route:'resultado/'+s.id}
   s.items.forEach((q,pos)=>{
     const answer=s.answers[q.id]??null
     add(info,{pos,id:q.itemId,family:q.family,topic:q.objectiveId,level:q.level,void:!!q.void,
       blank:answer===null,correct:answer===q.answer,assisted:!!(s.consultation||s.hints?.[q.id])})
   })
 }
 for(const [index,s] of (state.mocks||[]).entries()){
   if(!s.finished)continue
   const profile=calibration.profiles.get(s.board),raw=calibration.score(s)
   const kind=s.selection?.kind==='diagnostic'?'Diagnóstico curto':s.flow?.immediate?'Treino comentado':'Simulado'
   const info={kind,session:'s-'+index,time:s.finished,format:profile.choices===2?'Julgamento':profile.choices+' alternativas',
     scope:s.selection?.document,revision:s.edition,rule:[s.board,s.school,s.flow?.mode,s.selection?.kind,s.target,profile.penalty].join('|'),
     route:'balanco/'+index,penalty:profile.penalty,board:profile.name}
   raw.rows.forEach(({item,correct,blank},pos)=>add(info,{pos,id:item.id,module:item.module,family:item.family,topic:item.topicId,
     level:item.level,correct,blank,void:!!item.void}))
 }
 for(const [index,s] of (state.courtHistory||[]).entries()){
   const ed=tribunalEditions.find(x=>x.id===s.edition)
   if(!ed)continue
   const map=ed.byId||new Map((ed.bank||ed.items).map(q=>[q.id,q]))
   const local=courtIndexes.get(ed.id)||0
   courtIndexes.set(ed.id,local+1)
   const info={kind:s.mode==='mock'?'Simulado de tribunal':'Treino de tribunal',session:'t-'+index,time:s.finished,scope:ed.id,rule:ed.id+'|'+(s.mode||'treino'),board:ed.board,
     route:'tribunais/'+ed.id+'/revisao/'+local}
   s.ids.forEach((id,pos)=>{
     const q=map.get(id)
     if(!q)return
     const a=s.answers[pos]??null
     add(info,{pos,id,family:q.family||id,topic:q.topic||ed.units[q.section==='A'?0:1]?.topic,level:q.level,blank:a===null,
       correct:a===q.answer,format:q.options.length===2?'Julgamento':'5 alternativas'})
   })
 }
 for(const e of skillsEvidence(state)){
   add({kind:'Teste de habilidades',session:'h-'+e.session,scope:e.source,route:'habilidades',format:e.format||'Diagnóstico'},
     {pos:e.id,time:e.time,id:e.id,family:e.family||e.id,module:e.module,topic:e.topic,level:e.level,blank:e.blank,correct:e.correct,assisted:e.assisted})
 }
 const rev=state.reverse
 if(rev){
   const cycles=[...(rev.archive||[]),...Object.values(rev.cycles)]
   for(const [i,c] of cycles.entries()){
     if(c.phase!=='done')continue
     const u=units[c.id]
     if(!u)continue
     const pair=c.variant?u.variants[c.variant-1]:u
     for(const [pos,a] of [c.first,c.apply].entries()){
       const id=[c.topic,c.variant||0,pos].join('.')
       add({kind:'Estudo reverso',session:'r-'+i,time:c.completed||c.updated,format:'4 alternativas',route:'reverso/'+c.id},
         {pos,id,family:id,topic:c.topic,level:pair.questions[pos].level,blank:a.pick===null,correct:a.pick===pair.questions[pos].answer,
          assisted:a.help,repeat:!!c.repeat})
     }
   }
 }
 const seen=new Set()
 for(const e of list.sort((a,b)=>a.time-b.time)){
   const key=e.id
   e.novelty=!key?'Sem ID estável':e.repeat||seen.has(key)?'Repetida':'Primeira registrada'
   if(key)seen.add(key)
 }
 return list
}
export function selectEvidence(items,filters,now=new Date()){
 const first=new Date(now)
 first.setHours(0,0,0,0)
 first.setDate(first.getDate()+1-Number(filters.days||1))
 return items.filter(e=>Object.entries(filters).every(([k,v])=>!v||(k==='days'?e.time>=+first&&e.time<=+now:e[k]===v)))
}
export function compareEvidence(items){
 // A chave inclui a distribuição completa dos objetivos e níveis. Não
 // comparar recortes parciais nem pressupor equivalência psicométrica.
 const all=new Map(),changes=[]
 for(const [,entries] of group(items,e=>e.session)){
   const a=entries[0],n=measure(entries)
   if(!a.rule||!a.time||!n.valid||n.void||n.help||n.repeated||n.untracked)continue
   const key=JSON.stringify([a.kind,a.scope,a.rule,entries.map(e=>[e.objective,e.level,e.format]).sort()])
   const prev=all.get(key)
   const row={session:a.session,time:a.time,rate:n.rate,valid:n.valid,kind:a.kind}
   if(prev&&row.time>prev.time)changes.push({prev,row,points:row.rate-prev.rate})
   all.set(key,row)
 }
 return changes
}
export function statsUI(ctx){
 const {getState,esc,link,subjects,byId,dt,pct,download,units}=ctx
 const fields={kind:'Atividade',subject:'Matéria',module:'Módulo',objective:'Objetivo',scope:'Edital ou edição',board:'Banca registrada',level:'Nível',format:'Formato',novelty:'Exposição',help:'Apoio',session:'Sessão'}
 const labels=(k,v)=>k==='subject'?subjects[v]?.title||v:k==='module'?v+' · '+(byId[v]?.title||''):v
 let data=[],sessions=new Map()
 function field(key,values){
   return `<label>${fields[key]}<select name="${key}"><option value="">Todos</option>${[...values].filter(Boolean).map(v=>'<option value="'+esc(v)+'">'+esc(key==='session'?sessions.get(v):labels(key,v))+'</option>').join('')}</select></label>`
 }
 const date=e=>e.time?dt(e.time):'Data não registrada'
 function view(){
   data=evidence091(getState(),ctx)
   sessions=new Map()
   for(const e of data)if(!sessions.has(e.session))sessions.set(e.session,'Nº '+(sessions.size+1)+' · '+date(e)+' · '+e.kind)
   return `<section class="card stats091" aria-labelledby="statTitle"><div class="spread gap"><h2 id="statTitle">Seu desempenho em questões</h2>${link('habilidades','Testar habilidades','inline')}</div>
   <p>Só entram atividades encerradas neste perfil. Um treino ajuda a aprender. A aprovação depende da prova de passagem ou da oficina.</p>
   <form id="statFilters"><div class="sFilters"><label>Período<select name="days"><option value="">Desde o início</option><option value="7">Últimos 7 dias</option><option value="30">Últimos 30 dias</option><option value="90">Últimos 90 dias</option></select></label>
   ${field('kind',new Set(data.map(e=>e.kind)))}${field('subject',new Set(data.map(e=>e.subject)))}</div>
   <details><summary>Refinar por assunto, sessão ou apoio</summary><div class="sFilters">${Object.keys(fields).slice(2).map(k=>field(k,new Set(data.map(e=>e[k])))).join('')}</div></details>
   <div class="actions"><button class="inline" type="reset">Limpar filtros</button><button type="button" id="localReport" class="inline">Exportar resumo em JSON</button></div></form>
   <p id="statCount" role="status"></p><div id="statData"></div>
   <details><summary>Como ler os números</summary><p>A taxa geral divide os acertos pelos itens válidos, inclusive brancos. A taxa entre respondidas usa só acertos e erros. Anuladas ficam fora das duas contas. A nota líquida só aparece na sessão com regra definida.</p>
   <p>A primeira ocorrência é a primeira registrada com o mesmo ID. Histórico anterior sem detalhes, cópias apagadas e variações de uma mesma família limitam a medida. Ausência de ajuda registrada não prova independência. Um acerto logo após a aula não comprova retenção.</p>
   <p>O tempo ativo fica indisponível sem medição confiável. A data usa o relógio local. Registros sem data só aparecem em “Desde o início”. A leitura, a escrita e as aprovações têm painéis separados. Os filtros acima valem só para este painel.</p></details></section>`
 }
 function table(items,key,title,open=false){
   const rows=[...group(items,x=>x[key]||'Sem registro')]
   return `<details ${open?'open':''}><summary>${title} · ${rows.length}</summary><div class="sTable" tabindex="0" role="region" aria-label="${title}"><table>
    <caption>${title} por itens válidos</caption><thead><tr><th scope="col">Grupo</th><th scope="col">Acertos</th><th scope="col">Erros</th><th scope="col">Brancos</th><th scope="col">Válidos</th><th scope="col">Taxa</th></tr></thead>
    <tbody>${rows.map(([label,g])=>{
     const m=measure(g),e=g[0]
     const text=esc(key==='session'?sessions.get(label):labels(key,label))
     const anchor=key==='session'?e.route:key==='module'&&byId[label]?'aula/'+label:''
     const rate=m.valid?pct(m.correct,m.valid):'Sem dados'
     return `<tr><th scope="row">${anchor?link(anchor,text,'inline'):text}</th><td>${m.correct}</td><td>${m.wrong}</td><td>${m.blank}</td><td>${m.valid}</td><td>${rate}
        ${m.valid?'<progress aria-hidden="true" value="'+m.correct+'" max="'+m.valid+'"></progress>':''}</td></tr>`
    }).join('')}</tbody></table></div></details>`
 }
 const countText=(n,label)=>n+' '+label+(n===1?'':'s')
 function draw(items){
   const m=measure(items),status=document.querySelector('#statCount')
   status.textContent=m.total?countText(m.valid,'válida')+' de '+m.total+(m.total===1?' questão':' questões')+' · '+countText(m.void,'anulada')+(m.valid<10?' · Amostra pequena':''):'Sem dados neste recorte.'
   if(!m.total)return '<p>Experimente outro filtro ou encerre uma atividade para ver o resultado.</p>'
   const groups=group(items,e=>e.session),all=group(data,e=>e.session)
   const full=items.filter(e=>groups.get(e.session).length===all.get(e.session).length)
   const changes=compareEvidence(full).slice(-3)
   const priorities=[...group(items.filter(e=>e.module&&byId[e.module]),e=>e.module)].map(([id,rows])=>[id,measure(rows)])
    .filter(([,z])=>z.wrong+z.blank).sort((a,b)=>(b[1].wrong+b[1].blank)-(a[1].wrong+a[1].blank)).slice(0,3)
   const highlighted=groups.size===1&&full.length===items.length&&Number.isFinite(items[0].penalty)?items[0]:null
   const net=highlighted?'<p>Nota líquida desta sessão · '+m.correct+' − '+highlighted.penalty+' × '+m.wrong+' = '+Number((m.correct-highlighted.penalty*m.wrong).toFixed(3)).toLocaleString('pt-BR')+'. Brancos não pontuam.</p>':''
   return `<div class="sSummary"><div><strong>${m.valid?pct(m.correct,m.valid):'Sem dados'}</strong>${countText(m.correct,'acerto')} em ${countText(m.valid,'válida')}</div>
   <div><strong>${m.answered?pct(m.correct,m.answered):'Sem respostas'}</strong>${countText(m.answered,'resposta')} sem contar brancos</div></div>
   <p>${countText(m.wrong,'erro')} · ${m.blank} em branco · ${m.help} com ajuda · ${countText(m.repeated,'repetida')} · ${m.untracked} sem ID estável</p>${net}
   ${priorities.length?'<h3>Onde retomar</h3><p>Primeiro os módulos com mais erros e brancos neste recorte.</p><ul>'+priorities.map(([id,z])=>'<li>'+link('aula/'+id,esc(byId[id].title),'inline')+' · '+countText(z.wrong,'erro')+' e '+z.blank+' em branco de '+countText(z.valid,'válida')+'. '+(units[id]?link('reverso/'+id,'Praticar um tema do módulo','inline'):'')+'</li>').join('')+'</ul>':''}
   ${table(items,'kind','Atividades',!getState().profile.quietScreen)}
   ${table(items,'subject','Matérias')+table(items,'module','Módulos')+table(items,'objective','Objetivos')+table(items,'level','Níveis')+table(items,'session','Histórico de sessões')}
   <details><summary>Comparar sessões</summary><p>Somente sessões completas com mesma modalidade, regra, recorte, formato, níveis e objetivos registrados, sem pista, repetição conhecida ou anulação. A dificuldade pode variar.</p>
   ${changes.length?changes.map(({prev,row,points})=>'<p>'+esc(row.kind)+' · '+date(prev)+' a '+date(row)+' · '+countText(prev.valid,'válida')+' em cada sessão · '+(points>0?'+':'')+Number(points.toFixed(2)).toLocaleString('pt-BR')+' pontos percentuais.</p>').join(''):'<p>Sem duas sessões comparáveis neste recorte.</p>'}</details>`
 }
 function bind(){
   const form=document.querySelector('#statFilters')
   if(!form)return
   const filters=()=>Object.fromEntries(new FormData(form))
   const selection=()=>selectEvidence(data,filters())
   const render=()=>{document.querySelector('#statData').innerHTML=draw(selection())}
   form.onchange=render
   form.onreset=()=>queueMicrotask(render)
   form.onsubmit=e=>e.preventDefault()
   document.querySelector('#localReport').onclick=()=>{
     const items=selection(),f=filters()
     // Nunca incluir texto livre, IDs pessoais nem os identificadores de sessão no arquivo.
     if(f.session)f.session=sessions.get(f.session)
     const report={version:'0.9.1',generatedAt:new Date().toISOString(),filters:f,summary:measure(items),
       groups:Object.fromEntries(['kind','subject','module','level','scope'].map(key=>[key,
         [...group(items,e=>e[key]||'Sem registro')].map(([name,g])=>({name,...measure(g)}))]))}
     download('aprova-estatisticas.json',JSON.stringify(report,null,2),'application/json')
   }
   render()
 }
 return {view,bind}
}
