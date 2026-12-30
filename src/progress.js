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
 delete session.edition
 delete session.layout
}
