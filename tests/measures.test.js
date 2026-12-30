import {test} from 'node:test'
import assert from 'node:assert/strict'
import {currentForms,formsOf,modules,objectiveIds} from '../scripts/registry.mjs'
import {auditForms} from '../src/forms.js'
import {fresh,formats,plans,createSession,replaySession,assess,submit} from '../src/engine.js'
import {serializeProgress,restoreItems} from '../src/progress.js'

test('Grandezas · recomputar os 84 casos, inclusive limites inteiros e pausas',()=>{
 const range=(n,start=0)=>Array.from({length:n},(_,i)=>i+start)
 const packages=Math.min(...range(6).map(x=>18*x+3*Math.max(0,34-x*8)))
 const trip=Math.min(...range(4).map(x=>470*x+190*Math.ceil((146-x*44)/16)))
 let time=0,volume=0
 while(volume<1030){volume+=(time%12<10?40:0)-5;time++}
 const expected=[
 [32*10,3*10**2,1.2*1000,60*1.25,3*100+8,2300,18,60/6,
  48.6/3,2000-6*250,4*100/5,2*60+6-48,4*350/100,1800-12*100,20-5*2.75,12*(1-.75),
  120+20-35-17,1+3600/300,15/.25,720*.95/12,24*125*5/1000,7200*.65,195-80,8.4*.75,
  (800-150)/25,8000-2500,450/(18-3),Math.ceil(46*1.1/2),(36*60-4*435),Math.ceil(50/12)*28+16,
  (138+6*.75)/6,1750+200,range(60,1).filter(n=>8*n+12*Math.floor((n-1)/10)<=380).length,400*.85*1.04,
  Math.ceil((7.5*3-3)*2/10),6000%473,300/15+300/10,packages,Math.max(45,15+70)+20,
  24-5*3,trip,time],
 [15,150/60,200/25,850/1000,2*1e6/1e4,18/10,3500/1000,75/1000,
  30**2/100,65-50,15000/6,1320-1250,900-350,2**3,240/16,1000*4.5/9,
  3*(1.5+1.2),(24-4.8)/1.6,3*45+2*10-120,25*40*.7,9000/1800,100*.85,100+3*12.4-8.5,8*250/100,
  50*200/1000,1.2*.8/12*100,36+9*Math.ceil(65/30),90/2,5150/1.03,546*3/182,50*1.2**2,
  7.2/.4-12/.75,1200*5*.04,60*(45/60+45/45)+12,320*.95/.8,1500*.88*.4,
  range(900,1).filter(x=>x%36===0&&x%48===0).length,20*.3/.24-20,
  range(1000).find(i=>9000+12*i<5400+18*i),range(200,2300).filter(g=>Math.round(g/100)===24).at(-1),
  Math.abs(Math.ceil(75/.88)*44-Math.ceil(75/.92)*46),7+18*Math.ceil((1.4/4.2*60+6-7)/18)]
 ]
 const ids=new Set(),unit='D08.M06'
 for(const [side,f] of currentForms(unit).entries()){
   assert.equal(f.rows.length,42)
   f.rows.forEach((q,k)=>{
     ids.add(q.stimulusId)
     const match=q.options.map(x=>+x.replaceAll('.','').replace(',','.')).map(n=>Math.abs(n-expected[side][k])<1e-7)
     assert.deepEqual(match,[true,false,false,false,false],q.prompt)
     assert(!formsOf(unit).flatMap(form=>form.rows).some(v=>v.prompt===q.prompt))
   })
 }
 assert.equal(ids.size,84)
})
test('A edição 0.7 preserva as chaves dos itens mantidos e não duplica enunciados por par',()=>{
 for(const id of objectiveIds){
   const pair=currentForms(id,undefined,'0.7.0').flatMap(f=>f.rows)
   const prior=formsOf(id).flatMap(f=>f.rows)
   assert.equal(auditForms(pair).items,84)
   if(!['D08.M06','D14.M03'].includes(id))pair.forEach((q,i)=>{
     assert.deepEqual(q.options,prior[i].options)
     assert.equal(q.answer,prior[i].answer)
   })
 }
})
test('Uma prova aberta na 0.6 mantém texto e chave, e a próxima usa a versão 0.8 do caderno B',()=>{
 for(const id of ['D08.M06','D14.M03','D46.M01','D01.M04','D08.M01','D60.M01']){
   for (const format of formats){
    const s=fresh()
    s.studyMode='free'
    s.profile.format=format
    const one=modules[id].passageForm(id,[],plans.Médio)
    const old=replaySession(s,modules,{module:id,school:'Médio',engineVersion:2,mode:'exam',level:1,formCode:one.code,format,seed:525,
      origin:{edition:'0.6.0',mode:'free',revision:null,focusId:null}})
    assert.deepEqual(old.items.map(q=>q.prompt),one.rows.map(q=>q.prompt))
    s.sessions.exam=old
    submit(s,old,modules)
    const [saved]=JSON.parse(serializeProgress(s,modules)).history
    restoreItems(saved,replaySession(fresh(),modules,saved),modules)
    assert.deepEqual(saved.items,old.items)
    const next=createSession(s,modules,id,'exam',1,'',525)
    assert(next.formCode.endsWith('-B'))
    assert.equal(next.origin.edition,'0.9.2')
    assert.equal(assess(next).n,30)
    for(const q of next.items)assert.equal(new Set(q.optionIds).size,q.options.length)
   }
 }
})
