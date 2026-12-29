// Vinheta original desenhada localmente, sem rede nem animações.
export function landscape(el) {
 if(!el)return
 const ctx=el.getContext('2d'),W=800,H=440
 el.width=W;el.height=H
 let salt=417
 const rand=()=>{salt=salt*16807%2147483647;return salt/2147483647}
 const sky=ctx.createLinearGradient(0,0,0,H)
 sky.addColorStop(0,'#b3d3c3');sky.addColorStop(.54,'#f1dfb4');sky.addColorStop(1,'#ffcb91')
 ctx.fillStyle=sky;ctx.fillRect(0,0,W,H)
 const line=(points,color,weight=1,fill=false)=>{
  ctx.strokeStyle=color;ctx.lineWidth=weight;ctx.fillStyle=color;ctx.beginPath()
  for(const [i,[x,y]] of points.entries()) i?ctx.lineTo(x,y):ctx.moveTo(x,y)
  fill?ctx.fill():ctx.stroke()
 }
 ctx.fillStyle='#ffe393';ctx.beginPath();ctx.arc(548,141,74,0,Math.PI*2);ctx.fill()
 for(let i=0;i<22;i++){
  const x=rand()*800,y=rand()*155+24,w=rand()*70+12
  line([[x,y],[x+w,y],[x+w*.78,y-2],[x+w*.3,y-1]],'#ffffe944',1,true)
 }
 for(const [x,y,w] of [[412,104,22],[450,82,17],[383,74,13],[470,114,11]]){
  ctx.beginPath();ctx.moveTo(x-w/2,y-4);ctx.quadraticCurveTo(x-3,y-4,x,y)
  ctx.quadraticCurveTo(x+4,y-6,x+w/2,y-6);ctx.strokeStyle='#285246';ctx.lineWidth=1.8;ctx.stroke()
 }
 function hill(knots,color,wave=3){
   const pts=[]
   for(let k=1;k<knots.length;k++){
    const [x,y]=knots[k-1],[a,b]=knots[k]
    for(let i=x;i<a;i+=3)pts.push([i,y+(b-y)*(i-x)/(a-x)+wave*(rand()-.5)+wave*Math.sin(i/9)/3])
   }
   line([[0,H],...pts,[W,H]],color,1,true)
 }
 hill([[0,193],[134,115],[216,175],[303,130],[369,179],[472,126],[555,183],[647,124],[720,166],[800,129]],'#87a998',7)
 hill([[0,158],[133,206],[275,144],[381,227],[475,181],[515,200],[569,178],[652,225],[800,160]],'#608b7c',6)
 hill([[0,278],[130,224],[225,245],[298,204],[380,245],[435,232],[503,208],[590,155],[620,145],[671,180],[735,209],[800,197]],'#3b7162',5)
 line([[614,148],[614,59]],'#154237',3)
 line([[615,59],[637,57],[659,66],[683,65],[674,80],[687,96],[662,98],[634,89],[615,92]],'#df6136',1,true)
 hill([[0,255],[122,251],[244,262],[352,319],[438,305],[513,259],[627,242],[800,170]],'#245848',5)
 hill([[0,370],[161,309],[250,342],[353,345],[431,320],[545,279],[661,266],[747,226],[800,228]],'#144737',3)
 ctx.beginPath();ctx.moveTo(336,440);ctx.bezierCurveTo(406,331,705,300,597,263);ctx.bezierCurveTo(452,215,611,197,614,146)
 ctx.bezierCurveTo(626,195,481,214,615,256);ctx.bezierCurveTo(766,310,470,369,456,440);ctx.fillStyle='#e1c18c';ctx.fill()
 function tree(x,y,h,color){
   line([[x,y],[x,y-h]],color,Math.max(1,h*.04))
   for(let i=0;i<6;i++){
    const w=h*(.075+i*.021),b=y-h*(.60-i*.103)
    line([[x-w,b],[x,b-h*(.4+i*.012)],[x+w,b],[x,b-w*.27]],color,1,true)
   }
 }
 for(let i=0;i<36;i++){const x=rand()*160+645;tree(x,293-(x-645)*.35,18+rand()*46,'#174c3b')}
 for(let i=0;i<16;i++){let x=rand()*140+240;tree(x,359+(x-300)*.2,35+rand()*83,'#134536')}
 hill([[0,315],[142,304],[298,343],[407,409],[424,440],[480,440],[631,364],[800,276]],'#10382e',6)
 for(const [x,y,h] of [[750,356,238],[789,335,165],[690,375,130],[623,395,76],[324,414,94],[266,382,160]])tree(x,y,h,'#10382e')
 const pixels=ctx.getImageData(0,0,W,H)
 for(let i=0;i<pixels.data.length;i+=4){
  const v=(rand()-.5)*17
  for(let j=0;j<3;j++)pixels.data[i+j]+=v
 }
 ctx.putImageData(pixels,0,0)
}
