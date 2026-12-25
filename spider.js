/* NAMED Lab spider: now and then it comes down from the top left, spinning its fibre, and climbs back up */
(function(){
"use strict";
var LEGS='<polygon class="l l0" style="transform-origin:211px 250px" points="215,254 284,188 306,34 306,34 268,180 207,246"/><polygon class="l r0" style="transform-origin:189px 250px" points="185,254 116,188 94,34 94,34 132,180 193,246"/><polygon class="l l1" style="transform-origin:217px 262px" points="219,268 327,228 412,118 412,118 317,212 215,256"/><polygon class="l r1" style="transform-origin:183px 262px" points="181,268 73,228 -12,118 -12,118 83,212 185,256"/><polygon class="l l2" style="transform-origin:217px 278px" points="216,284 315,308 398,398 398,398 325,292 218,272"/><polygon class="l r2" style="transform-origin:183px 278px" points="184,284 85,308 2,398 2,398 75,292 182,272"/><polygon class="l l3" style="transform-origin:211px 292px" points="206,296 245,353 246,452 246,452 263,347 216,288"/><polygon class="l r3" style="transform-origin:189px 292px" points="194,296 155,353 154,452 154,452 137,347 184,288"/>', BODY='<path class="n" d="M200 30 L202 30 C203 84 212 108 236 142 L239 164 L227 204 L200 236 Z"/><path class="b" d="M200 30 L198 30 C197 84 188 108 164 142 L161 164 L173 204 L200 236 Z"/><path class="k" d="M149 126 L200 154 L251 126 M149 154 L200 182 L251 154 M149 182 L200 210 L251 182"/><polygon class="n" points="200,246 219,258 219,284 200,312"/><polygon class="b" points="200,246 181,258 181,284 200,312"/>';
var CSS=".nls{position:fixed;left:0;top:0;z-index:40;pointer-events:none;overflow:visible;--n:#123566;--b:#2a66b8;--k:#fff;--r:#e85d6c}.nls.dk{--n:#fff;--b:#9cc4f0;--k:#0a2142;--r:#ff7a87}.nls polygon,.nls path{transition:fill .4s,stroke .4s}.nls .l,.nls .n{fill:var(--n)}.nls .b{fill:var(--b)}.nls .k{fill:none;stroke:var(--k);stroke-width:7}.nls .t{fill:none;stroke:var(--r);stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}@media print{.nls{display:none}}";
var el=null,busy=false,DOWN=4000,HANG=3400,UP=2800,TOT=DOWN+HANG+UP;
function ease(p){return p<.5?2*p*p:1-Math.pow(-2*p+2,2)/2;}
function make(){el=document.createElementNS("http://www.w3.org/2000/svg","svg");el.setAttribute("class","nls");el.setAttribute("aria-hidden","true");el.setAttribute("width","1");el.setAttribute("height","1");el.innerHTML='<path class="t"/><g class="s">'+LEGS+BODY+'</g>';document.body.appendChild(el);}
function draw(t){
 if(!el)make();
 var vw=document.documentElement.clientWidth,vh=window.innerHeight,m=vw<820,W=m?42:62,s=W/424,x=m?34:Math.max(46,Math.min(110,(vw-1120)/4)),max=m?124:Math.min(286,vh*.307),y,mv;
 if(t<DOWN){var p=t/DOWN;y=max*ease(p)+Math.sin(p*Math.PI*6)*5*(1-p);mv=1;}else if(t<DOWN+HANG){y=max+Math.sin((t-DOWN)/HANG*Math.PI*2)*3;mv=.25;}else{y=max*(1-ease((t-DOWN-HANG)/UP));mv=1;}
 y=y-60; var a=Math.sin(t/900)*(t<DOWN?2.2:3.4),nav=document.querySelector(".nav"),dk=document.documentElement.getAttribute("data-theme")==="dark"||(nav&&nav.classList.contains("dark"));
 el.classList.toggle("dk",!!dk);
 /* the jet: straight by the cone, then whipping wider the farther it is from it */
 var d="M"+x+" "+y.toFixed(1),q,h,A,sw=Math.sin(t/900)*2;
 for(q=y;q>-12;q-=2){h=y-q;A=h<24?0:Math.min(m?6:9,(h-24)*.09);d+=" L"+(x+A*Math.sin(q*.36)+sw*0).toFixed(1)+" "+q.toFixed(1);}
 el.firstChild.setAttribute("d",d);
 el.lastChild.setAttribute("transform","translate("+x+" "+y.toFixed(1)+") rotate("+a.toFixed(2)+") scale("+s.toFixed(4)+") translate(-200 -30)");
 for(var i=0;i<4;i++){var w=Math.sin(t/(150+i*14)+i*1.7)*(4+i)*mv,L=el.querySelector(".l"+i),R=el.querySelector(".r"+i);L.style.transform="rotate("+w.toFixed(2)+"deg)";R.style.transform="rotate("+(-Math.sin(t/(150+i*14)+i*1.7+2.2)*(4+i)*mv).toFixed(2)+"deg)";}
}
function run(){if(busy||document.hidden)return;if(window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches)return;if(document.querySelector(".modal:not([hidden])"))return;
 busy=true;var t0=null;function fr(ts){if(t0===null)t0=ts;var t=ts-t0;if(t>=TOT){el.remove();el=null;busy=false;return;}draw(t);requestAnimationFrame(fr);}requestAnimationFrame(fr);}
window.NLSpider={draw:draw,run:run,total:TOT};
function init(){var st=document.createElement("style");st.textContent=CSS;document.head.appendChild(st);if(window.NLSP_TEST)return;setTimeout(run,6000);setInterval(run,50000);}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();
