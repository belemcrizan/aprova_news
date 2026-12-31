// Valores em centavos e taxas em centésimos de ponto percentual.
// A regra do exercício arredonda metade para cima a cada mudança.
export function parseBR(text){
 if(typeof text!=='string'||text.length>24)return null
 const raw=text.trim()
 if(!/^-?(?:\d{1,10}|\d{1,3}(?:\.\d{3}){1,2})(?:,\d{1,2})?$/.test(raw))return null
 const [whole,decimal='']=raw.replaceAll('.','').split(',')
 return Number(whole+decimal.padEnd(2,'0'))
}
export function vary(base,up,down){
 if(![base,up,down].every(Number.isSafeInteger)||base<0||base>999999999999||up<0||up>100000||down<0||down>10000)throw Error('Dados fora da faixa do exercício.')
 const share=(n,bps)=>Number((BigInt(n)*BigInt(bps)+5000n)/10000n)
 const rise=share(base,up),peak=base+rise,cut=share(peak,down),final=peak-cut
 return {base,up,down,rise,peak,cut,final,diff:final-base}
}
const decimal=(x,n=2)=>x.toLocaleString('pt-BR',{minimumFractionDigits:n,maximumFractionDigits:n})
const cash=x=>'R$ '+decimal(x/100)
export function explainVariation({base,up,down,rise,peak,cut,final,diff}){
 const factor=n=>decimal(n/10000,4).replace(/0{1,2}$/,'').padEnd(4,'0')
 return [
   'Parta de '+cash(base)+'. Calcule a primeira mudança. '+cash(base)+' × '+factor(up)+' = '+cash(rise)+'.',
   'Some o aumento. '+cash(base)+' + '+cash(rise)+' = '+cash(peak)+'.',
   'Use o saldo atualizado. '+cash(peak)+' × '+factor(down)+' = '+cash(cut)+'.',
   'Retire o desconto. '+cash(peak)+' − '+cash(cut)+' = '+cash(final)+'.',
   (diff===0?'O saldo voltou ao valor inicial.':cash(Math.abs(diff))+(diff>0?' acima':' abaixo')+' do início.')+
   (base?' Variação de '+decimal(100*diff/base)+'% (arredondada para duas casas).':' A variação relativa é indefinida porque a base é zero.'),
   up===down&&rise?'Taxas iguais atuam em bases diferentes. Compare os valores do aumento e do desconto.':'Confira pela diferença entre o acréscimo e o desconto. Os centavos são arredondados em cada etapa.'
 ]
}
const levels=['Entender agora','Aprofundar','Revisar']
const normalized=text=>text.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().trim()
const dictionary=x=>x&&typeof x==='object'&&!Array.isArray(x)
export function validateSchool(state,topics){
 if(state.school092===undefined)return
 const v=state.school092,bad=()=>{throw Error('Caderno de estudo incompatível.')}
 if(!dictionary(v)||v.version!==1||!dictionary(v.pages)||!Object.hasOwn(topics,v.last))bad()
 for(const [id,p] of Object.entries(v.pages)){
   if(!Object.hasOwn(topics,id)||!dictionary(p)||!Number.isInteger(p.layer)||!levels[p.layer]||
     typeof p.star!=='boolean'||typeof p.doubt!=='boolean'||typeof p.draft!=='string'||p.draft.length>1500||
     !Number.isSafeInteger(p.updated)||p.updated<1||p.updated>8640000000000000)bad()
 }
 if(!Object.hasOwn(v.pages,v.last))bad()
}
export function tutorGuard(state){
 if(state.sessions.exam&&!state.sessions.exam.consultation)return ['prova','Retomar prova de passagem']
 if(state.mocks?.some(m=>!m.finished&&!m.flow?.immediate))return ['simulado','Retomar simulado']
 for(const [id,c] of Object.entries(state.courtTraining||{}))if(c.mode==='mock'&&!c.finished)return ['tribunais/'+id+'/treino','Retomar simulado de tribunal']
 return null
}
export function schoolUI({visual,getState,save,esc,link,button,title,icon,byId,subjects,depthData,cases092,
                          units,lessonView,readingList,reader,download,humanize,dt,rows,documents}){
 const record=id=>getState().school092?.pages[id]||{layer:0,star:false,doubt:false,draft:'',updated:0}
 const touch=(id,patch)=>{
   const book=getState().school092??={version:1,pages:{}}
   book.last=id
   book.pages[id]={...record(id),...patch,updated:Date.now()}
   save()
 }
 const guard=()=>{
   const r=tutorGuard(getState())
   return r?title('Atividade em andamento')+'<section class="card prose"><p>Para manter a avaliação independente, as explicações do guia ficam guardadas até a entrega. Os ajustes de leitura continuam disponíveis.</p>'+link(...r)+'</section>':''
 }
 const launch=(id,label='Estudar em etapas',cls='inline')=>link('guia/'+id,label,cls)
 function lesson(m){
   return `<div class="path092" role="group" aria-label="Guia de estudo"><label>Estudar por objetivo
    <select id="goal092">${m.topics.map(t=>'<option value="'+t.id+'">'+esc(depthData[t.id].goal)+'</option>').join('')}</select></label>
    ${launch(m.topics[0].id,'Abrir guia','btn ghost')}</div>
    <div id="topicSupport093">${visual.extra(m.topics[0].id)}</div>`
 }
 function sample(id){
   const a=cases092[id]
   if(!a)return ''
   return `<section class="case092"><small>Caso autoral · situação de estudo</small><h3>${esc(a.title)}</h3>
   <p>${esc(a.prompt)}</p><ol><li>${esc(a.first)}</li><li>${esc(a.second)}</li></ol>
   <p><strong>Confira o limite</strong> · ${esc(a.trap)}</p>${a.source?`<a class="inline" href="${esc(a.source.url)}" target="_blank" rel="noreferrer">${esc(a.source.label)} (nova aba)</a>`:''}</section>`
 }
 function exercise(id){
   const a=cases092[id],t=depthData[id]
   return a?[a.practice,a.solution]:t.examples[1]
 }
 function numbers(){
   return `<section class="card prose" id="percent092"><h2>Experimente duas mudanças de preço</h2>
   <p>Um aumento seguido de um desconto. Mude um valor e compare as duas bases de cálculo. Use vírgula para os centavos.</p>
   <form id="vary092" novalidate><div class="field092">
   <label>Saldo em reais<input inputmode="decimal" maxlength="18" name="base" value="10.000,00"></label>
   <label>Aumento em %<input inputmode="decimal" maxlength="7" name="up" value="20"></label>
   <label>Desconto em %<input inputmode="decimal" maxlength="6" name="down" value="20"></label></div>
   <div class="actions"><button class="btn" type="submit">Calcular em etapas</button><button class="inline" type="reset">Voltar ao exemplo</button></div>
   <p id="varyStatus" role="status"></p></form>
   <div id="visualAmounts093">${visual.moneyFigure(vary(1000000,2000,2000))}</div>
   <ol id="varyResult">${explainVariation(vary(1000000,2000,2000)).map(s=>'<li>'+esc(s)+'</li>').join('')}</ol>
   <small>Exercício de porcentagem. Arredondamos ao centavo mais próximo em cada mudança e, em caso de empate, para cima.</small>${visual.moneyTransfer()}</section>`
 }
 const reviewData=module=>rows().filter(r=>r.s.finished&&r.s.module===module&&!r.correct&&!r.q.void)
 function panel(id,layer){
   const t=depthData[id],m=byId[id.slice(0,7)],c=cases092[id],l=lessonView(m.id),a=exercise(id)
   const pair=units[id]||units[m.id]
   const path=pair?.topic===id?link('reverso/'+pair.id,'Resolver o par deste objetivo','btn ghost'):''
   const last=reviewData(m.id).at(-1)
   const examples=t.examples
   const recall=`<div class="practice092"><h3>Tente sem olhar</h3><p>${esc(a[0])}</p>
   <label>Seu raciocínio, se quiser<textarea id="recall092" rows="3" maxlength="1500">${esc(record(id).draft)}</textarea></label>
   <small>Fica neste perfil. Prática sem nota.</small>
   <details><summary>Conferir a resolução</summary><p>${esc(a[1])}</p>${path}</details></div>`
   const plan=documents.filter(d=>[...d.requirements,...(d.mockRequirements||[])].some(r=>r.topics.includes(id)))
   const pre=subjects[m.discipline].pre
   const suggested=pre.startsWith('—')?'Você pode começar por aqui.':pre.replace(/\d\d/g,n=>subjects['D'+n]?.title||n).replaceAll(',',', ').replace('–',' até ')
   const e=examples[0]
   const basic=`<p class="goal092">${esc(t.lesson)}</p><h3>Vamos resolver</h3>
      <p>${esc(e[0])}</p><div class="worked"><b>Como chegar à resposta</b><p>${esc(e[1])}</p></div>
      <p><strong>Base recomendada</strong> · ${esc(suggested)}</p>${recall}`
   const depth=`<p>${esc(t.lesson)}</p>${sample(id)}
      ${visual.compare(id)}
      <h3>Na aula de ${esc(m.title)}</h3><p>${esc(l.trap||l.objective)}</p>
      <details><summary>Rever o vocabulário da aula</summary><dl>${l.sections.map(s=>'<dt>'+esc(s.title)+'</dt><dd>'+esc(s.body)+'</dd>').join('')}</dl></details>
      <h3>Relação com editais</h3>${plan.length?plan.map(d=>'<p>'+link('foco/'+d.id,esc(d.title),'inline')+'</p>').join(''):'<p>Sem correspondência direta verificada neste recorte. Confira seu edital antes de priorizar o assunto.</p>'}
      <details><summary>Programa e fontes da disciplina</summary>${readingList(m)}</details>`
   const review=`<p>${esc(t.lesson)}</p>
     ${c?'<p><strong>Evite a confusão</strong> · '+esc(c.trap)+'</p>':''}
     <h3>Último erro ou branco no módulo</h3>
     ${last?'<p>'+esc(last.q.prompt)+'</p><p>'+esc(last.q.explanation)+'</p>'+link('resultado/'+last.s.id,'Reabrir resultado','inline'):'<p>Sem erro ou branco registrado em atividade de módulo encerrada.</p>'}
     ${recall}<div class="actions">${link('flashcards/'+id,'Rever cartões','btn ghost')}${link('topico/'+id,'Praticar no aprofundamento','inline')}</div>`
   return `<section id="teaching092" class="card prose" aria-labelledby="chapter092">
   <div class="spread gap"><h2 id="chapter092" tabindex="-1">${levels[layer]}</h2>
    <button class="inline" id="hear092">${icon('Volume2',17)}Ouvir esta etapa</button></div>
   ${[basic,depth,review][layer]}
   <div class="actions">${layer<2?'<button class="btn" data-layer="'+(layer+1)+'">'+levels[layer+1]+icon('ArrowRight',16)+'</button>':link('aula/'+m.id,'Voltar à aula')}
   ${layer===1?link('topico/'+id,'Exercitar o conceito','inline'):''}</div>
   </section>`
 }
 function page(id){
   if(tutorGuard(getState()))return guard()
   if(!Object.hasOwn(depthData,id))return notebook()
   const m=byId[id.slice(0,7)],t=depthData[id],p=record(id)
   const chosen=flag=>' aria-pressed="'+p[flag]+'" data-keep="'+flag+'"'
   return link('aula/'+m.id,icon('ArrowLeft',16)+esc(m.title),'back')+
     title(t.goal,'Guia de estudo · '+id+' · material local 0.9.4',link('apostila/'+id,'Ler na apostila','btn ghost'))+
     `<div id="school092" class="reading" data-topic="${id}"><div class="main092">
     <div role="group" aria-label="Caminhos de estudo" class="switch092">${levels.map((name,i)=>'<button data-layer="'+i+'" aria-pressed="'+(p.layer===i)+'">'+name+'</button>').join('')}</div>
     <div id="panel092">${panel(id,p.layer)}</div>
     ${m.id==='D08.M07'?numbers():''}${visual.section(id)}
     </div><aside class="card prose plan092"><h2>Meu caderno</h2>
      <div class="actions"><button class="btn ghost"${chosen('star')}>Favorito</button><button class="btn ghost"${chosen('doubt')}>Tenho dúvida</button></div>
      <p id="save092" role="status"></p><label>Anotações pessoais<textarea id="note092" data-note="${id}" rows="4" maxlength="2000">${esc(getState().notes[id])}</textarea></label>
      <p>As notas são as mesmas da página do assunto. Exporte uma cópia antes de mudar de aparelho.</p>
      ${link('caderno','Abrir meu caderno','inline')}
      <h3>Outro objetivo do módulo</h3>${m.topics.filter(t=>t.id!==id).map(t=>'<p>'+launch(t.id,esc(depthData[t.id].goal))+'</p>').join('')||link('materia/'+m.discipline,'Explorar a matéria','inline')}
     </aside></div>`
 }
 function notebook(){
   if(tutorGuard(getState()))return guard()
   const last=getState().school092?.last
   return title('Meu caderno','Objetivos favoritos, dúvidas e anotações deste perfil.')+
    `<section class="card prose" id="notes092"><div class="actions">${last?launch(last,'Retomar o guia','btn'):''}${link('materias','Escolher outro assunto','inline')}
    <button class="inline" id="export092">Exportar seleção em texto</button></div>
    <div class="field092"><label>Buscar por tema ou anotação<input id="search092" type="search" maxlength="120"></label>
    <label>Exibir<select id="filter092"><option value="">Todos</option><option value="star">Favoritos</option><option value="doubt">Dúvidas</option><option value="draft">Rascunhos</option></select></label></div>
    <p id="count092" role="status"></p><div id="list092"></div></section>`
 }
 function bind(){
   const dropdown=document.querySelector('#goal092')
   if(dropdown)dropdown.onchange=()=>{dropdown.closest('.path092').querySelector('a').href='#guia/'+dropdown.value;document.querySelector('#topicSupport093').innerHTML=visual.extra(dropdown.value)}
   const main=document.querySelector('#school092'),book=document.querySelector('#notes092')
   if(book){
     const input=book.querySelector('#search092'),filter=book.querySelector('#filter092'),list=book.querySelector('#list092')
     const state=getState()
     const entries=Object.keys(depthData).map(id=>({id,...record(id),note:state.notes[id]||'',goal:depthData[id].goal,title:byId[id.slice(0,7)].title}))
       .filter(x=>x.star||x.doubt||x.note||x.draft).sort((a,b)=>b.updated-a.updated)
     let shown=[]
     const sync=()=>{
       shown=entries.filter(x=>(!filter.value||x[filter.value])&&normalized([x.id,x.title,x.goal,x.note,x.draft].join(' ')).includes(normalized(input.value)))
       book.querySelector('#count092').textContent=shown.length?shown.length+' de '+entries.length+' objetivos.':'Nenhum registro nesta seleção. Abra o guia de uma aula para guardar uma dúvida ou anotação.'
       list.innerHTML=shown.map(x=>`<article><h2>${launch(x.id,esc(x.goal))}</h2><small>${esc(x.title)} ${x.updated?'· '+dt(x.updated):''} ${x.star?'· Favorito':''} ${x.doubt?'· Dúvida':''}</small>
       ${x.note?'<p class="preserve" data-literal>'+esc(x.note)+'</p>':''}${x.draft?'<details><summary>Rascunho</summary><p data-literal class="preserve">'+esc(x.draft)+'</p></details>':''}</article>`).join('')
       book.querySelector('#export092').disabled=!shown.length
     }
     sync()
     input.oninput=filter.onchange=sync
     book.querySelector('#export092').onclick=()=>download('Meu-caderno.txt',shown.map(x=>[x.id,x.goal,x.star?'Favorito':'',x.doubt?'Dúvida':'',x.note,x.draft].filter(Boolean).join('\n')).join('\n\n'))
   }
   if(!main)return
   const id=main.dataset.topic,content=main.querySelector('#panel092')
   if(!record(id).updated||getState().school092?.last!==id)touch(id,{})
   main.oninput=e=>{
     if(e.target.id==='recall092')touch(id,{draft:e.target.value})
     if(e.target.id==='note092')touch(id,{})
   }
   main.onclick=e=>{
     const target=e.target.closest('button')
     if(!target)return
     const {layer,keep}=target.dataset
     if(keep){
       const next=!record(id)[keep]
       touch(id,{[keep]:next})
       target.setAttribute('aria-pressed',String(next))
       main.querySelector('#save092').textContent=next?'Marcação adicionada ao caderno.':'Marcação removida do caderno.'
     }else if(layer!==undefined){
       reader.stop()
       touch(id,{layer:+layer})
       for(const b of main.querySelectorAll('.switch092 button'))b.setAttribute('aria-pressed',String(b.dataset.layer===layer))
       content.innerHTML=panel(id,+layer)
       humanize(content)
       content.querySelector('h2').focus()
     }else if(target.id==='hear092'){
       const text=[...content.querySelectorAll('h2,h3,p,li')].filter(p=>p.getClientRects().length&&!p.closest('li p')).map(p=>p.innerText).join('. ')
       reader.play(target,text,getState().profile.rate||1)
     }
   }
   const form=main.querySelector('#vary092')
   if(!form)return
   const draw=()=>{
     const fields=['base','up','down'].map(k=>form.elements[k])
     const nums=fields.map(f=>parseBR(f.value))
     const status=main.querySelector('#varyStatus'),list=main.querySelector('#varyResult')
     const i=nums.findIndex((n,j)=>n===null||n<0||n>[999999999999,100000,10000][j])
     for(const field of fields)field.removeAttribute('aria-invalid')
     if(i>=0){
       status.textContent='Confira o valor. '+['Saldo de zero a 9.999.999.999,99.','Aumento de 0 a 1.000%.','Desconto de 0 a 100%.'][i]+' Use até duas casas decimais, separadas por vírgula.'
       fields[i].setAttribute('aria-invalid','true')
       list.replaceChildren()
       main.querySelector("#visualAmounts093").replaceChildren()
       return fields[i].focus()
     }
     const result=vary(...nums)
     main.querySelector('#visualAmounts093').innerHTML=visual.moneyFigure(result)
     status.textContent='Saldo final de '+cash(result.final)+'.'
     list.innerHTML=explainVariation(result).map(s=>'<li>'+esc(s)+'</li>').join('')
     humanize(list)
   }
   form.oninput=()=>{
     main.querySelector('#varyResult').replaceChildren()
     main.querySelector('#visualAmounts093').replaceChildren()
     main.querySelector('#varyStatus').textContent='Valores alterados. Recalcule para conferir o saldo.'
     for(const input of form.querySelectorAll('input'))input.removeAttribute('aria-invalid')
   }
   form.onsubmit=e=>{e.preventDefault();e.stopPropagation();draw()}
   form.onreset=e=>{
     e.preventDefault()
     for(const input of form.querySelectorAll('input'))input.value=input.defaultValue
     draw()
   }
 }
 function recovery(q,section){
   const m=byId[q.module]
   if(!m||q.void||tutorGuard(getState()))return ''
   const example=lessonView(m.id).sections[section-1]
   const t=m.topics.find(t=>t.id===q.objectiveId)||m.topics.length===1&&m.topics[0]
   const action=t?launch(t.id,'Estudar este objetivo'):link('aula/'+m.id,'Escolher objetivo na aula','inline')
   return (t?visual.disclosure(t.id):'')+(example?`<details class="repair092"><summary>Ver exemplo resolvido da parte ${section}</summary>
    <p>${esc(example.example)}</p><p><strong>Resolução</strong> · ${esc(example.solution)}</p>${action}</details>`:action)
 }
 return {page,bind,lesson,sample,launch,notebook,recovery}
}
