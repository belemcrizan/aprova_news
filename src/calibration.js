// Simulado local independente da prova de passagem. Somente o primeiro contato
// com cada família no banco entra no ajuste pessoal, inclusive se ficou em branco.
const edition='0.4.0'
const sizes=Array.from({length:120},(_,i)=>i+1)
const int=(x,min,max)=>Number.isInteger(x)&&x>=min&&x<=max
const valid=condition=>{if(!condition)throw Error('Simulado incompatível com esta versão.')}
const keyOf=(seed,key)=>{
 let hash=seed
 for(const char of key)hash=Math.imul(hash^char.charCodeAt(0),16777619)
 return hash>>>0
}
export function createCalibration(catalog,boards,items,plans,shuffle){
 const profiles=new Map(boards.map(b=>[b.id,b]))
 const axis=new Map(catalog.disciplines.map(d=>[d.id,d.axis]))
 const bank=new Map(items.map(q=>[q.id,q]))
 const scope=(q,area)=>!area||axis.get(q.module.slice(0,3))===area
 const known=(board,school,area)=>profiles.has(board)&&typeof school==='string'&&Object.hasOwn(plans,school)&&(area===''||catalog.axes.some(a=>a.id===area))
 function question(board,seed,id){
   const item=bank.get(id),b=profiles.get(board)
   valid(item&&b)
   const k=keyOf(seed,board+':'+id),wrong=shuffle([1,2,3,4],k)
   const binary=b.choices===2
   const answerIndex=shuffle([0,1],keyOf(k,'proposta'))[0]
   const order=binary?[answerIndex?wrong[0]:0]:shuffle([0,...wrong.slice(0,b.choices-1)],keyOf(k,'ordem'))
   const proposal=binary?item.options[order[0]]:''
   const options=binary?['Certo','Errado']:order.map(i=>item.options[i])
   const answer=binary?answerIndex:order.indexOf(0)
   return {item,proposal,options,answer,layout:[item.revision,order,answer,keyOf(1,JSON.stringify([item.id,item.prompt,item.options,item.level,item.reason,b.id,b.choices,b.penalty]))]}
 }
 function score(s){
   const b=profiles.get(s.board)
   const rows=s.ids.map((id,i)=>{
    const q=question(s.board,s.seed,id),choice=s.answers[i]
    return {...q,choice,correct:choice===q.answer,blank:choice===null}
   })
   const correct=rows.filter(r=>r.correct).length,blank=rows.filter(r=>r.blank).length
   const wrong=rows.length-blank-correct
   return {rows,correct,blank,wrong,net:correct-b.penalty*wrong}
 }
 function recommend(rounds,board,school){
   // Dois resultados possíveis favorecem acertos ao acaso. Regra pedagógica,
   // sem interpretar a amostra pessoal como estimativa da dificuldade da banca.
   const binary=profiles.get(board).choices===2
   const up=binary?9:8,down=binary?6:5
   const levels=Array.from({length:7},()=>({count:0,correct:0,blanks:0}))
   const initial=school.startsWith('Fundamental')?2:school==='Superior'?4:3
   let target=initial,total=0,hits=0,n=0,previous=null
   const seen=new Set()
   for(const s of rounds){
    if(!s.finished)continue
    for(const [i,id] of s.ids.entries()){
     const q=bank.get(id)
     if(seen.has(q.family))continue
     seen.add(q.family)
     if(s.board!==board||s.school!==school)continue
     const bin=levels[q.level-1]
     const correct=question(board,s.seed,id).answer===s.answers[i]
     bin.count++
     if(correct)bin.correct++
     if(s.answers[i]===null)bin.blanks++
     if(s.selection?.kind==='diagnostic'||s.flow?.immediate||s.focus||s.target!==target||Math.abs(q.level-target)>1)continue
     n++;total++
     if(correct)hits++
     if(n===10){
      previous={target,hits}
      target=Math.min(7,Math.max(1,target+(hits>=up?1:hits<=down?-1:0)))
      n=hits=0
     }
    }
   }
   return {initial,target,n,hits,total,previous,levels,up,down}
 }
 function inventory(rounds,{area,repeat,target,focus,topics,subject,module,topic,exact,document,kind},isOpen){
   const seen=new Set(rounds.flatMap(s=>s.ids))
   const allowed=topics?new Set(topics):null
   const open=new Map()
   const pool=items.filter(q=>{
     if(q.retired||q.void||q.review==='quarantine'||module&&q.module!==module||topic&&q.topicId!==topic)return false
     if(!open.has(q.module))open.set(q.module,isOpen(q.module))
     return open.get(q.module)&&(!focus||q.topicId===focus)&&scope(q,area)&&(repeat||!seen.has(q.id))&&
       (!allowed||allowed.has(q.topicId))&&(!subject||q.module.startsWith(subject+'.'))&&
       (!exact||q.level===target)&&(!document||q.corpusId===document)&&
       (kind!=='diagnostic'||q.level<=3)
   })
   return {pool,eligible:new Set(pool.map(q=>q.family)).size,seen}
 }
 function select(rounds,params,isOpen,seed){
   const {size,target}=params
   const {pool:available,seen}=inventory(rounds,params,isOpen)
   const pool=shuffle(available,seed)
   const families=new Set([...seen].map(id=>bank.get(id).family))
   const originals=new Set(available.filter(q=>q.corpusId===params.document&&q.source!=='reforco.banco'&&!seen.has(q.id)).map(q=>q.family))
   const ids=[],used=new Set()
   // Intercalar núcleo, apoio e desafio. Dar preferência a famílias novas
   // dentro de cada faixa e reservar reprises para o fim.
   while(ids.length<size){
    const center=Math.max(1,Math.min(7,target+[0,-1,1,0,0][ids.length%5]))
    let best,cost=Infinity
    for(const q of pool){
     if(used.has(q.family))continue
     // Na prática dirigida automática, começar pelo item de base daquele
     // aprofundamento. O nível manual sempre assume a prioridade quando escolhido.
     const introductory=params.auto&&params.focus&&!params.exact&&q.id===params.focus+'.Q1'&&!seen.has(q.id)
     // No primeiro caderno documental preserve a sequência de famílias original.
     // O reforço entra quando o respectivo caso já apareceu ou em outro modo.
     const reserve=params.document&&q.source==='reforco.banco'&&originals.has(q.family)?20:0
     const delta=introductory?-1:Number(seen.has(q.id))*100+reserve+Math.abs(q.level-center)*2+Number(families.has(q.family))
     if(delta<cost){best=q;cost=delta}
    }
    if(!best)break
    ids.push(best.id);used.add(best.family)
   }
   return ids
 }
 function make(rounds,params,isOpen,seed,started=Date.now()){
   const {board,school,area,target,size,repeat,focus=''}=params
   valid(typeof focus==='string'&&(!focus||size===1&&bank.has(focus+'.Q1')))
   valid(known(board,school,area)&&int(target,1,7)&&sizes.includes(size)&&typeof repeat==='boolean'&&int(seed,1,2147483647))
   valid(!rounds.some(s=>!s.finished))
   const ids=select(rounds,params,isOpen,seed)
   if(ids.length<size)throw Error('Há '+ids.length+' questões disponíveis neste recorte. Reduza a quantidade, amplie o eixo ou permita repetições.')
   return {edition,board,school,area,target,focus,repeat,seed,started,finished:null,pos:0,ids,layout:ids.map(id=>question(board,seed,id).layout),answers:ids.map(()=>null)}
 }
 function validate(rounds){
   if(rounds===undefined)return
   valid(Array.isArray(rounds))
   const seen=new Set()
   for(const [i,s] of rounds.entries()){
    valid(s&&s.edition===edition&&known(s.board,s.school,s.area)&&int(s.seed,1,2147483647)&&int(s.target,1,7)&&typeof s.repeat==='boolean')
    valid(int(s.started,1,8640000000000000)&&(s.finished===null?i===rounds.length-1:int(s.finished,s.started,8640000000000000)))
    valid(Array.isArray(s.ids)&&sizes.includes(s.ids.length)&&int(s.pos,0,s.ids.length-1)&&Array.isArray(s.answers)&&s.answers.length===s.ids.length)
    valid(typeof s.focus==='string'&&(!s.focus||s.ids.length===1&&bank.has(s.focus+'.Q1')))
    if(s.clock!==undefined)valid(s.clock&&[5,10,15,30,60,120].includes(s.clock.minutes)&&int(s.clock.elapsed,0,Number.MAX_SAFE_INTEGER)&&
      (s.clock.active===undefined||int(s.clock.active,0,s.clock.elapsed)))
    if(s.marks!==undefined)valid(Array.isArray(s.marks)&&s.marks.length===s.ids.length&&s.marks.every(v=>typeof v==='boolean'))
    if(s.selection){
      const {kind,document,subject,module='',topic='',exact}=s.selection
      valid(typeof module==='string'&&(!module||!!subject&&module.startsWith(subject+'.'))&&
        typeof topic==='string'&&(!topic||!!module&&topic.startsWith(module+'.')))
      valid(['all','focus','mistakes','cumulative','document','diagnostic'].includes(kind)&&typeof exact==='boolean'&&typeof document==='string'&&typeof subject==='string')
      if(kind==='diagnostic')valid((s.flow?[3,5,10].includes(s.ids.length):s.ids.length===5)&&s.target===2&&!exact&&!s.focus&&s.ids.every(id=>bank.get(id)?.level<=3))
      valid((!subject||axis.has(subject))&&(kind==='document'?document.length>0:!document))
      valid(s.ids.every(id=>{
        const q=bank.get(id)
        return q&&(!module||q.module===module)&&(!topic||q.topicId===topic)&&(!subject||q.module.startsWith(subject+'.'))&&(!exact||q.level===s.target)&&(kind!=='document'||q.corpusId===document)
      }))
    }
    if(s.flow!==undefined){
     const f=s.flow
     valid(f&&f.version===1&&['quick','sprint','guided','diagnostic','subject','document','realistic','review','personal','blocks','topic','plan','replay'].includes(f.mode))
     valid(typeof f.immediate==='boolean'&&typeof f.clockHidden==='boolean'&&typeof f.mapOpen==='boolean')
     valid([f.checked,f.uncertain].every(a=>Array.isArray(a)&&a.length===s.ids.length&&a.every(v=>typeof v==='boolean')))
     valid(f.checked.every((v,k)=>!v||f.immediate&&s.answers[k]!==null))
     if(f.changes!==undefined)valid(Array.isArray(f.changes)&&f.changes.length===s.ids.length&&f.changes.every(v=>int(v,0,Number.MAX_SAFE_INTEGER)))
     if(f.mode==='sprint')valid(!f.immediate&&[5,10,15].includes(s.ids.length)&&['all','mistakes','cumulative'].includes(s.selection?.kind))
     if(f.mode==='realistic')valid(!f.immediate&&s.selection?.kind==='document')
     if(f.mode==='diagnostic')valid(!f.immediate&&s.selection?.kind==='diagnostic')
     if(f.mode==='replay'){
       valid(int(f.from,0,i-1)&&s.repeat)
       const prior=rounds[f.from]
       valid(s.seed===prior.seed&&s.board===prior.board&&s.school===prior.school&&JSON.stringify(s.ids)===JSON.stringify(prior.ids))
     }
    }
    const used=new Set()
    const layout=s.ids.map((id,index)=>{
     const q=bank.get(id),a=s.answers[index]
     valid(q&&(!s.focus||s.focus===q.topicId)&&scope(q,s.area)&&!used.has(q.family)&&(s.repeat||!seen.has(id)))
     valid(a===null||int(a,0,profiles.get(s.board).choices-1))
     used.add(q.family);seen.add(id)
     return question(s.board,s.seed,id).layout
    })
    valid(JSON.stringify(layout)===JSON.stringify(s.layout))
   }
 }
 return {profiles,bank,make,inventory,select,question,score,recommend,validate}
}
