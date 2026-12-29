// Leituras autorais. Nomes de serviços, itinerários e regras são internos a cada texto.
const pick=(xs,k)=>xs[k%xs.length]
const join=xs=>xs.join(' · ')
const section=(title,body,example,solution)=>({title,body,example,solution})
const q=s=>'“'+s+'”'
const model=(bank,l,i,s)=>bank[i%4](l,Math.floor(i/4)+3*l+5*(s%100003))
function ask(k,skill,prompt,hint,explanation,right,wrong){
  const answer=k%5
  const pairs=wrong.slice()
  pairs.splice(answer,0,[right,''])
  return {skill,prompt,hint,explanation,options:pairs.map(x=>x[0]),errors:pairs.map(x=>x[1]),answer}
}
// Um parecer pode errar num único campo. A correção localiza o trecho decisivo.
function report(k,skill,prompt,hint,parts){
  const masks=parts.length===3?[[0,1],[1],[0,2],[1,2]]:[[0,2],[1,2],[0,1,3],[2,3]]
  const order=masks.map(indices=>indices.map(index=>(index+k)%parts.length))
  const right=join(parts.map(a=>a[0]))
  const wrong=order.map(indices=>[
    join(parts.map((a,j)=>a[indices.includes(j)?1:0])),
    indices.map(j=>'No campo '+(j+1)+', '+q(parts[j][1])+' contraria o texto. '+parts[j][2]).join(' ')
  ])
  return ask(k,skill,prompt,hint,parts.map(x=>x[2]).join(' '),right,wrong)
}
const locations=['Aurora','Castanheiras','Farol','Jatobá','Lagoa','Mercado','Palmeiras','Quinta','Riacho','Estação','Vila Nova','Jardins']
const names=['Ana','Bia','Caio','Davi','Eva','Fábio','Gabi','Ivo','Joana','Lia','Paulo','Rita']
const services=['segunda via de cartão','atualização cadastral','retirada de livros','emissão de crachá','entrega de certidões','renovação de matrícula','reserva de salas','consulta de processos']
const weekdays=['segunda-feira','terça-feira','quarta-feira','quinta-feira','sexta-feira']
function notices(l,k){
  const name=pick(locations,k),who=pick(names,k+2)
  const one=pick(services,k),two=pick(services,k+3)
  const a=2+(k%6),b=a+3,c=a+6,d=a+9,e=a+12
  const day=pick(weekdays,k)
  const base='Posto '+name+'. '+one[0].toUpperCase()+one.slice(1)+' na sala '+a+'. Para '+two+', vá à sala '+b+'.'
  const target=' Onde fica o atendimento para '+one+'?'
  const hint='Localize o serviço solicitado. Verifique se há exceção de data, horário ou público.'
  const skill='Placas e retificações'
  if(l<=3){
    const extra=l===1?' Informações na sala '+c+'.':l===2?' Apenas na '+day+', o serviço de '+one+' passa à sala '+c+'.':' Na '+day+', quem já agendou '+one+' vai à sala '+c+'. Para o mesmo serviço sem reserva, use a sala '+d+'.'
    const qry=l===1?target:l===2?' Na data da mudança, aonde ir para '+one+'?':' Na '+day+', '+who+' procura o posto para '+one+' sem agendamento. A que sala deve ir?'
    const valid=l===1?a:l===2?c:d
    const why=l===1?'A placa liga '+one+' diretamente à sala '+a+'.':l===2?'A mudança de '+day+' transfere '+one+' para a sala '+c+'.':'O trecho “sem reserva” encaminha '+who+' à sala '+d+'.'
    const notes=['É a sala habitual. Confira a exceção na '+day+'.','Essa sala atende '+two+'. O pedido se refere a '+one+'.',l===1?'Informações são prestadas aí. A placa indica outro local para o serviço.':'Essa sala recebe quem já agendou. Falta reserva neste caso.','O texto não remete o público a esse número. Confira os destinos expressos.','Essa sala não foi citada no aviso. Não complete a placa por suposição.']
    const wrong=[a,b,c,d,e].flatMap((x,i)=>x===valid?[]:[['Sala '+x,notes[i]]])
    return ask(k,skill,q(base+extra)+qry,hint,why,'Sala '+valid,wrong)
  }
  const t=10+k%4
  const correction=' Na '+day+', a partir das '+t+'h, quem solicitou '+one+' com reserva vai à sala '+c+'. Quem não reservou vai à sala '+d+'. Antes da mudança, valem as salas da placa.'
  const add=l>=5?' Retificação válida para todo o período da mudança. A sala '+c+' será substituída pela sala '+e+'. As demais indicações permanecem.':''
  const rule=l>=6?' A partir das '+(t+2)+'h, somente o atendimento sem reserva volta à sala habitual.':''
  const after=l===7?' Para '+two+', somente entre '+t+'h e '+(t+1)+'h, o atendimento passa à sala '+c+'.':''
  const reserved=l===4?c:e
  const late=l>=6?a:d
  const third=l===7?c:b
  return report(k,skill,q(base+correction+add+rule+after)+' Todos comparecem na '+day+'. Para '+one+', indique a sala de quem tem reserva às '+t+'h e a de quem chega sem reserva às '+(t+2)+'h30. Por fim, indique a sala de '+two+' às '+t+'h30.',hint,[
    ['Sala '+reserved,'Sala '+(l===4?a:c),'Às '+t+'h a alteração já vale. '+(l===4?'A reserva leva à sala '+c+'.':'A retificação troca a sala '+c+' pela '+e+' para quem reservou.')],
    ['Sala '+late,'Sala '+(l>=6?d:a),l>=6?'Às '+(t+2)+'h30 já houve retorno à sala habitual '+a+' para quem não reservou.':'A transferência de quem chega sem reserva para a sala '+d+' segue em vigor.'],
    ['Sala '+third,'Sala '+(l===7?b:reserved),l===7?'O período de '+t+'h a '+(t+1)+'h inclui '+t+'h30. Para '+two+' vale a sala '+c+'.':'O serviço de '+two+' continua na sala '+b+'.']
  ])
}
const events=['oficina de encadernação','feira de artesanato','roda de leitura','mostra de fotografia','aula de desenho','troca de sementes','visita orientada','oficina de origami']
function schedule(l,k){
  const event=pick(events,k),who=pick(names,k),place=pick(locations,k+3)
  const d=3+k%10,t=14+k%4
  const dates=[d,d+2,d+4,d+6,d+8]
  const print=x=>x+' de maio'
  const skill='Calendário, cartaz e formulário'
  const hint='Diferencie a inscrição, o resultado, a confirmação e a atividade. Leia o que vale para cada grupo.'
  const sign='Centro '+place+' — '+event+'. Em maio, inscrições de '+d+' a '+(d+2)+', inclusive. Resultado no dia '+(d+4)+'. Confirmação até o dia '+(d+6)+'. Atividade no dia '+(d+8)+'.'
  const datesText=['o primeiro dia de inscrição','o último dia de inscrição','a divulgação do resultado','o prazo final para confirmar a vaga','a realização da atividade']
  if(l<=2){
    const n=l===1?4:3
    return ask(k,skill,q(sign)+(l===1?' Em que data ocorrerá a atividade?':' Uma pessoa inscrita já teve seu nome publicado na lista de selecionados. Até que data pode confirmar a vaga?'),hint,'O cartaz relaciona '+datesText[n]+' a '+print(dates[n])+'.',print(dates[n]),dates.flatMap((x,j)=>j===n?[]:[[print(x),'Essa data marca '+datesText[j]+'. Procure '+datesText[n]+'.']]))
  }
  const newDate=d+9
  const note=l>=4?' Atualização. A atividade foi adiada para '+print(newDate)+', sem alteração do prazo de confirmação.':''
  const line=' Formulário de confirmação — campo 1, nome completo. Campo 2, número da inscrição. Campo 3, telefone opcional.'
  const extra=l>=5?' Para a lista de espera, a confirmação será exclusivamente no dia '+(d+7)+', até as '+t+'h.':''
  const exception=l>=6?' A organização envia um convite para a lista de espera. O link abre às '+(t-2)+'h. A mensagem por si só não confirma a presença.':''
  const last=l===7?' Comunicado posterior. Para o grupo da manhã, a atividade volta à data original. O grupo da tarde mantém a data adiada. As confirmações já feitas continuam válidas.':''
  const when=l===7?d+8:l>=4?newDate:d+8
  const deadline=l>=5?d+7:d+6
  const profile=who+(l>=5?' recebeu uma convocação da lista de espera':' consta da lista inicial')+(l===7?' para o grupo da manhã':'')+'. '
  const part1=['Até '+print(deadline),'Até '+print(d+4),'O resultado sai antes do prazo de confirmação de '+print(deadline)+'.']
  if(l===5) {
    part1[0]=print(deadline)+' até as '+t+'h'
    part1[1]=print(d+6)+' até as '+t+'h'
    part1[2]='A convocação pela lista de espera tem prazo próprio, em '+print(deadline)+' até as '+t+'h.'
  }
  if(l>=6){
    part1[0]='Das '+(t-2)+'h às '+t+'h'
    part1[1]='Das '+(t-2)+'h às '+(t+2)+'h'
    part1[2]='O link abre às '+(t-2)+'h e a confirmação encerra às '+t+'h no dia '+(d+7)+'.'
  }
  const question=l>=6?'Em que horário o link estará disponível para essa lista, qual dado vai no campo 2 e em que data ocorrerá a atividade?':'Qual é o prazo de confirmação, qual dado vai no campo 2 e em que data será a atividade?'
  return report(k,skill,q(sign+note+line+extra+exception+last)+' '+profile+question,hint,[part1,
    ['Número da inscrição','Telefone','O segundo campo identifica a inscrição. O telefone é opcional no terceiro.'],
    [print(when),print(when===newDate?d+8:l===3?d+6:newDate),l===7?'O grupo da manhã voltou para '+print(when)+'.':l>=4?'O adiamento desloca a atividade para '+print(when)+'.':'A atividade foi marcada para '+print(when)+'.']
  ])
}

