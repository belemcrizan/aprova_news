// Planos locais versionados. Um recorte documental nunca vira uma promessa de cobertura.
export const mappingLabels={full:'Mapeamento integral',partial:'Mapeamento parcial',unmapped:'Sem vínculo',excluded:'Fora do escopo profissional',pending:'Revisão pendente',regional:'Recorte local pendente',source:'Fonte ou vigência pendente'}
const valid=condition=>{if(!condition)throw Error('Confira os dados do edital, os vínculos e a versão informada.')}
const key=id=>typeof id==='string'&&/^[a-z0-9-]{8,80}$/i.test(id)
const string=(s,max)=>typeof s==='string'&&s.length<=max
const positive=(v,n)=>Number.isInteger(v)&&v>0&&v<=n
const list=a=>Array.isArray(a)&&new Set(a).size===a.length
const validDate=s=>!s||/^\d{4}-\d{2}-\d{2}$/.test(s)&&Number.isFinite(Date.parse(s))&&new Date(s).toISOString().slice(0,10)===s
export function safeReference(s){
 try{
  const url=new URL(s)
  return url.protocol==='https:'&&!url.username&&!url.password
 }catch{return false}
}
export function latestFocus(state){
 return (state.focuses||[]).findLast(f=>f.id===state.activeFocus)
}
export function focusList(state){
 return [...new Map((state.focuses||[]).map(f=>[f.id,f])).values()]
}
export function focusModel(catalog,corpus,plans){
 const topics=catalog.modules.flatMap(m=>m.topics.map(t=>t.id))
 const ids=new Set(topics)
 const documents=new Map(corpus.map(d=>[d.id,d]))
 function expand(prefix){
  const stem=prefix.replace(/\.O1$/,'')
  return topics.filter(t=>t===stem||t.startsWith(stem+'.'))
 }
 function parseRequirements(text){
  if(!string(text,40000))throw Error('Use no máximo 40 mil caracteres por versão.')
  return text.split(/\r?\n/).map(s=>s.trim()).filter(Boolean).map((line,i)=>{
   const [title,links='',status='',locator='',note='',...extra]=line.split('|').map(s=>s.trim())
   const requested=links.split(/[\s,]+/).filter(Boolean)
   const mapped=[...new Set(requested.flatMap(expand))]
   const label=status||(mapped.length?'partial':'unmapped')
   if(!title||extra.length||!Object.hasOwn(mappingLabels,label)||requested.some(p=>!expand(p).length)
      ||(['full','partial'].includes(label)&&!mapped.length)
      ||(['excluded','unmapped'].includes(label)&&mapped.length)
      ||(label==='excluded'&&!note))
    throw Error('Confira a exigência '+(i+1)+'. Verifique os códigos, o estado do vínculo e a justificativa de exclusão.')
   return {id:'R'+(i+1),title,topics:mapped,status:label,locator,note}
  })
 }
 function detail(f){
  const doc=documents.get(f?.sourceId)
  const requirements=doc?.requirements||parseRequirements(f?.text||'')
  const selected=[...new Set([...(f?.selected||[]).flatMap(expand),...requirements.filter(r=>r.status!=='excluded').flatMap(r=>r.topics)])]
  return {doc,requirements,selected,modules:[...new Set(selected.map(t=>t.slice(0,7)))]}
 }
 function validateFocus(f){
  valid(f&&key(f.id)&&positive(f.revision,9999)&&string(f.name,120)&&f.name.trim()&&Number.isFinite(f.changed))
  valid(['agency','role','board','version','region','cutoff','changes'].every(k=>string(f[k],600)))
  valid(string(f.url,1500)&&(!f.url||safeReference(f.url))&&string(f.date,10)&&validDate(f.date))
  valid(typeof f.school==='string'&&Object.hasOwn(plans,f.school)&&['balanced','intensive','final'].includes(f.preset))
  valid(positive(f.minutes,480)&&list(f.days)&&f.days.every(i=>Number.isInteger(i)&&i>=0&&i<=6))
  valid(string(f.sourceId,100)&&(!f.sourceId||documents.has(f.sourceId))&&string(f.text,40000)&&(!f.sourceId||!f.text))
  valid(string(f.digest,64)&&(!f.digest||/^[a-f0-9]{64}$/.test(f.digest)))
  valid(list(f.selected)&&f.selected.length<=1018&&f.selected.every(t=>string(t,14)&&expand(t).length))
  const {selected,requirements}=detail(f)
  valid((selected.length||requirements.length)&&selected.every(t=>ids.has(t))&&requirements.length<=800)
  valid(list(f.priority)&&f.priority.every(t=>selected.includes(t)))
  if(f.sourceId){
   const d=documents.get(f.sourceId)
   valid(f.school===d.school&&f.agency===d.institution&&f.role===d.role&&f.version===String(d.version)&&f.url===(d.url||d.documents[0].url))
  }
 }
 function validate(state){
  const versions=new Map()
  valid(state.focuses===undefined||Array.isArray(state.focuses))
  for(const f of state.focuses||[]){
    validateFocus(f)
    valid(f.revision===(versions.get(f.id)||0)+1)
    versions.set(f.id,f.revision)
  }
  valid(state.activeFocus==null||versions.has(state.activeFocus))
  for(const a of [...state.history,...state.essays,...Object.values(state.sessions),...(state.mocks||[])]){
   if(a.origin?.focusId)valid(a.origin.revision<=versions.get(a.origin.focusId))
  }
  if(state.planEdits!==undefined){
   valid(state.planEdits&&typeof state.planEdits==='object'&&!Array.isArray(state.planEdits))
   for(const [id,p] of Object.entries(state.planEdits)){
    valid(versions.has(id)&&p&&string(p.day,10)&&validDate(p.day))
    for(const a of [p.top,p.deferred])valid(list(a)&&a.every(t=>ids.has(t)))
   }
  }
  if(state.diagnostics!==undefined)valid(Array.isArray(state.diagnostics)&&state.diagnostics.every(d=>
    d&&ids.has(d.module+'.T01')&&typeof d.correct==='boolean'&&Number.isFinite(d.time)))
  if(state.hiddenBases!==undefined)valid(list(state.hiddenBases)&&state.hiddenBases.every(m=>ids.has(m+'.T01')))
 }
 return {expand,detail,parseRequirements,validateFocus,validate}
}

