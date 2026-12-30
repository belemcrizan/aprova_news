// A correspondência textual propõe candidatos. Só a escolha explícita cria vínculo.
function cleanScope(s){
 return s.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().replace(/\bporcentagens?\b|\bporcentagem\b|\bpercentuais\b/g,'percentual').replace(/[^a-z0-9]+/g,' ').trim()
}
function tokens(text){
 return new Set(cleanScope(text).split(' ').filter(w=>w.length>2&&!['dos','das','para','com','uma','sobre','noções','nocoes','gerais'].includes(w)))
}
export function suggestions(text,catalog){
 const lines=text.split(/\r?\n/)
 if(text.length>40000||lines.filter(x=>x.trim()).length>800)throw Error('Use até 800 exigências e 40 mil caracteres.')
 const index=catalog.modules.flatMap(m=>m.topics.map(t=>({
   id:t.id,title:m.title+' · '+t.title,name:cleanScope(t.title),words:tokens(t.title),module:tokens(m.title),group:cleanScope(m.title)
 })))
 return lines.flatMap((line,n)=>{
   if(!line.trim()||line.includes('|'))return []
   const keys=[...tokens(line)],name=cleanScope(line),scores=[]
   for(const t of index){
    const hits=keys.filter(k=>t.words.has(k)).length
    const score=keys.length?(hits+keys.filter(k=>!t.words.has(k)&&t.module.has(k)).length*0.8)/keys.length:0
    if(score>=0.5)scores.push({id:t.id,title:t.title,score:t.name===name?2:t.group===name?1.5:score})
   }
   scores.sort((a,b)=>b.score-a.score)
   const status=!scores.length?'Sem sugestão':scores[1]?.score===scores[0].score?'Mais de uma possibilidade':scores[0].score===2?'Texto coincidente':'Possível correspondência'
   return [{n,line,status,candidates:scores.slice(0,3)}]
 })
}
export function mappingTools(){
 return `<label>Acrescentar texto local (.txt ou .md em UTF-8)<input type="file" id="scopeFile" accept=".txt,.md"></label>
 <p>O arquivo fica no dispositivo. Para PDF, copie os assuntos e cole uma exigência por linha. Preserve a página para conferir depois.</p>
 <button class="btn ghost" type="button" id="mapAnalyze">Sugerir assuntos</button>
 <p id="mapStatus" role="status"></p><div id="mapReview"></div>`
}
export function bindMapping(form,catalog,esc){
 const find=id=>form.querySelector('#'+id),status=find('mapStatus'),output=find('mapReview'),input=form.elements.text
 const clear=message=>{output.replaceChildren();status.textContent=message}
 input.addEventListener('input',()=>clear(''))
 find('scopeFile').onchange=async e=>{
   const file=e.target.files[0]
   e.target.value=''
   if(!file)return
   try{
    if(!/\.(txt|md)$/i.test(file.name)||file.size>160000)throw Error('Escolha um arquivo .txt ou .md de até 160 kB.')
    const text=new TextDecoder('utf-8',{fatal:true}).decode(await file.arrayBuffer()).replace(/\r\n?/g,'\n')
    if(!text.trim()||/[\x00-\x08\x0b-\x1f]/.test(text))throw Error('O arquivo está vazio ou contém caracteres de controle.')
    const joined=[input.value,text].filter(Boolean).join('\n')
    if(joined.length>40000||joined.split('\n').filter(s=>s.trim()).length>800)throw Error('O texto completo excede 800 exigências ou 40 mil caracteres.')
    input.value=joined
    clear('Texto acrescentado. Confira as linhas e peça sugestões antes de salvar.')
   }catch(err){clear(err instanceof TypeError?'Confira se o texto está salvo em UTF-8.':err.message)}
 }
 find('mapAnalyze').onclick=()=>{
   const original=input.value
   let rows
   try{rows=suggestions(original,catalog)}catch(err){clear(err.message);return}
   clear(rows.length?rows.length+' linhas sem vínculo. Confira as sugestões. Apenas o que você selecionar será marcado como parcial.':'Escreva uma nova exigência sem barras para obter sugestões.')
   if(!rows.length)return
   output.innerHTML=rows.map(({line,n,status,candidates})=>`<p>${n+1}. ${esc(line)} · ${status}</p>`+
    (candidates.length?`<label>Vínculo da linha ${n+1}<select data-line="${n}"><option value="">Manter pendente</option>${candidates.map(c=>`<option value="${c.id}">${c.id} · ${esc(c.title)}</option>`).join('')}</select></label>`:'')).join('')+
    '<button type="button" class="btn ghost" id="applyMapping">Aplicar escolhas ao texto</button>'
   find('applyMapping').onclick=()=>{
    if(input.value!==original){clear('O texto mudou. Peça novas sugestões.');return}
    const lines=original.split(/\r?\n/)
    let count=0
    for(const sel of output.querySelectorAll('select[data-line]')){
      if(!sel.value)continue
      lines[Number(sel.dataset.line)]+=' | '+sel.value+' | partial'
      count++
    }
    if(lines.join('\n').length>40000){clear('Os vínculos excederiam 40 mil caracteres. Divida o texto.');return}
    input.value=lines.join('\n')
    clear('Vínculos acrescentados ao texto · '+count+'. Confira antes de salvar o plano.')
    input.focus()
   }
 }
}
export function filterDocuments(field){
 const docs=[...field.closest('section').querySelectorAll('.docInfo')]
 field.oninput=()=>{
   const terms=cleanScope(field.value).split(' ')
   let n=0
   for(const d of docs){
    const words=cleanScope(d.querySelector('summary').textContent+' '+d.querySelector('p').textContent)
    d.hidden=!terms.every(t=>words.includes(t))
    if(!d.hidden)n++
   }
   document.getElementById('foundDoc').textContent=n?'Recortes encontrados · '+n:'Nenhum recorte encontrado. Tente outro termo ou apague a busca.'
 }
}
