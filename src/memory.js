// O acervo de memória não recebe provas, itens exclusivos nem gabaritos.
// O primeiro exemplo de cada aprofundamento é reutilizado por referência.
// Este lote complementar é autoral e tem sua própria estimativa de dificuldade.
const pilot=[
 ['D01.M03.T05',1,'Lacuna','Complete “O ___ preparo fez a equipe jogar ___”.','Mau preparo e jogar mal.','Experimente o sentido contrário. Bom preparo acompanha um nome. Jogar bem modifica a ação.'],
 ['D02.M06.T02',3,'Inferência','O aviso diz “Apenas credenciados recebem a chave”. Lia está credenciada. Já é certo que recebeu a chave?','Ainda não. O aviso diz quem pode receber.','Ser credenciado é necessário. Uma credenciada pode, por exemplo, ainda não ter solicitado a chave.'],
 ['D01.M14.T03',2,'Contraste','Compare “Os técnicos, chegaram” e “Os técnicos, segundo a chefia, chegaram”. Por que só o segundo par de vírgulas se justifica?','O par isola uma informação intercalada.','Retire “segundo a chefia”. Resta “Os técnicos chegaram”, com sujeito ligado ao verbo.'],
 ['D08.M07.T01',3,'Cálculo','Depois de dois descontos consecutivos de 10%, quanto resta de R$ 200?','R$ 162. A redução total foi de 19%.','O primeiro desconto tira R$ 20. O segundo tira 10% de R$ 180, ou R$ 18. Confira pela conta 200 × 0,90 × 0,90.'],
 ['D10.M04.T01',2,'Contraste','Como negar “Todas as atas foram assinadas”?','Pelo menos uma ata ficou sem assinatura.','Um único contraexemplo derruba a afirmação universal. Dizer que nenhuma foi assinada exigiria muito mais.'],
 ['D14.M03.T01',2,'Cálculo','As únicas duas turmas têm 18 e 23 participantes. A média precisa coincidir com uma das turmas?','Não. A média é de 20,5 participantes por turma.','Some 18 + 23 = 41 e divida por 2. Trata-se de um resumo dos dados. Nenhuma turma precisa ter meia pessoa.'],
 ['D14.M05.T02',5,'Inferência','Nos meses em que a biblioteca fica aberta por mais horas, há mais empréstimos. Dê uma explicação alternativa ao efeito do horário.','Os meses de prova podem concentrar tanto a procura por livros quanto as extensões de horário.','Período letivo é uma variável que pode afetar os dois resultados. Para isolar o efeito do horário, compare situações com condições semelhantes.'],
 ['D17.M01.T01',3,'Contraste','Duas salas usam lâmpadas e persianas diferentes. Por que medir a claridade em cada sala não isola o efeito da lâmpada?','A entrada de luz natural também mudou.','Mantenha as persianas nas mesmas condições e compare a iluminação com o mesmo instrumento, posição e horário.'],
 ['D18.M02.T01',2,'Cálculo','Uma pessoa caminha 12 m para leste e retorna 5 m. Qual a distância percorrida e qual o deslocamento?','Foram 17 m de caminho e 7 m de deslocamento para leste.','Some os trechos para obter a distância. Para o deslocamento, fixe leste positivo e faça 12 − 5.'],
 ['D25.M01.T01',3,'Cálculo','Num mapa, 5 cm representam 4 km. Qual a escala numérica?','1 para 80.000.','Converta 4 km em 400.000 cm. Divida as duas grandezas por 5. Cada centímetro representa 80.000 cm no terreno.'],
 ['D27.M03.T01',4,'Cálculo','Uma cidade tem 80 vagas para 2.000 pessoas. Outra tem 150 para 5.000. Quem oferece mais vagas por mil pessoas?','A primeira cidade. São 40 contra 30 por mil.','Calcule 80 ÷ 2 e 150 ÷ 5, pois a população já foi separada em milhares. Comparar somente as vagas inverteria a conclusão.'],
 ['D35.M04.T01',2,'Contraste','Uma exclusão feita no computador também desaparece da pasta sincronizada. O que seria preciso para recuperar a versão de ontem?','Uma cópia ou uma versão anterior ainda disponível.','A sincronização pode propagar a exclusão. Confira a retenção das versões e teste se a cópia pode ser restaurada.'],
 ['D32.M03.T01',4,'Cálculo','A fórmula =$B3*C$2 é copiada uma linha abaixo e duas colunas à direita. Como fica?','=$B4*E$2','A coluna B está fixa. Sua linha avança de 3 para 4. C avança para E e a linha 2 continua fixa.'],
 ['D45.M03.T02',2,'Fonte','Um edital pede o estatuto de servidores de um município. O que conferir antes de usar o resumo de outro município?','Ente, carreira, diploma citado, alterações e data de referência do edital.','Dois estatutos podem usar o mesmo nome e ter regras distintas. Confronte o resumo com a versão oficial aplicável ao cargo.'],
 ['D38.M03.T01',3,'Contraste','Em um ato hipotético, a diretora competente concede licença em razão de laudo favorável. O que é efeito e o que fundamenta a decisão?','O efeito é conceder a licença. O laudo favorável fornece o suporte fático indicado.','Distinga o que se decidiu da razão apresentada. Quem praticou o ato envolve outra pergunta, sobre competência.'],
 ['D52.M01.T01',3,'Cálculo','Três etapas em série atendem 8, 12 e 6 pedidos por hora. Sem perdas e com demanda suficiente, qual o limite por hora no longo prazo?','Seis pedidos concluídos por hora.','Cada pedido precisa passar pela etapa de menor capacidade. Acelerar só a segunda etapa mantém o limite de seis.'],
 ['D52.M02.T01',6,'Cálculo','Após 2 dias comuns, A dura 6 dias e B dura 8 em paralelo. A entrega exige ambos e mais 1 dia. Quanto o projeto ganha ao reduzir B em 4 dias?','Ganha 2 dias. O prazo cai de 11 para 9 dias.','Antes, some 2 + 8 + 1. Depois, B dura 4 dias e A passa a limitar a entrega. O novo prazo é 2 + 6 + 1.'],
 ['D54.M02.T01',2,'Contraste','A igualdade entre débitos e créditos exclui erro na escolha de contas?','Não. Os valores podem estar equilibrados e as contas, erradas.','Imagine uma compra de móveis lançada na conta de veículos. O débito e o crédito podem continuar com o mesmo valor.'],
 ['D53.M02.T02',4,'Cálculo','Produzir 10 peças custa R$ 120. Produzir 11 custa R$ 135. Qual é o custo marginal da 11ª peça?','R$ 15.','Compare a variação no custo total, 135 − 120, com uma unidade adicional. Dividir 135 por 11 daria o custo médio da nova produção.'],
 ['D58.M01.T01',2,'Contraste','“Sempre atendemos conhecidos primeiro.” Esse costume, sozinho, justifica a ordem de atendimento?','Não. É preciso um critério público e justificável.','Verifique as regras de prioridade aplicáveis. Pergunte se outro cidadão nas mesmas condições receberia o mesmo tratamento.'],
 ['D59.M04.T01',5,'Inferência','Um curso entregou 400 diplomas. Isso mede quantos empregos foram criados por causa do curso?','Não. A quantidade de diplomas mede uma entrega.','Para atribuir empregos ao curso, são necessários dados sobre trabalho e uma estimativa do que teria acontecido sem a ação.'],
 ['D59.M04.T01',7,'Cálculo','Dois programas custam R$ 12 mil cada. Comparados a grupos equivalentes sem programa, A passa de 40 para 70 aprovações e B de 60 para 80. Qual tem menor custo por aprovação adicional sob essas hipóteses?','A, com R$ 400 por aprovação adicional. Em B, são R$ 600.','A acrescenta 30 e B acrescenta 20. Divida o mesmo custo por cada ganho. Se a comparação não representasse o resultado sem programa, a interpretação causal ficaria comprometida.'],
 ['D60.M03.T01',4,'Inferência','Após a criação de um canal de atendimento, os registros de ocorrências crescem. Isso prova que mais ocorrências aconteceram?','Não. Pode ter aumentado a proporção de casos informados.','Separe a quantidade real de eventos da quantidade que chegou ao registro. O novo canal pode reduzir a subnotificação.'],
 ['D60.M12.T02',2,'Fonte','Um concurso anterior exigia o regulamento X. Uma retificação do novo edital substitui X por Y. Como atualizar a revisão?','Confira a retificação do mesmo concurso e direcione o estudo ao regulamento Y no recorte indicado.','Preserve o registro de X no concurso anterior. Uma mudança de programa não transforma as respostas históricas em estudo do novo texto.']
]
const norm=x=>x.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim()
const own=id=>id.startsWith('P.')
const validPerson=id=>typeof id==='string'&&/^P\.[a-zA-Z0-9-]{8,80}$/.test(id)
const int=(x,min,max)=>Number.isSafeInteger(x)&&x>=min&&x<=max
const fail=msg=>{throw Error(msg)}
function check(value){
 if(!value)fail('Os dados dos flashcards são inconsistentes. A cópia precisa ser verificada.')
}
export function memoryDeck(depthData,lessonCases,moreCases=false){
 const deck=new Map()
 const add=(topic,suffix,kind,front,back,explanation,level)=>{
   const lesson=depthData[topic]
   check(lesson)
   const id='FC.'+topic+'.'+suffix
   check(!deck.has(id))
   deck.set(id,{id,revision:1,topic,kind,level,front,back,explanation,
    tags:'',source:suffix==='A'?'Exemplo do aprofundamento':'Cartão autoral do Aprova',
    objective:topic+'.O1',family:topic,status:'pilot_available',review:'pending_independent_review'})
 }
 for(const t of Object.values(depthData))
   add(t.id,'A','Exemplo',...t.examples[0],t.lesson,0)
 // IDs explícitos para que reordenar o lote não altere o histórico do estudante.
 for(const [topic,level,kind,front,back,why] of pilot)
   add(topic,topic==='D59.M04.T01'&&level===7?'C':'B',kind,front,back,why,level)
 // Em 0.9.1, a fonte completa é injetada pela aplicação. O inventário antigo
 // ainda pode ser reconstruído sem reaproveitar esses exemplos.
 if(lessonCases){
   for(const t of Object.values(depthData)){
     add(t.id,'D','Aplicação',...t.examples[1],t.lesson,0)
     deck.get('FC.'+t.id+'.D').source='Segundo exemplo do aprofundamento · '+t.id
   }
   for(const [module,l] of Object.entries(lessonCases)){
     const first=l.sections[0],id='FC.'+module+'.P01.R091'
     check(first.example&&first.solution&&first.body&&!deck.has(id))
     deck.set(id,{id,revision:1,topic:module,kind:'Caso de aula',level:0,
       front:first.example,back:first.solution,explanation:first.body,
       tags:'',source:'Caso resolvido da primeira parte · '+module,
       objective:module,family:module,status:'pilot_available',review:'pending_independent_review'})
     if(moreCases)l.sections.slice(1).forEach((s,i)=>{
       const part=i+2,key='FC.'+module+'.P'+String(part).padStart(2,'0')+'.R092'
       check(s.example&&s.solution&&s.body&&!deck.has(key))
       deck.set(key,{...deck.get(id),id:key,front:s.example,back:s.solution,explanation:s.body,
         source:'Caso resolvido da parte '+part+' · '+module,part})
     })
   }
 }
 return deck
}

