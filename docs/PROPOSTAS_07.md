# Banco de propostas de escrita 0.7

O [inventário editorial](ESCRITA_07.csv) registra 90 propostas autorais novas com 229 pedidos e 333 critérios de avaliação. As cinco oficinas da versão anterior continuam em seu banco de origem e ficam fora dessas contagens. Os 61 subtópicos vinculados pertencem a 48 módulos de 18 disciplinas. A associação indica o assunto principal de cada exercício. O laboratório cobre parte do currículo.

A [orientação de uso da oficina](ESCRITA_07.md) explica o editor, os registros de autoavaliação, a comparação entre versões e os limites da correção local. O inventário e os arquivos do repositório são materiais editoriais. Quem pretende fazer a prova sem conhecer a situação deve usar a interface da oficina.

## Como escolher o exercício

Cada uma das 42 combinações de faixa com dificuldade oferece uma proposta guiada e uma proposta independente de prova. Há 42 treinos e 42 reservas. As outras seis questões formam quatro cadernos da Receita. As propostas não têm pré-requisito de escolaridade.

| Faixa | Treinos | Reservas | Extensão sugerida na prática | Exemplo |
| --- | ---: | ---: | --- | --- |
| FI · Fundamental incompleto | 7 | 7 | 1 a 4 frases | Explicar em uma frase o que representa uma subtração. |
| FC · Fundamental completo | 7 | 7 | 4 a 10 linhas | Reconstituir um conserto em ordem de ocorrência. |
| M · Médio | 7 | 7 | 10 a 25 linhas | Sustentar uma posição sobre horário de funcionamento. |
| T · Técnico | 7 | 7 | 10 a 30 linhas | Detalhar a apuração de uma divergência de estoque. |
| S · Superior | 7 | 7 | 15 a 40 linhas | Fundamentar uma intervenção diante de um indicador insuficiente. |
| SA · Superior avançado | 7 | 7 | Livre | Distinguir o efeito da composição da amostra do efeito de uma intervenção. |

A extensão é orientativa. Se o comando pede uma frase ou um dado, responda com precisão e evite alongar artificialmente o texto. Os exemplos são soluções possíveis, frequentemente concisas. O número de linhas na tela varia com a fonte e a largura do dispositivo. Os cadernos fiscais desta simulação têm extensão livre.

Em cada faixa, a dificuldade cresce pela operação solicitada. D1 pede localizar ou reconhecer informação. D2 acrescenta uma justificativa. D3 demanda sequência ou explicação de relação. D4 requer desenvolvimento com evidência. D5 articula múltiplas exigências. D6 confronta soluções, conflitos ou exceções. D7 exige decisão fundamentada e delimitação do alcance da conclusão. Essa classificação é uma hipótese pedagógica. Faltam dados de aplicação para estimar a dificuldade observada e comparar o desempenho dos cadernos.

## O que está no banco

Em [essayBank.js](../src/essayBank.js), o sufixo `.P` identifica prática e `.E` identifica avaliação independente. Por exemplo, `FI.D2.P` e `FI.D2.E` têm contexto, comando, critérios e soluções distintos. A chave inclui a versão da proposta para preservação dos históricos. A reserva inicial é de uma avaliação por célula. Uma nova tentativa poderá repetir a mesma proposta. A etapa de ampliação para quatro ou dez propostas por célula depende de redação e revisão adicionais.

| Tipologia predominante no inventário | Quantidade | Exemplo |
| --- | ---: | --- |
| Resposta curta | 13 | FI.D1.P |
| Explicação matemática | 9 | FI.D2.P |
| Comparação de conceitos | 4 | SA.D2.P |
| Interpretação e síntese | 8 | M.D3.E |
| Exposição e comunicação funcional | 9 | S.D3.P |
| Argumentação | 4 | M.D7.P |
| Resposta técnica por subitens | 7 | T.D3.P |
| Estudo de caso e gestão | 9 | S.D7.P |
| Análise documental e dados | 8 | S.D5.P |
| Fundamentação jurídica | 4 | S.D6.E |
| Resolução quantitativa ou contábil | 5 | T.D5.P |
| Relatório, parecer ou nota técnica | 7 | T.D4.P |
| Problema multidisciplinar | 3 | SA.D7.P |

Uma atividade pode combinar várias habilidades. A coluna `tipologia` conta cada proposta uma única vez segundo a ação predominante. `genero` conserva a descrição específica para quem estuda. Há oito fichas com fonte jurídica e marco temporal, inclusive exercícios classificados como estudo de caso e resposta técnica.

## Como interpretar o espelho

Cada proposta traz uma situação, um comando e pedidos verificáveis. Os critérios descrevem a evidência esperada e o peso máximo. O asterisco no CSV marca os critérios essenciais. A pessoa pode apresentar um caminho alternativo, desde que demonstre os requisitos. Há uma solução completa, uma resposta parcial e uma inadequada em cada ficha. Há ainda uma alternativa de resolução ou organização, um erro típico e um primeiro apoio.

