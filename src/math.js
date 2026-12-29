// Material original de matemática fundamental. A interface distribui e embaralha as opções.
const num = new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 8 })
const f = v => typeof v === 'number' ? num.format(v) : String(v)
const lesson = (title, body, example, solution) => ({ title, body, example, solution })
const question = (skill, prompt, hint, explanation, key, ...distractors) => {
  const options = [f(key)], errors = ['']
  for (const [v, why] of distractors) {
    const text = f(v)
    if (options.includes(text)) continue
    options.push(text)
    errors.push(why)
    if (options.length === 5) break
  }
  if (options.length !== 5) throw new Error(`Alternativas insuficientes em ${skill} — ${prompt}`)
  return { skill, prompt, hint, explanation, options, errors, answer: 0 }
}

// Cada grupo de quatro questões visita quatro estruturas distintas. As séries de parâmetros
// percorrem as variantes sem reposição no mesmo grupo de exercícios.
function parameters(level, index, seed) {
  const v = index % 4, row = Math.floor(index / 4)
  const base = ((seed >>> 0) + 37 * level + 61 * v)
  const p = 2 + (base * 3 + row) % 7, q = 3 + (base * 13 + row) % 8
  const r = 1 + (base * 7 + row) % 9, a = 21 + (base * 13 + row) % 63
  const b = 21 + (base * 17 + row) % 52
  return { v, p, q, r, a, b }
}

function roman(n) {
  let s = ''
  for (const [value, sign] of [[1000,'M'],[900,'CM'],[500,'D'],[400,'CD'],[100,'C'],[90,'XC'],[50,'L'],[40,'XL'],[10,'X'],[9,'IX'],[5,'V'],[4,'IV'],[1,'I']]) {
    while (n >= value) { s += sign; n -= value }
  }
  return s
}

