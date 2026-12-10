/* NAMED Lab — liquid glass navigation (desktop). Glass only on the floating nav and its dropdowns. */
(function(){
"use strict";
if(/[?&]glass=0/.test(location.search)) return;

var CSS=[
"@media (min-width:821px){",
"body.lg .nav{top:12px;margin:12px auto -64px;width:min(1120px,calc(100% - 24px));border:0;border-radius:999px;isolation:isolate;",
" background:rgba(255,255,255,.5);backdrop-filter:blur(10px) saturate(160%);-webkit-backdrop-filter:blur(10px) saturate(160%);",
" box-shadow:inset 0 0 0 .5px rgba(10,32,64,.12),inset 0 1px 0 rgba(255,255,255,.7),0 8px 28px rgba(10,32,64,.08);transition:background .45s,box-shadow .45s}",
"body.lg.refr .nav{backdrop-filter:url(#lgRefr) blur(6px) saturate(160%)}",
"body.lg .nav .wrap{max-width:none;padding:0 6px 0 18px}",
"body.lg .nav .brand,body.lg .nav .brand small{transition:color .35s}",
"body.lg .links{gap:4px;position:relative}",
"body.lg .links>a,body.lg .dd>a{position:relative;z-index:1;padding:6px 11px;border-radius:999px;transition:color .35s,opacity .2s}",
"body.lg .links a.cta{padding:6px 14px;margin-left:6px}",
"body.lg .links a.ms-nav{background:none!important;border:0!important;box-shadow:none!important;color:#9b6a10;padding:6px 11px}",
"body.lg .lg-lens{display:block;position:absolute;top:50%;height:32px;transform:translateY(-50%);border-radius:999px;z-index:0;pointer-events:none;background:rgba(10,32,64,.06);",
" transition:left .5s cubic-bezier(.3,1.35,.5,1),width .5s cubic-bezier(.3,1.35,.5,1),background .45s,opacity .25s}",
"body.lg .nav.dark{background:rgba(255,255,255,.07);box-shadow:inset 0 0 0 .5px rgba(255,255,255,.3),inset 0 1px 0 rgba(255,255,255,.16),0 8px 28px rgba(0,0,0,.18)}",
"body.lg .nav.dark .brand,body.lg .nav.dark .links>a,body.lg .nav.dark .dd>a,body.lg .nav.dark .links a[aria-current]{color:#fff}",
"body.lg .nav.dark .brand small{color:rgba(255,255,255,.55)}",
"body.lg .nav.dark .links a.ms-nav{color:#f2c46b}",
"body.lg .nav.dark .lg-lens{background:rgba(255,255,255,.12)}",
"body.lg .dd{height:52px}",
"body.lg .ddm{top:calc(100% + 4px);left:50%;transform:translateX(-50%);border:0;border-radius:18px;padding:6px;min-width:200px;",
" background:rgba(255,255,255,.66);backdrop-filter:blur(24px) saturate(170%);-webkit-backdrop-filter:blur(24px) saturate(170%);",
" box-shadow:inset 0 0 0 .5px rgba(10,32,64,.12),inset 0 1px 0 rgba(255,255,255,.8),0 16px 40px rgba(10,32,64,.16);animation:lgdd .2s ease both}",
"body.lg .ddm::before{content:'';position:absolute;left:-12px;right:-12px;top:-16px;height:16px}",
"body.lg .dd.show .ddm{display:flex}",
"body.lg .ddm a{border-radius:12px;color:var(--ink)}",
"body.lg .ddm a:hover{background:rgba(10,32,64,.06)}",
"body.lg .nav.dark .ddm{background:rgba(16,36,70,.55);box-shadow:inset 0 0 0 .5px rgba(255,255,255,.25),inset 0 1px 0 rgba(255,255,255,.12),0 16px 40px rgba(0,0,0,.3)}",
"body.lg .nav.dark .ddm a{color:#fff}",
"body.lg .nav.dark .ddm a:hover{background:rgba(255,255,255,.12)}",
"@keyframes lgdd{from{opacity:0;transform:translate(-50%,-4px)}to{opacity:1;transform:translate(-50%,0)}}",
"body.lg .page[data-page=home] .hero .wrap{padding-top:184px}",
"body.lg .sub-hero{padding-top:152px}",
"}",
"@media (max-width:820px){",
"body.lg .nav{top:8px;margin:8px 10px -56px;border:0;border-radius:999px;isolation:isolate;",
" background:rgba(255,255,255,.5);backdrop-filter:blur(10px) saturate(160%);-webkit-backdrop-filter:blur(10px) saturate(160%);",
" box-shadow:inset 0 0 0 .5px rgba(10,32,64,.12),inset 0 1px 0 rgba(255,255,255,.7),0 8px 24px rgba(10,32,64,.1);transition:background .45s,box-shadow .45s}",
"body.lg.refr .nav{backdrop-filter:url(#lgRefr) blur(6px) saturate(160%)}",
"body.lg .nav .wrap{height:48px;padding:0 6px 0 16px}",
"body.lg .nav .brand,body.lg .burger span{transition:color .35s,background .35s}",
"body.lg .nav.dark{background:rgba(255,255,255,.07);box-shadow:inset 0 0 0 .5px rgba(255,255,255,.3),inset 0 1px 0 rgba(255,255,255,.16),0 8px 24px rgba(0,0,0,.2)}",
"body.lg .nav.dark .brand{color:#fff}body.lg .nav.dark .brand small{color:rgba(255,255,255,.55)}",
"body.lg .nav.dark .burger span{background:#fff}",
"body.lg .burger{margin-right:0;padding:10px 12px;border-radius:999px}",
"body.lg .links{top:calc(100% + 8px);left:0;right:0;border:0;border-radius:24px;padding:6px 20px 12px;",
" background:#fbfcfe;",
" box-shadow:inset 0 0 0 .5px rgba(10,32,64,.12),inset 0 1px 0 rgba(255,255,255,.85),0 18px 44px rgba(10,32,64,.2);max-height:calc(100vh - 90px);overflow:auto}",
"body.lg .links.open{animation:lgpan .22s ease both}",
"body.lg .links a{border-bottom-color:rgba(10,32,64,.08)}",
"body.lg .links>a:last-child{border-bottom:0}",
"body.lg .links .dd .ddm{background:none;border-bottom-color:rgba(10,32,64,.08)}",
"body.lg .page[data-page=home] .hero .wrap{padding-top:176px}",
"body.lg .sub-hero{padding-top:144px}",
"@keyframes lgpan{from{opacity:0;transform:translateY(-6px) scale(.98)}to{opacity:1;transform:none}}",
"}",
".lg-lens{display:none}",
"@media (prefers-reduced-motion:reduce){body.lg .lg-lens,body.lg .ddm,body.lg .links.open{transition:none;animation:none}}"
].join("\n");

function mount(){
 var nav=document.querySelector("header.nav"), links=document.getElementById("links");
 if(!nav||!links||document.getElementById("lgRefr")) return;
 var st=document.createElement("style"); st.textContent=CSS; document.head.appendChild(st);
 var body=document.body; body.classList.add("lg");
 var desk=matchMedia("(min-width:821px)");
 var ua=navigator.userAgent, chromium=/Chrom(e|ium)\//.test(ua)&&!/Firefox\//.test(ua);

 /* edge refraction filter (Chromium only) */
 var NS="http://www.w3.org/2000/svg", svg=document.createElementNS(NS,"svg");
 svg.setAttribute("width","0");svg.setAttribute("height","0");svg.setAttribute("aria-hidden","true");svg.style.position="absolute";
 svg.innerHTML='<filter id="lgRefr" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB"><feImage id="lgMap" x="0" y="0" width="1" height="1" preserveAspectRatio="none" result="m"/><feDisplacementMap in="SourceGraphic" in2="m" scale="22" xChannelSelector="R" yChannelSelector="G"/></filter>';
 body.appendChild(svg);
 if(chromium) body.classList.add("refr");
 var map=svg.querySelector("#lgMap"), lastW=0, lastH=0;
 function buildMap(){
  if(!chromium) return;
  var r=nav.getBoundingClientRect(), W=Math.round(r.width), H=Math.round(r.height);
  if(!W||!H||(W===lastW&&H===lastH)) return; lastW=W; lastH=H;
  var cv=document.createElement("canvas"); cv.width=W; cv.height=H;
  var g=cv.getContext("2d"), im=g.createImageData(W,H), rad=H/2, band=Math.min(16,H/2);
  for(var y=0;y<H;y++) for(var x=0;x<W;x++){
   var cx=Math.min(Math.max(x,rad),W-rad), dx=x-cx, dy=y-H/2, dist=Math.hypot(dx,dy), d=rad-dist, vx=0, vy=0;
   if(d<band&&dist>0){var k=Math.pow(1-Math.max(d,0)/band,2); vx=dx/dist*k; vy=dy/dist*k;}
   var i=(y*W+x)*4; im.data[i]=128+vx*127; im.data[i+1]=128+vy*127; im.data[i+2]=128; im.data[i+3]=255;
  }
  g.putImageData(im,0,0); map.setAttribute("href",cv.toDataURL()); map.setAttribute("width",W); map.setAttribute("height",H);
 }

 /* sliding lens behind the hovered / current item */
 var lens=document.createElement("span"); lens.className="lg-lens"; links.insertBefore(lens,links.firstChild);
 function items(){return Array.prototype.slice.call(links.querySelectorAll(":scope>a:not(.cta),.dd>a"));}
 function current(){return links.querySelector(":scope>a[aria-current],.dd>a[aria-current]");}
 function place(a){
  if(!desk.matches) return;
  if(!a){lens.style.opacity="0";return;}
  var r=a.getBoundingClientRect(), p=links.getBoundingClientRect();
  lens.style.opacity="1"; lens.style.left=(r.left-p.left)+"px"; lens.style.width=r.width+"px";
 }
 links.addEventListener("mouseover",function(e){var a=e.target.closest&&e.target.closest("a"); if(a&&items().indexOf(a)>=0) place(a);});
 links.addEventListener("focusin",function(e){var a=e.target; if(items().indexOf(a)>=0) place(a);});
 links.addEventListener("mouseleave",function(){place(current());});

 /* dropdowns stay open 400 ms after the pointer leaves */
 Array.prototype.forEach.call(links.querySelectorAll(".dd"),function(d){
  var tm;
  d.addEventListener("mouseenter",function(){ if(!desk.matches) return; clearTimeout(tm);
   Array.prototype.forEach.call(links.querySelectorAll(".dd.show"),function(o){if(o!==d)o.classList.remove("show");}); d.classList.add("show"); });
  d.addEventListener("mouseleave",function(){ clearTimeout(tm); tm=setTimeout(function(){d.classList.remove("show");},400); });
  d.addEventListener("click",function(e){ if(e.target.closest(".ddm a")){clearTimeout(tm);d.classList.remove("show");} });
 });

 /* dark glass while the bar sits over a navy band */
 function onScroll(){
  var nb=nav.getBoundingClientRect(), mid=(nb.top+nb.bottom)/2, dark=false;
  var els=document.querySelectorAll(".page.on .hero,.page.on .band.navy,.page.on .navy,footer");
  for(var i=0;i<els.length;i++){var r=els[i].getBoundingClientRect(); if(r.height&&r.top<=mid&&r.bottom>=mid){
   var bg=getComputedStyle(els[i]).backgroundColor.match(/\d+/g); if(bg&&(+bg[0]+ +bg[1]+ +bg[2])<200){dark=true;break;}}}
  nav.classList.toggle("dark",dark);
 }
 window.addEventListener("scroll",onScroll,{passive:true});

 function refresh(){ lastW=0; buildMap(); place(current()); onScroll(); }
 window.addEventListener("hashchange",function(){setTimeout(refresh,60);});
 var rz; window.addEventListener("resize",function(){clearTimeout(rz);rz=setTimeout(refresh,150);});
 (document.fonts?document.fonts.ready:Promise.resolve()).then(refresh);
 setTimeout(refresh,300); refresh();
}
if(document.readyState==="loading") document.addEventListener("DOMContentLoaded",mount); else mount();
})();
