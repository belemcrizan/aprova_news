# Provas reservadas de português e leitura

## Escopo do lote

O arquivo [languageForms.js](../src/languageForms.js) contém cinco pares de reservas. Cada reserva tem 42 itens. As provas usam os totais de cada nível da matriz escolhida, com 20 ou 30 itens no total. A forma A e a B são selecionadas pelo histórico de provas concluídas no módulo. A terceira prova volta ao banco clássico quando esgotadas as duas reservas. Um treino não consome uma reserva de prova.

| Módulo | Objeto das tarefas | Forma A + B |
| --- | --- | --- |
| D01.M01 | Ordenação, análise de letras e sons, segmentação de textos e leitura de verbetes | 42 + 42 |
| D01.M02 | Divisão silábica, extensão, tonicidade e reconhecimento de grupos de letras ou sons | 42 + 42 |
| D01.M03 | Grafia, iniciais, hífen, usos dos porquês e distinções por contexto | 42 + 42 |
| D02.M01 | Leitura de avisos de despacho, calendários, instruções condicionais e mapas lineares por linha e coluna | 42 + 42 |
| D02.M02 | Tema, ideia principal, defesa de uma posição, leitores, sequência textual e alcance de manchetes | 42 + 42 |

Os estímulos são autorais. Os dados de notícias e boletins são fictícios. Os enunciados não são transcrições de provas reais. A seção da aula e o tópico do currículo são identificados separadamente. O treino de recuperação usa o identificador já conhecido pelo gerador clássico de cada nível.

## Como verificar

O comando `node --test tests/languageForms.test.js` verifica o inventário, a associação curricular, as cinco escolaridades, montagens com cinco ou quatro alternativas e julgamento de propostas, esgotamento e replay de cada forma pelo histórico. Compara enunciados com exemplos, itens e amostras do treino. Há ainda verificações independentes de percursos no mapa, pontuação, leitura, tonicidade e preenchimento de lacunas.

Nas questões de resposta única, compare a escolha com o trecho ou a propriedade indicada. Nas fichas, confira a posição de cada campo. O comentário identifica os campos divergentes e a resolução reconstrói a sequência pedida. Os mapas têm três linhas lidas da esquerda para a direita, sem exigir interpretação por cor ou imagem.

A distribuição da reserva por nível é 8, 8, 10, 6, 4, 4 e 2. Uma família neste arquivo identifica o estímulo principal, como uma palavra, texto, registro de calendário ou roteiro. As reservas têm materiais principais distintos entre si e não reutilizam o gerador de treino. Uma mesma operação cognitiva pode aparecer em várias questões. Na ortografia, as fichas podem recuperar uma lacuna como questão secundária em uma combinação mais extensa da mesma reserva.

A distinção entre formas é estrutural e editorial. A equivalência psicométrica, a adequação das alternativas regionais de pronúncia e a revisão linguística independente permanecem pendentes. Antes de qualquer alteração na grafia das questões, verifique a compatibilidade das tentativas já iniciadas e dos resultados guardados.