const numeracao = {
  objective: 'Ler e escrever números, localizar inteiros, interpretar registros romanos e reconstruir os limites de um valor arredondado.',
  sections: [
    lesson('Da contagem ao valor posicional',
      'Uma unidade representa um objeto. Dez unidades formam uma dezena, dez dezenas formam uma centena e dez centenas formam um milhar. Leia as casas da direita para a esquerda. O zero mantém a posição das demais.',
      'Que número representa quatro milhares, zero centenas, três dezenas e seis unidades?',
      'Some 4.000 + 0 + 30 + 6 = 4.036. Leia “quatro mil e trinta e seis”. A ausência de centenas exige o zero entre 4 e 3. Confira separando o grupo dos milhares.'),
    lesson('Comparação, ordem e vizinhança',
      'Nos naturais, a sequência começa em zero. O sucessor fica uma unidade à direita. Entre inteiros, inclusive negativos, o antecessor fica uma unidade à esquerda. Em dois naturais com igual quantidade de casas, compare da esquerda até o primeiro dígito diferente.',
      'Qual é o menor entre 5.099 e 5.109? Qual é seu sucessor?',
      'Os milhares empatam. Na casa das centenas, 0 é menor que 1. Portanto, 5.099 vem primeiro. Avançar uma posição leva a 5.100, pois as nove unidades e as nove dezenas completam uma centena.'),
    lesson('Inteiros na reta numérica',
      'A reta cresce para a direita. Entre negativos, está mais à direita aquele que fica mais perto de zero. O módulo é a distância até zero. Para cruzar zero, some as distâncias de cada lado. Para contar posições incluindo as pontas, acrescente uma à distância.',
      'Quantos andares um elevador percorre do −3 ao 5? Quantas posições encontra se contarmos origem e destino?',
      'São três movimentos até zero e cinco depois dele. A distância é 8. Os andares visitados são −3, −2, −1, 0, 1, 2, 3, 4 e 5. Há nove posições.'),
    lesson('Leitura de registros romanos',
      'I, V, X, L, C, D e M valem 1, 5, 10, 50, 100, 500 e 1.000. Na escrita convencional, IV, IX, XL, XC, CD e CM formam pares subtrativos. Leia esses pares como blocos antes de somar. A repetição de I, X, C ou M se limita a três seguidas na escrita usual até 3.999.',
      'Um volume tem o número MCMXLIV. Que número é esse?',
      'Separe M + CM + XL + IV. Os blocos valem 1.000 + 900 + 40 + 4 = 1.944. Na volta, decompor 1.944 nesses quatro blocos recupera a inscrição.'),
    lesson('Arredondar e desfazer um arredondamento',
      'Para números positivos, nas questões deste módulo a metade sobe. Escolha a ordem pedida e observe a casa imediatamente à direita. De zero a quatro mantenha a ordem. De cinco a nove aumente uma unidade dessa ordem. Zere as casas inferiores e evite arredondamentos intermediários.',
      'Um relatório exibe 2.700 registros após arredondamento à centena. Quais contagens inteiras são possíveis?',
      'O limite inferior é 2.650, ponto médio que sobe para 2.700. O próximo empate ocorre em 2.750 e já sobe para 2.800. O intervalo permitido vai de 2.650 a 2.749, com 100 valores.'),
    lesson('Restrições simultâneas',
      'Traduza cada informação em uma condição e teste-as em conjunto. “Acima de” exclui a ponta. “Pelo menos” inclui a ponta. Ao trocar algarismos, reconstrua o valor de cada posição antes de comparar.',
      'Uma contagem arredondada à centena deu 800. O registro mostra que era superior a 810 e terminava em 7. Qual é o maior valor possível?',
      'O intervalo inicial é de 750 a 849. O limite estrito reduz a faixa a 811 até 849. Os candidatos terminam em 7 e o último é 847. O próximo seria 857, que arredonda para 900.')
  ],
  trap: 'Distinga o algarismo de seu valor, as posições dos intervalos e o número exato da estimativa. Teste as duas pontas de qualquer faixa.',
  make(level, index, seed) {
    const {v, p, q, r, a, b} = parameters(level, index, seed)
    const k = 100 * a
    if (level === 1) {
      if (v === 0) {
        const n = 100*p + 10*((p+r)%10) + (p+1+r%8)%10
        return question('Valor posicional', `Quanto vale o algarismo ${p} no número ${n}?`, 'Localize a casa ocupada pelo algarismo.', `O ${p} ocupa a casa das centenas. São ${p} grupos de 100, ou ${100*p}.`, 100*p,
          [p,'Esse é o algarismo isolado. Conte quantas centenas ele representa.'], [10*p,'Essa seria a contribuição em dezenas. Há duas casas à direita.'], [1000*p,'Um milhar teria três casas à direita. Aqui há duas.'], [n,'Esse é o total. Isole a parcela da centena.'])
      }
      if (v === 1) return question('Sucessor', `Qual é o inteiro imediatamente depois de ${a} na ordem crescente?`, 'Avance uma unidade na reta.', `${a} + 1 = ${a+1}. O sucessor é o próximo inteiro.`, a+1,
        [a-1,'Esse é o antecessor. Avance para a direita.'],[a,'Esse é o início. Dê um passo.'],[a+2,'Esse valor pula um inteiro. Dê apenas um passo.'],[a+10,'Aumentar a dezena avança dez unidades. Procure o vizinho imediato.'])
      if (v === 2) {
        const n = 10*p+r
        return question('Dezenas e unidades', `Um conjunto tem ${p} dezenas e ${r} unidades soltas. Quantas unidades há ao todo?`,'Cada dezena vale dez unidades.', `Converta ${p} dezenas em ${10*p} unidades e some ${r}. O total é ${n}.`,n,
          [p+r,'Somar os algarismos ignora o tamanho de cada dezena. Multiplique as dezenas por dez.'],[10*p,'Faltam as unidades soltas. Acrescente-as.'],[100*p+r,'Isso representa centenas. Cada grupo tem dez unidades.'],[n*10,'Esse deslocamento aumenta todas as casas. Só o primeiro grupo representa dezenas.'])
      }
      const z = 10*p+9
      return question('Ordem dos naturais', `Entre estas quantidades de fichas de um arquivo com capacidade de ${a+100}, qual é a menor?`, 'Compare as dezenas antes das unidades.', `${z} ainda tem ${p} dezenas. Os demais já atingiram pelo menos ${p+1} dezenas.`,z,
        [z+1,'O número terminado em zero já passou para a próxima dezena.'],[z+3,'Unidades pequenas não compensam uma dezena maior. Compare a primeira casa.'],[z+8,'Compare primeiro as dezenas. Esta opção já avançou uma dezena.'],[z+11,'Este valor está acima de todos os demais. A pergunta pede o menor.'])
    }
    if (level === 2) {
      if (v === 0) {
        const w = ['zero','um','dois','três','quatro','cinco','seis','sete','oito','nove']
        return question('Leitura por extenso', `Escreva em algarismos “${w[p]} mil e ${w[r]}”.`,'Reserve três casas para o grupo após os milhares.', `São ${p} milhares e ${r} unidades. As centenas e dezenas ficam zeradas. O número é ${f(p*1000+r)}.`,p*1000+r,
          [p*100+r,'Aqui o primeiro grupo vale centenas. Reserve três casas depois dos milhares.'],[p*1000+r*10,'As últimas unidades foram deslocadas para as dezenas. Mantenha-as à direita.'],[p*1000+r*100,'O último grupo representa unidades. Verifique onde ficam as centenas vazias.'],[p*10+r,'Juntar os algarismos diretamente apaga as casas vazias. Preencha-as com zero.'])
      }
      if (v === 1) return question('Ordem entre negativos', `Qual dos saldos negativos oferecidos está mais próximo de zero, se o limite inferior é −${a+32}?`,'Na parte negativa, mover-se para a direita aproxima de zero.', `A partir de −${a}, os demais pontos ficam à esquerda. O maior é −${a}.`,-a,
        [-a-1,'Um passo à esquerda diminui o valor. Compare as distâncias até zero.'],[-a-2,'A distância aumentou duas unidades. Entre negativos, busque a menor distância até zero.'],[-a-10,'Um módulo maior aqui indica um ponto mais à esquerda. Procure o maior inteiro.'],[-a-20,'Esse é o menor dos cinco. Inverta a ordem dos módulos ao comparar negativos.'])
      if (v === 2) {
        const z = 10*(p+10*(r%3)) + [4,9][r%2], d=z%10
        return question('Numerais romanos', `Um documento traz o capítulo ${roman(z)}. Qual é seu número no sistema decimal?`, 'Leia os dois símbolos finais como um par.', `${roman(z-d)} vale ${z-d}. O bloco ${roman(d)} vale ${d}. Juntos, indicam ${z}.`, z,
          [z+2,'Somar todos os símbolos ignora o I anterior ao símbolo maior. Subtraia-o nesse par.'],[z+1,'O I à esquerda do último símbolo reduz uma unidade.'],[z-d,'Falta o último bloco. Converta o par final.'],[z-d+1,'O último par tem dois símbolos. Leia-os juntos.'])
      }
      const t=10*a+r
      const nearest=10*a+(r>=5?10:0)
      return question('Arredondamento', `Arredonde ${t} à dezena mais próxima, levando a metade para cima.`,'Observe a unidade, imediatamente à direita das dezenas.', `A unidade é ${r}. Como ela é ${r>=5?'pelo menos cinco':'menor que cinco'}, a resposta é ${nearest}.`,nearest,
        [nearest===10*a ? 10*a+10 : 10*a,'Essa é a outra dezena vizinha. Compare a unidade com cinco.'], [t,'O resultado deve terminar em zero. Observe a ordem solicitada.'],[nearest+10,'Esse valor passa uma dezena do resultado. Use apenas os vizinhos do número original.'],[nearest-10,'Esse valor está uma dezena abaixo do resultado. Confira os dois vizinhos.'],[nearest+20,'Essa estimativa avança duas dezenas além da mais próxima.'])
    }
    if (level === 3) {
      if (v === 0) return question('Distância na reta', `Um elevador parte do andar −${p} e vai ao ${a}º, passando pelo zero. Quantos intervalos entre andares percorre?`,'Separe o percurso na origem.', `Do andar −${p} até zero são ${p} intervalos. Depois são ${a}. Ao todo, ${p+a}.`,p+a,
        [a-p,'Subtrair as distâncias serve para pontos do mesmo lado. O percurso cruza zero.'],[a+p+1,'Esse total inclui as duas posições extremas. Conte somente deslocamentos.'],[a,'Esse é o trecho após o zero. Inclua o trecho inicial.'],[p,'Esse é o trecho até o zero. O destino está acima dele.'])
      if (v === 1) {
        const lead = 1 + p, unit = (lead+r)%10
        const n = 1000*lead+100*unit+10*lead+unit
        return question('Ordens repetidas', `Em ${f(n)}, qual é a soma dos valores posicionais das duas ocorrências do algarismo ${lead}?`,'Localize a primeira e a terceira casas a partir da esquerda.', `A contribuição em milhares é ${f(1000*lead)} e a das dezenas é ${10*lead}. Somam ${f(1010*lead)}.`,1010*lead,
          [2*lead,'Somar os dois algarismos ignora suas posições.'],[1000*lead,'A contribuição da dezena também conta.'],[1001*lead,'A segunda ocorrência está nas dezenas. Multiplique-a por dez.'],[1100*lead,'A segunda ocorrência está imediatamente à esquerda das unidades. Seu peso é dez e não cem.'])
      }
      if (v === 2) {
        const n = k + 40 + r + (q%2)*10
        return question('Estimativa direta', `Um setor registrou ${f(n)} atendimentos. Qual número deve publicar se arredondar diretamente à centena, com metade para cima?`,'Separe os dois últimos algarismos e compare-os com 50.', `O excesso sobre ${f(k)} é ${n-k}. Ele ${n-k>=50?'atinge':'fica abaixo de'} 50. A centena escolhida é ${f(n-k>=50?k+100:k)}.`,n-k>=50?k+100:k,
         [n-k>=50?k:k+100,'Essa é a outra centena vizinha. Compare o excesso com 50, sem arredondar primeiro à dezena.'],[n,'A contagem exata ainda guarda unidades. A publicação exige centenas.'],[10*Math.round(n/10),'Este é um arredondamento às dezenas. Observe a casa seguinte.'],[k+200,'O vizinho superior está só 100 acima da centena inicial.'])
      }
      const n = 100*p+90+r
      return question('Registros consecutivos', `O último volume catalogado é ${roman(n)}. Qual é o número decimal do volume seguinte, sem saltos?`,'Converta centenas, dezenas e unidades antes de avançar.', `${roman(100*p)} + XC + ${roman(r)} representa ${100*p} + 90 + ${r} = ${n}. O seguinte é ${n+1}.`,n+1,
       [n,'Esse é o volume já catalogado. Avance uma unidade.'],[n-1,'Esse é o antecessor. A sequência é crescente.'],[n+21,'Ler XC como 110 soma X e C. O menor símbolo à esquerda indica subtração.'],[n+11,'O X anterior a C reduz dez unidades. Não descarte esse X.'])
    }
    if (v === 0) {
      const center = k + 1000, lo = center-50, hi = center+49, cut = center-p*3
      if(level===4) return question('Inverter um arredondamento', `O total inteiro de inscrições, arredondado à centena com metade para cima, foi ${f(center)}. Qual o maior total real possível?`,'Determine qual seria o primeiro total arredondado à próxima centena.', `${f(center+50)} já sobe para ${f(center+100)}. Logo, o maior total aceito é ${f(hi)}.`,hi,
        [hi+1,'O ponto médio superior já arredonda para a próxima centena.'],[lo,'Esse é o extremo inferior. Busque o último valor aceito.'],[center,'Esse é o valor publicado. Há inteiros maiores ainda dentro da faixa.'],[center+99,'A faixa troca de centena no ponto médio. Não espere completar mais 100.'])
      const min=cut+1, end=hi-(level>=6?q:0), units=p-1
      const first=min+((units-min%10+10)%10), last=end-((end%10-units+10)%10)
      const count=(last-first)/10+1
      if(level===5) return question('Interseção de limites', `O total inteiro divulgado como ${f(center)} foi arredondado à centena, com metade para cima. A contagem real foi superior a ${f(cut)}. Quantos totais são possíveis?`,'Transforme o arredondamento em intervalo e retire o extremo proibido pelo relatório.', `O intervalo vai de ${f(lo)} a ${f(hi)}. A restrição eleva o início a ${f(min)}. Incluindo as duas pontas restantes, há ${hi-min+1} valores.`,hi-min+1,
        [hi-min,'A diferença entre as pontas conta intervalos. Inclua também o primeiro total.'],[hi-min+2,'O limite inferior informado é estrito. O valor citado fica de fora.'],[100,'A faixa completa de arredondamento é maior. Aplique a restrição adicional.'],[center-cut,'O número publicado fica no centro da faixa. Considere também os totais acima dele.'])
      if(level===6) return question('Limites e algarismo final', `Um contador inteiro arredondou para ${f(center)} à centena, com metade para cima. O registro real era maior que ${f(cut)} e terminava em ${units}. Qual é o menor total possível?`,'Combine o início da faixa com o limite estrito e só depois examine as unidades.', `A faixa começa em ${f(lo)}, mas o primeiro inteiro permitido pelo limite é ${f(min)}. Avançando até a primeira unidade ${units}, chegamos a ${f(first)}. O candidato anterior, ${f(first-10)}, fica fora.`,first,
        [first-10,'O algarismo confere, mas este total não ultrapassa o corte.'],[first+10,'Esse também termina corretamente. Há uma possibilidade dez unidades menor.'],[hi,'O teto do intervalo não identifica o menor total com o final exigido.'],[lo,'Essa é a borda do arredondamento. O relatório exige um total maior.'])
      return question('Auditoria de contagens', `O painel exibe ${f(center)} registros, arredondados à centena com metade para cima. A contagem real inteira supera ${f(cut)}, termina em ${units} e continuaria exibindo o mesmo total se fossem incluídos mais ${q} registros. Quantos valores iniciais são possíveis?`,'Reduza o teto pelo acréscimo previsto. Procure o primeiro e o último final permitido.', `A faixa original é de ${f(lo)} a ${f(hi)}. O corte e o acréscimo limitam o início a ${f(min)} e o fim a ${f(end)}. Os candidatos vão de ${f(first)} a ${f(last)}, de dez em dez. Há (${f(last)} − ${f(first)}) ÷ 10 + 1 = ${count}.`,count,
        [count-1,'Faltou incluir o primeiro candidato. Conte as duas pontas.'],[count+1,'Um candidato adicional ficaria abaixo do corte ou ultrapassaria o teto após o acréscimo.'],[end-min+1,'Essa contagem inclui todas as terminações. Só uma unidade final é permitida.'],[10,'São dez candidatos antes das restrições. Recalcule ambos os extremos.'])
    }
    if (v===1) {
      const block = 1000*p, left=block-a, right=block+b
      const old = a+b+1, cost = 3*a + 4*(b+1)
      const prefix=`As fichas de ${f(left)} a ${f(right)}, inclusive, são numeradas sem saltos.`
      if(level===4) return question('Intervalo fechado',`${prefix} Quantas fichas há?`,'Inclua também a etiqueta inicial.',`A diferença é ${right-left}. Somando a posição inicial, obtemos ${old} fichas.`,old,
        [old-1,'A diferença conta passagens. Inclua a primeira ficha.'],[old-2,'Essa seria a quantidade excluindo as duas pontas.'],[a,'Esse trecho termina antes da mudança de milhar. Complete a faixa.'],[b+1,'Esse trecho começa na mudança de milhar. Conte também os números anteriores.'],[old+1,'Acrescentar uma posição à diferença já inclui as duas pontas.'])
      const lower=1000-a,upper=1000+b
      const extra=level===7 ? 2*p+1 : 0
      const out=level>=6 ? 2*r : 0
      const loss=3*out, total=cost-loss+4*extra
      const txt=`Uma gráfica imprime os números inteiros de ${lower} a ${f(upper)}, inclusive, sem zeros iniciais nem separadores.${out?` Os ${out} primeiros números são descartados antes da impressão.`:''}${extra?` Os últimos ${extra} aparecem duas vezes cada, os demais uma vez.`:''} Quantos algarismos serão impressos?`
      return question('Mudança de ordem na numeração',txt,'Separe os números até 999 dos que começam em 1.000. Conte as cópias efetivamente impressas.',`Há ${a-out} etiquetas de três algarismos e ${b+1+extra} de quatro. A conta é 3 × ${a-out} + 4 × ${b+1+extra} = ${total}. O número 1.000 já usa quatro casas.`,total,
        [total-4,'Ficou de fora uma etiqueta de quatro algarismos. Inclua o próprio 1.000.'],[total+1,'Atribuir quatro algarismos a 999 acrescenta uma casa. Confira a fronteira.'],[3*(old-out+extra),'Os números desde 1.000 ocupam quatro casas, uma a mais que os anteriores.'],[4*(old-out+extra),'Os números abaixo de 1.000 ocupam só três casas.'],[total+4,'Verifique se uma etiqueta de quatro casas foi inserida a mais.'])
    }
    if(v===2) {
      const d = 2*p+9, low = -a, high = b, end = -r, stop = level>=5 ? -d : 0
      const first = high-low, second=high-stop, third=level>=6?Math.abs(end-stop):0
      const sum=first+second+third
      const final=level>=6?end:stop
      const extra=level===7 ? p+1 : 0
      const text=`Um marcador parte de ${low}, vai a ${high} e volta até ${stop}.${level>=6?` Em seguida, move-se diretamente até ${end}.`:''}${extra?` Por fim, repete ${extra} vezes o trajeto de ${final} até zero e de volta a ${final}.`:''} Qual é a distância total percorrida na reta?`
      return question('Trajetos e sentidos', text,'Registre a distância absoluta de cada trecho. Um retorno também conta.',`A ida mede ${first} e a volta mede ${second}.${level>=6?` Entre ${stop} e ${end} são ${third} unidades.`:''}${extra?` Cada ida e volta adicional mede ${2*r} unidades, em ${extra} repetições.`:''} O percurso total é ${sum+2*extra*r}.`,sum+2*extra*r,
        [Math.abs(final-low),'Essa é a distância entre partida e chegada. Some cada deslocamento intermediário.'],[first,'A primeira ida é só uma parte. Inclua os movimentos seguintes.'],[sum+2*extra*r+1,'Contar posições inclusive acrescenta um ponto. Meça apenas os deslocamentos.'],[sum+2*extra*r-2*a,'O trecho inicial cruza zero. Some a distância negativa em módulo.'],[sum+2*extra*r-1,'Meça os intervalos entre pontos sem retirar o último passo.'])
    }
    const hundreds=8-p, units=p+1, tens=1+(b%8)
    const base=(q%7+2)*1000, original=base+100*hundreds+10*tens+units
    const reversed=base+100*units+10*tens+hundreds
    const diff=Math.abs(reversed-original)
    const extra=level>=6 ? 10*r : 0
    const z = level===7 ? 10:1
    const value=diff*z+extra
    if(level===4) return question('Troca de algarismos',`Em ${f(original)}, troque os algarismos das centenas e das unidades. Qual número resulta?`,'Mantenha milhares e dezenas iguais.', `A nova centena é ${units}, a dezena continua ${tens} e a unidade é ${hundreds}. O novo número vale ${f(reversed)}.`,reversed,
      [original,'A centena e a unidade devem mudar de lugar.'],[reversed+10,'A dezena foi aumentada. Ela permanece a mesma.'],[reversed-10,'A dezena foi diminuída. Verifique a segunda posição da direita.'],[reversed+1000,'A troca não alcança a casa dos milhares.'])
    return question('Efeito da troca de posições',`Do número ${f(original)}, obtenha outro trocando centenas e unidades.${level===7?' Multiplique ambos por dez.':''}${extra?` Acrescente ${extra} ao maior dos dois valores obtidos.`:''} Qual a diferença positiva entre os resultados finais?`,'Faça a troca antes de calcular a diferença. Uma centena vale cem unidades.', `Antes das alterações adicionais, a distância entre ${f(original)} e ${f(reversed)} é ${diff}.${z===10?' Multiplicar ambos por dez multiplica a distância por dez.':''}${extra?` Somar ${extra} ao maior amplia a diferença na mesma medida.`:''} A diferença final é ${f(value)}.`,value,
      [Math.abs(units-hundreds)*100*z+extra,'A casa das unidades também muda. Desconte o efeito da troca na unidade.'],[Math.abs(units-hundreds)*101*z+extra,'As duas casas variam em sentidos opostos. A diferença de pesos é 100 menos 1.'],[Math.abs(units-hundreds)*z+extra,'A diferença dos algarismos precisa ser ponderada pela troca de casas.'],[reversed*z+extra,'Esse é um número transformado. Subtraia os dois resultados em ordem decrescente.'])
  }
}


