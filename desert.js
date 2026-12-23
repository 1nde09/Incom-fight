const pi=Math.PI,{sin,cos}=Math
const clamp=x=>Math.min(1,Math.max(0,x)),ease=x=>clamp(x)**2*(3-2*clamp(x))
const hash=i=>Math.abs(sin(i*142.34)*2523)%1
function ellipse(c,x,y,w,h,col,ang=0){
 c.fillStyle=col;c.beginPath();c.ellipse(x,y,w,h,ang,0,2*pi);c.fill()
}
function line(c,x,y,X,Y,w,col){
 c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.stroke()
}
function dust(c,x,y,w,h,t,n){
 for(let i=0;i<n;i++){
   const p=(hash(i+6)+t)%1,r=h*(.09+.24*p)*(.5+hash(i+72))
   c.save();c.globalAlpha*=.64*sin(pi*p)
   ellipse(c,x-w*p,y-h*p*hash(i+18),r*1.54,r,['#c36525','#f6b848','#ffe8ac'][i%3])
   c.restore()
 }
}
export function desertSkill(c,screen,f,o,k,u,time){
 if(![3,4,5].includes(k))return
 const [x,y]=screen(f.x,0),s=(y-screen(f.x,1)[1])/100,d=f.dir
 const gap=Math.min(Math.abs(screen(o.x,0)[0]-x)/s,316)
 c.save();c.translate(x,y);c.scale(d*s,s);c.lineCap='round'
 c.globalAlpha=ease(u/.18)*(1-ease((u-.8)/.2))
 if(k===5){
   c.save();c.translate(17,-155);c.rotate(.52+.03*sin(time*18))
   line(c,0,0,62,0,8,'#462119');line(c,0,-1,62,-1,5,'#ffca51')
   for(let i=0;i<7;i++)line(c,6+i*8,-2,6+i*8,1,2,i%3?'#713213':'#fff7af')
   c.restore()
   c.font='bold 22px sans-serif';c.fillStyle='#ffe866'
   for(let i=0;i<3;i++)c.fillText('♪',54+16*i,-147-45*((u*2+i/3)%1))
   const lunge=ease((u-.43)/.25)*(1-ease((u-.74)/.26)),rise=ease((u-.16)/.32)
   const X=76+(gap-81)*lunge,Y=-(119+12*lunge)*rise
   for(let j=55;j>=0;j--){
     const v=j/55,ax=(1-v)*72+v*X+17*sin(v*8+time*6)*sin(v*pi),ay=v*Y-16*sin(pi*v)
     ellipse(c,ax,ay,9,9,'#10262d');ellipse(c,ax,ay,7,7,j%7<2?'#ffd34c':'#15967e')
     ellipse(c,ax+4,ay,2.5,5,'#fff1a8')
   }
   for(const q of [1,.78])ellipse(c,X-4,Y+4,q*17,q*28,q===1?'#092337':'#19cca3',-.45)
   ellipse(c,X+5,Y-8,19,12,'#10202b');ellipse(c,X+7,Y-10,15,9,'#32d39e')
   ellipse(c,X+9,Y-12,4,4,'#fff779');ellipse(c,X+10,Y-12,1.3,3,'#131423')
   for(const side of [-1,1])line(c,X+21,Y-6,X+33,Y-6+side*4,2,'#ff3651')
 }else{
   const superMove=k===4,travel=ease((u-.15)/.39)
   for(let i=0;i<(superMove?210:128);i++){
     const a=hash(i+1),p=travel*(.18+.82*a),v=hash(i+5)-.5
     const X=superMove?90+cos(i+u*21)*(30+80*a):24+p*205
     const Y=superMove?-210*hash(i+3):-116-p*39+v*p*132+36*(u-.5)
     line(c,X,Y,X-3-10*p,Y+3-6*v,1+3*hash(i+8),['#ffb23c','#ffeb8a','#bd5818','#fff4d6'][i%4])
   }
   if(superMove)for(let i=0;i<7;i++){
     c.beginPath();c.ellipse(94,-30-i*24,60+i*8,21,0,u*20+i,u*20+i+4.7)
     c.strokeStyle=i%2?'#ffb52f':'#fff6b0';c.lineWidth=4;c.stroke()
   }
 }
 c.restore()
}
// Original 116 x 96 arcade sprites. Cache twelve gallop poses for each saddle colour.
const frames=new Map()
function camel(frame,kit){
 const key=frame*3+kit
 if(frames.has(key))return frames.get(key)
 const tile=document.createElement('canvas');tile.width=116;tile.height=96
 const c=tile.getContext('2d'),a=frame*pi/6,ink='#351626',tan='#ea9539',light='#ffe49c',shade='#a64624'
 const cloth=['#c52339','#0a9891','#5843bc'][kit]
 c.lineCap='round';c.lineJoin='round';c.translate(0,Math.round(2*cos(2*a)))
 function limb(front,back){
   const h=front?65:27,q=a+(back?.98:0)+(front?pi:0)
   const knee=h+11*sin(q),foot=knee+15*sin(q-.58),lift=Math.max(0,cos(q))*17
   for(const [col,w] of [[ink,9],[back?shade:tan,5]]){
     line(c,h,53,knee,70-lift*.24,w,col);line(c,knee,70-lift*.24,foot,88-lift,w-1,col)
   }
   line(c,foot,88-lift,foot+6,88-lift,5,ink)
 }
 limb(0,1);limb(1,1)
 const shape=(path,col,w=2.6)=>{const p=new Path2D(path);c.strokeStyle=ink;c.lineWidth=w;c.stroke(p);c.fillStyle=col;c.fill(p)}
 shape('M22 44Q13 36 4 51L10 50Q16 42 24 49Z',shade)
 shape('M17 49Q17 40 30 38Q35 18 46 21Q55 20 63 39Q76 43 78 24L81 13L77 5L87 9Q95 5 98 13L110 18Q115 27 105 28L93 25Q91 53 72 59Q49 69 21 58Z',tan,4)
 shape('M81 17L85 7L91 13','#f7bf61',2)
 line(c,94,14,97,13,4,ink);line(c,103,23,111,22,2,ink)
 line(c,104,17,101,26,3,cloth);line(c,102,27,78,42,1.8,ink)
 line(c,89,29,80,48,4,light)
 ellipse(c,106,19,1.5,1,ink)
 limb(0,0);limb(1,0)
 shape('M28 38Q44 32 63 37L59 54L49 58L30 54Z',cloth)
 line(c,31,41,60,40,3,light);line(c,32,51,57,51,2,light)
 shape('M39 45L46 40L53 45L46 51Z','#ffca39',1)
 for(let i=0;i<4;i++)line(c,32+i*8,56,32+i*8,60,2,'#ffe575')
 line(c,39,26,46,24,3,light)
 frames.set(key,tile);return tile
}
export function caravan(c,screen,f,o){
 const W=c.canvas.width,H=c.canvas.height,t=f.showtime,d=f.dir
 const [x,y]=screen(o.x,0),s=H/720
 c.save()
 const sky=c.createLinearGradient(0,0,0,H)
 sky.addColorStop(0,'#390e3ecc');sky.addColorStop(.52,'#ff82112c');sky.addColorStop(1,'#db581199')
 c.fillStyle=sky;c.fillRect(0,0,W,H)
 c.save();c.translate(x,y);c.scale(s*d,s);c.imageSmoothingEnabled=false
 for(let i=0;i<9;i++){
   const group=i%3,lane=Math.floor(i/3),delta=t-[2.05,3.08,4.1][group]-(lane-1)*.19
   const X=delta*1100-91,Y=(lane-1)*58,scale=2.35+.68*lane+(group===2?.4:0)
   if(Math.abs(X)>W/s+420)continue
   ellipse(c,X,Y,scale*53,scale*8,'#29071c6b')
   dust(c,X-82,Y,340,148,t*1.7+i,45)
   c.drawImage(camel(Math.floor(t*24+i*5)%12,(lane+group)%3),X-scale*52,Y-scale*90,116*scale,96*scale)
   dust(c,X+40,Y,220,50,t*2+i,22)
 }
 for(const at of [2.05,3.08,4.1]){
   const p=(t-at)/.49
   if(p<0||p>1)continue
   c.globalAlpha=1-p
   for(let j=0;j<22;j++){
     const a=j*2.39,r=(70+165*hash(j))*(.4+p)
     line(c,r*cos(a),-62+r*sin(a),1.46*r*cos(a),-62+1.46*r*sin(a),8*(1-p),j%2?'#fffede':'#ffbc23')
   }
 }
 c.restore()
 c.fillStyle='#090614';c.fillRect(0,0,W,H*.117);c.fillRect(0,H*.895,W,H*.105)
 c.textAlign='center';c.fillStyle='#ffca53';c.font='italic '+H*.052+'px kr'
 c.fillText('천둥 낙타 대행진',W/2,H*.083)
 c.font='italic '+H*.045+'px impact';c.fillText('INCOM MMA    /    D E S E R T   R U S H',W/2,H*.967)
 if(t>4.86){
   c.globalAlpha=ease((t-4.86)/.33);c.fillStyle='#0a061998';c.fillRect(0,H*.29,W,H*.4)
   c.font='italic '+H*.205+'px impact';c.fillStyle='#ffbc27';c.fillText('K.O.',W*.5,H*.515)
   c.font=H*.079+'px kr';c.fillStyle='white';c.fillText(f.name,W*.5,H*.635)
 }
 c.restore()
}
