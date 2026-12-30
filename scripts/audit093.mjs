// Manifestos reproduzíveis. O gerador registra vínculos, dados e formas de uso,
// sem copiar imagens para o build ou conferir créditos por navegação.
import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import {readFileSync,writeFileSync} from 'node:fs'
import {catalog} from '../src/catalog.js'
import {art093,artLabels093} from '../src/art093.js'
import {depthData} from '../src/depthData.js'
import {scenes093} from '../src/scenes093.js'
import {labs093,lab093} from '../src/labs093.js'
import {nav093,pictograms093,percent093} from '../src/visual093.js'
import {vary} from '../src/school092.js'

const save=(file,s)=>process.argv.includes('--check')?assert.equal(readFileSync(file,'utf8')===s,true,file):writeFileSync(file,s)
const hash=data=>createHash('sha256').update(data).digest('hex')
const csv=rows=>rows.map(row=>row.map(s=>'"'+String(s??'').replaceAll('"','""')+'"').join(',')).join('\n')+'\n'
const {axes,disciplines,modules}=catalog
const labData={...labs093,[percent093]:{title:'Aumento e desconto',kind:'Saldos',source:null}}
const assets=[['id','versão','papel','objetivo ou rota','título / motivo','formato','dimensões','arte ou dados de origem','bytes de referência','sha256','alternativa','descrição ou dados equivalentes','fases','proveniência','direitos e limites','fonte de conteúdo','consulta','revisão']]
const linked=[['eixo','matéria','módulo','tópico','objetivo','visualização dos dois exemplos existentes','sha256 dos pares','quadro próprio','laboratório','decisão de uso','revisão']]
const bytes=[],fingerprints=new Set(),special=new Set()
function asset(role,id,title,data,path,kind,size='',source=null){
 const decoration=role==='capa'||role==='eixo',nav=role==='atalho'
 const sha=hash(data)
 assert.ok(!fingerprints.has(sha),id)
 fingerprints.add(sha)
 if(decoration||nav){
   assert.doesNotMatch(data,/<(?:script|foreignObject|use|image|a|style)\b|\bon\w+=|href=|url\(|javascript:/i)
   assert.ok(Buffer.byteLength(data)<(nav?1024:12000))
   if(decoration)bytes.push(Buffer.byteLength(data))
 }else{
   special.add(id)
   assert.ok(Object.hasOwn(depthData,id),id)
 }
 if(source)assert.ok(new URL(source.url).protocol==='https:')
 assets.push(['V.'+role+'.'+id,1,role,id,title,kind,size,path,Buffer.byteLength(data),sha,
   decoration?'alt vazio':nav?'aria-hidden':'texto visível',
   decoration?'nome + ação':nav?'nome do link':role==='quadro'?'rows + headers + solução':'modelo + etapas + valores',
   nav?'navegação':decoration?'orientação':role==='quadro'?'estudo, revisão e correção permitida':'estudo',
   'Aprova · composição assistida por IA','produção própria · ver IMAGENS_093.md',
   source?.url||'',source?(source.date||'2026-12-30'):'','verificações técnicas · revisão externa pendente'])
}
assert.deepEqual(Object.keys(artLabels093).sort(),[...axes,...disciplines].map(d=>d.id).sort())
for(const d of [...axes,...disciplines])asset(d.axis?'capa':'eixo',d.id,artLabels093[d.id],art093(d.id),'src/art093.js#art093','image/svg+xml','300×200')
for(const k of Object.keys(pictograms093))asset('atalho',k,k,nav093(k),'src/visual093.js#nav093','svg inline','20×20')
for(const [id,c] of Object.entries(scenes093))asset('quadro',id,c.title,JSON.stringify(c),'src/scenes093.js#scenes093','JSON dos dados','fluido',c.source)
for(const [id,c] of Object.entries(labData)){
 const money=id===percent093
 asset('laboratório',id,c.title,money?JSON.stringify(vary(1000000,2000,2000)):lab093(id),
   money?'src/school092.js#vary':'src/labs093.js#lab093',money?'JSON do caso inicial':'HTML do caso inicial','fluido',c.source)
}
const byDiscipline=disciplines.map(d=>{
 const m=modules.filter(x=>x.discipline===d.id)
 const topics=m.flatMap(x=>x.topics.map(t=>t.id))
 for(const id of topics){
   const t=depthData[id]
   assert.equal(t.examples.length,2)
   linked.push([d.axis,d.id,id.slice(0,7),id,t.goal,'V.par.'+id,hash(JSON.stringify(t.examples)),
     scenes093[id]?'V.quadro.'+id:'',labData[id]?'V.laboratório.'+id:'',
     special.has(id)?'Caso específico e exemplos em etapas':'Comparar enunciado e resolução em duas etapas ou em tabela',
     'vínculo verificado · didática pendente'])
 }
 const scenes=topics.filter(id=>scenes093[id]).length
 assert.equal(scenes,1,d.id)
 return {id:d.id,axis:d.axis,modules:m.length,pairedTopics:topics.length,scenes,labs:topics.filter(id=>labData[id]).length,specificTopics:topics.filter(id=>special.has(id)).length}
})
const byAxis=axes.map(a=>{
 const ds=byDiscipline.filter(d=>d.axis===a.id)
 const total=key=>ds.reduce((n,d)=>n+d[key],0)
 return {id:a.id,disciplines:ds.length,modules:total('modules'),pairedTopics:total('pairedTopics'),scenes:total('scenes'),labs:total('labs'),specificTopics:total('specificTopics')}
})
assert.deepEqual([axes.length,disciplines.length,modules.length,new Set(linked.slice(1).map(r=>r[3])).size,
 Object.keys(pictograms093).length,Object.keys(scenes093).length,Object.keys(labData).length],[10,60,364,594,14,60,19])
const report={edition:'0.9.3',axes:10,subjects:60,modules:364,topics:594,pairedTopics:linked.length-1,
 newExamItems:0,newAssessmentStimuli:0,subjectCovers:60,axisCovers:10,pictograms:14,scenes:60,labs:19,newLabs:18,
 specificTopics:special.size,specificModules:new Set([...special].map(x=>x.slice(0,7))).size,externalReview:false,
 svgBytes:{min:Math.min(...bytes),max:Math.max(...bytes),materialized:bytes.reduce((a,b)=>a+b),source:readFileSync('src/art093.js').length},
 byAxis,byDiscipline}
save('docs/MANIFESTO_VISUAL_093.csv',csv(assets))
save('docs/APOIO_093.csv',csv(linked))
save('reports/coverage093.json',JSON.stringify(report,null,2)+'\n')
console.log('0.9.3 ·',assets.length-1,'registros,',report.pairedTopics,'pares reaproveitados,',special.size,'tópicos com quadro ou laboratório.')
