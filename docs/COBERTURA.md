# Cobertura editorial do Aprova Concursos

A versão local reúne **14 módulos com aula** entre 364 módulos do catálogo. Há 61 exemplos resolvidos nas aulas, 9 módulos com atividade objetiva e 5 com proposta discursiva. Os **350 módulos somente com ementa** ainda precisam de material didático.

O inventário acompanha os 10 eixos e as 60 disciplinas da [matriz curricular](../data/MASTER_CURRICULUM_CONCURSOS_BRASIL.md), versão 1.0.0. Seus 594 registros de subtópicos descrevem o programa. Um registro pode reunir várias habilidades. Os números abaixo indicam o que foi localizado nos arquivos do projeto. A cobertura pedagógica de cada subtópico permanece por verificar.

## Como usar o inventário

- **Aula** exige objetivo e pelo menos uma seção com título e explicação. A coluna de exemplos conta seções que contêm um problema e sua solução. O texto-modelo da oficina fica fora dessa contagem.
- **Objetiva** indica que o gerador produziu dois itens por nível em 7 níveis e o motor aceitou a estrutura das alternativas no formato de cinco opções. Treino e prova usam o mesmo gerador. A amostra não certifica o gabarito ou a dificuldade.
- **Discursiva** indica uma proposta vinculada à aula, com enunciado e rubrica. A correção automática é estimativa e requer revisão de conteúdo.
- **Ementa** identifica módulos sem aula no registro da interface. O traço na atividade indica ausência de atividade disponível. Os números de subtópicos vêm do catálogo, inclusive quando há somente ementa.
- A disponibilidade se refere ao código-fonte local. O acesso de cada estudante depende da progressão na disciplina. Este inventário não consulta dados de estudo, resultados individuais ou editais externos.

## Resumo por eixo

| Eixo | Módulos | Subtópicos | Com aula | Exemplos | Objetiva | Discursiva | Só ementa |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| I — Linguagens e comunicação | 48 | 136 | 10 | 36 | 5 | 5 | 38 |
| II — Matemática, lógica e análise quantitativa | 50 | 84 | 4 | 25 | 4 | 0 | 46 |
| III — Ciências naturais e conhecimentos escolares | 39 | 59 | 0 | 0 | 0 | 0 | 39 |
| IV — Ciências humanas e realidade brasileira | 44 | 56 | 0 | 0 | 0 | 0 | 44 |
| V — Informática e transformação digital | 27 | 37 | 0 | 0 | 0 | 0 | 27 |
| VI — Direito e fundamentos jurídicos | 64 | 98 | 0 | 0 | 0 | 0 | 64 |
| VII — Administração, gestão e atendimento | 37 | 42 | 0 | 0 | 0 | 0 | 37 |
| VIII — Economia, contabilidade, orçamento e controle | 29 | 40 | 0 | 0 | 0 | 0 | 29 |
| IX — Ética, integridade e políticas públicas | 14 | 22 | 0 | 0 | 0 | 0 | 14 |
| X — Segurança pública e núcleo policial transversal | 12 | 20 | 0 | 0 | 0 | 0 | 12 |
| **Total** | 364 | 594 | 14 | 61 | 9 | 5 | 350 |

## Materiais disponíveis para revisão

| Módulo | Aula | Arquivo-fonte | Seções | Exemplos | Atividade |
| --- | --- | --- | ---: | ---: | --- |
| D01.M01 | Alfabetização e escrita inicial | [portuguese.js](../src/portuguese.js) | 4 | 4 | Objetiva |
| D01.M02 | Fonética e fonologia | [portuguese.js](../src/portuguese.js) | 4 | 4 | Objetiva |
| D01.M03 | Ortografia | [portuguese.js](../src/portuguese.js) | 4 | 4 | Objetiva |
| D02.M01 | Leitura funcional | [reading.js](../src/reading.js) | 4 | 4 | Objetiva |
| D02.M02 | Estrutura e finalidade | [reading.js](../src/reading.js) | 5 | 5 | Objetiva |
| D05.M01 | Planejamento | [writing.js](../src/writing.js) | 3 | 3 | Discursiva |
| D05.M02 | Dissertação | [writing.js](../src/writing.js) | 3 | 3 | Discursiva |
| D05.M03 | Texto expositivo e resposta curta | [writing.js](../src/writing.js) | 3 | 3 | Discursiva |
| D05.M04 | Estudo de caso | [writing.js](../src/writing.js) | 3 | 3 | Discursiva |
| D05.M05 | Revisão e critérios | [writing.js](../src/writing.js) | 3 | 3 | Discursiva |
| D08.M01 | Numeração | [math.js](../src/math.js) | 6 | 6 | Objetiva |
| D08.M02 | Operações | [math.js](../src/math.js) | 6 | 6 | Objetiva |
| D08.M03 | Divisibilidade | [math.js](../src/math.js) | 6 | 6 | Objetiva |
| D08.M04 | Frações e decimais | [math.js](../src/math.js) | 7 | 7 | Objetiva |

### Oficina de escrita

- **D05.M01** · Quem deve publicar o aviso? · Resposta curta · 45 a 90 palavras.
- **D05.M02** · O balcão e o aplicativo · Dissertação argumentativa · 110 a 180 palavras.
- **D05.M03** · Mais atendimentos, melhor resultado? · Exposição comparativa · 60 a 110 palavras.
- **D05.M04** · Qual etapa limita a fila? · Estudo de caso · 105 a 185 palavras.
- **D05.M05** · Uma queda que exige revisão · Nota técnica revisada · 125 a 220 palavras.

## Pendências para o autor

- **Produzir aulas e atividades.** As 350 ementas sem aula reúnem 558 registros curriculares. Há 56 disciplinas inteiras nessa situação. Priorize a sequência prevista no edital de interesse.
- **Dar continuidade às disciplinas iniciadas.** Próximas aulas por sequência — D01.M04 — Acentuação • D02.M03 — Gêneros e multimodalidade • D08.M05 — Potências e raízes.
- **Revisar cada objetivo.** Os 14 módulos com aula correspondem a 36 registros de subtópicos no catálogo. Desdobre cada registro em objetivos e vincule a cada objetivo uma explicação, um exemplo resolvido, um exercício de treino e uma questão independente de prova. Só então registre a revisão editorial.
- **Vincular os itens ao currículo.** Em D01.M01, D01.M02, D01.M03, D02.M01, D02.M02, a amostra incluiu itens sem identificador de subtópico válido do próprio módulo. Confira o vínculo no gerador e sua preservação nas tentativas.
- **Revisar as provas.** Os 9 módulos com questões objetivas ainda não identificam competências críticas no material. Defina quais competências exigem corte próprio e confira a quantidade de itens por competência em cada escolaridade. Audite duas formas independentes de cada prova, as justificativas e os distratores.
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

Módulos com aula — 3 de 15. Registros de subtópicos — 57.

