# Cobertura editorial do Aprova Concursos

A versão local reúne **364 módulos com aula** entre 364 módulos do catálogo. Há 1811 exemplos resolvidos nas aulas, 359 módulos com atividade objetiva e 5 com proposta discursiva. Restam **0 módulos somente com ementa**.

Há **594 aprofundamentos** com **1188 exemplos adicionais**. O total com as seções principais é **2999 exemplos**. Os 1000 itens do simulado têm enunciados próprios. Mudar a ordem ou o formato em uma das [32 bancas](BANCAS.md) não aumenta a contagem. Consulte [o mapa por subtópico](SUBTOPICOS.csv) e [os critérios de revisão](REVISAO.md).

Os 3008 cartões incluem 2984 exemplos reaproveitados. O simulado combina 690 itens do aprofundamento, 220 questões documentais, 30 casos da 0.9.1 e 60 da 0.9.2. Veja o [inventário dos bancos ativos](../reports/coverage092.json). Os 30156 itens de reserva para [passagem](PROVAS_06.md) dos 359 módulos objetivos ficam fora do simulado. Cada módulo tem duas formas montadas conforme a escolaridade. Em 346 módulos, cada forma inclui dois casos inéditos de aplicação e interpretação. Outras tarefas ainda compartilham cinco situações por caderno. Esse volume conta perguntas montáveis, não situações independentes ou equivalência de dificuldade.

Há 10 recortes de concursos com 46 referências e 70 exigências catalogadas. Todos têm banco documental de treino. Os recortes representam partes dos programas e aguardam revisão externa.

## Distribuição editorial do simulado

| Nível | Demanda planejada | Itens |
| --- | --- | ---: |
| L1 | Fundacional | 57 |
| L2 | Básico | 144 |
| L3 | Intermediário | 285 |
| L4 | Avançado | 283 |
| L5 | Difícil | 125 |
| L6 | Especialista | 64 |
| L7 | Extremo | 42 |

O inventário acompanha os 10 eixos e as 60 disciplinas da [matriz curricular](../data/MASTER_CURRICULUM_CONCURSOS_BRASIL.md), versão 1.0.0. Seus 594 registros de subtópicos descrevem o programa. Um registro pode reunir várias habilidades. Os números abaixo indicam o que foi localizado nos arquivos do projeto. A cobertura pedagógica de cada subtópico permanece por verificar.

O banco clássico inclui 350 aulas em estado de piloto com 350 casos de aplicação reservados à prova. O [CSV por módulo](COBERTURA.csv) indica os arquivos de autoria e os registros curriculares associados ao módulo. O [registro de execução](EXECUCAO.md) explicita as pendências. As recombinações dos casos não contam como novas questões editoriais independentes.

## Como usar o inventário

- **Aula** exige objetivo e pelo menos uma seção com título e explicação. A coluna de exemplos conta seções que contêm um problema e sua solução. O texto-modelo da oficina fica fora dessa contagem.
- **Objetiva** indica que o gerador produziu dois itens por nível em 7 níveis e o motor aceitou a estrutura das alternativas no formato de cinco opções. As formas de passagem reservadas são contadas à parte. A amostra não certifica o gabarito ou a dificuldade.
- **Discursiva** indica uma proposta vinculada à aula, com enunciado e rubrica. A correção automática é estimativa e requer revisão de conteúdo.
- **Ementa** identifica módulos sem aula no registro da interface. O traço na atividade indica ausência de atividade disponível. Os números de subtópicos vêm do catálogo, inclusive quando há somente ementa.
- A disponibilidade se refere ao código-fonte local. A trilha guiada sugere uma sequência e permite estudar fora de ordem. O reverso sinaliza quando falta um par próprio. Este inventário não consulta dados de estudo, resultados individuais ou editais externos.

## Resumo por eixo

| Eixo | Módulos | Subtópicos | Com aula | Exemplos | Objetiva | Discursiva | Só ementa |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| I — Linguagens e comunicação | 48 | 136 | 48 | 226 | 43 | 5 | 0 |
| II — Matemática, lógica e análise quantitativa | 50 | 84 | 50 | 255 | 50 | 0 | 0 |
| III — Ciências naturais e conhecimentos escolares | 39 | 59 | 39 | 195 | 39 | 0 | 0 |
| IV — Ciências humanas e realidade brasileira | 44 | 56 | 44 | 220 | 44 | 0 | 0 |
| V — Informática e transformação digital | 27 | 37 | 27 | 135 | 27 | 0 | 0 |
| VI — Direito e fundamentos jurídicos | 64 | 98 | 64 | 320 | 64 | 0 | 0 |
| VII — Administração, gestão e atendimento | 37 | 42 | 37 | 185 | 37 | 0 | 0 |
| VIII — Economia, contabilidade, orçamento e controle | 29 | 40 | 29 | 145 | 29 | 0 | 0 |
| IX — Ética, integridade e políticas públicas | 14 | 22 | 14 | 70 | 14 | 0 | 0 |
| X — Segurança pública e núcleo policial transversal | 12 | 20 | 12 | 60 | 12 | 0 | 0 |
| **Total** | 364 | 594 | 364 | 1811 | 359 | 5 | 0 |

## Materiais disponíveis para revisão

