import test from 'node:test'
import assert from 'node:assert/strict'
import {tstCases} from '../src/courtTST091.js'

// Conferência da opção efetivamente exibida com cálculos independentes.
// As posições dos distratores não entram no cálculo da solução.
test('TST17 · conferir as 100 chaves por cálculo, enumeração de possibilidades e respostas de referência',()=>{
 const bank=tstCases('TST17')
 assert.equal(bank.length,100)
 const byId=new Map(bank.map(q=>[q.id,q]))
 const checked=new Set()
 const key=n=>{checked.add(Number(n));const q=byId.get('TST17.X.v1.Q'+n);return q.options[q.answer][0]}
 const ints=n=>Array.from({length:n},(_,i)=>i+1)
 const satisfying=(n,condition)=>ints(n).filter(condition)
 const digits=ints(120).join('')
 const pairs=['PQ','PR','PS','QR','QS','RS']
 const numeric={
  1:48+17-29,2:-7+12-3,3:40-3*(8-2)+4,4:12-187%12,5:46+Math.ceil(46/10),6:4**3,7:(-4)**2-2*(-2)**3,8:372-327,9:digits.length,
  10:Math.ceil(8*18/25)*25-8*18,11:satisfying(100,x=>x%12===0&&x%18===0)[0],12:satisfying(84,x=>84%x===0&&126%x===0).at(-1),
  13:satisfying(9,x=>(7302+10*x)%9===0)[0],14:satisfying(80,x=>x>=20&&x%6===0&&x%4===0).length,
  15:satisfying(90,x=>x>60&&x%5===2&&x%7===2)[0],16:satisfying(90,x=>x%4===0||x%6===0).length,
  17:60*(1-1/4-2/5),18:24/(2/3/2),20:3/4*8,21:1/2+2/3+5/6,24:45/(7/10-2/5),
  25:84*4/7,26:1440/6*9,27:8*15/10,28:6*250/100,29:2600/3/(1/2+1/3+1/4),30:34/(7-5)*12,
  31:1/(1/6+1/3),32:750/(360/3/4)/5,33:2/(1/30+1/60),34:30/5,35:240*.35,36:448/1.12,
  37:100*(.55-.4)/.4,38:100*(1-(1-.2)*(1-.15)),39:140+140/.7*.3/2,40:900/.6/.75,41:44-50*.8,
  44:satisfying(80,x=>(60+x)/(80+x)===.8)[0],45:8+7*9,47:ints(5).reduce((v,i)=>i%2?v*2:v-3,6),
  49:ints(3).reduce(([a,b])=>[b,a+b],[2,5])[1],50:ints(10).reduce((v,i)=>v+2*i,0),
  53:Number(digits[34]),54:ints(6).reduce((v,i)=>v+1+i,0),58:satisfying(31,x=>(x+4)%7!==0).length,
  64:satisfying(200,x=>x%4===0&&x%6===0&&x%7===0)[0],65:8+12-1,91:(37+9)/2,
  92:satisfying(20,x=>3*x+8===2*(x+8))[0],93:satisfying(6,x=>6*x+(6-x)*4===30)[0],94:27+25-(45-5),
  95:8+3*(Math.ceil((13*60+5-9*60-50)/60)-1),96:36-(36/3+6)/2,97:(60-20)/(.30-.10),98:6*42/(8+6),
  100:pairs.filter(s=>(!s.includes('P')||s.includes('Q'))&&s!=='QR'&&s.includes('P')!==s.includes('S')).length
 }
 for(const [id,answer] of Object.entries(numeric)){
  const value=Number.parseFloat(key(id).replace(/^R\$ /,'').replace('.','').replace(',','.'))
  assert.ok(Math.abs(value-answer)<1e-6,'TST17 Q'+id)
 }
 const lost=['Rui','Sol','Tom'].filter(person=>[person==='Sol',person==='Tom',person!=='Sol'].filter(Boolean).length===1)
 assert.equal(key(73),lost.join(' ou ')+', sem outra possibilidade')
 const drawers=satisfying(4,x=>x!==1&&[x===1,x===2,x%2===0,x!==4].filter(Boolean).length===2)
 assert.deepEqual(drawers,[])
 assert.equal(key(76),'Nenhuma satisfaz as condições')
 assert.equal(key(99),'10h'+satisfying(30,x=>x%8===0&&(x-4)%12===0)[0])
 assert.equal(key(19),4*150/5+'/150')
 assert.equal(key(22),'1/'+Math.round(1/(5/8-7/12))+' a favor da segunda')
 assert.equal(key(23),Math.round((1-5/6)*(1-3/10)*60)+'/60')
 assert.equal(key(42),'Aumento de '+Math.round((1.5*.8-1)*100)+'%')
 assert.equal(key(43),Math.floor(100/3)+' e '+(100%3)+'/3%')
 assert.equal(key(46),['Âmbar','Azul','Verde','Branco'][(58-1)%4])
 assert.equal(key(48),String.fromCharCode(65+(3+3*8)%26))
 assert.equal(key(51),'8h'+(3+5+7+9))
 let term=81
 while(term>=20)term=term%2?term+1:term/2
 assert.equal(key(52),String(term))
 const hour=minutes=>Math.floor(minutes/60)+'h'+String(minutes%60).padStart(2,'0')
 assert.equal(key(55),hour((16*60+10)-(14*60+35)))
 assert.equal(key(56),hour(7*60+5*62))
 const days=['Domingo','Segunda-feira','Terça-feira','Quarta-feira','Quinta-feira','Sexta-feira','Sábado']
 assert.equal(key(57),days[(3+45)%7])
 assert.equal(key(59),['Norte','Leste','Sul','Oeste'][(4+1-2)%4])
 assert.equal(key(60),'Nordeste')
 assert.equal(key(61),hour(12*60-3*60-40))
 assert.equal(key(62),days[(5+2)%7])
 assert.equal(key(63),String(12*(3-2)))
 assert.equal(key(66),'Segundo')
 const arrangements=a=>a.length?a.flatMap(x=>arrangements(a.filter(y=>y!==x)).map(other=>[x,...other])):[[]]
 const only=(id,items)=>assert.deepEqual([...new Set(items)],[key(id)],'Q'+id)
 const folders=arrangements(['Vermelha','Branca','Preta','Azul','Verde'])
 only(67,folders.filter(a=>a[0]==='Vermelha'&&a[4]==='Branca'&&a.indexOf('Verde')===a.indexOf('Azul')+1&&a.indexOf('Preta')<a.indexOf('Azul')).map(a=>a[2]))
 only(68,arrangements(['Ana','Bruno','Carla','Davi']).filter(([a,c,b])=>a==='Ana'&&b==='Bruno'&&c==='Carla').map(a=>a[3]))
 assert.equal(key(69),'Tio-avô')
 only(70,arrangements(['Ana','Bia','Célia']).filter(([,p,r])=>p==='Bia'&&r!=='Célia').map(a=>a[0]))
 only(71,arrangements(['A','B','C']).filter(a=>a[1]!=='A'&&a.indexOf('B')>a.indexOf('C')&&a[0]!=='C').map(a=>days[a.indexOf('B')+1]))
 only(72,arrangements(['Liso','Pautado','Quadriculado']).filter(([l,p,q])=>l==='Pautado'&&p!=='Pautado'&&q!=='Quadriculado').map(a=>a[2]))
 only(74,arrangements(ints(5)).filter(a=>a.indexOf(4)>a.indexOf(1)&&a.indexOf(4)<a.indexOf(5)&&a[4]===2&&a.indexOf(3)===a.indexOf(5)+1).map(a=>'Senha '+a[1]))
 only(75,arrangements(['K','L','M','N']).filter(([a,b,c])=>['K','L'].includes(a)&&['L','M'].includes(b)&&c==='M').map(a=>a[3]))

 // Itens verbais conferidos por leitura e, nos conectivos, por tabelas-verdade.
 const booleans=[false,true]
 const truth=booleans.flatMap(a=>booleans.map(b=>[a,b]))
 const implication=truth.filter(([a,b])=>!a||b)
 only(77,implication.filter(([urgent])=>urgent).map(([,label])=>label?'M recebe etiqueta vermelha':null))
 only(78,implication.filter(([,guard])=>!guard).map(([open])=>!open?'O prédio não abriu nesse domingo':null))
 assert.deepEqual(implication.filter(([,alarm])=>alarm).map(([smoke])=>smoke),[false,true])
 assert.equal(key(79),'A detecção é possível, mas não está provada')
 assert.equal(key(80),'A credencial é necessária e não suficiente')
 assert.equal(key(81),'Existem urgentes que não estão arquivados')
 assert.equal(key(82),'Um ativo com endereço desatualizado')
 assert.equal(key(83),'Toda sala com janela possui ventilador')
 assert.ok(truth.every(([s,n])=>!(s&&n)===(!s||!n)))
 assert.equal(key(84),'Falta assinatura ou falta numeração, inclusive se faltarem ambas')
 only(85,truth.filter(pair=>!implication.includes(pair)).map(([a,b])=>a&&!b?'O pedido chegou na segunda e não foi analisado na terça seguinte':null))
 assert.equal(key(86),String(truth.filter(([day,night])=>day!==night).length))
 const p=true,q=false,r=true
 const expressions={'P ou Q':p||q,'P e (Q ou não R)':p&&(q||!r),'Não Q e R':!q&&r,'Se Q, então P':!q||p,'P se e somente se R':p===r}
 only(87,Object.keys(expressions).filter(s=>!expressions[s]))
 assert.equal(key(88),'Não houve emissão do cartão')
 assert.equal(key(89),'É possível que todos tenham lido o mesmo relatório')
 assert.equal(key(90),'Todo relatório com anexos merece revisão')
 assert.deepEqual(ints(100).filter(i=>!checked.has(i)),[])
})
