// D08.M06 · versão editorial 2. O código de exposição não muda. Cada caso
// tem seus próprios dados, unidade pedida, resultado e candidatos incorretos.
// A chave numérica é recalculada de maneira independente em tests/measures.test.js.
const size=[8,8,10,6,4,4,2]
const sections=['Comprimento e massa','Medidas de área','Volume e capacidade','Duração e ritmo','Dinheiro e preço unitário']
const reason=['Conversão direta','Converter e comparar valores','Organizar duas operações','Analisar perdas e limites','Integrar grandezas e condições','Comparar soluções viáveis','Combinar restrições e justificar um limite']
const sources={
 A:`1|Uma régua tem 32 cm. Qual é seu comprimento em milímetros?|320 3.2 32 3200 0.32|Cada centímetro mede 10 mm. Assim, 32 × 10 = 320 mm.
2|Um canteiro ocupa 3 m². Quantos decímetros quadrados ele ocupa?|300 30 3 3000 30000|Em cada direção, 1 m corresponde a 10 dm. A área de 3 m² vale 3 × 10 × 10 = 300 dm².
3|Uma bombona contém 1,2 L de água. Quantos mililitros há nela?|1200 12 120 1020 12000|A parte inteira vale 1.000 mL e 0,2 L vale 200 mL. Some para obter 1.200 mL.
4|Uma sessão durou uma hora e um quarto de hora. Qual foi a duração em minutos?|75 64 70 80 90|Um quarto de hora são 60 ÷ 4 = 15 minutos. Some 60 + 15 = 75 minutos.
5|Uma tarifa de R$ 3,08 equivale a quantos centavos?|308 38 380 3008 30.8|São 300 centavos dos reais inteiros e mais oito centavos.
1|Quantos quilogramas há em uma carga de 2,3 toneladas?|2300 23 230 2030 23000|Cada tonelada vale 1.000 kg. Então 2,3 × 1.000 = 2.300 kg.
3|Um recipiente comporta 18 dm³. Qual é a capacidade em litros?|18 1.8 180 1800 0.018|Um cubo de aresta 1 dm comporta um litro. Cada dm³ corresponde a 1 L.
4|Uma impressora libera uma folha a cada seis segundos. Mantido o ritmo, quantas folhas são liberadas por minuto?|10 6 12 54 360|O minuto tem 60 segundos. Há 60 ÷ 6 = 10 intervalos de impressão.

5|Um recibo de R$ 48,60 será dividido igualmente por três setores. Quanto caberá a cada um, em reais?|16.2 16.6 15.2 14.6 145.8|Divida 4.860 centavos por 3. Cada parte de 1.620 centavos equivale a R$ 16,20.
3|Há 2 L de suco e seis copos de 250 mL são enchidos. Quantos mililitros sobram?|500 250 750 1500 1750|Os seis copos consomem 6 × 250 = 1.500 mL. Sobram 2.000 − 1.500 = 500 mL.
1|Uma fita de 4 m foi cortada em cinco partes iguais. Qual o comprimento de cada parte, em centímetros?|80 8 20 125 800|A fita tem 400 cm. A divisão 400 ÷ 5 dá 80 cm por parte.
4|Um ônibus saiu às 13h48 e chegou às 15h06 no mesmo dia. Quantos minutos durou a viagem?|78 58 62 118 138|Até as 14h passam 12 minutos. Até as 15h passam mais 60. Acrescente 6 e obtenha 78.
2|Uma sala retangular mede 4 m por 350 cm. Qual a área do piso em metros quadrados?|14 7.5 15 140 1400|Converta 350 cm em 3,5 m. A área vale 4 × 3,5 = 14 m².
1|Uma caixa de 1,8 kg contém 12 envelopes de 100 g cada, além da embalagem. Quanto pesa a embalagem, em gramas?|600 6 1200 1680 1700|A massa total é 1.800 g. Os envelopes pesam 1.200 g. A diferença é 600 g.
5|Na compra de cinco fichas a R$ 2,75 cada, quanto se recebe de troco, em reais, ao pagar com R$ 20?|6.25 6.75 7.25 13.75 17.25|As fichas custam 5 × 2,75 = 13,75 reais. O troco é 20 − 13,75 = 6,25 reais.
3|Um balde de 12 L está cheio até três quartos da capacidade. Quantos litros ainda cabem?|3 4 6 8 9|Falta um quarto. A quarta parte de 12 litros é 3 litros.

4|A visita começou às 9h35 e terminou às 11h20. Houve uma pausa de 17 minutos. Quantos minutos de visita efetiva ocorreram?|88 78 85 105 122|O intervalo bruto é 25 + 60 + 20 = 105 minutos. Desconte a pausa de 17 minutos.
1|Um trajeto de 3,6 km é sinalizado a cada 300 m, incluindo as duas extremidades. Quantas placas são necessárias?|13 11 12 14 120|São 3.600 ÷ 300 = 12 intervalos e uma placa a mais, na origem.
2|Quantas placas quadradas de 50 cm de lado revestem um piso de 3 m por 5 m, sem perdas ou juntas?|60 15 30 32 75|Cabem seis placas na largura e dez no comprimento. Use 6 × 10 = 60 placas.
5|Um contrato custa R$ 720 por ano. Pago em doze parcelas iguais, cada parcela recebe um desconto de 5% por pontualidade. Quanto se paga por parcela pontual, em reais?|57 3 55 60 63|Cada parcela é 720 ÷ 12 = 60 reais. Desconte 5% de 60, ou 3 reais.
3|Uma caixa contém 24 frascos de 125 mL. Cinco caixas completamente cheias totalizam quantos litros?|15 3 12 30 150|Uma caixa contém 24 × 125 = 3.000 mL, ou 3 L. Cinco caixas contêm 15 L.
1|Uma trilha de 7,2 km está 35% concluída. Quantos metros faltam?|4680 2520 4650 6850 7200|Falta percorrer 65% de 7.200 m, ou 7.200 × 65 ÷ 100 = 4.680 m.
4|Às 22h40 foi iniciado um processamento de 195 minutos. Quantos minutos após a meia-noite ele terminou?|115 75 95 125 155|Antes da virada do dia passam 80 minutos. Depois, passam 195 − 80 = 115 minutos.
5|O quilo do arroz custa R$ 8,40. Quanto custam 750 g, em reais, pelo mesmo preço proporcional?|6.3 2.1 5.6 7.5 11.2|São três quartos do quilo. Calcule 8,40 ÷ 4 × 3 = 6,30 reais.
3|Um reservatório de 0,8 m³ perde 150 L por vazamento. Quantos baldes completos de 25 L podem ser enchidos com o restante?|26 6 24 30 32|De 800 L restam 650 L. A divisão 650 ÷ 25 resulta em 26 baldes.
2|Uma praça tem 0,8 hectare. Se 2.500 m² são de circulação, quantos metros quadrados ficam para os demais usos?|5500 2500 7500 8000 10500|Um hectare tem 10.000 m². Calcule 0,8 × 10.000 − 2.500 = 5.500 m².

3|Uma bomba fornece 18 L por minuto. Um dreno retira 3 L por minuto ao mesmo tempo. Quantos minutos levam para acumular 0,45 m³, partindo do tanque vazio?|30 15 21.43 25 150|O ganho líquido é 15 L por minuto. Para atingir 450 L, divida 450 por 15.
2|Para cobrir 46 m², a compra deve prever 10% de sobra sobre a área. Cada pacote cobre 2 m². Qual é o menor número de pacotes inteiros a comprar?|26 23 24 25 28|A exigência é de 50,6 m². Com 25 pacotes seriam 50 m². O 26º é necessário.
4|Uma escala de cinco dias exige 36 horas efetivas. Em quatro dias, cumpriram-se 7h15 efetivas por dia. Quantos minutos ainda são necessários?|420 390 405 435 480|Quatro vezes 7h15 dão 29 horas. Faltam 7 horas, ou 420 minutos.
5|Um fornecedor vende lotes indivisíveis de 12 unidades a R$ 28 e cobra frete único de R$ 16. Para obter pelo menos 50 unidades, qual o menor custo em reais?|156 112 128 140 220|Quatro lotes dão 48 unidades. Com cinco, o custo é 5 × 28 + 16 = 156 reais.
1|Uma carga líquida de 138 kg será repartida igualmente em seis caixas que pesam 750 g vazias, cada. Qual a massa bruta de uma caixa cheia, em kg?|23.75 22.25 23 23.125 27.5|O conteúdo de cada caixa pesa 23 kg. Some a embalagem de 0,75 kg.
3|Um bloco de 200 cm³ fica totalmente submerso em uma cuba sem transbordar. Antes havia 1,75 L de água. Que volume, em mililitros, ficará abaixo da nova superfície, incluindo o bloco?|1950 1550 1750 1770 3750|A água ocupa 1.750 mL e o bloco desloca 200 mL. O volume conjunto é 1.950 mL.

4|Uma máquina termina uma peça a cada 8 minutos de funcionamento. Em uma jornada de 6h20 ela para 12 minutos após cada grupo de 10 peças. Começa vazia e não faz pausa inicial. Quantas peças inteiras termina?|41 40 42 44 47|Quatro ciclos de 92 minutos consomem 368 dos 380 minutos. Restam 12 minutos, suficientes para uma peça.
5|Uma conta de R$ 400 recebe desconto de 15%. Sobre o subtotal aplica-se uma taxa de 4%. Qual o total em reais?|353.6 340 352 356 416|O subtotal é 340 reais. Quatro por cento de 340 valem 13,60 reais. Some os dois valores.
2|Uma parede de 7,5 m por 3 m tem duas aberturas de 1,5 m² cada. Serão dadas duas demãos e cada litro cobre 5 m² por demão. Quantas latas de 2 L, no mínimo, devem ser compradas?|4 2 3 5 8|A área líquida é 19,5 m². As demãos exigem 39 m² de cobertura. Cada lata cobre 10 m².
1|De uma barra de 6 m cortam-se peças de 47 cm. Cada peça destacada consome mais 3 mm do corte. Quantos milímetros restam após retirar o máximo de peças completas?|324 36 3240 360 840|Cabem doze segmentos de 473 mm e treze ultrapassam o total. Restam 6.000 − 12 × 473 = 324 mm.

3|Um recipiente vazio de 600 L recebe 15 L por minuto. Quando fica meio cheio, abre-se uma saída de 5 L por minuto. Sem fechar a entrada, em quantos minutos desde o início fica cheio?|50 30 40 45 60|Os primeiros 300 L levam 20 minutos. Os 300 L finais, à taxa líquida de 10 L por minuto, levam 30.
5|São necessárias 34 pilhas. Há pacotes de 8 por R$ 18 e avulsas por R$ 3. Admitindo sobras, qual o menor custo em reais?|78 72 76.5 90 102|Quatro pacotes e duas avulsas custam 78 reais. Menos pacotes exigem trocar cada lote por oito avulsas mais caras. Cinco pacotes custam 90.
4|Dois serviços de 45 e 70 minutos ocorrem em paralelo. O segundo começa 15 minutos depois do primeiro. Uma conferência de 20 minutos só começa após ambos. Qual o tempo mínimo total em minutos?|105 90 95 135 150|O segundo termina no minuto 85. A conferência pode começar nesse instante. Some 20 minutos.
2|Uma sala retangular de 6 m por 4 m receberá uma faixa interna uniforme de 50 cm junto a todas as paredes. Qual a área da faixa, em m², contando cada canto uma vez?|9 5 10 15 19|A parte central mede 5 m por 3 m. Retire seus 15 m² dos 24 m² da sala.

5|Uma escola precisa transportar 146 pessoas. Uma van de 16 lugares custa R$ 190 e um ônibus de 44 lugares, R$ 470. Há até três ônibus e vans suficientes. Qual é o menor custo em reais para uma viagem simultânea?|1600 1410 1510 1700 1900|Com zero, um, dois ou três ônibus, são necessárias 10, 7, 4 ou 1 vans. Os custos são 1.900, 1.800, 1.700 e 1.600 reais. Escolha o menor.
3|Um tanque inicialmente vazio recebe 40 L por minuto. A cada 10 minutos completos de entrada, ela para por 2 minutos. Há saída contínua de 5 L por minuto, inclusive nas pausas. Em quantos minutos o volume atinge 1.030 L pela primeira vez?|34 29.43 30 32 36|A cada ciclo de 12 minutos entram 400 L e saem 60 L. Em 24 minutos acumulam-se 680 L. Os 350 L restantes exigem mais 10 minutos de entrada, sem a pausa final.`,

 B:`3|Uma ampola tem volume de 15 mL. Qual o volume em centímetros cúbicos?|15 0.15 1.5 150 1500|Um mililitro ocupa 1 cm³. Logo, 15 mL ocupam 15 cm³.
4|Uma etapa de seleção durou 150 minutos. Qual a duração em horas, na forma decimal?|2.5 1.5 2.15 2.3 3|Há duas horas completas e 30 minutos. A meia hora vale 0,5 hora.
5|Uma máquina aceita apenas moedas de 25 centavos. Quantas são necessárias para completar R$ 2,00?|8 4 5 10 80|Divida 200 centavos por 25 centavos por moeda.
1|Uma linha de ônibus percorre 850 m. Quantos quilômetros são?|0.85 0.085 8.5 85 850000|Como 1 km vale 1.000 m, divida 850 por 1.000.
2|Uma fazenda tem 2 km² de área. Quantos hectares isso representa?|200 2 20 2000 20000|Um km² tem 1.000.000 m². Cada hectare tem 10.000 m². A razão é 100 hectares por km².
5|Uma folha custa 18 centavos. Qual o preço de dez folhas, em reais?|1.8 0.18 0.8 18 180|Dez folhas valem 180 centavos. Divida por 100 para passar a reais.
4|Um sinal sonoro dura 3.500 milissegundos. Quanto tempo dura, em segundos?|3.5 0.35 35 350 35000|São 3.500 ÷ 1.000 = 3,5 segundos.
1|Uma amostra tem massa de 75 mg. Qual é a massa em gramas?|0.075 0.0075 0.75 7.5 75000|Um grama equivale a mil miligramas. Divida 75 por 1.000.

2|Um terreno quadrado de 30 m de lado tem quantos ares, considerando que 1 are equivale a 100 m²?|9 0.3 3 90 900|A área é 30 × 30 = 900 m². A cada 100 m² há um are.
4|Uma reunião deve terminar às 16h05 e durar 50 minutos. Quantos minutos depois das 15h ela deve começar?|15 5 10 45 55|O fim ocorre 65 minutos após as 15h. Subtraia os 50 minutos de duração.
1|Um lote de seis sacos pesa 15 kg ao todo. Os sacos têm a mesma massa. Quantos gramas pesa cada saco?|2500 250 1500 9000 15000|Divida 15.000 gramas igualmente em seis partes.
5|Um item passou de R$ 12,50 para R$ 13,20. Qual a diferença por item, em centavos?|70 7 30 80 130|Subtraia 1.250 de 1.320 centavos para encontrar 70 centavos.
3|Uma solução deve atingir 900 mL. Já foram colocados 0,35 L. Quantos mililitros faltam?|550 350 650 865 1250|A parcela inicial é 350 mL. Restam 900 − 350 = 550 mL.
3|Uma caixa cúbica tem aresta interna de 2 dm. Quantos litros comporta quando cheia?|8 2 4 6 12|O volume é 2 × 2 × 2 = 8 dm³, o mesmo que 8 L.
4|Um arquivo com 240 páginas é digitalizado a 16 páginas por minuto. Sem interrupções, quantos minutos dura a operação?|15 14 16 24 224|A duração é 240 ÷ 16 = 15 minutos. Multiplique a taxa pelo tempo para conferir.
5|Um quilograma de fruta custa R$ 9. Um comprador paga R$ 4,50 por uma porção. Quantos gramas comprou?|500 50 250 1500 2000|Metade do preço corresponde à metade da massa. Metade de 1.000 g são 500 g.

1|Um percurso tem 1,5 km na ida e 1.200 m na volta. Em três viagens de ida e volta, quantos quilômetros são percorridos?|8.1 2.7 5.4 7.2 9|Uma viagem totaliza 1,5 + 1,2 = 2,7 km. Multiplique por três.
5|Um serviço cobra R$ 4,80 de taxa fixa e R$ 1,60 por quilômetro. Se a fatura foi de R$ 24, quantos quilômetros foram cobrados?|12 10 15 18 19.2|A parcela variável é 24 − 4,80 = 19,20 reais. Divida por 1,60 real por quilômetro.
4|Uma turma tem três aulas de 45 minutos e dois intervalos de 10 minutos. Começa às 8h. Quantos minutos depois das 10h termina?|35 15 25 45 55|O total é 3 × 45 + 2 × 10 = 155 minutos. Desconte as duas horas já transcorridas.
2|Em um lote de 25 m por 40 m, uma construção ocupa 30% da área. Quantos metros quadrados ficam livres?|700 300 325 750 970|O lote mede 1.000 m². Os 70% livres correspondem a 700 m².
3|Um caminhão descarrega 1,8 m³ de água por viagem. Quantas viagens completas são necessárias para entregar 9.000 L?|5 2 4 9 50|A carga por viagem é de 1.800 L. Para atingir 9.000 L, faça a divisão por 1.800.
4|Cada lote deve esfriar por 1h40. Para acelerar o processo, reduz-se o tempo em 15%. Quantos minutos dura a etapa reduzida?|85 15 84 100 119|Uma hora e quarenta minutos equivalem a 100 minutos. Retire 15 minutos.
5|Um caixa tinha R$ 100. Recebeu três pagamentos de R$ 12,40 e devolveu R$ 8,50 a um cliente. Qual é o saldo em reais?|128.7 28.7 103.9 137.2 145.7|As entradas somam 37,20 reais. Calcule 100 + 37,20 − 8,50 = 128,70 reais.
1|Um desenho em escala 1 para 250 representa uma passagem por um segmento de 8 cm. Qual o comprimento real da passagem, em metros?|20 2 31.25 200 2000|Multiplique 8 por 250 para obter 2.000 cm. Divida por 100 para passar a metros.
3|Uma calha retangular tem seção interna de 50 cm² e comprimento de 2 m. Cheia até a borda, quantos litros contém?|10 0.1 1 100 10000|O comprimento é 200 cm. O volume é 50 × 200 = 10.000 cm³, equivalente a 10 litros.
2|Um tapete de 120 cm por 80 cm será colocado numa sala de 12 m². Que porcentagem do piso ele cobrirá?|8 0.8 9.6 12.5 80|O tapete tem 1,2 × 0,8 = 0,96 m². A fração 0,96 ÷ 12 vale 0,08, ou 8%.

5|Um serviço cobra R$ 36 pelas primeiras duas horas e R$ 9 por meia hora adicional ou fração. Quanto custam 3h05 de serviço, em reais?|63 45 54 55.5 72|O excedente de 65 minutos ocupa dois períodos completos e parte de um terceiro. Cobre 36 + 3 × 9 = 63 reais.
3|Um filtro processa 2,5 L por minuto, mas rejeita 20% da entrada. Por quantos minutos precisa funcionar para obter 90 L de água filtrada?|45 18 36 40 50|O volume aproveitado por minuto é 2,5 × 0,8 = 2 litros. Divida 90 por 2.
1|Uma balança indica 3% a mais que a massa real. Com indicação de 5,15 kg, qual a massa real em gramas?|5000 4995.5 5120 5150 5304.5|A indicação representa 103% da massa. Divida 5.150 por 1,03 e obtenha 5.000 g.
4|O relógio de uma portaria adianta 2 minutos a cada 3 horas reais. Ele foi acertado às 6h. Quando marcar 15h06 no mesmo dia, quantas horas reais terão passado?|9 8.9 9.06 9.1 9.2|A cada 180 minutos reais o relógio avança 182. A indicação avançou 546 minutos, equivalentes a três blocos reais de 3 horas.
2|Uma planta foi ampliada em 20% em cada comprimento. Uma região media 50 cm² no papel original. Qual a nova área no papel, em cm²?|72 52 60 70 100|Cada dimensão é multiplicada por 1,2. Na área, aplique o fator duas vezes. O resultado é 50 × 1,44 = 72 cm².
5|Dois lotes de material idêntico têm preços diferentes. O de 400 g custa R$ 7,20 e o de 750 g custa R$ 12. Qual a economia por quilograma, em reais, ao optar pelo segundo?|2 1.2 1.8 4.8 6|Os custos por kg são 7,20 ÷ 0,4 = 18 e 12 ÷ 0,75 = 16 reais. Subtraia os preços unitários.

2|Uma via de 1,2 km por 5 m receberá pavimento de 4 cm de espessura uniforme. Qual o volume de material compactado em m³?|240 24 60 600 2400|A área mede 1.200 × 5 = 6.000 m². A espessura é 0,04 m. Multiplique para obter 240 m³.
4|Um trajeto de 90 km foi feito a 60 km/h até a metade da distância e a 45 km/h no restante. Houve também uma parada de 12 minutos. Qual foi o tempo total em minutos?|117 102 105 114 132|O primeiro trecho exigiu 45 minutos e o segundo, 60. Acrescente a parada de 12 minutos.
1|Uma remessa de 320 kg perde 5% da massa ao secar. A massa restante será repartida em embalagens de 800 g. Quantas embalagens ficam cheias?|380 360 375 400 420|Após a perda de 16 kg, restam 304 kg. Divida por 0,8 kg por embalagem.
5|Uma equipe recebe R$ 1.500 por serviço. Ela reserva 12% para despesas e divide o saldo na razão 2 para 3. Quanto vale a menor parte em reais?|528 264 600 660 792|Restam 1.320 reais, em cinco cotas de 264 reais. A menor parcela tem duas cotas.

4|Dois painéis emitem sinais periódicos a cada 36 e 48 segundos. Sinalizaram juntos no início. Em 15 minutos, quantas vezes voltarão a coincidir, excluído o instante inicial?|6 5 7 18 25|O primeiro reencontro é no segundo 144, mínimo múltiplo comum. Cabem seis períodos inteiros em 900 segundos.
3|Um lote de 20 L de mistura contém 30% de concentrado. Quantos litros de água pura devem ser acrescentados para que a fração de concentrado caia para 24%, admitindo volumes aditivos?|5 1.2 4 6 25|O concentrado continua sendo 6 L. Se 6 L são 24% do novo total, o volume final é 25 L. Acrescente 5 L.
5|Há dois planos de impressão. O primeiro custa R$ 90 mais R$ 0,12 por página. O segundo custa R$ 54 mais R$ 0,18 por página. A partir de quantas páginas inteiras o primeiro é estritamente mais barato?|601 300 599 600 900|A diferença fixa de 36 reais é compensada com 600 páginas a seis centavos por página. A primeira vantagem ocorre na página seguinte.
1|Uma massa indicada como 2,4 kg foi arredondada ao décimo de kg mais próximo, com empate para cima. Em gramas inteiras, qual a maior massa compatível?|2449 2350 2399 2450 2499|O limite superior de 2,45 kg já arredonda para 2,5. O último grama aceito antes de 2.450 é 2.449.

2|Uma obra precisa de 75 m² de piso útil. O material X custa R$ 44 por m² comprado e perde 12% da área comprada. O Y custa R$ 46 e perde 8%. Cada material é vendido somente por metro quadrado inteiro, sem mistura. Quanto se economiza, em reais, com a opção viável de menor custo?|12 0 8 44 150|X requer 86 m² e custa 3.784 reais. Y requer 82 m² e custa 3.772 reais. A diferença é 12 reais. O arredondamento para cima é feito antes da comparação.
4|Um ônibus cumpre partidas regulares às 8h e depois a cada 18 minutos. Um passageiro inicia às 7h53 uma caminhada de 1,4 km a 4,2 km/h. Precisa estar na fila pelo menos 6 minutos antes da partida. Quantos minutos, desde a saída de casa, transcorrerão até o primeiro embarque possível, no horário de partida?|43 20 25 36 61|A caminhada exige 20 minutos. O passageiro chega às 8h13 e perde a partida das 8h18 por um minuto. Embarca às 8h36, 43 minutos após sair.`
}
const format=n=>n.toLocaleString('pt-BR',{maximumFractionDigits:4})
const banks=new Map()
export function measureItems(code,plan){
 const side=code.at(-1)
 if(!banks.has(side)){
   const groups=sources[side].trim().split('\n\n').map((block,level)=>{
    const rows=block.split('\n').map((line,i)=>{
      const [part,prompt,values,explanation]=line.split('|')
      const section=Number(part),skill=sections[section-1]
      const nums=values.split(' ').map(Number),options=nums.map(format)
      const itemId='D08.M06.'+code+'.R2.L'+(level+1)+'.'+(i+1)
      const errors=nums.map((n,k)=>k?'O valor '+format(n)+' fica '+format(Math.abs(n-nums[0]))+
        (n>nums[0]?' acima':' abaixo')+' do resultado na unidade pedida. Confira a conversão e a etapa final.':'')
      return {itemId,code,module:'D08.M06',level:level+1,levelReason:reason[level],objective:skill,skill,section,
        objectiveId:'D08.M06.P0'+section,bank:'exam',source:'src/measures.js',revision:2,rights:'autoral',
        family:itemId,stimulusId:itemId,operation:skill,prompt,options,errors,explanation,answer:0,
        hint:'Identifique a unidade da resposta antes de converter os dados.',optionIds:options.map((_,j)=>itemId+'.R'+(j+1))}
    })
    if(rows.length!==size[level])throw Error('Reserva de medidas incompleta.')
    return rows
   })
   banks.set(side,groups)
 }
 return plan.flatMap((count,l)=>banks.get(side)[l].slice(0,count))
}
