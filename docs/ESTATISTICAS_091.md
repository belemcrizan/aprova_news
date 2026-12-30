# Minha evolução · como reproduzir o painel de questões

Em **Minha evolução**, comece por **Seu desempenho em questões**. Escolha o período, a atividade e a matéria. Abra os filtros adicionais para isolar um módulo, objetivo, edital ou edição, banca registrada, nível, formato, exposição, apoio ou sessão. **Limpar filtros** recupera o histórico inteiro. Os outros painéis da página têm escopo próprio. Um treino em andamento pode ter correções no painel de erros e continuar ausente do agregado de atividades entregues.

## Unidade de observação

`evidence091` em [stats091.js](../src/stats091.js) deriva as linhas na abertura, sem um segundo histórico a sincronizar. Considera as atividades objetivas com data de encerramento em `history`, os simulados entregues em `mocks`, o histórico de tribunais, as respostas diagnósticas encerradas e os pares reversos concluídos, atuais e arquivados. Cada par concluído produz duas linhas. Um rascunho de escrita, uma abertura de aula ou um cartão revelado não cria um acerto.

Uma posição na mesma sessão contribui uma vez. Atribui-se uma matéria e um objetivo principal quando registrados. Sessões importadas sem essa precisão mantêm o módulo ou o rótulo de ausência. A leitura de linhas antigas por si só não autoriza inferir banca, nível, consulta, tempo dedicado ou resultado oficial. Nos recortes de tribunais, a matéria é a do vínculo curricular. A nota de uma prova convertida em treino permanece separada.

## Cálculos que podem ser conferidos

| Medida | Definição e tratamento de casos extremos |
| --- | --- |
| Válidas | Total menos anuladas. É a soma de acertos, erros e brancos. |
| Respondidas | Acertos mais erros. Uma resposta errada conta mesmo em uma atividade com penalidade. |
| Taxa geral | 100 × acertos ÷ válidas. Só brancos resulta em 0%. Sem válidas, a taxa é indisponível. |
| Taxa entre respondidas | 100 × acertos ÷ respondidas. Sem respostas, mostra “Sem respostas”. |
| Nota líquida | Acertos menos o fator de penalização do perfil multiplicado pelos erros. Exibida quando resta uma única sessão completa de simulado com regra registrada. |
| Repetição | O mesmo ID já apareceu antes no histórico local ou a atividade indica repetição. A primeira ocorrência é decidida antes dos filtros. Não mede novidade conceitual entre questões da mesma família. |
| Ajuda | Indicador gravado na atividade ou conversão da tentativa. Pode coincidir com acerto, erro ou branco. A falta de registro não demonstra resolução independente. |
| Período | 7, 30 ou 90 dias civis incluindo hoje, no relógio local. Data ausente fica fora de janelas recentes. |
| Comparação | Diferença em pontos percentuais entre duas sessões completas elegíveis. Exige mesma regra registrada, modalidade, escopo e distribuição de formatos, objetivos e níveis. Exclui recorte parcial, ajuda, anulação, repetição, data ou ID ausentes. Não presume equivalência estatística. |

Por exemplo, 24 acertos, 4 erros, 1 branco e 1 anulação dão 29 válidas e 28 respondidas. A taxa geral é 82,76% e a taxa entre respondidas é 85,71%, antes do arredondamento de exibição. Um perfil com desconto unitário dá 20 pontos líquidos. O consolidado soma itens de todas as sessões selecionadas. Uma sessão com 1 acerto de 1 e outra com 4 de 9 resultam em 5 de 10, ou 50%.

A decisão de aprovação continua no motor de provas. Este painel não arredonda notas para conceder domínio. Os três caminhos de retomada priorizam o número absoluto de erros e brancos entre os módulos filtrados. Uma amostra com menos de dez válidas recebe aviso. Uma matéria mais praticada pode aparecer primeiro simplesmente pelo volume.

## Limites, exportação e teste

**Exportar resumo em JSON** registra horário, filtros e contagens por atividade, matéria, módulo, nível e recorte. Não inclui respostas em texto livre, comentários, notas privadas ou enunciados. A data e o recorte ainda podem identificar hábitos de estudo. O relatório não substitui o backup para restauração.

[Casos unitários](../tests/stats091.test.js) exercitam agregação sobre 12 mil linhas, datas, ausência de base, tentativas repetidas e reconciliação. [Navegação](../tests/stats091.py) verifica 3 pares, 150 itens de tribunal, lacunas, leitura a 200%, restauração e conteúdo do resumo. Não foram medidos tempo ativo com pausas, retenção de longo prazo, percentis ou efeito causal da prática. Filtros não acompanham a navegação para outra página.
