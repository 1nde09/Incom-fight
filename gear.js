// Local garment patterns. The same artwork is used on the jersey mesh and in the cel pass.
export const palettes=[
 ['#490819','#b30722','#ff1737','#ff8565','#fff2cc'],
 ['#061d54','#0059c2','#009dff','#4ce7ff','#efffff']
]
export function linear(c,x,y,a,b,...colors){
 const g=c.createLinearGradient(x,y,a,b)
 colors.forEach((k,i)=>g.addColorStop(i/(colors.length-1),k))
 return g
}
export function path(c,d,fill,stroke,width=.4){
 const p=new Path2D(d)
 if(fill){c.fillStyle=fill;c.fill(p)}
 if(stroke){c.lineWidth=width;c.strokeStyle=stroke;c.stroke(p)}
 return p
}
// A wrap of the jersey, from hem at y=0 to collar at y=-49.
export function printKit(c,id){
 const [deep,dark,hue,lit,silver]=palettes[id]
 const blaze=linear(c,-10,0,14,-38,deep,dark,hue,lit)
 path(c,'M-25 -47L3 -46 18 -39 4 -39 18 -29 5 -34 -25 -36Z',deep)
 path(c,'M-26 -43L-4 -44 18 -29 5 -34 23 -21 10 -26 18 -19 -12 -33Z',blaze)
 path(c,'M-20 -44L-3 -43 9 -35 -4 -40Z M-7 -37L8 -29 4 -32Z',lit)
 path(c,id?'M-26 -41L-6 -32 -13 -33 5 -21 -2 -22 11 -11 -18 -26 -6 -14 -20 -18Z':
   'M-26 -41L-6 -32 -12 -33 2 -20 -8 -25 -1 -12 -20 -28 -12 -15 -23 -19Z',blaze)
 path(c,'M-19 -37L-3 -26 -12 -31Z M-13 -29L-5 -22 -12 -26Z M-9 -31L5 -23 2 -26Z',silver)
 path(c,'M-21 -26L-10 -18 -13 -19 -3 -9 -8 -10 0 -4 -20 -10Z',blaze)
 path(c,'M-18 -15L-8 -7 -15 -10Z M8 -16L23 -12 13 -9 15 -12Z',hue)
 for(let i=0;i<44;i++){
   const x=Math.sin(i*37)*15,y=-26+Math.cos(i*71)*15
   path(c,'M'+x+' '+y+'l1.7 1.1 -1.9 -.7Z',i%4?hue+'93':'#ffffff74')
 }
 // Cut seams and folds under the rib cage.
 path(c,'M-12 -5Q-6 -19 -12 -32M10 -33Q7 -18 14 -5',null,'#05091b',.54)
 path(c,'M-11.4 -5Q-5 -19 -11.4 -32M10.5 -33Q7.5 -18 14.5 -5',null,'#c0dbff52',.22)
 path(c,'M-18 -17Q-4 -11 9 -13L-8 -11 3 -8 -15 -9Z M18 -19L2 -14 10 -14 2 -11 19 -13Z','#03051299')
 path(c,'M-16 -8Q-8 -6 4 -7L-10 -5Z M10 -17L17 -21 15 -18Z','#afc8ff4f')
}
export function crest(c,x,y,k,id){
 c.save();c.translate(x,y);c.scale(k,k)
 path(c,'M-4 -4L0 -5 4 -4 4 1 0 5 -4 1Z','#071126','#ffe2a2',.38)
 path(c,'M-3 -2L2 -3 0 -1 -2 0 0 1 3 -1 0 3 -3 1Z',palettes[id][3])
 c.restore()
}

// Both renderers sample the same, already preloaded game atlas.
export const cover=typeof Image==='undefined'?null:new Image()
if(cover)cover.src='cover.webp'

export const young=typeof Image==='undefined'?null:new Image()
if(young){young.fetchPriority='low';young.src='junyoung.webp'}

export const team=typeof Image==='undefined'?null:new Image()
if(team)team.src='team.webp'

export const front=typeof Image==='undefined'?null:new Image()
if(front)front.src='pair.webp'
export const duo=typeof Image==='undefined'?null:new Image()
if(duo)duo.src='duo.webp'

export const minseung=typeof Image==='undefined'?null:new Image()
if(minseung)minseung.src='minseung.webp'
export const jiwon=typeof Image==='undefined'?null:new Image()
if(jiwon)jiwon.src='jiwon.webp'
export const jin=typeof Image==='undefined'?null:new Image()
if(jin)jin.src='jin.webp'
export const siheon=typeof Image==='undefined'?null:new Image()
if(siheon)siheon.src='siheon.webp'

export const sponsor=typeof Image==='undefined'?null:new Image()
if(sponsor)sponsor.src='incom.webp'