| ID | Módulo | Subtópicos | Material | Seções | Exemplos | Atividade |
| --- | --- | ---: | --- | ---: | ---: | --- |
| D01.M01 | Alfabetização e escrita inicial | 4 | Aula | 4 | 4 | Objetiva |
| D01.M02 | Fonética e fonologia | 4 | Aula | 4 | 4 | Objetiva |
| D01.M03 | Ortografia | 5 | Aula | 4 | 4 | Objetiva |
| D01.M04 | Acentuação | 2 | Ementa | 0 | 0 | — |
| D01.M05 | Estrutura das palavras | 4 | Ementa | 0 | 0 | — |
| D01.M06 | Classes nominais | 5 | Ementa | 0 | 0 | — |
| D01.M07 | Pronomes | 4 | Ementa | 0 | 0 | — |
| D01.M08 | Verbos | 4 | Ementa | 0 | 0 | — |
| D01.M09 | Classes invariáveis | 2 | Ementa | 0 | 0 | — |
| D01.M10 | Sintaxe simples | 6 | Ementa | 0 | 0 | — |
| D01.M11 | Sintaxe composta | 5 | Ementa | 0 | 0 | — |
| D01.M12 | Concordância | 2 | Ementa | 0 | 0 | — |
| D01.M13 | Regência e crase | 4 | Ementa | 0 | 0 | — |
| D01.M14 | Pontuação | 3 | Ementa | 0 | 0 | — |
| D01.M15 | Semântica e reescrita | 3 | Ementa | 0 | 0 | — |

#### D02 — Interpretação e compreensão textual

Módulos com aula — 2 de 8. Registros de subtópicos — 21.

| ID | Módulo | Subtópicos | Material | Seções | Exemplos | Atividade |
| --- | --- | ---: | --- | ---: | ---: | --- |
| D02.M01 | Leitura funcional | 2 | Aula | 4 | 4 | Objetiva |
| D02.M02 | Estrutura e finalidade | 2 | Aula | 5 | 5 | Objetiva |
| D02.M03 | Gêneros e multimodalidade | 3 | Ementa | 0 | 0 | — |
| D02.M04 | Coesão | 2 | Ementa | 0 | 0 | — |
| D02.M05 | Coerência | 2 | Ementa | 0 | 0 | — |
| D02.M06 | Inferência e pragmática | 2 | Ementa | 0 | 0 | — |
| D02.M07 | Argumentação | 3 | Ementa | 0 | 0 | — |
| D02.M08 | Estilo e comunicação | 5 | Ementa | 0 | 0 | — |

#### D03 — Literatura brasileira e portuguesa

Módulos com aula — 0 de 5. Registros de subtópicos — 16.

| ID | Módulo | Subtópicos | Material | Seções | Exemplos | Atividade |
| --- | --- | ---: | --- | ---: | ---: | --- |
| D03.M01 | Teoria literária | 4 | Ementa | 0 | 0 | — |
| D03.M02 | Portugal | 3 | Ementa | 0 | 0 | — |
| D03.M03 | Brasil colonial e imperial | 2 | Ementa | 0 | 0 | — |
| D03.M04 | Brasil republicano | 3 | Ementa | 0 | 0 | — |
| D03.M05 | Leitura crítica | 4 | Ementa | 0 | 0 | — |

#### D04 — Redação oficial e comunicação institucional

Módulos com aula — 0 de 5. Registros de subtópicos — 11.

| ID | Módulo | Subtópicos | Material | Seções | Exemplos | Atividade |
| --- | --- | ---: | --- | ---: | ---: | --- |
| D04.M01 | Fundamentos | 1 | Ementa | 0 | 0 | — |
| D04.M02 | Padrão ofício | 3 | Ementa | 0 | 0 | — |
| D04.M03 | Tratamento | 2 | Ementa | 0 | 0 | — |
| D04.M04 | Expedientes administrativos | 2 | Ementa | 0 | 0 | — |
| D04.M05 | Comunicação digital e técnica normativa | 3 | Ementa | 0 | 0 | — |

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

Módulos com aula — 0 de 5. Registros de subtópicos — 10.

| ID | Módulo | Subtópicos | Material | Seções | Exemplos | Atividade |
| --- | --- | ---: | --- | ---: | ---: | --- |
| D06.M01 | Base lexical | 2 | Ementa | 0 | 0 | — |
| D06.M02 | Gramática nominal | 1 | Ementa | 0 | 0 | — |
| D06.M03 | Verbos | 1 | Ementa | 0 | 0 | — |
| D06.M04 | Conectores | 3 | Ementa | 0 | 0 | — |
| D06.M05 | Leitura instrumental | 3 | Ementa | 0 | 0 | — |

#### D07 — Língua Espanhola

Módulos com aula — 0 de 5. Registros de subtópicos — 7.

| ID | Módulo | Subtópicos | Material | Seções | Exemplos | Atividade |
| --- | --- | ---: | --- | ---: | ---: | --- |
| D07.M01 | Vocabulário | 1 | Ementa | 0 | 0 | — |
| D07.M02 | Morfologia nominal | 1 | Ementa | 0 | 0 | — |
| D07.M03 | Verbos | 1 | Ementa | 0 | 0 | — |
| D07.M04 | Sintaxe e ortografia | 2 | Ementa | 0 | 0 | — |
| D07.M05 | Leitura instrumental | 2 | Ementa | 0 | 0 | — |

### Eixo II — Matemática, lógica e análise quantitativa

#### D08 — Matemática fundamental

Módulos com aula — 4 de 8. Registros de subtópicos — 12.

| ID | Módulo | Subtópicos | Material | Seções | Exemplos | Atividade |
| --- | --- | ---: | --- | ---: | ---: | --- |
| D08.M01 | Numeração | 1 | Aula | 6 | 6 | Objetiva |
| D08.M02 | Operações | 2 | Aula | 6 | 6 | Objetiva |
| D08.M03 | Divisibilidade | 1 | Aula | 6 | 6 | Objetiva |
| D08.M04 | Frações e decimais | 1 | Aula | 7 | 7 | Objetiva |
| D08.M05 | Potências e raízes | 1 | Ementa | 0 | 0 | — |
| D08.M06 | Grandezas e dinheiro | 3 | Ementa | 0 | 0 | — |
| D08.M07 | Proporcionalidade | 1 | Ementa | 0 | 0 | — |
| D08.M08 | Geometria elementar | 2 | Ementa | 0 | 0 | — |

#### D09 — Matemática intermediária e avançada

Módulos com aula — 0 de 9. Registros de subtópicos — 17.

