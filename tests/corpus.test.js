import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {corpus,documentaryItems} from '../src/corpus.js'
import {catalog} from '../src/catalog.js'
import {blueprints} from '../src/blueprints.js'
import {depthData,depthItems} from '../src/depthData.js'
import {createCalibration} from '../src/calibration.js'
import {plans,shuffle} from '../src/engine.js'

const raw=readFileSync(new URL('../content/trilhas/documental.banco',import.meta.url),'utf8')
const items=documentaryItems(raw)
const cal=createCalibration(catalog,blueprints,[...depthItems,...items],plans,shuffle)
const question=ref=>items.find(q=>q.id.endsWith('.DOC.'+ref))
const answer=ref=>question(ref).options[0]

test('O manifesto separa cadernos e inclui desde o edital até o gabarito da versão declarada',()=>{
 const expected={
  FLORES24:[30,240,4,[]],
  IBGE25:[60,180,5,[54]],
  CAMARA23:[60,240,5,[43,44,57]],
  PRF18:[120,270,2,[3,31,33,61,62,72,73,75,83,91,109,113]]
 }
 assert.deepEqual(corpus.map(c=>c.id),Object.keys(expected))
 const ids=new Set()
 for(const c of corpus){
  const {total,minutes,choices,annulled,booklet,blocks,scoring}=c.blueprint
  assert.deepEqual([total,minutes,choices,annulled],expected[c.id])
  assert.ok(booklet&&blocks.length&&scoring&&c.analyst&&c.note)
  assert.equal(c.review,'pending')
  assert.ok(Object.hasOwn(plans,c.school))
  assert.equal(blueprints.find(b=>b.id===c.board).choices,choices)
  for(const type of ['edital','retificacao','prova','gabarito'])assert.ok(c.documents.some(d=>d.type===type))
  for(const d of c.documents){
   assert.match(d.url,/^https:\/\/(conhecimento\.fgv\.br|sistemas\.institutoverbena\.ufg\.br|cdn\.cebraspe\.org\.br)\//)
   assert.ok(!ids.has(d.id)&&d.title&&d.locator&&d.rights&&d.verifiedAt===c.verifiedAt)
   ids.add(d.id)
  }
  for(const r of c.requirements){
   assert.ok(!ids.has(r.id)&&r.note&&r.locator&&r.title)
   ids.add(r.id)
   assert.ok(c.documents.some(d=>d.type==='edital'&&d.id===r.documentId))
   assert.ok(['U','C','R','X'].includes(r.scope))
   assert.ok(['full','partial','pending','unmapped','excluded'].includes(r.status))
   assert.equal(r.topics.length>0,['full','partial'].includes(r.status))
   assert.equal(r.scope==='X',r.status==='excluded')
  }
 }
 assert.equal(corpus.flatMap(c=>c.documents).length,23)
 assert.equal(corpus.flatMap(c=>c.requirements).length,40)
})

test('Oitenta enunciados novos têm resolução, devolutiva individual e vínculo real com habilidade e requisito',()=>{
 assert.equal(items.length,80)
 assert.equal(new Set(items.map(i=>i.topicId)).size,items.length)
 assert.deepEqual([...new Set(items.map(q=>q.level))].sort(),[1,2,3,4,5,6,7])
 const normalize=s=>s.toLowerCase().normalize('NFC').replace(/\s+/g,' ')
 const seen=new Set([...depthItems.map(i=>i.prompt),...Object.values(depthData).flatMap(t=>t.examples.map(e=>e[0]))].map(normalize))
 for(const c of corpus){
  const batch=items.filter(q=>q.corpusId===c.id)
  assert.equal(batch.length,20)
  assert.deepEqual(new Set(batch.map(q=>q.topicId)),new Set(c.topics))
  for(const q of batch){
   assert.ok(c.requirements.find(r=>r.id===q.requirementId).topics.includes(q.topicId))
   assert.ok(depthData[q.topicId]&&q.skill&&q.levelReason&&q.reason)
   assert.equal(q.family,q.topicId)
   assert.equal(q.objective,q.topicId+'.O1')
   assert.equal(q.review,'pending')
   assert.equal(q.bank,'simulado')
   assert.equal(q.distractions.length,4)
   assert.equal(new Set(q.options).size,5)
   assert.ok(!seen.has(normalize(q.prompt)),q.id)
   seen.add(normalize(q.prompt))
  }
 }
})
test('O compilador recusa vínculo inexistente, chave reutilizada, alternativa repetida e dados corrompidos',()=>{
 const [a,b]=raw.trim().split(/\r?\n/).map(row=>row.split('|'))
 for(const [i,value] of [[0,'INVALIDO24.01'],[0,'FLORES24.00'],[1,'D99.M01.T01'],[2,'8'],[4,' '],[7,a[6]],[12,a[13]],[15,'</script>']]){
  const row=a.slice()
  row[i]=value
  assert.throws(()=>documentaryItems(row.join('|')),/linha 1/)
 }
 for(const i of [0,5]){
  const row=b.slice()
  row[i]=a[i]
  assert.throws(()=>documentaryItems([a,row].map(r=>r.join('|')).join('\n')),/linha 2/)
 }
})
test('32 perfis preservam cada chave autoral ao embaralhar alternativas e propor julgamentos',()=>{
 for(const b of blueprints)for(const q of items){
  const {options,answer,proposal,layout}=cal.question(b.id,48753,q.id)
  assert.equal(new Set(options).size,b.choices)
  assert.equal(layout[0],q.revision)
  assert.equal(options[answer],b.choices===2?(proposal===q.options[0]?'Certo':'Errado'):q.options[0])
 }
})
test('Uma seleção documental obedece ao recorte e explicita escassez sem misturar outro banco',()=>{
 for(const c of corpus){
  const params={board:c.board,school:c.school,area:'',target:4,repeat:false,size:20,document:c.id}
  const make=(size,history=[])=>cal.make(history,{...params,size},()=>true,128,1234)
  const run=make(20)
  assert.equal(new Set(run.ids).size,20)
  assert.ok(run.ids.every(id=>cal.bank.get(id).corpusId===c.id))
  run.selection={kind:'document',document:c.id,subject:'',exact:false}
  cal.validate([run])
  assert.throws(()=>cal.validate([{...run,selection:{...run.selection,document:'fora'}}]))
  assert.throws(()=>make(30),/20 questões/)
  run.finished=1235
  assert.throws(()=>make(1,[run]),/0 questões/)
 }
})

function permutations(letters){
 return letters?Array.from(letters,c=>permutations(letters.replace(c,'')).map(s=>c+s)).flat():['']
}
test('Conferência independente das dez respostas de Matemática de Flores',()=>{
 const fractions=question('FLORES24.12').options
 const value=s=>s.split('/').map(Number).reduce((a,b)=>a/b)
 const numbers=Array.from({length:15},(_,i)=>i)
 const elapsed=24*60-(22*60+45)+(2*60+10)
 const gains=[16-9,24-21,18-13,15-6,19-11]
 assert.deepEqual(Array.from({length:10},(_,i)=>answer('FLORES24.'+(11+i))),[
  (Math.floor(42607/1000)%10*1000).toLocaleString('pt-BR'),
  [...fractions].sort((x,y)=>value(y)-value(x))[0],
  String(40-(16+8)/6*3),String(72/6*9),'R$ '+144/0.8,
  numbers.find(x=>x*(x+2)===48)+' m',String(numbers.find(x=>4*x+3*(14-x)===50)),
  Math.floor(elapsed/60)+' h '+elapsed%60+' min',
  ['Segunda','Terça','Quarta','Quinta','Sexta'][gains.indexOf(Math.max(...gains))]+'-feira',
  (9+12-Math.hypot(9,12))+' m'
 ])
})
test('IBGE combina escalas, fluxo, contagem exaustiva, probabilidade sem reposição e média com zero',()=>{
 const key=n=>answer('IBGE25.'+String(n).padStart(2,'0'))
 assert.equal(key(5),6*1.5+' cm na cópia e '+(6*80000/1e5).toLocaleString('pt-BR')+' km no terreno')
 assert.equal(key(7),'+'+(700-500+310-450)+' e −'+(450-310))
 assert.equal(Math.round(100*(200/500-240/800)),10)
 assert.match(key(8),/produziu mais, mas perdeu dez pontos percentuais/)
 const paths=permutations('ABCDE').filter(s=>!/AB|BA/.test(s))
 assert.equal(key(14),String(paths.length))
 const draws=[]
 for(let i=0;i<8;i++)for(let j=i+1;j<8;j++)draws.push(i>=5||j>=5)
 const [a,b]=key(15).split('/').map(Number)
 assert.equal(a/b,draws.filter(Boolean).length/draws.length)
 assert.equal(key(16),String(Math.floor((7500-300)/400)))
 assert.equal(key(17),String(4200-36*100))
 const entries=[12,0,null,'ausente',18].filter(x=>typeof x==='number')
 assert.equal(key(20),String(entries.reduce((s,x)=>s+x,0)/entries.length))
})
test('Câmara usa valorações, permutações e agregação sem duplicar pedidos',()=>{
 const key=n=>answer('CAMARA23.'+n)
 let truth=0
 const comparison=new Set()
 for(const p of [0,1])for(const q of [0,1]){
  comparison.add(Number(!p||q)+','+Number(!q||p))
  for(const r of [0,1])if((p||q)&&(!p||r))truth++
 }
 assert.equal(key(11),String(truth))
 assert.ok(comparison.has('0,1')&&comparison.has('1,0'))
 assert.match(key(12),/^Nenhuma/)
 const order=permutations('ABCDE').filter(s=>/B.*AD.*C/.test(s)&&!/^E|E$/.test(s))
 assert.deepEqual([...new Set(order.map(s=>s[0]))],[key(13)])
 assert.equal(key(14),(8+4)+' m a leste e '+(9-6)+' m ao sul')
 const tasks=permutations('CEST').filter(s=>'CS'.includes(s[0])&&'ES'.includes(s[1])&&s[2]==='C')
 assert.deepEqual(tasks.map(s=>['Ana','Beto','Caio','Dora'][s.indexOf('T')]),[key(15)])
 const places=['A','B','C'].filter(x=>[x==='A'||x==='B',x==='C'||x==='B',x!=='A'].filter(Boolean).length===2)
 assert.deepEqual(places.map(x=>'Somente em '+x),[key(16)])
 assert.equal(key(19),(100*(90+10)/(100+20)).toFixed(1).replace('.',',')+'%')
 const prices={P:40,Q:40,R:70}
 assert.ok(key(20).endsWith('R$ '+[...new Set(['P','P','Q'])].reduce((s,id)=>s+prices[id],0)+'.'))
})
test('PRF inclui transformação de dados, contagem com sobreposição e sinais na cinemática',()=>{
 const key=n=>answer('PRF18.'+String(n).padStart(2,'0'))
 assert.equal(key(6),String((2*2+3)**2-1))
 assert.equal(key(7),(34+(9-2)*(58-34)/(6-2))+' litros')
 assert.equal(key(8),String(Array.from({length:8},(_,i)=>32+4*i).reduce((s,x)=>s+x,0)))
 assert.equal(key(9),((8*15-22)/7)+' segundos')
 const transformed=[2,8].map(x=>2*x+4)
 const mean=(transformed[0]+transformed[1])/2
 assert.equal(key(10),mean+' e '+transformed.reduce((s,x)=>s+(x-mean)**2,0)/2)
 const triple=(100-8)-(55+45+40)+(20+18+16)
 assert.equal(key(11),String((20-triple)+(18-triple)+(16-triple)))
 assert.equal(key(12),'Aumento de '+Math.round(100*(1.2*1.2*0.75-1))+'%')
 assert.equal(key(13),Math.hypot(3,4)+' m/s')
 const [num,den]=key(14).split(' ')[0].split('/').map(Number)
 assert.equal(num/den,(40-15)/(10+5))
 assert.equal(key(15),((14-4)*5)+' J')
 assert.equal(key(16),'+'+((3*4+1*(-2))/(3+1)).toLocaleString('pt-BR')+' m/s')
})
