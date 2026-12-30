// Gera o inventário Markdown e CSV. Execute o catálogo antes, se a matriz tiver mudado.
import assert from 'node:assert/strict'
import {existsSync, readFileSync, writeFileSync} from 'node:fs'
import {blueprints} from '../src/blueprints.js'
import {depthData,depthItems,documentaryBank,additionalBank,reinforcementBank} from '../src/depthData.js'
import {general092} from '../src/general092.js'
import {general091} from '../src/general091.js'
import {lessons091} from '../src/learn091.js'
import {memoryDeck} from '../src/memory.js'
import {currentForms as formsOf,objectiveIds as formModules} from './registry.mjs'
import {auditForms} from '../src/forms.js'
import {corpus} from '../src/corpus.js'
import {additionalCorpus} from '../src/additional.js'
import {courseData} from '../src/courseData.js'
import {materialize} from '../src/expansion.js'
import {catalog} from '../src/catalog.js'
import {portuguese} from '../src/portuguese.js'
import {math} from '../src/math.js'
import {writing, writingLessons} from '../src/writing.js'
import {levels, formats, makeItem, plans} from '../src/engine.js'

const at = path => new URL('../' + path, import.meta.url)
const read = path => readFileSync(at(path), 'utf8')
const checkOnly = process.argv.includes('--check')
const output = at('docs/COBERTURA.md')
const sources = {portuguese, math, expanded:materialize(courseData)}
const readingUrl = at('src/reading.js')
const {axes, disciplines, modules} = catalog
const unique = rows => new Set(rows.map(row => row.id)).size === rows.length
const byModule = new Map(modules.map(m => [m.id, m]))
const topics = modules.flatMap(m => m.topics)
for (const group of [axes, disciplines, modules, topics]) assert.ok(unique(group), 'Há IDs repetidos no catálogo.')
assert.equal(topics.length, catalog.topicCount)
for (const d of disciplines) assert.ok(axes.some(a => a.id === d.axis), d.id)
for (const m of modules) {
  assert.ok(disciplines.some(d => d.id === m.discipline), m.id)
  assert.ok(m.topics.length > 0 && m.topics.every(t => t.id.startsWith(m.id+'.')), m.id)
}
// Evita classificar material de um catálogo antigo após alteração da fonte.
const curriculum = read('data/MASTER_CURRICULUM_CONCURSOS_BRASIL.md').replace(/\r/g, '').split('## 3. Perfis')[0].split('## 2. Mapa curricular granular').at(-1)
const parsed = [...curriculum.matchAll(/^(?:### Eixo |#### |##### |- \*\*)([IVX]+|D\d\d(?:\.M\d\d(?:\.T\d\d)?)?)(?:\*\*)? — (.+)$/gm)]
const indexed = new Map(parsed.map(([,id,title]) => [id,title.trim()]))
const sourceRows = [...axes,...disciplines,...modules,...topics]
assert.ok(parsed.length === sourceRows.length && sourceRows.every(x=>indexed.get(x.id)===x.title),
  'O catálogo diverge da matriz. Execute npm run catalog antes de gerar a cobertura.')

// Importar cada módulo não basta. Confira sua inclusão no registro usado pela interface.
const app = read('src/app.js')
const registry = (key) => {
  const block = app.match(new RegExp(String.raw`\bconst\s+${key}\s*=\s*\{([^}]*)\}`))
  assert.ok(block, `O registro ${key} mudou de formato. Atualize scripts/coverage.mjs.`)
  return [...block[1].matchAll(/\.\.\.\s*([\w$]+)/g)].map(m => m[1])
}
const objectiveNames = registry('content')
if (objectiveNames.includes('reading') && existsSync(readingUrl)) {
  const {reading} = await import(readingUrl.href)
  assert.ok(reading && typeof reading === 'object', 'Falta a exportação reading em src/reading.js')
  sources.reading = reading
}

const lessonNames = registry('lessons')
assert.ok(lessonNames.includes('content') && lessonNames.includes('writingLessons'), 'Revise o registro de aulas da interface.')
const lessons = new Map()
const notes = []
function register(name, collection) {
  for (const [id,lesson] of Object.entries(collection)) {
    assert.ok(byModule.has(id), `Material sem vínculo curricular em ${name}, ${id}.`)
    assert.ok(!lessons.has(id), `Dois materiais usam o mesmo ID, ${id}.`)
    lessons.set(id, {lesson, name})
  }
}
for (const name of objectiveNames) {
  if (name==='reading' && !sources.reading) {
    notes.push('O registro de leitura consta na interface, mas o arquivo de conteúdo ainda está ausente. A importação da interface precisa ser corrigida antes da execução.')
    continue
  }
  assert.ok(Object.hasOwn(sources,name), `Inclua o registro ${name} em scripts/coverage.mjs.`)
  register(name, sources[name])
}
for (const name of Object.keys(sources)) {
  if (!objectiveNames.includes(name)) notes.push(`O arquivo src/${name}.js existe, mas o registro da interface ainda não o inclui. Suas aulas ficaram fora da contagem.`)
}
register('writing',writingLessons)
for(const task of writing) assert.ok(byModule.has(task.moduleId), `Proposta sem módulo válido, ${task.id}.`)
const hasText = text => typeof text === 'string' && text.trim().length > 0
const complete = section => hasText(section.title) && hasText(section.body)
const example = section => hasText(section.example) && hasText(section.solution)
const safe = value => String(value).replaceAll('|','\\|').replace(/[\n\r]+/g,' ')
const failures = []
const records = modules.map(m => {
  const {lesson, name}=lessons.get(m.id) || {}
  const sections = Array.isArray(lesson?.sections) ? lesson.sections.filter(complete) : []
  const examples = sections.filter(example).length
  const hasLesson = sections.length>0 && hasText(lesson.objective)
  const hasGenerator = typeof lesson?.make === 'function'
  const proposal = writing.find(w=>w.moduleId===m.id)
  const hasProposal = Boolean(hasLesson && hasText(proposal?.prompt) && proposal?.rubric?.length)
  let sampled = false, explicitTopicIds = true
  if(hasGenerator && hasLesson) {
    try {
      for (let level=1;level<=levels.length;level++) {
        for(const [index, seed] of [[0,29],[1,127]]) {
          const item=lesson.make(level,index,seed)
          makeItem(item,formats[0],seed)
          if(!m.topics.some(t=>t.id===item.topicId)) explicitTopicIds=false
        }
      }
      sampled=true
    } catch (error) {
      failures.push(`${m.id} — ${safe(error.message)}`)
    }
  }
  const kind = sampled ? 'Objetiva' : hasProposal ? 'Discursiva' :
    hasGenerator ? 'Revisar gerador' : proposal ? 'Revisar proposta' : '—'
  const status = hasLesson ? 'Aula' : lesson ? 'Incompleta' : 'Ementa'
  return { ...m, status, sections:sections.length, examples, hasLesson, sampled, hasProposal, kind, name,
    tagged: sampled && explicitTopicIds, critical: Boolean(lesson?.critical?.length)}
})
const sum = (rows, fn) => rows.reduce((s,x)=>s+Number(fn(x)),0)
const stats = rows => [
  rows.length, sum(rows,m=>m.topics.length), sum(rows,m=>m.hasLesson),
  sum(rows,m=>m.examples),sum(rows,m=>m.sampled),sum(rows,m=>m.hasProposal),sum(rows,m=>m.status==='Ementa')
]
const tally = stats(records)
const [n,nt,nl,ne,no,nw,nc] = tally
const byDiscipline = d => records.filter(m=>m.discipline===d.id)
const byAxis = a => disciplines.filter(d=>d.axis===a.id)
const objective = records.filter(m=>m.sampled)
const prose = records.filter(m=>m.hasProposal)
const countSource = rows => sum(rows,m=>m.topics.length)
const ementas = records.filter(m=>m.status==='Ementa')
const ids = rows => rows.map(r=>r.id).join(', ')
const join = values => '| '+values.map(safe).join(' | ')+' |'
const report = []
const write = (...lines) => report.push(...lines)
const start = '<!-- NOTAS-AUTOR-INICIO -->'
const end = '<!-- NOTAS-AUTOR-FIM -->'
let manual = '\n\nRegistre aqui o ID do módulo, a decisão editorial, o responsável e a próxima revisão. Este trecho é preservado a cada geração.\n\n'
const old = existsSync(output) ? readFileSync(output, 'utf8') : ''
if(old){
  assert.ok(old.split(start).length===2 && old.split(end).length===2 && old.indexOf(start)<old.indexOf(end),
    'Os marcadores das notas do autor foram alterados. Restaure-os para preservar as edições existentes.')
  manual=old.slice(old.indexOf(start)+start.length,old.indexOf(end))
}

const fileNames=Object.fromEntries(Object.entries(courseData).map(([id,row])=>[id,row.source]))
const lessonLink=m=>m.name==='expanded'?`[${fileNames[m.id]}](../content/${fileNames[m.id]})`:`[${m.name}.js](../src/${m.name}.js)`
const csvField=x=>'"'+String(x).replaceAll('"','""')+'"'
const mockBank=[...depthItems,...documentaryBank,...additionalBank,...reinforcementBank,...general091,...general092]
const lessonCases=Object.fromEntries(formModules.map(id=>[id,lessons091(id,lessons.get(id).lesson)]))
const deck=[...memoryDeck(depthData,lessonCases,true).values()]
const recortes=[...corpus,...additionalCorpus]
const reserve=levels.map((_,i)=>Math.max(...Object.values(plans).map(a=>a[i]||0)))
const formCounts=new Map(formModules.map(id=>{
 const [first,second]=formsOf(id,reserve)
 return [id,auditForms([...first.rows,...second.rows]).items]
}))
const formTotal=sum([...formCounts.values()],x=>x)
const byTopic=id=>mockBank.filter(q=>q.topicId===id)
const depthExamples=sum(Object.values(depthData),t=>t.examples.length)
const byLevel=levels.map((name,i)=>[i+1,name,mockBank.filter(q=>q.level===i+1).length])
assert.deepEqual(Object.keys(depthData),topics.map(t=>t.id))
assert.ok(topics.every(t=>byTopic(t.id).length&&depthData[t.id].examples.length===2))
const csv=[
 ['modulo','assunto','registros_curriculares','arquivo','partes','exemplos','atividade','casos_exclusivos','origem_caso','estado','revisao_independente','mapa_integral','objetivos_foco','exemplos_adicionais','itens_simulado','arquivos_aprofundamento','cartoes','posicoes_reservadas_08','cadernos_08','modos_de_estudo'],
 ...records.map(m=>[m.id,m.title,m.topics.map(t=>t.id).join(' '),fileNames[m.id]||m.name+'.js',
   m.sections,m.examples,m.kind,Number(!!courseData[m.id]?.transfer),courseData[m.id]?.caseSource||'',
   m.hasLesson?'pilot_available':'catalogued','blocked_review','pendente',
   m.topics.length,sum(m.topics,t=>depthData[t.id].examples.length),sum(m.topics,t=>byTopic(t.id).length),
   [...new Set(m.topics.map(t=>depthData[t.id].source))].join(' '),
   deck.filter(c=>c.topic===m.id||c.topic.startsWith(m.id+'.')).length,formCounts.get(m.id)||0,formCounts.has(m.id)?2:0,'guiado livre edital reverso'])
].map(row=>row.map(csvField).join(',')).join('\n')+'\n'
const csvPath=at('docs/COBERTURA.csv')
if(checkOnly)assert.ok(existsSync(csvPath)&&readFileSync(csvPath,'utf8')===csv,'Inventário CSV desatualizado.')
else writeFileSync(csvPath,csv)
const topicCsv=[
 ['registro','ementa','objetivo','foco','origem','exemplos','itens_simulado','niveis','arquivos_questoes','revisao_independente'],
 ...topics.map(t=>{
   const a=depthData[t.id],items=byTopic(t.id)
   return [t.id,t.title,t.id+'.O1',a.goal,a.source,a.examples.length,items.map(q=>q.id).join(' '),items.map(q=>'L'+q.level).join(' '),items.map(q=>q.source).join(' '),'pendente']
 })
].map(row=>row.map(csvField).join(',')).join('\n')+'\n'
const boardDoc=[
 '# Referências dos simulados por banca','',
 'Para o treino por organizadora, há uma referência de formato por perfil. Veja também os [recortes de editais e provas](EDITAIS_E_PROVAS.md). O link permite conferir a regra de apresentação. Outros certames da mesma organizadora podem variar. Os casos da plataforma são autorais. A duração, o peso por disciplina e a nota de corte do concurso real não são reproduzidos.','',
 'A pontuação local vale +1 por acerto e zero em branco. Os perfis de julgamento descontam um ponto por erro. Nos demais cada erro vale zero. A orientação de nível usa blocos individuais de dez casos elegíveis. Consulte [a metodologia](REVISAO.md).','',
 join(['ID','Perfil','Documento de referência','Formato','Pontuação por erro']),
 '| --- | --- | --- | --- | ---: |',
 ...blueprints.map(b=>join([b.id,b.name,'['+b.reference+'](<'+b.url+'>)',b.choices===2?'Certo ou errado':b.choices+' opções',b.penalty?'−1':'0'])),''
].join('\n')
for(const [name,body] of [['SUBTOPICOS.csv',topicCsv],['BANCAS.md',boardDoc]]){
 const path=at('docs/'+name)
 if(checkOnly)assert.ok(existsSync(path)&&readFileSync(path,'utf8')===body,name+' desatualizado.')
 else writeFileSync(path,body)
}
const newCount=Object.keys(courseData).length
const exclusive=Object.values(courseData).filter(row=>row.transfer).length
write('# Cobertura editorial do Aprova Concursos','',
  `A versão local reúne **${nl} módulos com aula** entre ${n} módulos do catálogo. Há ${ne} exemplos resolvidos nas aulas, ${no} módulos com atividade objetiva e ${nw} com proposta discursiva. Restam **${nc} módulos somente com ementa**.`,'',
  `Há **${Object.keys(depthData).length} aprofundamentos** com **${depthExamples} exemplos adicionais**. O total com as seções principais é **${ne+depthExamples} exemplos**. Os ${mockBank.length} itens do simulado têm enunciados próprios. Mudar a ordem ou o formato em uma das [${blueprints.length} bancas](BANCAS.md) não aumenta a contagem. Consulte [o mapa por subtópico](SUBTOPICOS.csv) e [os critérios de revisão](REVISAO.md).`,'',
  `Os ${deck.length} cartões incluem ${deck.filter(c=>!c.level).length} exemplos reaproveitados. O simulado combina ${depthItems.length} itens do aprofundamento, ${documentaryBank.length+additionalBank.length+reinforcementBank.length} questões documentais, ${general091.length} casos da 0.9.1 e ${general092.length} da 0.9.2. Veja o [inventário dos bancos ativos](../reports/coverage092.json). Os ${formTotal} itens de reserva para [passagem](PROVAS_06.md) dos ${formModules.length} módulos objetivos ficam fora do simulado. Cada módulo tem duas formas montadas conforme a escolaridade. Em 346 módulos, cada forma inclui dois casos inéditos de aplicação e interpretação. Outras tarefas ainda compartilham cinco situações por caderno. Esse volume conta perguntas montáveis, não situações independentes ou equivalência de dificuldade.`,'',
  `Há ${recortes.length} recortes de concursos com ${sum(recortes,d=>d.documents.length)} referências e ${sum(recortes,d=>d.requirements.length)} exigências catalogadas. Todos têm banco documental de treino. Os recortes representam partes dos programas e aguardam revisão externa.`,'',
  '## Distribuição editorial do simulado','',
  join(['Nível','Demanda planejada','Itens']), '| --- | --- | ---: |',
  ...byLevel.map(([i,name,n])=>join(['L'+i,name,n])),'',
  `O inventário acompanha os ${axes.length} eixos e as ${disciplines.length} disciplinas da [matriz curricular](../data/MASTER_CURRICULUM_CONCURSOS_BRASIL.md), versão ${catalog.version}. Seus ${nt} registros de subtópicos descrevem o programa. Um registro pode reunir várias habilidades. Os números abaixo indicam o que foi localizado nos arquivos do projeto. A cobertura pedagógica de cada subtópico permanece por verificar.`,'',
  `O banco clássico inclui ${newCount} aulas em estado de piloto com ${exclusive} casos de aplicação reservados à prova. O [CSV por módulo](COBERTURA.csv) indica os arquivos de autoria e os registros curriculares associados ao módulo. O [registro de execução](EXECUCAO.md) explicita as pendências. As recombinações dos casos não contam como novas questões editoriais independentes.`,'',
  '## Como usar o inventário','',
  '- **Aula** exige objetivo e pelo menos uma seção com título e explicação. A coluna de exemplos conta seções que contêm um problema e sua solução. O texto-modelo da oficina fica fora dessa contagem.',
  `- **Objetiva** indica que o gerador produziu dois itens por nível em ${levels.length} níveis e o motor aceitou a estrutura das alternativas no formato de cinco opções. As formas de passagem reservadas são contadas à parte. A amostra não certifica o gabarito ou a dificuldade.`,
  '- **Discursiva** indica uma proposta vinculada à aula, com enunciado e rubrica. A correção automática é estimativa e requer revisão de conteúdo.',
  '- **Ementa** identifica módulos sem aula no registro da interface. O traço na atividade indica ausência de atividade disponível. Os números de subtópicos vêm do catálogo, inclusive quando há somente ementa.',
  '- A disponibilidade se refere ao código-fonte local. A trilha guiada sugere uma sequência e permite estudar fora de ordem. O reverso sinaliza quando falta um par próprio. Este inventário não consulta dados de estudo, resultados individuais ou editais externos.','',
  '## Resumo por eixo','',
  join(['Eixo','Módulos','Subtópicos','Com aula','Exemplos','Objetiva','Discursiva','Só ementa']),
  '| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |')
for(const a of axes) write(join([`${a.id} — ${a.title}`,...stats(byAxis(a).flatMap(byDiscipline))]))
write(join(['**Total**',...tally]),'','## Materiais disponíveis para revisão','',
  join(['Módulo','Aula','Arquivo-fonte','Seções','Exemplos','Atividade']),
  '| --- | --- | --- | ---: | ---: | --- |')
for (const m of records.filter(m=>m.hasLesson)) write(join([m.id,m.title,lessonLink(m),m.sections,m.examples,m.kind]))
if(prose.length) {
  write('','### Oficina de escrita','')
  for(const m of prose) {
    const w=writing.find(t=>t.moduleId===m.id)
    write(`- **${m.id}** · ${w.title} · ${w.genre} · ${w.minWords} a ${w.maxWords} palavras.`)
  }
}
write('','## Pendências para o autor','')
if(failures.length || notes.length) {
  for(const message of [...notes,...failures]) write(`- **Verificar integração.** ${message}`)
}
const noActivity=records.filter(m=>m.hasLesson && !(m.sampled || m.hasProposal))
if(noActivity.length) write(`- **Concluir as atividades.** Há aulas sem atividade utilizável em ${ids(noActivity)}.`)
const missingExamples = records.filter(m=>m.hasLesson && m.sections>m.examples)
if(missingExamples.length) write(`- **Completar exemplos.** Há seções sem exemplo resolvido em ${ids(missingExamples)}.`)
const untouched=disciplines.filter(d=>byDiscipline(d).every(m=>m.status==='Ementa'))
const partial=disciplines.filter(d=>byDiscipline(d).some(m=>m.hasLesson) && byDiscipline(d).some(m=>m.status==='Ementa'))
if(nc) write(`- **Produzir aulas e atividades.** As ${nc} ementas sem aula reúnem ${countSource(ementas)} registros curriculares. Há ${untouched.length} disciplinas inteiras nessa situação. Priorize a sequência prevista no edital de interesse.`)
if(partial.length) write(`- **Dar continuidade às disciplinas iniciadas.** Próximas aulas por sequência — ${partial.map(d=>{const m=byDiscipline(d).find(x=>x.status==='Ementa');return `${m.id} — ${m.title}`}).join(' • ')}.`)
write(`- **Revisar cada objetivo.** Os ${nl} módulos com aula correspondem a ${countSource(records.filter(m=>m.hasLesson))} registros de subtópicos no catálogo. Cada registro tem um foco novo. Confira conceitos ainda agrupados e distribua-os entre objetivos adicionais com exercícios e provas independentes. Só então registre a revisão editorial.`)
const untagged=objective.filter(m=>!m.tagged)
if(untagged.length) write(`- **Vincular os itens ao currículo.** Em ${untagged.length} módulos, a amostra incluiu itens sem identificador de subtópico válido do próprio módulo. Confira o vínculo no gerador e sua preservação nas tentativas.`)
if(no) {
  const ncq = sum(objective,m=>m.critical||m.id==='D08.M01')
  write(`- **Revisar as provas.** ${ncq ? `Há critérios de competência crítica em ${ncq} dos ${no} módulos com questões objetivas.` : `Os ${no} módulos com questões objetivas ainda não identificam competências críticas no material.`} Defina quais competências exigem corte próprio e confira a quantidade de itens por competência em cada escolaridade. Audite duas formas independentes de cada prova, as justificativas e os distratores.`)
}
if(nw) write(`- **Revisar as discursivas.** Confronte as ${nw} propostas com exemplos de textos completos, incompletos e com paráfrases. Registre divergências entre a rubrica aplicada por uma pessoa e a estimativa automática.`)
write('','## Registro do autor','',start+manual+end,'',
  '## Regenerar ou conferir','',
  'Na raiz do projeto, atualize o catálogo se a matriz tiver mudado. Gere o relatório e verifique se a cópia salva acompanha os arquivos atuais.','',
  '```sh','npm run catalog','node scripts/coverage.mjs','node scripts/coverage.mjs --check','```','',
  'Edite as aulas nos arquivos-fonte. Para registrar decisões duradouras neste documento, escreva entre os dois comentários HTML da seção “Registro do autor”. O gerador substitui as demais linhas. A opção `--check` compara o inventário sem regravar o arquivo. Após mudar as aulas, execute também `npm test` e `npm run build` para testar o projeto e atualizar o HTML distribuído.','',
  '## Inventário por disciplina','')
for(const a of axes) {
  write(`### Eixo ${a.id} — ${a.title}`,'')
  for(const d of byAxis(a)) {
    const rows=byDiscipline(d), total=sum(rows,m=>m.hasLesson)
    write(`#### ${d.id} — ${d.title}`,'',
      `Módulos com aula — ${total} de ${rows.length}. Registros de subtópicos — ${countSource(rows)}.`,'',
      join(['ID','Módulo','Subtópicos','Material','Seções','Exemplos','Atividade']),
      '| --- | --- | ---: | --- | ---: | ---: | --- |')
    for(const m of rows)write(join([m.id,m.title,m.topics.length,m.status,m.sections,m.examples,m.kind]))
    write('')
  }
}
const out=report.join('\n')
if(checkOnly) assert.ok(out===old,'O inventário mudou. Execute node scripts/coverage.mjs e confira as diferenças.')
else if (old!==out) writeFileSync(output,out,'utf8')
console.log(`${n} módulos, ${nt} subtópicos, ${nl} aulas, ${ne} exemplos principais e ${depthExamples} adicionais, ${mockBank.length} questões de simulado, ${no} geradores objetivos, ${nw} propostas e ${nc} ementas sem aula.`)
if(failures.length || notes.length) console.warn([...notes, ...failures].join('\n'))
if(failures.length) process.exitCode=1
