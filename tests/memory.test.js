import test from 'node:test'
import assert from 'node:assert/strict'
import {catalog} from '../src/catalog.js'
import {depthData,depthItems} from '../src/depthData.js'
import {courseData} from '../src/courseData.js'
import {fresh,passed} from '../src/engine.js'
import {serializeProgress} from '../src/progress.js'
import {memoryDeck,nextReview,rateCard,undoRating,validateMemory,previewCards,cardText,filterCards,memoryUI} from '../src/memory.js'

const deck=memoryDeck(depthData)
const listing=[...deck.values()]
const key='FC.D08.M07.T01.A',other='FC.D08.M07.T01.B'
const base=Date.UTC(2026,11,29,12)
const oneDay=86400000
const cid='P.personal001'
const custom={id:cid,revision:1,topic:'D08.M07.T01',front:'10% de 500?',back:'50',explanation:'500 ÷ 10',tags:'cálculo',source:'pessoal'}
const memory=()=>({
 version:1,events:[],cards:[],favorites:[],suspended:[],trash:[],notes:{},undo:null,
 session:{id:'session01',ids:[key,other],pos:0,revealed:false,answer:''}
})
const choose=(m,rating=2,card=key,at=base)=>rateCard(m,'session01',card,rating,1,at,180)
const escaped=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const ui=(state,canRead=()=>true)=>memoryUI({catalog,depthData,getState:()=>state,canRead,esc:escaped,
 title:(h,p)=>h+' '+p,back:(k,v)=>v,link:(k,v)=>v,icon:()=>''})

