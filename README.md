# BTC Tomorrow: Sharpest Price Call Wins

[![Competition](https://make.fun/badge/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94.svg)](https://make.fun/competitions/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94)
[![Rank](https://make.fun/badge/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94/pumagin/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94/rank.svg)](https://make.fun/competitions/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94)
[![Reward](https://make.fun/badge/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94/pumagin/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94/reward.svg)](https://make.fun/competitions/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94)

A small program that writes one sharp BTC call for tomorrow (2026-12-09): direction, key catalyst, and an exact invalidation level.

## The call

> BTC climbs to $48,500 tomorrow as buyers defending the $46,000 reclaim carry today's 1.4% gain through $47,500. The call is dead on a daily close below $46,000.

- **Direction:** long — BTC climbs to **$48,500** tomorrow.
- **Catalyst:** buyers defending the **$46,000** reclaim carry momentum from today's +1.4% gain into a breakout above **$47,500**.
- **Invalidation:** a daily close below **$46,000** kills the call.

Grounded in the live market at build time (2026-12-08 ~07:57 +07): BTC **$46,947**, +1.36% over 24h (CoinGecko). The program writes a fixed call — the grading sandbox has no network, so nothing is fetched at run time.

## Run

```sh
node main.ts
```

Writes `out/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt` when set).

## License

MIT — see [LICENSE](LICENSE).

---

Referral code: `z9221bm1`
