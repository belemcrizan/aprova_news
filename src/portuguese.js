// Material autoral. Cada modelo conserva os motivos de erro junto das opções.
// Referências para revisão: Acordo Ortográfico, bases I, XIV a XVI, XIX e XX.
// https://www.planalto.gov.br/ccivil_03/_ato2007-2010/2008/decreto/d6583.htm
// https://www12.senado.leg.br/manualdecomunicacao/estilos/por-que-por-que-porque-porque

const take = (arr, key) => arr[((key % arr.length) + arr.length) % arr.length]
const join = xs => xs.join(' · ')
const quote = x => '“' + x + '”'
const fold = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
const sortByName = xs => [...xs].sort((a,b) => fold(a) < fold(b) ? -1 : fold(a) > fold(b) ? 1 : 0)
const section = (title, body, example, solution) => ({title,body,example,solution})
const keyOf = (l,i,s) => (s % 100003) * 7 + Math.floor(i / 4) + l * 13

function item(skill, prompt, hint, explanation, right, others, key) {
  const answer = Math.abs(key) % 5
  const rows = others.slice()
  rows.splice(answer,0,[String(right),''])
  return {skill, prompt, options:rows.map(([s]) => String(s)), answer, hint, explanation, errors:rows.map(([,e])=>e)}
}

// Cada coluna tem um valor correto, um erro possível e o motivo da correção.
function columns(skill, prompt, hint, explanation, cells, key) {
  const n = cells.length
  const masks = n === 2 ? [[1,0],[0,1],[1,1],[2,0]] :
    n === 3 ? [[1,0,0],[0,1,0],[0,0,1],[1,1,1]] :
    [[1,0,1,0],[0,1,0,1],[1,1,0,0],[0,0,1,1]]
  const right = join(cells.map(c => c[0]))
  const others = masks.map(mask => [
    join(cells.map((c,i) => mask[i]===2 ? c[3] : c[mask[i]])),
    cells.map((c,i)=>mask[i] ? 'No campo '+(i+1)+', '+quote(mask[i]===2 ? c[3] : c[1])+' deve dar lugar a '+quote(c[0])+'. '+(mask[i]===2 ? (c[4]||c[2]) : c[2]) : '').filter(Boolean).join(' ')
  ])
  return item(skill,prompt,hint,explanation,right,others,key)
}
function numberQuestion(skill, prompt, hint, explanation, count, unit, key) {
  const values = [count-1,count+1,count-2,count+2,count+3,count+4].filter(x => x>=0).slice(0,4)
  return item(skill,prompt,hint,explanation,count,values.map(x=>[x,
    'A contagem de '+unit+' ficou '+Math.abs(x-count)+(x<count?' abaixo':' acima')+' do total. '+explanation]),key)
}

const names = [
  'carta carro cartaz carga cargo castelo capa caneta carteira carimbo',
  'ficha fila fibra fita fileira filtro fim firma figura fiscal',
  'posto porta ponto prova prazo preço piso praça posse peso',
  'sala saldo salvo saúde saco saída sal sabonete salto sinal',
  'lista livro lixo linha licença limite ligação líquido litro livre',
  'mesa mês medida mercado médico meio merenda meta memória meia',
  'banco bala balcão balde balanço bairro barco bandeira banho barra',
  'feira ferro festa fevereiro feixe feijão feriado ferida ficha frente',
  'rua rota roda rosto roupa rol rolo rodovia roteiro rosa',
  'pasta passo pauta papel paciente parede parte país pacote parque',
  'dados data dança dado dativo dama dano dedo dia direito',
  'tarefa tarifa taxa tarde teatro texto terra teto termo tela'
].map(group=>group.split(' '))
const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
function filing(l,k) {
  if(l===1) {
    const p=2+k%22
    return item('Ordem das letras','Qual letra vem logo depois de '+alphabet[p]+' no alfabeto português de 26 letras?',
      'Recite um trecho curto do alfabeto a partir da letra indicada.',
      'Na sequência '+[...alphabet.slice(p-2,p+3)].join(', ')+', a sucessora imediata é '+alphabet[p+1]+'.',
      alphabet[p+1],[-2,-1,0,2].map(d=>[alphabet[p+d],d===2?'Há uma letra intermediária, '+alphabet[p+1]+'.':d===0?'Essa é a letra de partida. Avance uma posição.':'Essa letra vem antes de '+alphabet[p]+'. Percorra o alfabeto para a direita.']),k)
  }
  const group=take(names,k)
  const list=Array.from({length:5},(_,j)=>take(group,k+3*j))
  const sorted=sortByName(list)
  let ordered=sorted
  const rule='Desconsidere acentos e cedilha na ordenação. Se uma palavra for o início exato de outra, a mais curta vem primeiro.'
  let prompt='Considere os termos '+join(list)+'. '+rule
  let target=0
  if(l===2) prompt+=' Qual abre a lista alfabética?'
  if(l===3) {target=2;prompt+=' Qual ocupa a terceira posição na ordem alfabética?'}
  if(l===4) {target=3;prompt+=' Qual aparece imediatamente antes de '+quote(sorted[4])+' no índice alfabético?'}
  if(l===5) {target=2;prompt+=' A consulta está em '+quote(sorted[1])+'. Avance até o próximo termo na ordem alfabética. Qual será ele?'}
  if(l===6) {
    ordered=sorted.filter(w=>w!==sorted[1])
    target=2
    prompt+=' Exclua '+quote(sorted[1])+' antes da impressão. Qual termo ficará em segundo lugar na ordem alfabética inversa?'
  }
  if(l===7) {
    const extra=take(group,k+1)
    const merged=sortByName(list.concat(extra))
    const choices=merged.filter(w=>w!==extra)
    const winner=choices[2]
    target=merged.indexOf(winner)
    ordered=merged
    prompt+=' Inclua '+quote(extra)+' e outra via de '+quote(list[3].toUpperCase())+'. Elimine repetições sem distinguir maiúsculas de minúsculas. Qual termo ocupará a posição '+(target+1)+' na lista alfabética final?'
  }
  const hint='Compare as palavras até a primeira letra diferente. Confira se houve inclusão, retirada ou inversão.'
  return item('Índice alfabético',prompt,hint,'A ordem crescente após as operações é '+join(ordered)+'. A posição pedida corresponde a '+quote(ordered[target])+'.',ordered[target],
    list.filter(x=>x!==ordered[target]).map(x=>[x,ordered.includes(x)?quote(x)+' ocupa a posição '+(ordered.indexOf(x)+1)+' na ordem crescente final. Confira a direção e a posição pedidas.':quote(x)+' foi retirado antes da ordenação final.']),k)
}

