// Ilustrações originais de orientação. Coordenadas em uma prancheta de 300 × 200.
// A interface apresenta título e ação mesmo quando as imagens estão desligadas.
// Desenhar sob demanda evita armazenar uma cópia do SVG de cada composição.
export const artLabels093=Object.create(null)
const art=Object.create(null)
const ink='#163f43',deep='#175c5a',sea='#3a9788',mint='#97d6b9',foam='#d7eee0'
const white='#fffdf4',sand='#f9e8bf',sun='#f8c251',amber='#dd8a32',coral='#ee9174'
const navy='#35658c',blue='#86b7dd',sky='#d4e8f3',lilac='#b9aadf',brown='#9c5841'
const no='none'
const many=(n,draw)=>Array.from({length:n},(_,i)=>draw(i)).join('')
const brush=(f,s=ink,w=2.4)=>`fill="${f}" stroke="${s}"${s===no?'':` stroke-width="${w}"`}`
const p=(d,f=no,s,w)=>`<path d="${d}" ${brush(f,s,w)}/>`
const line=(d,s=ink,w=2)=>p(d,no,s,w)
const flat=(d,f)=>p(d,f,no)
const r=(x,y,w,h,f,a=4,s,b)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${a}" ${brush(f,s,b)}/>`
const c=(x,y,radius,f,s,b)=>`<circle cx="${x}" cy="${y}" r="${radius}" ${brush(f,s,b)}/>`
const e=(x,y,a,b,f,s,w)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" ${brush(f,s,w)}/>`
const at=(x,y,scale,drawing,angle=0)=>`<g transform="translate(${x} ${y}) rotate(${angle}) scale(${scale})">${drawing}</g>`
const mirror=drawing=>`<g transform="scale(-1 1)">${drawing}</g>`
const wash=(a,d)=>`<g opacity="${a}">${d}</g>`
const shadow=(x,y,a,b=6)=>wash(.14,e(x,y,a,b,ink,no))
const rule=(x,y,w,color=deep)=>r(x,y,w,3,color,1.5,no)
const ribs=(x,y,n,w,gap=9,color=deep)=>many(n,i=>rule(x,y+i*gap,i===n-1?w*.65:w,color))
const check=(x,y,scale=1,color=ink)=>at(x,y,scale,line('M-7 0l5 5 10-11',color,3))
const shine=(x,y,scale=1)=>at(x,y,scale,line('M-4 -10l-2-7M5 -9l6-5M10 0h7',ink,2.5))

// Tons por eixo. Os motivos têm silhuetas próprias, independentes da cor.
function series(paper,tint){
 return (id,label,draw)=>{
   artLabels093[id]=label
   art[id]={paper,tint,draw}
 }
}
const language=series('#f9edda','#f2d7af')
const maths=series('#e6eff9','#c8dff2')
const nature=series('#e9f2dc','#cbe3b7')
const society=series('#fbe7df','#f6cbbb')
const technology=series('#dff3ef','#bce5df')
const law=series('#ebebfa','#d5d6f1')
const management=series('#f8efd4','#f1dda5')
const finance=series('#dfefe5','#bde1cc')
const civic=series('#f6e7ed','#eccbdb')
const service=series('#e0edf0','#bcdce4')

const fields=[
 'M33 122C18 77 66 46 112 48S194 2 246 54C290 98 261 154 225 166S58 183 33 122Z',
 'M45 76C61 21 126 16 167 49C209 82 249 33 267 98S206 184 145 161C84 138 24 148 45 76Z',
 'M31 115C51 65 81 75 109 45C153 -1 247 30 266 85C286 143 226 174 174 154C98 125 4 178 31 115Z',
 'M47 110C35 54 92 28 143 42C192 55 212 16 252 55C292 94 261 166 214 155C135 137 64 192 47 110Z'
]
export function artPaper093(id){
 return typeof id==='string'?art[id]?.paper||'transparent':'transparent'
}
export function art093(id){
 const scene=typeof id==='string'&&art[id]
 if(!scene)return ''
 const {draw,paper,tint}=scene
 const field=fields[(id.charCodeAt(id.length-1)+id.length)%fields.length]
 return `<svg xmlns="http://www.w3.org/2000/svg" width="300" height="200" viewBox="0 0 300 200" preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false" stroke-linecap="round" stroke-linejoin="round">${r(0,0,300,200,paper,0,no)}${flat(field,tint)}${draw()}</svg>`
}

// Contornos e recortes compartilhados entre naturezas-mortas.
function paper(f=white){
 return p('M-40-54H20L40-34V54H-40Z',f)+p('M20-54V-34H40Z',sand)
}
function leafSheet(f=white){
 return paper(f)+rule(-27,-33,32)+ribs(-27,-17,4,53,10,navy)+rule(-27,31,23,sea)
}
function bound(f=deep){
 return r(-43,-53,83,112,f,6)+r(-42,39,79,16,white,7)+
 line('M-32 46H35',amber,1.6)+r(-43,-57,83,98,f,5)+line('M-29-56V40')+
 line('M-42-40h13M-42 24h13',sun,4)+p('M9 47v20l7-6 7 6V47',coral,ink,1.6)
}
function book(cover=deep){
 const left=p('M0-32Q-27-53-77-40V37Q-36 25 0 46Z',white)+
 flat('M-1-30Q-8-34-17-36L-10 39L-1 44Z',sand)+
 line('M-63-24Q-36-30-16-19M-63-11Q-36-17-16-6M-63 2Q-36-4-16 7M-63 15Q-45 11-33 15',deep,2.3)
 return p('M-85-34H85V47Q48 38 7 53H-7Q-48 38-85 47Z',cover)+
 p('M-81-34H81V41Q44 33 0 48Q-44 33-81 41Z',sand)+left+mirror(left)+
 line('M0-32V45',ink,2.5)+p('M38-43v29l8-7 8 7V-44Z',coral,ink,1.8)
}
function pencil(f=sun){
 return p('M-8 39V-48Q-8-53-3-53H3Q8-53 8-48V39L0 59Z',f)+
 p('M-8 39H8L0 59Z',sand,ink,1.6)+flat('M-4 50H4L0 59Z',ink)+
 line('M-2-32V35',white,2.5)+line('M5-32V35',amber,2)+
 r(-8,-43,16,10,foam,0,ink,1.6)+line('M-6-49H6',coral,5)
}
function mag(accent=sea,inside=''){
 return line('M20 20L53 53',ink,17)+line('M24 24L52 52',accent,11)+
 line('M31 31L44 44',white,2)+c(0,0,35,accent)+c(0,0,28,sky,ink,1.6)+inside+
 line('M-21 -8Q-17-18-5-22',white,4)
}
function bubble(f=white){
 return p('M-38-14Q-38-26-26-26H26Q38-26 38-14V7Q38 19 26 19H-8L-25 33L-23 19H-26Q-38 19-38 7Z',f)+
 many(3,i=>c(i*13-13,-3,3.3,f===deep?white:ink,no))
}
function folder(f=sun){
 return p('M-62 43V-37Q-62-43-56-43H-18L-7-31H48Q55-31 55-24V43Z',f)+
 r(-52,-26,100,50,white,2)+r(-45,-20,96,35,sky,2)+
 p('M-62 43L-52-9Q-51-14-46-14H60Q65-14 64-9L55 43Z',f)+
 r(-38,0,36,13,white,3,ink,1.5)
}
function chatCard(f=white){
 return r(-28,-19,56,38,f,5)+ribs(-18,-7,2,36)
}
language('I','Livro aberto com lápis e cartões de leitura',()=>
 shadow(145,164,108)+at(95,55,1.18,chatCard(blue),-16)+at(167,53,1.1,chatCard(sun),11)+
 at(138,110,1.08,book())+at(235,100,1.17,pencil(),23))
