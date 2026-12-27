#!/usr/bin/env python3
"""Print the two PDFs of a NAMED Lab Weekly Idea Scout issue from post.json and its figures.
Usage: python3 scout_pdf.py post.json figs/      -> NAMED_아이디어_스카우트_<id>_국문.pdf, NAMED_Idea_Scout_<id>_EN.pdf
Needs Playwright with Chrome or Chromium. post.json is the same file that scout_publish.py takes.
"""
import asyncio,base64,html,json,os,re,sys
if len(sys.argv)<3: sys.exit(__doc__)
POST=json.load(open(sys.argv[1],encoding='utf-8')); FIGS=sys.argv[2]
from playwright.async_api import async_playwright
e=html.escape
MM={'.webp':'image/webp','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg'}
def src(i):
    for x,m in MM.items():
        f=os.path.join(FIGS,i+x)
        if os.path.exists(f): return f'data:{m};base64,'+base64.b64encode(open(f,'rb').read()).decode()
    sys.exit('figure %s is missing in %s'%(i,FIGS))
CSS=''':root{--navy:#1F4E8C;--blue:#2E73BE;--sky:#33B5C7;--red:#E8476F;--gold:#D9A066;--ink:#1b2430;--mute:#66758a;--line:#dfe5ee;--tint:#f3f7fc}
*{box-sizing:border-box}html{-webkit-print-color-adjust:exact;print-color-adjust:exact}body{font-family:"Noto Sans CJK KR","Noto Sans KR","Malgun Gothic",sans-serif;font-size:9.6pt;line-height:1.52;color:var(--ink);margin:0;word-break:keep-all;overflow-wrap:anywhere}a{color:var(--blue);text-decoration:none}
.kicker{font-size:7.8pt;letter-spacing:2.2px;font-weight:700;color:var(--blue);text-transform:uppercase}h1{font-size:21pt;line-height:1.25;font-weight:700;color:var(--navy);margin:5px 0 6px;letter-spacing:-.4px}.dek{margin:0 0 6px;font-size:10pt}.meta{font-size:8.6pt;color:var(--mute)}
.bar{display:flex;height:4px;margin:12px 0 16px;border-radius:2px;overflow:hidden}.bar i:nth-child(1){flex:58;background:var(--navy)}.bar i:nth-child(2){flex:24;background:var(--sky)}.bar i:nth-child(3){flex:10;background:var(--red)}.bar i:nth-child(4){flex:8;background:var(--gold)}
.glance{display:grid;grid-template-columns:1fr 1fr;gap:10px}.box{border:1px solid var(--line);border-radius:6px;padding:10px 12px;font-size:8.8pt;line-height:1.55}.box.pick{background:var(--navy);border-color:var(--navy);color:#fff}.box h4{margin:0 0 4px;font-size:7.6pt;letter-spacing:.8px;color:var(--blue)}.box.pick h4{color:#bfe6ee}.box.pick b{font-size:11pt;display:block;margin-bottom:3px}.box ol{margin:0;padding-left:16px}.box li{margin-bottom:3px}
h2{font-size:8.6pt;letter-spacing:.8px;color:var(--mute);font-weight:700;margin:18px 0 8px;padding-bottom:5px;border-bottom:1px solid var(--line);break-after:avoid}
.cards{display:grid;grid-template-columns:1fr 1fr;gap:9px}.card{border:1px solid var(--line);border-radius:6px;padding:9px 11px;break-inside:avoid;font-size:8.4pt;line-height:1.5}.card .im{height:31mm;display:flex;align-items:center;justify-content:center;margin-bottom:5px}.card img{max-width:100%;max-height:31mm}.card small{font-size:7.3pt;font-weight:700;color:#17808f;display:block}.card b{display:block;font-size:9.6pt;line-height:1.4}.card p{margin:3px 0}.card .so{border-left:2px solid var(--sky);padding-left:7px}.cr{font-size:7.2pt;color:var(--mute)}
.concept{margin-top:26px}.chead{display:flex;align-items:flex-start;gap:12px;padding-bottom:8px;border-bottom:2px solid var(--navy);break-inside:avoid;break-after:avoid}.num{font-size:24pt;font-weight:700;color:var(--navy);line-height:1;min-width:30px}.chead h3{margin:0;font-size:13pt;line-height:1.3;letter-spacing:-.2px}.tag{display:inline-block;margin-top:4px;font-size:7.6pt;color:#17808f;border:1px solid var(--sky);border-radius:20px;padding:0 8px;line-height:1.7}
.claim{background:var(--tint);border-left:3px solid var(--sky);padding:7px 10px;margin-top:8px;font-weight:500;break-inside:avoid}.figs{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px;align-items:end}.figs figure,.fom{margin:0;break-inside:avoid}.figs img{display:block;max-width:100%;max-height:54mm;margin:0 auto}figcaption{font-size:7.6pt;color:var(--mute);margin-top:4px;line-height:1.4}figcaption b{color:var(--ink);font-weight:600}
.q{background:#fbf6ef;border-radius:6px;padding:8px 11px;margin-top:8px;font-size:10.4pt;font-weight:700;break-inside:avoid}.q small,.lt{display:block;font-size:7.6pt;color:#a8692a;font-weight:700}
.row{display:grid;grid-template-columns:31mm 1fr;gap:10px;padding:4px 0;border-bottom:1px solid var(--line);break-inside:avoid}.row>.lab{font-size:7.9pt;font-weight:700;color:var(--blue);padding-top:1.5px}.row.key>div:last-child{font-weight:600;color:var(--navy)}.row.risk>.lab{color:var(--red)}.row ul{margin:0;padding-left:14px}
.fom{display:grid;grid-template-columns:58% 1fr;gap:12px;align-items:center;margin-top:10px}.fom img{width:100%}.fom p{margin:3px 0 0;font-size:8.7pt}
.lw{margin-top:12px}.lad{list-style:none;margin:6px 0 0;padding:0;counter-reset:l}.lad li{counter-increment:l;position:relative;padding:0 0 7px 26px;break-inside:avoid}.lad li::before{content:counter(l);position:absolute;left:0;top:1px;width:16px;height:16px;border-radius:50%;border:1.5px solid var(--navy);color:var(--navy);font-size:7.6pt;font-weight:700;display:grid;place-items:center;line-height:1}.lad li:last-child::before{background:var(--navy);color:#fff}.lad em{font-style:normal;font-size:7.6pt;font-weight:700;color:#17808f;margin-right:6px}.lad b{font-size:9.4pt}.lad p{margin:0;font-size:8.8pt}
table{border-collapse:collapse;width:100%;font-size:8.8pt;margin:4px 0 6px;break-inside:avoid}th{text-align:left;font-size:7.8pt;color:var(--mute);padding:5px 8px;border-bottom:2px solid var(--navy);white-space:nowrap}td{padding:6px 8px;border-bottom:1px solid var(--line);vertical-align:top}tr.top td{background:var(--tint);font-weight:700;color:var(--navy)}.mt{display:inline-flex;gap:2px}.mt i{width:9px;height:4px;border-radius:2px;background:var(--line)}.mt i.on{background:var(--navy)}
.rd p{margin:0 0 6px;break-inside:avoid}.note{font-size:8.3pt;color:var(--mute);line-height:1.55}.note ul{margin:4px 0;padding-left:16px}.src{font-size:7.4pt;line-height:1.4;color:var(--mute);columns:2;column-gap:18px}.src p{margin:0 0 4px;break-inside:avoid}.src b{color:var(--ink);font-weight:500}'''
def cr(f): return f'<figcaption><b>{e(f.get("cap",""))}</b> {e(f["credit"])}</figcaption>'
def card_im(t): return f'<div class="im"><img src="{src(t["fig"]["id"])}"></div>' if t.get('fig') else ''
def mt(x):
    m=re.fullmatch(r'(\d)/5',x)
    return '<span class="mt">'+''.join('<i class="on"></i>' if i<int(m[1]) else '<i></i>' for i in range(5))+'</span>' if m else e(x)
