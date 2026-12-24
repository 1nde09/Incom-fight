import {textile,kits,longSock} from './wardrobe.js'
import {path,linear,palettes,crest,cover as atlas,young as seoFace,team,front,siheon,jin,jiwon,minseung,duo,sponsor} from './gear.js'
// Project the live 3D rig into cel-shaded shapes on software-rendered devices.

export const stands=new Image()
stands.fetchPriority='low'
stands.src='stands.webp'
const stadium=new Image()
stadium.fetchPriority='low'
stadium.src='stadium.webp'
const pi=Math.PI,ink='#080b19'
// Rigid, bone-mounted character portraits sampled from the game's existing cover atlas.
const heads=[
 new Path2D('M132 335Q143 299 128 228L136 182 124 191 142 164 126 171 157 146 140 149 172 132 161 132Q175 111 212 113L205 99 218 106 237 90 231 103 283 84 270 92 342 93 322 96 377 112 370 116 407 133 402 135 428 155 417 153Q448 183 451 217L443 209 440 251 433 239 422 264 419 250 418 279Q426 288 409 306L397 326Q391 356 366 391L338 436Q330 448 314 443L278 424 206 371 175 337Z'),
 new Path2D('M1246 282Q1223 188 1287 151L1321 117 1310 139Q1341 86 1410 86L1390 82Q1513 67 1572 137L1562 120Q1616 173 1613 235L1607 216 1612 272 1604 264 1619 326 1570 329 1527 373 1453 413Q1400 457 1351 442Q1318 424 1297 342L1286 343Q1266 340 1260 310L1265 292Z')
]
function portrait(c,id,blink,open){
 const unit=.082
 c.save()
 c.translate(id?1.3:1.4,0)
 c.scale(id?-unit:unit,unit)
 c.rotate(id?.025:-.324)
 c.translate(id?-1445:-275,id?-267:-270)
 c.strokeStyle='#0b0819';c.lineWidth=10;c.stroke(heads[id])
 c.clip(heads[id]);c.drawImage(atlas,0,0)
 if(blink){
   const lid=id?'M1350 271Q1359 234 1403 240L1364 273Z M1292 287L1310 279 1315 294 1298 307Z':'M308 249L349 244 359 285 320 270Z M384 300L401 294 409 309 396 320Z'
   path(c,lid,id?'#a85e49':'#bf795c')
   path(c,id?'M1352 265Q1373 260 1397 245 M1294 301L1311 290':'M311 251Q333 269 354 274 M386 304L402 315',null,'#200f1b',5)
 }
 if(open){
   const lip=id?[1345,364,-.26]:[341,371,.32]
   c.translate(lip[0],lip[1]);c.rotate(lip[2])
   c.fillStyle='#330e1a';c.beginPath();c.ellipse(0,0,19,open*15,0,0,pi*2);c.fill()
   path(c,'M-15 0Q-10 -12 15 -3L10 0Z','#fff1df')
 }
 c.restore()
}
function glove(c,id,far){
 const [deep,dark,accent,light,white]=palettes[id]
 const leather=linear(c,-8,-7,6,6,'#516384','#141d31','#080b15','#30364b','#040614')
 path(c,'M-9 2Q-10 -4 -6 -8L1 -10Q8 -10 10 -4L10 2Q9 7 4 8L-4 8Z',leather,ink,.82)
 const pad=linear(c,-2,-10,2,4,light,accent,dark,deep)
 path(c,'M-8 -3Q-5 -11 3 -10L6 -8 6 1Q2 5 -6 4Z',pad,ink,.52)
 for(let i=0;i<4;i++){
   c.save();c.translate(4.7+i*.53,-8.1+i*3.37);c.rotate(-.19+i*.035)
   path(c,'M-1 -.8Q2 -1.9 4 0L4 2 0 3 -1 2Z',far?'#c17d5f':pad,ink,.55)
   path(c,'M-.9 -.6Q2 -1.3 3.7 0L1 .2Z',far?'#ffcc9c':light)
   c.restore()
 }
 path(c,'M-7 0Q-8 -5 -3 -7L2 -9 -3 -6Z M-4 2L1 -4 0 -1 3 -3 -1 2Z',white)
 path(c,'M-8 4Q-5 7 4 6L1 8 -6 7Z M4 -7L5 1',null,'#ffffff84',.44)
 path(c,'M-4 5Q-2 1 3 2L6 5Q1 9 -4 7Z',leather,ink,.47)
 path(c,'M-3 5Q0 2 3 3',null,accent,.75)
}
function boot(c,n){
 const [,deep,dark,trim]=kits[n],accent=n===9?"#ffc221":trim,light="#f5f4ed"
 path(c,'M-8 -9L4 -11 8 -5Q12 -2 16 -2Q20 -1 19 5Q14 9 1 7L-8 7Z',linear(c,0,-11,0,8,'#687593','#101b33','#090e1e','#2d3b53','#080914'),ink,1)
 path(c,'M-8 3Q1 6 10 4L19 2 19 6Q14 9 2 7L-8 7Z',linear(c,-7,3,18,6,deep,accent,dark,light),ink,.45)
 path(c,'M-7 1L-6 -5 0 -3 10 0 5 1 -1 -1 3 3Z',accent)
 path(c,'M-8 3Q7 6 18 2 M-6 -7Q0 -6 5 -9',null,'#cfdeea',.55)
 for(let j=0;j<4;j++)path(c,'M'+(j*1.55)+' '+(-7.3+j*1.5)+'l4 -1.5',null,'#b1c4db',.74)
 for(let j=0;j<9;j++)path(c,'M'+(-7+j*2.8)+' 7l.72 -1.6',null,ink,.49)
}
function bat(c,a,b,r,grad){
 const length=Math.hypot(a[0]-b[0],a[1]-b[1])
 c.save();c.translate(...a);c.rotate(Math.atan2(b[1]-a[1],b[0]-a[0]));c.scale(length,r)
 c.beginPath();c.moveTo(0,-.64);c.lineTo(.034,-.64);c.lineTo(.043,-.4)
 c.bezierCurveTo(.52,-.4,.48,-1,.93,-1)
 c.bezierCurveTo(1.03,-1,1.03,1,.93,1)
 c.bezierCurveTo(.48,1,.52,.4,.043,.4);c.lineTo(.034,.64);c.lineTo(0,.64);c.closePath()
 c.fillStyle=grad(0,-1,0,1,['#ac4f0c','#ffedb6','#ffc133','#da6015','#55131a'])
 c.fill();c.clip()
 c.fillStyle='#11182c';c.fillRect(.045,-1,.30,2);c.fillRect(.68,-1,.1,2)
 c.fillStyle='#f71d36';c.fillRect(.345,-1,.032,2);c.fillRect(.793,-1,.023,2)
 c.fillStyle='#fff3b8';c.fillRect(.91,-1,.025,2)
 c.fillStyle='#fff8';c.fillRect(.37,-.58,.59,.16)
 c.restore()
}
export function paint(canvas,models,players,time,zoom,mid,shake,screen,camHeight,layer,school){
 const c=canvas.getContext('2d'),W=innerWidth,H=innerHeight
 c.save();c.scale(canvas.width/W,canvas.height/H);c.lineJoin='round';c.lineCap='round'
 c.fillStyle='#13213c';c.fillRect(0,0,W,H)
 if(school){
   const {image,x,y,w,h}=school
   c.drawImage(image,x,y,w,h,0,0,W,H)
 }else if(layer)c.drawImage(layer,0,0,W,H)
 if(!school&&!layer&&stadium.naturalWidth){
   let mag=Math.min(1.33,1.16+(5.6-zoom)*.061)
   let w=Math.max(W,H*1.7)*Math.max(1.24,mag)
   const offset=Math.min(.10,Math.max(-.10,mid*.032))
   const depth=Math.min(.12,Math.max(0,(camHeight-1.25)*.072))
   const h=H*Math.max(1.16,mag),left=(W-w)/2-offset*W+shake*H*.04,top=(H-h)*.4-depth*H*.65
   c.drawImage(stadium,left,top,w,h)
   if(stands.naturalWidth){
     c.save()
     // Parallax behind the cage. Leave the painted rail and canvas visible.
     const y=top+h*.51
     c.beginPath();c.rect(0,0,W,y);c.clip()
     c.globalAlpha=.73
     c.drawImage(stands,left+offset*W*.54,y-h*.52,w,h*.52)
     const fade=c.createLinearGradient(0,0,0,y)
     fade.addColorStop(0,'#03051065');fade.addColorStop(.49,'#06081522');fade.addColorStop(1,'#040a20ad')
     c.globalAlpha=1;c.fillStyle=fade;c.fillRect(0,0,W,y)
     c.strokeStyle='#9fccffa1';c.lineWidth=1.25;c.beginPath()
     c.moveTo(0,top+h*.278);c.lineTo(W,top+h*.278);c.stroke()
     c.restore()
   }
   if(sponsor.naturalWidth){
     c.save()
     const bw=Math.min(w*.174,h*.52),bh=bw/3
     for(const side of [-1,1]){
       const x=left+w*(.5+side*.271),y=top+h*.397
       c.fillStyle='#020614';c.fillRect(x-bw/2-3,y-bh/2-3,bw+6,bh+6)
       c.globalAlpha=.92;c.drawImage(sponsor,x-bw/2,y-bh/2,bw,bh)
     }
     c.restore()
   }
   c.save();c.translate(left+w*.5,top+h*.708);c.scale(1,.39);c.transform(1,0,-.18,1,0,0)
   c.fillStyle='#0c142990';c.textAlign='center';c.font=h*.103+'px impact';c.fillText('INCOM MMA',0,0);c.restore()
 }
 if(!school&&!layer)for(let i=0;i<18;i++){
   let x=(i*577%997)/997*W,y=(.32+.15*Math.sin(i*71))*H
   let m=Math.sin(time*5+i*92)
   if(m<.94)continue
   c.fillStyle='white';c.fillRect(x-4,y,9,1);c.fillRect(x,y-4,1,9)
 }
 // Soft corner lights on the painted backdrop, before the athletes.
 if(!layer){
   c.save();c.globalCompositeOperation='screen'
   for(const side of [0,1]){
     const x=side?W*.94:W*.06,y=.16*H,r=.76*H
     const spot=c.createRadialGradient(x,y,0,x,y,r)
     spot.addColorStop(0,side?'#0088ff47':'#f518393c')
     spot.addColorStop(1,'#00000000')
     c.fillStyle=spot;c.fillRect(x-r,0,2*r,H)
   }
   c.restore()
 }
 const sprite=(path,color,width=0,edge=ink)=>{
   let shape=new Path2D(path);if(color){c.fillStyle=color;c.fill(shape)}
   if(width){c.lineWidth=width;c.strokeStyle=edge;c.stroke(shape)}
 }
 const oval=(x,y,w,h,color,line=0,border=ink)=>{
   c.beginPath();c.ellipse(x,y,w,h,0,0,pi*2);c.fillStyle=color;c.fill()
   if(line){c.lineWidth=line;c.strokeStyle=border;c.stroke()}
 }
 const grad=(x,y,u,v,colors)=>{
   let g=c.createLinearGradient(x,y,u,v)
   colors.forEach((color,i)=>g.addColorStop(i/(colors.length-1),color));return g
 }
 // The two side posts are fixed in world space so the edge stays readable as the camera follows.
 if(!school&&!layer)for(let side of [-1,1]){
   const [x,y]=screen(3.48*side,0,-.08),[xt,yt]=screen(3.48*side,2.32,-.08)
   const h=y-yt,w=h*.065
   if(h<4||x<-w*3||x>W+w*3)continue
   const shock=players.some(f=>Math.sign(f.x)===side&&time-f.wallAt<.35)
   const light=shock?'#fff296':side===1?'#42cfff':'#fe4158'
   c.save();c.translate(x,y);c.transform(side,0,(x-xt)/h,1,0,0)
   c.beginPath();c.moveTo(0,0);c.lineTo(-w*2.5,-h*.28);c.lineTo(-w*2.5,-h*.95);c.lineTo(0,-h)
   c.lineTo(W,-h-W*.34);c.lineTo(W,W*.52);c.closePath()
   c.fillStyle='#0a11264a';c.fill()
   c.save();c.clip()
   for(let i=-28;i<28;i++){
     c.beginPath()
     for(let d of [-1,1]){c.moveTo(W,i*w*.74-d*W*1.26);c.lineTo(-w*3,i*w*.74+d*w*3.78)}
     c.lineWidth=1.7;c.strokeStyle='#0a0f24a1';c.stroke()
   }
   c.restore()
   for(let edge of [0,-h]){
     c.beginPath();c.moveTo(-w*2.5,edge===0?-h*.28:-h*.95);c.lineTo(0,edge)
     c.lineTo(W,edge+(edge===0?.52:-.34)*W)
     c.lineWidth=.51*w;c.strokeStyle=ink;c.stroke()
     c.lineWidth=.087*w;c.strokeStyle=light;c.stroke()
   }
   c.fillStyle=grad(-w*.5,0,w*.5,0,['#0b1022','#293751','#131e39','#050919'])
   c.fillRect(-w*.5,-h,w,h)
   for(let i of [.045,.117,.87,.91]){
     c.fillStyle=light;c.fillRect(-w*.51,-h*i,w*1.02,w*.19)
   }
   c.save();c.translate(0,-h*.49);c.scale(side,1);c.rotate(-pi*.5)
   c.fillStyle='#dde9fe';c.font=w*.62+'px impact';c.textAlign='center';c.fillText('INCOM  MMA',0,w*.2)
   c.restore()
   c.restore()
 }
 const champ=players.find(f=>f.champ)
 if(champ){
   c.save()
   const r=2.42*Math.min(1,champ.showtime/.62)
   for(const radius of [r,r*.91]){
     c.beginPath()
     for(let j=0;j<=84;j++){const a=j*Math.PI/42;c.lineTo(...screen(radius*Math.cos(a),.01,radius*Math.sin(a)))}
     c.closePath()
     if(radius===r){
       c.save();c.clip();c.fillStyle='#bd8546';c.fillRect(0,0,W,H)
       for(let i=0;i<1800;i++){c.fillStyle=i%2?'#75301044':'#ffeaa755';c.fillRect(W*(.5+.5*Math.sin(i*7)),H*(.77+.26*Math.cos(i*9)),3,1.5)}
       c.restore()
     }else{c.lineWidth=H*.009;c.strokeStyle='#ffe4a1';c.stroke()}
   }
   c.restore()
 }
 for(let f of players){
   if(f.vanish>=.99||layer||f.shell?.size>.1)continue
   let [x,y]=screen(f.x,0,f.z||0),r=H/zoom
   oval(x,y,r*.97,r*.137,'#04102240')
   oval(x,y,r*.72,r*.083,'#04102257')
 }
 // When the fighters share a lane, keep the attacking limb readable.
 const layerDepth=f=>{
   const a=f.action
   const strike=a&&a.kind<=2?Math.max(0,1-Math.abs(a.t/a.d-a.contact)*4):0
   return (f.z||0)-(f.flat||0)+strike*(a?.kind===2?.07:.035)
 }
 for(let f of [...players].sort((a,b)=>layerDepth(a)-layerDepth(b))){
   if(f.vanish>=.99)continue
   const build=[1.09,.75,1.29,.88,1.14,1.175,.725,1.085][f.char-3]
   let big=f.id,heavy=f.char===1,m=models[f.id],r=m.root
   r.updateMatrixWorld(true)
   let [cx,cy]=screen(r.position.x,r.position.y,r.position.z),u
   u=Math.max(.1,Math.abs(screen(f.x,0,r.position.z)[1]-screen(f.x,1,r.position.z)[1])/100)*Math.abs(r.scale.x)
   c.save();c.translate(cx,cy);let face=f.dir*(Math.cos(r.rotation.y)<0?-1:1);c.scale(u*face*(1+.47*(f.squash||0)-(f.squeeze||0)),u*(1-.86*(f.squash||0)))
   function pt(p){
     let q=p.clone().applyMatrix4(r.matrixWorld)
     let [x,y]=screen(q.x,q.y,q.z)
     return [(x-cx)/u*face/(1+.47*(f.squash||0)-(f.squeeze||0)),(y-cy)/u/(1-.86*(f.squash||0))]
   }
   let bright=big?'#58edff':'#ff987c',tone=big?'#009cfa':'#ff203e',shade=big?'#09368d':'#851332'
   const data=m.limbs.map(l=>Object.fromEntries(Object.entries(l.joints).map(([k,p])=>[k,pt(p)])))
   if(!layer&&!f.alt&&!f.carried&&!f.down&&!f.drop&&!f.bench&&!f.press&&!f.shell&&!f.jump){
     for(const {ankle} of data){
       const ground=screen(f.x,0,f.z||0)[1]
       const separation=Math.abs(ground-cy-ankle[1]*u)/u
       if(separation<18)oval(ankle[0]+4,(ground-cy)/u,16,2.8,'#07081182')
     }
   }
   function link(a,b,width,len,draw){
     const length=Math.hypot(a[0]-b[0],b[1]-a[1])
     c.save();c.translate(...a);c.rotate(Math.atan2(a[0]-b[0],b[1]-a[1]))
     c.scale(width,Math.max(.2,length/len));draw();c.restore()
   }
   const n=f.char,[,shirt,pants,trim]=kits[n]
   const fabric=(shape,part,x,y,w,h)=>{
     const outline=new Path2D(shape)
     c.save();c.clip(outline)
     c.translate(x+(face<0?w:0),y);c.scale(face,1)
     c.drawImage(textile(n,part),0,0,w,h)
     c.fillStyle=grad(0,0,w,0,['#06081c70','#00000005','#ffffff12','#0e102433','#05051774'])
     c.fillRect(0,0,w,h);c.restore()
     // Keep interior seams tonal. A hard outline across the shoulder or
     // upper thigh makes the joint look severed when the pose folds.
     c.strokeStyle=part===0?'#10122565':'#10122538';c.lineWidth=.48;c.stroke(outline)
   }
   const skinG=(r)=>grad(-r,0,r,0,['#753532','#b66850','#eeac82','#d28564','#9b5046','#fcaa79'])
   const blackG=(r)=>grad(-r,0,r,0,['#080b19','#263550','#11172b','#060918','#1c2843'])
   // Build a single silhouette in screen space. All contours wind the same
   // way, so the ink stays outside even when the forearm folds onto the biceps.
   function contour(nodes,edge=0){
     const shape=new Path2D()
     for(let j=0;j<nodes.length;j++){
       let [x,y,r]=nodes[j];r+=edge
       shape.moveTo(x+r,y);shape.arc(x,y,r,0,2*pi)
       if(!j)continue
       const [u,v,q]=nodes[j-1],angle=Math.atan2(y-v,x-u)
       const nx=-Math.sin(angle),ny=Math.cos(angle),radius=q+edge
       shape.moveTo(u+nx*radius,v+ny*radius)
       shape.lineTo(u-nx*radius,v-ny*radius)
       shape.lineTo(x-nx*r,y-ny*r);shape.lineTo(x+nx*r,y+ny*r);shape.closePath()
     }
     return shape
   }
   const node=(a,b,t,r)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,r]
   function surface(points,color,stroke=.58){
     c.fillStyle=ink;c.fill(contour(points,stroke))
     c.fillStyle=color;c.fill(contour(points))
   }
   function skinLight(point){
     const [x,y,r]=point
     const g=c.createRadialGradient(x-r*.21,y-r*.45,0,x,y,r*1.24)
     g.addColorStop(0,'#ffe1aeaa');g.addColorStop(.56,'#eda17360');g.addColorStop(1,'#8f392e00')
     c.fillStyle=g;c.fillRect(x-1.3*r,y-1.3*r,r*2.6,r*2.6)
   }
   const leg=i=>{
     let {hip,knee,ankle}=data[i],w=build?build:f.seo?.78:heavy?1.17:1
     const closed=n===0||n===7||n===8||n===10
     const padColor=closed?(n===0?shirt:pants):'#182139'
     const padEdge=n===0||n===7?'#858a9a':ink
     surface([node(hip,knee,.62,8.25*w),node(hip,knee,.86,8.12*w),[...knee,7.96*w],node(knee,ankle,.145,7.08*w)],
       grad(knee[0]-10*w,knee[1],knee[0]+10*w,knee[1],[padEdge,padColor,padColor,padEdge]))
     link(knee,ankle,w,41,()=>{
       sprite('M-6 -1Q-9 7 -7 15L-4 37 -4 42 4 41 4 32Q10 10 6 -2Z',skinG(7),.74)
       sprite('M5 1Q9 12 3 23L4 13 1 6Z M-6 5L-3 11 -4 20Z','#72302d66')
       sprite('M-2 6Q-1 14 -1 26L-3 9Z','#ffddb164')
       sprite('M-5 24Q0 26 5 24L5 42 -5 42Z',blackG(5),.61)
       sprite('M-5 25Q0 27 5 25L5 27Q0 29 -5 27Z',tone)
       for(let j=0;j<4;j++)sprite('M-5 '+(29+j*2)+'l10 0',null,.25,'#ffffff45')

       if(longSock[n]||n===8||n===10){
         const sock=n===9?'#edf5ff':n===4?shirt:n===0?'#16213f':pants
         const y=n===8||n===10||n===7?0:7
         sprite('M-7 '+y+'L-5 39H5L7 '+y+'Z',grad(-7,0,7,0,[ink,sock,sock,ink]),.42)
         if(longSock[n])for(let dy of [1,4])sprite('M-6 '+(y+dy)+'q6 2 12 0',null,1.35,n===9?'#4eaddc':trim)
       }
     })
     const pad=node(knee,ankle,.142,7.06*w)
     const cover=[node(hip,knee,.76,8.45*w),[...knee,7.96*w],pad]
     c.fillStyle=grad(knee[0]-10*w,knee[1],knee[0]+10*w,knee[1],[padEdge,padColor,padColor,padEdge])
     c.fill(contour(cover))
     c.save();c.clip(contour(cover));c.fillStyle=grad(0,knee[1]-8*w,0,knee[1]+10*w,['#08091873','#ffffff10','#00030b55']);c.fill(contour(cover))
     if(!closed){
       link(knee,ankle,w,41,()=>{
         sprite('M-8 2 Q0 6 8 2 M-8 4 Q0 8 8 4',null,.55,'#abb4c059')
         sprite('M-6 -2Q-5 -6 5 -4L-3 -2Z','#54709655')
       })
     }
     c.restore()
     c.save();c.translate(...ankle);c.rotate(-m.limbs[i].foot.rotation.z)
     boot(c,n);c.restore()
     // The short leg starts inside the waistband, including at full kick.
     const thighStart=node(center,hip,.66,10.6*w)
     surface([thighStart,node(hip,knee,.19,11.3*w),node(hip,knee,.62,10.6*w)],
       grad(hip[0]-12*w,hip[1],hip[0]+12*w,hip[1],[ink,pants,pants,ink]),.26)
     link(hip,knee,w,41,()=>{

       fabric('M-10 -2Q1 -7 10 -2Q13 6 11 30L11 34Q1 37 -10 34Q-12 13 -10 -2Z',1,-12,-7,25,43)
       sprite('M9 10L0 6 7 12 1 10 10 18Z M-8 6L0 12 -4 7Z','#11142137')
     })
   }
   function arm(i){
     let {shoulder,elbow,hand}=data[i],w=build?build:f.seo?2.08:heavy?1.22:1.03
     const large=f.seo,fore=large?1.63:w
     const start=node(shoulder,elbow,large?0:.27,(large?7.35:7.65)*w)
     const bicep=node(shoulder,elbow,.54,(large?8.2:7.98)*w)
     const joint=node(elbow,hand,0,(large?5.35:5.98)*w)
     const muscle=node(elbow,hand,.27,7.2*fore)
     const armPath=[start,bicep,node(shoulder,elbow,.78,6.95*w),joint,muscle,
       node(elbow,hand,.54,5.67*fore),node(elbow,hand,.79,4.2*fore)]
     if(large)armPath.unshift(node(shoulder,node(center,top,.56,0),.48,11))
     let low=Math.min(shoulder[1],hand[1],elbow[1]),high=Math.max(shoulder[1],hand[1],elbow[1])
     surface(armPath,grad(0,low-6*w,0,high+7*w,['#e8a477','#c37857','#a95c45','#693239']))
     c.save();c.clip(contour(armPath))
     skinLight(start);skinLight(bicep);skinLight(muscle)
     link(shoulder,elbow,w,32,()=>{
       sprite('M-7 11Q-8 24 3 27Q-6 28 -7 20Z','#76282261')
       if(large)sprite('M-6 7Q1 12 6 6Q1 10 -6 7Z','#6923145e')
       sprite('M5 9Q7 17 3 23Q6 14 5 9Z','#ffdeb48a')
     })
     c.restore()
     if(!large){
       const seam=node(center,top,.61,9.3*w)
       const cap=node(shoulder,elbow,.16,9.6*w)
       surface([node(seam,shoulder,.52,8.5*w),[...shoulder,9.4*w],cap],
         grad(cap[0],cap[1]-11*w,cap[0],cap[1]+11*w,[shirt,shirt,'#090f20']),.18)
     }
     if(!large)link(shoulder,elbow,w,32,()=>{
         fabric('M-8.3 1Q-7 -11 4 -9Q11 -8 10 8L9 16Q3 19 -9 16Z',2,-10,-10,21,28)
         if(i&&[4,7,9].includes(n)){
           sprite('M-9 6Q0 9 10 6L10 12Q0 15 -9 12Z',n===9?'#ffbe32':trim,.35)
           sprite('M-3 7L-1 13M0 7L2 13',null,1.2,ink)
         }
     })
     link(elbow,hand,fore,32,()=>{
       sprite('M-4 2Q-6 8 -3 14L-2 10 0 16 2 14 0 5Z','#ffddab44')
       sprite('M-6 16Q0 18 6 16L6 30 -6 29Z',blackG(6),.74)
       for(let j=0;j<4;j++)sprite('M-6 '+(17+2.4*j)+'q6 2 12 0',null,j===0?1.3:.45,j===0?tone:'#65738c')
       sprite('M-6 24L6 21 6 24 -6 27Z',shade)
     })
     c.save();c.translate(...hand);c.rotate(-m.limbs[i].glove.rotation.z)
     if(f.seo)w=1.4;c.scale(w,w);glove(c,big,i!==frontArm);c.restore()
   }
   const drawBat=()=>{
     if(!f.swing||f.swing.batSize<.01)return
     const {axis,batSize:scale}=f.swing
     const point=l=>pt(m.bat.position.clone().addScaledVector(m.bat.position.clone().set(...axis),l*scale))
     bat(c,point(-.18),point(.93),6.3*scale,grad)
   }
   const behind=f.swing?.turn<-.53
   const tucked=behind&&f.swing.grip[2]<-.20
   if(behind)drawBat()
   let center=pt(m.body.position),top=pt(m.head.position.clone().applyMatrix4(m.body.matrix))
   let angle=Math.atan2(top[0]-center[0],center[1]-top[1])
   // Painter order follows the rotated skeleton, including spinning strikes.
   const depth=(i,k)=>m.limbs[i].joints[k].clone().applyMatrix4(r.matrixWorld).z
   const frontArm=+(depth(1,'shoulder')+depth(1,'elbow')>=depth(0,'shoulder')+depth(0,'elbow'))
   const frontLeg=+(depth(1,'hip')+depth(1,'knee')>=depth(0,'hip')+depth(0,'knee'))
   // Continuous underpainting follows projected attachment points. It
   // remains visible through extreme foreshortening and over-the-shoulder views.
   const chest=node(center,top,.58,0)
   const mass=build||(f.seo?1.41:heavy?1.21:1)
   const clavicle=node(chest,top,.28,9*mass)
   surface([node(data[0].shoulder,chest,.12,8.3*mass),clavicle,
     node(data[1].shoulder,chest,.12,8.3*mass)],shirt,.28)
   surface([node(chest,top,.31,8.1*mass),node(chest,top,.88,6.8*mass)],
      grad(chest[0]-9,chest[1],chest[0]+9,chest[1],['#66322d','#c58361','#693229']),.2)
   leg(1-frontLeg);arm(1-frontArm)
   const pelvis=build|| (f.seo?.95:heavy?1.22:1)
   surface([node(data[0].hip,center,.16,9*pelvis),[...center,12.3*pelvis],node(data[1].hip,center,.16,9*pelvis)],
     grad(center[0]-14,center[1],center[0]+14,center[1],[ink,pants,ink]))
   leg(frontLeg)
   c.save();c.translate(...center);c.rotate(angle)
   const trunkLength=Math.max(12,Math.hypot(top[0]-center[0],top[1]-center[1]))
   c.save();c.scale(build|| (f.seo?1.44+.14*(f.flex||0):heavy?1.27:1.02),trunkLength/(f.seo?67:62))
   let fat=f.seo?10:heavy?18+Math.max(0,m.torso.scale.x-1.22)*10:13
   const jersey=f.seo?'M-10 0Q-9 -12 -15 -23L-19 -37Q-22 -48 -8 -49L9 -48Q23 -39 16 -24L11 -8 10 1Z':'M-14 0Q-12 -9 -14 -18L-17 -33Q-21 -45 -8 -49L8 -48Q19 -42 16 -28Q'+(fat+1)+' -21 '+fat+' -5L13 1Z'

   if(n===10){
     sprite('M-6 -49Q-30 -55 -19 -26L-12 -21Z',grad(-22,-51,-9,-30,['#f4f4ff','#737c90','#4c5361']),.7)
     sprite('M-19 -44Q-16 -35 -14 -34',null,1,'#fff')
   }
   fabric(jersey,0,-21,-50,43,54)
   c.save();c.clip(new Path2D(jersey))
   sprite('M-19 -45Q0 -48 18 -38L17 -24Q3 -32 -13 -20Z',grad(0,-46,0,-24,['#cae6ff29','#1c204118','#00030d39']))
   c.restore()
   sprite('M-14 -5Q0 -2 14 -5L14 2Q0 4 -14 2Z',grad(-13,-4,14,0,[ink,trim,trim,ink]),.56)
   sprite('M-14 -3Q0 0 14 -3M-11 1L-8 -2M-9 1L-6 -2',null,.34,'#ffe3c1')
   if(n===5||n===8){
     sprite('M-14 -9Q4 -1 16 -7L16 0Q4 4 -14 -3Z',trim,.6)
     sprite('M8 -4L13 -5 10 10 6 14Z',trim,.5)
     oval(10,-3,4,3,trim,.5)
   }
   if(f.seo){
     c.save();c.clip(new Path2D(jersey))
     sprite('M-18 -28Q-4 -20 18 -29Q1 -15 -18 -25Z','#00031266')
     sprite('M-16 -40Q2 -45 17 -37Q5 -39 -15 -36Z','#fff6d122')
     c.restore()
   }
   sprite('M-9 -46Q-5 -48 -6 -61L6 -61Q5 -48 9 -45Q1 -41 -9 -46Z',grad(-6,-49,7,-52,['#804238','#d28966','#b56a50','#72392e']),.45)
   sprite('M-6 -56Q0 -51 6 -56L6 -50Q0 -46 -6 -51Z','#461b2540')
   sprite('M-10 -48Q0 -45 10 -48L11 -45Q0 -41 -11 -45Z',ink,.47)
   sprite('M-10 -46Q0 -43 10 -46',null,1.05,trim)
   c.restore()
   if(tucked){c.restore();arm(frontArm);c.save();c.translate(...center);c.rotate(angle)}
   c.translate(0,-trunkLength+1.65);c.rotate(-m.head.rotation.z)
   // Preserve the neck attachment while foreshortening the far temple.
   const yaw=Math.sin(r.rotation.y+m.body.rotation.y+m.head.rotation.y)
   c.scale(1-.105*yaw*yaw,1)
   c.shadowColor=big?'#57bfffab':'#ff745984';c.shadowBlur=Math.min(8,2*u)
   c.shadowOffsetY=-1
   const blink=f.recoil>.64||f.down>.6||Math.sin(time*2.46+big*2.54)>.996
   if(f.char===0&&siheon.naturalWidth){c.drawImage(siheon,-18,-19.5,36,36)}
   else if(f.char===10){if(minseung.naturalWidth)c.drawImage(minseung,-18,-20,36,36)}else if(f.char===9){if(jiwon.naturalWidth)c.drawImage(jiwon,-18,-20,36,36)}else if(f.char===8){
     if(jin.naturalWidth)c.drawImage(jin,-18,-20,37,37)
   }else if(f.char>=6&&duo.naturalWidth){
     const tile=duo.naturalWidth/2
     if(f.char===7)c.scale(-1,1)
     c.drawImage(duo,(f.char-6)*tile,0,tile,duo.naturalHeight,-19,-20,38,38)
   }
   else if(f.char<6&&(f.char<3?front:team).naturalWidth){
     const n=f.char,img=n<3?front:team
     const size=[35,37,37,39,36,39][n],cx=[368,390,352,391,364,351][n]
     c.save()
     if(face<0)c.scale(-1,1)
     c.shadowColor='#220e18aa';c.shadowBlur=2;c.shadowOffsetY=2
     const tile=img.naturalHeight
     c.drawImage(img,(n<3?n-1:n%3)*tile,0,tile,tile,-size*cx/724,-size*.53,size,size)
     c.restore()
   }
   else if(atlas.naturalWidth){
     portrait(c,big,blink,Math.max(0,(m.mouth.scale.y-.005)/.03))
   }else{
     oval(0,0,12,14,'#c97c56')
     oval(-1,-7,13,10,'#101524')
   }
   c.restore()
   if(!behind)drawBat()
   if(!tucked)arm(frontArm)
   c.restore()
 }
 c.restore()
}
