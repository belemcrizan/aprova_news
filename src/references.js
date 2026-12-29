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
 D04:[['Manual de Redação da Presidência da República','https://portaldalegislacao.presidencia.gov.br/assets/docs/manual-de-redacao.pdf'],
   law('Decreto 9.758/2019','_ato2019-2022/2019/decreto/d9758'),law('LC 95/1998','leis/lcp/lcp95')],
 D30:[constitution],D34:[nist,['IETF · HTTP (inglês)','https://www.rfc-editor.org/rfc/rfc9110.html']],
 D35:[['CERT.br · Cartilha de segurança','https://cartilha.cert.br/fasciculos/'],privacy],
 D36:[privacy,law('Lei de Governo Digital','_ato2019-2022/2021/lei/l14129'),law('Assinaturas eletrônicas','_ato2019-2022/2020/lei/l14063')],
 D37:[constitution],D38:[constitution,law('Processo administrativo federal','leis/l9784')],
 D39:[law('Código Penal','decreto-lei/del2848compilado')],D40:[law('Código de Processo Penal','decreto-lei/del3689')],
 D41:[constitution],D42:[law('Código Civil','leis/2002/l10406'),law('Código de Processo Civil','_ato2015-2018/2015/lei/l13105')],
 D43:[constitution,law('CLT','decreto-lei/del5452')],D44:[constitution,law('Código Tributário Nacional','leis/l5172compilado')],
 D45:[constitution],D47:[constitution,law('Agências reguladoras','_ato2019-2022/2019/lei/l13848')],
 D49:[law('Lei de Licitações e Contratos Administrativos','_ato2019-2022/2021/lei/l14133')],
 D50:[law('Política nacional de arquivos','leis/l8159'),
   ['CONARQ · Eliminação de documentos','https://www.gov.br/conarq/pt-br/legislacao-arquivistica/resolucoes-do-conarq/resolucao-no-40-de-9-de-dezembro-de-2014-alterada'],
   ['CONARQ · e-ARQ Brasil','https://bibliotecadigital.mj.gov.br/bitstream/1/6618/2/RES_CONARQ_2022_50.html']],
 D51:[law('Defesa dos usuários dos serviços públicos','_ato2015-2018/2017/lei/l13460'),law('Atendimento prioritário','leis/l10048')],
 D52:[['Guia do Scrum de 2020 (inglês)','https://scrumguides.org/scrum-guide.html']],
 D55:[mcasp,['Tesouro Nacional · PCASP',tesouro+'federacao/plano-de-contas-aplicado-ao-setor-publico-pcasp-1'],mdf,budget,fiscal],
 D56:[constitution,budget,fiscal,mdf],
 D57:[constitution,['TCU · Manual de Auditoria Operacional','https://portal.tcu.gov.br/publicacoes-institucionais/cartilha-manual-ou-tutorial/manual-de-auditoria-operacional']],
 D58:[privacy,law('Lei de Acesso à Informação','_ato2011-2014/2011/lei/l12527')],D59:[constitution],D60:[constitution]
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
