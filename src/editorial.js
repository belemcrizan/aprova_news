// Revisão de autoria aplicada ANTES do embaralhamento, só em tentativas 0.7.
// Não altera as funções de reconstituição AP5/AP6 da edição anterior.
const roman=['I','II','III','IV','V']
const sentence=s=>/[.!?…]$/.test(s.trim())?s.trim():s.trim()+'.'
function studyCommand(q,quantity){
 const direct=q.operation==='Aplicar o conceito'
 if(q.level===1)return direct?
   (quantity?'Determine o valor pedido.':'Identifique o conceito ou a classificação que corresponde à descrição.') :
   (quantity?'Em qual situação se obtém o resultado indicado?':'Qual situação exemplifica o conceito indicado?')
 if(q.level<=3){
  const count=q.level===2?'dois':'três'
  if(direct)return quantity?
    'Efetue os '+count+' cálculos. Indique os resultados na ordem dos itens.':
    'Analise os '+count+' casos. Indique, na ordem apresentada, a classificação de cada um.'
  return quantity?'Identifique, na ordem dos valores indicados, os problemas que têm esses resultados.':
    'Relacione cada conceito a uma situação. Indique as situações na ordem dos conceitos.'
 }
 if(q.operation==='Verificar os pares')return 'Avalie as respostas indicadas em cada item. Use V para as corretas e F para as incorretas. Qual é a sequência, de I a III?'
 if(q.operation==='Localizar os registros a corrigir')return 'Identifique todos os itens em que a resposta indicada está incorreta.'
 return 'Confira cada resposta. Substitua as que estiverem erradas e mantenha as corretas. Qual é a sequência final?'
}
function revisedCase(raw,unit,material,theme){
 const col=raw.code.endsWith('A')?0:1
 const index=raw.evidence.map(clue=>material.pairs.findIndex(pair=>pair[col][0]===clue))
 const inverse=raw.operation==='Reconstruir a situação'
 const quantity=unit.cards.every(c=>/^(?:R\$\s*)?[−\d]/u.test(c[0]))
 const title=i=>unit.cards[i][0]
 const clue=i=>material.pairs[i][col][0]
 const rule=i=>material.pairs[i][col][1]||unit.cards[i][1]
 const command=(inverse&&raw.level>=2?'Tema · '+theme+'\n':'')+studyCommand(raw,quantity)
 const statements=raw.prompt.split('\n\n').slice(1)
 const stimuli=new Set(index)
 const blocks=index.map((k,j)=>{
   const head=index.length===1?'':roman[j]+'. '
   if(raw.level===1&&inverse){
     const other=statements[j].split('\n')[0]
     const rejected=material.pairs.findIndex(pair=>pair[col][0]===other)
     if(rejected>=0)stimuli.add(rejected)
     return 'Uma ficha associa “'+title(k)+'” a “'+other+'”. A associação está incorreta. Substitua a descrição da ficha, mantendo “'+title(k)+'”.'
   }
   if(raw.level>=4)return statements[j].replace('Resposta proposta —','Resposta indicada —')
   return head+(inverse?title(k):sentence(clue(k)))
 })
 const prompt=command+'\n\n'+blocks.join('\n\n')
 const explain=(k,j)=>{
   const result=title(k),picked=statements[j].split('\nResposta proposta — ')[1]
   const tag=index.length===1?'':roman[j]+'. '
   const conclusion=picked===undefined?'':picked===result?'A resposta indicada está correta. ':'A resposta indicada precisa ser corrigida. '
   const rejected=raw.level===1&&inverse?[...stimuli].at(-1):k
   const contrast=rejected!==k?'A descrição inicial corresponde a “'+title(rejected)+'”. ':''
   return tag+contrast+conclusion+sentence(clue(k))+' Resposta — '+sentence(result)+' '+sentence(rule(k))
 }
 const errors=raw.options.map((option,n)=>{
   if(n===raw.answer)return ''
   const k=raw.reviewSections[n]-1,j=index.indexOf(k)
   const where=index.length>1?'Confira primeiro o item '+roman[j]+'. ':''
   if(raw.level>3)return where+sentence(clue(k))+' A resposta deve ser “'+title(k)+'”. '+sentence(rule(k))
   const picked=option.split('  →  ')[j]
   const other=unit.cards.findIndex((_,s)=>(inverse?clue(s):title(s))===picked)
   if(other<0)return raw.errors[n]
   return where+(inverse?'A situação escolhida corresponde a “'+title(other)+'”. ':'“'+title(other)+'” corresponde a outro caso. ')+
     sentence(rule(other))+' O item pede “'+title(k)+'”.'
 })
 return {...raw,prompt,errors,explanation:index.map(explain).join('\n'),
   stimulusIds:[...stimuli].map(k=>raw.module+'.'+raw.code+'.S'+(k+1))}
}

