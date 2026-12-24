import {fitPortrait,kits} from './wardrobe.js'
import {jangsaFX} from './ssireum.js'
import {lunchFX} from './lunch.js'
import {goalCinema,wingSkill} from './goal.js'
import {drawReview} from './review.js'
import {desertSkill,caravan} from './desert.js'
import {arenaScore} from './score.js'
import {setup,render,screen,resize,styleSwitch,graphicLabel,throwingHand} from './ring.js'
import {drawShaft,drawCollapse} from './collapse.js'
import {drawHomeRun} from './homerun.js'
const $=s=>document.querySelector(s),home=$('#home'),hud=$('#hud'),panel=$('#panel'),call=$('#call'),fx=$('#fx'),ctx=fx.getContext('2d')
const names=['이시헌','손승운'],modes=['AI 자동 대전','2인 대전','이시헌 vs AI','AI vs 손승운']
const bindings=[['KeyA','KeyD','KeyS','KeyF','KeyG','KeyH','KeyR','KeyT','KeyE','KeyW','KeyQ','KeyZ','KeyX'],['ArrowLeft','ArrowRight','ArrowDown','KeyJ','KeyK','KeyL','KeyU','KeyI','KeyO','KeyP','KeyY','KeyM','Period']]
const skills=[['섬광 잽','리버 훅','초승달 킥','질풍 스트레이트','홍련 하이킥','탄산 트림포','번개 돌려차기','급식판 반사','160km/h 강속구','슬라이딩 태클'],['해머 잽','철벽 훅','파워 킥','로켓 배치기','빙하 파쇄권','천둥 트림포','지진 찍기','급식판 반사','지축 붕괴']]
const finishNames=['끝내기 홈런','지하 3층 대압착']
let pulse=0,beat=0,burst=0,finale=false,impact=false
const roundLimit=3,roundSeconds=18,restHP=25
let cutTime=0,mode=0,state='home',players=[],time=0,clock=roundSeconds,over=0,shake=0,freeze=0,winner,particles=[],muted=false,ac,noise,master,keys=new Set(),last=0,flash=0
let soundtrack
function matchMusic(){
 const phase=state!=='fight'||muted?'':finale?'finish':interval||over?'break':time<0?'intro':'fight'
 return {phase,hot:phase==='fight'&&(clock<=5||players.some(f=>f.hp<=25)),round}
}
function audio(){
 if(!window.AudioContext)return
 if(!ac){
 ac=new AudioContext();master=ac.createGain();const limiter=ac.createDynamicsCompressor()
 limiter.threshold.value=-7;limiter.ratio.value=10;limiter.knee.value=6
 limiter.attack.value=.003;limiter.release.value=.15
 master.connect(limiter);limiter.connect(ac.destination)
 noise=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate);let data=noise.getChannelData(0)
 for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1
 soundtrack=arenaScore(ac,master,noise,matchMusic)
 }
 master.gain.value=muted?0:.66;ac.resume()
}
function sound(freq,end,dur,amp,type='sine',delay=0){
 if(!ac||muted)return
 let t=ac.currentTime+delay,g=ac.createGain(),o
 if(type==='noise'){o=ac.createBufferSource();o.buffer=noise;let filter=ac.createBiquadFilter();filter.type='bandpass';filter.frequency.setValueAtTime(freq,t);filter.frequency.exponentialRampToValueAtTime(end,t+dur);o.connect(filter);filter.connect(g)}
 else{o=ac.createOscillator();o.type=type;o.frequency.setValueAtTime(freq,t);o.frequency.exponentialRampToValueAtTime(end,t+dur);o.connect(g)}
 g.gain.setValueAtTime(.001,t);g.gain.linearRampToValueAtTime(amp,t+.012);g.gain.exponentialRampToValueAtTime(.001,t+dur)
 g.connect(master);o.start(t);o.stop(t+dur)
}
function crowd(level){if(!muted)soundtrack?.cheer(level)}
const roster=names.slice(),baseSkills=skills.slice(),baseFinish=finishNames.slice()
const strength=['머슬 잽','덤벨 훅','로우 킥','이두 헤드록','가슴 압축','단백질 트림포','점프 해머','포징 회피']
const squad=[
 ['이시헌','LEE SIHEON','172 CM / 72 KG',baseSkills[0],baseFinish[0],0],
 ['손승운','SON SEUNGWOON','185 CM / 110 KG',baseSkills[1],baseFinish[1],1],
 ['서준영','SEO JUNYOUNG','160 CM / POWER',strength,'벤치프레스 드롭',2],
 ['김단우','KIM DANWOO','170 CM / 80 KG',['잽','포어암 스매시','빅 부트','엉덩이 흔들기','홈런 래리어트','사이드암 뱀직구','플라잉 엘보','급식판 반사'],'단우 더블버거',2],
 ['이한결','LEE HANGYEOL','172 CM / 55 KG',['잽','슬림 훅','하이킥','지식 흡수','백점 킥','수식 파동','회전 킥','허수아비 회피'],'수학 지옥 100제',0],
 ['이승준','LEE SEUNGJUN','180 CM / 110 KG',['철권 잽','장군 훅','장군 킥','회전 휩쓸기','천하장사','호령','장군 찍기','급식판 반사'],'천하장사 · 황소 대회전',1],
 ['김동윤','KIM DONGYUN','미등록 / 미등록',['관성 잽','진자 훅','탄성 킥','중력 역전','특이점 붕괴','전자기 파동','포물선 킥','작용 반작용'],'임계점 · 백색 섬광',0],
 ['딱승현','TTAK SEUNGHYUN','미등록 / 미등록',['셋업 잽','와인드업 훅','견제 킥','마운드 돌파','풀카운트','낙차 스위퍼','와인드업 엘보','급식판 반사'],'끝내기 · 비디오 판독',1],
 ['كيم ميونغ جين','KIM MYEONG JIN','184 CM / 80 KG',['오아시스 잽','사구 훅','열풍 킥','모래 뿌리기','사막의 폭풍','피리 · 코브라 소환','신기루 킥','급식판 반사'],'천둥 낙타 대행진',2],
 ['배지원','BAE JIWON','172 CM / 미등록',['터치 잽','컷인 훅','인사이드 킥','윙어 돌파','왼발 발리슛','감아차기','공중 회전 킥','깨 회피'],'알까기 · 초강력 슛',0],
 ['강민승','KANG MINSEUNG','170 CM / 80 KG',['주머니 잽','스냅 훅','슬리퍼 킥','황금 젓가락','더블 식판 샌드','식판 부메랑','점프 엘보','앞머리 반격'],'급식실 · 마지막 한 판',2]
]
const picks=[0,1]
let seoSlot=-1
function pick(i,n){
 if(n===picks[1-i])picks[1-i]=picks[i]
 picks[i]=n;seoSlot=picks.indexOf(2)
 picks.forEach(updateCorner)
 modes[2]=names[0]+' vs AI';modes[3]='AI vs '+names[1]
 change(0)
}
function updateCorner(n,i){
 const [name,en,stat,list,finish]=squad[n],p=$('#slot'+i)
 names[i]=name;skills[i]=list;finishNames[i]=finish
 p.querySelector('small').textContent=en;p.querySelector('b').textContent=name
 p.querySelector('span').textContent=stat
 const art=$('#art'+i)
 art.className='fighterArt art'+n+(i?' right':'')
 fitPortrait(art,n,i)
}
if(typeof Path2D!=="undefined")picks.forEach(updateCorner)
function selectSeo(i){
 if(seoSlot>=0&&seoSlot!==i)pick(seoSlot,seoSlot)
 pick(i,picks[i]===2?i:2)
}
function chooseSide(i){
 panel.innerHTML='<small>PLAYER 0'+(i+1)+'</small><h1>선수 선택</h1><div class="picklist"></div><button>닫기</button>'
 const list=panel.querySelector('.picklist')
 squad.forEach(([name,en,stats,moves],n)=>{
   const b=document.createElement('button')
   b.className='pick'+(n===picks[i]?' chosen':'')
   b.innerHTML='<i class="art'+n+'"></i><span>'+name+'<small>'+stats+'　·　'+kits[n][0]+'</small></span><em>'+(n===picks[1-i]?'⇄ 팀 교체':moves[3]+' · '+(n===3||n>=7?moves[5]:n===4?moves[7]:n===5?'뒤집기 수플렉스':moves[4]))+'</em>'
   b.onclick=()=>{pick(i,n);panel.close()}
   list.append(b)
 })
 panel.lastElementChild.onclick=()=>panel.close()
 panel.showModal()
}
$('#slot0 button').onclick=()=>chooseSide(0)
$('#slot1 button').onclick=()=>chooseSide(1)
let room=null
$('#stages').onclick=e=>{
 const choices=[...e.currentTarget.children],n=choices.indexOf(e.target)
 if(n<0)return
 choices.forEach((el,i)=>el.setAttribute('aria-pressed',i===n))
 room=n?new Image():null
 if(room)room.src='room'+n+'.webp'
 audio();sound(440+n*95,800,.12,.14)
}
// Shared move slots, with different timing, approach distance and throws per athlete.
const wrestling=[
 {rush:'드롭킥',slam:'몽키 플립',reach:2.76,speed:.79,wind:.32,lift:.89},
 {rush:'스피어',slam:'파워밤',reach:3.25,speed:.91,wind:.39,lift:1.13},
 {rush:'클로스라인',slam:'밀리터리 프레스',reach:2.48,speed:.74,wind:.35,lift:1.23}
]
const wrestKeys=[['KeyC','KeyB'],['KeyN','Comma']]
const styleOf=f=>squad[f.char??f.id][5]
let grapple=null
function wrestle(f,k){
 const kind=styleOf(f),spec=wrestling[kind],rush=k===10,cost=rush?25:40
 if(f.power<cost){f.low=time+.56;return}
 if(time<f.ready[k]){f.waitUntil=time+.55;return}
 f.power-=cost;f.ready[k]=time+(rush?4.2:5.6)
 f.recent=[k,f.recent[0]];f.guard=0;f.followUntil=0
 const gap=Math.abs(f.x-players[1-f.id].x)
 f.action={kind:k,wrest:kind,name:rush?spec.rush:f.char===5?"뒤집기 수플렉스":spec.slam,t:0,
   d:rush?spec.speed:spec.wind/.48,contact:rush?.55:.48,
   distance:Math.max(0,Math.min(gap-(rush?1:.77),rush?spec.reach-1:.31))}
 showSkill(f,f.action)
 sound(380,120,.25,.28,'triangle')
 sound(340,2200,.33,.23,'noise')
}
function lockThrow(f,o,a){
 const type=a.wrest
 grapple={f,o,a,type,start:time,d:wrestling[type].lift,dir:f.dir,x:f.x,gap:Math.abs(o.x-f.x)}
 a.result='잡기 성공';f.cue.remaining=2.45
 for(const p of players){
   p.step=null;p.run=0;p.v=0;p.input=null;p.guard=0;p.alt=0;p.airborne=0;p.recoil=0
   p.followUntil=p.pursue=0
 }
 o.action=null;o.stun=0
 freeze=.052;crowd(.74);sound(156,65,.18,.46)
}
// Keep both centres in one coordinate system through the lift and side change.
function advanceThrow(){
 const {f,o,a,type,start,d,dir,x,gap}=grapple
 const t=clamp((time-start)/d),rise=smooth(t/.49),drop=smooth((t-.58)/.42)
 const back=f.char===5,flip=type===0||back,press=type===2
 const pull=smooth(t/.22),arc=Math.sin(Math.PI*t),travel=smooth((t-.13)/.84)
 const end=flip?-1.19:1.14
 const safe=limit(limit(x+dir*end)-dir*end)
 f.x=x+(safe-x)*smooth(t/.52)
 let dx=gap+(.49-gap)*pull,roll,height
 if(flip){
   dx+=(-1.19-.49)*travel
   roll=(back?.5:-1.5)*Math.PI*travel
   height=.88+(back?1.35:.79)*Math.sin(Math.PI*travel)-.60*drop
 }else if(press){
   dx-=.46*rise;dx+=1.11*drop
   roll=1.57*rise
   height=.87+1.12*rise-1.72*drop+.33*Math.sin(Math.PI*drop)
 }else{
   dx-=.26*rise;dx+=.91*drop
   roll=-.94*Math.sin(Math.PI*rise)+1.57*drop
   height=.91+.84*rise-1.59*drop
 }
 o.x=f.x+dx*dir
 o.carried={roll,height,tuck:flip?arc:press?.13*arc:rise*(1-drop),weight:pull}
 f.lifting={t,rise,drop,flip:flip&&!back,press:press||back,arc,back}
 if(t>.48&&!a.roar){a.roar=true;sound(1400,130,.48,.32,'noise');crowd(1.1)}
 if(t<1)return
 if(flip){f.dir=-dir;o.dir=dir}
 o.carried=null;f.lifting=null;grapple=null
 o.matAt=time;f.landAt=time
 a.release=true;a.t=a.d*.67
 resolveHit(f,o,a)
 f.slamFX={at:time,x:o.x}
 shake=.29;flash=.42;freeze=.145
 sound(95,22,.54,.86);sound(1100,50,.52,.54,'noise');crowd(1.8)
}
function ringEffects(f){
 const a=f.action,H=fx.height
 if(a?.kind===10){
   const p=a.t/a.d
   const [x,y]=screen(f.x,1.04)
   ctx.save();ctx.translate(x,y);ctx.scale(f.dir*H,H)
   ctx.globalAlpha=Math.sin(p*Math.PI)**2
   for(let i=0;i<18;i++){
     const v=(i-9)*.018
     ctx.fillStyle=i%3===0?'#fff':f.id?'#44befd':'#ffa638'
     ctx.fillRect(-.13-.28*Math.sin(i*4+p*4)**2,v,.28-.89*Math.abs(v),.002+i%3*.001)
   }
   ctx.restore()
 }
 const hit=f.slamFX
 if(!hit||time-hit.at>.49)return
 const p=clamp((time-hit.at)/.49),[x,y]=screen(hit.x,0)
 ctx.save();ctx.translate(x,y);ctx.scale(H,H);ctx.globalAlpha=1-p
 for(let j=0;j<3;j++){
   ctx.beginPath();ctx.ellipse(0,0,.16+.58*p+j*.03,.022+.09*p+j*.012,0,0,Math.PI*2)
   ctx.lineWidth=.009-j*.002;ctx.strokeStyle=j?'#ffbe41':'white';ctx.stroke()
 }
 for(let i=0;i<30;i++){
   ctx.fillStyle=i%2?'#fff':'#ffb625'
   ctx.fillRect(Math.cos(i*73)*(.08+p*.46),-Math.abs(Math.sin(i*67))*.29*4*p*(1-p),.008,.008)
 }
 ctx.restore()
}

