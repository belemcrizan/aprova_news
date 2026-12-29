// Atividades opcionais de D08.M01. Os valores ficam na própria aula, fora das tentativas.
const units = ['zero','um','dois','três','quatro','cinco','seis','sete','oito','nove','dez','onze','doze','treze','quatorze','quinze','dezesseis','dezessete','dezoito','dezenove']
const tens = ['','','vinte','trinta','quarenta','cinquenta','sessenta','setenta','oitenta','noventa']
const hundreds = ['','cento','duzentos','trezentos','quatrocentos','quinhentos','seiscentos','setecentos','oitocentos','novecentos']
const places = ['unidades','dezenas','centenas','unidades de milhar','dezenas de milhar','centenas de milhar']
const format = n => n.toLocaleString('pt-BR').replace('-', '−')

function readGroup(n) {
  if (n < 20) return units[n]
  if (n === 100) return 'cem'
  const divisor = n >= 100 ? 100 : 10
  const name = (n >= 100 ? hundreds : tens)[Math.floor(n / divisor)]
  return name + (n % divisor ? ' e ' + readGroup(n % divisor) : '')
}

export function parseNatural(text) {
  const raw = String(text).trim()
  if (!/^(?:[0-9]{1,6}|[1-9][0-9]{0,2}\.[0-9]{3})$/.test(raw)) return null
  return Number(raw.replace('.', ''))
}

export function numberParts(n) {
  if (!Number.isInteger(n) || n < 0 || n > 999999) throw new RangeError('Use um número inteiro de 0 a 999.999.')
  const high = Math.floor(n / 1000)
  const low = n % 1000
  const prefix = high === 1 ? 'mil' : high ? readGroup(high) + ' mil' : ''
  const join = low < 100 || low % 100 === 0 ? ' e ' : ' '
  const words = !high ? readGroup(low) : prefix + (low ? join + readGroup(low) : '')
  const digits = Array.from(String(n), (char, i) => {
    const power = String(n).length - i - 1
    const size = 10 ** power
    return {digit:Number(char), place:places[power], power, size, value:Number(char) * size}
  })
  return {words, digits}
}

export function integerPath(from, to) {
  if (![from, to].every(n => Number.isInteger(n) && Math.abs(n) <= 5)) throw new RangeError('Escolha dois inteiros entre −5 e 5.')
  const distance = Math.abs(to - from)
  const direction = Math.sign(to - from)
  const points = Array.from({length:distance + 1}, (_, i) => from + direction * i)
  const relation = from < to ? 'menor que' : from > to ? 'maior que' : 'igual a'
  return {distance, direction, points, relation}
}

function placeExplanation(n, power) {
  const {digit, size, place, value} = numberParts(n).digits.find(d => d.power === power)
  const groupText = size === 1 ? (digit === 1 ? '1 unidade' : digit + ' unidades') :
    (digit === 1 ? '1 grupo de ' : digit + ' grupos de ') + format(size)
  const tokens = Array.from({length:digit}, () => '<span>' + format(size) + '</span>').join('')
  return `<strong>Casa das ${place}</strong>
    <p>${digit ? 'Aqui temos ' + groupText + '.' : 'Esta casa está vazia. O zero guarda a posição.'}</p>
    ${tokens ? '<div class="nl-groups" aria-hidden="true">'+tokens+'</div>' : ''}
    <b>${digit} × ${format(size)} = ${format(value)}</b>`
}

function board(n) {
  const {words, digits} = numberParts(n)
  const first = digits.find(d => d.power === 1 && d.digit) || digits[0]
  const sum = digits.map(d => format(d.value)).join(' + ')
  return `<p class="nl-value"><strong>${format(n)}</strong> <span>${words}</span></p>
    <p>Escolha um algarismo para descobrir quanto ele vale.</p>
    <div class="nl-digits" role="group" aria-label="Algarismos de ${words}">${digits.map(d =>
    `<button type="button" data-place="${d.power}" aria-label="${d.digit} na casa das ${d.place}" aria-pressed="${first.power===d.power}">${d.digit}</button>`
    ).join('')}</div>
    <div class="nl-part" role="status" aria-atomic="true">${placeExplanation(n,first.power)}</div>
    <p><strong>${digits.length > 1 ? 'Somando as casas' : 'Uma única casa'}</strong><br>
    ${digits.length > 1 ? sum+' = ' : ''}${format(n)}</p>`
}

