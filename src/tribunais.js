// Catálogo histórico e treino de consulta. Sem acesso à reserva de domínio.
// Os IDs (edição, unidade, versão, questão) também identificam os registros dos CSVs.
const references={
 cf:['Constituição Federal','https://planalto.gov.br/ccivil_03/constituicao/constituicaocompilado.htm'],
 cp:['Código Penal','https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm'],
 cpc:['Código de Processo Civil','https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2015/lei/l13105.htm'],
 clt:['CLT','https://www.planalto.gov.br/ccivil_03/decreto-lei/del5452.htm'],
 ele:['Código Eleitoral','https://www.planalto.gov.br/ccivil_03/leis/l4737compilado.htm'],
 proc:['Lei 9.784/1999','https://www.planalto.gov.br/ccivil_03/leis/l9784.htm'],
 serv:['Lei 8.112/1990','https://www.planalto.gov.br/ccivil_03/leis/l8112cons.htm']
}
function unit(topic,name,norm,articles,rule,example,trap){
 const [source,url]=references[norm]
 return {topic,name,source,url,articles,rule,example,trap}
}
const editions=[
 {
 id:'TJSP25',court:'TJSP',name:'Tribunal de Justiça do Estado de São Paulo',branch:'Estadual',region:'SP · Capital e 1ª região administrativa',year:2025,
 role:'Escrevente Técnico Judiciário',school:'Médio',board:'Vunesp',
 docs:[["Edital de abertura 02/2025","https://api.tjsp.jus.br/Handlers/Handler/FileFetch.ashx?codigo=170153"]],
 program:'Diário de 01/08/2025, edição 4255. PDF, pp. 9 e 22. Anexo VI, bloco II, itens 1 e 3.1.',
 exam:'70 questões com cinco opções e uma discursiva. Tempo conjunto de até 5 horas.',
 gap:'Faltam, entre outros, normas da Corregedoria e processo penal. Retificações, prova e gabarito desta edição aguardam confronto.',
 units:[
 unit('D39.M05.T02','Distinguir peculato, concussão e corrupção passiva','cp','arts. 312, 316, 317 e 327',
 'Comece pelo verbo e pelo vínculo com o cargo. Apropriar-se de bem móvel já sob posse funcional descreve o peculato-apropriação. Exigir vantagem indevida aponta para concussão. Solicitar ou receber essa vantagem, ou aceitar sua promessa, pode caracterizar corrupção passiva.',
 'Uma servidora solicita vantagem indevida em razão da função, sem impor a entrega. Mesmo com a recusa, houve solicitação. Para classificar a conduta, procure o pedido, e não um pagamento posterior.',
 'O art. 327 também alcança quem exerce função pública temporária ou sem remuneração. Verifique sempre os demais elementos.'),
 unit('D42.M05.T01','Reconhecer pronunciamentos judiciais','cpc','arts. 203, 204, 356 e 485',
 'Separe quem decidiu do efeito da decisão. O julgamento colegiado do tribunal é acórdão. No primeiro grau, ressalvados procedimentos especiais, a sentença encerra a fase cognitiva do procedimento comum com base nos arts. 485 ou 487, ou extingue a execução. Os outros pronunciamentos decisórios são decisões interlocutórias.',
 'O juiz resolve um pedido maduro e mantém a instrução de outro. Há julgamento parcial do mérito. O processo continua e a decisão é interlocutória, impugnável por agravo de instrumento.',
 'O conteúdo de mérito não basta para identificar sentença. Despachos também não se confundem com atos ordinatórios praticados pelo servidor.')
 ]},
 {
 id:'TJDFT22',court:'TJDFT',name:'Tribunal de Justiça do Distrito Federal e dos Territórios',branch:'Distrito Federal e Territórios',region:'DF · Poder Judiciário da União',year:2022,
 role:'Técnico Judiciário · Administrativa, sem especialidade',school:'Médio',board:'FGV',
 docs:[["Edital 01/2022 retificado","https://conhecimento.fgv.br/sites/default/files/concursos/tjdft_-_edital_07-10-2022_retificado_3.pdf"],["Cadernos, gabaritos e atos da FGV","https://conhecimento.fgv.br/concursos/tjdft22"],["Prova tipo 1","https://conhecimento.fgv.br/sites/default/files/concursos/tecnico_judiciario_-_area_administrativanm-aa_tipo_1.pdf"],["Gabarito definitivo retificado em 05/07/2022","https://conhecimento.fgv.br/sites/default/files/concursos/tjdft2022_gabarito_definitivo.pdf"]],
 program:'Cargo 16. Edital consolidado em 11/10/2022, posterior à prova. Itens 9.5 e 9.6 e programa de Direito Administrativo, p. 53.',
 exam:'60 questões de cinco opções e redação em 4 horas. Mínimos objetivos de 20 em específicos e 30 no total.',
 gap:'A trilha aprofunda apenas a lei federal de processo administrativo. Faltam a lei distrital e as regras internas. O recorte de 2022 em Meus editais trata da mesma edição.',
 units:[
 unit('D38.M06.T01','Reconhecer os limites da delegação','proc','arts. 1º e 11 a 15',
 'Na função administrativa federal, inclusive no Judiciário, a competência é irrenunciável. É possível delegar parte do exercício nas condições legais, até sem hierarquia. Ato normativo, decisão de recurso administrativo e competência exclusiva ficam de fora.',
 'Uma diretoria quer aproximar decisões rotineiras dos interessados. Se não houver impedimento legal, pode delimitar e publicar a delegação. A decisão deve indicar que a autoridade atuou por delegação.',
 'A avocação percorre o sentido inverso. É excepcional, temporária, exige razões relevantes justificadas e pressupõe órgão inferior na hierarquia.'),
 unit('D38.M06.T01','Separar impedimento de suspeição','proc','arts. 18 a 21',
 'Conflitos previstos no art. 18 impedem a atuação. A pessoa impedida deve comunicar o fato e se abster. Já a amizade íntima ou a inimizade notória com interessado ou familiares indicados no art. 20 permite arguir suspeição.',
 'Uma perita do processo passará a atuar como autoridade que decide o mesmo caso. Sua participação técnica anterior já exige afastamento. Não é preciso provar amizade com qualquer parte.',
 'Se a suspeição for indeferida, cabe recurso sem efeito suspensivo. O silêncio sobre um impedimento constitui falta grave para efeitos disciplinares.')
 ]},
 {
 id:'TRF324',court:'TRF3',name:'Tribunal Regional Federal da 3ª Região',branch:'Federal',region:'SP e MS',year:2024,
 role:'Técnico Judiciário · Administrativa',school:'Superior',board:'FCC',
 docs:[["Edital 01/2024","https://www.trf3.jus.br/documentos/sege/RING_-_Concursos/2024/Editais/Edital_de_Abertura_de_Inscricoes_no_01_2024_-_publicado_no_DOU__Secao_3__de_18_04_2024.pdf"],["Atos do TRF3, inclusive editais 02, 03 e 05","https://www.trf3.jus.br/sege/concurso-servidores/concurso-2024/editais"]],
 program:'Abertura de 18/04/2024. Código 02. Itens 7, 9 e 11. Programa de Processo Civil, p. 24.',
 exam:'20 gerais e 40 específicas, cinco opções e redação. Na ampla concorrência, mínimo de metade de cada bloco e média de pelo menos 6 com pesos 1 e 2.',
 gap:'Faltam direito previdenciário e tributário, entre outros. Consulte as retificações. Prazos de leis especiais não integram este treino.',
 units:[
 unit('D42.M05.T01','Contar um prazo processual civil','cpc','arts. 216, 219, 220 e 224',
 'Antes de contar, determine o dia do começo pela regra de comunicação aplicável. Nos prazos processuais em dias, conte apenas dias úteis. Como regra, exclua o dia do começo e inclua o do vencimento. Desconte feriados e suspensões.',
 'O dia do começo foi quinta-feira. Para dois dias úteis, sem feriado, sexta é o primeiro e segunda é o segundo. O sábado e o domingo ficam de fora.',
 'O dia da disponibilização eletrônica pode diferir do dia da publicação. Não aplique a regra dos dias úteis a um prazo material só porque ele aparece nos autos.'),
 unit('D42.M05.T01','Comparar urgência e evidência','cpc','arts. 294, 300, 301 e 311',
 'Na urgência, verifique a probabilidade do direito junto ao perigo de dano ou risco ao resultado útil. A medida cautelar protege o resultado. A antecipada adianta efeitos práticos. A tutela da evidência exige uma hipótese do art. 311, sem necessidade de demonstrar perigo.',
 'Há prova documental suficiente dos fatos e tese aplicável firmada em casos repetitivos. O art. 311, II, permite tutela da evidência, inclusive liminarmente. A falta de perigo, sozinha, não impede essa via.',
 'Evidência não é sinônimo de qualquer documento. A autorização liminar do parágrafo único do art. 311 alcança apenas os incisos II e III.')
 ]},
 {
 id:'CPNUJE24',court:'TSE',name:'Tribunal Superior Eleitoral e TREs participantes',branch:'Eleitoral',region:'Nacional · concurso unificado da Justiça Eleitoral',year:2024,
 role:'Técnico Judiciário · Administrativa',school:'Superior',board:'Cebraspe',
 docs:[["Edital 1 de 27/05/2024","https://cdn.cebraspe.org.br/concursos/cpnuje_24/arquivos/EDITAL_1_2024_CPNUJE_ABERTURA.PDF"],["Retificação 3 de 15/07/2024","https://cdn.cebraspe.org.br/concursos/cpnuje_24/arquivos/EDITAL_3_2024_CPNUJE_RET_REQUISITOS_CONTEUDO_CRONOGRAMA.PDF"],["Atos da Justiça Eleitoral","https://www.tse.jus.br/institucional/sobre-o-tse/concurso-publico/arquivos/editais"],["Gabarito definitivo básico, cargo 19","https://cdn.cebraspe.org.br/concursos/CPNUJE_24/arquivos/GAB_DEFINITIVO_988_CPNUJE_CB5_01.PDF"],["Gabarito definitivo específico, cargo 19","https://cdn.cebraspe.org.br/concursos/CPNUJE_24/arquivos/GAB_DEFINITIVO_988_CPNUJE_019_01.PDF"],["Justificativas de mudanças de gabarito","https://cdn.cebraspe.org.br/concursos/CPNUJE_24/arquivos/CPNUJE_24_JUSTIFICATIVAS_DE_ALTERAES_DE_GABARITO_ATUALIZADO.PDF"]],
 program:'Cargo 19, itens 7.1.3, 7.3 e 15. Conhecimentos básicos, Direito Eleitoral, itens 1.2 e 1.2.1 a 1.2.3, p. 45.',
 exam:'50 itens básicos e 70 específicos, em 3h30 na abertura. A retificação 3 altera a pontuação dos específicos e o conteúdo sobre o cadastro eleitoral.',
 gap:'Este é um único concurso. Não inclui os editais próprios de cada TRE. Cadastro, partidos e demais requisitos não estão cobertos. A retificação 3 indica a Resolução 23.659/2021 no item 4.',
 units:[
 unit('D45.M06.T03','Identificar os órgãos da Justiça Eleitoral','cf','arts. 118 a 120',
 'A Constituição lista o Tribunal Superior Eleitoral, os tribunais regionais, os juízes e as juntas eleitorais. Existe um TRE na capital de cada estado e no Distrito Federal. O TSE tem no mínimo sete membros.',
 'Uma lista contém o TSE, um TRE e os juízes. Ela está incompleta mesmo que cada instituição esteja corretamente descrita. Faltam as juntas eleitorais.',
 'Participar do processo eleitoral não torna uma entidade órgão dessa Justiça. Partidos e Ministério Público têm papéis distintos.'),
 unit('D45.M06.T03','Distinguir as atribuições do juiz e da junta','ele','arts. 35 e 40',
 'O juiz eleitoral aprecia matérias da sua competência, entre elas certos pedidos de habeas corpus e mandado de segurança eleitorais. À junta cabem, entre outras tarefas, incidentes na apuração e diplomas dos eleitos para cargos municipais.',
 'Uma cidade tem duas juntas. Os documentos seguem à presidida pelo juiz eleitoral mais antigo, que expedirá os diplomas municipais. A regra de escolha está no parágrafo único do art. 40.',
 'Antes de aplicar a regra, identifique o cargo em disputa e a fase do processo. A competência para diplomas municipais não se estende automaticamente a outros cargos.')
 ]},
 {
 id:'TST17',court:'TST',name:'Tribunal Superior do Trabalho',branch:'Trabalho',region:'DF · instância superior',year:2017,
 role:'Técnico Judiciário · Administrativa',school:'Médio',board:'FCC',
 docs:[["Edital 1 de 04/08/2017","https://juslaboris.tst.jus.br/bitstream/handle/20.500.12178/109209/2017_edital0001_concurso_tst.pdf?isAllowed=y&sequence=1"],["Acervo do TST e retificações 2 e 3","https://juslaboris.tst.jus.br/handle/20.500.12178/109209"]],
 program:'G07. DOU de 10/08/2017, pp. 130 a 141. Quadro de provas na p. 4 do PDF e noções de Direito do Trabalho na p. 11. Item 18.2 prevê o texto da Lei 13.467/2017.',
 exam:'30 básicas e 40 específicas com pesos 1 e 3, além de redação. Tempo conjunto de 4 horas. A escolaridade é a da edição histórica.',
 gap:'Não abordamos a redação nem as regras internas do tribunal. Verifique as retificações antes de comparar itens com a prova histórica.',
 units:[
 unit('D43.M01.T01','Examinar uma relação de emprego','clt','arts. 2º e 3º',
 'A relação de trabalho é mais ampla que o emprego. Para investigar o vínculo celetista comum, procure pessoa física que trabalha pessoalmente, com pagamento, de modo não eventual e sob direção do empregador. Este assume os riscos da atividade.',
 'Dois profissionais recebem por tarefa. Um organiza livremente o próprio serviço. O outro segue ordens, trabalha com regularidade e precisa comparecer pessoalmente. O pagamento em comum não resolve a comparação. A direção do serviço é uma pista importante.',
 'O título do contrato, por si só, não demonstra autonomia. Examine o conjunto de fatos e o regime aplicável.'),
 unit('D43.M02.T01','Calcular o valor da hora extraordinária','clt','arts. 58, 59 e 66',
 'Na regra geral, a duração normal não excede oito horas diárias e a prorrogação comum do art. 59 admite até duas extras. Sem compensação e sem condição mais favorável, some ao valor normal pelo menos metade dele. O descanso entre jornadas é de onze horas consecutivas.',
 'Com hora normal de R$ 18, metade é R$ 9. A hora extra mínima é R$ 27. Duas horas extras custam R$ 54. Desses, R$ 18 são somente o acréscimo.',
 'Leia se o enunciado pede o adicional ou a remuneração total. Confira a existência de regime especial, instrumento mais favorável ou compensação.')
 ]},
 {
 id:'TRT225',court:'TRT2',name:'Tribunal Regional do Trabalho da 2ª Região',branch:'Trabalho',region:'SP · 2ª Região',year:2025,
 role:'Técnico Judiciário · Administrativa',school:'Superior',board:'FCC',
 docs:[["Edital 01/2025","https://ww2.trt2.jus.br/fileadmin/concursos/servidores/2025/editais/TRT2R124_Edital_de_Abertura.pdf"],["Índice de atos do TRT2","https://ww2.trt2.jus.br/transparencia/pessoas/concursos/servidores/editais"]],
 program:'P16. Abertura, pp. 4 e 18, item 8.2 e anexo II, pp. 57 a 58. Processo do Trabalho. Índice inclui retificações 02, 03, 04 e 07.',
 exam:'20 gerais e 40 específicas de cinco opções com pesos 1 e 3, mais redação. Tempo conjunto de 4 horas.',
 gap:'Faltam execução, recursos e outros tópicos. O recorte não abrange a especialidade de polícia judicial. Pendente confronto das retificações e gabarito.',
 units:[
 unit('D43.M03.T01','Reconstruir o calendário processual','clt','arts. 775 e 775-A',
 'Na contagem de prazo processual em dias pela CLT, exclua o dia inicial e inclua o vencimento em dias úteis. Entre 20 de dezembro e 20 de janeiro, inclusive, o curso dos prazos processuais fica suspenso.',
 'De quatro dias úteis, um já correu até 19 de dezembro. Restam três. Se 21, 22 e 23 de janeiro forem úteis, o termo final será o dia 23. A suspensão conserva os dias já utilizados.',
 'Suspender é pausar a contagem. Não reinicie do zero. Confirme o calendário e a existência de feriados locais.'),
 unit('D43.M03.T01','Analisar presença e ausência em audiência','clt','arts. 843 e 844',
 'Observe quem faltou à audiência inicial. Em regra a ausência injustificada do reclamante traz arquivamento. A do reclamado pode acarretar revelia e confissão quanto a fatos. O preposto do empregador precisa conhecer os fatos, mas não precisa ser empregado.',
 'A empresa não comparece e seu advogado leva a contestação e os documentos. O juízo recebe esse material. Isso, isoladamente, não equivale à presença de preposto nem resolve todos os efeitos da ausência.',
 'Há exceções ao efeito da revelia, inclusive para direitos indisponíveis. A confissão de fatos não significa que o juiz deva aceitar uma tese jurídica.')
 ]},
 {
 id:'STJ24',court:'STJ',name:'Superior Tribunal de Justiça',branch:'Superior',region:'DF · instância superior',year:2024,
 role:'Analista Judiciário · Administrativa',school:'Superior',board:'Cebraspe',
 docs:[["Edital 1 de 16/08/2024","https://cdn.cebraspe.org.br/concursos/stj_24/arquivos/ED_1_2024_STJ_ABERTURA.PDF"],["Retificação 5","https://cdn.cebraspe.org.br/concursos/stj_24/arquivos/ED_5_2024_STJ_RET_CONTEUDO.PDF"],["Concursos do STJ","https://www.stj.jus.br/sites/portalp/Paginas/Institucional/Concursos.aspx"],["Gabarito definitivo específico, cargo 1","https://cdn.cebraspe.org.br/concursos/STJ_24/arquivos/GAB_DEFINITIVO_018_STJ_001_01.PDF"]],
 program:'Cargo 1. Itens 7.1.1 e 7.2. Programa de Direito Administrativo, tópicos 3 e 4, pp. 43 a 44.',
 exam:'50 itens básicos, 70 específicos e discursiva em 4h30. O edital 5 retificou conteúdos dos cargos 6 e 19.',
 gap:'Há tópicos de gestão e de Direito Administrativo fora do recorte. Não usar a matriz do cargo 19, de área judiciária.',
 units:[
 unit('D38.M03.T02','Escolher entre anular, revogar e convalidar','proc','arts. 53 a 55',
 'O primeiro passo é procurar vício de legalidade. Se o ato é válido e discricionário, uma nova avaliação de conveniência ou oportunidade pode motivar revogação, respeitados direitos adquiridos. Para ilegalidade, examine anulação, decadência e eventual convalidação.',
 'Um ato tem defeito sanável. A Administração fundamenta que a correção não lesará o interesse público nem prejudicará terceiros. O art. 55 admite convalidar o ato nessas condições.',
 'Um ato favorável pode estar sujeito à decadência. No regime federal, o art. 54 fixa cinco anos e ressalva a má-fé comprovada.'),
 unit('D38.M05.T01','Diferenciar ingresso e vacância','serv','arts. 7º, 8º, 13, 15 e 33',
 'Provimento é o preenchimento de cargo. Vacância é a desocupação. A nomeação é forma de provimento. A posse marca a investidura e o exercício corresponde ao desempenho efetivo das atribuições. Alguns acontecimentos, como a promoção, aparecem nas duas listas legais.',
 'Uma pessoa é promovida. Pela perspectiva do cargo anterior há vacância. Pelo novo enquadramento há provimento. Não é preciso supor demissão para explicar a vaga anterior.',
 'Na nomeação, diferencie os marcos. Em regra são trinta dias da publicação para a posse e quinze da posse para o exercício.')
 ]},
 {
 id:'STF13',court:'STF',name:'Supremo Tribunal Federal',branch:'Superior',region:'DF · jurisdição constitucional',year:2013,
 role:'Técnico Judiciário · Administrativa',school:'Médio',board:'CESPE/UnB',
 docs:[["Edital 1 de 11/10/2013","https://cdn.cebraspe.org.br/concursos/stf_13/arquivos/ED_1_2013_STF_ABERTURA.PDF"],["Atos, cadernos e gabaritos do CESPE","https://cdn.cebraspe.org.br/concursos/stf_13/"],["Caderno específico, tipo I","https://cdn.cebraspe.org.br/concursos/stf_13/arquivos/STF13_011_26.pdf"],["Gabarito definitivo específico","https://cdn.cebraspe.org.br/concursos/stf_13/arquivos/Gab_Definitivo_STF13_011_26.PDF"],["Caderno básico, tipo I","https://cdn.cebraspe.org.br/concursos/stf_13/arquivos/STF13_CBNM07_01.pdf"],["Gabarito definitivo básico","https://cdn.cebraspe.org.br/concursos/stf_13/arquivos/Gab_Definitivo_STF13_CBNM07_01.PDF"]],
 program:'Cargo 11. Itens 7.1, 7.3 e 13.2.1.4.1, p. 33. Conhecimentos específicos, Direitos e Garantias Fundamentais e Poder Judiciário.',
 exam:'50 itens básicos, 70 específicos e discursiva em 4h30. O acervo inclui caderno tipo I do cargo 11 e gabarito definitivo de 13/02/2014.',
 gap:'O ensino médio se refere à seleção de 2013. Não extrapole esse requisito. Atos 2 a 4 e eventuais mudanças de gabarito carecem de conferência individual.',
 units:[
 unit('D37.M09.T01','Distinguir STF e controle administrativo pelo CNJ','cf','arts. 92, 102 e 103-B',
 'O STF exerce a guarda da Constituição. O Conselho Nacional de Justiça integra o Judiciário, mas atua no controle administrativo e financeiro e no cumprimento dos deveres funcionais da magistratura. É composto por quinze membros e presidido pelo presidente do STF.',
 'Há duas reclamações diferentes. Uma aponta atraso funcional, outra discorda da interpretação adotada em sentença. A primeira pode exigir fiscalização disciplinar. A segunda não transforma o Conselho em tribunal de recurso.',
 'Distinguir a presidência do Conselho da função de corregedor nacional evita trocar as atribuições do presidente do STF e do ministro do STJ.'),
 unit('D37.M03.T02','Selecionar uma garantia constitucional','cf','art. 5º, LXVIII a LXXII e LXXVII',
 'Localize o direito ameaçado. Liberdade de locomoção pode indicar habeas corpus. Conhecimento ou correção de dados da própria pessoa em banco governamental ou público pode indicar habeas data. O mandado de segurança protege direito líquido e certo fora dessas duas hipóteses nas condições constitucionais.',
 'Uma pessoa teve recusado o acesso a seus próprios dados em um cadastro governamental. A natureza do registro e a identidade do titular apontam para habeas data. Um pedido de informação sobre gastos gerais tem objeto distinto.',
 'Se a falta de norma regulamentadora inviabiliza o exercício de um direito constitucional, verifique o mandado de injunção. Identifique a causa do obstáculo antes de escolher.')
 ]}
]

