'use strict';
const mgu=require('./kit/mgu');
const reader=require('./reader');
const telemetry=require('./telemetry');
const draw=require('./panel');
const providers=Object.keys(require('./fields'));
mgu.run({
 async start(ctx){
  const ui=ctx.ui;
  let psi=true;
  let live=telemetry(),state=reader(),generation=0,refs=[],timer=null,end=0,blocked=false;
  function stop(){
    generation++;clearTimeout(timer);timer=null;end=0;
    refs.splice(0).forEach(s=>s.shutdown());
    live=telemetry();state=reader();
  }
  function begin(){
    stop();
    if(blocked||!ui.isVisible('MAIN'))return;
    const token=generation;
    end=Date.now()+60000;timer=setTimeout(stop,60000);
    providers.forEach((name,i)=>{
      const fields=require('./fields')[name],handlers={};
      Object.keys(fields).filter(k=>k[0]!=='_').forEach(k=>{
        handlers[k]=v=>{
          if(token!==generation||Date.now()>=end)return;
          const now=Date.now();
          if(k==='IndicatorSteeringColumn')state.button(v,now);
          else if(name==='de.bmw.infotainment.GPSData')state.position(2,v,now);
          else live.feed(k,v,now);
        };
      });
      Promise.resolve().then(()=>token===generation?ctx.signals.watch(name,fields._instances||'1',handlers,undefined,fields.statusCarSpeed2?{pollMs:2000}:undefined):null).then(sub=>{
        if(!sub)return; if(token!==generation)return sub.shutdown();
        refs.push(sub);
        if(sub.error)fail();
      }).catch(fail);
      function fail(){if(token!==generation)return;if(fields.statusCarSpeed2)state.speedError=true;if(!i)state.status='Erisim yok'}
    });
  }
  ui.onClick('BTN_START',begin);ui.onClick('BTN_STOP',stop);
  ui.onVisible((name,on)=>{if(name==='MAIN'&&!on)stop()});
  if(ctx.onPanic)ctx.onPanic(on=>{blocked=on;if(on)stop()});
  ui.onClick('BTN_NEXT',()=>{if(end)state.next()});
  ui.onClick('BTN_UNIT',()=>{psi=!psi;if(end)state.page='LASTIKLER'});
  ctx.loop('MAIN',2,()=>{
    const now=Date.now();
    if(end&&now>=end)stop();
    const cv=ctx.canvas(1600,520);
    draw(cv,live,state,now,end,psi);
    return ui.image('MAIN_GFX',cv);
  });
 }
});
