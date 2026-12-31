function campusLife(T,r,scene,cam){
 const lessons=[[480,525],[535,580],[600,645],[655,700],[890,935],[945,990],[1010,1055],[1065,1110],[1170,1215],[1225,1270]]
 const rows=[[0,'熄灯',0],[390,'起床',55],[400,'升旗',120],[420,'早餐',160],[470,'预备铃',320],[700,'午间放学',410],[710,'午餐',335],[750,'午休',31],[875,'下午课前',270],[1110,'晚餐',405],[1160,'晚课前',225],[1270,'晚课结束',332],[1300,'晚间',62],[1380,'就寝准备',18],[1410,'熄灯',0]]
 lessons.forEach(([start,end],i)=>{
  rows.push([start,'第'+'一二三四五六七八九十'[i]+'节',i>7?24:42])
  if(![3,7,9].includes(i))rows.push([end,[1,5].includes(i)?'大课间':'课间',i>7?195:[1,5].includes(i)?385:275])
 })
 rows.sort((a,b)=>a[0]-b[0])
 function schedule(t){
  let [at,title,count]=rows.filter(a=>t>=a[0]).pop()
  for(let [start] of lessons)if(t>=start&&t<start+6)count+=Math.round((1-(t-start)/6)*155)
  if(t>=450&&t<470)count+=(t-450)*7
  if(t>=720&&t<750)count-=(t-720)*10
  if(t>=1125&&t<1160)count-=(t-1125)*8
  if(t>=1275&&t<1300)count-=(t-1275)*10
  return {title,count}
 }
 const paths=[
 [[379,701],[379,627],[411,627],[411,363]],
 [[177,547],[256,547],[256,360],[411,360]],
 [[197,380],[197,547],[253,547],[253,617],[253,627],[379,627]],
 [[379,627],[372,627],[372,610],[319,610],[319,577],[319,552],[256,552],[256,508]],
 [[411,532],[411,375],[391,375]],
 [[748,696],[748,612],[741,606],[739,600],[741,594],[748,586],[748,358]],
 [[521.71,599.56],[735,599.56],[742,593],[748,591],[754,593],[761,599.56],[903.77,599.56],[903.77,369]],
 [[521.71,370],[521.71,599.56]],
 [[615,370],[615,599.56],[735,599.56],[741,606],[748,608.6]],
 [[839.55,576],[839.55,599.56],[760,599.56],[755,606],[748,613],[748,689]],
 [[904,506.38],[1025.5,506.38],[1025.5,365],[963,365]],
 [[521.71,441],[615,441],[615,550.26],[521.71,550.26]],
 [[615,599.56],[594.5,599.56],[594.5,684.7],[737.4,684.7],[737.4,673.1],[732.9,667],[732.9,611.8],[748,611.8]],
 [[748,84],[748,125],[738,134],[738,146],[748,155],[748,250],[738,257],[729,266],[729,286],[738,295],[748,302],[743,314],[743,340],[748,346],[748,358],[748,434]],
 [[748,95],[748,125],[758,134],[758,146],[748,155],[748,250],[758,257],[767,266],[767,286],[758,295],[748,302],[753,314],[753,340],[748,346],[748,358],[748,463]],
 [[501,95],[576,95],[576,178],[580,178],[580,213],[657,213],[748,213],[769,213]],
 [[576,140],[730,140],[735,140]],
 [[657,213],[657,278],[729,278]],
 [[657,278],[656,358],[802,358],[802,278],[888,278]],
 [[657,93],[657,139.71],[729.9,139.71],[729.9,212.74],[748,212.74]],
 [[609,94],[748,94],[824.52,94],[824.52,140],[888,140],[888,278],[888,358],[802,358]]
 ].map(row=>{
  const pts=row.map(([x,z])=>new T.Vector3(x-540,0,z-480)),path=new T.CurvePath()
  pts.slice(1).forEach((p,i)=>path.add(new T.LineCurve3(pts[i],p)));return path
 })
 let seed=412
 const rand=()=> (seed=seed*16807%2147483647)/2147483647
 const walkers=Array.from({length:420},(_,i)=>{
  let path=paths[i%paths.length]
  return {path,len:path.getLength(),offset:rand()*2,speed:1.15+rand()*.86,lane:rand()*3-1.5,k:1.12+rand()*.32,shirt:[0xeee8de,0xfffaf0,0x356984,0xcc6040,0xe9b446,0x314357,0x78ae98,0x982f43][Math.floor(rand()*8)]}
 })
 const layer=new T.Scene(),obj=new T.Object3D(),color=new T.Color()
 const body=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshLambertMaterial(),walkers.length*8)
 body.frustumCulled=false
 const fill=new T.HemisphereLight(0xfff6e4,0xa8acb3,2),keyLight=new T.DirectionalLight(0xffedce,1.4)
 keyLight.position.set(-2,4,2);layer.add(fill,keyLight,body)
 // Keep the city and depth buffer between pedestrian frames.
 const bg=new T.WebGLRenderTarget(1,1,{samples:Math.min(4,r.capabilities.maxSamples)})
 bg.texture.colorSpace=T.SRGBColorSpace
 bg.depthTexture=new T.DepthTexture(1,1,T.UnsignedIntType)
 const screen=new T.Scene(),view=new T.OrthographicCamera(-1,1,1,-1,0,2)
 screen.add(new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({
  uniforms:{base:{value:bg.texture},depthMap:{value:bg.depthTexture}},
  vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',
  fragmentShader:'varying vec2 v; uniform sampler2D base,depthMap;void main(){gl_FragColor=texture2D(base,v);gl_FragDepth=texture2D(depthMap,v).x;\n#include <colorspace_fragment>\n}',
  depthFunc:T.AlwaysDepth
 })))
 let state,active=false,gameMinute=0
 const games=campusGames(T,layer)
 function frame(t){
  games(t,gameMinute,true)
  let n=0
  for(let i=0;i<state.count;i++){
   const w=walkers[i],f=(w.offset+t*w.speed/w.len)%2,u=Math.min(f,2-f)
   const p=w.path.getPoint(u),dir=w.path.getTangent(Math.min(.9999,u)).multiplyScalar(f<1?1:-1)
   const angle=Math.atan2(dir.x,dir.z),step=Math.sin(t*w.speed*5+i),k=w.k
   const x=p.x+w.lane*dir.z,z=p.z-w.lane*dir.x
   if(cam.isPerspectiveCamera&&Math.hypot(x-cam.position.x,z-cam.position.z)<8.2)continue
   function piece(a,b,c,dx,dy,dz,col,tilt=0){
    obj.position.set(x+k*(a*dir.z+c*dir.x),.23+k*b,z+k*(c*dir.z-a*dir.x))
    obj.rotation.set(tilt,angle,0,'YXZ');obj.scale.set(k*dx,k*dy,k*dz);obj.updateMatrix()
    body.setMatrixAt(n,obj.matrix);body.setColorAt(n++,color.set(col))
   }
   piece(0,.015,0,.73,.04,.55,0x544f47)
   piece(0,1.08,0,.51,.73,.34,w.shirt)
   piece(0,1.62,0,.35,.39,.35,0xe6b78f)
   piece(0,1.79,-.035,.38,.17,.39,0x362c2b)
   for(let s of [-1,1]){
    piece(s*.14,.39,step*s*.15,.21,.78,.23,0x263743,-step*s*.42)
    piece(s*.31,1.1,-step*s*.11,.14,.61,.19,w.shirt,step*s*.41)
   }
  }
  body.count=n;body.instanceMatrix.needsUpdate=true;body.instanceColor.needsUpdate=true
  r.render(screen,view);r.autoClear=false;r.render(layer,cam);r.autoClear=true
 }
 function render(minute,activeCamera){
  cam=activeCamera
  gameMinute=minute;state=schedule(minute)
  document.getElementById('flowStatus').textContent=state.title+' · '+(state.count>250?'人流密集':state.count>90?'人流较多':state.count?'人流稀少':'夜间安静')
  active=state.count>0&&!document.body.classList.contains('editing')&&!document.body.classList.contains('no-people')
  if(!active){games(performance.now()/1000,minute,false);body.count=0;r.render(scene,cam);return}
  fill.intensity=.66+sky.intensity*.84;keyLight.intensity=.25+sun.intensity*.6
  bg.setSize(r.domElement.width,r.domElement.height)
  r.setRenderTarget(bg);r.render(scene,cam);r.setRenderTarget(null)
  frame(performance.now()/1000)
 }
 setInterval(()=>{if(active&&!document.hidden&&!document.querySelector('dialog[open]'))frame(performance.now()/1000)},65)
 return {render,schedule,body}
}

