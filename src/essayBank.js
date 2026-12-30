// Uma ficha por proposta. O espelho não é uma resposta obrigatória.
// Linhas: identificação, situação, comando, pedidos, rubrica, três exemplos
// (completo, parcial e inadequado), solução alternativa, erro típico, primeiro apoio.
// Na rubrica, ! marca um requisito crítico. Os demais pesos são independentes.
export const essayBank=[]
function criteria(line){
 return line.split('|').map(field=>{
   const [weight,label,expected]=field.split('~')
   const points=Number(weight.replace('!',''))
   return {label,expected,points,critical:weight.endsWith('!')}
 })
}
const sources={
 federal:'https://www.planalto.gov.br/ccivil_03/leis/l9784.htm',
 cf:'https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm'
}
const source=(name,title)=>({title,url:sources[name],asOf:'19/03/2023'})
function register(text,extra={},destination=essayBank){
 const [meta,context,command,asks,weights,model,partial,poor,alternative,pitfall,help,...unexpected]=text.trim().split('\n')
 const [id,title,genre,topicId]=meta.split('|')
 const [band,level,kind]=id.split('.')
 if(unexpected.length||!help)throw Error('Ficha de escrita inválida em '+id)
 destination.push({id,version:1,band,level:Number(level.slice(1)),mode:kind==='P'?'practice':'exam',
   title,genre,topicId,context,command,steps:asks.split('|'),criteria:criteria(weights),
   model,partial,poor,alternative,pitfall,help,...extra})
}

// Fundamental incompleto. A precisão da resposta prevalece sobre a extensão.
register(`FI.D1.P|Coleta na rua do mercado|Resposta curta|D02.M01.T02
Um cartaz diz “Rua do Mercado. Coleta de papel na terça. Coleta de vidro na quinta”.
Uma vizinha separou garrafas de vidro vazias. Escreva um recado para ela.
Diga em qual dia há coleta para esse material.
65!~Dia~Identifica quinta-feira.|25~Material~Relaciona o dia às garrafas ou ao vidro.|10~Recado~A orientação pode ser entendida em uma leitura.
A coleta das suas garrafas de vidro será na quinta-feira.
Na quinta.
Leve tudo na terça.
Pode escrever “Separe o vidro para quinta”.
Terça é o dia do papel.
Encontre a palavra que indica de que são feitas as garrafas.`)

register(`FI.D1.E|Ponto de encontro|Localização de informação|D02.M01.T01
No convite está escrito “A caminhada começa no portão da escola e termina no coreto da praça”.
Um colega quer participar desde o início. Responda em uma frase.
Indique o local exato em que ele deve esperar o grupo.
70!~Lugar~Identifica o portão da escola.|20~Etapa~Deixa claro que esse é o local de saída.|10~Clareza~Escreve uma orientação compreensível.
Espere no portão da escola para sair com o grupo.
É na escola.
A saída fica no coreto.
Uma frase na primeira pessoa do plural também serve.
O convite informa dois locais com funções diferentes.
Procure a palavra que marca o início do percurso.`)

register(`FI.D2.P|Livros que ficaram na biblioteca|Explicação matemática|D08.M02.T01
Uma biblioteca recebeu 15 livros e emprestou 4 desses livros. Não houve outra movimentação.
Quantos livros desse grupo permaneceram na biblioteca?
Escreva a conta.|Explique o resultado em uma frase.
35!~Operação~Desconta os quatro livros emprestados ou mostra a relação inversa.|40!~Quantidade~Obtém 11 livros restantes.|25~Explicação~Relaciona a saída ao que permaneceu na biblioteca.
15 − 4 = 11. Ficaram 11 livros na biblioteca porque quatro saíram por empréstimo.
Restaram 11 livros.
15 + 4 = 19 livros.
A conta 11 + 4 = 15 também justifica a resposta se ficar claro o que permaneceu.
Somar o empréstimo como se fosse uma nova entrada altera o total.
Imagine os livros na prateleira e retire os que saíram.`,{exact:{value:11,unit:'livros'}})

register(`FI.D2.E|Porta durante a pintura|Orientação breve|D02.M06.T02
A porta da frente está fechada para pintura. Uma placa informa que a entrada lateral permanece aberta.
Uma pessoa chegou para ser atendida. Oriente-a em uma frase.
Diga por onde entrar.|Explique o motivo.
45!~Acesso~Indica a entrada lateral.|40!~Motivo~Explica o fechamento da frente para pintura.|15~Relação~Liga a orientação ao motivo.
Use a entrada lateral porque estão pintando a porta da frente.
Entre pela lateral.
Volte amanhã, pois o prédio fechou.
Pode começar pela explicação do fechamento.
Uma porta fechada não implica suspensão do atendimento.
Separe a informação sobre a frente da informação sobre a lateral.`)

register(`FI.D3.P|Retirada de senha|Sequência de instruções|D02.M05.T02
No posto, o painel chama o número impresso na senha. Para retirar a senha é preciso escolher primeiro o serviço na tela.
Explique a sequência para quem chega pela primeira vez.
Comece pela escolha do serviço.|Diga o que retirar e como saber a vez de ser atendido.
35!~Início~Coloca a escolha antes da impressão.|45!~Sequência~Retira a senha e compara o número com o painel.|20~Ordem~Usa palavras ou numeração para indicar as etapas.
Primeiro escolha o serviço na tela. Pegue a senha impressa. Aguarde até o número dela aparecer no painel.
Pegue a senha e espere.
Olhe o painel antes de escolher o serviço para descobrir sua senha.
Três instruções numeradas em ordem também resolvem a tarefa.
O número só é conhecido depois da impressão.
Pense no que você precisa ter em mãos para reconhecer sua vez.`)

register(`FI.D3.E|Preparar as mesas|Explicação de contagem|D08.M02.T02
Para uma reunião, três mesas receberão dois copos cada. Um pacote tem oito copos.
Explique como preparar as mesas usando esse pacote.
Calcule quantos copos distribuir.|Informe quantos vão sobrar e mostre por quê.
40!~Distribuição~Conta seis copos nas três mesas.|40!~Sobra~Retira seis de oito e obtém dois copos.|20~Sentido~Distingue os usados dos que ficam no pacote.
Coloco 2 + 2 + 2 = 6 copos nas mesas. Sobram 8 − 6 = 2 copos no pacote.
São seis copos nas mesas.
Três mais dois dão cinco copos ao todo.
Pode multiplicar 3 × 2 e contar os dois copos restantes.
O número de mesas indica quantas vezes repetir o grupo.
Desenhe uma marca para cada copo sobre cada mesa.`)

register(`FI.D4.P|Bilhete de devolução|Comunicação funcional|D02.M08.T01
Você pegou emprestada a chave da sala 2. Vai devolvê-la hoje às 16 horas na recepção. Rui precisará buscá-la.
Escreva um bilhete a Rui para que ele possa encontrar a chave.
Identifique a chave.|Diga onde e a partir de que hora ele poderá buscá-la.
30~Objeto~Especifica a chave da sala 2.|30!~Local~Indica a recepção.|25!~Quando~Registra hoje a partir das 16 horas.|15~Destinatário~Dirige o aviso a Rui.
Rui, hoje, a partir das 16 horas, você pode buscar a chave da sala 2 na recepção.
Rui, vou deixar a chave na recepção.
A chave estará na sala 2 pela manhã.
Pode usar “às quatro da tarde” para indicar o horário.
O número da sala identifica a chave, não o ponto de entrega.
Imagine as perguntas que Rui faria antes de sair para buscar a chave.`)

register(`FI.D4.E|Chegar antes de fechar|Justificativa com horário|D08.M06.T02
O portão fecha às 9 horas. A caminhada até ele dura 20 minutos. Você pode sair às 8h30 ou às 8h50.
Indique a saída que permite chegar antes do fechamento.
Escolha um horário.|Mostre a hora da chegada e compare com o fechamento.
35!~Saída~Escolhe 8h30.|40!~Chegada~Calcula 8h50 após vinte minutos.|25~Justificativa~Compara a chegada com 9 horas.
Saio às 8h30. Depois de 20 minutos, chego às 8h50, dez minutos antes de fechar.
Vou sair às 8h30.
Saio às 8h50, pois o portão ainda estará aberto nessa hora.
Pode indicar que o outro horário levaria a uma chegada às 9h10.
Compare a chegada com o fechamento, em vez de comparar só a saída.
Avance vinte minutos no relógio para cada saída possível.`)

register(`FI.D5.P|Água para a caminhada|Problema com medida|D08.M06.T01
Cada uma das quatro pessoas de um grupo precisa levar meio litro de água. Há uma garrafa cheia de 1 litro e outra cheia de meio litro.
Explique se a água é suficiente.
Calcule o total necessário.|Compare com o que há nas garrafas.|Se faltar água, diga quanto acrescentar.
35!~Necessidade~Reúne quatro meios litros e obtém 2 litros.|30~Disponível~Conta 1 litro e meio.|25!~Diferença~Explica a falta de meio litro.|10~Unidade~Usa medidas compatíveis.
Quatro porções de meio litro dão 2 litros. As garrafas têm 1,5 litro. Falta acrescentar meio litro.
A água não vai dar para todos.
Há duas garrafas, então há dois litros.
Pode comparar quatro porções necessárias com três disponíveis.
Garrafas de tamanhos diferentes não têm o mesmo volume.
Conte a água em porções de meio litro.`)

register(`FI.D5.E|Aula em outro prédio|Aviso ao público|D04.M01.T01
A aula de música de sábado mudou da escola para o salão da praça. A aula de desenho continua na escola. As duas começam às 10 horas.
Escreva um aviso que ajude os alunos a chegar ao local correto.
Informe o dia e a hora.|Diga onde será cada aula.|Deixe clara a mudança.
25~Horário~Registra sábado às 10 horas.|35!~Música~Indica a transferência para o salão da praça.|25!~Desenho~Mantém a escola como local.|15~Clareza~Não dá a entender que as duas aulas mudaram.
Neste sábado, às 10 horas, a aula de música passa para o salão da praça. A aula de desenho continua na escola, no mesmo horário.
A música mudou para a praça.
Todas as aulas serão no salão às 10 horas.
Pode apresentar um título com o horário e uma linha para cada aula.
A palavra “mudou” só se aplica à aula de música.
Faça duas linhas no rascunho, uma para cada turma.`)

register(`FI.D6.P|Qual parte do aviso vale hoje?|Comparação de avisos|D02.M07.T03
Na segunda, um cartaz anuncia feira na praça na quarta. Na terça, a organização avisa que a feira de quarta será no ginásio por causa da chuva.
Na quarta de manhã alguém pergunta para onde ir. Explique qual aviso deve seguir.
Compare os locais.|Justifique a escolha com a ordem dos avisos.|Diga se houve mudança de dia.
35!~Decisão~Indica o ginásio.|35!~Evidência~Reconhece que a organização atualizou o local na terça.|20~Data~Mantém a quarta-feira.|10~Clareza~Diferencia o dia do aviso do dia da feira.
Vá ao ginásio, em vez de ir à praça. A organização mudou o local na terça por causa da chuva. A feira continua marcada para quarta.
A feira é no ginásio.
A feira foi adiantada para terça.
Também se aceita explicar primeiro o que se manteve e depois o que mudou.
A data do novo aviso não passou a ser a data da feira.
Marque separadamente quem avisou, quando avisou e quando ocorre a feira.`)

register(`FI.D6.E|Corrigir um recibo|Conferência de troco|D08.M06.T03
Uma compra de R$ 13 foi paga com uma nota de R$ 20. O recibo indica R$ 7 de troco. No balcão foram entregues duas notas de R$ 2 e uma moeda de R$ 1.
Confira a situação e explique o que pedir ao caixa.
Determine o troco devido.|Confira a quantia entregue.|Explique se é preciso corrigir o pagamento ou o recibo.
30~Devido~Calcula R$ 7.|30~Recebido~Soma R$ 5.|30!~Decisão~Pede os R$ 2 faltantes e reconhece o recibo correto.|10~Comunicação~Expõe a conferência com respeito.
O troco é 20 − 13 = 7 reais. Recebi 2 + 2 + 1 = 5 reais. O recibo está certo, mas peço que completem os 2 reais que faltam.
Recebi cinco reais.
Basta corrigir o recibo para cinco reais.
Pode somar a compra ao dinheiro devolvido e mostrar que ainda faltam R$ 2 até R$ 20.
O recibo indica um valor que precisa ser comparado com o dinheiro recebido.
Faça uma conta com o preço e outra com o dinheiro devolvido.`)

register(`FI.D7.P|Dois caminhos até a sala|Decisão com limites|D51.M02.T01
A entrada norte tem escadas e fica a 10 metros da sala. A entrada sul tem rampa e fica a 30 metros. Uma visitante pede um caminho sem degraus. Ninguém confirmou se o corredor sul está livre.
Escreva uma orientação curta e cuidadosa.
Sugira uma entrada e justifique.|Explique por que descartou a outra.|Diga o que ainda precisa conferir e como faria isso.
35!~Escolha~Relaciona a rampa sul ao pedido.|20~Comparação~Descarta a escada mesmo com trajeto mais curto.|30!~Limite~Confere o corredor antes de assegurar acesso.|15~Tom~Respeita a escolha da visitante.
Sugiro a entrada sul porque tem rampa. A norte é mais perto, mas tem escadas. Vou pedir à equipe que confira se o corredor sul está livre antes de indicar o caminho completo.
Use a rampa da entrada sul.
Garanto que não existe obstáculo em todo o trajeto.
É válido verificar pessoalmente o percurso antes de orientar.
A presença da rampa não informa a condição de todo o caminho.
Pense na condição solicitada e no trecho sobre o qual falta informação.`)

register(`FI.D7.E|Entregar as caixas hoje|Planejamento simples|D05.M04.T01
Há cinco caixas prontas. Um carrinho leva no máximo três por viagem. Há tempo para duas viagens até o depósito. O depósito só recebe com alguém na portaria e ainda não confirmou a presença dessa pessoa.
Explique à equipe como organizar a entrega e o que pode impedir sua conclusão.
Distribua as caixas entre as viagens.|Explique por que a divisão funciona.|Diga o que confirmar antes de sair e como agir sem confirmação.
30!~Carga~Divide as cinco caixas em três e duas.|25~Limites~Respeita três por viagem e duas viagens.|30!~Condição~Verifica a portaria e evita uma entrega sem recebedor.|15~Sequência~Organiza o plano em ordem de execução.
Antes de sair, telefono para saber se a portaria pode receber. Com a confirmação, levo três caixas e depois duas. Assim, nenhuma viagem passa de três caixas. Sem resposta, peço nova orientação à equipe.
Vou levar três caixas de cada vez.
Levo quatro na primeira viagem e deixo a última na porta.
Levar duas e depois três atende aos mesmos limites.
Conseguir transportar tudo não garante que o depósito possa receber.
Separe a capacidade do carrinho da condição para entregar.`)

// Seis questões de estudo, separadas dos temas livres. O edital fornece
// a arquitetura 2 × 30 ou 1 × 30. Os casos e as rubricas são autorais.
function fiscal(role,form,order,level,law,text){
 const id=['RFB',role,form,order].join('.')
 register(text,{id,role,form,order,level,mode:'rfb',band:'S',source:law})
}
function processLaw(articles){return source('federal','Lei 9.784/1999, '+articles)}
fiscal('auditor','A',1,6,processLaw('arts. 11 a 15'),`RFB.D6|Atribuições em outra região|Resposta técnica|D38.M06.T01
Em processo federal comum, sem regra especial, uma chefia pretende transferir a outro titular, sem subordinação hierárquica, parte de suas inspeções ordinárias e a decisão dos recursos administrativos. A justificativa é a proximidade territorial. As inspeções não são exclusivas. A chefia pretende formalizar tudo por mensagem interna.
À luz da Lei 9.784/1999 em 19/03/2023, examine a proposta em três partes.
Analise o alcance da delegação e a relevância da hierarquia.|Diferencie as duas atribuições e indique a providência formal necessária.|Explique por que a avocação não resolve o caso descrito.
7!~Competência~Relaciona delegação parcial sem subordinação à conveniência territorial e à ausência de vedação.|8!~Objeto~Admite as inspeções ordinárias e exclui a decisão de recursos.|6~Forma~Exige publicidade oficial e delimita poderes, duração, objetivos, limites e recurso cabível.|6~Avocação~Requer relação hierárquica, excepcionalidade, caráter temporário e motivação relevante.|3~Precisão~Separa o fundamento de cada conclusão.
A titularidade da competência é irrenunciável. Os arts. 11 e 12 admitem delegação parcial por conveniência territorial, inclusive a titular sem subordinação. As inspeções ordinárias podem ser delegadas nas condições indicadas. Já a decisão de recursos é vedada pelo art. 13, II. O ato exige publicação oficial, com matérias, poderes, limites, duração, objetivos e recurso cabível, conforme o art. 14. A mensagem interna não basta. Avocar seria chamar temporariamente para si competência de inferior hierárquico, em caráter excepcional e por motivos relevantes justificados. Falta aqui a relação exigida pelo art. 15.
As inspeções podem ser delegadas pela proximidade. As decisões recursais ficam de fora.
A hierarquia é indispensável para qualquer delegação e uma mensagem substitui a publicação.
Pode começar pela vedação específica, desde que examine o que pode subsistir do ato.
Não confunda transferir o exercício de parte das competências com receber atribuição de um subordinado.
Separe quem decide, o objeto, o instrumento e a relação entre os órgãos.`)

