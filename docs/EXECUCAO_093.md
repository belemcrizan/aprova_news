# Aprova Concursos 0.9.3 · relatório de verificação

**Para revisão em 30 de dezembro de 2026.** Base `e1afe63993fa41f7d61494b965b36d12e2c418c7`. Implementação `a3d0fe16a8512541e63af2665d8061f027cd1466`. Branch `feat/aprova-093-escola-visual`. A edição mantém o banco e o formato das avaliações da versão anterior. A versão pública de produção não foi alterada por esta entrega.

[Comparação de telas](COMPARATIVO_093.md) · [Dois percursos completos](IMAGENS_093.md) · [Verificações V01–V24](RASTREABILIDADE_093.csv) · [Operação](OPERATIONS.md)

## Resultado da implementação

| Recurso | Cobertura | Critério de contagem |
| --- | ---: | --- |
| Capas das disciplinas | 60/60 | Um desenho por ID, repetido nas rotas em que orienta |
| Eixos | 10/10 | Motivo próprio e cabeçalho textual no catálogo |
| Navegação | 14/14 | Pictograma próprio com nome de destino em HTML |
| Quadros de ensino | 60/60 disciplinas | 60 objetivos distintos, 192 linhas, conclusão, erro típico e aplicação com resolução |
| Laboratórios | 19 | 18 modelos novos e um reforço no cálculo de porcentagem |
| Tópicos com quadro ou laboratório específico | 70/594 | União dos dois conjuntos, sem dupla contagem |
| Módulos com esses recursos específicos | 68/364 | União por ID de módulo |
| Pares de exemplos em etapas ou tabela | 594/594 | 1.188 exemplos já existentes, nos 364 módulos |
| Itens formais adicionados ou ilustrados | 0 | Sem alterações na matriz de correção ou em estímulos avaliativos |

O [inventário](MANIFESTO_VISUAL_093.csv) e o [mapa de objetivos](APOIO_093.csv) resultam de `node scripts/audit093.mjs`. A [cobertura](../reports/coverage093.json) permite examinar cada eixo e disciplina. Nenhuma fotografia ou ilustração de modelo de imagem foi incorporada. Os trabalhos novos usam SVG e HTML determinísticos. Os dados dos quadros, exemplos e laboratórios alimentam apresentações equivalentes. Os guias continuam funcionando sem rede. Acesso a fontes externas requer conexão.

## Conferência da versão

1. A base foi compilada e testada separadamente. Os 291 testes de origem passaram. O inventário ativo de [provas e bancos](../reports/coverage092.json) foi conservado. Os 359 módulos de avaliação objetiva e as cinco oficinas de escrita continuam com as regras próprias. A navegação continua livre.
2. Os 313 testes Node passaram. Foram executados o inventário completo, os verificadores de versões anteriores e a auditoria das visualizações. O ensaio de 359 tentativas processou 10.770 itens. É uma simulação de armazenamento e recuperação de histórico.
3. Foram executados 27 roteiros em HTML local e os mesmos 27 no servidor de desenvolvimento. A verificação de 594 guias percorreu três caminhos por guia em 320 px. O teste adicional dos 60 quadros conferiu a correspondência entre os dados, as descrições e a aplicação resolvida em tema escuro e alto contraste, com fonte em 200% e ampliação interna. A tentativa de uma imagem inválida manteve o acesso pelo nome da matéria.
4. As 334 execuções de axe-core 4.14.1 nos estados cobertos incluem as duas formas de acesso. Não foram reportadas violações nesses estados. Repetições de tela fazem parte da contagem. A inspeção de capturas e os testes automatizados não certificam conformidade integral nem substituem o uso por pessoas com deficiência.
5. A restauração de dez versões de origem foi testada em dois destinos. O ensaio verifica histórico, sessão em andamento, progresso aprovado e momento em que a explicação pode aparecer. As provas de passagem continuaram distinguindo 15/20 de 16/20 e 23/30 de 24/30. Os requisitos críticos, de validade e de itens anulados permanecem vigentes.
6. Um arquivo limpo do commit de implementação reproduziu o HTML byte a byte e os novos manifestos. O resultado local é um arquivo único de **6.544.927 bytes**, SHA-256 `4f6061f0a8efff3f823362fddc6dd50fd60d3ce37de9ebb063858749a576a557`. Nenhuma captura de teste integra o HTML.