language('D01','Gramática com marcador, cartões e lápis',()=>
 shadow(153,169,98)+at(201,66,1.24,chatCard(white),16)+at(207,112,1.15,chatCard(mint),6)+
 at(119,98,1.1,bound()+r(-18,-33,47,39,white,3)+ribs(-10,-24,3,31,8,navy),-12)+
 at(184,109,1.29,pencil(),34))
language('D02','Lupa sobre um trecho destacado',()=>
 shadow(148,170,84)+at(131,97,1.23,paper()+rule(-27,-35,34)+ribs(-27,-21,3,55)+
 r(-30,5,60,12,sun,2,no)+rule(-26,10,50)+ribs(-27,25,2,55),-9)+
 at(175,105,1.16,mag(deep,r(-25,-7,50,14,sun,3,no)+rule(-21,-2,42)+rule(-17,-14,34)+rule(-17,11,34)),-7)+shine(212,62))
function spines(colors=[sea,sun,coral,navy]){
 return colors.map((f,i)=>at(i*20,0,1,r(0,-65-i%2*9,20,65+i%2*9,f,3)+
 line('M4-55H16M4-14H16',white,3)+line('M4-9H16',ink,1.8))).join('')
}
function quill(){
 return p('M-15-9H15L23 4V23H-23V4Z',deep)+r(-15,-15,30,8,sea,2)+line('M-15 7V13',white,3)+
 p('M0-15Q-15-52 19-72L25-64L27-78Q43-87 57-91Q60-62 49-48L39-47L44-42Q33-25 0-15Z',white)+
 flat('M2-17L54-87Q48-65 35-52L40-51Q28-33 2-17',sand)+line('M-3-12Q17-43 44-73')
}
language('D03','Pena e tinteiro diante de uma estante',()=>
 shadow(145,169,116)+r(55,48,136,114,brown,4)+r(64,56,118,97,sand,2)+at(68,149,1.06,spines())+
 at(173,149,1,spines([mint]),-14)+r(47,151,153,12,coral,3)+at(205,140,1.18,quill(),-7))
language('D04','Correspondência de trabalho e documento padronizado',()=>
 shadow(150,165,95)+p('M66 89L146 30L226 89V159H66Z',amber)+
 at(145,88,1.13,leafSheet(),-6)+p('M66 89L146 137L226 89V159H66Z',sun)+
 p('M66 159L128 121Q146 109 164 121L226 159Z',sand)+
 at(238,104,.99,pencil(sea),19))
language('D05','Caderno espiral, planejamento e revisão a lápis',()=>
 shadow(152,164,112)+at(203,67,1.22,chatCard(sun),12)+at(201,123,1.22,chatCard(blue),-7)+
 at(117,98,1.14,r(-49,-53,96,110,deep,6)+r(-45,-56,87,108,white,5)+
 many(6,i=>r(-54,i*16-45,16,6,sky,3,ink,1.7))+ribs(-28,-39,3,55)+ribs(-28,-4,3,55)+
 check(-18,31,1.2,sea)+rule(-2,29,21,sea),-6)+at(171,105,1.25,pencil(coral),25))
language('D06','Escuta e leitura de uma conversa em inglês',()=>
 shadow(151,158,100)+at(102,80,1.31,chatCard(white),-9)+at(134,120,.86,book(navy),4)+
 at(201,88,1,line('M-46 5V-4A46 46 0 0 1 46-4V5',ink,13)+
 line('M-46 5V-4A46 46 0 0 1 46-4V5',sun,7)+
 r(-54,-4,21,43,deep,9)+r(33,-4,21,43,deep,9)+
 r(-56,6,9,21,mint,4)+r(48,6,9,21,mint,4)+at(0,7,.74,bubble(white)),15))
language('D07','Conversa sobre uma leitura em espanhol',()=>
 shadow(141,168,99)+at(83,165,.83,spines([navy,coral,sun,deep]))+
 at(98,110,1.08,bubble(deep),-9)+at(168,62,1.46,mirror(bubble(white)),7)+
 at(217,128,.68,bound(coral)+r(-17,-33,43,24,sand,3),15))


// Quantidades e formas.
function ruler(f=sun){
 return r(-76,-15,152,30,f,3)+many(19,i=>line('M'+(i*8-72)+' -14v'+(i%3?7:13),ink,1.7))+
 c(-68,8,2.5,sand,ink,1.3)+line('M-54 8H69',white,2)
}
function cube(f=sea,g=mint){
 return p('M-32-18L0-36L32-18V18L0 36L-32 18Z',f)+
 p('M-32-18L0-36L32-18L0 0Z',g,ink,1.9)+
 flat('M-30-15L-1 1V34L-30 17Z',white)+line('M0 0V36')
}
function lensBall(f=coral){
 return c(0,0,26,f)+flat('M-24 4Q3 30 24-8Q29 12 9 23Q-16 30-24 4',ink)+
 line('M-16-6Q-13-16-5-17',white,4)
}
function halfDisk(){
 return c(0,0,46,white)+p('M0-46A46 46 0 0 1 0 46Z',coral)+
 p('M0-46A46 46 0 0 0-46 0H0Z',sea)+line('M-46 0H46')
}
function board(w=154,h=102){
 return r(-w/2+3,-h/2+5,w,h,deep,7)+r(-w/2,-h/2,w,h,white,7)
}
function calc(){
 return r(-40,-56,80,117,deep,9)+r(-40,-59,80,114,sea,9)+
 r(-31,-49,62,27,foam,4)+line('M-24-39l5-5M-15-35l7-8',white,3)+
 many(4,i=>many(i===3?2:3,j=>r(j*21-29,i*16-12,16,i===2&&j===2?27:11,
  j===2?sun:i===3?sky:white,3,ink,1.6)))
}
function coin(f=sun){
 return c(0,4,24,amber)+c(0,0,24,f)+c(0,0,17,f,ink,1.7)+
 line('M-13-13Q-7-19 1-18',white,2.3)+p('M-6 0L0-10L6 0L0 10Z',amber,ink,1.2)
}
function die(){
 return r(-24,-24,48,48,sand,9)+r(-24,-26,48,45,white,9)+
 [[-12,-15],[12,8],[0,-3],[12,-15],[-12,8]].map(([x,y])=>c(x,y,3.5,ink,no)).join('')
}
function bars(values,w=18,gap=6){
 return values.map((n,i)=>r(i*(w+gap),-n,w,n,[sea,sun,blue,coral,deep][i],2)).join('')
}
function grid(cols,rows,u=14,v=13,fill=white){
 return r(0,0,cols*u,rows*v,fill,2)+
 many(cols-1,i=>line(`M${(i+1)*u} 0v${rows*v}`,ink,1.3))+
 many(rows-1,i=>line(`M0 ${(i+1)*v}h${cols*u}`,ink,1.3))
}
maths('II','Esfera, cubo e régua em perspectiva',()=>
 shadow(152,165,119)+at(118,93,1.58,cube(navy,blue))+
 at(196,102,1.2,lensBall())+at(157,146,1.26,ruler(),-9))
maths('D08','Unidades empilhadas, quatro partes iguais e régua',()=>
 shadow(153,164,114)+at(188,86,1.13,halfDisk(),9)+
 at(97,102,.83,cube(navy,blue))+at(97,72,.83,cube(sea,mint))+at(71,117,.83,cube(coral,sand))+
 at(122,117,.83,cube(sea,mint))+at(148,151,1.25,ruler(),-6))
