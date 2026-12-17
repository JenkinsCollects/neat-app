#!/usr/bin/env python3
"""Stamp sw.js with a version derived from the app files. Run before every push."""
import hashlib, json, os
root = os.path.dirname(os.path.abspath(__file__))
files = ["index.html", "manifest.webmanifest"] + sorted(
    os.path.join(d, f) for d in ("fonts", "icons") for f in os.listdir(os.path.join(root, d)) if f.endswith((".woff2", ".png")))
h = hashlib.sha256()
for f in files:
    h.update(f.encode()); h.update(open(os.path.join(root, f), "rb").read())
ver = h.hexdigest()[:12]
shell = ["./", "./index.html"] + ["./" + f for f in files if f != "index.html"]
t = open(os.path.join(root, "sw.template.js")).read().replace("__VERSION__", ver).replace("__FILES__", json.dumps(shell))
open(os.path.join(root, "sw.js"), "w").write(t)
print("sw.js version", ver, "with", len(shell), "files")
