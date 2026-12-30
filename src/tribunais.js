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
 gap:'O recorte jurídico aprofunda a lei federal de processo administrativo. Faltam a lei distrital e as regras internas. O recorte de 2022 em Meus editais trata da mesma edição.',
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
// Cada bloco de língua é uma família transversal com 5 hipóteses e 8 casos autorais.
// Não se permutam valores para gerar questões. O primeiro algarismo registra o
// nível editorial e o segundo a chave de autoria (0–4). Os casos seguem a ordem
// fixa de edições indicada em cohort. Ordem de autoria e ordem de tela são distintas.
const cohort=['TJSP25','TJDFT22','TRF324','CPNUJE24','TST17','TRT225','STJ24','STF13']
const pages=['Bloco I, p. 21','Conhecimentos básicos, p. 52','Conhecimentos gerais, p. 22','Conhecimentos básicos, p. 45','Conhecimentos básicos, p. 11','Anexo II, conteúdo programático','Conhecimentos básicos, p. 41','Conhecimentos básicos, p. 32']
const subject='Língua Portuguesa'
const blocks=text=>text.trim()?text.trim().split('\n\n').map(block=>block.split('\n').map(line=>line.split('|'))):[]
const language=blocks(`D01.M09.T02|Qual relação a expressão entre aspas estabelece entre as orações?|Teste uma paráfrase antes de classificar a expressão.
Causa|Apresenta o motivo de um fato.|Faltou porque adoeceu.
Condição|Impõe um requisito para que algo ocorra.|Se houver vaga, viajaremos.
Concessão|Admite um obstáculo que não impede o resultado.|Embora cansada, correu.
Finalidade|Aponta a meta pretendida por uma ação.|Repeti para que ouvissem.
Tempo|Situa uma ocorrência em relação a outra.|Assim que chegou, ligou.
32 “Mesmo que” a greve termine, o plantão continuará.|O fim da greve não impediria a manutenção do plantão.
43 Numerem as provas “a fim de que” o protocolo identifique cada peça.|A identificação é o objetivo da numeração.
24 “Mal” a chuva cessou, o oficial saiu para a diligência.|A partida ocorreu logo após o fim da chuva.
31 A urna será deslocada “desde que” o pedido seja aceito.|O deferimento condiciona o deslocamento.
30 “Uma vez que” o pagamento já ocorreu, o setor deu baixa na folha.|O pagamento realizado explica a baixa.
52 “Conquanto” sejam facultativos, os encontros atraem toda a equipe.|A adesão de todos contrasta com a participação opcional.
41 “A menos que” haja recurso, o processo seguirá para arquivo.|O recurso é a ressalva que impede a previsão.
30 A sessão foi suspensa “visto que” três ministros estavam ausentes.|As ausências já constatadas motivam a suspensão.

D02.M05.T01|Que operação discursiva é feita pelo trecho entre aspas?|Compare a expectativa criada na primeira parte com o movimento da segunda.
Adição|Acrescenta informação sem substituir a primeira.|Lê e escreve.
Contraste|Opõe uma ideia a outra ou quebra uma expectativa.|Tentou, mas desistiu.
Conclusão|Apresenta a inferência extraída de uma premissa.|É domingo, logo o setor fecha.
Alternância|Apresenta escolhas ou ações que se alternam.|Ora canta, ora dança.
Reformulação|Rediz uma ideia para torná-la mais clara.|É bilíngue, ou seja, fala duas línguas.
14 O atendimento é remoto, “isto é”, ocorre a distância.|As expressões denominam o mesmo meio de atendimento.
32 Faltou quórum obrigatório. “Por conseguinte”, a votação será adiada.|O adiamento decorre da premissa sobre o quórum.
31 Há conexão. A transmissão, “contudo”, falhou.|Esperava-se que a conexão permitisse transmitir.
20 A junta apurou votos e “ainda” apreciou incidentes.|A apreciação se soma à apuração.
43 “Quer” se use cartão, “quer” se registre o ponto em livro, há controle.|Os dois meios são alternativas para o registro.
42 Todos os presentes assinaram. Assinou, “pois”, a preposta presente.|A posição intercalada de “pois” sinaliza a dedução.
51 As peças são breves. “Nem por isso” são imprecisas.|A segunda frase afasta uma associação esperada entre brevidade e imprecisão.
34 A restrição é temporária, “em outras palavras”, tem duração limitada.|A segunda formulação explica o alcance de temporária.

D01.M11.T01|Como a oração introduzida pelo segmento destacado se relaciona com a principal?|Identifique se há modelo, semelhança, efeito, delimitação ou variação simultânea.
Comparação|Usa uma referência para estabelecer semelhança ou diferença.|Trabalha como um artesão trabalha.
Conformidade|Indica o padrão seguido.|Agimos conforme determina a lei.
Proporção|Expressa variação conjunta de grandezas ou estados.|Quanto mais lê, mais aprende.
Consequência|Indica o efeito resultante da intensidade de algo.|Choveu tanto que alagou.
Restrição|Delimita o grupo a que a informação se aplica.|Entraram os alunos que tinham convite.
43 A fila cresceu tanto “que” o saguão ficou pequeno.|A falta de espaço é efeito da intensidade do crescimento.
54 Só retornam os autos “que” exigem correção.|A oração separa os autos a corrigir dos demais.
31 “Conforme” a presidência ordenara, a lista foi republicada.|A ordem anterior fornece o padrão observado.
42 “À medida que” a apuração avança, diminui o total pendente.|Há evolução simultânea em direções opostas.
40 O aprendiz registrou mais horas “do que” o tutor registrara.|A quantidade de horas do tutor é a referência.
52 “Quanto menos” falhas havia no cadastro, mais rápido tramitavam as solicitações.|As variações da frequência de falhas e da rapidez estão correlacionadas.
43 A fundamentação era tão clara “que” dispensou esclarecimentos.|A intensidade da clareza produz um resultado.
41 A secretária leu o voto “como” constava do original, sem improvisar.|Seguiu-se a redação de referência.

D01.M11.T04|Que função cumpre o vocábulo “se”?|Veja primeiro se a palavra inicia uma oração ou acompanha o verbo em outra função.
Conjunção condicional|Introduz uma hipótese necessária ao cenário descrito.|Se puder, venha.
Conjunção integrante|Inicia uma oração substantiva, muitas vezes uma pergunta indireta.|Pergunto se pagou.
Partícula apassivadora|Com verbo transitivo direto, faz o paciente funcionar como sujeito.|Vendem-se livros. Livros são vendidos.
Índice de indeterminação do sujeito|O agente não é identificado e o verbo permanece no singular, inclusive com objeto indireto plural.|Precisa-se de guias.
Pronome reflexivo|A ação volta à própria pessoa que a pratica.|O atleta se filmou no treino.
32 Publicaram-se duas atas no diário.|Duas atas foram publicadas. A concordância confirma o sujeito paciente.
41 A assessora verificou “se” a portaria ainda vigorava.|Verificou isso. A oração é o objeto de verificar.
43 Naquela subseção, necessita-se de intérpretes.|O verbo necessita rege “de”. Intérpretes não é sujeito.
30 “Se” restar alguma cédula, chame a presidente da mesa.|A existência de sobra é hipótese para o chamado.
44 Ao gravar a aula, a instrutora “se” viu no monitor.|A instrutora viu a si mesma.
53 Durante a tentativa de acordo, discordou-se dos cálculos.|Discordar rege “de”. Não se nomeia quem discordou.
42 Não “se” conheceram os nomes dos peritos.|Os nomes não foram conhecidos. O plural afasta a indeterminação.
51 Ainda é incerto “se” haverá sessão extraordinária.|O conteúdo incerto é a própria ocorrência da sessão.

D01.M11.T04|Qual o papel de “que” nesta passagem?|Busque antecedente, pergunta, conteúdo de uma declaração ou nexo entre orações.
Pronome relativo|Retoma termo anterior e ocupa função na oração que inicia.|Vi o livro que chegou.
Conjunção integrante|Apresenta uma oração de valor substantivo sem retomar antecedente.|Sei que voltou.
Conector consecutivo|Indica um efeito depois de uma expressão de intensidade.|Riu tanto que chorou.
Pronome interrogativo|Determina uma informação solicitada em pergunta direta ou indireta.|Que cor prefere?
Conector explicativo|Justifica um pedido ou uma ordem.|Entre, que está frio.
30 O aviso “que” a diretora afixou venceu ontem.|A diretora afixou o aviso. O termo recuperado é o objeto.
41 É improvável “que” o painel volte a falhar.|A oração inteira é o sujeito de “é improvável”.
54 Fechem as janelas, “que” o vento está forte.|O vento explica a ordem dada.
33 “Que” seção receberá o eleitor transferido?|A pergunta pede a identificação de uma seção.
42 O torno fazia tamanho ruído “que” ninguém ouvia o sinal.|O grau de ruído causou a dificuldade de ouvir.
50 A data em “que” começou a greve foi registrada.|A greve começou nessa data. O termo retomado indica tempo.
51 A certeza de “que” houve erro levou à revisão.|A oração explicita o conteúdo da certeza e não contém lacuna para “certeza”.
43 A secretaria perguntou “que” relator receberia os autos.|A identificação do relator é o dado pedido indiretamente.

D01.M08.T03|Qual construção verbal expressa o evento descrito?|Localize o participante que pratica a ação e aquele que a recebe.
Ativa transitiva|O sujeito age sobre um complemento direto.|O músico afinou o piano.
Passiva analítica|Um auxiliar acompanha o particípio e o sujeito recebe a ação.|A mesa foi montada.
Passiva sintética|A partícula “se” acompanha o verbo com sujeito paciente.|Alugam-se salas.
Reflexiva|O sujeito age sobre si mesmo.|Ela se maquiou.
Recíproca|Participantes agem uns sobre os outros.|Os irmãos se abraçaram um ao outro.
11 A petição foi traduzida por uma perita.|A petição recebe a tradução e “foi” auxilia “traduzida”.
34 As partes cumprimentaram-se mutuamente antes da reunião.|Cada parte cumprimentou a outra.
32 Oferecem-se vagas para o curso de conciliação.|As vagas são oferecidas. O verbo concorda no plural.
20 A mesa encerrou a votação pontualmente.|A mesa pratica a ação que recai sobre a votação.
33 O operador feriu-se a si próprio ao tropeçar.|Agente e paciente coincidem na mesma pessoa.
44 Reclamante e gerente acusaram-se um ao outro.|Cada participante dirige a acusação à outra pessoa.
41 Tinham sido devolvidos os volumes pela biblioteca.|Os volumes receberam a ação expressa pela locução com “sido”.
30 A decisão do plenário surpreendeu a imprensa.|“A decisão do plenário” causa a surpresa e a imprensa a experimenta.

D01.M10.T02|Como se classifica o sujeito do verbo destacado?|Conte núcleos do sujeito e teste se a forma verbal é impessoal.
Simples expresso|Há um núcleo mencionado, antes ou depois do verbo.|Chegaram os barcos.
Composto expresso|Dois ou mais núcleos coordenados aparecem na oração.|Mar e céu escureceram.
Oculto determinado|A flexão ou o contexto permite identificar o sujeito omitido.|Voltamos. O sujeito é nós.
Indeterminado|Não se pode identificar quem age, apesar de existir agente.|Bateram à porta, sem outra informação.
Oração sem sujeito|O verbo é impessoal naquele sentido.|Faz calor.
34 “Havia” várias caixas no arquivo.|Haver com sentido de existir é impessoal.
30 Na portaria, “faltaram” dois vigilantes.|O núcleo de “dois vigilantes” está expresso após o verbo.
41 A leitura e a revisão da ata “tomaram” uma hora.|Leitura e revisão são núcleos coordenados.
22 “Encaminharemos” a urna ao depósito.|A desinência indica nós.
53 Sem se saber por quem, “telefonaram” duas vezes ao sindicato.|A terceira pessoa do plural não remete a agente nomeado.
44 “Faz” dez meses desde a conciliação.|Fazer indicando tempo decorrido fica no singular por ser impessoal.
30 A maioria dos presentes “votou” cedo.|O núcleo do sujeito é maioria. O complemento plural não o torna composto.
42 “Participei” pessoalmente da sessão solene.|A terminação verbal recupera a primeira pessoa do singular.

D01.M10.T06|Qual função sintática exerce o termo entre aspas?|Identifique a voz do verbo e a palavra a que o termo se liga.
Objeto direto|Completa o verbo, em regra sem preposição exigida.|Encontrei a chave.
Objeto indireto|Completa um verbo por meio da preposição por ele exigida.|Gosto de música.
Agente da passiva|Pratica a ação em uma construção passiva.|O gol foi marcado pelo atacante.
Complemento nominal|Completa um nome, como o alvo de uma ação nominalizada.|A confiança na equipe cresceu.
Adjunto adverbial|Acrescenta circunstância ao evento.|Chegou à tarde.
22 O relatório foi assinado “pela escrivã”.|Na ativa, a escrivã assinou o relatório.
53 A obediência “às instruções” evitou atrasos.|As instruções são o alvo da obediência, substantivo.
30 “As testemunhas”, ouviu-as pessoalmente o juiz.|O pronome as retoma o complemento antecipado de ouviu.
41 O eleitor recorreu “à comissão” contra a recusa.|O verbo recorrer, no sentido de buscar auxílio, rege a preposição a.
24 O operário trabalhou “com cautela”.|Trata-se do modo de trabalhar, sem exigência do verbo.
53 A entrega “das guias” aos empregados foi registrada.|As guias são entregues. O termo completa o substantivo entrega com sentido de paciente.
40 A secretaria informou “os interessados” de novo prazo.|Na construção informar alguém de algo, o destinatário é objeto direto.
32 Havia sido rejeitado “pelo plenário” o destaque.|O plenário praticou a rejeição do destaque.

D01.M09.T02|Que circunstância o segmento destacado acrescenta à ação?|Faça uma pergunta ao verbo, testando quando, onde, de que modo, com quem ou com que instrumento.
Modo|Descreve como se executa a ação.|Falou com firmeza.
Tempo|Localiza a ação numa sequência temporal.|Antes do almoço, saiu.
Lugar|Indica posição ou localização.|Dormiu no abrigo.
Companhia|Identifica quem participa junto com alguém.|Viajei com minha irmã.
Instrumento|Identifica o recurso usado para realizar a ação.|Cortou o selo com uma tesoura.
14 A assistente marcou o trecho “com um lápis”.|O lápis é o recurso material da marcação.
20 “Às pressas”, o mensageiro recolheu a pasta.|A locução equivale a apressadamente.
32 O desembargador permaneceu “junto à janela”.|O ponto de referência espacial é a janela.
11 Voltaremos “ao amanhecer” para instalar a seção.|O marco é a chegada do dia.
23 A candidata viajou “com duas colegas”.|As colegas são pessoas que viajaram junto da candidata.
34 A perita mediu a distância “com uma trena”.|A medição empregou a trena como ferramenta.
31 Acompanhe a pauta “de tempos em tempos”.|A locução especifica frequência.
30 “Em silêncio”, os visitantes ouviram o relatório.|A expressão caracteriza a maneira de ouvir.

D01.M08.T02|Identifique o tempo da forma entre aspas, no modo indicativo.|Considere a flexão verbal. A data real do evento e o tempo morfológico podem divergir.
Presente|Pode situar um fato atual, habitual ou até futuro programado.|A aula começa amanhã.
Pretérito perfeito simples|Apresenta uma ação passada como delimitada.|Entreguei a carta.
Pretérito imperfeito|Pode mostrar repetição, estado ou processo em curso no passado.|Antes eu caminhava.
Pretérito mais-que-perfeito simples|Situa um evento antes de outro passado, em uma só palavra.|Chegara antes da festa.
Futuro do pretérito|Pode exprimir posterioridade em relação a um passado ou hipótese.|Disse que iria.
30 A nova tabela “entra” em vigor na próxima segunda.|A circunstância é futura, mas a forma corresponde a ele entra.
23 Quando a equipe chegou, o malote já “partira”.|Primeiro ocorreu a partida, depois a chegada.
32 O setor “mantinha” cópia dos documentos antes da mudança.|A manutenção é um estado que se prolongava no passado.
41 Naquela eleição, a mesa “pôs” o aviso no portão.|Pôs indica a ação concluída. Põe seria presente.
34 O sindicato anunciou que “traria” uma proposta.|Trazer a proposta é posterior ao anúncio passado.
43 A audiência começou onde a negociação “estacara”.|A negociação já tinha parado antes do início da audiência.
32 Cada vez que chovia, “havia” goteiras no salão.|A repetição passada é expressa por havia.
41 A nova ministra “interveio” no debate de ontem.|A flexão segue veio, do verbo vir, e delimita a intervenção.

D01.M08.T04|Qual análise descreve o modo e o valor da forma verbal destacada?|Observe se há ordem, fato apresentado como real, desejo ou oração de hipótese.
Imperativo de orientação|Dirige ao destinatário uma instrução.|Preencha a ficha, por favor.
Indicativo de constatação|Apresenta o fato como constatado pelo enunciador.|A reunião acabou.
Subjuntivo em desejo|Situa o evento no plano do que se deseja.|Tomara que chova.
Subjuntivo em condição futura|Projeta uma hipótese para o futuro.|Se eu souber, aviso.
Subjuntivo em hipótese remota|Combina uma condição hipotética com um efeito potencial.|Se pudesse, viajaria.
33 Se o interessado “vier” pessoalmente amanhã, entregaremos a certidão.|Vier projeta a presença como condição futura.
20 “Dirija-se” ao balcão central e aguarde ali.|A instrução é dirigida a quem lê.
42 Que o novo sistema “seja” mais estável, é o que desejamos.|O enunciador formula um desejo.
34 Se a estrada “estivesse” livre, o transporte seria mais rápido.|A condição é posta como hipótese vinculada a seria.
21 A perícia “confirmou” o nível de ruído no local.|A frase apresenta a confirmação como fato passado.
43 Se as partes “mantiverem” a proposta na próxima reunião, haverá acordo.|A realização futura depende da manutenção da oferta.
54 Se o prazo “fosse” maior, pesquisaríamos mais precedentes.|Fosse cria um cenário hipotético para pesquisaríamos.
32 Os ouvintes esperam ansiosamente que o projeto “prospere”.|A expectativa expressa o resultado desejado.

D01.M14.T01|Por que se usa a vírgula ou o par de vírgulas neste trecho?|Retire mentalmente o segmento delimitado e descubra sua função no restante.
Vocativo|Isola o destinatário do chamamento.|Amiga, aguarde.
Aposto explicativo|Acrescenta uma denominação ou explicação ao termo anterior.|Rosa, minha irmã, chegou.
Enumeração|Separa termos de função sintática equivalente em uma lista.|Trouxe pão, maçãs e suco.
Oração adverbial anteposta|Delimita oração circunstancial que vem antes da principal.|Quando o sol nascer, sairemos.
Elipse de verbo|Marca a omissão de um verbo recuperável.|Eu prefiro chá e Ana, café.
44 O fórum forneceu as mesas e o município, as cadeiras.|Subentende-se forneceu depois de município.
20 Senhor diretor, confirme a quantidade de crachás.|O diretor é a pessoa a quem o pedido se dirige.
33 Como faltou energia, o acesso foi interrompido.|A oração da causa antecede a principal.
21 Brasília, capital federal, recebeu a comitiva eleitoral.|O nome da cidade é explicado por capital federal.
12 O treinamento aborda jornada, salário e férias.|Os três assuntos completam o mesmo verbo.
43 Embora tenha saído cedo, a testemunha chegou após a abertura.|A ressalva concessiva vem antes do fato principal.
34 A primeira turma julgou três feitos e a segunda, quatro.|O verbo julgou não se repete na oração seguinte.
31 A relatora, única oradora da manhã, leu a ata.|A expressão intercalada acrescenta informação nominal sobre a relatora.

D01.M14.T01|Que função cumpre o sinal de pontuação indicado?|Verifique se o trecho é fala reproduzida, esclarecimento, lista, comentário paralelo ou suspensão.
Introduzir enumeração|Anuncia uma série de elementos.|Leve dois itens: capa e guarda-chuva.
Introduzir fala direta|Marca a passagem da voz do narrador à fala transcrita.|Ele avisou: “Cheguei.”
Explicar afirmação anterior|Acrescenta uma razão ou elucidação do que precede.|Estou aliviado: o perigo passou.
Isolar informação acessória|Delimita uma observação intercalada.|O edital (versão final) foi lido.
Marcar suspensão do enunciado|Indica hesitação, interrupção ou continuação não formulada.|Se ao menos ele viesse…
12 A porta não abria: a fechadura emperrara. Examine os dois-pontos.|O defeito explica a dificuldade para abrir.
20 Separe os originais: diploma, histórico e certidão. Examine os dois-pontos.|A sequência discrimina os originais.
33 O guia — disponível em braile — será enviado. Examine os travessões.|A observação pode ser retirada sem quebrar a estrutura essencial.
21 O mesário perguntou: “Qual é a sua seção?” Examine os dois-pontos.|A pergunta conserva a voz do mesário.
24 Eu assinaria o termo, mas… Examine as reticências.|A oposição fica sugerida sem a conclusão verbalizada.
32 Não houve conciliação: as propostas eram incompatíveis. Examine os dois-pontos.|O segundo trecho mostra a razão do impasse.
43 A instrução (agora em revisão) ainda consta no índice. Examine os parênteses.|Registra-se o estado atual da instrução como observação lateral.
30 A pauta terá três partes: leitura, debate e deliberação. Examine os dois-pontos.|Cada substantivo nomeia uma parte anunciada.

D01.M07.T01|A qual classe pertence o pronome em destaque?|Observe se a palavra aponta, retoma, indica posse, deixa quantidade imprecisa ou substitui uma pessoa do discurso.
Pessoal|Substitui uma pessoa gramatical, inclusive como complemento.|Enviei-lhe uma nota.
Possessivo|Relaciona um nome ao possuidor ou referente.|Nossos planos mudaram.
Demonstrativo|Aponta no espaço, no tempo ou no próprio texto.|Este é meu lugar.
Relativo|Retoma um antecedente e liga orações.|O rapaz que chegou sorriu.
Indefinido|Expressa pessoa, coisa ou quantidade imprecisa.|Alguém saiu.
33 Foi ouvido o técnico “cujo” laudo havia sido contestado.|Cujo liga técnico a laudo e retoma técnico, ainda que indique posse.
14 “Alguns” servidores solicitaram capacitação.|A quantidade de servidores fica imprecisa.
32 O prazo expirou. “Isso” impediu a juntada espontânea.|Isso aponta para o fato anterior como um todo.
20 A eleitora exibiu o título e o mesário “lhe” devolveu o documento.|Lhe substitui a destinatária do ato de devolver.
21 O sindicato alterou “seu” endereço oficial.|Seu vincula o endereço ao sindicato.
43 A sala na “qual” ocorreu a audiência está fechada.|A qual retoma sala e liga a oração que a caracteriza.
34 “Ninguém” discordou da necessidade de revisão.|Não há identificação de pessoa determinada.
22 “Aquela” foi a última sessão do semestre.|Aquela aponta a sessão a que se refere o falante.

D02.M04.T01|Que mecanismo de articulação entre partes do texto está exemplificado?|Verifique a direção da referência ou se uma expressão foi omitida.
Retomada por pronome|Uma forma pronominal recupera termo ou conteúdo já enunciado.|Achei o selo e o guardei.
Antecipação por pronome|O pronome aponta para conteúdo especificado adiante.|Só digo isto: descanse.
Retomada por termo mais abrangente|Uma categoria geral recupera um caso mais específico.|Vi o sabiá. A ave cantou.
Elipse de sujeito|O contexto preenche um sujeito não expresso novamente.|Lia acordou e saiu.
Repetição lexical|A mesma palavra de conteúdo reaparece para manter o tema.|A luz voltou. A luz oscilou.
32 O escrivão registrou o furto de uma bicicleta. O veículo foi encontrado à noite. Examine “o veículo”.|Bicicleta é uma espécie de veículo.
40 O pedido perdeu o objeto. “Essa situação” levou ao arquivamento. Examine “essa”.|O demonstrativo remete ao fato já relatado.
31 A circular anuncia apenas “isto”: os arquivos serão migrados hoje.|O teor de isto vem depois dos dois-pontos.
23 A presidente recebeu a ata e assinou imediatamente. Examine o sujeito de “assinou”.|A presidente pratica as duas ações e não é repetida.
34 O turno mudou. O turno novo prevê pausas. Compare as duas ocorrências de “turno”.|O substantivo reaparece para encadear as frases.
42 A testemunha apresentou um recibo. O documento data de março. Examine “o documento”.|Recibo integra a categoria documento.
30 Os autos chegaram. Quem “os” trouxe? Examine “os” antes de trouxe.|O pronome oblíquo remete a autos.
41 O ministro solicitou “isto”: a preservação da memória da sessão.|O conteúdo do pedido é anunciado antes da especificação.

D02.M02.T02|Qual é a organização textual dominante no fragmento?|Decida se o texto faz uma história avançar, retrata, explica uma noção, procura convencer ou orienta.
Narrativa|Encadeia ações de personagens no tempo.|A criança entrou, abriu a caixa e sorriu.
Descritiva|Atribui características a um ambiente ou objeto.|A janela é ampla e clara.
Expositiva conceitual|Explica uma ideia ou define um termo.|Uma ilha é uma porção de terra cercada de água.
Argumentativa|Sustenta uma posição com razões.|Convém pedalar, pois o exercício protege a saúde.
Instrucional|Orienta o leitor a executar uma tarefa.|Lave e seque as folhas antes de guardar.
14 Abra o menu Certidões. Selecione a comarca e confirme seus dados.|A sequência de ações deve ser executada pelo leitor.
21 O corredor era comprido, mal iluminado e ladeado de bancos de madeira.|O texto oferece um retrato do espaço.
23 Devemos descentralizar o atendimento. As distâncias excluem quem não pode pagar a viagem.|O argumento sobre acesso sustenta uma proposta.
12 Seção eleitoral é a unidade em que se organizam eleitores para a votação.|Predomina a explicação de um conceito.
10 O operário chegou ao portão, encontrou-o fechado e voltou correndo ao ponto de ônibus.|Um acontecimento motiva a ação seguinte do personagem.
33 Ampliar a mediação é recomendável porque a solução negociada pode preservar relações de trabalho.|Há avaliação da proposta e uma razão em sua defesa.
24 Para consultar o andamento, informe o número do processo e pressione Buscar.|Os verbos comandam a realização da consulta.
20 A visitante passou pela segurança. De repente ouviu o próprio nome e se virou.|Uma mudança inesperada faz a história avançar.

D02.M07.T01|Qual papel o segmento entre aspas cumpre na argumentação?|Separe posição defendida, informação medida, ilustração, ressalva e voz oposta.
Tese defendida|É a posição central que se busca sustentar.|“É preciso arborizar as ruas”, pois falta sombra.
Dado quantitativo|Apresenta medição ou contagem como evidência.|A procura cresce. “Houve 200 inscrições”.
Exemplo concreto|Ilustra uma afirmação geral com um caso.|Há frutas ácidas. “O limão é uma delas”.
Objeção relatada|Registra contestação alheia à posição defendida.|Proponho o parque. “Os vizinhos alegam alto custo”.
Ressalva de alcance|Limita a validade ou a extensão de uma conclusão.|A rota é rápida, “salvo em dia de feira”.
31 O plantão teve adesão. “Foram atendidas 180 pessoas em um dia”, segundo o relatório.|A medida de atendimentos é apresentada em apoio à ideia de adesão.
44 O teste indica economia de papel, “mas só nas unidades com digitalização integral”.|O resultado fica restrito a certo tipo de unidade.
32 A sinalização precisa ser revista. “Na entrada sul, uma seta aponta para uma parede”.|O narrador apresenta uma ocorrência particular do problema.
43 Defendo ampliar o horário. “Críticos dizem que a mudança encarece o transporte”.|Outra voz oferece resistência à ampliação defendida.
30 “A prevenção merece prioridade.” Evitar lesões preserva vidas e reduz afastamentos.|O trecho inicial resume o que a frase seguinte justifica.
52 Mudanças simples melhoram o acolhimento. “No posto central, trocaram-se siglas por nomes claros”.|Uma realização pontual concretiza a afirmação geral.
43 Apoiamos o novo índice. “Segundo os opositores, ele ignora a complexidade dos processos”.|Os opositores apresentam uma razão contrária à posição inicial.
54 A pesquisa aponta satisfação alta, “restrita, porém, ao grupo que respondeu por telefone”.|A conclusão não pode ser estendida automaticamente aos demais grupos.

D02.M06.T02|Qual é a força da informação destacada no trecho?|Não transforme hipótese em fato nem obrigação em ação já realizada.
Possibilidade|O evento é cogitado sem compromisso de ocorrência.|Talvez eu volte.
Obrigação|A ação aparece como dever imposto.|É obrigatório usar capacete.
Permissão|Autoriza uma conduta sem torná-la necessária.|É permitido fotografar.
Proibição|Impede normativamente uma conduta.|É vedado fumar.
Confirmação de fato|Apresenta o evento como efetivamente ocorrido.|O recibo confirma a entrega.
12 “É facultado” ao interessado retirar a cópia pessoalmente.|A faculdade permite uma alternativa de retirada.
30 “É possível que” a restauração termine ainda hoje.|Uma previsão aberta não certifica conclusão.
11 O regulamento “exige” que o servidor confira a origem do arquivo.|A conferência é prescrita pelo regulamento.
23 “Fica vedado” o acesso de visitantes ao depósito de urnas.|A norma impede o ingresso do grupo indicado.
14 A ata “registra que houve” reunião entre sindicato e empresa.|O encontro é apresentado como fato realizado.
32 “A critério da parte”, o pedido poderá ser entregue em mídia física.|A locução entrega à parte a escolha do meio.
40 O uso da nova consulta “talvez reduza” as chamadas perdidas.|A redução está no campo da hipótese.
31 A identificação “é indispensável para” o acesso ao recinto reservado.|A condição é apresentada como necessária à entrada.

D02.M06.T01|Que informação a palavra destacada acrescenta à leitura do evento?|Experimente retirar o marcador e observe o que se perde sobre o desenvolvimento da ação.
Retomada|O processo volta a ocorrer depois de uma interrupção.|Voltou a correr depois da lesão.
Interrupção|O processo previamente existente cessa.|Parou de chover.
Continuidade|Uma situação anterior persiste no momento observado.|Segue em obras.
Início|Ocorre a entrada em uma nova atividade ou estado.|Começou a nevar.
Reiteração|Uma ocorrência é apresentada como repetição, sem exigir um estado contínuo anterior.|Tocou a campainha outra vez.
21 O arquivo “deixou de” receber remessas sem identificação.|Antes havia recebimento dessas remessas. A prática foi encerrada.
32 A autorização “continua” válida após a reorganização.|A validade atravessa a mudança.
34 A advogada impugnou “novamente” o cálculo apresentado.|O marcador pressupõe ao menos uma impugnação anterior.
20 Após a pane, os mesários “retomaram” a conferência.|A conferência havia sido suspensa.
33 Na segunda-feira, a empresa “passou a” subsidiar o transporte.|O subsídio entra em vigor no marco narrado.
42 A negociação “ainda” está em curso ao fim da tarde.|A atividade persiste até o ponto de referência.
31 O órgão “cessou” a publicação da lista desatualizada.|Uma atividade antes praticada deixou de ocorrer.
44 A proposta foi encaminhada “pela terceira vez” à comissão.|A contagem situa a remessa após duas anteriores.

D01.M06.T05|Qual noção é expressa pelo determinante entre aspas?|Leia a quantidade ou o grau de identificação que a palavra permite afirmar.
Totalidade do conjunto|Abrange todos os elementos considerados.|Todos os alunos responderam.
Ausência de elementos|Exclui cada integrante do grupo indicado.|Nenhum vidro quebrou.
Quantidade exata|Fornece uma contagem determinada.|Viajei com dois amigos.
Quantidade não especificada|Afirma a existência de elementos sem fixar seu número.|Alguns livros sumiram.
Identificação pelo contexto|Aponta para algo que o leitor pode localizar no discurso ou na situação.|Esse papel vale muito.
13 “Algumas” cópias ficaram ilegíveis após a chuva.|Há cópias afetadas, sem total informado.
24 A diretora recebeu uma pasta. “Essa” pasta voltou ao protocolo.|O termo recupera a pasta mencionada.
11 “Nenhuma” despesa foi lançada em duplicidade.|O número de duplicações informadas é zero.
20 “Todos” os boletins da zona foram afixados.|Não se exclui boletim daquela zona.
22 O curso ofereceu “trinta” vagas de formação.|O cardinal fixa o total de vagas.
33 “Vários” setores pediram treinamento para o atendimento.|A pluralidade foi expressa sem número fechado.
34 Guarde a via que recebeu. “Tal” via será solicitada no ingresso.|A referência é determinada pela instrução anterior.
30 “A totalidade dos” votos foi registrada na ata.|A expressão abrange o universo de votos do caso.

D01.M15.T01|Que relação de sentido há entre as duas expressões, na ordem dada e no contexto?|Teste se uma expressão abrange a outra, se há oposição ou apenas grafia parecida.
Sinonímia contextual|As expressões podem se substituir no trecho com sentido próximo.|Iniciar e começar a aula.
Antonímia|As expressões apontam sentidos opostos no mesmo eixo.|Aumentar e diminuir o preço.
Do geral ao específico|O primeiro termo inclui o segundo como tipo particular.|Árvore e mangueira.
Do específico ao geral|O segundo termo dá nome à categoria mais ampla.|Rosa e flor.
Paronímia|As formas são parecidas, mas os sentidos diferem e não se opõem diretamente.|Descrever uma cena e discriminar as etapas.
30 “Adiar” e “postergar” a audiência por uma semana.|Ambos indicam transferir a data para depois.
34 “Ratificar” uma decisão e “retificar” uma decisão.|Ratificar confirma. Retificar corrige. Uma correção pode até anteceder a confirmação.
22 “Tribunal” e “tribunal regional federal”, como nomes de órgãos.|O tribunal regional federal pertence ao gênero tribunal.
31 “Incluir” e “excluir” uma seção da lista.|Um verbo acrescenta ao conjunto e o outro retira.
23 “Martelo” e “ferramenta” no inventário de uma oficina.|O martelo é um tipo de ferramenta.
44 “Mandado” judicial e “mandato” de representante.|Um termo designa uma ordem e o outro, no caso, poderes de representação.
30 “Resguardar” e “proteger” os dados pessoais no cadastro.|No contexto, os dois verbos expressam proteção.
42 “Pronunciamento judicial” e “sentença” na terminologia processual.|A sentença é uma modalidade de pronunciamento judicial.

D01.M06.T01|Como se classifica a palavra entre aspas pelo uso que tem na passagem?|Observe que palavra ela acompanha ou substitui e o tipo de informação acrescentada.
Substantivo|Nomeia ser, ação, estado ou noção e pode exercer função de núcleo.|A leitura ajuda.
Adjetivo|Atribui propriedade ou estado a um nome.|O muro alto caiu.
Advérbio|Modifica verbo, adjetivo ou outro advérbio, sem concordar com nomes.|Falou baixo.
Artigo definido|Determina um substantivo como identificável.|Os vizinhos viajaram.
Numeral cardinal|Indica número determinado de unidades.|Chegaram sete cartas.
32 As servidoras falaram “baixo” no corredor.|Baixo modifica falaram. Não varia com o sujeito feminino plural.
40 O “amanhã” preocupa quem aguarda nomeação.|O artigo transforma a referência temporal em nome, núcleo do sujeito.
11 O edifício “antigo” receberá nova iluminação.|Antigo caracteriza edifício.
24 Trouxeram “quatro” urnas de reserva.|A palavra indica o número preciso dos equipamentos.
31 A postura “firme” do delegado sindical surpreendeu a mesa.|Firme caracteriza postura, concordando com esse nome.
32 A conciliadora ficou “bastante” satisfeita com a proposta.|Bastante intensifica o adjetivo satisfeita.
53 Retire apenas “a” pasta indicada sobre a mesa.|A acompanha o substantivo pasta e a identifica pelo contexto.
40 O colegiado discutiu o “porquê” da ausência.|A forma substantivada nomeia o motivo da ausência.

D01.M12.T01|Que princípio explica a forma do verbo destacado, segundo a norma-padrão?|Separe o núcleo do sujeito dos complementos e verifique primeiro se o verbo tem sujeito.
Concordância com núcleo simples|O verbo segue o núcleo do único grupo sujeito, mesmo distante.|O total de vagas aumentou.
Concordância com núcleos coordenados|O sujeito composto anteposto, sem valor de sinonímia, normalmente pede plural.|Paulo e Lia saíram.
Impessoalidade de haver existencial|Com o sentido de existir, o verbo haver fica na terceira pessoa do singular.|Havia casas aqui.
Impessoalidade de fazer temporal|Ao indicar tempo decorrido, fazer não tem sujeito.|Faz anos que viajou.
Concordância na passiva sintética|O verbo acompanha o sujeito paciente da construção com se.|Divulgam-se notícias.
52 “Pode” haver várias soluções para a pendência. Explique o singular do auxiliar.|A impessoalidade de haver alcança o auxiliar da locução.
40 O conjunto de orientações “foi” revisto ontem.|O núcleo conjunto está no singular. Orientações pertence ao complemento.
34 “Admitiram-se” novos recursos na turma.|Novos recursos foram admitidos. O plural identifica o paciente.
31 A secretária e o fiscal “assinaram” o termo de lacração.|Os dois agentes distintos são núcleos do sujeito antes do verbo.
43 “Vai” fazer três anos que a unidade abriu. Explique o singular do auxiliar.|A locução conserva a impessoalidade de fazer no sentido temporal.
52 “Houve” reclamações acerca do pagamento.|O verbo indica existência. Reclamações é complemento.
40 “Restam” ao gabinete apenas duas alternativas.|O sujeito posposto tem como núcleo alternativas.
54 Nessa sessão, “discutiram-se” apenas questões preliminares.|A paráfrase questões preliminares foram discutidas torna visível o sujeito.

D01.M13.T03|Qual princípio explica o emprego de “a”, “à”, “as” ou “às” antes do trecho destacado?|Compare a exigência de preposição com a possibilidade de artigo definido feminino.
Fusão de preposição e artigo|Um termo exige a preposição a e o nome admite artigo definido feminino.|Obedeço à regra.
Antes de infinitivo|O infinitivo verbal empregado sem substantivação não admite artigo feminino.|Voltei a estudar.
Antes de nome masculino sem elipse|O substantivo masculino não aceita artigo feminino na construção.|Viajei a trabalho.
Antes de pronome pessoal que dispensa artigo|Nessa construção, o pronome oblíquo tônico dispensa artigo.|Entreguei a ela.
Artigo sem preposição|O nome é determinado pelo artigo, sem preposição exigida.|Fechei a janela.
20 A servidora dirigiu-se à “sala reservada” para o depoimento.|Dirigir-se a um destino e a sala resultam em à sala.
31 A unidade começou a “receber” pedidos digitais.|Receber é infinitivo na locução.
44 A direção publicou as “instruções complementares”.|Publicar recebe objeto direto. As determina instruções.
23 A mensagem foi enviada a “elas” no início da tarde.|O pronome elas dispensa o artigo definido.
42 O trabalhador compareceu a “pé” ao exame.|Pé é masculino e não há expressão feminina subentendida.
40 O acordo fez referência às “parcelas atrasadas”.|Referência exige preposição a e parcelas admite o artigo plural.
54 A comissão examinou a “proposta” antes da deliberação.|Proposta completa diretamente o verbo examinar.
31 O relator está disposto a “rever” sua primeira interpretação.|Disposto exige a preposição e rever é infinitivo.

D01.M13.T01|Qual relação de regência justifica a preposição no termo entre aspas?|Localize o termo regente antes de escolher a regra. Verifique se é nome ou verbo.
Verbo que exige de|O complemento liga-se a um verbo por meio de de.|Precisamos de luz.
Verbo que exige a|A preposição a introduz o complemento exigido pelo verbo no sentido usado.|Assisti ao debate.
Verbo com em|A preposição em integra a ligação entre verbo e complemento.|Confiou em você.
Nome com de|Um substantivo ou adjetivo pede complemento introduzido por de.|A necessidade de água é real.
Nome com a|Um substantivo ou adjetivo pede complemento introduzido por a.|Ela é fiel ao plano.
31 Todos obedeceram “ao protocolo” de atendimento.|A regência de obedecer explica a combinação de a com o.
43 O arquivo está repleto “de pastas” antigas.|A preposição completa o adjetivo repleto.
32 A decisão baseou-se “em prova documental”.|A locução pronominal basear-se seleciona em.
34 A eleição ocorreu em conformidade com o plano. A mesa foi fiel “às regras”.|Fiel é o adjetivo que exige a preposição a.
30 O intérprete discordou “da tradução” oferecida.|Discordar de determina a contração da antes de tradução.
41 O adiamento desagradou “aos presentes”.|Desagradar no sentido de causar descontentamento rege a na construção.
44 A certidão é acessível “ao requerente” no portal.|Acessível estabelece a relação de acesso com o destinatário.
50 O plenário absteve-se “de discutir o mérito”.|O verbo pronominal abster-se liga-se ao infinitivo por de.

D01.M07.T03|Na tradição normativa formal, que elemento favorece ou determina a posição do pronome átono junto ao verbo destacado?|Localize a oração do verbo. Procure palavra atrativa ou verifique se o verbo inicia o período.
Negação sem pausa|Uma palavra negativa antes do verbo pede próclise, sem pausa intermediária.|Nunca me engano.
Pronome relativo|O pronome relativo no início da subordinada atrai o átono.|Chegou o livro que me indicaram.
Conjunção subordinativa|Na subordinada desenvolvida, a conjunção pode determinar a próclise.|Espero que te recordes.
Advérbio de tempo sem pausa|Na norma tradicional, um advérbio de tempo junto ao verbo favorece a próclise.|Ontem nos reunimos.
Verbo iniciando período|Na convenção formal tradicional, evita-se começar período com pronome átono.|Contaram-me a novidade.
20 Não “se encontrou” o anexo na consulta inicial.|Não precede o verbo sem intercalação.
41 O manual que “me enviaram” já foi atualizado.|Que retoma manual e introduz a oração relativa.
43 Hoje “nos faltam” documentos para o cadastro.|Hoje antecede a forma verbal sem vírgula.
32 A mesa deseja que “se evitem” interrupções.|Que apresenta o conteúdo desejado, sem retomar um nome.
34 “Informaram-lhe” o horário do exame na recepção.|Informaram abre o período. O átono vem depois do verbo.
51 A empresa à qual “se referiu” a testemunha encerrou atividades.|A qual recupera o nome empresa.
42 Embora “me caiba” revisar o texto, pedirei outra leitura.|Embora inicia a oração concessiva.
30 Jamais “lhe negaram” o direito à palavra.|Jamais tem valor negativo e determina a posição anterior ao verbo.

D01.M10.T05|Qual a predicação do verbo no trecho, no sentido em que foi empregado?|Procure complementos exigidos pelo verbo, sem confundir circunstâncias com objetos.
Intransitivo|O verbo tem sentido completo no uso apresentado, ainda que admita circunstâncias.|A criança dormiu cedo.
Transitivo direto|O complemento verbal principal liga-se diretamente ao verbo.|João comprou frutas.
Transitivo indireto|O complemento verbal é introduzido por preposição exigida.|Ela gosta de cinema.
Transitivo direto e indireto|O verbo exige, nesse uso, um objeto direto e outro indireto.|Entreguei o bilhete ao rapaz.
De ligação|Une o sujeito a uma propriedade ou estado.|O pátio está limpo.
33 A secretaria remeteu o ofício ao perito.|Remeteu o quê e a quem? O ofício e ao perito são os dois objetos.
14 A sala parece ampla.|Parece relaciona a sala à qualidade ampla.
22 Os autos dependem de classificação.|Depender exige o complemento iniciado por de.
20 O alarme soou de madrugada.|De madrugada indica quando. Não completa a ação de soar.
21 A empresa pagou o salário ontem.|O salário responde ao que foi pago. Ontem indica tempo.
43 A conciliadora comunicou a solução aos representantes.|A solução é o conteúdo comunicado e aos representantes é o destinatário.
44 A proposta permaneceu inalterada durante o debate.|Permaneceu une a proposta ao estado de inalterada.
32 O parecer alude a dois julgados.|Aludir seleciona o complemento preposicionado com a.

D01.M11.T01|Como se classifica a oração destacada em função da estrutura que ela completa ou caracteriza?|Teste substituir o conteúdo por “isso” e veja que posição é preenchida. Se houver antecedente, investigue uma oração relativa.
Substantiva subjetiva|Funciona como sujeito do predicado.|É importante que venhas.
Substantiva objetiva direta|Equivale ao objeto direto de um verbo.|Afirmou que viria.
Substantiva completiva nominal|Completa o sentido de um nome anterior.|Tenho receio de que escureça.
Adjetiva restritiva|Seleciona um subconjunto de referentes do nome, sem isolamento por vírgulas.|Li as cartas que chegaram ontem.
Adjetiva explicativa|Acrescenta comentário sobre um referente já delimitado, entre pausas.|Rita, que é médica, viajou.
43 Os pedidos “que chegaram depois das 16 horas” seguirão amanhã.|O horário delimita quais pedidos terão esse destino.
40 Convém “que todos confiram a identificação”.|Isso convém. A conferência funciona como sujeito de convém.
52 Há indícios “de que o comprovante foi adulterado”.|A oração completa o substantivo indícios.
31 O presidente da mesa confirmou “que a urna estava lacrada”.|Confirmou isso. O conteúdo é objeto direto.
44 O sindicato local, “que ocupa o térreo”, mudou o horário.|A localização é incluída como comentário sobre o sindicato já identificado.
50 Não se sabe “se a audiência será gravada”.|Na construção passiva sintética, isso não é sabido. O conteúdo funciona como sujeito.
62 A equipe estava convencida “de que o parâmetro era adequado”.|A certeza complementa o adjetivo convencida.
53 A decisão alcançou os recursos “que tratavam da mesma matéria”.|O tema comum restringe a abrangência dos recursos.

D01.M11.T02|Qual valor lógico expressa a oração reduzida destacada?|Desenvolva a oração sem mudar a relação entre os fatos.
Tempo|Indica o momento ou o limite temporal da ação principal.|Ao acordar, abri a janela.
Causa|Oferece o motivo do acontecimento.|Por estar chovendo, cancelamos a partida.
Finalidade|Expressa o objetivo de uma ação deliberada.|Treino para melhorar.
Concessão|Registra um obstáculo superado ou uma circunstância contrária à expectativa.|Mesmo sendo caro, comprei.
Condição|Apresenta hipótese para a realização da ação principal.|A persistir a chuva, ficaremos.
41 “Por faltar assinatura”, o formulário voltou ao balcão.|O retorno ocorreu porque faltava assinatura.
53 “Mesmo tendo recebido o aviso”, o setor não compareceu.|O aviso criava expectativa de comparecimento, que não se concretizou.
30 “Ao abrir a sessão”, o presidente apresentou a nova composição.|A abertura situa a apresentação no tempo.
32 Os materiais foram separados “para facilitar o transporte”.|A separação visava facilitar o deslocamento.
54 “A prevalecer essa interpretação”, o contrato mudará de categoria.|Pode-se desenvolver como se essa interpretação prevalecer.
51 “Por terem chegado a um consenso”, as partes encerraram a discussão.|O consenso explica o encerramento.
63 “Apesar de conhecer os riscos”, a equipe manteve a proposta.|A atitude contraria a cautela esperada de quem conhece os riscos.
60 “Antes de concluir o voto”, a ministra fez uma ressalva.|A conclusão do voto fornece o marco posterior à ressalva.

D01.M09.T02|Que sentido assume a preposição destacada neste uso?|A mesma preposição pode ter valores distintos. Compare o complemento com a relação expressa pelo verbo ou pelo nome.
Assunto|Apresenta o tema de fala ou texto.|Conversaram sobre música.
Origem|Aponta o ponto de partida ou procedência.|Voltou de Recife.
Material|Indica a matéria de que algo é feito.|Uma jarra de vidro.
Destino espacial|Indica para onde algo ou alguém se desloca.|Partiu para Lisboa.
Ausência|Indica a falta de um elemento.|Café sem açúcar.
22 O balcão “de” madeira foi substituído ontem.|A madeira constitui o balcão.
34 O atendimento ocorreu “sem” intérprete no primeiro turno.|A pessoa que interpretaria não estava presente.
21 O malote veio “de” Campo Grande.|A cidade é o ponto de partida.
30 A cartilha trata “de” acessibilidade na votação.|Acessibilidade é o tema da cartilha.
33 O operário seguiu “para” o refeitório.|O refeitório é o lugar de chegada pretendido.
42 A nova divisória “de” vidro permite acompanhar a fila.|O complemento identifica a matéria da divisória.
50 O seminário versou “sobre” a duração dos processos.|O verbo versar introduz o tema em discussão.
41 Partiram “do” anexo duas equipes de apoio.|A contração de mais o indica o local de onde saíram.

D01.M14.T02|Qual interpretação é sustentada pela pontuação ou pelo segmento delimitado?|Releia o texto sem o elemento lateral. Observe se houve restrição, explicação, pergunta, enumeração de interlocutores ou fala alheia.
Caracterização de todo o grupo indicado|O trecho entre vírgulas explica uma característica atribuída ao grupo mencionado.|Meus primos, que moram longe, chegaram.
Seleção por característica|A oração sem vírgulas delimita a referência do nome.|Viajam os primos que têm férias.
Pergunta dirigida diretamente ao leitor|A frase solicita uma informação da pessoa a quem se dirige.|Você viu o recibo?
Chamamento a mais de um destinatário|O vocativo reúne dois ou mais interlocutores distintos.|Rui e Lia, entrem.
Reprodução direta de declaração|A fala é apresentada como enunciada pela fonte.|Ele disse: “Estou aqui.”
60 Os leitores, que haviam recebido o aviso, mudaram de fila.|No enunciado, a informação intercalada é atribuída ao conjunto de leitores mencionado.
51 Os memorandos que trazem erro de data serão reemitidos.|A condição seleciona memorandos. Não se afirma que todos contêm erro.
34 A presidente declarou: “Anunciarei o resultado no encerramento”.|A primeira pessoa de anunciarei pertence à própria presidente.
43 Presidente e mesários, confiram os lacres antes da abertura.|O segmento antes da vírgula chama os responsáveis pela mesa.
32 Você sabe em qual sala será o exame admissional?|A interrogação pede ao interlocutor uma informação sobre o local.
60 Os mediadores, que já conheciam o caso, dispensaram a leitura inicial.|As vírgulas apresentam o conhecimento anterior como compartilhado pelos mediadores mencionados.
61 Os relatórios que citam o precedente seguem anexos.|A referência ao precedente delimita quais documentos seguem anexos.
54 A nota conclui: “Manteremos o acesso à biblioteca”.|As aspas preservam a voz da nota em primeira pessoa.

D02.M06.T02|Que desvio há na conclusão proposta depois do trecho?|Trate o texto como única fonte. Compare quantidade, motivo, ordem dos eventos, identidade de quem age e grau de certeza.
Generalização indevida|Estende a todos o que era afirmado de parte dos casos.|Duas maçãs azedaram. Logo, todas azedaram.
Causa não demonstrada|Atribui uma causa sem base suficiente, às vezes por mera sucessão.|Choveu depois da festa. A festa provocou a chuva.
Inversão temporal|Troca a ordem dos acontecimentos.|Li antes de sair. Portanto, saí primeiro.
Troca de agente|Atribui ação a outro participante.|Eva enviou o pacote a Luís. Logo, Luís o enviou.
Certeza indevida|Transforma uma possibilidade declarada em previsão categórica.|Talvez neve. Logo, nevará com certeza.
54 A equipe cogita ampliar o expediente. Conclusão proposta — a ampliação ocorrerá sem dúvida.|Cogitar é considerar uma possibilidade.
61 A produtividade cresceu após a reforma do saguão. Conclusão proposta — a obra causou a melhora.|A ordem dos fatos não isola o efeito da obra de outros fatores.
53 A advogada entregou o original ao perito. Conclusão proposta — o perito fez a entrega.|O perito é destinatário, não responsável pela entrega narrada.
42 A lacração precedeu o transporte. Conclusão proposta — o transporte veio antes da lacração.|Preceder significa acontecer antes.
50 Três empregados aprovaram a escala. Conclusão proposta — todos os empregados a aprovaram.|O total de empregados e a opinião dos demais não foram dados.
64 É possível que haja conciliação. Conclusão proposta — a conciliação está garantida.|Possibilidade comporta a alternativa de não haver acordo.
71 A procura diminuiu no mesmo mês em que mudou o portal. Conclusão proposta — o portal afastou os usuários.|A coincidência temporal não demonstra o mecanismo causal proposto.
62 A sustentação ocorreu após a leitura do relatório. Conclusão proposta — o relatório foi lido por último, depois da sustentação.|A expressão após situa a sustentação depois da leitura.

D01.M15.T03|Na passagem da primeira para a segunda frase, o que foi alterado além da redação?|Compare os compromissos de cada frase sem acrescentar fatos ou supor intenções.
Só a voz verbal, sem mudança dos papéis|O agente vira complemento da passiva ou volta a sujeito da ativa. A ação e o paciente se preservam.|Lia leu o livro. O livro foi lido por Lia.
Inversão de quem pratica e quem recebe a ação|Os papéis de agente e paciente são trocados.|O cão seguiu o gato. O gato seguiu o cão.
Mudança do prazo limite|O instante de referência deixa de ser incluído ou passa a ser aceito.|Chegue antes das oito. Chegue até as oito, inclusive.
Permissão transformada em obrigação|Uma escolha autorizada passa a ser exigida.|Pode sair. Deve sair obrigatoriamente.
Mudança da quantidade mínima|O menor total admitido se altera.|No mínimo seis. Mais de seis.
60 O juiz examinou a prova. A prova foi examinada pelo juiz.|O juiz continua como examinador e a prova como objeto examinado.
54 São exigidos ao menos três anexos. São exigidos mais de três anexos.|Três basta na frase inicial. Na segunda o mínimo inteiro passa a quatro.
62 Envie a petição antes das 18h. Envie a petição até as 18h, inclusive.|Um envio exatamente às 18h atende apenas à segunda formulação.
63 É permitido ao eleitor consultar a cartilha. É obrigatório ao eleitor consultá-la.|O segundo enunciado elimina a escolha de consultar.
51 O encarregado acompanhou a aprendiz. O encarregado foi acompanhado pela aprendiz.|A aprendiz passou de acompanhada a acompanhante.
74 Compareçam pelo menos duas testemunhas. Compareçam mais de duas testemunhas.|O limite sobe de duas para três pessoas.
70 O laudo fora criticado pela comissão. A comissão criticara o laudo.|Comissão e laudo conservam seus papéis no mais-que-perfeito.
61 A relatora ouviu a assessora. A relatora foi ouvida pela assessora.|O sujeito da passiva recebe a ação que praticava na primeira frase.

D02.M07.T02|Qual estratégia fundamenta a defesa da ideia no trecho?|Separe o recurso argumentativo do mérito da proposta. Uma razão apresentada pode exigir verificação.
Comparação entre alternativas|Usa um parâmetro comum para contrastar opções.|Prefiro o trem, mais barato que o avião.
Analogia|Transfere uma relação entre domínios diferentes para explicar um ponto.|Assim como se afia uma faca, exercita-se a atenção.
Apelo a especialista|Invoca a avaliação de quem detém conhecimento técnico relevante.|A engenheira atesta a resistência da ponte.
Refutação por contraexemplo|Mostra uma exceção que derruba uma afirmação universal.|Nem todo metal é pesado. O alumínio é metálico e leve.
Argumento de consequência projetada|Sustenta uma proposta por seu efeito esperado no futuro.|Abram outra saída para evitar aglomeração.
73 Não é verdade que todo protocolo digital seja instantâneo. O recibo de ontem levou horas para chegar.|Um caso lento basta para rejeitar a afirmação universal.
60 A fila única é preferível. Na comparação por tempo médio, levou seis minutos contra nove das filas separadas.|O mesmo indicador coloca duas formas de atendimento lado a lado.
61 Tal como a bússola orienta o viajante, o sumário orienta o leitor. Convém incluí-lo nas peças extensas.|O papel de guia aproxima viagem e leitura.
54 Reforcemos a sinalização. Com isso, no dia da votação menos eleitores se perderão.|A decisão é defendida com uma previsão de impacto.
62 Os exames devem continuar, pois a médica do trabalho considera indispensável acompanhar o quadro.|A justificativa apoia-se no juízo técnico de uma profissional.
73 A afirmação de que nenhuma audiência remota permite acordo cai diante da conciliação remota de ontem.|O acordo relatado contradiz a negativa universal.
60 Recomendo o segundo sistema. No mesmo ensaio, ele consumiu metade da memória do primeiro.|A memória consumida é o critério comum às duas soluções.
71 Uma ponte depende de suas bases, assim como uma conclusão depende de premissas. É preciso expô-las.|A relação de sustentação física ilustra a sustentação de uma ideia.

D02.M05.T01|Qual problema de coerência ou precisão aparece no texto?|Confronte as afirmações no mesmo momento e sob o mesmo aspecto. Verifique se o defeito é lógico, referencial ou de informação.
Contradição explícita|Afirma e nega o mesmo fato nas mesmas condições.|A luz ficou acesa o dia inteiro e esteve apagada ao meio-dia.
Referência ambígua|Mais de um antecedente pode explicar a expressão usada.|Lia falou a Eva de sua viagem. De quem era a viagem?
Justificativa circular|Usa a própria conclusão como razão, sem argumento adicional.|É urgente porque há urgência.
Desvio de assunto|Insere tema desconectado da explicação proposta.|Perguntam o preço e a resposta trata do clima.
Incompatibilidade numérica|Os números não satisfazem as condições declaradas.|Duas caixas de quatro unidades não somam nove.
62 A certidão é necessária porque se trata de documento que é preciso apresentar. A frase pretende justificar a exigência.|A segunda parte apenas repete a necessidade com outras palavras.
71 A diretora informou à supervisora que seu setor seria transferido. Pretendia-se identificar um único setor.|Tanto a diretora quanto a supervisora podem ser donas do setor mencionado.
64 Os únicos três lotes têm quatro, cinco e seis volumes distintos. O total informado foi de dezesseis.|A soma é quinze. Nenhum lote adicional foi admitido.
70 A ata diz que a urna permaneceu lacrada o dia inteiro e que o lacre foi rompido naquele mesmo dia.|As duas descrições do lacre se excluem no mesmo período.
63 À pergunta sobre a causa do acidente, veio apenas a descrição da cor dos envelopes do sindicato.|A informação apresentada não estabelece relação com o acidente.
72 A audiência deve ser prioritária pela razão de que cabe dar prioridade a ela.|A reformulação não acrescenta fundamento para a prioridade.
74 Os únicos dois grupos, sem membros em comum, têm sete e oito participantes. O resumo registra quatorze ao todo.|Sete mais oito dá quinze e a condição afasta a hipótese de sobreposição.
71 O ministro disse ao secretário que ele assinaria o memorando. A intenção era informar quem assinaria.|O pronome ele admite como referente os dois homens mencionados.`)
// Em Direito, cada bloco tem 5 caminhos de resposta e casos específicos da edição.
const law=blocks(`TJSP25|A|Qual figura do Código Penal melhor descreve a situação, presentes os demais elementos do tipo?|Diferencie apropriar-se, desviar, subtrair, concorrer por culpa e aceitar vantagem.
Peculato-apropriação|O agente já detém a posse funcional e passa a agir como dono, na forma do art. 312.|Apropriação definitiva de valor que o agente guardava por dever do cargo.
Peculato-desvio|O agente muda dolosamente a destinação do bem sob posse funcional em proveito próprio ou alheio.|O responsável destina definitivamente verba sob sua guarda a interesse particular de terceiro.
Peculato-furto|Falta a posse, mas a facilidade da função é empregada na subtração ou no concurso para ela, conforme art. 312, § 1º.|Subtração de bem que estava sob guarda de outro setor, valendo-se da facilidade do cargo.
Peculato culposo|O funcionário concorre por culpa para o crime de outra pessoa, nos termos do art. 312, § 2º.|A negligência funcional comprovada de um agente contribui para o peculato doloso de outro.
Corrupção passiva|O art. 317 abrange aceitar promessa de vantagem indevida em razão da função.|Um servidor concorda em receber vantagem prometida por interessado, sem impor a oferta.
34 Em razão do cargo, uma funcionária aceitou promessa espontânea de vantagem indevida. Não houve exigência, entrega nem apropriação de bem.|A aceitação da promessa é um dos núcleos da corrupção passiva e dispensa o efetivo pagamento.
51 O encarregado, que tinha a posse funcional de recursos, desviou-os deliberadamente para atender interesse privado de outra pessoa. Não os tomou para si.|A posse já existia e a mudança de destino beneficiou terceiro, o que satisfaz a hipótese de desvio narrada.
62 Um servidor não possuía o bem. A prova demonstra que o subtraiu em proveito próprio, valendo-se da facilidade proporcionada pela função.|A ausência de posse anterior, aliada à facilidade funcional, distingue a forma do § 1º das figuras do caput.
73 Perícia afastou o dolo de uma funcionária e comprovou que a negligência dela concorreu para o peculato doloso de colega. Classifique a conduta da funcionária.|O fato doloso é do colega. A pergunta trata da contribuição culposa para esse crime.

TJSP25|B|Como o CPC classifica o ato?|Pergunte se existe decisão, quem a profere e qual efeito processual ela tem.
Sentença|Ressalvados os procedimentos especiais, é o ato do art. 203, § 1º, que encerra a fase cognitiva nas hipóteses legais ou extingue a execução.|O juiz resolve integralmente os pedidos e encerra a fase de conhecimento.
Decisão interlocutória|Tem conteúdo decisório sem atender à definição de sentença do art. 203, § 1º.|O juiz resolve questão controvertida de produção de prova e a instrução prossegue.
Despacho|O juiz impulsiona o processo sem decidir questão litigiosa, na hipótese residual do art. 203, § 3º.|O juiz determina mero andamento sem resolver controvérsia.
Ato ordinatório|O servidor cumpre expediente de ofício, sujeito a revisão pelo juiz quando necessária.|A simples abertura de vista obrigatória é exemplo do art. 203, § 4º.
Acórdão|O art. 204 caracteriza o julgamento colegiado de tribunal.|Uma câmara aprecia apelação por votação, confirmando a decisão recorrida.
13 A servidora junta um documento aos autos de ofício. Não há julgamento nem determinação judicial prévia para a juntada.|A juntada é exemplo legal de expediente que independe de despacho e admite revisão.
42 O juiz assina pronunciamento destinado somente a impulsionar o processo, sem decidir controvérsia nem encerrar fase. Considere o pronunciamento do juiz, não o ato do cartório.|O emissor é o juiz, mas o ato não tem conteúdo decisório. Incide a categoria residual do § 3º.
51 Em procedimento comum, a juíza resolve disputa incidental sobre a distribuição do ônus da prova. Nenhum pedido foi encerrado e o feito prosseguirá.|A distribuição controvertida foi decidida. A continuidade da fase e a ausência de extinção afastam sentença.
60 Após verificar a satisfação integral da obrigação, o juiz declara extinta a execução por pronunciamento próprio. Não há recurso em julgamento.|A extinção da execução está na definição de sentença. A referência exclusiva à fase de conhecimento seria incompleta.

TJDFT22|A|Qual aspecto da Lei 9.784/1999 é decisivo para resolver a dúvida apresentada?|Veja se a questão envolve objeto, instrumento, publicidade, autoria ou retirada do ato.
Limite material à delegação|O art. 13 exclui atos normativos, decisões de recursos administrativos e competência exclusiva.|Uma diretoria não pode delegar a edição de ato normativo.
Publicidade oficial|Tanto a delegação quanto sua revogação devem ser publicadas no meio oficial, segundo o art. 14.|Um simples recado de corredor não atende à exigência de divulgação.
Conteúdo do instrumento|O art. 14, § 1º, exige delimitar matérias, poderes, limites, duração, objetivos e recurso cabível.|Um instrumento precisa identificar os poderes transferidos para exercício.
Autoria da decisão delegada|O art. 14, § 3º, atribui a edição da decisão ao delegado e exige mencionar a qualidade em que atua.|Quem recebeu a delegação decide e registra essa condição no ato.
Revogabilidade da delegação|A autoridade delegante pode revogar o ato a qualquer tempo, conforme art. 14, § 2º.|Um prazo de dois anos não impede a retirada anterior da delegação.
42 A minuta para delegar atividade rotineira já explicita os poderes, mas omite a duração e o recurso cabível. Pergunta-se pelo defeito da própria minuta.|Duração e recurso pertencem às especificações legais do instrumento.
53 Um chefe decidiu por delegação válida e indicou essa circunstância. O interessado sustenta que a decisão deve ser considerada editada pelo superior que delegou.|O responsável pela edição é o delegado, mesmo que a competência tenha origem no superior.
31 Um órgão revogou uma delegação e avisou apenas os titulares por mensagem privada. A dúvida diz respeito à suficiência da divulgação.|O meio privado não substitui a publicação oficial da revogação.
64 Faltam seis meses para o fim de uma delegação. O delegante deseja retirá-la agora e pergunta se o prazo impede esse ato. A publicação será providenciada.|A duração fixada não afasta a faculdade de revogar a delegação a qualquer tempo.

TJDFT22|B|Identifique a consequência ou classificação mais diretamente ligada ao fato destacado, na Lei 9.784/1999.|Compare o vínculo objetivo do art. 18 com as relações pessoais do art. 20.
Impedimento|Situações do art. 18 exigem comunicação e abstenção, como ter participado como perito.|A autoridade mantém litígio administrativo com o interessado.
Suspeição que pode ser arguida|Amizade íntima ou inimizade notória nos limites do art. 20 permitem arguição.|Um interessado demonstra inimizade notória com a autoridade.
Omissão que constitui falta grave|O art. 19 qualifica o silêncio sobre impedimento como falta grave para fins disciplinares.|O servidor que deveria comunicar o próprio impedimento permanece deliberadamente em silêncio.
Ausência de causa automática nos fatos dados|Contato profissional superficial sem outro vínculo não demonstra por si impedimento ou suspeição.|Cumprimentar um conhecido em evento público, isoladamente, não prova amizade íntima.
Recurso sem efeito suspensivo|O art. 21 cuida do indeferimento da alegação de suspeição.|A parte quer recorrer da rejeição da suspeição sem paralisar automaticamente a tramitação.
50 A autoridade litiga judicialmente com o cônjuge da pessoa interessada. Classifique o vínculo da autoridade, mesmo sem prova de animosidade.|O art. 18, III, alcança litígio com cônjuge de interessado. O fundamento é objetivo.
63 A única informação é que dois servidores estiveram no mesmo curso aberto anos atrás. Não há interesse no resultado, litígio ou relação pessoal demonstrada.|O simples compartilhamento de uma atividade coletiva não comprova nenhuma das causas legais.
42 Constatado o impedimento, o responsável nada comunicou à chefia. Classifique especificamente a omissão, sob o ângulo disciplinar.|A comunicação é um dever. A sanção concreta depende do procedimento próprio, mas a lei qualifica a omissão.
71 A responsável pela instrução tem amizade íntima comprovada com a mãe do interessado. Não há interesse próprio, atuação anterior ou litígio. Classifique esse vínculo.|O art. 20 também alcança familiares até o terceiro grau. A mãe é parente de primeiro grau.

TRF324|A|Que regra do CPC resolve a questão temporal, na ausência de norma especial?|Identifique a data jurídica de início antes de aplicar a contagem.
Dia útil de publicação|No diário eletrônico, a publicação ocorre no primeiro dia útil após a disponibilização, pelo art. 224, § 2º.|Disponível na sexta útil, publicado na segunda útil seguinte.
Início da contagem após a publicação|A contagem começa no primeiro dia útil posterior ao da publicação, na hipótese do art. 224, § 3º.|Publicação na terça útil, primeiro dia contado na quarta útil.
Suspensão legal do curso do prazo|O art. 220 preserva o saldo do prazo durante o período de 20 de dezembro até 20 de janeiro, incluídos ambos.|Um dia ainda pendente antes da suspensão continuará pendente ao fim dela.
Feriado forense|O art. 216 equipara a feriados os sábados, domingos e dias em que não haja expediente forense.|Se o foro não funciona em determinada data, ela fica fora da contagem comum em dias.
Prorrogação do vencimento|O art. 224, § 1º, prevê deslocamento ao primeiro dia útil seguinte em hipóteses como encerramento antecipado do expediente no dia final.|Um prazo que vence no dia de fechamento antecipado do fórum pode avançar para o próximo dia útil.
34 No último dia de um prazo, o expediente forense terminou oficialmente antes do horário normal. Deseja-se identificar a regra incidente sobre o próprio dia final.|Houve expediente parcial, não ausência total. A questão é o deslocamento do vencimento.
42 O prazo civil já consumiu sete dos dez dias em 19 de dezembro. A parte quer saber por que não deverá contar outros dez após o intervalo de fim de ano.|O curso fica suspenso e os sete dias decorridos são preservados. Sobram três.
50 Um ato ficou disponível no diário eletrônico na véspera de um feriado seguido por sábado e domingo. A questão pede a data em que se reputa publicado, antes de contar qualquer dia de prazo.|O evento procurado é a publicação. Na hipótese, ocorre na segunda-feira seguinte se útil.
63 Numa quarta-feira intermediária do prazo, o foro ficou todo o dia sem expediente. A interrupção não coincide com o período anual do art. 220. Qualificação desse dia para a contagem processual.|A ausência integral de expediente enquadra a data no art. 216, embora seja um dia de semana.

TRF324|B|Qual hipótese legal específica sustenta a tutela da evidência ou a via alternativa nas condições descritas?|Para evidência, confronte cada requisito do art. 311. Para urgência, examine o risco e a probabilidade juntos.
Abuso da defesa ou intuito protelatório|O art. 311, I, cuida da conduta abusiva ou inequivocamente protelatória. Não integra a autorização liminar do parágrafo único.|Após a defesa, a conduta do réu revela intuito apenas de atrasar o feito.
Prova documental e precedente qualificado|O inciso II conjuga prova dos fatos apenas documental e tese firmada em casos repetitivos ou súmula vinculante.|Documentos bastam para os fatos e existe súmula vinculante aplicável.
Depósito documentado|O inciso III exige pedido reipersecutório fundado em prova documental adequada do contrato de depósito.|Pretende-se recuperar o próprio objeto guardado pelo depositário.
Documentos suficientes sem dúvida razoável|No inciso IV, a prova documental da inicial é suficiente e o réu não apresenta prova capaz de gerar dúvida razoável.|O réu apresenta mera negativa, sem prova que abale os documentos aptos da inicial.
Tutela de urgência|O art. 300 combina probabilidade do direito com perigo de dano ou risco ao resultado útil do processo.|A demora ameaça inutilizar o processo, e há elementos que tornam provável o direito.
32 O depositante busca obter de volta a escultura individualizada que entregara ao depositário. Apresenta prova documental adequada do contrato. Pretende a ordem liminar de entrega do objeto custodiado.|O pedido recai sobre o bem depositado e conta com o suporte documental específico do inciso III.
44 Prova preliminar indica a probabilidade do direito e risco imediato ao resultado útil do processo. O caso não satisfaz qualquer inciso do art. 311.|A conjugação de risco e probabilidade aponta ao art. 300.
53 A inicial traz prova documental suficiente dos fatos constitutivos. Após contestar, o réu não produz prova que suscite dúvida razoável. Não há precedente qualificado, abuso ou depósito.|Já houve oportunidade de oposição e o conjunto documental não foi abalado. É a hipótese do inciso IV.
61 Antes da defesa, os fatos necessários estão provados apenas por documentos. Há súmula vinculante diretamente aplicável e nenhum perigo de dano. A parte pede análise liminar.|A combinação do inciso II independe de perigo e admite análise liminar pelo parágrafo único.

TST17|A|Qual elemento trabalhista está no centro do fato em discussão, segundo os arts. 2º e 3º da CLT?|Separe as pistas relativas ao prestador das que dizem respeito à atividade empresarial. Nenhuma pista isolada comprova todo o vínculo.
Pessoa física|A figura de empregado pressupõe pessoa natural. A existência de uma sociedade contratada exige examinar quem de fato presta o serviço.|Uma pessoa jurídica, como tal, não pode ocupar o lugar do empregado.
Pessoalidade|O trabalho contratado liga-se à pessoa do trabalhador, sem substituição livre por alguém de sua escolha.|Um aprendiz não pode mandar qualquer conhecido fazer sua atividade em seu lugar.
Onerosidade|O serviço tem como contraprestação uma remuneração devida.|O pagamento mensal ajustado pelo trabalho revela a dimensão econômica da prestação.
Não eventualidade|A prestação se insere com regularidade na atividade do tomador, sem exigir em abstrato trabalho diário.|Um calendário recorrente de tarefas essenciais pode indicar inserção regular.
Subordinação jurídica|O serviço é desenvolvido sob direção e dependência jurídica no trabalho.|A empresa define ordens de execução e fiscaliza seu cumprimento.
21 Uma revisora não pode enviar outra pessoa para realizar a atividade contratada no seu lugar. O que indica essa impossibilidade de substituição livre?|A prestação está ligada à própria revisora.
33 O trabalhador comparece em dois dias fixos toda semana durante anos. Discute-se o argumento de que apenas o comparecimento diário indicaria regularidade.|O exame recai na inserção estável. A prestação em certos dias da semana pode ser regular.
44 O supervisor exerce poder de direção, distribui ordens sobre como executar o serviço e controla seu cumprimento. Que traço é evidenciado pelas ordens?|A dependência jurídica se revela no exercício do poder diretivo do tomador.
52 Um contrato prevê contraprestação salarial exigível pelo trabalho prestado, mas as parcelas estão em atraso. Identifique a dimensão destacada pelo ajuste de salário.|A dívida salarial evidencia trabalho remunerado. O inadimplemento não torna voluntária a prestação.

TST17|B|Qual regra geral da CLT se aplica diretamente à dúvida indicada, sem categoria especial ou ajuste mais favorável?|Observe se o enunciado trata de jornada normal, variações de ponto, remuneração, compensação ou descanso.
Limite da duração normal diária|O art. 58 fixa em regra oito horas de trabalho normal por dia, se outro limite não for expressamente fixado.|Em dia de nove horas efetivas, uma ultrapassa o limite comum de oito.
Tolerância de registro de ponto|O art. 58, § 1º, trata de variações de até cinco minutos no registro, observado o total máximo diário de dez minutos.|Uma variação de três minutos em cada registro de entrada e saída respeita ambos os limites.
Adicional mínimo de hora extra|O art. 59, § 1º, exige acréscimo de pelo menos metade do valor da hora normal.|Se a hora vale R$ 12, só o adicional mínimo vale R$ 6.
Descanso entre jornadas|O art. 66 prevê no mínimo onze horas consecutivas entre o fim de uma jornada e o início da seguinte.|Do fim às 18h até o retorno às 5h seguintes há onze horas.
Compensação dentro do mesmo mês|O art. 59, § 6º, admite acordo individual tácito ou escrito para compensação no mesmo mês.|Uma hora a mais na segunda pode ser compensada na sexta do mesmo mês, atendidos os limites legais.
31 O registro de entrada adiantou quatro minutos e o de saída atrasou cinco no mesmo dia. Pergunta-se pelo enquadramento das duas variações no relógio.|Cada variação está dentro de cinco minutos e o total de nove não excede dez.
43 Uma indústria quer fracionar em dois blocos o tempo de onze horas que separa um expediente de outro. Que regra exige continuidade nesse intervalo?|O art. 66 exige horas consecutivas. Não se trata de pausa para alimentação.
54 A empresa e o empregado ajustam verbalmente a reposição do horário ainda no próprio mês. A dúvida é a exigência de forma escrita sob o art. 59, § 6º.|Para esse horizonte, a CLT permite até acordo tácito, sem impor forma escrita.
62 Em dia com uma hora suplementar devida, o empregador pretende pagar apenas 130% da hora comum. A controvérsia é o piso da remuneração extraordinária.|O total proposto contém acréscimo de 30%, inferior ao mínimo legal de 50%.

TRT225|A|Qual disciplina temporal da CLT é diretamente aplicável?|Diferencie a contagem ordinária de uma modificação judicial ou da pausa anual.
Exclusão do dia do começo|O art. 775 exclui o dia juridicamente identificado como começo e inclui o do vencimento.|Começo na segunda útil, primeiro dia contado na terça útil.
Contagem em dias úteis|A contagem de prazos processuais em dias do título pertinente da CLT ignora os dias não úteis.|Um sábado sem expediente entre dois dias úteis não consome um dia do prazo comum.
Prorrogação por força maior|O art. 775, § 1º, II, contempla a força maior devidamente comprovada, pelo tempo estritamente necessário.|Interdição extraordinária comprovada pode justificar pedido de prorrogação.
Suspensão anual do prazo|O art. 775-A preserva o tempo já corrido e suspende o saldo de 20 de dezembro a 20 de janeiro, inclusive.|Um prazo que entra na suspensão com três dias restantes conserva o saldo.
Vedação de audiências durante a suspensão anual|O art. 775-A, § 2º, veda audiências e sessões de julgamento durante a suspensão.|Uma sessão ordinária de julgamento não pode ser marcada para 8 de janeiro.
20 Numa sexta-feira útil, a intimação definiu aquele dia como o do começo do prazo ordinário. A parte pergunta por que não deve contar a própria sexta.|A questão é a posição inicial do dia, que fica excluído mesmo quando há expediente normal.
32 Enchente imprevisível impediu o acesso da parte por período delimitado, com força maior comprovada. Pergunta-se pela possibilidade de dilatar o prazo pelo tempo indispensável.|Há previsão específica de prorrogação em caso de força maior comprovada.
44 Um colegiado pretende realizar sessão ordinária de julgamento em 20 de janeiro, por se tratar de segunda útil no calendário geral. A questão é se pode realizar essa sessão.|O dia 20 de janeiro ainda está incluído na pausa e a proibição alcança sessões de julgamento.
53 Um servidor sustenta que, por exercer suas atribuições em 27 de dezembro, faz o prazo processual da parte voltar a correr naquele dia. O que impede essa conclusão?|O exercício das atribuições previsto no § 1º não afasta a suspensão do prazo da parte.

TRT225|B|Na audiência inicial de reclamação individual, qual consequência ou faculdade da CLT resolve o fato destacado?|Analise separadamente a representação das partes, a revelia e os efeitos sobre as alegações de fato.
Representação excepcional do empregado|O art. 843, § 2º, prevê outro empregado da mesma profissão ou o sindicato em doença ou motivo poderoso comprovado.|A doença demonstrada que impede comparecimento pode justificar a representação sindical.
Declarações do preposto vinculam o proponente|O art. 843, § 1º, exige conhecimento dos fatos e atribui efeito vinculante às declarações do preposto.|O preposto pode admitir fato que comprometa o empregador que representa.
Revelia do reclamado|A ausência do réu conduz, em regra, à revelia no art. 844. Os efeitos materiais precisam ser examinados à parte.|Se a empresa não comparece nem se faz representar, pode haver revelia.
Pluralidade de reclamados com contestação|O art. 844, § 4º, I, excepciona o efeito sobre os fatos em situação de defesa por um dos reclamados.|Uma defesa de fatos comuns por um corréu impede a presunção automática desses fatos.
Alegação em contradição com a prova|O art. 844, § 4º, IV, impede o efeito material quando as alegações são inverossímeis ou contradizem prova dos autos.|Documento idôneo nos autos pode contrariar a data afirmada na inicial.
31 O empregador regularmente representado pretende afastar as declarações do preposto, embora ele conheça os fatos, alegando que o que o representante diz nunca vincula a empresa.|É exatamente o vínculo das declarações com quem indicou o preposto que o § 1º estabelece.
40 Por doença comprovada, a reclamante não pode comparecer pessoalmente. O sindicato da categoria se dispõe a representá-la. Pergunta-se por essa possibilidade legal.|A hipótese específica de doença comprovada permite examinar a substituição na forma prevista no § 2º.
54 Há uma única empresa revel. A data de admissão alegada na inicial contradiz prova documental inequívoca dos autos. A pergunta recai sobre a exceção que impede a presunção quanto à data.|A contradição documental é expressamente contemplada pelo inciso IV.
63 Uma das duas reclamadas falta e a outra contesta os fatos integralmente comuns às duas. Em relação a esses fatos, qual exceção legal à presunção produzida pela revelia é pertinente?|O fato determinante é a defesa dos pontos comuns pela outra demandada, nos termos do inciso I.`)
const verdicts=blocks(`CPNUJE24
A31|Para presidir o TSE basta integrar a corte como ministro do STJ, se houver maioria na eleição interna.|O art. 119, parágrafo único, reserva a presidência a integrante oriundo do STF. O corregedor eleitoral vem do STJ.|Eleição interna não elimina o requisito de origem de quem disputa a presidência.|Um integrante do STJ pode concorrer à corregedoria eleitoral, cargo com requisito diferente.
A50|No TRE, a eleição de presidente e vice-presidente recai sobre desembargadores integrantes do tribunal eleitoral.|O art. 120, § 2º, vincula os dois cargos de direção aos desembargadores.|Negar a restrição estenderia indevidamente a eleição aos demais grupos da corte.|O advogado nomeado para o TRE participa do colegiado, mas essa origem não o habilita à presidência.
A61|A lista de advogados para as duas vagas da advocacia em um TRE é indicada diretamente pela seção estadual da OAB, segundo a Constituição.|A indicação constitucional é do Tribunal de Justiça. O presidente da República nomeia dois dentre os seis advogados indicados.|Confundir representação profissional com poder constitucional de indicação troca a autoridade prevista no art. 120.|No TSE, em contraste, a indicação dos seis advogados cabe ao STF.
A70|Na ausência de TRF com sede na capital estadual, a composição do TRE admite juiz federal escolhido pelo respectivo Tribunal Regional Federal.|O art. 120, § 1º, II, prevê juiz federal nessa situação e conserva a escolha pelo TRF.|A ausência de sede na capital muda a categoria do escolhido, sem transferir a escolha ao TJ.|Havendo TRF sediado ali, a representação prevista nesse inciso recai em juiz do próprio TRF.
B20|Na leitura do art. 35 do Código Eleitoral, dividir uma zona em seções integra as competências do juiz eleitoral.|O inciso X liga o juiz à divisão territorial interna da zona em seções.|A apuração pela junta não lhe transfere a divisão da zona descrita no inciso X.|Quando se discute o fracionamento da zona para a votação, identifique o juiz antes de recorrer às regras da apuração.
B41|Como a junta participa da apuração, o Código Eleitoral lhe atribui, em lugar do juiz, a instrução dos membros das mesas receptoras sobre suas funções.|O art. 35, XV, dá ao juiz a tarefa de instruir os membros das mesas.|A afirmação mistura a fase de apuração com a preparação dos responsáveis por receber votos.|A competência da junta para examinar incidentes de apuração não a torna responsável pela orientação da mesa.
B51|Segundo o art. 35, II, a existência de crime eleitoral afasta, em qualquer caso, a competência originária dos tribunais eleitorais superiores ao juízo da zona.|O inciso ressalva a competência originária do TSE e dos TREs. A natureza eleitoral, sozinha, não fixa a instância.|A expressão em qualquer caso elimina justamente a ressalva que limita a atuação do juiz.|Ao identificar causa penal eleitoral, confira primeiro se existe hipótese de competência originária de tribunal.
B40|Providenciar a solução das ocorrências verificadas nas mesas receptoras integra o elenco de atribuições legais do juiz eleitoral.|O inciso XVI do art. 35 contempla a resposta a ocorrências na mesa receptora.|Negar a atribuição confundiria o recebimento de votos com a atuação posterior das juntas na apuração.|Um problema de funcionamento da mesa durante a recepção dos eleitores pertence a uma fase diferente da contagem.

STJ24
A21|Se um ato federal é válido e permanece conveniente, a autoridade está obrigada a anulá-lo só porque outra decisão também teria sido possível.|No art. 53, anular pressupõe vício de legalidade. A mera existência de alternativa lícita não cria esse vício.|A afirmação converte margem de escolha em defeito obrigatório sem indicar ilegalidade.|Uma autoridade que podia escolher entre dois horários lícitos não praticou ilegalidade só por preferir o primeiro.
A30|A revogação administrativa por conveniência deve respeitar os direitos adquiridos, conforme a Lei 9.784/1999.|O art. 53 reconhece a revogação e preserva direitos adquiridos.|Negar esse limite tornaria a avaliação de conveniência uma autorização sem ressalvas, em desacordo com o dispositivo.|Ao mudar a organização futura de um serviço, a administração ainda deve identificar direitos já incorporados.
A61|A comprovação de má-fé do beneficiário é irrelevante para a incidência da decadência de cinco anos prevista no art. 54 da Lei 9.784/1999.|A má-fé comprovada é ressalva expressa à regra quinquenal de anulação dos atos favoráveis.|Afirmar irrelevância aplicaria a mesma conclusão a duas hipóteses que a lei distingue.|Num benefício concedido há seis anos, verifique a existência de má-fé comprovada antes de usar o prazo do art. 54.
A70|Mesmo sem prejuízo a terceiro, a convalidação do art. 55 não se justifica quando a decisão evidencia lesão ao interesse público.|A convalidação requer defeito sanável e ausência de lesão ao interesse público e de prejuízo a terceiros.|A ausência de dano particular não supre o requisito relativo ao interesse público.|A correção de um vício formal precisa proteger tanto terceiros quanto o interesse coletivo.
B30|A Lei 8.112/1990 admite a posse por procuração específica.|O art. 13, § 3º, admite essa representação para o ato de posse.|Exigir presença física em toda situação apagaria uma autorização legal expressa.|A autorização específica para assinar o termo não significa que um procurador possa assumir o trabalho diário.
B41|Os trinta dias para a posse de pessoa nomeada contam, em regra, do primeiro dia de exercício efetivo.|A regra do art. 13, § 1º, usa a publicação do ato de provimento. Exercício é etapa posterior à posse.|A ordem proposta colocaria a execução das atribuições antes do próprio termo de posse.|Para pessoa sem impedimentos legais, identifique a publicação da nomeação antes de examinar o prazo da assinatura.
B51|O nomeado que deixa transcorrer integralmente o prazo de posse, sem impedimento legal, sofre demissão disciplinar automática pelo simples decurso do tempo.|O art. 13, § 6º, prevê tornar sem efeito o ato de provimento. Não se trata de demissão disciplinar.|A falta de posse impede a investidura. Demitir pressupõe outra situação jurídica.|A nomeação publicada sem posse tempestiva perde efeito. Quem tomou posse e deixou de entrar em exercício tem disciplina diferente.
B60|Na posse federal, além da declaração patrimonial, exige-se declaração sobre exercer ou não outro cargo, emprego ou função pública.|O art. 13, § 5º, contempla os dois conjuntos de declarações.|Limitar os documentos à declaração de bens deixaria de fora a informação sobre outras atividades públicas.|Alguém sem outro vínculo também informa essa circunstância ao tomar posse.

STF13
A20|A existência de membros do Conselho Nacional de Justiça oriundos da advocacia é compatível com a Constituição.|O art. 103-B, XII, prevê dois advogados indicados pelo Conselho Federal da OAB.|A composição não é reservada a magistrados. Há participação de outras carreiras e de cidadãos.|Um advogado indicado pelo Conselho Federal integra categoria diversa dos magistrados federais.
A31|O mandato constitucional dos integrantes do CNJ é de quatro anos, vedada qualquer recondução.|O art. 103-B fixa dois anos e admite uma recondução.|Somar o mandato a uma recondução possível não transforma ambos em um único mandato originário.|Um conselheiro pode terminar o biênio sem ser reconduzido. A continuidade não é automática.
A50|O CNJ pode examinar a legalidade de atos administrativos de órgãos do Poder Judiciário mesmo de ofício, na esfera de suas atribuições.|O art. 103-B, § 4º, II, prevê atuação de ofício ou mediante provocação no controle administrativo.|Exigir sempre pedido externo excluiria a iniciativa própria autorizada pela Constituição.|A revisão de ato de gestão de um tribunal difere do julgamento de recurso contra sentença.
A61|Os dois cidadãos previstos no art. 103-B, XIII, são indicados ambos pelo Senado Federal.|Um é indicado pela Câmara e o outro pelo Senado. As duas Casas participam por indicações distintas.|Confundir a atuação do Senado na aprovação de nomeações com a indicação das duas vagas troca procedimentos.|Uma vaga de cidadão é indicada pela Câmara mesmo havendo participação do Senado em outra etapa.
B21|A Constituição prevê cobrança obrigatória de custas para impetrar habeas data em busca de informações pessoais.|O art. 5º, LXXVII, estipula a gratuidade das ações de habeas data e habeas corpus.|A exigência universal de custas contradiz a gratuidade específica dessas ações.|A gratuidade constitucional do habeas data não implica gratuidade de todo processo de conhecimento.
B40|Na hipótese do art. 5º, LXXII, a retificação de dados pessoais pode ser objeto de habeas data quando não se prefira fazê-la por processo sigiloso, judicial ou administrativo.|A alínea b prevê retificação, além da finalidade de conhecer informações da alínea a.|Restringir o remédio à consulta excluiria a hipótese constitucional de correção dos dados.|Diante de recusa cabível, distinguir o pedido de acesso do pedido de corrigir um dado próprio inexato.
B51|O mandado de segurança coletivo pode ser impetrado por qualquer partido político, mesmo sem representação no Congresso Nacional, com base no art. 5º, LXX, a.|A alínea a exige representação no Congresso Nacional para o partido político.|A mera existência da agremiação não satisfaz a condição adicional do dispositivo.|Um partido com representação só em câmaras municipais não cumpre esse requisito federal.
B70|O mandado de segurança individual pode alcançar ilegalidade de agente de pessoa jurídica no exercício de atribuições do poder público, observados os demais requisitos constitucionais.|O art. 5º, LXIX, considera a função exercida e admite a hipótese descrita para defesa de direito líquido e certo não protegido pelos dois habeas.|Excluir todos os agentes de pessoas jurídicas ignoraria o exercício de função pública previsto no dispositivo.|Diante de atribuição pública delegada, diferencie o ato funcional de uma relação privada comum antes de analisar o remédio.`)
function caseOf(e,record,ix,n){
 const [[topic,instruction,tip],...body]=record
 const [line,reason]=body[ix+5]
 const level=Number(line[0]),key=Number(line[1])
 const legal=topic.length===1
 const section=legal?topic:'P'
 const unit=legal?e.units[section==='A'?0:1]:null
 const given=line.slice(3),choices=body.slice(0,5)
 const [label,rule,example]=choices[key]
 const base={id:e.id+'.'+(legal?'J':'P')+'.v1.Q'+(n+1),section,level,tip,example,rule,
  family:legal?e.id+'.J.'+instruction:'LP.'+(n+1),reason,subject:legal?'Direito':subject,topic:unit?.topic||topic}
 const i=cohort.indexOf(e.id)
 const prompt=given+' '+instruction
 if(e.items[0].options.length===2){
   const index=(5*n+3*i)%7
   const proposed=index<3?key:(key+index-2)%5
   const correct=key===proposed
   const [proposal,definition,other]=choices[proposed]
   const contrast=correct?'A alternativa de negar a análise conflita com a pista do trecho. '+reason:
     'O critério proposto tem outro uso. '+definition+' Exemplo — '+other
   return {...base,prompt:prompt+' Julgue a resposta proposta “'+proposal+'”.',answer:correct?0:1,
     options:[['Certo',correct?reason+' '+rule:contrast],['Errado',correct?contrast:'A leitura adequada é “'+label+'”. '+reason]]}
 }
 // A posição é imutável na revisão 1. As opções ficam sempre unidas à explicação e ao exemplo.
 const order=[0,1,2,3,4]
 let seed=(i+27)*103+(n+3)*59
 for(let k=4;k>0;k--){
  seed=(seed*48271)%2147483647
  const j=seed%(k+1)
  ;[order[j],order[k]]=[order[k],order[j]]
 }
 const options=order.map(j=>{
  const [option,criterion,other]=choices[j]
  return [option,criterion+' Exemplo — '+other]
 })
 return {...base,prompt,answer:order.indexOf(key),options}
}
function legalCases(e){
 const results=[]
 for(const [[id,section,instruction,tip],...body] of law){
   if(id!==e.id)continue
   for(let j=5;j<body.length;j++){
    results.push(caseOf(e,[[section,instruction,tip],...body],j-5,results.length))
   }
 }
 for(const [[id],...body] of verdicts){
   if(id!==e.id)continue
   for(const [meta,prompt,reason,contrast,example] of body){
    const section=meta[0],answer=Number(meta[2]),unit=e.units[section==='A'?0:1]
    results.push({id:id+'.J.v1.Q'+(results.length+1),section,subject:'Direito',topic:unit.topic,
     level:Number(meta[1]),prompt,answer,reason,example,tip:unit.trap,
     options:[['Certo',answer===0?reason:contrast],['Errado',answer===1?reason:contrast]]})
   }
 }
 return results
}
export function expandCourts(extraCourts=()=>[]){
 for(const e of tribunalEditions){
   const i=cohort.indexOf(e.id)
   const old=e.items.map(q=>({...q,subject:'Direito',topic:e.units[q.section==='A'?0:1].topic}))
   const cases=language.map((record,n)=>caseOf(e,record,i,n))
   e.bank=[...old,...legalCases(e),...cases,...extraCourts(e.id)]
   e.languageSource=pages[i]
   e.byId=new Map(e.bank.map(q=>[q.id,q]))
   if(e.byId.size!==e.bank.length)throw Error('Questão duplicada em '+e.id)
 }
 return tribunalEditions
}
expandCourts()
const normal=value=>String(value).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()
const facets={branch:'Ramo',school:'Escolaridade',board:'Banca',year:'Ano',region:'Região',role:'Cargo'}
export function matchCourts(filters={}){
 const terms=normal(filters.query||'').split(/\s+/).filter(Boolean)
 return tribunalEditions.filter(e=>{
  if(!Object.keys(facets).every(key=>!filters[key]||String(e[key])===String(filters[key])))return false
  const haystack=normal([e.id,e.court,e.name,e.branch,e.role,e.school,e.region,e.board,e.year,e.program,
    ...e.units.flatMap(u=>[u.topic,u.name,u.source,u.rule])].join(' '))
  return terms.every(t=>haystack.includes(t))
 })
}
const byEdition=id=>tribunalEditions.find(e=>e.id===id)
const legacyIds=e=>e.items.map(q=>q.id)
const orderedIds=(e,s)=>s.ids||legacyIds(e)
const modeOf=s=>s.mode||'training'
const ended=(e,s)=>s&&s.pos===orderedIds(e,s).length
const normalizedChoices=s=>s.answers.map(x=>x===-1?null:x)
const labelMode=s=>s.mode==='mock'?'Simulado parcial':'Treino comentado'
const statute=e=>e.court==='TJDFT'?'Lei 9.784/1999':e.court==='TST'||e.court==='TRT2'?'CLT':e.court==='STF'?'Constituição Federal':''
const isMatch=(old,e,s)=>old?.edition===e.id&&old.started===(s.started||0)&&old.finished===(s.finished||0)
 &&String(old.ids)===String(orderedIds(e,s))&&String(old.answers)===String(normalizedChoices(s))