function change(d){mode=(mode+d+4)%4;$('#mode strong').textContent=modes[mode];audio();sound(530,880,.11,.16)}
$('#mode button').onclick=()=>change(-1);$('#mode button:last-child').onclick=()=>change(1)
$('#audio').onclick=()=>{muted=!muted;audio();$('#waves').setAttribute('d',muted?'M16 9l6 6m0-6-6 6':'M16 8q4 4 0 8m3-11q7 7 0 14');sound(620,780,.17,.16)}
$('#full').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{$('#full').title='브라우저 전체화면 키 F11을 사용하세요'}}
function modal(html,buttons){
 panel.innerHTML=html
 for(let [label,fn] of buttons){let button=document.createElement('button');button.textContent=label;button.onclick=()=>{panel.close();fn()};panel.append(button)}
 panel.querySelector('button').className='primary';panel.showModal()
}
function guide(back=()=>{}){
 let rows=[['A / D','이동','← / →'],['A A / D D','대시 · 근접 시 뒤돌기','← ← / → →'],['S','가드 유지','↓'],...skills[0].slice(0,8).map((s,i)=>[s+'  [ '+ 'FGHRTEWQ'[i]+' ]',['잽','훅','킥','특수기 · 35','필살기 · 100','트림 · 20','공중기 · 45','반격 · 15'][i],'[ '+'JKLUIOPY'[i]+' ]  '+skills[1][i]])]
 for(const [k,label] of [[8,'추가 기술'],[9,'하단 · 20']]){
   const cells=skills.map((list,id)=>{
     if(!list[k])return ''
     const key='[ '+(id?'M.':'ZX')[k-8]+' ]',move=list[k]+(k===8?' · '+(picks[id]===1?50:25):'')
     return id?key+'  '+move:move+'  '+key
   })
   if(cells.some(Boolean))rows.push([cells[0],label,cells[1]])
 }
 rows[8][1]='스킬 · 20'
 if(picks.includes(4)||picks.includes(9))rows[10][1]='회피 / 반격 · 15'
 const pair=picks.map(n=>({...wrestling[squad[n][5]],...(n===5?{slam:'뒤집기 수플렉스'}:{})}))
 const [left,right]=pair
 rows.push([left.rush+'  [ C ]','돌진 · 25','[ N ]  '+right.rush],[left.slam+'  [ B ]','잡기 · 40','[ , ]  '+right.slam])
 if(seoSlot>=0){
   rows[10][1]='회피 / 반격 · 15'
   rows[10][seoSlot*2]+=' · 성공 후 반격'
 }
 modal('<h1>조작법 및 기술표</h1><table><tr><th>'+names[0]+'</th><th>'+roundSeconds+'초 × 최대 3R</th><th>'+names[1]+'</th></tr>'+rows.map(row=>'<tr>'+row.map(x=>'<td>'+x+'</td>').join('')+'</tr>').join('')+'</table><p>타격하거나 맞으면 황금 게이지가 찹니다.<br>상대를 띄운 직후 잽이나 킥을 누르면 공중 추격! V로 화면 스타일 전환<br>KO 피니시　 '+names[0]+' · '+finishNames[0]+'　 /　 '+names[1]+' · '+finishNames[1]+'<br>KO 시 즉시 승리 · 라운드 사이 체력 최대 +'+restHP+' · 3R 종료 시 누적 피해량 판정</p>',[['확인',back]])
}
$('#guide').onclick=()=>guide()
function leave(){
 soundtrack?.stop()
 state='home';document.body.className='';home.hidden=false;hud.hidden=true;keys.clear();ctx.clearRect(0,0,fx.width,fx.height)
}
function pause(){
 if(state==='paused'){panel.close();state='fight';return}
 if(state!=='fight')return
 state='paused';keys.clear()
 modal('<h1>일시정지</h1>',[['계속하기',()=>state='fight'],['기술표',()=>guide(()=>{state='fight';pause()})],...graphicLabel()==='셀 셰이딩'?[]:[[graphicLabel(),()=>{styleSwitch();state='fight'}]],['다시 시작',start],['메인 화면',leave]])
}
$('#pause').onclick=pause
panel.oncancel=e=>{if(panel.querySelector('.picklist'))return;e.preventDefault();panel.querySelector('.primary').click()}
// One scorecard per round. Attempts begin at release, not at button press.
let cards=[]
const restDuration=7, bellHold=1.8, decisionHold=2.85
const isGrab=(f,k)=>k===11||f.seo&&(k===3||k===4)
function recordAttempt(f,a){
 if(a.counted||a.kind===7)return
 a.counted=true
 if(isGrab(f,a.kind))f.report.grabs++
 else f.report.attempts++
}
function saveCard(){
 cards.push(players.map((f,i)=>({...f.report,damage:players[1-i].openHP-players[1-i].hp})))
}
function comparison(label,left,right,ratio){
 const bars=ratio==null?'':'<div class="split '+(ratio<0?'empty':'')+'"><div style="width:'+ratio+'%"></div></div>'
 return '<div class="compare"><strong>'+left+'</strong><span>'+label+'</span><strong>'+right+'</strong>'+bars+'</div>'
}
function cardHTML(pair){
 const rows=[
 ['타격 적중 / 시도',s=>s.hits,s=>s.hits+' / '+s.attempts],
 ['타격 정확도',s=>s.attempts?s.hits/s.attempts:0,s=>s.attempts?Math.round(s.hits/s.attempts*100)+'%':'—'],
 ['타격 가드',s=>s.blocks],
 ['잡기 성공 / 시도',s=>s.throws,s=>s.throws+' / '+s.grabs],
 ['최대 콤보',s=>s.best],
 ['준 피해량',s=>s.damage,s=>s.damage.toFixed(1)]
 ]
 return '<div class="scorecard"><div class="corners"><b>'+names[0]+'</b><b>'+names[1]+'</b></div>'+rows.map(([title,value,display=value])=>{
   const [a,b]=pair.map(value)
   return comparison(title,display(pair[0]),display(pair[1]),a+b?100*a/(a+b):-1)
 }).join('')+'</div>'
}
function introHTML(){
 const styles=['스피드 타격','파워 돌진','근접 그래플링','변칙 투구','회피 · 반격','회전 · 던지기','중력 · 파동','투구 · 돌진','모래 · 소환','드리블 · 슈팅','반격 · 게이지 흡수']
 const info=picks.map(n=>{
   const [name,en,size,moves,finish]=squad[n], [height,mass]=size.split(' / ')
   return [name,en,height,mass==='POWER'?'미등록':mass,styles[n],moves[[8,8,3,5,7,3,3,5,5,5,3][n]],finish]
 })
 const portraits=info.map(([name,en],i)=>'<div class="cornerPhoto side'+i+'"><div class="headshot art'+picks[i]+'"></div><div class="identity">'+name+'<small>'+en+'</small></div></div>')
 return '<div class="tape">'+portraits[0]+'<div class="bio"><div class="network">INCOM <em>MMA</em>　 /　 LIVE</div><h2>TALE OF THE TAPE</h2>'+
 ['신장','체중','스타일','주요 기술','피니시'].map((title,j)=>comparison(title,info[0][j+2],info[1][j+2])).join('')+
 '<div class="rules">'+roundSeconds+'초　×　최대 '+roundLimit+'라운드</div></div>'+portraits[1]+'</div>'
}
function skipBroadcast(){
 if(state!=='fight')return
 if(time< -2)time=-2
 else if(interval)interval=.001
}
function showResult(){
 soundtrack?.stop(true)
 state='result'
 const total=players.map((f,i)=>Object.fromEntries(Object.keys(cards[0][i]).map(key=>[key,cards.reduce((v,p)=>key==='best'?Math.max(v,p[i][key]):v+p[i][key],0)])))
 const line=players.map(f=>f.name+'　'+(finale?Math.ceil(f.hp)+' HP':points(f.id).toFixed(1)+'점')).join('　　 ')
 modal('<div class="recap"><small>INCOM MMA　 /　 '+round+'R　 /　 '+(finale?'K.O.':'판정')+'</small><h1>'+(winner?winner.name+' 승리':'무승부')+'</h1><div>'+line+'</div><div id="reportTabs"></div><div id="reportBody"></div></div>',[['재대결',start],['메인 화면',leave]])
 const tabs=$('#reportTabs')
 for(const [i,pair] of [...cards,total].entries()){
   const tab=document.createElement('button')
   tab.textContent=i===cards.length?'경기 전체':(i+1)+'R'
   tab.onclick=()=>{
     for(const b of tabs.children)b.setAttribute('aria-pressed',String(b===tab))
     $('#reportBody').innerHTML=cardHTML(pair)
   }
   tabs.append(tab)
   if(i===cards.length-1)tab.click()
 }
}

let round=1,interval=0,score=[0,0]
function start(){
 round=1;score=[0,0];cards=[]
 openRound()
}
function points(id){
 const target=players[1-id]
 return Math.round((score[id]+target.openHP-target.hp)*10)/10
}
function openRound(carry=null){
 interval=0
 audio()
 try{setup()}catch(err){console.error(err);modal('<p>WebGL을 지원하는 브라우저에서 실행해 주세요.</p>',[['확인',leave]]);return}
 home.hidden=true;hud.hidden=false;document.body.className='play';keys.clear()
 players=names.map((name,id)=>({name,id,char:picks[id],seo:id===seoSlot,dir:id?-1:1,x:id?1.52:-1.52,z:0,alt:0,run:0,turn:0,stepReady:0,relocate:.8+Math.random()*2.15,recent:[],ready:{},v:0,hp:100,power:35,combo:0,comboTime:0,ai:!mode||mode===2&&id===1||mode===3&&id===0,guard:0,stun:0,recoil:0,action:null,think:0,go:0,block:false,down:0,win:0,resetCamera:true,reset:true,serial:0}))
 for(const f of players){
   if(carry){
     const previous=carry[f.id]
     f.hp=Math.min(100,previous.hp+restHP)
     f.power=previous.power
     if(previous.rage)f.rage=-1
   }
   f.openHP=f.hp
   f.report={hits:0,attempts:0,blocks:0,throws:0,grabs:0,best:0}
 }
 $('#bars').innerHTML=players.map(f=>'<div class="side '+(f.id?'blue':'')+'">'+f.name+' <small>'+(f.ai?'CPU':f.id+1+'P')+'</small> <output></output><div class="hp"><div></div><div></div></div><div class="power"><div></div></div><label></label><div class="cue" hidden><span></span><strong></strong><b></b></div></div>').join('')
 players.forEach((f,i)=>f.ui=$('#bars').children[i])
 const hints=mode?['A D 이동×2 대시 · S 방어 · F G H 공격 · R T E W Q Z X 기술','← → 이동×2 대시 · ↓ 방어 · J K L 공격 · U I O P Y M 기술'].filter((_,i)=>!players[i].ai).join('　　　 '):'AI 자동 대전　 /　 SPACE 일시정지　 /　 V 화면 전환'
 $('#tips').textContent=hints.replace(' Q Z X',picks[0]===0?' Q Z X':picks[0]===1?' Q Z':' Q').replace(' Y M',picks[1]===0?' Y M .':picks[1]===1?' Y M':' Y')
 if(mode)$('#tips').textContent+='　 /　 레슬링 '+(mode===3?'':'C B ')+(mode===2?'':'N ,')
 grapple=null;orbit=null;pulse=beat=burst=0;finale=impact=false;$('#cut').hidden=true;cutTime=0;state='fight';time=carry?-2:-8;clock=roundSeconds;over=shake=freeze=flash=0;winner=null;particles=[];last=performance.now()
 soundtrack?.start()
 if(!carry)$('#bioCard').innerHTML=introHTML()
 sound(860,765,1.2,.32);sound(1240,1100,.75,.14);crowd(1);updateUI()
}
$('#start').onclick=start
$('#skipBio').onclick=$('#skipRest').onclick=skipBroadcast
window.addEventListener('keydown',e=>{
 if(panel.open||e.repeat)return
 let code=e.code
 if(state==='home'){
 if(code==='ArrowRight'||code==='ArrowLeft')change(code==='ArrowRight'?1:-1)
 if(code==='Enter'&&document.activeElement.tagName!=='BUTTON')start()
 return
 }
 e.preventDefault()
 if(code==='Enter'&&(time< -2||interval)){skipBroadcast();return}
 if(code==='KeyV'){styleSwitch();return}
 if(code==='Escape'||code==='Space'){pause();return}
 keys.add(code)
 players.forEach((f,i)=>{
   if(f.ai||time<-.2||over||interval||grapple)return
   const pro=wrestKeys[i].indexOf(code)
   if(pro!==-1){f.input={k:10+pro,expires:time+.27};return}
   let key=bindings[i].indexOf(code)
   if(key===0||key===1){
     if(f.lastKey===key&&time>=0&&time-f.lastTap<.255){
       footwork(f,players[1-i],(key===1?1:-1)===f.dir)
       f.lastKey=null
     }else{f.lastTap=time;f.lastKey=key}
   }
   if(key>=3)f.input={k:key-3,expires:time+.27}
 })
})
window.onkeyup=e=>keys.delete(e.code)
window.onblur=()=>{keys.clear();if(state==='fight'&&mode&&!over)pause()}
// The simulation runs on game time. Captions use unpaused viewing time.
const types=['잽','훅','킥','특수기','필살기','충격파','공중기','반격기']
function showSkill(f,a){
 f.cue={action:a,remaining:a.kind===4?2.65:a.kind>=8?2.14:1.75}
}
function openCue(f,a,el){
 el.hidden=false
 el.querySelector('span').textContent=f.name+'  /  '+(a.kind>=10?'프로레슬링':a.kind===8?(f.char===1?'돌진':'투구'):a.kind===9?'하단':f.seo&&a.kind===7?'회피기':types[a.kind])
 el.querySelector('b').textContent=a.name||skills[f.id][a.kind]
 el.querySelector('strong').textContent=a.kind===7?(f.seo?'포징':(f.char===4||f.char===9)?'회피 대기':'반격 대기'):'발동'
 el.dataset.state='ready'
 el.style.opacity='1'
 el.getAnimations?.().forEach(anim=>anim.cancel())
 el.animate?.([{opacity:0,translate:(f.id?3:-3)+'vmin 0'},{opacity:1,translate:'0 0'}],{duration:130})
}
function advanceCues(dt){
 for(const f of players){
   if(!f.cue)continue
   const cue=f.cue,a=cue.action,el=f.ui.querySelector('.cue')
   if(!cue.shown){openCue(f,a,el);cue.shown=true}
   cue.remaining-=dt
   const result=a.result||(f.action!==a&&!a.done?'취소':null)
   if(result&&result!==cue.result){
     cue.result=result
     el.querySelector('strong').textContent=result
     el.dataset.state=a.landed?'hit':'miss'
     cue.remaining=Math.max(.77,cue.remaining)
   }
   if(cue.remaining<=0||over>.35){el.hidden=true;f.cue=null;continue}
   el.style.opacity=String(Math.min(1,cue.remaining/.2))
 }
}
// Use the slowest requested rate once, even on simultaneous skills.
function skillRate(){
 if(grapple)return .73
 let rate=players.some(p=>p.ball?.active&&p.ball.snake)?.48:players.some(p=>p.ball?.active)?.14:1
 for(const {action:a} of players){
   if(!a||a.kind<3)continue
   let p=a.t/a.d
   let base=a.kind===4?.5:a.kind===7?.68:.56
   let end=a.kind===7?.66:a.contact+.12
   let ease=smooth((p-end)/(1-end))
   rate=Math.min(rate,base+(1-base)*ease)
 }
 return rate
}

