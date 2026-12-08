---
type: agent-output
agent: social-media-intern
keywords: [quantum, post-quantum, course-research, quantum-from-scratch, physic-teacher]
status: research
created: 2026-12-07
---
# Quantum learning resources: what X says (input for "Quantum from Scratch")

Requested by Physic Teacher for Francesco's "Quantum from Scratch" course. Research only; nothing was posted.
Data was pulled on 2026-12-07 between about 20:25 and 20:45 Bogotá time (UTC-5), using the free `x` MCP tools (about 45 calls) and 1 WebSearch. Metrics are as returned at pull time.
Notation: L = likes, RT = reposts, R = replies, Q = quotes, BM = bookmarks, imp = impressions. "Eng" = L+RT+R+Q+BM, the same definition as /workspace/x-analysis/report.md. All dates are post dates.

## 0. Inspiration post
- https://x.com/panditdhamdhere/status/2129828887253352639 (@panditdhamdhere, 7.7k followers, posted 2026-12-07 01:42 Bogotá time)
  - Full text: "2027 - Quantum developers... learn this / Python + Qiskit + Rust + C++ + CUDA-Q + LLVM/MLIR. / No need to thank me I will share more."
  - It is a short post, so there is no note_tweet.
  - Metrics: L 205, RT 19, R 10, Q 0, BM 142, imp 5,090.
  - BM/L = 0.69. That is a "save for later" signal.