function validate(state){
 const requireValid=ok=>{if(!ok)throw Error('Treino de tribunal incompatível com esta edição.')}
 const object=x=>x&&typeof x==='object'&&Object.getPrototypeOf(x)===Object.prototype
 const exact=(x,list)=>object(x)&&Object.keys(x).sort().join(' ')===list
 const clock=v=>Number.isSafeInteger(v)&&v>=0&&v<=8640000000000000
 const checkLength=(e,ids)=>requireValid(e&&Array.isArray(ids)&&ids.length&&ids.length<=e.bank.length&&
    new Set(ids).size===ids.length&&ids.every(id=>e.byId.has(id)))
 const allowed=(e,id,v)=>Number.isInteger(v)&&v>=0&&v<e.byId.get(id).options.length
 const validateCommon=s=>{
   requireValid(['mock','training'].includes(s.mode)&&clock(s.started)&&clock(s.finished)&&(!s.finished||s.started<=s.finished))
   requireValid(Array.isArray(s.marked)&&new Set(s.marked).size===s.marked.length&&s.marked.every(id=>s.ids.includes(id)))
 }
 const history=Object.hasOwn(state,'courtHistory')?state.courtHistory:[]
 requireValid(Array.isArray(history))
 for(const h of history){
  requireValid(exact(h,'answers edition finished ids marked mode started'))
  const e=byEdition(h.edition)
  checkLength(e,h.ids)
  validateCommon(h)
  requireValid((h.finished>0||h.started===0)&&Array.isArray(h.answers)&&h.answers.length===h.ids.length&&
    h.answers.every((a,i)=>a===null||allowed(e,h.ids[i],a)))
 }
 if(!Object.hasOwn(state,'courtTraining'))return
 const saved=state.courtTraining
 requireValid(object(saved)&&Object.keys(saved).length<=tribunalEditions.length)
 for(const [id,s] of Object.entries(saved)){
   const e=byEdition(id)
   requireValid(e&&object(s))
   const {version,pos,choice,answers}=s
   if(version===1)requireValid(exact(s,'answers choice pos version'))
   else{
    requireValid(version===2&&exact(s,'answers choice finished ids marked mode pos started version'))
    checkLength(e,s.ids)
    validateCommon(s)
    requireValid(s.started>0&&!!s.finished===ended(e,s))
   }
   const ids=orderedIds(e,s),n=ids.length
   requireValid(Number.isInteger(pos)&&pos>=0&&pos<=n&&Array.isArray(answers))
   if(s.mode==='mock'){
    requireValid(answers.length===n&&choice===null&&answers.every((a,i)=>a===null||allowed(e,ids[i],a)))
   }else{
    requireValid(answers.length<=n&&(answers.length===pos||answers.length===pos+1))
    requireValid(answers.every((a,i)=>a===-1||allowed(e,ids[i],a)))
    requireValid(answers.length>pos?choice===answers[pos]:choice===null||(pos<n&&allowed(e,ids[pos],choice)))
   }
   if(s.finished)requireValid(history.some(h=>isMatch(h,e,s)))
 }
}

