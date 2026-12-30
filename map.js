const T=THREE,scene=new T.Scene(),cam=new T.OrthographicCamera(-1,1,1,-1,1,5800),r=new T.WebGLRenderer({antialias:true}),canvas=r.domElement
document.body.prepend(canvas)
canvas.id='map';canvas.setAttribute('role','img');canvas.setAttribute('aria-label','北海艺术设计学院三校区立体地图。拖动平移，滚轮缩放，Q 和 E 旋转，点楼体查看实景。')
r.shadowMap.enabled=true;r.shadowMap.autoUpdate=false;r.shadowMap.type=T.PCFSoftShadowMap
const sun=new T.DirectionalLight(),sky=new T.HemisphereLight(0xe0f4ff,0xffdfca)
scene.add(sun,sky);sun.castShadow=true
Object.assign(sun.shadow.camera,{left:-650,right:650,top:650,bottom:-650,far:2400})
sun.shadow.mapSize.set(2048,2048);sun.shadow.normalBias=.12;sun.shadow.bias=-.000025
const batches=Array.from({length:7},()=>[]),cream=0xffefd5,white=0xfffaf0,road=0x99958a
function box(x,y,z,w,h,d,c,k=0){batches[k].push([x,y,z,w,h,d,c])}
function floor(x,z,w,d,c,y=.1){box(x,y-.1,z,w,.2,d,c)}
let seed=79
function rand(){return (seed=seed*16807%2147483647)/2147483647}
// A separate stream keeps the planting coordinates and window pattern stable.
let detailSeed=138
function detail(){return (detailSeed=detailSeed*16807%2147483647)/2147483647}
const leafPalette=[0x446754,0x588061,0x6c905d,0x7e9e5b,0x97ae65,0xa8b669,0x628c66,0x458062]
function shade(x,z,w,d){box(x,.34,z,w,1,d,0x202d28,5)}
function plant(x,z,a,t){
 const k=detail(),slim=k<.19, radius=a*(slim?.84:1.3),height=a*(slim?2.39:1.24)
 const base=2.25+detail()*1.9,mid=base+height*.83
 const color=leafPalette[Math.min(7,slim?Math.floor(t*2):Math.floor(t*8))]
 shade(x,z,radius*3.7,radius*3.7)
 box(x,mid*.46,z,.36,mid*.92,.36,0x66503d,2)
 box(x,mid,z,radius,height,radius,color,4)
 for(let i=0;i<7;i++){
  let angle=i*2.4+k*8, yy=i/7-.46, rr=radius*(.56+detail()*.22)*(slim?1-yy:1)
  let scale=radius*(.48+detail()*.25)
  box(x+Math.sin(angle)*rr,mid+height*yy,z+Math.cos(angle)*rr,scale,scale*(slim?1.72:1.08),scale,color,6)
 }
 if(k>.6)for(let j=0;j<3;j++)box(x+detail()*4-2,1,z+detail()*4-2,1.45,1.05,1.45,leafPalette[j+1],6)
}
function tree(x,z){if(x>X(508)&&x<X(603)&&z>Z(609)&&z<Z(686))return
 if(x>X(480)&&z>Z(670)&&Math.abs(x-X(748))<49)return
 if(x>X(490)&&z<Z(100))return
 if(x>X(480)&&z>Z(340)&&z<Z(365))return
 if(x<X(460)&&Math.abs(x-X(379))<9&&z>Z(690))return
if(Math.abs(x-X(874))<21&&z>Z(340)&&z<Z(393))return
 if(Math.abs(x-X(748))<13&&z>Z(190)&&z<Z(368))return
 if(Math.abs(x-X(212))<20&&z>Z(661)&&z<Z(702))return;if(Math.hypot(x-X(348),z-Z(563))<15)return;if((Math.abs(x+19)<15&&z<-341)||(Math.abs(z+245)<14&&Math.abs(x-230)<5))return;if(Math.abs(x-217)<49&&z>212)return;if(Math.abs(x-308)<15&&z>6&&z<54)return
 if(z< -338 && Math.abs(x-208)<45)return
 if(z>=-137&&z<-129&&x>253&&x<385)return
 const size=2+rand()*2,t=rand()
 if(typeof westGardensReady!=='undefined'&&westGardensReady){
   for(const [u,v,r] of [[386,356,16],[313,450,11]]){
    let dx=x-X(W(u)),dz=z-Z(U(v)),dist=Math.hypot(dx,dz)
    if(dist<r*1.7+Math.sin(5*Math.atan2(dz,dx))*3+1.7)return
   }
 }
 plant(x,z,size,t)
}
// Rough silhouettes and baked lower-canopy occlusion.
function crown(level){
 let g=new T.IcosahedronGeometry(1,level),p=g.attributes.position,col=[]
 for(let i=0;i<p.count;i++){
  const x=p.getX(i),y=p.getY(i),z=p.getZ(i)
  const hash=Math.sin(Math.round(x*182)+Math.round(y*293)+Math.round(z*354))*43981
  const noise=hash-Math.floor(hash),q=.91+noise*.21
  p.setXYZ(i,x*q,y*q,z*q)
  let v=(.81+.32*y)*(.76+.45*noise)
  col.push(v,v,.93*v+.05)
 }
 g.setAttribute('color',new T.Float32BufferAttribute(col,3))
 return g
}
function block(x,z,w,d,n,vertical=false){
 let h=n*3.25
 const trim=0xe8ddc6,roof=detail()>.5?0x93958d:0xa39e91
 shade(x,z,w+17,d+16)
 floor(x,z,w+6,d+6,0xc0b9a6,.24)
 box(x,h/2,z,w,h,d,detail()>.55?0xe5dac5:0xdcd6c7)
 box(x,.75,z,w+.35,1.35,d+.35,0x867f74)
 box(x,h-.32,z,w+.9,.45,d+.9,0x635f58)
 box(x,h,z,w+1.45,.42,d+1.45,trim)
 box(x,h+.28,z,w-.4,.18,d-.4,roof)
 for(let s of [-1,1]){
  box(x,h+.66,z+s*d/2,w+.6,.76,.48,trim)
  box(x+s*w/2,h+.66,z,.48,.76,d,trim)
  box(x,h+.4,z+s*(d/2-.55),w-.7,.07,.65,0x686961)
 }
 const cap=Math.min(14,w*.34)
 // Parapet flashings, drains and rooftop utility screens.
 for(let u of [-1,1]){
  const edge=x+u*(w/2-1)
  for(let side of [-1,1]){
   box(edge,h*.5,z+side*(d/2+.58),.17,h,.2,0x929590)
   box(edge-u*.36,h*.5,z+side*(d/2+.6),.14,h,.2,0xd9d5c8)
  }
  box(x,h+1.74,z+u*(d*.195+.05),cap*.48,1.2,.15,0x5a6161)
  for(let j=-1;j<=1;j++)box(x,h+1.74+j*.31,z+u*(d*.195+.15),cap*.5,.09,.18,0xb2b2a9)
  box(x,h+1.1,z+u*d*.5,w+1,.13,.65,white)
 }
 for(let u=-w*.38;u<w*.42;u+=8){
  const q=x+u
  box(q,h+.5,z-d*.32,3,.3,1.9,0x656a6a)
  box(q,h+.72,z-d*.32,2.6,.26,1.6,0xbcc6c5)
 }
 for(let side of [-1,1]){
  const front=z+side*(d*.5+.32)
  for(let j=0;j<n;j++){
   box(x,1.57+j*3.25,front,w-3,.09,.15,0x718080)
   box(x+side*(w*.5+.24),1.68+j*3.25,z,.13,.1,d-4,0x324448)
  }
  for(let j=0;j<Math.floor(w/19);j++){
   const u=x-w*.41+j*17
   if(Math.abs(u-x)<5)continue
   for(let k=1;k<n;k+=2){
    box(u,k*3.25+.48,front+side*.2,1.48,.83,.74,0xc7c4b7)
    box(u,k*3.25+.48,front+side*.6,1.06,.5,.12,0x737975)
   }
  }
 }


 box(x,h+1.7,z,cap,2.8,d*.39,trim)
 box(x,h+3.2,z,cap+.6,.34,d*.39+.6,0xbab6a9)
 for(let i=0;i<Math.floor(w/18);i++){
  let u=x-w*.4+i*3.3
  box(u,h+.87,z+d*.31,2.45,1.1,1.74,0xd3d1c6)
  box(u,h+1.45,z+d*.31,.6,.1,.6,0x505b59,2)
 }
 for(let j=1;j<d/6;j++)box(x,h+.39,z-d/2+j*6,w-2,.05,.11,0x777971)
 for(let s of [-1,1]){
 for(let j=0;j<n;j++){
 let y=1.86+j*3.25
 box(x,y,z+s*d/2,w-3,1.93,.4,detail()>.5?0x455760:0x374957)
 box(x+s*w/2,y,z,.4,1.9,d-4,0x485b63)
 box(x,y+.62,z+s*(d/2+.22),w-3,.12,.14,0x243239)
 box(x,y-1,z+s*(d/2+.25),w-2,.16,.74,trim)
 if(n>=6&&w<65)box(x,y-1.19,z+s*(d/2+.38),w-1,.19,1.35,0xc4bdaf)
 for(let i=3;i<w-2;i+=4)if(rand()<.17)box(x-w/2+i,y,z+s*(d/2+.25),2.6,1.65,.2,0xffcc7a,3)
 }
 for(let i=1;i<w;i+=4){
  box(x-w/2+i,h/2,z+s*d/2,vertical?1:.53,h,1.1,trim)
  if(i<w-3)box(x-w/2+i+2,h/2,z+s*(d/2+.23),.105,h,.17,0x827f75)
 }
 for(let i=2;i<d;i+=3.6)box(x+s*w/2,h/2,z-d/2+i,.86,h,.5,trim)
 if(w>30&&n<12){
  box(x,2,z+s*(d/2+.5),7,3.5,.8,0x34474b)
  box(x,4,z+s*(d/2+1.5),10,.52,3.4,trim)
  for(let u of [-4,4])box(x+u,2,z+s*(d/2+2.6),.55,4,.55,trim)
 }
 }
}
function disk(x,z,a,c,y){box(x,y,z,a,.12,a,c,2)}
let southOffset=0
const X=x=>x-540,Z=z=>z-480-southOffset
function pad(x,z,w,d,c=road,y=.15){floor(X(x),Z(z),w,d,c,y)}
function ring(x,z,a,c,y){disk(X(x),Z(z),a,c,y)}
function row(x,z,n,dx,dz){for(let i=0;i<n;i++)tree(X(x+i*dx),Z(z+i*dz))}
const buildings=[]
function register(x,z,w,d,h,name='',pin=0){
 const zone=x<455?'东':z<355?'南':'西'
 const id=zone+String(buildings.filter(b=>b.zone===zone).length+1).padStart(2,'0')
 buildings.push({id,zone,x:X(x),z:z-480,w,d,h,name,pin})
}
function hall(x,z,w,d,n=6){
 block(X(x),Z(z),w,d,n,n>10)
 register(x,z-southOffset,w,d,n*3.25)
}
function wing(x,z,w,d,n){
 block(X(x),Z(z),w,d,n,n>10)
}
// Recessed galleries and projecting balcony rails
function residence(x,z,w,d,n){
 hall(x,z,w,d,n)
 if(southOffset===90 && n===19){
  const front=Z(z-d/2)-2.6
  for(let floor=0;floor<n;floor++){
   const y=floor*3.25
   box(X(x),y+1.7,front,w,2.95,.35,0x455362)
   box(X(x),y+.36,front-.85,w+.4,.72,2.2,white)
   box(X(x),y+1.24,front-1.86,w,.12,.15,0x87949a)
   for(const side of [-1,1]){
    const corner=X(x)+side*(w/2-2)
    box(corner,y+1.84,front-1.76,3.8,2.5,.3,0x85a3b2)
    box(corner,y+1.84,front-2,3.9,.14,.2,white)
    box(corner,y+.72,front-2,4,.29,.38,0x995953)
    for(const dx of [-1.8,0,1.8])box(corner+dx,y+1.84,front-2,.14,2.6,.2,white)
   }
  }
  for(const u of [-.416,-.14,.14,.416])box(X(x)+u*w,n*1.625,front-.86,.8,n*3.25,2.4,cream)
  box(X(x),n*3.25,front-.6,w+.8,.65,3.2,white)
 }
 for(let j=0;j<n;j++){
 const y=j*3.25
 for(let u=-w/2+1.6;u<w/2;u+=3.3){
  box(X(x+u),y+2,Z(z+d/2+1),2.2,2,.28,0x354451)
  box(X(x+u),y+1.34,Z(z+d/2+2.1),.12,.75,.13,0x6b7070)
 }
 box(X(x),y+1.67,Z(z+d/2+2.1),w,.1,.14,0x50575b)
 box(X(x),y+1.6,Z(z+d/2+.65),w-2,2.6,.6,0x514f49)
 box(X(x),y+1,Z(z+d/2+1.9),w,1.12,.45,0xe4dfcf)
 box(X(x),y+.14,Z(z+d/2+1),w+.45,.32,2.5,white)
 }
 for(let u=-w/2;u<=w/2;u+=w/6)box(X(x+u),n*1.625,Z(z+d/2+1),.85,n*3.25,2.8,cream)
 box(X(x),4,Z(z+d/2+3),12,.6,6,0x858582)
 for(let u of [-5,5])box(X(x+u),2,Z(z+d/2+5),.8,4,.8,0x777671)
}
// Three-storey arcade (seven bays, center gable, blind end walls).
function arcade(){
 const x=636,z=322
 register(x,z,18,37,16.35,'三层拱廊楼',19)
 const {p,pane,steps}=elevation(x,z,1),sand=0xe5d3ad,ochre=0xb7a27b
 shade(X(x),Z(z),27,46);pad(x,z,22,41,0xbebdb5,.25)
 p(0,7.65,-2.16,37,15.3,13.58,sand)
 const arch=new T.Shape()
 arch.moveTo(-2.72,2.33);arch.lineTo(-2.72,4.97);arch.lineTo(2.72,4.97);arch.lineTo(2.72,2.33);arch.lineTo(2.18,2.33)
 arch.absarc(0,2.33,2.18,0,Math.PI,false);arch.closePath()
 const arcGeo=new T.ExtrudeGeometry(arch,{depth:.6,bevelEnabled:false,curveSegments:16})
 const paint=new T.MeshLambertMaterial({color:sand})
 for(let j=0;j<3;j++){
  const y=.38+j*4.86
  p(0,y+1.95,4.69,36.8,4.42,.26,0x555359)
  p(0,y,6.94,37.65,.41,5.11,sand)
  p(0,y+.12,9.51,37.68,.19,.21,ochre)
  for(let i=-3;i<=3;i++){
   const a=i*5.25
   if(j===0&&i===0){p(0,2.41,4.86,4.8,4.2,.31,0x606363);continue}
   const mesh=new T.Mesh(arcGeo,paint)
   mesh.rotation.y=Math.PI/2;mesh.position.set(X(x+8.71),y,Z(z-a))
   mesh.castShadow=mesh.receiveShadow=true;scene.add(mesh)
   if(j){
    for(let l=-5;l<=5;l++)p(a+l*.385,y+.69,9.08,.12,1.12,.16,white)
    p(a,y+1.26,9.08,4.63,.16,.31,cream)
   }
  }
  for(let i=-3.5;i<=3.5;i++){
   p(i*5.25,y+1.22,9,.87,2.52,.67,sand)
   p(i*5.25,y+2.34,9.08,1.05,.33,.78,0xf7e9c9)
  }
  const back=elevation(x-8.97,z,3)
  for(let i=-3;i<=3;i++)back.pane(i*5.25,y+2.21,.09,2.51,2.57,3,2)
  for(let k of [-1,1]){
   p(k*18.45,y+2.4,-2,1,4.8,13.5,sand)
   p(k*18.45,y+.08,0,1.39,.35,19.3,ochre)
  }
 }
 roofSlab(x,z,18.6,37.75,15.21,0xccc6b4)
 for(let i=-36;i<=36;i++)p(i*.51,16.03,9.34,.13,1.05,.26,sand)
 p(0,16.64,9.34,38.13,.23,.51,cream)
 p(0,4.61,9.8,6.93,.42,4.45,white)
 for(const k of [-1,1]){
  const roof=new T.Mesh(new T.BoxGeometry(4.7,.23,3.73),new T.MeshLambertMaterial({color:0x908374}))
  roof.rotation.x=k*.33;roof.position.set(X(x+9.8),5.41,Z(z+1.68*k));roof.castShadow=true;scene.add(roof)
 }
 steps(0,10.6,6.5,3)
}
// DJI 0213, 0224–0227 and 0477: a broad five-storey building with twin rooftop cores.
// The principal entrance looks across the lawn toward South 1. Another porch opens toward Jiangsu Road.
function jinshan(){
 const x=536.8,z=140.4,w=39.1,d=48.3,h=26.31
 const warm=0xe8e5d8,mould=0xf4f1e7,metal=0x76797b
 const {p}=elevation(x,z)
 buildingAt(x,z,w,d,h+2.31,'近善楼',18)
 shade(X(x),Z(z),w+15,d+15)
 pad(x,z,w+3.7,d+3.8,0xadafa7,.29)
 p(0,h/2,0,w,h,d,warm)
 p(0,3.31,0,w+.52,6.57,d+.46,0x969692)
 for(const f of [0,1,2,3]){
  const {p,pane,steps,sign}=elevation(x,z,f),a=(f%2?d:w),b=(f%2?w:d)/2
  const bays=f%2?15:13,step=(a-6.2)/bays
  for(let j=0;j<bays;j++){
   const u=(j-(bays-1)/2)*step
   for(let tier=0;tier<5;tier++){
    const y=[3.49,9.15,13.91,18.58,23.58][tier],top=tier===4
    const narrow=Math.abs(j-(bays-1)*.5)===Math.floor(bays*.5)-1
    pane(u,y,b+(tier===0?.31:.08),step*(top?.76:narrow?.42:.64),tier===0?3.93:top?3.55:2.79,2,2,tier===0?0x394651:0x485967,0x252e34)
   }
   if(j!==bays-1)p(u+step*.5,13.89,b+.15,.52,14.4,.29,mould)
  }
  for(let k of [-1,1]){
   p(k*(a/2-.91),13.75,b+.1,1.38,14.73,.43,0xe2dfd3)
   for(let y of [3.42,8.76,13.87,18.74])pane(k*(a/2-1.76),y,b+(y<6?.37:.22),.81,2.5,1,1,0x42505c)
   for(const u of [4.52,10.63,17.91])if(u<a/2-1)p(u*k,3.48,b+.48,.54,6.18,.76,metal)
  }
  for(const [y,c] of [[.68,metal],[6.36,0x858789],[20.79,mould],[25.96,mould]]){
   p(0,y,b+.08,a+1.46,.47,1.46,c)
   p(0,y+.29,b+.15,a+1.74,.12,1.61,0xf2f0e5)
  }
  if(f===1||f===2){
   const pw=f===1?12.91:8.32,q=f===1?5.61:3.66
   p(0,.66,b+q*.5,pw-.8,1.06,q,0xa8a49c)
   p(0,6.4,b+q*.5,pw,.65,q+1.28,0x898883)
   p(0,6.8,b+q*.5,pw+.21,.14,q+1.46,0xb6b2a4)
   p(0,6.01,b+.51*q,pw-.21,.24,q+.67,0x575853)
   for(const k of [-1,1])for(const dx of [.37,.44]){
    p(k*pw*dx,3.61,b+q-.61,.62,5.7,.76,0x767577)
    p(k*pw*dx,3.59,b+q-.21,.26,5.39,.06,0xa9a6a3)
   }
   pane(0,3.31,b+.78,pw*.68,4.3,7,2,0x455460,0x303437)
   steps(0,b+q,pw-1.68,6,.146,.51)
   if(f===1)sign('近 善 楼',0,7.81,b+q+.52,7.39,2.18,'#a07c40')
  }
 }
 roofSlab(x,z,w+.71,d+.78,h,0xcccac0)
 p(-2.3,h+.48,0,19.71,.13,21.26,0xbcbdb6)
 for(const k of [-1,1]){
  plantRoom(x+14.54,z+k*12.34,h+.41,6.21,15.1)
  plantRoom(x+10.72,z+k*10,h+.4,3.54,4.1)
  for(let j=0;j<3;j++)p(5.9,h+.65,k*(21.48+j*.42),18.9,.27,.26,mould)
  coolers(x+8.4,z+k*22.99,h+.42,9)
  pad(566.9,z+k*14,18.84,19.42,0x779450,.37)
  pad(536.66+k*10.62,106.2,16.8,13.11,0x799349,.37)
  for(let j=-1;j<=1;j++)plant(X(563.6),Z(z+k*(14+j*4.62)),1.68+detail()*.59,.39)
  pad(573,z+k*4.85,13.1,2.87,0xa9a99b,.4)
  for(let j=0;j<8;j++){
   p(30.74+j*1.39,.87,k*4.68,.56,.69,1.91,j%3?0xb8c1c3:0x485d6b)
   p(30.74+j*1.39,1.39,k*5.39,.47,.27,.42,0x4b5052)
  }
 }
 pad(567.7,z,25.66,7.38,0xc1bdb1,.32);pad(537,105.8,5.69,16.44,0xc5c3b8,.31)
 p(34.4,1.49,14.2,1.68,2.3,6.2,0xb37b46,1)
 parkBays(504.8,z,16,false);parkBays(x+4.9,169,8,true)
}
function lowAnnex(){
 // The dark roof is east-west. A separate blue canopy runs alongside the road.
 const x=551.37,z=195.47,w=28.35,d=11.23,h=10.74
 buildingAt(x,z,w,d,h+.6,'近善楼旁配套房',28)
 const {p}=elevation(x,z)
 p(0,h/2,0,w,h,d,0xece9de);roofSlab(x,z,w,d,h,0x686a6b)
 shade(X(x),Z(z),35,17)
 const top=new T.Shape()
 top.moveTo(-1.27,0);top.absarc(0,0,1.27,Math.PI,0,true);top.lineTo(-1.27,0)
 const arch=new T.ShapeGeometry(top,14),paint=new T.MeshLambertMaterial({color:0x48545c})
 for(const f of [0,2]){
  const {p}=elevation(x,z,f)
  for(let j=0;j<3;j++){
   const y=.51+j*3.42
   p(0,y,d/2+.05,w+.29,.29,.77,0xf7f5ef)
   for(let l=-3;l<=3;l++){
    p(l*3.88,y+1.23,d/2+.08,2.55,1.58,.21,0x48545c)
    const a=new T.Mesh(arch,paint)
    a.rotation.y=f*Math.PI/2;a.position.set(X(x+(f?-1:1)*l*3.88),y+1.99,Z(z+(f?-1:1)*(d/2+.2)));scene.add(a)
    for(const k of [-1,1])p(l*3.88+k*1.49,y+1.6,d/2+.2,.34,3.1,.47,0xf6f3eb)
    if(j)for(let k=-5;k<=5;k++)p(l*3.88+k*.22,y+.79,d/2+.37,.081,.84,.11,0xe7e4d9)
    p(l*3.88,y+1.14,d/2+.35,2.78,.16,.21,0xf7f7f1)
   }
  }
 }
 for(let f of [1,3])for(let l=-1;l<=1;l++)for(let j=0;j<3;j++)elevation(x,z,f).pane(l*3.19,2.24+j*3.41,w/2+.03,1.88,1.53,2,2)
 shadeRoof(522.4,188.43,19.05,6.42,4.31,0x89c6da)
 pad(522.4,188.4,20.4,7.1,0xaaa99e,.37)
 strip([[551,189],[551,177]],2.37)
 for(let s of [-1,1])treeBand(551+s*3,186,551+s*12,186,3,2.07,.4)
}


// Jiangsu Road entrance. The front reads the school name; the rear reads 圆梦门.
function dreamGate(){
 const x=748,z=83.1,h=5.54
 const portal=new T.Shape();portal.absarc(0,0,10.25,0,Math.PI*2,false)
 const inner=new T.Path();inner.absarc(0,0,6.47,0,Math.PI*2,true);portal.holes.push(inner)
 const mat=new T.MeshLambertMaterial({color:0xf4f2ed})
 const gate=new T.Mesh(new T.ExtrudeGeometry(portal,{depth:4.9,curveSegments:64,bevelThickness:.13,bevelSize:.14,bevelSegments:2}),mat)
 gate.position.set(X(x),h,Z(z)-2.45);gate.castShadow=gate.receiveShadow=true;scene.add(gate)
 for(const k of [-1,1]){
  for(const radius of [6.91,9.93]){
   const t=new T.Mesh(new T.TorusGeometry(radius,.095,6,100),new T.MeshLambertMaterial({color:0xb3b7b8}))
   t.position.set(X(x),h,Z(z+k*2.58));scene.add(t)
  }
  const text=k===-1?'北海艺术设计学院':'圆梦门'
  Array.from(text).forEach((char,i)=>{
   const ang=(i-(text.length-1)/2)*(k<0?.306:.53)
   const a=lettering(char,x+k*8.48*Math.sin(ang),h+8.48*Math.cos(ang),z+k*2.66,1.82,1.98,'#ad2529')
   a.rotation.order='YXZ';a.rotation.y=k<0?Math.PI:0;a.rotation.z=-ang
  })
  const cabin=elevation(x+k*27.61,z)
  cabin.p(0,2.69,0,16.52,5.4,4.5,0xdadcd7)
  for(const dir of [-1,1]){
   const f=elevation(x+k*27.61,z+dir*2.25,dir>0?0:2)
   f.pane(0,2.83,.06,16.22,4.79,10,1,0x43575e)
  }
  cabin.p(-k*1.5,5.9,0,20.62,.92,7.9,0xf6f3ea)
  const brace=new T.Mesh(new T.BoxGeometry(1.14,6.48,5.73),mat)
  brace.position.set(X(x+15.55*k),2.86,Z(z));brace.rotation.z=-k*.45;brace.castShadow=true;scene.add(brace)
 }
 pad(x,z,81,24,0xdad8d0,.32)
 for(let k=-6;k<=6;k++){
  const bollard=new T.Mesh(new T.SphereGeometry(.45,12,8),new T.MeshLambertMaterial({color:0xb8b9b8}))
  bollard.position.set(X(x+3.61*k),.73,Z(z-6.8));bollard.castShadow=true;scene.add(bollard)
 }
 for(let a=495;a<=919;a+=3.6){
  if(Math.abs(a-748)<38||Math.abs(a-657)<14)continue
  box(X(a),.54,Z(71.5),3.61,.88,.48,0xbab8aa)
  for(let i=-2;i<=2;i++)box(X(a+i*.66),1.56,Z(71.5),.087,1.38,.11,0x656869)
  box(X(a),2.27,Z(71.5),3.61,.11,.12,0x676768)
 }
}


// Satellite tracing in local image coordinates, rotated to match the south-up campus guide.
const W=u=>1052-.64*u, U=v=>722-.64*v
function parcel(x,z,w,d,c){
 box(X(x),-6,Z(z),w,11,d,0x75948a);box(X(x),-.25,Z(z),w,.5,d,c)
 for(let s of [-1,1]){
 row(x-w/2+6,z+s*(d/2-6),Math.floor(w/8),8,0)
 row(x+s*(w/2-6),z-d/2+6,Math.floor(d/8),0,8)
 }}
parcel(310,504,300,402,0x718657)
parcel(760,528,538,354,0x7c965d)
function trace(f,g,s){
 return {
 b:(x,y,w,d,n=6)=>hall(f(x),g(y),w*s,d*.64,n),
 p:(x,y,w,d,c=road)=>pad(f(x),g(y),w*s,d*.64,c),
 forest:(x,y,w,d,n)=>{for(let i=0;i<n;i++)tree(X(f(x+w*(rand()-.5))),Z(g(y+d*(rand()-.5))))}
 }}
