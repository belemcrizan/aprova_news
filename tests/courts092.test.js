import {test} from 'node:test'
import assert from 'node:assert/strict'
import {depthData} from '../src/depthData.js'
import {courtReading092,courtApplications092,expandCourts,courtSelection,tribunalUI} from '../src/tribunais.js'
import {adminCases} from '../src/courtAdmin091.js'
import {extraCourts} from '../src/courtExtras091.js'
import {stfCases} from '../src/courtSTF091.js'
import {tstCases} from '../src/courtTST091.js'

const courts=expandCourts(id=>[...adminCases(id),...extraCourts(id),...tstCases(id),...stfCases(id)])
const ids=courts.map(e=>e.id)
const render=(path,state={})=>{
 const ui=tribunalUI({esc:String,title:t=>t,link:(url,text)=>`<a href="#${url}">${text}</a>`,getState:()=>state})
 ui.validate(state)
 globalThis.location={hash:'#tribunais/'+path}
 try{return ui.page()}finally{delete globalThis.location}
}

test('Oito situações de leitura, 24 alternativas explicadas e 16 aplicações separadas dos 1.200 itens',()=>{
 assert.deepEqual(Object.keys(courtReading092),ids)
 assert.deepEqual(Object.keys(courtApplications092),ids)
 const statements=new Set(courts.flatMap(e=>e.bank.map(q=>q.prompt)))
 assert.equal(statements.size,1200)
 const notes=new Set()
 for(const e of courts){
    assert.equal(e.bank.length,150)
    assert.equal(courtSelection(e,[],{size:150}).ids.length,150)
    const r=courtReading092[e.id]
    assert.equal(r.options.length,3)
    assert.equal(new Set(r.options.map(([label])=>label)).size,3)
    for(const [label,explanation] of r.options){
      assert.ok(label.trim()&&explanation.trim())
      notes.add(explanation)
    }
    assert.ok(r.options[r.answer]&&r.title&&r.next&&r.check&&r.limit)
    statements.add(r.prompt)
    const apps=courtApplications092[e.id]
    assert.equal(apps.length,e.units.length)
    for(const [i,a] of apps.entries()){
      assert.ok(a.title&&a.step&&a.limit&&a.prompt)
      assert.ok(e.units[i].url&&e.units[i].articles&&e.units[i].rule)
      statements.add(a.prompt)
    }
    for(const q of e.bank)assert.ok(depthData[q.topic]?.goal,q.id)
 }
 assert.equal(notes.size,24)
 assert.equal(statements.size,1200+8+16)
})

test('Respostas conferidas com os dados históricos da própria ficha, sem inferir requisitos de outra edição',()=>{
 const byId=id=>courts.find(e=>e.id===id)
 const pick=id=>courtReading092[id].options[courtReading092[id].answer][0]
 assert.match(byId('TJSP25').exam,/70 questões.+5 horas/)
 assert.equal(pick('TJSP25'),(5*60-70-20)/70+' minutos')
 assert.match(byId('TJDFT22').exam,/20 em específicos e 30 no total/)
 assert.ok(19<20&&19+14>=30)
 assert.equal(pick('TJDFT22'),'Atinge o mínimo total e falha no específico.')
 assert.match(byId('TRF324').exam,/20 gerais e 40 específicas.+metade de cada bloco/)
 assert.ok(9<20/2&&36>=40/2)
 assert.equal(pick('TRF324'),'Comparar os 9 acertos com a metade de 20.')
 assert.match(byId('CPNUJE24').exam,/retificação 3 altera a pontuação/)
 assert.match(pick('CPNUJE24'),/retificação 3/)
 assert.match(byId('TST17').exam,/30 básicas e 40 específicas com pesos 1 e 3/)
 assert.equal(pick('TST17'),(30+40)+' questões objetivas.')
 assert.match(byId('TRT225').program,/P16/)
 assert.match(byId('TRT225').gap,/polícia judicial/)
 assert.match(pick('TRT225'),/P16.*separadamente/)
 assert.match(byId('STJ24').exam,/cargos 6 e 19/)
 assert.match(byId('STJ24').program,/Cargo 1\./)
 assert.match(pick('STJ24'),/cargo 1\./)
 assert.equal(byId('STF13').year,2013)
 assert.match(byId('STF13').exam,/13\/02\/2014/)
 assert.match(pick('STF13'),/edição de 2013/)
 const hour=courtApplications092.TST17[1]
 assert.ok(hour.step.includes('R$ '+24*.5*2+' de adicionais'))
 assert.ok(hour.limit.includes('R$ '+24*1.5*2+'.'))
 assert.match(courtApplications092.TRF324[0].step,/segunda é o dia 3/)
 assert.match(courtApplications092.TRT225[0].step,/22 é o quinto/)
})

