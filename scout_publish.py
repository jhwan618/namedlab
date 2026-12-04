#!/usr/bin/env python3
"""Add or replace one Weekly Idea Scout post in the encrypted scout.enc.json used by namedlab.com (#members).

Usage:
  python3 scout_publish.py --pw PASSWORD --in scout.enc.json --post post.json --out scout.enc.json
  python3 scout_publish.py --pw PASSWORD --init --out scout.enc.json      # empty archive

post.json = {"id":"YYYY-MM-DD","date":"YYYY.MM.DD","window":"...","tags":[...],
             "sources":[{"t":title,"j":journal,"u":url}],
             "ko":{title,dek,pick:{title,why},recent:[...],concepts:[{field,title,claim,trigger,why,es,edge,fig1,feas,risk}],
                   ranking:[{concept,novelty,feas,need}],monday,coverage:[...]},
             "en":{same keys}}
Encryption: PBKDF2-SHA256 (600k) -> AES-256-GCM, matching members.js.
"""
import argparse, base64, json, os, sys
from cryptography.hazmat.primitives import hashes
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
from cryptography.hazmat.primitives.kdf.pbkdf2 import PBKDF2HMAC

ITER = 600000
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


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--pw", required=True)
    ap.add_argument("--in", dest="inp")
    ap.add_argument("--post")
    ap.add_argument("--out", required=True)
    ap.add_argument("--init", action="store_true")
    a = ap.parse_args()
    D = {"posts": []} if a.init or not a.inp else decrypt(json.load(open(a.inp)), a.pw)
    if a.post:
        P = json.load(open(a.post))
        for k in ("id", "date", "ko", "en"):
            if k not in P:
                sys.exit("post.json is missing '%s'" % k)
        old = [p for p in D["posts"] if p["id"] == P["id"]]
        P["no"] = old[0]["no"] if old else max([p.get("no", 0) for p in D["posts"]] + [0]) + 1
        D["posts"] = [p for p in D["posts"] if p["id"] != P["id"]] + [P]
        D["posts"].sort(key=lambda p: p["date"], reverse=True)
    json.dump(encrypt(D, a.pw), open(a.out, "w"))
    assert decrypt(json.load(open(a.out)), a.pw) == D
    print("ok: %d post(s); latest no=%s" % (len(D["posts"]), D["posts"][0]["no"] if D["posts"] else "-"))


if __name__ == "__main__":
    main()
