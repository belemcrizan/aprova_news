// Edição de leitura independente do esquema de avaliação. As partes e os
// tópicos legados mantêm seus identificadores, inclusive quando há nova prosa.
const modes={full:'Apostila completa',step:'Estudo guiado',review:'Revisão rápida'}
const own=(x,k)=>Object.hasOwn(x,k)
const num=n=>String(n).padStart(2,'0')
const mkPart=(mid,n)=>mid+'.P'+num(n+1)
const mkChild=(id,n)=>id+'.L'+num(n+1)
const midOf=id=>id.slice(0,7)
const didOf=id=>id.slice(0,3)
const plain=x=>x&&typeof x==='object'&&!Array.isArray(x)
const newState=()=>({v:1,mode:'full',last:'',positions:{},visits:{},marks:{},issues:{}})
export function validSection094(id,byId,lessons,articles){
 if(typeof id!=='string'||!/^D\d{2}\.M\d{2}\.(?:P\d\d|T\d\d(?:\.L\d\d)?|Z)$/.test(id))return false
 const m=byId[midOf(id)]
 if(!m)return false
 if(id.endsWith('.Z'))return true
 const n=Number(id.slice(-2))
 if(id[8]==='P')return n>0&&n<=lessons[m.id].sections.length
 const tid=id.slice(0,11)
 if(!m.topics.some(t=>t.id===tid))return false
 return id===tid||!!articles[tid]?.sections[n-1]
}
export function validateReader094(data,byId,lessons,articles){
 if(data===undefined)return
 const check=ok=>{if(!ok)throw Error('Confira a versão e os registros de leitura da apostila.')}
 const valid=id=>validSection094(id,byId,lessons,articles)
 check(plain(data)&&data.v===1&&typeof data.mode==='string'&&own(modes,data.mode))
 check(!Object.keys(data).some(k=>!own(newState(),k)))
 for(const k of ['positions','visits','marks','issues'])check(plain(data[k]))
 check(data.last===''||valid(data.last))
 for(const [mid,id] of Object.entries(data.positions))check(valid(id)&&midOf(id)===mid)
 for(const k of ['visits','marks'])for(const [id,v] of Object.entries(data[k]))check(valid(id)&&v===true)
 for(const [id,v] of Object.entries(data.issues))check(valid(id)&&typeof v==='string'&&v.length<=600)
}
export function sections094(m,l,depth,articles){
 const entries=[]
 for(const t of m.topics){
   const article=articles[t.id]
   entries.push({id:t.id,name:article?.title||depth[t.id].goal,kind:'topic',topic:t.id})
   article?.sections.forEach(([name,...paragraphs],n)=>entries.push({
     id:mkChild(t.id,n),name,paragraphs,kind:'text',topic:t.id,end:n===article.sections.length-1
   }))
 }
 l.sections.forEach((p,n)=>entries.push({id:mkPart(m.id,n),kind:'part',name:p.title,p}))
 entries.push({id:m.id+'.Z',kind:'end',name:'Síntese e próximos passos'})
 return entries
}
export function readerIndex094(catalog,depth,articles,lessonView,searchText){
 const subjects=new Map(catalog.disciplines.map(x=>[x.id,x.title]))
 return catalog.modules.flatMap(m=>{
   const d=subjects.get(m.discipline)
   const entries=sections094(m,lessonView(m.id),depth,articles)
   return entries.map(e=>{
     const t=depth[e.topic],a=articles[e.topic]
     const terms=e.kind==='topic'?a?.glossary.flat().join(' ')||'':''
     const body=e.kind==='topic'?[t.goal,t.lesson,a?.intro,terms,m.topics.find(x=>x.id===e.id).title].join(' '):
       e.kind==='text'?e.paragraphs.join(' '):e.p?.body||''
     return {id:e.id,topic:e.topic,label:e.name,discipline:d,module:m.title,
       title:searchText(e.name),context:searchText([e.id,d,m.title,terms].join(' ')),body:searchText(body)}
   })
 })
}
// O índice só contém explicações. Nenhum distrator, solução, anotação ou resposta.
export function find094(index,query,terms,options={}){
 const {scope,book,selectedOnly,marks}=options
 const keys=terms(query.trim()).filter(x=>x.length<=120)
 if(query.trim()&&!keys.length)return []
 const hits=[]
 for(const entry of index){
   if(book&&didOf(entry.id)!==book||marks&&!marks[entry.id])continue
   const active=!!scope?.has(entry.topic)
   if(selectedOnly&&!active)continue
   let rank=keys.length?0:1
   for(const key of keys){
     const next=entry.title===key?12:entry.title.includes(key)?9:entry.context.includes(key)?6:entry.body.includes(key)?4:
       key.split(' ').every(word=>entry.title.includes(word)||entry.context.includes(word)||entry.body.includes(word))?2:0
     rank=Math.max(rank,next)
   }
   if(rank)hits.push({entry,rank:rank+(active?1:0),active})
 }
 return hits.sort((a,b)=>b.rank-a.rank)
}
export function bookUI094({catalog,byId,subjects,lessons,lessonView,articles,depthData,visual,cases092,
 documents,maps094,mappingLabels,scope,activePlan,link,esc,icon,button,go,getState,save,title,reader,notify,download,
 tutorGuard,searchTerms,searchText,readingList,panels,reversePath}){
 const state=()=>getState().book094
 const ensure=()=>getState().book094??=newState()
 const valid=id=>validSection094(id,byId,lessons,articles)
 const dest=id=>'apostila/'+id
 const visitLink=(id,text,cls='inline')=>link(dest(id),text,cls)
 const students=()=>new Set(scope()||[])
 const sections=m=>sections094(m,lessonView(m.id),depthData,articles)
 const featured=Object.fromEntries(Object.keys(articles).reverse().map(id=>[didOf(id),id]))
 const chapters=d=>catalog.modules.filter(m=>m.discipline===d)
 const markers=()=>state()?.marks||{}
 let index,stop
 const action=(key,text,extra='',cls='inline')=>`<button type="button" class="${cls}" data-book094="${key}" ${extra}>${text}</button>`
 const anchor=id=>state()?.positions[id]||byId[id].topics[0].id
 const continued=did=>{
   const entries=Object.values(state()?.positions||{})
   return did?entries.findLast(id=>didOf(id)===did):state()?.last
 }
 function resume(){
   const last=continued()
   if(tutorGuard(getState())||!last)return ''
   return `<div class="resume094">${icon('BookOpen',19)}<span>Continuar na apostila</span>${visitLink(last,esc(byId[midOf(last)].title)+' '+icon('ArrowRight',16))}</div>`
 }
 function course(d){
   if(tutorGuard(getState()))return ''
   const ms=chapters(d.id),last=continued(d.id),start=featured[d.id]||ms[0].topics[0].id
   const selected=students(),topics=ms.flatMap(m=>m.topics),current=topics.filter(t=>selected.has(t.id)).length
   const count=topics.filter(t=>articles[t.id]).length
   return `<section class="course094"><div><small>Apostila digital · ${ms.length} capítulos · ${topics.length} tópicos</small>
    <h2>${esc(articles[start]?.title||ms[0].title)}</h2>
    <p>${esc(articles[start]?.intro||depthData[start].lesson)}</p>
    <p class="status094">${count===1?'Um tópico com aprofundamento novo. ':count+' tópicos com aprofundamento novo. '}Cobertura parcial, em revisão.${selected.size?' '+current+' tópicos no seu edital.':''}</p></div>
    <div class="actions">${last?visitLink(last,'Continuar estudando','btn'):''}
    ${visitLink(start,'Ler este capítulo','btn'+(last?' ghost':''))}
    ${visitLink(ms[0].topics[0].id,'Ver apostila completa','inline')}
    ${link('biblioteca/'+d.id,'Sumário e busca','inline')}
    ${link('editais','Estudar pelo meu edital','inline')}
    ${d.id==='D05'?link('redacao','Praticar escrita','inline'):button('configure:'+midOf(last||start),'Fazer questões','inline')}</div></section>`
 }
 function guard(){
   const g=tutorGuard(getState())
   if(!g)return ''
   return title('Avaliação em andamento')+'<section class="card prose"><p>O texto, a pesquisa e as resoluções ficam disponíveis após a entrega. A leitura da prova continua ajustável.</p>'+link(...g)+'</section>'
 }
 function library(did){
   const lock=guard()
   if(lock)return lock
   const d=own(subjects,did)?subjects[did]:null
   return `<div id="library094">${link(d?'materia/'+did:'materias',icon('ArrowLeft',16)+' '+esc(d?.title||'Matérias'),'back')}
    ${title('Buscar nas apostilas','Busque por capítulo, conceito, sigla ou código. As apostilas estão em ampliação.')}
    <form class="card lookup094" role="search" aria-label="Índice das apostilas">
     <label>Palavra ou assunto<input type="search" maxlength="120" name="term" placeholder="Ex. porcentagem, crase ou IBGE"></label>
     <label>Matéria<select name="subject"><option value="">Todas as matérias</option>${catalog.disciplines.map(c=>`<option value="${c.id}" ${c===d?'selected':''}>${esc(c.title)}</option>`).join('')}</select></label>
     <button class="btn">Buscar</button>
     <div class="actions">${scope()?.length?'<label class="check"><input name="selected" type="checkbox">Só meu edital</label>':''}
     <label class="check"><input name="marked" type="checkbox">Minhas marcações</label>
     ${action('reset','Limpar busca')}</div>
    </form><p role="status" id="count094" tabindex="-1"></p><div id="hits094"></div>
    ${action('more','Ver mais resultados','','btn ghost')}</div>`
 }
 function bindLibrary(area){
   const f=area.querySelector('form'),count=area.querySelector('#count094'),list=area.querySelector('#hits094')
   const more=area.querySelector('[data-book094="more"]')
   const selected=students()
   index??=readerIndex094(catalog,depthData,articles,lessonView,searchText)
   const saved=history.state?.lookup094,fields=f.elements
   let limit=12
   if(saved?.route===location.hash){
     fields.term.value=saved.term
     fields.subject.value=saved.subject
     if(fields.selected)fields.selected.checked=saved.selected
     fields.marked.checked=saved.marked
     limit=saved.limit
   }
   list.addEventListener('click',event=>{
     const hit=event.target.closest('.hit094')
     if(!hit)return
     const lookup094={route:location.hash,term:fields.term.value,subject:fields.subject.value,
       selected:!!fields.selected?.checked,marked:fields.marked.checked,limit,target:hit.hash}
     try{history.replaceState({...history.state,lookup094},'')}catch{/* A navegação continua sem histórico. */}
   })
   function update(){
     const hits=find094(index,f.elements.term.value,searchTerms,{scope:selected,selectedOnly:f.elements.selected?.checked,
       book:f.elements.subject.value,marks:f.elements.marked.checked?markers():null})
     more.hidden=hits.length<=limit
     count.textContent=hits.length?Math.min(hits.length,limit)+' de '+hits.length+' seções.':'Nenhuma seção encontrada. Tente outro termo ou limpe os filtros.'
     list.innerHTML=hits.slice(0,limit).map(({entry:e,active})=>visitLink(e.id,
       `<small>${esc(e.discipline)} · ${esc(e.module)}</small><b>${esc(e.label)}</b><small>${e.id}${active?' · Seu edital':''}${articles[e.id]?' · Aprofundamento novo':''}</small>`,'hit094')).join('')
   }
   f.oninput=()=>{limit=12;update()}
   f.onsubmit=e=>{e.preventDefault();e.stopPropagation();update();count.focus()}
   f.querySelector('[data-book094=reset]').onclick=()=>{f.reset();f.elements.subject.value='';limit=12;update();f.elements.term.focus()}
   more.onclick=()=>{const old=limit;limit+=12;update();list.children[old]?.focus()}
   update()
   if(saved?.route===location.hash){
     const hit=[...list.children].find(a=>a.hash===saved.target)
     ;(hit||count).focus()
   }
 }
 function prose(t,id){
   const lang=({D06:'en',D07:'es'})[didOf(id)]
   const text=esc(t)
   return lang?text.replace(/“([^”]+)”/g,'“<span lang="'+lang+'">$1</span>”'):text
 }
 function example([prompt,answer,check],i,id){
   return `<div class="example094"><h3>Exemplo resolvido ${i+1}</h3><p>${prose(prompt,id)}</p>
     <p><b>Resolução</b> · ${prose(answer,id)}</p>${check?'<p><b>Verificação</b> · '+prose(check,id)+'</p>':''}</div>`
 }
 function table(c,id){
   return `<div class="chart094"><table role="table"><caption>${esc(c.caption)}</caption>
    <thead role="rowgroup"><tr role="row">${c.headers.map(h=>'<th role="columnheader" scope="col">'+esc(h)+'</th>').join('')}</tr></thead>
    <tbody role="rowgroup">${c.rows.map(row=>'<tr role="row">'+row.map((v,n)=>{
      const lang=n===0?({D06:'en',D07:'es'})[didOf(id)]:null
      const cell=lang?'<span lang="'+lang+'">'+esc(v)+'</span>':prose(v,id)
      const k='<span aria-hidden="true">'+esc(c.headers[n])+'</span>'+cell
      return n?'<td role="cell">'+k+'</td>':'<th scope="row" role="rowheader">'+k+'</th>'
    }).join('')+'</tr>').join('')}</tbody></table></div>`
 }
 function external(url,label){
   if(!/^https:\/\/[^/]/.test(url))return esc(label)
   return `<a class="inline" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)} (nova aba)</a>`
 }
 function mapping(tid){
   const items=[]
   for(const d of documents){
     for(const r of [...(maps094[d.id]||[]),...d.requirements,...(d.mockRequirements||[])]){
       if(!r.topics.includes(tid))continue
       const ref=d.documents.find(x=>x.id===r.documentId)
       items.push(`<li>${external(ref?.url||d.url,d.title)}<p>${esc(r.title)} · ${esc(r.locator)}. ${esc(mappingLabels[r.status])}. ${esc(r.note)}</p>
        <small>${esc(d.school)} · ${esc(ref?.title)} · consulta do cadastro ${esc(r.checked||ref?.verifiedAt||'pendente')}</small></li>`)
     }
   }
   return items.length?`<details class="refs094"><summary>Correspondências com editais (${items.length})</summary>
    <p>O vínculo localiza o assunto no documento. A profundidade da apostila continua em revisão. Confira as retificações do seu concurso.</p>
    <ul>${items.join('')}</ul></details>`:'<small>Correspondência documental ainda não cadastrada para este tópico.</small>'
 }
 function question(id,q){
   return `<form class="quiz094" data-quiz094="${id}"><h3>Como pode cair em prova</h3><p>Questão autoral de estudo · sem nota</p>
     <div class="recall094"><h4>Releia a abertura</h4><p>${prose(articles[id].intro,id)}</p></div>
     <fieldset><legend>${prose(q.prompt,id)}</legend>
     ${q.options.map(([txt],i)=>`<label><input type="radio" name="pick094" value="${i}" required>
     <span>${String.fromCharCode(65+i)}) ${prose(txt,id)}</span></label>`).join('')}</fieldset>
     <div class="actions screen094"><button class="btn">Conferir resposta</button>${action('resetQuiz','Tentar novamente')}</div>
     <div class="return094 screen094" tabindex="-1"></div></form>`
 }
 function answer(id,q,pick){
   const reason=q.options.map(([text,why],i)=>`<li><b>${i===q.answer?'Correta':'Incorreta'}${pick===i?' · sua escolha':''}</b> · ${prose(text,id)}<p>${prose(why,id)}</p></li>`).join('')
   return `<h3>${pick==null?'Gabarito comentado':pick===q.answer?'Você acertou':'Confira a diferença'} · ${String.fromCharCode(65+q.answer)}</h3>
      <ol type="A">${reason}</ol>`
 }
 function practice(tid){
   const back=reversePath(tid)
   return `<div class="actions screen094">${link('guia/'+tid,'Estudar no guia','inline')}
     ${didOf(tid)==='D05'?link('redacao','Praticar escrita','inline'):link('simulados/'+tid,'Praticar este assunto','inline')}
     ${back?link('reverso/'+back,'Estudo reverso','inline'):''}
     ${visual.extra(tid,true)}</div>`
 }
 function topicPiece(e){
   const id=e.topic,t=depthData[id],a=articles[id],c=cases092[id]
   if(e.kind==='text'){
     const sources=()=>`<div class="refs094"><h3>Referências do aprofundamento</h3><ul>${a.sources.map(([name,url])=>'<li>'+external(url,name)+'</li>').join('')}</ul>
      <small>Recorte de 30/12/2026 · revisão externa pendente. Verifique a versão exigida em seu edital.</small></div>`
     return `${e.paragraphs.map(p=>'<p>'+prose(p,id)+'</p>').join('')}
       ${e.id.endsWith('L01')?table(a.table,id):''}
       ${e.end?a.examples.map((x,n)=>example(x,n,id)).join('')+
         '<p class="pitfall094"><b>Onde a resposta pode mudar</b> · '+prose(a.trap,id)+'</p>'+
         question(id,a.quiz)+sources()+practice(id):''}`
   }
   const terms=a?`<dl class="gloss094">${a.glossary.map(([term,def])=>'<dt>'+prose(term,id)+'</dt><dd>'+prose(def,id)+'</dd>').join('')}</dl>`:''
   const panel=panels(id,esc,getState().profile)
   return `<p>${prose(t.lesson,id)}</p>${a?'<p>'+prose(a.intro,id)+'</p>'+terms:''}${panel}
    ${t.examples.map((x,n)=>example(x,n,id)).join('')}
    ${c?`<h3>${esc(c.title)}</h3><p>${esc(c.prompt)}</p><p>${esc(c.first)}</p><p>${esc(c.second)}</p>
    <p class="pitfall094">${esc(c.trap)}</p>`:''}
    ${mapping(id)}${practice(id)}`
 }
 function partPiece(e){
   const p=e.p
   return `<p>${prose(p.body,e.id)}</p>
    <div class="example094"><h3>Aplicação resolvida</h3><p>${prose(p.example,e.id)}</p>
    <p><b>Raciocínio</b> · ${prose(p.solution,e.id)}</p></div>
    ${p.misconception?'<p class="pitfall094"><b>Afirmação incorreta para analisar</b> · '+prose(p.misconception,e.id)+'</p>':''}`
 }
 function finalPiece(m,l){
   const task=m.discipline==='D05'
   return `<p>${esc(l.trap||l.objective)}</p>${readingList(m)}
    <div class="screen094"><h3>Verifique o que aprendeu</h3>
    <p>${task?'A oficina usa critérios próprios de escrita.':'A leitura e os exercícios da apostila não valem nota. A aprovação exige ao menos 80% dos itens válidos na prova e os critérios críticos do módulo.'}</p>
    <div class="actions">${task?button('startwriting:'+m.id,'Responder à proposta'):button('configure:'+m.id,'Treinar 5 questões')+button('exam:'+m.id,'Fazer a prova','btn ghost')}
    ${link('aula/'+m.id,'Voltar à aula','inline')}</div></div>`
 }
 function synopsis(e,l){
   if(e.kind==='part')return esc(e.p.body)
   if(e.kind==='text')return prose(e.end?articles[e.topic].trap:e.paragraphs[0],e.id)
   if(e.kind==='topic')return prose(depthData[e.topic].lesson,e.id)
   return esc(l.trap||l.objective)
 }
 function display(m,l,e,i,total){
   const active=markers()[e.id]
   const note=getState().notes[e.id]||''
   const label=e.kind==='text'?'Aprofundamento':e.kind==='topic'?'Fundamento':e.kind==='part'?'Aplicação':'Conclusão'
   const contents=e.kind==='part'?partPiece(e):e.kind==='end'?finalPiece(m,l):topicPiece(e)
   return `<section class="leaf094" data-leaf094="${e.id}" aria-labelledby="head${i}">
    <div class="meta094"><small>${label} · ${i+1} de ${total}</small>
      ${action('mark',active?'Marcada':'Marcar seção','aria-pressed="'+!!active+'"')}</div>
    <h2 tabindex="-1" id="head${i}">${esc(e.name)}</h2>
    <div class="recap094"><p>${synopsis(e,l)}</p>${action('deeper','Aprofundar este ponto')}</div>
    <div class="content094">${contents}</div>
    <details class="note094 screen094"><summary>${note?'Minha anotação':'Anotar ou registrar uma dúvida'}</summary>
     <label>Anotação particular desta seção<textarea data-note="${e.id}" rows="3" maxlength="2000">${esc(note)}</textarea></label>
     <small>Salva neste perfil. Use a cópia de segurança para transferir o progresso.</small></details>
    <p class="printNote094 preserve"></p></section>`
 }
 function page(raw,origin,from){
   const lock=guard()
   if(lock)return lock
   let id=raw||continued()
   if(own(subjects,id))id=continued(id)||featured[id]||chapters(id)[0].topics[0].id
   if(own(byId,id))id=anchor(id)
   if(!valid(id))return title('Encontre um capítulo','O endereço não identifica uma seção disponível.',link('biblioteca','Buscar nas apostilas'))
   const m=byId[midOf(id)],d=subjects[m.discipline],l=lessonView(m.id),ms=chapters(d.id)
   const entries=sections(m),p=ms.indexOf(m),prev=ms[p-1],next=ms[p+1]
   const chosen=students()
   const focus=m.topics.filter(t=>chosen.has(t.id))
   const plan=activePlan()
   const basics=d.pre.match(/\d\d/g)?.map(v=>subjects['D'+v]).filter(Boolean)||[]
   const fromTopic=own(depthData,from)?from:id.slice(0,11)
   const back=origin==='reverso'&&own(depthData,fromTopic)?reversePath(fromTopic):null
   const backTo=back?link('reverso/'+back,'Retomar estudo reverso','btn ghost'):origin==='editais'?link('editais','Voltar ao edital','btn ghost'):''
   const enhanced=m.topics.filter(t=>articles[t.id])
   const label=enhanced.length?enhanced.length===1?'1 tópico com aprofundamento novo':enhanced.length+' tópicos com aprofundamento novo':'Conteúdo da base reorganizado'
   return `<div id="book094" data-open094="${id}" data-from094="${back?fromTopic:''}" data-mode094="${state()?.mode||'full'}" data-literal>
    <div class="spread gap screen094"><div class="crumb094">${link('materia/'+d.id,esc(d.title),'inline')} <span aria-hidden="true">›</span> ${esc(m.title)}</div>
       ${backTo||link('biblioteca/'+d.id,icon('Search',16)+' Buscar na apostila','inline')}</div>
    <div class="spine094">${visual.art(d.id,'readerCover')}
     <div><small>${esc(d.title)} · Capítulo ${p+1} de ${ms.length}</small><h1>${esc(m.title)}</h1>
     <p>${esc(l.objective)}</p><small>${label} · em revisão · 0.9.4</small></div></div>
    <div class="screen094 modes094" role="group" aria-label="Forma de leitura">${Object.entries(modes).map(([k,v])=>action('mode',v,'data-pick094="'+k+'"')).join('')}</div>
    <p class="screen094 guideLabel094" role="status" id="guideLabel094"></p>
    <div class="sheet094">
     <aside class="toc094" aria-label="Navegação do capítulo">
      <details open><summary>Sumário do capítulo</summary><ol>
      ${entries.map(e=>`<li>${visitLink(e.id,esc(e.name),'tocLink094')}</li>`).join('')}</ol></details>
      <div class="screen094 inset094"><p id="visited094"></p>
      <details><summary>Todos os capítulos</summary><ol>${ms.map(x=>'<li>'+visitLink(x.id,esc(x.title))+'</li>').join('')}</ol></details>
      <label>Forma de leitura<select id="choose094">${Object.entries(modes).map(([k,v])=>'<option value="'+k+'">'+v+'</option>').join('')}</select></label>
      ${link('biblioteca/'+d.id,icon('Search',16)+' Índice e marcações','inline')}
      ${link('aula/'+m.id,'Aula, treino e avaliação','inline')}
      ${button('settings',icon('Type',16)+' Ajustar leitura','inline')}
      <details id="settings094"><summary>Imprimir ou salvar PDF</summary>
      <p>Imprime este capítulo inteiro. Escolha “Salvar como PDF” na janela de impressão.</p>
      <label class="check"><input id="withNotes094" type="checkbox">Incluir minhas anotações</label>
      ${enhanced.length?'<label class="check"><input id="withKeys094" type="checkbox">Incluir gabarito ao final</label>':''}
      ${action('print','Imprimir capítulo','','btn ghost')}</details>
      <details><summary>Registrar uma errata</summary>
      <p>Indique o problema e, se possível, uma referência. Não inclua dados pessoais. O registro fica neste dispositivo.</p>
      <label>Seção atual <b id="issueFor094"></b><textarea id="issue094" maxlength="600" rows="4"></textarea></label>
      ${action('download','Baixar registro local')}</details></div>
     </aside>
     <article class="paper094">
       <div class="orient094"><h2>O que você vai estudar</h2>
       <ul>${m.topics.map(t=>'<li>'+visitLink(t.id,esc(depthData[t.id].goal))+'</li>').join('')}</ul>
       ${prev||basics.length?'<p>Base recomendada · '+[...basics.map(x=>link('materia/'+x.id,esc(x.title),'inline')),prev?visitLink(prev.id,esc(prev.title)):null].filter(Boolean).join(' · ')+'</p>':''}
       ${plan?'<p class="screen094">Seu edital · '+esc(plan.name)+' · '+focus.length+' de '+m.topics.length+' tópicos selecionados. '+link('editais','Conferir recorte','inline')+'</p>':''}
       <small>Material de estudo com exemplos didáticos. A cobertura do edital é parcial. Revisão especializada pendente.</small></div>
       ${entries.map((e,i)=>display(m,l,e,i,entries.length)).join('')}
       <div class="further094 screen094">
       ${next?`<small>Próximo capítulo · ${p+2}</small><h2>${esc(next.title)}</h2><p>${esc(depthData[next.topics[0].id].goal)}</p>
       ${visitLink(next.id,'Continuar em '+esc(next.title)+' '+icon('ArrowRight',18),'btn')}`:link('materia/'+d.id,'Voltar a '+esc(d.title))}
       </div>
       <div class="printAnswers094"></div>
     </article>
    </div>
    <div class="pager094 screen094" role="group" aria-label="Navegar pela apostila">
     ${action('previous',icon('ArrowLeft',16)+' Anterior')}${action('toc','Sumário')}
     <span class="counter094"></span>${action('hear',icon('Volume2',16)+' Ouvir','aria-label="Ouvir seção atual"')}
     ${action('next','Próxima '+icon('ArrowRight',16))}</div>
   </div>`
 }
 function bind(root){
   stop?.()
   stop=null
   const library=root.querySelector('#library094')
   if(library)return bindLibrary(library)
   const box=root.querySelector('#book094')
   if(!box||tutorGuard(getState()))return
   const find=q=>box.querySelector(q),all=q=>[...box.querySelectorAll(q)],ctl=k=>find('[data-book094="'+k+'"]')
   const links=all('.tocLink094'),leaves=all('.leaf094'),toc=find('.toc094 details')
   const data=ensure(),mid=midOf(box.dataset.open094)
   const narrow=()=>matchMedia('(max-width: 62rem)').matches||find('.toc094').offsetWidth>box.offsetWidth*.6
   const mobile=narrow()
   if(mobile)toc.open=false
   const ids=leaves.map(x=>x.dataset.leaf094)
   let at=ids.indexOf(box.dataset.open094),frame=0,boundHash=location.hash
   const status=find('#guideLabel094'),issue=find('#issue094')
   const pager=find('.pager094')
   const resize=()=>{
     pager.classList.toggle('long094',pager.offsetHeight>innerHeight*.17)
   }
   resize()
   window.addEventListener('resize',resize)
   function move(i,scroll=true){
     if(i<0||i>=ids.length)return
     reader.stop()
     at=i
     const id=ids[i],mode=data.mode
     box.dataset.mode094=mode
     find('#choose094').value=mode
     for(const b of all('[data-pick094]'))b.setAttribute('aria-pressed',String(b.dataset.pick094===mode))
     status.textContent=mode==='review'?'Síntese para revisão. Abra a apostila completa para estudar as explicações e os exemplos.':
       mode==='step'?'Uma seção por vez. Use Anterior e Próxima para navegar.':'Leitura contínua. Use o sumário para ir a qualquer parte.'
     leaves.forEach((leaf,n)=>{
       leaf.hidden=mode==='step'&&n!==i
       if(n===i)links[n].setAttribute('aria-current','location')
       else links[n].removeAttribute('aria-current')
     })
     find('.further094').hidden=mode==='step'&&i!==ids.length-1
     ctl('previous').disabled=i===0
     ctl('next').disabled=i===ids.length-1
     find('.counter094').textContent=(i+1)+' / '+ids.length
     find('#issueFor094').textContent=id
     issue.value=data.issues[id]||''
     if(data.last!==id||!data.visits[id]||data.positions[mid]!==id){
       data.last=id
       delete data.positions[mid]
       data.positions[mid]=id
       data.visits[id]=true
       save()
     }
     find('#visited094').textContent=ids.filter(k=>data.visits[k]).length+' de '+ids.length+' seções visitadas. A leitura não dá nota.'
     if(scroll){
       if(narrow())toc.open=false
       leaves[at].querySelector('h2').focus({preventScroll:true})
       leaves[at].scrollIntoView({block:'start'})
     }
   }
   function address(){
     if(location.hash!==boundHash)return
     const a=location.hash.split('/')
     const hash='#'+dest(ids[at])+(box.dataset.from094?'/reverso/'+box.dataset.from094:a[2]==='editais'?'/editais':'')
     if(hash!==location.hash)try{history.replaceState(history.state,'',hash);boundHash=location.hash}catch{/* O marcador do perfil continua disponível. */}
   }
   function jump(i){
     move(i)
     address()
   }
   function scrollListener(){
     if(document.activeElement===issue)return
     if(frame||data.mode==='step'||!box.isConnected)return
     frame=requestAnimationFrame(()=>{
       frame=0
       if(!box.isConnected||data.mode==='step'||location.hash!==boundHash)return
       const y=Math.min(innerHeight*.34,225)
       const n=leaves.findLastIndex(el=>el.getBoundingClientRect().top<=y)
       if(n>=0&&n!==at&&leaves[n].getBoundingClientRect().bottom>0){
         move(n,false)
         address()
       }
     })
   }
   function printSetup(){
     for(const leaf of leaves){
       const note=leaf.querySelector('textarea').value
       leaf.querySelector('.printNote094').textContent=find('#withNotes094').checked&&note?'Anotação pessoal · '+note:''
     }
     const end=find('.printAnswers094')
     end.innerHTML=find('#withKeys094')?.checked?all('[data-quiz094]').map(form=>{
       const id=form.dataset.quiz094
       return '<h2>'+esc(articles[id].title)+'</h2>'+answer(id,articles[id].quiz,null)
     }).join(''):''
   }
   function printEnd(){
     find('.printAnswers094').replaceChildren()
     for(const note of all('.printNote094'))note.textContent=''
   }
   window.addEventListener('scroll',scrollListener,{passive:true})
   window.addEventListener('beforeprint',printSetup)
   window.addEventListener('afterprint',printEnd)
   stop=()=>{
     cancelAnimationFrame(frame)
     window.removeEventListener('resize',resize)
     window.removeEventListener('scroll',scrollListener)
     window.removeEventListener('beforeprint',printSetup)
     window.removeEventListener('afterprint',printEnd)
   }
   box.addEventListener('click',ev=>{
     const to=ev.target.closest('.tocLink094,.orient094 a')
     if(to){
       const index=ids.indexOf(to.hash.slice(1).split('/')[1])
       if(index>=0&&!ev.ctrlKey&&!ev.metaKey){ev.preventDefault();jump(index)}
       return
     }
     const b=ev.target.closest('[data-book094]')
     if(!b||tutorGuard(getState()))return
     const leaf=b.closest('.leaf094'),id=leaf?.dataset.leaf094
     const action=b.dataset.book094
     if(action==='mode'||action==='deeper'){
       data.mode=b.dataset.pick094||'full'
       save()
       jump(leaf?ids.indexOf(id):at)
     }else if(action==='previous'||action==='next')jump(at+(action==='next'?1:-1))
     else if(action==='mark'){
       if(data.marks[id])delete data.marks[id]
       else data.marks[id]=true
       b.textContent=data.marks[id]?'Marcada':'Marcar seção'
       b.setAttribute('aria-pressed',String(!!data.marks[id]))
       save()
     }else if(action==='toc'){
       toc.open=true
       links[at].focus({preventScroll:true})
       links[at].scrollIntoView({block:'center'})
     }else if(action==='hear'){
       const nodes=[...leaves[at].querySelectorAll('h2,h3,p,dt,dd,th,td,caption,legend,li,.quiz094 label span')]
       const text=nodes.filter(el=>el.getClientRects().length&&!el.closest('.screen094,.printAnswers094')).map(el=>el.innerText).join('. ')
       reader.play(b,text,getState().profile.rate||1)
     }else if(action==='resetQuiz'){
       const form=b.closest('form')
       form.reset()
       form.querySelector('.return094').replaceChildren()
       form.querySelector('input').focus()
     }else if(action==='download'){
       if(!issue.value.trim())return notify('Descreva o problema antes de baixar.')
       download('Errata-'+ids[at]+'.txt','Aprova 0.9.4 · '+ids[at]+'\nRegistro local, sem envio.\n'+issue.value)
     }else if(action==='print')window.print()
   })
   find('#choose094').onchange=e=>{
     data.mode=e.target.value
     save()
     jump(at)
   }
   issue.oninput=()=>{
     if(issue.value)data.issues[ids[at]]=issue.value
     else delete data.issues[ids[at]]
     save()
   }
   for(const form of all('[data-quiz094]')){
     const result=form.querySelector('.return094')
     form.onchange=()=>result.replaceChildren()
     form.onsubmit=e=>{
       e.preventDefault()
       e.stopPropagation()
       if(tutorGuard(getState())||!form.elements.pick094.value)return
       const id=form.dataset.quiz094
       result.innerHTML=answer(id,articles[id].quiz,Number(form.elements.pick094.value))
       result.focus()
     }
   }
   move(at,false)
   if(at>0)jump(at)
 }
 function notes(){
   if(tutorGuard(getState()))return ''
   const all=Object.entries(getState().notes).filter(([id,text])=>text.trim()&&valid(id)&&!own(depthData,id))
   if(!all.length)return ''
   return '<section class="paper094"><h2>Anotações em seções da apostila</h2>'+all.map(([id,note])=>{
     const m=byId[midOf(id)],name=sections(m).find(x=>x.id===id).name
     return '<article><h3>'+visitLink(id,esc(name))+'</h3><small>'+esc(m.title)+' · '+id+'</small><p class="preserve" data-literal>'+esc(note)+'</p></article>'
   }).join('')+'</section>'
 }
 return {course,resume,page,library,notes,bind}
}