const recipes=[
  ['limonada','suco de limão','folhas de hortelã'],['refresco de manga','polpa de manga','cubos de gelo'],
  ['suco de melancia','melancia picada','folhas de hortelã'],['refresco de acerola','polpa de acerola','rodelas de laranja'],
  ['suco de abacaxi','abacaxi picado','folhas de hortelã'],['refresco de maracujá','polpa de maracujá','cubos de gelo'],
  ['suco de laranja','suco de laranja concentrado','rodelas de limão'],['refresco de goiaba','polpa de goiaba','cubos de gelo']
]
function recipe(l,k){
  const [name,base,finish]=pick(recipes,k),ml=300+50*(k%6),mins=8+(k%5)
  const first='Receita de '+name+'. Bata '+base+' com '+ml+' mL de água. Coe a mistura. Leve à geladeira por '+mins+' minutos. Só ao servir, acrescente '+finish+'.'
  const skill='Receita e instruções em sequência'
  const hint='Anote os verbos em ordem. Palavras como “antes”, “só” e “exceto” indicam onde uma etapa pode mudar.'
  if(l===1) return ask(k,skill,q(first)+' Qual é a quantidade de água indicada?', 'Procure a unidade mL na receita.', 'A expressão “'+ml+' mL de água” indica o volume usado na mistura inicial.',ml+' mL',
    [[mins+' mL','O número '+mins+' mede tempo em minutos.'],[(ml-50)+' mL','Esse volume fica 50 mL abaixo do indicado. Releia a primeira etapa.'],[(ml+50)+' mL','Essa opção excede em 50 mL a medida indicada.'],[(2*ml)+' mL','A questão pede a medida de uma receita. Aqui o volume foi duplicado.']])
  if(l===2) return ask(k,skill,q(first)+' O que se deve fazer imediatamente depois de coar?',hint,'A frase seguinte manda levar a mistura à geladeira por '+mins+' minutos.','Levar à geladeira.',[
    ['Bater '+base+' com água.','Essa é a etapa anterior à filtragem.'],
    ['Juntar '+finish+'.','A palavra “só” reserva esse passo para a hora de servir.'],
    ['Coar novamente.','A receita indica uma única filtragem.'],
    ['Servir imediatamente.','É preciso cumprir o tempo de geladeira antes de servir.']
  ])
  const short=mins-3
  const change=l>=4?' Regra da oficina. Para pedidos sem polpa, coe duas vezes seguidas no lugar da filtragem única.':''
  const cold=l>=5?' Quando a água já vier gelada, reduza o tempo de geladeira para '+short+' minutos.':''
  const note=l>=6?' Bilhete da cozinha. No serviço em garrafas, entregue o acompanhamento final em um pote separado. O tempo de geladeira para garrafas volta a ser o da receita original, mesmo com água gelada.':''
  const shift=l===7?' Atualização para o turno da noite. As garrafas desse turno seguem a regra do pote, porém voltam a usar a duração correspondente à temperatura da água.':''
  const count=l>=4?2:1
  const time=l===5||l===7?short:mins
  const pot=l>=6
  const scenario=(l>=4?'sem polpa':'com preparo padrão')+(l>=5?' e com água já gelada':'')+(pot?' para entrega em garrafas':'')+(l===7?' no turno da noite':'')
  return report(k,skill,q(first+change+cold+note+shift)+' Para um pedido '+scenario+', informe quantas vezes se deve coar, o tempo na geladeira e como servir '+finish+'.',hint,[
    [count===2?'Duas vezes':'Uma vez',count===2?'Uma vez':'Duas vezes',count===2?'O pedido sem polpa substitui a única filtragem por duas.':'A instrução manda coar uma vez.'],
    [time+' minutos',(time===mins?short:mins)+' minutos',l===7?'O aviso da noite restitui a regra da água gelada, de '+short+' minutos.':l===6?'Para garrafas, o bilhete fixa o tempo original de '+mins+' minutos.':l===5?'A água já gelada reduz a espera para '+short+' minutos.':'A receita estabelece '+mins+' minutos na geladeira.'],
    [pot?'Em pote separado':'Na bebida ao servir',pot?'Na bebida ao servir':'Na mistura antes de coar',pot?'A orientação para garrafas mantém o acompanhamento separado.':'A última instrução limita o acréscimo ao momento de servir.']
  ])
}

