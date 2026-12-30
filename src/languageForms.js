// Reservas exclusivas de passagem. O treino continua usando os geradores clássicos.
// Cada matriz usa um prefixo estável de cada faixa. O material de A e B é disjunto.
const capacity=[8,8,10,6,4,4,2]
const whyLevel=[
 'Recuperar uma unidade ou um dado expresso no texto.',
 'Aplicar uma convenção ou comparar duas informações.',
 'Distinguir propriedades próximas e conferir mais de um dado.',
 'Conferir uma sequência de decisões sem trocar a ordem solicitada.',
 'Reconciliar condições, exceções ou análises concorrentes.',
 'Reavaliar um conjunto de evidências após uma mudança de perspectiva ou de critério.',
 'Integrar decisões de revisão sob restrições simultâneas e preservar o sentido.'
]
const titles={
 'D01.M01':['Do alfabeto ao arquivo','Uma letra e um som','As divisões de um texto','Leia a legenda do dicionário'],
 'D01.M02':['O núcleo de uma sílaba','A sílaba que recebe destaque','Os encontros vocálicos','Consoantes e pronúncia'],
 'D01.M03':['A grafia e o sentido','Iniciais, hífen e grafias históricas','Quatro formas para o motivo','Tempo, lugar e condição'],
 'D02.M01':['Localizar a informação literal','Cartazes, formulários e calendários','Receitas, bilhetes e condições','Ler um mapa e acompanhar os quadros'],
 'D02.M02':['Tema e ideia principal','Uma tese precisa de fundamento','Quem escreve, para quem e onde','Cinco maneiras de organizar uma mensagem','O que uma manchete pode afirmar']
}
export const languageModules=Object.freeze(Object.keys(titles))
const words=s=>s.trim().split(/\s+/)
const lines=s=>s.trim().split('\n')
const list=xs=>xs.join(', ')
const quote=s=>'“'+s+'”'
const other=(base,value)=>base.filter(x=>String(x)!==String(value))
const fold=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()
const identity=s=>fold(s).replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')
const digits=n=>String(n).padStart(2,'0')
// Para perguntas de uma decisão, o erro mostra a diferença entre a opção e a evidência.
function one(prompt,key,choices,explanation,reason){
 const options=[String(key),...other(choices,key).slice(0,4).map(String)]
 return {prompt,options,explanation,errors:options.map((v,i)=>i===0?'':reason(v))}
}
function count(prompt,value,unit,why){
 const offsets=[1,-1,-2,2,3,4].map(x=>value+x).filter(x=>x>=0)
 return one(prompt,value,offsets,why,v=>'Você contou '+Math.abs(v-value)+(v<value?' a menos':' a mais')+'. Confira '+unit+'. '+why)
}
// A chave combina decisões verificáveis. Cada distrator altera campos específicos
// e a explicação cita somente os campos que precisam ser corrigidos.
function fields(prompt,parts){
 const n=parts.length
 const masks=n===2?[[1,0],[0,1],[1,1],[2,0]]:
   n===3?[[1,1,0],[1,0,1],[0,1,1],[0,0,1]]:
   n===4?[[1,0,0,1],[0,1,1,0],[1,1,0,0],[0,0,1,1]]:
   [[1,0,0,1,1],[0,1,1,0,0],[0,1,0,1,1],[1,0,1,0,0]]
 const show=mask=>parts.map(([right,wrong,,alt],i)=>mask[i]===2?alt:mask[i]?wrong:right).join(' / ')
 const options=[show([]),...masks.map(show)]
 const correct=([right,,why],i)=>'Campo '+(i+1)+' — '+right+'. '+why
 const errors=['',...masks.map(m=>parts.map((p,i)=>m[i]?correct(p,i):'').filter(Boolean).join('\n'))]
 return {prompt,options,errors,explanation:parts.map(correct).join('\n')}
}
const vowelCount=term=>[...fold(term)].filter(ch=>'aeiou'.includes(ch)).length
const alphabetSets=[
 lines(`linho sopro beco gruta ave
fungo fone fada feira fita
orla ouro olho ombro ontem
dente dedo demora dever desejo
globo gelo gema grupo guia
jarro janela jogo jardim jazida
mina minhoca minuto mimo milho
purê pula pulso pudim pufe
teatro teia telha tecido telão
colar cobra colher colina colo
nave navio naval navalha navegador`),
 lines(`drama ilha ameixa lenda trilha
ninho névoa nabo nuvem nota
eco erva eixo etapa eterno
boato bode botão boca boina
rumo roda reta rima raiz
harpa horta hotel história herói
cabine caderno cabide cabelo cabra
valsa vara vapor vagem vale
moeda molha moenda morro moinho
linha ligar limão linda livro
flor florir floresta floreio floral`)
]
function alphabet(b,j){
 const group=words(alphabetSets[b][j])
 const sorted=xs=>xs.slice().sort((a,b)=>fold(a)<fold(b)?-1:1)
 const show=list(group)
 const rule='Para ordenar, ignore acentos e diferenças entre maiúsculas e minúsculas. Se uma palavra for o começo de outra, a mais curta vem antes.'
 let ordered=sorted(group)
 const instruction=['Que palavra inicia o índice?','Qual palavra vem por último?','Qual aparece logo depois de '+quote(ordered[1])+'?',
   'Que termo fica entre '+quote(ordered[1])+' e '+quote(ordered[3])+'?',
   'Em ordem decrescente, qual ocupa a segunda posição?',
   'Arquive primeiro as palavras que têm mais letras. Resolva empates pela ordem alfabética. Qual abre a lista?',
   'Ignore a primeira e a última palavra da ordem alfabética. Qual das três restantes ocupa o centro?',
   'Separe os termos em dois grupos. Liste primeiro os de comprimento par, depois os de comprimento ímpar. Ordene alfabeticamente dentro de cada grupo. Qual fica em terceiro?',
   'Distribua os termos em dois grupos. Ponha primeiro os que terminam em vogal, depois os demais. Em cada grupo, use a ordem alfabética inversa. Qual fica em segundo?',
   'Priorize o maior número de vogais escritas. Em empate, use a palavra mais curta. Se o empate persistir, siga o alfabeto. Qual fica em segundo?',
   'Comece com a ordem alfabética. Passe o primeiro termo para o fim. Em seguida, inverta a lista toda e retire o termo da posição central. Qual fica em terceiro na lista final?'][j]
 if(j===4)ordered.reverse()
 if(j===5)ordered.sort((a,b)=>b.length-a.length)
 if(j===6)ordered=ordered.slice(1,-1)
 if(j===7)ordered.sort((a,b)=>a.length%2-b.length%2)
 if(j===8)ordered.reverse().sort((a,b)=>vowelCount(b.slice(-1))-vowelCount(a.slice(-1)))
 if(j===9)ordered.sort((a,b)=>vowelCount(b)-vowelCount(a)||a.length-b.length)
 let step=''
 if(j===10){
   step='Ordem inicial — '+list(ordered)+'. '
   ordered.push(ordered.shift())
   ordered.reverse()
   step+='Após deslocar e inverter — '+list(ordered)+'. Retire '+ordered.splice(2,1)[0]+'. '
 }
 const target=[0,4,2,2,1,0,1,2,1,1,2][j]
 const details=x=>j===9?x+' ('+vowelCount(x)+' vogais e '+x.length+' letras)':[5,7].includes(j)?x+' ('+x.length+' letras)':x
 const why=step+'Sequência pedida — '+list(ordered.map(details))+'. Na posição '+(target+1)+' aparece '+quote(ordered[target])+'.'
 return one('Organize estas entradas — '+show+'. '+rule+'\n'+instruction,ordered[target],group,why,x=>
   (ordered.includes(x)?quote(x)+' fica na posição '+(ordered.indexOf(x)+1)+'. ':quote(x)+' foi excluída da lista. ')+why)
}
// Uma análise escolar explícita evita depender de pronúncias regionais.
const soundData=[
 lines(`telha lh
cabana -
gorro rr
chave ch
bicho ch
ninho nh
pressa ss
hino h
passarinho ss,nh
galhinho lh,nh
churrasco ch,rr`),
 lines(`malha lh
tomada -
jarra rr
chuva ch
racha ch
banho nh
massa ss
hora h
carrinho rr,nh
palhinha lh,nh
cachorrada ch,rr`)
]
function sounds(b,j){
 const [word,pattern]=words(soundData[b][j])
 const pairs=pattern==='-'?[]:pattern.split(',')
 const countSounds=word.length-pairs.length
 const evidence=pairs.length===0?'Cada letra representa um fonema.':
   pattern==='h'?'O h inicial não representa fonema.':pairs.map(x=>quote(x)+' reúne duas letras para representar um fonema.').join(' ')
 const why=quote(word)+' tem '+word.length+' letras. '+evidence+' O total de fonemas é '+countSounds+'.'
 if(j<2)return count('Na escrita de '+quote(word)+', quantas letras há?',word.length,'cada letra escrita',why)
 const convention='Use a análise escolar, sem inserir ou apagar vogais por variação de fala.'
 if(j===2)return one('Em '+quote(word)+', quais duas letras vizinhas representam um único fonema?',pattern,Array.from({length:word.length-1},(_,i)=>word.slice(i,i+2)).concat(['ss','ll']),why,x=>word.includes(x)?quote(x)+' não é dígrafo aqui. '+why:quote(x)+' não aparece na palavra. '+why)
 if(j===3)return count('Quantos fonemas há em '+quote(word)+'? '+convention,countSounds,'os dígrafos',why)
 const letters=[word.length,word.length-1,'Conte todas as letras, inclusive as dos dígrafos.',word.length+1]
 const phones=[countSounds,countSounds+1,evidence,countSounds+2]
 const delta=[pairs.length,pairs.length+1,'Subtraia os fonemas das letras. '+why,pairs.length+2]
 const pairCount=[pattern==='h'?0:pairs.length,pattern==='h'?1:pairs.length+1,'Conte os dígrafos. '+evidence]
 const vowel=[vowelCount(word),vowelCount(word)+1,'As vogais escritas são '+list([...word].filter(x=>vowelCount(x)))+'.']
 if(j<6)return fields('Em '+quote(word)+', registre nesta ordem a quantidade de '+(j===4?'letras e a de fonemas.':'fonemas e a de letras.')+' '+convention,j===4?[letters,phones]:[phones,letters])
 const data=j===6?[['Letras',letters],['Dígrafos',pairCount],['Fonemas',phones]]:
   j===7?[['Vogais escritas',vowel],['Fonemas',phones],['Diferença entre letras e fonemas',delta]]:
   j===8?[['Dígrafos',pairCount],['Vogais escritas',vowel],['Letras',letters],['Fonemas',phones]]:
   j===9?[['Fonemas',phones],['Diferença entre letras e fonemas',delta],['Dígrafos',pairCount],['Vogais escritas',vowel]]:
   [['Letras',letters],['Vogais escritas',vowel],['Dígrafos',pairCount],['Fonemas',phones],['Consoantes escritas',[word.length-vowelCount(word),word.length-vowelCount(word)-1,'Subtraia as vogais do total de letras.']]]
 return fields('Revise a ficha de '+quote(word)+'. '+convention+'\n'+data.map(([name],i)=>(i+1)+'. '+name).join('\n'),data.map(x=>x[1]))
}

