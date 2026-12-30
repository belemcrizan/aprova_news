# Cartões de revisão

## Uma sessão curta

1. Abra **Cartões** no menu ou use **Cartões** no assunto da aula. No modo guiado, os cartões seguem as permissões do módulo. Para estudar fora da ordem, abra a matéria e escolha o modo livre ou um edital.
2. Comece com cinco cartões. O filtro inicial traz primeiro os que venceram, dos mais antigos aos mais recentes, depois os novos. Para revisar exclusivamente o que venceu, use **Para revisar hoje**. É possível escolher de 1 a 100 por sessão.
3. Leia a frente ou use **Ouvir cartão**. Tente lembrar a resposta. Pode pensar, falar para si ou digitar em **Minha tentativa**. Não há gravação da voz, correção automática do texto, cronômetro nem penalidade por pausa.
4. Clique em **Revelar resposta**. O foco segue para a resposta. Compare o seu raciocínio com a explicação. Nos cartões com subtópico, abra **Outro exemplo resolvido** ou **Rever o assunto**. A leitura em voz alta só inclui a resposta após a revelação.
5. Escolha como foi lembrar. Cada opção mostra a data sugerida. A decisão registra um evento de memória. **Deixar para o fim** apenas muda a ordem dos cartões restantes e limpa o rascunho daquele cartão. **Pausar e sair** conserva a fila, a posição e o rascunho atual.
6. Para corrigir um toque acidental, desfaça a última avaliação antes de iniciar outra sessão. Encerrar uma sessão descarta a fila restante e a opção de desfazer. As avaliações já registradas permanecem.

Por exemplo, a primeira resposta **Lembrei** em uma segunda-feira traz o cartão de volta na terça. Se a pessoa escolher **Lembrei** de novo na terça, a nova data será sexta. Repetir a mesma avaliação na quarta, antes do vencimento, mantém a sexta. Se escolher **Não lembrei** na sexta, o cartão volta no sábado.

## O que está disponível

O piloto em `src/memory.js` soma **618 frentes distintas**.

| Origem | Quantidade | Limite |
| --- | ---: | --- |
| Primeiro exemplo resolvido dos aprofundamentos de `src/depthData.js` | 594 | Um por registro curricular, em 60 disciplinas. Os exemplos reaproveitados não recebem um nível presumido. |
| Cartões autorais adicionais | 24 | Lote distribuído pelos dez eixos, com estimativas editoriais de L1 a L7 no conjunto. |
| Cartões pessoais | Variável | Não entram na cobertura editorial. |

Cada cartão editorial tem ID estável, revisão, subtópico, objetivo, família, frente, verso, explicação e origem. A revisão independente está pendente. Em assuntos normativos, confira a vigência na data de corte do edital. A meta de 5.940 cartões autorais ainda exige criação e revisão de perguntas independentes por objetivo. Repetir a redação dos exemplos para preencher uma cota diminuiria a utilidade do treino. O número de cartões não mede a cobertura de requisitos nem a dificuldade empírica.

Em **Explorar**, a busca aceita trecho da frente, fonte, etiqueta, ID ou objetivo, sem distinguir acentos. O nível filtra o lote autoral. **Por edital** utiliza os tópicos do foco ativo. **Meus erros** recupera cartões sobre os assuntos em que houve erro, sem transcrever a prova. Para criar uma coleção pessoal, use a mesma etiqueta nos cartões e pesquise por ela. Também há filtros por tipo, matéria, favoritos, estado de revisão, suspensão e lixeira.

As rotas `#flashcards`, `#flashcards/edital`, `#flashcards/erros` e `#flashcards/D08.M07.T01` permitem abrir o acervo, o foco, os erros ou um assunto. A última também aceita disciplina ou módulo, como `D08` e `D08.M07`. Em prova de domínio ativa a área oferece o retorno à prova. Cartões não alteram aprovação, desbloqueios, notas ou a agenda do Caderno de erros de 1, 3, 7, 14, 30 e 60 dias. O critério de 80% pertence à avaliação do módulo.

## Agenda local da versão 1

A fila distingue novos, aprendendo, em revisão, reaprendendo e suspensos. Suspender retira o cartão da fila de vencidos. Reativar conserva o histórico. A lixeira abriga cartões pessoais removidos após confirmação e permite recuperá-los.

Os intervalos da agenda, em dias civis, são 1, 3, 7, 14, 28, 56 e 112. O estágio inicial fica uma posição antes do primeiro intervalo.

