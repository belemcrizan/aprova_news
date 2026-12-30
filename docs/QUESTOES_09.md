# Questões e evidência de aprendizagem

## O que entrou no banco

| Destino | Enunciados novos | Comentários novos | Regra de uso |
| --- | ---: | ---: | --- |
| Estudo reverso | 120 | 480 | 60 pares de quatro alternativas. Há uma justificativa por escolha. |
| Tribunais | 56 | 217 | 35 de cinco alternativas e 21 de julgamento. Cada alternativa ou julgamento tem devolutiva. |
| Simulados | 0 | 240 | 60 questões existentes receberam quatro explicações de distratores cada. |
| Provas de passagem | 0 | 0 | Mesmas duas reservas e matrizes da edição 0.8. |
| Total desta alteração | 176 | 937 | Um comentário explica uma opção. A simples troca de ordem nunca aumenta o total. |

Os acervos de treino são autorais. Uma referência a edital documenta parte do conteúdo e do formato. Nenhum item novo é apresentado como questão oficial ou calibrado estatisticamente para uma banca. Reordenar as opções ou mudar o modo de exibição não cria outro problema.

### Rastrear uma questão

- No [inventário](INVENTARIO_PEDAGOGICO_09.csv), filtre por `D08.M07.T01`. Confira os dois enunciados e o exemplo em [units09.js](../src/units09.js). O [guia](ESTUDO_REVERSO_09.md) detalha as contas. Os 120 itens têm 30 gabaritos em cada uma das quatro posições no arquivo. Isso não mede dificuldade ou qualidade.
- Em [cobertura por edital](COBERTURA_EDITAIS_09.csv), `TJSP25.A.v1.Q1` está associado a `D39.M05.T02`. Compare a hipótese, o dispositivo e o link na ficha da edição. Verifique as retificações relevantes. A aplicação de regras fora do caso exige nova consulta.
- Os [comentários dos simulados](../src/mockComments09.js) usam o ID e a ordem de autoria. O código resolve a escolha após o embaralhamento. A soma de itens com explicação de distratores passou de 220 para 280 entre os mesmos 910.

### Separar acesso de aprovação

A matrícula é local. Abrir um assunto, treinar, selecionar um foco, acertar os dois casos ou concluir a revisão não produz nota de domínio. Uma avaliação de passagem sem consulta precisa satisfazer `5 × acertos ≥ 4 × itens válidos` e o mínimo de 15 itens válidos. Uma questão anulada sai do denominador. O branco continua válido e vale zero. Com 19 válidas, por exemplo, 15 acertos dão 75 contra 76 na comparação e a aprovação exige 16. Com 30 válidas, 23 não bastam e 24 atingem o corte global. Valem ainda os critérios críticos e a matriz da tentativa. Em D08.M01 com 30 itens são exigidos quatro acertos em cinco de composição e valor posicional.

Consulta confirmada mantém o caderno e a correção, mas a tentativa não concede aprovação. A conversão preserva eventual aprovação anterior. As faixas do fundamental recebem L1–L3, médio e técnico L1–L5 e superior L1–L7, conforme o [quadro da matriz](../README.md#como-avançar).

## Diversidade e revisão

Há 359 módulos objetivos com dois cadernos, totalizando 718. As 30.156 posições de montagem incluem habilidades avaliadas em contextos compartilhados. O [levantamento](DIVERSIDADE_09.csv) separa por caderno e perfil os 346 módulos com cinco situações recorrentes e dois casos individuais por forma. Pontos nas colunas de nível separam contagens de contextos em L1, L2 e assim por diante. O mesmo contexto pode comparecer em mais de um nível. Somar colunas não mede independência. Os 13 módulos de outros bancos requerem contagem específica.

A meta de 80% de diversidade corresponderia a pelo menos 16 contextos para 20 itens e 24 para 30. Os sete contextos por forma desses 346 módulos continuam abaixo da meta. O lote anterior, com 1.384 casos reservados, está em [CASOS_08.csv](CASOS_08.csv). Uma próxima ampliação precisa proteger a reprodução das tentativas por origem e demonstrar a diversidade na prova montada para cada perfil.

As auditorias preservam também os avisos do legado. O relatório de 0.7 continua sinalizando 16.172 ocorrências para triagem na sua amostra de 43.981, e o de 0.8 marca 12 alertas de comando e 16 de ênfase. São regras de triagem que podem se sobrepor. Elas não classificam automaticamente o mérito das questões. A comparação de enunciados normalizados tampouco detecta todo raciocínio equivalente.

Para uma nova edição, dois revisores devem resolver os itens sem ver a chave, confrontar cada distrator, linguagem, suficiência de dados e versão da fonte. Registre IDs, divergências, decisão e data. Se houver ambiguidade, retire o item das novas seleções, preserve o histórico versionado e reteste a montagem e a restauração. Este parecer externo ainda está pendente.
