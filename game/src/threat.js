import {cell,center,solid,move} from './collision.js'
import {W} from './constants.js'
import {glow} from './afterglow.js'
import {ambush} from './map-data.js'
import {dist} from './player.js'
import {sound,creak} from './audio.js'
import {visible} from './vision.js'
const patrol=[[49,15],[82,20],[81,39],[81,57],[31,57],[31,39],[11,38],[11,15]]
function path(start,end){
 const prev=new Int32Array(solid.length).fill(-1),q=[start]
 prev[start]=start
 for(let j=0;j<q.length;j++){
  const i=q[j]
  if(i===end){
   const route=[]
   for(let k=i;k!==start;k=prev[k])route.push(center(k))
   return route
  }
  for(const k of [i-W,i+W,i-1,i+1])if(!solid[k]&&prev[k]===-1){prev[k]=i;q.push(k)}
 }
 return []
}
export function threat(g,dt){
 const {m,p,stage}=g,d=dist(m,p)
 m.moving=false
 if((m.stun-=dt)>0)return
 if(stage===3)for(let y=-3;y<=3;y++)for(let x=-3;x<=3;x++)
  if(x*x+y*y<=10)glow[cell(m)+y*W+x]=0
 if((m.think-=dt)<=0){
  m.think=.18
  const alert=g.beam&&(g.beam.tiles.has(cell(m))||d<255&&visible(m,p))||p.noise&&d<183
  let target=alert?cell(p):null
  if(alert){m.wait=0;m.rush=1.25}
  else if(m.rush>0)target=m.target
  else if(stage>1&&m.wait<=0){
   let best=.43
   for(let i=0;i<glow.length;i++)if(glow[i]>.43&&!solid[i]){
    const range=dist(m,center(i)),score=glow[i]-range/1750
    if(range>25&&score>best){best=score;target=i}
   }
  }
  if(target==null&&m.wait<=0){
   const route=stage===1?patrol:ambush
   const [x,y]=route[m.index%route.length]
   target=y*W+x
   if(cell(m)===target){m.index++;if(stage>1)m.wait=2.8}
  }
  if(target!==m.target){
   m.target=target;m.path=target==null?[]:path(cell(m),target)
  }
 }
 m.wait-=dt;m.rush-=dt
 const to=m.path.at(-1)
 if(to&&m.wait<=0){
  const a=Math.atan2(to.y-m.y,to.x-m.x),v=(m.rush>0?124:45+stage*9)*dt
  move(m,v*Math.cos(a),v*Math.sin(a));m.moving=true
  if(dist(m,to)<2)m.path.pop()
 }
 if(m.moving&&d<240&&(m.step-=dt)<=0){creak();m.step=.72}
 if(d<20&&!p.hurt&&visible(m,p)){
  p.hp--;p.hurt=1.8;m.stun=1.8;sound(110,.65,.14,23)
  const a=Math.atan2(p.y-m.y,p.x-m.x)
  for(let i=0;i<14;i++)move(p,3*Math.cos(a),3*Math.sin(a))
  if(!p.hp)g.mode='death'
 }
}
