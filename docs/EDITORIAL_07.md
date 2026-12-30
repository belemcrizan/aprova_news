# Autoria e revisão · 0.7

## Antes de propor uma questão

Escolha um ID curricular, a habilidade, o ponto da aula a rever e o erro que a situação distingue. Escreva o raciocínio antes das alternativas. Confira edição, banca, jurisdição, data de corte e fonte primária se houver regra externa. Consulte [Fontes e limites](FONTES_07.md). Uma nova opção de resposta, um novo valor ou um novo formato não bastam para cadastrar uma família. Guarde o cenário da avaliação fora das dicas, cartões e exemplos.

| Etapa | Regra para quem escreve | Conferência |
| --- | --- | --- |
| Estímulo | Forneça os dados necessários e identifique sujeitos, unidades, intervalos e exceções | Resolva sem ler o gabarito. Retire cada dado para verificar se é útil |
| Comando | Peça uma operação verificável, indique a ordem e explicite a unidade | Uma pessoa deve saber o que entregar após a primeira leitura |
| Opções | Mantenha paralelismo, grandezas e precisão comparáveis | Para cada distrator, explique um raciocínio que leve ao erro |
| Gabarito | Registre escolha, conta, unidade e resolução em português claro | Refaça com outra operação, tabela ou enumeração de soluções |
| Versão | Situação nova recebe ID novo. Correção de linguagem mantém o ID e eleva a revisão | Reconstitua tentativas anteriores e confira o histórico |
| Revisão | Registre decisão, limite e data da fonte. Casos ambíguos ficam pendentes | Um especialista independente precisa resolver e criticar a questão antes da homologação |

**Exemplo de revisão.** Em D46.M01, o antigo comando de dois casos servia para qualquer disciplina. A nova apresentação pede que se classifiquem dois exemplos na ordem em que aparecem. Os casos I e II ficam em blocos separados e a correção indica o primeiro ponto de divergência. No sentido inverso, quando duas tarefas pedem os mesmos números, a tela também nomeia o tema e a correção identifica a situação inicialmente descartada. A ordem e o gabarito dos 357 módulos sem substituição de banco foram comparados à versão anterior.

**Exemplo de ensino.** Em D08.M06, os custos de duas compras são R$ 285,90 e R$ 278,50. Há R$ 300,00 em caixa e autorização de R$ 280,00. Comparar com o caixa permitiria aceitar as duas. O limite autorizado aceita apenas a segunda. A sobra de orçamento é R$ 1,50 e o troco é R$ 21,50. A interface permite conferir o caminho sem consumir uma tentativa. A prova usa outras situações.

## Notação e leitura

- Prefira “calcule a média em minutos” a “resolva”. Em agrupamentos, use I, II e III e diga o que cada posição deve conter. Em certo ou errado, separe o enunciado da resposta a julgar. Quando a pergunta exige comparação, mantenha os dados de referência.
- Mostre 3 × 8 = 24 e 24 ÷ 3 = 8. Use vírgula decimal, R$ 1.234,56 e espaço entre valor e unidade. Não interprete todo ponto como multiplicação, nem a barra de um par ordenado como fração. Não normalize caixa e acentos para comparar alternativas de ortografia. O leitor de voz depende do navegador. Fórmulas, abreviações e quebras ainda exigem aferição humana.
- Faça uma instrução por etapa. Informe o que ficou pendente, como resolver e onde retomar. Evite classificar pessoas com base no tempo ou em uma resposta. Não use diagnóstico clínico como requisito para fontes, contraste, foco ou pausa.
- Mostre a explicação depois da tentativa. Distinguir “você escolheu”, “por que esta alternativa falha”, “como resolver” e “onde revisar”. Uma hipótese de erro orienta a revisão. Não prova o que a pessoa pensou.

## Como acrescentar material

1. Para questões documentais, selecione uma exigência do concurso em `src/corpus.js` ou `src/extraLinks.js`. Guarde o texto autoral em `content/trilhas/`. O formato tem 16 campos separados por barra vertical. A ordem é referência, subtópico, nível, habilidade, motivo do nível, enunciado, chave, quatro distratores, resolução e quatro comentários. Preserve o vínculo com a versão e mantenha o gerador em `scripts/deepen.mjs`. Os arquivos gerados não devem ser editados.
2. Nas reservas, preserve as duas formas e o vetor máximo 8, 8, 10, 6, 4, 4, 2. Cada forma comporta 42 itens. O plano escolar usa um subconjunto. Os itens próprios em `src/measures.js` e `src/centerCases.js` têm revisão 2 e identidade de opção anterior ao embaralhamento. `src/editorial.js` escolhe a revisão e prepara o comando. Teste todas as formas com 4, 5 e 2 alternativas. Preserve a reconstituição das versões anteriores.
3. Para o laboratório, consulte [propostas](PROPOSTAS_07.md) e [editor e critérios](ESCRITA_07.md). Cadastre a tipologia, os pedidos, os critérios com pesos, a solução, uma alternativa aceitável, respostas parcial e insuficiente e a armadilha conceitual. Não vincule o resultado de uma autoavaliação ao crédito objetivo.
4. Execute `npm test`, `npm run coverage`, `node scripts/audit07.mjs --full --check`, `npm run build` e `npm run rehearsal`. A expansão de um lote exige atualizar seu contrato de quantidade e testes de conteúdo. Guarde cópias sintéticas para reconstituição. Nunca comite respostas de estudantes.

## Onde localizar cada alerta

[Inventário de aula](INVENTARIO_07.csv) mede as 364 aulas. [Revisão objetiva](REVISAO_07.csv) reúne 359 módulos. [Itens de simulado](ITENS_07.csv) identifica os 910 IDs individualmente. [Rastreio por lote](ALERTAS_07.csv) cobre as reservas, amostras de treino e transferência. Para uma planilha com uma linha por item, use `node scripts/audit07.mjs --full`. O comando grava `reports/itens-completos.csv` e `reports/triagem.csv` localmente.

Na planilha compacta cada barra vertical separa um lote nas três colunas correspondentes. Junte o módulo, o prefixo e cada sufixo do intervalo inclusivo, mantendo os zeros à esquerda. Os códigos, na mesma ordem, são separados por espaço. Por exemplo, `D01.M01` + `.AP6-A.L1.` + `01` identifica `D01.M01.AP6-A.L1.01`. O prefixo T marca amostra de treino com semente 37 e índices de 0 a 4, registrados como 1 a 5. C01 marca transferência. O campo de revisão humana é independente da triagem.

| Código | O que verificar |
| --- | --- |
| - | Sem alerta nessas regras |
| L | Enunciado acima de 600 caracteres |
| A | Absolutismo como “sempre” |
| N | Negação ou instrução para localizar o incorreto |
| T | Uma alternativa longa em contraste com as demais |
| V | Opções equivalentes após normalização numérica simples |
| I | Enunciado repetido entre as reservas e os simulados |
| E | Mesmo texto após abstração dos números |

No lote desta edição, 16.172 de 43.981 registros acionaram pelo menos uma regra. Os sinais se sobrepõem. Há 14.962 marcações N, muitas em comandos de julgamento, 4.420 L, 711 A, 278 E e 2 T. Os dois últimos grupos de risco de equivalência e repetição literal, V e I, ficaram zerados. A triagem distingue pares ordenados de frações sem espaço e preserva diferenças de caixa. A detecção de semelhança é lexical. Não substitui análise contextual, revisão de distratores ou avaliação psicométrica. O teste das respostas numéricas novas não prova que todos os enunciados herdados tenham uma única interpretação.
