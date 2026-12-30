
// Duas aplicações posteriores para D08.M07, com objetivos e bases diferentes.
export const percentVariants=[
 {questions:[
  question(3,'Uma taxa de ocupação passou de 40% para 50%. Qual foi o crescimento relativo ao valor anterior?',1,
    ['10%','A subtração mede dez pontos percentuais. Para a taxa relativa, ainda falta dividir por 40.'],
    ['25%','Subtraia as taxas. Divida os 10 pontos ganhos pelos 40 iniciais. Um quarto equivale a 25%.'],
    ['20%','Dividir dez por cinquenta usa o valor final como referência.'],
    ['50%','É a nova taxa de ocupação, e não a sua variação relativa.']),
  question(4,'Um orçamento de R$ 600 é dividido em duas parcelas iguais. Só a primeira recebe um corte de 30%. Quanto sobra do total?',0,
    ['R$ 510','Cada parte contém R$ 300. A redução é 30% de R$ 300, ou R$ 90. Subtraia 90 dos 600.'],
    ['R$ 420','Isso descontaria 30% das duas parcelas juntas.'],
    ['R$ 210','É o saldo da primeira parcela. A segunda continua com R$ 300.'],
    ['R$ 570','A taxa 30% não significa trinta reais. Calcule três décimos de 300.'])]},
 {questions:[
  question(4,'Um serviço paga bônus de 8% sobre o salário base e auxílio de 12% sobre a mesma base. Qual fator multiplica o salário base para obter o total recebido?',2,
    ['1,2096','O produto de 1,08 e 1,12 inclui incidência do auxílio sobre o bônus, excluída no comando.'],
    ['0,20','Esse fator calcula só os adicionais, sem o próprio salário.'],
    ['1,20','Some o salário inteiro e os dois percentuais sobre a mesma base. 1 + 0,08 + 0,12 = 1,20.'],
    ['1,04','Subtrair as taxas trataria o bônus como desconto.']),
  question(5,'Um clube tinha 80 sócios. Vinte e cinco por cento praticavam natação. Entram 20 novos sócios e a proporção de nadadores passa a 30%. Sem outras mudanças, quantos dos novos sócios nadam?',3,
    ['5','A taxa subiu cinco pontos percentuais, mas o total também mudou.'],
    ['6','Trinta por cento descreve o clube inteiro. Não se pode aplicar essa taxa só aos ingressantes.'],
    ['30','Esse é o total final de nadadores, incluindo os antigos.'],
    ['10','Antes eram 0,25 × 80 = 20 nadadores. Agora são 0,30 × 100 = 30. A diferença é 10.'])]}
]

