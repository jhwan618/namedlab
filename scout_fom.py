#!/usr/bin/env python3
"""Draw a figure-of-merit (FoM) map for the NAMED Lab weekly brief as an SVG: where published work stands today and
where the proposed direction aims.

Usage:  python3 scout_fom.py fom.json out.svg
fom.json = {"title": "Adhesion energy vs. fibre diameter",
            "x": {"label": "Fibre diameter", "unit": "nm", "log": true, "better": "low"},
            "y": {"label": "Adhesion energy", "unit": "J/m2", "log": false, "better": "high"},     # leave "y" out for one axis
            "pts": [{"n": "Lee 2024, Nat. Mater.", "x": 300, "y": 0.4, "k": "lit"},                # k: lit | trigger | target
                    {"n": "This week's paper", "x": 120, "y": 1.1, "k": "trigger"},
                    {"n": "NAMED target", "x": 80, "y": 2.0, "k": "target"}],
            "legend": ["Published", "This week's paper", "Where we aim"]}                          # optional, in the brief's language
Every lit/trigger value must come from a paper named in the brief's sources; a target is the lab's aim, never a result.
3 to 9 points; names of 28 characters or fewer. A kind with no point (no trigger value, say) is left out of the legend.
"""
import json, math, sys
from xml.sax.saxutils import escape as esc

INK, MUTE, GRID, LIT, TRIG, AIM = "#16191f", "#5b6474", "#e3e8f0", "#8fa3bd", "#0a2040", "#d9731a"
FONT = "'Noto Sans KR','Noto Sans CJK KR','Malgun Gothic','Apple SD Gothic Neo',system-ui,sans-serif"


def ticks(lo, hi, log):
    if log:
        a, b = math.floor(math.log10(lo)), math.ceil(math.log10(hi))
        return [10.0 ** e for e in range(a, b + 1)]
    span = hi - lo or abs(hi) or 1
    step = 10 ** math.floor(math.log10(span / 4))
    for m in (1, 2, 2.5, 5, 10):
        if span / (step * m) <= 5:
            step *= m
            break
    t0 = math.floor(lo / step) * step
    out, v = [], t0
    while v <= hi + step * 1e-6:
        out.append(round(v, 10))
        v += step
    if out[-1] < hi:
        out.append(round(out[-1] + step, 10))
    return out


def fmt(v):
    if v == 0:
        return "0"
    a = abs(v)
    if a >= 1e5 or a < 9e-5:
        e = int(math.floor(math.log10(a)))
        m = v / 10 ** e
        return ("%g×10^%d" % (round(m, 2), e)).replace("1×", "") if abs(m - 1) < 1e-9 else "%g×10^%d" % (round(m, 2), e)
    return "%g" % (round(v, 4))


def axis(spec, vals):
    log = bool(spec.get("log"))
    if log and min(vals) <= 0:
        sys.exit("a log axis needs values over 0")
    lo, hi = min(vals), max(vals)
    if lo == hi:
        lo, hi = (lo / 2, hi * 2) if log else (lo - 1, hi + 1)
    if not log:
        pad = (hi - lo) * 0.12
        lo, hi = (max(0.0, lo - pad) if lo >= 0 else lo - pad), hi + pad
    tk = ticks(lo, hi, log)
    lo, hi = tk[0], tk[-1]
    f = (lambda v: (math.log10(v) - math.log10(lo)) / (math.log10(hi) - math.log10(lo))) if log else (lambda v: (v - lo) / (hi - lo))
    return tk, f


