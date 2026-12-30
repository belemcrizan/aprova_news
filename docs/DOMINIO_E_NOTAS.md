# Critérios de domínio · versão 0.5.0

## Decisão por tentativa

Um acesso, uma aula marcada, uma resposta no diagnóstico, um cartão revisado, um treino ou um simulado não concedem crédito. A avaliação objetiva precisa estar encerrada, pertencer ao módulo e ser consistente com o formato, a versão do gerador e a matriz do cargo. A validação do backup reconstitui os itens antes de recalcular o resultado.

| Escolaridade | Itens por nível, de L1 em diante | Mínimo global se todos válidos |
| --- | --- | --- |
| Fundamental incompleto ou completo | 8, 8, 4 | 16 de 20 |
| Médio ou técnico | 5, 7, 10, 6, 2 | 24 de 30 |
| Superior | 5, 5, 5, 5, 4, 4, 2 | 24 de 30 |

O cálculo exige `5 × acertos ≥ 4 × itens válidos`. Uma resposta em branco conta no denominador. Um item anulado sai dele. A interface pode arredondar para exibir o resultado. O cálculo de aprovação usa inteiros. Abaixo de 15 itens válidos no total, ou de cinco em uma competência crítica prevista, a evidência é insuficiente. A versão da prova determina os requisitos adicionais de composição.

| Situação | Efeito |
| --- | --- |
| 15/20 ou 23/30 | Histórico e revisão, sem nova nota de domínio |
| 16/20 ou 24/30 | Aprovação se os requisitos adicionais estiverem satisfeitos |
| 24/30 em Numeração e 3/5 na competência crítica da matriz atual de 30 | Exige rever composição e valor posicional |
| 14 acertos em 14 válidos | Avaliação inconclusiva |
| Aprovação seguida de tentativa insuficiente | Preserva o crédito anterior e mostra a nova tentativa no histórico |
| Melhor resultado em outro perfil | Preserva a tentativa. Para progressão, compara as distribuições de níveis das matrizes. |
| Oficina discursiva | Reavalia o texto na rubrica local. Exige 80/100, ausência de pendência e elegibilidade na origem. O parecer automático é orientativo. |

## Evidências e limites

A função `mastery` considera um registro por módulo, com a melhor fração aprovada compatível. A progressão guiada verifica a cadeia anterior na disciplina. Em modo direto o crédito é individual. O usuário pode refazer uma dificuldade real de uma tentativa anterior mesmo após trocar de modo. A recuperação não libera a sequência.

Os identificadores da origem registram edição, modo, foco e revisão, quando houver. O histórico de versões do plano é necessário para reproduzir o contexto. O simulado registra sua seleção e banca separadamente. A revisão de gabaritos com impacto em tentativas já aplicadas exige migração explícita. A versão atual não é um sistema de certificação antifraude.

Consulte [formas reservadas](ASSESSMENT_SPEC.md), [migração](DATA_MIGRATION.md) e os casos de fronteira em [modes.test.js](../tests/modes.test.js) e [autonomia.py](../tests/autonomia.py).
