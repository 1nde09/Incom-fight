// World-space section of the arena. All dimensions here use 200 units per metre.
const {PI,sin,cos}=Math,T=PI*2
const sat=x=>Math.max(0,Math.min(1,x)),smooth=x=>sat(x)**2*(3-2*sat(x))
const noise=i=>{const n=sin(i*128.395+72.4)*4184.91;return n-Math.floor(n)}
const colors=['#76caff','#34e6ff','#ffb340','#ff3859']
const zones=['ARENA','PARKING','POWER','VAULT']
function line(c,col,w,...p){
 c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.moveTo(p[0],p[1])
 for(let i=2;i<p.length;i+=2)c.lineTo(p[i],p[i+1])
 c.stroke()
}
function poly(c,col,...p){
 c.fillStyle=col;c.beginPath();c.moveTo(p[0],p[1])
 for(let i=2;i<p.length;i+=2)c.lineTo(p[i],p[i+1])
 c.closePath();c.fill()
}
function rect(c,col,x,y,w,h){c.fillStyle=col;c.fillRect(x,y,w,h)}
function grad(g,...colors){colors.forEach((col,i)=>g.addColorStop(i/(colors.length-1),col));return g}
function circle(c,x,y,r,col,width=0){
 c.beginPath();c.arc(x,y,r,0,T)
 if(width){c.strokeStyle=col;c.lineWidth=width;c.stroke()}
 else {c.fillStyle=col;c.fill()}
}
function glow(c,x,y,r,color){
 circle(c,x,y,r,grad(c.createRadialGradient(x,y,0,x,y,r),color,color.slice(0,7)+'35',color.slice(0,7)+'00'))
}
function label(c,text,x,y,size,col,align='center',face='impact'){
 c.fillStyle=col;c.font=size+'px '+face;c.textAlign=align;c.fillText(text,x,y)
}
function stripes(c,x,y,n,size,col){
 rect(c,'#080e1a',x,y,n*size,size*.58)
 for(let j=0;j<n;j++){
   const a=x+size*j
   poly(c,col,a,y+size*.58,a+size*.35,y,a+size*.78,y,a+size*.43,y+size*.58)
 }
}
function vent(c,x,y,r,color,t){
 c.save();c.translate(x,y)
 circle(c,0,0,r+8,'#040814')
 circle(c,0,0,r+1,'#45566b',8)
 circle(c,0,0,r-6,color+'6a',2)
 c.save();c.rotate(t*2.8)
 for(let j=0;j<8;j++){
   c.rotate(PI/4)
   poly(c,'#293346',0,0,r*.63,-r*.65,r*.89,-r*.19,r*.28,r*.03)
   line(c,color+'96',2,0,0,r*.63,-r*.65,r*.8,-r*.4)
 }
 c.restore()
 for(let i=-4;i<=4;i++){
   const half=Math.sqrt(1-(i/5)**2)*(r-6)
   line(c,'#0c111f',3,-half,r*i/5,half,r*i/5)
 }
 circle(c,0,0,r*.22,'#0a1122');circle(c,0,0,r*.13,'#34455b')
 c.restore()
}
function chamber(c,i,t,age){
 const col=colors[i]
 rect(c,grad(c.createLinearGradient(0,-644,0,0),'#020611','#17243a','#25364b','#0d1728'),-1600,-645,3200,655)
 for(let x=-1120;x<=1120;x+=160){
   rect(c,'#0306157a',x,-584,3,500)
   rect(c,'#76839734',x+3,-581,1,460)
   for(let y=-526;y<-70;y+=130){
     rect(c,'#0006116a',x,y,160,1)
     for(let dx of [10,150])circle(c,x+dx,y+10,2,'#0b1323')
   }
 }
 // Recessed lift, fan bank and bank-vault wheel distinguish the three storeys.
 rect(c,'#060d1e',-219,-427,438,388)
 rect(c,'#334254',-204,-413,408,372)
 rect(c,'#0c1425',-196,-405,392,355)
 if(i===1){
   for(let j=0;j<18;j++){
     const y=-395+j*19
     rect(c,'#20324b',-186,y,372,15);rect(c,'#385069',-186,y,372,2)
   }
   for(let d of [-1,1]){
     const x=d*102
     poly(c,col+'8c',x-39,-216,x,-257,x+39,-216,x+39,-197,x,-238,x-39,-197)
   }
 }else if(i===2){
   for(let x of [-94,94])for(let y of [-314,-142])vent(c,x,y,74,col,t)
 }else{
   circle(c,0,-225,172,'#222f46');circle(c,0,-225,161,'#080f21',13)
   circle(c,0,-225,144,col+'88',3)
   for(let j=0;j<12;j++){
     c.save();c.translate(0,-225);c.rotate(j*T/12)
     rect(c,'#445168',-16,119,32,44);rect(c,'#182238',-10,127,20,28)
     line(c,'#0c1424',11,0,0,0,96);c.restore()
   }
   circle(c,0,-225,83,'#090f20',17);circle(c,0,-225,37,col,5)
 }
 for(const d of [-1,1]){
   c.save();c.scale(d,1)
   rect(c,'#0b1324',226,-451,46,408)
   rect(c,'#344257',230,-451,8,400)
   rect(c,col,237,-388,3,282)
   rect(c,'#0a1326',280,-352,465,62)
   rect(c,col+'88',280,-347,465,49)
   for(let x=490;x<935;x+=238){
     rect(c,'#080f1c',x,-550,49,530)
     rect(c,'#3b4863',x+4,-545,9,500)
     rect(c,col,x+6,-298,4,140)
     stripes(c,x,-120,2,24,col)
   }
   for(let k=0;k<3;k++){
     let y=-504+k*26
     rect(c,grad(c.createLinearGradient(0,y,0,y+22),'#465673','#222e45','#020919'),-4,y,1024,23)
     for(let x=44;x<900;x+=144)rect(c,'#121b2f',x,y-2,9,26)
   }
   for(let j=0;j<2;j++){
     let x=j?288:52, y=j?-412:-374
     const pulse=age>0&&age<.48&&sin(66*age+j)<-.3
     rect(c,'#0b1123',x-9,y-10,122,25)
     if(!pulse){
       poly(c,grad(c.createLinearGradient(0,y,0,y+300),col+'34',col+'00'),x,y,x+99,y,x+206,y+318,x-120,y+318)
       glow(c,x+51,y,148,col+'62')
       rect(c,col,x-3,y-3,106,11);rect(c,'#f2ffff',x,y,99,5)
     }
   }
   c.restore()
 }
 label(c,'B'+i,-362,-178,137,'#dfeaf7')
 label(c,zones[i],-362,-133,27,col)
 stripes(c,-438,-108,10,16,col)
 if(i===1){
   rect(c,'#0d1729',295,-254,146,132)
   label(c,'P',368,-148,108,col)
 }else if(i===2)vent(c,367,-204,72,col,-t)
 else{
   poly(c,col,365,-270,426,-160,304,-160)
   poly(c,'#131e34',365,-254,413,-169,317,-169)
   label(c,'!',365,-181,60,col)
 }
 // Perspective floor grid.
 rect(c,grad(c.createLinearGradient(0,-76,0,32),'#121b2b','#3a4b61','#1a2638'),-1600,-76,3200,112)
 for(let k=-9;k<=9;k++)line(c,'#0b1225a1',2,k*95,-76,k*168,25)
 for(let y of [-62,-40,-9])line(c,'#0a101d',1,-1300,y,1300,y)
 for(let d of [-1,1])poly(c,col+'88',d*130,-76,d*141,-76,d*238,31,d*216,31)
}
function arena(c,t){
 rect(c,grad(c.createLinearGradient(0,-580,0,0),'#020612','#102546','#040c1d'),-1600,-645,3200,670)
 const p=smooth((t-1.56)/1.02)
 for(let d of [-1,1]){
   c.save();c.scale(d,1)
   for(let j=0;j<75;j++){
     const x=noise(j*117)*704,y=-141-noise(j)*229
     circle(c,x,y,noise(73*j)*7+2,'#344369')
     if(j%8===1)glow(c,x,y,10,'#ecf6ff')
   }
   for(let j=0;j<7;j++){
     let x=57+j*108,y=-458+54*sin(j)*p
     glow(c,x,y,87,'#77ccff');rect(c,'#f8ffff',x-21,y-6,42,12)
   }
   c.translate(420,0);c.rotate(p*.85)
   rect(c,'#030918',-24,-439,48,468)
   rect(c,d>0?'#0088ff':'#e3314a',-24,-397,48,23)
   line(c,'#0a1020',18,0,-410,-415,-410+245*p)
   for(let j=0;j<39;j++)line(c,'#141931',2,-j*12,-410+j*7*p,-j*12+355,-40)
   c.restore()
 }
 rect(c,'#637a9e',-1500,-67,3000,94)
}
function slab(c,i,age,delay){
 const gap=i===3?0:smooth((age-delay+.12)/.245)
 const col=colors[i]
 if(gap>0)poly(c,'#04091a',-249*gap,-78,249*gap,-78,326*gap,-27,219*gap,35,-258*gap,35,-326*gap,-25)
 // Two independent torn edges expose the next room below.
 for(let d of [-1,1]){
   c.save();c.scale(d,1)
   const g=gap*(249+12*d)
   c.beginPath();c.moveTo(g,-78);c.lineTo(g*1.29,-38);c.lineTo(g*1.10,4)
   c.lineTo(g*1.17,28);c.lineTo(g*.96,66);c.lineTo(1500,66);c.lineTo(1500,-78);c.closePath()
   c.save();c.clip()
   rect(c,i?'#314359':'#6d83a4',0,-78,1500,104)
   for(let j=0;j<10;j++)line(c,'#151b2e88',2,j*93,-78,j*164,21)
   rect(c,'#627385',0,15,1500,6)
   rect(c,grad(c.createLinearGradient(0,19,0,68),'#293548','#111627','#040819'),0,21,1500,49)
   stripes(c,0,24,48,28,col)
   rect(c,'#78879d',0,43,1500,3)
   for(let j=0;j<20;j++)circle(c,j*72,53,3,'#8595a7')
   if(age>=0){
     for(let j=0;j<9;j++){
       let x=0,y=-2
       for(let k=1;k<9;k++){
         const nx=k*69*smooth(age*7),ny=(j-4)*k*4+(noise(k+j*9+d)*43-20)
         line(c,'#050917',8-k*.83,x,y,nx,ny)
         if(k%2===1)line(c,'#0d1524',3,nx,ny,nx+23,ny-32)
         x=nx;y=ny
       }
     }
   }
   c.restore()
   if(g>3){
     poly(c,'#0d182b',g,-78,g*1.29,-38,g*1.10,4,g*1.17,28,g*.96,66,g*.76,37,g*.88,0)
     line(c,'#a7b2bd',4,g,-78,g*1.29,-38,g*1.10,4,g*1.17,28)
     for(let j=0;j<4;j++)line(c,'#141a2a',5,g*.89,j*16,g*.65,j*17+19)
   }
   c.restore()
 }
 if(i===3&&age>0){
   const p=smooth(age/.25)
   c.save();c.scale(1,.16);circle(c,0,0,248*p,'#0a1020')
   circle(c,0,0,241*p,'#737380',7);c.restore()
 }
}
function chunk(c,x,y,r,angle,light){
 c.save();c.translate(x,y);c.rotate(angle);c.scale(r,r)
 poly(c,'#091021',-1,-.54,-.25,-1,.94,-.68,1,.4,.34,.86,-.79,.68)
 poly(c,'#4b5a73',-1,-.54,-.25,-1,.94,-.68,.42,-.11,-.66,.14)
 poly(c,'#232d42',-.66,.14,.42,-.11,.34,.86,-.79,.68)
 line(c,light,.076,-.99,-.54,-.25,-1,.94,-.68)
 c.restore()
}
function rubble(c,age,i,front){
 if(age<0||age>1.8)return
 for(let k=front?1:0;k<56;k+=2){
   const seed=97*i+k*11+13,d=noise(seed)>.5?1:-1
   const a=age-noise(seed+8)*.135
   if(a<0)continue
   const x=d*(24+noise(seed+5)*145+a*(155+noise(seed+2)*576))
   const y=5-a*(90+noise(seed+1)*643)+760*a*a
   if(front&&Math.abs(x)<158&&y<8)continue
   const r=4+noise(seed+7)**2*34
   chunk(c,x,y,r,noise(seed+3)*10+a*(noise(seed+9)-.5)*16,colors[i])
 }
}
export function drawShaft(c,p,screen,w,h){
 const [cx,ground]=screen(p.center,0),scale=(screen(p.center+1,0)[0]-cx)/200
 c.save();rect(c,'#050912',0,0,w,h);c.translate(cx,ground);c.scale(scale,scale)
 for(let i=0;i<4;i++){
   const y=p.height*200*i,age=p.t-p.landings[i]
   if(ground+y*scale<-125*scale||ground+(y-660)*scale>h)continue
   c.save();c.translate(0,y)
   if(!i)arena(c,p.t)
   else chamber(c,i,p.t,age)
   c.restore()
 }
 for(let i=0;i<4;i++){
   const y=p.height*200*i,age=p.t-p.landings[i]
   c.save();c.translate(0,y)
   slab(c,i,age,p.breakDelay[i]||0)
   rubble(c,age,i,false)
   if(i<3&&age>=p.breakDelay[i]){
     const a=age-p.breakDelay[i]
     if(a<1.32)for(let j=0;j<14;j++){
       const x=(j-6.5)*(35+9*a),y=(465+370*noise(j))*a*a+145*a
       chunk(c,x,y,13+noise(j*5)*22,j+a*5,'#8d9aaf')
     }
   }
   c.restore()
 }
 c.restore()
 wreckage(c,p.t,w,h)
 const [x,y]=screen(p.center,-p.depth)
 c.save();c.translate(x,y);c.scale(scale,.126*scale)
 c.globalAlpha=.57*(1-p.air)
 circle(c,0,0,185,'#020616')
 c.restore()
}
function shock(c,age,i){
 if(age<0||age>1.02)return
 const pulse=sat(age/.67),col=colors[i]
 c.save()
 c.globalAlpha=(1-pulse)**1.6
 c.save();c.scale(1,.22)
 for(let k=0;k<2;k++){
   const radius=52+Math.sqrt(pulse)*(583+k*193)
   circle(c,0,0,radius,k?'#fff7c4':col,21-k*9)
 }
 c.restore()
 for(let j=0;j<62;j++){
   const d=j%2?1:-1,n=noise(j*17)
   const x=d*(72+age*(478+718*n))
   const y=age*(-1100*noise(j*23)+560*age)
   line(c,j%4?'#ffde79':col,2+5*noise(j),x,y,x+d*(.09*Math.abs(x)+8),y*1.11)
 }
 c.restore()
 c.save()
 c.globalAlpha=.61*(1-age/1.03)
 for(let d of [-1,1])for(let j=0;j<10;j++){
   const x=d*(156+noise(4*j)*110+age*(160+j*32))
   const y=-noise(15*j)*114*age
   glow(c,x,y,28+age*113+noise(9*j)*31,'#bac7daab')
 }
 c.restore()
}
function sparks(c,x,y,t){
 for(let j=0;j<20;j++){
   const u=(t*1.26+noise(j))%1
   const dx=(noise(j*9)-.5)*102
   line(c,'#ffb54c',1.5,x+dx*u,y+229*u*u,x+dx*(u+.02),y+229*(u+.026)**2)
 }
}
// Cage panels shear off their posts before the cutaway exposes the next slab.
function wreckage(c,t,w,h){
 const a=t-1.55
 if(a<0||a>1.1)return
 const f=smooth(a/.95)
 for(let d of [-1,1]){
   c.save()
   c.translate(w*.5+d*(w*.49-h*.23*f),h*(.76+f*.24))
   c.scale(d*h/540,h/540);c.rotate(-.14-f*(d>0?.74:.6))
   c.globalAlpha=.93*(1-smooth((a-.59)/.38))
   const color=d===1?'#368dff':'#f0264e'
   poly(c,'#0a112955',0,-420,308,-408,308,0,0,0)
   for(let k=0;k<35;k++){
     line(c,'#0f1c3299',2,k*10,-416,k*10+173,-4)
     if(k<17)line(c,'#0f1c32',2,0,-416+24*k,309,-416+24*k)
   }
   rect(c,'#030917',-15,-413,33,439)
   rect(c,'#394963',-10,-413,6,425)
   rect(c,color,-15,-399,33,18)
   rect(c,color,-15,-63,33,18)
   line(c,'#070914',24,1,-412,330,-412)
   line(c,'#425578',4,1,-418,330,-418)
   c.save();c.translate(45-149*f,-343+376*f);c.rotate(.3+2.15*f)
   rect(c,'#040918',-76,-22,152,44)
   for(let j=-2;j<=2;j++){
     glow(c,28*j,0,27,'#72dbff')
     rect(c,'#edffff',28*j-10,-8,20,16)
   }
   c.restore()
   sparks(c,0,-391,a)
   c.restore()
 }
}
export function drawCollapse(c,players,screen,title){
 const [lee,son]=players,p=son.press,{t,center,depth,floor,air,recoil}=p
 const w=c.canvas.width,h=c.canvas.height,v=Math.min(w/1.44,h),col=colors[Math.max(0,floor)]
 const [cx,cy]=screen(center,-depth),scale=Math.abs(cy-screen(center,1-depth)[1])/200
 c.save();c.lineJoin='round'
 if(t>.55&&t<1.55){
   const [x,y]=screen(son.x,son.jump*1.21+.8-.28*son.dive)
   const power=smooth((t-.55)/.3)
   c.save();c.translate(x,y);c.globalAlpha=power*.82;c.globalCompositeOperation='lighter'
   for(let j=0;j<22;j++){
     const a=T*j/22+t*1.4,l=scale*(158+17*sin(j*71+14*t))
     line(c,'#5ddcff',scale*3,l*cos(a),l*sin(a),l*cos(a-.21)*.98,l*sin(a-.21)*.98)
   }
   c.restore()
 }
 if(!p.cross&&floor===0){
   c.save();c.translate(cx,cy);c.scale(scale,scale*.38)
   for(let j=0;j<26;j++){
     let x=0,y=0
     for(let k=1;k<9;k++){
       let a=j*2.4+noise(j*6+k)*.22,r=(52+noise(j*9)*65)*k*smooth(p.age/.24)
       let dx=cos(a)*r,dy=sin(a)*r
       line(c,'#080c1d',13-k,x,y,dx,dy)
       if(k%2)line(c,'#9eeaff',3,x,y+6,dx,dy+6)
       x=dx;y=dy
     }
   }
   c.restore()
 }
 if(!p.cross)wreckage(c,t,w,h)
 if(p.cross){
   // Loose cables and showers of sparks hang from the jagged ceiling overhead.
   for(let i=0;i<3;i++){
     const a=t-p.landings[i]-p.breakDelay[i]
     if(a<0||a>1.75)continue
     const [x,y]=screen(center,-i*p.height)
     c.save();c.translate(x,y);c.scale(scale,scale)
     for(let d of [-1,1]){
       const ex=d*(312+38*sin(6*a)),ey=182+39*d
       c.beginPath();c.moveTo(388*d,22);c.quadraticCurveTo(372*d,154,ex,ey)
       c.lineWidth=8;c.strokeStyle='#060b17';c.stroke()
       sparks(c,ex,ey,a)
     }
     c.restore()
   }
 }
 if(air>0||t>1.11&&t<1.55){
   const speed=air||smooth((t-1.11)/.44)
   c.save();c.globalAlpha=speed*.54
   for(let k=0;k<50;k++){
     const r=noise(k+54),x=cx+(k%2?1:-1)*(.24*h+.64*w*r)
     const y=h*((noise(k*9)-t*(1+r))%1+1)%h
     line(c,k%3?col:'#fff',1+2*r,x,y,x,y-h*(.1+.27*r))
   }
   c.restore()
 }
 for(let i=0;i<=floor;i++){
   const age=t-p.landings[i]
   if(age>1.8)continue
   const [x,y]=screen(center,-i*p.height)
   c.save();c.translate(x,y);c.scale(scale,scale)
   shock(c,age,i)
   rubble(c,age,i,true)
   c.restore()
 }
 const glare=1-sat(Math.abs(t-1.79)/.107)
 if(glare>0){c.save();c.globalAlpha=glare;rect(c,'#d6fbff',0,0,w,h);c.restore()}
 const vignette=c.createRadialGradient(w*.5,h*.5,h*.23,w*.5,h*.5,Math.hypot(w,h)*.52)
 rect(c,grad(vignette,'#00000900','#06021423','#000309bd'),0,0,w,h)
 if(floor===3){
   const u=p.age,fade=smooth((u-.25)/.26)
   const [x,y]=screen(lee.x+son.dir*.60,.56-depth)
   c.save();c.globalAlpha=fade
   for(let i=0;i<4;i++){
     const a=i*PI/2+t*4.1
     c.save();c.translate(x+cos(a)*scale*53,y+sin(a)*scale*13)
     c.rotate(t*4+i);c.beginPath()
     for(let j=0;j<10;j++){const r=scale*(j%2?5:13);c.lineTo(cos(j*PI/5)*r,sin(j*PI/5)*r)}
     c.fillStyle='#ffdb50';c.fill();c.restore()
   }
   c.restore()
   const f=smooth((u-.15)/.245)
   if(f>0){
     c.save()
     c.translate(w/2+son.dir*v*(.238+.077*p.getUp),h*.342);c.rotate(-.094)
     c.transform(1,0,-.14,1,0,0)
     const size=f*(1+.13*sin(PI*sat((u-.18)/.38)))
     c.scale(size,size)
     c.font=v*.213+'px impact';c.lineWidth=v*.021;c.strokeStyle='#070d1d';c.textAlign='center'
     c.strokeText('K.O.',0,0);c.fillStyle='#005ef7';c.fillText('K.O.',0,0)
     c.fillStyle=grad(c.createLinearGradient(0,-.19*v,0,0),'#fff','#a5f6ff','#27bcff')
     c.fillText('K.O.',0,-.012*v)
     rect(c,'#09142b',-v*.19,.018*v,.38*v,.067*v)
     label(c,'손승운   승리',0,v*.068,v*.044,'#f5fbff','center','kr')
     c.restore()
   }
 }
 const letter=h*.085*smooth(t/.33)
 rect(c,'#02040c',0,0,w,letter);rect(c,'#02040c',0,h-letter,w,letter)
 c.globalAlpha=smooth((t-.13)/.25)
 c.save();c.translate(w*.044,h*.057);c.transform(1,0,-.18,1,0,0)
 label(c,'KO',0,0,.033*v,'#27baff','left')
 label(c,'FINISH',.045*v,0,.033*v,'white','left')
 label(c,title,.17*v,0,.035*v,'#e7f0ff','left','kr');c.restore()
 const stage=Math.max(0,floor)+(p.progress>.53?1:0)
 for(let j=0;j<4;j++){
   let x=w*.948-(3-j)*.091*v
   const active=stage===j
   rect(c,active?colors[j]:'#19253d',x-.039*v,h*.024,.078*v,h*.042)
   label(c,j?'B'+j:'1F',x,h*.057,.028*v,active?'#060b1a':'#7388ac')
 }
 if(stage>0)label(c,'지하 '+stage+'층',w*.5,h*.969,.036*v,colors[stage],'center','kr')
 c.restore()
}
