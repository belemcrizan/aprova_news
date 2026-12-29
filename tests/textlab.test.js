import test from 'node:test'
import assert from 'node:assert/strict'
import {textLab,bindTextLab} from '../src/textlab.js'

test('Laboratórios aparecem somente nas aulas previstas e mantêm os controles acessíveis',()=>{
 for(const id of ['D01.M01','D02.M05','D08.M01',undefined,'<svg>'])assert.equal(textLab(id),'')
 for(const id of ['D01.M04','D02.M01']){
   const html=textLab(id)
   assert.match(html,/<details .*data-text-lab=/)
   assert.equal(html.match(/<legend>/g).length,2)
   assert.equal(html.match(/aria-pressed="false"/g).length,6)
   assert.equal(html.match(/<button type="button"/g).length,11)
   assert.match(html,/role="status" aria-atomic="true"/)
   assert.doesNotMatch(html,/data-do=|<input|style=/)
 }
 bindTextLab({querySelector:()=>null})
})

// Pequena montagem de teste para eventos e foco, sem pacote de DOM nem rede.
function simulate(id){
 let onClick,focus=0
 const message={textContent:''}
 const button=(txt,index=0)=>{
   const mark={hidden:true}
   return {dataset:{txt,index},mark,querySelector:()=>mark,
     setAttribute(key,value){this[key]=value}}
 }
 const controls=Object.fromEntries(['prev','next','reset','hint','check'].map(k=>[k,button(k)]))
 const rows=Object.fromEntries(['pick','why'].map(k=>[k,[0,1,2].map(i=>button(k,i))]))
 const view={
   innerHTML:textLab(id),
   querySelector:()=>({focus(){focus++}}),
   querySelectorAll:q=>rows[q.includes('pick')?'pick':'why']
 }
 const box={dataset:{textLab:id},
   querySelector:q=>({'[data-txt-panel]':view,'[data-txt-status]':message,
     '[data-txt="prev"]':controls.prev,'[data-txt="next"]':controls.next})[q],
   addEventListener(type,fn){assert.equal(type,'click');assert.equal(onClick,undefined);onClick=fn}
 }
 const root={querySelector:()=>box}
 bindTextLab(root)
 bindTextLab(root)
 function press(name,n){
   onClick({target:{closest:()=>controls[name]??rows[name][n]}})
   return message.textContent
 }
 return {press,view,rows,controls,focus:()=>focus}
}

for(const [id,answers] of [
 ['D01.M04',[[1,1],[2,0],[0,2],[1,1],[2,0],[0,2]]],
 ['D02.M01',[[1,2],[0,1],[2,0],[1,1],[2,2]]]
]){
 test(id+' · pistas, anotação, correção das duas etapas, navegação limitada e limpeza',()=>{
   const {press,view,rows,controls,focus}=simulate(id)
   assert.equal(controls.prev.disabled,true)
   press('prev')
   assert.equal(focus(),0)
   for(const [index,[pick,why]] of answers.entries()){
     assert.ok(view.innerHTML.includes('Atividade '+(index+1)+' de '+answers.length))
     assert.ok(press('hint').length>20)
     assert.match(press('check'),/primeira etapa/)
     press('pick',(pick+1)%3)
     assert.match(press('check'),/segunda etapa/)
     press('why',why)
     assert.match(press('check'),/Reveja a primeira/)
     assert.equal(press('pick',pick),'')
     assert.equal(rows.pick[pick]['aria-pressed'],'true')
     assert.equal(rows.pick[pick].mark.hidden,false)
     assert.equal(rows.pick.filter(x=>x['aria-pressed']==='true').length,1)
     press('why',(why+1)%3)
     assert.match(press('check'),/Reveja a segunda/)
     press('why',why)
     assert.match(press('check'),/duas escolhas estão corretas/)
     if(index+1<answers.length)press('next')
   }
   assert.equal(controls.next.disabled,true)
   press('next')
   assert.equal(focus(),answers.length-1)
   assert.equal(press('reset'),'')
   assert.match(press('check'),/primeira etapa/)
   press('prev')
   assert.ok(view.innerHTML.includes('Atividade '+(answers.length-1)+' de'))
 })
}