// Environment settings affect the same scene, labels and clock as the campus simulation.
function campusAtmosphere(){
 const $=id=>document.getElementById(id)
 const palettes=[
  [0x508456,0x74a553,0x91b955,0x9fbc51,0xe6a5ae,0xf7c5cc,0x81ab63,0x528a5a],
  leafPalette,
  [0x466b51,0x968d3b,0xc47731,0xd18e30,0xe6ad4b,0xbb522b,0x819044,0x637340],
  [0x456760,0x637b65,0x82916b,0xa8a369,0x969869,0x997957,0x638477,0x587269]
 ]
 const names=['春','夏','秋','冬'],grass=[0x99ba70,0x90a65e,0xb8a05b,0x9a9a76]
 const treeTints=palettes.map(list=>list.map(hex=>new T.Color(hex))),groundTints=grass.map(hex=>new T.Color(hex))
 const clearSun='<circle cx="12" cy="12" r="4.2" fill="#f6bf63"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2"/>'
 const cloud='<path d="M6 16a4.2 4.2 0 0 1-.3-8.4 6.2 6.2 0 0 1 12.1 1 3.7 3.7 0 0 1 .3 7.4Z" fill="#98adb9"/>'
 const glyphs={
  live:['实况','#70cdb4','<circle cx="12" cy="12" r="3" fill="currentColor"/><path d="M7 7q-5 5 0 10M17 7q5 5 0 10M4 4q-8 8 0 16M20 4q8 8 0 16"/>'],
  clear:['晴','#e6a349',clearSun],
  clouds:['多云','#f3c477','<g transform="translate(0 -1) scale(.78)">'+clearSun+'</g><g transform="translate(2 5) scale(.9)" stroke="#c5d7df">'+cloud+'</g>'],
  overcast:['阴','#c2d0d6','<g transform="translate(0 2)">'+cloud+'</g>'],
  rain:['雨','#7ec7f0',cloud+'<path d="m7 18-1 3m6-3-1 4m6-4-1 3"/>'],
  storm:['雷雨','#ffd26a',cloud+'<path fill="#ffcd5e" d="m13 11-5 7h4l-1 5 6-8h-4z"/>'],
  fog:['雾','#b5cbd7','<path d="M2 7h13m3 0h3M4 11h18M1 15h5m3 0h11M4 19h13"/>'],
  snow:['落雪','#89c9ed','<path d="M12 1v22M2.5 6.5l19 11m-19 0 19-11M9 3l3 3 3-3M9 21l3-3 3 3M3 10l4-1-1-4M21 14l-4 1 1 4M3 14l4 1-1 4M21 10l-4-1 1-4"/>'],
  cover:['积雪','#b5d9ef','<path d="m1 19 7-12 4 6 4-9 7 15z" fill="#89aabd"/><path d="m12 13 4-9 4 9-4-2zM4 14l4-7 3 6-3-1z" fill="white"/>']
 }
 const icon=key=>'<svg viewBox="0 0 24 24" fill="none" aria-hidden="true" stroke="'+glyphs[key][1]+'" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">'+glyphs[key][2]+'</svg>'
 // Direct, diffuse, visibility, sky tint.
 const skies={clear:[1,1,0,0xc4d0c3],clouds:[.72,1,.055,0xc1cfd7],overcast:[.19,.93,.115,0xb7c5ce],rain:[.16,.78,.16,0x92abb9],storm:[.07,.59,.2,0x667b90],snow:[.36,1.09,.14,0xd6e5eb],cover:[.74,1.03,.09,0xd5e3ee],fog:[.26,.98,.38,0xd6e0df]}
 const turf=new Set([0x718657,0x7c965d,0x879d64,0x96a663,0x788e56,0x8fa061,0x607941,0x789452,0x739152,0x85a34a,0x4c7339,0x456e40])
 const batches=[],tile=new T.Color(),snowpack=new T.Color(0xe3eef1)
 let season=1,mode='clear',weather='clear',automatic=false,lastPaint='',forecast=null,problem='',loading=false,serial=0
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 let motion=!reduced.matches
 function register(mesh,items,k){
  const parts=[]
  if(k===4||k===6||k===0||k===2)items.forEach(([x,y,z,w,h,d,c],i)=>{
   const leaf=k===4||k===6
   const type=leaf?1:turf.has(c)&&h<1?2:h<1&&w>5&&d>5&&y>3?3:c===road||[0xc8c1b4,0xdad4c6,0xbdbdb5,0xc4c1b8].includes(c)?4:0
   if(!type)return
   const j=leafPalette.indexOf(c)
   parts.push([i,c,type,j<0?Math.abs(Math.floor(x+z))%8:j])
  })
  if(parts.length)batches.push([mesh,parts])
 }
 function paint(){
  const type=weather==='cover'?2:weather==='snow'?1:weather==='storm'||weather==='rain'?-1:0
  if(lastPaint===season+':'+type)return
  lastPaint=season+':'+type
  for(const [mesh,items] of batches){
   for(const [i,c,kind,j] of items){
    tile.setHex(c)
    if(kind===1&&season!==1)tile.lerp(treeTints[season][j],.92)
    if(kind===2&&season!==1)tile.lerp(groundTints[season],.64)
    if(type>0)tile.lerp(snowpack,(type===1?.33:1)*[0,.65,.93,.98,.43][kind])
    if(type<0&&kind===4)tile.multiplyScalar(.61)
    mesh.setColorAt(i,tile)
   }
   mesh.instanceColor.needsUpdate=true
  }
 }
 const effects=document.createElement('canvas');effects.id='weatherFx';effects.setAttribute('aria-hidden','true')
 document.body.append(effects)
 const ctx=effects.getContext('2d'),particles=[]
 let raf=0,previous=0,w,h
 function size(){
  w=innerWidth;h=innerHeight
  const ratio=Math.min(devicePixelRatio,1.5)
  effects.width=w*ratio;effects.height=h*ratio;ctx.setTransform(ratio,0,0,ratio,0,0)
  particles.length=0
  for(let i=0;i<Math.min(730,Math.ceil(w*h/2250));i++)
   particles.push({x:Math.random()*w,y:Math.random()*h,depth:.24+Math.random()*.76,phase:Math.random()*6.28})
 }
 function frame(t){
  raf=0
  if(document.hidden||!motion||!['rain','storm','snow'].includes(weather))return
  raf=requestAnimationFrame(frame)
  if(t-previous<32)return
  const dt=Math.min(.065,(t-previous)*.001);previous=t
  ctx.clearRect(0,0,w,h)
  const snow=weather==='snow',strong=weather==='storm',slope=strong?.41:.17
  const wind=(1+.28*Math.sin(t*.0014))*(mode==='live'&&forecast?T.MathUtils.clamp(forecast.wind_speed_10m/14,.5,1.8):1)
  if(strong){
   // A slow cloud glow keeps the storm distinct without a flashing screen.
   const pulse=Math.max(0,Math.cos(t*.00083))**16
   if(pulse>.005){
    const cx=w*(.5+.29*Math.cos(t*.00031))
    const haze=ctx.createRadialGradient(cx,0,0,cx,0,Math.max(w*.65,h*.9))
    haze.addColorStop(0,'rgba(211,229,255,'+(.22*pulse)+')')
    haze.addColorStop(1,'rgba(179,206,240,0)')
    ctx.fillStyle=haze;ctx.fillRect(0,0,w,h)
   }
  }
  ctx.lineCap='round';ctx.strokeStyle=strong?'#cfe5fb':'#dbeefa';ctx.fillStyle='#f9fdff'
  const n=strong?particles.length:Math.floor(particles.length*(snow?.75:.68))
  for(let i=0;i<n;i++){
   const p=particles[i],d=p.depth,dy=(snow?68:strong?930:700)*d*dt
   p.y+=dy;p.x+=snow?(17*wind+21*Math.sin(p.phase+t*.0011))*d*dt:-dy*slope*wind
   if(p.y>h+16){p.y=-18;p.x=Math.random()*w}
   if(p.x<-15)p.x=w+14
   if(p.x>w+15)p.x=-14
   ctx.globalAlpha=snow?.4+.55*d:.1+.37*d;ctx.beginPath()
   if(snow){ctx.arc(p.x,p.y,.35+d*2,0,Math.PI*2);ctx.fill()}
   else{ctx.lineWidth=.32+d;ctx.moveTo(p.x,p.y);ctx.lineTo(p.x-16*d*slope*wind,p.y+16*d);ctx.stroke()}
  }
  ctx.globalAlpha=1
 }
 function resetFx(){
  cancelAnimationFrame(raf);ctx.clearRect(0,0,w,h);frame(performance.now())
 }
 function daylight(f,hour){
  const [direct,diffuse,mist,tint]=skies[weather]
  sun.intensity*=direct;sky.intensity*=diffuse
  sun.color.lerp(new T.Color([0xfff0db,0xfff8ed,0xffcb8b,0xffe8d5][season]),.28*f)
  sky.color.lerp(new T.Color([0xc7e0e7,0xd7edff,0xf6dfbe,0xb3cee7][season]),.33*f)
  if(direct<.5)sky.color.lerp(new T.Color(tint),.5*f)
  scene.background.lerp(new T.Color(tint),f)
  if(mist){
   if(!scene.fog)scene.fog=new T.Fog(scene.background)
   scene.fog.color.copy(scene.background)
   scene.fog.near=2700-Math.round(1040*mist/(1-mist));scene.fog.far=3740
  }else scene.fog=null
  $('timeReadout').textContent=$('clock').value
  $('hour').setAttribute('aria-valuetext',$('clock').value)
  $('clockSource').textContent=sync?'北京时间 · 同步':'北京时间 · 预览'
  $('live').setAttribute('aria-pressed',String(sync&&automatic&&mode==='live'))
  const night=hour<6||hour>=19
  $('weatherGlyph').innerHTML=night&&weather==='clear'?'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#fce6ac" d="M11 2a10 10 0 1 0 11 12A9 9 0 0 1 11 2"/></svg>':icon(weather)
  for(const b of $('timeChoices').children)b.setAttribute('aria-pressed',String(+b.dataset.minute===+$('hour').value))
  fillStatus()
 }
 function localDate(){return new Date(Date.now()+28800000)}
 function actualSeason(){return Math.floor((localDate().getUTCMonth()+10)%12/3)}
 function fillStatus(){
  const d=localDate()
  $('beihaiDate').textContent=d.getUTCFullYear()+' 年 '+(d.getUTCMonth()+1)+' 月 '+d.getUTCDate()+' 日'
  $('seasonNote').textContent=automatic?'跟随日期':['新绿与花树','浓荫与长日照','金叶与暖光','常绿与短日照'][season]
  const online=mode==='live'&&forecast&&!problem
  const temp=online?' '+Math.round(forecast.temperature_2m)+'°':''
  $('skySummary').textContent=names[season]+' · '+glyphs[weather][0]+temp
  $('weatherToggle').setAttribute('aria-label','时间、四季与天气，'+$('clock').value+'，'+names[season]+'季，'+glyphs[weather][0]+temp)
  $('skyNote').textContent=loading?'正在更新':online?'北海 '+temp+'C':problem?'手动预览':weather==='cover'||weather==='snow'?'模拟雪景':'手动预览'
  $('forecastState').textContent=problem||(loading?'正在查询北海校园附近天气…':online?'校园附近网格估算 · '+forecast.time.slice(11,16)+' · 风速 '+Math.round(forecast.wind_speed_10m)+' km/h':'当前为手动预览。点击实况可查询校园附近天气。')
  for(const b of $('seasonChoices').children)b.setAttribute('aria-pressed',String(+b.dataset.season===season))
  for(const b of $('skyChoices').children)b.setAttribute('aria-pressed',String(b.dataset.sky===mode))
  $('motionSwitch').setAttribute('aria-checked',String(motion))
 }
 function decode(code){
  if(code>=95)return 'storm'
  if(code>=71&&code<=77||code===85||code===86)return 'snow'
  if(code>=51)return 'rain'
  if(code===45||code===48)return 'fog'
  return code===3?'overcast':code>0?'clouds':'clear'
 }
 let nextRefresh=0
 async function requestWeather(){
  const request=++serial
  mode='live';problem='';loading=true;forecast=null;fillStatus()
  const abort=new AbortController(),timer=setTimeout(()=>abort.abort(),8500)
  try{
   const res=await fetch('https://api.open-meteo.com/v1/forecast?latitude=21.451&longitude=109.144&current=temperature_2m,weather_code,wind_speed_10m&timezone=Asia%2FShanghai',{signal:abort.signal,referrerPolicy:'no-referrer'})
   if(!res.ok)throw Error()
   const {current}=await res.json()
   if(!current||![current.temperature_2m,current.weather_code,current.wind_speed_10m].every(Number.isFinite)||!current.time||!(Math.abs(Date.parse(current.time+'+08:00')-Date.now())<5400000))throw Error()
   if(request!==serial)return
   forecast=current;weather=decode(current.weather_code)
  }catch{
   if(request!==serial)return
   problem='暂时无法获取最新天气，已保留模拟效果。可点实况重试。';mode=weather
  }finally{
   clearTimeout(timer)
   if(request===serial){loading=false;nextRefresh=Date.now()+900000;refresh()}
  }
 }
 function refresh(){paint();resetFx();light()}
 function start(){
  size()
  const toggle=$('weatherToggle'),panel=$('climate')
  function show(open){
   panel.hidden=!open;toggle.setAttribute('aria-expanded',String(open));document.body.classList.toggle('climate-open',open)
   if(open){panel.scrollTop=0;fillStatus()}
   draw()
  }
  toggle.onclick=()=>show(panel.hidden)
  $('closeClimate').onclick=()=>{show(false);toggle.focus()}
  document.addEventListener('pointerdown',e=>{if(!panel.hidden&&!panel.contains(e.target)&&!toggle.contains(e.target))show(false)})
  document.addEventListener('keydown',e=>{if(!panel.hidden&&(e.key==='Escape'||e.code==='KeyH')){show(false);if(e.key==='Escape')toggle.focus()}})
  $('live').onclick=()=>{sync=true;automatic=true;season=actualSeason();refresh();requestWeather()}
  $('hour').oninput=()=>{sync=false;light()}
  for(const b of $('timeChoices').children)b.onclick=()=>{$('hour').value=b.dataset.minute;$('hour').oninput()}
  names.forEach((name,i)=>{
   const b=document.createElement('button');b.dataset.season=i
   b.innerHTML='<i style="--tone:'+['#d998a8','#65a966','#dc8c36','#87aecc'][i]+'"></i>'+name
   b.onclick=()=>{automatic=false;season=i;refresh()};$('seasonChoices').append(b)
  })
  for(const [key,[label]] of Object.entries(glyphs)){
   const b=document.createElement('button');b.dataset.sky=key;b.innerHTML=icon(key)+label
   b.onclick=()=>{if(key==='live')return requestWeather();serial++;loading=false;problem='';mode=weather=key;refresh()}
   $('skyChoices').append(b)
  }
  $('motionSwitch').onclick=()=>{motion=!motion;resetFx();fillStatus()}
  window.addEventListener('resize',()=>{size();resetFx()})
  document.addEventListener('visibilitychange',()=>{if(!document.hidden){resetFx();tick()}})
  setInterval(tick,30000)
  refresh()
 }
 function tick(){
  if(document.hidden)return
  const seasonChange=automatic&&season!==actualSeason()
  if(seasonChange){season=actualSeason();paint()}
  if(sync||seasonChange)light()
  if(mode==='live'&&!loading&&Date.now()>=nextRefresh)requestWeather()
 }
 function preview(index,key){
  serial++;loading=false;problem='';automatic=false;season=index;mode=weather=key;refresh()
 }
 return {register,start,daylight,preview,get season(){return season},get weather(){return weather}}
}

