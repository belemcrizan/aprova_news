# Aprova Concursos 0.7 · relatório do piloto

**29/12/2026.** Base [020681b](https://github.com/belemcrizan/aprova_news/commit/020681b40b0f725c3de6215dd6832c6c63a62b1b) e implementação [291047f](https://github.com/belemcrizan/aprova_news/commit/291047f9f4328c5a74dc438eb04f83a53bada42d). A árvore da versão anterior foi conferida após a integração da PR 5. A execução começou com uma cópia isolada da base, 163 testes aprovados, inventário e reconstrução do HTML. [Plano inicial](PLANO_07.md) · [Dados consolidados](../reports/progress.json) · [Resultados por teste](../reports/qa07.json).

Esta entrega é um piloto para revisão. O domínio objetivo preserva **16 de 20** ou **24 de 30** itens válidos e os critérios críticos aplicáveis. O modo livre e o plano por edital permitem estudar fora de ordem. Eles não atribuem aprovação por visita. O laboratório de textos abertos tem meta de 80% e conserva o domínio pendente. Nenhuma implantação foi realizada.

## Escopo medido

| Indicador | 0.6 | 0.7 |
| --- | ---: | ---: |
| Eixos, disciplinas, módulos, registros curriculares | 10 / 60 / 364 / 594 | 10 / 60 / 364 / 594 |
| Exemplos de aula e de aprofundamento | 1.811 + 1.188 | 1.811 + 1.188 |
| Cartões, dos quais 594 usam exemplos | 618 | 618 |
| Módulos objetivos com A e B | 359/359 | 359/359 |
| Cadernos e capacidade total de tarefas | 718 / 30.156 | 718 / 30.156 |
| Módulos atendidos pelo gerador que retoma cinco situações por caderno | 348 | 346 |
| Módulos com outros bancos de avaliação | 11 | 13 |
| Questões de simulado / famílias | 890 / 594 | 910 / 594 |
| Questões ligadas aos dez concursos | 200 | 220 |
| Perfis de formato de banca | 32 | 32 |
| Oficinas discursivas anteriores | 5 | 5 |
| Propostas adicionais no laboratório | 0 | 90 |
| Testes Node aprovados | 163 | 194 |
| HTML em bytes | 3.615.947 | 3.897.733 |

### Provas e comentários

Em 29.232 das 30.156 posições disponíveis o texto do enunciado mudou. São 29.064 reformulações em 346 módulos e **168 substituições** em D08.M06 e D14.M03. Uma reformulação não conta como questão nova. As reservas restantes foram preservadas. Os 84 casos de grandezas e os 84 de centralidade tiveram os resultados recalculados por operações independentes do gerador. Cada caderno tem capacidade para 42 tarefas, das quais 20 ou 30 são apresentadas por tentativa. Persistem dependências entre tarefas compostas. O número de tarefas não estima a diversidade semântica nem a equivalência estatística dos cadernos.

No treino, 12.250 dos 12.565 enunciados amostrados mudaram. O inventário inclui 350 situações adicionais de transferência clássica. A triagem verificou **43.981 registros**, incluindo as 910 questões dos simulados. Os 16.172 alertas incluem instruções negativas, frases longas, palavras absolutas e estruturas repetidas com outros números. Não são diagnósticos de erro. A análise humana de cada lote permanece em aberto.

- [Aulas e exemplos](INVENTARIO_07.csv) · [Revisão por módulo](REVISAO_07.csv) · [Alertas por ID](ALERTAS_07.csv) · [Como gerar a lista completa e interpretar os códigos](EDITORIAL_07.md).
- [Itens de simulado](ITENS_07.csv) · [Fontes e limitações por perfil](FONTES_07.md) · [Matriz de cobertura](COBERTURA.md).
- [Inventário de escrita](ESCRITA_07.csv) · [Exemplos, gêneros e referências](PROPOSTAS_07.md) · [Editor e avaliação](ESCRITA_07.md).

### Estudo, editais e escrita

Em Simulados há 51, 134, 263, 262, 107, 55 e 38 itens de L1 a L7, respectivamente. Os vinte itens de reforço aproveitam famílias existentes. No recorte completo, a primeira bateria reúne 20 assuntos. Na próxima rodada há dois outros contextos. A seleção respeita os filtros e os assuntos liberados. Não há simulação integral de cada edital, calibração populacional por banca ou promessa de aprovação. O diagnóstico inicial de cinco questões de L1 a L3 não altera o nível sugerido. O relógio é opcional, pausa ao sair da tela e não envia a prova. O balanço distingue erros, brancos e assuntos já praticados.

A leitura de edital aceita texto UTF-8 local, pelo arquivo ou por colagem, limitado a 40 mil caracteres e 800 exigências. O aplicativo preserva lacunas, oferece até três sugestões e só grava como parcial o que a pessoa escolher. A busca é lexical. Não há OCR nem interpretação automática de PDF. O plano e os materiais importados ficam no dispositivo e podem entrar na cópia de segurança.

Em escrita há seis faixas × sete níveis × duas finalidades, mais seis questões da Receita. São 13 tipologias, 229 pedidos e 333 critérios em 61 subtópicos de 48 módulos. A tela permite planejar, pausar, entregar, conferir evidências e reescrever. As seis questões fiscais compõem A e B de Auditor-Fiscal e Analista-Tributário em recorte de Administrativo e Constitucional. A plataforma distingue meta interna e referência documental. Autoavaliação, similaridade ou presença de trecho não provam correção jurídica ou semântica.

## Qualidade e compatibilidade

Execute os comandos do [README](../README.md) com as versões registradas nesta rodada. Use Node 24.24.0, Playwright para Python 1.62.0, Chromium 149.0.7827.0 e axe-core 4.14.1 para reproduzir o ambiente. O pacote estudantil funciona sem Playwright, sem axe e sem servidor.

- `npm test` passou com 194 de 194, incluindo os testes anteriores. A matriz percorre 359 módulos × 5 perfis escolares × 3 formatos × 2 formas, total de 10.770 combinações. Os três formatos são cinco alternativas, quatro alternativas e julgamento.
- `npm run coverage` e os modos de conferência de `coverage`, `inventory`, `essayInventory` e `audit07` passaram. `npm run build` gerou o HTML, e nova compilação produziu os mesmos bytes. SHA-256 do arquivo autônomo `a128275d03c5e5f3f139ea0127180cada8f0e16da9158aeed02ba549861341b6`.
- `npm run rehearsal` reconstituiu 359 tentativas, 10.770 respostas em conjunto, com 1.128.865 bytes. Foram 34 ms para serializar e 612 ms para ler, reconstruir e comparar. Na base foram 1.128.685 bytes, 30 ms e 577 ms. Esses tempos são de um ensaio sintético.
- Dez roteiros no HTML autônomo e no servidor local resultaram em 20 execuções. Mais dez verificaram cópias de 0.3, 0.4, 0.5, 0.6 e 0.7 nos dois destinos, incluindo aprovação anterior, posição, respostas, ocultação do gabarito e retomada. A suíte de escrita verificou ainda persistência, texto hostil, 79/80, prova e reescrita. Consulte [migração e reversão](DATA_MIGRATION.md).
- O axe não sinalizou violações nas 72 verificações por modo, 45 gerais, 8 visuais, 8 de escrita, 7 de navegação e 4 de estudo. São 144 execuções, com sobreposição de páginas. Foram exercitados teclado, alto contraste, ampliação a 200% e larguras de 320 a 1.440 px. Leitores de tela reais, baixa visão, dislexia, discalculia, TDAH e uso em dispositivos físicos requerem validação com participantes.

## Desempenho

Tempos locais em milissegundos, mediana / p95. Uma rodada de aquecimento e dez medidas por modo e edição. Com dez execuções, o p95 pelo posto mais próximo é o maior valor. São medições sintéticas de Chromium em máquina compartilhada, sem inferência sobre aparelhos de entrada. Abertura e restauração usam o fim de DOMContentLoaded. Escrita mede a entrada de 12.000 caracteres e a atualização imediata da tela. O teste recarrega e confere o texto em seguida.

| Ação | 0.6 arquivo | 0.7 arquivo | 0.6 servidor | 0.7 servidor |
| --- | ---: | ---: | ---: | ---: |
| Abrir | 238,05 / 298,4 | 250,65 / 285,7 | 181,6 / 228,9 | 188,25 / 240,8 |
| Mudar de parte | 11,6 / 13,4 | 10,75 / 13,3 | 11,95 / 13,2 | 11,75 / 23,9 |
| Primeira busca por crase | 2,45 / 3,1 | 18,95 / 21,8 | 2,8 / 4,9 | 19,35 / 42,1 |
| Próximo item | 7,55 / 11,2 | 6,75 / 10 | 7,8 / 11,3 | 8,1 / 10,6 |
| Entregar | 17,3 / 18,9 | 19,8 / 23,8 | 17,4 / 27,1 | 19,25 / 48,3 |
| Restaurar | 275,3 / 345,8 | 218,5 / 410,5 | 140,35 / 183,6 | 134 / 174,4 |
| Entrada longa | — | 3,55 / 3,8 | — | 3,7 / 5 |

O arquivo cresceu 281.786 bytes, cerca de 7,8%. O heap informado pelo navegador passou de 13,4 para 14,3 MB, com precisão limitada. A primeira consulta passou a indexar partes, glossários e texto das aulas sob demanda. O custo adicional mediano foi de 16,5 ms no arquivo. A indexação é reutilizada durante a sessão. A dispersão de alguns p95 aumentou. Medir em celulares e avaliar indexação em períodos ociosos antes de ampliar a coleção.

## Evidência visual e homologação

| Caminho sintético | 0.6 | 0.7 |
| --- | --- | --- |
| Início, 1.240 px | [Antes](visual07/inicio-antes.jpg) | [Depois](visual07/inicio-depois.jpg) |
| Discursivas, 390 px | [Antes](visual07/discursiva-antes.jpg) | [Depois](visual07/discursiva-depois.jpg) |
| Simulado, 1.240 px | [Antes](visual07/simulado-antes.jpg) | [Depois](visual07/simulado-depois.jpg) |
| Prova, 390 px | [Antes](visual07/prova-antes.jpg) | [Depois](visual07/prova-depois.jpg) |

Use [o guia de experiência](DESIGN_07.md). No piloto consentido, peça à pessoa que escolha um assunto, ajuste a leitura e retome uma tentativa. Em seguida, proponha um problema de orçamento, uma revisão por erro, uma discursiva e a restauração de uma cópia sintética. Observe onde precisa de ajuda e se consegue explicar a correção. Registre barreira, contexto, tecnologia assistiva se informada voluntariamente, efeito, correção e reteste. Não guarde identificação, diagnóstico ou respostas reais no repositório.

| Critério | Estado | Evidência ou pendência |
| --- | --- | --- |
| G0 Base | PASS | Cobertura curricular preservada e regressão anterior executada |
| G1 Questões | PENDENTE | Rastreamento e triagem entregues. Há alertas sem decisão editorial individual |
| G2 Correção | PENDENTE | Novos casos numéricos recalculados. Conferência semântica integral dos itens herdados em aberto |
| G3 Fidelidade | PENDENTE | 32 perfis rastreados. Duas leituras documentais pendentes e regras por edição a revalidar |
| G4 Reservas | PASS | 718 cadernos, matriz e histórico. Situações compartilhadas em 346 módulos explicitadas |
| G5 Domínio | PASS | Limites, critérios críticos, anulação, submissão única e modos livres |
| G6 Escrita | PASS | 42 combinações com treino e reserva, seis fiscais, espelhos, incerteza e reescrita |
| G7 Aulas | PENDENTE | Todas inventariadas. Reescrita pedagógica e revisão da notação em todo o catálogo em aberto |
| G8 Experiência | PASS | Navegação, preferências, filtros, retomada, capturas e roteiros sintéticos |
| G9 Acessibilidade automática | PASS | Nenhuma violação sinalizada nos cenários executados. Homologação manual em G14 |
| G10 Persistência | PASS | Cópias de cinco versões e reconstituição sintética |
| G11 Desempenho | PASS | Medições comparáveis, custo da primeira busca documentado e HTML reprodutível |
| G12 Segurança local | PASS | Entradas hostis, limites e importação verificadas no escopo dos testes |
| G13 Transparência | PASS | Dados, limites e pendências publicados com a versão |
| G14 Homologação | PENDENTE | Não houve estudo com participantes nem revisão externa especializada |

A próxima rodada deve priorizar a revisão das famílias com cenários repetidos, concluir os lotes de alto risco e ampliar as situações inéditas antes de perseguir metas de volume. O banco de 5 mil ou mais questões e a meta de cartões adicionais continuam fora dos resultados desta versão. A liberação pública depende de decisão posterior de homologação.
