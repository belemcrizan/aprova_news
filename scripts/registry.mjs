import {attachReserves} from '../src/reserves.js'
import {languageModules,languageForm} from '../src/languageForms.js'
import {placeForm} from '../src/placeForms.js'
import {calculationModules,calculationForm} from '../src/calculationForms.js'
import {evidenceForm} from '../src/evidence.js'
import {evidenceData} from '../src/evidenceData.js'
import {formModules,passageForm} from '../src/forms.js'
import {portuguese} from '../src/portuguese.js'
import {reading} from '../src/reading.js'
import {math} from '../src/math.js'
import {courseData} from '../src/courseData.js'
import {materialize} from '../src/expansion.js'

export const modules={...portuguese,...math,...reading,...materialize(courseData)}
export const objectiveIds=attachReserves(modules,{courseData,evidenceData,evidenceForm,formModules,passageForm,
 languageModules,languageForm,calculationModules,calculationForm,placeForm})
export const reserveSize=[8,8,10,6,4,4,2]
export function formsOf(id,plan=reserveSize){
 const assemble=modules[id].passageForm
 const a=assemble(id,[],plan)
 const b=assemble(id,[{module:id,mode:'exam',formCode:a.code}],plan)
 return [a,b]
}
