---
title: "North Korean hackers breached five Binance staff and used US AI tools, the WSJ reports: what it means for you"
seoTitle: "WSJ: North Korea's FaceStealer hackers used AI and breached Binance staff"
description: "A WSJ investigation says North Korea's FaceStealer crew used Gemini, Claude, ChatGPT and Grok, and breached five Binance staff before the $6.3 billion hack."
category: Security
author: Tickora
reviewedBy:
published: 2026-12-27
updated: 2026-12-27
sources:
  - title: "TechCrunch: North Korean crypto hacks are reportedly powered by AI and social engineering"
    url: https://techcrunch.com/2026/12/26/north-korean-crypto-hacks-are-reportedly-powered-by-ai-and-social-engineering/
  - title: "Bitcoin.com News: WSJ uncovers undisclosed Binance breaches before $6.3B heist"
    url: https://news.bitcoin.com/security/wsj-uncovers-undisclosed-binance-breaches-before-6-3b-heist/
  - title: "International Business Times via Yahoo News: North Korean hackers used American AI in massive crypto theft"
    url: https://www.yahoo.com/news/world/articles/north-korean-hackers-used-american-184938211.html
  - title: "Let's Data Science: WSJ says North Korean FaceStealer hackers used Gemini, Claude, ChatGPT and Grok"
    url: https://letsdatascience.com/news/wsj-north-korean-facestealer-hackers-used-gemini-claude-chat-d51d8416
cover:
  src: https://images.unsplash.com/photo-1624538315849-f9caa9412f3d
  alt: "A camera lens resting on top of a laptop computer"
  credit: "Afshin T2Y"
  sourceUrl: https://unsplash.com/photos/a-camera-lens-sitting-on-top-of-a-laptop-computer-ZzUAXXhPUX0
  license: unsplash
---

**Short version:** The Wall Street Journal says North Korean hackers behind the "FaceStealer" scheme used AI tools from Google, Anthropic, OpenAI and xAI at almost every step of their attacks, and that a North Korean crew had quietly broken into the computers of at least five Binance employees before October's $6.3 billion hack. Binance says it knew about those intrusions, fixed them at the time and lost no funds. The lesson for ordinary users is that the weak point is people, not code.

## What happened

On Friday 25 December the Wall Street Journal published an investigation based on data from servers tied to a North Korean hacking operation that the FBI calls FaceStealer, according to TechCrunch and Let's Data Science. The data reportedly included files stolen from more than 1,400 victims and about a year of the hackers' own web history, search queries and AI chat titles. The FBI says FaceStealer has stolen more than $400 million in crypto.

The WSJ reported three main findings:

- **AI at "nearly every stage".** The hackers used Google's Gemini, Anthropic's Claude, OpenAI's ChatGPT and xAI's Grok to write messages that lure victims, to help build malware that captures passwords and keystrokes, to check whether security software would detect it, and to sort through stolen files for anything worth money, according to Bitcoin.com News and International Business Times. None of the four AI companies' responses were included in the reports we reviewed.
- **Fake video calls.** The crew hijacked a victim's social media or messaging account and invited that person's contacts to a video call. A prompt to "update" the app to fix the audio installed malware. Victims were secretly recorded, and the footage was reused to make later fake calls look real, the reports said.
- **Five Binance staff breached.** A North Korean team compromised the computers of at least five Binance employees, including two executives, in intrusions that go back nearly a year and had not been disclosed, according to Let's Data Science and Bitcoin.com News. One of the computers held keys for the platform Binance uses to manage crypto for institutional clients.

Binance told the WSJ it was aware of the intrusions, dealt with them at the time, and found "no evidence that institutional client assets were put at risk," Bitcoin.com News reported. The WSJ attributes October's $6.3 billion theft to a different North Korean team, and an FBI official said in November that there was no evidence FaceStealer enabled it, though it would be reasonable to assume groups "under the same umbrella" share information.

## Why it matters

This is not a new theft. It is a clearer picture of how the thefts work. Two things stand out.

First, the attacks are cheap to scale. AI tools let a small team write convincing messages in fluent English, test malware and dig through thousands of stolen files quickly. Vikram Thakur of Symantec's Threat Hunter Team, who reviewed the data, pointed to the sheer volume of material the attackers had access to.

Second, even the largest exchange had staff machines compromised for months. Binance says no funds were lost from those intrusions, but a computer holding institutional custody keys being reached at all shows how far social engineering can get inside a well-funded company. Earlier this month the FBI described a related lure, a fake start-up called CITA Lab that contacted crypto workers with job offers.

## What this means for you

You are unlikely to be a target of a state hacking team, but the same tricks are used by ordinary scammers, and they now have the same AI tools.

- **Treat surprise video calls with suspicion**, even from people you know. If a contact you rarely talk to suddenly invites you to a call on an unfamiliar link, check with them through another channel first.
- **Never install an "update" from inside a meeting link or chat.** Update apps only from the official app store or the vendor's own website.
- **Keep your crypto off the computer you use for everything else.** A hardware wallet means malware on your laptop cannot simply copy your keys. Our lesson on [wallets and seed phrases](/school/wallets-and-seed-phrases) explains the basics.
- **Be wary of job offers and "coding tests"** from crypto start-ups you can't verify. See [spotting scams](/school/spotting-scams).
- **Exchange risk is real.** Under MiCA, EU-licensed providers must keep client assets separate and meet security rules, which helps but does not remove the risk. See [MiCA explained](/learn/mica-explained).

## What to watch

- Whether Google, Anthropic, OpenAI or xAI respond publicly, for example by reporting banned accounts.
- Any further detail from Binance on the five compromised machines, and whether regulators ask questions about disclosure.
- More FBI or Justice Department action against FaceStealer infrastructure, following the seizures we covered in [November](/blog/us-seizes-binance-hack-funds-facestealer-what-it-means-2026-11-14).
- Copycat fake-call scams aimed at retail users. Our [market movers](/movers) page tracks what notable voices say about security.

*This article is general information, not investment advice.*
