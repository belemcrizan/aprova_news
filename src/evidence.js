// Roteiros reservados de análise. Cada coluna do arquivo .pares é uma
// situação nova. As colunas pares e ímpares nunca se cruzam entre A e B.
const capacities=[8,8,10,6,4,4,2]
const labels=['I','II','III','IV','V']
const demands=[
 'Identificar um conceito ou resultado a partir de um indício.',
 'Discriminar duas relações e manter a ordem das respostas.',
 'Aplicar três relações ou identificar uma troca de critérios.',
 'Confrontar uma proposta de classificação com os dados de três casos.',
 'Revisar uma tabela de quatro registros e separar os vínculos sustentados.',
 'Reconstruir os vínculos de quatro casos após uma revisão parcial.',
 'Fazer uma auditoria cruzada dos cinco casos e isolar os erros de classificação.'
]
const ring=(i,step=1)=>labels.map((_,j)=>(i+j*step)%5)
const sequence=values=>values.join('  →  ')
const line=(i,value)=>labels[i]+'. '+value
const key=s=>s.normalize('NFC').toLocaleLowerCase('pt-BR').replace(/\s+/g,' ').trim()
const normalized=values=>values.map(key).sort().join(' / ')
// Em cada posição há duas ocorrências da resposta, duas de outra
// possibilidade e uma terceira. Nenhum vetor repete um rótulo internamente.
// Variar posições e rótulos juntos mantém a primeira linha como chave.
const patterns={
 2:[['01','03','31','13','10'],['01','04','31','14','12']],
 3:[['012','410','432','120','034'],['012','410','432','124','034']],
 4:[['0123','0134','2301','4321','2403'],['0123','0132','2301','4321','2403']],
 5:[['01234','21034','13042','14302','03241'],['01234','21340','13042','14032','03214']]
}
function alternatives(refs,order,seed){
 if(refs.length===1)return order.map(k=>[k])
 const permutation=scramble(refs.map((_,i)=>i),seed*3319)
 const indices=permutation.concat(scramble(order.map((_,i)=>i).slice(refs.length),seed*777))
 return patterns[refs.length][seed%2].map(pattern=>{
   const values=[]
   permutation.forEach((p,i)=>values[p]=order[indices[pattern[i]]])
   return values
 })
}
function scramble(values,seed){
 let x=seed+32317
 for(let i=values.length-1;i>0;i--){
   x=(Math.imul(1664525,x)+1013904223)>>>0
   const j=Math.floor(x*(i+1)/4294967296)
   ;[values[i],values[j]]=[values[j],values[i]]
 }
 return values
}

