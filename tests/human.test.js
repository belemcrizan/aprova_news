import test from 'node:test'
import assert from 'node:assert/strict'
import {displayMath,spokenMath} from '../src/human.js'
import {readingPreferences,localReader} from '../src/support.js'
import {readFileSync} from 'node:fs'

test('Notação · operações explícitas, separadores e precedência',()=>{
 for(const [source,expected] of [
  ['10000*1.2*0.8=9600','10.000 × 1,2 × 0,8 = 9.600'],
  ['8 . 3 = 24','8 × 3 = 24'],
  ['2·3=6','2 × 3 = 6'],
  ['2 · 3 = 6','2 × 3 = 6'],
  ['6 / 3 = 2','6 ÷ 3 = 2'],
  ['-3² ≠ (-3)²','−3² ≠ (−3)²'],
  ['80-2*3=74','80 − 2 × 3 = 74'],
  ['1/3 + 2/3 = 1','1/3 + 2/3 = 1'],
  ['0,04 × 10.000 = 400','0,04 × 10.000 = 400']
 ]){
  assert.equal(displayMath(source),expected)
  assert.equal(displayMath(expected),expected)
 }
})

test('Notação · preserva datas, anos, versões, unidades, endereços, referências e código',()=>{
 for(const value of ['10.000.000','IP 192.168.0.1/24','7 · 3','Versão 1.2.3','Lei 8.112/1990','24/12/2026','2026-12-24',
 '2024 − 1959 = 65','D08.M07.T01','https://exemplo.org/10/3?x=5','6 N·s e 2 kg·m/s','1.4e-8','4 × 10⁻²','Excel =2*3',
 'Em Python 2**3','`10000*1.2*0.8=9600`'])assert.equal(displayMath(value),value)
})

test('A voz local pronuncia sinais, potência negativa, frações, raiz e centavos',()=>{
 assert.equal(spokenMath('(-3)² = 9'),'abre parênteses menos 3 fecha parênteses ao quadrado é igual a 9')
 assert.equal(spokenMath('4 × 10⁻² = 0,04'),'4 vezes 10 elevado a menos 2 é igual a 0,04')
 assert.equal(spokenMath('√9 ÷ 4 = 3/4'),'raiz quadrada de 9 dividido por 4 é igual a 3 sobre 4')
 assert.equal(spokenMath('20% de R$ 1.200,50'),'20 por cento de 1200 reais e 50 centavos')
 assert.equal(spokenMath('R$ 1,01'),'1 real e 1 centavo')
 for(const v of ['Lei 8.112/1990','https://local.test/4/5','31/12/2026','10.0.0.1/32','Python 2*3'])assert.equal(spokenMath(v),v)
 const said=[]
 globalThis.SpeechSynthesisUtterance=class {constructor(text){this.text=text}}
 globalThis.window={SpeechSynthesisUtterance,speechSynthesis:{getVoices:()=>[{lang:'pt-BR',localService:true}],cancel(){},speak(s){said.push(s.text)}}}
 try{
  const reader=localReader(assert.fail,()=>'',spokenMath)
  const button={dataset:{},setAttribute(){},removeAttribute(){}}
  reader.play(button,'2 × 3 = 6',1)
  reader.stop()
  button.dataset.do='spell'
  reader.play(button,'3/4',1)
  assert.deepEqual(said,['2 vezes 3 é igual a 6','3/4'])
 }finally{delete globalThis.window;delete globalThis.SpeechSynthesisUtterance}
})

test('Modo de explicação é independente das demais escolhas de leitura',()=>{
 for(const mode of ['guided','visual','direct']){
  const p=readingPreferences({explanation:mode,zoom:2,dark:true,explicitMath:'on',narrowReading:'on',wholeLesson:true})
  assert.equal(p.explanation,mode)
  assert.deepEqual(readingPreferences(p),p)
  assert.ok(p.dark&&p.explicitMath&&p.narrowReading&&p.wholeLesson)
 }
 assert.equal(readingPreferences({}).explanation,'guided')
 assert.equal(readingPreferences({explanation:'constructor'}).explanation,'guided')
})

test('Contraste dos tokens das superfícies principais nos quatro temas',()=>{
 const css=readFileSync(new URL('../src/human.css',import.meta.url),'utf8')
 const theme=selector=>Object.fromEntries([...css.split(selector+'{')[1].split('}')[0].matchAll(/--([\w-]+):#([0-9a-f]{3,6});?/g)].map(m=>[m[1],m[2]]))
 const luminance=hex=>(hex.length===3?hex.replace(/./g,'$&$&'):hex).match(/../g).map(h=>parseInt(h,16)/255).map(n=>n<=0.04045?n/12.92:((n+0.055)/1.055)**2.4).reduce((a,n,i)=>a+n*[.2126,.7152,.0722][i],0)
 const light=theme(':root'),dark=theme(':root.dark')
 for(const style of [light,dark,{...light,...theme(':root.contrast:not(.dark)')},{...dark,...theme(':root.dark.contrast')}]){
  for(const base of ['bg','base','muted','soft'])for(const ink of ['fg','dim','primary','focus-ring']){
   const [a,b]=[luminance(style[base]),luminance(style[ink])].sort((x,y)=>x-y)
   assert.ok((b+.05)/(a+.05)>=(ink==='focus-ring'?3:4.5),base+' / '+ink)
  }
 }
})
