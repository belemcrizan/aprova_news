import test from 'node:test'
import assert from 'node:assert/strict'
import {searchText,searchTerms,courseIndex,searchCourses} from '../src/experience.js'
import {readingPreferences,readingForm} from '../src/support.js'

const catalog={
 disciplines:[{id:'D08',axis:'I',title:'Matemática',goal:'Calcular em contexto'},
   {id:'D05',axis:'II',title:'Escrita',goal:'Elaborar textos'}],
 modules:[
   {id:'D08.M01',discipline:'D08',title:'Números',topics:[{id:'D08.M01.T01',title:'Ordem'}]},
   {id:'D08.M07',discipline:'D08',title:'Proporções',topics:[{id:'D08.M07.T01',title:'Razão'},
     {id:'D08.M07.T02',title:'Regra de três'}]},
   {id:'D05.M01',discipline:'D05',title:'Planejar',topics:[{id:'D05.M01.T01',title:'Dissertação'}]}
 ]
}
const depth={'D08.M01.T01':{goal:'Identificar dezena'},'D08.M07.T01':{goal:'Comparar preços'},
 'D08.M07.T02':{goal:'Estimar tempo'},'D05.M01.T01':{goal:'Organizar ideias'}}
function index(onRead=()=>{}){
 return courseIndex(catalog,id=>{
   onRead(id)
   return id==='D08.M01'?{sections:[{title:'Unidade'},{title:'Casas',body:'Exemplo com ábaco.'}],
     glossary:[['Centena','Grupo de cem']],objective:'Posicionar'}:{sections:[],glossary:[]}
 },depth,[{id:'PRF18',title:'PRF',year:2019,board:'B01'}],[{id:'B01',name:'Cebraspe'}])
}
const progress={selected:new Set(['D08.M07.T01']),started:new Set(['D08.M07','D05.M01']),
 mastered:new Map([['D05.M01',{}]]),review:new Set(['D05.M01']),interests:new Set(['D05']),
 objective:new Set(['D08.M01','D08.M07'])}
const ids=result=>result.courses.flatMap(c=>c.modules.map(m=>m.id))

test('Busca preserva códigos, ignora acentos e expande expressões inteiras',()=>{
 assert.equal(searchText('  D08.M07.T02  '),'d08 m07 t02')
 assert.deepEqual(searchTerms('rÁzÃo'),['razao'])
 assert.ok(searchTerms('Regra de 3').includes('regra de tres'))
 assert.ok(searchTerms('%').includes('porcentagem'))
 assert.ok(!searchTerms('presuspeito').includes('sistema unico de saude'))
 const find=text=>searchCourses(index(),{text},progress)
 assert.deepEqual(ids(find('matematica')),['D08.M01','D08.M07'])
 assert.equal(find('regra de 3').hits[0].topic,'D08.M07.T02')
 assert.equal(find('D08.M07.T02.O1').hits[0].topic,'D08.M07.T02')
 assert.equal(find('comparar precos').hits[0].label,'Comparar preços')
 assert.equal(find('disCURsiva').hits[0].id,'D05.M01')
 for(const query of ['cebraspe','2019','Polícia Rodoviária Federal'])assert.equal(find(query).exams[0].doc.id,'PRF18')
 assert.equal(ids(find('???')).length,0)
})

test('Índice das aulas sob demanda, sem trechos de um módulo em prova',()=>{
 let count=0
 const idx=index(()=>count++)
 const find=(text,restricted)=>searchCourses(idx,{text},{...progress,restricted})
 assert.equal(ids(find('')).length,3)
 assert.equal(count,0)
 assert.equal(find('abaco','D08.M01').hits.length,0)
 assert.equal(count,2)
 assert.equal(find('abaco').hits[0].part,2)
 assert.equal(find('centena').hits[0].where,'Glossário da aula')
 assert.equal(find('posicionar').hits[0].where,'Objetivo da aula')
 assert.equal(find('abaco','D08.M01').hits.length,0)
 assert.equal(count,3)
})

test('Recortes combináveis não concedem domínio e respeitam o assunto do edital',()=>{
 const idx=index()
 const find=filter=>ids(searchCourses(idx,filter,progress))
 assert.deepEqual(find({status:'saved'}),['D05.M01'])
 assert.deepEqual(find({status:'review'}),['D05.M01'])
 assert.deepEqual(find({status:'started'}),['D08.M07'])
 assert.deepEqual(find({status:'pending'}),['D08.M01','D08.M07'])
 assert.deepEqual(find({ready:true,axis:'II'}),[])
 assert.deepEqual(find({scope:true,text:'razao'}),['D08.M07'])
 assert.deepEqual(find({scope:true,text:'regra de 3'}),[])
 assert.deepEqual(find({scope:true,text:'D08.M01'}),[])
 assert.deepEqual(find({scope:true,text:'D08.M07'}),['D08.M07'])
 assert.equal(searchCourses(idx,{scope:true,text:'PRF'},progress).exams.length,0)
 assert.equal(progress.mastered.size,1)
})

test('Marcador e movimento são opcionais e a redefinição pede confirmação',()=>{
 assert.equal(readingPreferences({}).reduceMotion,false)
 assert.equal(readingPreferences({readingGuide:'false'}).readingGuide,false)
 assert.equal(readingPreferences({readingGuide:'on'}).readingGuide,true)
 assert.match(readingForm({reduceMotion:true}),/name="reduceMotion" checked/)
 assert.match(readingForm({},true),/Confirmar ajustes/)
})
