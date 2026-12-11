/* NAMED Lab — small visitor counter (today / total) shown at the very bottom of the home page.
   Counts one visit per browser per day (Korea time). Counts are kept on countapi.mileshilliard.com (public keys). */
(function(){
"use strict";
var API="https://countapi.mileshilliard.com/api/v1/", PFX="namedlab-com-";
var day=new Date(Date.now()+9*3600e3).toISOString().slice(0,10).replace(/-/g,"");
var KD=PFX+"day-"+day, KT=PFX+"total";

function req(op,key){
 return fetch(API+op+"/"+key,{cache:"no-store"}).then(function(r){return r.json();})
  .then(function(j){var v=parseInt(j&&j.value,10);return isNaN(v)?0:v;}).catch(function(){return null;});
}
function seen(){try{return localStorage.getItem("nvDay")===day;}catch(e){return true;}}
function mark(){try{localStorage.setItem("nvDay",day);}catch(e){}}

var CSS=".fvis{margin-left:auto;display:inline-flex;gap:14px;font-size:12px;color:#6f84a6;font-variant-numeric:tabular-nums;white-space:nowrap}"+
 ".fvis b{color:#c5d3e8;font-weight:600;margin-left:4px}"+
 "footer .fbot{display:flex!important;align-items:center;gap:16px;flex-wrap:wrap}"+
 "@media (max-width:520px){.fvis{margin-left:0}}";

function mount(){
 var bot=document.querySelector("footer .fbot"); if(!bot||document.getElementById("fvis")) return;
 var st=document.createElement("style"); st.textContent=CSS; document.head.appendChild(st);
 var el=document.createElement("span"); el.id="fvis"; el.className="fvis"; el.hidden=true;
 el.innerHTML='<span>Today<b id="fvT">–</b></span><span>Total<b id="fvA">–</b></span>';
 bot.appendChild(el);
 function onHome(){var h=location.hash.replace("#","");el.hidden=!(h===""||h==="home");}
 window.addEventListener("hashchange",onHome); onHome();
 var op=seen()?"get":"hit";
 Promise.all([req(op,KD),req(op,KT)]).then(function(v){
  if(v[0]===null&&v[1]===null){el.remove();return;}
  if(op==="hit") mark();
  document.getElementById("fvT").textContent=(v[0]||0).toLocaleString("en-US");
  document.getElementById("fvA").textContent=(v[1]||0).toLocaleString("en-US");
 });
}
if(document.readyState==="loading") document.addEventListener("DOMContentLoaded",mount); else mount();
})();
