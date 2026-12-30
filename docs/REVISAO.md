# Revisão de conteúdo e dificuldade

## Atualização de 0.5.0

O método abaixo permanece a referência do lote original. Os [simulados](SIMULADOS.md) passaram a 770 itens por acréscimo de 80 casos autorais. Cada caso novo pertence a uma das famílias já existentes. Os 168 itens das [formas reservadas](ASSESSMENT_SPEC.md) têm finalidade distinta. O ajuste local por banca não constitui calibração psicométrica. O piloto dos [cartões](FLASHCARDS.md) usa uma agenda própria.

Para revisar um item, registre ID, versão, finalidade, habilidade, família, demanda de raciocínio esperada e fonte com data. Resolva sem consultar a chave. Confronte o resultado e cada alternativa com o enunciado, teste as permutações e registre evidências. Revise clareza, leitura por voz, linguagem inclusiva, possibilidade de mais de uma resposta e exposição em treinos. Registre quem revisou, parecer, pendência e versão corrigida. Uma mudança de chave requer uma decisão de compatibilidade com o histórico antes da publicação.

## Método e acervo de partida · 0.4.0

## O que o estudante encontra

O [mapa de subtópicos](SUBTOPICOS.csv) relaciona cada registro curricular a uma habilidade observável, um texto de apoio, dois casos resolvidos e ao menos um enunciado de simulado. A tela mostra a ementa original, os pré-requisitos da disciplina, uma estimativa de leitura, o exercício de identificação, o espaço para resolver o segundo caso, a explicação e a autoavaliação. O tempo estimado inclui três minutos para a atividade e um minuto por grupo de até 120 palavras. Não há cronômetro.

Por exemplo, em D08.M07.T01, o estudante identifica a base de cada porcentagem e confere o efeito de aplicar transformações sucessivas. O laboratório permite prever o resultado, mudar valores e comparar o cálculo com a previsão. A questão dirigida combina grandezas em outra situação. Uma resposta a esse exercício não substitui a avaliação de Proporcionalidade.

A matriz agrupa vários conceitos na mesma linha. Um foco por linha significa cobertura de registros. A avaliação independente de todos os conceitos, exceções e objetivos secundários continua pendente. Uma fonte de uma disciplina orienta a consulta e pode abranger apenas parte da aula.

## Construção de uma rodada

1. O aplicativo consulta a escolaridade e o histórico local. A escolha da banca seleciona um dos [32 recortes documentados](BANCAS.md). O objetivo é praticar a apresentação e a pontuação indicadas. Não há reprodução de provas protegidas.
2. A seleção considera módulos liberados no perfil atual. Pode ser restrita a um eixo ou a um único subtópico. Rodadas têm 1, 5, 10, 20 ou 30 questões, até uma por família. Por precaução, itens do mesmo registro compartilham a família. Estruturas de raciocínio semelhantes entre registros ainda precisam de análise editorial.
3. A prioridade segue um ciclo de cinco posições. Busca-se o alvo, um nível abaixo, um acima e duas vezes o alvo. Os extremos são limitados a L1 e L7. Sem item na faixa, o algoritmo escolhe o mais próximo e mostra a distribuição antes da confirmação. O aluno pode mudar a escolha. Um banco insuficiente para o tamanho solicitado impede o início e indica quantos itens cabem.
4. A escolha é reproduzível pela semente. Dentro da mesma distância, famílias sem contato anterior têm preferência. Por padrão, um item visto não volta, inclusive em outra banca. Autorizar repetições mantém preferência por itens novos. O histórico identifica repetições pelo ID.
5. Em múltipla escolha, a alternativa correta acompanha três ou quatro distratores. Em julgamento, o aplicativo apresenta uma resposta proposta e pede avaliar se ela atende ao comando. A proposta pode estar errada. A regra vale também para enunciados que pedem identificar a exceção.
6. A tentativa grava versão, perfil, escolaridade, foco, eixo, alvo, semente, IDs, ordem, revisão, verificação de reprodução, posição, escolhas e horários. O navegador reconstrói o gabarito e recalcula a nota. A verificação detecta divergências de conteúdo e formato em cópias locais. Não é uma garantia antifraude. Os gabaritos ficam no arquivo offline.
7. Uma rodada em andamento pode ser retomada. A confirmação encerra as escolhas. O relatório separa acertos, erros, brancos, pontos líquidos, matérias e resolução de cada questão. O banco de simulados permanece separado do histórico das avaliações de passagem.