function campusGames(T,layer){
 const rand=Math.random, hud=document.getElementById('matchHud')
 const squad=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshLambertMaterial(),300)
 squad.frustumCulled=false
 layer.add(squad)
 const o=new T.Object3D(),color=new T.Color()
 let n=0,watch=null,minute=0,prev=0
 function part(x,y,z,w,h,d,c,tilt=0){
  o.position.set(x,y,z);o.scale.set(w,h,d);o.rotation.set(tilt,0,0);o.updateMatrix()
  squad.setMatrixAt(n,o.matrix);squad.setColorAt(n++,color.setHex(c))
 }
 function create(foot,fields){
  const ball=new T.Mesh(new T.SphereGeometry(foot?.33:.23,12,10),new T.MeshStandardMaterial({color:foot?0xfffbea:0xff7518}))
  layer.add(ball)
  const button=document.getElementById(foot?'watchFootball':'watchBasket')
  const g={foot,fields,ball,button,wait:rand()*12,field:null}
  button.onclick=()=>{
   if(document.body.classList.contains('no-people'))document.getElementById('showPeople').click()
   if(minute<390||minute>=1410){hour.value=foot?1020:1120;hour.oninput()}
   if(!g.field||g.wait>0)start(g)
   focusGame(g);watch=g
  }
  return g
 }
 const games=[create(true,[[312.12,458.9,50.7,false,'东区'],[668.94,475.66,43.2,false,'西区']]),
 create(false,[[386.2,431.6,13.95,true,'东区'],[386.2,452.5,13.95,true,'东区'],...[125,237].flatMap(u=>[318,404].map(v=>[919.99-.353*v,368.1+.3348*u,10.74,false,'西区']))])]
 function focusGame(g){
  const [x,z,,turn]=g.field
  document.getElementById('reset').click()
  target.set(X(x),.8,Z(z));mapHome=false
  pitch=g.foot?1.02:.82
  const portrait=innerHeight>innerWidth
  yaw=(turn?Math.PI/2:0)+(portrait?0:Math.PI/2)+.13
  const a=g.foot?75:23,b=g.foot?128:40
  frameWidth(portrait?a:b,portrait?b:a*1.32)
  document.getElementById('tourLabel').textContent=g.field[4]+(g.foot?'足球场':'篮球场')
  draw()
 }
 hud.onclick=()=>{watch=null;hud.hidden=true}
 function attack(g){
  g.t=0;g.side*=-1;g.duration=(g.foot?15:8)+rand()*4
  g.hit=rand()<(g.foot?.32:.54);g.wing=rand()<.5?-1:1
  g.aim=(rand()-.5)*(g.foot?6:.14)
  g.phase=rand()*6.28
 }
 function start(g){
  g.field=g.fields[Math.floor(rand()*g.fields.length)]
  g.score=[0,0];g.wait=0;g.left=6+2*Math.floor(rand()*3)
  g.side=rand()<.5?1:-1;attack(g)
 }
 function tick(g,dt){
  const {foot,ball,button}=g,name=foot?'足球':'篮球'
  ball.visible=false
  if(g.wait>0){
   g.wait-=dt
   if(g.wait>0){button.textContent=name+' · 立即开赛';return}
   start(g)
  }
  if(!g.field)start(g)
  g.t+=dt
  if(g.t>=g.duration){
   if(!--g.left){
    g.wait=15+rand()*48
    if(watch===g){watch=null;hud.textContent=name+'终场  '+g.score.join(' : ')+'  ×'}
    return
   }
   attack(g)
  }
  const [cx,cz,L,turn,zone]=g.field,s=g.side,t=g.t/g.duration,ground=foot?.59:.65
  const group=foot?11:5,wide=foot?24:6.25
  const u=Math.min(t/.74,1),advance=(u*1.05-.42)*s*L
  const players=[]
  const x0=X(cx),z0=Z(cz)
  const world=(x,z)=>turn?[x0+z,z0-x]:[x0+x,z0+z]
  for(const sign of [1,-1])for(let i=0;i<group;i++){
   const attacking=sign===s,keeper=foot&&i===10
   const lane=foot?[0,-.69,.65,-.31,.34,-.93,.92,-.67,0,.7][i]:[0,-.79,.79,-.45,.45][i]
   let x=keeper?Math.sin(g.t)*2:wide*(lane*g.wing+.09*Math.sin(g.t*1.2+i+sign+g.phase))
   let z=keeper?-sign*(L-2):advance*(foot?.74:.88)+s*L*((attacking?.14:.27)-(i%3)*.09-(foot?Math.floor(i/3)*.23:0))
   if(!keeper&&i===0)z=advance+(attacking?0:s*L*.18)
   if(!foot&&i>0)z+=s*L*(i<=2?.16:-.21)
   if(!attacking&&!keeper)x+=wide*.12
   z=T.MathUtils.clamp(z,-L+1,L-1)
   if(attacking)players.push([x,z])
   const [a,b]=world(x,z),step=Math.sin(g.t*11+i*1.7)*(keeper?.15:.54)
   const shirt=keeper?0xffcd34:sign===1?0xf33832:0x196aff
   const lift=!foot&&attacking&&!i&&t>.69&&t<.8?.52*Math.sin((t-.69)*Math.PI/.11):0
   const y=ground+lift
   part(a,y+1.1,b,.59,.71,.42,shirt)
   part(a,y+1.61,b,.38,.4,.37,0xf3bc8e)
   part(a,y+1.8,b,.4,.16,.39,0x352731)
   part(a,y+.71,b,.53,.3,.41,0x1c2b41)
   for(const k of [-1,1]){
    part(a+k*.15,y+.34,b+k*step*.26,.19,.68,.22,0xf1e4cd,k*step)
    part(a+k*.37,y+1.15+lift,b-k*step*.17,.15,.59,.19,shirt,-k*step)
   }
  }
  const f=Math.min(u*4,4),p=Math.floor(f),seq=[0,1,2,foot?3:4,0,0]
  let [x,z]=players[seq[p]], [bx,bz]=players[seq[p+1]]
  const pass=Math.min(1,Math.max(0,(f-p-.22)/.78))
  x+=(bx-x)*pass;z+=(bz-z)*pass+s*.54
  let y=foot?.26+.55*Math.sin(pass*Math.PI):.28+Math.abs(Math.sin(g.t*8))*1.03+Math.sin(pass*Math.PI)
  if(t>=.74){
   const q=Math.min(1,(t-.74)/.16),after=Math.min(1,(t-.90)/.07)
   x+=((g.hit?g.aim:foot?5.1:.94)-x)*q
   z+=(s*L-z)*q+s*after*(foot?1:.15)
   y=foot?.26+q*.8+4*q*(1-q)*1.25-after*.8:1.9+q*1.15+4*q*(1-q)*2.35-after*2.82
  }
  if(!foot&&t<.74)x+=.5
  const [a,b]=world(x,z);ball.position.set(a,ground+y,b);ball.visible=true
  if(t>=.9&&g.hit&&g.scored!==g.left){g.score[s>0?0:1]+=foot?1:2;g.scored=g.left}
  if(t<.9)g.scored=null
  const title=zone+name+'  '+g.score.join(' : ')
  button.textContent=title
  if(watch===g){
   hud.hidden=false
   hud.textContent=zone+name+'   红 '+g.score.join(' : ')+' 蓝  ·  '+(t>.9?(g.hit?(foot?'进球！':'得分！'):'未中'):t>.74?(foot?'射门':'投篮'):s>0?'红队进攻':'蓝队进攻')+'   ×'
  }
 }
 return function(t,m,on){
  minute=m
  const dt=Math.min(.22,Math.max(0,t-prev));prev=t;n=0
  if(!on||m<390||m>=1410){
   hud.hidden=true;watch=null
   for(const g of games){g.ball.visible=false;g.button.textContent=(g.foot?'足球':'篮球')+' · 观赛'}
  }else for(const g of games)tick(g,dt)
  squad.count=n
  if(n){squad.instanceMatrix.needsUpdate=true;squad.instanceColor.needsUpdate=true}
 }
}