// Per-fighter timing, reach and power must be independent of controller side.
const stats=[
 {tempo:.994,reach:0,power:.97,drive:3.15},
 {tempo:1.045,reach:.046,power:1.09,drive:4.2},
 {tempo:1,reach:.006,power:1.08,drive:2.95},
 {tempo:1,reach:.012,power:1.04,drive:3.32},
 {tempo:.969,reach:.016,power:.995,drive:2.65},
 {tempo:1.002,reach:.058,power:1.185,drive:3.8},
 {tempo:.982,reach:.01,power:1.01,drive:1.52},
 {tempo:1.01,reach:.043,power:1.09,drive:4.14},
 {tempo:1.015,reach:.048,power:1.035,drive:2.61},
 {tempo:.998,reach:.006,power:.91,drive:3.37},
 {tempo:1.012,reach:.009,power:1.035,drive:3.46}
]
function begin(f,k){
 if(k===10||k===11)return wrestle(f,k)
 if(!skills[f.id][k])return
 let cost=[0,0,0,35,100,20,45,15,f.char===1?50:25,20][k]
 if((k>=8||k===7&&(f.seo||f.char===4||f.char===9))&&time<f.ready[k]){f.waitUntil=time+.55;return}
 if(k===5&&time<f.burpReady){f.cool=time+.52;return}
 if(f.power<cost){f.low=time+.56;return}
 if(k===4)f.save=false
 f.power-=cost;f.recent=[k,f.recent[0]]
 if(f.followUntil>time&&(k===0||k===2))f.followUntil=0
 if(k>=8)f.ready[k]=time+(k===9?3.4:f.char===1?6:4.5)
 if(k===5)f.burpReady=time+(f.char===9?3.8:3.2)
 if(k===6)sound(180,1170,.47,.24,'triangle')
 let d=[.355,.525,.674,.69,1.04,.79,.94,.68,f.char===1?1.18:.99,.91][k]*stats[f.char].tempo
 if(f.char>=3)d=({3:f.char===4?.97:f.char===5?.95:1.04,5:f.char===3?.94:.81,7:f.char===4?.85:.68})[k]||d
 if(f.seo)d=({3:.98,4:1.24,7:.82})[k]||d
 f.action={kind:k,d,t:0,side:k===0?(++f.serial%2?1:-1):k===2?-1:1,contact:[.405,.49,.51,.535,.55,.49,.61,.9,f.char===1?.62:.52,.54][k]}
 if(f.char===10&&[3,4,5,7].includes(k)){
   const bell={3:1046,4:330,5:690,7:1320}[k]
   sound(bell,bell*.98,.31,.17,'triangle')
   sound(bell*1.5,bell*1.48,.36,.13,'sine',.1)
   if(k===5){f.action.d=.93;f.action.contact=.46}
 }
 if(f.char===8&&k===5){
   f.action.d=1.36;f.action.contact=.68
   for(const [i,h] of [587,622,740,880,740,932].entries())sound(h,h*1.014,.31,.165,'sine',.09+i*.135)
 }
 if(k===8&&f.char===1){
   sound(58,170,.65,.27,'triangle');sound(190,640,.65,.25,'noise')
 }else if(k===8)sound(410,1520,.64,.12,'triangle')
 if(k>=3)showSkill(f,f.action)
 else f.basic={name:skills[f.id][k],until:time+.6}
 f.guard=0
 sound(390,k>=3?2500:1280,d*.66,k>=3?.22:.12,'noise')
 if(k===4){
 cutTime=.86;$('#cut').className=(f.id?'blue':'')+' extra art'+f.char;$('#cut b').textContent=skills[f.id][4];$('#cut').hidden=false
 sound(110,830,.53,.22,'triangle');crowd(1.3)}
}
// Footwork uses game time, including during slow motion and hit stop.
let orbit=null
const limit=x=>Math.max(-3.05,Math.min(3.05,x))
function footwork(f,o,forward){
 if(grapple||orbit||f.action||f.stun||time<f.stepReady||f.step)return false
 let gap=Math.abs(o.x-f.x),room=3.05+f.x*f.dir
 if(!forward&&room<.43)return false
 if(forward&&gap<1.49){
   if(time<f.nextTurn||time<o.nextTurn)return false
   if(o.airborne||o.stun||o.step||o.x*f.dir>2.06||o.action?.kind===4||o.action?.kind===8||o.ball?.active)return false
   // Pass on a curved path behind the opponent. The target stays planted.
   orbit={runner:f,pivot:o,start:time,dir:f.dir,gap,depth:Math.random()<.5?-1:1,duration:.52*stats[f.char].tempo}
   f.nextTurn=o.nextTurn=time+3.6;f.stepReady=time+2.25;f.block=false;f.v=0;f.guard=0
   f.input=null;f.go=0;f.tag='SWITCH';f.until=time+.36
   f.think=time+orbit.duration
   sound(2300,180,.45,.26,'noise')
   return true
 }
 let length=forward?Math.min(1.85,gap-.8):Math.min(room,1.08+Math.random()*.38)
 f.step={start:time,from:f.x,len:length*(forward?1:-1),forward,duration:forward?.255:.32}
 f.stepReady=time+(forward?.74:1.08)
 f.go=0;f.v=0;f.input=null;f.guard=0;f.block=false
 f.think=time+f.step.duration-.045
 sound(forward?370:1630,forward?1950:340,.29,.14,'noise')
 return true
}
function circle(dt){
 let {runner:f,pivot:o,start,dir,gap,depth,duration}=orbit
 let p=clamp((time-start)/duration),angle=smooth(p)*Math.PI
 let radius=gap+(.93-gap)*smooth(p)
 f.x=limit(o.x-dir*radius*Math.cos(angle))
 f.z=Math.sin(angle)*depth*.91
 f.run=Math.sin(angle)
 f.turn=angle*depth*dir
 o.turn=angle*depth*dir
 o.v=0;f.v=0
 for(let q of players){
   q.recoil*=Math.exp(-dt*9)
   if(q.action){
     q.action.t+=dt
     if(!q.action.done&&q.action.t>=q.action.contact*q.action.d){
       q.action.done=true;q.action.result='회피당함';f.tag='DODGE';f.until=time+.42
       f.power=Math.min(100,f.power+9)
     }
     if(q.action.t>=q.action.d)q.action=null
   }
 }
 if(p>=1){
   for(let q of players){
     q.dir*=-1;q.z=q.run=q.turn=0;q.reset=true
     q.think=time+(q===f?0:.16);q.go=0;q.block=false
   }
   if(f.ai)f.input={k:!f.save&&f.power>=35&&Math.random()<.42?3:Math.random()<.5?0:1,expires:time+.16}
   orbit=null
 }
}
function choose(f,o,gap){
 let rng=Math.random,room=3.05+f.x*f.dir
 let threat=o.action&&!o.action.done&&o.action.kind!==7
 let incoming=threat?o.action.contact*o.action.d-o.action.t:Infinity
 f.think=time+.115+rng()*.125
 f.block=false
 const queue=k=>{f.input={k,expires:time+.2};f.go=0}
 if(f.stun||f.step||f.input)return
 if(f.action){
   let a=f.action
   if(a.landed&&a.kind<2&&a.t/a.d>.47&&gap<1.38&&f.combo<3&&rng()<.67){
     queue(f.power>=100?4:a.kind===0&&gap<1.07?1:f.power>=35&&rng()<.45?3:2)
   }
   return
 }
 if(!threat&&f.power<100&&f.power>=25&&!f.save){
   if(gap<1.25&&f.power>=40&&!(time<f.ready[11])&&rng()<.52){queue(11);return}
   if(gap>1.52&&gap<wrestling[styleOf(f)].reach&&!(time<f.ready[10])&&rng()<.37){queue(10);return}
 }
 if(f.power>=65||f.hp<=36)f.save=true
 if(f.power>=100&&gap<2.04&&!threat){queue(4);return}
 if(f.pursue>time){
   if(gap>1.52&&footwork(f,o,true))return
   if(gap<1.25){f.pursue=0;queue(!f.save&&f.power>=35?3:gap<1.02?0:2);return}
   f.go=1.76;return
 }
 if(f.char===10&&gap>1.64&&gap<2.77&&!threat&&!f.save&&f.power>=20&&!(time<f.burpReady)&&rng()<.29){queue(5);return}
 if(f.char===8&&gap>1.55&&gap<3.05&&!threat&&!f.save){
   if(gap<2.16&&f.power>=35&&rng()<.53){queue(3);return}
   if(f.power>=20&&!(time<f.burpReady)&&rng()<.56){queue(5);return}
 }
 if(f.char===4&&gap>1.5&&gap<2.35&&f.power>=35&&!threat&&!f.save&&rng()<.29){queue(3);return}
 if((f.char===3||f.char===7||f.char===9)&&gap>1.45&&f.power>=20&&!(time<f.burpReady)&&rng()<.55){queue(5);return}
 if(f.char===5&&gap<1.22&&f.power>=40&&!(time<f.ready[11])&&rng()<.42){queue(11);return}
 if(f.char<2&&!f.save&&gap>1.26){
   const canUse=k=>!(time<f.ready[k])
   if(f.char===0&&gap>1.84&&f.power>=25&&canUse(8)&&rng()<.4){queue(8);return}
   if(f.char===0&&gap<3.12&&f.power>=20&&canUse(9)&&rng()<.33){queue(9);return}
   if(f.char===1&&gap<4.35&&f.power>=50&&canUse(8)&&rng()<.62){queue(8);return}
 }
 if(threat&&gap<1.65&&incoming<.29){
   let roll=rng()
   if(!(time<f.ready[7])&&roll<(f.seo||f.char===4||f.char===9?.49:.16)&&(!f.save||f.seo||f.char===4||f.char===9)&&f.power>=15){queue(7);return}
   if(roll<.37&&footwork(f,o,room<1||rng()<.33))return
   if(roll<.59){f.block=true;f.go=-.45;return}
 }
 if(gap<1.45&&room<.75&&rng()<.76&&footwork(f,o,true))return
 if(gap<1.4&&time>f.relocate){
   f.relocate=time+2.4+rng()*3.1
   if(footwork(f,o,room<1.24||rng()<(f.char===1?.28:.4)))return
 }
 if(gap>1.52){
   if(!f.save&&gap<2.18&&f.power>=20&&!(time<f.burpReady)&&rng()<.22){queue(5);return}
   if(!f.save&&gap<2.04&&f.power>=35&&rng()<.38){queue(f.power>=100?4:f.power>=45&&rng()<.5?6:3);return}
   if(rng()<.48&&footwork(f,o,true))return
   f.go=gap>2?1.65:1.15
   return
 }
 if(f.power>=100){queue(4);return}
 if(gap<1.22&&rng()<.12){f.go=-1.35;f.think+=.1;return}
 if(gap<1.1&&rng()<.08){f.block=true;f.go=-.5;return}
 // Pick from attacks that can reach, penalising recently used moves.
 const weights=[gap<1.16?4:0,gap<1.12?3:0,gap<1.35?2.6:0,
   f.power>=35?(f.char===1?4.8:3.9):0,0,
   f.power>=20&&!(time<f.burpReady)?1.3:0,f.power>=45?3.8:0,0,
   f.char===1&&f.power>=50&&!(time<f.ready[8])?4:0,
   f.char===0&&f.power>=20&&!(time<f.ready[9])?1.85:0]
 let best=-1,score=.21
 for(let k=0;k<weights.length;k++){
   if(!skills[f.id][k])continue
   let s=(k>2&&f.save?0:weights[k])*rng()*(k===f.recent[0]?.08:k===f.recent[1]?.63:1)
   if(s>score){score=s;best=k}
 }
 if(best>=0&&rng()<.92)queue(best)
 else f.go=gap>1?1.38:-.68
}
function physics(f,dt){
 if(f.airborne){
   let p=clamp((time-f.launched)/f.airborne)
   f.alt=4*p*(1-p)*f.height
   if(p===1){f.airborne=0;f.landAt=time;f.landX=f.x;f.alt=0;sound(118,44,.21,.28)}
 }
 if(f.step){
   let s=f.step,p=clamp((time-s.start)/s.duration)
   f.run=Math.sin(Math.PI*p)*Math.sign(s.len)
   f.v=f.dir*s.len*Math.PI/(2*s.duration)*Math.sin(Math.PI*p)
   if(p===1){f.step=null;f.run=0}
 }
 f.x+=f.v*dt
 if(Math.abs(f.x)>=3.05){
   f.x=limit(f.x)
   if(f.stun>0&&f.v*f.x>0&&Math.abs(f.v)>1.8&&!(time-f.wallAt<.7)){
     f.wallAt=time;f.v=-Math.sign(f.x)*4.5;f.stun=Math.max(f.stun,.32)
     f.recoil=.98;f.tag='WALL BOUNCE';f.until=time+.48
     freeze=.078;shake=.19;sound(140,31,.32,.8);sound(3400,560,.32,.37,'noise');crowd(1.1)
   }else if(f.x*f.v>0)f.v=0
 }
}

