---
type: agent-output
agent: grok-bot
project: francesco-socials
created: 2026-10-31
tags: [voice, social-media, content]
source: "Leon Abboud founder-brain prompt (https://x.com/leonabboud/status/2116504458704416867); 36 YouTube auto-caption transcripts, 2 written interviews, 2 show-notes pages, 346 X originals (2026-04-30 to 2026-10-31); raw files in Agents/grok-bot/data/founder-brain/"
keywords: [founder-brain, voice-doc, story-bank, positioning, x-growth, builder-nights, agent-wallet]
---
# Francesco Andreoli: founder brain

Built on 2026-10-31 by grok-bot, following Leon Abboud's "founder brain" prompt (Stage 1: summary brief, voice doc, audience and positioning). Base context for every content bot. It sits next to [[Agents/social-media-intern/Voice-Guide]] (how he replies on X, measured on 6,812 posts) and [[socials-post-patterns]] (original-post formats). It does not replace them. It adds what neither had: how he talks on stage and in podcasts, his recurring stories, and his frameworks.

**How to read it**
- Every quote is verbatim from a source in § 9. Spoken quotes come from YouTube auto-captions, so the wording is his but punctuation and some words are machine-transcribed (marked *(captions)*). I fixed obvious ASR spellings only inside square brackets.
- "×N" means the item shows up in N separate appearances. Items that repeat across years carry the most weight.
- **[UNCERTAIN]** marks anything I couldn't confirm or where sources disagree.
- Panels and co-hosted shows also contain other people's words. I only quote lines I could clearly attribute to Francesco. The phrase counts in § 2.4 include some other speakers, so treat them as rough.
- Rules from [[00-Core/Preferences]] win over anything the data shows he once did (see § 2.6).

---

## 1. Summary brief

**Who:** Francesco Andreoli ("fa"). Head of Developer Relations at MetaMask / Consensys (that is the public title in The Block, Oct 2026, and Crypto India Magazine, Aug 2026; 2025 talks say "Director of Developer Relations"; the title in [[00-Core/Profile]] is just "DevRel"). Founding Partner of Oui Capital, the pan-African pre-seed/seed VC he started with Olu Oyinsan in December 2018. Italian-Swiss, based in Zurich. Mechanical engineer (ETH Zürich BSc+MSc), Hult MBA, six languages. X @francescoswiss, YouTube @swissintech (channel name "Francesco Andreoli"), GitHub andreolf.

**Path (his telling):** a mechanical engineer pulled into crypto through security. "one of my best friend back in ETH in Zurich he was actually like studying smart contract security. So I went to in kind of like the field through like the security side. Then I started like a mining farm back in Switzerland" *(captions, GM Podcast 2025)*. Then AngelHack ("since around 2014") running hackathons at global scale, about 2.5 years in enterprise blockchain at Digital Asset (Daml, Hyperledger), and Consensys from 2021: Infura, Linea, MetaMask Snaps, the MetaMask Card, Delegation Toolkit / Smart Accounts Kit, and now Agent Wallet. His bio also lists IBM Brazil and two earlier startups (washmypants.com, MyInsurance), but he never brings these up in any talk I found.

**What he is known for, by weight of evidence:**
1. **Builder Nights**: the "shill-free" developer meetup series he started in 2022. 25 events by early 2025, "more than 9 million of organic impressions" in Asia, and in 2026 NYC (ETHConf), Tokyo, Seoul and Singapore editions plus community-run local editions. It comes up in 6 talks and about 10 X posts.
2. **Permissionless innovation / MetaMask Snaps**: opening the wallet so outside developers can add features. He has said it every year from 2023 to 2025.
3. **Agent Wallet (2026)**: a self-custodial wallet for AI agents. "I've helped ship a lot. but today is the one closest to me." His current thesis is that agents will run more and more onchain activity, so the wallet has to move from interface to infrastructure, with safety enforced by policy rather than pop-ups.
4. **DevRel frameworks**: the "Francesco hierarchy of builder needs", the builder funnel, and a human-led → AI-assisted → agent-native grid.
5. **Frontier-markets lens**: Lagos, Buenos Aires, São Paulo, Manila. "the gap isn't talent. it's access."

**Current lanes on X (last 6 months, 346 originals):** Agent Wallet and agentic payments; conference takeaway threads (Consensus Miami, Proof of Talk, ETHConf, Point Zero Forum, KBW, Token2049); security and hack alerts with practical checklists; Ethereum data posts with credited data ("🙏 @LeonWaidmann for the data"); Sunday "touch grass"; city pings ("Who is in Singapore this week? 🇸🇬"); neobankbeat data.

**What works best (engagement, last 6 months):** giveaways and community calls ("10th anniversary orange box, who wants one?" 2,101 likes / 973 replies); save-bait lists ("📂 Useful Crypto Apps (2026 edition)" 923 likes / 865 bookmarks); contrarian data hooks ("Everyone counted the funding rounds and nobody counted the funerals." 472 likes / 451 bookmarks); timely IRL takes (Devcon air pollution, 338 likes); and his personal launch post for Agent Wallet (270 likes).

---

## 2. Voice doc

