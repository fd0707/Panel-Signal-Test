'use strict';
// Experimental G23 interpretation, single comparison 32827 -> 59 m.
// Guard bounds are a display policy, not a manufacturer specification.
function gpsMetres(raw){
  if(!Number.isInteger(raw))return null;
  const m=raw-32768;
  return m>=-500&&m<=9000?m:null;
}
function findHeight(o,depth){
  if(!o||typeof o!=='object'||depth>5||Array.isArray(o))return undefined;
  if(Object.prototype.hasOwnProperty.call(o,'statusHeightGPSCAN'))
    return {raw:o.statusHeightGPSCAN};
  for(const k of Object.keys(o).slice(0,80)){
    const h=findHeight(o[k],depth+1);
    if(h)return h;
  }
}
function altitude(){
  let reading=null;
  return {
    feed(packet,now){
      const data=findHeight(packet,0);
      if(!data)return;
      const m=gpsMetres(data.raw);
      reading=m===null?null:{value:data.raw,metres:m,time:now};
    },
    get(now){
      if(!reading||!(now>=reading.time&&now-reading.time<5000))reading=null;
      return reading;
    }
  };
}
module.exports=altitude;
