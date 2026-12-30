// Bancos exclusivos da passagem. Os enunciados são fixos e independem da
// semente do treino. O motor aplica o formato de prova e embaralha as opções.
const capacities=[8,8,10,6,4,4,2]
const titles={
 'D08.M02':['Juntar, retirar e comparar','Grupos iguais e resto','Cálculo mental e propriedades','Prioridade e sinais','Operações inversas','Contagem sem duplicação'],
 'D08.M03':['Múltiplos e divisores','Critérios de divisibilidade','Primos e fatores','Agrupamentos e MDC','Repetição e MMC','Condições adicionais'],
 'D08.M04':['A unidade de referência','Comparar e converter','Somar, subtrair e multiplicar','Divisão e números mistos','Dízimas e frações geratrizes','Racionais, irracionais e reais','Frações sucessivas e caminho inverso']
}
export const calculationModules=Object.freeze(Object.keys(titles))
const skills=[
 [
 ['Reunir quantidades','Retirar quantidades','Multiplicação','Divisão exata'],
 ['Comparação por diferença','Cálculo mental','Inversão de uma operação','Resto'],
 ['Prioridade','Divisão e multiplicação','Capacidade mínima','Contagem por etapas'],
 ['Desfazer uma sequência','Reconstruir o dividendo','Sinais e parênteses','Sobreposição'],
 ['Remontagem de lotes','Complemento de grupos','Capacidade efetiva','Contagem com exclusões']
 ],[
 ['Múltiplos','Divisor exato','Critério de 5','Paridade'],
 ['Números primos','Critério de 9','Critério de 4','Critério de 6'],
 ['Fatoração prima','Dígito desconhecido','MDC de dois números','MMC de dois números'],
 ['Coincidência de ciclos','Composição idêntica','Divisores com restrições','Restos e faixas'],
 ['Coincidências em uma janela','Composição idêntica','Divisores com restrições','Restos e faixas']
 ],[
 ['Parte e todo','Centésimos','Percentual de uma grade','Número misto'],
 ['Equivalência','Comparar porções','Fração de um conjunto','Decimal e porcentagem'],
 ['Soma de frações','Divisão de frações','Dízima periódica simples','Irracionalidade'],
 ['Mudança do todo de referência','Cortes, sobras e agrupamentos','Dízima como parte restante','Combinar medidas racionais'],
 ['Mudança do todo de referência','Cortes, sobras e agrupamentos','Fração geratriz composta','Combinar medidas racionais']
 ]
]
const reasons=[
 'Uma identificação ou operação direta.',
 'Aplicar uma propriedade, converter ou desfazer uma operação.',
 'Combinar operações e interpretar a unidade do resultado.',
 'Distinguir condições simultâneas ou retornar aos dados iniciais.',
 'Escolher uma estratégia de cálculo e conferir limites.',
 'Integrar condições encadeadas, descartando soluções parciais.',
 'Verificar extremos, etapas e restrições simultâneas antes de concluir.'
]
const digits=value=>String(value).padStart(2,'0')
function valueOfOption(s){
 if(!/^[−-]?\d+(?:,\d+)?(?:\/\d+)?%?$/.test(s))throw Error('Alternativa inválida. '+s)
 const [a,b='1']=s.replace('%','').split('/')
 const num=Number(a.replace('−','-').replace(',','.'))/Number(b)/(s.endsWith('%')?100:1)
 if(!Number.isFinite(num))throw Error('Alternativa indefinida. '+s)
 return num
}
// Para os cálculos diretos, explicite a diferença exata. Em frações,
// compare os produtos cruzados, sem arredondar uma dízima. Em porcentagens
// a distância entre taxas é medida em pontos percentuais.
function compareOptions(option,right,value,target){
 const direction=value>target?'maior':'menor'
 const observation='A opção '+option+' é '+direction+' que o resultado pedido.'
 if(/^\d+\/\d+$/.test(option)&&/^\d+\/\d+$/.test(right)){
   const [a,b]=option.split('/').map(Number)
   const [c,d]=right.split('/').map(Number)
   return observation+' Para comparar com '+right+', confira os produtos cruzados. '+a+' × '+d+' = '+a*d+' e '+c+' × '+b+' = '+c*b+'.'
 }
 const percentage=option.endsWith('%')&&right.endsWith('%')
 const distance=Math.abs(value-target)*(percentage?100:1)
 if(Number.isInteger(distance)&&distance>0){
   const unit=percentage?(distance===1?' ponto percentual':' pontos percentuais'):''
   return observation+' A diferença é de '+distance.toLocaleString('pt-BR')+unit+'.'
 }
 return observation
}
function parse(id,b,source){
 const lines=source.trim().split('\n').filter(line=>line.trim())
 if(lines.length!==42)throw Error('Confira a reserva '+id+' '+b+' com '+lines.length+' linhas.')
 const code=b?'AP6-B':'AP6-A'
 const m=calculationModules.indexOf(id)
 let offset=0
 return capacities.map((count,i)=>Array.from({length:count},()=>{
   const level=i+1
   const itemId=id+'.'+code+'.L'+level+'.'+digits(++offset)
   const [key,values,prompt,explanation,...extra]=lines[offset-1].split('|')
   const section=Number(key[0]),skill=skills[m][Math.min(i,4)][Number(key[1])-1]
   const objective=titles[id][section-1]
   const options=values.split(' ')
   const numbers=options.map(valueOfOption)
   if(extra.length||!skill||!objective||key.length!==2||!prompt||!explanation||options.length!==5||new Set(numbers).size!==5)
    throw Error('Confira os dados de '+itemId)
   // O diagnóstico compara a alternativa efetivamente escolhida à resolução.
   // Não atribuímos uma intenção ou um raciocínio ao estudante.
   const errors=options.map((option,j)=>{
    if(!j)return ''
    return compareOptions(option,options[0],numbers[j],numbers[0])+' '+explanation
   })
   const anchor=prompt.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')
   return {prompt,options,errors,answer:0,explanation,skill,level,module:id,code,section,objective,
    itemId,revision:1,bank:'exam',family:id+'.'+anchor,levelReason:reasons[i],
    objectiveId:id+'.S'+digits(section),topicId:id+'.T0'+(m===0&&[2,6].includes(section)?2:1),
    operation:skill+' em '+objective,optionIds:options.map((_,j)=>itemId+'.R'+(j+1)),
    hint:'Releia a seção “'+objective+'”.',source:'src/calculationForms.js',
    rights:'autoral',status:'pilot_available',review:'pending'}
 }))
}
const cache=new Map()
export function calculationForm(id,history,plan){
 if(!calculationModules.includes(id))return null
 const used=new Set(history.filter(h=>h.mode==='exam'&&h.module===id).map(h=>h.formCode))
 const b=['AP6-A','AP6-B'].findIndex(code=>!used.has(code))
 if(b<0)return null
 if(!Array.isArray(plan)||!plan.length||plan.length>capacities.length)throw Error('Matriz incompatível com a reserva de cálculos.')
 const key=id+'/'+b
 if(!cache.has(key))cache.set(key,parse(id,b,reserves[id][b]))
 const levels=cache.get(key)
 const rows=plan.flatMap((size,i)=>{
  if(!Number.isInteger(size)||size<1||size>capacities[i])throw Error('Reserva insuficiente no nível '+(i+1))
  return levels[i].slice(0,size)
 })
 if(new Set(rows.map(q=>q.section)).size!==titles[id].length)throw Error('Faltam partes da aula em '+id)
 return {code:rows[0].code,rows}
}

