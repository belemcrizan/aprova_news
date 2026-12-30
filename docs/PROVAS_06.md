# Provas de passagem · 0.6.0

## Como fazer a prova

1. Em **Meu objetivo**, confira a escolaridade e o formato. Em **Matérias**, abra uma aula liberada. Na trilha guiada é necessário abrir a aula e cumprir os pré-requisitos. O estudo livre e o foco no edital permitem acesso direto e mantêm as pendências dos módulos pulados.
2. Selecione **Fazer a prova**. Confira o caderno, a distribuição e a quantidade que precisa acertar. Você pode pular uma questão, marcar para rever, usar o rascunho ou pausar. A correção aparece após a entrega.
3. No resultado, abra a correção de uma questão. Compare o que marcou com a resposta e a justificativa. Use **Rever parte**, quando disponível, para voltar à explicação. Em **Minha evolução**, consulte a nota de domínio. Treinos, cartões, diagnósticos e simulados não aprovam o módulo.
4. Depois da primeira entrega, a próxima tentativa usa B. Depois de A e B, a plataforma anuncia a passagem ao banco clássico, que pode reutilizar situações. Não há limite de tempo nem número máximo de tentativas. O descarte sem entrega elimina as respostas e pode repetir o caderno abandonado. Para continuar do ponto em que parou, escolha **Retomar**.

## Critérios

| Escolaridade | Questões de L1 até L7, em ordem | Total | Corte global |
| --- | --- | ---: | ---: |
| Fundamental incompleto ou completo | 8, 8, 4, 0, 0, 0, 0 | 20 | 16 |
| Médio ou técnico | 5, 7, 10, 6, 2, 0, 0 | 30 | 24 |
| Superior | 5, 5, 5, 5, 4, 4, 2 | 30 | 24 |

A comparação é inteira, `5 × acertos ≥ 4 × válidas`. Erro ou branco vale zero. Com 29 itens válidos, 23 acertos são insuficientes. Uma anulação retira o item do denominador. Exige-se o mínimo de 15 válidos, além das verificações da composição e dos critérios da versão. A anulação de todos os itens de um nível obrigatório impede a decisão nas reservas AP6. Em **Numeração**, na prova de 30, pelo menos 4 dos 5 itens críticos de valor posicional precisam estar corretos. Assim, mesmo 24 acertos podem exigir nova tentativa. A regra crítica não é aplicada artificialmente à prova de 20.

As cinco oficinas de escrita mantêm a rubrica local de 80/100 e a resolução dos alertas de revisão. A análise textual é uma orientação automatizada sujeita a erros. Nenhum simulado substitui a escrita.

## Como interpretar o tamanho do banco

| Conjunto | Módulos | Cadernos | Capacidade de tarefas por par | Total de tarefas |
| --- | ---: | ---: | ---: | ---: |
| Acentuação e Proporcionalidade, AP5 | 2 | 4 | 84 | 168 |
| Cinco módulos iniciais de [linguagens](PROVAS_LINGUAGENS.md), AP6 | 5 | 10 | 84 | 420 |
| Numeração, Operações, Divisibilidade e Frações, AP6 | 4 | 8 | 84 | 336 |
| [Situações compostas](../content/provas), AP6 | 348 | 696 | 84 | 29.232 |
| **Total** | **359** | **718** | **84** | **30.156** |

As reservas dos 357 módulos adicionados representam 714 cadernos. Cada um comporta 42 tarefas, distribuídas em 8, 8, 10, 6, 4, 4 e 2. Esses números são os máximos de cada nível entre as três matrizes. Em uma tentativa, o perfil seleciona 20 ou 30. O formato com quatro alternativas, o de cinco e o de julgamento aproveitam os mesmos itens e nunca multiplicam a contagem.