var westGardensReady=true
const west=trace(W,U,.64)
// DJI 0080, 0136, 0184: faded grass, six curved lanes and a longer sprint straight
const wornGrass={"east":"6666666555555555555555555555555555555555555666666666666665555555555555555555555555555555555556666666666666655555555555555555555555555555555555566666666666666555555555555555555555555555555555555666666666666665555555555555555555555555555555555556666666666666655555555555555555555555555555555555566666666666666555555555555555555555555555555555555666666666666665555555555555555dccb555555555555555566666666666666555555555555ccccccbccbbc555555555555666666666666665555555555ccbbccbbcccccbcc55555555556666666666666655555555cbbccbccccbcccbbcbcc55555555666666666666665555555b8aacccccdcbccdeccccbb55555556666666666666655555544569bcccccbb966a8bcbbbaa55555666666666666665555544788abccbccb8655449ccbbbaa5555666666666666665555455667bbabab977675abcdcbaaaa5555666666666666665554455555755656677bcdcccdcbbbaaa5556666666666666655434554445567679acccccddcbbaabbbb5566666666666666554455543455578899889bcccddcbbbabb556666666666666655555566467768988abddbcbccdddcbaabd5666666666666665786556446666879ababbbbccccddcbbccc5666666666666665766554555568bcd7887acbbbbabeeeedcb566666666666666666976677878a9a8659bcbcbccbcccfeeedc666666666666666ab999b88669a996669acdccccccbefeeffd66666666666666789a9877898998764467ccbcdddccdeeffff666666666666667899b77998888874445accccddddcffffffe6666666666666667aaa87888877764455799cbdeddefffffff66666666666666579bb9867886664455355579cdddffffffff66666666666666576aa87868986654543444579cddffffffff6666666666666645589998898786556544446bcdddefffffff66666666666666854798a87876754455443467bcdeefffffff66666666666666a8556877888555434224437abdeffffdfeff6666666666666689844677886544445215988acdedeffeffff66666666666666989756799a767566535668bcdddeeffcefef66666666666666878656887875655655457babcddfffffefee66666666666666885656666855544555448baccdcffffffffe6666666666666698556765665554555764566aceefdeffffee6666666666666676555444565553343343368abcdcdddeffdd66666666666666675645556665543333336abcdddefeddffde6666666666666647464565545454323322369abbddeedeffee6666666666666645555465534454433332379abccfeeeeffff666666666666664465456555534443542349abbbcddddddefe6666666666666654444555555343444358abbbaacceeedeeee6666666666666644555543545313454468aabbabcddddddefc6666666666666644655555544234453579a9bccccefeeddecc66666666666666565666565544534547799a9cb97accccddde6666666666666655554554543354457898767898877abbcefe6666666666666654455555644344696546998969bbaacc9bff66666666666666455555567445634567579a9baaab9cbc7aff666666666666664556545665443344445787abebbaadcc9eff6666666666666645466656544432233334879abcba9bceffff6666666666666645556554443422223335678aacabadddffff666666666666664455544343322113443226babba9bcfdcfff66666666666666556774554331112344223588abaccbeffffe66666666666666576755455243123344222248aabbaceefecc66666666666666567797765452222343333223699abdfdfecb6666666666666645566655444332455434432279abcffddbdb666666666666665566456644422344554334358999adedcaeb66666666666666686644544444323454454444589abcdededb6666666666666668775554464553355588544358bbbccddeab666666666666665555554445555433347764366779adbeabbb666666666666663465565333466334578786569abcbbbefabc666666666666664555676555566555566588aabaaaaddffcdd666666666666665655676544444434445488bddba9deddfffe66666666666666576756554556555565468dcfecbdecefffff6666666666666668885556456557765347bdeddfcdedccffff666666666666665678667767666886676bb9bcbccbeedfeffe66666666666666566755567777798789657888aeebddcfffff6666666666666656765556778889b999987bacffffffefffff666666666666665675566798a878bb99aadbffffffffeffffe6666666666666657767657999877ab967acacffffffffffdef66666666666666667776667867789a87669acfedffffffdabb666666666666665677866888999abbaa879cfffefffffffeb56666666666666655678897898998877779eeffffffefffffa566666666666666555678a977687987768beefffffeeffddfd566666666666666555777a88889877778789deffffdffeffe556666666666666655877878877866667888adeffbdeddfffe556666666666666655575878997666888789adfefcdeecdec5556666666666666655555679a96677999867beeffdcdeddc55556666666666666655554657b97776877769acceeedcdcc05555666666666666665555556778778787754677adddcddb45555566666666666666555555567787666675455678789bb5555555666666666666665555555577787666556455569abc55555555666666666666665555555555985455665557aaa855555555556666666666666655555555555506655554554055555555555566666666666666555555555555555500005555555555555555666666666666665555555555555555555555555555555555556666666666666655555555555555555555555555555555555566666666666666555555555555555555555555555555555555666666666666665555555555555555555555555555555555556666666666666655555555555555555555555555555555555566666666666666555555555555555555555555555555555555666666666666665555555555555555555555555555555555556666666","west":"6666666555555555555555555555555555555555555666666666666665555555555555555555555555555555555556666666666666655555555555555555555555555555555555566666666666666555555555555555555555555555555555555666666666666665555555555555555555555555555555555556666666666666655555555555555555555555555555555555566666666666666555555555555555555555555555555555555666666666666665555555555555555cded555555555555555566666666666666555555555555dcdefedceeff555555555555666666666666665555555555dffddfdd88966dee55555555556666666666666655555555dfcfdccdca86446b88dd55555555666666666666665555555effeccbcdb987679876ccc55555556666666666666655555bfffefddcdca9a8888789ffbba55555666666666666665555ccbdfffdedbbba9a98588dfffbaa5555666666666666665555ebcbdfecddbabcdb8799afffdd89555566666666666666555e9fecceddcddcadfb9768bdeee827a5556666666666666655d7beeebabfccccaef9a968abda54108a556666666666666655800008cbbccbffdfffecedcb7000001955666666666666665d70000cabbdb9869cc9895578b7000089b5666666666666665968aaabdfffebfbfea88977afff9accfab566666666666666576789aaccdc9ad7ffecaa9bbfffddcefd9566666666666666c6688abcbdd899a9ff8b9bea9fffecddca8a66666666666666967bcabbacaabbd8ca8c86a45bdffcbaa78a666666666666665478bccbcc9b9df7cfda95437ceffeba788b6666666666666664699bdd9aa98afecfdb6757aadefedbba9a66666666666666556999ba9fc78bff7dc78a9eccffeeeb811a666666666666665577a9aaafe95cffa7b7bbbffefffec320176666666666666654678889affe36ffcdd9aa9afacfeb32101a66666666666666335578999fd402df78e8edbdfb179122101b6666666666666633546789afc6a1bf53abddaa98512111100b66666666666666335557787cdbb6afb99cccfbfa461011000c666666666666663346558667acc6b99ccc82ebfd532108611c666666666666664345667768cdd86c7aec32f5c5533228211c66666666666666755469674799a77896da5473aadadb96201c66666666666666a566697877998998a9f65664aaecdb95212c6666666666666674557887777889b779d554769ab86422213b666666666666664466777778678a8757866677aa79b422101b666666666666663366887676578a966766677986444332100b666666666666663256886567679a976666687877554332200b6666666666666612567655689899989876657776444441210b666666666666662154665588999898a987776766343332310a666666666666661156777777878879a779866666442220100a6666666666666615478997766676787666645445442210000a6666666666666637777997767768775687545445433210000a666666666666664677788768976676577544644322331000096666666666666655767a998ac966654666557543335320000a6666666666666645787a99add9556545667676434253210009666666666666664558ed7aaca7555544656586543343210008666666666666664447c96899b75444345666755433332100096666666666666633588a8b78a6755435777785443211521008666666666666663466568fadb8a6534478888545543365100866666666666666446768bfbcaab6545467aa755565345200086666666666666644567aef9789b855549a96545454343200086666666666666645788bed8789b986768a655665543443200766666666666666566aaaec8978a879769965556543366352086666666666666646cf99ecbb76886677ba457443333788951766666666666666248e99bcdca5655669c8546532222899a647666666666666662657677ceda5455679bb84443162046783286666666666666646569a79cc95644569cc985721111112310766666666666666445767679986645667a9765521178620000666666666666666445668668a977755669b9a4c414b76100006666666666666664565565569988754445ccdbea68caa600006666666666666665566765668a876533338ddceb96ba9b6000566666666666666346587565bc876422226eeccb9899aa7410766666666666666445456556ba998852458dca9a78aaa8742186666666666666615656676577678564674565ba679aaa974496666666666666623456676678776545564454bdb987aaba6796666666666666622477656669766665656464bca99889ba65666666666666666335555345797567667765533894655998337666666666666666354444346b75565776745339437615421096666666666666663444433469b656569955445a634553000086666666666666655234543558776767aa55756a75323101005666666666666665643464455886788abc98745a54344210045666666666666665565654467765688879878533444552000756666666666666655554445467645665687666323456653215566666666666666555745465466555655577653345686542355666666666666665556666744566545665676644566685435556666666666666655557664335666668875877666546885555566666666666666555548655677987a997666988454475355556666666666666655555735877666889964668774454555555566666666666666555555538789657764334688535765555555666666666666665555555567667536643334654467555555556666666666666655555555559988763511455656555555555566666666666666555555555555a7434400245255555555555566666666666666555555555555555524225555555555555555666666666666665555555555555555555555555555555555556666666666666655555555555555555555555555555555555566666666666666555555555555555555555555555555555555666666666666665555555555555555555555555555555555556666666666666655555555555555555555555555555555555566666666666666555555555555555555555555555555555555666666666666665555555555555555555555555555555555556666666"}
function track(x,z,r,l,east){
 const board=document.createElement('canvas'),c=board.getContext('2d'),w=2*r+27,h=2*(r+l)+4
 board.width=w*8;board.height=h*8;c.scale(8,8);c.translate(w/2,h/2)
 const loop=t=>{c.beginPath();c.arc(0,-l,t,Math.PI,2*Math.PI);c.arc(0,l,t,0,Math.PI);c.closePath()}
 const step=east?1.08:1.24,a=r-6*step,side=1
 c.fillStyle=east?'#ad5d52':'#864f56';loop(r);c.fill()
 c.fillRect(side*a,-l-18.5,side*(east?9:8)*step,2*l+36.5)
 c.fillRect(a+7.9*step,-12,east?3.5:5.7,24.5)
 c.fillStyle=east?'#9e5747':'#75434c';c.fillRect(a+8.43*step,-9,east?2.7:4.9,18)
 if(east)c.fillRect(-r-2.73,-9.1,3.26,18.2)
 c.strokeStyle=east?'#f1dcce':'#eccdc59c';c.lineWidth=.113
 for(let i=0;i<=6;i++){loop(a+i*step);c.stroke()}
 c.fillStyle='#f5ddca'
 for(let i=0;i<=8;i++)c.fillRect(side*(a+i*step),-l-18,.11,2*l+36)
 for(let t of [-l-15,l+12])c.fillRect(side*a,t,side*8*step,.18)
 c.save();loop(a);c.clip();c.fillStyle=east?'#a49f72':'#a7a080';c.fillRect(-r,-h/2,w,h)
 const patch=document.createElement('canvas');patch.width=50;patch.height=92
 const ctx=patch.getContext('2d'),fieldData=wornGrass[east?'east':'west']
 const tones=east?[[189,165,119],[117,140,82]]:[[173,163,135],[110,98,77]]
 for(let v=0;v<92;v++)for(let u=0;u<50;u++){
  const t=parseInt(fieldData[u+v*50],16)/15
  const rgb=tones[0].map((b,i)=>Math.round(b+(tones[1][i]-b)*t))
  ctx.fillStyle='rgb('+rgb.join(',')+')';ctx.fillRect(u,v,1,1)
 }
 c.imageSmoothingEnabled=true;c.drawImage(patch,-50,-92,100,184)
 let seed=810
 const noise=()=> (seed=seed*16807%2147483647)/2147483647
 for(let i=0;i<6500;i++){
  c.fillStyle=noise()>.5?'#ead6a314':east?'#74834315':'#675b4916'
  c.beginPath();c.ellipse((noise()-.5)*2*r,(noise()-.5)*h,.28+noise()*2.4,.35+noise()*1.56,noise()*3,0,Math.PI*2);c.fill()
 }
 if(!east){
  c.fillStyle='#694e49';c.fillRect(-31.1,-l-8,61.1,1.29)
  for(let k of [-1,1]){c.fillStyle='#eee0bd';c.fillRect(k*29-4,-l-9,8,3.8)}
  for(let j=-1;j<=1;j++){c.beginPath();c.arc(j*21,l+9,1.1,0,7);c.fillStyle='#78595a';c.fill();c.stroke()}
 }
 c.restore()
 const tex=new T.CanvasTexture(board);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4
 const field=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshLambertMaterial({map:tex,alphaTest:.4}))
 field.rotation.x=-Math.PI/2;field.position.set(X(x),.58,Z(z));field.receiveShadow=true;scene.add(field)
 for(const k of [-1,1]){
  const v=z+k*(east?50.7:43.2)
  for(const j of [-1,1]){
   box(X(x+4*j),2,Z(v),.16,2.8,.16,white)
   box(X(x+4*j),.74,Z(v+k),.13,.16,2,white)
  }
  box(X(x),3.4,Z(v),8.15,.16,.16,white)
  box(X(x),.74,Z(v+k*2),8,.14,.12,white)
  for(let j=-8;j<=8;j++)box(X(x+j*.5),2.02,Z(v+k*1.31),.026,2.63,.028,0xe8e3c9)
  for(let j=1;j<6;j++)box(X(x),.75+j*.43,Z(v+k*1.31),8,.028,.026,0xf2ead2)
  for(const s of [-1,1])box(X(x+4*s),3.38,Z(v+k*.71),.07,.073,1.57,white)
  box(X(x),3.37,Z(v+k*1.36),8.11,.075,.07,white)
 }
}
track(312.12,458.9,43.91,40.91,true)
track(668.94,475.66,43.59,42.1,false)
// V20. Keep the original building IDs while fitting each measured group to its new footprint.
// x increases to campus west. z increases along the avenue towards the north gate.
function fitGroup(fn,oldX,oldZ,cx,cz,sw=1,sd=1,sh=1){
 const before=batches.map(b=>b.length),start=scene.children.length,nb=buildings.length
 fn()
 const dx=X(cx)-X(oldX)*sw,dz=Z(cz)-Z(oldZ)*sd
 batches.forEach((a,k)=>{
  for(let i=before[k];i<a.length;i++){
   const item=a[i]
   item[0]=item[0]*sw+dx;item[2]=item[2]*sd+dz;item[3]*=sw;item[5]*=sd
   if(k!==5&&item[1]>.36){item[1]*=sh;item[4]*=sh}
  }
 })
 const matrix=new T.Matrix4().makeScale(sw,sh,sd).setPosition(dx,0,dz)
 for(const obj of scene.children.slice(start))obj.applyMatrix4(matrix)
 for(const b of buildings.slice(nb)){
  b.x=b.x*sw+dx;b.z=b.z*sd+dz;b.w*=sw;b.d*=sd;b.h*=sh
 }
}
// Shared strip and planting helpers. Do not seed trees across the lanes.
function strip(points,w,c=0xbebbb1,y=.31){
 for(let i=1;i<points.length;i++){
  const [ax,az]=points[i-1],[bx,bz]=points[i]
  if(ax===bx||az===bz)pad((ax+bx)/2,(az+bz)/2,Math.abs(bx-ax)+w,Math.abs(bz-az)+w,c,y)
  else{
   const len=Math.hypot(bx-ax,bz-az)
   for(let j=0;j<=Math.ceil(len*1.32);j++){const t=j/Math.ceil(len*1.32);ring(ax+t*(bx-ax),az+t*(bz-az),w/2,c,y-.05)}
  }
 }
}
function treeBand(x1,z1,x2,z2,gap=6,r=3.3,drift=1){
 const count=Math.max(1,Math.round(Math.hypot(x1-x2,z1-z2)/gap))
 for(let j=0;j<=count;j++){
  const t=j/count
  plant(X(x1+t*(x2-x1)+(detail()-.5)*drift),Z(z1+t*(z2-z1)+(detail()-.5)*drift),r*(.79+.4*detail()),detail()*.73)
 }
}
function groveRect(x1,z1,x2,z2,spacing=6.6,r=3.65,skip){
 for(let z=z1;z<=z2;z+=spacing)for(let x=x1;x<=x2;x+=spacing){
  const a=x+(detail()-.45)*spacing*.82,b=z+(detail()-.5)*spacing*.83
  if(!skip||!skip(a,b))plant(X(a),Z(b),r*(.78+.39*detail()),detail()*.79)
 }
}
function shadeRoof(x,z,w,d,H,c=0x718fa2,axis=false){
 const {p}=elevation(x,z)
 p(0,H,0,w,.32,d,c)
 for(let j=-w/2+.65;j<w/2;j+=1.8)p(j,H+.17,0,.085,.08,d,0xb3c9ce)
 const m=Math.max(1,Math.round((axis?d:w)/5))
 for(let k=0;k<=m;k++)for(let s of [-1,1])p(w*(axis?s*.47:k/m-.5),H/2,d*(axis?k/m-.5:s*.47),.22,H,.22,0x777f7e)
}
function lampLine(x,z,count,du,dv){
 for(let j=0;j<count;j++){
  const a=X(x+du*j),b=Z(z+dv*j)
  box(a,2.75,b,.132,5.1,.132,0x626d70,2)
  box(a,5.17,b,.7,.08,.7,0x555b5e,2)
  box(a,5.05,b,.51,.21,.51,0xffebbf,3)
 }
}
function parkBays(x,z,n,alongX,side=1){
 const {p}=elevation(x,z,alongX?0:1)
 p(0,.296,0,2.72*n+.8,.16,5.55,0x9d9e98)
 for(let i=0;i<=n;i++){
  const a=(i-n/2)*2.72
  p(a,.388,0,.086,.035,5.36,0xece9d9)
  if(i===n||detail()<.42)continue
  const u=a+1.36,y=1.05,c=[0xf1eee6,0x414b55,0x575f66,0xc0c5c6,0xdfe3dd,0x8a5048][Math.floor(6*detail())]
  p(u,y,0,1.81,.72,4.19,c);p(u,1.56,-.11*side,1.69,.49,2.73,0x4c5e68);p(u,1.85,-.15*side,1.62,.18,1.92,c)
  for(const k of [-1,1])for(const j of [-1,1])p(u+.83*k,.73,1.39*j,.23,.73,.71,0x303839)
 }
}
function scoreBoard(x,z,w,h,face){
 const {p}=elevation(x,z,face)
 for(const s of [-1,1]){
  p(s*w*.33,.76,0,1.48,1.09,1.69,0x999a95)
  p(s*w*.33,2.68,0,.56,4.63,.59,0x637071)
 }
 p(0,h*.5+2.56,0,w,h,.79,0x373e42)
 p(0,h*.5+2.56,.42,w-.57,h-.53,.11,0x252f37)
 p(0,h+2.56,0,w+.34,.22,1.08,0x707679)
 for(let j=0;j<6;j++)p(0,2.9+j*(h-.74)/5,-.48,w-.24,.105,.16,0x69737b)
 for(let j=-3;j<=3;j++)p(w*.127*j,h/2+2.5,-.51,.13,h,.17,0x767e84)
}
// A single registration pass keeps saved annotation codes stable even for new ancillary buildings.
function buildingAt(x,z,w,d,h,label,pin=0){register(x,z,w,d,h,label,pin);return buildings.at(-1)}

// East. Layout sampled in strips 0240–0283. Short and long dormitories have different roof plans.
const eastWalks=[
 [411,477,4.8,259],[447.9,484,4,265],[394,540,40,5.83],[390,375,44,4.55],
 [372,579,5.19,78],[309,552,120,5],[310,586,4,41],[288,360,245,6],
 [256,455,4.1,182],[197,470,4,180],[225,547,141,5],[177,515,5,337],
 [216,560,79,5.5],[218,617,82,5.6],[253,590,4,68],[253,661,4,89],
 [328,627,153,6.2],[379,661,6.4,85],[284,610,65,5],[423,623,42,6.2],
 [319,581,4.8,61],[411,616,4.9,25],[372,618,5,18],[253,622,5,13],[256,548,4.2,15],[389,627,50,5.6],[411,360,5,8],[333,610,80,4.64],[338,653,58,4.7],[304,698,299,5]
]
for(const [x,z,w,d] of eastWalks){
 pad(x,z,w+.59,d+.59,0xd0cec0,.234)
 pad(x,z,w,d,0xa9aea4,.25)
}
for(const z of [370,403,437,470,502,534]){
 pad(226,z,57,3.25,0xb7bbac,.29)
 if(z!==370)treeBand(202,z-4,247,z-4,6.5,3.94)
}
for(const z of [351,382,412,442,472,503,532,562,590,617]){
 pad(430,z,39.3,3.47,0xb7bcae,.29)
 if(z<600)treeBand(416,z-4.9,445,z-4.9,6.12,3.24)
}
function hardCourt(x,z,w,d,turn=false,blue=false,hoops=false){
 const cn=document.createElement('canvas');cn.width=320;cn.height=608
 const ctx=cn.getContext('2d');ctx.scale(20,20);ctx.translate(8,15.2)
 ctx.fillStyle=blue?'#219fc3':'#acafa7';ctx.fillRect(-8,-15.2,16,30.4)
 ctx.lineWidth=.098;ctx.strokeStyle=blue?'#e9faf9':'#edead8'
 ctx.strokeRect(-7.28,-13.74,14.56,27.48)
 const line=(a,b,u,v)=>{ctx.beginPath();ctx.moveTo(a,b);ctx.lineTo(u,v);ctx.stroke()}
 const arc=(x,z,r,a=0,b=2*Math.PI)=>{ctx.beginPath();ctx.arc(x,z,r,a,b);ctx.stroke()}
 line(-7.28,0,7.28,0)
 if(hoops)arc(0,0,1.86)
 for(let j=0;j<2;j++){
  ctx.rotate(Math.PI)
  if(hoops){
   ctx.strokeRect(-2.38,-13.74,4.76,5.73);arc(0,-8.01,1.76);arc(0,-12,6.42,.08,Math.PI-.08)
  }else{
   line(-7.28,-4.3,7.28,-4.3);line(-6.61,-12.2,6.61,-12.2)
   line(-6.61,-13.74,-6.61,13.74);line(0,-4.3,0,-12.2)
  }
 }
 const tex=new T.CanvasTexture(cn);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4
 const m=new T.Mesh(new T.PlaneGeometry(w,d),new T.MeshLambertMaterial({map:tex}));m.rotation.order='YXZ'
 m.rotation.set(-Math.PI/2,turn?Math.PI/2:0,0);m.position.set(X(x),.638,Z(z));m.receiveShadow=true;scene.add(m)
 const {p}=elevation(x,z,turn?1:0)
 p(0,.41,0,w+1.1,.34,d+1.5,blue?0x3d8e9f:0x9ca49b)
 for(const s of [-1,1]){
  if(hoops){
   p(0,2.3,s*(d/2-.1),.137,3.45,.137,0x355b60)
   p(0,3.8,s*(d/2-.86),.14,.15,1.71,0x355b60)
   p(0,4.04,s*(d/2-1.66),1.8,1.04,.1,0xe2e4d9)
   p(0,3.7,s*(d/2-1.95),.57,.085,.59,0xba5844)
  }else p(s*(w/2-.34),1.88,0,.11,2.61,.11,0x475e64)
 }
 if(!hoops)for(let j=0;j<3;j++)p(0,3.04-.26*j,0,w-.62,.04,.036,j?0x6f8077:0xe6e3dc)
}
// The blue court and adjacent concrete courts have different orientations.
hardCourt(386.2,431.6,15.5,31.8,true,true,true)
hardCourt(386.2,452.5,16.6,31.8,true,false,true)
for(const x of [378.2,395.1])for(const z of [475.6,493.3])hardCourt(x,z,14.8,15.6)
scoreBoard(261.9,457.7,16.5,7.32,1)
for(let k of [-1,1])lampLine(262,457.7+k*10.6,1,0,0)
for(let k=0;k<8;k++)box(X(261.7),1.8,Z(450.5+2*k),.63,2.5,.89,0x6e874d,6)

// The nine short dormitories have a central cream stair strip on the gable ends.
// The five longer dormitories have an open crown, projecting stair towers and dark roofs.
function eastDorm(x,z,long,index){
 const w=long?48.6:28.4,d=long?12.65:12.95,n=long?7:6,S=long?3.25:3.06,h=n*S+.62
 const whiteWall=0xeeeFEB, buff=long?0xd9b999:0xd9b4ac
 const {p}=elevation(x,z)
 shade(X(x),Z(z),w+12,d+13)
 pad(x,z,w+4,d+5,0xc6c3b7,.27)
 p(0,h/2,0,w,h,d-.46,whiteWall)
 p(0,.6,0,w+.08,1.1,d-.4,0x9ca6a4)
 const stone=long?0x5f6267:[0x5d6065,0x65696b,0xcccac1,0x606368,0xc0c1bd,0x666970,0xd0cec6,0x706d6e,0xbdbebb][8-index]
 roofSlab(x,z,w,d,h,stone)
 for(const face of [0,2]){
  const {p,pane}=elevation(x,z,face),b=d/2-.13,s=face===0?1:-1,m=long?12:7,col=w/m
  const bay=long?(face===2?[-15.48,15.48]:[-19,-9,0,9,19]):[0]
  for(let i=0;i<n;i++){
   const y=.46+S*i
   p(0,y,b+.81,w+.06,.26,1.99,0xe1e1db)
   p(0,y+1.07,b+1.72,w,.91,.13,long?0xd7d7ce:buff)
   p(0,y+1.59,b+1.75,w,.087,.15,0x637479)
   for(let j=0;j<m;j++){
    const u=-w/2+(j+.5)*col
    p(u,y+1.38,b-.03,col*.75,2.36,.12,(j+i+index)%7===0?0x78848a:0x405563)
    p(u,y+1.45,b+.1,.105,2.39,.1,0xb0b4b0)
    if(j%2===0||long)p(u-col*.485,y+1.83,b+.74,.23,2.91,1.84,whiteWall)
    if((3*j+2*i+index)%5===0){
     p(u+.56,y+1.76,b+1.38,1.15,.16,.14,0x595f69)
     p(u+.41,y+1.46,b+1.36,.61,.61,.12,[0xb36155,0x4c647d,0x76909a,0xdacdbd][(i+j)%4])
    }
   }
   for(let k=0;k<=m;k++)p((k-m/2)*col,y+1.39,b+1.76,.081,.71,.12,0x788485)
  }
  p(0,h-.04,b+.7,w+.14,.29,2.05,0xf4f1e7)
  if(long){
   for(const a of bay){
    if(face===2){
     p(a,h*.51,b+1.09,4.14,h*1.02,2.32,whiteWall)
     for(let j=0;j<n;j++)pane(a,2.39+j*S,b+2.3,2.85,1.78,3,1,0x637279,0xcecfc7)
    }
    const width=face===2?3.97:2.91
    for(let s of [-1,1])p(a+s*width*.5,h-.81,b+1.78,.49,7.88,.54,buff)
    for(let y of [-3,-.1,3.02])p(a,h+y,b+1.78,width+.4,.4,.57,buff)
    p(a,h+3.02,b+.86,width+.32,.38,2.05,buff)
   }
  }else{
   p(0,h/2,b+.52,3.2,h,1.86,whiteWall)
   for(let i=0;i<n;i++)pane(0,2.46+i*S,b+1.54,2.24,1.86,2,1,0x7f8e92,0xe6e5de)
   for(let j of [-1,1])p(j*9.77,h/2,b+1.6,.42,h,.52,whiteWall)
  }
 }
 for(const face of [1,3]){
  const {p,pane}=elevation(x,z,face),b=w/2
  p(0,h/2,b+.11,d+.09,h,.37,0xf6f5ef)
  p(0,h/2,b+.33,long?3.24:1.71,h,.19,long?0xe4d8c9:0xc7bcb2)
  for(let i=0;i<n;i++){
   pane(0,2.61+S*i,b+.48,long?1.32:1.07,1.58,2,1,0x536572,0xdfe0d9)
   if(long)p(-4.7,i*S+2.63,b+.34,1.65,1.6,.13,0xa9b1b2)
   if(!long&&face===3)p(4.3,i*S+2.48,b+.34,1.58,1.53,.13,0x879ea4)
  }
  if(long){
   for(let s of [-1,1])p(s*1.63,h-.8,b+.61,.41,7.83,.63,0xdab995)
   for(let y of [-4.59,-.23,2.96])p(0,h+y,b+.62,3.63,.49,.69,0xdab995)
   p(0,h+3.04,b-.18,3.7,.4,2.3,0xe4c5a6)
  }else{
   p(0,h-.21,b+.63,1.67,1.68,.22,0xbb3933)
   p(0,h-.21,b+.755,.38,.93,.03,0xeaddca)
  }
 }
 for(let u of long?[-15.38,15.38]:[0]){
  p(u,h+1.45,-1.8,long?4.11:3.84,2.29,long?8.81:6.61,0xe0dfda)
  p(u,h+2.7,-1.8,long?4.51:4.21,.28,long?9.21:7,white)
  p(u,h+2.87,-1.8,long?3.87:3.6,.16,long?8.56:6.42,stone)
  if(long)for(const j of [-1,1])p(u+j*2,h+3.25,-1.8,.23,1,8.99,0xe6e0d3)
 }
 if(!long&&([0,1,3,5,7].includes(8-index))){
  for(const k of [-1,1])for(let i=0;i<4;i++)for(let j=-1;j<2;j++){
   p(k*(4.81+1.95*i),h+.93,-.74+j*2.91,1.76,.21,2.69,0x627684)
   p(k*(4.81+1.95*i),h+1.09,.61+j*2.91,1.81,.26,.23,0xadbfbd)
  }
 }
 register(x,z,w+.72,d+3.95,h)
 const main=buildings.at(-1)
 main.name='东区宿舍 '+main.id
 if(!long&&index<8){
  register(x+w/2-1.35,z,3.21,d, h)
  buildings.at(-1).parentId=main.id
 }
}

function eastRow(i){eastDorm(432.61,[601.42,574.46,545.26,514.83,485.72,456.89,426.25,397.51,366.6][i],false,i)}
for(let i=0;i<8;i++)eastRow(i)
for(const [i,z] of [516.27,485.12,453.37,421.44,385.85].entries())eastDorm(226.4,z,true,i)
// Open galleries use the column spacing and number of storeys visible at ground level.
function eastGallery(x,z,w,d,n,face,entrance=0,terrace=0xb2b1ac){
 const h=.77+n*3.79,wall=0xf1e6ce
 const {p,pane,steps}=elevation(x,z,face)
 const width=face%2?d:w,depth=face%2?w:d, m=Math.max(3,Math.round(width/4.95)),span=width/m,b=depth/2
 shade(X(x),Z(z),w+8,d+8)
 pad(x,z,w+2.1,d+2.1,0xb8b4a7,.29)
 p(0,h/2,-1.55,width,h,depth-3.11,wall)
 const back=elevation(x,z,(face+2)%4)
 for(let j=0;j<n;j++){
  const y=.68+j*3.79
  p(0,y,b-1.28,width+.02,.4,3.73,0xefe6d2)
  p(0,y-.13,b+.37,width+.09,.33,.42,0x9c9c92)
  p(0,y+.11,b+.4,width+.15,.15,.56,white)
  if(j){
   p(0,y+1.29,b+.04,width,.13,.14,0x606f72)
   p(0,y+.39,b+.04,width,.48,.13,0xe9dfc6)
  }
  for(let i=0;i<m;i++){
   const u=span*(i+.5-m/2),door=j===0&&i>m*.3-1&&i<m*.7
   pane(u,y+(door?1.52:2.04),b-3.06,span*.79,door?2.89:1.92,4,2,0x60605a,0xe4d9bc)
   back.pane(u,y+2.01,b+.03,span*.69,1.97,3,2,0x536871,0xffedd4)
   if(j)for(let q=-5;q<=5;q++)p(u+span*q/12,y+.9,b+.04,.052,.71,.064,0x858581)
  }
 }
 for(let i=0;i<=m;i++){
  const u=(i-m/2)*span
  p(u,h*.5,b+.04,.51,h,.61,white)
  p(u,.7,b+.04,.65,1.04,.77,0xc1bbad)
 }
 p(0,h-.3,b+.17,width+.59,.47,.97,0xe5e4d5)
 p(0,h+.24,b+.39,width+.79,.19,1.06,white)
 roofSlab(x,z,w,d,h,terrace)
 if(entrance){
  const width=Math.min(19.1,span*4)
  steps(0,b+.84,width+.86,4,.136,.52)
  if(entrance===2){
   for(let j=-2;j<=2;j++){
    const a=j*width/4
    p(a,h/2,b+.72,.69,h,.69,white,2)
    for(const y of [.67,h-.45])p(a,y,b+.72,.94,.46,.94,0xf4ecd9,2)
   }
   p(0,h-.14,b+.45,width+1.43,.76,1.57,0xede9d9)
   p(0,h+.57,b+.56,width+1.61,1.04,1.41,0xe7e0d0)
   p(0,h+1.24,b+.56,width+1.95,.27,1.96,white)
  }else{
   p(0,4.43,b+1.04,width+.7,.25,2.71,0xe1e4d9)
   for(let j of [-1,1])p(j*(width/2-.35),2.25,b+2.18,.23,4.36,.32,0x9dabad)
   p(0,5.42,b+.55,width*.77,.69,.05,0xb84937)
   for(let i=-11;i<=11;i++)p(i*width*.031,5.43,b+.59,.21,.24,.048,0xf5ca7d)
  }
 }
 register(x,z,w,d,h)
}

