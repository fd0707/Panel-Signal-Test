const assert=require('assert');
const base='../apps/fdmap/';
const {ClusterEngine,STRIP_Y}=require(base+'engine');
const settings=require(base+'app.json').settings;
const value=k=>settings.find(s=>s.key===k).default;
for(const [k,v] of Object.entries({map:'on',show:'off',checkControl:'on',bottomStrip:'car',demo:'off',clusterTheme:'panel-panorama'})) assert.equal(value(k),v);
for(const entry of require(base+'themes_index').themes){
 const theme=require(base+entry.module);
 let msg=null;
 const mock=Object.assign(Object.create(ClusterEngine.prototype),{
  cr:{ready:true,hostLayers:true,targets:'map:1088x480,panel:1920x720,hud:800x480',host:(key,o)=>{msg=o},unhost:()=>{msg=null},uniform:()=>{}},
  pieces:theme.pieces.map(piece=>({piece,ref:1})),log:{info(){}},stripY:()=>STRIP_Y,mapOn:()=>true,mapHost:'',messages:0
 });
 mock._mapSync();
 console.log(entry.id,msg);
 assert.equal(msg.h,646);
 assert.equal(msg.y,0);
 const full=entry.id==='panel-full';
 assert.equal(msg.w,full?1464:1920);
 assert.equal(msg.src_h,full?480:366);
 assert.equal(msg.src_y,full?0:57);
 mock.cr.ready=false;mock._mapSync();assert.equal(msg,null);
 mock.cr.ready=true;mock.cr.hostLayers=false;mock._mapSync();assert.equal(msg,null);
}
