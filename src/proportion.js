// Duas taxas com até duas casas decimais. O cálculo usa inteiros em toda
// a cadeia. Um fator é medido em décimos de milésimo, a base em centavos.
const unit = 10000n
const scale = unit * unit

export function parseHundredths(value) {
  const text = String(value).trim()
  if (!/^(?:\d{1,7}|[1-9]\d{0,2}(?:\.\d{3}){1,2})(?:,\d{1,2})?$/.test(text)) return null
  const [whole, fraction = ''] = text.replaceAll('.', '').split(',')
  if (whole.length > 7) return null
  return BigInt(whole) * 100n + BigInt(fraction.padEnd(2,'0'))
}

function decimal(n, places, min = 0) {
  const radix = 10n ** BigInt(places)
  const whole = (n / radix).toLocaleString('pt-BR')
  const tail = (n % radix).toString().padStart(places,'0').replace(/0+$/,'').padEnd(min,'0')
  return whole + (tail ? ',' + tail : '')
}
const money = n => 'R$ ' + decimal(n, 10, 2)
const absolute = n => n < 0n ? -n : n

export function successiveChanges(base, first, second) {
  if (typeof base !== 'bigint' || base < 1n || base > 999999999n)
    throw new RangeError('Digite um valor entre R$ 0,01 e R$ 9.999.999,99.')
  if ([first, second].some(n => typeof n !== 'bigint' || absolute(n) > unit))
    throw new RangeError('Use taxas de até 100% em cada etapa.')
  const factors = [unit + first, unit + second]
  const product = factors[0] * factors[1]
  const values = [base * scale, base * factors[0] * unit, base * product]
  const direction = product === scale ? 'same' : product > scale ? 'up' : 'down'
  return {values, rates:[first,second], factors, product, direction}
}

function rateFields(i, plus) {
  return `<fieldset>
    <legend><b>Variação ${i}</b></legend>
    <label>Tipo da variação ${i}
      <select id="propKind${i}">
        <option value="+" ${plus?'selected':''}>Aumento</option>
        <option value="-" ${plus?'':'selected'}>Redução</option>
      </select>
    </label>
    <label>Percentual ${i} (de 0 a 100)
      <input id="propPct${i}" type="text" inputmode="decimal" value="20" aria-describedby="propHint propError" autocomplete="off">
    </label>
  </fieldset>`
}

export function proportionLab() {
  return `<section id="proportionLab" class="worked" style="overflow-wrap:anywhere" aria-labelledby="propTitle">
    <h2 id="propTitle">Laboratório de porcentagens sucessivas</h2>
    <p>Se R$ 10.000,00 sobem 20% e depois caem 20%, o valor volta ao início?</p>
    <details>
      <summary>Experimentar sem valer nota</summary>
      <p id="propHint">Use o exemplo ou troque os números. Digite até duas casas após a vírgula, como 12,50. Escolha o tipo de variação sem digitar o sinal.</p>
      <form novalidate style="grid-template-columns:minmax(0,1fr)">
        <label>Valor inicial em reais
          <input id="propBase" type="text" inputmode="decimal" value="10.000,00" aria-describedby="propHint propError" autocomplete="off">
        </label>
        ${rateFields(1,true)}
        ${rateFields(2,false)}
        <label>Antes da conta, como imagina o valor final? (opcional)
          <select id="propEstimate">
            <option value="">Ainda não sei</option>
            <option value="up">Maior que o inicial</option>
            <option value="same">Igual ao inicial</option>
            <option value="down">Menor que o inicial</option>
          </select>
        </label>
        <div id="propError" role="alert"></div>
        <div class="actions">
          <button type="submit" class="btn">Calcular em etapas</button>
          <button type="reset" class="btn ghost">Restaurar exemplo</button>
        </div>
      </form>
      <p role="status" id="propStatus" aria-atomic="true"></p>
      <div id="propOutput"></div>
    </details>
  </section>`
}