// Two continuous wings, followed by a four-sided open quadrangle (DJI 0276).
eastGallery(185.1,504,14.91,70.4,4,1,0,0x666967)
eastGallery(185.1,422.1,14.91,72.9,4,1,0,0x696665)
for(const z of [504,422.1])for(const k of [-1,1])plantRoom(184,z+18*k,16.37,4.4,3.4)
eastGallery(215.5,604.15,62,11.6,4,0,1,0xd3d1c6)
eastGallery(215.5,572.45,62,11.6,4,2,0,0xd3d1c6)
eastGallery(239.6,588.3,13.8,20.1,4,1,0,0xd3d1c6)
eastGallery(191.4,588.3,13.8,20.1,4,3,0,0xd3d1c6)
plantRoom(221.9,604.3,16.41,4.61,10.4)
for(let i=0;i<5;i++)for(let j=0;j<2;j++)plant(X(203+i*6.11),Z(585.5+j*6.1),2.71+detail(),.06+detail()*.48)
eastGallery(266.1,661.6,16.9,58.7,5,3,0,0xa4b6bc)
eastGallery(292.9,662.62,36.71,14.9,5,0,0,0xa4b6bc)
plantRoom(267,669,20.06,8,6)
eastGallery(286.24,604.88,53.12,10.6,2,0,2,0x626365)
function eastRedRoof(x,z,w,d,h,flat=0){
 const {p}=elevation(x,z)
 p(0,h/2,0,w,h,d,0xe6d7c1)
 pad(x,z,w+3.7,d+3.7,0xb5b8a6,.24)
 shade(X(x),Z(z),w+9,d+9)
 for(let f=0;f<4;f++){
  const {p,pane}=elevation(x,z,f),b=(f%2?w:d)/2,a=(f%2?d:w),n=Math.round(a/4.2)
  p(0,.49,b,a,.65,.21,0x868883)
  for(let j=0;j<n;j++)pane((j+.5-n/2)*a/n,2.68,b+.06,a/n*.66,2.52,4,2,0x586366,0xe4dcd2)
 }
 if(flat)roofSlab(x,z,w,d,h,0x656362)
 else{
  const along=w>d,wide=along?w:d,span=along?d:w
  for(let k of [-1,1]){
   const plane=new T.Mesh(new T.BoxGeometry(wide+1.3,.25,span*.54+.75),new T.MeshLambertMaterial({color:0xa65255}))
   plane.rotation.order='YXZ';plane.rotation.y=along?0:Math.PI/2;plane.rotation.x=k*.33
   plane.position.set(X(x+(!along?k*span*.255:0)),h+.83,Z(z+(along?k*span*.255:0)))
   plane.castShadow=plane.receiveShadow=true;scene.add(plane)
  }
  p(0,h+.89+span*.085,0,along?w+1.7:.39,.41,along?.39:d+1.7,0x823b3b)
 }
 register(x,z,w,d,h+1.61)
}

eastRedRoof(286.52,567.32,54.24,9.92,4.22)
eastRedRoof(369.41,592.53,10.01,28.46,4.6)
eastRedRoof(345.25,570.32,25.91,12.9,4.56)
for(const k of [-1,1])box(X(379+5.85*k),2.23,Z(701),.59,4.66,.67,0xc1c9c9)
canopy(379,701,13.64,5.39,4.45)
pad(379,702,14.55,12.35,0xc6c4bc,.41)
// East: two-tier pavilion, estimated location. Keep the existing building IDs.
function eastPavilion(){
 const x=X(341),z=Z(604)
 ring(341,604,10,0xceba9d,.55)
 for(let j=0;j<6;j++){
  let a=j*Math.PI/3
  box(x+5*Math.sin(a),4,z+5*Math.cos(a),.52,8,.52,0x993e26,2)
  box(x+3*Math.sin(a),10,z+3*Math.cos(a),.31,5,.31,0xa84220,2)
 }
 for(const [y,r] of [[7.5,8],[12,5.4]]){
  const shape=new T.LatheGeometry([[r,.95],[r*.86,0],[r*.5,.75],[.55,3.4]].map(p=>new T.Vector2(...p)),6)
  const roof=new T.Mesh(shape,new T.MeshLambertMaterial({color:0x373e46,side:T.DoubleSide,flatShading:true}))
  roof.position.set(x,y,z);roof.castShadow=true;scene.add(roof)
  box(x,y-.24,z,r*.78,.35,r*.78,0x893b23,2)
 }
 box(x,15.8,z,.32,2,.32,0x674027,2)
}
eastPavilion()
// Supplementary footprints are appended after V19 primary IDs.
function moreEast(){
 eastGallery(246.4,344.4,62,12.2,3,0,0,0x656768)
 Object.assign(buildings.at(-1),{name:'运动场南侧长廊楼',pin:35})
 shadeRoof(246,352.7,57,3.85,3.41,0x817d73)
 eastRedRoof(366.6,569,13.58,17.7,8.59,1)
 buildings.at(-1).name='红顶配套楼转角'
 plantRoom(368.8,571,9.11,6.3,9.1)
 // Blue shed roofs form a U between the school buildings and the roadside stalls.
 shadeRoof(216.7,686.4,68.5,14.81,5.52,0x4388a7)
 shadeRoof(191.91,649.3,19.11,56.9,5.4,0x6e9abd,true)
 shadeRoof(195.8,659.7,18.39,27.1,5.72,0xe0e6df,true)
 shadeRoof(228.1,629.35,42.82,12.61,4.12,0x6999ad)
 shadeRoof(243.32,650.4,10.71,28.9,4.02,0x97594c,true)
 shadeRoof(218.3,650.71,7.79,36.15,4.12,0x497e9e,true)
 for(let x of [207,228])for(let z of [644,654,664,674]){
   pad(x,z,11.2,8.73,0xbeb4a3,.24)
   box(X(x),1.68,Z(z),8.33,3.33,6.4,0xe3d8be)
   box(X(x),3.44,Z(z),8.73,.23,6.77,0x92634e)
 }
 // Long roadside wing and its covered open frontage, seen in the Changsha flight.
 const {p,pane}=elevation(452.11,482,1)
 const len=239
 p(0,3.8,0,len,7.54,5.56,0xdddcd5)
 for(let k=0;k<58;k++){
  const u=(k-28.5)*4.08
  pane(u,5.36,2.87,2.88,2.29,3,2,0x596b71,0xc8cac4)
  p(u,1.93,2.85,3.39,2.79,.17,0x474e4c)
  p(u,3.58,4.49,4.06,.29,3.69,[0x966b5e,0x71839c,0x99735d,0x835d50][k%4])
  p(u,3.21,6.25,4.02,.6,.14,[0x92503c,0x647676,0x627d7f,0xaa9b76][k%4])
  p(u+1.92,1.96,6.18,.13,3.33,.13,0x4b4e50)
 }
 roofSlab(452.11,482.1,5.64,len,7.52,0x76766f)
 buildingAt(452.11,482.1,5.64,len,8.58,'长沙路沿街楼')
 for(const z of [392,434,471,535,582])coolers(452.82,z,8.03,4,false)
 treeBand(460.8,360,460.8,608,7.25,2.76,.7)
 // Plant bands follow the canopy in the orthogonal flight, leaving access clear.
 for(const x of [259.5,252.4])for(const [a,b] of [[381,443],[471,535]])treeBand(x,a,x,b,5.2,3.7)
 for(const x of [366,404])treeBand(x,382,x,526,5.6,3.3)
 for(const z of [417.7,442.8,463.1,505.4])treeBand(372,z,400,z,5.9,2.84)
 treeBand(388.1,469,388.1,501,5.2,2.28)
 treeBand(276.8,545,340,545,4.5,3.77);treeBand(274,368,341,368,5,3.84)
 treeBand(284,579.8,347,579.8,4.9,3.69);treeBand(250,558,326,558,4.8,3.46)
 treeBand(359,385,359,534,6,3.31)
 treeBand(272,575.3,319,575.3,5.75,3.98)
 // 0241–0246, the shaded lanes along the courts and the arcade.
 const saved=detailSeed
 for(let k of [398.8,408.35,415.27])for(let j=0;j<20;j++){
  const z=369.4+j*11.87
  if(k===398.8&&z>422&&z<502||k>410&&z>533||z>535&&z<545)continue
  plant(X(k+.88*detail()),Z(z+1.51*detail()),3.53+detail()*.96,.11+.55*detail())
 }
 for(const [x,z,w,d] of [[260.7,403,2.5,42],[260.4,509,2.4,40],[368.2,414,3,14],[352.4,532,4,11],[274,549,9,5],[296,550,23,4],[321,550,22,4],[342,543,11,4],[394,518,9,12],[400,550,10,5],[389,586,20,28],[327,578,12,8],[440,624,16,10],[441,655,13,32]]){
  for(let j=0;j<Math.ceil(w*d/19);j++)plant(X(x+(detail()-.5)*w),Z(z+(detail()-.5)*d),3.28+detail()*1.05,.19+detail()*.53)
 }
 for(const z of [437.7,501.3])for(const x of [367,403]){
  box(X(x),5.6,Z(z),.19,10.8,.21,0x6b7778,2)
  box(X(x),10.97,Z(z),.43,.94,2.44,0x738282)
 }
 detailSeed=saved
 // Under the older, close tree cover the exact pavilion footprint is approximate.
 const exclude=(x,z)=>Math.abs(x-286)<15&&z>610&&z<647||Math.hypot(x-341,z-604)<14||Math.abs(x-336)<8&&z>604&&z<625||Math.abs(x-372)<4&&z>605&&z<628||Math.abs(x-378)<5||Math.abs(z-627)<4||Math.abs(z-653)<3||Math.abs(x-373)<4||Math.abs(x-411)<4&&z<609||Math.abs(z-698)<4||Math.abs(z-623)<4&&x>409
 for(const a of [[164,310,206,359],[207,310,291,333],[284,311,402,354],[356,363,404,410],[363,512,407,531],[316,584,357,620],[380,543,406,611],[314,629,453,693],[258,616,311,646],[254,677,310,692],[167,351,189,373]]){
  groveRect(...a,6.2,3.78,exclude)
 }
 for(const [x,z] of [[392,398],[402,381],[372,394],[366,526],[356,358],[321,618],[387,375]])treeBand(x-3,z-3,x+3,z+3,4.22,3.78)
 for(const z of [389,421,453,486,517])for(let j=0;j<7;j++)box(X(202+7*j),1.16,Z(z+10),1.39,1.42,1.22,0x799653,6)
 strip([[342,608],[342,618],[372,618]],3.25)
 for(const x of [318,388])lampLine(x,617,7,0,11)
 for(const v of [668.5,677])shadeRoof(443,v,7.7,5.4,3.3,0x438a91)
}


// Campus lanes trace the clear space between canopies in DJI 0287–0404.
// The central avenue, the ring road round the track, and the library walk are separate widths.
const westLanes=[
 [758,599.56,516,8.25],[521.71,478.56,5.35,234.77],[615,480,6.32,231.69],[721,484,6.58,214],
 [488.99,527,3.99,339],[565,441,86,5.18],[569,484.7,93,5.23],[569,516.6,93,5.19],[569,550.26,93,5.07],
 [560,369,123,6.11],[747.92,527,10.3,345],[697,589.1,99,5.26],[569.4,608,138,5.56],
 [594.5,649,6.04,92],[542.2,650,4.69,89],[557.64,662.9,29.46,3.93],
 [665,611.8,139.66,5.12],[732.9,643,5.5,108],[664,679.3,138,5.09],[839.35,685.1,160,5.11],
 [840.67,592.18,152.47,5.5],[838.9,586.8,5.66,35.18],[903.77,484.74,6.19,231.8],[838,578.5,132,4.22],
 [968.65,578.88,123.68,6.6],[967.84,506.38,126.1,6.39],[917.53,433.87,5.22,136.78],[1025.5,470,5.7,214],
 [971.34,365,112.3,6.27],[957.2,404.22,78.6,4.19],[982.5,437.7,76.48,4.52],[957.2,471.21,78.6,4.71],[1017.8,438.2,4.01,132.8],
 [963.5,519.6,5.68,26.11],[912.77,636,4.76,97.1],[910.8,686,6,26],[980,679,129,5],
 [877.83,454.13,4.87,77.4],[889.26,475,29.19,4.64],[836.21,515.57,108.51,4.6]
]
for(const [x,z,w,d] of westLanes){
 const street=Math.min(w,d)>5.77
 pad(x,z,w+.51,d+.51,0xd2d0c3,.233)
 pad(x,z,w,d,street?0x9ea29c:0xaeb1a5,.25)
}
for(const [x,z,w,d] of [[746,600,17,14],[613,600,9,9],[904,600,10,10],[903,506,9,9]])pad(x,z,w,d,0xb8b8ae,.32)
function westPlanting(){
 // Align rows along the track instead of placing trees through roofs or on the playing surface.
 const protectedRects=buildings.filter(b=>b.zone==='西').map(b=>[b.x+540,b.z+480,b.w*.5+2.95,b.d*.5+2.95])
 const block=(x,z)=>{
   if(Math.abs(x-839.55)<11.2&&z>569&&z<603)return true
  if(Math.abs(x-864)<15&&z<387||z>691&&Math.abs(x-748)<46||Math.abs(x-748)<9||x<492||x>1029)return true
  if(Math.hypot(x-668.94,Math.max(0,Math.abs(z-475.66)-42.1))<50.7)return true
  if(x>761&&x<898&&z>383&&z<534)return true
  if(x>994&&x<1015&&[404,471].some(v=>Math.abs(v-z)<12)||x>1018&&z>389&&z<508)return true
  if(x>=914&&x<1020&&z>604&&z<675)return true
  if(z>663&&x<593||x>=932&&x<1015&&z>=516&&z<571)return true
  if(x>766&&x<908&&z>=614&&z<678)return true
  if(x>=495&&x<545&&z>617&&z<650)return true
  if(westLanes.some(([a,b,w,d])=>Math.abs(a-x)<w/2+.71&&Math.abs(b-z)<d/2+.71))return true
  return protectedRects.some(([a,b,w,d])=>Math.abs(a-x)<w&&Math.abs(b-z)<d)
 }
 for(const a of [
  [491,366,744,395],[620,397,741,589],[491,380,615,572],[520,571,610,597],
  [492,604,735,690],[759,548,913,611],[752,359,912,409],[900,365,1024,578],
  [764,682,1023,697],[752,416,772,571],[867,532,908,573],[592,572,725,592]
 ])groveRect(...a,6.12,3.59,block)
 for(const v of [450,480,514,546])treeBand(531,v,605,v,6.8,2.56,.3)
 for(const v of [400,433,467,501])treeBand(v===433?948:926,v,v===501?1017:992,v,6.12,2.55,.51)
 for(const x of [621.2,726.4,736])for(let j=0;j<31;j++){
  const z=383+j*6.47
  if(x>725||z<415||z>535)plant(X(x),Z(z),2.91+detail()*.75,detail()*.58)
 }
 for(const x of [757.3,897.5])treeBand(x,383,x,545,5.8,3.48,.45)
 treeBand(605,604,716,604,6,3.36)
 treeBand(768,606,893,606,6,3.36)
 for(const left of [541,607,839,902])treeBand(left,701,left+39,701,6.7,3.31)
 for(const [x,z,n] of [[737.1,378,16],[758.4,378,16],[903.1,389,14],[618.8,388,14]])lampLine(x,z,n,0,14)
 for(const x of [622.12,722.31])for(const z of [418,473,529]){
  box(X(x),7.72,Z(z),.29,15.1,.31,0x6a7676,2)
  box(X(x),15.18,Z(z),.37,1.53,3.86,0x637478)
  for(let q=-2;q<=2;q++)box(X(x+(x>670?-.19:.19)),15.21,Z(z+q*.73),.28,1.21,.56,0xf8f6dc,3)
 }
 // White railings and light poles visible beyond the turns.
 for(const [x,z] of [[700.4,566.35],[714,386]]){
  pad(x,z,16.58,8.6,0x9e9d94,.32)
  shadeRoof(x,z,15.49,7.67,3.9,0x8a9498)
 }
}
// Construction clearing at the western end of the north frontage.
function westWorks(){
 pad(963.35,637.14,94.7,78,0xbc9d79,.33)
 pad(987.9,639,52.1,57.83,0xc39d7e,.36)
 pad(936.62,636,30.09,51.25,0x98917a,.42)
 for(let j=0;j<9;j++){
  const t=j*Math.PI/4.5
  box(X(936+Math.cos(t)*10.23),1.3,Z(636+24*Math.sin(t)),7+detail()*4,1+detail()*2,7+detail()*3,0xafa892,1)
 }
 for(let s of [-1,1]){
  for(let j=0;j<18;j++){
   const x=922+j*4.98
   if(s===1&&x>961&&x<978)continue
   box(X(x),1.29,Z(637+s*37.4),4.92,2.13,.19,0xc0c4b9)
  }
  box(X(963+s*45),1.28,Z(637),.19,2.17,75,0xb7c4bc)
 }
 for(let k of [-1,1])for(let n=0;n<5;n++){
  box(X(980.21+5.6*n),.55,Z(652+9.49*k),4.9,.69,4.8,0xaa8b71)
  box(X(980.21+5.6*n),1.34,Z(652+9.49*k),.77,2.41,.79,0x7e8175)
 }
 for(let i=0;i<22;i++)box(X(963+detail()*29),.6,Z(625+detail()*7),3.45,.38,.18,0x928168)
 for(let i=0;i<3;i++)shadeRoof(996+5.1*i,666,4.9,8.2,3.52,0xc1d6da)
 strip([[971,675],[971,657],[954,657],[954,608],[922,608]],5.4,0xb6a697,.42)
 treeBand(918,604,918,665,7,3.69,1)
}


// 西区沿街群楼。以 DJI 0434 的屋面和门厅为准，保留西 01–07 的原中心及编号。
function schoolBlock(x,z,w,d,n,style,caption=''){
 const H=n*3.35,wall=0xf1eee4,trim=0xfffcf3,roof=0xa9a59c,steel=0x78858a
 const part=(u,y,v,a,b,c,col,k=0)=>box(X(x)+u,y,Z(z)+v,a,b,c,col,k)
 const lib=style==='library',art=style==='art',wing=style==='wing'
 const long=w>d
 register(x,z,w,d,H+.9,caption)
 shade(X(x),Z(z),w+19,d+20)
 pad(x,z,w+5,d+5,0xc9c4b7,.22)
 part(0,H/2,0,w,H,d,wall)
 part(0,.52,0,w+.3,.66,d+.3,0x949691)
 part(0,H-.18,0,w+.6,.22,d+.6,0xc2bdb0)
 part(0,H+.04,0,w+.96,.29,d+.96,trim)
 part(0,H+.22,0,w-.4,.15,d-.4,roof)
 for(let side of [-1,1]){
  part(0,H+.56,side*d/2,w+.4,.78,.36,wall)
  part(side*w/2,H+.56,0,.36,.78,d,wall)
  part(0,H+.96,side*d/2,w+.54,.08,.50,trim)
  part(side*w/2,H+.96,0,.50,.08,d,trim)
 }
 for(let i=-w/2+6;i<w/2-1;i+=6)part(i,H+.302,0,.05,.02,d-.5,0x898b86)
 for(let j=-d/2+6;j<d/2-1;j+=6)part(0,H+.301,j,w-.5,.02,.05,0x898b86)
 // Turn the four elevations independently; stair towers and external galleries break the rhythm.
 for(const end of [false,true])for(const side of [-1,1]){
  const span=end?d:w,front=(end?w:d)/2
  const tile=(u,y,v,a,b,c,col,k=0)=>end?part(side*(front+v),y,u,c,b,a,col,k):part(u,y,side*(front+v),a,b,c,col,k)
  const bays=end?(art?1:Math.max(3,Math.round(span/4.1))):lib?15:art?13:Math.round(span/(wing?5.4:5.25))
  const spacing=(span-1.6)/bays
  const gallery=(style==='gongde'&&side<0&&!end)||(style==='court'&&side>0&&!end)||(wing&&end)
  for(let level=0;level<n;level++){
   const y=level*3.35+1.82
   if(gallery){
    tile(0,y,.07,span-1,2.66,.2,0x536366)
    tile(0,y-1.50,.98,span+.1,.27,2.2,trim)
    tile(0,y-1.13,1.93,span-.2,.54,.17,wall)
    tile(0,y-.62,1.94,span,.085,.14,0x606966)
   }
   if(art&&end)tile(0,y+1.31,.07,span,.24,.42,trim)
   for(let j=0;j<bays;j++){
    const u=(j-(bays-1)/2)*spacing
    if(!end&&((art&&side<0&&Math.abs(u)<12)||(lib&&Math.abs(u)<7.8)))continue
    const bw=art&&end?2.8:(spacing*(gallery?.65:lib?.89:art?.64:.74)),bh=lib?2.56:art?1.88:2.08
    const pick=(j*7+level*11+(side+1)*5)%13
    const curtain=lib&&level>=3&&pick<6
    const tint=curtain?(pick%3?0x965358:0x844950):lib?0x84969a:art?0x839698:[0x687885,0x546773,0x756975,0x685b66,0x7c898c][pick%5]
    tile(u,y,.042,bw+.19,bh+.19,.15,0x394751)
    tile(u,y,.135,bw,bh,.105,tint)
    tile(u,y-bh*.5-.075,.165,bw+.36,.14,.47,trim)
    tile(u,y+bh*.16,.20,bw,.075,.09,steel)
    const panels=lib?5:3
    for(let k=1;k<panels;k++)tile(u+bw*(k/panels-.5),y,.204,.085,bh,.075,steel)
    if(pick===6||pick===1)tile(u+bw*.23,y-.05,.197,bw*.40,bh*.81,.04,0xf4b873,3)
    if(gallery)tile(u,y-.865,1.94,.11,.52,.14,steel)
   }
  }
  if(!(art&&end))for(let j=0;j<=bays;j++){
   const u=spacing*(j-bays*.5)
   if(!end&&art&&side<0&&Math.abs(u)<11)continue
   tile(u,H/2,gallery?1.85:.18,lib?.43:.54,H+.1,gallery?.62:.45,wall)
  }
  if(art&&end){
   tile(-1.57,H*.5,.31,.35,H,1,trim)
   tile(1.57,H*.5,.31,.35,H,1,trim)
  }
 }
 // Stair lights, parapets and the rooftop blocks visible from the north.
 if(['gongde','court','lunli'].includes(style)){
  for(const u of [-w*.3,w*.3]){
   part(u,H*.5+1,d/2,5,H+2,.94,trim)
   part(u,H+1.46,d/2-2,5,2.35,5,wall)
   part(u,H+2.65,d/2-2,5.4,.22,5.4,trim)
   part(u,H+2.78,d/2-2,4.7,.08,4.7,roof)
   for(let j=0;j<n*2+1;j++)part(u,1.6+j*1.63,d/2+.52,2.84,.97,.16,0x53616a)
  }
 }
}
function plantRoom(x,z,y,w,d){
 const p=(u,h,v,a,b,c,col)=>box(X(x)+u,y+h,Z(z)+v,a,b,c,col)
 p(0,1.45,0,w,2.9,d,0xf0eee6)
 p(0,2.96,0,w+.65,.25,d+.65,white)
 p(0,3.14,0,w-.5,.12,d-.5,0xa19f99)
 for(const s of [-1,1])p(0,1.59,s*d/2,w*.58,1.53,.12,0x56656b)
}
function coolers(x,z,y,num,across=true){
 for(let i=0;i<num;i++){
  const t=(i-(num-1)/2)*1.69
  const a=X(x)+(across?t:0),b=Z(z)+(across?0:t)
  box(a,y+.69,b,1.4,1.38,1.14,0xd1d6d4)
  box(a,y+1.4,b,.48,.06,.48,0x545f63,2)
  box(a,y+.77,b+.58,1.12,.8,.05,0x79878a)
  box(a,y+.43,b-.67,.24,.85,.33,0x8d918a)
 }
}
function teaching(x,z,w,d,n,style,caption,height){
 fitGroup(()=>schoolBlock(x,z,w,d,n,style,caption),x,z,x,z,1,1,height/(3.35*n))
}
teaching(838,669.41,140.21,13.02,5,'gongde','公德楼',19.31)
teaching(838,622.18,140.21,13.43,5,'court','公德楼南翼',19.35)
teaching(838,645.55,23.06,33.64,5,'wing','公德楼连廊',19.35)
teaching(667.38,670.46,121.66,13.33,5,'lunli','伦理楼',20.15)
teaching(619.32,643.63,25.48,40.55,5,'wing','伦理楼侧翼',20.15)
teaching(692.59,624.62,69.59,18.48,4,'admin','行政楼',13.54)
teaching(839.55,558.05,101,22.05,5,'library','图书馆',22.33)

function westEleven(){
 const x=W(102),z=U(294),w=95,d=27,h=52
 register(x,z,w,d,h,'西区11栋',21)
 const p=(u,y,v,a,b,c,col)=>box(X(x+u),y,Z(z+v),a,b,c,col)
 const ivory=0xeeeae1,line=0xb1b6b7
 shade(X(x),Z(z),113,45);floor(X(x),Z(z),103,35,0xbcb7ad,.26)
 p(0,26,0,w,h,d,ivory)
 p(0,h+.1,0,w,1,d,0xb7b3ac)
 for(let s of [-1,1]){
  p(0,h+.8,s*13.3,w,1.1,.55,white)
  p(s*47.2,h+.8,0,.55,1.1,d,white)
  for(let j=0;j<16;j++){
   let y=1.68+j*3.25
   p(0,y,s*13.55,93,2.32,.32,0x374958)
   for(let i=-10;i<=10;i++){
    let u=i*4.4
    p(u,y,s*13.77,3.57,2,.2,detail()<.33?0x6c7d84:0x475860)
    if(detail()<.095)box(X(x+u),y,Z(z+s*13.94),1.56,1.9,.12,0xfad599,3)
   }
   p(0,y-.4,s*13.96,93,.11,.12,line)
   p(0,y-1.14,s*13.95,94,.19,.9,ivory)
   p(s*47.6,y,0,.55,2.05,9,0x475058)
   p(s*48.8,y-1,0,3.7,.38,11,white)
   p(s*50.5,y-.47,0,.22,.83,11,line)
  }
  for(let i=-10;i<=10;i++){
   p(i*4.4,26,s*13.94,.12,h,.18,0x26373d)
   p(i*4.4+2.2,26,s*14,.76,h,.85,ivory)
  }
  for(let u of [-32,32]){
   p(u,26,s*14.35,7,h,.94,0xdeddd9)
   for(let j=1;j<16;j++)p(u,j*3.25+1.2,s*14.9,4.8,.74,.38,0x465058)
   p(u,2.2,s*15,5.6,4.3,.75,0x37464a)
   p(u,4.45,s*17,8,.6,5,0x8b8782)
   for(let a of [-3.3,3.3])p(u+a,2.2,s*19,.56,4.4,.56,white)
   for(let k=0;k<4;k++)p(u,.22+k*.17,s*(22-k),8,.4,1,0x9a9891)
  }
 }
 for(let [u,v,a] of [[-32,7.7,9.51],[32,7.7,9.51],[0,-8.62,17.34]]){
  p(u,55,v,a,5,9,ivory);p(u,57.6,v,a+.7,.4,9.7,white);p(u,57.9,v,a-1,.24,8,0xa8a7a2)
  p(u,55,v+4.55,a*.52,1.6,.2,0x47545e)
 }
 for(const k of [-1,1]){
  p(k*32,55,2.67,3.96,5,2.4,ivory);p(k*32,57.71,2.64,4.76,.35,2.84,white)
  p(k*32,58.04,2.64,3.65,.14,2.27,0xb0ada5)
  p(k*35,52.85,-12,.12,.16,23,0x838886)
  p(k*8.23,52.86,1.49,.14,.18,20.43,0x898d89)
  p(k*33.4,53.19,.27,1.32,1.33,1.49,white)
  p(k*13.89,53,-1.36,9.26,.15,.16,0x766f66)
  for(let j=0;j<4;j++){
   const u=k*(12.98+j*8.35)
   p(u,52.9,1.68,1.92,1.21,1.3,0xdddcd5)
   for(const t of [-.43,.43])p(u+t,53.57,1.68,.45,.08,.56,0x474c4b)
  }
 }
 p(0,55,-12.4,20.41,5,3.05,ivory);p(0,57.68,-12.4,21.05,.46,3.58,white)
 p(0,58.01,-12.19,19.83,.14,2.65,0x9a9b9b)
}
fitGroup(westEleven,W(102),U(294),968.4,545.19,.921,.932,1.083)

for(const s of [-1,1]){
 const x=968.4,z=545.19
 pad(x,z+s*24,107,6,0xc5bcaa,.28)
 for(const u of [-32,32]){
  pad(x+u,z+s*22,10,9,0xb7b3ab,.31)
  for(let side of [-1,1]){
   box(X(x+u+side*5),2.2,Z(z+s*20),.14,4.4,.14,0x4c5557)
   box(X(x+u+side*5),4.42,Z(z+s*20),.52,.38,.52,0xffdeb1,3)
  }
 }
 for(let j=-22;j<=22;j+=2)box(X(x+j),.78,Z(z+s*19),1.38,.98,1.15,j%4?0x506e46:0x718948,6)
}
teaching(874.33,497.62,29.22,17.66,5,'school','',19.19)
teaching(864.38,395.56,64.11,19.52,5,'art','艺术楼',19.75)
// Four parallel residences. Retain the two end recesses, paired stair heads and tanks visible in 0396–0401.
for(const z of [488.02,454.4,420.98,387.76]){
 const x=968.56,start=batches.map(a=>a.length)
 residence(x,z-.92,88.85,12.85,6)
 const row=buildings.at(-1)
 Object.assign(row,{z:Z(z),w:89.66,d:15.07})
 // Replace the generic mechanical penthouse with the two actual roof cores.
 batches.forEach((arr,k)=>{
  let count=start[k]
  for(let j=start[k];j<arr.length;j++)if(arr[j][1]<19.49)arr[count++]=arr[j]
  arr.length=count
 })
 const {p}=elevation(x,z)
 p(0,19.53,-.92,89.64,.47,13.47,0xe4dfcf)
 p(0,19.55,6.72,81.55,.43,1.81,0xe4dfcf)
 p(0,19.86,-.86,89.48,.28,13.25,0x888d8e)
 p(0,19.85,6.74,81.01,.29,1.84,0x888d8e)
 p(0,20.29,-7.48,89.73,.86,.34,0xf0eae0)
 p(0,20.29,7.54,81.67,.86,.34,0xf0eae0)
 for(let i=-6;i<=6;i++)p(i*6.41,20.028,-.61,.054,.037,13.31,0x737c83)
 for(const k of [-1,1]){
  p(k*44.68,20.29,-.93,.34,.86,13.41,0xf9f6eb)
  p(k*42.91,20.29,5.68,3.94,.86,.34,0xf9f6eb)
  p(k*40.87,20.29,6.61,.34,.86,1.98,0xf9f6eb)
  plantRoom(x+k*18.47,z+1.43,20.02,4.74,8.32)
  p(k*18.47,21.25,-3.13,3.95,.64,.72,0xb3bdb9)
  for(const a of [8.57,26.31,35.46]){
   p(k*a,20.28,1.4,2.11,.52,2.15,0x777b7a)
   p(k*a,21.68,1.4,.985,2.37,.985,0xc6cecc,2)
   for(const h of [20.82,21.53,22.34,22.92])p(k*a,h,1.4,1.024,.085,1.024,0xe2e6df,2)
   p(k*a,23.04,1.4,.34,.2,.34,0xfaf8ee,2)
   p(k*a,20.23,3.86,.123,.14,3.61,0xadb9bc)
   p(k*a,20.51,-.72,.37,1.12,.37,0x51636e,2)
  }
  p(22.2*k,20.19,5.61,29.12,.14,.13,0xb9c5c7)
 }
}
buildingAt(934.29,437.73,19.85,17.85,4.32,'宿舍间低层连接体')
box(X(934.29),1.97,Z(437.73),19.64,3.91,17.32,0xd6d5cb)
roofSlab(934.29,437.73,19.9,17.61,3.97,0x767979)
for(let i=-2;i<3;i++)elevation(934.29,437.73,1).pane(i*3.15,2.27,9.94,2.56,1.97,3,1)
for(const z of [404.26,471.13]){
 shadeRoof(1004.52,z,14.3,17.17,3.52,0x5a89a6,true)
 for(let i=-6;i<=6;i++)box(X(1004.52+i),3.78,Z(z),.69,.09,15.99,detail()>.62?0x835d4d:0x6497b2)
}
shadeRoof(1021.66,449.53,4.97,108.16,3.48,0x7faabb,true)


