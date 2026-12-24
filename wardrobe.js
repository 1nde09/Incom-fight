// The corner stays on the gloves. The garment and its trim follow the athlete.
export const kits=[
 ['핀스트라이프 야구복','#f3eee3','#12213e','#cd182f','16','ACE'],
 ['빙하 돌격복','#10264e','#0c1633','#65e6ff','01','FROST'],
 ['파워리프팅 싱글렛','#191823','#292332','#ffb121','88','POWER'],
 ['바시티 재킷','#59218a','#28103c','#ffb93e','03','SIDE'],
 ['아카데미 니트','#164941','#12252e','#ffe0a6','π','MATH'],
 ['천하장사 샅바','#91201c','#212130','#ffce71','力','JANGSA'],
 ['궤도 실험복','#142042','#10172e','#30f5cb','E','LAB'],
 ['원정 투수복','#be1027','#eee6d9','#fff2cc','24','PITCH'],
 ['사막의 로브','#efe0be','#134848','#c58b33','08','DUNE'],
 ['윙어 축구복','#91defb','#11233f','#ffffff','11','WING'],
 ['포켓 후디','#e0e4e8','#303442','#fb5925','10','CLUB']
]
export const longSock=[true,false,false,false,true,false,false,true,false,true,false]
const cache=new Map()
export function textile(id,part){
 const key=id*3+part
 if(cache.has(key))return cache.get(key)
 const cn=document.createElement('canvas')
 cn.width=part===2?256:512;cn.height=cn.width
 const c=cn.getContext('2d'),[,base,dark,trim,no,tag]=kits[id]
 c.scale(cn.width/512,cn.height/512)
 const box=(x,y,w,h,color)=>{c.fillStyle=color;c.fillRect(x,y,w,h)}
 const line=(d,col,w)=>{c.lineWidth=w;c.strokeStyle=col;c.stroke(new Path2D(d))}
 const patch=(d,col)=>{c.fillStyle=col;c.fill(new Path2D(d))}
 const dot=(x,y,r,col)=>{c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,7);c.fill()}
 const text=(s,x,y,sz,col,out,w=320)=>{
   c.textAlign='center';c.font='900 '+sz+'px Arial,sans-serif'
   c.lineJoin='round'
   if(out){c.lineWidth=sz*.085;c.strokeStyle=out;c.strokeText(s,x,y,w)}
   c.fillStyle=col;c.fillText(s,x,y,w)
 }
 const navy='#111a32',milk='#fff6e9'
 const stripe=(x,w,col)=>box(x,0,w,512,col)
 const band=(y,h,col)=>box(0,y,512,h,col)
 const pin=()=>{for(let x=-12;x<540;x+=44)line('M'+x+' 0q-12 290 4 512','#213058b0',4)}
 box(0,0,512,512,part===1?dark:base)
 if(part===1){
   // Side panels on shorts, facing out on each leg.
   const contrast=id===7?base:trim
   if(id===0||id===7){if(id===0){box(0,0,512,512,base);pin()}stripe(143,28,contrast);stripe(179,9,navy)}
   if(id===1||id===6)for(let k=0;k<4;k++)patch('M50 '+(145+k*59)+'l188 92 141 -104 -137 139Z',k===2?trim:'#346488')
   if(id===2){stripe(177,44,trim);stripe(232,9,trim);text('POWER',275,390,61,milk,navy)}
   if(id===3||id===4||id===9){
     for(let x=112;x<180;x+=25)stripe(x,13,id===9?base:trim)
     text(no,298,341,164,milk,navy,152)
   }
   if(id===5){
     for(let r=70;r<270;r+=34){c.beginPath();c.arc(247,400,r,3.3,6.15);c.strokeStyle='#ae3640';c.lineWidth=12;c.stroke()}
     line('M175 0L277 558',base,87);line('M212 0L314 558',trim,7)
   }
   if(id===8){for(let j=-1;j<6;j++)line('M220 '+(90*j)+'l58 45 -58 45 -58 -45Z',trim,10)}
   if(id===10){line('M143 16L151 500','#939aa5',6);patch('M168 149H340V349L251 389 168 349Z','#52576a');box(155,156,198,40,'#818598');box(296,165,29,44,trim)}
   band(446,12,contrast);band(472,5,milk)
 }else if(part===2){
   if(id===3)box(0,0,512,512,milk)
   if(id===0)pin()
   if(id===2||id===5||id===8)stripe(163,170,dark)
   if(id===1||id===6)for(let i=0;i<3;i++)line('M60 '+(140+i*65)+'l196 100 196 -100',trim,16)
   if(id===9)for(let x=180;x<330;x+=49)stripe(x,24,navy)
   if(id===7||id===4||id===3){band(335,36,dark);band(386,14,trim)}
   if(id===10){line('M280 0V512','#fff',8);box(198,210,144,105,navy);text('IC',270,292,78,milk)}
   band(440,38,id===0?navy:trim)
 }else{
   switch(id){
    case 0: case 7:
     if(!id)pin()
     line('M70 0Q315 61 415 132V512',navy,33)
     line('M70 0Q315 61 415 132V512',milk,10)
     for(let y=160;y<500;y+=75)dot(413,y,8,milk)
     c.save();c.translate(275,286);c.rotate(-.19);c.transform(1,0,-.2,1,0,0)
     text(tag,0,0,97,id?milk:navy,id?navy:milk,246);c.restore()
     text(no,290,407,119,id?milk:trim,navy,149);break
    case 1:
     for(let j=0;j<6;j++)patch('M0 '+(j*76)+'l210 140 340 -212 -335 276Z',['#87dbff','#2478a8','#396195'][j%3])
     patch('M222 164l91 18 -14 118 -79 81 -70 -85 -14 -115Z',navy)
     for(let j=0;j<3;j++){c.save();c.translate(220,258);c.rotate(j*Math.PI/3);box(-7,-61,14,122,trim);c.restore()}break
    case 2:
     stripe(94,44,trim);stripe(383,44,trim)
     text(tag,260,287,86,trim,navy);band(378,80,'#543421');band(392,5,'#fcc884');band(442,5,'#fcc884')
     for(let x=108;x<430;x+=44)dot(x,418,8,navy);break
    case 3:
     for(let y of [45,420,458])band(y,18,trim)
     stripe(391,15,milk);for(let y=130;y<420;y+=74)dot(385,y,9,trim)
     text('D',250,332,208,trim,milk);line('M95 389l83 -72',milk,17);break
    case 4:
     for(let y=0;y<500;y+=167)for(let x=0;x<530;x+=132){
       patch('M'+x+' '+y+'l66 83 -66 83 -66 -83Z','#316761')
       line('M'+x+' '+(y-65)+'l66 83 -66 83 -66 -83Z','#ffedbc73',4)}
     line('M31 0L363 196 475 0',milk,68);line('M31 0L363 196 475 0',dark,33)
     text('π',253,345,160,trim,dark);break
    case 5:
     for(let x=0;x<600;x+=36)line('M'+x+' 0l-210 512','#c55c39',4)
     line('M20 -50L441 540',dark,121);line('M20 -50L441 540',trim,89);line('M20 -50L441 540','#ae2920',67)
     dot(264,270,88,trim);dot(264,270,76,'#77161b');text('力',264,314,117,milk);break
    case 6:
     for(let x=0;x<512;x+=40){stripe(x,2,'#49bacc47');band(x,2,'#49bacc47')}
     for(let j=0;j<3;j++){c.beginPath();c.ellipse(256,241,137,56,j*Math.PI/3,0,7);c.lineWidth=9;c.strokeStyle=trim;c.stroke()}
     dot(256,241,26,'#fd9740');text('E=mc²',254,447,73,milk);break
    case 8:
     line('M50 -45L393 309 600 100',dark,90);line('M50 -45L393 309 600 100',trim,53)
     for(let x=0;x<530;x+=64)patch('M'+x+' 354l32 39 -32 39 -32 -39Z',dark)
     band(447,62,dark);band(461,9,trim);break
    case 9:
     for(let x=0;x<520;x+=160)stripe(x,80,milk)
     band(39,22,navy);text('11',261,368,216,navy,milk,221);break
    case 10:
     patch('M100 511L146 369 407 369 480 511Z','#aeb5c5')
     line('M141 470L196 385M428 470L375 385','#fafafa',9)
     for(let x of [298,367]){line('M'+x+' 10q-24 118 -6 203',navy,11);box(x-12,193,18,35,trim)}
     text('INCOM',255,329,91,navy,null,274);break
   }
 }
 // Baked stitch, fold shading and soft specular thread. No per-frame pixel work.
 for(let y=0;y<512;y+=6)for(let x=(y%12);x<512;x+=10){box(x,y,4,2,'#00001416');box(x+1,y+2,4,1,'#ffffff18')}
 for(let j=0;j<4;j++){
   let y=330+j*38
   patch('M20 '+y+'q80 -15 193 28Q110 '+y+' 20 '+(y+34)+'Z','#0f142326')
 }
 const g=c.createLinearGradient(0,0,512,0)
 ;['#00041d90','#060c2519','#ffffff16','#15152e15','#000817a2'].forEach((v,i)=>g.addColorStop(i/4,v))
 box(0,0,512,512,g)
 cache.set(key,cn)
 return cn
}

