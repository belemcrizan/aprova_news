# Quando a resposta fica definitiva

## Escolha o tipo de atividade

| Atividade | Momento da devolutiva | Aprovação |
| --- | --- | --- |
| Prova de passagem objetiva criada na 0.9.1 | Resultado discreto após confirmar cada escolha. Gabarito e explicação na entrega. | Exige todos os critérios e independência. |
| Prova iniciada até a 0.9.0 | Mantém a regra original de resultado na entrega, inclusive após restauração. | Regra da versão de origem. |
| Simulado, recorte por edital, personalizado, maratona ou repetição | Escolhas editáveis. Correção e nota só na entrega. | Sem domínio. |
| Diagnóstico curto | Resultado ao terminar. Fica fora do ajuste de dificuldade. | Sem domínio. |
| Treino comentado, rápido ou dirigido | Conferir bloqueia a escolha e abre a explicação. Pode pular para conferir na entrega. | Sem domínio. |
| Atividade escrita | Entrega seguida de avaliação pelos critérios próprios. | Conforme a rubrica aplicável. |

Em Simulados, **Simulado** e **Simulado personalizado** têm correção final. Para usar filtros com correção por item, selecione **Treino comentado** e escolha o recorte. O relógio opcional não envia respostas. A seleção informa o tipo antes do início. Uma atividade antiga retoma o modo registrado na origem.

## Da primeira escolha à entrega

1. Abra uma avaliação direta em D46.M01. A abertura informa a matriz, o mínimo e a opção **Prefiro saber se acertei só na entrega**.
2. Marque uma alternativa. Ela fica em rascunho. É possível alterar, limpar, seguir para outra questão ou voltar pelo mapa. Nenhuma dessas ações revela acerto. A estrela marca revisão.
3. **Confirmar resposta** registra a escolha uma vez e desabilita a edição. O foco vai à mensagem, sem avanço automático ou contagem acumulada de acertos. Quem preferiu ocultar o resultado vê apenas a confirmação. A tela não destaca a opção correta nem envia a solução ao leitor.
4. Pause, retome ou recarregue. O mapa informa a posição, os itens em branco, os rascunhos e as confirmações, também por nome acessível. Depois da primeira confirmação é preciso retomar a prova e entregá-la para abrir outro caderno. Assim, descartar não permite tentar todas as alternativas do mesmo item.
5. Em **Entregar prova**, confira as quantidades. Volte ao primeiro rascunho se quiser. **Confirmar entrega** fixa em conjunto os rascunhos que restarem, conta os brancos válidos como zero e libera a correção de cada alternativa.
6. A voz, a ampliação, o contraste, as anotações e a soletração não são ajuda de conteúdo. Consultar material protegido exige confirmar a conversão irreversível daquela tentativa em treino. Ela conserva a posição, as respostas e o resultado, sem conceder domínio. Uma aprovação anterior permanece.

## Integridade e limites

O motor conserva cinco matrizes e três formatos. Exige pelo menos 15 itens válidos e compara `5 × acertos ≥ 4 × válidos`. Exemplos sem anulação são 16/20 e 24/30. Em Numeração, D08.M01 com 30 questões, são obrigatórios quatro acertos nos cinco itens críticos de composição e valor posicional. Acertar 28 e ficar com 3/5 nesse grupo não aprova. Anuladas saem do numerador e denominador. Um grupo crítico precisa de pelo menos cinco itens válidos. Na falta de evidência o motor recusa a entrega inconclusiva e mantém a prova ativa.

A política `binary-v1` pertence ao caderno. O resultado mede o desempenho sob essa regra pedagógica. Em julgamento de duas alternativas, o retorno binário permite deduzir a resposta daquele item. Em situações recorrentes pode haver transferência para outras perguntas. A composição não é alterada durante a tentativa. Não há garantia de independência psicométrica ou proteção de exame de alto risco. O HTML contém as chaves locais.

| Campo | Interpretação |
| --- | --- |
| `origin.edition`, `feedbackPolicy` e `hideFeedback` | Origem, regra e preferência de apresentação daquela prova |
| `confirmations[q.id]` | Evento por questão da tentativa, com índice `choice`, ID da opção, estado, horário local e via individual ou coletiva |
| `confirmedCount` | Total de eventos, conferido ao restaurar |
| `locks` | Representação compacta dos eventos na ordem imutável do caderno concluído. Posição nula indica ausência de escolha. |
| `consultation` | A marca `assisted-v1` torna o resultado formativo. |

O histórico reconstitui o caderno, confere alternativas e compara eventos com o gabarito local. Uma cópia contraditória é recusada. O histórico e a evolução só contabilizam provas e simulados encerrados. Na repetição, o relatório anterior que compartilha itens aguarda a entrega. Se outra aba gravar uma nova versão, reabra o progresso atualizado antes de confirmar. Se faltar espaço, exporte a cópia ainda em memória antes de sair.

## Como verificar

Rode `npm test` e `npm run rehearsal`. A varredura em `tests/reserves.test.js` exercita 359 módulos × 5 escolaridades × 3 formatos × 2 cadernos. Confirma o primeiro e último item duas vezes e encerra os demais em lote. O arquivo `tests/feedback091.test.js` confronta eventos alterados, origem 0.9.0, consulta, mínimo, anulação e tamanhos de simulado.

Depois da compilação, com Chromium, Playwright e `AXE_PATH` configurados como no README, rode `python tests/feedback091.py` e repita com `servidor`. O roteiro inclui teclado, tela estreita, ampliação, duas abas, esgotamento simulado de espaço, importação e simulado de 120 itens. O roteiro `tests/compatibilidade.py` também verifica que a versão de origem determina a disponibilidade do botão de confirmação. O uso de leitores de tela físicos e o efeito da mensagem sobre estudantes aguardam avaliação humana.
