# Migração e cópias de progresso

## 0.9.4 · apostilas

A chave de armazenamento continua `aprova.news.estudos.v1`. O bloco opcional `book094` tem versão interna `v: 1`. Um perfil antigo inicia sem visitas. O modo padrão é `full` e os outros são `step` e `review`. O último ponto global fica em `last`, o de cada capítulo em `positions`, as seções visitadas em `visits` e os marcadores em `marks`. O campo `issues` guarda observações locais de até 600 caracteres por seção. Não há envio automático de erratas.

Os tópicos preservam as chaves `Dnn.Mnn.Tnn`. As extensões `.Lnn` designam seções explicativas do tópico. As partes `Dnn.Mnn.Pnn` seguem a ordem da aula anterior. A síntese usa `Dnn.Mnn.Z`. As anotações de até 2.000 caracteres são indexadas pela seção em `notes`. Nunca renumere uma seção já publicada. Se precisar mover ou retirar uma seção, inclua uma migração com tabela de equivalência e teste a restauração antes da publicação.

A importação aceita JSON com ou sem marca de ordem de bytes UTF-8 e valida versão, modo, chaves, limites e vínculos entre seção e módulo. Consulte `tests/reader094.test.js` e `tests/reader094.py`. Tentativas de prova preservam a edição anterior. Visita, marcação e resposta formativa não criam resultados. O filtro da busca pode ser recuperado pelo histórico da aba e não faz parte da cópia de estudos.

Exporte antes de trocar de origem ou de nome do arquivo. Mantenha a cópia anterior à atualização e outra do perfil mais recente em local privado. Teste a restauração em um perfil separado, confira o histórico e reabra uma seção marcada. Em um recuo, use a cópia da versão anterior com o HTML correspondente. Edições antigas podem rejeitar os novos IDs de anotação. Se a gravação estiver suspensa, exporte antes de fechar a aba.

## 0.9.3 · leitura e preferências

Exporte uma cópia completa antes de trocar de navegador, dispositivo, origem ou versão. A edição acrescenta cinco opções booleanas ao perfil. São `hideCovers093`, `noVisual093`, `tables093`, `single093` e `describe093`. Ausência equivale a desativado. A aplicação mantém o formato de sessão e os IDs de prova. Experimentos são temporários. Alterar a leitura preserva os campos na mesma tela. Voltar à página em outra sessão começa com o exemplo inicial. Rascunhos do guia continuam no caderno.

Ao voltar a uma versão anterior, conserve em separado a cópia recente. Use a cópia compatível com a versão de destino. A edição antiga pode ignorar as novas preferências. Nunca limpe o armazenamento para atualizar as capas. As imagens e descrições derivam do código do aplicativo, sem depender dos dados do estudante.

## 0.9.2 · preservar e retomar

`school092` só aparece ao visitar o guia. Guarda versão 1, último tópico e páginas indexadas por ID com caminho, favorito, dúvida, rascunho de até 1.500 caracteres e data. Notas de tópico continuam em `notes`. A mesma anotação pode ser aberta por duas rotas. A ausência desse bloco em cópia antiga é válida. Um tópico inexistente, um tipo inválido ou uma data impossível impedem a importação.

As novas tentativas de nivelamento têm edição, ritmo e confiança opcional. A versão original permanece disponível para reprodução. Simulados incluem módulo e objetivo opcionais, mudanças de resposta e tempo ativo. O histórico de estudo reverso diferencia os objetivos adicionais pela rota e pela chave da questão. Exercícios guiados de ficha não criam estado de prova.

O histórico compacto de confirmações 0.9.2 guarda a escolha, o sufixo da opção, o resultado, a diferença em milissegundos desde o início e o tipo de confirmação. A leitura reconstrói o ID completo e valida a chave e a composição. A codificação 0.9.1 anterior continua legível. É importante conservar as fontes versionadas que permitem a reconstrução.

O JSON para transporte omite as questões da prova de passagem aberta, os campos de resultado e de opção confirmada e o layout dos simulados gerais ativos. Ao importar, a plataforma reconstrói as sequências e compara a soma de controle, as respostas e as confirmações. O armazenamento corrente preserva dados necessários para continuidade. A soma serve para detectar inconsistências acidentais.

