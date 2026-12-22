/* NAMED Lab — Research structure (root · stems · branches) on #research, and "Who we grow" on #join */
(function(){
"use strict";
var CSS=[
".rs-grid{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,7fr);gap:clamp(28px,5vw,72px);align-items:center}",
".rs-art{position:relative}",
".rs-art svg{display:block;width:100%;height:auto;max-width:460px;margin:0 auto}",
".rs-tiers{display:flex;flex-direction:column;gap:14px}",
".rs-t{position:relative;display:grid;grid-template-columns:118px minmax(0,1fr);gap:18px;padding:22px 24px;border-radius:20px;background:var(--card,#fff);border:1px solid var(--line,#dfe4ec)}",
".rs-t .rs-k{display:flex;flex-direction:column;gap:6px}",
".rs-t .rs-k small{font-size:11.5px;font-weight:700;letter-spacing:.12em;text-transform:uppercase}",
".rs-t .rs-k b{font-size:19px;letter-spacing:-.015em;line-height:1.2;color:var(--ink,#16191f)}",
".rs-t p{margin:0;font-size:16.5px;line-height:1.6;color:var(--ink,#16191f)}",
".rs-t p em{font-style:normal;color:var(--muted,#667085);display:block;font-size:14px;margin-top:6px;line-height:1.55}",
".rs-t.br .rs-k small{color:#c08a2a}.rs-t.st .rs-k small{color:var(--blue,#0f4fa8)}.rs-t.rt .rs-k small{color:#0a2040}",
"html[data-theme=dark] .rs-t.rt .rs-k small{color:var(--sky,#7fc1ff)}",
".rs-t.rt{background:var(--navy,#0a2040);border-color:var(--navy,#0a2040)}.rs-t.rt .rs-k small{color:var(--sky,#7fc1ff)!important}.rs-t.rt .rs-k b,.rs-t.rt p{color:#fff}.rs-t.rt p em{color:#c5d3e8}",
".rs-st{display:grid;grid-template-columns:1fr 1fr;gap:14px}",
".rs-st .rs-t{grid-template-columns:1fr;gap:10px}",
".rs-st .rs-t .rs-k{flex-direction:row;align-items:baseline;gap:10px}",
".rs-how{display:grid;grid-template-columns:repeat(3,1fr);gap:20px;margin-top:64px}",
".rs-how div{border-top:2px solid var(--blue,#0f4fa8);padding-top:18px}",
".rs-how b{display:block;font-size:18px;letter-spacing:-.012em;margin-bottom:8px}",
".rs-how span{font-size:15px;line-height:1.6;color:var(--muted,#667085)}",
".rs-how-h{margin-top:72px;font-size:14px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;color:var(--muted,#667085)}",
".rs-draw{stroke-dasharray:var(--len,600);stroke-dashoffset:var(--len,600)}",
".rs-on .rs-draw{animation:rsDraw 1.6s cubic-bezier(.4,0,.2,1) forwards}",
".rs-on .rs-d2{animation-delay:.55s}.rs-on .rs-d3{animation-delay:1.05s}",
".rs-pop{opacity:0;transform-box:fill-box;transform-origin:center;transform:scale(.4)}",
".rs-on .rs-pop{animation:rsPop .5s cubic-bezier(.3,1.5,.5,1) forwards;animation-delay:calc(1.5s + var(--i,0)*.08s)}",
".rs-q{animation:rsGlow 3.2s ease-in-out infinite;animation-delay:calc(var(--i,0)*-.6s)}",
"@keyframes rsDraw{to{stroke-dashoffset:0}}@keyframes rsPop{to{opacity:1;transform:none}}@keyframes rsGlow{0%,100%{opacity:.35}50%{opacity:1}}",
"@media(prefers-reduced-motion:reduce){.rs-draw{stroke-dasharray:none;stroke-dashoffset:0;animation:none!important}.rs-pop{opacity:1;transform:none;animation:none!important}.rs-q{animation:none}}",
"@media(max-width:900px){.rs-grid{grid-template-columns:1fr}.rs-art svg{max-width:360px}.rs-how{grid-template-columns:1fr}}",
"@media(max-width:600px){.rs-t{grid-template-columns:1fr;gap:10px;padding:20px}.rs-st{grid-template-columns:1fr}}",
/* Join: who we grow */
".wg-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:16px}",
".wg-c{background:var(--card,#fff);border:1px solid var(--line,#dfe4ec);border-radius:20px;padding:24px 22px;display:flex;flex-direction:column;gap:10px}",
".wg-c i{font-style:normal;font-size:13px;font-weight:700;color:var(--blue,#0f4fa8);letter-spacing:.06em}",
".wg-c b{font-size:20px;letter-spacing:-.015em;line-height:1.25}",
".wg-c small{font-size:12px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;color:#c08a2a}",
".wg-c span{font-size:15px;line-height:1.6;color:var(--muted,#667085)}",
".wg-c.first{background:var(--navy,#0a2040);border-color:var(--navy,#0a2040);color:#fff}.wg-c.first i{color:var(--sky,#7fc1ff)}.wg-c.first span{color:#c5d3e8}.wg-c.first b{color:#fff}",
".wg-note{margin-top:18px;font-size:14px;color:var(--muted,#667085)}",
".wg-path{margin-top:56px;display:grid;grid-template-columns:repeat(4,1fr);gap:0;position:relative}",
".wg-path:before{content:'';position:absolute;left:12.5%;right:12.5%;top:34px;border-top:2px dashed var(--line,#dfe4ec)}",
".wg-s{position:relative;text-align:center;padding:0 10px}",
".wg-s .wg-ic{width:68px;height:68px;border-radius:50%;margin:0 auto 14px;background:var(--card,#fff);border:1px solid var(--line,#dfe4ec);display:grid;place-items:center;position:relative}",
".wg-s b{display:block;font-size:17px;letter-spacing:-.01em}",
".wg-s span{display:block;margin-top:6px;font-size:14px;line-height:1.55;color:var(--muted,#667085);max-width:24ch;margin-left:auto;margin-right:auto}",
"@media(max-width:900px){.wg-grid{grid-template-columns:1fr 1fr}}",
"@media(max-width:600px){.wg-grid{grid-template-columns:1fr}.wg-path{grid-template-columns:1fr 1fr;row-gap:28px}.wg-path:before{display:none}}"
].join("\n");

/* tree illustration: fiber-bundle trunk splitting into two stems, application nodes at the tips, charges held in the root zone */
function tree(){
 var fib=function(d,cls,len,w,col,op){return '<path class="rs-draw '+cls+'" style="--len:'+len+'" d="'+d+'" fill="none" stroke="'+col+'" stroke-width="'+w+'" stroke-linecap="round" opacity="'+(op||1)+'"/>';};
 var s='<svg viewBox="0 0 440 560" role="img" aria-label="Research tree: one root question about charge in polymer fibers, two stems (transfer and assembly), and application branches">';
 s+='<defs><linearGradient id="rsSoil" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0a2040" stop-opacity=".06"/><stop offset="1" stop-color="#0a2040" stop-opacity=".16"/></linearGradient>'+
    '<radialGradient id="rsQ"><stop offset="0" stop-color="#7fc1ff"/><stop offset="1" stop-color="#7fc1ff" stop-opacity="0"/></radialGradient></defs>';
 /* soil */
 s+='<rect x="20" y="392" width="400" height="150" rx="26" fill="url(#rsSoil)"/><line x1="36" y1="392" x2="404" y2="392" stroke="#0a2040" stroke-opacity=".25" stroke-width="1.5"/>';
 /* roots: three-strand bundle each */
 var roots=[["M220 392 C 216 430, 176 452, 120 470 S 64 500, 56 520",360],["M220 392 C 222 440, 226 470, 214 520",150],["M220 392 C 228 428, 268 448, 320 462 S 372 492, 388 512",360],["M220 392 C 206 420, 170 420, 150 432",120],["M220 392 C 236 418, 266 420, 290 432",120]];
 roots.forEach(function(r){s+=fib(r[0],"",r[1],3,"#0a2040",.9);});
 /* trapped charges */
 [[110,474],[176,452],[214,500],[262,452],[330,470],[150,506],[292,500],[372,500],[70,512]].forEach(function(p,i){s+='<g class="rs-q" style="--i:'+i+'"><circle cx="'+p[0]+'" cy="'+p[1]+'" r="11" fill="url(#rsQ)"/><circle cx="'+p[0]+'" cy="'+p[1]+'" r="3.4" fill="#0f4fa8"/></g>';});
 [[110,474],[262,452],[214,500],[372,500]].forEach(function(p){s+='<path d="M'+(p[0]-2.2)+' '+p[1]+'h4.4M'+p[0]+' '+(p[1]-2.2)+'v4.4" stroke="#fff" stroke-width="1.2" stroke-linecap="round"/>';});
 /* trunk: bundle of five fibers */
 for(var k=-2;k<=2;k++){var x=220+k*5;s+=fib("M"+x+" 392 C "+(x)+" 340, "+(220+k*3)+" 300, "+(220+k*3)+" 262","rs-d2",140,2.6,"#0f4fa8",.95);}
 /* stems */
 var L=[[-6,-3,0],[0,3,6]];
 [-4,-1,2].forEach(function(o){s+=fib("M"+(214+o)+" 262 C "+(200+o)+" 220, "+(150+o)+" 200, "+(118+o)+" 150","rs-d2",150,2.4,"#1f5fb5");});
 [-2,1,4].forEach(function(o){s+=fib("M"+(226+o)+" 262 C "+(240+o)+" 220, "+(290+o)+" 200, "+(322+o)+" 150","rs-d2",150,2.4,"#1f5fb5");});
 /* branches */
 var B=[["M118 150 C 108 120, 84 104, 62 92",[60,90]],["M118 150 C 118 116, 122 92, 128 66",[128,62]],["M118 150 C 138 128, 160 118, 178 112",[182,110]],
        ["M322 150 C 302 128, 280 118, 262 112",[258,110]],["M322 150 C 322 116, 318 92, 312 66",[312,62]],["M322 150 C 332 120, 356 104, 378 92",[380,90]]];
 B.forEach(function(b){s+=fib(b[0],"rs-d3",120,2,"#3b7fd0");});
 var cols=["#7fc1ff","#dfa56a","#33b5c7","#dfa56a","#7fc1ff","#33b5c7"];
 B.forEach(function(b,i){var p=b[1];s+='<g class="rs-pop" style="--i:'+i+'"><circle cx="'+p[0]+'" cy="'+p[1]+'" r="15" fill="'+cols[i]+'" opacity=".22"/><circle cx="'+p[0]+'" cy="'+p[1]+'" r="8" fill="'+cols[i]+'"/><circle cx="'+(p[0]-2.5)+'" cy="'+(p[1]-2.5)+'" r="2.2" fill="#fff" opacity=".8"/></g>';});
 /* tier labels */
 var lab=function(x,y,t,c,a){return '<text x="'+x+'" y="'+y+'" text-anchor="'+(a||"middle")+'" font-family="Inter,Pretendard,system-ui,sans-serif" font-size="11.5" font-weight="700" letter-spacing="1.6" fill="'+c+'">'+t+'</text>';};
 s+=lab(220,28,"BRANCHES · APPLICATIONS","#c08a2a");
 s+=lab(104,186,"TRANSFER","#0f4fa8","end")+lab(336,186,"ASSEMBLY","#0f4fa8","start");
 s+=lab(246,292,"STEMS","#0f4fa8","start");
 s+=lab(220,546,"ROOT · PHYSICS OF CHARGE","#0a2040");
 return s+'</svg>';}

function research(){var pg=document.querySelector('.page[data-page="research"]');if(!pg||pg.querySelector(".rs-sec"))return;
 var hero=pg.querySelector(".sub-hero");var sec=document.createElement("section");sec.className="band rs-sec";
 sec.innerHTML='<div class="wrap"><div class="head"><p class="eyebrow">Research structure</p><h2 class="h-lg">One root, two stems,<br>many branches.</h2><p class="lead" style="max-width:62ch">Everything we do grows from a single root question. Two stem questions rise from it, and applications branch out at their tips. Near-term papers grow on the stems; the root is built with a long breath.</p></div>'+
 '<div class="rs-grid"><div class="rs-art">'+tree()+'</div><div class="rs-tiers">'+
 '<div class="rs-t br"><div class="rs-k"><small>Branches</small><b>Applications</b></div><p>Sensors, drug delivery, electronic devices and more.<em>We build and test applications in our own lab, and also take them further together with external partners. Either way, the paper stays centered on why the result appears.</em></p></div>'+
 '<div class="rs-st"><div class="rs-t st"><div class="rs-k"><small>Stem 1</small><b>Transfer</b></div><p>Is there one principle that uses electrostatic force to move any nanostructure onto any surface?</p></div>'+
 '<div class="rs-t st"><div class="rs-k"><small>Stem 2</small><b>Assembly</b></div><p>Are there design rules by which an electric field alone puts fibers, metals and liquids in their place?</p></div></div>'+
 '<div class="rs-t rt"><div class="rs-k"><small>Root</small><b>Physics of charge</b></div><p>Where, in what form, and why does charge stay trapped in polymer fibers for so long?<em>Our root question is held to the highest bar and pursued over the long term.</em></p></div>'+
 '</div></div>'+
 '<p class="rs-how-h">What every project shares</p><div class="rs-how" style="margin-top:24px">'+
 '<div><b>Controls</b><span>Change one variable at a time — voltage, grounding, distance — to isolate the cause.</span></div>'+
 '<div><b>Repeatability</b><span>Repeat under identical conditions and report sample numbers together with the spread.</span></div>'+
 '<div><b>Quantification</b><span>Record numbers, not just photos or a works / does-not-work verdict.</span></div></div></div>';
 hero.parentNode.insertBefore(sec,hero.nextSibling);
 var art=sec.querySelector(".rs-art");
 if("IntersectionObserver" in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){art.classList.add("rs-on");io.disconnect();}});},{threshold:.25});io.observe(art);}else art.classList.add("rs-on");}