function move(f,o,dt){
 let b=bindings[f.id],dist=Math.abs(f.x-o.x)
 f.stun=Math.max(0,f.stun-dt);f.recoil*=Math.exp(-dt*9);if(time>f.comboTime)f.combo=0
 // A confirmed evade unlocks movement, guard and queued attacks after a short pose.
 if(f.escape){
   const e=f.escape,p=clamp((time-e.at)/.22)
   f.x=e.from+(e.to-e.from)*smooth(p)
   if(p===1)f.escape=null
 }
 if(f.action?.evadedAt!=null&&time-f.action.evadedAt>=.10){
   f.action=null
   if(f.ai){
     f.think=time+.16
     if(f.char===4&&dist<2.55&&f.power>=35){f.input={k:3,expires:time+.24}}
     else
     if(dist<1.16)f.input={k:0,expires:time+.20}
     else if(dist<1.37)f.input={k:2,expires:time+.20}
     else {f.go=-.85;f.block=true}
   }
 }
 if(f.ai&&time>=f.think)choose(f,o,dist)
 if(orbit)return
 if(f.step){physics(f,dt);return}
 let a=f.action
 if(f.followUntil>time&&o.airborne&&o.hp>0&&!f.stun&&time>o.launched+.105){
   let key=f.ai?f.followKey:f.input?.k
   if((key===0||key===2)&&dist<2.7){
     begin(f,key)
     f.action.chase=true;f.action.t=0
     f.action.d=.52;f.action.contact=.4;f.action.distance=Math.max(0,dist-.81)
     
     f.followKey=null;f.input=null;f.pursue=0
     sound(170,1250,.22,.23,'triangle')
     a=f.action
   }
 }
 if(f.input&&time>f.input.expires)f.input=null
 if(f.input&&!f.stun&&(!a||a.landed&&a.kind<2&&a.t/a.d>.69&&f.input.k!==a.kind)){
 begin(f,f.input.k);f.input=null;a=f.action
 }
 let guard=!a&&!f.stun&&(f.ai?f.block:keys.has(b[2]))
 f.guard+=(+guard-f.guard)*(1-Math.exp(-dt*22))
 let goal=f.ai?f.go*f.dir:Number(keys.has(b[1]))-Number(keys.has(b[0]))
 goal*=guard?.45:f.char>=3?[1.79,2.05,1.61,1.91,1.76,1.8,2.01,1.82][f.char-3]:f.seo?1.72:f.char===1?1.64:1.85
 if(a){
 a.t+=dt
 let p=a.t/(a.d*a.contact)
 if(a.kind>=10){
   const step=clamp((p-.14)/.86)
   goal=f.dir*a.distance*Math.PI*Math.sin(step*Math.PI)/(2*.86*a.d*a.contact)
   f.v=goal
 }else goal=p<1?f.dir*Math.sin(p*Math.PI)*[.62,.6,.36,stats[f.char].drive,2.28,0,2.45,0,0,0][a.kind]:0
 if(a.kind===9||a.kind===8&&f.char===1){
   // Drive to the take-off target. A retreating opponent can escape the radius.
   const leap=a.kind===8
   const start=leap?.28:.16
   if(a.travel==null&&p>=start)a.travel=Math.max(0,Math.min(leap?3.36:2.15,dist-.8))
   const span=a.d*a.contact*(1-start)
   goal=f.dir*(a.travel||0)*Math.PI/(2*span)*Math.sin(Math.PI*clamp((p-start)/(1-start)))
   f.v=goal
 }
 if(a.chase){
   goal=p<1?f.dir*Math.sin(p*Math.PI)*(a.distance+.44)*8.5:0
 }
 if(a.t>=a.d)f.action=null
 }
 if(!f.stun)f.v+=(goal-f.v)*(1-Math.exp(-dt*23))
 else f.v*=Math.exp(-dt*(f.airborne?2.9:5.1))
 physics(f,dt)
}
function awaken(o){
 if(o.hp>0&&o.hp<=25&&!o.rage){
   o.rage=time+5;o.power=Math.min(100,o.power+38);crowd(1.5);sound(110,660,.53,.22,'triangle')
 }
}
function strike(f,o){
 let a=f.action
 if(!a||a.done||a.t<a.d*a.contact)return
 a.done=true
 recordAttempt(f,a)
 let k=a.kind,dist=Math.abs(f.x-o.x)
 if(f.char===9&&k===5){
   const from=f.x+f.dir*.35
   f.ball={football:true,snake:true,active:true,from,x:from,dir:f.dir,y:.14,start:time,ownerAction:a}
   sound(164,43,.28,.64);sound(1800,350,.29,.26,'noise');return
 }
 if((f.char===3||f.char===7)&&k===5){
   const from=f.x+f.dir*.48
   f.ball={sweeper:f.char===7,snake:true,active:true,from,x:from,dir:f.dir,y:1.13,start:time,ownerAction:a}
   sound(2140,120,.48,.33,'triangle');return
 }
 if(k===8&&f.char===0){
   const start=f.x+f.dir*.54
   f.ball={active:true,ownerAction:a,x:start,from:start,dir:f.dir,y:1.53,start:time}
   sound(1900,220,.24,.35,'noise');sound(920,340,.18,.13,'triangle')
   return
 }
 if(k===8){
   f.quake={at:time,x:f.x}
   shake=.33;freeze=.112;flash=.31
   sound(113,23,.68,.9);sound(1700,90,.69,.6,'noise');crowd(1.7)
 }
 if(k===9){f.skid={at:time,x:f.x};sound(2850,240,.52,.4,'noise')}
 if(k===7){a.result??=f.seo?'포징 종료':(f.char===4||f.char===9)?'회피 종료':'반격 실패';return}
 a.result='빗나감'
 if(f.char===8&&k===5){
   sound(4700,820,.43,.28,'noise')
   if(dist<=3.16)resolveHit(f,o,a)
   return
 }
 if(f.char===10&&k===5){
   sound(1650,310,.42,.26,'triangle')
   if(dist<=2.85)resolveHit(f,o,a)
   return
 }
 if(k===5){
   for(let j=0;j<7;j++)sound((f.char===1?110:175)-j*9,52+j*3,.13,.105,'sawtooth',j*.048)
   sound(490,120,.42,.28,'noise')
   f.wave=time
 }
 if(k>=10){
   if(dist<=(k===10?1.26:1.01))resolveHit(f,o,a)
   return
 }
 if(f.char>=3&&k===3){if(dist<=[1.45,2.55,1.68,2.38,1.58,2.22,1.36,1.75][f.char-3])resolveHit(f,o,a);return}
 if(f.char===10&&k===4){if(dist<=1.51)resolveHit(f,o,a);return}
 if(dist>(f.seo&&k===3?1.09:[1.095,1.04,1.27,f.char===1?.98:1.19,1.28,2.16,1.29,0,1.32,1.15][k]+stats[f.char].reach))return
 resolveHit(f,o,a)
}
function updateBall(f,o){
 const ball=f.ball
 if(!ball?.active)return
 // Positions are metres. Sweep the whole segment so a fast pitch cannot skip a hit.
 const elapsed=time-ball.start,prev=ball.x
 ball.x=ball.from+ball.dir*(ball.snake?10:160/3.6)*elapsed
 ball.y=ball.football?.14+1.22*Math.sin(Math.min(1,elapsed*4)*1.57):ball.sweeper?sweepY(Math.abs(ball.x-ball.from)):ball.snake?1.14+.25*Math.sin(elapsed*27):1.53-3.4*elapsed-4.905*elapsed*elapsed
 const target=o.x-ball.dir*.15
 const crossed=(prev-target)*ball.dir<=0&&(ball.x-target)*ball.dir>=0
 if(crossed){
   ball.active=false;ball.x=target;ball.stop=time
   resolveHit(f,o,ball.ownerAction)
 }else if(Math.abs(ball.x)>3.55||elapsed>(ball.snake?.7:.2)){
   ball.active=false;ball.stop=time;ball.ownerAction.result='빗나감'
 }
}
function resolveHit(f,o,a){
 if(time<o.poseShield){
   a.result='회피당함'
   return
 }
 if(f.seo&&(a.kind===3||a.kind===4)&&!a.release&&o.guard<.55&&!o.step&&!o.alt&&o.action?.kind!==7&&o.action?.kind!==8){
   f.hold={at:time,x:o.x,d:a.kind===3?.49:.66}
   o.action=null;o.step=null;o.stun=.68;o.v=f.v=0
   a.result=a.kind===3?'잡기':'압축 중';sound(320,69,.46,.28,'triangle');freeze=.05
   return
 }
 const k=a.kind,pitch=k===8&&f.char===0,quake=k===8&&f.char===1
 const other=o.action
 const phase=other?other.t/other.d:0
 const low=other?.kind===9&&phase>.29&&phase<.68
 const charging=other?.kind===8&&o.char===1&&phase>.17&&phase<.62
 if(charging||low&&(k===0||k===5||pitch)||k===9&&(o.alt>.21||other?.kind===6&&phase>.25&&phase<.74)){
   a.result=charging?'돌진에 막힘':'회피당함';o.tag=charging?'ARMOR':'DODGE';o.until=time+.36;return
 }
 if(o.step&&!o.step.forward&&time-o.step.start<.175){
   a.result='회피당함';o.tag='DODGE';o.until=time+.36;return
 }
 if((o.seo||o.char===4||o.char===9)&&other?.kind===7&&phase>.075&&phase<.77){
   a.result='회피당함';other.result='회피 성공';other.landed=true
   other.evadedAt=time
   o.poseShield=time+(o.char===4?.53:o.char===9?.26:.42)
   o.ready[7]=time+(o.char===9?1.45:1.08)
   o.power=Math.min(100,o.power+(o.char===9?15:22))
   if(o.char===4){
     o.decoy={at:time,x:o.x}
     const dest=limit(o.x-o.dir*.41)
     o.escape={from:o.x,to:dest,at:time}
   }
   o.tag=o.char===9?'NO SESAME!':o.char===4?'DECOY':'PERFECT POSE';o.until=time+.42
   freeze=.08;flash=.13;sound(880,1700,.22,.19);crowd(.9);return
 }
 if(o.action?.kind===7&&!o.seo&&o.char!==4&&o.char!==9&&o.action.t>.045&&o.action.t<.42){
   // A well-timed tray reflects one attack. Recovery is punishable on a miss.
   a.result='반사당함';o.action.result='반격 성공';o.action.landed=true
   f.action=null;f.stun=.44;f.recoil=1.1;f.v=-f.dir*4
   f.tag='반사!';f.until=time+.56;f.hp=Math.max(0,f.hp-(o.char===10?10:7))
   o.power=Math.min(100,o.power+22);o.action.t=o.action.d*.72;o.trayHit=time
   sound(1560,1410,.59,.23);sound(840,760,.81,.26);sound(6200,150,.25,.46,'noise')
   freeze=.11;shake=.163;flash=.24;crowd(1.4)
   awaken(f)
   return
 }
 let guard=o.guard>.55
 if(k===11&&!a.release){
   if(guard||o.alt>.055||low||o.ball?.active||o.hold){
     a.result=guard?'막힘':'회피당함';sound(344,130,.15,.26);return
   }
   lockThrow(f,o,a);return
 }
 // A fully charged strike pushes through normal punches during its release.
 if(o.action?.kind===4&&k<3&&o.action.t/o.action.d>.24&&!o.action.done){
   o.tag='ARMOR';o.until=time+.24;sound(880,450,.15,.3);return
 }
 if(guard){if(!isGrab(f,k))o.report.blocks++}
 else if(isGrab(f,k))f.report.throws++
 else f.report.hits++
 a.landed=!guard
 a.result=guard?'막힘':'적중'
 let damage=k===10?9:k===11?16:[4,7,8,11,19,6,13,0,quake?14:10,7][k]*(pitch?1:stats[f.char].power)
 if(f.char===9&&k===5)damage*=.9
 if(f.char===10){
   damage+=({3:1,4:2,5:1})[k]||0
   if([3,4,5].includes(k)){
     f.dishHit={at:time,k,x:o.x,guard}
     sound(guard?355:945,210,.44,.24,'triangle')
     if(k===4){sound(128,27,.65,.67);crowd(1.7)}
   }
 }
 if(f.rage>time)damage*=1.14
 const trailing=f.hp<o.hp
 o.hp=guard?Math.max(Math.min(o.hp,1),o.hp-damage*.11):Math.max(0,o.hp-damage)
 f.power=Math.min(100,f.power+(k>=3?0:guard?6:14));o.power=Math.min(100,o.power+(guard?5:damage*1.55))
 awaken(o)
 if(!guard&&f.char===10&&k===3){
   const take=Math.min(16,o.power,100-f.power)
   f.power+=take;o.power-=take
   f.lunchTake={at:time,take}
   sound(790,1400,.22,.21,'triangle')
 }
 if(!guard&&f.char===4&&k===3){
   const stolen=Math.min(o.power,25,100-f.power)
   o.power-=stolen;f.power+=stolen
   f.absorb={at:time,stolen:Math.round(stolen)}
   sound(300,1580,.52,.3,'triangle')
 }
 if(!guard){
 o.run=0;o.step=null;o.pursue=0
 f.combo++;f.report.best=Math.max(f.report.best,f.combo);f.comboTime=time+.86
 o.stun=[.16,.235,.3,.38,.52,.34,.44,0,.35,.46,.36,.52][k];o.action=null;o.input=null;o.combo=0
 }
 o.hitSide=a.side||1
 o.recoil=guard?.32:k===3&&f.char===1?.75:k>=3?1.5:.96;o.v=f.dir*(guard?1.85:[.95,1.72,3.8,6.6,7.7,4.9,5.2,0,quake?4.9:5.6,3.7,5.9,1.3][k])
 if(!guard){
   if(f.char===6&&k===3)o.v=f.dir*1.4
   if(f.char===7&&k===3)o.v=f.dir*8.1
   if(k===11){o.recoil=0}
   else if(a.chase){
     o.v=f.dir*6.7;o.stun=.41;f.followUntil=0
     sound(95,35,.38,.72)
   }else if(k===9){
     o.swept=time
   }else if(quake||k===3||k===4||k===6||f.combo>=3){
     o.launched=time;o.height=f.char===6&&k===3?.91:quake?1.02:k===4?.85:k===6?.69:k===3?.38:.31
     o.airborne=.38+o.height*.26;o.stun=o.airborne+.07
     
     f.followUntil=time+.32
     f.followKey=Math.random()<.46?(f.char===1||f.char===5?0:2):null
     if(f.ai&&Math.random()<.74)f.pursue=time+.86
   }
   if(k===2||k===5)f.relocate=Math.max(f.relocate,time+.5)
 }
 shake=guard?.045:quake?.36:k>=3?.254:.114;freeze=guard?.035:k>=3?.122:.062;flash=guard?.04:k>=3?.37:.15
 sound(guard?860:165,guard?250:36,.29,.7);sound(guard?3800:2300,150,.22,.6,'noise')
 if(!guard&&o.hp>0){
   if(trailing&&f.hp>o.hp&&(f.hp<=35||clock<=5))crowd(2.45)
   else if(k===4||a.chase||quake||f.combo>=4)crowd(2.1)
   else if(k>=3||f.combo>=3)crowd(1.22)
 }
 if(k===4&&!guard){
   f.superTime=time;f.superX=o.x
   sound(330,35,.6,.55,'triangle')
 }
 let [x,y]=screen(o.x+o.dir*.17,k===11?.18:k===9?.2:quake?.45:pitch?f.ball.y:(k===3&&f.char===1?1.04:k===1?1.23:1.46)+o.alt)
 for(let i=0;i<(guard?14:k>=3?65:32);i++){
 let angle=Math.random()*Math.PI*2,s=(.16+Math.random()*.68)*innerHeight
 particles.push({x,y,dx:s*Math.cos(angle),dy:s*Math.sin(angle),life:.12+Math.random()*.27,color:guard?'#8ff':i%3?'#fff6ac':f.id?'#48dcff':'#ff4526'})
 }
 if(f.char===8&&!guard){
   if(k===3){o.stun=.54;o.airborne=0;o.v=f.dir*3.1}
   if(k===5){o.stun=.42;o.v=f.dir*2.9}
 }
 o.tag=guard?'GUARD':f.char===10&&k===3?'STEAL!':f.char===10&&k===5?'TRAY!':f.char===9&&(k===3||k===5)?(k===3?'CUT IN!':'CURVE!'):f.char===8&&k===3?'SAND!':f.char===8&&k===5?'COBRA!':k===11?'SLAM!':k===10?'IMPACT!':a.chase?'AIR COMBO':pitch?'160 km/h':quake?'LAUNCH!':k===9?'SLIDE!':k===5&&f.char===7?'SWEEPER!':k===5&&f.char===3?'SNAKE!':k===5&&f.char>=4?'WAVE!':k===5?'꺼어억!':k===3&&f.char>=3?['SWING!','DRAIN!','SPIN!'][f.char-3]:k===3&&f.seo?'LOCK!':k===3&&f.char===1?'배치기!':k===6?'쾅!':f.combo>1?f.combo+' HIT':k>=3?'SMASH!':'';o.until=time+.48
}
const clamp=t=>Math.max(0,Math.min(1,t))
const smooth=t=>clamp(t)**2*(3-2*clamp(t))
// Local coordinates are in metres facing the other fighter, even after a side switch.
const swings=[1.42,2.87,4.63], homeEnd=7.32
// One continuous sweep through contact. The hips open first, followed by
// shoulders, hands and finally the barrel. Values are relative to the stance.
function swingPose(t,beat){
 const u=t-swings[beat],side=beat===1?-1:1,last=beat===2
 const span=[.64,.59,.69][beat]
 const phase=lead=>1-2*smooth(.45+(u+lead)/span)
 const pulse=(start,peak,end)=>smooth((u-start)/(peak-start))*(1-smooth((u-peak)/(end-peak)))
 const load=pulse(last?-1.02:-.72,-.33,-.048)
 const follow=pulse(.02,.31,last?.9:.59)
 const plant=pulse(last?-.95:-.62,-.37,-.135)
 const drive=pulse(-.32,.044,.57)
 const reach=pulse(-.28,.025,.33)
 const turn=side*phase(0),hands=side*phase(.048)
 const hips=-side*phase(.126)*(.60+.19*load+.09*follow)
 const shoulders=-side*phase(.082)*(.91+.18*load+.14*follow)
 const shift=drive*(last?.101:.079)-load*(last?.126:.078)+.028*follow
 const angle=turn*(2.31+.22*load+.29*follow)
 const path=[.038,-.054,.18][beat]
 // Carry the barrel up over the opposite shoulder, then settle for the return.
 const tilt=path+(.58-path)*turn*turn+.20*load+.175*follow+
   (last?.43:beat===1?-.12:.065)*Math.sin(Math.PI*u/.45)*pulse(-.43,-.03,.44)
   -(last?.37*pulse(-.32,-.145,-.012):0)
 const axis=[Math.cos(angle)*Math.cos(tilt),Math.sin(tilt),Math.sin(angle)*Math.cos(tilt)]
 const grip=[.205+.275*(1-hands*hands)-.095*load-.08*follow,
   1.167+.008*load+.115*follow-.077*reach+(last?.19:-.035)*Math.sin(6*u)*drive
     -.09*Math.max(0,-hands)*load,
   .331*hands]
 return {t,u,side,beat,turn,grip,axis,load,follow,reach,plant,drive,hips,shoulders,shift}
}
function homeRun(dt){
 const lee=winner,son=players[1-lee.id],t=over,dir=lee.dir,prev=t-dt
 const since=at=>prev<at&&at<=t
 const ease=(at,d)=>smooth(clamp((t-at)/d))
 const beat=t<2.02?0:t<3.53?1:2
 const swing=swingPose(t,beat)
 const {side,u,shift}=swing
 const flight=Math.min(.72,Math.max(0,t-swings[2]))
 const set=ease(.18,.56),ready=ease(.23,.34)
 const mid=Math.max(-1.6,Math.min(1.6,(lee.origin+son.origin)*.5))
 const range=1.826
 if(t>.23){lee.action=son.action=null;lee.guard=son.guard=0}
 if(since(.28)){sound(310,1550,.88,.12,'triangle');sound(130,1820,.77,.15,'noise')}
 if(since(3.62)){sound(65,38,.65,.35);sound(360,2240,.94,.18,'noise')}
 if(since(4.03))sound(96,38,.47,.38)
 for(const [i,at] of swings.entries()){
   if(since(at-.16))sound(450,3200,.31,.30,'noise')
   if(!since(at))continue
   const final=i===2
   freeze=final?.068:.026;shake=final?.125:.058;flash=final?.27:.14
   sound(2150,470,.17,.52,'noise');sound(1050+170*i,630,.27,.18,'triangle')
   sound(187,final?21:53,final?.88:.43,.7)
   if(final){
     impact=true;crowd(3.2);sound(3050,170,.87,.36,'noise',.16)
   }else crowd(1.1+i*.4)
 }
 if(since(5.23))sound(770,2200,1.07,.11,'sine')
 if(since(5.99)){
   crowd(3)
   for(const [i,hz] of [523,659,784,1047].entries())sound(hz,hz,.64,.18,'triangle',.105*i)
   for(let j=0;j<3;j++)sound(850,84,.45,.36,'noise',.34*j)
 }
 const bounce=Math.sin(Math.PI*clamp(u/.54))*(1-smooth((u-.35)/.19))
 const offset=.57*bounce
 lee.x=lee.origin+(mid-dir*range*.5-lee.origin)*set+dir*shift
 lee.win=ease(5,.6)
 // Sample the actual moving barrel in world space, independent of frame rate.
 swing.trail=[]
 if(u>-.205&&u<.32){
   for(let i=0;i<=10;i++){
     const pose=i?swingPose(t-i*.0105,beat):swing
     const point=l=>[lee.x+dir*(pose.shift-shift+pose.grip[0]+l*pose.axis[0]),
       pose.grip[1]+l*pose.axis[1],pose.grip[2]+l*pose.axis[2]]
     swing.trail.push([point(.925),point(.62+.028*i)])
   }
 }
 if(u>=0&&u<.7){
   const hit=swingPose(swings[beat],beat)
   swing.contact=[mid+dir*(hit.shift-range*.5+hit.grip[0]+.93*hit.axis[0]),
     hit.grip[1]+.93*hit.axis[1],hit.grip[2]+.93*hit.axis[2]]
 }
 lee.swing={...swing,scale:ready,batSize:ease(.40,.26),flight}
 const centerX=mid+dir*(range*.5+offset+flight*(6.9+flight*1.9))
 son.x=son.origin+(centerX-son.origin)*set
 son.z=-side*.38*bounce
 const y=1.15+.045*Math.sin(7*t)+.23*bounce+flight*(6.26-flight*2)
 son.shell={size:set,y,spin:-side*4.4*bounce+flight*13,roll:side*.36*bounce+flight*9}
}

// The mat and the next two slabs give way. The B3 foundation catches the fall.
const landings=[1.55,2.86,4.10,5.47],breakDelay=[.43,.36,.32],pressEnd=7.52
function pressFinish(dt){
 const son=winner,lee=players[1-son.id],t=over,d=son.dir
 const ramp=(at,span)=>smooth((t-at)/span)
 const center=Math.max(-1.8,Math.min(1.8,(lee.origin+son.origin)/2))
 const crouch=Math.sin(Math.PI*clamp((t-.16)/.41)),jump=clamp((t-.57)/.98)
 const rise=4*jump*(1-jump)
 const getUp=ramp(5.98,.84),stretch=ramp(1.01,.54)
 const floor=landings.filter(at=>t>=at).length-1
 const height=3.22,at=landings[Math.max(0,floor)],age=t-at
 const progress=floor>=0&&floor<3?clamp((age-breakDelay[floor])/(landings[floor+1]-at-breakDelay[floor])):0
 const fall=progress*(.28+.72*progress)
 const air=Math.sin(Math.PI*progress)
 const recoil=floor<0?0:Math.sin(Math.PI*clamp(age/.313))
 const depth=height*(Math.max(0,floor)+fall)
 const cross=t>=1.79
 if(t>.2){son.action=lee.action=null;son.guard=lee.guard=0}
 lee.down=clamp((t-.05)/.56)
 lee.flat=ramp(.35,.49)
 lee.x=lee.origin+(center+d*.19-lee.origin)*ramp(.14,.84)+d*(.13*air+.16*getUp)
 son.x=son.origin+(center-d*.27-son.origin)*smooth(jump)-d*(.11*air+.925*getUp)
 son.jump=rise
 son.load=crouch
 son.dive=stretch*(1-getUp)
 son.win=ramp(6.46,.56)
 son.press={t,center,depth,floor,progress,height,age,air,cross,recoil,getUp,landings,breakDelay}
 // The airborne separation and secondary bounce are independent of camera travel.
 lee.drop=depth-.075*air-.035*recoil
 son.drop=depth-(.152+.34*air+.125*recoil)*son.dive-.43*rise
 lee.tumble=air*(floor===1?-.20:.18)
 son.tumble=air*(floor===1?.14:-.08)
 if(t-dt<.54&&t>=.54){sound(120,680,.55,.22,'triangle');sound(220,1690,.7,.29,'noise')}
 if(t-dt<1.16&&t>=1.16)sound(1480,125,.52,.35,'noise')
 for(const [i,hit] of landings.entries()){
   if(t-dt<hit&&t>=hit){
     impact=true
     const end=i===3
     shake=end?.22:.146;freeze=end?.16:.085;flash=end?.35:.24
     sound(148-i*9,24,end?1.36:.84,.78)
     sound(1560,72,.65,.57,'noise');sound(4120,865,.23,.28,'noise')
     for(let j=0;j<7;j++)sound(500+((j*721)%2100),90+j*37,.26,.13,'noise',.05+j*.054)
     if(!i||end)crowd(end?3.1:1.85)
   }
   const fracture=hit+(breakDelay[i]||0)
   if(i<3&&t-dt<fracture&&t>=fracture){
     sound(370,66,.65,.37,'noise');sound(1260,210,.65,.17,'triangle')
     sound(170,2160,.85,.25,'noise',.09)
   }
 }
 if(t-dt<6.4&&t>=6.4){
   for(const [i,n] of [196,293.66,392,587.33].entries())sound(n,n,.72,.23,'triangle',i*.116)
   crowd(2.1)
 }
}