| ID | Módulo | Subtópicos | Material | Seções | Exemplos | Atividade |
| --- | --- | ---: | --- | ---: | ---: | --- |
| D09.M01 | Conjuntos numéricos e álgebra | 2 | Ementa | 0 | 0 | — |
| D09.M02 | Equações e inequações | 1 | Ementa | 0 | 0 | — |
| D09.M03 | Funções | 3 | Ementa | 0 | 0 | — |
| D09.M04 | Sequências | 3 | Ementa | 0 | 0 | — |
| D09.M05 | Geometria plana | 1 | Ementa | 0 | 0 | — |
| D09.M06 | Trigonometria e analítica | 2 | Ementa | 0 | 0 | — |
| D09.M07 | Geometria espacial | 2 | Ementa | 0 | 0 | — |
| D09.M08 | Matrizes e sistemas | 1 | Ementa | 0 | 0 | — |
| D09.M09 | Extensão de edital | 2 | Ementa | 0 | 0 | — |

#### D10 — Raciocínio lógico matemático

Módulos com aula — 0 de 5. Registros de subtópicos — 10.

| ID | Módulo | Subtópicos | Material | Seções | Exemplos | Atividade |
| --- | --- | ---: | --- | ---: | ---: | --- |
| D10.M01 | Conjuntos | 1 | Ementa | 0 | 0 | — |
| D10.M02 | Proposições | 4 | Ementa | 0 | 0 | — |
| D10.M03 | Equivalências | 2 | Ementa | 0 | 0 | — |
| D10.M04 | Predicados e argumentos | 1 | Ementa | 0 | 0 | — |
| D10.M05 | Problemas | 2 | Ementa | 0 | 0 | — |

#### D11 — Raciocínio lógico verbal, espacial e abstrato

Módulos com aula — 0 de 4. Registros de subtópicos — 6.

| ID | Módulo | Subtópicos | Material | Seções | Exemplos | Atividade |
| --- | --- | ---: | --- | ---: | ---: | --- |
| D11.M01 | Padrões | 1 | Ementa | 0 | 0 | — |
| D11.M02 | Relações | 2 | Ementa | 0 | 0 | — |
| D11.M03 | Visualização | 1 | Ementa | 0 | 0 | — |
| D11.M04 | Raciocínio crítico | 2 | Ementa | 0 | 0 | — |

#### D12 — Matemática financeira

Módulos com aula — 0 de 5. Registros de subtópicos — 8.

| ID | Módulo | Subtópicos | Material | Seções | Exemplos | Atividade |
| --- | --- | ---: | --- | ---: | ---: | --- |
| D12.M01 | Capital e taxas | 2 | Ementa | 0 | 0 | — |
| D12.M02 | Capitalização | 1 | Ementa | 0 | 0 | — |
| D12.M03 | Descontos | 2 | Ementa | 0 | 0 | — |
| D12.M04 | Séries e amortização | 1 | Ementa | 0 | 0 | — |
| D12.M05 | Decisão financeira | 2 | Ementa | 0 | 0 | — |

#### D13 — Probabilidade e análise combinatória

Módulos com aula — 0 de 4. Registros de subtópicos — 6.

| ID | Módulo | Subtópicos | Material | Seções | Exemplos | Atividade |
| --- | --- | ---: | --- | ---: | ---: | --- |
| D13.M01 | Contagem | 1 | Ementa | 0 | 0 | — |
| D13.M02 | Eventos | 1 | Ementa | 0 | 0 | — |
| D13.M03 | Condicional | 2 | Ementa | 0 | 0 | — |
| D13.M04 | Variáveis aleatórias | 2 | Ementa | 0 | 0 | — |

#### D14 — Estatística descritiva

Módulos com aula — 0 de 5. Registros de subtópicos — 11.

| ID | Módulo | Subtópicos | Material | Seções | Exemplos | Atividade |
| --- | --- | ---: | --- | ---: | ---: | --- |
| D14.M01 | Dados e amostras | 2 | Ementa | 0 | 0 | — |
| D14.M02 | Visualização | 3 | Ementa | 0 | 0 | — |
| D14.M03 | Centralidade | 2 | Ementa | 0 | 0 | — |
| D14.M04 | Dispersão e posição | 2 | Ementa | 0 | 0 | — |
| D14.M05 | Associação | 2 | Ementa | 0 | 0 | — |

#### D15 — Estatística inferencial

Módulos com aula — 0 de 6. Registros de subtópicos — 9.

| ID | Módulo | Subtópicos | Material | Seções | Exemplos | Atividade |
| --- | --- | ---: | --- | ---: | ---: | --- |
| D15.M01 | Amostragem | 1 | Ementa | 0 | 0 | — |
| D15.M02 | Distribuições amostrais | 2 | Ementa | 0 | 0 | — |
| D15.M03 | Estimação | 1 | Ementa | 0 | 0 | — |
| D15.M04 | Testes | 1 | Ementa | 0 | 0 | — |
| D15.M05 | Modelos | 2 | Ementa | 0 | 0 | — |
| D15.M06 | Extensões inferenciais de edital | 2 | Ementa | 0 | 0 | — |

#### D16 — Análise e interpretação de dados

Módulos com aula — 0 de 4. Registros de subtópicos — 5.

| ID | Módulo | Subtópicos | Material | Seções | Exemplos | Atividade |
| --- | --- | ---: | --- | ---: | ---: | --- |
| D16.M01 | Leitura | 1 | Ementa | 0 | 0 | — |
| D16.M02 | Comparação | 1 | Ementa | 0 | 0 | — |
| D16.M03 | Qualidade | 1 | Ementa | 0 | 0 | — |
| D16.M04 | Análise aplicada | 2 | Ementa | 0 | 0 | — |

### Eixo III — Ciências naturais e conhecimentos escolares

#### D17 — Ciências gerais

Módulos com aula — 0 de 5. Registros de subtópicos — 6.

| ID | Módulo | Subtópicos | Material | Seções | Exemplos | Atividade |
| --- | --- | ---: | --- | ---: | ---: | --- |
| D17.M01 | Método científico | 2 | Ementa | 0 | 0 | — |
| D17.M02 | Matéria e energia | 1 | Ementa | 0 | 0 | — |
| D17.M03 | Terra | 1 | Ementa | 0 | 0 | — |
| D17.M04 | Astronomia | 1 | Ementa | 0 | 0 | — |
| D17.M05 | Vida e sociedade | 1 | Ementa | 0 | 0 | — |

#### D18 — Física

Módulos com aula — 0 de 9. Registros de subtópicos — 12.

| ID | Módulo | Subtópicos | Material | Seções | Exemplos | Atividade |
| --- | --- | ---: | --- | ---: | ---: | --- |
| D18.M01 | Medição e vetores | 1 | Ementa | 0 | 0 | — |
| D18.M02 | Cinemática | 1 | Ementa | 0 | 0 | — |
| D18.M03 | Dinâmica e energia | 2 | Ementa | 0 | 0 | — |
| D18.M04 | Estática e gravitação | 2 | Ementa | 0 | 0 | — |
| D18.M05 | Fluidos | 1 | Ementa | 0 | 0 | — |
| D18.M06 | Termologia | 1 | Ementa | 0 | 0 | — |
| D18.M07 | Ondas e óptica | 2 | Ementa | 0 | 0 | — |
| D18.M08 | Eletricidade e magnetismo | 1 | Ementa | 0 | 0 | — |
| D18.M09 | Física moderna | 1 | Ementa | 0 | 0 | — |

