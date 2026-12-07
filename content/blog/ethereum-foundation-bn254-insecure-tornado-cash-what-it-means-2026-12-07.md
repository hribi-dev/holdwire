---
title: "The Ethereum Foundation says the curve behind Tornado Cash is no longer safe: what it means"
seoTitle: "Ethereum Foundation: treat BN254 as insecure, withdraw from Tornado Cash calmly"
description: "Ethereum Foundation researchers say the BN254 curve should be treated as insecure and urged Tornado Cash users to withdraw. Ordinary ETH is not at risk."
category: Security
author: Tickora
reviewedBy:
published: 2026-12-07
updated: 2026-12-07
sources:
  - title: "Cointelegraph: Ethereum Foundation warns BN254 should be treated as insecure"
    url: https://cointelegraph.com/news/cryptography-behind-tornado-cash-can-no-longer-be-trusted-ef-says
  - title: "crypto.news: Ethereum Foundation declares BN254 insecure, urges Tornado Cash withdrawals"
    url: https://crypto.news/ethereum-foundation-bn254-security-warning-tornado/
  - title: "KuCoin News: Crypto daily market report, 7 December 2026"
    url: https://www.kucoin.com/news/articles/crypto-daily-market-report-december-7-2026
cover:
  src: https://images.unsplash.com/photo-1645047573426-8d013c071193
  alt: "An old metal padlock hanging on a weathered wooden door"
  credit: "Arkadiusz Gąsiorowski"
  sourceUrl: https://unsplash.com/photos/an-old-padlock-on-a-wooden-door-nvYIrRZAFgg
  license: unsplash
---

**Short version:** On Sunday, Ethereum Foundation researchers Justin Drake and Antonio Sanso said BN254, the elliptic curve used by many zero-knowledge proof systems on Ethereum, should now be treated as insecure, even against attackers using ordinary computers. They urged users of the privacy protocol Tornado Cash, which held about $480 million, to withdraw "calmly" over the coming weeks. The Foundation said Ethereum itself and ETH in ordinary wallets are not at risk.

## What happened

BN254 (also called alt_bn128) has been built into Ethereum since 2017, when a precompile made it cheap to verify certain zero-knowledge proofs on-chain. Those proofs let an app confirm something is true, for example that you made a deposit, without revealing which one.

According to Cointelegraph, the risk is that an attacker could forge a proof and withdraw funds that were never deposited. Drake said there is a "material chance" that draining Tornado Cash with a single forged proof would cost far less in computing power than the hundreds of millions of dollars it secures. Drake called it the end of an era for a curve that served Ethereum well.

The advisory did not report an active exploit or stolen funds, and it did not publish attack details, crypto.news noted. Vitalik Buterin said the warning is not based on a new attack or on direct knowledge of the rumoured breakthroughs. He estimated BN254's security has already fallen to about 78 bits and that rumoured advances could push it to about 60 bits, which would make an attack roughly 262,000 times cheaper, Cointelegraph reported.

Not everyone agrees on how urgent this is. Ledger's departing CTO Charles Guillemet argued the 78-bit figure relies on unreviewed research and ignores how much memory an attack would need. PLONK co-creator Ariel Gabizon questioned whether the rumoured breakthroughs would compound BN254's known weaknesses.

## Why it matters

This is the first concrete action from a major blockchain team after a week of warnings about AI-found cryptography flaws. It is also a different problem from the one worrying bitcoin holders. Bitcoin's signatures use another curve (secp256k1), and the Foundation's warning is about BN254 only.

BN254 sits under more than Tornado Cash. Railgun, Privacy Pools, Umbra and Aztec use it too, and so do many other zero-knowledge projects, to different degrees, according to Cointelegraph and crypto.news. The Foundation asked rollup developers and bridge operators to reassess any security that relies on BN254 proofs.

Ethereum was already moving toward hash-based cryptography for its long-term roadmap, KuCoin's daily report noted, and developers plan a larger post-quantum test network this week, according to crypto.news.

## What this means for you

- **If you just hold ETH or tokens in a normal wallet:** no action is needed, the Foundation said.
- **If you have a Tornado Cash deposit:** withdraw to a wallet you control, one deposit at a time, without rushing. There is no deadline and no plan to switch the contracts off. Keep your deposit notes private, and be wary of withdrawal websites: in August a user reportedly lost about 1,010 ETH through a malicious interface reached via an old bookmark, crypto.news reported.
- **Anyone offering to "recover" or "migrate" your deposit for you is not legitimate.** See [spotting scams](/school/spotting-scams).
- **Other privacy apps and rollups:** follow your project's own guidance, and check whether it has published a plan.
- **EU readers:** Tornado Cash is a set of smart contracts, not a MiCA-licensed service, so no EU regulator oversees it. If you are unsure whether moving funds out triggers reporting duties where you live, ask a tax adviser ([MiCA explained](/learn/mica-explained)).

## What to watch

- Outflows from Tornado Cash and other BN254-based pools in the coming weeks.
- Statements from Railgun, Aztec and rollup teams on their migration plans.
- Whether independent cryptographers confirm or challenge the security estimates.
- Ethereum's new post-quantum test network, due to launch this week.

Related today: [The NSA weighs limits on AI cryptography research](/blog/nsa-weighs-limits-ai-cryptography-research-what-it-means-2026-12-07). More: [Glossary](/glossary) · [Coin prices](/coins)

*This article is general information, not investment advice.*
