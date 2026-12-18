import * as THREE from "./three.min.js";
/* TechVault AI — Welcome to the Vault.
   Scroll story: Welcome -> luxury mall with shoppers -> laptop ad film
   (lid opens, flips, exploded parts) -> AirPods-style product orbit
   (click a product: price + use + open) -> collection below.
   Additive layer: shop logic in script.js untouched. */
(function(){
"use strict";
var reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;
var vault=document.querySelector(".vault"),canvas=document.getElementById("vaultCanvas");
if(!vault||!canvas)return;

/* ---------- page chrome: progress, marquee, reveal, tilt ---------- */
var bar=document.createElement("div");bar.id="vaultProgress";document.body.appendChild(bar);
addEventListener("scroll",function(){var h=document.documentElement;bar.style.width=(h.scrollTop/Math.max(1,h.scrollHeight-h.clientHeight)*100)+"%";},{passive:true});
var hero=document.querySelector(".hero");
if(hero){var m=document.createElement("div");m.className="lux-marquee";m.setAttribute("aria-hidden","true");
var t="WELCOME TO THE VAULT ✦ AMAZON FINDS ✦ ALIEXPRESS BUDGET PICKS ✦ AI TOOLS ✦ BUYING GUIDES ✦ COMPARE BEFORE YOU BUY ✦ NO PAID RANKINGS ✦ ";
m.innerHTML="<div>"+t+t+"</div>";hero.after(m);}
if("IntersectionObserver" in window&&!reduced){
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("lux-in");io.unobserve(e.target);}});},{rootMargin:"0px 0px 120px 0px"});
var watch=function(){document.querySelectorAll(".section-head,.product-card,.ali-card,.ai-tool-card,.category-card,.guide-card,.bundle-card,.trust-item").forEach(function(el){if(!el.classList.contains("lux-reveal")){el.classList.add("lux-reveal");io.observe(el);}});};
watch();new MutationObserver(watch).observe(document.body,{childList:true,subtree:true});
setInterval(function(){document.querySelectorAll(".lux-reveal:not(.lux-in)").forEach(function(el){var r=el.getBoundingClientRect();if(r.top<innerHeight+120&&r.bottom>-50)el.classList.add("lux-in");});},1200);}
if(matchMedia("(pointer:fine)").matches&&!reduced){
document.addEventListener("pointermove",function(e){var c=e.target.closest&&e.target.closest(".product-card,.ali-card,.ai-tool-card,.category-card,.guide-card,.bundle-card");if(!c)return;
var r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
c.style.transform="perspective(900px) rotateY("+(x*7)+"deg) rotateX("+(-y*7)+"deg) translateY(-4px)";});
document.addEventListener("pointerout",function(e){var c=e.target.closest&&e.target.closest(".product-card,.ali-card,.ai-tool-card,.category-card,.guide-card,.bundle-card");if(c)c.style.transform="";});}

