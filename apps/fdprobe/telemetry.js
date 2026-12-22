'use strict';
const wheels=['FLH','FRH','RLH','RRH'];
const raw=(x,max)=>Number.isInteger(x)&&x>=0&&x<max;
function nested(obj,key,d=0){
 if(!obj||typeof obj!=='object'||d>5)return;
 if(Object.prototype.hasOwnProperty.call(obj,key))return obj[key];
 for(const k of Object.keys(obj)){
  const v=nested(obj[k],key,d+1);
  if(v!==undefined)return v;
 }
}
function mode(x){
 if(Number.isInteger(x))return [null,'Sport','Sport +','Sport Ind.','Comfort','Comfort','Comfort','Eco Pro','Eco Pro','Eco Pro','Adaptive'][x];
 if(typeof x!=='string')return;
 if(x==='SPORT_EXPERT')return 'Sport +';
 if(x==='SPORT_INDIVIDUAL')return 'Sport Ind.';
 for(const [key,value] of [['SPORT','Sport'],['COMFORT','Comfort'],['ECO_PRO','Eco Pro'],['ADAPTIVE','Adaptive']])
  if(x===key||x.startsWith(key+'_'))return value;
}
function gear(x,selection){
 if(selection){
  if(['P','N','R'].includes(x))return x;
  if(Number.isInteger(x)&&x>=1&&x<=3)return ['','N','R','P'][x];
 }
 if(typeof x==='string'&&(selection?/^_[1-8]$/:/^G[1-8]$/).test(x))return 'D'+x.slice(1);
 const n=x-(selection?4:2);
 if(Number.isInteger(x)&&n>=1&&n<=8)return 'D'+n;
}
module.exports=function(){
 const data=new Map();
 let speedCount=0,speedAt=0,speedRaw=null;
 function speedInfo(t,error){
  if(!speedCount)return error?'Erisim hatasi':'Mesaj yok';
  const age=t-speedAt;
  const state=speedRaw===null?'Alan yok':speedRaw>25600?'Gecersiz':age>=4000?'Eski':'Guncel';
  return state+'   Ham '+(speedRaw===null?'--':speedRaw)+'   '+Math.floor(age/1000)+' s   N '+speedCount;
 }
 function read(k,t){
  const a=data.get(k);
  if(!a||t<a.time||t-a.time>=a.ttl)return null;
  return a.value;
 }
 function feed(k,msg,t){
  const v=msg||{};
  function put(name,x,ttl=60000){
   if(x==null)data.delete(name);else data.set(name,{value:x,time:t,ttl});
  }
  let x;
  switch(k){
   case 'statusCarSpeed2':
    x=v.speedVehicleCentreOfGravity;speedCount++;speedAt=t;speedRaw=raw(x,65536)?x:null;put('speed',raw(x,65535)&&x<=400*64?Math.round(x/64):null,4000);break;
   case 'statusEngineSpeed2':
    x=v.actualValueRPMEngineCrankshaft;put('rpm',raw(x,65535)&&x<=40000?Math.round(x/4):null,4000);break;
   case 'statusEngineTemperature':
    x=v.temperatureEngineOilDrive;put('oil',raw(x,255)?x-48:null);break;
   case 'ExteriorTemperature':
    x=v.temperatureExterior;put('air',raw(x,255)?(x/2-40).toFixed(1):null);break;
   case 'statusRangeTankStatus':
    x=v.fluidLevelFuelTank;put('fuel',raw(x,255)?x:null);
    put('range',raw(v.range,4095)?v.range:null);break;
   case 'statusBordcomputerAverage':{
    const unit=nested(v,'statusUnitOfMeasurementConsumptionBC');
    x=nested(v,'consumptionAverage1BC1');
    put('avg',[1,'VERBRAUCH_IN_L_S_100KM'].includes(unit)&&raw(x,1000)?(x/10).toFixed(1):null);break;
   }
   case 'statusFESVehicleDynamicSwitchHMI':put('mode',mode(v.actualValueModeDrivingExperience));break;
   case 'statusGearboxDrive':{
    const s=v.statusActualStageDrive;
    const stage=['P','R','N','D'].includes(s)?s:Number.isInteger(s)?[null,'P','R','N','D'][s]:null;
    put('gear',stage==='D'?(gear(v.statusActualGearDrive,false)||'D'):stage,5000);break;
   }
   case 'DataPowerTrain2':put('selection',gear(v.statusGearSelectionDrive,true),5000);break;
   case 'statusTyrePressure':
   case 'statusTyreTemperature':
    for(const w of wheels){
     const p=k==='statusTyrePressure',name='actualValue'+(p?'Pressure':'Temperature')+'Tyre'+w;
     if(name in v)put((p?'p':'t')+w,raw(v[name],65532)?v[name]:null);
    }
  }
 }
 function wheel(i,t){
  const w=wheels[i],p=read('p'+w,t),r=read('t'+w,t);
  if(p==null||p<5||p>6000)return [null,r];
  const psi=p>60&&p<600;
  const bar=p/(psi?145.038:p>=600?1000:10);
 
  return [bar>=0.5&&bar<=6?bar.toFixed(1):null,r];
 }
 function tyre(i,t,usePsi){
  const p=read('p'+wheels[i],t),pair=wheel(i,t),r=pair[1];
  const result={pressure:null,raw:r,estimate:null};
  if(pair[0]==null)return result;
  const psi=p>60&&p<600;
  const bar=p/(psi?145.038:p>=600?1000:10);
  result.pressure=usePsi?Math.round(bar*14.5038):pair[0];
  // Candidate: direct Fahrenheit for PSI messages. Never infer from a display-unit toggle.
  if(psi&&r!=null&&r<=248)result.estimate=Math.round((r-32)*5/9);
  return result;
 }
 return {feed,read,wheel,speedInfo,tyre};
};