for(let z of [563.57,531.63,499.68,468.26])residence(569.62,z,73.26,14.91,6)
for(let z of [525.57,429.88])hall(510.2,z,15.01,84.94,6)
hall(573.68,586.17,40.58,8.71,3)

// DJI_0462, tracing coordinates on a 660 x 494 reference.
const gx=v=>919.99-.353*v,gz=u=>368.1+.3348*u
pad(gx(280),gz(271),124,146,0x607941,.38)
const clearings=[]
function mark(u,v,r,c,h){
 ring(gx(v),gz(u),r*.37,c,h)
 clearings.push([u,v,r+3])
}
function path(points,r=4,c=0xd4c6af,h=.6,closed=false){
 const spline=new T.CatmullRomCurve3(points.map(([x,y])=>new T.Vector3(x,y,0)),closed)
 for(const p of spline.getSpacedPoints(Math.ceil(spline.getLength()/2)))mark(p.x,p.y,r,c,h)
}
const pool=[[335,340],[347,294],[364,257],[397,224],[434,222],[447,262],[446,305],[455,348],[450,395],[429,418],[385,422],[358,399],[330,379]]
path(pool,11,0x435a37,.46,true);path(pool,8,0x477267,.55,true)
for(const line of [
[[157,167],[189,177],[191,208],[230,217]],[[233,215],[218,170],[236,158],[268,162],[282,152],[289,129]],
[[234,211],[274,182],[304,203],[324,206],[336,223],[377,257],[392,272],[384,313]],
[[230,215],[239,259],[220,264],[195,251],[179,266],[155,268]],
[[249,227],[286,230],[309,255],[318,295],[314,325]],
[[314,267],[338,249]],[[313,375],[314,414],[301,438],[287,450]],
[[323,128],[322,174],[380,168]],[[149,130],[324,130],[335,115]],
[[159,34],[158,265],[75,269]],[[490,45],[490,411],[458,423],[420,446],[301,448],[74,447]]
])path(line)
for(const bridge of [[[338,225],[370,250]],[[314,322],[318,340],[356,349]],[[358,396],[382,407],[389,386]],[[434,408],[470,399]]])path(bridge,4.6,0x98795a,.86)
mark(234,215,28,0xe1d6c9,.82);mark(234,215,8,0xb7b8ac,.91)
mark(395,347,42,0xe2cfb6,.84);mark(395,347,16,0x49622f,1)
for(let i=0;i<10;i++)plant(X(gx(347+detail()*15-7)),Z(gz(395+detail()*15-7)),1.15,detail())
for(let u of [125,237])for(let v of [318,404]){
 hardCourt(gx(v),gz(u),15.2,25.38,false,false,true)
}
for(let i=0;i<1850;i++){
 const u=65+detail()*416,v=140+detail()*301
 if(gz(u)>495&&Math.abs(gx(v)-839)<5.33)continue
 if(Math.hypot(u-302,v-326)<21||Math.hypot(u-475,v-372)<19)continue
 if((u<287&&v>286&&Math.abs(v-360)>14)||(u>319&&v<184)||clearings.some(([a,b,r])=>Math.hypot(a-u,b-v)<r))continue
 const a=detail()<.77?.54+detail()*.62:1.4+detail()*.86
 if(a<1.3)box(X(gx(v)),1.3,Z(gz(u)),a*2,a*1.5,a*2,leafPalette[i%5],6)
 else plant(X(gx(v)),Z(gz(u)),a,detail())
}

// Twin waterside pavilions and timber footbridges, DJI 0841/0856/0861.
for(const [u,v] of [[302,326],[475,372]]){
 const x=X(gx(v)),z=Z(gz(u))
 box(x,.72,z,6.6,1.4,6.6,0xc6b69f,2)
 for(let j=0;j<6;j++)box(x+4.5*Math.sin(j*Math.PI/3),4.7,z+4.5*Math.cos(j*Math.PI/3),.58,7,.58,0x874426,2)
 for(let [y,r] of [[8,7],[12,5.1]]){
  const g=new T.LatheGeometry([[r,0],[r*.88,-.34],[r*.43,1],[.44,3.9]].map(([a,b])=>new T.Vector2(a,b)),6)
  const roof=new T.Mesh(g,new T.MeshLambertMaterial({color:0x414143,side:T.DoubleSide,flatShading:true}))
  roof.position.set(x,y,z);roof.castShadow=true;scene.add(roof)
 }
 box(x,15.8,z,.36,2,.36,0x594534,2)
}
for(const [x1,y1,x2,y2] of [[338,225,370,250],[318,340,356,349],[358,396,382,407],[434,408,470,399]]){
 const a=gx(y1),b=gz(x1),dx=gx(y2)-a,dz=gz(x2)-b,len=Math.hypot(dx,dz)
 for(let i=0;i<=10;i++){
  let t=i/10,y=1+.55*Math.sin(Math.PI*t)
  const plank=new T.Mesh(new T.BoxGeometry(len/10+.1,.26,3.5),new T.MeshLambertMaterial({color:0xba8d62}))
  plank.position.set(X(a+dx*t),y,Z(b+dz*t));plank.rotation.y=-Math.atan2(dz,dx);scene.add(plank)
  if(i%2===0)for(let side of [-1,1])box(X(a+dx*t-side*dz/len*1.62),y+.63,Z(b+dz*t+side*dx/len*1.62),.22,1.5,.22,0x64432c)
 }
}
// South campus
parcel(705,212,430,278,0x879d64)
// Photo-based elevations. All distances are local model units.
function lettering(text,x,y,z,w,h,color,background){
 const surface=document.createElement('canvas');surface.width=Math.round(176*w/h);surface.height=176
 const ctx=surface.getContext('2d')
 if(background){ctx.fillStyle=background;ctx.fillRect(0,0,surface.width,surface.height)}
 ctx.font='bold 148px "SimSun",serif';ctx.fillStyle=color;ctx.textAlign='center'
 ctx.fillText(text,surface.width/2,139,surface.width*.96)
 const texture=new T.CanvasTexture(surface);texture.colorSpace=T.SRGBColorSpace;texture.anisotropy=4
 const sign=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:texture,transparent:true,depthWrite:false,alphaTest:.05}))
 sign.position.set(X(x),y,Z(z));scene.add(sign);return sign
}
function scaledBuilding(factor,build){
 const starts=batches.map(a=>a.length),first=buildings.length
 build()
 batches.forEach((a,k)=>{if(k!==5)for(let i=starts[k];i<a.length;i++){a[i][1]*=factor;a[i][4]*=factor}})
 for(const b of buildings.slice(first))b.h*=factor
}
// V19. Parametric elevations, with the positive local depth pointing out of each facade.
// These dimensions are inferred from photographs, not surveyed building dimensions.
function elevation(x,z,face=0){
 const u=[1,0,-1,0][face],v=[0,-1,0,1][face]
 function at(a,b){return [x+a*u-b*v,z+a*v+b*u]}
 function p(a,y,b,w,h,d,c,k=0){
  const [cx,cz]=at(a,b)
  box(X(cx),y,Z(cz),u?w:d,h,u?d:w,c,k)
 }
 function sign(t,a,y,b,w,h,col='#d7aa59',bg){
  const [cx,cz]=at(a,b)
  const m=lettering(t,cx,y,cz,w,h,col,bg);m.rotation.y=face*Math.PI/2
  return m
 }
 function pane(a,y,b,w,h,n=3,rows=2,c=0x4b6578,trim=0x273641){
  p(a,y,b,w+.14,h+.14,.12,0x283640)
  p(a,y,b+.078,w,h,.09,c)
  for(let i=1;i<n;i++)p(a+w*(i/n-.5),y,b+.151,.084,h,.087,trim)
  for(let j=1;j<rows;j++)p(a,y+h*(j/rows-.5),b+.151,w,.096,.088,trim)
  p(a,y-h/2-.09,b+.068,w+.27,.13,.37,0xc6c7c1)
 }
 function steps(a,b,w,n=6,rise=.17,tread=.46){
  for(let i=0;i<n;i++){
   const height=.34+(n-i)*rise
   p(a,height/2,b+(i+.5)*tread,w,height,tread+.01,0xacaba6)
   p(a,height+.014,b+(i+.95)*tread,w,.035,.05,0xd2d1c8)
  }
  for(const k of [-1,1]){
   for(let i=0;i<n;i++)p(a+k*(w/2+.25),(.5+(n-i)*rise)/2,b+(i+.5)*tread,.47,.68+(n-i)*rise,tread+.02,0x868681)
  }
 }
 function porch(a,b,w,h,d,top,stone=0x676769){
  p(a,.68,b+d/2,w-1,1.1,d,0xaea99d)
  p(a,h,b+d/2,w,.7,d+.55,stone)
  p(a,h+.43,b+d/2,w+.35,.19,d+.83,0xadaeaa)
  p(a,h-.46,b+d/2,w-.6,.23,d+.1,0x434448)
  for(let i=-2;i<=2;i++)p(a+w*i*.17,h-.63,b+d/2,.22,.31,d-.36,stone)
  for(let k of [-1,1])for(let u of [.32,.43]){
   p(a+k*w*u,h/2,b+d-1,.79,h,1.07,stone)
   p(a+k*w*u,h/2,b+d-.45,.41,h,.08,0x8c8b88)
  }
  pane(a,(h+1)/2,b+.22,w*.66,h-1,8,2,0x34444b)
  for(let j=-3;j<=3;j++)p(a+j*w*.076,2.88,b+.51,.11,3.11,.2,0x262e34)
  steps(a,b+d,w-1)
  if(top)sign(top,a,h+1.68,b+d-.8,Math.min(14,w*.6),2.72,'#e7bc65')
 }
 return {p,sign,pane,steps,porch}
}
function roofSlab(x,z,w,d,h,c=0x939899){
 const {p}=elevation(x,z)
 p(0,h,0,w+.78,.58,d+.78,0xebe9e1)
 p(0,h+.34,0,w-.2,.19,d-.2,c)
 for(const k of [-1,1]){
  p(0,h+.69,k*d/2,w+.6,.98,.4,0xe2e2dd)
  p(k*w/2,h+.69,0,.4,.98,d,0xe2e2dd)
  p(0,h+1.22,k*d/2,w+.8,.13,.62,white)
  p(k*w/2,h+1.22,0,.62,.13,d,white)
 }
 for(let i=-w/2+5;i<w/2-2;i+=5)p(i,h+.45,0,.065,.032,d-.5,0x7e8385)
}
function canopy(x,z,w,d,y,h=0){
 const {p}=elevation(x,z,h)
 p(0,y,0,w,.22,d,0x64838b)
 for(let i=-.5;i<.51;i+=.1)p(i*w,y+.13,0,.12,.28,d+.31,0x344752)
 for(const k of [-1,0,1])p(0,y+.08,k*d/2,w+.29,.29,.18,0x2b3a45)
 for(const k of [-1,1])p(w*.48*k,y/2,d*.44,.21,y,.21,0x41484e)
}
// 17 upper window rows over a two-storey stone base; independent rear elevation.
function weiwu(){
 const x=660,z=181,w=114,d=27,base=12.6,step=4.74,H=base+17*step
 const {p}=elevation(x,z)
 register(x,z,w,d,H+6.3,'唯物楼',9)
 shade(X(x),Z(z),132,45);pad(x,z,120,34,0xc2bfb7,.23)
 p(0,H/2,0,w,H,d,0xdfdbd0)
 p(0,base/2,0,w+.71,base,d+.86,0x6a6c70)
 roofSlab(x,z,w,d,H)
 for(const side of [0,2]){
  const {p,pane,porch,sign}=elevation(x,z+(side?-1:1)*d/2,side)
  // The flanking glass staircases project on the north side and recess behind piers on the south.
  for(let s of [-1,1]){
   for(let j=0;j<2;j++)for(let i=0;i<7;i++){
    const a=s*(16+i*5.8)
    pane(a,3.58+5.5*j,.53,4.45,4.29,3,2,0x465157)
    if(!j)p(a+2.8*s,6.28,.56,.9,12.58,1,0x656667)
   }
   for(let band of [0,1]){
    const mid=band?46.15:19.25,n=4,span=band?20.5:15.85
    p(s*mid,(H+base)*.5,.07,span+1,H-base,.65,0xd9cdb8)
    for(let k=0;k<n;k++){
     const u=s*(mid+span*((k+.5)/n-.5))
     for(let j=0;j<17;j++){
      const y=base+(j+.53)*step
      pane(u,y,.49,span/n*.76,3.31,2,2,[0x485763,0x5d7180,0x4b6273,0x43515c][(k+j*5+band)%4])
      if((j*11+band+k*7+side*3)%17===3)p(u-.72,y-.67,.65,1.13,1.19,.046,0xffdb93,3)
     }
    }
    for(let j=0;j<=n;j++)p(s*(mid+span*(j/n-.5)),(H+base)/2,.86,.73,H-base+.8,1.15,0xf1ece2)
    p(s*mid,H+.13,.72,span+1.64,.83,2.2,0xf3ebdb)
   }
  }
  for(const u of [-31,0,31]){
   const center=u===0,depth=center?2.5:side?.68:3.12,top=side?H+.2:H+(center?6.3:7.12),width=center?16.9:7.12
   p(u,top/2,depth/2-.23,width+4.11,top,depth+.52,0xe6ded0)
   const bh=(top-(center&&!side?5.4:1.3)-base)/18
   for(let j=0;j<18;j++){
    const y=base+(j+.5)*bh
    p(u,y,depth,width,bh,.18,j%2?0x455f75:0x4c667b)
    p(u,y-bh*.39,depth+.15,width,.71,.17,0x324555)
    p(u,y+bh*.24,depth+.14,width,.094,.13,0x222e3a)
    p(u,y-bh*.48,depth+.15,width,.18,.2,0x252e3e)
    if(j%4===1)p(u+width*.18,y+.4,depth+.16,width*.16,1.16,.09,0x293b48)
   }
   for(let i=0;i<=(center?8:4);i++)p(u+width*(i/(center?8:4)-.5),base+9*bh,depth+.21,.125,18*bh,.15,0x222e3a)
   for(const s of [-1,1])p(u+s*(width/2+.81),top/2,depth,.99,top,1.09,0xe8e3d8)
   p(u,top,depth-1,width+4.7,.54,4.64,white)
   if(!side){
    if(center)sign('唯 物 楼',0,top-2.61,depth+.36,14.9,3.78,'#836d46')
    else{
     for(const k of [-1,1])p(u+k*1.3,top+1.89,depth-.78,.118,3.48,.18,0x51575b)
     sign(u<0?'北':'艺',u,top+3.71,depth-.51,6.04,6.38,'#af242c')
    }
   }
  }
  p(0,base-.39,1.32,w+.72,1.41,3.07,0x5c5e64)
  porch(0,3.1,side?36:28,10.3,6.4,side?'唯 物 楼':'')
  if(!side)p(0,8.8,9.64,18,2.65,.28,0x3a4147)
  if(!side)sign('唯 物 楼',0,8.85,9.86,12,2.44,'#ebca85')
 }
 for(const k of [-1,1]){
  const {p,pane}=elevation(x+k*w*.5,z,k>0?1:3)
  for(let j=0;j<17;j++){
   const y=base+(j+.5)*step
   p(0,y,1,18,4.23,2.12,0x374757)
   p(0,y-1.9,2.47,20,.62,5.12,0xefece1)
   p(0,y-.72,4.86,19.25,.14,.14,0x535b5c)
   for(let i=-4;i<=4;i++)p(i*2.3,y-1.34,4.86,.084,1.13,.1,0x868c8a)
  }
  for(let j=0;j<2;j++)pane(0,3.5+j*5.52,.49,11,4.14,5,2)
 }
 // 0463–0476. Separate lift cores, raised monitor lights, two stairwells and the central overrun.
 const tower=(a,b,U,V,height)=>{
  p(a,H+.41+height*.5,b,U,height,V,0xe7e7e1)
  p(a,H+.39+height,b,U+.32,.28,V+.32,white)
  p(a,H+.54+height,b,U-.46,.09,V-.54,0x959995)
  for(const k of [-1,1])p(a+k*(U*.5-.8),H+height+.66,b,.15,.26,V-.68,0xbabcb8)
 }
 for(const k of [-1,1]){
  tower(k*28.8,-3.56,14.11,4.64,3.62)
  tower(k*28.68,6.76,6.24,7.6,6.33)
  tower(k*35.78,9.89,8.35,4.47,6.28)
  p(k*28.65,H+4.88,2.92,4.44,1.58,.18,0x455f6e)
  for(let j=-2;j<=2;j++)p(k*28.65+j*.91,H+4.7,2.76,.082,1.69,.1,0x889395)
  const a=10.64*k,b=-5.61
  p(a,H+.94,b,4.85,1.03,3.38,0x486f85)
  p(a,H+1.51,b,4.41,.18,3.09,0x6894a9)
  for(let i=-2;i<=2;i++)p(a+i*1.15,H+1.66,b,.11,.16,3.37,0x293b45)
  for(let j=-1;j<=1;j++)p(a,H+1.63,b+j*1.54,4.94,.15,.12,0x324453)
  p(k*29,H+.58,-8.13,29.27,.27,.135,0x985245)
  p(k*14.41,H+.61,.38,.128,.29,17.13,0x985245)
  p(k*25.33,H+.8,-1.68,.41,.73,4.18,0xc9c7bc)
  for(let i=0;i<3;i++)p(k*(21.1+i*.37),H+.75,5.52,.25,.48,10.12,0xd5d3cb)
 }
 tower(0,10.1,23.3,6.7,5.9)
 p(0,H+4.48,6.74,18.62,1.15,.18,0xcecabe)
 for(const k of [-1,1]){
  p(k*8.17,H+4.7,6.64,1.75,1.25,.17,0x313e49)
  p(k*7.12,H+5.27,6.41,3.2,.18,.45,white)
 }
 for(let n=0;n<2;n++)coolers(x-20.1+n*1.89,z+9.33,H+.47,4,false)
 for(let i=-11;i<13;i+=3.9)p(0,H+.46,i,w-.7,.028,.061,0x838a8b)
}
// The Jiangsu Road elevation is open, while the internal elevation has a solid stair core.
function southTower(x,i){
 const z=124,w=49,d=19,level=3.91,H=8.8+17*level
 register(x,z,w,d,H+5,'南区'+i+'栋')
 const main=elevation(x,z)
 main.p(0,H/2,0,w,H,d,0xe2e1da)
 main.p(0,4.36,0,w+.52,8.62,d+.64,0x77787a)
 shade(X(x),Z(z),58,34)
 pad(x,z,55,29,0xbebdb7,.28)
 roofSlab(x,z,w,d,H)
 // 0216, 0483, 0492, 0500 and 0509. The notch always opens onto the same edge of the street.
 const terrace=main.p,up=H+4.93
 terrace(-.43,H+2.63,1.47,16.18,4.7,17.62,0xe9e8e0)
 terrace(10.51,H+2.62,-5.14,5.76,4.65,4.40,0xedebe5)
 terrace(6.8,H+2.6,-1.63,3.53,4.71,3.42,0xebeae3)
 terrace(-.42,up,1.46,16.45,.32,17.9,0xf1ede4)
 terrace(10.59,up,-5.18,5.78,.32,4.61,0xf1ede4)
 terrace(7.15,up,-1.67,3.14,.32,3.32,0xf1ede4)
 terrace(-.46,up+.17,1.48,15.24,.12,16.61,0xc1b9aa)
 terrace(9.58,up+.17,-5.04,6.54,.12,3.39,0xc1b9aa)
 for(const offset of [-3.66,1.93,7.21])terrace(-.59,up+.24,offset,15.08,.051,.089,0xa29b8f)
 for(const offset of [-3.12,2.08])terrace(offset,up+.24,1.56,.09,.051,16.26,0xa29b8f)
 terrace(5.31,up+.51,1.38,.96,.62,.91,0x525e60,2)
 terrace(0,H+1.44,-10.67,37.29,2.29,1.89,0xe0dfd7)
 terrace(0,H+2.68,-10.67,37.58,.27,2.12,white)
 terrace(0,H+2.84,-10.68,36.54,.11,1.29,0xb1aca0)
 for(const k of [-1,1]){
  terrace(23.66*k,H+1.07,0,.49,1.2,23.97,0xe9eae4)
  terrace(0,H+1.05,11.71*k,47.5,1.18,.44,0xe6e5e0)
 }
 terrace(-15.38,H+.69,1.44,2.55,.49,1.62,0xe9e9e0)
 terrace(-15.38,H+.98,1.44,.09,.123,1.61,0xb7b9af)
 for(let j=0;j<2;j++)terrace(17.16,H+.73,3.23+j*3.16,9.37,.58,.52,0x555d61)
 terrace(17.16,H+1.73,4.81,9.19,1.85,4.73,0x75949e)
 terrace(17.16,H+2.72,4.81,9.33,.22,4.94,0x7ca9bf)
 for(let m=-1;m<=1;m++)for(let n=0;n<6;n++){
  const a=13.46+n*1.48,b=4.81+m*1.48
  terrace(a,H+2.86,b,1.35,.17,1.35,0x79a1b6)
  terrace(a,H+3.01,b,.99,.2,.99,0xe1e6e4,2)
 }
 for(let j=0;j<2;j++)terrace(22.2,H+1.38,3.53+2.59*j,1.01,1.8,1.64,0xd0d5d6)
 terrace(13.25,H+1.13,.96,1.67,1.37,1.43,0xe9e6dc)
 for(let m=-1;m<=1;m++)terrace(11.31+.34*m,H+.75,4.38,.23,.42,7.85,0xaeb1ad)
 for(let side of [1,-1]){
  const inner=side>0
  const {p,pane,porch}=elevation(x,z+side*d/2,inner?0:2)
  p(0,4.6,.58,48.9,8.31,.68,0x686d70)
  for(let j=0;j<2;j++)for(const k of [-1,1])for(let n=0;n<3;n++)pane(k*(10+5.6*n),2.75+j*3.8,1,4.95,2.57,4,2)
  porch(0,1.1,14,6.77,4.04)
  canopy(x,z+side*14.2,12,3.8,6.38,inner?0:2)
  for(let j=0;j<17;j++){
   const y=8.8+j*level
   p(0,y+1.94,.08,48.43,3.79,.32,0x394a59)
   p(0,y+.14,1.33,49.32,.34,3.08,0xf5f2e9)
   for(const k of [-1,1]){
    p(13.72*k,y+1.13,2.76,15.64,.14,.16,0x929797)
    p(13.72*k,y+.78,2.78,15.64,.66,.075,0x8a9da2)
    for(let col=0;col<4;col++){
     const u=k*(8.44+3.65*col)
     p(u,y+1.86,.28,2.64,2.66,.24,[0x71909c,0x465964,0x536670][(i+j+col)%3])
     p(u,y+1.92,.49,.085,2.72,.12,0x212e37)
     p(u,y+.82,2.85,.094,1.15,.1,0x4d6066)
    }
    p(22.73*k,y+1.95,2.37,3.32,3.48,.21,0x617f91)
    p(22.73*k,y+2.19,2.54,3.38,.13,.21,0xefece2)
    p(22.73*k,y+.72,2.62,3.33,.54,.14,0x9c614d)
    for(const dx of [-1.58,0,1.58])p(22.73*k+dx,y+1.91,2.66,.13,3.71,.12,white)
    if(inner)p(5.18*k,y+2.01,3.28,.88,1.64,.22,0x344552)
    else p(5.65*k,y+1.85,2.5,1.26,3.42,.71,0xd9c8a9)
   }
   if(!inner){
    p(0,y+.51,2.96,12.5,.88,.21,0xd7c89c)
    p(0,y+1.22,2.96,12.5,.11,.16,0x5c6b74)
    p(0,y+2.13,.38,9.65,2.87,.17,0xb7b5a4)
   }
  }
  for(const k of [-1,1]){
   for(const u of [6.22,14.54,20.84])p(k*u,(H+8.8)/2,1.58,.51,H-8.8,3.13,0xf4f3e7)
   if(inner)p(k*4.14,(H+8.8)/2,3.4,.5,H-8.8,.52,0xe6e9e5)
  }
  if(inner)p(0,(H+9)/2,1.82,11.94,H-8.32,2.81,0xe3e0d6)
  p(0,H+.24,1.23,49.73,.54,3.79,white)
 }
 for(let k of [-1,1]){
  const {p,pane,steps,sign}=elevation(x+k*w/2,z,k>0?1:3)
  const open=(i%2===1?k<0:k>0)
  p(0,4.59,.35,21.1,9.15,.94,0x6e7174)
  if(open){
   pane(0,3.05,.98,6,3.82,6,2,0x475663)
   steps(0,1.21,8.5,7)
   p(0,5.37,1.7,10.68,.4,2.89,0x454949)
  }else sign(String(i),4.29,12,.34,1.71,2.59,'#d1a150')
  for(let j=0;j<17;j++){
   const y=8.96+j*level
   if(open){
    p(0,y+1.85,.13,10.17,3.51,.38,0x465866)
    p(0,y+.24,1.36,11,.49,3.25,0xffefd4)
    p(0,y+.92,2.93,10.78,.89,.11,0x7b8e96)
    for(let d=-4;d<=4;d+=2)p(d,y+.96,3.02,.12,.86,.13,0x3d4850)
   }else{
    pane(0,y+2.05,.13,2.5,1.82,2,1,0x495156)
    p(0,y+.12,.09,18.94,.088,.1,0xaaa9a3)
   }
  }
 }
}
function southGym(){
 const x=844,z=320,h=28,w=66,d=49
 register(x,z,w,d,32.5,'体育馆',8)
 const body=elevation(x,z)
 body.p(0,14,0,w,h,d,0xdedfd9)
 shade(X(x),Z(z),78,59)
 pad(x,z,73,55,0xc0bab2,.31)
 roofSlab(x,z,w,d,h)
 for(let side of [0,1,2,3]){
  const end=side%2===1,span=end?d:w,cols=end?5:8
  const {p,pane}=elevation(x+(side===1?w/2:side===3?-w/2:0),z+(side===0?d/2:side===2?-d/2:0),side)
  const step=(span-6.6)/cols
  for(let j=0;j<6;j++){
   const y=2.74+j*4.26
   for(let c=0;c<cols;c++){
    const u=(c-(cols-1)/2)*step
    if(j<2&&Math.abs(u)<10)continue
    pane(u,y,.18,step-.32,2,6,2,[0x607582,0x607486,0x596879,0x8193a0][(j+c)%4])
    if(j>=2&&(c+j*5+side)%9===1){
     p(u+1.8,y-1.26,.61,1.43,.91,.87,0xc7c7c3)
     p(u+1.8,y-1.26,1.07,1.05,.57,.09,0x898c8a)
    }
   }
   p(0,y-1.66,.38,span,.23,.69,0xf4f0e5)
  }
  for(let i=0;i<=cols;i++)p((i-cols/2)*step,14.23,.84,.92,27.79,1.76,0xf5eddd)
  for(let k of [-1,1])p(k*(span/2-1.53),14.22,.54,3.5,27.9,1.32,0xe5e4df)
  p(0,27.44,1,span+1,.73,2.62,0xf0ecdf)
  p(0,.78,.83,span,1.09,1.56,0x868a8d)
  for(let j=0;j<2;j++)pane(0,2.81+4.23*j,1.08,20.63,j?3.52:3.76,18,3,0x425767)
  for(let u of [-10.26,0,10.26])p(u,4.72,2.74,.87,9,1.26,0xe9debf)
  p(0,9.17,2.55,23,1.31,6.46,0xf3ebd6)
  p(0,9.88,2.86,23.2,.15,6.32,0x787b7d)
  if(side===0||side===2)for(let k of [-1,1]){
   p(25.3*k,28.94,0,9.6,4.39,2.5,0xf7f1e4)
   pane(25.3*k,29.13,1.32,7.5,2.3,4,2)
  }
 }
 // 0419–0422. Shallow pitched metal roof with an exposed southern service terrace.
 body.p(0,30.12,3.78,58.26,3.59,39.12,0x43586c)
 const metal=document.createElement('canvas');metal.width=1024;metal.height=384
 const ctx=metal.getContext('2d')
 ctx.fillStyle='#cfdee7';ctx.fillRect(0,0,1024,384)
 for(let i=0;i<1024;i+=10){
  ctx.fillStyle=i%40===0?'#b2c7d5':'#bfd0da';ctx.fillRect(i,0,1.9,384)
  ctx.fillStyle='#e1ecf1';ctx.fillRect(i+2,0,1.1,384)
  for(const v of [59,202,327]){ctx.fillStyle='#8fa6b7';ctx.fillRect(i-1,v,2.3,2.3)}
 }
 for(const v of [9,192,375]){ctx.fillStyle='#adbfcb';ctx.fillRect(0,v,1024,1.8)}
 const tex=new T.CanvasTexture(metal)
 tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=Math.min(8,r.capabilities.getMaxAnisotropy())
 const mat=new T.MeshLambertMaterial({map:tex})
 for(let k of [-1,1]){
  const sheet=new T.Mesh(new T.BoxGeometry(59.74,.56,19.66),mat)
  sheet.position.set(X(x),32.37,Z(z+3.78+k*9.73));sheet.rotation.x=k*.061
  sheet.receiveShadow=sheet.castShadow=true;scene.add(sheet)
  for(let i=-28;i<=28;i+=4)body.p(i,30.21,3.78+k*19.42,.23,3.63,.29,white)
  for(let j=-18;j<=18;j+=4)body.p(29.13*k,30.18,3.78+j,.31,3.73,.25,white)
  body.p(0,31.76,3.78+k*19.69,59.94,.35,.39,0xb1c4ce)
  body.p(29.38*k,30.12,3.75,.25,.18,39.42,0xc0c8cd)
 }
 body.p(0,33.25,3.78,60.03,.31,.44,0xd6e2e9)
 for(let i=-26;i<=26;i+=4)body.p(i,33.41,3.78,.19,.13,1.64,0x9caeb8)
 plantRoom(x+1.65,z-20.22,h+.48,9.8,6.19)
 body.p(1.65,h+2.24,-22.6,6.27,1.83,2.62,0x8c999e)

}
// Ground frontal view, the two top-down courtyard views and DJI 0085.
function yide(){
 const x=795,z=210,H=46.8,dy=5.06,stone=0x6b6e73,ivory=0xe8e9e6
 const {p}=elevation(x,z)
 register(x,z,22,90,H+1.6,'艺德楼',13)
 shade(X(x),Z(z),31,101)
 p(0,H/2,0,22,H,90,ivory)
 roofSlab(x,z,22,90,H)
 for(const s of [1,-1]){
  const v=z+s*29.02
  register(838,v,64,31.96,H+1,s===1?'艺德楼北翼':'艺德楼南翼')
  p(43,H/2,29.02*s,64,H,31.96,ivory)
  shade(X(838),Z(v),70,38)
  roofSlab(838,v,64,31.96,H,0x83898b)
  // 0448–0451, 0456–0460. Paired L-shaped plant rooms, skylights and four banks of condensers.
  const V=s*29.02
  const roof=H+.46
  const unit=(a,b,w,d,ht=3.59)=>{
   p(a,roof+ht*.5,b,w,ht,d,0xe4e5df)
   p(a,roof+ht,b,w+.3,.32,d+.3,0xe9ebe8)
   p(a,roof+ht+.19,b,w-.55,.08,d-.53,0x898f91)
  }
  unit(39.15,22.13*s,14.08,17.82)
  unit(49.27,26.98*s,6.32,8.13)
  p(39.2,roof+2.1,31.15*s,6.2,1.63,.16,0x537080)
  for(let j=0;j<10;j++)p(14.86+j*1.47,H+1.22,s*17.97,1.43,1.37,3.41,0x77adc5)
  for(const a of [-1.71,0,1.71])p(21.57,H+1.93,s*17.97+a,14.94,.12,.115,white)
  for(let j=0;j<11;j++)p(14.11+j*1.488,H+1.96,s*17.97,.089,.116,3.51,0x324e65)
  for(let j=-1;j<=1;j++){
   coolers(852.84+2.23*j,z+s*(24.13+.4*j),H+.47,9,false)
   coolers(795.52,z+s*(36.46+1.97*j),H+.47,9,true)
  }
  for(let a of [53.1,55.15,57.25,59.38])p(a,H+.68,25.64*s,.18,.4,17.44,0xe0dfd5)
  for(let a of [34.47,36.46,38.5])p(1,H+.68,a*s,18.1,.31,.19,0xd3d7d6)
  p(51.52,H+1.12,s*21.88,.51,1.32,11.42,0xc6c8c6)
  p(26.84,H+.54,s*34.64,52.53,.19,.103,0x964842)
  p(24.81,H+.52,s*24.06,.099,.16,21.12,0x964842)
  p(41.32,H+.51,s*40.42,64.05,.08,.09,0x676f73)
  for(const n of [14,21,28,35,42])p(42.57,H+.51,s*n,61.26,.04,.071,0x737d80)


  // Grid of the long elevations, without the generic hall's extra doors.
  for(const outer of [true,false]){
   const k=outer?s:-s
   const span=outer?84:63.9,count=outer?13:10,mid=outer?828:838
   const {p,pane,porch}=elevation(mid,v+k*15.98,k>0?0:2)
   for(let j=0;j<9;j++){
    const y=2.95+dy*j
    for(let i=0;i<count;i++){
     const a=span*((i+.5)/count-.5)
     if(outer&&j===0&&Math.abs(a)<8)continue
     pane(a,y,.12,span/count-.99,3.76,4,3,[0x627886,0x526674,0x788992,0x506372][(i*3+j)%4])
    }
    p(0,y-2.33,.17,span,.58,.68,0xe4dfd4)
   }
   for(let i=0;i<=count;i++)p((i/count-.5)*span,H/2,.34,.75,H+.26,.92,ivory)
   if(outer)porch(0,.72,19.4,6.26,4.8,'艺 德 楼')
  }
  // Recessed white end wall, narrow projecting landings and glass awning.
  const end=elevation(870,v,1)
  end.p(0,H/2,.1,31.96,H,.68,ivory)
  for(let j=0;j<9;j++){
   const y=2.98+dy*j
   end.pane(0,y,.54,7.9,3.82,5,2,0x445767)
   end.p(0,y-1.36,1.56,9.25,.39,3.3,white)
   if(j>0)end.p(0,y-.83,3.14,9.25,.95,.28,0xe6e8e7)
  }
  end.p(0,H+.67,1.35,9.8,.67,4.24,white)
  canopy(876.5,v,12,12.7,5.3,1)
 }
 const rear=elevation(806,z,1)
 for(let k=0;k<5;k++)for(let j=0;j<9;j++)rear.pane((k-2)*5.04,3+dy*j,.15,4.54,3.75,4,3,0x546a74)
 // Entry elevation: three groups of panes on either side, two slit-window stairwells and a recessed balcony stack.
 const front=elevation(784,z,3),a=front.p
 a(0,3.4,.41,90,6.48,.86,stone)
 for(let s of [-1,1]){
  a(32.4*s,26.21,.22,25.2,40,.68,0xede9df)
  for(let j=0;j<8;j++){
   const y=8.82+dy*j
   for(let [u,w] of [[22.98,4.31],[30.12,6.44],[37.16,4.52]])
    front.pane(u*s,y,.62,w,3.76,w>5?5:4,3,[0x566e7e,0x5b7180,0x637f8e,0x435563][(j+Math.floor(u))%4])
   for(let k=0;k<2;k++)for(let u of [14.77,17.62])front.pane(s*u,y-1.16+2.42*k,.25,1.6,.95,2,1,0x435261)
  }
  for(let u of [19.8,25.72,34.12,40.22])a(s*u,26.38,.72,1.04,40.6,1,0xf2efe8)
  for(let u of [21,29,37])front.pane(s*u,3.56,.97,7,4.5,5,2,0x455762)
  a(s*18,25,1.18,.62,49,.84,0xe7e6e0)
  a(s*18,49.74,1,1.96,.44,1.35,white)
  plantRoom(792,z+18.32*s,H+.41,11,7.83)
 }
 for(let j=0;j<8;j++){
  const y=8.79+j*dy
  front.pane(0,y,.21,26,4.27,18,3,0x3e4c58)
  for(const k of [-1,1])a(k*4.1,y,.53,.77,4.84,1.08,0xc2c4c3)
  if(j>1){
   a(0,y-2.18,2.07,26.8,.45,4.5,0x848789)
   a(0,y-1.26,4.23,26.8,1.94,.32,0xcfd0cd)
   a(0,y-.23,4.25,26.96,.17,.5,0xeff0ed)
  }
 }
 a(0,H+.94,2.14,27.3,1.5,4.7,0xdfdfdc)
 a(0,H+1.89,2.14,27.9,.39,5.12,white)
 a(0,6.1,1.4,90,.64,2.12,stone)
 front.porch(0,1.1,30,11.47,7.12,'艺 德 楼',stone)
 a(0,12.7,5.64,21.8,1.61,.38,0x57565a)
 pad(772,z,21,29,0xbcbab6,.36)
 for(let i=0;i<8;i++)pad(764+i*1.8,z,.09,28,0xa8a7a3,.39)
}
// The internal cross walk runs from the open end to a shaded pool. 0451 shows two belts of broad-leaf plants.
function yideGarden(){
 const x=833.2,z=211.43
 pad(835.8,z,57.5,26.31,0x537541,.39)
 pad(852.61,z,47.7,4.94,0xbebdb3,.56)
 pad(831.44,z,6.94,26.31,0xabaeaa,.57)
 pad(866.71,z,6.34,80.21,0xbdb9af,.41)
 for(let j=0;j<17;j++)pad(835.41+2.1*j,z,.035,4.95,0x939591,.602)
 for(let j=-5;j<=5;j++)pad(831.44,z+j*2.42,6.94,.035,0x848b88,.602)
 for(let s of [-1,1]){
  pad(846,z+7.84*s,22.41,10.9,0x425c38,.45)
  pad(855.6,z+7.87*s,1.43,10.51,0x995f55,.55)
  pad(840.02,z+12.31*s,47.52,1.13,0x959c90,.51)
  for(let i=0;i<3;i++)plant(X(858.6+i*2.82),Z(z+s*(7.43+detail())),1.69+detail()*.7,.24)
  for(let i=0;i<2;i++)box(X(867.65),1.79,Z(z+s*(6.1+6.01*i)),.19,3,.19,0x6c7370,2)
 }
 const rim=new T.Shape()
 rim.moveTo(-6.41,-2);rim.bezierCurveTo(-6.4,-10.42,-.5,-11.13,2.88,-8.52)
 rim.bezierCurveTo(7,-7,6.23,-1.81,6.27,1)
 rim.bezierCurveTo(7.62,9.24,3.27,9.77,-1,9.64);rim.bezierCurveTo(-8.22,8.13,-5.4,4,-6.41,-2)
 const pool=new T.Mesh(new T.ShapeGeometry(rim,32),new T.MeshPhongMaterial({color:0x244e57,shininess:43,specular:0x88b8c5}))
 pool.rotation.x=-Math.PI/2;pool.position.set(X(820.55),.68,Z(z));pool.receiveShadow=true;scene.add(pool)
 rim.getSpacedPoints(58).forEach(v=>box(X(820.55+v.x),.72,Z(z-v.y),.52+detail()*.5,.32,1.2,0x887b6b,1))
 for(let j=0;j<20;j++){
  const t=j*Math.PI/10,a=819.19+Math.cos(t)*8.42
  if(a>824.26&&Math.abs(Math.sin(t))<.6)continue
  plant(X(a),Z(z+Math.sin(t)*9.55),1.89+detail()*1.14,.24+detail()*.33)
 }
 for(let j=0;j<19;j++){
  const a=detail()*6.28,k=2.91+detail()*2.23
  box(X(820.57+Math.cos(a)*k),.73,Z(z+Math.sin(a)*k*1.17),.14+detail()*.25,.032,.19+detail()*.22,0x5a925d,2)
 }
 // Folded leaf surfaces in one draw call, to keep the courtyard light on phones.
 const vertices=[],colors=[],pts=[]
 const tri=(a,b,c,tint)=>{vertices.push(...a,...b,...c);for(const k of [.93,1,.77])colors.push(tint.r*k,tint.g*k,tint.b*k)}
 for(let s of [-1,1])for(let i=0;i<5;i++)for(let n=0;n<2;n++){
  const x=837.14+i*3.72+detail(),v=z+s*(5.18+4.77*n+detail()*.73)
  const h=2.19+detail()*2.63
  box(X(x),h/2+.41,Z(v),.16,h,.16,0x797745,2)
  for(let j=0;j<11;j++){
   const a=j*2.405+detail()*.44,len=1.42+detail()*1.59,stop=.78+detail()*1.68
   const leaf=(r,y,b=0)=>[X(x+len*r*Math.cos(a)-b*Math.sin(a)),h+y,Z(v+len*r*Math.sin(a)+b*Math.cos(a))]
   const tint=new T.Color([0x4c8d43,0x588d43,0x3b703d,0x326e49,0x609347,0x819843][Math.floor(detail()*6)])
   const root=leaf(0,.39),crest=leaf(.55,stop),tip=leaf(1,stop-.63-detail()*1.41)
   for(const k of [-1,1]){
    const q=leaf(.39,stop-.44,k*.33),v=leaf(.76,stop-.41,k*.29)
    tri(root,q,crest,tint);tri(q,crest,v,tint);tri(crest,v,tip,tint)
   }
  }
 }
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(vertices,3));geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));geo.computeVertexNormals()
 const plants=new T.Mesh(geo,new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}));plants.castShadow=plants.receiveShadow=true;scene.add(plants)
 for(const [a,b] of [[840,207.48],[842,215.39],[863,207],[863,216]]){
  box(X(a),2.2,Z(b),.12,3.64,.12,0x859193,2)
  for(let k of [-1,1])box(X(a+k*.53),4.1,Z(b),1.14,.16,.38,0xeeeede)
 }
}