/* ---------- orbiting products: real catalogue data (prices = site sample prices) ---------- */
var PRODUCTS=[{"name": "Apple MacBook Air M5", "price": "$1139", "ring": 0, "store": "Amazon", "url": "https://www.amazon.com/dp/B0GR1JTFP8?tag=saniasarwar-20", "use": "Students, developers, and professionals who need a light, quiet, reliable laptop for everyday work and moderate multitasking.", "img": "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&q=80&auto=format&fit=crop", "note": "sample price, final price on Amazon"}, {"name": "Sony WH-1000XM5", "price": "$349", "ring": 0, "store": "Amazon", "url": "https://www.amazon.com/dp/B09Y2MYL5C?tag=saniasarwar-20", "use": "Commuters, students, and remote workers who want effective noise cancellation and long battery life from a single pair of headphones.", "img": "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=400&q=80&auto=format&fit=crop", "note": "sample price, final price on Amazon"}, {"name": "Keychron K8 Pro", "price": "$119.99", "ring": 0, "store": "Amazon", "url": "https://www.amazon.com/dp/B09TRW9W3S?tag=saniasarwar-20", "use": "Developers, writers, and keyboard enthusiasts who want a hot-swappable mechanical keyboard with programmable firmware.", "img": "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400&q=80&auto=format&fit=crop", "note": "sample price, final price on Amazon"}, {"name": "Logitech MX Master 4", "price": "$119.99", "ring": 0, "store": "Amazon", "url": "https://www.amazon.com/dp/B0FC5SJNQX?tag=saniasarwar-20", "use": "Developers, designers, and office workers who want the most advanced, feature-rich productivity mouse available.", "img": "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&q=80&auto=format&fit=crop", "note": "sample price, final price on Amazon"}, {"name": "Dell 27 S2725QC 4K Monitor", "price": "$349.99", "ring": 0, "store": "Amazon", "url": "https://www.amazon.com/dp/B0F1GFD44G?tag=saniasarwar-20", "use": "Professionals and gamers who want a sharp, smooth 4K display with USB-C connectivity without breaking the bank.", "img": "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=400&q=80&auto=format&fit=crop", "note": "sample price, final price on Amazon"}, {"name": "ASUS ROG Zephyrus G14 AI Gaming", "price": "$2049", "ring": 0, "store": "Amazon", "url": "https://www.amazon.com/dp/B0HKS9ZF98?tag=saniasarwar-20", "use": "Gamers, AI enthusiasts, and creators who want strong performance in a 14-inch chassis and can accept higher fan noise under load.", "img": "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=400&q=80&auto=format&fit=crop", "note": "sample price, final price on Amazon"}, {"name": "Apple AirTag (2nd Generation)", "price": "$23", "ring": 0, "store": "Amazon", "url": "https://www.amazon.com/dp/B0GJTFXNRX?tag=saniasarwar-20", "use": "iPhone owners who regularly misplace keys, bags, or luggage and want a simple way to find them.", "img": "https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?w=400&q=80&auto=format&fit=crop", "note": "sample price, final price on Amazon"}, {"name": "Apple EarPods (USB-C)", "price": "$19", "ring": 0, "store": "Amazon", "url": "https://www.amazon.com/dp/B0DCH8VDXF?tag=saniasarwar-20", "use": "Students and everyday listeners who want a cheap, reliable backup pair of earbuds for calls, classes, and music.", "img": "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400&q=80&auto=format&fit=crop", "note": "sample price, final price on Amazon"}, {"name": "Amazon Fire TV Stick HD (Newest Model)", "price": "$39.99", "ring": 0, "store": "Amazon", "url": "https://www.amazon.com/dp/B0DJGDC3BD?tag=saniasarwar-20", "use": "Anyone with an older or non-smart TV who wants streaming apps and voice search without buying a new TV.", "img": "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=400&q=80&auto=format&fit=crop", "note": "sample price, final price on Amazon"}, {"name": "Apple AirPods Pro 3", "price": "$199", "ring": 0, "store": "Amazon", "url": "https://www.amazon.com/dp/B0FQFB8FMG?tag=saniasarwar-20", "use": "iPhone users, commuters, and frequent travellers who want top noise cancellation plus health and translation extras.", "img": "https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?w=400&q=80&auto=format&fit=crop", "note": "sample price, final price on Amazon"}, {"name": "Amazon Echo Dot (5th Gen)", "price": "$79.99", "ring": 0, "store": "Amazon", "url": "https://www.amazon.com/dp/B09B8V1LZ3?tag=saniasarwar-20", "use": "Bedrooms, kitchens, and offices that want voice control for music, timers, and smart lights.", "img": "https://images.unsplash.com/photo-1512446816042-444d641267d4?w=400&q=80&auto=format&fit=crop", "note": "sample price, final price on Amazon"}, {"name": "Beats Solo 4", "price": "$99", "ring": 0, "store": "Amazon", "url": "https://www.amazon.com/dp/B0CZPLV566?tag=saniasarwar-20", "use": "Commuters and students who want very long battery life and easy pairing on both iPhone and Android.", "img": "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&q=80&auto=format&fit=crop", "note": "sample price, final price on Amazon"}, {"name": "Apple iPad 11-inch (A16)", "price": "$379", "ring": 0, "store": "Amazon", "url": "https://www.amazon.com/dp/B0DZ77D5HL?tag=saniasarwar-20", "use": "Students and families who want one reliable tablet for study, video calls, streaming, and everyday apps.", "img": "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400&q=80&auto=format&fit=crop", "note": "sample price, final price on Amazon"}, {"name": "Folding Adjustable Aluminum Laptop Stand", "price": "Rs. 1,534", "ring": 1, "store": "AliExpress", "url": "https://s.click.aliexpress.com/e/_c3Uq9viZ", "use": "Raises your laptop screen for a more comfortable viewing angle; folds flat for storage and travel.", "img": "https://ae01.alicdn.com/kf/H8d8d960f5dab4a5aa71bbff83300831bp/Aluminum-Alloy-Laptop-Holder-Stand-Adjustable-Foldable-Portable-for-Notebook-Computer-Bracket-Lifting-Cooling-Holder-Non.jpg", "note": "price checked 15 Dec 2026, may change"}, {"name": "USB-C Hub 7-in-1 with 4K HDMI", "price": "Rs. 2,566", "ring": 1, "store": "AliExpress", "url": "https://s.click.aliexpress.com/e/_c3YGJcTn", "use": "Adds ports and 4K HDMI output to a USB-C laptop from a single connection.", "img": "https://ae-pic-a1.aliexpress-media.com/kf/S08f2141d5b07423fabec5516ecc9e044e.jpg", "note": "price checked 15 Dec 2026, may change"}, {"name": "Gradient Side-Print PBT Keycaps Full Set", "price": "Rs. 3,192", "ring": 1, "store": "AliExpress", "url": "https://s.click.aliexpress.com/e/_c2yVji6H", "use": "A full PBT keycap set with gradient colouring and side-printed legends.", "img": "https://ae-pic-a1.aliexpress-media.com/kf/S0ca3175be59a4007adead263bc6bc094n.jpg", "note": "price checked 15 Dec 2026, may change"}, {"name": "50cm Monitor Light Bar", "price": "Rs. 6,506", "ring": 1, "store": "AliExpress", "url": "https://s.click.aliexpress.com/e/_c3xz3qPf", "use": "A 50cm light bar that sits above the monitor to light the desk area.", "img": "https://ae-pic-a1.aliexpress-media.com/kf/S4e9b96bce06d4eddb0d0a6a24b67f036n.jpg", "note": "price checked 15 Dec 2026, may change"}, {"name": "USB Cable Storage Organizer Box", "price": "Rs. 736", "ring": 1, "store": "AliExpress", "url": "https://s.click.aliexpress.com/e/_c3DJitOt", "use": "A storage box for keeping charging cables and small accessories tidy.", "img": "https://ae04.alicdn.com/kf/Hd8d837a4de9e4804a094cd5285db46c38.jpg", "note": "price checked 15 Dec 2026, may change"}, {"name": "Wireless Bluetooth Mouse with Display", "price": "Rs. 3,489", "ring": 1, "store": "AliExpress", "url": "https://s.click.aliexpress.com/e/_c3JdUU7J", "use": "A wireless Bluetooth mouse with a built-in display.", "img": "https://ae01.alicdn.com/kf/Sef21d6601eed4f7d997122f272f11c79L.jpg", "note": "price checked 15 Dec 2026, may change"}, {"name": "UGREEN 65W GaN Fast Charger", "price": "Rs. 9,545", "ring": 1, "store": "AliExpress", "url": "https://s.click.aliexpress.com/e/_c4dJEgV7", "use": "A compact 65W GaN charger for fast charging laptops, phones and tablets over USB-C.", "img": "https://ae-pic-a1.aliexpress-media.com/kf/S2d83bd65792d42f5a7eb5f4bf325093ez.jpg", "note": "price checked 15 Dec 2026, may change"}, {"name": "JASTER 2-in-1 USB Flash Drive 128GB", "price": "Rs. 3,573", "ring": 1, "store": "AliExpress", "url": "https://s.click.aliexpress.com/e/_c31QU2hL", "use": "A 128GB flash drive with USB and USB-C connectors for moving files between devices.", "img": "https://ae01.alicdn.com/kf/Se92795ea8de24760bdbe8985f475aa5bA.jpg", "note": "price checked 15 Dec 2026, may change"}, {"name": "Waterproof Bluetooth Speaker", "price": "Rs. 1,410", "ring": 1, "store": "AliExpress", "url": "https://s.click.aliexpress.com/e/_c32NSZAt", "use": "A portable waterproof Bluetooth speaker for desk, bathroom or outdoor listening.", "img": "https://ae01.alicdn.com/kf/S0ee58ed7bf764ca986d1ac8fd8a310f9Q.jpg", "note": "price checked 15 Dec 2026, may change"}, {"name": "NexusClick Wireless Gaming Mouse", "price": "Rs. 3,418", "ring": 1, "store": "AliExpress", "url": "https://s.click.aliexpress.com/e/_c3JIoxe1", "use": "A lightweight wireless gaming mouse with RGB lighting and adjustable DPI.", "img": "https://ae-pic-a1.aliexpress-media.com/kf/Saba936fbd8da4b2db41dc923b65beab0V.jpeg", "note": "price checked 15 Dec 2026, may change"}, {"name": "Lenovo LP75 Wireless Earbuds", "price": "Rs. 4,322", "ring": 1, "store": "AliExpress", "url": "https://s.click.aliexpress.com/e/_c3iJ9GwN", "use": "Bluetooth 5.3 wireless earbuds with LED power display and built-in microphones.", "img": "https://ae-pic-a1.aliexpress-media.com/kf/S69314da165114ce2b8c11234aeb02395C.png", "note": "price checked 15 Dec 2026, may change"}, {"name": "Baseus 45W Mini Power Bank 10000mAh", "price": "Rs. 11,052", "ring": 1, "store": "AliExpress", "url": "https://s.click.aliexpress.com/e/_c3gz2RzR", "use": "A pocket-sized 10000mAh power bank with built-in USB-C cable and 45W fast charging.", "img": "https://ae-pic-a1.aliexpress-media.com/kf/S3f2f7fdbbb044527a7a69ad9d1ee73abv.jpg", "note": "price checked 15 Dec 2026, may change"}, {"name": "ChatGPT", "price": "Freemium", "ring": 2, "store": "AI Tool", "url": "https://chat.openai.com", "use": "Conversational AI assistant for writing, brainstorming, coding help, and general Q&A.", "img": "", "note": "AI Chatbots"}, {"name": "Claude", "price": "Freemium", "ring": 2, "store": "AI Tool", "url": "https://claude.ai", "use": "Conversational AI assistant focused on long-context reasoning, writing, and document analysis.", "img": "", "note": "AI Chatbots"}, {"name": "Gemini", "price": "Freemium", "ring": 2, "store": "AI Tool", "url": "https://gemini.google.com", "use": "Google\u2019s multimodal AI assistant integrated across Google services and available standalone.", "img": "", "note": "AI Chatbots"}, {"name": "GitHub Copilot", "price": "Paid", "ring": 2, "store": "AI Tool", "url": "https://github.com/features/copilot", "use": "AI pair programmer that suggests code completions and chat-based answers inside your IDE.", "img": "", "note": "AI Coding"}, {"name": "Cursor", "price": "Freemium", "ring": 2, "store": "AI Tool", "url": "https://cursor.com", "use": "AI-first code editor with codebase awareness, inline edits, and chat built into the editor.", "img": "", "note": "AI Coding"}, {"name": "Midjourney", "price": "Paid", "ring": 2, "store": "AI Tool", "url": "https://www.midjourney.com", "use": "AI image generation service known for its distinctive visual style and Discord-based workflow.", "img": "", "note": "AI Image Generation"}, {"name": "Runway", "price": "Freemium", "ring": 2, "store": "AI Tool", "url": "https://runwayml.com", "use": "AI video generation and editing platform for short clips, motion, and visual effects.", "img": "", "note": "AI Video Generation"}, {"name": "Grammarly", "price": "Freemium", "ring": 2, "store": "AI Tool", "url": "https://www.grammarly.com", "use": "AI writing assistant for grammar, clarity, tone, and style across documents and apps.", "img": "", "note": "AI Writing"}, {"name": "Perplexity", "price": "Freemium", "ring": 2, "store": "AI Tool", "url": "https://www.perplexity.ai", "use": "AI research assistant that answers questions with citations and live web sources.", "img": "", "note": "AI Research"}, {"name": "Zapier", "price": "Freemium", "ring": 2, "store": "AI Tool", "url": "https://zapier.com", "use": "No-code automation platform that connects thousands of apps with AI-assisted workflow steps.", "img": "", "note": "AI Automation"}, {"name": "ElevenLabs", "price": "Freemium", "ring": 2, "store": "AI Tool", "url": "https://try.elevenlabs.io/mtzn3oldtgoq", "use": "AI voice platform for lifelike text-to-speech, voice cloning, dubbing, and audiobooks in 90+ languages.", "img": "", "note": "AI Voice & Audio"}];
var orbitEl=document.getElementById("vaultOrbit"),card=document.getElementById("vaultCard");
var chips=PRODUCTS.map(function(p,i){
var b=document.createElement("button");b.type="button";b.className="vault-chip ring"+p.ring;
b.setAttribute("aria-label",p.name+", "+p.price+", tap to open");
b.innerHTML=(p.img?'<img alt="" loading="lazy" referrerpolicy="no-referrer" src="'+p.img+'">':'<span class="vc-letter">'+p.name.charAt(0)+'</span>')+'<b>'+p.name+'</b><span>'+p.price+'</span><small>'+p.store+'</small>';
b.addEventListener("click",function(){openCard(i);});
orbitEl.appendChild(b);return b;});
function openCard(i){var p=PRODUCTS[i];
card.innerHTML='<button type="button" class="vc-close" aria-label="Close">×</button><div class="vc-row">'+(p.img?'<img alt="" referrerpolicy="no-referrer" src="'+p.img+'">':'<span class="vc-letter big">'+p.name.charAt(0)+'</span>')+'<div><h3>'+p.name+'</h3><div class="vc-price">'+p.price+' <small>'+p.note+'</small></div><p>'+p.use+'</p></div></div><div class="vc-btns"><a class="vault-btn" target="_blank" rel="sponsored noopener noreferrer" data-retailer="'+p.store+'" data-item-name="'+p.name+'" href="'+p.url+'">Open on '+p.store+' ↗</a><a class="vault-btn ghost" href="#products">See all products</a></div>';
card.classList.add("on");
card.querySelector(".vc-close").addEventListener("click",function(){card.classList.remove("on");});}

