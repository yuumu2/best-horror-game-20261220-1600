import {reach,spread} from './constants.js'
import {cell,solid} from './collision.js'
export function fan(p,r=reach,s=spread,blocked=null){
 const points=[],tiles=new Set()
 const rays=Math.ceil(s*180)
 for(let i=0;i<=rays;i++){
  const a=p.a-s+2*s*i/rays,dx=Math.cos(a),dy=Math.sin(a)
  let x=p.x,y=p.y
  for(let d=0;d<r;d+=3){
   x=p.x+d*dx;y=p.y+d*dy
   const j=cell({x,y})
   if(solid[j]===1||blocked?.(x,y))break
   tiles.add(j)
  }
  points.push([x,y])
 }
 return {points,tiles}
}
export function visible(a,b){
 const n=Math.ceil(Math.hypot(a.x-b.x,a.y-b.y)/3)
 for(let j=1;j<n;j++)if(solid[cell({x:a.x+(b.x-a.x)*j/n,y:a.y+(b.y-a.y)*j/n})]===1)return false
 return true
}
