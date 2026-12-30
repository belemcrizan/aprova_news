// Registro de autoria v1. Código permanente, eixo, objetivo, nível, enunciado,
// três opções e seus respectivos comentários. A chave é a primeira no original.
// No catálogo a posição muda deterministicamente e cada motivo acompanha a opção.
const material=`
grafia|I|01.03.01|2|O servidor pediu uma ___ da ata para o arquivo. Que palavra indica uma reprodução?|cópia|cópea|copia|O substantivo tem acento e termina em “ia”.|A grafia da última sílaba usa i.|Sem acento, a forma corresponde ao verbo, como em “ele copia”.
hiato|I|01.04.01|3|Em qual palavra o acento marca um i tônico que forma hiato com a vogal anterior?|saída|fácil|lâmpada|Separe sa-í-da. O i recebe a força da voz e começa outra sílaba.|Em fá-cil, a sílaba tônica é fá.|Em lâm-pa-da a força recai na antepenúltima sílaba.
relativo|I|01.07.02|3|“As bicicletas do projeto, que foram consertadas ontem, voltaram ao pátio.” O pronome “que” retoma qual núcleo?|bicicletas|projeto|pátio|“Foram consertadas” concorda no feminino plural com bicicletas.|Projeto pediria “foi consertado”.|O pátio é o destino e vem depois da oração.
tempo|I|01.08.02|3|“Quando a sala abrir, entregaremos os crachás.” Em que tempo e modo está “abrir”?|Futuro do subjuntivo|Infinitivo pessoal|Presente do indicativo|A abertura é eventual e futura. Troque por “quando a sala estiver aberta”.|A forma coincide, mas “quando” introduz oração temporal com verbo finito.|No presente seria “a sala abre”.
passiva|I|01.08.03|3|Passe “A equipe revisará os autos” para a passiva mantendo o tempo.|Os autos serão revisados pela equipe.|Os autos foram revisados pela equipe.|A equipe será revisada pelos autos.|O objeto vira sujeito e “serão” preserva o futuro.|“Foram” desloca a revisão para o passado.|A versão inverte quem revisa e o que recebe a revisão.
vocativo|I|01.10.06|2|“Senhores conselheiros, o prazo terminou.” Que função tem o trecho anterior à vírgula?|Vocativo|Sujeito|Aposto de prazo|O falante se dirige aos conselheiros.|Quem terminou foi o prazo.|“Senhores conselheiros” não renomeia o prazo.
subordina|I|01.11.01|4|“É urgente que o laudo chegue.” A oração iniciada por “que” exerce qual função?|Sujeito|Objeto direto|Adjunto de tempo|Substitua por “isso”. Isso é urgente. A oração ocupa o lugar do sujeito.|O verbo de ligação “é” não seleciona objeto direto.|A oração informa o que é urgente, sem indicar quando.
paralelo|I|01.11.03|3|“O plano busca reduzir filas e a ampliação do atendimento.” Que trecho substitui a parte após “e” para coordenar dois infinitivos?|ampliar o atendimento|atendimento mais amplo|que o atendimento se amplie|Reduzir e ampliar são ações na mesma forma verbal.|O núcleo é um substantivo.|“Amplie” está flexionado no subjuntivo.
haver|I|01.12.01|2|Complete segundo a norma-padrão. “___ salas disponíveis para a reunião de amanhã.” Use haver no sentido de existir, no presente.|Há|Hão|Haviam|Com sentido de existir, haver fica no singular. Compare “há vagas”.|O plural de salas não flexiona haver impessoal.|Além do plural indevido, a forma seria de passado.
haverAux|I|01.12.01|4|“Os técnicos já ___ enviado os relatórios quando faltou luz.” Complete com o auxiliar haver no pretérito imperfeito.|haviam|havia|houveram|Aqui haver auxilia “enviado” e concorda com os técnicos.|O singular caberia com “o técnico”.|“Houveram” é forma do pretérito perfeito.
composto|I|01.12.01|3|“O protocolo e a triagem ___ no térreo.” Os dois setores continuam lá. Qual forma presente cabe?|permanecem|permanece|permaneceram|Os dois núcleos distintos vêm antes do verbo. Use o plural.|O verbo não concorda apenas com triagem.|Está no plural, mas informa passado.
tempoImp|I|01.12.01|4|“___ dois anos que o museu abriu.” Qual forma de fazer indica a duração até hoje?|Faz|Fazem|Fizeram|Na expressão de tempo decorrido, fazer é impessoal. Compare “faz um mês”.|“Dois anos” expressa duração e não comanda a concordância.|A forma indica passado e plural.
restam|I|01.12.01|3|Para indicar no presente que ainda é preciso preencher três fichas, escreva “___ preencher três fichas” com o verbo faltar concordando com a oração “preencher três fichas”.|Falta|Faltam|Faltaram|A tarefa inteira é sujeito. “Falta isso.” O infinitivo tem valor singular.|“Faltam três fichas” seria adequado sem “preencher”.|A forma é plural e de passado.
anexo|I|01.12.02|3|“Seguem ___ as plantas solicitadas.” Qual adjetivo concorda com o nome?|anexas|anexo|anexos|Plantas pede feminino plural. Também seria possível a locução “em anexo”.|O adjetivo precisa acompanhar plantas.|A flexão de número está correta, a de gênero precisa mudar.
crase|I|01.13.03|2|A equipe dirigiu-se ___ biblioteca central. Que forma resulta da preposição exigida e do artigo feminino?|à|a|há|Dirigir-se a mais a biblioteca dá à biblioteca. Compare “ao arquivo”.|O a simples não indica a fusão pedida.|Há é forma de haver.
horario|I|01.13.04|3|“A palestra começa ___ oito horas em ponto.” Como indicar a hora determinada?|às|as|há|A preposição a se une ao artigo as. Compare “ao meio-dia”.|Falta a marca da fusão com a preposição.|“Há oito horas” indicaria tempo já decorrido.
virgula|I|01.14.01|2|“Após o término da sessão extraordinária, os membros assinaram a ata.” Que trecho a vírgula destaca?|Circunstância de tempo antecipada|Sujeito separado do verbo|Enumeração de membros|A expressão inicial responde “quando assinaram?”.|O sujeito “os membros” permanece junto de “assinaram”.|Não há lista de nomes.
virgulaMud|I|01.14.02|4|“As peças, que estavam vencidas, foram separadas.” Qual leitura a intercalação por vírgulas favorece?|Todas as peças em foco estavam vencidas.|Apenas algumas peças estavam vencidas.|Nenhuma peça foi separada.|A explicativa acrescenta uma característica ao conjunto já delimitado.|Para restringir o grupo às vencidas, retire as vírgulas.|O verbo principal afirma a separação.
sujeito|I|01.14.03|2|Em “Os pedidos do setor, chegaram cedo”, retire ou desloque a vírgula para obter a redação direta sem intercalações.|Os pedidos do setor chegaram cedo.|Os pedidos, do setor chegaram cedo.|Os pedidos do setor chegaram, cedo.|O sujeito completo termina em “setor” e se liga ao verbo sem pausa gráfica.|A vírgula fragmenta o grupo nominal.|A pausa final destacaria “cedo” e fugiria da redação direta pedida.
sinonimo|I|01.15.01|2|“O acesso foi suspenso provisoriamente.” Que advérbio preserva a duração sugerida?|Temporariamente|Definitivamente|Imediatamente|As duas palavras admitem que o acesso volte.|Definitivamente indica permanência.|Imediatamente trata do início da medida.
paronimo|I|01.15.01|3|Um edital publicou o nome errado. Que verbo indica corrigir o nome?|Retificar|Ratificar|Reiterar|Retificar significa corrigir o que saiu com erro.|Ratificar é confirmar algo.|Reiterar é dizer ou pedir de novo.
condicao|I|01.15.03|4|“O pagamento será liberado somente se a nota chegar.” Qual versão preserva a condição necessária?|Sem a nota, o pagamento não será liberado.|A nota, por si só, garante a liberação.|A liberação ocorrerá mesmo sem a nota.|Sem a condição necessária a liberação é impossível.|A frase não garante que a condição baste.|A versão dispensa justamente a exigência enunciada.
literal|I|02.01.02|1|“Inscrições até dia 8. Entrega de comprovantes até dia 12. Resultado no dia 20.” Qual o limite para entregar comprovantes?|Dia 12|Dia 8|Dia 20|O segundo período trata dos comprovantes.|Dia 8 encerra as inscrições.|Dia 20 é o dia de divulgação.
aviso|I|02.01.02|2|“Retirada sem reserva das 9 às 11. Das 14 às 16, só com agendamento.” Em qual horário a pessoa sem reserva pode retirar o material?|10h15|13h30|15h10|10h15 está entre 9h e 11h.|13h30 está no intervalo sem retirada.|Às 15h10 é preciso agendar.
tema|I|02.02.01|2|“O laboratório empresta lupas a escolas. A iniciativa permite observar minerais sem comprar instrumentos.” Qual é a ideia central?|O empréstimo facilita atividades escolares.|O laboratório vende minerais.|As escolas compram lupas em conjunto.|A primeira frase apresenta a ação e a segunda explica seu benefício.|Os minerais são objetos de observação.|O benefício é justamente dispensar a compra.
instrucao|I|02.02.02|2|“Acople o cabo. Com a chave desligada, ajuste o seletor. Confira o visor.” Qual é a função predominante do trecho?|Orientar uma sequência de ações|Defender uma tese|Narrar um episódio concluído|Os verbos no imperativo orientam o leitor passo a passo.|Não há argumento a favor de uma opinião.|As ações são instruções para cumprir.
genero|I|02.03.01|2|“Traga uma caneca ao evento e ajude a reduzir os copos descartáveis.” O que se espera do leitor dessa campanha?|Mudar uma prática de consumo|Comprar copos descartáveis|Calcular o volume de lixo|O convite pede uma ação concreta ligada à redução do descarte.|A campanha quer reduzir o uso dos copos.|Não há dados para fazer essa estimativa.
referencia|I|02.04.01|3|“O grupo sugeriu ampliar a linha. Essa medida custaria caro.” A que se refere “essa medida”?|À ampliação da linha|Ao grupo|Ao custo já pago|O demonstrativo recupera a ação proposta.|O grupo é o autor da sugestão.|O condicional “custaria” não informa pagamento.
progressao|I|02.04.02|3|“A estação passou a medir a chuva de hora em hora.” Que frase retoma a novidade para explicar um benefício direto?|Essa frequência permite detectar mudanças rápidas.|Toda estação do ano dura vários meses.|Chuva é uma palavra de cinco letras.|A frequência retoma o intervalo entre medições e introduz sua utilidade.|Aqui estação muda de sentido.|A grafia não desenvolve a notícia sobre medições.
ordem|I|02.05.02|3|Ordene os fatos. 1. Com a senha em mãos, ela entrou. 2. Lia chegou sem senha. 3. Na recepção, recebeu uma senha.|2, 3, 1|3, 1, 2|1, 2, 3|A chegada precede a obtenção da senha, que permite a entrada.|Aqui Lia chegaria depois de entrar.|A primeira frase já pressupõe uma senha.
pressuposto|I|02.06.01|4|“O conselho voltou a publicar as atas.” Qual informação o verbo pressupõe?|Já houve publicação antes.|A ata atual está incorreta.|As reuniões são mensais.|“Voltou a” indica retomada após interrupção.|Retomar uma publicação não avalia sua qualidade.|O trecho não menciona a frequência.
figura|I|02.08.03|3|“A velha praça abraçou quem voltava.” Que recurso atribui uma ação humana à praça?|Personificação|Eufemismo|Antítese|Abraçar é um gesto atribuído a um espaço físico.|Não se suaviza uma ideia desagradável.|Não há oposição explícita de ideias.
indireto|I|02.08.04|4|Lia disse ontem “Voltarei amanhã”. Ao relatar o compromisso feito por ela, com referência àquele momento, qual opção conserva o sentido?|Lia disse que voltaria no dia seguinte.|Lia disse que retornara no dia anterior.|Lia perguntou se voltaria naquele dia.|A promessa de futuro passa a “voltaria” em relação ao momento passado.|A volta foi deslocada para antes da fala.|A fala original era afirmação, não pergunta.
comando|I|05.01.01|2|O comando pede “Indique duas causas e explique uma consequência da demora”. Qual plano atende às duas tarefas?|Nomear dois fatores e desenvolver um efeito.|Relatar três efeitos e citar um caso.|Descrever uma causa e uma solução.|Há duas causas identificadas e uma consequência explicada.|Faltam causas, ainda que haja vários efeitos.|Uma causa é insuficiente e solução não equivale a consequência.
english|I|06.03.01|3|An instruction reads “Applicants must bring a printed ticket.” Which word expresses an obligation?|must|can|might|Must expresses a requirement. It is compulsory to bring the ticket.|Can normally expresses possibility or permission.|Might usually marks uncertainty.
pronoun|I|06.04.02|3|Leia “The library bought new computers. Students can use them after class.” O que “them” retoma?|new computers|the library|after class|O pronome plural recupera os computadores que podem ser usados.|Library está no singular.|After class indica quando ocorre o uso.
mainidea|I|06.05.01|3|No aviso “Staff entrance closed. Please use the south gate”, qual a orientação à equipe?|Usar o portão sul.|Fechar todos os portões.|Cancelar o expediente.|“Use the south gate” indica uma alternativa de acesso.|Apenas a entrada dos funcionários consta como fechada.|O aviso orienta um desvio, sem cancelar atividades.

ordemN|II|08.01.01|1|No número 43.072, quanto vale o algarismo 3?|3.000|300|30|O 3 ocupa a unidade de milhar. Há três posições à direita.|A casa das centenas contém zero.|A casa das dezenas contém sete.
troca|II|08.02.01|2|Uma gaveta tinha 48 senhas. Foram retiradas 19 e devolvidas 6. Quantas ficaram?|35|23|61|Restaram 48 − 19 = 29. Com a devolução, 29 + 6 = 35.|Você descontou também as seis devolvidas.|Essa conta troca a retirada pela devolução.
caixas|II|08.02.02|2|Sete caixas comportam 12 pastas cada. Se quatro lugares ficaram vazios ao todo, quantas pastas foram guardadas?|80|56|88|A capacidade é 7 × 12 = 84. Desconte só quatro lugares.|Seria o caso de quatro lugares vazios por caixa.|Pastas não podem superar a capacidade.
fracao|II|08.04.01|3|Uma peça exige 3/4 de metro de fita. Já foram cortados 2/5 de metro. Que fração de metro falta?|7/20|1/9|1/20|Escreva 15/20 − 8/20 e mantenha o denominador comum.|Não se somam os denominadores para subtrair frações.|A diferença dos numeradores originais só serviria com bases iguais.
tempoN|II|08.06.01|2|Uma visita começou às 9h45 e terminou às 11h10 do mesmo dia. Quanto durou?|85 minutos|65 minutos|125 minutos|São 15 minutos até as dez e mais 70 minutos até 11h10.|Tratar 11,10 e 9,45 como decimais ignora que uma hora tem 60 minutos.|Uma hora e 25 minutos somam 60 + 25 minutos.
medida|II|08.06.02|1|Um litro de água foi repartido igualmente entre quatro copos. Quantos mililitros foram para cada copo?|250|25|400|Um litro contém mil mililitros. Divida 1.000 por 4.|Isso só repartiria 100 mililitros.|Quatro copos assim exigiriam 1.600 mililitros.
compra|II|08.06.03|2|Duas canetas a R$ 3,75 cada e um caderno de R$ 8,20 foram pagos com R$ 20. Qual é o troco?|R$ 4,30|R$ 8,05|R$ 15,70|As canetas somam R$ 7,50. Subtraia R$ 15,70 de R$ 20.|Esse troco inclui apenas uma caneta.|Esse é o total da compra.
porcento|II|08.07.01|2|De 120 inscrições, 15% chegaram por carta. Quantas vieram por carta?|18|15|102|10% são 12. Metade disso dá mais 6. Some 12 e 6.|15 seria a quantidade numa base de 100.|É o número de inscrições dos outros canais.
pontos|II|08.07.01|3|Um bilhete de 5 reais inclui uma taxa de 1 real. Ao comparar o valor da taxa com o preço sem a taxa, qual é o percentual?|25%|20%|80%|Sem a taxa, o bilhete vale 4 reais. A taxa é 1 ÷ 4 = 0,25 do valor pedido.|Essa é a fração da taxa no preço final.|Essa é a participação do bilhete sem taxa no preço final.
ritmo|II|08.07.01|3|Seis máquinas idênticas concluem um lote em 15 horas. Quantas horas levariam dez delas no mesmo ritmo, trabalhando juntas sem pausas?|9|25|6|São 6 × 15 = 90 horas de uma máquina. Divida por dez máquinas.|Houve aumento proporcional do tempo quando deveria cair.|Seis é a economia de horas, não o tempo total.
divisao|II|08.07.01|3|Duas turmas dividem 99 livros na razão 4 para 7. Quantos vão para a menor parcela?|36|44|63|As onze partes valem nove livros cada. Quatro partes dão 36.|Multiplicar quatro por onze usa a quantidade de partes no lugar de seu valor.|Sete partes correspondem à parcela maior.
concentracao|II|08.07.01|4|Misturam-se 3 litros de tinta com 10% de pigmento e 2 litros com 25%. Sem perda de volume, qual o teor final?|16%|17,5%|35%|O pigmento soma 0,3 + 0,5 = 0,8 litro em 5 litros. A razão é 0,16.|A média simples só funciona com volumes iguais.|Somar percentuais de recipientes diferentes ignora as bases.
descontos|II|08.07.01|4|Uma assinatura ficou 10% mais barata. Sobre o preço reduzido há outro desconto de 30%. Qual a redução total sobre o preço original?|37%|40%|63%|De 100 restam 90. Depois saem 27, restando 63. A queda total é 37.|Os descontos não têm a mesma base.|Essa é a parte mantida do preço.
pessoas|II|08.07.01|4|Um grupo tem 45 participantes, dos quais 18 são iniciantes. Quantos iniciantes devem entrar, sem outras mudanças, para que sejam metade do grupo?|9|4|27|Há 27 experientes. Faltam 27 − 18 = 9 iniciantes para empatar.|Arredondar metade de 45 ignora que o total aumenta.|É o número final de iniciantes, incluindo os antigos.
escalas|II|08.07.01|3|Numa planta em escala 1 para 200, dois portões estão a 7,5 cm um do outro em linha reta. Qual a distância real em metros?|15|1,5|1.500|Multiplique 7,5 por 200. Os 1.500 centímetros correspondem a 15 metros.|A conversão de centímetros para metros divide por 100, não por mil.|A medida ainda está em centímetros.
ajuste|II|08.07.01|5|Um serviço tinha 40% do custo em energia e o restante em material. A energia encareceu 25%. De quanto o material precisa cair para conservar o custo total?|16 e 2/3 por cento|10%|25%|Em 100, a energia passa de 40 a 50. Retire 10 dos 60 de material. A fração 1/6 equivale a 16 e 2/3 por cento.|O acréscimo de 10% do total incide sobre uma base de material menor.|A taxa da energia incide sobre 40, não sobre 60.
trocaAgua|II|08.07.01|5|Um tanque cheio de água azul perde metade do volume e volta a encher com água clara. Após misturar bem, retira-se um terço e repõe-se água clara. Que fração do tanque ainda é da água azul original?|1/3|1/6|2/3|Resta metade da água inicial. Dessa metade ficam dois terços, ou 1/2 × 2/3 = 1/3.|Um sexto é a parcela original removida apenas na segunda retirada.|Essa fração desconsidera a primeira retirada.
producao|II|08.07.01|5|Cada equipe produzia 40 peças por dia. A meta diária total aumentou 50% e a produção por equipe subiu 20%. Se antes bastavam 12 equipes, quantas são necessárias agora?|15|18|14|A meta vai de 480 a 720. Cada equipe produz 48. Divida 720 por 48.|Isso ignora o ganho de produção por equipe.|Quatorze equipes entregam só 672 peças.
area|II|08.08.01|2|Uma horta retangular de 8 m por 5 m será cercada, exceto por uma entrada de 2 m. Quantos metros de cerca serão usados?|24|26|38|O contorno mede 2 × (8 + 5) = 26 m. Desconte a entrada.|É o contorno completo.|A área de 40 m² não mede o comprimento do contorno.
tabela|II|08.08.02|2|Uma tabela registra ocorrências por turno. Manhã 36, tarde 22, noite 17. Quantas ocorrências houve fora da manhã?|39|75|14|Some a tarde e a noite, 22 + 17.|É o total dos três turnos.|A diferença entre manhã e tarde não responde à pergunta.
equacao|II|09.02.01|3|Numa viagem de táxi, pagam-se R$ 7 fixos e R$ 3 por quilômetro. Uma corrida custou R$ 34. Quantos quilômetros foram cobrados?|9|11|27|Retire a parcela fixa. Os R$ 27 variáveis pagam 27 ÷ 3 = 9 km.|Onze quilômetros mais o fixo custariam R$ 40.|R$ 27 é uma quantia, não uma distância.
dominio|II|09.03.01|3|Para qual valor real de x a função f(x) = 8 ÷ (2x − 6) não está definida?|3|6|0|Iguale o denominador a zero. De 2x = 6 segue x = 3.|Com x = 6 o denominador vale 6.|Com x = 0 o denominador vale −6.
parabola|II|09.03.02|4|O saldo diário é dado por S(t) = 40 − (t − 4)² para t de 0 a 8. Em que dia ocorre o maior saldo?|4|8|0|O quadrado é mínimo quando t = 4, deixando o saldo máximo de 40.|No dia 8 o saldo é 24.|No dia 0 o saldo também é 24.
pa|II|09.04.01|3|Um auditório tem dez fileiras. A primeira tem 12 assentos e cada nova fileira tem dois a mais. Quantos assentos há na última?|30|32|210|Entre a primeira e a décima, há nove acréscimos. Calcule 12 + 9 × 2.|Esse resultado inclui um acréscimo extra.|Esse é o total das dez fileiras.
diagonal|II|09.05.01|3|Um retângulo mede 9 m por 12 m. Quanto mede sua diagonal?|15 m|21 m|108 m|O quadrado da diagonal vale 81 + 144 = 225. A raiz é 15.|Somar lados dá o caminho pelo contorno.|O produto de medidas dá uma área.
volume|II|09.07.01|4|Uma caixa de base quadrada teve o lado da base duplicado e a altura reduzida à metade. Qual a razão entre volume novo e antigo?|2|1|4|A área da base quadruplica, enquanto a altura cai à metade. O produto é 2.|Há duas dimensões duplicadas na base.|A razão 4 considera apenas a área.
conjuntos|II|10.01.01|3|Em uma classe de 40, há 26 leitores de romances, 18 de poesia e 9 de ambos. Quantos não leem nenhum dos dois gêneros?|5|9|35|A união reúne 26 + 18 − 9 = 35. Restam cinco fora.|Nove estão na interseção.|Esse é o total de leitores de pelo menos um gênero.
condicional|II|10.02.03|3|Qual situação contradiz a regra “Se há coleta, há relatório”?|Houve coleta sem relatório.|Houve relatório sem coleta.|Não houve coleta nem relatório.|A condição ocorreu e a consequência falhou.|A regra não exige que todo relatório venha de uma coleta.|Sem coleta, a regra não é violada.
verdade|II|10.02.04|3|Para duas proposições P e Q, em quantas das quatro linhas da tabela-verdade P e Q têm o mesmo valor?|Duas|Uma|Três|Há dois casos, ambas verdadeiras e ambas falsas.|O par de falsos também conta.|As duas linhas de valores diferentes precisam ser excluídas.
negacao|II|10.03.01|3|Qual é a negação de “O balcão abriu e a fila andou”?|O balcão não abriu ou a fila não andou, ou ambos.|O balcão não abriu e a fila não andou.|O balcão abriu ou a fila andou.|Basta que uma das duas partes falhe para derrubar a conjunção.|Exigir duas falhas é forte demais.|Só trocar o conectivo mantém o caso em que as duas afirmações são verdadeiras.
equiv|II|10.03.02|4|Qual é logicamente equivalente a “Se a carga chega, o portão abre”?|Se o portão não abre, a carga não chega.|Se o portão abre, a carga chega.|Se a carga não chega, o portão não abre.|A contrapositiva inverte e nega as duas partes.|A recíproca acrescenta uma exigência.|O portão pode abrir por outra razão.
quant|II|10.04.01|3|Que fato basta para refutar “Todo documento digital está assinado”?|Existe um documento digital sem assinatura.|Existe um documento em papel sem assinatura.|Existe um documento digital assinado.|Um contraexemplo no grupo digital invalida “todo”.|A afirmação limita-se a documentos digitais.|Um caso favorável é compatível com a regra.
ordena|II|10.05.01|3|Em uma fila de três pessoas, Bia vem antes de Ivo e Caio não é o último. Quem ocupa a última posição?|Ivo|Caio|Bia|Bia tem alguém atrás de si e Caio foi excluído. Sobra Ivo.|A condição exclui Caio explicitamente.|Bia precisa preceder Ivo.
posicao|II|11.02.01|3|Uma candidata é a nona a partir do início da lista e a décima quarta a partir do fim. Quantas pessoas há na lista, sem empates?|22|23|21|Some as duas posições e retire uma ocorrência da candidata. São 9 + 14 − 1.|A candidata foi contada duas vezes.|Ao subtrair dois, a própria candidata fica de fora.
juros|II|12.02.01|3|Em um exercício de juros simples, R$ 800 crescem à taxa de 2% ao mês por cinco meses. Qual é o montante?|R$ 880|R$ 80|R$ 816|Por mês são R$ 16, sempre sobre R$ 800. Some R$ 80 de juros ao capital.|Esse é apenas o juro acumulado.|Esse montante cobre só o primeiro mês.
arranjo|II|13.01.01|3|Quatro pessoas concorrem a duas funções distintas, coordenação e relato. Ninguém pode exercer ambas. Quantas duplas funcionais são possíveis?|12|6|16|Há quatro escolhas para coordenar e três restantes para relatar.|A divisão por dois apagaria a distinção entre funções.|Permitir quatro escolhas na segunda função aceitaria a mesma pessoa duas vezes.
sorteio|II|13.02.01|4|Uma urna tem três fichas verdes e duas azuis. Sorteiam-se duas sem reposição. Qual a probabilidade de ambas serem azuis?|1/10|4/25|2/5|A chance começa em 2/5. Após uma azul, fica em 1/4. Multiplique para obter 1/10.|Esse produto mantém a primeira ficha na urna.|A fração considera somente o primeiro sorteio.
mediana|II|14.03.01|3|Os tempos em minutos foram 12, 3, 8, 15 e 7. Qual a mediana?|8|9|12|Ordene 3, 7, 8, 12, 15. O centro é oito.|Nove é a média dos tempos.|Doze fica à direita da mediana.
dispersao|II|14.04.01|3|Uma lista de medições tem variância populacional 4. Se cada medição for triplicada, qual será a nova variância?|36|12|4|Os desvios triplicam e seus quadrados ficam nove vezes maiores. Calcule 4 × 9.|A variância cresce com o quadrado do fator.|Somar uma constante preservaria a variância. Multiplicar por três a modifica.
dados|II|16.01.01|3|Uma série tem dois pontos. Em abril, 98 unidades. Em maio, 100. Um gráfico de barras começa no valor 96. Qual cuidado tomar?|A escala amplia visualmente a diferença de duas unidades.|A produção de maio dobrou.|Abril tinha duas unidades de produção.|As alturas desenhadas são dois e quatro, embora os valores sejam 98 e 100.|A altura da barra dobra, o dado observado não.|Duas unidades são a distância de abril à base desenhada.
amostra|II|16.03.01|4|Um cadastro possui dez valores de espera, oito preenchidos somando 120 minutos e dois ausentes. Ao calcular a média apenas dos tempos conhecidos, qual valor usar?|15 minutos|12 minutos|60 minutos|Divida 120 pelos oito tempos disponíveis e informe que dois faltaram.|Dividir por dez trata ausências como zeros.|O denominador deve contar tempos conhecidos.

unidade|III|18.01.01|2|Um ciclista mantém 36 km/h. Qual é a velocidade em metros por segundo?|10|3,6|129,6|Em uma hora percorre 36.000 metros. Divida por 3.600 segundos.|É o fator de conversão, não o resultado.|Multiplicar por 3,6 converte no sentido contrário.
movimento|III|18.02.01|3|Um robô anda 9 metros para leste e 4 para oeste na mesma reta. Qual seu deslocamento resultante?|5 metros para leste|13 metros para leste|5 metros para oeste|Escolhendo leste positivo, some 9 e −4.|Treze é a distância total percorrida.|O primeiro trecho é maior e aponta para leste.
forca|III|18.03.01|3|Um carrinho de 5 kg acelera a 2 m/s² em trajetória retilínea. Qual o módulo da força resultante?|10 N|2,5 N|0,4 N|Multiplique massa por aceleração, 5 × 2 = 10 newtons.|O quociente da massa pela aceleração não mede força.|Dividir aceleração pela massa inverte a relação.
impulso|III|18.03.02|3|Uma força constante de 12 N atua por 0,5 segundo numa direção fixa. Qual o módulo do impulso dessa força?|6 N·s|24 N·s|12 N·s|O impulso é a força multiplicada pelo intervalo. Meio segundo dá metade de 12.|Dividir pelo tempo não calcula impulso.|Esse impulso exigiria um segundo.
ambiente|III|21.01.01|2|Um levantamento conta todos os indivíduos de uma mesma espécie de garça presentes numa lagoa naquela manhã. Qual conjunto foi contado?|Uma população|Toda a comunidade|Todo o ecossistema|População reúne indivíduos de uma espécie no local e período definidos.|Uma comunidade reúne populações de várias espécies.|Ecossistema também inclui relações com o meio físico.
orientacao|IV|25.01.01|2|Um mapa tem norte para cima. A ponte aparece à esquerda e acima da escola. Em que direção fica a ponte a partir da escola?|Noroeste|Nordeste|Sudoeste|À esquerda fica oeste. Acima fica norte. Combine os dois.|O leste está à direita.|O sul fica para baixo.
densidade|IV|25.03.01|2|Um município fictício tem 84.000 moradores distribuídos em 700 km². Qual a densidade em habitantes por km²?|120|1.200|700|A razão é 84.000 ÷ 700. Cancele dois zeros de ambos os números.|Esse valor corresponderia a uma área dez vezes menor.|Setecentos mede a área total.
demografia|IV|26.03.01|3|Uma cidade teve 500 nascimentos, 300 mortes, 120 chegadas e 180 saídas. Qual o crescimento populacional total no período?|140|200|260|O crescimento natural foi de 200. O saldo migratório foi de −60. Some os dois.|Só o movimento natural foi considerado.|Saíram mais pessoas do que chegaram. O saldo migratório é negativo.
setores|IV|26.04.01|2|Uma cooperativa colhe frutas, fabrica suco e mantém loja própria. Qual etapa corresponde à indústria de transformação?|Fabricar suco|Colher frutas|Vender na loja|A fabricação transforma a matéria-prima em outro produto.|A colheita é produção agrícola.|A venda ao público pertence ao comércio.
concentracaoGeo|IV|26.04.02|4|Parte das fábricas de uma metrópole foi instalada em cidades do interior. A participação da capital na produção estadual caiu. Qual fenômeno o caso ilustra?|Desconcentração industrial no estado|Fim da indústria estadual|Redução obrigatória da produção total|A atividade fabril passou a se distribuir mais pelo território.|Existem fábricas no interior.|Queda de participação é relativa. A produção estadual pode até crescer.
memoria|V|31.01.01|2|Em um computador comum, qual componente guarda temporariamente os dados em uso e perde o conteúdo ao ficar sem energia?|Memória RAM volátil|Unidade SSD|Monitor|A RAM mantém informações do trabalho corrente enquanto alimentada.|O SSD armazena arquivos mesmo desligado.|O monitor apresenta a imagem.
pasta|V|32.01.01|2|No Explorador de Arquivos, uma pasta contém uma subpasta chamada Atas. Para conservar o original e criar uma duplicata em outro local, qual operação usar?|Copiar e colar|Recortar e colar|Renomear|Copiar mantém a pasta original e cria outra no destino.|Recortar e colar move a pasta.|Renomear muda a identificação de uma só pasta.
estilo|V|32.02.01|2|Um documento terá quarenta capítulos no mesmo nível. Qual recurso facilita mudar todos os títulos de uma só vez e organizar o sumário?|Aplicar o mesmo estilo de título aos capítulos|Inserir espaços antes de cada nome|Pintar os títulos manualmente|Ao alterar o estilo, os títulos vinculados acompanham a mudança e podem compor o sumário.|Espaços não criam estrutura de documento.|A pintura isolada não define nível hierárquico.
planilha|V|32.03.01|3|A célula C2 contém a fórmula =A2*$B$1. Qual fórmula resulta ao copiar C2 para C4 na mesma planilha?|=A4*$B$1|=A4*$B$3|=A2*$B$1|A2 desce duas linhas e vira A4. Os dois cifrões mantêm B1 fixa.|A referência absoluta não muda de linha.|A2 é relativa, logo acompanha a cópia.
email|V|33.01.01|2|Ao enviar um aviso coletivo por e-mail, que campo oculta a lista de destinatários nele incluídos dos demais destinatários da mensagem?|Cópia oculta|Cópia|Assunto|O campo Cco envia a mensagem sem expor a lista às demais pessoas.|Em Cc a lista costuma ser visível.|Assunto resume o conteúdo, sem definir destinatários.
coedicao|V|33.03.01|2|Uma equipe precisa sugerir ajustes em arquivo compartilhado, sem editar o texto diretamente. Qual permissão mínima atende quando o serviço oferece os três papéis?|Comentar|Somente visualizar|Editar|Comentários permitem registrar sugestões sem modificar o texto original.|Visualizar não permite inserir os comentários pedidos.|Editar concede mais poderes que o necessário.
intranet|V|34.02.02|2|Um órgão oferece aos servidores um portal restrito de manuais internos com tecnologias web. Que termo descreve essa rede interna?|Intranet|Internet pública|Rede de convidados aberta|Intranet usa tecnologias de rede para acesso interno controlado.|O portal do caso tem acesso restrito aos servidores.|Não foi descrita uma rede aberta a visitantes.
nuvem|V|34.04.01|3|A repartição assina um sistema de agenda pronto, acessado pelo navegador. O fornecedor mantém a aplicação. Qual modelo de serviço predomina?|Software como serviço|Infraestrutura como serviço|Hospedagem de máquinas próprias no órgão|O órgão usa a aplicação pronta, característica de SaaS.|Em infraestrutura como serviço o cliente normalmente administra o sistema instalado.|A manutenção da aplicação cabe ao fornecedor.
privacidade|V|35.01.01|2|Dados foram lidos por alguém sem autorização, sem alteração ou indisponibilidade. Qual propriedade foi diretamente violada?|Confidencialidade|Integridade|Disponibilidade|A leitura indevida rompe o controle de quem conhece a informação.|O enunciado informa que o conteúdo permaneceu sem alterações.|O serviço continuou acessível.
dado|V|36.01.01|2|Uma tabela de inventário contém uma linha por bem. Que campo identifica cada linha sem ambiguidade se não puder se repetir nem ficar vazio?|Número patrimonial exclusivo|Cor do equipamento|Mês de aquisição|A exclusividade permite distinguir até bens idênticos.|Vários bens podem ter a mesma cor.|Bens distintos podem ser comprados no mesmo mês.
dadosMov|V|36.02.01|3|Uma equipe reúne arquivos de duas áreas e uniformiza datas antes de gravar a base consolidada. A qual etapa de ETL corresponde uniformizar as datas?|Transformação|Extração|Carga|A padronização modifica a representação do dado.|A extração recolhe os dados da origem.|A carga grava o resultado no destino.
previsao|V|36.03.01|3|Um sistema aprende com chamados já marcados por setor e indica um setor para cada novo pedido. Qual tarefa supervisionada ocorre?|Classificação|Regressão de valor contínuo|Agrupamento sem rótulos|O resultado é uma categoria aprendida com exemplos rotulados.|O alvo não é uma quantidade numérica contínua.|Os exemplos já têm setores identificados.
organizacao|VI|38.02.01|3|Pelo Decreto-Lei 200/1967, arts. 4º e 5º, qual entidade federal de administração indireta tem personalidade própria e executa atividades típicas da Administração como serviço autônomo criado por lei?|Autarquia|Secretaria de um ministério|Departamento interno|A descrição corresponde à autarquia. Ela possui patrimônio e receita próprios.|A secretaria integra a estrutura de um órgão.|Um departamento não recebe personalidade jurídica própria por divisão interna.
finalidade|VI|38.03.01|4|Em hipótese de ato lesivo ao patrimônio público, a autoridade competente utiliza seu poder para atingir fim diverso do previsto na regra. Que vício descreve a Lei 4.717/1965, art. 2º, parágrafo único, alínea e?|Desvio de finalidade|Incompetência|Vício de forma|A finalidade perseguida se afastou da finalidade normativa, ainda que o agente pudesse agir.|O caso afirma que a autoridade tinha a competência necessária.|A narrativa não aponta falha na formalização.
competencia|VI|38.06.01|3|Uma autoridade federal pretende delegar a subordinado uma matéria de sua competência exclusiva. O que determina o art. 13, III, da Lei 9.784/1999?|A delegação dessa matéria é vedada.|Basta publicar a delegação.|A hierarquia torna a delegação obrigatória.|A exclusividade é uma das vedações à delegação. Observe o qualificativo “exclusiva”.|A publicidade do ato não supera a vedação.|A existência de hierarquia não elimina a restrição legal.
missao|VII|46.04.01|2|Uma escola pública escreve “Existimos para ampliar o acesso de adultos à leitura”. Que elemento de planejamento responde à razão de existir da instituição?|Missão|Visão de futuro|Meta quantitativa|A missão indica a finalidade permanente da organização.|A visão descreve uma situação futura desejada.|A frase não fixa valor ou prazo a atingir.
swot|VII|46.04.01|3|Em uma análise SWOT, o órgão tem equipe experiente e enfrenta um corte externo de repasses. Como classificar esses dois aspectos, nessa ordem?|Força e ameaça|Oportunidade e fraqueza|Força e oportunidade|A experiência é interna e favorável. O corte vem de fora e prejudica o plano.|A oportunidade é externa e a fraqueza é interna.|Uma redução prejudicial de repasses não é favorável.
indicador|VII|47.05.01|3|A meta era responder 95% dos pedidos dentro do prazo. Dos 200 recebidos, 186 foram respondidos a tempo. O que ocorreu?|O desempenho foi de 93%, dois pontos abaixo da meta.|A meta foi superada em 91 pedidos.|O desempenho foi de 95% exatos.|Divida 186 por 200. A meta exigiria 190 respostas, quatro a mais.|95 é um percentual e não um número de pedidos.|Faltaram quatro respostas tempestivas.
competencias|VII|48.01.01|2|Uma equipe precisa operar um sistema novo. O gestor compara as habilidades necessárias com as já demonstradas pelos servidores. O que busca identificar?|Lacunas de competências|Valor de reposição dos equipamentos|Quantidade de cargos vagos|A diferença entre habilidades exigidas e disponíveis orienta capacitação.|Não foram comparados preços de mercado.|Capacidade técnica não corresponde necessariamente a vacância.
retorno|VII|48.02.01|2|Qual devolutiva permite à pessoa localizar o comportamento observado e agir na próxima tarefa?|Nos dois relatórios faltaram datas. Antes do envio, confira o campo de data.|Você precisa ser melhor em tudo.|Seu perfil nunca se ajustará ao setor.|O exemplo identifica a falha e propõe uma ação verificável.|Uma cobrança genérica não indica o que mudar.|A frase rotula a pessoa e não orienta melhoria.
comunicacao|VII|48.03.01|2|Após explicar uma mudança, a chefia pede à equipe que resuma os próximos passos. Que função tem essa resposta no processo de comunicação?|Retorno sobre a compreensão da mensagem|Transmissão inicial da mensagem|Interferência inevitável no canal|O resumo funciona como feedback e permite corrigir interpretações.|A comunicação inicial ocorreu quando a mudança foi explicada.|O pedido de resumo é intencional, não ruído.
clima|VII|48.04.01|3|Uma pesquisa mensal pergunta como a equipe percebe hoje o apoio da liderança e a cooperação. Qual aspecto é observado diretamente?|Clima organizacional|Estrutura formal de cargos|Tempo de serviço|A pesquisa capta percepções atuais do ambiente de trabalho.|Organogramas e atribuições descreveriam a estrutura formal.|O histórico de vínculos forneceria o tempo de serviço.
custo|VIII|53.01.01|3|Uma sala só pode receber uma atividade hoje. Escolheu-se a reunião. A melhor alternativa disponível era uma oficina de leitura. Qual é o custo de oportunidade da decisão?|Benefício da oficina que deixou de ocorrer|Soma dos benefícios de todos os usos imagináveis|Número de cadeiras da sala|Custo de oportunidade corresponde ao valor da melhor alternativa sacrificada.|A sala não comportaria todos os usos simultaneamente.|A quantidade de cadeiras é uma característica do recurso.
saldo|VIII|54.01.01|3|Em exercício simplificado, ativos totalizam R$ 96 mil e obrigações perante terceiros R$ 63 mil. Qual o patrimônio líquido?|R$ 33 mil|R$ 159 mil|R$ 63 mil|Pela equação patrimonial, subtraia 63 de 96 para obter 33 mil.|Somar os dois valores trata uma obrigação como recurso adicional.|Esse valor representa as obrigações perante terceiros.
partidas|VIII|54.02.01|3|Em um lançamento simples, a conta Caixa recebe um débito de R$ 470. Sem outros débitos, qual o total de créditos exigido pelas partidas dobradas?|R$ 470|R$ 235|R$ 940|A soma dos débitos deve igualar a dos créditos no lançamento.|Dividir o débito por dois deixa o registro em desequilíbrio.|Partidas dobradas não significa duplicar o valor monetário.
despesa|VIII|54.05.01|3|Uma empresa paga hoje um aluguel consumido e reconhecido integralmente como despesa no mês passado. Sem juros, qual é o efeito desse pagamento agora?|Diminuem caixa e obrigações no mesmo valor.|O aluguel vira uma segunda despesa.|O caixa aumenta e a obrigação desaparece.|O caixa sai para liquidar a obrigação registrada anteriormente.|Reconhecer outra vez a despesa duplicaria o mesmo consumo.|Pagar representa saída, não entrada de dinheiro no caixa.
integridade|IX|58.01.01|2|O regulamento de uma fila manda seguir a ordem de chegada, com prioridades previamente definidas. Um conhecido sem prioridade pede para passar à frente. Qual conduta respeita o critério impessoal?|Manter a posição de acordo com as regras da fila.|Criar uma preferência por amizade.|Pedir autorização apenas à pessoa imediatamente atrás.|O mesmo critério é aplicado a quem se encontra na mesma condição.|Um vínculo pessoal substituiria o critério declarado.|Um assentimento isolado não altera as regras comuns.
politica|IX|59.01.01|2|Uma cidade testa um programa para reduzir faltas escolares. Qual dado se relaciona mais diretamente ao resultado buscado?|Taxa de faltas dos estudantes atendidos|Quantidade de cartazes impressos|Horas de reunião da equipe|A taxa observa a frequência, embora seja preciso estudar outras causas antes de atribuir efeito.|A impressão mede uma entrega do programa.|Horas de reunião medem esforço empregado.
policia|X|60.01.01|3|Pela Constituição Federal, art. 144, § 1º, inciso IV, qual órgão exerce com exclusividade a função de polícia judiciária da União?|Polícia Federal|Polícia Civil estadual|Polícia Militar estadual|O inciso atribui a função federal à Polícia Federal. A esfera da União é decisiva no enunciado.|A polícia civil integra a estrutura estadual e não exerce a atribuição exclusiva descrita.|A polícia militar tem função de polícia ostensiva e preservação da ordem pública.
conjuga|I|01.08.01|4|Complete com o futuro do subjuntivo de “manter”. “Se a biblioteca ___ o horário, chegaremos a tempo.”|mantiver|manter|manterá|Manter segue ter. Compare “se tiver” e “se mantiver”.|O infinitivo não coincide com esse futuro do verbo irregular.|“Manterá” exprime futuro do indicativo.
registro|I|02.08.05|2|Para uma mensagem formal de confirmação ao cidadão, qual redação usa registro adequado e claro?|Confirmamos o recebimento do seu pedido.|Tá tudo certo, chegou aqui.|A parada já tá com a gente.|A frase nomeia a ação e o objeto em registro formal.|A redução “tá” é coloquial e o objeto fica implícito.|A gíria torna a referência imprecisa nesse contexto.
matriz|II|09.08.01|4|Uma matriz de duas linhas e três colunas multiplica, à direita dela, uma matriz de três linhas e quatro colunas. Qual a dimensão do produto?|Duas linhas e quatro colunas|Três linhas e três colunas|Quatro linhas e duas colunas|Os dois valores internos iguais a três permitem o produto. As dimensões externas dão 2 por 4.|Os valores internos indicam quantas parcelas entram em cada soma.|A ordem de linhas e colunas foi invertida.
mapa|IV|26.01.01|2|No mapa do Brasil, qual dupla reúne estados de regiões diferentes segundo a divisão nas cinco Grandes Regiões do IBGE?|Paraná e São Paulo|Ceará e Pernambuco|Goiás e Mato Grosso|Paraná está no Sul e São Paulo no Sudeste.|Ambos pertencem ao Nordeste.|Ambos ficam no Centro-Oeste.
prefixo|I|06.01.02|2|In “The file is unreadable”, what does “unreadable” mean?|It cannot be read.|It has been read twice.|It is ready for printing.|The prefix un- negates readable. A damaged file can be unreadable.|Reading twice describes repetition.|Being ready for printing concerns another operation.
contrast|I|06.04.01|3|“Although it rained, the play continued.” What does “although” express?|Concession|Purpose|Chronological order|The play continued despite the rain. Portuguese uses “embora”.|A purpose would tell us why the play took place.|The conjunction does not say which event occurred first.
parear|II|11.02.02|3|Ana, Beto e Célia escolheram, cada um, uma cor distinta entre azul, verde e rosa. Beto escolheu azul e Ana recusou verde. Que cor coube a Célia?|Verde|Rosa|Azul|Azul já tem dono. Ana só pode ter rosa. Sobra verde para Célia.|Rosa é a única opção de Ana após a escolha de Beto.|Beto já escolheu azul.
coerencia|II|11.04.02|3|Uma agenda exige que o encontro A termine antes de B e que B termine antes de C. Os eventos não se sobrepõem. Qual condição torna impossível montar a agenda?|C termina antes de A começar.|C ocorre depois de B.|A ocorre antes de C.|A, B e C já estão nessa ordem. Antepor C a A formaria um ciclo.|Essa exigência já estava presente.|A precedência de A sobre C decorre das duas condições.
filtro|II|16.04.01|3|Uma tabela registra A com 40 pontos, B com 55 e C com 75. Um filtro mantém pontuações maiores que 40 e menores ou iguais a 75. Quais linhas ficam visíveis?|B e C|A e B|Somente B|55 supera 40 e 75 está incluído no limite superior.|O limite de 40 é aberto. A deve sair.|“Menores ou iguais” conserva também o próprio 75.
malware|V|35.02.01|2|Um programa malicioso bloqueia o acesso aos documentos e exige resgate para liberá-los. Que classe corresponde ao caso?|Ransomware|Adware|Antivírus|A cobrança de resgate pelo bloqueio é o traço decisivo.|Adware se associa à exibição de publicidade.|Antivírus é uma ferramenta de proteção.
argumento|I|05.02.01|3|Uma redação defende mais bibliotecas móveis para alcançar áreas distantes. Qual argumento sustenta diretamente a tese?|No distrito sem linha de ônibus, o carro-biblioteca atendeu 90 moradores.|O edifício central foi pintado de branco.|A cidade tem três cores em sua bandeira.|O exemplo liga mobilidade e acesso de moradores sem transporte regular.|A cor do prédio não mede alcance territorial.|A informação sobre o símbolo não justifica a tese.
conflito|IX|58.02.01|3|Um regulamento interno manda declarar interesse particular e se afastar da avaliação quando houver benefício próprio. Um avaliador é sócio de uma concorrente. Qual ação cumpre ambas as condições?|Informar a sociedade e sair da avaliação.|Avisar a equipe e continuar pontuando.|Sair em silêncio sem comunicar o vínculo.|Declarar o vínculo e se afastar atende às duas exigências dadas.|Falta interromper a participação no julgamento.|Falta declarar o interesse.
etica|IX|58.02.03|3|De acordo com o anexo do Decreto 1.171/1994, inciso XIV, alínea d, qual é o dever relativo à prestação de contas no Executivo federal?|Não retardar a prestação de contas.|Adiar até que haja reclamação.|Esperar a troca de gestão em qualquer hipótese.|O dever ético vincula a prestação oportuna de contas à gestão de bens e serviços coletivos.|A prestação não depende de reclamação prévia.|Uma mudança de gestão não é autorização geral para atraso.
modelo|VII|47.01.01|3|Um órgão acompanha metas de atendimento e dá autonomia às equipes para escolher meios, respeitando a lei. Qual orientação predomina nesse recorte?|Gestão por resultados|Patrimonialismo|Preferência por vínculos familiares|A combinação de metas, acompanhamento e autonomia enfatiza resultados.|Patrimonialismo envolve confusão entre esfera pública e privada.|A descrição não menciona parentesco.
notice|I|06.05.02|2|O aviso diz “Applications received after Friday will be reviewed next month.” Quando será analisado um pedido recebido no sábado seguinte?|No mês seguinte.|Na sexta anterior.|No próprio sábado.|“After Friday” inclui o sábado e “next month” indica o mês seguinte.|O pedido ainda não havia chegado na sexta anterior.|O aviso adia a análise para outro mês.
planeja|VII|46.02.02|2|A diretoria define os objetivos gerais da instituição para os próximos cinco anos. Em qual nível de planejamento se situa essa decisão?|Estratégico|Operacional|Escala diária de trabalho|Objetivos gerais de longo prazo orientam a instituição como um todo.|O nível operacional detalha a execução de rotinas.|Uma escala organiza tarefas imediatas.
prestacao|VII|47.02.01|3|Uma dirigente divulga metas, explica desvios em audiência e responde pelas decisões. Que conceito reúne a prestação de contas e a responsabilização?|Accountability|Centralização geográfica|Rotatividade de pessoal|A dirigente informa, justifica e se submete à responsabilização pelas escolhas.|O local de trabalho não é o foco do caso.|O texto nada diz sobre saídas e entradas de pessoal.
grafo|V|36.01.02|3|Um sistema precisa representar cidades como nós e rotas como arestas para percorrer conexões. Qual modelo de banco expressa diretamente essa estrutura?|Grafo|Chave e valor sem vínculos explícitos|Arquivo linear de texto sem estrutura|Um grafo trata relações como elementos de primeira classe entre os nós.|Uma simples consulta por chave não descreve adjacências sem modelagem adicional.|Um texto sem relações estruturadas não oferece o modelo pedido.
rigidez|VI|37.01.01|4|A Constituição prevê, no art. 60, votação de emenda em dois turnos em cada Casa e aprovação por pelo menos três quintos de seus membros em ambos. Que característica evidencia um procedimento mais exigente que o de lei ordinária?|Rigidez constitucional|Flexibilidade constitucional|Imutabilidade completa|A alteração é possível mediante rito agravado. Esse é o traço da rigidez.|Uma constituição flexível admitiria alteração pelo procedimento legislativo comum.|O próprio rito de emenda afasta a ideia de impossibilidade total de mudança.
vpl|II|12.05.01|4|Um exercício projeta desembolso de 100 hoje e recebimento único de 121 em um ano. Com desconto de 10% ao ano, qual o valor presente líquido?|10|21|110|Traga o recebimento para hoje. 121 ÷ 1,10 = 110. Retire o desembolso de 100.|Essa diferença usa valores de datas distintas.|O valor presente da entrada ainda precisa ser reduzido pelo investimento.
motivacao|VI|38.03.02|4|Se a decisão em um processo administrativo federal exige motivação, como deve ser essa justificativa segundo o art. 50, parágrafo primeiro, da Lei 9.784/1999?|Expressa, compreensível e coerente com a decisão.|Subentendida e sem indicação de razões.|Obrigatoriamente inédita e sem remissão a parecer anterior.|O dispositivo exige motivação explícita, clara e congruente.|Deixar as razões implícitas impede verificar a justificativa exigida.|A lei admite declarar concordância com fundamentos anteriores, que passam a integrar o ato.
balanco|VIII|54.04.01|3|Qual demonstração contábil apresenta ativos, passivos e patrimônio líquido em uma data determinada?|Balanço patrimonial|Demonstração do resultado do exercício|Demonstração dos fluxos de caixa|O balanço retrata a posição patrimonial e financeira naquela data.|O resultado acompanha receitas e despesas de um período.|Os fluxos evidenciam entradas e saídas de caixa ao longo do período.
capital|II|12.01.01|2|Num exercício, um capital de R$ 450 virou R$ 486 ao final de um período. Qual a taxa de juros desse período?|8%|36%|7,41%|A diferença de R$ 36 dividida pelos R$ 450 iniciais resulta em 0,08.|36 é o acréscimo em reais.|O quociente usou o montante final no denominador.
desconto|II|12.03.01|3|Um título de valor nominal 1.000 recebe desconto comercial simples de 2% ao mês por três meses. Qual o valor líquido?|940|60|980|O desconto comercial usa o nominal. Retire 1.000 × 0,02 × 3 = 60.|Esse é o desconto, antes de subtrair do nominal.|A conta considerou somente um mês.
sac|II|12.04.01|3|Em um exercício pelo sistema de amortização constante, um principal de 6.000 é quitado em doze prestações. Quanto do principal é amortizado na terceira prestação?|500|1.500|2.000|Divida o principal pelo número de parcelas. A amortização se mantém em 500 por parcela.|É a soma das amortizações até o terceiro pagamento.|O divisor é o número total de prestações, não a posição da parcela.
navegador|V|34.03.01|2|Uma pessoa abre uma janela de navegação privada. Qual cuidado continua necessário?|Controlar os arquivos salvos no dispositivo.|Supor que a rede desconhece toda navegação.|Tratar cada site visitado como automaticamente confiável.|Downloads podem continuar no aparelho após fechar a janela.|O modo privado não garante anonimato perante a rede.|Esse modo não certifica a legitimidade de páginas.
causa|I|02.05.01|2|“O servidor adiou a vistoria porque chovia.” Que relação a segunda oração estabelece com a primeira?|Causa|Finalidade|Comparação|A chuva explica o adiamento. Pergunte “por que adiou?”.|Uma finalidade apontaria o objetivo pretendido.|Não se confrontam características de dois elementos.
deprecia|VIII|54.03.01|3|Um equipamento custou 52 mil, tem valor residual de 4 mil e vida útil de oito anos. Pelo método linear, quanto se deprecia em um ano completo?|6 mil|6,5 mil|4 mil|A base depreciável é 52 − 4 = 48 mil. Divida por oito anos.|Essa conta não deduz o residual.|O valor residual é a parcela que se espera obter ao final.
debito|VIII|54.05.02|3|Um registro contábil debita duas contas em 140 e 260. Há um crédito de 180 e outro a apurar. Qual valor equilibra o lançamento?|220|400|580|Débitos totalizam 400. Subtraia o crédito conhecido, ficando 220.|É o total dos créditos necessários, incluindo o já registrado.|Somar o crédito conhecido aos débitos aumenta o desequilíbrio.
casp|VIII|55.01.01|3|Segundo o art. 89 da Lei 4.320/1964, a contabilidade pública também evidencia fatos ligados a qual área, além da orçamentária, financeira e industrial?|Patrimonial|Eleitoral|Diplomática|O patrimônio faz parte da abrangência expressa no dispositivo.|Administração eleitoral não é a categoria que completa a enumeração do artigo.|A categoria diplomática não integra essa enumeração.
registroOrc|VIII|55.02.01|3|Para controlar o orçamento, foram registrados créditos vigentes de 400 e empenhos válidos de 270, sem outros ajustes. Qual saldo de crédito permanece disponível?|130|670|270|No controle orçamentário, retire o valor já empenhado dos créditos vigentes. O art. 90 da Lei 4.320/1964 trata desses registros.|Somar empenhos a créditos aumentaria indevidamente o saldo.|É o valor comprometido, não o restante.
variacao|VIII|55.03.01|3|Uma entidade pública recebe gratuitamente um equipamento e reconhece de imediato um ativo de 20 mil, sem obrigação associada ou outra alteração. Como varia seu patrimônio líquido?|Aumenta em 20 mil.|Permanece inalterado.|Diminui em 20 mil.|A relação entre ativos e passivos mostra acréscimo líquido de 20 mil no cenário dado.|A ausência de pagamento não impede aumento do ativo.|O equipamento foi recebido, não baixado.
dvp|VIII|55.04.01|3|Pelo art. 104 da Lei 4.320/1964, qual demonstração apura o resultado patrimonial mostrando alterações dependentes ou independentes da execução orçamentária?|Demonstração das Variações Patrimoniais|Balanço Orçamentário|Demonstração dos Fluxos de Caixa|A DVP reúne alterações patrimoniais e evidencia o resultado patrimonial do exercício.|O balanço orçamentário confronta previsão e realização orçamentárias.|A demonstração dos fluxos se concentra nos movimentos de caixa.
orcamento|VIII|55.04.02|3|Em um balanço orçamentário, a receita prevista é 950 e a realizada é 910. Qual foi o comportamento da arrecadação em relação à previsão?|Insuficiência de 40|Excesso de 40|Insuficiência de 910|A receita realizada ficou 950 − 910 = 40 abaixo da previsão. Compare os valores como orienta o art. 102 da Lei 4.320/1964.|Um excesso exigiria arrecadar mais do que a previsão.|910 indica quanto foi arrecadado.
capacidade|II|08.07.01|3|Um reservatório tem 480 litros e está com 60% da capacidade. Quanto falta para enchê-lo?|320 litros|192 litros|800 litros|Se 480 correspondem a 60%, a capacidade é 480 ÷ 0,60 = 800 litros. Subtraia os 480 atuais.|Aplicar 40% ao volume atual usa uma base menor que a capacidade.|Essa é a capacidade inteira.
etapas|II|08.07.01|6|De um orçamento, 30% foram para obras. Usou-se um terço do restante com equipamentos. A verba livre ficou 1.200 abaixo da metade do orçamento original. Qual era o orçamento?|36.000|18.000|12.000|A parte livre é 7/10 × 2/3 = 7/15. A diferença até 1/2 equivale a 1/30 do todo. Multiplique 1.200 por 30.|Este valor trata a diferença como 1/15, o dobro da correta.|Dez por cento seriam 1.200 nessa base, mas faltou apenas 1/30 do total.
pondera|II|08.07.01|7|Duas unidades A e B recebem pedidos. A resolve 80% dos seus e B resolve 50% dos seus. Juntas resolvem 68%. Se 1/4 dos pedidos de A fosse transferido para B, sem mudar o total nem as taxas de cada unidade, qual seria a taxa conjunta?|63,5%|60,5%|65%|Dos 30 pontos de diferença entre taxas, a média supera B em 18. Logo A recebe 18/30 = 60% dos pedidos. Transferir um quarto dessa parcela desloca 15% do total e reduz a média em 0,15 × 30 = 4,5 pontos.|Subtrair 7,5 pontos usaria um quarto de todos os pedidos, em vez de um quarto dos de A.|A média simples exigiria que cada unidade recebesse metade dos pedidos. Após a mudança, A recebe 45%.
`
const sources={
 organizacao:'decreto-lei/del0200.htm',finalidade:'leis/l4717.htm',competencia:'leis/l9784.htm',
 motivacao:'leis/l9784.htm',rigidez:'constituicao/constituicao.htm',policia:'constituicao/constituicao.htm',
 etica:'decreto/d1171.htm',casp:'leis/l4320.htm',registroOrc:'leis/l4320.htm',dvp:'leis/l4320.htm',orcamento:'leis/l4320.htm'
}
const difficulty=['','Localizar','Reconhecer','Aplicar','Relacionar','Combinar etapas','Reconstruir condições','Transferir entre cenários']
export const skillsBank=material.trim().split(/\n+/).map(line=>{
 const [code,axis,key,n,prompt,...pairs]=line.split('|')
 const [d,m,t]=key.split('.'),module='D'+d+'.M'+m,topic=module+'.T'+t,level=Number(n)
 const answer=Array.from(code).reduce((x,c)=>x*2+c.charCodeAt(0),0)%3
 const reorder=offset=>[0,1,2].map(i=>pairs[offset+(i+3-answer)%3])
 return {id:'H091.'+code,axis,topic,module,level,prompt,options:reorder(0),answer,why:reorder(3),
   version:1,family:'HAB.'+code,origin:'Autoral · diagnóstico',review:'Parecer externo pendente',
   format:'3 alternativas',demand:difficulty[level],source:sources[code]?'https://www.planalto.gov.br/ccivil_03/'+sources[code]:null}
})