/* ---------- three.js scene (HTML beats/orbit still work if WebGL is unavailable) ---------- */
var renderer=null;
try{renderer=new THREE.WebGLRenderer({canvas:canvas,antialias:true,alpha:true});
renderer.setPixelRatio(Math.min(devicePixelRatio||1,innerWidth<700?1.25:1.75));}
catch(e){canvas.style.display="none";}
var scene=new THREE.Scene();
scene.fog=new THREE.Fog(0x07090f,26,64);
var camera=new THREE.PerspectiveCamera(52,1,.1,140);
scene.add(new THREE.AmbientLight(0xffe9c4,.55));
var key=new THREE.DirectionalLight(0xffe2ae,1.5);key.position.set(6,12,8);scene.add(key);
var fill=new THREE.PointLight(0xd4af5f,60,60);fill.position.set(0,7,4);scene.add(fill);
var rim=new THREE.PointLight(0x7aa2ff,26,50);rim.position.set(-10,5,-8);scene.add(rim);
var GOLD=new THREE.MeshStandardMaterial({color:0xc9a24d,metalness:.9,roughness:.28});
var GOLD_BRIGHT=new THREE.MeshStandardMaterial({color:0xf3d98b,metalness:.85,roughness:.2,emissive:0x6b4d12,emissiveIntensity:.55});
var MARBLE=new THREE.MeshStandardMaterial({color:0xe9e2d2,metalness:.08,roughness:.32});
var DARK=new THREE.MeshStandardMaterial({color:0x14161f,metalness:.35,roughness:.5});
var GLASS=new THREE.MeshStandardMaterial({color:0xbfe0ff,metalness:.1,roughness:.08,transparent:true,opacity:.28});
function box(w,h,d,mat,x,y,z,parent){var o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat);o.position.set(x,y,z);(parent||scene).add(o);return o;}
function cyl(rt,rb,h,mat,x,y,z,parent,seg){var o=new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,h,seg||24),mat);o.position.set(x,y,z);(parent||scene).add(o);return o;}
function signTexture(text,sub){
var c=document.createElement("canvas");c.width=1024;c.height=256;var g=c.getContext("2d");
g.fillStyle="#0b0d15";g.fillRect(0,0,1024,256);
g.strokeStyle="#d4af5f";g.lineWidth=6;g.strokeRect(14,14,996,228);
g.fillStyle="#f3d98b";g.textAlign="center";g.font="700 92px Georgia,serif";
g.fillText(text,512,sub?128:158);
if(sub){g.fillStyle="#e8e2d2";g.font="42px Georgia,serif";g.fillText(sub,512,196);}
var t=new THREE.CanvasTexture(c);t.anisotropy=4;return t;}
function sign(text,sub,w,x,y,z,ry,parent){
var o=new THREE.Mesh(new THREE.PlaneGeometry(w,w/4),new THREE.MeshBasicMaterial({map:signTexture(text,sub)}));
o.position.set(x,y,z);o.rotation.y=ry||0;(parent||scene).add(o);return o;}