const rooms=['Arquivo','Auditório','Biblioteca','Café','Caixa','Galeria','Oficina','Portaria','Protocolo','Sala de leitura','Secretaria','Teatro']
function mapReading(l,k){
  const [a,b,c,d,e]=[0,1,2,3,4].map(i=>pick(rooms,k+5*i))
  const loc=x=>'o destino '+q(x)
  const words=['Norte','Leste','Sul','Oeste']
  const ref=pick(words,k)
  const dirs=Array.from({length:4},(_,i)=>pick(words,k+i))
  const diagram='Mapa com a Recepção no centro. Cada corredor liga o centro diretamente a um único destino. '+dirs.map((dir,i)=>dir+' — '+[a,b,c,d][i]).join('. ')+'.'
  const skill='Mapas e quadrinhos'
  const hint='Desenhe uma cruz com a Recepção no meio. Marque norte no alto e leste à direita. Distinga a posição no mapa do lado direito de quem anda.'
  if(l<=2){
    const n=l===1?0:2
    const qry=l===1?' Qual destino está na direção '+ref+'?':' Qual destino está na direção oposta à de '+a+', a partir do centro?'
    const why=l===1?'A legenda liga '+ref+' a '+a+'.':a+' fica na direção '+ref+'. O sentido oposto é '+dirs[2]+', que leva a '+c+'.'
    const wrong=[a,b,c,d].flatMap((room,i)=>i===n?[]:[[room,'O mapa coloca '+room+' na direção '+dirs[i]+'. Confira a direção pedida.']])
    return ask(k,skill,q(diagram)+qry,hint,why,[a,b,c,d][n],[...wrong,[e,'Esse destino não aparece entre os quatro corredores do mapa.']])
  }
  const who=pick(names,k)
  const panel=' Quadrinho 1. '+who+' está no centro, de frente para '+loc(a)+'. Quadrinho 2. Sem sair do centro, gira um quarto de volta à direita. Quadrinho 3. Segue em frente até a primeira parada.'
  const rule=l>=4?' Depois, retorna pelo mesmo caminho e para no centro de frente para o sentido em que vinha caminhando.':''
  const next=l>=5?' No centro, gira um quarto de volta à esquerda e vai até a segunda parada.':''
  const sign=l>=6?' Uma placa na segunda parada avisa que o atendimento ali previsto foi transferido para o extremo oposto do mesmo eixo.':''
  const last=l===7?' Um aviso mais recente mantém o local indicado pela placa apenas para quem tem reserva. Os demais devem ir à primeira parada do percurso. '+who+' chegou sem reserva.':''
  // a → b. De b ao centro a direção é d. À esquerda de d fica c.
  const goal=l===3?b:l===4?d:l===5?c:l===6?a:b
  const tail=l===3?'Indique a direção inicial, a direção após o giro e o primeiro destino.':'Indique o primeiro destino, a direção do retorno ao centro e '+(l===4?'o local que está em frente à pessoa nesse instante.':l===5?'a segunda parada.':'o destino final para receber atendimento.')
  const reason=l===3?'O primeiro corredor escolhido conduz ao destino '+q(b)+'.':l===4?'De frente para '+dirs[3]+', vê-se '+d+'.':l===5?'Girar à esquerda a partir de '+dirs[3]+' aponta para '+dirs[2]+', rumo ao destino '+q(c)+'.':l===6?'A segunda parada seria '+c+'. No lado oposto a ela fica '+a+'.':'O destino oposto a '+q(c)+' é '+q(a)+', mas o aviso mais recente manda quem está sem reserva voltar ao destino '+q(b)+'.'
  return report(k,skill,q(diagram+panel+rule+next+sign+last)+' '+tail,hint,[
    l===3?[ref,dirs[2],'O primeiro quadro diz que a pessoa está voltada para '+loc(a)+', na direção '+ref+'.']:[b,d,'Um quarto de volta à direita, a partir de '+ref+', leva a '+dirs[1]+', onde fica '+loc(b)+'.'],
    l===3?[dirs[1],dirs[3],'O giro à direita leva de '+ref+' a '+dirs[1]+'.']:[dirs[3],dirs[1],'No retorno, a pessoa inverte o sentido e segue para '+dirs[3]+'.'],
    [goal,l===7?a:l===6?c:l===5?d:a,reason]
  ])
}

