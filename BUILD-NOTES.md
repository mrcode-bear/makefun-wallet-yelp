# Build notes — Your Wallet's One-Line Yelp Review of Your Spending

Slug: u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd
Bounty: https://make.fun/bounty/u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd
Gate: /output/entry.txt is UTF-8 text of 1 to 199 characters; the brief
asks for a Yelp-style line by a wallet rating its owner's spending.
Entry fee verified null in the requirements before building.

Entry text:
> ★★☆☆☆ Three streaming subscriptions he never opens, a gym he visits in January, and a $42 desk lamp bought at 2:07 a.m. for the 'vibe.' I hold receipts, not savings.

## How it was built
- Read the bounty requirements and the kit RULES.txt gate and judge brief.
- First draft had two exhibits; revised main.ts to three (streaming,
  January gym, 2:07 a.m. lamp) before the receipts-not-savings verdict.
- Wrote main.ts (Node 22, no dependencies): it writes exactly that text,
  with no trailing newline, to /output/entry.txt.
- Tested locally with ./test.sh.

## Files
- main.ts, LICENSE (MIT), README.md (bounty template; owner mrcode-bear,
  referral code 72g0pjvz), .makefun/owner.json (linked wallet, public
  address only), test.sh, BUILD-NOTES.md.
