// Séries didáticas hipotéticas. Todas as barras partem do zero e os dados
// têm uma única unidade por figura. Tabela, rótulos e anúncio usam os mesmos números.
export const series094={
 'D08.M01.T01':['A mesma quantidade de algarismos, valores diferentes','unidades',1000,
   [['Setecentos e dois',702],['Duzentos e sete',207],['Setenta e dois',72]],
   'Em 702 o zero reserva o lugar das dezenas. Em 207, das dezenas também. Trocar as posições de 7 e 2 muda o número em 495 unidades. Em 72 o 7 passa a valer setenta.'],
 'D08.M02.T02':['O que fazer com o resto de uma divisão','livros',60,
   [['Acervo recebido',53],['Seis caixas completas',48],['Fora das caixas',5]],
   'Cada caixa comporta oito livros. Confira a divisão por 53 = 6 × 8 + 5. Para contar caixas cheias, a resposta é seis. Para levar todos os livros de uma vez, providencie uma sétima caixa.'],
 'D08.M04.T01':['Partes ocupadas de uma mesma estante','%',100,
   [['Primeira prateleira · 3/4',75],['Segunda · 5/8',62.5],['Terceira · 7/10',70]],
   'As três prateleiras têm o mesmo comprimento. Divida cada numerador pelo denominador e multiplique por 100. Mesmo com numerador menor, 3/4 ocupa a maior extensão.'],
 'D08.M06.T03':['Troco depois de um abatimento','R$',100,
   [['Preço anunciado',80],['Preço com desconto',68],['Troco de uma nota de 100',32]],
   'Sobre R$ 80,00, o abatimento de 15% vale R$ 12,00. A compra custa R$ 68,00. Confira o troco somando R$ 32,00 ao valor pago pela mercadoria.'],
 'D08.M07.T01':['Mesma tarefa, equipes de tamanhos diferentes','horas',12,
   [['Duas pessoas',12],['Três pessoas',8],['Quatro pessoas',6],['Seis pessoas',4]],
   'O trabalho é divisível e o ritmo individual é constante. O produto equipe × duração é sempre 24 pessoas-hora. Passar de duas para seis pessoas triplica a equipe e divide o prazo por três. Uma etapa obrigatoriamente sequencial invalidaria esse modelo.'],
 'D08.M08.T02':['Entradas na biblioteca durante um turno','visitas',80,
   [['8 às 9 horas',45],['9 às 10 horas',75],['10 às 11 horas',60]],
   'Somando os intervalos, há 180 entradas. O segundo intervalo supera o primeiro em 30. Uma mesma pessoa pode entrar mais de uma vez, por isso o total de pessoas distintas não pode ser recuperado dessas contagens.'],
 'D09.M03.T02':['Crescimento por um fator constante','fichas',100,
   [['Rodada 0',3],['Rodada 1',9],['Rodada 2',27],['Rodada 3',81]],
   'Os acréscimos 6, 18 e 54 variam. Já as razões 9/3, 27/9 e 81/27 são iguais a 3. Sob a regra de triplicar a cada rodada, a quantidade após n rodadas é 3 × 3ⁿ. Quatro observações sozinhas não garantem que a regra continuará.'],
 'D09.M09.T02':['Retângulos com 20 m de perímetro','m²',25,
   [['Base 2 m e altura 8 m',16],['Base 4 m e altura 6 m',24],['Base 5 m e altura 5 m',25],['Base 7 m e altura 3 m',21]],
   'As medidas somam 10 m em cada par. Com base x e altura 10 − x, a área é 25 − (x − 5)². Como o quadrado é não negativo, 25 m² é o máximo entre todas as bases positivas menores que 10 m. Essa expressão prova o que o gráfico sugere.'],
 'D12.M01.T02':['Preço nominal e poder de compra','R$',150,
   [['Preço no ano inicial',100],['Preço atual nominal',132],['Atual em moeda do ano inicial',120]],
   'O índice geral passou de 100 para 110. Divida 132 por 1,10 para retirar a inflação do período. O preço real cresceu 20%, enquanto a variação nominal foi de 32%. Os 10% de inflação incidem sobre uma base que também varia.'],
 'D12.M03.T02':['Dois cupons no mesmo pedido','R$',200,
   [['Antes dos cupons',200],['Após o primeiro cupom de 10%',180],['Após mais 15%',153]],
   'O segundo abatimento vale R$ 27,00 sobre R$ 180,00. A queda total de R$ 47,00 representa 23,5% do preço inicial. A soma direta das taxas daria 25% e eliminaria indevidamente outros R$ 3,00.'],
 'D12.M04.T01':['Juros de três prestações com amortização constante','R$',60,
   [['Primeira',60],['Segunda',40],['Terceira',20]],
   'A dívida inicial de R$ 3.000,00 cai R$ 1.000,00 por prestação. A taxa hipotética de 2% por período incide sobre o saldo anterior. Some a amortização aos juros para obter os pagamentos de R$ 1.060,00, R$ 1.040,00 e R$ 1.020,00.'],
 'D13.M03.T01':['De onde vêm as fichas incompletas?','fichas',10,
   [['Posto A · 2% de 400',8],['Posto B · 5% de 100',5]],
   'Dos 500 protocolos, 13 estão incompletos. Se o sorteio for uniforme entre esses 13, a chance de origem A é 8/13, aproximadamente 61,54%. A maior taxa interna de B não compensa o maior volume de A.'],
 'D14.M01.T02':['Frequência acumulada de prazos','pedidos',50,
   [['Até 1 dia',12],['Até 2 dias',32],['Até 3 dias',45],['Até 4 dias',50]],
   'Os 32 pedidos de até dois dias já incluem os 12 do primeiro grupo. Entre mais de dois e até três dias há 45 − 32 = 13 pedidos. As frequências simples são 12, 20, 13 e 5. Sua soma recupera o último acumulado.'],
 'D14.M02.T03':['Escala comum para comparar duas taxas','%',100,
   [['Unidade A',94],['Unidade B',96]],
   'Se o eixo começasse em 92, os comprimentos aparentes seriam 2 e 4, sugerindo o dobro. O ganho real é de 2 pontos percentuais. Relativamente a 94, o aumento é 2 ÷ 94 × 100, aproximadamente 2,13%.'],
 'D14.M03.T01':['Um atendimento longo muda a média','minutos',40,
   [['Senha 1',4],['Senha 2',5],['Senha 3',5],['Senha 4',6],['Senha 5',40]],
   'A soma de 60 minutos dividida por cinco dá média de 12. A observação central na lista ordenada é 5. Substituir apenas o maior tempo por 10 levaria a média a 6 e conservaria a mediana.'],
 'D16.M03.T01':['O efeito de ignorar os registros sem resposta','%',100,
   [['Avaliação positiva entre 80 respostas',75],['Avaliação positiva comprovada entre 100 convites',60]],
   'Houve 60 avaliações positivas e 20 ausências. As duas proporções são corretas para perguntas diferentes. Se todos os que não responderam fossem favoráveis, seriam 80 em 100. A taxa para o conjunto inteiro permanece entre 60% e 80%.'],
 'D16.M04.T02':['A variação no período pode esconder uma queda','protocolos',160,
   [['Janeiro',100],['Fevereiro',150],['Março',90],['Abril',120]],
   'De janeiro a abril a alta é de 20%. Entre fevereiro e março houve uma redução de 60 protocolos, ou 40% de 150. A afirmação de crescimento contínuo é incompatível com a série.'],
 'D18.M02.T01':['Posição em uma trajetória reta','m',30,
   [['Instante 0 s',5],['Instante 4 s',25],['Instante 7 s',10]],
   'Suponha movimento sem inversão de sentido dentro de cada intervalo. A distância percorrida é 20 + 15 = 35 m. O deslocamento é 10 − 5 = 5 m no sentido positivo. As barras representam posições medidas a partir da origem.'],
 'D49.M06.T01':['Entregas dentro do prazo','%',100,
   [['Fornecedor A · 18 de 20',90],['Fornecedor B · 72 de 80',90],['Fornecedor C · 76 de 80',95]],
   'A e B têm o mesmo desempenho relativo apesar da diferença de volume. Das 180 entregas, 166 ocorreram no prazo. A taxa conjunta, 166 ÷ 180, fica próxima de 92,22%. Fazer a média simples das três taxas daria peso excessivo a A.'],
 'D54.M01.T01':['De onde vêm os recursos patrimoniais','milhares de reais',150,
   [['Ativo',150],['Passivo exigível',90],['Patrimônio líquido',60]],
   'O ativo corresponde a 90 + 60 mil reais. Uma compra a prazo de 20 mil reais em mercadorias aumenta o ativo e o passivo em igual valor. Se nada mais mudar, a diferença entre ambos permanece em 60 mil reais.']
}
export function panels094(id,esc,prefs){
 if(!Object.hasOwn(series094,id))return ''
 const [title,unit,limit,rows,why]=series094[id]
 const fmt=n=>n.toLocaleString('pt-BR',{minimumFractionDigits:unit==='R$'?2:0})
 const val=n=>unit==='R$'?'R$ '+fmt(n):fmt(n)+(unit==='%'?'':' ')+unit
 const silent=prefs.tables093||prefs.noVisual093
 return `<figure class="bars094"><figcaption>${esc(title)}</figcaption>
   <small>Dados hipotéticos · escala de zero a ${esc(val(limit))}</small>
   ${silent?'':`<div class="plot094" aria-hidden="true">${rows.map(([label,n])=>`<div class="row094"><b>${esc(label)}</b><span>${esc(val(n))}</span>
   <div><i style="width:${100*n/limit}%"></i></div></div>`).join('')}</div>`}
   <details ${silent||prefs.describe093?'open':''}><summary>Valores em tabela</summary>
     <table><caption>${esc(title)} · ${esc(unit)}</caption>
      <thead><tr><th scope="col">Caso</th><th scope="col">Valor</th></tr></thead>
      <tbody>${rows.map(([label,n])=>`<tr><th scope="row">${esc(label)}</th><td>${esc(val(n))}</td></tr>`).join('')}</tbody>
     </table></details>
   <p>${esc(why)}</p></figure>`
}