/* ===== ACT 1+2: the luxury mall ===== */
var mall=new THREE.Group();scene.add(mall);
var floor=new THREE.Mesh(new THREE.CircleGeometry(30,48),
new THREE.MeshStandardMaterial({color:0x191b26,metalness:.55,roughness:.24}));
floor.rotation.x=-Math.PI/2;mall.add(floor);
[4.2,7.5,11].forEach(function(r){
var ring=new THREE.Mesh(new THREE.RingGeometry(r,r+.14,64),GOLD_BRIGHT);
ring.rotation.x=-Math.PI/2;ring.position.y=.02;mall.add(ring);});
box(3.4,.04,15,new THREE.MeshStandardMaterial({color:0x6e1420,roughness:.85}),0,.03,8.5,mall);
[-6.4,-4.3,4.3,6.4].forEach(function(x){cyl(.34,.4,7.6,MARBLE,x,3.8,-2,mall);cyl(.5,.5,.35,GOLD,x,7.75,-2,mall);cyl(.52,.56,.4,GOLD,x,.2,-2,mall);});
box(15.6,.7,.9,MARBLE,0,8.25,-2,mall);
box(16.2,.28,1.1,GOLD,0,8.72,-2,mall);
var ped=new THREE.Mesh(new THREE.CylinderGeometry(0,8.4,2.1,3,1),MARBLE);
ped.rotation.y=Math.PI;ped.scale.set(1,1,.14);ped.position.set(0,9.9,-2);mall.add(ped);
sign("TECHVAULT","WELCOME TO THE VAULT",9.6,0,8.25,-1.5,0,mall);
var doorL=box(1.9,5.6,.12,GLASS,-.98,2.8,-2.1,mall),doorR=box(1.9,5.6,.12,GLASS,.98,2.8,-2.1,mall);
box(4.4,.3,.3,GOLD,0,5.75,-2.1,mall);
[-2.05,2.05].forEach(function(x){box(.22,5.8,.3,GOLD,x,2.9,-2.1,mall);});
[[-5.35,"LAPTOPS"],[5.35,"AUDIO"]].forEach(function(w){
box(1.8,3.4,.15,new THREE.MeshStandardMaterial({color:0xffd98a,emissive:0xffb84d,emissiveIntensity:.85}),w[0],2.4,-1.95,mall);
sign(w[1],"",1.9,w[0],4.55,-1.9,0,mall);});
[-3.2,3.2].forEach(function(x){cyl(.05,.05,3.4,DARK,x,1.7,3.4,mall);
var lamp=new THREE.Mesh(new THREE.SphereGeometry(.3,20,16),
new THREE.MeshStandardMaterial({color:0xffe6b0,emissive:0xffc46b,emissiveIntensity:1.6}));
lamp.position.set(x,3.6,3.4);mall.add(lamp);});
var atrium=new THREE.Group();atrium.position.z=-16;mall.add(atrium);
[-7.5,7.5].forEach(function(x){[-6,0,6].forEach(function(z){
cyl(.32,.38,11,MARBLE,x,5.5,z,atrium);cyl(.48,.48,.3,GOLD,x,3.6,z,atrium);cyl(.48,.48,.3,GOLD,x,7.2,z,atrium);});});
[3.6,7.2].forEach(function(y){
box(1.6,.28,15,MARBLE,-7.5,y,0,atrium);box(1.6,.28,15,MARBLE,7.5,y,0,atrium);
box(.08,.85,15,GLASS,-6.75,y+.55,0,atrium);box(.08,.85,15,GLASS,6.75,y+.55,0,atrium);
box(17,.28,1.6,MARBLE,0,y,-8,atrium);});
var shops=[["LAPTOPS",-8.6,1.9,-4,Math.PI/2],["AUDIO",-8.6,1.9,2,Math.PI/2],
["AI TOOLS",8.6,1.9,-4,-Math.PI/2],["DESK SETUP",8.6,1.9,2,-Math.PI/2],
["BUDGET PICKS",-4.4,1.9,-8.6,0],["GUIDES",4.4,1.9,-8.6,0]];
shops.forEach(function(s){
var glow=box(3.6,3.2,.15,new THREE.MeshStandardMaterial({color:0xffd98a,emissive:0xffab3d,emissiveIntensity:.75}),s[1],s[2],s[3],atrium);
glow.rotation.y=s[4];
var sg=sign(s[0],"",3.4,s[1],4.15,s[3],s[4],atrium);sg.translateZ(.12);});
var chandeliers=[];
[-5,0,5].forEach(function(z){
var ch=new THREE.Group();ch.position.set(0,9.6,z);atrium.add(ch);
cyl(.03,.03,2.2,DARK,0,1.1,0,ch);
[1.15,.8,.45].forEach(function(r,i){
var ring=new THREE.Mesh(new THREE.TorusGeometry(r,.05,10,40),GOLD_BRIGHT);
ring.rotation.x=Math.PI/2;ring.position.y=-i*.42;ch.add(ring);
for(var k=0;k<10;k++){var a=k/10*Math.PI*2;
var bulb=new THREE.Mesh(new THREE.SphereGeometry(.09,10,8),
new THREE.MeshStandardMaterial({color:0xfff0c4,emissive:0xffcf7a,emissiveIntensity:2}));
bulb.position.set(Math.cos(a)*r,-i*.42+.12,Math.sin(a)*r);ch.add(bulb);}});
chandeliers.push(ch);});
cyl(2.3,2.5,.55,MARBLE,0,.28,-1,atrium,36);
cyl(2.05,2.05,.1,new THREE.MeshStandardMaterial({color:0x2e7fb8,metalness:.2,roughness:.1,transparent:true,opacity:.85}),0,.58,-1,atrium,36);
cyl(.16,.3,1.5,GOLD,0,1.25,-1,atrium);
var jet=new THREE.Mesh(new THREE.ConeGeometry(.55,1.5,20),
new THREE.MeshStandardMaterial({color:0xbfe6ff,transparent:true,opacity:.5,roughness:.1}));
jet.position.set(0,2.6,-1);atrium.add(jet);
[-5.6,5.6].forEach(function(x){
var esc=box(1.3,.22,7.4,DARK,x,1.8,4.6,atrium);esc.rotation.x=.46;
var rail=box(.07,.07,7.4,GOLD_BRIGHT,x+(x<0?.68:-.68),2.35,4.6,atrium);rail.rotation.x=.46;});
/* shoppers walking with bags */
var shoppers=[];
var coatColors=[0x7a1f2b,0x1f3a5f,0x2e5e4e,0x5b3a7a,0xb8862f,0x333a45,0x8a4b2a,0x274156];
function shopper(i){
var g=new THREE.Group();
var coat=new THREE.MeshStandardMaterial({color:coatColors[i%coatColors.length],roughness:.7});
cyl(.21,.34,1.05,coat,0,.95,0,g,14);
var head=new THREE.Mesh(new THREE.SphereGeometry(.19,16,12),
new THREE.MeshStandardMaterial({color:0xe8c39a,roughness:.6}));
head.position.y=1.72;g.add(head);
cyl(.2,.2,.1,DARK,0,1.88,0,g,14);
var legL=box(.13,.62,.13,DARK,-.11,.62,0,g),legR=box(.13,.62,.13,DARK,.11,.62,0,g);
legL.geometry.translate(0,-.31,0);legR.geometry.translate(0,-.31,0);
var armL=box(.09,.58,.09,coat,-.3,1.42,0,g),armR=box(.09,.58,.09,coat,.3,1.42,0,g);
armL.geometry.translate(0,-.29,0);armR.geometry.translate(0,-.29,0);
var bag=box(.3,.38,.14,i%2?GOLD_BRIGHT:new THREE.MeshStandardMaterial({color:0xf3ead2,roughness:.6}),.42,.72,.05,g);
g.userData={legL:legL,legR:legR,armL:armL,armR:armR,bag:bag,phase:i*1.37,speed:.55+(i%4)*.14,radius:3.6+(i%3)*1.5,dir:i%2?1:-1};
mall.add(g);shoppers.push(g);}
for(var si=0;si<9;si++)shopper(si);

