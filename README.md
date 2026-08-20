# The Answer Doesn't Exist Yet

**Experiment ID:** `ADE-963400`

A public, auditable puzzle whose seed did not exist when the challenge was published.

## Seed

The seed `B` is the lowercase 64-character Bitcoin Mainnet block hash at **height 963400**.

The challenge opens only after that block has at least **6 confirmations**.

If a chain reorganization replaces the block at height 963400 before payout, the canonical replacement block hash becomes the seed and any solution based on the displaced block is void.

## Construction

```text
H1 = SHA256(UTF-8(B)).hexdigest()
H2 = SHA256(UTF-8(H1)).hexdigest()
H3 = SHA256(UTF-8(H2)).hexdigest()
S  = B + H1 + H2 + H3
```

Take the first 196 hex characters of `S` and fill a 14×14 grid, left-to-right and top-to-bottom.

Then deterministically force the fixed destination cell to be odd:

```text
ODD = "13579bdf"
grid[13][13] = ODD[int(grid[13][13], 16) % 8]
```

This rule is part of the challenge definition and was fixed before the seed existed. It prevents the shared final cell from making every candidate even.

Start at `(0,0)` and finish at `(13,13)`. A valid path contains exactly 13 `R` moves and 13 `D` moves, so there are:

`C(26,13) = 10,400,600`

valid paths.

Concatenate the characters of the 27 visited cells and interpret the resulting 27-character hexadecimal string as an integer.

## Question

**Which valid path produces the largest prime number?**

If more than one path produces the same winning number, use the lexicographically smallest path under `D < R`.

## Submission

Submit a public GitHub Issue titled:

`SOLUTION — <your path>`

Include:

1. the 26-character `R`/`D` path;
2. the 27-character hexadecimal result;
3. the decimal integer;
4. reproducible code/calculations;
5. rigorous primality verification (for example SageMath with proof enabled, PARI/GP, or equivalent);
6. a Bitcoin address for payout **only after the solution is provisionally accepted**.

The first valid public Issue timestamp wins.

## Prize pool

Public Bitcoin bounty address:

`bc1qwkmmhuq2pdng8h8h34zf5k7p5g3p9ryv7zx9tm`

- No purchase or entry fee is required.
- Contributions are voluntary.
- Contributing does not improve the chance of winning.
- The winner receives the confirmed BTC held in the bounty address when the first valid solution is verified, minus the Bitcoin network fee required for payout.
- Contributions received after the winner is publicly announced are not part of this round.
- The organizer will publish the payout transaction ID.

## Verification

`verify_submission.py` reconstructs the seed-derived grid and checks that a proposed path produces the claimed number. It uses `sympy.isprime` as a convenient screening check; a winning submission must additionally provide a rigorous primality proof/check as described above.

## Public site

The static site lives in `/docs` and is designed for GitHub Pages.

## Transparency

The rules, seed definition, bounty address and public submission timestamps are intentionally auditable.
