import test from 'node:test'
import assert from 'node:assert/strict'
import {articles,books,byId,lessons,lessonView,documents} from '../scripts/books094.mjs'
import {catalog} from '../src/catalog.js'
import {depthData,depthItems} from '../src/depthData.js'
import {searchText,searchTerms} from '../src/experience.js'
import {sections094,readerIndex094,find094,validSection094,validateReader094} from '../src/reader094.js'
import {series094,panels094} from '../src/panels094.js'
import {maps094} from '../src/maps094.js'
import {safeReference} from '../src/focus.js'
import {serializeProgress} from '../src/progress.js'
const valid=id=>validSection094(id,byId,lessons,articles)
const verify=data=>validateReader094(data,byId,lessons,articles)
const names=Object.keys(articles)
const values=Object.values(articles)
const pageIndex=readerIndex094(catalog,depthData,articles,lessonView,searchText)
const search=(query,options)=>find094(pageIndex,query,searchTerms,options)
const text=x=>typeof x==='string'&&!!x.trim()&&!/<\/?(?:script|style|img|iframe)\b/i.test(x)
test('Leitura · 364 capítulos e todas as partes e seções alcançáveis por chaves estáveis',()=>{
 const rows=catalog.modules.flatMap(m=>sections094(m,lessonView(m.id),depthData,articles))
 assert.equal(rows.filter(x=>x.kind==='end').length,364)
 assert.equal(rows.filter(x=>x.kind==='part').length,1811)
 assert.equal(rows.filter(x=>x.kind==='topic').length,594)
 assert.equal(rows.filter(x=>x.kind==='text').length,values.reduce((n,a)=>n+a.sections.length,0))
 assert.ok(rows.every(r=>valid(r.id)&&text(r.name)))
 assert.deepEqual(rows.map(x=>x.id),pageIndex.map(x=>x.id))
 assert.equal(new Set(rows.map(x=>x.id)).size,rows.length)
 for(const row of rows.filter(x=>x.kind==='part'))assert.ok([row.p.body,row.p.example,row.p.solution].every(text))
})
test('Contribuições das 60 disciplinas sem sobrescrever tópico entre lotes',()=>{
 assert.equal(names.length,books.reduce((s,b)=>s+Object.keys(b).length,0))
 assert.deepEqual([...new Set(names.map(x=>x.slice(0,3)))].sort(),catalog.disciplines.map(x=>x.id).sort())
 assert.ok(names.every(k=>depthData[k]))
 assert.equal(new Set(names.filter(x=>x.startsWith('D08')).map(x=>x.slice(0,7))).size,8)
 for(const [id,a] of Object.entries(articles)){
   assert.ok([a.title,a.intro,a.trap,a.table.caption].every(text),id)
   for(const [rows,min,n] of [[a.glossary,2,2],[a.sections,3,3],[a.sources,1,2],[a.table.rows,3,3],[a.examples,2,3]]){
     assert.ok(rows.length>=min&&rows.every(r=>r.length>=n&&r.every(text)),id)
   }
   assert.equal(a.table.headers.length,3)
   assert.ok(a.table.rows.every(r=>r.length===a.table.headers.length),id)
   assert.ok(a.sources.every(([,url])=>safeReference(url)),id)
 }
})
test('Aplicações sem nota · enunciados distintos, quatro alternativas e explicações por opção',()=>{
 const previous=new Set(depthItems.map(q=>searchText(q.prompt)))
 const counts=[0,0,0,0]
 for(const {quiz:q} of values){
   assert.ok(text(q.prompt)&&!previous.has(searchText(q.prompt)))
   previous.add(searchText(q.prompt))
   assert.ok(Number.isInteger(q.answer)&&q.answer>=0&&q.answer<4)
   counts[q.answer]++
   assert.equal(q.options.length,4)
   assert.ok(q.options.every(r=>r.length===2&&r.every(text)))
   for(const i of [0,1])assert.equal(new Set(q.options.map(r=>r[i])).size,4)
 }
 assert.ok(counts.every(n=>n>=10))
})
test('Marcadores e erratas · validação aditiva e reimportação sem crédito',()=>{
 const id='D08.M07.T01.L01'
 const data={v:1,last:id,positions:{'D08.M07':id},visits:{[id]:true},marks:{[id]:true},mode:'step',issues:{[id]:'A diferença é em pontos?'}}
 verify(undefined)
 verify(data)
 const stored=JSON.parse(serializeProgress({history:[],book094:data},{}))
 assert.deepEqual(stored,{history:[],book094:data})
 for(const patch of [{v:2},{last:5},{last:'constructor'},{mode:'constructor'},{extra:1},{marks:[]},
   {positions:{'D01.M01':id}},{visits:{[id]:80}},{issues:{[id]:'x'.repeat(601)}},{marks:{'D08.M07.T01.L99':true}}])
   assert.throws(()=>verify({...data,...patch}))
 for(const id of ['D08.M07.T01.L00','D08.M07.P00','D99.M01.T01','D08.M07.T01/<b>','__proto__','D08.M07.T99'])assert.equal(valid(id),false)
})
test('Índice de estudo · acentos, termos, sinônimos, marcas, recorte e privacidade',()=>{
 const goal='D08.M07.T01'
 const scope=new Set([goal])
 for(const query of ['porcentagem','percentagem','%','regra de 3'])assert.ok(search(query).some(x=>x.entry.id===goal),query)
 assert.ok(search('virgula').some(x=>x.entry.id==='D01.M14.T02'))
 assert.ok(search('',{scope,selectedOnly:true}).every(r=>r.entry.topic===goal))
 assert.deepEqual(search('',{book:'D08',marks:{[goal]:true}}).map(r=>r.entry.id),[goal])
 assert.equal(search('termoindisponivelxyz').length,0)
 for(const [id,a] of Object.entries(articles)){
   const found=pageIndex.find(x=>x.id===id)
   assert.ok(found.context.includes(searchText(a.glossary[0][0])))
   assert.ok(!found.body.includes(searchText(a.quiz.prompt)))
   assert.ok(!('answer' in found))
 }
})
test('Séries numéricas · unidade, descrição, zero comum, barras lineares e versão textual',()=>{
 assert.equal(Object.keys(series094).length,20)
 for(const [id,[name,unit,limit,rows,description]] of Object.entries(series094)){
   assert.ok(depthData[id]&&text(name)&&text(unit)&&text(description)&&limit>0)
   const html=panels094(id,String,{}),table=panels094(id,String,{noVisual093:true})
   assert.ok(!table.includes('plot094')&&table.includes('<details open'))
   const sizes=Array.from(html.matchAll(/width:([\d.]+)%/g),m=>Number(m[1]))
   assert.equal(sizes.length,rows.length)
   for(const [i,[label,v]] of rows.entries()){
     assert.ok(html.includes(label)&&table.includes(label)&&v>=0&&v<=limit)
     assert.ok(Math.abs(sizes[i]*limit-v*100)<1e-8)
   }
 }
})
test('Conferências independentes · produto constante, taxas, estoque, geometria e posições',()=>{
 const values=id=>series094[id][3].map(x=>x[1])
 assert.deepEqual(values('D08.M07.T01'),[2,3,4,6].map(n=>24/n))
 assert.deepEqual(values('D09.M09.T02'),[2,4,5,7].map(x=>x*(10-x)))
 assert.deepEqual(values('D12.M03.T02'),[200,200-20,180-27])
 assert.deepEqual(values('D12.M04.T01'),[3000,2000,1000].map(v=>v*2/100))
 assert.deepEqual(values('D13.M03.T01'),[400*2/100,100*5/100])
 assert.deepEqual(values('D14.M01.T02'),[12,20,13,5].map((_,i,a)=>a.slice(0,i+1).reduce((x,y)=>x+y)))
 assert.equal(values('D14.M03.T01').reduce((a,b)=>a+b)/5,12)
 const [start,peak,end]=values('D18.M02.T01')
 assert.equal(peak-start+peak-end,35)
 assert.equal(end-start,5)
 assert.deepEqual(values('D49.M06.T01'),[18*100/20,72*100/80,76*100/80])
 const [a,p,l]=values('D54.M01.T01')
 assert.equal(a,p+l)
})
test('Editais · dois anexos com localizador e vínculo parcial separados do plano salvo',()=>{
 assert.equal(maps094.FLORES24.length,10)
 assert.equal(maps094.IBGE25.length,13)
 for(const [id,rows] of Object.entries(maps094)){
   const doc=documents.find(d=>d.id===id)
   for(const [i,r] of rows.entries()){
     assert.ok(r.locator.endsWith('item '+(i+1))&&r.status==='partial')
     assert.ok(!doc.requirements.some(x=>x.id===r.id))
     assert.ok(doc.documents.some(d=>d.id===r.documentId&&safeReference(d.url)))
     assert.ok(r.topics.every(valid))
   }
 }
})
