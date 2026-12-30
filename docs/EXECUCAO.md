# Registro de execução · Aprova Concursos 0.5.0

## Estudo por objetivo e domínio · 29 de dezembro de 2026

A base revisada é [c15e062](https://github.com/belemcrizan/aprova_news/commit/c15e0628c1a2b24fa76389485353b344133255cd), após a integração da PR #3. A implementação e as suítes desta versão estão em [045ad85](https://github.com/belemcrizan/aprova_news/commit/045ad856bca66b0ec8a513db0be7272e162765b2). O registro e as orientações de uso seguem em um commit documental. A publicação da PR é separada da decisão de integrar ou hospedar.

| Indicador | 0.4.0 | 0.5.0 |
| --- | ---: | ---: |
| Módulos com aula | 364 | 364 |
| Atividades objetivas e oficinas | 359 e 5 | 359 e 5 |
| Aprofundamentos e exemplos totais | 594 e 2.999 | 594 e 2.999 |
| Itens do banco de simulados | 690 | 770 |
| Famílias do banco de simulados | 594 | 594 |
| Itens das novas reservas A e B | 0 | 168 |
| Cartões de revisão no novo acervo | 0 | 618 |
| Testes Node executados e aprovados | 101 | 134 |
| Estados auditados com axe-core | 35 | 45 |
| HTML autônomo em bytes | 2.676.877 | 2.997.530 |

### Escopo e riscos

O registro dos módulos e os geradores antigos permanecem. Acesso direto, prova elegível e melhor nota passaram a ser tratados separadamente. Em Estudo livre e Foco no edital, a aprovação de um assunto avançado não aprova os fundamentos pulados. A escolha de matriz e a origem da sessão ficam preservadas na retomada.

Os registros de [editais](EDITAIS_E_PROVAS.md) cobrem 70 exigências agrupadas em dez recortes, com 46 referências, cinco organizadoras e 94 subtópicos distintos. Quatro possuem 20 exercícios dedicados cada. A revisão de fontes registra limitações específicas para UFPR e UFERSA. Os 32 perfis de formato continuam disponíveis. Os [cartões](FLASHCARDS.md) incluem 594 exemplos e 24 casos adicionais. As [formas de passagem](ASSESSMENT_SPEC.md) estão limitadas a D01.M04 e D08.M07. Depois das duas formas concluídas, as tentativas usam o banco clássico.

### Verificação executada

- Node.js 24.24.0. `npm test` terminou com 134 aprovados, zero falhas e zero ignorados. `npm run coverage`, `node scripts/coverage.mjs --check` e `npm run build` concluídos. SHA-256 do HTML `d5eefe27b915c9f93248c0bef934037fd8d53a8a43d2af8649f52d0a6d6e11e0`.
- Chromium e Playwright. `navegacao.py`, `acessibilidade.py`, `aprofundamento.py` e `autonomia.py` passaram no HTML e no servidor local. Os percursos incluem retomada, teclado, contraste, tela de 320 px e ampliação interna de 200%. Em Proporcionalidade, 23/30 ficaram no histórico sem nota e 24/30 concederam aprovação. Ao retornar à sequência, os fundamentos omitidos continuaram pendentes.
- `axe.py` com axe-core 4.14.1 no HTML. Nenhuma violação reportada nos 45 estados testados. A revisão humana de leitura, cognição e tecnologia assistiva continua pendente.
- `compatibilidade.py` passou com cópias sintéticas construídas a partir de 0.3.0 e 0.4.0. A restauração da versão atual incluiu dez planos documentais, um plano manual revisado, sessão de simulado, cartões e provas anteriores. O teste também recusou uma URL insegura sem aplicar o backup.
- `npm run rehearsal` gerou, serializou e recuperou 359 provas de nível superior, totalizando 10.770 itens. A cópia ocupou 1.225.803 bytes UTF-8. A execução medida levou 27 ms para serializar e 541 ms para interpretar, reconstituir e comparar. O resultado é de uma execução em memória com dados sintéticos, sem simular anos de anotações, cota de navegador ou concorrência.
- Corrigidos durante a revisão o acesso a correções durante a prova, o retorno à recuperação após prova direta, a busca fora do escopo do plano, o evento de mudança de organizadora no editor e a troca de seleção documental para geral. O teste de compatibilidade agora exige que a correção permaneça reservada até a entrega e confirma seu acesso depois.

### Medição local de interface

Medianas de cinco execuções após aquecimento no mesmo ambiente, em páginas novas de 1.280 × 850. O início considera o fim de DOMContentLoaded ao abrir D08.M01. A mudança de parte e a busca incluem a leitura síncrona da largura após a ação. O termo procurado foi “crase”. Variações de máquina e cache afetam os resultados.

| Ação em ms | Offline 0.4 | Offline 0.5 | Servidor 0.4 | Servidor 0.5 |
| --- | ---: | ---: | ---: | ---: |
| Carregamento inicial | 219,9 | 236,8 | 133,7 | 151,6 |
| Próxima parte | 8,5 | 9,4 | 8,1 | 8,9 |
| Busca no catálogo | 3,2 | 2,2 | 3,0 | 2,3 |

O HTML cresceu em 320.653 bytes. A leitura aproximada do heap JS no Chromium passou de 10,0 para 11,2 MB. A pesquisa reutiliza um índice textual e calcula os filtros e permissões de cada sessão separadamente. O carregamento e a navegação entre partes ficaram mais lentos nesta amostra. Verificar dispositivos modestos no próximo ciclo.

### Continuidade

As evidências e pendências de G01 a G12 e E01 a E12 estão no [roteiro](ROADMAP_EXECUTAVEL.md) e no [registro estruturado](../reports/progress.json). O próximo lote deve ampliar autoria de cartões, aferir as formas de prova com revisão independente e fechar a matriz de um dos quatro concursos com treino dedicado. Consulte [operações](OPERATIONS.md), [privacidade](SECURITY_PRIVACY.md) e [migração e recuo](DATA_MIGRATION.md). Nenhuma homologação humana, integração em main ou publicação em produção foi realizada neste registro.

---

## Histórico da versão 0.4.0
## Aprofundamento e simulados · 29 de dezembro de 2026

A base remota é [8e58ef3](https://github.com/belemcrizan/aprova_news/commit/8e58ef3d0c6224cdc41e481d122993c813790473), com a PR anterior integrada. A implementação testada está em [0bcdbd1](https://github.com/belemcrizan/aprova_news/commit/0bcdbd10d7fdb8a70568a5041cac3fedd01bc371). O registro de execução e o roteiro de compatibilidade acompanham o código em um commit complementar. A revisão e a integração da nova PR são etapas distintas da validação local.

| Indicador | 0.3.0 | 0.4.0 |
| --- | ---: | ---: |
| Eixos, disciplinas e módulos | 10 / 60 / 364 | 10 / 60 / 364 |
| Módulos objetivos e oficinas de escrita | 359 / 5 | 359 / 5 |
| Registros preservados | 594 | 594 |
| Páginas de aprofundamento por registro | 0 | 594 |
| Exemplos nas seções principais | 1.811 | 1.811 |
| Exemplos nos aprofundamentos | 0 | 1.188 |
| Casos exclusivos das provas da expansão | 350 | 350 |
| Questões do banco separado de simulados | 0 | 690 |
| Perfis de banca no catálogo | 32 | 32 |
| Recortes de formato no simulado | 0 | 32 |
| Testes de Node aprovados | 83 | 101 |
| Estados examinados com axe-core | 25 | 35 |
| HTML autônomo em bytes | 1.596.190 | 2.676.877 |

O [inventário por módulo](COBERTURA.csv) preserva os IDs. O [mapa por registro](SUBTOPICOS.csv) identifica os 594 focos com sufixo O1 e seus itens. Há 594 itens de base e 96 adicionais, com 32 em cada um dos níveis L1, L6 e L7 entre os adicionais. Não foram contadas como novos itens as 22.080 combinações de apresentação testadas. A família inicial é o ID do registro. Os [32 documentos](BANCAS.md) sustentam recortes de apresentação, com 2 de julgamento, 12 de quatro alternativas e 18 de cinco.

A revisão interna levou a correções em premissas de cálculo, base legal, datas, concordância entre razões e gabaritos e explicações dependentes da ordem. Em particular, D11.M02.T02 passou a exigir uma tarefa distinta por pessoa, D55.M03.T01 explicita a disponibilidade do equipamento e a depreciação linear, e D56.M06.T02 usa a verificação prévia, concomitante e subsequente da legalidade. Os itens continuam em piloto sujeito à revisão externa.

### Evidências reproduzíveis

Ambiente de teste com Node 24.24.0, npm 11.21.3, Playwright para Python 1.62.0, Chromium 149.0.7827.0 e axe-core 4.14.1. Todos os comandos de verificação final listados abaixo terminaram com código zero.

| Comando ou roteiro | Resultado local |
| --- | --- |
| `npm test` | 101 passaram, zero falhas ou ignorados. Inclui as 10.500 montagens da expansão anterior, controle do banco, adaptação e os três laboratórios novos. |
| `npm run coverage` e `node scripts/coverage.mjs --check` | Inventários, distribuição de níveis, referências por perfil e todos os vínculos conferidos. |
| `npm run build` | Pacote local gerado com estilos, dados e fontes incorporados. |
| `python tests/navegacao.py` | No arquivo e no servidor. 15/20 e 23/30 mantiveram bloqueio. 16/20 e 24/30 liberaram a sequência esperada. Escrita, recuperação e backup funcionaram. |
| `python tests/acessibilidade.py` | Nos dois modos. Teclado, leitura por partes, retomada, contraste e ampliação a 200%. |
| `python tests/aprofundamento.py` | Nos dois modos. Proteção de rota, foco, laboratório, seleção por banca e assunto, pausa, envio com brancos, pontuação, anotações e restauração. |
| `python tests/axe.py` | 35 estados do arquivo local, zero violações automáticas detectadas nas regras executadas. |
| `python tests/compatibilidade.py caminho/para/versao-0.3.0.html` | Cópia sintética exportada da versão anterior, com aprovação de 24/30 em D46.M01 e tentativa aberta em D46.M02. A versão nova restaurou o histórico compacto, desbloqueio, posição e respostas. |

Os testes de servidor usam o mesmo processo local de `npm start`, em `127.0.0.1:4173`, após a geração dos dados. Para executar os roteiros com essa origem, acrescente o argumento `servidor` aos três comandos que verificam os dois modos. A versão de referência da compatibilidade é um HTML gerado pela base, sem perfis reais.

Em um ensaio local de carregamento de D08.M01, após uma abertura de aquecimento e oito medições por versão, a mediana até o fim do evento DOMContentLoaded passou de 74,45 ms para 134,20 ms. A mediana para ir da parte 1 à 2 com atualização de layout passou de 5,40 ms para 5,45 ms. O HTML cresceu com a incorporação do acervo. Esses valores do Chromium neste ambiente não indicam o desempenho de celulares de entrada. A próxima medição deve incluir aparelhos físicos, memória, histórico longo e orçamento de carregamento antes de ampliar o banco novamente.

### Limites e retomada

A [fila de revisão](REVISAO.md) descreve a seleção de questões, os limites do ajuste pessoal, as lacunas por objetivo, as prioridades e a evidência necessária para mudar o estado editorial. Todos os módulos têm conteúdo adicional e passaram pela verificação estrutural. Nenhum recebeu, com esta alteração, certificação docente, validação com estudantes reais ou equivalência estatística com determinado edital. A revisão pedagógica deve começar pelos registros que agregam diversos conceitos. A distribuição entre níveis é desigual e há assuntos com apenas uma questão de simulado.

As provas existentes, a regra crítica de Numeração e a rubrica da oficina foram preservadas. O banco de simulado não amplia o estoque exclusivo das provas de passagem. Ainda faltam duas formas somativas independentes por matriz. O ajuste de nível usa somente o histórico local e é explicável em tela. Não houve coleta de dados, serviço externo de correção, publicação em produção ou alteração automática de gabaritos.

Para retomar, confirme a revisão do repositório, gere o catálogo e valide os inventários antes de editar. Para voltar de versão, preserve o HTML e o backup da edição correspondente. Nunca substitua o único histórico por uma cópia mais antiga. A compatibilidade validada foi da 0.3.0 para a 0.4.0.

---

# Registro de execução · Aprova Concursos 0.3.0

## Expansão de 29 de dezembro de 2026

A [matriz](../data/MASTER_CURRICULUM_CONCURSOS_BRASIL.md) mantém os 364 IDs de módulos e os 594 registros de subtópicos da versão 1.0.0. Esta entrega acrescenta 350 aulas em estado `pilot_available`. O [inventário Markdown](COBERTURA.md) e o [arquivo CSV](COBERTURA.csv) distinguem material presente e revisão independente pendente.

| Evidência | Base 0.2.0 | Versão 0.3.0 |
| --- | ---: | ---: |
| Módulos com atividade | 14 | 364 |
| Exemplos resolvidos nas seções principais | 61 | 1.811 |
| Módulos com prova objetiva | 9 | 359 |
| Módulos com oficina escrita | 5 | 5 |
| Módulos somente com ementa | 350 | 0 |

Cada módulo novo tem cinco partes, cinco erros comentados, um aquecimento e um caso exclusivo de prova. O restante da avaliação usa as cinco situações e suas regras em operações diferentes. Veja o [contrato de autoria](../content/README.md). A primeira prova usa C01, que volta a ficar elegível após uma tentativa sem esse caso. A aprovação depende da escolaridade e dos itens válidos. Atingir exatamente 80% libera o próximo módulo da mesma matéria. O critério complementar de Numeração nas provas de 30 itens continua valendo.

O perfil de banca registra a preferência do estudante e permite consultar orientações da organizadora. O formato e a escolaridade controlam o gerador. Não há calibração psicométrica nem reprodução dos pesos e das penalidades específicas de cada edital. Em atualidades e conteúdos locais, cenários simulados servem para exercitar raciocínio e não sustentam alegações sobre fatos atuais ou legislação de qualquer município.

## Evidências desta entrega

- `npm test` passou com 83 testes em Node.js 24.24.0. A matriz percorreu os 350 módulos, cinco escolaridades e três formatos com duas tentativas por combinação. As 10.500 montagens verificaram distribuição de níveis, ausência de repetição literal entre provas consecutivas com a mesma semente, limiar de 16/20 ou 24/30, bloqueio um acerto abaixo e avanço no limite. O número de montagens não representa quantidade de questões inéditas.
- Todas as 350 aulas foram testadas nos sete níveis de treino. Foram conferidas a estrutura das opções, a recuperação direcionada, a presença de comentários e a separação do caso de prova. A suíte inclui a conferência independente de uma amostra de cálculos.
- O teste de histórico completou uma prova por módulo objetivo, reconstruiu todas as 359 tentativas com os mesmos dados e confirmou um arquivo compacto com menos de 2,5 milhões de bytes no cenário sintético. Rascunhos, textos e tentativas adicionais consomem mais espaço. A capacidade depende do navegador.
- `npm run coverage`, `node scripts/coverage.mjs --check` e `npm run build` passaram. O pacote é reproduzível, sem dependências externas para estudar.
- Em Chromium com Playwright, os percursos de navegação e acessibilidade passaram no HTML offline e no servidor local. Incluíram bloqueio por URL, 80%, retomada na parte correta, troca de escolaridade, revisão por habilidade, cópia de segurança, ampliação de 200% e treino L7 em 320 pixels. O axe-core registrou zero ocorrências nos 25 estados amostrados. Testes com tecnologias assistivas e com pessoas continuam necessários.

## Critérios de publicação e pendências

| Critério | Evidência e limite |
| --- | --- |
| G01 · Preservação | Matriz inalterada em relação à base. Catálogo e inventário verificam IDs únicos e títulos. |
| G02 · Objetivos | P01 a P05 são partes de aula. Falta desdobrar todos os conceitos dos 594 registros em objetivos revisados e mapear cada um. |
| G03 · Ensino | Há aulas nos 364 módulos. Falta comprovar profundidade e cobertura integral dos subtópicos com revisão especializada. |
| G04 · Prática | Treino e recuperação implementados. Falta certificar quantidade e independência dos itens por competência. |
| G05 · Avaliação | Provas funcionais. Bloqueada a certificação de formas independentes, reserva e recuperação equivalentes por perfil. O número de variações não supre a necessidade editorial. |
| G06 · Integridade | Casos autorais e validação estrutural. Gabaritos, distratores, termos técnicos, gramática e rubricas dependem de revisão independente. |
| G07 · Editais | As referências são uma amostra. Nenhum edital foi declarado integralmente atendido. |
| G08 · Fontes | Há referências por área, incluindo atos oficiais e manuais. Falta completar a rastreabilidade por afirmação, edição, jurisdição e data de corte. |
| G09 · Produto | Percurso principal e regressões testados. Restam aceite humano e validação dos fluxos avançados. |
| G10 · Acessibilidade | Automação em Chromium concluída. Restam leitores de tela em dispositivos reais e testes com estudantes. |
| G11 · Dados | Há restauração, controle de versão, reprocessamento do gabarito e aviso de falha de armazenamento. Restam mais testes de cotas, privacidade e múltiplos dispositivos. |
| G12 · Operação | Build e suíte locais. Faltam homologação, monitoramento editorial, teste de reversão e validação em outros navegadores. |

Antes de trocar de arquivo, exporte o histórico na tela de preferências. Guarde a versão do HTML que produziu a cópia. O formato compacto depende do catálogo e das regras correspondentes. Para voltar à versão anterior, use o HTML e a cópia gerados naquela versão. A versão 0.2.0 não reconhece os novos módulos.

---

# Histórico da versão 0.2.0


## Entrega de 29 de dezembro de 2026

Primeira versão para revisão no repositório. A base funcional anterior foi preservada com expansão dos recursos de estudo. Não há servidor de dados, coleta de diagnóstico, cadastro ou envio automático de redação.

### Cobertura real

O [inventário](COBERTURA.md) registra 364 módulos, dos quais 14 têm aulas e atividades. Os 350 restantes possuem ementa. As nove unidades objetivas e cinco unidades escritas dispõem agora de guias com 42 passos, 28 definições, 14 exemplos iniciais e 14 perguntas de aquecimento com 42 devolutivas. A contagem de 61 exemplos na matriz cobre as seções principais e exclui os guias.

O fluxo de estudo permite uma parte por vez, seleção da parte, retomada local, aula completa, orientação de nível, ajustes de leitura, redução de distrações, leitura local em voz alta, soletração em Português, progresso, treino e recuperação de erros. A escrita permanece uma estimativa por padrões textuais, com necessidade de revisão humana quando a análise é incerta.

### Piloto de Numeração

O registro D08.M01.T01 contém um conjunto de conceitos. A tentativa de versão 2 conserva o identificador do objetivo, a família de questão, o uso no banco e a parte da aula pertinente.

| Sufixo de objetivo | Evidência observada | Parte da aula e recuperação |
| --- | --- | --- |
| O01 | Identificar o valor de cada casa | 1 · Decompor a quantidade e consultar o quadro interativo |
| O02 | Transcrever um número por extenso | 1 · Relacionar palavras e algarismos, incluindo a posição do zero |
| O03 | Ordenar e identificar o sucessor | 2 · Comparar da esquerda para a direita e avançar uma unidade |
| O04 | Comparar inteiros negativos | 3 · Identificar a posição à direita na reta |
| O05 | Distinguir intervalo, posição e distância | 3 · Contar movimentos do elevador, depois contar as posições |
| O06 | Converter numerais romanos | 4 · Separar pares subtrativos, somar e recompor |
| O07 | Arredondar e interpretar estimativas | 5 · Determinar as extremidades e verificar casos de empate |
| O08 | Conciliar múltiplos limites e transformações | 6 · Testar individualmente as condições antes da conclusão |

As provas do fundamental cobrem os sete primeiros objetivos. Os demais perfis incluem o oitavo. O mínimo global permanece em 80%. Nas novas formas de 30 questões, cinco famílias distintas verificam composição e valor posicional, habilidade necessária à execução das operações seguintes. Quatro acertos nesses cinco itens são obrigatórios. O nível fundamental não possui cinco famílias distintas para aplicar essa exigência adicional.

Os enunciados do piloto são separados entre treino, recuperação e passagem. A repetição recente de enunciados também é controlada. Os geradores ainda compartilham famílias entre bancos e diferentes tentativas. A independência editorial de formas paralelas permanece pendente. Os outros módulos continuam com os geradores de origem.

A equivalência de aprovação considera a mesma distribuição por faixa de dificuldade. Os resultados com perfis diferentes continuam visíveis. A revisão de um erro anterior permanece acessível mesmo se o novo perfil exigir outros pré-requisitos. Uma questão de revisão nunca concede aprovação de passagem.

### Verificações executadas

- Os 62 testes Node passaram, incluindo matriz, corte, alternativas, amostra, agenda, retomada, perfis, guias, laboratório, leitura e recuperação.
- O HTML autônomo e o servidor local foram exercitados no Chromium com as suítes de navegação e acessibilidade. Foram verificados 15/20, 16/20, 23/30, 24/30, recarga, anotação, treino, escrita, exportação e restauração.
- A ampliação interna de 200% foi combinada com espaçamento, fonte alternativa, tema escuro, foco e contraste. O teste de largura abrangeu 320, 390, 768 e 1280 pixels. Houve navegação com teclado e uso dos controles de numeração.
- Uma cópia de teste da versão 0.1.0, com prova concluída, prova em andamento e texto, foi importada. A prova retomou a terceira questão com resposta salva e pôde ser entregue e reaberta.
- A verificação complementar com axe-core 4.14.1 em 20 telas e estados identificou inicialmente regiões sem nomes distintos e um link que dependia da cor. Após as correções, a mesma amostra retornou zero violações automáticas. Esse resultado vale para a amostra executada. O roteiro de validação humana continua em [Acessibilidade](ACESSIBILIDADE.md).

### Próximas melhorias

1. Validar a navegação com pessoas e tecnologias assistivas reais. Registrar os problemas de cada tarefa e conferir as correções com os participantes.
2. Produzir formas paralelas de Numeração com famílias independentes, validar os distratores e revisar a cobertura por objetivo.
3. Ampliar a ligação direta entre erros e a parte da aula nos outros oito módulos objetivos. Manter as tentativas antigas reproduzíveis.
4. Adicionar propostas de escrita e revisar exemplos de paráfrases com avaliadores humanos antes de ampliar o uso do corretor.
5. Expandir os módulos restantes em lotes revisados, com fontes e versões verificadas por edital.