| Módulo | Aula | Arquivo-fonte | Seções | Exemplos | Atividade |
| --- | --- | --- | ---: | ---: | --- |
| D01.M01 | Alfabetização e escrita inicial | [portuguese.js](../src/portuguese.js) | 4 | 4 | Objetiva |
| D01.M02 | Fonética e fonologia | [portuguese.js](../src/portuguese.js) | 4 | 4 | Objetiva |
| D01.M03 | Ortografia | [portuguese.js](../src/portuguese.js) | 4 | 4 | Objetiva |
| D01.M04 | Acentuação | [linguagens.txt](../content/linguagens.txt) | 5 | 5 | Objetiva |
| D01.M05 | Estrutura das palavras | [linguagens.txt](../content/linguagens.txt) | 5 | 5 | Objetiva |
| D01.M06 | Classes nominais | [linguagens.txt](../content/linguagens.txt) | 5 | 5 | Objetiva |
| D01.M07 | Pronomes | [linguagens.txt](../content/linguagens.txt) | 5 | 5 | Objetiva |
| D01.M08 | Verbos | [linguagens.txt](../content/linguagens.txt) | 5 | 5 | Objetiva |
| D01.M09 | Classes invariáveis | [linguagens.txt](../content/linguagens.txt) | 5 | 5 | Objetiva |
| D01.M10 | Sintaxe simples | [linguagens.txt](../content/linguagens.txt) | 5 | 5 | Objetiva |
| D01.M11 | Sintaxe composta | [linguagens.txt](../content/linguagens.txt) | 5 | 5 | Objetiva |
| D01.M12 | Concordância | [linguagens.txt](../content/linguagens.txt) | 5 | 5 | Objetiva |
| D01.M13 | Regência e crase | [linguagens.txt](../content/linguagens.txt) | 5 | 5 | Objetiva |
| D01.M14 | Pontuação | [linguagens.txt](../content/linguagens.txt) | 5 | 5 | Objetiva |
| D01.M15 | Semântica e reescrita | [linguagens.txt](../content/linguagens.txt) | 5 | 5 | Objetiva |
| D02.M01 | Leitura funcional | [reading.js](../src/reading.js) | 4 | 4 | Objetiva |
| D02.M02 | Estrutura e finalidade | [reading.js](../src/reading.js) | 5 | 5 | Objetiva |
| D02.M03 | Gêneros e multimodalidade | [linguagens.txt](../content/linguagens.txt) | 5 | 5 | Objetiva |
| D02.M04 | Coesão | [linguagens.txt](../content/linguagens.txt) | 5 | 5 | Objetiva |
| D02.M05 | Coerência | [linguagens.txt](../content/linguagens.txt) | 5 | 5 | Objetiva |
| D02.M06 | Inferência e pragmática | [linguagens.txt](../content/linguagens.txt) | 5 | 5 | Objetiva |
| D02.M07 | Argumentação | [linguagens.txt](../content/linguagens.txt) | 5 | 5 | Objetiva |
| D02.M08 | Estilo e comunicação | [linguagens.txt](../content/linguagens.txt) | 5 | 5 | Objetiva |
| D03.M01 | Teoria literária | [linguagens.txt](../content/linguagens.txt) | 5 | 5 | Objetiva |
| D03.M02 | Portugal | [linguagens.txt](../content/linguagens.txt) | 5 | 5 | Objetiva |
| D03.M03 | Brasil colonial e imperial | [linguagens.txt](../content/linguagens.txt) | 5 | 5 | Objetiva |
| D03.M04 | Brasil republicano | [linguagens.txt](../content/linguagens.txt) | 5 | 5 | Objetiva |
| D03.M05 | Leitura crítica | [linguagens.txt](../content/linguagens.txt) | 5 | 5 | Objetiva |
| D04.M01 | Fundamentos | [linguagens.txt](../content/linguagens.txt) | 5 | 5 | Objetiva |
| D04.M02 | Padrão ofício | [linguagens.txt](../content/linguagens.txt) | 5 | 5 | Objetiva |
| D04.M03 | Tratamento | [linguagens.txt](../content/linguagens.txt) | 5 | 5 | Objetiva |
| D04.M04 | Expedientes administrativos | [linguagens.txt](../content/linguagens.txt) | 5 | 5 | Objetiva |
| D04.M05 | Comunicação digital e técnica normativa | [linguagens.txt](../content/linguagens.txt) | 5 | 5 | Objetiva |
| D05.M01 | Planejamento | [writing.js](../src/writing.js) | 3 | 3 | Discursiva |
| D05.M02 | Dissertação | [writing.js](../src/writing.js) | 3 | 3 | Discursiva |
| D05.M03 | Texto expositivo e resposta curta | [writing.js](../src/writing.js) | 3 | 3 | Discursiva |
| D05.M04 | Estudo de caso | [writing.js](../src/writing.js) | 3 | 3 | Discursiva |
| D05.M05 | Revisão e critérios | [writing.js](../src/writing.js) | 3 | 3 | Discursiva |
| D06.M01 | Base lexical | [linguagens.txt](../content/linguagens.txt) | 5 | 5 | Objetiva |
| D06.M02 | Gramática nominal | [linguagens.txt](../content/linguagens.txt) | 5 | 5 | Objetiva |
| D06.M03 | Verbos | [linguagens.txt](../content/linguagens.txt) | 5 | 5 | Objetiva |
| D06.M04 | Conectores | [linguagens.txt](../content/linguagens.txt) | 5 | 5 | Objetiva |
| D06.M05 | Leitura instrumental | [linguagens.txt](../content/linguagens.txt) | 5 | 5 | Objetiva |
| D07.M01 | Vocabulário | [linguagens.txt](../content/linguagens.txt) | 5 | 5 | Objetiva |
| D07.M02 | Morfologia nominal | [linguagens.txt](../content/linguagens.txt) | 5 | 5 | Objetiva |
| D07.M03 | Verbos | [linguagens.txt](../content/linguagens.txt) | 5 | 5 | Objetiva |
| D07.M04 | Sintaxe e ortografia | [linguagens.txt](../content/linguagens.txt) | 5 | 5 | Objetiva |
| D07.M05 | Leitura instrumental | [linguagens.txt](../content/linguagens.txt) | 5 | 5 | Objetiva |
| D08.M01 | Numeração | [math.js](../src/math.js) | 6 | 6 | Objetiva |
| D08.M02 | Operações | [math.js](../src/math.js) | 6 | 6 | Objetiva |
| D08.M03 | Divisibilidade | [math.js](../src/math.js) | 6 | 6 | Objetiva |
| D08.M04 | Frações e decimais | [math.js](../src/math.js) | 7 | 7 | Objetiva |
| D08.M05 | Potências e raízes | [exatas.txt](../content/exatas.txt) | 5 | 5 | Objetiva |
| D08.M06 | Grandezas e dinheiro | [exatas.txt](../content/exatas.txt) | 5 | 5 | Objetiva |
| D08.M07 | Proporcionalidade | [exatas.txt](../content/exatas.txt) | 5 | 5 | Objetiva |
| D08.M08 | Geometria elementar | [exatas.txt](../content/exatas.txt) | 5 | 5 | Objetiva |
| D09.M01 | Conjuntos numéricos e álgebra | [exatas.txt](../content/exatas.txt) | 5 | 5 | Objetiva |
| D09.M02 | Equações e inequações | [exatas.txt](../content/exatas.txt) | 5 | 5 | Objetiva |
| D09.M03 | Funções | [exatas.txt](../content/exatas.txt) | 5 | 5 | Objetiva |
| D09.M04 | Sequências | [exatas.txt](../content/exatas.txt) | 5 | 5 | Objetiva |
| D09.M05 | Geometria plana | [exatas.txt](../content/exatas.txt) | 5 | 5 | Objetiva |
| D09.M06 | Trigonometria e analítica | [exatas.txt](../content/exatas.txt) | 5 | 5 | Objetiva |
| D09.M07 | Geometria espacial | [exatas.txt](../content/exatas.txt) | 5 | 5 | Objetiva |
| D09.M08 | Matrizes e sistemas | [exatas.txt](../content/exatas.txt) | 5 | 5 | Objetiva |
| D09.M09 | Extensão de edital | [exatas.txt](../content/exatas.txt) | 5 | 5 | Objetiva |
| D10.M01 | Conjuntos | [exatas.txt](../content/exatas.txt) | 5 | 5 | Objetiva |
| D10.M02 | Proposições | [exatas.txt](../content/exatas.txt) | 5 | 5 | Objetiva |
| D10.M03 | Equivalências | [exatas.txt](../content/exatas.txt) | 5 | 5 | Objetiva |
| D10.M04 | Predicados e argumentos | [exatas.txt](../content/exatas.txt) | 5 | 5 | Objetiva |
| D10.M05 | Problemas | [exatas.txt](../content/exatas.txt) | 5 | 5 | Objetiva |
| D11.M01 | Padrões | [exatas.txt](../content/exatas.txt) | 5 | 5 | Objetiva |
| D11.M02 | Relações | [exatas.txt](../content/exatas.txt) | 5 | 5 | Objetiva |
| D11.M03 | Visualização | [exatas.txt](../content/exatas.txt) | 5 | 5 | Objetiva |
| D11.M04 | Raciocínio crítico | [exatas.txt](../content/exatas.txt) | 5 | 5 | Objetiva |
| D12.M01 | Capital e taxas | [exatas.txt](../content/exatas.txt) | 5 | 5 | Objetiva |
| D12.M02 | Capitalização | [exatas.txt](../content/exatas.txt) | 5 | 5 | Objetiva |
| D12.M03 | Descontos | [exatas.txt](../content/exatas.txt) | 5 | 5 | Objetiva |
| D12.M04 | Séries e amortização | [exatas.txt](../content/exatas.txt) | 5 | 5 | Objetiva |
| D12.M05 | Decisão financeira | [exatas.txt](../content/exatas.txt) | 5 | 5 | Objetiva |
| D13.M01 | Contagem | [exatas.txt](../content/exatas.txt) | 5 | 5 | Objetiva |
| D13.M02 | Eventos | [exatas.txt](../content/exatas.txt) | 5 | 5 | Objetiva |
| D13.M03 | Condicional | [exatas.txt](../content/exatas.txt) | 5 | 5 | Objetiva |
| D13.M04 | Variáveis aleatórias | [exatas.txt](../content/exatas.txt) | 5 | 5 | Objetiva |
| D14.M01 | Dados e amostras | [exatas.txt](../content/exatas.txt) | 5 | 5 | Objetiva |
| D14.M02 | Visualização | [exatas.txt](../content/exatas.txt) | 5 | 5 | Objetiva |
| D14.M03 | Centralidade | [exatas.txt](../content/exatas.txt) | 5 | 5 | Objetiva |
| D14.M04 | Dispersão e posição | [exatas.txt](../content/exatas.txt) | 5 | 5 | Objetiva |
| D14.M05 | Associação | [exatas.txt](../content/exatas.txt) | 5 | 5 | Objetiva |
| D15.M01 | Amostragem | [exatas.txt](../content/exatas.txt) | 5 | 5 | Objetiva |
| D15.M02 | Distribuições amostrais | [exatas.txt](../content/exatas.txt) | 5 | 5 | Objetiva |
| D15.M03 | Estimação | [exatas.txt](../content/exatas.txt) | 5 | 5 | Objetiva |
| D15.M04 | Testes | [exatas.txt](../content/exatas.txt) | 5 | 5 | Objetiva |
| D15.M05 | Modelos | [exatas.txt](../content/exatas.txt) | 5 | 5 | Objetiva |
| D15.M06 | Extensões inferenciais de edital | [exatas.txt](../content/exatas.txt) | 5 | 5 | Objetiva |
| D16.M01 | Leitura | [exatas.txt](../content/exatas.txt) | 5 | 5 | Objetiva |
| D16.M02 | Comparação | [exatas.txt](../content/exatas.txt) | 5 | 5 | Objetiva |
| D16.M03 | Qualidade | [exatas.txt](../content/exatas.txt) | 5 | 5 | Objetiva |
| D16.M04 | Análise aplicada | [exatas.txt](../content/exatas.txt) | 5 | 5 | Objetiva |
| D17.M01 | Método científico | [exatas.txt](../content/exatas.txt) | 5 | 5 | Objetiva |
| D17.M02 | Matéria e energia | [exatas.txt](../content/exatas.txt) | 5 | 5 | Objetiva |
| D17.M03 | Terra | [exatas.txt](../content/exatas.txt) | 5 | 5 | Objetiva |
| D17.M04 | Astronomia | [exatas.txt](../content/exatas.txt) | 5 | 5 | Objetiva |
| D17.M05 | Vida e sociedade | [exatas.txt](../content/exatas.txt) | 5 | 5 | Objetiva |
| D18.M01 | Medição e vetores | [exatas.txt](../content/exatas.txt) | 5 | 5 | Objetiva |
| D18.M02 | Cinemática | [exatas.txt](../content/exatas.txt) | 5 | 5 | Objetiva |
| D18.M03 | Dinâmica e energia | [exatas.txt](../content/exatas.txt) | 5 | 5 | Objetiva |
| D18.M04 | Estática e gravitação | [exatas.txt](../content/exatas.txt) | 5 | 5 | Objetiva |
| D18.M05 | Fluidos | [exatas.txt](../content/exatas.txt) | 5 | 5 | Objetiva |
| D18.M06 | Termologia | [exatas.txt](../content/exatas.txt) | 5 | 5 | Objetiva |
| D18.M07 | Ondas e óptica | [exatas.txt](../content/exatas.txt) | 5 | 5 | Objetiva |
| D18.M08 | Eletricidade e magnetismo | [exatas.txt](../content/exatas.txt) | 5 | 5 | Objetiva |
| D18.M09 | Física moderna | [exatas.txt](../content/exatas.txt) | 5 | 5 | Objetiva |
| D19.M01 | Matéria | [exatas.txt](../content/exatas.txt) | 5 | 5 | Objetiva |
| D19.M02 | Estrutura atômica | [exatas.txt](../content/exatas.txt) | 5 | 5 | Objetiva |
| D19.M03 | Ligações | [exatas.txt](../content/exatas.txt) | 5 | 5 | Objetiva |
| D19.M04 | Reações | [exatas.txt](../content/exatas.txt) | 5 | 5 | Objetiva |
| D19.M05 | Soluções e equilíbrio | [exatas.txt](../content/exatas.txt) | 5 | 5 | Objetiva |
| D19.M06 | Inorgânica e eletroquímica | [exatas.txt](../content/exatas.txt) | 5 | 5 | Objetiva |
| D19.M07 | Orgânica | [exatas.txt](../content/exatas.txt) | 5 | 5 | Objetiva |
| D19.M08 | Aplicações ambientais | [exatas.txt](../content/exatas.txt) | 5 | 5 | Objetiva |
| D20.M01 | Citologia | [exatas.txt](../content/exatas.txt) | 5 | 5 | Objetiva |
| D20.M02 | Genética | [exatas.txt](../content/exatas.txt) | 5 | 5 | Objetiva |
| D20.M03 | Evolução | [exatas.txt](../content/exatas.txt) | 5 | 5 | Objetiva |
| D20.M04 | Diversidade | [exatas.txt](../content/exatas.txt) | 5 | 5 | Objetiva |
| D20.M05 | Fisiologia humana | [exatas.txt](../content/exatas.txt) | 5 | 5 | Objetiva |
| D20.M06 | Botânica e zoologia | [exatas.txt](../content/exatas.txt) | 5 | 5 | Objetiva |
| D21.M01 | Ecossistemas | [exatas.txt](../content/exatas.txt) | 5 | 5 | Objetiva |
| D21.M02 | Ciclos e biomas | [exatas.txt](../content/exatas.txt) | 5 | 5 | Objetiva |
| D21.M03 | Impactos | [exatas.txt](../content/exatas.txt) | 5 | 5 | Objetiva |
| D21.M04 | Conservação | [exatas.txt](../content/exatas.txt) | 5 | 5 | Objetiva |
| D21.M05 | Política ambiental | [exatas.txt](../content/exatas.txt) | 5 | 5 | Objetiva |
| D21.M06 | Energia e clima | [exatas.txt](../content/exatas.txt) | 5 | 5 | Objetiva |
| D22.M01 | Saúde coletiva | [exatas.txt](../content/exatas.txt) | 5 | 5 | Objetiva |
| D22.M02 | Higiene e prevenção | [exatas.txt](../content/exatas.txt) | 5 | 5 | Objetiva |
| D22.M03 | Qualidade de vida | [exatas.txt](../content/exatas.txt) | 5 | 5 | Objetiva |
| D22.M04 | SUS | [exatas.txt](../content/exatas.txt) | 5 | 5 | Objetiva |
| D22.M05 | Segurança ocupacional e acidentes | [exatas.txt](../content/exatas.txt) | 5 | 5 | Objetiva |
| D23.M01 | Antiguidade | [linguagens.txt](../content/linguagens.txt) | 5 | 5 | Objetiva |
| D23.M02 | Medievo | [linguagens.txt](../content/linguagens.txt) | 5 | 5 | Objetiva |
| D23.M03 | Modernidade | [linguagens.txt](../content/linguagens.txt) | 5 | 5 | Objetiva |
| D23.M04 | Revoluções | [linguagens.txt](../content/linguagens.txt) | 5 | 5 | Objetiva |
| D23.M05 | Século XX | [linguagens.txt](../content/linguagens.txt) | 5 | 5 | Objetiva |
| D23.M06 | Contemporaneidade | [linguagens.txt](../content/linguagens.txt) | 5 | 5 | Objetiva |
| D24.M01 | Povos originários e colonização | [linguagens.txt](../content/linguagens.txt) | 5 | 5 | Objetiva |
| D24.M02 | Independência e Império | [linguagens.txt](../content/linguagens.txt) | 5 | 5 | Objetiva |
| D24.M03 | República até 1930 | [linguagens.txt](../content/linguagens.txt) | 5 | 5 | Objetiva |
| D24.M04 | Era Vargas e 1946–1964 | [linguagens.txt](../content/linguagens.txt) | 5 | 5 | Objetiva |
| D24.M05 | Regime militar e redemocratização | [linguagens.txt](../content/linguagens.txt) | 5 | 5 | Objetiva |
| D24.M06 | Nova República | [linguagens.txt](../content/linguagens.txt) | 5 | 5 | Objetiva |
| D25.M01 | Cartografia | [linguagens.txt](../content/linguagens.txt) | 5 | 5 | Objetiva |
| D25.M02 | Geografia física | [linguagens.txt](../content/linguagens.txt) | 5 | 5 | Objetiva |
| D25.M03 | População | [linguagens.txt](../content/linguagens.txt) | 5 | 5 | Objetiva |
| D25.M04 | Economia espacial | [linguagens.txt](../content/linguagens.txt) | 5 | 5 | Objetiva |
| D25.M05 | Geopolítica | [linguagens.txt](../content/linguagens.txt) | 5 | 5 | Objetiva |
| D26.M01 | Território | [linguagens.txt](../content/linguagens.txt) | 5 | 5 | Objetiva |
| D26.M02 | Domínios naturais | [linguagens.txt](../content/linguagens.txt) | 5 | 5 | Objetiva |
| D26.M03 | População | [linguagens.txt](../content/linguagens.txt) | 5 | 5 | Objetiva |
| D26.M04 | Economia | [linguagens.txt](../content/linguagens.txt) | 5 | 5 | Objetiva |
| D26.M05 | Ambiente e planejamento | [linguagens.txt](../content/linguagens.txt) | 5 | 5 | Objetiva |
| D27.M01 | Identidade local | [linguagens.txt](../content/linguagens.txt) | 5 | 5 | Objetiva |
| D27.M02 | Território e cartografia | [linguagens.txt](../content/linguagens.txt) | 5 | 5 | Objetiva |
| D27.M03 | Economia e população | [linguagens.txt](../content/linguagens.txt) | 5 | 5 | Objetiva |
| D27.M04 | Instituições e serviços | [linguagens.txt](../content/linguagens.txt) | 5 | 5 | Objetiva |
| D27.M05 | Cultura e atualidades | [linguagens.txt](../content/linguagens.txt) | 5 | 5 | Objetiva |
| D28.M01 | Filosofia | [linguagens.txt](../content/linguagens.txt) | 5 | 5 | Objetiva |
| D28.M02 | Filosofia política | [linguagens.txt](../content/linguagens.txt) | 5 | 5 | Objetiva |
| D28.M03 | Sociologia | [linguagens.txt](../content/linguagens.txt) | 5 | 5 | Objetiva |
| D28.M04 | Transformações sociais | [linguagens.txt](../content/linguagens.txt) | 5 | 5 | Objetiva |
| D29.M01 | Política e instituições | [linguagens.txt](../content/linguagens.txt) | 5 | 5 | Objetiva |
| D29.M02 | Economia e sociedade | [linguagens.txt](../content/linguagens.txt) | 5 | 5 | Objetiva |
| D29.M03 | Ciência e tecnologia | [linguagens.txt](../content/linguagens.txt) | 5 | 5 | Objetiva |
| D29.M04 | Ambiente | [linguagens.txt](../content/linguagens.txt) | 5 | 5 | Objetiva |
| D29.M05 | Mundo e cultura | [linguagens.txt](../content/linguagens.txt) | 5 | 5 | Objetiva |
| D29.M06 | Cultura, artes e esportes | [linguagens.txt](../content/linguagens.txt) | 5 | 5 | Objetiva |
| D29.M07 | Literacia informacional | [linguagens.txt](../content/linguagens.txt) | 5 | 5 | Objetiva |
| D30.M01 | Cidadania | [direito.txt](../content/direito.txt) | 5 | 5 | Objetiva |
| D30.M02 | Igualdade | [direito.txt](../content/direito.txt) | 5 | 5 | Objetiva |
| D30.M03 | Grupos e direitos | [direito.txt](../content/direito.txt) | 5 | 5 | Objetiva |
| D30.M04 | Acessibilidade | [direito.txt](../content/direito.txt) | 5 | 5 | Objetiva |
| D30.M05 | Libras e comunicação acessível | [direito.txt](../content/direito.txt) | 5 | 5 | Objetiva |
| D30.M06 | Normas | [direito.txt](../content/direito.txt) | 5 | 5 | Objetiva |
| D31.M01 | Hardware | [linguagens.txt](../content/linguagens.txt) | 5 | 5 | Objetiva |
| D31.M02 | Dados e unidades | [linguagens.txt](../content/linguagens.txt) | 5 | 5 | Objetiva |
| D31.M03 | Software | [linguagens.txt](../content/linguagens.txt) | 5 | 5 | Objetiva |
| D31.M04 | Operação | [linguagens.txt](../content/linguagens.txt) | 5 | 5 | Objetiva |
| D32.M01 | Windows e Linux | [linguagens.txt](../content/linguagens.txt) | 5 | 5 | Objetiva |
| D32.M02 | Texto | [linguagens.txt](../content/linguagens.txt) | 5 | 5 | Objetiva |
| D32.M03 | Planilhas | [linguagens.txt](../content/linguagens.txt) | 5 | 5 | Objetiva |
| D32.M04 | Apresentação | [linguagens.txt](../content/linguagens.txt) | 5 | 5 | Objetiva |
| D32.M05 | Outros aplicativos | [linguagens.txt](../content/linguagens.txt) | 5 | 5 | Objetiva |
| D33.M01 | E-mail | [linguagens.txt](../content/linguagens.txt) | 5 | 5 | Objetiva |
| D33.M02 | Calendários e reuniões | [linguagens.txt](../content/linguagens.txt) | 5 | 5 | Objetiva |
| D33.M03 | Nuvem colaborativa | [linguagens.txt](../content/linguagens.txt) | 5 | 5 | Objetiva |
| D33.M04 | Fluxos digitais | [linguagens.txt](../content/linguagens.txt) | 5 | 5 | Objetiva |
| D34.M01 | Redes | [digital.txt](../content/digital.txt) | 5 | 5 | Objetiva |
| D34.M02 | Protocolos | [digital.txt](../content/digital.txt) | 5 | 5 | Objetiva |
| D34.M03 | Web | [digital.txt](../content/digital.txt) | 5 | 5 | Objetiva |
| D34.M04 | Nuvem | [digital.txt](../content/digital.txt) | 5 | 5 | Objetiva |
| D35.M01 | Princípios | [digital.txt](../content/digital.txt) | 5 | 5 | Objetiva |
| D35.M02 | Ameaças | [digital.txt](../content/digital.txt) | 5 | 5 | Objetiva |
| D35.M03 | Proteção | [digital.txt](../content/digital.txt) | 5 | 5 | Objetiva |
| D35.M04 | Continuidade | [digital.txt](../content/digital.txt) | 5 | 5 | Objetiva |
| D35.M05 | Privacidade | [digital.txt](../content/digital.txt) | 5 | 5 | Objetiva |
| D36.M01 | Dados | [digital.txt](../content/digital.txt) | 5 | 5 | Objetiva |
| D36.M02 | Análise | [digital.txt](../content/digital.txt) | 5 | 5 | Objetiva |
| D36.M03 | IA | [digital.txt](../content/digital.txt) | 5 | 5 | Objetiva |
| D36.M04 | Governo digital | [digital.txt](../content/digital.txt) | 5 | 5 | Objetiva |
| D36.M05 | Lógica computacional e governança | [digital.txt](../content/digital.txt) | 5 | 5 | Objetiva |
| D37.M01 | Teoria constitucional | [direito.txt](../content/direito.txt) | 5 | 5 | Objetiva |
| D37.M02 | Fundamentos | [direito.txt](../content/direito.txt) | 5 | 5 | Objetiva |
| D37.M03 | Direitos fundamentais | [direito.txt](../content/direito.txt) | 5 | 5 | Objetiva |
| D37.M04 | Direitos sociais e políticos | [direito.txt](../content/direito.txt) | 5 | 5 | Objetiva |
| D37.M05 | Federação | [direito.txt](../content/direito.txt) | 5 | 5 | Objetiva |
| D37.M06 | Administração | [direito.txt](../content/direito.txt) | 5 | 5 | Objetiva |
| D37.M07 | Legislativo | [direito.txt](../content/direito.txt) | 5 | 5 | Objetiva |
| D37.M08 | Executivo | [direito.txt](../content/direito.txt) | 5 | 5 | Objetiva |
| D37.M09 | Judiciário e justiça | [direito.txt](../content/direito.txt) | 5 | 5 | Objetiva |
| D37.M10 | Defesa e segurança | [direito.txt](../content/direito.txt) | 5 | 5 | Objetiva |
| D37.M11 | Ordens econômica e social | [direito.txt](../content/direito.txt) | 5 | 5 | Objetiva |
| D37.M12 | Controle constitucional | [direito.txt](../content/direito.txt) | 5 | 5 | Objetiva |
| D38.M01 | Regime jurídico | [direito.txt](../content/direito.txt) | 5 | 5 | Objetiva |
| D38.M02 | Organização | [direito.txt](../content/direito.txt) | 5 | 5 | Objetiva |
| D38.M03 | Atos | [direito.txt](../content/direito.txt) | 5 | 5 | Objetiva |
| D38.M04 | Poderes | [direito.txt](../content/direito.txt) | 5 | 5 | Objetiva |
| D38.M05 | Agentes | [direito.txt](../content/direito.txt) | 5 | 5 | Objetiva |
| D38.M06 | Processo administrativo | [direito.txt](../content/direito.txt) | 5 | 5 | Objetiva |
| D38.M07 | Responsabilidade estatal | [direito.txt](../content/direito.txt) | 5 | 5 | Objetiva |
| D38.M08 | Serviços públicos | [direito.txt](../content/direito.txt) | 5 | 5 | Objetiva |
| D38.M09 | Contratações | [direito.txt](../content/direito.txt) | 5 | 5 | Objetiva |
| D38.M10 | Controle e improbidade | [direito.txt](../content/direito.txt) | 5 | 5 | Objetiva |
| D38.M11 | Bens e intervenção | [direito.txt](../content/direito.txt) | 5 | 5 | Objetiva |
| D39.M01 | Princípios e lei | [direito.txt](../content/direito.txt) | 5 | 5 | Objetiva |
| D39.M02 | Teoria do crime | [direito.txt](../content/direito.txt) | 5 | 5 | Objetiva |
| D39.M03 | Ilicitude e culpabilidade | [direito.txt](../content/direito.txt) | 5 | 5 | Objetiva |
| D39.M04 | Concurso e consequências | [direito.txt](../content/direito.txt) | 5 | 5 | Objetiva |
| D39.M05 | Parte especial | [direito.txt](../content/direito.txt) | 5 | 5 | Objetiva |
| D39.M06 | Leis especiais | [direito.txt](../content/direito.txt) | 5 | 5 | Objetiva |
| D40.M01 | Fundamentos | [direito.txt](../content/direito.txt) | 5 | 5 | Objetiva |
| D40.M02 | Investigação | [direito.txt](../content/direito.txt) | 5 | 5 | Objetiva |
| D40.M03 | Ação penal | [direito.txt](../content/direito.txt) | 5 | 5 | Objetiva |
| D40.M04 | Jurisdição e atos | [direito.txt](../content/direito.txt) | 5 | 5 | Objetiva |
| D40.M05 | Provas | [direito.txt](../content/direito.txt) | 5 | 5 | Objetiva |
| D40.M06 | Cautelares e execução | [direito.txt](../content/direito.txt) | 5 | 5 | Objetiva |
| D41.M01 | Fundamentos | [direito.txt](../content/direito.txt) | 5 | 5 | Objetiva |
| D41.M02 | Sistema ONU | [direito.txt](../content/direito.txt) | 5 | 5 | Objetiva |
| D41.M03 | Sistema interamericano | [direito.txt](../content/direito.txt) | 5 | 5 | Objetiva |
| D41.M04 | Incorporação | [direito.txt](../content/direito.txt) | 5 | 5 | Objetiva |
| D41.M05 | Proteção de vulnerabilizados | [direito.txt](../content/direito.txt) | 5 | 5 | Objetiva |
| D41.M06 | Segurança e custódia | [direito.txt](../content/direito.txt) | 5 | 5 | Objetiva |
| D42.M01 | LINDB e pessoas | [direito.txt](../content/direito.txt) | 5 | 5 | Objetiva |
| D42.M02 | Bens e fatos | [direito.txt](../content/direito.txt) | 5 | 5 | Objetiva |
| D42.M03 | Obrigações | [direito.txt](../content/direito.txt) | 5 | 5 | Objetiva |
| D42.M04 | Direitos privados | [direito.txt](../content/direito.txt) | 5 | 5 | Objetiva |
| D42.M05 | Processo | [direito.txt](../content/direito.txt) | 5 | 5 | Objetiva |
| D42.M06 | Acesso à justiça | [direito.txt](../content/direito.txt) | 5 | 5 | Objetiva |
| D43.M01 | Relações laborais | [direito.txt](../content/direito.txt) | 5 | 5 | Objetiva |
| D43.M02 | Direitos | [direito.txt](../content/direito.txt) | 5 | 5 | Objetiva |
| D43.M03 | Processo trabalhista | [direito.txt](../content/direito.txt) | 5 | 5 | Objetiva |
| D43.M04 | Seguridade | [direito.txt](../content/direito.txt) | 5 | 5 | Objetiva |
| D43.M05 | Benefícios | [direito.txt](../content/direito.txt) | 5 | 5 | Objetiva |
| D44.M01 | Sistema tributário | [direito.txt](../content/direito.txt) | 5 | 5 | Objetiva |
| D44.M02 | Espécies | [direito.txt](../content/direito.txt) | 5 | 5 | Objetiva |
| D44.M03 | Obrigação | [direito.txt](../content/direito.txt) | 5 | 5 | Objetiva |
| D44.M04 | Crédito | [direito.txt](../content/direito.txt) | 5 | 5 | Objetiva |
| D44.M05 | Financeiro | [direito.txt](../content/direito.txt) | 5 | 5 | Objetiva |
| D45.M01 | Federal | [direito.txt](../content/direito.txt) | 5 | 5 | Objetiva |
| D45.M02 | Transparência e dados | [direito.txt](../content/direito.txt) | 5 | 5 | Objetiva |
| D45.M03 | Estados e DF | [direito.txt](../content/direito.txt) | 5 | 5 | Objetiva |
| D45.M04 | Municípios | [direito.txt](../content/direito.txt) | 5 | 5 | Objetiva |
| D45.M05 | Entidades e poderes | [direito.txt](../content/direito.txt) | 5 | 5 | Objetiva |
| D45.M06 | Direito eleitoral geral | [direito.txt](../content/direito.txt) | 5 | 5 | Objetiva |
| D45.M07 | Normas transversais | [direito.txt](../content/direito.txt) | 5 | 5 | Objetiva |
| D46.M01 | Fundamentos e teorias | [gestao.txt](../content/gestao.txt) | 5 | 5 | Objetiva |
| D46.M02 | PODC | [gestao.txt](../content/gestao.txt) | 5 | 5 | Objetiva |
| D46.M03 | Estrutura | [gestao.txt](../content/gestao.txt) | 5 | 5 | Objetiva |
| D46.M04 | Estratégia | [gestao.txt](../content/gestao.txt) | 5 | 5 | Objetiva |
| D46.M05 | Decisão | [gestao.txt](../content/gestao.txt) | 5 | 5 | Objetiva |
| D47.M01 | Modelos | [gestao.txt](../content/gestao.txt) | 5 | 5 | Objetiva |
| D47.M02 | Governança | [gestao.txt](../content/gestao.txt) | 5 | 5 | Objetiva |
| D47.M03 | Organização e serviço | [gestao.txt](../content/gestao.txt) | 5 | 5 | Objetiva |
| D47.M04 | Regulação | [gestao.txt](../content/gestao.txt) | 5 | 5 | Objetiva |
| D47.M05 | Gestão pública | [gestao.txt](../content/gestao.txt) | 5 | 5 | Objetiva |
| D48.M01 | Pessoas | [gestao.txt](../content/gestao.txt) | 5 | 5 | Objetiva |
| D48.M02 | Desempenho | [gestao.txt](../content/gestao.txt) | 5 | 5 | Objetiva |
| D48.M03 | Comportamento | [gestao.txt](../content/gestao.txt) | 5 | 5 | Objetiva |
| D48.M04 | Cultura e mudança | [gestao.txt](../content/gestao.txt) | 5 | 5 | Objetiva |
| D48.M05 | Ética e diversidade | [gestao.txt](../content/gestao.txt) | 5 | 5 | Objetiva |
| D49.M01 | Materiais | [gestao.txt](../content/gestao.txt) | 5 | 5 | Objetiva |
| D49.M02 | Estoques | [gestao.txt](../content/gestao.txt) | 5 | 5 | Objetiva |
| D49.M03 | Compras | [gestao.txt](../content/gestao.txt) | 5 | 5 | Objetiva |
| D49.M04 | Almoxarifado | [gestao.txt](../content/gestao.txt) | 5 | 5 | Objetiva |
| D49.M05 | Patrimônio | [gestao.txt](../content/gestao.txt) | 5 | 5 | Objetiva |
| D49.M06 | Logística | [gestao.txt](../content/gestao.txt) | 5 | 5 | Objetiva |
| D50.M01 | Fundamentos | [arquivo.txt](../content/arquivo.txt) | 5 | 5 | Objetiva |
| D50.M02 | Classificação | [arquivo.txt](../content/arquivo.txt) | 5 | 5 | Objetiva |
| D50.M03 | Protocolo | [arquivo.txt](../content/arquivo.txt) | 5 | 5 | Objetiva |
| D50.M04 | Avaliação | [arquivo.txt](../content/arquivo.txt) | 5 | 5 | Objetiva |
| D50.M05 | Preservação | [arquivo.txt](../content/arquivo.txt) | 5 | 5 | Objetiva |
| D50.M06 | Gestão eletrônica | [arquivo.txt](../content/arquivo.txt) | 5 | 5 | Objetiva |
| D51.M01 | Atendimento | [arquivo.txt](../content/arquivo.txt) | 5 | 5 | Objetiva |
| D51.M02 | Inclusão | [arquivo.txt](../content/arquivo.txt) | 5 | 5 | Objetiva |
| D51.M03 | Conflitos e qualidade | [arquivo.txt](../content/arquivo.txt) | 5 | 5 | Objetiva |
| D51.M04 | Rotinas | [arquivo.txt](../content/arquivo.txt) | 5 | 5 | Objetiva |
| D51.M05 | Usuários | [arquivo.txt](../content/arquivo.txt) | 5 | 5 | Objetiva |
| D52.M01 | Processos | [gestao.txt](../content/gestao.txt) | 5 | 5 | Objetiva |
| D52.M02 | Projetos | [gestao.txt](../content/gestao.txt) | 5 | 5 | Objetiva |
| D52.M03 | Ágil | [gestao.txt](../content/gestao.txt) | 5 | 5 | Objetiva |
| D52.M04 | Qualidade | [gestao.txt](../content/gestao.txt) | 5 | 5 | Objetiva |
| D52.M05 | Riscos | [gestao.txt](../content/gestao.txt) | 5 | 5 | Objetiva |
| D53.M01 | Microeconomia | [economia.txt](../content/economia.txt) | 5 | 5 | Objetiva |
| D53.M02 | Consumidor e firma | [economia.txt](../content/economia.txt) | 5 | 5 | Objetiva |
| D53.M03 | Mercados e falhas | [economia.txt](../content/economia.txt) | 5 | 5 | Objetiva |
| D53.M04 | Macroeconomia | [economia.txt](../content/economia.txt) | 5 | 5 | Objetiva |
| D53.M05 | Economia internacional | [economia.txt](../content/economia.txt) | 5 | 5 | Objetiva |
| D53.M06 | Economia brasileira | [economia.txt](../content/economia.txt) | 5 | 5 | Objetiva |
| D53.M07 | SFN e finanças | [economia.txt](../content/economia.txt) | 5 | 5 | Objetiva |
| D54.M01 | Fundamentos | [economia.txt](../content/economia.txt) | 5 | 5 | Objetiva |
| D54.M02 | Escrituração | [economia.txt](../content/economia.txt) | 5 | 5 | Objetiva |
| D54.M03 | Mensuração | [economia.txt](../content/economia.txt) | 5 | 5 | Objetiva |
| D54.M04 | Demonstrações | [economia.txt](../content/economia.txt) | 5 | 5 | Objetiva |
| D54.M05 | Operações contábeis | [economia.txt](../content/economia.txt) | 5 | 5 | Objetiva |
| D54.M06 | Análise | [economia.txt](../content/economia.txt) | 5 | 5 | Objetiva |
| D55.M01 | Fundamentos | [contas.txt](../content/contas.txt) | 5 | 5 | Objetiva |
| D55.M02 | PCASP | [contas.txt](../content/contas.txt) | 5 | 5 | Objetiva |
| D55.M03 | Patrimônio | [contas.txt](../content/contas.txt) | 5 | 5 | Objetiva |
| D55.M04 | Demonstrações | [contas.txt](../content/contas.txt) | 5 | 5 | Objetiva |
| D55.M05 | Relatórios e controles | [contas.txt](../content/contas.txt) | 5 | 5 | Objetiva |
| D56.M01 | Orçamento | [contas.txt](../content/contas.txt) | 5 | 5 | Objetiva |
| D56.M02 | Receita | [contas.txt](../content/contas.txt) | 5 | 5 | Objetiva |
| D56.M03 | Despesa | [contas.txt](../content/contas.txt) | 5 | 5 | Objetiva |
| D56.M04 | Créditos | [contas.txt](../content/contas.txt) | 5 | 5 | Objetiva |
| D56.M05 | Responsabilidade fiscal | [contas.txt](../content/contas.txt) | 5 | 5 | Objetiva |
| D56.M06 | Execução e avaliação | [contas.txt](../content/contas.txt) | 5 | 5 | Objetiva |
| D57.M01 | Controle | [contas.txt](../content/contas.txt) | 5 | 5 | Objetiva |
| D57.M02 | Auditoria | [contas.txt](../content/contas.txt) | 5 | 5 | Objetiva |
| D57.M03 | Planejamento | [contas.txt](../content/contas.txt) | 5 | 5 | Objetiva |
| D57.M04 | Evidências | [contas.txt](../content/contas.txt) | 5 | 5 | Objetiva |
| D57.M05 | Relatórios | [contas.txt](../content/contas.txt) | 5 | 5 | Objetiva |
| D58.M01 | Ética | [politicas.txt](../content/politicas.txt) | 5 | 5 | Objetiva |
| D58.M02 | Regime funcional | [politicas.txt](../content/politicas.txt) | 5 | 5 | Objetiva |
| D58.M03 | Integridade | [politicas.txt](../content/politicas.txt) | 5 | 5 | Objetiva |
| D58.M04 | Transparência | [politicas.txt](../content/politicas.txt) | 5 | 5 | Objetiva |
| D58.M05 | Privacidade e sigilos | [politicas.txt](../content/politicas.txt) | 5 | 5 | Objetiva |
| D58.M06 | Ambiente de trabalho | [politicas.txt](../content/politicas.txt) | 5 | 5 | Objetiva |
| D58.M07 | Compliance setorial | [politicas.txt](../content/politicas.txt) | 5 | 5 | Objetiva |
| D59.M01 | Fundamentos | [politicas.txt](../content/politicas.txt) | 5 | 5 | Objetiva |
| D59.M02 | Ciclo | [politicas.txt](../content/politicas.txt) | 5 | 5 | Objetiva |
| D59.M03 | Federalismo e participação | [politicas.txt](../content/politicas.txt) | 5 | 5 | Objetiva |
| D59.M04 | Avaliação | [politicas.txt](../content/politicas.txt) | 5 | 5 | Objetiva |
| D59.M05 | Democracia e direitos | [politicas.txt](../content/politicas.txt) | 5 | 5 | Objetiva |
| D59.M06 | Políticas setoriais transversais | [politicas.txt](../content/politicas.txt) | 5 | 5 | Objetiva |
| D59.M07 | Sustentabilidade | [politicas.txt](../content/politicas.txt) | 5 | 5 | Objetiva |
| D60.M01 | Sistema de segurança | [direito.txt](../content/direito.txt) | 5 | 5 | Objetiva |
| D60.M02 | Legislação institucional | [direito.txt](../content/direito.txt) | 5 | 5 | Objetiva |
| D60.M03 | Criminologia e vitimologia | [direito.txt](../content/direito.txt) | 5 | 5 | Objetiva |
| D60.M04 | Polícia e direitos | [direito.txt](../content/direito.txt) | 5 | 5 | Objetiva |
| D60.M05 | Execução penal | [direito.txt](../content/direito.txt) | 5 | 5 | Objetiva |
| D60.M06 | Leis penais especiais I | [direito.txt](../content/direito.txt) | 5 | 5 | Objetiva |
| D60.M07 | Leis penais especiais II | [direito.txt](../content/direito.txt) | 5 | 5 | Objetiva |
| D60.M08 | Trânsito | [direito.txt](../content/direito.txt) | 5 | 5 | Objetiva |
| D60.M09 | Criminalística conceitual | [direito.txt](../content/direito.txt) | 5 | 5 | Objetiva |
| D60.M10 | Militar | [direito.txt](../content/direito.txt) | 5 | 5 | Objetiva |
| D60.M11 | Defesa civil e saúde | [direito.txt](../content/direito.txt) | 5 | 5 | Objetiva |
| D60.M12 | Integração policial | [direito.txt](../content/direito.txt) | 5 | 5 | Objetiva |

