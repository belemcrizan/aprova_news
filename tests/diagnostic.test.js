import assert from 'node:assert/strict'
import test from 'node:test'
import {catalog} from '../src/catalog.js'
import {blueprints} from '../src/blueprints.js'
import {depthItems,documentaryBank,additionalBank,reinforcementBank} from '../src/depthData.js'
import {plans,shuffle} from '../src/engine.js'
import {createCalibration} from '../src/calibration.js'
import {currentForms,objectiveIds} from '../scripts/registry.mjs'

const cal=createCalibration(catalog,blueprints,[...depthItems,...documentaryBank,...additionalBank,...reinforcementBank],plans,shuffle)
const params={board:'B02',school:'Fundamental completo',area:'',size:5,kind:'diagnostic',repeat:false,target:2}
const open=()=>true
test('Diagnóstico não ajusta o alvo e impede recortes e tempos adulterados',()=>{
 const s=cal.make([],params,open,173)
 s.selection={kind:'diagnostic',subject:'',document:'',exact:false}
 s.clock={minutes:5,elapsed:1100}
 s.finished=s.started+1200
 s.answers=s.ids.map(id=>cal.question(s.board,s.seed,id).answer)
 assert(s.ids.every(id=>cal.bank.get(id).level<=3))
 cal.validate([s])
 const rec=cal.recommend([s],s.board,s.school)
 assert.equal(rec.total,0)
 assert.equal(rec.levels.reduce((n,lv)=>n+lv.count,0),5)
 for(const clock of [null,{minutes:4,elapsed:0},{minutes:10,elapsed:-1},{minutes:5,elapsed:1.1},{minutes:5,elapsed:'2'}]){
   assert.throws(()=>cal.validate([{...s,clock}]))
 }
 assert.throws(()=>cal.validate([{...s,target:3}]))
 assert.throws(()=>cal.validate([{...s,selection:{...s.selection,exact:true}}]))
})
test('Reforço inclui outra situação em duas famílias depois de treinar o recorte inteiro',()=>{
 const both=[...documentaryBank,...additionalBank]
 for(const document of new Set(both.map(x=>x.corpusId))){
  const p={...params,document,kind:'document',size:20}
  const s=cal.make([],p,open,17)
  assert.deepEqual(new Set(s.ids),new Set(both.filter(x=>x.corpusId===document).map(x=>x.id)))
  s.finished=s.started
  const repeat=cal.make([s],{...p,size:1},open,20)
  assert.equal(cal.bank.get(repeat.ids[0]).source,'reforco.banco')
  const again=cal.make([s],{...p,repeat:true},open,17)
  assert.equal(again.ids.filter(id=>!s.ids.includes(id)).length,2)
  assert.equal(new Set(again.ids.map(id=>cal.bank.get(id).family)).size,20)
 }
})
test('As referências de uma associação inversa incluem a situação descartada e a correta',()=>{
 for(const id of objectiveIds){
   const [a,b]=currentForms(id,undefined,'0.7.0')
   for(const form of [a,b]){
     for(const q of form.rows.filter(q=>q.stimulusIds)){
       const inverse=q.operation==='Reconstruir a situação'&&q.level===1
       assert.equal(q.stimulusIds.length,inverse?2:q.evidence.length)
       assert.equal(new Set(q.stimulusIds).size,q.stimulusIds.length)
       if(inverse)assert.match(q.explanation,/descrição inicial/)
       assert(!q.explanation.includes('undefined'))
       assert(!q.errors.some(text=>text.includes('undefined')))
     }
   }
 }
})