const functional={
  objective:'Ler avisos e instruções para tomar uma decisão que o texto permita verificar. Comece identificando onde termina cada frase e o que cada número mede.',
  sections:[
    section('Localizar a informação literal','Procure uma palavra que identifique a ação pedida, como entregar, retirar ou confirmar. Em seguida, leia a unidade e a condição ao lado dela. Uma placa pode trazer vários serviços no mesmo espaço.','Uma placa diz “Pagamentos na sala 3. Comprovantes na sala 5”. Para retirar um comprovante já emitido, qual sala procurar?','A pergunta pede o local de retirada. O termo comprovantes aponta para a sala 5. A sala 3 atende outra etapa do serviço.'),
    section('Cartazes, formulários e calendários','Associe cada prazo a uma ação e a um grupo. Um formulário pode ter campos obrigatórios e facultativos. Se o cartaz mudar, identifique exatamente o que foi alterado antes de descartar o prazo anterior.','Inscrições de 3 a 7 de junho, resultado no dia 10 e oficina no dia 14. O cartaz corrigido adia apenas a oficina para o dia 17. Qual é o último dia para se inscrever?','A retificação muda só a oficina. A inscrição continua até 7 de junho. O resultado continua no dia 10. Confira cada data contra o verbo correspondente.'),
    section('Receitas, bilhetes e condições','Em uma instrução, os verbos indicam ações. Palavras como antes, depois e somente controlam a ordem. Um bilhete de exceção altera a instrução geral apenas para quem satisfaz a condição.','Uma receita pede que se misturem água e polpa antes de coar. Um bilhete acrescenta “Nos pedidos para viagem, entregue o gelo à parte”. Como preparar um pedido para viagem?','Misture água e polpa, depois coe. Entregue o gelo separado. A exceção altera o modo de servir o gelo e preserva as etapas anteriores.'),
    section('Ler um mapa e acompanhar os quadros','A legenda associa destinos a direções. Em uma rosa dos ventos, a ordem no sentido horário é norte, leste, sul e oeste. Nos quadrinhos, acompanhe quem fala, quem se move e a orientação da pessoa em cada quadro.','No primeiro quadro, uma pessoa olha para o sul. No segundo, vira um quarto de volta à direita. O mapa marca o arquivo a oeste e o caixa a leste. Para onde ela olha?','Parta do sul e avance uma posição no sentido horário. Chega-se ao oeste, onde fica o arquivo. A direita da personagem depende do sentido em que ela estava olhando.')
  ],
  trap:'Sublinhe a informação pedida e a condição que a acompanha. Uma frase pode ser verdadeira e ainda assim descrever outra pessoa, outro dia ou outra etapa.',
  make(l,i,s){return model([notices,schedule,recipe,mapReading],l,i,s)}
}