### Oficina de escrita

- **D05.M01** · Quem deve publicar o aviso? · Resposta curta · 45 a 90 palavras.
- **D05.M02** · O balcão e o aplicativo · Dissertação argumentativa · 110 a 180 palavras.
- **D05.M03** · Mais atendimentos, melhor resultado? · Exposição comparativa · 60 a 110 palavras.
- **D05.M04** · Qual etapa limita a fila? · Estudo de caso · 105 a 185 palavras.
- **D05.M05** · Uma queda que exige revisão · Nota técnica revisada · 125 a 220 palavras.

## Pendências para o autor

- **Revisar cada objetivo.** Os 364 módulos com aula correspondem a 594 registros de subtópicos no catálogo. Cada registro tem um foco novo. Confira conceitos ainda agrupados e distribua-os entre objetivos adicionais com exercícios e provas independentes. Só então registre a revisão editorial.
- **Vincular os itens ao currículo.** Em 355 módulos, a amostra incluiu itens sem identificador de subtópico válido do próprio módulo. Confira o vínculo no gerador e sua preservação nas tentativas.
- **Revisar as provas.** Há critérios de competência crítica em 1 dos 359 módulos com questões objetivas. Defina quais competências exigem corte próprio e confira a quantidade de itens por competência em cada escolaridade. Audite duas formas independentes de cada prova, as justificativas e os distratores.
- **Revisar as discursivas.** Confronte as 5 propostas com exemplos de textos completos, incompletos e com paráfrases. Registre divergências entre a rubrica aplicada por uma pessoa e a estimativa automática.

