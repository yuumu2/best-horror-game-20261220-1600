import {walls,doors,props,spills,items,exit,stools,rooms,decals} from './map-data.js'
import {visible} from './vision.js'
import {green,fade,peak,bone,residue,W,reach} from './constants.js'
import {glow} from './afterglow.js'
import {hud} from './hud.js'
import {dist} from './player.js'
let c,floor
const tau=Math.PI*2,ink='#010405'
const random=i=>Math.abs(Math.sin(i*78.233+17.34)*43758.5453)%1
function rect(x,y,w,h,k){c.fillStyle=k;c.fillRect(x,y,w,h)}
function circle(x,y,r,k){c.beginPath();c.arc(x,y,r,0,tau);c.fillStyle=k;c.fill()}
function arc(x,y,r,a,b,k,w=1){
 c.beginPath();c.arc(x,y,r,a,b);c.strokeStyle=k;c.lineWidth=w;c.stroke()
}
function path(points){
 c.beginPath()
 for(const [x,y] of points)c.lineTo(x,y)
}
function line(points,k,w=1){path(points);c.strokeStyle=k;c.lineWidth=w;c.stroke()}
function pool(x,y,r,k){
 const f=c.createRadialGradient(x,y,0,x,y,r)
 f.addColorStop(0,k);f.addColorStop(1,k.slice(0,7)+'00')
 rect(x-r,y-r,2*r,2*r,f)
}
function boards(){
 floor=document.createElement('canvas');floor.width=1536;floor.height=1056
 c=floor.getContext('2d')
 rect(0,0,1536,1056,'#060a0b')
 for(let j=0;j<66;j++)for(let i=-1;i<12;i++){
  const n=j*213+i,x=i*144+Math.floor(random(j)*140),y=j*16
  rect(x,y,143,15,['#161f20','#131b1c','#101819','#141d1e'][Math.floor(random(n)*4)])
  rect(x,y,143,1,'#253031')
  for(let k=0;k<12;k++)rect(x+random(n+k)*108,y+random(8*n+k)*15,random(k+n)*35,.6,'#03080975')
  for(const a of [3,139])circle(x+a,y+7,1,'#030909')
 }
 for(let i=0;i<18000;i++)rect(random(i)*1536,random(i+200)*1056,random(i+21)*3,1,'#03070877')
 decals.forEach(decorate)
 stools.forEach(([a,b],i)=>{
  c.save();c.translate(a*16,b*16);c.rotate([.14,-1.21,2.4,.92][i%4])
  rect(-7,-7,14,7,'#465451');rect(-6,-6,12,4,'#202929')
  for(const s of [-1,1])line([[-6*s,-1],[6*s,9]],'#63716e',1.8)
  rect(-7,8,14,2,'#323e3d');c.restore()
 })
}
function decorate([kind,x,y,angle=0]){
 c.save();c.translate(x,y);c.rotate(angle)
 const steel='#586661',slate='#33413f',paper='#89958d'
 switch(kind){
  case 'sheet':
   rect(-6,-8,14,18,ink);rect(-7,-9,14,18,paper)
   rect(-5,-7,7,2,slate)
   for(let j=-3;j<7;j+=3)rect(-5,j,10,.8,steel)
   break
  case 'bezel':arc(0,0,4,0,tau,steel,1.6);arc(0,0,4,3,4.8,paper);break
  case 'brush':rect(-12,-1,20,2,paper);rect(7,-1.5,5,3,fade);break
  case 'mat':
   rect(0,0,63,17,'#080d0e')
   for(let i=3;i<62;i+=4)rect(i,2,1.5,13,'#28302f')
   break
  case 'bay':
   c.font='bold 28px monospace';c.fillStyle='#65756eaa';c.fillText('04',-17,10)
   rect(-18,-3,38,1.4,'#16201f');break
  case 'stripe':
   for(let i=0;i<7;i++)rect(i*32,0,29,2,'#64736d88')
   break
  case 'drain':
   rect(-5,0,10,109,ink)
   for(let j=0;j<109;j+=5)rect(-4,j,8,1.5,steel)
   line([[10,0],[10,119],[67,119]],slate,3);break
  case 'pipe':
   rect(-3,0,7,97,ink);rect(-2,0,4,97,steel);rect(-2,0,1,97,paper)
   for(const j of [4,46,90])rect(-4,j,9,4,slate)
   break
  case 'stack':
   for(const [u,v] of [[-24,-5],[5,-7],[-12,-21]]){
    rect(u,v,28,24,ink);rect(u+1,v+1,26,14,steel);rect(u+3,v+3,22,10,slate)
    for(let i=0;i<3;i++)arc(u+7+i*7,v+8,2.8,0,tau,paper)
    rect(u+1,v+16,26,6,slate);rect(u+10,v+17,9,3,paper)
   }
   break
  case 'pail':
   rect(-8,-6,16,17,slate);circle(0,-5,9,steel);circle(0,-5,7,ink)
   arc(0,-4,8,0,Math.PI,paper);break
  case 'jars':
   pool(10,4,18,'#32945770')
   for(const i of [-10,-2]){
    rect(i,-6,7,12,ink);rect(i+1,-3,5,6,residue);rect(i+1,-7,5,2,steel)
    rect(i+2,-2,1,4,green)
   }
   rect(6,0,11,7,ink);rect(7,1,8,5,fade);rect(16,1,3,5,steel)
   for(let i=0;i<7;i++)circle(20+random(i)*8,random(i+2)*7,1.3,fade)
   break
 }
 c.restore()
}
function dial(u,v,r,seed,lit){
 const angle=tau*random(seed),hour=tau*random(seed+902),glint=random(seed+2701)
 circle(u,v,r,lit?(glint<.25?fade:peak):(glint>.78?'#91a49b':'#64736d'))
 circle(u,v,r*.72,'#12211c')
 line([[u+r*.45*Math.cos(hour),v+r*.45*Math.sin(hour)],[u,v],
  [u+r*.7*Math.cos(angle),v+r*.7*Math.sin(angle)]],lit?green:'#99a99f')
 if(lit)pool(u,v,r*2.5,'#66f09866')
}
function bench(a,b){
 const seed=(b*W+a)*12
 if(a===53&&b===21){
  pool(38,3,17,'#66f09888')
  for(const x of [13,31,49]){
   circle(x,3,8,'#95a39b');circle(x,3,6,'#2a3834');circle(x,4,4,x===31?green:fade)
  }
  for(let i=0;i<6;i++)rect(63+i*5,-8,2,21,'#89958d')
  rect(60,6,33,3,ink);return
 }
 if(a===40&&b===12){
  dial(21,2,13,seed,true)
  rect(44,-9,40,23,'#7b8881');rect(49,-9,2,23,ink)
  for(let i=0;i<5;i++)rect(55,-6+i*4,25,1,'#37433f')
  return
 }
 for(let i=0;i<3;i++){
  rect(5+i*30,-8,26,21,'#080e0e')
  const lit=glow[(b-1)*W+a+i*2]>.08||glow[(b+2)*W+a+i*2]>.08
  for(let j=0;j<4;j++){
   const u=12+i*30+j%2*12,v=-3+Math.floor(j/2)*10
   if(random(seed+i)<.38&&j>1)arc(u,v,3.7,0,tau,'#283332')
   else dial(u,v,4.2,seed+i*4+j,lit)
  }
 }
}
function light(g,x,y,hw,hh){
 c.save();c.globalCompositeOperation='screen'
 for(let i=0;i<glow.length;i++){
  const strength=glow[i]
  if(!strength)continue
  const u=i%W*16+8,v=Math.floor(i/W)*16+8
  if(Math.abs(u-x)>hw+34||Math.abs(v-y)>hh+34)continue
  const fresh=strength>.72,mid=strength>.34
  c.globalAlpha=(.94+.06*random(i))*(.18+.82*strength)
  pool(u,v,32,fresh?'#66f09860':mid?'#32945764':'#163a2475')
  if(fresh)pool(u,v,17,'#66f09838')
 }
 c.globalAlpha=1
 if(g.beam){
  const {p}=g
  path([[p.x,p.y],...g.beam.points]);c.closePath();c.clip()
  pool(p.x,p.y,reach,'#66f098ee')
  for(let i=0;i<g.beam.points.length;i+=4)line([[p.x,p.y],g.beam.points[i]],'#9effc018',2)
 }
 c.restore()
 if(g.lean){
  // Project the peeking profile away from the lamp with overlapping penumbras.
  for(let i=0;i<12;i++){
   const t=i/12
   pool(1130+170*t,249-33*t,31+t*39,'#010303c4')
  }
 }
 if(g.bite){
  const edge=[]
  for(let j=-112;j<=112;j+=2){
   const v=g.m.y+j,u=g.bite(v)
   edge.push([u,v])
   if(j%6===0){
    c.globalAlpha=Math.exp(-j*j/3700)
    pool(u-6,v,12,'#3294574a');pool(u+17,v,25,'#010304e5')
   }
  }
  c.globalAlpha=1
  const veil=c.createLinearGradient(0,g.m.y-112,0,g.m.y+112)
  veil.addColorStop(0,'#01030300');veil.addColorStop(.47,'#010303f8');veil.addColorStop(1,'#01030300')
  path([...edge,[g.m.x+270,g.m.y+112],[g.m.x+270,g.m.y-112]])
  c.fillStyle=veil;c.fill()
  line(edge.slice(28,82),'#32945788',1.6)
  for(let j=0;j<16;j++){
   const v=g.m.y-49+random(j)*106,u=g.bite(v)-random(j+4)*11
   line([[u-4,v+4],[u,v],[u+random(j+8)*7,v-5]],'#9effc077',1)
   circle(u-6,v+6,1,green)
  }
 }
}
function lean(g){
 // All opaque geometry stays east of the jamb. The shade fades in every direction.
 pool(1155,248,58,'#010303ef')
 c.save();c.lineJoin='round';c.lineCap='round'
 c.beginPath();c.moveTo(1135,242)
 c.bezierCurveTo(1136,216,1111,216,1112,234)
 c.quadraticCurveTo(1112,244,1122,244)
 c.quadraticCurveTo(1128,250,1110,259)
 c.lineTo(1116,266);c.quadraticCurveTo(1132,258,1144,250)
 c.quadraticCurveTo(1143,241,1135,242)
 c.fillStyle=ink;c.fill();c.strokeStyle=fade;c.lineWidth=1.4;c.stroke()
 pool(1147,252,27,'#010303fe')
 arc(1124,233,11.8,3.08,4.7,green,2.2)
 line([[1121,251],[1125,246],[1130,243]],green,1.8)
 pool(1113,265,18,'#66f09866')
 for(let j=0;j<4;j++){
  const x=1107+j*3
  line([[1114+j,258],[x,264],[x-1,272-j],[x+1,274-j]],peak,1.9)
 }
 c.restore()
}
function checker(g){
 if(g.lean){lean(g);return}
 const {x,y}=g.m,late=g.stage===3
 c.save();c.translate(x,y)
 if(late){
  for(let i=0;i<38;i++){
   const t=random(i+2)
   pool(random(i)*88-8,-t*56+Math.sin(i+g.time)*5,21+random(i+8)*24,'#010303ac')
  }
  pool(4,-3,44,'#010303bb')
 }
 line([[-11,0],[-8,-26],[8,-25],[14,0]],ink,8)
 c.beginPath();c.moveTo(-19,-9);c.lineTo(-14,-47);c.quadraticCurveTo(-17,-76,10,-60)
 c.lineTo(18,-10);c.closePath();c.strokeStyle=g.stage>1?fade:'#16221f'
 c.lineWidth=1.5;c.stroke();c.fillStyle=ink;c.fill()
 circle(-11,-59,12,g.stage>1?fade:'#16221f');circle(-10,-58,12,ink)
 for(const s of [-1,1]){
  const u=s*27,t=-7
  const arm=[[s*9,-53],[s*23,-39],[u,t]]
  if(late)line(arm,residue,10)
  line(arm,ink,8)
  if(g.stage>1)pool(u,t,17,'#66f09866')
  for(let j=0;j<4;j++){
   const z=u+j*2.7-4
   line([[z,t-3],[z-2,t+5],[z-5,t+10-j]],late?peak:g.stage===2?green:ink,1.9)
  }
 }
 c.restore()
}
function ripples(g){
 const {p,m}=g
 if(g.ripples){
  const {x,y,angle}=g.ripples
  for(let i=0;i<3;i++){
   const r=(g.lean?55:46)+i*11
   arc(x,y,r,angle-.32,angle+.32,'#03120c88',3.5)
   arc(x,y,r,angle-.32,angle+.32,[peak,'#9effc0ce','#9effc095'][i],1.9)
  }
 }else if(p.still>.4&&m.moving&&dist(m,p)<260){
  const a=Math.atan2(m.y-p.y,m.x-p.x)
  for(let j=0;j<3;j++){
   const f=(g.time*1.4+j/3)%1
   c.globalAlpha=1-f;arc(p.x,p.y,25+42*f,a-.35,a+.35,green,1.8)
  }
  c.globalAlpha=1
 }
}
function actor(g){
 const p=g.p
 c.save();c.translate(p.x,p.y)
 if(g.mode==='death'){
  c.rotate(2.82)
  const pulse=g.scene ? .87 : .7+.17*Math.sin(performance.now()*.031)+.1*Math.sin(performance.now()*.087)
  c.save();c.globalAlpha=pulse
  path([[13,-4],[122,-31],[97,-7],[58,-1],[116,7],[92,25],[13,4]])
  c.closePath();c.clip();pool(13,0,123,'#66f098a8');c.restore()
  rect(-15,-6,25,12,ink);rect(-13,-5,21,2,'#526760')
  rect(6,-9,10,18,'#091612');rect(13,-8,4,16,bone)
  c.globalAlpha=pulse;pool(17,0,24,'#9effc0bb')
 }else{
  c.rotate(p.a)
  if(p.on)pool(0,0,34,'#66f09889')
  else if(!p.b)pool(0,0,17,'#66f09855')
  for(const s of [-1,1]){
   line([[-10,6*s],[1,7*s],[10,5*s]],ink,8)
   line([[0,8*s],[12,5*s]],'#63796e',5)
   line([[-6,9*s],[2,10*s],[10,7*s]],'#abbeb6',1.6)
  }
  circle(0,0,10,ink);circle(-2,-1,8,'#50635b');circle(-3,0,7,'#17221f')
  arc(-2,0,9,2.1,4.2,'#b2c6bc',1.8)
  rect(6,-4,11,8,'#122219');rect(15,-5,3,10,p.on?bone:residue)
  if(p.on)pool(16,0,24,'#66f09877')
  else{circle(17,0,1.7,fade);circle(17,0,.8,green)}
 }
 c.restore()
}
function structure(){
 for(const [a,b,l,h,type] of walls){
  const x=a*16,y=b*16,w=l*16,v=h*16
  if(!type){
   rect(x,y,w,v+6,'#010404ba');rect(x,y-5,w,v+5,'#101718')
   rect(x,y-13,w,v,'#293335');rect(x,y-13,w,2,'#465153');rect(x,y+v-16,w,3,'#050909')
  }else{
   rect(x,y-20,w,28,'#32945748')
   for(let i=0;i<=w;i+=w/4){
    rect(x+i-2,y-21,4,30,'#071410')
    if(i<w)line([[x+i+6,y+2],[x+i+18,y-15]],'#9effc077',2)
   }
   rect(x,y-22,w,2,green);rect(x,y+6,w,2,fade)
  }
 }
 for(const [a,b,v] of doors){
  c.save();c.translate(a*16,b*16);if(v)c.rotate(Math.PI/2)
  rect(-4,-15,8,34,'#43504e');rect(60,-15,8,34,'#43504e')
  c.rotate(-1.27);rect(0,-5,46,9,'#182120');rect(0,-5,46,2,'#53605a');circle(39,0,2,fade);c.restore()
 }
}
function prop([a,b,l,h,k]){
 const x=a*16,y=b*16,w=l*16,v=h*16
 c.save();c.translate(x,y)
 rect(-4,1,w+10,v+7,'#010303be');rect(0,-6,w,v+6,'#050909')
 rect(0,-13,w,v,'#313c3b');rect(2,-11,w-4,v-4,'#192423')
 if(k==='bench'||k==='desk'){
  bench(a,b)
  rect(0,v-14,w,2,'#435049')
  for(const u of [5,w-9])rect(u,v-8,4,11,'#354039')
 }else if(k==='kiln'||k==='crate'){
  for(let j=0;j<v-6;j+=10){
   rect(1,j-12,w-2,1,'#46504e')
   for(let i=j%20?12:0;i<w;i+=24)rect(i,j-12,1,10,'#060909')
  }
  rect(15,10,w-30,v-46,'#030505')
  for(let i=20;i<w-16;i+=7)rect(i,10,2,v-46,'#36403d')
 }else if(k==='rack'){
  for(let i=5;i<w;i+=12){
   line([[i,v-4],[i,-19],[i+4,-22]],'#5a6762',2)
   line([[i,-12],[i+4,12],[i,28]],'#060a09',10)
  }
 }else if(k==='basin'){
  rect(6,-7,w-12,v-12,'#65736d');circle(w/2,10,12,'#26312e')
  line([[3,0],[19,5],[15,12],[31,11]],ink,2)
 }else for(let j=0;j<v-10;j+=16){
  rect(2,j-10,w-4,2,'#47524f');rect(5,j-6,w-10,5,'#040809')
 }
 c.restore()
}
function fixtures(g){
 for(const [a,b] of spills){
  pool(a*16,b*16,52,'#32945777')
  for(let i=0;i<24;i++)circle(a*16+random(i)*40-20,b*16+random(i+3)*26-13,random(i+2)*3,fade)
  rect(a*16-12,b*16-6,15,10,'#0c2318');rect(a*16+2,b*16-5,4,8,green)
 }
 structure();props.forEach(prop)
 for(const o of items)if(!o.taken){
  pool(o.x,o.y,25,'#66f09866')
  if(o.seal){circle(o.x,o.y,9,green);circle(o.x,o.y,6,residue);circle(o.x,o.y,3,peak)}
  else{rect(o.x-5,o.y-8,10,16,green);rect(o.x-3,o.y-11,6,3,peak)}
 }
 if(g.mode==='escape')pool(exit.x,exit.y,135,'#b3c5c2')
 else{
  for(let j=0;j<6;j++)rect(138,1001+j*6,108,5,'#384342')
  for(let i=0;i<15;i++)for(const s of [-1,1]){
   circle(143+i*7,1018+s*(i-7)*2,4,'#080e0c')
   circle(143+i*7,1018+s*(i-7)*2,2,'#54605c')
  }
  rect(184,1012,16,15,residue);rect(190,1016,4,7,green)
 }
}
export function render(ctx,g){
 if(!floor)boards()
 c=ctx
 const {p,m}=g,x=g.cx??p.x,y=g.cy??p.y
 const {width,height}=c.canvas,scale=Math.min(width/1280,height/800)
 if(!scale)return
 const hw=width/(4*scale),hh=height/(4*scale)
 c.save();c.translate(width/2,height/2);c.scale(scale*2,scale*2);c.translate(-x,-y)
 rect(x-hw,y-hh,2*hw,2*hh,'#030506');c.drawImage(floor,0,0)
 light(g,x,y,hw,hh)
 fixtures(g)
 for(let i=0;i<210;i++){
  const u=x-hw+random(i)*2*hw,v=y-hh+random(i+200)*2*hh+Math.sin(g.time+i)*3
  if(glow[Math.floor(v/16)*W+Math.floor(u/16)]>.2)circle(u,v,random(i+4)*1.2,'#9effc0cc')
 }
 const mi=Math.floor(m.y/16)*W+Math.floor(m.x/16)
 if(g.scene||visible(p,m)&&(dist(m,p)<110||g.beam?.tiles.has(mi)||glow[mi]>.08))checker(g)
 ripples(g);actor(g)
 if(g.flash)pool(p.x,p.y,238,peak)
 c.restore()
 c.save();c.translate(width/2,height/2);c.scale(scale,scale);c.translate(-640,-400)
 const mask=c.createRadialGradient(640,400,150,640,400,p.hurt?510:2*Math.hypot(hw,hh))
 mask.addColorStop(0,'#01030400');mask.addColorStop(1,'#010304ec')
 const fillFrame=k=>rect(640-2*hw,400-2*hh,4*hw,4*hh,k)
 fillFrame(mask)
 if(g.mode==='title')fillFrame('#010605af')
 if(g.mode==='play'&&p.hurt>1.65){
  c.globalAlpha=(p.hurt-1.65)*3;fillFrame(peak);c.globalAlpha=1
 }
 if(g.mode==='play'&&!g.scene){
  const room=rooms.find(([,a,b,l,h])=>p.x>=16*a&&p.y>=16*b&&p.x<16*l&&p.y<16*h)
  c.font='bold 24px monospace';c.fillStyle=green;c.textAlign='left'
  c.fillText(room?.[0].toUpperCase()||'',36,51)
 }
 hud(c,g,hw,hh)
 c.restore()
}
