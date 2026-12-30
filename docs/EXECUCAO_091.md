# Aprova Concursos 0.9.1 · execução e limites

30/12/2026 · [base em main](https://github.com/belemcrizan/aprova_news/commit/3a056526860e93dad0cc1ec27ae0e11654917db5) · [implementação](https://github.com/belemcrizan/aprova_news/commit/a1728e8403aaee92f16f0956ac9435945cc3cfcd) · [plano](PLANO_091.md) · [matriz com 46 critérios](RASTREABILIDADE_091.csv) · [QA](../reports/qa091.json) · [contagens](../reports/coverage091.json) · [capturas](DESIGN_091.md)

## Caminho curto de revisão

1. Na lateral, abra **Teste de habilidades** e selecione Matemática, `D08.M07.T01`. Confirme uma resposta, peça apoio em outra, pause e volte. Confira a recomendação, altere a prioridade e verifique que a atividade não concedeu domínio.
2. Em **Estudo reverso**, procure `D08.M07`. Responda ao par, guarde uma anotação e escolha outra aplicação. O histórico conserva as respostas. A repetição deliberada é identificada. No percurso `D05.M02`, experimente escrever e reescrever.
3. Abra **Federação** em `D37.M05`. Confira a distinção entre União e República e o exemplo de emissão de moeda. Retome o caso pelo filtro **Caso de aula** em Cartões.
4. Em Tribunais, TJSP 2025, pule o primeiro caso do treino inicial. Escolha “Sentença” no segundo. Observe o fundamento do acórdão e confira os exemplos das opções. Experimente montar outro caderno em modo de simulado e deixe respostas em branco. Confira a revisão depois de entregar.
5. Em uma nova prova objetiva, altere a escolha antes de confirmar. Confira o bloqueio após confirmar, o retorno após recarregar e a ausência das soluções até entregar. Experimente ocultar o retorno binário em outra prova. Em **Minha evolução**, escolha uma sessão entregue e reconcilie as contagens com o resumo JSON.

## Escala efetivamente medida

As linhas da tabela usam unidades diferentes. Não some cartões, alternativas ou posições de montagem para anunciar “questões inéditas”. O inventário distingue 2.484 enunciados normalizados em quatro bancos ativos (1.200 + 940 + 190 + 154). O teste compara textos e IDs. Convergência temática, qualidade dos distratores e equivalência de dificuldade exigem análise adicional.

| Frente | Base 0.9.0 | Medição 0.9.1 | Primeira meta, diferença e evidência |
| --- | ---: | ---: | --- |
| Catálogo | 364 módulos | 364 em 60 disciplinas, 10 eixos, 594 tópicos e quatro modos | Preservado. [Cobertura por módulo](COBERTURA.csv) |
| Aulas | 2.999 exemplos principais e 60 curtos | 2.999 principais e 93 curtos | Faltam 3.001 dos 6.000 principais. A exposição foi reorganizada nos 364 módulos. Cinco partes de Federação foram reescritas. [Contagens por matéria em examples.bySubject](../reports/coverage091.json) e [objetivos e fontes](INVENTARIO_PEDAGOGICO_091.csv) |
| Reverso | 60 tópicos, 120 questões | 93 tópicos, 95 pares, 190 questões, 760 motivos | Faltam 501/594 tópicos. Duas variantes extras em porcentagem. A agenda do par é manual. [Grafo](GRAFO_REVERSO_091.csv) |
| Tribunal | 56 questões em 8 edições | 1.200, com 4.650 opções comentadas | Piso de 150 em todas. 1.144 novos itens de uso exclusivo. [Exigências e fontes](COBERTURA_EDITAIS_091.csv) |
| Prova integral de tribunal | 0 | 0/8 | Faltam oito composições integrais com regras e distribuição verificadas. [Lacunas](TRIBUNAIS_091.csv) |
| Simulado geral | 910 itens | 940 itens, 594 famílias, 32 perfis | 30 novos casos e 560 ainda necessários para 1.500. A classificação é editorial. [Origem dos itens](ORIGEM_QUESTOES_091.csv) |
| Distratores no geral | 280/910 itens com motivos individuais | 940/940, com 3.760 motivos de distratores | 630 itens anteriores completados e 30 novos com todos os motivos. [Correções](CORRECOES_091.csv). Qualidade e exemplos por opção no legado ainda demandam revisão. |
| Provas de passagem | 359 módulos, 718 formas | 718 formas, 30.156 posições | 346 módulos ainda têm 7 contextos por forma. [Diversidade](DIVERSIDADE_091.csv) |
| Escrita | 90 propostas no laboratório e 5 oficinas | 90 e 5, mais 5 transferências curtas no reverso, das quais 4 novas | Faltam 90 propostas no laboratório para 180. A reescrita curta usa autoavaliação. |
| Cartões de memória | 618 | 1.571 | Acima de 1.500 por 71. Dos 953 adicionados, 594 são segundos exemplos e 359 são casos de aula. Nenhum conta como questão nova. [Teste de conservação](../tests/memory091.test.js) |
| Nivelamento próprio | Ausente | 154 itens, 462 motivos, 134 tópicos, 104 módulos, 33 matérias, 10 eixos | 460 tópicos ainda sem sondagem. [Recomendação, estoques e assimetrias de nível](TESTE_HABILIDADES_091.md) |
| Estatísticas | Indicadores por atividade | Histórico filtrável, numeradores, denominadores, recomendação e resumo exportável | Sem medida confiável de tempo ativo histórico ou retenção. [Cálculos](ESTATISTICAS_091.md) |

## Tribunais e revisão de conteúdo

| Edição | Mantidos | Novos | Disponíveis | Integrais verificados |
| --- | ---: | ---: | ---: | ---: |
| TJSP 2025 | 7 | 143 | 150 | 0 |
| TJDFT 2022 | 7 | 143 | 150 | 0 |
| TRF3 2024 | 7 | 143 | 150 | 0 |
| TSE e TREs no CPNUJE 2024 | 7 | 143 | 150 | 0 |
| TST 2017 | 7 | 143 | 150 | 0 |
| TRT2 2025 | 7 | 143 | 150 | 0 |
| STJ 2024 | 7 | 143 | 150 | 0 |
| STF 2013 | 7 | 143 | 150 | 0 |

A área saiu do piloto de sete questões em volume e configuração. Cada edição acrescenta 35 casos de linguagem, 8 de Direito e 100 do lote específico de raciocínio ou administração. O programa coberto varia por cargo. As seleções de estudo são parciais, inclusive ao usar o estoque inteiro. Os documentos públicos são referências, sem presumir direito de reprodução ou chancela da banca. Falta comparar cada matriz completa, incluindo retificações, critérios discursivos, duração, correção e gabaritos finais. As referências das edições antigas exigem verificação antes de aplicar a legislação a outro certame.

## Passagem e diversidade

Nas provas objetivas elegíveis, `5 × acertos ≥ 4 × válidas`, com pelo menos 15 válidas. Os limites usuais são 16/20 e 24/30. Brancos válidos contam no denominador, anuladas saem dele. A competência crítica do piloto de Numeração nas matrizes de 30 itens continua exigindo quatro dos cinco itens específicos. Consulta que converte uma prova em treino impede o crédito. A nova política de confirmação só se aplica a novas provas. [Matriz de feedback e migração](FEEDBACK_091.md).

A auditoria monta 359 × 2 × 5 × 3 = 10.770 combinações de módulo, forma, escolaridade e formato, com 280.020 posições verificadas, incluindo repetições entre perfis. Para os 692 cadernos com reuso, a distância até 16/20 é de nove contextos por forma e até 24/30 é de dezessete. São cenários alternativos. Dos 13 módulos restantes, dois têm identificadores individuais de estímulo. Em 11 a coluna fica vazia porque a família, isoladamente, não comprova contextos independentes. Há testes de disjunção literal entre os bancos ativos e as reservas. As 16.172 sinalizações heurísticas da triagem histórica continuam disponíveis para inspeção. Uma sinalização não é por si um erro confirmado.

## Testes e custo local

A base foi reconstruída com 220 testes. Na versão integrada, 262 testes Node passaram, nenhum ignorado. Rodamos cobertura, inventários, auditorias 07, 08, 09 e 091, build, ensaio com histórico, 18 roteiros de navegador nos dois modos e 16 restaurações sintéticas das versões 0.3 a 0.9.1. Em uma rodada intermediária o servidor encontrou arquivos de autoria em gravação. Os dois fluxos de restauração afetados foram repetidos isoladamente antes da rodada final. As expectativas de edição foram atualizadas, as regras antigas permanecem testadas e o teste de tópico sem par mudou porque o caso anterior passou a ter cobertura.

As 228 verificações axe nos estados testados não detectaram violações. Foram usados Node 24.24.0, Python 3.12.16, Chromium 149.0.7827.0, Playwright e axe-core 4.14.1. Isso não certifica acessibilidade ou usabilidade. Faltam sessões presenciais ou remotas consentidas com estudantes, leitores de tela reais e celulares físicos. As [29 imagens](DESIGN_091.md) usam somente perfis sintéticos.

| Indicador | Base | Atual |
| --- | ---: | ---: |
| HTML autônomo em bytes | 4.867.222 | 5.904.578 |
| Abertura offline em ms, mediana / p95 | 284,40 / 408,40 | 362,65 / 606,90 |
| Abertura no servidor local em ms, mediana / p95 | 210,45 / 264,00 | 257,65 / 323,80 |
| Busca no servidor em ms, mediana / p95 | 19,95 / 30,40 | 23,50 / 115,40 |
| Histórico com 359 provas em bytes | 1.130.249 | 1.839.037 |

Os [tempos](../reports/performance091.json) usam uma execução de aquecimento e dez amostras por modo. O p95 corresponde ao máximo nessas dez amostras. O carregamento inicial e a restauração ficaram mais lentos. O histórico maior aumenta a pressão sobre a cota local. O relatório estatístico é reconstruído sob demanda e a arte fica em WebP. Próxima medida recomendada para o servidor é carregar bancos por atividade mantendo o arquivo offline autônomo e reavaliar a representação dos eventos sem perder a reconstituição. O HTML reconstruído da árvore limpa foi idêntico, com SHA-256 `3e7f497e7c2868da1d2a784fda83ef8e0b7524f554fc2918cc55eb46aeaa2f0a`.

O roteiro de execução está no [README](../README.md) e a conferência editorial em [Autoria](AUTORIA_091.md). As contagens históricas das auditorias anteriores continuam restritas aos respectivos bancos. A PR se destina à revisão. Não houve homologação jurídica, validação docente externa, calibração psicométrica com candidatos, merge ou deploy.
