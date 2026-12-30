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
     blank:b.picks[i]===null,correct:b.picks[i]===items.get(id).answer,exposed:false}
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
export function skillPlan(state,targets,level=3,time=Date.now()){
 const seen=new Set(sessions(state).flatMap(s=>s.blocks.flatMap(b=>b.ids)))
 const evidence=skillsEvidence(state).filter(x=>independent(x)&&recent(x,time))
 const focus=new Set(targets)
 const stock=skillsBank.filter(q=>focus.has(q.topic)&&!seen.has(q.id))
 const byTopic=new Map()
 for(const q of stock){
   if(byTopic.has(q.topic))continue
   const rows=evidence.filter(x=>x.topic===q.topic)
   const pair=rows.slice(-2)
   let next=level
   if(pair.length===2&&pair.every(x=>x.level===pair[0].level&&x.correct===pair[0].correct)){
     next=Math.max(1,Math.min(7,pair[0].level+(pair[0].correct?1:-1)))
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
 check(keys(state.skills,'version sessions')&&state.skills.version===1&&Array.isArray(state.skills.sessions)&&state.skills.sessions.length<=skillsBank.length)
 const seen=new Set()
 for(const [i,s] of sessions(state).entries()){
   check(keys(s,'source name topics requested level blocks closed first hidden minutes')&&sources091.has(s.source))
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
     check(keys(b,'ids picks draft assisted opened closed')&&typeof b.assisted==='boolean'&&integer(b.opened,maxTime,1)&&integer(b.closed,maxTime))
     check(legalChoice(b.draft)&&list(b.ids,bandSize,id=>items.has(id)&&!seen.has(id)&&s.topics.includes(items.get(id).topic)))
     check(b.ids.length>0&&Array.isArray(b.picks)&&b.picks.every(legalChoice))
     check(b.closed?b.ids.length===b.picks.length&&b.draft===null:!s.closed&&s.blocks.length-1===j&&b.picks.length+1===b.ids.length)
     const completed={skills:{sessions:[...sessions(state).slice(0,i),{...s,blocks:s.blocks.slice(0,j)}]}}
     const plan=skillPlan(completed,s.topics,s.level,b.opened)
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
const block=(id,time)=>({ids:[id],picks:[],draft:null,assisted:false,opened:time,closed:0})
export function startSkills(state,{source,name,topics,level=3,size=5},time=Date.now()){
 if(active(state)||!amounts.includes(size)||!sources091.has(source)||!integer(level,7,1))throw Error('Confira as opções da nova sondagem.')
 const plan=skillPlan(state,topics,level,time)
 if(!plan.length)throw Error('Sem novas questões no recorte escolhido.')
 const s={source,name:name.slice(0,260),topics:[...new Set(topics)],level,requested:Math.min(size,plan.length),
   blocks:[block(plan[0].id,time)],closed:false,first:null,hidden:[],minutes:20}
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
   const next=skillPlan(state,s.topics,s.level,time)[0]
   if(!next)return false
   s.blocks.push(block(next.id,time))
   return true
 }
 if(kind==='help'){b.assisted=true;return true}
 if(!['skip','confirm','finish'].includes(kind)||kind==='confirm'&&b.draft===null)return false
 b.picks.push(kind==='skip'?null:b.draft)
 b.draft=null
 const total=s.blocks.reduce((n,x)=>n+x.picks.length,0)
 if(kind==='finish'||total===s.requested||b.picks.length===bandSize){
   b.closed=time
   s.closed=kind==='finish'||total===s.requested
 }else{
   // Recalcular com apenas os blocos encerrados evita indicar pelo nível se alguém acertou.
   const completed=previousBlocks(state)
   const plan=skillPlan(completed,s.topics,s.level,b.opened)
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

export function skillsUI({getState,esc,link,title,subjects,byId,render,go,save,notify,dt,reader,download,documents:corpus,scope,units={},tribunalEditions=[]}){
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
 let selection={...drafts},lastRoute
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
     <p>${x.blank?'Sem marcação.':(x.correct?'Sua resposta está correta. ':'Você escolheu '+esc(q.options[pick])+'. ')} A resposta é <strong>${esc(q.options[q.answer])}</strong>.</p>
     <p>${esc(q.why[q.answer])}</p>
     <ul>${q.options.map((v,i)=>i===q.answer?'':`<li><b>${i===pick?'Sua escolha · ':''}${esc(v)}</b> · ${esc(q.why[i])}</li>`).join('')}</ul>
     ${q.source?`<a class="inline" target="_blank" rel="noopener noreferrer" href="${esc(q.source)}">Consultar a norma oficial em nova aba</a>`:''}
     <p>${link('topico/'+q.topic,'Estudar este assunto','inline')} · ${esc(q.id)} · ${esc(q.origin)} · ${esc(q.review)}</p>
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
      return {t,result,current,prior,reason,priority,used}
   }).sort((a,b)=>a.priority-b.priority||b.current.n-a.current.n)
   const visible=byTopic.filter(x=>!s.hidden.includes(x.t))
   const counts=byTopic.filter(x=>x.current.measured).length
   const newest=here.at(-1)
   const plan=visible.slice(0,s.minutes/10)
   const text=[s.name,'Teste '+index+' · '+dt(newest.time),score(own),own.blank+' em branco · '+own.assisted+' com consulta',
      'Resultados de até 30 dias, incluindo outros recortes até este teste. As sugestões não dão crédito.',
      ...byTopic.map(({t,result,reason})=>[t,label(t),result.status,score(result),levels(result),reason,s.hidden.includes(t)?'Fora do plano':plan.some(p=>t===p.t)?'Prioridade de hoje':'', '#topico/'+t].join(' · '))]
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
     <h2>O que praticar agora</h2>
     <p>Usamos respostas dos últimos 30 dias nesta habilidade, inclusive de outros objetivos até este teste. Priorizamos sua escolha, os erros e as lacunas do recorte. Sem pesos presumidos.</p>
     <label>Tempo para estudar hoje<select id="skMinutes">${[10,20,30,60].map(n=>option(n,n+' minutos',s.minutes)).join('')}</select></label>
     <small>Sugestão de dez minutos por tópico. Você pode seguir direto para outra aula ou voltar a testar em sete dias, se houver casos inéditos.</small>
     ${plan.length?plan.map(({t,result,reason})=>`<article class="skillTask"><h3>${esc(label(t))}</h3><p>${esc(t)} · ${score(result)}. ${reason}</p>
       <div class="actions">${link('topico/'+t,'Estudar o tópico','btn ghost')}
       ${units[moduleOf(t)]?.topic===t?link('reverso/'+moduleOf(t),'Estudo reverso','inline'):''}
       ${s.closed&&skillPlan(getState(),[t]).length?action('retest:'+t,'Testar novamente com itens inéditos','inline'):''}
       ${action('omit:'+t,'Deixar para depois','inline')}</div></article>`).join(''):'<p>Nenhuma prioridade escolhida.</p>'}
     ${sourceDoc(s.source)?scopeNote(sourceDoc(s.source))+link((sourceDoc(s.source).court?'tribunais/':'simulados/')+s.source,'Treinar este concurso','inline'):''}
     <p>${action('restore','Restaurar sugestões','inline')} · ${s.hidden.length} fora do plano pessoal. O recorte original permanece.</p>
     <details id="skMap"><summary>Mapa de ${byTopic.length} tópicos e prioridades</summary>
       <p>Um indício inicial ainda precisa de mais casos. Só descrevemos o desempenho por faixa após cinco respostas independentes de famílias diferentes no mesmo tópico e nível. Abaixo de três acertos em cinco nesse grupo, sugerimos rever fundamentos. O resultado não classifica sua escolaridade.</p>
       ${byTopic.map(({t,result,current,prior,reason})=>`<article id="skMap-${esc(t)}" class="skillTask">
         <h3>${esc(t)} · ${esc(label(t))}</h3><p>${esc(topicName(t))}</p>
         <p><b>${result.status}</b> · ${score(result)}. ${levels(result)} ${reason}</p>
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
       const config=key==='start'?intention().spec:{source:'manual',topics:[t],level:s.level,size:5,name:'Reavaliação · '+label(t)}
       if(!skillPlan(getState(),config.topics).length){notify('Nenhum item inédito neste recorte.');return}
       startSkills(getState(),config)
       save();paused=false;go(root('rodada'));return
     }
     if(['first','omit','restore'].includes(key)){
       if(key==='first'){s.first=t;s.hidden=s.hidden.filter(x=>x!==t)}
       if(key==='omit'){
         if(s.first===t)s.first=null
         s.hidden=s.hidden.includes(t)?s.hidden.filter(x=>x!==t):[...s.hidden,t]
       }
       if(key==='restore'){s.first=null;s.hidden=[]}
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
