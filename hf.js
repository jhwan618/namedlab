/* NAMED Lab — Hanbat Friends (국립한밭대 캐릭터 하니·바티·나니·유티)
   A: strip standing on the footer · C: Join us welcome row · D: occasional walker */
(function(){
"use strict";
var V="20261223";
var F=[
 {id:"hani",n:"Hani",ko:"하니",w:168,h:270,hi:"Hi, I'm Hani! 🎀",d:"Smart and positive — the mood maker."},
 {id:"bati",n:"Bati",ko:"바티",w:198,h:289,hi:"I'm Bati. Let's explore! 🧭",d:"Active and adventurous — the leader and the brain."},
 {id:"nani",n:"Nani",ko:"나니",w:201,h:220,hi:"N-nani here… 🤖",d:"A shy, quiet little robot."},
 {id:"uti",n:"Uti",ko:"유티",w:252,h:358,hi:"Uti. I've got you. 💪",d:"Steady and strong when things get tough."}
];
function src(f){return "hf_"+f.id+".png?v="+V;}
function img(f,s,cls){return '<img class="'+(cls||"hf-i")+'" src="'+src(f)+'" alt="'+f.n+' ('+f.ko+')" width="'+Math.round(f.w*s)+'" height="'+Math.round(f.h*s)+'" loading="lazy" decoding="async" draggable="false">';}
var CSS=[
".hf-strip{position:relative;display:flex;align-items:flex-end;justify-content:center;gap:clamp(10px,2.2vw,26px);padding-top:36px;margin-bottom:-3px;z-index:1;pointer-events:none}",
".hf-strip .hf-f{pointer-events:auto;position:relative;display:block;line-height:0;cursor:pointer;transform-origin:50% 100%;transition:transform .25s cubic-bezier(.3,1.6,.5,1)}",
".hf-strip .hf-f:hover,.hf-strip .hf-f:focus-visible{transform:translateY(-6px)}",
".hf-strip .hf-f.hop{animation:hfHop .55s cubic-bezier(.3,1.4,.5,1)}",
".hf-cap{position:absolute;left:50%;top:6px;transform:translateX(-50%);font-size:11.5px;letter-spacing:.08em;text-transform:uppercase;color:var(--muted,#6b7688);white-space:nowrap;font-weight:600}",
".hf-bub{position:absolute;left:50%;bottom:calc(100% + 8px);transform:translate(-50%,6px);opacity:0;pointer-events:none;background:#fff;color:#0a2040;border:1px solid rgba(10,32,64,.12);box-shadow:0 10px 26px -12px rgba(10,32,64,.45);border-radius:14px;padding:8px 12px;font:600 13px/1.35 var(--font,system-ui);white-space:nowrap;transition:opacity .2s,transform .2s;z-index:3}",
".hf-bub::after{content:'';position:absolute;left:50%;top:100%;width:10px;height:10px;background:#fff;border-right:1px solid rgba(10,32,64,.12);border-bottom:1px solid rgba(10,32,64,.12);transform:translate(-50%,-5px) rotate(45deg)}",
".hf-bub.on{opacity:1;transform:translate(-50%,0)}",
"html[data-theme=dark] .hf-bub,html[data-theme=dark] .hf-bub::after{background:#18243b;color:#e8eef8;border-color:rgba(255,255,255,.14)}",
"@keyframes hfHop{0%{transform:translateY(0)}35%{transform:translateY(-16px) scaleY(1.04)}70%{transform:translateY(0) scaleY(.94)}100%{transform:none}}",
".hf-join{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:32px;align-items:end}",
".hf-join .hf-row{display:flex;align-items:flex-end;gap:clamp(8px,2vw,22px)}",
".hf-join .hf-row .hf-f{position:relative;line-height:0;cursor:pointer;transform-origin:50% 100%;transition:transform .25s cubic-bezier(.3,1.6,.5,1)}",
".hf-join .hf-row .hf-f:hover{transform:translateY(-6px)}.hf-join .hf-row .hf-f.hop{animation:hfHop .55s cubic-bezier(.3,1.4,.5,1)}",
".hf-join p.hf-t{margin:10px 0 0;color:var(--muted,#5b6474);font-size:16px;line-height:1.6;max-width:46ch}",
"@media(max-width:820px){.hf-join{grid-template-columns:1fr}.hf-join .hf-row{justify-content:center}}",
".hf-walk{position:fixed;left:0;bottom:0;z-index:40;pointer-events:none;will-change:transform}",
".hf-walk .hf-w{pointer-events:auto;cursor:pointer;line-height:0;display:block;position:relative}",
".hf-walk .hf-w img{display:block;transform-origin:50% 100%;animation:hfStep .5s ease-in-out infinite alternate}",
".hf-walk.pause .hf-w img{animation:none}",
"@keyframes hfStep{from{transform:translateY(0) rotate(-3deg)}to{transform:translateY(-3px) rotate(3deg)}}",
"@media(prefers-reduced-motion:reduce){.hf-walk{display:none}.hf-strip .hf-f,.hf-join .hf-row .hf-f{transition:none;animation:none}}",
"@media print{.hf-walk,.hf-strip{display:none}}"
].join("\n");
var bubT=0;
function say(el,f){var b=el.querySelector(".hf-bub");if(!b){b=document.createElement("span");b.className="hf-bub";el.appendChild(b);}
 b.textContent=f.hi;b.classList.add("on");el.classList.remove("hop");void el.offsetWidth;el.classList.add("hop");
 clearTimeout(el._t);el._t=setTimeout(function(){b.classList.remove("on");},2200);}
function bind(root){root.querySelectorAll(".hf-f").forEach(function(el){var f=F.filter(function(x){return x.id===el.getAttribute("data-hf");})[0];
 el.addEventListener("click",function(){say(el,f);});el.addEventListener("keydown",function(e){if(e.key==="Enter"||e.key===" "){e.preventDefault();say(el,f);}});});}
function friend(f,s){return '<span class="hf-f" data-hf="'+f.id+'" role="button" tabindex="0" title="'+f.n+' · '+f.ko+' — '+f.d+'">'+img(f,s)+'</span>';}
function strip(){var ft=document.querySelector("footer");if(!ft||document.querySelector(".hf-strip"))return;
 var s=window.innerWidth<600?0.2:0.3,d=document.createElement("div");d.className="hf-strip";d.setAttribute("aria-label","Hanbat Friends");
 d.innerHTML='<span class="hf-cap">Hanbat Friends</span>'+F.map(function(f){return friend(f,s);}).join("");
 ft.parentNode.insertBefore(d,ft);bind(d);}
function join(){var pg=document.querySelector('.page[data-page="join"]');if(!pg||pg.querySelector(".hf-join"))return;
 var sec=document.createElement("section");sec.className="band";
 sec.innerHTML='<div class="wrap hf-join"><div><p class="eyebrow">Say hello</p><h2 class="h-lg">The Hanbat Friends are waiting for you.</h2><p class="hf-t">Hani, Bati, Nani and Uti — Hanbat National University\u2019s own crew — will meet you on campus. Tap one to say hi.<br><span style="font-size:14px">한밭프렌즈 하니·바티·나니·유티가 함께 기다리고 있어요.</span></p></div><div class="hf-row">'+F.map(function(f){return friend(f,window.innerWidth<600?0.34:0.5);}).join("")+'</div></div>';
 var navy=pg.querySelector("section.band.navy");pg.insertBefore(sec,navy||null);bind(sec);}
/* D: peeks in at the bottom-right corner, walks/hops a little, then goes back out to the right */
var wk=null,busy=false;
function walk(){if(busy||document.hidden)return;if(window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches)return;
 if(document.querySelector(".modal:not([hidden])"))return;
 busy=true;var f=F[Math.floor(Math.random()*F.length)],s=window.innerWidth<600?0.17:0.24,W=Math.round(f.w*s);
 if(!wk){wk=document.createElement("div");wk.className="hf-walk";wk.setAttribute("aria-hidden","true");document.body.appendChild(wk);}
 wk.innerHTML='<span class="hf-w">'+img(f,s,"")+'</span>';var el=wk.querySelector(".hf-w");
 var vw=document.documentElement.clientWidth,out=vw+8,home=vw-W-(window.innerWidth<600?18:34),A=home-(window.innerWidth<600?36:70);
 /* timeline: [type, ms, x0, x1] — w=walk, h=hop, i=idle */
 var T=[["w",1700,out,home],["i",700],["h",620],["i",500],["w",1100,home,A],["i",600],["h",620],["h",620],["i",500],["w",1200,A,home],["i",900],["w",1600,home,out]];
 var tot=T.reduce(function(n,x){return n+x[1];},0),t0=null,paused=0,pStart=0,x=out;
 el.addEventListener("click",function(e){e.stopPropagation();if(pStart)return;pStart=performance.now();wk.classList.add("pause");say(el,f);setTimeout(function(){paused+=performance.now()-pStart;pStart=0;},2300);});
 function frame(ts){if(t0===null)t0=ts;if(pStart){requestAnimationFrame(frame);return;}
  var t=ts-t0-paused;if(t>=tot){wk.innerHTML="";busy=false;return;}
  var acc=0,y=0,mode="i";for(var i=0;i<T.length;i++){var seg=T[i];if(t<acc+seg[1]){var p=(t-acc)/seg[1];mode=seg[0];
   if(mode==="w"){var e2=p<.5?2*p*p:1-Math.pow(-2*p+2,2)/2;x=seg[2]+(seg[3]-seg[2])*e2;}
   else if(mode==="h"){y=-Math.sin(Math.PI*p)*(window.innerWidth<600?14:22);}
   break;}acc+=seg[1];}
  wk.classList.toggle("pause",mode!=="w");
  wk.style.transform="translate3d("+x.toFixed(1)+"px,"+y.toFixed(1)+"px,0)";requestAnimationFrame(frame);}
 wk.style.transform="translate3d("+out+"px,0,0)";requestAnimationFrame(frame);}
function init(){var st=document.createElement("style");st.id="hfcss";st.textContent=CSS;document.head.appendChild(st);strip();join();
 setTimeout(walk,8000);setInterval(walk,45000);}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();
