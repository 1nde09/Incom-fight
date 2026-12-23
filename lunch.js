const {sin,cos,PI}=Math,clamp=x=>Math.min(1,Math.max(0,x)),ease=x=>clamp(x)**2*(3-2*clamp(x))
function tray(c,x,y,w,angle){
 c.save();c.translate(x,y);c.rotate(angle);c.scale(w/300,w/300)
 function rect(x,y,w,h,r,color){
   c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=color;c.fill()
 }
 const silver=c.createLinearGradient(-150,-70,150,70)
 ;['#596984','#fafcff','#9db5c6','#eefaff','#748ba2'].forEach((v,i)=>silver.addColorStop(i/4,v))
 c.shadowColor='#050722a8';c.shadowBlur=w*.042
 rect(-150,-85,300,181,23,'#324254');c.shadowBlur=0
 rect(-150,-90,300,180,22,silver)
 for(const [x,y,b,h] of [[-137,-77,86,60],[-43,-77,86,60],[51,-77,86,60],[-137,-7,132,84],[5,-7,132,84]]){
   rect(x,y,b,h,13,'#526475');rect(x+3,y+5,b-6,h-8,11,'#adbec8')
 }
 const dot=(x,y,a,b,col)=>{c.fillStyle=col;c.beginPath();c.ellipse(x,y,a,b,0,0,PI*2);c.fill()}
 dot(-71,36,56,34,'#efe6d4');dot(70,36,56,33,'#c5491c')
 for(let i=0;i<38;i++){
   dot(-71+45*cos(7*i)*sin(i),35+26*cos(i),7,4,i%3?'white':'#e7ded0')
   if(i<13){
    rect(26+(i*17)%80,16+31*sin(i)*cos(i),16,12,3,i%3?'#ffe2ad':'#65ac36')
    for(let j=-1;j<=1;j++)rect(94*j-31+(i*19)%51,-66+(i*11)%28,17,11,4,[['#d43919','#fc813a'],['#427938','#9dc345'],['#ffbe31','#ffdf77']][j+1][i%2])
   }
 }
 c.restore()
}
function sparkle(c,x,y,r){
 c.save();c.translate(x,y);c.rotate(.25);c.beginPath()
 for(let j=0;j<8;j++){let a=j*PI/4,s=j%2?r*.22:r;c.lineTo(cos(a)*s,sin(a)*s)}
 c.fillStyle='#fffcd7';c.shadowBlur=14;c.shadowColor='#ffbf28';c.fill();c.restore()
}
export function lunchFX(c,screen,f,o,time){
 const t=f.showtime,d=f.dir,W=c.canvas.width,H=c.canvas.height,a=f.action,k=a?.kind
 const [x,y]=screen(f.x,1.42,f.z||0),s=screen(f.x,.42,f.z||0)[1]-y
 c.save()
 if(!f.lunch){
   const u=a?a.t/a.d:0,hit=f.dishHit,age=hit?time-hit.at:10,reflect=time-f.trayHit
   const [ox,oy]=screen(o.x,1.14+o.alt,o.z||0)
   const color={3:'#ffd448',4:'#ff543b',5:'#48eaff',7:'#ec8aff'}
   function beam(x1,y1,x2,y2,w,col){
     c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.strokeStyle=col;c.lineWidth=w;c.stroke()
   }
   function blast(X,Y,p,col){
     c.save();c.translate(X,Y);c.globalAlpha=1-p
     for(let i=0;i<22;i++){
       c.rotate(PI/11)
       beam(s*(.13+p*.38),0,s*(.42+p*(.55+i%5*.09)),0,s*(i%2?.012:.025),i%3?col:'white')
     }
     c.beginPath();c.arc(0,0,s*(.23+p*.55),0,PI*2);c.lineWidth=.044*s;c.strokeStyle=col;c.stroke();c.restore()
   }
   function label(str,X,col){
     c.save();c.font='italic 1000 '+H*.042+'px sans-serif';c.textAlign='center'
     const w=c.measureText(str).width+H*.065
     c.translate(Math.max(w/2+6,Math.min(W-w/2-6,X)),H*.796);c.rotate(-.05)
     c.fillStyle='#08091af7';c.fillRect(-w/2,-H*.045,w,H*.084)
     c.fillStyle=col;c.fillRect(-w/2,H*.031,w,H*.008);c.fillText(str,0,H*.014);c.restore()
   }
   if(k===3){
     const p=ease(u/a.contact),back=ease((u-a.contact)/(1-a.contact))
     const dist=Math.min(1.75,Math.abs(o.x-f.x))
     const tx=x+d*s*(.37+(dist-.37)*p*(1-back)),ty=y+s*(.24-.48*back)
     c.save();c.lineCap='round';c.globalAlpha=ease(u*7)*(1-ease((u-.88)/.12))
     for(const sign of [-1,1]){
       const ax=x+d*.15*s,ay=y+(.19+sign*.06)*s,by=ty+sign*s*(.055+.29*(1-ease((u-.31)/.22)))
       beam(ax,ay,tx,by,.076*s,'#743416');beam(ax,ay,tx,by,.055*s,'#ffb624')
       beam(ax,ay-.014*s,tx,by-.014*s,.018*s,'#fffabb')
       sparkle(c,tx,by,.065*s)
     }
     c.restore()
   }
   if(k===4){
     const p=ease(u/a.contact),back=ease((u-a.contact)/.45),X=x+d*Math.min(Math.abs(ox-x),1.51*s)
     c.save();c.globalAlpha=ease(u*6)*(1-back)
     c.fillStyle='#23002355';c.fillRect(0,0,W,H)
     for(const side of [-1,1]){
       const Y=oy+side*s*(.24+1.08*(1-p)+back*.9)
       for(let i=-4;i<=4;i++)beam(X+i*s*.118,Y,X+i*s*.118,Y+side*s*(.46+.12*(i%3)),.044*s,'#ffad3177')
       tray(c,X,Y,s*1.16,side*(.12+.35*(1-p)))
     }
     c.restore()
   }
   if(k===5){
     const dist=Math.min(2.85,Math.abs(o.x-f.x))
     const arc=v=>{
       const p=v<a.contact?v/a.contact:1-(v-a.contact)/(1-a.contact)
       return [x+d*s*(.27+(dist-.27)*ease(p)),y+s*(.3-.36*sin(2*PI*v))]
     }
     c.save();c.globalAlpha=ease(u*7)*(1-ease((u-.83)/.17))
     for(let i=12;i>0;i--){
       const [px,py]=arc(Math.max(0,u-i*.021)),[nx,ny]=arc(Math.max(0,u-(i-1)*.021))
       for(let j=-1;j<=1;j++)beam(px,py+j*s*.105,nx,ny+j*s*.105,s*.008*(14-i),j?'#13dfffa8':'#fff')
     }
     const [tx,ty]=arc(u);tray(c,tx,ty,s*.83,u*PI*5*d);c.restore()
   }
   if(k===7&&a.t>.045&&a.t<.42){
     c.save();c.translate(x+d*s*.28,y+s*.21);c.scale(d,1)
     for(let i=0;i<3;i++){
       c.beginPath();c.ellipse(0,0,s*(.28+i*.08),s*(.54+i*.08),0,-1.5,1.5)
       c.strokeStyle=i===1?'#fff':color[7];c.lineWidth=s*.023;c.globalAlpha=sin(PI*u);c.stroke()
     }
     c.restore();sparkle(c,x+d*s*.1,y-.02*s,s*.29*sin(PI*u))
   }
   if(reflect<.57){
     blast(x+d*.34*s,y+.27*s,reflect/.57,color[7]);label('앞머리 반격!  −10',x,color[7])
   }else if(age<.65){
     const [X,Y]=screen(hit.x,1.1),p=clamp(age/.56)
     if(!hit.guard&&hit.k===3){
       const tx=X+(x-X)*ease(p),ty=Y-s*.64*sin(PI*p)
       tray(c,tx,ty,s*.54*(1-ease((p-.77)/.23)),p*PI*2)
     }
     blast(X,Y,p,hit.guard?'#aaa':color[hit.k])
     label(hit.guard?'가드!':hit.k===3?'게이지 획득  +'+Math.floor(f.lunchTake.take):hit.k===4?'더블 압착!':'부메랑 적중!',X,hit.guard?'#ddd':color[hit.k])
   }else if(color[k]&&!a.done&&(k!==7||a.t<.42)){
     label(({3:'황금 젓가락',4:'더블 식판 샌드',5:'식판 부메랑',7:'앞머리 반격'})[k],x,color[k])
   }
   c.restore();return
 }
 const e=(a,b)=>ease((t-a)/b),drop=clamp((t-2.22)/.99),fade=1-e(4.05,.66)
 if(t>2.22&&fade){
   const [tx,ty]=screen(.95*d,.16),w=1.43*s
   c.save();c.globalAlpha=fade
   tray(c,tx,-w+(ty+w)*drop**2-.24*s*sin(PI*e(3.21,.46)),w,-d*(1-drop)*PI*2-.07)
   if(t>=3.21){
     const p=clamp((t-3.21)/1.1)
     c.strokeStyle='#fff6af';c.lineWidth=H*.014*(1-p)+.01
     c.beginPath();c.ellipse(tx,ty,w*p*1.6,w*p*.36,0,0,PI*2);c.stroke()
     for(let j=0;j<85;j++){
       const u=(j%19)*.07+.28
       c.fillStyle=['#ff9932','#d6ff71','#ffffff','#ff4926'][j%4]
       c.save();c.translate(tx+w*cos(j*7)*p*u,ty+w*(1.67*p*p-p*(1.47+u)));c.rotate(j+8*p)
       c.fillRect(-w*.024,0,w*.048,w*.023);c.restore()
     }
   }
   c.restore()
 }
 for(const at of [1.21,5.27])sparkle(c,x+d*.101*s,y-.024*s,s*.16*sin(PI*e(at,.57)))
 c.fillStyle='#060916';c.fillRect(0,0,W,H*.08);c.fillRect(0,H*.91,W,H*.09)
 c.font='italic 900 '+H*.038+'px sans-serif';c.fillStyle='#ffd35c';c.textAlign='left'
 c.fillText('INCOM MMA   /   LUNCH BREAK',.04*W,.055*H)
 c.textAlign='right';c.fillText('12 : 30',W*.96,H*.055)
 c.textAlign='center';c.fillStyle='white'
 c.fillText(t<1.85?'강민승   /   급식실 · 마지막 한 판':t<3.21?'오늘의 특식은…':t<4.66?'초대형 식판 드롭!':'앞머리는 무사합니다.',W*.5,H*.969)
 if(t>5.94){
   c.translate(W*.5,H*.765);c.rotate(-.085)
   const z=.94+.28*sin(PI*e(5.94,.33));c.scale(z,z)
   c.fillStyle='#ffe068';c.fillRect(-H*.323,-H*.08,H*.646,H*.16)
   c.fillStyle='#100d17';c.font='italic 1000 '+H*.09+'px sans-serif';c.fillText('배식 끝!  K.O.',0,H*.033)
 }
 c.restore()
}