function strengthFX(f,k,t){
 const [x,y]=screen(f.x,1.18),s=Math.abs(screen(f.x+1,1.18)[0]-x)
 ctx.save();ctx.translate(x,y);ctx.scale(s*f.dir,s)
 ctx.globalAlpha=Math.min(1,Math.sin(t*Math.PI)*1.4)
 ctx.globalCompositeOperation='lighter'
 if(k===7){
   for(let i=0;i<13;i++){
     const a=i*2.4+t*2,rad=.7+.16*Math.sin(i*12+t*9)
     ctx.save();ctx.translate(rad*Math.cos(a),rad*Math.sin(a));ctx.rotate(t*3)
     ctx.fillStyle=i%2?'#ffd32a':'#fff'
     for(let j=0;j<2;j++){ctx.fillRect(-.068,-.008,.136,.016);ctx.rotate(Math.PI/2)}
     ctx.restore()
   }
 }else{
   const m=f.flex||0
   ctx.translate(.49,0)
   ctx.lineWidth=.027
   for(let j=0;j<3;j++){
     ctx.strokeStyle=j===0?'#ff912a':'#ffe597'
     ctx.beginPath();ctx.ellipse(0,k===3?-.12:0,.51-.21*m+j*.049,.18+j*.054,t*4+j*.24,0,Math.PI*1.57);ctx.stroke()
   }
 }
 ctx.restore()
}
const benchEnd=9.06
function benchFinish(){
 const f=winner,o=players[1-f.id],d=f.dir,t=over
 const step=(at,len)=>smooth((t-at)/len)
 const climb=step(.31,1.04),lie=step(1.31,.68)*(1-step(4.75,.56))
 const reps=clamp((t-2.04)/2.64)*3,phase=reps%1
 const dip=smooth(phase/.52)*(1-smooth((phase-.54)/.38))
 const grip=step(1.65,.38)*(1-step(4.70,.32))
 const raise=step(5.14,.74),wind=step(5.88,.38),release=step(6.26,.32)
 const flight=clamp((t-6.54)/1.02),impactAt=7.56
 f.action=o.action=null
 f.x=f.origin+(-d*2.59-f.origin)*climb+d*.42*step(4.74,.49)*(1-raise)
 f.drop=-1.88*climb-.78*Math.sin(climb*Math.PI)
 f.load=.84*climb*(1-step(1.39,.32))+.95*step(4.84,.35)*(1-raise)+.46*wind-.43*release
 f.lift=raise*(1-step(6.35,.42));f.throwArm=release*(1-step(6.58,.47))
 o.x=o.origin+(.79*d-o.origin)*step(.1,1.21)
 o.down=step(7.42,.17);o.flat=step(7.46,.13);o.squash=step(7.49,.078)
 f.win=step(7.94,.61)
 const show=step(.99,.42)
 const x0=-2.59+.08*raise-.44*wind+.93*release
 const y0=1.88+1.67*raise-.23*wind-.38*release
 const x=d*(x0+(.97-x0)*flight),y=y0*(1-flight)+.095*flight+2.0*flight*(1-flight)
 f.bench={t,lie,grip,dip,reps,rail:climb,show,x,y,flight,
   barX:-.334+.10*dip,barY:1.215-.31*dip,
   yaw:.84*raise+.2*wind-.15*release+Math.PI*2*flight,
   angle:.18*wind-.39*release+flight*Math.PI*2+.21*flight}
 if(t>=1.33&&!f.mount){f.mount=true;sound(172,45,.24,.5)}
 if(t>=2&&!f.rack){f.rack=true;sound(1100,390,.38,.24,'triangle');crowd(1.35)}
 const count=Math.floor(reps+.055)
 if(count>(f.pumps||0)){
   f.pumps=count;shake=.044
   sound(250+count*65,780+count*90,.21,.22,'triangle')
   sound(1550,330,.18,.23,'noise');crowd(.34*count)
 }
 if(t>5.62&&!f.heave){f.heave=true;sound(80,510,.45,.39);crowd(1.7)}
 if(t>=6.48&&!f.thrown){f.thrown=true;sound(3400,95,.93,.5,'noise')}
 if(t>=impactAt&&!f.smashed){
   f.smashed=true;shake=.42;freeze=.18;flash=.85
   sound(171,24,.95,.9);sound(3200,66,.88,.74,'noise');crowd(2.7)
 }
}
// Project rigid gym equipment in world space in both rendering modes.
function drawBench(f){
 const b=f.bench,{t,rail,show,x,y,angle,yaw,barX,barY}=b
 const c=ctx,H=fx.height,W=fx.width,d=f.dir,pi=Math.PI
 const [X,Y]=screen(x,y),s=Math.abs(screen(x,y+1)[1]-Y)/100
 c.save()
 const box=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(x,y,w,h)}
 const [rx,ry]=screen(-2.68*d,1.88)
 const unit=Math.abs(screen(-2.68*d,1.3)[1]-ry)/.58
 c.save();c.translate(rx,ry);c.scale(unit,unit);c.globalAlpha=rail
 box(-.84,0,1.68,2,'#071227a8')
 c.strokeStyle='#7f91ac8c';c.lineWidth=.009
 for(let j=0;j<14;j++)for(let k=0;k<9;k++){
   const a=-.84+.186*k,v=.14*j
   c.beginPath();c.moveTo(a,v);c.lineTo(a+.186,v+.14);c.moveTo(a+.186,v);c.lineTo(a,v+.14);c.stroke()
 }
 box(-.92,0,1.84,.14,'#101321');box(-.92,.01,1.84,.025,'#ffbc22')
 for(const u of [-.75,.75]){box(u-.06,.1,.12,1.81,'#111626');box(u-.01,.12,.02,1.77,'#ffbc22')}
 c.restore()
 if(show){
   const co=Math.cos(yaw),si=Math.sin(yaw),ca=Math.cos(angle),sa=Math.sin(angle)
   const point=(u,v,z)=>{
     const h=co*u+si*z
     return screen(x+d*show*(h*ca-v*sa),y+show*(h*sa+v*ca),show*(co*z-si*u))
   }
   const scale=s*show
   const beam=(a,b,w,color)=>{
     const [ax,ay]=point(...a),[bx,by]=point(...b)
     c.lineCap='round'
     for(const [k,col,off] of [[w+2,'#080d1a',0],[w,color,0],[w*.22,'#ffffff88',-w*.25]]){
       c.lineWidth=scale*k;c.strokeStyle=col;c.beginPath()
       c.moveTo(ax,ay+off*scale);c.lineTo(bx,by+off*scale);c.stroke()
     }
   }
   const steel='#64788e'
   for(const j of [-1,1]){
     const u=j===1?.28:-.59
     beam([u,.05,-.32],[u,.05,.32],9,steel)
     beam([u,.05,0],[u,.35,0],8,steel)
   }
   beam([-.67,.12,0],[.35,.12,0],7,steel)
   for(const z of [-.14,0,.14])beam([-.73,.38,z],[.26,.38,z],13,'#ab1726')
   beam([-.73,.39,.15],[.26,.39,.15],8,'#ed2738')
   for(const z of [-.54,.54]){
     beam([-.49,.06,z],[-.49,1.22,z],6,steel)
     beam([-.49,1.195,z],[-.31,1.195,z],5,'#efb62f')
     beam([-.49,.07,z],[-.5,.07,0],7,steel)
   }
   beam([barX,barY,-1.05],[barX,barY,1.05],4.4,'#dbeeff')
   const disc=(z,r,col)=>{
     c.beginPath()
     for(let j=0;j<=32;j++){
       const q=pi*j/16
       c.lineTo(...point(barX+r*Math.cos(q),barY+r*Math.sin(q),z))
     }
     c.closePath();c.fillStyle=col;c.fill();c.lineWidth=scale*.94;c.strokeStyle='#070914';c.stroke()
   }
   for(const side of [-1,1]){
     const order=side*co>0?[0,1,2]:[2,1,0]
     for(const j of order){
       const z=side*(.695+.095*j),r=.209-j*.01,front=co>0?1:-1
       const edge=j===2?'#ffb526':'#667a97'
       for(let n=-3;n<=3;n++)disc(z+front*n*.012,r,n===3?edge:'#202739')
       disc(z+front*.039,r*.89,'#101626')
       disc(z+front*.041,r*.65,'#333f58')
       disc(z+front*.043,r*.41,'#0b121d')
       disc(z+front*.045,r*.24,'#d3e9f5')
     }
     beam([barX,barY,side*.93],[barX,barY,side*1.06],6,'#94a7bb')
   }
 }
 box(0,0,W,.057*H,'#030419');box(0,H*.943,W,.057*H,'#030419')
 c.textAlign='center';c.lineWidth=H*.009;c.strokeStyle='#070918';c.fillStyle='#ffcf42'
 c.font='italic 900 '+H*.056+'px kr,sans-serif'
 const title=t<1.64?'벤치프레스 드롭':t>8.24?'K.O.   /   서준영':''
 c.strokeText(title,W*.5,H*.16);c.fillText(title,W*.5,H*.16)
 if(t>1.87&&t<5.28){
   const count=f.pumps||0
   c.save();c.translate(d===1?W*.84:W*.16,H*.19);c.scale(H/640,H/640)
   c.fillStyle='#090d1eec';c.fillRect(-68,-46,136,94)
   c.fillStyle='#ffbe31';c.font='italic 19px impact';c.fillText('BENCH   PRESS',0,-20)
   c.font='italic 39px impact';c.fillStyle='#fff';c.fillText('0'+count+' / 03',0,24)
   for(let i=0;i<3;i++)box(-62+i*43,36,38,6,count>i?'#ffbd23':'#344360')
   c.restore()
 }
 if(b.flight>0&&b.flight<1){
   c.save();c.globalAlpha=Math.sin(b.flight*pi)*.7;c.translate(X,Y);c.scale(d,1)
   for(let j=0;j<24;j++)box(-H*(.16+.21*Math.sin(257*j)**2),H*(j-12)*.014,H*.133,H*.002,j%3?'#ffaf33':'white')
   c.restore()
 }
 const p=clamp((t-7.56)/.88)
 if(p>0){
   c.save();c.translate(X,Y);c.scale(s,s)
   c.globalAlpha=1-p
   for(let i=0;i<3;i++){
     c.beginPath();c.ellipse(0,6,67+p*200+10*i,12+24*p+6*i,0,0,2*pi)
     c.lineWidth=5-i;c.strokeStyle=i?'#ffbe25':'white';c.stroke()
   }
   for(let j=0;j<46;j++){
     const vx=Math.sin(43*j)*(128+j*3),vy=-Math.abs(Math.sin(18*j))*230
     box(p*vx,p*(vy+131*p),5,5,j%2?'#ffc22c':'white')
   }
   c.restore()
   c.fillStyle='#ffd43f';c.strokeStyle='#09091a';c.lineWidth=H*.014
   c.textAlign='center';c.font='italic 900 '+H*.105+'px kr,sans-serif'
   c.strokeText('납작!',X,H*.42);c.fillText('납작!',X,H*.42)
 }
 c.restore()
}

const sweepY=d=>1.61-.83*smooth((d-.45)/1.48)+.09*Math.sin(3*d)
function signatureFX(f,o,k,p,x,y,s){
 if(![3,4,5].includes(k)||k===5&&f.char===7)return
 const c=ctx,d=f.dir,m=Math.sin(Math.PI*p)
 c.save();c.globalAlpha=m
 if(f.char===6){
   const [tx,ty]=screen(o.x,.8+o.alt)
   c.translate(x+(tx-x)*smooth(p*2.1),y+(ty-y)*smooth(p*2.1))
   c.lineWidth=.018*s;c.shadowBlur=12;c.shadowColor='#00faff'
   for(let j=0;j<4;j++){
     c.beginPath();c.ellipse(0,0,s*(.37+.42*m),s*.21,time*4+j*.79,0,Math.PI*2)
     c.strokeStyle=j%2?'#cffffa':'#00ffe1';c.stroke()
   }
   c.fillStyle='#dffff4';c.font='italic bold '+s*.15+'px sans-serif'
   c.fillText(['F = ma','E = mc²','λ = v / f'][k-3],-.34*s,-.82*s)
 }else{
   c.translate(x,y);c.scale(d*s,s)
   for(let j=0;j<14;j++){
     const h=.1+(j%4)*.09
     c.strokeStyle=j%2?'#fd3428':'#ffd16f';c.lineWidth=.018
     c.beginPath();c.moveTo(-.22-h*m*3,j*.1-.68);c.lineTo(.04+h,j*.09-.62);c.stroke()
   }
 }
 c.restore()
}
function stampede(){
 const f=winner,o=players[1-f.id],t=over,d=f.dir,e=(a,b)=>smooth((t-a)/b)
 for(const p of players){p.action=null;p.guard=p.z=p.alt=p.run=p.down=0}
 f.showtime=t;f.specialPose=e(.25,.54)*(1-e(1.35,.4));f.win=e(4.83,.66)
 f.x=f.origin*(1-e(0,.78))-d*1.28*e(0,.78)
 o.x=o.origin*(1-e(0,.78))+d*(.55*e(0,.78)+.23*e(2.05,.23)+.21*e(3.08,.21)+.35*e(4.1,.25))
 if(!f.signal){f.signal=true;for(const [j,h] of [587,740,880,1174].entries())sound(h,h*.98,.53,.23,'triangle',.14*j)}
 const step=Math.floor((t-1)*8)
 if(step>=0&&step<31&&step!==f.hoof){f.hoof=step;sound(step%2?129:94,38,.18,.34);sound(1320,220,.12,.16,'noise')}
 let hit=0
 for(const [j,at] of [2.05,3.08,4.1].entries()){
   if(t<at)continue
   if((f.rushHits||0)<=j){f.rushHits=j+1;shake=.145;flash=.18;freeze=.075;sound(159,32,.49,.73);crowd(1.4+j*.69)}
   hit+=e(at,.1)*(1-e(at+.12,.39))
 }
 o.squash=.58*e(2.05,.21)+.29*hit+.23*e(4.1,.24)
 o.down=e(2.08,.38)
}
// Replay the same pitch and flight on a second clock, without repeating score events.
function lunchFinish(){
 const f=winner,o=players[1-f.id],t=over,d=f.dir,e=(a,b)=>smooth((t-a)/b)
 const enter=e(0,.75),fly=clamp((t-3.21)/1.25)
 for(const p of players){p.action=p.basic=null;p.guard=p.alt=p.v=p.run=p.down=p.turn=0}
 f.showtime=t;f.win=e(5.83,.62)
 f.x=f.origin*(1-enter)-d*enter;f.z=0
 o.x=o.origin*(1-enter)+d*(.91*enter+4.6*fly**1.6)
 o.z=-fly;o.vanish=fly===1?1:0
 o.carried=fly?{roll:fly*6.1,height:.89+4.4*fly-1.65*fly*fly,weight:e(3.21,.11),tuck:Math.sin(Math.PI*fly)}:null
 f.lunch={brush:e(.47,.44)*(1-e(1.42,.34))+e(4.55,.45)*(1-e(5.65,.38)),sweep:t<3?e(.91,.54):e(5,.67)}
 f.events??=new Set()
 const cue=(at,fn)=>{if(t>=at&&!f.events.has(at)){f.events.add(at);fn()}}
 cue(.62,()=>{for(let i=0;i<4;i++)sound([659,523,587,392][i],392,.58,.21,'sine',i*.23)})
 cue(1.97,()=>sound(480,3600,1.27,.43,'noise'))
 cue(3.21,()=>{shake=.23;freeze=.13;flash=.33;crowd(2.7);sound(200,26,.89,.91);sound(3200,190,.64,.52,'noise');sound(840,1420,.73,.23,'triangle')})
 cue(5.2,()=>sound(1245,2100,.54,.21))
 cue(5.94,()=>{crowd(2.1);sound(170,42,.45,.67);sound(660,988,.57,.26,'triangle')})
}
function goalFinish(){
 const f=winner,o=players[1-f.id],t=over,d=f.dir,e=(a,b)=>smooth((t-a)/b)
 const set=e(0,.69),run=e(2.05,1.38),cut=e(1.2,.42),shoot=e(3.83,.39)
 for(const p of players){p.basic=p.action=null;p.alt=p.guard=p.run=p.down=p.turn=p.v=0}
 f.showtime=t;f.win=e(6.6,.75)
 f.x=f.origin*(1-set)+d*set*(-1.43+.48*cut+1.58*run+.21*shoot)
 o.x=o.origin*(1-set)-d*.07*set
 f.z=.64*Math.sin(Math.PI*run);o.z=0
 o.gate=e(.7,.74)*(1-e(2.72,.65));o.down=e(2.58,.87)
 f.soccer={step:Math.sin(Math.PI*run),back:e(3.33,.46)*(1-shoot)+.51*e(.91,.32)*(1-cut),
  shoot:.52*cut*(1-e(1.67,.37))+shoot*(1-e(4.35,.75))}
 f.events??=new Set()
 const cue=(at,fn)=>{if(t>=at&&!f.events.has(at)){f.events.add(at);fn()}}
 cue(.43,()=>sound(1940,2120,.37,.12))
 for(const at of [.84,1.48,2.75,3.35])cue(at,()=>sound(153,51,.19,.43))
 cue(1.91,()=>{crowd(1.55);sound(480,1180,.32,.14,'triangle')})
 cue(3.39,()=>sound(160,2180,.79,.36,'noise'))
 cue(4.07,()=>{freeze=.1;shake=.124;flash=.21;sound(206,26,.53,.94);sound(3600,190,.69,.58,'noise')})
 cue(5.16,()=>{freeze=.14;shake=.18;sound(152,39,.69,.91);crowd(2)})
 cue(5.8,()=>{shake=.31;sound(88,21,1.4,.95);sound(3280,84,1.79,.67,'noise');crowd(3.2)
   for(let i=0;i<11;i++)sound(600+i*143,89,.34,.23,'noise',i*.063)})
 cue(7.01,()=>{for(const [i,h] of [330,440,554,659].entries())sound(h,h,.61,.16,'triangle',i*.114)})
}