test('Na página, cada caso segue a própria edição e seus dois fundamentos, sem gravar respostas',()=>{
 for(const e of courts){
   const state={},html=render(e.id,state)
   assert.deepEqual(state,{})
   assert.ok(html.includes(e.exam)&&html.includes(e.program))
   assert.ok(html.includes(courtReading092[e.id].prompt))
   assert.equal(html.match(/name="courtReading"/g).length,3)
   assert.equal(html.match(/class="courtExample courtApplication"/g).length,2)
   for(const other of courts.filter(o=>o.id!==e.id)){
     assert.ok(!html.includes(courtReading092[other.id].prompt))
     for(const item of courtApplications092[other.id])assert.ok(!html.includes(item.prompt))
   }
   for(const [i,unit] of e.units.entries()){
     assert.ok(html.includes(courtApplications092[e.id][i].prompt))
     assert.ok(html.includes('#guia/'+unit.topic))
   }
 }
})

test('Ocultar atividades, guias, explicações e revisão do recorte durante o simulado parcial',()=>{
 for(const e of courts){
   const keys=e.bank.slice(0,5).map(q=>q.id)
   const session={version:2,pos:0,choice:null,ids:keys,mode:'mock',answers:keys.map(()=>null),marked:[],started:500,finished:0}
   const prior={edition:e.id,ids:keys,answers:session.answers,marked:[],started:1,finished:100,mode:'mock'}
   const state={courtTraining:{[e.id]:session},courtHistory:[prior]}
   for(const path of [e.id,e.id+'/treino',e.id+'/revisao/0']){
     const html=render(path,state)
     assert.doesNotMatch(html,/courtReading|courtApplication|courtAnswer|courtReview|#guia\//)
   }
   assert.equal(state.courtHistory.length,1)
   session.pos=keys.length
   session.finished=600
   state.courtHistory.push({...prior,started:500,finished:600})
   for(const path of [e.id+'/treino',e.id+'/revisao/0']){
     const html=render(path,state)
     assert.equal(html.match(/class="courtReview"/g).length,keys.length)
     assert.ok(html.includes('0 de 5 acertos'))
   }
   assert.ok(render(e.id,state).includes(courtReading092[e.id].prompt))
 }
})

test('Ao abrir cada correção no histórico, o guia é o tópico da questão na posição original',()=>{
 // A revisão monta a explicação no evento de abertura. Simular apenas esse
 // limite para testar as 1.200 posições sem pressupor a ordem do banco.
 let toggle
 const panel={querySelectorAll:()=>[],addEventListener:(name,fn)=>{if(name==='toggle')toggle=fn}}
 const root={querySelectorAll:()=>[],querySelector:id=>id==='#courtTest'?panel:null,addEventListener:()=>{}}
 globalThis.document={getElementById:id=>id==='courtLibrary'?root:null}
 try{
   for(const e of courts){
     const ids=e.bank.map(q=>q.id).reverse()
     const h={ids,edition:e.id,mode:'mock',started:10,finished:100,answers:ids.map(()=>null),marked:[]}
     const state={courtHistory:[h]}
     const ui=tribunalUI({esc:String,title:t=>t,link:url=>'#'+url,getState:()=>state})
     globalThis.location={hash:'#tribunais/'+e.id+'/revisao/0'}
     ui.validate(state)
     ui.bind()
     for(const [i,id] of ids.entries()){
       const q=e.byId.get(id)
       let html=''
       toggle({target:{
         matches:selector=>selector==='.courtReview[open]',querySelector:()=>null,
         dataset:{number:String(i)},insertAdjacentHTML:(_,content)=>{html=content}
       }})
       assert.ok(html.includes(q.prompt)&&html.includes('#guia/'+q.topic),id)
     }
     assert.deepEqual(state,{courtHistory:[h]})
   }
 }finally{
   delete globalThis.document
   delete globalThis.location
 }
})