const operacoes = {
  objective: 'Escolher as quatro operações, reconhecer a prioridade em expressões e conferir contagens por um caminho independente.',
  sections: [
    lesson('Juntar, retirar e comparar',
      'Some para reunir partes disjuntas. Subtraia para achar o que saiu, o que falta ou a diferença entre dois totais. Escreva o que cada número representa antes de escolher a operação. Em colunas, alinhe unidades com unidades.',
      'Havia 38 fichas. Entraram 17 e saíram 24. Quantas restaram?',
      'Na entrada, 38 + 17 = 55. Após a saída, 55 − 24 = 31. Verifique remontando o estoque inicial com 31 + 24 − 17 = 38.'),
    lesson('Grupos iguais e resto',
      'Multiplicar reúne grupos iguais. A divisão pode repartir um total ou medir quantos grupos cabem nele. Em uma divisão de naturais por um inteiro positivo, o total é divisor × quociente + resto. O resto deve ser menor que o divisor. A divisão por zero é indefinida.',
      'Há 53 processos e cabem oito por pasta. Quantas pastas ficam completas e quantas são necessárias?',
      'Seis pastas completas guardam 48 processos. Sobram cinco, pois 53 = 8 × 6 + 5. Para guardar todos, reserve uma sétima pasta. Se o resto fosse zero, ela seria dispensável.'),
    lesson('Cálculo mental e propriedades',
      'Na soma e na multiplicação você pode trocar a ordem ou reagrupar os termos. Somar zero e multiplicar por um preservam o número. A distributiva permite multiplicar cada parte de uma soma ou diferença. Na subtração e na divisão, trocar a ordem pode mudar o resultado.',
      'Como calcular 19 × 24 sem montar uma conta longa?',
      'Escreva 19 como 20 − 1. Então 19 × 24 = 20 × 24 − 1 × 24 = 480 − 24 = 456. Confira com 19 × 12 = 228 e dobre.'),
    lesson('Prioridade e sinais',
      'Resolva primeiro os agrupamentos internos. Multiplicação e divisão têm a mesma prioridade e seguem da esquerda para a direita. Depois trate soma e subtração também da esquerda para a direita. Em produtos e divisões, sinais iguais dão positivo e sinais diferentes dão negativo.',
      'Calcule 48 ÷ (5 + 3) × 2 − 7.',
      'Resolva 5 + 3 = 8. Faça 48 ÷ 8 = 6 e depois 6 × 2 = 12. Finalmente, 12 − 7 = 5. O produto 8 × 2 só viria primeiro se estivesse agrupado no divisor.'),
    lesson('Operações inversas',
      'Para recuperar uma entrada desconhecida, desfaça a última transformação primeiro. A soma desfaz a subtração. A divisão por um fator diferente de zero desfaz a multiplicação por esse fator.',
      'Um valor foi triplicado, recebeu 12 e foi dividido por quatro. O resultado foi 21. Qual era o valor?',
      'Volte de 21 para 84 multiplicando por quatro. Retire 12 e obtenha 72. Divida por três e obtenha 24. Confira com (3 × 24 + 12) ÷ 4 = 21.'),
    lesson('Contagem sem duplicação',
      'Some categorias que não se sobrepõem. Multiplique escolhas sucessivas quando cada opção de uma etapa admite a mesma quantidade de continuações. Para dois grupos com membros em comum, retire uma vez a interseção contada em dobro.',
      'Em 80 inscrições, 47 escolheram a oficina A e 39 escolheram B. Vinte escolheram ambas. Quantas ficaram sem oficina?',
      'As oficinas reúnem 47 + 39 − 20 = 66 pessoas distintas. Restam 80 − 66 = 14. Confira separando em 27 apenas de A, 19 apenas de B, 20 nas duas e 14 em nenhuma.')
  ],
  trap: 'Leia se a pergunta pede grupos completos, unidades restantes ou recipientes para o total. Em expressões, respeite os agrupamentos e confira com a operação inversa.',
  make(level,index,seed) {
    const {v,p,q,r,a,b} = parameters(level,index,seed)
    const ask = (...args) => ({ ...question(...args), topicId: level >= 5 || (level===3 && v>=2) ? 'D08.M02.T02' : 'D08.M02.T01' })
    if(level===1) {
      const total=a+q
      if(v===0) return ask('Reunir quantidades', `Havia ${a} livros e chegaram mais ${q}. Quantos há agora?`,'As duas parcelas permanecem na estante.', `A quantidade cresceu. Somando ${a} + ${q}, obtemos ${total} livros.`,total,
        [a-q,'Isso seria uma retirada. Os novos livros foram acrescentados.'],[a,'Inclua a entrega no estoque anterior.'],[q,'Essa é só a entrega. Considere também o estoque anterior.'],[a*q,'A entrega tem uma única quantidade. Não há várias estantes iguais.'])
      if(v===1) return ask('Retirar quantidades', `Uma equipe recebeu ${a} pedidos e encerrou ${q}. Quantos pedidos seguem pendentes?`,'Identifique a parte retirada do total.', `Permanecem ${a} − ${q} = ${a-q} pedidos. Conferindo, ${a-q} + ${q} = ${a}.`,a-q,
        [a+q,'Os pedidos encerrados já estavam no total. Retire-os.'],[q,'Essa é a parte encerrada. A pergunta pede o restante.'],[a,'O total inicial ainda inclui os pedidos encerrados.'],[a-q+1,'Isso deixa um dos pedidos encerrados entre os pendentes. Refaça a subtração.'])
      const g=p, h=q+7
      if(v===2) return ask('Multiplicação',`Cada uma de ${g} caixas contém ${h} envelopes. Quantos envelopes estão nas caixas?`,'Cada caixa repete a mesma quantidade.',`Reúna ${g} grupos de ${h}. O produto é ${g} × ${h} = ${g*h} envelopes.`,g*h,
        [g+h,'Somar a quantidade de caixas ao conteúdo de uma mistura unidades. Multiplique grupos pelo tamanho.'],[h,'Este é o conteúdo de uma caixa. Considere todas.'],[(g+1)*h,'Há uma caixa extra no cálculo. Confira o número de grupos.'],[g*(h-1),'Cada grupo ficou com um envelope a menos. Verifique o conteúdo por caixa.'])
      return ask('Divisão exata',`Distribua ${g*h} chaves igualmente entre ${g} responsáveis. Quantas chaves recebe cada pessoa?`,'Procure o fator que multiplicado pelo número de pessoas reproduz o total.',`A divisão é ${g*h} ÷ ${g} = ${h}. Confira multiplicando ${h} por ${g}.`,h,
        [g,'Este é o número de pessoas. Divida o total por ele.'], [g*h,'Esse total ainda precisa ser repartido em partes iguais.'],[g*h-g,'Isso deixa apenas uma chave entregue a cada pessoa. Continue a distribuição.'],[g*h+g,'Os responsáveis não são chaves adicionais. Separe as unidades.'])
    }
    if(level===2) {
      if(v===0) return ask('Comparação por diferença',`A unidade Norte recebe ${a+p} visitas e a Sul recebe ${a}. Quantas visitas a Sul precisa receber a mais para empatar?`,'Complete o menor valor até chegar ao maior.',`A diferença é ${a+p} − ${a} = ${p} visitas. Somando ${p} à unidade Sul, as duas empatam.`,p,
        [2*a+p,'Essa é a soma das visitas. Compare os dois totais.'],[a,'Esse é o movimento atual da unidade Sul. Identifique o acréscimo.'],[a+p,'Esse é o alvo final. Desconte as visitas já feitas.'],[p+1,'Isso ultrapassaria a unidade Norte em uma visita. O pedido é empatar.'])
      if(v===1) return ask('Cálculo mental',`Quanto vale ${a} × 99?`,'Substitua 99 por uma diferença envolvendo 100.',`Como 99 = 100 − 1, obtenha ${f(100*a)} − ${a} = ${f(99*a)}.`,99*a,
        [100*a,'Você chegou ao múltiplo de 100. Retire um grupo inteiro.'],[100*a-1,'Subtrair uma unidade do produto é diferente de retirar um grupo inteiro.'],[101*a,'Esse valor usa 100 + 1. O fator está abaixo de 100.'],[90*a,'O fator 90 deixa nove grupos de fora. Complete até 99.'])
      if(v===2) return ask('Inversão de uma operação',`Depois de distribuir ${q} senhas, restaram ${a}. Quantas havia antes da distribuição?`,'Volte do saldo final ao inicial.',`A operação inversa da saída é a soma. Havia ${a} + ${q} = ${a+q} senhas.`,a+q,
        [a-q,'Essa conta retira as senhas uma segunda vez. Reconstrua o total anterior.'],[a,'Inclua também as senhas entregues.'],[q,'Esse é o volume entregue. As senhas restantes também existiam inicialmente.'],[a*q,'A pergunta junta duas partes. Não há grupos repetidos.'])
      const d = q+9, t = d*p+r
      return ask('Resto',`Quantas unidades sobram após formar o maior número de grupos completos de ${d} unidades com ${t} peças?`,'Tente o maior múltiplo do tamanho do grupo que cabe no total.', `Como ${t} = ${d} × ${p} + ${r} e ${r} é menor que ${d}, o resto é ${r}.`,r,
        [d,'O resto deve ser menor que o tamanho de um grupo.'],[d*p,'Essas peças já foram agrupadas. Retire-as do total.'],[d+r,'Ainda cabe um grupo inteiro nesse resto.'],[t,'Retire os grupos completos antes de contar as sobras.'])
    }
    if(level===3) {
      if(v===0) return ask('Prioridade',`Calcule ${a} + ${q} × ${p} − ${r}.`,'Resolva o produto antes das adições e subtrações.',`O produto vale ${q*p}. Agora faça ${a} + ${q*p} − ${r} = ${a+q*p-r}.`,a+q*p-r,
       [(a+q)*p-r,'Somar primeiro colocaria a soma dentro de parênteses.'],[a+q*p,'O último termo também deve ser subtraído.'],[a+q*p+r,'O último sinal indica retirada.'],[a+q*(p-r),'O fator antes da subtração não multiplica o último termo.'])
      if(v===1) return ask('Divisão e multiplicação',`Qual o valor de ${a*q} ÷ ${q} × ${p} + ${r}?`,'Operações de mesma prioridade seguem a ordem da esquerda para a direita.',`A divisão inicial dá ${a}. Multiplique por ${p} e depois some ${r}. O resultado é ${a*p+r}.`,a*p+r,
        [a+p+r,'Após a divisão, ainda há uma multiplicação.'],[a*p,'Resta acrescentar o último termo.'],[a*(p+r),'O sinal de adição está fora do produto.'],[a*p-r,'O termo final é positivo.'])
      const h=a, g=q+2, rem=1+(r%(g-1)), total=h*g+rem
      if(v===2) return ask('Capacidade mínima',`Há ${total} fichas. Cada pasta comporta no máximo ${g}. Qual o menor número de pastas que acomoda todas?`,'Separe as pastas completas e teste se há uma sobra.',`Com ${h} pastas cabem ${g*h} fichas. Sobram ${rem}, que cabem em mais uma. São ${h+1} pastas.`,h+1,
        [h,'Essas pastas comportam apenas os grupos completos. A sobra também precisa de lugar.'],[rem,'Este é o número de fichas soltas. A pergunta pede pastas.'],[h+2,'A sobra cabe em uma única pasta. Confira o mínimo.'],[h-1,'Faltaria até uma pasta completa antes de acomodar as fichas soltas.'])
      return ask('Contagem por etapas', `Um código combina uma entre ${h} unidades, um entre ${g} setores por unidade e um entre ${p} turnos por setor. Quantos códigos diferentes existem?`,'Para cada unidade, conte todos os pares de setor e turno.',`Por unidade são ${g} × ${p} = ${g*p} pares. Para ${h} unidades há ${f(h*g*p)} códigos.`,h*g*p,
        [h+g+p,'Somar as escolhas conta alternativas separadas. Cada código combina as três etapas.'],[h*g,'Falta distinguir os turnos de cada setor.'],[g*p,'Esses pares atendem a uma unidade. Multiplique pela quantidade de unidades.'],[h*g+p,'Cada par de unidade e setor permite todos os turnos.'],[h*g*(p+1),'Conte os turnos permitidos, sem criar uma opção vazia.'])
    }
    if(level===4) {
      if(v===0) {
        const n=a*p+q
        return ask('Desfazer uma sequência',`Um número foi multiplicado por ${p}. Somaram-se ${q} ao produto e, em seguida, dobrou-se o total. O resultado foi ${2*n}. Qual era o número?`,'Desfaça as três mudanças na ordem inversa.',`A metade de ${2*n} é ${n}. Subtraindo ${q}, obtemos ${a*p}. Dividindo por ${p}, recuperamos ${a}.`,a,
          [n,'A divisão por dois desfaz apenas a última transformação.'],[a*p,'O valor anterior à soma ainda é um produto. Desfaça a multiplicação.'],[a+q,'A parcela somada também deve ser retirada na ordem inversa.'],[2*a,'O dobro final precisa ser desfeito antes das demais operações.'],[a-q,'A parcela adicional já foi removida. Não a retire duas vezes.'])
      }
      if(v===1) {
        const d=p+2, rem=1+r%(d-1), t=d*a+rem
        return ask('Reconstruir o dividendo',`Em uma divisão euclidiana, o divisor é ${d}, o quociente é ${a} e o resto é ${rem}. Qual é o dividendo?`,'Multiplique a quantidade de grupos pelo tamanho e inclua a sobra.', `O total é ${d} × ${a} + ${rem} = ${t}. O resto é menor que ${d}, como exige a divisão euclidiana.`,t,
          [d*a,'O produto cobre apenas os grupos completos.'],[d*a-rem,'O resto estava fora dos grupos. Some-o ao produto.'],[d*(a+rem),'O resto já conta unidades soltas. Evite multiplicá-lo pelo divisor.'],[a+d+rem,'A quantidade de grupos e o tamanho de cada um devem ser multiplicados antes da soma.'])
      }
      if(v===2) return ask('Sinais e parênteses',`Calcule ${a} − [${q} − (${q+p})] × ${r+1}.`,'Comece pelo conteúdo do colchete e observe o sinal do produto.',`O colchete vale −${p}. O produto vale −${p*(r+1)}. Subtrair esse valor dá ${a} + ${p*(r+1)} = ${a+p*(r+1)}.`,a+p*(r+1),
       [a-p*(r+1),'O colchete é negativo. Subtrair um negativo aumenta o valor.'],[(a+p)*(r+1),'A multiplicação se aplica apenas ao colchete.'],[a+p,'O conteúdo do colchete ainda deve ser multiplicado.'],[a-(q+q+p)*(r+1),'A diferença no colchete não é uma soma. Confira o sinal interno.'])
      const u=a+q, w=b+q
      return ask('Sobreposição', `Dos inscritos, ${u} pediram o guia impresso e ${w} o digital. Exatamente ${q} pediram ambos. Quantas pessoas pediram ao menos uma versão?`,'Procure as pessoas contadas duas vezes.', `A soma dos dois grupos inclui duas vezes quem pediu ambos. Faça ${u} + ${w} − ${q} = ${a+b+q}.`,a+b+q,
        [u+w,'Quem pediu ambos aparece nas duas quantidades. Subtraia uma cópia.'],[a+b,'Esse valor exclui totalmente quem pediu ambos. Inclua essas pessoas uma vez.'],[u+w+q,'A interseção já aparece nos dois grupos. Somá-la cria uma terceira ocorrência.'],[q,'A interseção é apenas uma parte das pessoas atendidas.'])
    }
    if(v===0) {
      const crates=10+p, size=5+q, bad=level>=6?r:0
      const usable=crates*size-bad, leftover=level===7? p:0, lot=q+8
      const complete=Math.floor((usable-leftover)/lot), spare=usable-leftover-complete*lot
      return ask('Remontagem de lotes', `Um almoxarifado tem ${crates} caixas com ${size} peças cada.${bad?` Foram retiradas ${bad} peças defeituosas.`:''}${leftover?` Outras ${leftover} peças boas ficam reservadas e não entram nos lotes.`:''} As demais formam lotes completos de ${lot}. Cada lote rende ${a} pontos. Qual é a pontuação total?`, 'Desconte as peças indisponíveis antes de contar os lotes completos.',`Restam ${crates*size} − ${bad+leftover} = ${usable-leftover} peças. Como ${usable-leftover} = ${complete} × ${lot} + ${spare}, só ${complete} lotes pontuam. O total é ${complete} × ${a} = ${f(complete*a)} pontos.`,complete*a,
        [(complete+1)*a,'Um lote a mais exigiria mais peças do que o saldo disponível.'],[(complete-1)*a,'Ainda cabe outro lote completo. Verifique o resto.'],[complete,'Essa é a quantidade de lotes. Converta-a em pontos.'],[crates*a,'As caixas originais têm capacidade diferente dos lotes pontuados.'],[(usable-leftover)*a,'A pontuação é por lote, e não por peça.'])
    }
    if(v===1) {
      const first=a, second=b, overlap=q, outside=r+q+2, total=a+b+overlap+outside
      const other=level>=6 ? p:0, missing=level===7 ? q:0
      const count=outside+other+missing
      return ask('Complemento de grupos',`Entre ${total} pessoas, ${a+q} escolheram o turno A, ${b+q} o B e ${q} ambos.${other?` Depois, ${other} novas pessoas se inscreveram sem turno.`:''}${missing?` Ainda depois, ${missing} pessoas que só estavam em A desistiram do turno e mantiveram a inscrição.`:''} Ao final, quantas pessoas estão inscritas sem turno?`,'Calcule primeiro a união original. Atualize a quantidade sem turno a cada mudança.',`A união inicial é ${first+overlap} + ${second+overlap} − ${overlap} = ${first+second+overlap}. Fora dela estavam ${outside}. As alterações acrescentam ${other+missing} pessoas sem turno. O total é ${count}.`,count,
       [count-overlap,'A soma direta das escolhas conta duas vezes a interseção.'],[count+overlap,'Retirar integralmente os dois registros de quem escolheu ambos exclui essas pessoas da união.'],[first+second+overlap,'Esse é o total inicial com turno. Calcule seu complemento e atualize-o.'],[total+other,'Esse é o total final de inscritos. Desconte quem ainda tem turno.'],[count+first,'O restante de A continua com turno. Exclua-o do complemento.'])
    }
    if(v===2) {
      const machines=4+p, hourly=q+5, hours=r+5, down=1+(a%3)
      const rejects=level>=6?b%11+2:0, reserved=level===7?p+3:0
      const output=(machines*hours-down)*hourly-rejects-reserved
      return ask('Capacidade efetiva', `${machines} impressoras produzem ${hourly} etiquetas por hora cada. O turno dura ${hours} horas, mas uma impressora para durante ${down} ${down===1?"hora":"horas"}.${rejects?` Após o turno, descartam-se ${rejects} etiquetas defeituosas.`:''}${reserved?` Outras ${reserved} etiquetas boas ficam em reserva.`:''} Quantas etiquetas boas podem ser distribuídas agora?`,'Calcule as horas efetivamente trabalhadas por todas as máquinas juntas.',`Há ${machines} × ${hours} − ${down} = ${machines*hours-down} horas de produção somadas. Multiplique por ${hourly} e retire ${rejects+reserved} unidades indisponíveis. Sobram ${f(output)} etiquetas.`,output,
        [output+down*hourly,'Aqui a impressora parada produziu o tempo todo. Desconte a perda de produção.'],[output-(machines-1)*down*hourly,'Somente uma impressora parou. As demais trabalharam o turno completo.'],[output+down*(hourly-1),'A parada é dada em horas. Converta para etiquetas antes de descontar.'],[output-(hours-down)*hourly,'Retirar toda a produção da impressora afetada desconsidera as horas em que funcionou.'],[output-hourly*hours,'Essa dedução elimina um turno de uma segunda impressora. Apenas uma teve interrupção.'])
    }
    const teams=p+2, shifts=q+2, desks=r+5, no=level>=6?2:1
    const total=teams*shifts*desks, lost=no*shifts*desks, extra=level===7 ? p:0
    const valid=total-lost-(teams-no)*desks-extra
    return ask('Contagem com exclusões',`Um agendamento combina uma de ${teams} equipes, um de ${shifts} turnos e uma de ${desks} mesas. Todas as combinações seriam aceitas. Há ${no} ${no===1?'equipe indisponível':'equipes indisponíveis'} e um turno inteiro cancelado para todos.${extra?` Além disso, ${extra} combinações distintas ainda disponíveis já foram reservadas.`:''} Quantas combinações continuam livres?`,'Retire as equipes e o turno antes de multiplicar. Evite descontar duas vezes a mesma combinação.',`Restam ${teams-no} equipes e ${shifts-1} turnos. Cada par admite ${desks} mesas. O total é ${teams-no} × ${shifts-1} × ${desks}${extra?` − ${extra}`:''} = ${valid}.`,valid,
      [valid-no*desks,'As combinações do turno cancelado com as equipes indisponíveis foram descontadas duas vezes.'],[total-lost-extra,'O turno cancelado também afeta as equipes disponíveis.'],[teams*(shifts-1)*desks-extra,'Ainda aparecem combinações com equipes indisponíveis.'],[total-extra,'A lista inicial deve excluir tanto as equipes quanto o turno.'],[valid-desks*(shifts-1),'Foi excluída uma equipe além das indisponíveis. Refaça a contagem.'])
  }
}


