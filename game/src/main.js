import {bind,pressed} from './input.js'
import {audio} from './audio.js'
import {items,start,checkerStart} from './map-data.js'
import {glow,decay} from './afterglow.js'
import {player} from './player.js'
import {threat} from './threat.js'
import {render} from './renderer.js'
import {stage} from './staging.js'
const canvas=document.querySelector('canvas'),ctx=canvas.getContext('2d')
let g
function reset(mode){
 glow.fill(0);items.forEach(o=>o.taken=false)
 g={mode,time:0,stage:1,flash:0,cue:0,crank:0,
 p:{...start,a:-1.57,b:100,hp:3,on:true,seals:0,still:0,hurt:0,cool:0,step:0},
 m:{...checkerStart,step:0,think:0,wait:0,rush:0,index:0,path:[],stun:0}}
}
reset('title')
const scene=new URLSearchParams(location.search).get('scene')
const frozen=stage(g,scene)
function resize(){
 canvas.width=window.innerWidth
 canvas.height=window.innerHeight
 render(ctx,g)
}
window.addEventListener('resize',resize)
resize()
if(!frozen){
 bind(canvas,()=>{if(g.mode==='title'){audio();reset('play');return true}})
 let last=performance.now(),acc=0
 function frame(now){
  acc+=Math.min(.1,(now-last)/1000);last=now
  while(acc>=1/60){
   if(pressed.has('KeyR')){audio();reset('play')}
   if(g.mode==='play'){
    g.time+=1/60;g.cue-=1/60;decay(1/60);player(g,1/60)
    if(g.mode==='play')threat(g,1/60)
   }
   pressed.clear();acc-=1/60
  }
  render(ctx,g);requestAnimationFrame(frame)
 }
 requestAnimationFrame(frame)
}