**Antes de atualizar**, exporte o perfil no aplicativo anterior e mantenha essa cópia separada. Importe em um perfil de navegador de teste, confira módulo, posição, entrega anterior, marcações, caderno, agenda, redação e preferências. A restauração substitui o perfil local após confirmação. Se uma versão antiga rejeitar o novo arquivo, abra a versão que o criou ou recupere a cópia anterior em outro perfil. Não apague o armazenamento original. A regressão cobre nove versões sintéticas em dois modos, sem promessa de importação retroativa.

## Preservar o histórico na 0.9.1

Exporte uma cópia antes de mudar o endereço ou o arquivo. O armazenamento depende da origem e do navegador. Importe a cópia no destino, confira uma tentativa encerrada e uma em andamento. Conserve o original até a validação. Uma versão antiga pode recusar a cópia mais nova.

A edição da tentativa governa o comportamento. A aplicação aceita a regra anterior e grava confirmações e preferência de ocultação nas novas provas. Veja [feedback e restauração](FEEDBACK_091.md). O histórico de simulados preserva ID, versão e ordem. Novos itens só entram em novas seleções. O arquivo de pares concluídos mantém as respostas e as anotações anteriores. Uma troca de par não cria aprovação. O recorte estatístico é derivado em memória.

Para reproduzir, use `python tests/compatibilidade.py caminho/versao-antiga.html offline` e repita com `servidor`. As amostras partem de 0.3 a 0.9.1. Verifique também o erro de falta de espaço em `tests/feedback091.py`. Não mande um backup real para uma issue.

## Contrato da edição 0.7

1. Antes de mudar de versão, use **Preferências → Dados locais** para exportar seu JSON e guarde o HTML anterior. Rascunhos, planos, notas, marcações e textos podem conter dados pessoais. Preserve o arquivo em local privado.
2. Abra a nova versão em outro perfil de navegador. Importe a cópia e confirme somente após conferir o resumo. Compare o histórico, abra uma tentativa em andamento, confira a posição e exporte novamente. Não substitua sua única cópia.
3. A origem de estudo das novas tentativas é 0.7.0. AP5 e AP6 identificam cadernos. A edição seleciona qual gerador os reconstitui. A prova A já consumida não reaparece como inédita depois da migração. A e B continuam seguidas do banco clássico. A nota anterior não é recalculada com o texto da edição nova.
4. A escrita adicional fica em `writingLab`, separado das cinco oficinas. O registro guarda a versão da proposta e distingue plano, entrega e autoavaliação. Os simulados podem incluir `selection.kind` igual a `diagnostic` e `clock` com meta em minutos e duração em milissegundos. Não há envio automático. A importação valida esses limites. Cópias antigas sem os novos campos continuam válidas.
5. O teste `python tests/compatibilidade.py /caminho/copia-anterior.html` cria uma aprovação e uma sessão incompleta com dados sintéticos. Repita com `servidor` como segundo argumento. Para ensaiar a própria versão nova, use uma cópia do HTML em outro caminho. O teste de escrita separado confere texto, seleção e estado da avaliação.

**Reversão.** Volte ao HTML anterior num perfil separado e restaure o JSON que ele mesmo exportou. A leitura de uma cópia 0.7 em versões antigas não é garantida. Guarde à parte o arquivo mais novo com os estudos posteriores.

## Instruções das edições anteriores

1. Na versão anterior, abra **Leitura e preferências → Dados locais → Exportar**. Guarde a cópia JSON e o HTML antigo em local privado.
2. No novo arquivo ou endereço, confira se os dados já apareceram. Feche outras abas do aplicativo para prevenir gravações em conflito. Se o destino já contém progresso diferente, exporte uma cópia desse progresso também.
3. Em **Restaurar**, confira o resumo e confirme a substituição se aquela for a cópia desejada. A restauração substitui o conjunto local. Não há fusão automática de dois históricos.
4. Verifique módulo, escolaridade, melhor resultado, tentativas pausadas, editais e cartões. Exporte novamente com a versão nova.

O servidor local e arquivos abertos pelo disco podem ter armazenamentos diferentes, assim como nomes de arquivo, portas e navegadores distintos. Em caso de falha de leitura, concorrência entre abas ou cota excedida, a gravação é suspensa. Exporte antes de fechar e resolva a divergência a partir das cópias preservadas.

## Mudanças em 0.6.0

As sessões em andamento mantêm os enunciados completos. Os cadernos AP6 finalizados nos nove módulos iniciais também usam a representação compacta. O gerador confere IDs, ordem, alternativa correta e versão ao importar. Não troque a ordem das tentativas. Se um arquivo contiver um item incompatível, o aplicativo não deve gravar a substituição.