Nos 348 módulos compostos, há **3.480 situações de base**. Cada caderno tem cinco, uma por parte da aula. As colunas A e B têm situações diferentes entre si e separadas dos exemplos de treino. Em cada caderno, a pessoa volta aos mesmos cinco casos em tarefas de identificação, relação em ordem, julgamento, correção e reconstrução. Esse desenho permite relacionar as respostas dentro de uma prova e reduz a variedade de contextos. As 30.156 tarefas incluem essas recombinações. A contagem de tarefas ou de assinaturas distintas não mede independência estatística, número de casos únicos, equivalência entre formas ou dificuldade observada.

## Autoria, revisão e histórico

- [Registro compartilhado](../src/reserves.js) conecta as mesmas reservas no aplicativo e nos testes. Em [situações](../content/provas), cada linha usa `ID|A1|B1|A2|B2|A3|B3|A4|B4|A5|B5`. As posições apontam para as respostas das cinco partes do material. O sufixo opcional `~` separa a resolução específica do caso, inclusive nos cálculos. O [compilador](../scripts/evidence.mjs) valida número de colunas, módulo, cobertura e colisões de texto.
- O [montador](../src/evidence.js) alterna tarefas diretas e inversas. Em sequências de duas a cinco respostas, as alternativas não repetem um rótulo dentro da mesma sequência. Cada resposta por posição aparece em pelo menos duas opções. As alternativas incorretas orientam a primeira posição divergente. As tarefas de julgamento trabalham propostas que podem estar certas ou erradas. Os exercícios seguem os formatos de estudo já escolhidos pelo usuário.
- Nas partes com título numérico, a camada de [leitura](../src/sectionNames.js) apresenta a habilidade e a conta por extenso. Os identificadores de origem e os valores usados nas provas são preservados. Nas questões com cálculo, um mesmo resultado numérico pode decorrer de operações diferentes. Confira a resolução da própria questão antes de usar o exemplo da aula.
- Os [critérios AP5](ASSESSMENT_SPEC.md) permanecem válidos. Mudar de escolaridade, banca ou modo não reinicia o uso de cadernos. Uma prova em curso mantém a matriz inicial. A [restauração](DATA_MIGRATION.md) verifica a ordem e reconstitui os itens antes de recalcular o resultado. Como o aplicativo é local, os gabaritos estão no pacote. Esta é uma avaliação de estudo pessoal.
- O [inventário](INVENTARIO_06.csv) relaciona módulo, disciplina, partes revisadas, exemplos, origem, tarefas e campos analisados. O [mapa curricular](SUBTOPICOS.csv) detalha os aprofundamentos. O inventário automático não valida sozinho a semântica das alternativas. Há revisão humana pendente em todos os eixos.

## Validação reproduzível

Execute `npm test`, `npm run build`, `npm run rehearsal`, `node scripts/coverage.mjs --check` e `node scripts/inventory.mjs --check`. Após alterar o conteúdo, regenere os dois inventários com `npm run coverage` antes de conferir o diff.

- [reserves.test.js](../tests/reserves.test.js) percorre os 359 módulos em cinco escolaridades, três formatos e duas reservas. Compara uma tentativa um acerto abaixo do corte com outra no corte e confere restauração com perfil rotativo por módulo. Testa alterações inválidas de IDs e a exigência adicional de Numeração.
- [evidence.test.js](../tests/evidence.test.js) verifica separação de situações, alternativas e vínculos de revisão, além de recalcular Numeração. [calculationForms.test.js](../tests/calculationForms.test.js) confere os outros 252 resultados dos três bancos iniciais de cálculo.
- [provas06.py](../tests/provas06.py) exercita os dez simulados, a retomada e o avanço com 23 e 24 acertos. [navegacao.py](../tests/navegacao.py) verifica a continuidade do banco clássico após os dois cadernos.
- Os [seis recortes adicionais](RECORTES_06.md) incluem questões criadas para estudo. A revisão pedagógica externa, a experimentação com estudantes e a calibração empírica por banca seguem pendentes.