maths('D09','Compasso de desenho e sólido no plano',()=>
 shadow(151,164,110)+at(68,54,1,grid(7,5,16,17,sky),-5)+
 line('M92 44V139M66 112H180',navy,3)+at(95,129,.94,cube(navy,blue))+
 e(214,148,49,10,no,sea)+at(201,90,1.1,p('M-8-39L-36 55L-26 44L1-25L29 47L36 55L9-38Z',sun)+
 line('M-26 14H25',ink,3)+r(-5,-56,10,21,deep)+c(0,-37,12,white)+c(0,-37,4,sea)+r(23,21,8,22,coral,2),4))
maths('D10','Agrupamento de formas e grade de relações',()=>
 shadow(146,157,104)+at(124,94,1,board(146,110),-8)+
 line('M92 75L143 67L153 120L102 128Z',navy,3)+c(92,75,16,sea)+c(143,67,16,mint)+
 p('M102 108L120 138H84Z',coral)+p('M153 99L171 130H135Z',sun)+
 at(200,102,1,grid(3,3,24,22)+r(0,0,72,22,blue,2)+
 check(36,33,.8,deep)+c(12,55,5,coral)+check(60,55,.8,deep),6))
function pieces(){
 return p('M-56 0V-39H-27C-36-63-3-65-13-39H0V-13C-20-20-20 9 0 0V39H-56V12C-32 20-33-12-56 0Z',sea)+
 p('M0-39H22C16-19 45-19 37-39H56V39H28C36 15 8 15 15 39H0V0C-20 9-20-20 0-13Z',sun)+
 line('M-44-29h8M45 28h-6',white,3)
}
maths('D11','Sequência de formas e duas peças complementares',()=>
 shadow(151,164,96)+at(107,119,1.03,pieces(),-9)+
 at(208,128,.58,pieces(),25)+c(106,42,13,coral)+p('M147 27L162 53H132Z',sun)+
 r(178,28,25,25,blue,4)+c(232,41,13,coral))
maths('D12','Calculadora de bolso, moedas e variação de saldo',()=>
 shadow(151,164,105)+at(174,86,1.04,board(108,91)+
 line('M-37 22L-11-5L12 5L38-24',sea,5)+line('M20-23H38V-5',deep,4),7)+
 at(108,99,1.08,calc(),-11)+at(173,138,1,coin(),-17)+at(219,129,1.26,coin(),14))
function marble(f,tri){
 return c(0,0,17,f)+ (tri?p('M0-8L8 6H-8Z',white,ink,1.6):c(0,0,6,white,ink,1.6))
}
maths('D13','Urna de bolas com marcas diferentes e dado',()=>
 shadow(147,162,100)+p('M74 46H190L204 75V145Q204 158 192 158H72Q60 158 60 145V75Z',sky)+
 r(70,36,124,15,sea,6)+line('M92 42H172',white,3)+
 [[86,130],[122,130],[158,130],[104,99],[140,99],[176,99]].map(([x,y],i)=>at(x,y,1,marble(i%2?sun:coral,i%2))).join('')+
 line('M70 79V107M189 65L193 73',white,5)+at(219,131,1.24,die(),12))
maths('D14','Barras de alturas diferentes e série de marcadores',()=>
 shadow(146,163,107)+at(161,38,1,r(-74,-11,148,22,white,11)+
 many(8,i=>c(i*18-63,0,4,[sea,sea,sun,sun,sun,coral,deep,deep][i],ink,1.5)))+
 at(65,155,1,bars([40,82,60,94,26],26,9))+line('M52 156H242',ink,4))
maths('D15','Lente sobre uma parte da população observada',()=>
 shadow(146,160,117)+at(129,95,1,board(164,112)+
 many(5,j=>many(7,i=>c(i*22-66,j*20-40,6,(i+j)%3?mint:coral,ink,1.5))),-5)+
 at(186,88,1.28,mag(deep,at(-10,-10,1,c(0,0,7,mint)+c(20,0,7,mint)+c(0,20,7,mint)+c(20,20,7,coral))),7))
maths('D16','Painel de dados com tabela e gráfico',()=>
 shadow(150,165,106)+at(150,98,1,board(209,126)+r(-104,-63,208,23,navy,6)+
 many(3,i=>c(i*10-90,-51,2.5,white,no))+at(-89,-19,1,grid(3,4,23,16,sky))+
 at(-86,-16,1,many(4,i=>r(1,i*16,13,10,[sea,sun,blue,coral][i],2,no)))+
 at(-4,44,1,bars([25,57,37,72],17,8))+line('M-10 45H94',ink,3)))


// Observação científica e ambientes.
function leaf(f=sea){
 return p('M-25 21Q-55-23 24-50Q64 9-25 21Z',f)+
 flat('M-24 19Q2-10 23-46Q17 12-24 19',mint)+
 line('M-35 36L17-37M-13 5L-15-13M-5-5L13-7M-2-10L-4-25M6-22L20-23')
}
function crystal(f=blue){
 return p('M-21 25L-20-20L-2-42L19-23L21 25Z',f)+
 p('M-20-20L-2-42L19-23L-4-10Z',white,ink,1.5)+
 p('M-4-10L19-23L21 25H0Z',sky,ink,1.5)+line('M-14-11V13',white,3)
}
function tree(f=sea){
 return p('M-29-9Q-50-30-27-48Q-27-71-7-74Q14-83 22-59Q48-50 35-28Q47-6 21-2Q-5 9-29-9Z',f)+
 flat('M-25-8Q9-3 18-63Q19-55 23-55Q43-45 32-27Q41-4 12-4Q-4-1-25-8',deep)+
 line('M0-38V30M0-20L-15-34M0-11L13-22',ink,7)+
 line('M-2-38V29M-1-19L-16-34M-1-11L12-22',sun,2.5)+
 line('M-21-47Q-18-65-5-66',white,3)
}
function cloud(f=white){
 return p('M-27 12Q-39-2-21-7C-19-25 2-28 8-12Q25-16 23-5Q41 0 30 12Z',f,ink,2)
}
const water=()=>p('M-42 6Q-28-4-17 3T6 4T28 4Q42 8 45 3',no,navy,2.5)
nature('III','Observação de uma folha e cristais',()=>
 shadow(143,160,110)+at(102,102,1.26,leaf(),-6)+at(164,130,.91,crystal(),-9)+
 at(212,119,1.06,crystal(),12)+at(165,77,1.12,mag(deep,at(2,6,.43,leaf())),9))
nature('D17','Caderno de campo com amostra mineral e lupa',()=>
 shadow(151,155,108)+at(131,105,1.1,book(navy),-5)+at(88,74,.88,crystal(sun),-17)+
 at(179,80,1.2,mag(sea,at(0,6,.5,crystal())),10)+shine(222,42))
nature('D18','Esfera na rampa e relógio de medição',()=>
 shadow(147,163,108)+p('M47 151L210 77V151Z',sand)+
 p('M103 140L196 98V140Z',white)+p('M42 146L210 68L215 79L47 157Z',sun)+
 at(138,71,1.12,lensBall(blue))+line('M93 85l-21 9M105 74L86 83',sea,2.5)+
 at(220,130,1.04,r(-6,-44,12,17,blue,2)+r(-12,-47,24,9,deep,3)+
 c(0,0,33,sea)+c(0,0,26,white,ink,1.7)+line('M-20 0h3M0-20v3M20 0h-3M0 20v-3')+
 line('M0-12V0l11 6',ink,3)+c(0,0,3,coral,ink,1.5),13))