def page(c,ko):
    L=lambda a,b:a if ko else b
    h=f'<!doctype html><html lang="{L("ko","en")}"><meta charset="utf-8"><style>{CSS}</style><body><div class="kicker">NAMED Lab · Weekly Idea Scout</div><h1>{e(c["title"])}</h1><p class="dek">{e(c["dek"])}</p><div class="meta">{POST["date"]} · {L("조사 기간","Literature window")} {POST["window"]} · NAMED Lab, Hanbat National University</div><div class="bar"><i></i><i></i><i></i><i></i></div>'
    p=c['pick']; h+=f'<div class="glance"><div class="box pick"><h4>{e(p["label"])}</h4><b>{e(p["title"])}</b>{e(p["why"])}</div><div class="box"><h4>{L("30초 요약","In 30 seconds")}</h4><ol>'+''.join(f'<li>{e(x)}</li>' for x in c['tldr'])+'</ol></div></div>'
    h+=f'<h2>{L("이번 주 동향","Signals this week")}</h2><div class="cards">'+''.join(f'<div class="card">{card_im(t)}<small>{e(t["axis"])}</small><b>{e(t["t"])}</b><p>{e(t["d"])}</p><p class="so">{e(t.get("so",""))}</p><a href="{t["u"]}">{e(t["j"])}</a><div class="cr">{e(t["fig"]["credit"]) if t.get("fig") else ""}</div></div>' for t in c['trends'])+'</div>'
    for n,k in enumerate(c['concepts'],1):
        h+=f'<section class="concept"><div style="break-inside:avoid"><div class="chead"><div class="num">{n}</div><div><h3>{e(k["title"])}</h3><span class="tag">{e(k["field"])}</span></div></div><div class="claim">{e(k["claim"])}</div><div class="figs">'+''.join(f'<figure><img src="{src(f["id"])}">{cr(f)}</figure>' for f in ([k['fig']] if k.get('fig') else [])+k.get('figs',[]))+f'</div></div><div class="q"><small>{L("핵심 질문","The question")}</small>{e(k["q"])}</div>'
        for r in k['rows']: h+=f'<div class="row {r.get("kind","")}"><div class="lab">{e(r["k"])}</div><div>'+('<ul>'+''.join(f'<li>{e(x)}</li>' for x in r['v'])+'</ul>' if isinstance(r['v'],list) else e(r['v']))+'</div></div>'
        if k.get('fom'): h+=f'<div class="fom"><img src="{src(k["fom"]["id"])}"><div><span class="lt">{L("FoM — 현재 수준과 우리가 지향하는 위치","FoM — where the field stands and where we aim")}</span><p>{e(k["fom"]["note"])}</p></div></div>'
        h+=f'<div class="lw"><span class="lt" style="color:var(--blue)">{L("스캐폴딩 — 첫걸음에서 Figure 1까지","Scaffold — from the first step to Figure 1")}</span><ol class="lad">'+''.join(f'<li><em>{e(x["w"])}</em><b>{e(x["t"])}</b><p>{e(x.get("d",""))}</p></li>' for x in k['ladder'])+'</ol></div></section>'
    t=c['table']; h+=f'<h2 style="margin-top:26px">{e(t["title"])}</h2><table><tr>'+''.join(f'<th>{e(x)}</th>' for x in t['cols'])+'</tr>'+''.join(f'<tr class="{"top" if i==0 else ""}">'+''.join(f'<td>{mt(x)}</td>' for x in r)+'</tr>' for i,r in enumerate(t['rows']))+f'</table><div class="note">{e(t["note"])}</div>'
    h+=f'<h2>{L("함께 읽기","Read together")}</h2><div class="rd">'+''.join(f'<p><span class="tag" style="margin:0 6px 0 0">{e(r["lv"])}</span><a href="{r["u"]}"><b>{e(r["t"])}</b></a> <span class="cr">{e(r["j"])}</span><br>{e(r["why"])}</p>' for r in c['reads'])+'</div>'
    h+=f'<h2>{L("조사 범위와 한계","Coverage and limits")}</h2><div class="note"><ul>'+''.join(f'<li>{e(x)}</li>' for x in c['coverage'])+f'</ul></div><h2>{L("출처","Sources")}</h2><div class="src">'+''.join(f'<p><b>{e(s["t"])}</b>. {e(s["j"])}. <a href="{s["u"]}">{e(re.sub(r"^https?://(www[.])?","",s["u"]))}</a></p>' for s in POST['sources'])+'</div></body></html>'
    return h
async def m():
  async with async_playwright() as p:
    exe=next((x for x in ('/usr/bin/google-chrome','/usr/bin/chromium','/usr/bin/chromium-browser') if os.path.exists(x)),None)
    b=await p.chromium.launch(executable_path=exe,args=['--no-sandbox'])
    for ko,n in ((1,'NAMED_아이디어_스카우트_%s_국문.pdf'%POST['id']),(0,'NAMED_Idea_Scout_%s_EN.pdf'%POST['id'])):
        pg=await b.new_page(); await pg.set_content(page(POST['ko' if ko else 'en'],ko)); await pg.wait_for_timeout(500)
        print(n); await pg.pdf(path=n,format='A4',print_background=True,margin=dict(top='16mm',bottom='17mm',left='16mm',right='16mm'),display_header_footer=True,header_template='<span></span>',footer_template='<div style="font-size:7px;color:#8a94a6;width:100%;padding:0 16mm;display:flex;justify-content:space-between;font-family:sans-serif"><span>NAMED Lab · Weekly Idea Scout · internal use only · '+POST['date']+'</span><span><span class="pageNumber"></span> / <span class="totalPages"></span></span></div>')
    await b.close()
if __name__=='__main__': asyncio.run(m())
