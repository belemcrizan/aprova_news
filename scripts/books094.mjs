import {modules} from './registry.mjs'
import {writingLessons} from '../src/writing.js'
import {lessons091} from '../src/learn091.js'
import {lessonPart,lessonGoal} from '../src/sectionNames.js'
import {corpus} from '../src/corpus.js'
import {additionalCorpus} from '../src/additional.js'
import {extraLinks} from '../src/extraLinks.js'
import {booksA094} from '../src/booksA094.js'
import {booksB094} from '../src/booksB094.js'
import {booksC094} from '../src/booksC094.js'
import {booksExtra094} from '../src/booksExtra094.js'
import {catalog} from '../src/catalog.js'
export const books=[booksA094,booksB094,booksC094,booksExtra094]
export const articles=Object.assign({},...books)
export const lessons={...modules,...writingLessons}
export const byId=Object.fromEntries(catalog.modules.map(m=>[m.id,m]))
export const documents=[...corpus,...additionalCorpus.map(c=>({...c,mockRequirements:extraLinks[c.id]}))]
export function lessonView(id){
 const original=lessons091(id,lessons[id])
 if(id==='D37.M05')return original
 const sections=original.sections.map((x,i)=>lessonPart(id,x,i))
 if(sections[0]===original.sections[0])return original
 return {...original,objective:lessonGoal(id,original.objective),sections}
}