// DJI 0047 / 0066. Five tall window tiers with a projecting, gridded central bay.
function library(){
 const x=W(319),z=U(266),h=5*3.35
 const part=(u,y,v,w,b,d,col)=>box(X(x)+u,y,Z(z)+v,w,b,d,col)
 for(const s of [-1,1]){
  const v=s*12.16
  const white=0xf3efe5,front=s>0
  const P=(a,y,b,w,H,d,col)=>part(a,y,v+s*b,w,H,d,col)
  P(0,8.44,0,15.2,16.85,2.2,0xeeeae1)
  for(let j=1;j<=4;j++){
   const y=1.78+j*3.35
   P(0,y,1.15,7.87,2.69,.26,0x263746)
   for(let i=-2;i<=2;i++){
    P(i*1.497,y,1.293,1.35,2.51,.084,front&&i===-1&&j===3?0x764050:[0x657882,0x738189,0x526572][Math.abs(i+j)%3])
    P(i*1.497-.67,y,1.39,.114,2.77,.14,0x313b3d)
   }
   for(const line of [-.39,.46])P(0,y+line,1.42,7.87,.115,.11,0x343d40)
   for(const side of [-1,1]){
    P(side*5.92,y,1.12,front?3.08:1.42,front?2.71:1.82,.22,0x44545f)
    if(front){
     for(let i=-1;i<=1;i++)P(side*5.92+i*.94,y,1.32,.097,2.7,.175,0x283944)
     P(side*5.92,y+.46,1.34,3.18,.113,.12,0x4c5a5e)
     P(side*5.92,y-1.45,1.49,3.55,.62,1.46,white)
    }
   }
  }
  for(let i=-3;i<=3;i++){
   P(i*1.01,1.93,1.31,.956,2.84,.24,[0x2c3c42,0x465860,0x3d515e][(3+i)%3])
   P(i*1.01+.46,1.92,1.53,.086,2.85,.15,0x9fa6a7)
   P(i*1.01+.29,1.96,1.64,.05,.72,.09,0xc8bc8d)
  }
  P(0,1.82,1.62,6.98,.096,.096,0xa3342b)
  P(0,3.16,2.79,front?13.61:10.46,.33,front?5.12:3.68,front?0xe6e5df:0xb8b7ad)
  if(front){
   for(let k of [-1,1]){
    P(k*4.24,8.51,1.54,.69,16.9,1.29,white)
    P(k*4.32,1.94,4,.66,3.24,.76,white)
    P(k*4.32,1.96,4.41,.46,2.98,.06,0xdeddd5)
   }
   P(0,18.52,1.18,15.32,4.57,2.63,white)
   P(0,20.66,1.35,15.78,.49,3.1,0xd4d1c7)
   P(0,20.23,1.7,15.58,.31,2.4,white)
   P(0,19.54,1.93,15.51,.16,1.72,0xd1ccbd)
   P(0,18.16,2.39,15.45,2.96,.28,white)
   lettering('館 書 圖',x,18.19,z+v+2.56,8.88,2.01,'#a48448')
   // Dark noticeboard under the white bay. The content is not fixed in the photographs.
   P(0,4.12,5.16,12.2,2.08,.55,0x333a3d)
   P(0,4.13,5.48,11.84,1.88,.15,0x332f33)
   P(0,5.22,5.23,12.47,.16,.87,0x263335)
   for(let k=-4;k<=4;k++)P(k*1.3,3.02,4.04,.082,.36,1.85,0x627379)
  }else{
   P(0,3.77,2.98,10.96,1.36,1.91,white)
   const title=lettering('館 書 圖',x,3.78,z+v-3.97,7.02,1.18,'#a58445')
   title.rotation.y=Math.PI
  }
  const stair=front?9:6
  for(let j=0;j<stair;j++){
   P(0,.34+j*.115,(front?10.24:7.23)-j*.61,front?14.79:10.15,.25,.69,0xa4a49d)
   P(0,.463+j*.115,(front?10.54:7.56)-j*.61,front?14.72:10.26,.054,.075,0xd7d4c9)
  }
  if(front)for(const k of [-1,1])for(let j=0;j<9;j++){
   P(k*7.51,.56+j*.115,10.24-j*.61,.42,.61,.65,0x909393)
   if(j%2===0)P(k*7.1,.96+j*.115,10.24-j*.61,.05,.91,.05,0x566360)
   P(k*7.1,1.42+j*.115,10.24-j*.61,.066,.07,.74,0x566360)
  }
  for(let u of [-47.6,47.6]){
   part(u,h+.78,v,1.02,1.58,.65,white)
   part(u,h/2,v+s*.46,.24,h,.28,0x909ca2)
  }
  plantRoom(x+48.25*s,z+6.13,h+.29,7.35,10.42)
  for(let column of [-1,1])coolers(x+(36.23+column*1.9)*s,z+5.14,h+.31,5,false)
  part(s*26.47,h+.58,1.11,35,.33,.21,0xe9e7e0)
  part(s*44.1,h+.61,6.15,.26,.37,10.28,0xede9df)
  part(24*s,h+.48,0,40,.28,.36,0xbec1ba)
  part(24*s,h+.49,1.12,40,.22,.28,0x8e9796)
 }
 plantRoom(x,z+7.14,h+.31,17.78,9.28)
 for(const u of [-6,6])plantRoom(x+u,z-8,h+.31,3.7,4)
}
fitGroup(library,W(319),U(266),839.55,558.05,101/105.6,22.05/24.32,22.33/16.75)
// DJI 0049–0057. Twin stair enclosures, roof lights, stepped entrance and external landings.
function artSchool(){
 const x=W(278),z=U(525),h=16.75
 const p=(u,y,v,w,b,d,c)=>box(X(x)+u,y,Z(z)+v,w,b,d,c)
 for(const side of [-1,1]){
  plantRoom(x+28.8*side,z,h+.31,3.2,20)
  p(19.9*side,h+.37,0,6.5,.18,10,0x617478)
  for(let i=-3;i<=3;i++)for(let k=-4;k<=4;k++)p(19.9*side+i*.9,h+.49,k*1.07,.75,.14,.85,0xc9d5d1)
 }
 p(0,8.26,-10.35,24.7,16.75,.55,0x45545b)
 for(const u of [-12,-4.9,4.9,12])p(u,8.45,-12.1,.61,16.9,1.1,white)
 for(let j=0;j<5;j++){
  const y=j*3.35+.48
  p(0,y,-12.26,24.3,.37,4.22,white)
  p(0,y,-15.16,10.2,.36,1.94,0xe6e2d9)
  p(0,y+.89,-16.08,10,.095,.11,0x70787c)
  for(let k=-6;k<=6;k++)p(k*.79,y+.50,-16.08,.068,.78,.086,0x949390)
  if(j<4)for(const side of [-1,1])for(let k=0;k<14;k++){
    p(side*(5.1+k*.48),y+k*.239,-12.8,.52,.3,2.8,0xd2cbbc)
  }
 }
 p(0,h+.26,-12.3,25,.45,4.5,white)
 p(0,h+.28,-15,10,.44,2.23,white)
 for(let j=0;j<7;j++)p(0,.18+j*.075,-20+j*.61,11,.25,.65,0xaaa79c)
}
// 丰富西区食堂屋顶的退台、长窗和顶棚
function diningHall(){
 const x=W(763),z=U(506)
 const p=(u,y,v,w,h,d,col)=>box(X(x)+u,y,Z(z)+v,w,h,d,col)
 register(x,z,65.28,51.2,15.9,'西区食堂')
 shade(X(x),Z(z),77,62)
 pad(x,z,72,59,0xbdbbb2,.23)
 p(0,5.78,0,64.3,11.56,50.1,0xebece7)
 for(let s of [-1,1]){
  for(let j=0;j<3;j++){
   const y=2.35+j*3.74
   p(0,y,s*25.1,62.6,2.59,.42,0x43575d)
   p(s*32.2,y,0,.41,2.6,48.8,0x43575d)
   for(let i=-16;i<=16;i++)p(i*1.9,y,s*25.35,.105,2.59,.11,0x96a2a1)
   for(let i=-12;i<=12;i++)p(s*32.46,y,i*1.9,.11,2.59,.105,0x96a2a1)
   p(0,y-.59,s*25.35,62.6,.09,.13,0xa5aeab)
   p(s*32.46,y-.59,0,.12,.1,49,0xa5aeab)
  }
  for(let i=-4;i<=4;i++)p(i*7.9,5.9,s*25.44,.86,11.8,1,white)
  for(let i=-3;i<=3;i++)p(s*32.48,5.9,i*8,1,11.8,.86,white)
  for(let y of [11.74,12.42]){
   p(0,y,s*25.38,65.72,.32,.61,white)
   p(s*32.58,y,0,.62,.32,51.3,white)
  }
  coolers(x+s*29,z,11.84,10,false)
  p(0,13.41,s*20.8,51.2,2.64,.45,0x485860)
  for(let u=-24;u<=24;u+=6)p(u,13.47,s*21,.55,2.8,.63,white)
 }
 p(0,11.69,0,64.7,.27,50.7,0xb4b0a5)
 p(0,13.42,0,52,3.1,41,0x364854)
 p(0,15,0,54.3,.55,43.4,0xecefea)
 for(let i=-26;i<=26;i++)p(i,15.34,0,.12,.14,43.4,0xcbd2d1)
}
fitGroup(diningHall,W(763),U(506),565.51,408.26,.957,.986,1.146)
fitGroup(artSchool,W(278),U(525),864.38,395.56,64.11/60.8,19.52/20.48,19.75/16.75)

const dormGroup=new T.Group(),dormParts=batches.map(()=>[]);scene.add(dormGroup)
// Heights inferred from parallax of the upper parapets and rooftop equipment.
function frontRow(i,x,z){
 fitGroup(()=>southTower(x,i),x,124,x,z,.763,.761,.905)
}
collectGym(()=>{frontRow(1,609.4,116.71);frontRow(2,704.6,116.33)},dormParts)
frontRow(3,793.3,116.23);frontRow(4,854.75,115.92)

const weiwuView=new T.Group(),weiwuParts=batches.map(()=>[])
const beforeWeiwu=scene.children.length
collectGym(()=>fitGroup(weiwu,660,181,656.61,178.47,1.042,.924,1),weiwuParts)
for(const object of scene.children.slice(beforeWeiwu))weiwuView.add(object)
scene.add(weiwuView)
fitGroup(yide,795,210,796.64,211.43,.872,1.008,1.042)
const capturedGym=scene.children.length

const gymGroup=new T.Group(),gymParts=batches.map(()=>[])
scene.add(gymGroup)
function collectGym(fn,parts=gymParts){
 const starts=batches.map(b=>b.length)
 fn()
 batches.forEach((b,i)=>parts[i].push(...b.splice(starts[i])))
}
collectGym(()=>fitGroup(southGym,844,320,841.47,320.53,.94,1.02,.864))
for(const obj of scene.children.slice(capturedGym+1))gymGroup.add(obj)
fitGroup(arcade,636,322,639.49,326.07,.704,1.046,.835)
// Five tiers, full-height stone base and a projecting canopy in the ground photographs.
jinshan()
dreamGate()
// DJI 0089–0091. Blue courts lie north of the stone circle; the western court faces the gym.
function southGrounds(){
 const board=document.createElement('canvas');board.width=512;board.height=960
 const c=board.getContext('2d')
 c.scale(32,32);c.translate(8,15);c.fillStyle='#17b5c9';c.fillRect(-8,-15,16,30)
 c.strokeStyle='#fbf9ea';c.lineWidth=.092;c.strokeRect(-7.48,-13.98,14.96,27.96)
 const line=(x,z,u,v)=>{c.beginPath();c.moveTo(x,z);c.lineTo(u,v);c.stroke()}
 const arc=(x,z,a,b,d)=>{c.beginPath();c.arc(x,z,a,b,d);c.stroke()}
 line(-7.5,0,7.5,0);arc(0,0,1.8,0,Math.PI*2)
 for(let i=0;i<2;i++){
  c.rotate(Math.PI)
  c.fillStyle='#4a8980';c.fillRect(-2.45,-13.94,4.9,5.77)
  c.strokeRect(-2.45,-13.94,4.9,5.77)
  arc(0,-8.17,1.8,0,2*Math.PI);arc(0,-12.4,6.75,.21,Math.PI-.21)
  for(const s of [-1,1])line(6.6*s,-14,6.6*s,-10.99)
 }
 const tex=new T.CanvasTexture(board);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=8
 const paint=new T.MeshLambertMaterial({map:tex})
 const rim=new T.TorusGeometry(.27,.046,6,16),hoopPaint=new T.MeshLambertMaterial({color:0xdd5428})
 for(const x of [683.72,715.92,781.32]){
  const z=327.8
  pad(x,z,19,32,0x448576,.25)
  const court=new T.Mesh(new T.PlaneGeometry(16,30),paint)
  court.rotation.x=-Math.PI/2;court.position.set(X(x),.29,Z(z));court.receiveShadow=true;scene.add(court)
  for(const s of [-1,1]){
   box(X(x),1.98,Z(z+s*14.7),.17,3.52,.17,0x375661)
   box(X(x),3.64,Z(z+s*13.85),.16,.18,1.89,0x375661)
   box(X(x),3.82,Z(z+s*12.92),1.91,1.13,.085,0xf3f3ea)
   box(X(x),3.72,Z(z+s*12.86),.78,.48,.055,0x83a7a8)
   const hoop=new T.Mesh(rim,hoopPaint);hoop.rotation.x=Math.PI/2;hoop.position.set(X(x),3.36,Z(z+s*12.55));scene.add(hoop)
   for(let u of [-15,0,15]){
    box(X(x+s*10.65),3.94,Z(z+u),.12,7.52,.12,0x53636a,2)
    box(X(x+s*10.65),7.81,Z(z+u),.48,.31,1.07,0x91a19e)
    box(X(x+s*10.42),7.8,Z(z+u),.11,.22,1.02,0xfff8d4,3)
   }
  }
 }
 // Wide approach, narrow planted divider and flanking paths between the courts
 pad(748,330,6,65,0xc8c1b4,.28)
 pad(748,328,14,29,0xc8c1b4,.29)
 pad(748,328,5,17,0xefe7d3,.31)
 for(let u=-1;u<=1;u++)for(let i=-5;i<=5;i++)
  box(X(748+u*1.42),1.05,Z(328+i*1.34),1.22,.97,1.16,u?0xb1ab39:0x578045,6)
 for(let x of [734,738,760,765,797])for(let i=0;i<9;i++){
  const z=307+i*4.75
  if(i%2===0)plant(X(x),Z(z),1.65+detail(),detail())
  box(X(x),.98,Z(z+1),1.87,1.12,2.12,i%3?0x759840:0xc5b441,6)
 }
 pad(704,276,96,9,0xd7d0bf,.26)
 ring(748,276,27.47,0xdad4c6,.35)
 ring(748,276,15.19,0xb1afa9,.61)
 ring(748,276,14.94,0xe9e7de,.77)
 // The granite group is on the north side. The planted half and the water jets face the gate.
 const quartz=new T.MeshLambertMaterial({vertexColors:true,flatShading:true})
 const stone=(dx,dz,height,radius,depth,base,kind)=>{
  // Irregular horizontal sections keep the flat face and the point of the main stone.
  const shape=kind===1?[[0,.86,-.09],[.18,1,-.06],[.36,.87,.04],[.5,.84,.01],[.72,.78,-.04],[.89,.55,-.07],[1,.2,.09]]:
   [[0,.92,0],[.25,1,.015],[.54,.88,.06],[.8,.64,-.05],[1,.23,-.09]]
  const noise=(i,j)=>{const a=Math.sin(dx*15+i*516+j*303.71)*45389.23;return a-Math.floor(a)}
  const ring=14,geo=new T.BufferGeometry(),pos=[],colors=[],ix=[],tint=new T.Color(base)
  for(let i=0;i<shape.length;i++){
   const [v,r,offset]=shape[i]
   for(let j=0;j<ring;j++){
    const angle=(j+.5)*Math.PI*2/ring,t=noise(i,j),a=r*(1.01+(t-.5)*.26)
    const u=Math.sin(angle)*a+offset
    let q=Math.cos(angle)*a
    if(kind===1&&Math.cos(angle)>.3)q=.624+.08*t
    pos.push(u*radius,(v+(i&&i<shape.length-1?(noise(i+2,j)-.5)*.113:0))*height,q*depth)
    const f=(.77+t*.36)*(.74+v*.34)
    colors.push(tint.r*f,tint.g*f,tint.b*f)
    if(i>0){
     const k=i*ring+j,l=i*ring+(j+1)%ring
     ix.push(k-ring,l-ring,l,l,k,k-ring)
    }
   }
  }
  const offset=(shape.length-1)*ring
  for(let j=1;j<ring-1;j++)ix.push(offset,offset+j,offset+j+1)
  geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));geo.setIndex(ix)
  geo.computeVertexNormals()
  const model=new T.Mesh(geo,quartz)
  model.position.set(X(748+dx),1.04,Z(276+dz));model.castShadow=model.receiveShadow=true;scene.add(model)
  return model
 }
 for(const args of [[-8.42,6.07,4.39,1.99,1.53,0xb28a59,0],[-4.19,6,2.74,2.35,1.64,0x855e46,0],[0,6.08,6.18,2.21,1.68,0xc89456,1],[4.11,6.05,2.59,2.13,1.51,0x744839,0],[8.2,6.04,3.88,1.97,1.58,0xc89451,0]])stone(...args)
 const plaque=document.createElement('canvas');plaque.width=240;plaque.height=802
 const pen=plaque.getContext('2d')
 pen.font='bold 212px KaiTi, STKaiti, "Kaiti SC", "Noto Serif SC", serif';pen.textAlign='center';pen.textBaseline='middle'
 for(let i=0;i<3;i++){
  const glyph='肯登攀'[i]
  pen.fillStyle='#653222';pen.fillText(glyph,122,153+i*249,211)
  pen.fillStyle='#b4221c';pen.fillText(glyph,118,158+i*249,211)
 }
 const plate=new T.CanvasTexture(plaque);plate.colorSpace=T.SRGBColorSpace;plate.anisotropy=4
 const mark=new T.Mesh(new T.PlaneGeometry(1.54,4.55),new T.MeshLambertMaterial({map:plate,transparent:true,depthWrite:false,alphaTest:.07}))
 mark.position.set(X(748),4.55,Z(283.29));scene.add(mark)
 for(const k of [-1,1]){
  const edge=stone(k*14.26,22.3,1.5,1.75,1.07,0xcba873,0)
  edge.position.y=.42
 }
 // A band of polished stone and dense low shrubs define the edge at eye level.
 for(const [a,y,h,col] of [[14.73,1.07,.56,0xe3dfd6],[14.86,1.36,.13,0xfff8ee],[14.49,1.46,.14,0xb9b7a3],[14.63,.86,.055,0x8f9a9e]]){
  box(X(748),y,Z(276),a,h,a,col,2)
 }
 // The central fountain is set into the green half of the disk.
 ring(748,276,14.19,0x496633,1.54)
 const water=new T.Mesh(new T.CylinderGeometry(13.99,13.99,.17,80,1,false,Math.PI/2,Math.PI),new T.MeshPhongMaterial({color:0x356664,specular:0x405b56,shininess:36}))
 water.position.set(X(748),1.57,Z(276));water.receiveShadow=true;scene.add(water)
 ring(748,276,6.31,0xd9ddcc,1.67);ring(748,276,5.71,0x557644,1.78)
 pad(748,278.84,13,6.03,0x496633,1.86)
 for(const k of [-1,1])pad(748+k*10,276,8.07,.7,0xe3ddc6,1.76)
 for(let j=0;j<88;j++){
  const angle=j*Math.PI/88
  box(X(748+13.51*Math.cos(angle)),1.98,Z(276+13.51*Math.sin(angle)),.89,.55,.79,[0x465b39,0x52653f,0x617c48,0x497545][j%4],6)
 }
 for(let i=0;i<18;i++){
  const x=748-12.36+i*1.45
  box(X(x),1.85,Z(282.1),1.18,.56,1.24,i%3?0x517146:0x6a824d,6)
  for(let j=0;j<5;j++)box(X(x+.63*Math.sin(j*1.26)),1.83+.26*Math.cos(i*3.89+j),Z(284.5+1.05*Math.cos(j*2.1)),.68,.48,.76,(i+j)%3?0x546c39:0x465c36,6)
 }
 // Soft, tapering vertical jets and water ripples, based on the ground photographs.
 const spray=[],ripples=[],foam=new T.Color()
 for(let n=0;n<9;n++){
  const a=(n+.5)/9*Math.PI,b=9.32,ox=X(748+b*Math.cos(a)),oz=Z(276-b*Math.sin(a))
  for(let k=0;k<57;k++){
   const t=((k*89+n*33)%127)/127,rad=.06+(.17+.22*Math.sin(k*7.53))*t
   spray.push(ox+rad*Math.sin(n*21.51+k*2.31),1.69+(.87+.13*Math.sin(k*12.74))*(n===4?7.47:n%2?5.42:4.03)*t,oz+rad*Math.cos(n*13.9+k*2.31))
  }
  const ring=new T.Mesh(new T.RingGeometry(.81,.88,18),new T.MeshBasicMaterial({color:0xcce4dd,transparent:true,opacity:.54,depthWrite:false}))
  ring.position.set(ox,1.706,oz);ring.rotation.x=-Math.PI/2;scene.add(ring)
 }
 const jets=new T.Points(new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(spray,3)),new T.PointsMaterial({color:0xeef7fa,opacity:.51,transparent:true,depthWrite:false,size:2.2,sizeAttenuation:false}))
 jets.name='石景广场喷泉';scene.add(jets);scene.userData.jets=jets



}
southGrounds()

