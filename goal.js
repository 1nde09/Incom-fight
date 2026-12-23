const {sin,cos,PI}=Math,limit=x=>Math.min(1,Math.max(0,x)),ease=x=>limit(x)**2*(3-2*limit(x))
function oval(c,x,y,a,b,col,r=0){
 c.beginPath();c.ellipse(x,y,a,b,r,0,2*PI);c.fillStyle=col;c.fill()
}
function line(c,col,w,...p){
 c.strokeStyle=col;c.lineWidth=w;c.beginPath()
 for(let i=0;i<p.length;i+=2)c.lineTo(p[i],p[i+1])
 c.stroke()
}
function ball(c,x,y,r,t){
 c.save();c.translate(x,y);c.scale(r,r)
 c.shadowColor='#48eaff';c.shadowBlur=r*.6
 const g=c.createRadialGradient(-.33,-.42,.08,0,0,1)
 g.addColorStop(0,'#fff');g.addColorStop(.7,'#d4eaff');g.addColorStop(1,'#5986ad')
 oval(c,0,0,1,1,g);c.shadowBlur=0;c.clip();c.rotate(t)
 for(let j=-1;j<5;j++){
  c.save();if(j>=0){c.rotate(j*PI*.4);line(c,'#203452',.035,.24,0,.73,0);c.translate(.93,0);c.rotate(PI)}
  c.beginPath()
  for(let i=0;i<5;i++)c.lineTo(.31*cos(i*PI*.4),.31*sin(i*PI*.4))
  c.fillStyle='#0b152c';c.fill();c.restore()
 }
 c.restore()
}
function world(c,screen,x,y,z,t,trail=0){
 const [u,v]=screen(x,y,z),s=Math.abs(screen(x,y+.12,z)[1]-v)
 if(y<.32)oval(c,u,screen(x,0,z)[1],s*1.2,s*.25,'#040b19aa')
 if(trail)for(let i=-2;i<=2;i++)line(c,i?'#4bdeff9c':'white',s*.15,u,v+i*s*.28,u-trail*s*(7-i*i),v+s*1.4)
 ball(c,u,v,s,t)
}
export function wingSkill(c,screen,f,k,u,time){
 const b=f.ball,d=f.dir
 if(b?.active)world(c,screen,b.x,b.y,0,time*26,d)
 else if(k===5&&!f.action.done||k===3||k===4)world(c,screen,f.x+d*(.34+.17*sin(u*13)),.13+(k===4?.95*sin(PI*u):0),f.z||0,time*14)
 if(k===7){
  const [x,y]=screen(f.x,1.4),s=c.canvas.height*.008
  for(let j=0;j<18;j++)oval(c,x+d*s*(18+13*cos(j*8)-19*u),y+s*(36*u-22+sin(j)*16),s,s*.42,'#ffe095',j+u*5)
 }
}
// Front-on broadcast cut. Articulated keeper braces, dives, then recedes through the net.
function keeper(c,x,y,z,reach,fly){
 c.save();c.translate(x,y);c.scale(z,z);c.rotate(.75*reach+fly*5)
 c.lineJoin=c.lineCap='round'
 for(let s of [-1,1]){
  const k=s*(39+fly*32),a=k+s*24+reach*27
  line(c,'#10192e',25,s*16,20,k,77,a,142)
  line(c,'#94f7c5',19,k,83,a,139)
  line(c,'#14223b',20,a,141,a+s*18,146)
  line(c,'#14223b',41,s*13,18,k*.81,58)
  line(c,'#557795',4,s*29,17,k*.81+s*15,55)
  const hx=s*(93-67*reach),hy=-38-86*reach+s*9
  line(c,'#075153',24,s*29,-46,s*63,-14-61*reach,hx,hy)
  line(c,'#39fda6',16,s*29,-49,s*63,-17-61*reach,hx,hy)
  oval(c,hx,hy,16,21,'#efffff',s*.44)
  line(c,'#137c99',5,hx-10,hy+9,hx+10,hy+9)
 }
 const jersey=c.createLinearGradient(-37,0,35,0)
 jersey.addColorStop(0,'#0b7771');jersey.addColorStop(.54,'#55ff99');jersey.addColorStop(1,'#07978c')
 c.fillStyle=jersey;c.beginPath();c.moveTo(-27,25);c.lineTo(-41,-51);c.lineTo(0,-66);c.lineTo(41,-51);c.lineTo(27,25);c.fill()
 line(c,'#113956',7,-33,-45,0,-30,33,-45)
 c.fillStyle='#09213a';c.font='bold 32px sans-serif';c.textAlign='center';c.fillText('1',0,6)
 oval(c,0,-80,23,27,'#c27c52');oval(c,0,-92,25,17,'#13172b')
 for(let s of [-1,1])oval(c,s*10,-79,3,2,'#091730')
 oval(c,0,-68,5,3+reach*3,'#442222')
 c.restore()
}
function goal(c,t,d,W,H){
 const e=(a,b)=>ease((t-a)/b),fly=e(5.16,1.22),crash=e(5.8,.88),dive=e(4.54,.62)
 c.save();c.translate(W/2,H/2);const scale=Math.min(W/960,H/540)
 c.scale(scale*d,scale);c.translate(12*sin(t*72)*crash*(1-crash),8*sin(t*61)*crash*(1-crash))
 const grad=c.createLinearGradient(0,-286,0,266)
 grad.addColorStop(0,'#060d21');grad.addColorStop(.67,'#245878');grad.addColorStop(.68,'#14766b');grad.addColorStop(1,'#052532')
 c.fillStyle=grad;c.fillRect(-1600,-1500,3200,3000)
 for(let i=-9;i<10;i++)line(c,'#6dd8c628',25,i*90,100,i*180,400)
 line(c,'#edfff9',4,-960,148,960,148)
 for(let i=-24;i<=24;i++){
  c.shadowBlur=17;c.shadowColor='#c9f7ff'
  oval(c,i*24,-185,8,4,'#dcfeff');c.shadowBlur=0
 }
 // Masonry, mesh and goalposts are punched through at the save point.
 for(let row=0;row<9;row++)for(let i=-13;i<=13;i++){
  const x=48*i+row%2*24,y=row*29-153
  c.fillStyle=row%2?'#13263e':'#162d48';c.fillRect(x,y,47,28)
 }
 c.save();c.translate(0,-10);c.scale(1+.09*crash,1-.08*crash)
 for(let j=-15;j<=15;j++)line(c,'#bceaff54',1,j*20,-135,j*20,155)
 for(let j=-6;j<=7;j++)line(c,'#bceaff54',1,-300,j*20,300,j*20)
 line(c,'#a1bcce',14,-300,158,-300,-135,300,-135,300,158)
 line(c,'white',7,-303,158,-303,-138,297,-138,297,158)
 c.restore()
 if(t>5.8){
  c.save();c.translate(166,-92);c.beginPath()
  for(let i=0;i<52;i++){let r=(210+37*sin(i*17))*crash;c.lineTo(r*cos(i*PI/26),r*.83*sin(i*PI/26))}
  c.closePath();c.strokeStyle='#9bc5da';c.lineWidth=9;c.stroke();c.clip()
  c.fillStyle='#080d29';c.fillRect(-290,-260,600,600)
  for(let i=0;i<155;i++)oval(c,225*sin(i*5),202*cos(i*16),1,1,'#9dbafd')
  for(let j=-8;j<9;j++){
   const y=91+35*sin(j*8)
   c.fillStyle='#243763';c.fillRect(j*31,y,29,200)
   for(let n=0;n<5;n++)line(c,'#ffc974',3,j*31+6,y+12+13*n,j*31+15,y+12+13*n)
  }
  c.restore()
 }
 const x=85*dive+81*fly,y=-16-36*dive-40*fly,z=1-.97*fly
 oval(c,x,140,65*z,9*z,'#04162299')
 keeper(c,x,y,z,dive,fly)
 const b=limit((t-4.51)/.65),bx=-222*(1-b)+x+83*z,by=98*(1-b)+y-42*z
 for(let i=-3;i<=3;i++)line(c,'#84faff80',(4-Math.abs(i))*3,bx,by,bx-(1-b)*170,by+(1-b)*(160+i*24))
 ball(c,bx,by,(19+65*(1-b)**2)*z,t*17)
 if(t>5.8)for(let i=0;i<118;i++){
  let a=i*17,r=crash*(178+i%13*26),s=3+(i%9)*1.54
  c.save();c.translate(166+r*cos(a),-92+r*sin(a)+152*crash**3);c.rotate(i+t*8)
  c.fillStyle=i%4?'#476584':'#c7efff';c.fillRect(-s,-s,s*1.7,s);c.fillStyle='#192a44';c.fillRect(-s,0,s*1.7,s*.46);c.restore()
 }
 if(t>6.25){
  c.save();c.translate(166,-92);c.rotate(t*4);const r=sin(PI*e(6.25,.63))*46
  for(let j=0;j<4;j++){c.rotate(PI/2);line(c,'#fff',3,0,0,0,r)}
  c.restore()
 }
 c.restore()
}
export function goalCinema(c,screen,f){
 const t=f.showtime,d=f.dir,{width:W,height:H}=c.canvas,e=(a,b)=>ease((t-a)/b)
 c.save()
 if(t<4.51){
  const x=-1.05+.3*e(.74,.45)+1.82*e(1.47,1.34)+.11*e(3.23,.45)+4.9*Math.max(0,t-4.07)
  world(c,screen,d*x,.133+3.39*Math.max(0,t-4.07),.08,t*9*d,t>=4.07?d:0)
 }else if(t<6.99)goal(c,t,d,W,H)
 for(const start of [4.51,5.16,5.8,6.99])if(t>=start&&t<start+.2){
  c.fillStyle='rgba(205,254,255,'+(.87*(1-e(start,.2)))+')';c.fillRect(0,0,W,H)
 }
 c.fillStyle='#040812';c.fillRect(0,0,W,H*.078);c.fillRect(0,H*.912,W,H*.088)
 c.font='italic 900 '+H*.038+'px sans-serif';c.fillStyle='#9bffb3'
 c.textAlign='left';c.fillText('INCOM MMA   /   FINAL  KICK',W*.034,H*.055)
 c.textAlign='right';c.fillText(t<5.16?'90′ + 3':'GOAL  CHECK',W*.966,H*.055)
 c.textAlign='center';c.fillStyle='white';c.font='italic 900 '+H*.044+'px sans-serif'
 c.fillText(t<1.8?'배지원   /   윙어 돌파':t<3.28?'다리 사이로 쏙!':t<5.16?'왼발 슛!':t<5.8?'막았다…?':t<6.99?'골대 뒤까지 뚫었습니다!':'골키퍼도 함께 골인!',W/2,H*.971)
 if(t>=6.99){
  c.translate(W/2,H*.78);c.rotate(-.06);c.scale(1,1)
  c.fillStyle='#99ffb2';c.fillRect(-H*.34,-H*.081,H*.68,H*.16)
  c.fillStyle='#061e27';c.font='italic 1000 '+H*.107+'px sans-serif';c.fillText('GOAL!  K.O.',0,H*.04)
 }
 c.restore()
}