const passageData=[
 lines(`Sinos tocam cedo.
O trem chegou. Todos desceram.
Venha hoje, Marta. Leve flores!
O portão abriu? Não o vi.
O coro ensaia.//A luz acende. O recital começa!
Marcos, leia o bilhete.//Quem o escreveu?//Foi Lúcia.
A dra. Neide telefonou. Deixou um recado.//Você pode voltar?
A vovó saiu.//O sr. André chegou! Onde estão as chaves?
O prof. Luiz pediu silêncio.//Todos pararam.//Quem falou? Foi Joana!
Abre hoje?//A loja da av. Central fechou. O sr. Otávio avisou.//Voltamos amanhã!`),
 lines(`A praça ganhou bancos.
Partiram juntas! Quem ficou?
Pinte a tela, Eva! Use azul.
Chove agora? Já saiu o sol!
A turma dança!//Quem toca? Rui toca.
Quero café, por favor.//Há pão?//O forno quebrou!
O dr. Caetano sorriu. O exame acabou.//Tudo correu bem!
É tarde!//A sra. Rosa leu o aviso. Você já leu?
A profa. Marina abriu o debate.//Houve acordo?//Todos votaram. Deu empate!
Quem veio?//O eng. Ruy chegou cedo. A dra. Anita chegou depois.//Faltou alguém?`)
]
function segments(b,j){
 const text=passageData[b][j].replaceAll('//','\n\n')
 const paragraphs=text.split('\n\n')
 const abbr=/\b(?:dra|dr|prof|profa|av|eng|sr|sra)\./gi
 const abbreviations=text.match(abbr)||[]
 const sentences=text.replace(abbr,'abreviatura').match(/[.?!]/g)
 const wordList=words(text)
 const whyWords='Cada bloco separado por espaço ou mudança de linha vale uma palavra. '+list(wordList.map(w=>w.replace(/[.?!,]/g,'')))+'.'
 const whyP='Os parágrafos começam por '+list(paragraphs.map(p=>quote(words(p)[0])))+'.'
 const whyS='Marcas finais, em ordem — '+sentences.join(' ') + (abbreviations.length?' Os pontos de '+list(abbreviations)+' pertencem às abreviaturas.':'')
 const base='Leia o trecho a seguir.\n\n'+text+'\n\n'
 if(j===0)return count(base+'Quantas palavras há?',wordList.length,'os espaços',whyWords)
 if(j===1)return count(base+'Quantas frases terminam em ponto final, interrogação ou exclamação?',sentences.length,'as marcas finais',whyS)
 if(j===2)return one(base+'Que palavra aparece logo antes da vírgula?',wordList.find(w=>w.endsWith(',')).slice(0,-1),[...new Set([...wordList.map(w=>w.replace(/[.?!,]/g,'')),'Ao','Com'])],whyWords+' A vírgula fica imediatamente após a palavra desejada.',v=>'A vírgula não vem logo depois de '+quote(v)+'. Localize o sinal dentro da primeira frase.')
 if(j===3)return count(base+'Quantas palavras há na segunda frase?',words(text.split('?')[1]).length,'somente o trecho após a interrogação','Separe no sinal de interrogação. A segunda frase é '+quote(text.split('?')[1].trim())+'.')
 const p=[paragraphs.length,paragraphs.length-1,whyP,paragraphs.length+1]
 const s=[sentences.length,sentences.length+(abbreviations.length||1),whyS,sentences.length-1]
 const w=[wordList.length,wordList.length-1,whyWords]
 const a=[abbreviations.length,abbreviations.length+1,'As abreviaturas são '+list(abbreviations)+'.']
 const q=[sentences.filter(t=>t==='?').length,0,'Cada interrogação fecha uma pergunta.']
 const data=j===4?[['Parágrafos',p],['Frases',s]]:j===5?[['Frases',s],['Parágrafos',p]]:
   j===6?[['Palavras',w],['Frases',s],['Parágrafos',p]]:
   j===7?[['Perguntas',q],['Frases',s],['Palavras',w]]:
   j===8?[['Parágrafos',p],['Palavras',w],['Abreviaturas',a],['Frases',s]]:
   [['Abreviaturas',a],['Frases',s],['Perguntas',q],['Parágrafos',p],['Palavras',w]]
 return fields(base+'A linha em branco separa parágrafos. Conte cada abreviatura como uma palavra e desconsidere a pontuação na contagem de palavras. Informe, nessa ordem, os totais de '+list(data.map(x=>x[0].toLowerCase()))+'.',data.map(x=>x[1]))
}
const entryData=[
 lines(`broto|s.m.|parte nova da planta|vi um broto
frágil|adj.|que pode se partir|usei vidro frágil
regavam|regar|molhar plantas|as crianças regavam a horta
fatiamos|fatiar|cortar em fatias|fatiamos o pão
mudas|muda|planta jovem|trouxe duas mudas|s.f.|calada
batia|bater|produzir pulsações|o coração batia depressa|v.|golpear uma porta
limpo|limpar|tirar sujeira|eu limpo o vidro|v.|sem sujeira
altas|alto|de volume intenso|ouvi vozes altas|adj.|de grande estatura
ondas|onda|movimento da água|as ondas cobriram o cais|s.f.|moda passageira
andares|andar|pavimento|o imóvel tem dois andares|s.m.|caminhar`),
 lines(`rede|s.f.|tecido de malhas|costurei a rede
rapidamente|adv.|com rapidez|cheguei rapidamente
desenharam|desenhar|fazer traços|eles desenharam o rosto
colem|colar|unir com adesivo|colem as figuras
mangas|manga|parte da camisa|dobrei as mangas|s.f.|fruta
pousaram|pousar|aterrissar|os aviões pousaram suavemente|v.|passar a noite
canto|cantar|entoar música|eu canto no coral|v.|quina de uma sala
leves|leve|de pouco peso|as malas são leves|adj.|de pouca gravidade
bancos|banco|assento|sentamos nos bancos da praça|s.m.|instituição financeira
feiras|feira|mercado periódico|nas feiras compramos verduras|s.f.|exposição industrial`)
]
const classes={'s.m.':'substantivo masculino','s.f.':'substantivo feminino','v.':'verbo','adj.':'adjetivo','adv.':'advérbio'}
function dictionary(b,j){
 const [word,base,meaning,context,tag,otherMeaning]=entryData[b][j].split('|')
 const rule='Neste índice, verbos entram no infinitivo, nomes e adjetivos no singular e, quando há as duas formas, no masculino.'
 if(j<2){
   const answer=classes[base]
   return one('Verbete — '+word+' ('+base+') '+meaning+'.\nQual é a classe indicada pela abreviatura?',answer,Object.values(classes),quote(base)+' indica '+answer+'. Veja o uso em '+quote(context)+'.',x=>'A marca de '+x+' seria '+Object.keys(classes).find(k=>classes[k]===x)+'. Compare com '+base)
 }
 if(j<4){
   const decoys=[
    ['regavam','regado','rega','regando'],['fatiamos','fatia','fatiado','fatiando'],
    ['desenharam','desenho','desenhado','desenhando'],['colem','cola','colagem','colando']
   ][b*2+j-2]
   return one(quote(context)+'. '+rule+'\nEm que entrada consultar '+quote(word)+'?',base,decoys,'A forma '+quote(word)+' expressa a ação de '+meaning+'. Seu infinitivo é '+quote(base)+'.',x=>quote(x)+' não é o infinitivo pedido. Reponha a terminação do verbo na forma de consulta.')
 }
 const wrongClass=tag==='v.'?'s.m.':'v.'
 const pos=[classes[tag],classes[wrongClass],quote(word)+' funciona como '+classes[tag]+' em '+quote(context)+'.',tag==='adj.'?'advérbio':'adjetivo']
 const entry=[base,word,'Na consulta, normalize '+quote(word)+' para '+quote(base)+'.']
 const sense=[meaning,otherMeaning,'A expressão '+quote(context)+' seleciona o sentido de '+meaning+'.']
 const n=[word,base,'A palavra efetivamente usada é '+quote(word)+'.']
 const fieldsList=j===4?[['classe',pos],['sentido',sense]]:j===5?[['classe',pos],['entrada',entry]]:
  j===6?[['entrada',entry],['classe',pos],['sentido',sense]]:j===7?[['sentido',sense],['entrada',entry],['classe',pos]]:
  j===8?[['forma usada',n],['entrada',entry],['sentido',sense],['classe',pos]]:[['sentido',sense],['classe',pos],['forma usada',n],['entrada',entry]]
 return fields('Analise '+quote(word)+' em '+quote(context)+'. '+rule+'\nPreencha a ficha na ordem solicitada — '+list(fieldsList.map(x=>x[0]))+'.',fieldsList.map(x=>x[1]))
}


