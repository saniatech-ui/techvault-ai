/* TechVault AI — Draftly-style cinematic film scroll.
   Photoreal frames crossfade + slow camera push/pan locked to scroll
   (frame-playback feel, no WebGL). All 38 products orbit in scene 4;
   click = price + use + affiliate link. Shop logic in script.js untouched. */
(function(){
"use strict";
var reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;
var film=document.querySelector(".film"); if(!film)return;
var PRODUCTS=[{"name": "Apple MacBook Air M5", "price": "Check latest price", "ring": 0, "store": "Amazon", "url": "https://www.amazon.com/dp/B0GR1JTFP8?tag=saniasarwar-20", "use": "Students, developers, and professionals who need a light, quiet, reliable laptop for everyday work and moderate multitasking.", "img": "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&q=80&auto=format&fit=crop", "note": "final price on Amazon"}, {"name": "Sony WH-1000XM5", "price": "Check latest price", "ring": 0, "store": "Amazon", "url": "https://www.amazon.com/dp/B09Y2MYL5C?tag=saniasarwar-20", "use": "Commuters, students, and remote workers who want effective noise cancellation and long battery life from a single pair of headphones.", "img": "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=400&q=80&auto=format&fit=crop", "note": "final price on Amazon"}, {"name": "Keychron K8 Pro", "price": "Check latest price", "ring": 0, "store": "Amazon", "url": "https://www.amazon.com/dp/B09TRW9W3S?tag=saniasarwar-20", "use": "Developers, writers, and keyboard enthusiasts who want a hot-swappable mechanical keyboard with programmable firmware.", "img": "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400&q=80&auto=format&fit=crop", "note": "final price on Amazon"}, {"name": "Logitech MX Master 4", "price": "Check latest price", "ring": 0, "store": "Amazon", "url": "https://www.amazon.com/dp/B0FC5SJNQX?tag=saniasarwar-20", "use": "Developers, designers, and office workers who want the most advanced, feature-rich productivity mouse available.", "img": "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&q=80&auto=format&fit=crop", "note": "final price on Amazon"}, {"name": "Dell 27 S2725QC 4K Monitor", "price": "Check latest price", "ring": 0, "store": "Amazon", "url": "https://www.amazon.com/dp/B0F1GFD44G?tag=saniasarwar-20", "use": "Professionals and gamers who want a sharp, smooth 4K display with USB-C connectivity without breaking the bank.", "img": "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=400&q=80&auto=format&fit=crop", "note": "final price on Amazon"}, {"name": "ASUS ROG Zephyrus G14 AI Gaming", "price": "Check latest price", "ring": 0, "store": "Amazon", "url": "https://www.amazon.com/dp/B0HKS9ZF98?tag=saniasarwar-20", "use": "Gamers, AI enthusiasts, and creators who want strong performance in a 14-inch chassis and can accept higher fan noise under load.", "img": "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=400&q=80&auto=format&fit=crop", "note": "final price on Amazon"}, {"name": "Apple AirTag (2nd Generation)", "price": "Check latest price", "ring": 0, "store": "Amazon", "url": "https://www.amazon.com/dp/B0GJTFXNRX?tag=saniasarwar-20", "use": "iPhone owners who regularly misplace keys, bags, or luggage and want a simple way to find them.", "img": "https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?w=400&q=80&auto=format&fit=crop", "note": "final price on Amazon"}, {"name": "Apple EarPods (USB-C)", "price": "Check latest price", "ring": 0, "store": "Amazon", "url": "https://www.amazon.com/dp/B0DCH8VDXF?tag=saniasarwar-20", "use": "Students and everyday listeners who want a cheap, reliable backup pair of earbuds for calls, classes, and music.", "img": "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400&q=80&auto=format&fit=crop", "note": "final price on Amazon"}, {"name": "Amazon Fire TV Stick HD (Newest Model)", "price": "Check latest price", "ring": 0, "store": "Amazon", "url": "https://www.amazon.com/dp/B0DJGDC3BD?tag=saniasarwar-20", "use": "Anyone with an older or non-smart TV who wants streaming apps and voice search without buying a new TV.", "img": "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=400&q=80&auto=format&fit=crop", "note": "final price on Amazon"}, {"name": "Apple AirPods Pro 3", "price": "Check latest price", "ring": 0, "store": "Amazon", "url": "https://www.amazon.com/dp/B0FQFB8FMG?tag=saniasarwar-20", "use": "iPhone users, commuters, and frequent travellers who want top noise cancellation plus health and translation extras.", "img": "https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?w=400&q=80&auto=format&fit=crop", "note": "final price on Amazon"}, {"name": "Amazon Echo Dot (5th Gen)", "price": "Check latest price", "ring": 0, "store": "Amazon", "url": "https://www.amazon.com/dp/B09B8V1LZ3?tag=saniasarwar-20", "use": "Bedrooms, kitchens, and offices that want voice control for music, timers, and smart lights.", "img": "https://images.unsplash.com/photo-1512446816042-444d641267d4?w=400&q=80&auto=format&fit=crop", "note": "final price on Amazon"}, {"name": "Beats Solo 4", "price": "Check latest price", "ring": 0, "store": "Amazon", "url": "https://www.amazon.com/dp/B0CZPLV566?tag=saniasarwar-20", "use": "Commuters and students who want very long battery life and easy pairing on both iPhone and Android.", "img": "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&q=80&auto=format&fit=crop", "note": "final price on Amazon"}, {"name": "Apple iPad 11-inch (A16)", "price": "Check latest price", "ring": 0, "store": "Amazon", "url": "https://www.amazon.com/dp/B0DZ77D5HL?tag=saniasarwar-20", "use": "Students and families who want one reliable tablet for study, video calls, streaming, and everyday apps.", "img": "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400&q=80&auto=format&fit=crop", "note": "final price on Amazon"}, {"name": "Kasa Smart Plug Mini EP10", "price": "Check latest price", "ring": 0, "store": "Amazon", "url": "https://www.amazon.com/dp/B091699Z3W?tag=saniasarwar-20", "use": "Students and renters who want a desk lamp, fan or holiday lights on a schedule or voice control without smart bulbs. Drawback: 2.4 GHz Wi-Fi only, no energy monitoring.", "img": "images/kasa-smart-plug-ep10.webp", "note": "final price on Amazon"},{"name": "Life360 Tile Mate (2024)", "price": "Check latest price", "ring": 0, "store": "Amazon", "url": "https://www.amazon.com/dp/B0D63657GY?tag=saniasarwar-20", "use": "Students and Android users who lose keys or bags. Drawback: sealed battery, replaced whole after about 3 years; Bluetooth only, no GPS.", "img": "images/life360-tile-mate-2024.webp", "note": "Smart Devices"},{"name": "Anker 20W USB-C Charger Block with Cable", "price": "Check latest price", "ring": 0, "store": "Amazon", "url": "https://www.amazon.com/dp/B0CDL3QHS5?tag=saniasarwar-20", "use": "Students who want a cheap spare fast charger for desk or bag, cable included. Drawback: one port only, 20W will not fast-charge a laptop.", "img": "images/anker-20w-usbc-charger.webp", "note": "final price on Amazon"},{"name": "Logitech M240 Silent Bluetooth Mouse", "price": "Check latest price", "ring": 0, "store": "Amazon", "url": "https://www.amazon.com/dp/B0BXNQK9CM?tag=saniasarwar-20", "use": "Students who want a quiet cheap Bluetooth mouse for library and shared rooms. Drawback: compact size can cramp large hands; single device only.", "img": "images/logitech-m240-silent-mouse.webp", "note": "final price on Amazon"}, {"name": "Amazon Echo Spot (2024)", "price": "Check latest price", "ring": 0, "store": "Amazon", "url": "https://www.amazon.com/dp/B0BFC7WQ6R?tag=saniasarwar-20", "use": "Students who want a smart alarm clock with Alexa for wake-up routines, timers and voice control. Drawback: no camera, so no video calls or streaming.", "img": "images/amazon-echo-spot-2024.webp", "note": "final price on Amazon"}, {"name": "Folding Adjustable Aluminum Laptop Stand", "price": "Rs. 3,245", "ring": 1, "store": "AliExpress", "url": "https://s.click.aliexpress.com/e/_c3Uq9viZ", "use": "Raises your laptop screen for a more comfortable viewing angle; folds flat for storage and travel.", "img": "https://ae01.alicdn.com/kf/H8d8d960f5dab4a5aa71bbff83300831bp/Aluminum-Alloy-Laptop-Holder-Stand-Adjustable-Foldable-Portable-for-Notebook-Computer-Bracket-Lifting-Cooling-Holder-Non.jpg", "note": "price checked 2 Jan 2027, may change"}, {"name": "USB-C Hub 7-in-1 with 4K HDMI", "price": "Rs. 1,099", "ring": 1, "store": "AliExpress", "url": "https://s.click.aliexpress.com/e/_c3YGJcTn", "use": "Adds ports and 4K HDMI output to a USB-C laptop from a single connection.", "img": "https://ae-pic-a1.aliexpress-media.com/kf/S08f2141d5b07423fabec5516ecc9e044e.jpg", "note": "price checked 2 Jan 2027, may change"}, {"name": "Gradient Side-Print PBT Keycaps Full Set", "price": "Rs. 4,078", "ring": 1, "store": "AliExpress", "url": "https://s.click.aliexpress.com/e/_c2yVji6H", "use": "A full PBT keycap set with gradient colouring and side-printed legends.", "img": "https://ae-pic-a1.aliexpress-media.com/kf/S0ca3175be59a4007adead263bc6bc094n.jpg", "note": "price checked 2 Jan 2027, may change"}, {"name": "50cm Monitor Light Bar", "price": "Rs. 6,632", "ring": 1, "store": "AliExpress", "url": "https://s.click.aliexpress.com/e/_c3xz3qPf", "use": "A 50cm light bar that sits above the monitor to light the desk area.", "img": "https://ae-pic-a1.aliexpress-media.com/kf/S4e9b96bce06d4eddb0d0a6a24b67f036n.jpg", "note": "price checked 2 Jan 2027, may change"}, {"name": "USB Cable Storage Organizer Box", "price": "Rs. 1,847", "ring": 1, "store": "AliExpress", "url": "https://s.click.aliexpress.com/e/_c3DJitOt", "use": "A storage box for keeping charging cables and small accessories tidy.", "img": "https://ae04.alicdn.com/kf/Hd8d837a4de9e4804a094cd5285db46c38.jpg", "note": "price checked 2 Jan 2027, may change"}, {"name": "Wireless Bluetooth Mouse with Display", "price": "Rs. 4,408", "ring": 1, "store": "AliExpress", "url": "https://s.click.aliexpress.com/e/_c3JdUU7J", "use": "A wireless Bluetooth mouse with a built-in display.", "img": "https://ae01.alicdn.com/kf/Sef21d6601eed4f7d997122f272f11c79L.jpg", "note": "price checked 2 Jan 2027, may change"}, {"name": "UGREEN 65W GaN Fast Charger", "price": "Rs. 8,385", "ring": 1, "store": "AliExpress", "url": "https://s.click.aliexpress.com/e/_c4dJEgV7", "use": "A compact 65W GaN charger for fast charging laptops, phones and tablets over USB-C.", "img": "https://ae-pic-a1.aliexpress-media.com/kf/S2d83bd65792d42f5a7eb5f4bf325093ez.jpg", "note": "price checked 2 Jan 2027, may change"}, {"name": "JASTER 2-in-1 USB Flash Drive 128GB", "price": "Rs. 4,140", "ring": 1, "store": "AliExpress", "url": "https://s.click.aliexpress.com/e/_c31QU2hL", "use": "A 128GB flash drive with USB and USB-C connectors for moving files between devices.", "img": "https://ae01.alicdn.com/kf/Se92795ea8de24760bdbe8985f475aa5bA.jpg", "note": "price checked 2 Jan 2027, may change"}, {"name": "Waterproof Bluetooth Speaker", "price": "Rs. 1,448", "ring": 1, "store": "AliExpress", "url": "https://s.click.aliexpress.com/e/_c32NSZAt", "use": "A portable waterproof Bluetooth speaker for desk, bathroom or outdoor listening.", "img": "https://ae01.alicdn.com/kf/S0ee58ed7bf764ca986d1ac8fd8a310f9Q.jpg", "note": "price checked 2 Jan 2027, may change"}, {"name": "NexusClick Wireless Gaming Mouse", "price": "Rs. 4,704", "ring": 1, "store": "AliExpress", "url": "https://s.click.aliexpress.com/e/_c3JIoxe1", "use": "A lightweight wireless gaming mouse with RGB lighting and adjustable DPI.", "img": "https://ae-pic-a1.aliexpress-media.com/kf/Saba936fbd8da4b2db41dc923b65beab0V.jpeg", "note": "price checked 2 Jan 2027, may change"}, {"name": "Lenovo LP75 Wireless Earbuds", "price": "Rs. 4,795", "ring": 1, "store": "AliExpress", "url": "https://s.click.aliexpress.com/e/_c3iJ9GwN", "use": "Bluetooth 5.3 wireless earbuds with LED power display and built-in microphones.", "img": "https://ae-pic-a1.aliexpress-media.com/kf/S69314da165114ce2b8c11234aeb02395C.png", "note": "price checked 2 Jan 2027, may change"}, {"name": "Baseus 45W Mini Power Bank 10000mAh", "price": "Rs. 10,921", "ring": 1, "store": "AliExpress", "url": "https://s.click.aliexpress.com/e/_c3gz2RzR", "use": "A pocket-sized 10000mAh power bank with built-in USB-C cable and 45W fast charging.", "img": "https://ae-pic-a1.aliexpress-media.com/kf/S3f2f7fdbbb044527a7a69ad9d1ee73abv.jpg", "note": "price checked 2 Jan 2027, may change"}, {"name": "ChatGPT", "price": "Freemium", "ring": 2, "store": "AI Tool", "url": "https://chat.openai.com", "use": "Conversational AI assistant for writing, brainstorming, coding help, and general Q&A.", "img": "", "note": "AI Chatbots"}, {"name": "Claude", "price": "Freemium", "ring": 2, "store": "AI Tool", "url": "https://claude.ai", "use": "Conversational AI assistant focused on long-context reasoning, writing, and document analysis.", "img": "", "note": "AI Chatbots"}, {"name": "Gemini", "price": "Freemium", "ring": 2, "store": "AI Tool", "url": "https://gemini.google.com", "use": "Google\u2019s multimodal AI assistant integrated across Google services and available standalone.", "img": "", "note": "AI Chatbots"}, {"name": "GitHub Copilot", "price": "Paid", "ring": 2, "store": "AI Tool", "url": "https://github.com/features/copilot", "use": "AI pair programmer that suggests code completions and chat-based answers inside your IDE.", "img": "", "note": "AI Coding"}, {"name": "Cursor", "price": "Freemium", "ring": 2, "store": "AI Tool", "url": "https://cursor.com", "use": "AI-first code editor with codebase awareness, inline edits, and chat built into the editor.", "img": "", "note": "AI Coding"}, {"name": "Midjourney", "price": "Paid", "ring": 2, "store": "AI Tool", "url": "https://www.midjourney.com", "use": "AI image generation service known for its distinctive visual style and Discord-based workflow.", "img": "", "note": "AI Image Generation"}, {"name": "Runway", "price": "Freemium", "ring": 2, "store": "AI Tool", "url": "https://runwayml.com", "use": "AI video generation and editing platform for short clips, motion, and visual effects.", "img": "", "note": "AI Video Generation"}, {"name": "Grammarly", "price": "Freemium", "ring": 2, "store": "AI Tool", "url": "https://www.grammarly.com", "use": "AI writing assistant for grammar, clarity, tone, and style across documents and apps.", "img": "", "note": "AI Writing"}, {"name": "Perplexity", "price": "Freemium", "ring": 2, "store": "AI Tool", "url": "https://www.perplexity.ai", "use": "AI research assistant that answers questions with citations and live web sources.", "img": "", "note": "AI Research"}, {"name": "Zapier", "price": "Freemium", "ring": 2, "store": "AI Tool", "url": "https://zapier.com", "use": "No-code automation platform that connects thousands of apps with AI-assisted workflow steps.", "img": "", "note": "AI Automation"}, {"name": "ElevenLabs", "price": "Freemium", "ring": 2, "store": "AI Tool", "url": "https://try.elevenlabs.io/mtzn3oldtgoq", "use": "AI voice platform for lifelike text-to-speech, voice cloning, dubbing, and audiobooks in 90+ languages.", "img": "", "note": "AI Voice & Audio"}];

/* chrome: progress, marquee, reveal, tilt */
var bar=document.createElement("div");bar.id="filmProgress";document.body.appendChild(bar);
addEventListener("scroll",function(){var h=document.documentElement;bar.style.width=(h.scrollTop/Math.max(1,h.scrollHeight-h.clientHeight)*100)+"%";},{passive:true});
var hero=document.querySelector(".hero");
if(hero){var m=document.createElement("div");m.className="lux-marquee";m.setAttribute("aria-hidden","true");
var t="WELCOME TO THE VAULT \u2726 AMAZON FINDS \u2726 ALIEXPRESS BUDGET PICKS \u2726 AI TOOLS \u2726 BUYING GUIDES \u2726 COMPARE BEFORE YOU BUY \u2726 NO PAID RANKINGS \u2726 ";
m.innerHTML="<div>"+t+t+"</div>";hero.after(m);}
if("IntersectionObserver" in window&&!reduced){
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("lux-in");io.unobserve(e.target);}});},{rootMargin:"0px 0px 120px 0px"});
var watch=function(){document.querySelectorAll(".section-head,.product-card,.ali-card,.ai-tool-card,.category-card,.guide-card,.bundle-card,.trust-item").forEach(function(el){if(!el.classList.contains("lux-reveal")){el.classList.add("lux-reveal");io.observe(el);}});};
watch();var mo=new MutationObserver(function(){watch();});["productGrid","aiToolsGrid"].forEach(function(id){var el=document.getElementById(id);if(el)mo.observe(el,{childList:true});});setTimeout(function(){mo.disconnect();},20000);}
if(matchMedia("(pointer:fine)").matches&&!reduced){
var tiltTick=false;document.addEventListener("pointermove",function(e){if(tiltTick)return;tiltTick=true;requestAnimationFrame(function(){tiltTick=false;var c=e.target.closest&&e.target.closest(".product-card,.ali-card,.ai-tool-card,.category-card,.guide-card,.bundle-card");if(!c)return;
var r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
c.style.transform="perspective(900px) rotateY("+(x*7)+"deg) rotateX("+(-y*7)+"deg) translateY(-4px)";});},{passive:true});
document.addEventListener("pointerout",function(e){var c=e.target.closest&&e.target.closest(".product-card,.ali-card,.ai-tool-card,.category-card,.guide-card,.bundle-card");if(c)c.style.transform="";});}

