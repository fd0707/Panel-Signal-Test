'use strict';
const mgu=require('./kit/mgu');
const reader=require('./reader');
const providers=['de.bmw.body.Light','de.bmw.infotainment.navigation.positioning.Positioning','de.bmw.infotainment.navigation.PositioningCAN','de.bmw.infotainment.GPSData'];
mgu.run({
 async start(ctx){
  const ui=ctx.ui;
  let state=reader(),generation=0,refs=[],timer=null,end=0,blocked=false;
  function stop(){
    generation++;clearTimeout(timer);timer=null;end=0;
    refs.splice(0).forEach(s=>s.shutdown());
    state=reader();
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
          if(i)state.position(i-1,v,Date.now());else state.button(v,Date.now());
        };
      });
      ctx.signals.watch(name,fields._instances||'1',handlers).then(sub=>{
        if(token!==generation)return sub.shutdown();
        refs.push(sub);
        if(sub.error)fail();
      }).catch(fail);
      function fail(){if(token!==generation)return;if(i)state.sources[i-1].failed=true;else state.status='Erisim yok'}
    });
  }
  ui.onClick('BTN_START',begin);ui.onClick('BTN_STOP',stop);
  ui.onVisible((name,on)=>{if(name==='MAIN'&&!on)stop()});
  if(ctx.onPanic)ctx.onPanic(on=>{blocked=on;if(on)stop()});
  ctx.loop('MAIN',2,()=>{
    const cv=ctx.canvas(1600,520).clear('#080f1d'),now=Date.now();
    const text=(s,x,y,size,color)=>cv.text(String(s),x,y,size,color||'#eef5ff',{literal:true,align:'left'});
    text('PANEL    /    SINYAL TESTI     0.1.1',60,67,32,'#95cffa');
    const gps=state.altitude.get(now);
    text('RAKIM  '+(gps?gps.metres:'--')+' m',815,69,42,'#65d8cf');
    text(end?Math.max(0,Math.ceil((end-now)/1000))+' s':'DURDU',1300,67,30);
    text('BC    '+state.status,60,153,35);text('Gecis    '+state.count,630,153,35);
    text(state.page,1100,153,35,'#65d8cf');
    state.sources.forEach((row,i)=>{
      const y=239+67*i;
      text(['Navigasyon','Konum alicisi','GPSData'][i],60,y,30,'#95cffa');
      if(i===2){
        text('statusHeightGPSCAN',445,y,28);
        text(gps?'Ham  '+gps.value:row.failed?'Erisim yok':row.received?'Guncel veri yok':'---',1170,y,27,'#ffcf96');
        return;
      }
      const fresh=row.sample&&now-row.time<5000;
      text(fresh?row.sample.key.slice(0,34):row.received?(now-row.received<5000?'Mesaj var / yukseklik yok':'Veri eski'):row.failed?'Erisim yok':'---',445,y,28);
      if(fresh)text(String(row.sample.value).slice(0,14),1240,y,27,'#ffcf96');
    });
    text(end?'Deneysel rakim  /  GPSData - 32768     |     BC tusuna kisa basin.':'Sadece park halinde Test 60 s secin. Kadrana yazmaz.',60,463,26,'#a6b6cd');
    return ui.image('MAIN_GFX',cv);
  });
 }
});