// Window grids and solar hot water along the four dorm roofs, DJI 0068 / 0072
function dormRoofs(){
 const x=569.62,slogans=['政治意识','大局意识','核心意识','看齐意识']
 for(let i=0;i<4;i++){
  const z=[563.57,531.63,499.68,468.26][i],xEnd=x+38.43
  const p=(u,y,v,w,h,d,c)=>box(X(x+u),y,Z(z+v),w,h,d,c)
  p(38.2,9.88,1.16,.81,19.5,12.42,0xf4efe5)
  for(let j=0;j<=6;j++)p(38.48,.21+3.22*j,0,.77,.33,15.65,0xd5dadd)
  lettering(slogans[i],xEnd+.31,18.05,z+1.4,9.56,1.81,'#aa3337').rotation.y=Math.PI/2
  for(let u of [-28,24])plantRoom(x+u,z-1,19.83,6,7)
  for(let u=-30;u<=30;u+=5){
   p(u,20.35,3.6,3.6,.44,2.31,0x637d8a)
   p(u,20.75,4.68,3.72,.51,.57,0xcedce3)
   for(let j=-2;j<=2;j++)p(u+j*.7,20.60,3.43,.072,.12,2.09,0x92adb5)
  }
  p(0,20.17,-4,71,.25,.25,0x928d82)
  coolers(x-10,z-3,19.87,5)
 }
}
// 植被空隙由入口、道路和庭院的位置决定
function westWalks(){
 // One common longitudinal axis from the north gate to the plaza and Dream Gate.
 pad(748,524,11.16,351,0xaaa79e,.32)
 pad(748,699,11.17,17,0xb8b4a9,.32)
 for(const k of [-1,1]){
  pad(748+k*5.77,523,.42,347,0xebe2cf,.35)
  pad(748+k*8.65,473,3.8,231,0xd7cfbe,.29)
 }
 pad(748,351,8,42,0xc8c1b4,.38)

 for(let s of [-1,1]){
  const u=748+s*10.5
  pad(u,636,4.5,116,0xd7cfbe,.28)
  for(let z=590;z<697;z+=8.2){
   const a=748+s*15.25
   if(z<683&&(s>0||z<608||z>676))plant(X(a),Z(z),2.65+detail()*.95,detail()*.46)
   box(X(u),2.15,Z(z+3),.085,4.2,.085,0x505958,2)
   box(X(u),4.37,Z(z+3),.54,.5,.54,0xffedba,3)
   for(let k=0;k<4;k++)box(X(a+s*1.1),.94,Z(z+1.88*k),1.17,1.24,1.33,k%2?0x669342:0x779d4f,6)
  }
  for(let j=0;j<7;j++){
   const u=748+s*(36+j*7.55)
   plant(X(u),Z(689+detail()*6),3.68+detail(),detail()*.5)
   if(j>1)plant(X(u+s*3),Z(699),3.43+detail(),detail()*.55)
  }
  for(let j=0;j<11;j++){
   plant(X(839+s*(9+j*4)),Z(534+detail()*3),2.35+detail()*.86,detail()*.76)
   plant(X(839+s*(10+j*4.8)),Z(581+detail()*3),2.2+detail()*1.51,detail()*.71)
  }
 }
 strip([[839.55,544.61],[839.55,515.75]],4.64,0xd5c6ac,.59)
 strip([[839.55,574],[839.55,605]],11.04,0xbdbbb2,.41)
 for(let i=0;i<=24;i++)pad(839.55,576.1+i*.78,11.05,.038,0x9c9c98,.457)
 for(const k of [-1,1]){
  pad(839.55+k*6.78,585.57,2.42,15.35,0xacaea6,.45)
  for(let j=0;j<12;j++){
   if((j+3*k)%5===0)continue
   const x=839.55+k*(6.44+(j%3)*.27),z=579.51+j*1.17
   for(const dx of [-.58,.58])box(X(x+dx),.74,Z(z),.42,.49,.19,0x485157)
   box(X(x),1,Z(z),1.69,.42,.56,[0x6a7d88,0xe7e6dc,0x496378,0x6b4040][j%4])
   box(X(x+.19*k),1.33,Z(z),.93,.24,.52,0x394448)
   box(X(x-.62*k),1.6,Z(z),.126,.45,.17,0x41484b)
   box(X(x-.64*k),1.83,Z(z),.096,.09,.66,0xaeb6b5)
  }
 }
 box(X(847.68),1.78,Z(582.5),1.66,1.67,1.22,0xbb976f,1)
 lettering('書籍',847.68,1.82,583.65,1.75,.85,'#963924')
 for(const u of [-3,3])box(X(829.67+u),1.97,Z(584),.18,3.21,.26,0x6b7672)
 box(X(829.67),2.17,Z(584),6.7,2.6,.26,0xe6dbc1)
 for(const u of [-1.51,1.51])box(X(829.67+u),2.18,Z(584.17),2.91,2.07,.07,0xa44e37)
 box(X(829.67),3.65,Z(584),7.3,.24,1.22,0x6b7977)
 strip([[795.91,598.75],[795.91,605.86]],4.51)
}

// 批量绘制，沿用西08、西24等历史标注的编号
yideGarden()
dormRoofs()
westWalks()
register(748,83.1,73.6,7.69,16,'圆梦门',4)
register(379,701,13.65,5.39,4.62,'东区校门')
eastRow(8)
moreEast()
register(748,696,23.8,6.4,10,'北大门',20)
// 西区北大门。参照地面图 100–106、243 和 DJI_0434、0435，尺寸为模型单位。
// 站在新世纪大道看向校内，画面左侧是东侧公安岗，右侧是西侧白色值班亭。
function westNorthGate(){
 const x=748,z=709,ox=X(x),oz=Z(z),floorLevel=.21
 const stone=0xeeeae0,edge=0xdfdcd0,seam=0xbab6ac,metal=0x68747a,glass=0x354b55
 const part=(u,y,v,w,h,d,c,k=0)=>box(ox+u,floorLevel+y,oz+v,w,h,d,c,k)
 const paving=(u,v,w,d,c,h=.01)=>part(u,h-.014,v,w,.028,d,c)
 // Independent angled rails and pavement marks share a single instanced draw.
 const beams=[]
 function rail(x1,y1,z1,x2,y2,z2,r,c){
  const a=new T.Vector3(x1,y1,z1),b=new T.Vector3(x2,y2,z2)
  const axis=b.clone().sub(a),length=axis.length()
  beams.push([new T.Matrix4().compose(a.lerp(b,.5),new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),axis.normalize()),new T.Vector3(r,length,r)),c])
 }
 function inscription(words,u,y,v,w,h,ink,back=false,formal=false){
  const c=document.createElement('canvas')
  c.width=1536;c.height=192
  const ctx=c.getContext('2d')
  ctx.fillStyle=ink;ctx.textAlign='center';ctx.textBaseline='middle'
  ctx.font=formal?'bold 144px "Microsoft YaHei",sans-serif':'bold 160px "STXingkai","KaiTi","Kaiti SC",serif'
  const chars=Array.from(words)
  chars.forEach((letter,i)=>ctx.fillText(letter,(i+.5)*c.width/chars.length,99,c.width/chars.length*.97))
  const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4
  const sign=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:tex,alphaTest:.36,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2}))
  sign.position.set(ox+u,floorLevel+y,oz+v)
  if(back)sign.rotation.y=Math.PI
  scene.add(sign)
  return sign
 }
 // 石材铺地、中央禁停网格及边侧人行线
 pad(x,700,51,45,0xbdb9ae,.21)
 pad(x,722.9,48,2,0xc3c0b4,.21)
 for(let u=-24;u<=24;u+=3)paving(u,5,.025,18,0xaba99e)
 for(let v=-4;v<=14;v+=3)paving(0,v,49,.028,0xaba99e)
 const amber=0xdcb354
 for(let s of [-1,1]){
  paving(4.5*s,6,.085,8,amber,.025)
  paving(0,6+s*4,9,.085,amber,.025)
  for(let t=-7;t<9;t+=1.6){
   const a=Math.max(-4.5,t-4),b=Math.min(4.5,t+4)
   if(b>a)rail(a,.016,6+s*(a-t),b,.016,6+s*(b-t),.056,amber)
  }
  for(let i=0;i<4;i++)paving(14*s,4.5+2.75*i,.10,1.45,white,.023)
 }
 // 约 2.45:1 的横梁外轮廓。四块纵深石墙形成一大两小三道门洞。
 const width=23.8,depth=6.4,clear=7.3,top=9.7
 for(const side of [-1,1]){
  for(const [at,w] of [[4.55,1.50],[9.4,1.34]]){
   const u=side*at
   part(u,clear/2,0,w,clear,5.64,stone)
   part(u,.115,0,w+.045,.23,5.68,0xb7b2a6)
   for(let n=1;n<12;n++)part(u,n*clear/12,0,w+.024,.024,5.67,seam)
   for(let v of [-1.42,0,1.42])part(u,clear/2,v,w+.02,clear,.018,0xccc8bd)
  }
 }
 part(0,8.36,0,width,2.12,depth,stone)
 part(0,clear-.024,0,width+.04,.075,depth+.035,0xbdbaaf)
 part(0,9.44,0,width-.48,.07,depth-.4,0x9e9b93)
 for(const s of [-1,1]){
  part(0,9.54,s*3.1,width,.32,.2,stone)
  part(11.8*s,9.54,0,.2,.32,6.2,stone)
  part(0,8.48,s*3.203,width,.018,.012,0xccc8bf)
  for(let i=-9;i<=9;i++)part(i*1.19,8.48,s*3.204,.023,2.35,.013,0xd5d1c6)
 }
 for(let u of [-6.8,-3.4,0,3.4,6.8]){
  part(u,7.23,0,.32,.11,.32,metal,2)
  part(u,7.16,0,.27,.04,.27,0xffedd4,3)
 }
 inscription('北海艺术设计学院',0,8.55,3.24,18.2,1.83,'#ad242a')
 inscription('为人民服务',-.6,8.55,-3.24,11.7,1.85,'#a8232b',true)
 // 门扇收拢，保留中间的步行路径。
 function retract(side,offset,count){
  for(let j=0;j<count;j++){
   let u=side*(offset+.19*j)
   for(const v of [-.18,.18]){
    part(u,.85,v,.045,1.47,.05,0xd3d7d3)
    part(u,1.60,v,.058,.085,.058,metal)
   }
   part(u,1.54,0,.055,.064,.38,0xbfc7c9)
   part(u,.09,0,.084,.16,.32,0x40494e)
   if(j+2<count)for(const t of [-1,1])rail(u,.82+t*.5,.22,u+side*.38,.82-t*.5,.22,.037,0xa3acad)
  }
  part(side*offset,.84,0,.30,1.6,.58,0x8b9290)
  part(side*offset,1.30,.30,.23,.29,.04,0x303c41)
 }
 for(const s of [-1,1]){
  retract(s,2.46,7);retract(s,10.46,12)
  for(const u of [5.58,6.62,7.66,8.49]){
   part(u*s,.49,-1,.22,.96,1.1,0x879393)
   part(u*s,.99,-1,.245,.09,1.12,0x39454b)
   part(u*s,1.1,-.72,.17,.2,.16,0x183336)
  }
 }
 // 两侧雨棚沿街向外展开，内端由两柱支撑，窗台和柜台朝向大门。
 function booth(s){
  const blue=s<0, fascia=blue?0x142664:stone
  const q=(u,y,v,w,h,d,c)=>part(u*s,y,v,w,h,d,c)
  const span=26.2,center=29,front=15.9,back=42.1
  q(center,.055,0,span+.25,.11,9.35,0xa7a599)
  q(31.75,1.68,0,19.8,3.19,8.3,stone)
  q(31.75,.34,0,19.87,.46,8.4,blue?fascia:0xb6b2a8)
  q(center,3.38,0,span,.36,9.2,edge)
  q(center,3.94,0,span,1.10,9.22,fascia)
  q(center,4.51,0,span+.08,.10,9.3,white)
  q(center,4.58,0,span-.48,.07,8.83,0x989690)
  for(const side of [-1,1]){
   q(center,4.68,side*4.5,span,.27,.22,edge)
   q(16.86,1.66,side*3.72,.76,3.22,.78,stone)
   q(16.86,.28,side*3.72,.79,.34,.81,0xb7b5aa)
   q(16.86,1.83,side*4.14,.38,.77,.058,0x174273)
   q(19.35,3.08,side*3.72,5.5,.28,.50,edge)
   if(blue){
    for(const y of [3.49,4.38])q(center,y,side*4.63,span,.054,.04,white)
    inscription('公安  POLICE',s*20.4,3.94,side*4.67,6.9,.85,'#ffffff',side<0,true)
   }else{
    for(let i=1;i<22;i++)q(front+i*1.18,3.94,side*4.62,.012,1.04,.016,0xcecbbc)
   }
   // 服务窗口与侧门
   for(const u of [25.8,30.6,35.4,40.2]){
    q(u,1.92,side*4.17,2.4,1.52,.12,glass)
    q(u,1.14,side*4.25,2.63,.11,.36,0x8e918e)
    q(u,2.24,side*4.24,2.40,.065,.08,metal)
    q(u,1.92,side*4.24,.075,1.51,.08,metal)
   }
   q(23.1,1.31,side*4.18,1.15,2.41,.14,0x252f34)
   q(23.1,1.74,side*4.27,.9,1.27,.08,glass)
   q(23.1,.13,side*4.39,1.5,.14,.65,0x8f9189)
   if(blue)q(32.85,.78,side*4.19,17.6,.13,.10,fascia)
  }
  for(const u of [front+.11,back-.11])q(u,4.68,0,.22,.27,9,edge)
  q(21.81,1.78,0,.14,1.52,5.65,glass)
  q(21.75,2.19,0,.16,.06,5.7,metal)
  q(21.48,1.01,0,.8,.12,5.96,0x8c928e)
  for(const v of [-2.78,-1.39,0,1.39,2.78])q(21.7,1.78,v,.13,1.52,.07,metal)
  if(blue){
   for(const y of [3.49,4.38])q(front-.01,y,0,.05,.055,9.25,white)
   inscription('公安  POLICE',s*(front-.045),3.94,0,7.2,.88,'#fff',false,true).rotation.y=Math.PI/2
  }
  register(x+s*center,z,span,9.2,5,blue?'公安岗亭':'值班亭')
 }
 // 先登记原西25，再添加西26，保证旧楼名仍然匹配。
 booth(1);booth(-1)
 const rails=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshLambertMaterial(),beams.length)
 beams.forEach(([mat,color],i)=>{rails.setMatrixAt(i,mat);rails.setColorAt(i,new T.Color(color))})
 rails.position.set(ox,floorLevel,oz);rails.castShadow=rails.receiveShadow=true;scene.add(rails)
}
fitGroup(westNorthGate,748,709,748,696)
lowAnnex()
// West campus additions sampled from 0287, 0289, 0305, 0310 and 0392.
function entranceCluster(){
 const x=565.62,z=639.19,w=28.1,d=38.46
 buildingAt(x,z,w,d,11.58,'大礼堂',25)
 const {p}=elevation(x,z)
 pad(x,z,w+4,d+4,0xb5b4a8,.31);shade(X(x),Z(z),w+11,d+11)
 p(0,4.51,0,w,9.13,d,0xe8e4d6)
 for(let f=0;f<4;f++){
  const {p,pane}=elevation(x,z,f),width=f%2?d:w,b=(f%2?w:d)/2
  const n=f%2?9:7
  for(let j=0;j<n;j++){
   const a=(j-(n-1)*.5)*width/n
   pane(a,5.34,b+.09,3.26,4.91,3,3,0x465a67,0xabb2ae)
   p(a+width/(n*2),4.52,b+.24,.27,9.04,.59,0xf3efe2)
  }
  p(0,.82,b+.34,width+.8,1.11,.68,0x87877e)
 }
 for(const k of [-1,1]){
  const panel=new T.Mesh(new T.BoxGeometry(15.52,.54,40.2),new T.MeshLambertMaterial({color:0xc5d5df}))
  panel.position.set(X(x+7.71*k),10.49,Z(z));panel.rotation.z=-k*.09;panel.castShadow=panel.receiveShadow=true;scene.add(panel)
  for(let j=-21;j<=21;j++){
   const rib=new T.Mesh(new T.BoxGeometry(15.39,.11,.073),new T.MeshLambertMaterial({color:0xaebdc6}))
   rib.position.set(X(x+7.71*k),10.79,Z(z+j*.92));rib.rotation.z=-k*.09;rib.castShadow=false;scene.add(rib)
  }
 }
 p(0,11.4,0,.37,.28,40.27,0xf4f6ee)
 elevation(x,z,2).porch(0,d/2+.32,11.8,4.57,3.3,'',0x858986)
 const fx=520.34,fz=632.88
 schoolBlock(fx,fz,29.69,16.63,4,'fashion','服装楼')
 Object.assign(buildings.at(-1),{pin:26})
 plantRoom(fx+8.11,fz+1,13.91,9.02,7.27)
 plantRoom(fx-12.95,fz-1.2,13.91,4.21,5.41)
 elevation(fx,fz,2).porch(0,8.62,13.44,4.6,3.6,'')
 coolers(fx-9.8,fz+.91,13.8,5,false)
 // Blue roof, orange crossing, L-shaped street-side group. Assign neutral names for uncertain functions.
 pad(567.9,680.49,42.45,34.58,0x92564c,.28)
 shadeRoof(567.22,680.89,28.07,35.42,7.84,0x378cc8)
 buildingAt(567.22,680.89,28.07,35.42,8.21,'蓝棚球场')
 shadeRoof(534.54,666.39,20,9.41,6.07,0xcd8566)
 eastGallery(537.2,689.21,26.8,13.4,3,2,0,0x98948b)
 buildings.at(-1).name='北门东侧沿街楼'
 eastGallery(507.1,676.38,10.4,35.62,3,1,0,0x8c8b81)
 buildings.at(-1).name='长沙路转角楼'
 for(const a of [523.6,546.1]){
  box(X(a),3.03,Z(666.57),12.92,6.06,8.91,0xe6dbbd)
  roofSlab(a,666.57,12.92,8.91,6.11,0x898a81)
  for(let i=-2;i<=2;i++)elevation(a,666.57).pane(i*2.38,3.16,4.56,1.81,2.98,2,2)
 }
 for(const x of [549.8,581.9])for(let z of [670,684,693]){
  box(X(x),3.84,Z(z),.51,7.78,.51,0x54636a)
  box(X(x),7.71,Z(z),2.09,.17,.62,0x9ca6a5)
 }
 treeBand(546.2,626.1,546.2,655.5,5.53,3.53)
 treeBand(587.4,622,587.4,653,5.81,3.56)
 treeBand(517,619,540,619,6.05,3.65)
}
function westTowersDetail(){
 const {p}=elevation(968.4,545.19)
 // Stepped rooftop crown and twin vent rows on No.11.
 for(const k of [-1,1]){
  for(let j=-5;j<=5;j++){
   if(k<0&&Math.abs(j)<2)continue
   const a=j*7.44
   p(a,57.91,k*2.23,1.46,.83,.92,0xdfddd3)
   p(a,58.43,k*2.23,.34,.21,.34,0x59676e,2)
  }
  for(let q of [0,1])p(k*13,57.66,q*5,14.34,.15,.13,0x6d787d)
 }
 p(0,63.05,-7.45,4.36,1.16,4.23,0xa9c7cd)
 for(let i=-2;i<=2;i++){
  p(i*.86,63.71,-7.45,.072,.14,4.43,0xe2f6f6)
  p(0,63.71,-7.45+i*.86,4.43,.14,.072,0xe2f6f6)
 }

 const front=elevation(692.59,624.62,0)
 front.porch(4,10.14,14.7,4.69,3.37,'',0x767d78)
 plantRoom(706.91,627.52,13.93,4.97,7.22)
 plantRoom(679.64,622.28,13.93,5.1,7.3)
 for(let k=0;k<3;k++)coolers(683.3+k*8.91,630.33,14.1,3)
 // A small sunken ornamental channel follows the two inner courtyards of Gongde.
 for(const x of [797.72,879.42]){
  const bank=[]
  for(let i=-8;i<=8;i++)bank.push([x+i*3.47,644+Math.sin(i*.66)*3.61])
  strip(bank,7.86,0x517446,.44);strip(bank,5.88,0x54817b,.56)
  for(let j=0;j<7;j++)pad(x-1.47+j*.44,644,.39,8.52,0xad9577,.74)
  for(const k of [-1,1])treeBand(x-27,644+k*10.48,x+27,644+k*10.48,5.33,3.37)
 }
 parkBays(660,685.41,30,true)
 parkBays(840.61,681.44,35,true)
 parkBays(992,688.34,22,true)
 shadeRoof(975.69,574.77,28.92,4.93,3.16,0xb6c6c3)
 shadeRoof(548.11,372.82,26.72,4.31,3.19,0xa4b9ba)
}


entranceCluster()
westTowersDetail()
westWorks()
westPlanting()

// The red roof, covered court, zigzag bridge and small pavilion are visible in DJI 0433–0435.
// Descriptive labels only. No assumption about the site's owner or building use.
function southCourtyard(){
 const terra=0xb35f47,paint=0xe7c7a1,cap=0xd47c5c,ang=.359,x=566.9,z=282.86
 const uv=(a,b)=>[x+a*Math.cos(ang)-b*Math.sin(ang),z+b*Math.cos(ang)+a*Math.sin(ang)]
 const piece=(a,y,b,w,h,d,c)=>{
  const [px,pz]=uv(a,b);batches[0].push([X(px),y,Z(pz),w,h,d,c,-ang])
 }
 function hip(a,b,w,d,y,h){
  const pts=[],tints=[],ox=Math.max(0,(w-d)*.5),oz=Math.max(0,(d-w)*.5)
  const corners=[[-w/2,0,-d/2],[w/2,0,-d/2],[w/2,0,d/2],[-w/2,0,d/2]]
  const ridge=[[-ox,h,-oz],[ox,h,-oz],[ox,h,oz],[-ox,h,oz]]
  for(let i=0;i<4;i++){
   const j=(i+1)%4
   for(const v of [corners[i],ridge[i],corners[j],corners[j],ridge[i],ridge[j]])pts.push(...v)
   for(let n=0;n<6;n++)tints.push(1-i*.019,.97-i*.023,.92-i*.025)
  }
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(pts,3));geo.setAttribute('color',new T.Float32BufferAttribute(tints,3));geo.computeVertexNormals()
  const roof=new T.Mesh(geo,new T.MeshLambertMaterial({color:0xc96950,vertexColors:true,side:T.DoubleSide}))
  const [px,pz]=uv(a,b);roof.position.set(X(px),y,Z(pz));roof.rotation.y=-ang;roof.receiveShadow=roof.castShadow=true;scene.add(roof)
  piece(a,y-.09,b,w+.06,.31,d+.06,terra)
  piece(a,y+h,b,ox*2+.44,.26,oz*2+.44,cap)
 }
 function wing(a,b,w,d,h,n){
  const floors=h/n
  piece(a,h/2,b,w,h,d,paint)
  for(const k of [-1,1]){
   const m=Math.round(w/3.46),l=Math.round(d/3.46)
   for(let j=0;j<n;j++){
    for(let i=0;i<m;i++)piece(a+(i-(m-1)/2)*w/m,(j+.56)*floors,b+k*(d/2+.08),2.03,2.15,.18,0x465259)
    for(let i=0;i<l;i++)piece(a+k*(w/2+.07),(j+.56)*floors,b+(i-(l-1)/2)*d/l,.16,2.15,1.99,0x445359)
    piece(a,.51+j*floors,b+k*(d/2+.08),w+.34,.24,.42,0xf0d3ac)
    piece(a+k*(w/2+.08),.51+j*floors,b,.41,.23,d+.33,0xe7ceae)
   }
  }
  hip(a,b,w+1.09,d+1.09,h,Math.min(3.16,w*.23))
 }
 const main=buildingAt(x,z,39.1,37.6,17,'红顶院落',36);main.rot=-ang
 pad(x,z,48,47,0xadab94,.22)
 piece(0,.33,-6,17.4,.29,19.31,0xb38b75)
 for(let a of [-12.73,12.73]){
  wing(a,0,12,34.08,13.65,4)
  for(let k of [-1,1])wing(a*1.37,k*11.03,4.6,6,13.85,4)
  for(let b of [-6,3,10])for(let k of [-1,1]){
   piece(a+3.2*k,15.13,b,1.79,1.41,2.35,terra);hip(a+3.2*k,b,2.49,2.48,15.77,.94)
  }
 }
 wing(0,10.39,25.7,13.22,13.72,4);wing(-16.74,22.8,11.46,12.51,9.57,3)
 wing(0,-17.34,10.47,3.5,8.01,2)
 piece(0,4.23,-22.21,9.7,.68,7,terra)
 for(const k of [-1,1])piece(k*4.13,2.11,-24,.45,4.26,.51,0xe8d5b1)
 piece(7.34,2.03,33.78,16.4,4,25.81,0xb4a694)
 piece(7.34,4.26,33.78,17.33,.52,26.48,0x908c80)
 piece(6.34,5.31,33.16,7.32,.42,22.04,0x4eb2cc)
 for(let j=-5;j<=5;j++)piece(6.34,5.55,33.16+1.93*j,7.4,.09,.13,0x9bcbd0)
 for(let j=0;j<6;j++)piece(18.98,4.59,21.67+2.64*j,2.23,1.36,2.12,0x95a4a2)
 for(let a of [-24,24])for(let b=-17;b<=19;b+=5.69){
  const [xx,zz]=uv(a,b);plant(X(xx),Z(zz),2.8+detail(),detail()*.64)
 }
 // Form the pool directly from its irregular edge and match the jogs in the crossing.
 const shore=[[584,237],[587,231],[594,230],[602,234],[610,234],[620,240],[627,243],[639,251],[643,260],[640,270],[635,273],[623,268],[618,261],[611,261],[598,252],[589,247]]
 const curve=new T.CatmullRomCurve3(shore.map(([a,b])=>new T.Vector3(a,0,b)),true)
 const edge=curve.getSpacedPoints(102),shape=new T.Shape(edge.map(v=>new T.Vector2(v.x,-v.z)))
 const pond=new T.Mesh(new T.ShapeGeometry(shape),new T.MeshPhongMaterial({color:0x28585a,specular:0x799595,shininess:42}))
 pond.rotation.x=-Math.PI/2;pond.position.set(X(0),.71,Z(0));pond.receiveShadow=true;scene.add(pond)
 for(let i=0;i<edge.length;i++){
  const t=edge[i];ring(t.x,t.z,1.83,0xc7bfa9,.52)
  if(i%4===0&&i<82)plant(X(t.x+2.41*Math.sign(t.x-614)),Z(t.z+2.81*Math.sign(t.z-249)),2.09+detail(),detail()*.59)
 }
 const bridge=[[594,230],[591,236],[599,239],[598,243],[604,246],[605.5,242],[615,246],[613.5,250],[623,255],[622,259],[633,263],[636,257]]
 for(let j=1;j<bridge.length;j++){
  const [a,b]=bridge[j-1],[c,d]=bridge[j],L=Math.hypot(c-a,d-b),angle=-Math.atan2(d-b,c-a)
  batches[0].push([X((a+c)/2),1.03,Z((b+d)/2),L+1.12,.38,2.83,0xdbdcd4,angle])
  for(let s of [-1,1]){
   const dx=-s*(d-b)/L*1.22,dz=s*(c-a)/L*1.22
   batches[0].push([X((a+c)/2+dx),1.99,Z((b+d)/2+dz),L+.21,.09,.12,0xb7b9b5,angle])
   for(let i=0;i<Math.ceil(L/1.4);i++){
    const t=i/Math.ceil(L/1.4)
    box(X(a+dx+t*(c-a)),1.58,Z(b+dz+t*(d-b)),.117,.82,.117,0xc1c8c4)
   }
  }
 }
 const qx=627.79,qz=259.2
 ring(qx,qz,4.11,0xdcc9a7,1.29)
 for(let j=0;j<6;j++)box(X(qx+Math.cos(Math.PI*j/3)*3.25),3.09,Z(qz+Math.sin(Math.PI*j/3)*3.25),.34,4.06,.34,0x7b3929,2)
 const roof=new T.Mesh(new T.ConeGeometry(4.99,2.75,6),new T.MeshLambertMaterial({color:terra,flatShading:true}))
 roof.position.set(X(qx),6.38,Z(qz));roof.castShadow=true;scene.add(roof)
 buildingAt(qx,qz,8.3,8.3,7.77,'折桥水亭',37)
 strip([[504,196],[532,209],[556,233],[584,246],[598,269],[590,299]],4.86,0xbab7a8,.38)
 strip([[520,210],[516,286],[516,340],[576,343]],4.85,0xbeb9a9,.37)
 strip([[515,262],[531,236],[551,222],[581,231],[594,230]],2.6,0xd1ae92,.35)
 groveRect(523,214,568,244,7.12,3.15,(a,b)=>Math.abs(b-.79*(a-532)-210)<3)
 treeBand(505,201,501,332,5.33,4.24)
 for(let j=0;j<3;j++){
  let b=230+j*34
  pad(506.8,b,12.8,32.44,0x768854,.29)
  for(let l=-2;l<=2;l++)pad(506.8+2.53*l,b,.31,32.33,0xbab58e,.44)
  for(let k of [-1,1])for(let l=-3;l<=3;l++)box(X(506.8+5.87*k),1.43,Z(b+5*l),.1,2.64,.13,0x8d8c7b)
  for(let l=-3;l<=3;l++)box(X(506.8),2.82,Z(b+5*l),11.95,.12,.17,0xb5b29a)
 }
 for(let i=0;i<4;i++)ring(536+2.9*i,338.53-i*.45,8.18,0x547b6d,.46)
 shadeRoof(622,292,10,9.46,4.3,0x9cadad)
}