const messages=[
  ['A bibliotecária','monitores','leitores','mural da biblioteca','reservem uma mesa para os leitores com hora marcada','organizar as reservas de mesas','suspender os empréstimos'],
  ['O coordenador','instrutores','aprendizes','grupo de mensagens da escola','enviem aos aprendizes o roteiro da próxima aula','encaminhar um roteiro de aula','alterar o horário das aulas'],
  ['A curadora','guias','visitantes','boletim interno do museu','entreguem aos visitantes o mapa atualizado','distribuir mapas atualizados','suspender as visitas'],
  ['O diretor','técnicos','atletas','quadro de avisos do ginásio','confiram as inscrições dos atletas antes do torneio','verificar as inscrições','anunciar os vencedores'],
  ['A gerente','atendentes','moradores','e-mail da central','confirmem os horários solicitados pelos moradores','confirmar os horários pedidos','cancelar o atendimento'],
  ['O editor','revisores','autores','canal interno da editora','devolvam aos autores as provas corrigidas','devolver os textos revisados','selecionar autores novos'],
  ['A supervisora','motoristas','passageiros','painel da garagem','avisem os passageiros sobre o novo ponto de parada','informar a mudança de ponto','aumentar a tarifa'],
  ['O organizador','voluntários','participantes','aplicativo do evento','orientem os participantes na entrada da feira','orientar a entrada na feira','definir a programação das palestras']
]
function interlocutors(l,k){
  const [sender,to,benefit,medium,action,purpose,falseGoal]=pick(messages,k)
  const day=pick(weekdays,k)
  const t=9+k%5
  const msg=sender+' publicou no '+medium+' a mensagem “Aos '+to+', peço que '+action+'. Prazo para cumprir o pedido — '+day+', às '+t+'h.”'
  const skill='Interlocução, suporte e propósito'
  const hint='Localize a autoria fora das aspas, o destinatário depois de “Aos” e o pedido depois de “peço que”.'
  if(l<=2) {
    const candidates=[sender,'Os '+to,'Os '+benefit,'A equipe de informática','Os jornalistas']
    const why=['É quem assina o pedido.','O trecho “Aos '+to+'” indica quem recebe a solicitação.','Esse grupo é atendido pela ação solicitada.','A mensagem não atribui nenhum papel à equipe técnica de informática.','Não há referência à imprensa no comunicado.']
    const i=l-1
    return ask(k,skill,msg+(l===1?' Quem publicou a mensagem?':' Quem recebe diretamente o pedido e deve agir?'),hint,why[i]+' A resposta é '+q(candidates[i])+'.',candidates[i],candidates.flatMap((x,j)=>j===i?[]:[[x,why[j]+' '+why[i]]]))
  }
  const reply=' Em resposta, um dos '+to+' escreveu “Recebemos a orientação. Podemos cumprir o pedido uma hora mais tarde?”'
  const answer=' A resposta de quem fez o pedido foi “Mantenham o horário original. Se houver dificuldade, avisem antes do prazo”.'
  const note=' Um resumo divulgado depois dizia que o prazo havia sido ampliado. O resumo não traz nova decisão nem cita outra fonte.'
  const base=msg+(l>=4?reply:'')+(l>=5?answer:'')+(l===7?note:'')
  const main=[purpose,falseGoal,'O trecho “'+action+'” explicita o que se deve fazer.']
  const source=[medium,'jornal da cidade','O canal citado no início é o '+medium+'.']
  const receiver=[to,benefit,'A expressão “Aos '+to+'” identifica os responsáveis pela ação.']
  const duration=[t+'h de '+day,(t+1)+'h de '+day,'O horário inicial é '+t+'h. '+(l>=5?'A resposta o mantém expressamente.':'A pergunta sobre uma mudança não confirma autorização.')]
  const request=['pedido de prorrogação','confirmação de novo prazo','A pergunta propõe um adiamento de uma hora e deixa a decisão em aberto.']
  const limits=['comunicar dificuldades antes do prazo','avisar somente depois do vencimento','A segunda orientação condiciona o aviso à dificuldade e exige antecedência.']
  const status=['resumo sem respaldo nas mensagens','resumo confirmado pela resposta','O resumo atribui uma prorrogação que a resposta recusou.']
  const fields=[null,null,null,[receiver,source,main],[source,request,duration],[main,request,duration],[receiver,main,limits,duration],[main,duration,limits,status]][l]
  const commands=[null,null,null,'Identifique, na ordem, os destinatários diretos, o suporte e a finalidade do primeiro pedido.','Indique o suporte da publicação inicial, a finalidade da pergunta e o único prazo explicitamente fixado.','Indique a finalidade inicial, o sentido da pergunta e o horário efetivamente mantido.','Aponte os destinatários iniciais, a tarefa, a orientação em caso de dificuldade e o prazo da tarefa.','Sem atribuir autoridade ao resumo, indique a ação inicial, o prazo confirmado, a providência em caso de dificuldade e a avaliação do resumo.']
  return report(k,skill,base+' '+commands[l],hint,fields)
}