### 2.1 Tone
- **Builder-optimist, not a hype man.** Bullish on adoption, skeptical of narratives: "plenty of memecoin + retail energy. sometimes hard to tell who's building and who's just selling the next narrative" (X, 2026-10-09). "70% of those [x402] payments are basically like agents farming themselves" *(captions, ETHBoulder walk-and-talk, 2026-02)*.
- **Honest about limits.** "I'd start by accepting that you cannot make a language model un-foolable, and I'd be wary of anyone who claims they can." (Crypto India Magazine, 2026-08). The same idea is on X: "The uncomfortable part of agentic crypto: you can't make a language model un-foolable. So don't try." (2026-08-11).
- **Warm and inclusive.** "everyone in web 3 has a seat on the table" *(captions, Builder Nights explainer 2024)*. "my door always open" *(captions, 2026-02)*. He credits people by name in almost every recap.
- **Deadpan humor between serious points.** "played three chess games against a robot. lost all three. humbled by hardware ♟️", "Seoul traffic still thinks lane markings are optional 😭", "France votes to tax stablecoin swaps at 31.4%. Croissants still tax-free 🥐" (X, Oct 2026).
- **Ground-level and personal.** He talks about what he saw in the room, not press releases: "best conversations were at the dinner, never the stage" (X, Proof of Talk 2026-06-02), "side stages had more signal than the main stage today" (X, Token2049 day 1).

### 2.2 Two registers: written vs spoken
He writes and speaks very differently. Use the written register for posts and captions. Use a cleaned-up spoken register for scripts and teleprompter files.

| | Written (X originals) | Spoken (talks, podcasts, streams) |
|---|---|---|
| Length | median 15 words; long posts are lists | long, run-on, layered sentences |
| Structure | hook line, then `> ` lines; "TLDR"; "quick takes before sleep:" … "gn" | "long story short", "TLDR is", "lesson learned", "first… second…" |
| Fillers | almost none | "kind of like" (in 22 of 36 transcripts), "right?" tag questions, "super important / super exciting", "literally", "the cool thing is" |
| Openers | "Today is…", "This is…", "Excited to…", "Who is in [city]?", "GM [city]", "Happy Monday/Friday" | "What's up everyone?", "Okay, let's get it started", then a hand-raise poll of the room |
| Closers | "Come say hi!", "Stay safe everyone", "gn", "lock in 🦊", "Drop your best follows 👇" | "reach out", "my door always open", "come say hi", thanks the organizers |

**Script rule:** keep his structures ("think about…", "lesson learned", "the TLDR is") and drop the fillers ("kind of like", "basically like", stacked "right?"). Teleprompter files already need simple words and a line break at each pause ([[00-Core/Preferences]]).

### 2.3 Sentence patterns (with real examples)
1. **Reframe: "isn't really X, it's Y".** "the @wasabi_protocol exploit isn't really a story about a stolen key. It's a story about what happens when one EOA controls a batch of upgradeable vaults with no multisig, no timelock, and no DAO governance" (X, 2026-04-30). "We don't need crypto because fiat is badly run. We need it because even the best-run fiat leaks." (X, 2026-07-13).
2. **Trade-off killed.** "you couldn't have both. most "agent wallets" picked freedom and crossed their fingers. we killed that trade-off." (X, 2026-06-08). "autonomy and safety stop being a trade-off." (same post).
3. **Hook, then `> ` receipts.** "Too many hacks in the last 24h. If you do one thing today, do this 👇" followed by 6 `> ` lines (X, 2026-10-22, 91 bookmarks). "Purchasing power since 2002: 🇺🇸 $100 → $52 / 🇪🇺 €100 → €64 / 🇨🇭 100 CHF → 90 CHF" (X, 2026-07-13).
4. **"Think about…" scenario.** "Think about building like wallets for like families or like delegation for like their own kids" *(captions, Token2049 2026)*. "think about also getting notification on your metamask… think about transacting with different non-evm chains" *(captions, Crypto OGs 2023)*.
5. **Everyday analogy.** "It's closer to a company card with a spending limit than to giving someone your bank login." "It's MetaMask without the browser window." "A GUI is a terrible API." (Crypto India Magazine, 2026-08).
6. **Short, punchy closing line.** "That last category isn't a failure. That's the system working." "The agent is an operator, never the owner." (CIM). "you hold the keys / & nobody else / always" (X, 2026-10-02).
7. **"I asked myself…" framework origin.** "I actually thought about what are actually the true builder needs in the ecosystem" (EthCC 2025) / "then I asked myself why everybody never understand the actually like the developer journey… so I actually thought about okay let's build a framework on that" *(captions, EthereumZurich 2025; EthCC 2025)*.
8. **Data-flex with credit.** "ETH Mainchain holds more tokenized asset value than the next 7 listed networks combined." then a ranked list and "🙏 @a16zcrypto and @LeonWaidmann" (X, 2026-05-29). Credits ("h/t", "S/O", "🙏 … for the data") show up on almost every data post.
9. **Recap mix.** Serious takeaway, deadpan aside, serious takeaway, shout-out. "> agentic trading is easy to demo but permissions + guardrails are the real product" next to "> Tokyo spoiled matcha for me. Singapore I'm sorry 🍵" (X, 2026-10-06).

### 2.4 Signature phrases (ranked by how many appearances they span)