const ticks = Array.from({length:11}, (_, i) => i - 5)
function pointOptions(selected) {
  return ticks.map(i => `<option value="${i}"${i===selected?' selected':''}>${format(i)}</option>`).join('')
}

function journey(path, step) {
  const {points, distance, direction, relation} = path
  const from = points[0], to = points.at(-1), at = points[step]
  const sign = direction === 1 ? '&lt;' : direction === -1 ? '&gt;' : '='
  const why = !direction ? 'Os dois números estão no mesmo ponto.' :
    from < 0 && to < 0 ? 'Entre dois negativos, o maior é o que fica mais perto de zero.' :
    'Na reta, o número maior fica à direita.'
  const move = direction === 1 ? 'à direita' : 'à esquerda'
  const tip = !distance ? 'Você já está no destino. A distância é zero.' :
    step === distance ? `Você chegou. Percorreu ${distance} ${distance === 1 ? 'passo' : 'passos'} e visitou ${points.length} posições, contando a partida.` :
    `Você está em ${format(at)}. Dê um passo ${move} para chegar a ${format(points[step+1])}.`
  const crossing = from * to < 0 ?
    `<p>Até o zero são ${Math.abs(from)} ${Math.abs(from)===1?'passo':'passos'}. Depois, mais ${Math.abs(to)}. Ao todo, ${Math.abs(from)} + ${Math.abs(to)} = ${distance}.</p>` : ''
  return `<div class="nl-track" aria-hidden="true">${ticks.map(i =>
    `<span class="${i===at?'nl-marker ':''}${i===to?'nl-goal ':''}${points.slice(0,step).includes(i)?'nl-past':''}"><b>${format(i)}</b></span>`
    ).join('')}</div>
    <p><strong>${distance ? "Passo "+step+" de "+distance : "Partida e chegada no mesmo ponto"}</strong> · Destino ${format(to)}</p>
    <p>${tip}</p>
    <p class="nl-sign"><b aria-hidden="true">${format(from)} ${sign} ${format(to)}</b>
      <span>${format(from)} é ${relation} ${format(to)}. ${why}</span></p>${crossing}`
}

export function numberLab() {
  return `<section class="number-lab" aria-labelledby="nl-title">
    <h2 id="nl-title">Experimente com números</h2>
    <p>Escolha uma atividade. Você pode repetir quantas vezes quiser, sem nota.</p>
    <details><summary>Quanto vale cada algarismo?</summary>
      <p>Em 4.036, quanto vale o 3? Veja como a posição muda o valor.</p>
      <form class="nl-form" novalidate>
        <label>Digite de 0 a 999.999
          <input type="text" inputmode="numeric" value="4036" autocomplete="off" aria-describedby="nl-error">
        </label>
        <button type="submit" class="btn">Mostrar número</button>
      </form>
      <div id="nl-error" role="alert"></div>
      <div class="nl-board">${board(4036)}</div>
      <div class="nl-buttons">
        <button type="button" class="btn ghost" data-add="-1">Tirar 1</button>
        <button type="button" class="btn ghost" data-add="1">Somar 1</button>
        <button type="button" class="btn ghost" data-example>Voltar a 4.036</button>
      </div>
      <p class="nl-update" role="status" aria-atomic="true"></p>
      <p><strong>Tente agora.</strong> Digite 99, mostre o número e some 1. O que acontece com as dezenas?</p>
    </details>
    <details><summary>Como comparar números na reta?</summary>
      <p>Imagine um elevador que sai do andar −3 e vai até o 5. Conte os movimentos. Depois, troque os andares e compare os resultados.</p>
      <div class="nl-points">
        <label>Partida<select data-from>${pointOptions(-3)}</select></label>
        <label>Destino<select data-to>${pointOptions(5)}</select></label>
      </div>
      <p class="nl-key"><span>Posição atual</span><span>Destino</span></p>
      <div class="nl-journey" role="status" aria-atomic="true">${journey(integerPath(-3,5),0)}</div>
      <div class="nl-buttons">
        <button type="button" class="btn" data-step="1">Dar um passo</button>
        <button type="button" class="btn ghost" data-step="-1" aria-disabled="true">Desfazer passo</button>
        <button type="button" class="btn ghost" data-step="0">Voltar à partida</button>
      </div>
    </details>
  </section>`
}

