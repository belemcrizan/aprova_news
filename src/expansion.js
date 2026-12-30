// Os cinco casos e seus erros típicos são escritos em content/. As operações
// abaixo recombinam o material. Variantes da mesma família não são itens independentes.
const positions=[0,1,2,3,4]
const numerals=['I','II','III','IV','V']
const marks=values=>values.map(x=>x?'V':'F').join(' · ')
const line=(i,value)=>numerals[i]+'. '+value
const label=(id,i)=>id+'.P0'+(i+1)
function buildGuide(intro,cards,id){
 const target=(Number(id.slice(-2))+Number(id.slice(1,3)))%5
 const choices=[0,2,4].map(k=>cards[(target+k)%5])
 const correct=target%3
 choices.unshift(...choices.splice(3-correct))
 const [name,rule,example,solution]=cards[target]
 return {goal:intro,
   steps:['Comece por “'+cards[0][0]+'”. Leia a explicação e tente resolver o exemplo antes de conferir.',
     'Compare o resultado com a resolução. Abra “Onde posso me confundir?” para entender o erro mais comum.',
     'No treino, use a dica se precisar. A prova é sem dicas e pode ser pausada.'],
   example,why:name+' — '+solution,glossary:cards.map(([term,meaning])=>[term,meaning]),
   check:{prompt:'Que resposta combina com esta pista? '+rule,correct,choices:choices.map(c=>c[0]),
     feedback:choices.map(([term,reason],i)=>i===correct?name+' — '+solution:term+' se relaciona a outra pista. '+reason+' Volte à pista do enunciado.')}
 }
}

