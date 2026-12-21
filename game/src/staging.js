import {fan} from './vision.js'
import {glow,paint} from './afterglow.js'
import {center,solid} from './collision.js'
const presets={
 explore:[654,590,-1.02,82,3,0,1200,300,700,501],
 corner:[940,282,-.56,41,2,1,1136,282,1042,238],
 snuff:[660,380,-.5,18,1,3,850,272,714,300],
 death:[754,378,.18,4,0,3,807,310,655,310],
 escape:[192,1022,1.57,12,1,3,720,230,192,929]
}
export function stage(g,name){
 if(!Object.hasOwn(presets,name))return false
 const [x,y,a,b,hp,seals,mx,my,cx,cy]=presets[name]
 Object.assign(g.p,{x,y,a,b,hp,seals,on:name==='explore'||name==='corner'})
 Object.assign(g.m,{x:mx,y:my})
 Object.assign(g,{scene:name,mode:['death','escape'].includes(name)?name:'play',stage:Math.min(3,seals+1),time:222,cx,cy})
 if(name==='death')g.time=257
 if(name==='corner'){
  // Head, shoulder and wrist share their outline with the occluding ray test.
  g.lean=[[1124,233,12],[1132,249,15],[1122,256,8],[1114,262,6],[1111,268,5]]
  g.beam=fan(g.p,undefined,undefined,(x,y)=>x>1104&&g.lean.some(([u,v,r])=>(x-u)**2+(y-v)**2<=r*r))
 }else if(g.p.on)g.beam=fan(g.p)
 if(g.beam)paint(g.beam)
 if(name==='corner')return true
 for(let i=0;i<glow.length;i++){
  if(solid[i])continue
  const {x:u,y:v}=center(i)
  let brightness=0
  if(name==='snuff'){
   const edge=844+.003*(v-272)**2-u
   brightness=Math.min(1,edge/26)*Math.exp(-((v-270)**2)/6800)
  }else if(name==='explore'){
   // Sweep below the desk, ending well short of the live filament.
   for(let j=0;j<=60;j++){
    const t=j/60,tx=591-165*t,ty=621+14*Math.sin(t*5)-76*t*t
    const d=Math.hypot(u-tx,v-ty)
    if(d<28)brightness=Math.max(brightness,(1-.84*t)*Math.min(1,(28-d)/15))
   }
  }else for(let j=0;j<90;j++){
   const t=j/90
   const tx=x-255*t,ty=y+85*Math.sin(t*3.9)+t*27
   brightness=Math.max(brightness,(1-t*.88)*Math.exp(-((u-tx)**2+(v-ty)**2)/840))
  }
  glow[i]=Math.max(glow[i],brightness)
 }
 return true
}
