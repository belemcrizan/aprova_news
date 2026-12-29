import test from 'node:test'
import assert from 'node:assert/strict'
import {sizes,rates,readingPreferences,spell,chunks,recoverySummary,difficultyHelp,localReader} from '../src/support.js'

test('O perfil aceita escolhas independentes e restaura cópias sem campos novos',()=>{
  for (const zoom of sizes)for(const rate of rates){
    const p=readingPreferences({zoom:String(zoom),rate:String(rate),plainFont:'on',contrast:true})
    assert.equal(p.zoom,zoom)
    assert.equal(p.rate,rate)
    assert.ok(p.plainFont&&p.contrast&&!p.spacious&&!p.focusMode)
  }
  const old=readingPreferences({dark:true,zoom:1.25})
  assert.equal(old.zoom,1.25)
  assert.ok(old.dark)
  assert.equal(old.rate,1)
  assert.deepEqual(readingPreferences({rate:-1,zoom:999,focusMode:'false'}),readingPreferences({}))
  assert.equal(difficultyHelp.length,7)
})
test('A soletração mantém as diferenças de grafia sem julgar a resposta',()=>{
  assert.equal(new Set(['a','à','há','A','Á'].map(spell)).size,5)
  assert.match(spell('ação'),/c cedilha, a com til/)
  assert.match(spell('guarda-chuva'),/hífen/)
  assert.equal(spell('a\u0300'),spell('à'))
})
test('A divisão de frases respeita números com separador de milhar',()=>{
  assert.deepEqual(chunks('Há 4.036 registros. Por quê?\nLinha nova.'),['Há 4.036 registros.','Por quê?','Linha nova.'])
  assert.equal(chunks('').length,0)
})
test('Sem voz local, a leitura não abre serviço externo e avisa que o texto continua disponível',()=>{
  let notice=''
  globalThis.window={SpeechSynthesisUtterance:class{},speechSynthesis:{getVoices:()=>[{lang:'pt-BR',localService:false}],speak:()=>assert.fail()}}
  try{
    localReader(t=>{notice=t},()=>null).play({},'Frase.',1)
    assert.match(notice,/voz local/)
  }finally{delete globalThis.window}
})
test('Revisão associa o erro anterior às novas questões da mesma habilidade e distingue ajuda',()=>{
  const s={id:'2',focus:'Sucessor',module:'D08.M01',started:10,finished:15}
  const q={bank:'recovery',skill:s.focus,level:1}
  const a={s,q,correct:true,help:true}
  const b={s,q,correct:true,help:false}
  const c={...a,q:{...q,skill:'Outra'}}
  const old={...a,when:8,s:{id:'1',module:s.module},correct:false}
  assert.equal(recoverySummary([a,b,c]),null)
  assert.deepEqual(recoverySummary([a,b,c,old]),{skill:'Sucessor',when:8,total:2,correct:2,unaided:1,id:'2'})
})