// O texto novo não altera as chaves das provas históricas.
const cf='https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm'
const federation=[
 ['O que significa União?',
 'A República Federativa do Brasil é o país, o Estado soberano. Dentro dele, a Constituição distribui poder entre União, estados, Distrito Federal e municípios. Todos têm autonomia nos limites constitucionais. A União é o ente da esfera federal. Ela não é a soma das outras esferas.',
 'Localize o verbo “emitir” e o objeto “moeda”. Essa é uma atribuição da União pelo art. 21, VII, exercida exclusivamente pelo Banco Central conforme o art. 164. A autonomia estadual não dá poder para criar uma moeda nacional.',
 'Quem representa o país no exterior?',
 'Manter relações com outros países é competência da União. O presidente da República exerce essa função. Isso não dá ao governo federal poder para resolver qualquer assunto municipal. Compare os arts. 1º, 18, 21, I, e 84, VII.'],
 ['Quem pode fazer a lei?',
 'Uma coisa é prestar um serviço. Outra é criar as regras de uma matéria. Para identificar competência legislativa, procure verbos como legislar e tipificar. A Constituição atribui à União a legislação sobre direito penal, civil e do trabalho, entre outros temas do art. 22.',
 'O pedido é criar um crime. Trata-se de legislação penal. O art. 22, I, reserva essa matéria à União. O parágrafo único admite que lei complementar autorize estados a legislar sobre questões específicas. O caso exclui essa autorização.',
 'Legislar e executar são tarefas diferentes',
 'Manter uma polícia estadual não autoriza o estado, por si só, a criar crimes. Primeiro identifique a ação que a pergunta destaca. Depois procure a competência correspondente.'],
 ['Como reconhecer uma tarefa comum?',
 'O art. 23 distribui tarefas materiais entre os quatro entes. A atuação de um deles não retira automaticamente a responsabilidade dos demais. Há cooperação e regras para coordenar as ações.',
 'Observe o que os três estão fazendo. Eles estão protegendo a floresta. O art. 23, VI e VII, prevê atuação comum na proteção ambiental e preservação das florestas. O caso não pede quem edita uma norma geral.',
 'Um verbo muda o problema',
 'Imagine o combate à poluição de um rio. Executar uma ação de proteção ambiental remete ao art. 23. Legislar sobre controle da poluição exige ler o art. 24, VI. Evite decidir apenas pela palavra “poluição”.'],
 ['Como convivem normas gerais e locais?',
 'Na competência concorrente, União, estados e Distrito Federal legislam. A União fixa normas gerais e os estados complementam o que for necessário. Na falta da norma geral federal, o estado exerce competência plena para atender às próprias peculiaridades.',
 'A questão fala de relação de consumo e de compatibilidade com normas gerais. Há espaço para suplementação estadual conforme o art. 24, V e VIII, e seus parágrafos. A norma estadual precisa respeitar as normas gerais federais existentes.',
 'O que muda quando surge uma lei federal?',
 'Se uma norma geral federal posterior conflitar com apenas um dos três artigos de uma lei estadual editada na ausência da regra federal, suspende-se a eficácia da parte incompatível. Os outros artigos não são automaticamente atingidos. Veja o art. 24, parágrafo 4º.'],
 ['Por que o interesse local importa?',
 'O município pode legislar sobre assuntos de interesse local e suplementar a legislação federal e estadual no que couber. O critério é a predominância do interesse, e não a inexistência de qualquer efeito fora do município.',
 'Organizar o uso da praça atende a necessidade predominantemente local. O fundamento do exemplo está no art. 30, I. Isso não permite ao município contrariar a Constituição ou tomar competência reservada a outro ente.',
 'Cidade, Distrito Federal e território',
 'O Distrito Federal reúne as competências legislativas reservadas aos estados e aos municípios. Não pode ser dividido em municípios. Já os territórios federais integram a União. Compare os arts. 18, parágrafo 2º, e 32.']
]
export function lessons091(id,l){
 if(id!=='D37.M05')return l
 const sections=l.sections.map((s,i)=>({...s,title:federation[i][0],body:federation[i][1],solution:federation[i][2]}))
 const objective='Distinguir quem pode agir e quem pode criar uma lei na federação brasileira.'
 return {...l,sections,objective,guide:{...l.guide,goal:objective,glossary:sections.map(s=>[s.title,s.body])}}
}
export function cardFor(m,i,depth,esc,link){
 if(m.id==='D37.M05'){
   const f=federation[i]
   return `<section class="deeper091"><h3>${f[3]}</h3><p>${f[4]}</p>
    <a class="inline" href="${cf}" target="_blank" rel="noreferrer">Constituição Federal · consultar o texto (nova aba)</a></section>`
 }
 if(i!==0)return ''
 const entries=m.topics.map(t=>depth[t.id])
 const first=entries[0]
 const topic=t=>`<p>${esc(t.lesson)}</p><p><b>${esc(t.examples[0][0])}</b></p><p>${esc(t.examples[0][1])}</p>
   <details><summary>Tente resolver antes de conferir</summary><p>${esc(t.examples[1][0])}</p>
   <details><summary>Conferir o raciocínio</summary><p>${esc(t.examples[1][1])}</p></details></details>
   ${link('topico/'+t.id,'Estudar este assunto e praticar','inline')}`
 return `<section class="deeper091"><h3>${esc(first.goal)}</h3>${topic(first)}
 ${entries.slice(1).map(t=>`<details><summary>${esc(t.goal)}</summary>${topic(t)}</details>`).join('')}</section>`
}

export const units091={}
function question(level,prompt,answer,...choices){
 return {level,prompt,answer,options:choices.map(x=>x[0]),why:choices.map(x=>x[1])}
}
function unit(id,title,concept,steps,example,trap,tip,questions,writing){
 units091[id]={id,topic:id+'.T01',title,concept,steps,example,trap,tip,questions,...(writing?{writing}:{})}
}
unit('D37.M05','Quem executa e quem legisla na Federação?',
 'A ação material se refere a fazer algo. A ação legislativa se refere a criar regras. Um mesmo assunto pode envolver as duas.',
 ['Identifique o ente que pratica o ato.','Separe prestação de serviço de produção de normas.','Consulte a lista constitucional e confira as exceções.'],
 'Uma campanha para proteger patrimônio cultural é ação comum, nos termos do art. 23, III. Legislar sobre proteção do patrimônio cultural é matéria concorrente do art. 24, VII.',
 'A participação de vários entes numa ação não significa que qualquer um possa legislar sobre tudo.',
 'Sublinhe o verbo antes de procurar o assunto nos arts. 21 a 24 e 30.',[
 question(2,'Uma prefeitura, um estado e a União organizam uma campanha para ampliar o acesso à cultura. Como se classifica a tarefa de proporcionar esse acesso?',1,
 ['Legislação concorrente','Ninguém está editando uma lei no caso. O art. 24 trata de legislar.'],
 ['Competência material comum','O art. 23, V, inclui proporcionar os meios de acesso à cultura. A execução pode reunir esferas.'],
 ['Atribuição exclusiva de um estado','O art. 23 inclui também os demais entes. A existência de órgão estadual não dá exclusividade.'],
 ['Competência penal da União','O direito penal cuida da definição de delitos e penas. A iniciativa não cria uma infração.']),
 question(4,'O município vai organizar o transporte coletivo dentro da própria cidade. Qual fundamento constitucional específico sustenta essa atuação?',2,
 ['Soberania municipal','O município tem autonomia. A soberania pertence à República Federativa do Brasil.'],
 ['Emissão de normas gerais pela União','O art. 24 não substitui a atribuição local expressa.'],
 ['Organização de serviço público de interesse local','O art. 30, V, inclui o transporte coletivo local e o considera essencial. A prestação pode ser direta ou mediante concessão ou permissão.'],
 ['Competência sobre transporte entre estados','O trajeto é urbano. Transporte interestadual tem outro fundamento.'])])
