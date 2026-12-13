---
title: "A leading Bitcoin cryptographer says replacing Bitcoin's signature curve must be the top priority: what it means"
seoTitle: "Tim Ruffing: why Bitcoin should move off secp256k1 quickly, explained"
description: "Tim Ruffing, co-author of Bitcoin's Schnorr signatures, says moving off the secp256k1 curve must be Bitcoin's top priority. What he argued and what it means."
category: Security
author: Tickora
reviewedBy:
published: 2026-12-13
updated: 2026-12-13
sources:
  - title: "Delving Bitcoin: Why Bitcoin needs to move off secp256k1 quickly"
    url: https://delvingbitcoin.org/t/why-bitcoin-needs-to-move-off-secp256k1-quickly/3588
  - title: "The Block: Bitcoin cryptographer says moving to new signature cryptography 'has to be Bitcoin's top priority'"
    url: https://www.theblock.co/news/ecosystems/2026-12-12-bitcoin-cryptographer-says-moving-to-new-signature-cryptography-has-to-be-bitcoins-top-priority-455046
  - title: "Crypto Briefing: Bitcoin developer Tim Ruffing says moving off secp256k1 should be a priority"
    url: https://cryptobriefing.com/tim-ruffing-bitcoin-secp256k1-migration-priority/
  - title: "StockTwits via Yahoo Finance: Michael Saylor fires back at Bitcoin quantum alarmists"
    url: https://finance.yahoo.com/markets/crypto/articles/michael-saylor-fires-back-bitcoin-042252968.html
cover:
  src: https://images.unsplash.com/photo-1636466497217-26a8cbeaf0aa
  alt: "Handwritten math equations on a chalkboard"
  credit: "Artturi Jalli"
  sourceUrl: https://unsplash.com/photos/a-chalkboard-with-some-writing-on-it-gYrYa37fAKI
  license: unsplash
---

**Short version:** Tim Ruffing, a co-author of Bitcoin's Schnorr signatures and a maintainer of its signature library, posted on Saturday that moving Bitcoin off its current signature curve, secp256k1, "has to be Bitcoin's top priority". His reason is not quantum computers but the weakness in elliptic-curve cryptography that Anthropic and OpenAI say their AI models found. Nobody has shown a break of Bitcoin's keys, and nothing changes for your coins today, but one of the people who knows this code best is now arguing that the risk is too serious to wait for proof.

## What happened

On Saturday, 12 December, Ruffing published a long post on Delving Bitcoin, the forum where Bitcoin developers discuss protocol changes. The Block and Crypto Briefing reported on it the same day.

The background is a chain of events over the past two weeks. On 2 December the US National Security Agency told operators of national security systems to speed up their move to post-quantum cryptography. Anthropic and OpenAI then confirmed that researchers testing unreleased AI models had found weaknesses in some widely used cryptography, while saying there was no immediate threat to the public. The New York Times later reported that the weakness involves elliptic curves, the family of maths behind Bitcoin's ECDSA and Schnorr signatures. Neither lab has said whether its findings apply to Bitcoin's curve.

Ruffing's main points, as set out in his post and summarised by The Block:

- **It is not about quantum computers.** The reported attack cost is given in dollars, which in his reading points to hardware that exists today.
- **Cost per key may not protect anyone.** He describes a worst case in which one large upfront computation makes every key afterwards cheap to break, comparing it to the 2015 "Logjam" attack on web encryption. In that case the question is whether all coins with exposed public keys together are worth the one-time cost, not whether a single address is.
- **Waiting for proof is a bad bet.** The labs control when details become public, he argues, so waiting would let them set Bitcoin's timetable.
- **Migrations are slow.** A change needs a proposal, debate, code, activation, wallet support and then every user moving their coins.

He presented this as a worst case that a cautious decision must plan for, not as a confirmed result. The Block noted that in that scenario, real keys could start to be broken as early as 2027.

## Why it matters

Ruffing is not a commentator on the sidelines. He helped write the Schnorr signature standard (BIP-340) and was one of the authors of the post-quantum upgrade design published on 7 December, which would add a new output type using a hash-based scheme called SHRINCS and the larger P-521 curve ([our explainer](/blog/bitcoin-post-quantum-upgrade-design-blackrock-fidelity-back-what-it-means-2026-12-08)). His post is an argument to move that work to the front of the queue.

Other developers replied in the thread with different views. Bitcoin Core contributor Sjors Provoost argued for a simpler design that allows secp256k1, P-521 or both, and for writing the specification and software now, separately from deciding when to switch it on. James O'Beirne agreed the threat cannot be ruled out. Others questioned a proposed "tripwire" that would disable elliptic-curve spending if a break were confirmed, calling it coercive. That debate, together with much larger signatures (548 to 5,777 bytes for SHRINCS against about 64 bytes for Schnorr, according to Crypto Briefing), is where agreement will be hardest.

Not everyone accepts the premise. Michael Saylor, executive chairman of Strategy, posted on X on Saturday that Bitcoin's elliptic-curve encryption "is secure" and that a break would take an extraordinary leap in capability, StockTwits reported. His post did not mention Ruffing.

## What this means for you

There is no confirmed attack on Bitcoin's keys, and no action is forced on anyone today. A few practical points:

1. **Don't reuse addresses.** Coins on an address whose public key has never appeared on-chain are, by most accounts, less exposed than coins on reused or older address types. Galaxy Research estimates over 600,000 BTC has moved to such addresses since the NSA warning, according to StockTwits.
2. **Keep your wallet software updated,** so you can use a new address type quickly if one is adopted.
3. **Be wary of "quantum-safe" offers.** Fear-driven headlines attract scams: fake migration tools, fake support staff and tokens promising protection. A real Bitcoin upgrade will come through your existing wallet, not through someone asking for your seed phrase. See [Spotting scams](/school/spotting-scams) and [Wallets and seed phrases](/school/wallets-and-seed-phrases).
4. **If you hold bitcoin through an EU exchange,** custody is the provider's job. It is fair to ask what its plan is and when it expects to move customer coins.

## What to watch

- **Draft proposals:** nine prominent developers plan to draft quantum-resistance proposals by the end of January 2027, StockTwits reported.
- **Any disclosure from Anthropic or OpenAI** about which curves are affected.
- **The design debate:** P-521 now and post-quantum later, or both at once, and whether a tripwire is included.
- **Early coins moving:** more long-dormant wallets waking up would show how holders read the risk. Market reactions are on [Movers](/movers).

*This article is general information, not investment advice.*