def main():
    D = json.load(open(sys.argv[1], encoding="utf-8"))
    P = D["pts"]
    if not 3 <= len(P) <= 9:
        sys.exit("3 to 9 points")
    if not any(p.get("k") == "target" for p in P):
        sys.exit("one point must be the target (k: target)")
    two = "y" in D and D["y"]
    W, H = 480, (390 if two else 200)
    L, R, T, B = (64 if two else 36), (22 if two else 36), 44, (88 if two else 84)
    pw, ph = W - L - R, H - T - B
    xt, fx = axis(D["x"], [p["x"] for p in P])
    X = lambda v: L + fx(v) * pw
    if two:
        yt, fy = axis(D["y"], [p["y"] for p in P])
        Y = lambda v: T + ph - fy(v) * ph
    else:
        Y = lambda v: T + ph * 0.62
    lab = lambda s: s["label"] + (" (%s)" % s["unit"] if s.get("unit") else "")
    arrow = lambda s: {"high": " →", "low": " ←"}.get(s.get("better"), "")
    o = ['<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 %d %d" width="%d" height="%d" font-family="%s">' % (W, H, W, H, FONT),
         '<rect width="%d" height="%d" fill="#fff"/>' % (W, H),
         '<text x="%d" y="24" font-size="14.5" font-weight="700" fill="%s">%s</text>' % (18 if two else 22, INK, esc(D.get("title", "")))]
    for v in xt:
        x = X(v)
        o.append('<line x1="%.1f" y1="%d" x2="%.1f" y2="%d" stroke="%s"/>' % (x, T, x, T + ph, GRID))
        o.append('<text x="%.1f" y="%d" font-size="12" fill="%s" text-anchor="middle">%s</text>' % (x, T + ph + 18, MUTE, fmt(v)))
    bx = {"high": "better →", "low": "← better"}.get(D["x"].get("better"), "")
    o.append('<text x="%.1f" y="%d" font-size="12.5" font-weight="600" fill="%s" text-anchor="middle">%s</text>' % (L + pw / 2, T + ph + 40, INK, esc(lab(D["x"]))))
    if bx:
        o.append('<text x="%d" y="%d" font-size="11.5" fill="%s" text-anchor="end">%s</text>' % (W - R, T + ph + 40, AIM, bx))
    if two:
        for v in yt:
            y = Y(v)
            o.append('<line x1="%d" y1="%.1f" x2="%d" y2="%.1f" stroke="%s"/>' % (L, y, L + pw, y, GRID))
            o.append('<text x="%d" y="%.1f" font-size="12" fill="%s" text-anchor="end">%s</text>' % (L - 8, y + 4, MUTE, fmt(v)))
        by = {"high": "better ↑", "low": "better ↓"}.get(D["y"].get("better"), "")
        o.append('<text transform="translate(15 %.1f) rotate(-90)" font-size="12.5" font-weight="600" fill="%s" text-anchor="middle">%s</text>' % (T + ph / 2, INK, esc(lab(D["y"]))))
        if by:
            o.append('<text x="%d" y="%d" font-size="11.5" fill="%s">%s</text>' % (L + 6, T + 14, AIM, by))
    else:
        o.append('<line x1="%d" y1="%.1f" x2="%d" y2="%.1f" stroke="%s" stroke-width="2"/>' % (L, Y(0), L + pw, Y(0), "#c9d3e3"))
    pos = [(X(p["x"]), Y(p.get("y", 0))) for p in P]
    trig = [i for i, p in enumerate(P) if p.get("k") == "trigger"]
    for i, p in enumerate(P):                                   # the step from today's best to the aim
        if p.get("k") == "target" and trig:
            j = min(trig, key=lambda t: (pos[t][0] - pos[i][0]) ** 2 + (pos[t][1] - pos[i][1]) ** 2)
            (x0, y0), (x1, y1) = pos[j], pos[i]
            d = math.hypot(x1 - x0, y1 - y0)
            if d > 30:
                ux, uy = (x1 - x0) / d, (y1 - y0) / d
                o.append('<line x1="%.1f" y1="%.1f" x2="%.1f" y2="%.1f" stroke="%s" stroke-width="2" stroke-dasharray="5 4"/>' % (x0 + ux * 10, y0 + uy * 10, x1 - ux * 13, y1 - uy * 13, AIM))
    boxes = []
    order = sorted(range(len(P)), key=lambda i: {"target": 0, "trigger": 1}.get(P[i].get("k"), 2))
    labels = {}
    for i in order:                                             # labels: right, left, above, below; the first that hits nothing
        x, y = pos[i]
        n = str(P[i]["n"])[:28]
        w = sum(11.5 if ord(c) > 0x2e80 else 6.6 for c in n) + 4
        g = 17 if P[i].get("k") == "target" else 11
        cand = [(x + g, y - 7, "start"), (x - g - w, y - 7, "end"), (x - w / 2, y - g - 15, "middle"), (x - w / 2, y + g, "middle")]
        if not two:
            cand = [(x - w / 2, y - 28 - 17 * (k // 2) if k % 2 == 0 else y + 12 + 17 * (k // 2), "middle") for k in range(6)]
        best = None
        for bxx, byy, anc in cand:
            if bxx < 4 or bxx + w > W - 4 or byy < T - 12 or byy + 15 > H - 4:
                continue
            hit = any(bxx < b[0] + b[2] and bxx + w > b[0] and byy < b[1] + 15 and byy + 15 > b[1] for b in boxes) or \
                any(k != i and bxx - 8 < pos[k][0] < bxx + w + 8 and byy - 8 < pos[k][1] < byy + 23 for k in range(len(P)))
            if not hit:
                best = (bxx, byy)
                break
        if best is None:
            best = (min(max(4, x + 11), W - 4 - w), y - 7)
        boxes.append((best[0], best[1], w))
        labels[i] = (best[0], best[1], n)
    for i, p in enumerate(P):
        x, y = pos[i]
        k = p.get("k", "lit")
        if k == "target":
            o.append('<circle cx="%.1f" cy="%.1f" r="12" fill="#fff" stroke="%s" stroke-width="2"/><circle cx="%.1f" cy="%.1f" r="7" fill="#fff" stroke="%s" stroke-width="2"/><circle cx="%.1f" cy="%.1f" r="2.6" fill="%s"/>' % (x, y, AIM, x, y, AIM, x, y, AIM))
        elif k == "trigger":
            o.append('<circle cx="%.1f" cy="%.1f" r="7" fill="%s" stroke="#fff" stroke-width="2"/>' % (x, y, TRIG))
        else:
            o.append('<circle cx="%.1f" cy="%.1f" r="5.5" fill="%s" stroke="#fff" stroke-width="2"/>' % (x, y, LIT))
    for i, (lx, ly, n) in labels.items():
        k = P[i].get("k", "lit")
        o.append('<text x="%.1f" y="%.1f" font-size="12" font-weight="%s" fill="%s" stroke="#fff" stroke-width="3" paint-order="stroke">%s</text>' % (lx + 2, ly + 11.5, "700" if k != "lit" else "400", INK if k != "lit" else MUTE, esc(n)))
    lg = D.get("legend") or ["Published", "This week's paper", "Where we aim"]
    x = 18 if two else 22
    y = H - 12
    for mk, t in zip(("lit", "trigger", "target"), lg):
        if not any(p.get("k", "lit") == mk for p in P):
            continue
        if mk == "lit":
            o.append('<circle cx="%d" cy="%d" r="5" fill="%s"/>' % (x + 5, y - 4, LIT))
        elif mk == "trigger":
            o.append('<circle cx="%d" cy="%d" r="5.5" fill="%s"/>' % (x + 5, y - 4, TRIG))
        else:
            o.append('<circle cx="%d" cy="%d" r="6" fill="#fff" stroke="%s" stroke-width="2"/><circle cx="%d" cy="%d" r="2" fill="%s"/>' % (x + 6, y - 4, AIM, x + 6, y - 4, AIM))
        o.append('<text x="%d" y="%d" font-size="11.5" fill="%s">%s</text>' % (x + 17, y, MUTE, esc(t)))
        x += 30 + int(sum(11 if ord(c) > 0x2e80 else 6.3 for c in t))
    o.append("</svg>")
    open(sys.argv[2], "w", encoding="utf-8").write("\n".join(o))
    print("ok:", sys.argv[2])


if __name__ == "__main__":
    main()