fiscal('auditor','A',2,7,source('cf','Constituição Federal, art. 37, caput e § 1º'),`RFB.D7|Divulgação de serviço público|Fundamentação constitucional|D37.M06.T01
Uma campanha custeada pela União informa onde solicitar um serviço e quais documentos levar. A peça exibe em destaque a foto do dirigente e um lema que lhe atribui pessoalmente a criação do atendimento. A equipe defende a peça integral porque as consultas ao serviço aumentaram. Não há dados sobre outros canais de divulgação.
Analise o caso conforme o art. 37 da Constituição, considerado o quadro de 19/03/2023.
Diferencie a finalidade da publicidade institucional dos elementos de promoção pessoal.|Avalie o argumento de desempenho e seus limites probatórios.|Proponha uma reformulação e um modo de avaliar a utilidade pública.
8!~Finalidade~Aplica impessoalidade e finalidade educativa, informativa ou de orientação social.|8!~Aplicação~Distingue instruções úteis do conjunto de imagem e exaltação individual.|6~Evidência~Separação entre crescimento de consultas, efeito causal e legalidade.|5~Correção~Propõe peça impessoal com indicador pertinente.|3~Exposição~Demonstra a ligação entre norma e fatos.
A publicidade pode orientar sobre o acesso ao serviço. Os endereços e a lista de documentos cumprem essa função. À luz da impessoalidade e do art. 37, § 1º, o destaque à fotografia associado ao lema de mérito individual caracteriza promoção pessoal incompatível com a campanha. O aumento de consultas não afasta a vedação nem identifica, por si, a causa do aumento, pois outras fontes de informação podem ter contribuído. Manteria as instruções, substituiria a homenagem pela identificação institucional e acompanharia a proporção de solicitações completas antes e depois da nova peça, registrando mudanças simultâneas.
Retiraria a fotografia e preservaria a lista de documentos.
Como o número de consultas aumentou, toda a campanha é constitucional.
Também cabe medir compreensão por teste de localização dos documentos, com grupos comparáveis.
É preciso qualificar o uso da imagem no contexto, sem proibir indistintamente qualquer reprodução.
Liste os elementos da peça e a finalidade demonstrada por cada um.`)

fiscal('auditor','B',1,6,processLaw('arts. 48 a 50'),`RFB.D6|Processos com motivos distintos|Resposta técnica|D38.M06.T01
Um órgão federal recebe dois pedidos de matéria de sua competência. A instrução de ambos terminou há 35 dias. Não houve prorrogação. Um processo tem documentação incompleta e o outro apresenta controvérsia sobre a interpretação de um requisito. Pretende-se indeferir os dois com a mesma frase genérica, sem indicar fatos ou fundamentos. Aplica-se exclusivamente o rito geral da Lei 9.784/1999.
Considere o texto vigente em 19/03/2023 e examine a conduta.
Indique o dever de decidir, o marco inicial, o prazo e a condição de prorrogação.|Avalie o fundamento proposto para cada indeferimento.|Explique os limites de uma motivação padronizada e do uso de parecer anterior.
8!~Tempo~Avalia o atraso a partir do fim da instrução e a prorrogação motivada por período igual.|8!~Fundamentos~Exige motivação clara com fatos e direito correspondentes ao pedido afetado.|5~Padronização~Relaciona reprodução mecânica a assuntos da mesma natureza e à preservação das garantias.|6~Remissão~Admite adoção explícita de fundamentos pertinentes incorporados ao ato.|3~Conclusão~Não deduz deferimento automático da demora.
O órgão deve decidir expressamente. Concluída a instrução, o prazo é de até 30 dias, prorrogável por igual período com motivação expressa. Aos 35 dias sem prorrogação há atraso, sem que os arts. 48 e 49 determinem aprovação automática. Para negar os pedidos, o art. 50 exige indicar fatos e fundamentos jurídicos de modo claro e congruente. No primeiro caso é preciso identificar a falta documental e a exigência aplicável. No segundo, enfrentar a interpretação controvertida. A reprodução de fundamentos para assuntos da mesma natureza depende de não prejudicar direitos ou garantias. Cabe concordância expressa com parecer pertinente, cujos fundamentos integram o ato. Uma frase genérica não cumpre essa função.
O prazo de 30 dias terminou e o órgão precisa justificar a negativa.
O prazo começa na entrada do pedido e a demora concede automaticamente os dois pedidos.
Admite-se propor uma parte comum e outra individualizada, com exame da situação concreta.
Um texto uniforme pode ocultar diferenças entre os fundamentos necessários.
Separe a análise do prazo da análise do conteúdo da decisão.`)

fiscal('auditor','B',2,7,processLaw('arts. 53, 55 e 50, VIII'),`RFB.D7|Revisão de três atos|Parecer fundamentado|D38.M03.T02
Na administração federal, o ato X tem vício sanável e a instrução demonstra que a correção não lesará o interesse público nem prejudicará terceiros. O ato Y apresenta ilegalidade insanável. O ato Z é válido, discricionário e revogável, mas deixou de ser conveniente. Não há decadência, regime especial ou direitos adquiridos em conflito. Admita satisfeitas as garantias processuais.
Elabore parecer com base na Lei 9.784/1999 em 19/03/2023.
Indique a solução juridicamente possível para X e suas condições.|Diferencie as providências cabíveis para Y e Z e a natureza da decisão em cada uma.|Diga como a autoridade deve fundamentar os três atos de revisão.
8!~Ato X~Admite convalidação facultativa do vício sanável sem prejuízo a terceiros nem lesão pública.|7!~Ato Y~Indica dever de anular a ilegalidade insanável nas premissas dadas.|7!~Ato Z~Identifica faculdade de revogar por conveniência ou oportunidade e ressalva direitos adquiridos.|5~Motivação~Exige indicação dos fatos e fundamentos jurídicos individualizados.|3~Coerência~Mantém distintas as categorias de validade e mérito.
A administração pode convalidar X pelo art. 55. A decisão deve demonstrar que o defeito admite correção e que esta não lesa o interesse público nem prejudica terceiros. Para Y, o art. 53 impõe a anulação diante da ilegalidade insanável, nas circunstâncias informadas. Em Z, a mudança de conveniência autoriza a revogação por juízo de mérito, respeitados os direitos adquiridos. A revogação não é obrigatória. O art. 50, VIII, exige motivação nas três situações. A autoridade deverá individualizar o defeito de X, a ilegalidade de Y e os fatos que alteraram o juízo de conveniência de Z, indicando as bases jurídicas de cada medida.
X admite correção e Y deve ser anulado.
Convém revogar os três atos, pois o interesse público elimina a necessidade de motivar.
Aceita-se organizar o parecer pela distinção entre controle de legalidade e revisão do mérito.
A convalidação não se torna obrigatória pela simples existência de defeito sanável.
Identifique primeiro qual ato permanece válido e qual defeito admite correção.`)

fiscal('analista','A',1,5,processLaw('arts. 18, 19 e 46'),`RFB.D5|Vista de autos e interesse pessoal|Estudo de caso|D38.M06.T01
Em processo administrativo federal comum, o servidor responsável pela instrução tem interesse econômico direto na decisão. Um interessado no processo solicita cópia dos autos. Um anexo contém dados privados de terceiro protegidos por sigilo, separáveis das demais peças. A unidade cogita negar toda a consulta.
Considerando a Lei 9.784/1999 em 19/03/2023, responda de forma fundamentada.
Classifique a situação do servidor e indique seus deveres imediatos.|Explique a consequência disciplinar de omitir a comunicação.|Delimite o acesso e proponha como atendê-lo.
8!~Impedimento~Vincula interesse econômico direto à vedação de atuar.|7!~Providências~Comunicar à autoridade competente e abster-se de atuar.|5~Omissão~Identifica falta grave para efeitos disciplinares, sem impor pena automática.|7~Acesso~Permite acesso às peças disponíveis e preserva o anexo protegido.|3~Exposição~Distingue situação pessoal e direito do interessado.
O servidor está impedido pelo interesse direto na matéria, conforme o art. 18, I. Deve informar a autoridade competente e abster-se de atuar. O art. 19 qualifica a omissão da comunicação como falta grave para efeitos disciplinares. Essa qualificação não fixa, por si, uma penalidade automática. O interessado tem direito à vista e a cópias pelo art. 46, com ressalva dos dados de terceiros protegidos. A unidade deve separar o anexo sigiloso e franquear acesso às demais peças, em vez de negar o pedido inteiro.
O servidor tem interesse no resultado e deve informar a chefia.
A presença de qualquer informação privada impede a vista de todo o processo.
Em documento misto, a ocultação apenas dos dados protegidos pode preservar a parte acessível.
O motivo que afasta o servidor é diferente do motivo que restringe parte da cópia.
Analise separadamente quem pode atuar e a que documentos se pode dar acesso.`)

fiscal('analista','B',1,6,processLaw('arts. 56, 59, 60 e 61'),`RFB.D6|Recurso e risco de execução|Resposta técnica|D38.M06.T01
Em procedimento federal regido pela Lei 9.784/1999, sem regra especial, a parte recebeu ciência oficial de decisão desfavorável. Pretende recorrer quanto à legalidade e ao mérito. Demonstra também justo receio de prejuízo de difícil reparação se a medida for executada de imediato.
Oriente a parte conforme o regime vigente em 19/03/2023.
Defina o prazo de interposição, seu marco e os fundamentos admissíveis.|Descreva a apresentação e o encaminhamento se não houver reconsideração.|Explique o efeito normal do recurso e a exceção aplicável ao risco demonstrado.
8!~Interposição~Indica dez dias da ciência oficial no caso, com razões de legalidade e mérito.|8~Trâmite~Requerimento fundamentado dirigido à autoridade que decidiu, com remessa à superior se não reconsiderar em cinco dias.|5!~Efeito~Não presume suspensão automática da medida.|6~Exceção~Identifica a possibilidade de suspensão pela autoridade recorrida ou imediatamente superior, de ofício ou a pedido, diante do risco.|3~Clareza~Não confunde os prazos das duas providências.
Cabe recurso por razões de legalidade e de mérito. O prazo é de dez dias a partir da ciência oficial na hipótese dada. A parte deve expor os fundamentos do reexame em requerimento à autoridade que decidiu, podendo juntar documentos. Se ela não reconsiderar em cinco dias, encaminhará o recurso à autoridade superior, conforme os arts. 56, 59 e 60. A regra do art. 61 é a ausência de efeito suspensivo. O justo receio de prejuízo de difícil reparação permite que a autoridade recorrida ou a imediatamente superior conceda esse efeito, de ofício ou a pedido. O risco não produz suspensão automática.
O recurso pode questionar a legalidade e o mérito em dez dias.
O recurso suspende a decisão desde o protocolo, independentemente das circunstâncias.
É possível estruturar a resposta como orientação ao recorrente, mencionando a possibilidade de pedir suspensão no próprio requerimento.
Pedir a suspensão e obtê-la são eventos distintos.
Separe os prazos de quem recorre e de quem recebe o recurso.`)

// Fundamental completo. O estudante produz mensagens e explica decisões.
register(`FC.D1.P|Dia reservado ao bairro|Resposta curta|D02.M01.T02
A unidade recebe pedidos do Centro às segundas e do Lago às quartas, sempre das 8 às 12 horas.
Responda a uma moradora do Lago que pretende fazer um pedido.
Indique o dia e o intervalo de atendimento.
45!~Dia~Associa o Lago à quarta-feira.|40!~Intervalo~Informa das 8 às 12 horas.|15~Precisão~Orienta a moradora sem misturar bairros.
Para moradores do Lago, o atendimento ocorre às quartas-feiras, das 8 horas ao meio-dia.
Vá na quarta.
O Lago é atendido na segunda de manhã.
Pode indicar o intervalo como 8h a 12h.
De manhã é menos preciso que a faixa informada.
Localize o bairro e depois a expressão que vale para todos os dias.`)

register(`FC.D1.E|Objeto encontrado|Descrição funcional|D02.M02.T02
Registro de achados do dia. Item 31, mochila cinza com uma faixa azul. Item 32, pasta azul com elástico preto.
Faça uma descrição do item 31 para a equipe de guarda.
Informe o tipo de objeto, sua cor e a característica que o distingue.
40!~Objeto~Identifica a mochila.|40~Descrição~Preserva a cor cinza e a faixa azul.|20~Fidelidade~Não acrescenta detalhes do item 32.
O item 31 é uma mochila cinza com uma faixa azul.
É uma mochila.
A mochila azul tem elástico preto.
Também serve uma ficha curta com campos identificados.
Não confunda a cor do objeto com a cor de um detalhe.
Sublinhe mentalmente apenas o trecho entre os dois números de registro.`)

register(`FC.D2.P|Aviso para a equipe|Escolha de canal|D02.M08.T01
O turno seguinte chega depois da sua saída. O telefone da sala está com defeito. Todos consultam o quadro de avisos ao entrar.
Escolha entre deixar uma mensagem no quadro ou telefonar para a sala.
Justifique a escolha.|Redija o aviso de que as fichas estão na gaveta superior.
45!~Justificativa~Relaciona o quadro à consulta habitual ou ao problema do telefone.|40!~Conteúdo~Localiza as fichas na gaveta de cima.|15~Uso~Redige bilhete adequado à equipe.
Usaria o quadro porque todos o consultam e o telefone está com defeito. Equipe do próximo turno, as fichas estão na gaveta superior.
Deixaria um aviso no quadro.
Ligarei para a sala e pedirei que consultem o e-mail.
Pode mencionar o desencontro dos turnos para justificar um registro escrito.
Justificar a escolha não substitui a mensagem solicitada.
Pense no que a equipe verá ao chegar.`)

register(`FC.D2.E|A fila e o comprovante|Explicação de regra|D02.M06.T01
O aviso da recepção diz “A senha reserva a vez. Para retirar o documento, apresente também o comprovante do pedido”.
Uma pessoa afirma que a senha basta para retirar o documento. Responda a ela.
Avalie a afirmação.|Explique as funções dos dois papéis.
40!~Conclusão~Rejeita a suficiência da senha.|45~Razão~Distingue lugar na fila e prova do pedido.|15~Orientação~Indica o que levar.
Só a senha não basta. Ela guarda sua vez na fila. Para retirar o documento, leve também o comprovante do pedido.
Leve o comprovante.
A senha substitui o comprovante.
Pode começar pela palavra “também” para mostrar a exigência adicional.
O aviso trata de duas etapas distintas.
Leia a primeira e a segunda frase separadamente.`)

register(`FC.D3.P|Relato do conserto|Narrativa funcional|D04.M04.T02
O registro de manutenção está fora de ordem. Às 14h a equipe liberou o bebedouro. Às 9h notaram um vazamento. Às 11h trocaram a peça. Às 13h verificaram que o vazamento cessou.
Escreva um relato para a passagem de turno.
Reorganize os fatos.|Explique por que a liberação ocorreu após a verificação.
50!~Cronologia~Ordena descoberta, troca, teste e liberação.|35~Motivo~Liga o teste à confirmação do reparo.|15~Registro~Evita atribuir culpa sem prova.
Às 9h foi observado um vazamento. A peça foi trocada às 11h. Às 13h a equipe confirmou que a água já não vazava. Com o reparo verificado, liberou o bebedouro às 14h.
Houve um vazamento e o equipamento foi liberado.
O equipamento foi liberado antes do teste.
Aceita-se linha do tempo acompanhada da explicação.
Trocar a peça ainda não comprova que o problema cessou.
Use os horários como pontos de apoio.`)

register(`FC.D3.E|Conferência do tecido|Memória de cálculo|D08.M06.T02
Um rolo tem 3 metros de tecido. Cada faixa precisa ter 75 centímetros. Desconsidere perdas no corte.
Explique a alguém que fará o corte quantas faixas completas obterá.
Converta as medidas para uma unidade comum.|Calcule e confira o resultado.
35!~Unidade~Usa 300 cm ou 0,75 m.|40!~Divisão~Obtém quatro faixas.|25~Verificação~Mostra que as quatro consomem todo o tecido.
Converto 3 m em 300 cm. A divisão 300 ÷ 75 = 4 indica quatro faixas. A conferência dá 4 × 75 = 300 cm, exatamente o comprimento do rolo.
Serão quatro faixas.
Faço 3 ÷ 75 porque as duas medidas já estão na mesma unidade.
Somar quatro vezes 75 cm também demonstra o resultado.
Os números iniciais medem comprimentos em unidades diferentes.
Escreva quanto vale cada metro em centímetros.`)

register(`FC.D4.P|Um aviso mais preciso|Reescrita funcional|D04.M01.T01
Uma mensagem diz “Ela volta lá amanhã”. A ficha informa que a equipe de cadastro voltará à Escola Sul no dia 12 de maio. O aviso poderá ser lido em dias diferentes.
Reescreva a mensagem para o público e explique suas alterações.
Identifique a equipe, o local e a data.|Explique por que duas expressões originais geram dúvida.
50!~Reescrita~Nomeia equipe de cadastro, Escola Sul e 12 de maio.|35~Justificativa~Relaciona dois termos imprecisos às informações ausentes.|15~Tom~Usa linguagem direta.
A equipe de cadastro voltará à Escola Sul em 12 de maio. “Ela” não identifica a equipe para quem perdeu a conversa. “Amanhã” depende do dia em que a mensagem foi escrita.
A equipe voltará à Escola Sul amanhã.
Ela voltará ao lugar de sempre.
Também se pode explicar a falta de referência de “lá”.
Uma palavra compreensível para o autor pode ser vaga para os leitores.
Pense em quem só teve acesso à última mensagem.`)

