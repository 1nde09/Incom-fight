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
   const u=a?a.t/a.d:0
   if(k===5||k===4){
     const p=sin(PI*u),dist=k===5?Math.min(2.4,Math.abs(o.x-f.x)):.91
     const [tx,ty]=screen(f.x+d*(.31+(dist-.31)*p),1.09+.27*p)
     tray(c,tx,ty,s*(k===4?.85:.48)*ease(u*6)*ease((1-u)*6),k===5?u*PI*4*d:-.23*d)
   }
   if(f.lunchTake){
     const p=clamp((time-f.lunchTake.at)/.56)
     if(p<1){
       const [px,py]=screen(o.x+(f.x-o.x)*ease(p),1.25+.74*sin(PI*p))
       tray(c,px,py,s*.45,.2*sin(p*9))
     }
   }
   if(k===7)sparkle(c,x+d*.13*s,y-.012*s,s*.14*sin(u*PI))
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
 c.fillText('CL   /   LUNCH BREAK',.04*W,.055*H)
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
