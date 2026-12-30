import {test} from 'node:test'
import assert from 'node:assert/strict'
import {createCalibration} from '../src/calibration.js'
import {catalog} from '../src/catalog.js'
import {corpus} from '../src/corpus.js'
import {depthItems,depthData,documentaryBank,additionalBank,reinforcementBank} from '../src/depthData.js'
import {blueprints} from '../src/blueprints.js'
import {general091} from '../src/general091.js'
import {general092} from '../src/general092.js'
import {fresh,originMode,plans,shuffle,studyOrigin} from '../src/engine.js'
import {mockBlocks,mockDuration,mockFlow,mockIllustration,mockMatch,mockReplay,optionReason,studyUI} from '../src/study.js'

const all=[...depthItems,...documentaryBank,...additionalBank,...reinforcementBank,...general091,...general092]
const cal=createCalibration(catalog,blueprints,all,plans,shuffle)
const subjects=Object.fromEntries(catalog.disciplines.map(d=>[d.id,d]))
const ui=studyUI({calibration:cal,depthData,catalog,subjects,originMode,corpus})
const settings={kind:'all',size:15,area:'',repeat:false,school:'Médio',target:3,board:'B01'}
const make=()=>{
 const s=cal.make([],settings,()=>true,239,1000)
 s.origin=studyOrigin(fresh())
 s.flow=mockFlow('sprint',false,15)
 s.selection={kind:'all',subject:'',module:'',topic:'',exact:false,document:''}
 return s
}

test('60 casos independentes entre si, sem reuso de comandos, comentários ou exemplos',()=>{
 assert.equal(general092.length,60)
 assert.equal(new Set(general092.map(q=>q.family)).size,60)
 assert.equal(new Set(general092.map(q=>q.level)).size,7)
 assert.equal(new Set(general092.flatMap(q=>q.illustrations)).size,300)
 assert.equal(new Set(general092.flatMap(q=>[q.reason,...q.distractions])).size,300)
 for(const q of general092){
   assert.equal(all.filter(other=>other.prompt===q.prompt).length,1,q.id)
   assert.equal(all.filter(other=>other.id===q.id).length,1,q.id)
   assert.equal(q.family,q.topicId)
   assert.ok(depthData[q.topicId]?.goal)
   assert.equal(q.module,q.topicId.slice(0,7))
   assert.equal(q.answerId,q.id+'.R1')
   assert.equal(new Set(q.options).size,5)
   assert.equal(q.illustrations.length,5)
   assert.equal(q.distractions.length,4)
   assert.ok(q.levelReason&&q.skill&&q.review==='pending')
 }
})

