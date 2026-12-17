---
title: "SEC staff say some DeFi lending pools are not securities offerings: what it means"
seoTitle: "SEC staff: some DeFi lending pools are not securities, explained"
description: "SEC staff say permissionless lending pools for non-security tokens are not securities offerings, but only if nobody can change the terms that set lenders' returns."
category: Regulation
author: Tickora
reviewedBy:
published: 2026-12-17
updated: 2026-12-17
sources:
  - title: "Crypto Briefing: SEC staff says certain crypto lending pools do not involve securities"
    url: https://cryptobriefing.com/sec-crypto-lending-pools-not-securities/
  - title: "Blockchain Reporter: SEC staff says onchain lending pools are not securities, the test is who can change the terms"
    url: https://blockchainreporter.net/sec-onchain-lending-pools-statement/
  - title: "Mondo Visione: What changes when lending moves onchain, speech by SEC Deputy Director Sebastian Gomez Abero"
    url: https://mondovisione.com/news/what-changes-when-lending-moves-onchain-sebastian-gomez-abero-deputy-director-2026128/
  - title: "Newscord: how seven outlets framed the SEC staff statement on DeFi pools"
    url: https://newscord.org/article/sec-staff-says-qualifying-defi-pools-dont-require-securities-registration--Story_20261217_SECstaffsayscertainDe26d228c
cover:
  src: https://images.unsplash.com/photo-1664526937033-fe2c11f1be25
  alt: "A network of connected cubes joined by thin blue lines on a light blue background"
  credit: "GuerrillaBuzz"
  sourceUrl: https://unsplash.com/photos/diagram-7hA2wqBcSF8
  license: unsplash
---

**Short version:** On Wednesday the US Securities and Exchange Commission's Division of Corporation Finance said that lending and borrowing non-security crypto tokens through certain permissionless, on-chain lending pools does not involve an offer or sale of securities. The catch is control: if anyone can still change the settings that decide what lenders earn, the view probably does not apply. It is staff guidance, not a rule, and it changes nothing directly for EU users.

## What happened

The statement, published on 16 December, covers what the staff call "Covered Lending Pool Activities": smart-contract pools where anyone can supply crypto to earn interest or borrow against collateral, Crypto Briefing reported, citing The Block's first report.

According to Crypto Briefing and Blockchain Reporter, the pools the staff describe have a few features in common:

- Interest rates float automatically based on how much of the pool is lent out.
- Borrowers must post more collateral than they borrow.
- Liquidations run automatically, and lenders bear the loss if a loan goes bad.
- The assets supplied and borrowed are not themselves securities.

The staff looked at the deals under the two US tests for what counts as a security, Howey (investment contracts) and Reves (notes), and concluded that a lender's claim on such a pool lacks what usually makes a debt security. In the staff's words, quoted by Blockchain Reporter, "there is no promisor".

The deciding question is who can change the terms. Blockchain Reporter lists five actions that would take a pool outside the staff view if someone keeps the power to do them: changing interest-rate settings, adding or removing assets that can be borrowed or posted as collateral, changing loan-to-value ratios, changing the pool's share of interest, and moving assets to another pool. Routine work such as bug fixes, security patches, oracle changes and running the main website does not count against a pool. A footnote says giving up control by sending admin keys to a burn address is a permanent way out.

The statement names no protocol. Deputy Director Sebastian Gomez Abero previewed the same control-based approach in a speech on 8 December.

## Why it matters

DeFi lending is one of crypto's biggest businesses. Blockchain Reporter, citing DefiLlama, put total deposits in lending pools at $36.75 billion on 16 December, with Aave V3 and Morpho Blue holding $19.76 billion of it.

Until now, the US had mostly spoken about crypto lending through enforcement. The SEC fined BlockFi in 2022 over its interest accounts. This statement is the opposite approach: it describes a setup the staff are comfortable with. It follows earlier staff statements on proof-of-work mining, protocol staking and liquid staking under Chairman Paul Atkins.

But the line it draws is narrow. Many of the largest pools today are run with governance votes or admin teams that can and do change interest curves, collateral lists and loan-to-value ratios. Blockchain Reporter notes that Aave governance is currently weighing a change to its loan-to-value settings for two stablecoins. Pools like that may sit outside the staff view, at least for whoever holds those powers.

The statement also leaves gaps. It says it "has no legal force or effect", according to Blockchain Reporter. It does not cover pools that handle tokenised securities, does not say whether a time lock on changes makes a difference, and does not address US fund or adviser rules.

## What this means for you

If you are in the EU, nothing changes directly. US staff guidance does not apply here. Under [MiCA](/learn/mica-explained), crypto lending and borrowing as such is not a licensed service, and fully decentralised protocols with no one in charge are largely outside the rules. A company in the middle that offers you a lending product, such as an exchange's "earn" feature, is a different matter: you should check that it is authorised and read who carries the risk.

The more useful lesson is about risk, not law. The features that make a pool look less like a security in the SEC's eyes are the same ones that put the losses on you: automatic liquidations, floating rates and no one to make you whole if a loan defaults or a contract is exploited. "Not a security" does not mean safe. Smart-contract bugs, oracle failures and bad collateral can still cost lenders money. Our [glossary](/glossary) explains terms like loan-to-value and liquidation.

## What to watch

- **How protocols respond.** Some teams may move to fixed contracts or hand over admin keys to fit the staff description. Others will keep governance control and argue the guidance is not the only route.
- **The formal rule.** The SEC proposed a tailored offering regime for certain crypto investment contracts in August. Comments closed on 20 October, and no final rule has appeared yet.
- **Commissioners.** Staff statements can be withdrawn by a future Commission. Watch whether the full Commission backs this view in a rule.
- **Other regulators.** Banking regulators and the CFTC may have their own views on lending pools that use stablecoins or commodities.

*This article is general information, not investment advice.*