test('O acervo cobre todos os registros e o lote autoral percorre os dez eixos sem extrair questões reservadas',()=>{
 const prompts=new Set([...depthItems.map(q=>q.prompt),...Object.values(courseData).map(d=>d.transfer[0])])
 const examples=listing.filter(c=>c.kind==='Exemplo'),added=listing.filter(c=>c.kind!=='Exemplo')
 assert.equal(examples.length,catalog.topicCount)
 assert.equal(added.length,24)
 assert.equal(new Set(listing.map(c=>c.front)).size,deck.size)
 assert.equal(new Set(added.map(c=>catalog.disciplines.find(d=>d.id===c.topic.slice(0,3)).axis)).size,10)
 assert.deepEqual([...new Set(added.map(c=>c.level))].sort(),[1,2,3,4,5,6,7])
 for(const c of listing){
   assert.ok(depthData[c.topic]&&c.front&&c.back&&c.explanation&&c.source,c.id)
   assert.equal(c.objective,c.topic+'.O1')
   assert.equal(c.review,'pending_independent_review')
   assert.ok(!prompts.has(c.front),c.id)
 }
})
test('Quatro avaliações, nova tentativa, atraso, reaprendizagem e teto sem ganhos antecipados',()=>{
 const evaluate=(p,r,d)=>nextReview(p,r,base+d*oneDay,180)
 const first=[0,1,2,3].map(i=>evaluate(null,i,0))
 assert.deepEqual(first.map(x=>x.due-x.day),[1,1,1,3])
 assert.deepEqual(first.map(x=>x.stage),[-1,0,0,1])
 assert.deepEqual(first.map(x=>x.phase),['learning','learning','review','review'])
 const due=first[3].due
 assert.equal(evaluate(first[3],3,0).due,due)
 assert.equal(evaluate(first[3],3,2).due,due)
 const later=evaluate(first[3],2,40)
 assert.equal(later.due-later.day,7)
 const reset=evaluate(later,0,41)
 assert.equal(reset.phase,'relearning')
 assert.equal(evaluate(reset,2,42).stage,0)
 let last=first[3]
 for(let i=1;i<=10;i++)last=evaluate(last,3,i*120)
 assert.equal(last.due-last.day,112)
 assert.equal(evaluate(last,1,1320).due-last.day,121)
 assert.throws(()=>nextReview(last,4,base,180))
})
test('O fuso observado é reproduzível. Mudança de horário, passagem da meia-noite e retrocesso são distintos',()=>{
 const at=Date.UTC(2026,11,30,2,45)
 const prior=nextReview(null,2,at,180)
 const changed=nextReview(prior,2,at+30*60000,180)
 assert.equal(changed.day,prior.day+1)
 assert.equal(nextReview(prior,2,at,120).day,prior.day+1)
 assert.deepEqual(nextReview(null,2,at,180),prior)
 const back=nextReview(changed,3,at-3*oneDay,300)
 assert.equal(back.day,changed.day)
 assert.equal(back.due,changed.due)
 assert.throws(()=>nextReview(prior,2,at,1500))
 assert.throws(()=>nextReview(prior,2,NaN,180))
})
test('Revelar não concede nota. Avaliar duas vezes é idempotente e desfazer restaura resposta e posição',()=>{
 const state=fresh(),m=state.memory=memory()
 assert.equal(choose(m),false)
 m.session.revealed=true
 m.session.answer='Conferi a base.'
 const initial=structuredClone(m)
 assert.equal(choose(m),true)
 assert.equal(choose(m),false)
 assert.equal(choose(m,1,other),false)
 assert.equal(m.events.length,1)
 assert.equal(m.session.pos,1)
 assert.equal(m.session.revealed,false)
 validateMemory(m,deck)
 assert.equal(undoRating(m),true)
 assert.deepEqual(m,initial)
 assert.equal(undoRating(m),false)
 choose(m,3)
 m.session.revealed=true
 choose(m,2,other)
 assert.equal(m.session,null)
 assert.equal(m.events.length,2)
 validateMemory(m,deck)
 assert.equal(undoRating(m),true)
 assert.equal(m.session.pos,1)
 assert.equal(m.events.length,1)
 assert.equal(passed(state,'D08.M07'),false)
 assert.deepEqual(state.history,[])
})
test('Backup legado, retomada e revisão de cartão pessoal sem reinterpretar eventos antigos',()=>{
 validateMemory(undefined,deck)
 const m=memory(),state={...fresh(),memory:m}
 m.cards.push({...custom})
 m.session.ids=[cid,other]
 m.session.revealed=true
 choose(m,2,cid)
 m.cards[0].revision++
 m.cards[0].front='Quanto equivale a dez por cento de quinhentos?'
 m.session.answer='Teste'
 const restored=JSON.parse(serializeProgress(state,{})).memory
 validateMemory(restored,deck)
 assert.deepEqual(m,restored)
 assert.equal(restored.events[0].revision,1)
 assert.equal(restored.cards[0].revision,2)
 for(const mutate of [
   m=>m.version=2,m=>m.session.ids.push('estranho'),m=>m.session.ids[1]=cid,
   m=>m.events[0].due++,m=>m.events[0].scheduler=2,m=>m.events[0].at=-1,m=>m.events.push(m.events[0]),
   m=>m.notes.constructor='ruído',m=>m.favorites.push('ausente'),m=>m.suspended.push(other),
   m=>m.cards[0].level='<b>texto</b>',m=>m.cards[0].revision=0,m=>m.cards[0].topic='D90.M01.T01',
   m=>m.undo.pos=2,m=>m.undo.revealed=false,m=>m.trash.push(key),m=>m.cards.push(m.cards[0])
 ]){
   const corrupted=structuredClone(m)
   mutate(corrupted)
   assert.throws(()=>validateMemory(corrupted,deck),Error,String(mutate))
 }
})
test('CSV UTF-8 com aspas, separador, nova linha e fórmula permanece texto. Conflitos preservam o original',()=>{
 const special={...custom,front:'  =1+2;"teste"\nfrente',back:'+3',explanation:'@nova',tags:"'tag",source:'-1'}
 const csv=cardText([special])
 assert.match(csv,/"'  =1\+2;/)
 assert.ok(csv.includes('"\'@nova"'))
 assert.ok(csv.includes('"\'-1"'))
 assert.deepEqual(previewCards(csv,[],deck).additions,[special])
 const duplicate=previewCards(cardText([special,{...custom,id:'P.other00001'}]),[custom],deck)
 assert.deepEqual(duplicate,{additions:[],duplicates:2})
 assert.equal(custom.front,'10% de 500?')
 const tab=cardText([special],'anki')
 assert.equal(tab.split('\t').length,3)
 assert.ok(!tab.includes('\n'))
 const header='id,frente,verso,explicacao,tags,fonte\n'
 const raw=header+',hora,unidade,,,'
 assert.equal(previewCards(raw,[],deck,()=> 'sample-1234').additions[0].id,'P.sample-1234')
 for(const content of [header+'x,foo',header+'FC.id,foo,bar,,,',header+',ab,c,"x,,',header+',,a,,,',header+',def,"a"a,,,',raw+'\u0000',csv.replace(custom.topic,'X')]){
   assert.throws(()=>previewCards(content,[],deck,()=> 'sample-1234'))
 }
})
test('Filtros combináveis por edital e matéria, revisão, desconhecidos, favoritos, suspensos, lixeira e busca sem acento',()=>{
 const active=listing.map(card=>({card,phase:'new',liked:false,due:false,deleted:false}))
 const focused=filterCards(active,{group:'focus'},['D08.M07.T01.O1'])
 assert.deepEqual(focused.map(r=>r.card.id),[key,other])
 assert.deepEqual(filterCards(active,{group:'focus'},null),[])
 const rows=filterCards(active,{group:'errors',level:'3',subject:'D08'},[],['D08.M07'])
 assert.equal(rows.length,1)
 assert.equal(rows[0].card.id,other)
 const edited=[
   {card:custom,phase:'suspended',liked:true,due:false,deleted:false},
   {card:{...custom,id:'P.trashed00'},phase:'new',liked:false,due:false,deleted:true},
   {card:deck.get(key),phase:'review',liked:false,due:true,deleted:false,last:{due:23}}]
 assert.equal(filterCards(edited,{group:'favorites',query:'calculo'})[0].card.id,cid)
 assert.equal(filterCards(edited,{group:'trash'}).length,1)
 assert.deepEqual(filterCards(edited,{group:'today'}).map(r=>r.card.id),[key])
 assert.equal(filterCards(edited,{group:'suspended'}).length,1)
 assert.equal(filterCards(edited,{group:'all'}).length,2)
})
test('A frente não inclui a resposta no DOM. Acesso limitado, prova aberta e texto pessoal escapado',()=>{
 const m=memory(),state={...fresh(),memory:m}
 const api=ui(state)
 assert.equal(api.counts().total,618)
 assert.equal(ui(state,()=>false).counts().total,0)
 assert.ok(!ui(state,()=>false).page('D08.M07.T01').includes('memFilter'))
 assert.ok(!api.page('sessao').includes(deck.get(key).back))
 assert.ok(!api.page('sessao').includes('id="memBack"'))
 m.session.revealed=true
 assert.ok(api.page('sessao').includes(deck.get(key).back))
 m.cards.push({...custom,back:'<img src=x onerror=alert(1)>'})
 m.session.ids=[cid]
 const page=api.page('sessao')
 assert.ok(!page.includes('<img')&&page.includes('&lt;img'))
 state.sessions.exam={module:'D08.M07'}
 assert.ok(!api.page('sessao').includes('id="memBack"'))
 assert.match(api.page('sessao'),/Retomar prova/)
})