// As maiúsculas marcam a sílaba tônica na base editorial. A prova exibe a
// palavra na grafia usual. Depois da entrega, a resolução restitui as divisões.
const phoneticData=[
 [
  words('BA-la ca-VA-lo te-SOU-ra cor-TI-na fe-cha-DU-ra TÚ-nel a-ven-TAL ca-LEN-das a-MO-ra a-ca-ra-JÉ PÊS-se-go'),
  words('ta-TU tam-BOR fa-ROL MÁ-qui-na be-BI-da me-LÃO ar-ma-ZÉM CÂ-me-ra va-RAL qui-LÔ-me-tro e-LÉ-tri-co'),
  words('PEI-xe:ei:D ba-ÚS:aú:H pa-ra-GUAI:uai:T pa-ÍS:aí:H sau-DA-de:au:D mi-Ú-do:iú:H u-ru-GUAI:uai:T fa-ÍS-ca:aí:H lei-TU-ra:ei:D en-xa-GUEI:uei:T'),
  words('cha-LEI-ra:ch:G PRA-to:pr:C BAR-ro:rr:G flo-RES-ta:fl:C pas-SA-gem:ss:G PLA-ca:pl:C ba-NHEI-ra:nh:G li-vra-RI-a:vr:C co-E-lho:lh:G tra-BA-lho:tr:C')
 ],[
  words('GE-lo me-NI-na ves-TI-do gra-VA-ta bo-le-TIM a-ba-JUR MÉ-ri-to la-gar-TI-xa cap-TU-ra sa-pa-TEI-ro me-lan-CI-a'),
  words('ci-PÓ VI-dro gor-DU-ra PÁ-gi-na ja-va-LI tra-ves-SEI-ro pa-le-TÓ ÂN-co-ra pas-SA-do a-tle-TIS-mo a-ca-de-MI-a'),
  words('CAU-sa:au:D sa-Í:aí:H QUAIS:uai:T ve-Í-cu-lo:eí:H COI-sa:oi:D mo-Í-nho:oí:H i-GUAIS:uai:T co-o-pe-RAR:oo:H ou-VI-do:ou:D sa-GUÕES:uõe:T'),
  words('FI-lho:lh:G BRA-ço:br:C cas-SI-no:ss:G pla-NE-ta:pl:C ar-ROZ:rr:G GRU-ta:gr:C SO-nho:nh:G PE-dra:dr:C mo-CHI-la:ch:G CRI-se:cr:C')
 ]
]
const groups={D:'ditongo',H:'hiato',T:'tritongo',G:'dígrafo',C:'encontro consonantal'}
const definitions={
 D:'Há uma vogal e uma semivogal na mesma sílaba.',
 H:'As duas vogais pertencem a sílabas diferentes.',
 T:'A vogal está entre duas semivogais na mesma sílaba.',
 G:'Duas letras representam um único fonema.',
 C:'As duas consoantes conservam sons distintos.'
}
const stressTypes=['oxítona','paroxítona','proparoxítona']
const sizeTypes=['monossílaba','dissílaba','trissílaba','polissílaba']
function phonetics(b,j,k){
 const [marked,sequence,type]=phoneticData[b][k][j].split(':')
 const syllables=marked.split('-')
 const parts=syllables.map(x=>x.toLowerCase())
 const index=syllables.findIndex(x=>x===x.toUpperCase())
 if(index<0||syllables.filter(x=>x===x.toUpperCase()).length!==1)throw Error('Tônica ausente ou repetida em '+marked)
 const plain=parts.join(''),n=parts.length
 const term=['uruguai','paraguai'].includes(plain)?plain[0].toUpperCase()+plain.slice(1):plain
 const stressN=n-index,tone=parts[index],stress=stressTypes[stressN-1]
 const size=sizeTypes[Math.min(n,4)-1]
 const why='Na divisão '+marked+', há '+n+(n===1?' sílaba.':' sílabas.')
 const whyStrong=why+' A sílaba '+quote(tone)+' ocupa a '+['última','penúltima','antepenúltima'][stressN-1]+' posição.'
 const whyGroup=type?quote(sequence)+' em '+marked+'. '+definitions[type]:''
 if(k>=2&&j<4)return one('Em '+quote(term)+', como se classifica o grupo '+quote(sequence)+' pela análise escolar?',groups[type],Object.values(groups),whyGroup,x=>definitions[Object.keys(groups).find(key=>groups[key]===x)]+' Compare essa condição com a divisão '+marked+'.')
 if(k===0&&j<4)return j<2?count('Quantas sílabas formam '+quote(term)+'?',n,'cada núcleo silábico',why):
   one('Na divisão silábica de '+quote(term)+', qual é a '+(j===2?'segunda':'última')+' sílaba?',parts[j===2?1:n-1],
     [...new Set([...parts,term.slice(0,2),term.slice(-2),'vi','ta','as','o'])],why,x=>quote(x)+' não ocupa a posição pedida. '+why)
 if(k===1&&j<4){
   return one('Qual sílaba recebe a maior intensidade em '+quote(j===0?marked:term)+'?',tone,
     [...new Set([...parts,term.slice(1,3),term.slice(-2),'cho','al','te','no'])],whyStrong,x=>parts.includes(x)?quote(x)+' é átona em '+marked+'.':quote(x)+' não é uma das sílabas de '+marked+'.')
 }
 const sizeCell=['Classe por extensão',[size,other(sizeTypes,size)[j%3],why,other(sizeTypes,size)[(j+1)%3]]]
 const nCell=['Total de sílabas',[n,n+(b?-1:1),why,n+(b?1:-1)]]
 const stressCell=['Classe por tonicidade',[stress,other(stressTypes,stress)[b],whyStrong,other(stressTypes,stress)[1-b]]]
 const tonic=['Sílaba forte',[tone,parts[(index+1)%n],whyStrong]]
 const category=['Tipo de grupo',[groups[type],groups[{D:'H',H:'D',T:'D',G:'C',C:'G'}[type]],whyGroup,k===2?'encontro consonantal':'hiato']]
 const head=['Primeira sílaba',[parts[0],parts[n-1],why]]
 const end=['Última sílaba',[parts[n-1],parts[0],why]]
 const group=k>=2?category:k===1?stressCell:sizeCell
 const extra=k>=2?stressCell:k===1?sizeCell:nCell
 const details=j===4?[group,tonic]:j===5?[group,extra]:j===6?[group,nCell,tonic]:
   j===7?[nCell,group,end]:j===8?[tonic,group,extra,head]:j===9?[end,group,tonic,extra]:[group,tonic,nCell,head,end]
 const context='Para '+quote(term)+(type?', com atenção ao grupo '+quote(sequence):'')+', qual ficha segue a análise silábica escolar?'
 return fields(context+'\n'+details.map(([name],i)=>(i+1)+'. '+name).join('\n'),details.map(r=>r[1]))
}

