# Estudo reverso · 0.9

## Como chegar

Use o atalho do início ou de Simulados. Em **Estudo reverso**, pesquise por nome ou código. Os filtros separam favoritos, temas ainda não vistos, dificuldades, revisões marcadas e o foco do edital. A fila pede 3, 5 ou 10 **temas**, cada um com dois itens. O aplicativo informa quantos encontrou. A ordem dá preferência às revisões vencidas e às dificuldades. Uma revisão agendada para o futuro também aparece no filtro de revisões marcadas.

O [inventário](INVENTARIO_PEDAGOGICO_09.csv) registra cada um dos 594 tópicos, dos quais 60 têm uma dupla identificada. O [grafo de relações](GRAFO_REVERSO_09.csv) permite conferir vínculos e lacunas. Tente `#reverso/D01.M13`. A aula do módulo fica acessível mesmo sem par. Qualquer outra habilidade sugerida mantém seu próprio código.

## Um percurso de porcentagem

1. Abra `#reverso/D08.M07`. Em `D08.M07.T01.R09.A`, uma tarifa de R$ 80 sobe 25% e depois cai 20%. Se você chegou a R$ 84, provavelmente somou as taxas. Escreva o valor usado como base de cada cálculo.
2. A primeira parcela vale R$ 20. O total chega a R$ 100. O desconto de 20% usa esses R$ 100 e vale R$ 20. Assim, a tarifa volta a R$ 80. Veja as outras opções para entender de onde vêm R$ 64 e R$ 100.
3. Abra a explicação e alterne entre conceito, passos e exemplo. No exemplo, R$ 10.000 sobem para R$ 12.000. O desconto de 20% vale R$ 2.400. Restam R$ 9.600. A queda de R$ 400 corresponde a 4% do início. Tente explicar por que dois percentuais iguais têm valores diferentes.
4. Em `D08.M07.T01.R09.B`, uma rede tem 360 usuários depois de perder 20%. A tarefa agora é recuperar o total original. Se 360 equivalem a 80%, o total inicial era 360 ÷ 0,80 = 450. Faltam 90. O aumento necessário usa a base atual, logo 90 ÷ 360 = 25%.
5. Compare as duas tentativas. Marque uma revisão para amanhã ou em sete dias, retire o agendamento ou siga para a aula. A prova de domínio é uma ação separada.

## O que é guardado

| Fase interna | Ação | Consequência |
| --- | --- | --- |
| `first` | Tentar, pedir pista, declarar dúvida, consultar ou informar que ainda não sabe | Uma escolha confirmada fica registrada. A pista acompanha a resposta. |
| `reason` | Rever motivos e sinalizar onde houve dificuldade | Acesso à explicação ou ao segundo caso, sem obrigação de ler tudo novamente. |
| `learn` | Ler em uma das três apresentações e explicar com palavras próprias | A recordação pessoal é opcional. |
| `apply` e `explain` | Resolver outro caso e conferir a devolutiva | A resposta inicial não determina a nova resposta. |
| `write` | Produzir um texto curto no percurso D05.M01 | Os três critérios de autoavaliação ajudam a comparar e reescrever. |
| `done` | Rever as duas evidências, agendar, reescrever ou repetir | Repetir avisa sobre o mesmo par e a substituição dos rascunhos. |

O registro local inclui fase, escolha, ajuda, confiança, anotações, agendamento e, se houver, texto. Ao reiniciar, conserva até 300 resumos anteriores. Guarde uma cópia antes de repetir se quiser preservar o rascunho. A agenda depende do navegador e da hora local. Não há notificação externa.

## Independência e limites

- As duas questões são autorais e usam contextos e comandos próprios. Os IDs ficam fora da prática de simulado e das reservas de aprovação. Se faltar um caso ativo, o par fica indisponível.
- O histórico distingue acerto com ajuda, acerto sem dica, erro, consulta e desconhecimento. Um acerto sem pista após estudar mede a aplicação naquele momento. O resultado não demonstra retenção após um intervalo.
- Cada tema deste lote tem um único par. A cobertura das 60 matérias não garante variações inéditas em uma segunda rodada. Há 534 tópicos sem par. As demais oficinas aguardam produção equivalente.
- Durante uma avaliação independente, entrar no reverso exige decidir se deseja converter a tentativa em treino com consulta. Cancelar preserva a tentativa. O aplicativo é de estudo individual e os dados locais podem ser inspecionados pelo proprietário.

Verifique `tests/units09.test.js`, `tests/journey09.test.js` e `tests/reverso09.py`. A comparação automática de textos e IDs ajuda a detectar duplicatas e precisa ser complementada por análise editorial de equivalência e pistas.