// Cada linha é um problema distinto, ordenado por nível editorial de 1 a 7.
// A e B identificam as duas unidades. Nos itens de cinco opções, a chave
// de autoria vem primeiro. A ordem de leitura é definida em prepare().
const original={
 TJSP25:[
 'A|Um servidor exige vantagem indevida para si, em razão da função. Qual é o nome da conduta típica descrita no art. 316 do Código Penal?|Concussão~Exigir a vantagem é o núcleo da concussão.|Corrupção passiva~A exigência difere da simples solicitação do art. 317.|Peculato culposo~Não foi narrada contribuição culposa para crime alheio.|Prevaricação~O dado central é exigir a vantagem, não satisfazer um sentimento pessoal ao praticar ato funcional.|Corrupção ativa~A conduta descrita é exigir, não oferecer ou prometer.',
 'B|A turma de um tribunal decidiu um recurso por votação dos três julgadores. Como o CPC denomina esse julgamento?|Acórdão~O art. 204 associa o termo ao julgamento colegiado do tribunal.|Despacho~O grupo resolveu o recurso, não apenas impulsionou o feito.|Sentença~A informação decisiva é o julgamento colegiado de tribunal.|Ato ordinatório~O resultado exigiu atuação dos julgadores.|Parecer~Houve decisão, não uma opinião consultiva.',
 'A|Quem exerce temporariamente função pública sem receber salário pode, apenas quanto à condição pessoal, ser funcionário público para fins penais?|Sim, pelo exercício de função pública~O art. 327 inclui o exercício transitório ou sem remuneração.|Só se tiver estabilidade~Estabilidade não é requisito penal.|Apenas se receber ao menos uma parcela~O exercício gratuito também entra na definição.|Só após um ano de exercício~A norma não fixa essa carência.|Não, pois a função precisa ser vitalícia~Transitoriedade e função pública são compatíveis.',
 'B|No procedimento comum, o juiz indefere motivadamente uma perícia pedida pela parte e mantém a instrução. Qual o tipo de pronunciamento?|Decisão interlocutória~O juiz resolveu o pedido de prova sem encerrar a fase de conhecimento.|Sentença~Ainda haverá instrução no mesmo processo.|Despacho de impulso~Houve decisão sobre a prova requerida.|Ato ordinatório~Indeferir prova exige julgamento do pedido.|Acórdão~Não houve deliberação de colegiado.',
 'A|A guarda de um bem móvel particular foi confiada a um servidor em razão do cargo. Ele se apropria dolosamente do bem. Qual elemento afasta a objeção de que só haveria peculato se o bem fosse público?|O art. 312 também abrange bem particular em posse funcional~O tipo admite as duas titularidades. Já havia posse em razão do cargo.|Todo bem guardado passa a pertencer ao Estado~Custódia não transfere por si a propriedade.|A apropriação é culposa~O enunciado informa dolo.|Basta que o local seja público~O vínculo necessário aqui é entre posse e função.|O bem precisa ser dinheiro~A previsão alcança outros bens móveis.',
 'B|Em procedimento comum, a parte desiste de toda a ação. Atendidas as condições legais, o juiz homologa a desistência e encerra a fase cognitiva. Como classificar o ato?|Sentença sem resolução do mérito~O art. 485, VIII, combinado com o art. 203, contempla o encerramento por desistência.|Sentença de procedência~O pedido material não foi acolhido.|Decisão parcial de mérito~Não resta pedido a instruir e não houve resolução de mérito.|Despacho~A homologação encerra a fase e produz efeito decisório.|Ato da secretaria~A manifestação da parte não dispensa a homologação judicial.',
 'B|Em causa com dois pedidos, um é incontroverso e pode ser decidido agora. O juiz resolve apenas esse pedido pelo art. 356 e determina prova sobre o outro. Qual par identifica a decisão e o recurso expressamente previsto?|Interlocutória e agravo de instrumento~A fase prossegue e o art. 356, parágrafo 5º, prevê agravo de instrumento.|Sentença e apelação~O mérito parcial não encerra toda a fase cognitiva.|Despacho e apelação~O juiz decidiu parcela do mérito.|Acórdão e agravo interno~O pronunciamento foi de primeiro grau.|Interlocutória irrecorrível de imediato~A lei prevê recurso específico contra essa decisão.'
 ],
 TJDFT22:[
 'A|Uma chefia federal deseja abrir mão definitivamente da competência que a lei lhe atribuiu. Que característica da competência impede essa renúncia?|Irrenunciabilidade~É a regra do art. 11. Delegar o exercício não apaga a atribuição.|Publicidade~Tornar a vontade pública não torna a renúncia válida.|Informalidade~A questão é de atribuição, não de forma.|Autotutela~Ela trata da revisão dos próprios atos.|Hierarquia obrigatória de toda delegação~A delegação pode até ocorrer fora da hierarquia.',
 'B|A autoridade responsável por decidir um processo administrativo tem interesse econômico direto no resultado. Qual situação a lei federal reconhece?|Impedimento~Interesse direto ou indireto na matéria se enquadra no art. 18, I.|Delegação~O interesse não transfere o exercício de competência.|Avocação~Não há superior chamando matéria a si.|Suspeição fundada em amizade~Não se descreveu amizade e há causa objetiva de impedimento.|Livre escolha de atuar~O art. 19 exige comunicar a situação e se abster.',
 'A|Uma unidade pretende delegar uma única tarefa. Ausente outra vedação e atendidas as formalidades, qual é a candidata legalmente possível?|Decidir pedidos rotineiros sem competência exclusiva~Pode-se delegar parte da competência nas condições do art. 12.|Julgar recurso administrativo~O art. 13, II, veda a delegação da decisão de recursos.|Expedir ato normativo~O art. 13, I, reserva essa edição.|Decidir matéria reservada exclusivamente por lei~A exclusividade é vedação expressa no art. 13, III.|Transferir em definitivo todas as atribuições~O art. 12 cuida de parte da competência e não permite renúncia.',
 'B|A parte comprova amizade íntima de uma servidora com a interessada. Qual providência pode ser tomada especificamente com fundamento no art. 20?|Arguir suspeição~A relação de amizade íntima aparece na hipótese de suspeição.|Exigir extinção do processo~A questão diz respeito à atuação da servidora.|Anular automaticamente todos os atos do órgão~Não decorre tal efeito geral do simples vínculo.|Converter o processo em judicial~O caso permanece no âmbito administrativo.|Aplicar a regra de atuação como perita~Amizade e participação técnica são fatos diferentes.',
 'A|Um órgão prepara delegação parcial a outro sem subordinação hierárquica, por razão territorial demonstrada e sem impedimento legal. Qual orientação está correta?|Formalizar limites e publicar o ato no meio oficial~O art. 12 admite a hipótese. O art. 14 exige publicidade e delimitação.|Criar antes subordinação obrigatória~A hierarquia não é requisito universal de delegação.|Substituir o ato por acordo verbal~A publicidade legal não é dispensada.|Tratar o caso como avocação~Nesta, o superior chama competência de órgão inferior.|Declarar a delegação irrevogável~A autoridade delegante pode revogar o ato a qualquer tempo.',
 'B|Em processo administrativo regido pela Lei 9.784/1999, a alegação de inimizade notória foi rejeitada. Como a parte pode reagir contra esse indeferimento, segundo o art. 21?|Recorrer sem efeito suspensivo~O recurso existe, mas o indeferimento permanece eficaz enquanto se examina a impugnação.|Recorrer com suspensão automática~O art. 21 exclui esse efeito.|Apenas aguardar decisão final sem recurso próprio~A lei prevê impugnação do indeferimento.|Interpor apelação do CPC~O regime examinado é administrativo.|Declarar por conta própria o impedimento~A recusa da suspeição não transfere à parte o poder de decisão.',
 'A|Um diretor superior justifica por escrito um motivo relevante para assumir, excepcionalmente por trinta dias, tarefa de subordinado. A tarefa não é exclusiva e não há proibição. Qual leitura distingue a providência de uma transferência permanente?|É avocação temporária admissível no art. 15~Estão presentes hierarquia, excepcionalidade, razão relevante justificada e limite no tempo.|É delegação ao subordinado~O sentido é inverso. O diretor assume a tarefa.|É avocação definitiva por ser justificada~Justificar não elimina o limite temporal.|É renúncia do subordinado~A atribuição não foi abandonada em definitivo.|É avocação dispensada de hierarquia~A lei se refere à competência de órgão hierarquicamente inferior.'
 ],
 TRF324:[
 'A|Um juiz fixa um prazo processual civil de cinco dias. Sem regra especial, quais dias entram na contagem do CPC?|Apenas os úteis~O art. 219 vale para prazos processuais em dias fixados por lei ou pelo juiz.|Todos os dias corridos~Isso incluiria dias que o CPC exclui.|Somente segundas a quintas~Sexta com expediente também pode ser útil.|Apenas dias pares~A paridade da data é irrelevante.|Todos, exceto domingos~Também se excluem sábados e feriados forenses.',
 'B|Uma medida visa conservar bens até a decisão final, sem adiantar a satisfação do pedido. Qual é a natureza da tutela de urgência descrita?|Cautelar~O objetivo é resguardar o resultado útil do processo.|Antecipada satisfativa~Não houve adiantamento da satisfação.|Tutela definitiva~A medida só conserva o resultado até a decisão final.|Recurso~Não há pedido de reforma de decisão.|Sentença de mérito~A conservação não resolve o pedido principal.',
 'A|Terça é o dia do começo de um prazo processual de três dias úteis. Quinta é feriado forense e os demais dias de segunda a sexta são úteis. Quando vence o prazo, pela regra comum?|Na segunda seguinte~Exclua terça. Conte quarta, sexta e segunda.|Na quinta~Ela é feriado e nem sequer é computada.|Na sexta~Sexta completa dois dias, mas o prazo exige três.|No sábado~Não é dia útil para essa contagem.|Na terça seguinte~Segunda já completou o terceiro dia.',
 'B|A parte demonstra grave perigo de dano, mas não apresenta elemento algum que evidencie a probabilidade de seu direito. O que falta para conceder tutela de urgência pelo art. 300?|A probabilidade do direito~O perigo não supre o outro requisito cumulativo.|Uma sentença definitiva~A proteção pode anteceder a decisão final.|Duas testemunhas em todos os casos~O artigo não exige meio de prova único.|Uma decisão já transitada em julgado~Isso esvaziaria a finalidade da tutela provisória.|Uma ação penal em andamento~A regra não exige esse vínculo.',
 'A|Um prazo de dez dias é expressamente classificado no enunciado como de direito material. Alguém pretende aplicar automaticamente a contagem em úteis do CPC. Qual é o primeiro cuidado?|Consultar a regra própria desse prazo~O parágrafo único do art. 219 restringe a contagem aos prazos processuais.|Aplicar o art. 219 por estar em dias~A unidade de tempo não basta para definir o regime.|Contar só os dias em que a parte leu os autos~A leitura subjetiva não determina o calendário.|Excluir as férias pessoais do interessado~Não há esse fundamento no dispositivo.|Transformar o prazo material em processual ao ajuizar a demanda~O simples ajuizamento não altera a natureza de todo prazo.',
 'B|A parte invoca abuso do direito de defesa, hipótese do art. 311, I. Qual conclusão sobre a autorização liminar do parágrafo único está correta?|Essa autorização específica abrange os incisos II e III~O inciso I pode embasar evidência, mas não integra o rol liminar do parágrafo único.|O inciso I é o único liminar~A previsão aponta outros dois incisos.|Todo caso de evidência autoriza liminar por esse parágrafo~A lei restringe essa permissão.|O abuso jamais integra a tutela da evidência~É a própria hipótese do inciso I.|Sem perigo de dano não existe tutela de evidência~O caput dispensa esse requisito.',
 'A|No diário eletrônico, o ato foi disponibilizado na segunda. Terça é útil, quarta é feriado, quinta e sexta são úteis. Sem regra especial nem suspensão, quando se encerra o prazo processual de dois dias úteis contado dessa publicação?|Na sexta~Pelo art. 224, a publicação ocorre na terça. A contagem começa no útil seguinte, quinta. Sexta é o segundo dia.|Na terça~É a data da publicação, anterior à contagem.|Na quarta~É feriado, por isso não entra na soma.|Na quinta~É apenas o primeiro útil depois da publicação.|Na segunda seguinte~O segundo dia útil já ocorreu na sexta.'
 ],
 CPNUJE24:[
 'A|As juntas eleitorais integram a Justiça Eleitoral prevista na Constituição.|Certo~O art. 118, IV, inclui expressamente as juntas.|Errado~A atuação em determinadas etapas da eleição não retira sua condição de órgão.',
 'B|Resolver incidentes ocorridos na contagem e na apuração é atribuição exclusiva do TSE, mesmo nas hipóteses do art. 40, II, do Código Eleitoral.|Errado~O dispositivo atribui essa tarefa à junta eleitoral.|Certo~A posição superior do TSE não concentra nele todas as tarefas de apuração.',
 'A|Por não ser estado, o Distrito Federal deixa de ter tribunal regional eleitoral próprio.|Errado~O art. 120 inclui expressamente o Distrito Federal.|Certo~A premissa sobre a natureza do DF não permite ignorar a previsão específica.',
 'B|Ao receber reclamação verbal, o juiz eleitoral pode conhecê-la, reduzi-la a termo e tomar as providências cabíveis na forma do art. 35, V.|Certo~A lei prevê reclamação por escrito ou verbal, com a devida formalização.|Errado~A exigência de registro não obriga o interessado a formular a reclamação originalmente por escrito.',
 'A|Na composição constitucional mínima do TSE entram três juízes dentre ministros do STF, dois dentre ministros do STJ e dois dentre advogados na forma do art. 119.|Certo~As duas origens judiciais e a representação da advocacia somam sete membros.|Errado~Os dois últimos lugares seguem forma própria de nomeação, mas integram a composição do TSE.',
 'B|Em município com três juntas, cada uma deve expedir os diplomas municipais relativos à sua parte da apuração.|Errado~O art. 40, parágrafo único, concentra a expedição na junta presidida pelo juiz eleitoral mais antigo.|Certo~As outras juntas remetem a documentação. Dividir os trabalhos não divide essa atribuição.',
 'B|Mesmo sendo a matéria eleitoral, o art. 35, III, não autoriza o juiz eleitoral a julgar mandado de segurança atribuído privativamente à instância superior.|Certo~A competência ordinária do juiz cede diante da reserva privativa indicada no próprio inciso.|Errado~A natureza eleitoral do pedido não afasta a ressalva sobre o órgão competente.'
 ],
 TST17:[
 'A|Segundo o art. 3º da CLT, qual tipo de pessoa pode ocupar a posição de empregado?|Pessoa física~O conceito legal parte da prestação de serviços por pessoa natural.|Sociedade anônima~A sociedade é pessoa jurídica. O artigo reserva o emprego à pessoa física.|Fundação privada~A entidade pode contratar pessoas, mas não é pessoa física.|Associação civil~A associação não se confunde com seus associados.|Sociedade limitada~Ela pode ser empregadora, não empregada no sentido do art. 3º.',
 'B|Para a prorrogação diária comum regida pelo caput do art. 59, sem hipótese especial, qual é o limite de horas extras?|Duas~É o limite ordinário previsto no caput.|Uma~A norma geral admite uma segunda hora.|Três~Excede a regra comum em uma hora.|Quatro~Dobra o limite indicado na norma.|Oito~Confunde a duração normal diária geral com o acréscimo.',
 'A|Uma empresa dirige o trabalho pessoal, remunera seus empregados e enfrenta queda nas vendas. A quem o art. 2º atribui os riscos da atividade econômica?|Ao empregador~Assumir os riscos integra sua definição legal.|Aos empregados por divisão igual~A subordinação não distribui o risco empresarial dessa maneira.|À entidade sindical~Representar a categoria não equivale a dirigir a empresa.|Ao maior cliente~Comprar mais não o torna empregador da equipe.|Ao empregado mais antigo~O tempo de casa não transfere a posição do empregador.',
 'B|Uma hora normal vale R$ 24. Sem condição mais favorável ou compensação, quanto vale a hora extra com o adicional mínimo do art. 59?|R$ 36~Metade de 24 é 12. Some 24 e 12.|R$ 12~Esse valor representa apenas os 50% adicionais, sem os R$ 24 da hora normal.|R$ 24~Falta acrescentar metade.|R$ 30~O aumento foi de 25%, abaixo do mínimo.|R$ 48~Dobrar corresponderia a adicional de 100%.',
 'A|O contrato de uma profissional usa o título de autônoma. A prova mostra trabalho pessoal, remunerado, não eventual e sob direção do tomador no regime geral da CLT. Que fato enfraquece especificamente a autonomia de organização?|Subordinação evidenciada por ordens sobre a execução~A direção da prestação é um dos elementos que apontam para emprego no conjunto narrado.|Receber pagamento~Autônomos também podem receber contraprestação.|Ser pessoa física~Uma pessoa natural pode prestar serviços autônomos.|Usar o próprio nome no contrato~Identificar as partes não define a dependência.|Ter assinado documento escrito~A forma documental não resolve o modo real de execução.',
 'B|No regime geral, uma jornada termina às 22h de terça. Sem regime especial, qual é o primeiro horário de quarta que assegura o intervalo entre jornadas do art. 66?|9h~Até meia-noite correm duas horas. Acrescente nove para atingir as onze exigidas.|6h~Daria apenas oito horas de repouso.|7h~Daria somente nove horas.|8h~Faltaria uma hora para o descanso mínimo.|10h~É possível descansar doze horas, mas não é o primeiro horário que atende à regra.',
 'B|Em dois dias a pessoa fez, respectivamente, duas e uma horas extras. A hora normal vale R$ 32. Sem compensação e usando o percentual mínimo legal, qual par apresenta somente os adicionais e depois o total pelas três horas extras?|R$ 48 e R$ 144~Cada adicional é 16 e cada hora com adicional custa 48. Multiplique ambos por três.|R$ 16 e R$ 48~São os resultados de uma única hora.|R$ 96 e R$ 144~O primeiro valor é a base de três horas normais.|R$ 48 e R$ 96~O segundo valor omite os adicionais.|R$ 72 e R$ 168~O primeiro corresponde a adicional de 75%, diferente do mínimo pedido.'
 ],
 TRT225:[
 'A|Na disciplina do art. 775 da CLT, qual é a unidade usada para contar os prazos processuais ali fixados em dias?|Dias úteis~É o critério da redação dada pela Lei 13.467/2017.|Dias corridos~Era a lógica anterior à reforma no dispositivo.|Semanas completas~A lei não exige agrupamento semanal.|Dias de atendimento do advogado~A disponibilidade particular não define o calendário legal.|Dias em que há audiência~A pauta não delimita todos os dias úteis.',
 'B|Na audiência inicial de reclamação individual, o reclamante falta sem justificativa e sem hipótese excepcional. Qual a consequência ordinária do art. 844?|Arquivamento da reclamação~É a regra para a ausência do reclamante nessa situação.|Revelia da empresa presente~A ausência foi da outra parte.|Procedência do pedido~Faltar não prova o direito pleiteado.|Condenação automática da reclamada~Não houve esse julgamento do mérito.|Suspensão obrigatória por um ano~O artigo não estabelece tal efeito.',
 'A|O dia do começo de um prazo trabalhista de dois dias úteis é uma sexta. A segunda é feriado e terça e quarta têm expediente normal. Em que dia vence?|Quarta~Exclua sexta, pule o fim de semana e o feriado. Terça e quarta completam o prazo.|Sábado~Não se computa o sábado neste caso.|Domingo~O domingo não entra na contagem de dias úteis.|Segunda~O feriado local impede computar essa segunda.|Terça~É apenas o primeiro útil contado.',
 'B|Uma empresa indica preposto que conhece os fatos da reclamação, mas não é seu empregado. Considerando apenas essa condição, qual afirmação está de acordo com a CLT?|Não há exigência de vínculo de emprego do preposto~O art. 843, parágrafo 3º, dispensa esse vínculo.|Só sócios podem representar a empresa~O art. 843 admite gerente ou outro preposto.|A representação é inválida por falta de vínculo~A regra expressamente dispensa esse requisito.|O preposto precisa ser servidor público~A lei não cria essa condição.|O conhecimento dos fatos é dispensável~A dispensa do vínculo não elimina a necessidade de conhecer os fatos.',
 'A|Um prazo de seis dias úteis já consumiu quatro dias até 19 de dezembro. Após a suspensão legal, 21 e 22 de janeiro são úteis. Qual o vencimento sem outra intercorrência?|22 de janeiro~Restam dois dias. A suspensão inclui 20 de janeiro e a contagem prossegue em 21.|20 de dezembro~O dia 20 já integra o intervalo de suspensão.|19 de janeiro~O prazo ainda está suspenso.|20 de janeiro~A data ainda integra o período suspenso.|21 de janeiro~Seria o quinto dia útil contado.',
 'B|A empresa não comparece nem manda preposto. Seu advogado está presente na audiência e oferece contestação e documentos. Segundo o art. 844, parágrafo 5º, o que o juízo deve fazer com esse material?|Receber contestação e documentos~A presença do advogado garante o recebimento, sem decidir sozinha os demais efeitos da ausência.|Recusar tudo pela ausência da empresa~A norma prevê justamente essa hipótese.|Receber apenas documentos~A contestação também está prevista.|Receber apenas a contestação~Os documentos também são admitidos.|Extinguir a reclamação do empregado por esse motivo~A ausência da empresa não implica arquivamento por falta do autor.',
 'B|A reclamada é revel. O pedido trata de direitos indisponíveis. Considerando somente o art. 844, parágrafo 4º, II, como avaliar a presunção sobre os fatos?|A indisponibilidade impede o efeito de confissão sobre a matéria de fato~A revelia existe, mas a lei excepciona esse efeito em litígio sobre direitos indisponíveis.|A revelia desaparece e a reclamada passa a ser considerada presente~A exceção limita o efeito, sem mudar o comparecimento.|Todos os fatos são automaticamente verdadeiros~Ignora a exceção aplicável ao objeto da causa.|O pedido torna-se juridicamente procedente de imediato~Nem a regra comum dispensa o exame jurídico.|O processo é arquivado como se o autor faltasse~O enunciado não aponta ausência do reclamante.'
 ],
 STJ24:[
 'A|Na atividade administrativa federal, a revogação por oportunidade é o instrumento para desfazer um ato exclusivamente porque nasceu ilegal.|Errado~Ilegalidade conduz ao exame de anulação e eventual saneamento. Revogação envolve mérito administrativo.|Certo~O motivo indicado é vício de legalidade, não conveniência ou oportunidade.',
 'B|A assinatura do termo de posse marca a investidura no cargo público federal regido pela Lei 8.112/1990.|Certo~A investidura ocorre com a posse, formalizada em termo segundo os arts. 7º e 13.|Errado~A nomeação precede esse ato e o efetivo exercício pode ocorrer depois.',
 'A|Um defeito sanável, por si só, basta para convalidar ato que sabidamente prejudicará terceiro com a correção.|Errado~O art. 55 requer também ausência de prejuízo a terceiros e de lesão ao interesse público.|Certo~Ser sanável é condição necessária, mas a consequência prejudicial impede aplicar essa permissão.',
 'B|Para quem tomou posse em cargo federal por nomeação, o prazo geral de quinze dias para entrar em exercício conta da posse.|Certo~O art. 15, parágrafo 1º, fixa esse marco para o servidor empossado.|Errado~A publicação do provimento inicia, em regra, o prazo para a própria posse.',
 'A|Um ato federal favorável de efeitos patrimoniais contínuos, sem má-fé comprovada, tem o prazo decadencial do art. 54 contado a partir do primeiro pagamento.|Certo~O parágrafo 1º elege o primeiro pagamento para efeitos patrimoniais contínuos.|Errado~Renovar o prazo a cada parcela afastaria o marco especial previsto na lei.',
 'B|Uma promoção regular não poderia gerar vacância do cargo anterior porque a promoção já consta do rol de provimento.|Errado~A promoção aparece nos arts. 8º e 33, produzindo efeitos de provimento e vacância.|Certo~O preenchimento de uma posição pode coincidir com a desocupação da anterior.',
 'A|Quatro anos depois de um ato favorável único, a autoridade administrativa adotou medida que impugnou expressamente sua validade. Para o art. 54, essa medida pode representar exercício tempestivo do direito de anular mesmo antes da decisão final.|Certo~O parágrafo 2º considera exercício do direito uma medida de autoridade que impugne a validade do ato dentro do prazo.|Errado~Exigir sempre decisão final em cinco anos ignora o critério legal da medida de impugnação.'
 ],
 STF13:[
 'A|O Conselho Nacional de Justiça integra o Poder Judiciário segundo o art. 92 da Constituição.|Certo~O Conselho figura no inciso I-A da relação constitucional.|Errado~Atuar no controle administrativo não o retira da estrutura do Judiciário.',
 'B|O habeas corpus exige prisão consumada, mesmo quando já existe ameaça ilegal concreta à liberdade de locomoção.|Errado~O art. 5º, LXVIII, protege também diante de ameaça, permitindo atuação preventiva.|Certo~A coação consumada é apenas uma das hipóteses.',
 'A|Por controlar a atuação administrativa dos tribunais, o CNJ funciona como instância ordinária de apelação contra sentenças cíveis.|Errado~O controle do art. 103-B, parágrafo 4º, não inclui reapreciar o mérito judicial como tribunal de apelação.|Certo~A afirmativa confunde fiscalização administrativa com jurisdição recursal.',
 'B|Uma pessoa quer conhecer seus próprios registros em banco de dados governamental após recusa administrativa. Quanto ao objeto, o pedido se enquadra na garantia do habeas data.|Certo~O art. 5º, LXXII, inclui o acesso a informações sobre o próprio impetrante nessas entidades.|Errado~Não se trata de pedir dados de terceiros ou transparência geral.',
 'A|Na ausência do presidente do STF, a presidência do CNJ passa automaticamente ao ministro do STJ que exerce a função de corregedor nacional.|Errado~Na ausência ou impedimento, preside o vice-presidente do STF, conforme o art. 103-B, parágrafo 1º.|Certo~A função de corregedor não equivale à substituição na presidência.',
 'B|A falta de norma regulamentadora torna inviável exercer uma liberdade constitucional. A causa descrita é compatível com o objeto do mandado de injunção.|Certo~O art. 5º, LXXI, relaciona a inviabilidade do exercício à falta da norma necessária.|Errado~O problema é uma omissão normativa impeditiva, não apenas discordância com uma regra existente.',
 'B|Diante de abuso de autoridade que ameace exclusivamente a locomoção, o mandado de segurança deve prevalecer sobre o habeas corpus se os fatos puderem ser comprovados por documento.|Errado~O art. 5º, LXIX, exclui do mandado de segurança o direito já protegido por habeas corpus ou habeas data.|Certo~Prova documental não altera a garantia cabível para a locomoção ameaçada.'
 ]
}

