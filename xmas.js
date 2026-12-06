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
"@media (prefers-reduced-motion:reduce){.xm-fly .leg,.xm-fly .wave,.xm-fly .nose{animation:none}}",
".xm-tree{position:absolute;right:max(3%,calc((100% - 1120px)/2 - 40px));bottom:14px;height:min(76%,470px);aspect-ratio:300/410;z-index:1;pointer-events:none}",
".xm-tree svg{display:block;width:100%;height:100%}",
".xm-tree .lt{animation:xmtw 2s ease-in-out infinite}",
".xm-tree .st{transform-box:fill-box;transform-origin:center;animation:xmst 3s ease-in-out infinite}",
"@keyframes xmtw{0%,100%{opacity:1}50%{opacity:.25}}",
"@keyframes xmst{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.8;transform:scale(.92)}}",
".xm-ground{position:absolute;left:0;right:0;bottom:-1px;height:30px;z-index:1;pointer-events:none}",
".xm-ground svg{display:block;width:100%;height:100%}",
"@media (max-width:820px){.xm-tree{right:-26px;height:34%;opacity:.42}}",
"@media (prefers-reduced-motion:reduce){.xm-tree .lt,.xm-tree .st{animation:none}}"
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

var TREE='<svg viewBox="0 0 300 410" aria-hidden="true"><defs><linearGradient id="xmg" x1="0" x2="1"><stop offset="0" stop-color="#22744b"/><stop offset=".55" stop-color="#185c3c"/><stop offset="1" stop-color="#0f4029"/></linearGradient></defs><rect x="136" y="364" width="28" height="36" rx="3" fill="#6b4423"/><path d="M150 170 L22 360 Q150 384 278 360 Z" fill="url(#xmg)"/><path d="M22 360 Q150 384 278 360 Q262 374 246 365 Q230 378 214 369 Q198 381 182 371 Q166 383 150 372 Q134 383 118 371 Q102 381 86 369 Q70 378 54 365 Q38 374 22 360Z" fill="#fff" opacity=".96"/><path d="M150 100 L46 268 Q150 290 254 268 Z" fill="url(#xmg)"/><path d="M46 268 Q150 290 254 268 Q241 282 228 273 Q215 286 202 276 Q189 288 176 278 Q163 290 150 279 Q137 290 124 278 Q111 288 98 276 Q85 286 72 273 Q59 282 46 268Z" fill="#fff" opacity=".96"/><path d="M150 38 L72 178 Q150 196 228 178 Z" fill="url(#xmg)"/><path d="M72 178 Q150 196 228 178 Q218 191 208 182 Q199 194 189 185 Q179 197 170 186 Q160 198 150 187 Q140 198 130 186 Q121 197 111 185 Q101 194 92 182 Q82 191 72 178Z" fill="#fff" opacity=".96"/><path d="M150 40 L127 82 Q135 88 141 81 Q148 90 155 82 Q163 88 172 81 Z" fill="#fff" opacity=".96"/><path d="M110 108 Q150 128 190 100" fill="none" stroke="#3a2a12" stroke-opacity=".5" stroke-width="1.2"/><path d="M100 176 Q150 204 200 170" fill="none" stroke="#3a2a12" stroke-opacity=".5" stroke-width="1.2"/><path d="M80 225 Q150 250 224 218" fill="none" stroke="#3a2a12" stroke-opacity=".5" stroke-width="1.2"/><path d="M70 290 Q150 322 232 286" fill="none" stroke="#3a2a12" stroke-opacity=".5" stroke-width="1.2"/><path d="M48 334 Q150 358 256 328" fill="none" stroke="#3a2a12" stroke-opacity=".5" stroke-width="1.2"/><circle cx="128" cy="150" r="5.5" fill="#c8102e"/><circle cx="126.4" cy="148.2" r="1.6" fill="#fff" opacity=".6"/><circle cx="174" cy="146" r="5.5" fill="#e8c46a"/><circle cx="172.4" cy="144.2" r="1.6" fill="#fff" opacity=".6"/><circle cx="118" cy="238" r="5.5" fill="#e8c46a"/><circle cx="116.4" cy="236.2" r="1.6" fill="#fff" opacity=".6"/><circle cx="186" cy="232" r="5.5" fill="#c8102e"/><circle cx="184.4" cy="230.2" r="1.6" fill="#fff" opacity=".6"/><circle cx="150" cy="272" r="5.5" fill="#7fc1ff"/><circle cx="148.4" cy="270.2" r="1.6" fill="#fff" opacity=".6"/><circle cx="100" cy="308" r="5.5" fill="#c8102e"/><circle cx="98.4" cy="306.2" r="1.6" fill="#fff" opacity=".6"/><circle cx="203" cy="304" r="5.5" fill="#e8c46a"/><circle cx="201.4" cy="302.2" r="1.6" fill="#fff" opacity=".6"/><circle cx="150" cy="342" r="5.5" fill="#c8102e"/><circle cx="148.4" cy="340.2" r="1.6" fill="#fff" opacity=".6"/><circle cx="226" cy="346" r="5.5" fill="#7fc1ff"/><circle cx="224.4" cy="344.2" r="1.6" fill="#fff" opacity=".6"/><circle cx="76" cy="348" r="5.5" fill="#e8c46a"/><circle cx="74.4" cy="346.2" r="1.6" fill="#fff" opacity=".6"/><g class="lt" style="animation-delay:-2.27s;animation-duration:1.87s"><circle cx="118.0" cy="111.5" r="7" fill="#7fc1ff" opacity=".22"/><circle cx="118.0" cy="111.5" r="3.1" fill="#7fc1ff"/></g><g class="lt" style="animation-delay:-0.17s;animation-duration:2.04s"><circle cx="134.0" cy="115.7" r="7" fill="#ffd56b" opacity=".22"/><circle cx="134.0" cy="115.7" r="3.1" fill="#ffd56b"/></g><g class="lt" style="animation-delay:-1.4s;animation-duration:2.49s"><circle cx="150.0" cy="116.0" r="7" fill="#7fc1ff" opacity=".22"/><circle cx="150.0" cy="116.0" r="3.1" fill="#7fc1ff"/></g><g class="lt" style="animation-delay:-0.09s;animation-duration:1.92s"><circle cx="166.0" cy="112.5" r="7" fill="#ff6b6b" opacity=".22"/><circle cx="166.0" cy="112.5" r="3.1" fill="#ff6b6b"/></g><g class="lt" style="animation-delay:-0.58s;animation-duration:2.06s"><circle cx="182.0" cy="105.1" r="7" fill="#ffd56b" opacity=".22"/><circle cx="182.0" cy="105.1" r="3.1" fill="#ffd56b"/></g><g class="lt" style="animation-delay:-1.98s;animation-duration:1.55s"><circle cx="108.3" cy="180.2" r="7" fill="#ffd56b" opacity=".22"/><circle cx="108.3" cy="180.2" r="3.1" fill="#ffd56b"/></g><g class="lt" style="animation-delay:-1.51s;animation-duration:2.1s"><circle cx="125.0" cy="186.1" r="7" fill="#ff6b6b" opacity=".22"/><circle cx="125.0" cy="186.1" r="3.1" fill="#ff6b6b"/></g><g class="lt" style="animation-delay:-1.39s;animation-duration:1.88s"><circle cx="141.7" cy="188.6" r="7" fill="#ffd56b" opacity=".22"/><circle cx="141.7" cy="188.6" r="3.1" fill="#ffd56b"/></g><g class="lt" style="animation-delay:-0.11s;animation-duration:2.43s"><circle cx="158.3" cy="187.6" r="7" fill="#ff6b6b" opacity=".22"/><circle cx="158.3" cy="187.6" r="3.1" fill="#ff6b6b"/></g><g class="lt" style="animation-delay:-1.01s;animation-duration:2.05s"><circle cx="175.0" cy="183.1" r="7" fill="#7fc1ff" opacity=".22"/><circle cx="175.0" cy="183.1" r="3.1" fill="#7fc1ff"/></g><g class="lt" style="animation-delay:-0.74s;animation-duration:2.38s"><circle cx="191.7" cy="175.2" r="7" fill="#ffa6d9" opacity=".22"/><circle cx="191.7" cy="175.2" r="3.1" fill="#ffa6d9"/></g><g class="lt" style="animation-delay:-0.25s;animation-duration:2.09s"><circle cx="88.8" cy="227.9" r="7" fill="#ff6b6b" opacity=".22"/><circle cx="88.8" cy="227.9" r="3.1" fill="#ff6b6b"/></g><g class="lt" style="animation-delay:-0.89s;animation-duration:2.06s"><circle cx="106.4" cy="232.4" r="7" fill="#ff6b6b" opacity=".22"/><circle cx="106.4" cy="232.4" r="3.1" fill="#ff6b6b"/></g><g class="lt" style="animation-delay:-1.35s;animation-duration:2.14s"><circle cx="124.1" cy="235.1" r="7" fill="#ffd56b" opacity=".22"/><circle cx="124.1" cy="235.1" r="3.1" fill="#ffd56b"/></g><g class="lt" style="animation-delay:-1.63s;animation-duration:1.91s"><circle cx="142.0" cy="236.0" r="7" fill="#ffd56b" opacity=".22"/><circle cx="142.0" cy="236.0" r="3.1" fill="#ffd56b"/></g><g class="lt" style="animation-delay:-1.12s;animation-duration:2.51s"><circle cx="160.0" cy="235.1" r="7" fill="#7fc1ff" opacity=".22"/><circle cx="160.0" cy="235.1" r="3.1" fill="#7fc1ff"/></g><g class="lt" style="animation-delay:-0.72s;animation-duration:2.35s"><circle cx="178.1" cy="232.4" r="7" fill="#7fc1ff" opacity=".22"/><circle cx="178.1" cy="232.4" r="3.1" fill="#7fc1ff"/></g><g class="lt" style="animation-delay:-1.87s;animation-duration:1.5s"><circle cx="196.4" cy="228.0" r="7" fill="#9cf2b0" opacity=".22"/><circle cx="196.4" cy="228.0" r="3.1" fill="#9cf2b0"/></g><g class="lt" style="animation-delay:-1.26s;animation-duration:2.45s"><circle cx="214.8" cy="221.8" r="7" fill="#7fc1ff" opacity=".22"/><circle cx="214.8" cy="221.8" r="3.1" fill="#7fc1ff"/></g><g class="lt" style="animation-delay:-1.08s;animation-duration:2.13s"><circle cx="78.9" cy="293.3" r="7" fill="#9cf2b0" opacity=".22"/><circle cx="78.9" cy="293.3" r="3.1" fill="#9cf2b0"/></g><g class="lt" style="animation-delay:-0.28s;animation-duration:1.9s"><circle cx="96.7" cy="298.8" r="7" fill="#ffd56b" opacity=".22"/><circle cx="96.7" cy="298.8" r="3.1" fill="#ffd56b"/></g><g class="lt" style="animation-delay:-0.36s;animation-duration:1.99s"><circle cx="114.6" cy="302.5" r="7" fill="#7fc1ff" opacity=".22"/><circle cx="114.6" cy="302.5" r="3.1" fill="#7fc1ff"/></g><g class="lt" style="animation-delay:-2.31s;animation-duration:1.49s"><circle cx="132.5" cy="304.6" r="7" fill="#ffd56b" opacity=".22"/><circle cx="132.5" cy="304.6" r="3.1" fill="#ffd56b"/></g><g class="lt" style="animation-delay:-1.38s;animation-duration:2.45s"><circle cx="150.5" cy="305.0" r="7" fill="#ffa6d9" opacity=".22"/><circle cx="150.5" cy="305.0" r="3.1" fill="#ffa6d9"/></g><g class="lt" style="animation-delay:-0.82s;animation-duration:1.82s"><circle cx="168.5" cy="303.7" r="7" fill="#7fc1ff" opacity=".22"/><circle cx="168.5" cy="303.7" r="3.1" fill="#7fc1ff"/></g><g class="lt" style="animation-delay:-1.39s;animation-duration:1.95s"><circle cx="186.6" cy="300.8" r="7" fill="#ffd56b" opacity=".22"/><circle cx="186.6" cy="300.8" r="3.1" fill="#ffd56b"/></g><g class="lt" style="animation-delay:-2.27s;animation-duration:1.97s"><circle cx="204.7" cy="296.1" r="7" fill="#ffd56b" opacity=".22"/><circle cx="204.7" cy="296.1" r="3.1" fill="#ffd56b"/></g><g class="lt" style="animation-delay:-0.16s;animation-duration:2.28s"><circle cx="222.9" cy="289.8" r="7" fill="#9cf2b0" opacity=".22"/><circle cx="222.9" cy="289.8" r="3.1" fill="#9cf2b0"/></g><g class="lt" style="animation-delay:-1.55s;animation-duration:2.59s"><circle cx="59.3" cy="336.5" r="7" fill="#7fc1ff" opacity=".22"/><circle cx="59.3" cy="336.5" r="3.1" fill="#7fc1ff"/></g><g class="lt" style="animation-delay:-0.68s;animation-duration:1.86s"><circle cx="82.1" cy="340.5" r="7" fill="#ffd56b" opacity=".22"/><circle cx="82.1" cy="340.5" r="3.1" fill="#ffd56b"/></g><g class="lt" style="animation-delay:-0.83s;animation-duration:2.53s"><circle cx="105.0" cy="343.2" r="7" fill="#9cf2b0" opacity=".22"/><circle cx="105.0" cy="343.2" r="3.1" fill="#9cf2b0"/></g><g class="lt" style="animation-delay:-0.4s;animation-duration:1.54s"><circle cx="127.9" cy="344.5" r="7" fill="#7fc1ff" opacity=".22"/><circle cx="127.9" cy="344.5" r="3.1" fill="#7fc1ff"/></g><g class="lt" style="animation-delay:-0.52s;animation-duration:1.74s"><circle cx="151.0" cy="344.5" r="7" fill="#ffd56b" opacity=".22"/><circle cx="151.0" cy="344.5" r="3.1" fill="#ffd56b"/></g><g class="lt" style="animation-delay:-0.59s;animation-duration:1.87s"><circle cx="174.2" cy="343.2" r="7" fill="#9cf2b0" opacity=".22"/><circle cx="174.2" cy="343.2" r="3.1" fill="#9cf2b0"/></g><g class="lt" style="animation-delay:-0.19s;animation-duration:1.94s"><circle cx="197.4" cy="340.5" r="7" fill="#ffd56b" opacity=".22"/><circle cx="197.4" cy="340.5" r="3.1" fill="#ffd56b"/></g><g class="lt" style="animation-delay:-0.67s;animation-duration:1.56s"><circle cx="220.8" cy="336.5" r="7" fill="#ffa6d9" opacity=".22"/><circle cx="220.8" cy="336.5" r="3.1" fill="#ffa6d9"/></g><g class="lt" style="animation-delay:-2.07s;animation-duration:1.73s"><circle cx="244.2" cy="331.2" r="7" fill="#ffd56b" opacity=".22"/><circle cx="244.2" cy="331.2" r="3.1" fill="#ffd56b"/></g><g class="st"><circle cx="150" cy="34" r="22" fill="#ffd56b" opacity=".18"/><polygon points="150.0,17.0 154.2,28.2 166.2,28.7 156.8,36.2 160.0,47.8 150.0,41.2 140.0,47.8 143.2,36.2 133.8,28.7 145.8,28.2" fill="#ffd56b" stroke="#f2b632" stroke-width="1"/></g></svg>';
var GROUND='<svg viewBox="0 0 1200 30" preserveAspectRatio="none" aria-hidden="true"><path d="M0 16 Q70 6 150 13 T300 12 T460 14 T620 10 T780 14 T940 11 T1100 14 T1200 12 L1200 30 L0 30Z" fill="#dfe8f5"/><path d="M0 21 Q90 12 190 19 T380 18 T570 20 T760 16 T950 20 T1200 18 L1200 30 L0 30Z" fill="#fff"/></svg>';

function mount(){
 var hero=document.querySelector(".page[data-page=home] .hero")||document.querySelector(".hero");
 if(!hero||hero.querySelector(".xm-snow")) return;
 var st=document.createElement("style");st.textContent=CSS;document.head.appendChild(st);

 var tr=document.createElement("div");tr.className="xm-tree";tr.innerHTML=TREE;hero.appendChild(tr);
 var gd=document.createElement("div");gd.className="xm-ground";gd.innerHTML=GROUND;hero.appendChild(gd);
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
