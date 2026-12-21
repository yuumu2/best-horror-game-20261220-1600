let ctx
export function sound(hz,duration=.1,gain=.035,end=hz/2){
 if(!ctx)return
 const t=ctx.currentTime,o=ctx.createOscillator(),v=ctx.createGain()
 o.type='triangle';o.frequency.value=hz;o.frequency.exponentialRampToValueAtTime(end,t+duration)
 v.gain.value=gain;v.gain.exponentialRampToValueAtTime(.0001,t+duration)
 o.connect(v).connect(ctx.destination);o.start();o.stop(t+duration)
}
export function audio(){
 if(ctx){ctx.resume();return}
 ctx=new AudioContext()
 const hum=ctx.createOscillator(),v=ctx.createGain()
 hum.frequency.value=48;v.gain.value=.027;hum.connect(v).connect(ctx.destination);hum.start()
}
export function creak(){
 sound(118,.32,.029,181);sound(224,.22,.014,142)
}
