// Um único registro para navegador, inventário e testes. As nove aulas
// iniciais têm bancos próprios. As duas reservas da versão anterior conservam
// seus códigos. Nunca substitua a questão de uma tentativa já iniciada.
export function attachReserves(content,{courseData,evidenceData,evidenceForm,formModules,passageForm,
 languageModules,languageForm,calculationModules,calculationForm,placeForm}){
 const registry=new Map()
 function add(id,assemble){
   if(!Object.hasOwn(content,id)||registry.has(id)||typeof assemble!=='function')throw Error('Registro de prova inválido para '+id)
   registry.set(id,assemble)
 }
 for(const id of formModules)add(id,passageForm)
 for(const id of languageModules)add(id,languageForm)
 for(const id of calculationModules)add(id,calculationForm)
 add('D08.M01',(id,history,plan)=>placeForm(id,history,plan,content[id]))
 for(const id of Object.keys(evidenceData)){
   add(id,(module,history,plan)=>evidenceForm(module,courseData[module],evidenceData[module],history,plan))
 }
 for(const id of Object.keys(content)){
   if(!registry.has(id))throw Error('Falta o banco de passagem para '+id)
   content[id]={...content[id],passageForm:registry.get(id)}
 }
 return [...registry.keys()].sort()
}