## Registro do autor

<!-- NOTAS-AUTOR-INICIO -->

Registre aqui o ID do módulo, a decisão editorial, o responsável e a próxima revisão. Este trecho é preservado a cada geração.

<!-- NOTAS-AUTOR-FIM -->

## Regenerar ou conferir

Na raiz do projeto, atualize o catálogo se a matriz tiver mudado. Gere o relatório e verifique se a cópia salva acompanha os arquivos atuais.

```sh
npm run catalog
node scripts/coverage.mjs
node scripts/coverage.mjs --check
```

Edite as aulas nos arquivos-fonte. Para registrar decisões duradouras neste documento, escreva entre os dois comentários HTML da seção “Registro do autor”. O gerador substitui as demais linhas. A opção `--check` compara o inventário sem regravar o arquivo. Após mudar as aulas, execute também `npm test` e `npm run build` para testar o projeto e atualizar o HTML distribuído.

## Inventário por disciplina

### Eixo I — Linguagens e comunicação

#### D01 — Língua Portuguesa

Módulos com aula — 15 de 15. Registros de subtópicos — 57.

| ID | Módulo | Subtópicos | Material | Seções | Exemplos | Atividade |
| --- | --- | ---: | --- | ---: | ---: | --- |
| D01.M01 | Alfabetização e escrita inicial | 4 | Aula | 4 | 4 | Objetiva |
| D01.M02 | Fonética e fonologia | 4 | Aula | 4 | 4 | Objetiva |
| D01.M03 | Ortografia | 5 | Aula | 4 | 4 | Objetiva |
| D01.M04 | Acentuação | 2 | Aula | 5 | 5 | Objetiva |
| D01.M05 | Estrutura das palavras | 4 | Aula | 5 | 5 | Objetiva |
| D01.M06 | Classes nominais | 5 | Aula | 5 | 5 | Objetiva |
| D01.M07 | Pronomes | 4 | Aula | 5 | 5 | Objetiva |
| D01.M08 | Verbos | 4 | Aula | 5 | 5 | Objetiva |
| D01.M09 | Classes invariáveis | 2 | Aula | 5 | 5 | Objetiva |
| D01.M10 | Sintaxe simples | 6 | Aula | 5 | 5 | Objetiva |
| D01.M11 | Sintaxe composta | 5 | Aula | 5 | 5 | Objetiva |
| D01.M12 | Concordância | 2 | Aula | 5 | 5 | Objetiva |
| D01.M13 | Regência e crase | 4 | Aula | 5 | 5 | Objetiva |
| D01.M14 | Pontuação | 3 | Aula | 5 | 5 | Objetiva |
| D01.M15 | Semântica e reescrita | 3 | Aula | 5 | 5 | Objetiva |

