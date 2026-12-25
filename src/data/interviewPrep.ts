import { InterviewQuestionItem } from '../types/lms';

export const INTERVIEW_CATEGORIES: { id: InterviewQuestionItem['category']; label: string }[] = [
  { id: 'beginner', label: 'Beginner' },
  { id: 'intermediate', label: 'Intermediate' },
  { id: 'advanced', label: 'Advanced' },
  { id: 'seo', label: 'SEO' },
  { id: 'social_media', label: 'Social Media' },
  { id: 'google_ads', label: 'Google Ads' },
  { id: 'meta_ads', label: 'Meta Ads' },
  { id: 'analytics', label: 'Analytics' },
  { id: 'content', label: 'Content' },
  { id: 'email', label: 'Email' },
  { id: 'scenario', label: 'Scenarios' },
  { id: 'client_handling', label: 'Client Handling' },
];

export const MOCK_INTERVIEW_PROMPTS: { id: string; prompt: string; framework: string; modelOutline: string[] }[] = [
  {
    id: 'mock-1',
    prompt: 'Tell me about yourself.',
    framework: 'Present → Proof → Future (60–90 seconds)',
    modelOutline: [
      'State your background and why you transitioned into or chose digital marketing.',
      'Highlight 2 concrete portfolio projects you built (be honest if simulated vs live).',
      'Name 3–4 tools you can operate immediately (e.g., GA4 Demo, Search Console, Google Sheets, Canva, Keyword Planner).',
      'Connect your goal directly to the internship or junior role you are applying for.',
    ],
  },
  {
    id: 'mock-2',
    prompt: 'Explain your digital marketing knowledge.',
    framework: 'Full-Funnel Structure (Awareness → Conversion → Retention)',
    modelOutline: [
      'Start with the business goal before naming tactics.',
      'Group channels cleanly: Organic (SEO, Social, Content), Paid (Google Ads, Meta Ads), Owned (Website, Email/CRM), Measurement (GA4, GSC).',
      'Explain how metrics evolve down the funnel (Impressions/Reach → CTR/Traffic → Leads/CPA → ROAS/LTV).',
    ],
  },
  {
    id: 'mock-3',
    prompt: 'Explain your portfolio projects.',
    framework: 'Context → Action → Output → Learning (CARL)',
    modelOutline: [
      'Clarify whether the project was a self-initiated simulation or a real business campaign.',
      'Walk through your research process first (audience persona, competitor gaps, intent).',
      'Show the tangible deliverables: spreadsheets, audit sheets, ad structures, or dashboards.',
      'Share one mistake you spotted or what you would test next with a real budget.',
    ],
  },
  {
    id: 'mock-4',
    prompt: 'How would you increase website traffic?',
    framework: 'Quick Wins vs Compounding Growth (30/60/90-day view)',
    modelOutline: [
      'Diagnose current baseline first in GA4 and Google Search Console (is traffic low due to impressions or CTR?).',
      'Short term: Optimize titles/meta descriptions on page-1/2 queries, refresh decaying posts, distribute via social/email.',
      'Medium term: Target low-competition long-tail keywords with clear search intent and strong internal linking.',
      'Paid boost (if budget exists): Run high-intent Google Search ads or retarget engaged visitors.',
    ],
  },
  {
    id: 'mock-5',
    prompt: 'How would you generate leads?',
    framework: 'Offer → Traffic → Landing Page → Follow-up',
    modelOutline: [
      'Define the Ideal Customer Profile (ICP) and their sharpest pain point.',
      'Create a relevant lead magnet or high-value CTA (audit, checklist, demo, quote).',
      'Match traffic intent: Google Search for active buyers, Meta Lead Forms/LPs for demand creation.',
      'Ensure frictionless form UX, UTM tracking, instant confirmation, and fast CRM follow-up sequence.',
    ],
  },
  {
    id: 'mock-6',
    prompt: 'How would you improve a low-performing campaign?',
    framework: 'Funnel Bottleneck Diagnosis',
    modelOutline: [
      'Low CTR? Problem is targeting relevance, hook, creative, or ad copy/SERP snippet.',
      'Good CTR, high CPC/CPM? Check Quality Score, audience overlap, frequency, or bid strategy.',
      'Good clicks, poor Conversion Rate? Audit landing page message match, mobile speed, trust signals, and form friction.',
      'Good leads, zero sales? Inspect lead quality, targeting intent, and CRM sales follow-up speed.',
    ],
  },
  {
    id: 'mock-7',
    prompt: 'How would you measure marketing success?',
    framework: 'Business Outcome First, Channel Metrics Second',
    modelOutline: [
      'Tie KPIs to the specific funnel stage and business objective—not vanity metrics alone.',
      'E-commerce focuses on Conversion Rate, AOV, CAC, MER, and ROAS.',
      'Lead-gen/B2B tracks Cost Per Lead (CPL), MQL→SQL rate, Pipeline value, and ROI.',
      'Verify data integrity with clean UTMs, GA4 key events, and GSC checks before presenting insights.',
    ],
  },
];

