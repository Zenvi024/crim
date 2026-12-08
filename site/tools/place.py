#!/usr/bin/env python3
"""Insert reviewer blocks into a section without hand-editing the data files.

Usage from Python:
    from place import place
    place("data/reviewer_finals.js", "a14-1", 'V("aggkinds")', where="start")   # after the title and any leading CO(...)
    place(..., where="end")                                                      # as the section's last block
    place(..., where='before:C("bermas"')                                        # just before a given block
    place(..., where='after:C("bermas"')                                         # just after a given block
Idempotent: a block that already appears in the section is not inserted again.
"""
import pathlib, re

def _match(s, i):
    """Index of the paren that closes the one at s[i] (skips strings and template literals)."""
    depth, q = 0, None
    while i < len(s):
        c = s[i]
        if q:
            if c == "\\": i += 2; continue
            if c == q: q = None
        elif c in "\"'`": q = c
        elif c in "([{": depth += 1
        elif c in ")]}":
            depth -= 1
            if depth == 0: return i
        i += 1
    raise ValueError("unbalanced")

def _args(s, a, b):
    """Top-level argument spans inside s[a:b] (a = just after the open paren)."""
    out, depth, q, start, i = [], 0, None, a, a
    while i < b:
        c = s[i]
        if q:
            if c == "\\": i += 2; continue
            if c == q: q = None
        elif c in "\"'`": q = c
        elif c in "([{": depth += 1
        elif c in ")]}": depth -= 1
        elif c == "," and depth == 0:
            out.append((start, i)); start = i + 1
        i += 1
    if s[start:b].strip(): out.append((start, b))
    return out

def place(path, sec, block, where="end"):
    p = pathlib.Path(path); s = p.read_text(encoding="utf-8")
    m = re.search(r'\bS\("%s",' % re.escape(sec), s)
    if not m: raise KeyError(sec)
    open_i = s.index("(", m.start()); close_i = _match(s, open_i)
    if block in s[open_i:close_i]: return False
    args = _args(s, open_i + 1, close_i)
    if where == "end":
        pos = args[-1][1]; ins = ",\n " + block
    elif where == "start":
        k = 2
        while k < len(args) and s[args[k][0]:args[k][1]].strip().startswith("CO("): k += 1
        pos = args[k - 1][1]; ins = ",\n " + block
    elif where.startswith("before:") or where.startswith("after:"):
        key = where.split(":", 1)[1]
        hit = [a for a in args if s[a[0]:a[1]].strip().startswith(key)]
        if not hit: raise KeyError(f"{sec}: no block starting {key}")
        a = hit[0]
        if where.startswith("before:"):
            j = a[0]
            while s[j] in " \n\t": j += 1
            pos, ins = j, block + ",\n "
        else:
            pos, ins = a[1], ",\n " + block
    else: raise ValueError(where)
    s = s[:pos] + ins + s[pos:]
    p.write_text(s, encoding="utf-8"); return True

if __name__ == "__main__":
    import sys; print(place(*sys.argv[1:]))
