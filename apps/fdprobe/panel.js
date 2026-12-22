'use strict';
const record=require('./kit/record');
const clock=require('./kit/carclock');
record.setImage(703,318,212,require('./coupe'));
const white='#f3f9ff', ice='#acbed5',blue='#5ccaff',red='#ff5266',black='#02060c';
function fmt(x){return x==null?'--':String(x).replace(/(\d)\.(\d)/,'$1,$2')}
module.exports=function draw(c,live,state,now,end,psi){
 const get=k=>live.read(k,now),speed=get('speed'),rpm=get('rpm'),gps=state.altitude.get(now);
 const text=(v,x,y,h,col=white,font='label',spacing=0,align='center')=>c.text(fmt(v),x,y,h,col,{font,align,spacing,literal:true});
 const cap=(v,x,y,col=ice)=>text(v,x,y,21,col,'bold',2);
 const line=(x,y,X,Y,w,col)=>c.line(x,y,X,Y,w,col);
 c.clear(black);
 c.gradientRect(125,54,1350,381,[[0,'#101f38'],[0.15,'#091528'],[0.76,'#091528'],[1,'#030a15']]);
 for(const right of [false,true]){
  const x=n=>right?1600-n:n,accent=right?red:blue;
  const pts=list=>list.map(([a,b])=>[x(a),b]);
  const track=(v,d)=>[x(130+Math.abs(v-.5)*208+d),435-381*v];
  const path=(a,b,w,col,d=0)=>c.polyline([track(a,d),...(a<.5&&b>.5?[track(.5,d)]:[]),track(b,d)],w,col);
  c.fill(pts([[0,50],[234,50],[130,244],[234,440],[0,440]]),black);
  c.fill(pts([[265,55],[412,55],[202,433],[235,433],[134,245]]),'#030c1899');
  c.fill(pts([[493,55],[588,55],[374,434],[280,434]]),'#4a7abc12');
  line(x(236),54,x(800),54,1.4,accent);
  line(x(235),435,x(800),435,1.4,accent);
  path(0,1,14,right?'#51112a':'#073963');path(0,1,2,accent,8);path(0,1,1,'#8294ad',28);
  const n=right?8:11;
  for(let i=0;i<=n*3;i++){
   const v=i/(3*n),major=i%3===0;
   const a=track(v,-10),b=track(v,major?-28:-18);
   line(a[0],a[1],b[0],b[1],major?2.5:1.3,accent);
   if(major)text(right?i/3:i*10,x(130+Math.abs(v-.5)*208-38),a[1]+9,26,right?'#ffabb5':'#9ad8ff','bold',0,right?'left':'right');
  }
  if(right)for(let i=0;i<14;i++)path(.82+i*.013,.827+i*.013,2.5,red,18);
  const v=right?rpm:speed;
  if(v!=null){
   const f=Math.min(1,v/(right?8000:330));
   if(f>0){path(0,f,18,accent+'42');path(0,f,6,accent)}
   const a=track(f,-14),b=track(f,39);
   for(const [w,col] of [[19,accent+'39'],[10,accent],[4,white]])line(a[0],a[1],b[0],b[1],w,col);
  }
  text(right?'1/min x 1000':'km/h',x(279),34,20,ice);
  const dx=x(350);
  text(right?(get('gear')||get('selection')):speed,dx,240,105,white,'bold');
  text(right?String(get('mode')||'--').toUpperCase():'km/h',dx,282,27,right?red:ice,'bold',1);
  line(x(245),335,x(289),412,3,accent);
  cap(right?'YAG':'YAKIT',x(360),369);
  text(right?fmt(get('oil'))+' C':fmt(get('fuel'))+' L',x(360),407,31,white,'bold');
 }
 cap(end?state.page:'PANEL SPORT',800,29,white);
 for(let i=0;i<3;i++)c.fillRect(738+i*44,40,36,4,state.page===['SURUS','LASTIKLER','YOL BILGISI'][i]?white:'#465976');
 const pair=(name,value,x,y)=>{cap(name,x,y);text(value,x,y+44,36,white,'bold')};
 if(state.page==='SURUS'){
  for(let i=0;i<9;i++){
   const y=325+i*i*1.65;line(490,y,1110,y,1,'#29466b72');
   line(800+(i-4)*23,325,800+(i-4)*92,432,1,'#29466b72');
  }
  c.image(703,641,111,318,212);
  text(end?fmt(rpm)+' rpm':'Baslat 60 s',800,393,32,white,'bold');
 }else if(state.page==='LASTIKLER'){
  c.image(703,641,129,318,212);
  for(let i=0;i<4;i++){
   const x=i%2?1045:555,y=i<2?126:300,w=live.tyre(i,now,psi);
   cap(['ON SOL','ON SAG','ARKA SOL','ARKA SAG'][i],x,y);
   text(fmt(w.pressure)+(psi?' psi':' bar'),x,y+42,35,white,'bold');
   text(w.estimate==null?'Ham '+fmt(w.raw):'~'+w.estimate+' C',x,y+78,26,'#ffc689');
  }
  text('Deneysel  /  Ham '+[0,1,2,3].map(i=>fmt(live.wheel(i,now)[1])).join('  '),800,419,21,ice);
 }else{
  pair('MENZIL',fmt(get('range'))+' km',645,148);
  pair('ORTALAMA',fmt(get('avg'))+' L/100 km',960,148);
  line(548,242,1052,242,1,'#476489');
  pair('RAKIM',fmt(gps&&gps.metres)+' m',645,302);
  pair('DEVIR',fmt(rpm)+' rpm',960,302);
 }
 const date=new Date(now+60000*(clock.offset()==null?180:clock.offset()));
 const pad=n=>('0'+n).slice(-2);
 text(pad(date.getUTCHours())+':'+pad(date.getUTCMinutes()),111,490,32,white,'bold');
 text(fmt(get('range'))+' km',362,490,30);
 text('Ort.  '+fmt(get('avg'))+' L/100 km',685,490,27,ice);
 text('Rakim  '+fmt(gps&&gps.metres)+' m',1030,490,27,ice);
 text(fmt(get('air'))+' C',1290,490,30);
 text(end?'TEST  '+Math.ceil((end-now)/1000)+' s':'0.3.0',1485,490,23,blue);
};