## Como interpretar a dificuldade

O nível de cada item foi estimado a partir das operações necessárias na resolução. O alvo do estudante é uma sugestão pessoal de prática. Os níveis dos itens permanecem estáveis quando o aluno acerta ou erra.

| Nível | Operação que orientou a classificação |
| --- | --- |
| L1 · Fundacional | Reconhecer uma informação, unidade ou termo com apoio explícito. |
| L2 · Básico | Aplicar uma regra direta e separar um exemplo de um erro frequente. |
| L3 · Intermediário | Escolher o procedimento e combinar dados ou condições simples. |
| L4 · Avançado | Encadear etapas, distinguir premissas e conferir a consequência. |
| L5 · Difícil | Resolver uma situação com exceção, informação concorrente ou restrição adicional. |
| L6 · Especialista | Coordenar relações dependentes ou distinguir explicações tecnicamente plausíveis. |
| L7 · Extremo | Integrar vários critérios, justificar a conclusão e testar uma interpretação concorrente. |

O início sugerido é L2 no fundamental, L3 no médio e técnico e L4 no superior. O ajuste mantém histórico por combinação de banca e escolaridade. O aluno pode escolher outro nível a qualquer momento.

O histórico considera apenas a primeira exposição de cada família no banco, entre todas as bancas, incluindo brancos. Para ajustar o alvo, a tentativa também precisa ter o alvo sugerido, ficar a até um nível dele na questão considerada e ter sido iniciada fora da prática dirigida. A escolha manual do mesmo alvo sugerido é elegível. A prática dirigida entra no resumo de primeiros contatos por nível, sem alterar o alvo. A contagem pode ficar incompleta se não houver famílias novas na faixa.

| Formato | Reduz um nível | Mantém | Sobe um nível |
| --- | --- | --- | --- |
| Quatro ou cinco alternativas | 0 a 5 | 6 ou 7 | 8 a 10 |
| Julgamento certo ou errado | 0 a 6 | 7 ou 8 | 9 ou 10 |

Cada bloco requer dez observações elegíveis. O ajuste só afeta a próxima seleção. O limite extra no julgamento é uma decisão pedagógica devido à maior probabilidade de acerto ao acaso. Não equivale a uma nota oficial ou a uma estimativa psicométrica da banca. Brancos têm valor zero. A nota líquida negativa em uma simulação com desconto é possível. O corte de progressão de **80%** continua valendo apenas para a avaliação do módulo, com os critérios específicos já existentes.

## Pendências e critérios para a próxima revisão

| Prioridade | Trabalho | Evidência para concluir |
| --- | --- | --- |
| 1 | Revisar os 594 focos e as 770 questões de simulado e as reservas de prova com docentes e especialistas por área. | Registrar data, responsável, fonte aplicável, versão e justificativa individual para cada distrator. Recalcular itens quantitativos e confrontar normas com a data do edital. |
| 2 | Desdobrar conceitos agrupados e verificar independência entre exemplos, treino, recuperação, simulado e passagem. | Mapa de objetivos secundários e famílias verificadas, com exercícios autônomos e duas formas independentes por matriz. Manter o piloto enquanto houver lacunas. |
| 3 | Verificar a experiência com estudantes que usam tecnologia assistiva. | Evidências de leitura e navegação com pessoas, incluindo contas, acentuação, releitura, correção e fluxo de retomada. |
| 4 | Ampliar os recortes documentais por organizadora. | Cargo, versão, retificações, distribuição por matéria, pesos e tempos validados no edital selecionado. |
| 5 | Estimar dificuldade e discriminação quando houver dados apropriados. | Coleta consentida e minimizada, primeiras respostas independentes, tamanho e composição da amostra, incerteza, análise dos distratores e verificação de viés. |

Os testes automatizados cobrem consistência, reprodução e comportamento. Não há coleta de respostas externas, atribuição de revisão humana, garantia de equivalência com concursos reais ou previsão de aprovação.
