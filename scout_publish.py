#!/usr/bin/env python3
"""Add or replace one Weekly Idea Scout post in the encrypted scout.enc.json used by namedlab.com (#members).

Usage:
  python3 scout_publish.py --pw PASSWORD --in scout.enc.json --post post.json --out scout.enc.json [--figs DIR]
  python3 scout_publish.py --pw PASSWORD --init --out scout.enc.json      # empty archive

post.json = {"id":"YYYY-MM-DD","date":"YYYY.MM.DD","window":"...","tags":[...],"sources":[{"t":title,"j":journal,"u":url}],
             "ko":{...},"en":{...}}      (the fields of ko/en are described in the weekly task's prompt)
--figs DIR: every figure the post names ({"id":"f1",...} under hero / trends[].fig / concepts[].fig / concepts[].figs[] / concepts[].fom) must
  exist as DIR/<id>.webp|.jpg|.jpeg|.png|.svg. They are packed into ONE file, encrypted with a fresh AES-256-GCM key that is
  stored inside the post, and written next to --out as sf_<id>.bin. Upload that file together with scout.enc.json.
Encryption: PBKDF2-SHA256 (600k) -> AES-256-GCM, matching members.js.
"""
import argparse, base64, json, os, re, sys
from cryptography.hazmat.primitives import hashes
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
from cryptography.hazmat.primitives.kdf.pbkdf2 import PBKDF2HMAC

ITER = 600000
MIME = {".webp": "image/webp", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".png": "image/png", ".svg": "image/svg+xml"}
MAX_FIG, MAX_ALL = 400_000, 2_500_000
b64e = lambda b: base64.b64encode(b).decode()
b64d = base64.b64decode


def key(pw, salt, n):
    return PBKDF2HMAC(hashes.SHA256(), 32, salt, n).derive(pw.encode())


def decrypt(E, pw):
    return json.loads(AESGCM(key(pw, b64d(E["s"]), E["n"])).decrypt(b64d(E["i"]), b64d(E["c"]), None))


def encrypt(D, pw):
    salt, iv = os.urandom(16), os.urandom(12)
    ct = AESGCM(key(pw, salt, ITER)).encrypt(iv, json.dumps(D, ensure_ascii=False).encode(), None)
    return {"v": 1, "s": b64e(salt), "i": b64e(iv), "n": ITER, "c": b64e(ct)}


def fig_ids(P):
    ids = []
    for lg in ("ko", "en"):
        c = P.get(lg) or {}
        fs = [c.get("hero")] + [t.get("fig") for t in c.get("trends") or []]
        for k in c.get("concepts") or []:
            fs += [k.get("fig"), k.get("fom")] + list(k.get("figs") or [])
        for f in fs:
            if f and f.get("id") and f["id"] not in ids:
                ids.append(f["id"])
    return ids


def pack_figs(P, d, out_dir):
    ids = fig_ids(P)
    if not ids:
        P.pop("figs", None)
        return None
    blob, items = b"", {}
    for i in ids:
        if not re.fullmatch(r"[A-Za-z0-9_-]{1,24}", i):
            sys.exit("figure id '%s': letters, digits, _ and - only" % i)
        hit = [e for e in MIME if os.path.exists(os.path.join(d, i + e))]
        if not hit:
            sys.exit("figure '%s' is named in post.json but %s/%s.(webp|jpg|png|svg) does not exist" % (i, d, i))
        b = open(os.path.join(d, i + hit[0]), "rb").read()
        if hit[0] == ".svg" and re.search(rb"<script|\son\w+\s*=|<foreignObject|href\s*=\s*[\"']\s*(?!#|data:image/)", b, re.I):
            sys.exit("figure '%s': the SVG holds a script, an event handler, a foreignObject or an outside link" % i)
        if len(b) > MAX_FIG:
            sys.exit("figure '%s' is %d KB: keep each under %d KB (resize to 1200 px wide, WebP quality 75)" % (i, len(b) // 1000, MAX_FIG // 1000))
        items[i] = [len(blob), len(b), MIME[hit[0]]]
        blob += b
    if len(blob) > MAX_ALL:
        sys.exit("figures total %d KB: keep the issue under %d KB" % (len(blob) // 1000, MAX_ALL // 1000))
    k, iv = os.urandom(32), os.urandom(12)
    name = "sf_%s.bin" % P["id"]
    open(os.path.join(out_dir, name), "wb").write(AESGCM(k).encrypt(iv, blob, None))
    P["figs"] = {"file": name, "k": b64e(k), "iv": b64e(iv), "items": items}
    return name


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--pw", required=True)
    ap.add_argument("--in", dest="inp")
    ap.add_argument("--post")
    ap.add_argument("--figs")
    ap.add_argument("--out", required=True)
    ap.add_argument("--init", action="store_true")
    a = ap.parse_args()
    D = {"posts": []} if a.init or not a.inp else decrypt(json.load(open(a.inp)), a.pw)
    fig_file = None
    if a.post:
        P = json.load(open(a.post))
        for k in ("id", "date", "ko", "en"):
            if k not in P:
                sys.exit("post.json is missing '%s'" % k)
        if not re.fullmatch(r"\d{4}-\d{2}-\d{2}", P["id"]):
            sys.exit("post id must be YYYY-MM-DD")
        if a.figs:
            fig_file = pack_figs(P, a.figs, os.path.dirname(os.path.abspath(a.out)))
        elif fig_ids(P):
            sys.exit("post.json names figures: pass --figs DIR")
        old = [p for p in D["posts"] if p["id"] == P["id"]]
        P["no"] = old[0]["no"] if old else max([p.get("no", 0) for p in D["posts"]] + [0]) + 1
        D["posts"] = [p for p in D["posts"] if p["id"] != P["id"]] + [P]
        D["posts"].sort(key=lambda p: p["date"], reverse=True)
    json.dump(encrypt(D, a.pw), open(a.out, "w"))
    assert decrypt(json.load(open(a.out)), a.pw) == D
    print("ok: %d post(s); latest no=%s%s" % (len(D["posts"]), D["posts"][0]["no"] if D["posts"] else "-", "; figures: " + fig_file if fig_file else ""))


if __name__ == "__main__":
    main()