const gcd = (a,b) => b ? gcd(b,a%b) : Math.abs(a)
const lcm = (a,b) => a/gcd(a,b)*b
const isPrime = n => {
  if (n<2 || !Number.isInteger(n)) return false
  for(let d=2;d*d<=n;d++) if(n%d===0) return false
  return true
}
const primes=Array.from({length:1000},(_,i)=>i).filter(isPrime)
const factors = n => {
  const terms=[]
  for(let k=2;k*k<=n;k++) while(n%k===0) { terms.push(k); n/=k }
  if(n>1) terms.push(n)
  return terms
}
function divisors(n) {
  const small=[], large=[]
  for(let k=1;k*k<=n;k++) if(n%k===0) {
    small.push(k)
    if(k*k!==n) large.unshift(n/k)
  }
  return small.concat(large)
}
const divisibilidade={
  objective:'Decidir se uma divisão é exata, fatorar números e selecionar MMC ou MDC em problemas de periodicidade e agrupamento.',
  sections:[
    lesson('Múltiplos e divisores',
      'Ao preencher caixas de seis em seis, as capacidades totais são 0, 6, 12, 18 e assim por diante. São múltiplos de seis. Um divisor positivo reparte um número em grupos inteiros, sem sobra. Zero é múltiplo de qualquer inteiro positivo e nunca pode ser divisor.',
      'Quais são os divisores positivos de 18?',
      'Organize pares que dão 18. São 1 × 18, 2 × 9 e 3 × 6. Os divisores são 1, 2, 3, 6, 9 e 18. O 4 deixaria resto 2.'),
    lesson('Critérios de divisibilidade',
      'Confira o último dígito para 2, 5 e 10. Um número par termina em 0, 2, 4, 6 ou 8. Um múltiplo de 5 termina em 0 ou 5 e um de 10 termina em 0. Para 3 ou 9, some os algarismos. Para 4, examine os dois últimos dígitos. Para 8, examine os três últimos. Para 6, exija simultaneamente divisibilidade por 2 e por 3.',
      'O número 1.248 é múltiplo de 6, 8 e 9?',
      'É par e sua soma de algarismos é 15, divisível por 3. Logo é múltiplo de 6. O final 248 é 8 × 31. Como 15 não é múltiplo de 9, 1.248 também não é.'),
    lesson('Primos e fatores',
      'Um primo tem exatamente dois divisores positivos, 1 e ele próprio. O 1 fica fora dessa definição. Para testar um número, procure um divisor primo até que o quadrado do próximo primo ultrapasse o número. Para fatorar, divida por primos sucessivos até chegar a 1.',
      'Fatore 72. Quantos divisores positivos ele tem?',
      '72 = 2 × 2 × 2 × 3 × 3. Um divisor usa de zero a três fatores 2 e de zero a dois fatores 3. São 4 × 3 = 12 escolhas. Contar o expoente zero inclui o divisor 1.'),
    lesson('Agrupamentos e MDC',
      'O máximo divisor comum é o maior tamanho que divide todos os valores sem sobra. Na fatoração, use apenas os fatores comuns com a menor quantidade de repetições. Em kits de composição idêntica, o MDC dos estoques dá o maior número de kits.',
      'Há 48 cadernos e 72 lápis. Qual o maior número de kits idênticos, usando tudo?',
      '48 = 2 × 2 × 2 × 2 × 3 e 72 = 2 × 2 × 2 × 3 × 3. Os fatores comuns formam 24. Cada um dos 24 kits recebe dois cadernos e três lápis. Confira por multiplicação.'),
    lesson('Repetição e MMC',
      'O mínimo múltiplo comum é o menor múltiplo positivo de todos os ciclos. Na fatoração, use cada primo com o maior número de repetições necessário. O MMC mede o intervalo entre coincidências quando os ciclos se repetem regularmente e têm uma coincidência de referência.',
      'Dois painéis acendem juntos agora e repetem a cada 12 e 18 minutos. Quantas novas coincidências há nas próximas duas horas, inclusive no fim?',
      'O MMC é 2 × 2 × 3 × 3 = 36 minutos. Até o minuto 120 há novas coincidências em 36, 72 e 108. A próxima seria em 144. A partida ficou fora da contagem.'),
    lesson('Condições adicionais',
      'Se o problema admite apenas certos tamanhos de grupo, liste os divisores do MDC e aplique as restrições. Para exigências simultâneas de múltiplos, anote a sequência gerada pelo MMC e filtre os candidatos. Com resto comum, retire o resto antes de aplicar o teste.',
      'Um total entre 100 e 200 deixa resto 2 quando dividido por 12 e por 18. Quais totais servem?',
      'Ao retirar 2, restam múltiplos de 36. Na faixa, 108, 144 e 180 servem. Repondo o resto, obtemos 110, 146 e 182. Cada um deixa sobra 2 nas duas divisões.')
  ],
  trap:'Para repartir sem sobra, busque divisores. Para coincidir ou completar ciclos, busque múltiplos. O maior divisor pode ser inviável quando há um teto adicional.',
  make(level,index,seed) {
    const {v,p,q,r,a,b}=parameters(level,index,seed)
    const g=p+2, n=a*g, t=a+1
    const divQuiz = (skill,prompt,hint,solution,target,candidates,reason) =>
      question(skill,prompt,hint,solution,target,...candidates.map(c=>[c,reason(c)]))
    if(level===1) {
      if(v===0) return divQuiz('Múltiplos',`Qual dos números é múltiplo de ${g} e fica estritamente entre ${f(n-g)} e ${f(n+g)}?`,'A diferença entre dois múltiplos consecutivos é o próprio divisor.',`O múltiplo central é ${a} × ${g} = ${f(n)}. Os dois vizinhos estão fora do intervalo aberto.`,n,[n-2,n+1,n-1,n+2],c=>`A divisão de ${c} por ${g} deixa resto ${c%g}. Procure resto zero.`)
      if(v===1) {
        const m=2*a, valid=divisors(m), key=valid[1+r%(valid.length-2)]
        const wrong=Array.from({length:24},(_,j)=>2+j).filter(h=>m%h!==0)
        return divQuiz('Divisor exato',`Qual destes tamanhos de grupo permite repartir ${m} itens sem deixar sobra?`,'Divida o total pelo tamanho de cada grupo e observe o resto.',`${m} ÷ ${key} = ${m/key} grupos com resto zero. O divisor é ${key}.`,key,wrong,c=>`Com ${c} itens por grupo, sobram ${m%c}. Teste um divisor exato.`)
      }
      if(v===2) {
        const z=10*a+5
        return divQuiz('Critério de 5',`Em um lote numerado de ${z-3} a ${z+3}, qual etiqueta oferecida tem número múltiplo de 5?`,'Confira o último algarismo.',`Nesta faixa, só ${z} termina em 0 ou 5. Ele equivale a 5 × ${z/5}.`,z,[z-2,z+1,z-3,z+3],c=>`O final ${c%10} deixa resto ${c%5} na divisão por 5. Use o teste das unidades.`)
      }
      const z=2*a
      return divQuiz('Paridade',`Qual número par está entre ${z-4} e ${z+4} e aparece entre as alternativas?`,'Um número par forma pares completos.',`${z} = 2 × ${a}. Os outros valores terminam em algarismo ímpar.`,z,[z-3,z-1,z+1,z+3],c=>`Em ${c}, a unidade ${c%10} é ímpar. Ao formar pares, sobra uma unidade.`)
    }
    if(level===2) {
      if(v===0) {
        const z=primes[a-17]
        const wrong=Array.from({length:24},(_,i)=>z-5+i).filter(h=>h>1&&!isPrime(h))
        return divQuiz('Números primos',`Qual destes números acima de ${Math.max(1,z-6)} é primo?`,'Tente encontrar um par de fatores maiores que um para cada candidato.',`${z} é primo. Nenhum primo até ${Math.floor(Math.sqrt(z))} divide ${z} sem sobra. Esse limite basta porque um dos fatores de qualquer par teria de estar nessa faixa.`,z,wrong,c=>`${c} = ${factors(c).join(' × ')}. Há divisores além de 1 e do próprio número.`)
      }
      if(v===1) {
        const z=9*a
        return divQuiz('Critério de 9',`Qual destes protocolos próximos a ${z+3} tem número divisível por 9?`,'Some os algarismos e teste a soma.',`Os algarismos de ${z} somam ${[...String(z)].reduce((a,b)=>a+Number(b),0)}. A divisão de ${z} por 9 dá ${a}, sem sobra.`,z,[z+3,z-3,z+6,z+1],c=>`Em ${c}, os algarismos somam ${[...String(c)].reduce((a,b)=>a+Number(b),0)}. Teste o múltiplo de 9, mesmo que a soma seja divisível por 3.`)
      }
      if(v===2) {
        const z=4*a
        return divQuiz('Critério de 4',`Entre estas etiquetas na faixa de ${z-3} a ${z+5}, qual tem número divisível por 4?`,'Examine os dois últimos algarismos em conjunto.',`Os dois últimos algarismos formam ${z%100}, divisível por quatro. Confira com 4 × ${a} = ${z}.`,z,[z+2,z-2,z+1,z+5],c=>`O bloco final de ${c} deixa resto ${c%4} ao dividir por 4. A paridade sozinha não resolve.`)
      }
      const z = 6*a
      return divQuiz('Critério de 6', `Qual é o único múltiplo de 6 listado na faixa de ${z-4} a ${z+4}?`,'Exija paridade e soma dos algarismos divisível por três.', `${z} é par e sua soma de algarismos é múltipla de três. A conferência dá 6 × ${a} = ${z}.`, z,[z-3,z+3,z+2,z-4],c=>c%2?`${c} é múltiplo de três, mas é ímpar. Confira os dois critérios.`:`${c} é par, porém deixa resto ${c%3} na divisão por três. O teste exige ambas as condições.`)
    }
    if(level===3) {
      if(v===0) {
        const z = a*2, fs=factors(z)
        return question('Fatoração prima',`Qual a soma dos fatores primos de ${z}, contando todas as repetições?`,'Divida por primos sucessivos e registre cada fator.',`${z} = ${fs.join(' × ')}. Somando os fatores, ${fs.join(' + ')} = ${fs.reduce((m,n)=>m+n,0)}.`,fs.reduce((m,n)=>m+n,0),
         [z,'O produto recupera o número original. Some os fatores.'],[fs.length,'Essa é a quantidade de fatores. Some seus valores.'],[fs.reduce((m,n)=>m+n,0)+1,'O número 1 tem só um divisor positivo. Encerre a soma no último divisor primo.'],[fs.reduce((m,n)=>m+n,0)-2,'O primeiro fator 2 também deve entrar na soma.'],[fs.reduce((m,n)=>m+n,0)+2,'Pare quando o quociente for um. Evite acrescentar um fator 2.'])
      }
      if(v===1) {
        const needed=(9-(Math.floor(a/10)+a%10+r)%9)%9
        const c=[0,1,2,3,4,5,6,7,8,9].filter(i=>i!==needed)
        return divQuiz('Dígito desconhecido', `Qual é o menor algarismo que pode substituir □ em ${a}□${r} para tornar o número divisível por 9?`,'Some as casas conhecidas e complete o múltiplo de 9 mais próximo por cima.',`As casas conhecidas somam ${Math.floor(a/10)+a%10+r}. O menor complemento é ${needed}. A divisão de ${a}${needed}${r} por 9 dá ${(a*100+needed*10+r)/9}.`,needed,c,d=>`Com ${d}, o número deixa resto ${(a*100+d*10+r)%9} na divisão por 9. Verifique a soma dos algarismos.`)
      }
      const m=(a-15)*(p+1), h=(a-15)*p
      if(v===2) return question('MDC de dois números', `Qual é o maior divisor comum de ${m} e ${h}?`,'Um divisor comum também divide a diferença.', `A diferença é ${m-h}. Como ${m} = ${p+1} × ${m-h} e ${h} = ${p} × ${m-h}, essa diferença já é o MDC.`,m-h,
        [m,'O maior total não divide o menor. Exija divisibilidade nos dois.'],[h,'O menor não divide o maior sem resto. Confira a diferença.'],[lcm(m,h),'Esse é o múltiplo comum. A pergunta pede um divisor.'],[1,'Um divide ambos, mas existe divisor comum maior.'])
      return question('MMC de dois números', `Qual é o menor múltiplo positivo comum a ${m} e ${h}?`,'Encontre o MDC e evite repetir o fator compartilhado.', `Os valores são ${m-h} × ${p+1} e ${m-h} × ${p}. Como ${p} e ${p+1} são consecutivos, o MMC é ${m-h} × ${p+1} × ${p} = ${f(lcm(m,h))}.`,lcm(m,h),
        [m*h,'O produto repete o fator comum. Divida-o pelo MDC.'],[m-h,'Esse é o MDC. Procure o primeiro valor positivo múltiplo dos dois.'],[m,'O maior valor não é múltiplo do menor.'],[2*lcm(m,h),'Este múltiplo comum não é o menor. Teste a metade.'])
    }
    if(v===0) {
      const d=3+a%10, e=2+r, period=d*e*(e+1), m=d*e,h=d*(e+1)
      const cycles=p+q+1, window=cycles*period+q
      const skip=level>=6?2+p%3:0
      const end=level===7 ? 2:0
      const count=cycles-end-(skip ? Math.floor((cycles-end)/skip):0)
      if(level===4) return question('Coincidência de ciclos', `Dois sinais iniciam juntos e se repetem a cada ${m} e ${h} segundos. Em quantos segundos ocorrerá a primeira nova coincidência?`,'Procure o menor instante positivo que seja múltiplo dos dois períodos.',`Os períodos têm MDC ${d}. O MMC é ${m} × ${h} ÷ ${d} = ${f(period)} segundos. Nesse instante ocorrem ${e+1} ciclos do primeiro e ${e} do segundo.`,period,
        [d,'O divisor comum mede uma unidade de tempo compartilhada. A coincidência exige um múltiplo.'],[m*h,'O produto duplica o fator comum. Divida pelo MDC.'],[period*2,'Essa seria a segunda nova coincidência. Procure a primeira.'],[h,'O maior período ainda não completa um número inteiro de ciclos do menor.'])
      return question('Coincidências em uma janela', `Dois sensores disparam juntos no instante zero e repetem a cada ${m} e ${h} segundos. Observam-se ${f(window)} segundos.${skip?` Numerando os encontros após o instante zero a partir de 1, descarte todo encontro de ordem múltipla de ${skip}.`:''}${end?` O registro também fica desligado nos últimos ${f(2*period)} segundos da observação.`:''} Quantos encontros após o inicial ficam registrados?`, 'Obtenha o intervalo entre encontros, delimite a janela ativa e aplique as exclusões.',`O MMC é ${f(period)} segundos. Até ${f(window-end*period)} segundos há ${cycles-end} encontros depois do inicial.${skip?` Descarte ${Math.floor((cycles-end)/skip)} deles pelas posições múltiplas de ${skip}.`:''} Restam ${count}.`,count,
        [count+1,'O disparo inicial está excluído. Verifique se o último período incompleto foi contado.'],[count-1,'O último encontro completo na janela ativa também conta, salvo se for descartado pela regra de ordem.'],[Math.floor(window/h),'Esse é o número de ciclos do sensor de maior período, incluindo disparos sem coincidência.'],[Math.floor(window/m),'Essa contagem inclui disparos isolados do sensor de menor período.'])
    }
    if(v===1) {
      const groups=2*a, n1=groups*p, n2=groups*(p+1), n3=groups*q
      const z=level>=6?r:0, max=level===7?a+1:groups, result=level===7?a:groups
      const size=(n1+n2+(level>=5?n3:0))/result
      const askSize=level===5
      return question('Composição idêntica', `Um depósito tem ${f(n1+z)} lápis, ${f(n2+z)} blocos${level>=5?` e ${f(n3+z)} réguas`:''}.${z?` Reserve ${z} unidades de cada tipo.`:''} Use todo o restante em kits de composição idêntica.${level===7?` Há embalagens para no máximo ${max} kits.`:''} ${askSize?'Com o maior número possível de kits, quantos objetos haverá em cada kit?':'Qual é a maior quantidade possível de kits?'}`,'Separe as reservas e calcule o MDC dos estoques utilizáveis. Confira exatamente o que foi pedido.', `Os dois primeiros estoques úteis são ${groups} × ${p} e ${groups} × ${p+1}. O MDC é ${groups}${level>=5?` e também divide ${f(n3)}`:''}.${level===7?` Como excede o teto de ${max}, use seu maior divisor próprio, ${a}.`:''} Com ${result} kits, há ${size} objetos em cada um.`,askSize?size:result,
       [askSize?groups:size,'O tamanho de um kit e a quantidade de kits são medidas diferentes. Confira o pedido.'],[askSize?2*p+1:result*2,askSize?'Faltam as réguas na soma dos objetos.':'Divida cada estoque e confira todas as restrições antes de dobrar a quantidade.'],[askSize?q:1,askSize?'Essas são apenas as réguas. Inclua os outros tipos.':'Um kit único serve, mas ainda é possível dividir todos os estoques.'],[n1+n2+(level>=5?n3:0),'Essa é a quantidade total de objetos. Divida conforme a composição de cada kit.'],[askSize?size*2:result+1,'Essa escolha não corresponde à divisão máxima permitida. Teste os quocientes de cada estoque.'],[n1,'Essa é a quantidade útil de lápis. Confira a divisão dos blocos e o limite de kits.'])
    }
    if(v===2) {
      const m=primes[a-16], j=level-3+q%3
      const base=2**j * 3**2 * m
      const all=(j+1)*3*2, odd=6
      const result=[all,all-odd,j*2*2,j*2][level-4]
      const requirement=['ao todo','que são pares','que são múltiplos de 6','que são múltiplos de 6 e não são divisíveis por '+m][level-4]
      return question('Divisores com restrições',`Considere ${f(base)} = 2^${j} × 3² × ${m}. Quantos divisores positivos desse número existem ${requirement}?`, 'Conte as escolhas de expoente permitidas para cada primo. O expoente zero elimina o fator.',`Os primos são 2, 3 e ${m}. Para 2 há ${level===4?j+1:j} escolhas de expoente${level>4?' positivo':' incluindo zero'}. Para 3 há ${level>=6?'duas, 1 ou 2':'três, 0, 1 ou 2'}. Para ${m}, ${level===7?'só o expoente zero':'zero ou um'}. O produto é ${level===4?j+1:j} × ${level>=6?2:3} × ${level===7?1:2} = ${result}.`,result,
        [result-1,'A contagem por expoentes já aplica as restrições. Evite retirar mais uma possibilidade.'],[result+1,'Cada tripla de expoentes já gera um divisor. Cuidado ao somar uma unidade extra.'],[2*result,'Um dos fatores recebeu escolhas em dobro. Confira se o último primo é permitido.'],[result/2,'Faltou uma das possibilidades ao considerar os fatores. Revise os expoentes admissíveis.'])
    }
    const d=10+p, m=d*2, h=d*3, period=d*6, rem=level>=5?r:0
    const low=a*period+rem, span=q+4, high=low+span*period, exclude=level>=6, left=low+(exclude?period:0)
    const count=span+(exclude?0:1), result=level===7?(left+high)*count/2:count
    return question('Restos e faixas',`Considere os inteiros ${exclude?'maiores que':'maiores ou iguais a'} ${f(low)} e menores ou iguais a ${f(high)} que ${rem?`deixam resto ${rem} nas divisões por ${m} e ${h}`:`são múltiplos comuns de ${m} e ${h}`}. ${level===7?'Qual é a soma desses inteiros?':'Quantos inteiros atendem às condições?'}`, 'Quando os restos são iguais, retire o resto. Os números válidos ficam separados pelo MMC. Observe cada extremo.', `O MMC de ${m} e ${h} é ${period}. Os candidatos vão de ${f(left)} a ${f(high)}, de ${period} em ${period}. Há (${f(high)} − ${f(left)}) ÷ ${period} + 1 = ${count} termos.${level===7?` Ao parear extremos, a média é (${f(left)} + ${f(high)}) ÷ 2. Multiplicando por ${count}, a soma é ${f(result)}.`:''}`,result,
      [level===7?result+low:result+1,'Um termo adicional ultrapassa a faixa permitida. Confira se a borda inferior entra.'],[level===7?result-high:result-1,'A extremidade superior está incluída e satisfaz as duas divisões.'],[level===7?count:span*2+1,level===7?'Essa é a quantidade de termos. A pergunta pede a soma.':'Usar apenas o maior divisor informado inclui números que falham na outra condição.'],[level===7?result-count*rem:high-low,'Os dois testes devem valer juntos. Ao usar múltiplos auxiliares, recoloque a sobra em cada termo.'])
  }
}