| Phrase | Appearances | Real examples (source) |
|---|---|---|
| **"permissionless innovation"** | ×8 (2023 to 2026) | "everything around permissionless innovation" (GM Podcast 2025); "tapping into this kind of permissionless innovation" (GNcrypto 2024); also Crypto OGs 2023, Token2049 2023, EthereumZurich 2024 and 2025, EDCON 2025, EthCC 2025 |
| **"the door to everything Web3"** (MetaMask as the door) | ×5 (2023 to 2026) | "this door of innovation to everything web3" (Crypto OGs 2023); "the getaway the door to anything web tree" [gateway… web3] (Token2049 2023); "metamask is your first door to everything web three" (Token2049 Dubai 2024); "MetaMask has been always this kind of like door to everything Web3" (Token2049 Singapore 2026); "the door that anybody would interact with decentralized products" (Paris Blockchain Week 2023) |
| **"shill-free" / "no shilling" / "safe space"** | ×5 talks, plus X | "Shield free zone… no product pitches no salesy talks" [shill-free] (Builder Nights explainer 2024); "you need to create a safe space for those developer to discuss criticize and give feedback fully organic" (ETHDenver 2024); also EthereumZurich 2024 and 2025, EthCC 2025 |
| **"distribution is king" / "distribution still wins"** | ×5 (2026) | "PMF is getting earlier but also like distribution is is king right now" (ETHBoulder 2026); "distribution is what matters and meeting these users where they are" (Token2049 2026); "tokenizing an asset doesn't magically give it liquidity. distribution still wins" (X 2026-10-08); "at the end, distribution will decide who wins" (X 2026-10-09); ETHConf 2026 chapter "Why Distribution Is What Matters" |
| **"touch (some) grass"** | ~10 Sunday posts, plus 2 spoken | "It's Sunday. Go for a run and touch some grass, even if it's raining" (X 2026-10-25); "Every Sunday I say: touch grass, do something offline. Today I'll say something different. Call your mom." (X 2026-05-10); "we're touching some Denver boulder grass" (ETHBoulder 2026); "in green touching grass" (to Joe Lubin, 2025) |
| "guardrails" / "permissions" / "blast radius" | ×16 transcripts mention permissions; X 2026 | "permissions + guardrails are the real product" (X 2026-10-06); "the outflow cap is your blast radius" (CIM 2026) |
| "lesson learned" | ×5 talks | "the first main lesson learned on this pyramid is be present" (EthCC 2025) |
| "garbage in, garbage out" | ×2 | ETHBoulder talk and walk-and-talk, Feb 2026 |
| "quick takes before sleep" / "gn" | ×4 recap posts | Token2049 and KBW recaps, Sep–Oct 2026 |
| "come say hi" | ×5 posts, plus spoken | "if you're building around A2A payments, 🦊 agent wallet, x402, privacy and dID come say hi 👋🏻" (X 2026-06-13) |
| "taste" / "knowing what I want" | ×3 posts | "Turns out taste might be the new programming language." (X 2026-09-18); "the taste is more important then the actual "thing"" (X 2026-10-29) |

Spoken tics. Recognise them, don't write them: "kind of like" (about 450 times across 22 transcripts, other speakers included), "right?" (about 120), "think about" (61), "the cool thing is" (23), "super important" (22), "literally" (39).

### 2.5 Emoji and formatting (X originals, last 6 months)
- 🦊 in 35 of 346 originals. It stands in for MetaMask ("New job opening at the 🦊", "🦊 money account").
- Flags for places (🇸🇬 🇯🇵 🇰🇷 🇨🇭). 👀 for teasers. 👇 to point at a list or video. 🙏 for data credits. 😂 😭 for asides.
- 41 of 346 use `> ` lines. "TLDR" / "TLDR:" leads a dash list. Numbered emoji (1⃣ 2⃣) for rankings.
- 12% start in lowercase. Mixed capitals are normal; leave them.
- Credits go at the end: "h/t", "S/O", "🙏", "Data: @coinmetrics @DefiLlama @FarsideUK".

### 2.6 Words and moves he avoids, plus the house rules
Measured in the data: "lfg", "wagmi", "ser", "fren" spam, essentially 0. "bullish" only 3 times. No "huge alpha" style hype (his "alpha" is ironic: "most alpha of the week: matcha in the park").

