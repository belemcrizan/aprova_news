import test from 'node:test'
import assert from 'node:assert/strict'
import {parseHundredths,successiveChanges,explainChanges,proportionLab,bindProportion} from '../src/proportion.js'

test('O laboratório interpreta valores brasileiros sem arredondar entradas ou executar texto',()=>{
  for(const [text,expected] of [['10.000,00',1000000n],[' 1,5 ',150n],['0,01',1n],
    ['12,50',1250n],['0',0n],['9.999.999,99',999999999n]]){
    assert.equal(parseHundredths(text),expected)
  }
  for(const text of ['',' ', '1e3','12.5','0,001','+50','-50','1.00.000','10.000.000','<img>','1,2,3'])
    assert.equal(parseHundredths(text),null)
  assert.throws(()=>successiveChanges(0n,0n,0n),RangeError)
  assert.throws(()=>successiveChanges(1n,0n,-10001n),RangeError)
  assert.throws(()=>successiveChanges(1n,10001n,0n),RangeError)
})

test('Bases diferentes explicam a perda de R$ 400 sobre 10 mil com aumento e redução de 20%',()=>{
  const result=successiveChanges(1000000n,2000n,-2000n)
  assert.equal(result.direction,'down')
  assert.deepEqual(result.values,[10000n,12000n,9600n].map(n=>n*10n**10n))
  const {status,html}=explainChanges(result,'down')
  assert.match(status,/estimativa confere.*9\.600,00.*400,00.*4%/)
  assert.match(html,/1,20 × 0,80 = 0,96/)
  assert.match(html,/12\.000,00.*120% do início/)
  assert.match(html,/9\.600,00.*96% do início/)
  assert.equal((html.match(/<progress/g)||[]).length,3)
  assert.match(explainChanges(result,'same').status,/Confira qual valor/)
})

test('Os extremos, zeros e frações de centavo usam o valor exato nas duas operações',()=>{
  const unchanged=successiveChanges(200n,2500n,-2000n)
  assert.equal(unchanged.direction,'same')
  assert.equal(unchanged.values[0],unchanged.values[2])
  assert.equal(successiveChanges(1n,-10000n,10000n).values[2],0n)
  const fractional=successiveChanges(1n,5000n,10000n)
  assert.equal(fractional.values[2],3n*10n**8n)
  assert.match(explainChanges(fractional).html,/0,015/)
  assert.match(explainChanges(successiveChanges(1n,0n,-5000n)).html,/ficam R\$ 0,01/)
  const max=successiveChanges(999999999n,10000n,10000n)
  assert.equal(max.direction,'up')
  assert.match(explainChanges(max).status,/39\.999\.999,96.*300%/)
})

test('Laboratório opcional tem rótulos, anúncio de erro e resultado, ação de reset e nenhum comando de avaliação',()=>{
  const html=proportionLab()
  assert.match(html,/id="proportionLab"/)
  assert.match(html,/role="status"/)
  assert.match(html,/role="alert"/)
  assert.match(html,/type="reset"/)
  assert.equal((html.match(/<label>/g)||[]).length,6)
  assert.doesNotMatch(html,/data-do=/)
  assert.doesNotThrow(()=>bindProportion({querySelector:()=>null}))
})

test('Interação recusa casas extras, limpa cálculos antigos, calcula com vírgula e restaura sem enviar à prova',()=>{
  // O navegador corta o excedente de maxlength antes de validar uma colagem.
  assert.doesNotMatch(proportionLab(), /maxlength=/)
  const listeners={}
  const fields=Object.fromEntries(
    ['propBase','propPct1','propPct2','propKind1','propKind2','propEstimate','propError','propStatus','propOutput']
      .map(id=>['#'+id,{
        set textContent(text){this.contents=text},
        get textContent(){return this.contents},
        set innerHTML(html){this.contents=html},
        get innerHTML(){return this.contents},
        setAttribute(name,value){this[name]=value},
        removeAttribute(name){delete this[name]},
        focus(){this.focused=true}
      }])
  )
  fields.form={addEventListener(name,handler){
    assert.equal(listeners[name],undefined)
    listeners[name]=handler
  }}
  const section={querySelector:selector=>fields[selector]}
  const root={querySelector:selector=>selector==='#proportionLab'?section:null}
  bindProportion(root)
  bindProportion(root)
  let prevented=0,stopped=0
  const submit=()=>listeners.submit({
    preventDefault(){prevented++},
    stopPropagation(){stopped++}
  })
  fields['#propBase'].value='1.000,00'
  fields['#propKind1'].value='+'
  fields['#propKind2'].value='-'
  fields['#propPct1'].value='100,001'
  fields['#propPct2'].value='10'
  fields['#propEstimate'].value='up'
  submit()
  assert.equal(fields['#propPct1']['aria-invalid'],'true')
  assert.equal(fields['#propPct1'].focused,true)
  assert.match(fields['#propError'].textContent,/percentual 1/)
  fields['#propPct1'].value='12,50'
  listeners.input()
  assert.equal(fields['#propError'].textContent,'')
  assert.equal(fields['#propPct1']['aria-invalid'],undefined)
  submit()
  assert.match(fields['#propOutput'].innerHTML,/1\.012,50/)
  assert.match(fields['#propStatus'].textContent,/estimativa confere/)
  assert.equal(prevented,2)
  assert.equal(stopped,2)
  listeners.reset()
  assert.equal(fields['#propOutput'].textContent,'')
  assert.match(fields['#propStatus'].textContent,/restaurado/)
})