/* orbit chips */
var orbit=document.getElementById("filmOrbit"),card=document.getElementById("filmCard");
var chips=PRODUCTS.map(function(p,i){
 var b=document.createElement("button");b.type="button";b.className="film-chip";
 b.setAttribute("aria-label",p.name+", "+p.price);
 b.innerHTML=(p.img?'<img loading="lazy" decoding="async" fetchpriority="low" width="30" height="30" alt="" onerror="this.remove()" src="'+p.img+'">':'<span class="ai">'+p.name.charAt(0)+'</span>')+
   '<span class="nm">'+p.name+'</span><span class="p">'+p.price+'</span>';
 b.addEventListener("click",function(){openCard(p);});
 orbit.appendChild(b);return {el:b,p:p,ring:p.ring,idx:i};
});
function openCard(p){
 card.innerHTML=(p.img?'<img alt="" onerror="this.remove()" src="'+p.img+'">':'')+
  '<h3>'+p.name+'</h3><div class="price">'+p.price+' <span style="font-size:13px;color:#fff9">\u00b7 '+p.store+'</span></div>'+
  '<p class="use">'+p.use+'</p><div class="note">'+p.note+'</div>'+
  '<div class="row"><a class="open-btn" target="_blank" rel="noopener sponsored" href="'+p.url+'">Open on '+p.store+'</a>'+
  '<button type="button" class="close-btn">Close</button></div>';
 card.classList.add("open");
 card.querySelector(".close-btn").addEventListener("click",function(){card.classList.remove("open");});
 if(window.gtag)gtag("event","film_product_open",{item_name:p.name,retailer:p.store});
}