register(`FC.D4.E|Relato de participação|Síntese de texto|D02.M02.T01
O boletim informa que a oficina recebeu 40 inscrições, teve 30 participantes presentes e entregou certificados aos 24 que concluíram todas as atividades. A organização ainda não investigou as ausências.
Escreva uma síntese do boletim para a coordenação.
Distinga as três quantidades.|Calcule quantos presentes não concluíram.|Indique o que ainda não se sabe.
35~Dados~Relaciona corretamente as três contagens.|35!~Diferença~Obtém seis presentes sem conclusão.|20~Limite~Não atribui causa às ausências.|10~Síntese~Conecta os fatos de modo breve.
Das 40 pessoas inscritas, 30 compareceram. Vinte e quatro concluíram as atividades e foram certificadas. Assim, 30 − 24 = 6 presentes não concluíram. Os motivos das ausências ainda são desconhecidos.
Foram entregues 24 certificados.
Dezesseis pessoas presentes desistiram por falta de interesse.
Pode começar pelos certificados e depois situá-los no total de presentes.
Nem todo inscrito compareceu.
Organize os dados em três grupos, do maior para o menor.`)

register(`FC.D5.P|Viagem com conexão|Planejamento de deslocamento|D08.M06.T02
O ônibus A chega ao terminal às 8h40. O ônibus B sai às 8h50 e às 9h10. Para mudar de plataforma são necessários 15 minutos. O segundo trajeto dura 25 minutos e a reunião começa às 9h40 junto ao ponto final.
Planeje a chegada à reunião, supondo os horários cumpridos.
Identifique a primeira conexão possível.|Calcule a chegada e a margem disponível.|Justifique o descarte da outra conexão.
35!~Conexão~Chega à plataforma às 8h55 e escolhe 9h10.|35~Chegada~Calcula 9h35.|20~Margem~Indica cinco minutos.|10~Razão~Mostra por que perde a primeira saída.
Às 8h40 começo a troca de plataforma e termino às 8h55. O ônibus das 8h50 já terá partido. Tomo o das 9h10 e, após 25 minutos, chego às 9h35. Sobram cinco minutos para a reunião.
Vou no das 9h10.
O primeiro ônibus B serve porque 8h40 vem antes de 8h50.
Também se pode comparar os dez minutos disponíveis com os quinze necessários.
O tempo entre plataformas faz parte da viagem.
Faça uma linha do tempo incluindo o percurso a pé.`)

register(`FC.D5.E|Cadastro sem internet|Solução de atendimento|D51.M02.T01
Um posto oferece inscrição pelo site ou com ajuda presencial das 9h às 15h. O prazo termina hoje às 18h. Às 14h, uma pessoa sem acesso à internet chega ao balcão com todos os documentos.
Escreva uma orientação diretamente para essa pessoa.
Apresente o caminho viável agora.|Distinga os dois horários.|Explique como verificar se o pedido foi registrado.
40!~Ação~Oferece apoio presencial imediato.|30~Prazos~Diferencia atendimento até 15h e inscrição até 18h.|20~Conferência~Sugere verificar registro ou pedir confirmação.|10~Respeito~Não culpa o usuário.
Podemos ajudar a fazer a inscrição agora no balcão. A inscrição vai até as 18h, mas o apoio presencial termina às 15h. Antes de sair, confira conosco se o pedido ficou registrado.
O prazo termina às 18h.
Volte ao balcão às 17h.
Cabe pedir comprovante se ele estiver disponível, sem garantir emissão não informada.
O término da inscrição é diferente do fim do atendimento presencial.
Compare o horário atual com cada horário de encerramento.`)

register(`FC.D6.P|Duas embalagens de sabão|Comparação de preços|D08.M06.T03
Um quilo de sabão custa R$ 12. O pacote de dois quilos custa R$ 20. Uma compradora tem R$ 15 e precisa de um quilo hoje. Não há venda fracionada.
Explique por que o menor preço por quilo pode levar a uma compra inviável.
Calcule o preço de cada quilo.|Escolha uma compra possível.|Justifique com a necessidade e o dinheiro disponível.
35~Valor unitário~Compara R$ 12 com R$ 10 por quilo.|35!~Decisão~Escolhe o pacote pequeno, dentro de R$ 15.|20~Limite~Distingue vantagem unitária de desembolso.|10~Unidade~Informa reais por quilo.
O pacote maior sai por 20 ÷ 2 = 10 reais por quilo, contra 12 reais no pequeno. Porém custa 20 reais no caixa e ela só tem 15. Compraria um quilo por 12 reais, quantidade suficiente para hoje.
O maior é mais barato por quilo.
Compre metade do pacote grande por dez reais.
Pode explicitar que sobrariam três reais após a compra possível.
O preço por quilo nem sempre é a quantia paga no caixa.
Faça duas colunas, preço total e preço por quilo.`)

register(`FC.D6.E|A notícia sobre a fila|Leitura crítica|D02.M06.T02
Uma manchete anuncia “Fim das filas em todos os postos”. A reportagem explica que, na terça de manhã, uma equipe visitou dois dos oito postos e não encontrou fila nesses dois.
Avalie a manchete e proponha uma versão fiel à reportagem.
Identifique dois limites da observação.|Reescreva a manchete.|Diga o que seria preciso verificar para ampliar a conclusão.
35!~Alcance~Limita a observação a dois postos e um período.|30~Revisão~Mantém o fato observado sem universalizá-lo.|25~Verificação~Propõe verificar demais postos e outros horários.|10~Fidelidade~Evita afirmar que havia fila nos locais não visitados.
A equipe só visitou dois postos e apenas na terça de manhã. Sugiro “Dois postos sem fila durante visita na manhã de terça”. Para falar do conjunto, seria necessário observar os outros seis e repetir as visitas em horários diferentes.
A notícia foi exagerada.
Os outros seis postos estavam lotados.
Também vale qualificar a ausência de fila como registro pontual.
Não observar os demais postos não revela o que acontecia neles.
Compare a palavra “todos” com a quantidade de locais visitados.`)

register(`FC.D7.P|O livro mais solicitado|Proposta de solução|D05.M04.T02
A biblioteca tem um único exemplar de um livro solicitado por seis leitores. Duas pessoas só podem ir aos sábados. A biblioteca abre aos sábados e aceita reservas por telefone. O empréstimo atual dura 14 dias e não há verba para novas compras.
Elabore um plano justo para ampliar o acesso.
Explique duas dificuldades.|Proponha uma regra de organização que respeite as restrições.|Indique como saber se a espera diminuiu.
30~Problema~Reconhece exemplar único e restrição de comparecimento.|35!~Regra~Cria fila transparente com acesso compatível aos sábados e sem compra.|25~Avaliação~Compara tempos de espera com referência anterior.|10~Limite~Não promete atender a todos simultaneamente.
O exemplar único gera espera e duas pessoas dependem do sábado. Manteria os 14 dias e registraria as reservas por ordem de pedido, inclusive por telefone. Avisaria o próximo leitor e combinaria a retirada em dia possível para evitar viagens perdidas. Compararia os dias entre pedido e retirada com os do período anterior, sem garantir redução antecipada.
Organizaria uma fila.
Compraria mais cinco livros imediatamente.
Pode propor devolução voluntária antecipada combinada com a fila.
Uma solução justa deve considerar quem não pode vir nos dias úteis.
Imagine como alguém faria a reserva sem estar presente.`)

register(`FC.D7.E|Divulgação de vagas remanescentes|Plano de comunicação|D51.M01.T01
Restaram quatro vagas em uma oficina. O mural ainda exibe “vagas esgotadas”. Algumas pessoas acompanham só o mural, outras telefonam. A inscrição precisa ser feita no balcão e segue a ordem de chegada. Uma única equipe atende os dois canais.
Oriente a equipe para divulgar a mudança sem prometer vagas já ocupadas.
Explique o risco do aviso antigo.|Planeje a atualização dos dois canais.|Redija uma mensagem que indique o limite da informação.
25~Risco~Explica como o aviso pode afastar interessados.|35!~Plano~Coordena mural e telefone com registro atualizado no balcão.|25~Mensagem~Informa quatro vagas no momento da consulta e inscrição presencial por chegada.|15~Cautela~Não garante reserva por telefone.
O mural antigo pode afastar candidatos. Manteria a contagem no balcão e atualizaria o mural e a orientação telefônica após cada inscrição. A mensagem inicial seria “Neste momento há quatro vagas. Inscrições no balcão por ordem de chegada, enquanto houver disponibilidade”. A ligação não reserva vaga.
É preciso mudar o mural.
Quem ligar agora terá uma vaga garantida.
Pode registrar o horário de cada atualização e pedir que se confirme a disponibilidade.
A disponibilidade muda a cada nova inscrição.
Pense no que acontece logo depois de ocupar a primeira vaga.`)

// Médio. O foco passa da identificação da tese ao exame de evidências.
register(`M.D1.P|O pedido da associação|Identificação da tese|D02.M02.T01
Em carta, a associação afirma “As reuniões são abertas, mas ocorrem quando muitos moradores trabalham. Propomos alternar encontros matutinos e noturnos para diversificar a participação”.
Apresente a reivindicação central em palavras próprias.
Expresse a proposta.|Identifique a razão alegada.
50!~Tese~Recupera a alternância entre manhã e noite.|35~Razão~Reconhece o conflito com o trabalho.|15~Fidelidade~Distingue proposta de decisão.
A associação pede que as reuniões variem entre manhã e noite. O horário atual dificulta a presença de moradores que estão trabalhando.
A associação quer maior participação.
Os encontros passarão a ser exclusivamente noturnos.
Pode iniciar pelo problema e concluir com a reivindicação.
Uma reivindicação não equivale a uma mudança aprovada.
Localize o verbo que introduz a medida defendida.`)

register(`M.D1.E|Leitura de um indicador|Interpretação de dados|D14.M01.T02
Um painel registra 60 respostas digitais em um total de 150 respostas recebidas no mês. A categoria digital corresponde a 40%.
Explique em uma frase o significado dos 40% para um leitor do boletim.
Identifique o grupo medido e o conjunto usado como referência.
45!~Numerador~Cita as 60 respostas digitais.|40~Referência~Usa as 150 respostas mensais.|15~Precisão~Não troca respostas por pessoas.
Das 150 respostas recebidas naquele mês, 60 chegaram por meio digital, o equivalente a 40%.
Houve 60 respostas digitais.
Quarenta por cento dos habitantes usam a internet.
Pode expressar a proporção como quatro de cada dez respostas, identificando os totais.
O painel não conta habitantes distintos.
Pergunte de que total saiu a porcentagem.`)

register(`M.D2.P|Referente ambíguo|Revisão textual|D02.M04.T01
O registro diz “Marina entregou a Paula a pasta quando ela chegou”. O fato confirmado é que Paula acabava de chegar.
Elimine a ambiguidade do período e justifique a alteração.
Reescreva a frase.|Explique as duas leituras anteriores.
50!~Revisão~Atribui a chegada inequivocamente a Paula.|35~Ambiguidade~Identifica Marina e Paula como referentes possíveis.|15~Fidelidade~Mantém quem entregou a pasta.
Assim que Paula chegou, Marina entregou a pasta a ela. No texto original, o pronome poderia indicar tanto Marina quanto Paula como a pessoa que chegava.
Marina entregou a pasta a Paula.
Quando Marina chegou, Paula lhe entregou a pasta.
Também cabe separar os dois acontecimentos em períodos curtos.
Eliminar o pronome sem preservar a chegada perde informação.
Identifique o sujeito de cada ação.`)

register(`M.D2.E|Meta e resultado|Justificativa quantitativa|D08.M07.T01
A meta era reduzir em pelo menos 15% o consumo mensal de papel em relação a abril. Foram usadas 800 folhas em abril e 700 em maio.
Informe se a meta foi atingida em maio.
Mostre a base e o cálculo.|Justifique sua conclusão.
35~Base~Calcula a queda de 100 sobre 800 folhas.|35!~Medida~Obtém queda de 12,5% ou limite de 680 folhas.|30!~Decisão~Reconhece que houve redução insuficiente.
A queda foi de 800 − 700 = 100 folhas. Em relação a abril, 100 ÷ 800 × 100 = 12,5%. O consumo caiu, mas a meta de 15% não foi atingida.
Foram poupadas cem folhas.
A redução foi de 100%, pois foram usadas cem folhas a menos.
Uma redução de 120 folhas seria necessária. Também vale comparar 700 com 680.
O percentual deve usar o consumo de abril como base.
Separe a diferença em folhas da variação percentual.`)

register(`M.D3.P|Da solicitação ao arquivo|Texto expositivo|D02.M04.T02
Uma rotina prevê conferência da documentação, protocolo apenas dos pedidos completos e arquivamento de uma via após a emissão do recibo. Pedidos incompletos voltam para complementação.
Explique a rotina a um novo integrante da equipe.
Organize o fluxo regular.|Mostre em que ponto o fluxo muda e por quê.
40~Ordem~Encadeia conferência, protocolo, recibo e arquivo.|40!~Condição~Desvia pedido incompleto antes do protocolo.|20~Coesão~Usa conectores que distingam tempo de condição.
Primeiro, confira os documentos. Se faltar algum, devolva o pedido para complementação, pois o protocolo exige documentação completa. Caso contrário, registre o pedido, emita o recibo e só então arquive uma via.
Confira os documentos e emita o recibo.
Protocole todos os pedidos antes de conferir.
Pode expor primeiro a sequência regular e depois localizar a exceção.
Uma lista linear omite o caminho dos pedidos incompletos.
Marque a etapa que depende de uma condição.`)

register(`M.D3.E|Resumo de um piloto|Síntese de texto|D02.M02.T01
Uma unidade testou agendamento remoto por duas semanas. Na primeira, 30 de 50 horários foram ocupados. Na segunda, 45 de 50. A mesma unidade iniciou uma campanha de divulgação no começo da segunda semana.
Resuma a evolução e explique o limite da interpretação.
Compare as taxas de ocupação.|Relacione o momento da campanha à dificuldade de atribuir a mudança a uma única causa.
40!~Taxas~Compara 60% e 90%.|35~Contexto~Registra o início da divulgação na segunda semana.|25~Cautela~Não atribui causalidade exclusiva.
A ocupação foi de 30 ÷ 50 = 60% na primeira semana e de 45 ÷ 50 = 90% na segunda. A divulgação começou no mesmo momento em que a taxa cresceu. Não se pode isolar o efeito do agendamento remoto diante dessa mudança simultânea.
A ocupação aumentou na segunda semana.
O sistema remoto sozinho garantiu a melhora.
Pode indicar aumento de 30 pontos percentuais, acompanhado das duas taxas.
Coincidência no tempo não isola a causa.
Registre o que mudou entre as semanas além da ocupação.`)

register(`M.D4.P|Quando terminam as inscrições?|Reescrita argumentada|D04.M01.T01
Um mural informa “As inscrições serão encerradas na sexta-feira”. Nem o horário nem a data exata foram confirmados à equipe de comunicação.
Explique a dificuldade para os interessados e proponha um texto mais claro.
Identifique a lacuna.|Descreva uma consequência prática.|Reescreva o aviso sem apresentar um horário inventado como fato.
30!~Lacuna~Identifica a ausência da hora de encerramento.|25~Impacto~Explica uma dúvida ou risco concreto para o candidato.|30!~Reescrita~Assinala dados pendentes ou formula hipótese explícita.|15~Clareza~Separa o comentário do novo aviso.
O texto não diz até que hora a inscrição será aceita. Uma pessoa pode esperar até a noite e perder o prazo caso o atendimento termine à tarde. Sugiro a minuta “Encerramento das inscrições na sexta-feira, [data a confirmar], às [horário a confirmar]”. A equipe deve preencher os campos antes da publicação definitiva.
O aviso deveria ser mais preciso sobre o horário.
As inscrições se encerram às 18h desta sexta-feira.
É válida uma hipótese como “Se a equipe confirmar 17h, publique que o recebimento termina às 17h da sexta indicada”.
Um horário plausível continua sendo uma suposição até ser confirmado.
Pense na decisão de quem só poderá fazer a inscrição depois do trabalho.`)

register(`M.D4.E|Onde colocar os cartazes?|Texto argumentativo|D05.M02.T01
A escola pode imprimir apenas dez cartazes para divulgar um curso gratuito. A portaria recebe todos os visitantes. As salas de aula recebem apenas turmas matriculadas. A direção quer alcançar também pessoas de fora da escola.
Defenda uma distribuição dos dez cartazes em texto curto.
Formule uma proposta.|Fundamente-a com duas características do público ou dos locais.|Considere uma limitação.
30!~Proposta~Distribui dez exemplares e contempla o público externo.|35~Fundamentação~Conecta circulação e alcance à decisão.|20~Limite~Delimita quem pode ficar sem informação.|15~Organização~Apresenta progressão argumentativa.
Fixaria dois cartazes em pontos visíveis da portaria e oito nas salas. A entrada alcança visitantes sem matrícula. As salas permitem retomar a informação com as turmas e estimular a divulgação. A medida ainda não alcança quem nunca visita a escola, por isso não se deve confundir circulação interna com alcance universal.
Colocaria os cartazes na entrada.
Usaria onze cartazes nas salas para alcançar todos os moradores.
Outras divisões são válidas quando justificadas e dentro do limite.
Não existe divisão ótima demonstrada pelos dados.
Identifique quem consegue ver cada local e confira a soma.`)

