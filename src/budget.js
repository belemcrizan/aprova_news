// Valores em centavos. A taxa está em centésimos de ponto percentual.
const maxCents=999999999n, basis=10000n
const cash=n=>'R$ '+(n/100n).toLocaleString('pt-BR')+','+String(n%100n).padStart(2,'0')
const pct=n=>String(n/100n)+(n%100n?','+String(n%100n).padStart(2,'0').replace(/0$/,''):'')+'%'
const count=n=>n.toLocaleString('pt-BR')
const amount=n=>n<0n?-n:n

export function readBudgetValue(input,kind='money'){
 const text=String(input).trim()
 if(kind==='quantity')return /^[1-9]\d{0,3}$/.test(text)?BigInt(text):null
 const pattern=kind==='rate'?/^\d{1,3}(,\d{1,2})?$/:/^(?:\d{1,7}|[1-9]\d{0,2}(?:\.\d{3}){1,2})(?:,\d{1,2})?$/
 if(!pattern.test(text))return null
 const [whole,fraction='']=text.replaceAll('.','').split(',')
 const n=BigInt(whole)*100n+BigInt(fraction.padEnd(2,'0'))
 return n>(kind==='rate'?basis:maxCents)?null:n
}

function checked(n,min=0n,max=maxCents){
 if(typeof n!=='bigint'||n<min||n>max)throw new RangeError('Confira os valores da compra.')
 return n
}

export function compareBudget({quantity,limit,payment,A,B}){
 checked(quantity,1n,9999n)
 checked(limit)
 checked(payment)
 function quote({price,rate,freight}){
   const subtotal=quantity*checked(price,1n)
   const scaled=subtotal*checked(rate,0n,basis)
   // A regra do exercício manda arredondar uma única vez o desconto sobre o lote.
   const discount=(scaled+basis/2n)/basis
   const net=subtotal-discount
   const total=net+checked(freight)
   return {price,rate,freight,subtotal,discount,rounded:scaled%basis!==0n,net,total,
     balance:limit-total,change:payment-total}
 }
 const a=quote(A),b=quote(B)
 const cheaper=a.total===b.total?'tie':a.total<b.total?'A':'B'
 const answer=a.balance<0n&&b.balance<0n?'none':cheaper
 return {quantity,limit,payment,a,b,cheaper,answer,difference:amount(a.total-b.total)}
}

const fields=[
 ['qty','Quantidade de cadernos','24','quantity'],
 ['limit','Limite do orçamento em reais','280,00'],
 ['payment','Valor entregue no caixa fictício em reais','300,00'],
 ...['A','B'].flatMap(letter=>[
   ['price'+letter,'Preço de um caderno em reais · '+letter,letter==='A'?'12,50':'12,00'],
   ['rate'+letter,'Desconto em porcentagem · '+letter,letter==='A'?'12':'5','rate'],
   ['freight'+letter,'Frete do lote em reais · '+letter,letter==='A'?'21,90':'4,90']
 ])
]

export function budgetLab(){
 const render=([id,label,initial,kind])=>`<label>${label}
   <input id="budget-${id}" type="text" inputmode="${kind==='quantity'?'numeric':'decimal'}"
     autocomplete="off" value="${initial}" aria-describedby="budgetHint budgetError">
 </label>`
 const group=(name,offset)=>`<fieldset style="min-width:0;display:grid;gap:.75rem;grid-template-columns:minmax(0,1fr)">
   <legend><strong>${name}</strong></legend>${fields.slice(offset,offset+3).map(render).join('')}
 </fieldset>`
 return `<details class="worked" id="budgetLab">
   <summary>Laboratório de compras · Frete, desconto e troco</summary>
   <p>Uma biblioteca municipal precisa de cadernos iguais. Qual proposta tem o menor custo total dentro do limite? Esta simulação de matemática é livre e sem nota.</p>
   <p>Calcule o desconto sobre o lote inteiro. Arredonde o desconto para o centavo mais próximo. Se sobrar exatamente meio centavo, arredonde para cima. Só depois inclua o frete, uma vez.</p>
   <p>Para conferir o troco, imagine também um pagamento em dinheiro no caixa. O valor entregue não altera o limite do orçamento.</p>
   <p id="budgetHint">Use reais com vírgula, como 12,50. No desconto, digite de 0 a 100 sem o símbolo. Aceitamos até duas casas decimais. A quantidade deve ser inteira.</p>
   <form novalidate style="grid-template-columns:minmax(0,1fr)">
     ${group('Dados da compra',0)}
     ${group('Proposta A',3)}
     ${group('Proposta B',6)}
     <label>Qual opção você escolheria? (opcional)
       <select id="budgetGuess">
         <option value="">Quero comparar primeiro</option>
         <option value="A">Proposta A</option>
         <option value="B">Proposta B</option>
         <option value="tie">Empate dentro do limite</option>
         <option value="none">Nenhuma cabe no limite</option>
       </select>
     </label>
     <div role="alert" id="budgetError"></div>
     <div class="actions"><button class="btn" type="submit">Comparar propostas</button>
       <button class="btn ghost" type="reset">Restaurar exemplo</button></div>
   </form>
   <p id="budgetStatus" role="status" aria-atomic="true"></p>
   <div id="budgetOutput"></div>
 </details>`
}