**House rules from [[00-Core/Preferences]] and the brief. These override past posts:**
- **No hashtags.** (5 of 346 originals still had one. Don't copy those.)
- X format is a hook line plus `> ` lines. List or checklist posts have exactly **10 short `> ` points**.
- **Never "seamless".** He has slipped: "seamless for users, workable for institutions" (X 2026-09-29), "seamless offboarding" (GM Podcast 2025). Use "without thinking about it", "one step", "invisible" instead.
- **No "not financial advice"** (one slip: ETHConf recap, 2026-06-11).
- **No yield, APY or PnL advice or claims.** Past posts that break this today: "~4% apy, automatically" (2026-06-30), "when you get 7% yield 🦊" (2026-09-22). Don't reuse them.
- **No "I work at MetaMask" line in scripts** (and no variants like "the company I work for", "I've been at MetaMask for four years") unless Francesco or Legal asks for it.
- Verify every @handle live before tagging. Never tag @swissintech on X.
- Prefer commas to em-dashes. He rarely uses them in replies (see the Voice-Guide).
- MetaMask content still goes through [[metamask-content-compliance]] and the gut test.

---

## 3. Story bank

Ordered by how often each story appears. "Use for" says which content each fits.

| # | Story | ×N | Sources | Use for |
|---|---|---|---|---|
| 1 | **Builder Nights origin.** He was "tired for people to shielding me your… docs" [tired of people shilling me their docs], so he started agnostic, vertical meetups: first ERC-4337, then L2s, then agents. Three pillars (shill-free, every ecosystem player welcome, tech-focused) and a manifesto. 25 events in two years, 9M+ organic impressions in Asia, then 2026 editions in NYC, Tokyo ("Hundreds of advance traders, founders and ecosystem leaders"), Seoul and Singapore, plus community-run local editions in India, Brazil, Nigeria and France. | ×6 talks + ~10 X | ETHDenver 2024; EthereumZurich 2024; Builder Nights explainer 2024; EthereumZurich 2025; EthCC 2025 (+ ETHPrague 2025 abstract); June 2026 community call; X 2026-05-11, 06-08, 09-24, 10-02 | Origin story, "how to build community", DevRel long-form |
| 2 | **Agent Wallet: "the one closest to me."** Putting an agent on a self-custody wallet "meant choosing between giving it the freedom to actually act or keeping the funds safe… we killed that trade-off." Announced by Joe Lubin at ETHConf NYC (2026-06-08), opened to everyone 2026-08-06, on Grok/@bot 2026-10-14. | ×7 | X 2026-06-08 (×2), 06-18, 08-06, 10-14; Crypto India Magazine 2026-08; Token2049 panel 2026; ETHConf fireside; agent-wallet video series | Personal launch posts, "why this matters" videos |
| 3 | **How he got into crypto.** Mechanical engineering at ETH Zurich → best friend studying smart-contract security → a mining farm in Switzerland → AngelHack hackathons → about 2.5 years in enterprise blockchain at Digital Asset → a friend pulled him into Consensys DevRel in 2021, to "work on a browser extension that let people talk to ethereum." That extension now has "more than 100 million downloads, approximately 190 countries." | ×5 | GM Podcast 2025; Crypto OGs 2023; Growth Hacking 2023; X 2026-06-18 ("2016: started using decentralized infra / 2021: joined @MetaMask / 2026: shipped…"); X 2026-09-09 | Intro videos, About page, "10 years in" posts |
| 4 | **Africa: the gap is access, not talent.** Co-founded Oui Capital in Dec 2018 with Olu Oyinsan (they met at business school in the US). Lagos and ETHNigeria mentoring: "the gap isn't talent. it's access. mentorship, capital, a room where someone senior actually listens instead of nodding politely." Real stablecoin demand "isn't paris or new york. it's lagos, buenos aires, SP, manila." Earlier (2019): blockchain for transparency, e.g. land records in Lagos. | ×5 | Malta AIBC 2019 (×2 videos); Growth Hacking 2023; ETHDenver 2024 (Sub-Saharan P2P payments meetup); X 2026-06-01, 06-04; third-party: Oui Capital / Techpoint articles | Frontier-markets lane, differentiator posts |
| 5 | **Snaps origin: "we cannot keep up with the innovation."** It started as a small add-on demo by Dan [Finlay] and Erik (shown at Devcon 2019). MetaMask had "2 or 3,000 open repo issues that we could not solve," so they opened the wallet to outside builders. **[UNCERTAIN]**: the first add-on was Cosmos support in the 2025 telling and a Solana plugin in the 2024 one. | ×4 | EthereumZurich 2024; EthereumZurich 2025; GNcrypto 2024; Crypto OGs 2023 | Permissionless-innovation explainer |
| 6 | **The Buffi-corn costume at ETHDenver.** He opens talks with a photo of himself in the ETHDenver Buffi-corn costume as a self-deprecating icebreaker. | ×4 | EthereumZurich 2024; ProtoLayers 2024; EthereumZurich 2025; EthCC 2025 | Talk openers, humor |
| 7 | **The automation obsessive.** "I've been building around 600 different workflow types" in n8n; "running like seven sub agents 24/7"; "You can even DM my agents now and he's like reporting back through like [OpenClaw]"; "spent 10+ years teaching devs how to write code. All totally obsolete… now i teach them what to ask the agent." | ×4 | EthCC 2025; ETHBoulder talk 2026; ETHBoulder walk-and-talk 2026; X 2026-10-29 | "22 AI agents, one computer" long-form ([[2026-10-30-longform-22-ai-agents-plan]]) |
| 8 | **AngelHack scale.** "we were organizing four [hackathons] per weekend per continent… we were running this with 25 people in the team so we run almost like thousand [hackathons] in a year", built on an ambassador network. **[UNCERTAIN]**: start year is "2010" in one telling and "around 2014" in another. | ×3 | EthereumZurich 2025; Growth Hacking 2023; website bio | Credibility on community at scale |
| 9 | **The bot that got drained.** "one of my first time I actually tried to automatize my trading experience… there was no security [guardrails] and… I interacted with actually a malicious smart contract and basically like the trade [was] gone." | ×2 | Build Automations livestream 2026-06; "Would You Trust an AI With Your Money?" 2026-08 ("I've been testing different CLIs out there and they're kind of like going rogue") | Security hooks, Mistake/Story hook types |
| 10 | **Hackathon → stage.** Instead of letting winners disappear, invite them to present at the MetaMask community call (about 10–25k people) and on stage at Builder Nights. "yesterday we had one hackathon winner from Devcon that actually presented his revoke delegation toolkit dapp in front of everyone." | ×2 | EthereumZurich 2025; EthCC 2025 Q&A | DevRel advice |
| 11 | **4337 Mafia.** "we co-started back in the days 4337 Mafia with some other friends." Builder Nights also started with 4337. | ×2 | Linea AA panel 2024; Builder Nights talks | AA / smart-accounts content |
| 12 | **A hackathon run entirely by agents.** "we did a full hackathon that was all built by agents… scored by agents… and even like judging prizes were discovered and distributed by agents" (about six months before EthCC 2025). | ×1 | EthCC 2025 | AI-DevRel posts **[UNCERTAIN: details not public elsewhere]** |
| 13 | **Austin Griffith's agent tried to pull the private key out of MetaMask.** The interviewer told it; he used it to explain why permissions and delegation matter. | ×1 | ETHBoulder walk-and-talk 2026-02 | Agent security explainer |
| 14 | **Swiss franc purchasing power.** "Switzerland is the gold standard of fiat. And it still couldn't hold the line." | ×1 | X 2026-07-13 (113 likes, 23 bookmarks) | Swiss lens |
| 15 | **The 62-sticker poll in Tokyo.** "we asked traders in Japan one question: how do you use AI to trade? 62 stickers later, the #1 answer wasn't execution. It was information." | ×1 | X 2026-09-25 | Receipts-style post |
| 16 | **MetaMask Card.** He has used it "four months… on the Apple Pay side" (2025), and ran the Card Experience in Buenos Aires with 50 creators (2026). | ×2 | GM Podcast 2025; X 2026-05-25 | Product-in-life stories (compliance check) |
| 17 | **Call your mom.** "They don't compound on a chart, but they compound…" | ×1 | X 2026-05-10 | Sunday post variant |

---

## 4. Opinions and frameworks

### 4.1 Frameworks he built and keeps presenting
1. **The Francesco hierarchy of builder needs** (×4: EthereumZurich 2024, EthereumZurich 2025, EthCC 2025, ETHPrague 2025 abstract). Maslow for developers, which he picked up during his MBA. From the bottom: *be present* (flagship hackathons and ecosystem events) and *access to resources* (docs, getting-started guides, CLIs, basic education); then *a safe space* (ecosystem builder meetups, no shilling); then local, workflow-specific activation. "I would never recommend someone to do IRL hackathon… without actually having… your online developer funnel actually on place." **[UNCERTAIN]**: he says levels 4 and 5 are "the most important part" but never spells them out on camera. Ask him.
2. **The builder (developer) funnel** (×3). Top: *value-driven onboarding*, meaning no-shill IRL events and landscape content ("start to speak about how is the landscape of ZKVM… what are the types what are the trade-offs"). Bottom: *product-specific conversion*. "90% of your activation you probably are doing right now are all about the product specific conversion and this is why a lot of kind of like developers are like hey why you show me the product I don't even know you"
3. **Human-led → AI-assisted → agent-native** (EthCC 2025, ETHPrague 2025). Six DevRel workstreams, each moving along that scale. "we want tutorial, we want that support, we want vibes and feedback… Agents want totally different. They want to actually have structured uh docs with structured kind of like API schema… They will never go through dashboard with login and password." Also: "dashboard will not anymore be consumed by humans and the next… billion users at least like 50 to 80% will be actually agents" (ETHBoulder 2026).
4. **Builder Nights' three pillars** (×3): a shill-free zone; all ecosystem players welcome, competitors on the same panel; tech and vertical focus. "don't over engineer, leverage the local community partners."
5. **The DevRel team split** (EthereumZurich 2025): an *evangelist* side and an *advocate* side, with clear boundaries agreed with the other teams in an 800-person company.
6. **Bounties as an engineering forcing function** (EthereumZurich 2025): plan a hackathon every two months, so the engineering team has to have the feature ready for the bounty.
7. **Agentic economy phases** (ETHBoulder 2026): discovery → trust → comms → pay. "now we are mostly in the discovery and trust phase", which is why agent reputation (ERC-8004) and standard payments (x402) matter. "we are obviously in the 2.5%" of adoption (innovators).
8. **The agent safety model** (×3: CIM 2026, X 2026-08-11, agent-wallet videos): "the goal isn't a perfect agent. It's a compromised agent that can't hurt you." Policy is enforced server-side, outside the context window, with allowlists, an outflow cap "is your blast radius", and scanning no matter what the agent believes. "people size their limits around what they want to trade instead of what they're willing to lose." "move the decision rather than repeat it… Attention is a finite resource, and clicking is free."

### 4.2 Opinions (strongest first)
- **Community beats product.** "a product Centric road map in your organization will never succeed as having like a Dev Centric and a community Centric road map" (EthereumZurich 2024). "air drops will never give you this opportunity" [of a resilient community] (EthereumZurich 2025).
- **The wallet is going from interface to infrastructure.** "In 2021, the question was 'how do I connect a wallet and get an RPC endpoint?'… Today the question is 'how do I let software act on my behalf without losing control of it?'" (CIM 2026). Expect "interfaceless transaction… run in a very still human to agent-friendly way… with strong security guarantees" (Token2049 2026).
- **Self-custody and automation are not opposites** (×3). "That it's binary, that you either hold your keys or you hand them to an AI. That's not how it works." (CIM). "you hold the keys & nobody else always" (X).
- **Distribution wins.** See § 2.4. Also "go also outside our own like web three kind of like bubble and really reaching out the the big users out there" (Token2049 2026).
- **Offboarding matters as much as onboarding.** "we are caring so much about onboarding, but we also need to think about the offboarding, all the fragmentation around like so many crypto cards" (Token2049 2026). "EVM not EVM… need to collapse together" (same).
- **Hype check on agents.** Look at what is actually used: "70% of those x402 payments are… agents farming themselves" (2026-02). "trading bots has been around for long… since the 80s and nothing changed much apart giving context" (ETHBoulder 2026). "Still early" (X, Agent Wallet open ceremony).
- **Learn the fundamentals.** "all the vibe coder out there please learn the fundamentals… you still need to plan this prompt" (2026-02). This sits next to "taste might be the new programming language" (X 2026-09-18).
- **Be in the trenches.** "trying to be hands on on the trenches being [at] hackaton being with developers because really like you feel that you can… understand prioritization… I don't think like prioritization is really understood by PM that are not actually working with the community" (EthereumZurich 2025).
- **Security is mostly human.** The biggest losses come from sharing keys with fake support, so the answer is education and separate wallets for separate uses (Crypto OGs 2023). The same idea in 2026: "Separate small hot wallet for the trip / Main wallet stays home" (X Devcon checklist).
- **Ethereum is the foundation.** "Ethereum is the foundation of the global economy! People leaving or joining EF doesn't change things, the ecosystem is what matters the most." (X 2026-05-18). "You're 100% not bullish enough on Ethereum." (X 2026-10-08).
- **Hackathon advice** (×2): "Don't Focus only like on sponsors and… targeting bounties… just do multiple hackathons… in 48 hours you grow like six months of like staying alone in your house building stuff" (Devfolio 2023). "it's not like a bear market for Builders we are literally in a bull market for Builders" (Devfolio 2023, video titled "Never a BEAR MARKET for Builders").
- **Conferences: judge them by what ships.** "now comes the real test: what actually ships after the conference?" (X 2026-10-09).

---

## 5. Differentiators
1. **An engineer who has also run community at scale.** He has an ETH Zürich engineering degree, enterprise-blockchain developer experience, AngelHack-scale hackathon operations, and has shipped wallet products (Snaps, Card, Delegation Toolkit, Agent Wallet). Most DevRel voices have one or two of these.
2. **Both investor and operator, with a frontier-markets lens.** Founding Partner of a pan-African VC since 2018 while working inside the biggest self-custody wallet. "the growth lives somewhere none of them do."
3. **A trusted, no-shill brand.** Builder Nights' "no promotion, no sales, no pitches" rule gives him unusual standing with competitors and builders. It is also why his conference recaps read as honest.
4. **He names his frameworks.** Hierarchy of builder needs, builder funnel, the agent-native grid. Few people in crypto DevRel publish named frameworks.
5. **He runs his own agents.** 600 n8n workflows, a fleet of sub-agents, and side projects he built himself (neobankbeat, solbeat, the 22-agent setup). He shows his own receipts.
6. **He is physically there, in several languages.** "literally like 40 flights" to global hackathons in two post-pandemic years (Growth Hacking 2023), "four or five consecutive years" at ETHDenver/ETHBoulder, every Asia conference week in 2026. Six languages. On camera so far: English, French (Token2049 2023 interview), and Italian and Spanish Daml sessions from 2021 listed on his site (not transcribed here).
7. **Swiss and Italian identity.** Zurich and Crypto Valley credibility, a Swiss angle on money ("even the best-run fiat leaks"), and preferred partnerships with Swiss companies ([[00-Core/Preferences]]).

## 6. Ideal audience / client
From his own calls to action and what performs (§ 1). Confirm with him (§ 8).
- **Primary: builders and developers shipping onchain and agentic products.** His posts invite them directly: "if you're building around A2A payments, 🦊 agent wallet, x402, privacy and dID come say hi", "What are you building?" (101 likes, 80 replies).
- **Secondary: active and advanced traders using AI.** His group-chat post lists "traders: feedback + first to hear when @MetaMask betas go public… if you are a volume trader" (X 2026-10-30). Agent Wallet's first users were "57+ traders and builders" (X 2026-06-17).
- **Tertiary: DevRel, ecosystem and community leads** who want his frameworks, plus founders in emerging markets (the Oui Capital network).
- **Paid or advisory (outside MetaMask):** Swiss companies, DevRel and community advisory, creator sponsorships with disclosure and Consensys/Legal approval ([[2026-10-28-creator-sponsorship-tracker]]).
- **Not his audience:** pure memecoin gamblers, or anyone looking for yield or PnL tips (also blocked by the house rules).

## 7. Positioning
- **Vault baseline (keep):** "Engineer first, ecosystem builder second, investor a distant third. Topic lane: agentic payments / agent wallets / stablecoin infrastructure, with a frontier-markets lens" ([[francesco-socials]]). Grok's October niche suggestion was "the agent-wallet guy" ([[2026-10-20-x-analysis]]).
- **One-line positioning (draft for his OK):** *"I build the rooms, and now the rails, where builders and their agents learn to move money safely."* Short version for the bio: *"Engineer. Builder Nights. Agent wallets. Frontier markets."*
- **Pillars mapped to the evidence:**
  1. *Agents that move money safely* (Agent Wallet, guardrails, x402, ERC-8004)
  2. *Shill-free builder community* (Builder Nights, frameworks, hackathon mentoring)
  3. *Where adoption really happens* (Lagos, Buenos Aires, Manila, Seoul, Tokyo; stablecoins as a dollar rail)
  4. *Stay safe onchain* (hack coverage with practical checklists; zachxbt first per [[00-Core/Preferences]])
  5. *Touch grass* (Sunday, sport, matcha, city life: the human ping)
- **Proof points to reuse:** 100M+ MetaMask downloads (his post); 25+ Builder Nights and 9M organic impressions; 500+ hackers mentored at ETHGlobal NY; Oui Capital since 2018. **[CHECK]** Get Consensys approval before using any MetaMask number in paid or ad content.

---

## 8. Gaps: interview questions for Francesco
Things I couldn't find in any public source, or where sources disagree:
1. Where in Italy did you grow up, and what brought you to Switzerland and ETH Zürich? Is there a moment that turned you from mechanical engineering to software?
2. IBM Brazil: what did you do there, and what did São Paulo (or wherever it was) teach you that you still use?
3. washmypants.com and MyInsurance: what were they, how did they end, and what's the one lesson you'd tell a founder?
4. The Swiss mining farm (the bio says renewable-powered, acquired by Petawatt in 2018): how did it start, how big was it, and is there a story worth telling on camera?
5. Who were the ETH friend who got you into smart-contract security and the friend who brought you into Consensys? Can we name them?
6. AngelHack: what year did you start (2010 or 2014?), and what's your best or worst hackathon memory from the "four per weekend per continent" days?
7. Snaps origin: was the first add-on Cosmos or Solana support? What didn't work about Snaps, honestly?
8. The hierarchy of builder needs: what are levels 4 and 5, and where is the "full report paper" you mention? Can we publish it?
9. Oui Capital: your best and hardest investments, how you and Olu split the work, and your thesis on African fintech today in your own words.
10. What's the biggest mistake you've made in DevRel or at Consensys, and what changed after it?
11. What do you believe about crypto or AI that most of your peers disagree with?
12. The agent-run hackathon (EthCC 2025): which event was it, and what happened? Can we show it?
13. Sport (kitesurfing at Silvaplana, ski touring, tennis, bouldering, chess): is there a personal story behind "sport must be social"? Can it be public?
14. In your own words, who do you most want to reach in the next 12 months, and what do you want them to do (follow, build with Agent Wallet, hire you, invest)?
15. Where do you want to be in five years: founder again, full-time investor, creator, or still building inside MetaMask?

---

## 9. Sources
All raw files are in `Agents/grok-bot/data/founder-brain/` (index: `sources.csv`). Captions came from YouTube auto-subs via yt-dlp on 2026-10-31. One video (ETHConf fireside) was blocked by YouTube rate limits (HTTP 429), so I used its chapter list instead.

**Counts by type (used in this doc):** podcasts and podcast-style interviews 9 · conference talks and panels 10 · livestreams and community calls 3 · his own YouTube videos 3 groups (11 videos) · written interviews 2 · X 1 corpus (346 originals) · third-party bios and articles 3. Total 31 source entries. 36 transcripts are saved.

### Podcasts / interviews
1. The Block, *The White Papers*: "The Next Generation of Crypto Wallets" (Token2049 Singapore, pub. 2026-10-26). https://www.theblock.co/podcasts/the-white-papers/2026-10-26-the-next-generation-of-crypto-wallets-changenow-metamask-trezor-431799 · video/captions https://www.youtube.com/watch?v=jBiQIQJjmOo
2. Crypto Talks & Blockchain Walks ep. 001 (ETHBoulder, 2026-02-22). https://www.youtube.com/watch?v=PHC6FwyChnA
3. The SomETHing Podcast: "SomETHing About 2025" (co-host with Eric, Joe Lubin, Declan Fox; 2025-12-17). https://www.youtube.com/watch?v=hGvd4vYN29E
4. GM Podcast (Genzio): MetaMask Card at ETHDenver 2025 (2025-04-16). https://www.youtube.com/watch?v=TW2TDDoWxmQ
5. Crypto OGs ep. 58 (ETHBarcelona, 2023-08-02). https://www.youtube.com/watch?v=DBd8r7OVJo4
6. Journal du Coin at Token2049 (2023-11-18). https://www.youtube.com/watch?v=lj7T9YMMBho
7. Cryptonews Spotlight at Token2049 Dubai (2024-04-29). https://www.youtube.com/watch?v=l5rusO0P59Q
8. CertiK at Paris Blockchain Week (2023-03-24). https://www.youtube.com/watch?v=7JAvmlTbn5k
9. Malta AIBC Summit, Oui Capital interviews (May 2019). https://www.youtube.com/watch?v=d_8gkcv13CU · https://www.youtube.com/watch?v=yUvTPmqr6O8
   - Show notes only, not transcribed: Sygnum *The Crypto Explorer* ep. 16 "THE MERGE" (2022-09-07). https://podcasts.apple.com/us/podcast/episode-16-the-merge-with-francesco-andreoli-matt/id1590929439?i=1000578949780

### Conference talks / panels
10. EthCC 2025: "AI-Enhanced DevRel" (2025-07-01). https://www.youtube.com/watch?v=C0IB5QRtFLw · abstract (ETHPrague 2025) https://cfp.ducttape.events/ethpragueconf2025/talk/XENAE7/
11. EthereumZurich 2025: "From Builders to Movements" (2025-01-31). https://www.youtube.com/watch?v=mJthrb79Tsg
12. EthereumZurich 2024: "Building a Shill-Free Developer Community" (2024-04-18). https://www.youtube.com/watch?v=PxOTe5MQkyE · https://cfp.ducttape.events/ethereumzurich/talk/DGWVP8/
13. ETHDenver 2024: "Community Building Through Human-First DevRel" with Crystal Street (2024-03-02). https://www.youtube.com/watch?v=LwhOrvHcOAo
14. ETHBoulder 2026: "Agent Reputation, Delegation & the Return of DAOs" with James Young (2026-02-16). https://www.youtube.com/watch?v=3lGkTCYKuV0
15. ETHConf 2026: fireside with Pedro Gomes (2026-06-08). Chapter list only. https://confpad.io/conferences/ethconf-2026/fireside-chat-6 · https://www.youtube.com/watch?v=0vbhN0TivLw
16. EDCON 2025: "From Wallets to Worlds" (2025-10-03). https://www.youtube.com/watch?v=m8osEsX9-9o
17. ProtoLayers 2024: "Account Abstraction and the Future of Wallet Experiences" (2024-12-02). https://www.youtube.com/watch?v=cheqgzdpEUw
18. Linea panel: "Account Abstraction: less hype, more building?" (2024-07-25). https://www.youtube.com/watch?v=vcoBKBV-bX0
19. Startup Weekend: "Growth Hacking" (2023-02-02) and Devfolio "Never a Bear Market for Builders" (2023-02-28). https://www.youtube.com/watch?v=z_tlxC5lbaE · https://www.youtube.com/watch?v=2t3k2lfDSC8

### Livestreams / community calls (his channel)
20. "Build Automations with Agent Wallet" (2026-06-26). https://www.youtube.com/watch?v=WTlFa6ZQzxY
21. MetaMask Developer Community Call, June 2026 (2026-07-03). https://www.youtube.com/watch?v=9xzPY0eve_8
22. "How to Build a Wallet AI Agent" (2025-02-13). https://www.youtube.com/watch?v=eDSfam7JcOM

### His own YouTube (@swissintech)
23. Agent Wallet series with Sam (likely @cloudonshore, per his X post of 2026-06-10) **[UNCERTAIN mapping]**, Jul–Aug 2026: https://www.youtube.com/watch?v=Y7Cw9WobB60 · https://www.youtube.com/watch?v=J2wf5RssS-k · https://www.youtube.com/watch?v=NOPZX3WwriU · https://www.youtube.com/watch?v=logj396jNZI · https://www.youtube.com/watch?v=s7web74lknA · https://www.youtube.com/watch?v=0ZCVZvEHdHY · https://www.youtube.com/watch?v=ENdyCBDha5g · https://www.youtube.com/watch?v=u1Taw2fUjIA · https://www.youtube.com/watch?v=i5VuWAwMmeo
24. "Builders Nights: What It Is & Why You Should Join!" (2024-10-11). https://www.youtube.com/watch?v=9x9JOJ49IKs
25. Interviews he hosts: Daniel Finlay (2025-03-13) https://www.youtube.com/watch?v=wshXA6N5kT0 · Joseph Lubin (2025-09-25) https://www.youtube.com/watch?v=5yGVY_qRp24. Used for host style only. "Crypto is a Giant Ponzi… Except for One Thing" (2026-09-04, narrated explainer; **[UNCERTAIN]** whether he wrote or voiced it) https://www.youtube.com/watch?v=Ff7Z_uhFFIY

### Written interviews
26. Crypto India Magazine: "Can You Trust AI With Your Crypto?" (2026-08-08). https://cryptoindiamagazine.com/metamask-agent-wallet-francesco-andreoli/ **[NOTE]** These are written answers, likely polished with comms, so they read cleaner than his speech.
27. GNcrypto: "We Want to Empower a Builder in Every One of Us" (2024-01-11). https://www.gncrypto.news/news/consensys-and-metamask-interview/

### X
28. @francescoswiss originals (user id 4260074967), 2026-04-30 to 2026-10-31, replies and reposts excluded: 346 posts (84 quote posts), pulled with the `x` connector in 19 timeline reads (about 20 X reads in total). Raw: `data/founder-brain/x/2026-10-31-x-originals-6-months.{md,json}`. Post URLs are cited inline above.

### Third-party bios and articles
29. francesco-andreoli.com (bio and talk list). https://www.francesco-andreoli.com/
30. Oui Capital, "An insight into how venture capital firm, Oui Capital invests". https://www.ouicapital.vc/news/an-insight-into-how-venture-capital-firm-oui-capital-invests-2 · Techpoint Africa, Olu Oyinsan profile. https://techpoint.africa/insight/you-need-delusion-to-succeed-as-a-founder/
31. ETHPrague 2024 speaker bio. https://cfp.ducttape.events/ethprague2024/speaker/AFCTFE/

### Vault material reused
[[Agents/social-media-intern/Voice-Guide]], [[socials-post-patterns]], [[x-posting-guidelines]], [[francesco-socials]], [[personal-branding]], [[Agents/claude-desktop/projects/francesco-socials/memory]], [[00-Core/Preferences]].

**Not found** (searched, no public recording or transcript): a long-form solo podcast about his life story, any Devcon main-stage talk recording with him as speaker (only Devcon VI workshop streams and panels on his site), and any Oui Capital interview after 2019.