// Banco adicional da versão 0.9.2. O banco original é mantido à parte para
// reconstruir exatamente as séries de questões iniciadas na edição anterior.
const references092={
 cf:'constituicao/constituicao.htm',decreto:'_ato2019-2022/2019/decreto/d9758.htm',lc95:'leis/lcp/lcp95.htm',pnma:'leis/l6938.htm',
 sus:'leis/l8080.htm',sus2:'leis/l8142.htm',libras:'leis/2002/l10436.htm',lbi:'_ato2015-2018/2015/lei/l13146.htm',
 lgpd:'_ato2015-2018/2018/lei/l13709.htm',lai:'_ato2011-2014/2011/lei/l12527.htm',proc:'leis/l9784.htm',cp:'decreto-lei/del2848compilado.htm',
 cpp:'decreto-lei/del3689compilado.htm',cc:'leis/2002/l10406compilada.htm',cpc:'_ato2015-2018/2015/lei/l13105.htm',clt:'decreto-lei/del5452.htm',
 prev:'leis/l8213cons.htm',loas:'leis/l8742.htm',ctn:'leis/l5172compilado.htm',orc:'leis/l4320.htm',serv:'leis/l8112cons.htm',
 cadh:'decreto/d0678.htm',arq:'leis/l8159.htm',cdc:'leis/l8078compilado.htm',susp:'_ato2015-2018/2018/lei/l13675.htm',
 lindb:'decreto-lei/del4657compilado.htm',conc:'leis/l8987cons.htm',lic:'_ato2019-2022/2021/lei/l14133.htm',
 est:'_ato2015-2018/2016/lei/l13303.htm',imp:'leis/l8429.htm',anti:'_ato2011-2014/2013/lei/l12846.htm',
 jec:'leis/l9099.htm',etica:'decreto/d1171.htm',lep:'leis/l7210.htm',ctb:'leis/l9503compilado.htm',civil:'_ato2011-2014/2012/lei/l12608.htm',
 pc:'_ato2023-2026/2023/lei/l14735.htm',maria:'_ato2004-2006/2006/lei/l11340.htm',sigilo:'leis/lcp/lcp105.htm',eca:'leis/l8069.htm',dl200:'decreto-lei/del0200.htm',
 pix:'https://www.bcb.gov.br/estabilidadefinanceira/pix-sobre',guia:'https://www.gov.br/ouvidorias/pt-br/prevencao-e-enfretamento-assedio-discriminacao/guia-lilas',
 cnj:'https://atos.cnj.jus.br/atos/detalhar/3460',stf:'https://portal.stf.jus.br/jurisprudenciaRepercussao/verAndamentoProcesso.asp?incidente=3832832&numeroProcesso=608588&numeroTema=656',
 manual:'https://www.gov.br/pt-br/servicos/consultar-o-manual-de-redacao-da-presidencia-da-republica'
}
const material092=`
01.01.01 2 Em ordem alfabética, que pasta vem antes das outras duas?|Carla|Carlos|Carmo|Após Car, compare l e m. Entre as duas com l, o a vem antes do o.|Carlos termina em os após Carl, o que o coloca depois de Carla.|O m de Carmo vem depois do l de Carla.
01.01.02 2 Em “chuva”, quantas letras e quantos fonemas há na pronúncia usual?|5 e 4|5 e 5|4 e 4|As cinco letras registram quatro sons. Ch representa um fonema.|O dígrafo ch não produz dois fonemas.|O c e o h continuam sendo duas letras.
01.01.03 1 “A sala abriu. Entrem agora.” Quantas frases há no aviso?|Duas|Uma|Cinco|Cada ponto encerra uma mensagem completa.|Compartilhar o assunto não une as frases.|Cinco é a quantidade de palavras.
01.01.04 2 Um verbete apresenta “manga, s.f.”. O que a marca informa?|Substantivo feminino|Sentido figurado|Som fechado|A indicação classifica a palavra e dá seu gênero.|Essa seria uma indicação de uso, como fig.|A marca não descreve pronúncia.
01.02.01 2 Qual é a divisão silábica de “telhado”?|te-lha-do|tel-ha-do|te-lhad-o|O dígrafo lh começa junto a segunda sílaba.|Lh não se divide em sons separados.|O d integra o ataque da sílaba do.
01.02.02 1 Como se classifica “abacate” pelo número de sílabas?|Polissílaba|Trissílaba|Dissílaba|Separe a-ba-ca-te. São quatro sílabas.|Essa classe exige três sílabas.|Dissílabas têm só dois núcleos silábicos.
01.02.03 2 Em qual palavra há hiato?|moeda|caixa|noite|Em mo-e-da, as vogais o e e pertencem a sílabas diferentes.|Na divisão cai-xa, ai forma um ditongo.|Na divisão noi-te, oi fica na primeira sílaba.
01.02.04 2 Na pronúncia padrão de “rubrica”, qual sílaba é tônica?|bri|ru|ca|A palavra é paroxítona, com força na penúltima sílaba.|Essa leitura tornaria a palavra proparoxítona.|A sílaba final é átona.
01.03.02 1 Que trecho respeita a grafia de nome de cidade e de mês no meio de uma frase?|em Recife, em abril|em recife, em abril|em Recife, em Abril|A cidade é nome próprio. O mês se escreve com inicial minúscula.|Recife designa uma cidade específica.|Na escrita corrente, abril dispensa a inicial maiúscula.
01.03.03 3 Que grafia resulta da união de “anti” e “inflamatório”?|anti-inflamatório|antiinflamatório|antinflamatório|O prefixo termina na mesma vogal que inicia a base. Use hífen.|As duas letras i precisam de separação.|Não elimine um i para juntar os elementos.
01.03.04 3 Complete “Quero conhecer o ___ da demora”.|porquê|por que|porque|O artigo o antecede um substantivo com sentido de motivo.|A forma separada caberia em “Não sei por que demorou”.|A conjunção introduziria uma explicação.
01.03.05 2 A cerimônia começará daqui ___ quinze minutos. O que preenche a lacuna?|a|há|à|O intervalo aponta para o futuro e pede a preposição a.|Há expressaria tempo já decorrido.|Não existe artigo feminino antes de quinze minutos.
01.04.02 2 Qual palavra é oxítona mesmo sem acento gráfico?|papel|janela|pasta|Em pa-pel a última sílaba é forte.|A força está em ne, a penúltima sílaba.|Em pas-ta a primeira sílaba é tônica.
01.05.01 3 Em “falávamos”, que segmento marca primeira pessoa do plural?|mos|va|fal|A terminação mos corresponde ao sujeito nós.|Va assinala o pretérito imperfeito do indicativo.|Fal é a base lexical da família verbal.
01.05.02 4 “Infelizmente” admite retirar “in” ou “mente” e manter uma palavra existente. Qual processo explica isso?|Derivação prefixal e sufixal|Parassíntese|Composição|Felizmente e infeliz existem. Os dois afixos podem atuar separadamente.|Na parassíntese a formação depende dos dois afixos simultâneos.|In e mente atuam como afixos dessa base.
01.05.03 2 Que processo une “guarda” e “roupa” em “guarda-roupa”?|Justaposição|Aglutinação|Derivação regressiva|As duas bases conservam a estrutura sonora.|Não há perda sonora que funda os radicais.|Não se retirou uma terminação para formar um nome.
01.05.04 3 Uma equipe usa “PDF” pelas iniciais de uma expressão inglesa. Como se chama esse recurso?|Sigla|Onomatopeia|Aumentativo|As iniciais representam grupos de palavras.|A forma não imita um som do ambiente.|Não há sufixo que expresse grau.
01.06.01 2 Em “aquela pequena mudança”, qual é o núcleo nominal?|mudança|aquela|pequena|O nome mudança identifica a entidade mencionada.|O demonstrativo delimita qual mudança.|O adjetivo atribui uma característica ao nome.
01.06.02 3 Em “Espere só um minutinho”, que efeito pode produzir o diminutivo?|Atenuar o pedido|Medir exatamente trinta segundos|Multiplicar o tempo de espera|Ao apresentar o tempo como pequeno, a fala suaviza a solicitação.|O sufixo não estabelece fração exata de minuto.|Não se indica que a espera aumentou.
01.06.03 2 Em “A equipe de apoio chegou cedo”, qual expressão modifica o substantivo “equipe”?|de apoio|chegou cedo|cedo|A locução especifica a função da equipe.|Esse trecho forma o predicado da oração.|O advérbio situa a chegada no tempo.
01.06.04 2 Qual trecho usa uma forma verbal como substantivo?|O caminhar de Ana|Ana vai caminhar|Ana quer caminhar|O artigo o apresenta caminhar como nome de atividade.|Vai caminhar forma uma locução verbal.|O infinitivo exprime a ação desejada por Ana.
01.06.05 3 O relato passa de “um envelope” a “o envelope”. Qual é a leitura mais natural na ausência de outro envelope?|Retomada do objeto já citado|Introdução obrigatória de outro objeto|Indicação de posse do narrador|O artigo definido permite identificar o referente apresentado antes.|A troca de artigo não obriga a duplicar o referente.|O artigo definido não informa o proprietário.
01.07.01 2 Em “Ninguém retirou a senha”, como se classifica “ninguém”?|Pronome indefinido|Pronome possessivo|Pronome interrogativo|O termo nega a existência de pessoa que tenha realizado a ação.|Não relaciona a senha a um possuidor.|A frase declarativa não solicita identificação.
01.07.03 3 Qual frase segue a colocação pronominal formal em contexto de negação?|Nunca nos avisaram.|Nunca avisaram-nos.|Nos nunca avisaram.|O advérbio negativo imediatamente antes do verbo atrai o pronome.|A ênclise desconsidera o elemento atrativo.|O pronome átono não deve iniciar essa frase formal.
01.07.04 4 Qual construção com particípio está adequada à escrita formal?|Não os tinham chamado.|Não tinham chamado-os.|Não tinham os chamado-os.|Não atrai os para antes do auxiliar tinham.|Evite prender pronome átono ao particípio chamado.|O objeto está repetido e ligado indevidamente ao particípio.
01.08.04 3 Complete uma hipótese irreal no presente. “Se houvesse tempo, nós ___ o texto agora.”|releríamos|releremos|relíamos ontem|O imperfeito do subjuntivo se articula com o futuro do pretérito.|O futuro do presente caberia com “se houver”.|Ontem entra em conflito com agora.
01.09.01 1 “Embora chovesse, a feira abriu.” Que relação o conector expressa?|Concessão|Finalidade|Condição necessária|A chuva era um obstáculo que não impediu a abertura.|Chover não era a finalidade da feira.|A chuva não é requisito para abrir a feira.
01.09.02 3 Em qual frase “meio” funciona como advérbio de intensidade?|Elas ficaram meio confusas.|Comprei meio quilo.|Faltava meia hora.|Meio modifica o adjetivo e equivale a um pouco.|Antes de quilo, meio indica uma fração.|Meia quantifica o substantivo hora.
01.10.01 2 Quantas orações há em “A luz piscou e o gerador parou”?|Duas|Uma|Três|Piscou e parou constituem núcleos de orações distintas.|Os verbos não formam uma locução.|A conjunção e não cria uma terceira ação verbal.
01.10.02 2 Em “Há vagas no turno da manhã”, como se analisa o sujeito?|Oração sem sujeito|Sujeito simples, vagas|Sujeito oculto, eles|Haver no sentido de existir é impessoal.|Vagas complementa o verbo haver nessa construção.|A frase não recupera pessoa que executa a ação.
01.10.03 3 Em “Os relatórios parecem completos”, qual é o núcleo do predicado nominal?|completos|parecem|relatórios|Completos é o predicativo que caracteriza o sujeito.|Parecem liga o sujeito à característica.|Relatórios é núcleo do sujeito.
01.10.04 3 “Os técnicos julgaram a rota insegura.” Na leitura em que houve um julgamento de segurança, que termo “insegura” caracteriza?|a rota|os técnicos|a ação de julgar|A avaliação recai sobre o objeto direto, a rota.|A concordância feminina singular afasta técnicos.|A palavra descreve um nome, não a maneira de julgar.
01.10.05 2 Em “O atendente entregou o cartão ao visitante”, quais são os complementos de entregar?|Objeto direto e objeto indireto|Dois objetos diretos|Apenas objeto indireto|O cartão é o que se entrega e ao visitante indica o destinatário.|O destinatário é introduzido pela preposição a.|Essa análise omite a coisa entregue.
01.11.02 3 Desenvolva “Ao ouvir o sinal, saiam” conservando o sentido temporal.|Quando ouvirem o sinal, saiam.|Embora ouçam o sinal, saiam.|Para ouvirem o sinal, saiam.|Quando preserva o momento de saída.|Embora introduz uma concessão.|Para muda tempo para finalidade.
01.11.04 4 Em “A rua onde moro alagou”, que substituição preserva o vínculo com lugar?|em que|aonde|cuja|Morar nessa rua pede em. O relativo retoma rua.|Aonde incluiria a preposição a, ligada a direção.|Cuja estabeleceria relação de posse com outro nome.
01.11.05 3 Qual construção apresenta voz passiva sintética?|Alugam-se salas.|Precisa-se de porteiros.|Vive-se bem aqui.|Salas são alugadas. O verbo concorda com salas.|Precisar de é transitivo indireto. O sujeito é indeterminado.|O verbo intransitivo não permite essa passagem à passiva.
01.13.01 2 Em “Ela é favorável ___ acordo”, que forma completa a frase com artigo definido?|ao|do|pelo|Favorável rege a. A mais o produz ao.|De não é a preposição pedida por favorável.|Pelo traz por, inadequado à regência dada.
01.13.02 3 Na norma formal, qual frase usa “aspirar” com sentido de desejar?|O servidor aspira ao cargo.|O servidor aspira o aroma.|O aparelho aspira o pó.|No sentido de almejar, o verbo rege a.|O complemento sem preposição denota inalação do aroma.|A ação do aparelho é sugar uma substância.
01.15.02 1 Qual tema aproxima “urna, eleitor, votação e apuração”?|Processo eleitoral|Trânsito urbano|Previsão do tempo|As palavras designam participantes e etapas de uma eleição.|Faltam referências à circulação de pessoas e veículos.|Nenhum termo trata de fenômenos meteorológicos.
02.01.01 2 “De segunda a sexta, até 16 h, com documento.” Quem atende às duas condições de entrada?|Bia, quarta às 15 h com RG|Caio, sexta às 17 h com RG|Lia, terça às 14 h sem documento|O dia, o horário e o documento atendem ao aviso.|O documento não amplia o limite de horário.|Estar no horário não dispensa o documento.
02.03.02 2 No gráfico “Atendimentos em centenas”, o valor de julho é 3,5. Quantos atendimentos houve?|350|35|3.500|Multiplique 3,5 por 100, a unidade do eixo.|Esse produto usa dezenas.|O cálculo com milhares exagera a escala.
02.03.03 3 Um aviso transforma “Quem espera sempre alcança” em “Quem separa sempre recicla”. Que recurso usa?|Alusão com reformulação|Transcrição literal|Definição técnica|O ritmo do ditado reconhecível serve a um novo tema.|Os verbos foram modificados.|O texto persuade sem definir o processo de reciclagem.
02.06.02 3 “Toda vaga de manhã exige cadastro. A vaga de Ivo exige cadastro.” O que se conclui sobre o turno?|Permanece desconhecido|É necessariamente matutino|É necessariamente noturno|Outros turnos também podem exigir cadastro.|A condição necessária foi tomada como suficiente.|Nada exclui vagas da manhã.
02.07.01 2 “O bairro precisa de uma biblioteca, pois a mais próxima fica a 30 km.” Qual a função da distância?|Justificar a reivindicação|Apresentar uma objeção|Anunciar um prazo|A dificuldade de acesso apoia o pedido.|O dado reforça a ideia defendida.|Quilômetros não medem o tempo previsto.
02.07.02 3 Após ouvir dois colegas, um autor afirma que todo o município concorda. Qual é o ponto frágil?|Generalização sem amostra adequada|Excesso de opiniões divergentes|Contradição entre os dois relatos|Dois colegas não representam necessariamente a população.|O relato não menciona discordância.|Ambos podem concordar entre si.
02.07.03 3 Ana prefere ônibus por preço. Rui prefere metrô por velocidade. Qual dado compara as opções pelo critério de Ana?|Custo total do mesmo trajeto em cada meio|Tempo médio de espera|Número de passageiros|As tarifas e integrações permitem comparar a despesa.|Espera está ligada ao critério de Rui.|Lotação não revela o valor da passagem.
02.08.01 1 Uma biblioteca envia aos leitores um aviso pelo rádio. Qual é o canal?|Rádio|Biblioteca|Leitores|O rádio transmite a mensagem.|A biblioteca emite o aviso.|Os leitores são os destinatários.
02.08.02 2 Em “Proteja o acervo. Devolva os livros na data combinada”, que função predomina?|Apelativa|Metalinguística|Fática|Os verbos solicitam uma ação do leitor.|Não há explicação do código linguístico.|A intenção vai além de verificar o canal.
03.01.01 2 Um texto alterna falas com nomes dos personagens e indicações de cena. Que organização predomina?|Dramática|Lírica|Dissertativa|Falas e rubricas orientam a representação.|A expressão subjetiva não organiza o trecho.|Não há defesa de uma tese.
03.01.02 3 “Ouvi a porta. Do quarto, não podia ver quem saíra.” Qual limite o narrador admite?|Desconhece a identidade de quem saiu|Desconhece a própria localização|Desconhece se houve som|O campo de visão restringe a informação disponível.|Ele informa estar no quarto.|O primeiro verbo registra percepção auditiva.
03.01.03 2 Versos terminam em “mar, rua, luar, lua”. Considerando a rima final, qual o esquema?|ABAB|AABB|ABBA|Mar rima com luar e rua com lua.|A primeira e a segunda terminações não rimam.|Mar e lua não formam o par externo.
03.01.04 3 Um romance é recriado como peça em prosa. Qual mudança ocorreu?|Passagem da narrativa à forma dramática|Passagem obrigatória à escrita em versos|Supressão necessária do conflito|O texto foi adaptado para outra organização de gênero.|A peça está expressamente em prosa.|O conflito pode sustentar também uma peça.
03.02.01 2 Qual sequência respeita a cronologia literária portuguesa?|Trovadorismo, Classicismo, Romantismo|Romantismo, Trovadorismo, Classicismo|Classicismo, Romantismo, Trovadorismo|As cantigas medievais antecedem o Classicismo e o Romantismo.|O Romantismo é posterior ao período medieval.|O Trovadorismo não encerra a sequência.
03.02.02 3 Uma cantiga medieval põe uma voz feminina em diálogo com o mar sobre o amado ausente. Que modalidade sugere?|Cantiga de amigo|Soneto clássico|Crônica histórica|A voz feminina e o diálogo com a natureza são pistas conjugadas.|Faltam a época e a forma fixa do soneto clássico.|O trecho não narra uma sequência de fatos históricos.
03.02.03 2 Quem organiza vozes poéticas como as de Ricardo Reis e Álvaro de Campos?|Fernando Pessoa|Luís de Camões|Eça de Queirós|Reis e Campos são heterônimos de Pessoa.|Camões pertence ao Classicismo português.|Eça se destaca na prosa realista do século XIX.
03.03.01 3 Conflito entre vida espiritual e desejo material, antíteses e linguagem elaborada em poema colonial aproximam-no de qual tendência?|Barroco|Modernismo|Realismo oitocentista|A tensão de opostos é recorrente na estética barroca.|O movimento modernista brasileiro surge no século XX.|A época colonial e os recursos indicados afastam essa opção.
03.03.02 3 Um romance oitocentista ironiza o casamento por interesse e desfaz a idealização do herói. Que leitura essas pistas apoiam?|Crítica realista às convenções sociais|Exaltação irrestrita do amor ideal|Celebração épica de uma conquista|A ironia expõe a motivação econômica.|A convenção amorosa é questionada.|O conflito social não relata conquista heroica.
03.04.01 3 Qual proposta se associa à fase inicial do Modernismo brasileiro?|Experimentar o verso livre e a fala cotidiana|Restaurar a métrica fixa como única forma|Eliminar as variedades brasileiras da escrita|Experimentação e incorporação da oralidade marcam a ruptura.|Uma regra única contraria a liberdade formal.|O movimento valorizou usos locais da língua.
03.04.02 4 Uma antologia inclui escritoras negras como autoras e apresenta dados de publicação. Que análise isso permite?|Investigar autoria e circulação editorial|Confundir toda personagem com a autora|Deduzir que todas têm a mesma experiência|Autoria e acesso à publicação são dimensões observáveis.|A primeira pessoa pode ser uma construção literária.|Identidade compartilhada não torna experiências idênticas.
03.04.03 3 Uma seleção literária considera só livros distribuídos na capital. Qual viés é possível?|Sub-representar edições de circulação regional|Assegurar a presença de todas as regiões|Medir a qualidade estética diretamente|A disponibilidade local condiciona a lista.|O critério pode excluir obras de outros circuitos.|Distribuição não mede mérito estético.
03.05.01 3 Em um folheto para leitura em voz alta há rima e refrão. Que relação com a circulação é plausível?|Facilitar a memorização oral|Impedir a repetição pelo público|Provar que o autor era anônimo|Ritmo recorrente ajuda a antecipar e recordar versos.|O refrão favorece a participação.|O recurso não identifica a autoria.
03.05.02 2 “Esperei o trem. Esperei o dia. Esperei a coragem.” Que recurso enfatiza a espera?|Anáfora|Eufemismo|Onomatopeia|Esperei se repete no início das frases.|Não se suaviza uma expressão desagradável.|Não aparece imitação de som.
03.05.03 2 Uma romancista escreve “Fui marinheiro por quarenta anos”. Quem faz essa declaração no relato?|O narrador em primeira pessoa|A autora em depoimento comprovado|O leitor da obra|A forma fui sinaliza a voz que narra.|A frase de ficção não prova uma biografia.|O leitor recebe a declaração.
03.05.04 3 “Lia dobrou o bilhete sem abri-lo.” O que o trecho permite afirmar?|Lia dobrou o papel|Lia conhecia o conteúdo|Lia rejeitou a proposta|O ato de dobrar é explícito.|Ela pode ou não ter lido antes.|Nada revela o assunto do bilhete.
04.01.01 1 Qual instrução para o público indica ação e prazo com precisão?|Envie o pedido até 8 de maio.|Providencie em tempo hábil.|Proceda oportunamente.|A pessoa sabe o que enviar e até quando.|Tempo hábil deixa o prazo em aberto.|O verbo genérico não especifica a tarefa.
04.02.01 2 No ofício, qual campo antecipa em poucas palavras o conteúdo tratado?|Assunto|Fecho|Assinatura|O assunto orienta a leitura do documento.|O fecho encerra a comunicação.|A assinatura identifica o responsável.|manual
04.02.02 3 No padrão ofício, um único órgão envia o mesmo expediente a vários destinatários. Que denominação cabe?|Ofício circular|Ofício conjunto|Ofício conjunto circular|Circular indica multiplicidade de destinatários.|Conjunto pressupõe mais de um remetente.|Faltam os vários órgãos remetentes.|manual
04.02.03 3 Uma prova exige expressamente certa edição de um manual. Qual fonte conferir para responder sobre o padrão nela previsto?|A edição indicada e suas correções aplicáveis|A primeira edição encontrada|Um resumo sem data|O recorte do comando delimita a referência.|Outra edição pode usar regras distintas.|A ausência da data impede situar o resumo.
04.03.01 2 Em “Senhora Diretora, solicitamos...”, que função exerce a expressão inicial?|Vocativo|Fecho|Identificação do signatário|A expressão chama a destinatária diretamente.|O fecho aparece ao terminar a mensagem.|A diretora é interlocutora, não a pessoa que assina.
04.03.02 3 Pelo art. 2º do Decreto 9.758/2019, qual forma usar para agente público federal abrangido pela regra geral?|Senhor|Vossa Magnificência|Digníssimo|O decreto prevê senhor, com flexão pertinente.|Esse tratamento cerimonioso não é o previsto na regra geral.|A forma honorífica não atende ao decreto.|decreto
04.04.01 2 Qual instrumento registra as deliberações de uma reunião?|Ata|Convite|Requerimento|A ata documenta o que ocorreu e foi decidido.|O convite antecede o encontro.|O requerimento formaliza um pedido.
04.04.02 3 Qual registro permite cobrar a execução de uma providência deliberada?|Decisão, responsável e prazo|Apenas a lista de presença|Apenas a duração da sessão|A combinação mostra o que fazer, quem faz e até quando.|Presença não identifica quem recebeu a tarefa.|O tempo da reunião não fixa o prazo de execução.
04.05.01 3 Que envio favorece a leitura de um anexo por tecnologia assistiva?|Arquivo com texto selecionável e títulos estruturados|Fotografia do texto sem descrição|Imagem com letras minúsculas|A estrutura facilita localizar e ouvir as seções.|A fotografia isolada pode não oferecer texto acessível.|O tamanho reduzido agrava a dificuldade de leitura.
04.05.02 3 Qual ação descreve a consolidação legislativa, conforme a LC 95/1998?|Integrar normas pertinentes em um diploma sem mudar o alcance das regras|Criar uma obrigação inédita por simples compilação|Excluir regra vigente apenas por ser antiga|A integração organiza as normas preservando o conteúdo normativo.|Uma obrigação nova extrapola a consolidação.|Antiguidade não equivale a revogação.|lc95
04.05.03 3 Pela LC 95/1998, qual unidade subdivide o inciso?|Alínea|Artigo|Capítulo|O art. 10 organiza incisos em alíneas e estas em itens.|O artigo pode conter incisos, não o contrário.|O capítulo reúne divisões superiores.|lc95
05.01.02 3 Um texto de 20 linhas tem três quesitos de igual peso. Qual plano reduz o risco de omissão?|Reservar espaço para os três e conferir a cobertura|Usar 19 linhas só na introdução|Tratar exclusivamente do primeiro quesito|O planejamento distribui a resposta pelo que será avaliado.|Sobraria uma linha para os três pontos.|Dois quesitos ficariam sem resposta.
05.01.03 3 Em 30 entrevistas locais, 18 pessoas elogiaram a espera. Qual formulação respeita a evidência?|Na amostra, 60% elogiaram a espera.|Todo o país está satisfeito.|O serviço causou a opinião favorável.|Dividir 18 por 30 dá 60% dos entrevistados.|Não há base para generalização nacional.|A pesquisa descreve opiniões, sem testar causas.
05.02.02 3 Após definir um problema, qual parágrafo faz o argumento avançar?|Explica uma causa com evidência|Repete a definição com sinônimos|Troca de assunto sem ligação|O novo passo conecta explicação e dado.|A reformulação não acrescenta fundamento.|A mudança rompe a progressão.
05.02.03 2 Qual revisão torna “A coisa melhorou bastante” verificável?|A fila caiu de 40 para 25 pessoas.|A situação melhorou muito.|Tudo ficou ótimo.|Fila e contagens permitem verificar a afirmação.|Mantém o objeto e o grau imprecisos.|Acrescenta avaliação sem evidência.
05.02.04 3 A prova pede proposta municipal executável em escola pública. Qual resposta indica ação e responsável compatíveis?|A secretaria municipal fará oficinas nas escolas da rede.|O município alterará a Constituição Federal.|A educação deve melhorar.|Há agente e providência ao alcance da gestão da rede.|O município não altera sozinho a Constituição Federal.|A meta não descreve uma ação.
05.03.01 2 O comando pede “compare”. Qual resposta cumpre a tarefa?|Confronta os prazos das duas opções|Define apenas a primeira opção|Lista nomes sem critério|A comparação usa o mesmo aspecto para ambas.|A segunda alternativa ficou sem análise.|Listar não estabelece relação.
05.03.02 2 “Identifique o risco e proponha um controle.” Qual resposta cobre o comando?|Há risco de extravio. Registre a retirada.|Há risco de extravio.|Registre a retirada.|Nomeia o problema e uma medida preventiva.|Faltou a medida de controle.|Faltou identificar o risco.
05.03.03 3 “Choveu e a procura caiu. Portanto, a chuva causou a queda.” Qual salto exige explicação?|Atribuir causalidade à coincidência|Registrar que choveu|Registrar a queda|Os eventos podem ter outras causas em comum.|A chuva consta da premissa.|A redução já foi informada.
05.04.01 3 A regra admite pedidos de até 12 páginas. Uma petição tem 13. Como fundamentar a recusa por extensão?|Mostrar o limite e o excesso de uma página|Citar apenas que há uma regra|Afirmar que faltam páginas|O confronto entre fato e critério sustenta a conclusão.|A regra genérica não explica o enquadramento.|Há excesso, não insuficiência.
05.04.02 3 A chefia dispõe de R$ 900. Qual comparação subsidia uma decisão dentro do teto?|Confrontar custo total e alcance das opções viáveis|Incluir só a opção de R$ 1.800|Omitir os custos obrigatórios|Custo e alcance ajudam a decidir sem violar o teto.|Essa opção já supera o orçamento.|A omissão impede aferir viabilidade.
05.05.01 2 Antes de ajustar vírgulas, o candidato descobre que ignorou metade do enunciado. O que priorizar?|Completar o conteúdo exigido|Trocar todos os conectivos|Aumentar a margem|A revisão global corrige a falta de resposta antes do polimento.|Conectivos não substituem conteúdo.|A margem não resolve a omissão.
05.05.02 3 A rubrica atribui 6 pontos ao conteúdo e 4 à linguagem. Com 4 e 3 pontos, respectivamente, qual a nota?|7 de 10|5 de 10|9 de 10|Some os pontos já concedidos, 4 mais 3.|Cinco é a média dos máximos, não o resultado.|Somar o máximo de conteúdo usaria dois pontos indevidos.
06.01.01 1 “The gate closes at noon.” Em que horário o portão fecha?|Meio-dia|Meia-noite|Seis da manhã|Noon significa doze horas do dia.|Meia-noite é midnight.|Seis da manhã seria six a.m.
06.02.01 2 “The blue bag is lighter than the red one.” Qual bolsa pesa menos?|A azul|A vermelha|As duas têm o mesmo peso|Lighter than indica menor peso da bolsa azul.|A vermelha é o termo de comparação.|A forma comparativa indica desigualdade.
06.04.03 2 Em “Please book a room”, o que significa “book”?|Reservar|Livro|Ler|Após please, a palavra pede a ação de reservar.|Livro seria o substantivo em outro contexto.|Ler corresponderia a read.
06.05.03 3 Em “You may leave early”, qual tradução preserva a permissão?|Você pode sair cedo.|Você precisa sair cedo.|Você saiu cedo.|May expressa permissão nessa leitura.|Precisa introduz obrigação.|O passado afirma uma saída já ocorrida.
07.01.01 1 No aviso “Cerrado el lunes”, em qual dia o local fecha?|Segunda-feira|Terça-feira|Domingo|Lunes corresponde à segunda-feira.|Terça-feira é martes.|Domingo tem a mesma grafia nas duas línguas.
07.02.01 2 Complete em espanhol. “Mañana vamos ___ museo.”|al|a el|del|A preposição a e o artigo el formam al antes de museo.|Nesse contexto a contração é obrigatória.|Del emprega a preposição de.
07.03.01 3 “Ayer terminamos el informe.” Quando o relatório foi concluído?|Ontem|Hoje|Amanhã|Ayer fixa a leitura passada de terminamos.|Hoy indicaria o dia de hoje.|Mañana deslocaria a conclusão para o futuro.
07.04.01 2 Que pergunta está pontuada conforme a norma espanhola?|¿Dónde está la salida?|Dónde está la salida?|¿Dónde está la salida.|A pergunta direta pede sinal de abertura e fechamento.|Falta o sinal invertido de abertura.|O ponto final não encerra essa interrogação.
07.04.02 3 Que relação “aunque” introduz em “Aunque llueva, saldré”?|Concessão|Finalidade|Causa|A possível chuva não impede a saída.|A chuva não é um objetivo da ação.|A pessoa não sai por causa da chuva.
07.05.01 3 Ana diz “Prefiero caminar”. Leo diz “Me gusta más ir a pie”. Em que concordam?|Preferem ir a pé|Recusam qualquer viagem|Preferem ir de carro|Caminar e ir a pie expressam o mesmo modo de deslocamento.|As frases registram preferência, não recusa.|O carro não aparece como meio escolhido.
07.05.02 2 “Entrada gratuita solo con reserva.” Qual condição permanece?|Fazer reserva|Pagar ingresso|Entrar sem agendar|Solo con torna a reserva necessária.|Gratuita afasta a cobrança de ingresso.|Sem agendamento não se satisfaz a condição.
08.03.01 3 Duas luzes piscam a cada 12 e 18 segundos. Piscam juntas agora. Quando voltarão a coincidir pela primeira vez?|36 s|6 s|216 s|O primeiro múltiplo positivo comum é 36.|Seis é divisor, não múltiplo.|O produto é comum, mas não é o menor.
08.05.01 2 Uma praça quadrada ocupa 900 metros quadrados. Quanto mede cada lado da praça?|30 m|225 m|90 m|Busque dois fatores iguais. Como 30 × 30 = 900, a raiz quadrada da área dá um lado de 30 m.|Dividir por quatro serviria se 900 m fosse o perímetro. O enunciado informa a área.|Um lado de 90 m daria uma área de 90 × 90 = 8.100 metros quadrados.
09.01.01 4 Para x real, simplifique (x² − 9) ÷ (x − 3) sem ampliar o domínio.|x + 3, com x diferente de 3|x + 3 para todo real|x − 3, com x diferente de 3|Fatorem-se x − 3 e x + 3. O cancelamento exige divisor não nulo.|O denominador original zera em 3.|O fator cancelado é x − 3.
09.01.02 3 Qual o módulo do complexo −5 + 12i?|13|7|17|Extraia a raiz de 25 + 144.|Somar as componentes com sinal não mede a distância.|Somar os módulos individuais dá outro tipo de distância.
09.03.03 3 O gráfico de f(x) = (x − 4)² desloca y = x² de que forma?|Quatro unidades para a direita|Quatro unidades para a esquerda|Quatro unidades para baixo|O vértice passa à abscissa 4.|Nesse caso teríamos x + 4 dentro dos parênteses.|O deslocamento vertical seria uma subtração fora do quadrado.
09.04.02 3 Insira três meios aritméticos entre 7 e 31. Qual a razão da progressão?|6|8|4|São quatro saltos iguais. Divida 24 por 4.|Dividir por três confunde termos inseridos e intervalos.|Quatro conta os saltos, não sua amplitude.
09.04.03 5 Qual o coeficiente de x² em (1 + 2x)⁴?|24|6|16|Escolha dois fatores entre quatro e multiplique 6 por 2².|Falta aplicar o fator 2 ao quadrado.|Dezesseis acompanha x⁴.
09.06.01 3 Num triângulo retângulo, um ângulo de 30° tem cateto oposto de 7 cm. Qual a hipotenusa?|14 cm|3,5 cm|7 cm|Seno de 30° vale metade. A hipotenusa é o dobro de 7.|A hipotenusa não pode ser menor que o cateto.|Isso exigiria seno igual a um.
09.06.02 4 Onde fica o centro de (x + 2)² + (y − 3)² = 25?|Ponto (−2, 3)|Ponto (2, −3)|Ponto (−2, 5)|Zere os dois termos entre parênteses.|Os sinais foram lidos sem resolver as diferenças.|Cinco é o raio, não a ordenada do centro.
09.07.02 4 Uma peça totalmente submersa eleva em 2 cm a água de uma cuba reta de base 30 cm por 20 cm, sem derramar. Qual o volume da peça?|1,2 L|12 L|0,6 L|Multiplique 600 cm² por 2 cm e divida por 1.000.|Cada litro equivale a 1.000 cm³, não 100.|Faltou multiplicar pela subida de 2 cm.
09.09.01 4 Uma função vale x + 1 fora de x = 2 e vale 9 nesse ponto. Qual o limite quando x tende a 2?|3|9|Não existe|Os valores vizinhos se aproximam de 2 + 1.|Nove é apenas o valor pontual.|Os dois limites laterais coincidem.
09.09.02 5 A altura em metros é 20 − (t − 5)² para tempos entre 2 e 4 segundos, inclusive. Qual é a altura máxima nesse intervalo?|19 m|20 m|11 m|O tempo admissível mais perto de 5 é 4. Subtraia 1 de 20.|O vértice fica fora do intervalo.|Onze corresponde à altura no início do intervalo.
10.02.01 2 Qual sentença tem valor lógico definido sem atribuir valor a variável livre?|Onze é par.|x supera nove.|Feche a porta.|É falsa, mas constitui uma proposição.|Falta determinar x.|Uma ordem não é verdadeira nem falsa.
10.02.02 2 Em “Se Ana chega e Bia sai, então Caio espera”, qual o conectivo principal?|Condicional|Conjunção|Disjunção|Se e então unem a condição inteira à consequência.|O e está dentro do antecedente.|Nenhuma alternativa foi expressa com ou.
10.05.02 4 Uma torneira enche um tanque em 6 horas e outra em 3 horas. Juntas, com vazões constantes, levam quanto tempo?|2 h|4,5 h|9 h|Somam um sexto e um terço, ou meio tanque por hora.|A média dos tempos não combina vazões.|A soma dos tempos ignora o trabalho simultâneo.
11.01.01 3 Na sequência 4, 12, 10, 30, 28, repetem-se multiplicar por 3 e subtrair 2. Que número segue?|84|26|30|Depois da subtração vem 28 vezes 3.|Subtrair novamente quebra a alternância.|Somar dois não é uma operação da regra.
11.03.01 3 Um cubo tem faces vermelha e azul opostas. Após girá-lo sem desmontar, como ficam as duas?|Continuam opostas|Passam a partilhar uma aresta|Passam a coincidir|Uma rotação conserva a relação entre faces.|Girar não cria vizinhança nova.|Duas faces distintas não se fundem.
11.04.01 4 “Só entra quem tem crachá. Lia tem crachá, logo entra.” Que premissa adicional validaria a conclusão?|Todo portador de crachá entra.|Alguns portadores entram.|Todo visitante já entrou antes.|A premissa torna a condição suficiente.|Lia pode estar fora desse grupo.|Uma entrada passada não assegura a atual.
12.01.02 4 Um índice de preços passa de 100 a 125. Quanto equivalem 500 unidades monetárias finais em preços iniciais?|400|375|625|Divida 500 pelo fator 1,25.|Retirar 25% da base final não desfaz o aumento.|Multiplicar por 1,25 reajusta no sentido oposto.
12.03.02 4 Uma compra de R$ 200 recebe abatimento de R$ 20 e depois desconto de 10% sobre o saldo. Qual o pagamento?|R$ 162|R$ 160|R$ 180|Restam 180. Retire 18 de desconto.|Essa conta usa 10% do valor inicial.|Ainda falta o desconto percentual.
12.05.02 4 Em uma planilha, A1 contém o capital e A2 a taxa mensal já formatada como percentual. Que fórmula dá o montante composto após três meses sem aportes?|=A1*(1+A2)^3|=A1*(1+3*A2)|=A1*A2^3|O fator mensal inteiro é elevado a três.|A expressão aplica juros simples.|A taxa sozinha não inclui o capital acumulado.
13.03.01 5 Sorteia-se uma de duas caixas com chances iguais. Na primeira, 80% das fichas são azuis. Na segunda, 20%. Sai azul. Qual a probabilidade de ser da primeira?|80%|50%|40%|As chances conjuntas são 40% e 10%. Divida 40 por 50.|Essa era a chance antes de observar a cor.|É a chance conjunta, ainda sem condicionar.
13.03.02 4 Num dado justo, sair 1 e sair 2 em um único lançamento são eventos de que tipo?|Incompatíveis e dependentes|Incompatíveis e independentes|Compatíveis e dependentes|A interseção é vazia e o produto das probabilidades é positivo.|Saber que saiu 1 elimina a chance de 2.|Um lançamento não mostra as duas faces ao mesmo tempo.
13.04.01 4 Se X tem média 3 e variância 2, quais são a média e a variância de 4X + 1?|13 e 32|13 e 8|12 e 33|A média vira 4 vezes 3 mais 1. A variância multiplica por 4².|A variância usa o quadrado do multiplicador.|Somar um altera a média e preserva a variância.
13.04.02 3 Qual distribuição descreve o número de caras em oito lançamentos independentes de uma moeda justa?|Binomial|Exponencial|Uniforme contínua|Há número fixo de ensaios e mesma chance de sucesso.|A exponencial modela tempos contínuos de espera.|O número de caras é discreto.
14.01.01 2 Cada linha de uma base corresponde a um ônibus e informa a cor. Como classificar a cor?|Qualitativa nominal|Qualitativa ordinal|Quantitativa contínua|As categorias não têm ordem natural.|Ordenar alfabeticamente não cria hierarquia.|A cor registrada por nome não é medida numérica.
14.01.02 3 Há 17 registros até a classe anterior e 45 até a atual. Qual a frequência simples atual?|28|45|62|A diferença 45 − 17 isola a classe.|Esse é o acumulado.|A soma reconta as primeiras classes.
14.02.01 1 Para acompanhar a evolução mensal do consumo ao longo de três anos, qual gráfico é mais direto?|Linha com meses em ordem|Pizza com 36 setores|Barras ordenadas só pelo maior valor|A continuidade temporal evidencia oscilações.|Setores enfatizam participação em um total.|A ordenação por valor rompe a sequência mensal.
14.02.02 4 Um intervalo de largura 4 tem frequência 20. Que altura usar em um histograma cuja área representa a frequência absoluta?|5|20|80|Área é base vezes altura. Divida vinte por quatro.|Altura vinte daria área oitenta.|Esse produto não é a densidade de frequência.
14.02.03 3 Barras de valores 98 e 100 começam em 97. Por que a diferença parece exagerada?|As alturas visíveis são 1 e 3|A diferença real é de 97 unidades|Os valores reais triplicaram|O eixo cortado cria uma razão visual de três para um.|A diferença real é de duas unidades.|A razão real é 100 dividido por 98.
14.03.02 3 Quatro valores estão entre 10 e 20 e seis entre 20 e 30. Usando pontos médios, qual a média estimada?|21|20|23|Some 4 vezes 15 e 6 vezes 25. Divida 210 por 10.|Os grupos têm tamanhos diferentes.|Esse valor daria peso excessivo à classe superior.
14.04.02 4 Uma distribuição tem curtose de Pearson 4. Qual seu excesso de curtose?|1|4|7|Subtraia a referência normal, igual a 3.|Quatro é a medida original.|Somar três faria a conversão inversa.
14.05.01 4 Dois rankings sem empates ordenam as mesmas dez cidades em ordem exatamente inversa. Qual a correlação de Spearman?|−1|0|1|A inversão completa implica associação monotônica negativa perfeita.|Falta de tendência não descreve essa ordem.|Um indicaria a mesma ordenação.
14.05.02 3 Vendas de sorvete e uso de ventiladores crescem juntos. Qual variável pode explicar ambos?|Temperatura ambiente|Código fiscal do sorvete|Número de letras de ventilador|Dias quentes podem elevar as duas demandas.|A identificação fiscal não explica a sazonalidade.|O comprimento da palavra não varia com o período.
15.01.01 3 Ouvir apenas clientes que responderam voluntariamente a um convite pode gerar qual problema?|Viés de autosseleção|Sorteio aleatório garantido|Censo completo garantido|A disposição para responder pode se associar à opinião.|Não houve sorteio dos respondentes.|Nem todos precisam ter respondido.
15.02.01 4 Numa amostra aleatória independente de 64 observações, o desvio padrão populacional é 24. Qual o erro padrão da média?|3|0,375|24|Divida 24 pela raiz de 64, igual a 8.|Foi usado o tamanho sem extrair a raiz.|Esse é o desvio de uma observação.
15.02.02 4 Para a média de uma população normal com variância desconhecida, usa-se t de Student com 16 observações independentes. Quantos graus de liberdade?|15|16|14|Estimar a média consome um grau. Use 16 menos 1.|Dezesseis é o tamanho amostral.|O caso não exige descontar dois parâmetros de uma reta.
15.03.01 5 Uma estimativa vale 12 e seu erro padrão é 2. Com multiplicador 1,96, qual intervalo simétrico aproximado resulta?|8,08 a 15,92|10,04 a 13,96|8 a 12|A margem é 1,96 vezes 2, igual a 3,92.|O multiplicador foi usado sozinho.|O intervalo não está centrado em 12.
15.04.01 3 Uma hipótese nula verdadeira foi rejeitada. Que erro ocorreu?|Tipo I|Tipo II|Nenhum erro|O teste declarou um efeito que a hipótese verdadeira excluía.|O tipo II deixa de rejeitar uma hipótese falsa.|A decisão contrariou o estado verdadeiro.
15.05.01 4 O valor observado é 43 e o previsto pela regressão é 39. Qual o resíduo usual?|4|−4|82|O resíduo é observado menos previsto.|A subtração foi invertida.|Somar não mede a diferença de previsão.
15.05.02 5 Em uma regressão logística, a razão de chances é 2. Se as chances iniciais eram 1 para 3, qual a nova probabilidade?|40%|50%|66,67%|As chances passam a 2 para 3. A probabilidade é 2 de 5.|Dobrar chances não dobra a probabilidade inicial de 25%.|Dois terços representam as chances, não a probabilidade.
15.06.01 3 Qual técnica agrupa observações semelhantes sem categorias previamente rotuladas?|Análise de agrupamentos|Teste de uma média|Intervalo para uma proporção|A técnica forma grupos por medidas de semelhança.|O teste compara uma média a uma hipótese.|O intervalo estima uma fração da população.
15.06.02 4 Após escolher o modelo pela validação, qual conjunto deve estimar a generalização final?|Teste reservado e ainda não consultado|Treino usado no ajuste|Mesma validação usada repetidamente|A reserva evita avaliar nos dados que guiaram a escolha.|O ajuste já aproveitou esses dados.|A seleção pode ter se adaptado à validação.
16.02.01 2 Uma taxa caiu de 18% para 12%. Qual a queda em pontos percentuais?|6|33,33|30|Subtraia os dois percentuais.|Um terço é a queda relativa aproximada.|A soma das taxas não mede a queda.
16.04.02 2 A série anual foi 80, 60, 90. Qual conclusão é sustentada?|O valor final superou o inicial após uma queda.|Houve crescimento todos os anos.|O próximo valor será 120.|O segundo valor caiu e o terceiro recuperou a diferença.|O primeiro intervalo contradiz a frase.|A série não fixa o futuro.
17.01.01 2 Um teste varia a inclinação de uma rampa e mede o tempo de descida da mesma esfera. Qual a variável manipulada?|Inclinação|Tempo de descida|Massa da esfera|É o fator alterado entre ensaios.|O tempo é a resposta medida.|A mesma esfera conserva a massa.
17.01.02 2 Qual afirmação admite teste por medida de duração?|A pilha A dura mais que B no mesmo aparelho.|Prefiro a cor de A.|A é mais bonita.|Compare horas de uso em condições iguais.|Preferência não mede duração.|Beleza é avaliação subjetiva.
17.02.01 1 Que mudança ocorre quando gelo se torna água líquida?|Fusão|Condensação|Sublimação|A passagem é de sólido para líquido.|Condensar é passar de gás a líquido.|Sublimar levaria o sólido diretamente a gás.
17.03.01 2 Após pavimentar um terreno permeável, o que tende a aumentar durante a chuva?|Escoamento superficial|Infiltração no solo coberto|Absorção pelas raízes removidas|A água encontra menos caminhos para infiltrar.|A cobertura dificulta a entrada de água.|Raízes retiradas não absorvem água.
17.04.01 1 Qual movimento da Terra explica a sucessão diária de dia e noite?|Rotação|Translação anual|Precessão do eixo|A Terra gira em torno do próprio eixo.|A volta ao Sol dura cerca de um ano.|A precessão ocorre em escala muito maior.
17.05.01 2 Na cadeia capim, gafanhoto e sapo, quem é consumidor primário?|Gafanhoto|Capim|Sapo|O gafanhoto come o produtor.|Capim produz matéria orgânica.|O sapo come o consumidor primário.
18.04.01 3 Uma alavanca sem peso equilibra 60 N a 2 m do apoio. Que força perpendicular atua no lado oposto a 3 m?|40 N|90 N|120 N|Iguale os momentos. Divida 120 por 3.|Mais distância requer menos força.|120 é o momento em N·m.
18.04.02 3 Ao triplicar a distância entre duas massas pontuais, que fração da atração gravitacional inicial permanece?|1/9|1/3|3|A força varia com o inverso do quadrado da distância.|Faltou elevar três ao quadrado.|A atração diminui com a distância.
18.05.01 3 Uma força normal de 150 N atua uniformemente em 0,5 m². Qual a pressão?|300 Pa|75 Pa|150 Pa|Divida a força pela área.|Esse valor multiplica força e área.|A área é menor que um metro quadrado.
18.06.01 3 Água pura ferve sob pressão constante. Durante a vaporização em equilíbrio, como varia a temperatura?|Permanece constante|Aumenta sem limite|Cai até zero|A energia é usada na mudança de fase.|O aquecimento não eleva a temperatura durante a coexistência das fases.|Vaporizar não é resfriar até congelar.
18.07.01 3 Uma onda de 40 Hz tem comprimento de 3 m. Qual a velocidade?|120 m/s|43 m/s|13,33 m/s|Multiplique frequência por comprimento de onda.|Somar grandezas distintas não fornece velocidade.|A razão frequência por comprimento tem outra unidade.
18.07.02 2 Qual imagem um espelho plano produz de objeto real à sua frente?|Virtual e de mesmo tamanho|Real e ampliada|Real e invertida verticalmente|Os prolongamentos dos raios se encontram atrás do espelho.|Não há convergência real dos raios refletidos.|A imagem permanece direita.
18.08.01 3 Um resistor de 6 ohms está sob 12 volts. Qual corrente o atravessa?|2 A|72 A|0,5 A|Divida a tensão pela resistência.|Multiplicar 12 por 6 não aplica a lei de Ohm.|A divisão foi invertida.
18.09.01 3 Uma amostra começa com 80 unidades de um isótopo. Quantas restam após três meias-vidas, em média?|10|20|40|As quantidades passam por 40, 20 e 10.|Vinte corresponde a duas meias-vidas.|Quarenta é a primeira metade.
19.01.01 2 Qual processo separa areia insolúvel de água usando uma barreira porosa?|Filtração|Fusão|Condensação|O filtro retém os grãos sólidos.|Fundir é mudar de fase.|Condensar requer vapor.
19.02.01 3 Um íon de número atômico 12 tem carga 2 positiva. Quantos elétrons possui?|10|12|14|Há doze prótons e dois elétrons a menos.|Doze elétrons dariam neutralidade.|Quatorze dariam carga negativa.
19.03.01 3 Por que o dióxido de carbono linear é apolar apesar das ligações polares?|Os dipolos se cancelam.|A molécula é angular.|Não há elétrons compartilhados.|Os vetores são iguais e opostos.|A geometria indicada é linear.|As ligações covalentes compartilham elétrons.
19.03.02 3 Que fórmula neutraliza íons cálcio de carga +2 e cloreto de carga −1?|CaCl₂|CaCl|Ca₂Cl|Um cálcio exige dois cloretos.|Sobraria uma carga positiva.|O saldo seria três positivo.
19.04.01 2 Uma reação produziria 50 g teoricamente e forneceu 40 g. Qual foi o rendimento?|80%|20%|125%|Divida 40 por 50 e multiplique por 100.|Vinte por cento é a perda relativa.|A razão foi invertida.
19.05.01 3 Uma solução tem 15 g de soluto em 500 mL finais. Qual a concentração em g/L?|30|7,5|0,03|Divida 15 g por meio litro.|Meio litro é o divisor.|Esse valor está em g/mL.
19.06.01 2 Como se chama a perda de elétrons por uma espécie química?|Oxidação|Redução|Fusão|Perder elétrons eleva o número de oxidação.|Reduzir corresponde a ganhar elétrons.|A fusão é uma mudança física.
19.06.02 4 Duas etapas sucessivas têm variações de entalpia de −70 e +20 kJ. Qual a variação global?|−50 kJ|−90 kJ|+50 kJ|Pela lei de Hess, some as etapas com seus sinais.|A segunda etapa absorve energia.|O saldo indica liberação de energia.
19.07.01 2 Qual função orgânica aparece em CH₃CH₂OH?|Álcool|Cetona|Éter|A hidroxila está ligada a carbono saturado.|Falta a carbonila da cetona.|No éter o oxigênio liga dois grupos carbônicos.
19.07.02 3 Butano e 2-metilpropano têm a mesma fórmula molecular. Que isomeria apresentam?|Cadeia|Função|Óptica|Um esqueleto é linear e outro ramificado.|Ambos são alcanos.|Não há par de imagens quirais.
19.08.01 2 Uma amostra de água tem pH 5 a 25 °C. Como classificá-la?|Ácida|Neutra|Básica|Cinco fica abaixo do valor neutro sete.|Nessa temperatura a neutralidade ocorre em sete.|Uma solução básica teria pH acima de sete.
19.08.02 3 Após remover partículas em suspensão, qual conclusão ainda exige outros testes?|A água atende a todos os parâmetros de potabilidade.|Foram retiradas partículas.|Houve separação de material suspenso.|A aparência não exclui contaminantes dissolvidos.|A remoção está dada no enunciado.|A separação já foi informada.
20.01.01 2 Qual estrutura celular realiza síntese de proteínas?|Ribossomo|Membrana nuclear|Centríolo|O ribossomo traduz o RNA mensageiro.|A membrana delimita o núcleo.|Centríolos participam da organização de microtúbulos.
20.02.01 3 No cruzamento Aa com aa, qual fração esperada dos descendentes tem genótipo aa sob segregação mendeliana?|Metade|Um quarto|Todos|O primeiro genitor transmite a em metade dos casos e o segundo sempre.|Um quarto seria esperado em Aa com Aa.|O primeiro também pode transmitir A.
20.03.01 2 Migrantes passam a se reproduzir em outra população e introduzem alelos. Qual processo ocorre?|Fluxo gênico|Extinção|Isolamento reprodutivo completo|Há transferência de alelos entre populações.|A população continua existindo.|A reprodução observada afasta isolamento completo.
20.04.01 1 Que característica distingue mamíferos de aves?|Glândulas mamárias|Presença de coluna vertebral|Respiração pulmonar|A produção de leite caracteriza mamíferos.|Aves também são vertebrados.|Ambos os grupos têm pulmões.
20.04.02 1 Após a fase de lagarta e antes da borboleta adulta vem qual etapa?|Pupa|Ovo|Segunda fecundação|A pupa fica entre larva e adulto.|O ovo antecede a lagarta.|A mudança de fase não exige nova fecundação.
20.05.01 2 Qual componente do sangue humano contém a maior parte da hemoglobina?|Hemácias|Plaquetas|Plasma|As hemácias transportam oxigênio com hemoglobina.|Plaquetas participam da coagulação.|O plasma é a porção líquida.
20.05.02 3 Uma sala esfria e o termostato aciona o aquecedor até retornar à temperatura inicial. Que princípio fisiológico isso ilustra?|Retroalimentação negativa|Amplificação contínua do desvio|Ausência de controle|A resposta reduz o desvio detectado.|Aquecer se opõe ao resfriamento.|O termostato compara a temperatura com uma referência.
20.06.01 2 Que tecido vegetal conduz principalmente água e sais das raízes às folhas?|Xilema|Floema|Epiderme|O xilema transporta a seiva bruta.|O floema distribui compostos orgânicos.|A epiderme reveste a planta.
20.06.02 2 Qual sequência representa etapas iniciais do desenvolvimento animal típico?|Zigoto, mórula, blástula|Mórula, zigoto, blástula|Blástula, mórula, zigoto|Divisões do zigoto originam a mórula, seguida da blástula.|O zigoto vem antes das divisões.|A ordem foi invertida.
21.02.01 2 Qual processo retira carbono do ar e o incorpora à matéria orgânica de plantas?|Fotossíntese|Respiração celular|Combustão completa da madeira|A planta fixa carbono do gás carbônico.|A respiração libera gás carbônico.|A queima devolve carbono à atmosfera.
21.02.02 2 Qual característica é típica de muitas plantas da Caatinga durante a seca?|Perda sazonal de folhas|Folhas largas permanentes em todas as espécies|Dependência de solo alagado o ano inteiro|Perder folhas pode reduzir a transpiração.|A expressão universal ignora adaptações à seca.|A seca prolongada impede essa generalização.
21.03.01 3 Um vazamento atinge um córrego e chega a um lago. Qual o caminho de transporte descrito?|A água do córrego|O ponto de vazamento|O lago receptor|A corrente conduz o poluente até o lago.|Esse ponto indica a origem.|O lago é o destino mencionado.
21.03.02 2 Qual fenômeno exemplifica efeito ambiental de escala local?|Assoreamento de um trecho do riacho|Alteração da temperatura média global|Mudança do nível médio dos oceanos|O depósito está delimitado no curso de água.|A média envolve o planeta.|O indicador abrange oceanos.
21.04.01 2 Que medida atua diretamente sobre erosão nas margens de um rio?|Recuperar mata ciliar|Remover vegetação ribeirinha|Concentrar enxurradas na margem|Raízes ajudam a reter o solo.|A remoção deixa o terreno exposto.|O fluxo concentrado pode intensificar a erosão.
21.05.01 3 A Lei 6.938/1981 inclui qual instrumento da Política Nacional do Meio Ambiente?|Licenciamento ambiental|Registro de ponto de servidores|Emissão de passaporte|O art. 9º inclui licenciamento e revisão de atividades poluidoras.|O ponto trata da jornada de trabalho.|O passaporte identifica viajantes.|pnma
21.05.02 3 Um risco ambiental conhecido e comprovado motiva ação antes do dano. Qual princípio se destaca?|Prevenção|Reparação posterior|Inação|A medida enfrenta risco já conhecido.|O dano ainda não aconteceu.|Foi adotada uma ação.
21.05.03 3 Uma regra municipal hipotética vale apenas no perímetro urbano. O caso ocorre em zona rural. Que limite deve ser observado?|Âmbito territorial declarado|Cor do documento|Ordem alfabética do município|A zona rural ficou fora do recorte indicado.|A aparência não define alcance.|O nome não amplia a incidência.
21.06.01 2 Qual fonte converte energia cinética dos ventos em eletricidade?|Eólica|Fotovoltaica|Termelétrica a carvão|O vento movimenta o rotor da turbina.|Painéis fotovoltaicos recebem radiação solar.|Carvão fornece energia pela queima.
22.01.01 2 Que dado representa uma condição social ligada à saúde coletiva?|Acesso ao saneamento|Cor dos prontuários|Ordem das fichas|O saneamento integra os determinantes mencionados no art. 3º da Lei 8.080.|A cor é escolha de apresentação.|A ordenação é procedimento de arquivo.|sus
22.01.02 3 O estudo da mudança na distribuição de agravos na população caracteriza qual vigilância?|Epidemiológica|Patrimonial|Contábil|O foco são padrões e fatores ligados aos agravos.|A patrimonial protege bens.|A contábil examina registros econômicos.|sus
22.02.01 1 Qual estrutura facilita a higiene das mãos em equipamento público?|Pia com água e sabonete|Apenas um aviso na parede|Torneira sem abastecimento|Há meios disponíveis para a lavagem.|Informação sozinha não fornece os insumos.|Falta água para a lavagem.
22.03.01 2 Uma campanha quer avaliar se espaços de lazer passaram a ser usados. Qual indicador é mais direto?|Visitas semanais aos espaços|Folhetos impressos|Tamanho do logotipo|Visitas registram uso efetivo.|Folhetos medem a divulgação.|A marca não mede frequência.
22.03.02 2 Ao ler uma recomendação de saúde compartilhada sem contexto, qual verificação vem primeiro?|Conferir autoria, data e público da fonte oficial|Contar encaminhamentos|Avaliar o número de emojis|Origem e escopo ajudam a avaliar aplicabilidade.|Popularidade não valida o conteúdo.|A decoração não mede qualidade técnica.
22.04.01 2 Na Lei 8.080, o acesso aos serviços em todos os níveis de assistência corresponde a qual princípio?|Universalidade|Exclusividade profissional|Segmentação por renda|O art. 7º prevê acesso universal.|A assistência não é restrita a uma profissão.|Renda não define o direito de acesso.|sus
22.04.02 3 Que lei dispõe sobre a participação da comunidade na gestão do SUS e transferências intergovernamentais de recursos nessa área?|Lei 8.142/1990|Código Civil|Código de Trânsito|A participação por conselhos e conferências integra a Lei 8.142.|O Código Civil disciplina relações privadas.|O Código de Trânsito trata da circulação viária.|sus2
22.05.01 1 Ruído intenso no trabalho pertence a que grupo de agentes?|Físicos|Químicos|Biológicos|Ruído é energia sonora.|Não se trata de substância química.|Não se trata de organismo.
22.05.02 2 Uma barreira acústica reduz o ruído para toda a equipe. Que proteção exemplifica?|Coletiva|Individual|Exclusivamente administrativa|A barreira atua no ambiente compartilhado.|Não é um item usado por uma só pessoa.|Há uma intervenção física no local.
22.05.03 2 Um empregado vê fumaça e há rota de abandono sinalizada e segura. Qual ação respeita a prioridade de proteção?|Seguir o plano de emergência e alertar a equipe|Voltar por objetos pessoais|Ignorar o alerta|O plano orienta a saída e a comunicação segura.|Buscar pertences prolonga a exposição.|Ignorar o sinal retarda a proteção.
23.01.01 2 Na Atenas clássica, a participação direta em assembleias era reservada a qual grupo?|Cidadãos homens|Todos os habitantes|Todos os estrangeiros|Cidadania e participação política tinham limites sociais.|Mulheres e escravizados estavam excluídos.|Residência estrangeira não bastava para a cidadania.
23.02.01 2 A corveia medieval consistia em qual obrigação?|Trabalho devido ao senhor|Voto em eleição nacional|Pagamento de salário ao servo|Serviços de trabalho compunham as obrigações servis.|Não era participação eleitoral.|O fluxo da obrigação está invertido.
23.03.01 3 Como a imprensa de tipos móveis favoreceu a Reforma europeia?|Ampliou a circulação de escritos|Eliminou o analfabetismo|Impediu debates religiosos|Cópias impressas difundiram teses e críticas.|Imprimir não alfabetiza automaticamente.|A difusão alimentou controvérsias.
23.04.01 2 Que processo transformou a produção britânica pelo emprego de máquinas e fábricas a partir do século XVIII?|Revolução Industrial|Revolução Neolítica|Cruzadas|A mecanização reorganizou o trabalho fabril.|A agricultura neolítica é muito anterior.|As Cruzadas foram expedições medievais.
23.05.01 2 Qual fato ocorreu primeiro?|Fim da Primeira Guerra Mundial|Criação da ONU|Queda do Muro de Berlim|O conflito terminou em 1918.|A ONU surgiu em 1945.|O muro caiu em 1989.
23.06.01 2 A dissolução da União Soviética em 1991 assinalou o fim de qual configuração?|Bipolaridade da Guerra Fria|Expansão marítima ibérica|Ordem feudal europeia|A disputa entre os polos soviético e americano perdeu um dos polos.|As navegações ibéricas começaram séculos antes.|A organização medieval é muito anterior.
23.06.02 3 Uma constituição garante ensino, mas faltam escolas em parte do país. Que distinção cabe?|Reconhecimento e concretização do direito|Ausência total de previsão jurídica|Acesso universal já realizado|A garantia escrita convive com falhas de implementação.|A norma explicitamente prevê ensino.|A insuficiência de escolas impede essa conclusão.
23.06.03 3 Ao avaliar o diário de um governante sobre uma revolta, qual procedimento fortalece a análise?|Confrontar o relato com fontes de outros grupos|Aceitar toda descrição como neutra|Descartar o texto por ser pessoal|Outras posições permitem identificar interesses e silêncios.|O governante ocupa posição interessada.|O testemunho conserva valor histórico.
24.01.01 2 Que medida buscou coordenar a administração colonial portuguesa no Brasil após as dificuldades de várias capitanias?|Criação do governo-geral|Proclamação da República|Criação do Estado Novo|A nova estrutura articulou a administração colonial.|A República surgiu em 1889.|O Estado Novo começou em 1937.
24.02.01 2 Qual marco brasileiro antecedeu os outros dois?|Independência|Lei Áurea|Proclamação da República|A independência ocorreu em 1822.|A abolição legal data de 1888.|A mudança republicana ocorreu em 1889.
24.03.01 3 Na Primeira República, que prática ligava dependência econômica local e controle do voto?|Voto de cabresto|Consulta digital|Voto secreto universal efetivo|A pressão de chefes locais restringia a escolha.|O período antecede os meios digitais.|Essa descrição ignora a coerção.
24.04.01 2 Qual período corresponde ao Estado Novo de Vargas?|1937 a 1945|1889 a 1894|1964 a 1985|A ditadura do Estado Novo começou em 1937.|Essa faixa corresponde ao início republicano.|Esse período corresponde à ditadura militar posterior.
24.05.01 3 Qual evento se associa ao endurecimento do regime brasileiro em 1968?|Edição do AI-5|Promulgação da Constituição de 1988|Campanha Diretas Já|O ato ampliou poderes de exceção naquele ano.|A Constituição marcou a redemocratização.|A campanha ganhou força na década de 1980.
24.06.01 2 Que marco da Nova República organizou uma nova ordem constitucional democrática?|Constituição de 1988|Constituição de 1824|AI-5|A Assembleia Constituinte concluiu o texto em 1988.|O documento de 1824 pertence ao Império.|O ato pertence ao regime militar.
25.02.01 2 Como se chama a área drenada por um rio principal e seus afluentes?|Bacia hidrográfica|Fuso horário|Arquipélago|A rede de drenagem define a unidade territorial.|Fusos organizam a referência de horas.|Arquipélago reúne ilhas.
25.04.01 2 Entre fabricar e vender uma mercadoria, qual tarefa integra diretamente a logística?|Organizar transporte e armazenagem|Desenhar o logotipo|Escolher o nome comercial|A logística coordena fluxo e estoque.|A criação da marca é outra atividade.|Nomear não distribui produtos.
25.05.01 3 Se países reduzem tarifas entre si, qual conclusão é segura?|Existe uma medida de integração comercial.|As fronteiras desapareceram.|Foi criada uma moeda única.|A redução facilita trocas entre participantes.|Acordos tarifários não extinguem fronteiras.|A unificação monetária exigiria outra decisão.
26.02.01 2 Que bioma brasileiro tem extensas planícies sujeitas a cheias sazonais no alto Paraguai?|Pantanal|Caatinga|Pampa|O pulso de inundação caracteriza o Pantanal.|A Caatinga se associa ao semiárido.|O Pampa brasileiro se concentra no Sul.
26.05.01 3 Ao avaliar moradias propostas numa área de várzea, qual dado territorial é prioritário?|Mapa de inundações e exposição das famílias|Cor das placas viárias|Número de letras do bairro|O cruzamento identifica população em risco.|Sinalização não delimita a área inundável.|A grafia não mede exposição.
27.01.01 2 Uma vila foi criada em 1890 e instalada em 1892. Qual data responde à pergunta sobre instalação?|1892|1890|1891|Instalação e criação são marcos distintos.|O ano indicado corresponde à criação.|A média dos anos não é um evento.
27.02.01 2 Um município compartilha trecho de fronteira com outro. Como são classificados entre si?|Limítrofes|Antípodas|Insulares por definição|A divisa comum estabelece vizinhança territorial.|Antípodas ficam em pontos opostos do globo.|Uma fronteira não implica ilha.
27.03.01 3 Uma cidade teve 40 atendimentos por mil e outra 30 por mil no mesmo ano. Qual comparação é direta?|A primeira teve taxa maior.|A primeira teve total absoluto maior.|A segunda teve população menor.|Os denominadores padronizados permitem comparar taxas.|Falta a população de cada cidade.|As taxas não revelam o tamanho populacional.
27.04.01 2 Um decreto local atribui a poda em praças à Secretaria de Parques. Para onde encaminhar o pedido?|Secretaria de Parques|Tesouraria estadual|Arquivo nacional|O enunciado identifica o órgão responsável.|A tesouraria tem função financeira.|O arquivo não recebeu essa atribuição.
27.05.01 3 Qual documento ajuda a verificar um tombamento municipal anunciado nas redes?|Ato oficial que identifica o bem|Fotografia sem legenda|Comentário anônimo|O registro formal permite conferir objeto e alcance.|A imagem não comprova o ato.|A opinião não substitui a fonte pública.
27.05.02 3 Uma moradora narra a origem de uma festa. Como registrar essa informação com rigor?|Identificar o testemunho e confrontá-lo com documentos|Apresentá-la como data oficial comprovada|Descartar toda fonte oral|Atribuição e confronto preservam contexto e limites.|O relato sozinho não estabelece ato oficial.|Fontes orais documentam experiências e memórias.
28.01.01 2 Uma conclusão se apoia em observações realizadas em campo. Que base é destacada?|Empírica|Puramente dedutiva sem observação|Apelo exclusivo à tradição|A observação fornece dados da experiência.|O caso inclui evidência observacional.|Não se invocou costume.
28.02.01 3 Um dirigente obtém obediência só mediante ameaças. O que isso demonstra por si?|Capacidade de coerção|Legitimidade reconhecida|Participação voluntária|A ameaça pode produzir obediência.|Obedecer por medo não prova reconhecimento.|A imposição afasta a inferência de adesão livre.
28.03.01 3 Uma análise explica regras escolares pela pressão coletiva sobre indivíduos. Que ideia de Durkheim se aproxima?|Fato social|Seleção natural|Livre escolha sem restrições|Coerção e exterioridade caracterizam fatos sociais.|O caso aborda normas, não evolução biológica.|O enunciado enfatiza pressão social.
28.04.01 2 Uma tarefa antes artesanal passa a ser dividida entre postos especializados. O que mudou diretamente?|Divisão do trabalho|Composição química do produto|Extensão territorial do país|A produção foi organizada em funções distintas.|A divisão não implica mudança de matéria.|A reorganização é produtiva, não territorial.
29.01.01 2 Uma notícia menciona votação por vereadores. Em que esfera se deu a deliberação?|Municipal|Federal|Internacional|Vereadores integram a Câmara Municipal.|O Congresso Nacional tem deputados e senadores.|A representação é local.
29.01.02 3 Um projeto passou na primeira comissão. Que manchete respeita o estágio informado?|Comissão aprova projeto|Lei já está em vigor|Projeto foi definitivamente arquivado|O título limita-se à etapa confirmada.|Faltam etapas para concluir vigência.|A aprovação noticiada não indica arquivamento.
29.02.01 3 Uma notícia cita salário nominal e outra salário real. Que ajuste permite compará-los no mesmo período?|Considerar a variação de preços e a base|Trocar a cor do gráfico|Somar os dois valores|O salário real mede poder de compra.|A aparência não corrige preços.|A soma duplicaria a informação.
29.03.01 3 Um fornecedor promete reduzir filas pela metade. Que evidência testa a promessa?|Tempos antes e depois em condições comparáveis|Quantidade de anúncios|Número de seguidores|O tempo mede a dimensão da espera.|Publicidade não mede redução.|Audiência não comprova desempenho.
29.03.02 2 Um estudo foi anunciado como preliminar. Qual atualização precisa ser conferida?|Versão final, data e revisão|Número de curtidas|Tamanho do título|Uma nova versão pode modificar conclusões.|Popularidade não confirma revisão.|Extensão não informa o estágio científico.
29.04.01 3 Uma meta prevê reduzir emissões em 30%. Que informação falta para medir o progresso?|Ano-base, escopo e emissões observadas|Cor da campanha|Ordem das falas na conferência|É preciso definir referência e resultado comparável.|A identidade visual não mede gases.|A programação não mede emissões.
29.05.01 2 Que organização das Nações Unidas tem mandato especializado em saúde?|OMS|OIT|UNESCO|A Organização Mundial da Saúde trata da saúde internacional.|A OIT concentra-se no trabalho.|A UNESCO trata de educação, ciência e cultura.
29.05.02 3 Um edital limita atualidades ao primeiro semestre de 2025. Que fato, pela data de ocorrência, cabe no recorte?|Inauguração em maio de 2025|Eleição em julho de 2025|Reunião em dezembro de 2024|Maio pertence aos seis primeiros meses.|Julho abre o segundo semestre.|O ano anterior ficou de fora.
29.06.01 3 Um mural representa trabalhadores locais. Que dado ajuda a contextualizar sua mensagem?|Autoria, época e condições de produção|Somente o peso da tinta|Somente o preço da parede|As circunstâncias ajudam a interpretar escolhas culturais.|A massa de tinta não revela o contexto social.|O preço não descreve o projeto artístico.
29.06.02 2 Onde confirmar a classificação depois de um recurso esportivo?|Resultado final homologado pela organização|Palpite anterior à competição|Tabela provisória anterior ao recurso|A publicação final incorpora a decisão.|Uma previsão não registra o resultado.|A tabela anterior pode ter mudado.
29.07.01 3 Duas páginas reproduzem o mesmo comunicado. Quantas fontes primárias distintas foram identificadas?|Uma|Duas|Três|Ambas dependem do comunicado original.|Duas páginas não significam duas apurações.|Somar cópias ao original duplica a evidência.
30.01.01 1 Qual ação exemplifica participação cidadã em discussão coletiva?|Apresentar proposta em audiência pública|Ignorar a consulta|Impedir a fala dos demais|Uma contribuição integra o debate.|A omissão não registra participação.|Silenciar outros restringe a participação.
30.02.01 3 Um serviço aceita apenas formulários digitais inacessíveis. Que efeito uma regra igual para todos pode gerar?|Exclusão de usuários com barreiras de acesso|Acessibilidade universal garantida|Eliminação de toda desigualdade|A exigência única pode produzir efeitos diferentes.|Oferecer a mesma interface não garante uso.|Persistem obstáculos técnicos.
30.03.01 3 Uma seleção rejeita candidatos por origem étnica. Qual princípio é diretamente afetado?|Igualdade sem discriminação|Eficiência energética|Anualidade orçamentária|A exclusão usa critério discriminatório.|Não se discute consumo de energia.|Não se trata de período fiscal.|cf
30.03.02 2 Que documento brasileiro contém garantias fundamentais no art. 5º?|Constituição Federal|Manual de patrimônio local|Estatuto de associação privada|O artigo integra o texto constitucional.|Um manual trata de rotinas específicas.|O estatuto regula a associação.|cf
30.04.01 2 Uma escada é o único acesso à sala interna de um prédio. Qual barreira se destaca?|Arquitetônica|Atitudinal apenas|Linguística apenas|A dificuldade está na estrutura do edifício.|Há obstáculo físico, mesmo sem conduta hostil.|Traduzir o aviso não remove a escada.|lbi
30.04.02 3 Projetar um espaço para uso amplo desde o início exemplifica qual conceito da LBI?|Desenho universal|Segregação obrigatória|Adaptação exclusivamente posterior|O projeto considera diferentes usuários desde a concepção.|A proposta busca uso compartilhado.|A solução já nasce incorporada.|lbi
30.05.01 2 Como a Lei 10.436 caracteriza a Libras?|Sistema linguístico visual-motor com gramática própria|Mímica sem gramática|Português oral reproduzido literalmente|A lei reconhece uma língua estruturada.|Os sinais compõem um sistema gramatical.|A organização linguística é própria.|libras
30.05.02 2 Para que pode servir a datilologia em Libras?|Soletrar um nome próprio|Substituir toda a gramática|Eliminar a necessidade de sinais|O alfabeto manual representa letras.|Soletrar palavras não forma toda a gramática.|Os sinais continuam fundamentais.
30.06.01 2 Qual lei institui a Lei Brasileira de Inclusão da Pessoa com Deficiência?|Lei 13.146/2015|Lei 8.112/1990|Lei 4.320/1964|O Estatuto da Pessoa com Deficiência é a Lei 13.146.|A Lei 8.112 trata de servidores federais.|A Lei 4.320 aborda direito financeiro.|lbi
30.06.02 3 Preservar depoimentos sobre violações passadas para consulta pública atua diretamente em qual dimensão?|Memória|Pagamento de indenização|Condenação judicial automática|O arquivo conserva registros e experiências.|Registrar relatos não efetua pagamento.|A guarda não equivale a sentença.
31.02.01 2 Quantos bytes há em 3 KiB?|3.072|3.000|24|Cada KiB contém 1.024 bytes.|Três mil usa o prefixo decimal.|Multiplicar por oito não converte KiB em bytes.
31.03.01 1 Qual software gerencia recursos e permite executar aplicativos?|Sistema operacional|Apresentação de slides|Arquivo de imagem|O sistema administra memória e processos.|A apresentação usa recursos do sistema.|A imagem é dado armazenado.
31.04.01 2 Um arquivo é copiado para outra pasta. Sem exclusões, onde fica a versão original?|Na pasta de origem|Somente no destino|Na lixeira|Copiar cria outra instância.|Mover é que retira o original da origem.|Não houve exclusão.
32.01.02 2 No Linux, qual caminho é absoluto?|/home/lia/docs|docs/ata|../ata|A barra inicial parte da raiz.|O percurso depende da pasta atual.|Os dois pontos indicam o diretório pai relativo.
32.01.03 1 No macOS, qual recurso permite organizar arquivos em pastas?|Finder|Calculadora|Relógio|O Finder gerencia arquivos e volumes.|A calculadora realiza operações numéricas.|O relógio acompanha horas e alarmes.
32.04.01 2 Para aplicar a mesma identidade visual a muitos slides vinculados, o que editar?|Slide mestre|Notas privadas de uma lâmina|Tempo de transição|O mestre centraliza estilos compartilhados.|Notas orientam o apresentador.|O tempo controla a passagem.
32.05.01 3 Um PDF mostra uma página fotografada sem camada textual. Por que a busca por palavras falha?|Os caracteres são apenas pixels.|A imagem contém texto selecionável.|Todo PDF impede pesquisa.|Falta texto indexável para a busca.|A hipótese exclui a camada de texto.|Muitos PDFs contêm texto pesquisável.
32.05.02 2 Ao exportar uma planilha para CSV simples, o que se preserva mais diretamente?|Valores em linhas e campos|Macros executáveis da pasta|Várias abas com gráficos|CSV registra dados tabulares em texto.|Macros não integram o formato.|O arquivo não preserva a estrutura de abas.
32.05.03 2 Um atalho abre um comando distinto no navegador e no editor. O que conferir?|Aplicativo ativo e contexto do foco|Cor física do teclado|Tamanho do monitor|O programa em foco interpreta o comando.|A cor não define a função.|A diagonal não mapeia atalhos.
33.02.01 2 Uma reunião ocorre toda segunda-feira no mesmo horário. Que configuração evita recriar eventos?|Recorrência semanal|Lembrete único|Exclusão automática|A série semanal agenda as ocorrências.|Um lembrete avisa sobre um evento.|Excluir não cria agendamentos.
33.04.01 3 “Quando chega pedido, se for urgente, avise a equipe.” Qual é a condição?|Ser urgente|Chegar o pedido|Avisar a equipe|A urgência decide se a ação ocorrerá.|A chegada dispara a regra.|O aviso é a ação resultante.
34.01.01 2 Um computador imprime na rede local mesmo sem acesso externo. Que conclusão é válida?|Há comunicação local com a impressora.|Toda a internet funciona.|O computador está sem rede alguma.|A impressão comprova esse caminho local.|O acesso externo continua indisponível.|A impressão usa comunicação de rede.
34.02.01 2 Que serviço traduz nomes de domínio em endereços de rede?|DNS|Editor de texto|Reprodutor de áudio|O DNS resolve consultas de nomes.|Editar textos não resolve domínios.|Reproduzir áudio é outra função.
35.02.02 2 Uma mensagem pressiona a pessoa a entregar um código secreto. Que risco se destaca?|Manipulação social|Defeito mecânico|Falha de impressão|A pressão tenta induzir uma decisão insegura.|Não há componente físico quebrado.|Não há impressão envolvida.
35.03.01 3 O que permite identificar movimentação inesperada após a implantação de controles?|Monitoramento de registros|Somente política impressa|Desativação dos avisos|Registros podem evidenciar ocorrências anormais.|Uma regra escrita não observa eventos.|Desativar alertas reduz a visibilidade.
35.04.01 4 Após cópia completa no domingo e incrementais diárias até quarta, o que restaurar para obter o estado de quarta?|Completa e incrementais de segunda a quarta em ordem|Somente quarta|Somente domingo|Cada incremental depende da base precedente.|A última contém só mudanças recentes.|A completa não abrange mudanças posteriores.
35.05.01 3 Um formulário recolhe dados sem relação com o serviço. Qual princípio da LGPD orienta limitar o excesso?|Necessidade|Publicidade irrestrita|Retenção ilimitada|O art. 6º limita o tratamento ao mínimo necessário.|Divulgar tudo ampliaria a exposição.|Guardar indefinidamente não reduz a coleta.|lgpd
35.05.02 3 Um relatório público contém trecho de acesso restrito separável. Que conduta preserva o acesso parcial previsto na LAI?|Ocultar o trecho protegido e fornecer o restante|Publicar o trecho restrito|Negar tudo automaticamente|A parte acessível pode ser fornecida com ocultação.|A proteção continua válida.|A parte pública permanece acessível.|lai
36.04.01 2 Um portal exige leitura visual de uma imagem sem alternativa. Que solução reduz a barreira?|Oferecer opção acessível equivalente|Diminuir o contraste|Eliminar toda identificação necessária|Outro meio permite concluir a etapa.|Menor contraste dificulta a leitura.|A barreira pode ser removida mantendo a identificação.
36.05.01 3 Um contador começa em 2 e dobra em cada uma de três iterações. Qual o resultado?|16|8|6|A sequência é 4, 8 e 16.|Oito é o segundo resultado.|Multiplicar por três não equivale a dobrar três vezes.
36.05.02 3 Qual decisão é estratégica na gestão de tecnologia?|Definir prioridades para os próximos três anos|Trocar o cabo de uma estação|Imprimir uma ata|O horizonte orienta investimentos e ações.|A troca é uma tarefa operacional.|A impressão é execução rotineira.
36.05.03 3 Uma questão cita apenas “editor de planilhas”, sem versão. Qual afirmação exige ressalva?|A posição exata de um botão|A organização em células|A possibilidade de registrar números|A interface varia entre produtos e versões.|Células são elemento básico da planilha.|Registrar valores é função central.
37.02.01 2 Segundo a Constituição, qual é fundamento da República no art. 1º?|Cidadania|Defesa da paz|Erradicação da pobreza|A cidadania consta do inciso II.|A defesa da paz orienta relações internacionais.|Erradicar a pobreza é objetivo fundamental.|cf
37.03.01 3 Uma reunião pacífica, sem armas e nas condições do art. 5º, XVI, depende de autorização prévia?|Não, prevê-se aviso prévio.|Sim, autorização judicial.|Sim, autorização legislativa.|A Constituição distingue aviso de autorização.|A reunião descrita dispensa licença judicial.|O Legislativo não autoriza caso a caso.|cf
37.03.02 3 Qual garantia protege a liberdade de locomoção diante de coação ilegal?|Habeas corpus|Habeas data|Ação popular|O art. 5º, LXVIII, protege o direito de ir e vir.|Habeas data trata de informações pessoais.|A ação popular tem outro objeto constitucional.|cf
37.04.01 2 Para brasileiro alfabetizado de 17 anos, como a Constituição trata o voto?|Facultativo|Obrigatório|Proibido|O art. 14 permite escolha aos maiores de 16 e menores de 18.|A obrigatoriedade não alcança esse caso.|A idade já permite alistamento.|cf
37.05.01 3 Quem tem competência privativa para legislar sobre direito penal, conforme o art. 22?|União|Município|Distrito exclusivamente por decreto|O inciso I inclui a matéria penal.|Interesse local não autoriza criar crimes.|Decreto distrital não substitui lei penal.|cf
37.06.01 3 Na acumulação constitucionalmente admitida de dois cargos de professor, o que deve ser observado?|Compatibilidade de horários|Dispensa de qualquer limite|Autorização verbal como único requisito|O art. 37, XVI, exige compatibilidade.|A exceção não elimina as demais condições.|A fala da chefia não substitui o texto constitucional.|cf
37.07.01 3 Quem julga anualmente as contas prestadas pelo presidente da República?|Congresso Nacional|TCU em decisão final|Banco Central|O art. 49, IX, atribui o julgamento ao Congresso.|O TCU emite parecer prévio nesse caso.|O Banco Central não julga essas contas.|cf
37.07.02 4 Uma casa com 81 membros vota emenda constitucional. Quantos votos favoráveis correspondem ao mínimo de três quintos?|49|48|41|Três quintos de 81 são 48,6. São necessários 49 votos em cada turno.|Quarenta e oito não alcança a fração.|Maioria absoluta é insuficiente para essa emenda.|cf
37.08.01 2 No impedimento temporário do presidente, quem o substitui em primeiro lugar?|Vice-presidente|Presidente do Senado|Presidente do STF|O art. 79 determina a substituição pelo vice.|O Senado entra em hipótese posterior.|O STF não é o primeiro na ordem.|cf
37.09.01 2 Qual tribunal recebe a função principal de guardar a Constituição federal?|STF|STJ|TST|A atribuição está no art. 102.|O STJ uniformiza a interpretação da lei federal em seu âmbito.|O TST integra a Justiça do Trabalho.|cf
37.09.02 3 Qual instituição representa a União judicialmente, em regra?|Advocacia-Geral da União|Defensoria Pública|Ministério Público|A representação está no art. 131.|A Defensoria presta assistência jurídica aos necessitados.|O Ministério Público não atua como advogado da União.|cf
37.10.01 4 Qual medida exige autorização prévia do Congresso solicitada pelo presidente, conforme art. 137?|Estado de sítio|Estado de defesa|Decreto de feriado|O estado de sítio depende dessa autorização.|O decreto de defesa é submetido posteriormente ao Congresso.|Feriado não é medida constitucional de crise.|cf
37.11.01 2 Qual conjunto integra a seguridade social brasileira?|Saúde, previdência e assistência|Educação, transporte e habitação|Justiça, segurança e defesa|O art. 194 reúne essas três áreas.|Outros direitos sociais não compõem o trio do artigo.|Essas funções têm disciplina distinta.|cf
37.12.01 4 No STF, qual instrumento busca declarar constitucional uma lei federal em controle abstrato?|ADC|ADI|Habeas corpus|A ação declaratória de constitucionalidade tem esse objeto.|A ADI visa à declaração de inconstitucionalidade.|Habeas corpus protege locomoção.|cf
37.12.02 4 Na regra do art. 97, que quórum permite a um tribunal declarar a inconstitucionalidade de lei?|Maioria absoluta do plenário ou órgão especial|Um único voto de relator|Empate numa turma|A reserva de plenário exige essa maioria.|O relator não constitui o colegiado previsto.|Empate não alcança maioria absoluta.|cf
38.01.01 3 Uma autoridade federal pretende delegar a edição de atos normativos. O que prevê o art. 13 da Lei 9.784?|Veda essa delegação|Permite delegação verbal|Exige somente prazo certo|A edição de atos normativos integra as vedações.|A forma oral não supera a proibição.|Limitar o prazo não altera a matéria vedada.|proc
38.01.02 4 Pela LINDB, o que a decisão que invalida ato administrativo deve indicar expressamente?|Consequências jurídicas e administrativas|Somente o número do processo|Só o nome de quem decidiu|A exigência está no art. 21.|A identificação não expõe os efeitos.|A autoria não substitui a análise das consequências.|lindb
38.04.01 3 Usar uma competência para perseguir adversário viola diretamente qual elemento do ato?|Finalidade|Formato do papel|Numeração das folhas|O poder foi usado para objetivo alheio ao interesse público.|A irregularidade não é gráfica.|A paginação não corrige desvio de finalidade.|proc
38.05.01 2 Na Lei 8.112, qual é forma de provimento originário de cargo público federal?|Nomeação|Exoneração|Demissão|O art. 8º inclui nomeação entre as formas de provimento.|Exoneração gera vacância.|Demissão é penalidade que desocupa o cargo.|serv
38.06.02 3 Qual âmbito a Lei 9.784 define diretamente para o processo administrativo?|Administração federal direta e indireta|Só empresas privadas|Todos os municípios como administração federal|O art. 1º delimita a disciplina federal.|O destinatário não é o setor privado em geral.|Aplicação subsidiária local exige exame próprio.|proc
38.07.01 3 Segundo o art. 37, § 6º, o regresso contra o agente causador do dano está ligado a quê?|Dolo ou culpa|Mera ocupação do cargo|Sorteio entre colegas|A Constituição distingue regresso e responsabilidade perante a vítima.|O vínculo sozinho não prova a conduta exigida.|A responsabilidade precisa ser individualizada.|cf
38.08.01 3 Na concessão de serviço, qual extinção se associa à retomada por interesse público conforme art. 37 da Lei 8.987?|Encampação|Caducidade por inadimplemento|Fim ordinário do prazo|A encampação exige lei autorizativa específica e prévia indenização.|Caducidade se liga à inexecução da concessionária.|A retomada ocorre durante o prazo.|conc
38.09.01 3 Qual modalidade a Lei 14.133 prevê como obrigatória, em regra, para adquirir bens comuns por licitação?|Pregão|Leilão|Concurso|O pregão se aplica a padrões usuais de mercado objetivamente definidos.|O leilão se destina à alienação.|O concurso seleciona trabalho técnico, científico ou artístico.|lic
38.09.02 3 Qual diploma federal estabelece o estatuto jurídico próprio das empresas públicas e sociedades de economia mista?|Lei 13.303/2016|Lei 8.112/1990|Código Penal|A Lei das Estatais inclui regras de licitação dessas empresas.|A lei de servidores não é o estatuto das empresas.|O Código Penal tipifica infrações.|est
38.10.01 2 O próprio órgão federal anula seu ato ilegal. Que controle exerce?|Autotutela|Controle exclusivamente judicial|Controle parlamentar externo|A Lei 9.784, art. 53, prevê atuação sobre os próprios atos.|Não houve decisão de juiz.|O Legislativo não aparece no caso.|proc
38.10.02 3 Na redação da Lei 8.429 dada pela Lei 14.230, que elemento subjetivo caracteriza os atos tipificados nos arts. 9º a 11?|Dolo|Culpa simples suficiente|Responsabilidade pessoal automática|O art. 1º exige conduta dolosa tipificada.|Negligência isolada não satisfaz essa exigência.|A mera ocupação do cargo não basta.|imp
38.10.03 3 Na Lei 12.846, como é a responsabilidade administrativa e civil da pessoa jurídica por ato lesivo praticado em seu interesse ou benefício?|Objetiva|Sempre dependente da culpa do diretor|Exclusivamente penal|O art. 2º admite responsabilização objetiva da entidade.|A responsabilidade individual tem exame distinto.|A lei trata de responsabilidade administrativa e civil.|anti
38.11.01 2 No Código Civil, uma praça pública aberta à coletividade é exemplo de bem de que espécie?|Uso comum do povo|Uso especial de repartição|Dominical sem destinação|O art. 99 cita praças no primeiro grupo.|O uso não é reservado a uma repartição.|A praça possui destinação coletiva.|cc
39.01.01 2 Uma portaria isolada pretende criar um crime. Que princípio impede essa inovação?|Reserva legal|Publicidade do expediente|Informalidade|O art. 1º do Código Penal exige lei anterior.|Divulgar uma portaria não a transforma em lei.|A criação de crimes exige forma legal.|cp
39.01.02 3 A ação ocorre em março e o resultado em abril. Pelo art. 4º do Código Penal, qual o tempo do crime?|Março|Abril|Data do julgamento|Vale o momento da ação ou omissão.|A data do resultado não prevalece nesse artigo.|O processo é posterior ao fato.|cp
39.02.01 4 Podendo prosseguir na execução, o agente voluntariamente deixa de continuar. Qual instituto é descrito?|Desistência voluntária|Tentativa por obstáculo externo|Consumação necessária|O art. 15 trata da interrupção voluntária da execução.|O enunciado não apresenta impedimento externo.|Deixar de prosseguir não assegura consumação.|cp
39.03.01 3 No Código Penal, a legítima defesa, quando preenchidos os requisitos, afasta o quê?|Ilicitude|Existência física do ato|Necessidade de apurar os requisitos|O art. 23 inclui a legítima defesa como justificante.|O comportamento pode ter ocorrido.|A caracterização depende do caso e dos requisitos.|cp
39.04.01 3 Duas pessoas concorrem para um único delito. Que dimensão o número de envolvidos evidencia?|Pluralidade de agentes|Dois crimes necessariamente|Concurso material obrigatório|Mais de uma pessoa participa do fato.|O caso indica delito único.|Concurso material exige mais de um crime.|cp
39.05.01 2 Em qual título do Código Penal está o crime de furto?|Crimes contra o patrimônio|Crimes contra a vida|Crimes contra a fé pública|O art. 155 integra a tutela patrimonial.|A vida é objeto de outro capítulo.|A fé pública envolve confiança em sinais e documentos.|cp
39.05.02 3 No art. 316 do Código Penal, qual verbo distingue a concussão da mera solicitação de vantagem indevida?|Exigir|Pedir|Receber|A exigência caracteriza o núcleo da concussão.|Solicitar aparece na corrupção passiva.|Receber não é o verbo distintivo pedido.|cp
39.06.01 4 Se uma lei especial penal prevê regra geral diversa, como se aplica o art. 12 do Código Penal?|Prevalece a disposição especial no ponto|Ignora-se a lei especial|Somam-se regras incompatíveis|As regras gerais do Código valem se a lei especial não dispuser diversamente.|A ressalva preserva a disciplina própria.|A ressalva resolve a incompatibilidade.|cp
39.06.02 4 Para aplicar uma tese penal vinculante a um fato, qual comparação é indispensável?|Pressupostos da tese e fatos relevantes|Somente extensão do texto|Nome do arquivo digital|A hipótese jurídica deve corresponder aos fatos sob exame.|O número de páginas não define aplicabilidade.|O arquivo não substitui o teor normativo.|cf
40.01.01 2 Na estrutura acusatória do CPP, quem deve julgar de modo imparcial?|Juiz|Órgão acusador|Defensor|A função jurisdicional se distingue das partes.|A acusação sustenta a pretensão acusatória.|A defesa protege os interesses do acusado.|cpp
40.02.01 3 Segundo o art. 17 do CPP, a autoridade policial pode mandar arquivar o inquérito?|Não possui essa atribuição.|Sim, por despacho próprio.|Sim, se o relatório for curto.|O dispositivo afasta o arquivamento pela autoridade policial.|O despacho próprio não cria competência.|A extensão dos autos não altera a regra.|cpp
40.02.02 3 Requisitar a instauração de inquérito policial é função constitucional de qual instituição no art. 129, VIII?|Ministério Público|Tribunal de Contas|Defensoria como titular da ação pública|A requisição integra as funções do Ministério Público.|O controle de contas possui outro objeto.|A Defensoria não é titular da acusação pública.|cf
40.03.01 2 A ação penal pública é promovida pelo Ministério Público mediante qual peça?|Denúncia|Contestação civil|Sentença|O art. 24 do CPP indica a denúncia.|Contestação responde a uma demanda civil.|Sentença é ato jurisdicional.|cpp
40.04.01 3 Que instituto protege a imparcialidade se o juiz é amigo íntimo de uma das partes, conforme art. 254 do CPP?|Suspeição|Continência|Perempção|A amizade íntima integra as hipóteses de suspeição.|Continência diz respeito à reunião de causas.|Perempção não regula essa relação pessoal.|cpp
40.05.01 3 Como se denomina a documentação da história cronológica de um vestígio no CPP?|Cadeia de custódia|Rol de testemunhas|Carta precatória|O art. 158-A disciplina a rastreabilidade do vestígio.|O rol identifica pessoas a ouvir.|A carta comunica atos entre juízos.|cpp
40.05.02 3 Qual tratamento o art. 5º, LVI, dá às provas obtidas por meios ilícitos?|São inadmissíveis no processo.|São automaticamente obrigatórias.|Dispensam exame de origem.|O texto constitucional prevê inadmissibilidade.|A origem ilícita contraria a admissibilidade.|É preciso avaliar a licitude da obtenção.|cf
40.06.01 3 Qual medida o art. 319 do CPP prevê como cautelar diversa da prisão?|Comparecimento periódico em juízo|Condenação definitiva|Perda automática dos direitos políticos|O comparecimento pode ser imposto nas condições fixadas.|A sentença definitiva não é essa cautelar.|A lista não prevê essa perda automática.|cpp
41.01.01 2 A afirmação de que todas as pessoas são titulares de direitos humanos expressa qual princípio?|Universalidade|Privilégio por nacionalidade|Restrição por patrimônio|A titularidade decorre da condição humana.|A premissa não exige nacionalidade determinada.|A condição econômica não limita a titularidade.|cadh
41.02.01 2 A Convenção Americana sobre Direitos Humanos é que tipo de instrumento?|Tratado internacional|Regulamento interno de empresa|Decisão individual de servidor|É um acordo internacional entre Estados.|Seu alcance supera a organização privada.|Um agente isolado não celebra a convenção em nome próprio.|cadh
41.03.01 3 Pela Convenção Americana, a qual órgão uma pessoa pode apresentar petição por violação de direitos convencionais?|Comissão Interamericana|Corte Interamericana diretamente como autora individual|Congresso municipal|O art. 44 admite petições à Comissão.|O art. 61 reserva a submissão à Corte à Comissão e aos Estados Partes.|Não é órgão do sistema interamericano.|cadh
41.04.01 4 Qual rito confere a tratado de direitos humanos equivalência a emenda constitucional no art. 5º, § 3º?|Dois turnos em cada Casa, três quintos dos membros em cada votação|Um turno por maioria simples|Apenas assinatura presidencial|O rito qualificado combina quórum e turnos em ambas as Casas.|A maioria simples não satisfaz a regra.|A atuação isolada do Executivo não cumpre o rito.|cf
41.05.01 3 Oferecer acessibilidade para assegurar participação em igualdade de condições exemplifica o quê?|Proteção específica ligada à igualdade|Supressão da autonomia|Exclusão por deficiência|A medida busca remover barreiras à participação.|O acesso pode ampliar escolhas pessoais.|O objetivo é incluir, não afastar.|lbi
41.05.02 3 Qual medida tem função reparatória material mais direta após dano reconhecido?|Indenização à vítima|Indexação de documentos públicos|Catalogação de fotografias|A compensação econômica atende à dimensão material.|Indexar contribui para memória e pesquisa.|O catálogo preserva registros históricos.|cadh
41.06.01 2 A prisão retira a proteção constitucional da integridade moral da pessoa presa?|Não, a proteção permanece.|Sim, em qualquer prisão.|Depende apenas do regime de visitas.|O art. 5º, XLIX, assegura integridade física e moral.|A restrição de liberdade não elimina essa proteção.|A garantia independe do calendário de visitas.|cf
41.06.02 3 Diante de notícia de violência contra pessoa sob custódia, qual resposta é compatível com a proteção de direitos?|Acionar os canais competentes de proteção e apuração|Presumir que a custódia elimina direitos|Divulgar dados íntimos ao público|A proteção da integridade exige resposta institucional.|A pessoa presa mantém garantias fundamentais.|Expor a intimidade pode ampliar o dano.|cf
42.01.01 3 Quando começa a personalidade civil da pessoa natural segundo o art. 2º do Código Civil?|Nascimento com vida|Registro de eleitor|Maioridade|O artigo resguarda desde a concepção os direitos do nascituro e fixa esse marco.|O registro eleitoral tem outra finalidade.|Maioridade trata de capacidade, não do início da personalidade.|cc
42.02.01 3 Qual requisito de validade do negócio jurídico consta do art. 104 do Código Civil?|Objeto lícito, possível e determinado ou determinável|Preço sempre elevado|Reconhecimento obrigatório de firma em todo negócio|O objeto precisa reunir essas características.|O valor elevado não é requisito geral.|A forma depende da exigência legal aplicável.|cc
42.03.01 3 Na obrigação positiva e líquida com termo certo, o inadimplemento imputável no vencimento produz, em regra, qual efeito?|Mora de pleno direito|Perdão automático da dívida|Quitação imediata|O art. 397 disciplina a mora pelo vencimento.|Perdão dependeria de outra causa.|Não houve a prestação devida.|cc
42.04.01 2 Quem exerce de fato algum poder inerente à propriedade pode ser qualificado, nos termos do art. 1.196, como quê?|Possuidor|Necessariamente proprietário registral|Credor tributário|O artigo define a posse pelo exercício de fato.|A posse não comprova por si o registro.|O exercício de fato não constitui crédito fiscal.|cc
42.04.02 3 Um produto causa acidente por insegurança além do que se espera legitimamente. Qual categoria do CDC interessa diretamente?|Defeito de segurança|Simples escolha estética|Direito autoral|O art. 12 examina a segurança legitimamente esperada.|Há dano ligado à segurança, não só aparência.|Não se discute criação intelectual.|cdc
42.05.01 2 No processo civil, qual ato convoca o réu para integrar a relação processual?|Citação|Sentença|Acórdão|O art. 238 do CPC define a citação.|A sentença é pronunciamento judicial.|O acórdão resulta de julgamento colegiado.|cpc
42.06.01 3 Qual princípio orienta os Juizados Especiais segundo o art. 2º da Lei 9.099?|Oralidade|Formalismo rígido|Demora obrigatória|O artigo prevê oralidade e simplicidade.|O rito se orienta pela informalidade.|A celeridade é um dos critérios legais.|jec
42.06.02 3 O juiz civil pretende decidir com fundamento novo sem ouvir as partes. Qual regra do art. 10 do CPC deve observar?|Proibição da decisão surpresa|Sigilo absoluto em todo processo|Dispensa automática do contraditório|Deve haver oportunidade de manifestação sobre o fundamento.|Sigilo não resolve o dever de ouvir.|Até matéria apreciável de ofício exige observar a regra.|cpc
43.01.01 3 Segundo a CLT, qual característica integra a definição de empregado?|Prestação pessoal subordinada, não eventual e remunerada|Atividade gratuita necessariamente|Pessoa jurídica como empregada|O art. 3º exige pessoa física e os elementos descritos.|A definição inclui salário.|A lei descreve pessoa física.|clt
43.02.01 3 Para férias anuais com remuneração normal de R$ 3.000, qual o acréscimo constitucional mínimo?|R$ 1.000|R$ 300|R$ 3.000|O art. 7º prevê pelo menos um terço. Divida 3.000 por 3.|Dez por cento fica abaixo do mínimo.|Esse é o valor base integral.|cf
43.03.01 2 Qual ramo julga, em regra, ações decorrentes de vínculo de emprego privado?|Justiça do Trabalho|Justiça Eleitoral|Justiça Militar|O art. 114 abrange essa relação de trabalho.|Não se discutem eleições.|Não há matéria militar.|cf
43.03.02 3 Antes de comparar a competência em demandas de servidor estatutário e empregado celetista, o que identificar?|Natureza do vínculo e pedido|Apenas a profissão|Somente o endereço residencial|O regime jurídico orienta a análise da competência.|A mesma profissão admite vínculos diferentes.|O endereço não define sozinho o ramo judicial.|cf
43.04.01 2 Qual componente da seguridade social possui caráter contributivo no regime geral?|Previdência social|Assistência social|Saúde pública|O art. 201 prevê o caráter contributivo.|A assistência independe de contribuição prévia.|O acesso à saúde é universal.|cf
43.04.02 3 Na Lei 8.213, que expressão corresponde ao número mínimo de contribuições mensais para certos benefícios?|Carência|Salário de benefício|Data de nascimento|O art. 24 define esse período.|O salário de benefício se relaciona ao cálculo do valor.|Idade e contribuições são critérios distintos.|prev
43.05.01 2 Que risco está diretamente ligado à pensão por morte do segurado?|Falecimento do segurado|Mera troca de local de trabalho|Início de férias|A proteção se dirige aos dependentes nas condições legais.|A transferência não configura o evento morte.|Férias não geram pensão por morte.|prev
43.05.02 3 Como se classifica o benefício de prestação continuada da LOAS?|Benefício assistencial|Aposentadoria contributiva|Remuneração de cargo público|A LOAS situa o BPC na assistência social.|Não é necessário classificá-lo como aposentadoria.|O benefício não corresponde a trabalho prestado.|loas
43.05.03 3 Ao resolver questão sobre aposentadoria sujeita a transição, que dado temporal é relevante?|Data de filiação e datas dos requisitos|Data de impressão da prova apenas|Horário de abertura do prédio|A regra aplicável pode variar com a situação no tempo.|A impressão não situa o histórico do segurado.|O horário predial não define o regime.|cf
44.01.01 3 Pelo art. 7º do CTN, qual atribuição se distingue da competência legislativa tributária indelegável?|Arrecadação entre pessoas jurídicas de direito público nas condições legais|Criação de imposto por contrato privado|Alteração constitucional por convênio|A função administrativa de arrecadar admite atribuição nos termos legais.|Contrato privado não cria competência tributária.|Convênio não altera a Constituição.|ctn
44.02.01 3 Que tributo se relaciona ao exercício regular do poder de polícia, conforme o CTN?|Taxa|Imposto por definição independente de atuação específica|Contribuição de melhoria por obra pública|O art. 77 admite taxa nessa hipótese.|O imposto não tem essa vinculação específica.|A contribuição de melhoria se liga à valorização por obra.|ctn
44.03.01 2 Como o CTN chama quem deve pagar o tributo na obrigação principal?|Sujeito passivo|Sujeito ativo|Órgão julgador necessariamente|O art. 121 trata do obrigado ao pagamento.|O sujeito ativo exige o cumprimento.|Julgar uma controvérsia é função distinta.|ctn
44.04.01 3 Segundo o art. 151 do CTN, o parcelamento produz qual efeito sobre a exigibilidade do crédito?|Suspensão|Extinção imediata integral|Criação de novo imposto|O parcelamento figura no inciso VI.|A adesão não equivale ao pagamento integral.|O fato não cria espécie tributária.|ctn
44.05.01 3 Que instrumento constitucional estima receitas e fixa despesas anuais?|LOA|Plano diretor urbano|Código de posturas|O orçamento anual organiza a previsão e a fixação.|O plano diretor orienta a política urbana.|O código disciplina condutas locais.|cf
44.05.02 3 A dotação é de 80 mil e já foram empenhados 65 mil, sem outras alterações. Qual o saldo para novos empenhos?|15 mil|80 mil|145 mil|Subtraia 65 de 80. O empenho utiliza a autorização.|Esse era o total original.|Somar o utilizado amplia indevidamente o saldo.|orc
45.01.01 3 Na Lei 8.112, o deslocamento do servidor dentro do mesmo quadro é denominado como?|Remoção|Redistribuição do cargo|Demissão|O art. 36 disciplina a remoção.|A redistribuição tem por objeto o cargo.|Demissão implica desligamento.|serv
45.01.02 2 Qual norma trata especificamente do processo administrativo no âmbito federal?|Lei 9.784/1999|Código Penal|Código de Trânsito|A disciplina geral federal está nessa lei.|O Código Penal descreve infrações penais.|A circulação viária constitui outra matéria.|proc
45.02.01 2 O pedido de acesso a informação pública remete diretamente a qual diploma federal?|Lei 12.527/2011|Lei 8.112/1990 como único diploma|Código Civil como única fonte|A Lei de Acesso à Informação regulamenta esse direito.|O estatuto dos servidores não esgota o tema.|Há legislação específica de acesso.|lai
45.02.02 3 Qual medida reduz exposição de dados pessoais desnecessários num relatório?|Limitar os campos à finalidade e proteger o acesso|Criar cópias públicas integrais|Recolher campos extras sem propósito|Necessidade e segurança orientam a medida.|Cópias públicas ampliam exposição.|Dados extras sem propósito contrariam a necessidade.|lgpd
45.03.01 3 Que característica distingue o Distrito Federal dos estados no art. 32 da Constituição?|Não admite divisão em municípios.|Não possui competências legislativas.|Depende de prefeito distrital.|A Constituição veda a divisão municipal do DF.|O DF acumula competências estaduais e municipais.|A chefia do Executivo distrital é exercida por governador.|cf
45.03.02 3 Onde iniciar a pesquisa sobre atribuição de secretaria estadual criada por lei local?|Legislação oficial do estado correspondente|Lei de outro estado por analogia automática|Opinião privada sem identificação|A competência precisa ser verificada no ente responsável.|Leis estaduais podem divergir.|Falta fonte normativa verificável.|cf
45.03.03 3 Um estatuto hipotético abrange unicamente servidores estaduais efetivos. Quem está incluído pela hipótese?|Ocupante de cargo efetivo estadual|Empregado de outro município|Servidor federal sem vínculo estadual|O vínculo atende aos dois requisitos.|O ente do vínculo é diferente.|A regra dada exige vínculo estadual.|cf
45.04.01 2 Qual instrumento rege o município segundo o art. 29 da Constituição?|Lei orgânica municipal|Estatuto de uma empresa|Regimento de tribunal estrangeiro|A lei orgânica estrutura a organização municipal.|O estatuto empresarial tem outro objeto.|O regimento citado não rege o município.|cf
45.04.02 3 O edital exige norma local na redação vigente até maio. Como tratar alteração que só entra em vigor em agosto, sem retroatividade?|Separar a alteração posterior do texto exigido|Aplicá-la automaticamente em maio|Ignorar todas as versões|O corte temporal exclui a alteração futura.|A vigência informada ainda não começou.|É possível localizar a versão de maio.|lindb
45.05.01 3 Para distinguir missão institucional de criação jurídica de autarquia, que fonte procurar primeiro para a criação?|Lei específica|Slogan da campanha|Entrevista sem base documental|O art. 37, XIX, exige lei específica para criar autarquia.|A missão divulgada não cria a entidade.|A entrevista não substitui o ato normativo.|cf
45.05.02 2 Uma autarquia federal integra qual parcela da estrutura administrativa?|Administração indireta|Ministério como órgão interno|Poder Legislativo municipal|A autarquia tem personalidade jurídica própria.|O ministério integra a estrutura direta.|A hipótese descreve entidade federal.|dl200
45.06.01 3 Um eleitor de 17 anos atende ao requisito de idade para vereador?|Não, a idade mínima é 18 anos.|Sim, basta ser eleitor.|Não, a idade mínima é 35 anos.|O art. 14 distingue votar e ser elegível.|Alistamento não assegura todas as condições.|Trinta e cinco anos é requisito para outros cargos.|cf
45.06.02 2 Qual cargo é preenchido por sistema proporcional no Brasil?|Deputado federal|Presidente da República|Senador|O art. 45 prevê representação proporcional na Câmara.|A eleição presidencial é majoritária.|O Senado adota sistema majoritário.|cf
45.06.03 2 Qual órgão integra a Justiça Eleitoral no art. 118?|Junta Eleitoral|Câmara Municipal|Assembleia Legislativa|As juntas constam da lista constitucional.|A Câmara é órgão legislativo municipal.|A Assembleia é órgão legislativo estadual.|cf
45.06.04 3 O comando pede regra constitucional sobre elegibilidade. Qual fonte tem prioridade?|Art. 14 da Constituição|Cartaz de candidato|Pesquisa de intenção de voto|O artigo reúne condições constitucionais de elegibilidade.|Publicidade eleitoral não é norma.|Preferência do eleitor não define elegibilidade.|cf
45.07.01 3 Um caso discute atribuições de controlador de dados pessoais. Qual lei consultar diretamente?|Lei Geral de Proteção de Dados|Lei de concessões de serviços públicos|Lei de responsabilidade fiscal|A LGPD define os agentes de tratamento.|Delegação de serviço público é outro tema.|O foco fiscal não identifica o controlador de dados.|lgpd
45.07.02 3 O edital separa deveres gerais federais e uma técnica exclusiva da carreira. Onde buscar os deveres funcionais da Lei 8.112?|Regime jurídico dos servidores federais|Manual de equipamento apenas|Tabela de preços do fornecedor|O art. 116 apresenta deveres gerais dos servidores abrangidos.|O manual descreve operação técnica.|Preços não definem deveres estatutários.|serv
46.01.01 2 Uma fábrica mede movimentos e tempo de cada tarefa para elevar a produtividade. Que perspectiva clássica predomina?|Administração científica|Relações humanas|Teoria da contingência|O enfoque de Taylor parte da execução de tarefas.|O caso não privilegia relações de grupo.|O foco não é adaptação às condições externas.
46.02.01 2 A equipe fixa metas para o próximo ano e escolhe estratégias. Qual função administrativa predomina?|Planejamento|Controle de resultados já obtidos|Execução operacional|A equipe define o que alcançar e como agir.|Não se comparam resultados passados.|A ação ainda está sendo preparada.
46.03.01 2 Um organograma agrupa finanças, compras e pessoal por especialidade. Qual o critério de departamentalização?|Funcional|Geográfico|Por cliente|As áreas representam funções exercidas.|Não há divisão por território.|Não se distinguem grupos atendidos.
46.05.01 3 Sob prazo curto, a gestora escolhe a primeira solução que cumpre requisitos mínimos. Que ideia explica a decisão?|Racionalidade limitada|Otimização exaustiva|Certeza de conhecer todas as alternativas|A solução satisfatória responde aos limites de tempo e informação.|Não foram avaliadas todas as possibilidades.|O critério permite decidir sem conhecer todas.
47.03.01 3 Um ministério reparte tarefas entre departamentos sem criar pessoas jurídicas. Que fenômeno ocorre?|Desconcentração|Descentralização para autarquia|Concessão a empresa privada|As funções se repartem dentro da mesma pessoa jurídica.|Uma autarquia teria personalidade própria.|Não houve delegação contratual a terceiro.
47.04.01 3 Após dois anos de uma regra, a agência compara os efeitos observados com as metas. Qual etapa predomina?|Avaliação de resultados regulatórios|Análise prévia da proposta ainda inexistente|Consulta anterior à publicação|Os dados são posteriores à vigência.|A norma já está em execução.|A avaliação ocorre após a publicação.
48.05.01 3 Uma trabalhadora relata discriminação. Qual resposta inicial respeita acolhimento e apuração?|Escutar com privacidade e orientar sobre os canais competentes|Exigir exposição pública imediata|Declarar culpa antes da apuração|O acolhimento preserva a pessoa e permite encaminhamento.|A exposição pode agravar o dano.|A apuração exige procedimento próprio.
48.05.02 3 Um arquivo de pessoal contém laudos e dados cadastrais. Qual medida reduz acesso indevido?|Restringir a consulta segundo a função e a necessidade|Compartilhar por grupo aberto|Divulgar cópias para toda a equipe|Acesso limitado reduz a exposição de dados sensíveis.|Um grupo aberto inclui pessoas sem necessidade de consulta.|A equipe inteira não precisa dos laudos.|lgpd
49.01.01 2 Antes de somar pedidos de papel em caixas e pacotes, o que normalizar?|Unidade e quantidade por embalagem|Nome de quem pediu|Cor da sala de compras|Só quantidades na mesma unidade podem ser somadas.|A autoria não converte as unidades.|O ambiente não define a quantidade.
49.02.01 4 Consumo de 12 peças por dia, reposição em 5 dias e segurança de 18 peças. Qual o ponto de pedido?|78 peças|60 peças|35 peças|Calcule 12 vezes 5 e acrescente 18.|Esse valor ignora a segurança.|A soma simples mistura dias e peças.
49.03.01 2 A nota indica 70 unidades e a contagem física mostra 65. Que providência cabe antes do aceite integral?|Registrar a divergência e conferir o pedido|Atestar setenta sem ressalva|Alterar a contagem sem verificar|A diferença exige conferência documental e física.|O ateste excederia o material recebido.|Mudar o registro não resolve a falta.
49.03.02 3 Que arranjo favorece a segregação de funções na compra pública?|Separar solicitação, conferência e autorização de pagamento|Concentrar as decisões sem revisão|Suprimir o registro da entrega|A divisão reduz o risco de falhas não detectadas.|A concentração dificulta o controle cruzado.|O registro é necessário à rastreabilidade.|lic
49.04.01 2 Sob a regra de primeiro a vencer, primeiro a sair, qual lote em boas condições sai antes, no mesmo ano?|Validade em março|Validade em junho|Validade em agosto|Março é o vencimento mais próximo.|Junho ocorre depois de março.|Agosto é o último dos três meses.
49.05.01 2 Uma mesa muda de sala, mas continua no patrimônio. Qual registro corresponde à mudança?|Transferência de localização|Baixa definitiva|Alienação|O órgão conserva o bem e atualiza sua posição.|A mesa permanece no acervo.|Não houve transmissão da propriedade.
49.06.01 4 De 100 pedidos, 90 chegaram no prazo. Desses, 84 vieram completos. Que percentual do total atendeu aos dois critérios?|84%|90%|93,33%|São 84 de 100 pedidos simultaneamente pontuais e completos.|Seis pedidos pontuais estavam incompletos.|Essa razão usa apenas as entregas pontuais no denominador.
49.06.02 3 Um pedido feito dia 4 foi recebido dia 11 do mesmo mês. Quantos dias corridos decorreram, excluído o inicial?|7|8|15|Subtraia o dia 4 do dia 11.|Oito incluiria os dois extremos.|A soma das datas não mede o intervalo.
50.01.01 2 Um contrato digital integra o processo em que foi produzido. O que caracteriza seu vínculo arquivístico?|Relação com a atividade e os demais documentos|Cor da tela|Tamanho do monitor|A produção documental ocorre no contexto de uma atividade.|A interface não estabelece o vínculo.|A tela não determina a origem documental.
50.02.01 2 Documentos em uso frequente pelo setor que os produziu estão tipicamente em qual fase?|Corrente|Intermediária de uso pouco frequente|Permanente por definição|A consulta frequente caracteriza a fase corrente.|A função administrativa ainda é frequente.|O uso atual não prova valor permanente.|arq
50.03.01 2 O processo passa do protocolo ao setor técnico e depois à direção. Que aspecto foi descrito?|Tramitação|Eliminação|Restauração física|O percurso mostra a circulação entre unidades.|Não houve descarte.|O suporte não foi reparado.
50.03.02 3 Qual procedimento preserva o rastreio sem abrir o conteúdo restrito ao público?|Registrar eventos e limitar acesso ao teor|Apagar todo histórico|Publicar o processo integralmente|O registro permite rastrear e a permissão protege o conteúdo.|Sem histórico perde-se a rastreabilidade.|A divulgação integral desrespeita a restrição.
50.04.01 2 Qual termo designa a passagem para guarda permanente segundo a destinação arquivística?|Recolhimento|Transferência para guarda intermediária|Eliminação|Recolher destina à custódia permanente.|Transferir para a fase intermediária é outra etapa.|A eliminação encerra a guarda.
50.05.01 3 Um acervo usa formato digital obsoleto. Qual medida protege o acesso futuro?|Migrar de forma controlada e verificar o resultado|Apenas renomear a extensão|Apagar a origem antes de validar|A migração documentada deve conservar o conteúdo acessível.|Trocar o nome não converte a estrutura.|A eliminação prematura impede recuperação.
50.06.01 3 O setor guarda PDFs numa pasta sem controle de prazos. O que falta para gerir a destinação arquivística?|Classificação e aplicação de tabela de temporalidade|Somente ampliar o disco|Mudar o papel de parede|A destinação exige regras de guarda e avaliação.|Espaço extra não define prazos.|A aparência não controla documentos.
51.01.01 2 Uma usuária quer a segunda via de um comprovante. Qual orientação confirma a demanda e aponta o primeiro passo?|“Você precisa de outra via? Vamos localizar o protocolo.”|“Volte outro dia.”|“Esse pedido é estranho.”|A pergunta confere o objetivo e a ação inicia a busca.|O adiamento não orienta.|O julgamento pessoal cria barreira.
51.02.01 2 Uma pessoa com deficiência chega acompanhada. A quem dirigir a pergunta sobre sua preferência de comunicação?|À própria pessoa|Somente ao acompanhante|À fila inteira|A escolha da pessoa preserva autonomia.|A presença de acompanhante não transfere automaticamente a escolha.|A exposição coletiva fere a privacidade.|lbi
51.03.01 2 De 80 solicitações, 60 foram resolvidas no primeiro contato. Qual a taxa de resolução inicial?|75%|25%|60%|Divida 60 por 80 e multiplique por cem.|Essa é a parcela sem resolução inicial.|Sessenta é a contagem, não a porcentagem.
51.04.01 2 Qual registro permite acompanhar uma decisão de reunião?|“Lia enviará a minuta até sexta.”|“Assunto discutido.”|“A equipe estava presente.”|Há agente, tarefa e prazo.|A discussão não define providência.|Presença não informa o compromisso.
51.05.01 3 O retorno ao usuário vence dia 15 e o parecer interno dia 11. Qual a margem em dias corridos entre os prazos?|4 dias|11 dias|26 dias|Subtraia 11 de 15 no mesmo mês.|Onze é uma data, não a diferença.|Somar os dias não mede a margem.
52.01.01 3 Um pedido aguarda quatro dias entre análise e assinatura de cinco minutos. Onde investigar a maior espera descrita?|Fila entre análise e assinatura|Duração da assinatura exclusivamente|Arquivo posterior à entrega|A fila consome quatro dias.|A assinatura isolada dura apenas minutos.|O enunciado não mediu o arquivo.
52.02.01 4 Após uma etapa de 2 dias, dois ramos paralelos duram 5 e 7 dias. Ambos precisam terminar antes de uma etapa final de 3 dias. Qual o prazo mínimo?|12 dias|17 dias|10 dias|Some 2, o ramo mais longo de 7 e 3.|A soma de todos os ramos ignora o paralelismo.|O ramo de cinco dias não determina o término.
52.03.01 2 Um quadro limita a três tarefas simultâneas na execução. Que prática está em uso?|Limite de trabalho em curso|Proibição de inspeção|Eliminação de prioridades|Há teto para atividades em execução.|É possível acompanhar o fluxo.|A equipe ainda escolhe o que iniciar.
52.04.01 2 Que ferramenta organiza possíveis causas de atraso por categorias em um esquema de espinha de peixe?|Diagrama de Ishikawa|Organograma|Calendário mensal|O diagrama relaciona causas prováveis ao efeito.|O organograma mostra estrutura de autoridade.|O calendário organiza datas.
52.05.01 3 Um risco tem 20% de probabilidade de causar perda de R$ 8.000 e nenhuma perda nos demais cenários. Qual a perda esperada?|R$ 1.600|R$ 8.000|R$ 6.400|Multiplique 8.000 por 0,20.|O impacto integral só ocorre em parte dos cenários.|Foi aplicada a chance complementar.
53.02.01 3 Um salário sobe 10% enquanto todos os preços da cesta também sobem 10%. Como fica o poder de compra dessa cesta?|Igual|Aumenta 10%|Cai 10%|Renda e preço recebem o mesmo fator.|O aumento nominal é absorvido pelos preços.|A renda também aumentou.
53.02.02 3 Produzir 20 peças custa 300 e produzir 21 custa 312. Qual o custo marginal dessa peça adicional?|12|15|312|Subtraia 300 de 312.|Quinze era o custo médio das vinte peças.|Esse é o custo total novo.
53.03.01 3 Antes do contrato, só o vendedor conhece a qualidade do produto. Que risco informacional pode surgir?|Seleção adversa|Risco moral exclusivamente posterior|Informação simétrica|A informação oculta já existe na negociação.|O caso não descreve ação tomada após contratar.|As partes dispõem de informações distintas.
53.03.02 3 Dada a escolha do rival, uma estratégia oferece retorno 7 e outra retorno 5. Qual maximiza o retorno próprio nessa situação?|A de retorno 7|A de retorno 5|Ambas necessariamente equivalentes|A melhor resposta compara pagamentos sob a mesma ação rival.|Cinco fica abaixo de sete.|Os pagamentos fornecidos são diferentes.
53.04.01 3 A quantidade produzida não muda e todos os preços dobram. Como varia o produto a preços constantes?|Não varia|Dobra|Cai pela metade|A base fixa isola a variação das quantidades.|O produto nominal é que dobraria.|Não houve redução de produção.
53.05.01 4 Produzir um tecido custa duas frutas em A e cinco frutas em B. Quem tem vantagem comparativa em tecido?|A|B|Empate|A sacrifica menos frutas por tecido.|B apresenta maior custo de oportunidade.|Os custos relativos são diferentes.
53.06.01 3 Para comparar valores monetários brasileiros distantes no tempo, mesmo após converter as moedas, que ajuste é necessário para avaliar poder de compra?|Trazer os valores a preços de uma mesma data|Somar os valores nominais|Desconsiderar as variações de preços|Uma base de preços comum torna a comparação real.|A soma não corrige a inflação.|A conversão monetária sozinha pode ser insuficiente.
53.07.01 2 Uma entidade recebe depósitos e concede empréstimos. Qual função econômica o exemplo destaca?|Intermediação financeira|Produção de lei federal|Julgamento de contas públicas|A instituição conecta poupadores e tomadores.|A atividade descrita não cria leis.|A operação não julga contas.
53.07.02 2 Qual instrumento brasileiro permite transferências instantâneas de recursos entre contas?|Pix|Consentimento para compartilhamento de dados|Índice de preços|O Pix viabiliza pagamentos e transferências instantâneas.|Autorizar acesso a dados não efetua por si uma transferência.|O índice mede variação de preços.|pix
54.06.01 3 Ativo circulante de 360 e passivo circulante de 240. Qual a liquidez corrente?|1,5|120|0,67|Divida o ativo circulante pelo passivo circulante.|A diferença mede o capital circulante líquido.|A razão foi invertida.
55.05.01 3 Pelo art. 165, § 3º, da Constituição, qual relatório é publicado após cada bimestre?|Relatório Resumido da Execução Orçamentária|Balanço anual apenas|Relatório de gestão fiscal como única resposta|O Executivo publica o RREO até trinta dias após o encerramento do bimestre.|O ciclo pedido é bimestral.|O RGF tem periodicidade própria na LRF.|cf
55.05.02 3 Para interpretar lançamento de um exercício já encerrado, que plano de contas consultar primeiro?|Versão aplicável ao exercício|Sempre a versão futura|Primeiro plano encontrado sem data|A referência temporal preserva a classificação da época.|Uma edição futura pode alterar códigos.|Sem data não se confirma aplicabilidade.
56.01.01 3 Qual instrumento compreende metas e prioridades da administração federal e orienta a elaboração do orçamento anual?|Lei de Diretrizes Orçamentárias|Código Civil|Lei de Registros Públicos|O art. 165, § 2º, define essa função da LDO.|O Código Civil trata de relações privadas.|Registros públicos não fixam prioridades orçamentárias.|cf
56.02.01 3 A instituição arrecadadora entrega ao Tesouro os recursos arrecadados. Qual etapa da receita ocorreu?|Recolhimento|Previsão|Empenho|Os valores seguem para o Tesouro.|A previsão estima ingressos futuros.|Empenho é etapa da despesa.|orc
56.03.01 4 Foram empenhados 90 mil, liquidados 75 mil e pagos 60 mil. Quanto foi liquidado e ainda não pago?|15 mil|30 mil|90 mil|A diferença entre liquidação e pagamento é 15 mil.|Trinta mil inclui também parcela ainda não liquidada.|Noventa mil é o total empenhado.|orc
56.04.01 2 Qual crédito adicional reforça uma dotação já existente?|Suplementar|Especial|Extraordinário|O art. 41 da Lei 4.320 associa suplementação ao reforço.|O especial atende despesa sem dotação específica.|O extraordinário tem pressupostos de urgência e imprevisibilidade.|orc
56.05.01 4 Num exercício hipotético, o limite é 6% sobre uma base já ajustada de R$ 5 milhões. Qual o teto?|R$ 300 mil|R$ 30 mil|R$ 3 milhões|Multiplique 5 milhões por 0,06.|Esse valor corresponde a 0,6%.|Essa parcela equivale a 60%.
56.05.02 3 Um regime fiscal hipotético entra em vigor apenas em janeiro seguinte. O que verificar para um fato de dezembro anterior?|Regra então vigente e disposições de transição|Apenas o título da nova norma|Somente a data do exame|A incidência depende da vigência e das regras temporais.|O título não informa todos os efeitos.|A prova pode tratar de um período anterior.|lindb
56.06.01 3 Receitas primárias de 120 e despesas primárias de 135, na mesma unidade. Qual o resultado primário pela diferença entre receitas e despesas?|Déficit de 15|Superávit de 15|Superávit de 255|A subtração 120 − 135 resulta negativa.|O sinal seria positivo se as receitas fossem maiores.|A soma não mede o resultado.
56.06.02 3 Em qual etapa se verifica o direito adquirido pelo credor com base nos documentos comprobatórios?|Liquidação|Previsão da receita|Planejamento plurianual|O art. 63 da Lei 4.320 trata dessa verificação.|O caso diz respeito à despesa.|O planejamento não atesta a entrega individual.|orc
57.01.01 2 Uma unidade de controle do próprio Poder Executivo examina setor do mesmo Poder. Que controle se destaca?|Interno|Parlamentar externo|Judicial|O exame ocorre no mesmo Poder.|Não há ação legislativa no exemplo.|A atuação não provém do Judiciário.|cf
57.01.02 3 Um auditor compara recursos consumidos por atendimento prestado. Qual dimensão de desempenho examina?|Eficiência|Legalidade formal apenas|Efetividade social de longo prazo|A medida liga insumos a produtos.|O indicador não compara atos com uma regra jurídica.|Não foram medidos impactos na comunidade.
57.01.03 3 Quem auxilia o Congresso Nacional no exercício do controle externo federal, segundo o art. 71?|Tribunal de Contas da União|Câmara Municipal|Defensoria Pública|A Constituição atribui o auxílio ao TCU.|A Câmara atua na esfera municipal.|A Defensoria não exerce essa função auxiliar.|cf
57.02.01 3 Um auditor revisa operação que ele mesmo autorizou. Qual ameaça merece atenção?|Autorrevisão|Excesso de independência|Ausência de vínculo anterior|Ele avaliará decisão da qual participou.|O vínculo põe em risco a imparcialidade.|O envolvimento prévio é explícito.
57.03.01 3 O risco é pagar duas vezes a mesma fatura. Qual procedimento é mais aderente?|Cruzar fornecedor, número de fatura e pagamentos|Somar apenas os dias do mês|Registrar a cor dos formulários|A combinação ajuda a localizar possíveis duplicidades.|A contagem não compara pagamentos.|A aparência não identifica a obrigação.
57.04.01 3 Duplicar cem vezes uma cópia sem origem comprovada melhora qual aspecto?|Aumenta o volume sem validar a origem|Comprova autenticidade|Cria cem fontes independentes|A quantidade física não corrige a fragilidade da evidência.|A origem continua não comprovada.|As cópias têm a mesma fonte.
57.04.02 2 O prazo obrigatório é 10 dias e o órgão levou 16. Qual é o critério do achado?|Prazo obrigatório de 10 dias|Tempo observado de 16 dias|Diferença de 6 dias|O critério representa o padrão devido.|O tempo real descreve a condição.|A diferença quantifica o desvio.
57.05.01 3 Três falhas foram encontradas em dez casos escolhidos por risco. Qual conclusão respeita a amostragem?|Três dos dez casos examinados apresentaram falhas.|A população inteira tem exatamente 30% de falhas.|Todos os processos não examinados são corretos.|A conclusão fica restrita ao exame realizado.|A seleção dirigida não garante essa projeção.|Não há evidência sobre cada caso restante.
58.02.02 3 Qual pena o Código de Ética aprovado pelo Decreto 1.171 atribui à comissão de ética?|Censura|Demissão automática|Prisão|O item XXII prevê censura ética.|A demissão depende de regime disciplinar próprio.|A comissão não impõe pena criminal.|etica
58.03.01 3 Uma entidade identifica risco em contratos. Que ação permite avaliar a prevenção?|Testar os controles de aprovação e acompanhar ocorrências|Contar apenas cartazes impressos|Remover todos os registros|O teste confronta riscos com o funcionamento dos controles.|Cartazes medem divulgação.|A perda de registros dificulta a avaliação.
58.03.02 3 Na Lei 12.846, qual aspecto do programa de integridade pode ser considerado na aplicação de sanções?|Aplicação efetiva de mecanismos de integridade|Cor da marca institucional|Quantidade de slogans|O art. 7º considera mecanismos internos e aplicação efetiva de códigos.|A identidade visual não indica funcionamento.|Slogans não comprovam execução.|anti
58.04.01 2 Publicar dados de interesse coletivo sem solicitação individual exemplifica qual modalidade?|Transparência ativa|Apenas transparência passiva|Sigilo integral|O art. 8º da LAI prevê divulgação por iniciativa do órgão.|A passiva responde a pedidos específicos.|A divulgação afasta o sigilo integral.|lai
58.05.01 3 Quem decide as finalidades do tratamento de dados pessoais e toma as decisões pertinentes, segundo a LGPD?|Controlador|Titular necessariamente|Operador que apenas segue instruções|O controlador toma as decisões referentes ao tratamento.|O titular é a pessoa a quem os dados se referem.|O operador atua em nome do controlador.|lgpd
58.05.02 3 Qual diploma trata especificamente do sigilo das operações de instituições financeiras?|Lei Complementar 105/2001|Lei 4.320/1964|Código de Trânsito|A lei complementar disciplina o sigilo financeiro.|A Lei 4.320 trata de direito financeiro público.|A circulação viária tem outro objeto.|sigilo
58.05.03 3 Um pedido de cópia traz planilha com colunas públicas e protegidas separáveis. Qual entrega preserva a prestação de contas?|Versão com colunas protegidas ocultadas de modo efetivo|Planilha completa sem restrição|Recusa integral sem análise|O acesso parcial mantém as informações públicas disponíveis.|O envio integral expõe os dados protegidos.|O art. 7º, § 2º, da LAI prevê acesso à parte não restrita.|lai
58.06.01 2 Qual atitude distingue acolhimento de julgamento de uma denúncia?|Ouvir e encaminhar sem antecipar culpa|Anunciar a condenação ao receber a notícia|Impor confronto público imediato|A escuta e a apuração têm funções distintas.|Receber a denúncia não encerra a apuração.|A exposição pode revitimizar quem procura apoio.|guia
58.06.02 2 Uma questão pede a edição específica do Guia Lilás da CGU. O que conferir?|Órgão, ano, público e versão indicados|Somente a cor da capa|Apenas o nome de um comentarista|A edição delimita o conteúdo de referência.|Capas semelhantes podem corresponder a versões distintas.|Comentários não substituem o documento exigido.|guia
58.07.01 3 Que decisão contribui para a governança de um controle de integridade financeira?|Atribuir responsável, registro e revisão periódica|Dispensar toda verificação independente|Deixar o controle sem responsável|O desenho permite acompanhar execução e corrigir falhas.|A falta de revisão dificulta detectar problemas.|A responsabilidade indefinida dificulta o acompanhamento.
58.07.02 2 Antes de aplicar norma setorial a entidade pública, o que identificar?|Autoridade emissora, destinatários e objeto|Apenas o tamanho do documento|Somente a fonte tipográfica|Esses elementos delimitam a incidência da norma.|O número de páginas não estabelece alcance.|A tipografia não define competência.
59.02.01 2 Um programa já aprovado não chega ao público por falta de transporte. Onde está o obstáculo descrito?|Implementação|Apenas entrada na agenda|Extinção legal comprovada|O problema surge ao executar a política.|O programa já foi aprovado.|Falta de transporte não prova revogação.
59.03.01 3 Saúde e educação municipais planejam juntas uma ação escolar. Que característica predomina?|Articulação intersetorial|Relação internacional|Intervenção federal obrigatória|Duas áreas distintas colaboram no mesmo município.|Nenhum outro país participa.|Não há notícia de intervenção.
59.04.01 4 Um programa gasta R$ 60 mil e uma avaliação estima 150 conclusões adicionais atribuíveis à intervenção. Qual o custo por conclusão adicional?|R$ 400|R$ 4.000|R$ 150|Divida 60.000 por 150.|Esse quociente usaria apenas quinze conclusões.|Cento e cinquenta é a quantidade de resultados.
59.05.01 3 Uma gestão foi eleita, mas não dispõe de equipe para executar o plano. Que dimensão está diretamente limitada?|Capacidade de implementação|Existência de votação|Número de eleições anteriores|A falta de equipe afeta a execução.|A eleição consta do caso.|O histórico eleitoral não mede a disponibilidade de pessoal.
59.06.01 2 Famílias precisam simultaneamente de acesso à escola e de proteção social. Qual resposta integra serviços?|Articular educação e assistência social conforme as competências|Encerrar um pedido para aceitar o outro|Tratar a matrícula como única necessidade|A coordenação permite atender necessidades complementares.|As demandas podem coexistir.|A proteção social também foi solicitada.
59.06.02 3 Um plano público identifica qual órgão acolhe usuários, sem descrever um método clínico. O que ele definiu?|Atribuição institucional|Técnica individual de tratamento|Diagnóstico de cada usuário|O plano identifica quem presta o serviço.|O método não foi especificado.|Não há avaliação individual.
59.07.01 4 Uma lâmpada custa R$ 50 e consome R$ 80 de energia no período. Outra custa R$ 90 e consome R$ 25. Mesma duração, sem outros custos. Qual é mais barata no total?|A segunda, por R$ 15|A primeira, por R$ 40|As duas empatam|Os totais são 130 e 115. A diferença é 15.|Quarenta compara apenas a compra.|Os custos de energia alteram o resultado.
60.01.02 3 Que função se relaciona à polícia judicial no âmbito dos tribunais, conforme a Resolução CNJ 344?|Segurança institucional do Judiciário|Substituição geral da polícia judiciária criminal|Julgamento de recursos|A resolução trata da segurança e do poder de polícia administrativa nos tribunais.|A semelhança do nome não transfere atribuições investigativas gerais.|O julgamento é função jurisdicional.|cnj
60.01.03 2 Qual sistema de integração da segurança pública foi instituído pela Lei 13.675/2018?|Susp|SUS|Sistema Financeiro Nacional|A lei institui o Sistema Único de Segurança Pública.|O SUS organiza ações de saúde.|O sistema financeiro possui outra finalidade.|susp
60.02.01 2 Qual diploma institui a Lei Orgânica Nacional das Polícias Civis?|Lei 14.735/2023|Código Civil|Lei de Acesso à Informação|A Lei 14.735 estabelece normas nacionais para as polícias civis.|O Código Civil disciplina relações privadas.|A LAI regulamenta acesso à informação.|pc
60.02.02 4 Qual atividade o STF excluiu da atuação das guardas municipais na tese do Tema 656?|Polícia judiciária|Segurança urbana dentro dos limites constitucionais|Policiamento comunitário dentro das atribuições|A tese exclui a atividade de polícia judiciária.|A segurança urbana foi admitida com limites.|A tese admite atuação comunitária respeitadas as demais competências.|stf
60.03.01 3 Uma pesquisa mostra mais vítimas que os registros oficiais de ocorrências no mesmo recorte. Que hipótese merece exame?|Subnotificação|Inexistência de vítimas|Registro integral demonstrado|Parte dos fatos pode não chegar às estatísticas oficiais.|A pesquisa aponta vítimas.|A divergência exige análise antes dessa conclusão.
60.04.01 2 A quem a Constituição atribui o controle externo da atividade policial no art. 129, VII?|Ministério Público|Empresa de vigilância|Associação privada de moradores|O inciso VII prevê a função do Ministério Público.|Contrato privado não transfere a competência constitucional.|Participação comunitária não substitui o órgão de controle.|cf
60.05.01 2 Qual finalidade consta do art. 1º da Lei de Execução Penal?|Proporcionar condições para a integração social do condenado e do internado|Eliminar a assistência legal|Impedir qualquer contato institucional|A integração social compõe o objetivo da execução.|A assistência é regulada pela própria lei.|A execução envolve instituições e serviços.|lep
60.05.02 3 Uma regra interna contraria garantia expressa da Lei de Execução Penal. Qual cuidado é necessário?|Examinar sua compatibilidade com a lei superior|Presumir que ato interno revoga lei|Aplicar somente a regra mais curta|O regulamento deve respeitar o marco legal.|A hierarquia impede essa revogação.|Extensão do texto não define validade.|lep
60.06.01 2 Qual diploma organiza mecanismos para coibir violência doméstica e familiar contra a mulher?|Lei Maria da Penha|Código de Trânsito|Lei de Arquivos|A Lei 11.340 possui esse objeto expresso.|Trânsito não é o objeto descrito.|Gestão documental é outro tema.|maria
60.07.01 2 Qual é a referência legislativa específica para proteção integral da criança e do adolescente?|Estatuto da Criança e do Adolescente|Lei de Responsabilidade Fiscal|Lei de Concessões|A Lei 8.069 estabelece a proteção integral.|A responsabilidade fiscal tem escopo orçamentário.|Concessões regulam delegação de serviços.|eca
60.07.02 3 Nos crimes em que a lei exige representação para a ação pública, como se classifica essa exigência?|Condição de procedibilidade|Elemento físico da conduta|Sentença de condenação|O art. 24 do CPP condiciona a promoção da ação nos casos previstos.|A representação é requisito processual.|A manifestação não decide o mérito.|cpp
60.08.01 3 No Código de Trânsito, a multa aparece no art. 256 como quê?|Penalidade|Simples orientação sem consequência|Recurso do condutor|O dispositivo enumera penalidades, incluindo multa.|A sanção tem consequência jurídica.|O recurso é meio de impugnação.|ctb
60.09.01 3 No CPP, o que permite verificar a sequência de responsáveis pelo manuseio de um vestígio?|Registros da cadeia de custódia|Quantidade de páginas do processo|Ordem alfabética das testemunhas|A documentação identifica a trajetória do vestígio.|A extensão não demonstra integridade.|O rol não registra o manuseio.|cpp
60.09.02 4 Segundo o art. 182 do CPP, o juiz está necessariamente vinculado ao laudo?|Pode aceitá-lo ou rejeitá-lo no todo ou em parte, com fundamentação.|Deve aceitá-lo integralmente sempre.|Deve descartá-lo em qualquer caso.|O artigo afasta a vinculação automática.|O laudo integra a apreciação das provas.|Não há obrigação geral de rejeitar a perícia.|cpp
60.10.01 3 Qual é o critério do art. 124 para delimitar a matéria da Justiça Militar da União?|Crimes militares definidos em lei|Todo conflito ocorrido à noite|Toda demanda civil de servidor|A definição legal de crime militar orienta a competência.|O horário isolado não fixa o ramo judicial.|A natureza civil não se torna militar pelo vínculo funcional.|cf
60.10.02 2 O art. 142 aponta dois pilares da organização das Forças Armadas. Quais?|Hierarquia e disciplina|Publicidade e propaganda|Mercado e concorrência|A dupla integra a organização constitucional das Forças Armadas.|Publicidade não forma essa dupla institucional.|Concorrência econômica não é o fundamento descrito.|cf
60.11.01 2 Reconstruir infraestrutura destruída após um desastre relaciona-se diretamente a qual dimensão da defesa civil?|Recuperação|Previsão meteorológica prévia|Mapeamento preventivo exclusivamente|A ação busca restabelecer estruturas atingidas.|A previsão antecede a ocorrência.|O caso descreve reconstrução após o dano.|civil
60.12.01 2 Dois editais de segurança exigem português, mas só um delimita direito penal. Qual mapeamento é defensável?|Vincular português a ambos e direito penal apenas ao que o exige|Presumir programa idêntico|Excluir português dos dois|A cobertura segue o texto de cada edital.|A família de concursos não garante matérias iguais.|A exigência comum está expressa.
60.12.02 3 Uma retificação publicada altera o programa de um cargo. Como atualizar o plano com rastreabilidade?|Registrar cargo, data, versão anterior e mudança|Substituir todos os editais do mesmo órgão|Apagar a origem da informação|O histórico delimita o alcance da correção.|A mudança pode ser restrita ao cargo indicado.|Sem origem não se confere a retificação.
`
export const skillsExtra092=material092.trim().split('\n').map(line=>{
 const key=line.slice(0,8),level=Number(line[9])
 const [prompt,...pairs]=line.slice(11).split('|')
 const [d,m,t]=key.split('.'),module='D'+d+'.M'+m,topic=module+'.T'+t
 const axis=['I','II','III','IV','V','VI','VII','VIII','IX','X'][[7,16,22,30,36,45,52,57,59,60].findIndex(end=>Number(d)<=end)]
 const answer=Array.from(key).reduce((a,c)=>a*2+c.charCodeAt(0),0)%3
 const reorder=offset=>[0,1,2].map(i=>pairs[offset+(i+3-answer)%3])
 const ref=references092[pairs[6]]
 return {id:'H092.'+key,axis,topic,module,level,prompt,options:reorder(0),answer,why:reorder(3),
   version:1,family:'HAB092.'+key,origin:'Autoral · diagnóstico',review:'Parecer externo pendente',
   format:'3 alternativas',demand:difficulty[level],source:!ref?null:ref.startsWith('https://')?ref:'https://www.planalto.gov.br/ccivil_03/'+ref}
})
let fullBank=skillsBank
export function extendSkills092(){
 if(fullBank===skillsBank){
   fullBank=[...skillsBank,...skillsExtra092]
   for(const q of skillsExtra092){
     items.set(q.id,q)
     knownTopics.add(q.topic)
   }
 }
 return fullBank
}
const poolFor=s=>s.edition==='0.9.2'?fullBank:skillsBank
const items=new Map(skillsBank.map(q=>[q.id,q]))
const count=rows=>new Set(rows).size
const sessions=state=>state.skills?.sessions||[]
const active=state=>{
 const last=sessions(state).at(-1)
 return last&&!last.closed?last:null
}
const recent=(row,time)=>time>=row.time&&time-row.time<=30*86400000
const independent=row=>!row.blank&&!row.assisted&&!row.exposed
export function skillsEvidence(state){
 return sessions(state).flatMap((s,index)=>s.blocks.filter(b=>b.closed).flatMap(b=>b.ids.map((id,i)=>{
   const {topic,module,level,family,format}=items.get(id)
   return {id,topic,module,level,family,format,time:b.closed,session:index+1,source:s.source,assisted:b.assisted,
     confidence:b.confidence?.[i]||'',blank:b.picks[i]===null,correct:b.picks[i]===items.get(id).answer,exposed:false}
 })))
}
// Distribuir primeiro por eixos e, dentro de cada eixo, por habilidades distintas.
function rotate(rows,key){
 const groups=new Map(),order=[]
 for(const r of rows){
   const k=key(r)
   if(!groups.has(k))groups.set(k,[])
   groups.get(k).push(r)
 }
 while(groups.size)for(const [k,g] of groups){
   order.push(g.shift())
   if(!g.length)groups.delete(k)
 }
 return order
}
export function skillPlan(state,targets,level=3,time=Date.now(),bank=fullBank){
 const seen=new Set(sessions(state).flatMap(s=>s.blocks.flatMap(b=>b.ids)))
 const evidence=skillsEvidence(state).filter(x=>independent(x)&&recent(x,time))
 const focus=new Set(targets)
 const stock=bank.filter(q=>focus.has(q.topic)&&!seen.has(q.id))
 const byTopic=new Map()
 for(const q of stock){
   if(byTopic.has(q.topic))continue
   const rows=evidence.filter(x=>x.topic===q.topic)
   const pair=rows.slice(-2)
   let next=level
   if(pair.length===2&&pair.every(x=>x.level===pair[0].level&&x.correct===pair[0].correct)){
     // Dúvida declarada pede consolidação na mesma faixa antes do desafio.
     const keep=bank!==skillsBank&&pair.some(x=>x.confidence==='duvida')
     next=Math.max(1,Math.min(7,pair[0].level+(pair[0].correct?(keep?0:1):-1)))
   }
   byTopic.set(q.topic,{n:rows.length,next})
 }
 const ranked=stock.map(q=>({...q,distance:Math.abs(byTopic.get(q.topic).next-q.level)}))
   .sort((a,b)=>byTopic.get(a.topic).n-byTopic.get(b.topic).n||a.distance-b.distance)
 return rotate(rotate(ranked,q=>q.topic),q=>q.axis)
}
const bandSize=10
const amounts=[5,10,20,30,40,60]
const maxTime=8640000000000000
const integer=(n,max,min=0)=>Number.isSafeInteger(n)&&n>=min&&n<=max
const confidenceValues=['','duvida','seguro']
const legalChoice=a=>a===null||integer(a,2)
const keys=(o,s)=>o&&typeof o==='object'&&!Array.isArray(o)&&Object.keys(o).sort().join(' ')===s.split(' ').sort().join(' ')
const list=(a,max,test)=>Array.isArray(a)&&a.length<=max&&count(a)===a.length&&a.every(test)
const knownTopics=new Set(skillsBank.map(x=>x.topic))
const sources091=new Set(['geral','foco','manual','FLORES24','IBGE25','CAMARA23','PRF18','TJDFT22','RFB22','SEFMG22','PEROLANDIA24','UFPR23','UFERSA24','TJSP25','TRF324','CPNUJE24','TST17','TRT225','STJ24','STF13'])
const previousBlocks=state=>({skills:{sessions:sessions(state).map(s=>({...s,blocks:s.blocks.filter(b=>b.closed)}))}})
const requiredBy=doc=>[...doc.requirements,...(doc.mockRequirements||[])]
const linkedTo=doc=>[...new Set(requiredBy(doc).flatMap(r=>r.topics))]
function documentsForSkills(documents,tribunals=[]){
 return [...documents,...tribunals.filter(e=>!documents.some(d=>d.id===e.id)).map(e=>({
   id:e.id,title:e.court+' · '+e.role+' · '+e.year,role:e.role,year:e.year,court:true,
   requirements:[{title:'Conteúdos presentes no treino de '+e.court,status:'partial',
     topics:[...new Set([...e.units.map(u=>u.topic),...e.bank.map(q=>q.topic)].filter(Boolean))]}]
 }))]
}
export function validateSkills(state,byId,documents,tribunalEditions){
 const available=documents&&documentsForSkills(documents,tribunalEditions)

 if(state.skills===undefined)return
 const check=v=>{if(!v)throw Error('A cópia do teste de habilidades está inconsistente. Confira o arquivo de origem.')}
 check(keys(state.skills,'version sessions')&&state.skills.version===1&&Array.isArray(state.skills.sessions)&&state.skills.sessions.length<=fullBank.length)
 const seen=new Set()
 for(const [i,s] of sessions(state).entries()){
   check(keys(s,'source name topics requested level blocks closed first hidden minutes'+(s.edition==='0.9.2'?' edition pace':''))&&sources091.has(s.source))
   if(s.edition)check(['leve','equilibrado','intensivo'].includes(s.pace))
   check(typeof s.name==='string'&&s.name.length<=260&&integer(s.level,7,1)&&integer(s.requested,60,1))
   check(list(s.topics,594,id=>typeof id==='string'&&/^D\d\d\.M\d\d\.T\d\d$/.test(id))&&s.topics.some(t=>knownTopics.has(t)))
   if(byId)check(s.topics.every(id=>byId[id.slice(0,7)]?.topics.some(t=>t.id===id)))
   if(documents&&!['geral','manual','foco'].includes(s.source)){
     const d=available.find(x=>x.id===s.source)
     check(d&&s.topics.every(t=>linkedTo(d).includes(t)))
   }
   check((s.first===null||s.topics.includes(s.first))&&list(s.hidden,s.topics.length,t=>s.topics.includes(t))&&!s.hidden.includes(s.first))
   check([10,20,30,60].includes(s.minutes)&&typeof s.closed==='boolean'&&(s.closed||i===sessions(state).length-1))
   check(Array.isArray(s.blocks)&&s.blocks.length>=1&&s.blocks.length<=6)
   let total=0
   for(const [j,b] of s.blocks.entries()){
     if(s.edition)check(Array.isArray(b.confidence)&&b.confidence.length===b.picks?.length&&
       b.confidence.every((c,k)=>confidenceValues.includes(c)&&(!c||b.picks[k]!==null))&&confidenceValues.includes(b.certainty)&&(!b.closed||!b.certainty))
     check(keys(b,'ids picks draft assisted opened closed'+(s.edition?' confidence certainty':''))&&typeof b.assisted==='boolean'&&integer(b.opened,maxTime,1)&&integer(b.closed,maxTime))
     check(legalChoice(b.draft)&&list(b.ids,bandSize,id=>items.has(id)&&!seen.has(id)&&s.topics.includes(items.get(id).topic)))
     check(b.ids.length>0&&Array.isArray(b.picks)&&b.picks.every(legalChoice))
     check(b.closed?b.ids.length===b.picks.length&&b.draft===null:!s.closed&&s.blocks.length-1===j&&b.picks.length+1===b.ids.length)
     const completed={skills:{sessions:[...sessions(state).slice(0,i),{...s,blocks:s.blocks.slice(0,j)}]}}
     const plan=skillPlan(completed,s.topics,s.level,b.opened,poolFor(s))
     check(b.ids.every((id,n)=>plan[n]?.id===id)&&plan.length>=s.requested-total)
     if(j<s.blocks.length-1)check(b.ids.length===bandSize)
     b.ids.forEach(id=>seen.add(id))
     total+=b.ids.length
   }
   check(total<=s.requested)
   if(!s.closed&&s.blocks.at(-1).closed)check(total<s.requested&&total%bandSize===0)
   if(!s.closed&&!s.blocks.at(-1).closed)check(s.blocks.at(-1).picks.length<bandSize)
 }
}
const block=(id,time,extended)=>({...(extended?{confidence:[],certainty:''}:{}),ids:[id],picks:[],draft:null,assisted:false,opened:time,closed:0})
export function startSkills(state,{source,name,topics,level=3,size=5},time=Date.now()){
 if(active(state)||!amounts.includes(size)||!sources091.has(source)||!integer(level,7,1))throw Error('Confira as opções da nova sondagem.')
 const plan=skillPlan(state,topics,level,time)
 if(!plan.length)throw Error('Sem novas questões no recorte escolhido.')
 const s={...(fullBank===skillsBank?{}:{edition:'0.9.2',pace:'equilibrado'}),source,name:name.slice(0,260),topics:[...new Set(topics)],level,requested:Math.min(size,plan.length),
   blocks:[block(plan[0].id,time,fullBank!==skillsBank)],closed:false,first:null,hidden:[],minutes:20}
 ;(state.skills??={version:1,sessions:[]}).sessions.push(s)
 return s
}
export function skillStep(state,kind,time=Date.now()){
 const s=active(state)
 if(!s)return false
 const b=s.blocks.at(-1)
 if(b.closed){
   if(kind==='finish'){s.closed=true;return true}
   if(kind!=='next')return false
   const next=skillPlan(state,s.topics,s.level,time,poolFor(s))[0]
   if(!next)return false
   s.blocks.push(block(next.id,time,s.edition))
   return true
 }
 if(kind==='help'){b.assisted=true;return true}
 if(!['skip','confirm','finish'].includes(kind)||kind==='confirm'&&b.draft===null)return false
 b.picks.push(kind==='skip'?null:b.draft)
 if(s.edition){
   b.confidence.push(b.picks.at(-1)===null?'':b.certainty)
   b.certainty=''
 }
 b.draft=null
 const total=s.blocks.reduce((n,x)=>n+x.picks.length,0)
 if(kind==='finish'||total===s.requested||b.picks.length===bandSize){
   b.closed=time
   s.closed=kind==='finish'||total===s.requested
 }else{
   // Recalcular com apenas os blocos encerrados evita indicar pelo nível se alguém acertou.
   const completed=previousBlocks(state)
   const plan=skillPlan(completed,s.topics,s.level,b.opened,poolFor(s))
   b.ids.push(plan[b.picks.length].id)
 }
 return true
}
export function skillSummary(rows,time=Date.now(),minimum=5){
 const answered=rows.filter(independent),valid=answered.filter(x=>recent(x,time))
 const hits=valid.filter(x=>x.correct).length
 const levels=Array.from({length:7},(_,i)=>{
   const subset=valid.filter(x=>x.level===i+1)
   return {level:i+1,n:subset.length,hits:subset.filter(x=>x.correct).length}
 }).filter(x=>x.n)
 const enough=levels.filter(l=>l.n>=minimum)
 return {n:valid.length,hits,levels,blank:rows.filter(x=>x.blank).length,assisted:rows.filter(x=>x.assisted).length,
   old:answered.length-valid.length,measured:valid.length>0,
   status:!valid.length?'Não avaliado':!enough.length?'Indício inicial':enough.some(l=>l.hits/l.n<0.6)?'Rever fundamentos':'Desempenho observado'}
}