const opinions=[
  ['Horários da biblioteca','O balcão encerra o expediente às 17h.','A biblioteca deveria abrir uma noite por semana.','Muitos leitores só conseguem chegar depois do trabalho.','A medida deve começar com uma escala experimental.','A biblioteca deve abrir todas as noites de imediato.'],
  ['Localização das paradas','Há três pontos de ônibus na mesma quadra.','A prefeitura deveria identificar cada parada com o nome da via de destino.','Quem chega pela primeira vez costuma confundir as filas.','Os nomes precisam ser legíveis a distância.','A prefeitura deveria remover duas paradas da quadra.'],
  ['Reaproveitamento de livros','O centro recebeu duas caixas de obras repetidas.','A equipe deveria oferecer os exemplares repetidos a outras bibliotecas.','Algumas unidades vizinhas ainda não possuem esses títulos.','O envio deve depender da aceitação de cada unidade.','O centro deveria enviar todos os títulos sem consultar os destinatários.'],
  ['Horário das reuniões','As reuniões do conselho ocorrem sempre pela manhã.','O conselho deveria alternar encontros de manhã e à noite.','Moradores que trabalham no primeiro turno raramente conseguem comparecer.','O calendário precisa ser divulgado com antecedência.','O conselho deveria eliminar todas as reuniões diurnas.'],
  ['Sinalização da feira','As barracas ocupam quatro corredores.','A organização deveria numerar os corredores.','Os relatos de objetos perdidos costumam indicar locais imprecisos.','A numeração precisa aparecer também no mapa.','A organização deveria concentrar as barracas em um corredor.'],
  ['Acesso ao formulário','O novo formulário tem seis páginas.','Convém oferecer uma versão de preenchimento por etapas.','Uma interrupção faz o usuário perder o que já digitou.','A solução depende de salvar cada etapa concluída.','Convém retirar o formulário da internet.'],
  ['Consulta aos moradores','O bairro dispõe de uma única urna de sugestões.','A associação deveria instalar urnas também nas feiras.','Parte dos moradores raramente passa pela sede da associação.','A proposta requer uma rotina de recolhimento das mensagens.','A associação deveria aceitar sugestões exclusivamente nas feiras.'],
  ['Uso das salas de leitura','A sala principal possui quarenta lugares.','A escola deveria reservar um espaço para leitura silenciosa.','O som das atividades em grupo atrapalha quem procura concentração.','A reserva deve manter uma área para os grupos.','A escola deveria cancelar as atividades em grupo.'],
  ['Distribuição de senhas','O posto distribui todas as senhas no início do dia.','O posto deveria reservar parte das senhas para a tarde.','Muitos moradores só têm transporte depois do almoço.','A divisão das senhas precisa acompanhar a procura em cada turno.','O posto deveria encerrar a distribuição matinal.'],
  ['Pontos de devolução','O acervo circula entre três bairros.','A rede deveria aceitar devoluções em qualquer unidade.','A viagem até a unidade de origem pode exigir duas conduções.','A proposta exige um registro comum de empréstimos.','A rede deveria exigir devolução apenas na unidade de origem.'],
  ['Divulgação de oficinas','O centro divulga as oficinas por aplicativo.','A equipe deveria manter cartazes no mercado além das mensagens digitais.','Muitos frequentadores do mercado não usam o aplicativo.','Os cartazes devem ser retirados ao fim das inscrições.','A equipe deveria abandonar as mensagens digitais.'],
  ['Leitura dos avisos','Os avisos de mudança de sala ficam junto às portas.','A direção deveria fixar uma cópia no portão de entrada.','O visitante descobre a mudança só depois de atravessar o prédio.','A nova cópia precisa ser atualizada sempre que a sala mudar.','A direção deveria remover todos os avisos das portas.']
]
function editorial(l,k){
  const [theme,fact,thesis,reason,condition,distortion]=pick(opinions,k)
  const title='Artigo de opinião. '
  const text=title+q([fact,thesis,reason,condition].join(' '))
  const skill='Tema, tese e fundamentação'
  const hint='Pergunte qual é o assunto, que mudança o autor defende, o que a justifica e que cuidado limita sua aplicação.'
  if(l===1){
    const wrong=[1,3,6,8].map(d=>pick(opinions,k+d)[0])
    return ask(k,skill,text+' Qual é o tema do artigo?',hint,'O ponto de partida e a proposta tratam de '+q(theme)+'. A frase '+q(thesis)+' indica a posição sobre esse assunto.',theme,wrong.map(x=>[x,'O texto não discute '+q(x)+'. Volte à mudança proposta em '+q(thesis)]))
  }
  const claims=[fact,thesis,reason,condition,distortion]
  const descriptions=['A abertura descreve a situação de partida.','A proposta central indica a mudança defendida.','Esse trecho justifica a proposta com uma necessidade ou um problema.','Esse cuidado delimita como implantar a proposta.','Essa afirmação altera o alcance da recomendação. Compare com '+q(thesis)]
  if(l<=4){
    const target=l-1
    const question=['','','Qual frase apresenta a proposta central?','Qual observação justifica mais diretamente a proposta central?','Qual passagem acrescenta uma condição ou um cuidado de execução?'][l]
    return ask(k,skill,text+' '+question,hint,q(claims[target])+' '+descriptions[target],claims[target],claims.flatMap((x,i)=>i===target?[]:[[x,descriptions[i]+' '+descriptions[target]]]))
  }
  const start=[thesis,condition,fact,reason]
  const shuffled=l===6?[condition,reason,thesis,fact]:start.map((_,j)=>pick(start,k+j))
  const categories=['contexto','proposta central','justificativa','cuidado de execução']
  const labels=shuffled.map(s=>categories[claims.indexOf(s)])
  const steps=shuffled.map((s,i)=>[labels[i],labels[(i+1)%4],descriptions[claims.indexOf(s)]+' '+q(s)])
  if(l===5)return report(k,skill,'Um editor recebeu quatro trechos de um artigo, fora de ordem. '+shuffled.map(q).join(' ')+' Que função cada trecho desempenha, na ordem apresentada?',hint,steps)
  const same=k%3===0
  const summary='Um resumo diz “'+(same?'O artigo defende a seguinte medida — '+thesis[0].toLowerCase()+thesis.slice(1):distortion)+'”'
  const close=same?['preserva a tese','altera a tese','A medida proposta no resumo corresponde a '+q(thesis)]:['altera a tese','preserva a tese','O resumo altera a recomendação original de '+q(thesis)]
  if(l===6)return report(k,skill,text+' '+summary+' Classifique a segunda, a terceira e a quarta frase do artigo e avalie o resumo, nessa ordem.',hint,[steps[2],steps[1],steps[0],close])
  const from=['I','II','III','IV']
  const parts=shuffled.map((s,i)=>from[i]+' — '+s).join(' ')
  return report(k,skill,'As notas de uma coluna foram embaralhadas. '+parts+' '+summary+' Para reconstruir o argumento, indique os números da proposta, de seu fundamento e do cuidado de execução. Ao final, avalie a fidelidade do resumo à proposta.',hint,[
    ...[1,2,3].map(j=>[from[shuffled.indexOf(claims[j])],from[shuffled.indexOf(claims[(j+1)%4])],descriptions[j]+' '+q(claims[j])]),close])
}

