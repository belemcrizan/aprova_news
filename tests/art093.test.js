import {test} from 'node:test'
import assert from 'node:assert/strict'
import {catalog} from '../src/catalog.js'
import {art093,artLabels093,artPaper093} from '../src/art093.js'

const ids=[...catalog.axes,...catalog.disciplines].map(x=>x.id)
test('Capas de orientação · uma prancheta para cada ID real e uma paleta por eixo',()=>{
 assert.equal(catalog.axes.length,10)
 assert.equal(catalog.disciplines.length,60)
 assert.deepEqual(Object.keys(artLabels093).sort(),[...ids].sort())
 assert.equal(new Set(Object.values(artLabels093)).size,ids.length)
 const papers=catalog.axes.map(x=>artPaper093(x.id))
 assert.equal(new Set(papers).size,catalog.axes.length)
 for(const d of catalog.disciplines)assert.equal(artPaper093(d.id),artPaper093(d.axis),d.id)
})
test('Capas de orientação · motivos distintos após remover todas as cores',()=>{
 const masks=new Set()
 for(const id of ids){
   const svg=art093(id)
   assert.equal(svg,art093(id))
   assert.ok(artLabels093[id].length>12,id)
   assert.match(artPaper093(id),/^#[0-9a-f]{6}$/)
   // Descartar também o retângulo de fundo e a mancha de apoio que variam por eixo.
   const mask=svg.replace(/^<svg [^>]+><rect [^>]+><path [^>]+>/,'').replaceAll(/#[a-f0-9]{6}/g,'#')
   assert.ok(!masks.has(mask),id)
   masks.add(mask)
   assert.ok(Buffer.byteLength(svg)<12000,id)
 }
 assert.equal(masks.size,70)
})
test('Capas de orientação · SVG decorativo autocontido sem texto, interação ou recursos remotos',()=>{
 const allowed=new Set(['svg','path','rect','circle','ellipse','g'])
 for(const id of ids){
   const svg=art093(id)
   assert.match(svg,/^<svg [^>]*width="300" height="200" viewBox="0 0 300 200"/)
   assert.match(svg,/aria-hidden="true" focusable="false"/)
   assert.ok(svg.includes('fill="'+artPaper093(id)+'"'))
   assert.doesNotMatch(svg,/\b(?:undefined|NaN|Infinity|on[a-z]+|id|href|src|tabindex|style|role)\b|url\(|javascript:/i)
   for(const m of svg.matchAll(/<\/?([^\s>/]+)/g))assert.ok(allowed.has(m[1]),m[1])
   assert.equal(svg.replaceAll(/<[^>]+>/g,''),'')
   assert.equal([...svg.matchAll(/<g /g)].length,[...svg.matchAll(/<\/g>/g)].length)
 }
})
test('Capas de orientação · ID não cadastrado ou com marcação não produz arte',()=>{
 for(const unknown of [null,undefined,'','__proto__','toString','d01','D61','D01.M01','<img>',{toString(){throw Error('coerção')}}]){
   assert.equal(art093(unknown),'')
   assert.equal(artPaper093(unknown),'transparent')
 }
})
