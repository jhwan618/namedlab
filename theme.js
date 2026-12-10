/* NAMED Lab — dark mode. Follows the device setting until the visitor picks a theme with the nav button. */
(function(){
"use strict";
var KEY="namedTheme", root=document.documentElement, mq=matchMedia("(prefers-color-scheme: dark)");
function saved(){try{return localStorage.getItem(KEY);}catch(e){return null;}}
function current(){return saved()||(mq.matches?"dark":"light");}
function apply(t){ if(t==="dark") root.setAttribute("data-theme","dark"); else root.removeAttribute("data-theme"); sync(); }
apply(current());

var D='html[data-theme=dark]';
var CSS=[
D+"{--bg:#0b1220;--bg-alt:#0f1829;--card:#131d30;--card2:#18243b;--ink:#e6ebf4;--muted:#97a6bf;--line:#223049;--blue:#6ea8ff;color-scheme:dark}",
D+" body{background:var(--bg);color:var(--ink)}",
D+" .card,"+D+" .rcard .art,"+D+" .rfig,"+D+" .pfig,"+D+" .pos div,"+D+" .sheet,"+D+" .vsheet,"+D+" .vsheet.wide .vstage,"+D+" .btn.del{background:var(--card)}",
D+" [style*='background:#fff']{background:var(--card)!important}",
D+" .art,"+D+" .fig,"+D+" .figp{background:var(--card2)}",
D+" .alt .card{box-shadow:none}",
D+" .pill{background:rgba(110,168,255,.14);color:#9cc4ff}",
D+" .pill.ghost{background:none;color:var(--muted)}",
D+" .pill.reg,"+D+" .pst.reg{background:rgba(64,190,120,.16);color:#7fdca6}",
D+" .pst.fil{background:rgba(255,170,60,.16);color:#ffbf6b}",
D+" .ptl b{color:#c9d5ea}",
D+" .vbody{color:#cfd8e6}",
D+" .vclose,"+D+" .vnav{background:rgba(19,29,48,.9);color:#fff}",
D+" .sheet input:not([type=checkbox]):not([type=file]),"+D+" .sheet textarea,"+D+" .sheet select,"+D+" .pager .goto input{background:var(--card2);color:var(--ink)}",
D+" .btn.light{background:#fff;color:#0a2040}",
D+" .hbnu img{filter:brightness(0) invert(1);opacity:.85}",
D+" .sub-hero svg,"+D+" .sub-hero img{filter:brightness(.9) saturate(.95)}",
D+" .figp img,"+D+" .fig img,"+D+" .rfig img,"+D+" .pfig img{background:#fff}",
D+" ::selection{background:rgba(110,168,255,.35)}",
/* glass in dark: the bar stays dark glass everywhere */
D+" body.lg .nav::before{background:rgba(20,30,50,.55);box-shadow:inset 0 0 0 .5px rgba(255,255,255,.16),inset 0 1px 0 rgba(255,255,255,.1),0 8px 28px rgba(0,0,0,.35)}",
D+" body.lg .nav.dark::before{background:rgba(255,255,255,.07)}",
D+" body.lg .nav .brand,"+D+" body.lg .links>a,"+D+" body.lg .dd>a,"+D+" body.lg .links a[aria-current]{color:#fff}",
D+" body.lg .nav .brand small{color:rgba(255,255,255,.55)}",
D+" body.lg .links a.ms-nav{color:#f2c46b}",
D+" body.lg .lg-lens{background:rgba(255,255,255,.12)}",
D+" body.lg .burger span{background:#fff}",
D+" body.lg .ddm{background:rgba(16,26,44,.7);box-shadow:inset 0 0 0 .5px rgba(255,255,255,.18),inset 0 1px 0 rgba(255,255,255,.08),0 16px 40px rgba(0,0,0,.4)}",
D+" body.lg .ddm a{color:#fff}"+"\n"+D+" body.lg .ddm a:hover{background:rgba(255,255,255,.1)}",
"@media (max-width:820px){"+D+" body.lg .links{background:rgba(16,26,44,.78)}"+D+" body.lg .links a{color:#fff;border-bottom-color:rgba(255,255,255,.08)}"+D+" body.lg .links .dd .ddm{background:none}}",
D+" body.lg .chip,"+D+" body.lg .figb,"+D+" body.lg .search,"+D+" body.lg .pager,"+D+" body.lg .page[data-page=publications] .tools{background:rgba(24,36,59,.62);color:var(--ink);box-shadow:inset 0 0 0 .5px rgba(255,255,255,.12),inset 0 1px 0 rgba(255,255,255,.07),0 6px 18px rgba(0,0,0,.25)}",
D+" body.lg .page[data-page=publications] .tools{background:rgba(19,29,48,.86)}",
D+" body.lg .page[data-page=publications] .tools .chip,"+D+" body.lg .page[data-page=publications] .tools .search{background:transparent;box-shadow:none}",
D+" body.lg .page[data-page=publications] .tools .search{background:rgba(255,255,255,.06)}",
D+" body.lg .chip:hover,"+D+" body.lg .figb:hover{background:rgba(40,56,86,.85)}",
D+" body.lg .pager button{color:var(--ink)}",
D+" body.lg .pager button:hover:not(:disabled):not([aria-current=page]){background:rgba(255,255,255,.08);color:#fff}",
D+" body.lg .chip[aria-pressed=true],"+D+" body.lg .figb[aria-expanded=true],"+D+" body.lg .pager button[aria-current=page],"+D+" body.lg .page[data-page=publications] .tools .chip[aria-pressed=true]{background:#e6ebf4;color:#0a2040;box-shadow:inset 0 1px 0 #fff}",
D+" body.lg a.pill:not(.dark){background:rgba(110,168,255,.14);box-shadow:inset 0 0 0 .5px rgba(110,168,255,.3)}",
D+" body.lg .pt{background:rgba(236,241,248,.94)}",
D+" body.lg .pt:hover{background:#fff}",
D+" body.lg .pfig{background:rgba(24,36,59,.62)}",
D+" body.lg .mem .ph .mtag{background:rgba(16,26,44,.6);color:#fff}",
/* members tab */
D+" .ms-seg{background:var(--card);border-color:var(--line)}"+D+" .ms-seg button[aria-pressed=true]{background:#e6ebf4;color:#0a2040}",
D+" .ms-lock,"+D+" .ms-card{background:var(--card);border-color:var(--line)}",
D+" .ms-lock input{background:var(--card2);border-color:var(--line);color:var(--ink)}",
D+" .ms-tag{background:rgba(110,168,255,.14);color:#9cc4ff}",
D+" .ms-empty{background:var(--card);color:var(--muted)}",
D+" .ms-by,"+D+" .ms-recent,"+D+" .ms-rows,"+D+" .ms-row,"+D+" .ms-tbl td,"+D+" .ms-sec>h3{border-color:var(--line)}",
D+" .ms-recent{color:#c9d3e3}"+D+" .ms-by,"+D+" .ms-sec>h3{color:var(--muted)}",
D+" .ms-row.ms-fig dd{background:rgba(255,200,120,.08)}",
D+" .ms-tbl tr:first-child td{background:var(--card2);color:var(--ink)}",
D+" .ms-lock h2,"+D+" .ms-art h1,"+D+" .ms-con h2,"+D+" .ms-src b,"+D+" .ms-claim,"+D+" .ms-lock label{color:var(--ink)}",
D+" .ms-seg button,"+D+" .ms-lock p,"+D+" .ms-meta,"+D+" .ms-card p,"+D+" .ms-h2 span,"+D+" .ms-note,"+D+" .ms-src,"+D+" .ms-tbl th{color:var(--muted)}",
D+" .ms-dek{color:#c9d3e3}"+D+" .ms-tbl th{border-bottom-color:var(--line)}",
D+" .ms-lock svg{color:#9cc4ff}"+D+" .ms-go{background:#2f6fd6}",
D+" .links a.cta,"+D+" .btn.pri{background:#2f6fd6;color:#fff}"+D+" .btn.pri:hover{background:#3a7be6}",
".th-btn{display:inline-grid;place-items:center;width:34px;height:34px;margin-left:8px;border:0;border-radius:999px;background:transparent;color:inherit;cursor:pointer;flex:none;transition:background .25s,color .35s}",
".th-btn:hover{background:rgba(10,32,64,.07)}"+D+" .th-btn:hover,.nav.dark .th-btn:hover{background:rgba(255,255,255,.12)}",
".th-btn:focus-visible{outline:2px solid #6ea8ff;outline-offset:2px}",
".th-btn svg{width:18px;height:18px}",
".th-btn .moon{display:block}.th-btn .sun{display:none}"+D+" .th-btn .moon{display:none}"+D+" .th-btn .sun{display:block}",
"body.lg .nav.dark .th-btn,"+D+" body.lg .nav .th-btn{color:#fff}",
".nav .wrap{display:flex;align-items:center}",
"@media (min-width:821px){.th-btn{order:3}.nav .links{margin-left:auto}}",
"@media (max-width:820px){.th-btn{margin-left:auto;margin-right:2px}}"
].join("\n");

var btn=null;
function sync(){ if(!btn) return; var dark=root.getAttribute("data-theme")==="dark";
 btn.setAttribute("aria-label",dark?"Switch to light mode":"Switch to dark mode"); btn.setAttribute("aria-pressed",String(dark)); btn.title=dark?"라이트 모드":"다크 모드"; }

function mount(){
 var st=document.createElement("style"); st.textContent=CSS; document.head.appendChild(st);
 var wrap=document.querySelector("header.nav .wrap"); if(!wrap||document.querySelector(".th-btn")) return;
 btn=document.createElement("button"); btn.type="button"; btn.className="th-btn";
 btn.innerHTML='<svg class="moon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5a8.5 8.5 0 1 0 10.7 10.7z" fill="currentColor"/></svg>'+
  '<svg class="sun" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.2" fill="currentColor"/><g stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6"/></g></svg>';
 var burger=wrap.querySelector(".burger"); wrap.insertBefore(btn,burger||null);
 btn.addEventListener("click",function(){ var t=root.getAttribute("data-theme")==="dark"?"light":"dark"; try{localStorage.setItem(KEY,t);}catch(e){} apply(t); });
 sync();
}
mq.addEventListener&&mq.addEventListener("change",function(){ if(!saved()) apply(current()); });
if(document.readyState==="loading") document.addEventListener("DOMContentLoaded",mount); else mount();
})();
