// 场景、灯光、云、地标提示卡、主循环
(function(){
var T=THREE,R=YC.rand;
var cv=document.getElementById('scene');
var renderer=new T.WebGLRenderer({canvas:cv,antialias:true});
renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.setSize(innerWidth,innerHeight);
renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;
var scene=new T.Scene();scene.background=new T.Color(0xf3e8cc);scene.fog=new T.Fog(0xf3e8cc,150,430);
var camera=new T.PerspectiveCamera(50,innerWidth/innerHeight,0.5,1500);
scene.add(new T.HemisphereLight(0xfff6e0,0xb8a27a,0.8));
var sun=new T.DirectionalLight(0xfff1d6,0.8);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);
var sc=sun.shadow.camera;sc.left=sc.bottom=-75;sc.right=sc.top=75;sc.near=1;sc.far=400;sun.shadow.bias=-0.0006;
scene.add(sun,sun.target);

YC.buildTerrain(scene);YC.buildLandmarks(scene);
var player=YC.createPlayer(scene);player.g.position.set(10,YC.groundAt(10,-5),-5);player.g.rotation.y=Math.PI;

var clouds=[],cg=new T.SphereGeometry(1,8,6);
for(var i=0;i<12;i++){var c=new T.Group();for(var j=0;j<4;j++){var b=YC.mesh(cg,0xfbf6ea);b.scale.set(6+R()*5,2.2+R(),4+R()*3);b.position.set(j*6-9+R()*2,R(),R()*3-1.5);c.add(b);}c.position.set((R()-0.5)*380,60+R()*25,(R()-0.5)*380);scene.add(c);clouds.push(c);}

var places=YC.places,seen={},cur=null,info=document.getElementById('info'),nm=document.getElementById('info-name'),txt=document.getElementById('info-text'),vis=document.getElementById('visits');
function count(){vis.textContent='已探访 '+Object.keys(seen).length+' / '+places.length;}count();
function nearest(p){var best=null,bd=1;places.forEach(function(q){if(q.river)return;var d=Math.hypot(p.x-q.x,p.z-q.z)/q.r;if(d<bd){bd=d;best=q;}});if(!best){var rv=places.filter(function(q){return q.river;})[0];if(rv&&Math.abs(p.z-YC.riverZ(p.x))<rv.r)best=rv;}return best;}

var clock=new T.Clock(),t=0;
function loop(){
  requestAnimationFrame(loop);var dt=Math.min(clock.getDelta(),0.05);t+=dt;
  player.update(dt,camera);var p=player.g.position;
  sun.position.set(p.x+70,p.y+130,p.z+50);sun.target.position.copy(p);
  YC.water.position.y=Math.sin(t*1.2)*0.05;
  YC.steam.forEach(function(s){var k=(t*0.3+s.o)%1;s.sp.position.set(s.x+Math.sin(t*0.8+s.o*6)*0.8,s.y+k*8,s.z);s.sp.material.opacity=0.6*(1-k);s.sp.scale.setScalar(1.5+k*4);});
  clouds.forEach(function(c){c.position.x+=dt*2.5;if(c.position.x>210)c.position.x=-210;});
  var q=nearest(p);
  if(q!==cur){cur=q;if(q){nm.innerHTML=q.name+'<span class=seal>'+q.tag+'</span>';txt.textContent=q.text;info.classList.remove('hidden');if(!seen[q.name]){seen[q.name]=1;count();}}else info.classList.add('hidden');}
  renderer.render(scene,camera);
}
addEventListener('resize',function(){camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);});
loop();document.getElementById('loading').classList.add('done');
})();