const paving=0xc2c0b8
function southLayout(){
 // Measured junctions in 0220, 0414–0418, 0445, 0486 and 0506.
 pad(748,114.7,10.03,45.77,0xdedbd0,.31)
 pad(748,170.3,9.77,41.5,0xdedbd0,.31)
 pad(748,222.7,18.52,62.72,0xdad6ca,.34)
 pad(767,211.43,36.2,21.6,0xd1cdc3,.33)
 pad(755.1,139.71,292.6,8.03,paving,.29)
 ring(748,139.71,13.47,0xd7d1c5,.38);ring(748,139.71,7.65,0xeae1d1,.51);ring(748,139.71,7.13,0x6b9056,.58)
 for(let i=0;i<16;i++){
  const t=i*Math.PI/8
  box(X(748+Math.cos(t)*5),1.26,Z(139.71+Math.sin(t)*4.76),2,.99,2,0x678b42,6)
 }
 box(X(748),2.21,Z(139.71),1.95,3.36,4.73,0xb37844,1)
 // Frontage buildings along Jiangsu Road. The screen stands at the south edge of the open plaza.
 pad(750,94,296,8.85,0xc3c2b9,.34)
 pad(657,121.8,41.6,74,0xc2c0b9,.36)
 pad(657,122,36.4,75,0xc8c7bf,.39)
 for(let j=0;j<13;j++)pad(657,94+j*5.2,36.4,.051,0xb0b2ac,.41)
 for(let j=0;j<6;j++)pad(642+j*5.91,122,.055,69,0xb8b6b2,.415)
 pad(657,82.5,26.9,6.06,0x688548,.4)
 scoreBoard(657,82.5,18.52,7.56,0)
 for(const x of [609.4,704.6,793.3,854.75]){
  pad(x,102,11.4,12.24,paving,.36)
  pad(x,132,11.2,13.4,paving,.34)
  for(const v of [-1,1]){
   pad(x+v*11.55,100.46,14.1,4.31,0x6c8e51,.365)
   pad(x+v*11.55,131.15,14.1,4.13,0x6b8a45,.35)
   for(let j=0;j<4;j++)box(X(x+v*(8.54+2.86*j)),1.29,Z(100.61),2.54,.97,2.27,j%2?0x6d9446:0x5e8646,6)
  }
 }
 for(let k of [-1,1]){
  for(let v of [106,114,122,156,164,172,181,191,227,234,241,248]){
   plant(X(748+k*(v<188?9:14.5)),Z(v),1.79,.26)
   box(X(748+k*(v<188?6.13:10.65)),.78,Z(v),1.23,.79,4.58,0x718b46,6)
  }
  for(let dz of [-10.5,10.5])box(X(748+k*10.86),1.58,Z(140+dz),1.72,2.16,1.48,0xad7945,1)
  for(let j=0;j<16;j++)pad(748+k*8.83,191+j*4.2,1.1,.22,0xeceee2,.38)
  lampLine(748+k*11.39,149.8,6,0,19.77)
 }
 for(let j=0;j<18;j++)pad(748,191+j*3.41,18.41,.061,0xbdb8ac,.371)
 parkBays(605,74,19,true);parkBays(683,74,11,true);parkBays(825,74,21,true)
 for(const x of [568,627,709,786,852])treeBand(x-12,80.4,x+12,80.4,7,2.47,.6)
 shadeRoof(550,84,31.8,7.36,3.38,0x637e88)
 shadeRoof(846,84,31.8,7.36,3.38,0x607a84)
 // Side streets, T junctions, parallel bicycle parking and entrance courts.
 for(const [x,z,w,d] of [
  [501.2,134,6.51,94.3],[542.6,94.6,87.8,7.81],[542,178.53,93.5,7.56],[575.94,136,7.45,100.38],
  [580,189.3,7.3,52.1],[614,212.74,75,7.54],[657,245.3,8.75,69.4],[649,212.74,191,8.19],
  [729.9,174,6.98,75.1],[590,177.5,18,8.88],[611,139.71,65,7.97],[670,139.71,155,7.97],
  [824.52,122,7.39,65.4],[870.51,151.11,95,6.79],[888.01,185.8,7.47,182],
  [915.96,173.7,7.23,186.4],[891.55,210.19,54.5,5.03],[891,232.22,44,5.61],
  [858.56,277.55,178,8.12],[706,277.55,106,8.43],[655.86,318.3,8.11,83.47],
  [802,320.6,6.92,84.61],[889,317.6,7.23,80.21],[713.63,358.15,365.1,8.39],
  [761,351.6,197,4.9],[598.41,300,6.19,62.23],[597,342.1,5.29,34.51]
 ])pad(x,z,w,d,paving,.31)
 for(const x of [598,616,690,707,799,809,837,848])for(let j=0;j<8;j++)pad(x+j*1.04,148,.59,5.57,0xb2887f,.35)
 for(let k of [1,-1]){
  pad(657+19*k,203.89,8.39,5.51,0x46824b,.38)
  box(X(657+19*k),.94,Z(203.89),7.4,1.43,3.94,0x6b9b43,6)
  pad(825+k*14.4,269,21.3,4.5,0x7a9c57,.37)
 }
 parkBays(613,204.22,12,true);parkBays(697,204.22,11,true)
 for(const x of [671,701,727])for(let j=0;j<9;j++){
  const z=297+5.74*j
  box(X(x),1.04,Z(z),.11,2.07,.11,0x675f4c,2)
  box(X(x),2.28,Z(z),1.17,1.51,1.1,j%2?0x718c46:0x90a857,6)
 }
 for(let j=0;j<21;j++){
  const x=663+(j*19.3)%61,z=225+(j*7.6)%39
  box(X(x),.49,Z(z),.61,.34,.66,0xb69c81,1)
 }
 for(let [x,z] of [[728,200],[778,269],[764,227],[729,263],[698,265],[771,335],[774,313],[689,284],[717,348],[846,269]]){
  box(X(x),1.47,Z(z),3.58,2.13,1.62,0xb4855f,1)
 }
 for(let z of [158,189,233,241,249])for(let x of [766,778])plant(X(x),Z(z),2.02,.29)
 for(let x of [788,799,810,856,867,878,886])for(let z of [263.55,286])plant(X(x),Z(z),2.26,.26)
 // Court immediately beside the arcade and the pale roof along its eastern edge.
 pad(614,326,19.3,36.76,0x999e97,.37)
 for(let k of [-1,1]){
  for(let j=0;j<11;j++)box(X(614+k*9.67),2.85,Z(307.83+j*3.66),.13,5.2,.13,0x465f58)
  box(X(614+k*9.67),5.45,Z(326),.13,.17,36.86,0x536866)
  pad(614+k*7.8,326,.15,31.04,0xe6e9df,.43)
 }
 for(let z of [310.51,326,341.49])pad(614,z,15.68,.135,0xe7ebde,.44)
 shadeRoof(600.4,329,6.01,31.4,3.33,0xf4f3e7,true)
 pad(630.27,326,4.32,46.55,paving,.29)
 for(const x of [685.4,717,783])for(const z of [308,344]){
  box(X(x),.75,Z(z),6.1,1.05,1.01,0xb79565)
  for(let j=-2;j<=2;j++)box(X(x+j*.94),.84,Z(z+.51),.27,.51,.06,0x9a523b)
 }
 // Pair of low buildings either side of the side entrance seen by the gym.
 for(const k of [-1,1]){
  const x=898.4,z=277.23+k*17.92
  buildingAt(x,z,7.42,25.41,4.62,'体育馆旁配套房'+(k===1?'北侧':'南侧'))
  const {p,pane}=elevation(x,z,3)
  p(0,2.19,0,25.45,4.34,7.42,0xe0ddcd)
  roofSlab(x,z,7.8,25.61,4.34,0xa4a19b)
  for(let j=-2;j<=2;j++)pane(j*4.1,2.29,3.83,2.37,1.82,3,1)
  p(-k*10.14,3.96,4,6.71,.42,4.7,0xeee6d6)
 }
 treeBand(907,107,907,254,6.91,3.17)
 parkBays(881.3,322.8,15,false)
 treeBand(684,365,724,365,5.5,3.18);treeBand(761,365,870,365,6.2,3.77)
}
southLayout()
southCourtyard()


for(const [id,name,pin] of [['西07','图书馆',6],['西10','艺术楼',12],['西06','行政楼',14]]){
 const b=buildings.find(v=>v.id===id);if(b)Object.assign(b,{name,pin})
}

// Peripheral context in the local south-up frame. Approximate massing only.
const areaLabels=[]
function place(text,x,z,y=1,street=false){
 const el=document.createElement('span');el.className=street?'roadLabel':'district';el.textContent=text
 document.body.append(el);areaLabels.push([el,new T.Vector3(X(x),y,Z(z)),street])
}
// The three campus roads remain visible with or without the city.
for(let [x,z,w,d] of [[540,722,1130,30],[702,52,521,27],[475,387,24,650]]){
 const horizontal=w>d
 pad(x,z,w+4,d+4,0xc6c4b9,-.31)
 pad(x,z,w,d,0x878f91,-.24)
 for(let k=-Math.max(w,d)/2+9;k<Math.max(w,d)/2;k+=14){
  const u=x+(horizontal?k:0),v=z+(horizontal?0:k)
  if(horizontal&&Math.abs(u-475)<25)continue
  for(let n of [-7,0,7])pad(u+(horizontal?0:n),v+(horizontal?n:0),horizontal?6:.45,horizontal?.45:6,n?white:0xf3d997,-.12)
 }
}
for(let z of [722,52])for(let i=-10;i<=10;i+=2)for(let side of [-1,1]){
 pad(475+19*side,z+i,6,1,white,.05)
 pad(475+i,z+21*side,1,6,white,.05)
}
function town(){
 let seed=734
 const rand=()=> (seed=seed*16807%2147483647)/2147483647
 function slab(x,z,w,d,c,y=-.48){box(X(x),y-.2,Z(z),w,.4,d,c)}
 slab(540,480,12000,12000,0xb2b2a0,-1.4)
 function way(x,z,w,d,main=false){
  slab(x,z,w+7,d+7,0xd5d1bf,-.42)
  slab(x,z,w,d,0x8d9291,-.33)
  const along=w>d
  for(let j=-Math.max(w,d)/2+10;j<Math.max(w,d)/2;j+=14){
   const u=x+(along?j:0),v=z+(along?0:j)
   if(main){
    slab(u,v,along?7:.55,along?.55:7,0xf3e9c7,-.16)
    for(let s of [-1,1])slab(u+(along?0:s*7),v+(along?s*7:0),along?6:.38,along?.38:6,0xe5e2d7,-.14)
   }
  }
 }
 way(500,722,4200,30,true);way(500,52,4200,27,true);way(475,440,24,3600,true)
 way(1320,440,22,3600,true);way(-292,440,18,3600)
 for(let x of [475,1320,-292])for(let z of [722,52]){
 slab(x,z,26,30,0x929693,-.06)
 for(let i=-10;i<=10;i+=2)for(let s of [-1,1]){
 slab(x+19*s,z+i,6,1,white,.02);slab(x+i,z+21*s,1,6,white,.02)
 }}
 // Irregular residential compounds, stepped parapets and shaded balcony bands.
 function house(x,z,w,d,h,type){
 let wall=[0xd3cfba,0xbbb9ae,0xd9d0c5,0xc0bfb5][Math.floor(rand()*4)]
 const part=(dx,y,dz,a,b,c,col)=>box(X(x+dx),y,Z(z+dz),a,b,c,col)
 part(0,h/2-1,0,w,h+1,d,wall)
 if(!type){part(-w*.28,h*.45,d*.42,w*.39,h*.94,d*.42,wall)}
 part(0,h,0,w+1,.85,d+1,0xe7e2d4)
 part(0,h+.52,0,w-2,.33,d-2,type?0xb9bab0:rand()<.24?0xb78e70:0xabb2ae)
 part(w*.18,h+1.4,0,w*.25,2.1,d*.52,wall)
 if(type){
  part(-w*.22,h*.5,0,w*.22,h+3,d+5,wall)
  for(let s of [-1,1]){
   for(let y=3;y<h-1;y+=4.2)part(0,y,s*d/2,w-3,1.8,.46,0x7f8584)
   for(let i=-1;i<=1;i++)part(i*w*.32,h*.5,s*d/2,1.6,h,1.25,wall)
   part(s*w*.5,h*.5,0,.5,h-3,d*.32,0xa5aaa5)
  }
 }else for(let s of [-1,1])part(0,h*.54,s*d/2,w-3,h*.32,.35,0x859293)
 }
 function grove(x,z,w,d,count){
 for(let i=0;i<count;i++){
 let a=2+rand()*4
 box(X(x+w*(rand()-.5)),a*.86,Z(z+d*(rand()-.5)),a,a*1.36,a,[0x78926c,0x94a378,0x63816a,0xa8b08a][i%4],1)
 }}
 function estate(x,z,w,d,n,m,high){
 slab(x,z,w,d,high?0xaebb9c:0xc7c4b3,-.79)
 const a=w/n,b=d/m
 for(let j=0;j<m;j++){
 slab(x,z-d/2+(j+.88)*b,w-3,5,0xb2b1a7,-.58)
 for(let i=0;i<n;i++){
 const u=x-w/2+(i+.5+(rand()-.5)*.12)*a,v=z-d/2+(j+.46+(rand()-.5)*.19)*b
 if(high){
 const h=23+rand()*36
 if((i+j*2)%7===3){
  grove(u,v,a*.75,b*.6,22)
  slab(u,v,16,22,0x93a8a1,-.45)
 }else if((j+i*2)%4===1){
  for(const sign of [-1,1])house(u+a*.202*sign,v+sign*3,a*.31,b*.42,h+sign*4,true)
 }else house(u,v,a*(.55+rand()*.23),Math.min(22,b*.43),h,true)
 grove(u,v+b*.31,a*.83,9,12);grove(u-a*.45,v,6,b*.61,5)
 }else{
 for(let s of [-1,1])house(u+s*a*.206,v+rand()*5,a*(.29+rand()*.1),b*(.35+rand()*.24),5+rand()*12,false)
 grove(u,v-b*.32,a*.85,5,5)
 }
 }}
 }
 estate(769,-163,550,382,6,6,true)
 estate(1175,-163,255,375,5,8,false)
 estate(1178,533,266,341,3,6,true)
 estate(1126,238,348,216,4,3,true)
 estate(-128,540,293,351,4,6,true)
 estate(85,527,121,359,2,6,true)
 estate(280,850,331,164,6,4,false)
 estate(699,850,437,167,8,4,false)
 estate(-97,860,391,180,4,3,true)
 estate(253,201,210,117,4,2,false)
 estate(1100,848,350,164,5,3,false)
 estate(50,303,150,65,3,1,false)
 grove(4,196,136,138,150);grove(265,277,215,32,125);grove(395,0,79,143,110);grove(1021,834,90,134,36)
 for(let j=0;j<3;j++)house(418,155+j*51,28,18,9+j*2,false)
 grove(230,299,406,15,90);grove(386,206,30,144,80)
 // Fallow ground and mixed tree canopy opposite the south gate and west of the gym.
 grove(1078,105,218,31,124);grove(1029,304,143,32,96)
 grove(192,116,436,29,134);grove(26,230,86,164,85)
 grove(290,267,309,24,115);grove(404,137,41,127,82)
 for(const [x,z,w,d] of [[85,120,128,28],[225,79,104,12],[340,87,68,15],[226,301,108,18],[1029,104,115,19],[1080,749,232,13]])grove(x,z,w,d,38)
 for(const [x,z,w,d] of [[166,778,166,6],[306,786,137,7],[458,818,9,130],[548,755,91,5],[792,790,222,5],[950,241,6,211],[1070,360,98,6]])way(x,z,w,d)
 for(let x of [945,962,1019,1054,1130])for(let j=0;j<8;j++)grove(x,92+j*31,14,29,12)
 for(let j=0;j<8;j++)grove(135,329+j*46,22,38,28)
 for(let j=0;j<4;j++){
  const x=51+j*101
  slab(x,96,71,25,0xa19f83,-.73);grove(x,96,68,22,18)
 }
 for(const [x,z,w,d] of [[270,-66,55,107],[132,-149,38,76],[67,-8,29,66],[95,220,25,46]]){
 grove(x,z,w*2.6,d*2.4,120)
 for(let i=0;i<4;i++)box(X(x+Math.sin(i*3)*w*.2),-.59,Z(z+i*d*.25),w*(.89+i*.04),.18,d*.59,0x729994,2)
 }
 for(let i=0;i<3;i++){
 estate(505,1080+i*265,1570,245,18,4,i!==0)
 estate(510,-450-i*270,1570,240,18,4,true)
 estate(1500+i*346,483,320,1700,4,22,true)
 estate(-474-i*346,483,320,1700,4,22,i===0)
 }
 for(let x of [475,1320,-292])for(let i=-310;i<1080;i+=10)if(Math.abs(i-722)>26&&Math.abs(i-52)>26)
 for(let s of [-1,1])grove(x+s*15,i,2,2,1)
 for(let z of [722,52])for(let i=-300;i<1320;i+=11)if(Math.abs(i-475)>27)
 for(let s of [-1,1]){
 const clear=z===722&&Math.abs(i-748)<46||z===52&&Math.abs(i-748)<42
 if(clear){rand();rand();rand()}else grove(i,z+s*17,2,2,1)
}
 place('新世纪大道',578,722,1,true);place('长沙路',475,465,2,true);place('江苏路',590,52,2,true)
 place('住宅区',716,23,32);place('沿街商住区',770,831,21);place('住宅区',1126,499,46);place('住宅区',-104,547,62);place('水塘',269,-42,2)
}
const surrounds=new T.Group(),outside=batches.map(()=>[])
scene.add(surrounds)
collectGym(town,outside)
const campusButton=document.getElementById('campusOnly')
campusButton.onclick=()=>{
 surrounds.visible=!surrounds.visible
 campusButton.setAttribute('aria-pressed',String(!surrounds.visible))
 campusButton.textContent=surrounds.visible?'仅看校园':'恢复周边'
 r.shadowMap.needsUpdate=true
 draw()
}