export function explainBudget(result,guess=''){
 const {quantity,limit,payment,a,b,answer,difference}=result
 const verdict=answer==='none'?'As duas propostas excedem o limite.':
   answer==='tie'?'Empate. As duas propostas cabem no orçamento.':
   'A proposta '+answer+' tem o menor custo e cabe no orçamento.'
 const feedback=!guess?'':guess===answer?'Sua escolha confere. ':'Reveja a base do desconto e o frete. '
 const comparison=difference===0n?'Os totais são iguais.':'A diferença entre os totais é de '+cash(difference)+'.'
 function bill(q,letter){
   const budget=q.balance<0n?'Faltam '+cash(-q.balance)+' no orçamento.':q.balance===0n?
     'O custo é igual ao limite.':'Restam '+cash(q.balance)+' do orçamento.'
   const change=q.change<0n?'O pagamento é insuficiente. Faltam '+cash(-q.change)+'.':
     q.change===0n?'O pagamento é exato. Não há troco.':'O troco é de '+cash(q.change)+'.'
   return `<h3>Proposta ${letter} · ${cash(q.total)}</h3>
     <ol>
       <li>Multiplique a quantidade pelo preço unitário. ${count(quantity)} × ${cash(q.price)} = ${cash(q.subtotal)}.</li>
       <li>Calcule ${pct(q.rate)} de ${cash(q.subtotal)}. ${q.rounded?'Arredondando ao centavo, o':'O'} desconto é de ${cash(q.discount)}.</li>
       <li>Subtraia o desconto. ${cash(q.subtotal)} − ${cash(q.discount)} = ${cash(q.net)}.</li>
       <li>Some o frete. ${cash(q.net)} + ${cash(q.freight)} = ${cash(q.total)}.</li>
     </ol>
     <p><strong>Orçamento</strong> · ${budget} Compare o limite de ${cash(limit)} com o custo de ${cash(q.total)}.</p>
     <p><strong>Caixa</strong> · ${change} ${cash(q.change<0n?q.total:payment)} − ${cash(q.change<0n?payment:q.total)} = ${cash(amount(q.change))}.</p>`
 }
 const largest=[limit,a.total,b.total].reduce((max,n)=>n>max?n:max,1n)
 const bars=[['Limite',limit],['Proposta A',a.total],['Proposta B',b.total]].map(([label,value])=>
   `<p>${label} · ${cash(value)}</p><progress aria-hidden="true" max="${largest}" value="${value}" style="height:.85rem"></progress>`).join('')
 return {
   status:feedback+verdict+' '+comparison,
   html:`<p>Compare os valores na mesma escala. Cada barra mostra a proporção em relação ao maior valor.</p>
     ${bars}${bill(a,'A')}${bill(b,'B')}
     <p><strong>Para conferir</strong> · Se houver troco, some o troco ao custo. Você deve recuperar o valor entregue. O saldo do orçamento usa outra referência, o limite.</p>`
 }
}

const bound=new WeakSet()
export function bindBudget(root){
 const lab=root.querySelector('#budgetLab')
 if(!lab||bound.has(lab))return
 bound.add(lab)
 const get=selector=>lab.querySelector(selector)
 const form=get('form'), status=get('#budgetStatus'), error=get('#budgetError'), output=get('#budgetOutput')
 function clear(){
   error.textContent=status.textContent=output.textContent=''
   for(const [name] of fields)get('#budget-'+name).removeAttribute('aria-invalid')
 }
 form.addEventListener('input',clear)
 form.addEventListener('reset',()=>{
   clear()
   status.textContent='Exemplo restaurado. Você pode comparar as propostas de novo.'
 })
 form.addEventListener('submit',event=>{
   event.preventDefault()
   event.stopPropagation()
   clear()
   const values={}
   for(const [name,label,,kind] of fields){
     const el=get('#budget-'+name),n=readBudgetValue(el.value,kind)
     if(n===null||name.startsWith('price')&&n===0n){
       el.setAttribute('aria-invalid','true')
       const hint=kind==='quantity'?'Digite um número inteiro de 1 a 9999.':
         kind==='rate'?'Digite de 0 a 100, sem o símbolo de porcentagem.':
         'Digite de '+(name.startsWith('price')?'0,01':'0')+' a 9.999.999,99. Use vírgula nos centavos.'
       error.textContent=label+' · '+hint
       el.focus()
       return
     }
     values[name]=n
   }
   const quote=letter=>({price:values['price'+letter],rate:values['rate'+letter],freight:values['freight'+letter]})
   const result=compareBudget({quantity:values.qty,limit:values.limit,payment:values.payment,A:quote('A'),B:quote('B')})
   const review=explainBudget(result,get('#budgetGuess').value)
   output.innerHTML=review.html
   status.textContent=review.status
 })
}