#### D02 — Interpretação e compreensão textual

Módulos com aula — 8 de 8. Registros de subtópicos — 21.

| ID | Módulo | Subtópicos | Material | Seções | Exemplos | Atividade |
| --- | --- | ---: | --- | ---: | ---: | --- |
| D02.M01 | Leitura funcional | 2 | Aula | 4 | 4 | Objetiva |
| D02.M02 | Estrutura e finalidade | 2 | Aula | 5 | 5 | Objetiva |
| D02.M03 | Gêneros e multimodalidade | 3 | Aula | 5 | 5 | Objetiva |
| D02.M04 | Coesão | 2 | Aula | 5 | 5 | Objetiva |
| D02.M05 | Coerência | 2 | Aula | 5 | 5 | Objetiva |
| D02.M06 | Inferência e pragmática | 2 | Aula | 5 | 5 | Objetiva |
| D02.M07 | Argumentação | 3 | Aula | 5 | 5 | Objetiva |
| D02.M08 | Estilo e comunicação | 5 | Aula | 5 | 5 | Objetiva |

#### D03 — Literatura brasileira e portuguesa

Módulos com aula — 5 de 5. Registros de subtópicos — 16.

| ID | Módulo | Subtópicos | Material | Seções | Exemplos | Atividade |
| --- | --- | ---: | --- | ---: | ---: | --- |
| D03.M01 | Teoria literária | 4 | Aula | 5 | 5 | Objetiva |
| D03.M02 | Portugal | 3 | Aula | 5 | 5 | Objetiva |
| D03.M03 | Brasil colonial e imperial | 2 | Aula | 5 | 5 | Objetiva |
| D03.M04 | Brasil republicano | 3 | Aula | 5 | 5 | Objetiva |
| D03.M05 | Leitura crítica | 4 | Aula | 5 | 5 | Objetiva |

#### D04 — Redação oficial e comunicação institucional

Módulos com aula — 5 de 5. Registros de subtópicos — 11.

| ID | Módulo | Subtópicos | Material | Seções | Exemplos | Atividade |
| --- | --- | ---: | --- | ---: | ---: | --- |
| D04.M01 | Fundamentos | 1 | Aula | 5 | 5 | Objetiva |
| D04.M02 | Padrão ofício | 3 | Aula | 5 | 5 | Objetiva |
| D04.M03 | Tratamento | 2 | Aula | 5 | 5 | Objetiva |
| D04.M04 | Expedientes administrativos | 2 | Aula | 5 | 5 | Objetiva |
| D04.M05 | Comunicação digital e técnica normativa | 3 | Aula | 5 | 5 | Objetiva |

#### D05 — Redação, dissertação e discursivas

Módulos com aula — 5 de 5. Registros de subtópicos — 14.

| ID | Módulo | Subtópicos | Material | Seções | Exemplos | Atividade |
| --- | --- | ---: | --- | ---: | ---: | --- |
| D05.M01 | Planejamento | 3 | Aula | 3 | 3 | Discursiva |
| D05.M02 | Dissertação | 4 | Aula | 3 | 3 | Discursiva |
| D05.M03 | Texto expositivo e resposta curta | 3 | Aula | 3 | 3 | Discursiva |
| D05.M04 | Estudo de caso | 2 | Aula | 3 | 3 | Discursiva |
| D05.M05 | Revisão e critérios | 2 | Aula | 3 | 3 | Discursiva |

#### D06 — Língua Inglesa

Módulos com aula — 5 de 5. Registros de subtópicos — 10.

| ID | Módulo | Subtópicos | Material | Seções | Exemplos | Atividade |
| --- | --- | ---: | --- | ---: | ---: | --- |
| D06.M01 | Base lexical | 2 | Aula | 5 | 5 | Objetiva |
| D06.M02 | Gramática nominal | 1 | Aula | 5 | 5 | Objetiva |
| D06.M03 | Verbos | 1 | Aula | 5 | 5 | Objetiva |
| D06.M04 | Conectores | 3 | Aula | 5 | 5 | Objetiva |
| D06.M05 | Leitura instrumental | 3 | Aula | 5 | 5 | Objetiva |

#### D07 — Língua Espanhola

Módulos com aula — 5 de 5. Registros de subtópicos — 7.

| ID | Módulo | Subtópicos | Material | Seções | Exemplos | Atividade |
| --- | --- | ---: | --- | ---: | ---: | --- |
| D07.M01 | Vocabulário | 1 | Aula | 5 | 5 | Objetiva |
| D07.M02 | Morfologia nominal | 1 | Aula | 5 | 5 | Objetiva |
| D07.M03 | Verbos | 1 | Aula | 5 | 5 | Objetiva |
| D07.M04 | Sintaxe e ortografia | 2 | Aula | 5 | 5 | Objetiva |
| D07.M05 | Leitura instrumental | 2 | Aula | 5 | 5 | Objetiva |

### Eixo II — Matemática, lógica e análise quantitativa

#### D08 — Matemática fundamental

Módulos com aula — 8 de 8. Registros de subtópicos — 12.

| ID | Módulo | Subtópicos | Material | Seções | Exemplos | Atividade |
| --- | --- | ---: | --- | ---: | ---: | --- |
| D08.M01 | Numeração | 1 | Aula | 6 | 6 | Objetiva |
| D08.M02 | Operações | 2 | Aula | 6 | 6 | Objetiva |
| D08.M03 | Divisibilidade | 1 | Aula | 6 | 6 | Objetiva |
| D08.M04 | Frações e decimais | 1 | Aula | 7 | 7 | Objetiva |
| D08.M05 | Potências e raízes | 1 | Aula | 5 | 5 | Objetiva |
| D08.M06 | Grandezas e dinheiro | 3 | Aula | 5 | 5 | Objetiva |
| D08.M07 | Proporcionalidade | 1 | Aula | 5 | 5 | Objetiva |
| D08.M08 | Geometria elementar | 2 | Aula | 5 | 5 | Objetiva |

#### D09 — Matemática intermediária e avançada

Módulos com aula — 9 de 9. Registros de subtópicos — 17.

| ID | Módulo | Subtópicos | Material | Seções | Exemplos | Atividade |
| --- | --- | ---: | --- | ---: | ---: | --- |
| D09.M01 | Conjuntos numéricos e álgebra | 2 | Aula | 5 | 5 | Objetiva |
| D09.M02 | Equações e inequações | 1 | Aula | 5 | 5 | Objetiva |
| D09.M03 | Funções | 3 | Aula | 5 | 5 | Objetiva |
| D09.M04 | Sequências | 3 | Aula | 5 | 5 | Objetiva |
| D09.M05 | Geometria plana | 1 | Aula | 5 | 5 | Objetiva |
| D09.M06 | Trigonometria e analítica | 2 | Aula | 5 | 5 | Objetiva |
| D09.M07 | Geometria espacial | 2 | Aula | 5 | 5 | Objetiva |
| D09.M08 | Matrizes e sistemas | 1 | Aula | 5 | 5 | Objetiva |
| D09.M09 | Extensão de edital | 2 | Aula | 5 | 5 | Objetiva |

#### D10 — Raciocínio lógico matemático

Módulos com aula — 5 de 5. Registros de subtópicos — 10.

| ID | Módulo | Subtópicos | Material | Seções | Exemplos | Atividade |
| --- | --- | ---: | --- | ---: | ---: | --- |
| D10.M01 | Conjuntos | 1 | Aula | 5 | 5 | Objetiva |
| D10.M02 | Proposições | 4 | Aula | 5 | 5 | Objetiva |
| D10.M03 | Equivalências | 2 | Aula | 5 | 5 | Objetiva |
| D10.M04 | Predicados e argumentos | 1 | Aula | 5 | 5 | Objetiva |
| D10.M05 | Problemas | 2 | Aula | 5 | 5 | Objetiva |

#### D11 — Raciocínio lógico verbal, espacial e abstrato

Módulos com aula — 4 de 4. Registros de subtópicos — 6.

| ID | Módulo | Subtópicos | Material | Seções | Exemplos | Atividade |
| --- | --- | ---: | --- | ---: | ---: | --- |
| D11.M01 | Padrões | 1 | Aula | 5 | 5 | Objetiva |
| D11.M02 | Relações | 2 | Aula | 5 | 5 | Objetiva |
| D11.M03 | Visualização | 1 | Aula | 5 | 5 | Objetiva |
| D11.M04 | Raciocínio crítico | 2 | Aula | 5 | 5 | Objetiva |

#### D12 — Matemática financeira

Módulos com aula — 5 de 5. Registros de subtópicos — 8.

| ID | Módulo | Subtópicos | Material | Seções | Exemplos | Atividade |
| --- | --- | ---: | --- | ---: | ---: | --- |
| D12.M01 | Capital e taxas | 2 | Aula | 5 | 5 | Objetiva |
| D12.M02 | Capitalização | 1 | Aula | 5 | 5 | Objetiva |
| D12.M03 | Descontos | 2 | Aula | 5 | 5 | Objetiva |
| D12.M04 | Séries e amortização | 1 | Aula | 5 | 5 | Objetiva |
| D12.M05 | Decisão financeira | 2 | Aula | 5 | 5 | Objetiva |

#### D13 — Probabilidade e análise combinatória

Módulos com aula — 4 de 4. Registros de subtópicos — 6.

| ID | Módulo | Subtópicos | Material | Seções | Exemplos | Atividade |
| --- | --- | ---: | --- | ---: | ---: | --- |
| D13.M01 | Contagem | 1 | Aula | 5 | 5 | Objetiva |
| D13.M02 | Eventos | 1 | Aula | 5 | 5 | Objetiva |
| D13.M03 | Condicional | 2 | Aula | 5 | 5 | Objetiva |
| D13.M04 | Variáveis aleatórias | 2 | Aula | 5 | 5 | Objetiva |

#### D14 — Estatística descritiva

Módulos com aula — 5 de 5. Registros de subtópicos — 11.

| ID | Módulo | Subtópicos | Material | Seções | Exemplos | Atividade |
| --- | --- | ---: | --- | ---: | ---: | --- |
| D14.M01 | Dados e amostras | 2 | Aula | 5 | 5 | Objetiva |
| D14.M02 | Visualização | 3 | Aula | 5 | 5 | Objetiva |
| D14.M03 | Centralidade | 2 | Aula | 5 | 5 | Objetiva |
| D14.M04 | Dispersão e posição | 2 | Aula | 5 | 5 | Objetiva |
| D14.M05 | Associação | 2 | Aula | 5 | 5 | Objetiva |

#### D15 — Estatística inferencial

Módulos com aula — 6 de 6. Registros de subtópicos — 9.

