// Casos de simulado com verificação independente em tests/simulados092.test.js.
// Cada bloco registra o comando, cinco hipóteses, o raciocínio e uma ilustração
// por hipótese. A posição zero é a resposta editorial antes da montagem.
function parseCase(record){
 const [info,prompt,...pairs]=record.split('\n')
 const [topicId,n,skill,levelReason]=info.split('|')
 const choices=pairs.map(s=>s.split('|'))
 if(choices.length!==5||choices.some(c=>c.length!==3||c.some(t=>!t.trim())))throw Error(topicId+' · conferir alternativas')
 const [reason,...distractions]=choices.map(c=>c[1])
 const id=topicId+'.G092'
 return {id,topicId,module:topicId.slice(0,7),objective:topicId+'.O1',family:topicId,
   context:id,source:'general092.js',revision:1,review:'pending',bank:'simulado',
   origin:'Treino autoral do Aprova',level:+n,skill,levelReason,prompt,reason,distractions,
   options:choices.map(c=>c[0]),illustrations:choices.map(c=>c[2]),answerId:id+'.R1'}
}

export const general092=`
D08.M01.T01|1|Ler o valor posicional|Uma casa decide a resposta.
A ficha mostra o total de 42.781 visitantes. Qual parcela desse total é representada pelo algarismo 2?
2.000|Conte a partir da direita. O 2 está na quarta casa, a dos milhares. São dois grupos de mil.|42.781 = 40.000 + 2.000 + 700 + 80 + 1.
2|É o algarismo isolado. Para valer duas unidades teria de ocupar a última posição.|Em 7.812, o 2 está nas unidades.
20|O valor vinte corresponde a duas dezenas. Na ficha são oito dezenas.|Em 7.821, a penúltima casa contém o 2.
200|Duas centenas ocupam a terceira casa. Nessa posição está o 7.|Em 4.281, o 2 vale duzentos.
20.000|Duas dezenas de milhar exigem o 2 na primeira casa deste número de cinco dígitos.|Em 24.781, o 2 vale vinte mil.

D08.M02.T01|2|Verificar quociente e resto|É preciso reconstruir o dividendo.
Uma máquina divide um lote por 13. O visor informa quociente inteiro 26 e resto 9. Qual era a quantidade inicial?
347|Multiplique o número de grupos pelo tamanho de cada grupo. Some à parte agrupada as nove unidades restantes.|13 × 26 + 9 = 338 + 9 = 347. O resto é menor que 13.
338|O produto conta só o que entrou nos grupos.|338 dividido por 13 daria 26 sem sobras.
329|Subtrair o resto do produto descarta nove unidades que pertencem ao lote.|329 = 13 × 25 + 4. Até o quociente mudaria.
351|Completar um grupo a mais acrescenta quatro unidades inexistentes às nove avulsas.|351 corresponde a 27 grupos completos.
48|Somar divisor, quociente e resto trata tamanhos e quantidades como se fossem a mesma coisa.|13 + 26 + 9 = 48. Nem quatro grupos caberiam nesse lote.

D08.M02.T02|2|Contar caixas incluindo uma carga parcial|O resto muda a decisão de arredondamento.
Um depósito recebe 173 livros. Após a doação de 24 exemplares, todos os demais vão para caixas de até 12 livros cada. Qual é o menor número de caixas?
13|Depois da doação sobram 149. Doze caixas comportam 144. Os cinco restantes exigem mais uma caixa.|13 × 12 = 156 comporta o lote, enquanto 12 × 12 = 144 é insuficiente.
12|O quociente inteiro ignora os livros que não formaram uma caixa cheia.|Com doze caixas faltaria espaço para cinco livros.
15|Esse é o mínimo para o lote antes da doação.|Para 173 livros, catorze caixas comportariam apenas 168.
14|Essa quantidade atende à capacidade, mas ainda é possível retirar uma caixa sem deixar livros de fora.|Treze caixas já oferecem sete vagas a mais que o necessário.
17|Somar a doação ao estoque inverte a movimentação descrita.|Com uma entrada de 24, o estoque seria 197 e exigiria dezessete caixas.

D08.M03.T01|3|Localizar uma coincidência de ciclos|Combine periodicidade e horário de partida.
Duas equipes registram uma leitura simultânea às 8h12. Uma repete a leitura a cada 18 minutos e a outra a cada 24 minutos. Se os intervalos forem exatos, quando será a próxima leitura simultânea?
9h24|Liste múltiplos de 24 até encontrar um de 18. O primeiro positivo é 72. Some uma hora e doze minutos a 8h12.|72 = 4 × 18 = 3 × 24.
8h18|Seis minutos dividem os dois intervalos, mas não completam nenhum ciclo.|Às 8h18 ainda faltam doze minutos para a primeira equipe medir.
8h36|Vinte e quatro minutos completam um ciclo da segunda equipe, não da primeira.|As leituras da primeira equipe próximas desse instante são 8h30 e 8h48.
8h54|Somar os intervalos faria sentido para tarefas sucessivas. Aqui as equipes começam juntas.|42 não é múltiplo de 18 nem de 24.
10h36|O horário é simultâneo, mas deixa passar uma coincidência anterior.|144 minutos correspondem ao segundo múltiplo comum positivo.

D08.M04.T01|3|Comparar fração, taxa e dízima|A ordenação depende de comparar valores próximos sem arredondamento prematuro.
Ocupação de três auditórios como fração de sua capacidade. Azul ocupa 7/11, Verde ocupa 63,5% e Cinza ocupa 0,636 exatamente. Qual a ordem da menor para a maior ocupação relativa?
Verde, Cinza, Azul|Converta 63,5% em 0,635. A fração 7/11 começa por 0,63636 e continua. Assim, ultrapassa 0,636.|0,636 × 11 = 6,996, ainda abaixo de 7.
Verde, Azul, Cinza|Truncar 7/11 em 0,636 esconde a diferença que separa os dois maiores.|A quarta casa de 7/11 é 3. A de 0,636 exato é 0.
Cinza, Verde, Azul|O início da ordem inverte os dois valores finitos.|Em milésimos, 636 é maior que 635.
Azul, Verde, Cinza|A fração não é a menor. Compare por multiplicação cruzada.|7 × 1.000 = 7.000, acima de 635 × 11 = 6.985.
Azul, Cinza, Verde|Esta é a ordem decrescente e o comando começa pela menor ocupação.|Em porcentagem, Azul passa de 63,6%, enquanto Verde fica em 63,5%.

D08.M05.T01|3|Estimar um lado pela área de um quadrado|Exige limites inteiros e distinção entre área e lado.
Um terreno quadrado tem área de 930 metros quadrados. Sem arredondar a área, entre quais inteiros consecutivos em metros está o comprimento do lado?
30 e 31|O lado positivo tem quadrado igual a 930. Compare quadrados consecutivos que cercam a área.|30² = 900 e 31² = 961.
29 e 30|O extremo superior da faixa já tem área inferior à informada.|Mesmo o lado 30 produz apenas 900 metros quadrados.
31 e 32|O limite inferior desta faixa já ultrapassa a área.|31 × 31 soma 31 metros quadrados além dos 930.
32 e 33|O lado menor proposto exigiria área acima de mil.|32² = 1.024.
28 e 29|A faixa subestima o lado em mais de um metro.|Um quadrado de 29 metros de lado tem apenas 841 metros quadrados.

D08.M06.T01|2|Converter capacidade e excluir embalagens incompletas|O comando pede somente recipientes cheios.
Há 8,4 litros de suco. Quantos frascos de 350 mililitros podem ser completamente cheios sem perda de líquido?
24|Converta litros para mililitros antes de dividir. Divida 8.400 por 350.|24 × 350 = 8.400 mililitros.
2|Esse resultado é compatível com deslocar a vírgula apenas duas casas na conversão.|840 mililitros encheriam dois frascos e deixariam 140 mililitros.
20|Os oito litros e quatro décimos permitem completar mais frascos.|Vinte frascos usam 7 litros e ainda sobram 1,4 litro.
25|Um frasco adicional exigiria mais líquido do que há disponível.|25 × 350 = 8.750 mililitros.
240|A capacidade do frasco teria de ser dez vezes menor para obter esse total.|240 frascos de 35 mililitros consumiriam os mesmos 8,4 litros.

D08.M06.T02|2|Somar durações atravessando a meia-noite|O relógio volta a zero na mudança de dia.
Uma manutenção começou às 22h48 de sexta-feira e terminou às 2h17 do sábado seguinte, sem mudança de fuso ou ajuste do relógio. Quanto tempo durou?
3 h 29 min|Até meia-noite faltavam 1 h 12 min. Depois passaram 2 h 17 min. Some os dois intervalos.|72 + 137 = 209 minutos, ou 3 h 29 min.
4 h 31 min|Tomar a diferença absoluta dos minutos sem ajustar as horas aumenta o intervalo.|22h48 mais 4 h 31 min seria 3h19.
3 h 31 min|A diferença isolada entre 48 e 17 é 31, mas o minuto final vem depois da virada da hora.|De 22h48 a 23h17 passam 12 + 17 = 29 minutos.
2 h 17 min|Esse intervalo começa à meia-noite. A manutenção já tinha começado antes.|De 22h48 a 24h00 há mais 72 minutos.
20 h 31 min|É o arco complementar em um dia de 24 horas, obtido invertendo o sentido.|De 2h17 até 22h48 do mesmo dia passam 20 h 31 min.

D08.M06.T03|2|Conferir troco com desconto fixo|Multiplique primeiro e aplique o cupom uma vez.
Rui compra três cadernos de R$ 8,75 cada e apresenta um único cupom que tira R$ 2,00 do total. Ao pagar com R$ 50,00, qual troco deve receber?
R$ 25,75|Três cadernos custam R$ 26,25. Com o cupom a compra custa R$ 24,25. Subtraia esse valor dos cinquenta reais.|R$ 24,25 + R$ 25,75 = R$ 50,00.
R$ 23,75|Esse troco usa o preço integral sem descontar o cupom.|R$ 50,00 − R$ 26,25 = R$ 23,75.
R$ 24,25|É o total que ficou na loja, não o que voltou para Rui.|A soma de duas parcelas de R$ 24,25 daria só R$ 48,50.
R$ 29,75|Aplicar o cupom em cada unidade triplica o abatimento.|R$ 26,25 − R$ 6,00 = R$ 20,25 seria o preço com três cupons.
R$ 21,75|O cupom foi tratado como acréscimo ao preço.|Uma compra de R$ 28,25, dois reais acima da inicial, geraria esse troco.

D08.M07.T01|4|Identificar a base em reajustes sucessivos|Combina aumento relativo e redução aplicada à nova base.
Uma escola contava 2.400 matrículas. O número subiu 25% no ano seguinte. No terceiro ano caiu 20% em relação ao segundo. Qual foi o total no terceiro ano?
2.400|O primeiro acréscimo foi 600. Do novo total, 3.000, retire 20%, que agora valem 600.|1,25 × 0,80 = 1. As taxas se compensam exatamente neste caso.
2.520|Somar os percentuais sugere um ganho de 5%, mas as bases são diferentes.|Se o corte fosse de 20% sobre as 2.400 iniciais, cairiam só 480 matrículas.
1.920|É a redução aplicada diretamente ao primeiro ano.|80% de 2.400 correspondem a 1.920, sem contar o aumento.
3.000|O valor é intermediário. Corresponde apenas ao segundo ano.|A retirada de 600 matrículas ainda precisa ser contabilizada.
2.250|Chegar a esse valor exigiria uma queda de um quarto no último ano.|25% de 3.000 são 750 e não 600.

D08.M08.T01|3|Separar perímetro e área em uma grade|Desconte da cerca somente a abertura indicada.
Um jardim retangular mede 18 m por 11 m. Reserva-se uma abertura de 3 m em um dos lados para um portão. Quantos metros de tela são necessários para fechar o restante do contorno, sem sobreposição?
55 m|Há dois lados de 18 e dois de 11. O perímetro é 58 metros. Desconte a abertura uma vez.|18 + 11 + 18 + 11 − 3 = 55.
58 m|É o perímetro inteiro, que inclui os três metros cobertos pelo portão.|Com essa tela seriam cercados todos os lados sem abertura.
52 m|A abertura foi descontada nos dois lados opostos.|58 − 2 × 3 = 52 valeria com dois portões.
26 m|Somar só dois lados e subtrair o portão deixa metade do jardim fora da conta.|18 + 11 − 3 = 26 não inclui os lados restantes.
61 m|O portão substitui uma parte da tela. Somar a largura faria o contorno aumentar.|58 + 3 acrescenta um trecho que não existe.

D08.M08.T02|3|Interpretar diferença em uma representação com escala|A distância no papel precisa ser convertida para o percurso real.
Em um mapa de escala 1 para 25.000, a rota norte mede 6,8 cm e a sul mede 5,2 cm. Quanto a rota norte excede a sul na realidade?
400 m|Subtraia as medidas. Os 1,6 cm representam 40.000 cm na realidade. Divida por 100 para obter metros.|Um centímetro vale 250 metros. Logo, 1,6 × 250 = 400.
40 m|A conversão de centímetros para metros usa duas casas decimais.|40 metros seriam 4.000 centímetros, apenas um décimo da diferença real.
1.300 m|Essa é a extensão da rota sul, sem a comparação.|5,2 × 250 = 1.300.
1.700 m|É o comprimento da rota norte isolada.|6,8 × 250 = 1.700.
3.000 m|O total soma os dois caminhos. A pergunta pede o excesso de um sobre o outro.|12 centímetros no papel representam as duas rotas juntas.

D09.M01.T01|4|Preservar o domínio no cancelamento de fatores|A simplificação não recupera um ponto excluído.
Para valores reais de x, em que condição a expressão (x² − 49) ÷ (x − 7) coincide com x + 7?
Para todo x diferente de 7|Fatore o numerador em (x − 7)(x + 7). Cancele o fator comum somente onde o divisor é diferente de zero.|Em x = −7, a fração é zero dividido por −14, um valor permitido.
Para qualquer x real|O divisor original continua impondo uma restrição.|Em 7, a fração seria 0 ÷ 0, que não tem valor definido.
Somente para x positivo|O cancelamento não depende do sinal do número.|Com x = −1, tanto a fração quanto a soma valem 6.
Para todo x diferente de −7|Essa exclusão confunde o fator que permanece com o fator cancelado.|Em −7, o denominador vale −14, não zero.
Somente para x maior que 7|Um divisor negativo também admite divisão.|Em x = 0, o quociente é 7.

D09.M01.T02|3|Obter o módulo de uma diferença complexa|Calcule as componentes antes da distância.
Dados z = 4 + 2i e w = 1 − 2i, com i² = −1, qual é o módulo de z − w?
5|Subtraia as partes reais e as imaginárias. A diferença é 3 + 4i. Extraia a raiz de 3² + 4².|É a hipotenusa do triângulo com catetos 3 e 4.
3|É apenas a componente real.|O termo imaginário seria zero se ambos tivessem parte imaginária 2.
4|É o deslocamento vertical isolado.|Para ter distância 4 sem deslocamento horizontal as partes reais deveriam coincidir.
7|A soma dos deslocamentos absolutos mede um trajeto em dois trechos.|Ir três unidades à direita e quatro para cima é mais longo que a diagonal.
25|Trata-se do quadrado do módulo.|A distância de 5 unidades, ao quadrado, produz 25.

D09.M02.T01|3|Inverter a desigualdade ao dividir por número negativo|A operação altera o sentido da comparação.
Qual conjunto de números reais satisfaz 7 − 3x ≥ 19?
x ≤ −4|Subtraia 7. De −3x ≥ 12, divida por −3 e inverta o sinal da desigualdade.|Com x = −5, o lado esquerdo vale 22, maior que 19.
x ≥ −4|A inversão foi esquecida.|O valor zero entraria nessa faixa, mas 7 é menor que 19.
x < −4|A fronteira também satisfaz a igualdade.|Com x = −4, o primeiro membro vale 19.
x ≤ 4|O quociente de 12 por −3 é negativo.|O extremo 4 levaria a 7 − 12 = −5.
x ≥ 4|Além do sinal do quociente, o sentido da desigualdade foi trocado incorretamente.|Com x = 5 o resultado é −8, insuficiente.

D09.M03.T01|4|Inverter uma composição com duas etapas|É necessário desfazer as operações em ordem inversa.
Uma máquina transforma x em 3x + 2. Outra recebe esse resultado e o eleva ao quadrado. Se a saída é 121 e x é real não negativo, qual a entrada?
3|O valor intermediário é não negativo. A raiz positiva de 121 é 11. Tire 2 e divida 9 por 3.|(3 × 3 + 2)² = 121.
11|A raiz recupera a entrada da segunda máquina.|Começar por 11 produziria 35 antes do quadrado.
9|A subtração recupera o triplo da entrada.|O triplo de 9 é 27. A primeira máquina entregaria 29.
−13/3|Esta raiz algébrica gera intermediário negativo, exigindo entrada proibida.|Com −13/3, a máquina produziria −11 antes de elevar ao quadrado.
13/3|Desfazer uma soma exige subtrair, não repetir a soma.|O intermediário de 13/3 seria 15.

D09.M03.T02|3|Modelar redução a uma fração constante|Distinguir proporção de decréscimo fixo.
Um arquivo experimental inicia com 8.000 registros. Ao fim de cada rodada permanece exatamente metade da quantidade anterior. Qual a quantidade ao fim da quarta rodada?
500|A cada rodada divida por dois. Quatro divisões equivalem a dividir o total por 16.|A sequência após cada operação é 4.000, 2.000, 1.000 e 500.
1.000|Contar o valor inicial como rodada antecipa a parada.|Mil registros restam ao fim da terceira rodada.
2.000|Dividir a quantidade inicial pelo número de rodadas troca o modelo multiplicativo por rateio.|Duas reduções pela metade já deixam dois mil.
250|Esse resultado exigiria uma rodada extra.|Metade dos quinhentos da quarta rodada é 250.
4.000|A metade deve ser recalculada em cada etapa.|Este é apenas o primeiro resultado.

D09.M03.T03|4|Localizar vértice após translação e reflexão|Combine sinais dentro e fora do quadrado.
No gráfico de y = 6 − (x + 4)², qual é o ponto de máximo?
(−4, 6)|O termo quadrático nunca é negativo. A diferença é maior quando esse termo vale zero. Isso ocorre em x = −4.|Em x = −3 ou −5, a altura cai para 5.
(4, 6)|O valor 4 não anula x + 4.|Em 4, a altura é 6 − 64 = −58.
(−4, −6)|A ordenada do vértice é a constante positiva.|Substitua −4. O quadrado some e sobra 6.
(0, −10)|É um ponto do gráfico, mas não o mais alto.|Basta escolher x = −1 para obter altura −3, superior a −10.
(6, −4)|Permutar coordenadas muda a relação entre entrada e saída.|Para x = 6, a altura é −94, não −4.

D09.M04.T01|3|Calcular a soma de uma progressão aritmética|Diferencie quantidade de termos e número de acréscimos.
Uma campanha recolhe 14 caixas no primeiro dia e três a mais que no dia anterior a cada novo dia. Quantas caixas são recolhidas nos dez primeiros dias?
275|Há nove acréscimos. O último dia tem 41 caixas. Emparelhe primeiro e último dia e repita com os demais.|Cada um dos cinco pares soma 55.
41|Esse é o resultado do último dia isolado.|14 + 9 × 3 = 41 ainda não acumula os demais dias.
290|Usar dez acréscimos dá um último termo acima do real.|44 caixas correspondem ao dia onze.
140|Esse total ignora o crescimento.|Dez dias iguais ao primeiro dariam 140 caixas.
550|O produto entre quantidade de dias e soma dos extremos conta cada dia duas vezes.|Dez dias permitem cinco pares, não dez.

D09.M04.T02|4|Interpolar médias geométricas positivas|A relação entre extremos ocupa quatro saltos.
Entre 3 e 243 inserem-se três números positivos para formar uma progressão geométrica crescente com cinco termos. Qual é o quarto termo?
81|A razão elevada à quarta potência vale 243 ÷ 3 = 81. A razão positiva é 3. Avance três passos a partir do primeiro termo.|A sequência é 3, 9, 27, 81, 243.
9|É o primeiro termo inserido, não o terceiro inserido.|Multiplicar três por três uma vez só alcança a posição dois.
27|O valor ocupa o centro da sequência.|27² = 3 × 243, relação própria do termo central.
183|Foi usada uma diferença constante em vez de razão constante.|Somar 60 quatro vezes gera extremos iguais, mas constrói progressão aritmética.
243|O extremo superior é o quinto termo.|O quarto ainda deve ser multiplicado por 3 para alcançar 243.

D09.M04.T03|5|Isolar um coeficiente binomial|Combine potências, escolha de parcelas e sinal.
Qual é o coeficiente de x³ no desenvolvimento de (2x − 1)⁵?
80|Para obter x³ escolha três dos cinco fatores para fornecer 2x. Há dez escolhas. Os outros dois fornecem −1 e o produto de seus sinais é positivo.|10 × 2³ × (−1)² = 80.
−80|Um sinal negativo exigiria número ímpar de escolhas de −1.|Aqui os dois fatores negativos produzem +1.
10|Essa é apenas a quantidade de formas de escolher os três fatores.|O fator 2 aparece três vezes em cada produto.
8|É a contribuição de uma única escolha de posições.|Escolher os três primeiros ou os três últimos já fornece duas contribuições de oito.
40|A potência de dois foi calculada como se só dois fatores fornecessem x.|Dois fatores dão x², e não x³.

D09.M05.T01|3|Converter semelhança de lados em razão de áreas|O fator linear incide nas duas dimensões.
Um cartaz retangular de área 120 centímetros quadrados é ampliado, preservando proporções. A largura passa de 8 cm a 12 cm. Qual a nova área em centímetros quadrados?
270|A largura cresce por fator 1,5. A altura também. A área nova é 120 multiplicada por 1,5 duas vezes.|A altura inicial de 15 cm passa para 22,5 cm. Multiplique por 12.
180|O fator de ampliação foi usado uma única vez.|Seria a área com largura 12 e altura mantida em 15.
240|O aumento de 50% em cada lado não se soma diretamente.|Além dos dois acréscimos há o retângulo extra de 4 por 7,5 cm.
300|Esta área não conserva a razão entre os lados.|Com largura 12, a altura precisaria ser 25 cm.
150|Este total aumenta a área em apenas um quarto.|Só alargar o retângulo para 12 cm já daria 180.

D09.M06.T01|5|Aplicar a lei dos cossenos|Reconheça dois lados e o ângulo entre eles.
Dois caminhos retilíneos de 5 km e 8 km partem da mesma praça formando 60 graus. Qual a distância direta entre as outras extremidades, sabendo que o cosseno de 60 graus vale 0,5?
7 km|Use a soma dos quadrados menos o dobro do produto dos lados pelo cosseno. O quadrado da distância é 25 + 64 − 40 = 49.|A raiz positiva de 49 km² é 7 km.
13 km|É o caminho que passa pela praça, não o segmento direto.|A distância direta seria 13 se os caminhos partissem em sentidos opostos.
3 km|Subtrair os comprimentos supõe direções iguais.|Com ângulo zero, os pontos ficariam alinhados do mesmo lado da praça.
Raiz de 89 km|A soma simples dos quadrados ignora o cosseno não nulo.|Esse resultado valeria se os caminhos fossem perpendiculares.
Raiz de 129 km|O termo com cosseno foi adicionado em vez de subtraído.|Para ângulo de 120 graus o cosseno seria −0,5 e o quadrado seria 129.

D09.M06.T02|5|Completar quadrados para ler uma circunferência|Há duas coordenadas a recuperar e uma raiz a extrair.
No plano cartesiano, a equação x² + y² − 6x + 8y = 0 descreve uma circunferência. Qual é o seu raio?
5|Some 9 e 16 aos dois lados para completar os quadrados. Obtenha (x − 3)² + (y + 4)² = 25. Extraia a raiz.|A origem está na circunferência e dista 5 do centro (3, −4).
25|Este é o raio ao quadrado.|Um raio de 25 exigiria 625 na equação reduzida.
10|É o diâmetro da circunferência.|O diâmetro percorre duas vezes a distância do centro à borda.
3|Este valor é a abscissa do centro.|O deslocamento vertical de quatro unidades também contribui para a distância à origem.
4|A ordenada do centro tem módulo quatro, mas a distância à origem envolve as duas coordenadas.|A soma de 3² e 4² dá 25, não 16.

D09.M07.T01|3|Calcular volume de uma pirâmide|Escolha a fração do prisma correspondente.
Uma pirâmide tem base quadrada de lado 6 m e altura perpendicular de 9 m. Qual é seu volume em metros cúbicos?
108|Calcule a área da base, 36, multiplique pela altura e divida por três.|Três pirâmides desse volume equivalem aos 324 metros cúbicos do prisma de mesma base e altura.
324|Esse resultado descreve um prisma.|O prisma manteria a mesma seção de 36 metros quadrados em toda a altura.
162|Foi usada a metade em vez da terça parte.|Metade de 324 seria 162, proporção típica da área triangular em relação ao retângulo correspondente.
18|Falta uma dimensão da base no produto.|6 × 9 ÷ 3 não considera o segundo lado do quadrado.
36|Esse é o valor numérico da área da base.|Uma pirâmide nessa base só teria volume 36 se a altura fosse 3 metros.

D09.M07.T02|4|Converter deslocamento de líquido em elevação de nível|Use a área da base e preserve unidades.
Um tanque de paredes verticais tem base interna de 50 cm por 40 cm. Mergulha-se completamente uma peça maciça de 6 litros sem transbordamento. Quantos centímetros sobe a água?
3 cm|O volume deslocado é 6.000 centímetros cúbicos. Cada centímetro de altura no tanque contém 2.000 centímetros cúbicos. Divida os volumes.|50 × 40 × 3 = 6.000.
0,3 cm|O valor convertido ficou dez vezes menor.|Uma subida de 0,3 cm corresponderia a apenas 600 centímetros cúbicos.
6 cm|Cada centímetro no tanque corresponde a dois litros, não a um.|Uma subida de seis centímetros pediria doze litros deslocados.
30 cm|Deslocar seis litros não preenche tal altura nessa base.|30 × 2.000 = 60.000 centímetros cúbicos, ou sessenta litros.
1,5 cm|A subida proposta representa apenas metade da peça.|1,5 × 2.000 = 3.000 centímetros cúbicos.

D09.M08.T01|5|Classificar sistema com parâmetro|Para garantir infinitas soluções confira os dois membros das equações.
No sistema real 2x + 3y = 7 e 6x + ky = 21, qual valor de k produz infinitas soluções?
9|Multiplicar a primeira equação por três reproduz o coeficiente de x e o termo independente da segunda. O coeficiente de y precisa ser 3 × 3.|Com k igual a 9, os pares (2, 1) e (5, −1) satisfazem ambas, assim como toda a reta.
3|O coeficiente de y ficou inalterado, apesar de os demais triplicarem.|Subtrair o triplo da primeira equação da segunda dá −6y = 0, fixando y.
6|Dobrar o coeficiente de y não acompanha o fator três de x.|A eliminação dá −3y = 0 e uma única solução.
7|Copiar o termo independente da primeira linha não produz proporcionalidade.|Com k igual a 7 a diferença entre as linhas após ajuste é −2y = 0.
21|O termo independente também não é o coeficiente procurado.|A eliminação fornece 12y = 0, restringindo a solução a um único par.

D09.M09.T01|6|Separar limite e valor em um ponto|É preciso obter uma expressão equivalente apenas na vizinhança perfurada.
Para x diferente de 2, f(x) = (x³ − 8) ÷ (x − 2). Define-se f(2) = 20. Qual é o limite de f(x) quando x tende a 2?
12|Fatore a diferença de cubos. Fora de 2 sobra x² + 2x + 4. O limite é o valor desse polinômio em 2.|4 + 4 + 4 = 12. Mudar apenas f(2) não altera a aproximação pelos lados.
20|Este é o valor pontual escolhido, não o limite.|Em 2,01 o polinômio vale 12,0601 e se aproxima de 12.
0|O numerador tende a zero e o denominador também. Não se pode usar somente o numerador.|Em 1,99 o quociente é 11,9401, bem acima de zero.
8|Esse número é o cubo de 2. A razão incremental não mede o valor do cubo.|A variação instantânea de x³ em 2 vale 3 × 2².
Não existe|A descontinuidade é removível. A expressão vizinha tem limite bilateral.|O mesmo polinômio representa a fração dos dois lados de 2.

D09.M09.T02|7|Maximizar área sob faixa admissível|A condição sobre a largura exclui o máximo irrestrito e requer análise das fronteiras.
Um terreno retangular encosta um lado em um muro. Usam-se 96 m de tela nos outros três lados. Cada lado perpendicular ao muro mede x metros, com 28 ≤ x ≤ 36. Qual a maior área possível em metros quadrados?
1.120|A área x(96 − 2x) é 1.152 − 2(x − 24)². Para maximizar, minimize a distância a 24 no intervalo permitido. Escolha x igual a 28.|Dois lados de 28 consomem 56 metros. Sobram 40 e a área é 28 × 40.
1.152|Esta área exigiria o vértice da parábola sem a restrição.|Com x igual a 24 o lado oposto mede 48, mas a largura mínima é 28.
864|A área foi avaliada no extremo com maior afastamento do vértice.|36 × (96 − 72) = 864 é o mínimo na faixa.
1.024|É uma opção viável no interior, mas existe outra maior.|Um quadrado de lado 32 ocupa menos área que o retângulo de 28 por 40.
576|Usar quatro lados de tela muda o problema e viola a largura mínima no quadrado obtido.|24 por 24 seria o quadrado de perímetro 96.

D10.M01.T01|3|Eliminar dupla contagem em uma consulta|Reconstrua a união antes de comparar grupos.
Um curso tem 84 inscritos. Na escolha de oficinas, 48 optaram por leitura, 39 por debate e 12 não escolheram nenhuma das duas. Quantos escolheram as duas oficinas?
15|Dos 84, há 72 com pelo menos uma inscrição em oficina. As listas somam 87 nomes. A diferença de 15 é o grupo contado duas vezes.|33 apenas em leitura, 24 apenas em debate, 15 em ambos e 12 em nenhum totalizam 84.
3|Esse valor resultaria de considerar todos os 84 nas listas de oficinas.|87 − 84 só serve quando ninguém ficou de fora.
12|Esse é o grupo fora das duas listas.|Uma pessoa sem escolha não pertence à interseção.
24|Esse grupo frequenta apenas debate.|Retire os quinze comuns dos 39 nomes do debate.
33|Esse grupo frequenta apenas leitura.|48 − 15 separa quem está só nessa oficina.

D10.M02.T01|1|Reconhecer uma proposição declarativa|A forma da frase distingue afirmação e pedido.
Em lógica clássica, qual enunciado abaixo já expressa uma proposição com valor de verdade definido, sem atribuir valores a variáveis livres?
O número 87 é par.|Uma proposição pode ser falsa. A frase afirma uma propriedade decidível de um número determinado.|87 = 2 × 43 + 1 comprova que a afirmação é falsa.
Que horas são?|A pergunta solicita uma informação e não afirma um horário.|“São dez horas em Brasília agora” já seria uma afirmação em contexto definido.
Entregue os autos.|Um comando pode ser obedecido, mas não é verdadeiro ou falso.|“Os autos foram entregues” descreve um fato que se pode avaliar.
x é maior que 4.|A expressão depende de uma variável livre.|Com x igual a 5 seria verdadeira. Com x igual a 3 seria falsa.
Por favor, feche a janela.|Um pedido educado continua sendo um pedido.|“A janela está fechada” seria uma proposição sobre seu estado.

D10.M02.T02|2|Identificar o conectivo mais externo|Respeite o agrupamento indicado pela frase.
Considere “Se o sistema parar ou a energia faltar, então o atendimento será suspenso”. Qual é o conectivo principal da proposição inteira?
Condicional|A primeira parte reúne duas possibilidades. O “se ... então” liga toda essa condição à consequência.|A forma é “se (P ou Q), então R”.
Disjunção|O “ou” atua apenas no antecedente.|“O sistema para ou a energia falta” ainda deixa de fora a suspensão.
Conjunção|Não se exigem simultaneamente a parada e a falta de energia.|A parada sozinha já satisfaz o antecedente.
Bicondicional|A frase não declara a recíproca.|A suspensão também poderia ocorrer por uma obra.
Negação|Não se nega a proposição inteira.|“Não é verdade que, se ...” colocaria uma negação fora da condição.

D10.M02.T03|3|Avaliar uma condição com antecedente composto|Duas operações precedem o julgamento da condição inteira.
P é verdadeira, Q é falsa e R é falsa. Considere a afirmação “Se (P e Q), então R”. Qual par apresenta, nessa ordem, os valores do antecedente e da afirmação inteira?
Falso e verdadeiro|O “e” exige ambas verdadeiras. O antecedente é falso. Uma implicação material só falha quando parte de verdadeiro para falso.|Um caso sem os dois requisitos não viola a regra que exige o resultado quando ambos se cumprem.
Verdadeiro e falso|Seria a configuração de uma condição efetivamente violada.|Se Q também fosse verdadeira, o antecedente seria verdadeiro e R continuaria falso.
Falso e falso|Antecedente falso não refuta uma implicação material.|Com as duas proposições internas falsas, a condição ainda seria verdadeira.
Verdadeiro e verdadeiro|Além de Q ser falsa, R também é falsa.|Esse par ocorreria, por exemplo, com as três letras verdadeiras.
Falso e indeterminado|O valor é determinado pela tabela da implicação.|Com antecedente falso, qualquer um dos dois valores de R produz verdadeiro.

D10.M02.T04|4|Contar interpretações distintas e evitar duplicação|Uma variável repetida só cria uma escolha binária.
Uma tabela-verdade completa deve conter todas as combinações de P, Q, R e S na fórmula “(P ou Q) e (R ou S) e P”. Em quantas linhas a fórmula é verdadeira?
6|P tem de ser verdadeira. Q fica livre porque P já garante a primeira disjunção. O par R e S tem três possibilidades que não são ambas falsas.|Uma escolha de P, duas de Q e três para o último par dão 1 × 2 × 3.
16|É o total de combinações antes de testar a fórmula.|A linha com todas falsas está entre as dezesseis e falha.
8|Só a exigência final de P foi aplicada.|Das oito linhas com P verdadeira, duas têm R e S falsas.
4|Tratar “ou” como exclusivo no último par elimina os casos com ambos verdadeiros.|Com R e S verdadeiras, as duas escolhas de Q ainda são permitidas.
3|Esse valor fixa Q sem necessidade.|Para R verdadeira e S falsa, tanto Q verdadeira como Q falsa funcionam.

D10.M03.T01|3|Usar contraposição sem inverter uma regra|A consequência negada permite voltar à condição.
Uma regra sem exceções afirma que todo pedido urgente recebe protocolo azul. Certo pedido não recebeu protocolo azul. Qual conclusão decorre necessariamente dessas informações?
O pedido não é urgente.|Se fosse urgente, teria o protocolo azul obrigatório. A ausência desse resultado exclui a urgência.|Uma urgência sem azul seria precisamente um contraexemplo à regra, proibido pela hipótese.
O pedido foi recusado.|A regra não trata da decisão final.|Um pedido comum pode ser aceito com protocolo branco.
Todo pedido não urgente fica sem protocolo azul.|A regra não proíbe o azul para pedidos comuns.|Outro pedido não urgente pode ter azul por ordem de atendimento.
Nenhum pedido urgente foi apresentado.|O caso individual não descreve todos os demais.|Pode haver um segundo pedido urgente com protocolo azul.
O pedido é urgente e foi mal classificado.|A conclusão exige uma exceção, contrariando a premissa.|A hipótese de falha do protocolo tornaria a regra sem exceções inaplicável.

D10.M03.T02|4|Reconhecer uma expressão logicamente equivalente|Teste as duas direções da equivalência.
Qual afirmação tem os mesmos valores de verdade de “P ou Q”, com o “ou” inclusivo, em todas as combinações de P e Q?
Se não P, então Q.|A implicação só falha com não P verdadeira e Q falsa. Isso exige P e Q falsas, exatamente a linha em que a disjunção falha.|Se P for verdadeira e Q falsa, o antecedente é falso e a implicação é verdadeira.
Se P, então Q.|A implicação falha em uma linha aceita pelo “ou”.|Tome P verdadeira e Q falsa.
P e Q.|A conjunção exige dois fatos, enquanto a disjunção aceita um só.|P falsa e Q verdadeira separam os valores das expressões.
P se e somente se Q.|A bicondicional aceita valores iguais, inclusive dois falsos.|Com ambas falsas a bicondicional vale verdadeiro, mas o “ou” vale falso.
Não P ou não Q.|A expressão rejeita justamente a presença simultânea das duas verdades.|Com P e Q verdadeiras a negação de cada uma é falsa.

D10.M04.T01|4|Transportar uma testemunha existencial|A conclusão usa o mesmo elemento nas duas premissas.
Todos os mapas antigos deste arquivo são frágeis. Alguns mapas antigos deste arquivo são coloridos. Qual conclusão é obrigatória?
Há um mapa colorido e frágil neste arquivo.|Escolha um dos mapas antigos coloridos garantidos pela segunda premissa. A primeira exige que esse mesmo mapa seja frágil.|Um único mapa nessa interseção já confirma a existência.
Todos os mapas coloridos são antigos.|Ser colorido não implica idade.|Um mapa novo colorido pode estar guardado ao lado do antigo.
Todo mapa frágil é colorido.|A existência de uma cor em alguns exemplares não a estende a todos.|Pode haver também um mapa antigo em preto e branco.
Nenhum mapa recente é frágil.|As premissas só impõem fragilidade aos antigos, sem excluir os recentes.|Um mapa recente em papel fino pode ser frágil.
Há um mapa antigo sem cores.|“Alguns” garante existência, sem exigir outro tipo de exemplar.|Um arquivo com apenas um mapa antigo colorido já satisfaz ambas as premissas.

D10.M05.T01|5|Contar ordens com vizinhança e precedência|Considere cada posição possível de um par orientado.
Ana, Bia, Caio e Davi ocupam quatro lugares em fila. Bia fica imediatamente depois de Ana. Caio vem antes de Davi, sem necessidade de ficarem juntos. Quantas ordens são possíveis?
3|Trate Ana e Bia como um bloco fixo. Escreva Caio antes de Davi e insira o bloco antes, entre ou depois desses dois.|Em iniciais, as filas são ABCD, CABD e CDAB.
2|Forçar vizinhança entre Caio e Davi elimina uma solução válida.|CABD mantém Caio antes de Davi mesmo sem vizinhança.
4|Uma dupla vizinha só pode começar em três posições nessa fila.|Se Ana ocupasse a quarta, faltaria lugar para Bia depois dela.
6|Esse total permite trocar Caio e Davi.|ABDC seria contado, embora Davi apareça cedo demais.
12|Esse total ainda permite inverter o par Ana e Bia e a ordem dos outros dois.|BACD viola a posição exigida para Bia.

D10.M05.T02|4|Somar taxas de trabalho após uma partida antecipada|O trecho inicial é concluído por uma equipe só.
Uma impressora conclui um lote sozinha em seis horas. Outra faria o mesmo lote em doze horas. A primeira trabalha sozinha por duas horas. Depois ambas trabalham juntas, com taxas constantes e aditivas. Quanto tempo adicional é necessário?
2 h 40 min|Resta dois terços do lote. Juntas produzem um sexto mais um doze avos, ou um quarto por hora. Divida dois terços por um quarto.|Oito terços de hora equivalem a duas horas e quarenta minutos.
4 h|É a duração do lote completo em trabalho conjunto.|Quatro horas a um quarto por hora concluiriam um lote inteiro.
4 h 40 min|Inclui as duas horas anteriores. O comando pede o tempo adicional.|Em 4 h 40 min desde a partida inicial todo o lote está pronto.
2 h|Descontar duas horas do tempo conjunto superestima a produção inicial.|Em duas horas sozinha a primeira faz um terço, não metade.
3 h|A aproximação para uma hora inteira ignora a fração pedida.|Em três horas as duas fariam três quartos, mais do que os dois terços restantes.

D11.M01.T01|2|Continuar uma alternância explicitada|Mantenha a ordem das duas operações.
Uma sequência começa em 5. Alternam-se, nesta ordem, somar 4 e dobrar o termo anterior. Os quatro primeiros termos são 5, 9, 18 e 22. Qual é o sexto termo?
48|Depois de 22 é a vez de dobrar, chegando a 44. Some 4 para obter o sexto.|As duas últimas passagens são 22 × 2 e 44 + 4.
44|É a posição anterior à pedida.|44 ocupa o quinto lugar.
52|Foram invertidas as duas últimas operações.|Somar 4 a 22 e dobrar 26 violaria a alternância.
26|Somar quatro duas vezes seguidas não segue a regra.|O passo de 18 para 22 já foi uma soma.
88|Dobrar duas vezes consecutivas pula a soma obrigatória.|44 × 2 exigiria que o sexto termo também fosse obtido por duplicação.

D11.M02.T01|1|Localizar um ponto pelo deslocamento resultante|Cancele trechos opostos em uma malha.
Partindo da recepção, Joana anda seis metros a leste, três ao norte, dois a oeste e três ao sul. Onde está em relação à recepção?
Quatro metros a leste|Os trechos verticais se anulam. No eixo horizontal sobram seis menos dois metros para leste.|Voltar quatro metros para oeste a levaria à recepção.
Quatro metros a oeste|O sentido do maior deslocamento horizontal ficou invertido.|Para terminar a oeste, o trecho para oeste teria de superar os seis metros iniciais.
Oito metros a leste|O retorno a oeste reduz o avanço.|Oito metros seriam obtidos se os dois metros finais na horizontal fossem também para leste.
Três metros ao norte|O trecho final desfaz a subida.|Três ao norte e três ao sul deixam saldo vertical zero.
Catorze metros ao sul|O total percorrido foi confundido com deslocamento e direção.|A soma dos quatro trechos é 14 metros, mas Joana não andou sempre na mesma direção.

D11.M02.T02|3|Combinar correspondências exclusivas|Dois impedimentos identificam o primeiro par.
Lia, Omar e Rui usam, cada qual, uma pasta diferente entre verde, azul e preta. Lia não usa a verde nem a preta. Omar não usa a verde. Qual descrição respeita todas as condições?
Rui usa verde e Omar usa preta.|Lia só pode ter a azul. Restam verde e preta. Como Omar não usa a verde, a preta fica com ele.|A atribuição completa é Lia azul, Omar preta e Rui verde.
Omar usa verde e Lia usa azul.|A associação da pasta verde viola a restrição a Omar.|Mesmo depois de atribuir a azul a Lia, a verde continua vedada a Omar.
Lia usa verde e Omar usa azul.|Lia não pode ficar com a verde.|A verde e a preta foram excluídas para Lia.
Rui usa verde e Omar usa azul.|A azul é a única opção de Lia e não pode ser compartilhada.|Essa troca deixaria Lia com a pasta preta, proibida para ela.
Lia usa verde e Omar usa preta.|Acertar a pasta de Omar não corrige a escolha de Lia.|Se Lia usa a verde, o impedimento inicial já foi violado.

D11.M03.T01|4|Contar cubos a partir de alturas de colunas|Reconstrua as camadas antes de contar a parte oculta.
Um bloco é formado por quatro colunas verticais de cubos sem espaços internos, todas sobre a mesma base. As alturas em cubos são 1, 2, 3 e 3. Olhando diretamente de cima vê-se só o topo de cada coluna. Quantos cubos ficam completamente escondidos nessa vista?
5|Somam-se nove cubos no total. Os quatro cubos no alto das colunas ficam visíveis. Subtraia quatro.|Por coluna, ficam ocultos 0, 1, 2 e 2 cubos.
4|Esse é o número de topos visíveis.|Há uma face superior aparente em cada uma das quatro colunas.
9|É o total antes de descontar os visíveis.|A coluna de altura um tem um cubo e ele aparece inteiro na vista superior.
3|Contar apenas as colunas que escondem algum cubo ignora alturas diferentes.|As duas colunas de altura três escondem dois cubos cada.
6|Descontar só três cubos visíveis esquece a coluna mais baixa.|Mesmo a coluna de um cubo mostra seu topo quando vista verticalmente.

D11.M04.T01|5|Reconhecer a premissa necessária a uma decisão|Separe critério suficiente e inferência indevida.
Um setor concluiu que um projeto respeita o orçamento unicamente porque custa menos que o projeto anterior. O orçamento é um limite máximo comum aos dois. Qual informação sobre o anterior bastaria para justificar a conclusão?
Seu custo não ultrapassou o limite.|Se o custo anterior era menor ou igual ao teto e o atual é ainda menor, o atual respeita o teto.|Com teto 80, anterior 80 e novo 75, a conclusão decorre da ordem dos valores.
Ele ultrapassou o limite.|Uma redução pode ser insuficiente para caber no teto.|Com teto 80, anterior 100 e novo 95, ainda há excesso.
Ele custou o dobro do limite.|A diferença pode ser pequena em relação ao excesso.|Com teto 50, anterior 100 e novo 90, o novo ainda excede o teto.
Ele foi pago em duas parcelas.|O número de parcelas não limita a soma.|Duas parcelas de 60 podem preceder custo de 110 com teto 100.
Ele foi negociado no ano passado.|O ano da negociação não garante adequação ao limite comum.|Um custo antigo de 90 e outro de 85 excedem teto 80.

D11.M04.T02|5|Testar declarações incompatíveis|Analise a consequência de exigir uma única frase verdadeira.
Um objeto está em exatamente uma das caixas A, B ou C. A primeira etiqueta afirma “Está em A”. A segunda afirma “Não está em B”. A terceira afirma “Está em C”. Quantas posições possíveis tornam exatamente uma dessas etiquetas verdadeira?
Nenhuma posição|Em A, a primeira e a segunda são verdadeiras. Em B, as três são falsas. Em C, a segunda e a terceira são verdadeiras.|A contagem de etiquetas verdadeiras para A, B e C é 2, 0 e 2.
Somente A|Quando a primeira é verdadeira, a segunda também é.|Um objeto em A necessariamente está fora de B.
Somente B|A segunda etiqueta nega a localização em B.|Se o objeto está em B, nem a primeira nem a terceira servem e a segunda também falha.
Somente C|A terceira e a segunda concordam nessa hipótese.|Estar em C implica não estar em B.
A e C|As duas posições produzem duas verdades em vez de uma.|Em A as válidas são primeira e segunda. Em C são segunda e terceira.

D12.M01.T01|4|Comparar taxas efetivas em períodos iguais|O rendimento do primeiro mês também rende no seguinte.
Em um exercício sem custos, um saldo cresce 10% ao mês por capitalização composta. Qual taxa efetiva em dois meses produziria o mesmo saldo final?
21%|Um saldo inicial de 100 cresce para 110. O acréscimo seguinte é 11, totalizando 121. O crescimento em relação a 100 foi 21.|O produto dos fatores 1,10 × 1,10 é 1,21.
20%|A soma das duas taxas ignora o rendimento sobre o primeiro acréscimo.|Dois acréscimos fixos de 10 sobre uma base de 100 dariam 120.
10%|É a taxa de um único mês.|Após só um mês o fator seria 1,10.
1%|Corresponde apenas aos juros que incidem sobre os primeiros juros.|De um ganho inicial de 10, a parcela adicional do segundo mês é 1.
121%|É o percentual do saldo final em relação ao inicial, não o aumento.|Aumento de 121% sobre 100 levaria a 221.

D12.M01.T02|5|Obter variação real por quociente de índices|Reexpresse o saldo no poder de compra inicial.
Um crédito fictício passou de 500 a 630 unidades monetárias. No mesmo intervalo, o índice de preços passou de 100 para 120. Qual foi o aumento real do poder de compra desse crédito?
5%|Deflacione 630 dividindo pelo fator de preços 1,20. A preços iniciais são 525. O aumento real foi de 25 em relação a 500.|525 ÷ 500 = 1,05.
6%|Subtrair 20 de 26 dá diferença em pontos percentuais das variações nominais, não a variação real exata.|Um aumento real de 6% exigiria crédito final de 636.
26%|É o aumento nominal, sem retirar a inflação.|130 ÷ 500 = 0,26.
20%|É a alta dos preços. O valor do crédito também se alterou.|Se o crédito tivesse crescido só 20%, seu poder de compra ficaria constante.
30%|A diferença de 30 entre 630 e 600 é monetária, não uma taxa.|30 sobre 600 correspondem a 5%, não a 30%.

D12.M02.T01|4|Levar fluxos a uma única data focal|O depósito intermediário rende por um período a menos.
Uma conta hipotética recebe 1.000 no início de janeiro e 500 no início de fevereiro. A cada fim de mês, ganha 10% sobre o saldo daquele mês. Sem outras movimentações, qual o saldo após o rendimento de fevereiro?
1.760|Ao fim de janeiro há 1.100. Acrescente 500 no início de fevereiro. O rendimento de fevereiro é 160, resultando em 1.760.|Os depósitos valem separadamente 1.210 e 550 ao fim de fevereiro.
1.650|Aplicar uma única taxa ao total ignora o primeiro rendimento.|Se ambos os depósitos fossem feitos em fevereiro, 1.500 cresceriam para 1.650.
1.815|Os 500 foram tratados como se também estivessem na conta em janeiro.|1.500 × 1,21 = 1.815.
1.710|A segunda parcela foi somada depois de calculados todos os juros.|1.210 mais 500 deixa de fora os 50 de rendimento da segunda parcela.
1.750|A conta por juros simples descarta o rendimento sobre o ganho de janeiro.|1.000 + 100 + 100 + 500 + 50 = 1.750. Faltariam mais 10.

D12.M03.T01|5|Descontar racionalmente um título|Identifique a base da taxa no desconto por dentro.
Um título fictício de valor nominal 1.320 vence em dois meses. Pelo desconto racional simples de 5% ao mês, o valor atual acrescido de juros simples até o vencimento deve recompor o nominal. Qual é o valor atual?
1.200|O nominal é 110% do valor atual. Divida 1.320 por 1,10.|Os juros de dois meses sobre 1.200 são 120 e completam 1.320.
1.188|O desconto de 10% foi aplicado diretamente ao nominal. É a base do desconto comercial simples.|1.320 × 0,90 = 1.188.
1.254|Foi deduzida uma única taxa mensal sobre o nominal.|1.320 − 66 = 1.254. O prazo pedido é de dois meses.
1.452|A multiplicação capitaliza o nominal em vez de voltar à data presente.|1.320 renderiam 132 em dois meses se fossem a aplicação inicial.
120|É a diferença entre o valor nominal e o valor atual.|O desconto de 120 somado ao valor atual de 1.200 recompõe o título.

D12.M03.T02|3|Aplicar um abatimento fixo entre descontos relativos|A ordem muda a base do segundo desconto.
Um equipamento de R$ 800 recebe um desconto de 10%, depois um abatimento fixo de R$ 40 e finalmente desconto de 25% sobre o saldo. Qual é o preço final?
R$ 510|O primeiro desconto deixa 720. Após o abatimento restam 680. O desconto final retira um quarto, ou 170.|680 × 0,75 = 510.
R$ 500|O valor fixo foi abatido só depois dos percentuais.|720 × 0,75 − 40 = 500.
R$ 480|Os percentuais foram somados e descontados da base inicial.|800 × 0,65 − 40 = 480 ignora a mudança de base.
R$ 540|Os dois percentuais foram aplicados sem o abatimento fixo.|720 × 0,75 = 540.
R$ 680|Esse é o saldo antes da última redução.|Sobre ele ainda se retira 25%.

D12.M04.T01|4|Separar juros e amortização de principal constante|Calcule o saldo de abertura do período correto.
Um empréstimo hipotético de 12.000 é amortizado em quatro parcelas mensais com amortização constante. Os juros mensais de 2% incidem sobre o saldo devedor antes de cada pagamento. Qual o valor da terceira prestação, sem tarifas?
3.120|Cada parcela amortiza 3.000. Após duas, o saldo é 6.000. Os juros do terceiro mês são 120. Some-os à amortização.|6.000 × 0,02 + 3.000 = 3.120.
3.240|Os juros foram calculados sobre a dívida original.|240 são os juros do primeiro mês.
3.180|O saldo considerado é o que existe depois de um único pagamento.|9.000 geram 180 de juros na segunda prestação.
3.060|Os juros foram calculados depois da terceira amortização.|O saldo de 3.000 gera 60 de juros somente na última prestação.
3.000|Apenas o principal foi considerado.|Esse valor se repete como amortização, mas a prestação inclui juros.

D12.M05.T01|6|Comparar alternativa com retorno em datas diferentes|Traga dois fluxos irregulares à data do investimento.
Em um exercício, cada projeto custa 1.000 hoje. A rende somente 1.331 no fim do segundo ano. B rende 550 no fim do primeiro e 726 no fim do segundo. Use 10% compostos ao ano e nenhum outro fluxo. Qual é o valor presente líquido de A menos o de B?
0|Divida os fluxos do segundo ano por 1,21. A vale 1.100 hoje. Em B os 550 valem 500 e os 726 valem 600. Ambos têm o mesmo custo.|Cada valor presente líquido é 100. A diferença é zero.
55|É a diferença entre as somas nominais sem ajustar as datas.|1.331 − 550 − 726 = 55.
−50|A primeira receita de B foi somada sem desconto.|Usar 550 + 600 superestima o presente de B em 50.
100|Esse é o valor presente líquido de um projeto, não a diferença entre eles.|Comparar os dois exige subtrair 100 de 100.
110|O fluxo de A foi descontado por um ano só.|1.331 ÷ 1,10 = 1.210. Ainda falta voltar outro ano.

D12.M05.T02|5|Auditar referências de períodos em uma planilha|A taxa e a quantidade de períodos precisam usar a mesma unidade.
Uma planilha projeta um capital C por seis meses, sem depósitos, à taxa efetiva mensal de 2% em juros compostos. Qual expressão fornece o montante ao fim do semestre?
C × (1,02)⁶|O fator mensal é 1 + 0,02. A cada mês multiplica-se o saldo por esse fator. Depois de seis meses há seis fatores.|Se C vale 100, após dois meses já há 104,04, que continuam rendendo.
C × (1 + 6 × 0,02)|A expressão acumula juros simples sobre o capital inicial.|Para 100 resultaria em 112, faltando juros sobre juros.
C × (1,02)¹²|O expoente representa um ano de capitalização mensal.|Doze meses correspondem a dois semestres.
C × (0,02)⁶|O multiplicador mantém só uma fração do saldo, sem repor o principal.|No primeiro mês 100 virariam 2, em vez de 102.
C × (1,12)⁶|O fator 1,12 seria o de uma taxa mensal de 12%, não de 2%.|Uma parcela de 100 viraria 112 no primeiro mês.

D13.M01.T01|4|Contar comissões com restrição|Separe os casos proibidos sem ordenar os integrantes.
Uma comissão de três pessoas será escolhida entre oito, sem cargos diferenciados. Duas das oito, Lia e Ivo, não podem participar juntas. Quantas comissões distintas são possíveis?
50|Há 56 trios no total. Fixar Lia e Ivo deixa seis escolhas para a terceira vaga. Subtraia esses seis trios.|8 × 7 × 6 ÷ 6 − 6 = 50.
56|É o total sem restrição.|O trio Lia, Ivo e qualquer colega está incluído nessa contagem.
20|Esse valor exclui todas as comissões com qualquer um dos dois.|Os seis colegas restantes formam vinte trios sem Lia nem Ivo.
30|Faltaram comissões sem nenhum dos dois.|Há 2 × 15 trios com exatamente um dos dois e outros vinte com nenhum.
300|Foram contadas as seis ordens das mesmas três pessoas.|O trio ABC é a mesma comissão que BAC.

D13.M02.T01|4|Calcular a chance de pelo menos uma ocorrência|Use o complemento e atualize o número de fichas sem reposição.
Uma urna tem cinco fichas azuis e três brancas. Duas fichas são tiradas ao acaso, sem reposição. Qual é a probabilidade de aparecer pelo menos uma branca?
9/14|O evento contrário é tirar duas azuis. Sua probabilidade é (5/8) × (4/7) = 5/14. Subtraia essa parcela de um.|Dos 28 pares possíveis, dez são azuis e dezoito têm alguma branca.
3/8|Esta taxa descreve apenas a primeira retirada.|Mesmo quando a primeira é azul ainda se pode tirar uma branca.
5/14|Essa é a chance do evento contrário.|Dez dos 28 pares contêm duas azuis.
3/28|Esta é a chance de ambas serem brancas.|Há três pares de fichas brancas, mas os pares mistos também servem.
39/64|Foi suposta reposição das fichas.|Com reposição, a chance de duas azuis seria 25/64 em vez de 20/56.

D13.M03.T01|6|Inverter uma probabilidade condicionada|A origem de um item observado depende do peso relativo de cada fornecedor.
Um almoxarifado recebe 60% das peças de A e 40% de B. A fração de peças com etiqueta azul é 5% em A e 15% em B. Sorteia-se uma peça do estoque e observa-se etiqueta azul. Qual a probabilidade de a peça ter vindo de B?
2/3|Em um modelo de mil peças, A entrega 600, das quais 30 têm azul. B entrega 400, das quais 60 têm azul. Restrinja a análise às noventa azuis.|60 de 90 simplifica para dois terços.
15%|É a chance de azul sabendo que veio de B, condição inversa.|Entre 400 peças de B, sessenta têm azul.
40%|É a fração de B antes de observar a etiqueta.|As 400 peças de B incluem 340 sem azul.
6%|Esta é a probabilidade conjunta no estoque inteiro.|60 peças entre mil são simultaneamente azuis e de B.
1/3|É a participação de A no grupo das azuis.|30 das noventa azuis têm origem A.

D13.M03.T02|5|Testar independência de eventos|Compare a interseção com o produto e verifique a compatibilidade.
Em um cadastro de cem pessoas, 40 têm cartão verde, 25 têm cartão amarelo e dez têm ambos. Sorteia-se uma pessoa ao acaso. Qual relação há entre os eventos de possuir cada cartão?
Independentes e compatíveis|A interseção é 0,10. O produto 0,40 × 0,25 também é 0,10. Os eventos são independentes e dez pessoas demonstram que podem ocorrer juntos.|Entre os quarenta com verde, dez têm amarelo, a mesma taxa de 25% do total.
Independentes e incompatíveis|A interseção positiva descarta incompatibilidade.|Uma das dez pessoas com ambos já prova a ocorrência conjunta.
Dependentes e compatíveis|A compatibilidade existe, mas o cartão verde não altera a chance de amarelo.|Sem verde, quinze entre sessenta também têm amarelo.
Dependentes e incompatíveis|Nem a dependência nem a impossibilidade de coincidência se verificam.|A taxa conjunta é o produto das marginais, acima de zero.
Eventos idênticos|As quantidades dos dois grupos são diferentes.|Trinta pessoas têm somente verde.

D13.M04.T01|6|Transformar uma variância|O termo de escala age sobre desvios e o termo fixo desloca a média.
O tempo aleatório X, em minutos, tem média 12 e variância 9. Um modelo define Y = 4X + 7, também em minutos. Qual a variância de Y em minutos quadrados?
144|Adicionar uma constante não muda distâncias à média. Multiplicar os desvios por quatro multiplica seus quadrados por dezesseis. Use 16 × 9.|O desvio padrão sobe de 3 para 12. Seu quadrado é 144.
36|A variância foi escalada como se fosse o desvio padrão.|Aplicar apenas 4 × 9 deixa de elevar o fator ao quadrado.
151|A parcela fixa desloca a média, sem somar sete à variância.|Até uma constante de cem minutos deslocaria todos os dados igualmente.
55|É o valor esperado de Y.|4 × 12 + 7 = 55 minutos mede posição, não dispersão.
12|Esse é o novo desvio padrão.|Sua unidade é minuto. A variância pede minutos quadrados.

D13.M04.T02|7|Determinar o modelo de sorteio e sua probabilidade|Reconheça amostragem finita e conte seleções complementares no mesmo mecanismo.
Um lote contém doze peças, quatro com marca especial. Escolhem-se cinco peças uniformemente sem reposição. Qual é a probabilidade de saírem exatamente duas com marca?
14/33|Escolha duas das quatro marcadas de seis modos e três das oito comuns de 56 modos. Há 792 grupos de cinco entre doze. Divida 336 por 792 e simplifique.|O modelo é hipergeométrico. Os grupos favoráveis somam 6 × 56.
14/99|Os grupos foram montados com três marcadas em vez de duas.|Escolher três das quatro marcadas e duas das oito comuns dá 4 × 28 = 112 grupos.
1/99|Esse valor corresponde à presença de todas as quatro peças marcadas.|Fixe as quatro marcadas. Para a quinta peça há oito escolhas entre as comuns, ou 8 de 792 grupos.
80/243|Usar cinco tentativas independentes preservando chance de um terço dá o modelo binomial, incompatível com o sorteio.|Após tirar uma marcada, restam três entre onze, não quatro entre doze.
7/99|A razão inclui só uma dupla específica de marcadas.|Com uma dupla fixada são 56 grupos em 792, enquanto há seis duplas.

D14.M01.T01|1|Distinguir contagem de medida contínua|Reconheça uma variável numérica inteira em um cadastro.
Cada linha de um cadastro descreve uma escola. Qual campo é uma variável quantitativa discreta de contagem?
Número de salas de aula|Contar salas produz números inteiros não negativos. Somar as quantidades informa o total de salas.|Uma escola com oito salas e outra com nove têm dezessete juntas.
Código postal|Os dígitos identificam uma região. Somá-los não fornece uma quantidade de regiões.|Um código começando por zero conserva esse zero como parte do identificador.
Área do pátio em metros quadrados|É uma medida que em princípio admite valores fracionários contínuos.|Podem existir áreas de 80,4 ou 80,45 metros quadrados.
Nome do bairro|O campo identifica categorias sem quantidade.|Centro e Vila Nova são rótulos de lugar.
Classificação de conservação em boa, regular ou ruim|Há uma ordem entre categorias, mas não uma contagem.|Passar de regular a boa não equivale a acrescentar uma sala.
`.trim().split(/\n\n/).map(parseCase)
