# Migração e cópias de progresso

## Atualizar o aplicativo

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