| ID | Módulo | Subtópicos | Material | Seções | Exemplos | Atividade |
| --- | --- | ---: | --- | ---: | ---: | --- |
| D15.M01 | Amostragem | 1 | Aula | 5 | 5 | Objetiva |
| D15.M02 | Distribuições amostrais | 2 | Aula | 5 | 5 | Objetiva |
| D15.M03 | Estimação | 1 | Aula | 5 | 5 | Objetiva |
| D15.M04 | Testes | 1 | Aula | 5 | 5 | Objetiva |
| D15.M05 | Modelos | 2 | Aula | 5 | 5 | Objetiva |
| D15.M06 | Extensões inferenciais de edital | 2 | Aula | 5 | 5 | Objetiva |

#### D16 — Análise e interpretação de dados

Módulos com aula — 4 de 4. Registros de subtópicos — 5.

| ID | Módulo | Subtópicos | Material | Seções | Exemplos | Atividade |
| --- | --- | ---: | --- | ---: | ---: | --- |
| D16.M01 | Leitura | 1 | Aula | 5 | 5 | Objetiva |
| D16.M02 | Comparação | 1 | Aula | 5 | 5 | Objetiva |
| D16.M03 | Qualidade | 1 | Aula | 5 | 5 | Objetiva |
| D16.M04 | Análise aplicada | 2 | Aula | 5 | 5 | Objetiva |

### Eixo III — Ciências naturais e conhecimentos escolares

#### D17 — Ciências gerais

Módulos com aula — 5 de 5. Registros de subtópicos — 6.

| ID | Módulo | Subtópicos | Material | Seções | Exemplos | Atividade |
| --- | --- | ---: | --- | ---: | ---: | --- |
| D17.M01 | Método científico | 2 | Aula | 5 | 5 | Objetiva |
| D17.M02 | Matéria e energia | 1 | Aula | 5 | 5 | Objetiva |
| D17.M03 | Terra | 1 | Aula | 5 | 5 | Objetiva |
| D17.M04 | Astronomia | 1 | Aula | 5 | 5 | Objetiva |
| D17.M05 | Vida e sociedade | 1 | Aula | 5 | 5 | Objetiva |

#### D18 — Física

Módulos com aula — 9 de 9. Registros de subtópicos — 12.

| ID | Módulo | Subtópicos | Material | Seções | Exemplos | Atividade |
| --- | --- | ---: | --- | ---: | ---: | --- |
| D18.M01 | Medição e vetores | 1 | Aula | 5 | 5 | Objetiva |
| D18.M02 | Cinemática | 1 | Aula | 5 | 5 | Objetiva |
| D18.M03 | Dinâmica e energia | 2 | Aula | 5 | 5 | Objetiva |
| D18.M04 | Estática e gravitação | 2 | Aula | 5 | 5 | Objetiva |
| D18.M05 | Fluidos | 1 | Aula | 5 | 5 | Objetiva |
| D18.M06 | Termologia | 1 | Aula | 5 | 5 | Objetiva |
| D18.M07 | Ondas e óptica | 2 | Aula | 5 | 5 | Objetiva |
| D18.M08 | Eletricidade e magnetismo | 1 | Aula | 5 | 5 | Objetiva |
| D18.M09 | Física moderna | 1 | Aula | 5 | 5 | Objetiva |

#### D19 — Química

Módulos com aula — 8 de 8. Registros de subtópicos — 12.

| ID | Módulo | Subtópicos | Material | Seções | Exemplos | Atividade |
| --- | --- | ---: | --- | ---: | ---: | --- |
| D19.M01 | Matéria | 1 | Aula | 5 | 5 | Objetiva |
| D19.M02 | Estrutura atômica | 1 | Aula | 5 | 5 | Objetiva |
| D19.M03 | Ligações | 2 | Aula | 5 | 5 | Objetiva |
| D19.M04 | Reações | 1 | Aula | 5 | 5 | Objetiva |
| D19.M05 | Soluções e equilíbrio | 1 | Aula | 5 | 5 | Objetiva |
| D19.M06 | Inorgânica e eletroquímica | 2 | Aula | 5 | 5 | Objetiva |
| D19.M07 | Orgânica | 2 | Aula | 5 | 5 | Objetiva |
| D19.M08 | Aplicações ambientais | 2 | Aula | 5 | 5 | Objetiva |

#### D20 — Biologia

Módulos com aula — 6 de 6. Registros de subtópicos — 9.

| ID | Módulo | Subtópicos | Material | Seções | Exemplos | Atividade |
| --- | --- | ---: | --- | ---: | ---: | --- |
| D20.M01 | Citologia | 1 | Aula | 5 | 5 | Objetiva |
| D20.M02 | Genética | 1 | Aula | 5 | 5 | Objetiva |
| D20.M03 | Evolução | 1 | Aula | 5 | 5 | Objetiva |
| D20.M04 | Diversidade | 2 | Aula | 5 | 5 | Objetiva |
| D20.M05 | Fisiologia humana | 2 | Aula | 5 | 5 | Objetiva |
| D20.M06 | Botânica e zoologia | 2 | Aula | 5 | 5 | Objetiva |

#### D21 — Meio ambiente e ecologia

Módulos com aula — 6 de 6. Registros de subtópicos — 10.

| ID | Módulo | Subtópicos | Material | Seções | Exemplos | Atividade |
| --- | --- | ---: | --- | ---: | ---: | --- |
| D21.M01 | Ecossistemas | 1 | Aula | 5 | 5 | Objetiva |
| D21.M02 | Ciclos e biomas | 2 | Aula | 5 | 5 | Objetiva |
| D21.M03 | Impactos | 2 | Aula | 5 | 5 | Objetiva |
| D21.M04 | Conservação | 1 | Aula | 5 | 5 | Objetiva |
| D21.M05 | Política ambiental | 3 | Aula | 5 | 5 | Objetiva |
| D21.M06 | Energia e clima | 1 | Aula | 5 | 5 | Objetiva |

#### D22 — Saúde, higiene e qualidade de vida

Módulos com aula — 5 de 5. Registros de subtópicos — 10.

| ID | Módulo | Subtópicos | Material | Seções | Exemplos | Atividade |
| --- | --- | ---: | --- | ---: | ---: | --- |
| D22.M01 | Saúde coletiva | 2 | Aula | 5 | 5 | Objetiva |
| D22.M02 | Higiene e prevenção | 1 | Aula | 5 | 5 | Objetiva |
| D22.M03 | Qualidade de vida | 2 | Aula | 5 | 5 | Objetiva |
| D22.M04 | SUS | 2 | Aula | 5 | 5 | Objetiva |
| D22.M05 | Segurança ocupacional e acidentes | 3 | Aula | 5 | 5 | Objetiva |

### Eixo IV — Ciências humanas e realidade brasileira

#### D23 — História Geral

Módulos com aula — 6 de 6. Registros de subtópicos — 8.

| ID | Módulo | Subtópicos | Material | Seções | Exemplos | Atividade |
| --- | --- | ---: | --- | ---: | ---: | --- |
| D23.M01 | Antiguidade | 1 | Aula | 5 | 5 | Objetiva |
| D23.M02 | Medievo | 1 | Aula | 5 | 5 | Objetiva |
| D23.M03 | Modernidade | 1 | Aula | 5 | 5 | Objetiva |
| D23.M04 | Revoluções | 1 | Aula | 5 | 5 | Objetiva |
| D23.M05 | Século XX | 1 | Aula | 5 | 5 | Objetiva |
| D23.M06 | Contemporaneidade | 3 | Aula | 5 | 5 | Objetiva |

#### D24 — História do Brasil

Módulos com aula — 6 de 6. Registros de subtópicos — 6.

| ID | Módulo | Subtópicos | Material | Seções | Exemplos | Atividade |
| --- | --- | ---: | --- | ---: | ---: | --- |
| D24.M01 | Povos originários e colonização | 1 | Aula | 5 | 5 | Objetiva |
| D24.M02 | Independência e Império | 1 | Aula | 5 | 5 | Objetiva |
| D24.M03 | República até 1930 | 1 | Aula | 5 | 5 | Objetiva |
| D24.M04 | Era Vargas e 1946–1964 | 1 | Aula | 5 | 5 | Objetiva |
| D24.M05 | Regime militar e redemocratização | 1 | Aula | 5 | 5 | Objetiva |
| D24.M06 | Nova República | 1 | Aula | 5 | 5 | Objetiva |

#### D25 — Geografia Geral

Módulos com aula — 5 de 5. Registros de subtópicos — 5.

| ID | Módulo | Subtópicos | Material | Seções | Exemplos | Atividade |
| --- | --- | ---: | --- | ---: | ---: | --- |
| D25.M01 | Cartografia | 1 | Aula | 5 | 5 | Objetiva |
| D25.M02 | Geografia física | 1 | Aula | 5 | 5 | Objetiva |
| D25.M03 | População | 1 | Aula | 5 | 5 | Objetiva |
| D25.M04 | Economia espacial | 1 | Aula | 5 | 5 | Objetiva |
| D25.M05 | Geopolítica | 1 | Aula | 5 | 5 | Objetiva |

#### D26 — Geografia do Brasil

Módulos com aula — 5 de 5. Registros de subtópicos — 6.

| ID | Módulo | Subtópicos | Material | Seções | Exemplos | Atividade |
| --- | --- | ---: | --- | ---: | ---: | --- |
| D26.M01 | Território | 1 | Aula | 5 | 5 | Objetiva |
| D26.M02 | Domínios naturais | 1 | Aula | 5 | 5 | Objetiva |
| D26.M03 | População | 1 | Aula | 5 | 5 | Objetiva |
| D26.M04 | Economia | 2 | Aula | 5 | 5 | Objetiva |
| D26.M05 | Ambiente e planejamento | 1 | Aula | 5 | 5 | Objetiva |

#### D27 — História e geografia regional e municipal

Módulos com aula — 5 de 5. Registros de subtópicos — 6.

| ID | Módulo | Subtópicos | Material | Seções | Exemplos | Atividade |
| --- | --- | ---: | --- | ---: | ---: | --- |
| D27.M01 | Identidade local | 1 | Aula | 5 | 5 | Objetiva |
| D27.M02 | Território e cartografia | 1 | Aula | 5 | 5 | Objetiva |
| D27.M03 | Economia e população | 1 | Aula | 5 | 5 | Objetiva |
| D27.M04 | Instituições e serviços | 1 | Aula | 5 | 5 | Objetiva |
| D27.M05 | Cultura e atualidades | 2 | Aula | 5 | 5 | Objetiva |

#### D28 — Filosofia e Sociologia

Módulos com aula — 4 de 4. Registros de subtópicos — 4.

| ID | Módulo | Subtópicos | Material | Seções | Exemplos | Atividade |
| --- | --- | ---: | --- | ---: | ---: | --- |
| D28.M01 | Filosofia | 1 | Aula | 5 | 5 | Objetiva |
| D28.M02 | Filosofia política | 1 | Aula | 5 | 5 | Objetiva |
| D28.M03 | Sociologia | 1 | Aula | 5 | 5 | Objetiva |
| D28.M04 | Transformações sociais | 1 | Aula | 5 | 5 | Objetiva |

#### D29 — Atualidades e geopolítica

Módulos com aula — 7 de 7. Registros de subtópicos — 11.

| ID | Módulo | Subtópicos | Material | Seções | Exemplos | Atividade |
| --- | --- | ---: | --- | ---: | ---: | --- |
| D29.M01 | Política e instituições | 2 | Aula | 5 | 5 | Objetiva |
| D29.M02 | Economia e sociedade | 1 | Aula | 5 | 5 | Objetiva |
| D29.M03 | Ciência e tecnologia | 2 | Aula | 5 | 5 | Objetiva |
| D29.M04 | Ambiente | 1 | Aula | 5 | 5 | Objetiva |
| D29.M05 | Mundo e cultura | 2 | Aula | 5 | 5 | Objetiva |
| D29.M06 | Cultura, artes e esportes | 2 | Aula | 5 | 5 | Objetiva |
| D29.M07 | Literacia informacional | 1 | Aula | 5 | 5 | Objetiva |

#### D30 — Cidadania, diversidade e inclusão

Módulos com aula — 6 de 6. Registros de subtópicos — 10.

| ID | Módulo | Subtópicos | Material | Seções | Exemplos | Atividade |
| --- | --- | ---: | --- | ---: | ---: | --- |
| D30.M01 | Cidadania | 1 | Aula | 5 | 5 | Objetiva |
| D30.M02 | Igualdade | 1 | Aula | 5 | 5 | Objetiva |
| D30.M03 | Grupos e direitos | 2 | Aula | 5 | 5 | Objetiva |
| D30.M04 | Acessibilidade | 2 | Aula | 5 | 5 | Objetiva |
| D30.M05 | Libras e comunicação acessível | 2 | Aula | 5 | 5 | Objetiva |
| D30.M06 | Normas | 2 | Aula | 5 | 5 | Objetiva |