const sounds=[
  ['chave','ch'],['carro','rr'],['malha','lh'],['ninho','nh'],['passo','ss'],['chuva','ch'],['filho','lh'],['terra','rr'],['massa','ss'],['palha','lh'],['banho','nh'],['chapa','ch'],['olho','lh'],['serra','rr'],['telha','lh'],['barro','rr']
]
const regular='capa mala vida foca casa saco voto fila lata mola'.split(' ')
const twoSounds='táxi fixo nexo anexo fixa boxe'.split(' ')
const numCell=(n,s)=>[n,n+1,s,Math.max(0,n-1),s]
function letters(l,k) {
  const [a,d]=take(sounds,k), b=take(regular,k+1), c=take(twoSounds,k)
  const analysis='Em '+quote(a)+', as duas letras de '+quote(d)+' representam um único fonema. São '+a.length+' letras e '+(a.length-1)+' fonemas.'
  if(l===1) {
    const term=take('almofada papel caneta caderno biblioteca pato palavra literatura ponte protocolo livro azul garrafa figura parede carteira'.split(' '),k)
    const vowel=k%2===0
    const chosen=[...term].filter(x=>'aeiou'.includes(x)===vowel)
    const kind=vowel?'vogais':'consoantes'
    return numberQuestion('Vogais e consoantes','Quantas letras '+kind+' há em '+quote(term)+'? Conte também as repetições.','Marque cada ocorrência de a, e, i, o ou u e separe as demais letras.', 'Em '+[...term].join(' · ')+', as '+kind+' são '+join(chosen)+'.',chosen.length,kind,k)
  }
  if(l===2) {
    return item('Letras e sons','Em '+quote(a)+', qual par de letras representa um único som consonantal?', 'Procure duas letras lado a lado que se leem como uma consoante.', analysis, d,
      ['ch','lh','nh','rr','ss'].filter(x=>x!==d).map(x=>[x,'O grupo '+quote(x)+' aparece em '+quote(sounds.find(r=>r[1]===x)[0])+'. Compare essa escrita com '+quote(a)+'.']),k)
  }
  if(l===3) return columns('Contagem de letras e fonemas','Quais são, nessa ordem, as quantidades de letras e de fonemas em '+quote(a)+'?', 'Conte todos os sinais alfabéticos. Depois reúna as letras que soam como uma só consoante.',analysis,[numCell(a.length,'Cada letra do dígrafo tem seu lugar na escrita.'),numCell(a.length-1,analysis)],k)
  const rule='Na análise escolar, considere o x de '+quote(c)+' com som de /ks/. Conte cada palavra isoladamente.'
  if(l===4) return columns('Contraste de sons','Compare '+quote(a)+' e '+quote(c)+'. '+rule+' Quantos fonemas existem em cada palavra, na ordem dada?', 'O mesmo número de letras pode corresponder a quantidades diferentes de fonemas.',analysis+' Em '+quote(c)+', x vale dois fonemas, totalizando '+(c.length+1)+'.',[numCell(a.length-1,analysis),numCell(c.length+1,'A letra x representa dois fonemas nesse caso.')],k)
  const text=join([a,b,c])
  const n=a.length+b.length+c.length
  const summary=analysis+' Em '+quote(b)+', cada letra representa um fonema. Em '+quote(c)+', x acrescenta um fonema à contagem das letras. Os dois efeitos se compensam.'
  if(l===5) return columns('Comparação entre itens','Observe a lista '+text+'. '+rule+' Indique a quantidade de fonemas de cada termo, na sequência.','Faça três contagens. Observe o dígrafo e o valor de x.',summary,[numCell(a.length-1,analysis),numCell(b.length,'A palavra intermediária tem correspondência de uma letra por fonema.'),numCell(c.length+1,'A sequência /ks/ representa dois fonemas.')],k)
  const repeat=l===6?a:c
  const total=n+repeat.length
  const phon=total+(l===6?-1:1)
  return columns('Revisão de contagens','Uma ficha contém '+text+'. '+rule+' A revisão acrescenta uma segunda ocorrência de '+quote(repeat)+'. Contando todas as ocorrências, quais são os totais de letras, de fonemas e de palavras com dígrafo, respectivamente?', 'Compare as três entradas iniciais e depois acrescente todas as propriedades da palavra repetida.',summary+' Com a repetição, os totais ficam em '+total+' letras, '+phon+' fonemas e '+(l===6?'duas ocorrências com dígrafo.':'uma ocorrência com dígrafo.'),[numCell(total,'Some as extensões das quatro ocorrências.'),numCell(phon,'O efeito da palavra repetida deve ser considerado duas vezes.'),numCell(l===6?2:1,'A letra x sozinha não forma dígrafo. Verifique quantas vezes aparece '+quote(a)+'.')],k)
}

const notices=[
 'O atendimento começa cedo.','A sala está aberta.','O prazo termina hoje.','As inscrições continuam abertas.','O novo posto abriu.','A fila avançou.','O depósito recebeu material.','A equipe chegou.','O servidor confirmou o pedido.','A caixa ficou vazia.','O setor enviou o aviso.','A lista foi atualizada.',
 'As fichas estão na mesa.','A turma chegou cedo.','O arquivo mudou de lugar.','A reunião acabou.'
]
const people='Lúcia André Márcia Júlio Fábio Lívia Célia Sérgio Natália Ângela César Tânia'.split(' ')
const countWords=s=>s.trim().split(/\s+/).length
function writing(l,k) {
  const a=take(notices,k),b=take(notices,k+3),c=take(notices,k+5),person=take(people,k)
  if(l===1) return item('Maiúsculas e minúsculas','No cadastro está escrito '+quote(person.toUpperCase())+'. Qual cópia conserva todas as letras e sinais, usando apenas a inicial maiúscula?', 'Preserve o acento mesmo quando mudar o tamanho das letras.', 'A forma solicitada é '+quote(person)+'. Alterar as maiúsculas mantém a acentuação.',person,
    [[person.toLowerCase(),'Falta a maiúscula inicial no nome da pessoa.'],[person.toUpperCase(),'O pedido limita a maiúscula à primeira letra.'],[person.normalize('NFD').replace(/[\u0300-\u036f]/g,''),'O acento original desapareceu. Mantenha-o na mesma vogal.'],[person.slice(0,-1)+person.at(-1).toUpperCase(),'A última letra também ficou maiúscula. Confira o fim da cópia.']],k)
  if(l===2) return numberQuestion('Segmentação de palavras','Quantas palavras há em '+quote(a)+'?','Percorra os espaços e não conte o ponto como palavra.',join(a.slice(0,-1).split(' '))+' formam '+countWords(a)+' palavras.',countWords(a),'palavras',k)
  if(l===3) {
    const w=a.split(' ')
    const forms=[w.join(''), w[0]+w[1]+' '+w.slice(2).join(' '), w.slice(0,-2).join(' ')+' '+w.slice(-2).join(''), w[0]+' '+w[1].slice(0,1)+' '+w[1].slice(1)+' '+w.slice(2).join(' ')]
    return item('Espaços entre palavras','Um leitor digital juntou os termos de '+quote(a.replaceAll(' ',''))+'. Qual transcrição recupera as palavras de uma frase em português?', 'Localize primeiro o artigo que apresenta o nome.', 'A divisão é '+join(w)+'. São '+w.length+' palavras.',a,forms.map((x,i)=>[x,['Faltam os espaços entre todas as palavras.','O artigo ficou unido ao termo seguinte.','As duas palavras finais ficaram coladas.','Foi inserido um espaço dentro de '+quote(w[1])+'.'][i]]),k)
  }
  const title=['André','Júlio','Fábio','Sérgio','César'].includes(person)?'O Sr.':'A Sra.'
  const abbr=title+' '+person+' assinou.'
  const bits=l===4?[a,b,c]:[a,abbr,b,c]
  const split=l===4?1:l===5?2:3
  const text=bits.map((x,i)=>(i>0 && (i===split||(l===7&&i===1))?'¶ ':'')+x).join(' ')
  const p=l===7?3:2
  const words=bits.reduce((s,w)=>s+countWords(w),0)
  const delta=l>=6?1:0
  const np=p-(l===7?1:0)
  const prompt='No aviso '+quote(text)+', cada ¶ inicia outro parágrafo. '+(l>=5?'Conte a abreviatura como uma palavra. ':'')+(l>=6?'Troque “assinou” por “assinou hoje”. ':'')+(l===7?'Retire apenas o primeiro ¶, preservando a pontuação e os espaços. ':'')+'Qual é o total final de parágrafos, frases e palavras, nessa ordem?'
  return columns('Frases, parágrafos e abreviaturas',prompt,'O texto começa com um parágrafo. Observe também quais pontos encerram uma frase.', 'Há '+np+' parágrafos e '+bits.length+' frases. '+(l>4?'O ponto após o tratamento faz parte da abreviatura. ':'')+'As contagens de palavras são '+bits.map((w,i)=>countWords(w)+(i===1?delta:0)).join(' + ')+' = '+(words+delta)+'.',[numCell(np,'Some um ao número de divisões mantidas.'),numCell(bits.length,l>=5?'O ponto da abreviatura de tratamento fica no meio da frase.':'O sinal ¶ separa parágrafos, sem criar outra frase.'),numCell(words+delta,'Conte os grupos separados por espaços, excluindo a marca de parágrafo.')],k)
}