function ic(k){var c='stroke="#0f4fa8" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"';
 if(k===0)return '<svg width="30" height="30" viewBox="0 0 30 30"><ellipse cx="15" cy="18" rx="6" ry="8" '+c+'/><path d="M15 10c0-3 2-5 5-6" '+c+'/></svg>';
 if(k===1)return '<svg width="30" height="30" viewBox="0 0 30 30"><path d="M15 27V12M15 17l-5-4M15 14l5-4" '+c+'/><circle cx="15" cy="9" r="6" '+c+'/></svg>';
 if(k===2)return '<svg width="30" height="30" viewBox="0 0 30 30"><path d="M15 9c-4-4-10-1-9 6s6 11 9 9c3 2 8-2 9-9s-5-10-9-6z" '+c+'/><path d="M15 9c0-3 1-5 3-6" '+c+'/></svg>';
 return '<svg width="34" height="30" viewBox="0 0 34 30"><circle cx="9" cy="12" r="5" '+c+'/><circle cx="25" cy="12" r="5" '+c+'/><circle cx="17" cy="9" r="6" '+c+'/><path d="M9 17v9M25 17v9M17 15v11M4 26h26" '+c+'/></svg>';}

function join(){var pg=document.querySelector('.page[data-page="join"]');if(!pg||pg.querySelector(".wg-sec"))return;
 var sec=document.createElement("section");sec.className="band wg-sec";
 var W=[["Never breaks","Grit · persistence · resilience","Faces any problem without wearing out or giving up, and gets back up after a fall."],
        ["Grows with others","Respect · positive influence","Values other people and what they care about, stays considerate, and finds their own motivation to keep improving."],
        ["Mini-PI engineer","Big picture · detailed design","Sees the whole picture from A to Z and designs the details — someone who keeps both the parts and the flow in view."],
        ["Like a classic","Own color · evidence","Keeps their own color in research and in life, grows richer over time, and holds course on the strength of evidence."]];
 var P=[["Seed","Choose your own topic."],["Tree","Design experiments and grow the topic with data."],["Fruit","Harvest it as papers and talks."],["Forest","Your topic seeds the next one; many topics become the lab\u2019s field."]];
 sec.innerHTML='<div class="wrap"><div class="head"><p class="eyebrow">Who we grow</p><h2 class="h-lg">Four things you take with you.</h2><p class="lead" style="max-width:60ch">We look past graduation and grow what lasts when tools and trends change. The order matters: character comes first.</p></div>'+
 '<div class="wg-grid">'+W.map(function(w,i){return '<div class="wg-c'+(i===0?' first':'')+'"><i>0'+(i+1)+'</i><b>'+w[0]+'</b><small>'+w[1]+'</small><span>'+w[2]+'</span></div>';}).join("")+'</div>'+
 '<div class="wg-path">'+P.map(function(p,i){return '<div class="wg-s"><div class="wg-ic">'+ic(i)+'</div><b>'+p[0]+'</b><span>'+p[1]+'</span></div>';}).join("")+'</div>'+
 '<p class="wg-note" style="text-align:center;margin-top:28px">A mini-PI is someone who has planted a seed of their own and seen it through to the forest.</p></div>';
 var pos=pg.querySelector(".pos"),after=(pos&&pos.closest("section"))||pg.querySelector(".sub-hero");after.parentNode.insertBefore(sec,after.nextSibling);
 var ben=pg.querySelector(".benefits");if(ben){var bs=ben.closest("section");if(bs)bs.classList.add("alt");}}

function init(){if(!document.getElementById("labcss")){var st=document.createElement("style");st.id="labcss";st.textContent=CSS;document.head.appendChild(st);}research();join();}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();
