import {test} from 'node:test'
import assert from 'node:assert/strict'
import {depthData} from '../src/depthData.js'
import {lab093,labs093,calculateLab093 as calculate} from '../src/labs093.js'

test('Laboratórios · modelos próprios no catálogo, sem nota, resposta de transferência só após abrir',()=>{
 const labs=Object.entries(labs093)
 assert.equal(labs.length,18)
 for(const key of ['title','goal','transfer','solution','kind'])assert.equal(new Set(labs.map(([,lab])=>lab[key])).size,18)
 for(const [id,lab] of labs){
    assert.ok(depthData[id]?.goal)
    assert.equal(lab.version,1)
    const html=lab093(id),model=calculate(id,lab.fields.map(f=>f.start))
    assert.ok(model.description.length>70&&model.steps.length>=2&&model.trap.length>=25)
    assert.ok(!model.invalid&&model.art.length>60)
    assert.ok(!html.includes(lab.solution))
    assert.match(html,/prática sem nota/)
    assert.match(html,/<figure>/)
    assert.match(html,/class="lx-picture" aria-hidden="true"/)
    assert.doesNotMatch(html,/NaN|undefined|<img|<script|<canvas|<iframe|onerror|onclick/)
    assert.equal((html.match(/<label>/g)||[]).length,lab.fields.length)
    if(model.table){
      assert.ok(model.table[2].every(row=>row.length===model.table[1].length))
      assert.match(html,/<caption>/)
    }
 }
 assert.equal(lab093('__proto__'),'')
 assert.throws(()=>calculate('constructor',[]))
})
test('Laboratórios · entrada malformada nunca preserva dados de um gráfico anterior',()=>{
 for(const [id,lab] of Object.entries(labs093)){
   const data=lab.fields.map(f=>f.start)
   for(const [i,field] of lab.fields.entries()){
     for(const value of [field.min-1,field.max+1,'',false,{},'2e0','0x1','<svg>','4,5','1.3',Infinity,NaN]){
       const invalid=calculate(id,data.map((n,j)=>j===i?value:n))
       assert.equal(invalid.invalid,i)
       assert.ok(!invalid.art&&!invalid.result)
     }
   }
   assert.throws(()=>calculate(id,[]))
 }
 assert.equal(calculate('D08.M04.T01',[4,3]).invalid,0)
 assert.equal(calculate('D13.M02.T01',[0,0]).invalid,0)
 assert.equal(calculate('D54.M01.T01',[1000,1001]).invalid,1)
})
test('Laboratórios · retângulos de fração têm a mesma largura e área marcada',()=>{
 for(let d=1;d<=12;d++)for(let n=0;n<=d;n++){
   const data=calculate('D08.M04.T01',[n,d])
   const drawings=data.art.match(/<svg.*?<\/svg>/g)
   assert.equal(drawings.length,2)
   const areas=drawings.map((svg,i)=>{
     const boxes=[...svg.matchAll(/<rect [^>]+width="([\d.]+)" height="([\d.]+)" fill="([^"]+)"/g)]
     assert.equal(boxes.length,d*(i+1))
     assert.equal(new Set(boxes.map(b=>b[1]+','+b[2])).size,1)
     const marked=boxes.filter(b=>b[3]==='var(--primary)')
     assert.equal(marked.length,n*(i+1))
     return marked.reduce((total,b)=>total+Number(b[1])*Number(b[2]),0)
   })
   assert.ok(Math.abs(areas[0]-areas[1])<.00001)
 }
 assert.match(calculate('D08.M04.T01',[3,8]).steps[2],/37,5%/)
 assert.match(calculate('D08.M04.T01',[1,3]).steps[2],/aproximadamente 33,33%/)
})
test('Laboratórios · reta em ambos os sentidos, geometria e decomposição decimal',()=>{
 for(let a=-10;a<=10;a++)for(let b=-10;b<=10;b++){
   const {art,values:[shift,length]}=calculate('D11.M02.T01',[a,b])
   assert.equal(shift+a,b)
   assert.equal(length,Math.max(a,b)-Math.min(a,b))
   assert.doesNotMatch(art,/--\d/)
 }
 assert.match(calculate('D11.M02.T01',['−3',5]).steps[0],/5 − \(−3\) = 8/)
 for(const a of [1,3,7,12])for(const b of [1,5,12]){
   const {values,art}=calculate('D08.M08.T01',[a,b])
   assert.deepEqual(values,[a+b+a+b,Array(a).fill(b).reduce((x,y)=>x+y)])
   assert.equal((art.match(/<path/g)||[]).length,a+b-2)
 }
 for(const n of [0,9,49,99,199,3099,9999]){
   const {values,steps}=calculate('D08.M01.T01',[n])
   assert.equal(values.reduce((a,b)=>a+b),n)
   assert.equal(values[2],Number(String(n).padStart(4,'0')[2])*10)
   if(n===9999)assert.match(steps[2],/um milhar/)
 }
})
test('Laboratórios · tabela-verdade completa, eventos exaustivos, mediana e base zero',()=>{
 const answers=['1000','1110','1011','1001']
 for(const [i,key] of answers.entries()){
   const model=calculate('D10.M02.T04',[i,0,1])
   assert.equal(model.values.map(Number).join(''),key)
   assert.equal(model.table[2][1][2],key[1]==='1'?'V':'F')
 }
 for(const [stars,squares] of [[0,3],[1,0],[3,7],[16,16]]){
   const m=calculate('D13.M02.T01',[stars,squares])
   assert.equal((m.art.match(/<path/g)||[]).length,stars)
   assert.equal((m.art.match(/<rect/g)||[]).length,squares)
   assert.ok(m.result.includes(stars+'/'+(stars+squares)))
 }
 assert.deepEqual(calculate('D14.M03.T01',[10,20,30,40]).values,[25,25,30])
 assert.deepEqual(calculate('D14.M03.T01',[29,3,5,3]).values,[10,4,26,3])
 assert.deepEqual(calculate('D14.M03.T01',[0,0,0,0]).values,[0,0,0,0])
 assert.deepEqual(calculate('D14.M03.T01',[6,1,6,1]).values,[3.5,3.5,5,1,6])
 assert.deepEqual(calculate('D16.M02.T01',[40,50]).values,[10,.25])
 assert.deepEqual(calculate('D16.M02.T01',[0,40]).values,[40,null])
 assert.match(calculate('D16.M02.T01',[8,6]).result,/−25%/)
})
test('Laboratórios · controle experimental e forças em sentidos de rotação opostos',()=>{
 assert.deepEqual(calculate('D17.M01.T01',[0]).values,[20,1])
 assert.deepEqual(calculate('D17.M01.T01',[1]).values,[30,1])
 assert.deepEqual(calculate('D17.M01.T01',[2]).values,[20,2])
 assert.deepEqual(calculate('D18.M04.T01',[4,3,6,2]).values,[12,12,0])
 assert.deepEqual(calculate('D18.M04.T01',[4,1,4,2]).values,[4,8,-4])
 assert.deepEqual(calculate('D18.M04.T01',[10,6,1,1]).values,[60,1,59])
})
test('Laboratórios · vírgula preservada, relação de sentido e revisão de escrita',()=>{
 assert.deepEqual(calculate('D01.M14.T02',[0]).values,['Não espere.','Não, espere.'])
 assert.deepEqual(calculate('D02.M05.T01',[1]).values,['por isso','consequência'])
 for(let n=0;n<3;n++){
   const proposal=calculate('D05.M02.T04',[n])
   assert.equal(proposal.table[2].filter(r=>r[1]!=='Ainda ausente').length,n+2)
 }
})
test('Laboratórios · fluxo, restauração, logística, prazo e saldos contábeis',()=>{
 assert.deepEqual(calculate('D31.M01.T01',[0]).values,['Teclado','Processador','Monitor'])
 assert.deepEqual(calculate('D35.M04.T01',[0,2]).values,['Segunda','Terça','Quarta'])
 assert.deepEqual(calculate('D35.M04.T01',[1,2]).values,['Segunda','Quarta'])
 assert.deepEqual(calculate('D35.M04.T01',[1,0]).values,['Segunda'])
 assert.deepEqual(calculate('D49.M02.T01',[10,4,15,55]).values,[40,55,true])
 assert.deepEqual(calculate('D49.M02.T01',[10,4,15,56]).values,[40,55,false])
 assert.deepEqual(calculate('D52.M02.T01',[4,7,2]).values,[9,3])
 assert.deepEqual(calculate('D52.M02.T01',[5,5,2]).values,[7,0])
 for(const [price,now] of [[5000,5000],[5000,0],[1234,234],[1600,1400]]){
   const [cash,owed,total]=calculate('D54.M01.T01',[price,now]).values
   assert.equal(cash+price,total)
   assert.equal(total-owed,5000)
 }
})
