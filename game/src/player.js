import {keys,pressed,mouse} from './input.js'
import {items,exit} from './map-data.js'
import {move} from './collision.js'
import {cost,drain} from './constants.js'
import {fan,visible} from './vision.js'
import {paint} from './afterglow.js'
import {sound} from './audio.js'
export const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y)
export function player(g,dt){
 const p=g.p,m=g.m
 p.a=Math.atan2(mouse.y-200,mouse.x-320)
 const down=(...codes)=>+codes.some(c=>keys.has(c))
 const dx=down('KeyD','ArrowRight')-down('KeyA','ArrowLeft'),dy=down('KeyS','ArrowDown')-down('KeyW','ArrowUp')
 const len=Math.hypot(dx,dy),slow=down('ShiftLeft','ShiftRight')
 p.hurt=Math.max(0,p.hurt-dt);p.cool-=dt;g.flash=Math.max(0,g.flash-dt)
 if(len&&p.hurt<1.52){
  const step=dt*(slow?46:103)/len
  move(p,dx*step,dy*step)
 }
 p.noise=len&&!slow
 if(p.noise&&(p.step-=dt)<=0){sound(106,.19);p.step=.36}
 if(pressed.has('Space')&&p.b){p.on=!p.on;sound(920,.055)}
 if(pressed.has('KeyF')&&p.b>=cost&&p.cool<=0){
  p.b-=cost;paint(fan(p,190,Math.PI),true);g.flash=.28
  p.cool=g.stage===3?4:2;sound(1600,.4,.09,50)
  if(dist(p,m)<154&&visible(p,m))m.stun=g.stage===3?.8:1.6
 }
 if(p.on)p.b=Math.max(0,p.b-dt*drain)
 if(!p.b)p.on=false
 p.still=len||p.on?0:p.still+dt
 g.beam=p.on?fan(p):null
 if(g.beam)paint(g.beam)
 const item=items.find(o=>!o.taken&&dist(o,p)<34&&visible(p,o))
 const shutter=dist(p,exit)<48
 g.hint=item?(item.seal?'[E] BRASS SEAL':'[E] CELL +35%'):shutter?(p.seals===3?'HOLD [E]  OPEN SHUTTER':'SHUTTER LOCKED'):''
 if(item&&pressed.has('KeyE')){
  item.taken=true;sound(570,.35,.06,980)
  if(item.seal){
   p.seals++
   if(p.seals<3){g.stage++;g.cue=2;m.wait=0;m.target=null}
  }else p.b=Math.min(100,p.b+35)
 }
 if(shutter&&p.seals===3&&keys.has('KeyE')){
  const before=Math.floor(g.crank*6)
  g.crank+=dt
  if(Math.floor(g.crank*6)>before)sound(205,.16,.07,67)
  if(g.crank>=2)g.mode='escape'
 }else g.crank=0
}
