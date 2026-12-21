import {walls,doors,props,spills,items,exit,stools,rooms} from './map-data.js'
import {visible} from './vision.js'
import {green,fade,peak,bone,residue,W,reach} from './constants.js'
import {glow} from './afterglow.js'
import {hud} from './hud.js'
import {dist} from './player.js'
let c
const tau=Math.PI*2
function rect(x,y,w,h,k){c.fillStyle=k;c.fillRect(x,y,w,h)}
function circle(x,y,r,k){c.beginPath();c.arc(x,y,r,0,tau);c.fillStyle=k;c.fill()}
function line(points,k,w=1){
 c.beginPath();for(const [x,y] of points)c.lineTo(x,y)
 c.strokeStyle=k;c.lineWidth=w;c.stroke()
}
function pool(x,y,r,k){
 const f=c.createRadialGradient(x,y,0,x,y,r)
 f.addColorStop(0,k);f.addColorStop(1,k.slice(0,7)+'00')
 rect(x-r,y-r,2*r,2*r,f)
}
const random=i=>Math.abs(Math.sin(i*78.233+17.34)*43758.5453)%1
let floor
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
}
function structure(){
 for(const [a,b,l,h,type] of walls){
  const x=a*16,y=b*16,w=l*16,v=h*16
  if(!type){
  rect(x,y,w,v+6,'#010404ba')
  rect(x,y-5,w,v+5,'#101718')
  rect(x,y-13,w,v,'#293335')
  rect(x,y-13,w,2,'#465153')
  rect(x,y+v-16,w,3,'#050909')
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
  for(let i=0;i<3;i++){
   rect(5+i*30,-8,26,21,'#080e0e')
   for(let j=0;j<4;j++){
    const u=12+i*30+j%2*12,t=-3+Math.floor(j/2)*10
    const lit=glow[(b-1)*W+a+i*2]||glow[(b+2)*W+a+i*2]
    const seed=(b*W+a)*12+i*4+j,angle=tau*random(seed),hour=tau*random(seed+902)
    const glint=random(seed+2701)
    circle(u,t,4.2,lit?(glint<.25?fade:peak):(glint>.78?'#91a49b':'#53635d'));circle(u,t,3,'#12211c')
    line([[u+2*Math.cos(hour),t+2*Math.sin(hour)],[u,t],[u+3*Math.cos(angle),t+3*Math.sin(angle)]],lit?green:'#819589')
    if(lit)pool(u,t,11,'#66f09866')
   }
  }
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
  line([[3,0],[19,5],[15,12],[31,11]],'#010404',2)
 }else for(let j=0;j<v-10;j+=16){
  rect(2,j-10,w-4,2,'#47524f');rect(5,j-6,w-10,5,'#040809')
 }
 c.restore()
}
function doorwayShadow(g){
 const {x,y}=g.p
 const project=([u,v])=>[x+2.2*(u-x),y+2.2*(v-y)]
 const top=[1121,221],bottom=[1107,274]
 c.beginPath()
 for(const pt of [top,project(top),project(bottom),bottom])c.lineTo(...pt)
 c.closePath()
 const shadow=c.createLinearGradient(1110,0,1310,0)
 shadow.addColorStop(0,'#010303fa');shadow.addColorStop(1,'#01030344')
 c.fillStyle=shadow;c.fill()
}
function checker(g){
 if(g.lean){
  // Keep the silhouette beyond the east face of the jamb (x = 1104).
  c.save();c.beginPath();c.rect(1105,209,220,143);c.clip()
  const shade=c.createLinearGradient(1112,0,1150,0)
  shade.addColorStop(0,'#01030300');shade.addColorStop(1,'#010303fa')
  for(const [u,v,r] of g.lean){
   circle(u,v,r,'#355e49');circle(u+1.3,v+.6,r,'#010303')
  }
  line([[1127,232],[1134,247],[1114,262]],'#010303',10)
  rect(1114,214,53,60,shade)
  for(let j=0;j<4;j++){
   const x=1107+j*3
   line([[1114+j,258],[x,264],[x-1,272-j],[x+1,274-j]],green,1.65)
  }
  pool(1111,266,13,'#66f09855')
  c.restore();return
 }
 const {x,y}=g.m
 c.save();c.translate(x,y)
 const dark='#010303',rim=g.stage>1?'#329457':'#16221f'
 if(g.stage===3)for(let i=0;i<38;i++)pool(random(i)*90,-random(i+1)*58,36,'#010303cc')
 line([[-11,0],[-8,-26],[8,-25],[14,0]],dark,8)
 c.beginPath();c.moveTo(-19,-9);c.lineTo(-14,-47);c.quadraticCurveTo(-17,-76,10,-60)
 c.lineTo(18,-10);c.closePath();c.strokeStyle=rim;c.lineWidth=1.3;c.stroke();c.fillStyle=dark;c.fill()
 circle(-11,-59,12,rim);circle(-10,-58,12,dark)
 for(const s of [-1,1]){
  const u=s*27,t=-7
  line([[s*9,-53],[s*23,-39],[u,t]],dark,8)
  for(let j=0;j<4;j++)line([[u+j*2-3,t],[u+j*2-5,t+6],[u+j*2-8,t+9-j]],g.stage>1?green:dark,1.6)
  if(g.stage>1)pool(u,t,15,'#66f09855')
 }
 c.restore()
}
function actor(g){
 const p=g.p
 c.save();c.translate(p.x,p.y)
 if(p.on&&g.mode!=='death')pool(0,0,29,'#66f09852')
 if(g.mode==='death'){
  c.rotate(2.82)
  const pulse=g.scene ? .87 : .7+.17*Math.sin(performance.now()*.031)+.1*Math.sin(performance.now()*.087)
  c.save();c.globalAlpha=pulse
  c.beginPath();c.moveTo(13,-4);c.lineTo(122,-31);c.lineTo(97,-7)
  c.lineTo(58,-1);c.lineTo(116,7);c.lineTo(92,25);c.lineTo(13,4);c.closePath();c.clip()
  pool(13,0,123,'#66f098a8');c.restore()
  rect(-15,-6,25,12,'#010506');rect(-13,-5,21,2,'#526760')
  rect(6,-9,10,18,'#091612');rect(13,-8,4,16,bone)
  c.globalAlpha=pulse;pool(17,0,24,'#9effc0bb')
 }else{
  c.rotate(p.a)
  for(const s of [-1,1]){
   line([[-10,6*s],[1,7*s],[10,5*s]],'#030706',8)
   line([[0,8*s],[12,5*s]],'#63796e',5)
  }
  circle(0,0,10,'#030706');circle(-2,-1,8,'#50635b');circle(-3,0,7,'#17221f')
  rect(6,-4,11,8,'#122219');rect(15,-5,3,10,p.on?bone:fade)
 }
 if(g.mode!=='death'&&g.scene!=='snuff')pool(0,0,p.on?39:16,p.on?'#66f09866':'#66f09833')
 c.restore()
}
export function render(ctx,g){
 if(!floor)boards()
 c=ctx
 const {p,m}=g,x=g.cx??p.x,y=g.cy??p.y
 const {width,height}=c.canvas,scale=Math.min(width/1280,height/800)
 const hw=width/(4*scale),hh=height/(4*scale)
 c.save();c.translate(width/2,height/2);c.scale(scale*2,scale*2);c.translate(-x,-y)
 rect(x-hw,y-hh,2*hw,2*hh,'#030506');c.drawImage(floor,0,0)
 c.globalCompositeOperation='screen'
 for(let i=0;i<glow.length;i++)if(glow[i]){
  const u=i%W*16+8,v=Math.floor(i/W)*16+8
  if(Math.abs(u-x)>hw+25||Math.abs(v-y)>hh+25)continue
  c.globalAlpha=glow[i]*(.62+.26*random(i))
  pool(u,v,25,'#329457a8')
  rect(u-8,v-8,16,16,'#66f09820')
  if(g.scene==='explore'&&!g.beam.tiles.has(i)){
   rect(u-7,v-7,14,14,'#66f09899')
   pool(u,v,28,'#66f09888')
  }
 }
 c.globalAlpha=1
 if(g.beam){
  c.save();c.beginPath();c.moveTo(p.x,p.y)
  for(const pt of g.beam.points)c.lineTo(...pt)
  c.closePath();c.clip()
  pool(p.x,p.y,reach,'#66f098ee')
  for(let i=0;i<g.beam.points.length;i+=4)line([[p.x,p.y],g.beam.points[i]],'#9effc018',2)
  c.restore()
 }
 c.globalCompositeOperation='source-over'
 if(g.lean)doorwayShadow(g)
 for(const [a,b] of spills){
  pool(a*16,b*16,52,'#32945777')
  for(let i=0;i<24;i++)circle(a*16+random(i)*40-20,b*16+random(i+3)*26-13,random(i+2)*3,fade)
 }
 for(const [index,[a,b]] of stools.entries()){
  c.save();c.translate(a*16,b*16);c.rotate([.14,-1.21,2.4,.92][index%4])
  const u=0,v=0
  line([[u-8,v+9],[u+6,v-5],[u+13,v+3],[u-3,v+14]],'#52615b',3)
  circle(u+7,v-6,8,'#0a100f');circle(u+7,v-8,7,'#394943')
  c.restore()
 }
 for(const [a,b] of spills){
  rect(a*16-12,b*16-6,15,10,'#0c2318');rect(a*16+2,b*16-5,4,8,green)
 }
 structure();props.forEach(prop)
 for(let i=0;i<210;i++){
  const u=x-hw+random(i)*2*hw,v=y-hh+random(i+200)*2*hh+Math.sin(g.time+i)*3
  if(glow[Math.floor(v/16)*W+Math.floor(u/16)]>.2)circle(u,v,random(i+4)*1.2,'#9effc0cc')
 }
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
 const mi=Math.floor(m.y/16)*W+Math.floor(m.x/16)
 if(g.scene||visible(p,m)&&(dist(m,p)<110||g.beam?.tiles.has(mi)||glow[mi]>.08))checker(g)
 if(p.still>.4&&m.moving&&dist(m,p)<260){
  const a=Math.atan2(m.y-p.y,m.x-p.x)
  for(let j=0;j<3;j++){
   const f=(g.time*1.4+j/3)%1
   c.beginPath();c.arc(p.x,p.y,25+42*f,a-.35,a+.35)
   c.globalAlpha=1-f;c.strokeStyle=green;c.lineWidth=1.8;c.stroke()
  }
  c.globalAlpha=1
 }
 actor(g)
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
