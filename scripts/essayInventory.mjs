// Cada ID recebe uma tipologia predominante, mesmo quando reúne vários gêneros.
import assert from 'node:assert/strict'
import {readFileSync,writeFileSync} from 'node:fs'
import {essayBank} from '../src/essayBank.js'

const groups=[
 ['Resposta curta','FI.D1.P FI.D1.E FI.D2.E FC.D1.P FC.D1.E FC.D2.E M.D1.P T.D1.P T.D1.E S.D1.P S.D1.E SA.D1.P SA.D1.E'],
 ['Explicação matemática','FI.D2.P FI.D3.E FI.D4.E FI.D5.P FI.D6.E FC.D3.E FC.D5.P FC.D6.P M.D2.E'],
 ['Comparação de conceitos','S.D2.P S.D2.E SA.D2.P SA.D2.E'],
 ['Interpretação e síntese','FI.D6.P FC.D4.P FC.D4.E FC.D6.E M.D2.P M.D3.E M.D4.P M.D7.E'],
 ['Exposição e comunicação funcional','FI.D3.P FI.D4.P FI.D5.E FC.D2.P FC.D3.P FC.D7.E M.D3.P T.D2.P S.D3.P'],
 ['Argumentação','M.D4.E M.D6.P M.D7.P S.D4.P'],
 ['Resposta técnica por subitens','T.D3.P T.D4.E T.D5.E SA.D3.P RFB.auditor.A.1 RFB.auditor.B.1 RFB.analista.B.1'],
 ['Estudo de caso e gestão','FI.D7.P FI.D7.E FC.D5.E FC.D7.P T.D6.P T.D7.P S.D7.P SA.D5.E RFB.analista.A.1'],
 ['Análise documental e dados','M.D1.E M.D5.P M.D5.E M.D6.E T.D6.E S.D5.P SA.D5.P SA.D6.E'],
 ['Fundamentação jurídica','S.D3.E S.D6.E RFB.auditor.A.2 RFB.auditor.B.2'],
 ['Resolução quantitativa ou contábil','T.D3.E T.D5.P S.D5.E SA.D3.E SA.D6.P'],
 ['Relatório, parecer ou nota técnica','T.D2.E T.D4.P T.D7.E S.D4.E S.D6.P SA.D4.P SA.D4.E'],
 ['Problema multidisciplinar','S.D7.E SA.D7.P SA.D7.E']
]
const category=new Map()
for(const [label,ids] of groups)for(const id of ids.split(' ')){
 assert.ok(!category.has(id),'Classificação duplicada em '+id)
 category.set(id,label)
}
assert.equal(category.size,essayBank.length)
const lengthHint={FI:'1 a 4 frases',FC:'4 a 10 linhas',M:'10 a 25 linhas',T:'10 a 30 linhas',S:'15 a 40 linhas',SA:'livre'}
const bands=Object.keys(lengthHint)
const rows=[['id','versao','faixa','nivel','modo','tipologia','genero','topico','titulo','contexto','sugestao_de_treino','cargo','caderno','ordem','pedidos','criterios','pontos','pesos_essenciais_com_asterisco','escala_auxiliar','exemplos','fonte','url','marco','revisao_externa']]
const describe=r=>r.map(c=>c.label+' '+c.points+(c.critical?'*':'')).join(' | ')
const rank=q=>q.mode==='rfb'?1000+(q.role==='auditor'?0:10)+(q.form==='A'?0:5)+q.order:
 bands.indexOf(q.band)*20+q.level*2+(q.mode==='exam'?1:0)
for(const q of [...essayBank].sort((a,b)=>rank(a)-rank(b))){
 assert.ok(category.has(q.id),q.id)
 const total=q.criteria.reduce((sum,c)=>sum+c.points,0)
 const examples=[q.model,q.partial,q.poor].filter(Boolean).length
 rows.push([q.id,q.version,q.band,'D'+q.level,q.mode,category.get(q.id),q.genre,q.topicId,q.title,q.context,
 q.mode==='rfb'?'livre':lengthHint[q.band],q.role,q.form,q.order,q.steps.length,q.criteria.length,total,
 describe(q.criteria),q.referenceScale?describe(q.referenceScale):'',examples,q.source?.title,q.source?.url,q.source?.asOf,'pendente'])
}
const escape=value=>'"'+String(value??'').replaceAll('"','""')+'"'
const output=rows.map(row=>row.map(escape).join(',')).join('\n')+'\n'
const file=new URL('../docs/ESCRITA_07.csv',import.meta.url)
if(process.argv.includes('--check'))assert.ok(readFileSync(file,'utf8')===output,'Execute node scripts/essayInventory.mjs')
else writeFileSync(file,output)
console.log(essayBank.length,'propostas,',groups.length,'tipologias,',new Set(essayBank.map(q=>q.topicId)).size,'subtópicos')