/* one-by-one spotlight: each product takes the centre in turn */
var spot=document.getElementById("filmSpot"),spotIdx=-1,spotStart=0;
function updateSpot(now,oo){
 if(!spot)return;
 var live=oo>.6;
 spot.classList.toggle("live",live);
 if(!live){spotIdx=-1;return;}
 if(spotIdx<0){spotStart=now;spotIdx=0;showSpot();}
 else if(now-spotStart>2600&&!reduced){spotStart=now;spotIdx=(spotIdx+1)%PRODUCTS.length;showSpot();}
}
function showSpot(){
 var p=PRODUCTS[spotIdx];
 spot.innerHTML=(p.img?'<img alt="" onerror="this.outerHTML=\'<span class=&quot;ai&quot;>'+p.name.charAt(0)+'</span>\'" src="'+p.img+'">':'<span class="ai">'+p.name.charAt(0)+'</span>')+
  '<span class="tag">'+(spotIdx+1)+' / '+PRODUCTS.length+' \u00b7 '+p.store+'</span><span class="nm">'+p.name+'</span><span class="p">'+p.price+'</span><span class="tap">Tap to see price &amp; use</span>';
 spot.setAttribute("aria-label",p.name+", "+p.price+". Tap for details");
 chips.forEach(function(c,i){c.el.classList.toggle("spot-on",i===spotIdx);});
}
if(spot)spot.addEventListener("click",function(){if(spotIdx>=0)openCard(PRODUCTS[spotIdx]);});
/* moving technology background: cyan circuit light trails on canvas */
var tech=document.getElementById("filmTech");
if(tech&&!reduced){
 var tx=tech.getContext("2d"),trails=[];
 function sizeTech(){tech.width=Math.min(1280,innerWidth);tech.height=Math.min(800,innerHeight);}
 sizeTech();addEventListener("resize",sizeTech);
 for(var ti=0;ti<16;ti++)trails.push({x:Math.random(),y:Math.random(),s:.0006+Math.random()*.0018,l:.03+Math.random()*.09,h:Math.random()<.22});
 (function drawTech(now){
   requestAnimationFrame(drawTech);
   if(document.hidden||!window.__filmVisible||now-(drawTech.last||0)<33)return;drawTech.last=now;
   var W=tech.width,H=tech.height;tx.clearRect(0,0,W,H);
   trails.forEach(function(t){
     t.x+=t.s; if(t.x-t.l>1){t.x=-t.l;t.y=Math.random();}
     var y=t.y*H+Math.sin(now/1400+t.y*20)*6;
     var g=tx.createLinearGradient((t.x-t.l)*W,y,t.x*W,y);
     var col=t.h?"243,210,122":"56,189,248";
     g.addColorStop(0,"rgba("+col+",0)");g.addColorStop(1,"rgba("+col+",.55)");
     tx.strokeStyle=g;tx.lineWidth=t.h?2:1.4;tx.beginPath();
     tx.moveTo((t.x-t.l)*W,y);tx.lineTo(t.x*W,y);tx.stroke();
     tx.fillStyle="rgba("+col+",.9)";tx.beginPath();tx.arc(t.x*W,y,2,0,7);tx.fill();
   });
 })(0);
}