Uma cópia do antigo cartão ferroviário de D60.M01 em `content/historico` permite reconstituir literalmente as tentativas clássicas anteriores à correção. O material histórico não é fonte de treino novo. Para os seis outros concursos, as ligações `.S` identificam a fonte do exercício. A seleção curricular dos planos anteriores continua baseada nas exigências `.R`.

## Contrato técnico

A chave `aprova.news.estudos.v1` permanece. A ausência de modo carrega a trilha guiada. Um modo global desconhecido volta à trilha guiada com aviso. Origens inválidas em avaliações são rejeitadas. O aplicativo valida a entrada antes da substituição e recusa o arquivo de restauração acima de 12.000.000 de bytes. A cota do navegador pode ser menor.

- Os campos novos de foco, cartão e diagnóstico são opcionais para backups anteriores. Focos têm ID local, revisões sequenciais e vínculos. Um simulado de edital aponta para a revisão utilizada na origem.
- O reprodutor usa a versão do motor, a matriz, o formato e a semente de origem. Reconstitui cada sessão em ordem, verifica a composição e as respostas, e recalcula a aprovação. A oficina reprocessa o texto. A versão da estrutura compacta é independente da versão do aplicativo.
- As formas novas incluem o identificador do item na estrutura compacta. Uma tentativa sem código de forma nas versões anteriores volta ao gerador clássico. A sequência A e B considera as formas registradas como concluídas. Uma sessão aberta mantém seu conteúdo original.
- Os 770 IDs preexistentes do banco de simulados continuam disponíveis. Novos recortes usam IDs próprios. A apresentação por banca, disposição das opções, pertencimento ao recorte e limites de família são conferidos ao restaurar.
- As revisões dos cartões têm validador e versão próprios. Confira [Flashcards](FLASHCARDS.md) para os limites dos arquivos pessoais.

## Testar e reverter

`tests/compatibilidade.py` produz dados de teste com a versão fornecida como argumento. Ele abre um histórico com aprovação e tentativa em curso no HTML atual, testa a reserva do gabarito e a retomada. `tests/autonomia.py` testa exportação e restauração do conjunto atual com plano retificado, dez recortes, notas, cartões, simulado e rejeição de referência insegura. `npm run rehearsal` sintetiza 359 provas do perfil superior em memória, compara os itens reconstituídos e as melhores notas.

Para voltar, abra o HTML anterior em armazenamento separado e restaure a cópia feita com aquela versão. Preserve a cópia recente para voltar à 0.6.0. A leitura de campos novos por versões anteriores não foi homologada. Um recuo de código não converte automaticamente o progresso.

## Da 0.8 para a 0.9

1. Exporte uma cópia antes de trocar de arquivo ou endereço. Conserve o JSON e a versão que o gerou. O navegador pode isolar arquivos locais de caminhos diferentes e separa o servidor local do endereço hospedado.
2. Abra a nova versão em um perfil separado. Importe primeiro uma cópia de teste. Confira a escolaridade, a última posição, as marcações, o caderno, a aprovação anterior e um rascunho. A importação substitui o estado após confirmação.
3. Os modos e a origem das tentativas anteriores continuam vinculados à versão que as criou. As novas usam origem 0.9.0. Consultar material protegido após confirmação grava `assisted-v1` na tentativa e remove a possibilidade de ganhar domínio com ela. Fechar e reabrir conserva a condição.
4. Confira separadamente favoritos, fila, ajuda e revisão marcada em Estudo reverso, e a última sessão em Tribunais. Antes de repetir, exporte o material que deseja conservar. Um novo par pode substituir rascunhos e uma nova rodada do tribunal substitui a sessão daquela edição.
5. Se algo falhar, preserve os dois arquivos e não sobrescreva a cópia anterior. Para voltar, reabra o HTML antigo no perfil anterior ou restaure a cópia anterior em um perfil separado. Dados criados em 0.9 não têm garantia de leitura em versões anteriores.

O ensaio de compatibilidade criou uma tentativa e uma aprovação sintéticas com cada versão de 0.3 a 0.9 e importou no destino 0.9 pelos dois caminhos. Esse cenário não abrange todas as combinações possíveis de versões, histórico e navegador. Veja os resultados em [qa09](../reports/qa09.json).