const grammar=[['s.f.','substantivo feminino','gaveta'],['s.m.','substantivo masculino','envelope'],['v.','verbo','receber'],['adj.','adjetivo','legível'],['adv.','advérbio','ontem']]
const verbs=[['assinar','assinaram'],['copiar','copiamos'],['receber','recebeu'],['escrever','escreveu'],['partir','partiram'],['seguir','seguiu'],['ler','lemos'],['guardar','guardaram'],['conferir','conferiu'],['abrir','abriram'],['devolver','devolvemos'],['saber','souberam']]
const nouns=[['papéis','papel','s.m.'],['arquivos','arquivo','s.m.'],['pastas','pasta','s.f.'],['anotações','anotação','s.f.'],['laudos','laudo','s.m.'],['avisos','aviso','s.m.'],['caixas','caixa','s.f.'],['atas','ata','s.f.'],['capas','capa','s.f.'],['listas','lista','s.f.'],['jornais','jornal','s.m.'],['canais','canal','s.m.']]
function dictionary(l,k) {
  const [label,desc,ex]=take(grammar,k)
  const [v,vp]=take(verbs,k), [plural,single,gender]=take(nouns,k+2)
  const lookup='O dicionário reúne formas verbais no infinitivo e substantivos no singular.'
  const lex=single+' ('+gender+') e '+v+' (v.)'
  if(l===1) return item('Abreviaturas de dicionário','Um verbete traz '+quote(ex+' — '+label)+'. Qual é o significado da abreviatura usada?', 'Leia a abreviatura como uma indicação da classe da palavra.','Nesta convenção, '+quote(label)+' indica '+desc+', como em '+quote(ex)+'.',desc,grammar.filter(x=>x[0]!==label).map(([tag,kind,word])=>[kind,'Essa classe recebe a marca '+tag+', como no verbete '+quote(word)+'.']),k)
  if(l===2) return item('Consulta pelo infinitivo',lookup+' Em qual entrada se procura a forma '+quote(vp)+'?', 'Pense na forma que se pode colocar depois de “poder”.',quote(vp)+' é uma forma de '+quote(v)+'. A entrada verbal é '+quote(v)+'.',v, [1,3,5,7].map(n=>take(verbs,k+n)).map(([x,y])=>[x,'A entrada '+quote(x)+' contém formas como '+quote(y)+'. Confira o verbo solicitado.']),k)
  const simple=quote(plural)+' e '+quote(vp)
  const solution='Pela convenção do dicionário, as entradas são '+lex+'.'
  if(l===3) return columns('Localização de verbetes',lookup+' Quais são as entradas de '+simple+', na ordem da consulta?','Retire a flexão de número da primeira palavra. Para o verbo, recupere o infinitivo.',solution,[[single,plural,'Procure o nome no singular.',take(nouns,k+3)[1],'Essa entrada corresponde a '+quote(take(nouns,k+3)[0])+'.'],[v,vp,'A forma conjugada fica na entrada do infinitivo.']],k)
  const words=[single,v,take(nouns,k+3)[1],take(verbs,k+1)[0]]
  const all=sortByName(words)
  const other=gender==='s.m.'?'s.f.':'s.m.'
  if(l===4) return columns('Entrada e classe gramatical',lookup+' Na consulta de '+simple+', registre a primeira entrada, sua abreviatura de classe e gênero e o infinitivo da segunda palavra. Qual ficha é válida?', 'No contexto, a primeira palavra nomeia um objeto ou registro. Confira o gênero no singular.',solution,[[single,plural,'Use o nome no singular.'],[gender,other,'Confira o artigo em '+quote((gender==='s.m.'?'o ':'a ')+single)+'.'],[v,vp,'Registre o verbo no infinitivo.']],k)
  const pos=l===5?0:l===6?1:2
  const extras=quote(words[2])+' e '+quote(words[3])
  const stress=l===7?' Acrescente também '+quote(single.toUpperCase())+' e reúna as entradas repetidas, ignorando maiúsculas.':''
  const prompt=lookup+' Consulte '+simple+' e acrescente ao índice as entradas '+extras+'.'+stress+' Ignore os acentos na ordenação. Informe a entrada na posição '+(pos+1)+', a posição de '+quote(v)+' e a abreviatura de classe e gênero da entrada de '+quote(plural)+'.'
  return columns('Organização de índice lexical',prompt,'Recupere as formas de entrada antes de ordenar. Compare até o primeiro caractere diferente.',solution+' A lista fica '+join(all)+'.',[[all[pos],all[pos+1],'A entrada sugerida ficaria na posição '+(pos+2)+'.'],[all.indexOf(v)+1,(all.indexOf(v)+1)%4+1,'Localize o infinitivo no índice final.'],[gender,other,'O artigo é '+quote(gender==='s.m.'?'o':'a')+' nessa acepção.']],k)
}