// Uma sessão de 0.9 pode estar encerrada sem constar no histórico novo. Nesse caso,
// preservamos a tentativa sem atribuir uma data a um evento antigo.
function archive(state,e,s,finishTime=0){
 const history=state.courtHistory??=[]
 if(s.version===2)s.finished=Math.max(s.started,finishTime)
 history.push({edition:e.id,ids:orderedIds(e,s).slice(),answers:normalizedChoices(s),
    started:s.started||0,finished:s.finished||finishTime,mode:modeOf(s),marked:[...(s.marked||[])]})
}
export function courtSelection(e,history,{kind='',level='',seen='fresh',size=10}={}){
 const last=new Map(),marked=new Set()
 for(const h of history)if(h.edition===e.id){
   h.ids.forEach((id,i)=>last.set(id,h.answers[i]))
   h.marked.forEach(id=>marked.add(id))
 }
 const candidates=e.bank.filter(q=>{
   if(kind&&q.subject!==kind||level&&String(q.level)!==level)return false
   if(seen==='fresh')return !last.has(q.id)
   if(seen==='wrong')return last.has(q.id)&&last.get(q.id)!==null&&last.get(q.id)!==q.answer
   if(seen==='blank')return last.get(q.id)===null
   if(seen==='marked')return marked.has(q.id)
   return seen==='all'
 })
 // Alternar assuntos evita gastar todo um bloco logo nas primeiras séries curtas.
 const groups=new Map()
 for(const q of candidates){
  if(!groups.has(q.subject))groups.set(q.subject,[])
  groups.get(q.subject).push(q.id)
 }
 const ids=[]
 while(ids.length<Math.min(candidates.length,size)){
   for(const group of groups.values())if(group.length&&ids.length<size)ids.push(group.shift())
 }
 return {ids,total:candidates.length,repeats:ids.filter(x=>last.has(x)).length}
}
// Atividades abertas de leitura. Os dados históricos são os da ficha local.
// A resposta a este exercício não integra o banco nem o histórico de tentativas.
export const courtReading092={
 TJSP25:{
   title:'Distribuir o tempo entre as duas partes',
   prompt:'Marina reservou 70 minutos para a discursiva e 20 para transferir e conferir as respostas. Se usar todo o tempo da ficha, quantos minutos em média restam por questão objetiva?',
   answer:1,
   options:[
    ['2 minutos','Duas vezes 70 consome 140 minutos. Somando os 90 reservados, ainda sobram 70 minutos das cinco horas.'],
    ['3 minutos','Cinco horas equivalem a 300 minutos. Tire os 90 reservados. Ao dividir os 210 restantes pelas 70 questões, a média é três.'],
    ['4 minutos','Setenta questões a quatro minutos gastam 280 minutos. A parte escrita e a conferência elevariam o total a 370 minutos.']
   ],
   limit:'As reservas foram escolhas de Marina. O limite da ficha é conjunto. A média ajuda a planejar a prova inteira, sem impor a mesma duração a cada questão.',
   next:'Se uma questão levar cinco minutos, quanto sobra para outra dentro da média de três?',
   check:'As duas têm seis minutos em conjunto. Usados cinco em uma, resta um minuto para a outra.'
 },
 TJDFT22:{
   title:'Conferir dois mínimos objetivos',
   prompt:'Um boletim hipotético registra 19 acertos em conhecimentos específicos e 14 nos demais itens. Compare as duas condições objetivas da ficha do cargo 16. O que se pode afirmar?',
   answer:2,
   options:[
    ['Atende aos dois mínimos.','O total de 33 ultrapassa 30. Esse excesso não supre o acerto que falta no bloco específico.'],
    ['Não atinge nenhum dos mínimos.','Somar os dois blocos dá 33. O candidato superou o valor indicado para o total.'],
    ['Atinge o mínimo total e falha no específico.','Primeiro compare 19 com 20. Depois some 19 e 14 e compare 33 com 30. Só a segunda comparação é favorável.']
   ],
   limit:'A análise é restrita às duas condições da ficha histórica. Ainda seria necessário examinar as demais etapas e o texto aplicável ao cargo.',
   next:'E se o boletim trouxesse 20 específicos e 9 nos demais itens?',
   check:'O primeiro mínimo seria atingido exatamente. O total de 29 ficaria um ponto abaixo de 30.'
 },
 TRF324:{
   title:'Separar a média dos mínimos por bloco',
   prompt:'Na ampla concorrência, um candidato fictício fez 9 de 20 nas gerais e 36 de 40 nas específicas. Que verificação basta para detectar uma condição objetiva descumprida?',
   answer:0,
   options:[
    ['Comparar os 9 acertos com a metade de 20.','Metade de 20 é 10. Faltou um acerto em conhecimentos gerais, qualquer que seja o valor da média.'],
    ['Usar apenas a soma dos acertos nos dois blocos.','Somar 9 e 36 esconde a distribuição. Os 45 acertos poderiam ter sido divididos entre os blocos de várias maneiras.'],
    ['Comparar apenas os específicos com a metade de 40.','O bloco de 36 supera 20, mas essa verificação deixa o mínimo das gerais em aberto.']
   ],
   limit:'A ficha também menciona média e pesos. Superar cada mínimo isoladamente ainda exige verificar o restante da regra. O resultado local usa acertos brutos.',
   next:'Em outro boletim, 10 gerais e 20 específicas bastam para afirmar que as duas metades foram atingidas?',
   check:'Sim. Cada bloco alcança exatamente a sua metade. Essa conclusão se limita aos dois mínimos, sem presumir o cálculo da média ou a classificação.'
 },
 CPNUJE24:{
   title:'Reconciliar abertura e retificação',
   prompt:'Um grupo prepara uma tabela com a pontuação de conhecimentos específicos do cargo 19. Há cópia da abertura e uma retificação que menciona esse bloco. Qual passo permite verificar a regra?',
   answer:2,
   options:[
    ['Copiar a regra da abertura sem conferir a alteração.','A ficha informa mudança na pontuação dos específicos. Ignorá-la pode manter o dado substituído.'],
    ['Aplicar a regra de outro edital de um TRE.','A seleção unificada e o edital próprio são referências distintas. Um órgão participante não torna intercambiáveis os documentos.'],
    ['Comparar o trecho da abertura com a retificação 3.','Identifique o cargo e o bloco na abertura. Localize a alteração na retificação 3 e confira os atos posteriores antes de calcular.']
   ],
   limit:'O total de itens descreve o tamanho da prova. Ele não determina sozinho a pontuação nem a regra de erro. A seleção unificada conta como uma edição.',
   next:'Quantos itens aparecem nos dois blocos informados na abertura?',
   check:'Os 50 básicos e os 70 específicos somam 120 itens. Esse total não indica quantos pontos cada bloco vale.'
 },
 TST17:{
   title:'Comparar tamanhos e pesos',
   prompt:'Uma colega viu 40 itens específicos com peso 3 e anotou que a prova continha 120 questões específicas. O que deve entrar na coluna de quantidade de questões objetivas do cargo G07?',
   answer:1,
   options:[
    ['150 questões objetivas.','Esse número viria de 30 mais 40 vezes três. Multiplicar uma quantidade pelo peso modifica o valor calculado, sem criar novos enunciados.'],
    ['70 questões objetivas.','Conte uma vez cada item. São 30 questões básicas mais 40 específicas. Anote os pesos em colunas separadas.'],
    ['71 questões objetivas.','A redação integra a seleção, mas é uma tarefa escrita. Ela não aumenta a quantidade de questões objetivas.']
   ],
   limit:'Quantidade, peso e nota são grandezas diferentes. A fórmula de apuração deve ser conferida na edição histórica antes de qualquer comparação.',
   next:'Se a pessoa reservar uma hora das quatro para escrever, quanto sobra para as questões e a conferência?',
   check:'Quatro horas menos uma deixam três horas, ou 180 minutos. Essa divisão é uma escolha de planejamento.'
 },
 TRT225:{
   title:'Verificar o código antes de comparar',
   prompt:'Dois cartões de estudo trazem o mesmo tribunal e o mesmo ano. Um diz P16 e área administrativa. O outro cita polícia judicial. Qual decisão respeita o alcance desta ficha?',
   answer:0,
   options:[
    ['Usar P16 e conferir separadamente a outra especialidade.','O código e o cargo delimitam o recorte. Confira o quadro de provas e o programa de P16 antes de copiar qualquer exigência.'],
    ['Misturar os cartões porque o ano coincide.','O ano localiza a edição, mas não identifica sozinho a especialidade. O programa pode depender do cargo.'],
    ['Adotar o cartão de polícia judicial para todo técnico.','A ficha registra a área administrativa. Estender uma especialidade a outra exigiria comprovação documental própria.']
   ],
   limit:'O índice de atos mostra onde procurar alterações. A existência de uma retificação, por si só, não revela se determinado ponto do cargo P16 foi alterado.',
   next:'Quantas questões objetivas aparecem no conjunto de P16 registrado na ficha?',
   check:'São 20 gerais e 40 específicas, num total de 60. A redação fica em campo próprio.'
 },
 STJ24:{
   title:'Identificar a quem se dirige uma alteração',
   prompt:'Ao organizar o programa do cargo 1, Lucas viu uma nota sobre alteração de conteúdo dos cargos 6 e 19. Que conclusão é sustentada por esse dado isolado?',
   answer:1,
   options:[
    ['Todo o conteúdo do cargo 1 foi alterado.','A nota cita dois outros códigos. Nada nela permite atribuir a mudança a todos os cargos.'],
    ['É preciso conferir o texto aplicável ao cargo 1.','Compare o número do cargo, o assunto e o trecho alcançado pela alteração. A nota sobre 6 e 19 não resolve sozinha a situação do cargo 1.'],
    ['O cargo 1 ficou imune a qualquer retificação.','O fato de uma alteração citar outros cargos não exclui a existência de outras alterações relevantes.']
   ],
   limit:'Aqui se estuda Administração no cargo 1. Uma semelhança entre nomes de cargos não justifica trocar os programas nem os gabaritos.',
   next:'Que identificadores usar para procurar o gabarito específico indicado na ficha?',
   check:'Comece pelo tribunal e pelo ano. Confirme o cargo 1 e o bloco específico. Confira também o tipo de caderno quando houver versões.'
 },
 STF13:{
   title:'Distinguir ano da seleção e data do gabarito',
   prompt:'A pasta do concurso reúne uma abertura de 2013 e um gabarito definitivo de fevereiro de 2014. Qual organização preserva a identidade dos documentos?',
   answer:2,
   options:[
    ['Trocar o ano da abertura para 2014.','A data posterior indica quando o gabarito foi publicado. Ela não altera a data que identifica a abertura.'],
    ['Descartar o gabarito por ser do ano seguinte.','Documentos de uma seleção podem ser publicados em anos diferentes. Antes de descartar, confira o concurso, o cargo e o caderno.'],
    ['Manter a edição de 2013 e registrar a data de cada ato.','Vincule o gabarito ao cargo 11, ao bloco e ao tipo de caderno correspondentes. Preserve a data de publicação de cada documento.']
   ],
   limit:'A escolaridade da ficha descreve a seleção histórica. Para planejar uma inscrição futura, será necessário ler o edital daquela seleção.',
   next:'O gabarito específico pode ser usado para corrigir o bloco básico apenas porque o ano e o cargo coincidem?',
   check:'Não. Os dois blocos têm identificações próprias. Confira o nome do bloco na capa e na folha de respostas.'
 }
}