test('Conferência paralela de cálculos, unidades, argumentos e leituras dos 60 casos',()=>{
 const sum=xs=>xs.reduce((s,n)=>s+n,0)
 const range=(n,base=0)=>Array.from({length:n},(_,i)=>base+i)
 const comb=(n,k)=>range(k).reduce((s,i)=>s*(n-i)/(i+1),1)
 const expected=[]
 const answer=i=>general092[i].options[0]
 const numeric=(i,n)=>{
   const parse=Number(answer(i).replaceAll('.','').replace(',','.').replace(/[^\d,.-]/g,''))
   assert.ok(Math.abs(n-parse)<1e-9,'item '+i)
   expected.push(i)
 }
 const text=(i,value)=>{assert.equal(answer(i),value);expected.push(i)}
 numeric(0,(Math.floor(42781/1000)%10)*1000)
 numeric(1,26*13+9)
 numeric(2,Math.ceil((173-24)/12))
 const start=8*60+12,again=start+range(24,1).map(n=>n*18).find(n=>n%24===0)
 text(3,Math.floor(again/60)+'h'+again%60)
 const ratios={Azul:7/11,Verde:63.5/100,Cinza:.636}
 text(4,Object.keys(ratios).sort((a,b)=>ratios[a]-ratios[b]).join(', '))
 text(5,Math.floor(Math.sqrt(930))+' e '+Math.ceil(Math.sqrt(930)))
 numeric(6,8400/350)
 const duration=(24+2-22)*60+17-48
 text(7,Math.floor(duration/60)+' h '+duration%60+' min')
 numeric(8,(5000-3*875+200)/100)
 numeric(9,2400*1.25*.8)
 numeric(10,2*(18+11)-3)
 numeric(11,(6.8-5.2)*25000/100)
 text(12,'Para todo x diferente de '+Math.sqrt(49))
 numeric(13,Math.hypot(4-1,2+2))
 text(14,'x ≤ −'+((19-7)/3))
 numeric(15,(Math.sqrt(121)-2)/3)
 numeric(16,8000/2**4)
 const parabola=x=>6-(x+4)**2
 const vertex=range(50,-25).sort((a,b)=>parabola(b)-parabola(a))[0]
 text(17,'(−'+(-vertex)+', '+parabola(vertex)+')')
 numeric(18,sum(range(10).map(n=>14+3*n)))
 numeric(19,3*(243/3)**.75)
 numeric(20,comb(5,3)*2**3)
 numeric(21,120*(12/8)**2)
 numeric(22,Math.sqrt(5**2+8**2-2*5*8*.5))
 numeric(23,Math.hypot(6/2,8/2))
 numeric(24,6*6*9/3)
 numeric(25,6000/(50*40))
 numeric(26,3*6/2)
 numeric(27,3*2**2)
 numeric(28,Math.max(...range(9,28).map(x=>x*(96-2*x))))
 numeric(29,48+39-(84-12))
 text(30,'O número 87 é par.')
 text(31,'Condicional')
 const implies=(p,q)=>!p||q
 const antecedent=true&&false
 text(32,!antecedent&&implies(antecedent,false)?'Falso e verdadeiro':'')
 numeric(33,range(16).filter(v=>(v&3)&&(v&12)&&(v&1)).length)
 const pairs=[true,false].flatMap(p=>[true,false].map(q=>[p,q]))
 text(34,pairs.filter(([p,q])=>implies(p,q)&&!q).every(([p])=>!p)?'O pedido não é urgente.':'')
 text(35,pairs.every(([p,q])=>implies(!p,q)===(p||q))?'Se não P, então Q.':'')
 text(36,'Há um mapa colorido e frágil neste arquivo.')
 const permutations=s=>s?[...s].flatMap(c=>permutations(s.replace(c,'')).map(rest=>c+rest)):['']
 numeric(37,permutations('ABCD').filter(s=>s.includes('AB')&&s.indexOf('C')<s.indexOf('D')).length)
 const additional=Math.round(60*(1-2/6)/(1/6+1/12))
 text(38,Math.floor(additional/60)+' h '+additional%60+' min')
 numeric(39,range(5).reduce((x,i)=>i%2?2*x:x+4,5))
 text(40,6-2===4&&3-3===0?'Quatro metros a leste':'')
 const cases=permutations('VAP').filter(([l,o])=>l==='A'&&o!=='V')
 text(41,cases.length===1&&cases[0]==='APV'?'Rui usa verde e Omar usa preta.':'')
 numeric(42,sum([1,2,3,3])-4)
 text(43,'Seu custo não ultrapassou o limite.')
 text(44,['A','B','C'].every(x=>sum([x==='A',x!=='B',x==='C'])!==1)?'Nenhuma posição':'')
 numeric(45,(1.1**2-1)*100)
 numeric(46,(630/500/(120/100)-1)*100)
 numeric(47,1000*1.1**2+500*1.1)
 numeric(48,1320/(1+.05*2))
 numeric(49,(800*.9-40)*.75)
 numeric(50,12000/4+(12000-2*12000/4)*.02)
 numeric(51,1331/1.1**2-550/1.1-726/1.1**2)
 text(52,'C × (1,02)⁶')
 numeric(53,comb(8,3)-comb(6,1))
 const probability=(i,p)=>{
   const [num,den]=answer(i).split('/').map(Number)
   assert.ok(Math.abs(num/den-p)<1e-12)
   expected.push(i)
 }
 probability(54,1-comb(5,2)/comb(8,2))
 probability(55,40*.15/(40*.15+60*.05))
 text(56,40*25/100===10?'Independentes e compatíveis':'')
 numeric(57,4**2*9)
 probability(58,comb(4,2)*comb(8,3)/comb(12,5))
 text(59,'Número de salas de aula')
 assert.deepEqual(expected,range(60))
})

