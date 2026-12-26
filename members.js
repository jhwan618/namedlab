/* NAMED Lab — "Members" page: Weekly Idea Scout (password-gated, AES-GCM encrypted posts in scout.enc.json) */
(function(){
"use strict";
var DATA_URL="scout.enc.json";
var CSS=[
".ms-wrap{max-width:860px;margin:0 auto}",
".ms-top{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:28px;flex-wrap:wrap}",
".ms-seg{display:inline-flex;background:#f4f6fa;border-radius:999px;padding:3px;border:1px solid #e3e8f0}",
".ms-seg button{border:0;background:transparent;font:600 12.5px var(--font,system-ui);color:#5b6474;padding:6px 14px;border-radius:999px;cursor:pointer;min-height:34px}",
".ms-seg button[aria-pressed=true]{background:#fff;color:#0a2040;box-shadow:0 1px 3px rgba(10,32,64,.14)}",
".ms-link{border:0;background:transparent;color:#0f4fa8;font:600 14px var(--font,system-ui);cursor:pointer;padding:8px 0;min-height:40px}",
".ms-lock{max-width:420px;margin:8px auto;background:#fff;border:1px solid #e3e8f0;border-radius:24px;padding:36px 32px;text-align:center;box-shadow:0 18px 50px -30px rgba(10,32,64,.35)}",
".ms-lock svg{display:block;margin:0 auto 14px}",
".ms-lock h2{font-size:22px;letter-spacing:-.02em;margin:0;color:#16191f}",
".ms-lock p{color:#5b6474;font-size:14.5px;line-height:1.55;margin:8px 0 22px}",
".ms-lock label{display:block;text-align:left;font-size:12.5px;font-weight:600;color:#0a2040;margin-bottom:6px}",
".ms-lock input{width:100%;box-sizing:border-box;font:600 22px var(--font,system-ui);letter-spacing:.4em;text-align:center;padding:12px 14px;border:1px solid #cdd6e3;border-radius:14px;outline:none;background:#fbfcfe}",
".ms-lock input:focus{border-color:#0f4fa8;box-shadow:0 0 0 4px rgba(15,79,168,.12)}",
".ms-go{margin-top:14px;width:100%;min-height:48px;border:0;border-radius:14px;background:#0a2040;color:#fff;font:600 15px var(--font,system-ui);cursor:pointer}",
".ms-go:disabled{opacity:.6;cursor:progress}",
".ms-err{color:#b4232f;font-size:13px;min-height:18px;margin-top:10px}",
".ms-cards{display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:16px}",
".ms-card{display:flex;flex-direction:column;gap:10px;text-align:left;background:#fff;border:1px solid #e3e8f0;border-radius:20px;padding:22px;cursor:pointer;font:inherit;color:inherit;transition:transform .2s,box-shadow .2s}",
".ms-card:hover{transform:translateY(-2px);box-shadow:0 16px 40px -24px rgba(10,32,64,.35)}",
".ms-meta{display:flex;gap:8px;align-items:center;font-size:12.5px;color:#5b6474}",
".ms-no{font-weight:700;color:#0f4fa8;letter-spacing:.04em}",
".ms-card h3{font-size:19px;line-height:1.35;letter-spacing:-.015em;margin:2px 0 0}",
".ms-card p{font-size:14px;line-height:1.55;color:#5b6474;margin:0}",
".ms-tags{display:flex;flex-wrap:wrap;gap:6px;margin-top:4px}",
".ms-tag{font-size:11.5px;font-weight:600;color:#0a2040;background:#e8eff9;border-radius:999px;padding:4px 10px}",
".ms-card.ms-latest{grid-column:1/-1;background:linear-gradient(135deg,#0a2040,#14407e);color:#fff;border:0;padding:32px}",
".ms-card.ms-latest .ms-meta,.ms-card.ms-latest p{color:#c9d7ee}.ms-card.ms-latest .ms-no{color:#9fd0ff}.ms-card.ms-latest h3{font-size:clamp(22px,2.6vw,30px)}",
".ms-card.ms-latest .ms-tag{background:rgba(255,255,255,.14);color:#fff}",
".ms-pins{display:grid;gap:12px;margin-bottom:8px}",
".ms-h2.ms-h2f{margin-top:4px}",
".ms-h2 span{text-align:right}",
".ms-pin{display:flex;align-items:center;gap:18px;text-align:left;width:100%;background:#fffaf0;border:1px solid #ecd9b4;border-radius:20px;padding:20px 22px;cursor:pointer;font:inherit;color:inherit;transition:transform .2s,box-shadow .2s}",
".ms-pin:hover{transform:translateY(-2px);box-shadow:0 16px 40px -24px rgba(128,87,10,.45)}",
".ms-pin .ms-pi{flex:none;width:48px;height:48px;border-radius:14px;background:#0a2040;display:grid;place-items:center}",
".ms-pin .ms-pt{min-width:0;flex:1}",
".ms-pin .ms-meta{color:#80570a}.ms-pin .ms-no{color:#9b6a10}",
".ms-pin h3{font-size:18px;line-height:1.35;letter-spacing:-.015em;margin:4px 0 0}",
".ms-pin p{font-size:13.5px;line-height:1.55;color:#5b6474;margin:4px 0 0}",
".ms-pin .ms-go2{flex:none;font-size:13px;font-weight:600;color:#0f4fa8;white-space:nowrap}",
"html[data-theme=dark] .ms-pin{background:rgba(192,138,42,.12);border-color:rgba(192,138,42,.35)}html[data-theme=dark] .ms-pin p{color:inherit;opacity:.75}html[data-theme=dark] .ms-pin .ms-meta,html[data-theme=dark] .ms-pin .ms-no{color:#e3b860}",
".ms-docact{display:flex;gap:10px;flex-wrap:wrap;margin:22px 0 0}",
".ms-btn{display:inline-flex;align-items:center;justify-content:center;min-height:44px;padding:0 20px;border-radius:12px;font:600 14px var(--font,system-ui);text-decoration:none;cursor:pointer;border:1px solid #cdd6e3;background:#fff;color:#0a2040}",
".ms-btn.pri{background:#0a2040;border-color:#0a2040;color:#fff}",
".ms-btn[aria-disabled=true]{opacity:.55;pointer-events:none}",
".ms-frame{margin-top:22px;width:100%;height:min(82vh,1100px);border:1px solid #e3e8f0;border-radius:16px;background:#f4f6fa;display:block}",
".ms-docact a.ms-btn{text-decoration:none}",
".ms-sty{display:flex;flex-wrap:wrap;gap:8px;margin-top:24px}.ms-sty button{min-height:44px;padding:0 18px;border-radius:999px;border:1px solid #cdd6e3;background:#fff;color:#33415a;font:600 14px var(--font,system-ui);cursor:pointer}.ms-sty button[aria-pressed=true]{background:#0f4fa8;border-color:#0f4fa8;color:#fff}.ms-sty button:focus-visible{outline:2px solid #3b7fd0;outline-offset:2px}.ms-styn{margin-top:12px!important}",
"html[data-theme=dark] .ms-sty button:not([aria-pressed=true]){background:transparent;border-color:rgba(255,255,255,.28);color:#d5e1f3}",
".ms-slides{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-top:24px}.ms-slides img{display:block;width:100%;height:auto;border-radius:10px;box-shadow:0 0 0 1px rgba(10,32,64,.12)}@media(max-width:700px){.ms-slides{grid-template-columns:1fr}}",
".ms-dmsg{margin-top:22px;padding:28px;border-radius:16px;background:#f4f6fa;color:#5b6474;text-align:center;font-size:14.5px}",
".ms-mobnote{display:none}",
"@media(max-width:700px){.ms-mobnote{display:block}.ms-pin .ms-pi{display:none}.ms-pin{flex-wrap:wrap}.ms-pin .ms-go2{width:100%}.ms-frame{display:none}}",
".ms-h2{display:flex;align-items:baseline;justify-content:space-between;margin:44px 0 18px;gap:12px}.ms-h2 b{font-size:24px;letter-spacing:-.02em}.ms-h2 span{color:#5b6474;font-size:14px}",
".ms-empty{background:#f4f6fa;border-radius:20px;padding:40px 28px;text-align:center;color:#5b6474;font-size:15px;line-height:1.6}",
".ms-art h1{font-size:clamp(28px,4vw,44px);line-height:1.14;letter-spacing:-.03em;margin:14px 0 0;color:#16191f}",
".ms-dek{font-family:var(--ms-serif);font-size:clamp(17px,2vw,20px);line-height:1.65;color:#3b4454;margin:18px 0 0}",
".ms-by{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin:24px 0 0;padding:14px 0;border-top:1px solid #e3e8f0;border-bottom:1px solid #e3e8f0;font-size:13px;color:#5b6474}",
".ms-dot{width:4px;height:4px;border-radius:50%;background:#b9c3d3}",
".ms-pick{margin:32px 0 8px;padding:24px 26px;background:#0a2040;color:#fff;border-radius:18px}",
".ms-pick small{display:block;font-size:11.5px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#9fd0ff;margin-bottom:8px}",
".ms-pick b{display:block;font-size:19px;line-height:1.4;letter-spacing:-.01em}",
".ms-pick p{margin:8px 0 0;color:#d5e1f3;font-size:15px;line-height:1.65}",
".ms-recent{margin-top:12px;padding:16px 20px;border:1px solid #e3e8f0;border-radius:14px;font-size:14px;line-height:1.6;color:#3b4454}",
".ms-recent small{display:block;font-size:11.5px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:#0f4fa8;margin-bottom:6px}",
".ms-recent ul{margin:0;padding-left:18px}",
".ms-con{margin-top:56px}",
".ms-num{display:flex;align-items:center;gap:10px;font-size:12.5px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:#0f4fa8}",
".ms-num i{font-style:normal;display:inline-grid;place-items:center;width:28px;height:28px;border-radius:50%;background:#0a2040;color:#fff;font-size:13px;letter-spacing:0}",
".ms-con h2{font-size:clamp(21px,2.6vw,26px);line-height:1.3;letter-spacing:-.02em;margin:12px 0 0;color:#16191f}",
".ms-claim{margin:16px 0 0;padding:4px 0 4px 18px;border-left:3px solid #22b3c3;font-family:var(--ms-serif);font-size:18.5px;line-height:1.65;color:#0a2040}",
".ms-rows{margin-top:18px;border-top:1px solid #e3e8f0}",
".ms-row{display:grid;grid-template-columns:150px minmax(0,1fr);gap:16px;padding:14px 0;border-bottom:1px solid #e3e8f0}",
".ms-row dt{font-size:12.5px;font-weight:700;color:#0f4fa8;letter-spacing:.02em;padding-top:2px}",
".ms-row dd{margin:0;font-size:15px;line-height:1.7;color:#262c37}",
".ms-row.ms-risk dt{color:#c2364e}.ms-row.ms-fig dd{background:#fbf6ef;border-radius:10px;padding:10px 14px}",
".ms-tbl{width:100%;border-collapse:collapse;font-size:14px;margin-top:6px}",
".ms-tbl th{text-align:left;font-size:11.5px;letter-spacing:.06em;text-transform:uppercase;color:#5b6474;padding:8px;border-bottom:2px solid #0a2040;white-space:nowrap}",
".ms-tbl td{padding:10px 8px;border-bottom:1px solid #e3e8f0;vertical-align:top;line-height:1.55}",
".ms-tbl tr:first-child td{background:#f3f7fc;font-weight:700;color:#0a2040}",
".ms-tw{overflow-x:auto}",
".ms-note{font-size:14px;color:#5b6474;line-height:1.65}.ms-note ul{padding-left:18px;margin:6px 0}",
".ms-src{columns:2;column-gap:28px;font-size:13px;line-height:1.55;color:#5b6474}.ms-src p{margin:0 0 10px;break-inside:avoid}.ms-src b{color:#16191f;font-weight:600}",
".ms-sec{margin-top:56px}.ms-sec>h3{font-size:12.5px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#5b6474;margin:0 0 10px;padding-bottom:8px;border-bottom:1px solid #e3e8f0}",
"html[lang=ko] .ms-pick small,html[lang=ko] .ms-recent small,html[lang=ko] .ms-sec>h3{letter-spacing:.02em}",
"@media(max-width:700px){.ms-row{grid-template-columns:1fr;gap:4px}.ms-src{columns:1}.ms-lock{padding:28px 22px}}",
"@media(prefers-reduced-motion:reduce){.ms-card{transition:none}}",
".links a.ms-nav{opacity:1;color:#9b6a10;font-weight:600}",
".links a.ms-nav svg{color:#c08a2a}",
".links a.ms-nav:hover{color:#80570a;text-decoration:none}",
".links a.ms-nav[aria-current=page]{color:#80570a;font-weight:700}",
".ms-assets{display:grid;grid-template-columns:repeat(auto-fill,minmax(190px,1fr));gap:14px}",
".ms-art h1,.ms-con h2,.ms-pin h3,.ms-pin p,.ms-ab b,.ms-ab span,.ms-aall .ms-note,.ms-ft span,.ms-lt,.ms-toc span{word-break:keep-all;overflow-wrap:anywhere}",
".ms-fold{margin-top:44px;border:1px solid #e3e8f0;border-radius:20px;background:#fff}",
".ms-fold summary{display:flex;align-items:center;justify-content:space-between;gap:16px;padding:20px 22px;cursor:pointer;list-style:none;border-radius:20px}.ms-fold summary::-webkit-details-marker{display:none}.ms-fold summary:focus-visible,.ms-li:focus-visible,.ms-toc button:focus-visible{outline:3px solid rgba(15,79,168,.35);outline-offset:2px}",
".ms-ft b{display:block;font-size:18px;letter-spacing:-.015em;color:#16191f}.ms-ft span{display:block;font-size:13.5px;line-height:1.5;color:#5b6474;margin-top:3px}",
".ms-fo{flex:none;display:inline-flex;align-items:center;gap:6px;font-size:13px;font-weight:600;color:#0f4fa8}.ms-fo svg{transition:transform .2s}.ms-fo .c{display:none}.ms-fold[open] .ms-fo .c{display:inline}.ms-fold[open] .ms-fo .o{display:none}.ms-fold[open] .ms-fo svg{transform:rotate(180deg)}",
".ms-fb{padding:4px 22px 24px}",
".ms-list{list-style:none;margin:0;padding:0;border-top:1px solid #0a2040}.ms-list li{border-bottom:1px solid #e3e8f0}",
".ms-li{display:grid;grid-template-columns:44px minmax(0,1fr) auto;gap:16px;align-items:baseline;width:100%;padding:22px 4px;border:0;background:transparent;text-align:left;font:inherit;color:inherit;cursor:pointer}",
".ms-ln{font-size:15px;font-weight:700;color:#0f4fa8;font-variant-numeric:tabular-nums}.ms-lh{display:block;font-size:18.5px;font-weight:700;line-height:1.42;letter-spacing:-.015em;color:#16191f;transition:color .15s}.ms-li:hover .ms-lh{color:#0f4fa8}",
".ms-feat{display:block;width:100%;padding:36px 36px 32px;border:0;border-radius:24px;background:linear-gradient(135deg,#0a2040,#14407e);color:#fff;text-align:left;font:inherit;cursor:pointer;word-break:keep-all;overflow-wrap:anywhere;transition:box-shadow .2s}.ms-feat:hover{box-shadow:0 22px 48px -26px rgba(10,32,64,.75)}.ms-feat:focus-visible{outline:3px solid rgba(15,79,168,.45);outline-offset:3px}",
".ms-fm{display:flex;align-items:center;gap:12px;font-size:13.5px;color:#c9d7ee;font-variant-numeric:tabular-nums}.ms-fm em{font-style:normal;font-weight:700;color:#0a2040;background:#fff;border-radius:999px;padding:4px 12px}",
".ms-fh{display:block;font-size:clamp(23px,3vw,33px);font-weight:700;line-height:1.3;letter-spacing:-.025em;margin-top:18px;text-wrap:balance}.ms-fd{display:block;font-size:15.5px;line-height:1.7;color:#d5e1f3;margin-top:14px;max-width:62ch}.ms-fg{display:inline-block;font-size:14.5px;font-weight:600;color:#fff;margin-top:22px}.ms-feat:hover .ms-fg{text-decoration:underline;text-underline-offset:4px}",
".ms-h2.ms-h2p{margin:36px 0 14px}.ms-h2.ms-h2p b{font-size:18px}",
"@media(max-width:700px){.ms-h2{flex-wrap:wrap;gap:2px 12px}.ms-h2 b{white-space:nowrap}.ms-h2 span{word-break:keep-all}.ms-feat{padding:24px 20px 22px;border-radius:20px}}",
".ms-ld{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;font-size:14.5px;line-height:1.6;color:#5b6474;margin-top:6px}.ms-li time{font-size:13px;color:#5b6474;white-space:nowrap;font-variant-numeric:tabular-nums}",
".ms-toc{margin:28px 0 0;padding:20px 22px;border:1px solid #e3e8f0;border-radius:16px;background:#f7f9fc}.ms-toc>b{display:block;font-size:14px;color:#16191f;margin-bottom:6px}.ms-toc ol{list-style:none;margin:0;padding:0}",
".ms-toc button{display:flex;gap:12px;width:100%;padding:9px 0;border:0;background:transparent;text-align:left;font:500 15px/1.5 var(--font,system-ui);color:#262c37;cursor:pointer}.ms-toc button:hover span{color:#0f4fa8;text-decoration:underline;text-underline-offset:3px}.ms-toc i{flex:none;width:18px;font-style:normal;font-weight:700;color:#0f4fa8;font-variant-numeric:tabular-nums}.ms-toc small{display:block;font-size:12.5px;color:#5b6474}",
".ms-con,.ms-sec{scroll-margin-top:92px}",
"@media(max-width:700px){.ms-li{grid-template-columns:30px minmax(0,1fr);gap:4px 10px;padding:18px 0}.ms-li time{grid-column:2;grid-row:1}.ms-ln{grid-row:1}.ms-lt{grid-column:2}.ms-lh{font-size:17px}.ms-fold summary{padding:18px 16px}.ms-fb{padding:2px 14px 18px}}",
"html[data-theme=dark] .ms-fold{background:transparent;border-color:rgba(255,255,255,.14)}html[data-theme=dark] .ms-ft b,html[data-theme=dark] .ms-lh,html[data-theme=dark] .ms-toc>b,html[data-theme=dark] .ms-toc button{color:#fff}html[data-theme=dark] .ms-ft span,html[data-theme=dark] .ms-ld,html[data-theme=dark] .ms-li time,html[data-theme=dark] .ms-toc small{color:#a9b5c9}html[data-theme=dark] .ms-list{border-top-color:rgba(255,255,255,.5)}html[data-theme=dark] .ms-list li{border-color:rgba(255,255,255,.12)}html[data-theme=dark] .ms-toc{background:rgba(255,255,255,.05);border-color:rgba(255,255,255,.12)}html[data-theme=dark] .ms-ln,html[data-theme=dark] .ms-toc i,html[data-theme=dark] .ms-fo,html[data-theme=dark] .ms-li:hover .ms-lh{color:#8fbcf0}",
".ms-asub{font-size:15px;font-weight:700;margin:22px 0 12px;color:#16191f}.ms-asub:first-child{margin-top:0}",
".ms-as{border:1px solid #e3e8f0;border-radius:18px;background:#fff;overflow:hidden;display:flex;flex-direction:column}",
".ms-ai{height:138px;display:grid;place-items:center;background:#f7f9fc}.ms-ai.dk{background:#0a2040}.ms-ai img{max-width:82%;max-height:112px;width:auto;height:auto;display:block}",
".ms-ab{padding:12px 14px 14px;display:flex;flex-direction:column;gap:2px;flex:1}.ms-ab b{font-size:14.5px;line-height:1.35}.ms-ab span{font-size:12.5px;line-height:1.45;color:#5b6474}",
".ms-dls{display:flex;gap:8px;margin-top:auto;padding-top:10px}.ms-dls .ms-btn{flex:1;min-height:40px;padding:0 8px;font-size:13px;border-radius:10px}",
".mg-h{margin-top:38px;padding-top:24px;border-top:1px solid #e3e8f0}html[data-theme=dark] .mg-h{border-color:rgba(255,255,255,.14)}",
".mg-p{margin:-4px 0 14px}.mg{margin:0;border:1px solid #cfdcee;border-radius:16px;overflow:hidden;background:#f8fbff}.mg svg{display:block;width:100%;height:auto;font-family:var(--font,system-ui,sans-serif)}.mg-m,.mg-l{display:none!important}",
".mg-l{list-style:none;counter-reset:g;margin:14px 0 0;padding:0;display:grid;gap:12px}.mg-l li{counter-increment:g;display:grid;grid-template-columns:28px 1fr;column-gap:10px}.mg-l li::before{content:counter(g);grid-row:1/3;width:24px;height:24px;border-radius:50%;background:#0f4fa8;color:#fff;font-size:13px;font-weight:700;display:grid;place-items:center}.mg-l b{font-size:15px;line-height:1.5}.mg-l span{font-size:13.5px;line-height:1.5;color:#5b6474;grid-column:2}",
".mg-c{margin-top:22px}.mg-ch b{display:block;font-size:15px}.mg-ch span{display:block;font-size:13.5px;line-height:1.55;color:#5b6474;margin-top:3px}.mg-c ul{list-style:none;margin:10px 0 0;padding:0}.mg-c li{display:grid;grid-template-columns:26px 92px 84px 1fr auto;align-items:center;gap:12px;padding:11px 2px;border-top:1px solid #e3e8f0;font-size:14.5px}.mg-c i{width:24px;height:24px;border-radius:50%;box-shadow:0 0 0 1px rgba(10,32,64,.12)}.mg-c code{font:500 13px ui-monospace,Menlo,Consolas,monospace}.mg-v{display:flex;gap:8px;margin:-6px 0}.mg-v img{display:block}",
".mg-l b,.mg-l span,.mg-c span,.mg-p{word-break:keep-all}html[data-theme=dark] .mg-l span,html[data-theme=dark] .mg-ch span{color:inherit;opacity:.75}html[data-theme=dark] .mg-c li{border-color:rgba(255,255,255,.14)}",
"@media(max-width:700px){.mg-d{display:none!important}.mg-m{display:block!important}.mg-l{display:grid!important}.mg-c li{grid-template-columns:26px 1fr auto;gap:4px 12px}.mg-c li span{grid-column:2/4;color:#5b6474;font-size:13.5px}.mg-v{grid-column:3;grid-row:2;justify-self:end;margin:2px 0 0}.mg-c li code{justify-self:end}.mg-c li:last-child span{grid-column:2;align-self:start}html[data-theme=dark] .mg-c li span{color:inherit;opacity:.75}}",
".ms-aall{margin-top:18px;display:flex;align-items:center;gap:14px;flex-wrap:wrap}.ms-aall .ms-note{margin:0}",
"@media(max-width:700px){.ms-assets{grid-template-columns:1fr 1fr;gap:10px}.ms-ai{height:112px}.ms-ai img{max-height:88px}.ms-ab{padding:10px 12px 12px}}",
"html[data-theme=dark] .ms-as{background:#121a29;border-color:rgba(255,255,255,.12)}html[data-theme=dark] .ms-asub,html[data-theme=dark] .ms-ab b{color:#fff}html[data-theme=dark] .ms-ab span{color:#a9b5c9}html[data-theme=dark] .ms-ai{background:#f7f9fc}html[data-theme=dark] .ms-ai.dk{background:#0a2040}",
":root{--ms-serif:'Iowan Old Style','Charter',Georgia,'Noto Serif KR','Nanum Myeongjo',serif}"
].join("\n");
var T={ko:{lockT:"랩 멤버 전용",lockP:"NAMED Lab 구성원만 볼 수 있는 공간입니다. 비밀번호를 입력해 주세요.",pw:"비밀번호",go:"열기",bad:"비밀번호가 맞지 않습니다.",wait:"여는 중…",fail:"글을 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.",issues:"지난 글",count:function(n){return n+"개의 글";},back:"← 목록으로",relock:"잠그기",
 empty:"아직 올라온 글이 없습니다.",pick:"월요일 착수 과제",recent:"최근 출판 — 중복 회피",by:"NAMED Lab · Weekly Idea Scout",min:function(n){return "읽는 데 "+n+"분";},
 pinL:"고정",docs:"랩 문서",docsS:"신규 구성원은 먼저 읽어 주세요",scout:"Weekly Idea Scout",scoutS:"전기방사 신분야 아이디어",latest:"최신",toc:"목차",open:"새 창에서 열기",dl:"PDF 다운로드",dload:"문서를 여는 중…",dfail:"문서를 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.",dmob:"모바일에서는 \u2018새 창에서 열기\u2019로 읽어 주세요.",pages:function(n){return n+"쪽 PDF";},slides:function(n){return "슬라이드 "+n+"장 PPT";},dlP:"PPT 다운로드",get:"받기 →",sl:"슬라이드",sty:"스타일",styN:function(n){return n+"가지 스타일";},read:"읽기 →",as:"로고 · 마스코트",asS:"내려받기 파일, 로고와 마스코트 설명, 색상표",asO:"펼치기",asC:"접기",asG:{logo:"랩 로고",mascot:"마스코트"},asAll:"전체 내려받기 (ZIP)",asN:"배경은 모두 투명합니다. 인쇄에는 SVG, 문서와 슬라이드에는 PNG를 쓰세요.",asW:"파일을 여는 중…",asF:"파일을 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.",
 L:{trigger:"촉발 논문",why:"원 논문의 차별점",es:"전기방사의 필연성",edge:"우리 랩의 차별화",fig1:"Figure 1",feas:"실현 가능성",risk:"리스크"},
 rank:"순위 — 신규성 × 실현성",cols:["순위","컨셉","신규성","실현성","필요 역량"],cov:"조사 범위와 한계",src:"Sources"},
en:{lockT:"Lab members only",lockP:"This space is for NAMED Lab members. Please enter the password.",pw:"Password",go:"Unlock",bad:"That password is not correct.",wait:"Unlocking…",fail:"Could not load the posts. Please try again shortly.",issues:"Past issues",count:function(n){return n+" issues";},back:"← All issues",relock:"Lock",
 empty:"No posts yet.",pick:"Start on Monday",recent:"Just published — do not repeat",by:"NAMED Lab · Weekly Idea Scout",min:function(n){return n+" min read";},
 pinL:"Pinned",docs:"Lab documents",docsS:"New members, start here",scout:"Weekly Idea Scout",scoutS:"New fields for electrospinning",latest:"Latest",toc:"Contents",open:"Open in new tab",dl:"Download PDF",dload:"Opening the document…",dfail:"Could not load the document. Please try again shortly.",dmob:"On mobile, use Open in new tab to read it.",pages:function(n){return n+"-page PDF";},slides:function(n){return n+"-slide PPT";},dlP:"Download PPT",get:"Get →",sl:"Slide",sty:"Style",styN:function(n){return n+" styles";},read:"Read →",as:"Logo · Mascot",asS:"Downloads, the logo and mascot explained, color codes",asO:"Open",asC:"Close",asG:{logo:"Lab logo",mascot:"Mascot"},asAll:"Download all (ZIP)",asN:"All files have a transparent background. Use SVG for print, PNG for documents and slides.",asW:"Opening the files…",asF:"Could not load the files. Please try again shortly.",
 L:{trigger:"Trigger",why:"Why it got in",es:"Why electrospinning",edge:"Our edge",fig1:"Figure 1",feas:"Feasibility",risk:"Risk"},
 rank:"Ranking — novelty × feasibility",cols:["Rank","Concept","Novelty","Feasibility","New capability"],cov:"Coverage and limits",src:"Sources"}};
var lang="ko",posts=null,view=null,enc=null,root=null,pinned=[],docUrl={},assets=null,abuf=null,asOpen=false,listY=0,tst=0;
try{var sl=localStorage.getItem("msLang");if(sl==="en"||sl==="ko")lang=sl;}catch(e){}
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
function b64(s){return Uint8Array.from(atob(s),function(c){return c.charCodeAt(0);});}
function getEnc(){if(enc)return Promise.resolve(enc);return fetch(DATA_URL+"?t="+Date.now(),{cache:"no-store"}).then(function(r){if(!r.ok)throw new Error("http");return r.json();}).then(function(j){enc=j;return j;});}
function unlock(pw){return getEnc().then(function(E){var te=new TextEncoder();
 return crypto.subtle.importKey("raw",te.encode(pw),"PBKDF2",false,["deriveKey"]).then(function(km){
 return crypto.subtle.deriveKey({name:"PBKDF2",salt:b64(E.s),iterations:E.n,hash:"SHA-256"},km,{name:"AES-GCM",length:256},false,["decrypt"]);}).then(function(k){
 return crypto.subtle.decrypt({name:"AES-GCM",iv:b64(E.i)},k,b64(E.c));}).then(function(pt){var d=JSON.parse(new TextDecoder().decode(pt));pinned=(d.pinned||[]).slice();assets=d.assets||null;var P=(d.posts||[]).slice();P.sort(function(a,b){return String(b.date).localeCompare(String(a.date));});return P;});});}
function words(c){var s=JSON.stringify(c||{});return s.length;}
function mins(p){var n=words(p[lang]);return Math.max(2,Math.round(n/(lang==="ko"?900:1500)));}
function render(){var t=T[lang];if(!root)return;if(view&&!known(view))view=null;document.querySelectorAll("[data-ms-l]").forEach(function(b){b.setAttribute("aria-pressed",b.getAttribute("data-ms-l")===lang);});
 var top='<div class="ms-top"><div>'+(view?'<button type="button" class="ms-link" id="msBack">'+t.back+'</button>':'')+'</div><div style="display:flex;align-items:center;gap:10px"><div class="ms-seg" role="group" aria-label="Language"><button type="button" data-ms-l="ko" aria-pressed="'+(lang==="ko")+'">KR</button><button type="button" data-ms-l="en" aria-pressed="'+(lang==="en")+'">EN</button></div>'+(posts?'<button type="button" class="ms-link" id="msRelock">'+t.relock+'</button>':'')+'</div></div>';
 var body;
 if(!posts){body='<div class="ms-lock"><svg width="44" height="44" viewBox="0 0 44 44" aria-hidden="true"><rect x="9" y="19" width="26" height="19" rx="5" fill="#0a2040"/><path d="M15 19v-5a7 7 0 0 1 14 0v5" fill="none" stroke="#0f4fa8" stroke-width="3.2" stroke-linecap="round"/><circle cx="22" cy="28" r="2.6" fill="#dfa56a"/></svg><h2>'+t.lockT+'</h2><p>'+t.lockP+'</p><form id="msForm"><label for="msPw">'+t.pw+'</label><input id="msPw" type="password" inputmode="numeric" autocomplete="current-password" required><button class="ms-go" type="submit">'+t.go+'</button><div class="ms-err" id="msErr" role="alert"></div></form></div>';}
 else if(view&&view.indexOf("pin:")===0){var q=pinned.filter(function(x){return "pin:"+x.id===view;})[0];body=q?docView(q):"";}
 else if(view){var p=posts.filter(function(x){return x.id===view;})[0];body=p?article(p):"";}
 else if(!posts.length){body=pinsHtml()+'<div class="ms-empty">'+t.empty+'</div>'+assetsHtml();}
 else{body=pinsHtml()+'<div class="ms-h2'+(pinned.length?'':' ms-h2f')+'"><b>'+t.scout+'</b><span>'+t.scoutS+'</span></div>'+feat(posts[0])+(posts.length>1?'<div class="ms-h2 ms-h2p"><b>'+t.issues+'</b><span>'+t.count(posts.length-1)+'</span></div><ol class="ms-list">'+posts.slice(1).map(function(p){var c=p[lang]||p.en||p.ko;return '<li><button type="button" class="ms-li" data-ms-id="'+esc(p.id)+'"><span class="ms-ln">'+String(p.no).padStart(2,"0")+'</span><span class="ms-lt"><span class="ms-lh">'+esc(c.title)+'</span><span class="ms-ld">'+esc(c.dek)+'</span></span><time>'+esc(p.date)+'</time></button></li>';}).join("")+'</ol>':'')+assetsHtml();}
 root.innerHTML='<div class="ms-wrap">'+top+body+'</div>';
 root.querySelectorAll("[data-ms-l]").forEach(function(b){b.onclick=function(){lang=b.getAttribute("data-ms-l");try{localStorage.setItem("msLang",lang);}catch(e){}render();};});
 var f=document.getElementById("msForm");if(f)f.onsubmit=function(e){e.preventDefault();var btn=root.querySelector(".ms-go"),pw=document.getElementById("msPw").value,er=document.getElementById("msErr");btn.disabled=true;btn.textContent=t.wait;er.textContent="";
  unlock(pw).then(function(P){posts=P;try{sessionStorage.setItem("msPw",pw);}catch(_){}render();}).catch(function(x){btn.disabled=false;btn.textContent=t.go;er.textContent=(x&&x.message==="http")?t.fail:t.bad;var i=document.getElementById("msPw");if(i)i.select();});};
 var bk=document.getElementById("msBack");if(bk)bk.onclick=closeView;
 var rl=document.getElementById("msRelock");if(rl)rl.onclick=function(){if(stId())try{history.replaceState(null,"");}catch(_){}posts=null;view=null;pinned=[];assets=null;abuf=null;Object.keys(docUrl).forEach(function(k){try{URL.revokeObjectURL(docUrl[k]);}catch(_){}});docUrl={};try{sessionStorage.removeItem("msPw");}catch(_){}render();};
 root.querySelectorAll("[data-ms-pin]").forEach(function(b){b.onclick=function(){openView("pin:"+b.getAttribute("data-ms-pin"));};});
 if(view&&view.indexOf("pin:")===0)loadDoc(view.slice(4));
 root.querySelectorAll("[data-ms-st]").forEach(function(b){b.onclick=function(){tst=+b.getAttribute("data-ms-st");var y=window.scrollY;render();window.scrollTo({top:y,left:0,behavior:"instant"});var n=root.querySelector('[data-ms-st="'+tst+'"]');if(n)n.focus({preventScroll:true});};});
 root.querySelectorAll("[data-ms-to]").forEach(function(b){b.onclick=function(){var x=document.getElementById("ms-"+b.getAttribute("data-ms-to"));if(x)x.scrollIntoView({block:"start",behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"});};});
 var ad=document.getElementById("msAssets");if(ad)ad.ontoggle=function(){asOpen=ad.open;};
 root.querySelectorAll("[data-ms-as]").forEach(function(b){b.onclick=function(){getAsset(b.getAttribute("data-ms-as"));};});
 root.querySelectorAll("[data-ms-id]").forEach(function(b){b.onclick=function(){openView(b.getAttribute("data-ms-id"));};});}
function pinsHtml(){var t=T[lang];if(!pinned.length)return "";return '<div class="ms-h2 ms-h2f"><b>'+t.docs+'</b><span>'+t.docsS+'</span></div><div class="ms-pins">'+pinned.map(function(q){var c=q[lang]||q.ko||q.en;return '<button type="button" class="ms-pin" data-ms-pin="'+esc(q.id)+'"><span class="ms-pi">'+(q.type==="pptx"?'<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="4.5" width="19" height="13" rx="1.8" fill="#fff"/><path d="M6 8.5h7M6 11.5h4" stroke="#0f4fa8" stroke-width="1.6" stroke-linecap="round"/><path d="M14.5 14.5v-2.5M17.5 14.5V9.5" stroke="#c08a2a" stroke-width="1.8" stroke-linecap="round"/><path d="M12 17.5V21M8.5 21h7" stroke="#cdd6e3" stroke-width="1.6" stroke-linecap="round"/></svg>':'<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h8l4 4v14H6z" fill="#fff"/><path d="M14 3v4h4" fill="#cdd6e3"/><path d="M9 12h6M9 15h6M9 18h4" stroke="#0f4fa8" stroke-width="1.6" stroke-linecap="round"/></svg>')+'</span><span class="ms-pt"><span class="ms-meta"><span class="ms-no">\ud83d\udccc '+esc(t.pinL)+' \u00b7 '+esc(c.label||"")+'</span>'+(q.pages?'<span>'+(c.meta?esc(c.meta):q.type==="pptx"?t.slides(q.pages)+(q.vars?" \u00b7 "+t.styN(q.vars.length+1):""):t.pages(q.pages))+'</span>':'')+'</span><h3>'+esc(c.title)+'</h3><p>'+esc(c.dek)+'</p></span><span class="ms-go2">'+(q.type==="pptx"?t.get:t.read)+'</span></button>';}).join("")+'</div>';}
function feat(p){var t=T[lang],c=p[lang]||p.en||p.ko;return '<button type="button" class="ms-feat" data-ms-id="'+esc(p.id)+'"><span class="ms-fm"><em>'+t.latest+'</em><span>ISSUE '+String(p.no).padStart(2,"0")+'</span><time>'+esc(p.date)+'</time></span><span class="ms-fh">'+esc(c.title)+'</span>'+(c.dek?'<span class="ms-fd">'+esc(c.dek)+'</span>':'')+'<span class="ms-fg">'+t.read+'</span></button>';}
/* an opened post or document is its own step in the browser history, so Back returns to the list */
function stId(){var h=null;try{h=history.state;}catch(e){}return h&&h.ms?h.ms:null;}
function known(id){return !posts||posts.some(function(p){return p.id===id;})||pinned.some(function(q){return "pin:"+q.id===id;});}
function topOf(){root.scrollIntoView({block:"start",behavior:"instant"});}
function openView(id){listY=window.scrollY;try{history.pushState({ms:id},"");}catch(e){}view=id;render();topOf();}
function closeView(){if(stId()){history.back();return;}view=null;render();window.scrollTo({top:listY,left:0,behavior:"instant"});}
window.addEventListener("popstate",function(){if(!root||location.hash!=="#members")return;var id=stId();if(id&&!known(id))id=null;if(id===view)return;view=id;render();
 if(id)topOf();else{window.scrollTo({top:listY,left:0,behavior:"instant"});requestAnimationFrame(function(){window.scrollTo({top:listY,left:0,behavior:"instant"});});}});
/* mascot design note: blueprint-style figure, part list for phones, color table */
var MG={ko:{h:"마스코트 디자인 노트",p:"전기방사의 원리와 랩의 네 연구 분야를 거미 한 마리에 담았습니다.",th:["전기방사되는 실","바늘 끝에서 뻗어 나와","휘날리는 전기방사 제트"],hd:["머리: 테일러 콘","전기장이 끌어당겨","뾰족해진 고분자 액적"],rs:["연구하는 모습","고글, 실험 가운,","용액이 든 시린지"],lg:"다리 네 개 = 네 연구 분야",f:"분야",ct:"한밭대 색이 쓰인 곳",cs:"한밭대 로고의 골드, 코랄, 청록, 블루 계열을 마스코트에 맞게 조정했습니다.",c:[["골드","몸과 머리"],["진한 골드","거미 다리"],["코랄","전기방사되는 실, 시린지 속 용액"],["청록","고글 끈"],["블루","학생 버전의 과잠, 교수 버전의 정장"]],cap:"마스코트의 실, 머리, 다리, 연구 도구가 뜻하는 것을 선으로 표시한 그림",pr:"교수 버전 마스코트",sd:"학생 버전 마스코트"},
en:{h:"Mascot design note",p:"The physics of electrospinning and the lab's four research fields, drawn as one spider.",th:["Electrospun thread","The jet leaves the tip","and whips into a fiber"],hd:["Head: Taylor cone","A polymer droplet pulled","to a point by the field"],rs:["At work in the lab","Goggles, lab coat and","a solution-filled syringe"],lg:"Four legs = four research fields",f:"FIELD",ct:"Where the Hanbat colors go",cs:"The gold, coral, teal and blue of the university logo, tuned for the mascot.",c:[["Gold","Body and head"],["Deep gold","Spider legs"],["Coral","Electrospun thread, solution in the syringe"],["Teal","Goggle strap"],["Blue","Student varsity jacket, professor suit"]],cap:"Drawing with lines showing what the mascot's thread, head, legs and tools stand for",pr:"Professor version of the mascot",sd:"Student version of the mascot"}},
MGF=[["Functional","Micro/Nanofibers"],["Micro/Nano Manufacturing","& Integration"],["Wearable Diagnostics","& Therapeutics"],["Flexible Electronics,","Wearable Devices","& Robotics"]],MGC=["#F1BD74","#D99A52","#E85D6C","#1097B9","#2A5298"];
function mgGrid(w,h,id){return '<defs><pattern id="'+id+'" width="80" height="80" patternUnits="userSpaceOnUse"><path d="M16 0V80M32 0V80M48 0V80M64 0V80M0 16H80M0 32H80M0 48H80M0 64H80" stroke="#e4ecf7" stroke-width="1"/><path d="M0 0V80M0 0H80" stroke="#cfdcee" stroke-width="1.4"/></pattern></defs><rect width="'+w+'" height="'+h+'" fill="#f8fbff"/><rect width="'+w+'" height="'+h+'" fill="url(#'+id+')"/>';}
function guideHtml(){var g=MG[lang]||MG.ko,L='fill="none" stroke="#0f4fa8" stroke-width="1.6"';
 var tx=function(x,y,a,s,w,c,t){return '<text x="'+x+'" y="'+y+'" text-anchor="'+a+'" font-size="'+s+'" font-weight="'+w+'" fill="'+c+'">'+esc(t)+'</text>';};
 var dot=function(x,y,c){return '<circle cx="'+x+'" cy="'+y+'" r="5.5" fill="'+c+'" stroke="#fff" stroke-width="2.2"/><circle cx="'+x+'" cy="'+y+'" r="7.2" fill="none" stroke="#0f4fa8" stroke-width="1.2"/>';};
 var hex=function(x,y,a,c){var e=a==="end";return '<circle cx="'+(e?x-7:x+7)+'" cy="'+(y-5)+'" r="7" fill="'+c+'"/>'+tx(e?x-21:x+21,y,a,14,600,"#41506b",c);};
 var lab=function(x,y,a,t,c){return tx(x,y,a,18.5,700,"#0a2040",t[0])+tx(x,y+24,a,15,500,"#41506b",t[1])+tx(x,y+44,a,15,500,"#41506b",t[2])+(c?hex(x,y+69,a,c):"");};
 var fld=function(x,y,a,i){return tx(x,y,a,13,700,"#0f4fa8",g.f+" 0"+(i+1))+tx(x,y+21,a,16,700,"#0a2040",MGF[i][0])+tx(x,y+41,a,16,700,"#0a2040",MGF[i][1])+(MGF[i][2]?tx(x,y+61,a,16,700,"#0a2040",MGF[i][2]):"");};
 var d='<svg class="mg-d" viewBox="0 0 900 640" role="img" aria-label="'+esc(g.cap)+'">'+mgGrid(900,640,"mgA")+
 '<g fill="none" stroke="#9db8dc" stroke-width="1.2"><path d="M450 28V612M250 336H650" stroke-dasharray="14 5 3 5"/><circle cx="450" cy="336" r="146" stroke-dasharray="5 5"/><path d="M450 200L372 262M450 200L528 262" stroke-dasharray="4 4"/><path d="M270 60V583M264 60H276M264 583H276"/></g><g fill="none" stroke="#0f4fa8" stroke-width="2"><path d="M18 40V18H40M860 18H882V40M882 600V622H860M40 622H18V600"/></g>'+
 '<image href="mascot-researcher.svg" x="262" y="60" width="376" height="522.6"/>'+
 '<path '+L+' d="M470 113H640L656 100H668M442 238H300L250 176H232M549 306L650 268H668M583 447L650 268M330 482L270 450H232M336 538L262 560H232M590 492L650 450H668M566 538L640 560H668"/>'+
 dot(470,113,MGC[2])+dot(442,238,MGC[0])+dot(549,306,MGC[3])+dot(583,447,MGC[2])+dot(330,482,MGC[1])+dot(336,538,MGC[1])+dot(590,492,MGC[1])+dot(566,538,MGC[1])+
 lab(678,92,"start",g.th,MGC[2])+lab(222,168,"end",g.hd,MGC[0])+lab(678,260,"start",g.rs,MGC[3])+
 tx(222,376,"end",lang==="ko"?16:14,700,"#0a2040",g.lg)+hex(222,400,"end",MGC[1])+fld(222,440,"end",0)+fld(222,550,"end",1)+fld(678,440,"start",2)+fld(678,550,"start",3)+'</svg>';
 var num=function(x,y,n){return '<circle cx="'+x+'" cy="'+y+'" r="12" fill="#0f4fa8"/>'+tx(x,y+4.6,"middle",13,700,"#fff",n);};
 var m='<svg class="mg-m" viewBox="0 0 360 400" role="img" aria-label="'+esc(g.cap)+'">'+mgGrid(360,400,"mgB")+'<path d="M180 14V386M50 209H310" fill="none" stroke="#9db8dc" stroke-dasharray="14 5 3 5"/><circle cx="180" cy="209" r="94" fill="none" stroke="#9db8dc" stroke-dasharray="5 5"/><image href="mascot-researcher.svg" x="60" y="33" width="240" height="333.6"/><path '+L+' d="M193 66H290M175 147L70 110M243 190L318 160M265 280L318 160M104 302L36 262M107 338L36 352M270 308L324 270M254 338L324 352"/>'+
 dot(193,66,MGC[2])+dot(175,147,MGC[0])+dot(243,190,MGC[3])+dot(265,280,MGC[2])+dot(104,302,MGC[1])+dot(107,338,MGC[1])+dot(270,308,MGC[1])+dot(254,338,MGC[1])+num(302,66,1)+num(58,106,2)+num(322,152,3)+num(26,257,4)+num(26,354,5)+num(334,265,6)+num(334,354,7)+'</svg>';
 var li=[g.th,g.hd,g.rs].map(function(t){return '<li><b>'+esc(t[0])+'</b><span>'+esc(t[1]+" "+t[2])+'</span></li>';}).join("")+MGF.map(function(t,i){return '<li><b>'+esc(t.join(" "))+'</b><span>'+esc((lang==="ko"?"다리 ":"Leg ")+(i+1)+" · "+g.f+" 0"+(i+1))+'</span></li>';}).join("");
 return '<div class="ms-asub mg-h">'+g.h+'</div><p class="ms-note mg-p">'+g.p+'</p><figure class="mg">'+d+m+'</figure><ol class="mg-l">'+li+'</ol><div class="mg-c"><div class="mg-ch"><b>'+g.ct+'</b><span>'+g.cs+'</span></div><ul>'+g.c.map(function(c,i){return '<li><i style="background:'+MGC[i]+'"></i><b>'+esc(c[0])+'</b><code>'+MGC[i]+'</code><span>'+esc(c[1])+'</span>'+(i===4?'<div class="mg-v"><img src="mascot-student.svg" alt="'+esc(g.sd)+'" width="40" height="56"><img src="mascot-professor.svg" alt="'+esc(g.pr)+'" width="40" height="56"></div>':'')+'</li>';}).join("")+'</ul></div>';}
/* logo design note, same drawing style as the mascot note */
var LG={ko:{h:"로고 디자인 노트",p:"톱니 안에서 섬유가 뽑혀 나와 감기는 과정을 J자 모양의 선으로 담았습니다.",nz:["노즐","용액이 나오는","전기방사 노즐"],ln:["나란한 선","가지런히 정렬된 섬유이자","퍼져 나가는 센서 신호"],gr:["톱니","랩의 바탕인","기계공학과 제조 기술"],sp:["나선","감기며 쌓이는","나노섬유"],ct:"로고에 쓰인 한밭대 색",cs:"한밭대 로고의 네 가지 색 계열입니다. 어두운 배경에는 네 색을 모두 밝게 바꾼 파일을 쓰면 됩니다.",c:[["네이비","톱니, 노즐, 바깥 선"],["청록","둘째 선"],["코랄","셋째 선"],["골드","가운데 나선"]],cap:"로고의 톱니, 노즐, 나란한 선, 나선이 뜻하는 것을 선으로 표시한 그림"},
en:{h:"Logo design note",p:"Fibers drawn from a nozzle curve into a J and wind up inside a gear.",nz:["Nozzle","The electrospinning","nozzle"],ln:["Parallel lines","Aligned fibers, and","sensor signals spreading out"],gr:["Gear","Mechanical engineering","and manufacturing"],sp:["Spiral","Nanofiber winding up","into a mat"],ct:"Hanbat colors in the logo",cs:"The four color families of the university logo. On dark backgrounds, use the file with all four colors lightened.",c:[["Navy","Gear, nozzle, outer line"],["Teal","Second line"],["Coral","Third line"],["Gold","Spiral at the center"]],cap:"Drawing with lines showing what the logo's gear, nozzle, parallel lines and spiral stand for"}},LGC=["#24589E","#22B3C3","#E85D6C","#DFA56A"];
function logoGuideHtml(){var g=LG[lang]||LG.ko,L='fill="none" stroke="#0f4fa8" stroke-width="1.6"';
 var tx=function(x,y,a,s,w,c,t){return '<text x="'+x+'" y="'+y+'" text-anchor="'+a+'" font-size="'+s+'" font-weight="'+w+'" fill="'+c+'">'+esc(t)+'</text>';};
 var dot=function(x,y,c){return '<circle cx="'+x+'" cy="'+y+'" r="5.5" fill="'+c+'" stroke="#fff" stroke-width="2.2"/><circle cx="'+x+'" cy="'+y+'" r="7.2" fill="none" stroke="#0f4fa8" stroke-width="1.2"/>';};
 var hex=function(x,y,a,c){var e=a==="end";return '<circle cx="'+(e?x-7:x+7)+'" cy="'+(y-5)+'" r="7" fill="'+c+'"/>'+tx(e?x-21:x+21,y,a,14,600,"#41506b",c);};
 var lab=function(x,y,a,t,c){return tx(x,y,a,18.5,700,"#0a2040",t[0])+tx(x,y+24,a,15,500,"#41506b",t[1])+tx(x,y+44,a,15,500,"#41506b",t[2])+c.map(function(k,i){return hex(x,y+69+i*22,a,k);}).join("");};
 var d='<svg class="mg-d" viewBox="0 0 900 560" role="img" aria-label="'+esc(g.cap)+'">'+mgGrid(900,560,"lgA")+
 '<g fill="none" stroke="#9db8dc" stroke-width="1.2"><path d="M466 30V530M250 294H690" stroke-dasharray="14 5 3 5"/><circle cx="466" cy="294" r="190" stroke-dasharray="5 5"/><circle cx="466" cy="294" r="156" stroke-dasharray="4 4"/><path d="M577 30V530M549 60V500M520 90V470" stroke-dasharray="3 6"/></g><g fill="none" stroke="#0f4fa8" stroke-width="2"><path d="M18 40V18H40M860 18H882V40M882 520V542H860M40 542H18V520"/></g>'+
 '<image href="logo.svg" x="270" y="70" width="361" height="420"/>'+
 '<path '+L+' d="M577 103H640L650 97H668M577 215H640L660 267H668M549 235H630L660 267H668M520 257H620L660 267H668M314 294H250L240 300H232M457 275V104H232"/>'+
 dot(577,103,LGC[0])+dot(577,215,LGC[0])+dot(549,235,LGC[1])+dot(520,257,LGC[2])+dot(314,294,LGC[0])+dot(457,275,LGC[3])+
 lab(678,90,"start",g.nz,[LGC[0]])+lab(678,262,"start",g.ln,[LGC[0],LGC[1],LGC[2]])+lab(222,96,"end",g.sp,[LGC[3]])+lab(222,294,"end",g.gr,[LGC[0]])+'</svg>';
 var num=function(x,y,n){return '<circle cx="'+x+'" cy="'+y+'" r="12" fill="#0f4fa8"/>'+tx(x,y+4.6,"middle",13,700,"#fff",n);};
 var m='<svg class="mg-m" viewBox="0 0 360 330" role="img" aria-label="'+esc(g.cap)+'">'+mgGrid(360,330,"lgB")+'<path d="M179 14V316M40 177H320" fill="none" stroke="#9db8dc" stroke-dasharray="14 5 3 5"/><circle cx="179" cy="177" r="113" fill="none" stroke="#9db8dc" stroke-dasharray="5 5"/><image href="logo.svg" x="62" y="44" width="215" height="250"/><path '+L+' d="M244 63H310M88 177H40M244 127L310 150M228 140L310 150M211 155L310 150M173 166V30H100"/>'+
 dot(244,63,LGC[0])+dot(88,177,LGC[0])+dot(244,127,LGC[0])+dot(228,140,LGC[1])+dot(211,155,LGC[2])+dot(173,166,LGC[3])+num(318,63,1)+num(322,150,2)+num(92,30,3)+num(30,177,4)+'</svg>';
 return '<div class="ms-asub mg-h">'+g.h+'</div><p class="ms-note mg-p">'+g.p+'</p><figure class="mg">'+d+m+'</figure><ol class="mg-l">'+[g.nz,g.ln,g.sp,g.gr].map(function(t){return '<li><b>'+esc(t[0])+'</b><span>'+esc(t[1]+" "+t[2])+'</span></li>';}).join("")+'</ol><div class="mg-c"><div class="mg-ch"><b>'+g.ct+'</b><span>'+g.cs+'</span></div><ul>'+g.c.map(function(c,i){return '<li><i style="background:'+LGC[i]+'"></i><b>'+esc(c[0])+'</b><code>'+LGC[i]+'</code><span>'+esc(c[1])+'</span></li>';}).join("")+'</ul></div>';}
function assetsHtml(){var t=T[lang];if(!assets||!assets.items)return "";
 var one=function(q,i){var c=q[lang]||q.ko;return '<div class="ms-as"><div class="ms-ai'+(q.dk?' dk':'')+'"><img alt="'+esc(t.asG[q.g]+" "+c[0])+'" src="'+esc(q.th)+'"></div><div class="ms-ab"><b>'+esc(c[0])+'</b><span>'+esc(c[1])+'</span><div class="ms-dls">'+["svg","png"].map(function(e){return '<button type="button" class="ms-btn" data-ms-as="'+i+':'+e+'" aria-label="'+esc(t.asG[q.g]+" "+c[0]+" "+e.toUpperCase())+'">'+e.toUpperCase()+'</button>';}).join("")+'</div></div></div>';};
 return '<details class="ms-fold" id="msAssets"'+(asOpen?' open':'')+'><summary><span class="ms-ft"><b>'+t.as+'</b><span>'+t.asS+'</span></span><span class="ms-fo"><span class="o">'+t.asO+'</span><span class="c">'+t.asC+'</span><svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M3 5l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></span></summary><div class="ms-fb">'+["logo","mascot"].map(function(g){return '<div class="ms-asub">'+t.asG[g]+'</div><div class="ms-assets">'+assets.items.map(function(q,i){return q.g===g?one(q,i):"";}).join("")+'</div>';}).join("")+
 '<div class="ms-aall"><button type="button" class="ms-btn pri" data-ms-as="all">'+t.asAll+' · '+(assets.size/1048576).toFixed(1)+' MB</button><p class="ms-note" id="msAsMsg" role="status">'+t.asN+'</p></div>'+logoGuideHtml()+guideHtml()+'</div></details>';}
function save(part,type,name){var u=URL.createObjectURL(new Blob([part],{type:type})),a=document.createElement("a");a.href=u;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(u);},60000);}
function getAsset(id){var A=assets,m=document.getElementById("msAsMsg"),t=T[lang];if(!A)return;if(m)m.textContent=t.asW;
 (abuf?Promise.resolve(abuf):fetch(A.file,{cache:"force-cache"}).then(function(r){if(!r.ok)throw new Error("http");return r.arrayBuffer();}).then(function(buf){return crypto.subtle.importKey("raw",b64(A.k),"AES-GCM",false,["decrypt"]).then(function(k){return crypto.subtle.decrypt({name:"AES-GCM",iv:b64(A.iv)},k,buf);});}).then(function(p){if(assets===A)abuf=p;return p;})).then(function(p){
 if(id==="all")save(p,"application/zip",A.name);else{var s=id.split(":"),f=A.items[+s[0]][s[1]];save(p.slice(f[1],f[1]+f[2]),s[1]==="svg"?"image/svg+xml":"image/png",f[0]);}
 m=document.getElementById("msAsMsg");if(m)m.textContent=T[lang].asN;}).catch(function(){m=document.getElementById("msAsMsg");if(m)m.textContent=T[lang].asF;});}
/* template styles: tst 0 = base file, n = q.vars[n-1] */
function sty(q){return q.vars&&tst?Object.assign({},q.vars[tst-1],{id:q.id+":"+tst,type:q.type}):q;}
function docView(q){var t=T[lang],c=q[lang]||q.ko||q.en,m=q,sel="";
 if(q.vars){var L=[q.base].concat(q.vars);sel='<div class="ms-sty" role="group" aria-label="'+t.sty+'">'+L.map(function(v,i){return '<button type="button" data-ms-st="'+i+'" aria-pressed="'+(i===tst)+'">'+esc((v[lang]||v.ko)[0])+'</button>';}).join("")+'</div><p class="ms-note ms-styn">'+esc((L[tst][lang]||L[tst].ko)[1])+'</p>';q=sty(q);}
 var u=docUrl[q.id];
 if(q.type==="pptx")return '<article class="ms-art"><div class="ms-meta"><span class="ms-no">\ud83d\udccc '+esc(t.pinL)+' \u00b7 '+esc(c.label||"")+'</span>'+(m.date?'<span>'+esc(m.date)+'</span>':'')+'</div><h1>'+esc(c.title)+'</h1><p class="ms-dek">'+esc(c.dek||"")+'</p>'+sel+'<div class="ms-docact"><a class="ms-btn pri" id="msDl" download="'+esc(q.name)+'" href="'+(u||"#")+'" aria-disabled="'+(!u)+'">'+t.dlP+' \u00b7 '+(q.size/1048576).toFixed(1)+' MB</a></div>'+(c.note?'<p class="ms-note" style="margin-top:14px">'+esc(c.note)+'</p>':'')+
 (u?'<div class="ms-slides">'+q.pv.map(function(_,i){return '<img alt="'+t.sl+' '+(i+1)+'" width="'+(q.dim||[1280,720])[0]+'" height="'+(q.dim||[1280,720])[1]+'" src="'+docUrl[q.id+"#"+i]+'">';}).join("")+'</div>':'<div class="ms-dmsg" id="msDmsg">'+t.dload+'</div>')+'</article>';
 return '<article class="ms-art"><div class="ms-meta"><span class="ms-no">\ud83d\udccc '+esc(t.pinL)+' \u00b7 '+esc(c.label||"")+'</span>'+(q.date?'<span>'+esc(q.date)+'</span>':'')+'</div><h1>'+esc(c.title)+'</h1>'+(c.dek?'<p class="ms-dek">'+esc(c.dek)+'</p>':'')+
 '<div class="ms-docact"><a class="ms-btn pri" id="msOpen" target="_blank" rel="noopener" href="'+(u||"#")+'" aria-disabled="'+(!u)+'">'+t.open+'</a><a class="ms-btn" id="msDl" download="'+esc(q.name||(q.id+".pdf"))+'" href="'+(u||"#")+'" aria-disabled="'+(!u)+'">'+t.dl+'</a></div>'+
 (u?'<iframe class="ms-frame" title="'+esc(c.title)+'" src="'+u+'#view=FitH"></iframe><p class="ms-note ms-mobnote" style="margin-top:14px">'+t.dmob+'</p>':'<div class="ms-dmsg" id="msDmsg">'+t.dload+'</div>')+'</article>';}
function loadDoc(pid){var p0=pinned.filter(function(x){return x.id===pid;})[0];if(!p0)return;var q=p0.vars&&tst?p0.vars[tst-1]:p0,id=sty(p0).id,ty=p0.type;if(docUrl[id]||q._busy)return;q._busy=1;
 fetch(q.file+"?t="+Date.now(),{cache:"no-store"}).then(function(r){if(!r.ok)throw new Error("http");return r.arrayBuffer();}).then(function(buf){
 return crypto.subtle.importKey("raw",b64(q.k),"AES-GCM",false,["decrypt"]).then(function(k){return crypto.subtle.decrypt({name:"AES-GCM",iv:b64(q.iv)},k,buf);});}).then(function(pt){
 if(ty==="pptx"){q.pv.forEach(function(v,i){docUrl[id+"#"+i]=URL.createObjectURL(new Blob([pt.slice(v[0],v[0]+v[1])],{type:"image/jpeg"}));});docUrl[id]=URL.createObjectURL(new Blob([pt.slice(0,q.size)],{type:"application/vnd.openxmlformats-officedocument.presentationml.presentation"}));}
 else docUrl[id]=URL.createObjectURL(new Blob([pt],{type:"application/pdf"}));q._busy=0;if(view==="pin:"+pid&&sty(p0).id===id)render();}).catch(function(){q._busy=0;var m=document.getElementById("msDmsg");if(m&&sty(p0).id===id)m.textContent=T[lang].dfail;});}
function article(p){var t=T[lang],c=p[lang]||p.en||p.ko,L=t.L;
 var h='<article class="ms-art"><div class="ms-meta"><span class="ms-no">ISSUE '+String(p.no).padStart(2,"0")+'</span><span>'+esc(p.date)+'</span>'+(p.window?'<span class="ms-dot"></span><span>'+esc(p.window)+'</span>':'')+'</div><h1>'+esc(c.title)+'</h1>'+(c.dek?'<p class="ms-dek">'+esc(c.dek)+'</p>':'')+
 '<div class="ms-by"><span>'+t.by+'</span><span class="ms-dot"></span><span>'+t.min(mins(p))+'</span>'+'</div>';
 var toc=(c.concepts||[]).map(function(k,i){return ["c"+i,k.title,k.field];});if(c.ranking&&c.ranking.length)toc.push(["rank",t.rank]);if(c.coverage&&c.coverage.length)toc.push(["cov",t.cov]);if(p.sources&&p.sources.length)toc.push(["src",t.src]);
 if(toc.length>1)h+='<nav class="ms-toc" aria-label="'+t.toc+'"><b>'+t.toc+'</b><ol>'+toc.map(function(x,i){return '<li><button type="button" data-ms-to="'+x[0]+'"><i>'+(i+1)+'</i><span>'+(x[2]?'<small>'+esc(x[2])+'</small>':'')+esc(x[1])+'</span></button></li>';}).join("")+'</ol></nav>';
 if(c.pick)h+='<div class="ms-pick"><small>'+t.pick+'</small><b>'+esc(c.pick.title)+'</b>'+(c.pick.why?'<p>'+esc(c.pick.why)+'</p>':'')+'</div>';
 if(c.recent&&c.recent.length)h+='<div class="ms-recent"><small>'+t.recent+'</small><ul>'+c.recent.map(function(x){return '<li>'+esc(x)+'</li>';}).join("")+'</ul></div>';
 (c.concepts||[]).forEach(function(k,i){h+='<section class="ms-con" id="ms-c'+i+'"><div class="ms-num"><i>'+(i+1)+'</i>'+esc(k.field||"")+'</div><h2>'+esc(k.title)+'</h2>'+(k.claim?'<p class="ms-claim">'+esc(k.claim)+'</p>':'')+'<dl class="ms-rows">'+
  ["trigger","why","es","edge","fig1","feas","risk"].filter(function(f){return k[f];}).map(function(f){return '<div class="ms-row'+(f==="risk"?" ms-risk":f==="fig1"?" ms-fig":"")+'"><dt>'+L[f]+'</dt><dd>'+esc(k[f])+'</dd></div>';}).join("")+'</dl></section>';});
 if(c.ranking&&c.ranking.length)h+='<section class="ms-sec" id="ms-rank"><h3>'+t.rank+'</h3><div class="ms-tw"><table class="ms-tbl"><thead><tr>'+t.cols.map(function(x){return '<th>'+x+'</th>';}).join("")+'</tr></thead><tbody>'+c.ranking.map(function(r,i){return '<tr><td>'+(i+1)+'</td><td>'+esc(r.concept)+'</td><td>'+esc(r.novelty)+'</td><td>'+esc(r.feas)+'</td><td>'+esc(r.need)+'</td></tr>';}).join("")+'</tbody></table></div>'+(c.monday?'<p class="ms-note" style="margin-top:14px">'+esc(c.monday)+'</p>':'')+'</section>';
 if(c.coverage&&c.coverage.length)h+='<section class="ms-sec" id="ms-cov"><h3>'+t.cov+'</h3><div class="ms-note"><ul>'+c.coverage.map(function(x){return '<li>'+esc(x)+'</li>';}).join("")+'</ul></div></section>';
 if(p.sources&&p.sources.length)h+='<section class="ms-sec" id="ms-src"><h3>'+t.src+'</h3><div class="ms-src">'+p.sources.map(function(s){var u=String(s.u||"");var ok=/^https?:\/\//.test(u);return '<p><b>'+esc(s.t)+'</b><br>'+esc(s.j||"")+(ok?'<br><a href="'+esc(u)+'" target="_blank" rel="noopener noreferrer">'+esc(u.replace(/^https?:\/\/(www\.)?/,""))+'</a>':'')+'</p>';}).join("")+'</div></section>';
 return h+'</article>';}
function mount(){if(document.getElementById("msApp"))return;
 var st=document.createElement("style");st.textContent=CSS;document.head.appendChild(st);
 try{if(typeof PAGES!=="undefined"&&PAGES.indexOf("members")<0)PAGES.push("members");}catch(e){}
 var links=document.getElementById("links");
 if(links&&!links.querySelector('a[href="#members"]')){var a=document.createElement("a");a.href="#members";a.className="ms-nav";a.innerHTML='<svg width="11" height="12" viewBox="0 0 11 12" aria-hidden="true" style="margin-right:6px;vertical-align:-1px"><rect x=".5" y="5" width="10" height="6.5" rx="2" fill="currentColor"/><path d="M2.8 5V3.6a2.7 2.7 0 0 1 5.4 0V5" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>Members';var cta=links.querySelector(".cta");links.insertBefore(a,cta||null);}
 var main=document.querySelector("main");if(!main)return;
 var pg=document.createElement("div");pg.className="page";pg.setAttribute("data-page","members");
 pg.innerHTML='<section class="sub-hero"><div class="wrap"><p class="eyebrow">For lab members</p><h1 class="h-xl" style="font-size:clamp(40px,6vw,72px)">Inside the lab.</h1><p class="lead">Manuals, weekly research ideas and shared files.</p></div></section><section class="band"><div class="wrap"><div id="msApp"></div></div></section>';
 main.appendChild(pg);root=document.getElementById("msApp");
 if(location.hash==="#members")view=stId();
 var pw=null;try{pw=sessionStorage.getItem("msPw");}catch(e){}
 (pw?unlock(pw).then(function(P){posts=P;}).catch(function(){}):Promise.resolve()).then(render);
 try{if(location.hash==="#members"&&typeof route==="function")route(true);}catch(e){}
}
document.addEventListener("click",function(e){var a=e.target&&e.target.closest&&e.target.closest('a[href="#members"]');if(!a)return;if(view&&location.hash==="#members"&&stId()){e.preventDefault();listY=0;history.back();return;}if(view){view=null;render();}});
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",mount);else mount();
})();
