import { PAGE_REVIEWS } from "./reviews";
/**
 * Market movers: posts by influential people that moved prices.
 *
 * HOW TO ADD ONE (editor):
 * 1. Copy an entry. `postedAt` in UTC. If you know the exact minute, set precision "minute"
 *    and `hlCoin` (Hyperliquid perp symbol, e.g. "DOGE", "BTC", "kPEPE"): the site then measures
 *    the price reaction itself from Hyperliquid candles (works for posts in the last ~200 days).
 * 2. Paraphrase the post in `summary`. Quote at most a few words. Link the original post in
 *    `postUrl` when you have it, and at least one news source in `sources`.
 * 3. `reported` is what credible outlets reported; always attribute it.
 * Rules: no "buy" language, no predictions. This is a record of what happened.
 */

export type PersonId = "musk" | "trump" | "cz" | "saylor" | "schiff" | "hayes" | "lee" | "alden" | "pal" | "vitalik";

export type Focus = "Bitcoin" | "Gold" | "Macro" | "Ethereum" | "Memecoins";

export type Person = {
  name: string;
  role: string;
  color: string;
  initials: string;
  /** Profile on the platform they post on. */
  profileUrl: string;
  handle: string;
  focus: Focus[];
  /** Their latest notable take, paraphrased, with the source. Keep it factual: what they said, not whether they're right. */
  take?: { date: string; text: string; source: { name: string; url: string } };
};

/**
 * People whose posts move prices or are worth reading for context. Not endorsements: several of them
 * disagree with each other on purpose (bitcoin vs gold), and none of this is investment advice.
 */
