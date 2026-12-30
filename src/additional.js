// Recortes documentais para orientar o estudo. Não são matrizes de simulados disponíveis.
// Cada referência identifica o documento consultado, inclusive os limites da consulta.
const checked='2026-12-29'
const fgv='https://conhecimento.fgv.br/sites/default/files/concursos/'
const ufg='https://sistemas.institutoverbena.ufg.br/2024/ps-perolandia/sistema/'
const ufpr='https://servicos.nc.ufpr.br/PortalNC/Concurso?concurso=PROGEPEUFPRTAE-2023'
const provasUFPR='https://servicos.nc.ufpr.br/documentos/progepe2023/provas/definitivo/'
const ufersa='https://comperve.ufrn.br/conteudo/concursos/ufersa_202408/'
function source(type,title,url,locator,published=null){
 return {type,title,url,locator,published,verifiedAt:checked,rights:'Referência e mapeamento. Sem autorização de reprodução presumida.',hash:null}
}
function req(title,topics,locator,note,status='partial',scope='U',doc=1){
 return {title,topics:topics?topics.split(' '):[],locator,note,status,scope,doc}
}
function manifest(data){
 const {id}=data
 const documents=data.documents.map((doc,i)=>({...doc,id:id+'.D'+(i+1)}))
 const requirements=data.requirements.map(({doc,...r},i)=>({...r,id:id+'.R'+(i+1),documentId:documents[doc-1].id}))
 return {...data,documents,requirements,version:1,verifiedAt:checked,analyst:'Codex · leitura assistida de documentos públicos',review:'pending',topics:[...new Set(requirements.flatMap(r=>r.topics))]}
}

