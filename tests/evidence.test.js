import test from 'node:test'
import assert from 'node:assert/strict'
import {formsOf} from '../scripts/registry.mjs'
import {evidenceData} from '../src/evidenceData.js'
import {makeItem,formats} from '../src/engine.js'
import {courseData} from '../src/courseData.js'

test('As 3.480 situações ficam em um só caderno e não reproduzem exemplos do treino',()=>{
 const seen=new Set()
 for(const [id,{pairs}] of Object.entries(evidenceData)){
  const training=courseData[id].cards.flatMap(card=>card.slice(1))
  for(const [column,form] of formsOf(id).entries()){
    const cases=new Set(form.rows.flatMap(q=>q.evidence))
    assert.deepEqual(cases,new Set(pairs.map(p=>p[column][0])),id)
    for(const clue of cases){
      assert(!training.includes(clue)&&!seen.has(clue),id+' '+clue)
      seen.add(clue)
    }
  }
 }
 assert.equal(seen.size,3480)
})

test('Sequências não repetem rótulos, exigem mais de um caso e apontam onde revisar',()=>{
 let checks=0
 for(const id of Object.keys(evidenceData)){
  const parts=courseData[id].cards.map(c=>c[0])
  for(const {rows} of formsOf(id))for(const q of rows){
    if(q.omitForFour===undefined)continue
    assert(q.omitForFour>0,q.itemId)
    const split=o=>o.split('  →  ')
    const right=split(q.options[0])
    assert.equal(right.length,q.evidence.length,q.itemId)
    for(const [k,option] of q.options.entries()){
      const values=split(option)
      assert.equal(new Set(values).size,values.length,q.itemId)
      const diff=values.findIndex((v,i)=>right[i]!==v)
      if(diff>=0){
        const expected=evidenceData[id].pairs.findIndex(pair=>pair.some(([s])=>s===q.evidence[diff]))
        assert.equal(q.reviewSections[k],expected+1,q.itemId)
      }
    }
    if(q.operation==='Reconstruir a situação'){
      assert(right.every(value=>!q.prompt.includes(value)),q.itemId)
    }else assert(right.every(value=>parts.includes(value)),q.itemId)
    for(const format of formats.slice(0,2)){
      const item=makeItem(q,format,1313)
      const choices=item.options.map(split)
      for(let j=0;j<right.length;j++){
        const matches=choices.filter(a=>a[j]===right[j])
        assert.equal(matches.length,2,q.itemId)
        if(choices.length===5){
          assert(choices.some(a=>a[j]!==right[j]&&choices.filter(b=>b[j]===a[j]).length===2),q.itemId)
        }
      }
    }
    checks++
  }
 }
 assert.equal(checks,348*2*(8+10+4+1))
})

test('Numeração · recálculo das duas reservas com casos limites e contagem inclusiva',()=>{
 const range=(a,b)=>Array.from({length:b-a+1},(_,i)=>i+a)
 const count=(a,b,f)=>range(a,b).filter(f).length
 const expected=[
  [7*1000,1099+1,14*10+6,Math.min(8104,8014,8140),390,2*1000,499+1,32%10,
   80000+9,-12,40+4,8500,-78,100+9,12000,2000000+30000,8-(-17),60000-60,500+700,28+3,
   5000-2000,3-14,50*20,15-9+1,-8+35,800/20,460-5,16+13+1,-8+13-9+2,3917,
   7200+49,9+5+3,Math.ceil(46/4)*4,1013-1000+1,11+6+8,4762-2764,
   count(138,213,x=>x%10===3),10000-9989+1,9-(51-33),396/99,count(58,207,x=>x%10),
   range(97,112).join('').length],
  [8000/100,3000-1,90/10,2590,6999,43205-3205,19999+1,Math.floor(205/10),
   603000+40,-19-1,12-9,370,-51,1000+900+90,1042-1000,900000+100+8,
   46/2,8000/80,6*300,50-8+1,30*50-31*48,13*2,600/200,2003+2005,5*2+16,801-800,
   94-85+1,count(-9,10,x=>x<0&&x%2===0),-3+14-8,5028,4499-3500,-15+9-18,
   count(-3,7,x=>Math.abs(6-x)<=2),1000-995,17+11-6,583-538,58+68+78,5-1,
   (2-6-32)/2,2+63/9,count(101,160,x=>x%4&&x%6),999+(46-6)/4]
 ]
 for(const [index,form] of formsOf('D08.M01').entries()){
   const answers=form.rows.map(q=>Number(q.options[q.answer].replaceAll('.','').replace('−','-')))
   assert.deepEqual(answers,expected[index])
 }
})
