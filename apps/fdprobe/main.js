'use strict';
const mgu=require('./kit/mgu');
const reader=require('./reader');
const telemetry=require('./telemetry');
const providers=Object.keys(require('./fields'));
mgu.run({
 async start(ctx){
  const ui=ctx.ui;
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
      Promise.resolve().then(()=>token===generation?ctx.signals.watch(name,fields._instances||'1',handlers):null).then(sub=>{
        if(!sub)return; if(token!==generation)return sub.shutdown();
        refs.push(sub);
        if(sub.error)fail();
      }).catch(fail);
      function fail(){if(token!==generation)return;if(!i)state.status='Erisim yok'}
    });
  }
  ui.onClick('BTN_START',begin);ui.onClick('BTN_STOP',stop);
  ui.onVisible((name,on)=>{if(name==='MAIN'&&!on)stop()});
  if(ctx.onPanic)ctx.onPanic(on=>{blocked=on;if(on)stop()});
  ctx.loop('MAIN',2,()=>{
    const cv=ctx.canvas(1600,520).clear('#080f1d'),now=Date.now();
    const text=(s,x,y,size,color)=>cv.text(String(s),x,y,size,color||'#eef5ff',{literal:true,align:'left'});
    const blue='#86ccff',mint='#71ead5',gray='#b3c6da';
    const gps=state.altitude.get(now),get=k=>live.read(k,now);
    const label=x=>x==null?'--':String(x).replace('.',',');
    text('PANEL   /   0.2.0',44,55,31,blue);
    text('BC  '+state.count+'   '+state.page,440,55,31);
    text('RAKIM   '+label(gps&&gps.metres)+' m',980,55,34,mint);
    text(end?Math.ceil(Math.max(0,end-now)/1000)+' s':'DURDU',1390,55,30,end?mint:gray);
    cv.fillRect(42,79,1516,2,'#29455f');
    function col(x,dx,heading,rows){
      text(heading,x,126,26,blue);
      rows.forEach(([name,v,u],i)=>{
        const y=186+57*i;
        text(name,x,y,29,gray); text(label(v)+(u||''),x+dx,y,32);
      });
    }
    col(44,165,'SURUS',[
     ['Hiz',get('speed'),' km/h'],['Devir',get('rpm'),' rpm'],['Vites',get('gear')||get('selection')],
     ['Mod',get('mode')],['Dis hava',get('air'),' C']]);
    col(500,174,'MOTOR   /   YAKIT',[
     ['Yag',get('oil'),' C'],['Depo',get('fuel'),' L'],['Menzil',get('range'),' km'],
     ['Ortalama',get('avg'),' L/100 km'],['GPS ham',gps&&gps.value]]);
    text('LASTIKLER',1030,126,26,blue);text('BAR',1260,126,26,blue);text('C',1430,126,26,blue);
    ['On sol','On sag','Arka sol','Arka sag'].forEach((name,i)=>{
      const [bar,temp]=live.wheel(i,now),y=186+57*i;
      text(name,1030,y,29,gray);text(label(bar),1260,y,32);text(label(temp),1430,y,32);
    });
    text('BC   '+state.status,1030,414,28,mint);
    cv.fillRect(42,442,1516,2,'#29455f');
    text(end?'Park testi   /   Son alinan veriler   /   Rakim ve lastikler deneysel':'Yalnizca park halinde Test 60 s secin. Kadrana yazmaz.',44,490,26,gray);
    return ui.image('MAIN_GFX',cv);
  });
 }
});
