// Questões formativas autorais. Não utilizar a reserva de passagem.
export const units09 = {
 "D01.M01":{
  "id": "D01.M01",
  "topic": "D01.M01.T01",
  "title": "Ordem alfabética além da inicial",
  "concept": "Uma lista alfabética compara as letras da esquerda para a direita. Só a primeira diferença decide. Essa leitura ajuda a localizar palavras e nomes em índices.",
  "steps": [
    "Alinhe as palavras pelo início.",
    "Avance enquanto as letras coincidirem.",
    "Ao encontrar letras diferentes, veja qual aparece antes no alfabeto."
  ],
  "example": "Em “lago” e “lata”, o começo “la” coincide. Como g vem antes de t, lago aparece primeiro. Entre “lata” e “latas”, a palavra que acaba antes vem primeiro.",
  "trap": "Pular para a última letra pode inverter a ordem se a diferença já apareceu no meio.",
  "tip": "Cubra o trecho igual com o dedo. Se uma palavra acabar ali, aplique a regra do trecho inicial completo.",
  "questions": [
    {
      "prompt": "Na lista de bairros Alto, Arco, Areia e Aurora, qual nome deve ocupar o segundo lugar?",
      "options": [
        "Alto",
        "Arco",
        "Areia",
        "Aurora"
      ],
      "answer": 1,
      "why": [
        "O l precede r e u. Alto abre a lista.",
        "Depois de Alto vêm os dois nomes em “Ar”. Em Arco, c vem antes do e de Areia.",
        "Entre os dois nomes em “Ar”, o terceiro caractere coloca Areia depois de Arco.",
        "O u de Aurora vem após l e r."
      ]
    },
    {
      "prompt": "Um arquivo contém as pastas Mar, Marcha e Margem nessa ordem. Onde inserir Marca?",
      "options": [
        "Entre Mar e Marcha",
        "Entre Marcha e Margem",
        "Antes de Mar",
        "Após Margem"
      ],
      "answer": 0,
      "why": [
        "Mar termina antes de Marca. Em “Marca” e “Marcha”, depois de “Marc” compare a com h.",
        "O a depois de “Marc” coloca Marca antes de Marcha.",
        "Mar é o início completo da palavra Marca e termina primeiro.",
        "Na quarta letra, c precede g."
      ]
    }
  ]
},
 "D02.M01":{
  "id": "D02.M01",
  "topic": "D02.M01.T01",
  "title": "Ler uma regra com exceção",
  "concept": "Uma orientação pode combinar regra geral, exceção e prazo. Para decidir se a regra vale, procure a condição que restringe seu alcance.",
  "steps": [
    "Diga em voz baixa a ação pedida.",
    "Circule palavras que limitam a regra, como “apenas”, “até” e “salvo”.",
    "Compare o caso com a condição antes de escolher o horário."
  ],
  "example": "“Sala aberta das 8h às 18h, salvo às sextas, quando fecha às 15h.” Na sexta às 16h, vale a exceção e a sala já fechou.",
  "trap": "Uma exceção para determinado dia não muda o horário dos demais dias.",
  "tip": "Reescreva cada condição em uma linha. Se o aviso nada diz sobre outro serviço, deixe essa informação em aberto.",
  "questions": [
    {
      "prompt": "“Retirada de senhas até as 14h. Quem tiver senha será atendido até as 17h.” Qual pessoa pode aguardar atendimento às 15h segundo o aviso?",
      "options": [
        "Quem chegou às 15h sem senha",
        "Quem pretende retirar senha às 16h",
        "Qualquer visitante sem senha",
        "Quem recebeu senha às 13h"
      ],
      "answer": 3,
      "why": [
        "A distribuição já acabou.",
        "O atendimento vai até as 17h, a retirada não.",
        "A segunda frase exige senha.",
        "O limite de 14h rege a retirada. Com a senha, a pessoa pode aguardar até as 17h."
      ]
    },
    {
      "prompt": "“Anexe cópia do recibo, exceto se o pagamento tiver sido feito no portal.” Qual instrução preserva o sentido?",
      "options": [
        "Só quem pagou no portal anexa a cópia",
        "Envie sempre o original",
        "Basta informar o valor pago",
        "Em pagamentos fora do portal, anexe a cópia"
      ],
      "answer": 3,
      "why": [
        "Isso inverte a exceção.",
        "O aviso pede cópia e prevê dispensa.",
        "A instrução não aceita o valor como substituto.",
        "A exceção dispensa quem pagou no portal. O restante segue a regra."
      ]
    }
  ]
},
 "D03.M01":{
  "id": "D03.M01",
  "topic": "D03.M01.T02",
  "title": "De onde vem a voz do relato",
  "concept": "O narrador é a voz que conta a história. Quando também vive os acontecimentos, pode participar como protagonista ou testemunha. O autor é a pessoa que criou o texto.",
  "steps": [
    "Separe a narração das falas entre aspas.",
    "Observe pronomes e formas verbais na narração.",
    "Pergunte se a voz que conta presenciou ou realizou as ações."
  ],
  "example": "“Assisti à partida de Rui. Ele nem se virou.” O verbo “assisti” coloca quem conta na cena como testemunha. A ação central é de Rui.",
  "trap": "Um “eu” dito por personagem em diálogo não torna toda a narrativa de primeira pessoa.",
  "tip": "Leia o trecho pulando as falas. Essa pista local não basta para classificar o livro inteiro.",
  "questions": [
    {
      "prompt": "“Guardei o bilhete. Ninguém me viu subir no trem.” Qual pista comprova a participação do narrador?",
      "options": [
        "O bilhete",
        "O lugar da ação",
        "A forma verbal “guardei”",
        "A ausência de testemunhas"
      ],
      "answer": 2,
      "why": [
        "O objeto não identifica quem conta.",
        "Um trem pode aparecer em relatos de qualquer foco.",
        "O verbo identifica a primeira pessoa e atribui a ação à voz narrativa.",
        "A solidão da cena não determina a pessoa gramatical."
      ]
    },
    {
      "prompt": "Qual trecho usa narração em terceira pessoa, apesar de haver uma fala em primeira?",
      "options": [
        "Ouvi Lia dizer “Eu volto”",
        "Pensei “Eu devia sair”",
        "Chamei Lia e disse “Eu vou”",
        "Lia voltou e disse “Eu perdi a chave”"
      ],
      "answer": 3,
      "why": [
        "“Ouvi” põe a voz narrativa na cena.",
        "“Pensei” já marca a primeira pessoa fora da fala.",
        "“Chamei” marca a participação de quem conta.",
        "“Voltou” e “disse” relatam as ações de Lia. O “eu” pertence à fala dela."
      ]
    }
  ]
},
 "D04.M01":{
  "id": "D04.M01",
  "topic": "D04.M01.T01",
  "title": "Precisão em mensagens de serviço",
  "concept": "Uma instrução de trabalho precisa ser executável. A pessoa deve identificar quem age, o que entrega, por qual canal e dentro de qual prazo.",
  "steps": [
    "Separe a ação dos comentários de cortesia.",
    "Substitua pronomes de referência duvidosa por nomes curtos.",
    "Confira se a versão mais curta preserva prazo, canal e condições."
  ],
  "example": "“Solicitamos a gentileza de proceder ao envio da lista por e-mail até sexta” pode virar “Envie a lista por e-mail até sexta”. A ação e os dois limites permanecem.",
  "trap": "Uma frase pode ficar muito curta e perder justamente a informação que orientava a decisão.",
  "tip": "Teste a instrução com alguém que acaba de entrar na equipe. Verifique se ele precisaria perguntar onde ou quando.",
  "questions": [
    {
      "prompt": "O setor deve publicar o cronograma no mural até 6 de maio. Qual texto comunica a tarefa sem alterar a exigência?",
      "options": [
        "O setor deve publicar o cronograma no mural até 6 de maio.",
        "O setor poderá divulgar algo em maio.",
        "Publique o cronograma no dia 6 de maio.",
        "O setor deve enviar o cronograma por e-mail até 6 de maio."
      ],
      "answer": 0,
      "why": [
        "Identifica responsável, ato, local e data limite.",
        "Transforma o dever em faculdade e omite o objeto.",
        "Troca o limite por uma data única e omite o mural.",
        "O canal pedido é o mural."
      ]
    },
    {
      "prompt": "“A gerente avisou à fiscal que seu relatório seria revisto.” O relatório pertence à fiscal. Qual alteração elimina a dúvida de posse?",
      "options": [
        "Trocar “avisou” por “informou” e ajustar a regência",
        "Trocar “relatório” por “documento”",
        "Substituir “seu relatório” por “o relatório da fiscal”",
        "Apagar a palavra “seu” e usar “o”"
      ],
      "answer": 2,
      "why": [
        "O verbo muda, mas o possuidor continua indefinido.",
        "O problema está na referência de “seu”.",
        "Nomear a responsável elimina a dupla interpretação do possessivo.",
        "O artigo não informa de quem é o relatório."
      ]
    }
  ]
},
 "D05.M01":{
  "id": "D05.M01",
  "topic": "D05.M01.T01",
  "title": "Transformar o comando em roteiro",
  "concept": "O verbo do comando define a operação intelectual da resposta. Descrever apresenta características. Comparar exige um critério comum. Justificar pede uma razão ligada à conclusão.",
  "steps": [
    "Sublinhe cada verbo de tarefa.",
    "Anote o objeto de cada ação e o recorte exigido.",
    "Reserve espaço para cada parte. Antes de entregar, ligue cada frase a uma tarefa."
  ],
  "example": "“Compare o custo de dois canais e justifique a escolha.” Se o canal presencial custa R$ 8 por solicitação e o digital custa R$ 3, a economia de R$ 5 sustenta a escolha pelo critério de custo.",
  "trap": "Repetir o tema em linguagem elegante pode ocupar as linhas sem responder ao verbo.",
  "tip": "Converta cada verbo em uma pergunta. Para “justifique”, use “qual evidência sustenta a escolha?”.",
  "questions": [
    {
      "prompt": "“Identifique uma causa da fila e proponha uma ação ligada a ela.” Qual plano atende ao comando inteiro?",
      "options": [
        "Relacionar a demora a três efeitos e descrever cada um deles",
        "Definir atendimento e citar sua importância",
        "Vincular erros de formulário à fila e conferir campos",
        "Prometer um atendimento melhor a partir da próxima semana"
      ],
      "answer": 2,
      "why": [
        "Efeitos não respondem ao pedido de causa e intervenção.",
        "A definição não investiga a fila.",
        "A causa explica a fila e a ação reduz a fonte de retrabalho.",
        "Faltam a causa e uma medida concreta."
      ]
    },
    {
      "prompt": "Uma resposta deve comparar duas rotas pela duração e justificar a escolha. O texto diz “A leva 18 minutos e B, 25”. Qual acréscimo fecha a tarefa?",
      "options": [
        "Ambas passam perto de árvores e jardins.",
        "A é a rota mais conhecida pelas equipes.",
        "Prefiro A por poupar sete minutos.",
        "É importante planejar o percurso."
      ],
      "answer": 2,
      "why": [
        "A informação não explica a escolha pela duração.",
        "Popularidade não era o critério.",
        "A conclusão decorre da diferença de 25 menos 18, no critério exigido.",
        "A recomendação deixa a escolha em aberto."
      ]
    }
  ],
  "writing": {
    "task": "Em três frases, compare o tempo de dois canais, justifique qual priorizar em casos urgentes e indique uma limitação da escolha. O canal telefônico leva 8 minutos e atende apenas pela manhã. O digital leva 15 minutos e funciona o dia inteiro.",
    "criteria": [
      "Comparei os dois tempos usando a mesma unidade.",
      "Justifiquei o canal preferido a partir dos dados.",
      "Expliquei como o horário pode limitar a escolha."
    ],
    "model": "O telefone atende em 8 minutos e o canal digital em 15. Pela manhã, eu priorizaria o telefone em casos urgentes porque poupa 7 minutos. No restante do dia, o horário restrito exige usar o canal digital."
  }
},
 "D06.M04":{
  "id": "D06.M04",
  "topic": "D06.M04.T01",
  "title": "Contraste e expectativa em inglês",
  "concept": "“Although” significa “embora”. Introduz uma circunstância que poderia levar a outro resultado. O fato da oração principal continua valendo.",
  "steps": [
    "Localize a oração iniciada por “although”.",
    "Preveja o resultado que seria esperado.",
    "Confira o que efetivamente ocorreu na outra oração."
  ],
  "example": "“Although it was raining, the field was dry.” A chuva sugere um campo molhado. O texto surpreende ao informar que ele estava seco.",
  "trap": "“Because” apresenta a razão. “Although” apresenta uma condição que não impediu o fato.",
  "tip": "Troque por “apesar de” e adapte a frase. A palavra pode vir no meio do período.",
  "questions": [
    {
      "prompt": "“Although the hall was full, the staff found a seat for Ana.” O que ocorreu?",
      "options": [
        "Ana saiu porque o salão estava cheio.",
        "A equipe achou um lugar para Ana apesar da lotação.",
        "A equipe encontrou o salão vazio.",
        "A lotação foi consequência da chegada de Ana."
      ],
      "answer": 1,
      "why": [
        "O texto não informa a saída dela.",
        "“Found” confirma que conseguiu. A lotação torna o resultado inesperado.",
        "“Full” significa cheio.",
        "O conector não atribui a lotação a Ana."
      ]
    },
    {
      "prompt": "Qual palavra completa “The website remained available ___ the server was under heavy load” para destacar que a sobrecarga não impediu o serviço?",
      "options": [
        "although",
        "because",
        "before",
        "until"
      ],
      "answer": 0,
      "why": [
        "A disponibilidade contraria a expectativa diante da sobrecarga.",
        "Apresentaria a carga como razão da disponibilidade.",
        "Situaria o serviço em momento anterior.",
        "Sugeriria um limite temporal."
      ]
    }
  ]
},
 "D07.M01":{
  "id": "D07.M01",
  "topic": "D07.M01.T01",
  "title": "Falsos amigos no contexto",
  "concept": "Em espanhol, “largo” costuma descrever comprimento ou duração e “ancho” descreve largura. A semelhança com o português pode sugerir uma dimensão diferente da pedida.",
  "steps": [
    "Localize o objeto descrito.",
    "Pergunte se o texto mede distância ao longo dele ou de um lado ao outro.",
    "Confira a unidade e a situação antes de traduzir."
  ],
  "example": "Uma mesa de “dos metros de largo y uno de ancho” mede dois metros de comprimento e um de largura. Para passar pela porta, a orientação da mesa também importa.",
  "trap": "Dizer que uma jornada foi “larga” costuma apontar duração. Não há medida de largura em horas.",
  "tip": "Associe “largo” ao percurso de ponta a ponta. Use a frase inteira para verificar o sentido.",
  "questions": [
    {
      "prompt": "“El puente mide cien metros de largo y seis de ancho.” Qual é a largura informada?",
      "options": [
        "6 metros",
        "100 metros",
        "106 metros",
        "94 metros"
      ],
      "answer": 0,
      "why": [
        "A largura é o valor que acompanha “ancho”.",
        "O primeiro valor indica o comprimento.",
        "Somar dimensões não mede a largura.",
        "A diferença entre dimensões não é a largura."
      ]
    },
    {
      "prompt": "Una funcionaria escribió “Fue una larga espera”. Qual paráfrase em português mantém a ideia?",
      "options": [
        "Havia muito espaço na fila.",
        "O atendimento foi adiantado.",
        "A passagem era estreita.",
        "A espera demorou bastante."
      ],
      "answer": 3,
      "why": [
        "A frase fala de duração, sem descrever o ambiente.",
        "Não há indicação de antecipação.",
        "A passagem nem é mencionada.",
        "“Larga” qualifica o tempo até o atendimento."
      ]
    }
  ]
},
 "D08.M07":{
  "id": "D08.M07",
  "topic": "D08.M07.T01",
  "title": "Percentuais sucessivos mudam a base",
  "concept": "A base é a quantidade que vale 100% em cada etapa. Num reajuste seguido de desconto sobre o preço reajustado, a segunda conta começa onde terminou a primeira.",
  "steps": [
    "Anote o preço e calcule a primeira parcela. Para 20%, multiplique por 20 e divida por 100.",
    "Some a parcela do aumento e escreva o novo preço em outra linha.",
    "Calcule o desconto sobre a nova linha e subtraia. Compare com o início."
  ],
  "example": "Em R$ 10.000, 20% são R$ 2.000. Depois do aumento há R$ 12.000. Agora 20% são R$ 2.400. Restam R$ 9.600. A queda de R$ 400 equivale a 4% de R$ 10.000.",
  "trap": "Aumento e redução de taxas iguais se anulam se ambos usarem a mesma base. Leia se o segundo valor incide sobre o original ou o atualizado.",
  "tip": "Pergunte “porcentagem de quê?”. Se a base muda a cada passo, multiplicar os fatores 1,20 e 0,80 dá 0,96, ou 96% do valor inicial.",
  "questions": [
    {
      "prompt": "Uma tarifa de R$ 80 sobe 25%. Depois recebe desconto de 20% sobre o valor reajustado. Quanto se paga?",
      "options": [
        "R$ 84",
        "R$ 64",
        "R$ 80",
        "R$ 100"
      ],
      "answer": 2,
      "why": [
        "Somar 25% e −20% ignora a troca da base.",
        "É o desconto aplicado sem o reajuste.",
        "Um quarto de 80 é 20. O preço sobe a 100 e o desconto é de 20 sobre 100. Restam 80 reais.",
        "Esse é só o preço intermediário."
      ]
    },
    {
      "prompt": "Após perder 20% de seus usuários, uma rede tem 360 cadastros ativos. Qual aumento sobre os atuais 360 restaura o total inicial?",
      "options": [
        "25%",
        "20%",
        "80%",
        "5%"
      ],
      "answer": 0,
      "why": [
        "Os 360 representam 80% do início. Divida 360 por 0,80 e obtenha 450. Faltam 90, que são 90 ÷ 360 = 25%.",
        "Aumentar 360 em 20% acrescenta 72 e chega só a 432.",
        "É a fração do total inicial que permaneceu.",
        "Isso acrescenta apenas 18 cadastros."
      ]
    }
  ]
},
 "D09.M02":{
  "id": "D09.M02",
  "topic": "D09.M02.T01",
  "title": "Isolar uma incógnita sem perder o equilíbrio",
  "concept": "Uma equação afirma igualdade entre dois valores. Aplicar a mesma operação reversível a ambos os lados mantém as soluções.",
  "steps": [
    "Represente a quantidade desconhecida por x.",
    "Desfaça a soma ou subtração nos dois lados.",
    "Divida ambos pelo coeficiente não nulo e confira o resultado na igualdade original."
  ],
  "example": "Três pacotes iguais mais 4 fichas somam 25. De 3x + 4 = 25 obtenha 3x = 21 e x = 7. Teste com 3 × 7 + 4 = 25.",
  "trap": "Dividir só o termo que contém x altera a igualdade quando há uma parcela fixa.",
  "tip": "Pense numa balança. Tirar a mesma quantidade de ambos os pratos conserva o equilíbrio.",
  "questions": [
    {
      "prompt": "Quatro pastas iguais e uma taxa única de R$ 6 custam R$ 50. Quanto custa cada pasta?",
      "options": [
        "R$ 14",
        "R$ 11",
        "R$ 12,50",
        "R$ 6,50"
      ],
      "answer": 1,
      "why": [
        "Somar os 6 eleva o total em vez de separar a taxa.",
        "Retire a taxa uma vez. Sobram 44 reais para quatro pastas. Cada uma custa 11.",
        "Dividir o total distribui também a taxa pelas pastas.",
        "Subtrair seis de cada parcela cobra a taxa quatro vezes."
      ]
    },
    {
      "prompt": "Duas equipes somam 38 pessoas. Uma tem oito a mais que a outra. Se x é o tamanho da menor, qual equação modela o caso?",
      "options": [
        "x + 8 = 38",
        "2x + 8 = 38",
        "2x − 8 = 38",
        "8x = 38"
      ],
      "answer": 1,
      "why": [
        "O lado esquerdo descreve só a equipe maior.",
        "A menor tem x e a maior, x + 8. Juntas somam 2x + 8.",
        "Essa equação usaria x como a maior equipe.",
        "A diferença é aditiva, não uma razão de oito para um."
      ]
    }
  ]
},
 "D10.M02":{
  "id": "D10.M02",
  "topic": "D10.M02.T03",
  "title": "Quando uma condição é contrariada",
  "concept": "Na lógica clássica, “se P, então Q” só é falsa quando P ocorre e Q falha. A frase apresenta P como suficiente para Q.",
  "steps": [
    "Nomeie o fato que ativa a condição.",
    "Localize o resultado exigido.",
    "Procure uma ocorrência do primeiro fato sem o segundo."
  ],
  "example": "“Se carimbou, então registrou.” Um documento carimbado sem registro derruba a regra. Um documento registrado sem carimbo é compatível com ela.",
  "trap": "Ver o resultado não permite afirmar que aquela condição foi sua causa.",
  "tip": "Para negar a regra, diga “P e não Q”. Essa pista vale para o condicional material.",
  "questions": [
    {
      "prompt": "“Se o arquivo é final, contém data.” Qual achado contraria a regra?",
      "options": [
        "Rascunho com data",
        "Arquivo final sem data",
        "Rascunho sem data",
        "Arquivo final datado"
      ],
      "answer": 1,
      "why": [
        "A regra não restringe rascunhos.",
        "A condição foi satisfeita e o resultado faltou.",
        "Falta a condição que exige data.",
        "O resultado exigido está presente."
      ]
    },
    {
      "prompt": "Admita que “se há plantão, o portão fica aberto” é verdadeira. O portão está fechado. O que se conclui?",
      "options": [
        "Há plantão.",
        "Todo portão aberto indica plantão.",
        "Nunca há plantões.",
        "Não há plantão."
      ],
      "answer": 3,
      "why": [
        "Isso contradiz a condição admitida.",
        "Essa é a recíproca, que não foi dada.",
        "A observação vale apenas para o momento descrito.",
        "Um plantão com portão fechado tornaria a premissa falsa."
      ]
    }
  ]
},
 "D11.M02":{
  "id": "D11.M02",
  "topic": "D11.M02.T01",
  "title": "Virar depende da posição de partida",
  "concept": "A direita de quem anda é relativa à direção do corpo. Já os pontos cardeais permanecem fixos no mapa.",
  "steps": [
    "Trace uma seta no sentido inicial.",
    "Vire a seta um quarto de volta por comando de 90 graus.",
    "Use a nova direção como referência do passo seguinte."
  ],
  "example": "Olhando para leste, uma pessoa tem o sul à sua direita. Se virar à direita novamente, olhará para oeste.",
  "trap": "Tratar “direita” como leste em qualquer situação só funciona ao partir do norte.",
  "tip": "Repita norte, leste, sul, oeste para giros à direita. Inverta a sequência nos giros à esquerda.",
  "questions": [
    {
      "prompt": "Uma ciclista segue para oeste e vira 90 graus à esquerda. Para onde aponta a bicicleta?",
      "options": [
        "Norte",
        "Leste",
        "Sul",
        "Oeste"
      ],
      "answer": 2,
      "why": [
        "Esse seria o giro à direita.",
        "Exigiria meia-volta.",
        "No sentido inverso da sequência horária, depois de oeste vem sul.",
        "Indicaria seguir em frente."
      ]
    },
    {
      "prompt": "Depois de um único giro de 90 graus à direita, a câmera aponta para norte. Qual era a direção anterior?",
      "options": [
        "Leste",
        "Oeste",
        "Norte",
        "Sul"
      ],
      "answer": 1,
      "why": [
        "Uma curva à direita a partir de leste termina ao sul.",
        "Desfaça o giro. Partindo do norte, vire à esquerda e chegue a oeste.",
        "Só seria possível sem mudança de direção.",
        "Do sul ao norte seria necessária meia-volta."
      ]
    }
  ]
},
 "D12.M02":{
  "id": "D12.M02",
  "topic": "D12.M02.T01",
  "title": "Em que valor os juros incidem",
  "concept": "Nos juros simples, cada período usa o capital inicial. Nos compostos, os juros incorporados ao saldo também entram na base seguinte.",
  "steps": [
    "Alinhe o período da taxa ao tempo informado.",
    "Calcule os juros do primeiro período.",
    "Verifique se a próxima base inclui os juros anteriores."
  ],
  "example": "Com R$ 500 e 10% por período, o primeiro saldo é 550. Nos simples, some mais 50 e chegue a 600. Nos compostos, some 55 e chegue a 605.",
  "trap": "A primeira parcela de juros coincide nos dois regimes. Uma única observação pode não distingui-los.",
  "tip": "Monte uma linha por período antes de recorrer à potência. Confira se há aportes ou retiradas.",
  "questions": [
    {
      "prompt": "Um exercício aplica 10% de juros compostos por ano a R$ 200 por dois anos, sem movimentação. Qual o saldo final?",
      "options": [
        "R$ 240",
        "R$ 220",
        "R$ 42",
        "R$ 242"
      ],
      "answer": 3,
      "why": [
        "Repetiu a parcela de 20, própria de juros simples.",
        "Considerou apenas o primeiro ano.",
        "Esse é o juro acumulado, sem o capital.",
        "Primeiro some 20. Depois calcule 10% de 220, que dá 22. O saldo é 242."
      ]
    },
    {
      "prompt": "Uma dívida de R$ 800 chegou a R$ 920 em três meses, em regime simples sem taxas extras. Qual a taxa mensal?",
      "options": [
        "15%",
        "5%",
        "40%",
        "1%"
      ],
      "answer": 1,
      "why": [
        "Essa taxa representa os três meses juntos.",
        "Os 120 reais a mais correspondem a 40 por mês. Divida 40 por 800 para obter 0,05, ou 5%.",
        "Os 40 são reais por mês, não uma porcentagem.",
        "Apenas 8 reais seriam acrescentados a cada mês."
      ]
    }
  ]
},
 "D13.M01":{
  "id": "D13.M01",
  "topic": "D13.M01.T01",
  "title": "Escolhas em etapas e ordem",
  "concept": "Multiplique as opções de etapas sucessivas. Se a posição não distinguir os selecionados, verifique quantas vezes cada grupo foi contado.",
  "steps": [
    "Pergunte se trocar duas pessoas altera o resultado.",
    "Conte escolhas possíveis após cada decisão.",
    "Para pares sem funções diferentes, divida por dois as ordens duplicadas."
  ],
  "example": "Com Eva, Bia e Rui, há seis formas de escolher titular e suplente. Para uma dupla sem cargos há três, pois Eva com Bia equivale a Bia com Eva.",
  "trap": "Dividir por dois indiscriminadamente apaga escolhas válidas quando as funções diferem.",
  "tip": "Teste o par nos dois sentidos. Use esse atalho para duas pessoas distintas.",
  "questions": [
    {
      "prompt": "Quatro pessoas concorrem a duas vagas idênticas de representante. Quantas duplas distintas podem ser formadas?",
      "options": [
        "12",
        "16",
        "6",
        "4"
      ],
      "answer": 2,
      "why": [
        "Contou cada par nas duas ordens.",
        "Permitiu que a mesma pessoa ocupasse as duas vagas.",
        "Há 4 × 3 = 12 ordens. Cada dupla aparece duas vezes. Divida por 2.",
        "Contou apenas a primeira escolha."
      ]
    },
    {
      "prompt": "Uma placa tem duas letras diferentes escolhidas entre P, Q, R, S e T. A primeira deve ser P ou Q. Quantas placas são possíveis?",
      "options": [
        "4",
        "10",
        "8",
        "20"
      ],
      "answer": 2,
      "why": [
        "Considerou uma única letra inicial.",
        "A segunda letra não pode repetir a primeira.",
        "São duas escolhas iniciais e quatro letras restantes em cada caso. A ordem distingue as placas.",
        "Desconsidera a restrição da primeira letra."
      ]
    }
  ]
},
 "D14.M02":{
  "id": "D14.M02",
  "topic": "D14.M02.T03",
  "title": "Conferir a escala antes de comparar barras",
  "concept": "O comprimento de uma barra representa quantidade. Quando o eixo começa acima de zero, a razão entre comprimentos pode ampliar uma diferença pequena.",
  "steps": [
    "Localize o ponto de partida do eixo.",
    "Leia os números reais nas extremidades.",
    "Compare os valores, usando a base correta para a variação relativa."
  ],
  "example": "Barras de 51 e 52 em eixo iniciado em 50 têm comprimentos 1 e 2. A segunda quantidade cresceu apenas 1 em 51, perto de 2%.",
  "trap": "Dobrar a altura visível em um eixo cortado não prova que o valor dobrou.",
  "tip": "Recrie as barras a partir do zero se a tarefa compara magnitudes por comprimento.",
  "questions": [
    {
      "prompt": "Um gráfico mostra 95 e 100 atendimentos com barras a partir de 90. Qual o aumento absoluto?",
      "options": [
        "10 atendimentos",
        "5 atendimentos",
        "90 atendimentos",
        "100 atendimentos"
      ],
      "answer": 1,
      "why": [
        "É a altura visível da segunda barra.",
        "Calcule 100 menos 95. O recorte não altera os valores.",
        "É o começo do eixo.",
        "É o total final."
      ]
    },
    {
      "prompt": "Duas barras igualmente altas ocupam painéis distintos. Uma escala vai de 0 a 40 e a outra de 0 a 80. Ambas chegam à metade. Qual comparação é correta?",
      "options": [
        "As quantidades coincidem.",
        "A primeira representa o dobro.",
        "A diferença é 40.",
        "A segunda representa o dobro da primeira."
      ],
      "answer": 3,
      "why": [
        "As escalas diferem apesar da mesma altura.",
        "A relação entre os valores foi invertida.",
        "Essa é a diferença entre máximos, não entre metades.",
        "As metades são 20 e 40, respectivamente."
      ]
    }
  ]
},
 "D15.M01":{
  "id": "D15.M01",
  "topic": "D15.M01.T01",
  "title": "Quem teve oportunidade de entrar na amostra",
  "concept": "A população é o conjunto sobre o qual se quer concluir. Uma amostra pode excluir sistematicamente parte dele, gerando viés de cobertura.",
  "steps": [
    "Nomeie o grupo que a conclusão pretende representar.",
    "Descreva quem podia ser selecionado.",
    "Procure diferenças entre os dois conjuntos."
  ],
  "example": "Uma enquete enviada apenas a assinantes de um boletim eletrônico não cobre moradores sem assinatura. Mil respostas adicionais do boletim deixam essa lacuna intacta.",
  "trap": "Uma amostra grande pode medir com precisão o grupo errado.",
  "tip": "Complete “ninguém que ... podia participar”. Se essa exclusão atingir a população-alvo, investigue o viés.",
  "questions": [
    {
      "prompt": "Para estudar todos os passageiros, entrevistam-se apenas usuários do primeiro ônibus da manhã. Qual o risco direto?",
      "options": [
        "Duplicar todos os registros",
        "Excluir quem viaja só em outros horários",
        "Realizar um censo completo",
        "Obter necessariamente respostas falsas"
      ],
      "answer": 1,
      "why": [
        "O enunciado não informa entrevistas repetidas.",
        "O desenho não dá oportunidade aos demais horários.",
        "Passageiros de outros turnos ficaram de fora.",
        "Exclusão de grupos não prova falsidade das respostas."
      ]
    },
    {
      "prompt": "Uma escola quer sortear alunos garantindo participação de todos os turnos. Qual desenho atende melhor?",
      "options": [
        "Separar por turno e sortear estudantes dentro de cada um",
        "Escolher um turno por sorteio e ouvir todos nele",
        "Convidar os primeiros a chegar",
        "Sortear três alunos de uma lista única sem restrição"
      ],
      "answer": 0,
      "why": [
        "A amostra estratificada inclui cada turno por construção.",
        "Só o turno escolhido participaria.",
        "A chegada pode concentrar o grupo em um horário.",
        "O acaso pode selecionar todos do mesmo turno."
      ]
    }
  ]
},
 "D16.M02":{
  "id": "D16.M02",
  "topic": "D16.M02.T01",
  "title": "Pontos percentuais e variação relativa",
  "concept": "Para comparar duas taxas, a diferença direta usa pontos percentuais. O crescimento relativo divide essa diferença pela taxa inicial.",
  "steps": [
    "Anote as taxas na mesma escala.",
    "Subtraia a inicial da final.",
    "Se pedirem mudança relativa, divida pela inicial e multiplique por 100."
  ],
  "example": "Passar de 40% a 50% acrescenta 10 pontos percentuais. Em relação aos 40 iniciais, o ganho é de 10 ÷ 40 = 25%.",
  "trap": "Se a taxa inicial for zero, a variação relativa pela fórmula usual fica indefinida.",
  "tip": "Procure a expressão “em relação ao início” para decidir se precisa de divisão.",
  "questions": [
    {
      "prompt": "A participação subiu de 30% para 36%. Qual foi o crescimento relativo?",
      "options": [
        "6%",
        "16,67%",
        "20%",
        "36%"
      ],
      "answer": 2,
      "why": [
        "A diferença direta é de 6 pontos percentuais.",
        "Essa aproximação usa 36 como denominador.",
        "O aumento de 6 pontos equivale a 6 ÷ 30 = 0,20.",
        "Essa é a taxa final."
      ]
    },
    {
      "prompt": "Uma taxa caiu quatro pontos percentuais e terminou em 12%. Qual era o valor inicial?",
      "options": [
        "8%",
        "12,5%",
        "48%",
        "16%"
      ],
      "answer": 3,
      "why": [
        "Subtraiu novamente os pontos já perdidos.",
        "Esse resultado desfaz uma queda relativa de 4%.",
        "Multiplicar as duas medidas não reconstitui a taxa.",
        "Para desfazer a queda, some 4 pontos aos 12 finais."
      ]
    }
  ]
},
 "D17.M01":{
  "id": "D17.M01",
  "topic": "D17.M01.T01",
  "title": "Separar o que se muda do que se mede",
  "concept": "Uma hipótese é uma explicação que pode ser confrontada com observações. Em um teste controlado, varia-se um fator e observa-se uma resposta, mantendo comparáveis as demais condições.",
  "steps": [
    "Identifique qual fator o pesquisador escolhe modificar.",
    "Nomeie o resultado que será medido e sua unidade.",
    "Verifique se outro fator mudou junto e poderia explicar a diferença."
  ],
  "example": "Para comparar dois isolantes, use recipientes iguais com água à mesma temperatura inicial e registre a temperatura após dez minutos. O isolante é o fator alterado. A temperatura final é a resposta.",
  "trap": "Repetir uma comparação que muda dois fatores ao mesmo tempo não separa seus efeitos.",
  "tip": "Pergunte “o que ajustei?” e depois “o que registrei?”. Em estudos só observacionais, o pesquisador pode não ajustar nada.",
  "questions": [
    {
      "prompt": "Objetos de mesma massa deslizam sobre três superfícies. A equipe altera o revestimento e mede a distância até cada objeto parar. Qual é a variável de resposta?",
      "options": [
        "Massa do objeto",
        "Revestimento",
        "Distância percorrida",
        "Número de superfícies"
      ],
      "answer": 2,
      "why": [
        "O teste manteve a massa constante.",
        "Foi o fator escolhido para variar.",
        "É o resultado medido após variar a superfície.",
        "Descreve o desenho do teste."
      ]
    },
    {
      "prompt": "Para testar se a cor do papel afeta o aquecimento, usaram papel branco à sombra e preto ao sol. Qual mudança melhora a comparação?",
      "options": [
        "Expor os dois papéis à mesma iluminação",
        "Usar apenas papel preto",
        "Medir várias vezes sem alterar as posições",
        "Mudar a espessura de um dos papéis"
      ],
      "answer": 0,
      "why": [
        "Reduz uma explicação concorrente e mantém o contraste de cores.",
        "Elimina a comparação de cores.",
        "A diferença de iluminação persistiria.",
        "Acrescenta outro fator que pode afetar o resultado."
      ]
    }
  ]
},
 "D18.M02":{
  "id": "D18.M02",
  "topic": "D18.M02.T01",
  "title": "Caminho percorrido e mudança de posição",
  "concept": "A distância percorrida soma os trechos. O deslocamento em uma reta é a posição final menos a inicial. Ele guarda o sentido pelo sinal escolhido para o eixo.",
  "steps": [
    "Escolha um sentido positivo.",
    "Anote o início e o fim na mesma unidade.",
    "Some comprimentos para o caminho ou subtraia posições para o deslocamento."
  ],
  "example": "Partir do metro 3, ir ao 9 e voltar ao 5 resulta em 6 + 4 = 10 metros de percurso. O deslocamento é 5 − 3 = 2 metros.",
  "trap": "A distância nunca fica negativa. O deslocamento pode ficar negativo ou ser zero mesmo com movimento.",
  "tip": "Para o deslocamento, tire uma foto da posição inicial e outra da final. Para o percurso, acompanhe toda a viagem.",
  "questions": [
    {
      "prompt": "Uma pessoa caminha 60 metros para leste e 15 para oeste. Adote leste positivo. Qual o deslocamento?",
      "options": [
        "75 m",
        "−45 m",
        "+60 m",
        "+45 m"
      ],
      "answer": 3,
      "why": [
        "É a soma dos comprimentos dos trechos.",
        "O sinal indicaria resultado para oeste.",
        "Desconsidera o retorno.",
        "O retorno diminui a coordenada em 15 metros. Faça 60 − 15."
      ]
    },
    {
      "prompt": "Em 12 minutos, uma corredora completa uma volta de 600 metros e retorna ao ponto de saída. Qual a velocidade vetorial média?",
      "options": [
        "50 m/min para norte",
        "600 m/min para sul",
        "Vetor nulo",
        "12 m/min para leste"
      ],
      "answer": 2,
      "why": [
        "50 é a rapidez média, sem direção resultante.",
        "O percurso não foi cumprido em um minuto.",
        "A posição final coincide com a inicial. Dividir o deslocamento nulo pelo tempo mantém zero.",
        "O número 12 expressa o tempo e não uma velocidade."
      ]
    }
  ]
},
 "D19.M01":{
  "id": "D19.M01",
  "topic": "D19.M01.T01",
  "title": "Componentes e fases de uma mistura",
  "concept": "Componente é uma substância presente no sistema. Fase é uma porção de propriedades uniformes, distinguível das outras. Um material pode ter mais de uma fase mesmo com um só componente.",
  "steps": [
    "Liste as substâncias pela composição.",
    "Identifique porções fisicamente diferentes.",
    "Conte fases e componentes em colunas separadas."
  ],
  "example": "Um copo com água pura líquida e gelo puro tem um componente, a água. Há duas fases, sólida e líquida, mesmo com muitos cubos.",
  "trap": "Dissolver sal não apaga sua presença. A solução pode ter uma única fase com dois componentes.",
  "tip": "Pergunte “do que é feito?” antes de “quantas partes uniformes há?”. Considere a escala de observação indicada.",
  "questions": [
    {
      "prompt": "Em água pura, uma pequena quantidade de sal puro se dissolve por completo. Desconsidere o ar. Qual a composição do sistema?",
      "options": [
        "Um componente e uma fase",
        "Dois componentes e uma fase",
        "Dois componentes e duas fases",
        "Um componente e duas fases"
      ],
      "answer": 1,
      "why": [
        "A transparência não elimina o sal.",
        "Água e sal permanecem presentes na mesma solução homogênea.",
        "Não sobrou sólido nem outra camada.",
        "Não houve separação da água em diferentes estados."
      ]
    },
    {
      "prompt": "Uma amostra tem água líquida pura e três pedaços de gelo puro. Depois do derretimento total, sem evaporação, o que mudou?",
      "options": [
        "As fases passaram de duas para uma.",
        "Os componentes passaram de quatro para um.",
        "Surgiu um componente químico novo.",
        "A quantidade de fases continuou igual."
      ],
      "answer": 0,
      "why": [
        "O estado sólido desapareceu. Toda a água está líquida.",
        "Cada pedaço de gelo era a mesma substância.",
        "A fusão muda o estado físico.",
        "A fase sólida já não existe."
      ]
    }
  ]
},
 "D20.M01":{
  "id": "D20.M01",
  "topic": "D20.M01.T01",
  "title": "A membrana como limite seletivo",
  "concept": "A membrana delimita a célula e regula as trocas. Na difusão simples, partículas capazes de atravessá-la apresentam fluxo líquido da região mais concentrada para a menos concentrada, sem gasto direto de energia celular.",
  "steps": [
    "Compare a concentração da mesma substância nos dois lados.",
    "Verifique se ela atravessa a membrana.",
    "Diferencie a movimentação de cada partícula do saldo entre as direções."
  ],
  "example": "Se um gás permeável está mais concentrado fora de uma célula, o saldo inicial favorece a entrada. Em equilíbrio, partículas podem cruzar nos dois sentidos sem saldo.",
  "trap": "Mais partículas em uma região não garantem maior concentração se os volumes forem diferentes.",
  "tip": "Compare a quantidade por unidade de volume. Para partículas carregadas, diferenças elétricas também podem importar.",
  "questions": [
    {
      "prompt": "Uma membrana permite difusão simples do gás X. Há mais X por litro dentro da célula do que fora. Qual o sentido do fluxo líquido inicial?",
      "options": [
        "Do exterior para o interior",
        "Apenas para o núcleo",
        "Não há fluxo líquido",
        "Do interior para o exterior"
      ],
      "answer": 3,
      "why": [
        "Essa seria a direção oposta ao gradiente informado.",
        "O enunciado trata do limite externo da célula.",
        "As concentrações diferem e o gás pode atravessar.",
        "A concentração interna maior favorece a saída líquida."
      ]
    },
    {
      "prompt": "Dois compartimentos em equilíbrio trocam moléculas neutras pela membrana. Um marcador mostra passagens nos dois sentidos. Como interpretar?",
      "options": [
        "Toda difusão cessou.",
        "Existe necessariamente uma bomba ativa.",
        "As travessias podem se compensar em média.",
        "A membrana é impermeável às moléculas."
      ],
      "answer": 2,
      "why": [
        "O marcador mostra que ainda há movimento.",
        "Travessias nos dois sentidos podem ocorrer passivamente.",
        "O equilíbrio dinâmico permite movimento com fluxo líquido nulo.",
        "Isso impediria as passagens observadas."
      ]
    }
  ]
},
 "D21.M01":{
  "id": "D21.M01",
  "topic": "D21.M01.T01",
  "title": "Ler uma cadeia alimentar",
  "concept": "Em uma cadeia alimentar, as setas costumam indicar o caminho da matéria e da energia do alimento para quem o consome. O nível trófico indica a posição nessa sequência.",
  "steps": [
    "Confira o significado da seta na legenda.",
    "Comece pelo produtor que forma matéria orgânica.",
    "Conte as transferências até o organismo pedido."
  ],
  "example": "O capim alimenta um gafanhoto e este alimenta um pássaro. O capim é produtor, o gafanhoto é consumidor primário e o pássaro é secundário nessa cadeia.",
  "trap": "Um organismo onívoro pode ocupar posições diferentes conforme a rota escolhida na teia.",
  "tip": "Leia a seta como “serve de alimento a” quando a legenda representar fluxo de energia.",
  "questions": [
    {
      "prompt": "Algas alimentam pequenos crustáceos. Estes são comidos por sardinhas. Nessa cadeia, qual o papel das sardinhas?",
      "options": [
        "Produtoras",
        "Consumidoras primárias",
        "Decompositoras",
        "Consumidoras secundárias"
      ],
      "answer": 3,
      "why": [
        "As algas exercem esse papel na cadeia.",
        "Esse nível pertence aos crustáceos.",
        "O caso mostra consumo de presas.",
        "As sardinhas comem os consumidores primários que se alimentam das algas."
      ]
    },
    {
      "prompt": "Um animal ingere frutos diretamente de uma árvore e também insetos que comem as folhas dessa árvore. Em qual rota ocupa o nível de consumidor primário?",
      "options": [
        "Ao ingerir os insetos",
        "Ao ingerir os frutos",
        "Em ambas as rotas",
        "Em nenhuma das rotas"
      ],
      "answer": 1,
      "why": [
        "Entre a planta e esse animal existe um consumidor anterior.",
        "A matéria vegetal vem diretamente do produtor.",
        "A rota dos insetos tem uma transferência a mais.",
        "A alimentação direta de frutos permite essa posição."
      ]
    }
  ]
},
 "D22.M01":{
  "id": "D22.M01",
  "topic": "D22.M01.T01",
  "title": "Condições de vida e saúde coletiva",
  "concept": "O art. 3º da Lei 8.080/1990 relaciona a saúde às condições de vida. Moradia, saneamento, alimentação, trabalho e transporte são exemplos de fatores que podem influenciar oportunidades e exposições.",
  "steps": [
    "Identifique uma condição compartilhada pela comunidade.",
    "Descreva como ela pode facilitar ou dificultar o acesso a um recurso.",
    "Separe uma explicação plausível de uma relação causal já demonstrada."
  ],
  "example": "Se os ônibus do bairro param antes do início de uma atividade comunitária, reduzir o intervalo ou adaptar o horário pode ampliar a participação. O transporte é uma condição coletiva relevante.",
  "trap": "Uma associação observada entre bairros não comprova o motivo de cada caso individual.",
  "tip": "Procure o caminho entre o ambiente e a oportunidade de cuidado. Evite responsabilizar a pessoa por uma barreira estrutural.",
  "questions": [
    {
      "prompt": "Famílias têm dificuldade de chegar a um serviço porque a linha de ônibus foi extinta. Qual determinante está diretamente descrito?",
      "options": [
        "Transporte",
        "Alimentação",
        "Renda",
        "Escolaridade"
      ],
      "answer": 0,
      "why": [
        "A perda de conexão física dificulta a chegada ao serviço.",
        "Não há informação sobre acesso a alimentos.",
        "O enunciado aponta a linha retirada, sem informar rendimentos.",
        "A barreira indicada não é educacional."
      ]
    },
    {
      "prompt": "Um relatório mostra associação entre moradias precárias e pior indicador de saúde. Qual interpretação é metodologicamente cuidadosa?",
      "options": [
        "Atribuir cada caso exclusivamente à moradia",
        "Descartar a moradia por ser externa ao serviço de saúde",
        "Investigar as condições de moradia e outros possíveis fatores",
        "Concluir que todos os moradores apresentam o mesmo quadro"
      ],
      "answer": 2,
      "why": [
        "A comparação coletiva não demonstra causa individual única.",
        "A legislação reconhece a moradia entre os determinantes.",
        "A associação orienta a investigação e permite avaliar fatores concorrentes.",
        "O indicador agregado pode esconder diferenças individuais."
      ]
    }
  ],
  "sources": [
    "https://www.planalto.gov.br/ccivil_03/leis/l8080.htm"
  ]
},
 "D23.M04":{
  "id": "D23.M04",
  "topic": "D23.M04.T01",
  "title": "Industrialização e organização do trabalho",
  "concept": "Na indústria têxtil britânica, parte da produção em oficinas familiares deu lugar a fábricas com máquinas e horários comuns. A mudança envolveu tecnologia, lugar de trabalho e controle do ritmo.",
  "steps": [
    "Identifique onde o trabalho acontece.",
    "Observe quem estabelece a sequência e o horário.",
    "Distinga uma mudança localizada de uma afirmação sobre a sociedade inteira."
  ],
  "example": "Uma fiandeira que produzia em casa passa a acompanhar o ritmo de várias máquinas no mesmo galpão. O exemplo ilustra a concentração da produção e a disciplina fabril.",
  "trap": "A existência de fábricas não significa que as oficinas desapareceram de imediato.",
  "tip": "Compare as rotinas de duas pessoas do mesmo período. Novos e antigos modos de produção podem coexistir.",
  "questions": [
    {
      "prompt": "Uma antiga oficina passa a reunir máquinas em salão comum e marca o início do turno com uma sirene. Qual característica se destaca?",
      "options": [
        "Sincronização do trabalho fabril",
        "Autonomia plena do trabalho doméstico",
        "Retorno à subsistência agrícola",
        "Redução comprovada da jornada"
      ],
      "answer": 0,
      "why": [
        "A jornada coletiva segue um horário marcado para todos.",
        "A atividade está concentrada em um salão com turno definido.",
        "O texto descreve produção fabril.",
        "O início marcado não informa a duração."
      ]
    },
    {
      "prompt": "Um pesquisador encontra contratos de trabalho doméstico e registros de fábricas têxteis da mesma região e década. Qual conclusão os dados sustentam?",
      "options": [
        "Toda produção já estava mecanizada.",
        "A industrialização ainda não começara na região.",
        "Trabalhar em casa era mais rentável.",
        "Formas diferentes de produção coexistiram."
      ],
      "answer": 3,
      "why": [
        "Os contratos não demonstram o uso universal de máquinas.",
        "Há registros de fábricas.",
        "Não foram fornecidos rendimentos.",
        "Os documentos registram simultaneamente os dois arranjos."
      ]
    }
  ],
  "sources": [
    "https://www.parliament.uk/about/living-heritage/transformingsociety/tradeindustry/industrycommunity/overview/earlyindustry/"
  ]
},
 "D24.M02":{
  "id": "D24.M02",
  "topic": "D24.M02.T01",
  "title": "Ler a Constituição de 1824 em seu tempo",
  "concept": "O art. 10 da Constituição do Império reconhecia quatro poderes. Além de Legislativo, Executivo e Judicial, havia o Moderador, atribuído ao imperador pelo art. 98. É uma fonte histórica.",
  "steps": [
    "Localize o ano e o regime político.",
    "Identifique o poder mencionado e seu titular.",
    "Confira a atribuição no texto da época, evitando projetar o sistema atual."
  ],
  "example": "A nomeação de senadores na forma prevista no art. 101, I, aparecia como exercício do Poder Moderador. A participação do imperador também no Executivo não fundia as duas funções.",
  "trap": "O mesmo titular pode exercer competências ligadas a poderes distintos.",
  "tip": "Monte duas colunas, uma para a autoridade e outra para o fundamento do ato. Use a Constituição do período pedido.",
  "questions": [
    {
      "prompt": "Em uma exposição sobre 1824, aparecem etiquetas para Legislativo, Executivo e Judicial. Qual etiqueta completa o conjunto previsto no art. 10?",
      "options": [
        "Eleitoral",
        "Moderador",
        "Municipal",
        "Constituinte"
      ],
      "answer": 1,
      "why": [
        "Não era a quarta categoria do art. 10.",
        "O desenho imperial incluía um quarto poder com esse nome.",
        "É uma referência territorial, sem esse estatuto no artigo.",
        "Elaborar uma Constituição é outra questão."
      ]
    },
    {
      "prompt": "Um resumo afirma que o Poder Moderador era confiado ao Parlamento porque servia à harmonia política. Qual correção é necessária?",
      "options": [
        "A titularidade cabia a cada juiz.",
        "O cargo era exercido por eleição municipal.",
        "O poder só apareceu depois da República.",
        "A titularidade cabia ao imperador."
      ],
      "answer": 3,
      "why": [
        "O Poder Judicial era distinto do Moderador.",
        "A norma atribuía a função ao imperador.",
        "A fonte é imperial, de 1824.",
        "O art. 98 confiava essa prerrogativa ao imperador. A finalidade não identifica o Parlamento como titular."
      ]
    }
  ],
  "sources": [
    "https://www.planalto.gov.br/ccivil_03/constituicao/constituicao24.htm"
  ]
},
 "D25.M01":{
  "id": "D25.M01",
  "topic": "D25.M01.T01",
  "title": "Ler uma escala de mapa",
  "concept": "Uma escala de 1 para 50.000 indica que uma unidade no mapa representa 50.000 da mesma unidade no terreno. A primeira comparação exige unidades iguais.",
  "steps": [
    "Multiplique a medida do mapa pelo segundo termo da escala.",
    "Conserve a unidade usada na medição.",
    "Para passar de centímetros a quilômetros, divida por 100.000."
  ],
  "example": "Em escala 1 para 50.000, 4 cm correspondem a 200.000 cm. Como cada quilômetro tem 100.000 cm, isso representa 2 km.",
  "trap": "Não confunda a distância em linha reta com o comprimento de uma estrada sinuosa.",
  "tip": "Calcule primeiro o valor de 1 cm. Se a reprodução mudou de tamanho, a escala numérica original pode deixar de valer.",
  "questions": [
    {
      "prompt": "Dois postos estão separados por 6 cm em um mapa de escala 1 para 25.000. Qual é a distância em linha reta no terreno?",
      "options": [
        "15 km",
        "1,5 km",
        "0,25 km",
        "150 km"
      ],
      "answer": 1,
      "why": [
        "A conversão exige dividir por 100.000.",
        "Multiplique 6 por 25.000. Os 150.000 cm correspondem a 1,5 km.",
        "É a distância representada por apenas 1 cm.",
        "A multiplicação produziu centímetros."
      ]
    },
    {
      "prompt": "Uma avenida reta de 3 km ocupa 2 cm numa planta. Qual a escala numérica?",
      "options": [
        "1 para 300.000",
        "1 para 600.000",
        "1 para 1.500",
        "1 para 150.000"
      ],
      "answer": 3,
      "why": [
        "Esse é o comprimento em centímetros de toda a avenida.",
        "Para achar a medida unitária, divida por 2 em vez de multiplicar.",
        "Esses 1.500 são metros por centímetro. Falta uniformizar as unidades.",
        "Converta 3 km em 300.000 cm e divida por 2 para obter o valor de 1 cm."
      ]
    }
  ]
},
 "D26.M03":{
  "id": "D26.M03",
  "topic": "D26.M03.T01",
  "title": "Mudança de residência ou trajeto diário",
  "concept": "Ao estudar deslocamentos entre municípios, a referência é a residência habitual. A mudança dessa residência dentro do país caracteriza migração interna. Viajar para trabalhar e voltar para casa é mobilidade pendular.",
  "steps": [
    "Marque a moradia antes e depois do evento.",
    "Localize trabalho ou estudo em separado.",
    "Compare as unidades territoriais na escala pedida."
  ],
  "example": "Alguém reside em Olinda e viaja regularmente a Recife para estudar. A viagem é pendular. Se passa a morar em Recife, ocorre mudança de município dentro de Pernambuco.",
  "trap": "Atravessar um limite estadual diariamente, por si só, não muda o local de residência.",
  "tip": "Pergunte onde a pessoa vive habitualmente. Não use apenas a extensão do percurso.",
  "questions": [
    {
      "prompt": "Uma pessoa mora em Niterói, trabalha no Rio de Janeiro e volta à noite para casa todos os dias úteis. Como classificar esse trajeto?",
      "options": [
        "Migração internacional",
        "Deslocamento pendular",
        "Mudança residencial definitiva",
        "Êxodo rural"
      ],
      "answer": 1,
      "why": [
        "Os dois municípios ficam no Brasil.",
        "O destino de trabalho difere da residência, preservada em Niterói.",
        "O retorno diário mantém a residência declarada.",
        "Não há relato de mudança do campo para a cidade."
      ]
    },
    {
      "prompt": "Uma família transfere sua residência de Goiânia para Anápolis, ambas em Goiás. Qual indicador registra a mudança diretamente?",
      "options": [
        "Migração intermunicipal no mesmo estado",
        "Imigração internacional",
        "Migração interestadual",
        "Viagem diária sem mudança de moradia"
      ],
      "answer": 0,
      "why": [
        "A residência mudou de município e permaneceu em Goiás.",
        "A origem também fica no Brasil.",
        "Não houve mudança de estado.",
        "O enunciado informa a transferência da residência."
      ]
    }
  ],
  "sources": [
    "https://biblioteca.ibge.gov.br/visualizacao/livros/liv99700.pdf"
  ]
},
 "D27.M03":{
  "id": "D27.M03",
  "topic": "D27.M03.T01",
  "title": "Comparar municípios de tamanhos diferentes",
  "concept": "Um total mostra a escala do serviço. Uma taxa por habitante ajuda a comparar sua frequência em populações diferentes. Informe o período e a população de referência.",
  "steps": [
    "Separe o número de ocorrências da população exposta.",
    "Divida as ocorrências pela população do mesmo território e período.",
    "Multiplique pela base escolhida, por exemplo mil habitantes."
  ],
  "example": "Em dados fictícios, 40 empréstimos para 2.000 moradores equivalem a 20 por mil. Se uma pessoa puder retirar vários livros, isso não significa 20 leitores distintos.",
  "trap": "Comparar registros anuais com um único mês sem ajuste distorce a leitura.",
  "tip": "Confira território, data e unidade antes de ordenar os municípios.",
  "questions": [
    {
      "prompt": "Uma cidade fictícia de 5.000 moradores registrou 150 solicitações no ano. Quantas solicitações por mil habitantes isso representa?",
      "options": [
        "3",
        "150",
        "30",
        "750"
      ],
      "answer": 2,
      "why": [
        "É o número por cem moradores.",
        "É o total municipal.",
        "Há cinco grupos de mil. Divida 150 por 5.",
        "Multiplicar por cinco inverte o ajuste."
      ]
    },
    {
      "prompt": "Em um ano, Alto teve 200 visitas para 10 mil moradores e Baixo, 90 para 3 mil. Onde houve mais visitas por habitante?",
      "options": [
        "Alto, com 200 por mil",
        "Alto, com 90 por mil",
        "Ambos, com 20 por mil",
        "Baixo, com 30 por mil"
      ],
      "answer": 3,
      "why": [
        "O total deve ser dividido pelos dez grupos de mil.",
        "Os 90 pertencem ao outro município.",
        "A taxa de Baixo supera a de Alto.",
        "Alto teve 200 ÷ 10 = 20 por mil. Baixo teve 90 ÷ 3 = 30 por mil."
      ]
    }
  ]
},
 "D28.M03":{
  "id": "D28.M03",
  "topic": "D28.M03.T01",
  "title": "Aprender normas na convivência",
  "concept": "Socialização é o processo de aprender valores, maneiras de agir e expectativas em interação com outras pessoas. Pode continuar na vida adulta, inclusive em novas ocupações.",
  "steps": [
    "Descreva a conduta observada.",
    "Identifique quem a ensina ou reforça.",
    "Procure se a regra está escrita ou se aparece nos hábitos do grupo."
  ],
  "example": "Uma nova colega observa que a equipe faz rodízio para anotar decisões. Ao assumir sua vez, incorpora uma norma informal de organização.",
  "trap": "A falta de regulamento escrito não implica ausência de expectativas coletivas.",
  "tip": "Pergunte como um recém-chegado descobriria a regra. A resposta pode revelar aprendizagem por observação.",
  "questions": [
    {
      "prompt": "Em uma associação, veteranos ensinam novos membros a pedir a palavra levantando um cartão. Qual processo se observa?",
      "options": [
        "Mobilidade geográfica",
        "Socialização",
        "Transmissão genética",
        "Isolamento social"
      ],
      "answer": 1,
      "why": [
        "Não houve mudança de território.",
        "A prática do grupo é ensinada aos recém-chegados.",
        "O comportamento é aprendido.",
        "A aprendizagem depende da interação."
      ]
    },
    {
      "prompt": "Qual evidência sugere uma norma informal na biblioteca do bairro?",
      "options": [
        "Leitores imitam colegas que recolocam as cadeiras sem regra escrita.",
        "Uma portaria interna fixa o horário de abertura da sala de estudo.",
        "O contrato de empréstimo define a multa cobrada por atraso.",
        "Uma parede separa dois ambientes."
      ],
      "answer": 0,
      "why": [
        "A regularidade é aprendida na convivência e não está codificada.",
        "A portaria formaliza a regra.",
        "A cláusula está escrita.",
        "A descrição física não mostra uma expectativa coletiva."
      ]
    }
  ]
},
 "D29.M07":{
  "id": "D29.M07",
  "topic": "D29.M07.T01",
  "title": "Datando uma notícia que voltou a circular",
  "concept": "Uma mesma notícia pode ter datas de acontecimento, publicação, atualização e compartilhamento. Para saber se uma medida é atual, recupere o contexto original e procure informação posterior.",
  "steps": [
    "Localize a primeira fonte identificável.",
    "Compare data e local do evento com a legenda atual.",
    "Busque atualização independente ou documento oficial referente à mesma situação."
  ],
  "example": "Uma foto de uma ponte interditada em abril reaparece em agosto. A imagem pode ser autêntica e a legenda atual, enganosa. Consulte a condição da ponte em agosto.",
  "trap": "Muitos sites repetirem um texto de uma só agência não cria confirmações independentes.",
  "tip": "Monte uma linha do tempo com os verbos “ocorreu”, “foi publicado” e “voltou a circular”.",
  "questions": [
    {
      "prompt": "Um aviso publicado no dia 8 relata uma reunião realizada no dia 5. Ele foi compartilhado no dia 12. Qual é a data do evento?",
      "options": [
        "Dia 8",
        "Dia 12",
        "Dia 5",
        "Não foi informada"
      ],
      "answer": 2,
      "why": [
        "É a publicação do aviso.",
        "É a nova circulação.",
        "O verbo “realizada” identifica quando houve a reunião.",
        "A frase informa a realização no dia 5."
      ]
    },
    {
      "prompt": "Quatro portais repetem a mesma nota sem investigação própria. O que acrescentaria evidência independente sobre a votação descrita?",
      "options": [
        "Somar os compartilhamentos de cada portal em uma semana",
        "Escolher o portal que tem mais anúncios comerciais",
        "Traduzir a nota e publicá-la de novo",
        "Conferir a ata assinada e o registro original da sessão"
      ],
      "answer": 3,
      "why": [
        "Popularidade não verifica a votação.",
        "Publicidade não comprova os fatos.",
        "A origem da informação permaneceria a mesma.",
        "Permite confrontar a narrativa com registros do evento."
      ]
    }
  ]
},
 "D30.M04":{
  "id": "D30.M04",
  "topic": "D30.M04.T01",
  "title": "Reconhecer a barreira e remover o obstáculo",
  "concept": "O art. 3º da Lei Brasileira de Inclusão distingue barreiras em diferentes ambientes. Uma atitude que restringe a participação difere de um obstáculo arquitetônico, ainda que ambos ocorram no mesmo prédio.",
  "steps": [
    "Identifique a tarefa que a pessoa tenta realizar.",
    "Localize o obstáculo concreto na interação ou no ambiente.",
    "Escolha uma mudança que permita participação autônoma."
  ],
  "example": "Uma recepção com entrada acessível pode continuar excludente se o atendente se recusa a falar com a própria pessoa. Dirigir a pergunta a ela respeita sua autonomia.",
  "trap": "É possível haver várias barreiras juntas. Classifique a indicada pelo enunciado.",
  "tip": "Substitua “quem tem dificuldade?” por “que obstáculo o serviço criou?”.",
  "questions": [
    {
      "prompt": "Uma repartição tem como única entrada uma escadaria inacessível a quem utiliza cadeira de rodas. Qual é a barreira na edificação?",
      "options": [
        "Atitudinal",
        "Tecnológica",
        "De transportes",
        "Arquitetônica"
      ],
      "answer": 3,
      "why": [
        "O relato descreve uma escada, sem apontar comportamento.",
        "Não há ferramenta digital ou equipamento em avaliação.",
        "A questão se refere à entrada do prédio.",
        "O impedimento integra o acesso físico ao edifício."
      ]
    },
    {
      "prompt": "Uma equipe presume, sem perguntar, que uma colega com deficiência não quer participar das reuniões. Qual mudança atua diretamente sobre a barreira?",
      "options": [
        "Incluir a colega na decisão e perguntar quais apoios prefere",
        "Pintar a sala de outra cor",
        "Escolher por ela um representante permanente",
        "Enviar convites apenas ao acompanhante"
      ],
      "answer": 0,
      "why": [
        "Corrige a exclusão baseada em suposição e respeita a escolha individual.",
        "Não muda a decisão de excluir.",
        "Mantém a substituição da vontade da colega.",
        "Ainda impede o contato direto."
      ]
    }
  ],
  "sources": [
    "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2015/lei/l13146.htm"
  ]
},
 "D31.M01":{
  "id": "D31.M01",
  "topic": "D31.M01.T01",
  "title": "Onde ficam os dados durante o uso",
  "concept": "A memória RAM comum mantém dados de trabalho enquanto recebe energia. A unidade de armazenamento persistente, como um SSD, mantém arquivos gravados após o desligamento.",
  "steps": [
    "Diferencie uma alteração recém-digitada da cópia já salva.",
    "Identifique o componente que guarda o arquivo entre sessões.",
    "Confira se há salvamento automático antes de prever perda de trabalho."
  ],
  "example": "Um texto de uma página foi salvo no SSD. A pessoa acrescenta um parágrafo e desliga sem salvar. Sem recuperação automática, a versão gravada contém só a primeira página.",
  "trap": "Mais RAM pode ajudar a manter programas abertos. Não cria, por si só, espaço para guardar mais fotos permanentemente.",
  "tip": "Teste mentalmente o desligamento completo. O que precisa sobreviver deve ter sido gravado em meio persistente.",
  "questions": [
    {
      "prompt": "Sem cópia na nuvem, em qual componente interno se espera encontrar uma planilha salva depois de desligar o computador?",
      "options": [
        "RAM comum",
        "Cache da CPU",
        "Registradores do processador",
        "SSD"
      ],
      "answer": 3,
      "why": [
        "É memória volátil de trabalho.",
        "Mantém temporariamente dados de acesso rápido.",
        "Participam do processamento imediato.",
        "É armazenamento persistente e pode conter o arquivo gravado."
      ]
    },
    {
      "prompt": "Há espaço livre no SSD, mas o sistema informa falta de memória de trabalho com muitos aplicativos em execução. Qual ação imediata atua sobre esse recurso?",
      "options": [
        "Trocar o teclado",
        "Salvar e fechar programas ociosos",
        "Ampliar a resolução do monitor",
        "Criar outra pasta de documentos no SSD"
      ],
      "answer": 1,
      "why": [
        "O dispositivo de entrada não fornece memória de trabalho.",
        "O encerramento libera parte da RAM usada pelos programas.",
        "Essa mudança não libera a RAM dos programas abertos.",
        "Organizar arquivos não encerra processos."
      ]
    }
  ],
  "sources": [
    "https://www.ibm.com/br-pt/think/topics/primary-storage"
  ]
},
 "D32.M03":{
  "id": "D32.M03",
  "topic": "D32.M03.T01",
  "title": "O que fica fixo ao copiar uma fórmula",
  "concept": "Em referências de planilha no formato A1, o cifrão fixa a coordenada que vem logo depois dele. As outras se deslocam quando a fórmula é copiada.",
  "steps": [
    "Calcule quantas linhas e colunas a cópia percorre.",
    "Ajuste somente coordenadas sem cifrão.",
    "Confira se a referência resultante ainda aponta para o dado desejado."
  ],
  "example": "Copiar =B2*$F$1 duas linhas para baixo produz =B4*$F$1. B2 acompanha a linha. A taxa guardada em F1 permanece fixa.",
  "trap": "Em $A3 só a coluna é fixa. Em A$3 só a linha é fixa.",
  "tip": "Leia o cifrão como “mantenha o próximo endereço”. Diferencie copiar uma fórmula de mover a própria célula.",
  "questions": [
    {
      "prompt": "No Excel com referências A1, a fórmula =$B3+C$2 é copiada uma coluna à direita e duas linhas abaixo. Qual fórmula resulta?",
      "options": [
        "=$B5+D$2",
        "=$B3+C$2",
        "=$C5+D$4",
        "=$B5+C$2"
      ],
      "answer": 0,
      "why": [
        "B permanece fixo. A linha 3 avança para 5, a coluna C passa a D e a linha 2 fica fixa.",
        "Também fixou as coordenadas relativas.",
        "Ignora a fixação de B e da linha 2.",
        "A coluna C deve acompanhar o deslocamento."
      ]
    },
    {
      "prompt": "Uma tabela traz preços na coluna B e taxas na linha 1. A partir de C2, copie a multiplicação para baixo e para a direita, variando a linha do preço e a coluna da taxa. Qual fórmula inicial serve?",
      "options": [
        "=B$2*$C1",
        "=$B2*C$1",
        "=$B$2*$C$1",
        "=B2*C1"
      ],
      "answer": 1,
      "why": [
        "Fixa justamente a linha e a coluna que deveriam variar.",
        "A coluna B guarda os preços e a linha 1 guarda as taxas. Só essas coordenadas permanecem fixas.",
        "Todas as cópias usariam o mesmo par de valores.",
        "Também mudariam a coluna dos preços e a linha das taxas."
      ]
    }
  ],
  "sources": [
    "https://support.microsoft.com/pt-br/excel/switch-between-relative-absolute-and-mixed-references"
  ]
},
 "D33.M01":{
  "id": "D33.M01",
  "topic": "D33.M01.T01",
  "title": "Visibilidade dos destinatários de e-mail",
  "concept": "Os campos Para e Cc ficam visíveis aos demais destinatários da mensagem. Cco envia cópia sem exibir o endereço oculto aos outros destinatários. A proteção se limita à distribuição dos endereços.",
  "steps": [
    "Defina quem precisa agir e quem só precisa acompanhar.",
    "Veja se os destinatários podem conhecer os demais endereços.",
    "Confira também se o corpo ou o anexo expõe esses dados."
  ],
  "example": "Para enviar um convite a famílias sem divulgar a lista, o remetente pode usar seu endereço institucional em Para e distribuir os demais em Cco. Uma lista colada no texto anularia esse cuidado.",
  "trap": "Cco não impede que uma pessoa responda publicamente ou encaminhe o conteúdo.",
  "tip": "Leia a mensagem como se você fosse um destinatário. Observe cabeçalho, texto e anexos.",
  "questions": [
    {
      "prompt": "Uma escola enviará a mesma circular a responsáveis que não devem receber os endereços dos outros. Em qual campo incluir a lista de responsáveis?",
      "options": [
        "Cco",
        "Cc",
        "Para",
        "Assunto"
      ],
      "answer": 0,
      "why": [
        "A cópia oculta não deixa a lista visível aos demais destinatários.",
        "Essa cópia permite ver os endereços.",
        "Os endereços principais ficam expostos aos demais.",
        "Além de visível, o campo não distribui a mensagem."
      ]
    },
    {
      "prompt": "Uma pessoa recebeu convite em Cco e deseja manter sua participação discreta. Que ação oferece risco direto de revelar seu endereço aos participantes visíveis?",
      "options": [
        "Responder a todos",
        "Arquivar a mensagem localmente",
        "Marcar como favorita",
        "Mover para uma pasta pessoal"
      ],
      "answer": 0,
      "why": [
        "A nova mensagem identifica quem respondeu e pode alcançar os destinatários visíveis.",
        "A organização local não comunica a identidade ao grupo.",
        "A marcação não cria uma resposta pública.",
        "O movimento não envia mensagem aos participantes."
      ]
    }
  ],
  "sources": [
    "https://support.microsoft.com/pt-br/outlook/mail/show-hide-and-view-the-bcc-blind-carbon-copy-field-in-outlook-for-windows"
  ]
},
 "D34.M01":{
  "id": "D34.M01",
  "topic": "D34.M01.T01",
  "title": "Endereço de rede e tradução de nomes",
  "concept": "O DHCP pode fornecer parâmetros de rede a um dispositivo, como endereço IP e servidor de nomes. O DNS permite obter, entre outros dados, o endereço associado a um nome.",
  "steps": [
    "Pergunte se o computador está recebendo configuração ou consultando um nome.",
    "Identifique o resultado esperado da operação.",
    "Separe a hipótese de falha da confirmação por teste."
  ],
  "example": "Ao entrar na rede, uma estação recebe automaticamente o IP. Depois, o navegador consulta o nome do portal. São tarefas distintas, mesmo se o mesmo equipamento hospedar os dois serviços.",
  "trap": "Receber um endereço não garante acesso à internet nem funcionamento da resolução de nomes.",
  "tip": "Lembre que o DHCP pode informar onde está o DNS. Uma atividade configura a outra.",
  "questions": [
    {
      "prompt": "A equipe pretende distribuir automaticamente endereço IPv4, máscara e gateway às novas estações. Qual serviço atende diretamente a essa tarefa?",
      "options": [
        "DNS",
        "HTTP",
        "DHCP",
        "SMTP"
      ],
      "answer": 2,
      "why": [
        "Sua atividade típica é resolver nomes.",
        "Transporta requisições e respostas da web.",
        "O serviço distribui parâmetros de configuração de rede.",
        "Participa do envio de mensagens de correio."
      ]
    },
    {
      "prompt": "Um servidor interno responde pelo IP, mas a consulta do nome correspondente retorna erro de resolução. Que serviço verificar primeiro?",
      "options": [
        "Impressão",
        "Correio eletrônico",
        "Sincronização de relógio como única causa",
        "DNS"
      ],
      "answer": 3,
      "why": [
        "A consulta de nomes não depende da fila de impressão.",
        "O sintoma não envolve envio de mensagens.",
        "Os dados não sustentam essa conclusão exclusiva.",
        "A falha relatada ocorre ao consultar a associação entre nome e endereço."
      ]
    }
  ],
  "sources": [
    "https://learn.microsoft.com/en-us/windows-server/troubleshoot/dynamic-host-configuration-protocol-basics"
  ]
},
 "D35.M01":{
  "id": "D35.M01",
  "topic": "D35.M01.T01",
  "title": "Separar acesso, alteração e interrupção",
  "concept": "Confidencialidade restringe a leitura a pessoas autorizadas. Integridade protege contra mudanças indevidas. Disponibilidade permite usar o serviço quando necessário.",
  "steps": [
    "Localize o ativo afetado, como arquivo ou portal.",
    "Identifique se ocorreu leitura, mudança ou interrupção.",
    "Confira se mais de uma propriedade foi atingida e siga o recorte do comando."
  ],
  "example": "Um boletim público que exibe notas alteradas continua acessível. A falha demonstrada é de integridade, ainda que não haja divulgação de conteúdo sigiloso.",
  "trap": "Restaurar o acesso após um incidente não garante que os dados restaurados estejam corretos.",
  "tip": "Pergunte em ordem “quem viu?”, “o que mudou?” e “quem conseguiu usar?”.",
  "questions": [
    {
      "prompt": "Uma planilha restrita foi lida por pessoa sem autorização. Os dados permaneceram intactos e o serviço continuou funcionando. Qual propriedade foi diretamente violada?",
      "options": [
        "Integridade",
        "Disponibilidade",
        "Confidencialidade",
        "Pontualidade de entrega"
      ],
      "answer": 2,
      "why": [
        "O enunciado preserva os valores registrados.",
        "O serviço permaneceu em funcionamento.",
        "A leitura indevida expôs informação restrita.",
        "Não há prazo em avaliação."
      ]
    },
    {
      "prompt": "Um portal voltou a funcionar depois de uma pane. Qual evidência adicional permite avaliar a integridade dos valores recuperados?",
      "options": [
        "Conferir registros com uma fonte confiável da mesma data",
        "O botão de entrada reapareceu",
        "A tela abriu rapidamente",
        "A equipe estendeu o horário de suporte após a pane"
      ],
      "answer": 0,
      "why": [
        "A conferência permite localizar alterações ou perdas nos campos restaurados.",
        "Indica acesso à interface, sem conferir os dados.",
        "Mede tempo de resposta.",
        "Muda o atendimento, sem validar os registros."
      ]
    }
  ],
  "sources": [
    "https://csrc.nist.gov/glossary/term/CIA"
  ]
},
 "D36.M01":{
  "id": "D36.M01",
  "topic": "D36.M01.T01",
  "title": "Relacionar tabelas sem depender de nomes",
  "concept": "A chave primária identifica cada linha de uma tabela por valores únicos e não nulos. A chave estrangeira referencia uma chave elegível em outra tabela ou na mesma e ajuda a preservar os vínculos.",
  "steps": [
    "Defina o que uma linha representa.",
    "Escolha um identificador único para ela.",
    "Leve a referência para a tabela que precisa apontar para esse registro."
  ],
  "example": "Na tabela de pessoas, o código 18 identifica Lia. Na tabela de pedidos, vários pedidos podem ter 18 no campo de pessoa. O pedido tem seu próprio código único.",
  "trap": "O mesmo nome pode designar pessoas diferentes. Uma referência repetida nos pedidos não é necessariamente duplicação de pedido.",
  "tip": "Teste um cliente com três pedidos. O identificador do cliente se repete nos pedidos, o de cada pedido distingue os três.",
  "questions": [
    {
      "prompt": "Uma escola tem dois alunos chamados João Lima. Qual campo é mais adequado como chave primária da tabela de alunos?",
      "options": [
        "Nome completo conforme documento",
        "Matrícula única e obrigatória",
        "Turma",
        "Ano de ingresso na instituição"
      ],
      "answer": 1,
      "why": [
        "O caso já mostra homônimos.",
        "A identificação é exclusiva e não admite ausência.",
        "Vários alunos frequentam a mesma turma.",
        "Vários registros podem compartilhar o ano."
      ]
    },
    {
      "prompt": "Uma tabela de empréstimos possui código próprio e uma referência obrigatória a leitores cadastrados, com chave estrangeira ativa. Qual inserção deve falhar por essa restrição?",
      "options": [
        "Outro empréstimo para o mesmo leitor cadastrado",
        "Empréstimo com novo código próprio e leitor válido",
        "Empréstimo para código de leitor inexistente",
        "Dois leitores diferentes retirando livros no mesmo dia"
      ],
      "answer": 2,
      "why": [
        "Repetir uma referência válida é permitido pela chave estrangeira.",
        "Há correspondência com o leitor.",
        "O código não encontra linha correspondente na tabela referenciada.",
        "A referência não exige datas diferentes."
      ]
    }
  ],
  "sources": [
    "https://www.postgresql.org/docs/current/ddl-constraints.html"
  ]
},
 "D37.M01":{
  "id": "D37.M01",
  "topic": "D37.M01.T01",
  "title": "Como conferir a votação de uma emenda",
  "concept": "Na reforma da Constituição brasileira, o art. 60, § 2º, exige dois turnos de votação em cada Casa. Em cada turno, são necessários ao menos três quintos dos membros da Casa. Esse é um requisito formal, ligado ao procedimento.",
  "steps": [
    "Separe os resultados de Câmara e Senado.",
    "Dentro de cada Casa, confira os dois turnos.",
    "Multiplique o número de membros por três e divida por cinco. Se houver fração, alcance o próximo número inteiro."
  ],
  "example": "Em uma simulação com 81 membros, calcule 81 × 3 ÷ 5 = 48,6. Como votos são inteiros, 48 ficam abaixo do mínimo e 49 atendem ao requisito em um turno.",
  "trap": "Não se somam votos de turnos diferentes. O denominador é o número de membros, não apenas os presentes.",
  "tip": "Desenhe quatro espaços, dois por Casa. Cada espaço precisa alcançar seu próprio mínimo. Isso não resolve questões sobre limites materiais ou iniciativa.",
  "questions": [
    {
      "prompt": "Uma proposta idêntica recebeu votos favoráveis de pelo menos três quintos dos membros da Câmara em dois turnos e do Senado em um turno. Quanto à votação, o que ainda falta?",
      "options": [
        "Um terceiro turno na Câmara",
        "Um segundo turno no Senado com a fração exigida",
        "Apenas somar os votos das duas Casas",
        "Aprovação conjunta por maioria simples"
      ],
      "answer": 1,
      "why": [
        "A Câmara já cumpriu seus dois turnos.",
        "A exigência de dois turnos vale em cada Casa, independentemente dos resultados anteriores.",
        "O quórum é aferido separadamente.",
        "O procedimento de emenda exige uma votação qualificada em cada Casa."
      ]
    },
    {
      "prompt": "Em uma simulação do art. 60 com uma Casa de 100 membros e 80 presentes, houve 55 votos favoráveis no turno. Qual avaliação procede?",
      "options": [
        "O mínimo era 48 votos.",
        "Faltaram cinco votos.",
        "A maioria dos presentes basta.",
        "O mínimo era 67 votos."
      ],
      "answer": 1,
      "why": [
        "Esse cálculo usa apenas os 80 presentes.",
        "Três quintos de 100 são 60. Os 55 favoráveis ficam cinco abaixo.",
        "A Constituição exige uma fração do total de membros.",
        "Esse seria o cálculo arredondado de dois terços, outra fração."
      ]
    }
  ],
  "sources": [
    "https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm",
    "https://www2.camara.leg.br/legin/fed/consti/1988/constituicao-1988-5-outubro-1988-322142-normaatualizada-pl.html"
  ]
},
 "D38.M03":{
  "id": "D38.M03",
  "topic": "D38.M03.T01",
  "title": "Quem pode exercer uma atribuição",
  "concept": "No processo administrativo federal, competência é a atribuição conferida pela norma. Pela Lei 9.784/1999, arts. 11 a 14, o titular não renuncia à competência. Uma delegação válida permite o exercício de parte dela por outro órgão ou titular, dentro dos limites definidos.",
  "steps": [
    "Identifique a atribuição original e o ato que se deseja delegar.",
    "Verifique impedimentos. Atos normativos, decisão de recursos administrativos e matérias exclusivas não admitem delegação nesse regime.",
    "Confira publicação, duração, poderes e limites do ato de delegação."
  ],
  "example": "Uma unidade pode delegar parte de tarefas decisórias rotineiras por motivo técnico, sem impedimento legal e cumpridos os requisitos. Não pode incluir no mesmo ato o julgamento dos recursos administrativos.",
  "trap": "A falta de subordinação hierárquica, por si só, não proíbe delegação nos termos do art. 12. A existência de hierarquia também não supera uma vedação expressa.",
  "tip": "Pergunte “quem recebeu o poder?” e “o que foi transferido para exercício?”. Não confunda competência com finalidade, o objetivo público do ato.",
  "questions": [
    {
      "prompt": "Uma diretora federal pretende delegar a decisão dos recursos administrativos à unidade subordinada para reduzir a fila. O que estabelece o art. 13 da Lei 9.784/1999?",
      "options": [
        "A hierarquia torna suficiente o acordo entre unidades.",
        "A decisão de recursos não pode ser delegada.",
        "O atraso cria automaticamente exceção.",
        "Basta dar publicidade à delegação."
      ],
      "answer": 1,
      "why": [
        "A subordinação não dispensa a análise do objeto.",
        "O inciso II veda essa matéria. A conveniência da medida não afasta a proibição.",
        "A alegação de fila não afasta o art. 13.",
        "Publicar não torna delegável o que a lei proíbe."
      ]
    },
    {
      "prompt": "No mesmo regime federal, um órgão quer delegar parte de atribuição comum por motivo técnico a outro órgão sem subordinação. Não há impedimento legal. Qual afirmação se sustenta?",
      "options": [
        "Apenas um superior direto pode receber delegação.",
        "A ausência de hierarquia não impede essa delegação por si só.",
        "Delegar exige abandonar definitivamente a competência.",
        "A justificativa técnica dispensa formalização."
      ],
      "answer": 1,
      "why": [
        "A lei não impõe esse vínculo.",
        "O art. 12 permite essa hipótese. Permanecem os requisitos formais e materiais.",
        "A competência é irrenunciável e a delegação é revogável.",
        "O art. 14 ainda exige publicidade e delimitação."
      ]
    }
  ],
  "sources": [
    "https://www.planalto.gov.br/ccivil_03/leis/l9784.htm"
  ]
},
 "D39.M01":{
  "id": "D39.M01",
  "topic": "D39.M01.T02",
  "title": "Quando a lei deixa de tratar um fato como crime",
  "concept": "O art. 2º do Código Penal prevê a abolição do crime quando lei posterior deixa de considerar criminosa a conduta. Nesse caso cessam a execução e os efeitos penais da condenação. A análise exige comparar o conteúdo da norma antiga e o da nova.",
  "steps": [
    "Descreva a conduta sem depender do número do artigo.",
    "Confira se ela continua criminalizada em outro dispositivo.",
    "Distinga eliminação do crime, mudança de pena e simples reorganização do texto."
  ],
  "example": "Uma lei hipotética retira uma proibição penal sem manter outra incriminação equivalente. Há abolição. Se ela apenas transfere a mesma descrição para outro artigo, a incriminação pode continuar.",
  "trap": "O texto menciona efeitos penais. Não conclua que toda consequência civil desaparece automaticamente.",
  "tip": "Compare os verbos e os elementos das duas descrições. A numeração do dispositivo é apenas uma pista.",
  "questions": [
    {
      "prompt": "Uma nova lei deixa de considerar crime determinada conduta, sem enquadramento remanescente. A pena ainda está em execução. Qual consequência decorre diretamente do art. 2º do Código Penal?",
      "options": [
        "Cessam a execução e os efeitos penais da condenação.",
        "Cumpre-se a pena até o fim por ser anterior.",
        "A pena diminui sempre pela metade.",
        "Toda obrigação de reparar danos se extingue automaticamente."
      ],
      "answer": 0,
      "why": [
        "A hipótese é de abolição da infração penal e alcança o fato anterior.",
        "Isso afastaria a aplicação da lei mais favorável.",
        "A regra não prevê essa fração.",
        "O dispositivo trata dos efeitos penais."
      ]
    },
    {
      "prompt": "Uma reforma revoga um artigo, mas reproduz integralmente a mesma incriminação em outro, sem interrupção nem mudança de pena. O que se pode concluir?",
      "options": [
        "A revogação do número do artigo elimina toda tipicidade.",
        "O novo artigo cria uma pena mais grave.",
        "A conduta fica permitida entre as duas normas.",
        "A mudança de endereço da norma não basta para abolir o crime."
      ],
      "answer": 3,
      "why": [
        "É preciso comparar também a descrição mantida.",
        "O enunciado conserva a pena.",
        "O caso exclui intervalo de vigência.",
        "A conduta permanece criminalizada com o mesmo conteúdo."
      ]
    }
  ],
  "sources": [
    "https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm"
  ]
},
 "D40.M05":{
  "id": "D40.M05",
  "topic": "D40.M05.T01",
  "title": "Reconhecer a etapa de tratamento de um vestígio",
  "concept": "O art. 158-B do Código de Processo Penal distingue etapas da cadeia de custódia. O recebimento formaliza a transferência de posse. O processamento é o exame pericial. O armazenamento cuida da guarda em condições apropriadas.",
  "steps": [
    "Localize o verbo principal no caso.",
    "Diferencie receber, analisar e guardar.",
    "Verifique o momento descrito, mesmo quando todos os atos ocorrem no mesmo laboratório."
  ],
  "example": "Uma unidade formaliza a entrada de material e o conserva à espera de exame. O registro de transferência corresponde ao recebimento. A guarda subsequente corresponde ao armazenamento.",
  "trap": "O fato de o material já estar com a perícia não comprova que o exame foi realizado.",
  "tip": "Associe cada etapa à finalidade imediata. A identificação da etapa não decide, sozinha, a validade jurídica da prova.",
  "questions": [
    {
      "prompt": "Um laboratório formaliza a transferência da posse do vestígio e identifica o responsável pelo ingresso. A qual etapa do art. 158-B corresponde esse ato?",
      "options": [
        "Recebimento",
        "Processamento",
        "Descarte",
        "Reconhecimento"
      ],
      "answer": 0,
      "why": [
        "O foco é formalizar a transferência de posse, prevista no inciso VII.",
        "O exame propriamente dito ainda não foi relatado.",
        "O material acaba de ingressar, sem liberação final.",
        "Identificar inicialmente um potencial vestígio é outra finalidade."
      ]
    },
    {
      "prompt": "Uma descrição diz que manter material em condições adequadas para eventual contraperícia já constitui processamento. Qual ajuste é preciso?",
      "options": [
        "A guarda descrita corresponde a armazenamento.",
        "A guarda é necessariamente descarte.",
        "A guarda equivale a transporte.",
        "Nada precisa ser ajustado."
      ],
      "answer": 0,
      "why": [
        "O inciso IX abrange a guarda para contraperícia. Processamento designa o exame.",
        "Conservar para exame futuro difere de liberar o material.",
        "Não se descreve deslocamento entre locais.",
        "O texto troca a finalidade de duas etapas."
      ]
    }
  ],
  "sources": [
    "https://www.planalto.gov.br/ccivil_03/decreto-lei/del3689.htm",
    "https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2019/lei/l13964.htm"
  ]
},
 "D41.M01":{
  "id": "D41.M01",
  "topic": "D41.M01.T01",
  "title": "Reconhecer relações entre direitos",
  "concept": "A universalidade diz respeito a quem é titular dos direitos humanos. A interdependência destaca como o exercício de um direito pode facilitar o de outro. A indivisibilidade afasta a ideia de que uma categoria inteira possa ser descartada.",
  "steps": [
    "Veja se a proposição pergunta pelos titulares ou pela relação entre garantias.",
    "Identifique a barreira que compromete mais de um direito.",
    "Explique o mecanismo dessa conexão com um fato do caso."
  ],
  "example": "O acesso a informação compreensível permite acompanhar uma consulta pública. A informação facilita a participação. A conexão entre duas garantias ilustra a interdependência.",
  "trap": "Reconhecer uma relação entre direitos não significa que eles tenham idêntico conteúdo nem que todo conflito tenha solução automática.",
  "tip": "Diferencie “quem pode exercer?” de “o que torna o exercício possível?”.",
  "questions": [
    {
      "prompt": "Um plano sustenta que a proteção de direitos políticos permite abandonar por completo os direitos sociais. Qual princípio é mais diretamente negado pela separação em categorias descartáveis?",
      "options": [
        "Anterioridade tributária",
        "Alternância no poder",
        "Indivisibilidade",
        "Publicidade dos atos administrativos"
      ],
      "answer": 2,
      "why": [
        "Trata de limites temporais à cobrança tributária.",
        "Essa noção trata da sucessão de governantes.",
        "A tese exclui em bloco direitos que compõem o conjunto de proteção.",
        "A questão não versa sobre divulgação de atos."
      ]
    },
    {
      "prompt": "Que situação exemplifica uma relação de interdependência entre direitos?",
      "options": [
        "A alfabetização facilita a leitura de instruções para reivindicar direitos.",
        "Um documento enumera quatro direitos em ordem alfabética.",
        "Um cartaz usa fonte diferente para cada título.",
        "Um catálogo conta quantas páginas tem cada capítulo."
      ],
      "answer": 0,
      "why": [
        "A educação contribui para o exercício informado de outras garantias.",
        "A ordem da lista não explica como um viabiliza outro.",
        "Uma escolha gráfica isolada não descreve relação entre garantias.",
        "Medir páginas não demonstra interdependência."
      ]
    }
  ],
  "sources": [
    "https://www.bangkok.ohchr.org/what-are-human-rights"
  ]
},
 "D42.M01":{
  "id": "D42.M01",
  "topic": "D42.M01.T01",
  "title": "Duas leis podem coexistir?",
  "concept": "Pelo art. 2º da Lei de Introdução às Normas do Direito Brasileiro, uma lei posterior pode revogar outra por declaração expressa, incompatibilidade ou disciplina integral da matéria. Há também normas posteriores que apenas se somam às anteriores.",
  "steps": [
    "Procure primeiro uma declaração de revogação.",
    "Compare os comandos aplicáveis à mesma situação.",
    "Verifique se houve regulação integral ou simples complemento compatível."
  ],
  "example": "Uma norma exige registro da entrega e outra acrescenta um campo de data sem alterar os demais requisitos. Se ambas puderem ser cumpridas e não houver substituição integral ou revogação expressa, coexistem.",
  "trap": "A ausência da palavra “revoga” não resolve tudo. Comandos incompatíveis também podem afastar a disposição anterior.",
  "tip": "Pergunte se é possível cumprir simultaneamente as duas regras. Depois confira se a lei nova disciplinou toda a matéria ou revogou algo expressamente.",
  "questions": [
    {
      "prompt": "A lei posterior declara que fica revogado apenas o art. 8º da lei anterior, sem atingir os demais dispositivos. Como classificar essa retirada?",
      "options": [
        "Revogação tácita total",
        "Suspensão sem revogação",
        "Criação de vigência temporária para toda a lei",
        "Revogação expressa parcial"
      ],
      "answer": 3,
      "why": [
        "Houve declaração explícita e limitada.",
        "A determinação é de revogar.",
        "Não se fixou prazo geral.",
        "O dispositivo é indicado de forma explícita e o restante permanece."
      ]
    },
    {
      "prompt": "Uma lei nova acrescenta um canal opcional de atendimento aos já previstos, sem conflito, substituição integral ou declaração revogatória. Qual leitura decorre da LINDB?",
      "options": [
        "A lei mais recente elimina todos os canais prévios.",
        "O canal novo é obrigatório e exclusivo.",
        "O novo canal pode coexistir com os anteriores.",
        "Toda a matéria foi regulada de novo."
      ],
      "answer": 2,
      "why": [
        "A cronologia sozinha não demonstra revogação.",
        "A previsão o classifica como opcional.",
        "A norma complementa as disposições compatíveis, nos termos do art. 2º, § 2º.",
        "O caso afasta essa hipótese."
      ]
    }
  ],
  "sources": [
    "https://www.planalto.gov.br/ccivil_03/decreto-lei/del4657compilado.htm"
  ]
},
 "D43.M04":{
  "id": "D43.M04",
  "topic": "D43.M04.T01",
  "title": "Distinguir os três campos da seguridade",
  "concept": "A Constituição, no art. 194, reúne saúde, previdência e assistência social na seguridade. Saúde tem acesso universal. O regime geral de previdência é contributivo. Assistência social atende a quem dela necessitar, independentemente de contribuição prévia.",
  "steps": [
    "Identifique se o caso pede cuidado em saúde, proteção previdenciária ou assistência.",
    "Confira a regra de acesso correspondente nos arts. 196, 201 e 203.",
    "Para um benefício específico, consulte também seus requisitos próprios."
  ],
  "example": "Uma pessoa que nunca contribuiu pode buscar atendimento público em saúde. A falta de contribuição tampouco impede, por si só, avaliação de uma necessidade assistencial.",
  "trap": "Independência de contribuição não significa pagamento automático de qualquer benefício a toda pessoa.",
  "tip": "Pense em três portas. Identificar o campo é o começo da análise, antes de decidir sobre uma prestação específica.",
  "questions": [
    {
      "prompt": "Um resumo exige contribuição previdenciária prévia para qualquer prestação de assistência social. Qual correção corresponde ao art. 203 da Constituição?",
      "options": [
        "Todo pedido gera pagamento imediato.",
        "Apenas quem já recebe aposentadoria pode obter assistência.",
        "A assistência permanece fora da seguridade social.",
        "Ela atende a quem necessita, sem exigir contribuição."
      ],
      "answer": 3,
      "why": [
        "A regra não garante automaticamente benefício pecuniário.",
        "O artigo não exige essa condição.",
        "Ela aparece expressamente no art. 194.",
        "O critério geral é a necessidade e cada prestação pode ter regras próprias."
      ]
    },
    {
      "prompt": "Qual associação entre área e característica constitucional está correta?",
      "options": [
        "Saúde pública e acesso exclusivo de segurados",
        "Regime geral de previdência e caráter contributivo",
        "Assistência social e obrigatoriedade de contribuição anterior",
        "Seguridade e exclusão da saúde"
      ],
      "answer": 1,
      "why": [
        "O art. 196 estabelece acesso universal.",
        "O art. 201 prevê contribuição e filiação obrigatória no regime geral.",
        "O art. 203 dispensa essa contribuição.",
        "O art. 194 inclui as ações de saúde."
      ]
    }
  ],
  "sources": [
    "https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm"
  ]
},
 "D44.M02":{
  "id": "D44.M02",
  "topic": "D44.M02.T01",
  "title": "O que torna um serviço divisível",
  "concept": "Nas taxas de serviço, o Código Tributário Nacional exige serviço público específico e divisível. Especificidade permite destacar uma unidade autônoma de atuação. Divisibilidade permite utilização separada pelos usuários. Consulte os arts. 77 e 79.",
  "steps": [
    "Identifique a atividade administrativa descrita.",
    "Pergunte se ela pode ser individualizada quanto à utilização.",
    "Se só houver uso potencial, confira a compulsoriedade e o funcionamento efetivo da atividade."
  ],
  "example": "Um serviço ainda em projeto não está em efetivo funcionamento. Mesmo que se possa identificar cada usuário futuro, esse dado isolado não satisfaz a hipótese de utilização potencial.",
  "trap": "A taxa pelo exercício regular do poder de polícia tem fundamento próprio. Não transfira automaticamente as exigências da taxa de serviço para essa outra hipótese.",
  "tip": "Separe a possibilidade de medir o uso individual da questão de saber se o serviço está disponível.",
  "questions": [
    {
      "prompt": "O enunciado enfatiza que cada usuário pode utilizar separadamente uma prestação pública. Qual requisito do art. 79 do CTN está diretamente descrito?",
      "options": [
        "Divisibilidade",
        "Progressividade",
        "Imunidade",
        "Anterioridade"
      ],
      "answer": 0,
      "why": [
        "O inciso III destaca a utilização separada pelos usuários.",
        "Refere-se à variação de alíquotas segundo determinado critério.",
        "O caso não descreve limitação constitucional à tributação.",
        "Não há questão sobre o momento da cobrança."
      ]
    },
    {
      "prompt": "Para caracterizar utilização potencial de serviço público específico e divisível segundo o CTN, qual combinação é pertinente?",
      "options": [
        "Previsão em projeto e obra futura",
        "Uso compulsório e serviço em funcionamento à disposição do usuário",
        "Uso facultativo e mera intenção de implantação",
        "Utilização efetiva comprovada como única possibilidade"
      ],
      "answer": 1,
      "why": [
        "Ainda não há disponibilidade efetiva.",
        "O art. 79, I, b, exige ambos os elementos para a hipótese potencial.",
        "Faltam compulsoriedade e funcionamento.",
        "O próprio artigo contempla também utilização potencial."
      ]
    }
  ],
  "sources": [
    "https://www.planalto.gov.br/ccivil_03/leis/l5172compilado.htm"
  ]
},
 "D45.M02":{
  "id": "D45.M02",
  "topic": "D45.M02.T01",
  "title": "Qualidade dos dados vai além de proteger o acesso",
  "concept": "O art. 6º, V, da Lei Geral de Proteção de Dados associa qualidade a informações exatas, claras, relevantes e atualizadas conforme a finalidade. Uma base bem protegida ainda pode conter erros que prejudiquem a pessoa.",
  "steps": [
    "Defina a finalidade do cadastro.",
    "Confira se os campos representam a situação com clareza e precisão.",
    "Avalie quando a atualização é necessária para aquela finalidade."
  ],
  "example": "Uma biblioteca envia avisos a um endereço antigo. Restringir o acesso à base não corrige o contato. Confirmar e atualizar o endereço atua diretamente sobre a qualidade.",
  "trap": "O registro histórico de um endereço antigo pode ser correto para sua época. Evite confundi-lo com o endereço atual.",
  "tip": "Pergunte “correto para qual uso e em que data?”. Um dado verdadeiro no passado pode induzir uma decisão errada hoje.",
  "questions": [
    {
      "prompt": "Um cadastro apresenta duas datas de nascimento conflitantes para a mesma pessoa. Qual princípio da LGPD orienta diretamente a busca de exatidão?",
      "options": [
        "Qualidade dos dados",
        "Não discriminação",
        "Transparência como mera divulgação do cadastro",
        "Segurança entendida apenas como controle de acesso"
      ],
      "answer": 0,
      "why": [
        "A inconsistência compromete a precisão da informação.",
        "Não há no caso finalidade discriminatória descrita.",
        "Divulgar campos não corrige a divergência e pode expor dados.",
        "Restringir a leitura não resolve o conflito entre datas."
      ]
    },
    {
      "prompt": "Um sistema precisa preservar endereços de entregas antigas e também enviar novas comunicações. Qual desenho evita confusão entre esses usos?",
      "options": [
        "Usar sempre o primeiro endereço informado",
        "Distinguir endereço atual dos registros históricos datados",
        "Reescrever o endereço de todas as entregas passadas com o mais recente",
        "Remover as datas de validade dos endereços"
      ],
      "answer": 1,
      "why": [
        "Ele pode ter deixado de ser atual.",
        "Permite preservar a referência de cada entrega e usar o contato vigente para a nova finalidade.",
        "Isso distorce o histórico dos fatos.",
        "Sem datas fica mais difícil separar os usos."
      ]
    }
  ],
  "sources": [
    "https://planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709compilado.htm"
  ]
},
 "D46.M01":{
  "id": "D46.M01",
  "topic": "D46.M01.T01",
  "title": "A tarefa e a direção da organização",
  "concept": "Taylor estudou a execução do trabalho e a organização das tarefas. Fayol deu destaque à administração do conjunto da empresa. Ambas as abordagens buscavam melhorar a organização, mas a unidade de análise ajuda a distingui-las.",
  "steps": [
    "Identifique o problema que a chefia quer resolver.",
    "Veja se o texto descreve operações de um posto ou a coordenação de diferentes áreas.",
    "Associe a intervenção à abordagem que a explica melhor."
  ],
  "example": "Uma gráfica compara movimentos para reduzir deslocamentos no corte. A análise da tarefa aproxima o caso de Taylor. Coordenar compras, impressão e entrega a partir da direção geral aproxima a discussão de Fayol.",
  "trap": "A palavra “eficiência” pode aparecer nas duas descrições. Sozinha, ela não identifica o autor.",
  "tip": "Pergunte qual é a escala do problema, da tarefa ao conjunto. Use a pista junto com o método descrito.",
  "questions": [
    {
      "prompt": "Um gestor cronometra etapas da montagem e compara métodos para padronizar as operações do posto. Que abordagem fica mais evidente?",
      "options": [
        "Administração científica de Taylor",
        "Escola das relações humanas",
        "Teoria da contingência",
        "Abordagem sistêmica da organização"
      ],
      "answer": 0,
      "why": [
        "O foco é a tarefa, com estudo de tempos e métodos de execução.",
        "O núcleo do caso não é a influência dos grupos informais.",
        "Não se compara a adequação da estrutura a ambientes distintos.",
        "O relato detalha um posto, sem analisar relações entre subsistemas."
      ]
    },
    {
      "prompt": "Qual pauta desloca a análise do método de uma tarefa para a função administrativa destacada por Fayol?",
      "options": [
        "Cronometrar a montagem de uma peça",
        "Prever necessidades, organizar recursos e coordenar departamentos",
        "Escolher o menor trajeto da mão ao alcançar uma ferramenta",
        "Medir o tempo de cada corte de papel"
      ],
      "answer": 1,
      "why": [
        "Permanece no nível da operação.",
        "A pauta trata de funções administrativas sobre o conjunto da organização.",
        "O foco continua no movimento do trabalhador.",
        "A unidade examinada continua sendo a tarefa."
      ]
    }
  ],
  "sources": [
    "https://repositorio.enap.gov.br/bitstream/1/2383/1/Apostila%26CE_EPC_rev_final_24-11-15.pdf"
  ]
},
 "D47.M02":{
  "id": "D47.M02",
  "topic": "D47.M02.T01",
  "title": "Direcionar, executar e acompanhar",
  "concept": "Na governança pública, avaliar o cenário, direcionar e monitorar orienta a gestão. A gestão transforma a direção em planos, operações e controle cotidiano. O tipo de decisão importa mais que o cargo citado.",
  "steps": [
    "Encontre o objetivo público mencionado.",
    "Identifique quem escolhe prioridades e acompanha resultados gerais.",
    "Separe essas decisões das providências diárias para realizá-las."
  ],
  "example": "Um conselho prioriza reduzir as filas e acompanha o tempo médio. A gestão local distribui equipes por turno. As duas ações se complementam em níveis diferentes.",
  "trap": "O acompanhamento também existe na operação. Distinguir o objeto monitorado evita classificar toda conferência como governança.",
  "tip": "Pergunte se a ação define o rumo do conjunto ou organiza a execução de uma tarefa particular.",
  "questions": [
    {
      "prompt": "Uma instância superior analisa riscos e define prioridades institucionais para os próximos anos. Qual função está mais evidente?",
      "options": [
        "Execução de uma escala diária",
        "Conferência de material recebido",
        "Direcionamento da governança",
        "Registro de ponto"
      ],
      "answer": 2,
      "why": [
        "O horizonte e a abrangência são institucionais.",
        "Não há recebimento de bens no relato.",
        "A decisão orienta o conjunto e define prioridades estratégicas.",
        "Não se avalia frequência individual."
      ]
    },
    {
      "prompt": "Dada uma estratégia de reduzir o tempo das solicitações, qual ação pertence mais diretamente à gestão operacional?",
      "options": [
        "Escolher a missão institucional",
        "Aprovar as diretrizes estratégicas do próximo ciclo",
        "Reavaliar a finalidade do órgão no conselho superior",
        "Reorganizar a escala da semana conforme a fila de cada turno"
      ],
      "answer": 3,
      "why": [
        "Essa definição orienta toda a organização.",
        "Aprovar rumos institucionais é uma decisão de direção superior.",
        "O objeto é o propósito da instituição, além da rotina diária.",
        "A providência distribui recursos para executar a estratégia definida."
      ]
    }
  ],
  "sources": [
    "https://portal.tcu.gov.br/data/files/D5/F2/B0/6B/478F771072725D77E18818A8/10_passos_para_boa_governanca_v4.pdf"
  ]
},
 "D48.M02":{
  "id": "D48.M02",
  "topic": "D48.M02.T01",
  "title": "Quando toda avaliação fica no meio da escala",
  "concept": "O viés de tendência central aparece quando a pessoa que avalia evita notas extremas e concentra os julgamentos no centro, mesmo com evidências de diferenças relevantes.",
  "steps": [
    "Leia os critérios de cada faixa.",
    "Compare fatos observados ao longo do período com a faixa atribuída.",
    "Procure um padrão de concentração e investigue a justificativa antes de concluir."
  ],
  "example": "Em escala de 1 a 5, o avaliador escolhe 3 para todos porque teme justificar 1 ou 5, apesar de entregas muito diferentes. O motivo revela o viés.",
  "trap": "Uma equipe pode realmente apresentar desempenho semelhante. A distribuição das notas, sozinha, não comprova o viés.",
  "tip": "Comece pelas evidências de cada critério. Evite corrigir um viés impondo percentuais arbitrários de notas extremas.",
  "questions": [
    {
      "prompt": "Uma supervisora diz que nunca usa as pontas da escala para evitar discussões, mesmo diante de desempenhos excepcionais. Qual viés é sugerido?",
      "options": [
        "Severidade sistemática",
        "Leniência sistemática",
        "Tendência central",
        "Peso excessivo do último evento"
      ],
      "answer": 2,
      "why": [
        "A severidade puxaria as notas para baixo.",
        "A leniência elevaria as notas de forma geral.",
        "O motivo declarado é evitar os extremos em favor do meio.",
        "O relato não menciona proximidade temporal."
      ]
    },
    {
      "prompt": "Uma comissão recebe dez notas iguais a 3. O que deveria fazer antes de atribuir esse padrão à tendência central?",
      "options": [
        "Comparar as evidências com os critérios de cada faixa",
        "Reservar duas notas máximas para cada equipe antes da análise",
        "Trocar a pontuação de todas as pessoas avaliadas por 4",
        "Avaliar apenas a semana final"
      ],
      "answer": 0,
      "why": [
        "Isso permite verificar se a concentração reflete os fatos ou o receio de usar a escala.",
        "A quota não prova diferenças de desempenho.",
        "A mudança uniforme não investiga o padrão.",
        "A amostra curta pode acrescentar outro viés."
      ]
    }
  ],
  "sources": [
    "https://www.toledo.pr.gov.br/sites/default/files/2022-08/manual_de_conduta_de_avaliacao_rh_final_2021.pdf"
  ]
},
 "D49.M02":{
  "id": "D49.M02",
  "topic": "D49.M02.T01",
  "title": "Ordenar materiais pelo valor de consumo",
  "concept": "Na classificação ABC por valor de consumo, o peso econômico do item depende da quantidade usada no período e do custo unitário. Ordene pelos produtos dessas duas medidas antes de acumular percentuais.",
  "steps": [
    "Escolha o mesmo período para todos os itens.",
    "Multiplique o consumo de cada material por seu custo unitário.",
    "Ordene do maior valor ao menor e aplique os limites definidos para as classes."
  ],
  "example": "Em um ano, dez peças de R$ 90 somam R$ 900. Quatrocentas de R$ 3 somam R$ 1.200. Apesar do preço baixo, o segundo grupo vem antes pelo critério financeiro.",
  "trap": "Valor de consumo não mede sozinho a criticidade operacional. Uma peça barata pode paralisar o serviço se faltar.",
  "tip": "Escreva “unidades por ano × reais por unidade”. O resultado procurado é em reais por ano.",
  "questions": [
    {
      "prompt": "No trimestre foram usadas 30 lâmpadas de R$ 12 e 100 cabos de R$ 4. Qual material tem maior valor de consumo e por quanto?",
      "options": [
        "Lâmpadas, em R$ 8",
        "Cabos, em R$ 40",
        "Cabos, em R$ 70",
        "Lâmpadas, em R$ 40"
      ],
      "answer": 1,
      "why": [
        "Compara apenas os preços unitários.",
        "Lâmpadas somam 30 × 12 = 360. Cabos somam 100 × 4 = 400. A diferença é de 40 reais.",
        "A diferença de quantidades não está em reais.",
        "A diferença tem a direção oposta."
      ]
    },
    {
      "prompt": "Para ultrapassar R$ 600 de consumo anual com peças de R$ 15, qual é a menor quantidade inteira necessária?",
      "options": [
        "40 peças",
        "41 peças",
        "39 peças",
        "45 peças"
      ],
      "answer": 1,
      "why": [
        "Atinge exatamente 600 reais, sem ultrapassar.",
        "600 ÷ 15 = 40. É preciso uma peça a mais para superar o valor.",
        "Totaliza 585 reais.",
        "Ultrapassa o valor, mas existe quantidade menor suficiente."
      ]
    }
  ],
  "sources": [
    "https://repositorio.enap.gov.br/bitstream/1/2259/1/Apostila_Gest%C3%A3o%20de%20Materiais.pdf"
  ]
},
 "D50.M01":{
  "id": "D50.M01",
  "topic": "D50.M01.T01",
  "title": "Arquivo e biblioteca pelo contexto de formação",
  "concept": "Um arquivo se forma pelo conjunto de documentos produzidos e recebidos no exercício de atividades. Uma biblioteca costuma reunir obras selecionadas para estudo e consulta. O formato de cada item não resolve a classificação.",
  "steps": [
    "Identifique quem reuniu o conjunto.",
    "Descubra por que cada documento entrou ali.",
    "Verifique se ele registra uma atividade própria ou foi selecionado para consulta temática."
  ],
  "example": "Um manual comprado para consulta técnica pode integrar uma biblioteca. Um exemplar anexado a um processo para demonstrar o cumprimento de uma exigência integra aquele contexto documental.",
  "trap": "Mesmo um livro impresso pode ser parte de um processo. Um arquivo digital também pode pertencer a uma biblioteca.",
  "tip": "Pergunte por que aquela cópia específica foi guardada. O suporte é apenas uma característica.",
  "questions": [
    {
      "prompt": "Uma instituição seleciona romances de diferentes editoras para empréstimo a leitores. Que conjunto está formando?",
      "options": [
        "Dossiê funcional",
        "Processo de compra dos romances",
        "Acervo bibliográfico",
        "Registro de empréstimos"
      ],
      "answer": 2,
      "why": [
        "Não há documentos da vida funcional de uma pessoa.",
        "O processo registraria as etapas da aquisição, não a coleção oferecida.",
        "A seleção de obras para consulta e empréstimo caracteriza uma coleção bibliográfica.",
        "O registro conteria as transações, em vez dos livros."
      ]
    },
    {
      "prompt": "Uma cópia de revista foi anexada a um processo para demonstrar a publicação de um aviso. Que informação mais ajuda a compreender seu papel ali?",
      "options": [
        "A comprovação da publicação",
        "O número de cores da impressão",
        "O preço na banca",
        "A popularidade da revista"
      ],
      "answer": 0,
      "why": [
        "A relação com a atividade explica a presença daquela cópia no conjunto de documentos.",
        "Descreve o aspecto visual, sem explicar o vínculo.",
        "O custo não demonstra a função documental.",
        "A circulação não substitui a análise da finalidade do anexo."
      ]
    }
  ],
  "sources": [
    "https://www.gov.br/conarq/pt-br/centrais-de-conteudo/publicacoes/dicionrio_de_terminologia_arquivistica.pdf"
  ]
},
 "D51.M01":{
  "id": "D51.M01",
  "topic": "D51.M01.T01",
  "title": "Confirmar o pedido antes de orientar",
  "concept": "Uma pergunta aberta permite descrever a necessidade. Uma pergunta fechada confirma um ponto delimitado. Alternar as duas evita escolher cedo demais uma solução.",
  "steps": [
    "Convide a pessoa a explicar o resultado que busca.",
    "Resuma em poucas palavras o que entendeu.",
    "Faça uma pergunta objetiva sobre o dado que ainda muda o encaminhamento."
  ],
  "example": "Ao ouvir “preciso de um comprovante”, pergunte o que a pessoa precisa comprovar. Se for inscrição, confirme o evento antes de localizar o registro.",
  "trap": "Perguntas fechadas demais no começo podem induzir uma resposta que não corresponde à necessidade.",
  "tip": "Procure o dado que realmente altera o próximo passo. Não peça informações pessoais sem necessidade.",
  "questions": [
    {
      "prompt": "Uma visitante diz apenas “vim por causa de um papel”. Que pergunta aberta ajuda a entender a demanda?",
      "options": [
        "É uma certidão de nascimento?",
        "Seu pedido é da semana passada?",
        "O que deseja resolver com esse papel?",
        "Você trouxe duas cópias desse documento?"
      ],
      "answer": 2,
      "why": [
        "Restringe a resposta a uma hipótese antecipada.",
        "Presume a existência de pedido anterior.",
        "Convida a explicar a finalidade sem presumir o tipo do papel.",
        "Antecipou uma exigência que pode nem existir."
      ]
    },
    {
      "prompt": "Depois de ouvir a explicação, o atendente só precisa confirmar se o agendamento é para amanhã. Qual pergunta é mais precisa?",
      "options": [
        "Como foi o seu dia?",
        "Por que você marcou esse horário?",
        "Seu agendamento é para amanhã?",
        "Pode contar novamente toda a situação?"
      ],
      "answer": 2,
      "why": [
        "Não verifica a data.",
        "Pede uma justificativa que não resolve a dúvida.",
        "Confirma diretamente o dado pendente e permite uma correção breve.",
        "Exige repetir informações já esclarecidas."
      ]
    }
  ]
},
 "D52.M01":{
  "id": "D52.M01",
  "topic": "D52.M01.T01",
  "title": "Definir os limites de um processo com SIPOC",
  "concept": "SIPOC organiza fornecedor, entrada, processo, saída e cliente. O cliente é quem recebe a saída analisada e pode ser outra equipe da mesma organização.",
  "steps": [
    "Escolha a transformação que será estudada.",
    "Nomeie o que entra e o que é produzido.",
    "Identifique quem fornece a entrada e quem usa o resultado."
  ],
  "example": "Uma unidade recebe planilhas das escolas, confere os totais e entrega um relatório à diretoria. As escolas fornecem os dados. A diretoria recebe a saída desse processo.",
  "trap": "Ao ampliar o limite do processo, o cliente pode mudar. O beneficiário final nem sempre recebe diretamente aquela saída.",
  "tip": "Comece pelo resultado e pergunte quem o utiliza. Depois volte para os dados de origem.",
  "questions": [
    {
      "prompt": "O laboratório recebe amostras da coleta, realiza uma análise e envia o laudo à equipe solicitante. No SIPOC dessa análise, qual é a saída?",
      "options": [
        "Amostra",
        "Equipe solicitante",
        "Analisar",
        "Laudo"
      ],
      "answer": 3,
      "why": [
        "É a entrada recebida antes do processamento.",
        "É a destinatária da saída.",
        "É uma atividade do processo.",
        "É o produto entregue ao final da análise."
      ]
    },
    {
      "prompt": "A análise termina com o envio de uma minuta à revisão. Em outro mapa, o processo completo termina com a resposta ao cidadão. Quem recebe diretamente a saída do primeiro recorte?",
      "options": [
        "O cidadão",
        "O fornecedor de equipamentos",
        "A própria minuta",
        "A equipe de revisão"
      ],
      "answer": 3,
      "why": [
        "Ele recebe a resposta do processo mais amplo.",
        "Ele pode fornecer recursos, mas não recebe a minuta nesse relato.",
        "É o produto, não seu destinatário.",
        "O limite do primeiro mapa é a entrega da minuta para revisão."
      ]
    }
  ],
  "sources": [
    "https://www.gov.br/inpi/pt-br/central-de-conteudo/legislacao/arquivos/documentos/portaria-cqual-01-de-03-de-dezembro-de-2020-aprova-documentos-do-sgq.pdf"
  ]
},
 "D53.M01":{
  "id": "D53.M01",
  "topic": "D53.M01.T01",
  "title": "Estoque ou fluxo na leitura de indicadores",
  "concept": "Um estoque é medido em um momento, como o saldo de recursos no fim do dia. Um fluxo é medido durante um intervalo, como o volume de entradas na semana. Ambos podem usar a mesma moeda.",
  "steps": [
    "Marque se a data representa um instante ou um período.",
    "Separe os valores já acumulados das entradas e saídas.",
    "Para atualizar o estoque, some as entradas e subtraia as saídas do período, se não houver outras mudanças."
  ],
  "example": "Um depósito inicia o mês com 80 unidades. Entram 25 e saem 40. O saldo final é 80 + 25 − 40 = 65 unidades. Os movimentos do mês explicam a mudança de estoque.",
  "trap": "Somar os saldos dos últimos dias como se fossem receitas pode contar várias vezes a mesma unidade.",
  "tip": "Imagine uma foto para o estoque e um registro de movimentos para o fluxo. Confira se houve outras variações de valor.",
  "questions": [
    {
      "prompt": "Qual variável representa um fluxo econômico?",
      "options": [
        "Saldo em caixa no encerramento do trimestre",
        "Número de máquinas disponíveis às 8h",
        "Dívida existente em 31 de dezembro",
        "Receita arrecadada durante o trimestre"
      ],
      "answer": 3,
      "why": [
        "É uma posição na data de fechamento.",
        "É uma contagem em um instante.",
        "A dívida pendente é uma posição nessa data.",
        "A receita soma entradas ao longo de três meses."
      ]
    },
    {
      "prompt": "Uma cooperativa encerrou a semana com 140 caixas. Recebeu 60 e distribuiu 30, sem outros movimentos. Qual era o estoque inicial?",
      "options": [
        "170 caixas",
        "110 caixas",
        "80 caixas",
        "230 caixas"
      ],
      "answer": 1,
      "why": [
        "Somou a variação ao fim em vez de desfazê-la.",
        "O acréscimo líquido foi de 30. Retire 30 do saldo final de 140.",
        "Desfez apenas as entradas, ignorando a distribuição.",
        "Somou as duas movimentações ao saldo final."
      ]
    }
  ]
},
 "D54.M01":{
  "id": "D54.M01",
  "topic": "D54.M01.T01",
  "title": "Transações que preservam o patrimônio líquido",
  "concept": "O patrimônio líquido é o valor residual do ativo após a dedução do passivo. Pagar o principal de uma dívida já reconhecida com dinheiro da conta diminui ativo e passivo no mesmo valor.",
  "steps": [
    "Liste o que a entidade controla e o que deve.",
    "Marque os dois efeitos da operação.",
    "Recalcule ativo menos passivo depois do movimento e compare."
  ],
  "example": "Saldo inicial de ativo de R$ 900 e passivo de R$ 300 dá patrimônio líquido de R$ 600. Ao pagar R$ 100 da dívida, ficam ativo de R$ 800 e passivo de R$ 200. A diferença permanece em R$ 600.",
  "trap": "Uma saída de caixa pode liquidar uma obrigação antiga. Juros novos ou outras despesas exigiriam análise separada.",
  "tip": "Compare as duas variações. Se ativo e passivo mudarem pelo mesmo montante no mesmo sentido, a diferença permanece.",
  "questions": [
    {
      "prompt": "Uma empresa paga R$ 2.000 de dívida já contabilizada, pelo saldo exato, sem descontos ou encargos. O que ocorre com o patrimônio líquido?",
      "options": [
        "Permanece igual",
        "Cai R$ 2.000",
        "Sobe R$ 2.000",
        "Cai R$ 4.000"
      ],
      "answer": 0,
      "why": [
        "Caixa e dívida diminuem em R$ 2.000. A diferença entre ativo e passivo permanece.",
        "Considera apenas a saída de dinheiro.",
        "Considera apenas o desaparecimento da dívida.",
        "Soma duas reduções que se compensam na diferença."
      ]
    },
    {
      "prompt": "Qual transação aumenta ativo e passivo pelo mesmo valor na data da operação?",
      "options": [
        "Receber empréstimo integral em dinheiro sem despesas iniciais",
        "Pagar uma dívida pelo saldo registrado, sem encargos adicionais",
        "Receber em caixa uma duplicata pelo valor já registrado",
        "Comprar equipamento à vista pelo valor justo, sem outras despesas"
      ],
      "answer": 0,
      "why": [
        "Entra dinheiro e surge obrigação de devolução de igual valor.",
        "As duas contas diminuem.",
        "Troca um direito por dinheiro dentro do ativo.",
        "A entrada de equipamento é compensada pela redução de caixa."
      ]
    }
  ],
  "sources": [
    "https://www.cpc.org.br/Arquivos/Documentos/455_CPC00%20Pronunciamento.pdf"
  ]
},
 "D55.M01":{
  "id": "D55.M01",
  "topic": "D55.M01.T01",
  "title": "Da aquisição ao consumo de materiais públicos",
  "concept": "No enfoque patrimonial, materiais recebidos e mantidos para uso futuro podem ficar registrados em estoque. No consumo para a atividade corrente, ocorre a baixa do ativo e o reconhecimento da variação patrimonial diminutiva correspondente.",
  "steps": [
    "Separe recebimento, pagamento e uso efetivo.",
    "Confira quanto permanece armazenado para utilização futura.",
    "Calcule o custo do que foi consumido no período, sem confundi-lo com a compra total."
  ],
  "example": "Uma repartição recebe 100 cadernos a R$ 4 cada e mantém 70 no estoque. Se os outros 30 foram inteiramente consumidos no serviço, a variação diminutiva pelo consumo é de R$ 120. Restam R$ 280 em estoque.",
  "trap": "Empenhar ou pagar não significa que todo material tenha sido consumido. A análise orçamentária responde a outra pergunta.",
  "tip": "Registre a situação de cada lote no fim do período. O exemplo supõe custo uniforme e consumo direto, sem incorporar os materiais a outro ativo.",
  "questions": [
    {
      "prompt": "Um almoxarifado recebeu 80 pastas por R$ 5 cada. A unidade consumiu 50 em suas atividades. Sem perdas ou outros movimentos, qual o valor final desse lote no estoque?",
      "options": [
        "R$ 250",
        "R$ 400",
        "R$ 30",
        "R$ 150"
      ],
      "answer": 3,
      "why": [
        "É o custo das 50 consumidas.",
        "É o custo do lote antes do consumo.",
        "Esse número expressa quantidade física, não valor em reais.",
        "Restaram 80 − 50 = 30 pastas. A R$ 5 por unidade, somam R$ 150."
      ]
    },
    {
      "prompt": "Um setor pagou em abril um lote de papel que ficou integralmente em estoque. Em maio consumiu o lote na atividade administrativa. Quando ocorre a variação diminutiva pelo consumo?",
      "options": [
        "Em abril, pelo desembolso",
        "Na elaboração da previsão anual",
        "Em maio, com a utilização",
        "Apenas na conferência física no fim do ano"
      ],
      "answer": 2,
      "why": [
        "O material permanecia disponível após o pagamento.",
        "Planejar a despesa não consome o estoque.",
        "O uso do material reduz o estoque em maio, independentemente do pagamento anterior.",
        "O fato econômico já ocorreu em maio."
      ]
    }
  ],
  "sources": [
    "https://cdn.tesouro.gov.br/sistemas-internos/apex/producao/sistemas/thot/arquivos/publicacoes/51045_2434252/MCASP%20-%2011%C2%AA%20Edi%C3%A7%C3%A3o.pdf"
  ]
},
 "D56.M03":{
  "id": "D56.M03",
  "topic": "D56.M03.T01",
  "title": "Empenho por estimativa e empenho global",
  "concept": "O art. 60, §§ 2º e 3º, da Lei 4.320/1964 diferencia a despesa de valor ainda indeterminado da despesa contratual ou outra sujeita a parcelamento. Na primeira, usa-se estimativa. Na segunda, admite-se empenho global.",
  "steps": [
    "Pergunte se o montante total pode ser determinado.",
    "Observe se há parcelas de um compromisso de valor conhecido.",
    "Confira se o verbo do comando indica obrigação ou possibilidade."
  ],
  "example": "Uma conta com consumo futuro variável pode exigir estimativa. Já um contrato fixo de doze parcelas de R$ 500 tem montante conhecido de R$ 6.000 e admite empenho global.",
  "trap": "Vários pagamentos ao longo do ano não tornam o valor automaticamente desconhecido. Frequência e incerteza são características distintas.",
  "tip": "Escreva o total antes de escolher a modalidade. Se não puder determiná-lo, explique qual variável ainda falta.",
  "questions": [
    {
      "prompt": "Uma unidade pagará energia conforme o consumo futuro e não consegue determinar o montante da despesa. Que forma de empenho corresponde ao § 2º do art. 60?",
      "options": [
        "Global apenas porque há contas mensais",
        "Por estimativa",
        "Ordinário por valor exato já conhecido",
        "Dispensa automática de empenho"
      ],
      "answer": 1,
      "why": [
        "O dado decisivo é a impossibilidade de fixar previamente o montante.",
        "O valor depende de consumo ainda desconhecido.",
        "O caso exclui valor determinado.",
        "A incerteza é tratada pela estimativa."
      ]
    },
    {
      "prompt": "Um contrato estabelece oito parcelas fixas de R$ 750. Qual leitura do art. 60, § 3º, é adequada?",
      "options": [
        "É obrigatório empenho global em todo contrato de serviço.",
        "O total é incerto por haver oito parcelas.",
        "Admite-se empenho global de R$ 6.000.",
        "O empenho global seria de R$ 750 pelo contrato inteiro."
      ],
      "answer": 2,
      "why": [
        "O dispositivo permite essa modalidade, sem a imposição geral descrita.",
        "O número e o valor das parcelas são conhecidos.",
        "O valor total é 8 × 750 e a despesa contratual está parcelada.",
        "Esse é apenas o valor de uma das parcelas."
      ]
    }
  ],
  "sources": [
    "https://www.planalto.gov.br/ccivil_03/leis/l4320.htm"
  ]
},
 "D57.M04":{
  "id": "D57.M04",
  "topic": "D57.M04.T01",
  "title": "Quantidade e qualidade da evidência de auditoria",
  "concept": "Suficiência se refere à quantidade de evidência. Adequação considera qualidade, inclusive pertinência e confiabilidade. A pergunta de auditoria define quais documentos ou observações têm valor para a conclusão.",
  "steps": [
    "Formule a afirmação que precisa ser testada.",
    "Confira se a fonte permite examinar justamente aquela afirmação.",
    "Avalie a cobertura necessária diante do risco e da qualidade do material."
  ],
  "example": "Para saber se um curso aconteceu, cem cópias do anúncio mostram apenas que houve divulgação. Relatórios de realização e registros de presença confiáveis atacam a pergunta com mais precisão.",
  "trap": "Duplicar o mesmo documento não cria confirmação independente. Dados ruins em grande volume podem continuar inadequados.",
  "tip": "Pergunte “isso demonstra o quê?” antes de perguntar “quanto tenho?”.",
  "questions": [
    {
      "prompt": "Para avaliar se beneficiários receberam kits, um auditor obteve 500 cópias do plano de distribuição, sem comprovantes das entregas. Qual limitação se destaca?",
      "options": [
        "Ausência de qualquer informação sobre a etapa de planejamento",
        "Garantia de cobertura completa pelas 500 cópias",
        "Baixa pertinência para comprovar a entrega efetiva",
        "Excesso de fontes independentes sobre os recebimentos"
      ],
      "answer": 2,
      "why": [
        "O plano documenta justamente essa etapa.",
        "A repetição não confirma entregas.",
        "O planejamento não atesta que o bem chegou aos destinatários.",
        "Cópias do mesmo plano não são confirmações independentes."
      ]
    },
    {
      "prompt": "Uma equipe obteve documentos confiáveis e pertinentes de apenas uma das vinte unidades de alto risco. Quer concluir sobre o conjunto sem justificar essa seleção. O que precisa reavaliar?",
      "options": [
        "A fonte tipográfica usada nos registros",
        "A necessidade de destruir as evidências da unidade avaliada",
        "A suficiência e a cobertura da evidência",
        "A troca dos registros por uma cópia adicional da mesma unidade"
      ],
      "answer": 2,
      "why": [
        "A apresentação gráfica não amplia o alcance das verificações.",
        "Eliminá-las não resolve a lacuna das demais.",
        "A qualidade dos registros de uma unidade não resolve a limitação da abrangência.",
        "Aumentar o número de cópias não amplia a cobertura."
      ]
    }
  ],
  "sources": [
    "https://portal.tcu.gov.br/data/files/33/04/2C/3A/C1DEF610F5680BF6F18818A8/ISSAI_400_principios%20fundamentais_auditoria_conformidade.pdf"
  ]
},
 "D58.M04":{
  "id": "D58.M04",
  "topic": "D58.M04.T01",
  "title": "Pedido de informação e motivo do requerente",
  "concept": "O art. 10 da Lei de Acesso à Informação exige identificação de quem pede e especificação da informação requerida. Seu § 3º veda exigir os motivos de um pedido de informação de interesse público.",
  "steps": [
    "Separe a identidade do requerente do objeto da solicitação.",
    "Verifique se o conteúdo solicitado pode ser localizado.",
    "Distinga a pergunta “qual documento?” da pergunta “para que você o quer?”."
  ],
  "example": "Esclarecer se a pessoa busca a ata de março ou abril ajuda a localizar a informação. Exigir que prove uma finalidade acadêmica para acessar ata de interesse público acrescentaria requisito indevido.",
  "trap": "Dispensar motivação do pedido não extingue restrições legais de acesso nem dispensa especificar o que está sendo solicitado.",
  "tip": "Pergunte se o campo ajuda a identificar o pedido ou se exige justificar a intenção de quem pede.",
  "questions": [
    {
      "prompt": "Para receber pedido de informação de interesse público, um formulário exige que a pessoa explique por que precisa dos dados. Qual é o ajuste adequado?",
      "options": [
        "Exigir também uma carta de recomendação",
        "Eliminar a descrição do conteúdo solicitado",
        "Substituir o motivo por prova de interesse profissional",
        "Remover a exigência de motivação"
      ],
      "answer": 3,
      "why": [
        "Acrescenta nova barreira sem respaldo no caso.",
        "A especificação da informação é requisito do pedido.",
        "Continua exigindo justificativa para obter informação pública.",
        "O art. 10, § 3º, veda condicionar o pedido à apresentação de motivos."
      ]
    },
    {
      "prompt": "Um órgão recebe a mensagem “quero aquela ata” sem outra referência. Que pergunta busca especificar o objeto, preservando a regra da LAI?",
      "options": [
        "De qual reunião ou período é a ata solicitada?",
        "Que vantagem pessoal você espera obter?",
        "Qual é o seu projeto de pesquisa para usar essa ata?",
        "Por que a ata é importante para você?"
      ],
      "answer": 0,
      "why": [
        "O esclarecimento delimita o documento e permite localizá-lo.",
        "A pergunta investiga a motivação.",
        "Exige informação sobre a finalidade do pedido.",
        "A importância pessoal não identifica o documento."
      ]
    }
  ],
  "sources": [
    "https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2011/lei/l12527.htm"
  ]
},
 "D59.M04":{
  "id": "D59.M04",
  "topic": "D59.M04.T01",
  "title": "Escolher a avaliação pelo momento da decisão",
  "concept": "A análise ex ante examina o problema e as alternativas antes da implementação. A avaliação ex post pode examinar uma política já em curso ou encerrada, sua execução e os resultados observados.",
  "steps": [
    "Localize a intervenção que será avaliada.",
    "Verifique se ela já começou ou se ainda é uma proposta.",
    "Identifique que decisão se pretende apoiar com a análise."
  ],
  "example": "Estimar a demanda antes de lançar uma linha de ônibus apoia o desenho inicial. Conferir os horários realizados após seis meses informa ajustes de operação. São perguntas sobre etapas diferentes.",
  "trap": "Uma avaliação ex post pode medir execução sem demonstrar impacto causal. Um relatório posterior não resolve sozinho o que teria ocorrido sem a política.",
  "tip": "Pergunte “já há execução a observar?”. Ao avaliar uma expansão futura, separe-a da fase atual do programa.",
  "questions": [
    {
      "prompt": "Antes de lançar uma bolsa de estudos, a equipe compara alternativas de público-alvo e estima custos. Como classificar essa análise?",
      "options": [
        "Ex ante",
        "Ex post da execução",
        "Medição da cobertura efetivamente alcançada",
        "Avaliação dos efeitos observados entre beneficiários"
      ],
      "answer": 0,
      "why": [
        "Ela informa o desenho antes da implementação da bolsa.",
        "O programa ainda não começou.",
        "Só há projeções da proposta.",
        "Ainda não há beneficiários registrados."
      ]
    },
    {
      "prompt": "Um programa existe há três anos. A gestão examina sua execução passada e estima o custo de uma nova etapa ainda não implantada. Como distinguir as análises?",
      "options": [
        "Ambas ex ante porque ainda haverá decisões futuras",
        "Ambas ex post porque o programa original já existe",
        "Ex post da execução atual e ex ante da expansão",
        "Avaliação causal comprovada das duas etapas"
      ],
      "answer": 2,
      "why": [
        "A existência de decisões futuras não apaga a execução observada.",
        "A nova etapa ainda será desenhada.",
        "O primeiro objeto já está em funcionamento e o segundo continua em planejamento.",
        "Estimar o custo futuro não mede impacto causal."
      ]
    }
  ],
  "sources": [
    "https://www.gov.br/casacivil/pt-br/assuntos/governanca/avaliacao-de-politicas"
  ]
},
 "D60.M01":{
  "id": "D60.M01",
  "topic": "D60.M01.T03",
  "title": "Participação estratégica e operacional no Susp",
  "concept": "O art. 9º da Lei 13.675/2018 identifica integrantes estratégicos e operacionais do Sistema Único de Segurança Pública. Entre os estratégicos estão entes federativos por seus Executivos e conselhos de segurança pública e defesa social. O rol operacional inclui as polícias civis e os corpos de bombeiros militares.",
  "steps": [
    "Separe o ente político do órgão que executa atividades.",
    "Confira a categoria nos §§ 1º e 2º do art. 9º.",
    "Ao analisar atuação conjunta, observe os limites das competências de cada integrante no art. 10."
  ],
  "example": "Um estado participa por seu Poder Executivo na dimensão estratégica. A polícia civil desse estado está na lista operacional. A vinculação ao mesmo estado não transforma as duas categorias em uma só.",
  "trap": "Atuar em conjunto não cria equivalência irrestrita de atribuições entre órgãos.",
  "tip": "Leia primeiro o nome completo da instituição. Um conselho e uma corporação podem participar do mesmo sistema em papéis distintos.",
  "questions": [
    {
      "prompt": "Qual dos seguintes integrantes consta da categoria estratégica do Susp no art. 9º, § 1º, da Lei 13.675/2018?",
      "options": [
        "Polícia Rodoviária Federal",
        "Corpo de Bombeiros Militar",
        "Polícia Civil",
        "Conselho de Segurança Pública e Defesa Social"
      ],
      "answer": 3,
      "why": [
        "É integrante operacional pelo § 2º.",
        "A corporação aparece na categoria operacional.",
        "Figura no rol do § 2º.",
        "Os conselhos estão previstos no inciso II do § 1º."
      ]
    },
    {
      "prompt": "Uma proposta afirma que a integração prevista no art. 10 do Susp autoriza qualquer participante a assumir todas as atribuições dos demais. Qual avaliação é adequada?",
      "options": [
        "A integração cria um único órgão com atribuições idênticas.",
        "A simples participação no sistema substitui a lei de cada instituição.",
        "O intercâmbio de informações impede qualquer ação conjunta.",
        "A atuação integrada respeita as competências de cada participante."
      ],
      "answer": 3,
      "why": [
        "Cooperação não unifica as competências dessa forma.",
        "A lei do sistema mantém limites próprios de atuação.",
        "A integração admite coordenação de atividades.",
        "O art. 10 preserva esses limites mesmo quando há coordenação entre órgãos."
      ]
    }
  ],
  "sources": [
    "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13675.htm"
  ]
}
}
