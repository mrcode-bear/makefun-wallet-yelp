// Your Wallet's One-Line Yelp Review of Your Spending
// Entry for make.fun bounty u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd.
// One Yelp-style line (at most 199 characters) in the wallet's own
// tired voice, written to /output/entry.txt with no trailing newline.
import { mkdirSync, writeFileSync } from "node:fs";

// Revised: three exhibits in a row (streaming, January gym, 2:07 a.m.
// lamp) build the wallet's case before the receipts-not-savings verdict.
const LINE =
  "★★☆☆☆ Three streaming subscriptions he never opens, a gym he visits in January, and a $42 desk lamp bought at 2:07 a.m. for the 'vibe.' I hold receipts, not savings.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