export const INTERVIEW_QUESTIONS: InterviewQuestionItem[] = [
  // Beginner
  {
    id: 'iq-b1',
    category: 'beginner',
    question: 'What is the difference between marketing, advertising, and selling?',
    answer: 'Marketing is the end-to-end process of researching needs, creating value, positioning, pricing, and building relationships. Advertising is paid promotion used to communicate that value. Selling is the final act of converting an interested prospect into a paying customer.',
    example: 'For a local bakery: researching vegan cake demand is marketing; running an Instagram ad is advertising; recommending a cake box at the counter is selling.',
    tip: 'Interviewers love when beginners avoid treating "marketing" and "ads" as synonyms.',
  },
  {
    id: 'iq-b2',
    category: 'beginner',
    question: 'Explain Owned, Earned, and Paid media with one example each.',
    answer: 'Owned media consists of channels you control directly (website, blog, email list). Earned media is organic exposure gained from others (PR mentions, shares, customer reviews). Paid media is promotion you pay to place (Google Search ads, Meta ads, sponsored posts).',
    example: 'A brand publishes a guide on its blog (Owned), boosts it with Meta ads (Paid), and gets quoted by an industry newsletter (Earned).',
    tip: 'Mention how the three work together to reduce long-term customer acquisition costs.',
  },
  {
    id: 'iq-b3',
    category: 'beginner',
    question: 'What is a Marketing Funnel and why does it matter?',
    answer: 'A marketing funnel maps a customer’s progression from first discovering your brand (Awareness) through Consideration, Conversion, and Retention. It matters because prospects need different messages, offers, and metrics at each stage.',
    example: 'Showing a "Buy Now — $999" ad to a cold stranger rarely converts as well as offering a helpful comparison guide first and retargeting them later.',
    tip: 'Always add Retention/Loyalty at the bottom—employers appreciate full-funnel thinking.',
  },
  {
    id: 'iq-b4',
    category: 'beginner',
    question: 'What is the difference between B2B and B2C digital marketing?',
    answer: 'B2C targets individual consumers, typically with shorter buying cycles, emotional triggers, and lower ticket prices. B2B targets organizations and multiple decision-makers with longer sales cycles, ROI-focused content, and CRM nurturing.',
    example: 'B2C sneaker drops thrive on Instagram Reels and urgency; B2B payroll software relies on LinkedIn, whitepapers, Google Search, and demos.',
    tip: 'Contrast buying cycle length, channels, and decision-making units.',
  },
  // Intermediate
  {
    id: 'iq-i1',
    category: 'intermediate',
    question: 'What is the difference between ROI and ROAS?',
    answer: 'ROAS (Return on Ad Spend) divides revenue generated by ad spend only (Revenue / Ad Spend). ROI (Return on Investment) measures net profit after ALL costs—including product cost, software, agency fees, and ad spend: ((Net Profit) / Total Investment) × 100.',
    example: 'Spending $1,000 on ads to earn $3,000 revenue gives 3x ROAS. If product + overhead cost $2,200, total investment is $3,200—so ROI is negative!',
    tip: 'Knowing that high ROAS can still lose money instantly separates you from average candidates.',
  },
  {
    id: 'iq-i2',
    category: 'intermediate',
    question: 'How do CAC and CLV (LTV) guide marketing budgets?',
    answer: 'Customer Acquisition Cost (CAC) measures the total sales and marketing cost to acquire one paying customer. Customer Lifetime Value (CLV) estimates the total gross profit a customer brings over their relationship. A sustainable rule of thumb is CLV ≥ 3× CAC.',
    example: 'A coffee subscription spending $40 to acquire a customer who stays 10 months at $20 gross margin/month earns $200 CLV (5:1 ratio—healthy!).',
    tip: 'Clarify gross margin rather than top-line revenue when discussing CLV.',
  },
  {
    id: 'iq-i3',
    category: 'intermediate',
    question: 'What are UTM parameters and why should marketers enforce naming conventions?',
    answer: 'UTM parameters are query tags added to URLs (utm_source, utm_medium, utm_campaign, utm_content, utm_term) so analytics tools accurately attribute traffic and conversions. Consistent naming prevents fragmented data (like "Facebook" vs "facebook" vs "fb" showing as separate rows).',
    example: '?utm_source=instagram&utm_medium=paid_social&utm_campaign=summer_sale_2026&utm_content=carousel_v1',
    tip: 'Always recommend lowercase, underscores instead of spaces, and a shared UTM tracking sheet.',
  },
  // Advanced
  {
    id: 'iq-a1',
    category: 'advanced',
    question: 'What are the limitations of last-click attribution?',
    answer: 'Last-click attribution gives 100% conversion credit to the final touchpoint before purchase, ignoring awareness and research channels like social video, PR, or informational blogs that introduced the customer. This can cause teams to underfund top-of-funnel growth.',
    example: 'A buyer sees a YouTube review, reads an SEO blog, clicks a branded Search ad, and buys. Last-click wrongly credits only the branded Search ad.',
    tip: 'Mention GA4’s data-driven attribution and incrementality / holdout testing as healthier perspectives.',
  },
  {
    id: 'iq-a2',
    category: 'advanced',
    question: 'How do privacy changes and cookie deprecation affect digital marketing?',
    answer: 'Stricter privacy regulations (GDPR, CCPA, Consent Mode) and browser restrictions reduce third-party cookie tracking and cross-site retargeting accuracy. Marketers must invest in first-party data (email lists, CRM), server-side tracking (where consented), contextual targeting, and strong creative.',
    example: 'Implementing Meta Conversions API alongside consented Pixel events helps stabilize event match quality without relying solely on browser cookies.',
    tip: 'Emphasize consent and ethical data governance—never suggest workarounds.',
  },
  // SEO
  {
    id: 'iq-seo1',
    category: 'seo',
    question: 'Explain crawling, indexing, and ranking in Google Search.',
    answer: 'Crawling is when Googlebot discovers and fetches web pages by following links and XML sitemaps. Indexing is when Google parses, stores, and categorizes usable pages into its database. Ranking is when Google orders indexed pages to best satisfy a user’s query intent.',
    example: 'If robots.txt blocks a page, it can’t be crawled; if a noindex tag is present, it won’t be indexed; if content is thin, it won’t rank well.',
    tip: 'Walk through how you debug each stage inside Google Search Console.',
  },
  {
    id: 'iq-seo2',
    category: 'seo',
    question: 'How do you identify the search intent behind a keyword?',
    answer: 'There are four core intents: Informational (learn), Navigational (find a specific site), Commercial (compare options), and Transactional (ready to buy). The most reliable way to verify intent is searching the keyword on Google and checking what page formats dominate page one.',
    example: 'For "best CRM for small teams", page one shows comparison listicles (Commercial), so a product checkout page would likely struggle to rank.',
    tip: 'Mention "always inspect the live SERP before choosing a content format."',
  },
  {
    id: 'iq-seo3',
    category: 'seo',
    question: 'What is a canonical tag and when do you use it?',
    answer: 'A rel="canonical" tag tells search engines which URL is the master preferred version when similar or duplicate pages exist (e.g., color filters, UTM links, HTTP vs HTTPS). It consolidates ranking signals and prevents duplicate content dilution.',
    example: 'An e-commerce shoe URL with ?color=red should usually canonicalize to the clean product URL /running-shoe.',
    tip: 'Contrast canonical tags (hints consolidating similar content) with 301 redirects (permanent moves sending users elsewhere).',
  },
  // Social Media
  {
    id: 'iq-sm1',
    category: 'social_media',
    question: 'Likes are rising, but sales are flat. How would you diagnose your social strategy?',
    answer: 'High likes with flat sales indicate a disconnect between audience interest, content intent, or conversion path. Check saves/shares/link clicks/DMs (deeper intent metrics), inspect audience demographics, review CTA clarity, and check the landing page experience.',
    example: 'A local dentist posting funny meme Reels got viral views globally but zero local bookings—switching to neighborhood FAQs and booking links improved relevant inquiries.',
    tip: 'Never optimize purely for viral reach when the goal is local leads or sales.',
  },
  {
    id: 'iq-sm2',
    category: 'social_media',
    question: 'How do you structure a high-retention short-form video (Reel/Short)?',
    answer: 'Use a 3-part retention structure: (1) Hook in the first 1–3 seconds (visual pattern interrupt + bold promise/problem), (2) Fast-paced value delivery with captions and visual changes every 3–5 seconds, and (3) One clear CTA (save, comment keyword, or link in bio).',
    example: 'Instead of "Hi guys, today I’ll talk about SEO", open with "3 free SEO fixes that take under 10 minutes on any website."',
    tip: 'Mention checking average watch time and drop-off graph inside Insights.',
  },
  // Google Ads
  {
    id: 'iq-ga1',
    category: 'google_ads',
    question: 'What determines Ad Rank and Quality Score in Google Ads?',
    answer: 'Ad Rank determines ad position and combines your bid, ad quality (Quality Score), Ad Rank thresholds, search context, and expected impact of ad assets. Quality Score (1–10) reflects Expected CTR, Ad Relevance, and Landing Page Experience.',
    example: 'An advertiser bidding $1.50 with Quality Score 9 can outrank a competitor bidding $2.50 with Quality Score 4 while paying less per click.',
    tip: 'Connect Quality Score directly to lower CPC and better ROI.',
  },
  {
    id: 'iq-ga2',
    category: 'google_ads',
    question: 'Compare Broad, Phrase, and Exact match keywords and explain negative keywords.',
    answer: 'Exact match [red running shoes] targets the closest meaning/intent. Phrase match "red running shoes" matches searches including the meaning of the phrase. Broad match reaches related searches using Google signals. Negative keywords block irrelevant queries from wasting budget.',
    example: 'A paid software company adds "free", "jobs", "torrent", and "login" as negative keywords so search spend goes only to buyers.',
    tip: 'Explain reviewing the Search Terms Report weekly to harvest new negatives.',
  },
  // Meta Ads
  {
    id: 'iq-ma1',
    category: 'meta_ads',
    question: 'What is the difference between Custom Audiences and Lookalike Audiences?',
    answer: 'Custom Audiences re-engage people who already interacted with your business (website visitors via Pixel, customer email lists, video viewers, IG engagers). Lookalike Audiences use Meta’s algorithm to find new people who share traits with a high-value seed Custom Audience.',
    example: 'Upload your top repeat buyers (respecting privacy/consent) as a seed to build a 1% Lookalike Audience for prospecting.',
    tip: 'Always note the quality of the seed audience matters more than its raw size.',
  },
  {
    id: 'iq-ma2',
    category: 'meta_ads',
    question: 'How do you run a fair A/B test in Meta Ads?',
    answer: 'Change ONLY ONE meaningful variable per test (e.g., hook image, headline, or audience), keep budget and schedule balanced, avoid overlapping audiences, and let the test run past initial learning fluctuations to gather statistically meaningful results.',
    example: 'Testing a UGC testimonial video against a static discount graphic inside identical targeting and copy isolates creative performance cleanly.',
    tip: 'Explain judging winners by Cost Per Result / Conversion Rate rather than clicks alone.',
  },
  // Analytics
  {
    id: 'iq-an1',
    category: 'analytics',
    question: 'How does GA4 differ from Universal Analytics?',
    answer: 'GA4 is event-based rather than session/pageview-based, unifies web and app tracking in one property, replaces Bounce Rate with Engagement Rate (engaged sessions ≥ 10s, 2+ pageviews, or a key event), and uses "Key Events" for core conversion actions.',
    example: 'Tracking a PDF download or scroll depth in GA4 relies on automatic or custom events rather than rigid Category/Action/Label hits.',
    tip: 'Saying "Key Events" (current GA4 terminology for conversions) shows up-to-date fluency.',
  },
  {
    id: 'iq-an2',
    category: 'analytics',
    question: 'In Google Search Console, a query has 50,000 impressions, average position 4.2, and 0.6% CTR. What do you do?',
    answer: 'Position 4.2 should typically earn higher CTR. Low CTR indicates the search snippet isn’t compelling or doesn’t match user intent—or SERP features (ads, AI overviews, snippets) push it down. Rewrite the title tag and meta description for clarity/value, add structured data where eligible, and inspect the live SERP.',
    example: 'Updating a generic title to include a clear benefit, year, and specificity often improves CTR without needing backlinks.',
    tip: 'Always pair Search Console numbers with live SERP inspection.',
  },
  // Content
  {
    id: 'iq-co1',
    category: 'content',
    question: 'Explain the AIDA and PAS copywriting frameworks.',
    answer: 'AIDA stands for Attention, Interest, Desire, Action—ideal for landing pages and ads. PAS stands for Problem, Agitate, Solution—great for emails, hooks, and B2B copy targeting clear pain points.',
    example: 'PAS for a backup app: Problem (lost photos), Agitate (years of memories gone in one drop), Solution (automatic encrypted cloud backups).',
    tip: 'Practice rewriting a real homepage headline live using both frameworks.',
  },
  // Email
  {
    id: 'iq-em1',
    category: 'email',
    question: 'What affects email deliverability and how do you protect sender reputation?',
    answer: 'Deliverability depends on domain authentication (SPF, DKIM, DMARC), clean permission-based lists, low bounce/spam complaint rates, healthy engagement, and avoiding misleading subject lines or sudden volume spikes.',
    example: 'Never buy email lists—remove unengaged contacts periodically and include a one-click unsubscribe link in every campaign.',
    tip: 'Mentioning SPF, DKIM, and DMARC immediately boosts credibility for junior roles.',
  },
  // Scenario
  {
    id: 'iq-sc1',
    category: 'scenario',
    question: 'You join a small business with zero ad budget for the next 60 days. What are your first 3 priorities?',
    answer: '1) Optimize owned foundations: Google Business Profile (if local), core landing page copy/CTAs, basic technical SEO/GSC setup, and GA4 tracking. 2) Research customer pain points & competitor content gaps to publish high-intent helpful posts and short-form video. 3) Set up lead capture (simple checklist/form) and a welcome email sequence so organic visitors convert.',
    example: 'Prioritizing GBP reviews and 5 service-specific local pages often drives early organic inquiries without paid media.',
    tip: 'Show ruthless prioritization—focus on highest-leverage compounding actions first.',
  },
  // Client Handling
  {
    id: 'iq-ch1',
    category: 'client_handling',
    question: 'A client demands "Rank #1 on Google in 2 weeks." How do you respond?',
    answer: 'Set honest, respectful expectations immediately. Explain that no ethical marketer can guarantee #1 rankings—especially in 2 weeks—because Google controls its algorithm and SEO compounds over months. Offer realistic milestones (technical fixes and quick wins in 30 days, early traction in 60–90+ days) and suggest Google Search ads if they need immediate traffic.',
    example: 'Share transparent monthly reporting tied to impressions, non-branded clicks, rankings trends, and qualified leads.',
    tip: 'Never overpromise timelines to close a client or impress an interviewer.',
  },
];