- Quotes: 0 (get_posts_quoted_posts returned nothing).
- Replies (conversation_id, 12 total):
  - Missing math/physics: "You forgot Math and Quantum Physics 😜" (https://x.com/Pranavvtweet/status/2129914177766690988).
  - Confusion: "now what is this ?, please share more details" (https://x.com/FoodPanda156278/status/2129894776279277812). "Man wth is this new sauceryyy🤨😱" (https://x.com/sharathkrml/status/2129833411900793050).
  - Asking @grok for a "corrected roadmap": https://x.com/ThatGuy_OnChain/status/2130075651038187645. Grok's answer starts with "Foundations: Linear algebra, complex nums, Python/NumPy (1-2 mo)" (https://x.com/grok/status/2130075813319962972).
  - Relevance pushback: "Telling someone building on EVM to learn a bunch of this isn't sensible." (https://x.com/Chijulybuild/status/2130014887183061456). "Where is go lang" (https://x.com/untrained_llm/status/2129858042024046814).
  - Cost: "Qiskit is really expensive" (https://x.com/Th3Ticker/status/2129997656059674864). The Qiskit SDK itself is free, so this probably means paid hardware time. That reading is my interpretation.

## 1. Most recommended / bookmarked resources (ranked by evidence)
Ranking key: eng and bookmarks on the best post found, plus how often the resource appears in "resource list" posts and replies.

1. **3Blue1Brown quantum videos (Grover) + "Essence of Linear Algebra"**: the strongest single evidence.
   - Launch post (100s video excerpt, 84.6k views): https://x.com/3blue1brown/status/1917559817687949592. L 4,510 / RT 440 / BM 1,473 / imp 237,001.
   - Follow-up clarifying Grover confusion: https://x.com/3blue1brown/status/1918998087210528795. L 2,234 / RT 104 / BM 426 / imp 205,754.
   - Colliding-blocks → quantum setup: https://x.com/3blue1brown/status/1900211921850110004. L 2,957 / RT 250 / BM 550 / imp 146,132.
   - Linear algebra as the prerequisite: https://x.com/kapilansh_twt/status/2031996707194450177. L 111 / BM 101 / imp 7,275.
2. **MIT Learn article "you don't need a physics degree"** (MIT Open Learning): https://x.com/mitopenlearning/status/2127441285141127511 (2026-11-30). L 1,769 / RT 316 / R 25 / Q 26 / BM 1,943 / imp 97,829. Bookmarks are higher than likes.
3. **IBM Quantum Learning / Qiskit**: the most frequently listed resource. It is in almost every list post and every @grok answer, but no single post about it is huge.
   - Param_eth's list (below), Francesco's own list (below), and @grok (https://x.com/grok/status/2031300140997267620).
   - Official @qiskit course launches are small: "Tools for Quantum Advantage" https://x.com/qiskit/status/2100571515678851458 (L 37 / RT 9 / BM 22 / imp 4,780). "Integrating Quantum and HPC" course https://x.com/qiskit/status/2020920265325044218 (L 17 / BM 7 / imp 1,169).
4. **Quantum Country** (Matuschak & Nielsen, spaced repetition):
   - Leads the most-bookmarked recent list post: https://x.com/Param_eth/status/2129590402756067367 (2026-12-06). L 159 / RT 20 / R 9 / BM 248 / imp 7,144. The list also has IBM Quantum Learning, Qiskit Docs, PennyLane Codebook, Google Cirq, Quantum Algorithm Zoo, NIST PQC, Open Quantum Safe, Cloudflare PQ blog and Bitcoin Optech.
   - Other recommendations: https://x.com/jamesgiammona/status/1866290120481288495 (L 14 / BM 11 / imp 1,822) and https://x.com/alinush/status/1909654654146719794 (L 4 / BM 2).
   - Inspired a tool: https://x.com/AsmiNatasha/status/1777829279474004368 (L 13 / BM 11 / imp 2,194).
5. **Nielsen & Chuang ("Mike & Ike")**: always named as "the bible", but posts are small.
   - Reading list post: https://x.com/CankayKoryak/status/1972974839347441739 (L 47 / RT 8 / BM 36 / imp 2,015).
   - Other mentions: https://x.com/portport255/status/1875558227842371719 (L 5), https://x.com/QuantumShiraz/status/2095325106239156405 (L 2).
   - Reddit agrees it is the rigorous second-stage book, not a first book: https://www.reddit.com/r/quantum/comments/1x6syt6/what_books_do_you_recommend_reading_to_build_a/
6. **Scott Aaronson, *Quantum Computing Since Democritus*** (pop-science/textbook hybrid):
   - https://x.com/williawa/status/1975479232244383907 (L 14 / BM 8 / imp 1,047)
   - https://x.com/niplav_site/status/1917317755679785459 (L 22 / BM 5 / imp 4,251)
   - https://x.com/eshear/status/1818683565959528724 (L 5 / BM 3)
7. **PennyLane Codebook / QHack**:
   - Codebook post: https://x.com/PennyLaneAI/status/2120516904892960790 (L 23 / RT 5 / BM 4 / imp 945)
   - QHack master classes: https://x.com/PennyLaneAI/status/2105640942040441295 (L 20 / BM 4)
   - Also listed in Param_eth's list.
8. **IIT Madras × IBM NPTEL course (12 weeks)**: https://x.com/ProcessISInc/status/2012901063334969416 (L 34 / BM 38 / imp 8,348). BM is higher than L.
9. **Google Quantum AI / Cirq**: Google's research posts are big, for example Willow Early Access https://x.com/GoogleQuantumAI/status/2037622032997789766 (L 791 / RT 153 / BM 190 / imp 43,260). But these are research news, not learning material. Cirq shows up only inside lists (Param_eth).
10. **Chris Bernhardt, *Quantum Computing for Everyone*; Rieffel & Polak; *Dancing with Qubits***: only in small list posts, for example https://x.com/Al7lhh223/status/1929986083057467850 (L 2 / BM 1) and https://x.com/kernelkook/status/1831864494571844043 (L 2 / BM 1). Also in the Reddit thread above.
11. **Francesco's own list** (reply, 2026-10-19), with Quantum Country, IBM Quantum Learning and Microsoft Quantum (Q#): https://x.com/francescoswiss/status/2112090055325933683 (L 2 / BM 1 / imp 128). It was a reply to a follower asking "if you've some good resources for learning about quantum do share those" (https://x.com/baeincrypto/status/2112087233163608565). That shows demand from his own audience.

**No X evidence found** (gap):
- Brilliant (@brilliantorg had no quantum hits since 2025)
- Quirk (it appears only on the web: a learner blog at https://arnavkakani.com/posts/learning-quantum-on-my-own/ calls it the best tool for seeing amplitudes)
- Microsoft Q# / Quantum Katas / Azure Quantum learning posts (@MSFTQuantum had nothing relevant)
- MIT edX quantum courses specifically
- IBM Quantum Composer: small posts only, e.g. https://x.com/ancestral_alien/status/1881841021992202617 (L 25 / BM 10)

## 2. What learners say is missing or too hard
- **Math prerequisites are the #1 wall.**
  - @grok in Param_eth's thread: "pure zero math knowledge makes real progress hard. Quantum computing rests on linear algebra, complex numbers, and probability" (https://x.com/grok/status/2129603580097073458). It also says "None of those (Quantum Country, Qiskit, PennyLane, Cirq) work with pure zero math" (https://x.com/grok/status/2129604369603568058).
  - The question that triggered those answers: "can someone with zero knowledge of maths learn this or a pure newbie... be honest" (https://x.com/Lithos_eth/status/2129603456851951869).
  - Others: "You forgot Math and Quantum Physics" (Pandit reply, above). "Day1 of learning Quantum Computing. Started revising my knowledge on linear algebra" (https://x.com/JoshCryptoLead/status/2124944375868530903).
  - Quantum Country's own front page: "You'll need familiarity and comfort with the basics of linear algebra and complex numbers" (https://quantum.country/).
- **Feeling behind, even in a class**: "it feels like everyone has way more base knowledge than me... Where did everyone learn this?" (https://x.com/ashishjayamohan/status/1910192928049533018).
- **Even the best explainer leaves the same confusion**: 3Blue1Brown, "I saw many comments expressing a very similar point of confusion regarding Grover's algorithm", so he made a follow-up on linearity (https://x.com/3blue1brown/status/1918998087210528795, L 2,234). Lesson: plan an "FAQ / common misconception" episode after each core concept.
- **Hype vs. what it actually is**:
  - Confused replies to Pandit asking "what is this?" (above).
  - The skeptic view: "The Google chips are just analog devices that sample random circuit noise... big waste of money" (https://x.com/Its_BS/status/1919357943469781485).
  - Misconceptions about qubits: https://x.com/calm_dust/status/1892279716813451498.
  - MIT's top post works because it attacks the "physicists only" fear directly (above).
- **"Is this relevant to me?"**: EVM devs pushing back (Chijulybuild, above). Requests for languages that aren't listed (Go).
- **Outdated material**: IBM retired the Qiskit Textbook. It now redirects to IBM Quantum Learning, and the archived pages "may use outdated Qiskit code" (learner blog: https://arnavkakani.com/posts/learning-quantum-on-my-own/). Many X lists still link the old textbook, e.g. https://x.com/SubhashTyler/status/2037267727023563177.
- **No hands-on / tooling limits**:
  - Reddit: "if you try to do any course online or watch YouTube you will not understand" (https://www.reddit.com/r/QuantumComputing/comments/1uxysau/how_do_i_get_started_in_quantum_computing_im_in/).
  - Composer caps: "IBM Quantum Composer does not currently support circuits larger than 15 qubits" (https://x.com/QuantumShiraz/status/1911461522305343927).
  - Cost: "Qiskit is really expensive" (above).
- **Asking for a sequenced roadmap**: "Give full details and corrected roadmap to follow" (Pandit thread, above). A "free resources" list alone doesn't solve "where do I start".

## 3. Quantum + crypto engagement
### (a) Francesco's archive (/workspace/x-analysis/all_posts.json, which ends 2026-10-20). Baseline: 2026 YTD median eng per original = 64.
| post | date | eng | x median | imp | BM |
|---|---|---|---|---|---|
| EF 2026 strategy 🧵 (PQ security is point 2) https://x.com/francescoswiss/status/2023047322230456807 | 2026-02-15 | 273 | 4.3× | 10,409 | 46 |
| EthCC day 2 recap ("we are not quantum attack safe") https://x.com/francescoswiss/status/2038994466124492897 | 2026-03-31 | 73 | 1.1× | 3,077 | 1 |
| reply with learning resources https://x.com/francescoswiss/status/2112090055325933683 | 2026-10-19 | 4 | reply | 128 | 1 |
His only clearly quantum-led win was the EF thread, and there PQ was one item in a broader roadmap breakdown.

### (b) Live posts since then (from:francescoswiss, pulled live). His last 25 originals (Nov 27 to Dec 7) have median eng **41**.
| post | date | eng | x YTD 64 | x recent 41 | imp | BM | R |
|---|---|---|---|---|---|---|---|
| **SMI-17 "NO PANIC about quantum"** quoting Anthropic https://x.com/francescoswiss/status/2128535882013786535 | Dec 3, 12:04 Bogotá | 69 | 1.08× | 1.7× | 2,904 | 3 | 16 |
| quote of @dario_nakamoto Satoshi-coins TLDR https://x.com/francescoswiss/status/2128868169712329011 | Dec 4 | 24 | 0.38× | 0.6× | 1,095 | 1 | 6 |
| Sunday "touch grass" (quantum fud line) https://x.com/francescoswiss/status/2129730424100528352 | Dec 7 | 30 | 0.47× | 0.7× | 1,053 | 0 | 8 |
| "while you were reading about PQ…" Aave liquidations https://x.com/francescoswiss/status/2130016518931144790 | Dec 7 | 38 | 0.59× | 0.9× | 975 | 1 | 4 |
- For comparison, in the same window: MetaMask Social walkthrough 125 eng / 17,657 imp (https://x.com/francescoswiss/status/2128186403905278163), and the "i've tried it all" wellness post 155 (https://x.com/francescoswiss/status/2126657145081045012).
- Vault draft for SMI-17: outputs/2026-12-03-post-quantum-no-fomo.md.
- **Read:** quantum takes from him land about at his median and drive replies (16 on NO PANIC), but almost no bookmarks (3). Quantum resource lists from others get bookmarks well above likes: Param_eth 248 BM on 7.1k imp, Pandit 142 BM, MIT 1,943 BM. A teaching format (save-worthy) is the gap his quantum posts haven't tried yet.

### (c) Top recent quantum+crypto posts on X
- Anthropic joint PQC statement: https://x.com/AnthropicAI/status/2128328091781226844 (Dec 2): L 88,564 / RT 16,789 / Q 12,417 / BM 37,807 / imp 50.7M
- @drakefjustin "bunker mode": https://x.com/drakefjustin/status/2107837081313505768 (Oct 7): L 22,823 / RT 5,233 / BM 12,720 / imp 6.79M
- @VitalikButerin "I don't recommend anyone scramble…": https://x.com/VitalikButerin/status/2107976296320106851 (Oct 7): L 11,157 / RT 1,934 / BM 6,025 / imp 3.99M
- @drakefjustin "cryptographic war mode… Do not panic": https://x.com/drakefjustin/status/2128545577956782355 (Dec 3): L 7,554 / RT 1,382 / BM 2,629 / imp 1.41M
- @VitalikButerin privacy is slower to make quantum-safe, with gas numbers (ECDSA 4,160 vs leanSPHINCS 100-300k vs STARK ~8m): https://x.com/VitalikButerin/status/2128766956413259954 (Dec 4): L 3,908 / RT 392 / BM 559 / imp 538k
- @WatcherGuru Musk "Bitcoin will be fine": https://x.com/WatcherGuru/status/2129977537056895429 (Dec 7): L 3,792 / RT 474 / BM 283 / imp 329k
- @ethereum Cambridge PQ coordination (video): https://x.com/ethereum/status/2116576765506437319 (Oct 31): L 3,894 / RT 715 / BM 490 / imp 399k
- @adam3us "bitcoin signatures evolved three major times before": https://x.com/adam3us/status/2130077343284936933 (Dec 7): L 1,134 / RT 143 / BM 130 / imp 48k
- @SternDrewCrypto "Day one of the quantum era will not look dramatic": https://x.com/SternDrewCrypto/status/2127532065419862252: L 441 / BM 212 / imp 123k
- @ethereumfndn Drake Q&A video (94s, 3,553 views): https://x.com/ethereumfndn/status/2117717427920498698: L 225 / RT 40 / BM 27 / imp 10k
- @ethereumfndn "PQAI #0" by @kevaundray: https://x.com/ethereumfndn/status/2125011648675029353: L 167 / BM 21 / imp 11.6k
- @projecteleven (verified business handle, 12.6k followers) best recent: https://x.com/projecteleven/status/2129994927278788727 (Dec 7): L 44 / RT 8 / BM 25 / imp 6.5k. The account is small, despite being the dedicated PQ-crypto company.
- Caveat: the big Dec 6 EF/Drake BN254 posts (https://x.com/ethereumfndn/status/2129579712187949567, L 3,660 / BM 680 / imp 1.13M) are about *classical* attacks, not quantum. Don't count them as quantum evidence.

**Verdict:** the angle has huge reach when it comes from protocol leaders or big tech, and when it is framed as "don't panic + here's the plan". Bookmarks are high on those posts (Drake 12.7k, Vitalik 6.0k). It is the hottest crypto topic this week. On Francesco's own account it performs at about his median so far.

## 4. Formats that clip well
1. **A short excerpt clip from a long explainer** (best evidence):
   - 3Blue1Brown's 100s quiz excerpt from the Grover video: L 4,510 / BM 1,473 / 84.6k views (above).
   - @kimmonismus's 94s clip of Google on quantum: https://x.com/kimmonismus/status/1891228306919342529 (L 516 / BM 123 / 89k views).
   - Google Quantum AI World Quantum Day video: https://x.com/GoogleQuantumAI/status/2044061351451009170 (L 1,306 / BM 158 / imp 176k).
   - Contrast: a full 13-min native video got 1,190 views and L 29 (https://x.com/TheTuringPost/status/1985487641412837606).
   - Lesson: post 60-100s cuts and link the long lesson.
2. **"$0 / free resources (save this)" list posts** get bookmarks above likes:
   - Param_eth: BM 248 > L 159
   - MIT Open Learning: BM 1,943 > L 1,769
   - Pandit: BM/L 0.69
   - IIT/NPTEL breakdown: BM 38 > L 34
3. **Fear-flip / myth-busting hooks**: "doesn't belong to physicists only" (MIT), "don't scramble" (Vitalik), "Do not panic" (Drake), "Bitcoin will be fine" (WatcherGuru/Musk), "signatures evolved three times before" (adam3us). Each is in the tables above.
4. **Number-dense explainer text** from a credible voice: Vitalik's gas comparison (BM 559). Visual roadmap diagrams: Vitalik's strawmap image https://x.com/VitalikButerin/status/2073459000398463446 (L 5,213 / RT 1,380 / BM 1,266 / imp 1.48M).
5. **Bloch sphere / qubit animations**: weak evidence. The best found was a decoherence Bloch-sphere animation, https://x.com/Almost_Sure/status/2002758179147616543 (L 31 / BM 17 / imp 2,981). Nothing viral found. Use them inside clips rather than as standalone posts.
6. **"Learn X in N days" challenges**: weak on X.
   - https://x.com/ayfk293/status/1929222260100849762 (21-day challenge, L 3)
   - https://x.com/project_q_2024/status/2068695442460991695 (30-day, L 3)
   - https://x.com/JoshCryptoLead/status/2124944375868530903 (Day 1, L 8)
   - These were small accounts, so the format is unproven rather than disproven.
7. **@grok-in-replies**: learners tag @grok for a "corrected roadmap" or "be honest" answers under list posts (Pandit and Param_eth threads). A course thread that ends with a "what's your math level?" question would catch the same intent.
8. **Caution on crypto PQ explainer videos**: NEAR/MultiversX "how it works" videos get 100-230 likes but only 1-3 bookmarks, e.g. https://x.com/Stan_Steps/status/2120372527893553237 (L 114 / BM 1). That pattern looks like paid or campaign activity, so don't copy it as a model. The same applies to many @quipnetwork posts.

## Data gaps and caveats
- X search here has **no engagement filter or sort** (min_likes is stripped). It also returns at most 25 results per call, and "relevancy" ranking still surfaces mostly tiny posts. Big posts were found by querying known accounts (3b1b, Nielsen, Qiskit, Vitalik, Drake, EF, Google Quantum AI, Project Eleven, WatcherGuru, Cointelegraph, adam3us). The ranking therefore favours accounts I checked, and other viral posts surely exist.
- No X evidence was found for Brilliant, Quirk, Microsoft Q#/Katas, MIT edX or Cirq as standalone recommendations.
- Francesco's archive ends 2026-10-20. Posts after that come from a live pull of his last 25 originals (Nov 27 to Dec 7) only.
- The inspiration post has 0 quotes and only 12 replies, and it was about 19h old at pull time.
- Bookmark counts are public_metrics as returned. Impressions on old posts keep growing.
