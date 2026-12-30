// O modelo produz texto, desenho e dados equivalentes na mesma passagem.
// Os gráficos não recebem texto digitado. Apenas valores inteiros já validados.
const fmt=n=>n.toLocaleString('pt-BR',{maximumFractionDigits:2}).replace('-','−')
const daysText=n=>n+(n===1?' dia':' dias')
const unitsText=n=>n+(n===1?' unidade':' unidades')
const sum=a=>a.reduce((s,n)=>s+n,0)
const repeat=(n,draw)=>Array.from({length:n},(_,i)=>draw(i)).join('')
const escapeLab=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const svg=(w,h,inner)=>`<svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" aria-hidden="true" focusable="false" stroke="currentColor" stroke-width="2" stroke-linejoin="round" fill="none">${inner}</svg>`
const block=(x,y,w,h,fill='var(--base)',r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" rx="${r}"/>`
const mark=d=>`<path d="${d}"/>`
const dot=(x,y,r,fill='var(--primary)')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`
const fmtPct=(a,b)=>`${(10000*a)%b?'aproximadamente ':''}${fmt(100*a/b)}%`
const intField=(label,min,max,start)=>({label,min,max,start})
const choice=(label,choices,start=0)=>({label,choices,min:0,max:choices.length-1,start})
const second='var(--orange)'
const first='var(--primary)'
const grouped=(entries)=>'<div class="lx-pairs">'+entries.map(([k,v])=>`<div><span>${k}</span><strong>${v}</strong></div>`).join('')+'</div>'
const bars=(values,max)=>'<div class="lx-bars">'+values.map(([name,n])=>`<div><b>${name}</b><span><i style="width:${100*n/max}%"></i></span><strong>${fmt(n)}</strong></div>`).join('')+'</div>'

function unitStrip(parts,chosen){
 const w=384/parts
 return svg(396,48,repeat(parts,i=>block(6+i*w,4,w,40,i<chosen?first:'var(--base)')+
   (i<chosen?`<path d="M${6+(i+.3)*w} 34 l${.4*w} -20" stroke="var(--on)" stroke-width="3"/>`:'')))
}
function fraction([n,d]){
 if(n>d)return {invalid:0,message:'Para representar um único inteiro, escolha tantas partes marcadas quanto o total ou menos.'}
 const a=2*n,b=2*d
 return {
   result:`${n}/${d} e ${a}/${b} representam a mesma parte.`,
   description:`Os dois retângulos têm o mesmo tamanho. No primeiro, ${n} de ${d} partes iguais têm preenchimento e traço. Sobram ${d-n} sem marca. No segundo, ${a} de ${b} partes têm marca e ${b-a} ficam sem marca.`,
   art:`<div class="lx-strips"><div>${n} de ${d} partes iguais</div>${unitStrip(d,n)}<div>${a} de ${b} partes iguais</div>${unitStrip(b,a)}</div>`,
   steps:[
    `Corte cada parte ao meio. O total de partes passa de ${d} para ${d} × 2 = ${b}.`,
    `As partes marcadas também se dividem. Agora são ${n} × 2 = ${a}. A área marcada permanece igual.`,
    `Ocupamos ${fmtPct(n,d)} do inteiro. Para comparar duas frações como áreas, use a mesma unidade.`],
   trap:'Duplicar apenas o denominador reduz cada parte à metade sem dobrar a contagem das partes marcadas.',
   table:['Contagem nas duas divisões',['Partes','Originais','Após o corte'],[['Marcadas',n,a],['Livres',d-n,b-a],['Total',d,b]]],
   values:[n,d,a,b]
 }
}
function line([a,b]){
 const delta=b-a,dist=Math.abs(delta),sign=Math.sign(delta)
 const x=n=>36+(n+10)*18
 const tip=x(b),arrowY=26
 const direction=delta===0?'sem deslocamento':delta>0?'para a direita':'para a esquerda'
 const arrow=dist?`<path d="M${x(a)} 51V${arrowY}H${tip}" stroke="${first}" stroke-width="4"/><path d="M${tip-sign*9} 19l${sign*9} 7 ${-sign*9} 7" stroke="${first}" stroke-width="4"/>`:''
 return {
   result:`Deslocamento de ${fmt(delta)}. Distância entre os pontos de ${dist}.`,
   description:`A reta vai de −10 a 10, com zero no centro. Cada intervalo vale uma unidade. ${dist?'O círculo marca a saída em '+fmt(a)+' e o quadrado marca a chegada em '+fmt(b)+'. A seta aponta '+direction+'.':'O círculo e o quadrado coincidem em '+fmt(a)+'. Não há seta, pois a posição é a mesma.'}`,
   art:svg(432,88,mark('M36 59H396')+repeat(21,i=>mark(`M${x(i-10)} ${i===10?36:50}V${i===10?84:68}`))+arrow+
      block(tip-8,51,16,16,second,1)+dot(x(a),59,6,dist?first:'var(--base)'))+
      '<div class="lx-scale lx-ticks"><span>−10</span><span>0</span><span>10</span></div>'+
      grouped([['Saída · círculo',fmt(a)],['Chegada · quadrado',fmt(b)]]),
   steps:[`Subtraia a posição inicial da final. ${fmt(b)} − ${a<0?'('+fmt(a)+')':fmt(a)} = ${fmt(delta)}.`,
      `${dist?'Conte os intervalos '+direction+'.':'A posição se manteve a mesma.'} A distância é o valor absoluto da diferença. |${fmt(delta)}| = ${dist}.`],
   trap:'A diferença tem sinal. A distância entre dois pontos nunca fica negativa. Se houver desvios, o caminho percorrido pode ser maior.',
   values:[delta,dist]
 }
}
function geometry([w,h]){
 const unit=24,px=unit*w,py=unit*h
 const width=px+24,height=py+24
 const grid=repeat(w-1,i=>mark(`M${12+(i+1)*unit} 12v${py}`))+repeat(h-1,i=>mark(`M12 ${12+(i+1)*unit}h${px}`))
 const p=2*(w+h),area=w*h
 return {
   result:`Perímetro de ${p} m e área de ${area} m².`,
   description:`Um retângulo de ${w} m na horizontal e ${h} m na vertical contém ${h} ${h===1?'fileira':'fileiras'} de ${w} ${w===1?'quadrado':'quadrados'} de 1 m². Os quatro cantos formam ângulos de 90 graus. Na grade, lados iguais representam comprimentos iguais.`,
   art:`<div class="lx-grid" style="width:${100*width/312}%">${svg(width,height,block(12,12,px,py,'var(--soft)')+grid+`<rect x="12" y="12" width="${px}" height="${py}" stroke="${first}" stroke-width="5"/>`)}</div>`+
       grouped([['Largura',w+' m'],['Altura',h+' m']]),
   steps:[`Para cercar o terreno, some duas larguras e duas alturas. 2 × (${w} + ${h}) = ${p} metros.`,
    `Para cobrir o terreno, conte as unidades de superfície. ${w} × ${h} = ${area} metros quadrados.`],
   trap:'A medida de uma volta usa metros. Um piso é medido em metros quadrados, mesmo se os números coincidirem.',
   values:[p,area]
 }
}

function place([n]){
 const parts=[Math.floor(n/1000),Math.floor(n/100)%10,Math.floor(n/10)%10,n%10]
 const units=['milhares','centenas','dezenas','unidades']
 const multipliers=[1000,100,10,1]
 const values=parts.map((v,i)=>v*multipliers[i])
 const after=n+1
 const exchange=n%10===9?'Dez unidades se tornam uma dezena.'+(n%100===99?' Dez dezenas formam uma centena.':'')+(n%1000===999?' Dez centenas formam um milhar.':''):'As unidades ainda não completam um grupo de dez.'
 const picture=parts.map((k,i)=>`<div><strong>${k}</strong>${svg(64,64,repeat(9,j=>dot(12+(j%3)*20,12+Math.floor(j/3)*20,7,j<k?first:'var(--base)')))}<span>${units[i]}</span></div>`).join('')
 return {
  result:`${fmt(n)} + 1 = ${fmt(after)}.`,
  description:`Cada ponto preenchido vale uma unidade da ordem indicada. ${parts.map((k,i)=>units[i]+' com '+k+' de 9 pontos preenchidos').join(', ')}. Sem pontos preenchidos, a ordem vale zero.`,
  art:'<div class="lx-place">'+picture+'</div>',
  steps:[`Leia cada coluna pelo valor da posição. ${parts.map((k,i)=>k+' × '+fmt(multipliers[i])).join(' + ')} = ${fmt(n)}.`,
   `Confira as parcelas. ${values.map(fmt).join(' + ')} = ${fmt(n)}.`,
   'Acrescente uma unidade. '+exchange],
  trap:'Um zero no meio mantém as outras posições. Em 2.043, o 4 vale 40 e a casa das centenas está vazia.',
  table:['Valor dos algarismos',['Ordem','Dígito','Parcela'],units.map((u,i)=>[u,parts[i],fmt(values[i])])],
  values
 }
}

function statistics(data){
 const ordered=[...data].sort((a,b)=>a-b),total=sum(data),mean=total/4,median=(ordered[1]+ordered[2])/2
 const range=ordered[3]-ordered[0],top=Math.max(...data)
 const modes=[...new Set(ordered.filter((n,i,a)=>n===a[i-1]))]
 const mode=modes.length?modes.map(fmt).join(' e '):'sem valor repetido'
 const rows=data.map((n,i)=>['Dia '+(i+1),n])
 const scale=top||1
 return {
   result:`Média de ${fmt(mean)} e mediana de ${fmt(median)} atendimentos por dia.`,
   description:`Quatro barras horizontais começam em zero na mesma escala, até ${scale}. ${data.map((v,i)=>'Dia '+(i+1)+' com '+v).join(', ')}. A unidade é um atendimento. Os valores são fictícios.`,
   art:bars(rows,scale)+`<div class="lx-scale"><span>0</span><span>Escala até ${scale}</span></div>`,
   table:['Atendimentos fictícios em quatro dias',['Período','Quantidade'],rows],
   steps:[`Some os quatro dias com o mesmo peso. ${data.join(' + ')} = ${total}. A média é ${total} ÷ 4 = ${fmt(mean)}.`,
    `Ordene os valores (${ordered.join(', ')}). Calcule a média dos dois centrais. (${ordered[1]} + ${ordered[2]}) ÷ 2 = ${fmt(median)}.`,
    `A amplitude é ${top} − ${ordered[0]} = ${range}. ${modes.length?'Os valores com maior frequência são as modas. '+(modes.length===1?'Moda de '+mode+'.':'Há empate entre '+mode+'.'):'Cada valor ocorre uma vez. Pela convenção adotada, a amostra é amodal.'}`],
   trap:'A mediana usa a ordem de grandeza dos números. Os dois dias centrais no calendário podem ter outros valores.',
   values:[mean,median,range,...modes]
 }
}

function urn([stars,squares]){
 const total=stars+squares
 if(!total)return {invalid:0,message:'A urna está vazia. Coloque ao menos uma ficha de qualquer tipo.'}
 const icon=(n,shape)=>svg(220,58,repeat(n,i=>{
   const x=15+27*(i%8),y=15+28*Math.floor(i/8)
   return shape?`<path fill="${first}" d="M${x} ${y-10}l3 7 8 1 -6 5 2 8 -7 -4 -7 4 2 -8 -6 -5 8 -1Z"/>`:block(x-8,y-8,16,16,second,1)
 }))
 return {
   result:`Chance de estrela em uma retirada de ${stars}/${total}, ou ${fmtPct(stars,total)}.`,
   description:`Considere fichas idênticas ao toque e bem misturadas. Na urna, há ${stars} com estrela e ${squares} com quadrado. As figuras só representam as marcas. Cada ficha tem chance de 1 em ${total}.`,
   art:`<div class="lx-symbols"><div>${icon(stars,true)}${stars} com estrela</div><div>${icon(squares,false)}${squares} com quadrado</div></div>`,
   steps:[`Conte as fichas, pois a retirada é uniforme. ${stars} + ${squares} = ${total}.`,
    `A marca quadrada é o evento complementar da estrela. Sua chance é 1 − ${stars}/${total} = ${squares}/${total}, ou ${fmtPct(squares,total)}.`,
    `Toda ficha tem uma das duas marcas. A união desses eventos tem chance de ${total}/${total} = 100%.`],
   trap:'Dois tipos de marca dão chances iguais apenas quando as duas quantidades são iguais.',
   values:[stars,squares,total]
 }
}

const logicNames=['P e Q','P ou Q (inclusivo)','Se P, então Q','P se e somente se Q']
const truthNames=['Verdadeiro','Falso']
function logic([kind,pickP,pickQ]){
 const truth=(p,q)=>[p&&q,p||q,!p||q,p===q][kind]
 const short=b=>b?'V':'F'
 const p=!pickP,q=!pickQ
 const cases=[[true,true],[true,false],[false,true],[false,false]]
 const bits=cases.map(([a,b])=>truth(a,b))
 const rule=[
   'A conjunção exige duas proposições verdadeiras.',
   'A disjunção inclusiva exige pelo menos uma proposição verdadeira. Admite as duas.',
   'A condicional só é falsa quando P ocorre e Q não ocorre.',
   'A bicondicional exige o mesmo valor lógico para as duas proposições.'
 ][kind]
 return {
   result:`${logicNames[kind]} tem valor ${truth(p,q)?'verdadeiro':'falso'} neste caso.`,
   description:`P é ${truthNames[pickP].toLowerCase()} e Q é ${truthNames[pickQ].toLowerCase()}. V representa verdadeiro e F, falso. A tabela exibe as quatro combinações. Examine a linha ${1+2*pickP+pickQ}.`,
   art:grouped([['Proposição P',short(p)],['Proposição Q',short(q)],['Resultado',short(truth(p,q))]]),
   table:[logicNames[kind],['P','Q','Resultado'],cases.map(([a,b],i)=>[short(a),short(b),short(bits[i])])],
   steps:[
    'Use duas linhas com P verdadeiro e duas com P falso. Em cada par, alterne o valor de Q.',
    rule,
    `Ao aplicar a regra a todas as linhas, o resultado verdadeiro aparece em ${sum(bits.map(Number))} de 4 linhas.`],
   trap:'Uma condicional lógica, isolada, não prova que um evento tenha causado o outro.',
   values:bits
 }
}

function lever([left,d1,right,d2]){
 const m1=left*d1,m2=right*d2,diff=m1-m2
 const rotation=diff===0?'Equilíbrio possível':diff>0?'Tendência de giro anti-horário':'Tendência de giro horário'
 const arrow=(x,f,color)=>`<path d="M${x} ${100-9*f}V100m-5 -6l5 6 5 -6" stroke="${color}" stroke-width="3"/>`
 return {
  result:`${rotation}. Momento resultante de ${fmt(diff)} N·m.`,
  description:`Barra rígida horizontal de peso desprezível, com apoio fixo no centro. As marcas distam 1 m entre si. A seta à esquerda indica ${left} N para baixo a ${d1} m do apoio. A seta à direita indica ${right} N para baixo a ${d2} m. O comprimento da seta é proporcional à força. O desenho mostra a posição inicial e as cargas aplicadas.`,
  art:svg(410,146,block(9,102,392,9,'var(--soft)',3)+repeat(13,i=>mark(`M${25+30*i} 102v9`))+
    mark('M205 111l-18 25h36z M170 136h70')+arrow(205-30*d1,left,first)+arrow(205+30*d2,right,second))+
    grouped([['Esquerda',left+' N a '+d1+' m'],['Direita',right+' N a '+d2+' m']]),
  steps:[
   `As forças são perpendiculares à barra. Multiplique a força pela distância ao apoio. À esquerda, ${left} N × ${d1} m = ${m1} N·m. À direita, ${right} N × ${d2} m = ${m2} N·m.`,
   `Considere positivo o sentido anti-horário. O momento das cargas é ${m1} − ${m2} = ${fmt(diff)} newton-metro. A reação no apoio tem braço zero.`,
   diff?'Um momento resultante diferente de zero impede o equilíbrio estático.':'Para que a barra permaneça em repouso, é preciso também uma reação vertical do apoio de '+(left+right)+' N para cima, anulando a soma das forças.'],
  trap:'Duas forças iguais em lados opostos podem produzir momentos diferentes quando as distâncias ao apoio diferem.',
  values:[m1,m2,diff]
 }
}

function punctuation([pick]){
 const responses=[
  ['Espero por você?','Posso ir agora?','espere','aguardar'],
  ['Entro na sala?','Continuo no corredor?','entre','entrar na sala'],
  ['Prossigo com o envio?','Deixo para amanhã?','prossiga','prosseguir com o envio']
 ]
 const [left,right,verb,action]=responses[pick]
 const one='Não '+verb+'.',two='Não, '+verb+'.'
 const person=walking=>svg(140,76,
    dot(walking?71:60,11,7,'var(--soft)')+
    `<path d="${walking?'M69 20l-9 20 19 20 M60 40L43 60 M51 32L67 23l11 10h9':'M60 20v22l-6 18 M60 42l6 18 M49 39l11 -15 11 15'}" stroke="${first}" stroke-width="5" stroke-linecap="round"/>`+
    mark('M30 65h70')+mark(walking?'M94 23h27l-8 -8m8 8l-8 8':'M95 15v20m8 -20v20'))
 const variant=(question,text,move)=>`<div>${pick===0?person(move):''}<span>${question}</span><strong>${text}</strong></div>`
 return {
  result:'A vírgula muda o alcance da negativa.',
  description:`Na primeira conversa, a pergunta é “${left}” e a resposta é “${one}” Na segunda, a pergunta é “${right}” e a resposta é “${two}”${pick===0?' A primeira cena mostra a pessoa seguindo caminho. A segunda, a pessoa parada.':''}`,
  art:'<div class="lx-dialog">'+variant(left,'<u>Não '+verb+'</u>.',true)+variant(right,'<u>Não,</u> '+verb+'.',false)+'</div>',
  steps:[
   `Sem vírgula, “não” modifica o verbo. A orientação é evitar a ação de ${action}.`,
   `Com a vírgula, “não” responde à pergunta anterior. Depois da pausa, “${verb}” indica a ação afirmativa de ${action}.`],
  trap:'Leia também o que foi perguntado. A função da vírgula depende da construção, do contexto e da entonação.',
  values:[one,two]
 }
}

function proposal([level]){
 const pieces=[
  ['Agente','A coordenação da biblioteca'],
  ['Ação','deve reduzir a espera na retirada de livros'],
  ['Meio','com um balcão para reservas já separadas'],
  ['Verificação','e comparar o tempo mediano de espera antes e depois da mudança.']
 ]
 const used=level===0?2:level===1?3:4
 const excerpt=pieces.slice(0,used).map(item=>item[1]).join(' ')+(used===4?'':'.')
 const tags=pieces.map(([key,value],i)=>[key,i<used?value:'Ainda ausente'])
 return {
  result:['A primeira versão indica responsável e intenção.','A segunda acrescenta uma medida concreta.','A terceira informa como acompanhar o resultado.'][level],
  description:`Proposta em análise. “${excerpt}” As quatro perguntas deste exercício identificam quem age, qual é a ação, como executá-la e como acompanhar o resultado.`,
  art:'<div class="lx-phrase">'+tags.map(([key,v],i)=>`<div class="${i>=used?'lx-missing':''}"><b>${key}</b> ${v}</div>`).join('')+'</div>',
  steps:[
    'O pedido é propor uma mudança viável para reduzir a espera e indicar como verificá-la. A coordenação responde pela medida.',
    ['Faltam uma forma de organizar a retirada e um indicador para avaliar os efeitos.','Separar as reservas muda o fluxo de retirada. Ainda falta medir se a espera de fato diminuiu.','A mediana ajuda a descrever a espera típica. Para interpretar a mudança, compare turnos com demanda e equipe semelhantes.'][level]],
  trap:'A comparação entre dois períodos, sozinha, não demonstra que o novo balcão causou a melhora. A rubrica é específica deste exercício.',
  table:['Elementos localizados',['Papel','Trecho da proposta'],tags],
  values:[used]
 }
}

function backup([kind,day]){
 const days=['Segunda','Terça','Quarta','Quinta','Sexta']
 const type=kind?'diferencial':'incremental'
 const sets=days.map((d,i)=>[d,i?type:'completa',!i||i===day||(!kind&&i<day)?'Usar':'Dispensar'])
 const required=sets.filter(r=>r[2]==='Usar')
 return {
   result:`Para restaurar o fim de ${days[day].toLowerCase()}, use ${required.length} ${required.length===1?'cópia':'cópias'}.`,
   description:`Há uma cópia completa no fim da segunda e uma ${type} ao fim de cada dia seguinte até sexta. Todos os arquivos foram verificados. A linha temporal marca a sequência de restauração, em ordem cronológica.`,
   art:'<div class="lx-sequence">'+sets.map(([d,t,v])=>`<div class="${v==='Usar'?'':'lx-missing'}"><b>${d}</b><span>${t}</span><strong>${v}</strong></div>`).join('')+'</div>',
   table:['Cópias neste cenário fictício',['Dia','Tipo','Para voltar'],sets],
   steps:[
    kind?'Uma diferencial inclui todas as mudanças desde a completa.':'Cada incremental depende da sequência anterior para recuperar todas as alterações.',
    'Aplique nesta ordem. '+required.map(r=>r[0].toLowerCase()).join(', ')+'.',
    day===0?'A versão desejada já está na cópia completa.':'Pare na versão pedida. Uma cópia posterior pode conter alterações indesejadas.'],
   trap:'O modelo supõe um único conjunto com uma completa inicial. Sistemas com cópias sintéticas ou outras políticas podem exigir um processo diferente.',
   values:required.map(r=>r[0])
 }
}

function project([one,two,review]){
 const firstPath=one+review,secondPath=two+review,days=Math.max(firstPath,secondPath)
 const longest=one===two?'As duas sequências são críticas.':one>two?'O texto determina o início da revisão.':'A ilustração determina o início da revisão.'
 const row=(title,n)=>`<div><b>${title}</b><div class="lx-track"><i style="width:${100*n/days}%"></i><em style="width:${100*review/days}%"></em></div><span>${daysText(n)} de produção, ${daysText(Math.max(one,two)-n)} de espera e ${daysText(review)} de revisão</span></div>`
 return {
  result:`Prazo mínimo de ${days} dias. ${longest}`,
  description:`As duas barras têm escala de zero a ${days} dias. Texto e ilustração começam juntos, com equipes independentes. O texto leva ${daysText(one)} e a ilustração leva ${daysText(two)}. A parte vazia é espera. O trecho listrado representa a mesma revisão de ${daysText(review)} nas duas barras, iniciada após as duas entregas.`,
  art:'<div class="lx-plan">'+row('Texto',one)+row('Ilustração',two)+'</div>',
  steps:[`Considere dias inteiros contínuos, recursos disponíveis e nenhuma interrupção. O caminho do texto soma ${one} + ${review} = ${firstPath} dias. O da ilustração soma ${two} + ${review} = ${secondPath} dias.`,
    `A etapa comum começa quando ambos os arquivos estiverem prontos. A revisão só começa após ${daysText(Math.max(one,two))}. A diferença entre as duas durações de produção é de ${daysText(Math.abs(one-two))}.`],
  trap:'Somar as três durações trataria as duas produções simultâneas como se ocorressem uma depois da outra.',
  values:[days,Math.abs(one-two)]
 }
}

function connector([kind]){
 const cases=[
   ['mas','a fila continuou longa.','contraste','A ampliação sugere que a fila diminuiria. A segunda oração quebra essa expectativa.'],
   ['por isso','foi possível receber o grupo da noite.','consequência','A nova possibilidade é apresentada como efeito da ampliação.'],
   ['e','a equipe instalou um painel.','adição','São informadas duas mudanças. A frase isolada não afirma que uma tenha causado a outra.']
 ]
 const [word,ending,relationship,reason]=cases[kind]
 const start='O posto ampliou o horário'
 return {
   result:'A relação predominante é de '+relationship+'.',
   description:`O primeiro trecho apresenta uma mudança. A ligação “${word}” introduz o trecho seguinte. Leia a frase inteira. “${start}${kind===2?'':','} ${word} ${ending}”`,
   art:`<div class="lx-link"><span>${start}${kind===2?'':','}</span><b>${word}</b><span>${ending}</span></div>`,
   steps:['Isole as duas informações e examine como a segunda se encaixa na primeira.',reason],
   trap:'Usar uma lista de conectores sem considerar as duas orações pode levar à interpretação errada. Um mesmo termo pode exercer diferentes funções.',
   values:[word,relationship]
 }
}
function rates([before,after]){
 const diff=after-before
 const rel=before?fmtPct(diff,before):'indefinida, porque o valor inicial é zero'
 return {
   result:`Diferença de ${fmt(diff)} em pontos percentuais. Variação relativa ${rel}.`,
   description:`Taxas fictícias de conclusão de uma tarefa, com o mesmo critério em dois períodos. A primeira taxa é ${before}% e a segunda, ${after}%. As barras começam em zero e usam a escala completa de 0% a 100%.`,
   art:bars([['Antes',before],['Depois',after]],100)+'<div class="lx-scale"><span>0%</span><span>100%</span></div>',
   steps:[
    `Para obter a diferença em pontos percentuais, subtraia os valores das taxas. ${after} − ${before} = ${fmt(diff)}.`,
    before?`Compare essa diferença com a taxa inicial. Divida ${fmt(diff)} por ${before} e multiplique por 100. O resultado em porcentagem é ${rel}.`:'Uma divisão por zero não é definida. Comunique a diferença em pontos percentuais.'],
   trap:'Se a taxa passar de 10% para 20%, ela sobe 10 pontos percentuais e dobra em relação ao início. Qual base a pergunta pede?',
   table:['Conclusões em cada grupo hipotético de 100 tarefas',['Grupo','Concluídas','Total'],[['Antes',before,100],['Depois',after,100]]],
   values:[diff,before?diff/before:null]
 }
}
function controls([change]){
 const b=change===1?30:20,c=change===2?2:1
 const altered=['Apenas a pista mudou.','A altura inicial também mudou.','O carrinho também mudou.'][change]
 const trial=(name,track,height,car)=>`<div><b>${name}</b>${svg(176,87,
   mark(`M8 ${70-height*1.75}L114 70h54`)+
   `<g transform="translate(30 ${70-height*1.75*(1-22/106)}) rotate(${Math.atan(height*1.75/106)*180/Math.PI})">${block(-15,-16,30,11,car===1?'var(--soft)':'var(--peach)',3)}${dot(-8,-4,3)}${dot(8,-4,3)}</g>`+
   (track?repeat(8,i=>mark(`M${116+6*i} 71l4 6`)):''))}<span>${track?'Pista áspera':'Pista lisa'} · ${height} cm · carrinho ${car}</span></div>`
 return {
   result:altered,
   description:`Duas rampas de mesmo percurso horizontal terminam em pistas planas. No desenho esquemático, a rampa A parte de 20 cm com o carrinho 1 e termina em pista lisa. A rampa B parte de ${b} cm com o carrinho ${c} e termina em pista áspera, marcada com traços. Não há dados medidos.`,
   art:'<div class="lx-dialog">'+trial('Ensaio A',0,20,1)+trial('Ensaio B',1,b,c)+'</div>',
   steps:[
    'Queremos variar a textura da pista plana. A resposta medida seria a distância percorrida nela até a parada, em centímetros.',
    change?'A comparação mistura condições. Use o mesmo carrinho e a mesma altura de 20 cm nos dois ensaios antes de comparar as pistas.':'Mantendo rampa, carrinho e soltura sem impulso iguais, compare distâncias em várias repetições e registre a variação.'],
   trap:'Um plano de teste não fornece um resultado observado. Seria preciso realizar as medições antes de afirmar o efeito.',
   table:['Planejamento dos dois ensaios',['Condição','A','B'],[['Pista','lisa','áspera'],['Altura','20 cm',b+' cm'],['Carrinho',1,c]]],
   values:[b,c]
 }
}

function pipeline([action]){
 const paths=[
  [['Entrada','Teclado','Recebe o número digitado.'],['Cálculo','Processador','Executa a soma programada.'],['Saída','Monitor','Mostra o total calculado.']],
  [['Entrada','Microfone','Capta o som a ser registrado.'],['Tratamento','Processador','Executa a codificação em software.'],['Gravação','Armazenamento','Guarda o arquivo de áudio.']],
  [['Leitura','Armazenamento','Fornece os dados do arquivo salvo.'],['Preparação','Processador','Executa o programa que prepara as páginas.'],['Saída','Impressora','Produz as páginas físicas.']]
 ]
 const rows=paths[action]
 return {
  result:rows[0][1]+', '+rows[1][1].toLowerCase()+' e '+rows[2][1].toLowerCase()+'.',
  description:'Fluxo simplificado em três etapas de uma tarefa local. '+rows.map(([step,part,phrase],i)=>`${i+1}. ${step} com ${part.toLowerCase()}. ${phrase}`).join(' '),
  art:grouped(rows.map(([step,part],i)=>[(i+1)+' · '+step,part])),
  table:['Etapa e componente em destaque',['Etapa','Componente'],rows.map(([a,b])=>[a,b])],
  steps:['Acompanhe primeiro de onde saem os dados. Localize depois a instrução executada e o destino do resultado.',
    'O percurso real também envolve memória, controladores e programas. O esquema destaca apenas uma função por etapa.'],
  trap:'Mostrar o total e efetuar a soma são tarefas distintas. O componente que apresenta o dado não precisa tê-lo calculado.',
  values:rows.map(r=>r[1])
 }
}

function stock([perDay,delay,reserve,now]){
 const demand=perDay*delay,point=demand+reserve
 return {
   result:`Ponto de reposição de ${unitsText(point)}. ${now<=point?'Faça o pedido agora.':'Acompanhe o saldo.'}`,
   description:`Com consumo constante de ${unitsText(perDay)} por dia e entrega em ${daysText(delay)}, o consumo esperado na espera é ${demand}. A reserva é de ${unitsText(reserve)}. A primeira barra mostra o ponto de reposição e a segunda mostra o saldo disponível de ${unitsText(now)}. Ambas partem do zero em escala comum até ${Math.max(point,now)}.`,
   art:bars([['Reposição',point],['Estoque',now]],Math.max(point,now)),
   steps:[`Estime o consumo antes de chegar o pedido. ${perDay} × ${delay} = ${unitsText(demand)}.`,
    `Some o estoque de segurança. ${demand} + ${reserve} = ${point}. Neste exemplo, sem pedidos em trânsito, encomende ao atingir esse nível ou ficar abaixo dele.`,
    now<demand?'O saldo atual é inferior à demanda até a entrega. Será preciso tratar o risco de falta antes do prazo.':'Pelo consumo previsto, o saldo atual cobre o intervalo de entrega.'],
   trap:'O ponto de reposição informa quando comprar. O tamanho do pedido precisaria de outra regra.',
   values:[demand,point,now<=point]
 }
}

function balance([purchase,upfront]){
 if(upfront>purchase)return {invalid:1,message:'O pagamento não pode superar o preço do equipamento.'}
 const owed=purchase-upfront,cash=5000-upfront,total=cash+purchase
 const visible=[['Caixa',cash],['Bem',purchase],['Dívida',owed],['Capital',5000]]
 const rows=[['Caixa','5.000',fmt(cash)],['Equipamento','0',fmt(purchase)],['Dívida','0',fmt(owed)],['Patrimônio líquido','5.000','5.000']]
 return {
   result:`O ativo totaliza R$ ${fmt(total)},00. O patrimônio líquido continua em R$ 5.000,00.`,
   description:`A entidade começou com R$ 5.000,00 em caixa, integralmente aportados pelos sócios. Ela adquire um equipamento de R$ ${fmt(purchase)},00 e paga R$ ${fmt(upfront)},00 na aquisição. As quatro barras comparam os saldos após a operação, em reais, desde zero até R$ 5.000,00. O capital inicial é a única conta do patrimônio líquido neste caso.`,
   art:bars(visible,5000)+'<div class="lx-scale"><span>R$ 0</span><span>R$ 5.000</span></div>',
   table:['Saldos em reais, imediatamente antes e depois da compra',['Conta','Antes','Depois'],rows],
   steps:[
    `Subtraia a parte paga. O caixa passa a R$ ${fmt(cash)},00 e o restante a pagar é R$ ${fmt(owed)},00.`,
    `Ativo = caixa + equipamento. Em reais, ${fmt(cash)} + ${fmt(purchase)} = ${fmt(total)}. O mesmo valor é a soma da dívida com o patrimônio líquido. ${fmt(owed)} + 5.000 = ${fmt(total)}.`],
   trap:'Uma saída de caixa não é necessariamente despesa. O equipamento foi reconhecido como ativo. O modelo desconsidera juros, tributos e depreciação.',
   values:[cash,owed,total]
 }
}

const descriptor=(title,kind,goal,fields,draw,transfer,solution,source=null)=>({
 title,kind,goal,fields,draw,transfer,solution,source,version:1
})
export const labs093={
 'D01.M14.T02':descriptor(
  'Como uma vírgula muda a orientação','Comparação de diálogos',
  'Compare duas conversas. Descubra se a negativa modifica uma ação ou responde à pergunta anterior.',
  [choice('Ação em discussão',['Esperar','Entrar','Prosseguir'])],punctuation,
  'A amiga perguntou se deveria voltar ao início da fila. A resposta foi “Não, fique aqui.” O que foi recusado?',
  'A volta ao início foi recusada. A instrução depois da vírgula pede que ela permaneça onde está.'),
 'D02.M05.T01':descriptor(
  'O elo entre duas ideias','Relação de sentido',
  'Compare o que permanece e o que muda ao escolher outra continuação para o aviso do posto.',
  [choice('Relação a explorar',['Contraste','Consequência','Adição'])],connector,
  '“O arquivo estava completo, porém chegou fora do prazo.” Que expectativa é contrariada?',
  'Estar completo favoreceria a aceitação do arquivo. O atraso cria um obstáculo e “porém” marca o contraste.'),
 'D05.M02.T04':descriptor(
  'Da intenção à proposta verificável','Revisão de escrita',
  'Examine três versões de uma proposta para uma biblioteca fictícia. Localize a ação, quem a executa e como medir seu efeito.',
  [choice('Versão',['1 · Intenção','2 · Com uma medida','3 · Com indicador'],2)],proposal,
  'Uma escola pretende diminuir o desperdício de papel. Proponha uma ação e uma forma de saber se funcionou.',
  'Uma possibilidade é configurar a impressão frente e verso nos equipamentos da secretaria e acompanhar o número de folhas por documento, preservando os materiais que exijam impressão de um lado só.'),
 'D08.M01.T01':descriptor(
  'Quando a unidade vira dezena','Quadro posicional',
  'Leia as ordens da esquerda para a direita. Experimente terminar o número em 9, 99 ou 999 e acrescente uma unidade.',
  [intField('Número inteiro',0,9999,3099)],place,
  'Em 4.070 e 4.700, quantas vezes o valor do algarismo 7 aumenta?',
  'Ele passa de 70 para 700. A mudança de uma ordem para a esquerda multiplica o valor por dez.'),
 'D08.M04.T01':descriptor(
  'Frações com a mesma área','Partes de uma unidade',
  'Compare duas divisões da mesma unidade. Mude a quantidade marcada ou o total de partes para descobrir o que se conserva.',
  [intField('Partes marcadas',0,12,3),intField('Total de partes',1,12,8)],fraction,
  'Uma equipe reservou metade de um turno de 6 horas. Outra reservou 3 de 6 partes iguais de um turno de 8 horas. As durações coincidem?',
  'As frações são equivalentes, mas as unidades diferem. A primeira reservou 3 horas e a segunda, 4 horas.'),
 'D08.M08.T01':descriptor(
  'Medir a volta ou cobrir o piso','Grade em escala',
  'Altere as medidas de um terreno retangular. Veja como mudam o comprimento do contorno e a área interna.',
  [intField('Largura em metros',1,12,8),intField('Altura em metros',1,12,4)],geometry,
  'Dois jardins medem 6 m por 2 m e 4 m por 4 m. A mesma cerca cabe nos dois? E a mesma quantidade de grama?',
  'Cada contorno mede 16 m. As áreas são 12 m² e 16 m². O segundo jardim exige mais 4 m² de grama.'),
 'D10.M02.T04':descriptor(
  'As quatro linhas da tabela-verdade','Tabela de possibilidades',
  'Escolha o conectivo e os valores de duas proposições. Localize o caso de interesse na tabela completa.',
  [choice('Conectivo',logicNames,2),choice('Valor de P',truthNames),choice('Valor de Q',truthNames,1)],logic,
  '“O pedido tem selo ou tem assinatura”, com “ou” inclusivo. Em que situação a frase é falsa?',
  'Se ambas as condições forem falsas. Basta uma delas ser verdadeira para satisfazer a disjunção inclusiva.'),
 'D11.M02.T01':descriptor(
  'De um ponto ao outro na reta','Posição e deslocamento',
  'Use o zero como referência. Inverta a saída e a chegada e observe qual medida muda de sinal.',
  [intField('Saída em unidades',-10,10,-3),intField('Chegada em unidades',-10,10,5)],line,
  'Um elevador sai do andar 4, vai até o andar 7 e termina no andar 2. Quantos intervalos ele percorre e qual o deslocamento?',
  'Ele sobe 3 intervalos e desce 5. O percurso soma 8, enquanto o deslocamento é 2 − 4 = −2 andares.'),
 'D13.M02.T01':descriptor(
  'Fichas e eventos complementares','Urna com duas marcas',
  'Misture fichas com duas marcas possíveis. Relacione a quantidade de cada tipo com a chance de uma única retirada.',
  [intField('Fichas com estrela',0,16,3),intField('Fichas com quadrado',0,16,7)],urn,
  'Há 20 cartões numerados de 1 a 20. Se cada um tem a mesma chance de sair, qual é a chance de evitar os múltiplos de cinco?',
  'Os múltiplos são 5, 10, 15 e 20. Restam 16 cartões. A chance é 16/20 = 80%.'),
 'D14.M03.T01':descriptor(
  'O efeito de um dia atípico','Gráfico de atendimentos',
  'Compare média, mediana e amplitude em quatro dias. Troque apenas o último valor por 100 e observe qual medida muda mais.',
  [1,2,3,4].map(i=>intField('Dia '+i+' em atendimentos',0,999,i*10)),statistics,
  'Os tempos de espera foram 3, 3, 5 e 29 minutos. Qual medida representa melhor o centro se o último tempo foi excepcional?',
  'A mediana, 4 minutos, é menos sensível à espera excepcional. A média é 10 minutos. Ela continua útil para distribuir o total de minutos igualmente.'),
 'D16.M02.T01':descriptor(
  'Porcentagem e pontos percentuais','Comparação de taxas',
  'Use duas taxas de conclusão. Compare a diferença em pontos percentuais com a variação em relação ao início.',
  [intField('Taxa anterior em %',0,100,40),intField('Taxa nova em %',0,100,50)],rates,
  'A taxa de faltas caiu de 8% para 6%. Qual foi a redução relativa?',
  'A queda de 2 pontos percentuais corresponde a 2 ÷ 8 = 0,25, ou 25% da taxa inicial.'),
 'D17.M01.T01':descriptor(
  'O que muda entre dois ensaios?','Controle de variáveis',
  'Planeje um teste de deslocamento de um carrinho. Descubra o que manter constante para investigar a textura da pista.',
  [choice('Condições do ensaio B',['Outra pista','Outra pista e altura','Outra pista e carrinho'],1)],controls,
  'Para comparar o isolamento de duas caixas, é suficiente guardar uma garrafa fria grande em uma e uma pequena na outra?',
  'O tamanho das garrafas cria outra diferença. Use garrafas equivalentes com o mesmo volume e temperatura inicial. Meça a temperatura após o mesmo tempo no mesmo ambiente.'),
 'D18.M04.T01':descriptor(
  'Por que a distância ao apoio importa','Alavanca em escala',
  'Teste o equilíbrio de uma barra ideal inicialmente em repouso. Combine forças e distâncias e compare os momentos em relação ao apoio.',
  [intField('Força esquerda em N',1,10,4),intField('Braço esquerdo em m',1,6,3),intField('Força direita em N',1,10,6),intField('Braço direito em m',1,6,2)],lever,
  'Uma força perpendicular de 8 N atua a 0,5 m de uma dobradiça. Que força perpendicular a 0,2 m produziria o mesmo momento em módulo?',
  'O momento vale 8 × 0,5 = 4 N·m. A força buscada é 4 ÷ 0,2 = 20 N.',
  {label:'OpenStax · University Physics, volume 1, seção 12.1',url:'https://openstax.org/books/university-physics-volume-1/pages/12-1-conditions-for-static-equilibrium'}),
 'D31.M01.T01':descriptor(
  'Por onde passam os dados?','Fluxo de informação',
  'Siga uma tarefa do começo ao fim. Relacione a entrada, o processamento e o destino dos dados aos componentes usados.',
  [choice('Tarefa',['Somar na calculadora','Gravar áudio','Imprimir um arquivo'])],pipeline,
  'Ao digitalizar uma folha e ver a prévia na tela, qual equipamento fornece a entrada e qual apresenta a saída?',
  'O scanner captura a folha e o monitor exibe a prévia. Salvar o arquivo para uso posterior envolve armazenamento.'),
 'D35.M04.T01':descriptor(
  'Uma cópia basta para restaurar?','Linha do tempo de arquivos',
  'Escolha o tipo de cópia feito após a completa. Depois indique o dia ao qual deseja retornar e compare a sequência necessária.',
  [choice('Tipo após a completa',['Incremental','Diferencial']),choice('Fim do dia desejado',['Segunda','Terça','Quarta','Quinta','Sexta'],3)],backup,
  'Uma equipe tem a completa de domingo e as incrementais de segunda e quarta. A de terça foi perdida. Está garantida a recuperação de quarta?',
  'Neste esquema, falta um elo. A cópia de quarta cobre as mudanças desde terça e pode deixar de fora alterações anteriores.'),
 'D49.M02.T01':descriptor(
  'O momento de repor o estoque','Barras de reposição',
  'Em um almoxarifado fictício, compare o saldo com o consumo durante a espera por uma nova entrega.',
  [intField('Consumo por dia',1,99,10),intField('Prazo em dias',1,30,4),intField('Reserva em unidades',0,500,15),intField('Saldo em unidades',0,4000,50)],stock,
  'O consumo é de 8 unidades por dia. O prazo aumenta de 2 para 5 dias. Mantida a reserva, qual o efeito no ponto de pedido?',
  'São mais 3 dias de consumo. O ponto de pedido aumenta 3 × 8 = 24 unidades.'),
 'D52.M02.T01':descriptor(
  'O prazo com duas tarefas paralelas','Cronograma com dependência',
  'Texto e ilustração são preparados ao mesmo tempo. A revisão só começa após as duas entregas. Experimente encurtar uma das tarefas.',
  [intField('Texto em dias',1,30,4),intField('Ilustração em dias',1,30,7),intField('Revisão em dias',1,15,2)],project,
  'Se a mesma pessoa fizer uma tarefa de 4 dias e outra de 6, sem poder sobrepô-las, quando termina uma conferência posterior de 2 dias?',
  'Sem sobreposição, o prazo mínimo é 4 + 6 + 2 = 12 dias. A hipótese de equipes independentes deixou de valer.'),
 'D54.M01.T01':descriptor(
  'O que muda ao comprar um bem?','Saldos patrimoniais',
  'Uma entidade fictícia adquire um equipamento. Separe o valor pago agora, o saldo a pagar e a posição do patrimônio líquido.',
  [intField('Preço em reais',1,5000,3000),intField('Pagamento imediato em reais',0,5000,1000)],balance,
  'Depois de uma compra a prazo, a entidade paga R$ 400,00 da dívida com caixa, sem juros. O patrimônio líquido se altera?',
  'O ativo e a obrigação diminuem em R$ 400,00. A diferença entre os dois permanece igual.')
}

// Os dados do DOM só entram no modelo após a validação da faixa.
// Não há gravação em perfil, armazenamento, notas ou histórico de questões.
export function calculateLab093(id,input){
 if(!Object.hasOwn(labs093,id))throw Error('Laboratório desconhecido.')
 const {fields,draw}=labs093[id]
 if(!Array.isArray(input)||input.length!==fields.length)throw Error('Conjunto de campos inválido.')
 const parsed=[]
 for(const [i,{label,min,max,choices}] of fields.entries()){
   const raw=input[i]
   const text=typeof raw==='string'?raw.trim().replace(/^−/,'-'):Number.isSafeInteger(raw)?String(raw):''
   const value=Number(text)
   if(!/^-?[0-9]{1,5}$/.test(text)||value<min||value>max)
    return {invalid:i,message:choices?'Escolha uma das opções em '+label+'.':label+'. Digite um inteiro entre '+fmt(min)+' e '+fmt(max)+', sem separar os milhares.'}
   parsed.push(value||0)
 }
 return draw(parsed)
}

const fieldMarkup=({label,min,max,start,choices},i)=>{
 const name='lx'+i
 const control=choices?
   `<select name="${name}">${choices.map((s,k)=>`<option value="${k}"${start===k?' selected':''}>${escapeLab(s)}</option>`).join('')}</select>`:
   `<span class="lx-range">De ${fmt(min)} a ${fmt(max)}</span><input type="text" name="${name}" value="${start}" inputmode="${min<0?'text':'numeric'}" autocomplete="off" spellcheck="false">`
 return `<label><span>${escapeLab(label)}</span>${control}</label>`
}
const tableMarkup=([caption,head,rows])=>`<div class="lx-data"><table>
 <caption>${escapeLab(caption)}</caption>
 <thead><tr>${head.map(label=>'<th scope="col">'+escapeLab(label)+'</th>').join('')}</tr></thead>
 <tbody>${rows.map(row=>'<tr><th scope="row">'+escapeLab(row[0])+'</th>'+row.slice(1).map(x=>'<td>'+escapeLab(x)+'</td>').join('')+'</tr>').join('')}</tbody>
 </table></div>`
function resultMarkup(model){
 return `<figure>
    <figcaption>${escapeLab(model.result)}</figcaption>
    <div class="lx-picture" aria-hidden="true">${model.art}</div>
    <p class="lx-desc">${escapeLab(model.description)}</p>
   </figure>
   ${model.table?tableMarkup(model.table):''}
   <h3>Como interpretar</h3><ol>${model.steps.map(s=>'<li>'+escapeLab(s)+'</li>').join('')}</ol>
   <p class="lx-clue"><strong>Confira o raciocínio</strong> · ${escapeLab(model.trap)}</p>`
}
const exampleInput=lab=>lab.fields.map(f=>f.start)
export function lab093(id,standalone=false){
 if(!Object.hasOwn(labs093,id))return ''
 const lab=labs093[id],model=calculateLab093(id,exampleInput(lab))
 return `<section class="lx-lab card" data-lx="${id}" data-literal aria-label="Experiência de estudo">
   <small>${standalone?'Laboratório':escapeLab(lab.kind)} · prática sem nota</small>
   <h2>${escapeLab(standalone?lab.kind:lab.title)}</h2><p>${escapeLab(lab.goal)}</p>
   <form novalidate>
    <div class="lx-fields">${lab.fields.map(fieldMarkup).join('')}</div>
    ${lab.fields.some(f=>!f.choices)?'<span class="lx-note">Use números inteiros, sem pontos ou vírgulas.</span>':''}
    <div class="actions"><button class="btn" type="submit">Atualizar exemplo</button>
      <button type="reset" class="inline">Restaurar exemplo</button></div>
    <p role="status" aria-atomic="true" class="lx-status"></p>
   </form>
   <div class="lx-output">
    <div class="actions lx-tools">
      <button class="inline" type="button" data-lx-zoom aria-pressed="false">Ampliar exemplo</button>
      <button class="inline" type="button" data-lx-read hidden>Ouvir descrição</button>
    </div>
    <div class="lx-model">${resultMarkup(model)}</div>
   </div>
   <div class="lx-transfer"><h3>Tente em outra situação</h3>
     <p>${escapeLab(lab.transfer)}</p>
     <details><summary>Conferir a resolução</summary><p></p></details>
   </div>
   ${lab.source?`<p class="source"><a class="inline" href="${escapeLab(lab.source.url)}" target="_blank" rel="noreferrer">${escapeLab(lab.source.label)} (nova aba)</a></p>`:''}
 </section>`
}
function narration({result,description,steps,table,trap}){
 const lines=table?[table[0],...table[2].map(row=>row.map((v,i)=>table[1][i]+' '+v).join(', '))]:[]
 return [result,description,...lines,...steps,trap].join('\n')
  .replaceAll('×',' vezes ').replaceAll('÷',' dividido por ').replaceAll('−',' menos ')
  .replaceAll('N·m','newton metro').replaceAll('m²','metros quadrados')
}
const prepared=new WeakSet()
export function bindLabs093(root,reader,rate=1){
 const nodes=root.matches?.('.lx-lab')?[root]:root.querySelectorAll('.lx-lab')
 for(const box of nodes){
   if(prepared.has(box))continue
   const id=box.dataset.lx
   if(!Object.hasOwn(labs093,id))continue
   prepared.add(box)
   const lab=labs093[id],q=s=>box.querySelector(s)
   const form=q('form'),status=q('.lx-status'),content=q('.lx-model'),output=q('.lx-output')
   const inputs=[...form.querySelectorAll('input,select')]
   const read=q('[data-lx-read]'),size=q('[data-lx-zoom]'),transfer=q('.lx-transfer details')
   let model=calculateLab093(id,exampleInput(lab))
   const invalidate=()=>{
     if(!output.hidden)reader?.stop?.()
     output.hidden=true
     content.replaceChildren()
     for(const input of inputs)input.removeAttribute('aria-invalid')
     status.classList.remove('lx-error')
     status.textContent='Valores alterados. Use “Atualizar exemplo” para conferir.'
   }
   function show(restoring=false){
     reader?.stop?.()
     for(const input of inputs)input.removeAttribute('aria-invalid')
     model=calculateLab093(id,inputs.map(el=>el.value))
     if(model.invalid!==undefined){
       output.hidden=true
       content.replaceChildren()
       status.classList.add('lx-error')
       status.textContent=model.message
       inputs[model.invalid].setAttribute('aria-invalid','true')
       inputs[model.invalid].focus({preventScroll:true})
       return
     }
     status.classList.remove('lx-error')
     content.innerHTML=resultMarkup(model)
     output.hidden=false
     status.textContent=(restoring?'Exemplo restaurado. ':'Exemplo atualizado. ')+model.result
   }
   form.addEventListener('input',invalidate)
   form.addEventListener('change',e=>{if(e.target.tagName==='SELECT'&&!output.hidden)invalidate()})
   form.addEventListener('submit',e=>{
     e.preventDefault()
     e.stopPropagation()
     show()
   })
   form.addEventListener('reset',e=>{
     e.preventDefault()
     e.stopPropagation()
     inputs.forEach((el,i)=>{el.value=lab.fields[i].start})
     show(true)
   })
   if(reader?.play){
     read.hidden=false
     read.addEventListener('click',()=>{
       if(!output.hidden)reader.play(read,narration(model),rate)
     })
   }
   size.addEventListener('click',()=>{
     const larger=content.classList.toggle('lx-large')
     size.setAttribute('aria-pressed',String(larger))
     size.textContent=larger?'Voltar ao tamanho normal':'Ampliar exemplo'
   })
   transfer.addEventListener('toggle',()=>{
     transfer.querySelector('p').textContent=transfer.open?lab.solution:''
   })
 }
}