#### D19 — Química

Módulos com aula — 0 de 8. Registros de subtópicos — 12.

| ID | Módulo | Subtópicos | Material | Seções | Exemplos | Atividade |
| --- | --- | ---: | --- | ---: | ---: | --- |
| D19.M01 | Matéria | 1 | Ementa | 0 | 0 | — |
| D19.M02 | Estrutura atômica | 1 | Ementa | 0 | 0 | — |
| D19.M03 | Ligações | 2 | Ementa | 0 | 0 | — |
| D19.M04 | Reações | 1 | Ementa | 0 | 0 | — |
| D19.M05 | Soluções e equilíbrio | 1 | Ementa | 0 | 0 | — |
| D19.M06 | Inorgânica e eletroquímica | 2 | Ementa | 0 | 0 | — |
| D19.M07 | Orgânica | 2 | Ementa | 0 | 0 | — |
| D19.M08 | Aplicações ambientais | 2 | Ementa | 0 | 0 | — |

#### D20 — Biologia

Módulos com aula — 0 de 6. Registros de subtópicos — 9.

| ID | Módulo | Subtópicos | Material | Seções | Exemplos | Atividade |
| --- | --- | ---: | --- | ---: | ---: | --- |
| D20.M01 | Citologia | 1 | Ementa | 0 | 0 | — |
| D20.M02 | Genética | 1 | Ementa | 0 | 0 | — |
| D20.M03 | Evolução | 1 | Ementa | 0 | 0 | — |
| D20.M04 | Diversidade | 2 | Ementa | 0 | 0 | — |
| D20.M05 | Fisiologia humana | 2 | Ementa | 0 | 0 | — |
| D20.M06 | Botânica e zoologia | 2 | Ementa | 0 | 0 | — |

#### D21 — Meio ambiente e ecologia

Módulos com aula — 0 de 6. Registros de subtópicos — 10.

| ID | Módulo | Subtópicos | Material | Seções | Exemplos | Atividade |
| --- | --- | ---: | --- | ---: | ---: | --- |
| D21.M01 | Ecossistemas | 1 | Ementa | 0 | 0 | — |
| D21.M02 | Ciclos e biomas | 2 | Ementa | 0 | 0 | — |
| D21.M03 | Impactos | 2 | Ementa | 0 | 0 | — |
| D21.M04 | Conservação | 1 | Ementa | 0 | 0 | — |
| D21.M05 | Política ambiental | 3 | Ementa | 0 | 0 | — |
| D21.M06 | Energia e clima | 1 | Ementa | 0 | 0 | — |

#### D22 — Saúde, higiene e qualidade de vida

Módulos com aula — 0 de 5. Registros de subtópicos — 10.

| ID | Módulo | Subtópicos | Material | Seções | Exemplos | Atividade |
| --- | --- | ---: | --- | ---: | ---: | --- |
| D22.M01 | Saúde coletiva | 2 | Ementa | 0 | 0 | — |
| D22.M02 | Higiene e prevenção | 1 | Ementa | 0 | 0 | — |
| D22.M03 | Qualidade de vida | 2 | Ementa | 0 | 0 | — |
| D22.M04 | SUS | 2 | Ementa | 0 | 0 | — |
| D22.M05 | Segurança ocupacional e acidentes | 3 | Ementa | 0 | 0 | — |

### Eixo IV — Ciências humanas e realidade brasileira

#### D23 — História Geral

Módulos com aula — 0 de 6. Registros de subtópicos — 8.

| ID | Módulo | Subtópicos | Material | Seções | Exemplos | Atividade |
| --- | --- | ---: | --- | ---: | ---: | --- |
| D23.M01 | Antiguidade | 1 | Ementa | 0 | 0 | — |
| D23.M02 | Medievo | 1 | Ementa | 0 | 0 | — |
| D23.M03 | Modernidade | 1 | Ementa | 0 | 0 | — |
| D23.M04 | Revoluções | 1 | Ementa | 0 | 0 | — |
| D23.M05 | Século XX | 1 | Ementa | 0 | 0 | — |
| D23.M06 | Contemporaneidade | 3 | Ementa | 0 | 0 | — |

#### D24 — História do Brasil

Módulos com aula — 0 de 6. Registros de subtópicos — 6.

| ID | Módulo | Subtópicos | Material | Seções | Exemplos | Atividade |
| --- | --- | ---: | --- | ---: | ---: | --- |
| D24.M01 | Povos originários e colonização | 1 | Ementa | 0 | 0 | — |
| D24.M02 | Independência e Império | 1 | Ementa | 0 | 0 | — |
| D24.M03 | República até 1930 | 1 | Ementa | 0 | 0 | — |
| D24.M04 | Era Vargas e 1946–1964 | 1 | Ementa | 0 | 0 | — |
| D24.M05 | Regime militar e redemocratização | 1 | Ementa | 0 | 0 | — |
| D24.M06 | Nova República | 1 | Ementa | 0 | 0 | — |

#### D25 — Geografia Geral

Módulos com aula — 0 de 5. Registros de subtópicos — 5.

| ID | Módulo | Subtópicos | Material | Seções | Exemplos | Atividade |
| --- | --- | ---: | --- | ---: | ---: | --- |
| D25.M01 | Cartografia | 1 | Ementa | 0 | 0 | — |
| D25.M02 | Geografia física | 1 | Ementa | 0 | 0 | — |
| D25.M03 | População | 1 | Ementa | 0 | 0 | — |
| D25.M04 | Economia espacial | 1 | Ementa | 0 | 0 | — |
| D25.M05 | Geopolítica | 1 | Ementa | 0 | 0 | — |

#### D26 — Geografia do Brasil

Módulos com aula — 0 de 5. Registros de subtópicos — 6.

| ID | Módulo | Subtópicos | Material | Seções | Exemplos | Atividade |
| --- | --- | ---: | --- | ---: | ---: | --- |
| D26.M01 | Território | 1 | Ementa | 0 | 0 | — |
| D26.M02 | Domínios naturais | 1 | Ementa | 0 | 0 | — |
| D26.M03 | População | 1 | Ementa | 0 | 0 | — |
| D26.M04 | Economia | 2 | Ementa | 0 | 0 | — |
| D26.M05 | Ambiente e planejamento | 1 | Ementa | 0 | 0 | — |

#### D27 — História e geografia regional e municipal

Módulos com aula — 0 de 5. Registros de subtópicos — 6.

