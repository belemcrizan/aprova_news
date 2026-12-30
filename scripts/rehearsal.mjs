// Ensaio sintético em memória. Não abre dados de estudantes nem grava backups.
import assert from 'node:assert/strict'
import {portuguese} from '../src/portuguese.js'
import {math} from '../src/math.js'
import {reading} from '../src/reading.js'
import {courseData} from '../src/courseData.js'
import {materialize} from '../src/expansion.js'
import {passageForm,formModules} from '../src/forms.js'
import {fresh,mastery,createSession,submit,replaySession,assess} from '../src/engine.js'
import {serializeProgress,restoreItems} from '../src/progress.js'

const modules={...portuguese,...math,...reading,...materialize(courseData)}
for(const id of formModules)modules[id].passageForm=passageForm
const s=fresh()
s.studyMode='free'
s.profile.school='Superior'
let seed=0
for(const id of Object.keys(modules)){
 const t=s.sessions.exam=createSession(s,modules,id,'exam',1,'',++seed)
 for(const q of t.items)t.answers[q.id]=q.answer
 submit(s,t,modules)
 assert.ok(assess(t).pass,id)
}
const count=Object.keys(modules).length
assert.equal(mastery(s).size,count)
const now=performance.now()
const raw=serializeProgress(s,modules)
const serialized=performance.now()
const copy=JSON.parse(raw),restored={...copy,history:[]}
for(const t of copy.history){
 const original=replaySession(restored,modules,t)
 restoreItems(t,original,modules)
 assert.deepEqual(t.items,original.items.map((q,i)=>({...q,id:t.id+'-'+i})))
 assert.ok(assess(t).pass,t.module)
 restored.history.push(t)
}
assert.deepEqual(mastery(restored),mastery(s))
console.log(JSON.stringify({attempts:count,items:s.history.reduce((n,t)=>n+t.items.length,0),
 bytes:Buffer.byteLength(raw),codeUnits:raw.length,serializeMs:Math.round(serialized-now),
 parseReplayCompareMs:Math.round(performance.now()-serialized)}))
