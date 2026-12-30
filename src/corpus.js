// Referências históricas dos simulados. Nenhuma questão ou resposta oficial é importada.
// Ano no ID é o do edital de abertura. Números dos itens autorais têm sequência própria.
const checked='2026-12-29'
const fgv='https://conhecimento.fgv.br/sites/default/files/concursos/'
const ufg='https://sistemas.institutoverbena.ufg.br/2025/prefeitura-flores-goias/sistema/'
const prf='https://cdn.cebraspe.org.br/concursos/PRF_18/arquivos/'
function source(type,title,url,locator,published=null){
 return {type,title,url,locator,published,verifiedAt:checked,rights:'Referência e mapeamento. Sem autorização de reprodução presumida.',hash:null}
}
function req(title,topics,locator,note,status='partial',scope='U'){
 return {title,topics:topics?topics.split(' '):[],locator,note,status,scope}
}
function manifest(data){
 const {id}=data
 const documents=data.documents.map((doc,i)=>({...doc,id:id+'.D'+(i+1)}))
 const requirements=data.requirements.map((r,i)=>({...r,id:id+'.R'+(i+1),documentId:documents[0].id}))
 return {...data,documents,requirements,version:1,verifiedAt:checked,analyst:'Codex · leitura assistida de documentos públicos',review:'pending',topics:[...new Set(requirements.flatMap(r=>r.topics))]}
}
export const corpus=[
 manifest({
  id:'FLORES24',title:'Flores de Goiás · Vigia · prova de 2025',board:'B21',school:'Fundamental completo',year:2024,
  institution:'Prefeitura de Flores de Goiás',role:'Vigia',scope:'Municipal · Goiás',examDate:'2025-06-15',
  url:'https://sistemas.institutoverbena.ufg.br/2025/prefeitura-flores-goias/',
  note:'Português e Matemática do fundamental completo. Faltam os conteúdos regionais. O portal identifica o complemento 4 como 2025 e o cabeçalho do arquivo registra 2024. A alteração é documental, posterior à prova.',
  documents:[
   source('edital','Edital 01/2024 · consolidado EC 4',ufg+'arquivos/editais/EDITAL_CONSOLIDADO_EC4_FLORES_.pdf','Quadro 4, itens 7.2.1 e 12.6.2 e anexo IV, pp. 50–51','2025-07-23'),
   source('retificacao','Complemento 1',ufg+'arquivos/editais/EDITAL_COMPLEMENTAR.N.01_FLORES_assinado.pdf','Histórico do certame','2025-03-24'),
   source('retificacao','Complemento 2',ufg+'arquivos/editais/EDITAL_COMPLEMENTAR_N.02_Flores.pdf','Anexo II, vagas','2025-04-24'),
   source('retificacao','Complemento 3',ufg+'arquivos/anexos/EDITAL_COMPLEMENTAR_N.03_Flores.pdf','Histórico do certame','2025-05-13'),
   source('retificacao','Complemento 4',ufg+'arquivos/editais/EDITAL_COMPLEMENTAR_N.04_Flores.pdf','Item 10.6 e demais referências documentais','2025-07-23'),
   source('prova','Caderno · fundamental completo',ufg+'provas_gabaritos/prova/caderno%20fundamental%20completo.pdf','Capa e questões 1 a 20'),
   source('gabarito','Gabarito final · fundamental completo',ufg+'provas_gabaritos/gabarito_final/fundamental%20completo%20final.pdf','Página única, cargos que incluem Vigia','2025-06-26')
  ],
  blueprint:{total:30,minutes:240,choices:4,blocks:['Português · 10 × 4','Matemática · 10 × 3','Conhecimentos gerais e regionais · 10 × 3'],
   scoring:'Mínimo de 50 em 100. Branco, rasura ou dupla marcação valem zero. Anulação pontua para todos.',annulled:[],booklet:'Fundamental completo · manhã'},
  requirements:[
   req('Leitura jornalística','D02.M01.T02','Anexo IV · Português 1','Leitura de notícia. Faltam outros gêneros jornalísticos neste recorte.'),
   req('Relações de sentido','D01.M15.T01 D02.M08.T03','Anexo IV · Português 2 e 3','Sinonímia e sentido figurado. Ampliar o contraste com antônimos.'),
   req('Ortografia, acentos e pontuação','D01.M03.T01 D01.M04.T01 D01.M14.T01','Anexo IV · Português 4–6','Grafia, tonicidade e função de sinais. O treino não esgota as regras.'),
   req('Classes, flexões e concordância','D01.M07.T02 D01.M08.T01 D01.M12.T01','Anexo IV · Português 7–9','Retomada pronominal, forma verbal e concordância. Faltam as demais classes.'),
   req('Variação de registro','D02.M08.T05','Anexo IV · Português 10','O foco é adequação à situação de uso. Outras dimensões de variação ficam pendentes.'),
   req('Valor de posição na base dez','D08.M01.T01','Anexo IV · Matemática 1','O valor de cada algarismo depende da ordem ocupada.','full'),
   req('Números e operações','D08.M04.T01 D08.M02.T01','Anexo IV · Matemática 2 e 3','Comparação de racionais e ordem das operações. Faltam irracionais.'),
   req('Proporção, regra de três e porcentagem','D08.M02.T02 D08.M07.T01','Anexo IV · Matemática 4 e 5','Razão unitária e cálculo de porcentagem. Ampliar situações inversas.'),
   req('Álgebra e sistemas','D09.M02.T01 D09.M08.T01','Anexo IV · Matemática 6 e 7','Equação quadrática e sistema linear. Outros casos algébricos precisam de itens.'),
   req('Medidas e geometria','D08.M06.T02 D09.M05.T01','Anexo IV · Matemática 8 e 10','Tempo e triângulo retângulo. Faltam figuras espaciais e outras grandezas.'),
   req('Ler dados em tabelas e gráficos','D08.M08.T02','Anexo IV · Matemática 9','A habilidade envolve identificar unidade e comparar valores.','full'),
   req('Goiás e Flores de Goiás','','Anexo IV · Conhecimentos locais 1–8','É preciso validar o acervo estadual e municipal. A disciplina geral não comprova o recorte local.','pending','R')
  ]
 }),
 manifest({
  id:'IBGE25',title:'IBGE · Agente de Pesquisas e Mapeamento · prova de 2026',board:'B02',school:'Médio',year:2025,
  institution:'Instituto Brasileiro de Geografia e Estatística',role:'Agente de Pesquisas e Mapeamento',scope:'Federal · processo seletivo simplificado',examDate:'2026-03-01',
  url:'https://conhecimento.fgv.br/concursos/pssibge25/4',
  note:'O portal vincula o gabarito ao edital 04/2025. O cabeçalho do gabarito indica 04/2026. Cargo, tipo e aplicação conferem. A divergência fica registrada para revisão. O recorte omite Ética e parte do programa.',
  documents:[
   source('edital','Edital 04/2025 · versão de 10/12/2025',fgv+'pss_apm_2025_minuta_edital_v1.8-final_14.11-retificado-2.pdf','Itens 10, 11 e anexo II, pp. 62–63','2025-12-10'),
   source('retificacao','Primeira retificação',fgv+'1a-retificacao-ibge-25-apm-vf.pdf','Item 3.7 e alterações','2025-12-05'),
   source('retificacao','Segunda retificação',fgv+'2a-retificacao-ibge-25-apm-v.publicacao-1.pdf','Prazos e data da prova','2025-12-10'),
   source('prova','Caderno APM · tipo 1',fgv+'agente-de-pesquisa-e-mapeamento-apm-tipo-1.pdf','Capa e blocos das questões 1 a 55','2026-03-03'),
   source('gabarito','Gabarito definitivo APM',fgv+'gabarito-definitivo-ibge-apm.pdf','Página única, tipo 1, manhã','2026-04-06')
  ],
  blueprint:{total:60,minutes:180,choices:5,blocks:['Português · 20','Geografia · 15','Raciocínio lógico e matemático · 15','Informática · 5','Ética · 5'],
   scoring:'Um ponto por acerto. São necessários 18 no total e ao menos um por disciplina. A anulação atribui o ponto a todos.',annulled:[54],booklet:'APM · tipo 1 · manhã'},
  requirements:[
   req('Compreensão e organização textual','D02.M02.T01 D02.M02.T02','Anexo II · Português 1–6','Tema e sequência predominante. Outros gêneros precisam de amostras.'),
   req('Reescrita e crase','D01.M15.T03 D01.M13.T03','Anexo II · Português 8 e 26','Alcance da negação e regência. Faltam outros padrões de reescrita.'),
   req('Leitura de escala cartográfica','D25.M01.T01','Anexo II · Geografia 1.3','O objetivo inclui escala e interpretação de distâncias.','full'),
   req('População e articulação do território','D25.M03.T01 D26.M03.T01 D26.M04.T01 D26.M04.T02','Anexo II · Geografia 3 e 4','Fluxos urbanos, migração e distribuição das atividades. Ampliar o espaço agrário.'),
   req('Divisão política e administrativa','D26.M01.T01','Anexo II · Geografia 5','Recortes territoriais brasileiros. Falta aprofundar a formação histórica.'),
   req('Proposições, conectivos e quantificadores','D10.M02.T03 D10.M03.T01 D10.M04.T01','Anexo II · Raciocínio 1','Uso de condicionais e quantificadores. Faltam outros conectivos e predicados.'),
   req('Unidades, tabelas e escalas','D08.M06.T01 D16.M01.T01','Anexo II · Raciocínio 5 e 8','Capacidade e leitura de dados. Faltam outras grandezas.'),
   req('Contagem e probabilidade','D13.M01.T01 D13.M02.T01','Anexo II · Raciocínio 10','Restrições de contagem e eventos equiprováveis. Ampliar probabilidade.'),
   req('Manipulação de arquivos e documentos','D32.M01.T01 D32.M02.T01 D32.M03.T01','Anexo II · Informática 1.1–1.3','Exemplos no Windows e no Microsoft 365. Faltam apresentações.','partial','C'),
   req('Ética institucional','','Anexo II · Ética no Serviço Público','O código da instituição exige verificação de versão e revisão específica.','pending','R')
  ]
 }),
 manifest({
  id:'CAMARA23',title:'Câmara dos Deputados · Técnica Legislativa · manhã de 2023',board:'B02',school:'Superior',year:2023,
  institution:'Câmara dos Deputados',role:'Analista Legislativo · Técnica Legislativa',scope:'Federal · Legislativo',examDate:'2023-12-10',
  url:'https://conhecimento.fgv.br/concursos/cdeputados23/3',
  note:'O recorte cobre parte dos conhecimentos gerais da manhã. A prova discursiva compartilhava o horário. Os 70 itens específicos do turno da tarde e a avaliação de escrita não são simulados aqui.',
  documents:[
   source('edital','Edital 3/2023 · versão retificada',fgv+'cdep-edital-3-1a-retificacao-tecnica-legislativa-vf.pdf','Itens 9–11 e 15.3.4, anexo I, pp. 23–24','2023-10-03'),
   source('retificacao','Edital 7/2023',fgv+'cdep-edital-7-retificacao-do-edital-3-tecnica-legislativa-final-1.pdf','Retificação 4, nova matriz do item 10.1','2023-10-03'),
   source('prova','Caderno CNS301 · manhã · tipo 2',fgv+'cns301-analista-legislativo-tecnica-legislativacns301-tipo-2.pdf','Blocos 1–20 e 41–60','2023-12-11'),
   source('gabarito','Gabarito definitivo · manhã',fgv+'camara-dos-deputados-gabaritos-definitivos-para-publicacao-edital-3-manha.pdf','Página única, tipo 2','2024-01-09')
  ],
  blueprint:{total:60,minutes:240,choices:5,blocks:['Português · 15','Inglês · 5','Constitucional · 10','Administrativo · 10','Raciocínio lógico · 10','Informática e dados · 10'],
   scoring:'Um ponto por acerto na manhã e mínimo de 30. Anulação pontua para todos. À tarde, 70 itens de 1,5 ponto e mínimo de 52,5. Há critérios adicionais para a discursiva.',annulled:[43,44,57],booklet:'CNS301 · tipo 2 · manhã'},
  requirements:[
   req('Coesão, estrutura e pressupostos','D01.M11.T01 D01.M14.T02 D02.M04.T02 D02.M05.T02 D02.M06.T01','Anexo I · Português 1, 2 e 6','Encadeamento, construção da frase e inferência. Faltam outros fenômenos gramaticais.'),
   req('Leitura em inglês','D06.M01.T02 D06.M03.T01 D06.M04.T01 D06.M04.T02 D06.M05.T01','Anexo I · Inglês 1 e 2','Condições, conectores, retomada e localização de informação. Ampliar a variedade de textos.','partial','C'),
   req('Tabelas de verdade e equivalências','D10.M02.T04 D10.M03.T02','Anexo I · Raciocínio 3.2 e 3.3','São objetivos de construir combinações e testar equivalência.','full'),
   req('Relações hipotéticas e restrições','D10.M05.T01 D11.M02.T01 D11.M02.T02 D11.M04.T02','Anexo I · Raciocínio 5 e 6','Ordenação, trajetos e consistência de afirmações. Outras representações requerem revisão.'),
   req('Hardware e segurança','D31.M01.T01 D35.M01.T01','Anexo I · Informática 1 e 6','Volatilidade da memória e objetivos de segurança. Faltam outros componentes.','partial','C'),
   req('Indicadores e transformações de dados','D16.M03.T01 D16.M04.T01','Anexo I · Informática 7','Bases de cálculo e junções. Faltam outros atributos e transformações.','partial','C'),
   req('Direito constitucional e administrativo','','Anexo I · Conhecimentos gerais','Duas disciplinas ainda sem vínculo validado neste recorte histórico.','unmapped','C'),
   req('Regimentos legislativos','','Anexo I · Específicos da tarde','Matéria institucional, exige edição do regimento aplicável ao concurso.','pending','R')
  ]
 }),
 manifest({
  id:'PRF18',title:'PRF · Polícia Rodoviária Federal · prova de 2019',board:'B01',school:'Superior',year:2018,
  institution:'Polícia Rodoviária Federal',role:'Policial Rodoviário Federal',scope:'Federal · conhecimentos transversais do bloco I',examDate:'2019-02-03',
  url:'https://cdn.cebraspe.org.br/concursos/PRF_18/',
  note:'Estude quatro disciplinas do bloco I. Os itens de julgamento avaliam uma resposta proposta. A seleção não cobre as demais disciplinas nem reproduz as etapas profissionais.',
  documents:[
   source('edital','Edital 1/2018',prf+'ED_1_PRF_2018_ABT.PDF','Itens 8, 9.11, 9.12.7 e 23.2.1, pp. 37–38','2018-11-28'),
   source('retificacao','Edital 2/2018',prf+'ED_2_PRF_2018_RET2.PDF','Item 4 e subitens 6.2.1.1 e 10.6.1','2018-11-28'),
   source('retificacao','Edital 3/2019',prf+'ED_3_PRF_2018_RET_OBJETOS_DE_AVALIACAO.PDF','Legislação especial do bloco III','2019-01-16'),
   source('retificacao','Edital 5/2019',prf+'ED_5_PRF_2018_RET.PDF','Itens 19 e 20','2019-01-31'),
   source('prova','Prova objetiva · matriz 440',prf+'440_PRF_001_00_PAG_9.PDF','Bloco I, itens 1 a 50','2019-02-06'),
   source('gabarito','Gabaritos definitivos · matriz 440',prf+'GAB_DEFINITIVO_MATRIZ_440_PRF_001_00_PAG_9.PDF','Página única, matriz 440_PRF_001_00_Pag 9','2019-02-28'),
   source('rubrica','Padrão definitivo da discursiva',prf+'PRF_18___PADRO_DE_RESPOSTAS_DEFINITIVO.PDF','Página única, referência da etapa escrita','2019-03-01')
  ],
  blueprint:{total:120,minutes:270,choices:2,blocks:['Bloco I · 50','Bloco II · 40','Bloco III · 30'],
   scoring:'Julgamento com +1, −1 ou zero em branco ou marcação dupla. Mínimos líquidos de 10, 12 e 6 nos blocos e 48 no total. Anulação pontua para todos. Tempo compartilhado com a discursiva.',annulled:[3,31,33,61,62,72,73,75,83,91,109,113],booklet:'440_PRF_001_00_Pag 9'},
  requirements:[
   req('Gêneros e reescrita','D02.M03.T01 D01.M08.T03','Bloco I · Português 2 e 6','Propósito comunicativo e transformação de voz. Outros tipos de reescrita ficam pendentes.'),
   req('Estrutura e norma escrita','D01.M10.T06 D01.M12.T02 D01.M13.T04','Bloco I · Português 5.4, 5.5 e 5.7','Vocativo, concordância nominal e crase. Ampliar casos e exceções.'),
   req('Funções e sequências','D09.M03.T01 D09.M03.T02 D09.M04.T01','Bloco I · Raciocínio 2 e 5','Composição, modelo afim e progressão. Faltam funções logarítmicas.'),
   req('Conjuntos e descrição de dados','D10.M01.T01 D14.M03.T01 D14.M04.T01','Bloco I · Raciocínio 7 e 8','Contagens, médias e dispersão. Faltam outras representações.'),
   req('Áreas e volumes','D09.M07.T01','Bloco I · Raciocínio 10.1','Volume de prismas. Ampliar para superfícies e outros sólidos.'),
   req('Rede, correio e nuvem','D33.M01.T01 D34.M04.T01 D34.M02.T02 D35.M02.T01','Bloco I · Informática 1–5','Proteção, acesso e serviços de rede. É um programa histórico. Conferir versões em edital novo.','partial','C'),
   req('Cinemática e energia','D18.M01.T01 D18.M02.T01 D18.M03.T01','Bloco I · Física 1 e 3–7','Vetores, deslocamento e energia. Ampliar situações com atrito.','partial','C'),
   req('Conservação do momento em colisão isolada','D18.M03.T02','Bloco I · Física 8 e 9','A habilidade contém a hipótese de isolamento e o balanço vetorial.','full','C'),
   req('Ética e geopolítica','','Bloco I · Ética e Geopolítica Brasileira','Pendente confrontar recorte da época com conteúdos atuais.','unmapped','C'),
   req('Etapa de formação profissional','','Item 8 · formação profissional','A capacitação para o exercício do cargo está fora da proposta transversal.','excluded','X')
  ]
 })
]