const literacy={
  objective:'Organizar um índice e revisar um aviso, distinguindo grafia, som, palavra, frase e parágrafo. Para começar, observe se reconhece a mesma letra em “A” e “a”.',
  sections:[
    section('Do alfabeto ao arquivo','A ordem do alfabeto é A B C D E F G H I J K L M N O P Q R S T U V W X Y Z. Na escrita inicial, identifique as vogais A, E, I, O e U. Em “pasta”, p, s e t são consoantes. Maiúsculas preservam os acentos. Para ordenar nomes, compare uma letra por vez até a primeira diferença.','Ordene “pauta”, “pasta”, “pasto” e “pá” sem distinguir acentos.','Todos começam por pa. A entrada “pá” termina ali e vem primeiro. S antecede u. Entre pasta e pasto, a última letra decide. A sequência é pá, pasta, pasto, pauta.'),
    section('Uma letra e um som','Letra é o sinal escrito. Fonema é uma unidade sonora capaz de distinguir palavras, como as consoantes iniciais de “faca” e “vaca”. Duas letras podem formar um dígrafo e representar um só fonema. Uma letra também pode representar dois fonemas.','Compare “faca”, “chave” e “táxi”, com x pronunciado /ks/.','Faca tem quatro letras e quatro fonemas. Chave tem cinco letras e quatro fonemas, pois ch representa um som. Táxi tem quatro letras e cinco fonemas, pois x representa /k/ e /s/.'),
    section('As divisões de um texto','Na escrita, espaços delimitam palavras. Uma frase comunica uma ideia em determinada situação. Uma frase pode ter uma palavra, como “Atenção!”. Um parágrafo reúne uma ou várias frases em um bloco. O ponto de uma abreviatura no meio da frase não encerra o enunciado.','Em “A Dra. Lara chegou. ¶ A reunião começou.”, a marca ¶ abre um parágrafo. Conte palavras e frases.','Há quatro palavras no primeiro parágrafo e três no segundo. “Dra.” é uma palavra abreviada. Os dois pontos finais depois dos verbos encerram duas frases, uma em cada parágrafo.'),
    section('Leia a legenda do dicionário','A palavra que abre o verbete é a entrada. Procure a forma de referência adotada pela obra. Em geral, busque o verbo no infinitivo e o substantivo no singular. Marcas frequentes incluem s.m. e s.f. para substantivos masculinos e femininos, adj. para adjetivo, adv. para advérbio e v. para verbo.','Em “As pastas chegaram ontem”, que entradas ajudam a interpretar “pastas”, “chegaram” e “ontem”?','Consulte pasta (s.f.), chegar (v.) e ontem (adv.). Em ordem alfabética, chegar vem antes de ontem e pasta. Verifique se o sentido do verbete cabe na frase.')
  ],
  trap:'Ao organizar um índice, primeiro recupere as entradas. A ordem das palavras no texto pode diferir da ordem dos verbetes.',
  make(l,i,s){return [filing,letters,writing,dictionary][i%4](l,keyOf(l,i,s))}
}

// As divisões e posições tônicas são dados editoriais, sem adivinhação por regex.
const tonicNames=['oxítona','paroxítona','proparoxítona']
const sizeNames=['monossílaba','dissílaba','trissílaba','polissílaba']
const syllables=[
  ['ca-fé',1],['mé-di-co',3],['li-vro',2],['lâm-pa-da',3],['sa-í-da',2],['a-ba-ca-xi',1],
  ['pa-pel',1],['ja-ne-la',2],['te-le-fo-ne',2],['pás-sa-ro',3],['ra-iz',1],['re-lâm-pa-go',3],
  ['ca-dei-ra',2],['es-co-la',2],['so-fá',1],['ca-der-no',2],['pro-to-co-lo',2],['gra-má-ti-ca',3],
  ['pro-fes-sor',1],['úl-ti-mo',3],['ru-im',1],['re-cor-de',2],['gra-tui-to',2],['ru-bri-ca',2],
  ['car-taz',1],['pa-ra-béns',1],['ca-chor-ro',2],['sa-ú-de',2],['pú-bli-co',3],['ba-ú',1]
].map(([split,t])=>{
  const parts=split.split('-')
  const word=parts.join('')
  const n=parts.length
  const tonic=parts[n-t]
  return {word,parts,split,n,t,tonic,stress:tonicNames[t-1],size:sizeNames[Math.min(n,4)-1],
    display:parts.map((p,i)=>i===n-t?p.toUpperCase():p).join('-')}
})
const mono=['sol','mar','paz','luz','céu','pé','voz','lei','chão','flor']
const countCell=w=>[w.n,w.n+1,'A divisão correta é '+w.split+'.',w.n-1]
const stressCell=w=>[w.stress,tonicNames[w.t%3],w.display+' tem a sílaba forte na posição '+w.t+' a partir do final.',tonicNames[(w.t+1)%3]]
const sizeCell=w=>[w.size,take(sizeNames,w.n),w.split+' tem '+w.n+' sílabas.',take(sizeNames,w.n+1)]
const reading=w=>w.display+' tem '+w.n+' sílabas. A sílaba forte é '+quote(w.tonic)+' e a palavra é '+w.stress+'.'
const different=(xs,v)=>[...new Set(xs.filter(x=>x!==v))].slice(0,4)
function syllableItem(l,k){
  const a=take(syllables,k),b=take(syllables,k+11),c=take(syllables,k+17)
  const phrase=[a,b,c].map(w=>w.word)
  const h='Faça uma marca para cada sílaba, mantendo as vogais de um mesmo ditongo juntas.'
  if(l===1) {
    const word=k%3===0?take(mono,Math.floor(k/3)):a.word
    const n=word===a.word?a.n:1
    return numberQuestion('Reconhecer sílabas','Quantas sílabas há em '+quote(word)+'?',h,'A divisão é '+quote(n===1?word:a.split)+'. '+(n===1?'Há uma sílaba.':'São '+n+' sílabas.'),n,'sílabas',k)
  }
  if(l===2) {
    const i=k%2===0?0:a.n-1
    const v=a.parts[i]
    return item('Divisão silábica','Na divisão silábica de '+quote(a.word)+', qual é a '+(i?'última':'primeira')+' sílaba?',h,'Leia '+a.split+'. Na posição pedida encontra-se '+quote(v)+'.',v,
      different([a.word.slice(0,1),a.word.slice(-1),...a.parts,a.word.slice(0,2),a.word.slice(-2),a.word.slice(0,-1),a.word.slice(1),a.word],v).map(y=>[y,a.parts.includes(y)?quote(y)+' pertence a outra posição em '+a.split+'.':quote(y)+' não constitui uma sílaba inteira dessa palavra. Confira '+a.split+'.']),k)
  }
  if(l===3) return columns('Extensão silábica','Para '+quote(a.word)+' e '+quote(b.word)+', indique as classificações pelo número de sílabas, na ordem indicada.',h,a.split+' é '+a.size+' e '+b.split+' é '+b.size+'.',[sizeCell(a),sizeCell(b)],k)
  if(l===4) return columns('Divisão e classificação','Em '+join(phrase)+', quais são os números de sílabas de cada palavra, respectivamente?',h,[a,b,c].map(w=>w.split+' tem '+w.n).join('. ')+'.',[a,b,c].map(countCell),k)
  const sorted=[a,b,c].sort((x,y)=>x.n-y.n)
  const order=l===5?[a,b,c]:l===6?sorted:[...sorted].reverse()
  const spec=l===5?'Mantenha a ordem apresentada.':l===6?'Ordene da palavra mais curta para a mais longa em número de sílabas. Em caso de empate, mantenha a ordem original.':'Ordene do maior para o menor número de sílabas. Em caso de empate, dê prioridade à última palavra citada entre as empatadas.'
  const total=a.n+b.n+c.n
  return columns('Revisar fichas silábicas','Os registros são '+join(phrase)+'. '+spec+' Indique a classificação tônica da primeira palavra resultante, a classificação da segunda pelo número de sílabas e o total de sílabas das três palavras.','Faça uma tabela com a divisão de cada palavra e a posição da sílaba tônica. Resolva os empates antes de ler os campos.',
    'A sequência é '+join(order.map(w=>w.display))+'. '+reading(order[0])+' A segunda palavra é '+order[1].size+'. O total é '+total+'.',
    [stressCell(order[0]),sizeCell(order[1]),numCell(total,'Some os tamanhos '+join(order.map(w=>w.n))+'.')],k)
}