/* ===== ACT 3: the laptop ad film ===== */
var stage=new THREE.Group();stage.position.set(0,2.6,-34);scene.add(stage);
cyl(3.4,3.8,.5,DARK,0,-2.35,0,stage,48);
var podiumRing=new THREE.Mesh(new THREE.TorusGeometry(3.55,.06,10,64),GOLD_BRIGHT);
podiumRing.rotation.x=Math.PI/2;podiumRing.position.y=-2.08;stage.add(podiumRing);
var laptop=new THREE.Group();stage.add(laptop);
var ALU=new THREE.MeshStandardMaterial({color:0xd6dae2,metalness:.85,roughness:.3,emissive:0x2a2e38,emissiveIntensity:.5});
var stageLight=new THREE.PointLight(0xffe2ae,90,34);stageLight.position.set(4,6,7);stage.add(stageLight);
var ALU_DARK=new THREE.MeshStandardMaterial({color:0x3a3f4a,metalness:.85,roughness:.4});
box(4.4,.22,3,ALU,0,0,0,laptop);
box(4.15,.05,2.75,ALU_DARK,0,.13,0,laptop);
var keyMat=new THREE.MeshStandardMaterial({color:0x171a21,roughness:.55});
for(var r2=0;r2<5;r2++)for(var c2=0;c2<13;c2++)
box(.26,.045,.3,keyMat,-1.74+c2*.29,.18,-1.05+r2*.37,laptop);
box(1.5,.04,.85,new THREE.MeshStandardMaterial({color:0x9aa0ab,metalness:.7,roughness:.35}),0,.17,1.02,laptop);
var hinge=new THREE.Group();hinge.position.set(0,.1,-1.5);laptop.add(hinge);
box(4.4,3,.14,ALU,0,1.5,0,hinge);
function screenTexture(){
var c=document.createElement("canvas");c.width=1024;c.height=680;var g=c.getContext("2d");
var grad=g.createLinearGradient(0,0,1024,680);
grad.addColorStop(0,"#1b2a52");grad.addColorStop(.55,"#4a2a6e");grad.addColorStop(1,"#b8862f");
g.fillStyle=grad;g.fillRect(0,0,1024,680);
g.fillStyle="rgba(255,255,255,.14)";
for(var i=0;i<7;i++){g.beginPath();g.arc(140+i*130,560-(i%3)*90,60+(i%4)*26,0,7);g.fill();}
g.fillStyle="#f3d98b";g.textAlign="center";g.font="700 86px Georgia,serif";
g.fillText("TECHVAULT AI",512,320);
g.fillStyle="#ffffff";g.font="44px Georgia,serif";
g.fillText("Find the right technology",512,400);
return new THREE.CanvasTexture(c);}
var screen=new THREE.Mesh(new THREE.PlaneGeometry(4.05,2.68),
new THREE.MeshBasicMaterial({map:screenTexture()}));
screen.position.set(0,1.5,.09);hinge.add(screen);
var logo=new THREE.Mesh(new THREE.CircleGeometry(.34,32),GOLD_BRIGHT);
logo.position.set(0,1.5,-.09);logo.rotation.y=Math.PI;hinge.add(logo);
var parts=new THREE.Group();stage.add(parts);
function chipPart(x,y,z){
var g=new THREE.Group();g.position.set(x,y,z);
box(.95,.09,.95,new THREE.MeshStandardMaterial({color:0x14532d,roughness:.45}),0,0,0,g);
box(.55,.14,.55,new THREE.MeshStandardMaterial({color:0x22262f,metalness:.7,roughness:.3}),0,.1,0,g);
sign("M5","",.5,0,.19,0,0,g).rotation.x=-Math.PI/2;
for(var i=0;i<8;i++){box(.07,.03,.16,GOLD_BRIGHT,-.42+i*.12,.02,.52,g);box(.07,.03,.16,GOLD_BRIGHT,-.42+i*.12,.02,-.52,g);}
parts.add(g);return g;}
var chip=chipPart(-2.9,1.5,.6);
var battery=new THREE.Group();battery.position.set(2.9,.7,.9);
box(1.7,.16,1.05,new THREE.MeshStandardMaterial({color:0x23262e,roughness:.5}),0,0,0,battery);
box(1.5,.05,.2,GOLD_BRIGHT,0,.1,0,battery);parts.add(battery);
var fan=new THREE.Group();fan.position.set(2.8,2.1,-.7);
fan.add(new THREE.Mesh(new THREE.TorusGeometry(.55,.09,10,36),ALU_DARK));
var blades=new THREE.Group();fan.add(blades);
for(var bi=0;bi<7;bi++){var holder=new THREE.Group();holder.rotation.z=bi/7*Math.PI*2;
blades.add(holder);box(.16,.62,.04,ALU,0,.3,0,holder);}
parts.add(fan);
var ssd=new THREE.Group();ssd.position.set(-2.8,.5,-.8);
box(1.5,.07,.42,new THREE.MeshStandardMaterial({color:0x14532d,roughness:.45}),0,0,0,ssd);
box(.6,.1,.34,DARK,-.3,.05,0,ssd);parts.add(ssd);
var ram=new THREE.Group();ram.position.set(0,2.9,-1.1);
box(1.9,.07,.5,new THREE.MeshStandardMaterial({color:0x14532d,roughness:.45}),0,0,0,ram);
for(var ri=0;ri<4;ri++)box(.36,.1,.36,DARK,-.66+ri*.44,.06,0,ram);
parts.add(ram);
var partList=[chip,battery,fan,ssd,ram];
var partHome=partList.map(function(p){return p.position.clone();});

