---
title: "A researcher warns older Ledger firmware may expose Taproot bitcoin keys: what it means"
seoTitle: "Ledger Taproot warning: what OS 2.6.0 owners with bc1p addresses should know"
description: "A researcher says Taproot (bc1p) addresses on Ledger devices older than OS 2.6.0 are being drained. Ledger has not confirmed it. What we know and what to check."
category: Security
author: Tickora
reviewedBy:
published: 2026-12-11
updated: 2026-12-11
sources:
  - title: "The Block: Bitcoin developer issues 'urgent security warning' on older Ledger devices involving Taproot keys"
    url: https://www.theblock.co/news/web3/2026-12-10-bitcoin-developer-security-warning-ledger-devices-454668
  - title: "Crypto Briefing: Researcher warns Taproot addresses on older Ledger firmware may be compromised"
    url: https://cryptobriefing.com/ledger-taproot-addresses-older-firmware-warning/
  - title: "Cryptopolitan: Ledger users urged to update firmware after Taproot bitcoin addresses drained"
    url: https://www.cryptopolitan.com/ledger-taproot-bitcoin-firmware-flaw-warning/
  - title: "TFTC: Ledger firmware below OS 2.6.0 may expose Taproot private keys"
    url: https://www.tftc.io/ledger-taproot-firmware-vulnerability-os-2-6-0-private-key
cover:
  src: https://images.unsplash.com/photo-1631689529205-1dcd9725e63f
  alt: "A gold-coloured bitcoin coin lying on a computer keyboard"
  credit: "Kanchanara"
  sourceUrl: https://unsplash.com/photos/a-bitcoin-sitting-on-top-of-a-computer-keyboard-_aJ_bdSB7N4
  license: unsplash
---

**Short version:** A bitcoin developer says Ledger hardware wallets running firmware older than Ledger OS 2.6.0 can, under certain conditions, leak the private key of Taproot addresses (the ones starting with `bc1p`), and that several users have had those addresses emptied. Ledger had not confirmed the issue or published an advisory when we wrote this. If you own a Ledger, the low-cost precaution is to check your firmware version and, if you hold anything on a `bc1p` address, move it after updating.

## What happened

On Wednesday evening (10 December), Robert Clarke, co-founder of the bitcoin NFT marketplace Satflow, posted what he called an "urgent security warning" on X, The Block reported. According to Clarke, Ledger devices on firmware older than OS 2.6.0 "can potentially compromise the Taproot private key under certain conditions".

The key points of his claim, as reported by The Block, Crypto Briefing and TFTC:

- **Only Taproot addresses.** In the cases Clarke examined, only the `bc1p` address was drained. Other address types created from the same seed phrase kept their balances.
- **The seed phrase is not exposed,** according to his research so far.
- **Several victims.** Clarke says he has spent several days helping people whose Taproot addresses were emptied, and that the activity is ongoing. No total loss figure has been published. Cryptopolitan cited one user whose friend lost four NodeMonkes (a bitcoin NFT collection) and Runes tokens from a Taproot address used through the Xverse wallet.
- **Old firmware only.** Ledger OS 2.6.0 came out on 17 November 2025, so devices that have not been updated for about a year are the concern, The Block noted.

Udi Wertheimer of Taproot Wizards repeated the warning. Clarke says he has sent his technical findings to Ledger's security team and will publish a full report once users have had time to move their funds. Crypto Briefing reported that, as of Thursday, Ledger had not publicly acknowledged the issue.

The exact trigger is not public. Crypto Briefing wrote that the problem "appears to" lie in how older firmware derives keys or signs transactions, but that is not confirmed.

## Why it matters

Hardware wallets exist so that the private key never leaves the device. If older firmware can leak a key through the way it signs, that promise breaks for those addresses, even though the device and seed phrase were never stolen.

It also shows why firmware updates matter on a device many people leave in a drawer. Taproot addresses have been in use since November 2021 and are popular for bitcoin NFTs (Ordinals) and Runes tokens, so the people most exposed are those who used a Ledger with a wallet such as Xverse for those assets.

This is separate from last month's reports of physically tampered Ledger devices sold through unofficial resellers ([our brief](/news/ledger-tampered-devices-berlin-dubai-2026-11-19)). TFTC reported that Mark Karpeles, who examined photos of an affected device, said the new cases do not appear linked to tampering.

Keep in mind that this is one researcher's claim, echoed by others but not yet confirmed by Ledger or an independent security firm. It may turn out narrower, or broader, than described.

## What this means for you

If you use a Ledger:

1. **Check your firmware version** in Ledger Live (or Ledger Wallet) under My Ledger. If it is older than 2.6.0, update it and the Bitcoin app, using only Ledger's own software.
2. **Check whether you use Taproot.** Look at your receiving addresses: `bc1p...` is Taproot; `bc1q...`, `3...` and `1...` are other types and were not affected in the reported cases.
3. **If you hold funds on a `bc1p` address created on old firmware,** the researchers' advice is to move them to a new address generated after updating. The more cautious option they mention is a fresh seed phrase created on the updated device.
4. **Never type your seed phrase anywhere** to "check" or "fix" this. Scammers use security news to send fake Ledger emails and support messages. Ledger will never ask for your 24 words.

If you do not use a Ledger, or only use standard `bc1q` addresses, nothing in these reports affects you directly. For basics on keys and seed phrases, see [Wallets and seed phrases](/school/wallets-and-seed-phrases) and [Spotting scams](/school/spotting-scams).

## What to watch

- **Ledger's statement:** whether it confirms the issue, which models are affected and whether a security advisory follows.
- **Clarke's full report,** which should explain the exact conditions.
- **Loss totals:** so far no one has published a figure.

*This article is general information, not investment advice.*