### Eixo V — Informática e transformação digital

#### D31 — Informática fundamental

Módulos com aula — 4 de 4. Registros de subtópicos — 4.

| ID | Módulo | Subtópicos | Material | Seções | Exemplos | Atividade |
| --- | --- | ---: | --- | ---: | ---: | --- |
| D31.M01 | Hardware | 1 | Aula | 5 | 5 | Objetiva |
| D31.M02 | Dados e unidades | 1 | Aula | 5 | 5 | Objetiva |
| D31.M03 | Software | 1 | Aula | 5 | 5 | Objetiva |
| D31.M04 | Operação | 1 | Aula | 5 | 5 | Objetiva |

#### D32 — Sistemas operacionais e aplicativos

Módulos com aula — 5 de 5. Registros de subtópicos — 9.

| ID | Módulo | Subtópicos | Material | Seções | Exemplos | Atividade |
| --- | --- | ---: | --- | ---: | ---: | --- |
| D32.M01 | Windows e Linux | 3 | Aula | 5 | 5 | Objetiva |
| D32.M02 | Texto | 1 | Aula | 5 | 5 | Objetiva |
| D32.M03 | Planilhas | 1 | Aula | 5 | 5 | Objetiva |
| D32.M04 | Apresentação | 1 | Aula | 5 | 5 | Objetiva |
| D32.M05 | Outros aplicativos | 3 | Aula | 5 | 5 | Objetiva |

#### D33 — Ferramentas de produtividade e colaboração

Módulos com aula — 4 de 4. Registros de subtópicos — 4.

| ID | Módulo | Subtópicos | Material | Seções | Exemplos | Atividade |
| --- | --- | ---: | --- | ---: | ---: | --- |
| D33.M01 | E-mail | 1 | Aula | 5 | 5 | Objetiva |
| D33.M02 | Calendários e reuniões | 1 | Aula | 5 | 5 | Objetiva |
| D33.M03 | Nuvem colaborativa | 1 | Aula | 5 | 5 | Objetiva |
| D33.M04 | Fluxos digitais | 1 | Aula | 5 | 5 | Objetiva |

#### D34 — Internet, redes e computação em nuvem

Módulos com aula — 4 de 4. Registros de subtópicos — 5.

| ID | Módulo | Subtópicos | Material | Seções | Exemplos | Atividade |
| --- | --- | ---: | --- | ---: | ---: | --- |
| D34.M01 | Redes | 1 | Aula | 5 | 5 | Objetiva |
| D34.M02 | Protocolos | 2 | Aula | 5 | 5 | Objetiva |
| D34.M03 | Web | 1 | Aula | 5 | 5 | Objetiva |
| D34.M04 | Nuvem | 1 | Aula | 5 | 5 | Objetiva |

#### D35 — Segurança da informação e privacidade

Módulos com aula — 5 de 5. Registros de subtópicos — 7.

| ID | Módulo | Subtópicos | Material | Seções | Exemplos | Atividade |
| --- | --- | ---: | --- | ---: | ---: | --- |
| D35.M01 | Princípios | 1 | Aula | 5 | 5 | Objetiva |
| D35.M02 | Ameaças | 2 | Aula | 5 | 5 | Objetiva |
| D35.M03 | Proteção | 1 | Aula | 5 | 5 | Objetiva |
| D35.M04 | Continuidade | 1 | Aula | 5 | 5 | Objetiva |
| D35.M05 | Privacidade | 2 | Aula | 5 | 5 | Objetiva |

#### D36 — Dados, inteligência artificial e governo digital

Módulos com aula — 5 de 5. Registros de subtópicos — 8.

| ID | Módulo | Subtópicos | Material | Seções | Exemplos | Atividade |
| --- | --- | ---: | --- | ---: | ---: | --- |
| D36.M01 | Dados | 2 | Aula | 5 | 5 | Objetiva |
| D36.M02 | Análise | 1 | Aula | 5 | 5 | Objetiva |
| D36.M03 | IA | 1 | Aula | 5 | 5 | Objetiva |
| D36.M04 | Governo digital | 1 | Aula | 5 | 5 | Objetiva |
| D36.M05 | Lógica computacional e governança | 3 | Aula | 5 | 5 | Objetiva |

### Eixo VI — Direito e fundamentos jurídicos

#### D37 — Direito Constitucional

Módulos com aula — 12 de 12. Registros de subtópicos — 16.

| ID | Módulo | Subtópicos | Material | Seções | Exemplos | Atividade |
| --- | --- | ---: | --- | ---: | ---: | --- |
| D37.M01 | Teoria constitucional | 1 | Aula | 5 | 5 | Objetiva |
| D37.M02 | Fundamentos | 1 | Aula | 5 | 5 | Objetiva |
| D37.M03 | Direitos fundamentais | 2 | Aula | 5 | 5 | Objetiva |
| D37.M04 | Direitos sociais e políticos | 1 | Aula | 5 | 5 | Objetiva |
| D37.M05 | Federação | 1 | Aula | 5 | 5 | Objetiva |
| D37.M06 | Administração | 1 | Aula | 5 | 5 | Objetiva |
| D37.M07 | Legislativo | 2 | Aula | 5 | 5 | Objetiva |
| D37.M08 | Executivo | 1 | Aula | 5 | 5 | Objetiva |
| D37.M09 | Judiciário e justiça | 2 | Aula | 5 | 5 | Objetiva |
| D37.M10 | Defesa e segurança | 1 | Aula | 5 | 5 | Objetiva |
| D37.M11 | Ordens econômica e social | 1 | Aula | 5 | 5 | Objetiva |
| D37.M12 | Controle constitucional | 2 | Aula | 5 | 5 | Objetiva |

#### D38 — Direito Administrativo

Módulos com aula — 11 de 11. Registros de subtópicos — 17.

| ID | Módulo | Subtópicos | Material | Seções | Exemplos | Atividade |
| --- | --- | ---: | --- | ---: | ---: | --- |
| D38.M01 | Regime jurídico | 2 | Aula | 5 | 5 | Objetiva |
| D38.M02 | Organização | 1 | Aula | 5 | 5 | Objetiva |
| D38.M03 | Atos | 2 | Aula | 5 | 5 | Objetiva |
| D38.M04 | Poderes | 1 | Aula | 5 | 5 | Objetiva |
| D38.M05 | Agentes | 1 | Aula | 5 | 5 | Objetiva |
| D38.M06 | Processo administrativo | 2 | Aula | 5 | 5 | Objetiva |
| D38.M07 | Responsabilidade estatal | 1 | Aula | 5 | 5 | Objetiva |
| D38.M08 | Serviços públicos | 1 | Aula | 5 | 5 | Objetiva |
| D38.M09 | Contratações | 2 | Aula | 5 | 5 | Objetiva |
| D38.M10 | Controle e improbidade | 3 | Aula | 5 | 5 | Objetiva |
| D38.M11 | Bens e intervenção | 1 | Aula | 5 | 5 | Objetiva |

#### D39 — Direito Penal

Módulos com aula — 6 de 6. Registros de subtópicos — 9.

| ID | Módulo | Subtópicos | Material | Seções | Exemplos | Atividade |
| --- | --- | ---: | --- | ---: | ---: | --- |
| D39.M01 | Princípios e lei | 2 | Aula | 5 | 5 | Objetiva |
| D39.M02 | Teoria do crime | 1 | Aula | 5 | 5 | Objetiva |
| D39.M03 | Ilicitude e culpabilidade | 1 | Aula | 5 | 5 | Objetiva |
| D39.M04 | Concurso e consequências | 1 | Aula | 5 | 5 | Objetiva |
| D39.M05 | Parte especial | 2 | Aula | 5 | 5 | Objetiva |
| D39.M06 | Leis especiais | 2 | Aula | 5 | 5 | Objetiva |

#### D40 — Direito Processual Penal

Módulos com aula — 6 de 6. Registros de subtópicos — 8.

| ID | Módulo | Subtópicos | Material | Seções | Exemplos | Atividade |
| --- | --- | ---: | --- | ---: | ---: | --- |
| D40.M01 | Fundamentos | 1 | Aula | 5 | 5 | Objetiva |
| D40.M02 | Investigação | 2 | Aula | 5 | 5 | Objetiva |
| D40.M03 | Ação penal | 1 | Aula | 5 | 5 | Objetiva |
| D40.M04 | Jurisdição e atos | 1 | Aula | 5 | 5 | Objetiva |
| D40.M05 | Provas | 2 | Aula | 5 | 5 | Objetiva |
| D40.M06 | Cautelares e execução | 1 | Aula | 5 | 5 | Objetiva |

#### D41 — Direitos Humanos

Módulos com aula — 6 de 6. Registros de subtópicos — 8.

| ID | Módulo | Subtópicos | Material | Seções | Exemplos | Atividade |
| --- | --- | ---: | --- | ---: | ---: | --- |
| D41.M01 | Fundamentos | 1 | Aula | 5 | 5 | Objetiva |
| D41.M02 | Sistema ONU | 1 | Aula | 5 | 5 | Objetiva |
| D41.M03 | Sistema interamericano | 1 | Aula | 5 | 5 | Objetiva |
| D41.M04 | Incorporação | 1 | Aula | 5 | 5 | Objetiva |
| D41.M05 | Proteção de vulnerabilizados | 2 | Aula | 5 | 5 | Objetiva |
| D41.M06 | Segurança e custódia | 2 | Aula | 5 | 5 | Objetiva |

#### D42 — Noções de Direito Civil e Processual Civil

Módulos com aula — 6 de 6. Registros de subtópicos — 8.

| ID | Módulo | Subtópicos | Material | Seções | Exemplos | Atividade |
| --- | --- | ---: | --- | ---: | ---: | --- |
| D42.M01 | LINDB e pessoas | 1 | Aula | 5 | 5 | Objetiva |
| D42.M02 | Bens e fatos | 1 | Aula | 5 | 5 | Objetiva |
| D42.M03 | Obrigações | 1 | Aula | 5 | 5 | Objetiva |
| D42.M04 | Direitos privados | 2 | Aula | 5 | 5 | Objetiva |
| D42.M05 | Processo | 1 | Aula | 5 | 5 | Objetiva |
| D42.M06 | Acesso à justiça | 2 | Aula | 5 | 5 | Objetiva |

#### D43 — Noções de Direito do Trabalho e Previdenciário

Módulos com aula — 5 de 5. Registros de subtópicos — 9.

| ID | Módulo | Subtópicos | Material | Seções | Exemplos | Atividade |
| --- | --- | ---: | --- | ---: | ---: | --- |
| D43.M01 | Relações laborais | 1 | Aula | 5 | 5 | Objetiva |
| D43.M02 | Direitos | 1 | Aula | 5 | 5 | Objetiva |
| D43.M03 | Processo trabalhista | 2 | Aula | 5 | 5 | Objetiva |
| D43.M04 | Seguridade | 2 | Aula | 5 | 5 | Objetiva |
| D43.M05 | Benefícios | 3 | Aula | 5 | 5 | Objetiva |

#### D44 — Noções de Direito Tributário e Financeiro

Módulos com aula — 5 de 5. Registros de subtópicos — 6.

| ID | Módulo | Subtópicos | Material | Seções | Exemplos | Atividade |
| --- | --- | ---: | --- | ---: | ---: | --- |
| D44.M01 | Sistema tributário | 1 | Aula | 5 | 5 | Objetiva |
| D44.M02 | Espécies | 1 | Aula | 5 | 5 | Objetiva |
| D44.M03 | Obrigação | 1 | Aula | 5 | 5 | Objetiva |
| D44.M04 | Crédito | 1 | Aula | 5 | 5 | Objetiva |
| D44.M05 | Financeiro | 2 | Aula | 5 | 5 | Objetiva |

#### D45 — Legislação especial e institucional

Módulos com aula — 7 de 7. Registros de subtópicos — 17.

| ID | Módulo | Subtópicos | Material | Seções | Exemplos | Atividade |
| --- | --- | ---: | --- | ---: | ---: | --- |
| D45.M01 | Federal | 2 | Aula | 5 | 5 | Objetiva |
| D45.M02 | Transparência e dados | 2 | Aula | 5 | 5 | Objetiva |
| D45.M03 | Estados e DF | 3 | Aula | 5 | 5 | Objetiva |
| D45.M04 | Municípios | 2 | Aula | 5 | 5 | Objetiva |
| D45.M05 | Entidades e poderes | 2 | Aula | 5 | 5 | Objetiva |
| D45.M06 | Direito eleitoral geral | 4 | Aula | 5 | 5 | Objetiva |
| D45.M07 | Normas transversais | 2 | Aula | 5 | 5 | Objetiva |

### Eixo VII — Administração, gestão e atendimento

#### D46 — Administração Geral

Módulos com aula — 5 de 5. Registros de subtópicos — 6.