// Banco contextual. Cada registro indica frase, chave, duas leituras recusadas
// e a pista que autoriza a chave. As formas não compartilham frases.
const spelling=[
 lines(`O barco puxou a ___ da rede.|corda|korda|côrda|A forma usual é corda, com c e sem acento.
O aviso foi escrito a ___.|lápis|lapis|lápiz|Em lápis, a tonicidade está em lá e a palavra termina em s.
A costureira viu a ___ da calça.|bainha|baínha|bainia|A sequência nh representa um som. O i antes de nh não recebe acento aqui.
A oficina substituiu a ___ de metal.|engrenagem|engrenajem|engrenagen|O substantivo termina em agem, com g e m.
A ___ do artista fica à direita.|assinatura|acinatura|asinatura|A família de assinar conserva ss entre vogais.
Foi difícil ___ o motivo.|explicar|esplicar|explicarh|O início de explicar se conserva em explicação, com x.
A turma pediu ___ durante o ensaio.|silêncio|cilêncio|silênsio|Use o s inicial de silenciar e o c final do radical.
A biblioteca montou uma ___ de livros.|exposição|esposição|expozissão|Expor se escreve com x. O substantivo correspondente termina em ção.
O laboratório mede a ___ do metal.|dureza|duresa|duresza|O nome da qualidade vem de duro com o sufixo eza.
O atleta teve de ___ o treino.|adiar|adear|addiar|Mantenha o i de dia no verbo adiar.
Para acender a lanterna, ___ o botão.|pressione|precione|presione|A forma deriva de pressionar e mantém ss.`),
 lines(`A turma aguarda a ___ do bolo.|fatia|fátia|fassia|O nome dessa porção se escreve com t e sem acento gráfico.
Guardamos o leite na ___.|geladeira|jeladeira|geladera|Preserve o g de gelar e o ditongo de eira.
O técnico levou uma ___ para medir a sala.|trena|trenna|trêna|Trena se escreve com um único n e sem acento gráfico.
O passageiro pagou a ___ de ônibus.|passagem|pasagem|passajem|Passagem mantém ss e termina em agem.
A escada dava ___ ao sótão.|acesso|acessó|aceso|Acesso, que indica entrada, termina em sso. Aceso tem outro sentido.
O vigia ouviu um ___ atrás da porta.|ruído|ruido|ruídu|O i tônico está em hiato com o u. A palavra termina em o.
O marceneiro usou uma ___ de madeira.|caixa|caicha|caxa|A grafia conserva o ditongo ai seguido de x.
Precisamos ___ os materiais.|organizar|organisar|organiszar|O verbo termina em izar, com z.
A equipe cobrou a ___ dos dados.|análise|análize|analise|O artigo pede o substantivo análise, com s e acento em ná.
As duas candidatas chegaram à mesma ___.|conclusão|concluzão|conclussão|O substantivo correspondente a concluir termina em são.
A atleta recebeu um ___ do júri.|elogio|elojio|elógio|O nome da manifestação de apreço se escreve com g, sem acento.`)
]
const conventions=[
 lines(`Vou visitar ___, capital do Ceará.|Fortaleza|fortaleza|FORTaleZa|O nome próprio da cidade pede inicial maiúscula.
O contrato começa em ___.|outubro|Outubro|outúbro|O nome do mês no meio da frase é escrito com inicial minúscula.
A palestra acontece na ___.|quarta-feira|quarta feira|quarta-Feira|O dia da semana tem inicial minúscula e conserva o hífen.
O texto traz um ___.|contraexemplo|contra-exemplo|contra exemplo|O prefixo termina em a e o segundo elemento começa em e. As vogais diferentes se unem.
A empresa aprovou o ___.|anteprojeto|ante-projeto|ante projeto|Ante se une a projeto, iniciado por p.
O ___ participou da cerimônia.|vice-presidente|vicepresidente|vice presidente|O elemento vice pede hífen.
A antiga grafia de ___ perdeu o trema.|tranquilo|tranqüilo|trânquilo|No uso brasileiro atual, o u pronunciado de tranquilo dispensa trema.
A clínica abriu a sala de ___.|ultrassom|ultra-som|ultrasom|Depois da vogal de ultra, o s inicial de som se duplica.
O texto discute a ___ cultural.|inter-relação|interrelação|inter relação|Inter termina em r e relação começa em r. Separe com hífen.
O ___ chegou com atraso.|ex-aluno|exaluno|ex aluno|Ex com sentido de condição anterior pede hífen.
O conselho aprovou a ___ do grupo.|autorregulação|auto-regulação|autoregulação|Auto termina em vogal. O r de regulação se duplica na união.`),
 lines(`A sede fica em ___, capital do Paraná.|Curitiba|curitiba|CuriTiba|Escreva o nome próprio da cidade com inicial maiúscula.
A reunião será em ___.|agosto|Agosto|agôsto|A grafia corrente do mês é agosto, com minúscula.
O ___ será dia de descanso.|domingo|Domingo|Domîngo|O nome do dia da semana no meio da frase tem inicial minúscula.
O museu anunciou a ___ do salão.|reabertura|re-abertura|re abertura|A palavra reabertura se escreve sem hífen ou espaço.
O resultado segue no ___.|anexo|Anexo|anêxo|O nome comum, em uso genérico, pede inicial minúscula.
A diretora atua como ___.|coautora|co-autora|co autora|Co se une a autora sem hífen.
O atleta frequenta a pista com ___.|assiduidade|assidüidade|asiduidade|Use ss no início do radical e dispense o trema.
Há uma ___ na vitrine de roupas.|minissaia|minisaia|mini-saia|O prefixo mini termina em vogal e o s seguinte se duplica.
O debate envolveu uma medida ___.|anti-higiênica|antihigiênica|anti higiênica|A base começa por h. Separe anti por hífen.
O ___ prestou depoimento.|ex-prefeito|exprefeito|ex prefeito|Ex com valor de cargo anterior requer hífen.
A sessão recebeu uma equipe ___.|multidisciplinar|multi-disciplinar|multi disciplinar|Multi se une ao elemento iniciado por d.`)
]
const whyRules=[
 ['por que','porque','porquê','A pergunta admite “por qual motivo”.'],
 ['porque','por que','por quê','A oração apresenta uma causa e admite “pois”.'],
 ['por quê','porquê','por que','No fim da pergunta, o quê é tônico e fica separado.'],
 ['porquê','por quê','porque','O artigo apresenta o substantivo que equivale a motivo.'],
 ['por que','porque','por quê','A expressão relativa equivale a “pela qual” ou “pelo qual”.']
]
const motive=[
 lines(`0 Não sei ___ o rio secou.
1 A luz apagou ___ o cabo se rompeu.
2 Você retirou as flores ___?
3 Explique o ___ da mudança de tom.
4 A ponte ___ passamos fica longe.
0 Descubra ___ o coral se atrasou.
3 A ata omitiu o ___ da votação.
1 O público aplaudiu ___ gostou da peça.
4 Conheço o caminho ___ você voltou.
2 O jardim foi isolado ___?`),
 lines(`1 Levei água ___ faria uma caminhada.
0 Conte ___ o sino tocou.
3 Qual foi o ___ daquela pausa?
2 A encomenda atrasou ___?
0 Indique ___ as luzes piscaram.
4 Este é o túnel ___ chegaram os ciclistas.
2 O portão foi trocado ___?
3 O texto investiga o ___ do fenômeno.
1 Desliguei o rádio ___ a aula começou.
4 A trilha ___ os visitantes vieram foi fechada.`)
].map(group=>group.map(v=>[v.slice(2),...whyRules[v[0]]].join('|')))
const context=[
 lines(`O motor funcionou ___ após a chuva.|mal|mau|má|Modifique o verbo funcionou com o oposto de bem.
O forno estava em ___ estado.|mau|mal|má|Estado é masculino e pede o oposto de bom.
Partimos daqui ___ três horas.|a|há|à|Daqui a marca o tempo que falta.
O clube abriu as portas ___ duas semanas.|há|a|à|A abertura ocorreu no passado. Use o verbo haver.
Em que bairro fica a praça ___ a turma se reúne?|onde|aonde|há|Reunir-se em um lugar pede onde.
___ os ciclistas se dirigem?|Aonde|Onde|A onde é|Dirigir-se a um lugar pede a combinação aonde.
___ houver vagas, abriremos outra lista.|Se não|Senão|Senao|A condição equivale a caso não haja vagas.
Não queria doces, ___ frutas.|senão|se não|se não que|O sentido de oposição equivale a mas sim.
A encomenda chegou ___ embalada.|mal|mau|má|O modo como foi embalada se opõe a bem.
A ponte fica ___ dois quilômetros.|a|há|à|A distância espacial requer a preposição a.`),
 lines(`Foi um ___ presságio.|mau|mal|má|O adjetivo que modifica presságio é o contrário de bom.
O coral ensaiou ___.|mal|mau|má|A palavra modifica ensaiou e é o oposto de bem.
Este galpão existe ___ décadas.|há|a|à|O tempo decorrido pede o verbo haver.
O trem partirá daqui ___ um minuto.|a|há|à|Trata-se de intervalo futuro.
___ se encontra o laboratório?|Onde|Aonde|Há|Encontrar-se em um lugar pede onde.
A estação ___ a linha nos conduz é a última.|aonde|onde|há|A linha conduz alguém a um lugar.
Confirme a presença, ___ perderá a reserva.|senão|se não|senao|A consequência equivale a caso contrário.
___ chover, iremos remar.|Se não|Senão|Senao|A oração condicional admite caso não chova.
O teatro está ___ dez passos do coreto.|a|há|à|A distância é indicada pela preposição a.
O relógio marca ___ as horas.|mal|mau|má|O modo de marcar as horas é o oposto de bem.`)
]
const spellingBanks=[spelling,conventions,motive,context]
function orthography(b,j,k){
 const piece=(p,index)=>spellingBanks[p][b][index%spellingBanks[p][b].length].split('|')
 const main=piece(k,j)
 const [phrase,key,bad,alt,why]=main
 if(j<2&&k<2){
   const extra=({
     corda:['cordda','córda'],lápis:['lapiz','láppis'],Fortaleza:['Fortalesa','FortaLeza'],outubro:['otubro','outobro'],
     fatia:['fathia','fatiá'],geladeira:['geladêira','geladeíra'],Curitiba:['Curitíba','Curityba'],agosto:['agostu','agostô']
   })[key]
   return one('Complete a frase na grafia formal corrente, sem realce gráfico.\n'+phrase,key,[bad,alt,...extra],why,x=>quote(x)+' não serve nesta lacuna. '+why)
 }
 const entries=[main]
 const total=j<4?2:j<7?3:j<9?4:5
 for(let i=1;i<total;i++)entries.push(piece((k+i)%4,j+i+1))
 return fields('Preencha as lacunas, na ordem apresentada, usando a grafia formal corrente e sem realce gráfico.\n'+
   entries.map(([line],i)=>(i+1)+'. '+line).join('\n'),entries.map(([,right,wrong,alternative,reason])=>[right,wrong,reason,alternative]))
}

