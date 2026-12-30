// Execute com node --test tests/engine.test.js a partir da raiz de aprova.
import test from 'node:test'
import assert from 'node:assert/strict'
import {catalog} from '../src/catalog.js'
import {writing,writingLessons,review} from '../src/writing.js'
import {reading} from '../src/reading.js'
import {math} from '../src/math.js'
import {portuguese} from '../src/portuguese.js'
import {
  fresh, levels, formats, plans, previous, passed, unlocked, makeItem, createSession,
  submit, score, assess, attempts, day, plusDays, intervals, reviewPlan
} from '../src/engine.js'

const lessons={...portuguese,...math,...reading}
const first='D01.M01',second='D01.M02',third='D01.M03'
const quantity={ '5 alternativas':5, '4 alternativas':4, 'Certo ou errado':2 }
const total=xs=>xs.reduce((a,b)=>a+b,0)
const distinct=(xs,n=xs.length)=>assert.equal(new Set(xs).size,n)
const ready=(school='Médio',format='5 alternativas')=>{
  const state=fresh()
  Object.assign(state.profile,{school,format})
  state.studied[first]=Date.now()
  return state
}
function start(state,id=first,seed=37,mode='exam',level=1){
  const session=createSession(state,lessons,id,mode,level,'',seed)
  state.sessions[mode]=session
  return session
}
function respond(s,n=s.items.length,blank=0) {
  s.answers={}
  s.items.forEach((q,i)=>{
    if(i<s.items.length-blank) s.answers[q.id]=i<n?q.answer:(q.answer+1)%q.options.length
  })
}
function assertQuestion(q,expected){
  assert.equal(q.options.length,expected)
  assert.equal(q.errors.length,expected)
  distinct(q.options.map(x=>x.trim()))
  assert.ok(Number.isInteger(q.answer)&&q.answer>=0&&q.answer<expected)
  for(const text of [q.skill,q.prompt,q.explanation,q.hint,...q.options]) {
    assert.equal(typeof text,'string')
    assert.ok(text.trim())
    assert.doesNotMatch(text,/\b(?:undefined|NaN|Infinity)\b/)
  }
  q.errors.forEach((e,i)=>{
    assert.equal(typeof e,'string')
    assert.equal(e.trim().length===0,i===q.answer)
  })
}

test('O catálogo preserva os dez eixos, as 60 disciplinas e todos os vínculos de módulos e tópicos',()=>{
  const {axes,disciplines,modules,topicCount}=catalog
  const topics=modules.flatMap(m=>m.topics)
  for(const [rows,n] of [[axes,10],[disciplines,60],[modules,364],[topics,594]]){
    assert.equal(rows.length,n)
    distinct(rows.map(x=>x.id))
    for(const r of rows) assert.ok(r.title.trim())
  }
  assert.equal(topicCount,topics.length)
  for(const d of disciplines){
    assert.match(d.id,/^D\d{2}$/)
    assert.ok(axes.some(a=>a.id===d.axis))
    assert.ok(modules.some(m=>m.discipline===d.id))
  }
  for(const m of modules){
    assert.ok(disciplines.some(d=>d.id===m.discipline))
    assert.ok(m.id.startsWith(m.discipline+'.M'))
    assert.ok(m.topics.length>0)
    for(const t of m.topics) assert.ok(t.id.startsWith(m.id+'.T'))
  }
  assert.ok(catalog.boards.some(b=>b.name==='Cebraspe'))
  assert.ok(catalog.sources.length>0)
  for(const [id,lesson] of Object.entries({...lessons,...writingLessons})){
    assert.ok(modules.some(m=>m.id===id),id)
    assert.ok(lesson.objective.trim(),id)
    assert.ok(lesson.sections.length>=2,id)
    for (const s of lesson.sections) for (const k of ['title','body','example','solution']) assert.ok(s[k].trim(),id+' '+k)
  }
})

test('O perfil controla a distribuição de níveis e a modalidade de prova',()=>{
  assert.equal(levels.length,7)
  distinct(levels)
  assert.deepEqual(plans,{
    'Fundamental incompleto':[8,8,4],'Fundamental completo':[8,8,4],
    'Médio':[5,7,10,6,2],'Técnico':[5,7,10,6,2],'Superior':[5,5,5,5,4,4,2]
  })
  assert.deepEqual([...formats].sort(),Object.keys(quantity).sort())
})

for(const [id,m] of Object.entries(lessons)){
  test(id+' gera dez questões distintas em cada um dos sete níveis, com sementes reproduzíveis',()=>{
    for(let l=1;l<=7;l++){
      for(let seed=1;seed<=24;seed++){
        const prompts=new Set()
        for(let i=0;i<10;i++){
          const q=m.make(l,i,seed)
          assertQuestion(q,5)
          assert.ok(!prompts.has(q.prompt),[id,l,i,seed,q.prompt].join(' / '))
          prompts.add(q.prompt)
          if(i===0)assert.deepEqual(m.make(l,i,seed),q)
        }
      }
    }
  })
}

