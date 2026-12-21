// Architecture uses tiles. Pickup and actor positions use world pixels.
export const rooms=[
 ['Washroom',0,0,23,25],['Main Dial Hall',23,0,68,30],
 ['Drying Kiln',68,0,96,25],['Locker Corridor',0,25,23,49],
 ["Foreman's Office",23,30,68,49],['Dark Cabinet',68,25,96,49],
 ['Vestibule',0,49,23,66],['South Corridor',23,49,68,66],
 ['Storage & Fuse Closet',68,49,96,66]]
export const walls=[[0,0,96,1],[0,65,96,1],[0,0,1,66],[95,0,1,66]]
export const doors=[],ambush=[]
function partition(vertical,line,start,end,openings,watch=false){
 const section=(a,b)=>vertical?[line,a,1,b-a]:[a,line,b-a,1]
 for(const [a,b,glass] of openings){
  if(a>start)walls.push(section(start,a))
  if(glass)walls.push([...section(a,b),'glass'])
  else{
   doors.push(vertical?[line,a,true]:[a,line,false])
   if(watch)ambush.push(vertical?[line+1,a+1]:[a+1,line+1])
  }
  start=b
 }
 if(start<end)walls.push(section(start,end))
}
partition(true,23,0,66,[[14,18],[37,41],[55,59]],true)
partition(true,68,0,66,[[13,17],[38,42],[56,60]],true)
partition(false,49,0,96,[[11,15],[30,34],[42,54,true],[80,84]],true)
partition(false,25,0,23,[[9,13]])
partition(false,30,23,68,[[28,32],[39,52,true],[60,64]])
partition(false,25,68,96,[[76,80]])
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
export const exit={x:192,y:1024},start={x:192,y:933},checkerStart={x:792,y:248}
export const stools=[[35,24],[46,18],[56,15],[39,38],[72,20]]
// Surface dressing only. Pixel anchors are independent of the navigation grid.
export const decals=[
 ...[[460,375],[865,375],[986,375],[465,231],[647,231],[982,231],[528,600],[870,696]].map(([x,y])=>['mat',x,y]),
 ...[[470,527,-.21],[488,537,.23],[797,550,.26],[809,543,-.13],[919,438,.31],
  [579,308,-.28],[595,306,.35],[682,268,.14],[502,167,.4],[968,303,-.23],
  [1218,317,.4],[1060,132,-.2],[876,406,.23],[189,853,.31],[355,152,-.3],
  [1339,957,-.23],[252,585,.4],[1137,576,.2]].map(p=>['sheet',...p]),
 ...[[728,303],[739,308],[610,244],[628,250],[889,300],[759,559],[770,562],
  [940,380],[953,386],[523,410],[1022,275],[1194,299],[256,743]].map(p=>['bezel',...p]),
 ['brush',703,286,-.52],['brush',786,585,.73],['brush',1250,335,-.28],
 ['bay',580,267],['bay',915,567],['stripe',432,311],['stripe',805,453],
 ['drain',1179,192],['pipe',1078,281],['pipe',1078,78],['pipe',392,510],
 ['stack',854,586],['stack',993,420],['stack',1330,334],['pail',1296,343],
 ['jars',952,356],['jars',621,351],['jars',1041,240],['jars',830,530],
 ['jars',477,247],['jars',1213,165],['jars',949,184],['jars',153,124]]
