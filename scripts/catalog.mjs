import {deepen} from './deepen.mjs'
import {compileEvidence} from './evidence.mjs'
import {compile} from './compile.mjs'
import {readFileSync,writeFileSync} from 'node:fs'
import {compileCases} from './independent.mjs'
import {strict as assert} from 'node:assert'
const text=readFileSync('data/MASTER_CURRICULUM_CONCURSOS_BRASIL.md','utf8').replace(/\r/g,'')
const axes=[], disciplines=[], modules=[], boards=[], sources=[]
let a,d,m,topicCount=0
for (const line of text.split('## 3. Perfis')[0].split('\n')){
  let r=line.match(/^### Eixo (\w+) — (.+)$/)
  if(r){a={id:r[1],title:r[2].trim()};axes.push(a);continue}
  r=line.match(/^#### (D\d\d) — (.+)$/)
  if(r){d={id:r[1],title:r[2].trim(),axis:a.id};disciplines.push(d);continue}
  r=line.match(/^##### (D\d\d\.M\d\d) — (.+)$/)
  if(r){assert.equal(r[1].slice(0,3),d.id);m={id:r[1],title:r[2].trim(),discipline:d.id,topics:[]};modules.push(m);continue}
  r=line.match(/^- \*\*(D\d\d\.M\d\d\.T\d\d)\*\* — (.+)$/)
  if(r){assert.equal(r[1].slice(0,7),m.id);m.topics.push({id:r[1],title:r[2].trim()});topicCount++;continue}
  r=line.match(/^- \*\*(Escopo|Objetivo pedagógico|Pré-requisitos):\*\* (.+)$/)
  if(r&&d) d[{'Escopo':'scope','Objetivo pedagógico':'goal','Pré-requisitos':'pre'}[r[1]]]=r[2].trim()
}
const rows=str=>str.split('\n').filter(l=>l.startsWith('| ')).map(l=>l.split('|').slice(1,-1).map(v=>v.trim()))
for(const [name,note] of rows(text.split('### 4.4')[1].split('## 5.')[0]).slice(1)){
  if(name.startsWith('Demais')) continue
  boards.push({name:name.split(' / ')[0],note})
}
for (const name of ['Instituto Verbena/UFG','COPS/UEL','NC/UFPR','COMPERVE/UFRN','CETAP','Legalle','Fundep','IBADE','FUNVAPI','IDIB','Instituto Darwin','Comissão própria']){
  boards.push({name,note:'Consulte o edital para definir formato e critérios de correção.'})
}
for(const [id,doc,description,mapping] of rows(text.split('## 5. Validação')[1].split('## 6.')[0])){
  if(!/^E\d\d$/.test(id))continue
  const link=doc.match(/\[([^\]]+)\]\((https:\/\/[^)]+)\)/)
  if(link) sources.push({id,name:link[1],url:link[2],description,mapping})
}
const catalog={version:'1.0.0',axes,disciplines,modules,boards,sources,topicCount}
assert.deepEqual([axes.length,disciplines.length,modules.length,topicCount],[10,60,364,594])
for (const group of [axes,disciplines,modules,modules.flatMap(m=>m.topics)]) assert.equal(new Set(group.map(x=>x.id)).size,group.length)
assert(modules.every(m=>m.topics.length>0))
assert(disciplines.every(d=>d.goal))
writeFileSync('src/catalog.js','// Gerado por scripts/catalog.mjs. Edite a fonte em data/.\nexport const catalog = '+JSON.stringify(catalog,null,1)+'\n')
console.log(axes.length,'eixos,',disciplines.length,'disciplinas,',modules.length,'módulos,',topicCount,'registros,',boards.length,'perfis e',sources.length,'referências.')

const data=compile(modules)
deepen(catalog,data)
compileCases(data,compileEvidence(data))
