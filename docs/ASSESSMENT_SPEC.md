# Provas de passagem reservadas · 0.5.0

Este registro descreve as duas primeiras reservas, preservadas na versão 0.6.0. Veja [as especificações dos outros 357 módulos](PROVAS_06.md) e o inventário consolidado.

## Contrato do piloto

D01.M04 (Acentuação) e D08.M07 (Proporcionalidade) têm dois cadernos autorais de uso exclusivo na passagem. A forma AP5-A é usada na primeira prova nova do módulo e AP5-B na seguinte. Uma troca de escolaridade, edital, formato ou modo não limpa o histórico. O controle de exposição considera as tentativas registradas. O descarte de uma tentativa sem entrega não comprova exposição nem produz domínio.

A terceira tentativa e as posteriores permanecem disponíveis pelo piloto clássico, identificado antes do início. É possível rever situações nessa etapa. O aplicativo não apresenta a terceira prova como um terceiro caderno independente. Provas abertas na versão anterior continuam no gerador da versão de origem. Um caderno abandonado, o treino, os cartões e o simulado não concedem nota.

| Matriz | L1 | L2 | L3 | L4 | L5 | L6 | L7 | Itens por prova | Acertos necessários sem anulação |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Fundamental incompleto e completo | 8 | 8 | 4 | 0 | 0 | 0 | 0 | 20 | 16 |
| Médio e técnico | 5 | 7 | 10 | 6 | 2 | 0 | 0 | 30 | 24 |
| Superior | 5 | 5 | 5 | 5 | 4 | 4 | 2 | 30 | 24 |
| Reserva por forma e módulo | 8 | 8 | 10 | 6 | 4 | 4 | 2 | 42 | — |

Cada reserva usa o maior tamanho exigido em cada faixa pelas matrizes. São **84 itens por módulo e 168 no conjunto**. A forma de 20 deixa 22 itens da reserva sem uso e a de 30 deixa 12. A escolha de 4 ou 5 alternativas ou de julgamento muda a apresentação. O enunciado e o ID editorial permanecem iguais. As questões não integram o banco de simulados. O formato de julgamento usa a resposta proposta e as instruções do motor comum.

Cada matriz inclui as cinco partes da aula. O critério global permanece `5 × acertos ≥ 4 × válidos`, com brancos no total, anulados excluídos e mínimo de 15 válidos. A perda de uma parte ou nível obrigatório impede a decisão. Nenhum dos dois pilotos atribui corte crítico novo. O critério adicional de Numeração continua no motor original. O modo livre pode dar acesso à avaliação avançada sem conceder nota a nenhum módulo anterior.

## Fontes e autoria

- **IBGE-APM-2025-ANEXO-II**. FGV, IBGE, agente de pesquisa e mapeamento. O [edital 04/2025, anexo II](https://conhecimento.fgv.br/sites/default/files/concursos/-pss_apm_2025-minuta_edital_v1.8-final_14.11-1.pdf) inclui proporcionalidade, porcentagens e medidas em Raciocínio Lógico Matemático, além de escala em Geografia. O [caderno branco, tipo 1, manhã, página 7](https://conhecimento.fgv.br/sites/default/files/concursos/agente-de-pesquisa-e-mapeamento-apm-tipo-1.pdf#page=7) foi consultado nas questões 34 e 36 para identificar leitura de escala e comparação percentual. Os casos novos trabalham também reconstrução de bases, restrições inteiras e relações entre taxas.
- **AO-1990-BR-BASES-VIII-XIII**. O [Decreto 6.583/2008, anexo I](https://www.planalto.gov.br/ccivil_03/_ato2007-2010/2008/decreto/d6583.htm) promulga o acordo ortográfico usado para o recorte brasileiro. Consultar as bases VIII e IX para terminações, flexões e diferenciais, X para hiatos e casos especiais, XI para antepenúltima sílaba e XIII para derivados. Como referência de demanda, o [caderno de São Lourenço da Mata, FGV, Professor de Língua Portuguesa, tipo 1, página 12](https://conhecimento.fgv.br/sites/default/files/concursos/professor-de-lingua-portuguesacns202-tipo-1.pdf#page=12) compara justificativas de acentuação na questão 45. Aqui só se aproveita a habilidade transversal de identificar e aplicar a regra.

Consultas em 29/12/2026. Uso documental e temático. Os textos, alternativas, resoluções e chaves locais são autorais. Não há reprodução de cadernos ou gabaritos oficiais, atribuição de licença de terceiros ou equivalência com prova de cargo específico.

## Auditoria e revisão

Em `src/forms.js`, cada linha tem chave de forma e posição, seção, operação, comando, resposta correta, resolução e quatro pares de distrator e justificativa. A identificação das famílias usa a descrição da operação, sem sufixo de forma, posição ou variante. `auditForms` rejeita colisões de ID, família e texto normalizado, além de opções repetidas ou sem comentário. O ID curricular de seção mantém a recuperação do motor antigo. A chave `skill` preserva o título legado, inclusive quando numérico, enquanto `objective` identifica a habilidade por extenso. A classificação L1–L7 é editorial.

O roteiro `node --test tests/forms.test.js` confere as reservas, testa colisões propositais, cruza os textos com exemplos e simulados, percorre todos os planos e formatos, verifica fronteiras, anulação de seção, retomada, restauração compacta e preservação do gerador anterior. Para os problemas de otimização inteira, a solução é checada por busca exaustiva de combinações admissíveis.

O detector de famílias compara rótulos e textos. Não prova que duas estratégias sejam psicometricamente independentes. A revisão docente precisa conferir a proximidade entre conceitos, a equivalência de dificuldade entre A e B, a suficiência individual dos comandos em julgamento e o comportamento dos distratores. A repetição de regras de uma mesma disciplina é intencional e não comprova variedade de raciocínios por si só. Os demais 357 módulos objetivos ainda dependem dos bancos anteriores. A expansão requer novos recortes, soluções, controle de exposição e revisão humana antes de declarar validação externa.
