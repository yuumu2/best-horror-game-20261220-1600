import {fan} from './vision.js'
import {glow,paint} from './afterglow.js'
import {center,solid} from './collision.js'
const presets={
 explore:[654,590,-1.02,82,3,0,1200,300,700,501],
 corner:[940,282,-.56,41,2,1,1136,282,1042,238],
 snuff:[660,394,-.5,18,1,3,850,272,714,300],
 death:[754,378,.18,4,0,3,807,310,655,310],
 escape:[192,1022,1.57,12,1,3,720,230,192,929]
}
export function stage(g,name){
 if(!Object.hasOwn(presets,name))return false
 const [x,y,a,b,hp,seals,mx,my,cx,cy]=presets[name]
 Object.assign(g.p,{x,y,a,b,hp,seals,on:name==='explore'||name==='corner'})
 Object.assign(g.m,{x:mx,y:my})
 Object.assign(g,{scene:name,mode:['death','escape'].includes(name)?name:'play',
  stage:Math.min(3,seals+1),time:name==='death'?257:222,cx,cy})
 if(name==='corner'){
  g.lean=[[1124,233,12],[1132,249,15],[1122,256,8],[1114,262,6],[1111,268,5]]
  g.beam=fan(g.p,undefined,undefined,(u,v)=>u>1104&&g.lean.some(([i,j,r])=>(u-i)**2+(v-j)**2<=r*r))
 }else if(g.p.on)g.beam=fan(g.p)
 if(g.beam)paint(g.beam)
 compose(g)
 return true
}
function compose(g){
 const {scene,p,m}=g
 if(scene==='corner'||scene==='snuff'){
  const x=scene==='corner'?1120:m.x,y=scene==='corner'?252:m.y
  g.ripples={x,y,angle:Math.atan2(p.y-y,p.x-x)}
 }
 if(scene==='snuff')g.bite=y=>m.x-28+.006*(y-m.y)**2
 if(scene==='escape')return
 const sweep=[]
 for(let j=0;j<=80;j++){
  const t=j/80
  if(scene==='explore')sweep.push([591-165*t,621+14*Math.sin(t*5)-76*t*t,1-.84*t])
  if(scene==='corner')sweep.push([895-172*t,304+38*Math.sin(t*3.5)+13*t,.61-.51*t])
  if(scene==='death')sweep.push([p.x-245*t,p.y+54*Math.sin(t*4),.74-.66*t])
 }
 for(let i=0;i<glow.length;i++){
  if(solid[i])continue
  const {x,y}=center(i)
  if(g.bite){
   const light=Math.min(1,Math.max(0,(g.bite(y)-x)/17))
   glow[i]=light*Math.exp(-((y-270)**2)/6800)
  }else for(const [u,v,energy] of sweep){
   const d=Math.hypot(x-u,y-v)
   if(d<25)glow[i]=Math.max(glow[i],energy*Math.min(1,(25-d)/13))
  }
 }
}
