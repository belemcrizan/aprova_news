# Aprova 0.9 · plano de integração

Base de 30/12/2026, versão 0.8.0 após a integração da PR 7. A árvore local coincide com o conteúdo de main em 7b0852c55f4904c2caa1409f2b636703e9693aaa. O roteiro original é cumulativo. O marco desta PR reúne as cinco primeiras entregas verticais para avaliação.

| Ordem | Trabalho | Dependência | Evidência a gerar |
| --- | --- | --- | --- |
| 0 | Isolar e repetir a linha de base, inventariar rotas, persistência, CSS, motor e acervo | main | testes, HTML, hash e tempos |
| 1 | Separar acesso, recomendação, tentativa consultada e aprovação | versionar origem sem invalidar restauração | provas diretas, corte 80%, critérios, importação |
| 2 | Criar leitura por etapas e circuito pergunta → explicação → caso independente | acervo separado, unidades por disciplina, persistência validada | grafo, ajuda, retomada, teclado e escrita |
| 3 | Reduzir escolhas na entrada e na revisão do simulado | preservar banco, sessões e regras anteriores | ensaios comparativos nos dois modos |
| 4 | Pesquisar os oito tribunais, criar acervo e atividades próprias | portais e editais públicos, identificação das lacunas | inventário, filtros, procedimento de conferência |
| 5 | Integrar rotas e ofertas, executar regressão completa e comparar com 0.8 | contratos dos quatro trabalhos de implementação | documentação, métricas e PR para revisão |

Pontos sensíveis são o empacotamento sem imports aninhados, a restauração de sessões com matrizes antigas, a preservação da independência das provas, a leitura em telas estreitas e a identificação da origem dos dados. Não publicar em hospedagem nem substituir dados de estudo. A ampliação além das unidades implementadas e a revisão humana serão acompanhadas separadamente.
