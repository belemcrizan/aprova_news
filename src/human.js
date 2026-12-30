// Somente apresentação. O texto de origem, o gabarito, os campos pessoais e a
// reprodução das tentativas continuam sob responsabilidade de seus respectivos módulos.
const literal=/https?:\/\/[^\s]+|www\.[^\s]+|`[^`\n]*`|\b(?:\d{1,3}\.){3}\d{1,3}(?:\/\d+)?\b|\b\d{1,2}\/\d{1,2}\/\d{2,4}\b|\b\d{4}-\d{2}-\d{2}\b|\b[\d.]+\/(?:19|20)\d{2}\b|\b(?:v|versão\s*)?\d+(?:\.\d+){2,}\b|\b\d+(?:[.,]\d+)?[eE][+-]?\d+\b|\b\d{4,5}-\d{4}\b/giu
const superscripts='⁰¹²³⁴⁵⁶⁷⁸⁹'
const unit=String.raw`(?:R\$\s*)?(?:\d{1,3}(?:\.\d{3}){1,4}(?:,\d{1,12})?|\d{1,18}(?:[.,]\d{1,12})?)`
const atom=String.raw`(?:[(]\s*){0,3}[+−-]?\s*√?${unit}(?:[⁻⁰¹²³⁴⁵⁶⁷⁸⁹]{1,6}|%|[)]){0,6}`
const op=String.raw`(?:<=|>=|!=|[-−+*×÷/=≠≥≤≈⋅<>]|\s[.·]\s|(?<=\d)·(?=\d))`
const expr=/\d/u
const sequence=new RegExp(String.raw`(?<![\p{L}\p{N}_./])(?=[(√+−R\d-])${atom}(?:[ \t]*${op}[ \t]*${atom}){0,32}(?![\p{L}\p{N}_]|\.\d)`,'gu')
const symbols={'*':'×','⋅':'×','·':'×','.':'×','-':'−','<=':'≤','>=':'≥','!=':'≠'}
const pronunciation={'×':'vezes','÷':'dividido por','+':'mais','−':'menos','=':'é igual a','≈':'é aproximadamente igual a','≠':'é diferente de','<':'é menor que','>':'é maior que','≤':'é menor ou igual a','≥':'é maior ou igual a','(':'abre parênteses',')':'fecha parênteses','√':'raiz quadrada de','%':'por cento','/':'sobre'}
const isCode=/\b(?:código|seletor|script|SQL|JavaScript|Python|HTML|CSS|sintaxe|fórmula da planilha|Excel|URL|IP|comando de terminal|versão)\b|=>|==|&&|\+\+|\*\*|(?<!\S)=[A-Z]+\(/iu

function formatNumber(n,arithmetic){
 if(!arithmetic||/^[12]\d{3}$/.test(n))return n
 const [integer,decimal]=n.replace(/\.(?=\d{1,2}$)/,',').split(',')
 const display=integer.replace(/(?<=\d)(?=(\d{3})+$)/g,'.')
 return display+(decimal?','+decimal:'')
}
function normalize(part){
 const arithmetic=/[+×÷*−=<>≠≥≤≈⋅]|\s\.\s|\d·\d/.test(part)
 // O ponto entre grupos de três dígitos indica milhar. O ponto de linha
 // média também separa rótulos na interface e requer contexto aritmético.
 if(!arithmetic&&/\s·\s/.test(part))return part
 return part.replace(/\d+(?:[.,]\d+)*|<=|>=|!=|[.·⋅*×÷=+−≈<>≠≥≤-]|\s+\/\s+/g,(token,index)=>{
   if(/^\d/.test(token))return formatNumber(token,arithmetic)
   const sign=symbols[token]||token.trim()
   if((sign==='−'||sign==='+')&&(!index||!/[)%\d⁰¹²³⁴⁵⁶⁷⁸⁹]/.test(part.slice(0,index).trimEnd().at(-1)||'')))return sign
   return ' '+(sign==='/'?'÷':sign)+' '
 }).replace(/[ \t]+/g,' ').trim()
}

function voice(part){
 return part.replace(/R\$\s*([\d.]+)(?:,(\d+))?/g,(_,n,c='')=>{
   const whole=n.replaceAll('.','')
   if(c.length>2)return whole+','+c+' reais'
   const cents=Number(c.padEnd(2,'0'))
   return whole+(whole==='1'?' real':' reais')+(cents?' e '+cents+(cents===1?' centavo':' centavos'):'')
 }).replace(/(?<=\d)\.(?=\d{3}(?:\D|$))/g,'')
   .replace(/[⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+/g,power=>{
    if(power==='²')return ' ao quadrado '
    if(power==='³')return ' ao cubo '
    return ' elevado a '+[...power].map(p=>p==='⁻'?'menos ':superscripts.indexOf(p)).join('')+' '
   }).replace(/[×÷+−=≈≠<>≤≥()√%/]/g,sign=>' '+pronunciation[sign]+' ').replace(/[ \t]+/g,' ').trim()
}

function transform(input,speech){
 if(!expr.test(input))return input
 return input.split('\n').map(line=>{
   if(isCode.test(line))return line
   const chunks=[]
   let at=0
   function read(s){
    return s.replace(sequence,text=>{
      const display=normalize(text)
      return speech?voice(display):display
    })
   }
   for(const m of line.matchAll(literal)){
     chunks.push(read(line.slice(at,m.index)),m[0])
     at=m.index+m[0].length
   }
   chunks.push(read(line.slice(at)))
   return chunks.join('')
 }).join('\n')
}

export const displayMath=text=>transform(text,false)
export const spokenMath=text=>transform(text,true)
const element=(name,text,className)=>{
 const el=document.createElement(name)
 if(text)el.textContent=text
 if(className)el.className=className
 return el
}

function panel(caption,visual){
 const details=element('details','','mathHelp')
 details.append(element('summary',caption))
 details.open=visual
 return details
}

function showFraction(visual){
 const box=panel('Veja a mesma parte em duas escalas',visual)
 for(const [n,d] of [[8,20],[2,5]]){
   const figure=element('figure')
   const strip=element('div','','fractionStrip')
   strip.setAttribute('aria-hidden','true')
   for(let i=0;i<d;i++)strip.append(element('i','',i<n?'counted':''))
   const caption=element('figcaption')
   const label=element('span',n+'/'+d,'fractionLabel')
   label.setAttribute('role','math')
   label.setAttribute('aria-label',n+' sobre '+d)
   if('MathMLElement' in window){
     const math=name=>document.createElementNS('http://www.w3.org/1998/Math/MathML',name)
     const root=math('math'),fraction=math('mfrac')
     root.setAttribute('aria-hidden','true')
     for(const number of [n,d]){
       const value=math('mn')
       value.textContent=String(number)
       fraction.append(value)
     }
     root.append(fraction)
     label.replaceChildren(root)
   }
   caption.append(label,' '+n+' partes marcadas de um total de '+d+' partes iguais.')
   figure.append(strip,caption)
   box.append(figure)
 }
 box.append(element('p','O numerador conta as partes marcadas. O denominador conta todas as partes iguais. Agrupe de quatro em quatro.'))
 box.append(element('p','8 ÷ 4 = 2 grupos marcados.'))
 box.append(element('p','20 ÷ 4 = 5 grupos ao todo.'))
 box.append(element('p','A parte ocupada continua a mesma. Por isso, 8/20 = 2/5.'))
 return box
}

function showRates(visual){
 const box=panel('Veja como a base do desconto muda',visual)
 box.append(element('p','Uma compra de R$ 10.000,00 teve aumento de 20% e depois desconto de 20%. Quanto ficou?'))
 const steps=element('ol')
 for(const [name,calculation,result,amount] of [
  ['Calcule o aumento sobre R$ 10.000,00.','(20 ÷ 100) × 10.000 = 2.000','10.000 + 2.000 = 12.000',12000],
  ['Calcule o desconto sobre R$ 12.000,00.','(20 ÷ 100) × 12.000 = 2.400','12.000 − 2.400 = 9.600',9600]
 ]){
   const li=element('li')
   li.append(element('strong',name),element('p',calculation,'equation'),element('p',result,'equation'),element('p','Novo preço de R$ '+amount.toLocaleString('pt-BR')+',00.'))
   steps.append(li)
 }
 box.append(steps)
 const fig=element('figure')
 fig.append(element('figcaption','Valores na mesma escala, em reais'))
 for(const [label,value] of [['Início',10000],['Com aumento',12000],['Com desconto',9600]]){
   const bar=element('progress')
   bar.max=12000
   bar.value=value
   bar.setAttribute('aria-hidden','true')
   fig.append(element('p',label+' — R$ '+value.toLocaleString('pt-BR')+',00'),bar)
 }
 box.append(fig,element('p','O preço final é R$ 9.600,00. O desconto retirou R$ 400,00 a mais do que o aumento acrescentou.'))
 box.append(element('p','Confira a diferença em relação ao começo.'))
 box.append(element('p','(400 ÷ 10.000) × 100 = 4%','equation'))
 return box
}

function showSigns(visual){
 const box=panel('Como ler os sinais da conta',visual)
 const list=element('dl','','operationList')
 for(const [expression,description] of [
   ['3 × 4 = 12','Três vezes quatro. São três grupos de quatro unidades.'],
   ['12 ÷ 3 = 4','Doze dividido por três. Cada grupo recebe quatro unidades.'],
   ['1.000 + 2 = 1.002','Mil mais dois. O ponto em 1.000 separa o milhar. Para multiplicar, usamos ×.'],
   ['7 − 9 = −2','Sete menos nove. O primeiro sinal indica a subtração. O segundo indica que o resultado é negativo.']
 ])list.append(element('dt',expression,'equation'),element('dd',description))
 box.append(list)
 return box
}

export function humanize(root){
 const html=document.documentElement
 const visual=html.dataset.explanation==='visual'
 const direct=html.dataset.explanation==='direct'
 const path=location.hash.split('/')[1]
 // Painéis rotulados pertencem apenas às aulas. Nada é injetado nos
 // enunciados, distratores ou campos de resposta de uma prova em curso.
 const lesson=root.querySelector('.lesson')
 if(lesson){
  const index={'D08.M02':[1,showSigns],'D08.M04':[1,showFraction],'D08.M07':[5,showRates]}
  const card=Object.hasOwn(index,path)?index[path]:null
  if(card){
   const part=lesson.querySelector('#part-'+card[0])
   if(part&&!part.querySelector('.mathHelp'))part.querySelector('.worked')?.after(card[1](visual))
  }
  for(const worked of lesson.querySelectorAll('.unit > .worked')){
   if(direct){
    const details=element('details','','workedSummary')
    details.append(element('summary','Abrir exemplo e resolução'))
    worked.replaceWith(details)
    details.append(worked)
   }
  }
 }
 const paragraphs=root.querySelectorAll('.unit p, .guide p, .guide dd, #depthListen > p, #depthListen details p, .explanation p, .mockReview p, #memBack p')
 for(const p of paragraphs){
   if(p.closest('.question fieldset, #essayReview, .option, .mathHelp, .source, .notes, [data-literal]'))continue
   if(p.querySelector('a,code,pre,input,textarea,select,button'))continue
   for(const node of p.childNodes){
     if(node.nodeType!==3||!/[0-9]/.test(node.data))continue
     const formatted=displayMath(node.data)
     const display=isCode.test(formatted)?formatted:formatted.replace(/R\$ (?=\d)/g,'R$\u00a0')
     if(display!==node.data)node.data=display
   }
   if(html.classList.contains('explicitMath')&&p.closest('.unit .worked, .explanation, #memBack, #depthListen')&&!p.nextElementSibling?.classList.contains('mathWords')){
     const words=[]
     for(const [expression] of p.textContent.matchAll(sequence)){
       if(!/[×÷+−=≤≥≈√²³]|^\d+\/\d+$/.test(expression))continue
       const read=spokenMath(expression)
       if(expression!==read)words.push(read)
     }
     if(words.length&&!isCode.test(p.textContent))p.after(element('div','Em palavras, '+words.join('. ')+'.','mathWords'))
   }
 }
}