// Material funcional. Cada linha define um documento fictício da prova.
// Um lote de mesmo tema pode incluir vários objetos, mas cada documento é usado
// uma única vez na forma inteira, inclusive entre níveis.
const manifests=[
 lines(`óleos|canela cravo menta rosa cedro
pigmentos|ocre índigo amarelo prata cobre
ferramentas|martelo limadeira broca formão alicate
tecidos|linho cetim juta lona renda
sementes|milho trigo arroz aveia feijão
peças|mesa banco estante armário cadeira
brinquedos|bola pião boneca bilboquê carrinho
louças|prato pires bule xícara jarra
hortaliças|rúcula couve acelga alface chicória
documentos|ata manual ofício planta nota
instalações|torneira bacia ducha registro tubo`),
 lines(`figuras|triângulo círculo losango quadrado hexágono
folhagens|samambaia jiboia hera avenca costela
instrumentos|teclado gaita flauta violino tambor
livros|conto novela crônica poema fábula
biscoitos|mel cacau coco limão gengibre
especiarias|pimenta louro cominho noz cúrcuma
adornos|pulseira anel colar broche brinco
cuidados|sabonete pente escova xampu creme
laticínios|queijo leite coalhada nata iogurte
fontes|bateria pilha gerador tomada painel
coleções|moedas selos cartas mapas rótulos`)
]
function manifestsCase(b,j){
 const [label,raw]=manifests[b][j].split('|')
 const original=words(raw)
 const start=1+(3*j+b)%5
 const at=x=>(start+x)%5
 const cards=original.slice()
 let text='Despacho de '+label+'. Cada etiqueta identifica o conteúdo de uma caixa.\n'+cards.map((word,i)=>(i+1)+' — '+word).join('\n')
 if(j<4){
   const index=at(1)
   const query=j<2?'Que etiqueta identifica a caixa '+(index+1)+'?':'Em que caixa está a etiqueta '+quote(cards[index])+'?'
   const options=j<2?cards:cards.map((_,i)=>String(i+1))
   return one(text+'\n'+query,options[index],options,'A linha '+(index+1)+' associa a caixa a '+quote(cards[index])+'.',value=>{
     const pos=options.indexOf(value)
     return 'Confira a correspondência. A caixa '+(pos+1)+' traz '+quote(cards[pos])+'.'
   })
 }
 const log=[]
 function swap(a,c){
   log.push('Troque entre si os conteúdos das caixas '+(a+1)+' e '+(c+1)+'.')
   ;[cards[a],cards[c]]=[cards[c],cards[a]]
 }
 if(j>=6)swap(at(0),at(2))
 if(j>=8)swap(at(1),at(0))
 if(j>=9)swap(at(2),at(4))
 if(j>=10)swap(at(3),at(2))
 const order=[0,2,1,4,3].slice(0,j<6?2:j<8?3:j<10?4:5).map(at)
 const clues=order.map(p=>[cards[p],cards[(p+1)%5],'Antes do despacho, '+quote(cards[p])+' estava na caixa '+(original.indexOf(cards[p])+1)+'. A posição pedida após a conferência é a caixa '+(p+1)+'.',cards[(p+2)%5]])
 return fields(text+(log.length?'\nExecute as mudanças em sequência.\n'+log.join('\n'):'')+'\nQue conteúdos aparecem agora nas caixas '+list(order.map(x=>x+1))+', nessa ordem?',clues)
}
const agendas=[
 lines(`roda de poesia|Soneto
palestra de fotografia|Luz
leilão de quadros|Tela
campeonato de xadrez|Torre
ensaio de coral|Voz
reunião de bairro|Ponte
mostra de dança|Giro
concurso de bandas|Notas
mutirão de limpeza|Margem
expedição de trilha|Cume
festival de circo|Picadeiro`),
 lines(`audição de violão|Dedilhado
debate de cinema|Foco
treino de esgrima|Espada
fórum de sementes|Raízes
exposição de cerâmica|Argila
sessão de autógrafos|Escrita
passeio ciclístico|Pedal
jornada de arquitetura|Linhas
seminário de turismo|Rumos
congresso de desenho|Traços
ciclo de palestras|Cultura`)
]
function agenda(b,j){
 const [event,title]=agendas[b][j].split('|')
 const d=1+(2*j+b)%15
 const labels=['Divulgação','Inscrições','Sorteio','Encontro','Avaliação']
 const dates=[d,d+2,d+4,d+9,d+12]
 const today=i=>'dia '+dates[i]
 let text='Calendário de junho — '+event+' '+quote(title)+'.\n'+labels.map((x,i)=>x+' — '+today(i)).join('\n')
 if(j<4){
   const k=(j*2+b)%5
   return one(text+'\n'+(j<2?'Qual é a data de '+labels[k].toLowerCase()+'?':'Que etapa ocorre no '+today(k)+'?'),
   j<2?today(k):labels[k],j<2?dates.map((_,i)=>today(i)):labels,'Leia o par “'+labels[k]+' — '+today(k)+'”.',x=>{
    const idx=j<2?dates.map((_,i)=>today(i)).indexOf(x):labels.indexOf(x)
    return labels[idx]+' ocorre no '+today(idx)+'. Procure a linha indicada na pergunta.'
   })
 }
 const changes=[]
 if(j>=5)changes.push(3)
 if(j>=6)changes.push(1)
 if(j>=8)changes.push(2)
 if(j>=9)changes.push(4)
 if(j===10)changes.push(0)
 const current=dates.slice()
 if(changes.length){
   text+='\nObservações válidas para junho'
   for(const i of changes){
     const move=i%2===b?1:-1
     current[i]+=move
     text+='\n'+labels[i]+' — '+(move>0?'um dia depois':'um dia antes')+' da data impressa.'
   }
 }
 const order=[3,1,2,4,0].slice(0,j<6?2:j<8?3:j<10?4:5)
 return fields(text+'\nInforme as datas finais, na ordem '+list(order.map(i=>labels[i]))+'.',order.map(i=>['dia '+current[i],changes.includes(i)?today(i):today((i+1)%5),labels[i]+' tem data inicial no '+today(i)+'. '+(changes.includes(i)?'O aviso desloca a etapa para o dia '+current[i]+'.':'A data permanece.'),today((i+2)%5)]))
}
const sequences=[
 lines(`dobradura|medir dobrar vincar colar secar
plantio|cavar semear cobrir regar sinalizar
costura|medir cortar alinhar costurar arrematar
gravação|preparar ensaiar gravar editar exportar
geleia|lavar picar cozinhar esfriar envasar
pintura|limpar lixar pintar esperar conferir
arquivo|receber classificar numerar digitalizar guardar
chá|aquecer despejar tampar aguardar coar
palco|medir montar iluminar testar liberar
cartaz|esboçar escrever ilustrar revisar imprimir`),
 lines(`colagem|recortar ordenar colar prensar secar
sopa|lavar cortar cozinhar temperar servir
cartão|desenhar colorir assinar dobrar enviar
pipa|medir recortar amarrar colar testar
roldana|separar fixar encaixar prender testar
mudança|embalar etiquetar carregar transportar descarregar
livreto|escrever revisar diagramar imprimir encadernar
horta|limpar arar adubar dividir plantar
rua|isolar limpar pintar esperar liberar
recital|convidar ensaiar apresentar agradecer desmontar`)
]
function instructions(b,j){
 const [label,raw]=sequences[b][j].split('|')
 const all=words(raw)
 const cards=all.slice()
 let prompt='Roteiro de '+label+'.\n'+all.map((x,i)=>(i+1)+'. '+x).join('\n')
 if(j<4){
   const index=[0,4,1+b,3-b][j]
   return one(prompt+'\n'+['Qual é a primeira ação?','Qual é a última ação?','Qual ação vem logo após '+all[index-1]+'?','Que ação antecede imediatamente '+all[index+1]+'?'][j],all[index],all,
     'A etapa '+(index+1)+' pede '+all[index]+'.',x=>'A instrução '+quote(x)+' é a de número '+(all.indexOf(x)+1)+'. A pergunta pede outra posição.')
 }
 const pause=j>=7
 const extra=j>=6
 if(extra){
  prompt+='\nSe a ficha estiver marcada, inclua “registrar” logo após '+cards[1]+'. A ficha está '+(j===7?'sem marca.':'marcada.')
  if(j!==7)cards.splice(2,0,'registrar')
 }
 if(pause){
  prompt+='\nIgnore as ações até '+all[0]+', inclusive. Essa parte já foi feita.'
  cards.shift()
 }
 if(j>=9){
   prompt+='\nRepita '+all[2]+' imediatamente após sua primeira execução.'
   cards.splice(cards.indexOf(all[2]),0,all[2])
 }
 const n=j<6?2:j<8?3:4
 const order=[...cards.keys()].slice(cards.length-n)
 return fields(prompt+'\nQuais são as últimas '+n+' ações a executar, na ordem do roteiro?',order.map(i=>{
  const v=cards[i]
  const alternatives=other(all,v)
  return [v,alternatives[(b+i)%4],'Após conferir as condições, a ação '+(i+1)+' é '+v+'. A sequência restante é '+list(cards)+'.',alternatives[(b+i+1)%4]]
 }))
}
const routeNames=[
 lines(`cais farol porto ponte praça doca mercado hotel torre
ilha vila baía rua lago forte serra vale vila-nova
pátio capela copa teatro parque tenda quadra banca coreto
entrada hall palco saída bar sala loja jardim escada
café fonte trilha topo mirante arco mata gruta morro
linha rede poste muro banco fonte quadra pilar porta
cinema sala palco fileira caixa copa depósito bilheteria saguão
janela lousa mesa pátio portão pórtico quadra campo jardim
ateliê forno prensa bancada pátio tanque oficina expositor mural
hangar pista portão terminal loja praça balcão café cabine`),
 lines(`feira banca palco tenda ponte barraca praça lago torre
átrio teto sótão escada poço arco pátio sala portão
castelo bosque moinho lago palácio praça mercado vila fonte
clube ponte horta salão pista casa gruta observatório quadra
galpão silo celeiro curral pasto estrada riacho moinho ponte
doca balsa cais navio barco porto marina oficina praia
floresta praia serra vila cidade açude rio lago trilha
portaria hall cabine varanda piscina rampa canal praça farol
viveiro trilha fonte lago florário riacho estufa lojinha relógio
fonte placa mirante coreto monumento lago roda parque estação`)
]
function grid(b,j){
 const cells=words(routeNames[b][j])
 const moves=b?[[-1,'oeste'],[-3,'norte'],[1,'leste'],[1,'leste'],[3,'sul'],[3,'sul'],[-1,'oeste']]:
 [[1,'leste'],[3,'sul'],[-1,'oeste'],[-1,'oeste'],[-3,'norte'],[-3,'norte'],[1,'leste']]
 let text='Mapa em três linhas. O norte fica acima e o leste à direita.\n'+[0,1,2].map(i=>'Linha '+(i+1)+' — '+list(cells.slice(i*3,i*3+3))).join('\n')
 if(j<2){
  const pos=b?j===0?0:8:j===0?1:6
  return one(text+'\nQual lugar fica na linha '+(Math.floor(pos/3)+1)+', coluna '+(1+pos%3)+', contando da esquerda?',cells[pos],cells,'Cruze a linha pedida e a coluna indicada. O ponto é '+cells[pos]+'.',x=>quote(x)+' fica na linha '+(1+Math.floor(cells.indexOf(x)/3))+', coluna '+(1+cells.indexOf(x)%3)+'.')
 }
 const end=[0,0,1,2,3,4,5,6,7,7][j]
 let pos=4
 const trail=moves.slice(0,end).map(([offset])=>cells[pos+=offset])
 text+='\nParta de '+cells[4]+'. Faça um deslocamento de uma casa por instrução — '+list(moves.slice(0,end).map(r=>r[1]))+'.'
 if(j<4)return one(text+'\nQual é a chegada?',trail.at(-1),cells,'O percurso passa por '+list(trail)+'.',x=>quote(x)+' não é o destino. Siga, na ordem, '+list(trail)+'.')
 const order=j===4?[0,2]:j===5?[1,3]:j===6?[0,2,4]:j===7?[5,3,1]:j===8?[0,2,4,6]:[6,5,1,3]
 return fields(text+'\nRegistre os lugares alcançados após os passos '+list(order.map(i=>i+1))+', nessa ordem.',order.map(i=>{
  const target=trail[i]
  return [target,i?trail[i-1]:cells[4],'O passo '+(i+1)+' leva a '+target+'. Caminho até esse ponto — '+list(trail.slice(0,i+1))+'.',trail[(i+1)%end]]
 }))
}