test('A criação de alternativas rejeita duplicatas, índice inválido e distrator sem correção',()=>{
  const q=lessons[first].make(2,1,1)
  const duplicates=q.options.slice()
  duplicates[1]=' '+duplicates[0]+' '
  for(const edit of [{answer:5},{options:duplicates},{errors:q.errors.map(()=> '')},{explanation:''}]){
    assert.throws(()=>makeItem({...q,...edit},formats[0],28))
  }
})

for(const school of Object.keys(plans))for(const format of formats){
  test(school+' · '+format+' · duas formas seguidas sem reutilização de enunciado em todos os módulos objetivos',()=>{
    const state=ready(school,format)
    for(const id of Object.keys(lessons).sort()){
      state.studied[id]=Date.now()
      let previousPrompts=new Set()
      for(const seed of [241,242]){
        const s=start(state,id,seed)
        assert.deepEqual(s.items.reduce((counts,q)=>{
          counts[q.level-1]=(counts[q.level-1]||0)+1
          return counts
        },[]),plans[school])
        assert.equal(s.items.length,total(plans[school]))
        distinct(s.items.map(q=>q.id))
        distinct(s.items.map(q=>q.prompt))
        for(const q of s.items) {
          assert.equal(q.module,id)
          assert.ok(!previousPrompts.has(q.prompt),id+' / '+q.prompt)
          assertQuestion(q,quantity[format])
          const original=lessons[id].make(q.level,q.index,q.seed)
          assert.equal(q.prompt,original.prompt)
          assert.equal(q.right,original.options[original.answer])
          if(format==='Certo ou errado'){
            assert.deepEqual(q.options,['Certo','Errado'])
            assert.ok(original.options.includes(q.proposal))
            assert.equal(q.options[q.answer],q.proposal===q.right?'Certo':'Errado')
          }else{
            assert.equal(q.options[q.answer],q.right)
            q.options.forEach((text,j)=>{
              const idx=original.options.indexOf(text)
              assert.ok(idx>=0)
              assert.equal(q.errors[j],original.errors[idx])
            })
          }
        }
        previousPrompts=new Set(s.items.map(q=>q.prompt))
        respond(s,seed===241?0:s.items.length)
        submit(state,s,lessons)
        assert.equal(passed(state,id),seed===242)
      }
    }
  })
}

test('Somente o envio de uma prova aprovada satisfaz a recomendação do dependente e o segundo envio é idempotente',()=>{
  const state=fresh()
  assert.equal(previous(first),null)
  assert.equal(previous(second),first)
  assert.throws(()=>previous('D01.M00'))
  assert.equal(unlocked(state,'D99.M01',lessons),false)
  assert.equal(start(state).module,first)
  state.studied[first]=1
  state.studied[second]=1
  assert.equal(start(state,second).module,second)
  assert(!passed(state,first))
  const practice=start(state,first,4,'practice',4)
  assert.ok(practice.items.every(q=>q.level===4))
  respond(practice)
  assert.throws(()=>assess(practice))
  submit(state,practice,lessons)
  assert.equal(unlocked(state,second,lessons),false)
  const exam=start(state)
  respond(exam)
  assert.equal(unlocked(state,second,lessons),false)
  submit(state,exam,lessons)
  submit(state,structuredClone(exam),lessons)
  assert.equal(state.history.length,2)
  assert.equal(state.sessions.exam,undefined)
  assert.equal(unlocked(state,second,lessons),true)
  assert.equal(unlocked(state,third,lessons),false)
  const next=start(state,second,82)
  respond(next)
  submit(state,next,lessons)
  assert.equal(unlocked(state,third,lessons),true)
  const again=start(state,first,90)
  respond(again,0)
  submit(state,again,lessons)
  assert.equal(unlocked(state,third,lessons),true)
})

for(const [school,n,cut] of [['Fundamental completo',20,16],['Superior',30,24]]){
  test('Corte exato de '+cut+'/'+n+' com brancos no denominador e avanço apenas após a nova tentativa',()=>{
    const state=ready(school)
    const a=start(state,first,55)
    respond(a,cut-1,2)
    const before=assess(a)
    assert.deepEqual([before.n,before.ok,before.blank,before.wrong,before.pass],[n,cut-1,2,n-cut-1,false])
    submit(state,a,lessons)
    assert.equal(unlocked(state,second,lessons),false)
    const b=start(state,first,56)
    respond(b,cut,n-cut)
    const after=assess(b)
    assert.deepEqual([after.n,after.ok,after.blank,after.wrong,after.pass],[n,cut,n-cut,0,true])
    submit(state,b,lessons)
    assert.equal(unlocked(state,second,lessons),true)
    assert.equal(state.history[0].seed,55)
    assert.equal(state.history[1].seed,56)
  })
}

