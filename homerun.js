// Shared compositing pass for the two renderers. World coordinates are projected
// by the match camera until the cut to the exterior shot.
const {sin,cos,PI:pi}=Math, tau=2*pi
const unit=t=>Math.max(0,Math.min(1,t))
const ease=t=>unit(t)**2*(3-2*unit(t))
function gradient(g,...colors){
 colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v))
 return g
}
function circle(c,x,y,r,color,line=0){
 c.beginPath();c.arc(x,y,r,0,tau)
 if(line){c.strokeStyle=color;c.lineWidth=line;c.stroke()}
 else{c.fillStyle=color;c.fill()}
}
function glint(c,x,y,r,col){
 c.save();c.translate(x,y)
 c.fillStyle=col;c.beginPath()
 for(let i=0;i<8;i++){
   const len=i%2?r*.12:r
   c.lineTo(cos(i*pi/4)*len,sin(i*pi/4)*len)
 }
 c.closePath();c.fill();c.restore()
}
function shell(c,x,y,r,rot,solid){
 if(r<.5)return
 c.save();c.translate(x,y);c.scale(r,r)
 c.shadowColor='#6adfff';c.shadowBlur=r*.32
 circle(c,0,0,1,solid?'#fff8e0':'#98dfff33')
 c.shadowBlur=0
 const pearl=c.createRadialGradient(-.16,-.15,.28,0,0,1)
 pearl.addColorStop(0,'#c7faff07');pearl.addColorStop(.58,'#aeebff29')
 pearl.addColorStop(.9,'#61bcff8a');pearl.addColorStop(1,'#f6fffff0')
 circle(c,0,0,1,pearl);circle(c,0,0,1,'#e1faff',.035)
 c.rotate(rot)
 for(let sign of [-1,1]){
   c.save();c.scale(sign,1)
   c.beginPath();c.moveTo(.44,-.89);c.bezierCurveTo(.69,-.58,.69,.58,.44,.89)
   c.strokeStyle='#fff9ec';c.lineWidth=.072;c.stroke()
   c.strokeStyle='#c51b35';c.lineWidth=.027;c.stroke()
   for(let i=-7;i<=7;i++){
     let v=i*.112,u=.626-.227*v*v
     c.beginPath();c.moveTo(u-.06,v-.03);c.lineTo(u+.061,v+.036)
     c.lineWidth=.034;c.stroke()
   }
   c.restore()
 }
 c.rotate(-rot)
 c.beginPath();c.arc(0,0,.89,3.54,4.34);c.strokeStyle='#fff9';c.lineWidth=.063;c.stroke()
 c.beginPath();c.arc(0,0,.90,.33,.91);c.strokeStyle='#fff9';c.lineWidth=.026;c.stroke()
 c.restore()
}
function spark(c,x,y,r,p,final,dir){
 if(p<0||p>=1)return
 c.save();c.translate(x,y);c.scale(dir*r,r);c.globalAlpha=1-p
 c.globalCompositeOperation='lighter'
 let hot=final?'#ff3c0e':'#ff8932'
 circle(c,0,0,.37+1.7*p,gradient(c.createRadialGradient(0,0,0,0,0,.37+1.7*p),'#fffceb',hot+'88','#ff2d0000'))
 for(let i=0;i<37;i++){
   const a=i*2.4,l=(.46+.46*sin(i*17))*(final?2.85:1.72)
   c.save();c.rotate(a)
   c.fillStyle=i%3?hot:'#ffe783'
   c.beginPath();c.moveTo(l*p*1.61,0);c.lineTo(l*(.5+1.4*p),-.032);c.lineTo(l*(1.26+1.1*p),0);c.lineTo(l*(.5+1.4*p),.032);c.fill()
   c.restore()
 }
 c.scale(.53,1);circle(c,0,0,.32+p*1.75,'#ffe59b',.067*(1-p))
 c.restore()
}
function inside(c,w,h,lee,son,screen){
 const {u,trail,axis,grip,batSize,beat,t,flight,contact}=lee.swing
 const d=lee.dir
 const {y,spin,size}=son.shell
 const [bx,by]=screen(son.x,y,son.z)
 const rad=Math.abs(by-screen(son.x,y+.497,son.z)[1])*size
 const point=l=>screen(lee.x+d*(grip[0]+l*axis[0]),grip[1]+l*axis[1],grip[2]+l*axis[2])
 const tip=point(.93*batSize)
 const r=Math.abs(screen(lee.x,1)[1]-screen(lee.x,1.063)[1])
 if(trail.length){
   const path=trail.map(([a,b])=>[screen(...a),screen(...b)])
   const strength=ease((u+.205)/.095)*(1-ease((u-.112)/.208))
   c.save();c.globalCompositeOperation='lighter'
   for(let j=1;j<path.length;j++){
     const [a,b]=path[j-1],[p,q]=path[j]
     c.globalAlpha=strength*(1-j/11)
     c.fillStyle=beat===2?'#ff781caa':'#ff621a80'
     c.beginPath();c.moveTo(...a);c.lineTo(...b);c.lineTo(...q);c.lineTo(...p);c.fill()
     c.lineWidth=r*.29;c.strokeStyle='#ffda72'
     c.beginPath();c.moveTo(...a);c.lineTo(...p);c.stroke()
   }
   c.restore()
 }
 if(beat===2&&u<-.18){
   glint(c,...tip,rad*(.22+.16*sin(t*24))*ease((u+1.08)/.64),'#fff7b6')
 }
 if(flight>0){
   const start=screen(lee.x+d*1.81,1.13)
   c.save();c.translate(bx,by);c.rotate(Math.atan2(start[1]-by,start[0]-bx))
   const len=Math.hypot(bx-start[0],by-start[1])
   c.fillStyle=gradient(c.createLinearGradient(0,0,len,0),'#ffffcb','#ff9521cc','#ff0b0000')
   c.beginPath();c.moveTo(0,-rad);c.lineTo(len,0);c.lineTo(0,rad);c.fill();c.restore()
 }
 shell(c,bx,by,rad,spin,false)
 if(contact)spark(c,...screen(...contact),r*6.3,u/(beat===2?.41:.295),beat===2,d)
 const shade=c.createRadialGradient(w*.5,h*.5,h*.19,w*.5,h*.5,Math.hypot(w,h)*.52)
 shade.addColorStop(0,'#08031400');shade.addColorStop(1,'#05011399');c.fillStyle=shade;c.fillRect(0,0,w,h)
}
// Draw the skyline once at the current resolution. The foreground roof moves
// faster than the horizon during the pan.
let sky,roof
function buildNight(w,h){
 const layer=()=>{let el=document.createElement('canvas');el.width=Math.ceil(1.25*w);el.height=h;return el}
 sky=layer();roof=layer()
 let c=sky.getContext('2d')
 c.fillStyle=gradient(c.createLinearGradient(0,0,0,h),'#020518','#111e53','#37327b','#cf6376','#ffb174')
 c.fillRect(0,0,sky.width,h)
 for(let i=0;i<225;i++){
   let x=(i*277%499)/499*sky.width,y=(i*227%461)/461*h*.69
   glint(c,x,y,h*(i%23?.002:.007),'#c7eeffbb')
 }
 for(let i=0;i<34;i++){
   let y=(.29+(i*257%77)/175)*h,x=sky.width*(i*11%47)/47
   c.fillStyle='#d69fff10';c.beginPath();c.ellipse(x,y,w*(.05+.13*Math.abs(sin(i))),.005*h,-.07,0,tau);c.fill()
 }
 for(let j=0;j<3;j++){
   for(let i=0;i<58;i++){
     const x=i/58*sky.width,y=h*(.62+j*.106-.097*sin(i*357+j*98))
     const width=sky.width/54
     c.fillStyle=['#332f67','#181e49','#0e1532'][j];c.fillRect(x,y,width,h)
     if(i%7===2){
       c.fillRect(x+width*.38,y-h*.073,2,h*.074)
       circle(c,x+width*.38,y-h*.073,h*.0023,'#ff605c')
     }
     for(let k=1;k<15;k++)for(let p=0;p<3;p++)if(sin(i*773+k*19+p*97)>.25){
       c.fillStyle=k%3?'#95c3ff94':'#ffd27eaf'
       c.fillRect(x+width*(p+.4)*.28,y+k*h*.014,width*.15,h*.005)
     }
   }
 }
 c=roof.getContext('2d')
 for(let side of [-1,1]){
   c.save();c.translate(w*(.44+side*.31),h*.755);c.rotate(side*.13)
   c.fillStyle='#0d1432';c.fillRect(-.008*h,-.24*h,.016*h,.3*h)
   c.fillRect(-.095*h,-.262*h,.19*h,.072*h)
   c.shadowColor='#99caff';c.shadowBlur=h*.026
   for(let j=0;j<3;j++)for(let i=0;i<9;i++){
     circle(c,h*(i-4)*.0205,h*(j*.021-.246),h*.0082,'#fff')
   }
   c.restore()
 }
 c.translate(.42*w,1.04*h);c.scale(w/1000,h/560)
 for(const [y,color] of [[-2,'#040918'],[-33,'#26396a'],[-45,'#ee393d'],[-50,'#05091e'],[-65,'#364471'],[-73,'#8ecbff'],[-76,'#182344']]){
   c.beginPath();c.ellipse(0,y,421,133,0,0,tau);c.fillStyle=color;c.fill()
 }
 for(let i=0;i<88;i++){
   const a=i*tau/88
   c.beginPath();c.moveTo(cos(a)*326,sin(a)*74-87);c.lineTo(cos(a)*417,sin(a)*131-76)
   c.strokeStyle='#46567a';c.lineWidth=2;c.stroke()
 }
 c.beginPath();c.ellipse(0,-87,325,75,0,0,tau);c.fillStyle='#0c1430';c.fill()
 c.strokeStyle='#ffcf94';c.lineWidth=3;c.stroke()
 c.fillStyle=gradient(c.createLinearGradient(0,-149,0,-24),'#202650','#af3f55','#ffb656');c.fill()
 for(let i=0;i<58;i++){
   const a=i*tau/58
   circle(c,cos(a)*318,sin(a)*71-87,2.4,'#ffffcd')
 }
}
function night(c,w,h,dt,dir){
 if(!sky||sky.width!==Math.ceil(w*1.25)||sky.height!==h)buildNight(w,h)
 const pan=ease(dt/1.38)
 c.save()
 if(dir<0){c.translate(w,0);c.scale(-1,1)}
 c.drawImage(sky,-pan*w*.08,h*pan*.054)
 c.drawImage(roof,-pan*w*.19,h*pan*.11)
 const pos=t=>[w*(.252+.594*t),h*(.84-.659*(1.95*t-.95*t*t))]
 const p=unit(dt/1.21)
 const [x,y]=pos(p)
 const fade=1-ease((dt-1.16)/.46)
 c.save();c.globalCompositeOperation='lighter';c.globalAlpha=fade
 for(let j=0;j<4;j++){
   const g=gradient(c.createLinearGradient(w*.24,0,x+1,0),'#ff180000','#ff4a26ba','#fff9c7')
   c.fillStyle=g;c.beginPath()
   for(let k=0;k<=60;k++){
     const t=p*k/60,[a,b]=pos(t)
     c.lineTo(a,b-h*.014*j*(k/60))
   }
   for(let k=60;k>=0;k--){
     const t=p*k/60,[a,b]=pos(t)
     c.lineTo(a,b+h*.013*j*k/60)
   }
   c.fill()
 }
 for(let j=0;j<80;j++){
   const v=j/80,[a,b]=pos(p*v)
   glint(c,a,b+h*sin(83*j)*.09*(1-v),h*.005*(1+sin(15*dt+j)),'#ffc754')
 }
 c.restore()
 if(dt<1.27)shell(c,x,y,h*(.014+.064*(1-p)**2),dt*13,true)
 const star=ease((dt-1.03)/.22)*(1-ease((dt-1.25)/.55))
 glint(c,x,y,h*.14*star,'#fffada')
 for(let i=0;i<5;i++){
   const k=(dt-.92-.183*i)
   if(k<=0||k>1)continue
   const ox=[.86,.19,.65,.36,.79][i]*w,oy=[.2,.33,.47,.21,.34][i]*h
   c.save();c.globalCompositeOperation='lighter';c.globalAlpha=1-k*k
   for(let j=0;j<52;j++){
     let a=j*2.4,reach=h*(.11+.073*sin(j*37))*(1-(1-k)**3)
     c.strokeStyle=['#ffd957','#ff5350','#51cfff','#fff1a8','#eb8fff'][i]
     c.lineWidth=h*.003;c.beginPath()
     c.moveTo(ox+cos(a)*reach*.81,oy+sin(a)*reach*.81+h*.14*k*k)
     c.lineTo(ox+cos(a)*reach,oy+sin(a)*reach+h*.14*k*k)
     c.stroke()
   }
   c.restore()
 }
 c.restore()
 if(dt>.98){
   const q=ease((dt-.98)/.235),size=Math.min(w*.201,h*.266)
   c.save();c.translate(w*.5,h*.58);c.rotate(-.085);c.transform(1,0,-.15,1,0,0)
   c.scale(q,q);c.textAlign='center'
   c.font=size+'px impact';c.lineJoin='round'
   c.strokeStyle='#080d23';c.lineWidth=size*.107;c.strokeText('HOME RUN!',0,0)
   c.fillStyle='#df1c2a';c.fillText('HOME RUN!',0,0)
   c.fillStyle=gradient(c.createLinearGradient(0,-size,0,0),'#ffffff','#ffe578','#ff8a16')
   c.fillText('HOME RUN!',0,-size*.04)
   c.font='italic '+size*.242+'px kr';c.strokeStyle='#070a21';c.lineWidth=size*.04
   c.strokeText('이시헌   K.O.',0,size*.35);c.fillStyle='white';c.fillText('이시헌   K.O.',0,size*.35)
   c.restore()
 }
}
export function drawHomeRun(c,players,screen,title){
 const [lee,son]=players,{t,beat,u,flight}=lee.swing,w=c.canvas.width,h=c.canvas.height
 const letter=h*.088*ease(t/.38),outside=flight>=.535
 c.save()
 if(outside)night(c,w,h,u-.535,lee.dir)
 else inside(c,w,h,lee,son,screen)
 const white=1-unit(Math.abs(flight-.535)/.115)
 if(white){c.fillStyle='rgba(255,233,178,'+white+')';c.fillRect(0,0,w,h)}
 c.fillStyle='#03040b';c.fillRect(0,0,w,letter);c.fillRect(0,h-letter,w,letter)
 const v=Math.min(w/1.42,h)
 c.globalAlpha=ease((t-.2)/.25)
 c.translate(.047*w,h*.057)
 c.font='italic '+v*.033+'px impact';c.fillStyle='#ff3541';c.fillText('KO',0,0)
 c.fillStyle='#fff';c.fillText('FINISH',v*.047,0)
 c.font='italic '+v*.035+'px kr';c.fillText(title,v*.169,0)
 c.translate(.888*w,-v*.016)
 for(let i=0;i<3;i++){
   c.save();c.translate((i-2)*.053*v,0);c.rotate(pi/4)
   c.fillStyle=i<beat||i===beat&&u>=0?'#ffce47':i===beat?'#ed283d':'#293048'
   c.fillRect(-v*.013,-v*.013,v*.026,v*.026)
   c.restore()
 }
 c.restore()
}