- Em `FI.D2.P`, a conta, o resultado e a interpretação têm pesos 35, 40 e 25. A relação inversa também demonstra a operação. Escrever somente um resultado correto permite reconhecer a quantidade, mas não demonstra o raciocínio. O campo estruturado verifica a quantidade de livros. A justificativa requer leitura.
- Em `M.D4.P`, a pessoa identifica a lacuna do aviso, explica uma consequência e propõe outra redação. Pode deixar um campo a confirmar ou formular uma hipótese ostensiva. Apresentar como certo um dado que o mural omite compromete o critério de reescrita.
- Em `S.D5.P`, a média dos casos concluídos deixa de fora pendências vencidas. Para reconhecer o diagnóstico, procure uma explicação dessa limitação. A mera repetição de 25% não a demonstra. Aceite outros indicadores pertinentes com interpretação. O espelho principal soma 100. A escala auxiliar de 30 atribui 8 ao diagnóstico, 5 a cada indicador, 8 à intervenção acompanhada e 4 à comunicação. Não some as duas escalas.
- A avaliação principal dos exercícios regulares soma 100. A meta interna é 80% sem arredondamento favorável, com atendimento integral dos critérios essenciais. Texto livre exige conferência humana. Autoavaliação não aprova módulos.

## Cadernos autorais da Receita Federal

**Simulação parcial dos tópicos cobertos pela Aprova.** A estrutura é inspirada no [concurso da Receita Federal de 2022](https://conhecimento.fgv.br/concursos/rfb22), com prova aplicada em 19/03/2023. As questões exploram conhecimentos específicos de Direito Administrativo e Constitucional do Módulo II. Especialidades tributárias, aduaneiras, previdenciárias e comércio exterior estão fora dos casos. O exercício de gestão por indicadores `S.D5.P` pertence ao treino transversal geral.

| ID | Objeto | Referência no marco de 19/03/2023 |
| --- | --- | --- |
| RFB.auditor.A.1 | Delegação, publicidade do ato e avocação | Lei 9.784/1999, arts. 11 a 15 |
| RFB.auditor.A.2 | Comunicação de utilidade pública e promoção pessoal | Constituição, art. 37, caput e § 1º |
| RFB.auditor.B.1 | Dever de decidir e motivação | Lei 9.784/1999, arts. 48 a 50 |
| RFB.auditor.B.2 | Anulação, revogação e convalidação | Lei 9.784/1999, arts. 50, VIII, 53 e 55 |
| RFB.analista.A.1 | Impedimento e acesso aos autos | Lei 9.784/1999, arts. 18, 19 e 46 |
| RFB.analista.B.1 | Recurso e efeito suspensivo | Lei 9.784/1999, arts. 56, 59, 60 e 61 |

O [edital consolidado](https://conhecimento.fgv.br/sites/default/files/concursos/20221209_-_edital_receita_federal_consolidado.pdf), itens 9.7.1, 9.7.2 e 9.7.11, fundamenta a distribuição histórica e o patamar eliminatório por nota inferior à metade do total da discursiva. Cada questão tem 30 pontos. Cada caderno de Auditor soma 60 e cada caderno de Analista soma 30. As metas internas correspondem respectivamente a 48 e 24, condicionadas também aos requisitos essenciais. Os pesos por elemento foram criados para esses casos. A e B identificam conjuntos autorais distintos. A equivalência estatística entre conjuntos ainda precisa ser estudada.

Os cadernos e as retificações da FGV estão reunidos nas [fontes consultadas para a oficina](ESCRITA_07.md#fontes-consultadas). O [espelho da FGV](https://conhecimento.fgv.br/sites/default/files/concursos/rfb2022_espelhodiscursiva.pdf) orientou o uso de elementos pontuáveis e soluções admissíveis. A fundamentação das respostas pode ser conferida na [Lei 9.784/1999](https://www.planalto.gov.br/ccivil_03/leis/l9784.htm) e na [Constituição Federal](https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm). Os links apontam para textos consolidados que podem receber alterações. Observe o marco histórico da ficha e as hipóteses expressamente fornecidas.

## Conferência e manutenção

1. Edite a ficha e confira a clareza do comando, a compatibilidade com o subtópico e o vínculo dos critérios com os pedidos. Uma alteração substantiva em proposta usada exige versionamento e preservação de históricos.
2. Atualize a tipologia no [gerador de inventário](../scripts/essayInventory.mjs). Execute `node scripts/essayInventory.mjs` e valide a sincronização com `node scripts/essayInventory.mjs --check`.
3. Execute `node --test tests/essayBank.test.js tests/essayLab.test.js`. O teste de autoria detecta repetição textual exata após normalização. Casos semanticamente parecidos exigem leitura editorial.
4. Faça uma segunda leitura independente de cada comando e solução. Verifique hipóteses, adequação à faixa, ambiguidades, soluções alternativas, pesos, fonte e data das normas. Registre a revisão antes de mudar a situação de pendente no inventário.

Os testes automatizados verificam a estrutura e exemplos específicos. As revisões externa, pedagógica e jurídica permanecem pendentes. O inventário não contém redações de estudantes.