// O texto de cada notícia descreve apenas um universo observado.
// Os exemplos são ficcionais e não apresentam dados reais de instituições.
const reports=[
 lines(`cooperativa Timbó|sacas de café|agosto|120|95
jornal Trilha|assinaturas|setembro|311|378
redação Limoeiro|fotografias|junho|28|31
escola Nuvem|partituras|outubro|59|92
galeria Copas|telas|maio|66|41
barbearia Lasca|reservas|abril|142|168
editora Som|tiragens|julho|15|21
clube Estrela|visitas|dezembro|74|34
cozinha Alecrim|refeições|fevereiro|350|280`),
 lines(`fazenda Vento|caixas de laranjas|março|383|401
horta Orvalho|mudas|janeiro|604|599
papelaria Azul|encomendas|maio|61|35
associação Tecelãs|mantas|julho|170|194
revista Cor|cartas|outubro|99|109
confeitaria Esquina|tortas|novembro|430|410
companhia Guará|apresentações|abril|11|13
sala Silêncio|sessões|fevereiro|25|17
lanchonete Maré|entregas|agosto|214|251`)
]
const press=[
 lines(`cozinha Alameda|bandejas|janeiro|75|21
revista Postal|matérias|março|97|87
casa de shows Tropical|atrações|junho|27|32
loja Retalhos|peças|julho|120|160
rádio Pavão|entrevistas|maio|14|28
companhia Serrana|viagens|setembro|432|413
equipe Caju|vitórias|novembro|17|12
biblioteca Carvalho|doações|dezembro|700|701`),
 lines(`equipe Cascata|medalhas|fevereiro|20|32
companhia Bem-Te-Vi|excursões|abril|62|39
orquestra Capim|audições|agosto|9|10
imobiliária Jardim|vistorias|julho|160|70
central Passeio|inscrições|novembro|528|501
associação Batuque|oficinas|junho|43|57
oficina Pipa|cestas|março|86|81
escola Horizonte|matrículas|setembro|720|814`)
]
function news(b,j,headline){
 const [who,kind,month,from,to]=(headline?press:reports)[b][j].split('|')
 const up=Number(to)>Number(from)
 const trend=up?'alta':'queda',opposite=up?'queda':'alta'
 const published='Em '+month+', a '+who+' registrou '+from+' '+kind+' na primeira semana e '+to+' na segunda.'
 const note=' A equipe mudou o horário de atendimento na segunda semana. O boletim não examinou outros fatores.'
 const text=published+(j>=3?note:'')
 const why='A contagem de '+kind+' passou de '+from+' para '+to+'. A comparação indica '+trend+' nessa unidade, nas duas semanas observadas.'
 if(!headline&&j<2){
   const choices=reports[b].map(line=>line.split('|')[1])
   return one(text+'\nQue assunto une os dois dados?',kind,choices,why,x=>'As quantidades referem-se a '+kind+', sem informação sobre '+x+'.')
 }
 if((headline&&j<4)||(!headline&&j===2)){
   const labels=[
    [trend+' de '+kind+' da primeira para a segunda semana','Preserva o objeto e o período.'],
    [opposite+' de '+kind+' da primeira para a segunda semana','A direção foi invertida.'],
    [trend+' de '+kind+' em todo o país','Uma unidade não informa o total nacional.'],
    [trend+' de '+kind+' ao longo do ano','Dois dados semanais não descrevem o ano.'],
    [trend+' no preço médio de '+kind,'O boletim conta ocorrências, sem medir preço.']]
   return one(text+'\nNo contexto desse boletim, qual '+(headline?'título':'síntese')+' resume o resultado sem ampliar seu alcance?',labels[0][0],labels.map(r=>r[0]),why,x=>labels.find(pair=>pair[0]===x)[1]+' '+why)
 }
 const subject=['Objeto',[kind,'horas de funcionamento','O boletim quantifica '+kind+'. A mudança de horário é contexto.','custos']]
 const place=['Abrangência',[who,'todas as unidades do setor','A única unidade observada foi a '+who+'.','todo o estado']]
 const dir=['Tendência da contagem',[trend,opposite,why,'estabilidade']]
 const period=['Período comparado',['duas semanas','dois meses','As duas semanas pertencem ao mês de '+month+'.','dois anos']]
 const cause=['Efeito causal do horário',['não demonstrado','comprovado','A coincidência é compatível com outras causas. Não houve comparação que isolasse o efeito do horário.','descartado']]
 const projection=['Tendência na terceira semana',['indeterminada','continuação da '+trend,'O boletim termina na segunda semana. Não menciona uma terceira medida.']]
 const statements=j===3?[subject,dir]:j===4?[period,dir,cause]:j===5?[dir,subject,place]:j===6?[cause,place,dir,period]:j===7?[dir,cause,projection,place]:[period,projection,dir,cause,subject]
 return fields(text+'\nPara '+(headline?'avaliar a manchete proposta “Novo horário determina os resultados do ano”':'identificar a ideia principal e seus limites')+', preencha a ficha.\n'+statements.map(([label],i)=>(i+1)+'. '+label).join('\n'),statements.map(x=>x[1]))
}
const argumentsData=[
 lines(`Faltam lugares para sentar|Instalem bancos no pátio|os intervalos são longos|se a circulação continuar livre
O coro ensaia em uma garagem|Aluguem uma sala maior|o grupo ganhou novos integrantes|desde que haja verba
O cais não tem sombra|Criem uma área coberta|as esperas sob o sol são extensas|se não houver risco para o embarque
A feira abre no fim da tarde|Antecipem a abertura|os horticultores chegam cedo|desde que a iluminação seja verificada
O cinema funciona à noite|Ofereçam uma sessão diurna|muitos alunos voltam para casa cedo|se a sala estiver disponível
O correio atende em dois guichês|Reabram o terceiro guichê|a fila já chega à calçada|desde que haja pessoal treinado
O jardim ocupa uma esquina|Mantenham as árvores da esquina|a copa protege os pedestres do sol|se as raízes forem avaliadas
O acervo tem várias edições|Digitalizem os primeiros volumes|as páginas mais antigas são frágeis|desde que a reprodução seja autorizada
O jornal circula em papel|Criem uma edição em áudio|parte do público prefere ouvir notícias|se os leitores puderem escolher o formato`),
 lines(`A orquestra viaja na sexta|Façam o ensaio na quinta|os músicos precisam testar os instrumentos|se a sala estiver livre
As quadras só abrem aos sábados|Abram também aos domingos|os times têm poucos horários|desde que haja monitores
O abrigo recebe cobertores no centro|Criem postos nos bairros|o deslocamento desestimula doações|se houver transporte para o material
A peça estreou em abril|Prolonguem a temporada|os ingressos de maio se esgotaram|se o elenco concordar
O refeitório utiliza bandejas|Ofereçam dois tamanhos de porção|sobra muita comida nos pratos|desde que seja possível repetir
O parque fecha ao anoitecer|Antecipem o último passeio|o trecho final fica escuro cedo|se os visitantes forem avisados
A estufa tem uma porta|Instalem uma segunda entrada|as turmas se cruzam na saída|desde que as plantas fiquem protegidas
A biblioteca abre às oito|Criem um horário noturno|muitos leitores trabalham durante o dia|se a equipe aceitar a escala
O arquivo recebe caixas novas|Guardem os mapas em gavetas planas|as dobras danificam o papel|desde que a catalogação seja mantida`)
]
function argument(b,j){
 const [fact,claim,reason,condition]=argumentsData[b][j].split('|')
 const sections=[fact,claim,reason,condition]
 const order=[[0,1,2,3],[1,3,0,2],[3,1,2,0],[2,0,3,1]][(j+2*b)%4]
 const prompt='Leia as notas de uma coluna.\n'+order.map((ix,i)=>(i+1)+'. '+sections[ix]+'.').join('\n')
 const labels=['Situação de partida','Proposta defendida','Justificativa','Condição de execução']
 const reasons=['apresenta a situação inicial','recomenda uma intervenção','explica por que a proposta seria útil','restringe a implantação da proposta']
 if(j<3){
  const target=[1,3,2][j]
  const choices=[...sections,'não aparece no conjunto']
  return one(prompt+'\nLocalize a '+labels[target].toLowerCase()+'.',sections[target],choices,quote(sections[target])+' '+reasons[target]+'.',x=>sections.includes(x)?'Esse trecho '+reasons[sections.indexOf(x)]+'.':'O trecho '+(order.indexOf(target)+1)+' cumpre essa função.')
 }
 const wanted=[[1,2],[0,3,2],[1,3,0],[2,1,3,0],[3,2,1,0],[0,2,3,1]][j-3]
 return fields(prompt+'\nNa revisão, registre o número de cada trecho na ordem solicitada.\n'+wanted.map(i=>labels[i]).join('\n'),wanted.map(i=>[order.indexOf(i)+1,order.indexOf((i+1)%4)+1,quote(sections[i])+' '+reasons[i]+'.',order.indexOf((i+2)%4)+1]))
}
const notices=[
 lines(`cozinha|garçons|clientes|bilhete|talheres
cenografia|atores|figurantes|circular|adereços
cooperativa|entregadores|associados|mensagem|cestas
gráfica|revisores|editores|memorando|folhetos
caravana|guias|romeiros|telegrama|roteiros
administração|porteiros|visitantes|cartaz|crachás
direção|professores|bolsistas|comunicado|livros
bilheteria|monitores|espectadores|aviso|programas`),
 lines(`tesouraria|recepcionistas|atletas|mensagem|recibos
papelaria|vendedores|pais|bilhete|catálogos
produção|assistentes|cantores|aviso|microfones
editora|ilustradores|autores|memorando|desenhos
junta|secretários|conselheiros|circular|pareceres
companhia|instrutores|aprendizes|cartaz|uniformes
oficina|encarregados|artesãos|comunicado|moldes
comissão|fiscais|candidatos|telegrama|envelopes`)
]
function interlocution(b,j){
 const [from,to,audience,format,object]=notices[b][j].split('|')
 const article=object==='cestas'?'as':'os'
 const prompt='A '+from+' enviou aos '+to+' um texto no formato de '+format+'. Nele se lê “Entreguem '+article+' '+object+' aos '+audience+'”.'
 const why='A '+from+' é a emissora. Os '+to+' recebem o pedido. Os '+audience+' recebem '+article+' '+object+'.'
 if(j<3){
   const target=[from,to,audience][j]
   return one(prompt+'\n'+['Quem emitiu o texto?','Quem deve realizar a ação?','Quem deve receber os objetos?'][j],target,[from,to,audience,format,object],why,x=>quote(x)+' não ocupa o papel pedido. '+why)
 }
 const parts=[
  ['Emissor',[from,to,why,audience]],['Público direto',[to,audience,why,from]],['Beneficiários',[audience,to,why,from]],
  ['Gênero informado',[format,'relatório','O texto identifica a comunicação como '+format+'.','entrevista']],
  ['Finalidade',['pedir entrega de materiais','confirmar entrega anterior','“Entreguem” orienta uma ação a executar.','criticar o material recebido']]
 ]
 const selected=[[0,4],[2,3,1],[1,2,0],[4,3,2,1],[3,4,0,1,2]][j-3].map(i=>parts[i])
 return fields(prompt+'\nAnote, nessa ordem — '+list(selected.map(x=>x[0]))+'.',selected.map(x=>x[1]))
}
const genres=[
 lines(`N|Abriu a janela, olhou a rua e desceu.
D|A túnica era azul, longa e bordada.
E|Um arquivo sonoro armazena dados de áudio.
A|A ponte merece reparos, pois as tábuas estão soltas.
I|Dobre a aba e encaixe o fecho.
N|A artista chegou, afinou o violino e tocou.
A|O bairro precisa de sombra, por isso defendo o plantio de árvores.
E|A reciclagem transforma resíduos em insumos.
I|Desenrosque a tampa antes de retirar o filtro.
D|A varanda ampla tinha janelas estreitas.
A|A feira deve continuar, pois gera renda no bairro.
N|A trupe partiu de manhã e chegou à vila à tarde.
E|A evaporação é a passagem de líquido a vapor pela superfície.
D|O retrato tinha moldura dourada e fundo bege.
I|Use a escada lateral e aguarde na entrada.
N|A chuva parou e os jovens voltaram à quadra.
D|A fachada curva exibia azulejos verdes.
E|Uma cooperativa reúne pessoas em torno de objetivos comuns.
A|Convém manter a oficina, pois as inscrições cresceram.`),
 lines(`I|Conecte o cabo e aguarde o sinal.
A|O ensaio deve ser refeito, pois faltou a última cena.
N|A campainha tocou e o mensageiro apareceu.
D|A rede era branca e tinha franjas azuis.
E|A escala relaciona a medida no desenho à grandeza representada.
I|Retire a fita antes de usar o adesivo.
D|O salão tinha portas largas e piso claro.
N|A escola abriu em março e ganhou outra sede em maio.
A|É melhor usar o galpão, pois a sala já está lotada.
E|Uma legenda associa símbolos a seus significados.
I|Escolha o tamanho e marque uma única opção.
D|A porta vermelha tinha dois puxadores redondos.
N|O sinal abriu e o ônibus partiu.
A|A biblioteca deve abrir cedo, já que há procura pela manhã.
E|O termômetro é um instrumento de medição de temperatura.
D|A colcha azul tinha detalhes de renda.
I|Proteja o piso e aplique uma camada fina.
A|O projeto é útil, pois reduz o desperdício.
N|Ela sorriu, abriu a carta e telefonou ao irmão.`)
]
function genre(b,j){
 const actions={N:'narrar',D:'descrever',A:'argumentar',E:'expor um conceito',I:'instruir'}
 const evidence={N:'Uma ação ocorre depois de outra.',D:'As características do objeto organizam a passagem.',A:'Há uma posição apoiada por uma razão.',E:'A frase esclarece um conceito.',I:'O texto orienta uma ação.'}
 const offsets=[0,1,2,3,5,8,11,15,19]
 const rows=genres[b].slice(offsets[j],offsets[j+1]).map(line=>line.split('|'))
 if(rows.length===1){
  const [key,sample]=rows[0]
  return one(quote(sample)+'\nQue função predomina nesse trecho?',actions[key],Object.values(actions),evidence[key],x=>evidence[Object.keys(actions).find(k=>actions[k]===x)]+' No trecho lido, a finalidade é '+actions[key]+'.')
 }
 const command='Qual é a finalidade predominante de cada trecho, na ordem de leitura?'
 return fields(command+'\n'+rows.map(([,text],i)=>(i+1)+'. '+text).join('\n'),rows.map(([key])=>[actions[key],actions[{N:'D',D:'N',A:'E',E:'A',I:'N'}[key]],evidence[key],actions[key==='I'?'E':'I']]))
}

