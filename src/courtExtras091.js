// Cada linha é um caso independente escrito para um dos três recortes.
// Cinco casos TJSP, cinco TRF3, cinco TRT2 por objetivo transversal.
// Os dois dígitos iniciais denotam nível editorial e chave na ordem de autoria.
// A ordem publicada é fixa, vinculada à revisão. A mesma família não
// representa novidade conceitual ao trocar de tribunal.
const editions=['TJSP25','TRF324','TRT225']
export function extraCourts(id){
 const court=editions.indexOf(id)
 if(court<0)return []
 const result=[]
 for(const [block,lines] of cases.trim().split(/\n\n+/).entries()){
   const [header,...rows]=lines.split('\n')
   const [topic,instruction,tip]=header.split('|')
   if(rows.length!==20)throw Error('Bloco de lógica '+block+' incompleto · '+rows.length)
   const choices=rows.slice(0,5).map(line=>line.split('|'))
   for(const row of rows.slice(5+court*5,10+court*5)){
     const [data,reason,target]=row.split('|'),level=+data[0],key=+data[1],n=result.length+1
     const prompt=data.slice(3)+' '+instruction
     const order=[0,1,2,3,4]
     let seed=(court+1)*273+n*37+251
     for(let k=4;k>0;k--){
       seed=seed*48271%2147483647
       const j=seed%(k+1)
       ;[order[k],order[j]]=[order[j],order[k]]
     }
     const options=order.map(i=>{
       const [text,definition,sample]=choices[i]
       const numeric=Number.isFinite(Number(text))
       const diff=Number(text)-Number(choices[key][0])
       const detail=numeric&&diff?'A proposta de '+text+' fica '+Math.abs(diff)+(diff>0?' acima':' abaixo')+' do valor que satisfaz os dados. '+reason+' ':i===key?reason+' ':''
       return [text,numeric?detail+'Confira a unidade e a etapa que a pergunta pede.':detail+definition+' Exemplo — '+sample]
     })
     result.push({id:id+'.X.v1.Q'+n,section:'X',subject:'Raciocínio lógico-matemático',topic:target||topic,level,prompt,options,
       answer:order.indexOf(key),example:choices[key][2],tip,reason,rule:choices[key][1],family:'RL.'+(block+1)})
   }
 }
 return result
}