const actions=['narrar','descrever','expor','argumentar','instruir']
const functionsOfText=[
  'Os verbos no passado apresentam uma sequência de acontecimentos com uma personagem.',
  'A passagem caracteriza a aparência e a posição dos elementos de um lugar.',
  'O enunciado explica um conceito e sua função no serviço.',
  'Uma recomendação é defendida com uma razão que procura convencer o leitor.',
  'Os verbos no imperativo orientam uma sequência de ações do leitor.'
]
const objects=[
  ['um recibo','comprovante de uma entrega ou de um pagamento','a gaveta','a pasta'],
  ['um protocolo','registro que permite acompanhar um pedido','a prateleira','a bandeja'],
  ['um crachá','cartão que identifica uma pessoa','o armário','a caixa'],
  ['um ingresso','documento que permite a entrada em um evento','a mochila','o envelope'],
  ['um bilhete','uma mensagem curta dirigida a alguém','a estante','a gaveta'],
  ['um mapa','uma representação de uma região em escala reduzida','o mural','a bancada'],
  ['um formulário','documento com campos para coleta de informações','o arquivo','o armário'],
  ['um cartaz','impresso destinado a expor uma mensagem em local visível','a mesa','o balcão']
]
function modes(l,k){
  const [obj,def,storage,landing]=pick(objects,k)
  const person=pick(names,k)
  const name=obj.slice(3)
  const excerpts=[
    person+' chegou ao posto, encontrou '+obj+' e o entregou ao responsável.',
    'No posto, '+storage+' fica à esquerda. À direita, '+landing+' tem uma etiqueta azul e uma marca no canto.',
    'O '+name+' é '+(def.startsWith('uma ')?'':'um ')+def+'.',
    'O posto deveria disponibilizar uma segunda via do '+name+', pois algumas pessoas perdem o original no trajeto.',
    'Pegue o '+name+', confira as informações e guarde o documento.'
  ]
  const n=k%5
  const ids=[n,(n+2)%5,(n+4)%5,(n+1)%5]
  const skill='Sequência textual predominante'
  const hint='Observe o verbo principal. O texto conta um fato, mostra características, explica, defende uma posição ou conduz uma tarefa?'
  if(l<=2) {
    const x=ids[l-1]
    if(l===1)return ask(k,skill,'Leia '+q(excerpts[x])+' Qual é a finalidade predominante do trecho?',hint,'O objetivo é '+actions[x]+'. '+functionsOfText[x],actions[x],actions.flatMap((v,i)=>i===x?[]:[[v,'Para '+v+', procure outro sinal. '+functionsOfText[i]+' Neste caso, '+functionsOfText[x][0].toLowerCase()+functionsOfText[x].slice(1)]]))
    return ask(k,skill,'Uma equipe prepara textos sobre o posto de '+pick(locations,k)+'. Qual alternativa tem como função principal '+actions[x]+'?',hint,q(excerpts[x])+' '+functionsOfText[x],excerpts[x],excerpts.flatMap((v,i)=>i===x?[]:[[v,'A função deste trecho é '+actions[i]+'. '+functionsOfText[i]]]))
  }
  const count=l===3?3:4
  const selected=ids.slice(0,count)
  const order=l<5?selected:l===5?[ids[2],ids[0],ids[1],ids[3]]:l===6?[ids[1],ids[2],ids[3],ids[0]]:[ids[3],ids[1],ids[0],ids[2]]
  const request=l===3?'Determine a função predominante dos três trechos na ordem de leitura.':l===4?'Avalie os quatro trechos separadamente e classifique a finalidade predominante de cada um, na ordem apresentada.':l===5?'O editor moveu o trecho 3 para o início e preservou a ordem dos demais. Como se ordenam agora as funções predominantes?':l===6?'Para abrir o boletim, a equipe deslocou o primeiro fragmento para o fim. Qual sequência descreve as funções do texto reorganizado?':'A equipe substituiu a ordem inicial por 4, 2, 1 e 3. Identifique a sequência de funções resultante, mesmo que os fragmentos tratem do mesmo local.'
  return report(k,skill,selected.map((x,i)=>'('+ (i+1)+') '+q(excerpts[x])).join(' ')+' '+request,hint,
    order.map((x,i)=>[actions[x],actions[order[(i+1)%count]],'No trecho '+(selected.indexOf(x)+1)+', a finalidade é '+actions[x]+'. '+functionsOfText[x]]))
}

const servicesText=[
  ['biblioteca','livros devolvidos','uma caixa de devolução','empréstimos'],
  ['oficina','pedidos concluídos','uma bancada adicional','orçamentos'],
  ['galeria','visitantes recebidos','uma entrada lateral','exposições'],
  ['central','chamados atendidos','uma fila por assunto','cadastros'],
  ['escola','alunos presentes','uma linha de transporte','matrículas'],
  ['feira','ingressos distribuídos','uma bilheteria móvel','expositores'],
  ['agência','formulários entregues','uma mesa de apoio','servidores'],
  ['cooperativa','volumes coletados','uma rota adicional','veículos']
]
function headlines(l,k){
  const [place,what,change,other]=pick(servicesText,k)
  const label=pick(locations,k)
  const value=80+(k%9)*10, later=value+(k%4+1)*10
  const excerpt='Na '+place+' '+label+', o total de '+what+' passou de '+value+' em junho para '+later+' em julho. No início de julho, a equipe passou a usar '+change+'.'
  const caveat=' Também houve uma semana a mais de funcionamento em julho. O levantamento não separou o efeito de cada mudança.'
  const appendix=' Uma nota de rodapé informa que os números incluem apenas a unidade '+label+'.'
  const skill='Manchete, ideia principal e alcance'
  const hint='Verifique quem foi observado, o que foi contado e em que período. Distinguir simultaneidade de causa evita uma conclusão mais forte que o texto.'
  const phrase='Aumento no total de '+what+' em julho na unidade '+label
  const wrong=[
    ['Queda no total de '+what+' em julho','A quantidade aumentou de '+value+' para '+later+'. A manchete inverte a direção.'],
    ['Total de '+other+' sobe em julho na unidade '+label,'A nota conta '+what+'. Não há uma contagem de '+other+'.'],
    ['Todas as unidades registram aumento de '+what,'A reportagem fornece dados de uma unidade. Falta informação sobre as demais.'],
    ['Uso de '+change+' explica sozinho o aumento de '+what,'O texto registra uma mudança de rotina no mesmo período. A contribuição isolada dela não foi demonstrada.']
  ]
  if(l===1)return ask(k,skill,q(excerpt)+' O que o levantamento contou em junho e julho?',hint,'A expressão “o total de '+what+'” identifica a grandeza medida.',what,[[other,'O texto não dá uma contagem de '+other+'.'],['horas de atendimento','Os números representam quantidades de '+what+', sem unidade de tempo.'],['unidades abertas','A nota identifica um local, mas os números descrevem sua atividade.'],['dias de funcionamento','Junho e julho são os períodos comparados. Os valores contam '+what+'.']])
  if(l===2)return ask(k,skill,q(excerpt)+' Que título informa o resultado observado sem ampliar o alcance dos dados?',hint,'O valor passou de '+value+' para '+later+' na unidade '+label+'. Um título fiel é '+q(phrase)+'.',phrase,wrong)
  const src=q(excerpt+caveat+(l>=5?appendix:''))
  if(l===3)return ask(k,skill,src+' A nota abre com o resultado do levantamento. Qual informação secundária ajuda a interpretar a diferença entre os meses sem atribuí-la apenas à nova rotina?',hint,'O período de funcionamento também mudou. Essa informação impede isolar a contribuição da nova rotina.','Em julho houve uma semana a mais de funcionamento.',[
    ['A unidade recebeu um novo endereço.','O texto menciona uma identificação, sem informar mudança de endereço.'],
    ['O levantamento comparou todas as unidades.','Só a unidade '+label+' aparece na comparação.'],
    ['O total de '+what+' diminuiu em julho.',wrong[0][1]],
    ['O número de '+other+' se manteve estável.',wrong[1][1]]
  ])
  const title=pick([phrase,wrong[2][0],wrong[3][0],wrong[1][0]],k)
  const index=[phrase,wrong[2][0],wrong[3][0],wrong[1][0]].indexOf(title)
  const approved=index===0
  const cause='Não é possível isolar o efeito da nova rotina porque o tempo de funcionamento também variou.'
  const cells=[
    [approved?'Manter o título':'Rever o título',approved?'Rever o título':'Manter o título',approved?'O título respeita a unidade, o indicador, a data e o sentido da mudança.':[null,wrong[2][1],wrong[3][1],wrong[1][1]][index]],
    [what,other,'O indicador é o total de '+what+'.'],
    ['Unidade '+label,'Rede inteira','Os dados apresentados se limitam à unidade '+label+'.'],
    ['Causa isolada não demonstrada','Efeito exclusivo comprovado',cause]
  ]
  if(l===4)return report(k,skill,src+' Considere a manchete '+q(title)+'. Avalie sua fidelidade, identifique a grandeza medida e delimite o universo da observação.',hint,cells.slice(0,3))
  if(l===5)return report(k,skill,src+' Para uma ficha de leitura, registre o indicador, a abrangência do levantamento e o que se pode concluir sobre a causa.',hint,cells.slice(1))
  if(l===6)return report(k,skill,src+' O título proposto é '+q(title)+'. Dê um parecer quanto à fidelidade do título, ao indicador, à abrangência e à conclusão causal.',hint,cells)
  return report(k,skill,src+' Na versão curta, o editor retirou a segunda frase, que mencionava '+change+', e a nota de rodapé. Manteve o restante, inclusive a frase sobre o funcionamento. Escolheu o título '+q(title)+'. Julgue sua fidelidade ao texto curto, o universo ainda identificável, o indicador preservado e o alcance causal após os cortes.',hint,[
    cells[0],cells[2],cells[1],['Causa isolada não demonstrada','Efeito exclusivo comprovado','O corte elimina a menção à nova rotina. O texto ainda diz que o levantamento não separou os efeitos.']
  ])
}