const epoch=86400000
const steps=[1,3,7,14,28,56,112]
const ratings=['Não lembrei','Difícil','Lembrei','Fácil']
const kinds={new:'Novo',learning:'Aprendendo',review:'Em revisão',relearning:'Reaprendendo',suspended:'Suspenso'}
const dayOf=(at,offset)=>Math.floor((at-offset*60000)/epoch)
const today=()=>dayOf(Date.now(),new Date().getTimezoneOffset())
const dateLabel=day=>new Date(day*epoch).toLocaleDateString('pt-BR',{timeZone:'UTC'})
const emptyMemory=()=>({version:1,events:[],cards:[],favorites:[],suspended:[],trash:[],notes:{},session:null,undo:null})
// Um dia civil é gravado com o deslocamento observado no instante da resposta.
// O cálculo reproduz o evento mesmo ao restaurar em outro fuso horário.
export function nextReview(previous,rating,at,offset){
 check(int(rating,0,3)&&int(at,1,8640000000000000-120*epoch)&&int(offset,-840,840))
 const day=Math.max(dayOf(at,offset),previous?.day??-Infinity)
 const eligible=!previous||day>=previous.due
 const stage=previous?.stage??-1
 let next,phase
 if(rating===0){
   next=-1
   phase=previous&&previous.phase!=='learning'?'relearning':'learning'
 }else if(rating===1){
   next=Math.max(0,stage-1)
   phase='learning'
 }else{
   next=eligible?Math.min(steps.length-1,stage+rating-1):Math.max(stage,0)
   phase='review'
 }
 const due=rating<2?day+1:eligible?day+steps[next]:previous.due
 return {day,due,stage:next,phase}
}
const latest=m=>{
 const index=new Map()
 for(const e of m.events)index.set(e.card,e)
 return index
}
const validKey=s=>typeof s==='string'&&/^[A-Za-z0-9-]{8,80}$/.test(s)
const cardSnapshot=(m,deck,id)=>deck.get(id)||m.cards.find(c=>c.id===id)
const plain=(s,n)=>typeof s==='string'&&s.length<=n&&!/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/u.test(s)
const fields={front:700,back:1400,explanation:1800,tags:160,source:240}
function checkCard(card){
 if(!card||!validPerson(card.id)||!int(card.revision,1,100000)||
    Object.keys(card).some(k=>!Object.hasOwn(fields,k)&&!['id','revision','topic'].includes(k))||
    !Object.entries(fields).every(([key,n])=>plain(card[key],n))||
    !card.front.trim()||!card.back.trim())fail('Confira as frentes, os versos e os limites de texto dos cartões pessoais.')
}
const forTopic=(topic,scope)=>!scope||[topic,topic.slice(0,7),topic.slice(0,3)].includes(scope)
const current=s=>s.ids[s.pos]
export function rateCard(m,sessionId,card,rating,revision,at,offset){
 const s=m.session
 if(!s||!s.revealed||s.id!==sessionId||current(s)!==card)return false
 if(m.events.length>=50000)fail('A agenda chegou ao limite desta versão. Exporte uma cópia antes de continuar.')
 const event={session:s.id,card,rating,revision,at,offset,scheduler:1,...nextReview(latest(m).get(card),rating,at,offset)}
 m.events.push(event)
 m.undo={...s,ids:[...s.ids]}
 s.pos++
 s.revealed=false
 s.answer=''
 if(s.pos===s.ids.length)m.session=null
 return true
}
export function undoRating(m){
 const last=m.events.at(-1)
 if(!last||!m.undo||last.session!==m.undo.id)return false
 m.session=m.undo
 m.undo=null
 m.events.pop()
 return true
}
export function validateMemory(m,deck){
 if(m===undefined)return
 check(m&&m.version===1&&Array.isArray(m.cards)&&m.cards.length<=2000&&Array.isArray(m.events)&&m.events.length<=50000)
 const personal=new Map()
 for(const card of m.cards){
   checkCard(card)
   check(!personal.has(card.id)&&typeof card.topic==='string'&&(!card.topic||deck.has('FC.'+card.topic+'.A')))
   personal.set(card.id,card)
 }
 const known=id=>deck.has(id)||personal.has(id)
 for(const list of [m.suspended,m.favorites,m.trash]){
   check(Array.isArray(list)&&list.length<=deck.size+personal.size&&new Set(list).size===list.length&&list.every(known))
 }
 check(m.trash.every(own))
 check(m.notes&&typeof m.notes==='object'&&!Array.isArray(m.notes))
 for(const [key,note] of Object.entries(m.notes))check(known(key)&&plain(note,2000))
 const index=new Map(),lastIds=new Map()
 for(const event of m.events){
   check(event&&event.scheduler===1&&validKey(event.session)&&known(event.card))
   const card=deck.get(event.card)||personal.get(event.card)
   check(int(event.revision,1,card.revision))
   const scheduled=nextReview(index.get(event.card),event.rating,event.at,event.offset)
   check(Object.entries(scheduled).every(([k,v])=>event[k]===v))
   if(!lastIds.has(event.session))lastIds.set(event.session,new Set())
   const seen=lastIds.get(event.session)
   check(!seen.has(event.card)&&seen.size<100)
   seen.add(event.card)
   index.set(event.card,event)
 }
 const checkSession=s=>{
   check(s&&validKey(s.id)&&Array.isArray(s.ids)&&int(s.ids.length,1,100)&&new Set(s.ids).size===s.ids.length)
   check(s.ids.every(known)&&int(s.pos,0,s.ids.length-1)&&typeof s.revealed==='boolean'&&plain(s.answer,2000))
 }
 if(m.session!==null){
   const s=m.session
   checkSession(s)
   const past=lastIds.get(s.id)||new Set()
   check(s.pos===past.size&&s.ids.every((id,i)=>past.has(id)===(i<s.pos)&&!m.trash.includes(id)&&!m.suspended.includes(id)))
 }
 if(m.undo!==null){
   const undo=m.undo,last=m.events.at(-1)
   checkSession(undo)
   check(undo.revealed&&last?.session===undo.id&&last.card===current(undo))
   check(undo.ids.every(id=>!m.trash.includes(id)&&!m.suspended.includes(id)))
   const past=lastIds.get(undo.id)
   check(past.size===undo.pos+1&&undo.ids.every((id,i)=>past.has(id)===(i<=undo.pos)))
   check(m.session?m.session.id===undo.id&&m.session.pos===undo.pos+1:undo.pos+1===undo.ids.length)
 }
}