const types=['ditongo','tritongo','hiato','dígrafo','encontro consonantal']
const rules=[
  'Uma vogal e uma semivogal ficam na mesma sílaba.',
  'Há uma semivogal, uma vogal e outra semivogal na mesma sílaba.',
  'As duas vogais pertencem a sílabas diferentes.',
  'Duas letras representam um único fonema.',
  'Duas consoantes vizinhas conservam sons distintos.'
]
const groups=[
 [['pai','ai'],['lei','ei'],['céu','éu'],['noi-te','oi'],['cai-xa','ai'],['fui','ui']],
 [['Pa-ra-guai','uai'],['U-ru-guai','uai'],['i-guais','uai'],['quais','uai'],['sa-guão','uão'],['quão','uão']],
 [['sa-ú-de','aú'],['pa-ís','aí'],['sa-í-da','aí'],['ba-ú','aú'],['po-e-ta','oe'],['ra-iz','ai']],
 [['chu-va','ch'],['pa-lha','lh'],['ni-nho','nh'],['car-ro','rr'],['pas-so','ss'],['fi-lha','lh']],
 [['pra-to','pr'],['blu-sa','bl'],['cli-ma','cl'],['gra-ma','gr'],['tra-to','tr'],['fru-ta','fr']]
]
function feature(k){
  const index=k%5
  const [split,g]=take(groups[index],Math.floor(k/5))
  return {term:split.replaceAll('-',''),split,g,index,name:types[index],info:quote(g)+' em '+split+' é '+types[index]+'. '+rules[index]}
}
function featureCell(x) {
  const wrong=x.index===3?4:x.index===4?3:x.index===2?0:2
  return [x.name,types[wrong],x.info,types[(wrong+1)%5===x.index?(wrong+2)%5:(wrong+1)%5],x.info]
}
function groupItem(l,k){
  const a=feature(k),b=feature(k+7),c=feature(k+14),d=feature(k+21)
  const repr=x=>quote(x.g)+' em '+quote(x.term)
  const h='Primeiro observe se o trecho tem sons vocálicos ou consonantais. Depois separe as sílabas e conte os sons.'
  if(l===1||l===2) {
    if(l===1) return item('Grupos de letras','Na palavra '+quote(a.term)+', qual grupo aparece escrito, sem mudar a ordem das letras?', 'Percorra a palavra da esquerda para a direita e mantenha as letras vizinhas.', 'A palavra se escreve '+[...a.term].join(' · ')+'. O trecho pedido é '+quote(a.g)+'.',a.g,
      ['ch','lh','ss','tr','oi','eu','bl','nh','ei'].filter(g=>!a.term.toLowerCase().includes(g)&&!fold(a.term).includes(fold(g))).slice(0,4).map(g=>[g,'O par '+quote(g)+' não aparece nessa ordem em '+quote(a.term)+'. Confira a escrita letra a letra.']),k)
    return item('Grupos vocálicos e consonantais','Como se classifica o grupo '+repr(a)+'?',h,a.info,a.name,types.filter(t=>t!==a.name).map(t=>[t,'No '+t+', a regra é outra. '+rules[types.indexOf(t)]+' Compare com '+a.split+'.']),k)
  }
  const count=l===3?2:l===4?3:4
  const records=[a,b,c,d].slice(0,count)
  const sorted=l===5?[...records].reverse():l===6?sortByName(records.map(x=>x.term)).map(w=>records.find(t=>t.term===w)):l===7?[d,b,a,c]:records
  const order=l===5?'Leia do último registro para o primeiro.':l===6?'Ordene as palavras alfabeticamente, ignorando acentos e diferenças entre maiúsculas e minúsculas.':l===7?'Transfira a quarta ficha para o início. Depois troque entre si a segunda e a terceira fichas da nova lista.':'Mantenha a ordem dada.'
  return columns('Análise de encontros e dígrafos','As fichas contêm '+records.map(repr).join(' / ')+'. '+order+' Qual é a sequência de classificações dos grupos indicados?', h+' Mantenha cada grupo ligado à palavra de origem.', sorted.map(x=>x.info).join(' '),sorted.map(featureCell),k)
}

function prosody(l,k){
  const a=take(syllables,k),b=take(syllables,k+9),c=take(syllables,k+17)
  const tip='Leia a palavra, localize a sílaba mais forte e conte sua posição a partir da direita.'
  if(l<=2) {
    const target=a.tonic
    const others=different([...a.parts,...b.parts,...c.parts,'pa','ri','do','mo','ta'],target)
    return item('Sílaba tônica',(l===1?'Em '+quote(a.display)+', a sílaba forte está em maiúsculas. Qual é ela?':'Qual é a sílaba tônica de '+quote(a.word)+' na pronúncia de referência?'),tip,reading(a),target,
      others.map(x=>[x,a.parts.includes(x)?quote(x)+' é uma sílaba átona em '+a.display+'.':quote(x)+' não integra a divisão '+a.split+'.']),k)
  }
  if(l===3) return columns('Acento tônico e extensão','Classifique '+quote(a.word)+' primeiro quanto ao número de sílabas e depois quanto à posição da sílaba tônica.',tip,reading(a),[sizeCell(a),stressCell(a)],k)
  if(l===4) return columns('Prosódia','Qual é a classificação de '+quote(a.word)+' e '+quote(b.word)+' pela posição da sílaba tônica, nessa ordem?',tip,reading(a)+' '+reading(b),[stressCell(a),stressCell(b)],k)
  const x=take(syllables,20+k%4)
  const list=[x,...[a,b,c].filter(r=>r.word!==x.word).slice(0,2)]
  const printed=list.map((r,i)=>r.parts.map((v,j)=>j===(r.n-r.t+(i+k)%2)%r.n?v.toUpperCase():v).join('-'))
  const fixed=list.filter((r,i)=>r.display!==printed[i])
  const q=l===5?'Dê a classificação tônica das três palavras após a revisão.':l===6?'Quantas fichas exigem correção? Dê também a classificação tônica correta da primeira e da última ficha, nessa ordem.':'Indique a classificação tônica correta da primeira ficha com erro, a da última ficha sem erro e o total de sílabas das fichas com erro.'
  const nr=fixed.reduce((n,w)=>n+w.n,0)
  const cells=l===5?list.map(stressCell):l===6?[numCell(fixed.length,'Confronte cada destaque com a leitura correta.'),stressCell(list[0]),stressCell(list[2])]:[stressCell(fixed[0]),stressCell(list.filter((r,i)=>r.display===printed[i]).at(-1)),numCell(nr,'Some as sílabas somente nas fichas a corrigir.')]
  return columns('Revisão de prosódia','Para orientar a locução, uma editora marcou em maiúsculas a sílaba que considera forte. Revise segundo a pronúncia escolar de referência. As fichas são '+join(printed)+'. '+q,tip+' Anote separadamente quais marcações devem mudar.',list.map(reading).join(' ')+' É preciso rever '+fixed.map(w=>w.word).join(' e ')+'. As fichas com erro somam '+nr+' sílabas.',cells,k)
}
function boundaries(l,k) {
  const a=take(syllables,k+2), b=take(syllables,k+15)
  const rule='Leia uma sílaba por vez. Preserve ch, lh e nh, separe rr e ss e observe os hiatos.'
  if(l===1) {
    const word=take(mono,k)
    return item('Monossílabos','Considere '+join([a.word,b.word,take(syllables,k+7).word,take(syllables,k+21).word,word].sort())+'. Qual dessas palavras tem apenas uma sílaba?', 'Observe se toda a palavra cabe em uma só emissão silábica.',quote(word)+' é uma palavra monossílaba. Uma sílaba pode ter várias letras.',word,[a,b,take(syllables,k+7),take(syllables,k+21)].map(w=>[w.word,'A leitura '+w.split+' tem '+w.n+' sílabas.']),k)
  }
  if(l===2||l===3){
    const w=a.word
    const alt=new Set()
    const start=v=>v.slice(0,1)+'-'+v.slice(1)
    for(let p=1;p<w.length;p++) {
      alt.add(w.slice(0,p)+'-'+w.slice(p))
      alt.add(w.slice(0,p)+'-'+[...w.slice(p)].join('-'))
    }
    alt.add(w)
    alt.add([...w].join('-'))
    alt.add(start(w.slice(0,-1))+'-'+w.slice(-1))
    alt.delete(a.split)
    if(alt.size<4) alt.add(w[0]+'-'+w.slice(1,-1)+'-'+w.at(-1))
    if(alt.size>=4) return item('Divisão silábica convencional',(l===2?'Qual é a divisão silábica de ':'Qual revisão marca todos os limites de sílaba em ')+quote(w)+'?',rule,reading(a)+' A divisão completa é '+a.split+'.',a.split,[...alt].slice(0,4).map(v=>[v,'A proposta '+quote(v)+' indica '+v.split('-').length+' bloco(s). Verifique os limites corretos em '+a.split+'.']),k)
    return columns('Revisão de sílabas','Para '+quote(w)+' e '+quote(b.word)+', dê os números de sílabas na ordem '+(l===2?'de leitura.':'inversa.'),rule,reading(a)+' '+reading(b),(l===2?[a,b]:[b,a]).map(countCell),k)
  }
  const [word,dig]=take(sounds,k)
  const x=take(twoSounds,k)
  const y=take(regular,k)
  const list=l===4?[word,x]:l===5?[word,y,x]:l===6?[x,word,word,y]:[x,word,x,y,word]
  const n=list.join('').length
  const base=list.filter(w=>w===word).length
  const extra=list.filter(w=>w===x).length
  const first=feature(k+9)
  const oral='Na leitura de '+quote(word)+', '+quote(dig)+' corresponde a um fonema. Em '+quote(x)+', o x representa /ks/.'
  const highlight=l===7?' Uma segunda ficha, fora da contagem, destaca '+quote(first.g)+' em '+quote(first.term)+'. Identifique também o tipo desse grupo.':''
  const cells=[numCell(base,'Conte cada ocorrência de '+quote(dig)+' uma vez.'),numCell(extra,'Cada x da relação vale /ks/.'),numCell(n-base+extra,'Parta das letras, desconte um por dígrafo e acrescente um por x.')]
  if(l===7)cells.push(featureCell(first))
  return columns('Ortoépia e relações entre letras e sons','Para a leitura de '+join(list)+', adote a pronúncia do x como /ks/ e trate as palavras isoladamente, contando repetições. Informe, na ordem, quantos dígrafos aparecem, quantas letras representam dois fonemas cada e quantos fonemas há no total.'+highlight, 'Leia os grupos consonantais. Separe a contagem de letras da de sons.',oral+' Em '+n+' letras, a contagem é '+n+' − '+base+' + '+extra+' = '+(n-base+extra)+' fonemas.'+(l===7?' '+first.info:''),cells,k)
}