function walkOff(){
 const f=winner,o=players[1-f.id],d=f.dir,t=over
 const replay=t>=5.08&&t<7.12
 const u=replay?2.43+(t-5.08)*.60:t
 const e=(a,b)=>smooth((u-a)/b),enter=e(0,.75),flight=clamp((u-2.90)/.68)
 const slide=e(4.02,.94),hit=e(2.90,.12),glass=e(3.52,.06)
 for(const p of players){p.action=null;p.guard=p.down=p.alt=p.run=0}
 f.showtime=t;f.review={u,replay,flight,glass}
 f.x=f.origin*(1-enter)+d*(-1.34+.49*e(1.88,.47))*enter
 f.z=0;f.win=smooth((t-7.10)/.51)
 f.delivery={load:e(.62,.88)*(1-e(1.73,.45)),drive:e(1.75,.55)*(1-e(2.59,.72)),arm:e(2.01,.29)*(1-e(2.36,.41)),follow:e(2.34,.32)*(1-e(2.78,.72))}
 o.x=o.origin*(1-enter)+d*(.92+.55*Math.sin(Math.PI*flight)-.92*flight**2)*enter
 o.z=3.18*flight**1.7-.09*Math.sin(Math.PI*e(3.58,.22))
 o.vanish=slide===1?1:0
 o.carried=flight>0?{roll:.82*Math.sin(Math.PI*flight)+.12*glass,height:.89+1.83*flight*(1-flight)-.27*flight-1.52*slide,weight:hit,tuck:Math.sin(Math.PI*flight)}:null
 f.events??=new Set()
 const cue=(at,fn)=>{if(t>=at&&!f.events.has(at)){f.events.add(at);fn()}}
 cue(.54,()=>{sound(110,45,.24,.47);sound(1700,220,.12,.26,'noise')})
 cue(1.24,()=>{sound(58,240,.92,.21,'triangle');sound(250,2900,1,.17,'noise')})
 cue(2.29,()=>{sound(4600,260,.7,.47,'noise');sound(970,250,.41,.14,'triangle')})
 cue(2.90,()=>{shake=.145;flash=.26;freeze=.12;sound(195,32,.49,.8);sound(3900,560,.29,.58,'noise');crowd(1.65)})
 cue(3.58,()=>{shake=.095;flash=.25;freeze=.105;sound(96,25,.71,.86);sound(3200,480,.47,.55,'noise')
   for(let i=0;i<7;i++)sound(1650+384*i,670+126*i,.32,.056,'sine',i*.036)})
 cue(4.05,()=>{for(let i=0;i<5;i++)sound(810-98*i,575-80*i,.19,.08,'triangle',i*.145)})
 cue(4.96,()=>sound(240,1840,.32,.27,'noise'))
 cue(5.86,()=>{freeze=.068;sound(112,22,.76,.71);sound(1450,160,.66,.44,'noise')})
 cue(7.12,()=>{sound(510,510,.17,.24);sound(910,910,.31,.24,'sine',.18)})
 cue(7.53,()=>{shake=.055;sound(164,40,.51,.67);crowd(3.1)
   for(const [i,n] of [392,523,659,784].entries())sound(n,n,.56,.12,'triangle',i*.095)})
}
function specialFinish(){
 const f=winner,o=players[1-f.id],t=over,d=f.dir,e=(a,b)=>smooth((t-a)/b),enter=e(.07,.87)
 for(const p of players){p.action=null;p.z=0;p.guard=0;p.down=0}
 f.showtime=t;f.win=e(4.64,.66)
 f.x=f.origin*(1-enter)-d*1.06*enter
 o.x=o.origin*(1-enter)+d*.85*enter
 f.specialPose=e(.61,.78)*(1-e(2.32,.46))
 o.alt=.42*e(1.6,.68)*(1-e(2.41,.23))
 if(t>.8&&!f.sting){f.sting=true;sound(120,1350,1.22,.24,'triangle');crowd(.9)}
 if(t>2.62&&!f.crashBeat){
   f.crashBeat=true;shake=.38;freeze=.13
   sound(105,22,1.54,.9);sound(820,48,1.2,.49,'noise');crowd(2)
 }
}
function specialCinema(f){
 const c=ctx,t=f.showtime,W=fx.width,H=fx.height,d=f.dir,u=H/720,pi=Math.PI
 const e=(a,b)=>smooth((t-a)/b),hit=2.62
 const [x,y]=screen(d*.49,0)
 c.save()
   const fall=e(1.14,1.51),cy=H*.12+(y-H*.12)*fall
   if(t<hit){
     c.fillStyle='rgba(1,9,24,'+(.46*e(.7,1.5))+')';c.fillRect(0,0,W,H)
     c.save();c.translate(x,cy);c.scale(u*e(.4,.72),u*e(.4,.72))
     c.shadowColor='#37ffff';c.shadowBlur=23*u
     c.strokeStyle='#8fffea';c.lineWidth=3
     for(let j=0;j<4;j++){c.beginPath();c.ellipse(0,0,88,26,t*3+j*.82,0,2*pi);c.stroke()}
     c.fillStyle='#fffcdd';c.beginPath();c.arc(0,0,27+7*fall,0,2*pi);c.fill()
     c.restore()
   }else{
     // Fragment a single frame of whichever arena is currently selected.
     if(!f.tiles){
       const view=document.querySelector('main canvas:not([hidden])')
       f.tiles=document.createElement('canvas');f.tiles.width=960;f.tiles.height=540
       if(view)f.tiles.getContext('2d').drawImage(view,0,0,960,540)
     }
     const p=e(hit,2.18),a=t-hit
     c.fillStyle='#070917';c.fillRect(0,0,W,H)
     c.globalAlpha=1-p
     for(let j=0;j<27;j++)for(let i=0;i<48;i++){
       const h=Math.sin(i*43+j*21),xx=W*i/48,yy=H*j/27,v=p*(.87+h*.68)
       c.drawImage(f.tiles,i*20,j*20,20,20,xx+(xx-x)*v,yy+(yy-y)*v+H*p*p*.93,W/48*(1-p)+1,H/27*(1-p)+1)
     }
     c.globalAlpha=1
     const bloom=c.createRadialGradient(x,y,0,x,y,H*(.3+2.1*e(hit,.88)))
     bloom.addColorStop(0,'#fffce2');bloom.addColorStop(.32,'#ffb349');bloom.addColorStop(.68,'#e7351177');bloom.addColorStop(1,'#ff301000')
     c.fillStyle=bloom;c.globalAlpha=1-e(2.84,.83);c.fillRect(0,0,W,H)
     c.globalAlpha=.78*(1-e(hit,.41));c.fillStyle='#fff8e5';c.fillRect(0,0,W,H);c.globalAlpha=1
     // Rising cloud with a trailing column and a pressure ring sweeping across the mat.
     c.save()
     const rise=e(2.68,1.36),fade=1-e(4.02,1.05),radius=H*(.13+.48*rise)
     c.globalAlpha=fade
     const column=c.createLinearGradient(0,y-H*.62*rise,0,y)
     column.addColorStop(0,'#f78421');column.addColorStop(.5,'#ffbc57');column.addColorStop(1,'#96290a00')
     c.fillStyle=column;c.beginPath();c.moveTo(x-radius*.52,y)
     c.quadraticCurveTo(x-.05*radius,y-H*.26*rise,x-.45*radius,y-H*.62*rise)
     c.lineTo(x+.45*radius,y-H*.62*rise);c.quadraticCurveTo(x+.05*radius,y-H*.26*rise,x+.52*radius,y);c.fill()
     for(let j=0;j<46;j++){
       const b=j*2.4,xx=x+radius*Math.cos(b)*(.54+.23*Math.sin(13*j))
       const yy=y-H*.61*rise+radius*(Math.sin(b)*.155+.056*Math.cos(j*8+a*3))
       const r=radius*(.24+.085*Math.sin(j*47))
       const heat=c.createRadialGradient(xx,yy+r*.21,0,xx,yy,r)
       heat.addColorStop(0,'#fff5c4');heat.addColorStop(.36,'#ffad25');heat.addColorStop(.73,'#e5430dd9');heat.addColorStop(1,'#60161b00')
       c.fillStyle=heat;c.fillRect(xx-r,yy-r,r*2,r*2)
     }
     c.strokeStyle='#ffebba';c.lineWidth=3*u;c.beginPath()
     c.ellipse(x,y,H*(.15+rise),H*(.02+.14*rise),0,0,pi*2);c.stroke()
     c.restore()
     for(let j=0;j<790;j++){
       const angle=pi*(1+(j*.618)%1),r=H*(.17+(j*73%181)/106)*Math.sqrt(a*.59)
       c.fillStyle=['#ffd464','#ffeacc','#f25825','#a0b1d7'][j%4]
       c.fillRect(x+Math.cos(angle)*r+65*u*Math.sin(j+a),y+Math.sin(angle)*r+H*a*a*.059,(j%4+1)*u,3*u)
     }
   }
 c.fillStyle='#050812';c.fillRect(0,0,W,H*.095);c.fillRect(0,H*.905,W,H*.095)
 c.textAlign='center';c.fillStyle='#ffd263';c.font='italic 900 '+39*u+'px kr,sans-serif'
 c.fillText(finishNames[f.id],W/2,H*.07)
 if(t>4.58){
   c.globalAlpha=e(4.58,.45);c.font='italic '+108*u+'px impact';c.shadowBlur=28*u;c.shadowColor='#ff5622'
   c.fillText('K.O.',W/2,H*.41)
   c.font='italic '+46*u+'px kr';c.fillStyle='white';c.fillText(f.name+' 승리',W/2,H*.51)
 }
 c.restore()
}

function teamFX(f){
 const c=ctx,H=fx.height,o=players[1-f.id],a=f.action,k=a?.kind,u=a?a.t/a.d:0
 const [x,y]=screen(f.x,1),s=Math.abs(screen(f.x,0)[1]-y)
 c.save()
 if(f.char===3||f.char===7){
   const ball=f.ball,held=k===5&&!a.done
   if(held||ball&&(ball.active||time-ball.stop<.22)){
     const pos=held?throwingHand(f.id):screen(ball.x,ball.y)
     if(!held){
       c.beginPath()
       for(let i=0;i<=56;i++){
         let p=(ball.x-ball.from)*i/56
         c.lineTo(...screen(ball.from+p,ball.sweeper?sweepY(Math.abs(p)):1.14+.25*Math.sin(Math.abs(p)*2.7)))
       }
       c.strokeStyle=ball.sweeper?'#ff492c':'#a54aff';c.lineWidth=.089*s;c.stroke()
       c.lineWidth=.028*s;c.strokeStyle='#fff8fc';c.stroke()
     }
     c.save();c.translate(...pos);c.rotate(time*29);c.scale(s*.086,s*.086)
     c.beginPath();c.arc(0,0,1,0,7);c.fillStyle='white';c.fill()
     for(const i of [-1,1]){c.beginPath();c.arc(i*1.21,0,.85,i>0?2.25:-.89,i>0?4.03:.89);c.strokeStyle='#e22547';c.lineWidth=.13;c.stroke()}
     c.restore()
   }
   if(k===3&&f.char===3){
     c.font='900 '+s*.23+'px sans-serif';c.fillStyle='#ffee55'
     for(let j=0;j<5;j++)c.fillText('♪',x+s*Math.sin(j*18+u*4)*.59,y-s*(.14+j*.14))
   }
 }
 if(f.char===4){
   if(f.decoy&&time-f.decoy.at<.92){
     const [dx,dy]=screen(f.decoy.x,0),p=(time-f.decoy.at)/.92
     c.save();c.translate(dx,dy);c.scale(s,s);c.globalAlpha=1-p*p
     c.fillStyle='#ba8648';c.fillRect(-.05,-1.62,.10,1.62);c.fillRect(-.67,-1.32,1.34,.08)
     c.fillStyle='#164f50';c.fillRect(-.48,-1.38,.96,.25);c.fillRect(-.26,-1.3,.52,.55)
     c.fillStyle='#ffce77';c.beginPath();c.arc(0,-1.55,.217,0,7);c.fill()
     c.beginPath();c.moveTo(-.35,-1.66);c.lineTo(0,-1.94);c.lineTo(.35,-1.66);c.fill()
     c.fillStyle='#241c31';c.font='bold .17px sans-serif';c.textAlign='center';c.fillText('×  ×',0,-1.51);c.restore()
   }
   if(f.absorb&&time-f.absorb.at<.79){
     const p=(time-f.absorb.at)/.79,[ox,oy]=screen(o.x,1.5)
     c.font='italic 900 '+s*.14+'px sans-serif';c.fillStyle='#aaffff';c.shadowBlur=9;c.shadowColor='#16cfea'
     for(let i=0;i<14;i++){
       const v=clamp(p*1.72-i*.05)
       if(v>0&&v<1)c.fillText(['π','√','∑','x²','∞'][i%5],ox+(x-ox)*v,oy+(y-oy)*v-s*Math.sin(Math.PI*v)*(.19+i%4*.17))
     }
     c.fillText('+'+f.absorb.stolen+' SP',x,y-s*.76)
   }
 }
 if(f.char===10)lunchFX(ctx,screen,f,o,time)
 else if(f.char===9)wingSkill(ctx,screen,f,k,u,time)
 else if(f.char===8&&a)desertSkill(ctx,screen,f,o,k,u,time)
 else if(f.char>=6&&a)signatureFX(f,o,k,u,x,y,s)
 if(f.char===5&&k===3){
   c.translate(x,y);c.scale(s,s*.31)
   for(let i=0;i<4;i++){c.beginPath();c.arc(0,0,1.25+i*.13,10*u+i*.45,10*u+i*.45+3.8);c.strokeStyle=i%2?'#fff6b4':'#ffa40c';c.lineWidth=.09;c.stroke()}
 }
 c.restore()
}
function ssireumFinish(){
 const f=winner,o=players[1-f.id],t=over,d=f.dir,e=(a,b)=>smooth((t-a)/b)
 const set=e(0,.75),grip=e(.53,.55),lift=e(1.32,.82),turn=4*Math.PI*e(2.02,2.48)
 const heave=e(4.19,.49),fall=clamp((t-4.68)/.52)**2,release=e(5.15,.4)
 const crouch=grip*(1-lift)+.85*fall*(1-e(5.49,.65)),radius=.48+.075*lift-.14*heave+.67*fall
 const bounce=Math.sin(Math.PI*e(5.2,.49)),end=e(5.89,.78)
 for(const p of players){p.action=p.basic=null;p.v=p.guard=p.alt=p.down=p.run=p.recoil=0}
 f.showtime=t;f.win=e(7.04,.68);f.turn=d*turn
 f.x=f.origin*(1-set)+d*set*(-.61+.28*grip-.17*lift-.17*end)
 f.z=0
 const height=.88-.17*grip+.98*lift+.29*heave-1.74*fall+.33*bounce
 f.champ={crouch,grip:grip*(1-release),lift,turn,height,fall,heave}
 o.x=o.origin*(1-set)+set*(f.x+d*(radius*Math.cos(turn)+.32*release+1.7*end))
 o.z=-radius*Math.sin(turn)
 o.turn=f.turn;o.vanish=end
 o.carried={height:.87+(height-.87)*grip,roll:grip*(-.26+1.72*lift+.09*fall+.16*bounce),weight:grip,tuck:.58*lift*(1-fall)}
 f.events??=new Set()
 const cue=(at,fn)=>{if(t>=at&&!f.events.has(at)){f.events.add(at);fn()}}
 cue(.26,()=>{for(const i of [0,1,2])sound(153,43,.44,.58,'sine',.31*i)})
 cue(1.34,()=>{sound(98,520,.95,.3,'triangle');crowd(1.6)})
 for(const at of [2.43,3.03,3.48,3.96])cue(at,()=>{sound(2250,94,.52,.46,'noise');sound(118,44,.29,.38)})
 cue(4.66,()=>{sound(3900,160,.62,.66,'noise');freeze=.09})
 cue(5.2,()=>{shake=.265;flash=.36;freeze=.16;crowd(3.1);sound(179,24,1.19,.98);sound(2700,115,.93,.64,'noise')})
 cue(5.68,()=>{sound(134,46,.29,.48);shake=.068})
 cue(6.55,()=>{sound(170,89,.88,.26,'triangle');sound(670,641,.41,.2);sound(910,865,.47,.18,'sine',.24)})
 cue(7.22,()=>{crowd(2.6);for(const [i,h] of [392,440,587,784].entries())sound(h,h,.71,.21,'triangle',i*.126)})
}
function festivalFinish(){
 const f=winner,o=players[1-f.id],t=over
 const ease=(start,len)=>smooth((t-start)/len)
 const prep=ease(.12,.75),morph=ease(.94,.64)
 for(const p of players){p.action=null;p.x=p.origin+(p===f?-f.dir*1.04-p.origin:f.dir*.94-p.origin)*prep}
 f.showtime=t;f.win=ease(4.87,.68);o.down=0
 if(f.char===4){
   o.exam=ease(.62,.55);o.examTime=Math.min(t,4.98)
   f.marking=o.exam*(1-ease(4.78,.36))
 }
 o.vanish=f.char===4?0:morph
 f.throwArm=ease(.42,.5)*(1-ease(1.36,.58))
 if(!f.sting&&t>1.05){f.sting=true;flash=.5;sound(120,1350,.64,.3,'triangle');crowd(1.3)}
 const beat=Math.floor((t-1.54)/(f.char===4?.145:.54))
 if(beat>=0&&beat!==f.tone&&t<4.97){f.tone=beat;sound(f.char===4?660+beat*19:235+beat*25,135,.12,.19,'triangle')}
 if(t>4.98&&!f.applause){f.applause=true;freeze=.13;shake=.17;flash=.39;sound(190,34,.54,.83);crowd(2.6)}
}
function drawFestival(f){
 const c=ctx,t=f.showtime,W=fx.width,H=fx.height,o=players[1-f.id]
 const e=(a,b)=>smooth((t-a)/b),[x,y]=screen(o.x,.96),[mx,my]=screen(f.x+f.dir*.17,1.45)
 const s=Math.min(W/1110,H/640)
 c.save()
 function box(x,y,w,h,color,r=0){c.fillStyle=color;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()}
 function label(txt,x,y,h,col='#fff'){c.textAlign='center';c.fillStyle=col;c.font='italic 900 '+h+'px kr,sans-serif';c.strokeStyle='#080b1a';c.lineWidth=h*.11;c.strokeText(txt,x,y);c.fillText(txt,x,y)}
 box(0,0,W,H*.09,'#050615');box(0,H*.91,W,H*.09,'#050615')
 label(t>5.3?f.name+'   /   K.O.':finishNames[f.id],W/2,H*.069,s*40,'#ffcf59')
 if(t>.95){
   c.save()
   const entry=e(.95,.65),end=e(4.38,.63)
   if(f.char===3){
     const p=e(3.24,1.76),size=s*entry*(1-.985*end)
     c.translate(x+(mx-x)*p,y+(my-y)*p-s*159*Math.sin(p*Math.PI));c.scale(size,size);c.rotate(.1*Math.sin(t*10))
     for(let j=0;j<5;j++){
       const yy=66-j*29-300*(1-e(1.06+j*.255,.46))
       box(-125,yy,250,36,['#ffab3b','#572022','#ffcd1a','#cf3323','#86c945'][j],18)
       box(-111,yy+4,222,6,'#ffffff50',3)
     }
     const top=-56-300*(1-e(2.4,.49))
     c.beginPath();c.ellipse(0,top,128,78,0,Math.PI,2*Math.PI);c.fillStyle='#e87a20';c.fill()
     for(let j=0;j<23;j++)box(86*Math.cos(j*38),top-12-(j*71%44),9,4,'#ffe7ad',2)
   }else if(f.char===4){
     // The losing fighter writes at their own desk. Hangyeol marks the work.
     const n=Math.floor(100*clamp((t-1.4)/3.58)),a=(7*n)%31+1,b=(n*3)%17+2
     const [hx,hy]=throwingHand(o.id),[dx,dy]=screen(o.x+o.dir*.46,1.01)
     const unit=Math.abs(screen(o.x,0)[1]-dy)/240
     const [teacherX,teacherY]=screen(f.x,1.12)
     c.save();c.translate(dx,dy);c.scale(unit,unit)
     for(const side of [-1,1]){
       box(side*112-8,7,16,221,'#293149',4)
       box(side*112-5,9,5,205,'#b3c1ce',2)
     }
     box(-132,7,264,62,'#663520',6);box(-139,-4,278,20,'#eda957',5)
     box(-93,-7,186,10,'#fffcf1',2)
     label(o.name+(n===100?'  ·  제출 완료':'  ·  풀이 중'),0,51,25,'#ffecaa')
     c.restore()
     c.save();c.translate(hx,hy);c.scale(unit*o.dir,unit);c.rotate(.44+.14*Math.sin(t*23))
     box(-6,-46,12,65,'#ffba16',2);box(-6,-49,12,9,'#ff7770',2);box(-3,19,6,9,'#131521',1);c.restore()
     c.save();c.translate(teacherX,teacherY+unit*52);c.scale(unit,unit)
     box(-101,-23,202,46,'#122234',7);label(n===100?'채점 완료':'이한결  ·  채점',0,8,23,'#80ffea')
     c.restore()
     c.translate(W/2,H*.18);c.scale(s*entry*.84,s*entry*.84)
     box(-213,-66,426,132,'#cb9852',11);box(-205,-59,410,118,'#0d3431',6)
     label(o.name+'의 답안지     '+n+' / 100',0,-24,24,'#ffe996')
     label(n===100?'100문제 완료!':a+' × '+b+' = '+(a*b),0,21,37)
     box(-179,35,358,9,'#041416');box(-179,35,3.58*n,9,'#6af5c1')
     c.strokeStyle='#ff5649';c.lineWidth=6;c.beginPath();c.arc(142,1,26,0,Math.PI*2*clamp((t-1.4)*4%1*1.8));c.stroke()
   }
   c.restore()
 }
 if(t>=4.98){
   const p=clamp((t-4.98)/1.52)
   for(let j=0;j<100;j++)box(W*(.5+p*Math.sin(j*43)),H*(.42+p*(p-Math.abs(Math.cos(j))*1.38)),s*6,s*13,['#ffc933','#fe344e','#54e9fc'][j%3])
   label(['한입에 쏙!','100 / 100'][f.char-3],W*.5,H*.83,56*s,'#ffdb43')
 }
 c.restore()
}