function flask(){
 return p('M-14-52H14V-13L42 37Q48 50 32 50H-32Q-48 50-42 37L-14-13Z',white)+
 flat('M-21 6Q-10 1 8 8T22 6L40 39Q43 47 31 47H-31Q-43 47-40 39Z',sea)+
 r(-14,-61,28,14,coral,2)+r(-18,-51,36,8,sky,2)+line('M-8-37V-15L-26 18',white,4)+
 line('M-18 8h8M-24 20h10M-30 32h12',ink,1.9)+c(13,29,5,mint,no)+c(20,19,3,white,no)
}
nature('D19','Dois frascos fechados e modelo de molécula',()=>
 shadow(149,164,115)+at(188,104,.96,r(-28,-32,56,84,white,22)+r(-18,-51,36,25,white,4)+r(-21,-63,42,21,deep,3)+
 r(-24,-14,48,62,blue,17,no)+r(-28,-8,56,40,sand,5)+line('M-13 0V22',white,3))+
 at(107,103,1.13,flask())+line('M155 68L183 37L230 65',ink,9)+
 line('M155 68L183 37L230 65',white,4)+c(155,68,11,sun)+c(183,37,16,coral)+c(230,65,13,sun))
function cell(){
 return p('M-33-11Q-4-49 27-24Q49-7 28 19Q8 43-22 26Q-52 11-33-11Z',mint)+
 p('M-28-7Q0-41 25-19Q41-6 23 16Q7 36-19 21Q-43 11-28-7Z',foam,sea,2)+
 c(8,-5,12,lilac)+c(11,-6,4,navy,no)+c(-15,-6,5,sun,ink,1.6)+
 line('M-21 8Q-20 17-9 17M6 19q7-1 11-6',sea,4)
}
nature('D20','Folha com nervuras e detalhe celular estilizado',()=>
 shadow(142,164,99)+at(116,101,1.42,leaf(),-19)+at(190,88,1.28,mag(deep,at(0,0,.61,cell())),5)+
 at(106,129,.7,leaf(mint),57))
nature('D21','Árvore, margem de rio e mata ao fundo',()=>
 shadow(144,163,118)+c(180,65,33,sun)+at(228,51,.74,cloud())+
 p('M42 129Q84 57 121 103Q159 115 180 96Q232 63 261 123V136H42Z',mint)+
 p('M39 133Q96 95 152 119T261 116L269 144Q211 181 96 155L41 148Z',sea)+
 p('M146 118Q196 119 169 133T254 151Q233 175 142 161Q101 150 138 135T146 118',sky)+
 at(91,110,1.13,tree())+at(211,116,.68,tree(mint))+at(197,147,.54,water())+at(161,138,.36,water())+
 line('M54 151h58M68 159h32',deep,3))
nature('D22','Sabonete, dispenser e toalhas dobradas',()=>
 shadow(146,164,115)+r(115,99,137,55,sun,11)+r(125,107,125,38,sand,8)+
 line('M146 126H247')+r(127,76,110,31,blue,8)+line('M151 81V101M159 81V101',white,3)+
 r(85,41,14,32,white,2)+p('M67 73H117Q131 73 131 93V145Q131 156 122 156H63Q54 156 54 145V93Q54 73 67 73Z',sea)+
 r(57,96,71,42,white,2)+p('M93 103Q75 120 86 128Q94 135 102 128Q111 120 93 103Z',blue,ink,1.8)+
 r(72,58,40,18,mint,4)+p('M95 45H56L49 51L42 43L52 35H105V45Z',deep)+
 r(141,124,85,35,coral,17)+r(141,117,85,31,sand,16)+e(184,132,22,7,no,amber,1.6)+
 c(160,49,13,sky)+c(190,61,6,white)+c(181,31,4,white,deep,1.8))


// Patrimônio, orientação, debate. As paisagens são cenários inventados.
// Não há fronteiras políticas, escala ou pretensão de uso cartográfico.
function scroll(){
 return p('M-44-52H36Q49-52 47-41L30 44H-47L-26-38H-42Z',sand)+
 p('M-26-38Q-24-53-34-52Q-45-53-45-38Z',sun)+
 p('M-48 47Q-62 47-56 31H23Q18 47 31 47Z',coral)+
 ribs(-18,-27,5,43,10,brown)+c(4,18,10,sun,ink,1.7)+line('M-2 18h11',white,2.3)
}
function dwelling(f=white){
 return r(-26,-16,52,54,f,1)+p('M-32-16L0-35L32-16Z',coral)+
 r(-7,12,14,26,deep,6)+r(-18,-7,10,12,blue,2)+r(8,-7,10,12,blue,2)
}
function building(){
 return r(-60,-22,120,65,sand,1)+p('M-71-24L0-58L71-24Z',white)+
 p('M-44-30L0-49L44-30Z',sun,ink,1.6)+r(-68,-24,136,11,sky,1)+
 many(4,i=>at(i*31-47,0,1,r(-8,-12,16,52,white,1)+r(-11,-13,22,7,sky,1)+
 line('M-2 0V31',amber,1.8)+r(-10,35,20,7,sky,1)))+
 r(-67,42,134,8,white,2)+r(-74,50,148,9,sky,2)
}
function globe(){
 return c(0,0,56,sky)+e(0,0,28,56,no,navy,1.6)+
 line('M-55 0H55M-47-30Q0-16 47-30M-47 30Q0 16 47 30M0-56V56',navy,1.7)+
 line('M-32-34Q-23-43-12-44',white,4)
}
function compass(){
 return c(0,-37,8,no,ink,3)+c(0,0,37,sun)+c(0,0,30,white)+
 many(8,i=>at(0,0,1,line('M0-29V-23'),i*45))+
 p('M0-25L9 0L0 25L-9 0Z',deep)+p('M0-25L9 0H-9Z',coral)+c(0,0,3.6,sand,ink,1.7)
}
function streetPlan(){
 return p('M-70-42L-26-52L25-41L70-51V40L25 51L-26 39L-70 51Z',white)+
 flat('M-68-40L-43-46L-21-26L-34 2L-68-9Z',mint)+
 flat('M24-39L68-49V2L33-5L18-18Z',sun)+
 line('M-66 25L-30 14L-7-2L28 11L63 19',blue,9)+line('M-42-41L-20-25L-39 17M-12 37L-5 14L25 1L44-25L68-18',sea,3)+
 line('M-26-51V39M25-41V50',ink,1.6)
}
function pin(f=coral){
 return p('M0 29C-4 20-21 2-21-10A21 21 0 0 1 21-10C21 2 4 20 0 29Z',f)+c(0,-10,8,white)
}
// Variações de retrato com traços simples para boa leitura em miniatura.
const skin=['#f8bf8c','#b96d4c','#e69b6b','#975741','#e7aa7e']
function person(i,shirt=sea,glasses=false){
 const face=skin[i],hair=[deep,ink,'#eef1e6',ink,brown][i]
 const back=[
  p('M-25-13V-28Q-22-57 7-53Q28-51 26-19L31 7L-28 4Z',hair),
  c(-16,-39,15,hair)+r(-25,-48,49,51,hair,18),
  p('M-24-22Q-33-39-16-49Q-4-58 26-46L24-11Z',hair),
  p('M-24-14Q-38-24-30-35Q-34-52-15-52Q-8-65 6-54Q22-57 23-48Q38-47 31-31Q37-18 17-13Z',hair),
  p('M-28 5Q-29-13-25-34Q-21-55 3-53Q31-52 27-14Q27-1 31 7Z',hair)
 ][i]
 const fringe=[
  p('M-23-23Q-33-48-4-51Q21-49 23-27L12-38Q-5-26-23-23Z',hair,ink,1.6),
  p('M-23-19Q-27-50 2-50Q31-48 20-26Q5-28-8-40Z',hair,ink,1.6),
  p('M-24-22Q-32-54 5-53L27-48L15-36Q-5-29-17-36Z',hair,ink,1.6),
  p('M-23-21Q-25-51-4-45L19-43L20-32Q8-29 2-36Q-7-27-18-34Z',hair,ink,1.6),
  p('M-26-18Q-30-53 1-51Q27-52 24-24Q12-19 4-39Q-12-28-26-18Z',hair,ink,1.6)
 ][i]
 return back+p('M-38 44V28Q-37 5-11 3H11Q38 6 38 28V44Q0 52-38 44Z',shirt)+
 p('M-9-7V5Q0 22 10 5V-7Z',face)+
 p('M-21-26Q-21-42 0-42Q19-42 20-26V-16Q18 2 1 3Q-18 3-21-15Z',face)+fringe+
 c(-6,-22,1.8,'#11262b',no)+c(12,-22,1.8,'#11262b',no)+line('M4-19l2 4H3M0-9q4 3 8-1','#11262b',1.6)+
 (glasses?c(-6,-22,6,no,i===3?sand:ink,1.8)+c(12,-22,6,no,i===3?sand:ink,1.8)+line('M0-22H6M-12-22h-8'):'')+
 line('M-24 29v15M24 29v15',ink,2)+
 (i%2?line('M-13 5L0 21L13 5',white,3):line('M-13 5Q0 27 13 5',white,3))
}
society('IV','Plano de ruas e manuscrito enrolado',()=>
 shadow(141,161,120)+at(124,98,1.1,streetPlan(),-6)+at(98,70,.86,pin(sun))+at(212,107,1.17,scroll(),5))