const phonetics={
  objective:'Separar palavras em sílabas e justificar sua pronúncia, sua sílaba tônica e os grupos de sons. Retome a diferença entre letra e fonema se estiver contando apenas sinais escritos.',
  sections:[
    section('O núcleo de uma sílaba','Cada sílaba tem um núcleo vocálico. Uma palavra de uma sílaba é monossílaba. Com duas, é dissílaba. Com três, trissílaba. Com quatro ou mais, polissílaba. Na divisão escrita, ch, lh e nh ficam juntos. Em rr e ss, uma letra fica de cada lado da divisão.','Separe “sol”, “folha”, “carreta” e “passarela”.','Sol tem uma sílaba. Fo-lha tem duas. Car-re-ta tem três. Pas-sa-re-la tem quatro. Em carreta e passarela, a divisão da escrita separa as letras do dígrafo.'),
    section('A sílaba que recebe destaque','A prosódia cuida, entre outros aspectos, da posição da sílaba tônica. Em palavras com duas ou mais sílabas, conte da direita para a esquerda. Tônica na última indica oxítona, na penúltima, paroxítona, e na antepenúltima, proparoxítona. Toda proparoxítona recebe acento gráfico.','Compare “ruim”, “rubrica”, “recorde” e “médico”. As maiúsculas na solução indicam a sílaba forte.','Na leitura escolar de referência, ru-IM é oxítona. Ru-BRI-ca e re-COR-de são paroxítonas. MÉ-di-co é proparoxítona. A marca de força na fala pode existir sem acento na escrita.'),
    section('Os encontros vocálicos','Uma vogal é o núcleo de sua sílaba. Uma semivogal acompanha esse núcleo. No ditongo, uma vogal e uma semivogal ficam juntas. No tritongo, o núcleo fica entre duas semivogais. No hiato, as vogais pertencem a sílabas diferentes.','Observe “pai”, “país”, “iguais” e “gratuito”.','Em pai, ai é um ditongo. Em pa-ís, a e í ficam em sílabas diferentes, formando hiato. Em i-guais, uai forma tritongo. Em gra-TUI-to, ui fica na mesma sílaba.'),
    section('Consoantes e pronúncia','A ortoépia trata da articulação de referência das palavras. Uma banca pode especificar a leitura que quer analisar. Use a convenção indicada e respeite as variações regionais. No encontro consonantal, dois fonemas consonantais aparecem em sequência. No dígrafo, duas letras representam apenas um fonema.','Compare “prato”, “chave”, “carro” e “táxi” com x pronunciado /ks/.','Em prato, ouvem-se as duas consoantes de pr. Em chave e carro, ch e rr são dígrafos, mesmo com a divisão car-ro. Táxi tem quatro letras e cinco fonemas, pois uma única letra representa /k/ e /s/.')
  ],
  trap:'Separe as tarefas. Os traços indicam divisão silábica, as maiúsculas didáticas indicam tonicidade e o número de letras descreve a grafia.',
  make(l,i,s){return [syllableItem,groupItem,prosody,boundaries][i%4](l,keyOf(l,i,s))}
}



