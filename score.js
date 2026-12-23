// Sixteenth-note sequencer. Schedule against the audio clock, independent of rendering and hit stop.
export function arenaScore(ac,master,noise,read){
 const bus=ac.createGain(),music=ac.createGain(),stands=ac.createGain()
 music.connect(bus);stands.connect(bus);bus.connect(master)
 let cue='',step=0,next=0,last=-10,peak=0,duck=0,buffer,active,timer
 const sample=window.gameFiles?.['cheer.mp3']||'cheer.mp3'
 fetch(sample).then(r=>r.arrayBuffer()).then(b=>ac.decodeAudioData(b)).then(b=>buffer=b).catch(()=>{})
 function note(t,hz,len,amp,type='triangle',end=hz,attack=.006,cut=0){
   const n=type==='noise',v=n?ac.createBufferSource():ac.createOscillator(),g=ac.createGain()
   if(n)v.buffer=noise
   else{
     v.type=type;v.frequency.setValueAtTime(hz,t)
     if(end!==hz)v.frequency.exponentialRampToValueAtTime(end,t+len*.73)
   }
   if(n||cut){
     const f=ac.createBiquadFilter();f.type=n?'bandpass':'lowpass'
     f.frequency.value=cut||hz;f.Q.value=n?.72:1.2
     v.connect(f);f.connect(g)
   }else v.connect(g)
   g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(amp,t+attack)
   g.gain.exponentialRampToValueAtTime(.0001,t+len)
   g.connect(music);v.start(t,n?Math.random()*(2-len):0);v.stop(t+len+.01)
 }
 const hz=m=>440*2**((m-69)/12)
 function play(t,j,phase,hot,round){
   const i=j%16,b=Math.floor(j/16)%8
   const root=[26,26,22,24,26,29,22,24][(b+2*(round-1))%8]
   const f=hz(root),minor=root===26
   if(phase==='finish'){
     if(i%4===0)note(t,116,.54,.29,'sine',33)
     if(i===0||i===10)for(const h of [1,2,3])note(t,73.42*h,1.56,.114,'sawtooth',73.42*h,.03,640)
     return
   }
   if(!i){
     for(const d of [12,19,minor?27:28])note(t,hz(root+d),1.78,.086,'sawtooth',hz(root+d),.12,860)
     note(t,6400,.91,.065,'noise')
   }
   if(phase==='break'||phase==='intro'){
     if(i%4===0)note(t,f*2,.39,.21,'triangle')
     if(phase==='intro'&&[0,6,8,14].includes(i))note(t,136,.38,.34,'sine',41)
     if(phase==='intro'&&b%2&&i>9)note(t,1800,.14,.012*(i-8),'noise')
     return
   }
   const kick=[0,6,8,11].includes(i)||(hot&&[3,14].includes(i))
   if(kick){note(t,156,.265,.56,'sine',37);note(t,3600,.052,.14,'noise')}
   if(i===4||i===12||(hot&&b%2&&i>12)){
     note(t,211,.18,.22,'triangle',115);note(t,2450,.24,.21,'noise')
     note(t+.027,4400,.15,.085,'noise')
   }
   if(!(i%2)||hot)note(t,8100,i%4===2?.15:.055,i%2?.032:.072,'noise')
   if([0,2,5,6,8,10,11,14].includes(i)){
     const bass=f*(i===10||i===14?2:1)
     note(t,bass,.245,.235,'sine');note(t,bass*2,.19,.18,'sawtooth',bass*2,.008,hot?950:540)
   }
   const riff=[12,19,24,19,15,24,19,22],idx=(i>>1)%8
   if(i%2===0&&(hot||i%4===2||b%2)){
     const pitch=hz(root+riff[idx]+(!minor&&idx===4?1:0)+12)
     note(t,pitch,.28,hot?.114:.081,'triangle')
     note(t+.325,pitch,.32,.028,'triangle')
   }
   if(hot&&[0,6,12].includes(i))note(t,f*3,.46,.104,'square',f*3,.022,900)
 }
 function pump(){
   const {phase,hot,round}=read(),now=ac.currentTime
   if(!phase||document.hidden){
     if(cue)bus.gain.setTargetAtTime(0,now,.022)
     cue='';return
   }
   if(phase!==cue){
     cue=phase;step=0;next=now+.015
     bus.gain.setTargetAtTime(1,now,.04)
   }
   const base=phase==='break'?.29:phase==='intro'?.54:phase==='finish'?.62:.76
   music.gain.setTargetAtTime(base*(now<duck?.5:1),now,.065)
   next=Math.max(now+.004,next)
   while(next<now+.18){
     play(next,step++,phase,hot,round)
     next+=15/(hot?154:phase==='fight'?138:116)
   }
 }
 function cheer(level){
   const now=ac.currentTime
   if(now-last<(level>=2?1.23:2.35)&&level<=peak+.32)return
   if(active){
     active.gain.gain.setTargetAtTime(.0001,now,.095)
     active.src.stop(now+.45)
   }
   peak=level;last=now;duck=now+(level>=2?1.28:.66)
   const src=ac.createBufferSource(),gain=ac.createGain()
   src.buffer=buffer||noise
   src.playbackRate.value=buffer?.92+Math.random()*.16:.85
   const len=buffer?Math.min(4.1,.7+level*1.22):1.6
   const volume=buffer?Math.min(.81,.09+level*.245):.08
   gain.gain.setValueAtTime(.0001,now)
   gain.gain.linearRampToValueAtTime(volume,now+.21)
   gain.gain.setTargetAtTime(.0001,now+len*.51,len*.105)
   src.connect(gain);gain.connect(stands);src.start(now);src.stop(now+len)
   active={src,gain};src.onended=()=>{if(active?.src===src)active=null}
 }
 return {cheer,start(){
   clearInterval(timer);cue='';last=-10;duck=0
   bus.gain.cancelScheduledValues(ac.currentTime)
   bus.gain.value=0
   if(active){active.src.stop();active=null}
   pump();timer=setInterval(pump,50)
 },stop(result=false){
   clearInterval(timer);cue=''
   const now=ac.currentTime
   music.gain.setTargetAtTime(0,now,.12)
   bus.gain.setTargetAtTime(0,now+(result?1.1:0),.08)
 }}
}
