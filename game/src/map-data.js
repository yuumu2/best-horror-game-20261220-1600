// Architectural coordinates in tiles. Actor coordinates are pixels.
export const rooms=[
 ['Washroom',0,0,23,25],['Main Dial Hall',23,0,68,30],
 ['Drying Kiln',68,0,96,25],['Locker Corridor',0,25,23,49],
 ["Foreman's Office",23,30,68,49],['Dark Cabinet',68,25,96,49],
 ['Vestibule',0,49,23,66],['South Corridor',23,49,68,66],
 ['Storage & Fuse Closet',68,49,96,66]]
export const walls=[],doors=[],ambush=[]
function partition(vertical,line,end,gaps=[]){
 let start=0
 for(const [a,b,type] of [...gaps,[end,end]]){
  const rect=(l,r)=>vertical?[line,l,1,r-l]:[l,line,r-l,1]
  if(a>start)walls.push(rect(start,a))
  if(type)walls.push([...rect(a,b),type])
  else if(a<b){
   doors.push([vertical?line:a,vertical?a:line,vertical])
   ambush.push(vertical?[line+1,a+1]:[a+1,line+1])
  }
  start=b
 }
}
walls.push([0,0,96,1],[0,65,96,1],[0,0,1,66],[95,0,1,66])
partition(true,23,66,[[14,18],[37,41],[55,59]])
partition(true,68,66,[[13,17],[38,42],[56,60]])
partition(false,49,96,[[11,15],[30,34],[42,54,'glass'],[80,84]])
function divide(x,y,end,gaps){
 for(const [a,b,t] of gaps){
  walls.push([x,y,a-x,1])
  if(t)walls.push([a,y,b-a,1,t])
  else doors.push([a,y,false])
  x=b
 }
 walls.push([x,y,end-x,1])
}
divide(0,25,23,[[9,13]])
divide(23,30,68,[[28,32],[39,52,'glass'],[60,64]])
divide(68,25,96,[[76,80]])
export const props=[
 ...[5,12,21].flatMap(y=>[28,40,53,61].map(x=>[x,y,6,2,'bench'])),
 [32,35,6,2,'desk'],[54,41,7,2,'desk'],[29,45,3,2,'rack'],
 [78,8,8,10,'kiln'],[70,10,5,2,'grate'],[89,15,6,2,'grate'],
 ...[3,9,15].map(x=>[x,3,4,3,'basin']),
 ...[3,18].map(x=>[x,29,2,15,'locker']),
 [74,30,3,12,'locker'],[85,34,3,12,'locker'],
 [73,54,5,6,'crate'],[85,53,6,4,'crate'],[5,52,2,4,'rack']]
export const spills=[[12,16],[50,18],[82,22],[35,56]]
export const items=[[6,10],[90,5],[92,40],[4,21],[64,45],[90,61]].map(([x,y],i)=>({x:x*16+8,y:y*16+8,seal:i<3}))
export const exit={x:192,y:1024}
export const stools=[[35,24],[48,20],[56,15],[38,39],[72,20]]
export const start={x:192,y:933},checkerStart={x:792,y:248}
