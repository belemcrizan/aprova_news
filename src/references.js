// Materiais de consulta por área. Não constituem atestado de cobertura de edital.
const law=(name,path)=>[name,'https://www.planalto.gov.br/ccivil_03/'+path+'.htm']
const constitution=law('Constituição Federal','constituicao/constituicao')
const privacy=law('Lei Geral de Proteção de Dados','_ato2015-2018/2018/lei/l13709')
const budget=law('Lei 4.320/1964','leis/l4320')
const fiscal=law('Lei de Responsabilidade Fiscal','leis/lcp/lcp101')
const tesouro='https://www.gov.br/tesouronacional/pt-br/contabilidade-e-custos/'
const mcasp=['Tesouro Nacional · MCASP',tesouro+'manuais/manual-de-contabilidade-aplicada-ao-setor-publico-mcasp-1']
const mdf=['Tesouro Nacional · Manual de Demonstrativos Fiscais',tesouro+'manuais/manual-de-demonstrativos-fiscais-mdf']
const nist=['NIST · Definição de computação em nuvem (inglês)','https://csrc.nist.gov/pubs/sp/800/145/final']
const subjects={
 D01:[law('Acordo Ortográfico','_ato2007-2010/2008/decreto/d6583'),['Academia Brasileira de Letras · Vocabulário Ortográfico','https://www.academia.org.br/nossa-lingua/busca-no-vocabulario']],
 D14:[['IBGE · Como interpretar os indicadores de trabalho','https://www.ibge.gov.br/explica/desemprego.php']],
 D17:[['BIPM · Unidades de base do SI (inglês)','https://www.bipm.org/en/measurement-units/si-base-units']],
 D18:[['NASA · Fases da Lua (inglês)','https://science.nasa.gov/moon/moon-phases/']],
 D19:[['IUPAC · Nomenclatura de química orgânica (inglês)','https://iupac.org/what-we-do/books/bluebook/']],
 D20:[['NHGRI · Meiose (inglês)','https://www.genome.gov/genetics-glossary/Meiosis']],
 D21:[['Nações Unidas · Acordo de Paris (inglês)','https://unfccc.int/process-and-meetings/the-paris-agreement']],
 D22:[['Ministério da Saúde · SAMU 192','https://www.gov.br/saude/pt-br/composicao/saes/samu-192']],
 D26:[['IBGE · Biomas brasileiros','https://educa.ibge.gov.br/jovens/conheca-o-brasil/territorio/18307-biomas-brasileiros.html']],
 D32:[['Microsoft · Atalhos no Windows','https://support.microsoft.com/pt-br/windows/atalhos-de-teclado-no-windows-dcc61a57-8ff0-cffe-9796-cb9706c75eec'],
   ['Apple · Atalhos do Mac','https://support.apple.com/pt-br/102650'],
   ['LibreOffice · Teclas de atalho','https://help.libreoffice.org/latest/pt-BR/text/shared/04/01010000.html']],
 D33:[['Google · Compartilhamento de arquivos','https://support.google.com/drive/answer/2494822?hl=pt-BR']],
 D53:[['Banco Central · Plano Real','https://www.bcb.gov.br/controleinflacao/planoreal'],
   ['Banco Central · Sistema Financeiro Nacional','https://www.bcb.gov.br/estabilidadefinanceira/sfn'],
   ['Banco Central · Open Finance','https://www.bcb.gov.br/estabilidadefinanceira/openfinance']],
 D54:[law('Lei das Sociedades por Ações','leis/l6404consol'),['CPC · Pronunciamentos contábeis','https://www.cpc.org.br/CPC/Documentos-Emitidos/Pronunciamentos']],
 D04:[['Manual de Redação da Presidência da República','https://portaldalegislacao-classico.presidencia.gov.br/assets/docs/manual-de-redacao.pdf'],
   law('Decreto 12.002/2024','_ato2023-2026/2024/decreto/d12002'),law('Decreto 9.758/2019','_ato2019-2022/2019/decreto/d9758'),law('LC 95/1998','leis/lcp/lcp95')],
 D30:[constitution],D34:[nist,['IETF · HTTP (inglês)','https://www.rfc-editor.org/rfc/rfc9110.html']],
 D35:[['CERT.br · Cartilha de segurança','https://cartilha.cert.br/fasciculos/'],privacy],
 D36:[privacy,law('Lei de Governo Digital','_ato2019-2022/2021/lei/l14129'),law('Assinaturas eletrônicas','_ato2019-2022/2020/lei/l14063')],
 D37:[constitution],D38:[constitution,law('LINDB','decreto-lei/del4657compilado'),law('Responsabilização de pessoas jurídicas','_ato2011-2014/2013/lei/l12846'),law('Processo administrativo federal','leis/l9784')],
 D39:[law('Código Penal','decreto-lei/del2848compilado')],D40:[law('Código de Processo Penal','decreto-lei/del3689')],
 D41:[constitution],D42:[law('Código Civil','leis/2002/l10406'),law('Código de Processo Civil','_ato2015-2018/2015/lei/l13105')],
 D43:[constitution,law('CLT','decreto-lei/del5452')],D44:[constitution,law('Código Tributário Nacional','leis/l5172compilado')],
 D45:[constitution,law('Conflito de interesses no Poder Executivo federal','_ato2011-2014/2013/lei/l12813'),['Estatuto de São Paulo','https://www.al.sp.gov.br/repositorio/legislacao/lei/1968/lei-10261-28.10.1968.html']],D47:[constitution,law('Agências reguladoras','_ato2019-2022/2019/lei/l13848')],
 D49:[law('Lei de Licitações e Contratos Administrativos','_ato2019-2022/2021/lei/l14133')],
 D50:[law('Política nacional de arquivos','leis/l8159'),
   ['CONARQ · Eliminação de documentos','https://www.gov.br/conarq/pt-br/legislacao-arquivistica/resolucoes-do-conarq/resolucao-no-40-de-9-de-dezembro-de-2014-alterada'],
   ['CONARQ · e-ARQ Brasil','https://bibliotecadigital.mj.gov.br/bitstream/1/6618/2/RES_CONARQ_2022_50.html']],
 D51:[law('Defesa dos usuários dos serviços públicos','_ato2015-2018/2017/lei/l13460'),law('Atendimento prioritário','leis/l10048')],
 D52:[['Guia do Scrum de 2020 (inglês)','https://scrumguides.org/scrum-guide.html']],
 D55:[mcasp,['Tesouro Nacional · PCASP',tesouro+'federacao/plano-de-contas-aplicado-ao-setor-publico-pcasp-1'],mdf,budget,fiscal],
 D56:[constitution,budget,fiscal,mdf,law('Regime fiscal sustentável','leis/lcp/lcp200')],
 D57:[constitution,['TCU · Manual de Auditoria Operacional','https://portal.tcu.gov.br/publicacoes-institucionais/cartilha-manual-ou-tutorial/manual-de-auditoria-operacional']],
 D58:[privacy,law('Lei de Acesso à Informação','_ato2011-2014/2011/lei/l12527')],D59:[constitution],D60:[constitution,law('Lei de Execução Penal','leis/l7210'),law('Código de Processo Penal','decreto-lei/del3689')]
}
export function references(id,sources=[]){
 const subject=id.slice(0,3)
 const num=Number(subject.slice(1))
 const examples=sources.filter(s=>s.mapping.split(';')[0].split('/').some(range=>{
   const [start,end=start]=range.replace(/^D/,'').split('–').map(Number)
   return num>=start&&num<=end
 }))
 return [...(subjects[subject]||[]),...examples.slice(0,2).map(s=>['Referência curricular '+s.id+' · '+s.name,s.url])]
}