society('D23','Coluna clássica, pergaminho e ampulheta',()=>
 shadow(150,165,122)+r(62,58,39,93,white,2)+r(51,40,61,11,white,1)+r(48,34,67,8,sand,2)+
 r(56,51,51,12,sand,3)+many(3,i=>r(70+i*10,70,4,68,sky,2,no))+
 r(55,145,53,14,sand,3)+r(50,155,64,8,white,2)+at(187,97,1.21,scroll(),4)+
 at(131,130,.83,p('M-25-33Q-23-9-5 0Q-23 12-25 33H25Q22 12 5 0Q23-9 25-33Z',white)+
 flat('M-18-22H18L1-1H-1ZM-21 31Q0 1 21 31Z',sun)+
 r(-30,-39,60,10,deep,2)+r(-30,29,60,10,deep,2)))
society('D24','Casario, colinas e documento histórico',()=>
 shadow(153,154,108)+c(139,64,31,sun)+p('M47 116Q117-17 163 105Q207 49 248 112V136H47Z',mint)+
 at(81,109,1.14,dwelling(white))+at(145,99,1.39,dwelling(sand))+line('M40 153H258',deep,4)+
 at(218,119,.95,scroll(),12)+at(59,49,.53,cloud()))
society('D25','Globo terrestre e bússola de orientação',()=>
 shadow(145,163,100)+r(106,135,16,25,amber,3)+r(77,154,75,11,sun,3)+
 at(115,93,.85,line('M0-69A69 69 0 1 0 0 69M0-73V73',ink,4)+globe(),23)+
 at(207,119,1.19,compass(),20))
society('D26','Contorno conceitual do Brasil e paisagem de campos',()=>
 shadow(151,166,107)+c(212,63,30,sun)+
 p('M68 43L80 42L92 46L101 39L96 30L111 33L121 26L126 39L137 45L153 43L163 30L170 42L165 48L178 52L190 52L198 57L207 55L222 65L239 68L241 78L234 88L218 101L215 120L206 132L186 138L177 146L175 158L158 180L138 166L151 151L147 139L134 135L131 122L119 117L115 105L103 103L91 95L81 96L78 91L63 93L64 87L49 80L57 68L70 64L73 53Z',sea)+
 p('M31 144Q63 110 94 131Q124 115 154 143L135 159H31Z',mint)+
 at(67,134,.84,tree())+at(102,135,.6,tree(mint))+line('M23 159H136M39 166H96',deep,3)+at(228,138,.75,water()))
society('D27','Praça com chafariz, árvores e mapa da cidade',()=>
 shadow(148,164,122)+at(193,96,1.04,streetPlan(),-8)+at(204,71,.85,pin())+
 at(68,114,1.1,tree())+r(102,129,16,27,sand,2)+
 p('M76 124H144Q141 141 110 141Q79 141 76 124Z',sky)+
 line('M110 119Q106 84 86 105M110 119Q119 79 133 104M110 90V82',navy,4)+
 r(65,152,91,11,sky,4)+line('M43 164H183',deep,3))
society('D28','Duas perspectivas em diálogo e livro aberto',()=>
 shadow(145,163,116)+at(85,105,1.05,person(2,navy,true))+at(210,105,1.02,mirror(person(1,sea)))+
 at(147,135,.73,book(),3)+at(146,51,.99,bubble(sun),-3))
society('D29','Jornal dobrado com globo ao fundo',()=>
 shadow(150,160,111)+at(170,83,1.02,globe(),12)+
 at(141,122,1,p('M-79-26H78V28Q78 39 68 39H-79Z',sand)+
 p('M-79-42H58V31Q58 39 68 39H-79Z',white)+
 r(-68,-31,113,8,deep,1,no)+r(-68,-15,47,43,sky,2)+
 line('M-65 17L-50 0L-28 21',navy,3)+c(-35,-5,5,sun,ink,1.5)+ribs(-10,-12,5,53),-6))
society('D30','Participantes de uma ação comunitária em uma horta',()=>
 shadow(148,162,120)+at(88,93,1.05,person(3,navy))+at(207,98,.96,mirror(person(2,coral,true)))+
 r(89,120,118,41,brown,5)+line('M91 137h113',ink,2.5)+r(84,115,126,13,sand,4)+
 line('M139 115l12-19',deep,4)+at(151,100,.66,leaf(),19)+at(136,99,.48,mirror(leaf(mint)),-20)+
 line('M215 132L194 140L182 127',ink,14)+line('M215 132L194 140L182 127',skin[2],10)+
 at(80,121,.72,p('M-26-10H19L14 22H-20ZM19-2L42-18L49-10L16 14Z',sun)+line('M-26-5Q-57 8-19 15',deep,5),3)+
 line('M72 143L56 137L53 124',ink,14)+line('M72 143L56 137L53 124',skin[3],10))


