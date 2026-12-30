# Como revisar e ampliar o acervo

## Do objetivo à alternativa

1. Localize o ID do tópico em [Inventário pedagógico](INVENTARIO_PEDAGOGICO_091.csv). Escreva o que o candidato deve distinguir ou calcular. Diferencie o assunto do caso utilizado para ensiná-lo.
2. Descreva um caso com dados suficientes, vocabulário familiar e uma decisão por comando. Termine a solução em linguagem direta. Resolva novamente sem consultar a chave. Para cálculo, compare unidade, arredondamento e limites. Para leitura, identifique o trecho que sustenta a inferência.
3. Para cada distrator, registre qual raciocínio o torna atraente, onde ele falha e como refazer. As opções devem continuar claras quando mudam de posição. Evite “a primeira”, “ambas as anteriores” ou referências a cores. Inclua um exemplo diferente no comentário quando o contrato do banco permitir.
4. Registre fonte, órgão, data de referência, dispositivo ou localizador e vínculo com o edital. Uma questão sobre regra histórica exige marco temporal. Diferencie documento de fundamentação, texto autoral, adaptação e autorização para reprodução. Encaminhe interpretação controvertida para revisão, sem atestar homologação por testes de software.
5. Teste sem dica e com apoio. Confira fala de símbolos, quebra de linha, tamanho ampliado e foco após confirmar e voltar. Separe exemplos já ensinados, novo problema de transferência e prova de passagem.
6. Registre quem revisou, data e versão apenas após uma leitura real. Até lá, o parecer externo é pendente. Para um item usado, mantenha o ID e a resolução antiga disponíveis. Publique a correção substantiva em revisão própria, com teste de importação e política explícita de anulação.

## Onde fazer a alteração

| Banco | Contrato |
| --- | --- |
| Geral | `src/general091.js` acrescenta questões com cinco opções, correta na posição zero da autoria, quatro motivos em `distractions` e família curricular estável. `comments091.js`, os arquivos `notes*091.js` e `reasons091.js` acrescentam comentários sem substituir o item. O índice gravado na montagem liga cada distrator ao respectivo motivo. |
| Tribunais | `src/tribunais.js` conserva casos antigos. Os quatro arquivos `court*091.js` acrescentam lotes identificáveis por edição. Verifique o ramo, o cargo, a regra de apresentação e os limites nos dois CSV de editais. Faça a revisão da chave antes de ampliar `expandCourts`. |
| Reverso | `src/deepPairs091.js` e `src/learn091.js` acrescentam pergunta e aplicação com objetivos claros, quatro razões por questão e percurso dirigido. O contrato atual escolhe um tópico principal por módulo. Antes de cadastrar outro no mesmo módulo, migrar rota e persistência para identificação por tópico. Nunca sobrescrever um par pelo outro. |
| Nivelamento | `src/skills091.js` registra três opções por caso e família própria. Informar a lacuna ao faltar estoque. O resultado sugere estudo e não aprova. |
| Passagem | Mudanças em bancos reservados exigem nova revisão reconstituível. Conte os estímulos em cada forma efetivamente montada por perfil e nível. Preserve a montagem antiga, esgotamento e bloqueio por consulta. |

## Conferência técnica

Depois de revisar alterações de tribunal, rode `node tests/tribunais091.test.js --atualizar` e inspecione o diff dos dois CSV. Rode `npm run coverage`, `node scripts/audit091.mjs --check` e `npm test`. Refaça os testes de navegação correspondentes com o HTML reconstruído e o servidor local. A igualdade normalizada encontra repetições literais. Mudanças de nomes ou números, vazamentos entre itens e plausibilidade de distratores ainda pedem leitura comparativa. Os IDs e justificativas estão indexados em [Origem](ORIGEM_QUESTOES_091.csv) e [Correções](CORRECOES_091.csv).
