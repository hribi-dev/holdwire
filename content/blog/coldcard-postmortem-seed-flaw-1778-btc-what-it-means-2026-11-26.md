---
title: "Coldcard's postmortem: a five-year seed flaw, 1,778 BTC stolen and no compensation decision yet"
seoTitle: "Coldcard postmortem: seed flaw, 1,778 BTC stolen, what to do"
description: "Coinkite published its 18-page postmortem on the Coldcard seed flaw. At least 15 reviews missed it, and victims still have no compensation answer."
category: Security
author: Tickora
reviewedBy:
published: 2026-11-26
updated: 2026-11-26
sources:
  - title: "FinanceFeeds: Coinkite releases Coldcard security postmortem as 1,778.84 BTC stolen from over 8,600 addresses"
    url: https://financefeeds.com/coinkite-releases-coldcard-security-postmortem-as-1778-84-btc-stolen-from-over-8600-addresses/
  - title: "TFTC: Coldcard postmortem: 40-bit entropy flaw drained ~1,779 BTC over five years"
    url: https://www.tftc.io/coldcard-firmware-entropy-flaw-1779-btc-stolen-postmortem
  - title: "ETHNews: Coldcard postmortem details flaw behind $107M bitcoin theft"
    url: https://ethnews.com/coldcard-postmortem-details-flaw-behind-107m-bitcoin-theft/
  - title: "Cryptopolitan: Coinkite leaves Coldcard victim compensation undecided in postmortem"
    url: https://www.cryptopolitan.com/coinkite-coldcard-compensation-undecided/
  - title: "Coinkite: Technical deep dive into the entropy issue"
    url: https://blog.coinkite.com/entropy-technical-backgrounder
cover:
  src: https://images.unsplash.com/photo-1669310951921-18e84348cd45
  alt: "A close-up of a pile of dice"
  credit: "Jason Leung"
  sourceUrl: https://unsplash.com/photos/a-close-up-of-a-pile-of-dice-J54wlQvLvFw
  license: unsplash
---

**Short version:** Coinkite, the Canadian maker of the Coldcard hardware wallet, published an 18-page postmortem on Tuesday, 24 November, explaining how a firmware mistake left wallet seeds weaker than they should have been for more than five years. Galaxy Research counts 1,778.84 BTC taken from more than 8,600 addresses, worth roughly $107 million to $116 million depending on the bitcoin price used. Coinkite says it has not yet decided whether to compensate victims.

## What happened

The flaw dates back to a code change in March 2021. When Coinkite moved seed generation to a new cryptography library, a build setting switched off the chip's hardware random number generator, according to FinanceFeeds and TFTC. The code quietly fell back to a simple software generator built into MicroPython instead. Because both functions looked the same to the compiler, nothing failed and no error appeared.

The result was seeds that were far easier to guess than intended. On older Mk2 and Mk3 devices running firmware 4.0.1 to 4.1.9, Coinkite's preliminary estimate is about 40 bits of real randomness, against a target of 128. For Mk4, Mk5 and Q devices the estimate is about 72 bits, which TFTC notes has not been independently confirmed. Attackers rebuilt private keys offline; Coinkite says no device was hacked or accessed remotely.

Unexpected transactions began on 29 July 2026. Coinkite identified the defect the next day and released fixed firmware on 31 July, according to the postmortem as reported by Cryptopolitan. The affected window runs from 29 March 2021 to 30 July 2026.

The most uncomfortable finding: at least 15 independent reviews and research efforts between 2021 and 2026 missed the bug, FinanceFeeds and ETHNews report. Coinkite says the checks confirmed the hardware generator code was present, but not which function the seed path actually reached.

## Who was hit

As of 18 November, Coinkite had about 300 loss-related support tickets from 242 accounts, according to ETHNews, which notes Coinkite's public summary cites 236. TFTC puts that at roughly 0.21% of the user base. Galaxy has contacted 190 victims directly, FinanceFeeds says.

On compensation, the postmortem lists the question as "Open; no decision", Cryptopolitan reports. A proposed class action has been filed in the Ontario Superior Court against Coinkite and two of its executives; its claims are unproven, and Coinkite denies knowing about the flaw before the thefts, according to ETHNews and Cryptopolitan.

## Why it matters

Hardware wallets are sold on one promise: your keys are generated safely and never leave the device. This case shows the weak point can sit in the first second of a wallet's life, when the seed is created, and that audits can pass code that looks right but does not run the way reviewers assume. It is also a reminder that self-custody shifts risk rather than removing it. There is no exchange to freeze funds or reverse a theft.

## What this means for you

If you own a Coldcard, Coinkite's guidance, as summarised in its technical backgrounder and the postmortem coverage, is:

- **Mk2 or Mk3 on firmware 4.0.1 to 4.1.9**, seed created without 50 or more private dice rolls: update to 4.2.0, create a brand-new seed, check the fingerprint and an address, send a small test transaction, then move your funds. Keep the old backup until the move is confirmed.
- **Mk4, Mk5 or Q** without dice rolls: upgrade to the fixed Standard or Edge firmware, then create a new seed and migrate.
- A firmware update **does not fix an existing weak seed**, and importing that seed into another wallet does not help either.
- A strong, secret passphrase reduces exposure but does not repair the seed.
- Coinkite says seeds created with 50 or more fair, private dice rolls were not weakened. TAPSIGNER, OPENDIME and SATSCARD are not affected.
- Use only support links from coldcard.com. Unsolicited "recovery" or "compensation" offers are likely scams; see our lesson on [spotting scams](/school/spotting-scams) and [wallets and seed phrases](/school/wallets-and-seed-phrases).

Users of other hardware wallets are not affected by this bug, but the lesson travels: mixing in your own randomness at setup, where the device supports it, removes dependence on any single chip.

## What to watch

- Whether Coinkite announces compensation terms; it says it will do so only once they are final.
- The Ontario class action and the separate investigation with the Canadian Centre for Cyber Security.
- Whether more independent analysis confirms or revises the entropy estimates for newer devices.

*This article is general information, not investment advice.*
