'use strict';
// Isolate possible vertical measurements. Do not retain position packets.
function height(o,depth){
  if(!o || typeof o!=='object'||depth>4||Array.isArray(o))return null;
  const keys=Object.keys(o).slice(0,80);
  for(const key of keys){
    if(!/^[A-Za-z0-9_]{1,50}$/.test(key)||!/altitude|height|elevation|aboveSea|^alt$|^hmsl/i.test(key)||/accuracy|error|uncert|variance|satellite|angle|valid|quality|precision/i.test(key))continue;
    if(Number.isFinite(o[key]))return {key:key,value:o[key]};
  }
  for(const k of keys){const h=height(o[k],depth+1);if(h)return h}
  return null;
}
function reader(){
  let down=null,previous=null,last=-Infinity;
  const pages=['SURUS','LASTIKLER','YOL BILGISI'];
  const state={altitude:require("./altitude")(),count:0,page:pages[0],status:'Bekleniyor',sources:[{},{},{}]};
  state.next=function(){state.count++;state.page=pages[(pages.indexOf(state.page)+1)%pages.length]};
  state.button=function(v,now){
    const n=v&&v.operationColumnStalks;
    if(!Number.isInteger(n)||n<0||n>=255){down=previous=null;state.status='Gecersiz';return}
    const on=!!(n&64);
    if(previous===on)return;
    if(on){down=previous===false?now:null;state.status='Basili'}
    else{
      const duration=down===null?null:now-down;
      if(duration!==null&&duration>=35&&duration<600&&now-last>=220){
        state.next();last=now;state.status='Kisa basildi';
      }else state.status=duration===null?'Hazir':'Atlandi';
      down=null;
    }
    previous=on;
  };
  state.position=function(i,v,now){
    const row=state.sources[i];row.received=now;
    if(i===2){state.altitude.feed(v,now);return}
    const h=height(v,0);
    if(h){row.sample=h;row.time=now}
  };
  return state;
}
module.exports=reader;
