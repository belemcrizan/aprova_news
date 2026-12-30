// Vínculos editoriais da edição 0.6. A identificação S mantém os requisitos R da versão 1 intactos.
// Um assunto também pode pertencer a um plano antigo. O conjunto de cada simulado continua com 20 famílias.
function section(id,n,document,title,locator,topics,note){
 return {id:id+'.S'+n,title,locator,topics:topics.split(' '),note,documentId:id+'.D'+document,status:'partial',scope:'U'}
}
export const extraLinks={
 TJDFT22:[
  section('TJDFT22',1,1,'Língua Portuguesa · construção do sentido','p. 52 · Língua Portuguesa','D02.M01.T02 D01.M15.T01 D01.M08.T02 D01.M11.T03 D01.M12.T01 D01.M13.T03 D01.M14.T02 D02.M06.T01','Identificar condições, modalidade, paralelismo, concordância, crase, efeito de vírgulas e pressupostos.'),
  section('TJDFT22',2,1,'Ética e decisões funcionais','p. 52 · Ética no serviço público','D58.M01.T01 D58.M02.T01 D58.M02.T03','Analisar condutas e distinguir interesse privado de interesse público. Não esgota o código do tribunal.'),
  section('TJDFT22',3,1,'Gestão pública e de pessoas','p. 53 · Noções de Administração de Recursos Humanos e Gestão Pública','D46.M04.T01 D47.M01.T01 D47.M05.T01 D48.M01.T01 D48.M02.T01 D48.M03.T01 D48.M04.T01','Examinar indicadores, modelos, avaliação, capacitação e mudança.'),
  section('TJDFT22',4,1,'Organização e atos administrativos','p. 53 · Noções de Direito Administrativo','D38.M02.T01 D38.M03.T01','Distinguir desconcentração e descentralização e identificar elementos do ato.')
 ],
 RFB22:[
  section('RFB22',1,1,'Português e inglês','p. 32 · Módulo I · Língua Portuguesa e Língua Inglesa','D01.M15.T03 D01.M12.T01 D01.M15.T01 D06.M03.T01 D06.M04.T02 D06.M05.T02','Verificar sentido, concordância, vocabulário, referências e inferências.'),
  section('RFB22',2,1,'Lógica e estatística','p. 32 · Módulo I · Raciocínio Lógico-Matemático e Estatística','D10.M04.T01 D14.M03.T01 D13.M02.T01 D14.M04.T01','Verificar conclusões e medir posição, dispersão e probabilidade.'),
  section('RFB22',3,1,'Contabilidade geral','pp. 32 e 33 · Módulo I · Contabilidade Geral','D54.M01.T01 D54.M02.T01 D54.M05.T01','Interpretar patrimônio, registros e regime de competência.'),
  section('RFB22',4,1,'Gestão e governança','p. 33 · Administração Geral e Pública','D46.M02.T02 D46.M04.T01 D47.M02.T01','Relacionar decisões e indicadores com a prestação de contas.'),
  section('RFB22',5,1,'Fluência em dados','p. 33 · Fluência em dados','D36.M01.T01 D36.M01.T02 D36.M02.T01 D36.M03.T01','Avaliar dados, representação, comparabilidade e generalização.')
 ],
 SEFMG22:[
  section('SEFMG22',1,1,'Português e raciocínio','p. 36 · Anexo II · Módulo I','D02.M02.T02 D02.M08.T03 D02.M08.T04 D10.M04.T01 D10.M01.T01 D10.M03.T01 D10.M05.T01','Analisar construção das mensagens e testar deduções.'),
  section('SEFMG22',2,1,'Direito Administrativo e Constitucional','pp. 37 e 38 · Módulo II','D38.M03.T01 D38.M03.T02 D37.M01.T01','Reconhecer elementos do ato, efeitos da invalidação e sentido de reforma constitucional.'),
  section('SEFMG22',3,1,'Contabilidade','p. 40 · Módulo III · Contabilidade geral','D54.M01.T01 D54.M02.T01 D54.M04.T01 D54.M05.T01','Classificar alterações patrimoniais, demonstrações e registros.'),
  section('SEFMG22',4,1,'Economia e matemática financeira','p. 40 · Módulo III · Economia e Matemática Financeira','D53.M01.T01 D12.M01.T01 D12.M02.T01 D12.M03.T01 D12.M04.T01 D12.M05.T01','Analisar equilíbrio de mercado, taxas, capitais, descontos, amortização e valor presente.')
 ],
 PEROLANDIA24:[
  section('PEROLANDIA24',1,1,'Língua Portuguesa','p. 28 · Anexo IV · Português 1 a 10','D02.M03.T01 D02.M01.T02 D01.M03.T01 D01.M04.T01 D01.M14.T01 D01.M15.T01 D02.M08.T03 D01.M07.T02 D01.M08.T02 D01.M12.T01','Ler notícias, localizar informações e comparar sentidos e grafias.'),
  section('PEROLANDIA24',2,1,'Cálculo, formas e medidas','p. 28 · Anexo IV · Matemática 1 a 10','D08.M01.T01 D08.M02.T01 D08.M02.T02 D08.M04.T01 D08.M06.T01 D08.M06.T02 D08.M06.T03 D08.M07.T01 D08.M08.T02 D08.M08.T01','Resolver problemas com números, proporções, grandezas, tabelas e geometria.')
 ],
 UFPR23:[
  section('UFPR23',1,3,'Português','Caderno 501 · questões 1 a 10','D01.M13.T03 D02.M08.T03 D02.M01.T02 D01.M15.T01 D01.M08.T03 D01.M07.T02 D01.M03.T01','Ler informações e reconstruir sentido, referência, grafia e reescrita.'),
  section('UFPR23',2,3,'Raciocínio matemático','Caderno 501 · questões 11 a 20','D08.M02.T02 D08.M07.T01 D09.M07.T01 D14.M03.T01 D09.M04.T01 D09.M05.T01 D08.M08.T02 D09.M03.T02','Usar proporções, variação de preços, média, volume, geometria, sequência e gráfico.'),
  section('UFPR23',3,3,'Informática','Caderno 501 · questões 21 a 24','D35.M02.T01 D32.M01.T01 D33.M03.T01 D32.M03.T01','Identificar ameaças digitais e operações com pastas, documentos e planilhas.'),
  section('UFPR23',4,3,'Processo administrativo','Caderno 501 · questão 26','D38.M06.T01','Delimitar competências indelegáveis em processo administrativo federal.')
 ],
 UFERSA24:[
  section('UFERSA24',1,3,'Português','Programa · itens 1.1 a 1.10 e 2.1 a 2.6','D02.M04.T01 D02.M04.T02 D02.M05.T01 D02.M06.T01 D02.M03.T01 D02.M08.T04 D02.M08.T05 D01.M12.T02 D01.M14.T03 D01.M15.T01','Relacionar gênero, coesão, discurso relatado e escolha linguística.'),
  section('UFERSA24',2,4,'Contabilidade geral e tributária','Programa · p. 1 · itens 4 a 8, 12 e 15','D54.M01.T01 D54.M02.T01 D54.M03.T01 D54.M05.T01 D54.M05.T02','Mensurar ativos, registrar operações e conferir efeitos líquidos.'),
  section('UFERSA24',3,4,'Contabilidade pública','Programa · p. 2 · itens 3, 5, 6 e 10 a 15','D55.M01.T01 D55.M02.T01 D55.M03.T01 D55.M04.T01 D55.M04.T02','Separar naturezas de informação, reconhecer ativos e comparar demonstrativos.')
 ]
}