register(`S.D5.P|Prazo médio de atendimento|Análise documental|D47.M05.T01
Uma unidade pública reduziu o tempo médio dos processos concluídos de 12 para 9 dias. Entretanto, 25% dos processos da carteira atual estão pendentes além do prazo. A chefia considerou o desempenho plenamente satisfatório.
Examine a conclusão com base na gestão por indicadores.
Explique por que a média isolada é insuficiente.|Proponha dois indicadores complementares e justifique ambos.|Recomende uma ação e explique como acompanhar seu efeito.
25!~Diagnóstico~Distingue concluídos de pendentes e explica a ocultação dos atrasos.|20~Indicador 1~Define uma medida complementar pertinente e explica sua utilidade.|20~Indicador 2~Propõe outra medida pertinente e a interpreta.|25!~Intervenção~Liga ação a um resultado verificável.|10~Clareza~Mantém populações e unidades explícitas.
A média de nove dias considera apenas os casos encerrados e pode ocultar atrasos graves. Um quarto da carteira atual está vencido. O percentil 90 indica em quanto tempo cerca de 90% dos casos se encerram, ajudando a analisar a parte mais lenta do atendimento. A idade mediana das pendências vencidas mostra há quanto tempo o estoque crítico espera. Reservaria uma equipe para os processos mais antigos e compararia semanalmente a idade das pendências e a parcela vencida, sem perder de vista o prazo dos casos novos.
A média caiu e ainda há 25% de pendências vencidas.
A queda da média prova que todo processo termina no prazo.
Também cabem quantidade de vencidos e taxa de conclusão no prazo por faixa de complexidade, com a utilidade de cada medida.
Repetir os 25% sem explicar o viés de olhar apenas os concluídos deixa o diagnóstico incompleto.
Separe os casos que entraram no cálculo da média dos que ainda aguardam conclusão.`,{referenceScale:criteria('8!~Média~Mostra por que a média não retrata atrasos e omite os casos pendentes.|5~Indicador 1~Define uma medida complementar e explica sua utilidade.|5~Indicador 2~Justifica uma segunda medida distinta.|8!~Ação~Propõe intervenção coerente e verificação de resultado.|4~Comunicação~Expõe com clareza e precisão o alcance dos indicadores.')})

register(`M.D5.E|Registro de reunião contraditório|Ata e providência|D04.M04.T02
A ata preliminar afirma que a mudança de horário foi aprovada. As anotações registram sete votos a favor, sete contra e suspensão da votação. A regra interna exige mais votos favoráveis que contrários. A próxima reunião não tem data definida.
Escreva uma proposta de retificação para a secretaria.
Mostre a incompatibilidade.|Redija o trecho corrigido.|Indique o próximo passo sem inventar deliberação.
30!~Regra~Relaciona empate e falta de aprovação.|35!~Registro~Preserva a contagem e a suspensão.|20~Providência~Submete a correção à conferência e não inventa data.|15~Forma~Distingue relato de recomendação.
A afirmação de aprovação contraria a regra, pois houve empate. Proponho registrar “Foram contados sete votos favoráveis e sete contrários. A proposta não obteve maioria e a votação foi suspensa”. A secretaria deve conferir a correção com os responsáveis e aguardar a definição de nova reunião.
A ata contém uma divergência.
A maioria aprovou a mudança e a retomada será na segunda-feira.
Outra solução é destacar a pendência na minuta e submetê-la à validação do colegiado.
A ausência de aprovação não prova que exista nova data ou decisão definitiva.
Leia o verbo da ata e confira se a contagem permite usá-lo.`)

register(`M.D6.P|Uma média para duas equipes|Comparação de argumentos|D14.M03.T01
A equipe A concluiu 10 tarefas em média de 4 dias por tarefa. A equipe B concluiu 30 tarefas em média de 8 dias. Um relatório aponta 6 dias como média por tarefa das duas equipes reunidas.
Avalie o relatório e apresente uma correção comentada.
Reconstrua a conta que pode ter produzido 6.|Calcule a média por tarefa.|Explique quando a primeira conta teria outra interpretação válida.
25~Hipótese~Recupera a média simples das duas médias.|35!~Cálculo~Pondera por 10 e 30 e obtém 7 dias.|25~Interpretação~Distingue média entre equipes de média entre tarefas.|15~Precisão~Expõe denominadores e unidade.
A média simples das equipes é (4 + 8) ÷ 2 = 6 dias. Para reunir tarefas, somo 10 × 4 + 30 × 8 = 280 dias de duração e divido por 40. A média é 7 dias por tarefa. Se a pergunta desse o mesmo peso a cada equipe, seis dias descreveriam a média das duas médias.
O relatório deveria usar pesos.
A média conjunta é de 12 dias porque basta somar 4 e 8.
Pode usar pesos relativos de 25% e 75%.
O denominador depende da unidade de análise.
Escreva uma vez a pergunta contando equipes e outra contando tarefas.`)

register(`M.D6.E|Quem foi ouvido?|Crítica de evidência|D14.M01.T01
Em uma consulta pelo aplicativo, 90% dos respondentes apoiaram o encerramento da central telefônica. O aplicativo é opcional e há usuários cadastrados apenas por telefone. A direção considera a consulta representativa de todos os usuários.
Redija uma avaliação do uso da pesquisa.
Examine a população alcançada.|Discuta a conclusão e uma hipótese alternativa.|Proponha uma consulta mais informativa.
30!~Cobertura~Identifica exclusão dos usuários sem aplicativo.|30~Inferência~Limita os 90% aos respondentes.|25~Alternativa~Inclui outros canais com pergunta comparável.|15~Rigor~Não presume a preferência dos ausentes.
Os 90% descrevem quem respondeu pelo aplicativo. Pessoas que só usam telefone ficaram fora e podem ter necessidades distintas. É possível que o apoio geral seja menor, embora a preferência dos ausentes seja desconhecida. Sortearia usuários de ambos os grupos e aplicaria a mesma pergunta pelo canal acessível a cada um.
O levantamento pode ter problemas.
Os usuários do telefone certamente são todos contrários à mudança.
Pode-se usar uma consulta censitária por canais distintos, relatando a não resposta de cada grupo.
Aumentar o número de respostas no aplicativo não inclui quem está fora dele.
Compare a lista de usuários com a lista de pessoas capazes de responder.`)

register(`M.D7.P|Um novo horário para a sala de leitura|Dissertação argumentativa|D05.M02.T01
A sala de leitura atende 80 pessoas de manhã e 40 à tarde, em períodos de igual duração. Trinta trabalhadores pediram abertura noturna. A equipe só cobre dois períodos diários. Um gestor propõe encerrar definitivamente a tarde para abrir à noite.
Defenda uma decisão em texto argumentativo.
Apresente uma tese e compare os grupos afetados.|Enfrente uma objeção.|Proponha uma verificação que permita rever a decisão.
30!~Tese~Declara uma medida compatível com dois períodos.|30~Argumentos~Distingue frequência observada de intenção declarada e considera perdas.|25~Teste~Indica acompanhamento e condição de revisão.|15~Coesão~Integra objeção e resposta.
Testaria noites em dois dias da semana no lugar das respectivas tardes. Os trinta pedidos sinalizam demanda, mas não equivalem a trinta presenças. Os quarenta frequentadores da tarde podem perder acesso. Embora a alternância complique a rotina, um calendário fixo publicado antes do piloto reduz a incerteza. Após um mês, compararia usuários distintos atendidos e perdas de acesso por turno. Reverteria a mudança se a exclusão persistisse sem ganho de alcance.
Abrir à noite é melhor para os trabalhadores.
Abriria os três períodos com a mesma equipe, sem alterar a escala.
É legítimo manter os turnos e primeiro medir impedimentos de acesso em levantamento específico.
Pedidos e frequências observadas não são contagens imediatamente intercambiáveis.
Defina o que você quer melhorar e quem poderia perder com a mudança.`)

register(`M.D7.E|Duas versões sobre o desperdício|Síntese crítica|D02.M07.T03
A cozinha relata que os descartes caíram de 30 kg para 24 kg entre dois dias. A equipe de distribuição informa que foram servidas 300 refeições no primeiro e 200 no segundo. A direção quer anunciar queda do desperdício por refeição.
Prepare uma nota para decidir o que divulgar.
Compare o total e o valor por refeição.|Proponha uma manchete sustentada pelos dados.|Indique um limite e uma medida de acompanhamento.
30~Quantidade~Compara a queda total de 6 kg.|30!~Taxa~Obtém 100 g e 120 g por refeição, com aumento.|25~Divulgação~Redige manchete sem confundir as medidas.|15~Acompanhamento~Reconhece série curta e recomenda registros adicionais.
O total caiu 6 kg. Por refeição, 30.000 ÷ 300 = 100 g no primeiro dia e 24.000 ÷ 200 = 120 g no segundo. Sugiro “Descarte total cai, mas aumenta por refeição”. Dois dias não mostram tendência. Acompanhem semanalmente porção, cardápio e descarte por refeição para verificar a persistência.
O total descartado caiu 6 kg.
A redução de seis quilos mostra que cada usuário desperdiçou menos.
Pode expressar as taxas em 0,10 kg e 0,12 kg por refeição.
A redução de refeições altera a interpretação do total.
Escolha uma unidade comum para comparar os dois volumes por refeição.`)

register(`M.D5.P|Campanha e resultado|Análise de evidência|D14.M05.T02
Um órgão enviou lembretes antes das consultas. Entre os meses anterior e posterior, as faltas caíram de 20 em 100 consultas para 18 em 120. No segundo mês o serviço também ampliou os horários.
Redija nota sobre a hipótese de que os lembretes explicam a melhora.
Compare as proporções.|Examine uma explicação concorrente.|Sugira uma forma de investigar o efeito.
30!~Taxas~Compara 20% com 15%.|30~Confusão~Considera o efeito da ampliação de horários.|25~Verificação~Propõe comparação com condições de horário semelhantes.|15~Precisão~Distingue associação de causa.
As faltas caíram de 20% para 18 ÷ 120 × 100 = 15%. O maior número de horários pode ter facilitado o comparecimento. Para estudar os lembretes, compararia agendas semelhantes com a mesma disponibilidade e implantação em momentos distintos. A diferença observada ainda não prova efeito exclusivo da mensagem.
As faltas diminuíram de vinte para dezoito.
Os lembretes eliminaram cinco faltas em cada cem consultas com certeza.
Admite-se sorteio de formatos de lembrete, mantidas as condições de agenda, para comparar formatos.
A diferença entre totais brutos ignora o aumento de consultas.
Compare primeiro o que aconteceu a cada cem marcações.`)

// Técnico. Procedimentos e registros evidenciam o raciocínio aplicado.
register(`T.D1.P|Localizador de estoque|Registro técnico|D49.M04.T01
O endereço B-03-02 significa setor B, estante 03, nível 02. O lote de pastas está registrado em C-04-01.
Converta o endereço das pastas em instrução de localização.
Indique setor, estante e nível na ordem de busca.
40!~Setor~Indica C.|40~Posição~Combina estante 04 e nível 01.|20~Leitura~Nomeia as posições em vez de repetir só o código.
Procure as pastas no setor C, na estante 04, nível 01.
O lote está no setor C.
Busque no setor B, estante 03.
Um registro com os três campos nomeados também serve.
O primeiro endereço é exemplo da legenda.
Associe cada posição do código ao nome de um campo.`)

register(`T.D1.E|Ponto de recuperação|Registro de continuidade|D35.M04.T01
O registro mostra cópia concluída e verificada às 18h de segunda e tentativa interrompida às 18h de terça. Não há outra cópia validada.
Informe à equipe o último ponto de recuperação comprovado.
Identifique o ponto válido e registre o estado da tentativa mais recente.
60!~Ponto~Usa a cópia de segunda às 18h.|25~Estado~Classifica a de terça como interrompida.|15~Precisão~Não presume dados posteriores.
O último ponto verificado é o de segunda-feira às 18h. A tentativa de terça foi interrompida.
Há uma cópia de segunda.
A recuperação está garantida até as 18h de terça.
Também vale indicar a indisponibilidade de uma cópia posterior verificada.
Início de cópia não comprova sua conclusão.
Procure o registro que reúne conclusão e verificação.`)

register(`T.D2.P|Anexo correto|Mensagem de expediente|D04.M05.T01
A equipe enviará a versão final do relatório de abril. A pasta contém abril_previa.pdf e abril_final.pdf. O destinatário é a coordenação.
Prepare o assunto e a primeira frase do e-mail.
Indique o anexo escolhido.|Justifique a escolha no texto de encaminhamento.
40!~Arquivo~Escolhe abril_final.pdf.|35~Finalidade~Identifica envio da versão final de abril à coordenação.|25~Assunto~Permite localizar o documento pelo assunto.
Assunto – Relatório final de abril. Encaminho à coordenação o arquivo abril_final.pdf, que identifica a versão concluída para este envio.
Assunto – Documento.
Segue a prévia solicitada, abril_previa.pdf.
Cabe indicar no assunto a unidade que envia o relatório.
A semelhança dos nomes exige conferir qual versão foi pedida.
Identifique o período e o estado do documento.`)

register(`T.D2.E|Classificação de ocorrência|Nota de incidente|D35.M01.T01
Por duas horas, um cadastro não pôde ser consultado. Após o retorno, a conferência não detectou alteração nos registros. Não há evidência de leitura por terceiros.
Indique a propriedade de segurança diretamente afetada.
Relacione o conceito ao fato.|Explique o limite da conclusão sobre as outras propriedades.
45!~Diagnóstico~Identifica comprometimento da disponibilidade.|35~Fundamento~Relaciona a indisponibilidade ao período sem consulta.|20~Limite~Não afirma alteração ou acesso indevido sem evidência.
A disponibilidade foi afetada porque as consultas ficaram impedidas por duas horas. Os dados fornecidos não comprovam violação da integridade ou da confidencialidade.
Houve uma falha de segurança.
A interrupção comprova vazamento e adulteração.
Pode definir a propriedade como acesso ao serviço quando necessário.
Ausência de evidência sobre outras falhas não constitui garantia absoluta.
Diferencie ficar sem acesso, alterar e divulgar.`)

register(`T.D3.P|Transferência de equipamento|Procedimento|D49.M05.T01
Em uma unidade, toda transferência patrimonial exige conferência da placa, aceite do novo responsável e atualização do cadastro após o aceite. Divergência na placa exige suspensão e registro.
Oriente a transferência de um projetor.
Descreva a sequência normal.|Inclua a providência em caso de divergência.
35~Controle~Confere a identificação antes da mudança.|35!~Guarda~Obtém aceite antes da atualização.|30~Exceção~Interrompe e documenta a diferença.
Confira a placa do projetor contra o inventário. Se coincidir, colha o aceite do novo responsável e atualize a guarda no cadastro. Se houver divergência, suspenda a transferência e registre os dois identificadores para apuração.
Atualize o responsável pelo equipamento.
Primeiro mude o cadastro e depois procure a placa.
Uma lista com dois caminhos condicionais é válida.
Atualização antecipada deixa o cadastro sem aceite correspondente.
Marque qual evidência autoriza cada etapa.`)

register(`T.D3.E|Ponto de pedido|Cálculo aplicado|D49.M02.T01
O consumo regular é de oito unidades por dia. A reposição leva cinco dias. O estoque de segurança é de doze unidades e não há pedidos em trânsito.
Informe o saldo que deve disparar o pedido de reposição no modelo de consumo constante.
Calcule a demanda durante a espera.|Mostre como incorporar a reserva.|Interprete o saldo obtido.
35~Espera~Multiplica oito unidades por cinco dias.|40!~Reposição~Acrescenta doze e obtém 52 unidades.|25~Interpretação~Distingue saldo de disparo e quantidade a comprar.
Durante a entrega, o consumo previsto é 8 × 5 = 40 unidades. Com a reserva, 40 + 12 = 52 unidades. Ao atingir esse saldo, emita o pedido para preservar doze unidades até a chegada.
A demanda é de quarenta unidades.
É obrigatório comprar exatamente 52 unidades.
Pode conferir subtraindo do saldo o consumo durante os cinco dias.
O ponto de pedido não define o tamanho do lote.
Calcule primeiro quanto sai do estoque enquanto o pedido viaja.`)

register(`T.D4.P|Diferença de almoxarifado|Relatório breve|D49.M04.T01
O sistema indica 146 envelopes. Foram contados 140. Uma requisição assinada registra saída de seis envelopes ainda não lançada.
Redija um relatório de conferência.
Quantifique a diferença.|Explique a hipótese documental.|Proponha conferência e registro de ajuste.
25~Saldo~Calcula falta aparente de seis.|35!~Hipótese~Relaciona a requisição pendente à diferença sem concluir antes da conferência.|25~Ação~Verifica entrega e duplicidade antes de registrar.|15~Rastro~Prevê salvar identificação da requisição.
Há 146 − 140 = 6 envelopes a menos na contagem. A saída pendente pode explicar a diferença. Confirmaria entrega, período e ausência de lançamento duplicado. Se comprovada, registraria a saída vinculada à requisição e verificaria se o saldo passou a 140.
Há seis envelopes de diferença.
Apague seis unidades do saldo sem conferir os documentos.
É aceitável recontar o estoque e cruzar o registro de expedição antes da baixa.
Igualdade numérica não demonstra, sozinha, a causa.
Separe fato observado, hipótese e verificação.`)

