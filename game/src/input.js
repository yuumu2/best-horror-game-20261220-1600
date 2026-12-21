export const keys=new Set(),pressed=new Set(),mouse={x:320,y:0}
export function bind(canvas,start){
 window.onblur=()=>{keys.clear();pressed.clear()}
 window.onmouseup=()=>canvas.focus()
 window.onkeydown=e=>{
  if(!e.repeat)pressed.add(e.code)
  keys.add(e.code)
 }
 window.onkeyup=e=>keys.delete(e.code)
 canvas.onmousemove=e=>{
  const b=canvas.getBoundingClientRect()
  const scale=Math.min(b.width/640,b.height/400)
  mouse.x=320+(e.clientX-b.left-b.width/2)/scale
  mouse.y=200+(e.clientY-b.top-b.height/2)/scale
 }
 canvas.oncontextmenu=e=>e.preventDefault()
 canvas.onmousedown=e=>{if(!start())pressed.add(e.button===2?'KeyF':'Space')}
}
