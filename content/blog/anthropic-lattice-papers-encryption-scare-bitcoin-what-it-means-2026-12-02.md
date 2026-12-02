---
title: "Anthropic's lattice papers end the weekend's encryption scare: what they mean for bitcoin"
seoTitle: "Anthropic lattice cryptography papers explained: no threat to bitcoin or Ethereum today"
description: "Anthropic published four papers on lattice cryptography after a weekend of AI code-breaking rumours. What they show, what they don't, and why bitcoin is unaffected."
category: Security
author: Tickora
reviewedBy:
published: 2026-12-02
updated: 2026-12-02
sources:
  - title: "The Block: 'A complete nothingburger': Anthropic releases lattice cryptography research, says findings pose no practical threat today"
    url: https://www.theblock.co/news/ecosystems/2026-12-01-a-complete-nothingburger-anthropic-releases-lattice-cryptography-research-says-findings-pose-no-practical-threat-today-448218
  - title: "Gizmodo: Anthropic papers dispel apocalyptic cryptography rumors"
    url: https://gizmodo.com/anthropic-cryptography-bombshell-revealed-to-be-nothingburger-in-a-good-way-2000847201
  - title: "TheStreet via Yahoo Finance: Bitcoin rebounds as Anthropic releases closely watched research"
    url: https://finance.yahoo.com/markets/crypto/articles/bitcoin-rebounds-anthropic-releases-closely-164053007.html
  - title: "The Block: Coinbase, Bitget and more react to Anthropic's quantum research"
    url: https://www.theblock.co/news/ecosystems/2026-12-01-coinbase-bitget-anthropic-quantum-research-post-quantum-448317
  - title: "PANews: Vitalik on quantum risks to lattice cryptography and the need for alternative primitives"
    url: https://panews.io/articles/01a22f6e-af65-7786-acfc-2225d8b86a53
cover:
  src: https://images.unsplash.com/photo-1742886289980-3c228c839f39
  alt: "A metal grid structure seen from directly below, forming a repeating lattice pattern"
  credit: "Lola Comeche"
  sourceUrl: https://unsplash.com/photos/a-grid-like-structure-is-visible-overhead-aaxPm7PYRwU
  license: unsplash
---

*Disclosure: Tickora drafts articles with the help of AI tools, including Anthropic's Claude. Anthropic is the subject of this story.*

**Short version:** After a weekend of rumours that AI labs had broken the encryption behind the internet, Anthropic published four research papers on lattice cryptography. They describe a theoretical quantum attack on the maths behind two new post-quantum standards, but Anthropic and independent cryptographers say it has no practical use today. Bitcoin and Ethereum don't use lattice-based signatures, and nothing in the papers touches RSA or bitcoin's elliptic-curve keys.

## What happened

Late on Monday 30 November (US time), Anthropic released four theoretical papers on lattice cryptography, a family of maths problems that the newest "post-quantum" encryption standards rely on, The Block and Gizmodo reported. The company said the results were found using unreleased Claude models, and the papers include machine-checked proofs, according to TheStreet.

The headline result is a quantum algorithm for some of the problems behind ML-KEM and ML-DSA, two standards published by the US standards body NIST to protect data against future quantum computers. The algorithm is faster than known methods in theory, but only at sizes far beyond those used in practice. Anthropic said the results "do not have practical, real-world consequences for today's security systems" and that it still counts ML-KEM and ML-DSA among the strongest public-key algorithms available, The Block reported. It did lower its long-term confidence in "structured" lattices, the kind these standards use, calling the result a limited signal of possible future weakness.

The Cryptography Incident Review Group, the 21 cryptographers who organised over the weekend, reached a similar view. It described the computing requirements as "galactic", according to TheStreet, and recommended continuing the move to post-quantum cryptography.

## How the rumour got here

The papers arrive after a week of speculation, which we covered in [Has AI broken encryption?](/blog/ai-rsa-2048-rumour-bitcoin-cryptographers-what-it-means-2026-11-30). Posts on social media claimed a frontier lab had broken RSA-2048 or could factor large numbers quickly, which would undermine much of today's internet security. The published work is far narrower: it concerns one branch of lattice cryptography, not RSA and not the elliptic curves that bitcoin uses. Chris Peikert, a cryptographer at the University of Michigan, told Gizmodo the work puts cryptography in "uncomfortable, largely new territory", even though it breaks nothing in use.

Helius CEO Mert Mumtaz called the outcome a "nothingburger", The Block reported.

## How the crypto industry reacted

- **Coinbase** said in a blog post that the research is not a practical break and does not affect the signature systems bitcoin and Ethereum use today, or the hash-based designs being considered for future upgrades, The Block reported.
- **Bitget** CEO Gracy Chen said the attack would need a quantum computer far beyond anything that exists, and that it is better to find weak spots in post-quantum schemes now than later.
- **Vitalik Buterin** wrote on the ethresear.ch forum that the attack affects some efficient schemes for computing on encrypted data, and that researchers should look for other building blocks, PANews reported.
- **Justin Drake**, an Ethereum researcher, said the release supports hash-based signature plans, The Block reported.

Markets were calm. Bitcoin rose 3.11% to about $61,191 on 1 December, according to CoinMarketCap data cited by TheStreet, though the outlet did not show the papers caused the move. By early Wednesday it was back near $59,800, KuCoin's daily market report said.

## What this means for you

- **Your coins are not at risk from these papers.** They do not touch bitcoin's or ether's signatures. There is no reason to move funds.
- **Ignore "urgent quantum migration" messages.** Scary headlines are a favourite hook for scammers. No real wallet or exchange will ask for your seed phrase or tell you to send coins to a "quantum-safe" address by email or DM. See [spotting scams](/school/spotting-scams).
- **The long-term upgrade is real, but slow.** Bitcoin and Ethereum will eventually need quantum-resistant signatures. Today's result nudges developers towards hash-based designs. Any change will be announced openly, with time to act.
- **If you use an EU exchange,** ask how it plans to handle future signature changes. Under [MiCA](/learn/mica-explained), licensed providers must have sound IT security arrangements.

## What to watch

- Independent checks of Anthropic's proofs and whether anyone finds ways to make the attack cheaper.
- Whether NIST or European security agencies change their post-quantum guidance.
- Progress on bitcoin and Ethereum post-quantum proposals, and whether exchanges set out timelines.

Terms like post-quantum and hash function are in our [glossary](/glossary).

*This article is general information, not investment advice.*