units091['D37.M05'].sources=[cf]
unit('D05.M02','Da tese ao argumento','A tese responde à pergunta central. Um argumento liga uma razão à resposta. A conclusão respeita os limites da evidência.',
 ['Formule uma posição discutível.','Explique o mecanismo que a sustenta.','Teste se a conclusão responde à mesma pergunta.'],
 'Para defender horários alternativos na biblioteca, mostre por que o expediente coincide com o trabalho de parte do público e como a abertura à noite remove essa barreira.',
 'Uma frase sobre a importância do tema pode deixar a posição indefinida.','Complete mentalmente “Defendo isso porque…”.',[
 question(2,'Qual tese responde à pergunta “A prefeitura deve manter o balcão presencial ao digitalizar serviços?”',3,
 ['A prefeitura está digitalizando os serviços.','Relata o contexto sem decidir sobre o balcão.'],['A digitalização é muito debatida.','Comenta a discussão e deixa a pergunta em aberto.'],['O que acontecerá com o atendimento?','Abre uma nova pergunta.'],['O balcão deve continuar como alternativa para quem tem dificuldade de acesso à internet.','Toma posição e apresenta a razão de acesso.']),
 question(4,'Uma redação defende sinalização tátil. Qual desenvolvimento demonstra um mecanismo que favorece a autonomia?',0,
 ['O piso direcional oferece um caminho detectável com bengala e permite localizar o balcão sem pedir orientação a cada curva.','Relaciona o recurso ao modo de uso e ao efeito sobre a autonomia.'],['O piso é necessário porque precisa ser usado.','Repete a conclusão como premissa.'],['A reforma também inclui pintura externa.','A pintura não explica a navegação tátil.'],['A instalação elimina todas as barreiras.','Generaliza além do alcance da sinalização.'])],
 {task:'Defenda ou conteste a reserva de uma sala silenciosa em uma biblioteca com espaço limitado. Apresente um motivo e reconheça um custo.',criteria:['Assumi posição sobre a sala.','Expliquei um benefício ou prejuízo.','Reconheci o efeito sobre o espaço.'],model:'Defendo uma sala silenciosa porque o ruído das atividades coletivas interrompe leituras prolongadas. Como a separação reduz os lugares para grupos, a biblioteca pode reservar a sala menor e observar a procura.'})
unit('D05.M03','Comparar sem trocar de critério','Uma comparação válida observa os dois objetos pela mesma característica e mantém unidades compatíveis.',
 ['Defina o critério.','Coloque os valores na mesma unidade.','Explique a diferença sem inventar causas.'],
 'Uma equipe levou meia hora e outra 22 minutos na mesma tarefa. A primeira gastou oito minutos a mais. A diferença sozinha não revela o motivo.',
 'Custo de implantação e custo mensal correspondem a períodos diferentes.','Nomeie o critério antes dos dados.',[
 question(2,'Qual frase compara os serviços A e B pelo prazo de resposta?',2,
 ['A é econômico e B é rápido.','Compara atributos diferentes.'],['A responde em duas horas e B tem dois atendentes.','Quantidade de pessoas não é uma duração.'],['A responde em 90 minutos e B em duas horas, meia hora depois.','Duas horas equivalem a 120 minutos. Os prazos são comparáveis.'],['A responde em uma hora.','Falta o serviço B.']),
 question(3,'O canal X resolveu 90 de 100 pedidos. O Y resolveu 96 de 120. Qual redação compara as proporções com precisão?',1,
 ['Y teve maior taxa por resolver seis pedidos a mais.','O total recebido por Y também foi maior.'],['X resolveu 90% e Y resolveu 80%, diferença de dez pontos percentuais.','Divida cada número pelo total recebido no mesmo canal.'],['Y resolveu 96% dos pedidos.','96 dividido por 120 resulta em 0,8.'],['X superou Y em dez pedidos resolvidos.','A diferença de taxas não é uma contagem de pedidos.'])],
 {task:'Uma praça possui 12 bancos para 60 frequentadores e outra tem 18 para 120. Compare a disponibilidade de bancos por pessoa em duas frases.',criteria:['Usei a mesma razão nas duas praças.','Apresentei os dois valores.','Explicitei qual tem maior disponibilidade.'],model:'A primeira praça oferece 0,20 banco por pessoa e a segunda, 0,15. Em relação ao número de frequentadores, a disponibilidade é maior na primeira.'})
