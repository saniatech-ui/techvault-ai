import * as THREE from "./three.min.js";
/* TechVault AI — Luxury Mall opening. Scroll = walk in. Additive; shop logic untouched. */
(function(){
"use strict";
var reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;
var mall=document.querySelector(".mall"),canvas=document.getElementById("mallCanvas");
/* progress + marquee + reveal + tilt (kept from luxury layer) */
var bar=document.createElement("div");bar.id="mallProgress";document.body.appendChild(bar);
addEventListener("scroll",function(){var h=document.documentElement;bar.style.width=(h.scrollTop/Math.max(1,h.scrollHeight-h.clientHeight)*100)+"%";},{passive:true});
var hero=document.querySelector(".hero");
if(hero){var m=document.createElement("div");m.className="lux-marquee";m.setAttribute("aria-hidden","true");
var t="THE TECHVAULT MALL ✦ AMAZON FINDS ✦ ALIEXPRESS BUDGET PICKS ✦ AI TOOLS ✦ BUYING GUIDES ✦ COMPARE BEFORE YOU BUY ✦ NO PAID RANKINGS ✦ ";
m.innerHTML="<div>"+t+t+"</div>";hero.after(m);}
if("IntersectionObserver" in window&&!reduced){
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("lux-in");io.unobserve(e.target);}});},{rootMargin:"0px 0px 120px 0px"});
var watch=function(){document.querySelectorAll(".section-head,.product-card,.ali-card,.ai-tool-card,.category-card,.guide-card,.bundle-card,.trust-item").forEach(function(el){if(!el.classList.contains("lux-reveal")){el.classList.add("lux-reveal");io.observe(el);}});};
watch();new MutationObserver(watch).observe(document.body,{childList:true,subtree:true});
setInterval(function(){document.querySelectorAll(".lux-reveal:not(.lux-in)").forEach(function(el){var r=el.getBoundingClientRect();if(r.top<innerHeight+120&&r.bottom>-50)el.classList.add("lux-in");});},1200);}
if(matchMedia("(pointer:fine)").matches&&!reduced){
document.addEventListener("pointermove",function(e){var c=e.target.closest&&e.target.closest(".product-card,.ali-card,.ai-tool-card,.category-card,.guide-card,.bundle-card");if(!c)return;
var r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
c.style.transform="perspective(900px) rotateY("+(x*8)+"deg) rotateX("+(-y*8)+"deg) translateY(-6px)";});
document.addEventListener("pointerout",function(e){var c=e.target.closest&&e.target.closest(".product-card,.ali-card,.ai-tool-card,.category-card,.guide-card,.bundle-card");if(c)c.style.transform="";});}
if(!mall||!canvas)return;
/* beats + dots + tour */
var beats=[].slice.call(mall.querySelectorAll(".mall-beat")),dots=[].slice.call(mall.querySelectorAll(".mall-dot")),floorEl=mall.querySelector(".mall-floor");
var floors=["THE ARRIVAL","THE GRAND DOORS","THE ATRIUM","THE BOUTIQUES","THE COLLECTION"];
function progress(){var r=mall.getBoundingClientRect(),total=mall.offsetHeight-innerHeight;return Math.min(1,Math.max(0,-r.top/Math.max(1,total)));}
function setBeat(p){var i=Math.min(beats.length-1,Math.floor(p*beats.length));
beats.forEach(function(b,j){b.classList.toggle("on",j===i);});
dots.forEach(function(d,j){d.classList.toggle("on",j===i);});
if(floorEl)floorEl.textContent=floors[i]||"";return i;}
dots.forEach(function(d,i){d.addEventListener("click",function(){var total=mall.offsetHeight-innerHeight;
scrollTo({top:mall.offsetTop+total*(i+0.5)/beats.length,behavior:reduced?"auto":"smooth"});});});
var tourBtn=document.getElementById("mallTour"),touring=false,tourRAF=null;
function stopTour(){touring=false;if(tourRAF)cancelAnimationFrame(tourRAF);if(tourBtn)tourBtn.textContent="▶ Slow Tour";}
if(tourBtn){tourBtn.addEventListener("click",function(){
if(touring){stopTour();return;}
var total=mall.offsetHeight-innerHeight,startY=scrollY,endY=mall.offsetTop+total;
if(startY>endY-50){scrollTo(0,mall.offsetTop);startY=mall.offsetTop;}
touring=true;tourBtn.textContent="❚❚ Pause";
var t0=performance.now(),dur=Math.max(9000,(endY-startY)/total*42000),from=startY;
(function step(now){if(!touring)return;var k=Math.min(1,(now-t0)/dur),e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;
scrollTo(0,from+(endY-from)*e);if(k<1)tourRAF=requestAnimationFrame(step);else stopTour();})(t0);});
["wheel","touchstart"].forEach(function(ev){addEventListener(ev,function(){if(touring)stopTour();},{passive:true});});}
/* ===== 3D MALL ===== */
try{
var renderer=new THREE.WebGLRenderer({canvas:canvas,antialias:true,alpha:false});
renderer.setPixelRatio(Math.min(devicePixelRatio,innerWidth<760?1.2:1.6));
var scene=new THREE.Scene();scene.background=new THREE.Color(0x07080f);
scene.fog=new THREE.Fog(0x0a0b16,48,130);
var camera=new THREE.PerspectiveCamera(55,1,.1,220);
scene.add(new THREE.AmbientLight(0xffe6b0,1.9));scene.add(new THREE.HemisphereLight(0xfff2d0,0x1a1c30,1.1));
var sun=new THREE.DirectionalLight(0xffe2a8,1.6);sun.position.set(16,30,70);scene.add(sun);
[[-12,10,4],[12,10,-8],[0,13,-22]].forEach(function(p){var L=new THREE.PointLight(0xf3d98b,260,55,1.9);L.position.set(p[0],p[1],p[2]);scene.add(L);});
var gold=new THREE.MeshStandardMaterial({color:0xc9a24b,metalness:.92,roughness:.24,emissive:0x6b4a0c,emissiveIntensity:.55});
var goldBright=new THREE.MeshStandardMaterial({color:0xf3d98b,metalness:.9,roughness:.18,emissive:0x9a7214,emissiveIntensity:.9});
var marble=new THREE.MeshStandardMaterial({color:0xe8dfca,metalness:.25,roughness:.32});
var darkStone=new THREE.MeshStandardMaterial({color:0x171a28,metalness:.55,roughness:.42});
var glass=new THREE.MeshStandardMaterial({color:0x9fc4e8,metalness:.9,roughness:.08,transparent:true,opacity:.34,emissive:0x2a4a72,emissiveIntensity:.5});
function box(w,h,d,mat,x,y,z,ry){var o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat);o.position.set(x,y,z);if(ry)o.rotation.y=ry;scene.add(o);return o;}
function cyl(rt,rb,h,mat,x,y,z,seg){var o=new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,h,seg||20),mat);o.position.set(x,y,z);scene.add(o);return o;}
function signTex(text,sub,bg,fg){var c=document.createElement("canvas");c.width=1024;c.height=256;var g=c.getContext("2d");
g.fillStyle=bg;g.fillRect(0,0,1024,256);g.strokeStyle=fg;g.lineWidth=5;g.strokeRect(18,18,988,220);
g.fillStyle=fg;g.textAlign="center";g.font="700 92px Cinzel, Georgia, serif";g.fillText(text,512,sub?128:158);
if(sub){g.font="600 40px Inter, Arial";g.globalAlpha=.85;g.fillText(sub,512,196);}
var tx=new THREE.CanvasTexture(c);tx.anisotropy=4;return tx;}
function sign(text,sub,w,h,x,y,z,ry,bg,fg){var mat=new THREE.MeshBasicMaterial({map:signTex(text,sub,bg||"#0b0c15",fg||"#f3d98b")});
var o=new THREE.Mesh(new THREE.PlaneGeometry(w,h),mat);o.position.set(x,y,z);o.rotation.y=ry||0;scene.add(o);return o;}
/* marble floor with gold inlay */
(function(){var c=document.createElement("canvas");c.width=c.height=512;var g=c.getContext("2d");
for(var i=0;i<4;i++)for(var j=0;j<4;j++){g.fillStyle=(i+j)%2?"#ddd2b8":"#efe6d0";g.fillRect(i*128,j*128,128,128);}
g.strokeStyle="#b08d2e";g.lineWidth=4;for(var k=0;k<=4;k++){g.beginPath();g.moveTo(k*128,0);g.lineTo(k*128,512);g.stroke();g.beginPath();g.moveTo(0,k*128);g.lineTo(512,k*128);g.stroke();}
var tx=new THREE.CanvasTexture(c);tx.wrapS=tx.wrapT=THREE.RepeatWrapping;tx.repeat.set(7,16);
var f=new THREE.Mesh(new THREE.PlaneGeometry(44,104),new THREE.MeshStandardMaterial({map:tx,metalness:.35,roughness:.22}));
f.rotation.x=-Math.PI/2;f.position.set(0,0,-8);scene.add(f);
box(3.4,.06,96,goldBright,0,.04,-8);})(); /* golden carpet path */
/* ===== FACADE (z=20) ===== */
box(18,26,1.6,darkStone,-14,13,21);box(18,26,1.6,darkStone,14,13,21);box(11,14.5,1.6,darkStone,0,18.75,21);
box(46,1.2,2.2,gold,0,25.6,21);box(46,.7,2.2,gold,0,18.4,21);
sign("TECHVAULT AI","THE LUXURY TECH MALL",26,4.6,0,20.6,20.05,Math.PI,"#0d0f1c","#f3d98b");
[-17,-11.5,11.5,17].forEach(function(x){cyl(.85,1,18,marble,x,9,19.4);box(2.4,1,2.4,gold,x,18.2,19.4);box(2.4,1,2.4,gold,x,.5,19.4);});
/* glowing facade windows */
[-14.2,14.2].forEach(function(x){var w=box(5.4,12,.3,new THREE.MeshBasicMaterial({color:0xffd98a}),x,7,20.15);w.material.transparent=true;w.material.opacity=.85;
box(5.8,.35,.4,gold,x,13.2,20.1);box(5.8,.35,.4,gold,x,.9,20.1);});
[-14.2,14.2].forEach(function(x){var glow=new THREE.Mesh(new THREE.PlaneGeometry(5.6,11),new THREE.MeshBasicMaterial({color:0xffcf7d,transparent:true,opacity:.92}));glow.position.set(x,7,19.95);glow.rotation.y=Math.PI;scene.add(glow);
sign(x<0?"AMAZON FINDS":"AI TOOLS","",5.6,1.1,x,13.1,19.9,Math.PI);});
/* grand doors that open on scroll */
var doorL=box(4.6,11,.45,glass,-2.35,5.5,20.2),doorR=box(4.6,11,.45,glass,2.35,5.5,20.2);
box(10,.8,.8,gold,0,11.4,20.2);box(.5,11,.6,gold,-4.9,5.5,20.2);box(.5,11,.6,gold,4.9,5.5,20.2);
sign("✦  WELCOME  ✦","",9,1.5,0,13.2,20.05,Math.PI);
/* steps + lanterns */
for(var s=0;s<4;s++)box(20-s*1.6,.42,1.6,marble,0,.21+s*.42,24.5-s*1.1);
[-8,8].forEach(function(x){cyl(.09,.09,4.6,darkStone,x,2.3,26);var orb=new THREE.Mesh(new THREE.SphereGeometry(.55,18,14),goldBright);orb.position.set(x,5,26);scene.add(orb);});
/* ===== ATRIUM interior (z 18 .. -42) ===== */
var boutiques=[["LAPTOPS","MacBook · Windows"],["AUDIO","Earbuds · Headphones"],["AI TOOLS","Create · Automate"],["DESK SETUP","Work Beautifully"],["BUDGET PICKS","AliExpress Finds"],["GUIDES","Buy With Confidence"]];
for(var floor=0;floor<3;floor++){var fy=floor*6.4;
[-1,1].forEach(function(side){
if(floor>0){box(9,.55,62,marble,side*15.5,fy,-12); /* balcony slab */
box(.28,1.15,62,gold,side*11.2,fy+.85,-12); /* railing */
for(var r=0;r<16;r++)box(.12,1.1,.12,goldBright,side*11.2,fy+.85,16-r*3.8);}
for(var b=0;b<3;b++){var bz=8-b*17,idx=floor*2+(side>0?1:0),bt=boutiques[(b*2+(side>0?1:0)+floor)%6];
box(.5,5.6,13,darkStone,side*19.6,fy+2.8,bz);
var win=box(.25,3.9,10.5,new THREE.MeshBasicMaterial({color:floor%2?0xbfd9ff:0xffd98a}),side*19.25,fy+2.1,bz);
win.material.transparent=true;win.material.opacity=.8;
box(.35,.5,11.4,gold,side*19.2,fy+4.35,bz);
sign(bt[0],bt[1],10.5,1.7,side*19.05,fy+5.25,bz,side>0?-Math.PI/2:Math.PI/2);
for(var p=0;p<3;p++){var prod=box(1.1,1.5,.7,p%2?goldBright:darkStone,side*18.4,fy+1.15,bz-3.4+p*3.4);prod.rotation.y=side*.35;}
}});}
/* columns inside */
for(var cz=14;cz>=-34;cz-=12){[-9.5,9.5].forEach(function(x){cyl(.7,.85,19,marble,x,9.5,cz);box(2,1,2,gold,x,19.2,cz);box(2,1,2,gold,x,.5,cz);
var band=new THREE.Mesh(new THREE.TorusGeometry(.78,.09,10,28),goldBright);band.rotation.x=Math.PI/2;band.position.set(x,6.4,cz);scene.add(band);});}
/* escalators */
[-4.6,4.6].forEach(function(x){var esc=box(3.2,.5,17,darkStone,x,3.1,-16);esc.rotation.x=.36;
var rail=box(.18,.18,17,goldBright,x+(x<0?-1.7:1.7),4.1,-16);rail.rotation.x=.36;
for(var st=0;st<11;st++)box(2.9,.16,.9,marble,x,.7+st*.52,-9.2-st*1.35);});
/* fountain */
cyl(4.6,5,.9,marble,0,.45,2,36);cyl(4.1,4.1,.25,new THREE.MeshBasicMaterial({color:0x7fc4e8}),0,.95,2,36);
cyl(.35,.6,3.4,gold,0,2.4,2);var fTop=new THREE.Mesh(new THREE.SphereGeometry(.8,20,16),goldBright);fTop.position.set(0,4.6,2);scene.add(fTop);
/* chandeliers */
var chandeliers=[];
[12,-4,-20,-34].forEach(function(z){var g=new THREE.Group();g.position.set(0,15.5,z);
var rod=new THREE.Mesh(new THREE.CylinderGeometry(.06,.06,4),gold);rod.position.y=2.6;g.add(rod);
[2.6,1.7].forEach(function(rad,ri){var ring=new THREE.Mesh(new THREE.TorusGeometry(rad,.11,10,44),goldBright);ring.rotation.x=Math.PI/2;ring.position.y=-ri*.9;g.add(ring);
for(var i=0;i<14;i++){var a=i/14*Math.PI*2,cr=new THREE.Mesh(new THREE.OctahedronGeometry(.2),new THREE.MeshBasicMaterial({color:0xfff0c0}));
cr.position.set(Math.cos(a)*rad,-.45-ri*.9,Math.sin(a)*rad);g.add(cr);}});
scene.add(g);chandeliers.push(g);});
/* glass dome ceiling */
for(var a2=0;a2<7;a2++){var arc=new THREE.Mesh(new THREE.TorusGeometry(17,.14,8,40,Math.PI),gold);
arc.position.set(0,19,16-a2*9);scene.add(arc);}
box(38,.5,66,glass,0,20.4,-12);
/* end wall: grand collection sign */
box(40,22,1.4,darkStone,0,11,-44);
sign("THE COLLECTION","13 Amazon Finds · 12 Budget Picks · 11 AI Tools",30,5.2,0,14.5,-43.2,0);
sign("✦  TECHVAULT AI  ✦","",18,2.6,0,9.5,-43.2,0);
/* gold dust */
var N=650,pos=new Float32Array(N*3);
for(var j=0;j<N;j++){pos[j*3]=(Math.random()-.5)*36;pos[j*3+1]=Math.random()*17;pos[j*3+2]=26-Math.random()*68;}
var pg=new THREE.BufferGeometry();pg.setAttribute("position",new THREE.BufferAttribute(pos,3));
var dust=new THREE.Points(pg,new THREE.PointsMaterial({color:0xf3d98b,size:.13,transparent:true,opacity:.8}));
scene.add(dust);
/* camera path: arrive -> doors -> atrium -> boutiques -> collection */
var camCurve=new THREE.CatmullRomCurve3([
new THREE.Vector3(0,4.2,54),new THREE.Vector3(0,4,36),new THREE.Vector3(0,4.2,24),
new THREE.Vector3(0,4.6,15),new THREE.Vector3(-3.5,5.6,4),new THREE.Vector3(3.5,7.5,-8),
new THREE.Vector3(-3,9.5,-20),new THREE.Vector3(0,8,-30),new THREE.Vector3(0,6.5,-36)]);
var lookCurve=new THREE.CatmullRomCurve3([
new THREE.Vector3(0,10,20),new THREE.Vector3(0,8,20),new THREE.Vector3(0,6,18),
new THREE.Vector3(0,6,-6),new THREE.Vector3(10,6,-14),new THREE.Vector3(-11,8,-24),
new THREE.Vector3(8,7,-36),new THREE.Vector3(0,9,-44),new THREE.Vector3(0,10,-44)]);
function resize(){var w=mall.clientWidth,h=innerHeight;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();}
resize();addEventListener("resize",resize);
var visible=true;new IntersectionObserver(function(e){visible=e[0].isIntersecting;}).observe(mall);
var mx=0,my=0;addEventListener("pointermove",function(e){mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5;},{passive:true});
var smooth=reduced?1:0,t0=performance.now();
(function loop(now){requestAnimationFrame(loop);
var p=reduced?.45:progress();smooth+=(p-smooth)*.11;if(Math.abs(p-smooth)<.0004)smooth=p;
setBeat(smooth);
if(!visible)return;
var t=(now-t0)/1000,e=smooth*smooth*(3-2*smooth);
var cp=camCurve.getPoint(e),lp=lookCurve.getPoint(e);
camera.position.set(cp.x+mx*1.6,cp.y-my*1.1+Math.sin(t*.6)*.14,cp.z);
camera.lookAt(lp.x+mx*3,lp.y-my*1.6,lp.z);
var open=Math.min(1,Math.max(0,(smooth-.16)/.14));open=open*open*(3-2*open);
doorL.position.x=-2.35-open*4.3;doorR.position.x=2.35+open*4.3;
chandeliers.forEach(function(g,i){g.rotation.y=Math.sin(t*.35+i)*.16;g.position.y=15.5+Math.sin(t*.7+i*1.4)*.16;});
fTop.rotation.y=t*1.2;dust.rotation.y=t*.012;dust.position.y=Math.sin(t*.4)*.3;
renderer.render(scene,camera);})(t0);
}catch(err){/* mall beats + CSS still premium without WebGL */setBeat(0);}
})();