test('Questão anulada sai do denominador e do numerador, e uma prova com menos de 15 válidas não reprova',()=>{
  const state=ready('Fundamental completo')
  const s=start(state)
  respond(s,16)
  s.items[0].void=true
  assert.deepEqual([assess(s).n,assess(s).ok,assess(s).pass],[19,15,false])
  s.items[19].void=true
  assert.deepEqual([assess(s).n,assess(s).ok,assess(s).pass],[18,15,true])
  for(const q of s.items.slice(1,4))q.void=true
  assert.equal(assess(s).n,15)
  s.items[4].void=true
  assert.equal(score(s.items,s.answers).enough,false)
  assert.throws(()=>submit(state,s,lessons))
  assert.equal(state.history.length,0)
  assert.equal(s.finished,null)
  assert.ok(state.sessions.exam)
})

test('Uma competência crítica exige cinco evidências válidas e pelo menos quatro acertos em cinco',()=>{
  const state=ready('Fundamental completo')
  const s=start(state)
  s.critical=['leitura']
  s.items.forEach((q,j)=>q.skill=j<5?'leitura':'cálculo')
  respond(s)
  const miss=q=>s.answers[q.id]=(q.answer+1)%q.options.length
  miss(s.items[0])
  miss(s.items[1])
  assert.equal(assess(s).ok,18)
  assert.equal(assess(s).pass,false)
  s.answers[s.items[1].id]=s.items[1].answer
  assert.deepEqual(assess(s).checks,[{skill:'leitura',n:5,ok:4}])
  assert.equal(assess(s).pass,true)
  s.items[0].void=true
  assert.throws(()=>assess(s))
  assert.equal(score(s.items,s.answers,s.critical).enough,false)
})

test('A composição real da prova é verificada antes do registro',()=>{
  const state=ready()
  const s=start(state)
  for(const mutate of [
    a=>a.pop(),a=>a[0].id=a[1].id,a=>a[0].prompt=a[1].prompt,
    a=>a[0].module=second,a=>a[0].level=7,a=>a[0].answer=99
  ]){
    const broken=structuredClone(s)
    mutate(broken.items)
    assert.throws(()=>submit(state,broken,lessons))
    assert.equal(state.history.length,0)
  }
  assert.throws(()=>submit(state,{...s,id:'tentativa-divergente'},lessons))
})

test('Tentativas visíveis incluem apenas itens verificados no treino aberto e excluem anulações',()=>{
  const state=ready()
  const s=start(state,first,71,'practice')
  respond(s)
  assert.equal(attempts(state).length,0)
  const [q,voided]=s.items
  s.checked[q.id]=new Date(2026,11,25,9).getTime()
  s.hints[q.id]=1
  s.checked[voided.id]=s.checked[q.id]
  voided.void=true
  const rows=attempts(state)
  assert.equal(rows.length,1)
  assert.equal(rows[0].correct,true)
  assert.equal(rows[0].help,true)
  assert.equal(rows[0].q.id,q.id)
  assert.equal(rows[0].when,s.checked[q.id])
})

test('Revisões percorrem 1, 3, 7, 14, 30 e 60 dias e ignoram cópia da pergunta, ajuda e acertos precoces',()=>{
  assert.deepEqual(intervals,[1,3,7,14,30,60])
  const origin=new Date(2026,11,30,12,0).getTime()
  const row=(d,correct,prompt='Item '+d,help=false)=>({when:plusDays(origin,d),correct,help,q:{skill:'divisão',prompt},s:{module:first}})
  const rows=[row(0,false)]
  assert.equal(day(reviewPlan(rows)[0].due),'2026-12-31')
  for(const r of [row(0,true,'Treino'),row(1,true,'Item 0'),row(1,true,'Outro item',true)])rows.unshift(r)
  for(const [i,d] of intervals.entries()) {
    const [entry]=reviewPlan(rows)
    assert.equal(entry.idx,i)
    assert.equal(day(entry.due),day(plusDays(origin,d)))
    rows.unshift(row(d,true))
  }
  assert.equal(reviewPlan(rows).length,0)
  rows.unshift(row(61,false))
  assert.equal(day(reviewPlan(rows)[0].due),day(plusDays(origin,62)))
})

test('Revisão por habilidade distingue módulos e reinicia após um novo erro',()=>{
  const origin=new Date(2026,11,29,10).getTime()
  const row=(d,module,correct)=>({s:{module},when:plusDays(origin,d),q:{prompt:'Item '+d,skill:'contagem'},correct})
  const rows=[row(3,first,false),row(2,second,false),row(1,first,true),row(0,first,false)]
  const queue=reviewPlan(rows)
  assert.equal(queue.length,2)
  assert.equal(queue[0].s.module,second)
  assert.equal(queue[1].idx,0)
  assert.equal(day(queue[1].due),day(plusDays(origin,4)))
})

