// O laboratório tem trilha, entregas e autoavaliações próprias. Jamais escreve
// nas notas, nos rascunhos ou no histórico das cinco oficinas de domínio.
const bands={
 FI:['Fundamental incompleto','1 a 4 frases','Uma ideia clara em palavras próprias.'],
 FC:['Fundamental completo','4 a 10 linhas','Informação, sequência e justificativa.'],
 M:['Médio','10 a 25 linhas','Argumentos sustentados pelos dados.'],
 T:['Técnico','10 a 30 linhas','Procedimento, precisão e conclusão.'],
 S:['Superior','15 a 40 linhas','Fundamentação e aplicação ao caso.'],
 SA:['Superior avançado ou especialização','extensão livre','Síntese, evidências, condições e limites.']
}
const operations=['Identificar a informação','Justificar uma resposta','Organizar e explicar','Desenvolver argumentos','Integrar exigências','Avaliar alternativas','Concluir e indicar limites']
const roles={auditor:'Auditor-Fiscal',analista:'Analista-Tributário'}
const choices={practice:'Treino com apoio',exam:'Prova de escrita',rfb:'Simulado da Receita Federal'}
const panels=['Enunciado','Rascunho','Resposta']
const times=[0,5,10,15,20,30,45,60,90,120]
const initial=()=>({version:1,filter:{band:'FI',level:1,mode:'practice',genre:'',minutes:0},active:null,history:[]})
const requirement=(ok)=>{if(!ok)throw Error('Confira a versão, os campos e as evidências do laboratório de escrita na cópia.') }
const string=(v,n)=>typeof v==='string'&&v.length<=n
const integer=(v,max)=>Number.isSafeInteger(v)&&v>=0&&v<=max
const obj=(v,keys)=>v!==null&&typeof v==='object'&&!Array.isArray(v)&&
 Object.keys(v).length===keys.length&&keys.every(k=>Object.hasOwn(v,k))
