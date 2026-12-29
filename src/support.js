// Preferências funcionais, sem coletar diagnóstico nem depender de serviços remotos.
export const sizes = [1, 1.12, 1.25, 1.4, 1.6, 1.8, 2]
export const rates = [0.65, 0.8, 1, 1.15, 1.3]
const flags = ['dark','focusMode','spacious','plainFont','contrast','wholeLesson']

export function readingPreferences(source) {
  const prefs = Object.fromEntries(flags.map(k=>[k,source[k]===true || source[k]==='on']))
  prefs.zoom = sizes.includes(Number(source.zoom)) ? Number(source.zoom) : 1
  prefs.rate = rates.includes(Number(source.rate)) ? Number(source.rate) : 1
  return prefs
}

export function applyReading(profile, node=document.documentElement) {
  const prefs = readingPreferences(profile)
  for(const name of flags)node.classList.toggle(name,prefs[name])
  node.classList.toggle('largeType',prefs.zoom>=1.4)
  node.style.setProperty('--zoom',prefs.zoom)
}

export function readingForm(profile) {
  const prefs=readingPreferences(profile)
  const select=(name,title,list,describe)=>`<label>${title}
    <select name="${name}">${list.map(n=>`<option value="${n}" ${prefs[name]===n?'selected':''}>${describe(n)}</option>`).join('')}</select>
  </label>`
  const flag=(key,title,help)=>`<label class="switchLine">
    <input type="checkbox" name="${key}" ${prefs[key]?'checked':''}>
    <span>${title}<small>${help}</small></span></label>`
  return `<form id="settings">
    <p>Escolha o que facilita seu estudo. Você pode mudar tudo a qualquer momento.</p>
    <div class="two">
      ${select('zoom','Tamanho do texto',sizes,n=>Math.round(100*n)+'%')}
      ${select('rate','Ritmo da voz',rates,n=>n.toLocaleString('pt-BR')+'×'+(n===1?' · normal':''))}
    </div>
    <div id="sample" class="sample">No número 42, o 4 vale 40. São quatro dezenas e duas unidades.</div>
    <div class="prefRows">
      ${flag('spacious','Mais espaço para ler','Afasta letras, palavras e linhas.')}
      ${flag('plainFont','Letra alternativa','Usa Verdana ou Arial, conforme o dispositivo.')}
      ${flag('focusMode','Modo foco','Recolhe o menu lateral. Abra o botão Menu quando precisar.')}
      ${flag('contrast','Alto contraste','Reforça os contornos e a diferença entre texto e fundo.')}
      ${flag('dark','Tema escuro','Usa um fundo escuro em todas as telas.')}
      ${flag('wholeLesson','Aula inteira','Mostra todas as partes juntas, em vez de uma por vez.')}
    </div>
    <div class="spread gap"><button type="button" data-do="resetReading" class="inline">Restaurar padrão</button>
    <button class="btn">Aplicar ajustes</button></div>
    <small>O botão Ouvir usa uma voz em português instalada no dispositivo. Sem essa voz, o texto continua disponível.</small>
  </form>`
}

export function previewReading(form){
  const prefs=readingPreferences(Object.fromEntries(new FormData(form)))
  const sample=form.querySelector('#sample')
  applyReading(prefs,sample)
  sample.style.fontSize=(prefs.zoom*16)+'px'
  sample.style.backgroundColor=prefs.dark?'#101917':'#f2f8f5'
  sample.style.color=prefs.dark?'#ffffff':'#152821'
  sample.style.borderColor=prefs.contrast?'currentColor':'transparent'
}

export function starterGuide(g,esc,button){
  const check=g.check
  return `<div class="guide">
    <h2>Como começar</h2>
    <ol class="miniSteps">${g.steps.map(step=>'<li>'+esc(step)+'</li>').join('')}</ol>
    <details><summary>Ver um exemplo simples</summary>
    <p>${esc(g.example)}</p><p><b>Como resolver</b> · ${esc(g.why)}</p></details>
    <details><summary>Palavras desta aula</summary><dl>${g.glossary.map(([term,meaning])=>`<dt>${esc(term)}</dt><dd>${esc(meaning)}</dd>`).join('')}</dl></details>
    <details id="warmup"><summary>Experimentar sem valer nota</summary>
      <p>Escolha uma resposta para ver a explicação. Pode tentar quantas vezes quiser.</p>
      <fieldset><legend>${esc(check.prompt)}</legend>
      ${check.choices.map((choice,i)=>button('warm:'+i,esc(choice),'warmOption','aria-pressed="false"')).join('')}</fieldset>
      <div class="warmFeedback" role="status" aria-atomic="true"></div>
    </details>
  </div>`
}