function reviseTraining(raw){
 // Estes comandos são exclusivos do gerador das cinco situações. Não aplique
 // substituições em citações, alternativas, comandos de informática ou nomes.
 if(!Array.isArray(raw.review))return raw
 const prompt=raw.prompt
   .replace(/^Identifique a resposta indicada pela pista\. /,'Identifique o conceito ou resultado descrito.\n\n')
   .replace(/^Resolva a situação\. /,'Analise a situação a seguir e responda à pergunta.\n\n')
   .replace(/^Para “(.*?)”, selecione a descrição correspondente\.$/,'Qual descrição corresponde a “$1”?')
   .replace(/^Para “(.*?)”, selecione o caso ou cálculo correspondente\.$/,'Em que situação se aplica a resposta “$1”?')
   .replace(/^Associe as pistas às respostas e marque a sequência na ordem indicada\./,'Examine as duas descrições. Qual sequência apresenta as respostas aos itens I e II, nessa ordem?')
   .replace(/^Resolva os dois casos e marque a sequência na ordem indicada\./,'Resolva os itens I e II. Em qual alternativa os dois resultados aparecem nessa ordem?')
   .replace(/^Julgue as associações\./,'Confira se cada descrição corresponde à resposta proposta.')
   .replace(/^Julgue as análises de cada caso\./,'Confira se a justificativa explica a resposta de cada item.')
   .replace(/^Combine os três resultados e marque a sequência na ordem indicada\./,'Determine a resposta de cada item. Apresente os resultados na ordem I, II e III.')
   .replace(/^Julgue as respostas e as justificativas de casos diferentes\./,'Verifique, em cada caso, se a resposta ou a justificativa é válida.')
 return {...raw,prompt,errors:raw.errors.map((s,i)=>i===raw.answer?s:s
  .replace(/^Esta opção corresponde a outro par\. /,'A alternativa descreve outra situação. ')
  .replace('A pista desse outro resultado é','Confira em que caso essa resposta seria válida —'))}
}
export function registerEdition(modules,courseData,evidenceData,measureItems,centerItems,catalog){
 for(const [id,lesson] of Object.entries(modules)){
   const material=evidenceData[id],theme=catalog.modules.find(m=>m.id===id).title
   lesson.currentForm=(history,plan)=>{
     const form=lesson.passageForm(id,history,plan)
     if(!form)return null
     const rows=id==='D14.M03'?centerItems(form.code,plan):id==='D08.M06'?measureItems(form.code,plan):form.rows.map(raw=>{
       if(!material)return raw
       return {...revisedCase(raw,courseData[id],material,theme),revision:2}
     })
     return {code:form.code,rows}
   }
   lesson.currentTraining=lesson.expanded?reviseTraining:q=>q
 }
}

// Contexto, comando e proposta são campos separados. Em julgamento, manter
// os candidatos quando a comparação é relativa ao conjunto oferecido.
export function asJudgment(prompt,proposal){
 if(!proposal)return ''
 const multi=prompt.includes('\n\nII.')
 const instruction=multi?'Julgue a resposta para o conjunto dos itens. Uma única divergência torna a resposta errada.':
  'Julgue se a resposta proposta atende ao enunciado.'
 return instruction+' Resposta proposta — “'+proposal+'”.'
}
