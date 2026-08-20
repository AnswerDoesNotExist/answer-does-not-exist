#!/usr/bin/env python3
"""
Public verifier for ADE-963400.
Usage after the seed block exists:
    python verify_submission.py <block_hash> <26-char-path>
"""
from __future__ import annotations
import hashlib
import math
import sys

TARGET_HEIGHT = 963400

def sha256_hex(text: str) -> str:
    return hashlib.sha256(text.encode("utf-8")).hexdigest()

def build_grid(block_hash: str):
    b = block_hash.strip().lower()
    if len(b) != 64 or any(c not in "0123456789abcdef" for c in b):
        raise ValueError("block hash must be 64 lowercase/uppercase hex characters")
    h1 = sha256_hex(b)
    h2 = sha256_hex(h1)
    h3 = sha256_hex(h2)
    s = (b + h1 + h2 + h3)[:196]
    chars = list(s)
    odd = "13579bdf"
    chars[195] = odd[int(chars[195], 16) % 8]
    s = "".join(chars)
    return [list(s[i:i+14]) for i in range(0, 196, 14)]

def path_hex(grid, path: str) -> str:
    if len(path) != 26 or set(path) - set("RD"):
        raise ValueError("path must contain exactly 26 characters using only R and D")
    if path.count("R") != 13 or path.count("D") != 13:
        raise ValueError("path must contain exactly 13 R and 13 D moves")
    r = c = 0
    out = [grid[r][c]]
    for step in path:
        if step == "R":
            c += 1
        else:
            r += 1
        if r > 13 or c > 13:
            raise ValueError("path leaves the 14x14 grid")
        out.append(grid[r][c])
    if (r, c) != (13, 13):
        raise ValueError("path does not end at bottom-right")
    return "".join(out)

def probable_prime(n: int) -> bool:
    try:
        from sympy import isprime
    except ImportError:
        raise SystemExit("Install sympy for screening: pip install sympy")
    return bool(isprime(n))

def main():
    if len(sys.argv) != 3:
        raise SystemExit(f"Usage: {sys.argv[0]} <block_hash> <path>")
    block_hash, path = sys.argv[1], sys.argv[2].upper()
    grid = build_grid(block_hash)
    hx = path_hex(grid, path)
    n = int(hx, 16)
    print("Path:", path)
    print("Hex :", hx)
    print("Dec :", n)
    print("SymPy isprime:", probable_prime(n))
    print("\nFor final contest acceptance, also verify with a proof-capable system such as SageMath proof mode or PARI/GP.")

if __name__ == "__main__":
    main()