const structure={
  objective:'Identificar tema, tese, público e finalidade de um texto curto. Para justificar sua leitura, localize uma passagem que sustente cada conclusão e confira os limites do que ela afirma.',
  sections:[
    section('Tema e ideia principal','O tema indica o assunto. A ideia principal diz o que o texto afirma sobre ele. Uma informação secundária explica, exemplifica ou limita a afirmação central. Em uma notícia, procure o que aconteceu, com quem e em que circunstâncias.','“Um novo balcão abriu no mercado. O serviço emite segundas vias às quartas. A primeira usuária chegou de bicicleta.” Que informação ficaria em um aviso curto?','O tema é o atendimento no mercado. A abertura do balcão de segundas vias é o fato central. A quarta-feira orienta a visita. A bicicleta ilustra a cena, mas pode sair sem mudar a notícia.'),
    section('Uma tese precisa de fundamento','A tese expressa uma posição. Para localizá-la, procure o que o autor deseja que o leitor aceite. O fundamento responde por que aceitar essa posição. Uma ressalva delimita o alcance da proposta.','“A praça deveria manter bancos à sombra. Muitas pessoas aguardam o ônibus ali ao meio-dia. A passagem para pedestres precisa ficar livre.” Qual é a tese?','A primeira frase defende uma mudança. A espera ao meio-dia justifica os bancos à sombra. A última frase limita sua instalação. Um título fiel seria “Bancos à sombra para quem espera o ônibus”.'),
    section('Quem escreve, para quem e onde','O emissor produz a mensagem. O interlocutor direto é a pessoa a quem ela se dirige. O público beneficiado pode ser outro. O suporte é o meio material ou digital em que a mensagem aparece. O propósito é o efeito pretendido.','No mural da escola, a diretora publicou “Aos monitores, peço que entreguem as chaves aos instrutores”. Quem deve agir?','A diretora escreve, os monitores recebem a ordem e os instrutores recebem as chaves. O mural é o suporte. A finalidade é orientar a entrega das chaves.'),
    section('Cinco maneiras de organizar uma mensagem','Narrar encadeia acontecimentos. Descrever mostra características. Expor explica dados ou conceitos. Argumentar defende uma posição com razões. Instruir orienta ações. Um texto pode reunir vários desses movimentos. Examine a finalidade de cada passagem antes de decidir qual predomina.','“A impressora fica perto da janela. Retire o papel preso e feche a tampa.” Que função predomina em cada frase?','A primeira descreve a posição da máquina. A segunda instrui por meio de dois comandos. Um manual pode combinar a descrição de uma peça com instruções sobre o uso.'),
    section('O que uma manchete pode afirmar','Uma manchete resume uma informação central. Confira local, período, objeto e direção da mudança. Se duas coisas ocorreram juntas, o texto precisa de evidência adicional para atribuir a uma delas a causa da outra.','“A feira passou de 50 para 70 visitantes após trocar o horário. Na mesma semana, começou o festival local.” É seguro dizer que o horário atraiu 20 pessoas?','A diferença de 20 é observada. A causa permanece incerta, pois o festival também começou naquele período. “Feira recebe 20 visitantes a mais” preserva o que os dados permitem dizer.')
  ],
  trap:'Evite escolher uma frase só porque ela aparece no texto. Confira se a questão quer a tese, uma evidência, uma etapa, uma condição ou apenas o assunto.',
  make(l,i,s){return model([interlocutors,editorial,modes,headlines],l,i,s)}
}

export const reading={'D02.M01':functional,'D02.M02':structure}