unit('D05.M04','Aplicar uma regra aos fatos','O estudo de caso exige uma conclusão sustentada pelos fatos narrados e pelas condições da regra.',
 ['Localize a condição.','Procure evidência de seu cumprimento.','Indique o que falta verificar.'],
 'Se o manual exige comprovar residência e o caso menciona apenas identidade, indique o documento que falta analisar.',
 'Uma informação ausente não é necessariamente falsa.','Separe o que sabe do que precisa descobrir.',[
 question(2,'Uma regra fictícia exige autorização para despesas acima de R$ 500. Uma compra de exatamente R$ 500 precisa da autorização por essa regra?',0,
 ['Não, o limite não foi ultrapassado.','Acima de indica desigualdade estrita.'],['Sim, pois atingiu o limite.','Atingir bastaria caso a regra dissesse “a partir de”.'],['Sim, pois toda compra é despesa.','A condição de valor continua exigida.'],['Depende da data da compra.','A regra dada não menciona data.']),
 question(4,'O acesso exige crachá ativo e inscrição na lista. O relato confirma o crachá e nada informa sobre a lista. Qual conclusão é defensável?',3,
 ['Liberar pelo crachá.','Só uma condição foi verificada.'],['Negar definitivamente por ausência na lista.','O relato não diz que a pessoa está ausente.'],['Trocar a lista por identidade.','O procedimento não admite a troca.'],['Consultar a lista antes de decidir.','A segunda condição é necessária e continua desconhecida.'])],
 {task:'Um laboratório empresta aparelhos com treinamento registrado e termo assinado. Lia fez o treinamento, mas o cadastro do termo está indisponível. Escreva a decisão provisória e a próxima verificação.',criteria:['Relacionei os requisitos.','Distingui dado ausente de descumprimento.','Propus uma verificação.'],model:'O treinamento está registrado. Ainda é preciso confirmar o termo, pois a falha no cadastro não comprova falta de assinatura. Antes de liberar o aparelho, consultaria a via arquivada ou aguardaria a recuperação do registro.'})
unit('D05.M05','Revisar referências e relações','Uma frase gramaticalmente correta pode deixar dúvida sobre quem agiu ou que relação liga duas ideias.',
 ['Procure pronomes com dois referentes.','Determine a relação entre as orações.','Reescreva e confira se a intenção se manteve.'],
 'Em “Lia avisou Bia de que sua senha expirou”, não sabemos quem é dona da senha. Se era a de Bia, escreva “Lia informou a Bia que a senha de Bia havia expirado”.',
 'Conectivo elegante não compensa uma relação lógica invertida.','Imagine um leitor que não conhece a situação.',[
 question(2,'A chefia revisou o plano. Qual frase comunica isso sem ambiguidade?',1,
 ['A chefia procurou a equipe depois de sua revisão.','Sua tem dois referentes e o objeto não aparece.'],['A chefia revisou o plano e depois procurou a equipe.','Sujeito, ação e objeto são explícitos.'],['Revisaram o plano e procuraram a chefia.','Não identifica a chefia como revisora.'],['O plano foi revisado pela equipe da chefia.','Atribui a ação à equipe.']),
 question(3,'A intenção é indicar concessão. Qual revisão preserva o contraste entre prazo curto e entrega completa?',2,
 ['O prazo foi curto, portanto a entrega ficou completa.','Portanto introduz uma conclusão.'],['A entrega ficou completa porque o prazo foi curto.','Porque indica uma causa.'],['Embora o prazo fosse curto, a entrega ficou completa.','Embora contrasta obstáculo e resultado.'],['A entrega e o prazo ficaram completos.','Elimina a informação sobre o prazo curto.'])],
 {task:'Reescreva “A analista enviou a nota à gerente, mas ela não a assinou”. Deixe claro que a gerente ainda não assinou a nota.',criteria:['Nomeei a responsável.','Mantive o envio pela analista.','Conservei a pendência da assinatura.'],model:'A analista enviou a nota à gerente. A gerente ainda não assinou o documento.'})
