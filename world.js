// 地形、秀江、通用工具（墨线描边、卡通材质、树、标签）
var YC=window.YC={INK:0x3b2a1a,SIZE:400,pads:[],steam:[]};
(function(){
var T=THREE;
YC.rand=(function(s){return function(){s=s+0x6D2B79F5|0;var t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};})(20261217);
var grad=new T.DataTexture(new Uint8Array([90,90,90,255,170,170,170,255,255,255,255,255]),3,1,T.RGBAFormat);
grad.minFilter=grad.magFilter=T.NearestFilter;grad.needsUpdate=true;
var cache={};
YC.toon=function(c,o){if(!o){if(!cache[c])cache[c]=new T.MeshToonMaterial({color:c,gradientMap:grad});return cache[c];}o.color=c;o.gradientMap=grad;return new T.MeshToonMaterial(o);};
var inkMat=new T.MeshBasicMaterial({color:YC.INK,side:T.BackSide});
YC.mesh=function(geo,c,o){var m=new T.Mesh(geo,YC.toon(c,o));m.castShadow=m.receiveShadow=true;var l=new T.Mesh(geo,inkMat);l.scale.setScalar(1.07);m.add(l);return m;};

function hill(x,z,cx,cz,r,h){var dx=x-cx,dz=z-cz;return h*Math.exp(-(dx*dx+dz*dz)/(r*r));}
YC.riverZ=function(x){return 10+8*Math.sin(x*0.025)+5*Math.sin(x*0.061+1);};
YC.terrainAt=function(x,z){
  var h=1.5+1.4*Math.sin(x*0.05)*Math.cos(z*0.045)+0.7*Math.sin(x*0.13+z*0.09);
  h+=hill(x,z,-150,150,42,48)+hill(x,z,-110,170,26,30)+hill(x,z,-175,105,28,26)+hill(x,z,-130,125,22,22);
  h+=hill(x,z,-12,-50,11,8)+hill(x,z,48,-72,16,11)+hill(x,z,150,-160,50,24)+hill(x,z,130,150,38,14)+hill(x,z,-165,-150,48,20)+hill(x,z,-80,-170,30,12);
  var d=Math.abs(z-YC.riverZ(x))/18;
  if(d<1){d=d*d*(3-2*d);h=h*d-1.8*(1-d);}
  var e=Math.max(Math.abs(x),Math.abs(z));
  if(e>186){var f=Math.min(1,(e-186)/12);h=h*(1-f)-3*f;}
  return h;
};
YC.groundAt=function(x,z){var h=YC.terrainAt(x,z);for(var i=0;i<YC.pads.length;i++){var p=YC.pads[i],dx=(x-p.x)/p.hx,dz=(z-p.z)/p.hz;if(p.round?dx*dx+dz*dz<1:Math.abs(dx)<1&&Math.abs(dz)<1)h=Math.max(h,p.y);}return h;};

var trunkG=new T.CylinderGeometry(0.25,0.35,1.6,5),ballG=new T.IcosahedronGeometry(1.4,0),pineG=new T.ConeGeometry(1.3,3,6);
YC.tree=function(x,z,s,y){var g=new T.Group(),R=YC.rand,pine=R()<0.35;var t=YC.mesh(trunkG,0x7a5532);t.position.y=0.8;g.add(t);var c=YC.mesh(pine?pineG:ballG,pine?0x4f7d4a:(R()<0.5?0x6e9a52:0x86a95c));c.position.y=pine?2.8:2.4;g.add(c);g.position.set(x,y===undefined?YC.terrainAt(x,z):y,z);g.scale.setScalar(s||1);g.rotation.y=R()*6.28;return g;};

YC.label=function(text){var c=document.createElement('canvas');c.width=512;c.height=160;var x=c.getContext('2d');x.font='bold 76px STKaiti,KaiTi,serif';var w=Math.min(500,x.measureText(text).width+64);x.fillStyle='rgba(247,238,214,0.95)';x.strokeStyle='#3b2a1a';x.lineWidth=6;x.fillRect(256-w/2,24,w,112);x.strokeRect(256-w/2,24,w,112);x.fillStyle='#3b2a1a';x.textAlign='center';x.textBaseline='middle';x.fillText(text,256,82);var s=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(c),fog:false}));s.scale.set(15,4.7,1);return s;};

YC.buildTerrain=function(scene){
  var N=200,geo=new T.PlaneGeometry(YC.SIZE,YC.SIZE,N,N);geo.rotateX(-Math.PI/2);
  var p=geo.attributes.position,col=[],c=new T.Color();
  for(var i=0;i<p.count;i++){
    var x=p.getX(i),z=p.getZ(i),h=YC.terrainAt(x,z);p.setY(i,h);
    c.set(h<-0.2?0xd8c58f:h<1.2?0xddd29a:h<4?0xb9c67f:h<12?0x93ad68:h<26?0x6f9258:0x9c9573);
    var n=0.93+0.07*Math.sin(x*1.7+z*2.3);col.push(c.r*n,c.g*n,c.b*n);
  }
  geo.setAttribute('color',new T.Float32BufferAttribute(col,3));geo.computeVertexNormals();
  var land=new T.Mesh(geo,YC.toon(0xffffff,{vertexColors:true,flatShading:true}));land.receiveShadow=true;scene.add(land);
  var base=new T.Mesh(new T.BoxGeometry(YC.SIZE+4,8,YC.SIZE+4),YC.toon(0xe6d5a8));base.position.y=-7;scene.add(base);
  base.add(new T.LineSegments(new T.EdgesGeometry(base.geometry),new T.LineBasicMaterial({color:YC.INK})));
  var S=160,wp=[],idx=[];
  for(var j=0;j<=S;j++){var wx=-189+378*j/S,wz=YC.riverZ(wx);wp.push(wx,-0.4,wz-12,wx,-0.4,wz+12);if(j<S){var a=j*2;idx.push(a,a+1,a+2,a+1,a+3,a+2);}}
  var wg=new T.BufferGeometry();wg.setAttribute('position',new T.Float32BufferAttribute(wp,3));wg.setIndex(idx);wg.computeVertexNormals();
  YC.water=new T.Mesh(wg,YC.toon(0x86b5b3,{transparent:true,opacity:0.9}));YC.water.receiveShadow=true;scene.add(YC.water);
  var ink=new T.LineBasicMaterial({color:YC.INK}),foam=new T.LineBasicMaterial({color:0xf7eed6});
  [-8.3,8.3].forEach(function(o){var a=[];for(var j=0;j<=S;j++){var x=-186+372*j/S,z=YC.riverZ(x)+o;a.push(new T.Vector3(x,Math.max(-0.32,YC.terrainAt(x,z)+0.05),z));}scene.add(new T.Line(new T.BufferGeometry().setFromPoints(a),ink));});
  for(var k=0;k<70;k++){var x0=-180+YC.rand()*360,z0=YC.riverZ(x0)+(YC.rand()-0.5)*10,pts=[];for(var q=0;q<6;q++)pts.push(new T.Vector3(x0+q*0.8,-0.3,z0+Math.sin(q*1.3)*0.35));scene.add(new T.Line(new T.BufferGeometry().setFromPoints(pts),foam));}
};
})();
