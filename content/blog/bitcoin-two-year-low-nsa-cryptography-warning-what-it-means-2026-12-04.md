---
title: "Bitcoin falls to a two-year low after the NSA's cryptography warning: what it means"
seoTitle: "Bitcoin hits two-year low after NSA post-quantum warning: what it means"
description: "Bitcoin dropped about 14% to near $50,800 after the NSA urged a faster move to quantum-safe encryption. What was said, what isn't at risk, and what to do."
category: Markets
author: Tickora
reviewedBy:
published: 2026-12-04
updated: 2026-12-04
sources:
  - title: "CoinDesk: Bitcoin slid on a cryptography warning that never said which systems were at risk"
    url: https://www.coindesk.com/business/2026/12/03/bitcoin-slid-on-a-cryptography-warning-that-never-said-which-systems-were-at-risk
  - title: "Euronews: Bitcoin plunges to two-year low after NSA warns AI discoveries threaten cryptography"
    url: https://www.euronews.com/2026/12/03/bitcoin-plunges-to-two-year-low-after-nsa-warns-ai-discoveries-threaten-cryptography
  - title: "CBS News: Bitcoin is tanking amid rising quantum computing risks. Here's why."
    url: https://www.cbsnews.com/news/bitcoin-cryptography-ai-nsa-warning/
  - title: "CoinDesk live updates: Bitcoin pulls off worst levels as Bitcoin Core developers promise imminent quantum fix"
    url: https://www.coindesk.com/markets/2026/12/03/live-updates-bitcoin-nosedives-below-usd53-000-as-quantum-fears-grip-crypto
  - title: "KuCoin News: Crypto daily market report, 4 December 2026"
    url: https://www.kucoin.com/news/articles/crypto-daily-market-report-december-4-2026
cover:
  src: https://images.unsplash.com/photo-1758351507272-aa6929fe997e
  alt: "A pile of old, rusty keys with intricate designs"
  credit: "Ari Sha"
  sourceUrl: https://unsplash.com/photos/a-pile-of-old-rusty-keys-with-intricate-designs-sf89k55BMHU
  license: unsplash
---

**Short version:** Bitcoin fell about 14% in a day to roughly $50,800 on Thursday, its lowest level since August 2024, after the US National Security Agency told national security systems to "immediately accelerate" their move to quantum-resistant encryption. The same agencies said there is no immediate, widespread threat, and no attack on bitcoin has been shown. The sell-off was a reaction to uncertainty, amplified by about $1 billion of forced selling of leveraged bets.

## What happened

On Wednesday 2 December, the NSA said that AI companies had reported discoveries to the US government that, together with progress in quantum computing, pose "a significant threat" to some cryptographic systems in use today, Euronews reported. In a joint statement, the White House Office of the National Cyber Director and the cybersecurity agency CISA said that, after consulting the companies, they judged the advances do not present an immediate and widespread threat. Eight tech firms (Amazon, Anthropic, Apple, Cloudflare, Google, Microsoft, OpenAI and Oracle) backed the call to switch to NIST's post-quantum standards.

None of the organisations published technical details or named the systems at risk, CoinDesk noted. That gap did the damage. Cloudflare's chief executive Matthew Prince wrote on X that people should assume anything using RSA or elliptic-curve cryptography is affected. Bitcoin's signatures use elliptic curves.

Bitcoin, above $59,000 on Wednesday, fell to about $50,800 on Thursday afternoon UTC, according to CoinDesk. More than $1 billion of leveraged long positions were liquidated in four hours, according to CoinGlass data cited by Euronews. Ether dropped below $1,600. Strategy shares fell 14.7% and Coinbase 9.8%, while Cloudflare rose 12.5%, CBS News reported. The Fear & Greed Index hit 6, "extreme fear", according to KuCoin's daily report. By Friday morning bitcoin was near $52,000.

Bitcoin recovered about $2,000 in minutes on Thursday after Bitcoin Core developers, including Matt Corallo, said they plan to draft proposals by the end of January 2027 for a post-quantum signature scheme and at least one new output type, CoinDesk reported. Any change would still need users to adopt it.

Coins with quantum-resistance plans moved the other way: Zcash rose more than 23% after launching a new signature system called Bonsai, and Starknet's STRK more than 36%, according to KuCoin.

## Why it matters

Cryptography worries have now hit the market more than once in a week. Last weekend's RSA-2048 rumour faded once Anthropic published its lattice papers ([our explainer](/blog/anthropic-lattice-papers-encryption-scare-bitcoin-what-it-means-2026-12-02)). This time the warning came from the NSA itself, which made it harder to dismiss.

Experts split on how worried to be. CoinShares' James Butterfill said there has been "no demonstrated attack that compromises Bitcoin". Coinbase's head of cryptography Yehuda Lindell called it "not a panic moment", while warning against complacency. Jonas Nick, a co-author of Bitcoin's Schnorr standard, said the public evidence is "very thin", CoinDesk reported. The UK's National Cyber Security Centre said its advice to organisations has not changed.

The real issue for bitcoin is exposed public keys. Coins in old address types, and in addresses that have already spent, show their public key on-chain. A future attacker who could break the maths could use that key to forge a signature. Coins in standard addresses that have never spent keep the key hidden until they move. Grayscale estimated that about 35% of bitcoin's supply is "conceptually at risk", according to a BlockBeats report on its research.

On Thursday, wallets dormant for about 17 years moved bitcoin from 2009–2010 mining rewards to newer addresses. Galaxy Research said the transfers were unrelated to AI and that there was no evidence the coins were sold, according to KuCoin. Moving to a fresh address is what a careful owner would do.

The macro backdrop also weighed. Markets are pricing a Federal Reserve rate hike next week, and November brought a record $6.2 billion of US bitcoin ETF outflows ([our November review](/blog/bitcoin-worst-month-since-2022-record-etf-outflows-what-it-means-2026-12-01)).

## What this means for you

- **No bitcoin has been stolen through broken cryptography.** The agencies said there is no immediate, widespread threat. Be very wary of anyone using the scare to rush you, including "quantum-safe wallet" offers. See our lesson on [spotting scams](/school/spotting-scams).
- **If you self-custody, avoid reusing addresses.** Receive each payment to a new address, as most modern wallets do by default. Keep your seed phrase offline, as always.
- **If your coins sit on an exchange,** the exchange will handle any migration. Coinbase said its upgrades are already under way. Check that your platform is licensed under MiCA; our [MiCA explainer](/learn/mica-explained) shows how.
- **Leverage turned a scare into a crash.** Most of Thursday's fall came from forced selling. If you trade with borrowed money, size positions so a 14% day doesn't wipe you out.
- **This is not only a crypto issue.** RSA and elliptic curves also protect online banking and card payments. The EU's roadmap asks member states to move high-risk systems to post-quantum cryptography by the end of 2030, Euronews noted.

## What to watch

- Whether the AI labs or agencies publish any technical detail about the "discoveries".
- Bitcoin developers' draft proposals, promised by the end of January 2027, and the BIP-360 debate.
- The US jobs report today and the Fed decision on 8–9 December.
- More movements of very old coins, and whether any of them are sold.

More context: [Market movers](/movers) · [Glossary](/glossary) · [Coin prices](/coins)

*This article is general information, not investment advice.*