export const PEOPLE: Record<PersonId, Person> = {
  musk: {
    name: "Elon Musk",
    role: "CEO of Tesla and SpaceX, owner of X",
    color: "#475569",
    initials: "EM",
    handle: "@elonmusk",
    profileUrl: "https://x.com/elonmusk",
    focus: ["Memecoins", "Bitcoin"],
    take: {
      date: "2026-12-06",
      text: "In a YouTube interview with Tim Pool on Sunday, said bitcoin \"will be fine\" and that there is \"plenty of time\" to deal with the cryptographic threats raised by AI research, suggesting a move to much longer keys. It followed several X posts in the same week saying bitcoin's security holds, The Block reported.",
      source: { name: "The Block", url: "https://www.theblock.co/news/ecosystems/2026-12-07-elon-musk-bitcoin-plenty-of-time-to-address-cryptographic-threats-tesla-spacex-merger-end-451105" },
    },
  },
  trump: {
    name: "Donald Trump",
    role: "President of the United States",
    color: "#b91c1c",
    initials: "DT",
    handle: "@realDonaldTrump",
    profileUrl: "https://truthsocial.com/@realDonaldTrump",
    focus: ["Bitcoin", "Macro"],
    take: {
      date: "2026-12-06",
      text: "Three days before a Fed meeting priced for a rate hike, demanded a \"giant\" rate cut in an all-caps Truth Social post, saying US rates are far too high and that there is deflation rather than real inflation. Markets still priced a hike at above 95%, investingLive reported.",
      source: { name: "investingLive", url: "https://investinglive.com/central-banks/trump-wants-a-giant-fed-rate-cut-but-markets-see-95-plus-odds-of-a-hike-this-week/" },
    },
  },
  cz: {
    name: "Changpeng Zhao (CZ)",
    role: "Binance co-founder",
    color: "#ca8a04",
    initials: "CZ",
    handle: "@cz_binance",
    profileUrl: "https://x.com/cz_binance",
    focus: ["Bitcoin", "Memecoins"],
    take: {
      date: "2026-12-05",
      text: "As bitcoin crashed toward $42,000, posted on X that bitcoin \"will continue to exist\" and urged holders to think long term, saying holding through downturns like this one matters too. He gave no price target or timeline, Bloomingbit reported.",
      source: { name: "Bloomingbit", url: "https://en.bloomingbit.io/feed/news/125970" },
    },
  },
  saylor: {
    name: "Michael Saylor",
    role: "Executive chairman of Strategy, the largest corporate bitcoin holder",
    color: "#ea580c",
    initials: "MS",
    handle: "@saylor",
    profileUrl: "https://x.com/saylor",
    focus: ["Bitcoin"],
    take: {
      date: "2026-12-06",
      text: "Posted on X that bitcoin's existing cryptography remains secure and no protocol change is needed today, while saying the network should prepare post-quantum options for holders over a years-long transition. He said he does not endorse any proposal to freeze existing coins, walking back part of a Friday post, and hinted at another Strategy purchase with \"One dot at a time\", The Block reported.",
      source: { name: "The Block", url: "https://www.theblock.co/news/business/2026-12-06-michael-saylor-strategy-bitcoin-purchase-quantum-transition-450824" },
    },
  },
  schiff: {
    name: "Peter Schiff",
    role: "Economist and gold advocate, long-time bitcoin critic",
    color: "#b45309",
    initials: "PS",
    handle: "@PeterSchiff",
    profileUrl: "https://x.com/PeterSchiff",
    focus: ["Gold", "Macro", "Bitcoin"],
    take: {
      date: "2026-12-05",
      text: "In posts on X on Friday and early Saturday, said bitcoin's head-and-shoulders pattern was complete and pointed to about $35,000, and that the five biggest bitcoin bear markets averaged an 85% decline. He also argued US taxpayers had lost almost $8.5 billion on the Strategic Bitcoin Reserve, PrimeXBT News reported, citing Bitcoin.com News.",
      source: { name: "PrimeXBT News", url: "https://primexbt.com/news/peter-schiff-eyes-19000-bitcoin-as-polymarket-puts-63-9-odds-on-40000-dip/" },
    },
  },
  hayes: {
    name: "Arthur Hayes",
    role: "BitMEX co-founder, CIO of Maelstrom; writes long macro essays",
    color: "#7c3aed",
    initials: "AH",
    handle: "@CryptoHayes",
    profileUrl: "https://x.com/CryptoHayes",
    focus: ["Macro", "Bitcoin", "Ethereum"],
    take: {
      date: "2026-12-09",
      text: "In a new essay, said bitcoin probably bottomed near $41,000 and that fears of AI breaking cryptography are overstated, suggesting AI labs such as Anthropic and OpenAI may be using the fear to win government support. He expects that support to come through rate cuts or renewed money printing, and said his trading orders bought Zcash during last week's sell-off, KuCoin News reported, citing Odaily.",
      source: { name: "KuCoin News (Odaily)", url: "https://kucoin.com/news/flash/arthur-hayes-suggests-btc-may-have-bottomed-near-41-000-begins-buying-zec" },
    },
  },
  lee: {
    name: "Tom Lee",
    role: "Fundstrat co-founder and BitMine chairman; often compares bitcoin with gold",
    color: "#0e7490",
    initials: "TL",
    handle: "@fundstrat",
    profileUrl: "https://x.com/fundstrat",
    focus: ["Bitcoin", "Gold", "Ethereum"],
    take: {
      date: "2026-12-07",
      text: "Called the crypto sell-off over AI and quantum headlines a \"fire, ready, aim\" reaction and said Ethereum developers' post-quantum work now looks prescient, as BitMine added 8,623 ETH to hold 6,101,827 ETH, about 4.99% of supply, The Block reported.",
      source: { name: "The Block", url: "https://theblock.co/news/business/2026-12-07-tom-lee-calls-crypto-selloff-over-ai-and-quantum-fears-a-fire-ready-aim-reaction-as-bitmine-adds-8623-eth-450927" },
    },
  },
  alden: {
    name: "Lyn Alden",
    role: "Macro analyst, author of Broken Money; writes on the dollar system, gold and bitcoin",
    color: "#0f766e",
    initials: "LA",
    handle: "@LynAldenContact",
    profileUrl: "https://x.com/LynAldenContact",
    focus: ["Macro", "Gold", "Bitcoin"],
    take: {
      date: "2026-11-21",
      text: "Posted on X that bitcoin had fallen 56% and suggested checking back in two to three years, during the next upswing in liquidity and the manufacturing (PMI) cycle.",
      source: { name: "ChainCatcher", url: "https://www.chaincatcher.com/en/article/2307005" },
    },
  },
  pal: {
    name: "Raoul Pal",
    role: "Founder of Real Vision and Global Macro Investor",
    color: "#be185d",
    initials: "RP",
    handle: "@RaoulGMI",
    profileUrl: "https://x.com/RaoulGMI",
    focus: ["Macro", "Bitcoin"],
  },
  vitalik: {
    name: "Vitalik Buterin",
    role: "Ethereum co-founder",
    color: "#4f46e5",
    initials: "VB",
    handle: "@VitalikButerin",
    profileUrl: "https://x.com/VitalikButerin",
    focus: ["Ethereum"],
    take: {
      date: "2026-12-01",
      text: "Responding to Anthropic's lattice cryptography papers in an ethresear.ch post, said the quantum attack affects efficient schemes for computing on encrypted data built on ring- and module-LWE, and argued researchers urgently need alternative cryptographic building blocks, adding that he is optimistic about obfuscation, PANews reported.",
      source: { name: "PANews", url: "https://panews.io/articles/01a22f6e-af65-7786-acfc-2225d8b86a53" },
    },
  },
};

export type MoverEvent = {
  slug: string;
  person: PersonId;
  platform: "X" | "Truth Social";
  postedAt: string;
  precision: "minute" | "day" | "month";
  postUrl?: string;
  summary: string;
  assets: string[];
  hlCoin?: string;
  reported: string;
  lesson?: string;
  sources: { name: string; url: string }[];
};

export const MOVERS_REVIEWED_BY: string | null = PAGE_REVIEWS.movers;