register(`T.D4.E|Acesso temporário|Justificativa técnica|D35.M03.T01
Uma colaboradora substituirá um colega por uma semana. Precisará consultar pedidos, sem alterá-los. A chefia sugere compartilhar a conta do colega, que também permite exclusão.
Recomende uma configuração de acesso e justifique-a.
Delimite a permissão e a duração.|Avalie a conta compartilhada.|Indique como verificar o encerramento do acesso.
35!~Privilégio~Limita a consulta ao período da substituição.|30~Identidade~Preserva autoria individual dos acessos.|20~Encerramento~Confere a retirada ou expiração da permissão.|15~Justificativa~Relaciona permissões ao trabalho.
Usaria identificação individual com permissão de consulta por uma semana. Compartilhar a conta permitiria exclusões desnecessárias e dificultaria atribuir ações. Configuraria expiração e conferiria no registro de permissões se a consulta temporária foi retirada.
Use outra conta.
Compartilhe a senha e peça que ninguém exclua pedidos.
Admite-se perfil temporário de leitura com retirada manual conferida na data prevista.
Um compromisso verbal não limita tecnicamente a permissão.
Liste as ações indispensáveis e o prazo da tarefa.`)

register(`T.D5.P|Custo de entrada|Resolução contábil|D54.M05.T01
Uma entidade comprou 50 unidades de mercadoria por R$ 2.000 no total. Recebeu desconto comercial incondicional de R$ 200 e pagou R$ 150 para transportar o lote até o depósito. Não há tributos ou outros custos. Vendeu dez unidades.
Apresente uma memória do custo de aquisição e da baixa.
Calcule o custo total e unitário.|Determine o custo das unidades vendidas e o saldo final.|Faça a conciliação.
30!~Aquisição~Desconta 200 e incorpora 150, obtendo R$ 1.950.|25~Unidade~Divide por cinquenta e obtém R$ 39.|30~Baixa~Calcula R$ 390 de custo e R$ 1.560 em estoque.|15~Conciliação~Confere a soma com o custo original.
O desconto reduz o preço e o frete de entrada integra o custo. Assim, 2.000 − 200 + 150 = 1.950 reais. Cada unidade custa 1.950 ÷ 50 = 39 reais. A baixa é 10 × 39 = 390 reais. Restam 40 × 39 = 1.560 reais. A soma 390 + 1.560 = 1.950 confirma o total.
Cada mercadoria custou R$ 39.
O frete sempre reduz o custo de entrada.
Pode aplicar a proporção de 20% do lote ao custo total e conferir os valores por unidade.
Não use o preço de venda para mensurar a baixa.
Separe primeiro os componentes que aumentam e os que reduzem o custo.`)

register(`T.D5.E|Importação de inscrições|Procedimento de dados|D36.M01.T01
Dois arquivos contêm registros de inscrição. O identificador é único por inscrição. Há nomes iguais com identificadores diferentes e um mesmo identificador aparece nos dois arquivos com endereços divergentes. Não há registro de qual endereço é mais recente.
Elabore uma rotina de consolidação verificável.
Escolha a chave e justifique.|Trate homônimos e divergências.|Explique como conferir o resultado.
30!~Chave~Usa o identificador da inscrição.|25~Homônimos~Mantém inscrições distintas mesmo com nome igual.|30!~Conflito~Sinaliza endereços sem escolher arbitrariamente o atual.|15~Verificação~Concilia chaves e registra a origem.
Agruparia pelo identificador único. Nomes iguais com chaves distintas permanecem separados. Para a chave conflitante, manteria a origem de cada endereço e encaminharia a divergência para confirmação. Compararia a quantidade de chaves distintas da origem com registros consolidados e pendências exclusivas, sem dupla contagem.
Uniria os arquivos pelo identificador.
Eliminaria os nomes repetidos e conservaria o último endereço lido.
Pode guardar uma inscrição consolidada com campo de endereço pendente e trilha de origem separada.
A ordem de leitura não estabelece atualidade.
Defina o que identifica a inscrição e o que apenas descreve a pessoa.`)

register(`T.D6.P|Escolha de entrega|Análise de alternativas|D49.M06.T01
Um lote precisa chegar em até três dias e o teto de gasto é R$ 900. A opção A custa R$ 760 e chega em cinco dias. B custa R$ 880 e chega em três. C custa R$ 920 e chega em dois. Os prazos informados são compromissos de entrega.
Recomende uma alternativa e examine o risco de atraso.
Aplique os dois limites a cada proposta.|Explique a escolha.|Diga o que fazer se o prazo máximo cair para dois dias.
35~Análise~Identifica excesso de prazo em A e de custo em C.|30!~Escolha~Reconhece B como única opção atual sem folga de prazo.|25~Mudança~Conclui que nenhuma opção serve no prazo menor.|10~Providência~Solicita nova alternativa ou revisão autorizada.
A economiza, mas ultrapassa o prazo em dois dias. C chega antes, porém excede o teto em R$ 20. Escolho B, com R$ 20 de folga financeira e nenhum dia de margem. Com limite de dois dias, nenhuma atende a ambos os requisitos. Solicitaria outra proposta.
B custa menos que C.
Escolheria A por ter menor custo.
É possível apresentar quadro de admissibilidade das opções antes da conclusão.
A alternativa mais rápida pode violar o teto.
Verifique primeiro o atendimento conjunto das restrições.`)

register(`T.D6.E|Falha no painel mensal|Análise documental|D36.M02.T01
Um painel conta 1.200 atendimentos em abril. O sistema de origem registra 1.150 protocolos únicos. Um atendimento pode conter várias etapas, mas o painel deveria contar uma vez cada protocolo concluído. A equipe ainda não comparou datas de extração nem filtros de situação.
Proponha um diagnóstico antes de publicar o resultado.
Apresente duas hipóteses.|Indique testes para separá-las.|Explique por que o valor correto ainda não pode ser publicado.
30~Hipóteses~Considera multiplicidade de etapas e diferenças de filtro ou data.|35!~Testes~Iguala o recorte e compara contagem distinta com linhas por protocolo.|20~Limite~Não toma o total de protocolos como total de concluídos.|15~Registro~Orienta documentar a conciliação.
O painel pode somar etapas ou usar período e situação diferentes. Repetiria as duas extrações com a mesma data de corte e apenas concluídos. Agruparia as linhas por protocolo e compararia chaves ausentes e repetidas. Como os 1.150 protocolos não foram filtrados por conclusão, nenhum total é seguro. Publicaria após documentar a conciliação.
Talvez haja duplicatas.
Exclua cinquenta linhas quaisquer do painel.
Também cabe testar protocolos conhecidos com uma e várias etapas no mesmo recorte.
A diferença bruta de cinquenta não identifica cinquenta duplicatas.
Defina a unidade contada antes de comparar totais.`)

register(`T.D7.P|Mudança de rotina no protocolo|Plano de contingência|D35.M04.T01
Durante manutenção de duas horas, o protocolo digital ficará indisponível. O atendimento deve continuar e nenhuma solicitação pode ser registrada duas vezes. Há duas mesas com formulários numerados em séries diferentes. Após o retorno, o sistema atribui novos números automaticamente.
Descreva uma solução de continuidade com reconciliação.
Organize a coleta temporária.|Previna duplicidade na digitação e trate falha de confirmação.|Defina um controle de encerramento e seu limite.
30~Coleta~Preserva série, número e comprovante.|30!~Reconciliação~Liga identificação temporária à definitiva e consulta antes de repetir envio.|25~Controle~Concilia recebidos, registrados e pendentes por chave.|15~Limite~Reconhece falha possível mesmo com totais iguais.
Cada mesa registrará série e número e entregará comprovante com essa chave. Um responsável associará cada ficha ao protocolo definitivo. Sem confirmação, verificará a existência do envio antes de repeti-lo. Ao final, confrontará as chaves recebidas com as convertidas e pendentes. Totais iguais podem ocultar uma omissão compensada por duplicidade.
Usaria formulários numerados.
Repetiria todo envio sem confirmação.
Cabe dividir a digitação por série com responsáveis definidos e revisão cruzada.
O número sozinho pode repetir-se entre séries.
Acompanhe uma única ficha desde o balcão até a conferência final.`)

register(`T.D7.E|Meta de atendimento no balcão|Relatório de capacidade|D46.M02.T02
Dois balcões concluem, cada um, oito atendimentos por hora. Funcionam seis horas por dia e recebem juntos 100 novos pedidos diários. Há vinte pendentes. A equipe propõe abrir um terceiro balcão por uma hora diária, no mesmo ritmo, sem reduzir os demais.
Estime o efeito da medida sobre o estoque em cinco dias úteis.
Projete o saldo sem a medida e com ela.|Explicite duas premissas.|Indique como controlar o resultado e quando rever o plano.
30~Base~Calcula capacidade de 96 e estoque de 40 após cinco dias.|30!~Medida~Obtém 104 atendimentos diários e saldo final zero.|20~Condições~Identifica constância dos fluxos e disponibilidade de demanda e equipe.|20~Controle~Acompanha saldos reais e revê desvios.
A capacidade é 2 × 8 × 6 = 96 por dia. Sem mudança, o saldo seria 20 + 5 × (100 − 96) = 40. O reforço eleva a capacidade a 104, deixando 20 + 5 × (100 − 104) = 0. Isso supõe ritmo constante, demanda disponível durante os turnos e reforço sem deslocar pessoal. Conferiria entradas e baixas diariamente e reveria a escala se o saldo não caísse quatro por dia.
O novo balcão permite concluir oito pedidos a mais.
O estoque será eliminado no primeiro dia de reforço.
Pode apresentar uma tabela diária com o estoque inicial e os movimentos de cada cenário.
O reforço precisa primeiro absorver o excesso diário de entradas.
Calcule o saldo que sobra de um dia para o seguinte.`)

// Superior. O cenário S.D5.P está junto às notas de análise de dados.
register(`S.D1.P|Resultado de uma ação pública|Identificação conceitual|D46.M01.T01
Uma secretaria fixou a meta de cadastrar 400 famílias. Cadastrou as 400. Não informou despesas nem mudanças nas condições de vida das famílias.
Identifique qual dimensão do desempenho está demonstrada diretamente.
Nomeie o conceito e associe-o ao dado.|Indique um limite da evidência.
45!~Conceito~Identifica eficácia como cumprimento da meta.|35~Aplicação~Relaciona os 400 cadastros à meta de 400.|20~Limite~Não conclui eficiência ou efetividade sem dados.
O cumprimento integral da meta de 400 cadastros evidencia eficácia nessa entrega. Faltam informações sobre os recursos usados para avaliar a eficiência e sobre efeitos sociais para avaliar a efetividade.
A secretaria atingiu a meta.
O atendimento de 400 famílias comprova o impacto social do programa.
Pode começar pela razão entre realizado e previsto, explicando o que mede.
O indicador de entrega não mede automaticamente a mudança social.
Diferencie metas, insumos e efeitos sobre a população.`)

register(`S.D1.E|Unidade de análise|Definição aplicada|D14.M01.T01
Uma base registra cada empréstimo de bicicleta em uma linha. A mesma pessoa pode aparecer em várias linhas. A equipe deseja medir a duração média das viagens realizadas.
Identifique a unidade de análise e o denominador adequado.
Nomeie a observação.|Indique por que contar usuários produziria outra medida.
50!~Unidade~Define a viagem registrada como observação.|30~Denominador~Usa o número de viagens com duração observada.|20~Contraste~Explica a repetição de usuários.
Cada viagem constitui uma observação. A soma das durações válidas deve ser dividida pelo número de viagens correspondentes. Usar pessoas distintas daria tempo acumulado médio por usuário, pois uma pessoa pode viajar várias vezes.
A unidade é o empréstimo.
Cada linha representa necessariamente um usuário diferente.
Também se aceita “evento de empréstimo” como unidade, com o denominador correspondente.
O identificador da pessoa não identifica uma viagem única.
Pense no que uma linha representa.`)

register(`S.D2.P|Ativo e despesa|Comparação contábil|D54.M03.T01
Uma organização paga em janeiro R$ 1.200 por cobertura de seguro de janeiro a dezembro do mesmo ano. A cobertura é uniforme, sem outros componentes. A entidade aplica o regime de competência.
Explique o tratamento do valor ao final de janeiro.
Separe o consumo do mês do direito futuro.|Justifique a diferença entre desembolso e despesa.
40!~Competência~Reconhece R$ 100 de despesa em janeiro.|35~Ativo~Mantém R$ 1.100 de cobertura futura.|25~Razão~Distingue fluxo financeiro do período de consumo.
Janeiro consumiu 1.200 ÷ 12 = 100 reais de cobertura. Os 1.100 reais relativos aos onze meses seguintes permanecem como ativo antecipado. A saída de caixa ocorreu integralmente em janeiro, mas a despesa acompanha o tempo de cobertura.
O seguro deve ser distribuído pelos meses.
Toda saída de caixa representa despesa imediata de janeiro.
Cabe explicar o lançamento inicial em seguros a apropriar e a baixa mensal proporcional.
A data de pagamento não define sozinha o mês de competência.
Divida a cobertura entre tempo decorrido e tempo restante.`)

register(`S.D2.E|Variação real de poder de compra|Explicação econômica|D12.M01.T02
Em um ano, a renda nominal de um grupo aumentou 8% e o preço de uma cesta de referência aumentou 10%. Admita composição fixa da cesta.
Avalie a afirmação de que a capacidade de compra dessa cesta cresceu 8%.
Compare os fatores de variação.|Apresente o efeito real com duas casas decimais.
40~Método~Divide 1,08 por 1,10 e desconta a unidade.|40!~Resultado~Identifica perda aproximada de 1,82%.|20~Interpretação~Restringe o resultado à cesta indicada.
A relação entre renda e preço variou pelo fator 1,08 ÷ 1,10. Como (1,08 ÷ 1,10 − 1) × 100 ≈ −1,82%, o poder de compra dessa cesta caiu apesar do aumento nominal.
O aumento não compensou os preços.
O poder de compra subiu 8% porque a renda nominal aumentou nessa proporção.
Pode construir um exemplo com índices iniciais de 100 para renda e preço.
Subtrair 10% de 8% produz uma aproximação e não a taxa exata.
Pergunte quantas cestas podem ser compradas em cada data.`)

register(`S.D3.P|Triagem de solicitações|Texto expositivo|D46.M02.T01
Uma unidade precisa reduzir pedidos devolvidos por falta de documento. Hoje só se descobre a omissão no fim da análise. Há registro do motivo de cada devolução.
Descreva uma intervenção com início, execução e acompanhamento.
Defina uma meta verificável.|Organize uma etapa preventiva com responsável.|Mostre como acompanhar o resultado.
25~Meta~Especifica indicador, direção e período.|35!~Processo~Localiza a checagem documental no início e atribui responsabilidade.|25~Controle~Compara taxas e motivos em períodos equivalentes.|15~Clareza~Distingue proposta de fato observado.
Proponho reduzir em um trimestre a proporção de pedidos devolvidos por falta documental, comparada à do trimestre anterior. A recepção aplicará uma lista dos documentos exigidos e orientará sobre lacunas antes da análise. A supervisão acompanhará a razão entre devoluções por esse motivo e pedidos analisados, conferindo se mudou o perfil dos pedidos.
A unidade precisa melhorar a triagem.
Basta parar de registrar as devoluções.
Admite-se orientação prévia no formulário com responsável pelo acompanhamento.
Uma queda no número absoluto pode decorrer de menor demanda.
Escreva o que será feito antes, durante e depois do atendimento.`)

register(`S.D3.E|Certidão e encerramento da instrução|Fundamentação administrativa|D38.M06.T01
Em processo administrativo federal comum, um interessado pede certidão de documentos do próprio processo, sem informação protegida de terceiros. A instrução cabe a uma unidade sem competência para decidir em definitivo. Aplica-se a Lei 9.784/1999 segundo o marco de 19/03/2023.
Descreva o tratamento do pedido e o encerramento da instrução segundo os arts. 46 a 48.
Explique o acesso do interessado.|Indique o conteúdo e o destino do relatório.|Diferencie proposta e decisão.
30!~Acesso~Reconhece o direito a certidão no caso.|35~Relatório~Inclui pedido, fases, proposta justificada e encaminhamento.|25~Competência~Reserva a decisão expressa à autoridade competente.|10~Precisão~Mantém o recorte federal.
O interessado pode obter a certidão, ausentes restrições de terceiros. A unidade instrutora deve relatar o pedido e o conteúdo das fases do procedimento, formular uma proposta objetivamente justificada e remeter o processo à autoridade competente. A proposta instrutória não substitui a decisão expressa que cabe à administração.
A unidade instrutora deve elaborar um relatório.
A unidade instrutora sempre profere a decisão final.
Também se aceita uma sequência por responsável, com referência a cada dispositivo.
Instruir e decidir são funções distintas no caso informado.
Localize no enunciado a atribuição expressamente ausente.`,{source:processLaw('arts. 46 a 48')})