export const additionalCorpus=[
 manifest({
  id:'TJDFT22',title:'TJDFT · Técnico Judiciário · Administrativa · 2022',board:'B02',school:'Médio',year:2022,
  institution:'Tribunal de Justiça do Distrito Federal e dos Territórios',role:'Técnico Judiciário · Área Administrativa, sem especialidade',
  scope:'Federal · Justiça do Distrito Federal e dos Territórios',examDate:'2022-05-29',url:'https://conhecimento.fgv.br/concursos/tjdft22',
  note:'Recorte histórico do cargo sem especialidade. A versão consolidada do edital é posterior à prova. O tempo inclui a redação. Falta mapear o bloco específico e o conteúdo normativo do tribunal.',
  documents:[
   source('edital','Edital 01/2022 · versão retificada em outubro',fgv+'tjdft_-_edital_07-10-2022_retificado_3.pdf','Itens 9.5.2, 9.5.6, 9.5.16, alínea d, e 9.6.2','2022-10-11'),
   source('prova','Técnico Judiciário · Área Administrativa · tipo 1',fgv+'tecnico_judiciario_-_area_administrativanm-aa_tipo_1.pdf','Capa, questões 1 a 60 e redação','2022-05-31'),
   source('gabarito','Definitivo · versão atualizada',fgv+'tjdft2022_gabarito_definitivo.pdf','Página 31, Área Administrativa, tipo 1','2022-07-05')
  ],
  blueprint:{total:60,minutes:240,choices:5,blocks:['Português · 10','Ética, normas internas e organização judiciária · 10','Conhecimentos específicos · 40'],
   scoring:'Um ponto por acerto. Mínimos simultâneos de 20 acertos em específicos e 30 na objetiva. A redação tem critérios próprios.',annulled:[],booklet:'Tarde · tipo 1 · branca'},
  requirements:[
   req('Interpretação e sentido em contexto','D02.M01.T02 D01.M15.T01','9.5.6 · Língua Portuguesa','Localizar uma informação e avaliar se uma substituição conserva o sentido. Faltam as demais operações de análise linguística.'),
   req('Ética no serviço público','D58.M01.T01','9.5.6 · Conhecimentos básicos','Distinguir dever funcional e interesse pessoal. Os princípios gerais não substituem a leitura do código do tribunal.'),
   req('Regimento, organização e provimentos','','9.5.6 · Conhecimentos básicos','Conferir os atos da Corregedoria nas versões aplicáveis ao certame.','source','R'),
   req('Conhecimentos específicos da área administrativa','','9.5.6 · Específicos','Desdobrar o programa do cargo por disciplina antes de calcular a cobertura das quarenta questões.','pending'),
   req('Redação','D05.M01.T01 D05.M02.T01','9.6.2 · Técnico Judiciário','Delimitar o tema, formular tese e organizar argumentos. A correção pedagógica não aplica a grade oficial.')
  ]
 }),
 manifest({
  id:'RFB22',title:'Receita Federal · Analista-Tributário · manhã de 2023',board:'B02',school:'Superior',year:2022,
  institution:'Receita Federal do Brasil',role:'Analista-Tributário da Receita Federal do Brasil',scope:'Federal',examDate:'2023-03-19',
  url:'https://conhecimento.fgv.br/concursos/rfb22',
  note:'Somente os conhecimentos básicos da manhã. Ficam de fora as questões específicas e a discursiva da tarde. A anulação pertence ao caderno indicado.',
  documents:[
   source('edital','Edital 1/2022 · terceira retificação',fgv+'edital_receita_federal_-_3a_retificacao.pdf','Itens 9.1.1, 9.1.2, 9.6.1 a 9.6.5 e 9.6.12','2023-01-19'),
   source('prova','Analista-Tributário · manhã · tipo 1',fgv+'cns102-analista-tributario-da-receita-federal-do-brasil-atrfbcns102-tipo-1.pdf','Capa e questões 1 a 70'),
   source('gabarito','Definitivo · Analista-Tributário',fgv+'gabarito-definitivo-rfb_analista-_0.pdf','Página 1, manhã, tipo 1, marca de anulação na questão 61','2023-04-24')
  ],
  blueprint:{total:70,minutes:270,choices:5,blocks:['Português · 15','Inglês · 10','Raciocínio lógico-matemático e Estatística · 10','Contabilidade geral · 10','Administração geral e pública · 10','Fluência em dados · 15'],
   scoring:'Um ponto por acerto. Exige 50% nos básicos e 50% nos específicos, sem zerar disciplina. A manhã isolada não determina a aprovação.',annulled:[61],booklet:'Manhã · tipo 1 · branca'},
  requirements:[
   req('Compreensão e reescrita','D02.M01.T02 D01.M12.T01 D01.M15.T01','9.6.4 · Língua Portuguesa','Verificar a informação textual e testar se a reescrita preserva sentido e concordância. Faltam outras normas gramaticais.'),
   req('Inferência lógica e medidas de tendência central','D10.M04.T01 D14.M03.T01','9.6.4 · Raciocínio lógico-matemático e Estatística','Testar conclusões a partir das premissas e escolher a média adequada. Outras técnicas estatísticas ficam pendentes.'),
   req('Registro de operações','D54.M01.T01 D54.M02.T01','9.6.4 · Contabilidade geral','Comparar o patrimônio antes e depois de um lançamento. É preciso aprofundar as demonstrações.'),
   req('Estruturas de dados','D36.M01.T01','9.6.4 · Fluência em dados','Identificar campos, chaves e relações entre tabelas. Faltam os demais conteúdos de tratamento e análise.'),
   req('Inglês e Administração','','9.6.4 · Conhecimentos básicos','Abrir os dois blocos em requisitos separados na próxima revisão.','pending')
  ]
 }),
 manifest({
  id:'SEFMG22',title:'SEF/MG · Auditor Fiscal · Auditoria e Fiscalização · manhã de 2023',board:'B02',school:'Superior',year:2022,
  institution:'Secretaria de Estado de Fazenda de Minas Gerais',role:'Auditor Fiscal da Receita Estadual · Auditoria e Fiscalização',
  scope:'Estadual · Minas Gerais',examDate:'2023-01-08',url:'https://conhecimento.fgv.br/concursos/sefmg22',
  note:'Recorte da Prova I, conhecimentos gerais. O edital consultado foi consolidado após a aplicação. A Prova II e a discursiva têm outras exigências.',
  documents:[
   source('edital','Edital 1/2022 · consolidado de fevereiro de 2023',fgv+'edital-1-retificado-em-16.02.2023-assinado.pdf','Itens 8.5.3 e 8.5.9. Documento de 16/02, retificação listada no portal em 23/02','2023-02-23'),
   source('prova','Auditoria e Fiscalização · manhã · tipo 1',fgv+'auditor_fiscal_da_receita_estadual_-_auditoria_e_fiscalizacao_manha_-_tipo_1.pdf','Capa e questões 1 a 80','2023-01-10'),
   source('gabarito','Definitivo · retificação de fevereiro',fgv+'sefazmg2022_gabarito_definitivo_atualizado_28.02.2023.pdf','Página 1, manhã, Auditoria e Fiscalização, tipo 1','2023-02-28')
  ],
  blueprint:{total:80,minutes:270,choices:5,blocks:['Português · 8','Raciocínio lógico-matemático · 8','Administrativo e legislação específica · 12','Constitucional e direitos humanos · 8','Civil I e Empresarial I · 10','Penal · 6','Tributário I · 10','Contabilidade geral · 10','Economia e Matemática financeira · 8'],
   scoring:'Prova I com peso 1 e mínimo de 32 acertos. A Prova II tem peso 2 e mínimo de 25 acertos. Não se pode zerar disciplina nas duas objetivas.',annulled:[15,42,51,58,77,80],booklet:'Prova I · manhã · tipo 1 · branca'},
  requirements:[
   req('Análise de argumentos','D10.M04.T01','8.5.3 · Módulo I','Testar uma conclusão em exemplos e contraexemplos. Faltam as outras operações de raciocínio.'),
   req('Fundamentos constitucionais','D37.M01.T01','8.5.3 · Módulo II','Distinguir hierarquia e eficácia das normas. Direitos humanos exigem mapeamento próprio.'),
   req('Legislação específica de Minas Gerais','','8.5.3 · Módulo II','Validar quais normas estaduais e versões se aplicavam ao cargo.','regional','R'),
   req('Contas e patrimônio','D54.M01.T01 D54.M02.T01','8.5.3 · Módulo III','Relacionar os registros ao efeito sobre ativo, passivo e patrimônio líquido. Falta a análise de demonstrações.'),
   req('Economia e decisão financeira','D53.M01.T01 D12.M05.T01','8.5.3 · Módulo III','Revisar equilíbrio de mercado e comparação de alternativas financeiras. Não esgota economia nem matemática financeira.')
  ]
 }),
 manifest({
  id:'PEROLANDIA24',title:'Perolândia · Auxiliar de Serviços Gerais · seleção de 2024',board:'B21',school:'Fundamental incompleto',year:2024,
  institution:'Prefeitura de Perolândia',role:'Auxiliar de Serviços Gerais',scope:'Municipal · Goiás · seleção temporária',
  examDate:'2024-04-28',url:ufg+'provas_gabaritos/Provas_gabaritos_finais_PEROLANDIA.html',
  note:'Processo seletivo do município. O recorte privilegia exemplos de leitura e cálculo. Os conteúdos sobre Goiás e Perolândia exigem fontes regionais.',
  documents:[
   source('edital','Edital 01/2024 · compilado com dois complementos',ufg+'arquivos/editais/Edital_Compilado.pdf','Quadro 3, item 7.2.1 e anexo IV, página 28'),
   source('prova','Auxiliar de Serviços Gerais · fundamental incompleto',ufg+'provas_gabaritos/prova/auxiliar%20de%20servicos%20gerais.pdf','Capa e questões 1 a 30'),
   source('gabarito','Gabarito final · Auxiliar de Serviços Gerais',ufg+'provas_gabaritos/gabarito_final/Auxiliar%20de%20Servicos%20Gerais%20-%20Fundamental%20Incompleto.pdf','Página única, 30 itens do nível fundamental incompleto','2024-05-08')
  ],
  blueprint:{total:30,minutes:270,choices:4,blocks:['Português · 10 × 4','Matemática · 10 × 3','Atualidades e conhecimentos de Goiás e de Perolândia · 10 × 3'],
   scoring:'Mínimo de 50 pontos em 100. O peso de cada acerto depende da disciplina.',annulled:[],booklet:'Auxiliar de Serviços Gerais · fundamental incompleto'},
  requirements:[
   req('Leitura de notícia, crônica e charge','D02.M03.T01 D02.M01.T02','Anexo IV · Português 1','Identificar o gênero e localizar o fato narrado. Outros textos jornalísticos precisam de treino próprio.'),
   req('Grafia, acento e sinais','D01.M03.T01 D01.M04.T01 D01.M14.T01','Anexo IV · Português 4 a 6','Comparar grafias e justificar o uso de acento e vírgula. Faltam casos especiais.'),
   req('Numeração e proporção','D08.M01.T01 D08.M07.T01 D08.M02.T02','Anexo IV · Matemática 1, 4 e 5','Ler ordens decimais, encontrar a razão por unidade e calcular uma parcela percentual. Ampliar situações de proporção inversa.'),
   req('Tabelas, gráficos e figuras','D08.M08.T02 D08.M08.T01','Anexo IV · Matemática 9 e 10','Identificar grandezas pela legenda e reconhecer figuras. Ampliar a leitura de desenhos espaciais.'),
   req('Atualidades, história e geografia locais','','Quadro 3 e anexo IV · Goiás e Perolândia','Selecionar fontes regionais com a data de corte da seleção antes de elaborar itens.','regional','R')
  ]
 }),
 manifest({
  id:'UFPR23',title:'UFPR · Assistente em Administração · 2023',board:'B23',school:'Médio',year:2023,
  institution:'Universidade Federal do Paraná',role:'Assistente em Administração',scope:'Federal · Paraná',examDate:'2023-07-30',url:ufpr,
  note:'O portal lista o edital e as retificações. O link do edital compilado redirecionou à página geral. Requisitos extraídos do programa oficial, blocos e anulações conferidos no caderno definitivo. Pesos e nota mínima pendentes.',
  documents:[
   source('edital','Edital 99/2023 · referência no índice da PROGEPE',ufpr,'Editais, abertura e retificações. Texto consolidado não confirmado'),
   source('programa','Programa de nível médio e técnico', 'https://progepe.ufpr.br/a/concursos/tecnico/2023_progepe/Conte%C3%BAdo_program%C3%A1tico_NM.pdf','Páginas 1 e 2, conhecimentos gerais e legislação'),
   source('prova','Caderno definitivo 501 · Assistente em Administração',provasUFPR+'501.pdf','Capa, seções da objetiva e notas de anulação nas páginas 7 e 8','2023-08-30'),
   source('gabarito','Provas e gabaritos definitivos',provasUFPR+'progepe2023_provas_definitivo.html','Selecionar Assistente em Administração, caderno 501, questões 25 e 32 marcadas com asterisco','2023-08-30')
  ],
  blueprint:{total:40,minutes:180,choices:5,blocks:['Português · 10','Raciocínio matemático · 10','Informática · 5','Legislação · 5','Conhecimentos específicos · 10'],
   scoring:'O caderno definitivo atribui as questões 25 e 32 a todos os candidatos. Confirmar o mínimo e os pesos no edital antes de simular a nota.',annulled:[25,32],booklet:'501 · Assistente em Administração'},
  requirements:[
   req('Cálculo de variação e regra de três','D08.M02.T02 D08.M07.T01','Programa · p. 1 · Raciocínio matemático','Distinguir a base de cada variação e montar proporções. Outros conteúdos de álgebra ficam pendentes.','partial','U',2),
   req('Médias e leitura de gráficos','D14.M03.T01 D08.M08.T02','Programa · p. 1 · Raciocínio matemático','Comparar uma média simples com uma ponderada e conferir as unidades dos eixos. Falta probabilidade.','partial','U',2),
   req('Arquivos e navegação','D32.M01.T01 D34.M03.T01','Programa · p. 1 · Informática 1 e 2','Trabalhar operações de arquivo e navegação comuns. As diferenças entre Windows 7, 8 e 10 requerem conferência.','partial','U',2),
   req('Processo administrativo federal','D38.M06.T01','Programa · p. 2 · Legislação 2','Lei 9.784/1999. Distinguir o alcance federal de regras locais e conferir a versão pertinente.','partial','U',2),
   req('Conhecimentos específicos do cargo','','Caderno 501 · questões 31 a 40','A seção foi identificada. O vínculo tópico a tópico com o programa do cargo permanece pendente.','pending','U',3)
  ]
 }),
 manifest({
  id:'UFERSA24',title:'UFERSA · Técnico em Contabilidade · 2024',board:'B24',school:'Técnico',year:2024,
  institution:'Universidade Federal Rural do Semi-Árido',role:'Técnico em Contabilidade',scope:'Federal · Rio Grande do Norte',
  examDate:'2024-09-15',url:ufersa+'provas_publicacao.php',
  note:'Caderno 105 de divulgação, em ordem de alternativas diferente das versões individuais. O gabarito final exige consulta pessoal e não foi acessado. O portal indica anulação da questão 22, mas o PDF indica alteração. A lista vazia significa que não há anulação confirmada neste recorte.',
  documents:[
   source('edital','Edital 011/2024 · UFERSA',ufersa+'documentos/EDITAL-V-B-Edital_N%23%23_011%232024_%28Divulgado_no_dia_17_de_Maio_de_2024%29.pdf','Item 2.1.5, cargo 105, e itens 11.2.1 e 11.7. O intervalo de códigos do item 9.1 não inclui 105. Estrutura pelo caderno','2024-05-17'),
   source('retificacao','Retificação de junho',ufersa+'documentos/EDITAL-V-B-Retifica%C3%A7%C3%A3o_do_Edital_N%23%23_011%232024_%28Divulgado_dia_10_de_junho_de_2024%29.pdf','Locais e data de prova','2024-06-10'),
   source('programa','Língua Portuguesa',ufersa+'programas/Lingua_Portuguesa_.pdf','Página 1, itens 1.3 a 1.9','2024-05-07'),
   source('programa','Técnico em Contabilidade',ufersa+'programas/Tecnico_em_Contabilidade_.pdf','Página 1, Contabilidade geral e tributária, itens 4 a 8','2024-05-07'),
   source('prova','Caderno público de consulta · 105',ufersa+'provas/divulgacao/105.pdf','Capa, redação e questões 1 a 50. A ordem de alternativas do exemplar de consulta não corresponde a uma prova aplicada','2024-09-15'),
   source('gabarito','Consulta individual ao gabarito definitivo · acesso restrito',ufersa+'gabaritos.php','Página pública de consulta. O conteúdo individual não foi lido','2024-10-08'),
   source('justificativa','Recurso da questão 22 · cargo 105',ufersa+'resultados/objetiva/justificativas/10522.pdf','Página 1. Divergência entre a denominação do link e a decisão no arquivo','2024-10-08')
  ],
  blueprint:{total:50,minutes:240,choices:4,blocks:['Português · 10','Legislação · 10','Conhecimentos específicos · 30'],
   scoring:'A objetiva vale 10 pontos com igual valor por questão. O tempo inclui a redação, avaliada em separado. Não há confirmação do gabarito individual nem das anulações.',annulled:[],booklet:'105 · exemplar público de consulta'},
  requirements:[
   req('Coesão, coerência e progressão','D02.M04.T01 D02.M04.T02 D02.M05.T01','Programa de Português · 1.4 a 1.6','Acompanhar a referência dos pronomes e a continuidade do assunto entre parágrafos. Faltam outros elementos da construção textual.','partial','U',3),
   req('Informações implícitas','D02.M06.T01','Programa de Português · 1.9','Justificar a inferência a partir de uma pista. O texto de apoio da seleção deve ser consultado na fonte.','partial','U',3),
   req('Patrimônio, fatos e contas','D54.M01.T01 D54.M02.T01','Programa de Contabilidade · itens 4 a 8','Classificar elementos patrimoniais antes de decidir o lançamento. A classificação detalhada e as normas exigem estudo próprio.','partial','U',4),
   req('Produção escrita','D05.M01.T01 D05.M02.T01','11.7 · Redação','Planejar a resposta ao comando e organizar os parágrafos. Não se presume nota oficial.'),
   req('Legislação','','Caderno 105 · questões 11 a 20','Verificar o programa normativo e a data de vigência antes de relacionar leis e artigos.','source','U',5)
  ]
 })
]