/* ===== ACT 4: orbit pedestal + earbuds case ===== */
var orbitStage=new THREE.Group();orbitStage.position.set(0,1.4,-52);scene.add(orbitStage);
cyl(2.5,2.9,.5,DARK,0,-1.9,0,orbitStage,48);
var oRing=new THREE.Mesh(new THREE.TorusGeometry(4.6,.045,10,90),GOLD_BRIGHT);
oRing.rotation.x=Math.PI/2.25;orbitStage.add(oRing);
var oRing2=new THREE.Mesh(new THREE.TorusGeometry(4.6,.03,10,90),
new THREE.MeshStandardMaterial({color:0xf3d98b,metalness:.8,roughness:.3,transparent:true,opacity:.55}));
oRing2.rotation.x=Math.PI/1.8;oRing2.rotation.y=.6;orbitStage.add(oRing2);
var caseG=new THREE.Group();orbitStage.add(caseG);
var WHITE=new THREE.MeshStandardMaterial({color:0xf5f6f8,metalness:.15,roughness:.25});
var caseBody=new THREE.Mesh(new THREE.SphereGeometry(1.05,36,26),WHITE);
caseBody.scale.set(1.18,.92,.72);caseBody.position.y=-.25;caseG.add(caseBody);
var caseLidHinge=new THREE.Group();caseLidHinge.position.set(0,.28,-.62);caseG.add(caseLidHinge);
var caseLid=new THREE.Mesh(new THREE.SphereGeometry(1.05,36,26),WHITE);
caseLid.scale.set(1.18,.62,.72);caseLid.position.set(0,.18,.62);caseLidHinge.add(caseLid);
function earbud(side){
var g=new THREE.Group();
g.add(new THREE.Mesh(new THREE.SphereGeometry(.34,24,18),WHITE));
var tip=new THREE.Mesh(new THREE.SphereGeometry(.17,18,14),
new THREE.MeshStandardMaterial({color:0xdfe3ea,roughness:.5}));
tip.position.set(side*.3,.08,.12);g.add(tip);
var stem=cyl(.085,.1,.85,WHITE,side*.08,-.55,0,g,14);stem.rotation.z=side*.18;
var dot=new THREE.Mesh(new THREE.SphereGeometry(.05,10,8),GOLD_BRIGHT);
dot.position.set(side*.16,-.95,.06);g.add(dot);
return g;}
var budL=earbud(-1),budR=earbud(1);
budL.position.set(-.48,.55,.1);budR.position.set(.48,.55,.1);
caseG.add(budL);caseG.add(budR);
var caseLight=new THREE.Mesh(new THREE.SphereGeometry(.07,12,10),
new THREE.MeshStandardMaterial({color:0x7dff9a,emissive:0x2fe05c,emissiveIntensity:2.2}));
caseLight.position.set(0,-.35,.78);caseG.add(caseLight);
var dustGeo=new THREE.BufferGeometry(),dustN=420,dustPos=new Float32Array(dustN*3);
for(var di=0;di<dustN;di++){dustPos[di*3]=(Math.random()-.5)*30;dustPos[di*3+1]=Math.random()*11;dustPos[di*3+2]=12-Math.random()*72;}
dustGeo.setAttribute("position",new THREE.BufferAttribute(dustPos,3));
var dust=new THREE.Points(dustGeo,new THREE.PointsMaterial({color:0xf3d98b,size:.07,transparent:true,opacity:.75}));
scene.add(dust);