function compose(id,cards,level,index,seed,bank,focus){
 const focused=cards.findIndex(c=>c[0]===focus)
 const p=((focused<0?seed+level:focused)+index)%5
 const turn=Math.floor(index/5)
 const variant=seed+turn+level+p+(bank==='exam'?0:bank==='practice'?2:3)
 const step=1+variant%4
 const order=positions.map(n=>(p+n*step)%5)
 const [name,rule,example]=cards[p]
 const resolve=(k,field=2)=>{
   const [title,rule,example,solution]=cards[k]
   return field===1?title+' — '+rule+' Exemplo para conferir · '+example+' '+solution:title+' — '+solution
 }
 const review=positions.map(()=>p+1)
 const meta={skill:name,section:p+1,objectiveId:label(id,p),family:label(id,p)+'.L'+level}
 if(bank==='recovery'&&focus==='Aplicação integrada'&&index%5===0)meta.skill=focus
 let prompt,hint,explanation,options,errors
 // Cada função devolve primeiro a alternativa correta. makeItem faz o sorteio.
 if(level===1){
   const field=variant%4<2?1:2
   const inverse=variant%2===1
   prompt=inverse?'Para “'+name+'”, selecione '+(field===1?'a descrição correspondente.':'o caso ou cálculo correspondente.'):
     (field===1?'Identifique a resposta indicada pela pista. ':'Resolva a situação. ')+cards[p][field]
   options=order.map(k=>cards[k][inverse?field:0])
   errors=order.map(k=>k===p?'':'Esta opção corresponde a outro par. '+cards[k][0]+' — '+cards[k][1])
   explanation=resolve(p,field)
   hint=inverse?'Procure a condição que torna a relação válida. '+(field===1?example:rule):
     'Compare com esta outra pista. '+cards[p][3-field]
 }else if(level<=4){
   const count=level===4?3:2
   const refs=order.slice(0,count)
   const fields=refs.map((_,i)=>level===2?1:level===3?2:1+((variant+i)%2))
   const slots=refs.map((k,i)=>line(i,cards[k][fields[i]]))
   prompt=(level===2?'Associe as pistas às respostas':level===3?'Resolva os dois casos':'Combine os três resultados')+
     ' e marque a sequência na ordem indicada.\n\n'+slots.join('\n\n')
   hint='Anote uma resposta por vez no rascunho. Comece por I. '+cards[p][3-fields[0]]
   // Inclui inversão, erro isolado e deslocamentos. Uma opção pode ter
   // a primeira resposta certa e ainda falhar na segunda ou na terceira.
   const alternatives=[refs,[refs[1],refs[0],...refs.slice(2)],
     [order[count],...refs.slice(1)],[refs[0],order[count+1],...refs.slice(2)],
     count===3?[refs[0],refs[1],order[4]]:[order[3],order[4]]]
   options=alternatives.map(ks=>ks.map(k=>cards[k][0]).join(' → '))
   errors=alternatives.map((ks,n)=>{
     const i=ks.findIndex((k,j)=>k!==refs[j])
     if(i>=0)review[n]=refs[i]+1
     return i<0?'':'Revise '+numerals[i]+'. A opção aponta para “'+cards[ks[i]][0]+'”. A pista desse outro resultado é “'+cards[ks[i]][1]+'”'
   })
   explanation=refs.map((k,i)=>line(i,resolve(k,fields[i]))).join('\n')
 }else{
   const count=level===7?4:3
   const refs=order.slice(0,count)
   const mask=(seed*7+turn*3+p+level)%(1<<count)
   const truth=refs.map((_,i)=>!!(mask&(1<<i)))
   const statements=refs.map((k,i)=>{
     const card=cards[k], decoy=cards[(k+step)%5]
     // Na associação, a resposta correta pertence ao caso. No parecer, o
     // erro autoral está contextualizado, inclusive quando traz pronomes.
     const judgement=level===6||(level===7&&i%2===1)
     const claim=judgement?'Análise proposta — '+card[truth[i]?3:4]:
       'Resposta proposta — '+(truth[i]?card[0]:decoy[0])
     return line(i,card[level===5?1:2])+'\n'+claim
   })
   prompt='Julgue '+(level===5?'as associações':level===6?'as análises de cada caso':'as respostas e as justificativas de casos diferentes')+
     '. Marque V para válida e F para incorreta, na ordem apresentada.\n\n'+statements.join('\n\n')
   hint='Julgue cada proposta separadamente. Verifique primeiro se a conclusão respeita os dados de I. '+rule
   const distractors=Array.from({length:(1<<count)-1},(_,i)=>i+1)
   const offset=(seed+p+turn)%distractors.length
   const bits=[0,...positions.slice(0,4).map(i=>distractors[(offset+i*2)%distractors.length])]
   const variants=bits.map(mask=>truth.map((v,i)=>mask&(1<<i)?!v:v))
   options=variants.map(marks)
   errors=variants.map((v,n)=>{
     const i=v.findIndex((x,j)=>x!==truth[j])
     if(i>=0)review[n]=refs[i]+1
     return i<0?'':'A primeira divergência está em '+numerals[i]+'. '+cards[refs[i]][1]
   })
   explanation=refs.map((k,i)=>line(i,(truth[i]?'Válida. ':'Incorreta. ')+resolve(k,level===5?1:2))).join('\n')
 }
 return {...meta,prompt,hint,explanation,options,answer:0,errors,review}
}

// O caso de aplicação não faz parte dos exemplos, guias, treinos ou dicas.
function caseItem(id,fields){
 const [prompt,correct,a,b,c,d,explanation,hint]=fields
 const options=[correct,a,b,c,d]
 return {prompt,options,answer:0,hint,explanation,
   errors:options.map((_,i)=>i?hint:''),
   family:id+'.C01',objectiveId:id+'.C01',section:null,skill:'Aplicação integrada'}
}

export function materialize(data){
 return Object.fromEntries(Object.entries(data).map(([id,{intro,cards,transfer,beforeEC142}])=>{
   const sections=cards.map(([title,body,example,solution,misconception],i)=>({
     id:label(id,i),title,body,example,solution,misconception
   }))
   return [id,{expanded:true,status:'pilot_available',objective:'Aplicar e distinguir '+cards.map(c=>c[0]).join(' · ')+'.',
     guide:buildGuide(intro,cards,id),sections,transfer:transfer&&caseItem(id,transfer),
     ...(beforeEC142?{priorMake:(level,index,seed,bank,focus)=>compose(id,cards.with(2,beforeEC142),level,index,seed,bank,focus)}:{}),
     trap:'Evite esta conclusão sobre o último exemplo — “'+cards[4][4]+'” '+cards[4][3],
     make:(level,index,seed,bank='practice',focus='')=>compose(id,cards,level,index,seed,bank,focus)}]
 }))
}