// Cada linha contém seção e habilidade, alternativas (chave em primeiro lugar),
// situação e resolução. Espaço vazio entre grupos separa os níveis.
const reserves={
 'D08.M02':[`
11|52 48 42 18 62|O arquivo recebeu 34 atas físicas e 18 digitais distintas. Quantas atas chegaram?|Some os dois lotes. 34 + 18 = 52 atas.
12|27 43 28 17 26|Uma turma tinha 35 participantes. Oito saíram. Quantos permaneceram?|Retire as oito saídas. 35 − 8 = 27 participantes.
23|54 15 45 63 48|Uma sala tem seis filas de nove assentos. Quantos assentos há?|Conte nove lugares em cada fila. 6 × 9 = 54.
24|8 7 9 6 10|Uma caixa com 56 chaves foi repartida igualmente entre sete postos. Quantas chaves por posto?|Divida o total por sete. 56 ÷ 7 = 8. Confira com 7 × 8 = 56.
33|120 70 24 60 140|Qual o dobro de seis dezenas?|Seis dezenas valem 60. O dobro é 2 × 60 = 120.
41|5 17 7 6 4|Um saldo de −6 recebeu crédito de 11. Qual o saldo final?|Seis unidades cobrem o déficit. −6 + 11 = 5.
51|39 13 38 40 52|Após gastar 13 reais sobraram 26 reais. Quantos reais havia antes?|Reponha o gasto ao saldo. 26 + 13 = 39 reais.
61|29 19 10 39 28|Em uma eleição houve 24 votos válidos e cinco em branco, sem nulos. Quantos votos foram depositados?|As categorias não se sobrepõem. 24 + 5 = 29.

11|14 24 60 13 15|Dois plantões atenderam 37 e 23 pessoas. Quantas a mais no primeiro?|Compare os totais por subtração. 37 − 23 = 14.
32|392 400 408 384 342|Qual o resultado de 49 × 8?|Use uma dezena próxima. 50 × 8 = 400. Retire um grupo de oito. 400 − 8 = 392.
53|17 18 16 12 29|O triplo de uma quantidade vale 51. Qual é a quantidade?|Desfaça a multiplicação. 51 ÷ 3 = 17.
24|3 4 6 7 8|Um pacote comporta oito peças. Quantas peças sobram fora dos pacotes completos ao embalar 59?|Sete pacotes usam 7 × 8 = 56. Sobram 59 − 56 = 3.
42|32 56 14 28 36|Quanto vale 8 + 6 × 4?|Primeiro faça 6 × 4 = 24. Depois, 8 + 24 = 32.
23|72 17 54 63 81|Após repartir um lote inteiro entre nove unidades, cada uma recebeu oito itens, sem sobra. Quantos havia?|Reconstitua o total. 9 × 8 = 72.
32|99 90 109 119 121|Calcule 11 × 9 sem arredondar o produto.|Use 10 × 9 = 90 e some nove. 90 + 9 = 99.
11|34 4 26 30 42|De manhã, a temperatura era de −4 °C. À tarde atingiu 30 °C. Quantos graus subiu?|Até zero foram quatro graus e depois mais trinta. 30 − (−4) = 34.

41|15 21 30 12 18|Qual o resultado de 27 − 3 × (8 − 4)?|Os parênteses dão 4. O produto é 12. A diferença vale 27 − 12 = 15.
42|36 4 12 18 108|Calcule 72 ÷ 6 × 3 na ordem convencional.|Divisão e multiplicação têm a mesma prioridade. Da esquerda para a direita, 72 ÷ 6 = 12 e 12 × 3 = 36.
23|7 6 8 11 12|São 73 passageiros em veículos de doze lugares, sem viagens extras. Qual o mínimo de veículos?|Seis veículos levam 72 pessoas. A pessoa restante exige um sétimo veículo.
64|30 10 15 25 35|Um uniforme combina uma de cinco camisas, uma de três calças e um de dois calçados. Quantas combinações?|Cada camisa admite seis pares de calça e calçado. 5 × 3 × 2 = 30.
51|16 10 13 22 30|Some quatro a um número, multiplique a soma por três e obtenha 60. Qual foi o número?|Reverta a ordem. 60 ÷ 3 = 20. Depois, 20 − 4 = 16.
32|144 120 72 168 288|Qual é o valor de 36 × 8 ÷ 2?|Metade de oito é quatro. Calcule 36 × 4 = 144.
13|9 8 7 10 11|Há 121 pedidos. A equipe local cuida de 25. Cada equipe externa aceita no máximo 11. Quantas equipes externas são necessárias no mínimo?|Restam 121 − 25 = 96. Oito equipes cuidam de 88, nove de até 99.
24|48 36 18 9 24|Três turnos têm quatro guichês cada. Cada guichê emite quatro fichas. Quantas fichas são emitidas?|Há 3 × 4 = 12 guichês em atividade nos turnos. São 12 × 4 = 48 fichas.
41|11 4 17 8 5|Quanto vale (12 + 9) ÷ 3 + 4?|O grupo soma 21. Calcule 21 ÷ 3 = 7 e 7 + 4 = 11.
64|18 15 21 13 12|Há doze credenciais azuis e nove verdes. Três verdes foram canceladas. Quantas continuam válidas?|Restam 9 − 3 = 6 verdes. Reúna as 12 azuis e as seis verdes.

51|31 23 28 35 39|Subtraí sete do total, dividi o restante por quatro e somei cinco. Obtive onze. Qual era o total?|Desfaça a soma. 11 − 5 = 6. Volte à quantidade inicial com 6 × 4 + 7 = 31.
22|91 88 99 94 83|Em uma divisão por oito, o quociente é onze e o resto é três. Qual o dividendo?|Oito grupos de onze mais o resto dão 8 × 11 + 3 = 91.
43|−10 −7 7 1 −13|Calcule −4 − (8 − 11) × (−2).|O primeiro grupo dá −3. O produto por −2 dá 6. Então −4 − 6 = −10.
64|43 51 35 59 39|Dois cursos têm 28 e 23 inscritos. Oito cursam ambos. Quantas pessoas distintas frequentam pelo menos um?|Na soma 28 + 23 = 51, oito foram contadas duas vezes. Retire uma cópia de cada. 51 − 8 = 43.
12|125 121 124 126 130|Cada pasta cheia leva 11 fichas. Há onze pastas cheias e quatro fichas sem pasta. Se forem retiradas duas fichas e outras duas entrarem, qual o total final?|As trocas se anulam. Conte 11 × 11 + 4 = 125 fichas.
33|18 24 6 −18 12|Calcule 6 × [5 − (−2)] − 24.|A diferença no colchete é 7. Calcule 6 × 7 = 42 e depois 42 − 24 = 18.

21|13 12 14 11 15|Nove fardos de 16 unidades e doze unidades avulsas serão reembalados em dúzias. Quantas dúzias completas haverá?|O total é 9 × 16 + 12 = 156 unidades. Cada dúzia usa doze. 156 ÷ 12 = 13.
62|17 26 8 9 35|De 80 moradores, 38 usam ônibus, 34 usam trem e nove usam ambos. Quantos não usam nenhum dos dois?|Usam ao menos um dos dois 38 + 34 − 9 = 63 moradores. Restam 80 − 63 = 17.
23|6 5 7 8 9|Um auditório com 53 lugares reserva oito para a equipe e sete para imprensa. Quantas sessões no mínimo atendem 220 usuários se as reservas se repetem?|A cada sessão sobram 53 − 8 − 7 = 38 cadeiras. Cinco sessões atendem 190 e seis atendem até 228.
64|28 32 36 24 30|Quatro trilhas combinam com nove oficinas, mas cada trilha é incompatível com duas oficinas. Quantos pares válidos existem?|Há sete oficinas possíveis por trilha. 4 × (9 − 2) = 28 pares.

51|23 24 26 27 28|Um depósito tinha pacotes de sete peças. Acrescentou 13 peças, descartou seis e distribuiu o restante em 14 caixas com doze peças cada. Quantos pacotes havia?|As caixas receberam 14 × 12 = 168. Antes das alterações havia 168 + 6 − 13 = 161. Divida por sete para obter 23 pacotes.
62|33 25 17 41 45|Em 150 prontuários, 68 têm anotação A e 57 têm B. Oito têm ambas. Quantos prontuários não têm nenhuma das duas anotações?|Pelo menos uma anotação ocorre em 68 + 57 − 8 = 117. O complemento é 150 − 117 = 33.
23|13 10 11 12 14|Serão feitos 280 atendimentos. Três guichês atendem oito por hora cada um. Na primeira hora só funciona um. Quantas horas inteiras no mínimo são necessárias, contando a primeira?|Após oito atendimentos faltam 272. Onze horas adicionais comportam 264, doze comportam 288. Somando a primeira hora são 13.
64|73 90 81 80 72|Uma senha tem dois algarismos diferentes, de zero a nove. O primeiro não pode ser zero e o último não pode ser cinco. Quantas senhas?|Dos 9 × 9 = 81 pares, oito repetem o algarismo, de um a nove exceto cinco. Retire oito e obtenha 73.

23|17 15 16 18 19|Uma van comporta 14 pessoas, incluindo um motorista e um monitor. A cada quarta viagem, quatro lugares adicionais ficam indisponíveis. Quantas viagens no mínimo transportam 177 usuários?|Um ciclo de quatro viagens transporta 3 × 12 + 8 = 44 usuários. Quatro ciclos transportam 176. Ainda falta um usuário, portanto são necessárias 17 viagens.
64|27 23 26 32 38|Entre 100 pessoas, 45 leem A, 36 leem B e 30 leem C. Leem A e B 18, A e C 13, B e C 12. Cinco leem os três. As interseções incluem os leitores dos três. Quantas não leem nenhum?|A união é 45 + 36 + 30 − 18 − 13 − 12 + 5 = 73. O complemento vale 100 − 73 = 27.
`,`
11|73 71 27 83 63|Uma expedição percorreu 29 km de manhã e 44 km à tarde. Quantos quilômetros no dia?|Acumule as distâncias. 29 + 44 = 73 km.
12|36 38 54 26 35|O relógio marca 9 minutos de um atendimento de 45 minutos. Quantos ainda faltam?|A duração total menos a parte decorrida é 45 − 9 = 36 minutos.
23|84 19 12 72 96|Cada uma das sete seções precisa de uma dúzia de lápis. Quantos devem ser comprados?|Uma dúzia contém doze. Sete dúzias totalizam 7 × 12 = 84 lápis.
24|9 7 8 10 11|Quantas notas de dez reais representam exatamente noventa reais?|Divida o valor pelo de uma nota. 90 ÷ 10 = 9 notas.
33|300 200 250 350 400|Qual o triplo de uma centena?|Uma centena equivale a 100. Multiplique 3 × 100 = 300.
42|−2 2 12 −12 7|O marcador começa em 5 e recua sete unidades na reta. Onde termina?|Recue cinco até o zero e mais duas. 5 − 7 = −2.
54|15 10 20 30 45|O produto de um fator por quatro é 60. Qual é o fator?|Inverta a operação. 60 ÷ 4 = 15 e 15 × 4 = 60.
61|21 18 24 27 42|Houve 17 inscrições individuais e duas inscrições de duplas, todas de pessoas diferentes. Quantas pessoas se inscreveram?|As duplas somam quatro pessoas. Acrescente a 17 para obter 21.

11|25 15 35 125 75|O depósito tem 75 sacos e precisa chegar a 100. Quantos faltam?|Complete a distância até o alvo. 100 − 75 = 25 sacos.
32|625 600 650 525 125|Qual é o quadrado de 25?|Multiplique 25 por 100 e depois divida por quatro. 2.500 ÷ 4 = 625.
53|18 26 13 22 36|Faltavam nove amostras e, ao repor essas nove, o conjunto atingiu 27. Quantas havia no início?|Desfaça a reposição. 27 − 9 = 18.
24|4 3 5 6 7|Quantos dias ficam além de semanas completas em 39 dias consecutivos?|Cinco semanas usam 5 × 7 = 35 dias. A sobra é 39 − 35 = 4.
42|12 6 9 16 24|Calcule 48 ÷ (7 − 3).|A diferença entre parênteses vale 4. Logo 48 ÷ 4 = 12.
53|6 5 7 8 9|Um número multiplicado por si próprio dá 36. Qual é o número positivo?|Os produtos próximos são 5 × 5 = 25 e 7 × 7 = 49. O quadrado procurado é 6 × 6 = 36.
34|2 6 8 10 12|Determine o resto de 302 na divisão por 25.|Doze grupos de 25 chegam a 300. Retire esse múltiplo para encontrar 302 − 300 = 2.
11|43 53 37 57 63|A sessão começou às 8h52 e terminou às 9h35 do mesmo dia. Quantos minutos durou?|Faltavam oito minutos para as nove horas. Some os 35 minutos posteriores. 8 + 35 = 43.

41|26 14 18 32 20|Calcule 2 × 7 + 36 ÷ 3.|Resolva antes o produto e a divisão. 14 + 12 = 26.
42|5 20 10 15 25|Calcule 100 ÷ 5 ÷ 4.|Faça as divisões da esquerda para a direita. 100 ÷ 5 = 20 e 20 ÷ 4 = 5.
23|11 10 9 12 13|Um texto de 1.001 linhas será impresso com até 100 linhas por página. Qual é o mínimo de páginas?|Dez páginas recebem 1.000 linhas. A linha restante precisa de mais uma página.
64|21 14 28 42 49|Sete equipes se enfrentam uma única vez por par. Quantas partidas acontecem?|Cada equipe encontra seis adversárias. O produto 7 × 6 conta cada encontro duas vezes. Divida 42 por dois.
51|12 8 10 16 18|Um valor foi dobrado e depois diminuído de seis. O resultado foi 18. Qual era o valor?|Some seis antes de dividir. (18 + 6) ÷ 2 = 12.
32|96 72 48 112 128|Calcule 16 × 18 ÷ 3.|Como 18 ÷ 3 = 6, o resultado é 16 × 6 = 96.
13|6 7 5 8 9|Um corredor tem 41 metros. Há cinco metros prontos. Cada dia rende até seis metros. Quantos dias adicionais no mínimo são necessários?|Restam 41 − 5 = 36 metros. São necessários 36 ÷ 6 = 6 dias.
24|105 100 35 63 84|Cinco equipes têm sete servidores cada. Cada servidor analisa três processos e nenhum processo é distribuído a mais de um servidor. Quantos processos ao todo?|São 5 × 7 = 35 servidores. Cada um analisa três. 35 × 3 = 105.
41|25 15 10 20 35|Quanto vale 5 × (11 − 24 ÷ 4)?|Primeiro 24 ÷ 4 = 6. Depois 11 − 6 = 5. Multiplique por cinco.
64|32 30 28 34 36|Há 18 nomes em uma lista e 20 na outra, seis em comum. Quantos nomes distintos há entre as duas?|A soma 38 conta seis nomes duas vezes. Subtraia seis e obtenha 32.

51|20 18 21 24 26|O dobro da soma de um número com cinco foi reduzido de oito para ficar em 42. Qual era o número?|Restaure 42 + 8 = 50. A soma era 50 ÷ 2 = 25. Retire cinco.
22|67 63 69 73 70|Uma divisão tem quociente nove e resto quatro. O divisor é três unidades maior que o resto. Qual era o dividendo?|O divisor vale 4 + 3 = 7. O dividendo é 7 × 9 + 4 = 67.
43|30 18 −30 24 36|Quanto vale (−6) × (2 − 7)?|A subtração dá −5 e o produto de dois negativos é positivo. 6 × 5 = 30.
64|24 12 35 36 47|Em um grupo, 35 falam inglês, 23 falam espanhol e 11 falam ambos. Quantos falam inglês mas não espanhol?|Retire os bilíngues do total de falantes de inglês. 35 − 11 = 24.
52|107 102 112 109 115|O quociente de uma divisão natural por seis é 17. Qual o maior dividendo possível?|O maior resto é cinco. Calcule 6 × 17 + 5 = 107.
33|−1 1 7 −7 5|Calcule 3 − [8 − 2 × (−1 + 3)].|O grupo interno vale 2. O colchete dá 8 − 4 = 4. Por fim, 3 − 4 = −1.

21|16 15 17 18 20|Oito caixas de 25 peças perderam duas peças cada por avaria. O restante foi embalado em lotes de onze. Quantos lotes completos foram feitos?|Há 8 × 23 = 184 peças boas. Dezesseis lotes usam 176. Com as oito restantes não se completa outro.
62|28 32 40 44 52|Em um turno de 120 pessoas, 53 usam o sistema A. Entre as que não usam A, 39 usam B. Quantas não usam nenhum deles?|Há 120 − 53 = 67 pessoas fora de A. Dentre elas, retire as 39 de B. Restam 28 sem nenhum sistema.
23|8 7 6 9 10|Uma impressora opera em lotes de até 35 folhas. As cinco primeiras de cada lote são testes. Qual o mínimo de lotes para obter 235 folhas válidas?|Sobram 30 folhas úteis por lote. Sete lotes fazem 210, oito chegam a 240.
64|96 90 100 110 120|Um código tem uma letra entre A e L, em sequência alfabética, e um algarismo de zero a nove, exceto 3 e 8. Quantos códigos diferentes existem?|São doze letras e oito algarismos admitidos. 12 × 8 = 96.

51|21 19 22 23 24|Uma entrega chegou em sacos de treze itens. Dois sacos foram devolvidos fechados. Ao repartir o restante em dezessete caixas, couberam catorze itens em cada uma e sobraram nove. Quantos sacos chegaram?|Recomponha o lote aproveitado. Há 17 × 14 + 9 = 247 itens, equivalentes a dezenove sacos de treze. Acrescente os dois devolvidos.
62|17 34 29 39 44|De 200 pessoas, 34 não usam nenhum de dois serviços. O primeiro atende 93 e o segundo atende 90. Quantas usam ambos?|Há 200 − 34 = 166 usuárias de pelo menos um serviço. Somando os atendidos separadamente, contamos 93 + 90 = 183. As dezessete contagens extras correspondem a quem usa ambos.
23|10 8 9 11 12|Cada viagem leva até 23 caixas, exceto as duas primeiras, limitadas a 15 cada. Quantas viagens no mínimo transportam 210 caixas?|Depois de 30 caixas, faltam 180. Sete viagens normais levam 161 e oito levam 184. Conte também as duas iniciais.
64|42 36 40 48 54|Há oito oficinas pela manhã e seis à tarde. Três das matinais não admitem combinação com duas das vespertinas. Todas as outras combinações são aceitas. Quantos pares manhã e tarde são possíveis?|Dos 8 × 6 = 48 pares retire 3 × 2 = 6 incompatibilidades. Restam 42.

23|14 12 13 15 16|Dois setores juntos recebem até 20 pedidos por hora. Na primeira hora só recebem doze. A cada hora múltipla de quatro a capacidade conjunta cai a dez. Qual o prazo mínimo em horas inteiras para 237 pedidos?|Em doze horas o limite é 12 × 20 − 8 − 3 × 10 = 202. A décima terceira hora eleva o total a 222, a seguinte a 242.
64|69 57 63 74 81|Há três listas de 32, 29 e 24 nomes. As interseções dos três pares têm sete, seis e cinco nomes e incluem dois nomes presentes nas três. Quantos nomes distintos aparecem?|Some 32 + 29 + 24 = 85. Desconte 7 + 6 + 5 = 18 e recoloque os dois da interseção tripla. 85 − 18 + 2 = 69.
`],
 'D08.M03':[`
11|42 32 34 36 38|Considere 32, 34, 36, 38 e 42. Qual destas quantidades pode ser dividida em fileiras de sete, sem sobra?|Percorra 7, 14, 21, 28, 35 e 42. Apenas o último aparece entre as opções.
12|6 4 7 8 9|Considere 4, 6, 7, 8 e 9. Que tamanho de lote, entre os indicados, divide exatamente 30 pastas?|Trinta pastas formam cinco lotes de seis. Os demais tamanhos deixam sobra.
23|85 81 82 83 84|Considere 81, 82, 83, 84 e 85. Qual código numérico termina em um algarismo compatível com a divisão exata por cinco?|Os finais possíveis são zero e cinco. Entre as opções só aparece o final cinco.
24|28 19 23 31 35|Considere 19, 23, 28, 31 e 35. Qual número de participantes permite formar apenas duplas, sem deixar ninguém de fora?|Um número par termina em 0, 2, 4, 6 ou 8. O único par é 28.
61|36 27 30 33 45|Qual o menor múltiplo de nove estritamente maior que 30?|Três noves dão 27, abaixo do limite. Quatro noves dão 36.
11|0 1 2 3 4|Qual o menor múltiplo não negativo de 13?|Zero é permitido. De fato, 13 × 0 = 0.
12|1 2 3 4 5|Qual o único divisor positivo comum a 8 e 9?|Os divisores positivos de 8 são 1, 2, 4 e 8. Os de 9 são 1, 3 e 9. Só o 1 se repete.
23|2 1 3 4 5|Quantos múltiplos de cinco há de 11 a 20, incluindo os extremos?|Conte 15 e 20. O dez fica fora do intervalo.

31|29 21 25 27 33|Considere 21, 25, 27, 29 e 33. Qual dos números tem precisamente dois divisores positivos?|Os compostos da lista têm fator 3 ou 5. Para 29 basta testar 2, 3 e 5. Nenhum divide exatamente.
22|351 341 352 354 355|Considere 341, 351, 352, 354 e 355. Qual protocolo numérico é divisível por nove?|Some os algarismos. Em 351 a soma é 3 + 5 + 1 = 9. As demais somas ficam em 8, 10, 12 e 13.
23|716 718 722 726 730|Considere 716, 718, 722, 726 e 730. Qual dessas quantidades pode ser repartida em quatro partes inteiras iguais?|Basta testar as duas casas finais. Apenas 16 é múltiplo de quatro entre 16, 18, 22, 26 e 30.
24|138 135 136 140 145|Considere 135, 136, 138, 140 e 145. Qual destes números passa simultaneamente nos testes de divisibilidade por dois e por três?|Exija final par e soma de algarismos múltipla de três. Em 138, o final é 8 e a soma é 12.
31|2 0 1 3 4|Quantos números primos há no conjunto 1, 2, 3, 4, 6 e 9?|Um não é primo. Quatro, seis e nove têm divisores intermediários. Restam dois e três.
22|3 0 1 2 4|Quantos dos números 90, 99, 109 e 117 são divisíveis por nove?|As somas dos algarismos são 9, 18, 10 e 9. Só a terceira falha no teste.
23|8 4 5 6 7|Qual o maior algarismo possível na unidade de um múltiplo de quatro entre 320 e 329?|As terminações possíveis são 20, 24 e 28. A unidade máxima é oito.
24|54 45 52 56 63|Qual é o menor múltiplo de seis maior que cinquenta?|Oito grupos de seis chegam a 48. O grupo seguinte leva a 54, número par cuja soma dos algarismos é nove.

31|7 2 3 4 6|Qual é o maior fator primo de 84?|Divida sucessivamente por primos. Obtenha 84 = 2 × 2 × 3 × 7. O maior deles é sete.
22|4 1 3 6 7|Qual algarismo deve ficar entre o cinco das centenas e o nove das unidades para tornar o número divisível por nove?|Sem a lacuna a soma é 14. Para atingir o próximo múltiplo de nove, 18, faltam quatro unidades.
43|18 6 9 12 36|Rolos de 54 e 90 metros serão cortados sem sobras em tiras iguais de comprimento inteiro. Qual o maior comprimento em metros?|O MDC de 54 e 90 é o de 54 e 36, que é 18. São três tiras de um rolo e cinco do outro.
54|60 15 30 45 90|Duas luzes acendem agora. Uma pisca a cada doze segundos e a outra a cada quinze. Em quantos segundos voltarão a acender juntas pela primeira vez?|Os primeiros múltiplos positivos de quinze são 15, 30, 45 e 60. Só o último também é múltiplo de doze.
31|5 2 3 4 6|Quantos fatores primos, contando repetições, aparecem na decomposição de 72?|Escreva 72 = 8 × 9 = 2 × 2 × 2 × 3 × 3. São cinco fatores.
22|3 0 1 2 4|Quantos algarismos diferentes podem ser colocados à direita de 41 para formar um múltiplo de três?|A soma conhecida é cinco. Chegue a 6, 9 ou 12 com os algarismos 1, 4 ou 7.
43|14 7 21 28 42|Uma escola vai repartir 42 livros e 56 revistas em kits idênticos, usando tudo. Quantos kits pode montar no máximo?|O número de kits divide os dois totais. Como a diferença é 14 e 14 divide ambos, esse é o máximo.
54|72 18 36 54 144|Um lote de fichas pode ser dividido sem sobras tanto em pacotes de oito quanto em pacotes de dezoito. Qual o menor total positivo possível?|Dezoito já traz um fator 2. Multiplique por quatro para completar o fator 8. O MMC é 72.
31|3 1 2 4 5|Quantos primos distintos dividem 150?|A fatoração 2 × 3 × 5 × 5 reúne três primos distintos. O cinco repetido conta uma vez.
22|6 0 2 4 8|Qual o maior algarismo que pode ser colocado à direita de 72 para obter um múltiplo de seis?|O final precisa ser par. A soma começa em nove e exige acrescentar um múltiplo de três. Restam zero e seis, e o maior é seis.

51|48 16 24 32 96|Três rondas partiram juntas às 7h. Seus intervalos são 8, 12 e 16 minutos. Quantos minutos depois sairão juntas novamente pela primeira vez?|O período comum de 8 e 16 é 16. Os múltiplos positivos de 16 chegam a 48 antes de encontrar outro divisível por 12.
42|7 5 6 12 84|Distribua 36 lápis e 48 canetas pelo maior número de kits idênticos, sem sobras. Quantos objetos vão em cada kit?|O MDC é 12. Em cada kit vão 36 ÷ 12 = 3 lápis e 48 ÷ 12 = 4 canetas, totalizando sete objetos.
63|4 1 2 3 6|Quantos divisores positivos de 60 são pares e maiores que dez?|Os divisores maiores que dez são 12, 15, 20, 30 e 60. Dos cinco, quatro são pares.
64|47 42 44 45 49|Um total entre 40 e 50 deixa resto dois ao ser dividido por cinco e por nove. Qual é o total?|Retire dois para achar um múltiplo comum. O MMC é 45. Devolva dois e confira 47.
51|25 15 20 30 35|Dois avisos soaram juntos há cinco minutos. Os intervalos são dez e quinze minutos. Quantos minutos faltam para a próxima coincidência?|O MMC é 30. Como cinco minutos do ciclo já passaram, faltam 25.
42|8 4 6 10 12|Há 40 cartazes, 56 faixas e 72 adesivos. Qual o maior número de postos que podem receber a mesma composição, sem sobras?|O MDC de 40 e 56 é oito e oito também divide 72. Cada posto recebe cinco cartazes, sete faixas e nove adesivos.

51|5 4 6 8 10|Um par de faróis sincronizou no minuto zero. Os períodos são doze e dezoito minutos. Quantas coincidências ocorrem do minuto 30 ao 180, inclusive?|O MMC é 36. Conte os instantes 36, 72, 108, 144 e 180. A última marca faz parte do intervalo.
42|12 8 16 24 48|Serão distribuídas 96 senhas azuis e 144 verdes, igualmente por posto. Cada posto tem de receber pelo menos sete azuis. Qual o maior número possível de postos, sem sobras?|O MDC é 48. O limite das azuis permite no máximo treze postos. O maior divisor de 48 até treze é doze.
63|8 3 4 6 12|Quantos divisores positivos de 180 são múltiplos de seis?|Escreva cada divisor como seis vezes um divisor de 30. Os divisores de 30 são 1, 2, 3, 5, 6, 10, 15 e 30.
64|73 65 71 79 81|Um número entre 60 e 85 deixa resto um por oito e por nove. Qual é ele?|Retire um e procure um múltiplo de 72 na faixa reduzida. Só cabe 72. O número é 73.

51|3 2 4 5 6|Sinais ativos desde o minuto zero têm períodos de 6, 10 e 15 minutos. De 0 a 120, inclusive, quantas coincidências há fora do bloqueio do minuto 30 ao 60, inclusive?|O período comum é 30. Das cinco coincidências em 0, 30, 60, 90 e 120, exclua 30 e 60. Sobram três.
42|9 6 12 15 18|Queremos kits idênticos com 108 copos e 162 guardanapos. Cada kit precisa ter de 10 a 15 copos. Qual o maior número de kits usando tudo?|O MDC é 54. A faixa de copos permite de oito a dez kits. Apenas nove divide 54. Cada kit recebe doze copos.
63|4 2 3 5 6|Quantos divisores positivos de 360 são múltiplos de doze mas não de 24?|Escreva o divisor como doze vezes um divisor ímpar de 30. As escolhas são 1, 3, 5 e 15. Os divisores procurados são 12, 36, 60 e 180.
64|124 64 94 154 184|Qual o menor inteiro acima de cem que deixa resto quatro ao ser dividido por seis e por dez e é divisível por quatro?|A forma é 30 vezes um inteiro mais quatro. Acima de cem o primeiro candidato é 124, que também é múltiplo de quatro.

51|4 3 5 6 7|Dois equipamentos operam a cada oito e doze minutos desde o minuto zero. O segundo não opera nos minutos múltiplos de 36. Quantos acionamentos simultâneos há depois do minuto 24 e até o minuto 168, inclusive?|O MMC é 24. Restam 48, 72, 96, 120, 144 e 168 antes da exclusão. Retire 72 e 144, múltiplos de 36. Sobram quatro.
64|149 89 119 179 209|Qual o menor inteiro maior que cem que deixa resto cinco por doze, resto nove por dez e resto dois por sete?|Os dois primeiros testes admitem 29 mais múltiplos de 60. Acima de cem, 149 é o primeiro. Ele deixa resto dois na divisão por sete, pois 149 = 21 × 7 + 2.
`,`
11|28 24 26 30 32|Continue a sequência de múltiplos consecutivos de quatro. Depois de 16, 20 e 24, qual vem?|A passagem de um múltiplo ao seguinte acrescenta quatro. Faça 24 + 4 = 28.
12|3 4 5 6 8|Considere 3, 4, 5, 6 e 8. Qual destes números é divisor de 21?|A igualdade 21 = 3 × 7 mostra que três divide 21. Os demais deixam resto.
23|40 41 42 43 44|Considere 40, 41, 42, 43 e 44 reais. Qual total pode ser pago apenas com notas de cinco reais, sem troco?|O valor deve terminar em zero ou cinco. Quarenta reais correspondem a oito notas.
24|1 0 2 3 4|Qual é o resto da divisão de um número ímpar positivo por dois?|Pares deixam resto zero. Um ímpar tem uma unidade além de um número par.
61|48 44 52 56 60|Qual o maior múltiplo de oito estritamente abaixo de 54?|Seis vezes oito dá 48. Sete vezes oito dá 56 e ultrapassa o limite.
11|4 2 3 5 6|Quantos múltiplos positivos de onze não superam 50?|Enumere 11, 22, 33 e 44. O próximo, 55, excede 50.
12|17 0 1 2 34|Qual é o maior divisor positivo de 17?|O próprio 17 divide o total, com quociente um. Nenhum inteiro maior o divide exatamente.
23|90 91 92 93 95|Considere 90, 91, 92, 93 e 95. Qual número da lista é múltiplo de cinco e também par?|O cinco exige final zero ou cinco. A paridade elimina o cinco, deixando 90.

31|11 7 9 10 12|Qual é o primeiro primo depois de oito?|Nove é três ao quadrado e dez é par. Onze não tem divisores positivos além de um e dele próprio.
22|1 2 3 4 8|Qual o resto da divisão de 712 por nove?|A soma 7 + 1 + 2 = 10 deixa resto um por nove. Confira 712 = 9 × 79 + 1.
23|2 1 3 4 5|Quantos números de 125 a 133, inclusive, são divisíveis por quatro?|Os finais 28 e 32 são múltiplos de quatro. Isso dá 128 e 132, dois números.
24|72 66 68 70 74|Um número entre 67 e 75 é múltiplo de seis. Qual é ele?|Entre os pares da faixa apenas 72 tem soma de algarismos divisível por três. Seis vezes doze confirma.
31|2 1 3 5 7|Qual é o único número primo par?|Qualquer par maior que dois tem dois como divisor intermediário. O próprio dois só admite um e dois como divisores positivos.
22|999 990 998 997 989|Qual o maior múltiplo de nove com três algarismos?|O maior número de três algarismos é 999 e a soma 27 é múltipla de nove. Não é preciso recuar.
23|3 0 1 2 4|Entre 216, 232, 250 e 264, quantos permitem dividir o total em quatro grupos iguais, sem resto?|Teste os pares finais. 16, 32 e 64 passam. O final 50 deixa resto dois.
24|5 1 2 3 4|Quantas unidades faltam a 115 para chegar ao múltiplo de seis imediatamente seguinte?|Dezenove grupos completam 114. Vinte completam 120. Para ir de 115 a 120 faltam cinco.

31|3 1 2 4 5|Qual o expoente do fator dois na decomposição prima de 120?|As divisões por dois produzem 60, 30 e 15. O quociente agora é ímpar, então foram três divisões exatas.
22|1 0 2 3 4|Quantos algarismos podem ficar entre o oito das centenas e o dois das unidades para obter divisibilidade por quatro e por três ao mesmo tempo?|O final exige dezena ímpar. Para a soma 10 mais a dezena ser múltipla de três, cabem 2, 5 ou 8. Entre estes, só cinco é ímpar.
43|9 3 6 12 18|Uma parede de 45 por 63 decímetros será coberta por ladrilhos quadrados iguais, alinhados e sem cortes. Qual o maior lado inteiro, em decímetros?|O lado deve dividir ambas as dimensões. O MDC de 45 e 63 é nove. Serão cinco por sete ladrilhos.
54|42 6 7 14 21|Duas embalagens trazem seis e sete unidades, respectivamente. Qual o menor total positivo que se pode obter com pacotes inteiros de qualquer um dos dois tamanhos, sem misturar?|Como seis e sete são coprimos, o MMC é o produto. Sete pacotes de seis e seis pacotes de sete resultam em 42.
31|12 4 6 8 10|Quantos divisores positivos tem 72?|Em 72 = 2³ × 3², o expoente de dois pode ir de zero a três e o de três de zero a dois. São 4 × 3 escolhas.
22|4 0 2 6 8|Qual o menor algarismo que se pode acrescentar à direita de 23 para formar um múltiplo de nove?|A soma parcial é cinco. Para chegar a nove acrescente quatro. O número 234 é 26 × 9.
43|5 3 4 8 10|Uma chapa de 30 por 50 cm vira quadrados iguais do maior lado possível, sem perdas e com cortes paralelos às bordas. Quantos quadrados há ao longo do lado maior?|O MDC de 30 e 50 é dez centímetros. No lado de 50 cabem 50 ÷ 10 = 5 quadrados.
54|4 2 3 5 6|O mesmo estoque pode encher caixas de quinze ou caixas de vinte, sem sobras nos dois casos. Se o estoque tem a menor quantidade positiva possível, quantas caixas de quinze ele enche?|O menor estoque é o MMC de 15 e 20, igual a 60. A pergunta pede caixas. Divida 60 por 15.
31|5 2 3 4 6|Qual o menor fator primo de 175?|O número é ímpar e a soma dos algarismos é treze, afastando dois e três. O final cinco confirma o divisor cinco.
22|7 1 3 5 9|Qual o maior algarismo que pode ficar entre o três das centenas e o dois das unidades para que o total seja múltiplo de três?|A soma começa em cinco. Acrescente 1, 4 ou 7 para chegar a 6, 9 ou 12. O maior algarismo possível é sete.

51|72 36 48 54 108|Dois ônibus saem juntos às 9h. O primeiro faz o percurso em 18 minutos e o segundo em 24, ambos sem pausas. Quantos minutos até voltarem ao ponto de partida ao mesmo tempo?|Três voltas de 24 e quatro de 18 levam 72 minutos. Nenhum múltiplo positivo menor de 24 é múltiplo de 18.
42|7 4 11 14 22|Uma equipe recebeu 44 pastas e 77 envelopes. Após montar o maior número de conjuntos idênticos sem sobras, quantos envelopes há por conjunto?|O MDC é onze. Divida os 77 envelopes por onze, obtendo sete por conjunto.
63|5 2 3 4 6|Quantos divisores ímpares positivos de 90 são maiores que um?|Os ímpares dividem 45. Excluído o um, há 3, 5, 9, 15 e 45, cinco divisores.
64|52 48 50 54 56|Cinquenta e poucas fichas deixam resto quatro em grupos de oito e resto dois em grupos de cinco. Qual o total entre 50 e 59?|Só 52 e 57 deixam resto dois por cinco nessa faixa. Desses, 52 = 6 × 8 + 4 atende ao outro teste.
51|8 3 4 5 6|Duas máquinas iniciam juntas e repetem o ciclo a cada nove e doze minutos. Quantos ciclos a máquina de período mais curto completa até a segunda coincidência depois do início?|As coincidências voltam a cada 36 minutos. Na segunda passaram 72 minutos. A máquina mais rápida faz 72 ÷ 9 = 8 ciclos.
42|9 6 12 18 27|Distribua 27 técnicos e 45 auxiliares por equipes com composição idêntica. Usando todos, qual o maior número de equipes com pelo menos dois técnicos em cada?|O máximo pelo MDC é nove. Como cada equipe fica com três técnicos e cinco auxiliares, a condição é atendida.

51|7 5 6 8 9|Eventos de períodos quatro e dez minutos coincidem às 10h. Quantas coincidências ocorreram das 9h até as 11h, incluindo os dois extremos, se os ciclos já funcionavam antes?|O período comum é vinte minutos. Conte três coincidências antes das 10h, a das 10h e mais três até as 11h.
42|10 5 6 15 30|Há 60 ingressos comuns e 90 especiais. Cada escola recebe a mesma composição com pelo menos oito especiais. Usando tudo, no máximo quantas escolas participam?|O total de escolas divide o MDC, 30. Com oito especiais por escola o limite é onze escolas. Dez é o maior divisor de 30 até onze.
63|5 2 3 4 6|Quantos divisores positivos de 240 são simultaneamente múltiplos de cinco e menores que 40?|Escreva cinco vezes um divisor de 48 menor que oito. Os possíveis fatores são 1, 2, 3, 4 e 6. Isso produz cinco divisores.
64|83 71 77 87 95|Qual inteiro de 75 a 90 deixa resto três por oito e é dois a menos que um múltiplo de cinco?|Deixe dois a menos que 80, 85 ou 90. Nos candidatos 78, 83 e 88, só 83 deixa resto três por oito.

51|4 2 3 5 6|Dois alertas repetem a cada quinze e vinte minutos. O primeiro toca no minuto zero e o segundo no minuto cinco. Quantas coincidências há até o minuto 230, inclusive?|O primeiro encontro é no minuto 45, múltiplo de quinze e cinco além de 40. Repita a cada 60 minutos para obter 45, 105, 165 e 225.
42|18 9 12 15 24|Há 144 rótulos azuis e 216 brancos. Forme o máximo de conjuntos idênticos, sem sobra, com pelo menos 17 e no máximo 24 rótulos por conjunto. Quantos conjuntos são possíveis nessa montagem?|Existem 360 rótulos. A faixa permite entre quinze e 21 conjuntos. O número deve dividir o MDC, 72. O maior divisor nessa faixa é dezoito.
63|4 2 3 5 6|Quantos divisores positivos de 540 são múltiplos de nove, pares e não divisíveis por cinco?|Na decomposição 2² × 3³ × 5, use uma ou duas potências de dois e expoente dois ou três para o três. Exclua o cinco. São quatro escolhas.
64|121 112 116 124 128|Encontre o menor inteiro de três algarismos que deixa resto um tanto por oito quanto por quinze e cuja soma de algarismos é quatro.|O MMC é 120. O primeiro da forma 120 vezes um natural mais um com três algarismos é 121. A soma é quatro.

51|4 2 3 5 6|A primeira ronda passa no minuto zero e a cada doze minutos. A segunda começa no minuto seis e passa a cada dezoito. A cancela está fechada nos minutos múltiplos de 48. Quantas coincidências com a cancela aberta há do minuto zero ao 180, inclusive?|Os encontros começam no minuto 24 e se repetem a cada 36. A lista é 24, 60, 96, 132 e 168. Só 96 é múltiplo de 48, deixando quatro encontros.
64|413 113 173 233 353|Qual o menor inteiro acima de cem que deixa resto três por dez, resto cinco por doze e é múltiplo de sete?|Os testes por dez e doze dão 53 mais múltiplos de 60. Acima de cem, 113, 173, 233, 293 e 353 deixam restos 1, 5, 2, 6 e 3 por sete. O próximo é 413, igual a 59 × 7.
`],
 'D08.M04':[`
11|3/8 5/8 3/5 8/3 1/3|Uma caixa tem oito peças iguais em massa. Três são de metal. Que fração das peças é de metal?|Use o total, oito, no denominador. As três peças procuradas vão no numerador. A fração é 3/8.
22|0,07 0,7 7 0,17 0,007|Qual decimal representa exatamente sete centésimos?|A segunda posição depois da vírgula indica os centésimos. Escreva zero décimos e sete centésimos.
23|42% 24% 4,2% 58% 0,42%|Um painel tem cem quadrinhos iguais, dos quais 42 estão verdes. Que porcentagem está verde?|Porcentagem conta partes por cem. Quarenta e dois em cem correspondem a 42%.
44|7/3 5/3 3/7 2/3 8/3|Como escrever dois inteiros e um terço em uma só fração?|Cada inteiro contém três terços. Seis terços mais um terço dão sete terços.
71|27 3 9 12 18|Se um terço de um lote corresponde a nove volumes, quantos volumes há no lote inteiro?|Três partes iguais de nove volumes reconstituem 3 × 9 = 27 volumes.
11|5/6 1/6 1/5 6/5 1/2|Uma barra tem seis partes iguais. Uma foi usada. Que fração permanece?|Sobram cinco partes do total inicial de seis. Registre 5/6.
22|53 5 3 35 530|Quantos centésimos formam 0,53?|A notação 0,53 equivale a 53/100. São cinquenta e três centésimos.
44|2 1 3 4 5|Quantos inteiros completos cabem em onze quartos?|Oito quartos formam dois inteiros. Sobram três quartos, insuficientes para mais um inteiro.

21|3/4 2/3 1/3 3/8 6/4|Qual a forma irredutível de 18/24?|O MDC de 18 e 24 é seis. Divida em cima e embaixo por seis para obter 3/4.
22|7/10 3/5 2/5 1/2 1/4|Considere 3/5, 2/5, 1/2, 7/10 e 1/4. Qual a maior fração de um mesmo terreno entre as frações dadas?|Converta para decimais. A maior parcela vale 0,70. As outras valem 0,60, 0,40, 0,50 e 0,25.
33|18 6 9 12 24|Em 30 processos, três quintos já foram analisados. Quantos passaram pela análise?|Um quinto vale 30 ÷ 5 = 6. Três quintos valem 3 × 6 = 18.
24|8% 0,08% 0,8% 80% 800%|Uma taxa é escrita como 0,08 na forma decimal. Qual é a escrita percentual?|Multiplique a forma decimal por cem antes do sinal de porcentagem. O resultado é 8%.
21|12 6 8 10 15|Qual é o numerador de uma fração equivalente a 2/5 com denominador 30?|O denominador foi multiplicado por seis. Faça o mesmo com dois para obter doze.
22|0,71 0,74 0,8 0,89 0,9|Considere 0,8 m, 0,74 m, 0,89 m, 0,71 m e 0,9 m. Qual destas medidas, em metros, é a menor?|Em centésimos temos 71, 74, 80, 89 e 90. O menor número corresponde a 0,71 m.
33|35 7 14 28 49|Um plantão durou sete doze avos de hora. Qual a duração em minutos?|Uma hora tem sessenta minutos. Divida por doze e multiplique por sete. O resultado é 35 minutos.
24|0,125 1,25 0,0125 12,5 0,25|Qual o decimal correspondente a 12,5%?|O símbolo de porcentagem manda dividir por cem. Desloque a vírgula duas casas para a esquerda, obtendo 0,125.

31|7/12 2/7 1/6 5/12 1/2|Em dois dias foram lidos 1/3 e 1/4 de um livro, em trechos diferentes. Que fração já foi lida?|Escreva 1/3 como 4/12 e 1/4 como 3/12. A soma é 7/12.
42|6 2 3 4 8|Quantos copos de 1/8 de litro são preenchidos com 3/4 de litro?|Converta 3/4 em 6/8. Cada copo usa um desses oitavos. São seis copos.
53|2/9 1/5 2/99 1/9 2/3|Qual fração corresponde a 0,222… com o dois repetido indefinidamente?|Chame o número de x. Em 10x − x a parte periódica se cancela, deixando 9x = 2. Divida por nove.
64|13 4 9 16 25|Considere 4, 9, 13, 16 e 25. Qual dos inteiros propostos tem raiz quadrada irracional?|Quatro, nove, dezesseis e vinte e cinco são quadrados perfeitos. Treze está entre nove e dezesseis e não é quadrado perfeito.
31|3/8 1/2 5/8 3/4 7/8|Um recipiente continha 7/8 de litro e perdeu meio litro. Quantos litros restaram?|Meio litro são 4/8. A diferença é 7/8 − 4/8 = 3/8.
42|9/4 1/4 4/9 3/2 9/8|Calcule 3/4 dividido por 1/3.|Dividir por um terço equivale a multiplicar por três. O resultado é 9/4.
53|4/11 9/25 3/11 4/9 1/3|Uma fração equivale à dízima em que o bloco 36 se repete logo após a vírgula, com parte inteira zero. Qual é a fração?|Multiplique por cem e subtraia o valor inicial. Sobram 99 partes iguais a 36. Simplifique 36/99 por nove.
64|7 5 6 8 9|Qual a parte inteira da raiz quadrada positiva de 55?|Temos 7² = 49 e 8² = 64. A raiz fica entre sete e oito. A parte inteira é sete.
31|17/20 3/20 7/20 13/20 19/20|Some 0,45 metro e dois quintos de metro. Qual o total em metros?|Dois quintos correspondem a 0,40. A soma dá 0,85, ou 85/100. Simplificando por cinco obtemos 17/20.
42|5/8 3/8 4/5 5/4 3/4|Um metro e um quarto de fita foi repartido em dois pedaços iguais. Quantos metros mede cada pedaço?|A fita mede 5/4 de metro. A metade de 5/4 é 5/8.

71|1/2 1/3 1/4 5/6 2/3|Usei um terço da reserva e depois um quarto do restante. Que fração da reserva inicial sobrou?|Após a primeira retirada ficam 2/3. Conserve 3/4 disso. O produto 2/3 × 3/4 é 1/2.
42|0,15 0,1 0,2 0,25 0,3|Com 2,4 metros de fita, cortam-se o máximo de pedaços de 0,45 metro, sem perda no corte. Quantos metros sobram?|Cinco pedaços consomem 2,25 metros. Seis exigiriam 2,70. A sobra é 2,40 − 2,25 = 0,15.
53|5/9 4/9 14/25 1/2 5/11|Executou-se a fração 0,444… de uma tarefa, com quatro periódico. Que fração falta?|A parte pronta é 4/9, pois nove vezes a dízima vale quatro. Subtraia 4/9 de 9/9.
34|13/10 11/10 9/10 3/2 17/10|Uma medida de 1,75 metro foi reduzida em 3/5 de metro e acrescida de 0,15 metro. Qual o resultado em metros?|Converta 3/5 para 0,60. Calcule 1,75 − 0,60 + 0,15 = 1,30. Isso vale 13/10.
71|60 30 36 42 48|Após gastar 2/5 de uma verba e depois metade do que restou, sobraram 18 reais. Quantos reais havia inicialmente?|Antes da segunda retirada havia 36 reais. Isso representa 3/5 da verba. Divida por três e multiplique por cinco.
42|7 6 8 9 10|Com 3,8 litros, reservam-se 0,3 litro para teste. Quantos frascos de meio litro é possível encher completamente?|Sobram 3,5 litros para envase. Cada litro enche dois frascos, portanto 3,5 × 2 = 7.

71|72 36 48 54 64|Uma biblioteca emprestou um quarto dos livros de um lote e separou dois terços dos restantes. Ainda há dezoito disponíveis. Quantos livros compunham o lote?|Só um terço de três quartos ficou disponível, ou seja, um quarto do lote. Os dezoito livros representam esse quarto. Multiplique por quatro.
42|14 12 13 15 16|De seis litros retiram-se 0,4 litro para amostra. O restante rende quantos pares completos de frascos de 0,2 litro cada?|Cada par consome 0,4 litro. Estão disponíveis 5,6 litros. Dividir 56 décimos por quatro décimos dá catorze pares.
53|1/6 4/25 1/9 2/11 1/5|Na dízima 0,1666… apenas o seis se repete. Qual é sua forma fracionária exata?|Para x igual à dízima, 100x − 10x = 16 − 1. Portanto, 90x = 15 e x = 1/6.
34|3/4 1/4 1/2 7/8 5/4|Dois reservatórios têm 2,25 litros e 1,5 litro. Depois de juntar o líquido e distribuir igualmente em cinco recipientes, quantos litros há em cada um?|A soma é 3,75 litros. Cada recipiente recebe 3,75 ÷ 5 = 0,75 litro, ou 3/4.

71|120 80 90 100 150|Saiu um quinto de um estoque. Chegaram doze unidades. Vendeu-se então um terço do novo total, restando 72. Quantas unidades havia no início?|Os 72 representam dois terços de 108. Retire as doze unidades recebidas. Restam 96, ou quatro quintos do início. Cada quinto vale 24.
42|3 2 4 5 6|Há 8,4 litros e 0,9 litro fica reservado. Cada caixa leva sete frascos de 0,35 litro. Quantas caixas fechadas é possível montar sem usar a reserva?|Restam 7,50 litros. Cada caixa requer 2,45 litros. Três usam 7,35 litros e quatro exigem 9,80. A resposta é três.
53|37/90 41/100 4/9 37/99 2/5|Some 0,2777… e 0,1333…, em que apenas o último algarismo se repete em cada parcela. Qual o resultado exato?|A primeira vale (27 − 2)/90. A segunda vale (13 − 1)/90. Junte 25 e 12 no numerador comum para obter 37/90.
34|9/10 7/10 4/5 1 11/10|A diferença entre 2,4 metros e 3/5 de metro será dividida em quatro partes iguais. Que comprimento, em metros, têm duas dessas partes juntas?|A diferença é 2,4 − 0,6 = 1,8. Duas de quatro partes são a metade da diferença, ou 0,9 metro.

71|180 120 144 160 200|Uma turma usou 1/3 do papel. Do restante, destinou 25% a cartazes. Recebeu então trinta folhas e separou 3/5 desse novo total. Ainda ficaram 48 folhas. Quantas havia inicialmente?|Os 48 equivalem a 2/5 de 120. Retire trinta e obtenha noventa. Os noventa são 3/4 de 2/3 do inicial, isto é, metade. Havia 180 folhas.
42|5 4 6 7 8|Há 19,2 litros. Descarte um oitavo e reserve 0,6 litro. Cada caixa fechada contém seis garrafas de meio litro e exige ainda 0,15 litro para limpeza, retirado do mesmo lote. Quantas caixas completas podem sair?|Restam 19,2 × 7/8 − 0,6 = 16,2 litros. Cada caixa consome 3,15 litros. Cinco requerem 15,75 litros e seis requerem 18,9. O máximo é cinco.
`,`
11|1/4 1/2 1/3 3/4 4|Uma folha foi dobrada ao meio e novamente ao meio, sempre sobrepondo partes iguais. Que fração da área inicial ocupa um dos quatro retângulos ao abrir a folha?|Cada dobra reduz a área visível à metade. Após duas dobras, cada parte corresponde a um quarto.
22|0,3 0,03 3 0,003 30|Qual decimal equivale a trinta centésimos?|Agrupe cada dez centésimos em um décimo. Trinta centésimos formam três décimos, escritos como 0,3.
23|65% 35% 55% 70% 6,5%|Uma grade de cem casas tem 35 marcadas. Que porcentagem ainda está livre?|Subtraia 35 de cem. Restam 65 casas em cem, equivalentes a 65%.
44|3 2 4 5 6|Na escrita mista de 17/5, qual é a parte inteira?|Dezessete dividido por cinco tem quociente três e resto dois. A escrita contém três inteiros e dois quintos.
71|24 6 12 16 32|Metade de uma caixa contém doze placas. Quantas placas há na caixa cheia se as metades contêm a mesma quantidade?|A caixa reúne duas metades de doze. Faça 2 × 12 = 24.
11|2/5 3/5 2/3 1/2 1/5|Duas das cinco vagas de uma fila estão ocupadas. Qual a fração ocupada?|O numerador registra duas vagas. O total de cinco fornece o denominador.
22|9 0 8 90 98|Quantos centésimos há em nove centavos quando a unidade é um real?|Um real contém cem centavos. Cada centavo vale um centésimo. Nove centavos são nove centésimos.
44|11/2 5/2 9/2 6/2 12/2|Uma trilha mede cinco quilômetros e meio. Qual fração expressa essa distância em quilômetros?|Cinco quilômetros contêm dez meios quilômetros. Acrescente mais meio e chegue a onze meios.

21|20 5 8 12 16|Qual denominador mantém a equivalência entre 3/4 e uma fração de numerador quinze?|Para passar de três a quinze multiplique por cinco. Aplique o mesmo fator a quatro e obtenha vinte.
22|3/11 3/10 3/8 3/7 3/5|Considere 3/5, 3/7, 3/8, 3/10 e 3/11. Entre frações com o mesmo numerador positivo, qual das propostas é a menor?|Quanto mais partes iguais o todo tem, menor é cada uma. Tomando três partes em todos os casos, o maior denominador dá a menor fração.
33|42 21 28 35 49|Uma prova tem 56 itens. Seis oitavos são de leitura. Quantos itens são de leitura?|Reduza 6/8 a 3/4. A quarta parte de 56 vale catorze. Triplique para obter 42.
24|125% 12,5% 25% 1,25% 250%|O volume final é 1,25 vez o inicial. A que porcentagem do volume inicial corresponde o volume final?|O inteiro corresponde a 100% e a parte de 0,25 a 25%. O volume total é 125% do inicial.
21|7/10 7/100 1/7 3/10 5/7|Como escrever 0,70 em forma de fração irredutível?|Escreva 70/100. Retire um fator dez comum para obter 7/10.
22|5/6 4/5 7/10 3/4 2/3|Considere 7/10, 3/4, 5/6, 4/5 e 2/3. Qual fração da lista excede 0,80?|Quatro quintos é o próprio 0,80. Cinco sextos é maior, pois 5 × 5 supera 4 × 6. As demais opções ficam abaixo de 0,80.
33|16 4 8 12 20|Dos 28 exemplares, três sétimos foram enviados. Quantos exemplares permanecem no depósito?|Ficam quatro sétimos de 28. Cada sétimo vale quatro. A quantidade restante é dezesseis.
24|0,045 0,45 4,5 45 0,0045|O desconto corresponde a 4,5% do preço. Qual decimal multiplica o preço para obter apenas o valor descontado?|Quatro e meio por cem equivale a 4,5 ÷ 100, ou 0,045.

31|11/15 4/15 3/8 7/15 13/15|Junte dois quintos de litro de água e um terço de litro de suco. Desprezando perdas e variações de volume, quantos litros há?|Em quinze avos, as parcelas são seis e cinco. Some os numeradores e mantenha o denominador.
42|8/3 3/8 4/3 2/3 3/4|Uma área de dois metros quadrados forma um retângulo de largura 3/4 de metro. Qual o comprimento em metros?|Divida a área pela largura. Faça 2 × 4/3 = 8/3. A multiplicação pela largura devolve a área.
53|5/11 9/20 5/9 4/11 1/2|Qual é a fração irredutível de 0,454545… com repetição do bloco 45?|O bloco ocupa duas casas. Divida 45 por 99 e reduza por nove para obter 5/11.
64|36 24 30 42 48|Considere 24, 30, 36, 42 e 48. Qual destes radicandos inteiros tem raiz quadrada racional?|Um inteiro positivo tem raiz quadrada racional se for quadrado perfeito. Apenas 36, quadrado de seis, atende.
31|13/24 5/24 11/24 19/24 1/2|Um relatório tinha 5/6 das páginas prontas. Foram invalidadas 7/24 do total de páginas, todas antes prontas. Que fração continua pronta?|Escreva 5/6 em vinte e quatro avos. Dos 20/24, retire 7/24 e obtenha 13/24.
42|3/5 4/5 5/3 1/5 3/4|Um trecho de 3/4 de quilômetro corresponde a que fração de uma rota de 5/4 de quilômetro?|Compare os quartos. São três quartos dentro de cinco quartos, ou 3/5 da rota.
53|7/3 7/9 2/3 23/10 21/10|Que fração representa dois inteiros mais 0,333… com repetição infinita do três?|A dízima vale 3/9 = 1/3. Some aos seis terços que formam dois inteiros para obter 7/3.
64|11 9 10 12 13|Qual é o menor inteiro maior que a raiz quadrada positiva de 110?|Dez ao quadrado vale cem e onze ao quadrado vale 121. A raiz está entre esses dois inteiros. O primeiro inteiro acima dela é onze.
31|5/6 1/6 2/3 3/4 7/8|Em uma votação, metade votou a favor e um terço contra. Que fração do total escolheu uma dessas duas respostas exclusivas?|Use sextos. Metade vale três sextos e um terço vale dois sextos. A soma é cinco sextos.
42|4 2 3 5 6|Um recipiente comporta dois litros e meio. Quantas porções de 5/8 de litro cabem exatamente?|Dois litros e meio equivalem a vinte oitavos. Divida vinte por cinco para obter quatro porções.

71|3/10 1/5 1/2 3/5 7/10|Metade dos inscritos é de outra cidade. Entre esses, três quintos usam ônibus. Que fração do total reúne as duas características?|A base dos três quintos é metade do grupo inicial. Multiplique 1/2 por 3/5.
42|9 7 8 10 11|É preciso guardar 3,1 litros em recipientes de capacidade 3/8 de litro. Qual o menor número de recipientes, admitindo o último incompleto?|Oito recipientes guardam três litros e deixam 0,1 litro sem espaço. O nono comporta essa sobra.
53|2/11 1/11 9/11 1/5 2/9|Uma equipe entregou 0,818181… de uma obra, com 81 periódico. Qual fração ainda precisa entregar?|A dízima é 81/99 = 9/11. O que falta corresponde a 11/11 − 9/11 = 2/11.
34|7/8 5/8 3/4 1 9/8|Uma balança tem 1,5 kg de um lado. Do outro há 5/8 de kg. Quantos quilos adicionar ao lado mais leve para equilibrar?|Um quilo e meio vale doze oitavos. A diferença é de sete oitavos de quilo.
71|40 24 30 48 60|Três quartos da equipe se inscreveram em uma oficina. Dois quintos dos inscritos, doze pessoas, compareceram. Quantas pessoas havia na equipe?|Doze equivalem a dois quintos, logo trinta se inscreveram. Esses trinta são três quartos do total, que é quarenta.
42|2 1 3 4 5|Após encher seis garrafas de 0,75 litro usando cinco litros, quantos copos de 1/4 de litro ainda podem ser cheios?|As garrafas levam 4,5 litros. A sobra de meio litro enche dois copos de um quarto.

71|7/10 3/10 1/5 1/2 4/5|De uma verba, 40% vão para livros e metade do restante para mesas. Que fração inicial foi usada nas duas compras?|Sobram 60% após os livros. As mesas usam 30% do valor inicial. A soma é 70%, ou 7/10.
42|11 9 10 12 13|Uma barra de 3,6 metros é dividida em peças de 0,30 metro. Cada peça destacada consome mais 0,01 metro no corte, inclusive a última. Qual o máximo de peças?|Cada unidade requer 0,31 metro. Onze consomem 3,41 metros e doze exigem 3,72. Onze é o limite.
53|14/45 3/10 31/100 3/11 4/9|Qual fração representa exatamente 0,3111… com repetição apenas do um?|Subtraia dez vezes o número de cem vezes o número. Ficam 31 − 3 = 28 unidades para noventa partes. Simplifique 28/90.
34|1/8 1/4 3/8 1/2 5/8|De 2,5 kg separam-se três porções de 3/4 de kg. A sobra é dividida entre duas pessoas. Quantos quilos recebe cada uma?|As três porções usam 2,25 kg. Restam 0,25 kg. A metade vale 0,125 kg, ou 1/8 de kg.

71|5/12 1/4 1/3 7/12 2/3|Em um grupo, 1/3 trabalha pela manhã e os demais à tarde. Estudam metade do grupo da manhã e 3/8 do da tarde. Qual fração do total estuda?|Da manhã vem 1/3 × 1/2 = 1/6 do total. Da tarde vem 2/3 × 3/8 = 1/4. A soma é 2/12 + 3/12.
42|13 11 12 14 15|Há 18 caixas de 0,6 kg. Durante a troca de embalagem perde-se 1/12 do peso total. Quantos pacotes completos de 0,75 kg se obtêm?|O total inicial é 10,8 kg. A perda é 0,9 kg. Dos 9,9 kg, treze pacotes usam 9,75 kg. Não há material para catorze.
53|1/2 5/9 4/9 11/20 1/3|Divida 0,2333… por 0,4666…, com repetição infinita apenas do último algarismo em cada número. Qual é o quociente exato?|O primeiro valor é (23 − 2)/90. O segundo é (46 − 4)/90. O quociente se reduz a 21/42, ou 1/2.
34|7/4 3/2 5/4 2 9/4|O perímetro de um retângulo é 6,5 metros. A largura corresponde a 3/4 de dois metros. Quanto mede o comprimento em metros?|O semiperímetro vale 3,25 metros. A largura é 1,5 metro. Subtraia e obtenha 1,75 metro, equivalente a 7/4.

71|2/5 1/5 3/10 1/2 3/5|Em uma votação, um quarto se absteve. Entre os votantes, 1/5 anulou o voto. Dos votos válidos, 2/3 foram para a proposta A. Que fração de todos os inscritos votou validamente em A?|Em cada cem inscritos, votam 75. Anulam quinze, restando sessenta votos válidos. Quarenta desses votos vão para A, isto é, 40/100 = 2/5 do total.
42|4 3 5 8 9|Dois rolos de 4,6 e 3,8 metros perdem 0,2 metro cada nas pontas. As tiras devem medir 0,85 metro, sem emendas e sem perdas adicionais. Quantos pares completos de tiras se conseguem?|Restam 4,4 e 3,6 metros. O primeiro rolo rende cinco tiras e o segundo quatro. As nove tiras formam quatro pares e deixam uma avulsa.
`]
}