export const EVENTS: MoverEvent[] = [
  {
    slug: "vitalik-aztec-tee-bn254-2026-12",
    person: "vitalik",
    platform: "X",
    postedAt: "2026-12-07T06:36:22Z",
    precision: "minute",
    postUrl: "https://x.com/VitalikButerin/status/2129827340578640150",
    summary: "A day after the Ethereum Foundation called the BN254 curve unsafe, Buterin posted that Aztec, if properly bridged, could pair cryptography with TEEs as a short-term 2-of-2 safeguard.",
    assets: ["AZTEC"],
    reported: "Aztec's AZTEC token rose more than 40% and briefly topped $0.01, trading at $0.00965 at 06:44 UTC, TokenPost reported. A PANews post on OKX Orbit put the AZTEC perpetual's jump at about 41% within seven minutes, from about $0.0072 to $0.0102, before it eased to roughly 38% up on the day.",
    lesson: "A short technical comment from a founder can move a small token by tens of percent in minutes, and much of that move can fade the same day. The comment described a temporary safeguard, not a fix for BN254.",
    sources: [
      { name: "ChainCatcher", url: "https://www.chaincatcher.com/en/article/2310900" },
      { name: "TokenPost", url: "https://www.tokenpost.com/news/investing/70194" },
      { name: "OKX Orbit (PANews)", url: "https://www.okx.com/en-us/orbit/insight/94782470006624" },
    ],
  },
  {
    slug: "musk-100-bitcoin-recover-2026-12",
    person: "musk",
    platform: "X",
    postedAt: "2026-12-05T02:09:22Z",
    precision: "minute",
    postUrl: "https://x.com/elonmusk/status/2129035369157210433",
    summary: "Hours after bitcoin's Friday-evening flash crash, Musk replied with a single 100 emoji to a post arguing that bitcoin will recover. He did not say he expects a rebound or plans to buy, TheStreet noted.",
    assets: ["BTC"],
    hlCoin: "BTC",
    reported: "TheStreet reported the reply but no price reaction. Bitcoin traded near $43,700 at 9:40 p.m. New York time on Friday, about half an hour before the post, after falling as low as about $41,700. Earlier on Friday Musk had written that there was no immediate risk to bank accounts or crypto from the AI cryptography findings, Business Insider reported.",
    lesson: "An emoji is an opinion, not information. After a leverage-driven crash, prices are set by who still has to sell, not by reassurance from famous accounts.",
    sources: [
      { name: "TheStreet", url: "https://www.thestreet.com/crypto/markets/elon-musk-agrees-bitcoin-can-recover-from-crash" },
      { name: "Business Insider via AOL", url: "https://www.aol.com/articles/elon-musk-says-theres-no-164913000.html" },
    ],
  },
  {
    slug: "musk-btc-safe-for-now-2026-12",
    person: "musk",
    platform: "X",
    postedAt: "2026-12-03T06:17:42Z",
    precision: "minute",
    postUrl: "https://x.com/elonmusk/status/2128373091260633307",
    summary: "An hour after urging people to upgrade their cryptography, Musk replied to a post on Cloudflare's warning: \"Ur btc is safe (for now)\", with a laughing emoji.",
    assets: ["BTC"],
    hlCoin: "BTC",
    reported: "Moby, republished by Yahoo Finance, reported that bitcoin had already fallen more than 5% in the two hours after Prince's post and fell about another 11% after Musk's reply, holding around $50,000–52,000 when it wrote; it did not show the reply caused the drop. Blockonomi put bitcoin near $56,000 later that morning. Bitcoin bottomed at about $50,800 that afternoon UTC, its lowest since August 2024, as more than $1 billion of leveraged longs were liquidated, CoinDesk and Euronews reported.",
    lesson: "A joke with a caveat in brackets landed in a market already panicking over a warning with no technical details. In moments like this the move is driven by leverage and uncertainty; a single post adds noise, not information.",
    sources: [
      { name: "Yahoo Finance (Moby)", url: "https://finance.yahoo.com/markets/crypto/articles/cloudflare-ceo-ominous-cryptography-tweet-185436563.html" },
      { name: "Blockonomi", url: "https://blockonomi.com/musk-says-bitcoin-security-holds-for-now-as-cloudflare-warns/" },
      { name: "CoinDesk", url: "https://www.coindesk.com/business/2026/12/03/bitcoin-slid-on-a-cryptography-warning-that-never-said-which-systems-were-at-risk" },
    ],
  },
  {
    slug: "saylor-dots-add-up-2026-11",
    person: "saylor",
    platform: "X",
    postedAt: "2026-11-29T13:31:40Z",
    precision: "minute",
    postUrl: "https://x.com/saylor/status/2127032751249392051",
    summary: "On Sunday, Saylor shared Strategy's bitcoin purchase tracker with the caption \"The dots add up.\" A week earlier he had posted \"The dots aren't done.\"",
    assets: ["BTC", "MSTR"],
    hlCoin: "BTC",
    reported: "Bloomingbit read the post as a hint at another purchase but did not report a price reaction, noting Strategy's holdings were about $13.2 billion below cost. Monday's filing confirmed 1,195 BTC bought for about $71.5 million at an average of $59,842, taking Strategy to 852,500 BTC, The Block reported. Bitcoin closed that week at $59,942, its eighth weekly loss in a row.",
    lesson: "The tracker post has become a weekly routine that precedes a filing. The size matters more than the hint: 1,195 BTC was larger than the two weeks before, but still small next to the record $6.2 billion that left US bitcoin ETFs in November.",
    sources: [
      { name: "Bloomingbit", url: "https://en.bloomingbit.io/feed/news/125467" },
      { name: "The Block", url: "https://www.theblock.co/news/business/2026-11-30-michael-saylor-strategy-buys-more-bitcoin-holdings-remain-underwater-447662" },
    ],
  },
  {
    slug: "saylor-we-dont-need-a-bailout-2026-11",
    person: "saylor",
    platform: "X",
    postedAt: "2026-11-23T19:07:21Z",
    precision: "minute",
    postUrl: "https://x.com/saylor/status/2124942899356082554",
    summary: "As Strategy's market value slipped below the value of its bitcoin, Saylor posted on X: \"We don't need a bailout.\"",
    assets: ["BTC", "MSTR"],
    hlCoin: "BTC",
    reported: "Bitcoin.com News covered the post but did not report a price reaction. It said Strategy's market cap of about $35.7 billion was below the roughly $51.3 billion value of its 851,305 BTC, and that MSTR fell about 30% between 10 and 23 November. The next day MSTR dropped another 7% to $78.50, its lowest since early 2024, CoinDesk reported.",
    lesson: "When a company trades below the value of the bitcoin it holds, the market is pricing in its debts, dividends and the risk of forced selling. A reassuring post does not change that maths.",
    sources: [
      { name: "Bitcoin.com News", url: "https://news.bitcoin.com/crypto-news/saylor-strategy-worth-less-than-bitcoin-holdings/" },
      { name: "CoinDesk", url: "https://www.coindesk.com/tech/2026/11/24/live-updates-bitcoin-pulls-back-to-usd60-000-as-stock-rally-fails-to-budge-crypto" },
    ],
  },
  {
    slug: "saylor-dots-arent-done-2026-11",
    person: "saylor",
    platform: "X",
    postedAt: "2026-11-22T13:11:04Z",
    precision: "minute",
    postUrl: "https://x.com/saylor/status/2124490849811857441",
    summary: "On Sunday, Saylor posted \"The dots aren't done.\" with Strategy's bitcoin purchase tracker. A similar weekend post on 8 November (\"Connecting the dots\") came before a purchase disclosure, crypto.news noted.",
    assets: ["BTC", "MSTR"],
    hlCoin: "BTC",
    reported: "crypto.news read the post as a hint at another Strategy purchase but did not report a price reaction. Bitcoin was near $60,400 that day, about 20% below Strategy's average cost of $75,452, the outlet said; Strategy last disclosed holdings of 850,849 BTC as of 15 November. Its filing the next day confirmed a purchase of 457 BTC for about $29.6 million, The Block reported.",
    lesson: "A tracker post hints at buying, but the size only becomes clear in the filing. Strategy's recent weekly buys, such as 485 BTC in mid-November, were small next to daily bitcoin trading volume.",
    sources: [
      { name: "crypto.news", url: "https://crypto.news/michael-saylor-strategy-bitcoin-buy-hint-november-2026/" },
      { name: "Strategy", url: "https://www.strategy.com/press/strategy-acquires-485-btc-and-repurchases-228-million-of-strc_11-16-2026" },
      { name: "The Block", url: "https://www.theblock.co/news/business/2026-11-23-the-dots-arent-done-michael-saylor-bitcoin-444907" },
    ],
  },
  {
    slug: "saylor-remember-why-you-bought-2026-11",
    person: "saylor",
    platform: "X",
    postedAt: "2026-11-20T17:11:41Z",
    precision: "minute",
    postUrl: "https://x.com/saylor/status/2123826627759264099",
    summary: "As bitcoin slid towards $60,000, Saylor posted a four-word message to holders: \"Remember why you ₿ought.\" He gave no new price target.",
    assets: ["BTC", "MSTR"],
    hlCoin: "BTC",
    reported: "Bitcoin.com News headlined that bitcoin retook $60,000 after the post, but its report did not say the post caused the move. Bitcoin kept falling to about $55,250 early on 21 November before rebounding; CoinDesk put the rebound down to forced selling easing. Strategy shares lost about 30% that week, according to CEO Economy.",
    lesson: "A rallying call from a big holder can arrive near a turning point without causing it. Here the low came about 11 hours after the post, and analysts credited the bounce to liquidations running out.",
    sources: [
      { name: "Bitcoin.com News", url: "https://news.bitcoin.com/market-updates/bitcoin-retakes-60k-after-michael-saylors-4-word-message-to-holders" },
      { name: "CoinDesk", url: "https://www.coindesk.com/markets/2026/11/21/bitcoin-bounces-9-from-two-year-low-to-retake-usd60-000-as-traders-eye-monday-s-stock-open" },
      { name: "CEO Economy", url: "https://ceoeconomy.com/article/crypto-week-in-review-nov-21-2026" },
    ],
  },
  {
    slug: "saylor-bitcoin-foundation-strategy-2026-11",
    person: "saylor",
    platform: "X",
    postedAt: "2026-11-20T14:13:03Z",
    precision: "minute",
    postUrl: "https://x.com/saylor/status/2123781672705360055",
    summary: "During the sell-off, Saylor posted that bitcoin is \"the foundation of everything we do at Strategy\", saying its supply does not respond to demand and its terminal inflation rate is zero.",
    assets: ["BTC", "MSTR"],
    hlCoin: "BTC",
    reported: "TokenPost and Crypto Economy covered the post but neither reported a price reaction to it. Bitcoin kept falling and dropped below $57,000 that night, its lowest since September 2024, as tech stocks slid, CoinDesk reported.",
    lesson: "A reassuring post from the biggest corporate holder does not change the flows behind a sell-off. Here ETF outflows and a stock-market rout set the direction.",
    sources: [
      { name: "Crypto Economy", url: "https://crypto-economy.com/saylor-defends-bitcoins-value-as-strategy-shares-decline-and-criticism-grows/" },
      { name: "TokenPost", url: "https://www.tokenpost.com/news/people/62113" },
      { name: "CoinDesk", url: "https://www.coindesk.com/markets/2026/11/21/bitcoin-tanks-below-usd57-000-for-the-first-time-in-two-years-and-its-not-alone" },
    ],
  },
  {
    slug: "cz-tokenized-anthropic-bnb-chain-2026-11",
    person: "cz",
    platform: "X",
    postedAt: "2026-11-18T21:57:37Z",
    precision: "minute",
    postUrl: "https://x.com/cz_binance/status/2123173810333421717",
    summary: "Shortly after Anthropic priced its IPO at $83, CZ posted that tokenized Anthropic stock would be available on BNB Chain from the first trading day, via Binance's bStocks, xStocks and Ondo.",
    assets: ["BNB", "ANT (tokenized)"],
    hlCoin: "BNB",
    reported: "CoinDesk and The Defiant reported the post but did not mention any BNB price reaction. BNB was near $583 the next morning, down about 2.35% in 24 hours, in line with bitcoin's fall, according to CoinGecko data cited by Blockchain Reporter.",
    lesson: "An announcement about new products on a chain does not automatically move that chain's token. Here the wider sell-off set the direction.",
    sources: [
      { name: "CoinDesk", url: "https://www.coindesk.com/markets/2026/11/19/cz-says-tokenized-anthropic-is-coming-to-bnb-chain-on-ipo-day" },
      { name: "The Defiant", url: "https://thedefiant.io/converge/tradfi-and-fintech/cz-says-anthropic-stock-tokens-will-reach-bnb-chain-on-ipo-day" },
      { name: "Blockchain Reporter via Cryptonews.net", url: "https://cryptonews.net/news/market/33775377/" },
    ],
  },
  {
    slug: "hayes-four-horsemen-ai-bubble-2026-11",
    person: "hayes",
    platform: "X",
    postedAt: "2026-11-17T01:09:29Z",
    precision: "minute",
    postUrl: "https://x.com/CryptoHayes/status/2122497317857325068",
    summary: "Hayes named ETH, ZEC, NEAR and VVV as \"Four Horsemen\" he expects to rise before the AI bubble ends, with price targets and small to medium positions.",
    assets: ["ETH", "ZEC", "NEAR", "VVV"],
    hlCoin: "ETH",
    reported: "TokenPost and BeInCrypto covered the post but neither reported a price reaction to it. Ether was near $1,820 on Monday afternoon US time, a few hours before the post, according to CoinDesk.",
    lesson: "A famous trader listing tokens he likes is a statement of his positions, not evidence about where prices go. He said himself his conviction was low.",
    sources: [
      { name: "TokenPost", url: "https://tokenpost.com/news/investing/58970" },
      { name: "BeInCrypto via Yahoo Finance", url: "https://finance.yahoo.com/markets/crypto/articles/arthur-hayes-says-4-crypto-022533613.html" },
      { name: "CoinDesk", url: "https://www.coindesk.com/tech/2026/11/16/live-news-bitcoin-posts-sixth-weekly-loss-as-tech-stocks-and-metals-slide" },
    ],
  },
  {
    slug: "cz-binance-did-not-sell-crypto-2026-11",
    person: "cz",
    platform: "X",
    postedAt: "2026-11-15T16:13:22Z",
    precision: "minute",
    postUrl: "https://x.com/cz_binance/status/2122000010992824627",
    summary: "Amid rumours that Binance was dumping crypto after its hack, CZ posted \"No, Binance did not sell crypto\", said he had bought some himself and listed possible causes of the slide.",
    assets: ["BTC", "BNB"],
    hlCoin: "BTC",
    reported: "The Block reported the post as bitcoin bounced from a low near $62,000 to about $64,910 on Sunday afternoon, but did not say the post caused the rebound. TokenPost noted that CZ himself cautioned his list did not prove what caused the fall.",
    lesson: "A denial from a big name can calm a rumour, but the selling pressures he listed (ETF outflows, rate-hike bets) were still there afterwards.",
    sources: [
      { name: "The Block", url: "https://www.theblock.co/news/markets/2026-11-15-cz-denies-binance-sold-crypto-as-bitcoin-bounces-from-four-month-low-near-62000-440807" },
      { name: "TokenPost", url: "https://www.tokenpost.com/news/investing/58074" },
    ],
  },
  {
    slug: "schiff-bitcoin-collapse-gathering-steam-2026-11",
    person: "schiff",
    platform: "X",
    postedAt: "2026-11-14T13:59:40Z",
    precision: "minute",
    postUrl: "https://x.com/PeterSchiff/status/2121603977125175360",
    summary: "Schiff posted that bitcoin's \"collapse is gathering steam\", said he expected the fall to speed up once it breaks $50,000, and called that outcome \"curtains\" for Strategy (formerly MicroStrategy).",
    assets: ["BTC"],
    hlCoin: "BTC",
    reported: "GNcrypto, which embedded the post, did not tie a price move to it; bitcoin was near $67,250 that day. It fell to about $62,000 later that night, with more than $2 billion of positions liquidated, as bets on US rate hikes and ETF outflows drove the selling, TokenPost reported.",
    lesson: "A well-known bear calling a crash during a sell-off is commentary on a move already under way, not its cause.",
    sources: [
      { name: "GNcrypto", url: "https://www.gncrypto.news/news/schiff-bitcoin-fall-16500-stablecoins-shrink/" },
      { name: "TokenPost", url: "https://www.tokenpost.com/news/investing/57662" },
    ],
  },
  {
    slug: "hayes-anthropic-ipo-crypto-risk-2026-11",
    person: "hayes",
    platform: "X",
    postedAt: "2026-11-12T04:24:59Z",
    precision: "minute",
    postUrl: "https://x.com/CryptoHayes/status/2120734578369564842",
    summary: "Hayes posted that Anthropic's coming IPO \"is going to rip\" and that he was loading up on crypto risk until the listing, while keeping position sizes moderate so he could get out quickly.",
    assets: ["BTC"],
    hlCoin: "BTC",
    reported: "Bitcoin.com News and Cryptopolitan covered the post but did not tie a price move to it, and neither named what he bought. Bitcoin kept falling afterwards and dropped below $70,000 the next day, as US bond yields jumped and leveraged bets were liquidated, CoinDesk reported.",
    lesson: "A well-known trader turning bullish is not a market signal on its own. Here the macro news, not the post, set the direction.",
    sources: [
      { name: "Bitcoin.com News", url: "https://news.bitcoin.com/featured/anthropic-ipo-rip-arthur-hayes-loads-crypto-ahead-debut/" },
      { name: "Cryptopolitan", url: "https://www.cryptopolitan.com/hayes-crypto-bets-exit-fast-anthropic-ipo/" },
      { name: "CoinDesk", url: "https://www.coindesk.com/markets/2026/11/13/bitcoin-dips-below-usd70-000-as-selloff-gathers-pace" },
    ],
  },
  {
    slug: "cz-nvidia-huang-resign-mistake-2026-11",
    person: "cz",
    platform: "X",
    postedAt: "2026-11-12T14:38:08Z",
    precision: "minute",
    postUrl: "https://x.com/cz_binance/status/2120888881717612576",
    summary: "Hours after Jensen Huang resigned as Nvidia's chief executive, CZ posted that it was \"a mistake\" for Nvidia to let him go.",
    assets: ["NVDA (Hyperliquid perp)", "BTC"],
    hlCoin: "xyz:NVDA",
    reported: "Crypto Economy, which embedded the post, did not tie any price move to it. Nvidia's perpetual on Hyperliquid had already traded a record $2.35 billion in 24 hours on the resignation news itself, according to CoinMarketCap, and bitcoin was sliding toward a 12-week low, The Block reported.",
    lesson: "When the news itself is this big, a famous voice adds commentary rather than direction. The moves came from the resignation, not from reactions to it.",
    sources: [
      { name: "Crypto Economy", url: "https://crypto-economy.com/binance-founder-cz-criticizes-nvidia-over-jensen-huangs-departure/" },
      { name: "CoinMarketCap Academy", url: "https://coinmarketcap.com/academy/article/nvidia-perps-outtrade-ethereum-hyperliquid" },
    ],
  },
  {
    slug: "musk-cz-meme-green-morning-2026-11",
    person: "musk",
    platform: "X",
    postedAt: "2026-11-06T00:00:00Z",
    precision: "day",
    summary: "During the crypto sell-off, Musk replied to a \"good morning from Japan, let's check the market\" post by Dogecoin co-creator Billy Markus with a meme image of CZ. CZ answered with a video-game meme of his own.",
    assets: ["GM (Green Morning)", "BTC"],
    reported: "A tiny BNB Chain memecoin linked to an earlier CZ selfie, Green Morning (GM), jumped more than 259% to a market cap above $3 million, according to Bloomingbit citing GMGN data; The Coin Republic reported gains of over 900% at the peak after Binance co-CEO He Yi also reposted, citing CoinGecko. None of the outlets tied bitcoin's move to the post: it was already down about 6%, near $75,600, after the AI-led stock rout.",
    lesson: "A joke image can send a microcap worth a few million dollars up several times over in a short time. The big coins ignored it; the moves happened where there was almost no liquidity.",
    sources: [
      { name: "Bloomingbit", url: "https://en.bloomingbit.io/feed/news/123804" },
      { name: "The Coin Republic", url: "https://www.thecoinrepublic.com/2026/11/06/elon-musk-shares-cz-meme-as-crypto-market-selloff-hits-bitcoin/" },
    ],
  },
  {
    slug: "musk-binance-ftx-emoji-2026-10",
    person: "musk",
    platform: "X",
    postedAt: "2026-10-30T04:33:58Z",
    precision: "minute",
    postUrl: "https://x.com/elonmusk/status/2116025797400236362",
    summary: "Hours after the Binance hack, Musk added a grimacing emoji to a post comparing Binance with FTX's 2022 promises. CZ replied: \"bad time to troll. Please stop.\"",
    assets: ["BNB", "BTC"],
    hlCoin: "BNB",
    reported: "Forbes did not attribute a price move to the post itself. Bitcoin had already fallen to about $76,000 after the hack, almost 10% below where it started the month.",
    lesson: "Not every big post moves the price. In a market already reacting to real news, a post can add noise without changing the trend.",
    sources: [{ name: "Forbes", url: "https://www.forbes.com/sites/digital-assets/2026/10/30/please-stop-binance-founder-begs-elon-musk-after-massive-hack-triggers-bitcoin-and-crypto-price-crash-fears/" }],
  },
  {
    slug: "musk-interesting-hype-2026-10",
    person: "musk",
    platform: "X",
    postedAt: "2026-10-29T15:08:10Z",
    precision: "minute",
    postUrl: "https://x.com/elonmusk/status/2115823011399938182",
    summary: "Musk replied \"Interesting\" to an apparent Stanley Druckenmiller post saying he had invested in trade.xyz, which is partnering with ICE on Hyperliquid-style perps for the US.",
    assets: ["HYPE"],
    hlCoin: "HYPE",
    reported: "HYPE rose about 20% within hours, according to Forbes.",
    lesson: "A one-word reply was enough. The underlying news (ICE and trade.xyz) was real; the post put it in front of a much bigger audience.",
    sources: [
      { name: "Forbes", url: "https://www.forbes.com/sites/digital-assets/2026/10/29/interesting-elon-musk-sends-price-of-tiny-bitcoin-rival-soaring-on-big-day-for-crypto/" },
    ],
  },
  {
    slug: "trump-no-iran-strike-midterms-2026-10",
    person: "trump",
    platform: "Truth Social",
    postedAt: "2026-10-08T00:00:00Z",
    precision: "day",
    summary: "Trump posted that the US would not attack Iran before the 3 November midterm elections.",
    assets: ["BTC"],
    hlCoin: "BTC",
    reported: "Bitcoin recovered to around $82,500 from a low near $80,300, though it was still about 4% down on the week. Brent crude slipped about 1% to around $103.",
    sources: [{ name: "CoinDesk", url: "https://www.coindesk.com/markets/2026/10/09/bitcoin-steadies-near-usd82-500-after-trump-rules-out-iran-strike-before-midterms" }],
  },
  {
    slug: "trump-banks-genius-act-2026-03",
    person: "trump",
    platform: "Truth Social",
    postedAt: "2026-03-03T00:00:00Z",
    precision: "day",
    summary: "Trump accused big US banks of trying to undermine the GENIUS Act and warned them not to hold the pending CLARITY Act hostage, calling it part of his crypto agenda.",
    assets: ["BTC", "ETH", "XRP"],
    hlCoin: "BTC",
    reported: "By the next day bitcoin was up 4.4% to $70,896, ether 3.1% to $2,050 and XRP 2.3% to $1.39. Fast Company noted the post was likely not the only factor.",
    sources: [{ name: "Fast Company", url: "https://www.fastcompany.com/91502477/bitcoin-xrp-price-rising-today-trump-boost-crypto-digital-assets" }],
  },
  {
    slug: "cz-riddle-final-form-bull-2026-07",
    person: "cz",
    platform: "X",
    postedAt: "2026-07-05T00:00:00Z",
    precision: "day",
    summary: "CZ replied to a riddle meme on X. Within seconds, traders piled into a brand-new BNB Chain memecoin named after him.",
    assets: ["CZ (The Final Form Bull)"],
    reported: "Up more than 380x intraday to a peak market cap of about $80 million, according to on-chain data cited by BlockBeats.",
    lesson: "The top 100 wallets reportedly held about 84% of the supply. A post-driven spike in a new token is usually where late buyers lose most.",
    sources: [{ name: "KuCoin News, citing BlockBeats", url: "https://www.kucoin.com/blog/th-cz-memecoin-surges-380x-how-changpeng-zhao-s-tweet-triggered-a-80m-bsc-crypto-frenzy" }],
  },
  {
    slug: "trump-iran-strikes-cancelled-2026-06",
    person: "trump",
    platform: "Truth Social",
    postedAt: "2026-06-11T00:00:00Z",
    precision: "day",
    summary: "Trump said on Truth Social that he was calling off planned US strikes on Iran and that a multi-nation agreement was close.",
    assets: ["BTC"],
    hlCoin: "BTC",
    reported: "Bitcoin rose roughly 3% to above $63,000 the same day.",
    sources: [{ name: "The Defiant", url: "https://thedefiant.io/news/markets/bitcoin-rises-above-63000-trump-cancels-iran-strikes-peace-deal" }],
  },
  {
    slug: "musk-x-money-2026-03",
    person: "musk",
    platform: "X",
    postedAt: "2026-03-10T00:00:00Z",
    precision: "month",
    summary: "Musk announced early public access to X Money, the payments product inside X.",
    assets: ["DOGE"],
    hlCoin: "DOGE",
    reported: "Dogecoin spiked more than 10%, then gave most of it back, trading near $0.092 on 11 March.",
    lesson: "DOGE is not part of X Money. The move was speculation, and it faded fast.",
    sources: [{ name: "Finbold", url: "https://finbold.com/dogecoin-price-spikes-10-after-elon-musk-announces-x-money/" }],
  },
  {
    slug: "musk-doge-moon-2026-02",
    person: "musk",
    platform: "X",
    postedAt: "2026-02-03T00:00:00Z",
    precision: "day",
    summary: "Asked about his 2021 promise to put a Dogecoin on the Moon, Musk replied \"Maybe next year\".",
    assets: ["DOGE"],
    hlCoin: "DOGE",
    reported: "Reports put the jump at about 5% to 11% within hours, depending on the data source and time window.",
    sources: [
      { name: "CoinCentral (via MEXC News)", url: "https://www.mexc.com/news/631719" },
      { name: "Coinpedia (via MEXC News)", url: "https://www.mexc.com/news/624935" },
    ],
  },
  {
    slug: "trump-greenland-tariffs-2026-01",
    person: "trump",
    platform: "Truth Social",
    postedAt: "2026-01-21T00:00:00Z",
    precision: "day",
    summary: "After his Davos remarks, Trump posted a preliminary framework for a Greenland and Arctic deal and delayed planned tariffs.",
    assets: ["BTC"],
    hlCoin: "BTC",
    reported: "Bitcoin rebounded to around $90,000 after a volatile session.",
    sources: [{ name: "Bitcoin Magazine (via MEXC News)", url: "https://www.mexc.com/news/528416" }],
  },
  {
    slug: "cz-aster-stake-2025-11",
    person: "cz",
    platform: "X",
    postedAt: "2025-11-02T00:00:00Z",
    precision: "day",
    summary: "CZ shared a screenshot showing he holds more than 2 million ASTER, bought with his own money.",
    assets: ["ASTER"],
    reported: "ASTER jumped about 30%, from $0.91 to a peak of $1.26, per CoinGecko data cited by Cointelegraph.",
    sources: [{ name: "Cointelegraph", url: "https://cointelegraph.com/news/aster-token-surges-after-cz-buys-two-million-tokens" }],
  },
  {
    slug: "trump-love-trump-2025-03",
    person: "trump",
    platform: "Truth Social",
    postedAt: "2025-03-23T15:33:00Z",
    precision: "minute",
    summary: "Trump posted that he loves the $TRUMP memecoin, calling it the greatest of them all.",
    assets: ["TRUMP"],
    reported: "TRUMP rose more than 10% to about $12.25 and trading volume jumped, before the price retreated within hours.",
    sources: [
      { name: "The Block", url: "https://www.theblock.co/post/347641/trump-boosts-trump-memecoin-by-400-million-with-truth-social-post-sending-price-careening" },
      { name: "crypto.news", url: "https://crypto.news/trump-soars-above-12-after-trumps-truth-social-post/" },
    ],
  },
  {
    slug: "cz-tst-2025-02",
    person: "cz",
    platform: "X",
    postedAt: "2025-02-09T00:00:00Z",
    precision: "month",
    summary: "CZ posted about a BNB Chain tutorial video that showed a test token called TST, ending with \"happy trading!\".",
    assets: ["TST"],
    reported: "TST went from about $494,000 to over $52 million in market cap within about 30 minutes, then fell back sharply.",
    lesson: "TST was a test token, not a real project. CZ said no one at Binance held it.",
    sources: [{ name: "The Block", url: "https://www.theblock.co/amp/post/339228/bnb-chain-test-memecoin-tst-surged-cz" }],
  },
];
