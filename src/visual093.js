// Pictogramas próprios em grade de 24 unidades. As chaves são rotas reais.
// Os nomes acessíveis e o estado atual pertencem ao link, nunca ao desenho.
export const pictograms093={
 inicio:'M3 10 12 3l9 7v10h-6v-7H9v7H3Z',
 materias:'M3 4h4v16H3Zm6 0h4v16H9Zm6 2 3-1 4 14-3 1ZM4 8h2m4 8h2',
 reverso:'M8 6H3l4-4M3 6h13a5 5 0 0 1 5 5M16 18h5l-4 4m4-4H8a5 5 0 0 1-5-5M10 10a2 2 0 1 1 3 1.7q-1 .5-1 1.3m0 2h.01',
 praticar:'m3 5 2 2 3-4m3 2h10M3 12l2 2 3-4m3 2h10M3 19l2 2 3-4m3 2h10',
 habilidades:'M3 17a10 10 0 1 1 18 0M12 4v3M4 10l2 1m14-1-2 1m-5 3 3-5m-2 7a2 2 0 1 1-4 0 2 2 0 0 1 4 0ZM4 20h16',
 editais:'M3 19V4h7l2 3h8v3M3 20l3-10h16l-3 10H3Zm6-6h6',
 tribunais:'M2 8 12 3l10 5H2Zm3 3v6m5-6v6m4-6v6m5-6v6M3 18h18M2 21h20',
 simulados:'M13 21H4V4h4m8 0h3v6M8 2h8v4H8ZM7 10h5m-5 4h3m12 3a5 5 0 1 1-10 0 5 5 0 1 1 10 0Zm-5-3v3l2 1',
 redacao:'M17 20H3V4h10M6 9h4m-4 4h2m3 4 1-4 8-8 2 2-8 9Z',
 evolucao:'M3 3v17h18M6 15l5-5 3 3 7-8m-5 0h5v5',
 flashcards:'M3 16 1 5l15-3 1 3M6 8h16v13H6Zm4 4h8m-8 4h5',
 erros:'M12 7C9 4 5 4 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 2Zm0 0v13m5-11v3m0 3h.01M5 9h4m-4 4h3',
 caderno:'M5 3h15v18H5ZM3 7h4m-4 5h4m-4 5h4m5-14v10l2.5-2L17 13V3',
 fontes:'M10 21H4V3h10l5 5v3m-5-8v5h5M8 8h2m-2 4h2m9 4a4 4 0 1 1-8 0 4 4 0 1 1 8 0Zm-1 3 4 3'
}
export function nav093(id){
 return `<svg aria-hidden="true" focusable="false" class="pic093" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8"><path d="${pictograms093[id]}"/></svg>`
}
const money=n=>'R$ '+(n/100).toLocaleString('pt-BR',{minimumFractionDigits:2,maximumFractionDigits:2})
export function changeRows093({base,peak,final}){
 const max=Math.max(base,peak,final)
 const rel=(x,y)=>x===y?'Igual à etapa anterior.':money(Math.abs(x-y))+(x>y?' a mais.':' a menos.')
 return [base,peak,final].map((amount,i)=>({
   label:['Saldo inicial','Após o aumento','Após o desconto'][i],
   value:money(amount),amount,width:max?100*amount/max:0,
   difference:i?rel(amount,i===1?base:peak):'Primeira base de cálculo.'
 }))
}
export const percent093='D08.M07.T01'
export function visualUI093({getState,esc,link,icon,title,reader,subjects,byId,depthData,art093,artPaper093,
   artLabels093,scenes093,labs093,lab093,bindLabs093,tutorGuard,humanize}){
 const prefs=()=>getState().profile
 const canTeach=()=>!tutorGuard(getState())
 const ambient=()=>!prefs().hideCovers093&&!prefs().quietScreen&&!prefs().focusMode
 const textMode=()=>prefs().noVisual093||prefs().tables093
 const isLab=id=>Object.hasOwn(labs093,id)
 const featured=Object.fromEntries(Object.keys(scenes093).map(id=>[id.slice(0,3),id]))
 const allLabs={...labs093,[percent093]:{title:'Aumento e desconto',kind:'Porcentagem'}}
 const imageData=new Map()
 let watcher
 function art(id,where='subject'){
   if(!ambient()||!Object.hasOwn(artLabels093,id))return ''
   const bg=artPaper093(id)
   return `<span class="cover093 ${where}093" aria-hidden="true" style="--paper:${/^#[\da-f]{6}$/i.test(bg)?bg:'var(--soft)'}">
   <img alt="" width="300" height="200" decoding="async" loading="lazy" data-cover093="${id}">
   <span class="coverFallback093" hidden>${icon('BookOpen',22)} ${esc(id)}</span></span>`
 }
 function loadCover(img){
   watcher?.unobserve(img)
   const id=img.dataset.cover093
   const fallback=()=>{img.hidden=true;img.nextElementSibling.hidden=false}
   img.onerror=fallback
   if(!Object.hasOwn(artLabels093,id))return fallback()
   if(!imageData.has(id)){
     const svg=art093(id)
     if(!svg||!svg.startsWith('<svg'))return fallback()
     imageData.set(id,'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg))
   }
   img.src=imageData.get(id)
 }
 function paint(root){
   watcher?.disconnect()
   if(!ambient())return
   if(typeof IntersectionObserver==='function')watcher??=new IntersectionObserver(entries=>{
     for(const e of entries)if(e.isIntersecting&&e.target.isConnected)loadCover(e.target)
   },{rootMargin:'320px 0px'})
   for(const img of root.querySelectorAll('img[data-cover093]:not([src])')){
     if(watcher)watcher.observe(img)
     else loadCover(img)
   }
 }
 function intro(d,interest){
   const sample=featured[d.id]
   const action=sample&&canTeach()?link('quadro/'+sample,'Explorar exemplo '+icon('ArrowRight',16),'inline'):''
   return `<div class="intro093">${art(d.id,'trailCover')}<div class="subjectBody093"><small>MATÉRIA · ${d.id}</small>
     <h1>${esc(d.title)}</h1><p>${esc(d.goal)}</p><div class="actions">${interest}${action}</div></div></div>`
 }
 function controls(){
   return `<div class="tools093">
     <button type="button" class="inline" data-fig093="zoom" aria-pressed="false">${icon('Search',16)} Ampliar</button>
     <button type="button" class="inline" data-fig093="hear">${icon('Volume2',17)} Ouvir descrição</button>
   </div>`
 }
 function describe(text){
   return `<details class="detail093" ${prefs().describe093||textMode()?'open':''}><summary>Ler descrição</summary>
     <div class="desc093">${text}</div></details>`
 }
 const numbered=(title,body)=>`<p><b>${esc(title)}</b> · ${esc(body)}</p>`
 function moneyFigure(data){
   const rows=changeRows093(data)
   const text=rows.map(x=>numbered(x.label,x.value+'. '+x.difference)).join('')
   const caption=data.peak?'Do zero ao maior saldo, todas as barras usam a mesma escala.':'Todos os saldos estão em zero.'
   return `<figure class="figure093 amounts093" data-literal>
    <figcaption><strong>Como o saldo mudou</strong><p>${caption}</p></figcaption>
    ${textMode()?table({title:'Etapas e saldos',headers:['Etapa','Saldo','Mudança'],rows:rows.map(r=>[r.label,r.value,r.difference])}):''}
    <div class="balances093" aria-hidden="true">${rows.map((r,i)=>`<div><div class="amount093"><span>${r.label}</span><b>${r.value}</b></div>
      <div class="track093"><span style="width:${r.width}%"></span></div><small>${r.difference}</small></div>`).join('')}</div>
    ${controls()}${describe('<p>'+caption+'</p>'+text+numbered('Compare o saldo final com o inicial',data.diff===0?'Não houve mudança.':money(Math.abs(data.diff))+(data.diff>0?' acima.':' abaixo.')))}
    </figure>`
 }
 function moneyTransfer(){
   return `<details class="try093"><summary>Testar em outro contexto</summary>
   <p>Uma bolsa de estudos de R$ 800,00 aumentou 25%. Depois o valor caiu 10%. Qual é a diferença em reais em relação ao início?</p>
   <details><summary>Ver a resolução</summary><p>Um quarto de R$ 800,00 são R$ 200,00. A nova base é R$ 1.000,00. O desconto de 10% vale R$ 100,00. Sobram R$ 900,00, ou seja, R$ 100,00 a mais do que no início.</p></details></details>`
 }
 function table(scene){
   const {headers,rows}=scene
   const stamp=i=>'<small class="stamp093" aria-hidden="true">'+esc(headers[i])+'</small>'
   return `<div class="tableWrap093"><table role="table" class="table093"><caption>${esc(scene.title)}</caption>
      <thead role="rowgroup"><tr role="row">${headers.map(c=>'<th role="columnheader" scope="col">'+esc(c)+'</th>').join('')}</tr></thead>
      <tbody role="rowgroup">${rows.map(row=>'<tr role="row">'+row.map((cell,i)=>i?'<td role="cell">'+stamp(i)+esc(cell)+'</td>':'<th role="rowheader" scope="row">'+stamp(i)+esc(cell)+'</th>').join('')+'</tr>').join('')}</tbody>
    </table></div>`
 }
 function scene(id,standalone=false){
   const s=scenes093[id]
   if(!s||!canTeach())return ''
   const one=!!prefs().single093||prefs().focusMode||prefs().quietScreen
   const desc=s.rows.map((row,n)=>`<li>${row.map((value,i)=>numbered(s.headers[i],value)).join('')}</li>`).join('')
   const source=s.source?.url&&/^https:\/\//i.test(s.source.url)?
     `<p class="source"><a class="inline" href="${esc(s.source.url)}" target="_blank" rel="noopener noreferrer">${esc(s.source.label)} (nova aba)</a></p>`:''
   return `<figure class="figure093 scene093" data-literal data-topic093="${id}">
    <figcaption>${standalone?'<strong>Compare os casos</strong>':'<small>Comparação guiada</small><strong>'+esc(s.title)+'</strong>'}</figcaption>
    <p>${esc(s.lead)}</p>
    <div class="sceneFlow093" ${textMode()?'hidden':''}>
     <div class="frames093">${s.rows.map((row,i)=>`<div class="frame093" ${one&&i?'hidden':''}>
       <div class="frameHead093"><span class="badge093">${i+1}</span><span><small>${esc(s.headers[0])}</small><b>${esc(row[0])}</b></span></div>
       <dl>${row.slice(1).map((val,j)=>'<dt>'+esc(s.headers[j+1])+'</dt><dd>'+esc(val)+'</dd>').join('')}</dl></div>`).join('')}</div>
     ${stepControls(s.rows.length,one)}
    </div>
    <div class="textTable093" ${textMode()?'':'hidden'}>${table(s)}</div>
    ${controls()}${describe('<ol>'+desc+'</ol>')}
    <div class="resolve093">${numbered('O que observar',s.lesson)}${numbered('Cuidado',s.trap)}</div>
    <details class="try093"><summary>Agora é sua vez</summary><p>${esc(s.transfer)}</p>
    <details><summary>Conferir o raciocínio</summary><p>${esc(s.solution)}</p></details></details>${source}
   </figure>`
 }
 function stepControls(n,one){
   return `<div class="step093"><button class="inline" type="button" data-fig093="switch">${one?'Ver sequência completa':'Uma etapa por vez'}</button>
   <div class="moves093" ${one?'':'hidden'}><button class="inline" type="button" data-fig093="prev" disabled>Anterior</button>
   <span role="status">1 de ${n}</span><button class="inline" type="button" data-fig093="next">Próxima</button></div></div>`
 }
 // Os dois pares vêm da fonte curricular. A visualização não cria perguntas novas.
 function compare(id){
   if(!Object.hasOwn(depthData,id)||!canTeach())return ''
   const t=depthData[id],one=!!prefs().single093||prefs().focusMode||prefs().quietScreen
   const pairs=t.examples
   const frames=pairs.map(([q,r],i)=>`<div class="frame093" ${one&&i?'hidden':''}>
     <div class="frameHead093"><span class="badge093">${i+1}</span><b>${esc(q)}</b></div>
     <p class="answer093"><strong>Resolução</strong>${esc(r)}</p></div>`).join('')
   const desc=pairs.map(([q,r],i)=>numbered('Exemplo '+(i+1),q)+numbered('Resolução',r)).join('')
   return `<figure class="figure093 compare093">
     <figcaption><strong>Compare os dois exemplos</strong><p>${esc(t.goal)}</p></figcaption>
     ${textMode()?table({title:'Exemplos e resoluções',headers:['Caso','Situação','Resolução'],rows:pairs.map((row,i)=>[String(i+1),...row])}):
       '<div class="frames093">'+frames+'</div>'+stepControls(pairs.length,one)}
     ${controls()}${describe(desc)}
    </figure>`
 }
 function disclosure(id,label='Rever com um exemplo'){
   if(!canTeach()||!Object.hasOwn(depthData,id))return ''
   return `<details class="study093" data-study093="${id}"><summary>${label}</summary><div></div></details>`
 }
 function extra(id,inBook=true){
   if(!canTeach())return ''
   const rows=[]
   if(!inBook&&Object.hasOwn(depthData,id))rows.push(link('apostila/'+id,'Ler na apostila','inline'))
   if(scenes093[id])rows.push(link('quadro/'+id,'Explorar comparação','inline'))
   if(isLab(id)||id===percent093)rows.push(link('laboratorios/'+id,'Experimentar no laboratório','inline'))
   return rows.length?'<div class="actions">'+rows.join('')+'</div>':''
 }
 function section(id){
   if(!canTeach())return ''
   return `${scenes093[id]?scene(id):''}${isLab(id)?'<div id="lab093">'+lab093(id)+'</div>':''}`
 }
 function blocked(){
   const guard=tutorGuard(getState())
   return guard?title('Avaliação em andamento')+'<section class="card prose"><p>As explicações ficam disponíveis após a entrega. Você pode continuar de onde parou.</p>'+link(...guard)+'</section>':''
 }
 function studio(id,kind='laboratorios'){
   if(!canTeach())return blocked()
   const isScene=kind==='quadro'
   const pool=isScene?scenes093:allLabs
   if(id&&Object.hasOwn(pool,id)){
     const mod=byId[id.slice(0,7)]
     return link(kind,icon('ArrowLeft',16)+(isScene?'Comparações':'Laboratórios'),'back')+
       title(pool[id].title,subjects[mod.discipline].title+' · '+id)+
       (isScene?scene(id,true):'<div id="lab093">'+lab093(id,true)+'</div>')+
       '<div class="actions">'+link('guia/'+id,'Abrir o guia')+link('aula/'+mod.id,'Voltar à aula','inline')+'</div>'
   }
   return link('materias',icon('ArrowLeft',16)+' Matérias','back')+
    title(isScene?'Comparações guiadas':'Laboratórios','Escolha uma experiência. Você pode explorar no seu ritmo, sem nota.',
     link(isScene?'laboratorios':'quadro',isScene?'Ver laboratórios':'Ver comparações','btn ghost'))+
    `<div class="studioGrid093">${Object.entries(pool).sort(([a],[b])=>a.localeCompare(b)).map(([k,x])=>{
      const d=subjects[k.slice(0,3)]
      return link((isScene?'quadro/':k===percent093?'guia/':'laboratorios/')+k,
       `<small>${esc(d.title)}</small><h2>${esc(x.title)}</h2><span>Explorar ${icon('ArrowRight',17)}</span>`,'card studioCard093')
    }).join('')}</div>`
 }
 function watch(root){
   root.addEventListener('toggle',e=>{
     const d=e.target
     if(!d.open||!d.matches('details[data-study093]')||!canTeach())return
     const div=d.lastElementChild
     if(div.childElementCount)return
     const id=d.dataset.study093
     div.innerHTML=(scenes093[id]?scene(id):compare(id))+extra(id,false)
     humanize(div)
   },true)
   root.addEventListener('click',e=>{
     const b=e.target.closest('button[data-fig093]')
     if(!b)return
     const fig=b.closest('.figure093'),key=b.dataset.fig093
     if(key==='hear')return reader.play(b,[...fig.querySelectorAll('.desc093 p')].map(p=>p.textContent).join('. '),getState().profile.rate||1)
     if(key==='zoom'){
       const enlarged=fig.classList.toggle('expanded093')
       b.textContent=enlarged?'Voltar ao tamanho normal':'Ampliar'
       b.setAttribute('aria-pressed',String(enlarged))
       return
     }
     const rows=[...fig.querySelectorAll('.frame093')],moves=fig.querySelector('.moves093')
     const at=rows.findIndex(r=>!r.hidden)
     if(key==='switch'){
       const one=moves.hidden
       moves.hidden=!one
       b.textContent=one?'Ver sequência completa':'Uma etapa por vez'
       rows.forEach((r,i)=>r.hidden=one&&i!==0)
     }
     const index=key==='switch'?0:Math.max(0,Math.min(rows.length-1,at+(key==='next'?1:-1)))
     if(!moves.hidden)rows.forEach((r,i)=>r.hidden=i!==index)
     moves.querySelector('span').textContent=(index+1)+' de '+rows.length
     const [prev,next]=moves.querySelectorAll('button')
     prev.disabled=!index
     next.disabled=index===rows.length-1
     if(b.disabled)(b===prev?next:prev).focus({preventScroll:true})
   })
 }
 function bind(root){
   paint(root)
   if(canTeach()&&root.querySelector('#lab093'))bindLabs093(root,reader,prefs().rate||1)
 }
 return {watch,art,paint,bind,scene,section,compare,studio,disclosure,extra,intro,moneyFigure,moneyTransfer,featured,canTeach}
}
