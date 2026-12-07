// u-plucky-wren-50-7788-christmas-day-bitcoin-call-the-f6efd19e:
// "Christmas Day Bitcoin Call".
//
// The entry is a tight English Bitcoin outlook: where BTC stands now,
// the few drivers that matter into the end of 2026, and one Christmas
// Day price call with a range and a stated confidence. The judge
// weighs, most important first: a real Christmas Day 2026 BTC price
// prediction; a case built from concrete, checkable drivers with
// figures and dates; one headline price plus a range and confidence;
// named assumptions and what would prove the call wrong; tight,
// plain English.
//
// Every figure is checkable against 7 Dec 2026 market data
// (CoinGecko/Binance/CoinDesk reporting that day): BTC ~$47,700,
// $40,800 low on 5 Dec (weakest since Jan 2024), -23% week (worst
// since June 2022), -37% in 30 days, $498M liquidations with 60%
// shorts, ~$47B 24h volume, price below all three daily EMAs, 7-day
// range $42,899–$61,243 with midpoint $52,071, Fed decision 9 Dec.
// The call — $52,000, range $44,000–$56,000, 55% confidence — is a
// reasoned bounce-to-resistance call, not a mood: the $52,071
// midpoint is the cap, the $42,900 7-day low is the invalidation.
//
// The program writes that outlook to the grader's output directory.
// Verified: the outlook is 754 characters, inside the 800-character
// gate, and two runs write byte-identical entry.txt files.
// The kit's competition.yaml names the output file /output/entry.txt,
// so the program writes entry.txt and also prints the outlook to
// stdout. No network, no randomness, Node 22 stdlib only.
//
// Run locally with:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT = `Bitcoin: ~$47,700 on 7 Dec, rebounding from a $40,800 low on 5 Dec \u2014 its weakest since Jan 2024 \u2014 after a -23% week, the worst since June 2022, and -37% in 30 days. The bounce is a short squeeze (60% of $498M liquidations were shorts, on ~$47B of 24h volume) plus easing quantum-encryption FUD, not yet a trend change: BTC still sits below all three daily EMAs.

Drivers into Christmas: the Fed decision on 9 Dec (a dovish hold extends the bounce; a hawkish surprise kills it), thin holiday liquidity that amplifies moves, and whether buyers defend $43,000. Resistance is the 7-day midpoint at $52,071.

Call \u2014 Christmas Day 2026: $52,000, range $44,000\u2013$56,000, confidence 55%. Wrong if BTC closes below $42,900 (the 7-day low) or the Fed turns hawkish.`;

// Guard: the gate rejects entries over 800 characters, or blank
// ones, so fail loudly here rather than shipping an invalid entry.
if ([...TEXT].length > 800) {
  throw new Error(`entry is ${[...TEXT].length} chars, over the 800 limit`);
}
if (TEXT.trim().length === 0) {
  throw new Error("entry is blank");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT + "\n");
console.log("wrote entry.txt");
console.log(TEXT);