export function explainChanges(result, estimate = '') {
  const {values, rates, factors, product, direction} = result
  const [start, middle, end] = values
  const change = direction === 'same' ? 'Sem alteração' :
    (direction === 'up' ? 'Ganho' : 'Perda')+' de '+money(absolute(end-start))+
    ', ou '+decimal(absolute(product-scale),6)+'% do valor inicial'
  const estimated = !estimate ? '' : estimate === direction ?
    'Sua estimativa confere. ' : 'Confira qual valor serviu de base em cada etapa. '
  const step = i => {
    const factor = decimal(factors[i],4,2)
    const rate = decimal(absolute(rates[i]),2)
    const sign = rates[i] < 0n ? '−' : '+'
    const diff = absolute(values[i+1]-values[i])
    return `<h3>${i+1}. ${i===0?'Parta do valor inicial':'Use a base atualizada'}</h3>
      <p>${rate}% de ${money(values[i])} correspondem a ${money(diff)}.
      ${rates[i] < 0n ? 'Subtraia' : 'Some'} essa parcela.</p>
      <p>${money(values[i])} ${sign} ${money(diff)} = <strong>${money(values[i+1])}</strong></p>
      <p>O fator é 1 ${sign} ${decimal(absolute(rates[i]),4,2)} = ${factor}.
      Assim, ${money(values[i])} × ${factor} = ${money(values[i+1])}.</p>`
  }
  const largest = values.reduce((a,b)=>a>b?a:b)
  const rows = ['Início','Após a primeira variação','Após a segunda variação'].map((name,i)=>{
    const share = [scale, factors[0]*unit, product][i]
    return `<p>${name} · ${money(values[i])} (${decimal(share,6)}% do início)</p>
      <progress aria-hidden="true" max="${largest}" value="${values[i]}" style="height:0.9rem;margin:0 0 1rem"></progress>`
  }).join('')
  const note = end % scale !== 0n || middle % scale !== 0n ?
    `<p>Mantivemos as frações de centavo durante a conta. Arredondando só o valor final ao centavo mais próximo, com empate para cima, ficam R$ ${decimal((end+scale/2n)/scale,2,2)}.</p>` : ''
  const trap = rates[0] && rates[0] === -rates[1] ?
    'Percentuais opostos de mesma magnitude produzem perda porque o segundo percentual incide sobre uma base diferente.' :
    'O segundo percentual incide sobre o resultado da primeira etapa. Confira cada base antes de comparar os valores.'
  return {
    status:estimated+'Valor final de '+money(end)+'. '+change+'.',
    html:`${step(0)}${step(1)}
      <h3>3. Confira pelos fatores</h3>
      <p>${decimal(factors[0],4,2)} × ${decimal(factors[1],4,2)} = ${decimal(product,8,2)}.
      Multiplique o início por esse fator para chegar a ${money(end)}.</p>
      <p>${trap}</p>${note}
      <h3>Compare os três valores</h3>
      <p>A barra inteira representa o maior valor. Os percentuais são relativos ao início.</p>
      ${rows}`
  }
}

const attached = new WeakSet()
export function bindProportion(root) {
  const lab = root.querySelector('#proportionLab')
  if (!lab || attached.has(lab)) return
  attached.add(lab)
  const find = selector => lab.querySelector(selector)
  const form = find('form'), error = find('#propError')
  const status = find('#propStatus'), output = find('#propOutput')
  const inputs = ['#propBase','#propPct1','#propPct2'].map(find)
  const clear = () => {
    for (const input of inputs) input.removeAttribute('aria-invalid')
    error.textContent = status.textContent = output.textContent = ''
  }
  form.addEventListener('input', clear)
  form.addEventListener('reset', () => {
    clear()
    status.textContent = 'Exemplo restaurado. Faça uma estimativa ou calcule de novo.'
  })
  form.addEventListener('submit', event => {
    event.preventDefault()
    event.stopPropagation()
    clear()
    const numbers = inputs.map(input => parseHundredths(input.value))
    const invalid = numbers.findIndex((n,i) => n===null || (i===0 ? n===0n : n>unit))
    if (invalid >= 0) {
      inputs[invalid].setAttribute('aria-invalid','true')
      error.textContent = invalid === 0 ? 'Digite um valor de R$ 0,01 a R$ 9.999.999,99. Use vírgula para os centavos.' :
        'No percentual '+invalid+', digite de 0 a 100, sem sinal. Por exemplo, 12,5.'
      inputs[invalid].focus()
      return
    }
    const signed = i => (find('#propKind'+i).value === '-' ? -1n : 1n) * numbers[i]
    const result = successiveChanges(numbers[0],signed(1),signed(2))
    const review = explainChanges(result,find('#propEstimate').value)
    output.innerHTML = review.html
    status.textContent = review.status
  })
}
