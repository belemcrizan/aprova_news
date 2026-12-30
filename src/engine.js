// Regras locais do piloto. A interface nunca envia uma nota para liberar um módulo.
export const levels=['Fundacional','Básico','Intermediário','Avançado','Difícil','Especialista','Extremo']
export const plans={
  'Fundamental incompleto':[8,8,4],
  'Fundamental completo':[8,8,4],
  'Médio':[5,7,10,6,2],
  'Técnico':[5,7,10,6,2],
  'Superior':[5,5,5,5,4,4,2]
}
export const intervals=[1,3,7,14,30,60]
export const formats=['5 alternativas','4 alternativas','Certo ou errado']
export const fresh=()=>({version:1,studyMode:'guided',profile:{school:'Médio',board:'Todas as bancas',format:formats[0],sphere:'Todas as esferas',body:'Qualquer órgão',name:'',dark:false,zoom:1},sessions:{},history:[],drafts:{},essays:[],studied:{},notes:{},last:'D01.M01',tabRevision:0})
export function previous(id){
 if(!/^D\d{2}\.M(0[1-9]|[1-9]\d)$/.test(id)) throw Error('Identificação de módulo inválida.')
 const num=Number(id.slice(-2))
 return num===1?null:id.slice(0,-2)+String(num-1).padStart(2,'0')
}
export function day(time=Date.now()){
 const d=new Date(time)
 return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')
}
export function plusDays(time,days){const d=new Date(time);d.setDate(d.getDate()+days);return d.getTime()}
export function shuffle(items,seed) {
 const a=[...items]
 let z=seed|0
 for(let i=a.length-1;i>0;i--){
  z=(Math.imul(z,1664525)+1013904223)>>>0
  const j=Math.floor(z/4294967296*(i+1))
  ;[a[i],a[j]]=[a[j],a[i]]
 }
 return a
}
export function uid(){return globalThis.crypto?.randomUUID?.()??Date.now()+'-'+Math.random().toString(36).slice(2)}
// A sequência de sementes da prova alterna entre par e ímpar.
// Um passo de Mulberry32 usa a semente inteira para sortear o tipo de afirmação.
function proposalFor(right,wrong,seed){
 let x=(seed+0x6d2b79f5)|0
 x=Math.imul(x^(x>>>15),x|1)
 x^=x+Math.imul(x^(x>>>7),x|61)
 const draw=((x^(x>>>14))>>>0)/4294967296
 if(draw<0.5)return right
 return wrong[Math.floor((draw-0.5)*2*wrong.length)]
}
export function makeItem(q,format,seed,legacy=false) {
 const n=q.options.length
 const all=q.options.map((v,k)=>({v:String(v),error:String(q.errors[k]||''),correct:k===q.answer}))
 if(!q.prompt||!q.hint||!q.explanation||!q.skill||n!==5||!Number.isInteger(q.answer)||q.answer<0||q.answer>=5||new Set(all.map(o=>o.v.trim())).size!==5||all.some(o=>!o.v || (!o.correct&&!o.error)))throw Error('Uma questão está inconsistente e precisa de revisão.')
 const right=all[q.answer]
 // A explicação da quinta alternativa de saldos cita explicitamente cinco
 // valores. Retire essa opção quando a lista oferecida tiver apenas quatro.
 const shortBalances=!q.itemId&&!legacy&&format===formats[1]&&q.skill==='Ordem entre negativos'
 const wrong=shuffle(all.filter((o,i)=>!o.correct&&!(shortBalances&&i===4)&&!(format===formats[1]&&q.omitForFour===i)),seed)
 const chosen=format===formats[2]?proposalFor(right,wrong,seed):null
 const rows=chosen?[{v:'Certo',correct:chosen.correct,error:chosen.error},{v:'Errado',correct:!chosen.correct,error:'A resposta proposta é válida. Confira a resolução a seguir.'}]:shuffle([right,...wrong.slice(0,format===formats[1]?3:4)],seed^0xb31d)
 return {prompt:q.prompt,proposal:chosen?.v??null,options:rows.map(x=>x.v),errors:rows.map(x=>x.correct?'':x.error),answer:rows.findIndex(x=>x.correct),right:right.v,hint:q.hint,explanation:q.explanation,skill:q.skill}
}
// D08.M01.T01. A versão 2 fixa a distribuição de objetivos antes do sorteio.
// O índice de estrutura em math.js é o resto da divisão por quatro. A classificação
// pelo nome da habilidade preserva a mesma família quando muda o nível do desafio.
const pilot='D08.M01'
const positionCheck='Composição e valor posicional'
const objectives=[
  ['Identificar o valor das casas decimais',1],
  ['Escrever em algarismos um número lido por extenso',1],
  ['Ordenar naturais e descobrir o sucessor',2],
  ['Comparar inteiros negativos',3],
  ['Distinguir posições e distâncias na reta',3],
  ['Converter números romanos',4],
  ['Arredondar e interpretar estimativas',5],
  ['Combinar limites e transformações na numeração',6]
]
const families=[
  ['Valor posicional',1],['Sucessor',3],['Dezenas e unidades',1],['Ordem dos naturais',3],
  ['Leitura por extenso',2],['Ordem entre negativos',4],['Numerais romanos',6],['Arredondamento',7],
  ['Distância na reta',5],['Ordens repetidas',1],['Estimativa direta',7],['Registros consecutivos',6],
  ['Inverter um arredondamento',7],['Intervalo fechado',5],['Trajetos e sentidos',5],['Troca de algarismos',1],
  ['Interseção de limites',8],['Mudança de ordem na numeração',8],['Efeito da troca de posições',8],
  ['Limites e algarismo final',8],['Auditoria de contagens',8]
]
// A passagem de ordens sustenta a próxima aula de operações. Há cinco tarefas
// distintas nos planos de 30 itens. O fundamental dispõe de quatro e não recebe
// um corte crítico artificial baseado na repetição de uma família.
const positionFamilies=[0,2,4,9,15]
// Quando o comando pede escolher entre valores oferecidos, esses valores são
// parte do enunciado. Em C/E a pessoa também precisa vê-los para julgar a proposta.
const listedValues=new Set([
 'Ordem dos naturais','Ordem entre negativos','Múltiplos','Divisor exato',
 'Critério de 5','Paridade','Números primos','Critério de 9','Critério de 4',
 'Comparar porções','Irracionalidade'
])
const structures={
  3:[[0,1,2,3,0,1,2,3],[0,1,2,3,0,1,2,3],[0,1,2,3]],
  5:[[0,1,2,3,3],[0,1,2,3,1,2,3],[0,1,2,3,0,2,3,0,2,3],[0,1,2,3,0,2],[0,1]],
  7:[[0,1,2,3,3],[0,1,2,3,1],[0,1,2,3,2],[0,1,2,3,1],[0,1,2,3],[0,1,2,3],[0,1]]
}
function pilotMetadata(skill){
 const family=families.findIndex(([label])=>label===skill)
 if(family<0)throw Error('Habilidade de numeração sem objetivo vinculado.')
 const number=families[family][1]
 const [objective,section]=objectives[number-1]
 return {family:'D08.M01.F'+String(family+1).padStart(2,'0'),objectiveId:'D08.M01.T01.O0'+number,
   objective,section,criticalSkill:positionFamilies.includes(family)?positionCheck:null}
}
// A repartição fixa por enunciado impede usar a mesma pergunta nos três
// bancos, mesmo ao trocar o formato. As famílias ainda são compartilhadas.
function bankOf(prompt){
 let hash=2166136261
 for(let i=0;i<prompt.length;i++)hash=Math.imul(hash^prompt.charCodeAt(i),16777619)
 const bucket=(hash>>>0)%101
 return bucket<25?'recovery':bucket<50?'practice':'exam'
}
function practiceStructures(group,level,skill,seed){
 const choices=[0,1,2,3]
 if(!skill)return [...choices,seed%4]
 const focus=choices.find(index=>group.make(level,index,seed).skill===skill)
 if(focus===undefined)throw Error('A habilidade não pertence ao nível escolhido.')
 // Recuperação intercalada. Primeiro retome a dificuldade. Depois de dois
 // exercícios vizinhos, verifique a mesma habilidade em um item inédito.
 const [a,b,c]=choices.filter(i=>i!==focus)
 return [focus,a,b,focus,c]
}
function checkPilot(s,plan){
 const matrix=structures[plan.length]
 const reserved=['AP6-A','AP6-B'].includes(s.formCode)
 const checks=plan.length>3?[positionCheck]:[]
 if(JSON.stringify(s.critical)!==JSON.stringify(checks))throw Error('O requisito de valor posicional não confere.')
 const groups=new Map()
 let pos=0
 for(const [level,indices] of matrix.entries())for(const slot of indices){
   const q=s.items[pos++]
   const metadata=pilotMetadata(q.skill)
   const ok=reserved?q.index===pos-1&&q.itemId?.startsWith(pilot+'.'+s.formCode+'.'):q.index%4===slot&&bankOf(q.prompt)==='exam'
   if(reserved)metadata.family=metadata.family+'.'+q.itemId
   if(!ok||q.level!==level+1||q.bank!=='exam'||Object.entries(metadata).some(([k,v])=>q[k]!==v))throw Error('A questão saiu da matriz de numeração.')
   if(!groups.has(q.objectiveId))groups.set(q.objectiveId,{id:q.objectiveId,title:q.objective,section:q.section,n:0,ok:0})
   if(!q.void){
     const group=groups.get(q.objectiveId)
     group.n++
     if(q.answer===s.answers[q.id])group.ok++
   }
 }
 const summary=[...groups.values()]
 if(summary.length!==(plan.length===3?7:8)||summary.some(row=>!row.n)||
    plan.some((_,i)=>!s.items.some(q=>q.level===i+1&&!q.void))){
   throw Error('Falta um objetivo ou nível na prova. Complete a avaliação antes de decidir.')
 }
 if(checks.length){
   const evidence=s.items.filter(q=>q.criticalSkill===positionCheck)
   if(evidence.length!==5||new Set(evidence.map(q=>q.family)).size!==5)throw Error('São necessárias cinco tarefas distintas de valor posicional.')
 }
 return summary
}
export function score(items,answers,critical=[]){
 const valid=items.filter(q=>!q.void)
 const correct=q=>Number.isInteger(answers[q.id])&&answers[q.id]===q.answer
 const n=valid.length,ok=valid.filter(correct).length,blank=valid.filter(q=>!Number.isInteger(answers[q.id])).length
 const checks=critical.map(skill=>{
   const subset=valid.filter(q=>q.skill===skill||q.criticalSkill===skill)
   return {skill,n:subset.length,ok:subset.filter(correct).length}
 })
 const enough=n>=15&&checks.every(x=>x.n>=5)
 return {n,ok,blank,wrong:n-blank-ok,checks,enough,pass:enough&&ok*5>=n*4&&checks.every(x=>x.ok*5>=x.n*4)}
}
// A política de exibição é parte do caderno. Uma resposta em rascunho só
// se torna definitiva por ação explícita, individual ou na entrega da prova.
const binary='binary-v1'
const openEdition=origin=>['0.9.0','0.9.1','0.9.2'].includes(origin?.edition)
const binaryEdition=s=>s?.mode==='exam'&&['0.9.1','0.9.2'].includes(s.origin?.edition)
const selectedId=(q,i)=>q.optionIds?.[i]??q.id+'.R'+(i+1)
const resultOf=(q,i)=>q.void?'void':i===q.answer?'correct':'incorrect'
const eventFor=(q,choice,at,via)=>({choice,optionId:selectedId(q,choice),status:resultOf(q,choice),at,via})
const validChoice=(q,i)=>Number.isInteger(i)&&i>=0&&i<q.options.length
const validTime=t=>Number.isSafeInteger(t)&&t>0&&t<=8640000000000000
export function validateConfirmations(s){
 const reject=()=>{throw Error('Registro de confirmação inválido ou incompatível com a versão da prova.')}
 if(!binaryEdition(s)){
   if(['feedbackPolicy','hideFeedback','confirmations','confirmedCount','locks'].some(k=>Object.hasOwn(s,k)))reject()
   return
 }
 const c=s.confirmations
 if(s.feedbackPolicy!==binary||typeof s.hideFeedback!=='boolean'||!c||typeof c!=='object'||Array.isArray(c)||
   s.confirmedCount!==Object.keys(c).length||Object.hasOwn(s,'locks')||!validTime(s.started)||
   s.finished!==null&&(!validTime(s.finished)||s.finished<s.started))reject()
 let count=0
 for(const q of s.items){
   const a=s.answers[q.id]
   if(a!==undefined&&!validChoice(q,a))reject()
   if(!Object.hasOwn(c,q.id)){
     if(s.finished&&a!==undefined)reject()
     continue
   }
   const e=c[q.id]
   if(!e||Object.keys(e).length!==5||a===undefined||e.choice!==a||e.optionId!==selectedId(q,a)||
      e.status!==resultOf(q,a)||!validTime(e.at)||e.at<s.started||s.finished&&e.at>s.finished||
      !(e.via==='item'||e.via==='delivery'&&s.finished&&e.at===s.finished))reject()
   count++
 }
 if(count!==s.confirmedCount)reject()
}
export function confirmAnswer(s,id,now=Date.now()){
 if(!binaryEdition(s)||s.finished||s.items[s.pos]?.id!==id)throw Error('Esta questão não está em andamento.')
 validateConfirmations(s)
 const q=s.items[s.pos],choice=s.answers[id]
 if(!validChoice(q,choice))throw Error('Selecione uma alternativa ou pule a questão.')
 if(s.confirmations[id])return s.confirmations[id]
 if(!validTime(now))throw Error('Verifique a data do dispositivo.')
 const event=eventFor(q,choice,Math.max(s.started,now),'item')
 s.confirmations[id]=event
 s.confirmedCount++
 return event
}
export function assess(s){
 if(s.engineVersion!==undefined&&s.engineVersion!==2)throw Error('Versão da avaliação desconhecida.')
 const plan=plans[s.school]
 if(!plan||s.mode!=='exam'||s.items.length!==plan.reduce((a,b)=>a+b,0)||new Set(s.items.map(q=>q.id)).size!==s.items.length||new Set(s.items.map(q=>q.prompt)).size!==s.items.length)throw Error('A prova não tem a composição necessária.')
 for(const [i,qty] of plan.entries()) if(s.items.filter(q=>q.level===i+1).length!==qty)throw Error('Faltam níveis da prova.')
 if(s.items.some(q=>q.module!==s.module||!Number.isInteger(q.answer)||q.answer<0||q.answer>=q.options.length)) throw Error('Questão inválida.')
 const independent=s.formCode==='AP6-A'||s.formCode==='AP6-B'
 if(independent){
   for(const key of ['itemId','family']){
    if(s.items.some(q=>!q[key]||q.bank!=='exam')||new Set(s.items.map(q=>q[key])).size!==s.items.length)
      throw Error('A prova independente exige tarefas e famílias distintas.')
   }
   if(plan.some((_,i)=>!s.items.some(q=>!q.void&&q.level===i+1)))throw Error('Nível sem questão válida.')
 }
 const result=score(s.items,s.answers,s.critical)
 if(!result.enough)throw Error('Avaliação inconclusiva. Não há itens válidos suficientes para verificar todos os critérios. As respostas foram preservadas.')
 result.objectives=s.engineVersion===2&&s.module===pilot?checkPilot(s,plan):[]
 if(independent&&s.items.every(q=>q.objectiveId?.startsWith(s.module+'.S'))){
   result.objectives=[...new Set(s.items.map(q=>q.section))].sort((a,b)=>a-b).map(section=>{
     const part=s.items.filter(q=>q.section===section&&!q.void)
     if(!part.length)throw Error('Faltam questões válidas de uma parte da aula.')
     return {section,title:part[0].objective,n:part.length,ok:part.filter(q=>s.answers[q.id]===q.answer).length}
   })
 }
 if(s.items.some(q=>q.objectiveId?.startsWith(s.module+'.P'))){
   const valid=s.items.filter(q=>!q.void)
   if(plan.some((_,i)=>!valid.some(q=>q.level===i+1)))throw Error('Nível sem questão válida.')
   result.objectives=Array.from({length:5},(_,i)=>{
     const section=i+1
     const part=valid.filter(q=>q.section===section&&q.objectiveId===s.module+'.P0'+section&&q.bank==='exam')
     if(!part.length)throw Error('Faltam questões de uma parte da aula.')
     return {title:part[0].objective||part[0].skill,section,n:part.length,ok:part.filter(q=>q.answer===s.answers[q.id]).length}
   })
   const transfer=valid.filter(q=>q.objectiveId===s.module+'.C01'&&q.bank==='exam'&&q.level===3)
   if(transfer.length===1){
     const [q]=transfer
     result.objectives.push({title:q.skill,section:null,n:1,ok:Number(q.answer===s.answers[q.id])})
   }
   if(result.objectives.reduce((sum,o)=>sum+o.n,0)!==valid.length)throw Error('Parte da aula inválida.')
 }
 validateConfirmations(s)
 if(s.consultation!==undefined){
   if(s.consultation!=='assisted-v1')throw Error('Política de consulta desconhecida.')
   result.pass=false
   result.assisted=true
 }
 return result
}
export function allowConsultation(s){
 if(!s||s.mode!=='exam'||s.finished)throw Error('Esta prova não está ativa.')
 s.consultation='assisted-v1'
}
function passedAt(state,id,school,legacy){
 // Só há equivalência automática quando a distribuição e os níveis coincidem.
 // Registros v1 usavam progressão global. Reconstitua-os pela regra de origem.
 return state.history.some(s=>s.mode==='exam'&&s.module===id&&s.finished&&
   (legacy||plans[s.school].join()===plans[school].join())&&assess(s).pass)
}
export function passed(state,id){
 return passedAt(state,id,state.profile.school,false)
}
function unlockedAt(state,id,contents,school,legacy){
 if(!Object.hasOwn(contents,id))return false
 for(let p=previous(id);p;p=previous(p)) if(!passedAt(state,p,school,legacy))return false
 return true
}
export function unlocked(state,id,contents){
 return unlockedAt(state,id,contents,state.profile.school,false)
}
// O modo libera o estudo. Somente os resultados reais da matriz concedem domínio.
export const studyModes={guided:'Trilha guiada',free:'Estudo livre',edital:'Foco no edital',reverse:'Estudo reverso'}
export const studyMode=state=>typeof state.studyMode==='string'&&Object.hasOwn(studyModes,state.studyMode)?state.studyMode:'guided'
export function studyOrigin(state){
 const mode=studyMode(state)
 const focus=mode==='edital'?state.focuses?.findLast(f=>f.id===state.activeFocus):null
 return {edition:'0.9.2',mode,focusId:focus?.id??null,revision:focus?.revision??null}
}
export function originMode(origin){
 if(origin===undefined)return 'guided'
 if(!['0.5.0','0.6.0','0.7.0','0.8.0','0.9.0','0.9.1','0.9.2'].includes(origin?.edition)||(origin.mode==='reverse'&&!openEdition(origin))||typeof origin.mode!=='string'||!Object.hasOwn(studyModes,origin.mode)||
   !(origin.focusId===null&&origin.revision===null||origin.mode==='edital'&&typeof origin.focusId==='string'&&/^[a-z0-9-]{8,80}$/i.test(origin.focusId)&&Number.isSafeInteger(origin.revision)&&origin.revision>0))
   throw Error('Origem da tentativa inválida.')
 return origin.mode
}
export function canStudy(state,id,contents){
 return Object.hasOwn(contents,id)
}
export function guidedWriting(essays,id){
 for(let p=previous(id);p;p=previous(p))if(!essays.some(e=>e.module===p&&e.passed))return false
 return true
}
export function canWrite(state,id,writing){
 return Object.hasOwn(writing,id)
}
export function writingCredit(essays,id,check,origin){
 const direct=originMode(origin)!=='guided'||openEdition(origin)
 return check.score>=80&&!check.needsReview&&(direct||guidedWriting(essays,id)||essays.some(e=>e.module===id&&e.passed))
}
// Recalcular a partir de evidências. Nenhum campo de aprovação do backup é necessário.
export function mastery(state,school=state.profile.school){
 const credits=new Map()
 const record=(id,entry)=>{
   const prior=credits.get(id)
   if(!prior||entry.ok*prior.n>prior.ok*entry.n)credits.set(id,entry)
 }
 for(const s of state.history){
   if(s.mode!=='exam'||!s.finished||plans[s.school]?.join()!==plans[school]?.join())continue
   const r=assess(s)
   if(r.pass)record(s.module,{ok:r.ok,n:r.n,when:s.finished,id:s.id,school:s.school,edition:s.origin?.edition||'anterior',type:'exam'})
 }
 for(const e of state.essays)if(e.passed&&!e.pending&&e.score>=80&&e.score<=100)
   record(e.module,{ok:e.score,n:100,when:e.when,id:e.id,school:null,edition:e.origin?.edition||'anterior',type:'essay'})
 return credits
}
function eligible(state,contents,id,school,legacy,mode,level,skill,access){
 if(!Object.hasOwn(contents,id))return false
 if(access!=='guided'||unlockedAt(state,id,contents,school,legacy)||passedAt(state,id,school,legacy))return true
 return isRecovery(state,id,mode,level,skill)
}
function isRecovery(state,id,mode,level,skill){
 // Uma mudança de perfil pode criar novos pré-requisitos. O erro anterior
 // permanece disponível para revisão. O treino jamais libera dependências.
 return mode==='practice'&&!!skill&&state.history.some(s=>
   s.module===id&&s.finished&&s.items.some(q=>q.level===level&&q.skill===skill&&!q.void&&
     (s.mode==='exam'||s.checked[q.id])&&s.answers[q.id]!==q.answer))
}
export function createSession(state,contents,id,mode,level=1,skill='',seed=1+Math.floor(Math.random()*99997)){
 return buildSession(state,contents,id,mode,level,skill,seed,false,studyOrigin(state))
}
export function replaySession(state,contents,s){
 if(s.engineVersion!==undefined&&s.engineVersion!==2)throw Error('Versão da tentativa desconhecida.')
 const frozen={...state,profile:{...state.profile,school:s.school,format:s.format},studied:{[s.module]:true}}
 return buildSession(frozen,contents,s.module,s.mode,s.level,s.focus||'',s.seed,s.engineVersion===undefined,s.origin,s)
}
function buildSession(state,contents,id,mode,level,skill,seed,legacy,origin,replay){
 const access=originMode(origin)
 const universal=openEdition(origin)
 if((legacy&&origin)||(replay?.formCode!==undefined&&!origin))throw Error('Incompatibilidade de versão da tentativa.')
 if(!Object.hasOwn(contents,id))throw Error('Módulo desconhecido.')
 if(universal&&mode==='exam'&&skill)throw Error('Uma prova deve usar a matriz completa.')
 if((!universal||skill)&&(!eligible(state,contents,id,state.profile.school,legacy,mode,level,skill,access)||(access==='guided'&&!state.studied[id]&&!isRecovery(state,id,mode,level,skill))))throw Error('Abra a aula de um módulo liberado antes de começar.')
 if(!['exam','practice'].includes(mode)||!Number.isInteger(level)||level<1||level>7)throw Error('Treino inválido.')
 const {school,format,board,sphere,body}=state.profile
 const size=mode==='exam'?plans[school]:Array.from({length:level},(_,i)=>i===level-1?5:0)
 if(!size||!formats.includes(format))throw Error('Perfil inválido.')
 const lesson=contents[id],items=[],seen=new Set()
 const independent=['0.8.0','0.9.0','0.9.1','0.9.2'].includes(origin?.edition)
 const current=independent||origin?.edition==='0.7.0'
 const group=lesson.priorMake&&replay&&!current&&origin?.edition!=='0.6.0'?{...lesson,make:lesson.priorMake}:lesson
 const isPilot=!legacy&&id===pilot
 const bank=mode==='exam'?'exam':skill?'recovery':'practice'
 const layout=isPilot?(mode==='exam'?structures[size.length]:{[level-1]:practiceStructures(group,level,skill,seed)}):null
 const recent=state.history.filter(h=>h.module===id&&h.mode===mode).slice(isPilot?-2:-1)
 const exclude=new Set(mode==='exam'||isPilot?recent.flatMap(h=>h.items.map(q=>q.prompt)):[])
 const sid=uid()
 // Tentativas antigas sempre voltam ao gerador original, mesmo após novos bancos.
 if(replay&&mode==='exam'&&group.passageForm){
   const ap6=['AP6-A','AP6-B'].includes(replay.formCode)
   if((ap6&&!current&&origin?.edition!=='0.6.0')||((current||origin?.edition==='0.6.0')&&replay.formCode===undefined)){
     throw Error('Código da prova incompatível com a versão de origem.')
   }
 }
 const useForms=mode==='exam'&&group.passageForm&&(!replay||replay.formCode!==undefined)
 const assemble=(independent&&group.independentForm)||(current&&group.currentForm)
 const form=!useForms?null:assemble?assemble(state.history,size):group.passageForm(id,state.history,size)
 const formCode=useForms?(form?.code||'classic'):undefined
 if(replay&&replay.formCode!==formCode)throw Error('Versão da forma incompatível com o histórico.')
 if(form){
   for(const raw of form.rows){
     const index=items.length
     const item=makeItem(raw,format,((seed+index*911)*7919)>>>0)
     const question={...item,id:sid+'-'+index,level:raw.level,module:id,index,seed,bank:'exam',
       family:raw.family,section:raw.section,objectiveId:raw.objectiveId,objective:raw.objective,itemId:raw.itemId}
     if(current){
       question.revision=raw.revision||1
       const key=i=>raw.optionIds?.[i]||raw.itemId+'.R'+(i+1)
       question.optionIds=question.proposal?[raw.itemId+'.true',raw.itemId+'.false']:question.options.map(v=>key(raw.options.indexOf(v)))
       if(question.proposal)question.proposalId=key(raw.options.indexOf(question.proposal))
       if(raw.stimulusIds)question.stimulusIds=raw.stimulusIds
       if(raw.source==='reserva08'){
         question.stimulusId=raw.stimulusId
         question.operation=raw.operation
       }
     }
     if(raw.reviewSections)question.review=question.options.map(o=>raw.reviewSections[raw.options.indexOf(question.proposal??o)])
     if(isPilot){
       Object.assign(question,pilotMetadata(raw.skill))
       question.family+='.'+raw.itemId
     }
     items.push(question)
   }
 }else for(const [i,n] of size.entries())for(let j=0;j<n;j++){
   let item,other
   for(let retry=0;retry<(isPilot?256:90);retry++){
     const ix=group.expanded?j+5*retry:isPilot?layout[i][j]+4*retry:j+retry*n
     const v=group.expanded?seed:isPilot?(seed+items.length*127+Math.floor(retry/64)*431)%100000+1:(seed+Math.floor(retry/3)*431)%100000+1
     const special=group.transfer&&bank==='exam'&&i===2&&j===n-1&&retry===0
     const initial=special?group.transfer:group.expanded?group.make(i+1,ix,v,bank,skill):group.make(i+1,ix,v)
     const raw=current&&group.currentTraining?group.currentTraining(initial):initial
     if(seen.has(raw.prompt)||exclude.has(raw.prompt))continue
     if(isPilot&&bankOf(raw.prompt)!==bank)continue
     const candidate={...makeItem(raw,format,((seed+items.length*911+retry)*7919)>>>0,legacy),id:sid+'-'+items.length,level:i+1,module:id,index:ix,seed:v}
     if(!legacy&&candidate.proposal&&listedValues.has(raw.skill)){
       candidate.context='Valores oferecidos — '+shuffle(raw.options,seed*3433+items.length*7171+retry).join(' · ')+'.'
     }
     if(group.expanded){
       Object.assign(candidate,{bank,section:raw.section,objectiveId:raw.objectiveId,objective:raw.skill,family:raw.family})
       if(raw.review)candidate.review=candidate.options.map(option=>raw.review[raw.options.indexOf(candidate.proposal??option)])
     }
     if(isPilot)Object.assign(candidate,{bank,...pilotMetadata(raw.skill)})
     if(skill&&raw.skill!==skill&&j===0){other=candidate;continue}
     item=candidate;break
   }
   item??=other
   if(!item)throw Error('Não há questões inéditas suficientes para esta forma. Seu histórico foi preservado.')
   seen.add(item.prompt);items.push(item)
 }
 const res={id:sid,module:id,mode,level,school,format,board,sphere,body,seed,items,critical:group.critical||[],answers:{},marked:{},hints:{},confidence:{},notes:{},checked:{},pos:0,started:Date.now(),finished:null}
 if(!legacy){res.engineVersion=2;res.focus=skill}
 if(origin)res.origin={...origin}
 if(formCode)res.formCode=formCode
 if(isPilot&&mode==='exam'&&size.length>3)res.critical=[positionCheck]
 if(binaryEdition(res))Object.assign(res,{feedbackPolicy:binary,hideFeedback:false,confirmations:{},confirmedCount:0})
 if(mode==='exam')assess(res)
 return res
}
export function submit(state,s,contents){
 if(state.history.some(h=>h.id===s.id))return
 if(!eligible(state,contents,s.module,s.school,s.engineVersion===undefined,s.mode,s.level,s.focus,openEdition(s.origin)?'open':originMode(s.origin))||s.finished||state.sessions[s.mode]!==s)throw Error('Tentativa indisponível.')
 if(s.mode==='exam')assess(s)
 const end=Date.now()
 if(binaryEdition(s)){
   // Validamos a prova inteira antes de tocar nos rascunhos. Se o relógio
   // local retrocedeu, a entrega não pode preceder uma confirmação existente.
   const at=Math.max(s.started,end,...Object.values(s.confirmations).map(e=>e.at))
   for(const q of s.items){
     if(s.answers[q.id]===undefined||s.confirmations[q.id])continue
     s.confirmations[q.id]=eventFor(q,s.answers[q.id],at,'delivery')
     s.confirmedCount++
   }
   s.finished=at
 }else s.finished=end
 state.history.push(s)
 delete state.sessions[s.mode]
}
export function attempts(state){
 const out=[]
 const sessions=[...state.history,...(state.sessions.practice?[state.sessions.practice]:[])]
 for(const s of sessions)for(const q of s.items){
  if(q.void||(!s.finished&&!s.checked[q.id]))continue
  const choice=s.answers[q.id]??null
  out.push({s,q,choice,correct:choice===q.answer,when:s.checked[q.id]||s.finished,help:!!s.consultation||!!s.hints[q.id]})
 }
 return out.sort((a,b)=>b.when-a.when)
}
export function reviewPlan(rows){
 const queue=new Map()
 for(const r of [...rows].reverse()){
  const key=r.s.module+'|'+r.q.skill,prev=queue.get(key)
  if(!r.correct)queue.set(key,{...r,idx:0,due:plusDays(r.when,1)})
  else if(prev&&!r.help&&r.q.prompt!==prev.q.prompt&&day(r.when)>=day(prev.due)){
    if(prev.idx+1===intervals.length)queue.delete(key)
    else {
      // O calendário nominal é 1, 3, 7, 14, 30 e 60 dias após o erro.
      // Se houver atraso, conte a distância entre etapas a partir do acerto real.
      const gap=intervals[prev.idx+1]-intervals[prev.idx]
      prev.idx++
      prev.due=plusDays(r.when,gap)
    }
  }
 }
 return [...queue.values()].sort((a,b)=>a.due-b.due)
}