/* ---------- scroll choreography ---------- */
var beats=[].slice.call(document.querySelectorAll(".vault-beat"));
var dots=[].slice.call(document.querySelectorAll(".vault-dot"));
var floorEl=document.querySelector(".vault-floor");
var STAGES=["THE ARRIVAL","THE GRAND MALL","THE LAPTOP FILM","THE ORBIT COLLECTION","THE COLLECTION"];
var camKeys=[
{ p:[0,3.4,17.5], l:[0,4.2,-2] },
{ p:[0,3.1,6.5],  l:[0,3.6,-8] },
{ p:[0,5.4,-11],  l:[0,3.2,-30] },
{ p:[5.5,4.6,-24.5], l:[0,2.8,-34] },
{ p:[-6,3.4,-27], l:[0,2.6,-34] },
{ p:[0,3.2,-43],  l:[0,1.8,-52] },
{ p:[0,4.4,-58],  l:[0,2.2,-70] }
];
function clamp01(v){return Math.max(0,Math.min(1,v));}
function smooth(v){v=clamp01(v);return v*v*(3-2*v);}
function seg(p,a,b){return smooth((p-a)/(b-a));}
function lerp(a,b,t){return a+(b-a)*t;}
var progress=0,target=0,mx=0,my=0;
function readScroll(){
var r=vault.getBoundingClientRect();
var total=vault.offsetHeight-innerHeight;
target=clamp01(-r.top/Math.max(1,total));}
addEventListener("scroll",readScroll,{passive:true});
addEventListener("pointermove",function(e){mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5;},{passive:true});
dots.forEach(function(d,i){d.addEventListener("click",function(){
var total=vault.offsetHeight-innerHeight;
scrollTo({top:vault.offsetTop+total*(i/(dots.length-1))*.98,behavior:reduced?"auto":"smooth"});});});
var tourBtn=document.getElementById("vaultTour"),touring=false;
function stopTour(){touring=false;if(tourBtn)tourBtn.textContent="▶ Slow Tour";}
if(tourBtn)tourBtn.addEventListener("click",function(){
touring=!touring;tourBtn.textContent=touring?"❚❚ Pause Tour":"▶ Slow Tour";});
addEventListener("wheel",stopTour,{passive:true});
addEventListener("touchmove",stopTour,{passive:true});
function resize(){
var w=canvas.clientWidth||innerWidth,h=canvas.clientHeight||innerHeight;
if(renderer)renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();}
addEventListener("resize",resize);resize();readScroll();progress=target;
var clock=new THREE.Clock(),visible=true;
if("IntersectionObserver" in window)new IntersectionObserver(function(es){visible=es[0].isIntersecting;},{threshold:0}).observe(vault);
var lookV=new THREE.Vector3();
function frame(){
requestAnimationFrame(frame);
var dt=Math.min(clock.getDelta(),.05),t=clock.elapsedTime;
if(touring&&!reduced){var total=vault.offsetHeight-innerHeight;
scrollTo(0,scrollY+total*dt/46);
if(progress>.985)stopTour();}
progress+=(target-progress)*(reduced?1:Math.min(1,dt*5));
var p=progress;
var fk=p*(camKeys.length-1),ki=Math.min(camKeys.length-2,Math.floor(fk)),kt=smooth(fk-ki);
var A=camKeys[ki],B=camKeys[ki+1];
camera.position.set(lerp(A.p[0],B.p[0],kt)+mx*1.1,lerp(A.p[1],B.p[1],kt)-my*.7,lerp(A.p[2],B.p[2],kt));
lookV.set(lerp(A.l[0],B.l[0],kt),lerp(A.l[1],B.l[1],kt),lerp(A.l[2],B.l[2],kt));
camera.lookAt(lookV);
var doorOpen=seg(p,.1,.24);
doorL.position.x=-.98-doorOpen*1.75;doorR.position.x=.98+doorOpen*1.75;
doorL.rotation.y=doorOpen*.5;doorR.rotation.y=-doorOpen*.5;
shoppers.forEach(function(g){var u=g.userData;
var a=t*.14*u.speed*u.dir+u.phase;
g.position.set(Math.cos(a)*u.radius,Math.abs(Math.sin(t*4.4*u.speed+u.phase))*.05,-16+Math.sin(a)*u.radius*.82);
g.rotation.y=Math.atan2(Math.cos(a)*u.dir,-Math.sin(a)*u.dir)+(u.dir>0?0:Math.PI);
var sw=reduced?0:Math.sin(t*4.4*u.speed+u.phase)*.55;
u.legL.rotation.x=sw;u.legR.rotation.x=-sw;
u.armL.rotation.x=-sw*.8;u.armR.rotation.x=sw*.35;
u.bag.position.y=.72+Math.sin(t*4.4*u.speed+u.phase)*.04;});
chandeliers.forEach(function(ch,i){ch.rotation.y=reduced?0:Math.sin(t*.3+i)*.05;});
jet.scale.y=1+(reduced?0:Math.sin(t*3.2)*.12);
var lidOpen=seg(p,.4,.52),flip=seg(p,.52,.63),boom=seg(p,.6,.7)*(1-seg(p,.72,.8));
hinge.rotation.x=lerp(-1.52,-.32,lidOpen);
laptop.rotation.y=lerp(-.5,.65,seg(p,.38,.66))+(reduced?0:Math.sin(t*.5)*.05);
laptop.rotation.x=Math.sin(flip*Math.PI)*.85;
laptop.position.y=Math.sin(flip*Math.PI)*.9-boom*.4;
laptop.rotation.z=Math.sin(flip*Math.PI)*.22;
parts.visible=boom>.02;
partList.forEach(function(part,i){
part.position.copy(partHome[i]).multiplyScalar(.25+boom*1.05);
part.position.y=partHome[i].y*boom+Math.sin(t*1.4+i*1.7)*.09*boom;
part.rotation.y=t*.7*(i%2?1:-1)*boom;part.rotation.x=Math.sin(t*.9+i)*.35*boom;});
blades.rotation.z-=dt*14*boom;
stage.rotation.y=lerp(.25,-.2,seg(p,.38,.8));
var caseOpen=seg(p,.78,.88);
caseLidHinge.rotation.x=-caseOpen*1.85;
budL.position.y=.55+caseOpen*1.15+(reduced?0:Math.sin(t*1.6)*.08);
budR.position.y=.55+caseOpen*1.15+(reduced?0:Math.cos(t*1.6)*.08);
budL.rotation.y=t*.8;budR.rotation.y=-t*.8;
caseG.rotation.y=reduced?0:Math.sin(t*.45)*.35;
oRing.rotation.z=t*.25;oRing2.rotation.z=-t*.18;
dust.rotation.y=t*.012;
var stageIdx=Math.min(4,Math.floor(p*5.0001));
beats.forEach(function(b,i){b.classList.toggle("on",i===stageIdx);});
dots.forEach(function(d,i){d.classList.toggle("on",i===stageIdx);});
if(floorEl)floorEl.textContent=STAGES[stageIdx];
/* ALL products orbit: ring 0 Amazon, ring 1 AliExpress, ring 2 AI tools */
var orbitOn=p>.76&&p<.985;
orbitEl.classList.toggle("on",orbitOn);
if(!orbitOn)card.classList.remove("on");
if(orbitOn){
var W=innerWidth,H=innerHeight;
var rings=[{rx:Math.min(W*.29,320),ry:Math.min(H*.195,185),sp:.30},
{rx:Math.min(W*.395,465),ry:Math.min(H*.285,268),sp:-.21},
{rx:Math.min(W*.465,555),ry:Math.min(H*.37,340),sp:.145}];
var counts=[13,12,11],seen=[0,0,0];
chips.forEach(function(chipEl,i){
var pr=PRODUCTS[i],R=rings[pr.ring],k=seen[pr.ring]++;
var a=t*R.sp+k/counts[pr.ring]*Math.PI*2+pr.ring*.7;
var depth=(Math.sin(a)+1)/2;
var s=(.66+depth*.4)*(pr.ring===0?1:pr.ring===1?.88:.78);
chipEl.style.transform="translate("+(Math.cos(a)*R.rx)+"px,"+(Math.sin(a)*R.ry)+"px) scale("+s+")";
chipEl.style.zIndex=String(2+Math.round(depth*8)+pr.ring);
chipEl.style.opacity=String(.5+depth*.5);});}
if(renderer&&visible)renderer.render(scene,camera);
}
frame();
})();
