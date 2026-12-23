// Broadcast overlay for the walk-off pitch. All anchors are projected through the live camera.
const clamp=x=>Math.max(0,Math.min(1,x)),ease=x=>clamp(x)**2*(3-2*clamp(x))
const {PI,sin,cos}=Math
function ball(c,x,y,r,t){
 c.save();c.translate(x,y);c.scale(r,r)
 c.shadowBlur=r*.66;c.shadowColor='#ff8b18'
 const shade=c.createRadialGradient(-.31,-.37,.08,-.12,-.13,1.13)
 for(const [p,col] of [[0,'#fff'],[.52,'#fff7da'],[.82,'#cab9a2'],[1,'#514354']])shade.addColorStop(p,col)
 c.beginPath();c.arc(0,0,1,0,PI*2);c.fillStyle=shade;c.fill();c.clip();c.shadowBlur=0
 c.rotate(t*24);c.lineWidth=.05;c.strokeStyle='#bc102a'
 for(const s of [-1,1]){
   c.beginPath();c.arc(s*1.46,0,1.04,0,2*PI);c.stroke()
   for(let i=-6;i<=6;i++){
     const a=i*.145;c.beginPath();c.moveTo(s*(1.46-.94*cos(a)),sin(a)-.03)
     c.lineTo(s*(1.46-1.14*cos(a)),sin(a)+.045);c.stroke()
   }
 }
 c.restore()
}
function impact(c,x,y,r,age){
 if(age<0||age>.46)return
 const p=age/.46
 c.save();c.translate(x,y);c.globalAlpha=1-p
 for(let i=0;i<44;i++){
   c.rotate(2.4)
   c.strokeStyle=['#ff5422','#fff8d0','#ffb600'][i%3]
   c.lineWidth=r*(.009+i%4*.004)*(1-p)
   c.beginPath();c.moveTo(r*(.13+p*.6),0);c.lineTo(r*(.21+.093*(i%7)+p*.76),r*.024);c.stroke()
 }
 c.strokeStyle='white';c.lineWidth=r*.035*(1-p)
 c.beginPath();c.arc(0,0,r*(.13+.75*p),0,2*PI);c.stroke();c.restore()
}
function shield(c,w,h,t){
 const rng=i=>Math.abs(sin(i*21.1)*574.31)%1
 c.save();c.translate(w*.5,h*.52);c.globalAlpha=.78*ease((t-3.56)/.06)
 c.shadowColor='#0e1527';c.shadowBlur=2
 for(let i=0;i<21;i++){
   const a=2*PI*(i+rng(i)*.5)/21
   c.save();c.rotate(a);c.strokeStyle='#eefaff';c.lineWidth=h*(i%3?.0013:.003)
   const len=h*(.42+rng(i+58)*.64)
   c.beginPath();c.moveTo(h*.074,0)
   for(let j=1;j<=8;j++){
     const x=len*j/8,y=h*(rng(i*15+j)-.5)*.071
     c.lineTo(x,y)
     if(j%3===0){c.lineTo(x+h*.08,y+h*.068);c.moveTo(x,y)}
   }
   c.stroke();c.restore()
 }
 c.restore()
}
export function drawReview(c,screen,hand,f){
 const t=f.showtime,{u,replay}=f.review,d=f.dir,w=c.canvas.width,h=c.canvas.height,S=Math.min(w/1080,h/720)
 const text=(v,x,y,size,color='#fff',font='impact',align='center')=>{
   c.fillStyle=color;c.font='italic '+size*S+'px '+font+',sans-serif';c.textAlign=align;c.fillText(v,x,y)
 }
 c.save()
 const shade=c.createRadialGradient(w*.5,h*.46,h*.17,w*.5,h*.49,Math.max(w*.58,h*.75))
 shade.addColorStop(0,'#01041100');shade.addColorStop(1,'#010314db');c.fillStyle=shade;c.fillRect(0,0,w,h)
 const [hx,hy]=hand(f.id),[ox,oy]=screen(d*.92,1.25)
 if(u<2.9){
   const p=clamp((u-2.30)/.60),start=screen(-d*.09,1.51,.12)
   const px=p?start[0]+(ox-start[0])*p:hx,py=p?start[1]+(oy-start[1])*p-43*S*sin(p*PI):hy
   if(p){
     const g=c.createLinearGradient(start[0],start[1],px,py)
     g.addColorStop(0,'#ff3b0a00');g.addColorStop(.82,'#ff6822ab');g.addColorStop(1,'#fffce8')
     c.beginPath();c.moveTo(...start);c.quadraticCurveTo((px+start[0])/2,py-30*S,px,py)
     c.lineWidth=S*22;c.strokeStyle=g;c.stroke()
   }
   ball(c,px,py,S*(p?16+20*sin(PI*p):20)*ease((u-.25)/.28),u)
 }
 impact(c,ox,oy,h*.52,u-2.9)
 if(u>=3.56&&u<5.08){
   shield(c,w,h,u);impact(c,w*.5,h*.52,h*.81,u-3.56)
 }
 if(t>=5.08&&t<7.12){
   c.strokeStyle='#ffcb35';c.lineWidth=4*S;c.strokeRect(w*.025,h*.113,w*.95,h*.76)
   c.fillStyle='#ffcb35';c.fillRect(w*.025,h*.113,243*S,45*S)
   text('VIDEO REVIEW   /   0.6×',w*.025+12*S,h*.113+32*S,25,'#161523','impact','left')
   c.fillStyle='#ffcb35';c.fillRect(w*.025,h*.87,w*.95*(t-5.08)/2.04,5*S)
 }
 c.fillStyle='#05070e';c.fillRect(0,0,w,h*.093);c.fillRect(0,h*.90,w,h*.1)
 text('INCOM MMA   /   FULL COUNT',w*.037,h*.064,29,'#fff','impact','left')
 text('3 B    2 S    2 OUT',w*.963,h*.064,28,'#ffc643','impact','right')
 const caption=t<2.3?'딱승현   /   마지막 한 구':t<3.56?'구속 측정 불가':t<5.08?'중계석 카메라  01':t<7.12?'비디오 판독 중':'판독 결과   /   공은 볼, 선수는 아웃!'
 text(caption,w/2,h*.968,32,'#fff','kr')
 if(t>=7.53){
   c.save();c.translate(w/2,h*.72);c.rotate(-.076)
   const scale=1+.68*(1-ease((t-7.53)/.16));c.scale(scale,scale)
   c.fillStyle='#be0d24';c.fillRect(-223*S,-59*S,446*S,116*S)
   c.strokeStyle='white';c.lineWidth=3*S;c.strokeRect(-216*S,-52*S,432*S,102*S)
   text('OUT!   /   K.O.',0,32*S,82);c.restore()
 }
 const wipe=Math.max(0,...[5.08,7.12].map(at=>1-Math.abs(t-at)/.105))
 if(wipe){c.globalAlpha=wipe;c.fillStyle='#e5eeff';c.fillRect(0,0,w,h)}
 c.restore()
}
