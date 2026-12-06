/* NAMED Lab — December only: light snow + Santa & Rudolph flying across the home hero. */
(function(){
"use strict";
var q=location.search;
if(new Date().getMonth()!==11 && !/[?&]xmas=1/.test(q)) return;
if(/[?&]xmas=0/.test(q)) return;

var RED=matchMedia("(prefers-reduced-motion: reduce)").matches;

var CSS=[
".xm-snow{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:1}",
".xm-fly{position:absolute;left:0;top:0;z-index:4;width:150px;height:64px;cursor:pointer;-webkit-tap-highlight-color:transparent;will-change:transform;background:none;border:0;padding:0;opacity:.92}",
".xm-fly:hover{opacity:1}",
".xm-fly:focus-visible{outline:2px solid #7fc1ff;outline-offset:4px;border-radius:12px}",
".xm-fly svg{display:block;width:100%;height:100%;overflow:visible}",
".xm-bub{position:absolute;left:30px;bottom:58px;white-space:nowrap;background:#fff;color:#0a2040;font:700 14px/1 var(--font,sans-serif);padding:9px 13px;border-radius:14px;box-shadow:0 6px 18px rgba(0,0,0,.18);opacity:0;transform:translateY(6px) scale(.9);transform-origin:12px 100%;transition:opacity .25s,transform .25s;pointer-events:none}",
".xm-bub::after{content:'';position:absolute;left:var(--tl,12px);bottom:-7px;border:8px solid transparent;border-top-color:#fff;border-bottom:0;border-left-width:4px}",
".xm-fly.say .xm-bub{opacity:1;transform:none}",
".xm-fly .leg{transform-box:fill-box;transform-origin:50% 0;animation:xmleg .5s ease-in-out infinite alternate}",
".xm-fly .leg.b{animation-delay:-.25s}",
".xm-fly .wave{transform-box:fill-box;transform-origin:0 100%;animation:xmwave 1.4s ease-in-out infinite alternate}",
".xm-fly .nose{animation:xmnose 1.6s ease-in-out infinite}",
"@keyframes xmleg{from{transform:rotate(-24deg)}to{transform:rotate(22deg)}}",
"@keyframes xmwave{from{transform:rotate(-10deg)}to{transform:rotate(18deg)}}",
"@keyframes xmnose{0%,100%{opacity:1}50%{opacity:.55}}",
"@media (max-width:640px){.xm-fly{width:112px;height:48px}.xm-bub{left:22px;bottom:44px;font-size:13px}}",
"@media (prefers-reduced-motion:reduce){.xm-fly .leg,.xm-fly .wave,.xm-fly .nose{animation:none}}"
].join("\n");

/* side view, facing right: Rudolph in front pulling the sleigh with Santa */
var SVG='<svg viewBox="0 0 150 64" aria-hidden="true">'+
'<path d="M58 40 Q80 30 104 34" fill="none" stroke="#d9b45a" stroke-width="1.3"/>'+
/* Rudolph */
'<g transform="translate(96 18)">'+
 '<path class="leg" d="M10 22 l-3 12" stroke="#7a4a26" stroke-width="3" stroke-linecap="round"/>'+
 '<path class="leg b" d="M14 22 l-2 12" stroke="#5e381c" stroke-width="3" stroke-linecap="round"/>'+
 '<path class="leg b" d="M30 21 l3 12" stroke="#7a4a26" stroke-width="3" stroke-linecap="round"/>'+
 '<path class="leg" d="M34 21 l4 11" stroke="#5e381c" stroke-width="3" stroke-linecap="round"/>'+
 '<ellipse cx="22" cy="17" rx="16" ry="8" fill="#9a5f33"/>'+
 '<path d="M6 15 q-5 -2 -6 2 q3 1 6 0z" fill="#f4e3c8"/>'+
 '<path d="M34 12 q4 -7 9 -11" stroke="#9a5f33" stroke-width="7" stroke-linecap="round" fill="none"/>'+
 '<ellipse cx="46" cy="1" rx="6.5" ry="5" fill="#9a5f33"/>'+
 '<path d="M42 -3 q-2 -8 -7 -10 M41 -6 q-6 -1 -8 -5 M45 -4 q1 -8 5 -11 M47 -8 q4 -2 6 -1" stroke="#6b4423" stroke-width="1.6" stroke-linecap="round" fill="none"/>'+
 '<circle cx="47.5" cy="-0.5" r="1" fill="#16191f"/>'+
 '<circle class="nose" cx="53" cy="2" r="2.6" fill="#e3342f"/>'+
 '<circle cx="53" cy="2" r="5" fill="#e3342f" opacity=".18"/>'+
 '<path d="M33 10 q4 4 9 3" stroke="#c8102e" stroke-width="2.2" fill="none"/>'+
 '<circle cx="37" cy="13.5" r="1.4" fill="#f2c94c"/>'+
'</g>'+
/* sleigh */
'<path d="M8 50 Q4 50 6 56 Q8 60 16 60 L66 60 Q72 60 72 55" fill="none" stroke="#d9b45a" stroke-width="2.4" stroke-linecap="round"/>'+
'<path d="M14 54 L20 60 M56 54 L52 60" stroke="#d9b45a" stroke-width="2"/>'+
'<path d="M6 34 Q8 54 20 54 L58 54 Q66 54 68 44 Q70 36 62 38 L22 38 Q14 38 12 32 Q10 28 6 34z" fill="#c8102e"/>'+
'<path d="M20 46 L60 46" stroke="#e8c46a" stroke-width="1.6"/>'+
'<path d="M10 33 q-3 -5 2 -6" stroke="#e8c46a" stroke-width="2" fill="none" stroke-linecap="round"/>'+
/* gift sack */
'<path d="M14 38 q-3 -14 9 -16 q10 2 8 16z" fill="#2f7a4a"/>'+
'<path d="M20 23 l3 -3 l3 3" stroke="#e8c46a" stroke-width="1.6" fill="none"/>'+
/* Santa */
'<path d="M30 38 q0 -16 12 -16 q12 0 12 16z" fill="#d42b2b"/>'+
'<rect x="30" y="34" width="24" height="3.4" rx="1.5" fill="#16191f"/>'+
'<rect x="40" y="33.6" width="4.2" height="4.2" rx="1" fill="none" stroke="#e8c46a" stroke-width="1.2"/>'+
'<g class="wave"><path d="M50 27 q6 -2 9 -10" stroke="#d42b2b" stroke-width="5" stroke-linecap="round" fill="none"/><circle cx="59.5" cy="16" r="2.8" fill="#fff"/></g>'+
'<circle cx="43" cy="16" r="6.4" fill="#f6d2b4"/>'+
'<path d="M36.6 17 q1 9 6.6 9.5 q5.6 -.5 6.6 -9.5 q-3 2.6 -6.6 2.6 q-3.6 0 -6.6 -2.6z" fill="#fff"/>'+
'<path d="M40.5 19.6 q2.5 -1.6 5 0" stroke="#e6e6e6" stroke-width="1.4" fill="none"/>'+
'<circle cx="45.4" cy="14.6" r=".9" fill="#16191f"/>'+
'<circle cx="47.6" cy="17.6" r="1.4" fill="#f0a08a"/>'+
'<path d="M36 13 q2 -10 10 -9 q5 1 8 7 q-8 -3 -18 2z" fill="#d42b2b"/>'+
'<path d="M35.6 13.4 q8.6 -4 18.6 -2" stroke="#fff" stroke-width="2.8" stroke-linecap="round" fill="none"/>'+
'<circle cx="54.6" cy="11.4" r="2.4" fill="#fff"/>'+
'</svg>';

function mount(){
 var hero=document.querySelector(".page[data-page=home] .hero")||document.querySelector(".hero");
 if(!hero||hero.querySelector(".xm-snow")) return;
 var st=document.createElement("style");st.textContent=CSS;document.head.appendChild(st);

 var cv=document.createElement("canvas");cv.className="xm-snow";cv.setAttribute("aria-hidden","true");
 hero.appendChild(cv);
 var fly=document.createElement("button");fly.type="button";fly.className="xm-fly";fly.setAttribute("aria-label","Santa and Rudolph — Merry Christmas!");
 fly.innerHTML=SVG+'<span class="xm-bub">Merry Christmas! 🎄</span>';
 hero.appendChild(fly);

 var ctx=cv.getContext("2d"),W=0,H=0,DPR=1,flakes=[];
 function size(){var r=hero.getBoundingClientRect();W=r.width;H=r.height;DPR=Math.min(window.devicePixelRatio||1,2);
  cv.width=Math.round(W*DPR);cv.height=Math.round(H*DPR);ctx.setTransform(DPR,0,0,DPR,0,0);
  var n=Math.round(Math.min(70,Math.max(26,W/18)));
  while(flakes.length<n) flakes.push(mk(true)); flakes.length=n;}
 function mk(any){var r=Math.random()*1.7+.7;return{x:Math.random()*W,y:any?Math.random()*H:-6,r:r,v:12+r*12,s:Math.random()*6.28,a:.35+Math.random()*.5};}

 var sayT=0,paused=false,x=-170,cycle=0,hold=0;
 function say(e){if(e)e.preventDefault();
  var bub=fly.querySelector(".xm-bub"),base=fly.offsetWidth<140?22:30;bub.style.left=base+"px";bub.style.setProperty("--tl","12px");
  var bw=bub.offsetWidth,off=Math.min(0,W-(x+base)-bw-8);off=Math.max(off,-(x+base)+8);
  if(off){bub.style.left=(base+off)+"px";bub.style.setProperty("--tl",(12-off)+"px");}
  fly.classList.add("say");paused=true;clearTimeout(sayT);
  sayT=setTimeout(function(){fly.classList.remove("say");paused=false;},2600);}
 fly.addEventListener("click",say);
 hero.addEventListener("scroll",function(){if(hero.scrollLeft)hero.scrollLeft=0;if(hero.scrollTop)hero.scrollTop=0;});

 var vis=true,on=true,last=0,raf=0;
 function homeOn(){var p=hero.closest(".page");return !p||p.classList.contains("on");}
 function frame(t){raf=0;
  if(!vis||!on||document.hidden||!homeOn()){last=0;return;}
  var dt=last?Math.min(.05,(t-last)/1000):0;last=t;
  ctx.clearRect(0,0,W,H);ctx.fillStyle="#fff";
  for(var i=0;i<flakes.length;i++){var f=flakes[i];f.y+=f.v*dt;f.s+=dt*.8;f.x+=Math.sin(f.s)*8*dt;
   if(f.y>H+6){flakes[i]=mk(false);continue;}
   ctx.globalAlpha=f.a;ctx.beginPath();ctx.arc(f.x,f.y,f.r,0,6.283);ctx.fill();}
  ctx.globalAlpha=1;
  var fw=fly.offsetWidth||150;
  if(hold>0){hold-=dt;}
  else if(!paused){x+=dt*Math.max(55,W/22);
   if(x>W+40){x=-fw-40;hold=9;cycle++;}}
  var top=42;
  var y=top+Math.sin(x/90)*7;
  fly.style.transform="translate("+x.toFixed(1)+"px,"+y.toFixed(1)+"px) rotate("+(Math.cos(x/90)*-2.5).toFixed(2)+"deg)";
  fly.style.visibility=hold>0?"hidden":"visible";
  raf=requestAnimationFrame(frame);}
 function kick(){if(!raf&&!RED)raf=requestAnimationFrame(frame);}

 size();
 if(RED){ /* static: a few flakes, Santa parked at top right */
  ctx.fillStyle="#fff";flakes.forEach(function(f){ctx.globalAlpha=f.a;ctx.beginPath();ctx.arc(f.x,f.y,f.r,0,6.283);ctx.fill();});
  ctx.globalAlpha=1;fly.style.transform="translate("+Math.max(20,W-(fly.offsetWidth||150)-40)+"px,28px)";
 }
 var rz;window.addEventListener("resize",function(){clearTimeout(rz);rz=setTimeout(function(){size();kick();},150);});
 if("IntersectionObserver" in window) new IntersectionObserver(function(es){vis=es[0].isIntersecting;kick();}).observe(hero);
 document.addEventListener("visibilitychange",kick);
 window.addEventListener("hashchange",function(){setTimeout(function(){size();kick();},50);});
 kick();
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",mount);else mount();
})();