const fr = (n,d) => {
  const m = gcd(n,d)
  return d===m ? f(n/m) : `${f(n/m)}/${f(d/m)}`
}
const fracoes={
  objective: 'Relacionar a parte ao todo, converter frações, decimais e porcentagens, operar com números racionais e reconhecer irracionais.',
  sections:[
    lesson('A unidade de referência',
      'Uma fração indica quantas partes iguais da unidade estão em jogo. O denominador mostra em quantas partes iguais a unidade foi dividida. O numerador conta as partes usadas. Dividir ambos pelo mesmo fator não nulo preserva a razão. O denominador precisa ser diferente de zero.',
      'Em um painel com 20 blocos iguais, oito estão preenchidos. Que parte está ocupada?',
      'A fração é 8/20. Divida ambos por quatro e obtenha 2/5. Uma barra de cinco segmentos com dois pintados mostra a mesma proporção. Os três segmentos restantes correspondem a 12 dos 20 blocos.'),
    lesson('Comparar e converter',
      'Lendo a partir da vírgula, as primeiras casas à direita representam décimos, centésimos e milésimos. Cada 1% vale um centésimo. Converta as quantidades à mesma escala antes de ordenar. Um número misto soma a parte inteira a uma fração própria.',
      'Ordene 3/4, 0,72 e 1 inteiro e 1/5.',
      '3 ÷ 4 = 0,75 = 75%. A segunda medida é 72%. A terceira é 1 + 0,2 = 1,2 = 120%, também escrita 6/5. A ordem crescente é 0,72, depois 3/4 e, por fim, 6/5.'),
    lesson('Somar, subtrair e multiplicar',
      'Para juntar ou retirar partes, expresse-as primeiro em pedaços de mesmo tamanho. O MMC dos denominadores é uma escolha para o denominador comum. Para obter uma fração de outra, multiplique os numeradores e os denominadores. Simplifique fatores comuns.',
      'Um lote teve 1/3 separado para arquivo e 1/4 do lote original enviado para revisão. Não houve sobreposição. Que parte sobrou?',
      'Converta as frações em 4/12 e 3/12. Foram destinados 7/12, então sobraram 5/12. Se fossem 24 itens, sairiam oito e seis, deixando dez. Confira com 10/24 = 5/12.'),
    lesson('Divisão e números mistos',
      'Dividir pergunta quantas vezes uma medida cabe na outra. Multiplicar pelo inverso de um divisor diferente de zero preserva essa comparação. Em números mistos, multiplique o inteiro pelo denominador e some o numerador antes de operar.',
      'Quantas porções de 3/8 de litro cabem em 2 litros e 1/4?',
      'O total é 9/4 de litro. A divisão (9/4) ÷ (3/8) equivale a (9/4) × (8/3) = 6. Confira se seis porções de 3/8 reconstroem os 9/4 de litro.'),
    lesson('Dízimas e frações geratrizes',
      'Um decimal finito ou periódico pode ser escrito como fração de inteiros. Para retirar uma repetição infinita, alinhe duas cópias do número com a mesma parte decimal recorrente e subtraia. O período é o bloco que se repete. O trecho anterior a ele é o anteperíodo.',
      'Qual a fração geratriz de 0,1666…, com apenas o 6 repetido?',
      'Se x = 0,1666…, então 10x = 1,666… e 100x = 16,666…. Subtraindo, 90x = 15. Assim x = 15/90 = 1/6. Na volta, a divisão de 1 por 6 produz a mesma dízima.'),
    lesson('Racionais, irracionais e reais',
      'Os reais incluem os racionais, que admitem fração de inteiros com denominador não nulo, e os irracionais, cuja expansão decimal é infinita sem repetição periódica. A raiz quadrada de um inteiro positivo só é racional quando esse inteiro é um quadrado perfeito. Somar um racional a um irracional mantém a irracionalidade.',
      'Entre 4,25, 4,252525… com período 25 e √18, qual é irracional?',
      'O primeiro é 17/4 e o segundo é 4 + 25/99. Já 16 < 18 < 25, sem quadrado perfeito entre esses limites consecutivos. Logo √18 é irracional, entre 4 e 5.'),
    lesson('Frações sucessivas e caminho inverso',
      'Sublinhe a base de cada etapa. Uma fração do saldo incide só no que restou. Multiplique as frações preservadas e, se receber o saldo final, divida por esse produto para recuperar o início.',
      'Um arquivo enviou 2/5 dos documentos à triagem e depois 25% do restante à revisão. Se sobraram 54, quantos havia?',
      'Após a triagem restam 3/5. Após a revisão, 3/4 desse saldo. O fator conjunto é 9/20. Volte com 54 × 20 ÷ 9 = 120. Confira retirando 48 de 120 e depois 18 dos 72 restantes.')
  ],
  trap:'Identifique o todo antes de comparar frações. Em dízimas, localize o bloco que se repete. Aproximar os números antes do fim pode trocar a ordem de dois valores próximos.',
  make(level,index,seed) {
    const {v,p,q,r,a,b}=parameters(level,index,seed)
    const pct = v => f(v)+'%'
    const d=q+10
    if(level===1) {
      if(v===0) return question('Parte e todo',`Um quadro tem ${a} espaços iguais e ${p} estão ocupados. Que fração do quadro está ocupada?`,'Compare os ocupados ao quadro inteiro.',`De ${a} espaços, ${p} estão ocupados. A fração é ${p}/${a}, equivalente a ${fr(p,a)}.`,fr(p,a),
       [fr(a,p),'O denominador deve contar todos os espaços. A ordem foi invertida.'],[fr(a-p,a),'Essa é a parte livre. Desconte-a do todo.'],[fr(p,a-p),'O todo inclui tanto os espaços livres quanto os ocupados.'],[fr(p,a+p),'Os espaços ocupados já estão no total informado.'])
      if(v===1) return question('Centésimos',`Como se escrevem ${a} centésimos na forma decimal?`,'Cada centésimo representa uma parte de cem.',`${a} ÷ 100 = ${f(a/100)}. Há duas casas entre o inteiro e o último centésimo, mesmo que um zero final possa ser omitido.`,a/100,
       [a/10,'Esse valor usa décimos. Divida por dez mais uma vez.'],[a/1000,'Esse valor usa milésimos. Volte uma casa.'],[a,'Essa é a contagem dos centésimos. Expresse-a como parte de uma unidade.'],[1-a/100,'Esse valor completaria a unidade. A pergunta pede a parte dada.'],[1+a/100,'Nenhuma unidade inteira foi acrescentada.'])
      if(v===2) return question('Percentual de uma grade',`Em uma grade com 100 células iguais, ${a} estão marcadas. Qual o percentual marcado?`,'Por cento indica quantas partes de cem foram escolhidas.',`Em cada 100 células há ${a} marcadas. A razão ${a}/100 é igual a ${a}%.`,pct(a),
       [pct(a/10),'A grade já tem cem células. Não divida novamente por dez.'],[pct(a/100),'Essa é a razão decimal acompanhada do símbolo de percentual. Converta a escala.'],[pct(a*10),'Cada célula representa um ponto percentual, e não dez.'],[pct(100+a),'O quadro marcado está contido na grade inicial. Não acrescente a grade toda.'])
      const n=a*d+p
      return question('Número misto', `Qual fração equivale a ${a} inteiros e ${p}/${d} de outra unidade?`,'Cada inteiro contém tantas partes quanto indica o denominador.',`Em ${a} inteiros há ${a*d} partes de tamanho 1/${d}. Com mais ${p}, são ${n}/${d} = ${fr(n,d)}.`,fr(n,d),
        [fr(a+p,d),'Os inteiros precisam ser convertidos em partes antes da soma.'],[fr(p,d),'Faltou a parte inteira.'],[fr(a*d-p,d),'A parte fracionária é acrescentada aos inteiros.'],[fr(n,p),'A unidade foi dividida segundo o denominador original. Conserve esse denominador.'])
    }
    if(level===2) {
      if(v===0) {
        const den=a*p
        return question('Equivalência',`Qual numerador torna a fração de denominador ${den} equivalente a ${r}/${a}?`,'Encontre o fator que transformou o denominador.',`Como ${den} ÷ ${a} = ${p}, o numerador também deve ser multiplicado por ${p}. Assim, ${r} × ${p} = ${r*p}.`,r*p,
         [r,'O denominador mudou. Preserve a proporção alterando também o numerador.'],[r+p,'Some parcelas iguais tantas vezes quanto indica o fator.'],[den,'Usar o denominador também em cima tornaria a fração igual a um.'],[r*(p+1),'Há um fator adicional no numerador. Confira o quociente dos denominadores.'],[r*(p-1),'Falta um grupo de partes do numerador inicial.'],[r*p+1,'Esse numerador tem uma parte a mais. Confira por produtos cruzados.'],[r*p-1,'Uma parte foi omitida. Compare a razão entre os dois numeradores.'],[2*den,'Esse numerador representaria o dobro de uma unidade. A razão inicial é menor que um.'])
      }
      if(v===1) {
        const inc=[2,1,7,3]
        return question('Comparar porções',`Cinco equipes receberam cada uma um lote de mesmo tamanho. Qual das frações listadas, de numerador ${p} e denominadores a partir de ${a}, representa a maior parte?`,'Com numeradores positivos iguais, veja em qual divisão o pedaço é maior.',`Dividir a mesma unidade em menos partes aumenta cada porção. Entre os denominadores, ${a} é o menor. A maior fração é ${p}/${a}.`,`${p}/${a}`,
         ...inc.map(j=>[`${p}/${a+j}`,`Dividir em ${a+j} partes gera pedaços menores que dividir em ${a}. Compare os denominadores mantendo ${p} partes.`]))
      }
      if(v===2) return question('Fração de um conjunto',`Uma equipe revisa ${p}/${d} dos ${a*d} registros. Quantos revisa?`, 'Encontre primeiro o valor de uma parte.',`Uma parte equivale a ${a*d} ÷ ${d} = ${a}. Com ${p} partes, são ${p*a} registros.`,p*a,
        [a,'Essa é uma parte. Use o número de partes pedido.'],[a*d,'Esse é o conjunto inteiro. Tome a fração indicada.'],[a*d-p,'O numerador conta partes, e não registros individuais.'],[a+p,'As partes têm tamanho igual. Multiplique a quantidade pelo tamanho.'])
      return question('Decimal e porcentagem',`Uma razão foi registrada como ${f(a/1000)}. Qual é o percentual equivalente?`,'A escrita percentual usa 100 como base.', `Multiplicando ${f(a/1000)} por cem, obtemos ${pct(a/10)}. Refaça o caminho dividindo o número percentual por 100.`,pct(a/10),
        [pct(a),'Esse número deslocou a vírgula três casas. Desloque duas casas.'],[pct(a/100),'O deslocamento foi de uma casa. Mova mais uma.'],[pct(a/1000),'O símbolo exige converter o valor à escala de cem.'],[pct(100-a/10),'Esse é o complemento. Procure a razão especificada.'])
    }
    if(level===3) {
      if(v===0) return question('Soma de frações',`Do mesmo acervo, separaram-se ${p}/${a} e depois ${r}/${2*a} do total inicial, sem sobreposição. Qual é a fração conjunta?`,'Reescreva a primeira parte em frações do mesmo tamanho que a segunda.', `A primeira fração vale ${2*p}/${2*a}. Somando ${r}/${2*a}, obtemos ${fr(2*p+r,2*a)}.`,fr(2*p+r,2*a),
       [fr(p+r,3*a),'Somar denominadores altera o tamanho das partes. Obtenha um denominador comum.'],[fr(p+r,2*a),'O primeiro numerador também deve dobrar.'],[fr(2*p+r,a),'O denominador comum usado foi o dobro do primeiro.'],[fr(2*p-r,2*a),'As partes são disjuntas e devem ser reunidas.'],[fr(2*p+r+1,2*a),'Uma parte a mais foi adicionada. Confira os numeradores já convertidos.'])
      if(v===1) {
        const end=2*a+p
        return question('Divisão de frações',`Uma bancada tem ${end}/${d} de metro. Quantas vezes a medida de ${p}/${d} de metro cabe nesse comprimento, admitindo parte de uma vez?`,'As duas medidas usam a mesma unidade fracionária.', `A razão é (${end}/${d}) ÷ (${p}/${d}) = ${end}/${p} = ${fr(end,p)}. O denominador comum se cancela.`,fr(end,p),
         [fr(p,end),'O comprimento total deve ser o dividendo.'],[fr(end*p,d*d),'Esse seria o produto. Para dividir, inverta apenas a segunda fração.'],[fr(end-p,d),'A diferença mede o comprimento que sobra depois de um corte. A pergunta pede uma razão.'],[fr(end,d*p),'Na divisão pelo tamanho da peça, o inverso leva o denominador dela ao numerador.'],[fr(end+p,p),'Esse valor considera uma peça adicional. Confira a medida total disponível.'])
      }
      if(v===2) return question('Dízima periódica simples',`Que fração equivale a 0,${a}${a}${a}…, com repetição infinita do bloco ${a}?`,'Desloque a vírgula duas casas e subtraia a cópia inicial.', `Para x = 0,${a}${a}…, temos 100x − x = ${a}. Então x = ${a}/99 = ${fr(a,99)}.`,fr(a,99),
       [fr(a,100),'Esse valor encerra o decimal após duas casas. A repetição continua.'],[fr(a,9),'Um único 9 atende a um período de uma casa. Aqui foram deslocadas duas.'],[fr(a,90),'Um fator dez extra corresponderia a uma casa inicial sem repetição.'],[fr(a,999),'Três noves pressupõem três casas deslocadas. O bloco apresentado tem duas.'])
      const u = a*a+r
      return question('Irracionalidade', `Entre os valores listados, que incluem √${f(u)} e √${f(a*a)}, qual é irracional? Considere as raízes positivas.`,'Um inteiro positivo entre quadrados consecutivos tem raiz irracional.',`${f(a*a)} < ${f(u)} < ${f((a+1)**2)}. Logo √${f(u)} fica entre ${a} e ${a+1} e é irracional. Os demais admitem frações de inteiros.`,`√${f(u)}`,
        [`√${f(a*a)}`,`O radicando é o quadrado perfeito de ${a}. Sua raiz é inteira.`],[`${p}/${a}`,'Uma razão de inteiros com denominador não nulo é racional.'],[`0,${a}${a}… (período ${a})`,`O período produz a fração ${a}/99. Dízimas periódicas são racionais.`],[f(a/100),'Um decimal finito pode ser escrito com denominador igual a uma potência de dez.'])
    }
    if(v===0) {
      const d1=p+1,d2=q+1, initial=d1*d2*a, stage1=p*d2*a, stage2=p*q*a, lost=level>=6?r:0, after=stage2-lost
      const target=level===7 ? initial-stage1 : level===4 ? stage2 : initial
      return question('Mudança do todo de referência', `${level===4?`Há ${f(initial)} documentos. `:''}Um arquivo envia 1/${d1} do lote à triagem e depois 1/${d2} do restante à revisão.${lost?` Por fim, envia mais ${lost} documentos à conferência.`:''}${level>=5?` Sobram ${f(after)} documentos no arquivo.`:''} ${level===4?'Quantos documentos ficam no arquivo?':level===7?'Quantos foram enviados à triagem inicial?':'Quantos documentos havia inicialmente?'}`, 'Identifique a parte que permanece em cada etapa. Na volta, desfaça primeiro a última saída.',`A primeira etapa conserva ${p}/${d1} e a segunda conserva ${q}/${d2} do novo saldo.${level>=5?` Antes da saída avulsa, o saldo após as duas frações é ${f(after)} + ${lost} = ${f(stage2)}. Volte multiplicando por ${d2}/${q} e depois por ${d1}/${p}.`:''} O lote de ${f(initial)} passa para ${f(stage1)} e depois para ${f(stage2)}.${level===7?` A triagem recebeu ${f(initial)} − ${f(stage1)} = ${f(target)}.`:''}`,target,
        [stage1,'Esse é o saldo após a primeira etapa. Verifique a quantidade pedida.'],[initial-stage2,'Essa é a soma das duas remessas proporcionais. Separe o que sobrou do que saiu.'],[initial,'Esse é o valor inicial. Reveja o destino solicitado.'],[stage2,'Esse é o saldo depois das retiradas proporcionais. Desfaça as etapas ou identifique a parte pedida.'],[initial-initial/d1-initial/d2,'A segunda parcela incide somente sobre o restante. Evite aplicar as duas frações ao total original.'],[initial+stage1,'Somar saldos de etapas diferentes conta documentos duas vezes.'])
    }
    if(v===1) {
      const amount = a*p+r, den=q+2, stock=amount*den
      const size=p+2
      const cap=level>=5?r:0, loss=level>=6?2*p:0
      const total=stock-cap-loss, pieces=Math.floor(total/size), rest=total%size
      const pack=level===7?q:1, result=Math.floor(pieces/pack)
      return question('Cortes, sobras e agrupamentos', `Há ${amount} metros de fita.${cap?` Reserve ${cap}/${den} de metro.`:''}${loss?` Descarte outros ${loss}/${den} de metro por defeitos.`:''} O restante será cortado em pedaços de ${size}/${den} de metro, sem perdas adicionais. ${level===7?` Cada embalagem requer ${pack} pedaços. Quantas embalagens completas podem ser montadas?`:'Quantos pedaços inteiros podem ser obtidos?'}`,'Converta tudo em unidades do denominador comum. Trabalhe só com grupos completos.',`Há ${amount} × ${den} − ${cap+loss} = ${total} partes de 1/${den} de metro. Cada pedaço usa ${size}. Resultam ${pieces} pedaços e ${rest} partes soltas.${level===7?` Dividindo os ${pieces} pedaços em grupos de ${pack}, completam-se ${result} embalagens.`:''}`,result,
       [result+1,'Essa quantidade exigiria fita adicional. Teste multiplicando o número de grupos pelo tamanho total de cada grupo.'],[result-1,'Ainda cabe mais um grupo completo. Confira o resto da divisão.'],[total,'Esse é o saldo na unidade fracionária. Divida pelo tamanho de cada grupo.'],[result+2,'O arredondamento para cima criaria grupos incompletos. Use a parte inteira do quociente.'])
    }
    if(v===2) {
      const whole=level>=6?p:0
      const n=a, den=99
      const text=`0,${a}${a}${a}… (período ${a})`
      const add=level===7? q : 0
      if(level>=5){
        const dig=1+(a%8), c=10+(a%73), period=c.toString().padStart(2,'0')
        const value=whole*990+99*dig+c, k=value+add*11
        return question('Fração geratriz composta',`Seja x = ${whole},${dig}${period}${period}${period}…, com primeiro decimal ${dig} e período ${period} a partir da segunda casa. Qual fração representa ${add?`x + ${add}/90`:'x'}?`,'Multiplique por dez para retirar o anteperíodo, depois desloque o bloco de duas casas e subtraia.', `1.000x − 10x = ${whole*1000+dig*100+c} − ${whole*10+dig} = ${value}. Assim, x = ${value}/990.${add?` Como ${add}/90 = ${add*11}/990, some os numeradores.`:''} O valor pedido é ${fr(k,990)}.`,fr(k,990),
         [fr(k,999),'O primeiro decimal não compõe o bloco de duas casas. Subtraia 10x, não x, de 1.000x.'],[fr(k,1000),'Um denominador de mil representa um corte após três casas, sem repetição.'],[fr(k+10*whole+dig,990),'A subtração deve retirar também a parte inteira de 10x.'],[fr(k+dig,990),'O primeiro decimal entra nas duas cópias. Desconte-o na subtração.'],[fr(k-1,990),'Confira a subtração das partes inteiras dígito por dígito.'])
      }
      return question('Dízima como parte restante',`Uma fração ${text} de um lote foi concluída. Qual fração ainda falta?`,'Converta a dízima em fração antes de subtrair da unidade.', `O bloco de duas casas produz ${n}/${den}. A parcela restante é (${den} − ${n})/${den} = ${fr(den-n,den)}.`,fr(den-n,den),
       [fr(n,den),'Essa é a parte concluída. Calcule o complemento.'],[fr(100-n,100),'Truncar o decimal depois do primeiro bloco perde o período.'],[fr(den-n,100),'A unidade foi dividida em 99 partes. Mantenha o denominador.'],[fr(100-n,99),'O numerador da unidade precisa coincidir com seu denominador.'],[fr(den-n,9),'Um período de duas casas requer dois noves. Confira o denominador antes de simplificar.'])
    }
    const d1=a, d2=b, u=level===4?1:p, half=level>=6?q:0
    const main=u*d1+1, comp=d1*d2, adjust=level===7?r:0
    const top=main*d2+half*d1-adjust*d2
    return question('Combinar medidas racionais',`Um reservatório contém ${u} ${u===1?'litro':'litros'} e mais 1/${d1} de litro. Recebe ${level===4?'1':p}/${d2} de litro.${half?` Em seguida, recebe outros ${half}/${d2} de litro.`:''}${adjust?` Retiram-se ${adjust}/${d1} de litro.`:''} Qual é o volume final em litros, como fração?`,'Use um denominador comum. A parte inteira precisa ser convertida na mesma unidade.', `Com denominador ${f(comp)}, o numerador é ${u} × ${f(comp)} + ${d2} + ${u+half} × ${d1} − ${adjust} × ${d2} = ${f(top+u*d1)}. O volume em litros é ${fr(top+u*d1,comp)}.`,fr(top+u*d1,comp),
       [fr(top,comp),'A entrega inicial de líquido também deve ser incluída.'],[fr(top+u*d1-u*comp,comp),'A parte inteira ficou fora da soma. Converta cada litro em uma unidade inteira do denominador comum.'],[fr(top+u*d1-d2,comp),'A fração que já estava no reservatório acompanha o volume inicial.'],[fr(top+u*d1+d1,comp),'Há uma parcela adicional do tamanho da unidade usada nas entregas. Reconte as partes.'],[fr(top+u*d1+comp,comp),'Um litro inteiro foi contabilizado a mais. Retome o volume inicial.'])
  }
}
function moduleWithTopics(module, code) {
  return {
    ...module,
    make(level,index,seed) {
      const item = module.make(level,index,seed)
      item.topicId ??= code+'.T01'
      return item
    }
  }
}

export const math = {
  'D08.M01': moduleWithTopics(numeracao, 'D08.M01'),
  'D08.M02': moduleWithTopics(operacoes, 'D08.M02'),
  'D08.M03': moduleWithTopics(divisibilidade, 'D08.M03'),
  'D08.M04': moduleWithTopics(fracoes, 'D08.M04')
}