| ID | Módulo | Subtópicos | Material | Seções | Exemplos | Atividade |
| --- | --- | ---: | --- | ---: | ---: | --- |
| D27.M01 | Identidade local | 1 | Ementa | 0 | 0 | — |
| D27.M02 | Território e cartografia | 1 | Ementa | 0 | 0 | — |
| D27.M03 | Economia e população | 1 | Ementa | 0 | 0 | — |
| D27.M04 | Instituições e serviços | 1 | Ementa | 0 | 0 | — |
| D27.M05 | Cultura e atualidades | 2 | Ementa | 0 | 0 | — |

#### D28 — Filosofia e Sociologia

Módulos com aula — 0 de 4. Registros de subtópicos — 4.

| ID | Módulo | Subtópicos | Material | Seções | Exemplos | Atividade |
| --- | --- | ---: | --- | ---: | ---: | --- |
| D28.M01 | Filosofia | 1 | Ementa | 0 | 0 | — |
| D28.M02 | Filosofia política | 1 | Ementa | 0 | 0 | — |
| D28.M03 | Sociologia | 1 | Ementa | 0 | 0 | — |
| D28.M04 | Transformações sociais | 1 | Ementa | 0 | 0 | — |

#### D29 — Atualidades e geopolítica

Módulos com aula — 0 de 7. Registros de subtópicos — 11.

| ID | Módulo | Subtópicos | Material | Seções | Exemplos | Atividade |
| --- | --- | ---: | --- | ---: | ---: | --- |
| D29.M01 | Política e instituições | 2 | Ementa | 0 | 0 | — |
| D29.M02 | Economia e sociedade | 1 | Ementa | 0 | 0 | — |
| D29.M03 | Ciência e tecnologia | 2 | Ementa | 0 | 0 | — |
| D29.M04 | Ambiente | 1 | Ementa | 0 | 0 | — |
| D29.M05 | Mundo e cultura | 2 | Ementa | 0 | 0 | — |
| D29.M06 | Cultura, artes e esportes | 2 | Ementa | 0 | 0 | — |
| D29.M07 | Literacia informacional | 1 | Ementa | 0 | 0 | — |

#### D30 — Cidadania, diversidade e inclusão

Módulos com aula — 0 de 6. Registros de subtópicos — 10.

| ID | Módulo | Subtópicos | Material | Seções | Exemplos | Atividade |
| --- | --- | ---: | --- | ---: | ---: | --- |
| D30.M01 | Cidadania | 1 | Ementa | 0 | 0 | — |
| D30.M02 | Igualdade | 1 | Ementa | 0 | 0 | — |
| D30.M03 | Grupos e direitos | 2 | Ementa | 0 | 0 | — |
| D30.M04 | Acessibilidade | 2 | Ementa | 0 | 0 | — |
| D30.M05 | Libras e comunicação acessível | 2 | Ementa | 0 | 0 | — |
| D30.M06 | Normas | 2 | Ementa | 0 | 0 | — |

### Eixo V — Informática e transformação digital

#### D31 — Informática fundamental

Módulos com aula — 0 de 4. Registros de subtópicos — 4.

| ID | Módulo | Subtópicos | Material | Seções | Exemplos | Atividade |
| --- | --- | ---: | --- | ---: | ---: | --- |
| D31.M01 | Hardware | 1 | Ementa | 0 | 0 | — |
| D31.M02 | Dados e unidades | 1 | Ementa | 0 | 0 | — |
| D31.M03 | Software | 1 | Ementa | 0 | 0 | — |
| D31.M04 | Operação | 1 | Ementa | 0 | 0 | — |

#### D32 — Sistemas operacionais e aplicativos

Módulos com aula — 0 de 5. Registros de subtópicos — 9.

| ID | Módulo | Subtópicos | Material | Seções | Exemplos | Atividade |
| --- | --- | ---: | --- | ---: | ---: | --- |
| D32.M01 | Windows e Linux | 3 | Ementa | 0 | 0 | — |
| D32.M02 | Texto | 1 | Ementa | 0 | 0 | — |
| D32.M03 | Planilhas | 1 | Ementa | 0 | 0 | — |
| D32.M04 | Apresentação | 1 | Ementa | 0 | 0 | — |
| D32.M05 | Outros aplicativos | 3 | Ementa | 0 | 0 | — |

#### D33 — Ferramentas de produtividade e colaboração

Módulos com aula — 0 de 4. Registros de subtópicos — 4.

| ID | Módulo | Subtópicos | Material | Seções | Exemplos | Atividade |
| --- | --- | ---: | --- | ---: | ---: | --- |
| D33.M01 | E-mail | 1 | Ementa | 0 | 0 | — |
| D33.M02 | Calendários e reuniões | 1 | Ementa | 0 | 0 | — |
| D33.M03 | Nuvem colaborativa | 1 | Ementa | 0 | 0 | — |
| D33.M04 | Fluxos digitais | 1 | Ementa | 0 | 0 | — |

#### D34 — Internet, redes e computação em nuvem

Módulos com aula — 0 de 4. Registros de subtópicos — 5.

| ID | Módulo | Subtópicos | Material | Seções | Exemplos | Atividade |
| --- | --- | ---: | --- | ---: | ---: | --- |
| D34.M01 | Redes | 1 | Ementa | 0 | 0 | — |
| D34.M02 | Protocolos | 2 | Ementa | 0 | 0 | — |
| D34.M03 | Web | 1 | Ementa | 0 | 0 | — |
| D34.M04 | Nuvem | 1 | Ementa | 0 | 0 | — |

#### D35 — Segurança da informação e privacidade

Módulos com aula — 0 de 5. Registros de subtópicos — 7.

| ID | Módulo | Subtópicos | Material | Seções | Exemplos | Atividade |
| --- | --- | ---: | --- | ---: | ---: | --- |
| D35.M01 | Princípios | 1 | Ementa | 0 | 0 | — |
| D35.M02 | Ameaças | 2 | Ementa | 0 | 0 | — |
| D35.M03 | Proteção | 1 | Ementa | 0 | 0 | — |
| D35.M04 | Continuidade | 1 | Ementa | 0 | 0 | — |
| D35.M05 | Privacidade | 2 | Ementa | 0 | 0 | — |

#### D36 — Dados, inteligência artificial e governo digital

Módulos com aula — 0 de 5. Registros de subtópicos — 8.

| ID | Módulo | Subtópicos | Material | Seções | Exemplos | Atividade |
| --- | --- | ---: | --- | ---: | ---: | --- |
| D36.M01 | Dados | 2 | Ementa | 0 | 0 | — |
| D36.M02 | Análise | 1 | Ementa | 0 | 0 | — |
| D36.M03 | IA | 1 | Ementa | 0 | 0 | — |
| D36.M04 | Governo digital | 1 | Ementa | 0 | 0 | — |
| D36.M05 | Lógica computacional e governança | 3 | Ementa | 0 | 0 | — |

