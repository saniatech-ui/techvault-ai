import * as THREE from "./three.min.js";
/* TechVault AI luxury layer: 3D hero, tilt, reveal, marquee. Additive only. */
(function(){
"use strict";
var reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
/* progress bar */
var bar=document.createElement("div");bar.id="luxuryProgress";document.body.appendChild(bar);
addEventListener("scroll",function(){var h=document.documentElement;bar.style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight)*100)+"%";},{passive:true});
/* marquee after hero */
var hero=document.querySelector(".hero");
if(hero){var m=document.createElement("div");m.className="lux-marquee";m.setAttribute("aria-hidden","true");
var t="AMAZON FINDS ✦ ALIEXPRESS BUDGET PICKS ✦ AI TOOLS ✦ BUYING GUIDES ✦ COMPARE BEFORE YOU BUY ✦ NO PAID RANKINGS ✦ ";
m.innerHTML="<div>"+t+t+"</div>";hero.after(m);}
/* reveal */
var els=document.querySelectorAll(".section-head,.product-card,.ali-card,.ai-tool-card,.category-card,.guide-card,.bundle-card,.trust-item");
if("IntersectionObserver" in window&&!reduced){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("lux-in");io.unobserve(e.target);}});},{threshold:0,rootMargin:'0px 0px 120px 0px'});
els.forEach(function(el){el.classList.add("lux-reveal");io.observe(el);});
/* cards rendered later by script.js */
new MutationObserver(function(){document.querySelectorAll(".product-card:not(.lux-reveal),.ai-tool-card:not(.lux-reveal),.bundle-card:not(.lux-reveal)").forEach(function(el){el.classList.add("lux-reveal");io.observe(el);});}).observe(document.body,{childList:true,subtree:true});}
function sweep(){document.querySelectorAll('.lux-reveal:not(.lux-in)').forEach(function(el){var r=el.getBoundingClientRect();if(r.top<innerHeight+120&&r.bottom>-50)el.classList.add('lux-in');});}
addEventListener('scroll',sweep,{passive:true});setInterval(sweep,1200);sweep();
/* 3D tilt (desktop pointer only) */
if(matchMedia("(pointer:fine)").matches&&!reduced){
document.addEventListener("pointermove",function(e){var c=e.target.closest&&e.target.closest(".product-card,.ali-card,.ai-tool-card,.category-card,.guide-card,.bundle-card");if(!c)return;
var r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
c.style.transform="perspective(900px) rotateY("+(x*9)+"deg) rotateX("+(-y*9)+"deg) translateY(-6px)";});
document.addEventListener("pointerout",function(e){var c=e.target.closest&&e.target.closest(".product-card,.ali-card,.ai-tool-card,.category-card,.guide-card,.bundle-card");if(c)c.style.transform="";});}
/* Three.js golden vault hero */
if(!hero||reduced||typeof THREE==="undefined")return;
try{
var canvas=document.createElement("canvas");canvas.id="luxury3d";canvas.setAttribute("aria-hidden","true");hero.prepend(canvas);
var renderer=new THREE.WebGLRenderer({canvas:canvas,alpha:true,antialias:true});
renderer.setPixelRatio(Math.min(devicePixelRatio,1.6));
var scene=new THREE.Scene();
var camera=new THREE.PerspectiveCamera(48,1,.1,100);camera.position.set(0,0,11);
scene.add(new THREE.AmbientLight(0xffe9b8,.55));
var key=new THREE.PointLight(0xf0d48a,90,40);key.position.set(6,5,7);scene.add(key);
var rim=new THREE.PointLight(0x4a6cff,55,40);rim.position.set(-7,-3,5);scene.add(rim);
var gold=new THREE.MeshStandardMaterial({color:0xc9a24b,metalness:.9,roughness:.25,emissive:0x7a5510,emissiveIntensity:.7});
var dark=new THREE.MeshStandardMaterial({color:0x141824,metalness:.85,roughness:.3});
var group=new THREE.Group();group.position.set(0,0,-2.5);group.scale.setScalar(1.55);scene.add(group);
var ring=new THREE.Mesh(new THREE.TorusGeometry(2.5,.16,24,140),gold);group.add(ring);
var ring2=new THREE.Mesh(new THREE.TorusGeometry(1.95,.07,20,120),gold);ring2.rotation.x=1.1;group.add(ring2);
var core=new THREE.Mesh(new THREE.IcosahedronGeometry(1.15,0),dark);group.add(core);
var wire=new THREE.Mesh(new THREE.IcosahedronGeometry(1.32,1),new THREE.MeshBasicMaterial({color:0xf0d48a,wireframe:true,transparent:true,opacity:.5}));group.add(wire);
var sats=[];
for(var i=0;i<7;i++){var s=new THREE.Mesh(new THREE.OctahedronGeometry(.16),gold);s.userData.a=i/7*Math.PI*2;sats.push(s);group.add(s);}
/* gold dust */
var N=420,pos=new Float32Array(N*3);
for(var j=0;j<N;j++){pos[j*3]=(Math.random()-.5)*22;pos[j*3+1]=(Math.random()-.5)*11;pos[j*3+2]=(Math.random()-.5)*6-1;}
var pg=new THREE.BufferGeometry();pg.setAttribute("position",new THREE.BufferAttribute(pos,3));
var dust=new THREE.Points(pg,new THREE.PointsMaterial({color:0xf0d48a,size:.07,transparent:true,opacity:.75}));scene.add(dust);
var mx=0,my=0;
hero.addEventListener("pointermove",function(e){mx=(e.clientX/innerWidth-.5);my=(e.clientY/innerHeight-.5);});
function resize(){var w=hero.clientWidth,h=hero.clientHeight;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();
group.position.x=0;group.position.y=w<760?1.6:0;group.scale.setScalar(w<760?.9:1.55);}
resize();addEventListener("resize",resize);
var visible=true;new IntersectionObserver(function(e){visible=e[0].isIntersecting;}).observe(hero);
var t0=performance.now();
(function loop(now){requestAnimationFrame(loop);if(!visible)return;var t=(now-t0)/1000;
ring.rotation.z=t*.14;ring.rotation.y=Math.sin(t*.25)*.45;
ring2.rotation.z=-t*.2;core.rotation.y=t*.3;core.rotation.x=Math.sin(t*.4)*.35;wire.rotation.y=-t*.18;
sats.forEach(function(s){var a=s.userData.a+t*.45;s.position.set(Math.cos(a)*3.15,Math.sin(a)*1.15,Math.sin(a)*.8);s.rotation.y=t*2;});
dust.rotation.y=t*.02;dust.position.y=Math.sin(t*.3)*.25;
group.position.y+=(Math.sin(t*.7)*.22+(w0())-group.position.y)*.04;
camera.position.x+=(mx*1.4-camera.position.x)*.04;camera.position.y+=(-my*.9-camera.position.y)*.04;camera.lookAt(0,0,0);
renderer.render(scene,camera);})(t0);
function w0(){return hero.clientWidth<760?1.6:0;}
}catch(e){/* hero stays premium via CSS */}
})();