| Autoavaliação | Se o cartão for novo ou estiver no prazo de revisão |
| --- | --- |
| Não lembrei | A resposta não veio ou saiu errada. Reinicia o estágio e pede nova tentativa amanhã, em aprendizado ou reaprendizado. |
| Difícil | Houve muita dificuldade. Recua um estágio, no mínimo até o primeiro intervalo, e pede nova tentativa amanhã. |
| Lembrei | Houve recuperação com algum esforço. Avança um estágio, até o teto de 112 dias. |
| Fácil | A resposta veio de imediato. Avança dois estágios, até o mesmo teto. |

Antes do vencimento, **Lembrei** e **Fácil** conservam a data prevista. **Difícil** e **Não lembrei** ainda podem antecipar a próxima revisão. Atraso não converte dias sem estudar em avanço. O cálculo parte do dia de resposta e guarda o instante em milissegundos, o deslocamento local em minutos e o resultado em dias civis. O relógio não faz o dia de uma avaliação retroceder em relação ao último evento daquele cartão. Mudanças de fuso na restauração preservam o cálculo histórico.

Esta é uma regra determinística local. A integração com FSRS e a validação empírica de retenção permanecem futuras. Não há previsão individual de esquecimento ou de aprovação.

## Cartões pessoais e troca de arquivos

Use o modelo CSV da tela. Salve em UTF-8 e mantenha os nomes e a ordem das colunas. A coluna final é opcional. Para gerar um ID pessoal automaticamente, deixe a primeira célula vazia.

```csv
id;frente;verso;explicação;tags;fonte;subtópico
;"Qual é a metade de 18?";"9";"Somar 9 com 9 devolve 18.";"revisão cálculo";"Minhas anotações";""
```

- A importação aceita ponto e vírgula ou vírgula. Use aspas duplas para campos com separadores ou quebras de linha. Dentro das aspas, escreva duas aspas para representar uma.
- Arquivos de até 1 MB e no máximo 2.000 cartões pessoais no total, inclusive a lixeira. Frente e verso são obrigatórios. Limites de 700 caracteres na frente, 1.400 no verso, 1.800 na explicação, 160 nas etiquetas e 240 na fonte.
- IDs de usuário começam com `P.`. Sem ID, a aplicação cria um. A prévia informa quantas entradas serão adicionadas e quantas serão ignoradas. A confirmação ignora IDs já utilizados e pares de frente e verso iguais após normalização de espaços e Unicode. Ela preserva os dados anteriores. Para corrigir um existente, edite o original. Se mudar o sentido da resposta, crie uma nova ficha para estudar desde o início.
- O CSV exportado inclui os cartões pessoais acessíveis no modo atual, fora da lixeira. Use o modo livre para incluir os de módulos fora da sequência guiada. A exportação usa UTF-8 com marcador de ordem de bytes, ponto e vírgula, aspas e proteção por apóstrofo em células com risco de fórmula. Conteúdo importado é texto, nunca HTML executável.
- Para o Anki, escolha **texto separado por tabulações** na importação do arquivo `Aprova-cartoes.txt`. Associe as colunas a frente, verso com explicação e etiquetas. Mantenha desativada a interpretação de HTML. Quebras e tabulações internas tornam-se espaços. Não há importação de pacotes `.apkg`.

## Persistência e verificação

Para levar também agenda, notas, lixeira, favoritos e sessão a outro dispositivo, use o backup JSON do progresso. CSV e TXT carregam somente conteúdo. O navegador pode esgotar sua cota antes dos limites da aplicação. Faça uma cópia antes de limpar os dados ou trocar de dispositivo. Evite inserir dados pessoais nos cartões e rascunhos.

A seção `memory` versão 1 é opcional em backups antigos. O validador confere referências, IDs pessoais, versões, ordem da sessão e o estado recuperável da última avaliação. Recalcula cada evento, recusa data de revisão inconsistente e detecta duplicação do mesmo cartão na mesma sessão. O teto local é de 50.000 avaliações. Essa verificação identifica inconsistências, sem autenticar arquivos ou impedir adulteração deliberada em uma aplicação offline.

Execute `node --test tests/memory.test.js`. Os testes cobrem IDs, associação ao catálogo, separação dos enunciados reservados, regras de data, fuso, retomada, desfazer, CSV, filtros, isolamento da prova e ausência do verso no HTML inicial da sessão. Para avaliação manual, abra a sessão com teclado, confira o foco ao revelar e avançar, recarregue após digitar, desfaça a última avaliação e restaure um backup. Repita em tela estreita, ampliação de texto e alto contraste.
