import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'

// A chave editorial é o primeiro campo de resposta. As contas abaixo são
// independentes da geração, das alternativas embaralhadas e da resolução.
function load(file){
 const text=readFileSync(new URL('../content/provas/'+file,import.meta.url),'utf8')
 const items=new Map()
 for(const line of text.trim().split(/\r?\n/)){
   const [key,section,prompt,right,solution,...wrong]=line.split('|')
   assert(!items.has(key),key)
   const options=[right,...wrong.map(x=>x.split('~')[0])]
   assert.equal(options.length,5,key)
   assert.equal(new Set(options).size,5,key)
   items.set(key,{options,section,prompt})
 }
 return items
}
const basic=load('linguagem08base.itens'),applied=load('linguagem08.itens')
const range=n=>Array.from({length:n},(_,i)=>i)
const sum=a=>a.reduce((x,y)=>x+y,0)
const percent=n=>100*n
const ordered=a=>a.length===1?[a]:a.flatMap(v=>ordered(a.filter(x=>v!==x)).map(row=>[v,...row]))
const recurrence=(initial,count,next)=>{
 const terms=[...initial]
 while(terms.length<count)terms.push(next(terms))
 return terms.at(-1)
}
function value(text){
 const s=text.replace(/^R\$ /,'').replace(/(?: minutos| anos| km|ª|%)$/,'').replaceAll('−','-')
 if(/^\d+\/\d+$/.test(s)){
  const [n,d]=s.split('/').map(Number)
  return n/d
 }
 assert(/^-?\d+(?:\.\d{3})*(?:,\d+)?$/.test(s),text)
 return Number(s.replaceAll('.','').replace(',','.'))
}
function verify(bank,pairs){
 let checked=0
 for(const [id,[a,b]] of Object.entries(pairs)){
  for(const [side,answer] of [['A',a],['B',b]]){
   if(answer===null)continue
   checked++
   const key=id+'.'+side, {options,prompt}=bank.get(key)
   const match=options.map(x=>typeof answer==='number'?Math.abs(value(x)-answer)<1e-8:x===answer)
   assert.deepEqual(match,[true,false,false,false,false],key+' · '+prompt)
  }
 }
 return checked
}
test('Linguagens e exatas · quatro seções e quatro enunciados distintos por módulo',()=>{
 const ids=new Set([...basic.keys()].map(id=>id.slice(0,7)))
 assert.equal(ids.size,80)
 assert.equal(basic.size,160)
 assert.equal(applied.size,160)
 for(const id of ids){
   const rows=[basic,applied].flatMap(bank=>['A','B'].map(key=>bank.get(id+'.'+key)))
   assert.equal(new Set(rows.map(r=>r.section)).size,4,id)
   assert.equal(new Set(rows.map(r=>r.prompt)).size,4,id)
 }
})
test('L2 · substituição, geometria, capitalização, conjuntos e leitura de dados',()=>{
 const interval=[14,9,22,16],outliers=[21,23,22,220,24]
 const sorted=[...outliers].sort((a,b)=>a-b),median=sorted[2]
 const slots=[1,3,5].filter(v=>[2,3,6].includes(v))
 const juice=['Manga','Goiaba','Limão'].filter(x=>['Uva','Limão','Caju'].includes(x))
 const classes=n=>n<10?'Classe A':n<20?'Classe B':'Classe C'
 const [first,second,last]=[17,42,26].sort((a,b)=>b-a)
 const word='ABCDEFGHIJKLMNOPQRSTUVWXYZ'
 const segment=range(100).find(x=>2*x===6*5)
 const transposed=Array.from({length:12},()=>Array(7))
 const bounds=[-3,3].map(x=>42+x)
 const ymax=range(20).sort((x,y)=>(x-8)**2-(y-8)**2)[0]
 const pairs=range(6).flatMap(i=>range(6).filter(j=>i<j))
 const mean=[30,50].reduce((x,y)=>x+y)/2
 const checked=verify(basic,{
  'D09.M08':[transposed.length+' × '+transposed[0].length,null],
  'D08.M05':[-(7**2),6/1000],
  'D08.M08':[3.14*20,sum(Array(4).fill(12*5))],
  'D09.M01':[null,Math.hypot(5,12)],
  'D09.M02':[3**4,Math.min(...[7,-7].map(d=>2+d))],
  'D09.M03':[null,(50*3**3)/(50*3**2)],
  'D09.M04':[17+(45-17)/2,sum(range(80).map(n=>8*0.5**n))],
  'D09.M05':[segment,180/6],
  'D09.M06':[8/Math.hypot(8,15),Math.hypot(2-2,4-13)],
  'D09.M07':[1.35*1000,75/3],
  'D09.M09':[4*3-2,ymax],
  'D10.M01':[new Set('ABC'+'BCD').size,juice[0]],
  'D10.M05':[17+18-11,Math.abs(12*2-(-15*2))],
  'D11.M01':[26+6,word[word.indexOf('B')+3*4]],
  'D11.M02':[5+1,null],
  'D11.M03':['(−'+Math.abs(3)+', '+2+')',null],
  'D12.M01':[672-630,18/12],
  'D12.M02':[400*1.05**2,300+3*6],
  'D12.M03':[100*0.9**2,percent(1-136/160)],
  'D12.M05':[450,null],
  'D13.M01':[7+5,pairs.length],
  'D13.M02':[slots[0],percent(28/80)],
  'D13.M03':[range(6).filter(i=>(i+1)%2===0).length/6,mean],
  'D13.M04':[null,100/2],
  'D14.M04':[Math.max(...interval)-Math.min(...interval),percent(6/40)],
  'D15.M03':[null,bounds.join(' e ')+' minutos'],
  'D15.M05':[percent(.64),null],
  'D16.M01':[[[31,18],[24,21]][1][1],classes(20)],
  'D16.M02':[19-12,100*96/80],
  'D16.M03':[null,outliers.find(x=>Math.abs(x-median)>100)],
  'D16.M04':[null,first+', '+second+' e '+last]
 })
 assert.equal(checked,51)
})
test('L3 · gabaritos recalculados por enumeração, contagem, equações e medidas',()=>{
 const side=range(10).find(n=>n**3===343)
 const places=range(100).find(n=>n*(n-5)===84)
 const roots=range(11).filter(x=>2*Math.abs(x-5)===6)
 const seats=range(5).map(i=>18+3*i)
 const growth=range(4).map(i=>5*2**i)
 const cylinder=3*3**2*8
 const cost=t=>t*t+3*t
 const mid=(x,y)=>(x+y)/2
 const leaders=range(5).flatMap(i=>range(4).filter(j=>j!==i))
 const arrangements=ordered([...'LIVRO']).filter(a=>Math.abs(a.indexOf('I')-a.indexOf('O'))===1)
 const sample=[2,2,6,6]
 const returns=[300,280,320]
 const recovery=returns.findIndex((_,i)=>sum(returns.slice(0,i+1))>=840)
 const support=range(9).flatMap(i=>range(9).filter(j=>i!==j).map(j=>[i,j]))
 const valid=support.filter(([i,j])=>i<4&&j>=4)
 const moment=18*60-20-10
 const systematic=range(600).map(i=>i+1).filter(v=>v%10===4)
 const bias=48-50
 const matrix=[4,3],column=[3,1]
 assert.equal(matrix[1],column[0])
 const checked=verify(applied,{
  'D07.M01':[null,Math.floor(moment/60)+' h '+moment%60],
  'D08.M05':[side**2,2**4],
  'D08.M08':[2*(11+7-2),80-4*3/2],
  'D09.M01':[(6-2)**2+3*6,range(7).map(i=>i-3).filter(i=>i<0).length],
  'D09.M02':[range(30).find(n=>38+12*n===146),places],
  'D09.M03':[(20*17-10*29)/(20-10),roots.join(' e ')],
  'D09.M04':[sum(seats.slice(-2)),sum(growth)],
  'D09.M05':[Math.sqrt(13**2-5**2)-9,8*6+(14-8)*6/2-10],
  'D09.M06':['('+String(mid(-6,4)).replace('-','−')+', '+mid(3,9)+')',18*0.5+2],
  'D09.M07':[cylinder*.75,(1-1/3)*30*9],
  'D09.M08':[null,matrix[0]+' × '+column[1]+', um custo por obra.'],
  'D09.M09':[(cost(5)-cost(3))/2,mid(2*1+4,2*4+4)*(4-1)],
  'D10.M01':[46-18,[...'ABC'].filter(x=>x!=='B').flatMap(()=>range(4)).length],
  'D10.M05':[Math.ceil(50/7),['Domingo','Segunda-feira','Terça-feira','Quarta-feira','Quinta-feira','Sexta-feira','Sábado'][(5+9*3)%7]],
  'D11.M01':[recurrence([4],6,a=>a.length%2?a.at(-1)+3:2*a.at(-1)),recurrence([3,5],5,a=>a.at(-1)+a.at(-2))],
  'D11.M02':[(30-3)-(12-3)+1,Math.abs(5-8)+4],
  'D11.M03':[['Norte','Leste','Sul','Oeste'][(3+1+2)%4],(20-12)+(20-4)],
  'D12.M01':[percent(1.21/1.10-1),percent(1.04**2-1)],
  'D12.M02':[90/(750*.02),720/1.2**2],
  'D12.M03':[2000*(1-.02*3),1080/(1+4*.05)],
  'D12.M04':[1200/4+1200*.75*.02,40/.01],
  'D12.M05':[1331/1.1**2-1000,'Ao fim do '+['primeiro','segundo','terceiro'][recovery]+' ano.'],
  'D13.M01':[leaders.length,arrangements.length],
  'D13.M02':[1-3/16,(24+20-8)/60],
  'D13.M03':[12/20,valid.length/support.length],
  'D14.M01':[null,percent((9+15)/40)],
  'D14.M02':[null,[17,28-12].join(' e ')],
  'D14.M04':[sum(sample.map(t=>(t-sum(sample)/sample.length)**2))/sample.length,(60-72)/8],
  'D15.M01':[null,'Sistemático, '+systematic.length+' pessoas.'],
  'D15.M02':[null,20-2-1],
  'D15.M03':[String(bias).replace('-','−')+', '+(bias<0?'subestimação':'superestimação')+' em média.',
    'O segundo, com redução de '+(9-4)+' unidades de variância.'],
  'D15.M04':[null,percent(1-.18)],
  'D15.M05':[17-(8+3*4),null],
  'D15.M06':[80*60/200,null],
  'D16.M01':[1835-1460,(2.4+1.7)*1000],
  'D16.M02':[percent(1-180/240),percent((20*.9+80*.6)/100)],
  'D16.M03':[85-5,null],
  'D16.M04':[null,150*1.2-165]
 })
 assert.equal(checked,65)
})
