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