function assertRubric(task,r) {
  assert.equal(r.isEstimate,true)
  assert.ok(r.words>=0)
  assert.deepEqual(r.criteria.slice(0,4).map(c=>c.title),task.rubric.map(c=>c.title))
  assert.equal(total(r.criteria.map(c=>c.max)),100)
  assert.equal(total(r.criteria.map(c=>c.score)),r.score)
  for(const c of r.criteria){
    assert.ok(c.score>=0&&c.score<=c.max)
    assert.ok(c.feedback.trim())
  }
  assert.ok(r.message.trim()&&r.rewrite.trim())
}
test('As cinco propostas têm critérios, reescrita e barreiras para cópia, repetição e texto em branco',()=>{
  assert.equal(writing.length,5)
  distinct(writing.map(w=>w.id))
  for(const task of writing){
    assert.ok(writingLessons[task.moduleId])
    assert.ok(task.minWords>0&&task.maxWords>task.minWords)
    assert.equal(task.rubric.length,4)
    for(const text of ['',task.prompt,task.model,task.model.toUpperCase().replaceAll('  ',' '),'frase solta '.repeat(80)]){
      const r=review(task,text)
      assertRubric(task,r)
      assert.ok(r.needsReview)
      assert.ok(r.flags.length)
      assert.equal(r.score>=80&&!r.needsReview,false)
      if(!text||text===task.prompt)assert.equal(r.score,0)
    }
  }
  const unknown=review('inexistente','Uma resposta.')
  assert.equal(unknown.score,0)
  assert.equal(unknown.needsReview,true)
})
test('Uma reescrita original recebe devolutiva específica e uma inversão de responsabilidade pede revisão',()=>{
  const text='A expressão “ela” torna a ordem ambígua porque pode indicar tanto a diretoria quanto a secretaria. As duas instituições têm nomes femininos no singular. Para evitar dúvida sobre a responsável, a frase pode ser reescrita assim. A secretaria comunicou à diretoria que cabe à diretoria publicar o aviso até sexta-feira.'
  const task=writing.find(w=>w.id==='w1')
  const r=review(task.id,text)
  assertRubric(task,r)
  assert.ok(r.score>=80)
  assert.equal(r.needsReview,false)
  assert.ok(r.matches.length>=3)
  const reversed=review(task,text.replace('cabe à diretoria publicar','a secretaria deve publicar'))
  assertRubric(task,reversed)
  assert.ok(reversed.needsReview)
  assert.ok(reversed.score<80)
})

test('Certo ou errado mantém a forma reproduzível sem ditar o gabarito pela paridade da posição',()=>{
  const state=ready('Médio','Certo ou errado')
  const create=seed=>createSession(state,lessons,first,'exam',1,'',seed).items.map(q=>[q.proposal,q.answer])
  const a=create(10)
  assert.deepEqual(create(10),a)
  const answers=a.map(([,key])=>key)
  assert.ok(answers.some((key,i)=>i>0&&key===answers[i-1]),'O gabarito inteiro alterna por posição.')
  const byParity=[new Set(),new Set()]
  for(const seed of [10,11,12,13]){
    const form=create(seed)
    for(const parity of [0,1]) {
      const values=form.filter((_,i)=>i%2===parity).map(([,key])=>key)
      byParity[parity].add(values.join(''))
      assert.equal(new Set(values).size,2)
    }
  }
  for(const keys of byParity)assert.ok(keys.size>1)
})

test('Revisões atrasadas dão um único avanço por dia e mantêm o espaçamento entre as etapas',()=>{
  const origin=new Date(2026,11,10,12).getTime()
  const row=(d,correct,prompt)=>({s:{module:first},when:plusDays(origin,d),q:{prompt,skill:'vogais'},correct,help:false})
  const err=row(0,false,'Origem')
  const delayed=Array.from({length:8},(_,i)=>row(65,true,'Recuperação '+i))
  const rows=[...delayed,err]
  const [firstReview]=reviewPlan(rows)
  assert.ok(firstReview)
  assert.equal(firstReview.idx,1)
  assert.equal(day(firstReview.due),day(plusDays(origin,67)))
  rows.unshift(row(66,true,'Revisão antecipada'))
  assert.equal(reviewPlan(rows)[0].idx,1)
  rows.unshift(row(67,true,'Questão nova'))
  const [secondReview]=reviewPlan(rows)
  assert.equal(secondReview.idx,2)
  assert.equal(day(secondReview.due),day(plusDays(origin,71)))
})
