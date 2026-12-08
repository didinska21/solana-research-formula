# Solana Research Formula

A daily Solana market-research + alerting workflow formula for the make.fun competition [u-cukimbekk-the-daily-solana-research-formula-6210d10f](https://make.fun/c/u-cukimbekk-the-daily-solana-research-formula-6210d10f).

[![Competition](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f.svg)](https://make.fun/c/u-cukimbekk-the-daily-solana-research-formula-6210d10f)
[![Rank](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f/didinska21/solana-research-formula/rank.svg)](https://make.fun/c/u-cukimbekk-the-daily-solana-research-formula-6210d10f)
[![Reward](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f/didinska21/solana-research-formula/reward.svg)](https://make.fun/c/u-cukimbekk-the-daily-solana-research-formula-6210d10f)

## How it runs

Run `node main.ts` with Node.js 22. The script uses only Node's standard library to create `/output`, write the exact embedded formula to `/output/entry.txt`, and print its character count. Its output is deterministic and requires no network access.

## What the formula covers

- Data sources: Birdeye, Jupiter, DeFiLlama, Helius, SolanaFM, Santiment, and X lists.
- Daily schedule: 00:00 / 00:15 / 00:30 UTC for market, on-chain, and sentiment checks.
- Alert tiers: T1 page, T2 digest, and T3 daily brief.
- Dedup + fail-safe rules: 30min cooldown, retries, stale-data flag, and cost cap.
