/* NAMED Lab — January only: small fireworks and a "Happy New Year" line in the home hero. Preview: ?ny=1, hide: ?ny=0 */
(function(){
"use strict";
var q=location.search,now=new Date();
if(/[?&]ny=0/.test(q)) return;
if(now.getMonth()!==0 && !/[?&]ny=1/.test(q)) return;
var YEAR=now.getMonth()===11?now.getFullYear()+1:now.getFullYear();
var RED=matchMedia("(prefers-reduced-motion: reduce)").matches;
var CSS=[
".ny-cv{z-index:1;pointer-events:none}",
".ny-tx{position:absolute;z-index:3;right:max(24px,calc((100% - 1072px)/2));bottom:98px;padding:6px 0;background:none;border:0;cursor:pointer;color:#e6eefb;font:600 16px/1.2 var(--font,inherit);letter-spacing:.02em;white-space:nowrap;-webkit-tap-highlight-color:transparent}",
".ny-tx b{color:#ffd684;font-weight:700;margin-left:.3em}",
".ny-tx:focus-visible{outline:2px solid #7fc1ff;outline-offset:4px;border-radius:8px}",
"@media (max-width:1180px){.ny-tx{right:auto;left:24px;bottom:auto;top:118px;font-size:14px}}"
].join("\n");
var COL=[["#ffd684","#fff1cf"],["#8fd0ff","#e3f3ff"],["#ffffff","#cfe3ff"],["#ffb59a","#ffe6dc"]];

function mount(){
 var hero=document.querySelector(".page[data-page=home] .hero");
 if(!hero||hero.querySelector(".ny-cv")) return;
 var st=document.createElement("style");st.textContent=CSS;document.head.appendChild(st);
 var cv=document.createElement("canvas");cv.className="ny-cv";cv.setAttribute("aria-hidden","true");hero.appendChild(cv);
 var tx=document.createElement("button");tx.type="button";tx.className="ny-tx";tx.innerHTML="Happy New Year<b>"+YEAR+"</b>";hero.appendChild(tx);

 var c=cv.getContext("2d"),W=0,H=0,wide=true,box=[0,0,0,0],rk=[],ps=[],wait=.3,left=3,n=0;
 function size(){var r=hero.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);if(!r.width)return;W=r.width;H=r.height;
  cv.width=Math.round(W*d);cv.height=Math.round(H*d);c.setTransform(d,0,0,d,0,0);c.lineCap="round";
  wide=innerWidth>1180;
  var ac=hero.querySelector('.acts');tx.style.top=wide&&ac?Math.round(ac.getBoundingClientRect().top-r.top+(ac.offsetHeight-tx.offsetHeight)/2)+'px':'';tx.style.bottom=wide&&ac?'auto':'';
  /* burst area: the empty right side on a PC, the strip above the title on a phone */
  box=wide?[W/2+330,Math.min(W-100,W/2+590),172,318]:[W*.62,W*.88,98,134];}
 function rnd(a,b){return a+Math.random()*(b-a);}
 function launch(fx){var x=rnd(box[0],box[1]),y=rnd(box[2],box[3]);
  if(!fx&&n%2) x=x<(box[0]+box[1])/2?box[0]+box[1]-x:x; n++;
  rk.push({x:x+rnd(-14,14),y:y+(wide?190:46),tx:x,ty:y,t:0,d:wide?.85:.6,c:COL[n%COL.length]});}
 function burst(x,y,col,age){var R=wide?rnd(62,88):rnd(24,34),k=wide?52:30,a0=Math.random()*6.28;
  for(var i=0;i<k;i++){var inner=i%3===2,a=a0+i/k*6.283,v=R*(inner?.56:1)*rnd(.9,1.06);
   ps.push({x:x,y:y,a:a,v:v,t:age||0,d:rnd(1.9,2.5),c:inner?col[1]:col[0]});}}
 function pos(p,t){t=Math.max(0,t);var e=1-Math.exp(-2.9*t);return[p.x+Math.cos(p.a)*p.v*e,p.y+Math.sin(p.a)*p.v*e+(wide?9:4)*t*t];}
 function draw(){c.clearRect(0,0,W,H);
  rk.forEach(function(r){var u=r.t/r.d,e=1-(1-u)*(1-u),v=Math.max(0,u-.12),f=1-(1-v)*(1-v);
   c.globalAlpha=.75*(1-u*.5);c.strokeStyle=r.c[1];c.lineWidth=wide?1.5:1.1;c.beginPath();
   c.moveTo(r.x+(r.tx-r.x)*f,r.y+(r.ty-r.y)*f);c.lineTo(r.x+(r.tx-r.x)*e,r.y+(r.ty-r.y)*e);c.stroke();});
  ps.forEach(function(p){var u=p.t/p.d,A=pos(p,p.t-.2),B=pos(p,p.t);
   var al=(u<.55?1:1-(u-.55)/.45)*(u>.5?.72+.28*Math.sin(p.t*26+p.a*9):1);c.strokeStyle=c.fillStyle=p.c;
   c.globalAlpha=al*.16;c.beginPath();c.arc(B[0],B[1],wide?5:3,0,6.283);c.fill();
   c.globalAlpha=al*.9;c.lineWidth=(wide?1.6:1.1)*(1-u*.4);
   c.beginPath();c.moveTo(A[0],A[1]);c.lineTo(B[0],B[1]);c.stroke();
   c.beginPath();c.arc(B[0],B[1],(wide?1.7:1.15)*(1-u*.35),0,6.283);c.fill();});
  c.globalAlpha=1;}
 var vis=true,last=0,raf=0;
 function homeOn(){var p=hero.closest(".page");return !p||p.classList.contains("on");}
 function frame(t){raf=0;if(!vis||document.hidden||!homeOn()){last=0;return;}
  var dt=last?Math.min(.05,(t-last)/1000):0;last=t;
  wait-=dt;if(wait<=0){launch();left--;wait=left>0?rnd(.6,1.1):rnd(2.6,3.8);if(left<=0)left=2+(Math.random()*2|0);}
  rk=rk.filter(function(r){r.t+=dt;if(r.t>=r.d){burst(r.tx,r.ty,r.c);return false;}return true;});
  ps=ps.filter(function(p){p.t+=dt;return p.t<p.d;});
  draw();raf=requestAnimationFrame(frame);}
 function still(){ps=[];burst(box[0]+(box[1]-box[0])*.3,box[2]+(box[3]-box[2])*.3,COL[0],.5);burst(box[0]+(box[1]-box[0])*.85,box[2]+(box[3]-box[2])*.8,COL[1],.5);draw();}
 function kick(){if(RED){still();return;}if(!raf)raf=requestAnimationFrame(frame);}
 tx.addEventListener("click",function(){if(RED)return;for(var i=0;i<3;i++)setTimeout(function(){if(rk.length<8)launch(1);},i*220);kick();});
 size();
 var rz;addEventListener("resize",function(){clearTimeout(rz);rz=setTimeout(function(){size();kick();},150);});
 if("IntersectionObserver" in window) new IntersectionObserver(function(es){vis=es[es.length-1].isIntersecting;kick();}).observe(hero);
 document.addEventListener("visibilitychange",kick);
 addEventListener("hashchange",function(){setTimeout(function(){size();kick();},50);});
 kick();
 if(document.fonts&&document.fonts.ready) document.fonts.ready.then(size);
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",mount);else mount();
})();