test('A justificativa e o exemplo acompanham a opção em todos os formatos e sementes',()=>{
 for(const {id} of blueprints)for(const seed of [11,99,137])for(const item of general092){
   const q=cal.question(id,seed,item.id)
   q.options.forEach((option,j)=>{
     const i=q.layout[1][q.proposal?0:j]
     assert.equal(item.options[i],q.proposal||option)
     assert.equal(mockIllustration(q,j),item.illustrations[i])
     assert.ok(optionReason(q,j,item.distractions).includes(i?item.distractions[i-1]:item.reason))
   })
 }
})

test('O inventário respeita o módulo, o objetivo, a trava, o histórico e a suspensão editorial',()=>{
 const item=general092[0],ids=general092.slice(0,4)
 const restricted=createCalibration(catalog,blueprints,[...ids,{...item,id:'retirada',retired:true},
   {...item,id:'nula',void:true},{...item,id:'pendente',review:'quarantine'}],plans,shuffle)
 const filters={...settings,module:item.module,subject:'D08',topic:item.topicId}
 const pool=(rounds=[],o=filters)=>restricted.inventory(rounds,o,()=>true).pool
 assert.deepEqual(pool(),[item])
 assert.equal(restricted.inventory([],filters,()=>false).eligible,0)
 assert.equal(pool([{ids:[item.id]}]).length,0)
 assert.deepEqual(pool([{ids:[item.id]}],{...filters,repeat:true}),[item])
 assert.equal(pool([],{...filters,exact:true,target:7}).length,0)
 assert.equal(pool([],{...filters,subject:'D09'}).length,0)
 assert.throws(()=>restricted.make([],filters,()=>true,1),/Há 1 questões/)
})

test('Sessão de 15 itens · mudanças, brancos e blocos preservam os índices e o total líquido',()=>{
 const s=make()
 s.answers[0]=s.layout[0][2]
 s.answers[10]=1-s.layout[10][2]
 s.flow.changes[10]=2
 s.clock={minutes:5,elapsed:4812,active:1900}
 s.finished=15000
 const {rows,net}=cal.score(s)
 const blocks=mockBlocks(rows,1)
 assert.deepEqual(blocks,[{first:1,last:10,correct:1,wrong:0,blank:9,net:1},{first:11,last:15,correct:0,wrong:1,blank:4,net:-1}])
 assert.equal(blocks[0].net+blocks[1].net,net)
 assert.deepEqual(mockMatch(s,rows,depthData,{status:'changed',block:'2',query:s.ids[10]}),[10])
 assert.deepEqual(mockMatch(s,rows,depthData,{status:'wrong',block:'1'}),[])
 const repeat=mockReplay([s],0,s.origin,16000)
 ui.validate({mocks:[s,repeat]})
 assert.ok(repeat.flow.changes.every(v=>v===0))
 assert.equal(repeat.clock,undefined)
 const v={index:0,pos:10,status:'changed',block:'2',query:'',level:'',subject:'',all:false}
 ui.validate({mocks:[s],mockView:v})
 assert.throws(()=>ui.validate({mocks:[s],mockView:{...v,block:'3'}}))
 for(const mutate of [r=>r.flow.immediate=true,r=>r.clock.active=5000,r=>r.flow.changes[5]=-1,
    r=>r.flow.changes.pop(),r=>r.selection.module='D08.M01',r=>r.selection.topic='D12.M01.T01']){
    const r=structuredClone(s)
    mutate(r)
    assert.throws(()=>ui.validate({mocks:[r]}))
 }
 delete s.flow.changes
 delete s.clock.active
 ui.validate({mocks:[s]})
})

test('Cronômetro · tempo em primeiro plano, inatividade parcial, suspensão e aba oculta',()=>{
 assert.deepEqual(mockDuration(10,5010,100),{elapsed:5000,active:5000})
 assert.deepEqual(mockDuration(119500,120500,0),{elapsed:1000,active:500})
 assert.deepEqual(mockDuration(120500,121500,0),{elapsed:1000,active:0})
 for(const [last,now] of [[0,90000],[null,250],[100,5]])assert.deepEqual(mockDuration(last,now,0),{elapsed:0,active:0})
})