### Eixo VI — Direito e fundamentos jurídicos

#### D37 — Direito Constitucional

Módulos com aula — 0 de 12. Registros de subtópicos — 16.

| ID | Módulo | Subtópicos | Material | Seções | Exemplos | Atividade |
| --- | --- | ---: | --- | ---: | ---: | --- |
| D37.M01 | Teoria constitucional | 1 | Ementa | 0 | 0 | — |
| D37.M02 | Fundamentos | 1 | Ementa | 0 | 0 | — |
| D37.M03 | Direitos fundamentais | 2 | Ementa | 0 | 0 | — |
| D37.M04 | Direitos sociais e políticos | 1 | Ementa | 0 | 0 | — |
| D37.M05 | Federação | 1 | Ementa | 0 | 0 | — |
| D37.M06 | Administração | 1 | Ementa | 0 | 0 | — |
| D37.M07 | Legislativo | 2 | Ementa | 0 | 0 | — |
| D37.M08 | Executivo | 1 | Ementa | 0 | 0 | — |
| D37.M09 | Judiciário e justiça | 2 | Ementa | 0 | 0 | — |
| D37.M10 | Defesa e segurança | 1 | Ementa | 0 | 0 | — |
| D37.M11 | Ordens econômica e social | 1 | Ementa | 0 | 0 | — |
| D37.M12 | Controle constitucional | 2 | Ementa | 0 | 0 | — |

#### D38 — Direito Administrativo

Módulos com aula — 0 de 11. Registros de subtópicos — 17.

| ID | Módulo | Subtópicos | Material | Seções | Exemplos | Atividade |
| --- | --- | ---: | --- | ---: | ---: | --- |
| D38.M01 | Regime jurídico | 2 | Ementa | 0 | 0 | — |
| D38.M02 | Organização | 1 | Ementa | 0 | 0 | — |
| D38.M03 | Atos | 2 | Ementa | 0 | 0 | — |
| D38.M04 | Poderes | 1 | Ementa | 0 | 0 | — |
| D38.M05 | Agentes | 1 | Ementa | 0 | 0 | — |
| D38.M06 | Processo administrativo | 2 | Ementa | 0 | 0 | — |
| D38.M07 | Responsabilidade estatal | 1 | Ementa | 0 | 0 | — |
| D38.M08 | Serviços públicos | 1 | Ementa | 0 | 0 | — |
| D38.M09 | Contratações | 2 | Ementa | 0 | 0 | — |
| D38.M10 | Controle e improbidade | 3 | Ementa | 0 | 0 | — |
| D38.M11 | Bens e intervenção | 1 | Ementa | 0 | 0 | — |

#### D39 — Direito Penal

Módulos com aula — 0 de 6. Registros de subtópicos — 9.

| ID | Módulo | Subtópicos | Material | Seções | Exemplos | Atividade |
| --- | --- | ---: | --- | ---: | ---: | --- |
| D39.M01 | Princípios e lei | 2 | Ementa | 0 | 0 | — |
| D39.M02 | Teoria do crime | 1 | Ementa | 0 | 0 | — |
| D39.M03 | Ilicitude e culpabilidade | 1 | Ementa | 0 | 0 | — |
| D39.M04 | Concurso e consequências | 1 | Ementa | 0 | 0 | — |
| D39.M05 | Parte especial | 2 | Ementa | 0 | 0 | — |
| D39.M06 | Leis especiais | 2 | Ementa | 0 | 0 | — |

#### D40 — Direito Processual Penal

Módulos com aula — 0 de 6. Registros de subtópicos — 8.

| ID | Módulo | Subtópicos | Material | Seções | Exemplos | Atividade |
| --- | --- | ---: | --- | ---: | ---: | --- |
| D40.M01 | Fundamentos | 1 | Ementa | 0 | 0 | — |
| D40.M02 | Investigação | 2 | Ementa | 0 | 0 | — |
| D40.M03 | Ação penal | 1 | Ementa | 0 | 0 | — |
| D40.M04 | Jurisdição e atos | 1 | Ementa | 0 | 0 | — |
| D40.M05 | Provas | 2 | Ementa | 0 | 0 | — |
| D40.M06 | Cautelares e execução | 1 | Ementa | 0 | 0 | — |

#### D41 — Direitos Humanos

Módulos com aula — 0 de 6. Registros de subtópicos — 8.

| ID | Módulo | Subtópicos | Material | Seções | Exemplos | Atividade |
| --- | --- | ---: | --- | ---: | ---: | --- |
| D41.M01 | Fundamentos | 1 | Ementa | 0 | 0 | — |
| D41.M02 | Sistema ONU | 1 | Ementa | 0 | 0 | — |
| D41.M03 | Sistema interamericano | 1 | Ementa | 0 | 0 | — |
| D41.M04 | Incorporação | 1 | Ementa | 0 | 0 | — |
| D41.M05 | Proteção de vulnerabilizados | 2 | Ementa | 0 | 0 | — |
| D41.M06 | Segurança e custódia | 2 | Ementa | 0 | 0 | — |

#### D42 — Noções de Direito Civil e Processual Civil

Módulos com aula — 0 de 6. Registros de subtópicos — 8.

| ID | Módulo | Subtópicos | Material | Seções | Exemplos | Atividade |
| --- | --- | ---: | --- | ---: | ---: | --- |
| D42.M01 | LINDB e pessoas | 1 | Ementa | 0 | 0 | — |
| D42.M02 | Bens e fatos | 1 | Ementa | 0 | 0 | — |
| D42.M03 | Obrigações | 1 | Ementa | 0 | 0 | — |
| D42.M04 | Direitos privados | 2 | Ementa | 0 | 0 | — |
| D42.M05 | Processo | 1 | Ementa | 0 | 0 | — |
| D42.M06 | Acesso à justiça | 2 | Ementa | 0 | 0 | — |

#### D43 — Noções de Direito do Trabalho e Previdenciário

Módulos com aula — 0 de 5. Registros de subtópicos — 9.

| ID | Módulo | Subtópicos | Material | Seções | Exemplos | Atividade |
| --- | --- | ---: | --- | ---: | ---: | --- |
| D43.M01 | Relações laborais | 1 | Ementa | 0 | 0 | — |
| D43.M02 | Direitos | 1 | Ementa | 0 | 0 | — |
| D43.M03 | Processo trabalhista | 2 | Ementa | 0 | 0 | — |
| D43.M04 | Seguridade | 2 | Ementa | 0 | 0 | — |
| D43.M05 | Benefícios | 3 | Ementa | 0 | 0 | — |

#### D44 — Noções de Direito Tributário e Financeiro

Módulos com aula — 0 de 5. Registros de subtópicos — 6.

