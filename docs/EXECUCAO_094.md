# Aprova 0.9.4 · leitura, didática visual e inclusão

Proposta para revisão de 30/12/2026. A base é a [integração de 0.9.3](https://github.com/belemcrizan/aprova_news/commit/ee0c75f00c713e0708087085910247097bb36f98). A [implementação](https://github.com/belemcrizan/aprova_news/commit/2933c35056f2eab1f734cf6ec27eda6930e95b0a) preserva o catálogo e a edição dos bancos de prova. Este lote não alterou produção nem abriu canal remoto do Firebase.

## Por onde avaliar a mudança

O principal problema relatado foi a falta de desenvolvimento entre a regra e sua aplicação. Em **Matérias → Buscar nas apostilas**, procure `D08.M07.T01.L03`. A seção explica por que acréscimos e descontos iguais podem levar a valores finais diferentes do inicial e como descobrir uma base desconhecida. Abra o sumário para comparar com `.L04`, que discute quando somar taxas funciona. Alterne entre leitura contínua, guiada e revisão, marque uma seção e retome depois. Para verificar a proteção, inicie uma prova independente e tente voltar à busca.

A [galeria de telas](COMPARATIVO_094.md) mostra a leitura em desktop e tela estreita, alto contraste, tabela, gráfico, resolução, simulado e retorno do estudo reverso. O [guia das apostilas](APOSTILAS_094.md) reúne orientações, resposta aos estudantes, manutenção editorial e protocolo de pesquisa ainda sem participantes.

## Escopo entregue e contagem

| Medida | Base 0.9.3 | Acréscimo em 0.9.4 |
|---|---:|---:|
| Disciplinas, módulos e tópicos | 60 / 364 / 594 | Nenhum ID substituído |
| Partes e objetivos anteriores acessíveis pelo leitor | 1.811 e 594 no acervo | Integração dos dois conjuntos |
| Tópicos com a nova camada de teoria | 0 | 82 em 82 capítulos, com 274 seções e 195 termos de glossário |
| Exemplos de ensino cadastrados | 3.119 | 181 com resolução e conferência |
| Recursos visuais | 60 capas de disciplinas, 10 de eixos, 60 quadros e 19 laboratórios | 82 tabelas de estudo e 20 gráficos com dados textuais |
| Imagens externas, capas ou laboratórios novos | — | 0 |
| Questões de estudo da apostila | 0 | 82 com 328 comentários |
| Módulos com prova objetiva e oficinas discursivas | 359 e 5 | 0 |
| Questões de simulado e novas provas oficiais integrais | 1.000 autorais e acervo histórico | 0 de cada |
| Registros de programa em dez recortes | 92 | 23 vínculos parciais adicionais |

Cada disciplina recebeu pelo menos um texto novo. Matemática fundamental tem aprofundamento nos oito módulos e Português em quatro. Veja os [IDs por disciplina e por edital](DISCIPLINAS_094.md). Os contadores registram unidades editoriais. A auditoria confere unicidade literal normalizada de casos e questões novas, compara com os conjuntos indicados no [script](../scripts/audit094.mjs) e verifica a estrutura. A independência conceitual, a qualidade dos distratores e o alinhamento a uma banca precisam de revisão humana. Nenhuma das novas unidades foi homologada externamente.

**Limite editorial.** Dos 364 capítulos, 282 ainda apresentam apenas a base reorganizada. Há 512 tópicos sem nova teoria. O rótulo de apostila completa designa a visualização de todo o conteúdo disponível. A referência de 2.000 palavras ainda não foi alcançada por nenhum capítulo na contagem adotada. Das 1.811 partes anteriores, 1.651 acionam o alerta de corpo com menos de 25 palavras ou solução com menos de 12. Esse indicador orienta a leitura crítica e não determina qualidade sozinho.

O recorte medido do material anterior contém 138.249 palavras nos corpos, exemplos, resoluções e aprofundamentos contabilizados. O lote adiciona 64.533 palavras, incluindo 38.454 em abertura, explicação, alerta e glossário. O restante inclui casos, tabelas, comandos, opções e comentários. Números também entram na contagem. Os resultados não representam uma contagem de todo o texto da interface, dos bancos ou de todas as rotas.

## Evidências editoriais e próximos lotes

- [Capítulos](CAPITULOS_094.csv), [partes](PARTES_094.csv), [tópicos](TOPICOS_094.csv) e [seções](SECOES_094.csv) distinguem o material anterior e a expansão. As novas seções são unidades de leitura. A decomposição em objetivos avaliáveis ainda requer revisão.
- [Exemplos e questões](EXEMPLOS_094.csv), [visuais](VISUAIS_094.csv) e [referências](FONTES_094.csv) permitem localizar cada recurso. As 162 referências apontam para 144 URLs distintas. A data declarada acompanha a edição e não comprova vigência ou auditoria individual de cada página. Conferir autoria, permissões, textos consolidados, exceções, datas e retificações antes de homologar. Os gráficos usam séries hipotéticas produzidas para estudo.
- [Vínculos por programa](EDITAIS_094.csv) inclui dez itens de Matemática do Anexo IV de Flores de Goiás e treze de raciocínio lógico-matemático do Anexo II do IBGE. São acréscimos de consulta. Nenhum peso ou plano salvo foi recalculado. Há ao menos um vínculo cadastrado para 136 tópicos e 458 sem correspondência registrada. Um vínculo pode representar apenas parte do requisito.
- Para os próximos lotes, filtrar a coluna **prioridade** do [inventário de tópicos](TOPICOS_094.csv). Revisar as 82 ampliações com especialistas, redigir primeiro os 100 tópicos ainda sem ampliação ligados a editais, depois os 64 sinalizados por teoria breve e os outros 348. Em 493 tópicos ainda é preciso decidir sobre representação específica além dos quadros, laboratórios, gráficos ou tabelas catalogados.
- O [estado da entrega](../reports/progress.json) preserva o histórico de lacunas, incluindo os 346 módulos com contextos recorrentes nas reservas de prova. A meta de 6.000 exemplos tem uma diferença aritmética de 2.700 se contabilizados todos os registros de ensino. Recalcular após revisão semântica. Os exercícios formativos não foram contados como exemplos nem como provas.

## Regras de estudo e dados

A consulta aos capítulos é livre fora das avaliações protegidas. A conquista de domínio objetivo continua exigindo 80% dos itens válidos e os critérios críticos aplicáveis. Uma visita ou um acerto na apostila não libera crédito. A interface local impede abrir teoria durante a avaliação independente. O HTML autocontido não oferece sigilo contra a inspeção técnica do arquivo.

A [migração](DATA_MIGRATION.md) é aditiva, com marcadores, visitas e posição por capítulo em `book094`. Notas pessoais permanecem locais. A impressão exclui notas e gabarito por padrão. Faça uma cópia do perfil antes de trocar de origem ou recuar de versão.

## Verificação técnica

A [matriz de 32 requisitos](RASTREABILIDADE_094.csv) separa regressão automática, entrega parcial e validação não realizada. Consulte as [saídas por roteiro](../reports/qa094.json) e o [inventário reproduzível](../reports/coverage094.json). Foram usados Node.js 24.24.0, Python 3.12.16, Playwright 1.62.0, Chromium 149.0.7827.0 e axe-core 4.14.1.

| Ensaio | Resultado desta execução |
|---|---|
| Node, auditorias e compilação | 321 testes aprovados, sem falhas ou testes omitidos. 313 testes da base e oito novos. As verificações de inventário e o ensaio de histórico terminaram com sucesso. |
| Cópia limpa do commit | HTML idêntico byte a byte, oito CSV e relatórios de cobertura 0.9.2 a 0.9.4 reproduzidos. Os 321 testes passaram novamente. |
| Navegador | 29 roteiros por modo, 58 execuções bem-sucedidas somando arquivo autônomo e servidor local. |
| Acessibilidade automática | 174 verificações de estado por modo, 348 no total sem violações detectadas nos cenários examinados. Incluem repetições entre modos. |
| Compatibilidade | 22 restaurações de perfis sintéticos de 11 edições de 0.3.0 a 0.9.4. O ensaio de histórico exercitou 359 tentativas e 10.770 respostas. |
| Livro em tela estreita | Os 364 capítulos abriram a 320 px com tamanho de texto a 200%, alto contraste e opções de espaçamento ativas. O roteiro verificou índices e largura, respostas incorretas e corretas dos 82 exercícios, a ausência de nota e a leitura sem cota local. |
| Leitura e impressão | Busca com retorno ao resultado, posição após recarga, progresso no reverso, cópia com BOM, consulta bloqueada na prova e texto extraído de A4 com e sem notas e respostas. |

Os testes não substituem ensaios com NVDA, VoiceOver, TalkBack, voz local real, outros motores, impressoras e dispositivos físicos. A impressão foi conferida por conteúdo extraído em Chromium. Ainda é preciso inspecionar as quebras de página em diferentes papéis, a leitura do PDF e a operação com tecnologias assistivas. A equipe não realizou entrevistas ou homologação pedagógica.

## Custo local observado

| Medida | 0.9.3 | 0.9.4 |
|---|---:|---:|
| HTML em bytes | 6.544.927 | 7.095.821 |
| Abertura da aula offline, mediana / p95 em ms | 310,70 / 556,90 | 288,25 / 892,40 |
| Abertura da aula por HTTP local, mediana / p95 em ms | 182,80 / 318,40 | 195,85 / 384,50 |
| Catálogo pronto offline, mediana / p95 em ms | 383,2 / 471,5 | 390,1 / 569,8 |
| Memória aproximada na abertura do catálogo, em bytes | 23.100.000 | 24.500.000 |

O arquivo cresceu 550.894 bytes, cerca de 8,4%. As piores amostras de abertura ficaram mais lentas. A leitura desses dados requer cautela. Houve um aquecimento e dez amostras por cenário de aula, cinco por catálogo com ordem alternada. Nessas séries pequenas, o p95 corresponde ao máximo. A mediana menor de um cenário não comprova melhora geral. O passo seguinte é repetir as medidas em celulares de entrada, incluindo a abertura com pouca memória, antes de decidir por separação de recursos.

No novo leitor offline, em dez amostras depois do aquecimento, a mediana foi de 337,91 ms para abrir um capítulo, 56,97 ms para abrir o índice, 21,80 ms para a busca por porcentagem e 295,28 ms para retomar a seção no modo guiado. As operações incluem o custo da automação até a condição de teste. Consulte os resultados de [aula e histórico](../reports/performance094.json), [catálogo](../reports/visualPerformance094.json) e [leitor](../reports/readerPerformance094.json).

## Reprodução, prévia e recuo

Em uma pasta limpa da revisão, siga [Operação](OPERATIONS.md) para rodar `npm test`, `npm run coverage`, `npm run rehearsal`, `npm run build` e `npm start`. Abra `http://127.0.0.1:4173/#apostila/D08.M07.T01` ou o HTML local. Compare o arquivo com o SHA-256 `0d8a337cf641f3870120bd83d1c636a2e0eeee1505a7933d4799f02e93a10b2b`. O HTML gerado fica fora do Git.

O procedimento de prévia Firebase está documentado para execução autorizada. Para recuar, guarde os dois backups separadamente e restaure o release já verificado da versão anterior com a cópia de estudos correspondente. A PR não modifica configurações de hospedagem.
