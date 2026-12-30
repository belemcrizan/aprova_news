import test from 'node:test'
import assert from 'node:assert/strict'
import {catalog} from '../src/catalog.js'
import {fresh,plans} from '../src/engine.js'
import {additionalCorpus} from '../src/additional.js'
import {focusModel,coverageOf,mappingLabels,safeReference} from '../src/focus.js'

const official=new Set(['conhecimento.fgv.br','sistemas.institutoverbena.ufg.br','servicos.nc.ufpr.br','progepe.ufpr.br','comperve.ufrn.br'])
const topics=new Set(catalog.modules.flatMap(m=>m.topics.map(t=>t.id)))
const model=focusModel(catalog,additionalCorpus,plans)

test('Seis recortes identificam instituição, banca, versão, documentos e limites de uso',()=>{
 const ids=new Set()
 const unique=id=>{assert.ok(id&&!ids.has(id),id);ids.add(id)}
 assert.equal(additionalCorpus.length,6)
 assert.equal(new Set(additionalCorpus.map(c=>c.board)).size,4)
 for(const c of additionalCorpus){
  unique(c.id)
  assert.equal(c.review,'pending')
  assert.ok(c.institution&&c.scope&&c.role&&c.note)
  assert.ok(catalog.boards[Number(c.board.slice(1))-1])
  assert.ok(Object.hasOwn(plans,c.school))
  assert.ok(Date.parse(c.examDate)<=Date.parse(c.verifiedAt))
  assert.ok(safeReference(c.url)&&official.has(new URL(c.url).hostname))
  for(const type of ['edital','prova','gabarito'])assert.ok(c.documents.some(d=>d.type===type),c.id+' '+type)
  for(const d of c.documents){
   unique(d.id)
   assert.ok(d.title&&d.locator&&d.rights)
   assert.equal(d.hash,null)
   assert.equal(d.verifiedAt,c.verifiedAt)
   assert.ok(!d.published||Date.parse(d.published)<=Date.parse(d.verifiedAt))
   assert.ok(safeReference(d.url)&&official.has(new URL(d.url).hostname))
  }
  for(const r of c.requirements){
   unique(r.id)
   assert.ok(r.title&&r.locator&&r.note)
   assert.ok(c.documents.some(d=>d.id===r.documentId))
   assert.ok(Object.hasOwn(mappingLabels,r.status))
   assert.ok(r.topics.every(t=>topics.has(t)))
   assert.equal(r.topics.length>0,r.status==='partial')
  }
 }
})

test('Blocos somam a objetiva do turno e anulações correspondem a um único caderno',()=>{
 const expected={
  TJDFT22:[60,240,5,[]],RFB22:[70,270,5,[61]],SEFMG22:[80,270,5,[15,42,51,58,77,80]],
  PEROLANDIA24:[30,270,4,[]],UFPR23:[40,180,5,[25,32]],UFERSA24:[50,240,4,[]]
 }
 for(const c of additionalCorpus){
  const b=c.blueprint
  assert.deepEqual([b.total,b.minutes,b.choices,b.annulled],expected[c.id],c.id)
  assert.equal(b.blocks.reduce((sum,s)=>sum+Number.parseInt(s.split(' · ')[1],10),0),b.total)
  assert.ok(b.booklet&&b.scoring)
 }
 const publicCopy=additionalCorpus.find(c=>c.id==='UFERSA24')
 assert.match(publicCopy.note,/consulta pessoal/)
 assert.match(publicCopy.note,/anulação.+alteração/)
 assert.match(publicCopy.blueprint.scoring,/Não há confirmação/)
 assert.match(additionalCorpus.find(c=>c.id==='UFPR23').note,/redirecionou/)
})

test('Editar o foco preserva vínculos do programa e mantém lacunas fora da contagem de domínio',()=>{
 for(const c of additionalCorpus){
  const f={id:'edital-'+c.id,sourceId:c.id,revision:1,name:c.title,changed:1,agency:c.institution,role:c.role,board:c.board,version:String(c.version),
   region:c.scope,cutoff:'',changes:'',url:c.url,date:'',school:c.school,preset:'balanced',minutes:30,days:[0],text:'',digest:'',selected:[],priority:[]}
  const state={...fresh(),focuses:[f],activeFocus:f.id}
  model.validate(state)
  const detail=model.detail(f)
  assert.deepEqual(detail.selected,c.topics)
  assert.ok(detail.selected.length>0)
  const report=coverageOf(detail,new Set(),[])
  assert.equal(report.proven.length,0)
  assert.equal(report.mapped,0)
  assert.ok(report.counts.partial>0&&report.counts.partial<report.inScope)
 }
})