// Ferramentas digitais sem marcas nem capturas de produtos.
function monitor(body,screen=sky){
 return p('M-18 39L-24 67H24L18 39Z',blue)+r(-41,64,82,8,white,4)+
 r(-81,-53,162,108,deep,9)+r(-72,-44,144,82,screen,4,ink,2)+
 c(0,46,3,white,no)+body
}
function tablet(){
 return r(-24,-43,48,86,navy,8)+r(-19,-31,38,61,white,3)+c(0,36,3,sky,no)+
 line('M-7-37H7',white,2.5)
}
function laptop(body){
 return r(-60,-40,120,76,deep,7)+r(-52,-31,104,60,sky,3)+body+
 p('M-73 35H73Q72 46 61 46H-61Q-72 46-73 35Z',white)+line('M-13 40H13',sea,3)
}
function pane(f,body){
 return r(-52,-36,104,72,white,4)+r(-52,-36,104,17,f,3)+
 many(3,i=>c(i*8-43,-28,2,ink,no))+body
}
function rack(){
 return r(-42,-42,84,84,deep,1)+
 many(3,i=>at(0,i*28-28,1,p('M-42-12H42V8Q41 24 0 24Q-41 24-42 8Z',i===1?mint:sea)+
 c(28,6,3.4,white,no)+line('M-31 7l9 2',white,2.4)))+
 e(0,-41,42,13,foam)+e(0,-41,30,6,no,sea,1.6)
}
function lockShield(f=sea){
 return p('M-47-34Q-21-38 0-54Q21-38 47-34L46-8Q45 35 0 57Q-45 35-46-8Z',f)+
 p('M-36-26Q-18-30 0-41Q18-30 36-26L35-9Q35 24 0 43Q-35 24-35-9Z',white)+
 p('M-14 2V-12A14 14 0 0 1 14-12V2H6V-12A6 6 0 0 0-6-12V2Z',blue)+
 r(-21,-3,42,28,sun,4)+c(0,8,4,ink,no)+line('M0 12V17',ink,4)
}
technology('V','Computador e dispositivo móvel conectados',()=>
 shadow(150,163,131)+at(105,91,.96,monitor(at(0,-1,1.36,cloud(white))))+
 line('M105 105V112H220V91',ink,3.4)+at(221,108,1.31,tablet()+check(0,0,1.3,sea),7)+
 c(105,109,5,sun)+c(164,111,6,coral))
technology('D31','Monitor, teclado e mouse',()=>
 shadow(145,166,123)+line('M207 109Q248 94 242 128',ink,2.4)+at(134,87,1.04,monitor(
 p('M-70 28L-32-14L6 22L31-6L70 31V36H-70Z',sea,ink,2)+
 c(42,-22,10,sun,ink,1.8)))+
 p('M56 137H205L216 167H47Z',white)+many(2,j=>many(13,i=>r(61+i*11,142+j*8,8,5,navy,1,no)))+
 r(102,158,55,4,ink,2,no)+
 at(242,145,.9,r(-15,-22,30,44,white,15)+r(-3,-16,6,12,sun,2,ink,1.6),-6))
technology('D32','Janelas sobrepostas e uma pasta de arquivos',()=>
 shadow(148,161,115)+at(125,85,1.27,pane(blue,ribs(-38,-6,3,37,10,navy)),-6)+
 at(176,100,1.24,pane(mint,ribs(-40,-5,3,55)),5)+at(210,130,.91,folder(sun),-7)+
 p('M63 117L108 131L91 138L101 157L92 162L82 143L70 155Z',white))
technology('D33','Planilha, documento e anotação compartilhada',()=>
 shadow(142,159,115)+at(105,94,.98,leafSheet(),-10)+
 at(183,84,1.08,pane(mint,at(-39,-10,1,grid(4,3,20,12,sky))+r(-19,2,20,12,sun,0)),4)+
 at(141,133,.92,bubble(deep),-2)+at(213,118,.78,pencil(coral),35))
technology('D34','Nuvem com três dispositivos conectados',()=>
 shadow(151,167,117)+line('M70 129V91H229V118M150 56V132',deep,3)+
 c(150,91,6,sun)+c(70,91,5,white)+c(229,91,5,coral)+
 at(150,53,1.69,cloud())+at(69,137,.65,laptop(at(0,3,.6,cloud(white))))+
 at(151,136,.76,rack())+at(232,133,.83,tablet()+check(0,0,1.3,sea),8))
technology('D35','Escudo com cadeado, chave e documento protegido',()=>
 shadow(161,161,113)+at(180,91,1.14,leafSheet(),13)+at(109,106,1.15,lockShield())+
 at(205,139,1,p('M-26-7H49V12H39V3H31V15H20V7H-26Z',sun)+c(-24,0,22,sun)+
 c(-27,0,9,white)+line('M-3-2H43',white,2.8),-23))
technology('D36','Dados e atendimento digital conectados em rede',()=>
 shadow(144,161,119)+at(97,98,1.07,rack(),-4)+
 line('M132 74L158 54L176 104L140 122L132 74L176 104L214 62',navy,3)+
 c(158,54,8,white)+c(176,104,7,sun)+c(140,122,7,coral)+c(132,74,6,mint)+
 at(220,100,1.38,tablet()+at(0,-2,.52,hall())+rule(-10,19,20,sea),7))


// Instituições e processos. Objetos de cena sem identificação de um órgão.
function hall(){
 return p('M-28-13L0-26L28-13Z',sun)+r(-26,-13,52,6,sky,1)+
 many(3,i=>r(i*17-21,-7,8,25,white,1))+r(-28,18,56,7,blue,1)
}
function scales(){
 const pan=line('M-23 12L0-35L23 12')+p('M-25 12H25Q21 33 0 33Q-22 33-25 12Z',sun)+
 line('M-16 18H15',white,2.4)
 return p('M-5-45H5L8 42H-8Z',sea)+line('M-54-35H54',ink,5)+
 at(-50,0,1,pan)+at(50,0,1,pan)+c(0,-35,11,sun)+c(0,-35,4,deep,no)+
 p('M-13 39H13L18 46H-18Z',sea)+r(-32,46,64,8,deep,3)
}
function stamp(){
 return p('M-23 15H-12Q-7 1-17-19Q-26-46 0-46Q26-46 17-19Q9 1 13 15H23Z',sea)+
 line('M-12-29q0-10 10-10',white,3)+r(-36,11,72,18,sun,5)+r(-34,29,68,7,deep,2)
}
function seal(){
 return p('M-11 2L-18 29L-7 25L-2 32L3 8L10 29L15 21L23 22L11 0Z',coral,ink,1.7)+
 c(0,0,18,sun)+c(0,0,11,sand,ink,1.6)
}
function clause(){
 return paper()+rule(-25,-31,31,deep)+ribs(-25,-16,4,49)+
 line('M-23 37Q-1 17-7 33Q-6 26 2 32L9 29',navy,2.4)+
 line('M-27 42H23',ink,1.6)
}
function agenda(){
 return r(-59,-39,118,89,deep,6)+r(-59,-45,118,90,white,6)+r(-59,-45,118,21,coral,4)+
 many(4,i=>r(i*28-45,-53,7,17,mint,3,ink,1.7))+
 many(3,j=>many(5,i=>r(i*20-48,j*18-16,15,12,i===2&&j===1?sun:sky,2,no)))+
 check(0,8,1)
}
function helmet(){
 return p('M-48 16Q-43-33 0-33Q46-33 49 16Z',sun)+r(-57,12,114,13,sun,6)+
 p('M-9 4L-12-30Q-11-37 0-37Q12-37 12-30L9 4',sand)+
 line('M-34 1L-28-15M34 1L28-15',amber,4)+r(-25,3,50,9,sun,2)
}
law('VI','Balança de dois pratos e documento normativo',()=>
 shadow(155,163,114)+at(89,93,1.08,leafSheet(),-9)+at(192,100,1.04,scales()))
law('D37','Livro de fundamentos constitucionais e edifício público',()=>
 shadow(148,164,116)+at(176,94,1.05,building())+
 at(96,109,1.01,bound(navy)+r(-19,-39,48,61,blue,3)+at(5,-8,.62,hall()),-9))