| ID | Módulo | Subtópicos | Material | Seções | Exemplos | Atividade |
| --- | --- | ---: | --- | ---: | ---: | --- |
| D44.M01 | Sistema tributário | 1 | Ementa | 0 | 0 | — |
| D44.M02 | Espécies | 1 | Ementa | 0 | 0 | — |
| D44.M03 | Obrigação | 1 | Ementa | 0 | 0 | — |
| D44.M04 | Crédito | 1 | Ementa | 0 | 0 | — |
| D44.M05 | Financeiro | 2 | Ementa | 0 | 0 | — |

#### D45 — Legislação especial e institucional

Módulos com aula — 0 de 7. Registros de subtópicos — 17.

| ID | Módulo | Subtópicos | Material | Seções | Exemplos | Atividade |
| --- | --- | ---: | --- | ---: | ---: | --- |
| D45.M01 | Federal | 2 | Ementa | 0 | 0 | — |
| D45.M02 | Transparência e dados | 2 | Ementa | 0 | 0 | — |
| D45.M03 | Estados e DF | 3 | Ementa | 0 | 0 | — |
| D45.M04 | Municípios | 2 | Ementa | 0 | 0 | — |
| D45.M05 | Entidades e poderes | 2 | Ementa | 0 | 0 | — |
| D45.M06 | Direito eleitoral geral | 4 | Ementa | 0 | 0 | — |
| D45.M07 | Normas transversais | 2 | Ementa | 0 | 0 | — |

### Eixo VII — Administração, gestão e atendimento

#### D46 — Administração Geral

Módulos com aula — 0 de 5. Registros de subtópicos — 6.

| ID | Módulo | Subtópicos | Material | Seções | Exemplos | Atividade |
| --- | --- | ---: | --- | ---: | ---: | --- |
| D46.M01 | Fundamentos e teorias | 1 | Ementa | 0 | 0 | — |
| D46.M02 | PODC | 2 | Ementa | 0 | 0 | — |
| D46.M03 | Estrutura | 1 | Ementa | 0 | 0 | — |
| D46.M04 | Estratégia | 1 | Ementa | 0 | 0 | — |
| D46.M05 | Decisão | 1 | Ementa | 0 | 0 | — |

#### D47 — Administração Pública e governança

Módulos com aula — 0 de 5. Registros de subtópicos — 5.

| ID | Módulo | Subtópicos | Material | Seções | Exemplos | Atividade |
| --- | --- | ---: | --- | ---: | ---: | --- |
| D47.M01 | Modelos | 1 | Ementa | 0 | 0 | — |
| D47.M02 | Governança | 1 | Ementa | 0 | 0 | — |
| D47.M03 | Organização e serviço | 1 | Ementa | 0 | 0 | — |
| D47.M04 | Regulação | 1 | Ementa | 0 | 0 | — |
| D47.M05 | Gestão pública | 1 | Ementa | 0 | 0 | — |

#### D48 — Gestão de pessoas e comportamento organizacional

Módulos com aula — 0 de 5. Registros de subtópicos — 6.

| ID | Módulo | Subtópicos | Material | Seções | Exemplos | Atividade |
| --- | --- | ---: | --- | ---: | ---: | --- |
| D48.M01 | Pessoas | 1 | Ementa | 0 | 0 | — |
| D48.M02 | Desempenho | 1 | Ementa | 0 | 0 | — |
| D48.M03 | Comportamento | 1 | Ementa | 0 | 0 | — |
| D48.M04 | Cultura e mudança | 1 | Ementa | 0 | 0 | — |
| D48.M05 | Ética e diversidade | 2 | Ementa | 0 | 0 | — |

#### D49 — Gestão de materiais, patrimônio e logística

Módulos com aula — 0 de 6. Registros de subtópicos — 8.

| ID | Módulo | Subtópicos | Material | Seções | Exemplos | Atividade |
| --- | --- | ---: | --- | ---: | ---: | --- |
| D49.M01 | Materiais | 1 | Ementa | 0 | 0 | — |
| D49.M02 | Estoques | 1 | Ementa | 0 | 0 | — |
| D49.M03 | Compras | 2 | Ementa | 0 | 0 | — |
| D49.M04 | Almoxarifado | 1 | Ementa | 0 | 0 | — |
| D49.M05 | Patrimônio | 1 | Ementa | 0 | 0 | — |
| D49.M06 | Logística | 2 | Ementa | 0 | 0 | — |

#### D50 — Arquivologia e gestão documental

Módulos com aula — 0 de 6. Registros de subtópicos — 7.

| ID | Módulo | Subtópicos | Material | Seções | Exemplos | Atividade |
| --- | --- | ---: | --- | ---: | ---: | --- |
| D50.M01 | Fundamentos | 1 | Ementa | 0 | 0 | — |
| D50.M02 | Classificação | 1 | Ementa | 0 | 0 | — |
| D50.M03 | Protocolo | 2 | Ementa | 0 | 0 | — |
| D50.M04 | Avaliação | 1 | Ementa | 0 | 0 | — |
| D50.M05 | Preservação | 1 | Ementa | 0 | 0 | — |
| D50.M06 | Gestão eletrônica | 1 | Ementa | 0 | 0 | — |

#### D51 — Atendimento ao público e rotinas administrativas

Módulos com aula — 0 de 5. Registros de subtópicos — 5.

| ID | Módulo | Subtópicos | Material | Seções | Exemplos | Atividade |
| --- | --- | ---: | --- | ---: | ---: | --- |
| D51.M01 | Atendimento | 1 | Ementa | 0 | 0 | — |
| D51.M02 | Inclusão | 1 | Ementa | 0 | 0 | — |
| D51.M03 | Conflitos e qualidade | 1 | Ementa | 0 | 0 | — |
| D51.M04 | Rotinas | 1 | Ementa | 0 | 0 | — |
| D51.M05 | Usuários | 1 | Ementa | 0 | 0 | — |

#### D52 — Gestão de projetos, processos, qualidade e riscos

Módulos com aula — 0 de 5. Registros de subtópicos — 5.

| ID | Módulo | Subtópicos | Material | Seções | Exemplos | Atividade |
| --- | --- | ---: | --- | ---: | ---: | --- |
| D52.M01 | Processos | 1 | Ementa | 0 | 0 | — |
| D52.M02 | Projetos | 1 | Ementa | 0 | 0 | — |
| D52.M03 | Ágil | 1 | Ementa | 0 | 0 | — |
| D52.M04 | Qualidade | 1 | Ementa | 0 | 0 | — |
| D52.M05 | Riscos | 1 | Ementa | 0 | 0 | — |

### Eixo VIII — Economia, contabilidade, orçamento e controle

#### D53 — Economia e sistema financeiro

Módulos com aula — 0 de 7. Registros de subtópicos — 10.

