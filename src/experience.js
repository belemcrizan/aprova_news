// Os sinônimos apontam para o vocabulário da ementa. Não alteram os itens de prova.
const aliases=[
 ['regra de tres','regra de 3','regra de tres simples'],
 ['porcentagem','percentual','percentagem','por cento','percentuais','porcentagens'],
 ['juro','juros'],['fracoes','fracao'],['divisao','dividir'],
 ['multiplicar','multiplicacao'],['subtrair','subtracao'],['somar','adicao'],
 ['crase','acento grave'],['virgula','pontuacao'],['grafia','ortografia'],
 ['interpretacao de texto','compreensao textual','compreensao de texto'],
 ['redacao','discursiva','dissertacao'],['portugues','lingua portuguesa'],
 ['lgpd','lei geral de protecao de dados','protecao de dados pessoais'],
 ['constituicao federal','cf 88','cf88'],['informatica','computacao'],
 ['planilha','excel','calc'],['editor de texto','word','writer'],
 ['correio eletronico','e mail','email'],['internet','web'],
 ['raciocinio logico','rlm','logica proposicional'],
 ['ibge','instituto brasileiro de geografia e estatistica'],['prf','policia rodoviaria federal'],
 ['enem','exame nacional do ensino medio'],['sus','sistema unico de saude']
]

export function searchText(text){
 return String(text??'').normalize('NFD').replace(/\p{M}/gu,'').toLowerCase()
   .replace(/[^a-z0-9]+/g,' ').trim()
}

export function searchTerms(input){
 const term=searchText(input==='%'?'por cento':input)
 if(!term)return []
 const variants=new Set([term])
 for(const group of aliases){
   const synonym=group.find(value=>(' '+term+' ').includes(' '+value+' '))
   if(synonym)for(const other of group)variants.add(term.replace(synonym,other))
 }
 return [...variants]
}

const contains=(text,part)=>part.length<=3||part==='calc'?(' '+text+' ').includes(' '+part+' '):text.includes(part)
function matchRank(text,terms){
 if(!text)return 0
 for(const [i,part] of terms.entries()){
   if(part===text)return i?4:5
   if(contains(text,part))return i?2:3
 }
 return 0
}

// A pesquisa lê apenas o material didático e os dados públicos do edital.
// Cada documento da aula é normalizado uma vez, na primeira busca que o incluir.
export function courseIndex(catalog,readLesson,depth,documents,boards){
 const courses=catalog.disciplines.map(d=>({
   d,name:searchText([d.id,d.title].join(' ')),goal:searchText(d.goal),
   entries:catalog.modules.filter(m=>m.discipline===d.id).map(m=>{
     let lesson
     return {m,name:searchText([m.id,m.title].join(' ')),
       topics:m.topics.map(t=>({id:t.id,label:t.title,skill:depth[t.id].goal,title:searchText(t.title),
         goal:searchText([t.id+'.O1',depth[t.id].goal].join(' '))})),
       read(){
         if(!lesson){
           const {sections,glossary,objective}=readLesson(m.id)
           lesson={parts:sections.map((s,i)=>({part:i+1,label:s.title,title:searchText(s.title),body:searchText(s.body)})),
             goal:searchText(objective),glossary:glossary.map(([word])=>({label:word,title:searchText(word)}))}
         }
         return lesson
       }}
   })
 }))
 const exams=documents.map(doc=>{
   const board=boards.find(b=>b.id===doc.board)?.name||''
   const text=searchText(['edital',doc.id,doc.title,board,doc.institution,doc.year,doc.role,doc.school].join(' '))
   return {doc,board,text}
 })
 return {courses,exams}
}

function lessonHit(entry,terms){
 const lesson=entry.read()
 for(const part of lesson.parts){
   const rank=matchRank(part.title,terms)
   if(rank)return {part:part.part,label:part.label,rank,where:'Parte '+part.part}
 }
 for(const word of lesson.glossary){
   const rank=matchRank(word.title,terms)
   if(rank)return {label:word.label,rank,where:'Glossário da aula'}
 }
 if(matchRank(lesson.goal,terms))return {rank:2,label:entry.m.title,where:'Objetivo da aula'}
 if(terms[0].length>=5){
   const part=lesson.parts.find(s=>matchRank(s.body,terms))
   if(part)return {label:part.label,part:part.part,rank:1,where:'Texto da parte '+part.part}
 }
}

export function searchCourses(index,filter,progress){
 const {selected,interests,objective,started,mastered,review}=progress
 const terms=searchTerms(filter.text)
 const hits=[],courses=[]
 if(!terms.length&&filter.text?.trim())return {hits,courses,exams:[]}
 const scope=filter.scope?selected:null
 for(const {d,name,goal,entries} of index.courses){
   if(filter.axis&&filter.axis!==d.axis)continue
   if(filter.status==='saved'&&!interests.has(d.id))continue
   const subjectMatch=matchRank(name,terms)||matchRank(goal,terms)
   const modules=[]
   for(const entry of entries){
     const {m}=entry,id=m.id
     if(filter.ready&&!objective.has(id))continue
     if(filter.status==='review'&&!review.has(id))continue
     if(filter.status==='pending'&&mastered.has(id))continue
     if(filter.status==='started'&&(!started.has(id)||mastered.has(id)))continue
     const topics=scope?entry.topics.filter(t=>scope.has(t.id)):entry.topics
     if(!topics.length)continue
     if(terms.length){
       const rank=matchRank(entry.name,terms)
       let hit=rank?{rank:rank+4,label:m.title,where:'Módulo'}:null
       for(const topic of topics){
         const title=matchRank(topic.title,terms),skill=matchRank(topic.goal,terms)
         const score=Math.max(title,skill)+(title?3:skill?2:0)
         if(score&&(!hit||score>hit.rank))hit={rank:score,topic:topic.id,label:title?topic.label:topic.skill,where:title?'Assunto':'Habilidade'}
       }
       // Um trecho de outra parte do módulo pode estar fora do edital selecionado.
       if(!hit&&!scope&&!subjectMatch&&progress.restricted!==id)hit=lessonHit(entry,terms)
       if(hit)hits.push({...hit,id,discipline:d})
       else if(!subjectMatch)continue
     }
     modules.push(m)
   }
   if(modules.length)courses.push({d,modules})
 }
 hits.sort((a,b)=>b.rank-a.rank)
 const exams=terms.length&&!filter.axis&&!filter.status&&!filter.scope&&!filter.ready?
   index.exams.filter(x=>matchRank(x.text,terms)):[]
 return {hits,courses,exams}
}
