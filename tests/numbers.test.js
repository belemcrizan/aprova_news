import test from 'node:test'
import assert from 'node:assert/strict'
import {integerPath, numberParts, parseNatural, numberLab, bindNumbers} from '../src/numbers.js'

test('Quadro decimal aceita valores de 0 a 999.999 e reconhece o separador de milhar', () => {
  for (const [text, n] of [['0',0],['000003',3],['4036',4036],[' 4.036 ',4036],['999.999',999999]]) {
    assert.equal(parseNatural(text), n)
  }
  for (const text of ['', ' ', '1.2','12,50','-12','0.203','1234.567','1e5','0x34','10 234','1000000','4.03.6','<b>2</b>']) {
    assert.equal(parseNatural(text), null)
  }
})

test('Leitura por extenso respeita zeros, centenas exatas e junções entre classes', () => {
  const examples = [
    [0,'zero'], [1,'um'], [14,'quatorze'], [23,'vinte e três'], [99,'noventa e nove'],
    [100,'cem'], [101,'cento e um'], [112,'cento e doze'], [300,'trezentos'],
    [999,'novecentos e noventa e nove'], [1000,'mil'], [1001,'mil e um'],
    [1100,'mil e cem'], [1101,'mil cento e um'], [4036,'quatro mil e trinta e seis'],
    [90000,'noventa mil'], [100000,'cem mil'], [100300,'cem mil e trezentos'],
    [123456,'cento e vinte e três mil quatrocentos e cinquenta e seis'],
    [999999,'novecentos e noventa e nove mil novecentos e noventa e nove']
  ]
  for (const [n, words] of examples) assert.equal(numberParts(n).words,words)
  for (const n of [-1,0.1,NaN,'8',1000000]) assert.throws(()=>numberParts(n),RangeError)
})

test('A decomposição mantém as casas vazias e recompõe o número inicial', () => {
  const {digits} = numberParts(4036)
  assert.deepEqual(digits.map(p=>p.value),[4000,0,30,6])
  assert.equal(digits[1].place,'centenas')
  assert.equal(digits[2].size,10)
  for (let n=0;n<=999999;n+=97) {
    const {digits, words} = numberParts(n)
    assert.equal(digits.reduce((sum, d)=>sum+d.value,0),n)
    assert.equal(digits.map(d=>d.digit).join(''),String(n))
    assert.doesNotMatch(words,/undefined|^ | $|  /)
  }
})

test('Os 121 trajetos comparam os inteiros, percorrem cada passo e distinguem pontos de distância', () => {
  for (let from=-5; from<=5; from++) for (let to=-5; to<=5; to++) {
    const {points, direction, distance, relation} = integerPath(from,to)
    assert.equal(points[0], from)
    assert.equal(points.at(-1), to)
    assert.equal(distance,Math.abs(to-from))
    assert.equal(points.length,distance+1)
    assert.equal(relation,from<to?'menor que':from>to?'maior que':'igual a')
    for(let i=1;i<points.length;i++) assert.equal(points[i]-points[i-1],direction)
    if(from*to < 0) assert.equal(points.indexOf(0), Math.abs(from))
  }
  assert.deepEqual(integerPath(-3,5).points,[-3,-2,-1,0,1,2,3,4,5])
  assert.deepEqual(integerPath(-2,-5).points,[-2,-3,-4,-5])
  assert.deepEqual(integerPath(1,1).points,[1])
  for (const n of [-6,6,NaN,1.5]) assert.throws(()=>integerPath(n,0),RangeError)
})

test('Os controles de exploração são locais e independentes das respostas da prova', () => {
  const html=numberLab()
  assert.equal(html.match(/<details>/g)?.length,2)
  assert.match(html,/quatro mil e trinta e seis/)
  assert.match(html,/aria-label="3 na casa das dezenas" aria-pressed="true"/)
  assert.match(html,/Passo 0 de 8/)
  assert.doesNotMatch(html,/data-do=|name="choice"/)
  assert.doesNotThrow(()=>bindNumbers({querySelector:()=>null}))
})
