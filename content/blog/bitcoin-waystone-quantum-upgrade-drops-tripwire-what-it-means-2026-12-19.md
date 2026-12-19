---
title: "Bitcoin developers revise their quantum upgrade plan as 'Waystone' and drop the Tripwire: what it means"
seoTitle: "Bitcoin's Waystone quantum proposal explained: Tripwire dropped"
description: "Pieter Wuille posted a revised post-quantum design for Bitcoin, called Waystone, removing a mandatory shut-off after pushback. What changed and what it means for you."
category: Security
author: Tickora
reviewedBy:
published: 2026-12-19
updated: 2026-12-19
sources:
  - title: "The Block: Bitcoin developers publish revised 'Waystone' quantum upgrade proposal following community pushback"
    url: https://www.theblock.co/news/ecosystems/2026-12-17-bitcoin-developers-revise-post-quantum-upgrade-proposal-456053
  - title: "Decrypt: Bitcoin developers drop 'Tripwire' in revised quantum-era upgrade plan dubbed 'Waystone'"
    url: https://decrypt.co/385362/bitcoin-developers-drop-tripwire-in-revised-quantum-era-upgrade-plan-dubbed-waystone
  - title: "CoinMarketCap Academy: Bitcoin quantum proposal drops forced shutoff after pushback"
    url: https://coinmarketcap.com/academy/article/bitcoin-waystone-quantum-proposal-tripwire-dropped
  - title: "CoinMarketCap Academy: Crypto news today, Dec. 18, 2026"
    url: https://coinmarketcap.com/academy/article/crypto-news-today-dec-18-2026
cover:
  src: https://images.unsplash.com/photo-1758380415452-2d3a7cc662d7
  alt: "A small carved stone boundary marker standing in a green grassy field"
  credit: "Valentin Zickner"
  sourceUrl: https://unsplash.com/photos/stone-marker-in-a-green-grassy-field-QDAzBw6_yrc
  license: unsplash
---

**Short version:** Bitcoin developers published a revised version of their plan to protect bitcoin against future quantum computers. The new draft, called "Waystone", drops "Tripwire", a mandatory mechanism that could later have switched off one of the new signature types, after pushback from the community. It is still a proposal with no activation date, so nothing changes for your coins today.

## What happened

Bitcoin Core developer Pieter Wuille posted the revised design on the Delving Bitcoin forum on Thursday, Decrypt reported. It replaces a draft that 10 developers published on 8 December, which we [covered at the time](/blog/bitcoin-post-quantum-upgrade-design-blackrock-fidelity-back-what-it-means-2026-12-08).

That first draft proposed a new kind of bitcoin address with two ways to unlock coins: signatures using the P-521 elliptic curve, and SHRINCS, a "hash-based" signature scheme whose security rests only on SHA256, which Bitcoin already uses. Tripwire was the safety valve: if P-521 were ever broken, the network could stop accepting coins protected by P-521 alone.

Wuille wrote that the team got "a lot of push-back on this approach", according to Decrypt. In the developers' own words, as quoted by The Block, a migration like this "cannot go anywhere without consensus and adoption". So Tripwire is gone, and backup SHRINCS branches are now allowed but no longer required. An optional tripwire could still be discussed separately later.

## What Waystone proposes

- A new output type called Pay-to-Merkle-Root (P2MR), based on the BIP-360 proposal, Decrypt reported.
- Coins could be locked with P-521 Schnorr signatures, SHRINCS signatures or a mix of both. Each can be combined with today's secp256k1 signatures.
- secp256k1 on its own is not offered, because confidence in it seems to be "eroding", the developers wrote, according to The Block. Addresses starting with "bc1z" would signal protection against a weakened secp256k1.
- Size is the trade-off. A P-521 signature is 131 bytes and a SHRINCS signature 548 to 5,777 bytes, against 64 bytes for today's Taproot signatures, according to Decrypt. Bigger signatures mean fewer transactions per block and higher fees per transaction.

Replies on the forum were largely supportive, Decrypt reported. Some developers objected to the missing standalone secp256k1 option, others to the size of SHRINCS signatures. Developer Matt Corallo said he hopes SHRINCS will make future migrations less painful, but that he struggles to see consensus for a future tripwire, The Block reported.

## Why it matters

Quantum risk has become the market's main worry this month. JPMorgan analysts said short interest and the put-to-call ratio on BlackRock's bitcoin ETF hit record highs in early December, CoinMarketCap reported. The Crypto Fear & Greed Index stood at 6 on Friday, its 16th day in a row in single digits, the longest such run on record.

Dropping Tripwire makes the plan easier to adopt, because nobody's coins could be frozen by a later switch-off. The cost is that a future move to even stronger cryptography becomes more complicated, the developers acknowledged. JPMorgan sees "a good chance" of broad agreement on quantum-resistant signatures after developers' end-of-January deadline for draft proposals, CoinMarketCap reported.

Other networks are moving too. Binance said its post-quantum upgrades are 80% done, and Solana's core developers moved their target for post-quantum protection on mainnet to February 2027, according to CoinMarketCap. Coinbase aims to move all the bitcoin it stores to wallets that keep public keys hidden by 19 January 2027, Decrypt reported.

## What this means for you

- **Nothing to do yet.** There is no final design, no code release and no activation date. Any change still needs broad agreement among developers, miners, exchanges and users.
- **Ignore "quantum migration" offers.** Scammers follow headlines. No legitimate upgrade will ever ask you to type your seed phrase into a website or send coins to a "safe" address. See [wallets and seed phrases](/school/wallets-and-seed-phrases).
- **Good habits still help.** Using a fresh receiving address each time, as most modern wallets do by default, means your public key stays hidden until you spend. If you keep coins on an exchange, the exchange will handle the move; check its announcements, not messages from strangers.
- For basics such as public keys, addresses and seed phrases, see our [glossary](/glossary).

## What to watch

- The developers' draft proposals, due by the end of January 2027.
- Whether the forum debate settles on one output type or the two that some developers proposed.
- Whether quantum worries keep weighing on prices, and what the people traders follow say about it on [Market movers](/movers).

*This article is general information, not investment advice.*
