// Segunda leitura de dois anexos. O recorte mais granular é de consulta.
// Não altera nenhuma seleção, caderno, peso ou denominador salvo.
const math=[
 ['Numeração em base dez','D08.M01.T01','O valor de uma posição permite comparar e arredondar inteiros. Faltam exercícios adicionais de escrita por extenso.'],
 ['Classificação de números','D08.M04.T01 D08.M05.T01','A leitura de decimais e raízes ajuda a distinguir representações. A construção dos conjuntos e as inclusões pedem mais teoria.'],
 ['Operações em números reais','D08.M02.T01 D08.M04.T01 D08.M05.T01','Aplique a ordem das operações com frações e potências. Verifique restrições de raízes e divisões em cada expressão.'],
 ['Proporção e regra de três','D08.M07.T01','Escolha entre razão constante e produto constante. O capítulo trabalha modelos diretos e inversos.'],
 ['Taxas percentuais','D08.M07.T01 D08.M06.T03','Identifique a base antes de converter a taxa. Preço, troco e mudanças sucessivas permitem conferir a unidade.'],
 ['Expressões e equações','D09.M01.T01 D09.M02.T01','A fatoração e as condições do domínio ajudam na resolução. O cadastro não atesta todos os tipos de equação quadrática.'],
 ['Equações lineares simultâneas','D09.M08.T01','A redução de um sistema permite discutir número de soluções. A abordagem por matrizes vai além da exigência básica.'],
 ['Medidas e conversão','D08.M06.T01 D08.M06.T02 D08.M08.T01','Diferencie comprimento, superfície e volume. A leitura de horas requer conversões próprias, sem fator decimal fixo.'],
 ['Informação em gráficos e tabelas','D08.M08.T02 D14.M02.T03','A leitura pede escala, comparação e total. O exemplo de eixo truncado aprofunda um cuidado possível.'],
 ['Figuras e relações geométricas','D08.M08.T01 D09.M05.T01 D09.M07.T01','A mesma figura permite discutir perímetro e área. Rever ângulos, sólidos e casos de Pitágoras antes de considerar o item coberto.']
]
const reasoning=[
 ['Lógica proposicional e predicados','D10.M02.T03 D10.M02.T04 D10.M03.T01 D10.M04.T01','As linhas da tabela-verdade permitem testar equivalência. A parte de predicados e quantificação exige leitura própria.'],
 ['Operações com conjuntos','D10.M01.T01','A contagem em regiões evita duplicações. A representação de três conjuntos requer atenção às interseções.'],
 ['Aritmética, percentuais e juros','D08.M02.T01 D08.M04.T01 D08.M07.T01 D12.M01.T01','O modelo da base variável ajuda a reconhecer a capitalização. O documento não especifica aqui uma única convenção financeira.'],
 ['Proporcionalidade entre grandezas','D08.M07.T01','Distinguir a preservação da razão ou do produto permite testar a escolha da regra no contexto.'],
 ['Medidas e tempo','D08.M06.T01 D08.M06.T02','O expoente da dimensão altera o fator de mudança da unidade. Há recorte de tempo e de calendário.'],
 ['Restrições entre pessoas e posições','D10.M05.T01','Eliminar arranjos incompatíveis ajuda a distinguir consequência necessária de possibilidade.'],
 ['Relações espaciais e temporais','D10.M05.T02 D11.M02.T01','Deslocamento e duração são parte do item. Outros tipos de sequência e discriminação visual requerem ampliação.'],
 ['Leitura de informação quantitativa','D08.M08.T02 D16.M01.T01 D16.M03.T01','Escolher unidade, legenda e denominador antes de agregar números. As séries do capítulo são hipotéticas.'],
 ['Problemas com números, geometria e matrizes','D08.M02.T02 D09.M08.T01 D08.M08.T01','Distribuição, restrições e forma geométrica exigem métodos diferentes. Não há evidência de equivalência com todas as questões da edição.'],
 ['Contagem e probabilidade','D13.M01.T01 D13.M02.T01','Uma mudança no espaço amostral altera a contagem de casos. Verifique se as escolhas têm ou não ordem.'],
 ['Geometria no plano','D08.M08.T01 D09.M05.T01','Relacionar lado, contorno e área é parte do programa. Revisar classificação e ângulos dos polígonos.'],
 ['Coordenadas e distâncias','D09.M06.T02','A distância entre dois pontos usa as diferenças horizontais e verticais. A parte de cônicas vai além deste recorte.'],
 ['Resolução de problemas lógicos','D10.M05.T01 D10.M02.T03','Uma inferência sob restrições pode ser conferida por casos. A formulação ampla do documento não permite limitar a cobrança a esse método.']
]
function annex(doc,list,page){
 return list.map(([title,topics,note],i)=>({
   id:doc+'.A94.'+(i+1),documentId:doc+'.D1',locator:page+' · item '+(i+1),title,topics:topics.split(' '),note,
   status:'partial',checked:'2026-12-30'
 }))
}
export const maps094={
 FLORES24:annex('FLORES24',math,'Anexo IV · fundamental completo · Matemática · p. 50'),
 IBGE25:annex('IBGE25',reasoning,'Anexo II · Raciocínio lógico matemático · p. 62')
}
