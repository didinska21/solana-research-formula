const formula = `SOL RESEARCH LOOP (UTC): 00:00 pull SOL/BTC, top-20, 24h vol, TVL (Birdeye, Jupiter, DeFiLlama). 00:15 on-chain: Helius tx count, new mints, SolanaFM whale moves >$250k. 00:30 sentiment: Santiment social vol + X lists (SOL, JUP, Helius). ALERT if SOL ±5%/1h, vol >2.5x 7d avg, TVL change >8%/day, whale inflow >$1M, or 3+ signals align. TIERS: T1 page (Telegram + PagerDuty, <2min) for ±8% or exploit; T2 Telegram digest 15min; T3 daily 01:00 brief. DEDUP: 30min cooldown per signal+asset, one alert per event. FAIL-SAFE: retry 3x (5s/30s/2min), flag stale >10min, $5/day cost cap, log all runs.`;

const fs = process.getBuiltinModule("fs");
fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", formula, "utf8");
console.log(formula.length);