// Somente respostas independentes, com janela de 30 dias. A nota observada
// continua bruta. Esta suavização é usada apenas na ordem das sugestões.
export function skillPriority092(rows,time=Date.now()){
 const valid=rows.filter(x=>independent(x)&&recent(x,time))
 let weight=0,errors=0
 for(const x of valid){
   const w=time-x.time<=7*86400000?2:1
   weight+=w
   if(!x.correct)errors+=w
 }
 return (errors+1)/(weight+2)
}
export function skillBand092(result){
 if(!result.n)return 'Sem evidência recente'
 const measured=result.levels.filter(l=>l.n>=5)
 if(!measured.length)return 'Indício inicial'
 if(measured.some(l=>l.hits/l.n<0.6))return 'Precisa de base'
 if(measured.some(l=>l.hits/l.n<0.8))return 'Em desenvolvimento'
 if(measured.every(l=>l.hits===l.n))return 'Pronto para desafiar-se'
 return 'Consistente na amostra'
}
function compareSamples(prior,current){
 const pairs=current.levels.filter(l=>l.n>=5&&prior.levels.some(p=>p.level===l.level&&p.n===l.n))
 if(!pairs.length)return 'Amostras insuficientes para comparar na mesma faixa.'
 return pairs.map(l=>{
   const p=prior.levels.find(x=>x.level===l.level)
   return 'L'+l.level+' · antes '+p.hits+'/'+p.n+' · agora '+l.hits+'/'+l.n+'. A dificuldade pode variar entre casos.'
 }).join(' ')
}
const paceNames={leve:'Leve',equilibrado:'Equilibrado',intensivo:'Intensivo'}
const paceCost={leve:20,equilibrado:10,intensivo:5}
export function skillsUI({visual,getState,esc,link,title,subjects,byId,render,go,save,notify,dt,reader,download,documents:corpus,scope,units={},tribunalEditions=[]}){
 const documents=documentsForSkills(corpus,tribunalEditions)
 const allTopics=Object.values(byId).flatMap(m=>m.topics)
 const topicMap=new Map(allTopics.map(t=>[t.id,t.title]))
 const moduleOf=t=>t.slice(0,7)
 const discipline=t=>t.slice(0,3)
 const subjectName=t=>subjects[discipline(t)]?.title||'Matéria'
 const topicName=t=>topicMap.get(t)||'Assunto em revisão'
 const label=t=>subjectName(t)+' · '+byId[moduleOf(t)]?.title
 const heading=()=>title('Teste de habilidades','Descubra o que praticar a seguir. Você escolhe o ponto de partida e pode mudar de ideia.')
 const action=(key,text,cls='btn',attrs='')=>`<button class="${cls}" type="button" data-hab="${key}" ${attrs}>${text}</button>`
 const option=(value,name,pick)=>`<option value="${esc(value)}" ${pick===value?'selected':''}>${esc(name)}</option>`
 const sourceDoc=id=>documents.find(d=>d.id===id)
 const forSubject=(ids,d)=>ids.filter(t=>!d||discipline(t)===d)
 const names={geral:'Sondagem geral',manual:'Plano personalizado',foco:'Meu edital ou plano ativo'}
 const root=id=>'habilidades'+(id?'/'+id:'')
 const latest=()=>sessions(getState()).length
 const historyRoute=index=>root('r-'+index)
 const drafts={source:'geral',subject:'',topic:'',size:5,level:3}
 let selection={...drafts},lastRoute,mapPage=1
 function intention(){
   const {source,subject,topic,level,size}=selection
   const doc=sourceDoc(source),focus=scope()
   const pool=doc?linkedTo(doc):source==='foco'?focus?.selected||[]:allTopics.map(t=>t.id)
   const ids=pool.filter(t=>topicMap.has(t))
   const choices=[...new Set(ids.map(discipline))]
   const d=choices.includes(subject)?subject:(source==='manual'?choices[0]:'')
   const subset=forSubject(ids,d)
   const chosen=subset.includes(topic)?topic:''
   const cut=chosen?[chosen]:subset
   const topics=source==='geral'&&!chosen&&!d?Array.from(knownTopics):cut
   const name=(doc?.title||(source==='foco'?focus?.name:null)||names[source])+(d?' · '+subjects[d].title:'')+(chosen?' · '+chosen:'')
   const plan=skillPlan(getState(),topics,level)
   return {doc,choices,d,subset,chosen,cut,plan,spec:{source,name,topics,size,level}}
 }
 function scopeNote(doc){
   if(!doc)return ''
   const gaps=requiredBy(doc).filter(r=>r.status!=='full')
   return `<p>${esc(doc.role)} · ${esc(doc.year)} · Mapeamento parcial. A amostra não reproduz a nota nem os pesos do edital.</p>
    <details><summary>Exigências parciais ou ainda sem cobertura integral (${gaps.length})</summary>
    <ul>${gaps.map(r=>`<li>${esc(r.title)} · ${r.topics.length?'vínculo parcial':'sem vínculo neste recorte'}</li>`).join('')}</ul>
    ${link((doc.court?'tribunais/':'foco/')+doc.id,'Conferir o recorte e suas fontes','inline')}</details>`
 }
 function blueprint(){
   const {doc,cut,plan,spec}=intention()
   const sample=plan.slice(0,spec.size)
   const ids=new Set(sample.map(q=>q.topic))
   const out=cut.filter(t=>!ids.has(t))
   const stockless=cut.filter(t=>!knownTopics.has(t)).length
   const depleted=count(cut.filter(t=>knownTopics.has(t)))-count(plan.map(q=>q.topic))
   const subjectsChosen=[...new Set(sample.map(q=>q.module.slice(0,3)))]
   return `<div class="skillNotice" role="status">${!sample.length?'Não há questões inéditas nesse recorte.':`${sample.length} de ${spec.size} questões pedidas · ${ids.size} de ${cut.length} tópicos na previsão inicial.`}
    ${plan.length<spec.size?' Altere o recorte se quiser testar mais habilidades.':''}</div>
    ${sample.length?`<div class="actions">${action('start','Começar com '+sample.length+(sample.length===1?' questão':' questões'))}
     <small>Sem relógio. Até 10 questões por bloco.</small></div>`:''}
    <p>Estoque novo · ${plan.length} questões. Tópicos sem itens neste banco · ${stockless}. Tópicos com estoque já visto · ${depleted}.</p>
    ${scopeNote(doc)}
    ${spec.source==='manual'||spec.source==='foco'?'<p>Seleção pessoal, sem verificação documental neste teste.</p>':''}
    <details><summary>Distribuição prevista e tópicos de fora</summary>
      <p>Priorizamos eixos e assuntos distintos. A seleção após cada bloco pode mudar com as respostas.</p>
      ${subjectsChosen.map(d=>`<p><b>${esc(subjects[d].title)}</b> · ${sample.filter(q=>discipline(q.topic)===d).length} itens</p>`).join('')}
      <ol>${sample.map(q=>`<li>${esc(q.topic)} · ${esc(byId[q.module].title)} · L${q.level}</li>`).join('')}</ol>
      <p>Fora desta previsão · ${out.length} de ${cut.length} tópicos.</p>
      ${[...new Set(out.map(discipline))].map(d=>`<details><summary>${esc(subjects[d].title)}</summary>
      <ul>${forSubject(out,d).map(t=>`<li>${esc(t)} · ${esc(topicName(t))}${knownTopics.has(t)?'':' · sem itens'}</li>`).join('')}</ul></details>`).join('')}
    </details>
    <p>${link('editais','Montar ou ajustar meu foco de edital','inline')} · ${link('materias','Abrir a biblioteca sem fazer o teste','inline')}</p>`
 }
 function setup(){
   const {source,size,level}=selection
   const {choices,subset,d,chosen}=intention()
   const opts=[['geral','Quero descobrir meu nível geral'],['manual','Quero escolher uma matéria'],...(scope()?[['foco','Usar meu foco atual']]:[])]
   const tests=sessions(getState())
   return `<section class="card prose skillPanel"><h2>O que você quer explorar?</h2>
     <label>Objetivo ou concurso<select id="skSource">${opts.map(([v,text])=>option(v,text,source)).join('')}
     <optgroup label="Quero me preparar para um concurso">${documents.map(d=>option(d.id,d.title,source)).join('')}</optgroup></select></label>
     <div class="skillGrid">
       <label>Matéria<select id="skSubject">${source==='manual'?'':option('','Todas no recorte',d)}${choices.map(t=>option(t,subjects[t].title,d)).join('')}</select></label>
       <label>Tamanho da amostra<select id="skSize">${amounts.map(n=>option(n,(n<=10?'Sondagem rápida':n<=30?'Diagnóstico':'Em blocos')+' · '+n,size)).join('')}</select></label>
     </div>
     ${d?`<label>Habilidade<select id="skTopic">${option('','Todas da matéria',chosen)}
       ${subset.map(t=>option(t,t+' · '+topicName(t).slice(0,90)+(knownTopics.has(t)?'':' · sem itens'),chosen)).join('')}</select></label>`:''}
     <details id="skExtra"><summary>Escolher dificuldade de partida</summary>
       <label>Nível preferido<select id="skLevel">${difficulty.slice(1).map((n,i)=>option(i+1,'L'+(i+1)+' · '+n,level)).join('')}</select></label>
       <p>Começamos pelo nível mais próximo disponível. A escolha não altera a nota e não limita seu acesso.</p>
     </details>
     <p>Responda sem consultar para obter uma amostra do que já sabe. Se abrir material de estudo durante o bloco, ele contará como prática assistida. A leitura em voz alta e os ajustes de tela estão liberados.</p>
     <p>Você pode pausar, pular ou encerrar antes. A correção vem após o bloco. O teste não vale aprovação nem prevê um resultado no concurso.</p>
     <div id="skPreview">${blueprint()}</div></section>
     ${tests.length?`<section class="card skillPanel"><h2>Testes anteriores</h2>
     ${tests.map((s,i)=>`<p>${link(historyRoute(i+1),esc(s.name)+' · '+dt(s.blocks[0].opened)+' · teste '+(i+1),'inline')}</p>`).reverse().join('')}</section>`:''}`
 }
 function taking(s,b){
   const q=items.get(b.ids.at(-1)),i=b.picks.length+1
   const soFar=s.blocks.reduce((sum,x)=>sum+x.picks.length,0)
   const size=Math.min(bandSize,s.requested-bandSize*(s.blocks.length-1))
   const last=i===size
   return `<section class="card prose question skillPanel"><h2>Bloco ${s.blocks.length} · Questão ${i} de ${size}</h2>
    <small>${esc(s.name)} · ${soFar} de ${s.requested} registradas</small>
    ${b.assisted?'<p class="skillNotice">Bloco com consulta. Você pode seguir praticando e conferir as explicações. Essas respostas ficam fora da estimativa independente.</p>':''}
    <div class="actions">${action('read','Ouvir questão','inline')}${action('pause','Pausar e sair','inline')}</div>
    <fieldset id="skPrompt"><legend>${esc(q.prompt)}</legend>
     ${q.options.map((v,j)=>`<label class="option"><input type="radio" name="skChoice" value="${j}" ${b.draft===j?'checked':''}>
       <span>${String.fromCharCode(65+j)}</span>${esc(v)}</label>`).join('')}
    </fieldset>
    ${s.edition?`<label>Como você se sente sobre esta resposta? (opcional)
      <select id="skConfidence">${[['','Prefiro não informar'],['duvida','Estou em dúvida'],['seguro','Tenho confiança']].map(([v,n])=>option(v,n,b.certainty)).join('')}</select></label>
      <small>Isso não muda seus acertos. Em caso de dúvida, podemos oferecer mais prática no mesmo nível quando houver itens disponíveis.</small>`:''}
    <p>Após registrar, siga adiante. As respostas ficam fechadas até a correção no fim do bloco.</p>
    <div class="actions">${action('confirm',last?'Registrar e corrigir bloco':'Registrar e continuar','btn',b.draft===null?'disabled':'')}
      ${action('skip',last?'Deixar em branco e corrigir':'Pular em branco','btn ghost')}</div>
    <details><summary>Preciso estudar antes de responder</summary>
      <p>Abrir a aula marca o bloco inteiro como prática com consulta. Os ajustes de leitura não alteram a medição.</p>
      ${link('topico/'+q.topic,'Consultar e continuar como prática','inline')}</details>
    <details><summary>Encerrar o teste antes do fim</summary>
      <p>Você conservará as escolhas já feitas. A questão atual será registrada com a opção marcada ou em branco. As próximas continuarão inéditas.</p>
      ${action('finish','Confirmar encerramento','btn ghost')}</details>
   </section>`
 }
 const score=r=>r.n?`${r.hits}/${r.n} acertos independentes`:'Sem respostas independentes'
 const levels=r=>r.levels.map(l=>`L${l.level} · ${l.hits}/${l.n}`).join(' · ')
 function itemReview(x,b){
   const q=items.get(x.id),pick=b.picks[b.ids.indexOf(q.id)]
   return `<details class="skillReview"><summary>${esc(q.topic)} · L${q.level} · ${x.blank?'Em branco':x.correct?'Acerto':'Rever resposta'}${x.assisted?' · com consulta':''}</summary>
     <p>${esc(q.prompt)}</p>
     ${x.confidence?'<p>Você indicou '+(x.confidence==='duvida'?'dúvida. Tente explicar o raciocínio com suas palavras.':x.correct?'confiança. Compare sua justificativa com a resolução.':'confiança. Confira em qual passo sua resposta se afastou da resolução.')+'</p>':''}
     <p>${x.blank?'Sem marcação.':(x.correct?'Sua resposta está correta. ':'Você escolheu '+esc(q.options[pick])+'. ')} A resposta é <strong>${esc(q.options[q.answer])}</strong>.</p>
     <p>${esc(q.why[q.answer])}</p>
     <ul>${q.options.map((v,i)=>i===q.answer?'':`<li><b>${i===pick?'Sua escolha · ':''}${esc(v)}</b> · ${esc(q.why[i])}</li>`).join('')}</ul>
     ${q.source?`<a class="inline" target="_blank" rel="noopener noreferrer" href="${esc(q.source)}">Consultar a fonte oficial em nova aba</a>`:''}
     ${visual?.disclosure(q.topic)||''}<p>${link('topico/'+q.topic,'Estudar este assunto','inline')} · ${esc(q.id)} · ${esc(q.origin)} · ${esc(q.review)}</p>
   </details>`
 }
 function report(s,index){
   const now=Date.now(),all=skillsEvidence(getState()).filter(e=>e.session<=index),here=all.filter(e=>e.session===index)
   const own=skillSummary(here,now)
   const byTopic=s.topics.map(t=>{
      const rows=all.filter(x=>x.topic===t),result=skillSummary(rows,now)
      const used=here.filter(x=>x.topic===t)
      const current=skillSummary(used,now),prior=skillSummary(rows.filter(x=>x.session<index),now)
      const reason=result.n===0?(result.old?'Amostra antiga. Volte a medir.':!knownTopics.has(t)?'Sem itens neste banco. Use a aula.':'Ainda sem resposta independente recente.'):
        result.n>result.hits?'Vale rever a regra e tentar outro caso.':result.status==='Indício inicial'?'Amostra pequena. Busque outras situações.':'Experimente uma aplicação diferente.'
      const priority=t===s.first?0:result.n>result.hits?1:result.n?3:2
      const risk=skillPriority092(rows,now),band=skillBand092(result)
      const review=rows.some(x=>independent(x)&&recent(x,now)&&(!x.correct||x.confidence==='duvida'))
      return {t,result,current,prior,reason,priority,risk,band,review}
   }).sort((a,b)=>a.priority-b.priority||b.risk-a.risk||b.current.n-a.current.n)
   const visible=byTopic.filter(x=>!s.hidden.includes(x.t))
   const counts=byTopic.filter(x=>x.current.measured).length
   const newest=here.at(-1)
   const pace=s.pace||'equilibrado',cost=paceCost[pace]
   const plan=visible.slice(0,Math.max(1,Math.floor(s.minutes/cost)))
   const next=visible.find(x=>!x.result.n),remaining=new Set(skillPlan(getState(),s.topics).map(q=>q.topic))
   const reviews=visible.filter(x=>x.review)
   const strong=visible.filter(x=>['Pronto para desafiar-se','Consistente na amostra'].includes(x.band))
   const weak=visible.filter(x=>x.result.hits<x.result.n)
   const unmeasured=visible.filter(x=>!x.result.n)
   const pages=Math.ceil(byTopic.length/20),page=Math.max(1,Math.min(mapPage,pages))
   const segment=byTopic.slice((page-1)*20,page*20)
   const overview=(name,group,empty)=>`<div><h3>${name} · ${group.length}</h3>
    ${group.length?`<ul>${group.slice(0,3).map(({t,result})=>`<li>${link('topico/'+t,esc(topicName(t)),'inline')} · ${score(result)}</li>`).join('')}</ul>
    ${group.length>3?'<small>Veja os demais assuntos no mapa abaixo.</small>':''}`:`<p>${empty}</p>`}</div>`
   const text=[s.name,'Teste '+index+' · '+dt(newest.time),score(own),own.blank+' em branco · '+own.assisted+' com consulta',
      'Resultados de até 30 dias, incluindo outros recortes até este teste. As sugestões não dão crédito.',
      'Hoje, foco sugerido · '+s.minutes+' minutos · '+paceNames[pace],
      ...byTopic.map(({t,result,reason,band,current,prior,review})=>[t,label(t),topicName(t),result.status,band,score(result),levels(result),reason,review?'Revisar':'',compareSamples(prior,current),s.hidden.includes(t)?'Fora do plano':plan.some(p=>t===p.t)?'Prioridade de hoje':'', '#topico/'+t].join(' · '))]
   return {text,body:`<section class="card prose skillPanel" id="skSummary">
     <h2>Seu retrato neste teste</h2><p>${esc(s.name)} · ${dt(s.blocks[0].opened)} a ${dt(newest.time)}</p>
     <strong>${counts} de ${s.topics.length} tópicos com resposta independente recente neste teste.</strong>
     <p>${score(own)}. ${here.length} questões registradas de ${s.requested} planejadas. ${own.blank} em branco. ${own.assisted} com consulta. ${own.old} respostas independentes fora dos últimos 30 dias.</p>
     <p>O branco fica fora da taxa de acerto, mesmo quando houve consulta. Cada item aparece uma única vez. As tentativas com consulta ficam separadas.</p>
     ${s.closed?`<div class="actions">${action('new','Fazer nova sondagem')}${action('export','Baixar relatório e plano','btn ghost')}</div>`:
       `<div class="actions">${action('next','Começar próximo bloco')}${action('pause','Pausar e sair','inline')}${action('finish','Concluir com os blocos atuais','btn ghost')}</div>`}
     <details><summary>Resultados por matéria e nível deste teste</summary>
       ${[...new Set(here.map(x=>discipline(x.topic)))].map(d=>{
         const r=skillSummary(here.filter(x=>discipline(x.topic)===d),now)
         return `<p>${esc(subjects[d].title)} · ${score(r)} · ${r.blank} em branco · ${r.assisted} com consulta. ${levels(r)}</p>`
       }).join('')}
     </details>
   </section>
   <section class="card prose skillPanel"><h2>Entenda cada escolha</h2>
     ${s.blocks.map((b,j)=>`<h3>Bloco ${j+1} · ${dt(b.closed)}</h3>${here.filter(x=>b.ids.includes(x.id)).map(x=>itemReview(x,b)).join('')}`).join('')}
   </section>
   <section class="card prose skillPanel">
     <h2>Hoje, foco sugerido</h2>
     <p>Usamos respostas dos últimos 30 dias nesta habilidade, inclusive de outros objetivos até este teste. Priorizamos sua escolha, os erros e as lacunas do recorte. Sem pesos presumidos.</p>
     <label>Tempo para estudar hoje<select id="skMinutes">${[10,20,30,60].map(n=>option(n,n+' minutos',s.minutes)).join('')}</select></label>
     ${s.edition?`<label>Ritmo do plano<select id="skPace">${Object.entries(paceNames).map(([v,n])=>option(v,n+' · '+paceCost[v]+' min por assunto',pace)).join('')}</select></label>`:''}
     <small>Reserve até ${Math.min(cost,s.minutes)} minutos para cada assunto. Pode parar antes e testar em sete dias se houver casos inéditos.</small>
     <details><summary>Como as prioridades são calculadas?</summary>
       <p>A sua prioridade vem primeiro. Depois vêm assuntos com erros, assuntos sem medida recente e os demais. Dentro de cada grupo, dividimos os erros ponderados mais um pelas respostas ponderadas mais duas. Isso suaviza amostras pequenas. Quanto maior o valor, mais cedo o tema aparece.</p>
       <p>Cada resposta independente dos últimos sete dias pesa dois. As demais, até 30 dias, pesam um. Os empates favorecem o teste atual e a ordem do recorte. A fórmula só organiza a lista. Seu placar mostra os acertos reais.</p>
     </details>
     ${plan.length?plan.map(({t,result,reason})=>`<article class="skillTask"><h3>${esc(topicName(t))}</h3><small>${esc(label(t))}</small><p>${esc(t)} · ${score(result)}. ${reason}</p>
       <div class="actions">${link('topico/'+t,'Estudar o tópico','btn ghost')}
       ${units[t]||units[moduleOf(t)]?.topic===t?link('reverso/'+(units[t]?t:moduleOf(t)),'Estudo reverso','inline'):''}
       ${s.closed?(remaining.has(t)?action('retest:'+t,'Testar novamente com itens inéditos','inline'):'<small>Sem questão inédita para reteste neste assunto. Use a aula ou escolha outro tópico.</small>'):''}
       ${action('omit:'+t,'Deixar para depois','inline')}</div></article>`).join(''):'<p>Nenhuma prioridade escolhida.</p>'}
     ${sourceDoc(s.source)?scopeNote(sourceDoc(s.source))+link((sourceDoc(s.source).court?'tribunais/':'simulados/')+s.source,'Treinar este concurso','inline'):''}
     <p>${action('restore','Restaurar sugestões','inline')} · ${s.hidden.length} fora do plano pessoal. O recorte original permanece.</p>
     <div class="skillGrid">
      ${overview('Revisões',reviews,'Ainda sem erros ou dúvidas em respostas independentes recentes.')}
      ${overview('Pontos fortes',strong,'São necessárias ao menos cinco respostas independentes na mesma faixa e no mesmo assunto.')}
      ${overview('Onde vale investir',weak,'Nenhum erro independente recente neste recorte.')}
      ${overview('Não avaliado',unmeasured,'Todos os assuntos do plano têm alguma resposta recente.')}
     </div>
     ${sourceDoc(s.source)||s.source==='foco'?`<h3>Próximo conteúdo do meu edital</h3><p>${next?link('topico/'+next.t,esc(topicName(next.t)),'inline'):'Nenhum tópico pendente de observação no plano atual.'}</p>`:''}
     <details id="skMap"><summary>Mapa de ${byTopic.length} tópicos e prioridades</summary>
       <p>Um indício inicial ainda precisa de mais casos. Só descrevemos o desempenho por faixa após cinco respostas independentes de famílias diferentes no mesmo tópico e nível. Abaixo de três acertos em cinco nesse grupo, sugerimos rever fundamentos. O resultado não classifica sua escolaridade.</p>
       <p>Entre os níveis com pelo menos cinco respostas, consideramos a menor proporção de acertos. De 60% até menos de 80%, o assunto está em desenvolvimento. De 80% até menos de 100%, há consistência na amostra. Com 100%, vale experimentar um desafio. Uma observação isolada não confirma domínio nem libera módulos.</p>
       ${pages>1?`<label>Página do mapa<select id="skPage">${Array.from({length:pages},(_,i)=>option(i+1,(20*i+1)+' a '+Math.min(byTopic.length,20*i+20)+' de '+byTopic.length,page)).join('')}</select></label>`:''}
       ${segment.map(({t,result,current,prior,reason,band})=>`<article id="skMap-${esc(t)}" class="skillTask">
         <h3>${esc(t)} · ${esc(label(t))}</h3><p>${esc(topicName(t))}</p>
         <p><b>${result.status}</b> · ${score(result)}. ${levels(result)} ${reason}</p>
         <p>${band===result.status?'':band+'. '}${compareSamples(prior,current)}</p>
         <small>Antes · ${score(prior)}. Neste teste · ${score(current)}. Em branco · ${result.blank}. Com consulta · ${result.assisted}.</small>
         <div class="actions">${link('topico/'+t,'Ver conteúdo','inline')}${action('first:'+t,s.first===t?'Prioridade atual':'Priorizar','inline')}
         ${action('omit:'+t,s.hidden.includes(t)?'Incluir no plano':'Deixar para depois','inline')}</div>
       </article>`).join('')}
     </details>
   </section>`}
 }


 function context(id){
   const s=active(getState()),index=/^r-\d+$/.test(id)?Number(id.slice(2)):0
   return s?{s,b:s.blocks.at(-1),index:latest()}:{s:sessions(getState())[index-1],index,b:null}
 }
 let paused=false
 function page(id){
   if(lastRoute!==id&&sourceDoc(id))selection={...drafts,source:id,size:20}
   if(selection.source==='foco'&&!scope())selection={...drafts}
   lastRoute=id
   const {s,b,index}=context(id)
   let body
   if(s&&b&&(paused||id!=='rodada')){
     body=`<section class="card prose skillPanel"><h2>Seu teste está guardado</h2>
       <p>${esc(s.name)} · Bloco ${s.blocks.length} · ${b.picks.length} respostas registradas.</p>
       ${b.assisted?'<p>Este bloco está marcado como prática com consulta.</p>':''}
       <p>Para trocar o objetivo, conclua o teste atual. Você pode encerrar antes do fim.</p>
       ${action('resume',b.closed?'Rever o bloco':'Retomar de onde parei')}
       ${link('inicio','Voltar ao início','inline')}</section>`
   }else if(b&&!b.closed)body=taking(s,b)
   else if(s)body=report(s,index).body
   else body=setup()
   return heading()+`<div id="skillRoot">${body}</div>`
 }
 function bind(id){
   const el=document.getElementById('skillRoot')
   if(!el)return
   const {s,b,index}=context(id)
   const refresh=selector=>{
     const mapOpen=el.querySelector('#skMap')?.open
     const extra=el.querySelector('#skExtra')?.open
     render(true)
     if(mapOpen&&document.getElementById('skMap'))document.getElementById('skMap').open=true
     if(extra&&document.getElementById('skExtra'))document.getElementById('skExtra').open=true
     document.getElementById(selector)?.focus()
   }
   el.addEventListener('change',e=>{
     const key=e.target.id,v=e.target.value
     if(e.target.name==='skChoice'){
       b.draft=Number(v)
       el.querySelector('[data-hab="confirm"]').disabled=false
       save()
     }else if(key==='skConfidence'&&s.edition&&confidenceValues.includes(v)){
       b.certainty=v;save()
     }else if(key==='skPage'){
       mapPage=Number(v);refresh(key)
     }else if(key==='skPace'&&s.edition&&Object.hasOwn(paceNames,v)){
       s.pace=v;save();refresh(key)
     }else if(key==='skMinutes'){
       s.minutes=Number(v);save();refresh(key)
     }else if(['skSource','skSubject','skTopic','skSize','skLevel'].includes(key)){
       if(key==='skSource')selection={...drafts,source:v,size:sourceDoc(v)?20:5}
       if(key==='skSubject')Object.assign(selection,{subject:v,topic:''})
       if(key==='skTopic')selection.topic=v
       if(key==='skSize')selection.size=Number(v)
       if(key==='skLevel')selection.level=Number(v)
       refresh(key)
     }
   })
   el.addEventListener('click',e=>{
     const trigger=e.target.closest('[data-hab]')
     if(!trigger||!trigger.isConnected)return
     const [key,t]=trigger.dataset.hab.split(':')
     if(key==='read'){reader.play(trigger,document.getElementById('skPrompt').innerText,getState().profile.rate||1);return}
     if(key==='new'){selection={...drafts};go(root());return}
     if(key==='pause'){paused=true;go(root());return}
     if(key==='resume'){paused=false;go(root('rodada'));return}
     if(key==='export'){download('Teste-de-habilidades-'+index+'.txt',report(s,index).text.join('\n'));return}
     if(key==='retest'||key==='start'){
       const config=key==='start'?intention().spec:{source:s.source,topics:[t],level:s.level,size:5,name:'Reavaliação · '+label(t)}
       if(!skillPlan(getState(),config.topics).length){notify('Nenhum item inédito neste recorte.');return}
       mapPage=1
       startSkills(getState(),config)
       save();paused=false;go(root('rodada'));return
     }
     if(['first','omit','restore'].includes(key)){
       if(key==='first'){s.first=t;s.hidden=s.hidden.filter(x=>x!==t)}
       if(key==='omit'){
         if(s.first===t)s.first=null
         s.hidden=s.hidden.includes(t)?s.hidden.filter(x=>x!==t):[...s.hidden,t]
       }
       if(key==='restore'){s.first=null;s.hidden=[];if(s.edition)s.pace='equilibrado'}
       save();refresh('skMinutes');notify('Sugestões atualizadas.');return
     }
     if(skillStep(getState(),key)){
       save()
       if(s.closed)go(historyRoute(index))
       else render()
     }
   })
 }
 function consult(){
   const s=active(getState()),b=s?.blocks.at(-1)
   if(b&&!b.closed&&!b.assisted&&skillStep(getState(),'help'))save()
 }
 return {page,bind,consult}
}