function prepare(id,line,index){
 const [section,prompt,...pairs]=line.split('|')
 const options=pairs.map(pair=>pair.split('~'))
 const level=index+1
 // Posições fixas e variadas na edição, para que uma revisão mantenha a mesma ordem.
 const layout={TJSP25:'1203241',TJDFT22:'3240123',TRF324:'4031024',TST17:'0142130',TRT225:'2310412'}
 const answer=options.length===2?Number(options[0][0]==='Errado'):Number(layout[id][index])
 options.splice(answer,0,options.shift())
 return {id:id+'.'+section+'.v1.Q'+level,section,level,prompt,answer,options}
}
export const tribunalEditions=editions.map(record=>({
 ...record,items:original[record.id].map((line,index)=>prepare(record.id,line,index))
}))
const normal=value=>String(value).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()
const facets={branch:'Ramo',school:'Escolaridade',board:'Banca',year:'Ano'}
export function matchCourts(filters={}){
 const terms=normal(filters.query||'').split(/\s+/).filter(Boolean)
 return tribunalEditions.filter(e=>{
  if(!Object.keys(facets).every(key=>!filters[key]||String(e[key])===String(filters[key])))return false
  const haystack=normal([e.id,e.court,e.name,e.branch,e.role,e.school,e.region,e.board,e.year,e.program,
    ...e.units.flatMap(u=>[u.topic,u.name,u.source,u.rule])].join(' '))
  return terms.every(t=>haystack.includes(t))
 })
}
function validate(state){
 if(!Object.hasOwn(state,'courtTraining'))return
 const requireValid=ok=>{if(!ok)throw Error('Treino de tribunal incompatível com esta edição.')}
 const object=x=>x&&typeof x==='object'&&Object.getPrototypeOf(x)===Object.prototype
 const saved=state.courtTraining
 requireValid(object(saved)&&Object.keys(saved).length<=tribunalEditions.length)
 for(const [id,session] of Object.entries(saved)){
   const record=tribunalEditions.find(t=>t.id===id)
   requireValid(record&&object(session)&&Object.keys(session).sort().join(',')==='answers,choice,pos,version')
   const {version,pos,choice,answers}=session,n=record.items.length
   requireValid(version===1&&Number.isInteger(pos)&&pos>=0&&pos<=n)
   requireValid(Array.isArray(answers)&&answers.length<=n&&(answers.length===pos||answers.length===pos+1))
   const allowed=(v,i)=>Number.isInteger(v)&&v>=0&&v<record.items[i].options.length
   for(let i=0;i<answers.length;i++)requireValid(answers[i]===-1||allowed(answers[i],i))
   requireValid(answers.length>pos?choice===answers[pos]:choice===null||(pos<n&&allowed(choice,pos)))
 }
}
export function tribunalUI({esc,link,title,getState,save,reader}){
 let filters={}
 const previous=id=>getState().courtTraining?.[id]
 function session(id){
   const state=getState()
   state.courtTraining??={}
   return state.courtTraining[id]??={version:1,pos:0,answers:[],choice:null}
 }
 const route=()=>location.hash.slice(1).split('/')
 const selected=()=>tribunalEditions.find(e=>e.id===route()[1])
 const url=e=>'tribunais/'+e.id
 const letters='ABCDE'
 const button=(action,label,cls='btn')=>`<button type="button" class="${cls}" data-court="${action}">${esc(label)}</button>`
 const external=([label,href])=>`<a href="${esc(href)}" target="_blank" rel="noopener noreferrer">${esc(label)}<span class="sr"> (abre em outra aba)</span></a>`
 function list(records){
  if(!records.length)return '<p class="card prose">Nenhum recorte encontrado. Tente apenas a sigla ou limpe os filtros.</p>'
  return records.map(e=>`<article class="card courtTile">
    <p class="kicker">${e.branch} · ${e.year}</p>
    <h2>${e.court} <small>· ${e.board}</small></h2>
    <p>${e.role} · ${e.school}</p><p class="muted">${e.region}</p>
    <ul>${e.units.map(u=>'<li>'+esc(u.name)+'</li>').join('')}</ul>
    <div class="actions">${link(url(e),'Estudar '+e.court)}${previous(e.id)?link(url(e)+'/treino','Retomar '+e.court,'inline'):''}</div></article>`).join('')
 }
 const summary=n=>n===1?'1 edição encontrada':n+' edições encontradas'
 function library(){
  const records=matchCourts(filters)
  const selects=Object.entries(facets).map(([key,label])=>`<label>${label}
   <select data-court-filter="${key}"><option value="">Sem filtro</option>${[...new Set(tribunalEditions.map(e=>String(e[key])))].sort().map(v=>
    `<option ${filters[key]===v?'selected':''}>${esc(v)}</option>`).join('')}</select></label>`).join('')
  return title('Tribunais','Escolha um recorte histórico. Cada edição oferece duas aulas curtas e sete questões autorais comentadas.')+`
   <div class="courtSearch card"><label>Buscar por tribunal, cargo, região ou assunto
    <input type="search" maxlength="120" data-court-filter="query" placeholder="Ex. TRT2 ou processo civil" value="${esc(filters.query)}"></label>
   <div class="courtFilters">${selects}</div>
   <div class="spread flexwrap"><b id="courtCount" role="status">${summary(records.length)}</b>${button('clear','Limpar filtros','inline')}</div></div>
   <p class="muted courtNote">Cobertura parcial de cada edital. A escolaridade vale para a edição indicada. Esta biblioteca não informa inscrições em andamento.</p>
   <div id="courtResults">${list(records)}</div>`
 }
 function lesson(u,index,edition){
  const module=u.topic.slice(0,7)
  return `<article class="card prose courtLesson">
   <span class="kicker">Aula ${index+1} de 2 · ${u.topic}</span>
   <h2>${esc(u.name)}</h2>
   ${reader?button('listen','Ouvir esta aula','inline'):''}
   <p>${esc(u.rule)}</p>
   <div class="callout sage"><b>Exemplo resolvido</b><p>${esc(u.example)}</p></div>
   <details><summary>Onde a questão pode confundir</summary><p>${esc(u.trap)}</p></details>
   <p class="source">${external([u.source,u.url])} · ${esc(u.articles)}</p>
   <div class="actions">${link('aula/'+module,'Aula de apoio','btn ghost')}${link('reverso/'+module,'Estudo reverso','inline')}
   ${link(url(edition)+'/treino','Abrir treino','inline')}</div></article>`
 }
 function detail(e){
  return link('tribunais','Voltar aos tribunais','back')+title(e.court+' · '+e.year,e.name)+`
   <section class="card prose courtIntro">
   <span class="kicker">${e.board} · ${e.school} · ${e.region}</span>
   <h2>${e.role}</h2><p>${esc(e.exam)}</p>
   <details><summary>Consultar o edital e os limites da trilha</summary>
    <p>${esc(e.program)}</p><ul>${e.docs.map(d=>'<li>'+external(d)+'</li>').join('')}</ul>
    <p>${esc(e.gap)}</p><p>Consulta em 30/12/2026. Os links requerem internet. Compare a redação aplicável à edição com o texto consolidado. Revisão jurídica independente pendente.</p>
   </details><p>Este recorte cobre parcialmente dois objetivos. O treino não reproduz a prova oficial nem concede aprovação.</p>
   ${link(url(e)+'/treino',previous(e.id)?'Retomar treino':'Treinar 7 questões')}</section>
   ${e.units.map((u,i)=>lesson(u,i,e)).join('')}
   <div class="actions">${link(url(e)+'/treino','Treinar '+e.court)}${link('simulados','Outros simulados','btn ghost')}</div>`
 }
 function review(q,pick,e){
  const good=pick===q.answer,u=e.units[q.section==='A'?0:1]
  const [answer,why]=q.options[q.answer]
  return `<div class="callout ${good?'sage':'amber'}">
   <h3 id="courtFeedback" tabindex="-1">${good?'Você acertou':pick===-1?'Questão em branco':'Veja a diferença'}</h3>
   ${good||pick===-1?'':`<p><strong>Sua resposta</strong> · ${esc(q.options[pick][0])}. ${esc(q.options[pick][1])}</p>`}
   <p><strong>Resposta</strong> · ${esc(answer)}. ${esc(why)}</p>
   <details><summary>Conferir todas as opções</summary><ol type="A">${q.options.map(([opt,reason],i)=>
     `<li><strong>${esc(opt)}</strong> · ${i===q.answer?'Correta':'Incorreta'}${i===pick?' · sua escolha':''}. ${esc(reason)}</li>`).join('')}</ol></details>
   <details><summary>Rever a regra com exemplo</summary><p>${esc(u.rule)}</p><p>${esc(u.example)}</p><p>${esc(u.trap)}</p></details>
   <p>${external([u.source,u.url])} · ${esc(u.articles)}</p></div>`
 }
 function result(e,s){
  const good=(q,i)=>s.answers[i]===q.answer
  const hits=e.items.filter(good).length
  return `<h2 id="courtHeading" tabindex="-1">${hits} de ${e.items.length} acertos</h2>
   <p>Treino concluído. O resultado não altera o domínio do módulo. Abra uma questão para rever a explicação.</p>
   ${e.items.map((q,i)=>`<details><summary>${i+1} · ${good(q,i)?'Acerto':s.answers[i]===-1?'Em branco':'Revisar'} · Aula ${q.section==='A'?1:2}</summary>
    <p>${esc(q.prompt)}</p>${review(q,s.answers[i],e).replace(' id="courtFeedback"','')}</details>`).join('')}
   <div class="actions">${link(url(e),'Voltar à trilha')}${button('redo','Repetir as mesmas questões','btn ghost')}</div>`
 }
 function test(e){
  const s=session(e.id),q=e.items[s.pos]
  if(!q)return result(e,s)
  const done=s.answers.length>s.pos
  return `<h2 id="courtHeading" tabindex="-1">Questão ${s.pos+1} de ${e.items.length} · L${q.level}</h2>
   ${reader?button('listen',done?'Ouvir correção':'Ouvir questão','inline'):''}
   <progress aria-label="Questões conferidas"  max="${e.items.length}" value="${s.answers.length}"></progress>
   <fieldset ${done?'disabled':''}><legend>${q.options.length===2?'Julgue a afirmação. ':''}${esc(q.prompt)}</legend>
   ${q.options.map(([v],i)=>`<label class="option ${done&&q.answer===i?'right':''}">
    <input type="radio" name="courtOption" value="${i}" ${s.choice===i?'checked':''}><span>${letters[i]}</span>${esc(v)}</label>`).join('')}</fieldset>
   ${done?review(q,s.answers[s.pos],e):'<p id="courtAlert" role="alert"></p>'}
   <div class="actions">${done?button('next',s.pos+1===e.items.length?'Ver resultado':'Próxima questão'):
    button('check','Conferir')+button('skip','Não sei ainda','btn ghost')}
    ${link(url(e),'Pausar e estudar','inline')}</div>`
 }
 function page(){
  const e=selected()
  const content=!e?library():route()[2]!=='treino'?detail(e):
   link(url(e),'Voltar à trilha','back')+title('Treino · '+e.court,'Questões autorais de estudo. Sua escolha e sua posição ficam no progresso local. Sem nota ou cronômetro.')+
   '<section class="card prose" id="courtTest">'+test(e)+'</section>'
  return '<div id="courtLibrary">'+content+'</div>'
 }
 function bind(){
  const container=document.getElementById('courtLibrary')
  if(!container)return
  const refresh=()=>{
    const records=matchCourts(filters)
    container.querySelector('#courtCount').textContent=summary(records.length)
    container.querySelector('#courtResults').innerHTML=list(records)
  }
  for(const el of container.querySelectorAll('[data-court-filter]')){
    el.addEventListener(el.tagName==='SELECT'?'change':'input',()=>{filters[el.dataset.courtFilter]=el.value;refresh()})
  }
  const clear=container.querySelector('[data-court="clear"]')
  if(clear)clear.onclick=()=>{
   filters={}
   for(const el of container.querySelectorAll('[data-court-filter]'))el.value=''
   refresh()
   container.querySelector('[data-court-filter="query"]').focus()
  }
  container.addEventListener('click',event=>{
   const control=event.target.closest('[data-court="listen"]')
   if(!reader||!control)return
   const section=control.closest('.courtLesson,#courtTest')
   reader.play(control,(section.querySelector('#courtFeedback')?.parentElement||section).innerText,getState().profile.rate||1)
  })
  const area=container.querySelector('#courtTest'),e=selected()
  if(!area||!e)return
  area.onchange=event=>{
   const s=session(e.id)
   if(event.target.name==='courtOption'&&s.answers.length===s.pos){s.choice=Number(event.target.value);save()}
  }
  area.onclick=event=>{
   const act=event.target.closest('[data-court]')?.dataset.court
   if(!act||act==='listen')return
   reader?.stop()
   const s=session(e.id)
   if(act==='redo')delete getState().courtTraining[e.id]
   else if(act==='next'&&s.answers.length>s.pos){s.pos++;s.choice=null}
   else if((act==='skip'||act==='check')&&s.answers.length===s.pos){
    if(act==='skip')s.choice=-1
    if(s.choice===null){
     area.querySelector('#courtAlert').textContent='Selecione uma opção ou use “Não sei ainda” para ver a explicação.'
     area.querySelector('input').focus()
     return
    }
    s.answers.push(s.choice)
   }else return
   area.innerHTML=test(e)
   save()
   const focus=area.querySelector('#courtFeedback')||area.querySelector('#courtHeading')
   focus.focus()
   focus.scrollIntoView({block:'start'})
  }
 }
 return {page,bind,validate}
}
