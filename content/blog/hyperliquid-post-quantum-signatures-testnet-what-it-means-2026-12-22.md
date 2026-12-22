---
title: "Hyperliquid tests post-quantum signatures on its testnet, 16 days after announcing the plan: what it means"
seoTitle: "Hyperliquid tests post-quantum signatures: what it means"
description: "HyperCore's testnet now lets addresses add a quantum-resistant SLH-DSA key next to their usual key. Mainnet is unchanged and no launch date is set."
category: Hyperliquid
author: Tickora
reviewedBy:
published: 2026-12-22
updated: 2026-12-22
sources:
  - title: "Crypto Times: Hyperliquid tests post-quantum signatures on HyperCore testnet"
    url: https://www.cryptotimes.io/2026/12/21/hyperliquid-tests-post-quantum-signatures-on-hypercore-testnet/
  - title: "FinanceFeeds: Hyperliquid tests post-quantum signatures of 7,856 bytes"
    url: https://financefeeds.com/hyperliquids-hypercore-enables-slh-dsa-post-quantum-signatures-on-testnet/
  - title: "The Crypto Basic: Hyperliquid activates quantum-resistant signatures on HyperCore testnet"
    url: https://thecryptobasic.com/2026/12/21/hyperliquid-activates-quantum-resistant-signatures-on-hypercore-testnet
  - title: "The Crypto Basic: Hyperliquid announces transition to quantum-resistant cryptography, targets Q1 2027 for technical proposal"
    url: https://thecryptobasic.com/2026/12/04/hyperliquid-announces-transition-to-quantum-resistant-cryptography-targets-q1-2027-for-technical-proposal/
  - title: "KuCoin News: Crypto daily market report, 22 December 2026"
    url: https://www.kucoin.com/news/articles/crypto-daily-market-report-december-22-2026
cover:
  src: https://images.unsplash.com/photo-1604445415362-2a9840bd5ff6
  alt: "A set of silver metal keys lying on a white table"
  credit: "Nicolae Valera"
  sourceUrl: https://unsplash.com/photos/silver-keys-on-white-table-9iDicEWzyRs
  license: unsplash
---

**Short version:** Hyperliquid has switched on a post-quantum signature scheme on the testnet of HyperCore, its trading layer. Testnet addresses can now add a second, quantum-resistant key alongside their normal one, and once they do, every action needs both. Nothing has changed on mainnet, no launch date has been set, and nobody needs to do anything with their funds.

## What happened

Jeff Yan, co-founder and CEO of Hyperliquid Labs, announced the change in a Discord message on 20 December, according to Crypto Times. Hyperliquid's developer documentation was updated the same day with a new testnet endpoint for actions signed this way, FinanceFeeds reported, and the team published open-source sample code.

The scheme is SLH-DSA, in its SHA2-128s version. It is a hash-based signature method that the US standards body NIST published as FIPS 205 in August 2024. It does not rely on the elliptic-curve maths that a large enough quantum computer could, in theory, break.

How it works on testnet, according to the reports:

- An address registers an SLH-DSA public key next to its existing key. The address itself stays the same.
- From then on, every action from that address needs **both** signatures, the old one and the new one.
- Addresses that don't register a post-quantum key keep working as before.
- Changing or removing the new key needs a signature from the current one.

There are limits. HyperEVM, CoreWriter, agent (API) wallets and multi-signature accounts are not covered yet, according to Crypto Times. Each SLH-DSA signature is 7,856 bytes, far larger than today's signatures, and FinanceFeeds notes that no performance figures have been published.

## Why it matters

Speed is the story. On 4 December Hyperliquid said on X that post-quantum cryptography was now its top priority, with a technical proposal due in the first quarter of 2027, before any testnet or mainnet release, The Crypto Basic reported. Sixteen days later, a working version is on testnet, ahead of that proposal.

It also fits a pattern. Crypto networks have spent December racing to show progress on quantum safety after a series of research papers and AI-related scares unsettled the market. Aptos holders approved optional SLH-DSA accounts in a vote that closed on 21 December, and Sei passed an upgrade to a different post-quantum scheme (ML-DSA-44), KuCoin News reported. Solana says it is aiming for post-quantum signatures on mainnet in February 2027, according to Crypto Times. Bitcoin, by contrast, is still debating how and whether to move, as we covered in our piece on the [Waystone proposal](/blog/bitcoin-waystone-quantum-upgrade-drops-tripwire-what-it-means-2026-12-19).

Hyperliquid's approach is "hybrid": it adds a new key on top of the old one rather than replacing it. That means an attacker would have to break both, but it also means a user would have to look after two keys.

The market reaction was muted. HYPE traded at $66.39 on 21 December, up 0.4% in 24 hours, according to CoinGecko data cited by Crypto Times, after it had already recovered above $66 two days earlier.

## What this means for you

**If you trade on Hyperliquid, you don't need to do anything.** This is a testnet feature. Your mainnet account, balances and positions work exactly as before. Hyperliquid said on 4 December that user assets are safe against known attacks and that no one needs to move funds.

**Watch out for "quantum migration" scams.** Any message, site or Discord user asking you to "upgrade", "migrate" or "secure" your wallet against quantum computers by entering a seed phrase or signing a transaction is very likely a scam. Hyperliquid itself warned about impersonators in December. Our lesson on [spotting scams](/school/spotting-scams) covers the common tricks.

**If you're a developer testing it,** note the risk the reports highlight: if you lose the extra SLH-DSA private key, that testnet address can no longer authorise actions. Crypto Times also notes that the published sample code stores the secret key unencrypted, which is fine for a test but not for real money.

**The bigger lesson is about keys.** A future mainnet version would likely mean managing a second key. Start thinking now about how you would back it up as carefully as your seed phrase. The basics are in our lesson on [wallets and seed phrases](/school/wallets-and-seed-phrases), and the [Hyperliquid hub](/hyperliquid) explains how the platform is built.

## What to watch

- **The formal technical proposal,** still due in the first quarter of 2027.
- **Support for HyperEVM, agent wallets and multi-sig,** which FinanceFeeds says are planned for later testnet upgrades.
- **Performance data.** Larger signatures mean more data per action, which matters on a platform built for fast trading.
- **A mainnet date.** None has been given.

*This article is general information, not investment advice.*