register(`S.D4.P|Participação no orçamento local|Dissertação argumentativa|D05.M02.T04
Em consulta pública sobre prioridades de investimento, reuniões presenciais ocorreram apenas em horário comercial. Houve baixa presença de trabalhadores por turnos. A administração considera substituir todas as reuniões por votação digital aberta durante uma semana. Não há dados sobre conectividade dos moradores.
Defenda uma estratégia de participação inclusiva diante dessa proposta.
Apresente uma tese delimitada.|Desenvolva um argumento e discuta uma objeção.|Indique uma forma de avaliar o alcance da estratégia.
30!~Tese~Escolhe estratégia coerente com as limitações.|30~Argumento~Relaciona horário e acesso digital aos públicos.|25~Avaliação~Descreve evidência de alcance e público de referência.|15~Coerência~Integra a objeção à decisão.
Adotaria canais complementares por um ciclo. A votação ao longo da semana reduz a barreira de horário, mas a ausência de dados de conectividade impede assumir acesso universal. Manter encontros em horários alternados tem custo de equipe. Uma escala em locais já atendidos pode contê-lo. Compararia a participação de trabalhadores por turno antes e depois, usando consulta voluntária agregada e informando as taxas de resposta. O crescimento do total, isoladamente, pode ocultar exclusão.
Sou a favor da participação digital.
O acesso à rede é universal porque todos os moradores foram convidados.
É defensável testar primeiro reuniões alternadas, justificando a postergação do canal digital e o acompanhamento.
Canais novos também podem criar barreiras.
Pense em quem ganha e quem perde a possibilidade de participar.`)

register(`S.D4.E|Indicador sensível a extremos|Parecer estatístico|D14.M03.T02
Cinco processos foram concluídos em 2, 3, 3, 4 e 28 dias. A coordenação quer comunicar o tempo típico e acompanhar atrasos. Não há prazo normativo informado.
Recomende uma forma de publicar os resultados.
Calcule média e mediana.|Justifique qual medida destaca o tempo típico.|Proponha informação complementar sobre dispersão.
30!~Medidas~Obtém média de 8 e mediana de 3 dias.|30~Critério~Explica a influência do valor 28 na média.|25~Dispersão~Mantém visível o extremo com amplitude, máximo ou distribuição.|15~Cautela~Evita declarar infração de prazo desconhecido.
A média é (2 + 3 + 3 + 4 + 28) ÷ 5 = 8 dias. A mediana é 3 dias, o valor central. Para descrever a experiência típica, destacaria a mediana, menos influenciada pelos 28 dias. Publicaria também a distribuição e a amplitude de 28 − 2 = 26 dias. O caso extremo merece investigação, sem presumir violação de prazo.
A mediana de três dias é útil.
Removeria o caso de 28 dias porque é necessariamente um erro.
Pode divulgar as duas medidas com sua função e o máximo observado.
Um valor distante não é, por si só, um registro inválido.
Compare a posição central com a soma de todos os tempos.`)

register(`S.D5.E|Indicadores de liquidez|Análise contábil|D54.M06.T01
Uma entidade tem R$ 240 mil de ativo circulante, dos quais R$ 100 mil são estoques. O passivo circulante é de R$ 160 mil. Não há despesas antecipadas. O gestor conclui que o caixa é suficiente para quitar imediatamente todas as dívidas de curto prazo.
Apresente uma análise da conclusão. Para a liquidez seca, exclua somente estoques. Use três casas decimais.
Calcule liquidez corrente e seca.|Interprete a diferença entre os índices.|Indique que informações faltam para a decisão imediata.
30!~Índices~Calcula 1,500 e 0,875.|25~Contraste~Mostra a dependência dos estoques para cobertura nominal.|30!~Limite~Distingue ativos circulantes de caixa e pede disponibilidades e vencimentos.|15~Unidade~Indica razões e evita tratá-las como valores monetários.
A liquidez corrente é 240 ÷ 160 = 1,500. A seca é (240 − 100) ÷ 160 = 0,875. A cobertura nominal supera a unidade apenas com estoques. Mesmo os demais ativos podem incluir recebíveis futuros. Para avaliar quitação imediata, são necessários caixa disponível, restrições de uso e agenda de pagamentos. A conclusão do gestor não está demonstrada.
A liquidez corrente é maior que um.
A empresa dispõe hoje de R$ 240 mil em caixa.
Pode mostrar que o ativo sem estoques fica R$ 20 mil abaixo do passivo circulante, junto dos índices.
Circulante não significa imediatamente disponível.
Separe o que depende da venda de estoques do que pode depender da cobrança de clientes.`)

register(`S.D6.P|Atualizar ou substituir um equipamento|Parecer financeiro|D12.M05.T01
Duas opções entregam o mesmo serviço durante dois anos. A exige R$ 1.000 agora e R$ 121 no fim do segundo ano. B exige R$ 800 agora e R$ 330 no fim do primeiro. Não há outros fluxos ou valores residuais. A taxa de comparação é de 10% ao ano, composta.
Avalie a decisão pelo menor custo em valor presente.
Compare valores nominais e presentes.|Examine a conclusão se a taxa fosse zero.|Proponha critério de desempate coerente.
25~Totais~Obtém R$ 1.121 e R$ 1.130 sem desconto.|35!~Desconto~Calcula R$ 1.100 para ambas as opções.|25~Sensibilidade~Reconhece vantagem de A com taxa zero.|15~Decisão~Explicita critério adicional sem inventar vantagem.
A custa nominalmente R$ 1.121 e B, R$ 1.130. Em valor presente, A custa 1.000 + 121 ÷ 1,10² = 1.100 reais e B custa 800 + 330 ÷ 1,10 = 1.100 reais. A 10%, há empate. Sem desconto, A seria R$ 9 mais barata. Se o orçamento inicial fosse restrito, os R$ 200 a menos no início poderiam favorecer B, desde que a parcela futura coubesse no orçamento.
As alternativas empatam a 10%.
A tem sempre o menor custo porque sua soma nominal é menor.
Pode tomar o fim do segundo ano como data comum, demonstrar equivalência e reconduzir os totais a hoje.
Fluxos de datas distintas precisam de uma data de referência comum.
Desenhe duas linhas do tempo com os pagamentos.`)

register(`S.D6.E|Representação e manifestação|Fundamentação administrativa|D38.M06.T01
Em processo federal comum, sem lei que obrigue representação por advogado, a unidade exige que uma parte compareça com advogado. Antes da decisão e no prazo regular, a parte quer juntar comprovantes pertinentes. O servidor diz que não os examinará. A interessada sustenta que pode omitir informações pedidas sobre os fatos, sem invocar sigilo ou outra restrição legal.
Examine os três argumentos à luz dos arts. 3º e 4º da Lei 9.784/1999, no marco de 19/03/2023.
Analise a exigência de advogado.|Diga como devem ser tratados os comprovantes e se vinculam a decisão.|Examine o dever de colaboração nas premissas dadas.
30!~Representação~Reconhece a faculdade e a exceção legal.|30!~Documentos~Admite a apresentação antes da decisão e exige consideração pelo órgão.|25~Colaboração~Aponta o dever de informar e contribuir com a verdade.|15~Limite~Separa exame de acolhimento da tese.
O art. 3º, IV, permite assistência facultativa de advogado, salvo exigência legal ausente no caso. A parte pode apresentar documentos antes da decisão, e o órgão deve considerá-los, conforme o inciso III. A consideração não obriga o acolhimento da tese. Nos limites descritos, o art. 4º impõe expor os fatos conforme a verdade, prestar as informações solicitadas e colaborar com o esclarecimento.
A parte pode atuar sem advogado.
A autoridade sempre pode recusar as provas antes da decisão.
Também cabe estruturar a resposta separando os direitos da parte de seus deveres.
Dar à pessoa a oportunidade de documentar sua alegação não equivale a aceitar todo pedido.
Identifique as duas pretensões de quem atende e a alegação de quem é atendido.`,{source:processLaw('arts. 3º e 4º')})

register(`S.D7.P|Prioridade de inspeções|Estudo de caso|D15.M01.T01
Uma equipe inspecionou todas as 40 unidades classificadas como de alto risco e encontrou 20 falhas. Nas 160 unidades restantes, selecionou aleatoriamente 40 e encontrou quatro falhas. Cada unidade tem no máximo uma falha. A direção quer estimar a proporção global e planejar a próxima rodada.
Prepare uma nota que concilie estimação e prevenção.
Compare a estimativa bruta e a ponderada pelos grupos.|Explique a incerteza restante.|Recomende um plano que preserve informação nos dois grupos.
30!~Estimativa~Calcula 24 ÷ 80 = 30% e ponderada de 18%.|25~Desenho~Relaciona a diferença à sobrerrepresentação do alto risco.|25~Plano~Combina prioridade de fiscalização e amostra probabilística no restante.|20~Limites~Distingue falhas observadas de estimadas.
A proporção entre inspecionadas é 24 ÷ 80 = 30%. O grupo de alto risco representa metade da amostra, mas apenas um quinto da população. Nele conhecemos 20 falhas. No restante, 4 ÷ 40 × 160 = 16 é uma estimativa. A taxa global estimada é (20 + 16) ÷ 200 = 18%. A amostra aleatória pode variar. Manteria a inspeção direcionada e uma amostra aleatória com probabilidades registradas nos demais locais, relatando a incerteza do segundo grupo.
A taxa bruta é de 30% e o grupo de risco está sobrerrepresentado.
Foram observadas exatamente 36 falhas em todas as unidades.
Também se pode calcular 0,20 × 50% + 0,80 × 10% = 18%.
Uma prioridade operacional altera a composição das unidades observadas.
Compare a fração de cada grupo na amostra e na população.`)

register(`S.D7.E|Canal digital e inclusão|Parecer multidisciplinar|D47.M05.T01
Um órgão registrou 800 protocolos digitais com 40 devoluções e 200 presenciais com 40 devoluções. No canal presencial concentram-se pedidos complexos. Só esse canal dispõe de apoio para usuários com dificuldade de leitura. Propõe-se encerrá-lo para reduzir a taxa de devolução.
Apresente uma recomendação que considere desempenho e acesso.
Calcule as taxas por canal e a global.|Critique a interpretação causal.|Proponha intervenção e avaliação com proteção contra exclusão.
30!~Taxas~Obtém 5%, 20% e 8% no total.|25~Viés~Reconhece seleção por complexidade.|25~Ação~Oferece alternativa com apoio preservado.|20~Verificação~Acompanha devoluções comparáveis e acesso efetivo.
As taxas são 40 ÷ 800 = 5% no digital e 40 ÷ 200 = 20% no presencial. No total, 80 ÷ 1.000 = 8%. Os públicos diferem pela complexidade dos pedidos, logo os dados não isolam o efeito do canal. Manteria o apoio presencial e testaria conferência assistida antes do protocolo. Compararia devoluções dentro de cada faixa de complexidade e acompanharia desistências e pedidos concluídos com apoio. Uma taxa menor obtida pela exclusão de usuários não representa melhora.
O presencial tem taxa de devolução maior.
Encerrar o atendimento presencial fará a taxa global cair obrigatoriamente a 5%.
Admite-se testar atendimento digital assistido sem eliminar de saída o canal acessível.
O número absoluto de devoluções é igual, mas os denominadores são diferentes.
Defina o que pode mudar na composição dos usuários quando um canal fecha.`)

// Superior avançado. O grau de preparo não é requisito de investidura.
register(`SA.D1.P|Parâmetro de interesse|Definição estatística|D15.M03.T01
Para estimar a duração média de todas as licenças concedidas em um ano, uma equipe sorteou 120 licenças e observou média de 16,4 dias.
Identifique a grandeza que se deseja conhecer.
Distinga o parâmetro da estimativa disponível.
50!~Alvo~Define a média das durações de todas as licenças do ano.|35~Estimativa~Identifica 16,4 como média observada na amostra.|15~Unidade~Mantém dias por licença.
O parâmetro é a média de duração, em dias, de todas as licenças concedidas no ano. A média de 16,4 dias das 120 licenças sorteadas estima esse parâmetro.
A busca é pela média de duração.
A média populacional é conhecida e igual a 16,4 dias.
Pode representar as médias por símbolos definidos no próprio texto.
Amostra e população desempenham papéis distintos.
Localize os termos que delimitam o universo e o subconjunto observado.`)

register(`SA.D1.E|Desempenho de classificação|Definição aplicada|D15.M06.T01
Em uma revisão com referência independente, 80 casos foram confirmados como positivos. Desses, um sistema sinalizou 68. A sensibilidade é a fração dos positivos confirmados que o sistema sinaliza.
Expresse a sensibilidade observada e seu significado.
Identifique a base da fração.|Traduza a medida para o caso.
40~Referência~Usa os 80 positivos reais.|45!~Medida~Calcula 68 ÷ 80 = 85%.|15~Escopo~Não extrapola para precisão ou acurácia.
Entre os 80 positivos confirmados, 68 foram sinalizados. A sensibilidade foi de 68 ÷ 80 = 85% nessa revisão.
O sistema sinalizou 68 positivos.
Oitenta e cinco por cento dos sinalizados são positivos.
Também vale indicar que 15% dos positivos passaram sem sinalização e tomar o complemento.
Inverter o condicionamento descreve outra medida.
Leia a definição identificando quem entra no denominador.`)

register(`SA.D2.P|Poder de um teste|Comparação de conceitos|D15.M04.T01
Uma equipe fixa nível de significância de 5%. Para uma alternativa específica, o cálculo do desenho indica poder de 80%.
Explique por que os dois percentuais não precisam somar 100%.
Defina o evento e a condição associados a cada percentual.|Identifique o complemento do poder nesse cenário.
40!~Significância~Relaciona o limite do erro tipo I à hipótese nula verdadeira.|35~Poder~Associa rejeitar a nula à alternativa considerada.|25~Complemento~Obtém 20% de não rejeição sob essa alternativa.
Os 5% limitam a probabilidade de rejeitar a hipótese nula quando ela é verdadeira. Os 80% indicam a chance de rejeitá-la sob a alternativa especificada. Como as condições diferem, não são complementares. Para essa alternativa, o erro tipo II é de 20%.
O poder tem complemento de 20%.
A hipótese nula tem probabilidade de 5% de ser verdadeira.
Aceita-se organizar as condições em duas linhas e explicar a conclusão.
Um nível de significância não é uma probabilidade posterior da hipótese.
Fixe a hipótese verdadeira em cada cenário antes de nomear o erro.`)

register(`SA.D2.E|Preço e externalidade|Explicação econômica|D53.M03.T01
O custo marginal privado de uma unidade adicional de um serviço é R$ 70. Ela impõe a terceiros um dano marginal de R$ 20, sem compensação. O benefício marginal social é R$ 80 e não há outros efeitos.
Avalie a oferta da unidade adicional pelo critério marginal social.
Calcule o custo relevante.|Explique por que o custo privado pode induzir outra decisão.
40!~Custo social~Soma 70 e 20 para obter R$ 90.|35~Decisão~Mostra perda líquida de R$ 10 na margem.|25~Contraste~Identifica o dano externo omitido pelo cálculo privado.
O custo marginal social é 70 + 20 = 90 reais. A unidade gera benefício de 80 reais, logo há perda social de 10 reais. Ignorar o dano externo faria o benefício parecer superior ao custo de 70 reais. A oferta adicional não se justifica pelo critério dado.
O custo social inclui o dano.
O dano de terceiros deve ser subtraído do custo privado.
Pode apresentar o benefício líquido social como 80 − 70 − 20 = −10 reais.
A decisão diz respeito a uma unidade adicional, não à extinção do serviço.
Liste também os custos de quem não participa diretamente da transação.`)

register(`SA.D3.P|Escolha do conjunto de teste|Procedimento analítico|D15.M06.T02
Um órgão prevê o volume de novos pedidos do mês seguinte usando dados de janeiro de 2022 a dezembro de 2025. Deseja reservar os seis meses finais de 2025 para uma avaliação independente.
Proponha um procedimento de desenvolvimento e verificação.
Delimite os períodos.|Explique como selecionar o modelo sem usar os resultados da reserva.|Defina uma medida de erro e uma referência simples.
25~Tempo~Separa julho a dezembro de 2025 do período anterior.|35!~Independência~Valida no passado com ordem temporal e congela escolhas antes do teste.|25~Comparação~Define erro e previsão de referência no mesmo horizonte.|15~Precisão~Evita informação futura nas entradas.
Deixaria julho a dezembro de 2025 para a avaliação final. Até junho de 2025, compararia modelos com janelas crescentes, sempre prevendo um mês à frente. Fixaria parâmetros e regra de atualização antes do teste. Para cada mês reservado, usaria só informação já disponível na origem da previsão. Compararia o erro absoluto médio em pedidos com a previsão que repete o último mês observado.
Usaria os seis meses finais como teste.
Escolheria o modelo com menor erro no teste e chamaria o mesmo erro de validação independente.
Vale usar referência sazonal do mesmo mês do ano anterior se disponível para todos os pontos.
A reserva deixa de ser independente quando orienta ajustes.
Pergunte o que era conhecido na data de cada previsão.`)

register(`SA.D3.E|Próximo saldo contábil|Resolução contábil|D54.M03.T01
No início do ano, uma máquina custou R$ 120 mil, ficou disponível para uso imediato e tem valor residual de R$ 20 mil. A vida útil inicial é de cinco anos. Após dois anos completos, a estimativa do tempo restante muda para quatro anos, sem alterar o residual. Use depreciação linear e alteração prospectiva, sem outros ajustes.
Prepare a memória da depreciação para o terceiro ano.
Determine a base inicial e a quantia acumulada.|Recalcule a cota futura.|Apresente o valor contábil no encerramento do terceiro ano.
30~Origem~Calcula base de R$ 100 mil e acumulação de R$ 40 mil.|35!~Revisão~Calcula R$ 15 mil anuais com base remanescente de R$ 60 mil.|25~Saldo~Chega a R$ 65 mil.|10~Tempo~Preserva as cotas anteriores.
Em milhares de reais, a base inicial foi 120 − 20 = 100. A cota de 100 ÷ 5 = 20 acumulou 40 em dois anos. Restou valor contábil de 80. Da parcela ainda depreciável, (80 − 20) ÷ 4 = 15 por ano. O saldo ao fim do terceiro ano é 80 − 15 = 65 mil reais.
O valor contábil após dois anos é R$ 80 mil.
Dividiria novamente o custo de 120 mil por quatro, alterando as cotas passadas.
Pode conferir o saldo pela diferença entre o custo e a depreciação acumulada de R$ 55 mil.
A nova estimativa se aplica ao tempo restante.
Separe valor contábil de base depreciável.`)

