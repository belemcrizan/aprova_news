# Curadoria e modelo de dados da edição 0.9.2

## Como identificar um item

O roteiro de estudo segue disciplina, módulo e objetivo do catálogo. Um ID de tópico como `D08.M07.T01` também abre o guia `#guia/D08.M07.T01`. Um ID de parte como `D01.M01.P02` se refere à posição na aula. A ligação com o objetivo é exibida quando conhecida. Se o item só informa o módulo e há vários objetivos, a pessoa escolhe no sumário. Uma indicação de compatibilidade com um edital representa o mapeamento disponível, sujeito ao programa e às retificações da edição.

| Acervo | Registro | Origem e finalidade |
| --- | --- | --- |
| Guias | [Inventário pedagógico](INVENTARIO_PEDAGOGICO_092.csv) e [casos](CASOS_092.csv) | `depthData`, aulas e `cases092`. As três opções organizam o tempo de leitura. Cada objetivo continua sendo uma unidade. |
| Exemplos | [Índice de 3.316 entradas](EXEMPLOS_092.csv) | 3.119 de ensino, 32 de tribunais e 165 curtos. A coluna de referência localiza a unidade no código. Os primeiros 16 caracteres hexadecimais do SHA-256 registram o conteúdo e a resolução ou os passos vinculados. |
| Questões | [Origem](ORIGEM_QUESTOES_092.csv) e [motivos](CORRECOES_092.csv) | Uma linha por item de simulado geral, tribunal, habilidade ou reverso. Para identificar numa prova de passagem, use o ID da reserva e a versão da forma. |
| Habilidades | [Plano e evidência](TESTE_HABILIDADES_092.md) | Distinguir o banco original das extensões por edição. A posição ordinal da opção na tela pode mudar. |
| Reverso | [Grafo](GRAFO_REVERSO_092.csv) e [percurso](REVERSO_092.md) | Os dois lados do par têm chaves independentes. Há 165 objetivos e 167 pares, incluindo duas variantes extras. |
| Escrita | [12 propostas adicionais](ESCRITA_ADICIONAL_092.csv) | Identificador por faixa, nível, finalidade e edição. Rubrica de 100 pontos com critério crítico, espelho, resposta parcial, erro e alternativa. O inventário histórico lista as 90 anteriores. |
| Reserva | [Formas e contextos](DIVERSIDADE_091.csv) | Mesma tabela de composição verificada pela auditoria 092. O número de posições não mede ineditismo. |
| Cartões | `memoryDeck` em `src/memory.js` | O sufixo `.R092` vincula o cartão à parte da aula. O baralho preserva 1.571 chaves anteriores e exclui o conteúdo das formas reservadas na conferência literal de frentes. |

### Exemplo de conferência

Em `D08.M07.T01`, R$ 10.000,00 × 0,20 dá R$ 2.000,00. A segunda base é R$ 12.000,00. O desconto de R$ 2.400,00 leva a R$ 9.600,00. A perda é R$ 400,00, equivalente a 4% da primeira base. O laboratório aceita centavos e percentuais com até duas casas. O arredondamento para centavos ocorre em cada mudança, com empate para cima. Quando a base é zero não há taxa relativa definida. O resultado da atividade não entra no histórico de domínio.

No diagnóstico `H092.08.05.01`, a praça tem 900 metros quadrados. O aluno precisa perceber que o quadrado tem lados iguais e recuperar 30 m a partir de 30 × 30. Localizar uma raiz entre inteiros é a tarefa do estudo reverso. A separação evita que trocar apenas o radicando crie uma segunda forma aparente.

### Comparação automática e seus limites

1. `node scripts/audit092.mjs --check` distingue IDs e enunciados normalizados em 3.148 itens. Compara as frentes e os enunciados com a reserva formal, reconstrói as montagens e exige que a resposta correta continue válida após mudança de ordem e de formato.
2. `node scripts/examples092.mjs --check` exige um exemplo e resolução na origem de cada linha, confere os IDs e contabiliza coincidências literais sem distinguir maiúsculas ou pontuação. O inventário exclui cartões, repetição nas camadas, modelos de redação e ilustrações das alternativas. O total principal é acompanhado à parte.
3. No segundo script, uma triagem adicional substitui números por uma marca, conserva a ordem das palavras e compara conjuntos de sequências de até três palavras iniciadas em cada posição. O índice de Jaccard divide o tamanho da interseção pelo da união. Só entram pares que compartilham pelo menos cinco sequências. A partir de 0,50 ficam no [relatório de semelhança](SEMELHANCA_092.csv). A partir de 0,65 o script interrompe a publicação do inventário até decisão editorial. Ambos são parâmetros operacionais sujeitos a revisão.
4. A triagem encontrou 57 pares para leitura no acervo anterior. Nenhum dos 664 novos itens está nesses pares após a substituição da questão de raiz. Frases curtas, paráfrases, mudanças na ordem e conteúdos com o mesmo raciocínio podem escapar. A análise abrange os quatro bancos formativos. Para a reserva só há a comparação literal, além da análise de contextos e montagem. A fila de 57 pares exige avaliação de significado, sem exclusão automática.

## Controle editorial e correções

As questões e situações adicionais são autorais. As bancas inspiram formatos de estudo. O nível é uma estimativa editorial de demanda. Faltam séries independentes de respostas, discriminação de itens e validação por banca. O conteúdo de tribunal é parcial. Referenciar um edital ou lei não transfere permissão para reproduzir provas ou imagens de terceiros. Não foi introduzido um novo pacote de provas oficiais licenciadas.

- **Antes de alterar uma fonte** registre ID, versão, enunciado, operação, resposta esperada, razões de exclusão, edição, recorte, URL primária, artigo ou página, data de conferência, validade, autoria, permissões e responsável pelo parecer. Onde a fonte é uma regra do exercício, mantenha-a explícita no enunciado.
- **Em caso de erro** registre uma issue sem respostas pessoais ou backups. Informe a rota, ID, versão, fato observado, comportamento esperado e fonte. Se puder afetar nota, suspenda a nova seleção do item, preserve a chave original para replay e avalie anulação, denominador e comunicação antes de republicar.
- **Antes de liberar um lote** peça revisão por outro docente. Para legislação, confirme vigência e data de corte com responsável jurídico. Faça resolução independente sem consultar a chave. Verifique se cada alternativa incorreta responde a uma confusão possível e se os comentários ajudam a distingui-la. Para itens já publicados, preserve o instantâneo antigo e crie nova versão.
- **Após a revisão** registre data, escopo, decisão, justificativa, ressalvas e evidência do teste. Repita as verificações em [Operação](OPERATIONS.md). Atribuição de papéis na [matriz](RASTREABILIDADE_092.csv) é proposta de trabalho. Os pareceres externos permanecem pendentes.

Para o próximo lote, comece pelos pares sinalizados, depois pelos objetivos sem reteste. Separe autoria, revisão de conteúdo e verificação de acessibilidade. Um item com fonte indisponível ou duas alternativas defensáveis não deve ser promovido como material homologado.
