const assert=require('assert'),fs=require('fs'),root='./dist/fdprobe/source/javascript/'
const {Canvas}=require(root+'kit/canvas')
const mod=require.resolve(root+'kit/mgu')
let main,handlers={},buttons={},loop,vis,closed=0
require.cache[mod]={loaded:true,exports:{run:a=>main=a}}
require(root+'app')
async function test(){
const fake={ui:{isVisible:()=>true,onVisible:f=>vis=f,onClick:(b,f)=>buttons[b]=f,image:(id,cv)=>cv},canvas:(w,h)=>new Canvas(w,h),signals:{watch:async(name,inst,h)=>{Object.assign(handlers,h);return {shutdown(){closed++}}}},loop:(name,fps,fn)=>loop=fn}
await main.start(fake)
buttons.BTN_START()
await Promise.resolve()
assert.equal(Object.keys(handlers).length,7)
const push=n=>handlers.IndicatorSteeringColumn({operationColumnStalks:n})
push(0);push(64);await new Promise(r=>setTimeout(r,90));push(0)
handlers.currentLocation({latitude:36.22,longitude:30.21,active:true})
handlers.statusGpsPosition({lat:24})
handlers.GPSPositionCAN({statusHeightGPSCAN:32827})
const image=loop().png()
if(process.env.PREVIEW)fs.writeFileSync(process.env.PREVIEW,image)
vis('MAIN',false);assert.equal(closed,4)
const rd=require(root+'reader')()
for(const [n,time] of [[0,0],[64,50],[64,60],[0,160],[1,210],[0,290],[64,340],[0,1100],[64,1200],[255,1310],[0,1330]])rd.button({operationColumnStalks:n},time)
assert.equal(rd.count,1)
rd.position(0,{latitude:23.45,longitude:13.11,altitudeAccuracy:8,nested:{heightGPS:-60}},500)
assert.equal(rd.sources[0].sample.value,-60)
assert(!JSON.stringify(rd).includes('23.45'))
const at=rd.altitude
rd.position(0,{statusHeightGPSCAN:32827},0)
assert.equal(at.get(1),null)
rd.position(2,{data:{height:27,statusHeightGPSCAN:32827}},50)
rd.position(2,{speedGPS:137},70)
assert.equal(at.get(5049).metres,59)
assert.equal(at.get(5050),null)
for(const n of [0,65535,32827.1,'32827',NaN,null,undefined,Infinity]){
 at.feed({statusHeightGPSCAN:32827},0)
 at.feed({statusHeightGPSCAN:n},1)
 assert.equal(at.get(1),null)
}
for(const m of [-430,0,59,1200]){
 at.feed({statusHeightGPSCAN:m+32768},0)
 assert.equal(at.get(1).metres,m)
}
assert.equal(at.get(-1),null)
console.log('OK')
}
test().catch(e=>{console.error(e);process.exit(1)})