export function coverageOf(detail,credits,available){
 const {requirements,selected,modules}=detail
 const counts=Object.fromEntries(Object.keys(mappingLabels).map(key=>[key,requirements.filter(r=>r.status===key).length]))
 const inScope=requirements.length-counts.excluded
 const proven=modules.filter(id=>credits.has(id))
 return {counts,inScope,total:requirements.length,mapped:counts.full,proven,
   linked:selected.length,withForm:modules.filter(id=>available.includes(id)).length}
}

// A unidade do plano é uma sessão, nunca uma medida de domínio.
export function planFor(f,detail,{today,weekday,due,credits,wrong,studied,edits}){
 const daysLeft=f.date?Math.round((Date.parse(f.date)-Date.parse(today))/86400000):null
 const active=f.days.includes(weekday),budget=active?f.minutes:0
 const length=Math.min(f.minutes,f.preset==='intensive'?25:f.preset==='final'||(daysLeft!==null&&daysLeft<=7)?5:15)
 const pinned=edits?.top||[],later=edits?.day===today?edits.deferred:[]
 const candidates=detail.selected.map(topic=>{
   const id=topic.slice(0,7),review=due.has(id),miss=wrong.has(id),passed=credits.has(id)
   const priority=f.priority.includes(topic),first=pinned.indexOf(topic),queued=first!==-1
   const reasons=[queued?'fixado por você':'',priority?'prioridade escolhida':'',review?'revisão vencida':'',
    miss?'erro para rever':'',!studied[id]?'aula a explorar':'',!passed?'sem aprovação nesta matriz':''].filter(Boolean)
   const score=(queued?1000-first:0)+(priority?100:0)+(review?45:0)+(miss?25:0)+(!passed?12:0)+(!studied[id]?4:0)
   const action=review||miss?'Revisar':passed||f.preset==='final'?'Recordar':'Estudar'
   return {topic,id,score,reasons:reasons.join(' · ')||'manutenção de conhecimento',action,minutes:length}
 }).sort((a,b)=>b.score-a.score)
 const fit=candidates.filter(x=>!later.includes(x.topic)).slice(0,Math.floor(budget/length))
 return {active,budget,daysLeft,length,fit,candidates,total:fit.length*length,remaining:candidates.length-fit.length}
}
