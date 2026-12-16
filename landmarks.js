// 袁州地标、城区房屋、树林（位置为示意，非真实比例）
(function(){
var T=THREE,M=YC.mesh,R=YC.rand,rz=YC.riverZ;
var box=new T.BoxGeometry(1,1,1),hip=new T.ConeGeometry(0.82,1,4),cyl6=new T.CylinderGeometry(0.5,0.5,1,6),cone6=new T.ConeGeometry(0.5,1,6),cyl16=new T.CylinderGeometry(0.5,0.5,1,20),ball=new T.SphereGeometry(0.5,8,6),rock=new T.DodecahedronGeometry(1,0);
hip.rotateY(Math.PI/4);
var TILE=0x4f5257,WALL=0xf4ecda,RED=0xb23a2a,STONE=0xcfc3a5,GOLD=0xc9a23a;
function put(o,x,z,dy){o.position.set(x,YC.terrainAt(x,z)+(dy||0),z);return o;}
function blk(g,geo,c,sx,sy,sz,x,y,z){var m=M(geo,c);m.scale.set(sx,sy,sz);m.position.set(x||0,y||0,z||0);g.add(m);return m;}
function house(w,d,h,wall,rc){var g=new T.Group(),rh=Math.min(w,d)*0.55;blk(g,box,wall||WALL,w,h,d,0,h/2);blk(g,hip,rc||TILE,w,rh,d,0,h+rh/2);return g;}
function pavilion(s,c){var g=new T.Group();blk(g,cyl6,STONE,5,0.8,5,0,0.4);blk(g,cyl6,c||RED,3.2,2.4,3.2,0,2);blk(g,cone6,TILE,6.6,2.2,6.6,0,4.3);blk(g,ball,GOLD,0.6,0.6,0.6,0,5.6);g.scale.setScalar(s||1);return g;}
function qiaolou(){var g=new T.Group();blk(g,box,0x9c8b73,15,5,9,0,2);blk(g,box,0x3b2a1a,3,3.4,9.3,0,1.2);blk(g,box,RED,10,3.4,6,0,6.2);blk(g,hip,TILE,13.5,2.6,8.8,0,9.2);blk(g,box,RED,6.5,2.2,4,0,10.9);blk(g,hip,TILE,9.5,2.4,6.4,0,13.1);blk(g,ball,GOLD,0.8,0.8,0.8,0,14.5);return g;}
function puff(){var c=document.createElement('canvas');c.width=c.height=64;var x=c.getContext('2d'),g=x.createRadialGradient(32,32,2,32,32,30);g.addColorStop(0,'rgba(255,255,255,0.9)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,64,64);return new T.CanvasTexture(c);}

YC.places=[
 {name:'袁州谯楼',tag:'古建',x:14,z:-28,r:14,ly:19,ex:12,text:'始建于宋代的古城楼，旧时州府在这里击鼓报时、瞭望全城。如今是全国重点文物保护单位，也是宜春老城的地标。'},
 {name:'宜春台',tag:'古台',x:-12,z:-50,r:13,ly:13,text:'老城中心的一座小山台，自古就是登高望远的名胜。站在台上，能看到整座城和穿城而过的秀江。'},
 {name:'化成岩',tag:'名胜',x:-36,z:-34,r:11,ly:9,ex:12,text:'宜春台附近的一处古岩，怪石嶙峋、古木掩映，岩旁有庙宇，是老城里的人文胜迹。'},
 {name:'袁山公园',tag:'公园',x:48,z:-72,r:14,ly:11,ex:16,text:'袁州因袁山得名，相传东汉隐士袁京曾在此隐居。如今这里是城里的公园，适合爬山和晨练。'},
 {name:'状元洲',tag:'江心洲',x:36,z:rz(36),r:12,ly:8,text:'秀江中的一座江心洲，名字寄托着宜春人崇文重教的传统。可以蹚水过去看看。'},
 {name:'秀江',tag:'母亲河',x:-60,z:rz(-60),r:10,ly:6,river:true,text:'袁河流经宜春城区的这一段叫秀江，自西向东穿城而过。两岸是宜春人散步、看夜景的地方。'},
 {name:'温汤镇',tag:'温泉',x:-104,z:104,r:18,ly:10,ex:22,text:'明月山脚下的温泉古镇，泉水富含硒，一年四季热气腾腾。泡温泉、吃温泉煮的鸡蛋是这里的老习惯。'},
 {name:'明月山',tag:'名山',x:-150,z:150,r:26,ly:14,ex:6,text:'国家5A级旅游景区，以「月亮文化」闻名，山里有云谷飞瀑、竹海和高山草甸。'}
];

YC.buildLandmarks=function(scene){
 var P={},ex=[[10,-5,6]],i,j;
 YC.places.forEach(function(p){P[p.name]=p;if(!p.river)ex.push([p.x,p.z,p.ex||8]);var s=YC.label(p.name);s.position.set(p.x,Math.max(YC.terrainAt(p.x,p.z),0)+p.ly,p.z);scene.add(s);});
 function near(x,z,pad){for(var k=0;k<ex.length;k++){if(Math.hypot(x-ex[k][0],z-ex[k][1])<ex[k][2]+pad)return true;}return false;}

 scene.add(put(qiaolou(),P['袁州谯楼'].x,P['袁州谯楼'].z,-0.5));
 var yt=P['宜春台'];scene.add(put(pavilion(1.3),yt.x,yt.z,-0.3));
 var hc=P['化成岩'];
 for(i=0;i<10;i++){var a=i*0.63,d=2+R()*5,s=1.2+R()*2.4,rk=M(rock,i%3?0xa39a88:0x8f8778);rk.scale.set(s,s*(0.7+R()*0.8),s);rk.rotation.set(R()*3,R()*3,R()*3);scene.add(put(rk,hc.x+Math.cos(a)*d,hc.z+Math.sin(a)*d,s*0.3));}
 var tp=house(6.5,4.5,2.8,0xe2bb63,TILE);tp.rotation.y=0.3;scene.add(put(tp,hc.x+8,hc.z-4,-0.2));
 var ys=P['袁山公园'];scene.add(put(pavilion(1.1,0x5d8a4a),ys.x,ys.z,-0.3));
 for(i=0;i<14;i++){var ta=R()*6.28,td=6+R()*10;scene.add(YC.tree(ys.x+Math.cos(ta)*td,ys.z+Math.sin(ta)*td,0.9+R()*0.5));}

 var zy=P['状元洲'],isl=M(cyl16,0xddd29a);isl.scale.set(24,1.4,8);isl.position.set(zy.x,-0.5,zy.z);scene.add(isl);
 YC.pads.push({x:zy.x,z:zy.z,hx:12,hz:4,y:0.2,round:true});
 var ip=pavilion(0.7);ip.position.set(zy.x+4,0.2,zy.z);scene.add(ip);
 for(i=0;i<5;i++)scene.add(YC.tree(zy.x-8+i*2.2,zy.z+(R()-0.5)*3,0.6+R()*0.3,0.2));

 [-2,72].forEach(function(bx){var bz=rz(bx),g=new T.Group();blk(g,box,STONE,5,0.7,32,0,1);blk(g,box,RED,0.3,0.8,32,-2.4,1.75);blk(g,box,RED,0.3,0.8,32,2.4,1.75);for(var k=-1;k<=1;k++)blk(g,box,STONE,3.6,3,1.6,0,-0.9,k*7);g.position.set(bx,0,bz);scene.add(g);YC.pads.push({x:bx,z:bz,hx:2.3,hz:16,y:1.35});});

 var wt=P['温汤镇'],smat=new T.SpriteMaterial({map:puff(),transparent:true,depthWrite:false,opacity:0.5});
 for(i=0;i<5;i++){var px=wt.x+(i%3)*7-7,pz=wt.z+Math.floor(i/3)*8-4,pool=M(cyl16,0xbfe6e0);pool.scale.set(5,0.5,5);scene.add(put(pool,px,pz,0.1));for(j=0;j<4;j++){var sp=new T.Sprite(smat.clone());scene.add(sp);YC.steam.push({sp:sp,x:px,y:YC.terrainAt(px,pz)+0.6,z:pz,o:R()});}}
 for(i=0;i<9;i++){var ha=i/9*6.28+R()*0.3,hd=14+R()*6,wh=house(3+R()*2,3+R()*2,2+R()*1.5);wh.rotation.y=R()*0.5;scene.add(put(wh,wt.x+Math.cos(ha)*hd,wt.z+Math.sin(ha)*hd,-0.3));}

 var my=P['明月山'];scene.add(put(pavilion(1.6),my.x,my.z,-0.5));
 var mc=document.createElement('canvas');mc.width=mc.height=256;var mx=mc.getContext('2d');mx.fillStyle='#f6e3a1';mx.strokeStyle='#3b2a1a';mx.lineWidth=8;mx.beginPath();mx.arc(128,128,110,0,6.29);mx.fill();mx.stroke();mx.lineWidth=4;
 [[90,100,18],[160,150,24],[120,175,12]].forEach(function(k){mx.beginPath();mx.arc(k[0],k[1],k[2],0,6.29);mx.stroke();});
 var moon=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(mc),fog:false}));moon.scale.set(40,40,1);moon.position.set(-200,110,215);scene.add(moon);
 for(i=0;i<60;i++){var ma=R()*6.28,md=12+R()*45,mxp=my.x+Math.cos(ma)*md,mzp=my.z+Math.sin(ma)*md;if(Math.abs(mxp)<185&&Math.abs(mzp)<185)scene.add(YC.tree(mxp,mzp,0.8+R()*0.8));}

 for(var x=-64;x<=92;x+=7.5)for(var z=-76;z<=46;z+=7.5){var hx=x+(R()-0.5)*3,hz=z+(R()-0.5)*3;if(R()<0.38||Math.abs(hz-rz(hx))<17||YC.terrainAt(hx,hz)>5.5||near(hx,hz,3))continue;var w=3+R()*2.5,dd=3+R()*2,h=2+R()*2.2;if(R()<0.12)h+=3;var hs=house(w,dd,h,R()<0.85?WALL:0xe6d2a8,R()<0.9?TILE:0x8a4b35);hs.rotation.y=(R()<0.5?0:Math.PI/2)+(R()-0.5)*0.2;scene.add(put(hs,hx,hz,-0.2));}

 for(var bxx=-180;bxx<=180;bxx+=9){if(Math.abs(bxx+2)<6||Math.abs(bxx-72)<6)continue;[-14,14].forEach(function(o){var tz2=rz(bxx)+o+(R()-0.5)*2;if(!near(bxx,tz2,2))scene.add(YC.tree(bxx+(R()-0.5)*3,tz2,0.7+R()*0.4));});}
 for(var n=0,tries=0;n<170&&tries<6000;tries++){var tx=(R()-0.5)*368,tz=(R()-0.5)*368,th=YC.terrainAt(tx,tz);if(th<0.6||th>42||near(tx,tz,4))continue;if(tx>-70&&tx<96&&tz>-82&&tz<52)continue;scene.add(YC.tree(tx,tz,0.8+R()*0.9));n++;}
};
})();
