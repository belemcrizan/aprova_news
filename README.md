# Aprova Concursos

Aplicação de estudo individual para concursos públicos brasileiros, com aulas, prática, prova de passagem, oficina de escrita e acompanhamento do aprendizado. Funciona localmente em português do Brasil, sem cadastro, API de IA ou dependência de rede para estudar.

## Executar

Use Node.js 20 ou superior e npm. O projeto não exige instalação de pacotes JavaScript. Na raiz, execute o comando abaixo.

```sh
npm start
```

Abra [http://127.0.0.1:4173](http://127.0.0.1:4173). Encerre o processo com Ctrl+C. O servidor atende apenas ao endereço local e gera o catálogo ao iniciar.

Para produzir uma cópia autônoma, use `npm run build` e abra `Aprova_Concursos.html` em um navegador com JavaScript habilitado. Essa cópia incorpora a interface, fontes, catálogo e atividades. O catálogo JavaScript e o HTML são gerados, por isso ficam fora do controle de versão. Links para editais precisam de internet.

> **Primeiro acesso.** No painel, abra **Por onde começo?** para uma orientação curta. Use **Ajustar leitura** para escolher o tamanho do texto, o espaçamento, a fonte alternativa, a velocidade da voz, o modo foco, o contraste, o tema ou a exibição da aula inteira. Nenhuma escolha exige informar diagnóstico.

## Versão 0.9.4 em avaliação

Abra **Matérias → Buscar nas apostilas**. Busque por `D08.M07.T01`, escolha **Atualizações sucessivas e operação inversa** no sumário e compare duas taxas de 10% sobre bases distintas. Para um passo por vez, use **Estudo guiado**. Para retomar o que já estudou, use **Revisão rápida** ou filtre pelas suas marcações.

![Capítulo com sumário, título da seção, texto e ferramentas de leitura](docs/visual094/apostila-094.jpg)

- As 60 disciplinas agora têm leitura contínua. Dos 364 capítulos, 82 receberam aprofundamentos em tópicos selecionados e 282 reúnem o material anterior. A abertura indica a situação de cada capítulo.
- O lote incorpora 181 exemplos resolvidos, 82 tabelas, 20 gráficos com alternativa textual e 82 questões de estudo. A revisão especializada está pendente e o vínculo a um edital pode ser parcial.
- As provas de passagem mantêm os 80% sobre itens válidos e os requisitos críticos aplicáveis. Visitas, marcações e exercícios de leitura ficam separados da nota.
- Para mudar de arquivo ou dispositivo, exporte o progresso antes. A impressão permite incluir separadamente notas pessoais e gabarito.

Consulte o [guia das apostilas](docs/APOSTILAS_094.md), as [19 capturas comparadas](docs/COMPARATIVO_094.md), o [relatório e os limites](docs/EXECUCAO_094.md), a [cobertura por disciplina](docs/DISCIPLINAS_094.md) e as [instruções de operação](docs/OPERATIONS.md).

## Recursos introduzidos em 0.9.3

[Ver as telas antes e depois](docs/COMPARATIVO_093.md) · [Conferir a execução](docs/EXECUCAO_093.md) · [Entender os recursos de leitura](docs/IMAGENS_093.md)

![Catálogo com cabeçalho de eixo e cartões de matérias ilustrados](docs/visual093/catalogo-093.jpg)

- Em **Matérias**, procure pelo nome, pelo edital ou pelo eixo. Cada uma das 60 matérias tem uma ilustração própria. Os 14 destinos do menu mantêm nomes por escrito e uma indicação da página atual.
- Abra **Comparar conceitos** para escolher um dos [60 quadros](docs/CENAS_093.md). Em **Laboratórios**, use um dos [19 experimentos](docs/LABS_093.md). Para ver por que 3/8 e 6/16 ocupam a mesma área, experimente **Frações com a mesma área**. Mude os valores e confira a contagem.
- No guia, selecione **Aprofundar** para comparar os dois exemplos do objetivo. Há 594 pares reutilizados. O [mapa por tópico](docs/APOIO_093.csv) distingue os 70 objetivos com quadro ou laboratório próprio.
- Em **Ajustar leitura → Imagens e explicações**, escolha tabelas, abra as descrições, veja uma etapa por vez ou oculte as ilustrações. A voz local é opcional. Os controles de estudo não concedem nota.
- Os registros de provas e questões mantêm a versão de origem. Durante uma avaliação formal sem consulta, os novos atalhos de explicação ficam indisponíveis. O corte de domínio continua em 80% dos itens válidos, com os critérios complementares da prova.

## Guias e bancos introduzidos em 0.9.2

[Abrir relatório de execução](docs/EXECUCAO_092.md) · [Ver a comparação de telas](docs/IMAGENS_092.md) · [Consultar os limites editoriais](docs/AUTORIA_092.md)

1. **Comece por uma matéria.** Entre em uma aula, escolha o objetivo e abra o guia. Você pode entender o essencial, aprofundar ou revisar. Os 594 tópicos têm acesso às três opções. Cada disciplina ganhou um caso guiado e outro para resolver.
2. **Anote uma dúvida.** Marque um objetivo ou escreva seu raciocínio. Em Meu caderno, busque o tema, filtre os rascunhos e exporte apenas a seleção. O arquivo guarda texto particular. Para migrar entre dispositivos, use a cópia completa do perfil.
3. **Treine conforme seu objetivo.** O [nivelamento](docs/TESTE_HABILIDADES_092.md) alcança 60 disciplinas. O [reverso](docs/REVERSO_092.md) abrange 165 tópicos. Os [simulados](docs/simulados092.md) usam 1.000 questões gerais. Os [oito recortes de tribunais](docs/TRIBUNAIS_092.md) continuam parciais, com 1.200 itens no conjunto.
4. **Revise o que errou.** Veja a explicação, confira as alternativas e volte ao objetivo ou à parte indicada. Há 3.008 cartões, incluindo reaproveitamento de exemplos, e 102 propostas no laboratório de escrita.
5. **Comprove domínio quando quiser.** A navegação é livre. Para obter a nota de domínio em prova objetiva, acerte ao menos 80% dos itens válidos e cumpra os requisitos críticos aplicáveis. Consulte o edital do cargo para as regras oficiais.

O repositório mantém os relatórios de cada versão. O inventário de 0.9.2 descreve os bancos ativos. A edição 0.9.3 acrescenta os recursos de ensino e orientação. As próximas seções registram as entregas anteriores.

## Entrega anterior · 0.9.1

- **Começar por onde?** Abra [Teste de habilidades](docs/TESTE_HABILIDADES_091.md) na lateral. Escolha um assunto ou edital. Ao terminar, mude a ordem das recomendações. O diagnóstico é opcional e não altera a aprovação.
- **Entender uma resposta**. Em Tribunais, selecione a edição do TJSP de 2025. Compare sentença e acórdão no segundo item do treino inicial. As oito edições têm 150 questões autorais cada. Os cadernos são parciais. Consulte [cobertura e lacunas](docs/TRIBUNAIS_091.csv).
- **Aprender por questões**. Em Estudo reverso, procure `D08.M07` e resolva um dos três pares de porcentagem. O conjunto inclui 93 de 594 tópicos, com 190 questões formativas.
- **Conferir sem perder a tentativa**. Em uma nova prova, confirmar trava a resposta individual. A explicação chega na entrega. É possível ocultar o resultado imediato. Nos simulados formais, toda a correção espera a entrega. Consulte [o funcionamento de cada atividade](docs/FEEDBACK_091.md).
- **Acompanhar o progresso**. Em [Minha evolução](docs/ESTATISTICAS_091.md), filtre atividades encerradas, compare taxas com e sem brancos e exporte o resumo. Guarde separadamente sua cópia de segurança.

O baralho contém 1.571 cartões. Os acréscimos reaproveitam exemplos identificados das aulas e dos aprofundamentos. Use o filtro por tipo para separar esses cartões.

O [relatório 0.9.1](docs/EXECUCAO_091.md) delimita a cobertura dos bancos e a validação pendente. O projeto continua em avaliação. Revise as fontes e o edital antes de usar uma regra em uma prova.

## Entrega anterior · 0.9.0

No início, escolha **Aulas**, **Estudo reverso**, **Simulados** ou **Tribunais**. O material pode ser aberto fora de ordem. A recomendação da trilha ajuda a localizar fundamentos e a aprovação continua dependendo de uma avaliação independente.

- **Experimente** a busca por `D08.M07` em **Estudo reverso**. Calcule a tarifa, peça uma pista se quiser, confira sua escolha e use a ideia em um segundo problema. Há um par em cada uma das 60 matérias, com [cobertura por assunto](docs/GRAFO_REVERSO_09.csv) de 60 entre 594.
- **Leia no seu ritmo**. Ajuste o espaço entre palavras, letras e linhas, teste a tela tranquila e mantenha suas preferências sem informar condição de saúde. [Guia de uso e limites](docs/INCLUSAO_09.md).
- **Treine em blocos**. Comece com cinco questões sem relógio ou escolha outra configuração de [simulado](docs/SIMULADOS_09.md). Há 280 itens com comentários individuais das alternativas incorretas e 630 ainda com solução geral.
- **Confira os editais**. [Oito edições de tribunais](docs/FONTES_09.md) oferecem aulas e 56 itens de treino próprios. Verifique o cargo e a data do ato antes de usar o material.
- **Proteja a sua prova**. Na tela de consulta, retome a tentativa para manter a possibilidade de aprovação ou confirme a conversão em treino. O caderno e as respostas ficam guardados. Essa escolha é definitiva para a tentativa atual. Ajustes de leitura, voz e rascunho continuam disponíveis sem conversão.

Veja o [relatório da edição](docs/EXECUCAO_09.md), as [capturas](docs/DESIGN_09.md), a [procedência das questões](docs/QUESTOES_09.md) e o [histórico](CHANGELOG.md). O piloto ainda requer validação com estudantes e revisão especializada.

## Entrega anterior · 0.8.0

Os **346 módulos** que retomavam cinco situações por caderno receberam **1.384 questões autorais independentes**. Cada um tem duas questões de aplicação (L2) e duas de interpretação (L3), distribuídas em quatro partes da aula. Tanto A quanto B incluem uma de cada nível em todas as escolaridades. As demais questões desses cadernos ainda retomam cinco situações. Os outros 13 módulos objetivos mantêm seus bancos.

Para experimentar, escolha **Estudo livre**, abra a primeira aula de Administração Geral (D46.M01) em um perfil de nível médio e faça a prova. Na primeira tentativa, confira as questões 7 e 13. Depois da entrega, abra uma questão, compare os motivos de cada opção, ouça a explicação ou volte à parte da aula indicada. No formato Certo ou Errado, confira o julgamento da proposta e a solução do problema. A segunda tentativa usa o outro caderno. Cadernos concluídos em versões anteriores continuam concluídos.

Na trilha guiada, a aprovação requer **80% dos itens válidos** e os critérios críticos aplicáveis. Em uma prova sem anulações, são 16 de 20 ou 24 de 30. Treinar, pular uma aula ou fazer simulado não concede aprovação.

- [Resultados e limites do lote](docs/EXECUCAO_08.md) · [Questões e justificativas](content/provas) · [Registro por ID](docs/CASOS_08.csv)
- [Diversidade por módulo](docs/DIVERSIDADE_08.csv) · [Referências para revisão](docs/FONTES_08.md) · [Orientações de autoria](docs/AUTORIA_08.md)

## Histórico da versão 0.7.0

- **Discursivas → Aprova Escrita** reúne 42 treinos, 42 propostas independentes e 6 questões no formato de um recorte da Receita Federal. Escolha uma das seis faixas e uma dificuldade entre D1 e D7. Planeje, redija, entregue, compare com o espelho e reescreva. O laboratório registra evidências e autoavaliação. A avaliação humana de textos abertos continua pendente. [Como funciona](docs/ESCRITA_07.md).
- **Matérias** pesquisa temas, glossário, texto de aulas e concursos. Experimente “regra de 3” ou “crase”. Em D08.M06, compare compras sem confundir limite de orçamento e troco. Nos cadernos de D08.M06 e D14.M03 há 168 situações novas. Nos outros 346 módulos de questões compostas, os comandos foram revistos e cada forma continua trabalhando cinco situações de base.
- **Simulados** oferece um diagnóstico de cinco questões, meta de tempo opcional, desempenho por nível e 22 questões por concurso em 20 famílias. Comece pelo caderno de 20 e faça o reforço em outra rodada. As dez referências têm cobertura parcial. O diagnóstico e o simulado orientam a revisão. A aprovação requer a prova de passagem, 80% e os critérios adicionais aplicáveis.
- **Meus editais** permite filtrar o acervo. Para montar um plano, cole as exigências ou acrescente um arquivo de texto local em UTF-8. Confira o que foi sugerido e confirme os vínculos antes de salvar. A versão atual não extrai texto de PDF.
- [Resultados, pendências e roteiro da versão](docs/EXECUCAO_07.md) · [Guia para autores](docs/EDITORIAL_07.md) · [Design e acessibilidade](docs/DESIGN_07.md) · [Fontes](docs/FONTES_07.md).

## Histórico da versão 0.6.0

Cada um dos **359 módulos objetivos** tem dois cadernos de passagem, A e B. Nas 348 aulas com questões compostas, cinco situações próprias de cada caderno são retomadas em tarefas diferentes. A terceira tentativa usa o banco clássico, com aviso antes de iniciar. As cinco oficinas preservam a avaliação por critérios de escrita.

Em **Meus editais**, abra um dos dez concursos e selecione **Treinar este concurso**. Há 20 questões comentadas por recorte. Ajuste os filtros e a quantidade em **Simulados**. Para estudar sem pré-requisitos, escolha **Estudo livre**. O simulado registra o desempenho sem liberar módulos.

Em **Ajustar leitura**, experimente a apresentação guiada, visual ou direta. As aulas permitem rever o raciocínio sem nota, voltar ao sumário ou seguir pelo nome da próxima parte. [Veja os exemplos de leitura e matemática](docs/LEITURA_ACESSIVEL.md).

## Escolher uma trilha

Escolha o **Modo de estudo** no início. Os quatro modos permitem abrir uma aula ou fazer a avaliação direta. Em **Trilha guiada**, acompanhe a sequência sugerida. Em **Estudo livre**, explore os temas na ordem que escolher. Em **Estudo reverso**, procure um par de questões ou siga para a aula disponível. Em **Foco no edital**, monte uma seleção própria ou use um dos dez recortes documentados. Trocar o modo preserva as provas em andamento. Uma aprovação vale para o módulo avaliado na matriz correspondente. Os assuntos pulados seguem pendentes.

Para experimentar, abra **Matemática → Proporcionalidade** em estudo livre. Leia os dois exemplos de porcentagem, faça o diagnóstico opcional ou inicie a prova direta. Em um perfil de nível médio, 23/30 ficam no histórico como tentativa. Com 24/30 válidos, o módulo recebe a nota de domínio. Confira o resultado em **Minha evolução**.

- [Modos, editais e plano de hoje](docs/MODOS_DE_ESTUDO.md) · prioridades e duração das sessões.
- [Notas e aprovação](docs/DOMINIO_E_NOTAS.md) · matrizes, correção e pendências.
- [Cartões](docs/FLASHCARDS.md) · revisão com 618 cartões iniciais, criação pessoal e importação.
- [Concursos documentados](docs/EDITAIS_E_PROVAS.md) e [simulados](docs/SIMULADOS.md) · dez recortes com questões dedicadas. Confira os [seis novos concursos](docs/RECORTES_06.md).
- [Provas reservadas](docs/PROVAS_06.md) · 718 cadernos, com [inventário por módulo](docs/INVENTARIO_08.csv).

## Aprender no seu ritmo

1. Em **Meu objetivo**, escolha a escolaridade do cargo e o formato das questões. O nome é opcional. Banca, esfera e instituição registram seu objetivo. Consulte o edital para conferir regras e pesos.
2. Em **Matérias**, pesquise por nome ou assunto. **Com prova objetiva** filtra as matérias com questões de alternativas e julgamento. Expanda o primeiro módulo disponível e abra a aula.
3. Use **Passo a passo e exemplo rápido**. Leia o exemplo curto e abra **Palavras desta aula** se um termo for novo. A pergunta de aquecimento não vale nota. Teste outras respostas e confira os comentários.
4. Leia uma parte de cada vez ou use **Ver aula inteira**. Experimente a seção interativa em **Matemática → Numeração**. Digite 99, some 1 e confira o que acontece com as casas. Na reta numérica, observe quantos movimentos são necessários para ir de −3 a 5.
5. Comece com um treino de cinco questões. Selecione uma faixa de dificuldade e consulte a descrição do que ela exige. Pode usar dica, rascunho e leitura em voz alta. Em Português, use **Soletrar opções** quando duas grafias parecerem iguais ao ouvido.
6. Quando se sentir pronto, faça a prova. Pode pausar e voltar depois. Marque uma questão para revê-la antes da entrega. As respostas e a correção aparecem após a confirmação. Não há cronômetro obrigatório.
7. Entre em **Minha evolução** para ver o desempenho, a última dificuldade e os resultados por módulo e nível. Abra o **Caderno de erros** para revisar cada resposta, anotar dúvidas e tentar novamente. Nas 350 aulas da expansão anterior e em Numeração, erros podem levar diretamente à parte relevante da aula.

## Estudar um assunto e treinar por banca

Na aula, escolha **Ver aprofundamento** e selecione a habilidade. Leia a ideia central, relacione uma resolução ao caso correspondente e resolva o segundo exemplo no seu ritmo. Abra o comentário para conferir. A opção **Quero revisar** coloca o assunto em **Minha evolução** e no **Caderno de erros**. Para tentar uma questão do mesmo assunto, escolha **Praticar este assunto**. Isso não exige registrar uma autoavaliação.

Há três laboratórios adicionais. Em Português, identifique a sílaba tônica em **Acentuação**. Em **D02.M01**, destaque a evidência que sustenta uma leitura e confira por que o trecho responde à pergunta. Em **Matemática → Proporcionalidade**, estime o efeito de dois percentuais antes de calcular. Um aumento de 20% em R$ 10.000 leva a R$ 12.000. O desconto de 20% incide sobre os R$ 12.000, reduzindo o total para R$ 9.600.

Em **Simulados**, escolha organizadora, eixo, nível e quantidade. Confira a referência e a distribuição dos níveis disponíveis. Use **Ajuste individual** ou escolha manualmente de L1 a L7. Se faltarem questões no recorte, diminua a quantidade ou amplie a seleção. Repetições só entram quando você permitir. Uma prática dirigida usa um único assunto.

É possível pausar, retomar, limpar uma escolha e enviar com respostas em branco. Ao terminar, veja acertos, erros, brancos, nota líquida e resultados por matéria. Em cada erro, compare sua escolha com o gabarito, leia a resolução e volte ao aprofundamento. A pontuação do simulado é separada da passagem. Consulte [o recorte de cada perfil](docs/BANCAS.md) e [como o ajuste funciona](docs/REVISAO.md).

## Como avançar

Os treinos são formativos. A aprovação objetiva exige pelo menos 80% dos itens válidos em uma prova de passagem. Brancos e erros valem zero. O motor usa aritmética inteira, sem arredondar o corte em favor do candidato.

| Perfil | Composição da prova | Total | Mínimo global |
| --- | --- | ---: | ---: |
| Fundamental incompleto ou completo | 8 de L1, 8 de L2, 4 de L3 | 20 | 16 |
| Médio ou técnico | 5 de L1, 7 de L2, 10 de L3, 6 de L4, 2 de L5 | 30 | 24 |
| Superior | 5 de cada L1 a L4, 4 de L5, 4 de L6, 2 de L7 | 30 | 24 |

**Regra adicional do piloto de Numeração.** Nas novas provas de 30 questões desse módulo, cinco itens já incluídos no total avaliam composição e valor posicional. É preciso acertar pelo menos quatro desses cinco, além do mínimo global. A tela explica o critério antes da prova e mostra os dois resultados ao final. As provas de 20 itens do fundamental não recebem esse corte adicional. As versões antigas mantêm os critérios de origem.

O motor não concede aprovação com menos de 15 itens válidos. Nenhuma competência crítica pode ser concluída com menos de cinco itens válidos. A revisão posterior não retira uma aprovação anterior da mesma matriz. Ao trocar a escolaridade, os resultados são preservados. A progressão automática leva em consideração matrizes de níveis equivalentes.

Há três formatos objetivos, com cinco alternativas, quatro alternativas ou julgamento de resposta proposta. São questões autorais. O acompanhamento usa intervalos de 1, 3, 7, 14, 30 e 60 dias, ajustados quando uma revisão atrasa. A repetição no mesmo dia não elimina várias revisões de uma vez.

## Discursivas

Abra a oficina, estude a aula e leia a proposta. Consulte os critérios e a faixa de palavras. Escreva uma versão, peça a correção e confira as evidências de cada quesito, as sugestões e uma resposta possível. Você pode reescrever e baixar o relatório.

O corretor local usa padrões de texto. Ele pode falhar diante de paráfrases, argumentação complexa ou uso incorreto de palavras esperadas. A aprovação pedagógica exige pelo menos 80 pontos de 100 e ausência de alertas de revisão. Se houver uma pendência, reescreva ou leve o relatório a um revisor de confiança. Não há envio automático a serviço ou corretor humano.

## Cobertura atual

O [inventário por módulo](docs/COBERTURA.md) acompanha a [matriz curricular](data/MASTER_CURRICULUM_CONCURSOS_BRASIL.md). A versão 0.9.3 permite estudar **364 de 364 módulos**, em 60 disciplinas. São 359 módulos com prova objetiva e cinco oficinas discursivas. Há 1.811 exemplos resolvidos nas partes principais e mais 1.188 nos [594 aprofundamentos](docs/SUBTOPICOS.csv), totalizando 2.999 nesse conjunto. Os 60 casos e 60 transferências desta versão elevam o total de ensino a 3.119. O banco específico de simulados reúne 1.000 questões autorais e 594 famílias agrupadas por registro curricular. O total não inclui mudanças de ordem, formato ou banca.

Cada uma das 350 aulas da expansão anterior tem cinco partes com explicação, caso, resolução e análise de erro típico. O aquecimento com três alternativas não vale nota. Em **Questões**, escolha uma das 59 matérias objetivas. Para praticar a escrita, use a oficina.

**Como interpretar o banco clássico das 350 aulas.** Um caso autoral de aplicação por módulo é reservado à prova. Os demais itens combinam as cinco situações, regras e erros estudados. As formas alternam os enunciados em relação à tentativa imediatamente anterior. A mesma situação pode retornar com outra pergunta. O resultado orienta o estudo individual. Faltam revisão editorial independente e validação empírica de dificuldade. Veja [o estado por módulo](docs/COBERTURA.csv) e [o guia de autoria](content/README.md).

O catálogo original preserva 28 referências. Os 32 perfis de organizadoras e comissões ganharam um exemplo documental de formato por perfil. A aplicação não reproduz automaticamente todos os editais. A equivalência editorial de cada questão às provas reais exige curadoria. O uso pedagógico individual não oferece certificação oficial. Os gabaritos ficam no próprio aplicativo offline.

## Dados e cópias de segurança

As preferências, tentativas, anotações e respostas ficam no armazenamento deste navegador. As tentativas concluídas dos novos módulos usam formato compacto. Ao restaurar, o aplicativo reconstrói os itens na ordem do histórico e compara versão, composição e gabarito. O arquivo aberto do disco e o servidor local usam espaços separados. O navegador pode limitar a persistência de arquivos locais ou apagar dados de navegação privada.

Em **Preferências → Dados locais**, use **Exportar** antes de trocar o endereço, o perfil do navegador ou o arquivo. Guarde a cópia JSON em local privado. Use **Restaurar** no destino e confira o resumo antes de substituir o histórico. Exporte a sessão atual primeiro. A exclusão local exige confirmação. Não compartilhe backups ou redações no repositório.

Se a gravação for suspensa, exporte as alterações antes de fechar a aba. Se outra aba foi usada, compare as cópias antes de substituir qualquer versão. Uma mudança futura no gerador ou gabarito precisa de migração testada. Conserve uma cópia da versão usada para estudar.

## Desenvolvimento e testes

```sh
npm test
npm run build
node scripts/coverage.mjs --check
node scripts/inventory.mjs --check
node scripts/essayInventory.mjs --check
node scripts/audit07.mjs --full --check
node scripts/audit08.mjs --check
node scripts/audit09.mjs --check
node scripts/audit091.mjs --check
node scripts/audit092.mjs --check
node scripts/examples092.mjs --check
node scripts/audit093.mjs --check
npm run rehearsal
```

Para atualizar o inventário depois de mudar as aulas, use `npm run coverage`. Edite as fontes. O catálogo compilado e o HTML serão substituídos ao gerar a próxima versão.

Para os testes adicionais de interface, use Python com Playwright e Chromium. O executável pode ser indicado pela variável de ambiente `CHROMIUM_PATH`. O navegador de teste trabalha em contexto temporário com dados sintéticos. Os comandos abaixo verificam o HTML gerado. Acrescente o argumento `servidor` a cada comando para testar com `npm start` em execução.

```sh
python tests/visual093.py
python tests/labs093.py
python tests/quadros093.py
python tests/navegacao.py
python tests/acessibilidade.py
python tests/aprofundamento.py
python tests/autonomia.py
python tests/provas06.py
```

Para repetir a auditoria complementar, indique em `AXE_PATH` o caminho de uma cópia local confiável do arquivo `axe.min.js` do axe-core 4.14.1. Em seguida execute `python tests/axe.py` e `python tests/visual.py`. A biblioteca de testes não integra o HTML do estudante.

Com `AXE_PATH` definido, execute também `python tests/experiencia07.py`, `python tests/escrita07.py`, `python tests/estudo07.py` e `python tests/reservas08.py`. Para tempos e restauração do texto longo, mantenha o servidor ativo e execute `python tests/desempenho07.py`.

Rode também `python tests/reverso09.py`, `python tests/simulados09.py` e `python tests/tribunais09.py` com axe habilitado. Acrescente `python tests/feedback091.py`, `python tests/skills091.py`, `python tests/tribunais091.py` e `python tests/stats091.py`. Repita os dezoito roteiros com o argumento `servidor` e `npm start` em outra sessão. Os detalhes de restauração e conferência estão em [operações](docs/OPERATIONS.md) e [migração de dados](docs/DATA_MIGRATION.md).

Consulte [o registro da versão](docs/EXECUCAO_091.md) e [o roteiro de acessibilidade](docs/ACESSIBILIDADE.md) antes de ampliar as atividades. Mantenha a versão do gerador, o vínculo às fontes e os IDs das tentativas antigas. Teste a leitura dos backups ao modificar o esquema.

| Área do projeto | Responsabilidade |
| --- | --- |
| `src/plan.js` e `src/focus.js` | Foco, mapeamento e planejamento local |
| `src/corpus.js` e `src/additional.js` | Fontes, provas e limites por cargo |
| `src/reserves.js`, `src/forms.js` e `src/memory.js` | Provas de passagem adicionais e cartões |
| `src/app.js` e folhas de estilo | Fluxo de estudo, telas e preferências |
| `src/support.js` e `src/guides.js` | Leitura, soletração, orientação inicial e aquecimento |
| `src/numbers.js` | Quadro de valor posicional e reta numérica |
| `content/` e `scripts/compile.mjs` | Aulas, estudos de caso e validação das fontes editoriais |
| `src/expansion.js` e `src/progress.js` | Operações de treino, avaliação e histórico compacto |
| `src/engine.js` | Progressão, correção, retomada, revisão e regras do piloto |
| `src/math.js`, `src/portuguese.js` e `src/reading.js` | Conteúdo principal e geradores objetivos |
| `src/writing.js` | Oficina de escrita |
| `assets/` e `src/icons.js` | Fontes DM Sans, ícones Lucide e licenças correspondentes |
| `scripts/` e `tests/` | Geração, execução local e verificação |

## Reversão e publicação manual

Exporte uma cópia em **Preferências → Dados locais** e mantenha o HTML usado para gerá-la. Para reverter, restaure os dois em perfil separado. Confira o [guia de migração](docs/DATA_MIGRATION.md) antes de substituir dados.

Após homologação e autorização, gere o HTML com `npm run build`, confira o SHA-256 e teste o arquivo offline. Para um site estático, prepare uma pasta de publicação vazia e copie somente o HTML validado como `index.html`. Confira projeto, diretório público, domínio, versão anterior e rota de prévia. Publique manualmente nesse destino, valide uma tentativa sintética e mantenha o artefato anterior para reversão. Não envie a raiz do repositório nem backups. Esta PR não altera hospedagem.