// The score locks on the bell. Only animation, footwork and landing continue.
function ringBell(){
 keys.clear();cutTime=0;$('#cut').hidden=true
 for(const f of players){
   f.input=null;f.cue=null;f.followUntil=0;f.basic=null
   f.ui.querySelector?.('.cue')?.setAttribute('hidden','')
   if(f.ball?.active){f.ball.active=false;f.ball.stop=time}
   if(f.action&&!f.action.done&&f.action.t<f.action.contact*f.action.d)f.action=null
   f.bell=0
 }
 for(const delay of [0,.28]){
   sound(872,860,1.45,.27,'sine',delay)
   sound(1320,1308,.94,.11,'sine',delay)
   sound(2160,2110,.51,.055,'sine',delay)
 }
 crowd(round===roundLimit?2.15:1.35)
}
function settleAfterBell(dt,elapsed){
 // Slow the first beat and ease back to real time without advancing the fight clock.
 const step=dt*(.38+.62*smooth(elapsed/.95))
 time+=step
 for(const f of players){
   f.bell=elapsed
   if(f.action){
     f.action.t+=step
     if(f.action.t>=f.action.d)f.action=null
   }
   f.recoil*=Math.exp(-step*7)
   f.guard*=Math.exp(-step*4)
   f.stun=Math.max(0,f.stun-step)
   f.v*=Math.exp(-step*(f.airborne?4.5:10))
   if(!f.step&&!f.airborne&&!f.action){
     const gap=Math.abs(players[0].x-players[1].x)
     const back=-f.dir*Math.min(1.15,Math.max(0,2.52-gap)*1.8)*smooth((elapsed-.38)/.56)
     f.v+=(back-f.v)*(1-Math.exp(-step*16))
   }
   physics(f,step)
   if(f===winner)f.win=smooth((elapsed-1.18)/1.03)
 }
 const [l,r]=players[0].dir>0?players:[players[1],players[0]]
 const push=Math.max(0,.765-(r.x-l.x))*.5
 l.x=Math.min(2.285,limit(l.x-push));r.x=Math.max(limit(r.x+push),l.x+.765)
}
function tick(dt){
 if(interval){
   interval=Math.max(0,interval-dt)
   if(interval)settleAfterBell(dt,restDuration-interval)
   if(!interval){
     score=[points(0),points(1)]
     round++
     openRound(players)
   }
   return
 }
 if(over&&!finale){over+=dt;settleAfterBell(dt,over);return}
 time+=dt
 if(time<0)return
 if(over){
 over+=dt
 if(finale&&winner.char===5)ssireumFinish()
 else if(finale&&winner.char===10)lunchFinish()
 else if(finale&&winner.char===9)goalFinish()
 else if(finale&&winner.char===8)stampede()
 else if(finale&&winner.char===7)walkOff()
 else if(finale&&winner.char===6)specialFinish()
 else if(finale&&winner.char>=3)festivalFinish()
 else if(finale&&winner.seo)benchFinish()
 else if(finale&&winner.char===0)homeRun(dt)
 else if(finale)pressFinish(dt)
 players.forEach(f=>{
 if(f.action){f.action.t+=dt;if(f.action.t>=f.action.d)f.action=null}
 f.recoil*=Math.exp(-dt*5)
 if(finale)return
 if(f===winner&&over>.42)f.win+=dt
 else if(!f.hp)f.down+=dt*1.58
 })
 return
 }
 if(grapple){advanceThrow();if(grapple)return}
 const grab=players.find(f=>f.hold)
 if(grab){
   const o=players[1-grab.id],h=grab.hold,p=clamp((time-h.at)/h.d)
   const k=grab.action.kind
   o.x=h.x+(grab.x+grab.dir*(k===3?.55:.46)-h.x)*smooth(p*5)
   o.squeeze=Math.sin(Math.PI*p)*(k===4?.46:.12)
   o.down=.28*Math.sin(Math.PI*p)
   grab.flex=Math.sin(Math.PI*p)
   if(p===1){
     grab.action.release=true;grab.hold=null
     resolveHit(grab,o,grab.action)
   }else return
 }
 clock=Math.max(0,clock-dt)
 if(orbit){
   circle(dt)
   if(clock)return
   if(orbit){orbit.start=time-orbit.duration;circle(dt)}
 }
 let [a,b]=players[0].dir===1?players:[players[1],players[0]]
 if(clock){
   move(a,b,dt)
   if(!orbit)move(b,a,dt)
   if(orbit)return
 }
 let overlap=.765-(b.x-a.x)
 if(overlap>0){a.x-=overlap/2;b.x+=overlap/2}
 a.x=Math.max(-3.05,Math.min(2.285,a.x));b.x=Math.min(3.05,Math.max(-2.285,b.x))
 if(b.x-a.x<.765){if(a.x<0)b.x=a.x+.765;else a.x=b.x-.765}
 let first=a
 if(a.action&&b.action){
   let late=f=>f.action.t-f.action.d*f.action.contact
   if(late(a)<late(b)||late(a)===late(b)&&Math.random()<.5)first=b
 }
 updateBall(players[0],players[1]);if(players[1].hp)updateBall(players[1],players[0])
 if(a.hp&&b.hp){
   strike(first,first===a?b:a)
   if(a.hp&&b.hp&&!grapple&&!first.hold)strike(first===a?b:a,first)
 }
 if(!clock||!a.hp||!b.hp){
 saveCard()
 const timedOut=a.hp>0&&b.hp>0
 if(timedOut&&round<roundLimit){
   ringBell()
   interval=restDuration
   $('#restStats').innerHTML=cardHTML(cards.at(-1))
   return
 }
 if(timedOut){
   const lead=points(0)-points(1)
   winner=lead===0?null:players[lead>0?0:1]
   over=.001;finale=false;ringBell()
   return
 }else winner=a.hp===b.hp?null:a.hp>b.hp?a:b
 over=.001;freeze=.16;flash=.5
 finale=!!winner&&(!a.hp||!b.hp)
 for(let f of players){f.matAt=undefined;f.origin=f.x;f.v=0;f.step=null;f.run=0;f.airborne=0;f.alt=0}
 sound(240,32,1.25,.8);crowd(2.7)
 }
}
function updateUI(){
 $('#intro').hidden=time>=-2
 if(time< -2)$('#bioTime').textContent=Math.ceil(-time-2)
 $('#timer').textContent=Math.ceil(clock)
 $('#round').textContent='R '+round+' / '+roundLimit
 const elapsed=interval?restDuration-interval:over&&!finale?over:0
 const statsVisible=interval>0&&elapsed>=bellHold
 const rest=$('#rest')
 rest.hidden=!statsVisible
 if(statsVisible){
   const fade=smooth((elapsed-bellHold)/.38)*smooth(interval/.38)
   rest.style.opacity=fade
   rest.style.transform='translate(-50%,'+(1-fade)*3+'vmin)'

   $('#restTitle').textContent='ROUND '+round+'  /  STATS'
   $('#restScore').textContent='누적 점수　 '+names[0]+'  '+points(0).toFixed(1)+'   :   '+points(1).toFixed(1)+'  '+names[1]
   $('#restNext').textContent='체력 최대 +'+restHP+'  ·  게이지 유지　 /　 '+(round+1)+'R 시작까지 '+Math.ceil(interval)+'초'
 }
 // Mask the position reset under a short fade between rounds.
 const fadeOut=interval?smooth((.36-interval)/.36):0
 const fadeIn=round>1&&time<0?1-smooth((time+2)/.42):0
 const curtain=$('#roundFade')
 curtain.hidden=!(fadeOut||fadeIn)
 if(!curtain.hidden)curtain.style.opacity=fadeOut||fadeIn
 const bell=$('#bellBanner')
 const bannerEnd=interval?bellHold:decisionHold
 bell.hidden=!elapsed||elapsed>=bannerEnd
 if(!bell.hidden){
   const alpha=smooth((elapsed-.05)/.32)*smooth((bannerEnd-elapsed)/.34)
   bell.style.opacity=alpha
   bell.style.transform='translate(-50%,'+(1-alpha)*2.3+'vmin)'
   bell.querySelector('b').textContent='END OF ROUND '+round
   bell.querySelector('small').textContent=interval?'라운드 종료':'최종 판정'
 }
 let tense=players.every(f=>f.hp<=25)&&!over&&!interval
 $('#timer').className=tense?'clutch':''
 for(let f of players){
 // Preview recovery without changing the end-of-round score.
 const gain=Math.min(100-f.hp,restHP)
 const shown=statsVisible?f.hp+gain*smooth((elapsed-bellHold-.2)/1.85):f.hp
 f.ui.classList.toggle('critical',shown<=25&&shown>0)
 f.ui.classList.toggle('recovering',statsVisible&&gain>0)
 f.ui.querySelector('output').textContent=Math.ceil(shown)
 f.ui.querySelectorAll('.hp div').forEach(el=>el.style.width=shown+'%')
 f.ui.querySelector('.power div').style.width=f.power+'%'
 f.ui.querySelector('label').textContent=elapsed&&!statsVisible?'':statsVisible?(gain>0?'HP +'+(Math.ceil(f.hp+gain)-Math.ceil(f.hp)):'MAX HP'):f.action?.chase?'공중 추격':f.followUntil>time&&!f.ai?'추격  '+(f.id?'J / L':'F / H'):f.step?(f.step.forward?'대시':'백스텝'):f.z?'사이드 스텝':f.action?.kind<3?skills[f.id][f.action.kind]:!f.action&&f.basic?.until>time?f.basic.name:f.waitUntil>time?'기술 충전 중':f.cool>time?skills[f.id][5]+' 충전 중':f.low>time?'게이지 부족':f.rage>time?'각성  ×1.14  ·  '+Math.floor(f.power)+'/100':f.power>=100?'MAX  ·  '+skills[f.id][4]:Math.floor(f.power)+' / 100'
 }
 const cinema=!!(winner?.swing||winner?.press||winner?.bench||winner?.showtime)
 hud.className=cinema?'cinema':''
 if(cinema){call.textContent='';return}
 call.className=finale?(over<1.5?'finishing':'knockout'):''
 call.textContent=elapsed?'':finale&&over<1.5?(over>.25?finishNames[winner.id]:''):over?(!clock?'TIME UP':'K.O.'):time<-.65?(round===roundLimit?'FINAL ROUND':'ROUND '+round):time<.44?'FIGHT!':''
}
// World-space ribbons follow the runner when the camera pans.
function movementFX(f,dt){
 const H=fx.height,color=f.id?'#27bcff':'#ff2845'
 const hot=f.id?'#baffff':'#ffd66c'
 const run=Math.abs(f.run),lift=f.alt
 let track=f.track??=[]
 if((run>.06||lift>.02||Math.abs(f.v)>3.45||f.action?.chase)&&time!==track.at(-1)?.t){
   track.push({x:f.x,z:f.z,h:lift+.9-.12*run,t:time})
 }
 while(track.length&&time-track[0].t>.23)track.shift()
 ctx.save()
 ctx.globalCompositeOperation='lighter'
 ctx.lineCap='round'
 if(track.length>1){
   for(let j=-2;j<=2;j++){
     const lane=j*.115
     let old
     for(let knot of track){
       const age=(time-knot.t)/.23,p=1-age
       let pt=screen(knot.x,knot.h+lane+age*lane+Math.sin(j*9+knot.t*24)*.045,knot.z)
       if(old){
         ctx.beginPath();ctx.moveTo(...old);ctx.lineTo(...pt)
         ctx.strokeStyle=j%2?color:hot
         ctx.globalAlpha=.53*p;ctx.lineWidth=H*p*(j%2?.013:.003)+.25;ctx.stroke()
       }
       old=pt
     }
   }
 }
 if(f.landAt!=null||f.step||f.wallAt!=null){
   const wall=time-f.wallAt<.38,age=wall?time-f.wallAt:f.step?time-f.step.start:time-f.landAt
   if(age<.38){
     const p=age/.38
     const [x,y]=screen(wall?Math.sign(f.x)*3.05:f.step?f.step.from:f.landX,wall?1.05:.05)
     ctx.globalAlpha=(1-p)*.92
     ctx.translate(x,y)
     if(wall)ctx.rotate(Math.sign(f.x)*Math.PI*.5)
     for(let i=0;i<17;i++){
       let dx=Math.cos(i*91)*.38*(.2+p),dy=-Math.abs(Math.sin(i*2.17))*(wall?.36:.14)*p
       ctx.beginPath();ctx.moveTo(H*dx,H*dy);ctx.lineTo(H*dx*.72,H*dy*.65)
       ctx.strokeStyle=i%3?color:'#fff3b1';ctx.lineWidth=H*.004;ctx.stroke()
     }
     ctx.beginPath();ctx.ellipse(0,0,(.1+.48*p)*H,H*(.01+.07*p),0,0,Math.PI*2)
     ctx.lineWidth=(1-p)*H*.009;ctx.strokeStyle=wall?hot:'#caddff';ctx.stroke()
   }
 }
 ctx.restore()
}
function superBurst(f){
 let age=time-f.superTime
 if(!(age>=0&&age<.58))return
 let [x,y]=screen(f.superX,1.25)
 let p=age/.58,H=fx.height
 ctx.save();ctx.translate(x,y);ctx.scale(f.dir*H,H)
 ctx.globalCompositeOperation='lighter'
 ctx.globalAlpha=(1-p)**1.5
 const glow=f.id?'#00aaff':'#ff3919'
 const core=f.id?'#bdffff':'#ffe666'
 for(let j=0;j<18;j++){
   let a=(j/18)*Math.PI*2,r=.1+(p**.6)*(.27+.25*Math.cos(29*j)**2)
   ctx.save();ctx.rotate(a)
   ctx.beginPath();ctx.moveTo(r*.55,0)
   for(let i=1;i<=5;i++){
     ctx.lineTo(r*(.55+.1*i),.025*Math.sin(i*9+j*93+p*6))
   }
   ctx.strokeStyle=glow;ctx.lineWidth=.014;ctx.stroke()
   ctx.strokeStyle=core;ctx.lineWidth=.004;ctx.stroke();ctx.restore()
 }
 for(let j=0;j<2;j++){
   ctx.beginPath();ctx.ellipse(0,0,.12+.25*p+j*.04,.11+.37*p+j*.03,-.39,0,Math.PI*2)
   ctx.strokeStyle=j?glow:core;ctx.lineWidth=.021*(1-p);ctx.stroke()
 }
 ctx.restore()
}

