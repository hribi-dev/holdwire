---
title: "Bitcoin developers publish a post-quantum upgrade design, and BlackRock, Fidelity and Coinbase pledge support: what it means"
seoTitle: "Bitcoin post-quantum upgrade design (SHRINCS and P-521) explained"
description: "Bitcoin developers outlined a new quantum-resistant output type on Monday. A consortium including BlackRock, Fidelity and Coinbase pledged to help test it."
category: Security
author: Tickora
reviewedBy:
published: 2026-12-08
updated: 2026-12-08
sources:
  - title: "Delving Bitcoin: Design for a Bitcoin cryptography upgrade"
    url: https://delvingbitcoin.org/t/design-for-a-bitcoin-cryptography-upgrade/3338
  - title: "The Block: Bitcoin developers detail post-quantum upgrade as industry giants pledge support for security efforts"
    url: https://theblock.co/news/ecosystems/2026-12-08-bitcoin-developers-post-quantum-upgrade-proposal-451186
  - title: "Cryptonews.net: Is Bitcoin quantum-safe? Nine institutions are funding the fix, with a draft in January"
    url: https://cryptonews.net/news/bitcoin/33864913/
  - title: "The Defiant: Bitcoin developers unveil post-quantum upgrade design"
    url: https://thedefiant.io/news/security/bitcoin-developers-unveil-post-quantum-upgrade-design
cover:
  src: https://images.unsplash.com/photo-1433840688634-c05a545c2594
  alt: "A drafting compass, rulers and pens on an architect's desk"
  credit: "Sergey Zolkin"
  sourceUrl: https://unsplash.com/photos/KZiTNgJ5WL8
  license: unsplash
---

**Short version:** A group of well-known Bitcoin developers published the first concrete design for a quantum-resistant upgrade on Monday: a new type of bitcoin address built on a hash-based signature scheme called SHRINCS, with an optional elliptic-curve path using the P-521 curve. The same day, the Bitcoin Security Consortium, whose members include BlackRock, Fidelity Digital Assets, Coinbase and Strategy, pledged to help fund, review and test the work. It is a design, not a decision: nothing changes for your coins today.

## What happened

On 7 December, developer Antoine Poinsot posted the design on Delving Bitcoin, the forum where Bitcoin protocol changes are discussed. He wrote it with a group that includes Matt Corallo, Pieter Wuille and Michael Ford, according to The Block. The stated goal is to produce Bitcoin Improvement Proposal (BIP) drafts with code.

The design proposes a new output type, in plain terms a new kind of address. Instead of one key, it commits to a tree of spending scripts, similar to the Taproot scripts bitcoin already uses. Those scripts can be signed in two ways:

- **SHRINCS**, a hash-based signature scheme that relies only on the security of the SHA256 hash function. The authors call it the "permanent foundation". Its signatures are large: up to 5,777 bytes, or 548 bytes in an optimised mode, according to the post.
- **P-521**, the largest standardised prime-field elliptic curve. It gives small signatures and works with existing hardware, and is meant as a complement "for as long as elliptic curves remain secure".

A rule the authors call a "tripwire" would let the P-521 path be switched off if that curve is ever broken. Wallets would have to include a SHRINCS path so funds stay spendable if that happens. Notably, the design leaves out secp256k1, the curve bitcoin uses today. The developers argue that confidence in its security "seems to be eroding", The Block reported.

The change would be a soft fork, meaning older nodes keep working. The post gives no dates and takes no group position on "freezing" coins that stay in old addresses.

On the same day, the Bitcoin Security Consortium (BlackRock, Fidelity Digital Assets, Coinbase, Strategy, Block, Galaxy, Anchorage Digital, ARK Invest and Blockstream) said it would help fund, review and test the developers' proposals and prepare its own wallets and signing systems, while respecting the independence of Bitcoin's open development process, according to Cryptonews.net. When the group launched in July, its members pledged $15 million over three years, the outlet said, citing Galaxy Research.

## Why it matters

Since last week's AI cryptography findings and the NSA's warning, the bitcoin market has been asking one question: is anyone actually fixing this? Bitcoin fell to around $41,300 on Saturday before recovering to $46,802 by Monday evening New York time, according to The Block's price data.

Monday's two announcements give a partial answer. Developers now have a specific design to argue about, not just a promise. And the largest institutional holders have said they will put money and engineers behind testing it, though they do not write the code or vote on protocol changes. Bitcoin has no foundation that approves upgrades; changes happen only if the wider network adopts them.

Not everyone agrees yet. Forum replies asked for secp256k1 to stay as an option, questioned whether the tripwire is needed, raised concerns about P-521 in some signing schemes, and asked how thoroughly SHRINCS has been studied.

## What this means for you

- **Nothing to do today.** This is a draft for discussion. Your bitcoin stays where it is and works as before.
- **Be wary of "migration" messages.** Anyone telling you to move coins to a "quantum-safe address" now is very likely running a scam: the new address type does not exist yet. See our lesson on [spotting scams](/school/spotting-scams).
- **If you self-custody,** keep an eye on your wallet maker's announcements. As described, the protection applies to coins held in the new output type, so a real upgrade would eventually mean moving coins, on your own schedule, with software you trust.
- **If you use an EU exchange,** your provider handles custody. Under MiCA it has to protect client assets; it's fair to ask how it plans to handle the upgrade. More: [MiCA explained](/learn/mica-explained).

## What to watch

- The developers' formal BIP drafts, promised by the end of January 2027.
- Whether the P-521 choice or the tripwire survive the forum debate, and whether secp256k1 gets added back as an option.
- Statements from wallet and hardware makers on SHRINCS support.
- Wednesday's Federal Reserve decision, which matters as much as cryptography for this week's prices. Market context: [Market movers](/movers).

*This article is general information, not investment advice.*