| ID | Módulo | Subtópicos | Material | Seções | Exemplos | Atividade |
| --- | --- | ---: | --- | ---: | ---: | --- |
| D53.M01 | Microeconomia | 1 | Ementa | 0 | 0 | — |
| D53.M02 | Consumidor e firma | 2 | Ementa | 0 | 0 | — |
| D53.M03 | Mercados e falhas | 2 | Ementa | 0 | 0 | — |
| D53.M04 | Macroeconomia | 1 | Ementa | 0 | 0 | — |
| D53.M05 | Economia internacional | 1 | Ementa | 0 | 0 | — |
| D53.M06 | Economia brasileira | 1 | Ementa | 0 | 0 | — |
| D53.M07 | SFN e finanças | 2 | Ementa | 0 | 0 | — |

#### D54 — Contabilidade Geral

Módulos com aula — 0 de 6. Registros de subtópicos — 7.

| ID | Módulo | Subtópicos | Material | Seções | Exemplos | Atividade |
| --- | --- | ---: | --- | ---: | ---: | --- |
| D54.M01 | Fundamentos | 1 | Ementa | 0 | 0 | — |
| D54.M02 | Escrituração | 1 | Ementa | 0 | 0 | — |
| D54.M03 | Mensuração | 1 | Ementa | 0 | 0 | — |
| D54.M04 | Demonstrações | 1 | Ementa | 0 | 0 | — |
| D54.M05 | Operações contábeis | 2 | Ementa | 0 | 0 | — |
| D54.M06 | Análise | 1 | Ementa | 0 | 0 | — |

#### D55 — Contabilidade Pública

Módulos com aula — 0 de 5. Registros de subtópicos — 7.

| ID | Módulo | Subtópicos | Material | Seções | Exemplos | Atividade |
| --- | --- | ---: | --- | ---: | ---: | --- |
| D55.M01 | Fundamentos | 1 | Ementa | 0 | 0 | — |
| D55.M02 | PCASP | 1 | Ementa | 0 | 0 | — |
| D55.M03 | Patrimônio | 1 | Ementa | 0 | 0 | — |
| D55.M04 | Demonstrações | 2 | Ementa | 0 | 0 | — |
| D55.M05 | Relatórios e controles | 2 | Ementa | 0 | 0 | — |

#### D56 — Administração Financeira e Orçamentária

Módulos com aula — 0 de 6. Registros de subtópicos — 8.

| ID | Módulo | Subtópicos | Material | Seções | Exemplos | Atividade |
| --- | --- | ---: | --- | ---: | ---: | --- |
| D56.M01 | Orçamento | 1 | Ementa | 0 | 0 | — |
| D56.M02 | Receita | 1 | Ementa | 0 | 0 | — |
| D56.M03 | Despesa | 1 | Ementa | 0 | 0 | — |
| D56.M04 | Créditos | 1 | Ementa | 0 | 0 | — |
| D56.M05 | Responsabilidade fiscal | 2 | Ementa | 0 | 0 | — |
| D56.M06 | Execução e avaliação | 2 | Ementa | 0 | 0 | — |

#### D57 — Auditoria e controle da Administração Pública

Módulos com aula — 0 de 5. Registros de subtópicos — 8.

| ID | Módulo | Subtópicos | Material | Seções | Exemplos | Atividade |
| --- | --- | ---: | --- | ---: | ---: | --- |
| D57.M01 | Controle | 3 | Ementa | 0 | 0 | — |
| D57.M02 | Auditoria | 1 | Ementa | 0 | 0 | — |
| D57.M03 | Planejamento | 1 | Ementa | 0 | 0 | — |
| D57.M04 | Evidências | 2 | Ementa | 0 | 0 | — |
| D57.M05 | Relatórios | 1 | Ementa | 0 | 0 | — |

### Eixo IX — Ética, integridade e políticas públicas

#### D58 — Ética, integridade, transparência e compliance

Módulos com aula — 0 de 7. Registros de subtópicos — 14.

| ID | Módulo | Subtópicos | Material | Seções | Exemplos | Atividade |
| --- | --- | ---: | --- | ---: | ---: | --- |
| D58.M01 | Ética | 1 | Ementa | 0 | 0 | — |
| D58.M02 | Regime funcional | 3 | Ementa | 0 | 0 | — |
| D58.M03 | Integridade | 2 | Ementa | 0 | 0 | — |
| D58.M04 | Transparência | 1 | Ementa | 0 | 0 | — |
| D58.M05 | Privacidade e sigilos | 3 | Ementa | 0 | 0 | — |
| D58.M06 | Ambiente de trabalho | 2 | Ementa | 0 | 0 | — |
| D58.M07 | Compliance setorial | 2 | Ementa | 0 | 0 | — |

#### D59 — Políticas públicas, sustentabilidade e desenvolvimento

Módulos com aula — 0 de 7. Registros de subtópicos — 8.

| ID | Módulo | Subtópicos | Material | Seções | Exemplos | Atividade |
| --- | --- | ---: | --- | ---: | ---: | --- |
| D59.M01 | Fundamentos | 1 | Ementa | 0 | 0 | — |
| D59.M02 | Ciclo | 1 | Ementa | 0 | 0 | — |
| D59.M03 | Federalismo e participação | 1 | Ementa | 0 | 0 | — |
| D59.M04 | Avaliação | 1 | Ementa | 0 | 0 | — |
| D59.M05 | Democracia e direitos | 1 | Ementa | 0 | 0 | — |
| D59.M06 | Políticas setoriais transversais | 2 | Ementa | 0 | 0 | — |
| D59.M07 | Sustentabilidade | 1 | Ementa | 0 | 0 | — |

### Eixo X — Segurança pública e núcleo policial transversal

#### D60 — Segurança pública, legislação policial e fundamentos operacionais conceituais

Módulos com aula — 0 de 12. Registros de subtópicos — 20.

| ID | Módulo | Subtópicos | Material | Seções | Exemplos | Atividade |
| --- | --- | ---: | --- | ---: | ---: | --- |
| D60.M01 | Sistema de segurança | 3 | Ementa | 0 | 0 | — |
| D60.M02 | Legislação institucional | 2 | Ementa | 0 | 0 | — |
| D60.M03 | Criminologia e vitimologia | 1 | Ementa | 0 | 0 | — |
| D60.M04 | Polícia e direitos | 1 | Ementa | 0 | 0 | — |
| D60.M05 | Execução penal | 2 | Ementa | 0 | 0 | — |
| D60.M06 | Leis penais especiais I | 1 | Ementa | 0 | 0 | — |
| D60.M07 | Leis penais especiais II | 2 | Ementa | 0 | 0 | — |
| D60.M08 | Trânsito | 1 | Ementa | 0 | 0 | — |
| D60.M09 | Criminalística conceitual | 2 | Ementa | 0 | 0 | — |
| D60.M10 | Militar | 2 | Ementa | 0 | 0 | — |
| D60.M11 | Defesa civil e saúde | 1 | Ementa | 0 | 0 | — |
| D60.M12 | Integração policial | 2 | Ementa | 0 | 0 | — |
