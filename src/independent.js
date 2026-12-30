// A edição 0.8 reaproveita o seletor da edição 0.7. Não reabre A ou B
// quando a pessoa troca o perfil, o formato ou importa uma prova já concluída.
export function assessmentCase(id,code,level,entry,lesson){
 const [section,prompt,right,explanation,...pairs]=entry
 const objective=lesson.cards[section-1][0]
 const itemId=id+'.'+code+'.I08.L'+level
 const options=[right,...pairs.map(p=>p[0])]
 const operation=level===2?'Aplicar uma regra ao caso':'Interpretar o caso e justificar a escolha'
 return {itemId,module:id,code,level,section,objective,skill:objective,operation,
  objectiveId:id+'.P0'+section,bank:'exam',source:'reserva08',rights:'autoral',
  revision:1,review:'pending',family:id+'.P0'+section+'.'+(level===2?'aplicacao':'interpretacao'),
  stimulusId:itemId+'.S',prompt,options,answer:0,errors:['',...pairs.map(p=>p[1])],
  optionIds:options.map((_,i)=>itemId+'.R'+(i+1)),explanation,
  hint:'Confira a parte '+section+' da aula e identifique a condição que decide o caso.'}
}

export function registerIndependent(modules,courseData,bank,lessonPart,catalog){
 for(const [id,pair] of Object.entries(bank)){
   const group=modules[id],prior=group.currentForm
   const labels=group.sections.map((s,i)=>{
     const title=lessonPart(id,s,i).title
     return /^(?:R\$\s*)?[−+\d-]/.test(title)?catalog.modules.find(m=>m.id===id).title+' · parte '+(i+1):title
   })
   function caseFor(code,level,entry){
     const row=assessmentCase(id,code,level,entry,courseData[id])
     const label=labels[row.section-1]
     return {...row,skill:label,objective:label}
   }
   group.independentForm=(history,plan)=>{
     const form=prior(history,plan)
     if(!form)return null
     const entries=pair[form.code.at(-1)]
     // Todas as matrizes têm ao menos 5 questões L2 e 4 L3. Duas
     // substituições preservam o total, as seções e a distribuição.
     let second=0,third=0
     const rows=form.rows.map(q=>{
       if(q.level===2&&++second===2)return caseFor(form.code,2,entries[0])
       if(q.level===3&&++third===1)return caseFor(form.code,3,entries[1])
       return q
     })
     return {...form,rows}
   }
 }
}