const columns=['id','frente','verso','explicação','tags','fonte','subtópico']
const signature=c=>[c.front,c.back].map(v=>v.normalize('NFC').trim().replace(/\s+/g,' ')).join('\n')
const protectedCell=/^[\s\uFEFF]*[=+\-@'＝＋－＠]|^[\t\r\n]/
const protect=text=>protectedCell.test(text)?"'"+text:text
const csvCell=text=>'"'+protect(text).replaceAll('"','""')+'"'
export function cardText(cards,format='csv'){
 if(format==='anki'){
   // Texto simples. Na importação, deixar a interpretação de HTML desativada.
   return cards.map(c=>[c.front,[c.back,c.explanation].filter(Boolean).join(' — '),c.tags]
    .map(v=>protect(v.replace(/[\t\n\r]+/g,' '))).join('\t')).join('\r\n')
 }
 const rows=cards.map(c=>[c.id,c.front,c.back,c.explanation,c.tags,c.source,c.topic||''])
 return '\uFEFF'+[columns,...rows].map(row=>row.map(csvCell).join(';')).join('\r\n')
}
function parseRows(text){
 const data=text.replace(/^\uFEFF/,'').replace(/\r\n?/g,'\n')
 const sep=data.split('\n',1)[0].includes(';')?';':','
 let field='',row=[],quoted=false,closed=false
 const out=[]
 const invalid=()=>fail('Confira as aspas, colunas e quebras de linha no arquivo CSV.')
 for(let i=0;i<=data.length;i++){
   const ch=data[i]
   if(quoted){
     if(ch==null)invalid()
     if(ch==='"'){
       if(data[i+1]==='"'){field+='"';i++}
       else {quoted=false;closed=true}
     }else field+=ch
   }else if(ch===sep||ch==='\n'||ch===undefined){
     row.push(field.startsWith("'")&&protectedCell.test(field.slice(1))?field.slice(1):field)
     field='';closed=false
     if(row.length>7)invalid()
     if(ch!==sep){
       if(row.length>1||row[0])out.push(row)
       row=[]
       if(out.length>2001)fail('Importe até 2.000 cartões de cada vez.')
     }
   }else if(ch==='"'&&!field&&!closed)quoted=true
   else if(closed||ch==='"')invalid()
   else field+=ch
 }
 return out
}
export function previewCards(text,existing,deck,uid){
 if(!plain(text,1000000))fail('Use um CSV UTF-8 de até 1 MB.')
 const [header,...rows]=parseRows(text)
 if(!header||![6,7].includes(header.length)||header.some((h,i)=>norm(h)!==norm(columns[i]))||!rows.length)
   fail('Use o cabeçalho do modelo e inclua ao menos um cartão.')
 const ids=new Set(existing.map(c=>c.id)),seen=new Set([...deck.values(),...existing].map(signature))
 const additions=[]
 for(const row of rows){
   if(row.length!==header.length)fail('Há uma linha com número incorreto de colunas.')
   const [id,front,back,explanation,tags,source,topic='']=row
   const card={id:id||'P.'+uid(),front,back,explanation,tags,source,topic,revision:1}
   checkCard(card)
   if(topic&&!deck.has('FC.'+topic+'.A'))fail('O arquivo contém um subtópico desconhecido.')
   const sig=signature(card)
   if(ids.has(card.id)||seen.has(sig))continue
   ids.add(card.id);seen.add(sig)
   additions.push(card)
 }
 if(existing.length+additions.length>2000)fail('O limite local é de 2.000 cartões pessoais, inclusive os da lixeira.')
 return {additions,duplicates:rows.length-additions.length}
}

const groups=[
 ['today','Para revisar hoje e novos'],['due','Para revisar hoje'],['new','Novos cartões'],
 ['own','Meus cartões'],['favorites','Favoritos'],['errors','Meus erros'],['focus','Por edital'],
 ['all','Explorar'],['learning','Aprendendo'],['review','Em revisão'],['relearning','Reaprendendo'],
 ['suspended','Suspensos'],['trash','Lixeira']
]
function library(m,deck,canRead){
 const seen=latest(m),suspended=new Set(m.suspended),trash=new Set(m.trash),liked=new Set(m.favorites)
 const day=today(),access=new Map()
 const shown=card=>{
   if(!card.topic)return true
   const id=card.topic.slice(0,7)
   if(!access.has(id))access.set(id,canRead(id))
   return access.get(id)
 }
 return [...deck.values(),...m.cards].filter(shown).map(card=>{
   const id=card.id,last=seen.get(id),deleted=trash.has(id)
   const phase=suspended.has(id)?'suspended':last?.phase||'new'
   const due=!deleted&&phase!=='suspended'&&!!last&&last.due<=day
   return {card,last,phase,deleted,due,late:due&&last.due<day,liked:liked.has(id)}
 })
}
function inventory(rows){
 const all=rows.filter(r=>!r.deleted)
 return {due:all.filter(r=>r.due).length,late:all.filter(r=>r.late).length,new:all.filter(r=>r.phase==='new').length,
  own:all.filter(r=>own(r.card.id)).length,total:all.length}
}
export function filterCards(rows,filter,focus=[],errors=[]){
 const focused=new Set(focus),wrong=new Set(errors),query=norm(filter.query||'')
 return rows.filter(({card:c,phase,deleted,due,liked})=>{
   const group=filter.group,topic=c.topic||'',module=topic.slice(0,7)
   if(deleted!==(group==='trash'))return false
   if(!forTopic(topic,filter.scope)||(filter.subject&&topic.slice(0,3)!==filter.subject))return false
   if(filter.kind&&filter.kind!==(c.kind||'Pessoal'))return false
   if(filter.level&&Number(filter.level)!==c.level)return false
   if(group==='today'&&!(due||phase==='new'))return false
   if(group==='due'&&!due||group==='own'&&!own(c.id)||group==='favorites'&&!liked)return false
   if(group==='focus'&&![topic,module,topic.slice(0,3),topic+'.O1'].some(id=>focused.has(id)))return false
   if(group==='errors'&&!(wrong.has(topic)||wrong.has(module)))return false
   if(Object.hasOwn(kinds,group)&&phase!==group)return false
   return !query||norm([c.id,c.source,c.front,c.tags,topic,c.objective].join(' ')).includes(query)
 }).sort((a,b)=>{
   const rank=r=>r.due?0:r.phase==='new'?1:2
   return rank(a)-rank(b)||(a.last?.due??0)-(b.last?.due??0)
 })
}

export function memoryUI({catalog,depthData,lessonCases,esc,link,title,back,icon,uid,save,render,go,notify,reader,download,getState,
 getFocus=()=>null,getErrors=()=>[],canRead=()=>true,moreCases=false}){
 const deck=memoryDeck(depthData,lessonCases,moreCases)
 const subjects=new Map(catalog.disciplines.map(d=>[d.id,d.title]))
 const sections=new Map(catalog.modules.map(m=>[m.id,m.title]))
 const read=()=>getState().memory||emptyMemory()
 const write=()=>getState().memory??=emptyMemory()
 const counts=()=>inventory(library(read(),deck,canRead))
 const validate=state=>validateMemory(state.memory,deck)
 const cardById=id=>cardSnapshot(read(),deck,id)
 const allowed=id=>{const c=cardById(id);return !!c&&(!c.topic||canRead(c.topic.slice(0,7)))}
 const available=s=>s?.ids.every(allowed)
 const blocked=()=>!!getState().sessions?.exam&&!getState().sessions.exam.consultation
 const action=(key,label,cls='btn ghost',attrs='')=>`<button type="button" class="${cls}" data-mem="${esc(key)}" ${attrs}>${label}</button>`
 const options=(rows,selected)=>rows.map(([k,v])=>`<option value="${esc(k)}" ${k===selected?'selected':''}>${esc(v)}</option>`).join('')
 const heading=(label,sub)=>title(label,sub)
 const frontLabel=c=>c.topic?esc(subjects.get(c.topic.slice(0,3))+' · '+sections.get(c.topic.slice(0,7))):'Cartão pessoal'
 const selection=()=>filterCards(library(read(),deck,canRead),filter,getFocus(),getErrors())
 const safeTopic=id=>Object.hasOwn(depthData,id)||subjects.has(id)||sections.has(id)?id:''
 let filter={},previousPage,offset=0,container,preview=null,editorId=''
 const prefix=scope=>scope.length===11?'topico/'+scope:scope.length===7?'aula/'+scope:'materia/'+scope
 const label=scope=>depthData[scope]?.goal||sections.get(scope)||subjects.get(scope)
 const limited=scope=>scope.length>=7&&!canRead(scope.slice(0,7))
 function inaccessible(scope){
   return `<p class="card prose">Este conteúdo está fora da sequência atual. Na matéria, você pode escolher outro modo de estudo.</p>${link('materia/'+scope.slice(0,3),'Ver matéria')}`
 }
 const countText=({due,late,new:fresh,own:mine,total})=>`<p><b>${due} para revisar hoje</b> · ${late} de dias anteriores · ${fresh} novos</p>
 <small>${total} cartões disponíveis neste modo, incluindo ${mine} pessoais. Os novos ainda não receberam avaliação. Você pode retomar as revisões em qualquer dia, sem perder pontos.</small>`
 function chooser(m){
   const scope=filter.scope
   const kindList=['Exemplo','Aplicação','Caso de aula','Lacuna','Inferência','Cálculo','Contraste','Fonte','Pessoal']
   const help=filter.group==='focus'&&!getFocus()?'Escolha um edital para usar este filtro.':filter.group==='errors'?'Estes cartões revisam assuntos relacionados a erros de treino ou prova. A agenda do Caderno de erros continua separada.':''
   return `<form id="memFilter" class="card prose">
    <h2>Escolher cartões</h2>
    ${scope?`<p>Assunto · ${esc(label(scope))} ${action('resetScope','Limpar assunto','inline')}</p>`:''}
    <label>Baralho<select name="group">${options(groups,filter.group)}</select></label>
    ${help?`<small>${help}</small>`:''}
    <label>Por matéria<select name="subject">${options([['','Todas as matérias'],...subjects],filter.subject)}</select></label>
    <details ${filter.kind||filter.level||filter.query?'open':''}><summary>Filtrar por tipo, nível ou texto</summary>
      <label>Tipo<select name="kind">${options([['','Todos os tipos'],...kindList.map(v=>[v,v])],filter.kind)}</select></label>
      <label>Nível dos cartões autorais<select name="level">${options([['','Todos os níveis'],...Array.from({length:7},(_,i)=>[String(i+1),'L'+(i+1)])],filter.level)}</select></label>
      <small>Os cartões que retomam exemplos da aula ficam fora da seleção por nível.</small>
      <label>ID do objetivo, trecho, fonte ou etiqueta<input type="search" name="query" maxlength="120" value="${esc(filter.query)}"></label>
    </details>
    <label>Quantos cartões quer rever? <small>Escolha de 1 a 100. Você pode pausar quando quiser.</small>
      <input type="number" min="1" max="100" step="1" name="amount" required value="${esc(filter.amount)}"></label>
    <div class="actions">${[5,10,20].map(n=>action('size:'+n,n+' cartões','inline')).join('')}</div>
    <p role="status" id="memCount"></p>
    ${m.session?'':'<button type="submit" class="btn" data-mem="start">Começar revisão</button>'}
   </form>`
 }
 function personal(){
   return `<section class="card prose">
    <h2>Meus cartões</h2>
    ${action('create','Criar cartão pessoal','btn')}
    <details><summary>Importar ou exportar cartões pessoais</summary>
      <p>Antes de importar, faça uma cópia do progresso em Preferências. O CSV leva os textos e vínculos. A cópia JSON do aplicativo inclui a agenda.</p>
      <div class="actions">${action('template','Modelo CSV','inline')}${action('csv','Exportar CSV','inline')}${action('anki','Exportar para Anki','inline')}</div>
      <label>Importar CSV em UTF-8, até 1 MB<input type="file" id="memFile" accept=".csv,text/csv"></label>
      <div id="memPreview" role="status"></div>
    </details>
   </section>`
 }
 function personalForm(id){
   const c=id?cardById(id):{front:'',back:'',explanation:'',tags:'',source:'',topic:filter.scope?.length===11?filter.scope:''}
   const topics=Object.keys(depthData).filter(t=>canRead(t.slice(0,7)))
   return `<form class="card prose" id="memCreate">
    <label>Frente · O que lembrar?<textarea name="front" required rows="3" maxlength="700">${esc(c.front)}</textarea></label>
    <label>Verso · Resposta<textarea name="back" required rows="4" maxlength="1400">${esc(c.back)}</textarea></label>
    <label>Explicação opcional<textarea name="explanation" rows="2" maxlength="1800">${esc(c.explanation)}</textarea></label>
    <label>Subtópico opcional<select name="topic">${options([['','Sem vínculo'],...topics.map(t=>[t,t+' · '+depthData[t].goal])],c.topic)}</select></label>
    <label>Etiquetas ou baralho<input name="tags" maxlength="160" value="${esc(c.tags)}" placeholder="Ex. revisão de sábado"></label>
    <label>Fonte opcional<input name="source" maxlength="240" value="${esc(c.source)}"></label>
    ${id?'<small>A revisão anterior fica na agenda. Se a resposta mudou de sentido, prefira criar outro cartão.</small>':''}
    <div class="actions"><button type="submit" class="btn">${id?'Confirmar alterações':'Adicionar cartão'}</button>${action('cancel','Cancelar')}</div>
   </form>`
 }
 const favorite=(id,on)=>action('favorite:'+id,on?'Remover dos favoritos':'Favoritar','inline',`aria-pressed="${on}"`)
 function rowsHTML(items,m){
   if(!items.length)return '<p class="card prose">Nenhum cartão neste recorte. Tente outro baralho ou matéria.</p>'
   const page=items.slice(offset,offset+8)
   return `<div class="card rows">${page.map(({card:c,phase,last,liked,deleted})=>{
    const id=c.id,locked=m.session?.ids.includes(id)
    const controls=deleted?action('restore:'+id,'Restaurar','inline'):
     [favorite(id,liked),locked?'':action('suspend:'+id,phase==='suspended'?'Reativar':'Suspender','inline'),
      !locked&&own(id)?action('edit:'+id,'Editar','inline')+action('trash:'+id,'Enviar à lixeira','inline'):''].join('')
    return `<details class="module"><summary class="row"><span class="grow"><b>${esc(c.front)}</b><small>${frontLabel(c)} · ${deleted?'Na lixeira':kinds[phase]} ${last&&phase!=='suspended'&&!deleted?' · '+dateLabel(last.due):''}</small></span>${icon('ChevronDown')}</summary>
     <div class="details"><p>${esc(c.source)} ${c.tags?' · '+esc(c.tags):''}</p><div class="actions">
     ${!deleted&&!m.session&&phase!=='suspended'?action('one:'+id,'Revisar este cartão','btn'):''}${controls}</div>
     ${locked?'<small>Termine a sessão antes de editar ou suspender este cartão.</small>':''}</div></details>`
   }).join('')}</div><div class="actions">
    ${offset?action('page:-8','Voltar oito cartões'):''}
    ${offset+8<items.length?action('page:8','Mostrar próximos cartões'):''}
   </div>`
 }
 function previewSelection(){
   const form=container.querySelector('#memFilter')
   if(!form)return
   const items=selection()
   if(offset>=items.length)offset=0
   const choose=items.filter(r=>!r.deleted&&r.phase!=='suspended')
   const limit=Number(filter.amount)
   const n=int(limit,1,100)?Math.min(limit,choose.length):0
   container.querySelector('#memCount').textContent=items.length+' encontrados. '+(read().session?'Retome ou encerre a sessão em andamento.':
    n?'Sessão com '+n+' cartões, cerca de '+Math.ceil(n/2)+' min, sem limite de tempo.':'Nenhum cartão selecionável nesta quantidade ou neste recorte.')
   const start=form.querySelector('[data-mem="start"]')
   if(start)start.disabled=!n
   container.querySelector('#memRows').innerHTML=rowsHTML(items,read())
   return choose.slice(0,n).map(r=>r.card.id)
 }

 const lastAction=m=>{
   const last=m.events.at(-1)
   if(!last||!available(m.undo))return ''
   return `<p>Última avaliação · ${ratings[last.rating]}. Próxima revisão em ${dateLabel(last.due)}. ${action('undo','Desfazer última avaliação','inline')}</p>`
 }
 function sessionCard(m){
   const s=m.session,id=current(s),c=cardById(id)
   const extra=c.topic?depthData[c.topic]:null
   const second=extra?.examples[c.kind==='Aplicação'?0:1]
   const last=latest(m).get(id),at=Date.now(),tz=new Date(at).getTimezoneOffset()
   const content=s.revealed?`<section id="memBack"><h2 tabindex="-1">Resposta</h2>
      <p class="preserve">${esc(c.back)}</p>
      ${c.explanation?`<p class="preserve">${esc(c.explanation)}</p>`:''}
      ${extra?`<details><summary>Outro exemplo resolvido</summary><p>${esc(second[0])}</p><p>${esc(second[1])}</p></details>
       <p>${link('topico/'+c.topic,'Rever o assunto','inline')}</p>`:''}
      ${c.kind==='Caso de aula'?link('aula/'+c.topic,'Rever a aula','inline')+(c.part?button('reviewPart:'+c.topic+':'+c.part,'Ir à parte '+c.part,'inline'):''):''}
      ${c.source?`<small>${esc(c.source)} · Revisão ${c.revision}</small>`:''}
    </section>
    <fieldset><legend>Como foi lembrar?</legend>
     <small>Escolha a descrição mais próxima. A data é uma sugestão para a próxima revisão.</small>
     ${ratings.map((name,i)=>{
       const next=nextReview(last,i,at,tz)
       const detail=['A resposta não veio ou estava incorreta.','Cheguei à resposta com muita dificuldade.','Lembrei com algum esforço.','Lembrei imediatamente.'][i]
       return action('rate:'+i,`<b>${name}</b><small>${detail} · ${dateLabel(next.due)}</small>`,'warmOption')
     }).join('')}
    </fieldset>
    <label>Minha anotação<textarea id="memNote" maxlength="2000" rows="2">${esc(m.notes[id]||'')}</textarea></label>`:
    action('reveal','Revelar resposta','btn')
   return back('flashcards','Pausar e sair')+
    title('Cartão '+(s.pos+1)+' de '+s.ids.length,'Revisão sem nota ou cronômetro.',action('voice',icon('Volume2')+'Ouvir cartão'))+
    `<div class="reading"><article class="card prose">
      <progress aria-label="Posição na sessão" value="${s.pos+1}" max="${s.ids.length}"></progress>
      <small>${frontLabel(c)} ${c.level?' · L'+esc(c.level):''}</small>
      <p class="lead preserve" id="memFace" tabindex="-1">${esc(c.front)}</p>
      ${!own(id)?'<small>Material de estudo em revisão. Para regras e normas, confirme o texto oficial na data exigida pelo edital.</small>':''}
      <label>Minha tentativa <small>Você também pode responder mentalmente.</small>
      <textarea id="memAnswer" rows="2" maxlength="2000" ${s.revealed?'readonly':''}>${esc(s.answer)}</textarea></label>
      ${content}
     </article>
     <aside class="card studybox" aria-label="Opções da sessão"><h2>Seu ritmo</h2>
      <p>Resolver cartões não altera a nota do módulo. Só uma avaliação registrada aqui muda a próxima data do cartão.</p>
      <div class="actions">${favorite(id,m.favorites.includes(id))}
      ${s.ids.length>s.pos+1?action('defer','Deixar para o fim','inline'):''}</div>
      ${lastAction(m)}
     </aside></div>`
 }
 function home(id,m){
   if(previousPage!==id){
     editorId='';previousPage=id
     const scope=safeTopic(id)
     filter={scope,group:scope?'all':id==='erros'?'errors':id==='edital'?'focus':'today',amount:'5',subject:'',kind:'',level:'',query:''}
     offset=0
   }
   const scope=filter.scope
   const intro=heading('Flashcards','Tente se lembrar antes de revelar a resposta. A revisão é pessoal e não vale nota.')
   if(limited(scope))return intro+inaccessible(scope)
   if(editorId)return heading(editorId==='new'?'Criar cartão pessoal':'Editar cartão pessoal','Use uma pergunta curta e uma resposta clara.')+personalForm(editorId==='new'?'':editorId)
   const s=m.session
   const resume=s?`<section class="worked"><h2>Revisão em andamento</h2>
     ${available(s)?`<p>Cartão ${s.pos+1} de ${s.ids.length}</p>${action('resume','Retomar sessão','btn')}`:
      '<p>Alguns cartões estão fora da sequência atual. Volte ao modo livre para retomar.</p>'}
     <details><summary>Encerrar sessão agora</summary><p>As avaliações feitas serão mantidas. Os cartões restantes voltam à fila e o rascunho atual será descartado.</p>${action('stop','Confirmar encerramento')}</details></section>`:''
   return (scope?back(prefix(scope),'Voltar ao conteúdo'):'')+intro+
    `<div class="card prose">${countText(counts())}${lastAction(m)}
     ${resume}
     <details><summary>Como funciona a revisão?</summary>
      <p>Primeiro vêm as revisões com data mais antiga. Os cartões novos entram nas vagas restantes. “Não lembrei” e “Difícil” sugerem retomar amanhã. “Lembrei” e “Fácil” aumentam o intervalo quando a revisão chega à data prevista.</p>
      <p>Use o filtro para explorar, ver favoritos, erros, cartões suspensos ou um edital. Os cartões “Exemplo” e “Aplicação” retomam os dois exemplos do aprofundamento. “Caso de aula” retoma os exemplos das partes de um módulo. Resolver de novo serve para lembrar. As perguntas autorais adicionais têm nível estimado de L1 a L7.</p>
      <p>Para consultar o catálogo completo fora da sequência, escolha o modo livre.</p>
     </details></div>
    <section class="block">${chooser(m)}</section>
    <section class="block"><h2>Cartões deste recorte</h2><div id="memRows"></div></section>
    <div class="block">${personal()}</div>`
 }
 let owner
 function page(id=''){
   if(owner!==getState()){
     owner=getState();editorId='';previousPage=undefined
   }
   preview=null
   container=null
   const m=read()
   if(editorId&&editorId!=='new'&&!allowed(editorId))editorId=''
   if(blocked())return heading('Flashcards','Retome ou entregue a prova de domínio antes de revisar os cartões.')+link('prova','Retomar prova')
   const session=id==='sessao'&&available(m.session)
   return `<div class="memory" data-memory>${session?sessionCard(m):home(id==='sessao'?'':id,m)}</div>`
 }
 let focusTarget=''
 function refresh(target=''){
   focusTarget=target
   save()
   render()
 }
 function start(ids){
   if(!ids.length||read().session||!ids.every(allowed))return
   const m=write()
   m.undo=null
   m.session={id:uid(),ids,pos:0,revealed:false,answer:''}
   save()
   go('flashcards/sessao')
 }
 function savePersonal(form){
   const m=write(),old=editorId==='new'?null:cardById(editorId)
   if(old&&!own(old.id))return
   const values=Object.fromEntries(new FormData(form))
   const card={...values,id:old?.id||'P.'+uid(),revision:(old?.revision||0)+1}
   checkCard(card)
   if(card.topic&&(!Object.hasOwn(depthData,card.topic)||limited(card.topic)))fail('Escolha um subtópico disponível.')
   const found=[...deck.values(),...m.cards].find(c=>c.id!==card.id&&signature(c)===signature(card))
   if(found)fail('Este cartão já existe. Confira também a lixeira.')
   if(old)m.cards[m.cards.indexOf(old)]=card
   else {
     if(m.cards.length>=2000)fail('O limite local é de 2.000 cartões, inclusive os da lixeira.')
     m.cards.push(card)
   }
   editorId=''
   filter={scope:'',group:'own',amount:'5'}
   offset=0
   refresh('#memRows summary')
 }
 function toggle(list,id){
   if(list.includes(id))list.splice(list.indexOf(id),1)
   else list.push(id)
 }
 function exportFile(mode){
   const cards=read().cards.filter(c=>allowed(c.id)&&!read().trash.includes(c.id))
   if(mode!=='template'&&!cards.length)return notify('Não há cartões pessoais disponíveis para exportar neste modo.')
   if(mode==='anki')return download('Aprova-cartoes.txt',cardText(cards,'anki'))
   const template={id:'',front:'Quanto é 10% de 50?',back:'5',explanation:'Divida 50 por 10.',tags:'exemplo',source:'Pessoal',topic:''}
   download(mode==='csv'?'Aprova-cartoes.csv':'Modelo-cartoes.csv',cardText(mode==='csv'?cards:[template]),'text/csv')
 }
 async function filePreview(file){
   const view=container.querySelector('#memPreview'),state=getState()
   preview=null
   if(!file)return
   view.textContent=''
   try{
     if(file.size>1000000)fail('O limite é de 1 MB.')
     const text=new TextDecoder('utf-8',{fatal:true}).decode(await file.arrayBuffer())
     if(!view.isConnected||state!==getState()||container.querySelector('#memFile').files[0]!==file)return
     preview=previewCards(text,read().cards,deck,uid)
     view.innerHTML=`<p>${preview.additions.length} novos cartões. ${preview.duplicates} duplicatas serão ignoradas, sem substituir textos ou histórico. Vínculos fora da trilha ficam disponíveis em modo livre.</p>
       ${preview.additions.length?action('import','Confirmar importação','btn'):''}`
   }catch(err){view.textContent=err instanceof TypeError?'Confira se o arquivo está em UTF-8.':err.message}
 }
 function act(key,id,el){
   const m=write(),s=m.session
   if(key==='size'){
     const input=container.querySelector('[name="amount"]')
     input.value=id;filter.amount=id;previewSelection();return
   }
   if(key==='resetScope'){filter.scope='';filter.subject='';refresh('#memFilter select');return}
   if(key==='page'){
     offset=Math.max(0,offset+Number(id));previewSelection()
     container.querySelector('#memRows summary')?.focus();return
   }
   if(key==='resume')return go('flashcards/sessao')
   if(key==='stop'){m.session=null;m.undo=null;return refresh()}
   if(key==='undo'&&available(m.undo)&&undoRating(m)){
      save();go('flashcards/sessao');return
   }
   if(key==='one')return start([id])
   if(key==='favorite'&&allowed(id)){
     toggle(m.favorites,id)
     save()
     if(filter.group==='favorites'&&container.querySelector('#memRows')){
       previewSelection();container.querySelector('#memFilter select').focus()
     }else{
       el.setAttribute('aria-pressed',String(m.favorites.includes(id)))
       el.textContent=m.favorites.includes(id)?'Remover dos favoritos':'Favoritar'
     }
     return
   }
   if(key==='suspend'||key==='trash'||key==='restore'){
     if(!allowed(id)||s?.ids.includes(id))return
     if(key==='trash'&&own(id)){
       el.innerHTML='Confirmar envio à lixeira'
       el.dataset.mem='trashYes:'+id
       return
     }
     if(key==='restore'&&m.trash.includes(id))toggle(m.trash,id)
     if(key==='suspend')toggle(m.suspended,id)
     if(m.undo?.ids.includes(id))m.undo=null
     return refresh('#memFilter select')
   }
   if(key==='trashYes'&&own(id)&&allowed(id)&&!s?.ids.includes(id)){
     if(!m.trash.includes(id))m.trash.push(id)
     if(m.undo?.ids.includes(id))m.undo=null
     return refresh('#memFilter select')
   }
   if(key==='create'||key==='edit'||key==='cancel'){
     if(key==='edit'&&(!own(id)||!allowed(id)||s?.ids.includes(id)))return
     editorId=key==='create'?'new':key==='edit'?id:''
     return refresh('#memCreate textarea')
   }
   if(['csv','template','anki'].includes(key))return exportFile(key)
   if(key==='import'&&preview){
     m.cards.push(...preview.additions)
     preview=null;filter={scope:'',group:'own',amount:'5'};offset=0
     return refresh('#memRows summary')
   }
   if(!s||!available(s))return
   const card=cardById(current(s))
   if(key==='voice'){
     const words=[card.front]
     if(s.revealed)words.push('Resposta.',card.back,card.explanation)
     return reader.play(el,words.join(' '),getState().profile.rate||1)
   }
   if(key==='reveal'){
     s.revealed=true
     return refresh('#memBack h2')
   }
   if(key==='defer'&&s.pos<s.ids.length-1){
     s.ids.push(...s.ids.splice(s.pos,1))
     s.revealed=false;s.answer=''
     return refresh('#memFace')
   }
   if(key==='rate'){
     if(!rateCard(m,s.id,card.id,Number(id),card.revision,Date.now(),new Date().getTimezoneOffset()))return
     if(!m.session){save();go('flashcards')}
     else refresh('#memFace')
   }
 }
 function bind(root){
   container=root.querySelector('[data-memory]')
   if(!container||blocked())return
   const node=container
   const filterForm=node.querySelector('#memFilter')
   if(filterForm)previewSelection()
   if(focusTarget){
     const target=node.querySelector(focusTarget)
     queueMicrotask(()=>{if(target?.isConnected)target.focus()})
   }
   focusTarget=''
   node.addEventListener('click',e=>{
     const el=e.target.closest('[data-mem]')
     if(!el||el.type==='submit'||el.disabled||container!==node||blocked())return
     e.stopPropagation()
     const [key,id='']=el.dataset.mem.split(':')
     try{act(key,id,el)}
     catch(err){notify(err.message)}
   })
   node.addEventListener('submit',e=>{
     e.preventDefault();e.stopPropagation()
     if(container!==node||blocked())return
     try{
       if(e.target===filterForm)start(previewSelection())
       else if(e.target.id==='memCreate')savePersonal(e.target)
     }catch(err){notify(err.message)}
   })
   node.addEventListener('input',e=>{
     if(container!==node||blocked())return
     const el=e.target
     if(el.form===filterForm&&filterForm){
       filter[el.name]=el.value;offset=0;previewSelection();return
     }
     const s=read().session
     if(!s)return
     if(el.id==='memAnswer'){s.answer=el.value;save()}
     if(el.id==='memNote'){write().notes[current(s)]=el.value;save()}
   })
   node.addEventListener('change',e=>{
     if(container!==node||blocked())return
     if(e.target.id==='memFile')filePreview(e.target.files[0])
     if(e.target.form===filterForm&&filterForm&&e.target.name==='group'){
       refresh('[name="group"]')
     }
   })
 }
 return {page,bind,counts,validate}
}