// A habilidade usa a chave de recuperação disponível para o nível no gerador
// clássico. O nome visível corresponde à seção da aula, inclusive no resultado.
const skills=[
 [
  ['Ordem das letras','Índice alfabético'],
  ['Vogais e consoantes','Letras e sons','Contagem de letras e fonemas','Contraste de sons','Comparação entre itens','Revisão de contagens'],
  ['Maiúsculas e minúsculas','Segmentação de palavras','Espaços entre palavras','Frases, parágrafos e abreviaturas'],
  ['Abreviaturas de dicionário','Consulta pelo infinitivo','Localização de verbetes','Entrada e classe gramatical','Organização de índice lexical']
 ],[
  ['Reconhecer sílabas','Divisão silábica','Extensão silábica','Divisão e classificação','Revisar fichas silábicas'],
  ['Sílaba tônica','Sílaba tônica','Acento tônico e extensão','Prosódia','Revisão de prosódia'],
  ['Grupos de letras','Grupos vocálicos e consonantais','Análise de encontros e dígrafos'],
  ['Grupos de letras','Grupos vocálicos e consonantais','Análise de encontros e dígrafos','Ortoépia e relações entre letras e sons']
 ],[
  ['Grafia e família de palavras'],['Acordo ortográfico e iniciais'],['Emprego dos porquês'],['Grafias definidas pelo contexto']
 ],[
  ['Placas e retificações'],['Calendário, cartaz e formulário'],['Receita e instruções em sequência'],['Mapas e quadrinhos']
 ],[
  ['Tema, tese e fundamentação'],['Tema, tese e fundamentação'],['Interlocução, suporte e propósito'],['Sequência textual predominante'],['Manchete, ideia principal e alcance']
 ]
]
function task(m,k,b,j){
 if(m===0)return [alphabet,sounds,segments,dictionary][k](b,j)
 if(m===1)return phonetics(b,j,k)
 if(m===2)return orthography(b,j,k)
 if(m===3)return [manifestsCase,agenda,instructions,grid][k](b,j)
 return [news,argument,interlocution,genre,news][k](b,j,k===4)
}
function anchor(m,k,b,j){
 // Identidade baseada no estímulo principal. A forma e a posição não entram
 // na família, para que uma duplicação acidental seja detectável.
 if(m===0)return [alphabetSets,soundData,passageData,entryData][k][b][j].split('|')[0]
 if(m===1)return phoneticData[b][k][j].split(':')[0].replaceAll('-','')
 if(m===2)return spellingBanks[k][b][j].split('|')[0]
 if(m===3)return [manifests,agendas,sequences,routeNames][k][b][j].split('|')[0]
 return [reports,argumentsData,notices,genres,press][k][b][k===3?[0,1,2,3,5,8,11,15][j]:j].split('|')[k===3?1:0]
}
function topicOf(m,k,j){
 if(m===0)return k+1
 if(m===1)return k===0?(j<4?1:2):k===1&&j>=4?4:3
 if(m===2)return [1,j<3?2:3,4,5][k]
 if(m===3)return k===0?2:1
 return k===3?2:1
}
function reserve(id,b,level,index){
 const m=languageModules.indexOf(id),size=titles[id].length
 const k=index%size,j=Math.floor(index/size),section=k+1
 const code=b?'AP6-B':'AP6-A'
 const objective=titles[id][k]
 const skill=skills[m][k][Math.min(level,skills[m][k].length)-1]
 const itemId=id+'.'+code+'.L'+level+'.'+digits(index+1)
 const material=anchor(m,k,b,j)
 const family=id+'.'+identity(material)
 const raw=task(m,k,b,j)
 if(raw.options.length!==5||raw.options.some(x=>!x||x.includes('undefined'))||new Set(raw.options).size!==5)
  throw Error('Opções inválidas em '+itemId+' — '+raw.options.join(', '))
 return {
   ...raw,module:id,itemId,revision:1,code,bank:'exam',family,level,levelReason:whyLevel[level-1],
   objectiveId:id+'.S'+digits(section),topicId:id+'.T'+digits(topicOf(m,k,j)),
   section,objective,skill,operation:objective+' — '+material,answer:0,
   optionIds:raw.options.map((_,i)=>itemId+'.R'+(i+1)),hint:'Reveja a parte “'+objective+'”.',
   source:'src/languageForms.js',rights:'autoral',status:'pilot_available',review:'pending'
 }
}
export function languageForm(id,history,plan){
 if(!languageModules.includes(id))return null
 const seen=new Set(history.filter(s=>s.module===id&&s.mode==='exam').map(s=>s.formCode))
 const b=['AP6-A','AP6-B'].findIndex(code=>!seen.has(code))
 if(b<0)return null
 if(!Array.isArray(plan)||!plan.length||plan.length>capacity.length)throw Error('Matriz incompatível com o banco de linguagens.')
 let offset=0
 const rows=plan.flatMap((n,i)=>{
    if(!Number.isInteger(n)||n<1||n>capacity[i])throw Error('Reserva insuficiente no nível '+(i+1))
    const slice=Array.from({length:n},(_,slot)=>reserve(id,b,i+1,offset+slot))
    offset+=capacity[i]
    return slice
 })
 if(new Set(rows.map(q=>q.section)).size!==titles[id].length)throw Error('A prova precisa cobrir todas as seções de '+id)
 return {code:rows[0].code,rows}
}