// Cada lacuna explicita o contexto e a forma que gera a confusão.
const spell=[
  ['A equipe deu ___ à solicitação.','resposta','respoxta','A família de responder conserva o s em resposta.','respossta'],
  ['A inscrição exige o número do ___.','processo','proceso','O grupo ss mantém o som de /s/ entre vogais em processo.','proceço'],
  ['O agente recebeu uma ___ da chefia.','orientação','orientassão','A terminação de orientação é -ção.','orientasão'],
  ['O plano prevê o ___ da rede.','crescimento','cressimento','Crescimento conserva o grupo sc de crescer.','crecimento'],
  ['Os autos passaram por ___.','exame','ezame','Em exame, x tem som de /z/.','esame'],
  ['A técnica guardou a ___ de acesso.','chave','xave','A palavra chave e seus derivados usam ch.','chavê'],
  ['A ___ será enviada hoje.','mensagem','mensajem','O substantivo mensagem termina em -agem.','menssagem'],
  ['A certidão foi anexada ao ___ original.','projeto','progeto','Projeto e projetar têm j.','projéto'],
  ['A revisão trouxe mais ___ ao texto.','clareza','claresa','O substantivo derivado de claro recebe o sufixo -eza.','claressa'],
  ['O serviço requer ___ prévia.','autorização','autorisacão','A família de autorizar conserva o z, e o final é -ção.','autorisação'],
  ['A ___ de votação da assembleia termina às cinco.','sessão','seção','A reunião é uma sessão. Uma divisão do órgão é uma seção.','cessão'],
  ['A ___ de pessoal ocupa o térreo.','seção','sessão','A divisão administrativa é uma seção. A cessão é o ato de ceder.','cessão'],
  ['A ___ gratuita do imóvel foi registrada.','cessão','sessão','O ato de ceder é cessão.','seção'],
  ['A equipe analisou a ___ à regra.','exceção','excessão','Exceção tem x antes de c e termina em -ção.','exeção'],
  ['A ___ foi autorizada pela direção.','viagem','viajem','O artigo e o verbo no singular pedem o substantivo viagem. Viajem é uma forma verbal.','viagen'],
  ['A chefia pede que todos ___ amanhã.','viajem','viagem','O verbo viajar conserva j em viajem.','viajêm']
]
const whys=[
  ['A direção quer saber ___ o prazo mudou.','por que','porque','A pergunta indireta admite “por qual motivo”.','por quê'],
  ['O prazo mudou ___ faltavam documentos.','porque','por que','A segunda oração informa a causa. Cabe “pois”.','porquê'],
  ['A mudança ocorreu ___?','por quê','por que','O que tônico encerra a pergunta sobre o motivo.','porquê'],
  ['Explique o ___ do atraso.','porquê','por quê','O artigo o determina o substantivo equivalente a motivo.','porque'],
  ['Os caminhos ___ passamos estão livres.','por que','porque','A combinação equivale a “pelos quais”.','por quê'],
  ['O auditor quer saber ___ o recibo sumiu.','por que','porquê','Há uma pergunta indireta sobre o motivo.','porque'],
  ['O sistema parou e ninguém sabe ___.','por quê','por que','A pergunta indireta termina com o que tônico.','porquê'],
  ['Este é o ___ de tanta cautela.','porquê','porque','O trecho admite “o motivo”.','por quê'],
  ['A equipe voltou ___ o prazo terminou.','porque','porquê','A oração introduz o motivo do retorno.','por que'],
  ['A razão ___ o posto fechou foi esclarecida.','por que','porque','A expressão equivale a “pela qual”.','porquê'],
  ['O pedido foi devolvido ___?','por quê','porque','A pergunta pede o motivo no fim da frase.','por que'],
  ['A chefia não informou o ___ da recusa.','porquê','por que','O termo precedido do artigo o nomeia uma razão.','por quê']
]
const context=[
  ['Um ___ preenchimento atrasou a triagem.','mau','mal','O adjetivo modifica preenchimento e se opõe a bom.','má'],
  ['O relatório foi ___ redigido.','mal','mau','O advérbio qualifica redigido e pode ser trocado por bem.','má'],
  ['O cadastro começou ___ três meses.','há','a','O trecho expressa tempo decorrido e admite faz.','à'],
  ['O novo calendário começa daqui ___ duas semanas.','a','há','Depois de daqui, o intervalo futuro recebe a preposição a.','à'],
  ['Esta é a sala ___ ficam os arquivos.','onde','aonde','Ficar em um lugar indica localização.','por onde'],
  ['A chefe quis saber ___ os mensageiros se dirigiam, isto é, qual era o destino deles.','aonde','onde','Dirigir-se a algum lugar seleciona a preposição a.','há onde'],
  ['O serviço ficará suspenso ___ houver energia.','se não','senão','O sentido é “caso não haja energia”.','senão se'],
  ['Não se pediu outra coisa ___ a cópia assinada.','senão','se não','Senão equivale a “a não ser” neste trecho.','se-não'],
  ['O posto fica ___ dez metros da entrada.','a','há','A distância é indicada com a preposição a.','à'],
  ['Ainda ___ lugares disponíveis.','há','a','Há equivale a existem neste contexto.','à'],
  ['O leitor localizou um ___ no texto.','senão','se não','O artigo um indica o substantivo que significa defeito.','se não o'],
  ['O prazo terminará hoje ___ a direção o prorrogar.','se não','senão','A condição negativa corresponde a “caso a direção não o prorrogue”.','senão que']
]
const reform=[
  ['O setor implantou a ___ dos serviços.','autoavaliação','auto-avaliação','Auto termina em o e avaliação começa por a. Essas vogais diferentes se unem.','auto avaliação'],
  ['O arquivo fica na ___ do edifício.','antessala','ante-sala','Depois de ante, o s inicial de sala se duplica.','antesala'],
  ['O dispositivo usa um ___ de segurança.','microssensor','micro-sensor','Micro termina em vogal. O s de sensor é duplicado.','microsensor'],
  ['A equipe adquiriu um forno de ___.','micro-ondas','microondas','As vogais iguais na fronteira micro + ondas exigem hífen.','micro ondas'],
  ['O manual recomenda um revestimento ___ para a parede.','anti-infiltração','antiinfiltração','O i final de anti coincide com o i inicial de infiltração.','anti infiltração'],
  ['O cartaz traz uma mensagem ___.','antirracista','anti-racista','Anti termina em vogal e o r inicial é duplicado.','antiracista'],
  ['O técnico solicitou uma fita ___.','autoadesiva','auto-adesiva','As vogais o e a se unem sem hífen.','auto adesiva'],
  ['A ___ às aulas foi confirmada.','frequência','freqüência','Na grafia atual brasileira, frequência conserva o som de u e dispensa o trema.','frequencia'],
  ['O edital exige domínio da ___ portuguesa.','língua','língüa','Língua mantém o acento no i. O trema foi suprimido nas palavras portuguesas.','lingua'],
  ['O formulário descreve uma nova ___.','ideia','idéia','O ditongo aberto ei de ideia está em palavra paroxítona e perdeu o acento.','idêia'],
  ['A ___ aprovou o relatório.','assembleia','assembléia','O ditongo aberto ei da paroxítona assembleia é escrito sem acento.','assembleía'],
  ['O ___ da equipe foi adiado.','voo','vôo','O encontro oo em voo deixou de receber acento circunflexo.','vóo'],
  ['A servidora nasceu em ___.','Recife','recife','O nome da cidade pede inicial maiúscula.','Reçife'],
  ['O relatório será entregue em ___.','março','Março','Os nomes dos meses se escrevem com minúscula neste uso corrente.','marso'],
  ['A unidade atende de segunda a ___.','sexta-feira','Sexta-feira','O nome comum do dia da semana pede minúscula e conserva o hífen.','sexta feira'],
  ['O ___ apresentou documentos.','ex-diretor','exdiretor','Ex com sentido de antigo ocupante de cargo exige hífen.','ex diretor']
]
const variants = [
  ['respoça','respossa'],['proçesso','proscêsso'],['orientaçao','orientassãu'],['cresçimento','crexcimento'],
  ['exâme','echame'],['xavi','chavi'],['mençagem','mençajem'],['projetto','projêto'],
  ['clareça','clarreza'],['autorizasão','autorizaçao'],['sesão','ceção'],['sesão','seçao'],
  ['cesão','cessao'],['excessao','eceção'],['viagenm','vijagem'],['viagen','vijem']
]
const reformVariants = [
  ['auto-avaliaçao','autoavaliaçao'],['anteçala','antessála'],['micros-sensor','micro-censor'],['microôndas','micro-ôndas'],
  ['antiinfiltrasão','anti-infiltraçao'],['anti-rracista','anti racista'],['autoadeziva','autoadessiva'],['freqúencia','freqüencia'],
  ['língoa','lingüa'],['ideía','idéa'],['assemblea','assembleya'],['vôô','vô-o'],
  ['Recífe','Ressife'],['marssu','marco'],['sexta-feyra','sesta-feira'],['ex-diretôr','es-diretor']
]
const families=[spell,whys,context,reform]
const orthSkills=['Grafia e família de palavras','Emprego dos porquês','Grafias definidas pelo contexto','Acordo ortográfico e iniciais']
const orthTips=['Identifique a palavra exigida pelo contexto e consulte a grafia da família.','Teste “por qual motivo”, “pois”, “o motivo” ou “pelo qual”. Observe também se a pergunta termina na lacuna.','Compare a função e o sentido das palavras. Observe o verbo, o termo seguinte e a ideia de tempo ou lugar.','Confira a inicial, os acentos e a fronteira dos elementos da palavra.']
function orthItem(l,i,s){
  const f=i%4
  const k=keyOf(l,i,s)
  const row=take(families[f],k)
  const next=take(families[f],k+5)
  const extra=take(families[(f+1)%4],k+2)
  const other=take(families[(f+2)%4],k+4)
  const last=take(families[(f+3)%4],k+1)
  const rows=[null,[row],[row,next],[row,extra],[row,next,other],[row,extra,other],[row,extra,other,last],[row,other,extra,last]][l]
  const hint=orthTips[f]
  const skills=orthSkills[f]
  const explain=r=>r[0].replace('___',r[1])+' '+r[3]
  if(l===1){
    if (f===0||f===3) {
      const misspellings=take(f===0?variants:reformVariants,k)
      const alternatives=[row[2],row[4],...misspellings].map(x=>[x,'Confira '+quote(x)+' neste contexto. '+row[3]+' A forma pedida é '+quote(row[1])+'.'])
      return item(skills,'Qual palavra está escrita de acordo com a ortografia brasileira atual para completar '+quote(row[0])+'?',hint,explain(row),row[1],alternatives,k)
    }
    const opts=f===1?['por que','por quê','porque','porquê','porquês'].filter(x=>x!==row[1]):
      different([row[2],row[4],'mau','mal','onde','aonde','há','a'],row[1])
    return item(skills,'Complete a frase segundo a grafia brasileira. '+quote(row[0]),hint,explain(row),row[1],opts.map(x=>[x,'A forma '+quote(x)+' não completa esse trecho no sentido pedido. '+row[3]]),k)
  }
  const each=rows.map(r=>[r[1],r[2],r[3],r[4],r[3]])
  const solution=rows.map(explain).join(' ')
  if(l===5||l===7) {
    const version=rows.map((r,j)=>r[0].replace('___','['+r[(k+j)%3===0?1:2]+']'))
    const order=l===7?[2,0,3,1]:[0,1,2]
    const prompt='Revise os destaques entre colchetes conforme a grafia brasileira atual. '+version.map((v,j)=>'('+(j+1)+') '+v).join(' ')+' Como devem ficar os termos, '+(l===7?'na ordem de conferência 3, 1, 4, 2?':'na ordem em que aparecem?')
    return columns(skills,prompt,hint+' Preserve o que já estiver correto.',order.map(j=>explain(rows[j])).join(' '),order.map(j=>each[j]),k)
  }
  return columns(skills,(l===2?'Preencha as duas lacunas na ordem dada. ':l===3?'Qual sequência completa os dois avisos segundo a norma-padrão? ':l===4?'Complete os três trechos sem alterar o sentido de cada frase. ':'Uma circular passou por quatro revisores. Qual sequência preenche todas as lacunas de acordo com a ortografia brasileira atual? ')+rows.map(r=>quote(r[0])).join(' '),hint,solution,each,k)
}
const orthography={
  objective:'Revisar um aviso e justificar escolhas de grafia, uso do hífen, maiúsculas e pares de palavras que soam de forma semelhante. Antes, identifique o termo que cada palavra acompanha.',
  sections:[
    section('A grafia e o sentido','O mesmo som pode ter várias grafias. Compare processo, praça e crescer. Observe a família em crescer e crescimento, projetar e projeto, chave e chaveiro. Em clareza, o sufixo -eza forma um nome a partir do adjetivo claro. Em exame, o x tem som de /z/.','Complete “A ___ de patrimônio registrou a ___ do imóvel durante a ___ da tarde”.','Seção é uma divisão administrativa, cessão é o ato de ceder e sessão é uma reunião ou período de atividade. A ordem é seção, cessão, sessão. Compare ainda “a viagem” com “que eles viajem”.'),
    section('Iniciais, hífen e grafias históricas','Nomes próprios, como Recife e Ana, recebem inicial maiúscula. Meses e dias da semana, no uso comum, recebem minúscula. Com prefixos como anti e micro, vogais iguais na fronteira pedem hífen. Se a segunda parte começa por r ou s depois da vogal desses prefixos, a consoante se duplica. Ex com sentido de cargo anterior pede hífen.','Atualize “O ex-diretor da assembléia confirmou a freqüência em Março”.','Escreva “O ex-diretor da assembleia confirmou a frequência em março”. O hífen é mantido em ex-diretor. O ditongo aberto de assembleia perde o acento e frequência perde o trema, preservando a pronúncia do u. O trema pode ser preservado em nomes estrangeiros e derivados.'),
    section('Quatro formas para o motivo','Use por que quando couber “por qual motivo” ou “pelo qual”. No fim de uma pergunta direta ou indireta, o que tônico recebe acento. Porque introduz causa ou explicação. Porquê funciona como substantivo e admite plural.','Complete “___ houve atraso? A fila cresceu ___ o sistema caiu. E caiu ___? A equipe apura o ___ da falha”.','A pergunta inicial pede “Por que”. A causa pede “porque”. A pergunta termina em “por quê?”. Depois do artigo, “o porquê” equivale a “o motivo”.'),
    section('Tempo, lugar e condição','Há marca tempo decorrido ou existência. A marca distância ou aparece em “daqui a”. Onde corresponde a “em que lugar” e aonde a “a que lugar”, conforme a regência. Se não introduz condição negativa. Senão pode significar “mas sim”, “caso contrário” ou, como substantivo, “defeito”. Mau se opõe a bom e mal, a bem.','Revise “Há dois dias, o relatório foi mau redigido. Se não for corrigido, haverá um mal resultado”.','O relatório foi mal redigido, oposto de bem redigido. Haverá um mau resultado, oposto de bom resultado. O passado autoriza “há dois dias”. A hipótese negativa equivale a “caso não seja corrigido”.')
  ],
  trap:'Leia a frase completa antes de trocar uma palavra. Em “Quero saber por que faltou”, a pergunta é indireta e termina sem ponto de interrogação.',
  make:orthItem
}

export const portuguese={'D01.M01':literacy,'D01.M02':phonetics,'D01.M03':orthography}