register(`SA.D4.P|Interpretação de um intervalo|Nota estatística|D15.M03.T01
Uma amostra probabilística produziu estimativa de 42% e intervalo de confiança frequentista de 95% entre 38% e 46%. Uma nota afirma que 95% das pessoas têm uma taxa individual nessa faixa.
Revise a nota para publicação técnica.
Identifique o parâmetro.|Explique a interpretação do nível de confiança.|Diga se 40% é compatível com o intervalo.
30~Parâmetro~Identifica proporção populacional, não distribuição individual.|40!~Cobertura~Associa 95% ao procedimento em amostragens repetidas sob as hipóteses adotadas.|20~Compatibilidade~Reconhece 40% na faixa sem provar igualdade.|10~Comunicação~Produz texto publicável.
A proporção populacional foi estimada em 42%, com intervalo de 38% a 46%. Sob as condições do método, cerca de 95% dos intervalos construídos em repetidas amostragens conteriam a proporção verdadeira. A faixa não descreve atributos individuais. O valor de 40% é compatível com o intervalo observado, o que não demonstra que seja o valor exato.
O intervalo inclui 40%.
Há certeza de que 95% de cada grupo está na faixa.
Aceita-se distinguir estimativa pontual e faixa de incerteza antes de explicar a cobertura.
O procedimento gera intervalos diferentes a cada amostra.
Pergunte o que mudaria se a equipe sorteasse outra amostra.`)

register(`SA.D4.E|Urgência e devido controle|Parecer de governança|D47.M02.T01
Uma diretoria quer acelerar aprovações rotineiras retirando a revisão de todas as operações, inclusive as de alto impacto. O conselho exige rastreabilidade de quem propõe e quem aprova. Há histórico de falhas concentradas em poucos tipos de pedido.
Apresente uma política de decisão baseada em risco.
Formule critérios de triagem.|Descreva papéis e evidências de controle.|Explique como revisar a política.
30!~Triagem~Diferencia impacto e evidência de falhas.|30~Papéis~Preserva identificação e responsabilidades de proponente e aprovador.|25~Monitoramento~Prevê amostra de baixo risco e acompanhamento de erros.|15~Justificativa~Concilia redução de espera e preservação de controle.
Manteria revisão reforçada nos pedidos de alto impacto e nos tipos com falhas recorrentes. Nos demais, simplificaria a conferência, registrando proponente, aprovador, decisão e fundamento. A supervisão examinaria uma amostra dos casos simplificados, além de comparar prazos e erros por categoria. Aumento de falhas graves justificaria rever a triagem. A rapidez deve ser avaliada junto com o risco residual.
Os casos importantes merecem revisão.
Retiraria qualquer identificação para acelerar o procedimento.
Cabe propor implantação gradual com grupo de comparação e critérios de interrupção.
Baixa frequência não transforma uma consequência grave em risco desprezível.
Distinga chance de erro, impacto do erro e capacidade de detectá-lo.`)

register(`SA.D5.P|A média que mudou de composição|Análise documental|D14.M03.T01
No período inicial, uma unidade concluiu 80 casos simples em média de dois dias e 20 complexos em média de dez. No período seguinte, concluiu 20 simples em média de um dia e 80 complexos em média de nove.
Explique à direção a relação entre o resultado agregado e as mudanças por categoria.
Calcule as duas médias globais.|Compare as médias de cada tipo.|Recalcule o segundo período mantendo os pesos do primeiro e interprete.
30!~Agregado~Obtém 3,6 e 7,4 dias.|25~Categorias~Identifica redução de um dia em cada grupo.|30!~Padronização~Obtém 2,6 dias com os pesos iniciais.|15~Limites~Relaciona a composição à alta sem afirmar causa do ganho interno.
As médias globais são (80 × 2 + 20 × 10) ÷ 100 = 3,6 e (20 × 1 + 80 × 9) ÷ 100 = 7,4 dias. Cada categoria melhorou um dia. Com os pesos iniciais, a segunda média seria 0,8 × 1 + 0,2 × 9 = 2,6 dias. A participação maior de casos complexos explica a inversão do agregado. Os dados não identificam a causa da melhora em cada categoria.
O segundo período recebeu mais casos complexos.
A alta global prova que cada categoria ficou mais lenta.
Também cabe apresentar uma tabela de pesos observados e fixos, distinguindo o cenário hipotético.
A média dos grupos sem pesos ignora a composição.
Faça uma linha por categoria e uma coluna por período.`)

register(`SA.D5.E|Aceitação de um classificador|Estudo de caso|D15.M06.T01
Em mil pedidos com resultado conhecido, um modelo sinalizou 120. Entre esses, 45 tinham erro confirmado. Ao todo havia 60 pedidos com erro. Uma equipe consegue examinar 100 alertas por semana e o lote representa uma semana típica.
Analise o modelo antes de ampliar seu uso.
Calcule a proporção de erros detectados e a de alertas confirmados.|Quantifique falhas não sinalizadas e alertas excedentes à capacidade.|Proponha um controle para eventual mudança do limiar.
30!~Taxas~Obtém 45 ÷ 60 = 75% e 45 ÷ 120 = 37,5%.|25~Volume~Conta 15 erros não sinalizados e 20 alertas acima da capacidade.|30~Decisão~Avalia a troca entre volume e omissões em dados separados.|15~Precisão~Não confunde falso positivo com excedente operacional.
A detecção alcança 45 ÷ 60 = 75% dos erros. Entre alertas, a confirmação é de 45 ÷ 120 = 37,5%. Quinze erros ficaram de fora e os 120 alertas excedem a capacidade em vinte. Testaria limiares em lote de validação independente, medindo o volume e o custo das omissões. Acompanhar uma amostra dos não sinalizados ajuda a verificar se a redução da fila esconde perda de detecção.
Há 75 alertas sem erro confirmado.
Os vinte alertas acima da capacidade são necessariamente falsos positivos.
Pode propor reforço temporário de equipe mantendo o limiar, desde que examine como avaliar uma mudança futura.
Um resultado estatístico e uma restrição operacional respondem a perguntas distintas.
Comece por separar os positivos reais dos alertas emitidos.`)

register(`SA.D6.P|Dois modelos de cobrança|Análise de sensibilidade|D09.M03.T01
Um serviço tem proposta A com parcela fixa mensal de R$ 3.000 e R$ 4 por uso. B não tem parcela fixa e cobra R$ 10 por uso. O volume mensal pode variar entre 300 e 900 usos. Não há diferenças de qualidade, limites ou outros custos.
Compare as propostas para contratação mensal com volume desconhecido.
Determine o ponto de indiferença.|Calcule a perda relativa à alternativa mais barata em cada extremo.|Escolha pelo menor arrependimento máximo e declare o limite da decisão.
30~Equilíbrio~Obtém 500 usos.|30!~Extremos~Apura R$ 1.200 de perda para A em 300 e R$ 2.400 para B em 900.|25~Critério~Escolhe A pelo menor máximo e explica a linearidade.|15~Limite~Não confunde arrependimento máximo e custo esperado.
A igualdade 3.000 + 4x = 10x ocorre em 500 usos. Com 300, A custa 4.200 e B custa 3.000 reais. Com 900, A custa 6.600 e B custa 9.000 reais. A diferença é linear, então as maiores desvantagens ficam nos extremos. A limita a perda a R$ 1.200, contra R$ 2.400 em B. Escolho A pelo critério pedido. Sem probabilidades, não concluo qual minimiza o custo esperado.
As propostas empatam com quinhentos usos.
B sempre é mais barata porque dispensa a parcela fixa.
Pode comparar diretamente as diferenças de custo como função do volume.
O menor custo máximo e o menor arrependimento máximo são critérios conceitualmente distintos.
Calcule quanto se perde em relação à melhor escolha para cada volume.`)

register(`SA.D6.E|Dois pareceres sobre um teste|Crítica estatística|D15.M04.T01
Em um teste bilateral previamente definido, o valor p foi 0,04 e o nível de significância fixado foi 5%. O primeiro parecer declara que a chance de a hipótese nula ser verdadeira é 4%. O segundo diz que o resultado comprova benefício prático relevante. Nenhuma magnitude de efeito foi publicada.
Avalie os dois pareceres sob os pressupostos do teste frequentista.
Declare a decisão estatística.|Corrija a leitura do valor p.|Explique como examinar relevância prática.
25~Decisão~Rejeita a hipótese nula no nível de 5%.|35!~Interpretação~Condiciona o cálculo à nula e considera resultados tão ou mais extremos.|25~Relevância~Solicita magnitude, direção, incerteza e referência substantiva.|15~Rigor~Evita certeza causal ou probabilidade posterior.
Como 0,04 é menor que 0,05, rejeita-se a hipótese nula pelo critério fixado. O valor p mede, sob a nula e o modelo adotado, a probabilidade de um resultado tão ou mais extremo que o observado. Não mede a probabilidade de a nula ser verdadeira. A significância não informa benefício prático. É preciso examinar a direção e a magnitude estimada, o intervalo de confiança e o mínimo relevante para a decisão.
O resultado foi significativo.
O teste garante com 96% de probabilidade que a intervenção é útil.
Pode usar custo por unidade de melhoria como referência de importância prática, após estimar o efeito.
Uma diferença pequena pode ter valor p baixo em amostra grande.
Separe a decisão formal da pergunta sobre utilidade.`)

register(`SA.D7.P|Equidade e custo de duas rotas|Parecer multidisciplinar|D46.M05.T01
Há R$ 12 mil mensais para uma única rota de atendimento móvel. A custa R$ 10 mil e prevê atender 500 pessoas, 100 delas sem outro canal. B custa R$ 12 mil e prevê atender 400, das quais 240 sem outro canal. O conselho exige atender pelo menos 200 pessoas sem alternativa. As previsões desse grupo podem ficar até 20% abaixo do estimado.
Prepare uma decisão condicionada ao risco, distinguindo cenário esperado e cenário conservador.
Compare custo por pessoa e admissibilidade esperada.|Teste a restrição no pior cenário e proponha uma salvaguarda.|Defina acompanhamento e uma condição para rever a escolha.
25~Comparação~Calcula R$ 20 e R$ 30 por pessoa e indica B como única elegível na previsão.|30!~Risco~Obtém 80 e 192 pessoas no cenário conservador, abaixo do piso.|30~Decisão~Não garante conformidade e condiciona a contratação a validação ou ajuste viável.|15~Avaliação~Mede pessoas distintas sem alternativa e explicita gatilho de revisão.
A custa 10.000 ÷ 500 = 20 reais por pessoa e B, 12.000 ÷ 400 = 30. Só B supera o piso esperado de 200 pessoas sem outro canal. Uma queda de 20% reduz os grupos a 80 e 192, respectivamente. Nenhuma rota garante o piso. Antes de contratar, validaria a demanda de B e testaria ajustes de horário sem elevar o teto. Para resistir à queda, a estimativa teria de atingir 200 ÷ 0,8 = 250. Monitoraria pessoas distintas sem alternativa e reabriria o desenho se a projeção ficasse abaixo desse patamar.
B alcança mais pessoas sem outro canal, apesar de custar mais.
B sempre cumpre a meta porque 240 é maior que 200.
Pode recomendar adiar ambas até obter evidência suficiente de atendimento ao piso.
O critério de equidade é uma restrição, não apenas um indicador opcional.
Liste o que cada rota entrega no cenário previsto e na pior hipótese admitida.`)

register(`SA.D7.E|Efeito de uma nova triagem|Análise integrada de política pública|D14.M05.T02
Uma unidade piloto reduziu o tempo médio de espera de 18 para 11 minutos após adotar triagem digital. Uma unidade de comparação, sem a triagem, passou de 15 para 12. No mesmo período, a unidade piloto ganhou um atendente. Os registros só incluem usuários que concluíram o atendimento.
Produza uma recomendação sobre a expansão da triagem para outras unidades.
Estime a diferença entre as mudanças e interprete o sinal.|Examine duas ameaças à atribuição causal e uma hipótese necessária à comparação.|Desenhe uma verificação que inclua usuários que abandonam a fila.|Indique quando decidir pela expansão ou suspensão.
25~Estimativa~Calcula queda adicional de quatro minutos no piloto.|30!~Identificação~Discute tendências paralelas, reforço de equipe e seleção de concluintes.|30~Avaliação~Propõe implantação comparável, registro de entradas e saídas e análise de abandono.|15~Decisão~Condiciona a expansão a ganho sustentado sem exclusão.
A variação do piloto foi 11 − 18 = −7 minutos. Na comparação, 12 − 15 = −3. A diferença de −4 indica redução adicional observada de quatro minutos. Atribuí-la à triagem exigiria tendências paralelas na ausência da intervenção e ausência de mudanças concorrentes relevantes. O reforço de pessoal pode explicar parte do efeito. Além disso, a saída dos usuários com maior espera pode reduzir artificialmente a média dos concluintes. Testaria implantação escalonada com equipes comparáveis, verificaria tendências anteriores e registraria entradas, atendimentos e desistências. Expandiria com redução sustentada da espera e sem agravamento do abandono. Caso contrário, revisaria o fluxo.
O piloto teve queda de sete minutos, maior que a da outra unidade.
A nova triagem causou exatamente sete minutos de economia e deve ser universalizada.
Aceita-se sorteio da ordem de implantação com monitoramento das diferenças de equipe e acesso.
Uma diferença entre mudanças é uma estimativa descritiva até que suas condições de identificação sejam defendidas.
Calcule os dois movimentos antes de explicar por que podem ter ocorrido.`)

// Lote independente. Mantém o inventário original reprodutível e as chaves de retomada.
export const writing092=[]
const include092=text=>register(text,{},writing092)

include092(`FI.D3.P.092|A devolução no sábado|Recado|D02.M01.T01
Biblioteca do bairro. De segunda a sexta, devolução no balcão. Aos sábados, use a caixa ao lado da entrada. Aos domingos, o prédio fica fechado.
Mila só pode devolver o livro neste sábado. Escreva uma orientação curta para ela.
Indique onde entregar o livro.|Explique por que ela deve procurar esse local.
50!~Lugar~Indica a caixa de devolução junto à entrada.|35~Condição~Explica que o sábado exige esse procedimento.|15~Clareza~Fala diretamente com a leitora.
Mila, neste sábado deixe o livro na caixa ao lado da entrada. É ali que a biblioteca recebe as devoluções aos sábados.
Mila, use a caixa.
Espere até domingo para entregar no balcão.
Pode começar pela regra de sábado e terminar indicando onde está a caixa.
A informação sobre o balcão vale apenas nos dias úteis indicados no aviso.
Leia só a frase que menciona o dia em que Mila irá à biblioteca.`)

include092(`FI.D5.E.092|Duas portas para o mesmo serviço|Aviso|D04.M01.T01
Cartaz antigo “Proceder à retirada oportunamente”. A equipe informa que as senhas saem na porta azul das 8h às 10h. Depois, cada pessoa espera ser chamada pela senha na porta verde.
Redija um novo cartaz em duas ou três frases, na ordem de uso do serviço.
Informe o local e o horário da retirada.|Explique o que fazer em seguida e como reconhecer a chamada.
35!~Retirada~Liga a senha à porta azul.|25~Horário~Delimita o período das 8h às 10h.|25!~Espera~Liga a chamada por senha à porta verde.|15~Ordem~A retirada vem antes da espera.
Retire sua senha na porta azul, das 8h às 10h. Depois, espere junto à porta verde até chamarem sua senha.
Pegue a senha na porta azul e aguarde.
Retire sua senha das 8h às 10h na porta verde.
Duas instruções numeradas também podem orientar a fila.
Trocar a função das portas torna o cartaz enganoso, mesmo com a escrita correta.
Separe o que acontece antes da espera do que acontece durante a espera.`)

include092(`FC.D4.P.092|O pedido que ficou pela metade|Resposta ao cidadão|D51.M01.T01
Uma pessoa escreve “Recebi a segunda via, mas ainda consta meu endereço antigo. Tenho receio de o próximo aviso se perder”. Para corrigir o cadastro, o setor oferece atendimento presencial ou formulário reservado. O prazo de conclusão varia.
Responda à pessoa em linguagem acolhedora. Justifique o encaminhamento.
Reformule a dificuldade.|Apresente os dois meios disponíveis.|Explique um cuidado ao tratar do endereço.
25~Compreensão~Distingue a entrega concluída do cadastro incorreto.|35!~Encaminhamento~Oferece atendimento presencial e formulário reservado.|25~Cuidado~Evita expor dados de endereço em espaço público.|15~Expectativa~Mantém o prazo em aberto.
Entendi que a segunda via chegou e que o endereço ainda precisa de correção para o próximo envio. Você pode pedir a atualização no atendimento presencial ou no formulário reservado. Use um desses canais para evitar expor seu endereço em comentários públicos. A data de conclusão pode variar.
Procure o atendimento presencial para atualizar o cadastro.
Escreva seu endereço aqui no mural e enviaremos outra via amanhã.
É possível começar pela solução e depois confirmar o motivo do pedido, mantendo as duas opções.
Mandar outra via sem corrigir o cadastro mantém o risco mencionado.
Identifique o pedido que já foi atendido e o que continua em aberto.`)

