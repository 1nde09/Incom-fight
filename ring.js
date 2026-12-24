import {kits,textile,longSock} from './wardrobe.js'
import {path,linear,cover,young,team,front,siheon,jin,jiwon,minseung,duo,sponsor} from './gear.js'
import {paint,stands} from './ink.js'
import * as T from './three.js'
const v=(...a)=>new T.Vector3(...a), pi=Math.PI, {sin,cos}=Math
const scene=new T.Scene(),cam=new T.PerspectiveCamera(34,1,.05,55)
let camHeight=1.46,aimY=1,arc=0,quality=1,slow=0,fast=0,renderer, flashes=[], models=[], light, zoom=4.6,mid=0
const sphere=new T.SphereGeometry(1,16,12),cyl=new T.CylinderGeometry(1,1,1,20),mats={}
function add(parent,obj,x=0,y=0,z=0){parent.add(obj);obj.position.set(x,y,z);return obj}
function mesh(p,g,c,x,y,z){
 let material=c.isMaterial||Array.isArray(c)?c:mats[c]??=new T.MeshPhongMaterial({color:c,shininess:32,specular:0x191b21})
 let o=add(p,new T.Mesh(g,material),x,y,z);o.castShadow=p!==scene;o.receiveShadow=Array.isArray(material)||!!material.isMeshPhongMaterial;return o
}
function oval(p,c,x,y,z,w,h,d,g=sphere){let o=mesh(p,g,c,x,y,z);o.scale.set(w,h,d);return o}
function texture(w,h,draw){let cn=document.createElement('canvas');cn.width=w;cn.height=h;draw(cn.getContext('2d'));let t=new T.CanvasTexture(cn);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t}
function flat(map){return new T.MeshBasicMaterial({map,transparent:true,depthWrite:false,side:T.DoubleSide})}
function ring(){
 scene.background=new T.Color(0x060919);scene.fog=new T.FogExp2(0x101931,.065)
 add(scene,new T.HemisphereLight(0xe3efff,0xaebad9,1.68))
 light=add(scene,new T.DirectionalLight(0xffede0,2.35),2,6,3)
 light.castShadow=true;Object.assign(light.shadow.camera,{left:-5,right:5,top:3,bottom:-3});light.shadow.mapSize.set(1024,1024);light.shadow.bias=-.00032;light.shadow.normalBias=.009;light.shadow.radius=2
 add(scene,new T.DirectionalLight(0x69cfff,4.45),1,2,-4)
 add(scene,new T.PointLight(0xff2142,16,6),-2,2,-1)
 add(scene,new T.PointLight(0x008aff,18,6),2,2,-1)
 let floor=texture(1536,1536,c=>{
 const pool=c.createRadialGradient(768,670,100,768,768,810)
 pool.addColorStop(0,'#8996ad');pool.addColorStop(.55,'#667790');pool.addColorStop(1,'#202b44')
 c.fillStyle=pool;c.fillRect(0,0,1536,1536)
 for(let i=0;i<80000;i++){c.fillStyle='rgba(3,9,24,.14)';c.fillRect(Math.random()*1536,Math.random()*1536,2,2)}
 c.translate(768,768);c.strokeStyle='#202636';c.lineWidth=14
 for(let r of [340,370,687]){c.beginPath();for(let i=0;i<=8;i++)c.lineTo(r*cos((i+.5)*pi/4),r*sin((i+.5)*pi/4));c.stroke()}
 c.lineWidth=3;c.strokeStyle='#afbdd0'
 for(let i=0;i<96;i++){
   c.rotate(pi/48);c.beginPath();c.moveTo(0,286);c.lineTo(0,i%4?293:303);c.stroke()
 }
 c.transform(1,0,-.19,1,0,0);c.textAlign='center';c.font='900 128px Arial';c.fillStyle='#151f30';c.fillText('INCOM',0,-8);c.fillText('MMA',0,113)
 })
 let mat=mesh(scene,new T.CircleGeometry(4.13,8,pi/8),new T.MeshStandardMaterial({map:floor}));mat.rotation.x=-pi/2;mat.receiveShadow=true
 let net=flat(texture(512,320,c=>{c.strokeStyle='#020617';c.lineWidth=2;for(let i=-320;i<840;i+=22){c.moveTo(i,0);c.lineTo(i+320,320);c.moveTo(i,0);c.lineTo(i-320,320)}c.stroke()}))
 net.opacity=.33
 // A continuous panorama beyond the physical cage. Keep the seam behind camera.
 const panorama=new T.Texture(stands)
 panorama.colorSpace=T.SRGBColorSpace
 panorama.wrapS=T.MirroredRepeatWrapping
 panorama.repeat.x=4;panorama.offset.x=-1.5
 if(stands.naturalWidth)panorama.needsUpdate=true
 else stands.addEventListener('load',()=>panorama.needsUpdate=true,{once:true})
 const bowl=new T.CylinderGeometry(9,9,5.8,96,1,true)
 bowl.scale(-1,1,1)
 mesh(scene,bowl,new T.MeshBasicMaterial({map:panorama,color:0xdbe6ff,fog:false,side:T.DoubleSide}),0,.12,0)
 const flare=texture(64,64,c=>{
   const g=c.createRadialGradient(32,32,0,32,32,32)
   g.addColorStop(0,'white');g.addColorStop(.1,'#e9fbff');g.addColorStop(.25,'#86bfff77');g.addColorStop(1,'#498aff00')
   c.fillStyle=g;c.fillRect(0,0,64,64)
 })
 for(let i=0;i<16;i++){
   const a=(i*.618%1-.5)*2.25
   const o=add(scene,new T.Sprite(new T.SpriteMaterial({map:flare,depthWrite:false,blending:T.AdditiveBlending})),8.8*sin(a),.07+1.48*(i*.313%1),-8.8*cos(a))
   o.scale.setScalar(.43);flashes.push(o)
 }
 const sign=new T.Texture(sponsor)
 sign.colorSpace=T.SRGBColorSpace;sign.anisotropy=4
 if(sponsor.naturalWidth)sign.needsUpdate=true
 else sponsor.addEventListener('load',()=>sign.needsUpdate=true,{once:true})
 const ad=new T.MeshBasicMaterial({map:sign,fog:false,color:0xdde4f2})
 for(let j=-2;j<=2;j++){
 let wall=add(scene,new T.Group());wall.rotation.y=j*pi/4
 mesh(wall,new T.PlaneGeometry(3.16,2.08),net,0,1.04,-3.8)
 if(j!==0){
 const width=1.78,ht=width/3,level=1.16,offset=.19*Math.sign(j)
 mesh(wall,new T.BoxGeometry(width+.075,ht+.075,.054),0x0a1022,offset,level,-3.73)
 mesh(wall,new T.PlaneGeometry(width,ht),ad,offset,level,-3.697)
 }
 let color=j<0?0x009aff:0xf11636
 for(let y of [.08,2.08])oval(wall,0x111625,0,y,-3.8,.065,3.2,.065,cyl).rotation.z=pi/2
 for(let s of [-1,1]){
 let x=s*1.574;oval(wall,0x101527,x,1.08,-3.8,.108,2.24,.108,cyl)
 for(let y of [.23,1.92])oval(wall,new T.MeshBasicMaterial({color:s<0?0xe81836:0x009aff}),x,y,-3.8,.111,.065,.111,cyl)
 }
 for(const y of [.155,2.014]){
   mesh(wall,new T.BoxGeometry(3.14,.014,.016),new T.MeshBasicMaterial({color:j>0?0x56bfff:j<0?0xff3954:0xc6dfff}),0,y,-3.756)
 }
 wall.traverse(o=>o.castShadow=false)
 }
}
// Cross sections of the jersey, shorts, and face in local height coordinates.
function loft(p,c,rows){
 let pts=[],idx=[],n=28
 rows.forEach(([y,w,d,x=0],i)=>{for(let k=0;k<n;k++){
 let a=k*pi*2/n;pts.push(x+w*cos(a),y,d*sin(a))
 let b=i*n+k,l=i*n+(k+1)%n;if(i)idx.push(b-n,b,l,l,l-n,b-n)
 }})
 let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pts,3));g.setIndex(idx);g.computeVertexNormals();return mesh(p,g,c)
}
const black=0x111522,skin=0xd58d69
// Bat's long axis is local +Y. The same grip transform drives the cel projection.
function makeBat(root){
 const bat=add(root,new T.Group())
 const metal=new T.MeshPhongMaterial({color:0xffb63e,specular:0xffffff,shininess:62})
 const profile=[[-.18,.001],[-.177,.041],[-.146,.041],[-.134,.024],[.24,.025],[.54,.055],[.86,.063],[.91,.056],[.928,.036],[.93,.001]]
 mesh(bat,new T.LatheGeometry(profile.map(([h,r])=>new T.Vector2(r,h)),24),metal)
 for(let [h,l,r,c] of [[.038,.32,.028,black],[.217,.03,.031,0xff3042],[.59,.12,.06,black],[.68,.025,.061,0xff2727],[.84,.023,.065,0xfff4c2]]){
   oval(bat,c,0,h,0,r,l,r,cyl)
 }
 bat.visible=false
 return bat
}
// Face registration. Rows run chin to brow. Each row pairs depth samples
// across half the face with landmarks on the two illustrated fighters.
const facialRows=[
 [-.124,.037,[.068,.067,.064,.059,.054,.047,.043],[[332,432],[328,433],[322,433],[314,430],[307,428],[301,425],[286,416]],[[1346,422],[1351,425],[1355,429],[1361,433],[1372,436],[1381,435],[1402,432]]],
 [-.109,.061,[.094,.093,.085,.075,.056,.033,.006],[[343,410],[339,413],[332,416],[320,417],[296,410],[273,395],[250,379]],[[1341,405],[1347,411],[1353,414],[1365,417],[1394,413],[1434,407],[1485,384]]],
 [-.085,.083,[.097,.096,.089,.08,.06,.024,-.012],[[354,394],[348,392],[346,384],[333,384],[305,385],[264,374],[217,352]],[[1339,387],[1345,386],[1348,384],[1363,389],[1395,390],[1456,385],[1517,358]]],
 [-.068,.092,[.11,.106,.096,.084,.06,.026,-.013],[[368,378],[358,374],[346,370],[323,365],[296,356],[260,350],[215,336]],[[1327,368],[1337,364],[1351,359],[1373,355],[1400,350],[1460,349],[1521,335]]],
 [-.054,.098,[.105,.105,.10,.084,.065,.026,-.017],[[372,356],[361,357],[350,351],[326,347],[299,340],[264,335],[215,325]],[[1327,351],[1338,345],[1352,343],[1375,337],[1402,331],[1464,327],[1520,319]]],
 [-.037,.102,[.132,.119,.103,.09,.073,.028,-.018],[[377,342],[367,338],[354,334],[330,324],[299,320],[260,311],[217,305]],[[1329,332],[1340,329],[1351,326],[1374,318],[1407,308],[1457,310],[1512,303]]],
 [-.025,.104,[.143,.123,.11,.10,.079,.030,-.018],[[388,329],[372,324],[355,318],[334,310],[304,303],[265,297],[215,286]],[[1319,317],[1337,312],[1354,311],[1373,304],[1406,298],[1453,294],[1504,288]]],
 [-.012,.105,[.128,.11,.10,.095,.08,.033,-.019],[[386,312],[372,306],[354,289],[338,284],[310,274],[269,273],[212,265]],[[1328,296],[1344,290],[1354,280],[1372,270],[1408,264],[1456,269],[1509,270]]],
 [.006,.104,[.112,.105,.105,.094,.074,.033,-.02],[[383,295],[368,284],[352,270],[339,263],[309,249],[262,249],[210,247]],[[1332,281],[1345,275],[1356,263],[1369,256],[1391,244],[1454,244],[1504,251]]],
 [.019,.102,[.111,.105,.103,.096,.075,.036,-.018],[[384,275],[365,264],[349,251],[337,245],[303,233],[262,235],[204,233]],[[1329,260],[1341,254],[1357,246],[1372,240],[1399,227],[1443,228],[1492,231]]],
 [.034,.103,[.119,.117,.115,.103,.079,.034,-.021],[[383,261],[369,249],[352,232],[335,224],[302,218],[260,220],[211,222]],[[1324,245],[1340,231],[1356,224],[1372,217],[1397,209],[1439,215],[1480,216]]],
 [.061,.107,[.112,.112,.11,.10,.077,.03,-.023],[[393,226],[376,219],[362,210],[340,200],[300,198],[267,203],[216,206]],[[1322,202],[1341,200],[1352,195],[1374,182],[1395,182],[1445,180],[1483,185]]],
 [.104,.095,[.087,.088,.085,.078,.068,.028,-.022],[[393,187],[376,178],[362,170],[340,160],[300,156],[265,155],[219,153]],[[1323,163],[1340,159],[1352,147],[1373,141],[1397,139],[1442,135],[1480,144]]]
]
let atlasMap
function faceMesh(head,id){
 const points=[],uv=[],idx=[],rows=facialRows
 if(!atlasMap&&cover){
   atlasMap=new T.Texture(cover);atlasMap.colorSpace=T.SRGBColorSpace;atlasMap.anisotropy=4
   if(cover.naturalWidth)atlasMap.needsUpdate=true
   else cover.addEventListener('load',()=>atlasMap.needsUpdate=true,{once:true})
 }
 const faceMat=new T.MeshPhongMaterial({map:atlasMap||null,color:0xfff8f8,specular:0x120c10,shininess:16})
 // Draw the rear skull and jaw from the same rings as the face so the
 // chin and the top of the neck meet even when the head turns.
 const grid=rows.map(([y,r,xs,...skins],i)=>{
   const pixels=skins[id]
   const samples=xs.map((x,n)=>{
     const z=[0,.15,.306,.465,.687,.91,1][n]*r
     const [u,v]=pixels[n]
     const px=x+(id&&y<-.04?.005:0)-(i===6&&n===0?.008:0)
     return [px,y,z,u,v]
   })
   const [x,_,z,u,v]=samples.at(-1)
   const len=[.04,.066,.075,.083,.086,.094,.102,.106,.113,.115,.118,.119,.09][i]
   for(let j=1;j<=6;j++){
     const a=j*pi/12
     samples.push([x-len*sin(a),y,z*cos(a),u+(id?-1:1)*j*4,v])
   }
   return samples
 })
 const row0=grid[0]
 grid.unshift(row0.map(([x,y,z,u,v])=>[.038+.76*(x-.04),-.127,z*.62,u,v]))
 const through=(arr,f)=>{
   const i=Math.floor(f),t=f-i,at=j=>arr[Math.max(0,Math.min(arr.length-1,i+j))]
   return at(0).map((b,k)=>{
     const a=at(-1)[k],c=at(1)[k],d=at(2)[k]
     return b+t*.5*(c-a+t*(2*a-5*b+4*c-d+t*(3*(b-c)+d-a)))
   })
 }
 const dense=grid.map(r=>Array.from({length:25},(_,j)=>through(r,j*.5)))
 const columns=dense[0].map((_,j)=>dense.map(r=>r[j]))
 const normals=[]
 for(let i=0;i<=(grid.length-1)*3;i++)for(let j=-24;j<=24;j++){
   const [x,y,z,u,w]=through(columns[Math.abs(j)],i/3),side=Math.sign(j)
   points.push(x,y,side*z);uv.push(u/1672,1-w/941)
   const k=points.length/3-1
   if(i&&j>-24)idx.push(k-50,k-1,k,k,k-49,k-50)
   normals.push(v(x+.015,Math.min(0,y+.032)*.76,z*side*1.23).normalize())
 }
 const face=new T.BufferGeometry()
 face.setAttribute('position',new T.Float32BufferAttribute(points,3))
 face.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 face.setIndex(idx);face.computeVertexNormals()
 const ns=face.getAttribute('normal')
 normals.forEach((n,i)=>{
   const q=v().fromBufferAttribute(ns,i).lerp(n,.52).normalize()
   ns.setXYZ(i,q.x,q.y,q.z)
 })
 mesh(head,face,faceMat)
 // Eyelids follow the mapped sockets, with a darker line on the closed lash.
 const lids=add(head,new T.Group())
 for(const side of [-1,1]){
   const lid=oval(lids,0xc48667,.102,.006,side*.044,.008,.015,.029)
   lid.rotation.y=-side*.32
   oval(lids,0x361d23,.109,.004,side*.045,.003,.002,.024).rotation.y=-side*.32
 }
 head.userData.lids=lids
 for(let s of [-1,1]){
   oval(head,skin,-.033,-.007,s*.105,.023,.036,.012).rotation.z=-.27
   oval(head,0x904333,-.029,-.005,s*.115,.013,.024,.005)
   oval(head,0xe59b79,-.027,-.014,s*.119,.008,.012,.003)
   if(id){
     const frame=new T.MeshPhongMaterial({color:0x30293a,specular:0xb0b7ca,shininess:26})
     // The illustrated lenses follow the facial surface. Only the temple
     // bars and narrow bridge stand proud of that surface.
     oval(head,frame,.014,.019,s*.096,.048,.002,.002).rotation.z=-.04
     oval(head,0xadbecd,.115,.001,s*.008,.002,.002,.009)
   }
 }
 return oval(head,0x400f17,.107,-.068,0,.006,.004,.025)
}
// Tapered curves with a common vertex buffer keep hair draw calls constant.
function haircut(head,id){
 const pts=[],colors=[],idx=[]
 function lock(a,b,d,width,depth,color){
   const curve=new T.QuadraticBezierCurve3(v(...a),v(...b),v(...d))
   const tint=new T.Color(color)
   let normal=v(0,0,1)
   for(let i=0;i<=8;i++){
     const t=i/8,p=curve.getPoint(t),tangent=curve.getTangent(t)
     normal.addScaledVector(tangent,-normal.dot(tangent)).normalize()
     const out=normal.clone().cross(tangent).normalize()
     const taper=(1-t**2.5)*(.84+.21*sin(t*pi))+.009
     for(let j=0;j<8;j++){
       const a=j*pi/4
       const q=p.clone().addScaledVector(normal,width*cos(a)*taper).addScaledVector(out,depth*sin(a)*taper)
       pts.push(q.x,q.y,q.z);colors.push(tint.r,tint.g,tint.b)
       let n=pts.length/3-1,k=n+(j===7?-7:1)
       if(i)idx.push(n-8,n,k,k,k-8,n-8)
     }
   }
 }
 const hairMat=new T.MeshPhongMaterial({color:0x090e1c,specular:0x141a2b,shininess:39})
 oval(head,hairMat,-.024,.086,0,.139,id?.084:.074,.117)
 oval(head,hairMat,-.082,.04,0,.077,.113,.112)
 const palette=[0x090e1a,0x12192b,0x222b45,0x0d1221,0x111627]
 for(let s of [-1,1]){
   oval(head,hairMat,-.017,.06,s*.088,.058,.053,.023).rotation.z=.41
   for(let j=0;j<15;j++){
     const f=j/14,z=s*(.003+.105*f),col=palette[(j+5+s)%5]
     const jitter=.008*sin(j*83+s)
     if(id){
       // Centre part, front fringe and the swept-back layer over the ears.
       lock([.035-.095*f,.145+jitter,z*.21],[.178-.19*f,.169+.013*sin(j*2),s*(.059+.126*f)],[.130-.215*f,.04+.028*sin(f*5)+jitter,s*(.025+.096*sin(f*2.25))],.016,.015,col)
       lock([.064-.082*f,.161+jitter,z*.24],[.018-.168*f,.148-.012*f,s*.157],[-.033-.124*f,.038-.073*f+jitter,s*(.125-.078*f)],.017,.022,col)
       lock([.075,.127,z*.1],[.16-.135*f,.166-.035*f,s*(.048+.15*f)],[.13-.138*f,.024+.021*sin(f*4)+jitter,s*(.023+.106*f)],.007,.009,palette[j%4])
     }else{
       const bend=.026*sin(j*17)
       lock([-.075,.129-.036*f,z*.76],[.048+bend,.208-.063*f+jitter,z*1.14],[.143-.068*f,.074+.018*sin(4*j),z-.035],.018,.026,col)
       lock([.046,.128-.035*f,z*.51],[-.089,.187-.04*f,z*1.18],[-.153+jitter,.073-.064*f,z*.92],.019,.022,col)
       lock([-.03,.151-.029*f,z*.7],[.059,.197-.028*f+jitter,z*1.26],[.137-.056*f,.116+.024*cos(j*7),z-.028],.008,.009,palette[(j+3)%5])
     }
   }
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(pts,3));g.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 g.setIndex(idx);g.computeVertexNormals()
 mesh(head,g,new T.MeshPhongMaterial({vertexColors:true,side:T.DoubleSide,shininess:37,specular:0x343951}))
}
// Cross sections go from the bottom hem to the shoulders. Each panel has
// its own UV seam, so the graphics stay attached as the torso twists.
function sportswear(parent,material,rows){
 // Extra sections let the abdomen bend into the waistband without a hard hinge.
 {
   const dense=[rows[0]]
   for(let i=1;i<rows.length;i++){
     const a=rows[i-1],b=rows[i],steps=Math.ceil((b[0]-a[0])/.014)
     for(let j=1;j<=steps;j++)dense.push([0,1,2,3].map(k=>T.MathUtils.lerp(a[k]||0,b[k]||0,j/steps)))
   }
   rows=dense
 }
 const vertices=[],uv=[],n=36
 for(let i=0;i<rows.length;i++){
   const [y,w,d,x=0]=rows[i],t=(y-rows[0][0])/(rows.at(-1)[0]-rows[0][0])
   for(let j=0;j<=n;j++){
     const a=j*TWO_PI/n
     const crease=.033*Math.exp(-((y-.139)**2)/.009)*sin(y*124+3*sin(a*2)+cos(a*3))
     const wrinkle=1+.014*sin(3*a+37*y)*(1-t)+crease
     vertices.push(x+w*cos(a)*wrinkle,y,d*sin(a)*wrinkle)
     uv.push(Math.abs(.5-j/n)*2,t)
   }
 }
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
 geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 {
   geo.userData.bind=geo.attributes.position.array.slice()
   geo.attributes.position.setUsage(T.DynamicDrawUsage)
 }
 return mesh(parent,geo,material)
}
const TWO_PI=pi*2
// Blend waist vertices in pelvis space and chest vertices in shoulder space.
// Work from the bind pose every frame, never from the last deformed mesh.
function fitJersey(mesh,body,hips){
 const geo=mesh.geometry,bind=geo.userData.bind,attr=geo.attributes.position
 const rotate=body.quaternion.clone().invert().multiply(hips.quaternion)
 const p=v(),waist=v()
 for(let i=0;i<attr.count;i++){
   p.fromArray(bind,3*i)
   if(p.y>.33)break
   const w=1-smooth((p.y-.018)/.312)
   waist.copy(p).multiply(mesh.scale).applyQuaternion(rotate).divide(mesh.scale)
   p.lerp(waist,w)
   attr.setXYZ(i,p.x,p.y,p.z)
 }
 attr.needsUpdate=true
}
// A continuous suit in root space. The jersey is the bind template. Each
// sleeve starts at a cut in its grid, and both trouser legs share an inseam.
// Duplicate the rim only for UV changes; copy positions and blend normals.
function tailoredSuit(m,power){
 const source=power?m.power:m.torso
 const template=source.geometry,bind=template.userData.bind
 const row=y=>{
   let i=0
   while(bind[111*i+1]<y)i++
   return i
 }
 const waist=row(.038),low=row(.322),high=low+10
 const g=new T.BufferGeometry(),indices=[],uv=Array.from(template.attributes.uv.array)
 const seams=[],branches=[]
 const vertex=(u,t)=>{uv.push(u,t);return uv.length/2-1}
 const group=(start,id)=>g.addGroup(start,indices.length-start,id)
 const count=template.attributes.position.count
 for(let k=waist*37;k<count;k+=37)seams.push([k,k+36])
 for(let k=waist*37;k<count-37;k++){
   const j=k%37
   if(j===36)continue
   if(!power&&k>=low*37&&k<high*37&&(j>=5&&j<13||j>=23&&j<31))continue
   indices.push(k,k+37,k+38,k+38,k+1,k)
 }
 group(0,0)
 const crotch=Array.from({length:17},(_,i)=>vertex((i+1)/18,1))
 function tube(s,arm){
   const start=indices.length,rim=[]
   if(arm){
     const mid=s===1?9:27
     for(let j=0;j<4;j++)rim.push(low*37+mid-j)
     for(let j=0;j<10;j++)rim.push((low+j)*37+mid-4)
     for(let j=0;j<8;j++)rim.push(high*37+mid-4+j)
     for(let j=0;j<10;j++)rim.push((high-j)*37+mid+4)
     for(let j=0;j<4;j++)rim.push(low*37+mid+4-j)
   }else{
     for(let j=0;j<=18;j++)rim.push(waist*37+(s>0?0:18)+j)
     rim.push(...(s>0?crotch:[...crotch].reverse()))
   }
   const base=uv.length/2
   const rows=arm?[[0,0],[.09,.092],[.21,.098],[.36,.095],[.5,.091],[.605,.084],[.61,.053]]:
      [[0,0],[.12,.113],[.24,.12],[.39,.119],[.56,.111],[.72,.106],[.845,.103],[.85,.061]]
   for(let i=0;i<rows.length;i++){
     for(let j=0;j<36;j++){
       const a=2*pi*j/36
       const k=vertex(.5+.5*(arm?sin(a):cos(a)),1-rows[i][0]/rows.at(-1)[0])
       if(!i){seams.push([rim[j],k]);continue}
       const next=j===35?k-35:k+1
       indices.push(k-36,next-36,k,k,next-36,next)
     }
   }
   group(start,arm?1:2)
   branches.push({base,rows,rim,arm,s})
 }
 for(const s of [-1,1]){
   if(!power)tube(s,true)
   tube(s,false)
 }
 const pos=new T.BufferAttribute(new Float32Array(uv.length/2*3),3).setUsage(T.DynamicDrawUsage)
 g.setAttribute('position',pos);g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(indices)
 const suit=mesh(m.root,g,[source.material,m.uniform.sleeves,m.uniform.shorts])
 suit.frustumCulled=false
 const point=v(),origin=v(),end=v(),radial=v(),normal=v(),anchor=v()
 // Smooth the edge of each armhole against its neighbouring fabric.
 const shoulderRim=branches.filter(b=>b.arm).flatMap(({rim,base})=>rim.map((k,n)=>
   [k,rim[(n+35)%36],rim[(n+1)%36],base+36+n,base+n]))
 const relaxed=new Float32Array(3*shoulderRim.length)
 function fit(){
   source.updateMatrix();m.body.updateMatrix()
   const matrix=new T.Matrix4().multiplyMatrices(m.body.matrix,source.matrix)
   const put=k=>pos.setXYZ(k,point.x,point.y,point.z)
   for(let k=waist*37;k<count;k++){
     point.fromBufferAttribute(template.attributes.position,k).applyMatrix4(matrix)
     put(k)
   }
   const hips=m.hips
   origin.fromBufferAttribute(pos,waist*37+18);end.fromBufferAttribute(pos,waist*37)
   crotch.forEach((k,i)=>{
     const t=(i+1)/18
     point.lerpVectors(origin,end,t)
     point.y-=.148*Math.pow(sin(pi*t),.58)
     put(k)
   })
   for(const {base,rows,rim,arm,s} of branches){
     const limb=m.limbs[s===1?1:0],j=limb.joints
     origin.copy(arm?j.shoulder:j.hip);end.copy(arm?j.elbow:j.knee)
     const scale=arm?limb.sleeve.scale.x:limb.trim.scale.x
     const axis=arm?v(0,0,s):v(0,-1,0)
     const turn=new T.Quaternion().setFromUnitVectors(axis,end.clone().sub(origin).normalize())
     if(!arm)turn.multiply(new T.Quaternion().setFromAxisAngle(up,hips.rotation.y*.57))
     for(let n=0;n<36;n++){
       const a=2*pi*n/36
       if(arm)radial.set(s*sin(a),-cos(a),0)
       else radial.set(s*cos(a),0,s*sin(a))
       radial.applyQuaternion(turn)
       anchor.fromBufferAttribute(pos,rim[n])
       for(let i=0;i<rows.length;i++){
         const [t,r]=rows[i]
         point.lerpVectors(origin,end,t).addScaledVector(radial,r*scale)
         if(i<4)point.lerp(anchor,[1,.64,.23,.04][i])
         put(base+i*36+n)
       }
     }
   }
   shoulderRim.forEach(([k,a,b,c],n)=>{
     point.fromBufferAttribute(pos,k).multiplyScalar(.47)
     for(const i of [a,b,c])point.addScaledVector(normal.fromBufferAttribute(pos,i),i===c?.23:.15)
     point.toArray(relaxed,n*3)
   })
   shoulderRim.forEach(([k,a,b,c,seam],n)=>{
     point.fromArray(relaxed,n*3);put(k);put(seam)
   })
   pos.needsUpdate=true
   g.computeVertexNormals()
   const normals=g.attributes.normal
   for(const [i,j] of seams){
     normal.fromBufferAttribute(normals,i).add(point.fromBufferAttribute(normals,j)).normalize()
     normals.setXYZ(i,normal.x,normal.y,normal.z);normals.setXYZ(j,normal.x,normal.y,normal.z)
   }
 }
 return {suit,fit}
}
function dressSkeleton(m,seo){
 const key=seo?'powerSuit':'regularSuit'
 const active=m[key]??=tailoredSuit(m,seo)
 if(m.powerSuit)m.powerSuit.suit.visible=!!seo
 if(m.regularSuit)m.regularSuit.suit.visible=!seo
 m.torso.visible=m.power.visible=m.hips.visible=false
 active.fit()
}
function fabric(){
 return new T.MeshPhongMaterial({shininess:11,specular:0x15171c})
}
// Reuse three maps per model across selections. Only change the pixels on kit swaps.
function dress(m,f){
 const n=f.char
 if(m.dressed===n&&m.facing===f.dir)return
 const [,base,lower,trim]=kits[n],w=m.uniform
 if(m.dressed!==n){
   w.edge.color.set(trim)
   w.collar.color.set(n===0||n===9?'#14223a':trim)
   w.sock.color.set(longSock[n]?(n===9?'#f0f5ff':n===4?base:'#17233b'):lower)
   w.knee.color.set(n===0?base:lower)
   w.hood.visible=n===10
   w.sash.visible=n===5||n===8
   w.sash.rotation.z=n===5?.21:-.14
   w.sash.scale.x=n===5?1.08:1;w.sash.scale.z=n===5?1.18:1.05
   w.band.visible=n===9||n===4||n===7
   w.band.material.color.set(n===9?'#ffbd18':trim)
   for(const l of m.limbs){
     l.foot.userData.outsole.color.set(n===9?0xffbe21:trim)
     l.knee.material[1]=n===0||n===7||n===8||n===10?w.knee:mats[skin]
     l.sleeve.material=n===0?w.collar:w.edge
     l.sleeve.visible=n!==2
   }
   ;[m.torso.material,m.uniform.shorts,w.sleeves].forEach((mat,i)=>{
     const image=textile(n,i)
     if(!mat.map){
       mat.map=new T.CanvasTexture(image)
       mat.map.colorSpace=T.SRGBColorSpace;mat.map.anisotropy=4;mat.needsUpdate=true
     }else{mat.map.image=image;mat.map.needsUpdate=true}
   })
   m.dressed=n
 }
 m.facing=f.dir
 for(const mat of [m.torso.material,m.uniform.shorts,w.sleeves]){
   mat.map.repeat.x=f.dir;mat.map.offset.x=f.dir<0?1:0
 }
}
function shoeAndGlove(root,s,id){
 const col=id?0x069aff:0xf1142e
 const glove=add(root,new T.Group()),foot=add(root,new T.Group())
 const pad=new T.MeshPhongMaterial({color:col,shininess:48,specular:0x55595e})
 const leather=new T.MeshPhongMaterial({color:0x0d1424,shininess:24,specular:0x313654})
 glove.scale.setScalar(id?1.12:1)
 oval(glove,leather,-.006,0,0,.093,.085,.084)
 oval(glove,pad,.012,.011,s*.04,.083,.082,.052)
 oval(glove,leather,.007,.012,s*.05,.077,.075,.046)
 oval(glove,leather,.014,-.051,-s*.049,.068,.047,.041).rotation.z=-.44
 oval(glove,pad,.035,-.056,-s*.064,.042,.032,.031)
 for(let j=0;j<4;j++){
   const y=.054-j*.035
   oval(glove,leather,.068,y,.001,.039,.024,.069)
   oval(glove,pad,.063,y,.041*s,.043,.02,.044)
   oval(glove,skin,.082,y,-s*.026,.026,.017,.037)
 }
 for(let j=-1;j<=1;j++)oval(glove,pad,.008+j*.014,.01,s*.097,.004,.028-Math.abs(j)*.008,.0025).rotation.z=-.48
 foot.scale.setScalar(id?1.07:1)
 loft(foot,leather,[[-.076,.13,.057,.044],[-.052,.142,.064,.043],[-.011,.136,.062,.045],[.012,.11,.064,.02],[.038,.085,.068],[.077,.072,.063,-.008],[.086,.063,.06,-.006]])
 loft(foot,black,[[-.09,.114,.05,.05],[-.08,.143,.063,.043],[-.055,.144,.066,.044]])
 foot.userData.outsole=new T.MeshPhongMaterial({color:col,shininess:20})
 loft(foot,foot.userData.outsole,[[-.08,.145,.064,.044],[-.064,.145,.067,.044]])
 for(let j=0;j<4;j++){
   oval(foot,0xe7f4ff,.065+.017*j,.064-.014*j,0,.005,.005,.051).rotation.x=.08*s
 }
 for(let d of [-1,1]){
   oval(foot,foot.userData.outsole,.029,-.01,d*.064,.069,.01,.004).rotation.z=-.35
   oval(foot,0xeeeeff,-.008,.015,d*.063,.038,.005,.004).rotation.z=-.76
 }
 return {glove,foot}
}
// A rounded, tapered limb profile rather than an ellipsoid at each joint.
function muscle(parent,mat,r,profile){
 const rings=profile.map(([y,k])=>[y,r*k,r*k])
 return loft(parent,mat,rings)
}
// Sweep one continuous surface over each articulated joint. The outside
// of the bend follows the bone while the inside contracts into a crease.
const elbowRows=[[-.86,.001],[-.81,.027],[-.78,.041],[-.75,.048],[-.72,.053],[-.69,.058],[-.65,.063],[-.52,.072],[-.39,.081],[-.25,.077],[-.16,.069],[-.083,.063],[0,.061],[.083,.062],[.17,.069],[.27,.072],[.38,.067],[.53,.058],[.65,.052],[.79,.045],[.91,.041],[1,.02]]
const kneeRows=[[-.42,.052],[-.32,.079],[-.22,.086],[-.16,.088],[-.10,.089],[-.05,.091],[0,.092],[.05,.091],[.10,.087],[.16,.081],[.22,.076],[.25,.073],[.31,.072],[.38,.068],[.48,.06],[.62,.05],[.77,.044],[.93,.04],[1,.035]]
const radialSteps=24
const sectionCircle=Array.from({length:radialSteps},(_,i)=>[cos(2*pi*i/radialSteps),sin(2*pi*i/radialSteps)])
function jointMesh(root,mat,profile){
 const g=new T.BufferGeometry(),n=radialSteps
 const data=new Float32Array(n*profile.length*3),index=[]
 for(let i=n;i<n*profile.length;i++){
   let j=i%n===n-1?i-n+1:i+1
   index.push(i-n,i,j,j,j-n,i-n)
 }
 g.setAttribute('position',new T.BufferAttribute(data,3).setUsage(T.DynamicDrawUsage))
 g.setIndex(index)
 const o=mesh(root,g,mat)
 o.frustumCulled=false
 return o
}
// A continuous deltoid and biceps profile instead of two overlapping round caps.
const strongArm=[[-1.38,.001],[-1.34,.033],[-1.25,.057],[-1.12,.07],[-.96,.075],[-.83,.076],[-.65,.075],[-.52,.081],[-.39,.085],[-.25,.078],[-.16,.069],[-.083,.062],[0,.058],[.083,.059],[.17,.063],[.27,.064],[.38,.061],[.53,.053],[.65,.044],[.79,.038],[.91,.033],[1,.028]]
function bendSurface(o,profile,a,b,d,w){
 if(useInk)return
 const along=b.clone().sub(a).normalize(),out=d.clone().sub(b).normalize()
 const side=along.clone().cross(out)
 if(side.lengthSq()<1e-8)side.crossVectors(along,Math.abs(along.z)<.9?v(0,0,1):up)
 side.normalize()
 const bend=1-T.MathUtils.clamp(along.dot(out),-1,1), normal=v(),tangent=v(),center=v()
 const half=profile===kneeRows?.175:.228
 const sweep=Math.acos(1-bend)
 const origin=a.clone().lerp(b,1-half),target=b.clone().lerp(d,half)
 const g=o.geometry,p=g.attributes.position
 let k=0
 for(const [s,r] of profile){
   // The outer skin follows a rounded bend; the inside folds towards the crease.
   const t=T.MathUtils.clamp((s+half)/(2*half),0,1)
   if(t>0&&t<1){
     center.copy(origin).multiplyScalar((1-t)**2).addScaledVector(b,2*t*(1-t)).addScaledVector(target,t*t)
   }else center.lerpVectors(b,s<0?a:d,Math.abs(s))
   tangent.copy(along).applyAxisAngle(side,sweep*t)
   normal.crossVectors(side,tangent)
   const compression=1-Math.min(.78,bend*.45)*Math.exp(-s*s/(half*half*1.35))
   for(let j=0;j<radialSteps;j++){
     const x=sectionCircle[j][0]*r*w,sine=sectionCircle[j][1]
     const y=sine*r*w*(sine>0?compression:1+.08*bend*Math.sin(t*pi))
     p.setXYZ(k++,center.x+x*side.x+y*normal.x,center.y+x*side.y+y*normal.y,center.z+x*side.z+y*normal.z)
   }
 }
 p.needsUpdate=true;g.computeVertexNormals()
}
// Rings follow the portrait from the chin to the crown. Duplicating the near
// cheek keeps the eyes and fringe aligned when the fighter changes sides.
let youngMap,teamMap,duoMap
if(duo){
 duoMap=new T.Texture(duo);duoMap.colorSpace=T.SRGBColorSpace;duoMap.anisotropy=4
 if(duo.naturalWidth)duoMap.needsUpdate=true
 else duo.addEventListener('load',()=>duoMap.needsUpdate=true,{once:true})
}
if(team){
 teamMap=new T.Texture(team);teamMap.colorSpace=T.SRGBColorSpace;teamMap.anisotropy=4
 if(team.naturalWidth)teamMap.needsUpdate=true
 else team.addEventListener('load',()=>teamMap.needsUpdate=true,{once:true})
}
// Measured left edge, right edge and scanline in each 724px portrait.
const profiles=[[[313,415,23],[284,448,34],[250,473,46],[233,494,57],[219,509,69],[209,520,80],[202,533,92],[188,542,103],[175,550,115],[170,560,126],[164,568,138],[157,572,149],[150,579,160],[147,585,172],[144,589,183],[139,593,195],[135,595,206],[132,596,218],[131,596,229],[130,597,241],[129,598,252],[129,597,263],[129,595,275],[131,594,286],[132,594,298],[134,592,309],[136,591,321],[137,590,332],[138,589,344],[140,588,355],[143,587,366],[111,610,378],[107,615,389],[107,616,401],[108,616,412],[110,616,424],[112,614,435],[116,609,447],[121,605,458],[127,600,470],[132,594,481],[138,588,492],[143,582,504],[141,582,515],[147,578,527],[176,551,538],[178,548,550],[181,545,561],[184,542,573],[188,538,584],[193,533,596],[198,528,607],[204,522,618],[211,515,630],[218,507,641],[227,497,653],[237,487,664],[250,472,676],[265,457,687],[285,435,699],[313,409,710]],[[312,451,41],[290,486,47],[271,498,54],[259,504,60],[252,511,67],[228,527,73],[202,536,80],[189,543,87],[180,562,93],[174,571,100],[168,575,106],[162,584,113],[177,594,119],[166,602,126],[153,611,132],[142,624,139],[132,620,145],[124,624,152],[117,631,158],[134,635,165],[131,641,171],[129,646,178],[122,648,184],[122,656,191],[124,662,198],[121,665,204],[115,653,211],[106,656,217],[95,660,224],[112,662,230],[113,664,237],[111,665,243],[107,668,250],[105,669,256],[103,670,263],[102,674,269],[101,676,276],[100,664,282],[99,667,289],[99,668,295],[114,670,302],[113,667,309],[113,667,315],[118,663,322],[113,660,328],[123,661,335],[127,655,341],[131,650,348],[132,645,354],[135,642,361],[141,641,367],[144,637,374],[145,637,380],[149,633,387],[152,631,393],[153,632,400],[152,633,406],[151,633,413],[152,633,420],[153,633,426],[153,631,433],[156,629,439],[158,628,446],[160,626,452],[162,625,459],[163,624,465],[164,625,472],[165,625,478],[167,624,485],[167,625,491],[166,628,498],[166,628,504],[167,627,511],[171,624,517],[180,615,524],[192,605,531],[193,603,537],[195,602,544],[196,600,550],[198,598,557],[200,597,563],[202,594,570],[204,592,576],[207,589,583],[209,586,589],[212,583,596],[215,580,602],[220,575,609],[224,571,615],[228,567,622],[232,562,629],[238,557,635],[242,552,642],[248,546,648],[254,540,655],[261,533,661],[269,525,668],[277,517,674],[286,508,681],[296,498,687],[308,486,694],[321,473,700],[336,458,707],[361,433,713]],[[355,411,54],[284,432,60],[247,452,67],[232,467,73],[225,475,80],[212,485,87],[204,491,93],[196,504,100],[187,514,106],[183,521,113],[177,528,119],[171,535,126],[164,542,132],[158,547,139],[151,553,145],[145,560,152],[140,563,158],[135,568,165],[131,573,171],[124,575,178],[119,580,184],[116,584,191],[109,588,198],[106,592,204],[102,595,211],[99,598,217],[95,601,224],[95,603,230],[92,606,237],[91,608,243],[90,610,250],[88,611,256],[87,614,263],[86,615,269],[84,615,276],[82,615,282],[82,615,289],[84,616,295],[84,617,302],[83,617,309],[83,618,315],[84,615,322],[85,613,328],[86,612,335],[87,609,341],[87,608,348],[91,607,354],[94,605,361],[95,602,367],[100,600,374],[105,597,380],[109,595,387],[111,591,393],[114,588,400],[114,588,406],[114,588,413],[114,589,420],[115,588,426],[116,587,433],[118,584,439],[121,583,446],[123,580,452],[126,579,459],[127,578,465],[128,577,472],[129,576,478],[130,577,485],[129,577,491],[131,575,498],[135,571,504],[143,558,511],[158,552,517],[159,550,524],[161,549,531],[162,547,537],[164,544,544],[166,543,550],[168,540,557],[170,539,563],[172,536,570],[175,534,576],[178,531,583],[181,527,589],[184,524,596],[188,521,602],[192,517,609],[196,513,615],[201,509,622],[206,504,629],[211,498,635],[216,493,642],[222,486,648],[229,480,655],[236,473,661],[243,465,668],[251,456,674],[260,446,681],[271,437,687],[282,425,694],[297,410,700],[317,389,707]],[[408,464,21],[279,501,37],[259,527,54],[235,552,70],[214,573,86],[190,589,102],[171,603,119],[158,614,135],[145,627,151],[133,633,168],[122,646,184],[118,650,200],[119,654,217],[117,658,233],[114,656,249],[115,657,266],[116,657,282],[117,658,298],[118,658,314],[122,656,331],[127,654,347],[134,652,363],[145,644,380],[155,636,396],[164,630,412],[169,623,428],[173,616,445],[175,613,461],[179,610,477],[182,597,494],[205,578,510],[210,574,526],[215,569,543],[222,563,559],[230,554,575],[241,543,592],[254,531,608],[270,514,624],[289,494,640],[314,467,657],[350,429,673]],[[306,397,20],[275,452,36],[241,486,53],[215,511,69],[192,532,86],[175,549,102],[157,564,118],[143,578,135],[138,587,151],[128,598,168],[126,602,184],[119,606,200],[112,613,217],[112,613,233],[112,612,250],[114,611,266],[118,609,282],[123,604,299],[127,599,315],[134,593,332],[119,599,348],[115,609,364],[113,612,381],[116,610,397],[120,605,414],[124,599,430],[132,592,446],[145,579,463],[162,563,479],[196,543,496],[199,540,512],[204,536,528],[209,531,545],[216,524,561],[225,515,578],[235,505,594],[247,493,610],[265,477,627],[284,459,643],[309,436,660],[342,405,676]],[[266,460,26],[229,481,42],[207,508,58],[185,530,75],[164,548,91],[146,568,107],[127,584,124],[119,589,140],[105,601,156],[92,604,172],[96,605,188],[89,611,205],[84,615,221],[83,617,237],[82,618,254],[81,617,270],[81,616,286],[83,612,302],[92,606,318],[99,598,335],[111,591,351],[120,580,367],[127,576,384],[124,579,400],[125,578,416],[129,572,432],[135,568,448],[138,567,465],[140,565,481],[144,559,497],[174,535,514],[177,532,530],[182,527,546],[188,521,562],[196,513,578],[207,502,595],[220,489,611],[235,473,627],[255,453,644],[280,431,660],[319,394,676]]]
profiles[6]=[[377,486,16],[304,522,28],[291,518,39],[282,513,51],[262,549,62],[263,532,73],[226,551,85],[241,562,96],[211,570,108],[201,589,119],[189,596,131],[188,606,142],[182,613,153],[175,613,165],[166,616,176],[156,620,188],[148,624,199],[141,627,211],[136,630,222],[132,633,233],[129,635,245],[127,637,256],[125,638,268],[123,639,279],[122,642,291],[101,642,302],[121,643,313],[116,661,325],[103,648,336],[113,651,348],[109,649,359],[114,647,371],[113,655,382],[122,646,393],[129,644,405],[133,642,416],[137,641,428],[139,641,439],[140,638,451],[144,635,462],[147,634,473],[149,633,485],[153,631,496],[158,626,508],[166,622,519],[171,616,531],[182,587,542],[207,583,553],[211,578,565],[217,571,576],[224,565,588],[233,556,599],[242,547,611],[252,536,622],[264,525,633],[274,513,645],[286,502,656],[296,491,668],[307,479,679],[318,467,691],[331,454,702],[353,431,713]]
profiles[7]=[[344,415,28],[309,441,39],[278,463,51],[251,485,62],[226,500,73],[207,513,85],[192,527,96],[182,541,108],[173,555,119],[164,565,131],[155,572,142],[146,580,153],[137,586,165],[130,593,176],[123,598,188],[118,603,199],[113,607,211],[109,611,222],[105,613,233],[101,615,245],[98,618,256],[95,619,268],[92,620,279],[88,621,291],[86,622,302],[85,622,313],[83,623,325],[82,623,336],[83,620,348],[82,619,359],[78,615,371],[75,611,382],[74,613,393],[76,606,405],[77,603,416],[76,602,428],[77,601,439],[80,599,451],[86,597,462],[89,593,473],[93,589,485],[107,589,496],[117,586,508],[121,581,519],[125,577,531],[128,573,542],[129,563,553],[130,539,565],[132,534,576],[135,528,588],[141,523,599],[149,515,611],[161,507,622],[174,496,633],[189,484,645],[204,471,656],[220,456,668],[238,438,679],[255,420,691],[277,400,702],[304,375,713]]
profiles[10]=[[316,432,7],[262,491,21],[207,544,53],[162,588,98],[126,618,141],[102,636,191],[100,645,240],[112,640,295],[126,623,356],[127,620,409],[141,602,475],[178,568,522],[200,549,573],[242,513,628],[284,467,674],[326,425,705],[352,395,715]]
profiles[9]=[[322,413,23],[262,490,40],[209,540,72],[156,592,116],[122,612,165],[106,625,209],[98,626,267],[104,621,332],[127,605,379],[121,605,425],[127,598,469],[154,573,494],[168,557,542],[197,540,590],[234,513,634],[273,478,671],[315,430,701],[350,396,713]]
profiles[8]=[[288,430,14],[267,448,21],[253,466,28],[242,481,35],[230,493,42],[219,505,49],[211,514,56],[202,522,63],[194,529,70],[187,537,77],[181,545,84],[173,552,91],[167,558,98],[161,564,105],[155,570,112],[150,575,119],[143,582,126],[138,587,133],[134,592,140],[130,597,147],[125,601,154],[121,604,161],[117,608,168],[114,611,175],[110,615,182],[109,618,189],[105,621,196],[103,623,203],[101,625,210],[99,626,217],[97,628,224],[96,629,231],[96,630,238],[95,631,245],[94,631,252],[93,632,259],[93,633,266],[93,632,273],[94,631,280],[95,631,287],[97,629,294],[98,627,301],[99,626,308],[102,624,315],[104,621,322],[107,619,329],[110,617,336],[113,614,343],[117,611,350],[121,608,357],[126,604,364],[131,600,371],[135,597,378],[136,595,385],[133,597,392],[132,599,399],[131,600,406],[131,600,413],[132,600,420],[133,599,427],[135,598,434],[137,596,441],[138,595,448],[139,594,455],[139,594,462],[140,594,469],[141,593,476],[143,592,483],[145,589,490],[149,586,497],[148,583,504],[148,584,511],[150,583,518],[154,580,525],[175,574,532],[176,553,539],[177,552,546],[179,550,553],[181,548,560],[183,546,567],[185,544,574],[188,541,581],[191,538,588],[194,535,595],[198,531,602],[202,527,609],[206,522,616],[211,517,623],[216,512,630],[221,506,637],[227,500,644],[233,493,651],[240,487,658],[247,479,665],[254,472,672],[262,464,679],[271,456,686],[280,446,693],[290,436,700],[303,423,707],[320,406,714]]
const likenesses=[]
// Rounded bridge, tip and alae, measured in the 724 px portrait plane.
function jinNose(u,v){
 const x=u-360
 const dome=(dx,y,w,h)=>Math.exp(-((dx/w)**2+((v-y)/h)**2))
 const tip=Math.sqrt(Math.max(0,1-(x/87)**2-((v-464)/72)**2))
 const wing=Math.abs(x)-87
 return .028*dome(x,399,39,64)+.094*tip+.036*dome(wing,490,31,34)
   -.014*dome(Math.abs(x)-65,515,21,12)
}
function likeness(n){
 if(likenesses[n])return likenesses[n]
 const src=n===0?siheon:n===10?minseung:n===9?jiwon:n===8?jin:n>=6?duo:n<3?front:team
 if(!src)return null
 const tex=new T.Texture(src);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4
 if(src.naturalWidth)tex.needsUpdate=true
 else src.addEventListener('load',()=>tex.needsUpdate=true,{once:true})
 const material=new T.MeshPhongMaterial({map:tex,color:0xc9c2bf,emissiveMap:tex,emissive:0x878787,shininess:12,specular:0x080808,alphaTest:.24})
 const pos=[],uv=[],idx=[],N=n===8?160:64,rows=profiles[n],lastRow=rows.length-1
 const height=n===10?.305:n===9?.302:n===8?.311:[.30,.303,.303,.304,.297,.306,.305,.31][n],px=height/(rows[lastRow][2]-rows[0][2])
 const nose=n===10?456:n===9?456:[475,485,502,452,454,450,485,442,464][n]
 for(let i=0;i<=lastRow;i++){
   const [left,right,v]=rows[lastRow-i],t=i/lastRow
   const width=(right-left)*.5*px,depth=.132*Math.pow(Math.max(.001,4*t*(1-t)),.39)
   for(let j=0;j<=N;j++){
     const a=(2*j/N-1)*pi,b=Math.max(0,-cos(a)),s=sin(a)
     const u=(left+right)*.5-(right-left)*.5*s*(1-.08*b)
     const relief=n===8?(b===0?jinNose(u,v):0):.022*Math.exp(-((v-nose)**2)/1900-a*a*22)+.008*Math.exp(-((v-nose+50)**2)/5100-a*a*48)
     // Model the brow, eye sockets and cheeks under each portrait.
     const cheek=Math.abs(a)-.54
     const contour=.008*Math.exp(-((v-nose+89)**2)/710-cheek*cheek*5)
       -.007*Math.exp(-((v-nose+56)**2)/730-cheek*cheek*11)
       +.009*Math.exp(-((v-nose+11)**2)/2100-cheek*cheek*6)
     pos.push(depth*cos(a)+contour+relief+.044*(1-t)**4,height*t-.139,width*s)
     // Preserve the original asymmetry and carry the temples around to the nape.
     uv.push(n>=8||n===0?u/724:n>=6?(n-6+u/724)/2:n<3?(n-1+u/724)/2:(n%3+u/724)/3,1-(v-Math.min(1,b*3.3)*Math.max(0,v-150)*.94)/724)
     const k=i*(N+1)+j
     if(i&&j)idx.push(k-N-2,k-1,k,k,k-N-1,k-N-2)
   }
 }
 const geometry=new T.BufferGeometry()
 geometry.setAttribute('position',new T.Float32BufferAttribute(pos,3))
 geometry.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 geometry.setIndex(idx);geometry.computeVertexNormals()
 return likenesses[n]={material,geometry}
}
function strengthHead(parent){
 const h=add(parent,new T.Group())
 if(!youngMap&&young){
   youngMap=new T.Texture(young);youngMap.colorSpace=T.SRGBColorSpace
   youngMap.anisotropy=4
   if(young.naturalWidth)youngMap.needsUpdate=true
   else young.addEventListener('load',()=>youngMap.needsUpdate=true,{once:true})
 }
 const rows=[
 // height, face depth, half-width, texture centre, left edge, row, nose
 [-.132,.051,.005,670,654,1206,0],[-.123,.083,.052,680,490,1150,0],
 [-.100,.104,.073,690,375,1030,0],[-.069,.11,.094,716,350,930,.004],
 [-.046,.108,.105,730,337,850,.007],[-.033,.114,.114,721,332,800,.024],
 [-.021,.114,.116,744,334,737,.015],[-.003,.11,.115,717,336,643,.01],
 [.017,.117,.116,725,320,558,.002],[.037,.124,.125,705,245,463,0],
 [.067,.131,.129,679,176,365,0],[.1,.123,.128,661,190,252,0],
 [.13,.103,.123,648,290,145,0],[.15,.068,.083,645,446,92,0],
 [.165,.003,.003,640,612,59,0]]
 const pos=[],uv=[],idx=[],n=64,atlasUV=[[],[],[],[],[]]
 for(let i=0;i<rows.length;i++){
   const [y,depth,r,c,left,row,nose]=rows[i]
   for(let j=0;j<=n;j++){
     const a=(2*j/n-1)*pi,back=Math.max(0,-cos(a))
     const x=depth*cos(a)+nose*Math.exp(-a*a*19)
     const z=r*sin(a)
     pos.push(x,y,z)
     const u=c-(c-left)*Math.sin(Math.min(pi/2,Math.abs(a)*.94))
     uv.push(u/1269,1-(row-Math.min(row*.33,back*155))/1240)
     atlasUV.forEach((arr,l)=>arr.push(l<3?(l+[.517,.52,.507][l]+(u-c)*.82/1269)/3:(l-3+(l===3?.53:.504)+(u-c)*.89/1269*Math.sign(a)*(l===3?1:-1))/2,uv.at(-1)))
     const k=i*(n+1)+j
     if(i&&j)idx.push(k-n-2,k-1,k,k,k-n-1,k-n-2)
   }
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
 g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 g.setIndex(idx);g.computeVertexNormals()
 const face=mesh(h,g,new T.MeshPhongMaterial({map:youngMap||null,color:0xfff7ef,shininess:16,specular:0x141017}))
 const hair=new T.MeshPhongMaterial({color:0x140f15,specular:0x242032,shininess:27})
 oval(h,hair,-.071,.045,0,.096,.119,.126)
 const lids=add(h,new T.Group())
 for(const s of [-1,1]){
   oval(h,skin,-.023,-.021,s*.113,.022,.036,.014)
   oval(h,0xb96751,-.024,-.019,s*.124,.014,.023,.004)
   oval(lids,0xb06b50,.103,-.003,s*.046,.008,.009,.024).rotation.y=-s*.37
   oval(lids,0x401f23,.11,-.005,s*.047,.003,.002,.024).rotation.y=-s*.37
 }
 const cap=new T.MeshPhongMaterial({color:0xd9081d,specular:0x491723,shininess:18})
 const crown=oval(h,cap,-.055,.084,0,.121,.096,.134)
 const brim=oval(h,cap,.122,.059,0,.092,.011,.134)
 const seam=oval(h,0x630e1a,.122,.054,0,.09,.009,.132)
 const faces=atlasUV.map(arr=>g.clone().setAttribute('uv',new T.Float32BufferAttribute(arr,2)))
 return {h,lids,face,crown,brim,seam,geos:[g,...faces],base:face.material,duo:new T.MeshPhongMaterial({map:duoMap||null,shininess:15}),map:new T.MeshPhongMaterial({map:teamMap||null,color:0xfffaf5,shininess:12,specular:0x121015})}
}
function make(id){
 let big=id===1,c=big?0x008cf5:0xef102a,w=1
 let root=add(scene,new T.Group()),body=add(root,new T.Group()),head=add(body,new T.Group(),.049,.641,0)
 root.scale.set(big?-1.076:1,big?1.076:1,big?1.076:1)
 let shadowTex=texture(128,128,ctx=>{let g=ctx.createRadialGradient(64,64,2,64,64,64);g.addColorStop(0,'#010312b0');g.addColorStop(1,'#03091600');ctx.fillStyle=g;ctx.fillRect(0,0,128,128)})
 let shade=mesh(root,new T.PlaneGeometry(1.38,.74),flat(shadowTex),0,.006,0);shade.rotation.x=-pi/2;shade.castShadow=false
 const shirt=fabric(),shorts=fabric(),sleeves=fabric()
 const edge=makeMaterial(c,0x292a33),collar=makeMaterial(c,0x191d2d)
 const sock=fabric(),kneeCloth=fabric()
 const hood=add(body,new T.Group(),-.112,.438,0)
 oval(hood,0x939bac,-.055,-.059,0,.086,.116,.154).rotation.z=-.28
 oval(hood,0xd7dce6,-.044,.017,0,.103,.056,.164).rotation.z=-.36
 const sash=add(body,new T.Group(),0,.075,0)
 oval(sash,edge,0,0,0,.169,.047,.209)
 oval(sash,edge,.085,0,.178,.058,.05,.043)
 oval(sash,edge,.074,-.087,.182,.032,.102,.024).rotation.z=-.22
 const band=muscle(root,fabric(),.104*w,[[-1,.93],[-.84,1],[.84,1],[1,.93]])
 let torso=sportswear(body,shirt,[[-.063,.095,.14],[.01,.127,.163],[.065,.121,.152],[.104,.124,.158],[.19,.133,.176,.004],[.245,.137,.18],[.315,.149,.207,.008],[.36,.154,.218,.008],[.415,.138,.224],[.454,.117,.201],[.48,.089,.14],[.497,.079,.105],[.508,0,0]])
 torso.scale.set(w,1,w)
 const neck=loft(body,skin,[[.439,.071,.089],[.484,.078,.095],[.52,.073,.084,.012],[.574,.079,.084,.03],[.611,.069,.075,.035],[.641,.001,.001,.04]])
 oval(body,black,0,.478,0,.102,.042,.135)
 oval(body,collar,0,.497,0,.099,.011,.126)
 let hips=oval(root,kneeCloth,0,0,0,.145*w,.143,.18*w)
 const belt=loft(root,edge,[[-.048,.131*w,.173*w],[.003,.137*w,.172*w],[.017,.13*w,.162*w]])
 oval(belt,black,0,-.012,0,.138*w,.022*w,.176*w,cyl)
 head.scale.set(big?1.12:1.025,1.055,big?1.19:1.038)
 const normal=add(head,new T.Group())
 const mouth=faceMesh(normal,id)
 haircut(normal,id)
 head.userData.lids=normal.userData.lids
 const seoHead=strengthHead(head)
 seoHead.custom=mesh(head,seoHead.face.geometry,seoHead.base)
 seoHead.custom.visible=false
 // Carry the singlet across the chest and into both shoulders in one surface.
 const power=sportswear(body,shirt,[[-.063,.093,.13],[.008,.137,.174],[.076,.138,.17],
   [.139,.15,.18],[.20,.163,.219,.013],[.261,.193,.281,.026],
   [.304,.216,.321,.043],[.357,.223,.353,.047],[.40,.209,.356,.043],
   [.439,.18,.314,.03],[.465,.14,.23,.01],[.494,.09,.113],[.513,0,0]])
 power.visible=false
 const pad=makeMaterial(c,0x37455e),cloth=makeMaterial(black,0x192036)
 function makeMaterial(color,specular){return new T.MeshPhongMaterial({color,specular,shininess:22})}
 let limbs=[-1,1].map(s=>{
   const {glove,foot}=shoeAndGlove(root,s,id)

   const arm=jointMesh(root,skin,elbowRows)
   const knee=jointMesh(root,[kneeCloth,mats[skin]],kneeRows)
   const seam=radialSteps*6*kneeRows.findIndex(row=>row[0]===.22)
   knee.geometry.addGroup(0,seam,0)
   knee.geometry.addGroup(seam,knee.geometry.index.count-seam,1)
   const cuff=(mat,r)=>muscle(root,mat,r*w,[[-1,0],[-.98,.86],[-.83,1],[.83,.96],[.98,.85],[1,0]])
   const contact=mesh(root,new T.PlaneGeometry(.53,.26),flat(shadowTex))
   contact.rotation.x=-pi/2;contact.castShadow=false
   return {s,foot,glove,contact,trim:cuff(edge,.107),knee,sock:cuff(sock,.064),sleeve:cuff(pad,.089),arm,wrist:cuff(cloth,.064),wrap:cuff(pad,.066),anklet:cuff(edge,.068),anchor:null}
 })
 // A cool overhead rim, with warmer bounce from the red corner.
 const shaded=new Set([seoHead.map,seoHead.duo,kneeCloth,sleeves,shorts])
 root.traverse(o=>{if(o.material?.isMeshPhongMaterial)shaded.add(o.material)})
 for(const mat of shaded){
   mat.onBeforeCompile=shader=>{
     shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
       float rim=pow(1.0-clamp(dot(normal,normalize(vViewPosition)),0.0,1.0),3.0);
       vec3 edge=mix(vec3(1.0,.22,.12),vec3(.16,.58,1.0),smoothstep(-.68,.68,normal.x));
       outgoingLight+=edge*rim*(.13+.38*max(normal.y,0.0));
       outgoingLight+=vec3(.05,.07,.11)*max(0.0,normal.y);
       #include <opaque_fragment>`)
   }
 }
 return {uniform:{edge,collar,sock,sleeves,shorts,knee:kneeCloth,hood,sash,band},neck,normal,seoHead,power,root,body,head,hips,belt,limbs,mouth,torso,shade,bat:makeBat(root)}
}
const up=v(0,1,0)
function segment(o,a,b,extra=.035){
 o.position.lerpVectors(a,b,.5);o.scale.y=a.distanceTo(b)/2+extra
 o.quaternion.setFromUnitVectors(up,b.clone().sub(a).normalize())
}
function ik(a,b,pole,len){
 let axis=b.clone().sub(a),d=axis.length();axis.normalize()
 // Ease the IK solution towards full reach instead of snapping the knee straight.
 const edge=len*1.9
 if(d>edge)d=edge+.098*len*(1-Math.exp(-(d-edge)/(.098*len)))
 pole.addScaledVector(axis,-pole.dot(axis)).normalize()
 return a.clone().lerp(b,.5).addScaledVector(pole,Math.sqrt(Math.max(.0002,len*len-d*d/4)))
}
const smooth=t=>(t=Math.min(1,Math.max(0,t)),t*t*(3-2*t))
// Feet, relaxed hip height adjustment, lead-hand reach, hand height,
// shoulder rotation and spring amplitude. Independent of red/blue side.
const stances=[
 [.218,-.008,.055,.005,-.12,.013], [.253,-.037,-.024,.048,.11,.004],
 [.248,-.019,.032,-.022,.07,.006], [.232,-.014,.021,-.038,-.12,.009],
 [.201,.009,.074,.017,-.18,.009], [.262,-.058,.075,-.142,.17,.004],
 [.205,.004,-.015,.039,-.09,.011], [.235,-.012,-.055,-.038,-.205,.007],
 [.246,-.021,.096,-.048,.044,.007], [.211,-.028,.047,-.094,-.17,.024],
 [.198,.007,0,0,.14,.003]
]
function pose(m,f,time,defer=false){
 // Blend the targets before solving the limbs so both renderers use a connected pose.
 const reset=f.reset||m.actor!==f||time<m.sample
 const dt=reset?0:Math.min(.08,time-m.sample)
 m.actor=f;m.sample=time
 if(reset){
   m.from=null;m.walk=0;m.impact=0;m.nextFoot=0;m.travel=0;m.lag=0;m.relaxed=0
   for(const l of m.limbs){l.step=null;l.anchor=null;l.source=null}
 }
 else if(m.prev!==f.action||f.stun>0&&!m.stunned){
   m.blend=time
   m.span=f.bell!=null?.23:f.stun&&Math.abs(sin(m.root.rotation.y/2))>.4?.138:f.stun?.064:f.action?.kind===0?.062:!f.action ? .155 : .104
   m.from={turn:m.root.rotation.y,body:m.body.quaternion.clone(),head:m.head.quaternion.clone(),hip:m.hips.position.clone(),yaw:m.hips.rotation.y}
   for(const l of m.limbs){l.source=l.joints;l.lastAngle=l.foot.rotation.z}
 }
 m.prev=f.action;m.stunned=f.stun>0
 m.mix=m.from?1-smooth((time-m.blend)/m.span):0
 if(!m.mix)m.from=null
 const speed=!f.action&&!f.stun&&!f.step&&!f.alt&&!f.down&&!f.win&&!f.showtime&&!f.exam?Math.min(1,Math.abs(f.v||0)/1.6):0
 m.walk+=(speed-m.walk)*(1-Math.exp(-dt*18))
 const idle=!f.action&&!f.stun&&!f.showtime&&!f.alt&&!f.down&&!f.win&&!f.swing&&!f.bench&&!f.step&&!f.carried&&!f.exam&&!f.run&&!f.press&&!f.shell&&!f.jump&&!f.dive&&!f.flat&&!f.soccer&&!f.delivery&&!f.gate&&!f.lunch&&!f.tumble&&!f.bell
 const ease=idle?(1-f.guard)*(1-.76*m.walk):0
 m.relaxed=reset?ease:m.relaxed+(ease-m.relaxed)*(1-Math.exp(-dt*(idle?9:28)))
 const velocity=T.MathUtils.clamp((f.v||0)*f.dir/2,-1,1)
 m.travel+=(velocity-m.travel)*(1-Math.exp(-dt*13))
 m.lag+=(m.impact-m.lag)*(1-Math.exp(-dt*24))
 m.impact+=(f.recoil-m.impact)*(1-Math.exp(-dt*(f.recoil>m.impact?53:21)))
 const solve=poseTarget(m,f,time)
 if(defer)return solve
 solve()
}
function poseTarget(m,f,time){
 let {root,body,head,hips,belt,limbs}=m,{x,guard:g,action:a}=f
 if(!useInk&&renderer)dress(m,f)
 const id=[0,1,0,1,0,1,0,1,1,0,1][f.char],bodyRatio=id?1.22:1
 const r=m.impact,mix=m.mix
 let run=f.run||0,dash=Math.abs(run),alt=f.alt||0,flying=Math.min(1,alt*2.1)
 let brace=1-smooth((time-(f.wallAt??-10))/.39)
 let land=Math.max(0,sin(pi*Math.min(1,(time-(f.landAt??-10))/.17)))
 const swing=f.swing,shell=f.shell,bench=f.bench,lie=bench?.lie||0
 const seo=f.seo,flex=f.flex||0,squash=f.squash||0,compress=f.squeeze||0
 const fresh=f.char>=3,build=[1.09,.75,1.29,.88,1.14,1.175,.725,1.085][f.char-3],ratio=build
 root.visible=!(f.vanish>=.99)
 const sh=m.seoHead
 sh.crown.visible=sh.brim.visible=sh.seam.visible=f.char===6||f.char===7
 sh.crown.position.x=f.char===6?-.075:-.055
 for(const part of [sh.brim,sh.seam]){
   part.position.x=f.char===6?-.145:.12
   part.rotation.z=f.char===6?.12:-.07
 }
 sh.face.geometry=sh.geos[fresh&&f.char<8?f.char-2:0];sh.face.material=f.char>=6?sh.duo:fresh?sh.map:sh.base
 m.normal.visible=!seo&&!fresh;m.seoHead.h.visible=!!seo||fresh;m.power.visible=!!seo;m.torso.visible=!seo
 head.position.set(seo?.078:.049,seo?.663:.642,0)
 head.scale.set(seo?1.015:id?1.12:1.025,1.055,seo?1.01:id?1.19:1.038)
 const portrait=likeness(f.char)
 m.neck.position.x=seo?.024:.009
 m.neck.scale.x=m.neck.scale.z=seo?1.14:fresh?.78+.2*build:id?1.08:1
 sh.custom.visible=!!portrait
 if(portrait){
   sh.h.visible=m.normal.visible=false
   sh.custom.geometry=portrait.geometry;sh.custom.material=portrait.material
   head.scale.setScalar([1,1.075,1.04,1.045,1,1.08,1.015,1.035,1.045,1,1.045][f.char])
 }
 const size=(1-.999*(f.vanish||0))*(fresh?[.988,1,1.047,.918,1.055,1.07,1,.988][f.char-3]:seo?.93:id?1.076:1)*(1-.64*(shell?.size||0))
 root.scale.set(f.dir*size*(1+.47*squash-compress),size*(1-.86*squash),size)
 m.shade.visible=f.drop==null&&(!shell||shell.size<.1)
 if(m.bat){
   m.bat.visible=!!swing&&swing.batSize>.01
   if(swing){
     m.bat.position.set(...swing.grip)
     m.bat.quaternion.setFromUnitVectors(up,v(...swing.axis))
     m.bat.scale.setScalar(swing.batSize)
   }
 }
 const resting=m.relaxed,[stance,level,lead,guardY,angle,bounce]=stances[f.char]
 let phase=time*(2.72+.09*(f.char%5))+f.char*1.73,breath=.84*sin(phase)+.16*sin(phase*2.1+.2),k=a?.kind??-1,t=a?a.t/a.d:0
 const pitch=k===8&&!id, quake=k===8&&id,delivery=f.delivery
 const slide=k===9?smooth(t/.32)*(1-smooth((t-.64)/.36)):0
 const sweep=sin(pi*Math.min(1,Math.max(0,(time-(f.swept??-5))/.47)))
 const coil=pitch?sin(pi*Math.min(1,t/.5)):0
 const release=pitch?smooth((t-.32)/.2)*(1-smooth((t-.58)/.42)):0
 const leap=quake?sin(pi*Math.min(1,Math.max(0,(t-.17)/.45))):0
 const slam=quake?smooth((t-.48)/.14)*(1-smooth((t-.68)/.32)):0
 let pursuit=a?.chase?sin(pi*t):0
 let hit=a?a.contact:0,extension=a?smooth((t-hit+.32)/.32)*(1-smooth((t-hit-.045)/(1-hit-.045))):0
 // Load the back foot, start the hips first, then extend and retract to guard.
 const basic=k>=0&&k<=2&&!a.chase
 const strikeCurve=(offset,width)=>smooth((t-hit+offset+width)/width)*(1-smooth((t-hit+offset-.026)/(1-hit+offset-.026)))
 if(basic)extension=strikeCurve(0,k===0?.24:.29)
 let wind=a?sin(pi*Math.min(1,t/hit))*(1-extension):0
 const drive=k===10?smooth((t-.11)/.39)*(1-smooth((t-.57)/.43)):0
 const dropkick=a?.wrest===0?drive:0,spear=a?.wrest===1?drive:0,line=a?.wrest===2?drive:0
 const clutch=k===11?extension:0,L=f.lifting,C=f.carried
 const recover=1-smooth((time-(f.matAt??-10)-.12)/.36)
 const curl=C?.tuck||0
 const flip=L?.flip?L.arc:0
 const squat=L?L.flip?0:.36*(1-L.rise)+L.drop:0
 let air=k===6?sin(pi*t)**2:0,belly=k===3&&id&&!seo&&!fresh?extension:0,burp=k===5&&f.char!==3&&f.char<6?extension:0
 let dive=f.dive||0,jump=f.jump||0,flat=f.flat||0,load=f.load||0
 let kick=k===2||(k===4||k===6)&&!id&&!seo,heavy=k>=3,side=a?.side||1,fall=smooth(f.down),win=smooth(f.win)
 const loadBack=basic?sin(pi*Math.min(1,t/hit))*(1-strikeCurve(.085,.27)):0
 const hipDrive=basic?strikeCurve(.075,.29):0
 const shoulderDrive=basic?strikeCurve(.028,.27):0
 const weightShift=hipDrive*(kick?-.043:k===0?.052:.085)-loadBack*.043
 let twist=side*(extension*.83-wind*.43)*(k===5||k===7||belly?0:1)
 if(basic)twist=side*((k===0?.61:k===1?1.02:.76)*shoulderDrive-.34*loadBack)
 const exitPose=a?.evadedAt==null?0:smooth((time-a.evadedAt)/.1)
 const posing=seo&&k===7?smooth(t*6)*(1-smooth((t-.72)/.28))*(1-exitPose):0
 const grabbing=seo&&(k===3||k===4)?extension:0
 if(seo&&(k===3||k===4||k===7))twist=-.45*grabbing-1.24*posing
 if(k===10)twist=-.49*line-.38*spear
 else if(k>=8)twist=pitch?-.95*coil+.86*release:-.19*slide
 const soccer=f.soccer||(f.char===9&&[3,4,5].includes(k)?{back:wind,shoot:extension,step:0}:null)
 if(soccer)twist+=.67*soccer.back-.92*soccer.shoot
 if(delivery)twist=-1.05*delivery.load+.94*delivery.drive
 if(swing)twist+=(swing.shoulders+.22-twist)*swing.scale
 head.userData.lids.visible=r>.64||f.down>.6||sin(time*2.46+id*2.54)>.996
 m.seoHead.lids.visible=!head.userData.lids.visible
 m.mouth.visible=burp>.09
 m.mouth.scale.y=.005+.022*burp
 m.torso.scale.x=(fresh?build:seo?1.34:id?1.32:1)*(1+.28*belly+.09*wind)
 m.torso.scale.z=(fresh?ratio:seo?1.53:bodyRatio)*(1+.015*breath)
 m.power.scale.set(1+.107*flex+.054*posing,1,(1+.08*flex+.049*posing)*(1+.015*breath))
 hips.scale.x=.145*(fresh?build:seo?.99:id?1.22:1);hips.scale.z=.18*(fresh?build:seo?.99:id?1.22:1)
 belt.scale.z=belt.scale.x=fresh?ratio:seo?1:bodyRatio
 const spring=resting*bounce*sin(phase*2.35)
 let h=.874+resting*level+spring+breath*.009-.014*m.walk-.067*g-.057*wind-.05*r+extension*(kick?.04:0)-.66*fall
 h+=.005*sin(phase*2.1)*(1-m.walk)-.045*loadBack-.019*hipDrive
 const stride=limbs[0].step||limbs[1].step
 const gait=stride?sin(pi*smooth((time-stride.start)/stride.duration))*m.walk:0
 h-=.018*gait+.27*(f.champ?.crouch||0)
 h-=.31*squat+.16*spear+.12*clutch*(1-(L?.rise||0))
 h-=.19*load+.47*dive+.14*dash+.12*land+.1*brace
 h-=.685*slide+.24*sweep+.31*slam+.14*coil
 if(swing)h+=(.798-.088*swing.load-.038*swing.drive+.023*swing.follow-h)*swing.scale
 h+=(.665-h)*lie
 root.position.set(x+f.dir*.278*belly,.81*jump+.21*air+.06*(f.bounce||0)+alt+.073*dash+.46*pursuit+.72*leap+.15*sweep,f.z||0)
 root.position.y-=f.drop||0
 root.rotation.y=(f.turn||0)+(f.spin||0)+(k===6&&!id&&!seo?pi*2*smooth(t/.63):0)
 root.rotation.z=shell?f.dir*shell.roll:0
 if(C||recover||dropkick||flip){
   m.shade.visible=false
   const roll=C?C.roll:1.57*recover+1.41*dropkick+1.44*flip
   const y=C?C.height:.87*size+(.245-.87*size)*recover+.38*dropkick-.47*flip
   root.rotation.z=f.dir*roll
   const offset=sin(root.rotation.z)*.87*size
   root.position.x+=offset*cos(root.rotation.y)
   root.position.z-=offset*sin(root.rotation.y)
   root.position.y+=y-cos(root.rotation.z)*.87*size
 }
 if(shell){
   // Rotate the captive avatar around the centre of the ball, not its feet.
   root.position.x+=sin(root.rotation.z)*.86*size
   root.position.y+=(shell.y-cos(root.rotation.z)*.86*size)*shell.size
 }
 // All pelvis attachments use the same absolute pose, including after a roster swap.
 const groove=f.char===3&&k===3?smooth(t/.26)*(1-smooth((t-.67)/.33)):0
 const sway=.098*groove*sin(10*pi*t)
 const rock=resting*(1-m.walk)*(1-g)*.022*sin(phase*.79)
 hips.position.set(weightShift+rock-.025*m.lag,h,sway+.018*gait*m.nextFoot)
 hips.rotation.y=swing?swing.hips*swing.scale:basic?side*(hipDrive*.56-loadBack*.28):twist*.6
 if(mix){
   hips.position.lerp(m.from.hip,mix)
   hips.rotation.y+=(m.from.yaw-hips.rotation.y)*mix
 }
 belt.position.copy(hips.position);belt.position.y+=.055
 belt.rotation.y=hips.rotation.y
 body.position.copy(hips.position);body.rotation.set(0,-.22+twist,-.13+.04*breath+.37*r+.65*fall+extension*(kick?.47:-.19)+wind*.14,'ZYX')
 body.rotation.z+=.088*loadBack-.067*shoulderDrive-.071*m.travel*m.walk-.032*resting*sin(phase*.79-.25)*(1-g)
 body.rotation.y+=resting*(angle+.048*sin(phase*.79))+.048*gait*m.nextFoot+.13*r*(f.hitSide||1)
 body.rotation.x+=.066*r*(f.hitSide||1)
 body.rotation.z+=.22*pursuit-.48*run+.45*flying-.26*brace+.49*belly-.21*burp+.91*flat+(id?-1.42:.4)*dive+.31*load
 body.rotation.z+=-.88*spear-.14*line+.15*dropkick+.17*recover-.39*squat+.12*flip
 if(soccer)body.rotation.z+=.13*soccer.shoot-.19*soccer.back-.22*soccer.step
 if(f.champ)body.rotation.z+=.25*f.champ.lift*f.champ.grip-.44*f.champ.crouch
 if(delivery)body.rotation.z+=.27*delivery.load-.39*delivery.drive
 if(C)body.rotation.z=.09-.32*curl
 body.rotation.z+=.19*posing-.18*grabbing+.26*(f.lift||0)-.48*(f.throwArm||0)
 body.rotation.z+=1.04*slide+.62*sweep+.39*coil-.25*release-.55*leap-.64*slam
 body.rotation.z+=(f.tumble||0)+.12*dive+.084*flat
 if(swing){
   body.rotation.z+=(.17*swing.load-.14*swing.drive+.124*swing.follow)*swing.scale
   body.rotation.x=(.105*swing.turn+.045*swing.shoulders)*swing.scale
 }
 head.rotation.set(0,-.44-twist*.82,-.06+.28*run+.18*r+.08*g-extension*(kick?.31:0)-.5*slide+.38*slam+.28*leap)
 head.rotation.y-=resting*(angle*.82+.042*sin(phase*.79-.12))
 head.rotation.z+=.19*m.lag-.105*r+.024*resting*sin(phase*.79-.47)
 head.rotation.z+=.71*spear-.31*dropkick-.22*recover
 if(seo){
   head.rotation.y-=.32+.34*posing
   body.rotation.y-=.19*(1-posing)
 }
 if(fresh){
   head.rotation.y-=.41
   if(k===3&&f.char===3){
     root.rotation.y+=pi*groove
     body.rotation.x+=.28*groove*sin(10*pi*t)
   }
   if(k===3&&f.char===5)root.rotation.y+=2*pi*smooth(t/.82)
   if(f.lifting?.back)body.rotation.z+=.78*(f.lifting.arc||0)
 }
 if(portrait)head.rotation.y=(f.char===8?-.87:-1.04)-twist*.84-.1*posing
 if(f.char===7&&k===5)body.rotation.y+=.85*wind-.48*extension
 if(f.specialPose)body.rotation.z-=.34*f.specialPose
 if(f.exam){
   body.rotation.z-=.38*f.exam
   head.rotation.z-=.26*f.exam
 }
 head.rotation.z-=.14*posing
 head.rotation.z+=.52*dive-.23*flat
 if(swing)head.rotation.z+=swing.scale*(-.15*swing.load+.11*swing.drive-.13*swing.follow)
 if(lie){
   body.rotation.set(0,body.rotation.y*(1-lie),body.rotation.z*(1-lie)+1.57*lie,'ZYX')
   head.rotation.y*=1-lie;head.rotation.z*=1-lie
 }
 if(mix){
   const delta=m.from.turn-root.rotation.y
   root.rotation.y+=mix*Math.atan2(sin(delta),cos(delta))
   body.quaternion.slerp(m.from.body,mix);head.quaternion.slerp(m.from.head,mix)
 }
 if(!useInk&&renderer)fitJersey(seo?m.power:m.torso,body,hips)
 // Both torsos must be current before either side solves contact.
 root.updateMatrix()
 const local=p=>p.applyQuaternion(body.quaternion).add(body.position)
 const face=local(head.position.clone())
 const width=seo?1.34:build||bodyRatio
 m.targets=[[face,.145],[local(v(.013,.35,0)),.154*width],[local(v(.02,.16,0)),.14*width]]
   .map(([p,r])=>[p.clone().applyMatrix4(root.matrix),r*size])
 return opponent=>{
 const free=!swing&&!bench&&!shell&&!f.carried&&!f.hold&&!f.champ&&!f.showtime&&!C&&!f.exam&&!f.press
 const inverse=root.matrix.clone().invert()
 const targets=free&&opponent&&cos(root.rotation.y)>.92&&Math.abs(root.rotation.z)<.2
   ?opponent.targets.map(([p,r])=>[p.clone().applyMatrix4(inverse),r/size]):[]
 // Limit forward penetration, tapering to zero at grazing angles.
 function contact(point,radius){
   for(const [p,r] of targets){
     if(p.x<.32)continue
     const d=r+radius, cross=(p.y-point.y)**2+(p.z-point.z)**2
     const weight=smooth((1-cross/(d*d))*2.15)
     const depth=point.x-p.x+.935*Math.sqrt(Math.max(0,d*d-cross))
     point.x-=weight*Math.max(0,depth)
   }
 }
 // Alternate stance feet and predict landing from travel rather than resetting both anchors.
 const mobile=!dash&&!f.alt&&!C&&!swing&&!f.step&&Math.abs(f.v||0)<4.2
 if(mobile&&limbs[0].anchor!==null&&!f.reset){
   // On reversals, free the trailing foot before the leg reaches full extension.
   // A short flight phase is allowed only when the planted leg would overreach.
   const pending=limbs[0].step||limbs[1].step
   const pastLimit=l=>!l.step&&(x-l.anchor)*Math.sign(f.v)>.36*size
   const trailing=limbs.find(pastLimit)
   const preferred=trailing?.s||m.nextFoot||-Math.sign(f.v*f.dir)||1
   const order=limbs[0].s===preferred?limbs:[limbs[1],limbs[0]]
   for(const l of order){
     if(l.step||pending&&l!==trailing)continue
     const target=x+root.scale.x*l.s*stance
     const error=target-l.anchor
     if(Math.abs(error)<(m.walk<.15?.047:.073)&&!(Math.abs(f.v)>1.75&&l.s===preferred))continue
     // Keep the support foot down during the impact portion of a kick.
     if(kick&&l.s!==side&&extension>.08)continue
     const duration=.162-.074*Math.min(1,Math.abs(f.v)/2.4)
     const to=target+T.MathUtils.clamp(f.v*duration*1.31,-.285,.285)
     l.step={from:l.anchor,to,start:time-(trailing===l?.011:0),duration,height:Math.min(.093,.023+.129*Math.abs(to-l.anchor))}
     m.nextFoot=-l.s
     break
   }
 }
 for(let l of limbs){
 let {s,foot,glove}=l,active=side===s,leg=kick&&active?extension:0
 let hip=v(.034*s,0,s*.092*(fresh?build:seo?.88:bodyRatio)).applyAxisAngle(up,hips.rotation.y).add(hips.position),target=x+root.scale.x*s*stance
 if(swing)hip.lerp(v(.015*s,h,.108*s).applyAxisAngle(up,swing.hips),swing.scale)
 // Lock each planted foot to the mat until the next stride.
 if(l.anchor===null||f.reset||!mobile){l.anchor=target;l.step=null}
 let lift=0,roll=0
 if(l.step){
   const p=Math.min(1,(time-l.step.start)/l.step.duration)
   const arc=sin(pi*p)**1.36
   lift=l.step.height*arc
   roll=-.23*sin(2*pi*p)*arc*Math.sign((l.step.to-l.step.from)*f.dir)
   const travel=T.MathUtils.clamp((p-.10)/.80,0,1)
   l.anchor=T.MathUtils.lerp(l.step.from,l.step.to,travel*travel*travel*(10+travel*(6*travel-15)))
   if(p>=1)l.step=null
 }
 const local=(l.anchor-x)/root.scale.x
 // A planted toe peels up progressively as the body leaves it behind.
 const stretch=smooth((Math.abs(local)-.388)/.17)
 let ankle=v(T.MathUtils.clamp(local,-.54,.54),.088+lift+.057*stretch,s*.145)
 roll-=Math.sign(-local)*stretch*.29
 ankle.lerp(v(.29,.54,s*.18),kick&&active?wind:0).lerp(v(.805,k===4?1.41:1.22,s*.055),leg).lerp(v(.32*s,.09,s*.21),fall)
 if(leg>0){ankle.x=Math.min(ankle.x,.82-.05*leg);ankle.y-=.045*leg*smooth(leg/.22)}
 ankle.lerp(v(.1,.51,s*.21),jump*(1-dive))
 ankle.lerp(v(id?-.65:.61,id?.32:.29,s*.17),dive)
 ankle.lerp(v(.819,.101,s*.14),flat)
 if(f.press){
   const {air,recoil,getUp}=f.press
   ankle.y+=dive*(.09+.066*s)*(air+.43*recoil)
   if(getUp){
     // Plant one foot, pull the other knee under the hips, then stand.
     const step=smooth((getUp-(s===1?.24:0))/(s===1?.58:.53))
     ankle.set(-.65+(.65+s*.245)*step,.088+.232*(1-step)+.105*sin(step*pi),s*.17)
   }
 }
 if(f.tumble&&!id)ankle.y+=Math.abs(f.tumble)*(s===1?1.46:.56)
 if(k===6&&!active)ankle.lerp(v(-.22,.46,s*.18),air)
 if(k===6&&id&&active)ankle.lerp(v(.54,.4,.13),air)
 ankle.x-=.28*belly
 ankle.lerp(v(s*.44-run*.1,s===1?.26:.12,s*.15),dash)
 if(!active||!kick)ankle.lerp(v(.07*s-.16,.42,s*.14),pursuit)
 ankle.lerp(v(.38*s+.14,s===1?.28:.18,s*.16),flying)
 if(f.step){
   const u=T.MathUtils.clamp((time-f.step.start)/f.step.duration,0,1)
   const lead=s===Math.sign(f.step.len)
   const hop=sin(pi*smooth((u-(lead?0:.19))/.81))
   ankle.x+=s*.112*hop
   ankle.y+=hop*(lead?.044:.13)
 }
 ankle.lerp(v(s===1?.825:.255,s===1?.102:.108,s*.14),slide)
 if(f.champ){
   const phase=f.champ.turn
   ankle.lerp(v(s*.31,.09+.16*Math.max(0,s*sin(phase*2)),s*.18),f.champ.grip)
 }
 if(f.gate)ankle.lerp(v(.46*s,.09,s*.14),f.gate)
 if(soccer){
   const {back,shoot,step}=soccer
   if(s===-1){
     ankle.lerp(v(-.55,.46,-.19),back)
     ankle.lerp(v(.72,.113+.69*smooth((shoot-.71)/.29),-.11),smooth(shoot/.73))
   }else ankle.lerp(v(.09,.09,.13),Math.max(back,shoot))
   if(step)ankle.lerp(v(.34*s*cos(time*15),.09+.22*Math.max(0,s*sin(time*15)),.13*s),step)
 }
 if(delivery){
   ankle.lerp(v(.28,.79,-.10),s===-1?delivery.load:0)
   ankle.lerp(s===-1?v(.46,.09,-.16):v(-.51,.25,.19),delivery.drive)
 }
 ankle.lerp(v(.34,.74,.12),s===1?coil:0)
 ankle.lerp(v(.46,.09,.13),s===1?release:0)
 ankle.lerp(v(s===1?.22:-.52,s===1?.46:.21,s*.21),leap)
 ankle.lerp(v(.19*s,.088,s*.24),slam)
 ankle.lerp(v(.57*s,.24,s*.14),sweep)
 // Counter the root transfer at the ankles. Raise the rear heel about the toe.
 let pivot=0,toe=0
 if(swing){
   const {shift,plant,beat,drive,follow,scale}=swing
   const step=s===1?plant*(beat===2?1:.28):0
   pivot=s===-1?(.73*drive+.32*follow)*scale:0
   toe=.26*step
   ankle.lerp(v(.328*s-shift-.144*step+.143*(1-cos(pivot)),
     .088+.24*step+.143*sin(pivot),.15*s),scale)
 }
 ankle.lerp(v(.08*s,.085,s*.125),dropkick)
 ankle.lerp(v(s===1?.42:-.62,s===1?.09:.29,s*.16),spear)
 ankle.lerp(v(.78,.73+s*.12,s*.14),flip)
 ankle.lerp(v(.56,.55,s*.28),curl)
 ankle.lerp(v(.065*s,.11,s*.105),recover)
 if(shell)ankle.lerp(v(.36*s,.26,.16*s),shell.size)
 ankle.lerp(v(.535,.089,s*.23),lie)
 if(basic&&s===-1&&!kick){
   pivot=hipDrive*(k===0?.13:.32)
   ankle.x+=.14*(1-cos(pivot));ankle.y+=.14*sin(pivot)
 }
 if(mix&&!swing&&l.source&&(ankle.y>.11||l.source.ankle.y>.11))ankle.lerp(l.source.ankle,mix)
 if(leg>.01)contact(ankle,.111)
 let knee=ik(hip,ankle,v(1,.3,s*.24+(swing?.hips||0)*.41),.438)
 foot.position.copy(ankle);foot.rotation.z=roll+leg*.92+dash*(s===1?.27:-.85)-.37*flying+slide*(s===1?.93:0)-leap*.65-pivot-toe
 if(mix&&!swing&&l.source)foot.rotation.z+=(l.lastAngle-foot.rotation.z)*mix
 // Contact shadow at the actual boot, fading with lift.
 if(!useInk&&renderer){
   l.contact.visible=m.shade.visible&&root.position.y<.2&&ankle.y<.27&&Math.abs(root.rotation.z)<.15
   l.contact.position.set(ankle.x+.04,.006-root.position.y/root.scale.y,ankle.z)
   l.contact.material.opacity=.86*(1-smooth((ankle.y-.093+root.position.y)/.19))
 }
 segment(l.trim,hip.clone().lerp(knee,.805),hip.clone().lerp(knee,.857),.002)
 bendSurface(l.knee,kneeRows,hip,knee,ankle,fresh?build:seo?.8:id?1.155:1);const sockTop=longSock[f.char]?.84:.39
 segment(l.sock,ankle,ankle.clone().lerp(knee,sockTop),.01)
 segment(l.anklet,ankle.clone().lerp(knee,sockTop-.056),ankle.clone().lerp(knee,sockTop),.002)
 for(const part of [l.trim,l.sock,l.anklet])part.scale.x=part.scale.z=fresh?ratio:seo?.80:bodyRatio
 if(longSock[f.char]){
   for(const part of [l.sock,l.anklet]){part.scale.x*=1.25;part.scale.z*=1.25}
 }
 l.sleeve.scale.x=l.sleeve.scale.z=fresh?ratio:bodyRatio
 let shoulder=v(.003,seo?.347:.397,s*(fresh?.168*build:seo?.316:id?.206:.168)).applyQuaternion(body.quaternion).add(body.position)
 let punch=k<8&&!kick&&active&&k!==5&&!belly&&k!==6&&k!==7?extension:0
 let hand=v(.344+s*.074-.11*g+.021*sin(phase+s),1.355+.102*g+.024*breath-.085*wind,s*(.155-.063*g))
 hand.x+=resting*(s===1?lead:-.018)+.012*resting*sin(phase*1.6+s)
 hand.y+=resting*(guardY+level-.027*s)+spring*.81
 hand.z+=resting*s*(f.char===5?.092:f.char===7?-.071:0)
 hand.x+=rock+.042*s*gait*m.nextFoot
 hand.y+=.014*s*gait+.009*sin(phase-.37+s)*(1-g)
 if(seo)hand.add(v(.056,-.154,s*.065))
 if(active&&!kick){
   let load=k===4?.39:k===3?.22:.09
   hand.add(v(-.14*wind,-wind*load,s*wind*.085))
 }
 const reach=heavy?.96:.87
 let height=k===1?1.21:k===3&&id?1.14:k===4?1.56:1.46
 hand.lerp(v(reach,height,s*.036),punch)
 if(basic&&!active)hand.lerp(v(.215,1.51,s*.138),.77*shoulderDrive)
 if(basic&&active&&!kick){
   hand.y+=.047*sin(pi*extension)
   hand.z+=s*.065*loadBack
 }
 if(active&&a?.chase&&!kick)hand.y+=punch*.21
 if(active&&k===1){
   // An outward wind-up and shorter return around the opposite glove.
   const path=sin(punch*pi)
   hand.z+=s*(t<hit?.253:.122)*path
   hand.y+=(t<hit?-.042:.076)*path
 }
 if(basic&&kick&&!active)hand.lerp(v(.26,1.5,s*.145),shoulderDrive*.86)
 if(basic&&kick&&active)hand.lerp(v(-.145,1.13,s*.415),shoulderDrive*.82)
 if(active&&k===4&&id)hand.y-=.24*sin(punch*pi)
 if(active&&k===3&&!id)hand.y+=.08*sin(punch*pi)
 hand.lerp(v(-.04,1.16,s*.33),r*.7).lerp(v(-.18,.17,s*.32),fall).lerp(v(.09,1.85,s*.39),win)
 hand.lerp(v(-.15,1.22,s*.4),belly)
 if(k===7&&!seo)hand.lerp(v(.32,1.24+s*.11,s*.08),smooth(t*8)*(1-smooth((t-.68)*3.125)))
 hand.lerp(v(.07,1.03,s*.31),burp)
 if(k===6&&(id||seo))hand.lerp(v(.16+.49*extension,1.92-.82*extension,s*.12),Math.min(1,air*1.8))
 hand.lerp(v(.11,1.8,s*.36),jump*(1-dive))
 hand.lerp(v(id?.75:.34,id?.32:.68,s*.32),dive)
 hand.lerp(v(.045,.128,s*.41),flat)
 if(f.press)hand.lerp(v(.25-.265*f.press.air,.29+.45*f.press.air,.425*s),dive)
 if(f.tumble&&!id)hand.y+=Math.abs(f.tumble)*1.45
 hand.lerp(v(s===1?.35:-.43,s===1?1.14:.84,s*.26),dash)
 hand.lerp(v(-.12,1.38+s*.22,s*.37),flying)
 if(delivery){
   const {load,arm,drive,follow}=delivery
   hand.lerp(s===1?v(-.41,1.76,.25):v(.51,1.42,-.18),load)
   hand.lerp(s===1?v(-.3,1.91,.31):v(.16,1.19,-.17),drive)
   if(s===1){
     hand.lerp(v(.77,1.55,.12),arm)
     hand.lerp(v(.42,.96,-.32),follow)
   }
 }
 if(pitch){
   hand.lerp(s===1?v(-.55,1.6,.23):v(.57,1.31,-.1),coil)
   hand.lerp(s===1?v(.64,1.53,.1):v(.08,1.1,-.2),release)
 }
 hand.lerp(s===1?v(.19,.58,.24):v(-.65,.105,-.16),slide)
 hand.lerp(v(.12,1.94,s*.31),leap)
 hand.lerp(v(.65,.2,s*.16),slam)
 hand.lerp(v(.08,1.3,s*.48),sweep)
 if(seo){
   hand.lerp(v(.51-.11*flex,k===3?1.36:1.16,s*(.23-.17*flex)),grabbing)
   hand.lerp(v(-s*.51,1.63,.13),posing)
   hand.lerp(v(.08,1.89,s*.21),f.lift||0)
   hand.lerp(v(.72,1.49,s*.23),f.throwArm||0)
 }
 hand.lerp(v(.16,1.24,s*.47),dropkick)
 hand.lerp(v(.82,.87,s*.23),spear)
 hand.lerp(s===1?v(.74,1.33,.09):v(-.46,1.1,-.27),line)
 hand.lerp(v(.56,1.09,s*.18),clutch)
 if(L){
   const y=L.press?1.88:1.66
   hand.lerp(v(.12,y,s*.27),L.rise*(1-L.drop))
   hand.lerp(v(.62,.53,s*.16),L.drop)
 }
 if(C)hand.lerp(v(.17,1.26,s*.63),C.weight)
 hand.lerp(v(.09,1.04,s*.52),recover)
 if(bench){
   hand.lerp(v(bench.barX/.93,bench.barY/.93,s*.415),bench.grip)
 }
 if(fresh&&a){
   const reach=smooth(t/.27)*(1-smooth((t-.65)/.35))
   if(f.char===8&&k===5)hand.lerp(v(.31+s*.083,1.48-s*.042,s*.069),smooth(t/.22)*(1-smooth((t-.78)/.22)))
   if(f.char===8&&k===3&&s===1)hand.lerp(v(.38+.42*extension,1.01+.49*extension,.42-.67*extension),reach)
   if(f.char===6&&[3,4,5].includes(k))hand.lerp(v(.57,1.15+.53*extension,s*(.4-.29*extension)),reach)
   if(f.char===7&&k===5&&s===1)hand.lerp(v(-.43+1.12*extension,1.87-.55*extension,.28),reach)
   if(f.char===7&&k===3)hand.lerp(v(.62,1.31+s*.17,s*.18),reach)
   if(f.char===3&&k===5&&s===1)hand.lerp(v(-.47+1.17*extension,1.17+.13*wind,.38+.29*sin(pi*extension)),reach)
   if(f.char===4&&k===3)hand.lerp(v(.67-.22*wind,1.4+s*.12,s*.18),reach)
   if(f.char===4&&k===7||f.char===5&&k===3)hand.lerp(v(.13,1.36,s*.92),reach)
 }
 if(f.exam){
   const clock=f.examTime
   const pen=v(.49+.065*sin(clock*23),1.03+.022*sin(clock*47),.17)
   hand.lerp(s===1?pen:v(.56,1.04,-.17),f.exam)
 }
 if(f.char===10&&!C&&!shell&&!f.down){
   const pocket=f.lunch?1-f.win:k<0?(1-f.guard)*(1-smooth(f.recoil))*(1-win):k===7?sin(pi*t):0
   const brush=f.lunch?f.lunch.brush:k===7?sin(pi*t):smooth((sin(time*2.55)-.4)/.58)*pocket
   const sweep=f.lunch?f.lunch.sweep:k===7?t:.5-.5*cos(time*2.55)
   hand.lerp(v(.12,.77,s*.195),pocket)
   if(s===1)hand.lerp(v(.185-.21*sweep,1.588+.064*sin(pi*sweep),.17),brush)
   if(k===5||k===4)hand.lerp(v(.33+.34*extension,1.08+.19*extension,s*.21),smooth(t/.24)*(1-smooth((t-.73)/.27)))
 }
 if(soccer)hand.lerp(v(.01+s*.42*(soccer.shoot-soccer.back),1.31,.76*s),Math.max(soccer.back,soccer.shoot))
 if(f.champ){
   const {grip,height,lift,fall}=f.champ
   hand.lerp(v(.43+.08*lift+.13*fall-.13*f.champ.heave,Math.min(2.01,height+.07)+s*.083,s*.17),grip)
 }
 if(f.specialPose)hand.lerp(v(.35,f.char===6?1.91:1.24,s*.25),f.specialPose)
 if(f.marking)hand.lerp(v(.53,1.22+.12*sin(f.showtime*12),s*.15),f.marking)
 if(mix&&l.source&&!swing)hand.lerp(l.source.hand,mix)
 if(punch>.01||k>=8||C||recover||fresh||basic){
   let span=hand.clone().sub(shoulder)
   if(span.length()>.705)hand.copy(shoulder).add(span.setLength(.705))
 }
 if(swing)hand.lerp(v(...swing.grip).addScaledVector(v(...swing.axis),s*.081),swing.scale)
 if(shell)hand.lerp(v(.05,1.4,.49*s),shell.size)
 if(free){
   if(punch>.01&&active)contact(hand,.078)
   // Route the guard around the cheek, including during cross-fades.
   const delta=hand.clone().sub(face),distance=delta.length(),clearance=.137+.084*width
   if(distance<clearance){
     if(distance<.02)delta.set(.04,0,s*.06)
     hand.addScaledVector(delta.normalize(),clearance-distance)
   }
   if(s===1){
     const other=limbs[0].joints.hand
     const gap=hand.distanceTo(other)
     if(gap<.157*width)hand.z+=.157*width-gap
   }
 }
 const pole=v(-.41,-1,s*(.49+(k===1?1.8*extension:0)))
 pole.lerp(v(.46,-.45,s*.92),lie)
 pole.lerp(v(-s,-.32,.11),posing)
 pole.lerp(v(.24,-.62,s*.94),grabbing)
 if(flat)pole.lerp(v(-.31,-.245,s),flat)
 if(dive)pole.lerp(v(-.89,.15,s*.63),dive)
 if(swing){
   const load=s*swing.turn
   pole.lerp(v(-.65,-.67+.37*load,s*(.91+.16*load)),swing.scale)
 }
 let elbow=ik(shoulder,hand,pole,.324)
 l.joints={hip,knee,ankle,shoulder,elbow,hand}
 glove.scale.setScalar(seo?1.34:fresh?.82+.19*build:id?1.12:1)
 foot.scale.setScalar(fresh?.85+.15*build:id?1.07:1)
 glove.position.copy(hand);glove.rotation.z=.65-punch*.71
 if(swing)glove.rotation.z+=(.46*swing.axis[1]-.43+.21*s*swing.turn)*swing.scale
 if(s===1&&m.uniform.band.visible){
   segment(m.uniform.band,shoulder.clone().lerp(elbow,.22),shoulder.clone().lerp(elbow,.41),0)
   m.uniform.band.scale.x=m.uniform.band.scale.z=fresh?ratio:bodyRatio
 }
 segment(l.sleeve,shoulder.clone().lerp(elbow,.57),shoulder.clone().lerp(elbow,.62),.003)
 bendSurface(l.arm,seo?strongArm:elbowRows,shoulder,elbow,hand,fresh?build:seo?2.03:id?1.166:1)
 const wristScale=seo?1.48:fresh?build:bodyRatio
 l.wrist.scale.x=l.wrist.scale.z=l.wrap.scale.x=l.wrap.scale.z=wristScale
 segment(l.wrist,elbow.clone().lerp(hand,.54),hand,.008)
 segment(l.wrap,elbow.clone().lerp(hand,.57),elbow.clone().lerp(hand,.64),.003)
 }
 if(!useInk&&renderer)dressSkeleton(m,seo)
 f.reset=false
 }
}
let ink=document.createElement('canvas'),useInk=false
export function graphicLabel(){
 return !renderer||renderer.getContext().isContextLost()?'셀 셰이딩':useInk?'3D로 전환':'셀 셰이딩으로 전환'
}
export function styleSwitch(){
 if(renderer&&!renderer.getContext().isContextLost()){useInk=!useInk;fast=slow=0;quality=1;renderer.shadowMap.enabled=true;manual=true;resize()}
}
let manual=false
export function setup(){
 if(models.length)return
 models=[make(0),make(1)]
 let main=document.querySelector('main')
 main.append(ink)
 try{
   renderer=new T.WebGLRenderer({antialias:true})
   renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap
   main.append(renderer.domElement);ring()
   let gl=renderer.getContext(),ext=gl.getExtension('WEBGL_debug_renderer_info')
   useInk=!!ext&&/swiftshader|llvmpipe|software/i.test(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL))
   renderer.domElement.addEventListener('webglcontextlost',e=>{e.preventDefault();useInk=true;resize()})
 }catch{useInk=true}
 resize()
}
export function resize(){
 const dpi=Math.min(devicePixelRatio||1,1.75,Math.sqrt(2457600/Math.max(1,innerWidth*innerHeight)))
 ink.hidden=!useInk;ink.width=Math.round(innerWidth*dpi);ink.height=Math.round(innerHeight*dpi)
 cam.aspect=innerWidth/Math.max(1,innerHeight);cam.updateProjectionMatrix()
 if(renderer){
   renderer.domElement.hidden=useInk
   renderer.setPixelRatio(Math.min(dpi,1920/innerWidth)*quality);renderer.setSize(innerWidth,innerHeight)
 }
}
let backdrop,arenaColor,below=false,shaftLight,schoolMap,previousRoom
// Both renderers crop the same backplate. A small parallax offset follows the camera.
function schoolView(image,shake){
 if(!image?.naturalWidth)return null
 const aspect=cam.aspect,scale=Math.min(1.12,Math.max(.91,1+(5-zoom)*.055))
 const h=993/scale,w=Math.min(2390,h*aspect)
 const x=(2400-w)*(.5+Math.max(-.48,Math.min(.48,mid*.11-arc*.04+shake*.19)))
 const y=Math.max(0,Math.min(1080-h,620-.59*h+(camHeight-aimY-.38)*56+shake*48))
 return {image,x,y,w,h}
}
// Composite the animated cutaway behind the live rigs in either renderer.
function setStage(cross,press,drawShaft,school){
 if(cross){
   if(!backdrop){
     backdrop=new T.CanvasTexture(document.createElement('canvas'))
     backdrop.colorSpace=T.SRGBColorSpace
     backdrop.generateMipmaps=false;backdrop.minFilter=T.LinearFilter
   }
   const layer=backdrop.image
   const scale=Math.min(1,1600/innerWidth)
   const w=Math.round(innerWidth*scale),h=Math.round(innerHeight*scale)
   if(layer.width!==w||layer.height!==h){layer.width=w;layer.height=h}
   const c=layer.getContext('2d')
   c.setTransform(w/innerWidth,0,0,h/innerHeight,0,0)
   drawShaft(c,press,screen,innerWidth,innerHeight)
   if(!useInk){
     backdrop.needsUpdate=true
     shaftLight??=add(scene,new T.PointLight(0x94dbff,6,5))
     shaftLight.visible=true
     shaftLight.position.set(press.center,1.61-press.depth,1.55)
     shaftLight.color.set([0x99bfff,0x8ce8ff,0xffca85,0xffb29b][press.floor])
     shaftLight.intensity=4.5+press.recoil*6
   }
 }
 const image=school?.image
 if(image&&renderer){
   if(schoolMap?.image!==image){
     schoolMap?.dispose()
     schoolMap=new T.Texture(image)
     schoolMap.colorSpace=T.SRGBColorSpace
     schoolMap.needsUpdate=true
   }
   schoolMap.repeat.set(school.w/2400,school.h/1080)
   schoolMap.offset.set(school.x/2400,1-(school.y+school.h)/1080)
 }
 if(cross!==below||previousRoom!==image){
   arenaColor??=scene.background
   previousRoom=image
   scene.background=cross?backdrop:image?schoolMap:arenaColor
   for(const obj of scene.children){
     if(!obj.isLight&&!models.some(m=>m.root===obj))obj.visible=!cross&&!image
   }
   if(shaftLight)shaftLight.visible=cross
   below=cross
 }
 return cross?backdrop.image:null
}
let sand,shakePhase=0
export function render(players,time,dt,shake,drawShaft,room){
 if(!useInk){
   if(dt>.043)slow++;else slow=Math.max(0,slow-1)
   fast=dt>0&&dt<.020?fast+1:0
   if(fast>180&&quality<1){
     quality=Math.min(1,quality+.14);fast=0
     renderer.shadowMap.enabled=quality>=.86;resize()
   }
   if(slow>13){
     slow=0
     if(quality>.63){quality=Math.max(.62,quality-.19);renderer.shadowMap.enabled=quality>=.8;resize()}
     else if(!manual){useInk=true;resize()}
   }
 }
 const solves=players.map((f,i)=>pose(models[i],f,time,true))
 solves.forEach((solve,i)=>solve(models[1-i]))
 flashes.forEach((o,i)=>o.material.opacity=Math.max(0,sin(time*(3.2+i*.11)+i*34)-.972)*33)
 let [a,b]=players,dist=Math.abs(b.x-a.x),air=Math.max(a.jump||0,b.jump||0)
 let lift=Math.max(a.alt||0,b.alt||0)
 const quake=players.find(f=>f.char===1)?.action
 if(quake?.kind===8)lift=Math.max(lift,.88*sin(pi*Math.min(1,Math.max(0,(quake.t/quake.d-.11)/.56))))
 let pass=Math.max(Math.abs(a.z||0),Math.abs(b.z||0))
 let rush=Math.max(Math.abs(a.run||0),Math.abs(b.run||0))
 let action=players.find(f=>f.action?.kind===4)
 let charge=action?sin(pi*action.action.t/action.action.d):0
 if(a.resetCamera){mid=0;zoom=5.25;arc=0;camHeight=1.45;aimY=1;a.resetCamera=false}
 const follow=(a,b,s)=>a+(b-a)*(1-Math.exp(-s*dt))
 mid=follow(mid,(a.x+b.x)*.5,10)
 let targetZoom=Math.max(4.16+.57*rush+1.81*pass+air*2.2+lift*1.96-.16*charge,(dist+1.94)/(.56*cam.aspect))
 // Pull back as the fighters separate after the bell.
 const endShot=smooth((a.bell||0)/1.65)
 targetZoom+=endShot*.69
 zoom=follow(zoom,targetZoom,targetZoom>zoom?18:5.3)
 camHeight=follow(camHeight,1.38+endShot*.38+.116*sin(time*.95)+pass*2.7+.34*rush-.51*charge+air*.31,9)
 aimY=follow(aimY,1+air*.35+lift*.45-.14*pass,12)
 arc=follow(arc,.38*sin(time*.67)+pass*.95+air*.71+(action?.dir||0)*charge*.78,7)
 const lifting=a.lifting||b.lifting
 if(lifting){
   const w=lifting.arc
   zoom+=w*(Math.max(5.55,4.95/cam.aspect)-zoom)
   aimY+=.37*w
   camHeight+=.74*w
   arc+=w*(a.lifting?a.dir:b.dir)*.64
 }
 // Camera choreography uses batter first and diving fighter second.
 if(b.swing||a.press)[a,b]=[b,a]
 if(a.swing){
   const {t,u,beat,flight,shift}=a.swing
   const mix=smooth((t-.14)/.56),push=smooth((u+.8)/.72),release=smooth(u/.48)
   const framing=Math.max(1,1.57/cam.aspect)
   const next=smooth((t-1.43)/.75),final=smooth((t-3.19)/.79)
   const dolly=(beat===2?.67:.58)*push*(1-release)
   const target=3.98-dolly+flight*5.55
   zoom+=(target*framing-zoom)*mix
   // Track the whole stance. Do not cancel the batter's step with a camera step.
   mid+=(a.x+a.dir*(.83-shift+.10*push*(1-release)+flight*3.62)-mid)*mix
   aimY+=(.972+.093*push*(1-release)+flight*3.63-aimY)*mix
   camHeight+=(.75+1.28*next-1.54*final+.12*dolly+flight*1.8-camHeight)*mix
   arc+=(a.dir*(.64-1.85*smooth((t-1.02)/1.02)+1.91*final-.14*Math.sin(t*2.48))-arc)*mix
 }
 if(b.press){
   const {t,center,cross,depth,air,getUp,recoil}=b.press
   const mix=smooth(t/.61),framing=Math.max(1,1.54/cam.aspect)
   const jolt=shake*(.52+.48*cos(t*87))
   if(!cross){
     mid+=(center-mid)*mix
     const tighten=smooth((t-1.16)/.4)
     zoom+=((4.13+2.84*(b.jump||0)-.08*tighten)*framing-zoom)*mix
     arc+=(b.dir*(.75*sin(t*3.3))-arc)*mix
     aimY+=(.93+.71*(b.jump||0)-.29*tighten-aimY)*mix
     camHeight+=(1.29-.77*(b.jump||0)+.5*tighten-camHeight)*mix
   }else{
     const wide=5.04+1.15*air-.39*recoil-.24*getUp
     zoom=wide*framing
     mid=center-.09*b.dir*air
     aimY=.59-depth-.27*air+.515*getUp+jolt
     camHeight=aimY;arc=0
   }
 }
 const bench=a.bench||b.bench
 if(bench){
   const t=bench.t,d=a.bench?a.dir:b.dir,move=smooth((t-.2)/1.16)
   const close=smooth((t-1.16)/.87)*(1-smooth((t-4.74)/.94))
   const hit=smooth((t-6.72)/.89)
   mid+=(-d*(.88+1.85*close-.91*hit)-mid)*move
   zoom+=((9.94-6.55*close-2.37*hit)*Math.max(1,1.57/cam.aspect)-zoom)*move
   aimY+=(2.63-.116*close-.82*hit-aimY)*move
   camHeight+=(1.4+1.72*close-.36*Math.sin(t*1.2)-camHeight)*move
   arc+=(d*(.55*Math.sin(t*1.7)*(1-close)-close*(2.49+.42*Math.cos(t*1.1)))-arc)*move
 }
 if(a.exam||b.exam){
   const frame=a.exam||b.exam
   aimY+=(1.12-aimY)*frame;arc*=1-frame;camHeight+=(1.4-camHeight)*frame
 }
 const star=players.find(f=>f.champ||f.showtime&&f.char>=6)
 if(star?.champ){
   const t=star.showtime,w=smooth(t/.63),e=(a,b)=>smooth((t-a)/b)
   const fly=e(1.31,.92)*(1-e(5.18,.44)),up=e(4.12,.58)*(1-e(5.18,.48)),win=e(5.84,1.16)
   mid+=(star.dir*(-.19-.16*fly+.41*e(4.54,.54)-.23*win)-mid)*w
   zoom+=(3.94+1.65*fly+.34*up+.67*e(5.12,.32)-.38*win+Math.max(0,1.55-cam.aspect)*2-zoom)*w
   arc+=(star.dir*(.45-.92*sin(t*2.45)*fly-.44*win)-arc)*w
   aimY+=(.94+.36*fly+.10*up-.28*e(5.18,.35)+.43*win-aimY)*w
   camHeight+=(1.22+1.11*fly+.50*sin(star.champ.turn)*fly-1.42*up+.17*win-camHeight)*w
 }else if(star?.lunch){
   const t=star.showtime,w=smooth(t/.68),e=(a,b)=>smooth((t-a)/b)
   const close=1-e(1.54,.69),win=e(4.35,1.1),hit=e(2.58,.69)*(1-e(3.72,.8))
   mid+=(-star.dir*(close+.94*win)-mid)*w
   zoom+=(4.65-2.29*close-1.81*win+hit+Math.max(0,1.5-cam.aspect)*1.5-zoom)*w
   arc+=(star.dir*(.54*close-.48*hit+.42*win)-arc)*w
   aimY+=(1.04+.31*close+.23*win+.33*hit-aimY)*w
   camHeight+=(1.22+.32*close-.54*hit+.22*win-camHeight)*w
 }else if(star?.soccer){
   const t=star.showtime,w=smooth(t/.69),e=(a,b)=>smooth((t-a)/b)
   const focus=e(1.08,.62)*(1-e(2.18,.47)),shot=e(2.28,1.28),win=e(6.64,.6)
   mid+=(star.dir*(-.54+.48*focus+1.68*shot-.48*win)-mid)*w
   zoom+=(4.22-1.58*focus-.81*win+Math.max(0,1.5-cam.aspect)*1.6-zoom)*w
   arc+=(star.dir*(-.24-.54*focus+.57*win)-arc)*w
   aimY+=(1.03-.53*focus+.18*win-aimY)*w
   camHeight+=(1.13-.84*focus-.39*shot+.58*win-camHeight)*w
 }else if(star?.review){
   const {u,replay,flight}=star.review,d=star.dir
   const e=(a,b)=>smooth((u-a)/b),focus=e(0,.74)
   const wide=e(1.65,.66),win=e(6.99,.65)
   const close=focus*(1-wide)
   const center=d*(-1.19*close+.5*sin(Math.PI*flight)-.89*win)
   mid+=(center-mid)*focus
   const distance=(4.58-2.07*close-.83*win-.18*flight)+Math.max(0,1.4-cam.aspect)*(1-flight)*wide*1.25
   zoom+=(distance-zoom)*focus
   arc+=((d*(.64*close+(replay?-.77:.48)*wide*(1-flight)))-arc)*focus
   aimY+=(1.15+.17*close+.07*flight+.09*win-aimY)*focus
   camHeight+=(1.21+.28*close+(replay?.48:-.31)*wide*(1-flight)+.03*flight-camHeight)*focus
 }else if(star){
   const u=star.showtime,w=smooth(u/.85)*(1-smooth((u-4.2)/1.25))
   zoom+=((star.char===8?5.72:star.char===6?5.05:4.78)-zoom)*w
   arc+=(star.dir*1.2*sin(u*1.45)-arc)*w
   aimY+=(1.19-aimY)*w
   camHeight+=(1.22+.72*sin(u*1.78)-camHeight)*w
 }
 shakePhase=(shakePhase+dt*2*pi)% (2*pi)
 const kickX=b.press?.5*sin(67*b.press.t):a.swing?-.4*a.dir:.29*sin(shakePhase*11)+.11*cos(shakePhase*17)
 const kickY=b.press?.28:a.swing?.56:.37*cos(shakePhase*9)+.13*sin(shakePhase*15)
 cam.position.set(mid+arc+shake*kickX,camHeight+shake*kickY,zoom)
 cam.lookAt(mid,aimY,0);cam.updateMatrixWorld()
 const school=b.press?.cross?null:schoolView(room,shake)
 const layer=setStage(!!b.press?.cross,b.press,drawShaft,school)
 if(!useInk&&star?.champ&&!sand){
   const tex=texture(512,512,c=>{
     c.fillStyle='#c99150';c.fillRect(0,0,512,512)
     for(let i=0;i<14500;i++){c.fillStyle=i%2?'#65361732':'#fff9ba4a';c.fillRect(Math.random()*512,Math.random()*512,3,2)}
     c.strokeStyle='#ffe9a4';c.lineWidth=6;c.beginPath();c.arc(256,256,234,0,pi*2);c.stroke()
   })
   sand=mesh(scene,new T.CircleGeometry(2.42,80),new T.MeshBasicMaterial({map:tex}),0,.013,0)
   sand.rotation.x=-pi/2;sand.receiveShadow=true
 }
 if(sand){sand.visible=!!star?.champ;sand.scale.setScalar(smooth((star?.showtime||0)/.62))}
 if(useInk)paint(ink,models,players,time,zoom,mid,shake,screen,camHeight,layer,school)
 else renderer.render(scene,cam)
}
export function screen(x,y,z=0){let pt=v(x,y,z).project(cam);return [(pt.x+1)*innerWidth/2,(1-pt.y)*innerHeight/2]}

export function throwingHand(id=0){
 const hand=models[id].limbs[1].glove.getWorldPosition(v())
 return screen(hand.x,hand.y,hand.z)
}