const normalized=s=>s.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().match(/[a-z0-9]+/g)?.join(' ')||''
const sum=rows=>rows.reduce((n,r)=>n+r.points,0)
const maxAnswer=16000
const date=n=>new Date(n).toLocaleString('pt-BR',{dateStyle:'short',timeStyle:'short'})
const display=n=>n.toLocaleString('pt-BR',{maximumFractionDigits:2})
const tokens=s=>s.match(/[\p{L}\p{N}]+(?:[-’',.][\p{L}\p{N}]+)*/gu)||[]
const count=s=>`${tokens(s).length} palavras · ${[...s].length} caracteres`
const sources='https://conhecimento.fgv.br/sites/default/files/concursos/'
const edital=sources+'20221209_-_edital_receita_federal_consolidado.pdf'
const espelho=sources+'rfb2022_espelhodiscursiva.pdf'

// O parser aceita apenas um número decimal sem separador de milhares.
// A conferência não decide se a justificativa escrita está correta.
function numberCheck(q,a){
 if(!q.exact)return null
 const raw=a.quantity.trim()
 const valid=/^[-−+]?\d{1,9}(?:[,.]\d{1,6})?$/.test(raw)
 const value=valid?Number(raw.replace('−','-').replace(',','.')):null
 const match=value===q.exact.value
 const expected=display(q.exact.value)+' '+q.exact.unit
 const message=match?'O campo numérico confere com '+expected+'. Verifique também o raciocínio na frase.':
    'O resultado esperado é '+expected+'. '+(valid?'Refaça a operação e verifique a unidade.':'Informe um número no campo de resultado na próxima tentativa.')
 return {match,value,message}
}

export function essaySignals(q,a){
 const plain=normalized(a.text)
 const words=plain.split(' ')
 const citations=[q.context,q.command,q.model,q.steps.join(' '),[q.context,q.command,...q.steps].join(' ')]
 const copied=plain!==''&&citations.some(s=>normalized(s)===plain)
 const shuffled=words.length>5&&citations.some(s=>normalized(s).split(' ').sort().join(' ')===words.slice().sort().join(' '))
 const repetition=words.length>=12&&new Set(words).size<=3
 const concerns=[]
 const exact=numberCheck(q,a)
 let inconsistent=false
 const blank=!plain
 if(blank)concerns.push('A resposta não contém palavras nem números. O rascunho não é corrigido.')
 if(copied||shuffled)concerns.push('As palavras coincidem com o material de referência. Explique a ideia com sua própria construção.')
 if(repetition)concerns.push('O texto repete poucos termos. Mostre a relação entre eles em uma frase.')
 if(exact&&!exact.match)concerns.push(exact.message)
 // Contradições sinalizadas apenas como convite à conferência. Uma
 // negação pode ser legítima e um cálculo pode citar uma hipótese falsa.
 if(/\b(nao|nunca|exceto|porem|embora|salvo)\b/.test(plain))concerns.push('Confira a negação ou a ressalva. Ela muda o sentido do que você concluiu?')
 if(q.exact){
   const stated=[...plain.matchAll(/\b(\d+)\s+livros?\b/g)].map(m=>Number(m[1]))
   if(stated.length&&!stated.includes(q.exact.value))concerns.push('O número associado a livros na frase pode divergir do resultado. Compare a quantidade inicial e a final.')
   if(!/\blivros?\b/.test(plain))concerns.push('Verifique se sua resposta indica a unidade da quantidade.')
   for(const [,lhs,op,b,c] of a.text.matchAll(/(?<![\d.,+-])(\d{1,6})\s*([+−-])\s*(\d{1,6})\s*=\s*(\d{1,6})(?![\d.,]\d)/g)){
     if(Number(lhs)+(op==='+'?1:-1)*Number(b)!==Number(c)){
       inconsistent=true
       concerns.push('A igualdade '+lhs+' '+op+' '+b+' = '+c+' não confere. Verifique se é a sua conta final ou uma hipótese que você descartou.')
       break
     }
   }
 }
 const advice=[
   'Identifique a frase que fornece o dado solicitado.',
   'Mostre onde você explicou o motivo ou a conta.',
   'Confira a ordem dos passos e o efeito de cada um.',
   'Procure uma justificativa para cada conclusão.',
   'Verifique se todas as partes do caso receberam uma resposta.',
   'Diga quando sua escolha seria melhor do que a alternativa.',
   'Aponte a evidência que sustenta a decisão e explicite um limite.'
 ]
 return {blank,inconsistent,copied:copied||shuffled,exact,concerns,advice:advice[q.level-1],
   blocked:blank||copied||shuffled||repetition,confidence:'Pendente de verificação',passed:false}
}

// Essas pontuações são declaradas pelo estudante. Os totais e os cortes
// são sempre recalculados a partir dos itens e das evidências originais.
export function essaySummary(questions,answers,marks){
 let points=0,max=0,complete=true,criticalMissing=false,blocked=false
 const reports=questions.map((q,i)=>{
   const result=essaySignals(q,answers[i])
   blocked||=result.blocked||result.inconsistent||result.exact?.match===false
   const criteria=q.criteria.map((rule,j)=>{
     const {value,quote}=marks[i][j]
     const evidence=quote.trim()
     const ready=integer(value,rule.points)&&(value===0||!!evidence&&answers[i].text.includes(evidence))&&(!result.blocked||value===0)
     const score=ready?value:0
     complete&&=ready
     criticalMissing||=rule.critical&&score<rule.points
     points+=score
     max+=rule.points
     const label=!ready?'A conferir':!value?'Ausente':value===rule.points?'Atendido':'Parcial'
     return {score,ready,label}
   })
   return {result,criteria,points:criteria.reduce((n,c)=>n+c.score,0),max:sum(q.criteria)}
 })
 const selfTarget=complete&&points*5>=max*4&&!criticalMissing&&!blocked
 const historical=questions[0].mode==='rfb'&&complete?points*2>=max:null
 return {points,max,reports,complete,criticalMissing,blocked,selfTarget,historical,passed:false}
}

function indexBank(bank){
 const entries=new Map()
 for(const q of bank){
   const technical=q.mode==='rfb'
   const key=technical?'RFB.'+q.role+'.'+q.form:q.id
   const set=entries.get(key)||{key,items:[],version:q.version,mode:q.mode,
     title:technical?roles[q.role]+' · Caderno '+q.form:q.title}
   set.items.push(q)
   entries.set(key,set)
 }
 for(const {items,version,mode} of entries.values()){
   items.sort((a,b)=>(a.order??0)-(b.order??0))
   const total=mode==='rfb'&&items[0].role==='auditor'?2:1
   requirement(items.length===total&&items.every((q,i)=>q.version===version&&sum(q.criteria)===(mode==='rfb'?30:100)&&
     (mode!=='rfb'||q.order===i+1)))
 }
 return entries
}
const blankAnswer=()=>({plan:'',text:'',quantity:'',caret:0,scroll:0,planCaret:0,planScroll:0})
const emptyMarks=q=>q.criteria.map(()=>({value:null,quote:''}))
function validateLab(lab,index){
 if(lab===undefined)return
 requirement(obj(lab,['version','filter','active','history'])&&lab.version===1&&Array.isArray(lab.history))
 const f=lab.filter
 requirement(obj(f,['band','level','mode','genre','minutes'])&&Object.hasOwn(bands,f.band)&&
  integer(f.level,7)&&['practice','exam'].includes(f.mode)&&string(f.genre,160)&&times.includes(f.minutes))
 const seen=new Set()
 for(const h of lab.history){
   requirement(obj(h,['id','when','key','version','answers','marks','notes','minutes','started'])&&
    typeof h.id==='string'&&/^[a-z0-9-]{6,82}$/i.test(h.id)&&!seen.has(h.id)&&integer(h.when,8640000000000000)&&
    integer(h.started,h.when)&&times.includes(h.minutes)&&string(h.notes,2000))
   seen.add(h.id)
   const entry=index.get(h.key)
   requirement(entry&&h.version===entry.version&&Array.isArray(h.answers)&&Array.isArray(h.marks)&&
     h.answers.length===entry.items.length&&h.marks.length===entry.items.length)
   for(const [i,q] of entry.items.entries()){
     const a=h.answers[i],marks=h.marks[i]
     requirement(obj(a,['text','quantity'])&&string(a.text,maxAnswer)&&string(a.quantity,22)&&
       (!a.quantity||q.exact)&&Array.isArray(marks)&&marks.length===q.criteria.length)
     for(const [j,m] of marks.entries())requirement(obj(m,['value','quote'])&&
       (m.value===null||integer(m.value,q.criteria[j].points))&&string(m.quote,500))
   }
 }
 if(lab.active!==null){
   const a=lab.active
   requirement(obj(a,['key','when','version','answers','pos','panel','minutes'])&&integer(a.when,8640000000000000)&&times.includes(a.minutes))
   const entry=index.get(a.key)
   requirement(entry&&entry.version===a.version&&integer(a.pos,entry.items.length-1)&&integer(a.panel,2)&&
    Array.isArray(a.answers)&&a.answers.length===entry.items.length)
   a.answers.forEach((r,i)=>requirement(obj(r,Object.keys(blankAnswer()))&&string(r.text,maxAnswer)&&string(r.plan,8000)&&
     string(r.quantity,22)&&(!r.quantity||entry.items[i].exact)&&integer(r.caret,r.text.length)&&integer(r.planCaret,r.plan.length)&&
     integer(r.scroll,1e7)&&integer(r.planScroll,1e7)))
 }
}


export function createEssayLab({bank,getState,save,go,render,notify,esc,link,button,back,title,icon,download,uid,pop}){
 const index=indexBank(bank)
 const regular=Array.from(index.values()).filter(e=>e.mode!=='rfb')
 const technical=Array.from(index.values()).filter(e=>e.mode==='rfb')
 const state=()=>getState().writingLab??initial()
 const ensure=()=>getState().writingLab??=initial()
 const validate=x=>validateLab(x.writingLab,index)
 const action=(name,label,style='btn',attrs='')=>`<button type="button" class="${style}" data-essay="${esc(name)}" ${attrs}>${esc(label)}</button>`
 const open=(key,label,style='btn')=>link('escrita/'+key,esc(label),style)
 const routeReview=h=>open('ver/'+h.id,'Ver entrega de '+date(h.when),'inline')
 const refs=()=>`<details class="elRefs"><summary>Referências da FGV · abrem em outra aba</summary>
   <p><a href="${edital}" class="inline" target="_blank" rel="noreferrer">Edital consolidado · item 9.7</a></p>
   <p><a href="${espelho}" class="inline" target="_blank" rel="noreferrer">Espelho da banca de 2023</a></p></details>`
 const practice=q=>q.mode==='practice'
 const earlier=key=>state().history.filter(h=>h.key===key)
 const detail=q=>bands[q.band][0]+' · D'+q.level+' · '+q.genre
 const voice=(label)=>button('voice',icon('Volume2',17)+label,'btn ghost')
 const option=(value,label,current)=>`<option value="${esc(value)}" ${value===current?'selected':''}>${esc(label)}</option>`
 const select=(name,label,opts,current)=>`<label>${esc(label)}<select data-essay-filter="${name}">${opts.map(([v,l])=>option(v,l,current)).join('')}</select></label>`
 const picker=(f)=>select('minutes','Meta de tempo',times.map(m=>[m,m?m+' minutos':'Sem cronômetro']),f.minutes)
 const status=()=>`<small id="elStatus" role="status">Alterações salvas automaticamente neste navegador, se houver espaço.</small>`
 function resume(discard=true){
   const a=state().active
   if(!a)return ''
   return `<div class="card prose elResume"><b>Escrita em andamento</b><p>${esc(index.get(a.key).title)} · Questão ${a.pos+1} de ${a.answers.length}</p>
   ${open(a.key,'Continuar escrevendo')}${discard?action('discard','Descartar rascunho','inline danger'):''}</div>`
 }
 function card(e){
   const q=e.items[0],n=earlier(e.key).length
   return `<article class="card prose elPromptCard">
     <small>${esc(detail(q))}</small><h3>${esc(e.title)}</h3>
     <p>${e.items.length} ${e.items.length===1?'questão':'questões'} · ${e.items.reduce((n,m)=>n+sum(m.criteria),0)} pontos${n?' · Já utilizada':''}</p>
     ${open(e.key,state().active?.key===e.key?'Retomar':'Conhecer proposta','btn ghost')}
   </article>`
 }
 function hub(){
   const {filter:f,history}=state()
   const genres=[...new Set(regular.map(e=>e.items[0].genre))].sort((a,b)=>a.localeCompare(b,'pt-BR'))
   const results=regular.filter(({items:[q]})=>q.band===f.band&&(!f.level||q.level===f.level)&&q.mode===f.mode&&(!f.genre||q.genre===f.genre))
   return back('redacao','Oficinas de discursivas')+
     title('Aprova Escrita','Treine uma habilidade ou responda sem dicas. Os textos ficam neste dispositivo.',open('receita','Receita Federal','btn ghost'))+
     resume()+`<section class="card prose"><h2>Escolha uma proposta</h2>
     <p>Você pode começar por qualquer faixa. Ela orienta a prática e não altera o seu perfil de concurso.</p>
     <div class="elFilters">
     ${select('band','Faixa de preparação',Object.entries(bands).map(([k,v])=>[k,v[0]]),f.band)}
     ${select('level','Habilidade',[[0,'Todos os níveis'],...operations.map((v,i)=>[i+1,'D'+(i+1)+' · '+v])],f.level)}
     ${select('mode','Objetivo',[['practice',choices.practice],['exam',choices.exam]],f.mode)}
     ${select('genre','Gênero',[['','Todos os gêneros'],...genres.map(g=>[g,g])],f.genre)}
     ${picker(f)}</div>
     <p class="sub">${esc(bands[f.band][2])} Extensão sugerida de treino · ${esc(bands[f.band][1])}. O tempo é opcional e não interrompe sua resposta.</p>
     <p role="status">${results.length} ${results.length===1?'proposta encontrada':'propostas encontradas'}.</p>
     ${results.length?'':action('clear','Mostrar todos os gêneros e níveis','btn ghost')}</section>
     <section class="block elGrid" aria-label="Propostas de escrita">${results.map(card).join('')}</section>
     <section class="block"><h2>Entregas e reescritas</h2>
     ${history.length?`<div class="card rows">${history.slice().reverse().map(h=>open('ver/'+h.id,index.get(h.key).title+' · '+date(h.when),'row elHistory')).join('')}</div>`:'<p>Ao entregar, você poderá ler o espelho, conferir seus pontos e comparar versões aqui.</p>'}</section>`
 }
 const rfbInfo=()=>`<p><strong>Simulado parcial · temas da Aprova</strong></p>
   <p>Referência histórica da FGV, edital da Receita Federal 01/2022. A prova de conhecimentos específicos exigia escrita à mão. As questões e os critérios aqui são autorais.</p>
   <p>Treine aspectos de Direito Administrativo e Constitucional. Temas tributários, previdenciários e aduaneiros e outros blocos do edital não estão cobertos neste recorte.</p>
   <p>Auditor-Fiscal respondia duas questões de 30 pontos. Analista-Tributário respondia uma de 30. A eliminação ocorria abaixo de 50% do total da discursiva. As demais condições do concurso não são simuladas. A meta da Aprova é de 80% com critérios essenciais atendidos.</p>${refs()}`
 function receita(){
   return back('escrita','Aprova Escrita')+title('Receita Federal','Pratique por cargo, sem dicas durante o caderno.')+resume()+
     `<section class="card prose">${rfbInfo()}${picker(state().filter)}</section>`+
     Object.entries(roles).map(([k,label])=>`<section class="block"><h2>${label}</h2><div class="elGrid">${technical.filter(e=>e.items[0].role===k).map(card).join('')}</div></section>`).join('')
 }
 function intro(entry){
   const {mode,key,items}=entry,q=items[0]
   const history=earlier(key),active=state().active
   return back(mode==='rfb'?'escrita/receita':'escrita',mode==='rfb'?'Receita Federal':'Aprova Escrita')+title(entry.title,choices[mode])+
     `<section class="card prose">${mode==='rfb'?rfbInfo():`<p>${esc(detail(q))} · ${operations[q.level-1]}</p>`}
       <h2>Como funciona</h2>
       <ol><li>Leia o pedido e planeje se quiser. Só a resposta definitiva entra na correção.</li>
       <li>${practice(q)?'No treino, você pode abrir o exemplo e os apoios.':'O espelho e os critérios detalhados só aparecem após entregar o caderno inteiro. Responda a todos os pedidos e confira os fundamentos da conclusão.'} É possível pausar e retomar.</li>
       <li>Ao entregar, compare o texto com os critérios e destaque os trechos que justificam seus pontos. O resultado é uma autoavaliação. Para validar o sentido, peça uma leitura humana.</li></ol>
       <p>Meta de 80% e pontuação integral em cada critério essencial. Esta prática não libera módulos.</p>
       ${items.map((m,i)=>`<details><summary>Questão ${i+1} · ${sum(m.criteria)} pontos</summary><ul>${m.criteria.map((c,j)=>`<li>${practice(q)?esc(c.label):'Critério '+(j+1)} · ${c.points} pts${c.critical?' · essencial':''}</li>`).join('')}</ul></details>`).join('')}
       ${picker(state().filter)}
       ${history.length?'<p>Você já respondeu a esta proposta. Ela será uma repetição.</p>':''}
       ${active?'<p>Retome a escrita já iniciada ou descarte o rascunho para trocar de proposta.</p>':`<div class="actions">${action('start',practice(q)?'Começar treino':'Iniciar caderno')}</div>`}
       ${history.length?routeReview(history.at(-1)):''}</section>`+resume()
 }
 function prompt(q,i,print=false){
   return `<h2>Questão ${i+1}</h2><p class="preserve">${esc(q.context)}</p><p class="preserve"><strong>${esc(q.command)}</strong></p>
     <ol class="elTasks">${q.steps.map((s,j)=>`<li>${esc(s)}${print?'':action('respond','Escrever sobre o pedido '+(j+1),'inline')}</li>`).join('')}</ol>`
 }
 function editor(entry,a){
   const {items,mode}=entry,i=a.pos,q=items[i],r=a.answers[i]
   return back('escrita','Pausar e voltar')+title(entry.title,choices[mode]+' · '+detail(q))+
    `<div class="elScreen">
    <div class="elBar">
      ${items.length>1?`<div class="actions" role="group" aria-label="Questões do caderno">${items.map((_,j)=>action('item-'+j,'Questão '+(j+1)+(a.answers[j].text.trim()?' · escrita':''),'btn ghost','aria-pressed="'+(i===j)+'"')).join('')}</div>`:''}
      <div class="actions">${action('print','Imprimir folha','inline')}${a.minutes?action('clock','Consultar tempo','inline'):''}</div>
    </div>
    <div class="elSegments" role="group" aria-label="Área do editor">${panels.map((name,j)=>action('panel-'+j,name,'btn ghost','aria-controls="elPane'+j+'" aria-pressed="'+(j===a.panel)+'"')).join('')}</div>
    <div class="elColumns" data-visible="${a.panel}">
      <section class="card prose elPane" id="elPane0" tabindex="-1">
        ${voice('Ouvir proposta')}
        <div id="essayPrompt">${prompt(q,i)}</div>
        ${practice(q)?`<details><summary>O que esta proposta avalia</summary><ul>${q.criteria.map(c=>`<li>${esc(c.label)} · ${c.points} pontos${c.critical?' · essencial':''}</li>`).join('')}</ul></details>
        <details><summary>Tenho dificuldade em começar</summary><p>${esc(q.help)}</p>
          <details><summary>Ver um exemplo de resposta</summary><p class="preserve">${esc(q.model)}</p><p>${esc(q.alternative)}</p></details>
        </details>`:''}
      </section>
      <div class="elStack">
      <section class="card prose elPane" id="elPane1">
        <h2>Rascunho opcional</h2><p id="elPlanHelp">Use palavras-chave para organizar suas ideias. Este espaço fica fora da correção e é apagado ao entregar.</p>
        <label>Meu plano<textarea id="elPlan" maxlength="8000" rows="4" aria-describedby="elPlanHelp">${esc(r.plan)}</textarea></label>
      </section>
      <section class="card prose elPane" id="elPane2">
        <h2>Resposta definitiva</h2>
        <p class="sub">${mode==='rfb'?'Sem limite de linhas nesta simulação.':'Sugestão de treino · '+esc(bands[q.band][1])+'.'} As linhas na tela não equivalem às manuscritas.</p>
        ${q.exact?`<label>Resultado numérico em ${esc(q.exact.unit)}<input id="elNumber" type="text" inputmode="decimal" maxlength="22" value="${esc(r.quantity)}"></label>`:''}
        <label>Minha resposta<textarea id="elText" rows="12" maxlength="${maxAnswer}" aria-describedby="elCount">${esc(r.text)}</textarea></label>
        <p id="elCount">${count(r.text)} · limite técnico de 16.000 caracteres</p>
      </section>
      </div>
    </div>
    <div class="elBar">${status()}<div class="actions">
       ${items.length>1&&i<items.length-1?action('item-'+(i+1),'Próxima questão','btn ghost'):''}
       ${action('submit','Revisar e entregar')}</div></div>
    </div>
    <div class="elPaper">${items.map((m,j)=>`<section>${prompt(m,j,true)}<ol>${Array.from({length:20},()=>'<li></li>').join('')}</ol></section>`).join('')}</div>`
 }


 function summary(total){
   const numeric=total.complete?`${total.points} de ${total.max} · ${display(total.points*100/total.max)}%${total.points*100%total.max?' (aproximado)':''}`:'Autoavaliação em andamento'
   const specific=total.historical===null?'':`<p>Referência histórica da discursiva · ${total.historical?'atingiu pelo menos metade':'abaixo da metade'} pela sua pontuação declarada. Não é uma nota oficial.</p>`
   const advice=!total.complete?'Confira cada critério abaixo. Para justificar pontos, cole ou selecione um trecho da sua resposta. Se não o encontrar, marque zero.':
     total.blocked?'Reveja os alertas sobre a resposta ou a conta.':total.criticalMissing?'Reveja os critérios essenciais que ficaram incompletos.':
       total.selfTarget?'Você registrou pelo menos 80% e atendeu aos critérios essenciais.':'Reveja os critérios com perda de pontos para chegar à meta de 80%.'
   return `<h2>${numeric}</h2>${specific}<p>${advice}</p><b>Domínio pendente de verificação</b>
     <p>A soma é exata. As sugestões automáticas são pistas para conferir. O sentido da resposta precisa de leitura humana. Esta autoavaliação não concede crédito de domínio.</p>`
 }
 function citation(q){
   const ref=q.source
   if(!ref||!/^https:\/\/www\.planalto\.gov\.br\//.test(ref.url))return ''
   return `<p>Marco de referência · ${esc(ref.asOf)}. <a target="_blank" rel="noreferrer" class="inline" href="${esc(ref.url)}">${esc(ref.title)} (abre em outra aba)</a>. Confira a redação vigente na data do caso.</p>`
 }
 function criterion(q,h,i,j,report){
   const c=q.criteria[j],mark=h.marks[i][j],name=i+'-'+j
   const choices=Array.from({length:c.points+1},(_,n)=>option(n,n+' de '+c.points,mark.value)).join('')
   return `<section class="elRubric"><h4>${j+1}. ${esc(c.label)} · ${c.points} pontos${c.critical?' · essencial':''}</h4>
     <p>${esc(c.expected)}</p>
     ${report.result.blocked?'<p>Sem atribuição positiva automática. Marque zero ou reescreva a resposta.</p>':
       `<label>Trecho da minha resposta<textarea rows="2" maxlength="500" data-quote="${name}">${esc(mark.quote)}</textarea></label>
       ${action('quote-'+name,'Usar trecho selecionado','inline')}`}
     <label>Pontos que atribuo<select data-mark="${name}">
     ${option('','Conferir',mark.value===null?'':null)}${report.result.blocked?option(0,'0 de '+c.points,mark.value):choices}</select></label>
     <p class="elSignal" id="elSignal-${name}">${esc(report.criteria[j].label)}</p></section>`
 }
 function reviewItem(q,h,i,report,previous){
   const response=h.answers[i],r=report.result
   return `<section class="block card prose">
     <h2>Questão ${i+1} · ${esc(q.title)}</h2>
     <details><summary>Reler o que foi pedido</summary>${prompt(q,i,true)}</details>
     <label>Minha resposta entregue<textarea data-response="${i}" rows="6" readonly>${esc(response.text)}</textarea></label>
     ${r.exact?`<p><b>Conferência do número</b> · ${esc(response.quantity||'Sem valor informado')}. ${esc(r.exact.message)}</p>`:''}
     ${previous?`<details><summary>Comparar com a entrega anterior</summary>
       <p>${date(previous.when)} · ${count(previous.answers[i].text)}</p>
       <p class="preserve">${esc(previous.answers[i].text||'Em branco')}</p>
       <p>Agora · ${count(response.text)}. Qual pedido você desenvolveu melhor nesta versão?</p></details>`:''}
     <h3>Primeiro, confira o conteúdo</h3><p>${esc(r.advice)}</p>
     ${r.concerns.length?`<ul>${r.concerns.map(c=>'<li>'+esc(c)+'</li>').join('')}</ul>`:''}
     <p><b>Erro a evitar</b> · ${esc(q.pitfall)}</p>
     <details><summary>Ver respostas comentadas e outra solução possível</summary>
       <h4>Exemplo completo</h4><p class="preserve">${esc(q.model)}</p>
       <h4>Outro caminho aceito</h4><p>${esc(q.alternative)}</p>
       <h4>Exemplo parcial</h4><p>${esc(q.partial)}</p>
       <h4>Resposta inadequada</h4><p>${esc(q.poor)}</p>
       <p>Use os critérios para localizar a diferença entre as respostas.</p>
     </details>
     ${citation(q)}
     <p>${link('topico/'+q.topicId,'Rever assunto da proposta','inline')} · ${esc(q.id)} · versão ${q.version}</p>
     <h3>Espelho da Aprova · ${report.max} pontos</h3>
     <p>Marque os pontos que o texto sustenta. Se a resposta for válida por outro caminho, registre a justificativa no campo de dúvidas.</p>
     ${q.criteria.map((c,j)=>criterion(q,h,i,j,report)).join('')}
     <p id="elSub-${i}">${report.points} de ${report.max} pontos justificados até agora.</p>
     ${q.referenceScale?`<details><summary>Comparar com a escala didática de 30 pontos</summary>
        <p>Esta referência alternativa não entra no total.</p><ul>${q.referenceScale.map(c=>`<li>${esc(c.label)} · ${c.points} pontos. ${esc(c.expected)}</li>`).join('')}</ul></details>`:''}
   </section>`
 }
 function review(h){
   const entry=index.get(h.key),q=entry.items[0],timeline=earlier(h.key),n=timeline.indexOf(h)
   const total=essaySummary(entry.items,h.answers,h.marks)
   const next=entry.mode==='rfb'?technical.find(e=>e.key!==entry.key&&e.items[0].role===q.role):
    regular.find(e=>e.mode===entry.mode&&e.items[0].band===q.band&&e.items[0].level===q.level+1)
   return back('escrita','Aprova Escrita')+
     title(entry.title,'Entrega '+(n+1)+' · '+date(h.when),voice('Ouvir resumo'))+
     `<div id="essayReview"><section class="card prose" id="elTotal">${summary(total)}</section></div>
     ${entry.items.map((m,i)=>reviewItem(m,h,i,total.reports[i],timeline[n-1])).join('')}
     <section class="block card prose"><h2>Reescrever com um objetivo</h2>
     <label>Minhas dúvidas ou pedido de revisão<textarea id="elNotes" maxlength="2000" rows="3">${esc(h.notes)}</textarea></label>
     <p>Registre uma discordância, um trecho alternativo ou a mudança que pretende fazer. Você pode baixar a revisão e escolher com quem compartilhá-la. Nada é enviado.</p>
     ${status()}
     <div class="actions">${action('refresh','Conferir minha pontuação','btn ghost')}
     ${action('download','Baixar para revisão','btn ghost')}
     ${state().active?'':action('rewrite','Reescrever esta versão')}
     ${next?open(next.key,'Experimentar outro caso','inline'):open('','Escolher outro nível','inline')}</div></section>`+resume()
 }
 function page(id='',idx=''){
   const a=state().active
   let body
   if(id==='receita')body=receita()
   else if(id==='ver'){
     const h=state().history.find(h=>h.id===idx)
     body=h&&h.key===a?.key&&index.get(a.key).mode!=='practice'?
       title('Caderno em andamento','Conclua a escrita atual antes de consultar o espelho desta proposta.')+resume():
       h?review(h):hub()
   }else{
     const e=index.get(id)
     body=e?(a?.key===id?editor(e,a):intro(e)):hub()
   }
   return `<div class="essayLab" data-entry="${esc(id)}" data-reference="${esc(idx)}">${body}</div>`
 }
 function start(key,previous){
   const lab=ensure(),entry=index.get(key)
   if(lab.active||!entry)return
   lab.active={key,version:entry.version,when:Date.now(),pos:0,panel:0,minutes:lab.filter.minutes,
    answers:entry.items.map((q,i)=>({...blankAnswer(),...previous?.answers[i]}))}
   save()
   go('escrita/'+key)
 }
 function complete(active){
   const lab=ensure()
   if(lab.active!==active)return
   const entry=index.get(active.key)
   const h={id:uid(),key:active.key,version:entry.version,when:Math.max(Date.now(),active.when),
    minutes:active.minutes,started:active.when,answers:active.answers.map(({text,quantity})=>({text,quantity})),
    marks:entry.items.map(emptyMarks),notes:''}
   lab.history.push(h)
   lab.active=null
   save()
   go('escrita/ver/'+h.id)
 }
 function reportFile(h){
   const {items,title}=index.get(h.key)
   const info=essaySummary(items,h.answers,h.marks)
   const out=[title,date(h.when),'Autoavaliação pessoal · domínio pendente de verificação',
    info.complete?info.points+' de '+info.max:'Conferência incompleta']
   items.forEach((q,i)=>{
     const a=h.answers[i]
     out.push('',q.id+' v'+q.version,q.context,q.command,...q.steps,'','Resposta',a.text)
     if(q.exact)out.push('Campo numérico · '+a.quantity,info.reports[i].result.exact.message)
     for(const [j,c] of q.criteria.entries())out.push('',c.label+' · '+info.reports[i].criteria[j].label+
       ' · '+info.reports[i].criteria[j].score+'/'+c.points,c.expected,'Trecho · '+h.marks[i][j].quote)
     out.push('','Exemplo comentado',q.model,q.alternative,q.pitfall)
   })
   out.push('','Dúvidas e pedido de revisão',h.notes)
   download('Revisao-escrita-'+h.id+'.txt',out.join('\n'))
 }


 function bind(){
   const root=document.querySelector('.essayLab')
   if(!root)return
   const {entry:key,reference}=root.dataset
   const find=selector=>root.querySelector(selector)
   const lab=ensure(),a=lab.active
   const h=key==='ver'&&find('#elTotal')?lab.history.find(row=>row.id===reference):null
   const saveNow=()=>{
     save()
     const msg=find('#elStatus')
     const text=document.querySelector('#storage:not([hidden])')?'Salvamento suspenso. Exporte uma cópia.':'Alterações salvas neste navegador.'
     if(msg&&msg.textContent!==text)msg.textContent=text
   }
   const showPanel=(j)=>{
     if(!a||key!==a.key)return
     a.panel=j
     find('.elColumns').dataset.visible=String(j)
     panels.forEach((_,k)=>find('[data-essay="panel-'+k+'"]').setAttribute('aria-pressed',String(j===k)))
     saveNow()
     const target=find(['#elPane0','#elPlan','#elText'][j])
     target.focus()
     target.scrollIntoView({block:'nearest'})
   }
   function progress(){
     if(!h)return
     const total=essaySummary(index.get(h.key).items,h.answers,h.marks)
     find('#elTotal').innerHTML=summary(total)
     total.reports.forEach((r,i)=>{
       find('#elSub-'+i).textContent=r.points+' de '+r.max+' pontos justificados até agora.'
       r.criteria.forEach((c,j)=>{
         const mark=h.marks[i][j]
         find('#elSignal-'+i+'-'+j).textContent=!c.ready&&mark.value>0?'Copie um trecho exato dessa resposta para justificar os pontos.':c.label
       })
     })
   }
   function confirm(title,message,label,fn){
     pop(title,`<p>${esc(message)}</p><div class="actions">${button('close','Voltar','btn ghost')}${action('confirm',label)}</div>`)
     document.querySelector('#modal [data-essay=confirm]').addEventListener('click',fn,{once:true})
   }
   function capture(i,j){
     const box=find('[data-response="'+i+'"]')
     const quote=box.value.slice(box.selectionStart,box.selectionEnd).trim()
     if(!quote||quote.length>500){
       box.focus()
       notify('Selecione até 500 caracteres na sua resposta ou cole um trecho no critério.')
       return
     }
     h.marks[i][j].quote=quote
     find('[data-quote="'+i+'-'+j+'"]').value=quote
     saveNow()
     progress()
     find('[data-mark="'+i+'-'+j+'"]').focus()
   }
   if(a&&a.key===key){
     const answer=a.answers[a.pos]
     for(const [selector,field,caret,scroll] of [['#elPlan','plan','planCaret','planScroll'],['#elText','text','caret','scroll']]){
       const box=find(selector)
       // HTML descarta a primeira quebra de linha de textarea. Reponha o texto literal.
       box.value=answer[field]
       box.setSelectionRange(answer[caret],answer[caret])
       box.scrollTop=answer[scroll]
       function sync(){
         answer[field]=box.value
         answer[caret]=box.selectionEnd
         answer[scroll]=Math.max(0,Math.round(box.scrollTop))
         if(field==='text')find('#elCount').textContent=count(box.value)+' · limite técnico de 16.000 caracteres'
         saveNow()
       }
       box.addEventListener('input',sync)
       box.addEventListener('blur',sync)
     }
     find('#elNumber')?.addEventListener('input',e=>{answer.quantity=e.target.value;saveNow()})
   }
   if(h){
     root.querySelectorAll('[data-response]').forEach(box=>{box.value=h.answers[Number(box.dataset.response)].text})
     find('#elNotes').value=h.notes
     find('#elNotes').addEventListener('input',e=>{h.notes=e.target.value;saveNow()})
     root.querySelectorAll('[data-quote]').forEach(box=>{
       const [i,j]=box.dataset.quote.split('-').map(Number)
       box.value=h.marks[i][j].quote
       box.addEventListener('input',()=>{h.marks[i][j].quote=box.value;saveNow();progress()})
     })
     root.querySelectorAll('[data-mark]').forEach(box=>{
       const [i,j]=box.dataset.mark.split('-').map(Number)
       box.addEventListener('change',()=>{h.marks[i][j].value=box.value===''?null:Number(box.value);saveNow();progress()})
     })
     progress()
   }
   root.querySelectorAll('[data-essay-filter]').forEach(control=>control.addEventListener('change',()=>{
     const field=control.dataset.essayFilter
     lab.filter[field]=['level','minutes'].includes(field)?Number(control.value):control.value
     if(field==='band'||field==='mode')lab.filter.genre=''
     saveNow()
     render(true)
     document.querySelector('[data-essay-filter="'+field+'"]')?.focus()
   }))
   root.addEventListener('click',e=>{
     const control=e.target.closest('[data-essay]')
     if(!control)return
     const [name,i,j]=control.dataset.essay.split('-')
     switch(name){
       case 'start':start(key);break
       case 'clear':lab.filter.genre='';lab.filter.level=0;saveNow();render(true);document.querySelector('[data-essay-filter=level]')?.focus();break
       case 'discard':
         confirm('Descartar escrita em andamento?','O plano e a resposta ainda não entregues serão apagados. Entregas anteriores ficarão disponíveis.','Descartar escrita',()=>{
           if(lab.active!==a)return
           lab.active=null;save();go('escrita')
         });break
       case 'item':a.pos=Number(i);a.panel=0;save();render();break
       case 'panel':showPanel(Number(i));break
       case 'respond':showPanel(2);break
       case 'clock':pop('Sua meta de tempo',`<p>Decorreram ${Math.max(0,Math.floor((Date.now()-a.when)/60000))} minutos desde o início, incluindo pausas. A meta é de ${a.minutes} minutos. Você pode continuar sem penalidade.</p>`);break
       case 'print':window.print();break
       case 'submit':{
         const empty=a.answers.flatMap((r,k)=>r.text.trim()?[]:[k+1])
         const warn=empty.length?'Questões em branco · '+empty.join(', ')+'. ':'Todas as questões têm texto. '
         confirm('Entregar o caderno?',warn+'Confira se respondeu a cada pedido. Somente a resposta definitiva será guardada. O plano será apagado e você poderá reescrever em outra versão.','Confirmar entrega',()=>complete(a))
         break
       }
       case 'quote':capture(Number(i),Number(j));break
       case 'refresh':progress();find('#elTotal').tabIndex=-1;find('#elTotal').focus();find('#elTotal').scrollIntoView({block:'start'});break
       case 'rewrite':start(h.key,h);break
       case 'download':reportFile(h);break
     }
   })
 }
 return {page,bind,validate,resume:()=>resume(false)}
}