// A marcação é substituída quando a rota muda. Cada instância recebe os eventos uma única vez.
const prepared = new WeakSet()
export function bindNumbers(root) {
  const lab = root.querySelector('.number-lab')
  if (!lab || prepared.has(lab)) return
  prepared.add(lab)
  const find = selector => lab.querySelector(selector)
  const input = find('input'), error = find('#nl-error')
  let number = 4036, step = 0
  function show(n, message='') {
    error.textContent = ''
    input.removeAttribute('aria-invalid')
    input.value = String(n)
    number = n
    find('.nl-board').innerHTML = board(n)
    find('.nl-update').textContent = message + format(n) + ' por extenso, ' + numberParts(n).words + '.'
  }
  function update(delta) {
    const entered = parseNatural(input.value)
    if (entered === null || entered + delta < 0 || entered + delta > 999999) {
      error.textContent = entered===null ? 'Use até seis algarismos, sem vírgula. Por exemplo, 4036 ou 4.036.' :
        'O quadro vai de 0 a 999.999. Experimente a outra operação.'
      if (entered===null) {
        input.setAttribute('aria-invalid','true')
        input.focus()
      }
      return
    }
    let message = delta ? format(entered)+(delta>0?' + 1 = ':' − 1 = ')+format(entered+delta)+'. ' : ''
    if (delta > 0 && entered % 10 === 9) {
      message += 'Dez unidades formam uma dezena. '
      if (entered % 100 === 99) message += 'Dez dezenas formam uma centena. '
      if (entered % 1000 === 999) message += 'Dez centenas formam um milhar. '
    }
    show(entered+delta, message)
  }
  find('.nl-form').addEventListener('submit', event => {
    event.preventDefault()
    event.stopPropagation()
    update(0)
  })
  input.addEventListener('input', () => {
    input.removeAttribute('aria-invalid')
    error.textContent = ''
  })
  function walk(delta) {
    const route = integerPath(Number(find('[data-from]').value), Number(find('[data-to]').value))
    step = delta ? Math.max(0,Math.min(route.distance,step+delta)) : 0
    find('.nl-journey').innerHTML = journey(route,step)
    find('[data-step="1"]').setAttribute('aria-disabled',String(step===route.distance))
    find('[data-step="-1"]').setAttribute('aria-disabled',String(step===0))
  }
  lab.addEventListener('change', event => {
    if (event.target.matches('[data-from],[data-to]')) walk(0)
  })
  lab.addEventListener('click', event => {
    const btn = event.target.closest('button')
    if (!btn || btn.getAttribute('aria-disabled')==='true') return
    const {place, add, step:delta, example} = btn.dataset
    if (place !== undefined) {
      for (const cell of lab.querySelectorAll('[data-place]')) cell.setAttribute('aria-pressed',String(cell === btn))
      find('.nl-part').innerHTML = placeExplanation(number,Number(place))
    } else if (add !== undefined) update(Number(add))
    else if (example !== undefined) show(4036)
    else if (delta !== undefined) walk(Number(delta))
  })
}
