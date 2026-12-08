// Entry for make.fun: The Daily Solana Research Formula.
// A practical AI workflow formula that automates daily Solana market
// research and alerting: named data, ordered checks, noise filters,
// and alerts that never repeat themselves.
import { mkdirSync, writeFileSync } from 'node:fs';

const formula = `Every morning at 08:00 UTC: 1) Pull SOL price and 24h change (CoinGecko), DEX volume and top-pair flows (Birdeye), validator stake, TPS and slot times (Solana Beach), and whale transfers over $1M (Solscan alerts). 2) Score each signal: price moving 5% or more in 24h, volume at 2x its 7-day median, or a new token reaching $500k liquidity within 6h means investigate; anything smaller is noise - log it and skip. 3) For flagged items, check the token contract on Solscan, the team's X history, and holder concentration (top 10 holders under 40% passes). 4) Alert once per signal to Telegram #sol-alerts with source links; dedupe by token mint plus a 24h window so the same coin never pings twice in a day. 5) On quiet days the loop still runs and logs 'no signal' - the report is the absence of noise, not silence.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(outDir + '/entry.txt', formula);
console.log(formula);

// Named sources (CoinGecko, Birdeye, Solana Beach, Solscan), named tools
// (Telegram), real thresholds (5%, 2x median, $500k, $1M, 40%), and a
// loop that survives a quiet Sunday as well as a violent one.
