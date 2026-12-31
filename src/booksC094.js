// Apostilas complementares de D41 a D60. Edição 1, consulta em 30/12/2026.
// Situações e questões autorais para estudo. Revisão especializada pendente.
export const booksC094 = {
  "D41.M04.T01": {
    title: "O lugar dos tratados de direitos humanos no direito brasileiro",
    intro: "Uma lei brasileira e um tratado podem oferecer respostas incompatíveis ao mesmo problema. Antes de escolher a norma aplicável, precisamos verificar se o Brasil se vinculou ao instrumento, o que ele protege e como ocorreu sua aprovação. A data da lei, isoladamente, deixa essas três perguntas em aberto.",
    sections: [
      ["Do compromisso internacional ao direito interno","Uma declaração internacional, a assinatura de um tratado e a incorporação de suas obrigações ao ordenamento interno são fatos diferentes. No percurso usual brasileiro, o Executivo negocia e assina, o Congresso Nacional aprecia o texto e o Executivo pode ratificá-lo. É preciso conferir também a entrada em vigor para o Brasil e a promulgação interna. A aprovação parlamentar, sozinha, não permite reconstruir todas essas etapas.","O art. 5º, § 2º, da Constituição mantém o catálogo de direitos fundamentais aberto a outros direitos provenientes, entre outras fontes, de tratados dos quais o Brasil seja parte. O § 3º trata de outra pergunta, a força normativa de determinado instrumento de direitos humanos."],
      ["Conte quatro votações separadamente","O § 3º exige dois turnos na Câmara e dois no Senado, com no mínimo três quintos dos votos dos membros da respectiva Casa em cada deliberação. A fração incide sobre os membros, ainda que haja ausências. Votos excedentes de um turno não cobrem insuficiência em outro.","Cumprido o rito e presente o conteúdo de direitos humanos, o tratado adquire equivalência a emenda constitucional. A Convenção sobre os Direitos das Pessoas com Deficiência e seu Protocolo Facultativo ilustram esse caminho. O Decreto Legislativo 186/2008 registra expressamente o fundamento constitucional da aprovação."],
      ["Quando o tratado fica acima da lei ordinária","No julgamento do RE 466.343 pelo Plenário do STF em 3 de dezembro de 2008, sobre prisão civil, prevaleceu a orientação de que os tratados de direitos humanos incorporados sem o rito especial ocupam posição supralegal. Situam-se abaixo da Constituição e acima da legislação ordinária.","Nesse recorte, uma lei ordinária incompatível tem sua aplicação afastada no ponto de conflito. É preciso identificar a obrigação convencional aplicável e demonstrar a incompatibilidade. Uma diferença de redação pode admitir interpretação que respeite os dois textos."]
    ],
    glossary: [
      ["Ratificação","Ato pelo qual o Estado confirma, no plano internacional, seu consentimento em se vincular ao tratado."],
      ["Quórum de aprovação","Número de votos favoráveis exigido para aprovar a matéria."]
    ],
    table: {
      caption: "Questões jurídicas diferentes em torno de um tratado",
      headers: ["Pergunta","Elemento que decide","Conclusão possível"],
      rows: [
        ["Está no catálogo aberto de proteção?","Direito assegurado por tratado de que o Brasil participe","Examinar o art. 5º, § 2º"],
        ["Equivale a emenda?","Matéria de direitos humanos e quatro deliberações qualificadas","Aplicar o § 3º"],
        ["Foi incorporado sem esse rito?","Matéria de direitos humanos e incorporação regular","Aplicar a orientação supralegal do STF"]
      ]
    },
    examples: [
      ["Uma Casa com 81 membros registra 48 votos favoráveis entre 65 presentes. Atingiu três quintos dos membros?","Calcule 81 × 3 ÷ 5 = 48,6. Como os votos são inteiros, são necessários 49. Faltou um voto.","A multiplicação cruzada confirma que 48 × 5 = 240 é menor que 81 × 3 = 243."],
      ["Uma lei posterior restringe uma proteção de tratado supralegal aplicável. Suponha incompatibilidade incontornável. Basta usar a lei mais recente?","A sucessão no tempo não supera a diferença de hierarquia. Afasta-se a aplicação da restrição ordinária conflitante.","A conclusão depende da supralegalidade já demonstrada e alcança o ponto incompatível. Não permite descartar toda a lei."]
    ],
    trap: "Não atribua automaticamente a um tratado de cooperação comercial a hierarquia dos instrumentos de direitos humanos. Confirme a matéria antes de contar votos.",
    quiz: {
      prompt: "Um relatório hipotético sobre um tratado de direitos humanos indica aprovação unânime em sessão conjunta única. Qual dado ainda impede reconhecer equivalência a emenda pelo rito constitucional?",
      options: [
        ["A falta de uma decisão individual de ministro do STF.","A conferência do rito decorre da Constituição. Uma decisão ministerial não substitui a votação parlamentar."],
        ["A ausência de um prazo de cinco anos desde a assinatura.","O art. 5º, § 3º, não condiciona essa hierarquia ao tempo decorrido."],
        ["A falta dos dois turnos em cada uma das Casas.","O consenso em uma sessão não documenta as quatro deliberações exigidas pela Constituição."],
        ["A inexistência de referendo popular sobre o tratado.","A regra de equivalência exige votação parlamentar qualificada e dispensa essa condição adicional."]
      ],
      answer: 2
    },
    sources: [
      ["Constituição Federal de 1988, arts. 5º, §§ 2º e 3º, 49, I, e 84, VIII","https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm"],
      ["Congresso Nacional, Decreto Legislativo 186/2008, art. 1º","https://www.planalto.gov.br/ccivil_03/congresso/dlg/dlg-186-2008.htm"],
      ["STF, Plenário, RE 466.343 e RE 349.703, notícia do julgamento de 03/12/2008","https://noticias.stf.jus.br/postsnoticias/stf-restringe-a-prisao-civil-por-divida-a-inadimplente-de-pensao-alimenticia/"]
    ]
  },
  "D42.M05.T01": {
    title: "Quem decidiu e o que terminou no processo civil?",
    intro: "Imagine uma ação com dois pedidos. O juiz já pode reconhecer a obrigação de entregar um documento, mas ainda precisa ouvir testemunhas para avaliar o pedido de indenização. Há uma decisão sobre o mérito e o processo continua. A aparente contradição desaparece quando separamos o conteúdo da decisão, seu efeito no procedimento e a composição do órgão julgador.",
    sections: [
      ["O percurso que dá sentido a cada ato","Na petição inicial, o autor expõe os fatos e os fundamentos de sua pretensão e formula o pedido. No procedimento comum, se a demanda puder prosseguir, a citação chama o réu para integrar a relação processual. O momento da resposta depende do itinerário previsto pelo Código de Processo Civil, inclusive da realização ou dispensa de audiência de conciliação ou mediação.","A contestação concentra, em regra, a defesa do réu. Depois do contraditório, o juiz pode encontrar uma questão pronta para julgamento ou pontos que ainda exigem prova. No saneamento, organiza o que precisa ser resolvido e a atividade probatória. A sequência varia porque nem toda causa exige instrução completa.","A intimação dá ciência a alguém de atos e termos do processo. Um réu já integrado ao processo pode receber várias intimações. Esse contraste ajuda a entender por que o comando de um exercício sobre prazo deve indicar de qual comunicação se trata e como ocorreu."],
      ["O que torna um pronunciamento uma sentença","Pela regra geral do art. 203, § 1º, ressalvados os procedimentos especiais, a sentença reúne fundamento e efeito. O juiz adota uma das hipóteses dos arts. 485 ou 487 e encerra a fase cognitiva do procedimento comum ou extingue a execução. A fase cognitiva é aquela em que o juízo examina o conflito e define a resposta jurídica.","O art. 485 abrange hipóteses de encerramento sem resolução do mérito, como a extinção por ausência de legitimidade. Já o art. 487 inclui o acolhimento ou a rejeição do pedido. Em ambos os caminhos pode haver sentença. Após uma condenação, ainda poderá ser preciso cumprir a obrigação, inclusive por meio do cumprimento de sentença. Encerrar uma fase não significa que todos os atos futuros foram dispensados."],
      ["A decisão que resolve apenas parte do conflito","Se o juiz decide uma questão e o pronunciamento não se enquadra no conceito de sentença, o art. 203, § 2º, o classifica como decisão interlocutória. É o que se observa, por exemplo, ao conceder tutela provisória incidental e determinar o prosseguimento da causa.","Há um caso mais exigente. Pelo art. 356, o juiz pode resolver parte do mérito se um pedido ou parcela dele ficar incontroverso ou já estiver em condições de julgamento imediato. A fase de conhecimento prossegue quanto ao restante. O próprio § 5º prevê agravo de instrumento contra essa decisão. Esse dispositivo permite conferir a classificação do caso de abertura.","Um despacho impulsiona o processo sem resolver questão litigiosa. Atos meramente ordinatórios, como a juntada de documento, independem de despacho e podem ser praticados pelo servidor, com revisão pelo juiz quando necessária. A mera movimentação dos autos no sistema não equivale a uma decisão judicial."],
      ["Um processo no tribunal pode ter decisões individuais","O relator recebe atribuições para conduzir o recurso e, em hipóteses legais, pode decidir individualmente. O ato decisório praticado por ele sozinho é monocrático. Quando o órgão colegiado do tribunal julga, o julgamento é um acórdão, conforme o art. 204. Unanimidade e maioria são maneiras de formar o resultado colegiado.","Observe quem efetivamente deliberou. A indicação de um único redator no documento não demonstra que ele tenha decidido sozinho. Uma certidão de julgamento que registra votos de uma turma permite reconhecer o colegiado mesmo quando o texto final está sob responsabilidade de uma pessoa."],
      ["A contagem exige um ponto de partida correto","Em prazos processuais fixados em dias por lei ou pelo juiz, contam-se apenas os dias úteis. Em regra, exclui-se o dia do começo e inclui-se o dia do vencimento. Para chegar ao dia do começo, identifique a modalidade de comunicação e a regra aplicável, como as do art. 231. Data de disponibilização eletrônica e data de publicação podem ser diferentes.","Uma questão pode fornecer diretamente o dia do começo e informar que não há feriados, suspensões ou indisponibilidade do sistema. Nesse caso, marque cada dia útil seguinte. Se a questão estiver tratando de prazo material, como uma hipótese de prescrição, a regra de dias úteis do art. 219 não basta."]
    ],
    glossary: [
      ["Mérito","Objeto da pretensão submetida ao juízo, que pode comportar parcelas separáveis."],
      ["Contraditório","Possibilidade efetiva de conhecer, responder e influenciar a decisão sobre a matéria em debate."],
      ["Colegiado","Órgão em que a deliberação se forma pela atuação de mais de um julgador."]
    ],
    table: {
      caption: "Pistas para separar quatro pronunciamentos no recorte do CPC",
      headers: ["Ato","Dado decisivo","O que conferir"],
      rows: [
        ["Sentença","Termina a fase cognitiva comum ou extingue a execução","Fundamento nos arts. 485 ou 487 e eventual regra especial"],
        ["Decisão interlocutória","Resolve questão sem esse efeito terminativo","Mesmo uma parcela do mérito pode ser decidida"],
        ["Despacho","Impulsiona sem decidir questão","Distinguir de ato ordinatório de servidor"],
        ["Acórdão","Julgamento pelo colegiado do tribunal","Verificar a deliberação, ainda que só um julgador redija"]
      ]
    },
    examples: [
      ["O autor cobra duas parcelas independentes. A primeira é incontroversa e a segunda depende de perícia. O juiz julga apenas a primeira e determina a perícia. Qual é o ato?","O juiz resolve em definitivo parte do objeto discutido, mas mantém aberta a cognição quanto ao restante. Trata-se de decisão interlocutória de mérito parcial.","O art. 356, I e § 5º, contempla o pedido incontroverso e indica o agravo de instrumento. A necessidade de prova para a outra parcela afasta o encerramento da fase."],
      ["O dia legal do começo de um prazo processual de quatro dias é uma quinta-feira. A segunda-feira seguinte é feriado forense e não há outras intercorrências. Quando vence?","Exclua a quinta-feira. A sexta conta como primeiro dia. O fim de semana e a segunda-feira ficam fora. Terça é o segundo dia, quarta o terceiro e quinta o quarto.","Reconstrua a lista de dias computados. Sexta, terça, quarta e quinta perfazem quatro dias úteis, com inclusão do vencimento."],
      ["Uma câmara decide por votação unânime não conhecer de um recurso inadmissível. O resultado carece de julgamento do mérito recursal. Como classificá-lo?","O ato é acórdão. A câmara exerceu colegiadamente o juízo de admissibilidade, que impede avançar ao mérito naquele julgamento.","Retire a palavra “unânime” e preserve a indicação de que a câmara julgou. O elemento decisivo permanece."]
    ],
    trap: "Na prova, destaque verbos e sujeitos. “O relator apresentou voto” descreve uma participação no julgamento. “O relator, em decisão individual, não conheceu do recurso” identifica o responsável pela decisão. Confundir as duas ações altera a classificação.",
    quiz: {
      prompt: "A relatora, agindo sozinha, não conhece de recurso inadmissível. Interposto agravo interno, a turma examina a impugnação e mantém o resultado por maioria. Como se classificam os dois pronunciamentos em sequência?",
      options: [
        ["Despacho e sentença.","O primeiro ato resolve a admissibilidade. O segundo decorre de julgamento por colegiado de tribunal."],
        ["Decisão monocrática e acórdão.","O art. 932, III, ampara a decisão individual na hipótese descrita. No segundo momento a turma delibera, preenchendo o critério do art. 204."],
        ["Sentença e decisão interlocutória.","A decisão individual examinou um recurso no tribunal. O segundo julgamento foi da turma e segue o art. 204."],
        ["Dois acórdãos.","O mesmo desfecho em ambos os momentos não muda a composição do primeiro julgamento, que foi individual."]
      ],
      answer: 1
    },
    sources: [
      ["Código de Processo Civil, Lei 13.105/2015, arts. 203, 204, 219, 224, 231, 238, 269, 319, 334–337, 356–357, 485, 487, 932 e 1.021","https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2015/lei/l13105.htm"]
    ]
  },
  "D43.M02.T01": {
    title: "Quanto vale a garantia e qual é a base da conta?",
    intro: "O adicional é uma parcela que se soma a outra. Identificar a base dessa soma evita dois erros comuns em questões de direitos remuneratórios, calcular apenas o acréscimo quando se pede o total ou pagar novamente uma parcela já incluída no valor informado. Vamos trabalhar com situações hipotéticas de empregados abrangidos pelo art. 7º da Constituição.",
    sections: [
      ["A hora normal como unidade de comparação","Suponha que o exercício forneça o valor da hora normal e reconheça que houve trabalho extraordinário devido em dinheiro. O inciso XVI assegura, para o serviço extraordinário, pelo menos 50% acima da hora normal. Cada hora extra, nesse piso, vale a hora de referência inteira acrescida de metade dela.","Para separar as parcelas, multiplique a hora normal por 0,50 quando a pergunta pedir exclusivamente o adicional mínimo. Multiplique por 1,50 quando pedir a remuneração integral daquela hora. Só depois aplique o número de horas extraordinárias. A quantidade de horas, a base e o adicional aplicável podem variar de um caso para outro."],
      ["A fração das férias tem outra referência","No inciso XVII, a Constituição garante férias anuais remuneradas com pelo menos um terço a mais que o salário normal. Se o problema fornece uma base integral para o período, dividi-la por três fornece o acréscimo mínimo. O total resulta da soma da base com essa parcela.","Uma expressão como “total já acrescido do terço” indica o resultado da multiplicação por 4 ÷ 3. Para recuperar a base, multiplique o total por 3 ÷ 4. Descontar um terço do total daria outra resposta, pois a referência mudou."],
      ["O que fazer com a cláusula coletiva","O art. 7º, XXVI, reconhece convenções e acordos coletivos. O art. 8º, VI, estabelece a participação sindical nas negociações coletivas de trabalho. Em questão que apresenta cláusula válida, aplicável ao empregado, fixando adicional superior ao piso, use o percentual indicado para calcular o valor efetivamente devido no cenário.","Se o comando perguntar apenas pela garantia mínima constitucional, retorne ao índice do inciso XVI. Os exemplos pressupõem bases fixadas no enunciado e excluem reflexos, tributos, compensações de jornada e regimes diferenciados. Uma folha salarial real exige examinar outras normas e parcelas."]
    ],
    glossary: [
      ["Piso","Limite mínimo garantido para a parcela que está em exame."],
      ["Base de cálculo","Valor ao qual se aplica o percentual ou a fração indicada pela regra."]
    ],
    table: {
      caption: "Uma hora normal de R$ 40,00 e dois percentuais possíveis",
      headers: ["Pergunta","Operação","Resultado"],
      rows: [
        ["Adicional mínimo isolado","R$ 40,00 × 0,50","R$ 20,00"],
        ["Hora extra com adicional mínimo","R$ 40,00 + R$ 20,00","R$ 60,00"],
        ["Hora extra com cláusula válida de 75%","R$ 40,00 × 1,75","R$ 70,00"]
      ]
    },
    examples: [
      ["O total das férias integrais com o terço exato é R$ 4.800,00. Quanto corresponde apenas ao acréscimo?","As quatro partes iguais representam três partes de base e uma de adicional. O acréscimo é R$ 4.800,00 ÷ 4 = R$ 1.200,00.","A base de R$ 3.600,00 dividida por três reproduz R$ 1.200,00."],
      ["Um acordo aplicável eleva o adicional a 60%. Em três horas extras, quanto se recebe acima do mínimo constitucional se a hora normal vale R$ 25,00?","A diferença é 60% − 50% = 10 pontos percentuais. Assim, R$ 25,00 × 0,10 × 3 = R$ 7,50 a mais.","As três horas valem R$ 120,00 pelo acordo e R$ 112,50 pelo piso. A diferença coincide."]
    ],
    trap: "Uma vantagem maior prevista em determinado acordo não altera o percentual escrito na Constituição para os demais empregados.",
    quiz: {
      prompt: "Uma pessoa trabalhou quatro horas extras remuneradas com adicional de 80% previsto em convenção aplicável. A hora normal vale R$ 15,00. Quanto representam exclusivamente os adicionais?",
      options: [
        ["R$ 48,00.","A parcela extra é R$ 15,00 × 0,80 = R$ 12,00 por hora. As quatro parcelas somam R$ 48,00."],
        ["R$ 108,00.","Esse resultado inclui os R$ 60,00 correspondentes ao valor normal das quatro horas."],
        ["R$ 30,00.","Esse seria o total dos adicionais se incidisse apenas o mínimo constitucional de 50%."],
        ["R$ 12,00.","Esse valor corresponde ao acréscimo de uma única hora extraordinária."]
      ],
      answer: 0
    },
    sources: [
      ["Constituição Federal de 1988, arts. 7º, XVI, XVII e XXVI, e 8º, VI","https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm"]
    ]
  },
  "D44.M02.T01": {
    title: "Do fato que gera a cobrança ao ente que pode instituí-la",
    intro: "Um município realiza uma obra, mantém uma equipe de fiscalização e cobra um imposto sobre imóveis urbanos. A mesma prefeitura pode aparecer nos três relatos, mas cada cobrança exige uma justificativa própria. O ponto de partida é a hipótese de incidência, a situação descrita em lei que, quando concretizada, faz nascer a obrigação tributária.",
    sections: [
      ["Quando importa a atuação estatal específica","No imposto, a obrigação independe de uma atividade estatal específica dirigida ao contribuinte. No IPTU, por exemplo, a hipótese gira em torno do imóvel urbano e do vínculo previsto em lei. Consertar a calçada da rua do contribuinte não é condição para cobrar o imposto.","Para a taxa, busque uma atuação estatal vinculada. Ela pode consistir no exercício regular do poder de polícia administrativa ou em serviço público específico e divisível. Especificidade exige que o serviço seja identificável. Divisibilidade permite individualizar sua utilização. A utilização potencial pressupõe serviço de uso compulsório efetivamente em funcionamento e posto à disposição."],
      ["Uma obra pode produzir dois limites diferentes","A contribuição de melhoria pressupõe obra pública da qual resulte valorização imobiliária. Pelo art. 81 do Código Tributário Nacional, a despesa realizada limita a arrecadação total e o acréscimo de valor de cada imóvel limita a cobrança individual. A despesa pública, sozinha, não prova que determinado imóvel ganhou valor.","A Constituição também disciplina espécies com características próprias. O empréstimo compulsório exige lei complementar da União e uma das hipóteses constitucionais, como despesa extraordinária decorrente de calamidade pública. Nas contribuições especiais, examine a finalidade constitucional e a competência específica. A palavra “contribuição” no nome da cobrança, isoladamente, deixa a análise incompleta."],
      ["O consumo na arquitetura da reforma","A EC 132/2023 introduziu o desenho constitucional do Imposto sobre Bens e Serviços, IBS, e da contribuição social sobre bens e serviços, CBS. A semelhança entre bases e regras desses tributos permite comparação, mas eles pertencem a espécies diferentes. O art. 156-A situa o IBS na competência compartilhada entre estados, Distrito Federal e municípios. A contribuição do art. 195, V, está na esfera federal.","O recorte aqui é constitucional. A identificação da competência não determina sozinha a alíquota, a arrecadação efetiva de um ano ou o calendário de extinção de tributos anteriores. Para esses comandos, observe a data do edital, o regime transitório e a legislação complementar correspondente."]
    ],
    glossary: [
      ["Poder de polícia administrativa","Atividade que disciplina ou limita direitos, interesses ou liberdades em função do interesse público, nos termos legais."],
      ["Competência tributária","Atribuição constitucional para instituir tributo dentro dos limites previstos."]
    ],
    table: {
      caption: "Três perguntas para avaliar uma cobrança municipal hipotética",
      headers: ["Fato alegado","Espécie a examinar","Evidência relevante"],
      rows: [
        ["Propriedade imobiliária urbana","Imposto","Situação do imóvel e sujeito previsto em lei"],
        ["Fiscalização sanitária regular","Taxa","Atividade de fiscalização no âmbito da atribuição local"],
        ["Valorização causada por obra pública","Contribuição de melhoria","Despesa, relação causal e valorização individual"]
      ]
    },
    examples: [
      ["Uma obra custa R$ 200.000,00. A valorização atribuível à obra em um imóvel é de R$ 6.000,00. Uma divisão por lote sugere cobrar R$ 8.000,00 desse proprietário. Qual limite foi ultrapassado?","A proposta excede o limite individual em R$ 8.000,00 − R$ 6.000,00 = R$ 2.000,00. O valor de R$ 6.000,00 é teto individual, sem determinar automaticamente o montante devido.","Mesmo se a soma das cobranças ficasse abaixo de R$ 200.000,00, o excesso individual persistiria."],
      ["Um parecer sugere cobrar taxa de serviço pela futura instalação de coleta individualizada. O serviço ainda não opera. Basta dizer que o uso será compulsório?","Falta serviço em efetivo funcionamento à disposição do contribuinte. A situação narrada não satisfaz a utilização potencial do art. 79.","Compare com a hipótese em que a coleta compulsória já opera e está disponível, embora um morador não a utilize. Nesse caso a análise da disponibilidade muda."]
    ],
    trap: "A descrição “cobrança sobre bens e serviços” pode se referir ao IBS ou à CBS. Verifique a espécie e o ente competente antes de concluir.",
    quiz: {
      prompt: "Qual associação preserva simultaneamente a espécie e a competência no texto constitucional acerca da tributação do consumo?",
      options: [
        ["IBS como contribuição social da União.","Essa alternativa transfere ao IBS a natureza e a esfera institucional da CBS."],
        ["CBS como imposto compartilhado por estados, Distrito Federal e municípios.","A competência compartilhada e a natureza de imposto identificam o IBS."],
        ["IBS como imposto de competência exclusiva dos estados.","O art. 156-A inclui também o Distrito Federal e os municípios."],
        ["CBS como contribuição social federal e IBS como imposto de competência compartilhada.","A Constituição separa as figuras nos arts. 195, V, e 156-A, ainda que o art. 149-B aproxime certas regras."]
      ],
      answer: 3
    },
    sources: [
      ["Constituição Federal de 1988, arts. 145, 148, 149, 149-B, 156, 156-A e 195, V, com a EC 132/2023","https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm"],
      ["Código Tributário Nacional, Lei 5.172/1966, arts. 16, 32 e 77 a 82","https://www.planalto.gov.br/ccivil_03/leis/l5172compilado.htm"]
    ]
  },
  "D45.M01.T01": {
    title: "Quem muda de lugar e quem assume a chefia?",
    intro: "O boletim de uma autarquia federal anuncia três alterações no quadro de pessoal. Uma servidora passará a trabalhar em outra unidade, um cargo será deslocado para outro órgão e a direção terá substituto durante as férias da titular. Para interpretar o boletim, é preciso separar a pessoa, a posição prevista na estrutura e o exercício temporário de responsabilidades.",
    sections: [
      ["A remoção segue o servidor","No regime federal da Lei 8.112/1990, a remoção desloca o servidor dentro do mesmo quadro. Pode ocorrer com ou sem mudança de sede. Assim, duas unidades situadas na mesma cidade podem participar de uma remoção.","O art. 36 distingue a decisão de ofício no interesse da Administração, o pedido apreciado a critério da Administração e hipóteses em que o deslocamento a pedido para outra localidade independe desse interesse. Neste último grupo, cada fundamento tem condições legais. Um pedido por motivo de saúde, por exemplo, exige comprovação por junta médica oficial e observância das pessoas abrangidas pela lei."],
      ["Na redistribuição, acompanhe o cargo","O art. 37 disciplina o deslocamento de cargo de provimento efetivo, ocupado ou vago, para outro órgão ou entidade do mesmo Poder. A lei exige apreciação prévia pelo órgão central do Sistema de Pessoal Civil da Administração Federal e condições como interesse da Administração, equivalência de vencimentos e compatibilidade das atribuições com a finalidade institucional do destino.","O objetivo de ajustar a força de trabalho às necessidades dos serviços explica por que a medida pode alcançar um cargo sem ocupante. Se o cargo estiver ocupado, a movimentação da pessoa pode aparecer no relato. O indício decisivo continua sendo a transferência do próprio cargo."],
      ["A substituição resolve uma necessidade de continuidade","O art. 38 prevê substitutos de titulares de direção ou chefia e de cargos de Natureza Especial. O regimento interno indica quem substitui. Em caso de omissão, deve haver designação prévia pelo dirigente máximo do órgão ou entidade.","No impedimento regulamentar do titular, o substituto assume as funções na forma legal. A condição temporária resolve o problema de continuidade da decisão administrativa. Não permite inferir, por si, ingresso em carreira, deslocamento de um cargo efetivo ou investidura permanente na chefia."]
    ],
    glossary: [
      ["Quadro de pessoal","Conjunto de posições de pessoal considerado na organização administrativa."],
      ["Sede","Município em que se localiza a repartição onde o servidor tem exercício em caráter permanente."]
    ],
    table: {
      caption: "Como ler o objeto do ato federal",
      headers: ["Instituto","Objeto central","Indício que evita confusão"],
      rows: [
        ["Remoção","Servidor","Mesmo quadro, ainda que mude de sede"],
        ["Redistribuição","Cargo de provimento efetivo","Outro órgão ou entidade do mesmo Poder"],
        ["Substituição","Exercício das atribuições de direção ou chefia","Hipótese legal e substituto previamente definido"]
      ]
    },
    examples: [
      ["Duas pessoas disputam uma vaga em outra localidade em processo seletivo de remoção conduzido segundo regras preestabelecidas. Qual caminho do art. 36 merece análise?","O número de interessados supera o de vagas e há seleção prevista. A hipótese do parágrafo único, III, c, admite remoção a pedido independente do interesse da Administração, observada a seleção.","A seleção determina quem satisfaz os critérios para a vaga. O simples pedido de cada participante não cria duas vagas."],
      ["Um relatório recomenda redistribuir um cargo efetivo ocupado para uma unidade de outro Poder. A justificativa demonstra equivalência de vencimentos. A conclusão está completa?","A proposta esbarra na exigência de que a operação ocorra no mesmo Poder. A equivalência de vencimentos é um requisito entre vários.","Mesmo que a finalidade institucional também fosse compatível, a mudança entre Poderes continuaria fora da hipótese descrita no art. 37."]
    ],
    trap: "A Lei 8.112/1990 tem âmbito federal próprio. Em uma prova sobre servidores municipais, consulte o estatuto indicado pelo edital antes de transpor qualquer regra.",
    quiz: {
      prompt: "O regimento de uma autarquia federal é omisso sobre quem responderá pela chefia em impedimento regulamentar. Conforme o art. 38, que providência cabe para definir o substituto?",
      options: [
        ["Transferir um cargo vago para a unidade da chefia.","A transferência de um cargo não identifica quem responderá pela função."],
        ["Realizar seleção de remoção entre todos os interessados.","A seleção do art. 36 trata de deslocamento de servidor, não dessa falta de previsão regimental."],
        ["O dirigente máximo da entidade deve designar previamente o substituto.","Essa é a solução legal para a omissão do regimento no âmbito descrito."],
        ["Aguardar o retorno da titular para que ela indique retroativamente o responsável.","Uma indicação posterior seria incompatível com a exigência de designação prévia e com a continuidade da chefia."]
      ],
      answer: 2
    },
    sources: [
      ["Lei 8.112/1990, arts. 1º, 36 a 38 e 242","https://www.planalto.gov.br/ccivil_03/leis/l8112cons.htm"]
    ]
  },
  "D46.M02.T01": {
    title: "Do plano ao ajuste de rota em um serviço público",
    intro: "Uma biblioteca anuncia a intenção de levar livros a regiões distantes. Para que o anúncio se converta em serviço regular, a instituição precisa escolher um objetivo, combinar pessoas e recursos, conduzir a execução e aprender com o que ocorreu. As quatro funções administrativas ajudam a localizar por que um serviço falha e qual decisão pode corrigir a falha.",
    sections: [
      ["Planejar é escolher o resultado e o caminho","A equipe pode querer aumentar a frequência de leitura, levar exemplares a bairros sem biblioteca ou diminuir o tempo entre pedido e entrega. Cada escolha conduz a um conjunto diferente de decisões. Se a finalidade é ampliar o acesso territorial, o número total de empréstimos pode subir enquanto as localidades afastadas continuam sem atendimento.","Um plano torna explícita a relação entre o objetivo, a situação inicial, as alternativas, as limitações e o prazo. Na biblioteca, um levantamento aponta que duas de oito comunidades recebem visitas regulares. A equipe propõe atender seis delas pelo menos uma vez por mês até o fim do semestre. Para que a comparação tenha sentido, precisa definir o que conta como visita e manter a lista de comunidades de referência.","A alternativa escolhida depende dos recursos. Um veículo compartilhado com outro projeto pode sair apenas em dias alternados. Antes de prometer uma expansão, cabe comparar roteiros, horários e possibilidades de parceria. Avaliar essas alternativas é parte do planejamento, mesmo que a decisão final venha a mudar."],
      ["Organizar cria condições de execução","Depois de escolhida uma alternativa, a questão passa a ser quem faz o quê, com qual autonomia e por qual canal. A coordenação reserva o veículo, distribui horários, atribui a uma equipe a seleção dos títulos e define quem pode substituir um responsável ausente. Essas decisões alteram a estrutura do trabalho.","A divisão de tarefas gera dependências. Se a pessoa responsável pelo roteiro só recebe a lista de livros depois da partida, cada equipe pode ter cumprido a sua tarefa e o serviço ainda assim falhar. Organizar inclui estabelecer os pontos de passagem das informações e a autoridade para tratar exceções."],
      ["Dirigir mobiliza as pessoas","Ao descobrir que a mudança de horário dificulta a presença de algumas famílias, a supervisão reúne a equipe para ouvir a experiência de campo. Explica a prioridade de acesso, negocia formas de comunicação e orienta os responsáveis sobre como acolher sugestões. A função de direção aparece na comunicação, na liderança e na condução de conflitos.","Dar nome a uma reunião não resolve sua classificação. Se a reunião serve para redistribuir autoridade, o resultado é organizacional. Se aproxima equipes que discordam e orienta a forma de agir diante do público, predomina a direção. Observe o efeito da ação apontada no comando."],
      ["Controlar fecha uma comparação e abre outra decisão","Para controlar, é necessário estabelecer uma referência, medir o ocorrido, comparar e investigar desvios. Se cinco das oito comunidades receberam visitas no mês final, a cobertura foi de 5 ÷ 8 × 100 = 62,5%. A meta correspondia a 6 ÷ 8 × 100 = 75%. Faltaram 12,5 pontos percentuais de cobertura ou uma comunidade.","O desvio indica o que precisa ser explicado. Não revela automaticamente a causa. A equipe examina registros de saídas, cancelamentos e presença das famílias. Um veículo parado por manutenção pede resposta diferente da baixa procura por um horário incompatível.","A constatação pode levar à revisão do plano, a uma nova divisão de tarefas ou a uma orientação adicional. Planejar, organizar, dirigir e controlar formam o conhecido PODC. A sequência facilita a análise, mas essas funções se alternam e se sobrepõem na atividade diária."]
    ],
    glossary: [
      ["Objetivo","Mudança ou condição que se deseja alcançar com a ação."],
      ["Meta","Resultado especificado por critério e horizonte de tempo que permitem verificação."],
      ["Indicador","Medida escolhida para acompanhar uma dimensão do objetivo."]
    ],
    table: {
      caption: "Quatro decisões para a mesma biblioteca itinerante",
      headers: ["Função","Pergunta central","Evidência que o caso pode oferecer"],
      rows: [
        ["Planejamento","Aonde queremos chegar e por qual caminho?","Seleção de localidades e alternativas justificadas"],
        ["Organização","Como os meios estarão disponíveis?","Escala, responsabilidades e regra de substituição"],
        ["Direção","Como as pessoas vão cooperar?","Orientação, negociação e solução de divergências"],
        ["Controle","O resultado correspondeu ao previsto?","Medida, referência, desvio e investigação"]
      ]
    },
    examples: [
      ["Um arquivo digitaliza processos. O diretor cria duas equipes e define que ambas devem reportar problemas ao mesmo supervisor. Em seguida, conduz uma conversa sobre receios de perda de autonomia. Qual função predomina em cada ação?","Primeiro ocorre organização. A equipe recebe uma estrutura e uma relação de autoridade. A conversa seguinte mobiliza e alinha pessoas, o que caracteriza direção.","Pergunte o que se alterou ao fim de cada ação. Na primeira mudou a estrutura formal. Na segunda ocorreu intervenção sobre a compreensão e a cooperação das pessoas."],
      ["Um protocolo prometeu concluir 90% das solicitações em cinco dias. De 200 solicitações com prazo já vencido ou cumprido, 170 foram concluídas no prazo. Quantas faltaram para a meta e qual função identifica o desvio?","O mínimo era 200 × 0,90 = 180. Faltaram 180 − 170 = 10 conclusões tempestivas. Comparar o desempenho medido com o padrão caracteriza controle.","A taxa foi 170 ÷ 200 = 0,85 ou 85%. A distância de cinco pontos percentuais equivale a 0,05 × 200 = 10 casos."],
      ["O relatório de uma escola de governo mostra 600 certificados para 400 pessoas. A equipe queria atingir 500 pessoas distintas. A meta foi superada?","Uma pessoa pode concluir mais de um curso. A unidade de medida do objetivo exige participantes únicos. Faltaram 500 − 400 = 100 pessoas.","Se cada pessoa recebeu ao menos um certificado, há pelo menos 200 emissões além da primeira por participante. A contagem de emissões não mede diretamente o alcance individual."]
    ],
    trap: "A chefia pode planejar, organizar, dirigir ou controlar. Identificar o cargo do agente é insuficiente. Uma questão pode descrever três funções sucessivas e perguntar apenas pela decisão que alterou a distribuição das atribuições.",
    quiz: {
      prompt: "Após verificar que a revisão de documentos concentra atrasos, uma coordenadora transfere a dois núcleos a responsabilidade por revisar lotes distintos e define as respectivas alçadas. Qual função predomina especificamente nessa transferência?",
      options: [
        ["Planejamento, porque os atrasos motivam uma ação futura.","O problema já foi identificado. A transferência modifica as responsabilidades e os limites de decisão."],
        ["Organização, porque muda a divisão do trabalho e da autoridade.","A definição de núcleos responsáveis e das respectivas alçadas é uma intervenção na estrutura de execução."],
        ["Direção, porque a decisão partiu de uma coordenadora.","O cargo não identifica a função. O trecho destacado não descreve mobilização ou orientação das pessoas."],
        ["Controle, porque a equipe verificou atrasos.","A verificação inicial integra o controle. O comando pede a classificação da medida posterior."]
      ],
      answer: 1
    },
    sources: [
      ["OpenStax, Introduction to Business, seção 6.1, The Role of Management","https://openstax.org/books/introduction-business/pages/6-1-the-role-of-management"],
      ["Decreto 9.203/2017, arts. 4º a 6º, direção estratégica e acompanhamento da gestão pública federal","https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2017/decreto/d9203.htm"]
    ]
  },
  "D47.M02.T01": {
    title: "Quem define prioridades, quem executa e quem responde pelos resultados?",
    intro: "Uma secretaria implanta um serviço digital e registra milhares de acessos. O relatório mostra atividade, mas uma entidade de usuários pergunta por que o atendimento presencial foi reduzido e como serão atendidas as pessoas sem conexão. Para responder, é preciso recuperar decisões, critérios, responsabilidades e consequências.",
    sections: [
      ["Condições políticas e mecanismos institucionais","A governabilidade diz respeito às condições políticas e institucionais que permitem sustentar decisões. Apoio suficiente para aprovar uma política e capacidade de construir acordos com atores relevantes são pistas dessa dimensão. A existência de apoio, por si só, deixa em aberto como a política será conduzida e acompanhada.","No recorte da administração pública federal direta, autárquica e fundacional, o Decreto 9.203/2017 apresenta a governança por mecanismos de liderança, estratégia e controle. Esses mecanismos permitem avaliar necessidades, direcionar a atuação e monitorar a gestão. O conceito ajuda a investigar quem definiu a prioridade e com quais informações poderá rever o rumo."],
      ["A gestão transforma diretrizes em entregas","Uma instância de governança pode determinar que a expansão digital preserve acesso aos canais presenciais e exigir indicadores separados por território. As equipes de gestão traduzem essa diretriz em horários, contratos, atribuições e testes dos canais de atendimento.","Os dois níveis usam informações de desempenho. Um supervisor acompanha diariamente a fila para ajustar uma escala. A alta administração observa a mesma fila ao longo de meses para decidir se a rede de serviços ainda cumpre a prioridade estabelecida. A finalidade da observação diferencia as duas decisões."],
      ["Prestar contas exige uma explicação verificável","A transparência permite que outras pessoas examinem decisões e resultados. A prestação de contas liga fatos a compromissos e identifica responsáveis pelas escolhas. A responsabilização requer procedimentos que permitam avaliar as justificativas e adotar as providências cabíveis.","Num relatório sobre o serviço digital, convém apresentar a regra de contagem dos acessos, quantas pessoas conseguiram concluir o pedido, quais usuários precisaram de auxílio e como as limitações serão enfrentadas. Contar acessos sucessivos como pessoas distintas inflaria o alcance e comprometeria a explicação."]
    ],
    glossary: [
      ["Governabilidade","Condições de apoio e de sustentação institucional para governar."],
      ["Valor público","Benefício que a atuação pública produz para a sociedade em resposta a necessidades legítimas."],
      ["Accountability","Dever de prestar contas e de responder pelas decisões e por seus resultados."]
    ],
    table: {
      caption: "Decisões diferentes a partir do mesmo relatório",
      headers: ["Dimensão","Ação ilustrativa","Pergunta de conferência"],
      rows: [
        ["Governabilidade","Construir acordo para sustentar uma política","Há condições políticas para a decisão?"],
        ["Governança","Definir padrões de acesso e monitorar resultados","A estratégia segue atendendo à sociedade?"],
        ["Gestão","Ajustar horários e recursos","O serviço consegue executar a diretriz?"],
        ["Prestação de contas","Explicar escolhas, efeitos e providências","O público consegue avaliar o desempenho?"]
      ]
    },
    examples: [
      ["Um conselho recebe a média geral de espera de uma rede. A média caiu, mas a espera em áreas distantes dobrou. O que pedir antes de rever a prioridade?","Solicitar a distribuição por unidade, volumes, período e critério de atendimento. A média pode esconder piora concentrada em determinado público.","Se o objetivo expressamente inclui equidade territorial, os dados por território permitem confrontar a execução com a diretriz."],
      ["Um dirigente afirma ter prestado contas integralmente porque disponibilizou uma planilha de pagamentos. A afirmação se sustenta?","A divulgação favorece transparência. Ainda é preciso relacionar os gastos às entregas, justificar as decisões, explicar diferenças e informar as medidas tomadas.","Uma pessoa que leia a planilha pode localizar um valor sem descobrir por que foi gasto ou qual benefício produziu."]
    ],
    trap: "Em questões que mencionam controle, observe qual decisão o controle pretende orientar. Medir atrasos para alocar pessoal tem alcance diferente de avaliar se o modelo de atendimento deve continuar.",
    quiz: {
      prompt: "Uma autarquia fixa como prioridade reduzir barreiras de acesso e pede ao conselho que acompanhe seus efeitos. Qual ação traduz diretamente a diretriz em gestão operacional?",
      options: [
        ["Reorganizar as escalas de intérpretes segundo os horários de maior procura.","A equipe aloca recursos para executar a prioridade já definida."],
        ["Deliberar sobre a permanência da prioridade no plano institucional.","A deliberação revê o direcionamento estratégico."],
        ["Examinar no conselho se as barreiras diminuíram em toda a rede.","A instância acompanha os efeitos gerais da estratégia."],
        ["Negociar apoio parlamentar para uma mudança legal necessária à política.","O caso enfatiza as condições políticas para viabilizar a mudança."]
      ],
      answer: 0
    },
    sources: [
      ["Decreto 9.203/2017, arts. 1º a 6º, princípios, diretrizes e mecanismos","https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2017/decreto/d9203.htm"],
      ["Fundamentos da Gestão Pública, eduCAPES, p. 198, governabilidade","https://educapes.capes.gov.br/bitstream/capes/917877/1/Fundamentos%20da%20Gest%C3%A3o%20P%C3%BAblica.pdf"],
      ["TCU, Guia de elaboração do relatório de gestão integrado, seção Relatando governança","https://guia-prestacao-de-contas-anual.tcu.gov.br/2025/09/22/relatando-governanca/"]
    ]
  },
  "D48.M02.T01": {
    title: "Da impressão sobre uma pessoa à avaliação de uma entrega",
    intro: "Uma servidora apresenta bem os resultados em reunião e costuma ajudar colegas. A mesma pessoa é responsável pela conferência de cadastros. A habilidade de comunicação pode ser relevante para o trabalho coletivo, mas avaliar a precisão das conferências exige observar outros fatos.",
    sections: [
      ["O que se espera e como observar","Uma meta especifica o desempenho esperado em um período. O indicador traduz uma dimensão desse desempenho em medida verificável. Para avaliar exatidão, pode-se comparar o número de campos corretamente conferidos com o total de campos examinados segundo o mesmo critério.","Uma competência se manifesta no uso de conhecimentos, habilidades e atitudes diante de situações de trabalho. O cuidado ao justificar uma correção pode ser observado por registros de divergências, pela comunicação à equipe e pela adoção do procedimento adequado. Expressões como “tem perfil” não informam qual comportamento ocorreu."],
      ["Como a memória seleciona evidências","O efeito halo aparece quando uma impressão geral ou um atributo marcante contamina outros critérios. O viés de recência ocorre quando episódios próximos da avaliação recebem peso excessivo porque são mais fáceis de lembrar. Os dois podem coexistir.","Registros periódicos, análise de amostras comparáveis e descrições comportamentais dos níveis de desempenho reduzem a dependência da memória. A equipe também precisa verificar se os casos tiveram complexidade semelhante, se as ferramentas estavam disponíveis e se houve oportunidade de demonstrar a competência."],
      ["A devolutiva como instrumento de aprendizagem","Uma conversa produtiva apresenta a situação observada, descreve a conduta e explicita seu efeito no serviço. Em seguida, a pessoa avaliada pode apontar circunstâncias ausentes do registro. A dupla combina uma ação de desenvolvimento, o suporte necessário e a forma de conferir o resultado.","Se o cadastro exibiu erro porque o sistema duplicou uma entrada, atribuí-lo automaticamente ao servidor desloca a investigação para a causa errada. O procedimento aplicável à carreira continua sendo a referência formal. Os casos a seguir ilustram princípios de análise da evidência."]
    ],
    glossary: [
      ["Evidência comportamental","Registro de uma ação observável ligada a um critério de avaliação."],
      ["Recência","Peso desproporcional dado a fatos recentes ao formar o juízo sobre todo um período."]
    ],
    table: {
      caption: "Da impressão ao dado verificável",
      headers: ["Frase inicial","Problema","Informação a procurar"],
      rows: [
        ["Explica bem, então deve conferir tudo corretamente","Efeito halo","Amostra de campos conferidos"],
        ["O último lote teve falhas, logo o semestre foi ruim","Recência","Distribuição das falhas ao longo do semestre"],
        ["Entregou menos, logo trabalhou pior","Comparação incompleta","Volume, complexidade e qualidade dos casos"]
      ]
    },
    examples: [
      ["O lote de março teve 4 erros em 200 registros. Em abril houve 3 erros em 100. A taxa de erro caiu?","Março teve 4 ÷ 200 × 100 = 2%. Abril teve 3 ÷ 100 × 100 = 3%. A quantidade absoluta diminuiu, mas a taxa subiu um ponto percentual.","Em uma base de 100 registros, as taxas correspondem a dois e três erros. Para inferir desempenho pessoal, ainda faltam informações sobre os lotes."],
      ["Uma equipe recebe devoluções porque a motivação de certas alterações ficou incompleta. Como propor uma ação observável?","Descrever dois casos conferidos, ouvir a explicação e combinar uma revisão conjunta do campo de justificativa nos próximos cinco casos semelhantes. Disponibilizar um exemplo preenchido e marcar a data da conversa seguinte.","A equipe poderá verificar se os cinco registros contêm fato, fundamento e providência, além de discutir eventual dificuldade ainda presente."]
    ],
    trap: "Critérios mensuráveis também podem induzir erro. Se a equipe contar apenas atendimentos encerrados, um encerramento apressado poderá parecer produtivo mesmo quando gera reabertura.",
    quiz: {
      prompt: "No último dia do semestre, um analista resolveu uma ocorrência difícil. O avaliador passou a dar nota máxima também em pontualidade, sem consultar os registros de horário. Qual aspecto evidencia especificamente o efeito halo?",
      options: [
        ["O fato de a ocorrência ter acontecido ao fim do semestre.","A proximidade temporal pode favorecer recência, mas não explica a transferência entre critérios."],
        ["A decisão de registrar um episódio de alta complexidade.","Um episódio documentado pode ser evidência válida para o critério correspondente."],
        ["A existência de uma escala com nota máxima.","A escala, por si só, não indica como o avaliador formou seu juízo."],
        ["A transferência do êxito técnico para um critério distinto, sem evidência sobre os horários.","O desempenho em uma dimensão passou a determinar o julgamento de outra. É a característica distintiva do halo."]
      ],
      answer: 3
    },
    sources: [
      ["Governo do Distrito Federal, Sedes, cartilha de avaliação de desempenho, p. 16, efeitos de halo e recenticidade","https://www.sedes.df.gov.br/documents/d/sedes/cartilha_av_desempenho_estavel_2020_em_pdf-editado1"],
      ["Decreto 7.133/2010, arts. 2º a 5º, exemplo de regime federal de avaliação de desempenho","https://www.planalto.gov.br/ccivil_03/_ato2007-2010/2010/decreto/d7133.htm"]
    ]
  },
  "D49.M02.T01": {
    title: "Quanto o estoque representa e quando fazer novo pedido",
    intro: "Uma almoxarife precisa escolher quais materiais serão contados com mais frequência e decidir quando iniciar a reposição de cada um. Um item caro pode ter baixa saída e um item barato pode ser indispensável ao atendimento. Prioridade financeira, importância operacional e risco de falta respondem a perguntas diferentes.",
    sections: [
      ["O valor de consumo coloca os itens na mesma escala","Para construir uma classificação ABC por valor de consumo, escolha um período comum. Para cada material multiplique o número de unidades consumidas pelo custo atribuído a uma unidade. Se a caixa contém doze peças e a saída foi registrada em peças, converta o custo por caixa antes de multiplicar.","Ordene os itens do maior valor de consumo para o menor. Divida o valor de cada um pelo total do conjunto e calcule as participações acumuladas. A classe A reúne os itens de maior participação conforme o critério escolhido. Os limites entre A, B e C dependem da convenção adotada. Uma classificação financeira, por si só, pode deixar na classe C uma peça sem substituto."],
      ["A espera pela entrega consome parte do saldo","No modelo de revisão contínua com demanda média conhecida, o ponto de pedido cobre o consumo esperado durante o prazo de reposição e uma reserva de segurança. Multiplique unidades por dia pelo número de dias até a chegada e depois some a reserva em unidades. A reserva protege contra oscilações dentro das hipóteses do planejamento.","Se houver encomendas em trânsito e requisições atrasadas, confira a medida usada no enunciado. Em um modelo que usa posição de estoque, somam-se ao saldo disponível fisicamente as encomendas confirmadas e descontam-se as demandas em atraso ainda não abatidas. Não conte uma reserva duas vezes. Para medir quantos dias se pode atender antes da entrega, a mercadoria ainda em trânsito não está na prateleira."],
      ["Como interpretar o resultado","Uma política de reposição precisa definir a grandeza que dispara o pedido e, separadamente, o tamanho do lote. Chegar ao nível de 90 unidades não obriga a comprar 90 unidades. O tamanho do lote pode depender de custos, lotes mínimos, validade ou capacidade de armazenamento.","Cobertura física, no modelo simples, é o saldo dividido pelo consumo médio por unidade de tempo. Se o consumo observado é zero, essa divisão não fornece cobertura finita. A equipe deve investigar a demanda e o risco de obsolescência antes de projetar necessidades."]
    ],
    glossary: [
      ["Prazo de reposição","Intervalo entre o acionamento da compra e a disponibilidade do material para uso."],
      ["Estoque de segurança","Reserva dimensionada para lidar com incertezas de demanda ou de reposição."]
    ],
    table: {
      caption: "Três materiais em um trimestre, em ordem de valor consumido",
      headers: ["Material","Quantidade × custo unitário","Participação no total de R$ 10.000,00"],
      rows: [
        ["Papel, em resmas","500 × R$ 14,00 = R$ 7.000,00","70% do total, acumulado de 70%"],
        ["Toner, em unidades","10 × R$ 200,00 = R$ 2.000,00","20% do total, acumulado de 90%"],
        ["Clipes, em caixas","250 × R$ 4,00 = R$ 1.000,00","10% do total, acumulado de 100%"]
      ]
    },
    examples: [
      ["No quadro, uma regra local inclui na classe A o primeiro grupo de itens que alcançar ou superar 80% do valor. Quais entram?","O papel alcança 70%. Acrescentando o toner, a soma atinge 90%, primeiro acumulado que alcança o critério. Ambos entram nessa classe.","O item de maior custo unitário é o toner, mas o papel representa mais dinheiro no trimestre. A ordenação usa o valor consumido."],
      ["Um setor utiliza 12 unidades por dia. O prazo é de 5 dias, a reserva é de 18 unidades e restam 84 unidades. Não há pedidos em aberto nem faltas. Quando o saldo alcançará o ponto de pedido, com consumo constante?","O ponto é 12 × 5 + 18 = 78 unidades. Faltam consumir 84 − 78 = 6 unidades. A 12 unidades por dia, são 6 ÷ 12 = 0,5 dia de consumo.","Ao solicitar com 78 unidades, o consumo de cinco dias retira 60. Restam as 18 da reserva antes da entrega prevista."]
    ],
    trap: "Se o consumo é diário e o prazo aparece em semanas, uniformize o calendário. Cinco dias úteis de funcionamento podem corresponder a uma semana inteira para um setor que fecha aos fins de semana.",
    quiz: {
      prompt: "Um setor abre cinco dias por semana e consome seis unidades por dia de funcionamento. A entrega leva duas semanas completas. A reserva equivale a três dias de funcionamento. Qual é o ponto de pedido no modelo simples?",
      options: [
        ["60 unidades.","O cálculo cobre dez dias de funcionamento, mas ainda falta a reserva de três dias."],
        ["78 unidades.","O prazo envolve 2 × 5 = 10 dias de consumo. Com a reserva, são 13 × 6 = 78 unidades."],
        ["102 unidades.","Esse valor usa 14 dias de consumo mais os três da reserva, embora o setor feche aos fins de semana."],
        ["18 unidades.","Esse é apenas o estoque de segurança. O consumo durante a espera precisa ser coberto."]
      ],
      answer: 1
    },
    sources: [
      ["Gestão de Operações e Logística, eduCAPES, seção Curva ABC, pp. 77–78","https://educapes.capes.gov.br/bitstream/capes/719559/2/Gest%C3%A3o%20de%20Opera%C3%A7%C3%B5es%20e%20logistica.pdf"],
      ["Banco do Nordeste, Gestão Financeira para Micro e Pequenas Empresas, p. 17, ponto de pedido e estoque de segurança","https://www.bnb.gov.br/documents/45847/5219984/Gest%C3%A3o%2BFinanceira%2Bpara%2BMicro%2Be%2BPequenas%2BEmpresas.pdf/31e3f31f-5b30-77f5-7dae-ab6fcefbf6cf?download=true&t=1696355587431&version=1.0"]
    ]
  },
  "D50.M03.T01": {
    title: "A trilha documental de um pedido administrativo",
    intro: "Uma associação envia ao órgão federal um requerimento de cessão de espaço. Recebe um número de acompanhamento. Na semana seguinte, acrescenta uma planta do local. Para localizar a planta e saber em qual unidade está a análise, o sistema precisa preservar tanto o vínculo entre documentos quanto o histórico de movimentações.",
    sections: [
      ["Receber e identificar um documento","O protocolo organiza a entrada e a circulação documental. Na Administração Pública Federal, a Portaria Interministerial 1.677/2015 descreve atividades como recebimento, classificação, registro, distribuição, controle da tramitação, expedição e autuação. Essa enumeração ajuda a identificar funções. A sequência concreta depende do procedimento e da natureza do documento.","O recebimento permite conferir o destinatário, as condições de encaminhamento e os anexos informados. O registro captura informações que permitem identificar e recuperar o documento. A classificação o relaciona às funções e atividades previstas no instrumento de classificação do órgão. Um número de registro individualiza o documento, mas não explica sozinho a atividade que o originou."],
      ["Quando se forma um processo","Na autuação, um ou mais documentos avulsos dão origem a um processo formal para instrução e decisão. Um documento de simples comunicação pode seguir o fluxo próprio sem essa formação. Se o caso exige autuação, a sequência das peças e a ligação entre os registros precisam permitir compreender a instrução.","Se já existe processo sobre o assunto e chega uma peça complementar, a equipe confere o vínculo e as regras de juntada aplicáveis. Criar um processo novo para cada complemento pode fragmentar a instrução e tornar invisível uma prova relevante a quem decide."],
      ["Movimento, localização e resposta","A distribuição conduz o documento à unidade competente. O controle de tramitação permite reconstituir a passagem entre unidades. Registrar origem, destino e datas de envio e recebimento ajuda a distinguir tempo em trânsito de tempo em análise.","A expedição cuida do encaminhamento ao destinatário após as verificações devidas. Em meio digital, a disponibilidade de cópias para leitura não comprova a transferência de responsabilidade. A movimentação precisa ser identificável no sistema autorizado, preservados os controles de acesso."]
    ],
    glossary: [
      ["Documento avulso","Documento que se apresenta individualmente, ainda sem integrar um processo."],
      ["Autuação","Ato formal de reunir e organizar documentos para constituir processo."],
      ["Tramitação","Percurso de um documento ou processo entre unidades para cumprir sua finalidade."]
    ],
    table: {
      caption: "Vestígios de um percurso documental hipotético",
      headers: ["Ocorrência","Atividade predominante","O que se consegue demonstrar"],
      rows: [
        ["Chegada do pedido com dois anexos","Recebimento e registro","Quais peças foram identificadas na entrada"],
        ["Constituição formal de processo","Autuação","Qual conjunto foi criado para a instrução"],
        ["Envio do processo da análise para a direção","Controle da tramitação","De onde saiu, quando e para onde seguiu"],
        ["Encaminhamento da resposta assinada","Expedição","Qual resposta foi enviada e a quem"]
      ]
    },
    examples: [
      ["Um ofício menciona três anexos, mas somente dois foram recebidos. Antes da análise, que situação convém documentar?","A divergência entre o que o remetente declarou e o que foi efetivamente recebido deve ser registrada segundo o procedimento local. A unidade poderá encaminhar a regularização apropriada.","Um registro com apenas a expressão “ofício completo” não permitiria demonstrar em qual momento faltou a terceira peça."],
      ["Um processo sai da triagem às 9h e chega à análise às 11h. Às 15h retorna à direção. Quanto tempo ficou em trânsito antes da análise e quanto permaneceu na unidade?","O primeiro intervalo mede 11 − 9 = 2 horas. O segundo mede 15 − 11 = 4 horas. Ambos dependem da distinção entre saída e recebimento.","O intervalo total foi de seis horas. As quatro horas de permanência podem incluir espera interna, portanto não medem necessariamente quatro horas de trabalho ativo."]
    ],
    trap: "Um recibo de envio pode comprovar a remessa sem demonstrar que houve recebimento, leitura, decisão ou encerramento do processo. Localize o evento que a evidência efetivamente registra.",
    quiz: {
      prompt: "A unidade recebe um mapa complementar e o incorpora formalmente aos autos já constituídos, respeitando o procedimento próprio. Qual atividade foi destacada?",
      options: [
        ["Juntada do documento.","Houve incorporação de uma peça a um conjunto que já existia."],
        ["Autuação de novo processo.","A narrativa deixa claro que os autos já estavam formados."],
        ["Expedição da decisão.","O ato descrito acrescenta uma peça. Não há envio de decisão ao destinatário."],
        ["Desentranhamento do mapa.","Desentranhar envolve retirar uma peça dos autos, ação inversa à descrita."]
      ],
      answer: 0
    },
    sources: [
      ["Portaria Interministerial MJ/MP 1.677, de 07/10/2015, art. 1º e anexo sobre atividades de protocolo federal","https://www.gov.br/compras/pt-br/acesso-a-informacao/legislacao/portarias/portaria-interministerial-ndeg-1-677-de-07-de-outubro-de-2015"]
    ]
  },
  "D51.M01.T01": {
    title: "Escuta ativa e orientação verificável no atendimento",
    intro: "“Não consigo terminar o cadastro e preciso do comprovante para amanhã.” Uma frase pode conter um obstáculo, uma necessidade urgente e um pedido implícito. Se o atendente responder apenas com o endereço do portal, terá indicado um canal que a pessoa talvez já esteja usando, sem descobrir em que etapa surgiu o problema.",
    sections: [
      ["Separar o relato da hipótese","A escuta ativa começa por identificar o que a pessoa observou. “A tela voltou ao início” é um fato relatado. “O sistema apagou o cadastro” é uma hipótese que exige conferência. Registrar a hipótese como certeza pode encaminhar o caso à equipe errada.","Uma pergunta aberta ajuda a recuperar o percurso. “O que apareceu depois que você enviou os dados?” Em seguida, uma pergunta delimitada verifica a etapa. “Você chegou a receber um número de confirmação?” A combinação reduz o esforço de repetir todo o relato."],
      ["Devolver a compreensão à pessoa","Uma paráfrase fiel preserva a dificuldade, o objetivo e a urgência. “Você tentou concluir o cadastro, voltou à primeira tela e precisa apresentar o comprovante amanhã. É isso?” A confirmação permite corrigir um entendimento incompleto antes de tomar providências.","Empatia reconhece o impacto do problema. Assertividade delimita o que o serviço pode fazer. É possível dizer “Entendo que o prazo preocupa. Posso conferir se o pedido foi registrado e explicar as opções disponíveis” sem prometer emissão imediata ou prioridade fora das regras aplicáveis."],
      ["Encaminhar com clareza e privacidade","A Lei 13.460/2017 orienta o uso de linguagem simples e compreensível. Ao explicar um procedimento, nomeie a ação, o canal e o sinal de conclusão. Se o atendimento exigir verificação de identidade, solicite apenas o necessário pelo canal apropriado. O princípio da necessidade na proteção de dados ajuda a limitar a coleta.","Uma pergunta de encerramento pode avaliar a clareza da explicação. “Para eu conferir se expliquei bem, qual será o próximo passo quando aparecer a confirmação?” Diante de dúvida, reformule a orientação ou ofereça outra forma de acesso disponível. A responsabilidade pela clareza permanece com o serviço."]
    ],
    glossary: [
      ["Paráfrase","Reformulação do relato com preservação do sentido para confirmar a compreensão."],
      ["Encaminhamento","Indicação ou realização do próximo passo para que a unidade responsável trate a demanda."]
    ],
    table: {
      caption: "Uma demanda em três momentos",
      headers: ["Fala da pessoa","O que ainda falta saber","Intervenção adequada"],
      rows: [
        ["Apareceu uma mensagem no envio","Qual foi a mensagem?","Pedir a descrição sem solicitar senha"],
        ["Fiz isso na semana passada","Qual etapa foi cumprida?","Confirmar se houve protocolo"],
        ["Preciso apresentar uma resposta amanhã","Que documento serve ao propósito?","Identificar o comprovante e o prazo informado pelo serviço"]
      ]
    },
    examples: [
      ["No balcão cheio, alguém começa a ler em voz alta dados de identificação de um familiar. O que fazer?","Interrompa com respeito, explique que vai preservar as informações e direcione a conferência ao meio reservado disponível. Verifique se há autorização para tratar do registro de terceiro.","O acolhimento pode começar antes da identificação. Já a revelação de informações do cadastro depende das verificações cabíveis."],
      ["A mensagem do portal diz “pendente de validação”. A pessoa quer saber se precisa reenviar o arquivo. Como responder sem presumir a causa?","Confirme que o envio foi feito e consulte a descrição daquela etapa. Se a validação estiver a cargo da equipe, indique como acompanhar e em que situação o sistema solicita correção.","A resposta precisa deixar claro quem deve agir. O simples rótulo “pendente” não identifica o responsável."]
    ],
    trap: "A urgência relatada merece registro. A concessão de prioridade depende das condições pertinentes. Prometer um prazo sem conhecer a etapa cria uma expectativa que o serviço pode não conseguir cumprir.",
    quiz: {
      prompt: "Uma pessoa afirma “Recebi o protocolo ontem, mas o nome aparece incompleto no comprovante”. Qual resposta preserva os fatos e oferece um próximo passo adequado?",
      options: [
        ["“Mesmo com o protocolo, seu cadastro foi rejeitado. Você precisa preencher um novo pedido para regularizar o nome.”","A existência de nome incompleto no comprovante não comprova rejeição do cadastro."],
        ["“Você já tem o protocolo, certo? Informe aqui no grupo todos os dados pessoais para eu conferir a divergência.”","O canal coletivo expõe informações e a coleta ampla não foi justificada."],
        ["“Entendo a preocupação com o nome. Como já existe protocolo, o sistema fará a correção ainda hoje.”","O recebimento do pedido não permite garantir nem a correção automática nem a data."],
        ["“Você já recebeu o protocolo e quer conferir o nome no comprovante, certo? Vamos verificar em canal reservado onde está a divergência.”","A resposta confirma o problema, preserva a privacidade e propõe uma verificação antes de atribuir causa."]
      ],
      answer: 3
    },
    sources: [
      ["Lei 13.460/2017, arts. 4º, 5º e 10, atendimento ao usuário","https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2017/lei/l13460.htm"],
      ["Lei 13.709/2018, art. 6º, III, princípio da necessidade","https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm"]
    ]
  },
  "D52.M01.T01": {
    title: "Onde o trabalho espera e onde precisa ser refeito",
    intro: "Uma rede municipal troca os formulários de empréstimo de equipamentos por um cadastro eletrônico. A digitação fica mais rápida e o prazo para retirar o material quase não muda. A equipe melhorou uma tarefa, mas a pessoa que solicitou o equipamento continua esperando o processo inteiro.",
    sections: [
      ["A fronteira muda o que o indicador mede","Um processo articula atividades que transformam entradas em uma entrega destinada a alguém. Se a medição começa na chegada à análise e termina na aprovação, ficam de fora a espera inicial e a disponibilização do material. Se a pergunta é quanto tempo o solicitante espera, essa delimitação é estreita demais.","O quadro SIPOC ajuda a descrever a fronteira. O nome vem das palavras inglesas para fornecedores, entradas, processo, saídas e clientes. Um almoxarifado fornece a posição de estoque, o interessado informa a necessidade e a equipe verifica disponibilidade e autoriza a retirada. A saída pode ser uma reserva confirmada ou uma resposta fundamentada de indisponibilidade. A pessoa que recebe a resposta é destinatária do processo."],
      ["O caminho real inclui retorno e espera","Um mapa da situação atual, chamado AS-IS, deve mostrar onde chegam pedidos incompletos, como voltam para ajuste, em que fila aguardam e onde as informações são digitadas novamente. A descrição do procedimento desejado pode ocultar justamente os desvios que explicam o atraso.","Em uma sequência sem sobreposição, o prazo transcorrido soma trabalho ativo e espera. Se duas tarefas correm em paralelo, não some automaticamente suas durações. Para descobrir quando a tarefa seguinte poderá começar, verifique qual das dependências termina por último."],
      ["Como reconhecer uma restrição de capacidade","Uma etapa pode consumir pouco tempo por pedido e ainda assim limitar o fluxo se atende poucos pedidos no período disponível. Compare entradas e saídas na mesma unidade e no mesmo intervalo. Se chegam 40 solicitações e 32 deixam a fila por dia, sem perdas nem outros destinos, o saldo da fila cresce em oito por dia.","O mapa futuro, ou TO-BE, representa uma hipótese de melhoria. Antes de automatizar, investigue se a conferência evita riscos, se faltam informações ou se a regra exige a participação de outra unidade. Depois compare o prazo de ponta a ponta e a qualidade das entregas sob condições semelhantes."]
    ],
    glossary: [
      ["Gargalo","Etapa cuja capacidade restringe a quantidade que o conjunto consegue entregar em determinado cenário."],
      ["Retrabalho","Repetição de atividade necessária para corrigir uma falha ou completar informação antes omitida."]
    ],
    table: {
      caption: "Percurso de um pedido, sem atividades paralelas",
      headers: ["Etapa","Trabalho ativo","Espera antes da etapa"],
      rows: [
        ["Triagem","4 minutos","6 minutos"],
        ["Confirmação do estoque","3 minutos","42 minutos"],
        ["Emissão da reserva","5 minutos","0 minuto"]
      ]
    },
    examples: [
      ["No quadro, quanto se ganha no prazo total se a triagem passar de quatro minutos para dois sem outras mudanças?","O trabalho soma 4 + 3 + 5 = 12 minutos. A espera soma 6 + 42 = 48 minutos. O prazo cai de 60 para 58 minutos. O ganho total é 2 ÷ 60 × 100, aproximadamente 3,33%.","A triagem ficou 50% mais curta, mas o ganho ocorreu em apenas dois dos sessenta minutos que o interessado aguardava."],
      ["A fila começa com 25 pedidos. Entram 18 novos e voltam 4 para correção. Saem 20 para a etapa seguinte e 2 são cancelados. Quantos ficam?","Considere os retornos como entradas na fila. O saldo é 25 + 18 + 4 − 20 − 2 = 25 pedidos.","O saldo igual ao inicial esconde quatro retornos. Medir apenas o tamanho da fila impediria enxergar esse retrabalho."]
    ],
    trap: "A fila mais longa na fotografia de um dia pode ter surgido de um pico passageiro. Para indicar um gargalo persistente, analise a evolução dos saldos, a capacidade e as entradas ao longo do período.",
    quiz: {
      prompt: "Um relatório proíbe que o mapa atual registre devoluções porque o manual prevê que toda solicitação chegue completa. Qual é a falha metodológica?",
      options: [
        ["O mapa terá atividades demais para representar o fluxo.","A omissão diminui o número de eventos descritos e esconde as correções realizadas."],
        ["O manual deve obrigatoriamente ser substituído pelo primeiro mapa elaborado.","O procedimento prescrito continua útil como referência para comparar prática e norma."],
        ["O desenho substituirá a prática observada pelo fluxo prescrito, ocultando o retrabalho.","O diagnóstico da situação atual precisa incluir as devoluções que de fato ocorrem."],
        ["Cada devolução deve ser computada como uma nova entrega final.","Uma devolução é movimento intermediário. Contá-la como entrega pode inflar o resultado."]
      ],
      answer: 2
    },
    sources: [
      ["CGU, Mapeamento de processos, descrição e trilhas de aprendizagem","https://www.gov.br/cgu/pt-br/assuntos/auditoria-e-fiscalizacao/competencias-tecnicas-de-auditoria/mapeamento-de-processos"],
      ["INPI, Portaria Cqual 1/2020, documentos do sistema de gestão da qualidade, figura 4, p. 31, representação SIPOC","https://www.gov.br/inpi/pt-br/central-de-conteudo/legislacao/arquivos/documentos/portaria-cqual-01-de-03-de-dezembro-de-2020-aprova-documentos-do-sgq.pdf"]
    ]
  },
  "D53.M01.T01": {
    title: "Quando o preço muda e quando a própria demanda muda",
    intro: "Uma família dispõe de dinheiro para duas atividades no sábado e precisa escolher entre elas. A prefeitura também enfrenta escolhas quando usa a mesma equipe para ampliar horários de bibliotecas ou organizar oficinas. Comparar as alternativas permite entender o custo de abrir mão de uma delas. A forma como muitas pessoas fazem escolhas ajuda a explicar a procura por um bem em diferentes preços.",
    sections: [
      ["O recurso escasso tem usos alternativos","Custo de oportunidade é o valor da melhor alternativa viável sacrificada em uma decisão. Pode ser medido em dinheiro, tempo ou unidades de outro produto. Se três usos da mesma sala são mutuamente exclusivos, ao escolher um deles a escola abre mão da melhor opção restante. Somar as duas alternativas rejeitadas pressuporia que ambas poderiam ocorrer juntas.","Uma fronteira de possibilidades de produção representa combinações máximas alcançáveis com os recursos e a técnica disponíveis. Ao passar de um ponto eficiente a outro, produzir mais de um bem costuma exigir abrir mão de outro. Se há recursos ociosos, pode ser possível aumentar uma produção sem reduzir a outra naquela faixa."],
      ["O preço do próprio bem seleciona um ponto","A demanda relaciona diferentes preços às quantidades que os compradores desejam e conseguem adquirir em certo período, mantidos os outros fatores relevantes. A quantidade demandada é o valor correspondente a um desses preços.","Num gráfico convencional, a quantidade ocupa o eixo horizontal e o preço, o vertical. Se apenas o preço do próprio bem aumenta, percorre-se a mesma curva. Em uma demanda decrescente, chega-se a uma quantidade menor. A tabela abaixo permite acompanhar o mesmo raciocínio sem depender do gráfico."],
      ["Outro determinante altera a relação","Quando novos consumidores entram no mercado, a quantidade procurada pode aumentar em cada preço. Nesse caso, temos outra curva. Para testar essa interpretação, escolha o mesmo preço nas duas situações e compare as quantidades.","Uma mudança de renda também pode deslocar a demanda. Se o enunciado disser que o bem é normal, a renda maior tende a elevar a procura, mantidos os demais fatores. Para um bem inferior, o sentido pode ser o oposto. Nomear o fator que mudou é mais informativo do que decorar uma seta."]
    ],
    glossary: [
      ["Quantidade demandada","Quantidade que compradores desejam e podem adquirir a determinado preço em um período."],
      ["Ceteris paribus","Hipótese de análise em que os demais fatores relevantes permanecem constantes."]
    ],
    table: {
      caption: "Demanda semanal hipotética por cadernos antes e após a chegada de novos estudantes",
      headers: ["Preço por caderno","Compradores iniciais","Com novos compradores"],
      rows: [
        ["R$ 6,00","120 unidades","150 unidades"],
        ["R$ 8,00","90 unidades","120 unidades"],
        ["R$ 10,00","60 unidades","90 unidades"]
      ]
    },
    examples: [
      ["Usando a tabela, compare o efeito de elevar o preço de R$ 6,00 para R$ 8,00 na primeira situação com o de receber novos estudantes mantendo R$ 8,00.","Na primeira coluna de quantidades, a procura cai de 120 para 90. Em seguida, mantendo o preço em R$ 8,00, passa de 90 para 120. O primeiro efeito é movimento na curva. O segundo é deslocamento da demanda.","A quantidade final coincide com a inicial, embora tanto o preço quanto o conjunto de consumidores tenham mudado. Os números isolados ocultam as duas causas."],
      ["Um laboratório pode usar a tarde para uma única oficina. Os benefícios estimados de três opções são 80, 65 e 45 pontos numa mesma escala. Ao escolher a de 80, qual o custo de oportunidade?","A melhor alternativa viável rejeitada renderia 65 pontos. Esse é o custo de oportunidade na escala adotada.","A diferença 80 − 65 = 15 mede a vantagem da opção escolhida sobre a segunda. Somar 65 e 45 suporia duas oficinas incompatíveis na mesma tarde."]
    ],
    trap: "Observar uma venda maior não basta para atribuir a causa à demanda. Pode ter havido mudança na oferta, no preço ou no estoque disponível. A identificação depende das condições explicitadas.",
    quiz: {
      prompt: "Uma campanha torna o uso de bicicletas mais atraente e, para cada preço de capacete considerado, os consumidores passam a desejar e poder adquirir mais capacetes. O que o relato permite concluir?",
      options: [
        ["A demanda por capacetes deslocou-se para a esquerda.","A cada preço, a quantidade desejada e viável aumentou. O deslocamento para a esquerda indicaria redução."],
        ["Apenas o preço dos capacetes diminuiu.","Uma queda do próprio preço selecionaria outro ponto na relação anterior. Aqui a quantidade aumentou inclusive ao mesmo preço."],
        ["A demanda por capacetes deslocou-se para a direita.","Em cada altura do eixo de preços, a nova quantidade fica mais à direita no eixo horizontal."],
        ["A oferta de capacetes cresceu na mesma proporção.","O comportamento dos produtores não foi informado. Não há base para inferir alteração de oferta."]
      ],
      answer: 2
    },
    sources: [
      ["OpenStax, Principles of Economics 3e, seção 2.1, escolha sob restrição orçamentária","https://openstax.org/books/principles-economics-3e/pages/2-1-how-individuals-make-choices-based-on-their-budget-constraint"],
      ["OpenStax, Principles of Economics 3e, seção 3.1, demanda, oferta e equilíbrio","https://openstax.org/books/principles-economics-3e/pages/3-1-demand-supply-and-equilibrium-in-markets-for-goods-and-services?message=retired"]
    ]
  },
  "D54.M01.T01": {
    title: "Uma empresa pode ter dinheiro em caixa e ainda dever a entrega",
    intro: "Uma escola de idiomas recebe o preço de um curso antes de ministrar a primeira aula. Entrou dinheiro, mas a escola assumiu o compromisso de prestar o serviço combinado. Para interpretar esse fato, a contabilidade separa os recursos controlados, as obrigações presentes e o resultado produzido durante um período.",
    sections: [
      ["A posição patrimonial em uma data","Ativo representa um recurso econômico presente que a entidade controla em consequência de eventos passados. Um recurso econômico é um direito com potencial para gerar benefícios econômicos. O saldo em conta bancária e o direito de receber do cliente são exemplos comuns. O primeiro já pode estar disponível para pagamento. O segundo pode ser realizável em data futura.","Passivo envolve obrigação presente de transferir recurso econômico em decorrência de eventos passados. Uma entidade pode ter de pagar dinheiro a um fornecedor ou prestar um serviço já pago pelo cliente. A natureza da obrigação ajuda a explicar por que duas dívidas de igual valor podem ter efeitos diferentes sobre as saídas futuras de caixa.","O patrimônio líquido, ou PL, é a participação residual depois de deduzir os passivos dos ativos. Assim, Ativo − Passivo = PL. Somando o passivo aos dois lados da igualdade, temos Ativo = Passivo + PL. A equação vale também quando o valor residual é negativo."],
      ["A natureza da conta orienta o lançamento","Débito e crédito são posições de registro. Em uma conta de ativo comum, o débito aumenta o saldo e o crédito reduz. Em uma conta de obrigação, ocorre o inverso. Uma operação que aumenta simultaneamente o caixa e uma obrigação pode, portanto, ser representada por um débito no ativo e um crédito no passivo.","Nas partidas dobradas, a soma dos débitos de um lançamento precisa ser igual à soma dos créditos. A igualdade não exige que cada operação afete exatamente duas contas. Se parte de um serviço é recebida na hora e outra parte ficará a receber, os dois débitos podem corresponder a um só crédito de receita."],
      ["A passagem do tempo altera o que já foi ganho","Pelo regime de competência, os efeitos econômicos são reconhecidos no período em que ocorrem conforme as regras aplicáveis. No contrato com o cliente, a escola reconhece receita à medida que satisfaz sua obrigação de desempenho. O adiantamento recebido por serviços ainda não prestados origina passivo de contrato.","Para o exercício, suponha quatro aulas de mesmo valor, separadamente identificáveis, integralmente pagas antes do início. Cada uma satisfaz a parte correspondente da obrigação quando é ministrada. Sem descontos, tributos ou outros componentes, R$ 1.200,00 ÷ 4 = R$ 300,00 de receita por aula. Em contratos com outras características, o ritmo de reconhecimento pode ser diferente.","Uma despesa por material já consumido pode surgir mesmo sem pagamento imediato. Se a escola usou R$ 80,00 de material adquirido a prazo e ainda deve ao fornecedor, há despesa e obrigação. O pagamento posterior extingue a obrigação e reduz o caixa. Reconhecer de novo a despesa nessa segunda data duplicaria o consumo."],
      ["Acompanhe as demonstrações em conjunto","O balanço patrimonial mostra a posição em determinada data. A demonstração do resultado reúne receitas e despesas reconhecidas no período. A demonstração dos fluxos de caixa explica entradas e saídas de caixa e equivalentes. No exercício simplificado, o resultado positivo aumenta o patrimônio líquido na ausência de distribuições, aportes posteriores e outros ajustes.","A escola começa com R$ 2.000,00 integralizados em dinheiro pelos sócios. Esse aporte aumenta o patrimônio líquido diretamente. A definição de receita exclui as contribuições dos titulares de direitos sobre o patrimônio. Agora acompanhe cada linha da tabela como uma nova fotografia da empresa após o evento indicado."]
    ],
    glossary: [
      ["Passivo de contrato","Compromisso de transferir bens ou serviços ao cliente quando a entidade já recebeu a contraprestação ou o valor se tornou devido antes da entrega, nas condições do CPC 47."],
      ["Obrigação de desempenho","Promessa identificada no contrato de transferir ao cliente o bem ou serviço considerado para reconhecimento da receita."],
      ["Regime de competência","Reconhecimento dos efeitos econômicos nos períodos pertinentes, ainda que o caixa se mova em outras datas."]
    ],
    table: {
      caption: "Escola hipotética, saldos em reais após cada evento, sem tributos ou outros lançamentos",
      headers: ["Evento acumulado","Ativo","Passivo + patrimônio líquido"],
      rows: [
        ["Sócios integralizam o capital","R$ 2.000,00 em caixa","R$ 0,00 + R$ 2.000,00"],
        ["Cliente adianta o curso completo","R$ 3.200,00 em caixa","R$ 1.200,00 + R$ 2.000,00"],
        ["Escola ministra uma aula","R$ 3.200,00 em caixa","R$ 900,00 + R$ 2.300,00"],
        ["Consome material a prazo de R$ 80,00","R$ 3.200,00 em caixa","R$ 980,00 + R$ 2.220,00"]
      ]
    },
    examples: [
      ["Como registrar a entrada antecipada e a primeira aula da escola da tabela?","Na entrada, debite Caixa e credite Passivo de contrato por R$ 1.200,00. Quando a primeira aula for ministrada, debite Passivo de contrato e credite Receita de serviços por R$ 300,00. Restam três aulas a prestar.","O saldo devedor de caixa permanece em R$ 3.200,00 nessa segunda operação. O saldo credor da obrigação passa a R$ 1.200,00 − R$ 300,00 = R$ 900,00, equivalente a três aulas."],
      ["Depois da primeira aula, a escola compra e consome no mesmo dia R$ 80,00 de material a prazo. Qual resultado aparece até aqui e o que acontecerá ao pagar o fornecedor?","Debite Despesa de material e credite Fornecedores por R$ 80,00. A receita de R$ 300,00 menos a despesa de R$ 80,00 produz lucro de R$ 220,00. Na quitação sem juros, debite Fornecedores e credite Caixa por R$ 80,00.","Após pagar, o caixa será de R$ 3.120,00 e o passivo será de R$ 900,00. A diferença de R$ 2.220,00 reproduz o capital inicial mais o lucro."],
      ["Uma oficina recebe um empréstimo de R$ 5.000,00, sem tarifas iniciais. Em seguida, aplica R$ 3.000,00 em estoque à vista. Qual a variação imediata do PL?","O empréstimo aumenta ativo e passivo em R$ 5.000,00. A compra troca R$ 3.000,00 de caixa por estoque de igual valor. O PL permanece inalterado nesse instante.","O ativo adicional se divide entre R$ 2.000,00 de caixa e R$ 3.000,00 de estoque. A soma cobre os mesmos R$ 5.000,00 do passivo adicional."]
    ],
    trap: "Uma banca pode apresentar o saldo bancário final e pedir o lucro. Reconstitua as origens do dinheiro. Aportes, empréstimos e recebimentos de clientes por entregas futuras podem aumentar o caixa sem gerar receita naquele momento.",
    quiz: {
      prompt: "Uma entidade recebe antecipadamente R$ 900,00 por três atendimentos independentes de igual valor e realiza dois deles até o encerramento do período. Sem outros fatos, qual é a combinação de receita reconhecida e passivo de contrato remanescente?",
      options: [
        ["Receita de R$ 900,00 e passivo de R$ 0,00.","A entrada total de caixa foi tratada como prestação integral, embora falte um atendimento."],
        ["Receita de R$ 300,00 e passivo de R$ 600,00.","Os valores correspondem a apenas um atendimento concluído. O enunciado informa dois."],
        ["Receita de R$ 600,00 e passivo de R$ 900,00.","A receita foi calculada para duas prestações, mas a obrigação ainda está registrada como se nenhuma tivesse sido satisfeita."],
        ["Receita de R$ 600,00 e passivo de R$ 300,00.","Cada atendimento vale R$ 900,00 ÷ 3 = R$ 300,00. Duas prestações geram R$ 600,00 e a terceira mantém a obrigação em R$ 300,00."]
      ],
      answer: 3
    },
    sources: [
      ["CVM, Resolução 136/2022, CPC 00 (R2), capítulos 1 e 4, itens 4.3, 4.26 e 4.63 a 4.72","https://conteudo.cvm.gov.br/export/sites/cvm/legislacao/resolucoes/anexos/100/resol136.pdf"],
      ["CVM, Resolução 116/2022, CPC 47, itens 31 e 106, receita e passivo de contrato","https://conteudo.cvm.gov.br/export/sites/cvm/legislacao/resolucoes/anexos/100/resol116.pdf"],
      ["OpenStax, Principles of Accounting, volume 1, seção 3.5, lançamentos no diário e transferência ao razão","https://openstax.org/books/principles-financial-accounting/pages/3-5-use-journal-entries-to-record-transactions-and-post-to-t-accounts"]
    ]
  },
  "D55.M03.T01": {
    title: "Quando um recurso público tem valor mesmo sem gerar receita",
    intro: "Uma escola pública oferece livros gratuitamente e empresta instrumentos musicais. O benefício desses recursos aparece na capacidade de prestar um serviço educacional. Se a análise procurasse apenas entradas de dinheiro, deixaria de identificar parte importante do patrimônio utilizado pela escola.",
    sections: [
      ["Potencial de serviços e benefícios econômicos","O Manual de Contabilidade Aplicada ao Setor Público, MCASP, trata o ativo como um recurso que a entidade controla no presente em razão de evento passado. O recurso pode conter potencial de serviços, capacidade de gerar benefícios econômicos ou ambas as características.","A gratuidade da utilização pelo público não anula o potencial de serviço. Um acervo acessível em braile pode contribuir diretamente para uma finalidade educacional. Um equipamento que também evita gastos futuros pode reunir capacidade de prestação de serviços e benefício econômico. As duas dimensões podem coexistir."],
      ["Controle não se demonstra com uma fotografia do depósito","A verificação envolve identificar quem pode usar o recurso ou dirigir seu uso para alcançar os objetivos da entidade. Direitos juridicamente protegidos, a faculdade de definir o acesso de outros e a possibilidade de decidir como o bem será aplicado são evidências a examinar em conjunto.","Um depósito que guarda bens de outra entidade sob instruções estritas pode deter os objetos fisicamente sem controlar seu potencial de serviços. Na direção oposta, a entidade pode conservar controle de equipamentos utilizados em local diferente. Os termos do instrumento de cessão ou guarda ajudam a identificar direitos e obrigações."],
      ["Entre o plano de compra e o consumo do potencial","A previsão de recursos no orçamento permite planejar uma compra, mas não comprova que o ente já controla os equipamentos pretendidos. É preciso localizar o evento passado que deu origem ao controle presente e analisar os critérios de reconhecimento e mensuração pertinentes.","Quando um bem depreciável está disponível para uso, seu valor depreciável é apropriado ao longo da vida útil de acordo com o padrão esperado de consumo. No método linear, mantendo-se as estimativas, a parcela é constante. O valor residual estimado é deduzido antes da divisão pelos períodos de vida útil. Uma perda extraordinária de capacidade exige análise própria."]
    ],
    glossary: [
      ["Potencial de serviços","Capacidade de contribuir para os objetivos da entidade, inclusive sem gerar entrada líquida de caixa."],
      ["Valor residual","Estimativa do valor que seria obtido na alienação ao fim da vida útil, deduzidos os custos estimados de alienação, nas condições previstas."]
    ],
    table: {
      caption: "Que evidência precisa ser procurada?",
      headers: ["Situação hipotética","Indício observado","Pergunta ainda necessária"],
      rows: [
        ["Sala equipada prevista no orçamento","Autorização de gasto","Já ocorreu evento que dê controle dos recursos?"],
        ["Instrumentos recebidos para custódia","Posse física","Quem pode decidir o uso desses instrumentos?"],
        ["Livros adaptados incorporados ao acervo","Serviço educacional sem cobrança","Qual entidade controla o uso e como mensurar o recurso?"]
      ]
    },
    examples: [
      ["Um laboratório público deseja reconhecer como ativo os microscópios que uma universidade particular deixou no prédio apenas para exposição. A instituição pública não decide seu uso nem o acesso aos aparelhos. O local da exposição basta?","Nas condições dadas, o laboratório exerce guarda. Faltam evidências de que possa dirigir o uso dos microscópios para seus próprios objetivos. O registro da custódia e a análise dos direitos do acordo são relevantes.","Imagine que o acordo passe a atribuir ao laboratório o direito de usar os equipamentos em atividades próprias. Surgem novos elementos para avaliar o controle e o direito recebido."],
      ["Um equipamento de R$ 13.200,00 fica disponível para uso no começo do ano. O residual é R$ 1.200,00 e a vida útil é de cinco anos. Sem revisões ou perdas, qual o valor contábil após dois anos pelo método linear?","A base é R$ 13.200,00 − R$ 1.200,00 = R$ 12.000,00. A parcela anual é R$ 12.000,00 ÷ 5 = R$ 2.400,00. Em dois anos a depreciação acumulada atinge R$ 4.800,00. O valor contábil é R$ 8.400,00.","Faltam três parcelas de R$ 2.400,00 e o residual de R$ 1.200,00. Somando, obtemos R$ 8.400,00."]
    ],
    trap: "O termo “público” pode indicar a finalidade de acesso coletivo. Um recurso pode atender muitas pessoas e continuar sob controle de uma entidade que determina seu uso conforme a política pública.",
    quiz: {
      prompt: "Um município recebeu definitivamente equipamentos de leitura acessível e decide sua destinação nas bibliotecas. O uso é gratuito. Que conclusão sobre o conceito de ativo é sustentada pelos fatos?",
      options: [
        ["A gratuidade exige reconhecer imediatamente todo o valor como perda.","A prestação de serviço pode consumir o recurso ao longo de vários períodos, sem perda integral imediata."],
        ["O controle presente e o potencial de serviço são relevantes mesmo sem cobrança de tarifas.","A entrega definitiva e a capacidade de decidir a utilização apoiam a análise. Ainda se aplicam os critérios pertinentes de reconhecimento e mensuração."],
        ["O único elemento relevante é o endereço em que os equipamentos estão instalados.","Localização física não identifica necessariamente a entidade que dirige o uso."],
        ["Os equipamentos só poderão ser recursos após a primeira arrecadação associada a eles.","O potencial de serviço pode existir antes do primeiro uso e independentemente de arrecadação."]
      ],
      answer: 1
    },
    sources: [
      ["STN, MCASP, 11ª edição, Parte II, ativo e controle, pp. 155–156, e métodos de depreciação, pp. 232–233","https://cdn.tesouro.gov.br/sistemas-internos/apex/producao/sistemas/thot/arquivos/publicacoes/51045_2434252/MCASP%20-%2011%C2%AA%20Edi%C3%A7%C3%A3o.pdf"]
    ]
  },
  "D56.M03.T01": {
    title: "Como acompanhar uma despesa até o encerramento do exercício",
    intro: "Uma escola encomendou mobiliário em novembro. Em dezembro, parte dos móveis chegou em condições de uso, parte precisou ser substituída e apenas uma parcela do valor foi paga. O mesmo contrato terá, assim, valores distintos no orçamento autorizado, na execução documentada e na saída financeira.",
    sections: [
      ["Quanto do crédito já foi comprometido?","A dotação é o limite orçamentário atribuído à despesa. Para apurar o saldo, parta do valor atualizado, considerando créditos e anulações pertinentes. O empenho compromete parte desse limite e cria obrigação de pagamento para o Estado, que pode depender do cumprimento de condição.","Como regra da Lei 4.320/1964, a despesa exige prévio empenho. O art. 60 admite, em casos especiais previstos em legislação específica, a dispensa da emissão da nota de empenho. Distinguir o ato do documento evita transformar uma exceção documental em dispensa do próprio empenho."],
      ["Quanto o credor já demonstrou ter direito a receber?","A liquidação verifica o direito adquirido pelo credor. O exame alcança a origem e o objeto da obrigação, o montante exato e a identidade de quem deve receber. No fornecimento de bens, são relevantes o ajuste, a nota de empenho e os comprovantes da entrega conforme as condições assumidas.","Uma nota fiscal pode referir-se à remessa inteira, embora parte dos bens tenha sido rejeitada. O valor liquidado deve refletir o que o procedimento regular reconheceu como devido. A ordem de pagamento autoriza o pagamento após a liquidação. A quitação financeira ocorre em etapa distinta."],
      ["Quais compromissos atravessam dezembro?","Em 31 de dezembro, os empenhos válidos ainda não pagos devem ser examinados à luz das regras de inscrição em restos a pagar. A parcela já liquidada e ainda não paga corresponde aos processados. A parcela empenhada e não liquidada corresponde aos não processados, observadas as condições de manutenção da inscrição.","Para reconciliar valores, use o mesmo conjunto de empenhos, o mesmo exercício e saldos líquidos de anulações. Misturar pagamento de restos de anos anteriores com a liquidação de empenhos do ano distorce a diferença. Um saldo de dotação que não chegou a ser empenhado não é, por esse motivo, dívida com fornecedor."]
    ],
    glossary: [
      ["Liquidação","Verificação documental e material do direito do credor nas condições da despesa."],
      ["Restos a pagar","Despesas empenhadas e ainda não pagas no encerramento do exercício, observadas as regras de inscrição."]
    ],
    table: {
      caption: "Mobiliário escolar em 31 de dezembro, admitida a validade dos empenhos e das inscrições",
      headers: ["Faixa do orçamento","Cálculo em reais","Interpretação"],
      rows: [
        ["Dotação atualizada de R$ 20.000,00, empenhados R$ 18.000,00","20.000 − 18.000 = 2.000","Crédito sem empenho"],
        ["Liquidados R$ 15.000,00","18.000 − 15.000 = 3.000","Parcela não processada"],
        ["Pagos R$ 11.000,00","15.000 − 11.000 = 4.000","Parcela processada a pagar"]
      ]
    },
    examples: [
      ["Quanto do contrato do quadro permanece por pagar? Por que não se usa a dotação como ponto de partida?","Os empenhos válidos representam R$ 18.000,00. Deduzindo os R$ 11.000,00 pagos, restam R$ 7.000,00. A diferença de R$ 2.000,00 entre autorização e empenho não foi comprometida.","As parcelas de R$ 3.000,00 e R$ 4.000,00 somam R$ 7.000,00. A distinção interna informa quanto já passou pela liquidação."],
      ["Um relatório agrega R$ 6.000,00 pagos no ano, dos quais R$ 1.500,00 se referem a restos de exercícios anteriores. As liquidações de empenhos do exercício corrente totalizaram R$ 5.000,00. Quanto dessa liquidação atual falta pagar?","Primeiro separe os exercícios. O pagamento dos empenhos atuais é R$ 6.000,00 − R$ 1.500,00 = R$ 4.500,00. A parcela liquidada pendente é R$ 5.000,00 − R$ 4.500,00 = R$ 500,00.","Usar todos os pagamentos produziria um saldo negativo de R$ 1.000,00, sinal de que a base de comparação inclui compromissos de outro exercício."]
    ],
    trap: "O verbo “liquidar” pode significar quitar na linguagem cotidiana. Na execução da despesa pública, a liquidação verifica o direito do credor e ainda pode haver saldo financeiro a pagar.",
    quiz: {
      prompt: "Um órgão empenha R$ 12.000,00. A liquidação regular reconhece R$ 8.000,00. O pagamento é de R$ 5.000,00. Sem anulações e admitida a inscrição integral dos empenhos em aberto, quais são, respectivamente, os restos processados e não processados?",
      options: [
        ["R$ 3.000,00 e R$ 4.000,00.","A parte liquidada pendente é 8.000 − 5.000 = 3.000. A parte sem liquidação é 12.000 − 8.000 = 4.000."],
        ["R$ 4.000,00 e R$ 3.000,00.","Os valores correspondem às parcelas corretas, mas as classificações foram trocadas."],
        ["R$ 7.000,00 e R$ 0,00.","O total em aberto é de R$ 7.000,00. Somente uma parte passou pela liquidação."],
        ["R$ 8.000,00 e R$ 4.000,00.","A parcela processada ainda contém R$ 5.000,00 que já foram pagos."]
      ],
      answer: 0
    },
    sources: [
      ["Lei 4.320/1964, arts. 35 a 37 e 58 a 65, exercício financeiro e despesa","https://www.planalto.gov.br/ccivil_03/leis/l4320.htm"],
      ["STN, MCASP, 11ª edição, Parte I, despesa orçamentária e restos a pagar","https://cdn.tesouro.gov.br/sistemas-internos/apex/producao/sistemas/thot/arquivos/publicacoes/51045_2434252/MCASP%20-%2011%C2%AA%20Edi%C3%A7%C3%A3o.pdf"]
    ]
  },
  "D57.M04.T02": {
    title: "De uma divergência documentada a um achado de auditoria",
    intro: "Imagine uma auditoria em três unidades de atendimento. Em alguns processos, a equipe não localiza documentos que deveriam comprovar uma segunda conferência. A primeira tentação é escrever que ninguém conferiu o trabalho. A conclusão exige cuidado, pois uma conferência sem registro e a ausência da própria conferência são situações diferentes.",
    sections: [
      ["Fixar a referência e documentar a condição","Um achado parte da comparação entre o critério e a situação encontrada. O critério explicita o padrão esperado, sua origem, o período de aplicação e os casos abrangidos. A condição descreve o que a equipe conseguiu observar e documentar, incluindo a extensão do exame.","Se o manual exigia registrar a segunda conferência apenas para pedidos de alto valor, a população pertinente é o conjunto desses pedidos. Contar todos os processos no denominador reduziria artificialmente a taxa de desconformidade. Também é preciso confirmar qual versão do manual vigorava na data dos fatos."],
      ["Separar hipótese, causa e efeito","A causa procura explicar por que a condição divergiu da referência. Uma hipótese inicial, como falha na migração do sistema, orienta a busca de registros, entrevistas, testes e outras evidências. A coincidência temporal entre a mudança e o problema pode ser uma pista. Para sustentar a conclusão, compare casos afetados e preservados e avalie explicações concorrentes.","Um efeito observado exige demonstração. Se houve retrabalho, registros de devolução e de novas análises podem evidenciá-lo. Se o problema apenas aumentou a possibilidade de pagamento indevido, descreva o risco potencial e suas razões. Somar o valor integral de todos os processos como prejuízo consumado excederia a evidência."],
      ["Recomendar uma mudança que possa ser acompanhada","Uma matriz de achados reúne os elementos da análise e permite localizar a evidência que sustenta cada inferência. A recomendação deve ter relação com o problema demonstrado, considerar a responsabilidade da unidade e permitir acompanhamento.","Se a falha está na perda do vínculo entre dois sistemas, repetir uma orientação de preenchimento pode ter pouco efeito. Um acompanhamento melhor verifica se os registros voltaram a ser recuperáveis em casos comparáveis e se houve tratamento dos casos antigos. Cabe à gestão implantar a solução, respeitadas suas responsabilidades."]
    ],
    glossary: [
      ["Critério de auditoria","Referência utilizada para julgar a situação examinada."],
      ["Condição","Situação encontrada e sustentada pelas evidências reunidas."],
      ["Efeito potencial","Consequência possível e fundamentada cuja ocorrência ainda não foi comprovada."]
    ],
    table: {
      caption: "Matriz abreviada para um procedimento fictício",
      headers: ["Elemento","Registro possível","O que limita a conclusão"],
      rows: [
        ["Critério","Manual vigente exige evidência de dupla conferência em pedidos acima de um limite","Aplicar a versão e o limite corretos"],
        ["Condição","Em 9 de 45 processos elegíveis examinados faltou o registro","A conclusão direta alcança os casos examinados"],
        ["Causa em análise","Importação pode ter perdido o vínculo do arquivo","Confrontar sistemas de origem e destino"],
        ["Efeito potencial","Maior dificuldade de demonstrar a regularidade dos atos","Medir eventuais perdas antes de quantificá-las"]
      ]
    },
    examples: [
      ["Os 45 processos da tabela foram escolhidos por apresentarem sinais prévios de risco. É possível afirmar que 20% de todos os pedidos elegíveis da instituição tinham a mesma falha?","Na seleção examinada, 9 ÷ 45 × 100 = 20%. Como a escolha foi orientada por sinais de risco, a proporção não estima automaticamente a taxa da população inteira.","Uma amostra concentrada em casos suspeitos pode ter perfil diferente dos demais. A conclusão precisa indicar o critério de seleção."],
      ["Dos nove registros ausentes, sete aparecem no repositório anterior e perderam sua associação durante uma transferência, segundo os registros técnicos. Como redigir a conclusão?","Documente a perda de associação nos sete casos confirmados. Nos dois restantes, informe que o registro continua sem localização e a causa depende de investigação.","Os grupos de sete e dois reconstituem os nove casos. A causa comprovada no primeiro grupo não foi indevidamente estendida ao segundo."]
    ],
    trap: "A ausência de documento em uma consulta pode ser evidência de indisponibilidade naquele local. Antes de afirmar que um ato deixou de ocorrer, verifique se há outras fontes capazes de comprovar sua realização.",
    quiz: {
      prompt: "Um relatório confirmou que 12 processos voltaram à origem para correção de um campo. A equipe ainda não testou a hipótese de que a interface induz ao erro. Qual redação respeita os limites da evidência?",
      options: [
        ["A interface causou as 12 devoluções e deve ser substituída.","O nexo causal e a necessidade de substituição ainda não foram estabelecidos."],
        ["O custo integral dos processos equivale ao prejuízo comprovado.","A devolução evidencia retrabalho. Para calcular seu custo, seria preciso medir os recursos adicionais efetivamente gastos."],
        ["A ausência de teste causal impede registrar as devoluções.","A ocorrência pode ser documentada enquanto a causa permanece aberta."],
        ["Houve 12 devoluções documentadas. A influência da interface precisa ser examinada.","A redação preserva o fato e trata a explicação causal como hipótese sujeita a teste."]
      ],
      answer: 3
    },
    sources: [
      ["TCU, Manual de Auditoria Operacional, 4ª edição, 2020, itens 330–336 e 404–407","https://apoioauditoria.tcu.gov.br/wp-content/uploads/sites/17/2024/12/Manual_auditoria_operacional_4_edicao.pdf"]
    ]
  },
  "D58.M03.T01": {
    title: "Como reconhecer um programa de integridade que funciona",
    intro: "Uma autarquia distribui bolsas de pesquisa. A seleção tem regras públicas, os avaliadores assinaram um termo de compromisso e o órgão disponibilizou um canal de denúncias. Uma revisão revela que a declaração de interesses era preenchida depois da atribuição das notas. Os instrumentos existem, mas chegam a tempo de proteger a imparcialidade da seleção?",
    sections: [
      ["Programa, plano e responsabilidade","Integridade pública envolve orientar decisões e condutas para o interesse público, inclusive quando um atalho parece conveniente para a equipe. Um programa organiza mecanismos de prevenção, detecção e remediação de desvios. A prevenção atua antes de uma decisão comprometida. A detecção procura sinais de problemas. A remediação enfrenta consequências e corrige as condições que permitiram o desvio.","No âmbito federal direto, autárquico e fundacional, o Decreto 11.529/2023 instituiu o Sistema de Integridade, Transparência e Acesso à Informação da Administração Pública Federal, o Sitai. Seu art. 3º distingue programa e plano de integridade. O plano organiza medidas para um período, é elaborado pela unidade setorial e aprovado pela autoridade máxima do órgão ou da entidade.","O Decreto 9.203/2017, art. 19, associa o programa ao apoio da alta administração, à unidade responsável, ao tratamento de riscos e ao monitoramento contínuo. Uma equipe de integridade pode coordenar o trabalho, mas a execução envolve áreas distintas. Na seleção das bolsas, quem distribui os processos precisa saber o que fazer diante de uma declaração de interesse."],
      ["Do risco abstrato ao ponto de decisão","“Favorecimento” identifica uma preocupação ampla. Para desenhar um controle, descreva em que etapa uma pessoa poderia interferir, qual interesse concorrente existe e qual valor público seria atingido. Se um parecerista avalia pedido do qual pode obter benefício direto, a elaboração do parecer é um ponto decisivo.","A Lei 12.813/2013 trata do conflito entre interesses públicos e privados no Executivo federal, em seu âmbito de aplicação. A ocorrência do conflito independe de dano ao patrimônio público e de ganho efetivo. A separação entre risco, conflito e responsabilização importa. Reconhecer uma circunstância que compromete a imparcialidade exige encaminhamento adequado. Uma sanção demanda fundamento, competência e procedimento próprios.","No processo administrativo federal, o art. 18, I, da Lei 9.784/1999 impede a atuação de servidor ou autoridade com interesse direto ou indireto na matéria. O art. 19 determina comunicar o fato à autoridade competente e abster-se de atuar. Uma declaração registrada apenas depois do voto pode ajudar a detectar um problema, mas chegou tarde para impedir aquela participação."],
      ["Como tratar uma informação sensível","A existência de um canal de comunicação não garante confiança. A pessoa precisa saber onde registrar a manifestação, qual tratamento será dado à sua identidade e como eventuais retaliações serão enfrentadas. No âmbito de aplicação do Decreto 10.153/2019, a proteção dos elementos capazes de identificar o denunciante começa no recebimento.","Em um relato que descreve equipe pequena, cargo único e turno específico, retirar o nome pode ser insuficiente. Restringir acessos, avaliar outros identificadores e encaminhar a informação à instância competente protege a pessoa e favorece a apuração. O art. 7º prevê hipótese de requisição da identidade pela unidade competente quando indispensável à análise. Não cabe prometer que nenhuma autoridade jamais poderá ter acesso."],
      ["Como verificar se o controle produziu o efeito desejado","Uma autarquia pode contar quantos pareceristas fizeram a capacitação. Essa medida informa alcance do treinamento. Para examinar a proteção da seleção, convém medir também quantas declarações foram avaliadas antes da distribuição e quantos impedimentos confirmados foram tratados antes da emissão do parecer.","As medidas precisam vir acompanhadas de critérios de contagem e de exame dos casos excepcionais. Um aumento de alertas pode decorrer de ampliação do canal, maior confiança, mudança na triagem ou aumento de desvios. Sem comparar essas hipóteses, o número bruto não autoriza concluir que o programa fracassou ou que o serviço piorou."]
    ],
    glossary: [
      ["Risco à integridade","Possibilidade de ocorrência que comprometa a atuação voltada ao interesse público."],
      ["Impedimento","Circunstância legal que afasta a atuação de determinada pessoa em um processo."],
      ["Remediação","Providências para tratar consequências, lacunas e causas identificadas após um problema."]
    ],
    table: {
      caption: "Linha de cuidado na atribuição de bolsas em uma autarquia fictícia",
      headers: ["Momento","Medida","Evidência que permite avaliar a medida"],
      rows: [
        ["Antes do parecer","Conferir declarações e redistribuir casos de impedimento","Registro anterior à decisão e identificação do novo avaliador"],
        ["Durante a avaliação","Cruzar a lista de impedidos com os pareceres emitidos","Relatório de divergências e encaminhamentos"],
        ["Após o achado","Tratar os atos afetados pela via competente e rever o fluxo","Decisão fundamentada e nova verificação de funcionamento"]
      ]
    },
    examples: [
      ["Uma seleção recebeu 80 declarações de 80 avaliadores. Doze foram analisadas depois do primeiro parecer de cada pessoa. Que indicador revela a fragilidade?","A entrega dos formulários atingiu 80 ÷ 80 = 100%. A análise tempestiva alcançou apenas 68 ÷ 80 × 100 = 85%. O primeiro percentual mede presença do documento, enquanto o segundo mede oportunidade da análise.","Os 15% de análises tardias correspondem a 12 ÷ 80. Isso não autoriza afirmar que houve doze favorecimentos. O que se demonstrou foi atraso do controle."],
      ["Um servidor constata interesse econômico próprio em processo federal sob sua análise. A chefia pede que termine o parecer para cumprir uma meta. O que fazer na situação descrita?","O interesse direto enquadra-se no art. 18, I, da Lei 9.784/1999. O servidor deve comunicar o impedimento à autoridade competente e abster-se de atuar. Cabe à instituição organizar a continuidade do trabalho.","O prazo da equipe pode exigir redistribuição célere, mas não afasta a circunstância legal. Comunicar e continuar decidindo cumpriria apenas uma das providências."],
      ["A única pessoa de um pequeno setor que trabalha em horário diferenciado encaminha relato sobre o próprio setor. A equipe pretende circular uma cópia sem o nome. Que risco continua presente?","O conjunto de informações de função, unidade e horário pode permitir identificação indireta. Cabe revisar esses elementos e limitar a circulação conforme o procedimento de proteção e apuração.","Pergunte se alguém com conhecimento da rotina conseguiria reconhecer a pessoa apenas pelas circunstâncias narradas. Se a resposta for positiva, ocultar o nome deixou informação identificadora."]
    ],
    trap: "Em questões sobre integridade, uma alternativa pode ser útil em outra fase e ainda falhar na fase perguntada. Uma auditoria posterior ajuda a localizar irregularidades. Para impedir uma participação específica, o controle precisa operar antes do ato.",
    quiz: {
      prompt: "Uma autarquia pretende avaliar se o tratamento de impedimentos protege a seleção antes do parecer. Qual medida fornece a evidência mais diretamente relacionada a esse propósito?",
      options: [
        ["Quantidade de orientações sobre conflito de interesses incluídas no plano publicado no exercício.","O volume de orientações publicadas não informa se as medidas foram aplicadas a tempo."],
        ["Proporção de casos com impedimento confirmado redistribuídos antes de qualquer parecer do avaliador impedido.","O indicador combina o grupo relevante, a providência esperada e o momento necessário à prevenção."],
        ["Número de inscrições recebidas em cada área temática contemplada pelo processo seletivo.","O volume de demanda contextualiza a operação, mas não demonstra como foram tratados os impedimentos."],
        ["Proporção de manifestações sobre conflitos recebidas pela ouvidoria após a divulgação dos resultados.","Relatos posteriores apoiam a detecção e a apuração. Seu número não demonstra a aplicação do controle preventivo em cada caso."]
      ],
      answer: 1
    },
    sources: [
      ["Decreto 9.203/2017, art. 19, eixos dos programas de integridade","https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2017/decreto/d9203.htm"],
      ["Decreto 11.529/2023, arts. 1º a 5º e 8º, Sitai e unidades setoriais","https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2023/decreto/d11529.htm"],
      ["Lei 12.813/2013, arts. 1º a 4º, conflito de interesses no Executivo federal","https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2013/lei/l12813.htm"],
      ["Lei 9.784/1999, arts. 18 e 19, impedimento no processo administrativo federal","https://www.planalto.gov.br/ccivil_03/leis/l9784.htm"],
      ["Decreto 10.153/2019, arts. 6º e 7º, salvaguardas de identidade","https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2019/decreto/d10153.htm"]
    ]
  },
  "D59.M04.T01": {
    title: "Quanto da mudança pode ser atribuído à política?",
    intro: "Um município oferece transporte para cursos noturnos. Depois da primeira turma, a taxa de conclusão sobe. É possível que o transporte tenha reduzido as faltas. Também é possível que o horário das aulas tenha mudado ou que a turma tenha recebido mais apoio pedagógico. Avaliar a política exige separar o que o programa entregou, o que aconteceu aos estudantes e que mudança teria ocorrido sem a intervenção.",
    sections: [
      ["A cadeia que liga a oferta ao resultado","Uma teoria da mudança descreve como recursos e atividades devem produzir entregas e por quais mecanismos essas entregas poderiam melhorar a vida das pessoas. Neste caso, veículos e orçamento permitem organizar linhas regulares. As viagens efetivamente realizadas são produtos. A frequência e a conclusão do curso são resultados de interesse.","Cada ligação depende de condições. A linha só pode reduzir as faltas por transporte se o horário permitir chegar às aulas e retornar para casa. Uma taxa baixa de uso pode decorrer do trajeto, da divulgação, da insegurança percebida ou da inexistência de demanda. O monitoramento precisa ajudar a localizar onde a cadeia está falhando."],
      ["Comparar com o que aconteceria sem a oferta","O impacto causal é a diferença entre o resultado com a política e aquele que, para a mesma população e período, ocorreria sem ela. O segundo cenário é o contrafactual. Uma pessoa não pode viver simultaneamente os dois cenários. O desenho da avaliação busca uma comparação capaz de representar o cenário ausente.","Uma simples comparação entre usuários e não usuários pode sofrer viés de seleção. As pessoas com mais dificuldade de deslocamento talvez procurem o transporte com maior frequência. Em outros contextos, os estudantes mais motivados podem aderir primeiro. Essas diferenças também afetam a conclusão do curso."],
      ["O que uma comparação entre trajetórias acrescenta","Uma possibilidade é comparar a mudança no grupo que recebeu a oferta com a mudança em grupo semelhante sem a oferta. A estratégia de diferenças em diferenças exige justificar que, sem a política, os resultados teriam seguido tendências paralelas. Mudanças simultâneas exclusivas de um grupo, alterações na composição das turmas ou efeitos sobre o grupo de comparação podem comprometer essa leitura.","Mesmo uma boa estimativa de efeito deve informar incerteza, população e período. A análise de custo por conclusão adicional usa a diferença de custos e o número de conclusões atribuíveis à intervenção. Dividir a despesa por todas as conclusões responde a outra pergunta."]
    ],
    glossary: [
      ["Produto","Bem ou serviço entregue pelas atividades do programa."],
      ["Contrafactual","Resultado que ocorreria na ausência da intervenção para a população de interesse."],
      ["Viés de seleção","Diferença sistemática entre grupos que distorce a comparação usada para estimar o efeito."]
    ],
    table: {
      caption: "Conclusão de curso em turmas hipotéticas de tamanho constante",
      headers: ["Grupo","Antes da oferta","Depois da oferta"],
      rows: [
        ["Territórios atendidos","60%","78%"],
        ["Territórios de comparação","58%","68%"],
        ["Diferença entre os grupos","2 pontos percentuais","10 pontos percentuais"]
      ]
    },
    examples: [
      ["Sob as hipóteses de diferenças em diferenças, qual efeito estimado aparece no quadro?","O primeiro grupo melhorou 78 − 60 = 18 pontos percentuais. O segundo melhorou 68 − 58 = 10 pontos. A diferença é de 18 − 10 = 8 pontos percentuais atribuíveis à oferta sob as hipóteses adotadas.","Outra forma é comparar as diferenças entre grupos. A distância passou de 2 para 10 pontos. A ampliação foi de 8 pontos."],
      ["Uma comparação válida estima ganho de 5 pontos percentuais de conclusão em 400 pessoas. A nova opção custa R$ 36.000,00 e a alternativa substituída custava R$ 12.000,00. Qual o custo incremental por conclusão adicional?","Há 400 × 0,05 = 20 conclusões adicionais estimadas. O gasto adicional é R$ 36.000,00 − R$ 12.000,00 = R$ 24.000,00. O custo é R$ 24.000,00 ÷ 20 = R$ 1.200,00 por conclusão adicional.","Multiplique o custo unitário por vinte e some o custo anterior. O total volta a R$ 36.000,00."]
    ],
    trap: "Uma meta de viagens pode ser cumprida mesmo que a frequência permaneça baixa. Para sustentar causalidade, uma meta cumprida ou uma série crescente ainda exige uma comparação defensável.",
    quiz: {
      prompt: "Em uma avaliação de transporte, apenas as regiões atendidas também passaram a oferecer tutoria gratuita no mesmo mês. Qual é a principal ameaça à interpretação causal do aumento da conclusão?",
      options: [
        ["A tutoria pode explicar parte da mudança específica do grupo atendido.","Uma segunda intervenção associada ao mesmo grupo e período dificulta separar os efeitos das duas políticas."],
        ["A comparação dispensa a análise das trajetórias porque os dois grupos foram medidos.","Ter dados dos dois grupos permite calcular diferenças, mas a validade da interpretação depende das hipóteses do desenho."],
        ["A taxa de conclusão passou a medir diretamente o número de viagens realizadas.","Conclusão e viagens continuam sendo indicadores de dimensões distintas."],
        ["O custo adicional do transporte identifica automaticamente o efeito da tutoria.","O valor gasto não permite determinar o resultado que ocorreria sem uma das intervenções."]
      ],
      answer: 0
    },
    sources: [
      ["Casa Civil e Ipea, Avaliação de políticas públicas, guia prático de análise ex post, volume 2, avaliação de impacto e retorno econômico e social","https://www.gov.br/agricultura/pt-br/acesso-a-informacao/acoes-e-programas/programas-projetos-acoes-obras-e-atividades/publicacoes/avaliacao_de_politicas_publicas_expost.pdf"]
    ]
  },
  "D60.M01.T01": {
    title: "Quem responde por qual função na segurança pública",
    intro: "Em uma prova de legislação, a mesma palavra “polícia” pode indicar uma instituição, uma função de investigação ou uma atividade de preservação da ordem. A atribuição constitucional depende tanto do tipo de atuação quanto da esfera e da redação considerada. Este estudo toma o texto constitucional consultado em 30 de dezembro de 2026 e destaca as mudanças da Emenda Constitucional 142, de 3 de dezembro de 2026. Para uma prova histórica, confira o marco temporal indicado no edital.",
    sections: [
      ["A cooperação federativa e os limites de atribuição","O art. 144 da Constituição apresenta a segurança pública como dever do Estado, direito e responsabilidade de todos. O texto associa sua finalidade à proteção das pessoas e do patrimônio e à preservação da ordem pública. A redação da EC 142/2026 explicita o regime de cooperação federativa e a atuação integrada e descentralizada.","A descentralização distribui funções entre instituições de diferentes esferas. A integração procura permitir que essas instituições cooperem na realização de objetivos comuns. Um compromisso de cooperação não transfere automaticamente a competência constitucional de um órgão a outro.","O art. 144-A situa a articulação no Sistema Único de Segurança Pública. A referência à prevenção, à persecução e à execução penal permite distinguir objetivos do sistema de atribuições específicas dos seus integrantes. Uma questão pode pedir o nível institucional da articulação sem pedir o nome do órgão competente para uma atividade particular."],
      ["Investigação e policiamento ostensivo","A Polícia Federal exerce com exclusividade a função de polícia judiciária da União. A expressão final limita o alcance da exclusividade. O § 1º também descreve hipóteses próprias de apuração de infrações. Ao ler um enunciado sobre repercussão interestadual ou internacional, verifique a exigência de repressão uniforme e as ressalvas do dispositivo.","O § 4º atribui às polícias civis funções de polícia judiciária e apuração de infrações penais, ressalvada a competência da União e excluídas as infrações militares no recorte do dispositivo. Já o § 5º destaca a polícia ostensiva e a preservação da ordem pública para as polícias militares. Para os corpos de bombeiros militares, menciona a execução de atividades de defesa civil, além das atribuições previstas em lei.","O qualificativo “judiciária” costuma gerar confusão. A expressão designa uma função relacionada à apuração penal. Ela não transforma a instituição policial em órgão julgador nem lhe atribui o poder de proferir sentença penal."],
      ["O que mudou nas vias federais e no âmbito municipal","Na redação atualizada do § 2º, a Polícia Rodoviária Federal exerce, na forma da lei, policiamento ostensivo em rodovias, ferrovias e hidrovias federais, ressalvadas as competências das Forças Armadas. A EC 142/2026 revogou o inciso III do caput e o § 3º, que tratavam da Polícia Ferroviária Federal. Material anterior à emenda pode conservar a redação histórica.","No âmbito local, o § 8º continua prevendo guardas municipais destinadas à proteção de bens, serviços e instalações do município. O inciso VII e o § 8º-A passam a prever polícias municipais de natureza civil, organizadas em carreira, para policiamento ostensivo e comunitário, atendidos os requisitos constitucionais.","O texto prevê condições como capacidade financeira, formação de acordo com parâmetros nacionais e integração entre instituições. Veda a coexistência, no mesmo município, de órgãos municipais de segurança com atribuições sobrepostas. Portanto, uma questão não pode deduzir a criação automática de uma nova corporação simplesmente da existência de uma guarda. O § 8º-B atribui ao Ministério Público o controle externo de guardas e polícias municipais."],
      ["Custódia, controle funcional e participação social","O § 5º-A descreve as polícias penais federal, estaduais e distrital como órgãos de natureza civil vinculados ao órgão administrador do sistema penal da respectiva unidade federativa. Atribui-lhes funções de custódia, ordem, disciplina e segurança dos estabelecimentos penais, na forma da lei. O § 5º-B refere-se, separadamente, à segurança e gestão das unidades socioeducativas pelos órgãos próprios dos estados e do Distrito Federal.","Para uma questão sobre responsabilização, identifique o propósito da atuação. O § 13 trata da apuração de responsabilidade funcional pelas corregedorias, preservado o poder disciplinar hierárquico. O § 14 associa as ouvidorias à promoção da transparência e do controle social. Receber uma manifestação, apurar responsabilidade e exercer controle externo são funções que podem se relacionar, mas dependem de fundamentos distintos."]
    ],
    glossary: [
      ["Competência","Conjunto de atribuições que a Constituição ou a lei confere a determinado órgão."],
      ["Polícia judiciária","Função relacionada à apuração de infrações e ao auxílio à persecução penal, nos limites constitucionais e legais."],
      ["Controle social","Acompanhamento da atuação estatal pela sociedade por meios de participação e transparência."]
    ],
    table: {
      caption: "Atribuições selecionadas na Constituição após a EC 142/2026",
      headers: ["Instituição","Função em destaque","Ponto de conferência"],
      rows: [
        ["Polícia Federal","Polícia judiciária da União","O âmbito federal delimita a exclusividade"],
        ["Polícias civis","Apuração de infrações penais","Competência da União ressalvada e exceção militar"],
        ["Polícia Rodoviária Federal","Policiamento ostensivo das três categorias de vias federais","Ressalva das competências das Forças Armadas"],
        ["Polícias penais","Custódia e segurança de estabelecimentos penais","Separar a previsão relativa a unidades socioeducativas"],
        ["Corregedorias","Apuração de responsabilidade funcional","Distinguir do controle social e do controle externo"]
      ]
    },
    examples: [
      ["Uma apostila antiga conserva a Polícia Ferroviária Federal como resposta para a previsão atual de policiamento ostensivo das ferrovias federais. Como revisar o material sem apagar o contexto da questão antiga?","Registre a edição e o marco da questão original. Para o texto após a EC 142/2026, aponte a Polícia Rodoviária Federal nos limites do § 2º. Preserve a formulação antiga apenas com indicação de seu contexto histórico.","O art. 5º da emenda confirma a revogação do inciso III e do § 3º. O novo § 2º identifica a instituição e a ressalva aplicável."],
      ["Um município já possui guarda e pretende manter outra estrutura municipal com atribuições sobrepostas. A proposta invoca apenas a menção às polícias municipais no inciso VII. Qual ponto foi omitido?","O reconhecimento constitucional da categoria convive com condições para a criação e uma vedação expressa à sobreposição no âmbito municipal. A proposta precisa ser examinada à luz do § 8º-A, especialmente o inciso III.","A palavra “poderão” revela a faculdade condicionada. A simples existência do inciso VII não resolve a compatibilidade das atribuições."],
      ["Um relatório reúne o total de manifestações de usuários e o número de processos disciplinares concluídos. A diferença entre os totais prova omissão de apuração?","Os indicadores medem eventos diferentes. Uma manifestação pode pedir informação, outras podem tratar do mesmo fato e um processo pode começar e terminar em períodos distintos. A comparação requer classificação e vínculo entre os registros.","Verifique períodos, tipos de demanda, unidade de contagem e competência. Os totais agregados não demonstram sozinhos responsabilidade funcional."]
    ],
    trap: "Ao encontrar uma competência exclusiva, leia até o final do complemento. A exclusividade referente à polícia judiciária da União não elimina as atribuições constitucionais das polícias civis, a cooperação federativa ou o controle por instituições competentes.",
    quiz: {
      prompt: "Após a EC 142/2026, qual associação entre instituição e finalidade encontra apoio direto nos §§ 13 e 14 do art. 144?",
      options: [
        ["Ouvidorias realizam, com exclusividade, a apuração disciplinar dos profissionais de segurança.","A apuração de responsabilidade funcional aparece ligada às corregedorias. A Constituição preserva também o poder disciplinar hierárquico."],
        ["Corregedorias exercem a função constitucional de controle externo das guardas municipais.","O § 8º-B atribui esse controle externo ao Ministério Público. A corregedoria tem atribuição funcional distinta."],
        ["Corregedorias apuram responsabilidade funcional e ouvidorias promovem transparência e controle social.","Os parágrafos associam cada estrutura a uma finalidade própria e preservam a autonomia no exercício das respectivas competências."],
        ["Ouvidorias substituem o poder disciplinar hierárquico quando recebem manifestações.","Receber manifestações não extingue a atribuição disciplinar hierárquica que o § 13 preserva."]
      ],
      answer: 2
    },
    sources: [
      ["Constituição Federal de 1988, arts. 144 e 144-A, texto consultado em 30/12/2026","https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm"],
      ["Emenda Constitucional 142, de 03/12/2026, arts. 1º, 2º, 5º e 6º","https://www.planalto.gov.br/ccivil_03/constituicao/emendas/emc/emc142.htm"]
    ]
  },
  "D42.M02.T01": {
    title: "Um negócio pode ser válido e ainda não produzir o efeito esperado",
    intro: "Uma associação celebra dois contratos. No primeiro, o uso de uma sala ficará disponível em 1º de março do ano seguinte. No segundo, o direito de receber material só será adquirido se um projeto obtiver aprovação de uma entidade independente. Ambos mencionam o futuro. A certeza do evento e o efeito que ficou pendente levam a conclusões diferentes.",
    sections: [
      ["Antes da eficácia, examine a validade","O art. 104 do Código Civil reúne três grupos de requisitos. O agente deve ser capaz. O objeto precisa ser lícito, possível e determinado ou determinável. A forma deve respeitar a que a lei prescreve ou, quando houver liberdade de forma, não contrariar proibição legal.","Um objeto é determinável quando há critérios que permitem chegar à sua identificação. Imagine a entrega de todas as caixas de uma remessa individualizada por número, cujo total será apurado no recebimento. Há um critério verificável para identificar o conjunto, embora a quantidade exata ainda não conste do enunciado."],
      ["Dois defeitos, consequências distintas","Um negócio cujo objeto seja ilícito enquadra-se na nulidade prevista no art. 166, II. O art. 169 afasta a confirmação do negócio nulo e impede que apenas o decurso do tempo o torne válido. Um compromisso de executar atividade proibida por lei não se torna válido pela reafirmação das partes.","A anulabilidade tem regime próprio. O art. 171 inclui a incapacidade relativa e vícios como erro, dolo e coação, observados seus requisitos específicos. O negócio anulável admite confirmação pelas partes, ressalvado direito de terceiro. A palavra “engano” em um relato cotidiano ainda exige verificar os pressupostos legais do erro relevante."],
      ["O evento futuro e o direito que ele afeta","A condição suspensiva subordina a eficácia à ocorrência de evento futuro e incerto. Enquanto ele não ocorre, o direito visado ainda não foi adquirido. No contrato do material, a aprovação por entidade independente pode ocorrer ou ser negada. A conclusão decorre da incerteza do evento e da função que a cláusula lhe atribui.","O termo inicial vincula o início do exercício do direito a evento futuro certo. Pelo art. 131, o exercício fica suspenso, mas a aquisição do direito não. No primeiro contrato, pressuposta sua validade, a chegada de uma data determinada é certa. O uso do espaço só poderá ser exercido no momento combinado."]
    ],
    glossary: [
      ["Condição suspensiva","Cláusula que torna a aquisição do direito dependente da ocorrência de evento futuro e incerto."],
      ["Termo inicial","Marco futuro certo a partir do qual se pode exercer o direito, no recorte do art. 131."],
      ["Confirmação","Ato pelo qual se mantém um negócio anulável nas condições admitidas pela lei."]
    ],
    table: {
      caption: "Como localizar a pergunta jurídica do enunciado",
      headers: ["Situação","Questão central","Regra de referência"],
      rows: [
        ["Objeto ilícito","Há causa de nulidade?","Arts. 166, II, e 169"],
        ["Vício de vontade juridicamente caracterizado","Existe hipótese de anulabilidade?","Arts. 171 e 172"],
        ["Direito dependente de aprovação futura incerta","Quando ocorre a aquisição?","Arts. 121 e 125"],
        ["Uso permitido a partir de data certa","Quando se inicia o exercício?","Art. 131"]
      ]
    },
    examples: [
      ["Uma cláusula concede o direito ao prêmio se o projeto vencer uma seleção externa. Antes do resultado, o organizador diz que o direito já foi adquirido e só resta esperar a data da cerimônia. A afirmação procede?","O resultado da seleção é incerto. Se a vitória condiciona a aquisição do prêmio, falta o evento previsto na condição suspensiva. A data da cerimônia não elimina essa incerteza.","Compare com o caso em que o projeto já venceu e a entrega ficou marcada para dia certo. Nesse segundo momento, a data pode regular o exercício de um direito já adquirido."],
      ["Um parecer considera nulo um negócio porque falta conhecer o número exato de sacas de um lote já identificado por armazém e código, vendido integralmente. Esse motivo basta?","O art. 104 admite objeto determinável. A identificação objetiva do lote permite apurar a quantidade. A falta do número no texto não basta para concluir pela nulidade alegada.","Cheque se o critério permite reconhecer as sacas sem uma escolha arbitrária posterior. A conclusão sobre esse requisito não dispensa examinar capacidade, licitude, possibilidade e forma."]
    ],
    trap: "A condição também pode ser resolutiva. Nesse caso, a ocorrência do evento afeta um direito que já produz efeitos. Para distinguir as hipóteses, observe se a cláusula adia o nascimento do direito ou relaciona o evento ao seu fim.",
    quiz: {
      prompt: "Um contrato válido confere desde já o direito de usar um espaço, mas fixa o início do exercício para 2 de julho do próximo ano, sem outro requisito. Qual análise é compatível com o Código Civil?",
      options: [
        ["A existência de uma data futura torna o negócio anulável.","O adiamento do exercício é compatível com a validade do negócio."],
        ["Há termo inicial, que suspende o exercício do direito já adquirido.","A data constitui marco futuro certo. O art. 131 separa aquisição e exercício."],
        ["Existe condição suspensiva porque o espaço ainda não pode ser usado.","Essa conclusão exigiria evento futuro incerto como condição de aquisição."],
        ["Existe condição resolutiva porque o contrato menciona um marco temporal.","A data marca o início do exercício. Não se descreve evento incerto que extinga o direito."]
      ],
      answer: 1
    },
    sources: [
      ["Código Civil, Lei 10.406/2002, arts. 104, 107, 121, 125, 127, 128, 131, 166, 169, 171 e 172","https://www.planalto.gov.br/ccivil_03/leis/2002/l10406compilada.htm"]
    ]
  },
  "D51.M05.T01": {
    title: "Dois prazos correm dentro da mesma resposta da ouvidoria",
    intro: "Uma pessoa apresenta reclamação sobre uma demora na emissão de certidão. A ouvidoria precisa consultar a unidade responsável para entender o ocorrido. O usuário espera a decisão final, enquanto a equipe de atendimento aguarda esclarecimentos. A lei trata dessas duas obrigações em partes diferentes do mesmo artigo.",
    sections: [
      ["Antes de contar os dias, identifique o procedimento","A Carta de Serviços ao Usuário descreve o que o órgão oferece, como obter o serviço e quais padrões de qualidade observar. Ela permite saber, por exemplo, quais documentos são necessários e a previsão de prazo para concluir a prestação. Uma reclamação sobre o funcionamento do serviço segue o tratamento próprio das manifestações.","O prazo para emitir a certidão e o prazo para encaminhar a decisão da ouvidoria sobre a reclamação têm objetos diferentes. Também existe procedimento próprio para acesso à informação pública pela Lei 12.527/2011. O fato de o portal receber mais de um tipo de solicitação não unifica os regimes."],
      ["Identifique quem deve responder a quem","Na Lei 13.460/2017, o caput do art. 16 estabelece trinta dias para a ouvidoria encaminhar a decisão administrativa final ao usuário. Admite uma única prorrogação, justificada e por igual período.","No parágrafo único, a ouvidoria pode pedir diretamente informações e esclarecimentos aos agentes públicos do órgão ou entidade ao qual se vincula. Para atender esse pedido interno, o prazo é de vinte dias, também sujeito a uma única prorrogação justificada por igual período."],
      ["Os prazos se encaixam no fluxo de trabalho","O parágrafo único manda observar o prazo do caput. A comunicação interna fornece elementos para a resposta externa. O pedido de esclarecimento não cria uma etapa adicional de vinte dias a ser somada aos trinta do usuário. Por isso, a equipe precisa acompanhar a data da consulta, o tempo restante e a necessidade de analisar a resposta recebida.","Se a colaboração interna precisar de prorrogação, é necessário avaliar o efeito sobre a resposta ao usuário. A ampliação de um prazo não prorroga o outro automaticamente. Cada decisão deve observar os requisitos aplicáveis. As contas abaixo comparam durações legais. A indicação de uma data de vencimento no calendário exigiria as regras de contagem pertinentes."]
    ],
    glossary: [
      ["Caput","Parte inicial do artigo, antes de seus parágrafos ou demais desdobramentos."],
      ["Manifestação","Comunicação do usuário sobre a prestação de serviços ou a conduta de agentes, nas modalidades abrangidas pela lei."],
      ["Prorrogação","Extensão de prazo admitida nas condições previstas na norma."]
    ],
    table: {
      caption: "Duas obrigações do art. 16 da Lei 13.460/2017",
      headers: ["Quem tem de agir","Entrega","Prazo inicial e extensão possível"],
      rows: [
        ["Ouvidoria perante o usuário","Encaminhar a decisão administrativa final","30 dias e mais 30, uma vez e com justificativa"],
        ["Agente consultado pela ouvidoria","Responder à solicitação de esclarecimento","20 dias e mais 20, uma vez e com justificativa"],
        ["Equipe que coordena o fluxo","Compatibilizar a consulta e a decisão final","Preservar a referência externa, sem adicionar automaticamente os intervalos"]
      ]
    },
    examples: [
      ["Uma unidade comunica “temos cinquenta dias para concluir a manifestação, pois a consulta técnica levará vinte e a resposta final leva trinta”. Como avaliar?","A soma cria um prazo inicial externo sem base no art. 16. O prazo ordinário da decisão final é de trinta dias. A consulta precisa ser administrada dentro desse compromisso.","Se o esclarecimento chegar cedo, a ouvidoria pode analisar e responder antes do limite. A lei não exige aguardar o consumo de ambos os prazos."],
      ["A ouvidoria prorrogou justificadamente o prazo externo por igual período. Um agente que acaba de receber a consulta interna conclui ter sessenta dias para responder. Onde está o erro?","O agente aplicou o limite externo ampliado à obrigação interna. O prazo inicial da consulta permanece de vinte dias. A eventual prorrogação interna tem requisitos próprios.","A pergunta decisiva é quem receberá a entrega. Os agentes consultados enviam informações à ouvidoria, que depois encaminha a decisão ao usuário."]
    ],
    trap: "Responder à manifestação pode exigir explicar por que um documento não foi emitido. O prazo da ouvidoria não se converte por isso no prazo de emissão de todos os documentos administrativos.",
    quiz: {
      prompt: "Uma questão pede o prazo inicial para um agente da própria entidade responder a pedido de esclarecimento da ouvidoria e o limite inicial para a decisão final chegar ao usuário, nessa ordem. Quais durações o art. 16 estabelece?",
      options: [
        ["Trinta dias e vinte dias.","A resposta inverte o destinatário de cada comunicação."],
        ["Vinte dias e cinquenta dias.","Os vinte dias da consulta não se somam ao prazo externo de trinta."],
        ["Quarenta dias e sessenta dias.","Essas durações pressupõem prorrogações válidas dos dois prazos. A questão pede os períodos iniciais."],
        ["Vinte dias e trinta dias.","O primeiro período está no parágrafo único e o segundo no caput. Cada prorrogação exige justificativa e só pode ocorrer uma vez por igual período."]
      ],
      answer: 3
    },
    sources: [
      ["Lei 13.460/2017, arts. 7º, 9º a 12 e 16, Carta de Serviços, manifestações e ouvidorias","https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2017/lei/l13460.htm"],
      ["Lei 12.527/2011, arts. 10 e 11, procedimento de acesso à informação","https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2011/lei/l12527.htm"]
    ]
  },
  "D52.M02.T01": {
    title: "Por que encurtar uma tarefa pode deixar o prazo do projeto igual",
    intro: "Uma exposição depende da montagem do espaço e da preparação dos textos. A equipe de revisão espera os dois trabalhos para conferir se as legendas correspondem às peças instaladas. Entregar os textos mais cedo pode liberar a equipe de redação, embora a revisão continue aguardando a montagem. O calendário é determinado pelas dependências entre as atividades.",
    sections: [
      ["Da lista de trabalhos à rede de precedência","Uma decomposição do escopo identifica entregas e componentes do projeto. Para montar o cronograma é preciso identificar as atividades necessárias, sua duração, as dependências e os recursos. A ordem da lista em uma planilha pode ser apenas uma forma de organização. Só uma dependência estabelece que determinada tarefa precisa aguardar outra.","Neste exercício, todas as ligações são do tipo término para início, sem intervalo adicional. Cada sucessora só começa quando todas as suas antecessoras terminam. Considere dias de trabalho iguais, equipe disponível para cada frente simultânea e durações conhecidas. O instante zero é a origem da contagem. Uma atividade de dois dias iniciada ali termina no instante 2."],
      ["Percorra os caminhos até o encontro","Para uma tarefa sem predecessora, o início mais cedo coincide com a origem do projeto. Some a duração ao início para encontrar o término mais cedo. Se uma tarefa precisa esperar duas entregas, escolha o maior entre os dois términos. Esse é o primeiro instante em que ambas as condições estarão satisfeitas.","O caminho de maior duração entre o início e o fim da rede define a menor duração possível do projeto nesse modelo. É o caminho crítico. Se dois caminhos empatam no maior valor, ambos são críticos. Reduzir uma atividade exclusiva de um deles pode deixar o outro determinando o prazo."],
      ["Quanto atraso cabe sem empurrar a data final?","Para calcular a folga total, determine também os últimos instantes que preservam o término planejado. Parta do fim e volte pela rede. O término mais tarde de uma atividade que alimenta várias sucessoras deve respeitar o menor entre os inícios mais tarde dessas sucessoras.","A diferença entre o início mais tarde e o início mais cedo é a folga total da atividade. Quando duas atividades compartilham o mesmo trecho de um caminho, uma pode consumir tempo que parecia disponível para a outra. Não some folgas sem considerar essas dependências. Novos limites de recursos também podem mudar o cronograma."]
    ],
    glossary: [
      ["Predecessora","Atividade que impõe uma condição de precedência a outra tarefa."],
      ["Caminho crítico","Sequência de atividades que determina a duração mínima da rede sob as premissas adotadas."],
      ["Folga total","Atraso admissível da atividade sem deslocar o término de referência do projeto."]
    ],
    table: {
      caption: "Exposição hipotética, dias contados desde o instante zero",
      headers: ["Atividade e duração","Depende do término de","Intervalo mais cedo"],
      rows: [
        ["A. Conferir acervo, 2 dias","Nenhuma atividade","Do instante 0 ao 2"],
        ["B. Montar espaço, 6 dias","A","Do instante 2 ao 8"],
        ["C. Preparar textos, 3 dias","A","Do instante 2 ao 5"],
        ["D. Validar traduções, 2 dias","C","Do instante 5 ao 7"],
        ["E. Revisar conjunto, 1 dia","B e D","Do instante 8 ao 9"]
      ]
    },
    examples: [
      ["Quais são o prazo mínimo da exposição e a folga da validação das traduções?","O caminho A, B, E dura 2 + 6 + 1 = 9 dias. O caminho A, C, D, E dura 2 + 3 + 2 + 1 = 8 dias. A validação pode terminar até o instante 8 e seu término mais cedo é 7. Sua folga é de um dia.","A revisão final começa quando os dois ramos estão prontos. O maior término entre 8 e 7 é 8. Somando a revisão, o projeto chega ao instante 9."],
      ["Uma técnica reduz a montagem de seis para quatro dias. O projeto ganha dois dias?","O ramo da montagem passa a durar 2 + 4 + 1 = 7 dias. O ramo com tradução continua exigindo oito. O projeto cai de nove para oito dias, ganho de um dia.","Ao fim do instante 6, a montagem está concluída. A validação termina apenas no instante 7. A revisão ainda precisa de um dia depois disso."]
    ],
    trap: "Uma tarefa curta pode pertencer a todos os caminhos críticos. Uma tarefa longa pode ter folga. O efeito de encurtá-la depende da posição na rede e dos outros caminhos.",
    quiz: {
      prompt: "A montagem da tabela foi reduzida para cinco dias, mantendo todas as outras durações. Se for possível encurtar uma única atividade em mais um dia, qual mudança reduz necessariamente o prazo total nesse modelo?",
      options: [
        ["Diminuir a conferência do acervo de dois dias para um.","Os dois caminhos passaram a durar oito dias. Como ambos começam pela conferência, reduzir essa etapa diminui os dois totais para sete."],
        ["Diminuir a montagem de cinco para quatro dias.","O ramo de textos e tradução ainda leva oito dias com a abertura e a revisão."],
        ["Diminuir a preparação de textos de três para dois dias.","A montagem continua sustentando um caminho completo de oito dias."],
        ["Diminuir a validação das traduções de dois para um dia.","Somente o ramo da tradução seria reduzido. A revisão ainda aguarda o término da montagem."]
      ],
      answer: 0
    },
    sources: [
      ["Enap, Elaboração de Projetos, material de 2016, método do caminho crítico, pp. 95–97","https://repositorio.enap.gov.br/server/api/core/bitstreams/3b02e39e-2152-4eba-a19e-b7d19fc35d31/content"]
    ]
  },
  "D54.M02.T01": {
    title: "Como conferir um lançamento pelo efeito nas contas",
    intro: "Um comprovante mostra que a empresa pagou R$ 600,00 a um fornecedor. Para registrar o fato, o valor e a direção do dinheiro ajudam a encontrar uma conta, mas a contrapartida depende da história da operação. É preciso saber se houve quitação de dívida anterior, compra à vista ou adiantamento para uma entrega futura.",
    sections: [
      ["A primeira pergunta é o que mudou","Uma conta de ativo de natureza devedora aumenta por débito e diminui por crédito. Uma conta comum de obrigação tem natureza credora e reage de modo inverso. Despesas normalmente aumentam por débito e receitas por crédito. A regra descreve o lado do registro que aumenta a conta, não um juízo de valor sobre a operação.","Se o fornecedor já possuía um crédito registrado contra a empresa, pagar o principal reduz a obrigação. A empresa debita Fornecedores e credita Bancos pelo valor transferido. A redução simultânea de ativo e passivo preserva o patrimônio líquido quando não há encargos ou descontos."],
      ["Uma transferência pode liquidar mais de uma parcela","Suponha que a empresa transfira R$ 600,00, sendo R$ 570,00 de principal já registrado e R$ 30,00 de juros do próprio período ainda não reconhecidos. O banco diminui em R$ 600,00. A dívida registrada diminui em R$ 570,00. A diferença é despesa financeira no cenário proposto.","O crédito em Bancos é único. Os débitos se repartem entre Fornecedores e Despesa de juros. Se os juros já estivessem registrados em obrigação própria, o débito correspondente reduziria essa obrigação. Repetir a despesa reduziria o resultado duas vezes pelo mesmo fato."],
      ["Do diário ao saldo por conta","O diário permite acompanhar os fatos em ordem cronológica. O razão reúne os movimentos de cada conta. Num razonete didático, os débitos ficam à esquerda e os créditos à direita. Uma conta de natureza devedora com saldo inicial de R$ 1.000,00, débito de R$ 200,00 e crédito de R$ 300,00 termina com R$ 900,00 devedores.","A igualdade das somas devedoras e credoras é uma conferência aritmética. Ela pode sobreviver a uma dupla contabilização ou à escolha de uma conta errada. Para verificar a substância, confronte data, documento, natureza do evento e saldo que deveria restar."]
    ],
    glossary: [
      ["Contrapartida","Conta ou conjunto de contas que completa o registro do fato em partidas dobradas."],
      ["Natureza da conta","Lado em que normalmente se acumulam os aumentos e o saldo da conta."],
      ["Razonete","Representação simplificada dos débitos, créditos e saldo de uma conta."]
    ],
    table: {
      caption: "Pagamento de R$ 600,00, com principal anterior e juros ainda não registrados",
      headers: ["Conta movimentada","Débito","Crédito"],
      rows: [
        ["Fornecedores","R$ 570,00","R$ 0,00"],
        ["Despesa de juros","R$ 30,00","R$ 0,00"],
        ["Bancos","R$ 0,00","R$ 600,00"],
        ["Total do lançamento","R$ 600,00","R$ 600,00"]
      ]
    },
    examples: [
      ["E se o pagamento de R$ 600,00 for adiantamento integral para material que será recebido no mês seguinte, sem dívida anterior?","A empresa troca dinheiro pelo direito de receber o material. Debite Adiantamento a fornecedores e credite Bancos por R$ 600,00. Ambas as contas estão no ativo no exemplo.","O saldo bancário cai, mas o ativo total permanece igual. O lançamento não reconhece estoque ainda não entregue nem despesa de consumo."],
      ["Uma pequena empresa recebe R$ 1.500,00 por um serviço concluído. A receita já fora registrada a prazo no mês anterior. Que efeito terá o recebimento na receita deste mês?","Debite Bancos e credite Clientes por R$ 1.500,00. O direito a receber se transforma em depósito bancário. A receita do mês do recebimento não se altera por esse fato.","Se alguém creditasse novamente Receita, o saldo de Clientes continuaria mostrando uma dívida que o cliente já quitou. O balancete ainda poderia fechar."]
    ],
    trap: "O extrato foi elaborado sob a perspectiva do banco. Para a empresa, o depósito disponível representa um ativo. Identifique de qual entidade são os livros antes de escolher o lado do registro.",
    quiz: {
      prompt: "Uma conta de Fornecedores começa com saldo credor de R$ 2.400,00. A empresa liquida R$ 900,00 dessa dívida e assume nova obrigação de R$ 650,00 pela compra de material a prazo. Qual será o saldo final da conta?",
      options: [
        ["R$ 2.650,00 credores.","A conta teria aumentado com a quitação e diminuído com a nova compra. Os sentidos foram invertidos."],
        ["R$ 850,00 credores.","Esse valor foi obtido subtraindo também a nova compra. A aquisição a prazo aumenta a obrigação."],
        ["R$ 2.150,00 credores.","A quitação gera débito de R$ 900,00. A nova obrigação gera crédito de R$ 650,00. O saldo é 2.400 − 900 + 650 = 2.150, de natureza credora."],
        ["R$ 3.950,00 credores.","A soma trata a quitação como aumento da obrigação e ignora o efeito do pagamento."]
      ],
      answer: 2
    },
    sources: [
      ["OpenStax, Principles of Accounting, volume 1, seção 3.5, diário e razonetes","https://openstax.org/books/principles-financial-accounting/pages/3-5-use-journal-entries-to-record-transactions-and-post-to-t-accounts"],
      ["CVM, Resolução 136/2022, CPC 00 (R2), capítulo 4, ativo, passivo e resultado","https://conteudo.cvm.gov.br/export/sites/cvm/legislacao/resolucoes/anexos/100/resol136.pdf"]
    ]
  },
  "D56.M04.T01": {
    title: "De uma dotação insuficiente à abertura do crédito adequado",
    intro: "Uma unidade prevê que seus recursos orçamentários para manutenção vão acabar em agosto. Outra precisa executar despesa para a qual não existe dotação específica no orçamento. A expressão “precisamos de crédito” aparece nos dois casos. Para escolher a modalidade, é preciso descobrir o que já está autorizado e qual circunstância levou ao pedido.",
    sections: [
      ["Reforço, nova dotação ou situação excepcional","O crédito suplementar reforça uma dotação existente. O especial permite atender a despesa sem dotação específica. O extraordinário se destina a despesas imprevisíveis e urgentes, como as decorrentes de guerra, comoção interna ou calamidade pública. A exigência constitucional resulta da combinação dos dois requisitos, urgência e imprevisibilidade.","O nome do projeto pode enganar. Uma ação chamada “nova” pode caber em autorização orçamentária já existente. Da mesma forma, uma despesa rotineira que exige tramitação rápida no fim do ano não se torna automaticamente imprevisível. A classificação depende dos dados orçamentários e da situação material."],
      ["Localizar a autorização e a fonte","Para crédito suplementar ou especial, o art. 167, V, da Constituição exige prévia autorização legislativa e indicação dos recursos correspondentes. A Lei 4.320/1964 trata da abertura no art. 42 e exige recursos disponíveis e exposição justificativa no art. 43. O art. 165, § 8º, da Constituição admite autorização para abertura de créditos suplementares no texto da própria lei orçamentária anual.","Entre as fontes legais estão o superávit financeiro apurado no balanço patrimonial do exercício anterior, o excesso de arrecadação, a anulação parcial ou total de dotações ou créditos adicionais e o produto de operações de crédito autorizadas em condições jurídicas que permitam realizá-las. É preciso observar a disponibilidade e a ausência de comprometimento. O simples saldo de uma conta bancária não comprova superávit financeiro utilizável."],
      ["Quando o saldo pode atravessar o exercício?","O art. 167, § 2º, estabelece a vigência dos créditos especiais e extraordinários no exercício financeiro da autorização. Se o ato de autorização for promulgado nos últimos quatro meses do exercício, a Constituição admite reabertura no exercício seguinte, no limite do saldo. A reabertura é uma providência própria, distinta da existência de saldo.","Em um exercício coincidente com o ano civil, o período relevante vai de setembro a dezembro. A regra excepcional refere-se ao especial e ao extraordinário. Um crédito suplementar autorizado em dezembro não adquire, apenas pela data, a mesma possibilidade constitucional de reabertura."]
    ],
    glossary: [
      ["Dotação","Valor de crédito orçamentário destinado à realização de determinada despesa."],
      ["Crédito adicional","Autorização relativa a despesa sem dotação computada ou com dotação insuficiente na lei orçamentária."],
      ["Reabertura","Ato que permite incorporar ao exercício seguinte saldo elegível de crédito especial ou extraordinário, dentro dos limites constitucionais."]
    ],
    table: {
      caption: "Perguntas que discriminam modalidades de crédito",
      headers: ["Fato central","Modalidade a verificar","Cuidado de interpretação"],
      rows: [
        ["Autorização existente ficou insuficiente","Suplementar","Conferir limite legal e recursos"],
        ["Despesa sem dotação específica","Especial","Examinar autorização legislativa e fonte disponível"],
        ["Despesa urgente e imprevisível","Extraordinário","Conferir o pressuposto constitucional e o rito aplicável"]
      ]
    },
    examples: [
      ["Um crédito especial de R$ 90.000,00 foi autorizado por ato promulgado em novembro. Há R$ 24.000,00 de saldo no encerramento. Quanto poderá ser reaberto no exercício seguinte?","A autorização ocorreu dentro dos quatro meses finais e o crédito é especial. O limite de reabertura é R$ 24.000,00, observado o procedimento aplicável.","Reabrir o total original repetiria os R$ 66.000,00 já utilizados. Se a autorização tivesse sido promulgada em agosto, a condição temporal do § 2º faltaria."],
      ["Uma dotação para serviços contínuos precisa de reforço de R$ 40.000,00. Há R$ 28.000,00 de anulação disponível e R$ 20.000,00 de excesso de arrecadação já apurado, dos quais R$ 12.000,00 estão comprometidos. As fontes cobrem o pedido?","O reforço seria suplementar. A parte livre do excesso é R$ 20.000,00 − R$ 12.000,00 = R$ 8.000,00. Somando à anulação, as fontes cobrem R$ 36.000,00. Faltam R$ 4.000,00.","O erro de somar os R$ 20.000,00 integrais produziria R$ 48.000,00, contando recursos previamente destinados a outro uso."]
    ],
    trap: "A possibilidade de reabertura diz respeito ao crédito orçamentário disponível. Uma despesa já empenhada e ainda não paga exige análise de restos a pagar, com regras próprias.",
    quiz: {
      prompt: "Um órgão pretende reforçar dotação específica de manutenção. A necessidade decorre de consumo previsível acima da estimativa e a autorização ocorrerá em outubro. Qual conclusão decorre desses dados?",
      options: [
        ["Será especial, pois a necessidade de reforço foi identificada no último quadrimestre do exercício.","O período da autorização não altera o fato de a dotação já existir."],
        ["Será suplementar, e a autorização em outubro não lhe estende a exceção do art. 167, § 2º.","A despesa precisa de reforço. A regra excepcional de reabertura menciona especiais e extraordinários."],
        ["Será extraordinário, diante da necessidade de reforço a poucos meses do fim do exercício.","A proximidade do encerramento não demonstra imprevisibilidade e urgência constitucionais."],
        ["Será especial, com transferência integral do valor originalmente autorizado para o orçamento do exercício seguinte.","A dotação já existe. Mesmo para crédito especial elegível, a reabertura depende de saldo remanescente e do procedimento correspondente."]
      ],
      answer: 1
    },
    sources: [
      ["Lei 4.320/1964, arts. 34 e 40 a 46, créditos adicionais","https://www.planalto.gov.br/ccivil_03/leis/l4320.htm"],
      ["Constituição Federal de 1988, arts. 165, § 8º, e 167, V e §§ 2º e 3º","https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm"]
    ]
  },
}
