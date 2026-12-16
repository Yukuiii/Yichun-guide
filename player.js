// 戴斗笠的小人 + 第三人称控制
(function(){
var T=THREE,M=YC.mesh;
YC.createPlayer=function(scene){
  var g=new T.Group();
  var body=M(new T.CylinderGeometry(0.55,0.75,1.5,8),0x3f5f8a);body.position.y=1.6;g.add(body);
  var head=M(new T.SphereGeometry(0.48,12,10),0xf0c9a0);head.position.y=2.7;g.add(head);
  var hat=M(new T.ConeGeometry(1.1,0.55,14),0xd8b46a);hat.position.y=3.2;g.add(hat);
  var scarf=M(new T.TorusGeometry(0.42,0.13,6,14),0xb23a2a);scarf.rotation.x=Math.PI/2;scarf.position.y=2.3;g.add(scarf);
  var eyeG=new T.SphereGeometry(0.07,6,5),eyeM=new T.MeshBasicMaterial({color:0x2a1d12});
  [-0.17,0.17].forEach(function(x){var e=new T.Mesh(eyeG,eyeM);e.position.set(x,2.75,0.45);g.add(e);});
  function limb(x,y,w,h,c){var p=new T.Group();p.position.set(x,y,0);var m=M(new T.BoxGeometry(w,h,w),c);m.position.y=-h/2;p.add(m);g.add(p);return p;}
  var L=limb(-0.27,0.9,0.32,0.9,0x2e2a26),Rl=limb(0.27,0.9,0.32,0.9,0x2e2a26),A=limb(-0.74,2.2,0.24,0.85,0x3f5f8a),B=limb(0.74,2.2,0.24,0.85,0x3f5f8a);
  scene.add(g);

  var keys={},cam={yaw:0,pitch:0.42,dist:20},drag=null,st={g:g,vy:0,face:Math.PI,ground:true,phase:0,amp:0,first:true};
  addEventListener('keydown',function(e){keys[e.code]=true;if(/^(Space|Arrow)/.test(e.code))e.preventDefault();});
  addEventListener('keyup',function(e){keys[e.code]=false;});
  addEventListener('blur',function(){keys={};});
  var cv=document.getElementById('scene');
  cv.addEventListener('pointerdown',function(e){drag={x:e.clientX,y:e.clientY};cv.classList.add('drag');cv.setPointerCapture(e.pointerId);});
  cv.addEventListener('pointermove',function(e){if(!drag)return;cam.yaw-=(e.clientX-drag.x)*0.006;cam.pitch=Math.min(1.25,Math.max(0.08,cam.pitch+(e.clientY-drag.y)*0.004));drag={x:e.clientX,y:e.clientY};});
  cv.addEventListener('pointerup',function(){drag=null;cv.classList.remove('drag');});
  cv.addEventListener('wheel',function(e){e.preventDefault();cam.dist=Math.min(70,Math.max(7,cam.dist*(1+e.deltaY*0.001)));},{passive:false});

  st.update=function(dt,camera){
    var k=function(a,b){return keys[a]||keys[b]?1:0;};
    var f=k('KeyW','ArrowUp')-k('KeyS','ArrowDown'),s=k('KeyD','ArrowRight')-k('KeyA','ArrowLeft');
    var fx=-Math.sin(cam.yaw),fz=-Math.cos(cam.yaw),mx=fx*f-fz*s,mz=fz*f+fx*s,len=Math.hypot(mx,mz),p=g.position;
    var gnd=YC.groundAt(p.x,p.z),wet=gnd<-0.7,sp=(keys.ShiftLeft||keys.ShiftRight?17:8)*(wet?0.55:1);
    if(len>0){
      mx/=len;mz/=len;
      p.x=Math.max(-186,Math.min(186,p.x+mx*sp*dt));p.z=Math.max(-186,Math.min(186,p.z+mz*sp*dt));
      var d=Math.atan2(mx,mz)-st.face;d=Math.atan2(Math.sin(d),Math.cos(d));st.face+=d*Math.min(1,dt*12);g.rotation.y=st.face;
      st.phase+=dt*sp*1.15;
    }
    st.amp+=((len>0?0.75:0)-st.amp)*Math.min(1,dt*10);
    var sw=Math.sin(st.phase)*st.amp;L.rotation.x=sw;Rl.rotation.x=-sw;A.rotation.x=-sw*0.8;B.rotation.x=sw*0.8;
    gnd=YC.groundAt(p.x,p.z);
    if(st.ground&&keys.Space){st.vy=10;st.ground=false;}
    if(st.ground){if(p.y-gnd>1.2)st.ground=false;else p.y=gnd;}
    if(!st.ground){st.vy-=28*dt;p.y+=st.vy*dt;if(p.y<=gnd){p.y=gnd;st.vy=0;st.ground=true;}}
    var cp=Math.cos(cam.pitch),tx=p.x+Math.sin(cam.yaw)*cp*cam.dist,tz=p.z+Math.cos(cam.yaw)*cp*cam.dist,ty=p.y+2+Math.sin(cam.pitch)*cam.dist;
    ty=Math.max(ty,YC.terrainAt(tx,tz)+2.5);
    var c=camera.position,q=st.first?1:Math.min(1,dt*7);st.first=false;
    c.x+=(tx-c.x)*q;c.y+=(ty-c.y)*q;c.z+=(tz-c.z)*q;camera.lookAt(p.x,p.y+2.2,p.z);
  };
  return st;
};
})();