// A local, precomputed sky-visibility texture keeps shadows under the eaves in every season.
function campusOcclusion(){
 const w=1280,h=896,field=new Uint8Array(w*h);field.fill(255)
 function add(x,z,hx,hz,range,power,turn=0){
  const ox=x+624,oz=z+515,ca=Math.cos(turn),sa=Math.sin(turn)
  const ex=Math.abs(ca)*hx+Math.abs(sa)*hz+range,ez=Math.abs(sa)*hx+Math.abs(ca)*hz+range
  for(let j=Math.max(0,Math.floor(oz-ez));j<=Math.min(h-1,Math.ceil(oz+ez));j++){
   for(let i=Math.max(0,Math.floor(ox-ex));i<=Math.min(w-1,Math.ceil(ox+ex));i++){
    const dx=Math.max(0,Math.abs((i-ox)*ca-(j-oz)*sa)-hx),dz=Math.max(0,Math.abs((i-ox)*sa+(j-oz)*ca)-hz)
    const a=1-Math.sqrt(dx*dx+dz*dz)/range
    if(a<=0)continue
    const k=j*w+i
    field[k]=Math.min(field[k],Math.max(56,255-power*a*a))
   }
  }
 }
 for(const b of buildings){
  if(['南12','东34','西24'].includes(b.id))continue
  add(b.x,b.z,b.w/2,b.d/2,Math.min(24,5+b.h*.42),129,b.rot||0)
 }
 for(const [x,y,z,w,b,d] of batches[4])add(x,z,w*.39,d*.39,w*1.96,130)
 for(const [x,y,z,w,b,d] of outside[0])if(b>6&&w>7&&d>6)add(x,z,w/2,d/2,12,90)
 const tex=new T.DataTexture(field,w,h,T.RedFormat)
 tex.magFilter=tex.minFilter=T.LinearFilter;tex.needsUpdate=true
 return tex
}
const subtleShade=campusOcclusion()
const surface=new T.MeshLambertMaterial(),leaves=new T.MeshLambertMaterial({vertexColors:true})
for(const mat of [surface,leaves]){
 mat.onBeforeCompile=shader=>{
 shader.uniforms.skyVisibility={value:subtleShade}
 shader.vertexShader='varying vec3 sitePos;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n sitePos=(instanceMatrix*vec4(position,1.)).xyz;')
 shader.fragmentShader='uniform sampler2D skyVisibility; varying vec3 sitePos;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
 #include <color_fragment>
 vec3 cell=floor(sitePos*3.6);
 vec3 q=fract(cell*.1031);q+=dot(q,q.yzx+33.33);float grit=fract((q.x+q.y)*q.z);
 float mottling=sin(sitePos.x*.29+sin(sitePos.z*.31))*cos(sitePos.z*.27);
 float ao=texture2D(skyVisibility,(sitePos.xz+vec2(624.5,515.5))/vec2(1280.,896.)).r;
 diffuseColor.rgb*=mix(0.98,ao,0.9*(1.-smoothstep(0.,8.,sitePos.y)));
 diffuseColor.rgb*=1.+(grit-.5)*${mat===leaves?'0.32':'0.074'}+mottling*${mat===leaves?'0.145':'0.018'};
 ${mat===leaves?'':`
 if(sitePos.y<.74){
  float field=sin(sitePos.x*.19+sitePos.z*.04)*sin(sitePos.z*.15+sin(sitePos.x*.31));
  float broad=sin(sitePos.x*.062)*cos(sitePos.z*.069);
  float green=smoothstep(.009,.065,diffuseColor.g-diffuseColor.r);
  diffuseColor.rgb*=1.+(grit-.5)*.093+(broad*.12+field*.10+mottling*.048)*green;
 }`}
 `)
 }
 mat.customProgramCacheKey=()=>mat===leaves?'atlas-foliage':'atlas-built'
}

const contactCanvas=document.createElement('canvas');contactCanvas.width=contactCanvas.height=128
const paint=contactCanvas.getContext('2d'),grad=paint.createRadialGradient(64,64,1,64,64,64)
grad.addColorStop(0,'rgba(255,255,255,.57)');grad.addColorStop(.55,'rgba(255,255,255,.32)');grad.addColorStop(1,'rgba(255,255,255,0)')
paint.fillStyle=grad;paint.fillRect(0,0,128,128)
const contact=new T.MeshBasicMaterial({map:new T.CanvasTexture(contactCanvas),transparent:true,depthWrite:false})
// 簇状小枝在近景补轮廓，成片树木只共用一套几何体。
function twigClusters(){
 const points=[],normals=[],colors=[]
 let seed=1871
 const noise=()=> (seed=seed*16807%2147483647)/2147483647
 function vertex(pos,n,v){points.push(...pos.toArray());normals.push(...n.toArray());colors.push(v*.91,v,v*.79)}
 const up=new T.Vector3(0,1,0)
 for(let i=0;i<110;i++){
  const y=2*(i+.5)/110-1,a=i*2.39996+noise()*.21,r=Math.sqrt(1-y*y)
  const normal=new T.Vector3(Math.sin(a)*r,y,Math.cos(a)*r)
  const axis=new T.Vector3().crossVectors(normal,up).normalize()
  const other=new T.Vector3().crossVectors(normal,axis)
  const start=normal.clone().multiplyScalar(.86+noise()*.19)
  const v=(1.16+.43*y)*(.85+.48*noise())
  for(let k=0;k<4;k++){
   const phi=k*1.55+noise()*.28,scale=.116+noise()*.084
   const tip=start.clone().addScaledVector(normal,.09+noise()*.13).addScaledVector(axis,Math.cos(phi)*scale).addScaledVector(other,Math.sin(phi)*scale)
   const wide=axis.clone().multiplyScalar(-Math.sin(phi)).addScaledVector(other,Math.cos(phi))
   const n=normal.clone().addScaledVector(wide,noise()*.72-.36).addScaledVector(up,.36).normalize()
   const mid=start.clone().lerp(tip,.49),left=mid.clone().addScaledVector(wide,scale*.53),right=mid.clone().addScaledVector(wide,-scale*.53)
   vertex(start,n,v*.68);vertex(right,n,v);vertex(tip,n,v*1.2)
   vertex(start,n,v*.68);vertex(tip,n,v*1.2);vertex(left,n,v*.94)
  }
 }
 const geo=new T.BufferGeometry()
 for(const [name,arr] of [['position',points],['color',colors],['normal',normals]])geo.setAttribute(name,new T.Float32BufferAttribute(arr,3))
 return geo
}
const foliageDetail=new T.Group()
scene.add(foliageDetail)
const twigs=twigClusters(),twigMat=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})
const fringe=new T.Group(),northTown=new T.Group(),southTown=new T.Group()
surrounds.add(northTown,southTown)
scene.add(fringe)
function meshGroup(group,item){
 const [x,y,z]=item
 if(group===surrounds&&y>.02){
  if(z>Z(737))return northTown
  if(z<Z(115))return southTown
 }
 if(group===scene&&z<Z(683)&&z>Z(580)&&y>.36&&Math.abs(x-X(748))<188)return fringe
 return group
}
// Clear overhanging shrub clusters and trunks from the new central carriageway.
for(const k of [0,2,4,6])batches[k]=batches[k].filter(([x,y,z,w,h,d])=>!(Math.abs(x-X(748))<6.6&&z>Z(349)&&z<Z(688)&&y>.65&&w<9&&d<9))
const atmosphere=campusAtmosphere()
const shapes=[new T.BoxGeometry(),new T.IcosahedronGeometry(1,1),new T.CylinderGeometry(1,1,1,24),new T.BoxGeometry(),crown(3),new T.PlaneGeometry().rotateX(-Math.PI/2),crown(1)]
const glow=new T.MeshLambertMaterial({emissive:0xffb653})
const lowPoly=[null,new T.IcosahedronGeometry(1,0),new T.CylinderGeometry(1,1,1,8),null,crown(1),null,crown(0)]
const canopyLOD=[],roundProfile=new T.CylinderGeometry(1,1,1,72)
function townColor(hex,type){
 const src=new T.Color(hex)
 const v=.27*src.r+.59*src.g+.14*src.b
 const mixed=new T.Color().setRGB(v*.96+.06,v*.907+.056,v*.795+.051)
 const strength=type===1?.78:.79
 return src.lerp(mixed,strength)
}

for(const [group,parts] of [[scene,batches],[gymGroup,gymParts],[weiwuView,weiwuParts],[dormGroup,dormParts],[surrounds,outside]])parts.forEach((items,k)=>{
 if(!items.length)return
 const cells=new Map()
 for(const row of items){const id=meshGroup(group,row).id+(k===2&&row[3]>3?":round:":":")+Math.floor(row[0]/200)+","+Math.floor(row[2]/200);if(!cells.has(id))cells.set(id,[]);cells.get(id).push(row)}
 for(const items of cells.values()){
 let mesh=new T.InstancedMesh(shapes[k],k===3?glow:k===5?contact:k===4||k===6?leaves:surface,items.length)
 items.forEach(([x,y,z,w,h,d,c,angle],i)=>{const m=new T.Matrix4().makeScale(w,h,d);if(angle)m.premultiply(new T.Matrix4().makeRotationY(angle));mesh.setMatrixAt(i,m.setPosition(x,y,z));mesh.setColorAt(i,group===surrounds?townColor(c,k):new T.Color(c))})
 if(k===2&&items[0][3]>3)mesh.geometry=roundProfile;else if(lowPoly[k])canopyLOD.push([mesh,k])
 if(group!==surrounds)atmosphere.register(mesh,items,k)
 mesh.receiveShadow=true;mesh.castShadow=k!==3&&k!==5;meshGroup(group,items[0]).add(mesh)
 if(k===4){
  const layer=new T.InstancedMesh(twigs,twigMat,items.length)
  layer.instanceMatrix=mesh.instanceMatrix;layer.instanceColor=mesh.instanceColor
  layer.receiveShadow=true
  layer.userData.withGroup=meshGroup(group,items[0])
  foliageDetail.add(layer)
 }
 }
})
// Soft pools of light on the roads and at the entrances. No point lights in the render loop.
function makeNightLamps(){
 const radial=document.createElement('canvas');radial.width=radial.height=96
 const ctx=radial.getContext('2d'),g=ctx.createRadialGradient(48,48,.4,48,48,48)
 for(const [stop,a] of [[0,.98],[.12,.8],[.28,.49],[.58,.17],[1,0]])g.addColorStop(stop,'rgba(255,255,255,'+a+')')
 ctx.fillStyle=g;ctx.fillRect(0,0,96,96)
 const tex=new T.CanvasTexture(radial),points=[],lanterns=[]
 function row(x,z,n,dx,dz,r=13){
  for(let i=0;i<n;i++)points.push([X(x+i*dx),Z(z+i*dz),r])
 }
 for(const k of [-1,1]){
  row(18,722+k*12.57,49,23.6,0,15);row(448,52+k*10.44,28,24.81,0,14.1)
  row(475+k*9.2,67,30,0,22)
  row(748+5.7*k,372,17,0,19.5,12.5);row(748+7.13*k,167,5,0,20.23,13.26)
  row(748+17.1*k,271,2,0,10,12)
  row(748+11.12*k,98,2,0,15,11)
  row(748+k*19.93,696,1,0,0,18)
  row(748+k*17.17,85,1,0,0,17)
  row(657+k*19,114,2,0,18,16)
 }
 row(513,600,23,21.19,0);row(495,357,20,21.4,0)
 row(767,278,7,20,0,11);row(657,220,6,0,22.8)
 row(523,372,10,0,23.2,12);row(615,375,10,0,22.7,11)
 row(904,372,11,0,21.2);row(839,581,2,0,16,14)
 row(379,627,4,0,22);row(410,374,11,0,23)
 row(197,389,9,0,19);row(256,391,8,0,21)
 row(179,547,11,19,0);row(258,627,6,22,0)
 for(const [x,z] of [[776,211],[652,205],[568,141],[748,271],[748,285],[841,291],[615,416],[835,536],[866,380],[675,598],[768,672],[732,672],[609,132],[705,132],[793,132],[854,132],[781,305],[278,600],[337,609]])row(x,z,1,0,0,22)
 for(const [x,y,z,w,h,d] of batches[3])if(y<11&&y>2.1&&w<2.5&&h<.9&&d<2.5)lanterns.push([x,y,z])
 const wash=new T.MeshBasicMaterial({map:tex,color:0xffb960,transparent:true,depthWrite:false,blending:T.AdditiveBlending,toneMapped:false})
 const floorGlow=new T.InstancedMesh(new T.PlaneGeometry(1,1).rotateX(-Math.PI/2),wash,points.length)
 points.forEach(([x,z,w],i)=>floorGlow.setMatrixAt(i,new T.Matrix4().makeScale(w,1,w).setPosition(x,.81,z)))
 const positions=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute([...lanterns.flat(),...points.flatMap(([x,z])=>[x,3.6,z])],3))
 const spark=new T.PointsMaterial({map:tex,color:0xffda95,transparent:true,depthWrite:false,blending:T.AdditiveBlending,size:5,sizeAttenuation:false,opacity:.82})
 const bulbs=new T.Points(positions,spark)
 scene.add(floorGlow,bulbs)
 return ()=>{
  const f=T.MathUtils.smoothstep(glow.emissiveIntensity,.023,.395)
  floorGlow.visible=bulbs.visible=f>.01;wash.opacity=.61*f;spark.opacity=.96*f
  spark.size=Math.max(4,Math.min(15,zoom*2.24+3.94))
 }
}
const updateNight=makeNightLamps()

let yaw=-.29,pitch=.72,zoom=1.15,labels=false,sync=false
let editorDraw=null
const target=new T.Vector3(55,0,-69),pins=[
 ['东校区',310,31,508,0],['西校区',759,36,528,1],['南校区',704,60,216,17],
 ['圆梦门',748,17,83,264],['石景广场',748,13,276,13],['图书馆',839,25,558,16],
 ['东区宿舍',433,21,457,5],['体育馆',841.5,29.2,320.53,22],['唯物楼',656.6,102,178.47,14],
 ['东区运动场',312.8,3,458.61,0],['西区运动场',668.94,3,475.66,28],
 ['艺术楼',864,22,395,1],['艺德楼',796.64,54,211.43,12],['行政楼',692,19,624,2],
 ['西区花园',816,6,470,30],['东区庭院楼',215.5,20,589,0],['唯物楼背面',656.61,102,178.47,15],['近善楼',536.8,31.2,140.4,3],['三层拱廊楼',639.49,15,326,3],['北大门',748,10.5,696,2],['西区11栋',968.4,65,545.19,2],['东区双层亭',341,17,604,247],['东区柱廊',286.24,10.5,612,249],['江苏路全景',748,53,118,278],
 ['大礼堂',565.61,13,639,3],['服装楼',520.34,18,632.88,3],['艺德楼中庭',832,4,211.43,3],
 ['近善楼旁配套房',551.37,11.5,195.47,3],['南区运动场',735,4,326,3],['南区中轴',748,6,222,3],['南区楼高对照',714,45,205,3],['艺德楼与石景广场',776,7,272,3],['唯物楼背屏',657,9,82.5,15],['南北中轴',748,1,396,1],
 ['运动场南侧长廊楼',246,14,344,0],['红顶院落',566.9,17,282.86,3],['折桥水亭',627.79,7,259,3],
 ['东区林间球场',387,4,460,0],['东区场边宿舍',226,25,453,0],['东区教学楼',268,24,663,0],['西区宿舍群',570,24,516,1],['西区食堂',565,20,410,1],['公德楼',838,24,643,1],['伦理楼',666,23,659,1],['西区林间球场',792,5,425,1],['西区沿街场馆',552,11,678,1],['石景广场 · 肯登攀',748,5,282,72]

].map(([name,x,y,z,photo],i)=>{
 let b=document.createElement('button');b.className='pin';b.textContent=name;document.body.append(b)
 spot.add(new Option(name));b.onclick=()=>{spot.selectedIndex=i+1;spot.onchange()}
 return [b,new T.Vector3(X(x),y,Z(z)),photo]
})
const life=campusLife(T,r,scene,cam);let panFrame=0
// Photo-guided landing points. In this view the eye stays still while the user looks around.
const street=(()=>{
 const views={
  4:[[748,2.46,44],[748,9.6,83],68,67],
  5:[[748,2.62,310.16],[748,9.67,282.1],43,72],
  6:[[839.55,2.6,595],[839.55,12.4,567],57,149],
  9:[[656.66,2.46,268.52],[656.67,32,180],185,63],
  10:[[312,2.11,534],[312,14,371],186,1257],
  11:[[637,2.25,514],[733,16,447],148,1315],
  13:[[743.6,2.25,211.44],[786,14.4,211.44],85.4,79],
  17:[[656.95,2.06,92.3],[656.64,27,178],138,65],
  18:[[577.46,2.16,140.4],[556,10.05,140.4],49.3,113],
  20:[[748,2.28,727.9],[748,6.34,696],62.5,136],
  27:[[861.6,2.16,211.43],[806,14.61,211.43],74.3,80],
  30:[[748,2.61,191.61],[748,8.51,286],121,73],
  33:[[657,2.3,108.3],[657,5.43,82.5],40.23,1217],
  34:[[748.4,2.48,675],[748,19.2,380],261,1221],
  37:[[641,2.41,247],[624,4.26,256],36,1433],
  47:[[748,2.62,310.16],[748,9.67,282.1],43,72]
 }
 const api={active:false,views,camera:new T.PerspectiveCamera(53,1,.18,2100),up:0,base:0,magnification:1}
 const {camera}=api
 const atmosphereSky=new T.Mesh(new T.SphereGeometry(1400,36,22),new T.ShaderMaterial({
  side:T.BackSide,depthWrite:false,depthTest:false,fog:false,
  uniforms:{skyTop:{value:new T.Color()},edge:{value:new T.Color()},clouds:{value:0},sun:{value:new T.Vector3()},night:{value:0}},
  vertexShader:'varying vec3 ray;void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:`varying vec3 ray;uniform vec3 skyTop,edge,sun;uniform float clouds,night;
   float hash(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
   float noise(vec2 p){vec2 i=floor(p),u=fract(p);u=u*u*(3.-2.*u);
    return mix(mix(hash(i),hash(i+vec2(1.,0.)),u.x),mix(hash(i+vec2(0.,1.)),hash(i+vec2(1.,1.)),u.x),u.y);}
   void main(){vec3 d=normalize(ray);float a=max(d.y,0.);
    vec3 col=mix(edge,skyTop,smoothstep(.0,.66,a));
    vec2 p=d.xz/(a+.13)*1.48;
    float cl=.59*noise(p)+.24*noise(p*2.64)+.11*noise(p*6.1)+.06*noise(p*14.);
    float shape=smoothstep(.58-clouds*.36,.78-clouds*.27,cl)*smoothstep(.02,.18,a);
    col=mix(col,mix(vec3(.99,.992,1.),vec3(.37,.43,.52),clouds)*(1.-.952*night),shape*.68);
    float bright=max(dot(d,sun),0.);col+=vec3(1.,.88,.6)*pow(bright,28.)*.46*(1.-night)*(1.-clouds);
    float star=step(.9987,hash(floor((d.xz/(.3+a))*450.)))*smoothstep(.24,.59,a);
    col+=star*night*(1.-clouds)*.6;
    gl_FragColor=vec4(col,1.);
    #include <colorspace_fragment>
   }`
 }))
 atmosphereSky.renderOrder=-100;atmosphereSky.frustumCulled=false;atmosphereSky.visible=false;scene.add(atmosphereSky)
 let oldYaw=0
 api.start=n=>{
  const data=views[n]
  if(!data)return
  if(api.active)api.end(false)
  oldYaw=yaw
  const [at,aim,span]=data,dx=at[0]-aim[0],dz=at[2]-aim[2],dy=aim[1]-at[1]
  camera.position.set(X(at[0]),at[1],Z(at[2]))
  yaw=Math.atan2(dx,dz);api.up=Math.atan2(dy,Math.hypot(dx,dz));api.station=n
  api.base=span/Math.hypot(dx,dz,dy);api.active=true;api.magnification=1
  document.body.classList.add('onFoot');draw()
 }
 api.end=(paint=true)=>{
  if(!api.active)return
  yaw=oldYaw;api.active=false;atmosphereSky.visible=false
  document.body.classList.remove('onFoot')
  if(paint)draw()
 }
 api.scale=(factor,paint=true)=>{api.magnification=T.MathUtils.clamp(api.magnification*factor,.68,3.4);if(paint)draw()}
 api.render=callback=>{
  const ratio=innerWidth/innerHeight,d=api.up
  camera.aspect=ratio
  const span=api.base*(ratio<1?.80:1)
  camera.fov=T.MathUtils.clamp(Math.atan(span/ratio*.5/api.magnification)*360/Math.PI,15,ratio<1?107:90)
  camera.rotation.set(d,yaw,0,'YXZ');camera.updateProjectionMatrix();camera.updateMatrixWorld()
  const u=atmosphereSky.material.uniforms
  const climate=atmosphere.weather,clouds=({clear:.03,clouds:.47,overcast:.8,fog:.86,storm:1,rain:.88,snow:.78,cover:.21})[climate]||.1
  const night=T.MathUtils.clamp(1-(sky.intensity-.77)*1.15,0,1)
  const h=+hour.value/60
  const evening=Math.max(0,1-Math.min(Math.abs(h-6.5),Math.abs(h-18.38))/1.2)
  u.sun.value.copy(sunDir).normalize()
  u.skyTop.value.set(0x5295d6).lerp(new T.Color(0xb4bfca),clouds).lerp(new T.Color(0x0e1b38),night)
  u.edge.value.set(0xdbe8ee).lerp(new T.Color(0xffac76),evening*(1-clouds)).lerp(new T.Color(0x334464),night)
  u.night.value=night;u.clouds.value=clouds
  atmosphereSky.position.copy(camera.position);atmosphereSky.visible=true
  const fog=scene.fog
  scene.fog=new T.Fog(u.edge.value,climate==='fog'?4:69,climate==='fog'?155:450-clouds*170)
  try{callback(camera)}finally{scene.fog=fog;atmosphereSky.visible=false}
 }
 return api
})()


let mapHome=true
function overviewPose(){
 const tall=innerHeight>innerWidth*1.15
 if(tall){
  yaw=Math.PI*.5;pitch=1.048;target.set(X(588),6,Z(386))
  frameWidth(707,1150)
 }else{
  yaw=-.365;pitch=.698;target.set(X(598),11,Z(404))
  frameWidth(1114,718)
  zoom*=1.085
 }
}
overviewPose()

// 石景广场至南门环岛、北门进校道两组航拍中心坐标。模型 +Z 轴指向北偏西约 17°。
const campusBearing=17*Math.PI/180
const bearingDial=document.getElementById('bearing'),directions=bearingDial.querySelectorAll('.legend')
let previousBearing
function updateCompass(){
 if(previousBearing===yaw)return
 previousBearing=yaw
 const angle=yaw+Math.PI+campusBearing
 bearingDial.style.transform='rotate('+angle+'rad)'
 const northText=bearingDial.querySelector('text');northText.setAttribute('transform','rotate('+(-angle*180/Math.PI)+' 25 5.8)')
 for(const label of directions)label.style.transform='rotate('+(-angle)+'rad)'
}
document.getElementById('compass').onclick=()=>{yaw=Math.PI-campusBearing;draw()}
const anglePicker=document.getElementById('gateAngles')
const gateShots=[
 // offset, yaw, elevation, width, target height, source frame
 [0,0,.155,69,5,103],[-15.3,.58,.20,39,3.95,102],[15.3,-.58,.20,39,3.95,100],
 [0,Math.PI,.135,69,5,106],[0,-.04,.91,131,1.6,-1]
]
let gateShot=0
function gatePose(n){
 const [u,az,el,w,h]=gateShots[n]
 gateShot=n
 target.set(X(748+u),h,Z(n===4?684:696))
 yaw=az;pitch=el
 zoom=Math.min(44,Math.max(860*innerWidth/innerHeight,1220)/Math.max(w,innerWidth/innerHeight*(n===4?83:33)))
 draw()
}
Array.from(anglePicker.children).forEach((b,i)=>b.onclick=()=>{
 if(i<5){gatePose(i);return}
 const img=gateShots[gateShot][5]
 showPhoto(img<0?2:window.mapPhotos.photoCount+img)
})
function draw(){
 const atGate=spot.selectedIndex===20
 anglePicker.hidden=!atGate
 if(atGate){
  for(let k=0;k<5;k++){
   const [u,az,el]=gateShots[k]
   anglePicker.children[k].setAttribute('aria-pressed',String(Math.cos(yaw-az)>.995&&Math.abs(pitch-el)<.09&&Math.abs(target.x-X(748+u))<5))
   if(anglePicker.children[k].getAttribute('aria-pressed')==='true')gateShot=k
  }
 }

 updateCompass()
 const W=innerWidth,H=innerHeight,scale=Math.max(860/H,1220/W)/zoom
 // Keep the focus in the visible part of the map while the weather sheet is open.
 const env=document.getElementById('climate'),open=!env.hidden
 const bottomSheet=open&&W<=700&&H>570
 const left=0
 const up=0
 Object.assign(cam,{left:-W*scale/2+left,right:W*scale/2+left,top:H*scale/2-up,bottom:-H*scale/2-up})
 // 隔离遮挡物而非剪断地面。环绕校门时保留两边建筑与铺装。
 const northView=spot.selectedIndex===20&&pitch<.56&&zoom>5&&Math.abs(target.z-Z(696))<29
 northTown.visible=!((northView||[23,25,26].includes(spot.selectedIndex)&&pitch<.63)&&Math.cos(yaw)>.38)
 fringe.visible=!(northView&&Math.cos(yaw)<-.48)
 southTown.visible=!([4,17,24,33].includes(spot.selectedIndex)&&Math.cos(yaw)<-.57&&pitch<.48)
 const precision=document.getElementById('quality').value
 const pxPerMetre=1/scale
 const fullGeometry=street.active&&precision!=="eco"||precision==='high'||precision!=='eco'&&pxPerMetre>2.65
 for(const [obj,k] of canopyLOD)obj.geometry=fullGeometry?shapes[k]:lowPoly[k]
 foliageDetail.visible=street.active&&precision!=="eco"||pxPerMetre>(precision==='eco'?8:precision==='high'?1.55:2.92)
 updateNight()
 if(foliageDetail.visible)for(const obj of foliageDetail.children)obj.visible=obj.userData.withGroup.visible
 const stoneClose=spot.selectedIndex===47&&pitch<.44&&zoom>6&&Math.abs(target.z-Z(282))<30
 cam.near=stoneClose?2663:1
 const jets=scene.userData.jets
 jets.visible=glow.emissiveIntensity<.84&&(+hour.value>=390&&+hour.value<1320)&&pxPerMetre>1.65
 jets.material.size=Math.min(5.5,Math.max(1.1,pxPerMetre*.147))
 cam.updateProjectionMatrix()
 cam.position.setFromSphericalCoords(2700,Math.PI/2-pitch,yaw).add(target);cam.lookAt(target)
 dormGroup.visible=!((spot.selectedIndex===17&&Math.cos(yaw)<-.4&&pitch<1.18)||(spot.selectedIndex===18&&pitch<.95&&zoom>6&&Math.sin(yaw)>.41))
 gymGroup.visible=!(spot.selectedIndex===12&&zoom>5&&pitch<.91&&Math.cos(yaw)<-.5)
 // In the entrance view the camera is between the two buildings.
 weiwuView.visible=!(([13,32,8].includes(spot.selectedIndex)&&Math.sin(yaw)<-.78&&pitch<.89&&zoom>4&&target.x>X(753))||(spot.selectedIndex===18&&Math.sin(yaw)>.38&&zoom>6&&pitch<.93&&target.z<Z(200))||(spot.selectedIndex===33&&Math.cos(yaw)>.27&&pitch<1.31&&target.z<Z(142)))
 const size=street.active?143:Math.min(650,Math.max(70,870/zoom))
 const shadowKey=[street.active&&street.station,fullGeometry,precision,target.x,target.y,target.z,size,sunDir.x,sunDir.y,weiwuView.visible,gymGroup.visible,dormGroup.visible,northTown.visible,southTown.visible,fringe.visible].join(",")
 if(scene.userData.shadowKey!==shadowKey){r.shadowMap.needsUpdate=true;scene.userData.shadowKey=shadowKey}
 const focusPoint=street.active?street.camera.position:target
 sun.target.position.copy(focusPoint);sun.target.updateMatrixWorld()
 sun.position.copy(sunDir).add(focusPoint)
 Object.assign(sun.shadow.camera,{left:-size,right:size,top:size,bottom:-size})
 sun.shadow.camera.updateProjectionMatrix()
 document.body.style.setProperty('--soft',Math.min(5,1.85+zoom*.58)+'px')
 if(street.active)street.render(eye=>life.render(+hour.value,eye))
 else life.render(+hour.value,cam)
 for(const [el,pos,street] of areaLabels){
 const p=pos.clone().project(cam)
 el.hidden=(!street&&!surrounds.visible)||!labels||(!street&&spot.selectedIndex>3)||Math.abs(p.x)>.93||Math.abs(p.y)>.89||(!street&&W<650)
 el.style.left=(1+p.x)*W/2+'px';el.style.top=(1-p.y)*H/2+'px'
 }
 const used=[]
 pins.forEach(([b,p],i)=>{
 let v=p.clone().project(cam),x=(1+v.x)*W/2,y=(1-v.y)*H/2-14
 b.hidden=document.body.classList.contains("all-names")||!labels||spot.selectedIndex>=27||(i>=26&&i!==27&&![35,36,37,38,41,42,43].includes(i))||(spot.selectedIndex===3&&i>=3&&p.z>Z(350))||(spot.selectedIndex===20&&pitch<.7)||(spot.selectedIndex===5&&pitch>1.15)||x<40||x>W-40||y<48||y>H-80||(spot.selectedIndex?(spot.selectedIndex<=3?(i<3||Math.abs(p.x-target.x)>[0,154,275,223][spot.selectedIndex]||Math.abs(p.z-target.z)>[0,203,181,140][spot.selectedIndex]):spot.selectedIndex!==i+1):i>2||used.some(([a,c])=>Math.abs(a-x)<74&&Math.abs(c-y)<38))
 const labelWidth=Math.min(164,Array.from(b.textContent).length*(W<700?11:13)+(W<700?17:31))
 if(!b.hidden&&used.some(([a,c,w])=>Math.abs(a-x)<(w+labelWidth)*.5+5&&Math.abs(c-y)<(W<700?30:39)))b.hidden=true
 if(spot.selectedIndex===15&&pitch>1.5)b.hidden=true
 if(!b.hidden)used.push([x,y,labelWidth])
 Object.assign(b.style,{left:x+'px',top:y+'px'})
 })
 if(editorDraw)editorDraw(used)
 if(window.atlasUpdate)window.atlasUpdate()
 // At small sizes allow the higher priority building labels to take precedence.
 for(const [el,pos,street] of areaLabels){
  if(el.hidden)continue
  const x=parseFloat(el.style.left),y=parseFloat(el.style.top)
  if(used.some(([u,v,w])=>Math.abs(u-x)<(w+el.textContent.length*13+15)*.5&&Math.abs(v-y)<28))el.hidden=true
 }
}
const sunDir=new T.Vector3()
function light(){
 if(sync){let now=new Date();hour.value=(now.getUTCHours()+8)%24*60+now.getUTCMinutes()}
 let t=+hour.value,h=t/60,a=(h-[6.25,5.95,6.35,7.22][atmosphere.season])*Math.PI/[12.57,13.43,12.14,10.72][atmosphere.season],f=T.MathUtils.smoothstep(Math.sin(a),-.15,.38)
 clock.value=[Math.floor(h),t%60].map(v=>String(v).padStart(2,'0')).join(':')
 sunDir.set(-Math.cos(a)*245,50+Math.max(0,Math.sin(a))*[220,260,202,158][atmosphere.season],-[124,64,149,201][atmosphere.season]).multiplyScalar(4)
 sun.color.set(0xff8e47).lerp(new T.Color(0xffefd9),Math.max(0,Math.sin(a)))
 sun.intensity=2.38*f;sky.intensity=.78+.99*f;sky.color.set(0x7397dc).lerp(new T.Color(0xddeaff),f)
 glow.emissiveIntensity=(1-f)*(h<6||h>=23.5?.29:.83)
 scene.background=new T.Color(0x11263f).lerp(new T.Color(0xc4d0c3),f)
 document.body.classList.toggle('dark',f<.34);atmosphere.daylight(f,h);draw()
}
onresize=()=>{
 // Keep the WebGL drawing buffer independent of the phone's layout viewport.
 const w=document.documentElement.clientWidth,h=document.documentElement.clientHeight
 if(mapHome&&!spot.selectedIndex&&!document.body.classList.contains("editing")&&!document.body.classList.contains("all-names"))overviewPose()
 const quality=document.getElementById('quality').value
 const scale=quality==='high'?Math.min(2.35,Math.max(devicePixelRatio,1.5)):quality==='eco'?1:Math.min(devicePixelRatio,1.85)
 r.setPixelRatio(Math.min(scale,Math.sqrt(5400000/(w*h))))
 r.setSize(w,h,false)
 light()
}
function frameWidth(w,d){
 const W=innerWidth,H=innerHeight
 zoom=T.MathUtils.clamp(Math.max(860/H,1220/W)/Math.max(w/W,d/H),.65,44)
}
spot.onchange=()=>{
 mapHome=false
 if(!spot.selectedIndex)return reset.onclick()
 target.copy(pins[spot.selectedIndex-1][1]);target.y*=.42;let id=spot.selectedIndex
 zoom=id<4?[0,1.99,1.85,2.3][id]:id===4?6:id===13||id===8?7.2:4;pitch=id===4?.23:id===13?.31:id===8?.45:.85;yaw=id===4?3.1:id===8?.67:id===13?.10:-.18
 if(id===10||id===11){zoom=Math.max(860/innerHeight,1220/innerWidth)/Math.max(155/innerWidth,218/(innerHeight*.74));pitch=1.36;yaw=0}
 if(id===3){
   target.set(X(703),22,Z(208));pitch=1.1;yaw=0
   zoom=Math.max(860/innerHeight,1220/innerWidth)/Math.max(508/innerWidth,463/innerHeight)
  }
 if(id===9||id===17){frameWidth(183,158);pitch=id===9?.18:.22;yaw=id===9?.11:Math.PI+.16}
 if(id===15){target.set(X(831),0,Z(464));frameWidth(186,164);pitch=1.569;yaw=-Math.PI/2}
 if(id>=18){zoom=10;pitch=id===20?.2:.31;yaw=.13}
 if(id===19){yaw=1.53;pitch=.24;frameWidth(83,54);target.y=8}
 if(id===20){gatePose(0);return}
 if(id===22||id===23){zoom=14;pitch=id===22?.36:.47;yaw=id===22?-.35:.05}
 if(id===21){frameWidth(164,126);pitch=.4;yaw=-.36;target.y=28}
 if(id===8){frameWidth(116,92);yaw=-1.39;pitch=.31;target.y=16}
 if(id===13){yaw=-1.57;pitch=.29;frameWidth(159,99);target.y=23.3}
 if(id===18){yaw=1.32;pitch=.42;target.y=14;zoom=11.9}
 if(id===6){frameWidth(140,78);pitch=.376;yaw=-.087;target.y=13.4}
 if(id===12){frameWidth(109,73);pitch=.58;yaw=Math.PI+.18;target.y=9}
 if(id===4){yaw=Math.PI;pitch=.135;frameWidth(112,64);target.y=8.7}
 if(id===25||id===26){yaw=-.47;pitch=.75;zoom=12;target.y=7}
 if(id===27){pitch=1.569;yaw=innerWidth<innerHeight?0:-Math.PI/2;frameWidth(innerWidth<innerHeight?101:124,innerWidth<innerHeight?146:93);target.y=0}
 if(id===28){pitch=1.29;yaw=.08;zoom=9}
 if(id===29){target.set(X(696),0,Z(317));pitch=1.535;yaw=0;zoom=innerWidth<701?5:4.75}
 if(id===30){pitch=1.569;yaw=innerWidth<innerHeight?0:-Math.PI/2;zoom=3.68;target.z=Z(225)}
 if(id===31){pitch=.46;yaw=.23;zoom=3.05;target.y=42}
 if(id===24){yaw=Math.PI;pitch=.08;zoom=Math.min(4,innerWidth/innerHeight*2.55)}
 if(id===34){yaw=innerWidth>innerHeight?-Math.PI/2:0;pitch=1.569;zoom=Math.max(860/innerHeight,1220/innerWidth)*Math.max(innerWidth,innerHeight)/760}
 if(id===32){yaw=-Math.PI/2;pitch=.38;zoom=4.91;target.set(X(783),11,Z(276))}
 if(id===33){yaw=.014;pitch=.49;frameWidth(74,51);target.y=6.6}
 if(id===1||id===2){
  yaw=0;pitch=1.185;target.set(X(id===1?310:759),9,Z(id===1?504:527))
  frameWidth(id===1?345:594,id===1?518:474)
 }
 if(id===7){yaw=innerWidth<innerHeight?-.22:-1.64;pitch=innerWidth<innerHeight?1.04:.78;target.set(X(429),6,Z(483));frameWidth(innerWidth<innerHeight?151:309,innerWidth<innerHeight?265:164)}
 if(id===14){yaw=-.36;pitch=.62;target.y=11;frameWidth(126,95)}
 if(id===16){yaw=.16;pitch=.84;target.y=8;frameWidth(114,98)}
 if(id===18){yaw=1.49;pitch=.36;target.y=14;frameWidth(108,74)}
 if(id===22){yaw=-.44;pitch=.55;frameWidth(45,41);target.y=6.3}
 if(id===23){pitch=.59;frameWidth(68,43);target.y=4.85;yaw=.03}
 if(id===25||id===26){yaw=-.41;pitch=.77;target.y=8;frameWidth(98,87)}
 if(id===28){yaw=3.08;pitch=1.23;target.set(X(543),6,Z(175));frameWidth(107,84)}
 if(id===31){target.set(X(706),39,Z(160));yaw=3.02;pitch=.59;frameWidth(409,239)}
 if(id>=35&&id<=46){
  const [az,el,dx,dz,ty]=[[.21,.74,108,68,6],[-.32,.95,126,114,7],[.48,1.08,95,81,3],[1.57,1.46,135,77,3],[1.54,.56,207,125,10],[.49,.86,138,116,8],[-.29,1.17,162,208,12],[.4,.71,128,93,7],[.25,1.05,196,154,8],[-.18,.9,181,138,9],[1.57,1.48,117,100,3],[.28,.94,164,128,7]][id-35]
  yaw=az;pitch=el;target.y=ty;frameWidth(dx,dz)
 }
 if(id===47){target.set(X(748),5.46,Z(282.1));frameWidth(innerWidth<innerHeight?34:41,21.5);pitch=.145;yaw=0}
 if(id===5){frameWidth(192,156);target.set(X(750),0,Z(279));pitch=1.42;yaw=-Math.PI/2}
 draw()
}
reset.onclick=()=>{spot.selectedIndex=0;mapHome=true;overviewPose();draw()}
function magnify(f){if(street.active)return street.scale(f);mapHome=false;zoom=T.MathUtils.clamp(zoom*f,.65,45);draw()}
plus.onclick=()=>magnify(1.25);minus.onclick=()=>magnify(.8)
canvas.onwheel=e=>magnify(Math.exp(-e.deltaY*.001))
const fingers=new Map()
let moved=false,mode=false
const panButton=document.getElementById('panMode')
panButton.onclick=()=>{mode=!mode;panButton.textContent=mode?'旋转':'平移';panButton.classList.toggle('active',mode)}
canvas.oncontextmenu=e=>e.preventDefault()
canvas.onpointerdown=e=>{
 if(!fingers.size){moved=false;canvas.downAt=[e.clientX,e.clientY]}else moved=true
 fingers.set(e.pointerId,[e.clientX,e.clientY]);canvas.setPointerCapture(e.pointerId)
}
canvas.onlostpointercapture=e=>fingers.delete(e.pointerId)
canvas.onpointercancel=canvas.onpointerup=e=>fingers.delete(e.pointerId)
canvas.onpointermove=e=>{
 const old=fingers.get(e.pointerId);if(!old)return
 let dx=e.clientX-old[0],dy=e.clientY-old[1]
 if(!dx&&!dy)return
 mapHome=false
 if(Math.hypot(e.clientX-canvas.downAt[0],e.clientY-canvas.downAt[1])>4||fingers.size>1)moved=true
 fingers.set(e.pointerId,[e.clientX,e.clientY])
 if(street.active){
  if(fingers.size===2){
   const p=[...fingers].find(([k])=>k!==e.pointerId)[1]
   street.scale(Math.hypot(e.clientX-p[0],e.clientY-p[1])/Math.max(1,Math.hypot(old[0]-p[0],old[1]-p[1])),false)
  }else{
   const speed=Math.min(.007,.97*street.camera.fov/innerHeight*Math.PI/180)
   yaw+=dx*speed;street.up=T.MathUtils.clamp(street.up+dy*speed,-.95,1.42)
  }
  if(!panFrame)panFrame=requestAnimationFrame(()=>{panFrame=0;draw()})
  return
 }
 if(fingers.size===2){
 const p=[...fingers].find(([k])=>k!==e.pointerId)[1]
 zoom=T.MathUtils.clamp(zoom*Math.hypot(e.clientX-p[0],e.clientY-p[1])/Math.max(1,Math.hypot(old[0]-p[0],old[1]-p[1])),.65,45)
 const before=Math.atan2(old[1]-p[1],old[0]-p[0]),after=Math.atan2(e.clientY-p[1],e.clientX-p[0])
 if(Math.hypot(old[0]-p[0],old[1]-p[1])>24)yaw-=Math.atan2(Math.sin(after-before),Math.cos(after-before))
 dx*=.5;dy*=.5
 }
 if(fingers.size===1&&(mode||e.shiftKey||e.buttons===2)){
 yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.006,.22,1.569)
 }else{
 const unit=(cam.right-cam.left)/innerWidth
 dy/=Math.sin(pitch)
 target.x=T.MathUtils.clamp(target.x-unit*(dx*Math.cos(yaw)+dy*Math.sin(yaw)),-950,950)
 target.z=T.MathUtils.clamp(target.z-unit*(dy*Math.cos(yaw)-dx*Math.sin(yaw)),-760,690)
 }
 if(!panFrame)panFrame=requestAnimationFrame(()=>{panFrame=0;draw()})
}
topview.onclick=()=>{pitch=pitch>1.55?.73:1.569;draw()}
tags.onclick=()=>{if(document.body.classList.contains('all-names')){document.getElementById('nameMode').click();labels=false}else labels=!labels;draw()}
onresize();atmosphere.start()



let current=0
const captions=['东区俯瞰 · DJI 0427','西区与南区 · DJI 0431','西区正面 · DJI 0434','三校区全景 · DJI 0435','西校区航拍 · 花园','东校区航拍','圆梦门 · 何汝鑫','石景广场 · 何汝鑫','体育馆 · DSC01993','体育馆 · 侧面','体育馆 · 转角','艺德楼 · 正面','艺德楼 · 入口','南区石景 · 广场','唯物楼 · 正面','唯物楼 · 背面','西区图书馆 · 入口','DJI 0756 南区中轴','DJI 0759 环岛','DJI 0772 石景广场','DJI 0781 花园步道','DJI 0809 西区楼群','DJI 0831 体育馆入口','DJI 0835 体育馆屋顶','DJI 0841 水榭','DJI 0842 西区跑道','DJI 0844 运动场','DJI 0848 跑道弯道','DJI 0849 运动场全景','DJI 0854 草坪','DJI 0856 花园全景','DJI 0861 亭桥','DJI 0864 运动场与宿舍']
function showPhoto(i){
 current=(i+captions.length)%captions.length
 picture.src='photo-preview-unavailable.svg'
 caption.textContent=(current+1)+' / '+captions.length+'　'+captions[current]
 if(!gallery.open)gallery.showModal()
}
gallery.onkeydown=e=>{if(e.key==='ArrowLeft')showPhoto(current-1);if(e.key==='ArrowRight')showPhoto(current+1)}