// Cada caso aplica a regra já apresentada na respectiva aula. O segundo
// passo explicita o que mudaria o raciocínio ou impediria concluir o caso.
export const courtApplications092={
 TJSP25:[
  {
   title:'Um bem que já estava sob guarda',
   prompt:'Para o exercício, considere presentes os demais elementos do tipo. Um servidor tem a posse de um projetor por causa da função e passa a tratá-lo como seu. Qual detalhe orienta a escolha entre as figuras da aula?',
   step:'Identifique primeiro a origem da posse. O projetor já estava com o servidor por causa da função. Em seguida, repare no ato de se apropriar do bem. Essa combinação aponta para peculato-apropriação.',
   limit:'Se o caso passasse a descrever a exigência de uma vantagem indevida em razão da função, o verbo decisivo seria exigir. A análise se voltaria para concussão.'
  },
  {
   title:'A decisão de quem relatou o caso',
   prompt:'Uma notícia informa que a relatora decidiu o recurso sozinha no tribunal. A notícia basta para chamar o pronunciamento de acórdão?',
   step:'Separe o local da decisão de quem julgou. A decisão foi no tribunal, mas a relatora atuou sozinha. Falta o julgamento colegiado exigido pela definição da aula.',
   limit:'Se três integrantes da turma julgassem o recurso, o elemento colegiado estaria presente mesmo com divergência. Unanimidade e participação conjunta são critérios diferentes.'
  }
 ],
 TJDFT22:[
  {
   title:'Duas tarefas na mesma portaria',
   prompt:'Em um órgão federal, uma minuta prevê delegar a assinatura de atos rotineiros e a decisão de recursos administrativos. A alegação de que a delegação agiliza o atendimento resolve os dois casos?',
   step:'Separe os objetos. Decidir recursos administrativos aparece na lista de vedações da aula. A conveniência de acelerar o atendimento não afasta essa restrição.',
   limit:'Quanto aos atos rotineiros, ainda é preciso verificar competência exclusiva, eventual proibição e demais requisitos. O rótulo “rotineiro” não prova que o ato possa ser delegado.'
  },
  {
   title:'Um fato conhecido antes da decisão',
   prompt:'Na atividade administrativa federal, uma autoridade mantém amizade íntima com a pessoa interessada e nunca atuou como perita no processo. Em qual hipótese da aula se enquadra a amizade?',
   step:'Identifique a relação descrita. A amizade íntima com o interessado permite arguir suspeição. A situação narrada não apresenta a atuação técnica anterior do exemplo de impedimento.',
   limit:'Se a autoridade tivesse atuado como perita naquele processo, haveria outro fundamento a examinar. Retirar a informação sobre amizade não eliminaria esse fato.'
  }
 ],
 TRF324:[
  {
   title:'Um feriado entre dois dias úteis',
   prompt:'Considere prazo processual civil de três dias úteis. O dia do começo já foi definido como terça. Quarta é útil, quinta é feriado, sexta é útil e segunda também. Não há outras suspensões. Em qual dia vence?',
   step:'Exclua terça. Quarta conta como dia 1. Pule quinta. Sexta é o dia 2. Após o fim de semana, segunda é o dia 3 e integra a contagem.',
   limit:'Se o dado inicial fosse só a data de disponibilização eletrônica, seria necessário determinar o dia do começo antes de aplicar a sequência.'
  },
  {
   title:'Um documento e duas vias possíveis',
   prompt:'Um pedido menciona um contrato escrito e reconhece que não houve demonstração de perigo. É suficiente dizer que qualquer documento autoriza a tutela da evidência?',
   step:'Localize a hipótese da regra. A aula exige enquadramento no art. 311. Informar apenas que existe um contrato não demonstra todas as condições de uma hipótese específica.',
   limit:'A falta de demonstração de perigo não elimina, sozinha, a via da evidência. Para a urgência, examine a probabilidade do direito junto ao perigo de dano ou ao risco ao resultado útil.'
  }
 ],
 CPNUJE24:[
  {
   title:'Uma lista com uma troca',
   prompt:'Uma tabela apresenta quatro categorias de órgãos da Justiça Eleitoral. Ela traz TSE, tribunais regionais, juízes eleitorais e partidos. Por que contar quatro linhas não resolve o exercício?',
   step:'Compare cada integrante com a enumeração da aula. As três primeiras categorias correspondem à lista. A última deveria trazer as juntas eleitorais.',
   limit:'Um partido participa do processo eleitoral. Essa participação não o coloca entre os órgãos da Justiça Eleitoral.'
  },
  {
   title:'Qual cargo será diplomado?',
   prompt:'Uma questão pede identificar a competência para expedir diplomas de eleitos. Ela menciona a apuração em uma cidade, mas omite o cargo disputado. O local, sozinho, resolve a questão?',
   step:'Procure o cargo. A regra destacada para a junta se refere a eleitos para cargos municipais. Saber onde houve apuração não informa qual era o cargo.',
   limit:'Se a questão especificasse eleição para vereador, o dado municipal estaria presente. Havendo mais de uma junta, ainda seria preciso examinar a regra de distribuição indicada na aula.'
  }
 ],
 TST17:[
  {
   title:'O que um comprovante revela',
   prompt:'Uma pessoa física apresenta doze comprovantes mensais de pagamento por trabalho. A sequência, isoladamente, demonstra todos os elementos do vínculo comum discutido na aula?',
   step:'Os comprovantes ajudam a examinar o pagamento e indicam uma sequência temporal. Eles não descrevem, por si, como o serviço era dirigido nem quem precisava executá-lo pessoalmente.',
   limit:'Acrescente ao enunciado quem dava as ordens, se a prestação era pessoal e como se distribuíam os riscos. Reavalie os elementos em conjunto.'
  },
  {
   title:'O acréscimo e a hora inteira',
   prompt:'Use a hipótese didática da aula, sem compensação ou condição mais favorável. A hora normal vale R$ 24. Se o adicional for de 50%, quanto representam apenas os adicionais de duas horas extras?',
   step:'Metade de R$ 24 equivale a R$ 12. Duas vezes R$ 12 resultam em R$ 24 de adicionais. O comando restringiu o cálculo ao acréscimo.',
   limit:'Se o pedido fosse a remuneração das duas horas extras completas, cada hora incluiria R$ 24 mais R$ 12. Duas horas somariam R$ 72.'
  }
 ],
 TRT225:[
  {
   title:'Quantos dias ainda faltam?',
   prompt:'Um prazo processual de cinco dias úteis já consumiu três até 19 de dezembro. Considere 21 e 22 de janeiro úteis e nenhuma outra suspensão. Qual é o último dia?',
   step:'Restam dois dias, pois cinco menos três é dois. Na hipótese da aula, o intervalo suspenso inclui 20 de janeiro. O dia 21 é o quarto da contagem e 22 é o quinto.',
   limit:'Se 21 de janeiro fosse feriado local, ele não consumiria um dos dias restantes. Seria preciso conferir os próximos dias úteis no calendário aplicável.'
  },
  {
   title:'A pessoa indicada pela empresa',
   prompt:'Na audiência inicial, uma questão informa que a pessoa indicada como preposta conhece os fatos e não é empregada da empresa. Só a inexistência de vínculo de emprego permite rejeitar essa indicação pela regra da aula?',
   step:'Examine a exigência que a aula destaca. A pessoa indicada precisa conhecer os fatos. O vínculo de emprego não é exigido pela regra apresentada.',
   limit:'Se o enunciado dissesse que a pessoa desconhece os fatos, faltaria um dado essencial. Não confunda essa hipótese com a ausência de representante na audiência.'
  }
 ],
 STJ24:[
  {
   title:'Uma mudança de prioridade',
   prompt:'Um ato discricionário e válido deixou de ser conveniente depois de uma mudança de prioridades administrativas. Qual caminho da aula deve ser examinado primeiro?',
   step:'Verifique se o caso descreve ilegalidade. Ele declara o ato válido e aponta nova avaliação de conveniência. Isso direciona a análise para a possibilidade de revogação.',
   limit:'Ainda é preciso respeitar direitos adquiridos. Se o caso passasse a apontar um vício, examine a natureza do defeito e os requisitos de anulação ou convalidação.'
  },
  {
   title:'Três marcos no mesmo registro',
   prompt:'Um registro fictício indica nomeação no dia 2, posse no dia 10 e início efetivo das atribuições no dia 12. Em que data a aula situa a investidura?',
   step:'Associe cada termo ao evento. A nomeação é a forma de provimento. A posse marca a investidura. Logo, o dado procurado é o dia 10.',
   limit:'Uma pergunta sobre exercício apontaria para o dia 12. Identificar os eventos não exige calcular prazos nem supor a data de publicação.'
  }
 ],
 STF13:[
  {
   title:'Uma auditoria ou um recurso?',
   prompt:'Uma notícia relata exame da execução financeira de um tribunal. Outra noticia pedido de mudança do resultado de uma sentença. Qual delas aponta diretamente para o tipo de controle do CNJ apresentado na aula?',
   step:'O objeto da primeira notícia é financeiro. Ele se relaciona ao controle administrativo e financeiro exercido pelo Conselho. A segunda noticia uma discordância com o conteúdo de uma decisão.',
   limit:'A presidência do Conselho pelo presidente do STF não transforma o CNJ em órgão recursal. Verifique o objeto do pedido antes de apontar a instituição.'
  },
  {
   title:'Corrigir os próprios dados',
   prompt:'Uma pessoa quer corrigir uma data incorreta sobre si em um banco de dados governamental. Qual garantia da aula merece ser investigada? Que dois dados orientam a escolha?',
   step:'A informação é da própria pessoa e o registro pertence a banco governamental. O pedido de correção de dados pessoais direciona a análise para habeas data.',
   limit:'Se o objeto fosse uma ameaça à liberdade de locomoção, a pista apontaria para habeas corpus. Para decidir um caso real, ainda seria necessário verificar todos os requisitos aplicáveis.'
  }
 ]
}