include092(`FC.D5.E.092|O desconto da feira|Explicação matemática|D08.M07.T01
Um lote custava R$ 240,00. O preço aumentou 25%. A feira concedeu depois 20% de desconto sobre o valor atualizado. Uma colega afirmou que o lote passou a custar 5% a mais.
Escreva uma resposta que ajude a colega a conferir o preço sem depender de uma calculadora.
Mostre como achar um quarto do primeiro valor.|Calcule um quinto do novo valor.|Conclua comparando o preço inicial com o final.
25~Aumento~Obtém R$ 60,00 de aumento.|35!~Desconto~Usa R$ 300,00 como nova base e calcula R$ 60,00.|25~Interpretação~Mostra que o preço retorna a R$ 240,00.|15~Explicação~Distingue valores em reais e taxas.
Um quarto de R$ 240,00 são R$ 60,00. O preço subiu para R$ 300,00. Agora a quinta parte corresponde a R$ 60,00 de desconto. O lote voltou a R$ 240,00. As taxas usam bases diferentes e as duas mudanças em reais se compensam.
O aumento foi de R$ 60,00 e o preço final voltou ao início.
A diferença entre as taxas é de cinco pontos. O lote custa R$ 252,00.
Também vale multiplicar por 1,25 e depois por 0,80, explicando o significado das frações.
Subtrair taxas sem examinar a base ignora que o segundo cálculo usa o preço aumentado.
Faça duas linhas, uma para cada preço antes da mudança.`)

include092(`M.D5.P.092|O que cada linha representa|Análise de dados|D14.M01.T01
A planilha de um posto registra uma linha por visita. Há 840 linhas e 610 identificadores distintos de usuários. Existem os campos identificador, duração da visita em segundos e quantidade de pedidos. Uma apresentação diz “Atendemos 840 pessoas diferentes”.
Escreva uma nota de correção que identifique a unidade de observação e classifique os campos.
Corrija a frase com os dois totais.|Classifique os três campos.|Explique o que faltaria assegurar para contar pessoas.
30!~Unidade~Distingue visitas de usuários identificados.|30~Campos~Diferencia rótulo nominal, duração e contagem discreta.|25~Limite~Exige verificar unicidade e estabilidade dos identificadores.|15~Redação~Propõe frase que a equipe pode usar.
O posto registrou 840 visitas associadas a 610 identificadores de usuário. Cada linha conta um atendimento e a mesma pessoa pode voltar. O identificador é um rótulo nominal, ainda que seja numérico. A duração mede tempo, grandeza contínua registrada com resolução de segundos. A quantidade de pedidos é uma contagem discreta. Antes de chamar os 610 registros distintos de pessoas, precisamos verificar se cada usuário recebeu uma única chave estável e se ninguém compartilhou uma chave.
Houve 840 visitas, algumas delas repetidas. O identificador é um código.
As 230 linhas a mais provam que exatamente 230 pessoas voltaram uma vez.
Uma chave validada por usuário também permitiria descrever a distribuição das visitas por pessoa.
A diferença entre as contagens pode resultar de várias visitas de um mesmo usuário.
Imagine uma pessoa registrada em três dias. Quantas linhas e quantos identificadores ela geraria?`)

include092(`M.D6.E.092|Duas filas e dois denominadores|Análise comparativa|D16.M01.T01
O posto Norte concluiu 162 de 180 protocolos. O posto Sul concluiu 72 de 75. O gráfico da reunião começa em 88% e mostra apenas taxas de conclusão. Uma proposta recomenda premiar o Sul por ter realizado mais entregas.
Avalie a recomendação e proponha uma representação que permita verificar a conclusão.
Calcule as duas taxas e sua diferença.|Compare-as com o volume concluído.|Explique um risco da escala e recomende uma apresentação melhor.
25!~Taxas~Obtém 90% e 96%, com distância de seis pontos percentuais.|25~Volumes~Contrasta 162 e 72 concluídos.|25~Escala~Explica a amplificação visual de uma linha de base truncada.|25~Decisão~Vincula a escolha à métrica e sugere visualização com denominadores.
O Norte concluiu 90% dos protocolos e o Sul, 96%. A vantagem do Sul é de seis pontos percentuais. Em quantidade o Norte concluiu 90 protocolos a mais. A justificativa de maior volume para premiar o Sul é incompatível com os dados. Barras que começam em 88% podem fazer a distância parecer enorme. Sugiro uma tabela com concluídos, recebidos e taxas acompanhada de barras de zero a 100%. Antes de premiar, a equipe deve dizer se o critério é proporção ou volume e avaliar as diferenças de demanda.
O Sul atingiu 96% e merece destaque pelo percentual.
O Sul fez quatro vezes mais entregas, pois sua barra mede oito pontos acima do início e a outra mede dois.
Um gráfico de pontos com valores explícitos e os dois totais também permite uma comparação honesta.
A altura da barra pode medir apenas o excesso acima da origem escolhida.
Comece com duas colunas distintas para número de conclusões e proporção concluída.`)

include092(`T.D4.P.092|Entrada, saída e acúmulo|Relatório de processo|D52.M01.T01
Em cinco dias um protocolo de tribunal recebeu 300 solicitações. A triagem enviou 260 à conferência, que liberou 210 para registro. O registro concluiu 205. No início as filas estavam vazias. Nenhum processo retornou ou saiu por outra via.
Redija um diagnóstico operacional e justifique a primeira verificação da equipe.
Delimite o fluxo observado.|Localize e quantifique as pendências.|Escolha uma hipótese para investigar e uma medida para testá-la.
20~Escopo~Nomeia as três etapas entre a entrada e a conclusão.|35!~Reconciliação~Localiza 40, 50 e 5 pendências e reconcilia as 95 restantes.|25~Investigação~Distingue concentração de causa comprovada.|20~Indicador~Define medição ligada à hipótese.
O acompanhamento vai da entrada na triagem à conclusão do registro. Das 300 solicitações, 40 ficaram na triagem, 50 na conferência e cinco no registro. A soma de 95 coincide com a diferença entre 300 entradas e 205 conclusões. A conferência concentra a maior fila ao fim do período. Uma hipótese é a chegada tardia de lotes da triagem. Para testá-la, registre o horário de cada chegada à conferência e o início do atendimento. Compare tempos de espera para chegadas em lote e isoladas antes de atribuir a fila à equipe.
Faltam concluir 95 protocolos. A conferência deveria ser revista.
Há 300 protocolos parados na conferência por falha dos servidores.
Pode-se investigar a complexidade de cada tipo de pedido comparando tempo de serviço por categoria.
Uma fotografia das filas localiza o acúmulo e deixa aberta a explicação de sua causa.
Desenhe três caixas. Em cada caixa subtraia as saídas das entradas.`)

include092(`T.D6.E.092|Equipamento comprado a prazo|Nota contábil|D54.M01.T01
Uma entidade fictícia tem ativos de R$ 80.000,00 e obrigações de R$ 26.000,00. Adquire um equipamento de R$ 15.000,00 inteiramente a prazo. Em seguida paga R$ 4.000,00 da dívida com dinheiro em caixa. Considere o equipamento ativo pelo custo e desconsidere tributos, juros, desgaste e demais eventos.
Prepare uma nota para conferir o balanço e avaliar a frase “A saída de caixa reduziu o resultado em quatro mil reais”.
Reconstitua o saldo inicial.|Registre os efeitos das duas operações.|Avalie a frase com base nos saldos e no resultado.
20~Abertura~Apura patrimônio líquido inicial de R$ 54.000,00.|25~Aquisição~Soma R$ 15.000,00 ao ativo e ao passivo exigível.|30!~Pagamento~Calcula ativos de R$ 91.000,00 e obrigações de R$ 37.000,00.|25~Interpretação~Justifica a estabilidade do resultado e do patrimônio líquido.
O patrimônio líquido inicial é de R$ 54.000,00, diferença entre ativos e obrigações. O equipamento eleva os ativos para R$ 95.000,00 e a dívida leva as obrigações a R$ 41.000,00. A quitação parcial reduz simultaneamente o caixa e a dívida em R$ 4.000,00. Ao fim há R$ 91.000,00 de ativos e R$ 37.000,00 de obrigações. O patrimônio líquido permanece em R$ 54.000,00. Nas hipóteses dadas houve pagamento de principal, sem despesa do período. A frase confunde fluxo de caixa com resultado.
O equipamento entrou no ativo. Após a compra a dívida cresceu e depois parte dela foi paga.
A compra integral e o pagamento geraram despesas de R$ 19.000,00.
Também se aceita apresentar os lançamentos por débito e crédito, conciliando o saldo dos três grupos.
Tratar a aquisição do bem e o pagamento da mesma dívida como duas despesas duplica o efeito.
Pergunte qual conta diminui junto com o caixa no pagamento.`)

include092(`S.D5.P.092|O painel e a fiscalização|Parecer de controle|D57.M01.T01
Neste exercício a classificação do controle depende do vínculo institucional. A corregedoria vinculada ao próprio órgão revisa seus atendimentos. Uma comissão de fiscalização de outro Poder examina os mesmos registros por competência expressa no caso. Um coletivo de usuários publica um levantamento de reclamações. Todos usam o mesmo painel aberto.
Explique à equipe a classificação das três atuações e como tratar uma divergência entre os números divulgados.
Identifique quem controla e sua relação com o órgão fiscalizado.|Distinga as três modalidades.|Proponha uma conferência dos dados e delimite o alcance do levantamento.
35!~Vínculos~Identifica controle interno e externo segundo o vínculo descrito.|20~Participação~Distingue controle social dos mecanismos institucionais.|25~Reconciliação~Compara população, datas ou regras de contagem.|20~Cautela~Explica o limite de inferência de relatos voluntários.
A corregedoria atua dentro da estrutura do órgão e exerce controle interno. A comissão investida de competência fiscalizatória pertence a outro Poder e exerce controle externo no caso descrito. O coletivo participa por meio de controle social. Compartilhar o painel permite comparar resultados sem igualar as competências. Eu verificaria se os grupos contaram atendimentos únicos ou manifestações, qual foi o intervalo e em que data extraíram a base. Relatos voluntários ajudam a localizar problemas e podem concentrar usuários insatisfeitos. Para estimar a incidência geral, seria preciso definir população, amostragem e denominador.
A corregedoria faz controle interno e os usuários podem acompanhar o painel público.
Todos os controles são externos porque a página é pública.
Uma reconciliação por amostra de protocolos com registros minimizados e comparáveis também é defensável.
A visibilidade da ferramenta e a posição institucional de seu usuário são critérios distintos.
Faça uma coluna para o responsável pela revisão e outra para o vínculo com a entidade revista.`)

include092(`S.D7.E.092|O custo da equipe deslocada|Parecer de alocação|D53.M01.T01
Uma equipe tem 120 horas disponíveis. Cada revisão de cadastro exige duas horas e evita perda esperada de R$ 90,00. Cada conferência de pagamento exige três horas e evita perda esperada de R$ 150,00. São necessários pelo menos 15 cadastros. Há demanda suficiente nas duas filas, tarefas inteiras e retornos constantes. Considere apenas esses benefícios estimados.
Indique a alocação de maior benefício esperado e avalie como sua recomendação muda se o benefício de uma conferência cair para R$ 120,00.
Calcule os benefícios por hora.|Defenda uma alocação factível e mostre o custo da restrição mínima.|Reavalie o cenário e indique uma limitação.
25~Margem~Compara R$ 45,00 e R$ 50,00 por hora.|30!~Ótimo~Propõe 15 revisões e 30 conferências com total de R$ 5.850,00.|20~Custo~Compara com R$ 6.000,00 sem mínimo e calcula R$ 150,00.|25~Sensibilidade~Recomenda 60 cadastros após a queda e explicita incerteza.
Cada hora rende R$ 45,00 esperados na revisão e R$ 50,00 na conferência. Reservo 30 horas para 15 cadastros e uso as 90 restantes em 30 conferências. Como cada hora extra de revisão deslocaria uma opção de maior retorno e a divisão é exata, o total de R$ 5.850,00 é máximo. Sem mínimo, 40 conferências renderiam R$ 6.000,00. O custo estimado da restrição é R$ 150,00. Com R$ 120,00 por conferência, o retorno cai a R$ 40,00 por hora. Prefiro 60 cadastros, com R$ 5.400,00 esperados. O cálculo depende de estimativas constantes e omite riscos de concentração em uma fila.
Conferências rendem mais por hora. Devemos atender o mínimo de cadastros.
A equipe deve fazer 40 conferências em ambos os cenários porque cada uma vale mais do que uma revisão.
Também cabe comparar blocos de seis horas com três revisões ou duas conferências.
Comparar o valor de uma tarefa sem considerar sua duração altera a decisão.
Calcule o benefício que cada opção produz no mesmo intervalo de seis horas.`)

include092(`SA.D6.P.092|A prioridade informal|Análise de integridade|D58.M01.T01
Um regulamento fictício define atendimento por ordem de chegada, salvo urgências documentadas avaliadas por equipe distinta. Uma chefia pede prioridade para uma pessoa conhecida e diz que essa é a prática do setor. O pedido menciona risco iminente, ainda sem documentação. Há um canal imediato para verificar urgências e um canal reservado de integridade.
Avalie duas respostas à chefia e recomende uma conduta que preserve a finalidade do atendimento e a possibilidade de revisão.
Examine o costume alegado e o risco relatado.|Compare conceder prioridade direta com acionar a verificação independente.|Especifique registro, comunicação e tratamento de eventual pressão.
25~Regra~Distingue prática habitual de autorização e identifica o conflito.|30!~Procedimento~Mantém a ordem enquanto aciona imediatamente a via independente de urgência.|25~Rastreabilidade~Prevê registro mínimo de pedido, encaminhamento e decisão.|20~Proteção~Orienta comunicação reservada e escalonamento se persistir a pressão.
O vínculo pessoal cria risco de favorecimento e a repetição do costume não altera o critério escrito. Conceder prioridade de imediato retiraria a análise da equipe designada. Ignorar o risco também contrariaria a finalidade da exceção. Manteria a posição enquanto aciono imediatamente o canal de verificação, com os elementos disponíveis e a solicitação de documentação. A equipe competente poderá reconhecer a urgência e registrar a decisão. Comunicaria à chefia o procedimento aplicável a qualquer interessado. Guardaria em acesso restrito o horário, o pedido, o encaminhamento e o fundamento da decisão. Se a pressão persistir, acionaria o canal de integridade sem divulgar dados desnecessários.
É necessário respeitar a fila e documentar a decisão.
A chefia conhece a pessoa, o que substitui a comprovação da urgência.
Pode-se prever afastamento de quem tenha vínculo e indicação de substituto independente conforme a regra do caso.
Recusar o favorecimento e deixar de encaminhar risco real são decisões separadas.
Distinga o direito de pedir análise urgente da decisão de conceder prioridade.`)

include092(`SA.D7.E.092|Produtividade ou coordenação|Nota de avaliação|D46.M01.T01
Após padronizar tarefas individuais, uma unidade passou de 80 para 100 análises por dia. O retrabalho passou de 8 para 25 análises por dia, já incluídas nos totais. As entregas finais dependem também de outra unidade, cuja fila cresceu. No período mudou o perfil de complexidade dos pedidos. Considere que as análises se dividem exaustivamente entre primeira análise e retrabalho.
Produza uma nota que confronte uma leitura centrada na tarefa com uma leitura sistêmica e recomende um teste de melhoria antes da expansão.
Reconstrua os indicadores de volume e composição.|Compare as unidades de análise e seus limites.|Formule um teste, seus critérios de decisão e riscos de interpretação.
25!~Dados~Calcula 72 e 75 primeiras análises e retrabalho de 10% e 25%.|25~Perspectivas~Contrasta rendimento local com fluxo e qualidade entre unidades.|30~Verificação~Propõe comparação com controle de complexidade e indicador de entrega final.|20~Limites~Reconhece mudança de perfil e condições para a decisão.
O volume bruto cresceu 25%. Descontado o retrabalho, as primeiras análises passaram de 72 para 75 por dia. A participação do retrabalho subiu de 10% para 25%. O foco na tarefa revela ritmo de operação e permite revisar a sequência de passos. A visão sistêmica inclui devoluções e a fila seguinte. Nenhum dos totais mede sozinho o serviço concluído. A mudança de complexidade impede atribuir o resultado à padronização pela simples comparação temporal. Testaria o procedimento em equipes comparáveis, com implantação escalonada e estratos de complexidade. Mediria entregas finais por hora, espera e devoluções. Só ampliaria com ganho sustentado de entregas, sem piora nos limites de espera e qualidade definidos previamente.
A produção aumentou e a fila seguinte precisa de acompanhamento.
O ganho de 25% prova que a padronização melhorou as entregas finais em todas as unidades.
Uma implantação aleatória entre equipes elegíveis também serve, observando interferência entre as filas.
O numerador mistura primeiras análises com revisões que podem se referir ao mesmo pedido.
Reconstrua a composição de cada total e localize onde termina o serviço para o usuário.`)