// Draw the selected athlete's uniform under the existing portrait at menu scale.
export function fitPortrait(art,n,right){
 if(!art||typeof Path2D==='undefined')return
 const canvas=art.querySelector('canvas')||document.createElement('canvas')
 if(canvas.dataset.kit===String(n))return
 canvas.dataset.kit=n
 canvas.width=800;canvas.height=1520
 const c=canvas.getContext('2d'),[,base,dark,trim]=kits[n]
 c.scale(2,2)
 const path=d=>new Path2D(d)
 const gradient=(x,y,a,b,...colors)=>{
   let g=c.createLinearGradient(x,y,a,b)
   colors.forEach((col,i)=>g.addColorStop(i/(colors.length-1),col));return g
 }
 const draw=(d,fill,stroke,w=2)=>{
   if(fill){c.fillStyle=fill;c.fill(path(d))}
   if(stroke){c.strokeStyle=stroke;c.lineWidth=w;c.stroke(path(d))}
 }
 const width=[1,1.13,1.17,1.04,.9,1.15,.93,1.02,1.04,.9,1.06][n]
 c.translate(200,0);c.scale(width,1);c.translate(-200,0)
 draw('M130 213Q154 310 68 323L90 416H329L306 336Q251 308 266 213Z',gradient(109,330,276,245,'#744035','#d8956e','#682e26','#301a1c'))
 const top='M-70 760V430Q-49 348 111 305Q184 374 286 320Q423 344 477 449V760Z'
 c.save();c.clip(path(top))
 c.fillStyle=base;c.fillRect(-80,300,580,480)
 if(right){c.save();c.translate(400,0);c.scale(-1,1)}
 c.drawImage(textile(n,0),-48,300,504,502)
 if(right)c.restore()
 const shoulder='M-20 309Q116 342 72 563L-70 564V336Z'
 c.save();c.clip(path(shoulder));c.drawImage(textile(n,2),-76,311,188,281);c.restore()
 draw(shoulder,null,'#0a112a55',3)
 draw('M7 327Q183 497 385 353L390 434Q246 479 132 411Z','#ffffff18')
 draw('M-30 499Q169 439 348 471L191 478 288 491 41 486Z','#11122222')
 draw('M399 333Q329 354 392 543L470 555V362Z','#05061745')
 c.fillStyle=gradient(-25,0,447,0,'#0308207a','#03082709','#ffffff09','#03082166');c.fillRect(-80,300,580,480)
 draw('M80 294Q185 398 316 309',null,dark,34)
 draw('M80 299Q185 403 316 314',null,trim,6)
 c.restore()
 if(n===10)draw('M75 324Q29 211 146 269Q111 316 218 369Q88 354 75 324Z',gradient(94,246,94,365,'#455265','#eef3fa','#8c91ab'))
 art.append(canvas)
}
