// Provas de numeração. Os cinco registros críticos ocupam posições estáveis
// nas duas matrizes de 30. A referência de família do treino só serve para
// reencontrar a habilidade, sem sortear a situação de prova na recuperação.
const codes=['AP6-A','AP6-B']
const capacity=[8,8,10,6,4,4,2]
const positions=[[0,1,2,3,3,0,1,2],[0,1,2,3,1,2,3,0],[0,1,2,3,2,0,2,3,0,2],[0,1,2,3,0,2],[0,1,2,3],[0,1,2,3],[0,1]]
const demand=[
 'Ler uma ordem ou reconhecer o vizinho de um número.',
 'Converter uma representação ou localizar um valor na reta.',
 'Isolar a ordem solicitada ou combinar duas etapas.',
 'Reconstruir limites e distinguir posição de distância.',
 'Conciliar restrições com um deslocamento ou uma troca de casas.',
 'Julgar condições sucessivas, incluindo fronteiras.',
 'Conferir uma contagem com sobreposições ou mudanças simultâneas de ordem.'
]
// A primeira opção é a chave antes do sorteio. A última coluna explica o caminho.
const rawA=`Em 7.036, quanto vale o algarismo 7?|7000 7 70 700 7036|O 7 está na quarta casa da direita. São 7 × 1.000 = 7.000 unidades.
A última senha emitida foi 1.099. Qual vem imediatamente depois?|1100 1098 1000 1109 1200|Some uma unidade. As nove unidades e nove dezenas se reagrupam e formam mais uma centena.
Quantas unidades há em 14 dezenas mais 6 unidades?|146 20 140 614 1406|Cada dezena vale dez unidades. Calcule 14 × 10 + 6 = 146.
Qual é o menor dos códigos 8.104, 8.014 e 8.140?|8014 8104 8140 8004 8410|Todos têm oito milhares. Só 8.014 tem zero na casa das centenas.
Na ordem crescente, que número fica no meio de 390, 309 e 930?|390 309 930 903 339|Compare centenas e depois dezenas. A ordem é 309, 390 e 930.
No registro 52.618, qual é o valor do 2?|2000 2 20 200 20000|O 2 ocupa a casa dos milhares. Assim, vale 2 × 1.000.
O número imediatamente anterior a uma senha é 499. Qual é a senha?|500 498 499 509 400|A senha deve exceder o anterior em uma unidade. Calcule 499 + 1.
Um arquivo tem 32 fichas em pacotes de dez e sobras. Quantas fichas ficam fora dos pacotes completos?|2 3 20 30 12|Três pacotes guardam 30. Restam 32 − 30 = 2 fichas.
Qual é a escrita em algarismos de oitenta mil e nove?|80009 809 8009 80090 80900|Oitenta mil mais nove é 80.000 + 9. Reserve os zeros intermediários.
A previsão indica −12 °C, −4 °C e −9 °C. Qual é a mais fria, em graus Celsius?|-12 -4 -9 12 4|Na reta, −12 fica mais à esquerda e representa a menor temperatura.
A fachada traz o número XLIV. Qual o valor em algarismos usuais?|44 46 54 64 34|XL vale 50 − 10 = 40. IV vale 5 − 1 = 4. Junte as parcelas.
Arredonde 8.461 para a centena mais próxima.|8500 8400 8460 8000 8600|O algarismo das dezenas é 6. A centena mais próxima fica 39 unidades acima.
Qual é o maior saldo, em reais, entre −78, −87 e −80?|-78 -87 -80 78 87|Entre saldos negativos o maior é o mais perto de zero.
Que capítulo representa CIX?|109 111 99 119 91|C representa 100 e IX vale 9. Some 100 + 9.
Qual é o milhar mais próximo de 12.490?|12000 13000 12500 12400 11000|A distância até 12.000 é 490. Até 13.000 é 510.
Registre em algarismos dois milhões e trinta mil.|2030000 2300000 2000030 203000 2003000|Some 2.000.000 e 30.000, alinhando as ordens.
Quantos metros separam os pontos −17 e 8 de uma reta graduada em metros?|25 9 24 26 17|Até zero são 17 m. Do zero até 8 são mais 8 m. A distância vale 25 m.
Em 64.064, qual a diferença entre os valores do primeiro 6 e do segundo 6, nessa ordem?|59940 0 5994 59400 60060|O primeiro vale 60.000 e o segundo vale 60. Subtraia 60.000 − 60.
Estime a soma de 482 e 719 arredondando cada parcela à centena mais próxima.|1200 1201 1100 1300 1190|Transforme 482 em 500 e 719 em 700. Depois some 500 + 700.
Um tomo inicia na folha XXVIII. Que número usual corresponde à quarta folha, contando a inicial?|31 32 30 29 28|XXVIII é 28. Quatro folhas começam em 28 e passam por 29, 30 e 31.
Estime 4.912 − 1.961 arredondando cada parcela ao milhar mais próximo.|3000 2951 2900 4000 2000|As parcelas viram 5.000 e 2.000. A diferença estimada é 3.000.
No eixo de uma estrada, o marco de chegada é 3 e a distância ao início é 14. Qual é a posição inicial à esquerda?|-11 17 -17 11 -14|Para voltar à esquerda, calcule 3 − 14 = −11. Confira somando 14.
Aproxime 49 caixas com 21 itens por caixa arredondando ambos os fatores à dezena mais próxima. Quantos itens são estimados?|1000 1029 980 1050 900|Use 50 caixas e 20 itens por caixa. Multiplique 50 × 20.
Quantos capítulos há de IX até XV, incluindo ambos?|7 6 8 9 15|Os limites são 9 e 15. A contagem inclusiva dá 15 − 9 + 1 = 7.
Qual a distância entre duas marcas negativas, −35 e −8?|27 43 -27 26 28|As duas estão do mesmo lado do zero. Subtraia as distâncias, 35 − 8.
Qual a estimativa de 812 ÷ 19 substituindo o dividendo pela centena mais próxima e o divisor pela dezena mais próxima?|40 41 42 80 400|Os novos números são 800 e 20. A divisão resulta em 40.
O arredondamento à dezena mais próxima, com empate para cima, deu 460. Qual é o menor natural possível?|455 454 456 460 465|A metade do intervalo entre 450 e 460 é 455. O empate favorece 460.
Quantos inteiros pertencem ao intervalo fechado de −13 a 16?|30 29 28 31 3|Conte 13 negativos, o zero e 16 positivos.
Parta de −8, avance 13, recue 9 e avance 2 na reta. Qual a posição final?|-2 2 18 0 -6|Após o primeiro movimento chega-se a 5. Volte a −4 e some 2.
Troque as centenas com as unidades de 3.719. Qual é o novo número?|3917 3719 3179 3791 9713|A centena passa a 9, o 1 continua na dezena e a unidade passa a 7.
Qual o maior inteiro que arredonda para 7.200 na centena mais próxima, com empate para cima?|7249 7250 7299 7201 7199|7.250 já iria a 7.300. O inteiro imediatamente anterior é 7.249.
Um elevador percorre os andares −3, 6, 1 e 4, nessa ordem. Quantos intervalos de andar percorre no total?|17 7 14 16 18|Some comprimentos, mesmo nas descidas. São 9 + 5 + 3 = 17.
Qual o menor múltiplo de 4 que está entre 38 e 61 e excede 45?|48 40 44 46 52|O último múltiplo antes de 45 é 44. Some 4 e confira o limite superior.
Em uma fila de senhas de 978 a 1.013, inclusive, quantas têm quatro algarismos?|14 13 35 36 15|A primeira com quatro algarismos é 1.000. Calcule 1.013 − 1.000 + 1.
Um robô sai de −6, vai até 11 e volta 8 unidades. Qual a soma das distâncias percorridas?|25 3 9 19 17|O primeiro trecho tem 17 unidades. O retorno tem 8. A posição final não é o percurso.
Em quanto aumenta 2.764 ao trocar o primeiro e o último algarismos?|1998 2000 2002 1980 999|O novo número é 4.762. Subtraia 2.764 ou calcule 2 × (1.000 − 1).
Quantos naturais acima de 137 e abaixo de 214 terminam em 3?|8 7 9 6 10|Vão de 143 a 213 em passos de dez. São (213 − 143) ÷ 10 + 1.
Códigos consecutivos começam em 9.989. Qual é a posição, contada desde 1, do primeiro código com cinco algarismos?|12 11 10 13 22|10.000 − 9.989 = 11 avanços. O primeiro código já ocupa a posição 1.
Um veículo parte de −24, chega a 9 e termina à esquerda de 9 após percorrer ao todo 51 unidades. Qual a posição final?|-9 -18 18 -15 27|Primeiro gasta 33 unidades. Sobram 18 para voltar a partir de 9. Calcule 9 − 18.
Em uma troca entre centenas e unidades o número cresceu 396. Quanto maior era o dígito das unidades que o das centenas?|4 3 5 6 9|Cada ponto de diferença altera o número em 100 − 1 = 99. Divida 396 por 99.
Dois registros cobrem as senhas 58 a 135 e 120 a 207. Quantas senhas distintas restam se forem excluídos todos os finais zero? Inclua os limites.|135 134 136 150 151|A união vai de 58 a 207, com 150 termos. Há 15 múltiplos de dez entre 60 e 200. Restam 135.
Ao numerar folhas de 97 a 112, inclusive, quantos algarismos são impressos sem zeros iniciais?|45 44 46 48 42|De 97 a 99 há 3 × 2 = 6 algarismos. De 100 a 112 são 13 × 3 = 39. Total de 45.`
const rawB=`Quantas centenas inteiras formam o valor do 8 em 38.507?|80 8 800 85 8000|O 8 vale 8.000. Para expressá-lo em centenas, divida 8.000 por 100.
Que natural tem 3.000 como sucessor?|2999 3001 3000 2990 2900|Desfaça o avanço de uma unidade. Calcule 3.000 − 1.
Para substituir 90 moedas de um real por notas de dez, quantas notas são necessárias?|9 10 80 900 19|Cada grupo de dez moedas dá uma nota. Divida 90 por 10.
Entre 2.509, 2.590 e 2.059, qual vem por último em ordem crescente?|2590 2509 2059 2950 2905|Compare os dois maiores, que têm cinco centenas. A maior dezena é 9.
Qual natural está entre 6.998 e 7.000?|6999 6997 7001 7099 6899|O número deve superar 6.998 em um e ser menor que 7.000.
Ao apagar o 4 de 43.205, mantendo os outros algarismos na ordem, quanto se perde?|40000 4000 4 400 4320|O 4 ocupa a dezena de milhar. Subtraia 3.205 de 43.205.
Uma catraca registra 19.999 entradas. Que total aparecerá após uma pessoa entrar?|20000 19000 19998 20001 19990|A entrada soma uma unidade. O reagrupamento alcança a dezena de milhar.
Quantas dezenas completas podem ser retiradas de 205 unidades?|20 2 25 205 21|Forme 20 grupos de dez e deixe cinco unidades. Elas não completam outra dezena.
Um cheque registra seiscentos e três mil e quarenta reais. Qual é o valor em reais?|603040 630040 603400 603004 630400|Reúna 603 grupos de mil e quatro dezenas. Escreva 603.000 + 40.
Na reta, qual ponto de coordenada inteira vem uma unidade antes de −19, no sentido crescente?|-20 -18 20 -9 18|O ponto anterior está à esquerda. Calcule −19 − 1.
Um relógio marca o algarismo romano IX. Quantas horas faltam para XII no mesmo ciclo?|3 2 4 9 12|IX é 9 e XII é 12. A diferença vale 3.
Uma leitura de 365 é arredondada à dezena mais próxima com empate para cima. Qual o resultado?|370 360 365 400 300|365 está a cinco unidades dos dois múltiplos vizinhos. A regra escolhe 370.
Qual está mais próximo de zero entre −105, −51 e −99?|-51 -105 -99 51 99|As distâncias são 105, 51 e 99. A menor corresponde ao ponto −51.
Uma placa datada de MCMXC traz que ano?|1990 2090 1910 1890 1999|M vale 1.000, CM vale 900 e XC vale 90. Some os três valores.
Qual a diferença positiva entre 1.042 e seu arredondamento à centena mais próxima?|42 58 40 2 100|A centena escolhida é 1.000. Calcule 1.042 − 1.000.
Escreva o número composto por nove centenas de milhar, uma centena e oito unidades.|900108 900018 901008 910008 900180|Alinhe 900.000 + 100 + 8. A casa das dezenas fica vazia e recebe zero.
Dois pontos equidistantes do zero estão separados por 46 unidades. Qual a coordenada positiva?|23 46 92 22 24|O zero divide o segmento ao meio. Calcule 46 ÷ 2.
Em 8.080, o valor do primeiro 8 é quantas vezes o do segundo?|100 10 1000 1 800|O primeiro vale 8.000 e o segundo 80. A razão é 8.000 ÷ 80.
Estime o custo de seis peças de R$ 298, arredondando o preço unitário à centena mais próxima. Responda em reais.|1800 1788 1200 1700 2000|Cada peça fica estimada em R$ 300. Multiplique 6 × 300.
Um volume termina na página L, após oito páginas numeradas consecutivamente. Qual o número usual da primeira dessas oito páginas?|43 42 44 48 50|L vale 50. Entre a primeira e a oitava há sete avanços. Volte a 43.
Ao trocar 31 e 48 pelas dezenas mais próximas, em quantas unidades o produto estimado supera o produto original?|12 10 2 20 48|30 × 50 = 1.500. O produto exato vale 1.488. A diferença vale 12.
Um farol está em −2. Dois barcos ficam 13 unidades de cada lado dele. Qual a distância entre os barcos?|26 13 11 15 28|Cada metade tem 13 unidades. Some as duas distâncias sem deslocar o farol.
Arredonde 569 e 153 à centena mais próxima antes de calcular o quociente do maior pelo menor.|3 4 2 6 5|Aproximando, use 600 no numerador e 200 no denominador. Divida 600 por 200.
Três anos consecutivos estão escritos em romanos. O ano central é MMIV. Qual a soma dos outros dois em algarismos usuais?|4008 4006 4010 2004 6012|MMIV vale 2.004. Os vizinhos, 2.003 e 2.005, somam 4.008.
O ponto médio entre −16 e um ponto à direita é 5. Qual a coordenada do segundo ponto?|26 21 10 6 16|De −16 até 5 são 21 unidades. A partir de 5 avance mais 21.
Ao estimar 398 + 403 por 400 + 400, qual o erro absoluto?|1 2 3 5 0|A soma exata é 801. O valor absoluto de 800 − 801 é 1.
Quantos naturais arredondam para 90 na dezena mais próxima com empate para cima?|10 9 11 5 6|O intervalo vai de 85 até 94. Conte 94 − 85 + 1.
Dos inteiros entre −9 e 10, inclusive, quantos são estritamente negativos e pares?|4 5 9 10 11|Conte apenas −8, −6, −4 e −2. Zero não é negativo.
Um carrinho sai de uma posição desconhecida, recua 14 e avança 8. Termina em −3. Qual era a origem?|3 -9 9 -3 19|Desfaça o avanço de oito e depois o recuo de quatorze. Calcule −3 − 8 + 14.
Ao inverter os dois últimos algarismos de um número foi obtido 5.082. Qual era o número original?|5028 5082 5208 5802 2058|Repetir a troca restaura a ordem. A dezena original era 2 e a unidade era 8.
Uma contagem arredondada ao milhar mais próximo resultou em 4.000. Com empate para cima, qual a diferença entre o maior e o menor original inteiro?|999 1000 998 500 1001|Os extremos possíveis são 3.500 e 4.499. A diferença vale 999, embora haja mil valores.
Uma sonda está em −15 m. Sobe 9 m e depois desce o dobro dessa subida. Qual a nova cota em metros?|-24 -6 12 -42 24|A descida é de 18 m. A cota final é −15 + 9 − 18.
Quantos inteiros são maiores que −4, menores ou iguais a 7 e estão a no máximo duas unidades de 6?|4 3 5 6 11|A distância limita os pontos a 4 até 8. O outro limite exclui 8. Restam 4, 5, 6 e 7.
Um lote usa as etiquetas 995 em diante. Com 18 etiquetas consecutivas, quantas ainda têm três dígitos?|5 4 13 14 6|As etiquetas de três dígitos são 995 a 999. Conte 999 − 995 + 1.
Uma trilha sai de 10, passa por −7 e retorna a 4. Em quanto o percurso excede a distância direta?|22 28 6 17 11|A caminhada mede 17 + 11 = 28. A distância direta mede 6. Subtraia 6 de 28.
Trocam-se os algarismos das dezenas e das unidades de 583. Qual a redução no valor?|45 5 50 36 54|O número cai para 538. A diferença equivale a (8 − 3) × 9.
Qual é a soma dos naturais terminados em 8 que superam 49 e são menores que 83?|204 196 212 146 262|Os únicos valores são 58, 68 e 78. Some 58 + 68 + 78.
Quantos zeros a mais aparecem na escrita de 100.000 que na de 99.990, sem considerar a pontuação?|4 5 3 6 1|100.000 tem cinco zeros e 99.990 tem um. A diferença é quatro.
Após partir de 2, andar até um ponto à esquerda de −6 e voltar a −6, uma pessoa percorreu 32 unidades. Qual era o ponto de retorno?|-18 -12 -20 -14 -22|O trecho direto mede 8. Os 24 restantes cobrem ida e volta além de −6. Recue 12 a partir de −6.
Trocar um algarismo das dezenas com o das unidades aumenta um número em 63. Se a dezena original é 2, qual a unidade original?|9 7 5 8 6|Cada unidade de diferença entre os dígitos acrescenta 9 à troca. Calcule 63 ÷ 9 = 7 e depois 2 + 7.
Uma auditoria conta etiquetas de 101 até 160. As múltiplas de 4 ou de 6 foram retidas. Quantas sobraram?|40 35 45 39 41|Há 60 etiquetas. Conte 15 múltiplos de 4 e 10 de 6. Os cinco múltiplos de 12 foram contados duas vezes. Retire 15 + 10 − 5 = 20.
Escrevem-se números consecutivos desde 998, sem separadores nem zeros iniciais. Qual é o último número completo se foram usados exatamente 46 algarismos?|1009 1010 1008 1011 1012|998 e 999 consomem seis dígitos. Restam 40 para dez números de quatro algarismos. O décimo desde 1.000 é 1.009.`
const sets=[rawA,rawB].map(text=>text.split('\n').map(row=>row.split('|')))
const number=n=>n.toLocaleString('pt-BR').replace('-','−')
export function placeForm(id,history,plan,lesson){
 const seen=new Set(history.filter(s=>s.mode==='exam'&&s.module===id).map(s=>s.formCode))
 const b=codes.findIndex(code=>!seen.has(code))
 if(b<0||id!=='D08.M01')return null
 const code=codes[b]
 let cursor=0
 const rows=plan.flatMap((n,l)=>{
   if(!Number.isInteger(n)||n<1||n>capacity[l]||l>=capacity.length)throw Error('Matriz incompatível com Numeração.')
   const first=cursor
   cursor+=capacity[l]
   return Array.from({length:n},(_,i)=>{
     const [prompt,values,explanation]=sets[b][first+i]
     const nums=values.split(' ').map(Number)
     const itemId=id+'.'+code+'.'+(first+i+1)
     const skill=lesson.make(l+1,positions[l][i],3).skill
     const options=nums.map(number)
     // As habilidades antigas encaminham a recuperação. Cada tarefa de
     // passagem é um caso editorial com comando e justificativa próprios.
     const errors=nums.map((v,k)=>k===0?'':'O valor escolhido fica '+number(Math.abs(v-nums[0]))+' '+(v>nums[0]?'acima':'abaixo')+' do resultado. '+explanation)
     return {itemId,code,module:id,level:l+1,levelReason:demand[l],prompt,explanation,options,errors,answer:0,skill,
       hint:'Reveja a etapa de '+skill.toLocaleLowerCase('pt-BR')+'.',objective:skill,
       operation:skill,source:'src/placeForms.js',revision:1,bank:'exam',rights:'autoral',review:'pending',
       optionIds:options.map((_,k)=>itemId+'.R'+(k+1)),family:id+'.'+code+'.'+skill+'.'+(first+i+1)}
   })
 })
 return {code,rows}
}
