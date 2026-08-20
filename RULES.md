# Official Rules — ADE-963400

## 1. Eligibility
Entry is free. No purchase, contribution, payment or deposit is required to participate.

## 2. Seed
The challenge seed is the canonical Bitcoin Mainnet block hash at height `963400`, lowercase hexadecimal, once that block has at least `6` confirmations.

## 3. Objective
Using the deterministic construction in the repository README — including the published odd-destination transformation — find the valid monotonic 14×14 path that yields the largest prime integer.

## 4. Winner
The winner is the author of the earliest public GitHub Issue containing a complete, correct and independently reproducible solution.

If two submissions have the same GitHub timestamp to the available precision, the repository maintainer will use GitHub's event ordering. If still indistinguishable, the prize is split equally.

## 5. Ties inside the puzzle
If multiple valid paths produce the same largest prime, the canonical answer is the lexicographically smallest path when `D < R`.

## 6. Reorganizations
If the Bitcoin best chain replaces the block at height `963400` before payout, the replacement block hash becomes the seed. Solutions based on a displaced block are void.

## 7. Bounty
Bounty address: `bc1qwkmmhuq2pdng8h8h34zf5k7p5g3p9ryv7zx9tm`

Contributions are voluntary, non-entry payments to increase the public prize pool. They do not purchase a product, investment, share, lottery ticket, advantage, or increased chance of winning.

The payout is the confirmed BTC controlled by the bounty address at the time the first valid solution is verified, minus the network miner fee used for the payout transaction.

## 8. Verification
The organizer may reproduce submitted code and independently test path validity, arithmetic and primality. A probabilistic probable-prime result alone is not sufficient for final acceptance if a rigorous proof-capable tool can reasonably be used.

## 9. Publication
The winning path, number, verification method and payout transaction ID will be published.

## 10. No guarantee
Network/API outages, GitHub outages or Bitcoin reorganizations may delay verification. The rules should be interpreted in favor of reproducibility and public auditability.