law('D38','Ato administrativo com carimbo e registro',()=>
 shadow(148,158,112)+at(156,106,1.02,r(-94,-49,165,101,navy,6)+
 r(-87,-55,156,99,white,3)+ribs(-70,-40,6,54,11)+r(6,-39,46,34,sky,3)+
 rule(6,24,42,sea),-6)+at(155,125,.78,seal(),-4)+at(223,89,1.14,stamp(),15))
law('D39','Balança sobre livro jurídico e folha de análise',()=>
 shadow(152,162,116)+at(91,85,.92,leafSheet(),-13)+
 r(66,134,174,30,deep,7)+r(72,140,158,18,white,9)+line('M86 149H218',amber,1.8)+
 p('M101 149v24l9-7 9 7v-24Z',coral)+at(192,81,.96,scales()))
law('D40','Pasta de processo e etapas de tramitação',()=>
 shadow(150,163,117)+line('M67 55H220',navy,4)+c(67,55,13,white)+c(141,55,13,sun)+c(220,55,13,white)+
 at(122,121,1.06,folder(blue),-3)+at(212,123,.87,paper()+ribs(-27,-29,4,41)+
 at(8,24,.92,c(0,0,15,mint)+check(0,0,1.1)),10))
law('D41','Pessoas apresentando uma carta de direitos',()=>
 shadow(149,163,115)+at(85,100,1.11,person(1,lilac))+at(216,100,1.05,mirror(person(4,navy,true)))+
 at(151,108,1.09,paper()+p('M-2-19C9-43 37-17-2 5C-44-21-15-42-2-19Z',coral)+ribs(-25,15,3,48))+
 at(105,134,1,r(-7,-14,16,30,skin[1],7)+line('M2-5H9M3 2H9',brown,1.5),-20)+
 at(196,130,1,r(-8,-13,16,30,skin[4],7)+line('M-8-4H-1M-8 3H-1',brown,1.5),14))
law('D42','Contrato com selo, pasta e caneta',()=>
 shadow(152,159,120)+at(113,107,1.23,folder(blue),-7)+
 at(174,100,1.18,clause()+at(25,18,.72,seal()),8)+
 at(232,96,1.12,p('M-6-43H6V34L0 52L-6 34Z',deep)+p('M-6 34H6L0 52Z',sun)+
 line('M-6-33H6M-6-24H6',white,2)+r(4,-42,5,31,sun,2,ink,1.5),21))
law('D43','Capacete de trabalho, calendário e ficha de registro',()=>
 shadow(150,164,120)+at(95,90,.9,leafSheet(),-10)+at(186,94,1.13,agenda(),8)+
 at(103,137,1.08,helmet()))
law('D44','Comprovante de arrecadação e calculadora',()=>
 shadow(146,162,117)+at(116,98,1.23,p('M-41-52H41V52L30 45L20 52L10 45L0 52L-10 45L-20 52L-30 45L-41 52Z',white)+
 at(0,-24,.76,hall())+line('M-27 2H27',deep,2)+ribs(-27,11,3,27,9)+ribs(11,11,3,17,9),-9)+
 at(199,106,1.03,calc(),10)+at(160,144,.99,coin(),-8))
function binder(f=deep){
 return r(-18,-61,36,121,f,4)+r(-11,-52,22,53,white,3)+
 line('M-5-41H5M-5-32H5',navy,2)+c(0,27,9,white)+c(0,27,4,ink,no)+
 line('M-12 48H12',white,2)
}
law('D45','Regulamentos em fichários e pasta de legislação',()=>
 shadow(151,164,116)+at(78,97,1,binder(navy))+at(116,97,1,binder(coral))+
 at(167,96,1,binder(sea),-12)+at(208,130,.93,folder(sun),-5))


// Organização, logística e serviços comunitários.
function gear(f=mint){
 const spoke=p('M-9-24L-7-34H7L9-24',f)
 return many(8,i=>at(0,0,1,spoke,i*45))+c(0,0,26,f)+
 many(8,i=>at(0,0,1,line('M-6-25H6',f,4),i*45))+
 c(0,0,12,white)+c(0,0,6,sky,ink,1.8)
}
function checklist(){
 return r(-45,-54,90,113,deep,7)+r(-38,-46,76,98,white,2)+
 r(-22,-61,44,19,sky,3)+c(0,-52,4,deep,no)+
 many(3,i=>at(0,i*26-25,1,r(-28,-7,14,14,i===2?sand:mint,2)+
 (i===2?'':check(-20,-3,.98,ink))+rule(-5,-5,34)+rule(-5,4,22,sea)))
}
function box(f=sand){
 return p('M-31-24L-24-33H23L31-24V26H-31Z',f)+
 p('M-31-24H31L23-33H-24Z',sun)+
 p('M-7-33L-9-24V-7H9V-24L7-33Z',coral,ink,1.8)+
 r(-23,6,21,12,white,2,ink,1.6)+line('M-19 12H-7',deep,1.8)
}
function counter(f=sea){
 return r(-65,-5,130,44,f,4)+r(-70,-15,140,14,sand,4)+r(-28,8,56,19,foam,3)
}
function counterGuest(){
 // Perfil de quem fala ao balcão. A roda aparece de lado, com aro para as mãos.
 return p('M-21 3Q-36-37-18-51Q-7-60 9-48Q22-42 19-16L24-9L0-2Z',deep)+
 p('M-4-44Q21-48 18-29L23-21H17Q17-9 5-11V1L-9-1L-9-27Z',skin[0])+
 p('M-17-33Q-12-56 6-50L15-46Q2-27-14-26Z',deep,deep)+
 c(12,-30,1.7,ink,no)+line('M9-17q3 2 6 0',brown,1.6)+
 p('M-11-4Q8-7 11 14L13 30H-17L-22 8Q-22-1-11-4Z',coral)+
 p('M-18 23H27Q38 22 38 33L42 56H27L22 40H-10Z',navy)+
 line('M-27-2L-21 32H21L27 53H50',ink,6)+c(-15,39,28,white)+c(-15,39,20,blue)+
 line('M-35 39H5M-15 19V59M-29 25L0 54M0 25L-29 54',white,2)+
 c(-15,39,5,ink)+c(24,58,8,ink)+c(24,58,4,white,no)+
 line('M-3 6L7 15L32 3',ink,12)+line('M-3 6L7 15L32 3',skin[0],8)
}
management('VII','Quadro de planejamento em reunião de equipe',()=>
 shadow(150,162,124)+at(156,84,1,board(146,102)+
 line('M-48-19H48M0-20V21H44',deep,4)+r(-58,-30,23,23,mint)+r(-12,-30,23,23,sun)+
 r(35,-30,23,23,coral)+r(30,10,28,22,blue))+
 at(74,114,.97,person(3,sea))+at(219,118,.91,mirror(person(0,coral,true))))
management('D46','Plano de trabalho com engrenagens e colaborador',()=>
 shadow(145,162,116)+at(105,93,1.02,checklist(),-6)+at(197,100,1.13,mirror(person(3,blue,true)))+
 at(157,127,1.16,gear(sun))+at(113,146,.77,gear(mint),19))
management('D47','Órgão público e divisão de responsabilidades',()=>
 shadow(150,166,116)+at(150,64,1.58,hall())+
 line('M150 105V148M69 145V120H231V145',navy,4)+
 c(150,120,6,sun)+at(69,152,.87,chatCard(mint))+at(150,152,.87,chatCard(white))+at(231,152,.87,chatCard(blue)))
