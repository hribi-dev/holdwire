---
title: "OpenAI and Anduril perpetuals go live on Hyperliquid: what private-company perps are, and what they are not"
seoTitle: "OpenAI perps on Hyperliquid: what they are and the risks"
description: "Trade[XYZ] listed 5x perpetuals on OpenAI and Anduril on Hyperliquid on 24 December. No shares, no IPO rights, and a price set by its own thin order book."
category: Hyperliquid
author: Tickora
reviewedBy:
published: 2026-12-26
updated: 2026-12-26
sources:
  - title: "i10x: TradeXYZ OpenAI perps hit $1.61T mark on Hyperliquid with $717K OI"
    url: https://i10x.ai/news/tradexyz-openai-anduril-private-market-perpetuals-hyperliquid-oracle
  - title: "Startup Fortune: Hyperliquid's new OpenAI perpetual prices the company near $1.6 trillion"
    url: https://startupfortune.com/hyperliquids-new-openai-perpetual-prices-the-company-near-16-trillion/
  - title: "AMBCrypto: Hyperliquid did $764B in Q4 perp volume, it now has an OpenAI contract"
    url: https://ambcrypto.com/hyperliquid-did-764b-in-q4-perp-volume-it-now-has-an-openai-contract/
  - title: "CoinDesk: Hyperliquid loses Anthropic, OpenAI markets as creator shuts down project (June 2026)"
    url: https://www.coindesk.com/business/2026/06/15/hyperliquid-loses-anthropic-openai-markets-as-creator-shuts-down-project
cover:
  src: https://images.unsplash.com/photo-1651341050677-24dba59ce0fd
  alt: "A trading app on a screen showing price charts and figures"
  credit: "Anne Nygård"
  sourceUrl: https://unsplash.com/photos/graphical-user-interface-application-x07ELaNFt34
  license: unsplash
---

**Short version:** Trade[XYZ], one of the builders that list markets on Hyperliquid, opened round-the-clock perpetual futures on OpenAI and the defence company Anduril on Thursday 24 December. By Friday morning the OpenAI contract implied a value of about $1.61 trillion, but on only about $717,000 of open positions. The contracts give price exposure with up to 5x leverage and nothing else: no shares, no votes, and no defined outcome if either company ever lists.

## What happened

Trade[XYZ] launched what it calls Private Market Perpetuals for OpenAI and Anduril on its "xyz" market, which runs on Hyperliquid under the HIP-3 rules that let outside builders list their own markets, i10x reported. The OpenAI contract started from a reference value of $1.5 trillion and the Anduril contract from $150 billion.

By 10:42 UTC on Friday, according to Hyperliquid data cited by i10x:

- **OpenAI** was marked at about $1,612.7 billion, up 7.5% from launch, with about $716,600 of open interest and $2.92 million traded in 24 hours.
- **Anduril** was marked at about $193.65 billion, up 29.1%, with about $363,400 of open interest and roughly $870,000 of volume.

The contract terms, as described by i10x and Startup Fortune:

- **Settled in USDC, isolated margin, up to 5x leverage.** At 5x, a move of a little over 10% against a position can liquidate it, Startup Fortune noted. The OpenAI contract moved more than 7% within about a day.
- **The price comes from the market itself.** There is no outside price for a private company, so the oracle is a 30-minute average built from this market's own order book. The documents warn that thin liquidity lets small orders move it.
- **Guard rails.** Prices can move within a band of 20% around a reference, which can be reset up to four times in each direction. Funding payments are set at 1% of the rate on Trade[XYZ]'s standard markets.
- **No rights of any kind.** Holders get no equity, votes, dividends or IPO allocation. Trade[XYZ] makes no adjustment for new funding rounds or share issues, and there is no stated process for what happens to a contract at an IPO, Startup Fortune reported.
- **US persons and users in other restricted places are barred.**

On Christmas Day Trade[XYZ] also reserved tickers for Kraken, Kalshi, Stripe, Polymarket and Ramp for about $194,800 in total, Startup Fortune reported, citing U.Today and Lookonchain. None of those markets is trading yet.

## Why it matters

**It is a bet on Hyperliquid becoming a venue for everything, not only crypto.** Trade[XYZ] already lists stocks, commodities and pre-IPO markets such as SpaceX. Hyperliquid processed more than $764 billion of perpetual volume in the fourth quarter so far, its most since the third quarter of 2025, AMBCrypto reported, citing DeFiLlama.

**The price is not a valuation.** It is what a small number of leveraged traders were willing to pay on a 24-hour market with under $1 million of open positions. OpenAI and its investors have nothing to do with it. Startup Fortune put it plainly: the mark should not be treated as a valuation.

**These markets have come and gone before.** In June, CoinDesk reported that the creator of earlier OpenAI and Anthropic markets on Hyperliquid had shut its project down. With no end point and no link to the real company's shares, a private-company perp exists only for as long as its builder keeps it running and traders keep using it.

**Regulators are circling the category.** Trade[XYZ]'s plan with ICE to bring Hyperliquid-style perps to US markets still needs CFTC approval, and no US retail perps market has launched, according to Startup Fortune.

## What this means for you

- **This is leveraged speculation on a number, not a way to own OpenAI.** If you want exposure to a company, a perp that tracks its own order book is a very indirect route, and liquidation can come long before any real-world news.
- **EU investor protections do not reach here.** Perpetual futures are derivatives, which MiCA does not cover, and Hyperliquid is not an EU-authorised trading venue. The leverage limits and negative-balance protection that EU brokers must apply to retail derivatives do not apply on-chain.
- **Thin markets punish big orders and tight stops.** With open interest in the hundreds of thousands of dollars, one large trade can move the oracle that decides liquidations.
- **Understand the plumbing first.** Our explainers on [HIP-3](/learn/hyperliquid-hip-3-explained) and the [funding rate](/glossary/funding-rate), and the [Hyperliquid hub](/hyperliquid), cover how builder markets work.

## What to watch

- **Whether open interest grows** beyond the current hundreds of thousands of dollars, or the contracts stay a curiosity.
- **The Kraken, Stripe, Kalshi, Polymarket and Ramp tickers,** and whether Trade[XYZ] opens them.
- **The scheduled HYPE token unlock on 6 January.** AMBCrypto reported that Hyperliquid Strategies has begun unstaking 903,740 HYPE, about $62.6 million, ahead of it.
- **The CFTC,** whose staff are drafting rules for crypto perpetuals, as we [reported on 24 December](/news/cftc-staff-to-write-rules-crypto-perpetuals-tokenized-collateral-2026-12-24).

*This article is general information, not investment advice.*