/* film engine */
var frames=[].slice.call(document.querySelectorAll(".film-frame"));
var beats=[].slice.call(document.querySelectorAll(".film-beat"));
var dots=[].slice.call(document.querySelectorAll(".film-dot"));
var floorEl=document.querySelector(".film-floor");
var FLOORS=["THE STOREFRONT","INSIDE THE STORE","THE LAPTOP FILM","PRODUCTS ORBITING","AT THE COUNTER"];
/* scene windows in scroll progress: [fadeInStart, full, fadeOutStart, out] */
var SC=[[0,0,.16,.24],[.16,.24,.40,.48],[.40,.48,.62,.70],[.62,.70,.88,.96],[.88,.96,1.01,1.02]];
var BEAT=[[0,.05,.13,.19],[.21,.27,.36,.42],[.45,.51,.58,.64],[.67,.73,.82,.88],[.90,.95,1.01,1.02]];
function clamp(v,a,b){return Math.max(a,Math.min(b,v));}
function seg(p,a,b){return clamp((p-a)/Math.max(.0001,b-a),0,1);}
function ease(t){return t*t*(3-2*t);}
var target=0,cur=0,mx=0,my=0,tmx=0,tmy=0;
addEventListener("pointermove",function(e){tmx=e.clientX/innerWidth-.5;tmy=e.clientY/innerHeight-.5;},{passive:true});
function progress(){var r=film.getBoundingClientRect();var total=film.offsetHeight-innerHeight;return clamp(-r.top/Math.max(1,total),0,1);}
var ringCounts=[0,0,0];chips.forEach(function(c){c.slot=ringCounts[c.ring]++;});
window.__filmVisible=true;
if("IntersectionObserver" in window){new IntersectionObserver(function(es){window.__filmVisible=es[0].isIntersecting;if(!window.__filmVisible){frames.forEach(function(f){if(f.tagName==="VIDEO"&&!f.paused)f.pause();});}},{rootMargin:"120px"}).observe(film);}
function render(now){
 requestAnimationFrame(render);
 if(document.hidden||!window.__filmVisible)return;
 target=progress();
 if(Math.abs(target-cur)>.25)cur=target;else cur+=(target-cur)*(reduced?1:.075);
 mx+=(tmx-mx)*.04;my+=(tmy-my)*.04;
 var p=cur;
 frames.forEach(function(f,i){
   var s=SC[i],op=ease(seg(p,s[0],s[1]))*(1-ease(seg(p,s[2],s[3])));
   if(i===0)op=1-ease(seg(p,s[2],s[3]));
   var local=seg(p,s[0],s[3]);
   var scale=1.07-local*.05;
   var panX=(i%2? -1:1)*(local-.5)*3.2 + mx*-1.4;
   var panY=(local-.5)*-2.0 + my*-1.0;
   f.style.opacity=op.toFixed(3);
   if(f.tagName==="VIDEO"&&!reduced){
     if(op>.02){ if(!f.src&&f.dataset.src){f.src=f.dataset.src;}
       if(f.paused&&f.readyState>=2){var pr=f.play();if(pr&&pr.catch)pr.catch(function(){});} }
     else if(!f.paused){f.pause();}
   }
   f.style.transform="scale("+scale.toFixed(4)+") translate("+panX.toFixed(2)+"%, "+panY.toFixed(2)+"%)";
   f.style.zIndex=i;
 });
 beats.forEach(function(b,i){
   var s=BEAT[i],op=ease(seg(p,s[0],s[1]))*(1-ease(seg(p,s[2],s[3])));
   if(i===0)op=1-ease(seg(p,s[2],s[3]));
   b.style.opacity=op.toFixed(3);
   b.style.transform="translateY("+((1-op)*26).toFixed(1)+"px)";
 });
 var scene=p<.20?0:p<.44?1:p<.66?2:p<.92?3:4;
 dots.forEach(function(d,i){d.classList.toggle("on",i===scene);});
 if(floorEl&&floorEl.textContent!==FLOORS[scene])floorEl.textContent=FLOORS[scene];
 /* orbit */
 var oo=ease(seg(p,.68,.76))*(1-ease(seg(p,.90,.97)));
 orbit.style.opacity=oo.toFixed(3);
 orbit.classList.toggle("live",oo>.55);
 if(oo>.55&&!orbit.dataset.since)orbit.dataset.since=now;
 if(oo<.2)delete orbit.dataset.since;
 updateSpot(now,oo);
 if(oo>.01){
   var W=innerWidth,H=innerHeight,mobile=W<640;
   var radii=mobile?[[.30,.20],[.42,.30],[.52,.40]]:[[.26,.30],[.36,.40],[.46,.50]];
   var speeds=[.000045,-.000032,.000024];
   var revealT=orbit.dataset.since? (now-(+orbit.dataset.since))/1000 : 99;
   chips.forEach(function(c){
     var born=reduced?1:clamp((revealT-c.idx*0.09)/0.5,0,1);
     c.born=ease(born);
     var n=ringCounts[c.ring];
     var a=(c.slot/n)*Math.PI*2 + now*speeds[c.ring] + p*2.2;
     var rx=radii[c.ring][0]*W, ry=radii[c.ring][1]*H;
     var x=Math.cos(a)*rx, y=Math.sin(a)*ry;
     var depth=(.72+.28*((Math.sin(a)+1)/2))*(0.4+0.6*c.born);
     c.el.style.transform="translate(-50%,-50%) translate("+x.toFixed(1)+"px,"+y.toFixed(1)+"px) scale("+depth.toFixed(3)+")";
     c.el.style.opacity=(oo*c.born*(.45+.55*depth)).toFixed(3);
     c.el.style.zIndex=Math.round(depth*100);
   });
 }
}
requestAnimationFrame(render);
/* preload remaining frames after first paint */
addEventListener("load",function(){var pre=function(){if(navigator.connection&&navigator.connection.saveData)return;var f=frames[1];if(f&&f.dataset.src&&!f.src){f.preload="metadata";f.src=f.dataset.src;}};if("requestIdleCallback" in window)requestIdleCallback(pre,{timeout:4000});else setTimeout(pre,2500);});
/* dots jump + slow tour */
dots.forEach(function(d,i){d.addEventListener("click",function(){
 var total=film.offsetHeight-innerHeight,top=film.offsetTop+[.02,.30,.54,.78,.97][i]*total;
 scrollTo({top:top,behavior:reduced?"auto":"smooth"});});});