function compose(id,unit,material,column,level,index){
 const code=column?'AP6-B':'AP6-A'
 const itemId=id+'.'+code+'.L'+level+'.'+(index+1)
 const card=i=>unit.cards[i],name=i=>card(i)[0]
 const evidence=i=>material.pairs[i][column]
 const clue=i=>evidence(i)[0]
 const reason=i=>evidence(i)[1]||card(i)[1]
 const describe=i=>clue(i)+' — '+name(i)+'. '+reason(i)
 const start=(index+(level-1)*2+column)%5
 const seed=Number(id.slice(1,3))*9503+Number(id.slice(-2))*251+column*43+level*11+index
 const inverse=level<=2?index>=5:level===3&&(column===1?index<5:index>=5)
 const step=inverse?column+1:(column?4:1)*(index>=5?2:1)%5
 const base=seed-column*43-index
 const keys=scramble(ring(0),base*3301)
 const order=ring(start,step).map(i=>keys[i])
 const lead=order[0]
 let refs,operation,prompt,options,errors,explanation,signature,positions,omitForFour
 if(level<=3){
   const length=level
   refs=order.slice(0,length)
   const ask=inverse?(length===1?k=>clue((k+step)%5)+'\nResposta a manter — '+name(k):name):clue
   const answer=inverse?clue:name
   const choices=alternatives(refs,order,seed)
   operation=inverse?'Reconstruir a situação':'Aplicar o conceito'
   const command=length===1?(inverse?'A situação foi ligada à resposta errada. Que outra situação corresponde à resposta indicada?':'Qual é a interpretação ou o resultado adequado?'):
     (inverse?'Qual sequência de situações corresponde às respostas abaixo, na mesma ordem?':'Resolva cada caso. Qual sequência traz as respostas na ordem indicada?')
   prompt=command+'\n\n'+refs.map((k,i)=>length===1?ask(k):line(i,ask(k))).join('\n\n')
   options=choices.map(a=>sequence(a.map(answer)))
   positions=choices.map(a=>a.findIndex((v,i)=>refs[i]!==v))
   if(length>1)omitForFour=choices.findIndex(a=>a.every((v,i)=>refs[i]!==v))
   errors=choices.map(a=>{
     const j=a.findIndex((v,i)=>refs[i]!==v)
     if(j<0)return ''
     const k=a[j]
     return (length>1?'Reveja a posição '+labels[j]+'. ':'')+'A opção usou outra relação. '+describe(k)+' Para o caso pedido, confira '+name(refs[j])+'.'
   })
   explanation=refs.map((k,i)=>length===1?describe(k):line(i,describe(k))).join('\n')
   signature=operation+' '+normalized(refs.map(ask))
 }else{
   const n=level===4?3:level===7?5:4
   refs=order.slice(0,n)
   // O gabarito decorre das associações propostas. Cada alternativa incorreta
   // troca um ou mais julgamentos. Não se usa a posição da alternativa como chave.
   const mod=(1<<n)-1
   const mask=scramble(Array.from({length:mod+1},(_,i)=>i),seed-index)[index]
   const suggested=refs.map((k,i)=>(mask>>i)&1?k:(k+1+(seed+i+index)%4)%5)
   const good=refs.map((v,i)=>suggested[i]===v)
   const revise=level===5||level===7&&index===0
   const repair=level===6||level===7&&index===1
   operation=repair?'Reconstituir o resultado da auditoria':revise?'Localizar os registros a corrigir':'Verificar os pares'
   const command=repair?'Verifique a proposta de cada registro. Mantenha os acertos e corrija os erros. Qual é a sequência final de respostas?':
    revise?'Cada registro traz uma situação e uma resposta proposta. Quais registros precisam de correção?':
    'Julgue cada resposta proposta. Marque V para uma resposta válida e F para uma incorreta, na ordem dos registros.'
   prompt=command+'\n\n'+refs.map((v,i)=>line(i,clue(v))+'\nResposta proposta — '+name(suggested[i])).join('\n\n')
   const judgments=[good]
   const changes=scramble(Array.from({length:mod},(_,i)=>i+1),seed*223)
   for(const bits of changes.slice(0,4))judgments.push(good.map((g,i)=>bits>>i&1?!g:g))
   const choices=repair?alternatives(refs,order,seed):judgments
   options=choices.map(flags=>{
     if(repair)return sequence(flags.map(name))
     if(revise)return flags.flatMap((g,i)=>g?[]:[labels[i]]).join(' e ')||'Nenhum registro'
     return flags.map(g=>g?'V':'F').join(' · ')
   })
   const target=repair?refs:good
   positions=choices.map(a=>a.findIndex((v,i)=>target[i]!==v))
   if(repair)omitForFour=choices.findIndex(a=>a.every((v,i)=>refs[i]!==v))
   errors=choices.map(flags=>{
     const j=flags.findIndex((f,i)=>f!==target[i])
     if(j<0)return ''
     const k=refs[j]
     return 'Reveja o registro '+labels[j]+'. '+(good[j]?'O vínculo proposto deve ser mantido. ':'O vínculo com “'+name(suggested[j])+'” precisa de correção. ')+describe(k)
   })
   explanation=refs.map((k,i)=>line(i,(good[i]?'Válida. ':'Corrija a proposta. ')+describe(k))).join('\n')
   signature=operation+' '+normalized(refs.map((k,i)=>clue(k)+' → '+name(suggested[i])))
 }
 return {module:id,code,itemId,level,operation,levelReason:demands[level-1],section:lead+1,
    objectiveId:id+'.P0'+(lead+1),objective:name(lead),skill:name(lead),bank:'exam',
    family:id+' · '+signature,evidence:refs.map(clue),source:material.source,revision:1,rights:'autoral',review:'pending',
    reviewSections:positions.map(j=>j<0?lead+1:refs[j]+1),
    // Em quatro alternativas omita um distrator que erra todas as posições.
    // Assim continua sendo necessário resolver mais de um caso.
    omitForFour,
    prompt,options,answer:0,errors,explanation,hint:'Reveja a parte '+(lead+1)+' da aula.',
    optionIds:options.map((_,i)=>itemId+'.R'+(i+1))}
}
export function evidenceForm(id,unit,material,history,plan){
 const seen=new Set(history.filter(h=>h.mode==='exam'&&h.module===id).map(h=>h.formCode))
 const column=['AP6-A','AP6-B'].findIndex(code=>!seen.has(code))
 if(column<0)return null
 const rows=plan.flatMap((qty,l)=>{
   if(!Number.isInteger(qty)||qty<1||qty>capacities[l]||l>=7)throw Error('Quantidade fora da reserva em '+id)
   return Array.from({length:qty},(_,i)=>compose(id,unit,material,column,l+1,i))
 })
 return {code:column?'AP6-B':'AP6-A',rows}
}
