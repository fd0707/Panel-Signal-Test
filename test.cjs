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
await new Promise(r=>setImmediate(r))
assert.equal(Object.keys(handlers).length,14)
const push=n=>handlers.IndicatorSteeringColumn({operationColumnStalks:n})
push(0);push(64);await new Promise(r=>setTimeout(r,90));push(0)
handlers.GPSPositionCAN({statusHeightGPSCAN:32833})
handlers.statusCarSpeed2({speedVehicleCentreOfGravity:0})
handlers.statusEngineSpeed2({actualValueRPMEngineCrankshaft:3040})
handlers.statusGearboxDrive({statusActualStageDrive:1})
handlers.statusEngineTemperature({temperatureEngineOilDrive:132})
handlers.ExteriorTemperature({temperatureExterior:118})
handlers.statusFESVehicleDynamicSwitchHMI({actualValueModeDrivingExperience:4})
handlers.statusBordcomputerAverage({statusUnitOfMeasurementConsumptionBC:1,consumptionAverage1BC1:84})
handlers.statusRangeTankStatus({fluidLevelFuelTank:35,range:368})
for(const [i,w] of ['FLH','FRH','RLH','RRH'].entries()){
 handlers.statusTyrePressure({['actualValuePressureTyre'+w]:i<2?24:26})
 handlers.statusTyreTemperature({['actualValueTemperatureTyre'+w]:68+i})
}
const canvas=loop()
canvas.fillRect(1280,451,280,65,'#080f1d')
canvas.text('SIMULASYON',1300,490,26,'#ffcc80',{literal:true,align:'left'})
const image=canvas.png()
if(process.env.PREVIEW)fs.writeFileSync(process.env.PREVIEW,image)
vis('MAIN',false);assert.equal(closed,9)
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
const a=require(root+'telemetry')()
const check=(event,obj,key,result)=>{
 a.feed(event,obj,10);assert.strictEqual(a.read(key,11),result)
}
for(const [raw,n] of [[0,0],[65535,null],[5376,84],[NaN,null]])check('statusCarSpeed2',{speedVehicleCentreOfGravity:raw},'speed',n)
check('statusEngineSpeed2',{actualValueRPMEngineCrankshaft:3200},'rpm',800)
assert.strictEqual(a.read('rpm',4010),null)
for(let i=1;i<=8;i++)check('statusGearboxDrive',{statusActualStageDrive:4,statusActualGearDrive:i+2},'gear','D'+i)
check('statusGearboxDrive',{statusActualStageDrive:'P',statusActualGearDrive:'G4'},'gear','P')
check('DataPowerTrain2',{statusGearSelectionDrive:4},'selection',null)
check('statusEngineTemperature',{temperatureEngineOilDrive:255},'oil',null)
check('statusRangeTankStatus',{fluidLevelFuelTank:0,range:4095},'fuel',0)
assert.strictEqual(a.read('range',12),null)
check('statusBordcomputerAverage',{consumptionAverage1BC1:90},'avg',null)
for(const [p,b] of [[24,'2.4'],[348,'2.4'],[2400,'2.4'],[65535,null]]){
 a.feed('statusTyrePressure',{actualValuePressureTyreFLH:p},10)
 assert.strictEqual(a.wheel(0,20)[0],b)
}
assert.deepStrictEqual(a.wheel(0,60010),[null,null])
assert.deepStrictEqual(require('./apps/fdprobe/app.json').signals,require(root+'fields'))
console.log('OK')
}
test().catch(e=>{console.error(e);process.exit(1)})
