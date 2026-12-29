# Registro de execução · Aprova Concursos 0.2.0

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
