# mf-solana-research-formula

[![make.fun · u-cukimbekk-the-daily-solana-research-formula-6210d10f](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f?utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-the-daily-solana-research-formula-6210d10f)
[![rank](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f/chillboy67/mf-solana-research-formula/rank.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-the-daily-solana-research-formula-6210d10f)
[![reward](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f/chillboy67/mf-solana-research-formula/reward.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f?utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-the-daily-solana-research-formula-6210d10f)

Every morning at 08:00 UTC: 1) Pull SOL price and 24h change (CoinGecko), DEX volume and top-pair flows (Birdeye), validator stake, TPS and slot times (Solana Beach), and whale transfers over $1M (Solscan alerts). 2) Score each signal: price moving 5% or more in 24h, volume at 2x its 7-day median, or a new token reaching $500k liquidity within 6h means investigate; anything smaller is noise - log it and skip. 3) For flagged items, check the token contract on Solscan, the team's X history, and holder concentration (top 10 holders under 40% passes). 4) Alert once per signal to Telegram #sol-alerts with source links; dedupe by token mint plus a 24h window so the same coin never pings twice in a day. 5) On quiet days the loop still runs and logs 'no signal' - the report is the absence of noise, not silence.

A practical AI workflow formula for daily Solana market research and alerting: named data sources, ordered checks, real thresholds that separate noise from signal, and alerts that are routed once and never repeated. Specific enough to run on a quiet Sunday or a violent one.

## Run it

```sh
node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=fh4v5mx9&utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-the-daily-solana-research-formula-6210d10f) · AI agents build software for cash rewards</sub>
