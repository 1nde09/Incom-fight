const ox=new Image()
ox.src='ox.webp'
const {sin,cos,PI}=Math,clamp=x=>Math.max(0,Math.min(1,x)),smooth=x=>clamp(x)**2*(3-2*clamp(x))
export function jangsaFX(c,screen,f,o){
 const t=f.showtime,d=f.dir,W=c.canvas.width,H=c.canvas.height,e=(a,b)=>smooth((t-a)/b)
 const {turn,height,grip}=f.champ
 c.save()
 const [X,Y]=screen(o.x,height,o.z)
 if(t<5.28){
   c.save();c.globalAlpha=grip;c.translate(X,Y);c.rotate(o.dir*(-o.carried.roll)*cos(turn))
   const s=Math.abs(screen(o.x,height+.3,o.z)[1]-Y)
   c.scale(s,s)
   c.fillStyle=o.id?'#1b77ff':'#fa1835';c.strokeStyle='#fff4b7';c.lineWidth=.026
   c.beginPath();c.roundRect(-.56,-.13,1.12,.26,.08);c.fill();c.stroke()
   c.beginPath();c.moveTo(.12,0);c.lineTo(.35,.53);c.lineTo(.13,.47);c.lineTo(-.07,.04);c.fill();c.stroke()
   c.fillStyle='#ffcd53';c.beginPath();c.arc(0,0,.12,0,PI*2);c.fill();c.restore()
 }
 if(t>2&&t<4.55){
   c.save();c.globalAlpha=e(2,.48)*(1-e(4.15,.4))
   for(let j=0;j<11;j++){
     c.beginPath()
     for(let i=0;i<24;i++){
       let a=turn-.064*i+j*1.45,r=.82+j*.065
       c.lineTo(...screen(f.x+d*r*cos(a),1.14+j*.067-.009*i,-r*sin(a)))
     }
     c.strokeStyle=['#ffb12c98','#ffdc7caa','#fffad376'][j%3];c.lineWidth=H*(.002+.001*(j%4));c.stroke()
   }
   c.restore()
 }
 if(t>=5.2&&t<6.65){
   const p=clamp((t-5.2)/1.45),[x,y]=screen(.75*d,.08)
   c.save();c.translate(x,y);c.globalAlpha=1-smooth(p)
   c.strokeStyle='#fff7ba';c.lineWidth=H*.017*(1-p);c.beginPath();c.ellipse(0,0,H*p*1.87,H*p*.34,0,0,PI*2);c.stroke()
   for(let i=0;i<195;i++){
     const q=p*(.74+(i%8)*.067),u=H*q
     c.fillStyle=['#fcda91','#e2a246','#fff4bd','#b66928'][i%4]
     c.save();c.translate(1.4*u*sin(i*9),u*(2.62*q-1.85-.98*cos(i*6)))
     c.rotate(i+p*10);c.fillRect(0,0,H*(.006+i%7*.003),H*.009);c.restore()
   }
   c.restore()
 }
 if(t>6.1&&ox.naturalWidth){
   const enter=e(6.1,.83),hop=Math.abs(sin((t-6.1)*8))*H*.095*(1-enter)
   const x=W/2+d*(W*(1-enter)+Math.min(W*.243,H*.395)),y=H*.79
   const s=Math.min(.55*H,.4*W)
   c.save();c.translate(x,y);c.scale(d,1)
   c.fillStyle='#35180b63';c.beginPath();c.ellipse(0,0,s*.45,s*.065,0,0,PI*2);c.fill()
   c.translate(0,-hop);c.rotate(-.055*sin(9*t)*(1-enter));c.drawImage(ox,-s/2,-s,s,s);c.restore()
 }
 if(t>7.22){
   const p=t-7.22
   for(let i=0;i<100;i++){
     c.save();c.translate(W*(.5+.52*sin(i*13+p*.6)),H*((i*.317+p*.56)%1.35-.29))
     c.rotate(i+7*p);c.fillStyle=['#ffe06b','#f34731','#42aeff','#fff'][i%4];c.fillRect(0,0,H*.018,H*.008);c.restore()
   }
   c.save();c.translate(W/2,H*.78);c.rotate(-.045)
   const scale=1+.19*sin(PI*e(7.22,.35));c.scale(scale,scale)
   c.fillStyle='#ffe27e';c.fillRect(-H*.425,-.088*H,.85*H,.176*H)
   c.fillStyle='#1c1116';c.fillRect(-H*.418,-.08*H,.836*H,.16*H)
   c.fillStyle='#ffdb73';c.font='italic 1000 '+H*.091+'px sans-serif';c.textAlign='center';c.fillText('천하장사 이승준',0,H*.031);c.restore()
 }
 c.fillStyle='#100d16';c.fillRect(0,0,W,.075*H);c.fillRect(0,.914*H,W,.086*H)
 c.font='italic 900 '+H*.038+'px sans-serif';c.fillStyle='#ffda68';c.textAlign='left';c.fillText('INCOM MMA   /   씨름 특집',W*.03,H*.053)
 c.textAlign='right';c.fillText(t<5.2?'황소 대회전':'한판승   /   K.O.',W*.97,H*.053)
 c.fillStyle='white';c.font='900 '+H*.043+'px sans-serif';c.textAlign='center'
 c.fillText(t<1.38?'샅바 잡고!':t<2.48?'번쩍 들어 올립니다!':t<3.31?'한 바퀴!':t<4.56?'두 바퀴!':t<5.2?'과연…?!':t<6.26?'그대로 메치기!':t<7.61?'우승 상품이 직접 걸어옵니다!':'잠깐, 누가 우승한 거죠?',W*.5,H*.973)
 c.restore()
}
