// Prática guiada e local. Não registra tentativa, acerto ou aprovação.
const accent='D01.M04'
const evidence='D02.M01'
const positions=['Na última sílaba, oxítona','Na penúltima, paroxítona','Na antepenúltima, proparoxítona']
const words=[
 ['janela',['ja','ne','la'],1,'Pronuncie a palavra toda. Nem toda sílaba tônica recebe sinal gráfico.',
   'Em ja-ne-la, a força recai em ne. A terminação a permite a escrita desta paroxítona sem acento gráfico.'],
 ['sabiá',['sa','bi','á'],2,'Imagine o nome da ave. Observe a vogal final depois de bi.',
   'Em sa-bi-á, o último a é tônico. A oxítona terminada em a recebe acento. Compare com sabia, forma de saber.'],
 ['sílaba',['sí','la','ba'],0,'Depois da vogal acentuada, conte quantas sílabas ainda faltam.',
   'Sí é a antepenúltima. Depois dela vêm la e ba. Toda proparoxítona recebe acento gráfico.'],
 ['saída',['sa','í','da'],1,'Separe a e i. Pense em qual das duas vogais faz mais força.',
   'O i é tônico e está sozinho na sílaba. O hiato explica o acento em sa-í-da. A posição de í torna a palavra paroxítona.'],
 ['armazém',['ar','ma','zém'],2,'Leia a palavra sem parar em ma. Preste atenção ao final nasal.',
   'A sílaba forte é zém. O acento segue a regra das oxítonas terminadas em em.'],
 ['lâmpada',['lâm','pa','da'],0,'Diga a palavra e conte de trás para a frente até a sílaba mais forte.',
   'Da é a última e pa é a penúltima. A força recai na antepenúltima, lâm. A palavra é proparoxítona.']
]
const notices=[
 ['Cheguei às 10h para retirar um cartão. Em qual horário começa a retirada?',
   ['A biblioteca abre às 8h.','Os cartões ficam disponíveis a partir das 11h.','Os livros podem ser devolvidos até as 18h.'],
   1,['Às 8h','Às 10h','Às 11h'],2,
   'Procure a frase sobre o serviço solicitado. A hora de chegada é uma informação diferente.',
   'A expressão “a partir das 11h” informa o início da retirada. A abertura da biblioteca às 8h não antecipa esse horário.'],
 ['Uso cadeira de rodas. Qual entrada o aviso indica para acesso sem degraus?',
   ['Pelo jardim, use a entrada com rampa e sem degraus.','A escadaria principal dá acesso ao saguão.','A bilheteria fica no piso térreo.'],
   0,['A escadaria principal','A entrada pelo jardim','A porta da bilheteria'],1,
   'O destino e o trajeto são coisas diferentes. Procure a condição de acesso.',
   'O primeiro trecho menciona a rampa no jardim. A localização da bilheteria não informa se a porta tem degraus.'],
 ['Tenho 17 anos e já apresentei o documento com foto. Qual outra exigência se aplica à minha inscrição?',
   ['O curso tem doze encontros.','Cada pessoa deve mostrar documento com foto.','Participantes com menos de 18 anos precisam entregar autorização do responsável.'],
   2,['Entregar autorização do responsável','Completar os doze encontros antes da inscrição','Exibir um segundo documento com foto'],0,
   'Procure o trecho com uma condição de idade e compare 17 com o limite informado.',
   'Dezessete é menor que dezoito. A condição do último trecho exige autorização, além do documento que já foi apresentado.'],
 ['Quero participar no sábado. Qual é o prazo para reservar a vaga?',
   ['As sessões começam às 14h.','Para a sessão de sábado, reserve até as 16h da sexta-feira anterior.','A lista de espera abre no sábado às 9h.'],
   1,['Sábado às 14h','Sexta-feira às 16h','Sábado às 9h'],1,
   'Diferencie a reserva de uma vaga da lista de espera. Procure a palavra “até”.',
   'A reserva termina às 16h de sexta-feira. A sessão e a lista de espera têm horários diferentes no sábado.'],
 ['É feriado numa quarta-feira. Segundo o aviso, haverá expediente?',
   ['A unidade funciona de segunda a sexta.','O expediente habitual vai das 9h às 17h.','Nos feriados a unidade permanece fechada.'],
   2,['Sim, das 9h às 17h','Sim, somente pela manhã','Não, o feriado é uma exceção'],2,
   'Verifique se uma regra mais específica altera o funcionamento habitual.',
   'O último trecho informa o fechamento em feriados. O dia da semana sozinho não resolve o caso.']
]
function task(id,index){
 if(id===accent){
   const [word,parts,strong,hint,reason]=words[index]
   return {title:word,first:'1. Escolha a sílaba mais forte.',parts,strong,
     second:'2. Onde fica essa sílaba, contando a partir do fim?',choices:positions,
     correct:parts.length-1-strong,hint,reason}
 }
 const [title,parts,strong,choices,correct,hint,reason]=notices[index]
 return {title,first:'1. Marque o trecho do aviso que sustenta a resposta.',parts,strong,
   second:'2. Escolha a resposta com base no trecho.',choices,correct,hint,reason}
}
const size=id=>id===accent?words.length:notices.length
function group(prompt,which,options){
 return `<fieldset><legend>${prompt}</legend>${options.map((value,i)=>
   `<button type="button" class="warmOption" data-txt="${which}" data-index="${i}" aria-pressed="false">${i+1}. ${value}<strong hidden> · Marcada</strong></button>`
 ).join('')}</fieldset>`
}
// Somente dados editoriais estáticos entram nesta marcação.
function panel(id,index){
 const t=task(id,index)
 return `<h3 tabindex="-1">Atividade ${index+1} de ${size(id)} · ${t.title}</h3>
 ${group(t.first,'pick',t.parts)}${group(t.second,'why',t.choices)}`
}
const action=(which,label,primary=false)=>`<button type="button" class="btn${primary?'':' ghost'}" data-txt="${which}">${label}</button>`
export function textLab(id){
 if(id!==accent&&id!==evidence)return ''
 return `<details class="lessonInfo" data-text-lab="${id}"><summary>${id===accent?'Laboratório de sílabas tônicas':'Laboratório de leitura anotada'}</summary>
 <div class="guide"><p>${id===accent?'Leia a palavra inteira e depois observe as sílabas na ordem.':'Leia a pergunta e os três trechos do aviso, na ordem.'}
 Marque uma opção em cada etapa. Você pode mudar a escolha e repetir sem valer nota.</p>
 <div data-txt-panel>${panel(id,0)}</div>
 <div class="actions">${action('check','Conferir escolhas',true)}${action('hint','Pedir uma pista')}</div>
 <p role="status" aria-atomic="true" data-txt-status></p>
 <div class="actions">${action('prev','Atividade anterior')}${action('next','Próxima atividade')}${action('reset','Limpar escolhas')}</div></div></details>`
}
export function bindTextLab(root){
 const box=root.querySelector('[data-text-lab]')
 if(!box||box.dataset.bound)return
 const id=box.dataset.textLab
 if(id!==accent&&id!==evidence)return
 box.dataset.bound='true'
 const view=box.querySelector('[data-txt-panel]')
 const output=box.querySelector('[data-txt-status]')
 const prev=box.querySelector('[data-txt="prev"]')
 const next=box.querySelector('[data-txt="next"]')
 let index=0
 let pick=null,why=null
 prev.disabled=true
 function refresh(n){
   index=n
   pick=why=null
   output.textContent=''
   view.innerHTML=panel(id,index)
   prev.disabled=index===0
   next.disabled=index===size(id)-1
   view.querySelector('h3').focus()
 }
 box.addEventListener('click',event=>{
   const control=event.target.closest('button[data-txt]')
   if(!control||control.disabled)return
   const which=control.dataset.txt
   if(which==='next'&&index<size(id)-1)return refresh(index+1)
   if(which==='prev'&&index>0)return refresh(index-1)
   if(which==='reset')return refresh(index)
   const t=task(id,index)
   if(which==='pick'||which==='why'){
     const i=Number(control.dataset.index)
     if(which==='pick')pick=i
     else why=i
     for(const button of view.querySelectorAll(`[data-txt="${which}"]`)){
       const chosen=button===control
       button.setAttribute('aria-pressed',String(chosen))
       button.querySelector('strong').hidden=!chosen
     }
     output.textContent=''
     return
   }
   if(which==='hint')output.textContent=t.hint
   if(which!=='check')return
   if(pick===null||why===null){
     output.textContent=pick===null?'Escolha uma opção na primeira etapa.':'Falta marcar a segunda etapa.'
     return
   }
   const feedback=pick!==t.strong?'Reveja a primeira etapa. ':
     why!==t.correct?'Primeira etapa correta. Reveja a segunda. ':'As duas escolhas estão corretas. '
   output.textContent=feedback+t.reason+' '+(id===accent?'Sílaba forte':'Trecho de apoio')+
     ' · '+t.parts[t.strong]+(id===accent?'. ':' ')+'Resposta · '+t.choices[t.correct]+'.'
 })
}