| ID | Módulo | Subtópicos | Material | Seções | Exemplos | Atividade |
| --- | --- | ---: | --- | ---: | ---: | --- |
| D46.M01 | Fundamentos e teorias | 1 | Aula | 5 | 5 | Objetiva |
| D46.M02 | PODC | 2 | Aula | 5 | 5 | Objetiva |
| D46.M03 | Estrutura | 1 | Aula | 5 | 5 | Objetiva |
| D46.M04 | Estratégia | 1 | Aula | 5 | 5 | Objetiva |
| D46.M05 | Decisão | 1 | Aula | 5 | 5 | Objetiva |

#### D47 — Administração Pública e governança

Módulos com aula — 5 de 5. Registros de subtópicos — 5.

| ID | Módulo | Subtópicos | Material | Seções | Exemplos | Atividade |
| --- | --- | ---: | --- | ---: | ---: | --- |
| D47.M01 | Modelos | 1 | Aula | 5 | 5 | Objetiva |
| D47.M02 | Governança | 1 | Aula | 5 | 5 | Objetiva |
| D47.M03 | Organização e serviço | 1 | Aula | 5 | 5 | Objetiva |
| D47.M04 | Regulação | 1 | Aula | 5 | 5 | Objetiva |
| D47.M05 | Gestão pública | 1 | Aula | 5 | 5 | Objetiva |

#### D48 — Gestão de pessoas e comportamento organizacional

Módulos com aula — 5 de 5. Registros de subtópicos — 6.

| ID | Módulo | Subtópicos | Material | Seções | Exemplos | Atividade |
| --- | --- | ---: | --- | ---: | ---: | --- |
| D48.M01 | Pessoas | 1 | Aula | 5 | 5 | Objetiva |
| D48.M02 | Desempenho | 1 | Aula | 5 | 5 | Objetiva |
| D48.M03 | Comportamento | 1 | Aula | 5 | 5 | Objetiva |
| D48.M04 | Cultura e mudança | 1 | Aula | 5 | 5 | Objetiva |
| D48.M05 | Ética e diversidade | 2 | Aula | 5 | 5 | Objetiva |

#### D49 — Gestão de materiais, patrimônio e logística

Módulos com aula — 6 de 6. Registros de subtópicos — 8.

| ID | Módulo | Subtópicos | Material | Seções | Exemplos | Atividade |
| --- | --- | ---: | --- | ---: | ---: | --- |
| D49.M01 | Materiais | 1 | Aula | 5 | 5 | Objetiva |
| D49.M02 | Estoques | 1 | Aula | 5 | 5 | Objetiva |
| D49.M03 | Compras | 2 | Aula | 5 | 5 | Objetiva |
| D49.M04 | Almoxarifado | 1 | Aula | 5 | 5 | Objetiva |
| D49.M05 | Patrimônio | 1 | Aula | 5 | 5 | Objetiva |
| D49.M06 | Logística | 2 | Aula | 5 | 5 | Objetiva |

#### D50 — Arquivologia e gestão documental

Módulos com aula — 6 de 6. Registros de subtópicos — 7.

| ID | Módulo | Subtópicos | Material | Seções | Exemplos | Atividade |
| --- | --- | ---: | --- | ---: | ---: | --- |
| D50.M01 | Fundamentos | 1 | Aula | 5 | 5 | Objetiva |
| D50.M02 | Classificação | 1 | Aula | 5 | 5 | Objetiva |
| D50.M03 | Protocolo | 2 | Aula | 5 | 5 | Objetiva |
| D50.M04 | Avaliação | 1 | Aula | 5 | 5 | Objetiva |
| D50.M05 | Preservação | 1 | Aula | 5 | 5 | Objetiva |
| D50.M06 | Gestão eletrônica | 1 | Aula | 5 | 5 | Objetiva |

#### D51 — Atendimento ao público e rotinas administrativas

Módulos com aula — 5 de 5. Registros de subtópicos — 5.

| ID | Módulo | Subtópicos | Material | Seções | Exemplos | Atividade |
| --- | --- | ---: | --- | ---: | ---: | --- |
| D51.M01 | Atendimento | 1 | Aula | 5 | 5 | Objetiva |
| D51.M02 | Inclusão | 1 | Aula | 5 | 5 | Objetiva |
| D51.M03 | Conflitos e qualidade | 1 | Aula | 5 | 5 | Objetiva |
| D51.M04 | Rotinas | 1 | Aula | 5 | 5 | Objetiva |
| D51.M05 | Usuários | 1 | Aula | 5 | 5 | Objetiva |

#### D52 — Gestão de projetos, processos, qualidade e riscos

Módulos com aula — 5 de 5. Registros de subtópicos — 5.

| ID | Módulo | Subtópicos | Material | Seções | Exemplos | Atividade |
| --- | --- | ---: | --- | ---: | ---: | --- |
| D52.M01 | Processos | 1 | Aula | 5 | 5 | Objetiva |
| D52.M02 | Projetos | 1 | Aula | 5 | 5 | Objetiva |
| D52.M03 | Ágil | 1 | Aula | 5 | 5 | Objetiva |
| D52.M04 | Qualidade | 1 | Aula | 5 | 5 | Objetiva |
| D52.M05 | Riscos | 1 | Aula | 5 | 5 | Objetiva |

### Eixo VIII — Economia, contabilidade, orçamento e controle

#### D53 — Economia e sistema financeiro

Módulos com aula — 7 de 7. Registros de subtópicos — 10.

| ID | Módulo | Subtópicos | Material | Seções | Exemplos | Atividade |
| --- | --- | ---: | --- | ---: | ---: | --- |
| D53.M01 | Microeconomia | 1 | Aula | 5 | 5 | Objetiva |
| D53.M02 | Consumidor e firma | 2 | Aula | 5 | 5 | Objetiva |
| D53.M03 | Mercados e falhas | 2 | Aula | 5 | 5 | Objetiva |
| D53.M04 | Macroeconomia | 1 | Aula | 5 | 5 | Objetiva |
| D53.M05 | Economia internacional | 1 | Aula | 5 | 5 | Objetiva |
| D53.M06 | Economia brasileira | 1 | Aula | 5 | 5 | Objetiva |
| D53.M07 | SFN e finanças | 2 | Aula | 5 | 5 | Objetiva |

#### D54 — Contabilidade Geral

Módulos com aula — 6 de 6. Registros de subtópicos — 7.

| ID | Módulo | Subtópicos | Material | Seções | Exemplos | Atividade |
| --- | --- | ---: | --- | ---: | ---: | --- |
| D54.M01 | Fundamentos | 1 | Aula | 5 | 5 | Objetiva |
| D54.M02 | Escrituração | 1 | Aula | 5 | 5 | Objetiva |
| D54.M03 | Mensuração | 1 | Aula | 5 | 5 | Objetiva |
| D54.M04 | Demonstrações | 1 | Aula | 5 | 5 | Objetiva |
| D54.M05 | Operações contábeis | 2 | Aula | 5 | 5 | Objetiva |
| D54.M06 | Análise | 1 | Aula | 5 | 5 | Objetiva |

#### D55 — Contabilidade Pública

Módulos com aula — 5 de 5. Registros de subtópicos — 7.

| ID | Módulo | Subtópicos | Material | Seções | Exemplos | Atividade |
| --- | --- | ---: | --- | ---: | ---: | --- |
| D55.M01 | Fundamentos | 1 | Aula | 5 | 5 | Objetiva |
| D55.M02 | PCASP | 1 | Aula | 5 | 5 | Objetiva |
| D55.M03 | Patrimônio | 1 | Aula | 5 | 5 | Objetiva |
| D55.M04 | Demonstrações | 2 | Aula | 5 | 5 | Objetiva |
| D55.M05 | Relatórios e controles | 2 | Aula | 5 | 5 | Objetiva |

#### D56 — Administração Financeira e Orçamentária

Módulos com aula — 6 de 6. Registros de subtópicos — 8.

| ID | Módulo | Subtópicos | Material | Seções | Exemplos | Atividade |
| --- | --- | ---: | --- | ---: | ---: | --- |
| D56.M01 | Orçamento | 1 | Aula | 5 | 5 | Objetiva |
| D56.M02 | Receita | 1 | Aula | 5 | 5 | Objetiva |
| D56.M03 | Despesa | 1 | Aula | 5 | 5 | Objetiva |
| D56.M04 | Créditos | 1 | Aula | 5 | 5 | Objetiva |
| D56.M05 | Responsabilidade fiscal | 2 | Aula | 5 | 5 | Objetiva |
| D56.M06 | Execução e avaliação | 2 | Aula | 5 | 5 | Objetiva |

#### D57 — Auditoria e controle da Administração Pública

Módulos com aula — 5 de 5. Registros de subtópicos — 8.

| ID | Módulo | Subtópicos | Material | Seções | Exemplos | Atividade |
| --- | --- | ---: | --- | ---: | ---: | --- |
| D57.M01 | Controle | 3 | Aula | 5 | 5 | Objetiva |
| D57.M02 | Auditoria | 1 | Aula | 5 | 5 | Objetiva |
| D57.M03 | Planejamento | 1 | Aula | 5 | 5 | Objetiva |
| D57.M04 | Evidências | 2 | Aula | 5 | 5 | Objetiva |
| D57.M05 | Relatórios | 1 | Aula | 5 | 5 | Objetiva |

### Eixo IX — Ética, integridade e políticas públicas

#### D58 — Ética, integridade, transparência e compliance

Módulos com aula — 7 de 7. Registros de subtópicos — 14.

| ID | Módulo | Subtópicos | Material | Seções | Exemplos | Atividade |
| --- | --- | ---: | --- | ---: | ---: | --- |
| D58.M01 | Ética | 1 | Aula | 5 | 5 | Objetiva |
| D58.M02 | Regime funcional | 3 | Aula | 5 | 5 | Objetiva |
| D58.M03 | Integridade | 2 | Aula | 5 | 5 | Objetiva |
| D58.M04 | Transparência | 1 | Aula | 5 | 5 | Objetiva |
| D58.M05 | Privacidade e sigilos | 3 | Aula | 5 | 5 | Objetiva |
| D58.M06 | Ambiente de trabalho | 2 | Aula | 5 | 5 | Objetiva |
| D58.M07 | Compliance setorial | 2 | Aula | 5 | 5 | Objetiva |

#### D59 — Políticas públicas, sustentabilidade e desenvolvimento

Módulos com aula — 7 de 7. Registros de subtópicos — 8.

| ID | Módulo | Subtópicos | Material | Seções | Exemplos | Atividade |
| --- | --- | ---: | --- | ---: | ---: | --- |
| D59.M01 | Fundamentos | 1 | Aula | 5 | 5 | Objetiva |
| D59.M02 | Ciclo | 1 | Aula | 5 | 5 | Objetiva |
| D59.M03 | Federalismo e participação | 1 | Aula | 5 | 5 | Objetiva |
| D59.M04 | Avaliação | 1 | Aula | 5 | 5 | Objetiva |
| D59.M05 | Democracia e direitos | 1 | Aula | 5 | 5 | Objetiva |
| D59.M06 | Políticas setoriais transversais | 2 | Aula | 5 | 5 | Objetiva |
| D59.M07 | Sustentabilidade | 1 | Aula | 5 | 5 | Objetiva |

### Eixo X — Segurança pública e núcleo policial transversal

#### D60 — Segurança pública, legislação policial e fundamentos operacionais conceituais

Módulos com aula — 12 de 12. Registros de subtópicos — 20.

| ID | Módulo | Subtópicos | Material | Seções | Exemplos | Atividade |
| --- | --- | ---: | --- | ---: | ---: | --- |
| D60.M01 | Sistema de segurança | 3 | Aula | 5 | 5 | Objetiva |
| D60.M02 | Legislação institucional | 2 | Aula | 5 | 5 | Objetiva |
| D60.M03 | Criminologia e vitimologia | 1 | Aula | 5 | 5 | Objetiva |
| D60.M04 | Polícia e direitos | 1 | Aula | 5 | 5 | Objetiva |
| D60.M05 | Execução penal | 2 | Aula | 5 | 5 | Objetiva |
| D60.M06 | Leis penais especiais I | 1 | Aula | 5 | 5 | Objetiva |
| D60.M07 | Leis penais especiais II | 2 | Aula | 5 | 5 | Objetiva |
| D60.M08 | Trânsito | 1 | Aula | 5 | 5 | Objetiva |
| D60.M09 | Criminalística conceitual | 2 | Aula | 5 | 5 | Objetiva |
| D60.M10 | Militar | 2 | Aula | 5 | 5 | Objetiva |
| D60.M11 | Defesa civil e saúde | 1 | Aula | 5 | 5 | Objetiva |
| D60.M12 | Integração policial | 2 | Aula | 5 | 5 | Objetiva |
