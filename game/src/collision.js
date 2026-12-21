import {walls,props} from './map-data.js'
import {T,W,H} from './constants.js'
export const solid=new Uint8Array(W*H)
const obstacles=[...walls,...props]
for(const [x,y,w,h,k] of obstacles)
 for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++)solid[j*W+i]=k==='glass'?2:1
export const cell=({x,y})=>Math.floor(y/T)*W+Math.floor(x/T)
export const center=i=>({x:i%W*T+8,y:Math.floor(i/W)*T+8})
export function move(p,dx,dy){
 p.x+=dx;p.y+=dy
 for(const [x,y,w,h] of obstacles){
  const a=p.x-Math.max(x*T,Math.min((x+w)*T,p.x))
  const b=p.y-Math.max(y*T,Math.min((y+h)*T,p.y))
  const d=Math.hypot(a,b)
  if(d&&d<7){p.x+=a*(7/d-1);p.y+=b*(7/d-1)}
 }
}