management('D48','Conversa entre três profissionais da equipe',()=>
 shadow(147,162,120)+at(72,111,1,person(0,coral,true))+at(223,107,1.08,mirror(person(1,sea)))+
 at(149,122,1.02,person(2,navy))+at(104,48,.78,bubble(white),-4)+at(188,42,.78,mirror(bubble(sun)),5))
management('D49','Prateleira com caixas e controle de estoque',()=>
 shadow(143,163,128)+r(48,35,154,126,deep,3)+r(57,43,136,104,foam,1)+
 many(2,j=>many(2,i=>at(91+i*68,76+j*55,.84,box(i===j?sand:sun))))+
 r(43,98,164,10,mint,3)+r(43,153,164,10,mint,3)+at(221,115,.89,checklist(),9))
management('D50','Gaveteiro de arquivos com pastas suspensas',()=>
 shadow(148,166,106)+p('M72 45L108 28H232V149L199 166H72Z',deep)+
 r(72,45,128,121,sea,2)+many(2,i=>at(136,129+i*23,1,r(-56,-8,112,19,mint,2)+r(-18,-3,36,6,white,2,ink,1.7)))+
 r(80,54,112,61,ink,2)+p('M80 59L49 81V135L80 111ZM192 59L163 81V135L192 111Z',white)+
 at(133,79,.79,folder(blue))+at(119,88,.82,folder(sun))+at(106,99,.85,folder(coral))+
 r(49,83,114,54,sea,3)+r(84,95,44,17,white,3)+line('M88 125H124',ink,4))
management('D51','Pessoa em cadeira de rodas atendida em balcão baixo',()=>
 shadow(148,168,119)+at(202,85,.92,mirror(person(1,sea,true)))+at(197,121,1,counter(blue))+
 at(89,94,1.09,counterGuest())+at(144,43,.72,mirror(bubble(white)),7)+
 at(151,96,.44,chatCard(sun),-8))
management('D52','Cronograma de atividades e lista de verificação',()=>
 shadow(149,163,118)+at(137,97,1,board(179,121)+
 r(-89,-60,178,24,sea,4)+many(4,i=>r(i*44-71,-66,9,16,sky,3))+
 many(6,i=>line('M'+(i*26-66)+' -25V48',blue,1.4))+
 r(-76,-21,68,16,sun)+r(-42,5,79,16,mint)+r(11,30,64,16,coral))+
 at(217,114,.94,checklist(),8))


// Registros de valores, governança e proteção.
function exchange(){
 return p('M-44-9Q-32-34-3-34H15V-48L42-25L15-2V-15H-4Q-28-15-44-9Z',sea)+
 p('M44 9Q32 34 3 34H-15V48L-42 25L-15 2V15H4Q28 15 44 9Z',sun)
}
function ledger(){
 return r(-75,-50,150,109,deep,6)+r(-70,-54,139,106,white,4)+
 line('M0-52V51',deep,3)+r(-60,-44,48,15,blue,2)+r(11,-44,48,15,sun,2)+
 many(2,i=>ribs(-59+70*i,-19,5,45,11))+line('M-58 42H-15M14 42H58',sea,2)
}
function shop(){
 return r(-53,-20,106,69,sand,2)+r(-39,8,43,26,sky,3)+r(15,5,26,44,deep,2)+
 many(5,i=>at(-48+i*24,0,1,p('M-10-39H10L12-10Q12 8 0 8Q-12 8-12-10Z',i%2?white:coral)))+
 line('M-35 29L-21 15M-18 28L-6 16',white,3)+c(34,29,2.6,sun,no)+r(-58,46,116,8,sea,2)
}
finance('VIII','Registros, moedas e gráfico de planejamento',()=>
 shadow(145,164,115)+at(121,94,1.03,ledger(),-5)+
 at(167,126,.98,bars([50,93,65],23,7))+at(202,140,1.11,coin(),5)+at(162,144,.91,coin(),-17))
finance('D53','Mercado de bairro e troca de valores',()=>
 shadow(149,158,120)+at(102,92,1.09,shop())+
 at(213,76,.91,exchange(),-11)+at(149,135,.95,coin(),-9)+at(186,139,1.08,coin(),9))
finance('D54','Livro de contas em duas colunas e calculadora',()=>
 shadow(151,164,125)+at(175,98,1.01,ledger(),8)+at(94,107,.97,calc(),-11))
finance('D55','Registro patrimonial com prédio e bem inventariado',()=>
 shadow(142,161,117)+at(96,85,1.09,paper()+at(0,-15,.85,hall())+ribs(-24,21,3,45),-6)+
 at(193,95,.85,building())+at(152,137,1.08,box())+
 r(190,145,67,17,sun,3)+r(190,127,67,17,mint,3)+
 r(203,131,54,8,white,2,ink,1.4)+r(203,150,54,8,white,2,ink,1.4))
finance('D56','Calendário de execução e plano orçamentário',()=>
 shadow(150,165,119)+at(111,87,1.07,agenda(),-9)+
 at(197,104,1.1,paper()+rule(-28,-34,35)+at(-28,12,1,bars([18,26,32],13,7))+
 ribs(-26,23,2,52),8)+at(109,139,.96,coin(),7))
finance('D57','Lupa de auditoria e lista de evidências',()=>
 shadow(147,164,108)+at(172,83,.86,grid(3,4,31,21,sky),7)+at(109,100,1.12,checklist(),-8)+
 at(175,106,1.1,mag(navy,check(1,3,1.86,deep)),-3))

civic('IX','Comunidade, participação e documento aberto',()=>
 shadow(148,164,119)+at(150,84,1,person(2,blue,true))+
 at(72,114,.91,person(1,coral))+at(225,112,.93,mirror(person(0,sea)))+
 at(151,125,.69,clause(),6))
civic('D58','Decisão documentada com critérios em equilíbrio',()=>
 shadow(149,162,115)+at(132,93,1.19,paper()+at(0,-8,.43,scales())+ribs(-27,26,2,55),-8)+
 at(204,111,1.08,p('M0-45L41-31V5Q41 28 0 49Q-41 28-41 5V-31Z',sea)+
 check(0,0,2.6,white),9))
civic('D59','Parque urbano junto a um serviço comunitário',()=>
 shadow(146,163,118)+c(177,59,30,sun)+at(128,52,.73,cloud())+
 many(3,i=>at(123+i*42,0,1,r(-19,64+i*10,38,85-i*10,[sky,blue,sky][i],3)+
 many(2,j=>r(-11+j*15,72+i*10,8,14,white,2,ink,1.6))))+
 at(77,114,1.17,tree())+at(203,121,.86,dwelling(sand))+at(130,143,.48,leaf(),9)+
 r(52,149,198,15,mint,5)+at(238,125,.76,tree(mint)))

service('X','Atendimento comunitário, diálogo e proteção',()=>
 shadow(150,162,125)+at(73,100,1.02,person(3,sea,true))+at(224,102,1,mirror(person(2,blue)))+
 at(148,52,.99,bubble(white))+at(151,123,.68,lockShield(navy)))
service('D60','Serviço de proteção à comunidade e instituição pública',()=>
 shadow(150,165,116)+at(113,92,1.08,building())+
 at(224,115,.86,person(4,navy))+at(170,124,.8,person(1,sea,true))+
 at(99,131,.79,p('M0-49L44-34V-3Q44 28 0 51Q-44 28-44-3V-34Z',deep)+
 p('M0-37L32-25V-1Q32 20 0 38Q-32 20-32-1V-25Z',mint)+check(0,-4,1.9),12))
Object.freeze(artLabels093)