var tourBtn=document.getElementById("filmTour"),touring=false,tourRAF=null;
function stopTour(){touring=false;if(tourRAF)cancelAnimationFrame(tourRAF);if(tourBtn)tourBtn.textContent="\u25b6 Slow Tour";}
if(tourBtn)tourBtn.addEventListener("click",function(){
 if(touring){stopTour();return;}
 touring=true;tourBtn.textContent="\u275a\u275a Pause";
 var total=film.offsetHeight-innerHeight,end=film.offsetTop+total,startY=scrollY,startT=performance.now();
 var dur=Math.max(12000,(end-startY)/total*52000);
 (function step(now){if(!touring)return;var t=clamp((now-startT)/dur,0,1);
   scrollTo(0,startY+(end-startY)*t);
   if(t<1)tourRAF=requestAnimationFrame(step);else stopTour();})(startT);
});
["wheel","touchstart"].forEach(function(ev){addEventListener(ev,function(){if(touring)stopTour();},{passive:true});});
})();

/* v11 spotlight hover + reveal stagger (lightweight, rAF-throttled) */
(function(){var tick=false;document.addEventListener('pointermove',function(e){if(tick)return;tick=true;requestAnimationFrame(function(){tick=false;var c=e.target.closest&&e.target.closest('.product-card,.ali-card,.ai-tool-card,.bundle-card,.category-card,.guide-card');if(!c)return;var r=c.getBoundingClientRect();c.style.setProperty('--mx',((e.clientX-r.left)/r.width*100)+'%');c.style.setProperty('--my',((e.clientY-r.top)/r.height*100)+'%');});},{passive:true});
document.querySelectorAll('.product-grid,.category-grid,.bundles-grid,.ai-tools-grid').forEach(function(g){[...g.children].forEach(function(el,i){el.style.setProperty('--d',i%6);});});})();
