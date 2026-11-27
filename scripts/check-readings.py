#!/usr/bin/env python3
"""Check the daily book readings: every written day has one, and every book exists.

Usage: python3 scripts/check-readings.py
"""
import re, sys, pathlib

root = pathlib.Path(__file__).resolve().parent.parent
shelf_src = (root / "src/data/readings/shelf.ts").read_text()
parts = "".join((root / f"src/data/readings/{n}.ts").read_text() for n in ("part1", "part2", "part3"))
curr = (root / "src/lib/curriculum.ts").read_text()

books = set(re.findall(r"^  ([a-z0-9]+): \{ title:", shelf_src, re.M))
used = set(re.findall(r'[rs]\("([a-z0-9]+)",', parts))
days = {}
for key, body in re.findall(r"^  (w\d{3}d[1-6]): \[(.*?)^  \],", parts, re.S | re.M):
    days[key] = re.findall(r'[rs]\("([a-z0-9]+)", "([^"]*)"', body)

written = [int(x) for x in re.search(r"WRITTEN_WEEKS = \[([^\]]+)\]", curr).group(1).split(",")]

errs = []
for b in sorted(used - books):
    errs.append(f"unknown book id: {b}")
unused = sorted(books - used)
for w in written:
    for d in range(1, 7):
        key = f"w{w:03d}d{d}"
        if key not in days:
            errs.append(f"no reading for {key}")
        elif not days[key]:
            errs.append(f"empty reading list for {key}")
for key, entries in sorted(days.items()):
    for book, at in entries:
        if not at.strip():
            errs.append(f"{key}: empty locator for {book}")
    if len(entries) > 3:
        errs.append(f"{key}: {len(entries)} readings, which is too many for one day")

if unused:
    print("note: on the shelf, not yet used by any day: " + ", ".join(unused))
print(f"{len(books)} books, {len(days)} days with readings, {sum(len(v) for v in days.values())} readings")
if errs:
    for e in errs:
        print("FAIL:", e)
    sys.exit(1)
print("OK readings")
