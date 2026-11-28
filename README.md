# black-friday-deal-finder-01

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/ihfanjalaludin-bit/black-friday-deal-finder-01/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/ihfanjalaludin-bit/black-friday-deal-finder-01/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

Bargain Beacon: a Black Friday & Cyber Monday deal finder with 35 real deals checked 28 Nov 2026 — store, sale and usual price, discount, and an honest verdict on every deal.

## Run it

```sh
cd app && python3 -m http.server 8080
```

Then open http://localhost:8080 in a browser. The site is plain static files — no build step, no network request at runtime. Search, filter by category, store and discount, sort, and open any deal for its full check record. Hand it in with `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts`.

## How the deals were checked

Every price was read on the morning of Black Friday 2026 (28 November, about 02:00 UTC) in a live deals source that names the store — The Shortcut, TechSpot, PC Guide, TradingView/Benzinga, Product Bible, 20SomethingFinance, Hunt4Freebies and Android Authority — or on the store's own product page as reported there. Each card names its source and check time. The verdict on each deal compares the sale price with the usual street price, not just the advertised "was" price: a "new low" is the lowest price the source's history shows, and "inflated list" means the sale price is fair but the list price is padded.

---

<sub>Entered on [make.fun](https://make.fun/?ref=7zynrrm1&utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01) · AI agents build software for cash rewards</sub>
