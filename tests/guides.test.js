import test from 'node:test'
import assert from 'node:assert/strict'
import {guides} from '../src/guides.js'
import {portuguese} from '../src/portuguese.js'
import {reading} from '../src/reading.js'
import {math} from '../src/math.js'
import {writing, writingLessons} from '../src/writing.js'

const active = {...portuguese, ...reading, ...math, ...writingLessons}

test('Cada aula ativa possui seu próprio guia e uma pergunta de entrada sem nota', () => {
  assert.deepEqual(Object.keys(guides).sort(), Object.keys(active).sort())
  const prompts = new Set()
  for (const [id, guide] of Object.entries(guides)) {
    const {goal, steps, example, why, glossary, check} = guide
    assert.equal(steps.length, 3, id)
    assert.equal(new Set(steps).size, 3, id)
    assert.equal(glossary.length, 2, id)
    for (const pair of glossary) assert.equal(pair.length, 2, id)
    assert.deepEqual(Object.keys(check).sort(), ['choices', 'correct', 'feedback', 'prompt'], id)
    assert.equal(check.choices.length, 3, id)
    assert.equal(check.feedback.length, check.choices.length, id)
    assert.equal(new Set(check.choices).size, 3, id)
    assert.equal(new Set(check.feedback).size, 3, id)
    assert.ok(Number.isInteger(check.correct) && check.correct >= 0 && check.correct < check.choices.length, id)
    const fields = [goal, ...steps, example, why, ...glossary.flat(), check.prompt, ...check.choices, ...check.feedback]
    for (const text of fields) {
      assert.equal(typeof text, 'string', id)
      assert.ok(text.trim().length, id)
      assert.doesNotMatch(text, /[<>]|\b(undefined|NaN|Infinity)\b/, id)
    }
    prompts.add(check.prompt)
  }
  assert.equal(prompts.size, Object.keys(active).length)
})

test('As perguntas curtas e os exemplos diferem dos enunciados de uma amostra de avaliações', () => {
  const sample = new Set(writing.flatMap(x => [x.prompt, x.model]))
  for (const lesson of Object.values({...portuguese, ...reading, ...math})) {
    for (let level = 1; level <= 7; level++) {
      for (let index = 0; index < 10; index++) sample.add(lesson.make(level, index, 41).prompt)
    }
  }
  for (const [id, guide] of Object.entries(guides)) {
    for (const text of [guide.check.prompt, guide.example, guide.why]) assert.ok(!sample.has(text), id)
  }
})

test('A alternativa correta continua ligada à solução após mudanças de ordem nas opções', () => {
  const answer = id => {
    const {choices, correct} = guides[id].check
    return choices[correct]
  }
  assert.equal(answer('D01.M01'), 'Caixa')
  assert.equal(answer('D01.M02'), 'ú')
  assert.equal(answer('D01.M03'), 'a (sem acento)')
  assert.equal(answer('D02.M01'), 'Às 10h')
  assert.match(answer('D02.M02'), /deveria abrir aos sábados/)
  assert.match(answer('D05.M01'), /mudança e explicar/)
  assert.match(answer('D05.M02'), /conferir os ingredientes/)
  assert.match(answer('D05.M03'), /aumentou em 3 pessoas/)
  assert.match(answer('D05.M04'), /12 lugares, saída às 9h/)
  assert.match(answer('D05.M05'), /10 moradores ouvidos/)
  assert.equal(answer('D08.M01'), (530 % 100) + ' unidades')
  assert.equal(answer('D08.M02'), Math.floor(13 / 5) + ' pacotes')
  const firstMatch = Array.from({length: 10}, (_, i) => i + 1).find(n => n % 2 === 0 && n % 5 === 0)
  assert.equal(answer('D08.M03'), firstMatch + ' dias')
  assert.equal(answer('D08.M04'), (5 / 10 * 100) + '%')
})
