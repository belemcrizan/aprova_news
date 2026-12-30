# Roteiro de validação e próximos lotes

A edição 0.6.0 entrega um piloto funcional. Os critérios integrais de 1.0 continuam em aberto. Cada linha traz uma verificação reproduzível e uma limitação ou próximo passo. Consulte [a execução medida](EXECUCAO.md), [a cobertura por módulo](COBERTURA.csv) e [o registro estruturado](../reports/progress.json).

| Lote | Critérios | Evidência local | Próximo passo |
| --- | --- | --- | --- |
| AP5-001 | E01, G01 | `coverage.mjs --check`, inventário e `compatibilidade.py` com três versões | Manter histórico sintético versionado para mudanças de gerador. |
| AP5-002 | E02, G09 | `modes.test.js` e `autonomia.py` testam acesso, troca e retomada | Ampliar testes em navegadores e plataformas móveis reais. |
| AP5-003 | E03, G05, G11 | `engine.test.js`, `pilot.test.js` e `modes.test.js` testam cortes, repetições, pendência e matriz | Verificar novas competências críticas por disciplina com revisão pedagógica. |
| AP5-004 | E04, G07 | `autonomia.py` salva e retifica plano, alterna filtros e restaura as revisões | Aprofundar cobertura por exigência e tratar novas versões oficiais. |
| AP5-005 | E05, G07, G08 | `corpus.test.js` e `additional.test.js` conferem os dez recortes | Conferir pesos da UFPR, esclarecer a questão 22 da UFERSA e revisar vigência e direitos antes de ampliar o uso das fontes. |
| AP5-006 | E06, G05, G06 | `forms.test.js` e `reserves.test.js` cobrem as duas formas dos 359 módulos objetivos | Resolver cada forma às cegas com revisão independente. Ampliar a diversidade de situações nas 348 aulas com tarefas compostas. |
| AP5-006 | E07, G04 | `calibration.test.js` e `corpus.test.js` cobrem formatos, filtros, esgotamento e pontuação | Revisar os 200 itens dos dez recortes e conferir blocos e pesos antes de liberar simulados completos por cargo. |
| AP5-007 | E08, G04 | `memory.test.js` cobre agenda, retomada, importação, exportação e desfazer | Ampliar cartões de recuperação inéditos e medir retenção com consentimento. |
| AP5-008 | E09, G09 | `modes.test.js` e `autonomia.py` cobrem calendário, prioridades e pergunta opcional | Refinar o diagnóstico por pré-requisito e distinguir erros recentes dos já recuperados. |
| AP5-011 e 012 | E10, G02, G03, G06 | `SUBTOPICOS.csv` preserva a habilidade de foco de cada registro | Desdobrar conceitos agrupados, acrescentar exemplos, laboratórios e revisar rubricas por objetivo. |
| AP5-013 | E11, G10 | `acessibilidade.py`, `autonomia.py` e `axe.py`, em Chromium | Testar com leitores de tela, usuários reais, diferentes dispositivos e zoom do navegador. |
| AP5-013 | E12, G11, G12 | `rehearsal.mjs`, `compatibilidade.py`, build local e servidor | Ensaiar carga contínua, cotas e recuo em ambiente homologado. Hospedagem depende de autorização. |

### Sequência sugerida

1. **AP5-009.** Rever os 24 cartões autorais e os 594 derivados, incluir novos casos de recuperação e verificar intervalos sem perder avaliações anteriores.
2. **AP5-010.** Começar com um dos dez recortes que já têm questões, mapear a diferença entre os 20 casos atuais e a matriz documental, escrever as lacunas e validar blocos e critérios. Manter o rótulo de treino enquanto faltar algum componente.
3. **AP5-011 e AP5-012.** Formalizar objetivos e famílias, expandir laboratórios e discursivas e obter revisão independente. Não confundir a cobertura dos 594 registros com a totalidade dos conhecimentos.
4. **AP5-013 e AP5-014.** Ampliar compatibilidade, acessibilidade, fontes, edições e manutenção nas 60 disciplinas. Reavaliar critérios pendentes sempre que mudar a matriz ou o banco.

### Evidência para a próxima revisão

Em cada lote, registre versão, IDs, origem, autor, revisor independente, alterações de gabarito, impacto no histórico, sessão de teste, resultado, limites e próximo caso a verificar. Para um novo documento, registre também o cargo, turno, versão, data, seção, retificações, chave definitiva e justificativas de anulação quando disponíveis. Um link sem leitura e localização do conteúdo não comprova cobertura.
