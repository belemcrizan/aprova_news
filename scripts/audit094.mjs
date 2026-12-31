import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import {readFileSync,writeFileSync} from 'node:fs'
import {catalog} from '../src/catalog.js'
import {depthData,depthItems} from '../src/depthData.js'
import {skillsBank,skillsExtra092} from '../src/skills091.js'
import {maps094} from '../src/maps094.js'
import {series094} from '../src/panels094.js'
import {scenes093} from '../src/scenes093.js'
import {labs093} from '../src/labs093.js'
import {sections094} from '../src/reader094.js'
import {articles,books,lessonView,documents} from './books094.mjs'

const check=process.argv.includes('--check')
const save=(p,data)=>check?assert.ok(readFileSync(p,'utf8')===data,'Atualize '+p):writeFileSync(p,data)
const csv=(file,rows)=>{
 assert.ok(rows.every(row=>row.length===rows[0].length),file)
 save('docs/'+file+'_094.csv',rows.map(row=>row.map(v=>{
   const s=String(v??'')
   return '"'+(/^[=+\-@]/.test(s)?"'":'')+s.replaceAll('"','""')+'"'
 }).join(',')).join('\n')+'\n')
}
const words=(...items)=>items.flat(Infinity).join(' ').match(/[\p{L}\d]+(?:[-'’][\p{L}\d]+)*/gu)?.length||0
const hash=s=>createHash('sha256').update(JSON.stringify(s)).digest('hex')
const normal=s=>s.normalize('NFC').toLowerCase().replace(/[^\p{L}\p{N}]/gu,'')
const auditFields=[['eixo','disciplina','módulo','tópico','objetivo do guia','palavras da teoria base','exemplos base','seções novas','palavras de teoria nova','exemplos novos','termos','questão de estudo','IDs de simulado base','IDs de diagnóstico','exigências documentais','recursos específicos','decisão visual','prioridade','pendência','revisão']]
const parts=[['parte','título','palavras do corpo','palavras da solução','exemplo','afirmação para refutar','alerta automático','hash dos campos de leitura']]
const sub=[['âncora','tópico pai','versão','título da seção','palavras','fonte(s)','revisão']]
const editorial=[['capítulo','nome','tópicos','partes','palavras base','palavras novas','tamanho dos novos dados (bytes)','tópicos com ampliação','situação','verificação pendente']]
const sources=[['ID','objetivo','fonte e localizador','URL','domínio','data de consulta declarada','uso','estado']]
const exams=[['recorte','instituição','cargo','nível','documento','versão','URL','consulta do registro','ID do vínculo','item','localização','tópicos','leitura','cobertura','limite']]
const visuals=[['ID','tópico','forma','título','unidade ou cabeçalhos','dados originais','explicação equivalente','origem e uso','revisão','SHA-256 da referência']]
const exercises=[['ID','tópico','tipo','comando ou situação','verificação','revisão','SHA-256 dos dados']]
const labels='checagem automática · revisão independente pendente'
const scopes=new Map(),newTexts=new Map(),newPrompts=new Map(),legacy=new Set()
function distinct(pool,text,key){
 const n=normal(text)
 assert.ok(n&&!pool.has(n),key+' · repetição de '+pool.get(n))
 pool.set(n,key)
}
for(const d of documents){
 for(const r of [...d.requirements,...d.mockRequirements||[],...maps094[d.id]||[]]){
   const ref=d.documents.find(x=>x.id===r.documentId)
   for(const t of r.topics){
     assert.ok(depthData[t],t)
     if(!scopes.has(t))scopes.set(t,[])
     scopes.get(t).push(r.id)
   }
   exams.push([d.id,d.institution,d.role,d.school,ref?.title,d.version,ref?.url||d.url,r.checked||ref?.verifiedAt,r.id,r.title,r.locator,
     r.topics.join(' '),r.checked?'anexo revisto em 0.9.4':'cadastro anterior',r.status,r.note])
 }
}
const skills=[...skillsBank,...skillsExtra092]
for(const q of [...depthItems,...skills])legacy.add(normal(q.prompt))
for(const t of Object.values(depthData))for(const [s] of t.examples)legacy.add(normal(s))
const total={chapters:0,topics:0,parts:0,extended:0,newSections:0,wordsBase:0,wordsAdded:0,wordsTheoryAdded:0,newExamples:0,
 newFormative:0,newOptionComments:0,newTables:0,newGraphs:0,withRequirement:0,sourceLinks:0}
const perSubject=[],perChapter={}
for(const d of catalog.disciplines){
 const stats={id:d.id,axis:d.axis,title:d.title,...total}
 for(const m of catalog.modules.filter(m=>m.discipline===d.id)){
   const l=lessonView(m.id)
   let base=0,added=0,bytes=0
   const enriched=[]
   stats.chapters++
   l.sections.forEach((s,n)=>{
     assert.ok(s.body&&s.example&&s.solution&&s.title,m.id)
     legacy.add(normal(s.example))
     const wc=words(s.body),sc=words(s.solution)
     parts.push([m.id+'.P'+String(n+1).padStart(2,'0'),s.title,wc,sc,'presente',s.misconception?'sim':'não',
       wc<25||sc<12?'inspecionar concisão':'revisar suficiência',hash([s.title,s.body,s.example,s.solution])])
     base+=words(s.body,s.example,s.solution)
     stats.parts++
   })
   const entries=sections094(m,l,depthData,articles)
   for(const t of m.topics){
     const id=t.id,b=depthData[id],a=articles[id],v=series094[id]
     assert.ok(b.lesson&&b.examples.length===2,id)
     stats.topics++
     base+=words(b.lesson,b.examples)
     const links=scopes.get(id)||[]
     if(links.length)stats.withRequirement++
     let theory=0
     if(a){
       const refs=[]
       enriched.push(id)
       bytes+=Buffer.byteLength(JSON.stringify(a))
       theory=words(a.intro,a.sections.map(s=>s.slice(1)),a.trap,a.glossary)
       added+=theory+words(a.examples,a.table.headers,a.table.rows,a.quiz.prompt,a.quiz.options)
       stats.extended++
       stats.wordsTheoryAdded+=theory
       stats.newSections+=a.sections.length
       stats.newFormative++
       stats.newExamples+=a.examples.length
       stats.newOptionComments+=a.quiz.options.length
       stats.newTables++
       stats.sourceLinks+=a.sources.length
       distinct(newTexts,a.intro,id)
       for(const [, ...paragraphs] of a.sections)for(const p of paragraphs)distinct(newTexts,p,id)
       a.sources.forEach(([label,url],i)=>{
         const key=id+'.F'+(i+1)
         refs.push(key)
         sources.push([key,id,label,url,new URL(url).hostname,'2026-12-30','referência · sem reprodução do original',labels])
       })
       for(const e of entries.filter(e=>e.kind==='text'&&e.topic===id))
          sub.push([e.id,id,1,e.name,words(e.paragraphs),refs.join(' '),labels])
       for(const [i,x] of a.examples.entries()){
         distinct(newPrompts,x[0],id)
         exercises.push([id+'.EX94.'+(i+1),id,'exemplo',x[0],'resolução e conferência',labels,hash(x)])
       }
       distinct(newPrompts,a.quiz.prompt,id)
       exercises.push([id+'.Q94',id,'formativa',a.quiz.prompt,'4 alternativas comentadas',labels,hash(a.quiz)])
       visuals.push([id+'.TAB94',id,'tabela',a.table.caption,a.table.headers.join(' / '),JSON.stringify(a.table.rows),'cabeçalhos e linhas semânticas','Aprova · autoral assistido',labels,hash(a.table)])
     }
     if(v){
       stats.newGraphs++
       visuals.push([id+'.G94',id,'barras',v[0],v[1],JSON.stringify(v[3]),v[4],'Aprova · série hipotética autoral',labels,hash(v)])
     }
     const forms=[a&&'tabela',v&&'gráfico',scenes093[id]&&'quadro 093',(labs093[id]||id==='D08.M07.T01')&&'laboratório 093'].filter(Boolean)
     const priority=!a&&links.length?'alta · edital':!a&&words(b.lesson)<40?'alta · teoria breve':!a?'ampliar':'revisar'
     auditFields.push([d.axis,d.id,m.id,id,b.goal,words(b.lesson),b.examples.length,a?.sections.length||0,theory,a?.examples.length||0,a?.glossary.length||0,
       a?id+'.Q94':'',depthItems.filter(q=>q.topicId===id).map(q=>q.id).join(' '),skills.filter(q=>q.topic===id).map(q=>q.id).join(' '),
       links.join(' '),forms.join(' / '),v?'comparar magnitudes':a?'comparar relações':forms.length?'reavaliar apoio anterior':'avaliar representação específica',
       priority,a?'validar fontes, exceções, suficiência e independência semântica':'desdobrar, redigir teoria, aplicar, conferir fontes e testar transferência',labels])
   }
   stats.wordsBase+=base
   stats.wordsAdded+=added
   perChapter[m.id]={base,added,bytes}
   editorial.push([m.id,m.title,m.topics.length,l.sections.length,base,added,bytes,enriched.join(' '),enriched.length?'ampliação parcial':'leitura da base',
     base+added<2000?'conferir extensão, escopo e profundidade':'conferir escopo e profundidade'])
 }
 assert.ok(stats.extended,d.id)
 perSubject.push(stats)
}
for(const key in total)total[key]=perSubject.reduce((s,d)=>s+d[key],0)
for(const [text,id] of newPrompts)assert.ok(!legacy.has(text),'Enunciado anterior · '+id)
assert.deepEqual([total.chapters,total.topics,total.parts,total.extended,total.newGraphs],[364,594,1811,books.reduce((s,x)=>s+Object.keys(x).length,0),20])
const byAxis=catalog.axes.map(x=>({id:x.id,title:x.title,...Object.fromEntries(Object.keys(total).map(k=>[k,perSubject.filter(d=>d.axis===x.id).reduce((s,d)=>s+d[k],0)]))}))
const report={edition:'0.9.4',...total,subjects:perSubject.length,chaptersExtended:editorial.filter(r=>r[8]==='ampliação parcial').length,
 chaptersBelowReference:Object.values(perChapter).filter(v=>v.base+v.added<2000).length,uniqueURLs:new Set(sources.slice(1).map(s=>s[3])).size,
 documents:documents.length,mappings:exams.length-1,newMappings:Object.values(maps094).flat().length,formalItemsAdded:0,externalReview:false,byAxis,perSubject}
for(const [name,rows] of Object.entries({TOPICOS:auditFields,PARTES:parts,SECOES:sub,CAPITULOS:editorial,FONTES:sources,EDITAIS:exams,VISUAIS:visuals,EXEMPLOS:exercises}))csv(name,rows)
save('reports/coverage094.json',JSON.stringify(report,null,2)+'\n')
console.log('0.9.4 ·',JSON.stringify(total),report.chaptersExtended,'capítulos com novos textos')
