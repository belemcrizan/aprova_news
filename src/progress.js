// Os enunciados são regenerados a partir do catálogo local. Tentativas em curso e
// da versão anterior conservam a representação integral. Nunca confie em nota importada.
const edition='0.3.0'
const layout=items=>items.map(q=>[q.level,q.index,q.answer,q.objectiveId,...(q.itemId?[q.itemId]:[])])
const compact=(s,content)=>s.engineVersion===2&&
 (content[s.module]?.expanded||['AP6-A','AP6-B'].includes(s.formCode))
export function serializeProgress(state,content){
 const history=state.history.map(session=>{
   if(!compact(session,content))return session
   const {items,...fields}=session
   if(fields.feedbackPolicy==='binary-v1'){
     // Mesma ordem do layout validado. O registro de cada alternativa é
     // preservado sem repetir a chave da pergunta em todos os eventos.
     fields.locks=items.map(q=>{
       const e=fields.confirmations[q.id]
       return e?[e.choice,e.optionId,e.status,e.at,e.via]:null
     })
     delete fields.confirmations
   }
   return {...fields,edition,layout:layout(items)}
 })
 return JSON.stringify({...state,history})
}

export function restoreItems(session,original,content){
 if(!Object.hasOwn(session,'layout'))return
 if(session.items||!session.finished||!compact(session,content)||
    session.edition!==edition||
    JSON.stringify(session.layout)!==JSON.stringify(layout(original.items))){
   throw Error('A versão ou a composição da tentativa não confere.')
 }
 session.items=original.items.map((q,i)=>({...q,id:session.id+'-'+i}))
 if(original.feedbackPolicy==='binary-v1'){
   const locks=session.locks
   if(!Array.isArray(locks)||locks.length!==session.items.length||Object.hasOwn(session,'confirmations'))
     throw Error('Histórico de confirmações incompatível.')
   session.confirmations={}
   locks.forEach((row,i)=>{
     if(row===null)return
     if(!Array.isArray(row)||row.length!==5)throw Error('Registro de resposta incompleto.')
     const [choice,optionId,status,at,via]=row
     session.confirmations[session.items[i].id]={choice,optionId,status,at,via}
   })
   delete session.locks
 }
 delete session.edition
 delete session.layout
}
