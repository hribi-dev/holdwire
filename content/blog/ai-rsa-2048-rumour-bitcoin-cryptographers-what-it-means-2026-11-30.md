---
title: "Has AI broken encryption? The RSA-2048 rumour, Musk's reply and what it means for bitcoin"
seoTitle: "AI RSA-2048 rumour: what cryptographers, Coinbase and Blockstream say about bitcoin"
description: "Rumours that an AI lab broke RSA-2048 spread over the weekend. No break has been shown, bitcoin doesn't use RSA, and 21 cryptographers formed a review group."
category: Security
author: Tickora
reviewedBy:
published: 2026-11-30
updated: 2026-11-30
sources:
  - title: "BigGo Finance: 21 cryptographers launch 'Incident Review Group' to counter AI codebreaking rumors"
    url: https://finance.biggo.com/news/3eb37681-09a0-4a16-b2b5-161a7bb659cb
  - title: "Nacionale: Has AI cracked encryption? No break confirmed, and Coinbase says client assets face no immediate threat"
    url: https://www.nacionale.com/en/articles/has-ai-cracked-encryption-rsa-rumour-aaronson-bombshell-what-we-know
  - title: "KuCoin News (via ChainCatcher): Elon Musk comments on rumors of AI lab breaking RSA-2048 encryption"
    url: https://www.kucoin.com/news/flash/elon-musk-comments-on-rumors-of-ai-lab-breaking-rsa-2048-encryption
  - title: "Ticker: Elon Musk's rumours about AI lab cracking RSA-2048 remain unproven"
    url: https://tickernews.co/elon-musks-rumours-about-ai-lab-cracking-rsa-2048-remain-unproven/
  - title: "COINOTAG: Bitcoin unmoved as 21 cryptographers form CIRG over AI RSA-2048 rumor"
    url: https://en.coinotag.com/bitcoin-cirg-rsa-2048-ai-rumor-21-cryptographers
cover:
  src: https://images.unsplash.com/photo-1608742213509-815b97c30b36
  alt: "Green lines of computer code on a dark screen"
  credit: "Jake Walker"
  sourceUrl: https://unsplash.com/photos/green-computer-code-on-screen-MPKQiDpMyqU
  license: unsplash
---

**Short version:** Over the weekend, rumours spread online that a leading AI lab had broken RSA-2048, one of the encryption schemes that protects much of the internet. Elon Musk said he had heard the same thing from a few people, but gave no evidence. No break has been shown publicly. Bitcoin does not use RSA at all. Coinbase and Blockstream say there is no immediate threat, and 21 cryptographers have set up a group to handle claims like this.

## What happened

The rumour grew out of two blog posts by Scott Aaronson, a computer scientist at the University of Texas at Austin. On 25 November he wrote that he was "virtually certain, from multiple reliable sources" that AI labs had one or more breakthroughs in cryptanalysis (the science of breaking codes), Nacionale reported. In a second post on 27 November he said a major announcement was coming but that it would not pose an imminent risk to any cryptographic system in use today, according to BigGo Finance.

Social media filled in the gaps. Posts claimed that a frontier AI lab had factored RSA-2048, the 2048-bit key size used for secure websites, email and many banking systems. On 29 November Musk replied to one of these posts, saying he had heard it from a few people, KuCoin News and Ticker reported. He did not name a lab or a source.

The same day, a group of 21 cryptographers launched the Cryptography Incident Review Group (CIRG), BigGo Finance reported. Named members include Dan Boneh of Stanford, Matthew Green of Johns Hopkins, Vinod Vaikuntanathan of MIT, Nadia Heninger of UC San Diego and Vadim Lyubashevsky of IBM Research, all in a personal capacity. The group says its job is to work out how to disclose a broken cryptographic system, how to warn the people affected and how to keep systems resilient. It has said it will publish a statement soon. Vaikuntanathan wrote that some of the claims circulating were entirely false, according to KuCoin News.

## What the crypto industry said

Coinbase published a blog post on 28 November saying it had found no AI breakthrough that would pose an immediate and material threat to client assets, BigGo Finance and Nacionale reported. It added that nobody has publicly shown a substantial break of the signature scheme of any major blockchain, and that it is building support for future signature changes anyway. Adam Back, CEO of Blockstream, said "the cryptographic sky is not falling," according to BigGo Finance.

Markets barely noticed. COINOTAG reported that bitcoin was unmoved by the rumour; it spent the weekend near $59,000 to $60,000, where it had been trading before.

## Why bitcoin is a different case

RSA and bitcoin rely on different maths. RSA is safe because multiplying two huge prime numbers is easy, but splitting the result back into those primes is extremely hard. Bitcoin does not use RSA. It signs transactions with ECDSA and Schnorr signatures on an elliptic curve called secp256k1, and mining uses the SHA-256 hash function, BigGo Finance noted.

That does not make bitcoin immune to progress in code-breaking. A real advance against elliptic-curve signatures, whether from AI-assisted maths or quantum computers, would matter a great deal. That is why developers are already working on quantum-resistant options: BIP-360, a draft proposal for a new output type, was merged into the bitcoin proposals repository in February 2026, but no change has been activated on the network, according to BigGo Finance.

The confirmed facts are smaller than the rumours. Google DeepMind said on 6 November that AI agents had found two weaknesses in legacy 1024-bit RSA, and neither threatens 2048-bit keys, Nacionale reported. RSA Laboratories' public challenge numbers remain unsolved, Ticker noted.

## What this means for you

- **Your coins are not at risk from this rumour.** Nothing has been shown that breaks bitcoin's or ether's signatures. There is no reason to move funds in a hurry.
- **Be wary of "urgent migration" messages.** Scary security news is a favourite hook for scammers. No wallet, exchange or developer will ask you to send coins to a "quantum-safe address" by DM or email, or to type your seed phrase into a website. See our lesson on [spotting scams](/school/spotting-scams).
- **Good habits still matter most.** A hardware wallet, a seed phrase kept offline and not reusing addresses protect you far more against today's real threats than any change in cryptography. Our [wallets and seed phrases](/school/wallets-and-seed-phrases) lesson covers the basics.
- **Long term, watch the upgrade debate.** If quantum-resistant signatures are added to bitcoin, holders may one day need to move coins to new address types. That would be announced openly by developers and wallets, with plenty of time.

## What to watch

- The CIRG's promised statement, and whether any lab publishes a paper that can be checked.
- Any announcement from the AI labs Aaronson referred to, and what it actually covers.
- Progress on post-quantum proposals for bitcoin and Ethereum, and whether exchanges such as Coinbase set out timelines.

Terms like ECDSA and hash function are explained in our [glossary](/glossary).

*This article is general information, not investment advice.*
