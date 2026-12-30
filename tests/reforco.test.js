import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {corpus,documentaryItems} from '../src/corpus.js'
import {additionalCorpus} from '../src/additional.js'
import {extraLinks} from '../src/extraLinks.js'
import {documentaryBank,additionalBank,reinforcementBank} from '../src/depthData.js'

const registry=[...corpus,...additionalCorpus.map(c=>({...c,requirements:extraLinks[c.id]}))]
const raw=readFileSync(new URL('../content/trilhas/reforco.banco',import.meta.url),'utf8')
const items=documentaryItems(raw,registry,'reforco.banco')
const previous=[...documentaryBank,...additionalBank]
const normalize=s=>s.normalize('NFC').toLocaleLowerCase('pt-BR').replace(/\s+/g,' ').trim()

test('Reforço · duas novas questões em famílias da matriz de cada concurso, com quatro devolutivas',()=>{
 assert.deepEqual(reinforcementBank,items,'Regenere os bancos com node scripts/deepen.mjs')
 assert.equal(items.length,20)
 const prompts=new Set(previous.map(q=>normalize(q.prompt)))
 for(const exam of registry){
  const group=items.filter(q=>q.corpusId===exam.id)
  assert.equal(group.length,2,exam.id)
  assert.equal(new Set(group.map(q=>q.family)).size,2,exam.id)
  assert.deepEqual(group.map(q=>q.id.split('.').at(-1)).sort(),['21','22'])
  for(const q of group){
   assert.ok(previous.some(old=>old.corpusId===q.corpusId&&old.family===q.family),q.id)
   assert.ok(!prompts.has(normalize(q.prompt)),q.id)
   prompts.add(normalize(q.prompt))
   assert.equal(new Set(q.options.map(normalize)).size,5,q.id)
   assert.equal(new Set(q.distractions.map(normalize)).size,4,q.id)
   assert.ok(q.distractions.every(note=>note.length>=15)&&q.reason.length>=45,q.id)
   assert.equal(q.review,'pending',q.id)
  }
 }
})

test('Reforço · gabaritos conferidos por cálculo, enumeração ou leitura do comando',()=>{
 let southPairs=0,falseRows=0
 for(let i=0;i<7;i++)for(let j=i+1;j<7;j++)if(i<3||j<3)southPairs++
 for(let mask=0;mask<16;mask++){
  const [p,q,r,s]=[1,2,4,8].map(bit=>Boolean(mask&bit))
  if(!(!(p!==q)||r||s))falseRows++
 }
 const elapsed=8*60+35+35+10+20
 const neither=120-(72-32)-(60-32)-32
 const amounts={
  FLORES24:[Math.floor(53/6),Math.floor(elapsed/60)+'h'+elapsed%60],
  IBGE25:[southPairs,'1/'+120/neither],
  CAMARA23:[falseRows,'Adiou a audiência para sexta-feira.'],
  PRF18:[72*1000*25/3600+' m',120/(60/40+60/60)+' km/h'],
  TJDFT22:['Pedidos de abril concluídos no prazo divididos pelo total recebido em abril.','A unidade já havia recebido solicitações presenciais antes.'],
  RFB22:['R$ '+(4500-60*(4000+400)/80).toLocaleString('pt-BR'),90*100/150+'%'],
  SEFMG22:['R$ '+Math.round(8000*1.05**3-(8000+400*3)),'R$ '+((150-20-8)-(90-20))+' mil'],
  PEROLANDIA24:['R$ '+((1850-1000-500)/100).toFixed(2).replace('.',','),45*2/3],
  UFPR23:[Array.from({length:8},(_,i)=>12+2*i).reduce((a,b)=>a+b,0),((8+2)*(5+2)-8*5)+' m²'],
  UFERSA24:['R$ '+(30*8+20*13)*(50-12)/50,'Débito em Bancos e crédito em Caixa.']
 }
 for(const q of items){
  const expected=String(amounts[q.corpusId][Number(q.id.split('.').at(-1))-21])
  assert.equal(q.options[0],expected,q.id)
  assert.ok(!q.options.slice(1).includes(expected),q.id)
 }
})
