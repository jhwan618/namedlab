/* NAMED Lab mascots on the Join us page: tap one and it says hi */
(function(){
"use strict";
var V="20261226";
var F=[
 {id:"basic",n:"NAMED Lab spider",ko:"랩 거미",w:200,h:278,hi:"Hi! Come spin with us. 🕸️"},
 {id:"researcher",n:"NAMED Lab spider, researcher",ko:"연구원 거미",w:200,h:278,hi:"The lab is open. Come visit! 🧪"}
];
function src(f){return "mascot-"+f.id+".svg?v="+V;}
function img(f,s,cls){return '<img class="'+(cls||"hf-i")+'" src="'+src(f)+'" alt="'+f.n+' ('+f.ko+')" width="'+Math.round(f.w*s)+'" height="'+Math.round(f.h*s)+'" loading="lazy" decoding="async" draggable="false">';}
var CSS=[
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
"@media(prefers-reduced-motion:reduce){.hf-join .hf-row .hf-f{transition:none;animation:none}}"
].join("\n");
var bubT=0;
function say(el,f){var b=el.querySelector(".hf-bub");if(!b){b=document.createElement("span");b.className="hf-bub";el.appendChild(b);}
 b.textContent=f.hi;b.classList.add("on");el.classList.remove("hop");void el.offsetWidth;el.classList.add("hop");
 clearTimeout(el._t);el._t=setTimeout(function(){b.classList.remove("on");},2200);}
function bind(root){root.querySelectorAll(".hf-f").forEach(function(el){var f=F.filter(function(x){return x.id===el.getAttribute("data-hf");})[0];
 el.addEventListener("click",function(){say(el,f);});el.addEventListener("keydown",function(e){if(e.key==="Enter"||e.key===" "){e.preventDefault();say(el,f);}});});}
function friend(f,s){return '<span class="hf-f" data-hf="'+f.id+'" role="button" tabindex="0" title="'+f.n+' · '+f.ko+'">'+img(f,s)+'</span>';}
function join(){var pg=document.querySelector('.page[data-page="join"]');if(!pg||pg.querySelector(".hf-join"))return;
 var sec=document.createElement("section");sec.className="band";
 sec.innerHTML='<div class="wrap hf-join"><div><p class="eyebrow">Say hello</p><h2 class="h-lg">Our lab spiders are waiting for you.</h2><p class="hf-t">They spin fibers from a Taylor cone, just like we do. Tap one to say hi.<br><span style="font-size:14px">섬유를 뽑는 랩 거미들이 연구실에서 기다리고 있어요. 눌러서 인사해 보세요.</span></p></div><div class="hf-row">'+F.map(function(f){return friend(f,window.innerWidth<600?0.72:1);}).join("")+'</div></div>';
 var navy=pg.querySelector("section.band.navy");pg.insertBefore(sec,navy||null);bind(sec);}
function init(){var st=document.createElement("style");st.id="hfcss";st.textContent=CSS;document.head.appendChild(st);join();
 }
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();