Ambiente de teste em Linux, Node.js 24.24.0, Chromium 149.0.7827.0 e Playwright, perfis temporários com dados sintéticos. [Registro de verificação](../reports/qa093.json) · [Resumo](../reports/progress.json) · [Migração](DATA_MIGRATION.md)

## Desempenho

O HTML passou de 6.369.016 para 6.544.927 bytes, um aumento de 175.911 bytes ou 2,76%. O código das 70 composições ocupa 38.976 bytes. Materializadas separadamente, variam entre 1.698 e 8.145 bytes. A aplicação reserva o espaço, prepara os SVGs conforme a proximidade da janela e reaproveita o resultado por ID. O servidor local serve a interface e o arquivo autônomo mantém as fontes e dados necessários.

| Medição local em ms | 0.9.2 mediana | 0.9.3 mediana | 0.9.2 p95 | 0.9.3 p95 |
| --- | ---: | ---: | ---: | ---: |
| Abertura da aula offline | 484,7 | 560,45 | 709,3 | 1.320,9 |
| Busca offline | 27,85 | 27,95 | 36,4 | 86,4 |
| Abertura da aula por HTTP | 398,35 | 307,55 | 597,3 | 682,6 |
| Busca por HTTP | 29,15 | 26,7 | 49,9 | 252,3 |
| Catálogo offline pronto | 631 | 561,4 | 818,1 | 846,3 |
| Tema no catálogo | 32 | 33,3 | 32,6 | 131,7 |
| Rolagem até o fim | 32,3 | 33,4 | 33,5 | 33,6 |
| Texto do catálogo a 200% | 54,4 | 66,5 | 57,3 | 83,3 |

As quatro primeiras linhas vêm do [ensaio de uso](../reports/performance093.json), dez repetições por cenário após aquecimento, versões medidas em momentos separados. As demais vêm do [ensaio do catálogo](../reports/visualPerformance093.json), cinco repetições por versão, com ordem alternada após aquecimento. Nessas amostras pequenas o p95 coincide com o maior valor. Os picos observados na abertura, busca e troca de tema são riscos de regressão. As medições não isolam a causa nem demonstram desempenho em produção.

No ensaio de catálogo em janela de 1.280 × 850, a abertura exibiu quatro capas e preparou sete de 70. Após o salto ao fim, eram 12. A espera residual mediana pela decodificação foi 0,1 ms. O número de elementos medidos na abertura cresceu de 872 para 1.295. A mediana aproximada do heap JS cresceu de 21,7 MB para 23,1 MB. O CLS local mediano passou de 0,0001 para 0,0003. O LCP local mediano passou de 520 ms para 452 ms. O teste cobre o início da página até a primeira interação.

## Pendências e decisão de entrega

- Acompanhar o p95 em máquinas mais modestas e em navegadores diferentes. Avaliar o custo de reconstrução dos cartões a cada filtro, antes de alterar a estratégia de atualização. Repetir a mesma busca e o mesmo ajuste de tamanho com as capas ligadas e desligadas.
- Homologar os diálogos e diagramas com especialistas e realizar o [protocolo com participantes voluntários](IMAGENS_093.md). A revisão técnica automatizada e as capturas não fornecem essa evidência.
- Analisar os 524 tópicos sem quadro ou laboratório específico. Priorizar confusões recorrentes e tópicos com unidades, exceções e relações condicionais. Os registros de conteúdo ainda pendentes, incluindo os 346 módulos com contextos recorrentes nas reservas, permanecem no [relatório de progresso](../reports/progress.json).
- Os 32 recortes de tela foram produzidos sem rede e sem dados de pessoas reais. Os testes em servidor local são independentes desse roteiro. Publicação, prévia remota e retorno real de versão no Firebase não foram executados. O [manual de operação](OPERATIONS.md) descreve esses passos e a preservação das cópias de estudo.
