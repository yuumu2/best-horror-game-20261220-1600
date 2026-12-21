import {green,bone,residue,fade} from './constants.js'
export function hud(c,g,hw,hh){
 const {p}=g
 function label(s,x,y,size,color=bone,align='left'){
  c.font='bold '+size+'px monospace';c.fillStyle=color;c.textAlign=align;c.fillText(s,x,y)
 }
 function plate(x,y,w,h){
  c.fillStyle='#030909ed';c.fillRect(x,y,w,h)
  c.strokeStyle='#355146';c.lineWidth=2;c.strokeRect(x,y,w,h)
 }
 const mid=(s,y,size,color)=>label(s,640,y,size,color,'center')
 if(g.mode==='title'){
  for(let i=0;i<60;i++){
   c.save();c.translate(640,350);c.rotate(i*Math.PI/30)
   c.fillStyle=i%5?residue:fade;c.fillRect(-2,-290,4,i%5?9:22);c.restore()
  }
  c.shadowColor='#030707';c.shadowBlur=15
  mid('D I A L W O R K S    N° 4',207,26,green)
  mid('AFTERGLOW',352,142)
  mid('click to start the shift',445,32,green)
  mid('Recover three seals and return to the shutter.',527,24)
  mid('WASD  MOVE     SHIFT  CREEP     E  TAKE / CRANK',649,22)
  mid('MOUSE  AIM     LMB  LAMP     RMB  FLASH     R  RETRY',686,22)
  c.shadowBlur=0;return
 }
 if(g.mode!=='play'){
  const dead=g.mode==='death'
  const scrim=c.createLinearGradient(0,0,710,0)
  scrim.addColorStop(0,'#010405fa');scrim.addColorStop(.77,'#010405ee');scrim.addColorStop(1,'#01040500')
  c.fillStyle=dead?scrim:'#02060566';c.fillRect(640-2*hw,400-2*hh,4*hw,4*hh)
  label(dead?'TAKEN IN THE DARK':'YOU KEPT THE LIGHT',53,234,dead?56:69)
  label(dead?'— THE LIGHT FAILED':'— SHIFT OVER',56,292,36,green)
  const pad=n=>String(Math.floor(n)).padStart(2,'0')
  label('SEALS '+p.seals+'/3 · THREAT STAGE '+g.stage,56,430,28)
  label('LAMP LEFT '+Math.ceil(p.b)+'% · SHIFT TIME '+pad(g.time/60)+':'+pad(g.time%60),56,479,28)
  label('[R] RETRY SHIFT',56,638,33,green)
  return
 }
 if(g.scene==='explore'){
  plate(174,14,932,99)
  mid('AFTERGLOW',61,47,green)
  mid('DIALWORKS No. 4 · 8 ROOMS · 3 SEALS · IT LEARNS YOUR LIGHT',96,23)
 }
 if(g.cue>0)mid(g.stage===2?'IT READS THE GLOW':'IT DRINKS THE LIGHT',144,46,green)
 if(g.hint){plate(399,596,482,57);mid(g.hint,634,28)}
 if(g.crank)rectProgress()
 function rectProgress(){c.fillStyle=green;c.fillRect(400,648,240*g.crank,6)}
 plate(26,681,1228,95)
 label('LAMP '+Math.ceil(p.b)+'%'+(p.on?'':' [OFF]'),51,725,33)
 c.fillStyle=p.on?residue:'#101e19';c.fillRect(52,742,317,13)
 c.fillStyle=p.on?green:fade;c.fillRect(52,742,3.17*p.b,13)
 label('INTEGRITY',430,740,32)
 c.fillStyle=green
 for(let i=0;i<3;i++){
  c.globalAlpha=p.hurt&&i>=p.hp ? .5+.45*Math.sin(g.time*40) : 1
  c.strokeStyle=green;c.lineWidth=4;c.strokeRect(631+i*45,712,29,29)
  if(i<p.hp)c.fillRect(631+i*45,712,29,29)
 }
 c.globalAlpha=1
 label('SEALS '+p.seals+'/3',p.seals===3?790:865,740,p.seals===3?31:38,green)
 if(p.seals===3){
  plate(976,701,260,54)
  label('REACH VESTIBULE',1106,737,25,green,'center')
 }
}