export function explainChoice(check,index,root) {
  if(!Number.isInteger(index)||index<0||index>=check.choices.length)return
  const message=root.querySelector('.warmFeedback')
  root.querySelectorAll('.warmOption').forEach((node,i)=>node.setAttribute('aria-pressed',String(i===index)))
  message.textContent=(index===check.correct?'Isso mesmo. ':'Vamos conferir. ')+check.feedback[index]
}

export function chunks(text){
  // Frases curtas para vozes locais que interrompem textos longos. Respeitar pontos em 1.200.
  const pieces=[]
  for (const paragraph of text.split(/\n+/)){
    let chunk=''
    for (const word of paragraph.trim().split(/\s+/)){
      if(chunk&&(chunk.length+word.length>175 || /[.?!]$/.test(chunk))){
        pieces.push(chunk)
        chunk=''
      }
      chunk+=(chunk?' ':'')+word
    }
    if(chunk)pieces.push(chunk)
  }
  return pieces
}

export function localReader(notify,icon) {
  let active=null
  function stop(){
    if(!active)return
    const old=active
    active=null
    old.el.innerHTML=old.label
    old.el.removeAttribute('aria-pressed')
    old.el.removeAttribute('aria-label')
    old.api.cancel()
  }
  function play(el,words,rate){
    const api=window.speechSynthesis
    if(active?.el===el){stop();return}
    stop()
    if(!api||!window.SpeechSynthesisUtterance)return notify('Leitura em voz alta indisponível neste navegador. O conteúdo está disponível em texto.')
    const voices=api.getVoices().filter(v=>v.localService&&/^pt(?:$|[-_])/i.test(v.lang))
    const voice=voices.find(v=>/^pt[-_]br$/i.test(v.lang))||voices[0]
    if(!voice)return notify('Nenhuma voz local em português disponível. Ative uma voz no dispositivo ou continue pelo texto.')
    const parts=chunks(words)
    if(!parts.length)return
    const session={api,el,label:el.innerHTML}
    active=session
    el.innerHTML=icon('VolumeX',18)+'Parar leitura'
    el.setAttribute('aria-pressed','true')
    el.setAttribute('aria-label','Parar leitura')
    let index=0
    function next(){
      if(active!==session)return
      if(index===parts.length){stop();return}
      const speech=new SpeechSynthesisUtterance(parts[index++])
      speech.lang=voice.lang
      speech.voice=voice
      speech.rate=rate||1
      speech.onend=next
      speech.onerror=()=>{if(active===session){stop();notify('A leitura parou. Tente novamente ou confira a voz instalada.')}}
      try{api.speak(speech)}catch{speech.onerror()}
    }
    next()
  }
  return {play,stop}
}

export const difficultyHelp=[
  'Reconheça uma informação ou faça uma escolha direta.',
  'Aplique uma regra em uma etapa.',
  'Relacione duas ideias para resolver um problema.',
  'Organize uma sequência de etapas e confira o resultado.',
  'Compare opções muito parecidas e verifique exceções.',
  'Combine conhecimentos e avalie restrições.',
  'Analise várias condições e determine o que é possível concluir.'
]

// A leitura de uma palavra inteira não distingue grafias de som semelhante.
export function spell(text) {
  const names = {'á':'a com acento agudo','à':'a com acento grave','â':'a com circunflexo','ã':'a com til',
    'é':'e com acento agudo','ê':'e com circunflexo','í':'i com acento agudo','ó':'o com acento agudo',
    'ô':'o com circunflexo','õ':'o com til','ú':'u com acento agudo','ü':'u com trema','ç':'c cedilha',
    '-':'hífen',' ':'espaço',',':'vírgula','.':'ponto',':':'dois pontos','?':'interrogação','!':'exclamação'}
  return Array.from(text.normalize('NFC'),ch=>{
    const low=ch.toLowerCase()
    return (low!==ch?'maiúscula ':'')+(names[low]||low)
  }).join(', ')
}

export function recoverySummary(rows) {
  const latest = rows.filter(r=>r.s.finished&&r.q.bank==='recovery'&&r.s.focus===r.q.skill)
    .sort((a,b)=>b.s.finished-a.s.finished)[0]
  if(!latest)return null
  const previous=rows.find(r=>r.s.module===latest.s.module&&r.q.skill===latest.q.skill&&
    r.q.level===latest.q.level&&r.s.id!==latest.s.id&&!r.correct&&r.when<=latest.s.started)
  if(!previous)return null
  const attempts=rows.filter(r=>r.s.id===latest.s.id&&r.q.skill===latest.q.skill)
  return {skill:latest.q.skill,when:previous.when,total:attempts.length,
    correct:attempts.filter(r=>r.correct).length,unaided:attempts.filter(r=>r.correct&&!r.help).length,
    id:latest.s.id}
}
