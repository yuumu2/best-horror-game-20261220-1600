import {W,H,drySeconds,wetSeconds,burstSeconds} from './constants.js'
import {spills} from './map-data.js'
export const glow=new Float32Array(W*H),life=new Float32Array(W*H)
export const wet=i=>spills.some(([x,y])=>Math.hypot(i%W-x,Math.floor(i/W)-y)<3)
export function paint(f,flash=false){
 for(const i of f.tiles){
  const remaining=life[i]*glow[i]
  glow[i]=1;life[i]=Math.max(remaining,flash?burstSeconds:wet(i)?wetSeconds:drySeconds)
 }
}
export function decay(dt){
 for(let i=0;i<glow.length;i++)if(glow[i]>0)glow[i]=Math.max(0,glow[i]-dt/life[i])
}
