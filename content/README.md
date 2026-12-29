# Como editar as aulas da expansão

A unidade de autoria é o módulo do [currículo](../data/MASTER_CURRICULUM_CONCURSOS_BRASIL.md). Consulte o [inventário](../docs/COBERTURA.csv) para localizar os arquivos de uma aula e da questão reservada. O aplicativo usa os arquivos locais. Textos dos estudantes não integram esses dados.

## Aula

Os arquivos `.txt` usam UTF-8. Mantenha uma linha de abertura `@ID|introdução` e cinco linhas com cinco campos separados por `|`. A ordem das partes define os identificadores P01 a P05 e a posição dos links de revisão.

| Campo | Uso | Como revisar |
| --- | --- | --- |
| Conceito ou resultado | Título, resposta, alvo principal do treino | Verifique se apenas uma das cinco respostas cabe na pista e no exemplo. |
| Pista | Explicação e exercício de reconhecimento | Em cálculos, escreva outra expressão com o mesmo resultado. Preserve unidade, base e arredondamento. |
| Caso | Exemplo resolvido e atividade de aplicação | Inclua os dados necessários. Identifique contextos hipotéticos. |
| Resolução | Correção comentada e análise válida | Refaça a operação ou mostre o fundamento e as exceções. |
| Equívoco | Diagnóstico comentado e análise incorreta | Exija um erro demonstrável. Não use uma afirmação ambígua ou válida em outra interpretação plausível. |

Além das cinco linhas, a introdução explica o critério de decisão. O aquecimento retoma uma pista e oferece três respostas. A própria aula apresenta o erro típico explicitamente identificado, ao lado do raciocínio para corrigi-lo.

## Questão reservada à prova

Em `.casos`, cada linha tem nove campos. Use a ordem `ID|enunciado|correta|alternativa 2|alternativa 3|alternativa 4|alternativa 5|resolução|orientação`. O motor embaralha as opções ou sorteia uma proposta para julgamento. O enunciado deve fazer sentido mesmo diante de apenas uma resposta proposta. Evite referências a letras, “todas as anteriores”, figuras externas e regras temporais sem recorte.

O caso C01 é oferecido no nível 3 da primeira prova. Se apareceu na última tentativa, o motor seleciona outra atividade para aquela posição. O caso pode reaparecer em uma tentativa posterior. As demais questões são variações que usam as cinco partes do módulo. Não conte permutações, apresentação com quatro ou cinco opções ou certo/errado como novas questões independentes.

## Operações da prática e da avaliação

| Faixa | Tarefa |
| --- | --- |
| L1 | Identificar um conceito ou resultado pelo enunciado, ou reconhecer a pista correspondente. |
| L2 | Associar duas descrições a dois resultados, mantendo a ordem. |
| L3 | Aplicar duas regras em casos ou resolver um caso novo quando previsto na prova. |
| L4 | Combinar três descrições e contextos e conferir a ordem. |
| L5 | Julgar três associações com respostas propostas. |
| L6 | Avaliar três justificativas com equívocos específicos. |
| L7 | Analisar quatro casos, alternando resultados e justificativas. |

Essas faixas descrevem operações e carga de comparação. É preciso medir dificuldade com estudantes e revisar se o conteúdo exige o mesmo raciocínio das provas de cada banca. Uma sequência mais longa pode apenas exigir mais atenção. A escolaridade seleciona a matriz de itens documentada no [README](../README.md).

## Verificação antes de integrar

1. Examine cada resolução sem consultar o gabarito. Verifique todas as combinações de respostas e distratores. Use as fontes da área e confira a data de corte e a jurisdição.
2. Execute `npm test`, `npm run coverage`, `node scripts/coverage.mjs --check` e `npm run build`. A compilação rejeita IDs desconhecidos, ausência de material, colisões com a base, casos repetidos e alternativas idênticas.
3. Faça o percurso de teclado, voz e zoom de [acessibilidade](../docs/ACESSIBILIDADE.md). Confirme também o fluxo de exportar, recarregar, importar e retomar.
4. Preserve o contrato das tentativas antigas. Ao alterar os campos, a ordem das opções, as fontes de uma questão ou o gerador, mantenha a edição anterior para reconstituição ou ofereça migração validada. A versão compacta atual referencia o conteúdo da edição 0.3.0.
5. Não promova uma aula a publicação editorial apenas porque compilou. Registre no inventário a revisão de objetivos, fontes, independência dos itens e acessibilidade. A versão atual mantém a sinalização de piloto.

## Aprofundamentos e banco de simulados

A pasta `trilhas/` usa UTF-8 e uma linha por registro. O separador é `|`. Não use esse caractere dentro de um campo. Os arquivos de texto seguem a ordem abaixo.

```text
id do subtópico|objetivo|explicação|caso 1|solução 1|caso 2|solução 2|enunciado|correta|distrator 1|distrator 2|distrator 3|distrator 4|resolução|nível
```

Os arquivos `.extra` acrescentam problemas aos registros existentes.

```text
id do subtópico|enunciado|correta|distrator 1|distrator 2|distrator 3|distrator 4|resolução|nível
```

- O ID inicial é `.Q1`. Nesta edição, cada problema adicional recebe o sufixo `.X` seguido pelo nível. Ao ampliar para mais de um extra do mesmo nível no mesmo registro, crie um ID explícito e preserve os anteriores.
- A família inicial coincide com o registro. Uma mesma questão em outra ordem, outro formato ou outra banca continua a ser o mesmo item. Registre uma alteração de gabarito ou conteúdo como nova revisão, com estratégia de leitura das tentativas antigas.
- A explicação precisa fazer sentido com cinco, quatro ou duas opções. Evite mencionar a posição na lista. No julgamento pode aparecer apenas um dos distratores como proposta. Informe a norma, o recorte temporal, as unidades e os pressupostos indispensáveis no próprio enunciado.
- O primeiro exercício associa uma solução ao caso correspondente. Os casos precisam tratar de situações suficientemente diferentes para distinguir as respostas. A segunda resolução deve explicar os passos para quem tenta resolver sozinho.
- O compilador valida os campos, o vínculo com a matriz, os IDs, a distinção entre alternativas, a presença das referências de formato e os enunciados repetidos. A distinção de maiúsculas e minúsculas é preservada nas alternativas, pois há exercícios de ortografia.
- Gere os índices com `npm run coverage`. Confira as alterações em `docs/SUBTOPICOS.csv`, `docs/COBERTURA.csv` e `docs/BANCAS.md`. Execute os testes e o empacotamento descritos no [README](../README.md). A revisão de conteúdo continua necessária.