// Exclusivo do compilador local. A origem associa a habilidade ao programa,
// sem inferir que a questão tenha sido aplicada nem usar o gabarito da banca.
export function documentaryItems(text,registry=corpus,source='documental.banco'){
 const ids=new Set(),prompts=new Set(),items=[]
 for(const [n,line] of text.split(/\r?\n/).entries()){
  if(!line.trim())continue
  const fields=line.split('|').map(s=>s.trim())
  const [ref,topicId,lv,skill,levelReason,prompt,correct,a,b,c,d,reason,...distractions]=fields
  const [corpusId,number]=ref.split('.'),exam=registry.find(e=>e.id===corpusId)
  const requirement=exam?.requirements.find(r=>r.topics.includes(topicId))
  const options=[correct,a,b,c,d],level=Number(lv)
  const key=prompt?.normalize('NFC').toLocaleLowerCase('pt-BR').replace(/\s+/g,' ')
  const id=topicId+'.DOC.'+ref
  if(fields.length!==16||fields.some(x=>!x||/<\/script/i.test(x))||!requirement||
    !/^[A-Z]+\d{2}\.\d{2}$/.test(ref)||number==='00'||!/^[1-7]$/.test(lv)||
    ids.has(ref)||prompts.has(key)||new Set(options.map(s=>s.normalize('NFC'))).size!==5||
    new Set(distractions).size!==4)throw Error(source+' linha '+(n+1)+' inválida ou repetida')
  ids.add(ref);prompts.add(key)
  items.push({id,topicId,module:topicId.slice(0,7),objective:topicId+'.O1',family:topicId,revision:1,
   source,corpusId,requirementId:requirement.id,skill,levelReason,level,prompt,
   options,reason,distractions,bank:'simulado',review:'pending'})
 }
 return items
}