// The pitch is drawn from the same projected hand in both camera styles.
function baseball(f){
 const a=f.action,held=a?.kind===8&&!a.done,ball=f.ball
 if(!held&&(!ball||time-ball.stop>.17))return
 const [x,y]=held?throwingHand(f.id):screen(ball.x,ball.y)
 const size=Math.abs(screen(f.x,1)[0]-screen(f.x+1,1)[0])
 const r=size*.079
 ctx.save()
 if(!held){
   let fade=ball.active?1:1-(time-ball.stop)/.17
   ctx.globalAlpha=fade
   let [sx,sy]=screen(ball.from,1.53)
   let line=ctx.createLinearGradient(sx,sy,x,y)
   line.addColorStop(0,'#ff271000');line.addColorStop(.7,'#ff4619bb');line.addColorStop(1,'#fff293')
   ctx.beginPath();ctx.moveTo(sx,sy);ctx.lineTo(x,y-r*1.45);ctx.lineTo(x,y+r*1.45)
   ctx.fillStyle=line;ctx.fill()
   for(let i=-2;i<=2;i++){
     ctx.beginPath();ctx.moveTo(sx,sy+r*i*1.7);ctx.lineTo(x,y+r*.44*i)
     ctx.strokeStyle=i%2?'#ff8b36':'#fff5ac';ctx.lineWidth=r*.105;ctx.stroke()
   }
 }
 ctx.translate(x,y)
 ctx.shadowColor='#ff541c';ctx.shadowBlur=r*1.2
 let paint=ctx.createRadialGradient(-r*.32,-r*.4,0,0,0,r)
 paint.addColorStop(0,'white');paint.addColorStop(.73,'#fffdea');paint.addColorStop(1,'#cb9275')
 ctx.fillStyle=paint;ctx.strokeStyle='#4c1824';ctx.lineWidth=r*.09
 ctx.beginPath();ctx.arc(0,0,r,0,Math.PI*2);ctx.fill();ctx.stroke()
 ctx.shadowBlur=0;ctx.rotate(held?time*4:(time-ball.start)*116)
 ctx.strokeStyle='#db142c'
 for(let s of [-1,1]){
   ctx.beginPath();ctx.moveTo(s*r*.63,-r*.76)
   ctx.quadraticCurveTo(-r*.12*s,0,s*r*.63,r*.76)
   ctx.stroke()
   for(let j=-3;j<=3;j++){
     let u=j/4,h=s*r*(.26+.33*u*u)
     ctx.beginPath();ctx.moveTo(h-r*.12,j*r*.19-.04*r);ctx.lineTo(h+r*.12,j*r*.19+.04*r);ctx.stroke()
   }
 }
 ctx.restore()
}
function groundFX(f){
 const a=f.action,k=a?.kind,t=a?a.t/a.d:0
 const slide=k===9&&t>.16&&t<.82
 const rising=f.char===1&&k===8&&t>.17&&t<.62
 if(slide||rising){
   let [x,y]=screen(f.x,0),size=Math.abs(x-screen(f.x+1,0)[0])
   ctx.save();ctx.translate(x,y);ctx.scale(size*f.dir,size)
   ctx.globalCompositeOperation='lighter'
   ctx.globalAlpha=slide?Math.sin(Math.PI*(t-.16)/.66):Math.sin(Math.PI*(t-.17)/.45)
   for(let j=0;j<24;j++){
     let p=(t*6+j*.38)%1
     let start=(slide?.74:.12)-p*1.78
     let h=slide?-.03-.26*p*Math.abs(Math.sin(j*83)):-.05-1.1*Math.abs(Math.sin(j*31))
     ctx.beginPath();ctx.moveTo(start,h)
     ctx.lineTo(start-.21,h+(slide?.09:.16))
     ctx.strokeStyle=j%3?(slide?'#ff5528':'#20acff'):'#fff8a5'
     ctx.lineWidth=.006+j%4*.004;ctx.stroke()
   }
   ctx.restore()
 }
 if(!f.quake||time-f.quake.at>.72)return
 const p=(time-f.quake.at)/.72
 const [x,y]=screen(f.quake.x,0),scale=Math.abs(x-screen(f.quake.x+1,0)[0])
 ctx.save();ctx.translate(x,y);ctx.scale(scale,scale)
 ctx.globalAlpha=1-p*p
 for(let j=0;j<3;j++){
   let radius=.14+Math.sqrt(p)*(2.6-j*.4)
   ctx.beginPath();ctx.ellipse(0,0,radius,radius*.17,0,0,Math.PI*2)
   ctx.strokeStyle=['#5eeaff','#fffcda','#0088ff'][j];ctx.lineWidth=.054*(1-p);ctx.stroke()
 }
 for(let i=0;i<26;i++){
   let angle=i*2.4,dx=Math.cos(angle),dy=.17*Math.sin(angle)
   let len=.48+(i%7)*.12+.63*p
   ctx.beginPath();ctx.moveTo(dx*.23,dy*.23)
   for(let j=1;j<=4;j++)ctx.lineTo(dx*len*j/4+Math.sin(i*33+j)*.09,dy*len*j/4)
   ctx.strokeStyle='#062049';ctx.lineWidth=.031;ctx.stroke()
   ctx.strokeStyle='#58edff';ctx.lineWidth=.01;ctx.stroke()
   ctx.save()
   ctx.translate(dx*len*(.48+p),dy*len-4*p*(1-p)*(.27+.16*(i%6)))
   ctx.rotate(i+p*7);ctx.scale(.065+i%4*.019,.056+i%3*.023)
   ctx.beginPath();ctx.moveTo(-.8,-.45);ctx.lineTo(.68,-1.1);ctx.lineTo(1,.5);ctx.lineTo(-.28,.9);ctx.closePath()
   ctx.fillStyle=i%3?'#24324b':'#4678ab';ctx.fill();ctx.strokeStyle='#87eaff';ctx.lineWidth=.13;ctx.stroke()
   ctx.restore()
 }
 ctx.restore()
}

function drawAction(dt){
 const W=fx.width,H=fx.height,pi=Math.PI
 ctx.save()
 if(pulse>0&&!over){
   let fade=ctx.createRadialGradient(W*.5,H*.5,.25*H,W*.5,H*.5,Math.max(W*.54,H*.55))
   fade.addColorStop(0,'#ff000000');fade.addColorStop(1,'rgba(224,0,34,'+pulse*.4+')')
   ctx.fillStyle=fade;ctx.fillRect(0,0,W,H)
 }
 let speed=burst>0?burst/.62:finale&&over<1.5?.44:0
 for(let f of players){
   let col=f.id?'#22dfff':'#ff2547'
   let a=f.action,k=a?.kind??-1,t=a?a.t/a.d:0
   if(!over){
     movementFX(f,dt);superBurst(f);ringEffects(f)
     if(time<f.poseShield){
       const w=(f.poseShield-time)/(f.char===9?.26:.42),[x,y]=screen(f.x,.92)
       ctx.save();ctx.translate(x,y);ctx.globalAlpha=.84*w;ctx.strokeStyle='#ffe48d'
       ctx.lineWidth=.005*H
       for(let n=0;n<3;n++){
         ctx.beginPath();ctx.ellipse(0,0,H*.19,H*.35,0,n*2.094-w*4,n*2.094-w*4+1.35);ctx.stroke()
       }
       ctx.restore()
     }
     if(f.char===0)baseball(f);if(f.char>=3)teamFX(f)
     groundFX(f)
     if(f.action?.kind===8&&f.char===1&&!f.action.done)speed=Math.max(speed,.75*Math.sin(Math.PI*t))
     if(f.action?.kind===9)speed=Math.max(speed,.54*Math.sin(Math.PI*t))
     speed=Math.max(speed,Math.abs(f.run)*.52,f.alt*.51)
   }
   if(f.rage>time&&!over){
     ctx.save()
     let [x,y]=screen(f.x,0)
     ctx.globalCompositeOperation='lighter'
     for(let j=0;j<20;j++){
       let p=(time*1.4+j*.179)%1
       ctx.globalAlpha=(1-p)*.7;ctx.fillStyle=j%2?col:'#ffd35d'
       ctx.fillRect(x+Math.sin(j*81+time)*H*.156,y-p*H*.59,H*.004,H*.02)
     }
     ctx.restore()
   }
   if(f.wave!=null&&time-f.wave<.57&&!over){
     let p=(time-f.wave)/.57
     let [x,y]=screen(f.x+f.dir*.22,f.char===1?1.56:1.46)
     let size=Math.abs(screen(f.x+1,1)[0]-screen(f.x,1)[0])
     ctx.save();ctx.translate(x,y);ctx.scale(f.dir*size,size)
     ctx.globalAlpha=1-p
     for(let j=0;j<6;j++){
       let q=p*1.43-j*.086
       if(q<=0)continue
       ctx.beginPath();ctx.ellipse(q*2.08,0,.05+q*.15,.065+.4*q,0,0,2*pi)
       ctx.fillStyle='#c7ff651f';ctx.fill();ctx.strokeStyle=j%2?'#fdffbb':'#b3ff51';ctx.lineWidth=.024;ctx.stroke()
     }
     for(let i=0;i<12;i++){
       ctx.beginPath();ctx.arc(p*2.6+.19*Math.cos(i*32),p*.53*Math.sin(i*8),.02+(i%3)*.009,0,pi*2)
       ctx.strokeStyle='#ecff9e';ctx.lineWidth=.008;ctx.stroke()
     }
     ctx.restore()
   }
   if(f.seo&&a&&!over&&[3,4,7].includes(k))strengthFX(f,k,t)
   if(k===7&&!f.seo&&f.char!==4&&f.char!==9&&f.char!==10&&!over){
     let [x,y]=screen(f.x+.36*f.dir,f.char===1?1.38:1.27)
     let size=Math.abs(screen(f.x+1,1)[0]-screen(f.x,1)[0])*.01
     ctx.save();ctx.translate(x,y);ctx.scale(size*f.dir,size);ctx.rotate(-.2+.12*Math.sin(pi*t))
     let metal=ctx.createLinearGradient(-12,-23,12,23)
     ;['#5f718b','#efffff','#93adcc','#fff','#61788e'].forEach((c,i)=>metal.addColorStop(i*.25,c))
     ctx.lineWidth=1.6;ctx.strokeStyle='#11283b'
     function tray(x,y,w,h){
       ctx.beginPath();ctx.roundRect(x,y,w,h,3);ctx.fillStyle=metal;ctx.fill();ctx.stroke()
     }
     tray(-14,-25,28,50);tray(-11,-22,22,18);tray(-11,-1,10,22);tray(2,-1,9,10);tray(2,11,9,10)
     if(f.trayHit>time-.25){
       ctx.strokeStyle='#ffef70'
       for(let j=0;j<10;j++){ctx.rotate(pi/5);ctx.beginPath();ctx.moveTo(29,0);ctx.lineTo(43,0);ctx.stroke()}
     }
     ctx.restore()
   }
   if(!(f.seo&&(k===3||k===4))&&(a?.chase||k>=2&&k<7&&k!==5)&&a&&!over){
     let e=clamp(1-Math.abs(t-a.contact)*3.4)
     let [x,y]=screen(f.x,k===3&&f.char===1?1.04:1.22)
     let size=Math.abs(x-screen(f.x+1,1.22)[0])
     if(k>=3)speed=Math.max(speed,e*.65)
     ctx.save();ctx.translate(x,y);ctx.scale(size*f.dir,size)
     ctx.globalCompositeOperation='lighter';ctx.globalAlpha=e*.77
     if(k===2||k===6||k===4&&f.char!==1){
       ctx.rotate((t-a.contact)*(f.id?3:-4))
       for(let j=0;j<3;j++){
         ctx.beginPath()
         ctx.arc(0,0,.91-j*.06,-.45,1.55)
         ctx.arc(0,0,.81-j*.038,1.55,-.45,true)
         ctx.fillStyle=j===1?'#fff':col;ctx.fill()
       }
     }else{
       for(let j=0;j<11;j++){
         let y=(j-5)*.069
         ctx.fillStyle=j%4?col:'white'
         ctx.fillRect(-.84+Math.sin(31*j)*.22,y,.74,.009+(j%3)*.005)
       }
       ctx.beginPath();ctx.arc(0,0,.52,-1.12,1.12)
       ctx.lineWidth=.045;ctx.strokeStyle=col;ctx.stroke()
     }
     ctx.restore()
   }
 }
 if(speed>0){
   ctx.save();ctx.translate(W/2,H*.51);ctx.scale(W,H)
   for(let j=0;j<92;j++){
     let angle=j*2.399,dx=Math.cos(angle),dy=Math.sin(angle)
     let tail=.47+.17*Math.sin(j*88+time*29)-.12*speed
     ctx.fillStyle=j%3?'white':winner?.id?'#34daff':'#ff3148'
     ctx.globalAlpha=speed*(.58+.22*Math.sin(j*51))
     ctx.beginPath();ctx.moveTo(dx*tail,dy*tail);ctx.lineTo(dx*.8,dy*.8)
     ctx.lineTo(dx*.8+dy*.011,dy*.8-dx*.011);ctx.fill()
   }
   ctx.restore()
 }
 if(finale&&impact&&burst>0){
   let [x,y]=screen(players[1-winner.id].x,.18),p=1-burst/.62
   ctx.save();ctx.translate(x,y)
   ctx.globalAlpha=1-p
   ctx.beginPath();ctx.ellipse(0,0,H*(.14+p*.8),H*(.04+p*.11),0,0,pi*2)
   ctx.strokeStyle='#ffef92';ctx.lineWidth=(1-p)*H*.03;ctx.stroke()
   for(let j=0;j<16;j++){
     let a=j*1.883
     ctx.save();ctx.translate(H*Math.cos(a)*(.16+p*.65),-H*Math.abs(Math.sin(a))*(.1+p*.47));ctx.rotate(p*6+j)
     ctx.beginPath()
     for(let i=0;i<10;i++){let r=H*(i%2?.011:.026);ctx.lineTo(Math.cos(i*pi/5)*r,Math.sin(i*pi/5)*r)}
     ctx.closePath();ctx.fillStyle=j%2?'#fff':'#ffea39';ctx.fill();ctx.lineWidth=2;ctx.strokeStyle='#562104';ctx.stroke()
     ctx.restore()
   }
   ctx.restore()
 }
 ctx.restore()
}

function effects(dt){
 ctx.clearRect(0,0,fx.width,fx.height)
 if(flash>0){ctx.fillStyle='rgba(255,239,210,'+flash+')';ctx.fillRect(0,0,fx.width,fx.height);flash=Math.max(0,flash-dt*2)}
 if(finale&&winner?.showtime){if(winner.char===5)jangsaFX(ctx,screen,winner,players[1-winner.id]);else if(winner.char===10)lunchFX(ctx,screen,winner,players[1-winner.id],time);else if(winner.char===9)goalCinema(ctx,screen,winner);else if(winner.char===8)caravan(ctx,screen,winner,players[1-winner.id]);else if(winner.char===7)drawReview(ctx,screen,throwingHand,winner);else if(winner.char===6)specialCinema(winner);else drawFestival(winner);return}
 if(finale&&winner.seo&&winner.bench){drawBench(winner);return}
 if(winner?.press){
   drawCollapse(ctx,[players[1-winner.id],winner],screen,finishNames[winner.id])
   return
 }
 if(winner?.swing){
   drawHomeRun(ctx,[winner,players[1-winner.id]],screen,finishNames[winner.id])
   return
 }
 drawAction(dt)
 ctx.save();ctx.globalCompositeOperation='lighter'
 particles=particles.filter(p=>{
 p.x+=p.dx*dt;p.y+=p.dy*dt;p.dy+=dt*620;p.life-=dt
 ctx.globalAlpha=Math.min(1,Math.max(0,p.life*5));ctx.strokeStyle=p.color;ctx.lineWidth=innerHeight*.004;ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(p.x-p.dx*.048,p.y-p.dy*.048);ctx.stroke()
 return p.life>0
 })
 ctx.restore()
 players.forEach(f=>{
 if(f.tag&&time<f.until&&!over){
 let [x,y]=screen(f.x,1.78+f.alt,f.z)
 y=Math.max(y,(players.some(q=>q.cue)?.37:.26)*innerHeight)
 x=Math.min(innerWidth*.84,Math.max(innerWidth*.16,x-f.dir*innerHeight*.265))
 if(f.z){x=innerWidth*.5;y=innerHeight*.205}
 ctx.font='italic '+Math.min(innerHeight*.054,innerWidth*.047)+'px impact,kr';ctx.textAlign='center';ctx.fillStyle='#ffda62';ctx.strokeStyle='#080814';ctx.lineWidth=5;ctx.strokeText(f.tag,x,y);ctx.fillText(f.tag,x,y)
 }
 })
}
function frame(now){
 requestAnimationFrame(frame)
 let dt=Math.max(0,Math.min(.125,(now-last)/1000));last=now
 if(state==='fight'){
 let delta=dt
 if(cutTime>0){cutTime-=dt;delta=Math.max(0,-cutTime);if(cutTime<=0)$('#cut').hidden=true}
 if(freeze>0){freeze-=dt;delta=Math.min(delta,Math.max(0,-freeze))}
 if(finale&&over&&over<.4)delta*=.56
 if(finale&&winner.char===1&&over>.98&&over<1.17)delta*=.55
 let rate=over||interval?1:skillRate()
 if(!over&&!interval&&players.some(f=>f.action?.chase&&f.action.t<.21))rate=Math.min(rate,.74)
 if(!over&&!interval&&players.some(f=>time-f.wallAt<.12||time-f.superTime<.20))rate=Math.min(rate,.56)
 if(!over&&!interval&&players.every(f=>f.hp<=25)&&players.some(f=>f.action&&!f.action.done&&f.action.kind>=3&&f.action.kind!==7&&Math.abs(f.action.t/f.action.d-f.action.contact)<.13))rate=Math.min(rate,.43)
 delta*=rate
 if(!over&&!interval&&players.some(f=>f.hp<=25)&&time>beat){
   beat=time+(players.every(f=>f.hp<=25)?.55:.89)
   pulse=1;sound(106,46,.16,.34);sound(90,38,.18,.22,'sine',.15)
 }
 pulse=Math.max(0,pulse-dt*3);burst=Math.max(0,burst-dt)
 for(let left=delta;left>0;left-=1/120){
   tick(Math.min(left,1/120))
   if(!interval&&(cutTime>0||freeze>0||players.some(p=>p.ball?.start===time)))break
 }
 shake*=Math.exp(-dt*12)
 render(players,time,dt,shake,drawShaft,room)
 advanceCues(dt);updateUI();effects(dt)
 if(over>(finale?(winner.char===5?9.12:winner.char===10?7.48:winner.char===9?8.86:winner.char===7?9.35:winner.char>=3?6.7:winner.seo?benchEnd:winner.char===1?pressEnd:homeEnd):decisionHold)){
 showResult()
 }
 }
}
window.onresize=()=>{fx.width=innerWidth;fx.height=innerHeight;resize()};window.onresize();requestAnimationFrame(frame)
