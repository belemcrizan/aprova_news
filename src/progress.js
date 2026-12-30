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
     const indexed=fields.origin?.edition==='0.9.2'
     if(indexed)fields.lockFormat='relative-1'
     fields.locks=items.map((q,i)=>{
       const e=fields.confirmations[q.id]
       if(!e)return null
       // A ordem validada abaixo determina a opção estável. Preservar a chave
       // de autoria (não apenas a letra visível) para detectar reordenações.
       if(indexed){
         const key=shortKey(q,e.optionId)
         return [e.choice,key,e.status,e.at-fields.started,e.via==='item'?1:0]
       }
       return [e.choice,e.optionId,e.status,e.at,e.via]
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
   const indexed=session.origin?.edition==='0.9.2'
   if(indexed?session.lockFormat!=='relative-1':session.lockFormat!==undefined)throw Error('Formato de confirmações inválido.')
   delete session.lockFormat
   const locks=session.locks
   if(!Array.isArray(locks)||locks.length!==session.items.length||Object.hasOwn(session,'confirmations'))
     throw Error('Histórico de confirmações incompatível.')
   session.confirmations={}
   locks.forEach((row,i)=>{
     if(row===null)return
     if(!Array.isArray(row)||row.length!==5)throw Error('Registro de resposta incompleto.')
     const [choice,optionId,status,at,via]=row
     const q=session.items[i]
     if(indexed){
       const full=q.optionIds?.[choice]??q.id+'.R'+(choice+1)
       if(shortKey(q,full)!==optionId||!Number.isSafeInteger(at)||![0,1].includes(via))throw Error('Confirmação inconsistente.')
       session.confirmations[q.id]={choice,optionId:full,status,at:session.started+at,via:via?'item':'delivery'}
     }else session.confirmations[q.id]={choice,optionId,status,at,via}
   })
   delete session.locks
 }
 delete session.edition
 delete session.layout
}

function shortKey(q,optionId){
 if(typeof optionId!=='string')throw Error('Identificador ausente.')
 const prefix=(q.itemId||q.id)+'.'
 return optionId.startsWith(prefix)?optionId.slice(prefix.length):optionId
}

// Controle de consistência local. O arquivo é privado e editável. Esta soma
// detecta alterações acidentais, sem oferecer autenticação ou proteção antifraude.
function checksum(obj){
 let n=2166136261
 for(const c of JSON.stringify(obj))n=Math.imul(n^c.codePointAt(0),16777619)
 return (n>>>0).toString(36)
}
const assertCopy=value=>{if(!value)throw Error('A sequência do arquivo não confere.')}
export function portableBackup(state,content){
 const data=JSON.parse(serializeProgress(state,content))
 const exam=data.sessions.exam
 if(exam){
   exam.resumeCheck=checksum([exam.items,exam.confirmations,exam.answers])
   delete exam.items
   for(const lock of Object.values(exam.confirmations||{})){
     delete lock.status
     delete lock.optionId
   }
 }
 for(const m of data.mocks||[]){
   if(m.finished)continue
   m.resumeCheck=checksum([m.layout,m.answers])
   delete m.layout
 }
 return JSON.stringify(data)
}
export function resumeExam(s,original){
 if(!Object.hasOwn(s,'resumeCheck'))return
 assertCopy(!s.finished&&s.mode==='exam'&&!Object.hasOwn(s,'items')&&!Object.hasOwn(s,'layout'))
 s.items=original.items.map((q,i)=>({...q,id:s.id+'-'+i}))
 for(const q of s.items){
   const lock=s.confirmations?.[q.id]
   if(!lock)continue
   assertCopy(!Object.hasOwn(lock,'status')&&!Object.hasOwn(lock,'optionId'))
   s.confirmations[q.id]={choice:lock.choice,optionId:q.optionIds?.[lock.choice]??q.id+'.R'+(lock.choice+1),
      status:q.void?'void':lock.choice===q.answer?'correct':'incorrect',at:lock.at,via:lock.via}
 }
 assertCopy(checksum([s.items,s.confirmations,s.answers])===s.resumeCheck)
 delete s.resumeCheck
}
export function resumeMocks(sessions,calibration){
 for(const m of sessions||[]){
   if(!Object.hasOwn(m,'resumeCheck'))continue
   assertCopy(!m.finished&&!Object.hasOwn(m,'layout')&&Array.isArray(m.ids)&&m.ids.length>0&&m.ids.length<=120)
   m.layout=m.ids.map(id=>calibration.question(m.board,m.seed,id).layout)
   assertCopy(checksum([m.layout,m.answers])===m.resumeCheck)
   delete m.resumeCheck
 }
}
