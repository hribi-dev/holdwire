---
title: "Binance and River move their bitcoin to fresh addresses as OpenAI and Anthropic play down the encryption threat: what it means"
seoTitle: "Binance and River move cold wallets after the OpenAI and Anthropic cryptography statement"
description: "OpenAI and Anthropic said the cryptography flaws their AI found are no immediate threat. Binance and River are still moving coins to never-used addresses."
category: Security
author: Tickora
reviewedBy:
published: 2026-12-06
updated: 2026-12-06
sources:
  - title: "Bitcoin Magazine: Anthropic, OpenAI say AI-found encryption flaws pose no immediate threat"
    url: https://bitcoinmagazine.com/news/anthropic-openai-encryption-no-threat
  - title: "The Block: OpenAI, Anthropic say their AI models found weaknesses in internet cryptography as Binance, River move coins"
    url: https://www.theblock.co/news/ecosystems/2026-12-05-openai-anthropic-say-their-ai-models-found-weaknesses-in-internet-cryptography-as-binance-river-move-coins-450786
  - title: "CoinDesk: Bitcoin rebounds to $44,600 as OpenAI, Anthropic downplay encryption threat"
    url: https://www.coindesk.com/markets/2026/12/05/bitcoin-rebounds-to-usd44-600-as-openai-anthropic-downplay-encryption-threat
  - title: "Blockonomi: Binance quantum plan pairs cold-wallet moves with $10M pledge"
    url: https://blockonomi.com/binance-quantum-plan-pairs-cold-wallet-moves-with-10m-pledge/
  - title: "Cointelegraph via TradingView: Bitcoin falls to $40,833, its lowest price since January 2024"
    url: https://www.tradingview.com/news/cryptonews:0d796ccae094b:0-bitcoin-falls-to-40-833-its-lowest-price-since-january-2024/
  - title: "TokenPost: House panel sets Dec. 10 hearing on crypto risks and AI threats"
    url: https://www.tokenpost.com/news/regulation/69554
cover:
  src: https://images.unsplash.com/photo-1777652062282-9b2985cd28d9
  alt: "A gleaming golden vault door standing open"
  credit: "Lu"
  sourceUrl: https://unsplash.com/photos/a-gleaming-golden-vault-door-stands-open-Hk8kt6aVxQY
  license: unsplash
---

**Short version:** On Saturday, OpenAI and Anthropic said the cryptography weaknesses their unreleased AI models found are real but "aren't an immediate threat to the public". On the same day, Binance and the bitcoin broker River said they are moving their cold-storage coins to new addresses that have never revealed a public key. Bitcoin briefly jumped on the statement, but ended Saturday not far from its lowest level since January 2024.

## What happened

The two AI labs published a joint statement on their websites at about 12:21 p.m. New York time on Saturday, Bitcoin Magazine reported. They said their researchers found weaknesses in some of the cryptography that secures the internet while testing models that have not been released. The flaws are "in the underlying mathematics and have always existed", they wrote.

According to The Block, the labs said:

- The findings do not affect NIST's post-quantum standards, which use different mathematics.
- They reported the weaknesses to the US government, which referred to them in its 2 December warning.
- The weaknesses are unrelated to Anthropic's recent papers on lattice cryptography ([our explainer](/blog/anthropic-lattice-papers-encryption-scare-bitcoin-what-it-means-2026-12-02)).
- They have moved their own switch to post-quantum cryptography forward from "several years out" to the first half of 2027.

What they did not say is which algorithms are affected. Bitcoin Magazine noted the statement left open whether the elliptic curve signatures that secure bitcoin are among them.

Exchanges acted anyway. Early on Saturday, Binance said it will move cold-wallet assets in batches to new addresses whose public keys have never appeared on a blockchain. It called this a precaution, said there is no public evidence that a quantum computer can break the signatures used by Bitcoin or Ethereum, and told customers they don't need to do anything, The Block reported. Binance also committed at least $10 million to a Post-Quantum Support Program, with grants chosen by a committee made up mostly of outside experts. It plans to publish an updated proof-of-reserves report once the moves are done, according to Blockonomi.

River's chief executive, Alexander Leishman, said on X that the firm is moving about 32,231 BTC out of its publicly known cold-storage address into a custody system it built over the past year. River will no longer keep cold coins at addresses whose public keys are already visible, he wrote.

## How the market reacted

Bitcoin rose from about $43,300 to near $44,700 within three minutes of the statement and touched about $44,900 by 12:46 p.m., Bitcoin Magazine reported. The gain faded, and by mid-afternoon bitcoin was back near $43,200, more than 25% below Tuesday's close near $59,600.

Earlier on Saturday, bitcoin had fallen to $40,833 on Binance at 13:09 UTC, its lowest price since January 2024, Cointelegraph reported. More than $4.48 billion of crypto positions were liquidated over 24 hours, $3.66 billion of them bets on rising prices, according to CoinGlass data cited by CoinDesk.

## Why it matters

The fresh-address moves explain what the industry is actually worried about. A bitcoin address normally shows only a fingerprint (a hash) of its public key. The full public key appears on the blockchain once coins are spent from that address, and the earliest bitcoin outputs showed it from the start. If some future computer could work backwards from a public key to the private key, coins sitting behind a visible public key would be the ones at risk.

That is why exchanges are moving to unused addresses now, before any break exists. Standard Chartered's Geoffrey Kendrick estimates about 2 million BTC sit in self-custodied wallets whose public keys are already visible, CoinDesk reported. Those coins only become safer if their owners move them.

## What this means for you

- **Coins on an exchange:** you don't need to do anything. Binance said it handles the moves itself. Large transfers from exchange wallets in the coming weeks are likely to be this migration, not selling.
- **Ignore "quantum upgrade" messages.** Binance specifically warned customers about scams offering a quantum-security upgrade. No real company will ask for your seed phrase. See [spotting scams](/school/spotting-scams).
- **If you self-custody:** use a fresh receiving address for each payment and avoid reusing addresses. That is good practice regardless of quantum risk ([wallets and seed phrases](/school/wallets-and-seed-phrases)).
- **EU exchanges:** a MiCA-licensed platform must keep client assets separate and protected. If yours hasn't explained its plan, ask ([MiCA explained](/learn/mica-explained)).
- **Prices are moving on headlines.** A statement lifted bitcoin by about $1,600 in minutes and the move faded within hours. Leverage turns that kind of swing into forced selling.

## What to watch

- Binance's batch transfers and its updated proof-of-reserves report.
- Whether other large custodians and ETF issuers announce similar moves.
- The US Federal Reserve decision on 9 December, and a House Homeland Security subcommittee hearing on 10 December that will cover crypto and AI cyber risks, according to TokenPost.
- Bitcoin developers' post-quantum proposals, promised by the end of January 2027.

Related today: [$414 million of the earliest bitcoin moves for the first time](/blog/earliest-bitcoin-414-million-moves-false-satoshi-alarm-what-it-means-2026-12-06). More context: [Market movers](/movers) · [Coin prices](/coins) · [Glossary](/glossary)

*This article is general information, not investment advice.*
