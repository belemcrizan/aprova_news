# Aprova Concursos 0.9.0 · piloto integrado

30 de dezembro de 2026 · [base 0.8.0](https://github.com/belemcrizan/aprova_news/commit/7b0852c55f4904c2caa1409f2b636703e9693aaa) · [implementação 0.9.0](https://github.com/belemcrizan/aprova_news/commit/5b6bfd978c8ae7807178ac6c8e9e044085baf269) · [plano](PLANO_09.md) · [histórico](../CHANGELOG.md) · [resultados](../reports/qa09.json)

Esta proposta integra as cinco frentes prioritárias. A nova experiência tem uma unidade por disciplina e os oito recortes históricos de tribunais têm sete questões por edição. A cobertura de cada assunto e a validação pedagógica continuam em andamento. O commit seguinte ao da implementação reúne registros e instruções. A PR identifica o último commit da revisão.

## Como avaliar em um perfil vazio

| Tarefa | Experimento reproduzível | Resultado esperado |
| --- | --- | --- |
| Abrir fora da ordem | Em Trilha guiada procure Matemática, abra o módulo 07, leia a aula ou faça a avaliação direta. Veja Minha evolução. | O indicador de fundamentos é uma recomendação. Apenas abrir mantém zero aprovações. |
| Testar uma barreira de leitura | Em Ajustar leitura ative Tela tranquila, Afastar linhas e o tamanho desejado. Abra a aula D37.M01. | Reveja o conceito em passos e o exemplo. As preferências permanecem disponíveis sem classificação de saúde. |
| Aprender com o erro | Acesse `#reverso/D08.M07` e escolha R$ 84. Confira a troca de base, o exemplo dos R$ 10.000 e a situação dos 360 cadastros. | A tarifa volta a R$ 80. No outro caso o aumento necessário é 25%. O resumo diferencia ajuda e acerto sem pista. [Passo a passo](ESTUDO_REVERSO_09.md). |
| Escrever | Tente `#reverso/D05.M01`, avance até a tarefa de texto, redija, marque critérios e recarregue. | O texto e as marcações voltam. A comparação com o modelo tem valor formativo. [Critérios](ESCRITA_09.md). |
| Fazer um simulado curto | Em Simulados comece com cinco itens, responda, confira, pause, retome e entregue com uma questão em branco. | A revisão distingue erro e branco, mostra a solução e permite selecionar um item. As alternativas conferidas ficam registradas. [Modos e limites](SIMULADOS_09.md). |
| Consultar durante uma prova | Inicie uma prova independente e tente abrir o simulado, a aula do módulo ou o reverso. Primeiro cancele, depois confirme a consulta. | Cancelar preserva a prova. Confirmar mantém respostas e impede crédito nessa tentativa, inclusive com 30/30. O ajuste de leitura não causa conversão. |
| Conferir um tribunal | Abra `#tribunais/TJSP25`, leia o cargo de Escrevente, examine o edital e responda ao primeiro caso do treino. | A ficha aponta a fonte e o recorte. A correção compara as alternativas. A contagem é de treino e não simula a classificação oficial. |

Veja as [20 capturas reais](DESIGN_09.md), incluindo a comparação com a versão 0.8 e o percurso em tela estreita. A inspeção de telas e os testes com navegador são verificações técnicas. Não houve sessão com estudantes nesta rodada.

## Comparação com a base

| Indicador | 0.8 | 0.9 | Interpretação |
| --- | ---: | ---: | --- |
| Eixos, disciplinas e módulos | 10 / 60 / 364 | 10 / 60 / 364 | Mesma matriz com 359 módulos objetivos e cinco oficinas |
| Modos de estudo | 3 | 4 | Agora há acesso direto nos quatro |
| Tópicos com par reverso desta modalidade | 0/594 | 60/594 | 60 disciplinas contempladas, 534 tópicos pendentes |
| Questões próprias do reverso | 0 | 120 | A e B com 480 explicações das alternativas |
| Exemplos das aulas e aprofundamentos | 2.999 | 2.999 | Os 60 exemplos curtos dos cartões novos são contados à parte |
| Edições na nova área Tribunais | 0 | 8 | 16 aulas, 56 questões e 217 comentários. Cobertura parcial |
| Simulado geral | 910 | 910 | 594 famílias. A primeira meta de 1.500 requer mais 590 itens |
| Simulado com comentários por distrator | 220/910 | 280/910 | 60 revisões, 240 comentários e 630 itens com solução geral apenas |
| Cadernos de passagem | 718 | 718 | Mesmas 30.156 posições de montagem |
| Contextos por forma nos 346 módulos com reuso | 7 | 7 | Meta de diversidade mínima de 16/20 ou 24/30 contextos ainda pendente |
| Cartões de memória e perfis de banca | 618 / 32 | 618 / 32 | Os novos cartões de aula têm outra finalidade |
| Propostas do laboratório de escrita | 90 | 90 | A produção curta nova do reverso usa autoavaliação separada |
| Testes Node aprovados | 202 | 220 | Nenhum teste final ignorado |
| Tamanho do HTML, em bytes | 4.584.216 | 4.867.222 | Acréscimo de 283.006 bytes, aproximadamente 6,2% |

Fontes internas da comparação · [indicadores de 0.8](../reports/progress08.json), [cobertura atual](../reports/coverage09.json), [auditoria](../scripts/audit09.mjs), [inventário pedagógico](INVENTARIO_PEDAGOGICO_09.csv), [diversidade](DIVERSIDADE_09.csv), [autoria e critérios](QUESTOES_09.md). As 176 novas questões formativas e os 937 comentários têm finalidades distintas. As provas de passagem mantêm as reservas originais. O corte de 80% se refere ao desempenho do estudante. A meta de diversidade é outro indicador.

## Cobertura e validação documental

O [grafo](GRAFO_REVERSO_09.csv) inclui códigos, vínculos e lacunas dos 594 tópicos. O inventário registra uma unidade nova em cada disciplina D01–D60. A seleção cobre uma habilidade por matéria. Os 33 cartões com referências externas e os demais materiais de autoria local aguardam revisão editorial.

A primeira onda inclui TJSP 2025, TJDFT 2022, TRF3 2024, TSE no CPNUJE 2024, TST 2017, TRT2 2025, STJ 2024 e STF 2013. O TJDFT 2022 já aparece nos dez recortes anteriores. Somar as duas listas produziria uma duplicidade. Consulte [27 registros documentais](TRIBUNAIS_09.csv), [exigências, unidades, normas, IDs e lacunas](COBERTURA_EDITAIS_09.csv) e [controle de fontes](FONTES_09.md). Cada caderno tem um caso em cada nível L1–L7. Há 35 itens de cinco alternativas e 21 julgamentos. A equivalência com o desempenho em prova real ainda não foi medida.

## Verificação por requisito

A [planilha com arquivos, evidência e teste por ID](RASTREABILIDADE_09.csv) complementa esta leitura. “Verificado” vale para o escopo indicado. Não se atribui uma porcentagem global de conclusão ao produto.

| ID | Frente | Estado | Evidência e limite |
| --- | --- | --- | --- |
| G00 | Linha de base | Verificado | Árvore da 0.8, 202 testes e hash reproduzidos. Inventário conferido antes e depois. |
| G01 | Acesso | Verificado no motor | 364 módulos × 4 modos sem crédito por abertura. Amostra de rotas em dois ambientes. |
| G02 | Aprovação | Verificado no escopo | 16/20, 24/30, mínimo válido, anulação, critérios críticos e consulta com 30/30 sem domínio. |
| G03 | Reverso | Piloto | 60 de 594 tópicos. Um par por tema disponível. Nova rodada reutiliza o par com aviso. |
| G04 | Aprofundamento | Piloto | 60 de 60 matérias com uma unidade. Faltam as demais unidades e homologação. |
| G05 | Fluidez da aula | Parcial | Conceito, passos e exemplo. Falta medir compreensão e tempo de tarefa com estudantes. |
| G06 | Apoios cognitivos | Parcial | Controles separados e tela tranquila, sem diagnóstico. Falta avaliar preferências em uso. |
| G07 | Acessibilidade | Parcial | 196 verificações axe sem violações detectadas nos estados testados. Faltam leitores de tela e dispositivos físicos. |
| G08 | Matemática e clareza | Parcial | 20 itens novos recalculados por asserções. A revisão de operadores, linguagem e voz do catálogo continua aberta. |
| G09 | Exemplos e fontes | Piloto | 60 exemplos adicionais em cartões, um por disciplina. 33 cartões com links. Falta conferir toda a bibliografia. |
| G10 | Direito | Parcial | 16 unidades em 11 tópicos. Falta parecer jurídico e reconstrução histórica de cada redação. |
| G11 | Tribunais | Piloto | Oito edições da onda A com cobertura parcial e registro de lacunas. Outras ondas pendentes. |
| G12 | Perfis das bancas | Parcial | 32 referências mantidas. Sem calibração empírica e sem reprodução integral dos critérios de cada edital. |
| G13 | Correção | Parcial | 176 itens novos com comentários por opção. Ainda faltam justificativas individuais em 630 dos 910 simulados. |
| G14 | Reservas | Parcial | 718 cadernos preservados, sem novo estoque nesta entrega. Há reuso em 346 módulos e outros 13 pedem análise própria. |
| G15 | Jornada de simulados | Piloto | Início rápido, pausa, correção, revisão e atalhos. O reverso usa percurso próprio. Falta aferir esforço com participantes. |
| G16 | Estoque | Parcial | 910 itens de simulado. Os 176 novos são formativos e separados. Meta seguinte de 1.500 itens no banco de simulados. |
| G17 | Escrita | Piloto | Preservadas as seis faixas e sete dificuldades. Uma nova transferência com autoavaliação. Falta avaliar concordância humana. |
| G18 | Editais e busca | Parcial | Filtros, foco e seleção local. Sem nova extração de PDF ou validação nacional dos cargos. |
| G19 | Revisão | Parcial | Dicas, preferências, marcação para 1 ou 7 dias e agenda legada. Sem estudo de retenção longitudinal. |
| G20 | Migração | Verificado na amostra | 14 importações sintéticas, de 0.3 a 0.9. Sem garantia de retrocompatibilidade na direção inversa. |
| G21 | Desempenho | Medido | Build reproduzido, dois modos, rascunho de 12 mil caracteres. Investigar picos e aparelhos físicos. |
| G22 | Privacidade | Parcial | Estado local, validação de cópias e texto hostil em cenários sintéticos. Auditoria independente pendente. |
| G23 | Homologação | Pendente | Sem parecer externo docente e jurídico. Registrar revisor, versão, IDs, divergências e decisão. |
| G24 | Uso real inclusivo | Pendente | Sem participantes nesta rodada. Executar tarefas consentidas, corrigir e repetir. |
| G25 | Operação | Documentado | Plano, resultados, versão proposta, revisão via PR, teste e retorno documentados. Sem publicação em produção. |

## Testes, correções e regressões

- Node 24.24.0, Python 3.12.16, Chromium 149.0.7827.0, Playwright e axe-core 4.14.1. Os registros finais ficam em [qa09.json](../reports/qa09.json). As verificações de catálogo, inventários, redação e auditorias 07, 08 e 09 passaram. A auditoria de consistência não elimina alertas editoriais do legado.
- Foram 14 roteiros de navegador em arquivo e no servidor, totalizando 28 execuções. Houve outras 14 importações de cópias sintéticas das versões 0.3, 0.4, 0.5, 0.6, 0.7, 0.8 e 0.9. A bateria cobriu 15/20, 16/20, 23/30, 24/30, consulta em 30/30 e os critérios de escrita 79 e 80. A varredura de 1.456 combinações de acesso é de motor. A cobertura visual usa amostras.
- As 98 chamadas de axe por ambiente totalizam 196, sem violações detectadas nas telas testadas. O número inclui telas repetidas. Há testes de foco, teclado, largura e ampliação. Consulte [inclusão e validações em aberto](INCLUSAO_09.md).
- Durante a integração, um teste ainda exigia “Pré-requisito” como bloqueio. A versão final verifica “Fundamento para revisar”, o link de aula, a avaliação ativa e a ausência de crédito. O acesso à correção imediata via simulado durante uma prova também foi detectado. As rotas de início, execução e balanço agora passam pela confirmação de consulta. O teste novo falhou no HTML anterior à correção e passou após recompilar. O item de quórum D37.M01.T01.R09.A foi ajustado para esclarecer o mínimo de três quintos.
- O ensaio de volume reconstituiu 359 provas e 10.770 respostas em 1.130.249 bytes. O ensaio de escrita recuperou um texto com 12 mil caracteres. O histórico é local. Teste a restauração em uma cópia antes de atualizar o perfil principal.

## Custo e reprodução

[Tempos brutos e tamanhos](../reports/performance09.json) contêm mediana e p95 em milissegundos. Cada execução descarta um aquecimento e registra dez amostras. Nesse tamanho de amostra o p95 é o máximo observado. O ambiente é compartilhado e os valores não são uma garantia de latência.

| Operação | 0.8 mediana / p95 | 0.9 mediana / p95 |
| --- | ---: | ---: |
| Abertura offline | 275,95 / 855,1 | 274,7 / 481,7 |
| Abertura no servidor local | 202,15 / 289,9 | 214,85 / 327,4 |
| Entrega offline | 24,45 / 34,1 | 20,65 / 214 |
| Mudança de item no servidor | 8,65 / 15,5 | 7,55 / 78 |
| Restauração no servidor | 154,85 / 183,4 | 165,25 / 236,1 |

O navegador informou cerca de 18,2 MB de memória JavaScript ante 17,1 MB. Essa medida é aproximada. Os picos na entrega offline e na mudança de item no servidor devem ser repetidos com mais amostras e em aparelho modesto antes de ampliar o banco embutido. Duas compilações, uma em árvore limpa, produziram o mesmo arquivo byte a byte.

- SHA-256 do HTML 0.8 · `5d8ce56f7e626842e329379653ff0c0297dec07e11ce743c3fd01be2d835fccd`
- SHA-256 do HTML 0.9 · `1479341f65718b396530f4bb67a8b2da33811c3660af5fa4521a5f5734db64c0`

## Conferência local pelo VS Code

Abra a raiz com `package.json` e `.git` do clone. Inspecione `git status` e `git remote -v`. Se houver trabalho local, use outra pasta. Para avaliar a PR sem tocar no clone atual, execute em uma pasta pai onde o destino ainda não exista, com Node 20 ou superior. Pare diante de qualquer falha.

```sh
git clone --branch feat/estudo-reverso-inclusao-tribunais --single-branch https://github.com/belemcrizan/aprova_news.git aprova-revisao-09
cd aprova-revisao-09
git status --short
git log -1 --oneline
node -p "require('./package.json').version"
npm test
npm run coverage
node scripts/audit09.mjs --check
npm run rehearsal
npm run build
node -e "console.log(require('node:crypto').createHash('sha256').update(require('node:fs').readFileSync('Aprova_Concursos.html')).digest('hex'))"
npm start
```

Confirme 0.9.0 e o hash. Compare [servidor local](http://127.0.0.1:4173) e o arquivo aberto diretamente. Veja no [README](../README.md) os roteiros de navegador e as auditorias adicionais. Para cada cópia histórica, execute `python tests/compatibilidade.py caminho/para/versao.html` e repita com o argumento final `servidor`. Os HTMLs antigos devem ser gerados pelos respectivos commits. Use apenas perfis sintéticos. Depois da integração, a atualização de um clone limpo na main pode ser feita com `git fetch origin` e `git pull --ff-only origin main`. No PowerShell confira `$LASTEXITCODE` a cada comando externo.

## Operação e retorno

A entrega termina na PR. Não houve merge, configuração de hospedagem ou publicação no Firebase. Se houver autorização futura, entre no clone correto com `cd ~/aprova_news` no Cloud Shell. Confira branch, alterações locais, commit aprovado, projeto e site, `firebase.json` e o diretório público. Use um caminho exclusivo para o Hosting. Não inicialize por cima da configuração existente nem publique a raiz do repositório.

Depois de integrado e autorizado, atualize a main limpa, repita testes, ensaio, compilação e conferência de hash. Guarde o HTML e a versão anterior do Hosting. Apenas se `public` for o diretório exclusivo configurado, copie o artefato verificado para `public/index.html` e inspecione todo o conteúdo. Confira primeiro o canal de prévia autorizado. O comando de produção, sujeito à autorização própria, é `firebase deploy --only hosting --project aprova-news`. Confira HTTPS, versão, navegação, prova, restauração sintética, reverso, simulado e tribunal. Para retornar, use a versão anterior do Hosting e restaure o perfil compatível conforme [migração](DATA_MIGRATION.md).

Nenhum recurso anterior foi removido intencionalmente. A mudança deliberada é a substituição do bloqueio de sequência por orientação. A prova consultada preserva o resultado formativo e perde elegibilidade naquela tentativa. O domínio anterior continua válido na matriz correspondente.

## Ordem sugerida para o próximo lote

1. Priorizar revisão dos gabaritos, normas, redações vigentes e formação dos distratores. Registrar ID, data, cargo, versão, parecer e decisão. Conferir a experiência com pessoas e tecnologias assistivas antes de replicar os cartões em escala.
2. Completar comentários dos 630 itens restantes. Para cada item exigir motivo específico por opção, leitura correta depois de embaralhar e teste de restauração. Ampliar os 534 tópicos sem percurso e incluir um segundo par por habilidade para revisões inéditas, com conferência de independência.
3. Separar novos casos nas reservas dos 346 módulos e medir os outros 13. Verificar a meta em cada caderno e perfil montado, com histórico intacto. Repetir a medição de custo antes de embutir mais conteúdo.
4. Para cada recorte de tribunal, ampliar de sete para pelo menos 40 casos somente com fontes e revisão. São 33 faltantes por edição, 264 no conjunto inicial. Depois ampliar para as ondas B e C e, separadamente, carreiras correlatas na D. Manter versão, atos, cadernos, gabaritos e anulações rastreáveis. Validar dificuldade e representatividade por edição antes de anunciar fidelidade à banca.