const judicial={
 'Despacho':['O juiz dá andamento ao feito sem resolver uma controvérsia. Não é o julgamento de um recurso.','Um juiz determina a remessa para mero prosseguimento, sem decidir questão litigiosa.'],
 'Sentença':['Em regra, o juiz encerra a fase cognitiva do procedimento comum com fundamento nos arts. 485 ou 487, ou extingue a execução. Há ressalvas nos procedimentos especiais. Aqui se pediu o ato do colegiado, não o ato que poderia estar sob recurso.','O juiz resolve todos os pedidos e encerra a fase de conhecimento. A sentença pode ser objeto de apelação.'],
 'Acórdão':['O art. 204 do CPC combina dois elementos. É um julgamento de tribunal e foi feito em colegiado. A simples existência de um recurso não basta.','Uma câmara examina uma apelação e confirma a sentença por maioria. Mesmo com voto divergente, o julgamento gera acórdão.'],
 'Ato ordinatório':['O servidor pratica atos de expediente de ofício, com revisão judicial quando necessária. Não cabe a ele julgar o recurso.','O cartório junta ao processo o documento que chegou. A juntada independe de despacho.'],
 'Parecer':['No cenário descrito, parecer é manifestação técnica ou opinativa. Seus efeitos dependem das normas aplicáveis e ele não substitui a decisão do colegiado.','O Ministério Público oferece parecer sobre a questão jurídica. O órgão julgador examina as razões e decide.'],
 'Decisão interlocutória':['O juiz resolve questão sem preencher os requisitos de sentença. É uma decisão, diferentemente do simples despacho.','Durante a instrução, o juiz decide a controvérsia sobre a produção de prova. O processo continua.']
}
export function tribunalUI({visual,esc,link,title,getState,save,reader}){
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
    <p>${e.role} · ${e.school}</p><p class="muted">${e.region}</p><b>Recorte · ${e.bank.length} questões autorais</b><p>${[...new Set(e.bank.map(q=>q.subject))].map(esc).join(" · ")}</p>
    <ul>${e.units.map(u=>'<li>'+esc(u.name)+'</li>').join('')}</ul>
    <div class="actions">${link(url(e),'Estudar '+e.court)}${previous(e.id)?link(url(e)+'/treino',(inProgress(e)?'Retomar ':'Rever ')+e.court,'inline'):''}</div></article>`).join('')
 }
 const summary=n=>n===1?'1 edição encontrada':n+' edições encontradas'
 function library(){
  const records=matchCourts(filters)
  const selects=Object.entries(facets).map(([key,label])=>`<label>${label}
   <select data-court-filter="${key}"><option value="">Sem filtro</option>${[...new Set(tribunalEditions.map(e=>String(e[key])))].sort().map(v=>
    `<option ${filters[key]===v?'selected':''}>${esc(v)}</option>`).join('')}</select></label>`).join('')
  return title('Tribunais','Escolha um recorte histórico. Selecione a edição para conferir o edital, montar um treino comentado ou iniciar um simulado parcial.')+`
   <div class="courtSearch card"><label>Buscar por tribunal, cargo, região ou assunto
    <input type="search" maxlength="120" data-court-filter="query" placeholder="Ex. TRT2 ou processo civil" value="${esc(filters.query)}"></label>
   <div class="courtFilters">${selects}</div>
   <div class="spread flexwrap"><b id="courtCount" role="status">${summary(records.length)}</b>${button('clear','Limpar filtros','inline')}</div></div>
   <p class="muted courtNote">Cobertura parcial de cada edital. A escolaridade vale para a edição indicada. Esta biblioteca não informa inscrições em andamento.</p>
   <div id="courtResults">${list(records)}</div>`
 }
 function reading(e){
   const data=courtReading092[e.id]
   return `<section class="courtSection card prose courtReading">
    <h2>Entenda o recorte</h2>
    <p>Uma situação guiada sobre a edição de ${e.year}. Você pode tentar de novo. A escolha não vale nota nem entra no histórico.</p>
    <details><summary>${esc(data.title)}</summary>
      ${reader?button('listen','Ouvir a situação','inline'):''}
      <div class="courtExample"><b>Dados da ficha</b><p>${esc(e.exam)}</p><p>${esc(e.program)}</p></div>
      <fieldset><legend>${esc(data.prompt)}</legend>
       ${data.options.map(([option],i)=>`<label class="option">
        <input type="radio" name="courtReading" value="${i}"><span>${letters[i]}</span>${esc(option)}</label>`).join('')}
      </fieldset>
      <p role="alert" id="courtReadingAlert"></p>
      ${button('explain','Conferir meu raciocínio')}
      <div id="courtReadingResult"></div>
      <p class="source">Consulte os documentos da edição · ${e.docs.map(external).join(' · ')}</p>
    </details></section>`
 }
 function explainReading(id,pick){
   const {options,answer,limit,next,check}=courtReading092[id]
   return `<div class="courtAnswer"><h3 tabindex="-1">${pick===answer?'Sua leitura confere':'Vamos comparar as leituras'}</h3>
     <p><b>Sua escolha</b> · ${letters[pick]} · ${esc(options[pick][0])}</p>
     ${pick!==answer?`<p>${esc(options[pick][1])}</p>`:''}
     <div class="courtStatus"><b>Conclusão · ${letters[answer]} · ${esc(options[answer][0])}</b><p>${esc(options[answer][1])}</p></div>
     <p><b>Até onde se pode concluir?</b> ${esc(limit)}</p>
     <details><summary>Comparar as três leituras</summary>
      <ol class="courtCompare">${options.map(([label,why],i)=>`<li>
       <b>${letters[i]} · ${esc(label)}</b><small>${i===answer?'Correta':'Incorreta'}${i===pick?' · sua escolha':''}</small>
       <p>${esc(why)}</p></li>`).join('')}</ol>
     </details>
     <h4>Mude um dado</h4><p>${esc(next)}</p>
     <details><summary>Conferir o segundo caso</summary><p>${esc(check)}</p></details>
     ${button('again','Tentar de novo','inline')}</div>`
 }
 function application(edition,index){
   const {title,prompt,step,limit}=courtApplications092[edition.id][index]
   return `<section class="courtExample courtApplication"><h3>${esc(title)}</h3>
     <p>Use a regra desta aula. ${esc(prompt)}</p>
     <details><summary>Conferir a aplicação e seu limite</summary>
      <p><b>Como decidir</b> · ${esc(step)}</p><p><b>Confira o limite</b> · ${esc(limit)}</p>
     </details></section>`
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
   ${application(edition,index)}
   <p class="source">${external([u.source,u.url])} · ${esc(u.articles)}</p>
   <div class="actions">${link('guia/'+u.topic,'Guia deste objetivo','btn ghost')}${link('aula/'+module,'Aula de apoio','inline')}${link('reverso/'+module,'Estudo reverso','inline')}
   ${link(url(edition)+'/treino',previous(edition.id)?'Voltar à sessão':'Treino de Direito','inline')}</div></article>`
 }
 function history(e){
   return (getState().courtHistory||[]).filter(h=>h.edition===e.id)
 }
 function sources(e){
  const chapters=[...new Set(e.bank.map(q=>q.subject))]
  return chapters.map(kind=>kind+' · '+e.bank.filter(q=>q.subject===kind).length).join(' / ')
 }
 function choose(e){
   const last=previous(e.id)
   if(last&&!ended(e,last))return `<section class="courtSection card prose"><h2>Continue a sessão</h2>
    <p>${labelMode(last)} · questão ${last.pos+1} de ${orderedIds(e,last).length}. Conclua a rodada para iniciar outra.</p>
    ${link(url(e)+'/treino','Continuar a responder')}</section>`
   return `<form id="courtChoose" class="courtSection card prose">
    <h2>Escolha a atividade</h2><p>${esc(sources(e))}</p>
    <div class="courtFilters">
    <label>Modalidade<select id="courtMode"><option value="training">Treino com correção a cada questão</option>
       <option value="mock">Simulado parcial com entrega final</option></select></label>
    <label>Matéria<select id="courtSubject"><option value="">Combinar matérias</option>
     ${[...new Set(e.bank.map(q=>q.subject))].map(k=>'<option>'+esc(k)+'</option>').join('')}</select></label>
    <label>Conhecimento prévio<select id="courtSeen"><option value="fresh">Ainda não vistas</option><option value="wrong">Errei da última vez</option>
      <option value="blank">Deixei em branco</option><option value="marked">Marquei para revisar</option><option value="all">Todas, inclusive repetidas</option></select></label>
    <label>Dificuldade<select id="courtLevel"><option value="">Todos os níveis</option>
     ${[1,2,3,4,5,6,7].map(i=>'<option value="'+i+'">L'+i+'</option>').join('')}</select></label>
    <label>Quantidade máxima<select id="courtSize">${[5,10,20,30,50,100,150].filter(v=>v<=e.bank.length)
      .map(i=>'<option'+(i===10?' selected':'')+'>'+i+'</option>').join('')}</select></label>
    </div>
    <p id="courtStock" role="status"></p><p id="courtTerms"></p>
    <button id="courtStart" type="submit" class="btn">Começar</button>
   </form>`
 }
 function records(e){
  const hs=history(e)
  if(!hs.length)return ''
  return `<section class="courtSection card prose"><h2>Histórico de ${e.court}</h2>
   <p>${hs.length} sessões concluídas. A comparação é de acertos brutos. Seleções com matérias ou níveis diferentes podem exigir esforços diferentes.</p>
   ${hs.map((h,i)=>link(url(e)+'/revisao/'+i,esc(labelMode(h))+' · '+(h.finished?new Date(h.finished).toLocaleString('pt-BR'):'data desconhecida')+' · '+
      h.ids.filter((k,j)=>e.byId.get(k).answer===h.answers[j]).length+' de '+h.ids.length+' acertos','inline')).reverse().join('<br>')}</section>`
 }
 function detail(e){
  const last=previous(e.id),running=last&&!ended(e,last),suspended=running&&last.mode==='mock'
  return link('tribunais','Voltar aos tribunais','back')+title(e.court+' · '+e.year,e.name)+`
   <section class="card prose courtIntro">
   <span class="kicker">${e.board} · ${e.school} · ${e.region}</span>
   <h2>${e.role}</h2><p><b>Recorte histórico · ${e.bank.length} questões autorais</b></p>
   <p>${esc(e.exam)}</p>
   <details><summary>Consultar o edital e os limites da trilha</summary>
    <p>${esc(e.program)} Português · ${esc(e.languageSource)}.</p><ul>${e.docs.map(d=>'<li>'+external(d)+'</li>').join('')}</ul>
    <p>${esc(e.gap)}</p><p>Consulta em 30/12/2026. Os links requerem internet. Compare a redação aplicável à edição com o texto consolidado. Revisão jurídica independente pendente.</p>
   </details><p>O acervo cobre parte do programa. O simulado parcial não reproduz a prova integral, sua pontuação oficial ou sua ordem. As atividades não concedem domínio.</p>
   <div class="actions">${link(url(e)+'/treino',running?'Retomar sessão':last?'Rever último resultado':'Treino inicial · 7 questões','btn ghost')}
   ${suspended?'':link('habilidades/'+e.id,'Teste de habilidades','inline')}</div></section>
   ${choose(e)}
   ${suspended?'':reading(e)+records(e)+e.units.map((u,i)=>lesson(u,i,e)).join('')}
   <div class="actions">${link('simulados','Outros simulados','btn ghost')+link('evolucao','Minha evolução','inline')}</div>`
 }
 function review(q,pick,e,final=false){
  const good=pick===q.answer,blank=pick===null||pick===-1
  const u=q.section==='A'?e.units[0]:q.section==='B'?e.units[1]:null
  const [answer,why]=q.options[q.answer],focus=q.id==='TJSP25.B.v1.Q2'
  const key=focus?'A turma julgou o recurso. A decisão resulta dos votos de três julgadores reunidos, e não de um único relator. O art. 204 do CPC chama esse julgamento de acórdão.':q.reason||why
  const example=focus?judicial['Acórdão'][1]:q.example||u?.example
  const tip=focus?'Identifique quem praticou o ato e o que foi feito. Um relator que decide sozinho profere decisão monocrática. Nem toda atuação de um tribunal é colegiada.':q.tip||u?.trap
  const option=(i)=>letters[i]+' · '+esc(q.options[i][0])
  const href='aula/'+q.topic.slice(0,7)
  return `<section class="courtAnswer">
    <div class="courtStatus"><h3 ${final?'':'id="courtFeedback" tabindex="-1"'}>${good?'Você acertou':blank?'Questão em branco':'Sua resposta não foi a correta'}</h3>
     <p><b>Sua escolha</b> · ${blank?'Nenhuma':option(pick)}</p><p><b>Gabarito</b> · ${option(q.answer)}</p></div>
    <h4>Entenda o raciocínio</h4><p>${esc(key)}</p>
    ${!good&&!blank&&!focus&&q.reason&&q.reason!==why?'<p>'+esc(why)+'</p>':''}
    ${!good&&!blank?'<p><b>Sobre sua escolha</b> · '+esc(focus?judicial[q.options[pick][0]][0]:q.options[pick][1])+'</p>':''}
    ${example?'<div class="courtExample"><b>Outro exemplo</b><p>'+esc(example)+'</p></div>':''}
    <details ${focus?'open':''}><summary>Compare ${q.options.length===2?'os dois julgamentos':'as alternativas'}</summary>
     <ol class="courtCompare">${q.options.map(([opt,reason],i)=>
      `<li><strong>${option(i)}</strong><small>${i===q.answer?'Correta':'Incorreta'}${i===pick?' · sua escolha':''}</small>
       <p>${esc(focus?judicial[opt][0]:reason)}</p>
       ${focus?'<p><b>Exemplo</b> · '+esc(judicial[opt][1])+'</p>':''}</li>`).join('')}</ol></details>
    ${focus?`<div class="courtExample"><b>E a decisão interlocutória?</b><p>${judicial['Decisão interlocutória'].join(' ')}</p></div>`:''}
    ${u?'<details><summary>A regra na prática</summary><p>'+esc(u.rule)+'</p><p>'+esc(u.example)+'</p></details>':''}
    ${tip?'<p><b>Ponto de atenção</b> · '+esc(tip)+'</p>':''}
    <p class="source">${u?external([u.source,u.url])+' · '+esc(u.articles):external(e.docs[0])+' · '+esc(q.section==='P'?e.languageSource:q.subject)+' · referência do programa'}</p>
    ${visual?.disclosure(q.topic,'Comparar exemplos do objetivo')||''}
    <div class="actions">${final?link('guia/'+q.topic,'Rever o guia desta questão','btn ghost'):''}
     ${link(href,'Estudar o módulo '+q.topic.slice(0,7),'inline')+link('topico/'+q.topic,'Ver a habilidade','inline')}</div>
   </section>`
 }
 function result(e,h,prior=[]){
  const items=h.ids.map(k=>e.byId.get(k))
  const status=items.map((q,i)=>h.answers[i]===q.answer?'Acerto':h.answers[i]===null?'Em branco':'Erro')
  const hits=status.filter(k=>k==='Acerto').length,blank=status.filter(k=>k==='Em branco').length
  const seen=new Set(prior.flatMap(t=>t.ids))
  const score=Math.round(1000*hits/items.length)/10
  const priorSame=prior.filter(t=>t.mode===h.mode&&String(t.ids)===String(h.ids)).at(-1)
  const oldHits=priorSame?.answers.filter((v,i)=>v===items[i].answer).length
  const delta=priorSame?(100*(hits-oldHits)/items.length).toLocaleString('pt-BR',{maximumFractionDigits:1}):null
  const lines=['subject','level'].map(by=>{
   const labels=[...new Set(items.map(q=>q[by]))].sort()
   return `<table><caption>${by==='level'?'Dificuldade':'Matéria'} · quantidades</caption>
    <thead><tr><th scope="col">${by==='level'?'Nível':'Área'}</th><th scope="col">Acertos</th><th scope="col">Erros</th><th scope="col">Em branco</th></tr></thead><tbody>${labels.map(k=>{
    const counts=['Acerto','Erro','Em branco'].map(v=>items.filter((q,i)=>q[by]===k&&status[i]===v).length)
    return '<tr><th scope="row">'+(by==='level'?'L':'')+esc(String(k))+'</th>'+counts.map(x=>'<td>'+x+'</td>').join('')+'</tr>'
   }).join('')}</tbody></table>`
  }).join('')
  const suggestions=[...new Set(items.filter((q,i)=>status[i]!=='Acerto').map(q=>q.topic))].slice(0,3)
  return `<h2 id="courtHeading" tabindex="-1">${hits} de ${items.length} acertos · ${score.toLocaleString('pt-BR')}%</h2>
    <p>${items.length-hits-blank} erros · ${blank} em branco · ${h.ids.filter(k=>seen.has(k)).length} questões repetidas de sessões anteriores registradas.</p>
    <p>Percentual de acertos sobre o total de itens. Erros e brancos valem zero, sem penalidade. Esta atividade de estudo não altera o domínio do módulo.</p>
    ${priorSame?'<p>Variação de '+delta+' pontos percentuais sobre '+items.length+' itens em relação à última sessão do mesmo tipo com o mesmo caderno. A familiaridade pode influenciar.</p>':''}
    <section class="courtCounts"><h3>Resumo do caderno</h3>${lines}</section>
    ${suggestions.length?'<div class="courtNext"><b>Revisar com base nos erros e brancos</b><div class="actions">'+
      suggestions.map(t=>link('topico/'+t,t,'inline')).join('')+'</div></div>':''}
    <label>Quais questões rever?<select id="courtFilter"><option value="">Todas</option>
      ${['Erro','Em branco','Acerto','Marcada'].map(v=>'<option>'+v+'</option>').join('')}</select></label>
    <p id="courtShown" role="status">${items.length} questões</p>
    ${items.map((q,i)=>`<details class="courtReview" data-number="${i}" data-grade="${status[i]}" data-saved="${h.marked.includes(q.id)}">
      <summary>${i+1} · ${status[i]} · ${esc(q.subject)} · L${q.level}${h.marked.includes(q.id)?' · Marcada':''}</summary></details>`).join('')}
    <div class="actions">${link(url(e),'Escolher outra rodada')}${button('redo','Repetir as mesmas questões','btn ghost')}</div>`
 }
 function test(e){
  const s=session(e.id),ids=orderedIds(e,s),q=e.byId.get(ids[s.pos])
  if(!q){
   const hs=history(e)
   return result(e,{ids,answers:normalizedChoices(s),marked:s.marked||[],mode:modeOf(s)},hs.slice(0,-1))
  }
  const mock=s.mode==='mock',done=!mock&&s.answers.length>s.pos,picked=mock?s.answers[s.pos]:s.choice
  const n=mock?s.answers.filter(a=>a!==null).length:s.answers.length
  const counter=mock?'Opções preenchidas':'Questões conferidas'
  return `<h2 id="courtHeading" tabindex="-1">Questão ${s.pos+1} de ${ids.length} · L${q.level}</h2>
   <small>${esc(q.subject)} · ${q.options.length===2?'Julgamento':'5 alternativas'} · ${counter} ${n} de ${ids.length}</small>
   ${reader?button('listen',done?'Ouvir correção':'Ouvir questão','inline'):''}
   <progress aria-label="${counter}" max="${ids.length}" value="${n}"></progress>
   <fieldset ${done?'disabled':''}><legend>${q.options.length===2?'Julgue a afirmação. ':''}${esc(q.prompt)}</legend>
   ${q.options.map(([v],i)=>`<label class="option ${done&&q.answer===i?'right':''}">
    <input type="radio" name="courtOption" value="${i}" ${picked===i?'checked':''}><span>${letters[i]}</span>${esc(v)}</label>`).join('')}</fieldset>
   ${s.marked?button('flag',s.marked.includes(q.id)?'Retirar marcação':'Marcar para revisar','inline'):''}
   ${done?review(q,s.answers[s.pos],e):'<p id="courtAlert" role="alert"></p>'}
   ${mock?`<div class="actions">${s.pos?button('back','Anterior','btn ghost'):''}${s.pos+1<ids.length?button('forward','Próxima questão'):''}
      ${button('erase','Limpar escolha','inline')}</div>
     <label>Ir à questão<select id="courtJump">${ids.map((k,i)=>'<option value="'+i+'" '+(i===s.pos?'selected':'')+'>'+(i+1)+(s.answers[i]===null?' · em branco':' · respondida')+(s.marked.includes(k)?' · marcada':'')+'</option>').join('')}</select></label>
     ${button('submit','Entregar simulado')}<div id="courtConfirm"></div>`:
    `<div class="actions">${done?button('next',s.pos+1===ids.length?'Ver resultado':'Próxima questão'):
      button('check','Conferir')+button('skip','Não sei ainda','btn ghost')}</div>`}
   ${link(url(e),mock?'Pausar e voltar':'Pausar e estudar','inline')}`
 }
 function page(){
  const e=selected(),[,,step,index]=route()
  let content
  if(!e)content=library()
  else if(step==='treino'){
   const s=session(e.id)
   content=link(url(e),'Voltar à trilha','back')+title(labelMode(s)+' · '+e.court,
     s.mode==='mock'?'Recorte autoral. Você pode trocar as respostas até entregar. A correção só aparece ao final.':'Responda e confira cada questão. O treino não concede domínio.')+
     '<section class="card prose" id="courtTest">'+test(e)+'</section>'
  }else if(step==='revisao'&&/^(0|[1-9][0-9]*)$/.test(index)&&history(e)[index]&&!inProgress(e)){
   const hs=history(e)
   content=link(url(e),'Histórico','back')+title('Revisão · '+e.court,labelMode(hs[index]))+
     '<section class="card prose" id="courtTest">'+result(e,hs[index],hs.slice(0,Number(index)))+'</section>'
  }else content=detail(e)
  return '<div id="courtLibrary">'+content+'</div>'
 }
 function inProgress(e){
  const last=previous(e.id)
  return last&&!ended(e,last)
 }
 function start(e,ids,mode){
  if(!ids.length||inProgress(e))return
  const state=getState(),old=previous(e.id)
  if(old?.version===1){
   const h=history(e).at(-1)
   if(!h||h.started!==0||String(h.ids)!==String(legacyIds(e))||String(h.answers)!==String(normalizedChoices(old)))archive(state,e,old)
  }
  state.courtTraining??={}
  state.courtTraining[e.id]={version:2,pos:0,ids:[...ids],mode,choice:null,marked:[],started:Date.now(),finished:0,
     answers:mode==='mock'?ids.map(()=>null):[]}
  save()
  location.hash=url(e)+'/treino'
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
   const section=control.closest('.courtLesson,.courtReading,#courtTest')
   reader.play(control,(section.querySelector('#courtFeedback')?.parentElement||section).innerText,getState().profile.rate||1)
  })
  const form=container.querySelector('#courtChoose'),e=selected()
  const lesson=container.querySelector('.courtReading')
  if(lesson&&e){
    const result=lesson.querySelector('#courtReadingResult')
    const alert=lesson.querySelector('#courtReadingAlert')
    const first=lesson.querySelector('input')
    const clear=()=>{
      result.replaceChildren()
      alert.textContent=''
    }
    lesson.addEventListener('change',clear)
    lesson.addEventListener('click',event=>{
      const action=event.target.closest('[data-court]')?.dataset.court
      if(action!=='explain'&&action!=='again')return
      reader?.stop()
      clear()
      const input=lesson.querySelector('input:checked')
      if(action==='again'){
        if(input)input.checked=false
        first.focus()
        return
      }
      if(!input){
        alert.textContent='Escolha uma leitura para conferir a explicação.'
        first.focus()
        return
      }
      result.innerHTML=explainReading(e.id,Number(input.value))
      result.querySelector('h3').focus()
    })
  }
  if(form&&e){
   const value=name=>form.querySelector('#court'+name).value
   const selection=()=>courtSelection(e,history(e),{kind:value('Subject'),level:value('Level'),seen:value('Seen'),size:Number(value('Size'))})
   const refreshForm=()=>{
     const {ids,total,repeats}=selection(),mock=value('Mode')==='mock',submit=form.querySelector('#courtStart')
     form.querySelector('#courtStock').textContent=total?'Disponíveis com estes filtros · '+total+'. A seleção inclui '+ids.length+' questões, das quais '+repeats+' já foram vistas.':
       'Sem questões para esta combinação. Mude a matéria, o nível ou o filtro de revisão.'
     form.querySelector('#courtTerms').textContent=mock?'Simulado parcial, sem cronômetro. Altere suas respostas até entregar. Veja correção e resultado somente no fim.':'A correção aparece após conferir cada resposta. A escolha fica registrada e não pode mais ser alterada.'
     submit.disabled=!ids.length
     submit.textContent=mock?'Iniciar simulado parcial':'Iniciar treino'
   }
   form.onchange=refreshForm
   form.onsubmit=event=>{event.preventDefault();start(e,selection().ids,value('Mode'))}
   refreshForm()
  }
  const area=container.querySelector('#courtTest')
  if(!area||!e)return
  const currentHistory=()=>{
   if(route()[2]==='revisao')return history(e)[route()[3]]
   const s=session(e.id)
   return {ids:orderedIds(e,s),answers:normalizedChoices(s),mode:modeOf(s)}
  }
  function redraw(){
   area.innerHTML=test(e)
   save()
   const target=area.querySelector('#courtFeedback')||area.querySelector('#courtHeading')
   target.focus()
   target.scrollIntoView({block:'start'})
  }
  area.addEventListener('toggle',ev=>{
   if(!ev.target.matches('.courtReview[open]'))return
   area.querySelectorAll('.courtReview[open]').forEach(el=>{if(el!==ev.target)el.open=false})
   if(ev.target.querySelector('.courtAnswer'))return
   const h=currentHistory(),i=Number(ev.target.dataset.number),q=e.byId.get(h.ids[i])
   ev.target.insertAdjacentHTML('beforeend','<p>'+esc(q.prompt)+'</p>'+review(q,h.answers[i],e,true))
  },true)
  area.onchange=event=>{
   if(event.target.id==='courtFilter'){
     const filter=event.target.value
     let total=0
     for(const el of area.querySelectorAll('.courtReview')){
      el.hidden=!!filter&&el.dataset.grade!==filter&&!(filter==='Marcada'&&el.dataset.saved==='true')
      if(!el.hidden)total++
     }
     area.querySelector('#courtShown').textContent=total+' questões'
     return
   }
   const s=session(e.id)
   if(ended(e,s))return
   if(event.target.name==='courtOption'){
    if(s.mode==='mock'){
      s.answers[s.pos]=Number(event.target.value)
      const n=s.answers.filter(v=>v!==null).length
      area.querySelector('progress').value=n
      const small=area.querySelector('small')
      small.textContent=small.textContent.replace(/\d+ de \d+$/,n+' de '+s.ids.length)
      const row=area.querySelector('#courtJump').options[s.pos]
      row.textContent=row.textContent.replace('em branco','respondida')
      area.querySelector('#courtConfirm').innerHTML=''
    }else if(s.answers.length===s.pos)s.choice=Number(event.target.value)
    save()
   }else if(event.target.id==='courtJump'&&s.mode==='mock'){
    s.pos=Number(event.target.value)
    redraw()
   }
  }
  area.onclick=event=>{
   const action=event.target.closest('[data-court]'),act=action?.dataset.court
   if(!act||act==='listen')return
   reader?.stop()
   if(act==='redo'){
    const h=currentHistory()
    if(h){start(e,h.ids,h.mode);if(route()[2]==='treino')redraw()}
    return
   }
   const s=session(e.id)
   if(ended(e,s)||route()[2]!=='treino')return
   const ids=orderedIds(e,s)
   if(act==='flag'&&s.marked){
    const key=ids[s.pos]
    if(s.marked.includes(key))s.marked=s.marked.filter(k=>k!==key)
    else s.marked.push(key)
    action.textContent=s.marked.includes(key)?'Retirar marcação':'Marcar para revisar'
    if(s.mode==='mock'){
     const row=area.querySelector('#courtJump').options[s.pos]
     row.textContent=row.textContent.replace(' · marcada','')+(s.marked.includes(key)?' · marcada':'')
     area.querySelector('#courtConfirm').innerHTML=''
    }
    save()
    return
   }
   if(s.mode==='mock'){
    const dialog=area.querySelector('#courtConfirm')
    if(act==='back'&&s.pos)s.pos--
    else if(act==='forward'&&s.pos+1<ids.length)s.pos++
    else if(act==='erase')s.answers[s.pos]=null
    else if(act==='submit'){
     dialog.innerHTML='<p role="status">'+s.answers.filter(a=>a===null).length+' em branco e '+s.marked.length+' marcadas. Após a entrega as respostas não poderão mudar.</p>'+
       '<div class="actions">'+button('send','Confirmar entrega')+button('cancel','Continuar respondendo','btn ghost')+'</div>'
     dialog.querySelector('button').focus()
     return
    }else if(act==='cancel'){
     dialog.innerHTML=''
     area.querySelector('[data-court=submit]').focus()
     return
    }else if(act==='send')s.pos=ids.length
    else return
   }else if(act==='next'&&s.answers.length>s.pos){
    s.pos++;s.choice=null
   }else if((act==='skip'||act==='check')&&s.answers.length===s.pos){
    if(act==='skip')s.choice=-1
    if(s.choice===null){
     area.querySelector('#courtAlert').textContent='Selecione uma opção ou use “Não sei ainda” para ver a explicação.'
     area.querySelector('input').focus()
     return
    }
    s.answers.push(s.choice)
   }else return
   if(ended(e,s))archive(getState(),e,s,Date.now())
   redraw()
  }
 }
 return {page,bind,validate}
}
