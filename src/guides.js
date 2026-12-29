// Entradas curtas para explorar antes da aula, sem pontuação nem efeito na aprovação.
// Cada comentário de check.feedback acompanha a alternativa de mesmo índice.
export const guides = {
  'D01.M01': {
    goal: 'Organizar palavras em ordem alfabética, como em uma lista de arquivos.',
    steps: [
      'Compare duas palavras por vez, da esquerda para a direita.',
      'Avance uma letra de cada vez até encontrar uma diferença.',
      'A letra que vem antes no alfabeto indica a primeira palavra. Se uma palavra terminar antes da diferença, ela vem primeiro.'
    ],
    example: 'Em um arquivo, qual pasta vem primeiro, “ficha” ou “fila”?',
    why: 'As duas começam com “fi”. Na terceira posição, compare “c” com “l”. Como “c” vem antes de “l”, a pasta “ficha” vem primeiro.',
    glossary: [
      ['Ordem alfabética', 'Sequência que segue a ordem das letras do alfabeto.'],
      ['Verbete', 'Entrada de um dicionário com a palavra e as informações sobre ela.']
    ],
    check: {
      prompt: 'Qual palavra vem primeiro em ordem alfabética?',
      choices: ['Caneta', 'Caixa', 'Carta'],
      correct: 1,
      feedback: [
        'Todas começam com “ca”. O “n” de “caneta” vem depois do “i” de “caixa”.',
        'A terceira letra resolve a dúvida. O “i” de “caixa” vem antes do “n” e do “r”.',
        'Depois de “ca”, aparece o “r”. Ele vem depois do “i” de “caixa” e do “n” de “caneta”.'
      ]
    }
  },
  'D01.M02': {
    goal: 'Separar uma palavra em sílabas e reconhecer a sílaba pronunciada com mais força.',
    steps: [
      'Pense em como você diria a palavra em uma conversa.',
      'Separe a palavra em partes que você pronuncia de uma só vez.',
      'Junte as partes de novo e perceba qual delas recebe destaque.'
    ],
    example: 'Em “papel”, qual é a sílaba mais forte?',
    why: 'A divisão é “pa-pel”. Ao dizer a palavra inteira, a voz destaca “pel”. Uma sílaba pode ser forte mesmo sem acento escrito.',
    glossary: [
      ['Sílaba', 'Parte da palavra pronunciada em um só impulso de voz.'],
      ['Sílaba tônica', 'Sílaba que recebe mais destaque quando pronunciamos uma palavra.']
    ],
    check: {
      prompt: 'Em “saúde”, a divisão é “sa-ú-de”. Qual é a sílaba tônica?',
      choices: ['sa', 'de', 'ú'],
      correct: 2,
      feedback: [
        'A primeira sílaba inicia a palavra. O destaque da pronúncia vem logo depois, no “ú”.',
        '“De” fecha a palavra. Volte à sílaba do meio, “ú”, que recebe o destaque.',
        'O “ú” forma uma sílaba sozinho e recebe a maior força da voz em “saúde”.'
      ]
    }
  },
  'D01.M03': {
    goal: 'Escolher entre “há” e “a” para indicar tempo em um aviso.',
    steps: [
      'Identifique se o aviso conta algo que já aconteceu ou indica quanto tempo falta.',
      'Se o intervalo já passou, experimente trocar “há” por “faz”.',
      'Se o aviso indica quanto tempo falta, use “a” na expressão “daqui a”.'
    ],
    example: 'Qual palavra entra depois de “chegou” na frase “O pedido chegou … três dias”?',
    why: 'O pedido já chegou. Podemos dizer “Faz três dias que o pedido chegou”. Por isso, usamos “há” em “O pedido chegou há três dias”.',
    glossary: [
      ['Tempo decorrido', 'Intervalo que já passou desde um acontecimento.'],
      ['Prazo', 'Tempo disponível para concluir uma ação.']
    ],
    check: {
      prompt: 'O prazo ainda está aberto. Que palavra entra entre “daqui” e “dois dias” em “O prazo termina daqui … dois dias”?',
      choices: ['a (sem acento)', 'há (com agá e acento agudo)', 'à (com acento grave)'],
      correct: 0,
      feedback: [
        'Faltam dois dias para o fim do prazo. A expressão é “daqui a dois dias”.',
        '“Há dois dias” indica tempo que já passou. Aqui ainda faltam dois dias, então usamos “daqui a”.',
        'Em “daqui a dois dias”, o “a” fica sozinho. Não há artigo feminino antes de “dois dias” para formar “à”.'
      ]
    }
  },
  'D02.M01': {
    goal: 'Encontrar a informação de um aviso que vale para a sua situação.',
    steps: [
      'Identifique o serviço ou a ação que a pergunta menciona.',
      'Localize no aviso a frase sobre esse serviço.',
      'Confira se o dia, o horário e as condições dessa frase servem para você.'
    ],
    example: 'O aviso diz “Inscrições na segunda-feira. Entrega de crachás na terça-feira”. Você já fez a inscrição. Quando pode buscar o crachá?',
    why: 'A ação é buscar o crachá. A frase “Entrega de crachás na terça-feira” informa o dia dessa etapa. A segunda-feira é o dia da inscrição.',
    glossary: [
      ['Condição', 'Algo que precisa acontecer para a regra valer.'],
      ['Exceção', 'Situação em que a regra habitual muda.']
    ],
    check: {
      prompt: '“O balcão abre às 8h. Às sextas-feiras, abre às 10h. Fecha sempre às 16h.” A que horas o balcão abre na sexta-feira?',
      choices: ['Às 10h', 'Às 8h', 'Às 16h'],
      correct: 0,
      feedback: [
        'O dia pedido tem uma regra própria. A frase “Às sextas-feiras, abre às 10h” dá a resposta.',
        'O balcão costuma abrir às 8h. A segunda frase traz a exceção de sexta-feira, com abertura às 10h.',
        'Às 16h o balcão fecha. A pergunta pede a abertura, que na sexta-feira acontece às 10h.'
      ]
    }
  },
  'D02.M02': {
    goal: 'Distinguir o assunto de um texto da ideia que o autor defende.',
    steps: [
      'Pergunte “Sobre o que o texto fala?”',
      'Depois pergunte “O que o autor quer que eu aceite ou faça?”',
      'Localize a frase que justifica essa posição.'
    ],
    example: '“A praça precisa de mais bancos. Hoje muitos visitantes ficam de pé enquanto aguardam o ônibus.” Qual é a proposta?',
    why: 'O assunto é a praça. A proposta é instalar mais bancos. A segunda frase explica o motivo para isso.',
    glossary: [
      ['Tema', 'Assunto de que o texto trata.'],
      ['Tese', 'Ideia que o autor procura defender com argumentos.']
    ],
    check: {
      prompt: '“A sala de estudos deve abrir aos sábados. Muitos alunos trabalham de segunda a sexta.” O que o texto defende?',
      choices: ['Muitos alunos trabalham durante a semana.', 'A sala já abre aos sábados.', 'A sala deveria abrir aos sábados.'],
      correct: 2,
      feedback: [
        'Esse é o motivo apresentado. A mudança que o autor defende é abrir a sala aos sábados.',
        '“Deve abrir” expressa uma proposta. O texto não informa que a sala já abre nesse dia.',
        'A primeira frase apresenta a proposta. A segunda explica por que o sábado pode ajudar quem trabalha.'
      ]
    }
  },
  'D05.M01': {
    goal: 'Montar um roteiro para responder a todos os pedidos de uma questão escrita.',
    steps: [
      'Localize as palavras que dizem o que fazer, como “liste” ou “explique”.',
      'Reserve um espaço no rascunho para cada pedido.',
      'Escolha uma informação do enunciado para sustentar cada resposta.'
    ],
    example: '“A sala tem 20 lugares e há 25 inscritos. Identifique o problema e proponha uma solução.” O que precisa entrar no roteiro?',
    why: 'O primeiro pedido é identificar o problema. Faltam 5 lugares, pois 25 menos 20 dá 5. O segundo é propor uma solução, como reservar uma sala com pelo menos 25 lugares.',
    glossary: [
      ['Comando', 'Trecho que informa o que você precisa fazer.'],
      ['Roteiro', 'Lista curta das ideias que vão entrar na resposta, na ordem escolhida.']
    ],
    check: {
      prompt: '“Descreva uma mudança na biblioteca e explique seu benefício.” Qual roteiro cobre os dois pedidos?',
      choices: ['Listar duas mudanças sem explicá-las.', 'Apresentar a mudança e explicar como ela ajuda o leitor.', 'Contar a história da biblioteca.'],
      correct: 1,
      feedback: [
        'Uma mudança basta. Use o espaço da segunda para explicar o benefício da primeira.',
        'O roteiro reserva uma parte para a mudança e outra para o efeito positivo dela. Os dois pedidos estão presentes.',
        'A história pode dar contexto. O comando pede uma mudança concreta e o benefício que ela traz.'
      ]
    }
  },
  'D05.M02': {
    goal: 'Defender uma posição com uma razão clara e manter a mesma ideia até a conclusão.',
    steps: [
      'Escreva em uma frase o que você defende.',
      'Complete a frase com “porque” e apresente uma razão.',
      'Releia o final e confira se a conclusão combina com essa razão.'
    ],
    example: '“O prédio precisa de placas em cada corredor.” Como justificar essa proposta?',
    why: 'Uma razão possível é ajudar quem visita o prédio pela primeira vez. “As placas devem indicar os setores em cada corredor, porque assim o visitante sabe onde virar.” O fim da frase mostra como as placas ajudariam.',
    glossary: [
      ['Argumento', 'Razão que dá apoio à ideia defendida.'],
      ['Conclusão', 'Fecho que reúne o que foi demonstrado no texto.']
    ],
    check: {
      prompt: '“O refeitório deveria informar os ingredientes dos pratos.” Qual frase explica uma utilidade dessa medida?',
      choices: ['A lista permite conferir os ingredientes antes de escolher o prato.', 'O refeitório deveria divulgar essa informação.', 'O refeitório fica ao lado da entrada.'],
      correct: 0,
      feedback: [
        'A frase explica uma ação concreta que a informação permite. Essa razão sustenta a proposta.',
        'A frase repete a proposta. Acrescente o que a pessoa consegue fazer ao conhecer os ingredientes.',
        'A localização ajuda a encontrar o refeitório. Falta explicar para que serve a lista de ingredientes.'
      ]
    }
  },
  'D05.M03': {
    goal: 'Fazer uma comparação curta que deixe claro o que mudou, quanto mudou e em qual período.',
    steps: [
      'Anote o que está sendo medido e a unidade usada.',
      'Ligue cada valor ao grupo ou ao período correto.',
      'Escreva o resultado da comparação com a unidade de medida.'
    ],
    example: 'Na segunda-feira, a espera média foi de 18 minutos. Na terça-feira, foi de 12 minutos. Como resumir a mudança?',
    why: 'A diferença é 18 menos 12, ou seja, 6 minutos. Como o segundo valor é menor, podemos escrever “De segunda para terça, a espera média diminuiu 6 minutos”.',
    glossary: [
      ['Unidade de medida', 'A referência que dá sentido ao número, como minuto, metro ou litro.'],
      ['Diferença', 'Distância entre dois valores, calculada aqui tirando o menor do maior.']
    ],
    check: {
      prompt: 'Uma oficina recebeu 8 pessoas em maio e 11 em junho. Qual frase compara os meses sem acrescentar suposições?',
      choices: ['Em junho, a oficina recebeu 11 pessoas a mais que em maio.', 'A divulgação fez o público crescer em junho.', 'De maio para junho, o público aumentou em 3 pessoas.'],
      correct: 2,
      feedback: [
        'Onze é o público total de junho. Para achar o aumento, tire as 8 pessoas de maio das 11 de junho.',
        'Os dados mostram aumento. Para identificar a causa, precisaríamos de informações sobre a divulgação e outros fatores.',
        'O texto identifica os dois meses, o sentido da mudança e a diferença. Onze menos oito dá três pessoas.'
      ]
    }
  },
  'D05.M04': {
    goal: 'Escolher uma solução que respeite todas as condições de um caso.',
    steps: [
      'Liste o que precisa ser atendido.',
      'Confira cada opção contra uma condição de cada vez.',
      'Justifique a escolha e indique o que ainda precisa ser confirmado.'
    ],
    example: 'Uma palestra para 30 pessoas exige uma sala com projetor. A sala A tem 40 lugares e nenhum projetor. A sala B tem 32 lugares e projetor. Qual escolher?',
    why: 'A sala B atende às duas condições. Há espaço para as 30 pessoas e existe projetor. Antes do evento, vale confirmar se o equipamento funciona.',
    glossary: [
      ['Restrição', 'Condição que limita as escolhas possíveis.'],
      ['Risco', 'Algo que pode acontecer e afetar a solução escolhida.']
    ],
    check: {
      prompt: 'Um grupo de 12 pessoas precisa sair junto até as 9h. Os lugares indicados são para passageiros. Qual veículo atende ao pedido?',
      choices: ['15 lugares, saída às 10h.', '12 lugares, saída às 9h.', '10 lugares, saída às 8h.'],
      correct: 1,
      feedback: [
        'Há lugares suficientes. O horário de saída passa em uma hora do limite permitido.',
        'Há um lugar para cada pessoa. Sair às 9h respeita o limite “até as 9h”.',
        'O horário atende ao pedido. Só há 10 lugares para 12 pessoas, então duas ficariam sem lugar.'
      ]
    }
  },
  'D05.M05': {
    goal: 'Revisar uma frase para que ela afirme apenas o que os dados permitem concluir.',
    steps: [
      'Localize no texto palavras amplas como “todos”, “sempre” e “nunca”.',
      'Verifique quem foi ouvido e o que foi medido.',
      'Reescreva a frase com o grupo correto e confira os números.'
    ],
    example: 'Das 20 pessoas entrevistadas, 18 aprovaram um serviço. A frase “Todos aprovaram o serviço” representa o resultado?',
    why: 'A palavra “todos” incluiria as 20 pessoas. O dado informa 18 aprovações. Uma versão precisa é “Entre as 20 pessoas entrevistadas, 18 aprovaram o serviço”.',
    glossary: [
      ['Critério', 'Ponto que você verifica durante a revisão, como a precisão dos dados.'],
      ['Generalização', 'Conclusão que estende uma observação a um grupo maior.']
    ],
    check: {
      prompt: 'Uma pesquisa ouviu 10 moradores de uma rua. Os 10 pediram iluminação. Qual frase respeita o alcance da pesquisa?',
      choices: ['O bairro inteiro pediu iluminação.', 'Os 10 moradores ouvidos pediram iluminação.', 'Só 10 moradores da rua querem iluminação.'],
      correct: 1,
      feedback: [
        'A pesquisa ouviu 10 moradores de uma rua. A opinião de todo o bairro permanece desconhecida.',
        'A frase identifica o grupo ouvido e descreve a resposta dessas 10 pessoas.',
        '“Só” exclui outras pessoas que também podem querer iluminação. A pesquisa não informa a opinião de quem ficou de fora.'
      ]
    }
  },
  'D08.M01': {
    goal: 'Descobrir quanto vale um algarismo pela posição que ele ocupa no número.',
    steps: [
      'Em um número inteiro, comece pelo último algarismo à direita. É a casa das unidades.',
      'Ande uma casa para a esquerda. Cada dezena vale 10 unidades.',
      'Ande mais uma casa para a esquerda. Cada centena vale 100 unidades.'
    ],
    example: 'Um arquivo tem 406 fichas. Quanto vale o 4 em 406?',
    why: 'Da direita para a esquerda, há 6 unidades, zero dezenas e 4 centenas. Imagine 4 caixas com 100 fichas cada e mais 6 fichas soltas. O 4 representa 400 fichas. Confira a soma de 400 com 6 para voltar a 406.',
    glossary: [
      ['Algarismo', 'Um dos dez símbolos que usamos para escrever números, de 0 a 9.'],
      ['Valor posicional', 'Quanto um algarismo representa na casa em que aparece.']
    ],
    check: {
      prompt: 'No número 530, quanto vale o algarismo 3?',
      choices: ['3 unidades', '300 unidades', '30 unidades'],
      correct: 2,
      feedback: [
        'O 3 valeria 3 unidades se estivesse na última casa à direita. Em 530, essa casa é do zero. O 3 ocupa a casa das dezenas.',
        'Trezentas unidades são 3 centenas. Em 530, o 5 ocupa a casa das centenas. O 3 está uma casa à direita, nas dezenas.',
        'O 3 ocupa a casa das dezenas. Três grupos de 10 formam 30. Somando 500 e 30, chegamos a 530.'
      ]
    }
  },
  'D08.M02': {
    goal: 'Decidir como usar a sobra de uma divisão em um problema do dia a dia.',
    steps: [
      'Anote quantos objetos existem e quantos cabem em cada grupo.',
      'Faça grupos completos e conte os objetos que sobraram.',
      'Confira se a pergunta pede apenas os grupos cheios ou espaço para todos os objetos.'
    ],
    example: 'Você precisa guardar 14 cadernos. Cada caixa comporta até 6. Qual é o menor número de caixas necessário?',
    why: 'A primeira caixa recebe 6 cadernos. A segunda recebe mais 6. Já guardamos 12. Os outros 2 precisam de uma terceira caixa. Confira o total somando 6, mais 6, mais 2.',
    glossary: [
      ['Quociente inteiro', 'Quantidade de grupos completos que a divisão permite formar.'],
      ['Resto', 'Quantidade que sobra depois de formar todos os grupos completos.']
    ],
    check: {
      prompt: 'Com 13 fichas, quantos pacotes completos de 5 fichas você consegue montar, no máximo?',
      choices: ['2 pacotes', '3 pacotes', '5 pacotes'],
      correct: 0,
      feedback: [
        'Dois pacotes usam 10 fichas. Sobram 3, e seriam necessárias mais 2 para completar outro pacote.',
        'Um terceiro pacote teria só 3 fichas. Como a pergunta pede pacotes completos de 5, conte apenas os dois cheios.',
        'Cinco é a quantidade de fichas em cada pacote. Retire 5 das 13 e depois mais 5. Você montou dois pacotes e sobraram 3 fichas.'
      ]
    }
  },
  'D08.M03': {
    goal: 'Reconhecer quando procurar a primeira coincidência entre dois ciclos.',
    steps: [
      'Marque o momento em que os dois eventos acontecem juntos.',
      'Conte os próximos intervalos de cada evento em uma lista separada.',
      'Procure o primeiro tempo positivo que aparece nas duas listas.'
    ],
    example: 'Dois alarmes tocaram juntos agora. Um se repete a cada 3 minutos e o outro a cada 4. Quando vão tocar juntos de novo?',
    why: 'O primeiro soa após 3, 6, 9 e 12 minutos. O segundo soa após 4, 8 e 12 minutos. O primeiro tempo que aparece nas duas listas é 12 minutos.',
    glossary: [
      ['Múltiplo', 'Número obtido ao multiplicar um número por um inteiro. Por exemplo, 12 é múltiplo de 3.'],
      ['Mínimo múltiplo comum (MMC)', 'Menor múltiplo positivo que os números têm em comum.']
    ],
    check: {
      prompt: 'Duas tarefas foram feitas hoje. Uma se repete a cada 2 dias e a outra a cada 5 dias. Daqui a quantos dias será a próxima coincidência?',
      choices: ['5 dias', '7 dias', '10 dias'],
      correct: 2,
      feedback: [
        'Em 5 dias acontece a segunda tarefa. A primeira acontece em 2, 4, 6, 8 e 10 dias. Procure um desses números na sequência de 5 em 5.',
        'Sete é a soma de 2 com 5. As tarefas começam juntas e cada uma segue seu próprio intervalo. A primeira coincidência é em 10 dias.',
        'De 2 em 2 chegamos a 10. De 5 em 5 chegamos a 10 também. Esse é o primeiro encontro depois de hoje.'
      ]
    }
  },
  'D08.M04': {
    goal: 'Ler uma fração e reconhecer a mesma parte em número decimal e porcentagem.',
    steps: [
      'Identifique o todo e confira se as partes têm o mesmo tamanho.',
      'Conte quantas partes foram escolhidas e quantas existem ao todo.',
      'Divida a quantidade escolhida pelo total. Multiplique o resultado por 100 para obter o valor em porcentagem.'
    ],
    example: 'Uma barra de progresso tem 4 partes iguais. Três já foram preenchidas. Quanto foi concluído?',
    why: 'São 3 partes de um total de 4. Escrevemos 3/4, ou três quartos. Dividindo 3 por 4, obtemos 0,75. Multiplicando por 100, chegamos a 75%. Cada parte vale 25% e as três juntas valem 75%.',
    glossary: [
      ['Numerador', 'Número de cima da fração. Na barra, ele indica quantas partes foram preenchidas.'],
      ['Denominador', 'Número de baixo da fração. Na barra, ele indica em quantas partes iguais o todo foi dividido.']
    ],
    check: {
      prompt: 'Uma barra tem 10 partes iguais. Cinco estão preenchidas. Qual porcentagem da barra foi preenchida?',
      choices: ['50%', '10%', '5%'],
      correct: 0,
      feedback: [
        'Cinco de 10 partes formam metade da barra. A metade de 100 é 50, então a barra está 50% preenchida.',
        'Dez por cento é o valor de uma parte. Como 5 partes foram preenchidas, conte cinco vezes 10%.',
        'Cinco é o número de partes preenchidas entre 10. Para expressar a mesma parte entre 100, multiplique os dois números por 10.'
      ]
    }
  }
}