const cases=`D10.M02.T03|Que relação lógica liga as duas condições destacadas pelo sentido da regra?|Teste a situação em que ambas ocorrem e a situação em que apenas uma ocorre.
Conjunção|As duas condições são exigidas simultaneamente.|Com senha e crachá, apenas a senha não basta.
Disjunção inclusiva|Pelo menos uma basta e ambas são permitidas.|Quem estudou inglês ou espanhol pode ter estudado as duas línguas.
Disjunção exclusiva|Uma ocorrência é obrigatória e a combinação das duas é proibida.|Um voto válido vai para exatamente um de dois nomes.
Condicional em um sentido|Uma condição garante a outra, sem impor a volta.|Morar em Santos implica morar em São Paulo, mas o inverso não vale para o estado inteiro.
Bicondicional|Cada condição é necessária e suficiente para a outra.|Um inteiro é par exatamente quando é divisível por dois.
20 Para entrar no arquivo exigem-se identificação e assinatura do livro.|Nem assinar sem se identificar nem apenas mostrar documento atende à regra.
22 O recurso terá um único relator, escolhido entre Joana e Rui.|A palavra único impede a dupla e obriga uma escolha.
34 A etiqueta é azul exatamente nos processos que têm prioridade.|Ser azul garante prioridade e ter prioridade garante a cor.
31 Para justificar a falta serve declaração médica, comprovante de audiência ou os dois juntos.|Cada justificativa isolada basta e a dupla é expressamente aceita.
43 Sempre que o cofre é aberto, um aviso é emitido. Testes também podem gerar esse aviso sem abertura.|A abertura basta para o aviso, mas o teste impede inferir a volta.
33 Se a perícia atrasar, o gabinete será avisado. Outros eventos também permitem avisá-lo.|O atraso aciona o aviso, sem ser a única causa possível.
24 A catraca libera a passagem se, e somente se, a ficha está válida.|O texto impõe as duas implicações.
11 A pesquisa inclui quem usa o site, o aplicativo ou ambos.|Um usuário dos dois canais continua elegível.
42 Cada guia válida é classificada como paga ou pendente, nunca nas duas situações.|A classificação é obrigatória e mutuamente excludente.
30 Uma tarefa só é considerada revisada com leitura do anexo e conferência dos totais.|As duas ações integram uma exigência cumulativa.
41 O acordo é registrado se houver pedido do empregado ou do empregador. Pedidos conjuntos são aceitos.|Um pedido já satisfaz a regra e dois são admitidos.
10 O formulário precisa trazer tanto a função quanto a jornada.|A expressão tanto quanto exige as duas informações.
33 Toda conciliação gera ata. Também há atas de audiências sem conciliação.|Da conciliação se deduz a ata, da ata não se deduz a conciliação.
52 Cada servidor deve optar entre usufruir hoje a folga integral ou transferi-la integralmente, sem acumular as escolhas.|A regra inviabiliza adotar as duas soluções ou nenhuma.
44 O código de alerta fica ligado durante todos e apenas os intervalos em que a sala está ocupada.|A coincidência dos intervalos exclui ocupação sem sinal e sinal sem ocupação.

D10.M04.T01|Qual operação explica o raciocínio apresentado?|Escreva a regra como “se P, então Q” e marque qual informação foi acrescentada.
Afirmação do antecedente|A ocorrência da condição suficiente autoriza inferir a consequência.|Se há gelo, há água. Há gelo, logo há água.
Negação do consequente|A ausência da consequência necessária exclui o antecedente.|Se é quadrado, tem quatro lados. Uma figura de três lados não é quadrado.
Afirmação do consequente|Concluir a condição a partir do efeito é inválido sem a recíproca.|Toda rosa é flor. Uma flor pode ser lírio.
Negação do antecedente|Ausência da condição suficiente não exclui a consequência.|A bicicleta dispensa gasolina. Não ser bicicleta não obriga uso de gasolina.
Encadeamento de implicações|A consequência da primeira regra é a condição da segunda.|Se P implica Q e Q implica R, P implica R.
32 Se falta anexo, o sistema emite aviso. O aviso apareceu. Concluiu-se que falta anexo.|Também poderia existir outro motivo para a mensagem.
20 Se o lacre rompe, há vistoria. O lacre rompeu. Logo haverá vistoria.|O rompimento confirma precisamente a condição suficiente.
41 Todo despacho urgente ganha um sinal. O despacho não tem sinal. Portanto não é urgente.|Ser urgente seria incompatível com a ausência do sinal exigido.
34 Se o prazo acaba, a lista fecha. Se a lista fecha, novas inscrições cessam. Logo o fim do prazo impede novas inscrições.|O fechamento é o termo que conecta as regras.
53 Se existe plantão, há recepção. Não há plantão. Concluiu-se que não haverá recepção.|Pode haver recepção no horário normal.
44 A liberação exige senha e toda senha válida exige registro prévio. Considerando que a senha exigida é válida, deduziu-se que a liberação exige registro prévio.|A senha válida serve de elo entre liberação e cadastro.
33 Todo documento publicado foi revisado. A minuta não foi publicada. Logo, dizem, ela não foi revisada.|A revisão pode ter ocorrido antes de se decidir pela publicação.
21 Se a chave foi usada, o contador avançou. O contador não avançou. Logo a chave não foi usada.|O segundo fato exclui o resultado obrigatório.
52 Quando há emergência, a sala fica livre para uso. Ela está livre. Disso se deduziu uma emergência.|Disponibilidade da sala não exige a existência de emergência.
10 Quem termina o curso recebe certificado. Bia terminou. Concluiu-se que Bia recebe certificado.|Bia satisfaz a condição declarada.
51 O protocolo de uma reclamação requer código gerado. Não houve geração de código. A reclamação não foi protocolada.|A falta de requisito necessário afasta o protocolo.
42 Todo turno extra é anotado. Houve anotação. Disso o gestor inferiu turno extra.|A anotação também pode identificar o turno regular.
34 Um acordo homologado entra no cadastro. O ingresso no cadastro produz recibo. A homologação do acordo, então, leva ao recibo.|O cadastro liga a hipótese ao recibo.
20 Se o ponto é retificado, a folha é recalculada. O ponto foi retificado. Portanto a folha é recalculada.|O fato confirma a hipótese da regra.
43 O supervisor afirmou que um treinamento gera melhoria. Como não houve treinamento, concluiu que não houve melhoria.|Outros fatores poderiam melhorar o resultado.

D10.M01.T01|Qual região de um diagrama de dois conjuntos corresponde à seleção solicitada?|A e B representam os dois grupos na ordem citada. Considere o universo inteiro indicado.
Interseção de A e B|Procure apenas a parte comum aos dois grupos.|Quem dirige e pedala pertence aos dois grupos.
União de A e B|Inclua todo integrante de pelo menos um grupo, uma vez só.|A lista de participantes de qualquer dia reúne os de sábado, domingo ou ambos.
Diferença de A para B|Parta de A e exclua todos os membros de B.|Só leitores de jornais, excluídos os leitores de revistas.
Diferença simétrica|Reúna os exclusivos dos dois lados, deixando de fora o trecho comum.|Quem faltou em exatamente uma das duas reuniões.
Complemento da união|É a região do universo que fica fora dos dois conjuntos.|Moradores sem carro e sem bicicleta.
12 A registra documentos assinados. B, documentos publicados. Selecione os assinados ainda sem publicação.|Interessa a parcela da primeira lista que não está na segunda.
31 Em um fórum, A é o grupo dos intérpretes e B o dos tradutores. Convoque toda pessoa habilitada em ao menos uma função.|A dupla habilitação não exclui ninguém.
23 Na conferência entre os sistemas A e B, o relatório deve mostrar processos registrados em um único sistema.|Faltas em qualquer direção importam. Concordâncias ficam de fora.
40 A marca pedidos com custas, B marca pedidos com perícia. A amostra exige ambas as despesas.|Um único tipo de despesa é insuficiente.
34 Entre todos os volumes do arquivo, A identifica os digitalizados e B os microfilmados. Recupere os que não têm nenhum dos dois formatos.|Ambos os registros precisam estar ausentes.
20 A indica arquivos de junho, B arquivos sigilosos. Procure os sigilosos daquele mês.|Mês e sigilo funcionam como critérios simultâneos.
44 A indica quem recebeu ligação, B quem recebeu mensagem. A equipe vai visitar as pessoas ainda não contatadas por nenhum dos dois meios.|A visita se destina ao exterior dos dois conjuntos.
33 A contém processos da planilha e B os do sistema. Localize as divergências de presença entre bases.|O caso deve estar em uma base e faltar na outra, independentemente da direção.
52 A agrupa despesas planejadas e B as executadas. Liste as planejadas que restam executar.|Removem-se de A inclusive os registros comuns às listas.
21 Para distribuir um manual, A contém efetivos e B todos os chefes. Entregue um exemplar por pessoa que seja efetiva ou chefe, inclusive quem atende às duas descrições.|A chefia não exclui efetivos e ninguém precisa de dois exemplares.
43 A e B são duas escalas. Pague um auxílio somente a quem atuou em uma das escalas e não na outra.|Atuar em ambas elimina o direito definido na hipótese.
32 A representa empregados com curso de segurança e B os que fizeram reciclagem. Chame para reciclagem quem já concluiu o curso mas ainda não a fez.|Comece pelos inscritos em A, retirando os presentes em B.
14 A representa presença na sessão inicial. B representa presença na final. Identifique os ausentes em ambas.|Procura-se quem ficou fora de cada lista de presenças.
51 A marca adicionais por risco e B por jornada. Calcule o número de trabalhadores que recebem algum desses adicionais, sem duplicação.|A interseção entra uma única vez no grupo total.
30 A contém vagas de manhã e B as de teletrabalho. Filtre vagas matutinas que permitem trabalho remoto.|É preciso satisfazer os dois atributos ao mesmo tempo.

D10.M03.T01|Que alternativa descreve exatamente todas as combinações de P e Q que refutam a afirmação?|Para negar uma afirmação universal basta um contraexemplo. Aqui cada um dos dois valores pode variar.
P verdadeiro e Q falso|Somente esse par viola a implicação de P para Q.|Choveu e o chão não molhou contradiz “se chove, o chão molha”.
P falso e Q verdadeiro|Essa é a combinação que refuta “se Q, então P”.|Quem recebeu prêmio sem inscrição refuta “premiado implica inscrito”.
Ambos falsos|Essa combinação exclui até mesmo a ocorrência de um dos eventos.|Nenhum ônibus chegou, nem o azul nem o verde.
Ambos verdadeiros|Essa combinação mostra que os fatos podem coexistir.|Alguém tem emprego e estuda.
Valores diferentes, em qualquer ordem|A divergência em qualquer direção derruba a equivalência.|Duas listas que deveriam coincidir falham se alguém figura só em uma delas.
30 P significa receber um pedido e Q, gerar número. Afirma-se que todo pedido recebido gera número.|Para contradizer, receba sem numerar.
44 P é estar assinado e Q, estar válido. Diz-se que um registro é válido se e somente se estiver assinado.|Uma assinatura sem validade ou validade sem assinatura já impede a equivalência.
33 P indica tramitação urgente e Q, tramitação ordinária. O manual diz que os dois ritos nunca coincidem.|Um exemplo em que ambos coincidem derruba a incompatibilidade.
22 P é usar correio e Q é usar malote. Toda remessa emprega pelo menos um desses meios.|Uma remessa sem qualquer dos dois meios é o único tipo que viola o mínimo.
51 P indica revisão e Q, publicação. Afirma-se que só se publica com revisão.|Publicar sem revisar faz Q verdadeiro e P falso.
41 P é constar do cadastro e Q é obter a credencial. Constar do cadastro é condição necessária para obter a credencial.|A credencial sem cadastro quebraria a necessidade.
23 P representa atraso e Q, antecipação. Um servidor garante que é impossível haver ambos no relatório mensal.|Um relatório em que se verificam os dois tipos basta para contradizer a garantia.
50 P é haver auditoria e Q é preservar os arquivos. A auditoria é condição suficiente para preservá-los.|Há quebra da suficiência quando a auditoria acontece sem preservação.
34 P representa assinatura digital e Q, validação no portal. A equipe afirma que cada estado implica o outro.|A dupla implicação falha em qualquer diferença de estados.
32 P indica vaga interna e Q, vaga externa. Diz-se que há vaga interna ou externa, admitida oferta simultânea.|A única falta ocorre quando ambas as ofertas estão ausentes.
42 P é saldo de horas e Q é pagamento extra. Cada lançamento precisa trazer um desses resultados ou os dois.|Um lançamento sem saldo nem pagamento contraria a exigência.
31 P denota haver registro e Q, a concessão do benefício. Todo benefício concedido pressupõe registro.|Concessão com registro ausente é o contraexemplo.
54 P é ter alteração na jornada e Q, haver retificação da folha. A alteração é necessária e suficiente para a retificação.|A falta de uma das implicações produz valores distintos.
20 P é realizar inspeção e Q é entregar laudo. Sempre que ocorrer inspeção haverá laudo.|A inspeção sem entrega é a única violação possível.
43 P é trabalhar no sábado e Q, no domingo. Nenhum integrante da equipe trabalha nos dois dias.|Uma pessoa com os dois plantões basta para desmentir o universal.

D11.M02.T01|Que dia da semana resulta da contagem solicitada?|Sete dias inteiros preservam o dia da semana. Conte o ponto de partida apenas se ele for o primeiro da lista.
Segunda-feira|É o dia imediatamente posterior ao domingo e três dias depois da sexta.|Quinta mais quatro dias leva à segunda.
Terça-feira|Ela chega dois dias após o domingo ou três antes da sexta.|De sábado até terça avançam-se três dias.
Quarta-feira|É o ponto médio entre a segunda e a sexta da mesma semana.|Três dias antes do sábado é quarta.
Quinta-feira|Está quatro dias depois do domingo e dois antes do sábado.|Segunda mais dez dias cai na quinta.
Sexta-feira|Fica cinco dias depois do domingo e dois antes do domingo seguinte.|Uma semana após a sexta volta a ser sexta.
12 Hoje é domingo. Uma inspeção ocorrerá daqui a dez dias corridos. Em que dia ela ocorrerá?|Dez dias equivalem a uma semana e três dias. Avance três a partir de domingo.
31 A primeira das doze páginas de uma agenda diária corresponde a sexta. A que dia corresponde a última?|A página 12 fica onze dias depois da primeira. Avançar quatro dias a partir da sexta leva à terça.
43 Uma diligência terminou num domingo e durou 18 dias consecutivos, incluindo início e fim. Qual o dia inicial?|Volte 17 dias, equivalentes a duas semanas e três dias. Domingo menos três é quinta.
54 Em escala iniciada domingo, as visitas são de dez em dez dias corridos. Quando ocorre a quinta visita, contando a abertura?|Quatro intervalos totalizam 40 dias. Domingo mais cinco é sexta.
20 Uma pasta passou quatro noites em trânsito e chegou na sexta de manhã. Em que dia saiu à noite?|Volte pelas noites de quinta, quarta, terça e segunda. A partida ocorreu na segunda.
31 A conferência seria no sábado. Foi adiada dez dias e depois antecipada sete. Qual o dia final?|O saldo é de três dias após sábado. Domingo, segunda, terça.
43 Um mês de 31 dias começa numa terça. Em que dia da semana cai o último dia desse mês?|Do dia 1 ao dia 31 passam 30 dias. O resto de 30 por 7 é 2.
14 Uma equipe abre a agenda na quarta e fecha dois dias depois. Qual o dia do fechamento?|Um dia leva à quinta e o segundo à sexta.
52 Uma remessa foi recebida na segunda, 26 dias após a expedição. Quando saiu?|Voltar 26 dias equivale a avançar dois, pois 28 é múltiplo de sete.
40 Um curso conta dez dias úteis de segunda a sexta, sem feriados. O primeiro encontro foi terça. Em que dia caiu o décimo?|A primeira semana fornece quatro dias, a segunda cinco. O décimo é a segunda seguinte.
23 Uma visita marcada na terça foi transferida para 48 horas depois, mantendo o horário. Qual é o novo dia?|São dois ciclos completos de 24 horas. De terça chegamos à quinta.
44 Um relatório é impresso a cada quatro dias corridos, começando domingo. Qual o dia da quarta impressão?|São três intervalos de quatro dias. Doze deixam resto cinco ao dividir por sete.
30 Um evento termina na quarta, após três dias consecutivos de encontros. Em que dia começou?|O dia final conta. Retroceda dois dias, chegando à segunda.
51 Em um ano comum, 1º de janeiro foi domingo. Em que dia caiu 28 de fevereiro?|Janeiro contribui com 31 dias e fevereiro com 27 deslocamentos até o dia 28. O resto de 58 por sete é dois.
42 A reunião acontece no dia que antecede em nove dias a entrega de sexta. Em que dia ocorre?|Subtraia uma semana e dois dias de sexta. O resultado é quarta.

D11.M02.T01|Qual é a direção final solicitada?|Use o ponto de partida como origem. Para deslocamentos, cancele os passos em sentidos opostos. Para giros, acompanhe a orientação do corpo.
Norte|No mapa usual corresponde a subir, sem componente horizontal.|Virar à esquerda quando se olha para leste aponta ao norte.
Sul|O resultado fica abaixo da origem no mapa convencional ou aponta para baixo.|Um giro de meia-volta a partir do norte termina ao sul.
Leste|É o sentido positivo do eixo horizontal no mapa convencional.|Ao olhar para o norte, o braço direito aponta a leste.
Oeste|Corresponde ao sentido esquerdo do mapa com norte no topo.|Uma volta de 180 graus a partir do leste leva a oeste.
Nordeste|Os deslocamentos líquidos para norte e leste são iguais e positivos.|Dois passos para cima e dois à direita produzem essa diagonal.
23 Uma pessoa está voltada ao sul e faz um quarto de volta à direita. Para onde olha?|Quem olha para baixo no mapa tem o oeste à direita.
44 Uma caixa foi movida 6 m para leste, 4 para norte e 2 para oeste. Onde está em relação ao início?|Restam quatro metros a leste e quatro ao norte. Os dois componentes iguais formam a diagonal.
10 Um mapa tem norte no topo. Um elevador de cargas foi representado exatamente acima da entrada. Em que direção fica a representação do elevador em relação à entrada?|A posição está na mesma vertical do desenho, acima da referência.
32 Quem olha para o poente gira 90 graus para cada lado sucessivamente e depois dá meia-volta. Para onde olha, tomando o poente como oeste?|Os giros em sentidos opostos se anulam. A meia-volta inverte o oeste.
41 O setor A fica 20 m a oeste de B. C fica 15 m ao sul de B e D fica 20 m a oeste de C. Onde fica D em relação a A?|A e D têm a mesma posição horizontal. D fica quinze metros abaixo.
31 A seta de uma placa apontava a leste. Foi girada três quartos de volta em sentido anti-horário. Em que sentido aponta agora?|A sequência é norte, oeste e sul.
42 Partindo da porta, uma visitante avança 7 passos ao norte e 5 a leste, depois volta 7 ao sul. Onde fica seu destino em relação à porta?|Os deslocamentos verticais se anulam, restando cinco passos para leste.
53 A câmera olha para a mesma direção que ficaria à esquerda de quem olha para o norte. Ela gira 720 graus. Para onde termina apontada?|A direção inicial é oeste. Duas voltas completas não a alteram.
20 O protocolo fica ao sul da portaria na mesma rua reta orientada de norte a sul. Qual o sentido da caminhada do protocolo à portaria?|O trajeto solicitado inverte a referência inicial.
34 O balcão está a 3 m a oeste e 3 m ao sul do arquivo. Em qual direção o arquivo se encontra visto do balcão?|Para voltar ao arquivo avance o mesmo tanto para leste e norte.
54 Uma rota segue 8 quadras ao norte, 3 ao oeste, 5 ao sul e 6 ao leste. Em relação à origem, onde termina?|O saldo é três para leste e três para norte.
21 Uma bússola aponta para o norte. Em que direção aponta a extremidade oposta da mesma agulha horizontal?|Extremidades opostas diferem em meia-volta.
33 A pessoa de frente para o leste gira à esquerda, anda e vira novamente à esquerda. Para onde olha?|O primeiro giro aponta ao norte, o segundo ao oeste.
40 Um mensageiro dá a volta completa no quarteirão e depois vai ao sul 2 m e ao norte 9 m. Onde termina em relação à origem?|A volta não desloca o ponto final. Há saldo de sete metros ao norte.
12 O galpão está imediatamente à direita do pátio em uma planta com o norte no alto. Qual é o sentido do pátio para o galpão?|Na orientação indicada, direita corresponde ao leste.

D10.M05.T01|Qual a posição determinada pelas pistas? Considere cinco posições distintas, numeradas a partir de um.|Registre as restrições primeiro. Estar antes não equivale a estar imediatamente antes.
Primeira|Não há ninguém à frente da posição um.|O quinto a partir do fim de uma fila de cinco é o primeiro.
Segunda|Há uma posição anterior e três posteriores.|Quem precede imediatamente o terceiro está em segundo.
Terceira|Duas posições ficam de cada lado do centro.|O terceiro do início também é terceiro do fim.
Quarta|Essa posição antecede apenas a última.|O segundo a contar do fim é o quarto em uma lista de cinco.
Quinta|Todas as demais posições a precedem.|Depois de quatro entregas, a próxima encerra a lista de cinco.
12 Dois processos são mais antigos que P e dois mais recentes. Ordenando do mais antigo ao mais novo, onde fica P?|Os dois anteriores ocupam os lugares um e dois.
31 As pastas A, B e C são consecutivas nessa ordem. C ocupa a posição central. Onde está B?|O centro é o lugar três e B vem logo antes dele.
54 Os cinco dossiês são R, S, T, U e V. R vem antes de S e de T. S vem antes de U. V vem depois de T e de U. Onde fica V?|R e S antecedem U direta ou indiretamente. Somados a U e T, são quatro anteriores a V.
43 Em uma lista de cinco depoentes, o último é Gil. Ana vem imediatamente depois de Lia. Lia ocupa o centro. Qual é a posição de Ana?|A posição central é três. A sucessora imediata é a quarta.
20 Ninguém chegou antes de Caio e não houve empates. Qual a classificação de Caio na ordem de chegada?|Zero pessoas anteriores corresponde ao primeiro lugar.
34 P aparece imediatamente após o quarto documento. Onde está P?|A quarta posição tem como única sucessora a posição cinco.
40 Três envelopes ficam estritamente entre o azul e o branco. O branco vem depois. Onde está o azul?|Distância de quatro posições só cabe entre as pontas. O azul é a inicial.
23 Em uma sequência de análises, apenas um relatório será avaliado depois de R. Qual o lugar de R?|De cinco posições, retire a última e obtenha a penúltima.
62 Ana precede Bia, que precede Cris. Cris precede Dani e Eva, sem ordem determinada entre as duas últimas. Onde está Cris?|Há duas pessoas obrigatoriamente antes e duas depois.
51 No armário de cinco níveis numerados de baixo para cima, há duas prateleiras entre o processo e o topo. Qual o nível do processo?|A distância até o nível cinco é três. Subtraia três de cinco.
41 No início do dia, Sara ocupava o último lugar em uma fila de cinco tarefas. Subiu três posições sem empate. Onde ficou?|Partindo de cinco, subtraia três posições.
52 Uma lista foi invertida e o único nome que manteve a posição foi o de Lia. Qual era essa posição?|Na inversão, a primeira troca com a quinta e a segunda com a quarta. Sobra o centro.
30 A senha X precede a Y, que antecede todas as outras, exceto X. Qual o lugar de X na chamada?|Apenas X está antes de Y. A sequência começa com X, Y.
64 Uma máquina encerra a sequência após passar por A, B e C em qualquer ordem e então por D antes de E. Qual é a posição de E?|Os três primeiros ciclos e o ciclo D já consumiram quatro posições.
23 Há exatamente três tarefas concluídas antes da pausa. A primeira após a pausa é a revisão. Em qual posição está a revisão?|A revisão vem logo depois da terceira tarefa.

D10.M02.T01|Como classificar o enunciado inteiro segundo a lógica proposicional elementar?|Procure uma declaração que possa ser verdadeira ou falsa. Distinga um pedido, uma pergunta e uma variável sem valor atribuído.
Proposição simples|Uma afirmação declarativa pode ter valor lógico mesmo quando falsa.|“Nove é par” é uma proposição falsa.
Proposição composta|Duas ou mais proposições estão ligadas por um conectivo lógico.|“Chove e faz frio” combina duas afirmações.
Sentença aberta|O valor depende de uma variável não fixada nem quantificada.|“x é maior que 7” depende de x.
Interrogação direta|Busca uma resposta em vez de afirmar um fato.|“Qual é o prazo?” pede informação.
Ordem ou solicitação no imperativo|Expressa a ação que se espera do leitor.|“Aguarde sua vez” orienta conduta.
13 “Qual setor recebeu o malote?”|O pedido de informação não tem valor de verdade.
24 “Apresente o documento original na entrada.”|O verbo apresenta uma instrução a cumprir.
30 “O quadrado de onze é cento e vinte.”|A frase é declarativa. Estar matematicamente errada não a impede de ser proposição.
42 “O inteiro n deixa resto um na divisão por quatro.” n não foi especificado.|O caso n igual a cinco é verdadeiro e n igual a seis é falso.
21 “O arquivo foi fechado e o relatório foi enviado.”|É possível avaliar separadamente o fechamento e o envio.
32 “A sala de número x está disponível.” O símbolo x representa um número ainda livre.|A referência depende da escolha de x.
41 “Se o preço cair, a contratação caberá no orçamento.”|A condição e a consequência formam duas proposições ligadas.
14 “Confira o horário antes de sair.”|O destinatário recebe um comando.
23 “Quem assinou a certidão às oito horas?”|A pergunta investiga a autoria da assinatura.
30 “Existe pelo menos um múltiplo de cinco entre seis e doze.” Trate a declaração aritmética quantificada como um único átomo proposicional.|O número dez confirma a declaração e nenhuma variável está livre.
20 “A sala três tem doze cadeiras.”|O número de cadeiras pode ser verificado. Há uma única declaração.
33 “O acordo já foi homologado?”|Uma resposta sim ou não atenderia à pergunta. A frase em si não afirma a homologação.
42 “y + 8 = 20.” y é uma variável real sem quantificador.|A igualdade depende do valor escolhido. Ela vale para doze e falha para zero.
51 “Ou o contrato é renovado ou o serviço terminará, mas não ambos.”|Há duas declarações possíveis ligadas por exclusão.
14 “Por favor, registre a saída.”|A expressão de cortesia não muda o pedido expresso no imperativo.

D10.M05.T01|Marque o número que atende à pergunta.|Identifique a unidade e experimente o resultado nos dados da situação.
1|Uma unidade indica ocorrência única.|De duas opções incompatíveis, escolher exatamente uma ocupa um lugar.
2|Duas unidades formam um par.|Quatro pessoas divididas aos pares formam duas duplas.
3|Três unidades equivalem à metade de seis.|Uma atividade de seis horas a ritmo dobrado leva três.
4|Quatro unidades podem ser separadas em dois pares.|Dois turnos com duas reuniões distintas em cada somam quatro.
5|Cinco unidades completam metade de uma dezena.|Uma sequência de dez passos ocupa cinco pares de passos.
22 Cada caixa guarda até sete autos. Qual o menor número de caixas para arquivar dezoito autos inteiros?|Duas guardam só 14. Na terceira entram os quatro restantes.|D08.M02.T02
34 Quantos números pares há no intervalo inteiro de 11 a 20, inclusive?|Liste 12, 14, 16, 18 e 20. A extremidade direita conta.|D08.M03.T01
51 Uma fila foi dividida em grupos de seis e sobrou uma pessoa. Duas pessoas saíram e três chegaram. Quantas sobram ao formar novamente grupos de seis?|O saldo de pessoas é mais uma. O resto vai de um para dois sem completar outro grupo.|D08.M02.T02
40 Duas rodas dão uma volta a cada 4 e 6 segundos. Partem alinhadas. Quantas vezes completam simultaneamente uma volta nos 20 segundos seguintes, excluída a partida?|O primeiro múltiplo comum positivo é 12. O seguinte é 24 e já excede a janela.|D08.M03.T01
62 Três chaves, cada uma abre uma porta diferente entre três. Cada teste usa uma chave em uma porta e não há pistas visuais. Quantos testes malsucedidos no máximo são necessários na estratégia ótima para identificar todas as portas? Considere também falhas evitáveis como desnecessárias.|Para a primeira chave podem falhar duas portas. A terceira é certa por exclusão. Na segunda chave pode falhar mais uma, e só uma. Assim, o máximo é três.|D10.M05.T01
30 Na sequência de etiquetas A, B, B, C, C, C, quantas letras distintas ocorrem exatamente duas vezes?|Só B aparece duas vezes. A ocorre uma e C três.|D11.M01.T01
42 A senha correta pertence a 14, 17, 20, 23 e 26. Descartam-se números ímpares. Quantas possibilidades restam?|Restam 14, 20 e 26. Cada um termina em algarismo par.|D08.M03.T01
34 Seis representantes se cumprimentam uma única vez por par. Quantos cumprimentos envolvem uma representante determinada?|A representante cumprimenta cada uma das outras cinco pessoas. Os encontros entre terceiros não entram.|D10.M05.T01
21 Duas pessoas leem cada uma oito páginas por hora. Sem sobreposição, em quantas horas leem um caderno de 32 páginas juntas?|Somam 16 páginas por hora. Divida 32 por 16.|D08.M07.T01
63 Oito gavetas fechadas estão numeradas de 1 a 8. Abrem-se as de número par. Em seguida, inverte-se o estado das de número múltiplo de três. Quantas terminam abertas?|Abrem-se 2, 4, 6 e 8. A inversão abre a 3 e fecha a 6, mantendo quatro.|D10.M01.T01
41 Com pastas verdes e azuis no armário, há sete pastas ao todo. Se há três verdes a mais que azuis, quantas são azuis?|Retire três verdes. As quatro restantes se repartem igualmente. São duas azuis.|D09.M02.T01
33 Um funcionário começa a atender às 8 horas e inicia novo atendimento a cada 45 minutos sem pausas. Quantos inícios ocorrem antes das 11 horas?|Os horários são 8h, 8h45, 9h30 e 10h15. Às 11h já não conta.|D11.M02.T01
71 Três relatos tratam de uma única caixa entre A, B e C. “Está em A”, “não está em B” e “não está em A”. Se exatamente dois relatos são verdadeiros, quantas localizações são possíveis?|Primeiro e terceiro são opostos. O segundo deve ser verdadeiro, logo B sai. Restam A e C, duas localizações.|D10.M05.T01
24 Um plantão de quinze horas é dividido em três turnos iguais, sem sobreposição. Quantas horas tem cada turno?|Três partes de cinco recompõem as quinze horas.|D08.M02.T02
52 Uma pasta muda de mesa no fim de cada dia em ciclo P, Q, R, S, P. Sai de P. Qual o menor número de mudanças para chegar à mesa imediatamente anterior a P no ciclo?|A anterior é S. Partindo de P, visite Q, R e S nessa ordem.|D11.M01.T01

D08.M07.T01|Qual o valor numérico solicitado?|Antes da conta, diferencie pessoas de grupos, eventos de intervalos e parcelas de totais.
6|Seis unidades recompõem duas porções de três.|Duas equipes de três lugares ocupam seis lugares.
7|Sete é uma unidade acima de uma meia dúzia.|Seis envelopes e uma via adicional somam sete itens.
8|Oito unidades equivalem a dois grupos de quatro.|Quatro guichês com dois funcionários cada exigem oito funcionários.
9|Nove é o quadrado de três.|Três linhas de três assentos oferecem nove lugares.
10|Uma dezena corresponde a cinco pares.|Cinco pastas com duas vias em cada perfazem dez vias.
32 Numa planta em escala 1 para 200, uma sala mede 4 cm de comprimento. Qual o comprimento real em metros?|Multiplique 4 por 200. Os 800 centímetros equivalem a oito metros.|D08.M06.T02
41 A quantidade de senhas emitidas cresce de três em três. A primeira contagem mostra 2 e a última 20. Quantas contagens houve, incluídas ambas?|A diferença é 18, logo existem seis intervalos e sete contagens.|D11.M01.T01
23 Um piso retangular de 3 por 6 metros terá metade da área revestida. Quantos metros quadrados recebem revestimento?|A área total é 18. Metade de 18 é nove.|D08.M08.T01
54 Depois de uma redução de 20% uma caixa contém oito pacotes. Quantos continha antes?|Oito são 80% do original. Oito dividido por 0,8 é dez.
60 Três contratos exigem fiscalização a cada dois, três e seis dias. A primeira fiscalização conjunta foi hoje. Em quantos dias ocorrerá a próxima?|Seis é divisível pelos três períodos. Dois e quatro não são divisíveis por três.|D08.M03.T01
44 Uma fila tinha doze pessoas quando uma quarta parte desistiu. Depois chegou mais uma. Com quantas ficou?|Um quarto de doze é três. Doze menos três mais uma dá dez.|D08.M04.T01
31 Numa régua de consulta, 21 cm equivalem a 3 km. Quantos centímetros representam um quilômetro?|Divida os 21 centímetros pelas três unidades de distância.
12 Uma cartilha tem quatro partes de duas páginas cada, sem capa. Quantas páginas há?|Quatro vezes duas páginas dá oito.|D08.M02.T01
50 Um scanner sozinho termina um lote em dez horas. Outro, em quinze. Juntos, mantendo taxas constantes, de quantas horas precisam?|As taxas somadas são 1/10 + 1/15 = 1/6 de lote por hora. Um lote exige seis horas.|D10.M05.T02
63 Um painel alterna três avisos A, B e C, começando por A. Quantas vezes aparece C nas primeiras 29 exibições?|Há nove ciclos completos e sobram duas posições para A e B. C aparece nove vezes.|D11.M01.T01
20 Uma pessoa percorre 18 km em três horas a velocidade constante. Qual a velocidade em quilômetros por hora?|Divida 18 quilômetros por três horas.
52 Um operador monta uma pasta a cada seis minutos e troca de tarefa aos 50 minutos. Quantas pastas inteiras conclui?|Oito pastas usam 48 minutos. A nona exigiria 54.|D10.M05.T02
43 As idades de dois aprendizes somam 35 anos. A diferença entre elas é de três anos. Quantos anos tinha o mais novo sete anos atrás?|A idade atual menor é (35 − 3) ÷ 2 = 16. Retire sete anos e obtenha nove.|D10.M05.T02
21 Um marcador começa no número 4, avança seis e recua três a cada rodada completa. Que número marca ao fim de uma rodada?|Somam-se seis para chegar a dez. O recuo de três leva a sete.|D11.M01.T01
34 A empresa oferece quatro rotas diretas e três ligações por um terminal com duas opções de saída para cada ligação. Quantos trajetos distintos há?|O terminal oferece três vezes duas combinações. Acrescente as quatro diretas.|D13.M01.T01

D08.M07.T01|Selecione o valor pedido, na unidade indicada na pergunta.|Escreva a base antes de calcular uma variação. Se houver mais de uma etapa, nomeie cada subtotal.
10|Uma décima parte de cem corresponde a dez unidades.|Dez de cinquenta são 20%.
15|Quinze é a quarta parte de sessenta.|Um quarto de uma hora leva quinze minutos.
20|Vinte corresponde à quinta parte de cem.|Um grupo de cem dividido em cinco equipes iguais fornece vinte por equipe.
25|Vinte e cinco representa um quarto de cem.|Com quatro caixas de vinte e cinco itens há cem itens.
30|Trinta corresponde a três dezenas.|Seis lotes de cinco totalizam trinta.
13 De cem pastas, um quarto será arquivado hoje. Quantas são?|Dividir cem por quatro dá vinte e cinco.|D08.M04.T01
24 Cada selo custa R$ 1,50. Quantos reais pagam vinte selos sem desconto?|Vinte vezes um real e cinquenta centavos resulta em trinta reais.|D08.M06.T03
41 Quantos minutos decorrem entre 23h52 de um dia e 0h07 do seguinte?|Até a meia-noite são oito minutos e depois mais sete. Ao todo quinze.|D08.M06.T02
52 Um terreno retangular mede 12 m de perímetro e tem largura de 2 m. Se o comprimento for multiplicado por 5 e a largura mantida, qual será o novo comprimento em metros?|O semiperímetro é seis. Subtraindo a largura, o comprimento original é quatro. Cinco vezes quatro dá vinte.|D08.M08.T01
60 Um livro tem 90 páginas. Em três dias sucessivos foi lida metade do que restava no início do dia, depois um terço do novo saldo e depois dois terços do saldo seguinte. Quantas páginas sobraram?|Após a primeira leitura restam 45. A segunda retira quinze e deixa trinta. A terceira retira vinte e deixa dez.|D08.M04.T01
32 Uma despesa passou de R$ 150 a R$ 180. Qual a taxa de aumento em porcentagem?|A diferença de trinta sobre os 150 iniciais equivale a um quinto.
50 Uma alíquota hipotética de 12% caiu para 10,8%. Qual a queda relativa em porcentagem?|A diferença de 1,2 ponto sobre a base de 12 é um décimo.
43 Um fornecedor cobra R$ 80 por caixa. Um abatimento levou o preço a R$ 60. Qual o desconto percentual?|A redução foi vinte reais. Divida vinte por oitenta para obter 25%.
21 Uma equipe resolveu 45 pedidos em três dias com produção diária constante. Qual a produção por dia?|A taxa diária é 45 dividido por três.
64 Um evento gastou R$ 210 com material e transporte na razão de quatro para três, nessa ordem. Se o transporte fosse reduzido em um terço, quantos reais seriam economizados?|Cada uma das sete partes vale trinta. O transporte custa noventa e um terço disso é trinta.
51 Uma tarefa exige 60 horas de trabalho individual. Com quatro pessoas igualmente produtivas e trabalho perfeitamente divisível, quantas horas de relógio bastam?|A quantidade total de trabalho é fixa. Quatro vezes quinze recompõe sessenta.|D10.M05.T02
24 Uma equipe tem o dobro do efetivo de outra. Juntas somam 45 servidores. Quantos há na maior?|As três partes iguais valem quinze cada. A maior ocupa duas partes.|D09.M02.T01
33 Três quartos de uma lista de cem nomes já foram conferidos. Quantos faltam?|Resta um quarto. Esse quarto contém vinte e cinco nomes.|D08.M04.T01
42 Um balcão funcionou das 9h40 às 12h. Os atendimentos duraram sete minutos cada, sem pausas. Quantos foram concluídos?|O intervalo de duas horas e vinte tem 140 minutos. Divida por sete.|D10.M05.T02
60 Uma impressora leva 30 segundos por cópia. Uma segunda leva 15. Funcionando simultaneamente com capacidade contínua, qual o tempo médio, em segundos por cópia, no conjunto após uma hora?|Em um minuto saem duas e quatro cópias. Sessenta segundos divididos por seis resultam em dez.|D10.M05.T02


D11.M01.T01|Qual transformação descreve todas as passagens entre termos consecutivos exibidos?|Compare as diferenças e os quocientes. Verifique cada passagem antes de escolher.
Somar sempre o mesmo número positivo|Na progressão crescente com passo fixo as diferenças são iguais.|Em 2, 7, 12 e 17 o passo vale cinco.
Multiplicar sempre pelo mesmo número maior que um|O quociente de um termo pelo anterior é constante e maior que um.|Três, nove e vinte e sete têm razão três.
Alternar duas somas positivas diferentes|As diferenças repetem dois incrementos distintos, um de cada vez.|Em 1, 3, 6, 8 e 11 somam-se dois e três alternadamente.
Subtrair sempre o mesmo número positivo|As diferenças são iguais e negativas.|A contagem 21, 18, 15 e 12 cai três por vez.
Somar valores que crescem uma unidade a cada passo|A diferença entre dois saltos consecutivos é sempre um.|Em 2, 4, 7 e 11 os saltos valem dois, três e quatro.
12 Um índice de busca percorreu as posições 1, 3, 8, 10 e 15 nessa ordem.|Os saltos valem dois, cinco, dois e cinco. São alternados.
21 Um arquivo inicial foi subdividido. Em quatro estágios os totais de fragmentos foram 2, 8, 32, 128.|Cada total é o anterior multiplicado por quatro. As diferenças absolutas aumentam.
33 Após cada retirada, as quantidades de folhas foram 86, 73, 60, 47 e 34.|O saldo diminui treze a cada observação.
44 O primeiro setor atendeu sete pessoas. Os acumulados ao fim de cada setor foram 7, 15, 24, 34 e 45.|As diferenças são oito, nove, dez e onze. O incremento aumenta de um em um.
20 Um painel atualiza senhas às 9h40, 9h55, 10h10 e 10h25. Analise os instantes em minutos desde meia-noite.|O salto de hora preserva a distância de quinze minutos.
34 No mutirão, a quantidade de caixas fechadas ao longo da manhã foi 0, 1, 3, 6, 10 e 15.|Entram uma, duas, três, quatro e cinco caixas sucessivamente.
50 As marcas de uma planta estão nas coordenadas −8, −3, 2, 7 e 12.|Cruzar o zero não muda o passo. A diferença entre vizinhas é cinco.
22 A escala usa os dias 2, 6, 7, 11, 12 e 16 de um mesmo mês.|Há intervalos de quatro dias alternados com intervalos de um dia.
41 A razão entre documentos digitais e uma referência fixa foi 0,5, depois 1, depois 2 e por fim 4.|Dobrar meio produz um. Os demais quocientes também são dois.
13 Uma fila observada a cada minuto tinha 19, 17, 15, 13 e 11 pessoas.|A redução é sempre de duas pessoas.
23 A cada revisão o percentual de pendências no lote original era 38%, 31%, 24% e 17%. Considere os valores em pontos percentuais.|Cada queda é de sete pontos. As taxas proporcionais de queda não são iguais.
32 O painel passou sucessivamente pelos totais 14, 17, 24, 27, 34 e 37.|Os saltos são três e sete, repetidos nessa ordem.
44 Os contadores de uma triagem mostram 21, 24, 28, 33, 39.|Três, quatro, cinco e seis são diferenças crescentes com passo unitário.
10 O protocolo reserva os números 105, 115, 125 e 135 para verificações.|O segundo valor supera o primeiro em dez e o mesmo ocorre nos demais pares.
51 O volume acumulado de dados ao fim de quatro medições foi 16, 24, 36 e 54 megabytes.|Multiplique por 1,5 em cada passagem. A razão pode ser maior que um sem ser inteira.

D11.M04.T01|Qual é a principal operação de raciocínio descrita?|Distinga o que é garantido pelas premissas daquilo que é somente uma hipótese.
Dedução válida|A conclusão é obrigatória se as premissas forem aceitas.|Todos os arquivos da caixa são azuis. Este é da caixa, logo é azul.
Generalização indutiva|Uma característica da amostra é projetada em um grupo maior.|Várias peças examinadas duraram muito. Estima-se boa durabilidade para o lote.
Explicação hipotética de um indício|Uma causa plausível é proposta sem ser demonstrada.|A sala está escura. Talvez tenha faltado energia.
Analogia|Uma semelhança relevante serve de base para transferir uma solução.|Duas filas têm gargalos parecidos. Sugere-se usar a triagem da primeira na segunda.
Refutação por contraexemplo|Uma ocorrência incompatível é suficiente para derrubar uma regra universal.|Um mamífero que põe ovos refuta a afirmação de que nenhum põe ovos.
24 A equipe alegou que todo protocolo veio pela internet. Um recibo presencial autêntico foi apresentado para derrubar a tese.|A regra era universal e o recibo documenta uma exceção.
33 As duas varas têm fluxo de atendimento semelhante. Propôs-se reproduzir na segunda a organização das filas que funcionou na primeira.|O motivo da transferência é a semelhança estrutural.
42 Vários expedientes chegaram molhados. O chefe aventou que uma janela aberta poderia ter deixado entrar chuva.|A janela é uma explicação possível do efeito observado.
11 Trinta pastas escolhidas ao acaso no arquivo estavam legíveis. O auditor supõe que a maioria do acervo esteja legível.|O juízo sobre o acervo excede o grupo efetivamente verificado.
50 Nenhum documento sem assinatura segue para publicação. Uma peça seguiu. Concluiu-se que possuía assinatura.|Publicar sem assinatura violaria a primeira premissa.
32 Uma impressora deixa faixas claras. A técnica considera a possibilidade de pouca tinta e decide fazer um teste.|Ela parte de um sintoma e indica uma causa ainda não confirmada.
40 Só há duas rotas possíveis, norte e sul. A norte está fechada. A entrega ocorreu por uma rota aberta. Logo foi pela sul.|Eliminada a primeira possibilidade, sobra uma via.
21 Depois de ler vinte decisões escolhidas ao acaso, uma pesquisadora estima a frequência de certo termo em todas as decisões daquele trimestre.|A estimativa estende as observações para o trimestre inteiro.
54 Um analista afirmou que dividir qualquer inteiro por dois sempre produz outro inteiro. A colega usou o número sete para rejeitar a frase.|Sete dividido por dois é três e meio. Um único número basta.
33 Um setor trata seus pedidos como uma biblioteca trata empréstimos, pois em ambos há registro de saída e de retorno. Resolve copiar o controle de devoluções.|A correspondência entre as atividades sustenta a proposta.
43 O conciliador compara o revezamento de mediadores à troca de corredores numa prova de equipe e adota um roteiro de passagem baseado nessa semelhança.|Um procedimento é transferido entre situações por uma relação comum.
20 Cada escala validada contém duas assinaturas. A escala de maio é validada. Segue que contém duas assinaturas.|O caso particular está coberto pela regra inicial.
34 Um gerente declarou que jamais houve atraso após a reforma. A equipe mostrou a ata de uma sessão posterior que começou tarde.|A ata contradiz a palavra jamais.
52 Um salto nas devoluções coincide com a mudança do formulário. O setor levanta a hipótese de que uma nova instrução esteja confusa.|Uma causa foi sugerida e ainda precisa ser investigada.
11 Após perguntar a parte dos participantes de uma oficina, a coordenação estima a satisfação do conjunto.|A conclusão alcança pessoas que não foram ouvidas.

D11.M04.T02|Considerando as regras como restrições simultâneas, quantos dos quatro candidatos A, B, C e D continuam possíveis para ocupar a única vaga?|Escreva os quatro nomes e risque apenas os incompatíveis. Uma preferência não é uma exclusão.
Nenhum|Uma contradição pode eliminar até a última possibilidade.|Exigir A e proibir A na mesma escolha é impossível.
Um|Todas as possibilidades menos uma foram descartadas.|Se há apenas duas opções e B é impossível, sobra a outra.
Dois|Duas identidades diferentes ainda satisfazem todos os critérios.|Entre os quatro primeiros inteiros positivos há dois pares.
Três|Somente um dos quatro candidatos foi excluído.|De quatro nomes, proibir apenas D deixa três.
Quatro|Nenhuma identidade é afastada por uma condição obrigatória.|Uma preferência facultativa por A não torna os demais inelegíveis.
12 O escolhido estará entre A, B e C. O nome C foi retirado. Não há outro requisito.|O primeiro limite já elimina D. C sai em seguida e sobrevivem A e B.
31 A vaga exige domínio de dois idiomas. A e B conhecem inglês, B e D conhecem francês e são exigidos esses dois idiomas. As listas são exaustivas.|B é o único nome presente nas duas listas.
43 As regras impedem apenas a escolha de alguém que atue nos dois balcões. A atua nos dois, B apenas no primeiro e C e D apenas no segundo.|Somente A satisfaz a condição de impedimento.
50 Somente A ou D podem assumir presencialmente. Somente B ou C podem operar o sistema. O trabalho exige as duas condições.|As listas de aptidão são disjuntas.
24 Todos possuem o certificado exigido. A coordenação manifesta preferência sem caráter obrigatório por quem tem mais experiência.|O único requisito obrigatório já é satisfeito por todos.
41 Candidatos de plantão não podem assumir. B e C estão de plantão. Entre os que sobram, somente D cumpriu a formação obrigatória.|A não tem a formação e os demais concorrentes de D estão de plantão.
53 Não se admite quem esteja simultaneamente nos grupos de auditoria e revisão. A e C auditam. B e C revisam. Ninguém mais exerce essas funções.|Só C está nas duas listas e deve ser afastado.
20 Os quatro nomes pertencem à comissão. O cargo só pode ser ocupado por alguém de fora dela.|Nenhum candidato atende à condição externa.
34 Uma convocação exclui quem faltou a todas as reuniões. Cada um compareceu em pelo menos uma data, mas nenhum compareceu em todas.|Faltar a alguma reunião não implica ter faltado a todas.
62 Exige-se exatamente uma das qualificações X e Y. A possui ambas, B só X, C só Y e D nenhuma.|A dupla e a ausência total são vedadas. B e C passam.
43 O ocupante deve ter trabalhado no turno da manhã ou no da noite, inclusive em ambos. A trabalhou em ambos, B só de manhã, C só à noite e D à tarde apenas.|A união das duas escalas contém três nomes.
14 O regulamento veda dupla ocupação. Nenhum dos quatro interessados ocupa outro posto.|Todos cumprem a única restrição.
52 Há duas turmas, com A e B na primeira e C e D na segunda. O substituto precisa pertencer a turma diferente da de D.|Exclua a segunda turma inteira. Restam os dois da primeira.
30 Para a vaga, a pessoa não pode ser A nem B e precisa ser uma das duas indicadas. Só A e B receberam indicação.|As duas pessoas indicadas são também as duas proibidas.
61 B será escolhido somente se estiver inscrito, mas não se inscreveu. A e D são inelegíveis. C está inscrito e não possui impedimentos.|O requisito de inscrição exclui B. As proibições eliminam A e D. C é o único possível.

D11.M03.T01|Qual transformação geométrica, entre as propostas, produz a mudança completa indicada no plano cartesiano?|Use a origem como centro das rotações, com x crescendo para a direita e y para cima.
Reflexão no eixo horizontal|A abscissa fica e o sinal da ordenada troca.|O ponto (2, 5) vai para (2, −5).
Reflexão no eixo vertical|O sinal de x troca e y permanece.|O ponto (3, −2) vai para (−3, −2).
Meia-volta|As duas coordenadas mudam de sinal.|O ponto (4, 1) vai para (−4, −1).
Quarto de volta anti-horário|A regra é levar (x, y) a (−y, x).|O ponto (2, 3) vai para (−3, 2).
Quarto de volta horário|A regra é levar (x, y) a (y, −x).|O ponto (1, 4) vai para (4, −1).
21 O reflexo de uma marca fica na mesma altura e à mesma distância do lado oposto da reta x = 0. Isso deve ocorrer para cada ponto do desenho.|A altura y fica fixa, e a posição horizontal muda de lado.
43 A figura inteira gira em torno da origem. O vértice (1, 3) passa para (−3, 1) e a orientação relativa dos vértices é preservada.|A ordenada inicial torna-se a abscissa com sinal trocado e o antigo x torna-se y.
52 Um carimbo é espelhado no eixo x e o resultado é espelhado no eixo y. Determine o efeito combinado.|Cada reflexão troca um sinal. Ao fim ambos mudaram.
34 Uma seta dirigida para cima passa a apontar para a direita por um giro de noventa graus.|Do topo para a direita percorremos o sentido dos ponteiros do relógio.
10 O projeto manda conservar x e trocar o sinal de y em todos os pontos da planta.|O conjunto dos pontos fixos é o próprio eixo horizontal.
54 Um mapa sofreu rotação de 270 graus no sentido anti-horário. Qual operação mais curta é equivalente?|Uma volta tem 360 graus. Faltar um quarto para completar a volta equivale a girar um quarto no sentido contrário.
30 Uma peça com forma irregular foi refletida sobre a linha que passa pelos pontos (−1, 0) e (5, 0).|A linha tem ordenada zero para qualquer x. É o eixo horizontal.
63 Uma placa girou meia-volta e depois um quarto de volta horário, ambos em torno do mesmo centro.|A meia-volta soma 180 graus. Retirar 90 deixa 90 graus anti-horários.
41 Em uma grade, cada ponto (x, y) foi substituído pela posição (−x, y), inclusive quando x já era negativo.|O sinal horizontal se inverte nos dois sentidos e não há alteração de altura.
22 Um logotipo assimétrico no centro de uma folha foi girado duas vezes no mesmo sentido por ângulos retos.|Dois ângulos retos somam 180 graus.
32 O vetor que aponta de (0, 0) para (5, −2) passa a apontar para (−5, 2). A peça inteira sofre a mesma rotação.|O vetor novo é o oposto do anterior. Uma meia-volta os relaciona.
61 Uma folha é dobrada sobre a reta que passa pela origem e é perpendicular ao eixo horizontal. Considere a imagem plana após abrir a folha, transferida por contato.|A dobra coincide com o eixo vertical. O contato transfere cada ponto ao outro lado conservando a altura.
44 Um ponteiro se move de oeste para norte pelo menor arco. Considere o norte na parte superior da folha.|Partindo da esquerda em direção ao topo, o giro é horário.
50 Um desenho passa por meia-volta e depois por reflexão no eixo vertical. Qual é o efeito líquido?|O primeiro passo inverte x e y. A reflexão seguinte restaura x e conserva o novo y.
23 Uma seta aponta a leste. Uma única rotação de noventa graus a faz apontar para o norte.|De leste para norte o movimento é contrário aos ponteiros.


D08.M07.T01|Qual modelo descreve a dependência da segunda grandeza em relação à primeira nas condições dadas?|Teste se dobrar a primeira dobra a segunda, reduz a segunda à metade ou segue outra relação.
Proporcionalidade direta|O quociente da segunda pela primeira é constante e não há parcela fixa.|A três reais a peça, duas custam seis e quatro custam doze.
Proporcionalidade inversa|O produto das grandezas positivas permanece constante.|Para distância fixa, dobrar a velocidade média reduz à metade o tempo.
Função afim com termo constante positivo e inclinação positiva|O acréscimo por unidade é constante, mas existe valor inicial diferente de zero.|Cinco reais de entrada mais dois reais por hora.
Relação quadrática pura|A segunda grandeza é um múltiplo positivo do quadrado da primeira.|Ao triplicar a aresta de uma face quadrada a área fica nove vezes maior.
Valor constante|A segunda grandeza não varia com a primeira na faixa informada.|A assinatura mensal sem franquia nem cobrança por uso custa sempre o mesmo.
21 Compare o número de digitadores igualmente produtivos e o tempo para transcrever uma quantidade fixa de páginas, com divisão perfeita do trabalho.|Se há duas vezes mais digitadores, cada um precisa transcrever metade das páginas.
43 Considere o raio de uma praça circular e sua área. Admita que o formato não muda.|A área é π vezes o quadrado do raio. O coeficiente é π.|D08.M08.T01
10 Compare a quantidade de folhas de um maço e sua massa sem embalagem, sendo idênticas todas as folhas.|Multiplique o número de folhas pela massa de uma delas.
32 Compare a quilometragem da corrida e o preço, com bandeirada de R$ 7 mais R$ 2,50 por quilômetro.|Mesmo em zero quilômetro há bandeirada. Cada quilômetro acrescenta a mesma quantia.
54 A licença permite de um a vinte usuários e custa R$ 500 por grupo nesse intervalo. Relacione o número de usuários do grupo ao preço total da licença.|Passar de cinco para dez usuários não muda o preço pago pelo grupo.
42 Uma oficina cobra pelo reparo R$ 40 de deslocamento mais o mesmo preço positivo por hora de trabalho. Avalie horas e custo total.|O deslocamento faz o valor começar em quarenta e as horas acrescentam parcelas iguais.
20 Em uma maquete de escala constante, compare o comprimento desenhado e o comprimento real correspondente.|A razão entre as duas medidas é a escala ou seu inverso, conforme a ordem adotada.
51 Uma verba será distribuída em parcelas iguais sem sobras. Relacione a quantidade de beneficiários ao valor individual, mantendo o total fixo.|Multiplicar o número de participantes pela cota de cada um recompõe a verba.
34 Um plano cadastra gratuitamente novos postos em número ilimitado mediante pagamento anual único. Compare postos cadastrados e desembolso anual total.|O desembolso não depende da quantidade incluída.
63 Num auditório há tantas cadeiras em cada fileira quanto fileiras. Relacione o número de fileiras ao total de cadeiras.|Com n fileiras de n lugares, o total é n vezes n.|D09.M03.T01
13 O lado de uma placa quadrada varia. Relacione o comprimento desse lado à área da placa.|Multiplicar o lado por ele mesmo determina a área.|D08.M08.T01
31 Uma torneira enche sozinha um tanque vazio. Compare sua vazão constante, positiva, e o tempo até encher o mesmo volume.|Vazão multiplicada pelo tempo é o volume fixado.|D10.M05.T02
44 A gratificação mensal por coordenação é de R$ 600 para qualquer quantidade entre 3 e 12 subordinados. Compare o tamanho da equipe nesse intervalo e a gratificação.|O valor é fixado por função e não varia no intervalo descrito.
52 A remuneração total é um salário base positivo acrescido de comissão de 5% das vendas. Compare vendas e total recebido.|A comissão é proporcional à venda, mas o total inclui um termo inicial positivo.
20 Um lote homogêneo é transportado em viagens sempre com a mesma carga. Relacione viagens completas e unidades transportadas.|Cada viagem acrescenta o mesmo número de unidades e a contagem parte de zero.

D10.M01.T01|Qual o total solicitado, considerando cada pessoa ou objeto apenas uma vez?|Desenhe os conjuntos. Preencha primeiro a parte comum e depois as regiões exclusivas.
12|Doze pode ser decomposto em três partes de quatro.|Quatro grupos de três candidatos ocupam doze vagas.
18|Dezoito é a soma de duas parcelas de nove.|Duas turmas independentes de nove reúnem dezoito pessoas.
24|Vinte e quatro é o dobro de uma dúzia.|Uma dúzia de pares contém vinte e quatro objetos.
30|Trinta é duas vezes quinze.|Três turnos de dez lugares comportam trinta pessoas.
36|Trinta e seis equivale a três dúzias.|Seis mesas de seis lugares totalizam trinta e seis lugares.
22 Uma unidade com 40 pessoas tem 16 que não usam nenhum dos dois canais de consulta. Quantas usam pelo menos um?|O conjunto exterior tem 16. Subtraia esse grupo de 40.
40 Há 28 leitores de boletins, 19 de atas e 35 que leem pelo menos um desses documentos. Quantos leem ambos?|As duas listas somam 47 ocorrências. As doze que excedem a união são nomes duplicados.
31 Entre as 26 caixas etiquetadas, oito também estão lacradas. Quantas têm etiqueta mas não têm lacre?|Retire da primeira lista a interseção de oito caixas.
54 Vinte e dois servidores só trabalham pela manhã, oito apenas à tarde e seis nos dois períodos. Quantos têm pelo menos um desses turnos?|As três regiões já são disjuntas. Some 22, 8 e 6 sem subtrair novamente a interseção.
63 Numa lista de 60 pessoas, 42 sabem inglês, 30 sabem espanhol e 21 sabem as duas línguas. Quantas sabem exatamente uma delas?|Há 21 exclusivas de inglês e nove exclusivas de espanhol. O total procurado é trinta.
33 Vinte inscrições presenciais e quinze remotas incluem cinco pessoas inscritas pelos dois meios. Quantas pessoas se inscreveram?|A soma 35 conta cinco pessoas duas vezes. Desconte cinco uma única vez.
61 Em 52 arquivos, 23 têm áudio e 19 têm imagem. Oito têm ambos. Quantos não têm áudio nem imagem?|A união é 23 + 19 − 8 = 34. Seu complemento contém 52 − 34 = 18 arquivos.
14 Há três grupos sem membros em comum com 10, 14 e 12 pessoas. Quantas pessoas integram o encontro desses grupos?|Sem interseções, a soma das três cardinalidades é 36.
42 Uma equipe tem 32 membros, todos em pelo menos uma escala. Oito trabalham em ambas. Quantos estão em uma só?|Quem não está na interseção integra uma escala exclusiva. Subtraia oito de 32.
50 As 45 fichas passam pela etapa A, pela B ou por ambas. Se 33 passam por A, quantas passam somente por B?|Não passar por A obriga passar por B. O complemento de A é 45 menos 33.
64 Uma turma tem 48 pessoas. Metade sabe usar a plataforma X, um terço sabe usar Y e quatro sabem ambas. Quantas conhecem alguma das duas?|As parcelas representam 24 e 16 pessoas. A união é 24 + 16 − 4 = 36.
30 As equipes de manhã e tarde atendem juntas 27 clientes distintos. Se 15 foram atendidos à tarde, quantos foram atendidos exclusivamente de manhã?|Todos os que não aparecem nos quinze da tarde foram atendidos apenas de manhã.
51 Entre 40 formulários, 26 têm e-mail, 24 têm telefone e oito não possuem nenhum dos dois dados. Quantos têm ambos os dados?|A união tem 32. Dos cinquenta registros de contato contados separadamente, dezoito são o excedente da interseção.
43 Uma comissão possui 36 membros. Seis não participam das reuniões e todos os demais comparecem presencialmente ou online. Quantos participam por algum meio?|O grupo de participantes é o complemento dos seis ausentes.
22 Há 18 candidatos habilitados apenas em redação e seis habilitados em redação e planilhas. Quantos são habilitados em redação?|Os exclusivos e os duplamente habilitados formam regiões distintas. Dezoito mais seis dá 24.

D10.M04.T01|Qual é a interpretação exata da restrição sobre o conjunto? Não acrescente premissas.|Diferencie o que precisa ocorrer daquilo que ainda pode ocorrer. Todos os conjuntos considerados têm pelo menos dois elementos.
Todos atendem ao critério|A propriedade é exigida para cada integrante.|Nenhuma ficha sem data significa que cada ficha tem data.
Nenhum atende ao critério|A propriedade é excluída para cada integrante.|Não há livros danificados significa que zero livros têm dano.
Pelo menos um atende, podendo ser todos|Uma ocorrência positiva basta e não há limite superior adicional.|Algum arquivo está aberto também é verdade quando todos estão.
Ao menos um não atende, e é possível que ninguém atenda|Basta uma falha para afastar a universalidade positiva.|Nem todos chegaram também é verdade se ninguém chegou.
Há quem atenda e quem não atenda|Duas existências opostas são simultaneamente afirmadas.|Parte dos pedidos foi aceita e parte recusada.
13 A ata afirma “nem todos os anexos foram numerados”. O critério é ter número.|Um único anexo sem número torna o enunciado verdadeiro.
41 É falsa a afirmação de que existe despacho pendente. O critério é estar pendente.|Negar que exista algum pendente significa excluir todos os pendentes.
22 Foi constatada a presença de ao menos uma rubrica legível entre as rubricas do livro. O critério é a legibilidade.|O exame não informou a existência de rubrica ilegível.
50 A norma interna estabelece que não há remessa admitida sem lacre. Entre as remessas admitidas, o critério é ter lacre.|Uma remessa admitida sem a propriedade seria um contraexemplo proibido.
34 O fiscal encontrou balcões com aviso afixado e também balcões sem o aviso. O critério é exibir o aviso.|O relato garante representantes dos dois grupos.
32 A equipe negou que nenhum posto estivesse aberto. O critério é estar aberto.|A negação da inexistência garante pelo menos um posto aberto.
20 Cada pessoa da turma apresentou documento de identidade. O critério é ter apresentado o documento.|O termo cada abrange a turma inteira.
54 A lista contém solicitações com e sem assinatura eletrônica. O critério é conter essa assinatura.|A descrição afirma presença e ausência em casos distintos.
63 Não é verdade que todo arquivo do lote tenha sido copiado. O critério é possuir cópia feita nessa operação.|Negar o universal exige ao menos uma falta e não exige nenhum sucesso.
11 O relatório registra zero falhas de transmissão entre as tentativas. O critério é ter falhado.|A contagem nula exclui a propriedade em cada tentativa.
40 Não existe contrato da amostra que deixe de prever férias. O critério é prever férias.|A dupla negação elimina possíveis exceções na amostra.
24 O quadro apresenta pessoas de plantão e pessoas de folga. O critério é estar de plantão, sendo as condições incompatíveis.|Há integrantes dos dois grupos por enunciado.
51 A frase “algum posto é insalubre” recebeu valor lógico falso. O critério é ser insalubre.|Se um único posto o fosse, a proposição seria verdadeira.
33 Pelo menos uma das partes não aderiu à proposta. O critério é aderir.|A recusa é garantida. Nada obriga que outra parte tenha aderido.
62 A declaração “nenhum trabalhador compareceu” foi refutada. O critério é comparecer.|Para invalidar a ausência total, exige-se uma presença, sem excluir outras.

D10.M05.T01|Determine o nome que satisfaz o pedido. Cada nome designa uma pessoa distinta e as posições indicadas são únicas.|Registre a ordem ou faça um quadro com linhas para as pessoas e colunas para os atributos. Elimine incompatibilidades.
Ana|O nome designa a pessoa identificada por A em uma tabela de pistas.|Se A precede todas as demais, Ana ocupa o primeiro lugar.
Beto|Verifique em conjunto as condições associadas a B.|Se B fica entre A e C nessa ordem consecutiva, Beto vem logo depois de Ana.
Cris|O candidato C precisa ser compatível com todas as restrições simultaneamente.|Se C vem após quatro colegas numa fila de cinco, Cris é a última pessoa.
Davi|Teste a posição D contra os limites impostos aos vizinhos.|Se D antecede imediatamente a segunda posição, Davi abre a fila.
Eva|Para aceitar E é preciso que nenhuma condição exclua sua posição.|Se só E não atuou de manhã, Eva é a única fora do turno matutino.
42 Ana chegou antes de Beto, que chegou antes de Cris. Davi chegou depois de Cris e antes de Eva. Quem foi a terceira pessoa?|A cadeia é Ana, Beto, Cris, Davi e Eva. A terceira chegada está entre Beto e Davi.
34 Ana e Beto trabalham de manhã. Cris e Davi estão de férias. Quem sobra entre os cinco para assumir a tarde, proibida a dobra de turno?|Exclua os dois escalados e os dois em férias. Eva permanece disponível.
61 Cada pessoa seleciona uma única cor diferente. Ana escolhe cinza, Cris prefere e escolhe azul, Davi escolhe preto e Eva não aceita vermelho. Se as demais cores são verde e vermelho, quem fica com o vermelho?|Restam Beto e Eva para verde e vermelho. A recusa de Eva deixa vermelho para Beto.
50 Ana está imediatamente à direita de Davi, que é o segundo da esquerda. Beto e Eva ocupam os extremos. Quem fica no centro?|O centro de cinco é a terceira posição. É a posição à direita da segunda, ocupada por Ana.
73 Apenas um dos cinco protocolou uma pasta. Três afirmações foram feitas. “Ana ou Beto”, “Cris ou Eva”, “Davi”. As duas primeiras são falsas. Quem protocolou?|Negar as duas disjunções exclui Ana, Beto, Cris e Eva. Davi é a única possibilidade.
53 Ana chamou Cris depois de ouvir Beto. Beto ouviu Davi antes de falar com Ana. Eva ouviu o relato por último. Entre os cinco, quem é necessariamente anterior a Beto nessa cadeia de transmissão?|O encadeamento começa com Davi, seguido de Beto, Ana, Cris e Eva na cadeia descrita.
20 Davi é o substituto de Beto, que substitui Cris. A substituta de Davi é Ana. Eva coordena a fila. Quem assume se Cris, Beto e Davi estiverem ausentes e os outros presentes?|Siga a cadeia Cris, Beto, Davi e Ana. A coordenação não altera a ordem indicada.
74 Em cinco mesas numeradas de 1 a 5 da esquerda para a direita, Cris ocupa a 2 e Ana a 4. Beto está à esquerda de Cris. Davi está à direita de Ana. Quem ocupa a 3?|Beto só pode estar na 1 e Davi na 5. Resta Eva para o centro.
31 Apenas duas pessoas conhecem o sistema, Beto e Eva. Eva e Cris estão em viagem. Quem, entre as cinco, pode operar o sistema presencialmente hoje, se as demais estão no local?|Dos habilitados, só Beto não está em viagem.
62 Cinco pastas pesam de um a cinco quilos, com valores inteiros distintos. Ana tem a de maior peso, Beto a de menor, Eva a de quatro e Davi a que pesa dois quilos. Quem tem a de três?|Ana e Beto ficam com cinco e um. Atribuídos os pesos quatro e dois, sobra o peso três para Cris.
44 Beto termina antes de Ana. Davi e Cris terminam antes de Beto. Ana termina antes de Eva. Quem encerra a tarefa por último?|Os dois primeiros podem trocar de ordem, mas ambos precedem Beto, Ana e Eva. A última é Eva.
52 Ana e Beto formam uma dupla. Eva e Davi formam outra. Todas as pessoas das duplas deixam a reunião. Qual dos cinco nomes continua na sala se todos estavam presentes e ninguém mais saiu?|As quatro saídas não incluem Cris.
71 Exatamente um entre Ana e Beto revisou a ata. Se Ana revisou, então Eva assinou. Eva não assinou. Quem revisou a ata?|Sem a assinatura de Eva, Ana não pode ter revisado. A escolha obrigatória entre dois nomes força Beto.
33 Cada um cuida de um dia entre segunda e sexta. Ana cuida de terça, Cris de quinta, Beto de sexta e Eva da segunda. Quem cuida de quarta?|Os quatro dias ocupados deixam somente quarta e o nome de Davi.
60 A pessoa que abre o arquivo é também a única com chave e senha. Davi, Cris e Ana possuem chave. Ana, Beto e Eva sabem a senha. Quem abre o arquivo?|Na interseção das duas listas, apenas Ana possui os dois requisitos.

D10.M05.T02|Qual é o resultado solicitado, expresso em unidades inteiras?|Monte a igualdade adequada, resolva por etapas e recoloque a resposta na situação original.
16|Ao conferir uma solução, substitua a incógnita por dezesseis.|Em dois lotes iguais de um total de 32 cabem dezesseis por lote.
20|A proposta equivale a duas dezenas.|Quatro blocos de cinco perfazem vinte.
24|Para testar essa alternativa, use duas dúzias.|Em 96 horas há quatro períodos de 24 horas.
28|A proposta equivale a quatro grupos de sete.|Vinte e oito dias completam quatro semanas.
32|O número equivale a duas vezes dezesseis.|Uma sequência de cinco duplicações, iniciada em um, leva a trinta e dois.
20 Depois de retirar a taxa fixa de R$ 8 de uma conta de R$ 40, o saldo paga duas cópias de mesmo preço. Quantos reais custa cada uma?|Retire oito do total de quarenta e divida os trinta e dois restantes igualmente entre as duas cópias.|D09.M02.T01
44 Um quadrado de área 64 metros quadrados receberá uma fita em todo seu contorno. Quantos metros de fita serão usados, sem sobras nem emendas sobrepostas?|O lado é a raiz quadrada de 64, ou oito metros. Quatro lados demandam 32 metros.|D08.M08.T01
32 A média aritmética de três contagens foi 18. As duas primeiras foram 14 e 16. Qual foi a terceira?|O total é três vezes dezoito, ou 54. Subtraindo trinta das duas primeiras, sobram 24.|D14.M03.T01
51 Uma pessoa gastou três quintos de sua verba. Da parte restante, reservou metade para a volta e ficou com quatro reais livres. Qual a verba inicial em reais?|A metade de dois quintos é um quinto. Se um quinto vale quatro reais, o total é vinte.|D08.M04.T01
63 Um terreno retangular tem 80 metros de perímetro. O lado menor mede 12 metros. Qual a medida do maior em metros?|O semiperímetro de quarenta reúne um lado maior e um menor. Retire doze e obtenha 28.|D08.M08.T01
43 Um relatório terá um anexo de oito páginas e duas seções de extensão igual. Com tudo pronto terá 64 páginas. Quantas páginas terá cada seção?|As seções ocupam 64 menos oito, ou 56. A metade de 56 é 28.|D09.M02.T01
52 Um contrato teve redução de 25% e passou a custar 18 mil. Em milhares de reais, qual era o valor original?|Se 18 correspondem a três quartos, cada quarto vale seis. Quatro vezes seis dá 24.|D08.M07.T01
30 Uma loja entrega quatro etiquetas extras a cada pacote com doze unidades. Quantas etiquetas o destinatário obtém ao receber um pacote?|As quatro adicionais se somam à dúzia já contida no pacote. O total entregue é dezesseis.|D08.M02.T01
64 Depois de agrupar as fichas aos pares, formaram-se oito pares a mais que o número de grupos que haveria agrupando-as de quatro em quatro. Não há sobras. Quantas fichas existem?|A metade do total menos a quarta parte equivale à quarta parte. Se a diferença é oito, o total é 32.|D09.M02.T01
31 Em uma fila, A ocupava a oitava posição e B a décima terceira. Havia sete pessoas depois de B. Quantas pessoas estavam na fila?|A posição de B já inclui as pessoas anteriores, inclusive A. São treze mais sete, sem somar oito novamente.|D11.M02.T01
12 Dois turnos consecutivos duram nove e quinze horas. Qual a distância em horas entre o início do primeiro e o fim do segundo, sem intervalo?|Some nove e quinze. A mudança de data, se houver, não altera a duração de 24 horas.|D08.M06.T02
51 A média das idades de dois servidores é 26 anos. Um tem doze anos a mais que o outro. Qual a idade do mais jovem?|A diferença se distribui seis anos de cada lado da média. O menor tem 26 menos seis, ou vinte anos.|D10.M05.T02
33 Quatro equipes dividem igualmente 140 pastas. Cada equipe arquiva sete de sua parte. Quantas ficam por arquivar em cada equipe?|Cada uma recebe 35 e arquiva sete. A subtração por equipe deixa 28.|D08.M02.T02
30 Em um dia de oito horas, a equipe atende três pessoas por hora nas primeiras quatro horas e uma por hora nas restantes. Quantos atendimentos ocorrem?|Separe os dois trechos. São doze atendimentos no primeiro e quatro no segundo, total de dezesseis.|D10.M05.T02
24 Uma escala precisa cobrir quatro postos durante oito horas sem interrupção. Quantas horas de trabalho somadas são necessárias, com uma pessoa por posto a cada instante?|Cada posto requer oito horas. Somar os quatro períodos simultâneos produz 32 horas de trabalho.|D08.M07.T01
`
