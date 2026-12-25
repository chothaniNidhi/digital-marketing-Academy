import { QuizQuestion } from '../types/lms';

export const QUIZ_BANK: QuizQuestion[] = [
  // =========================================================================
  // MODULE 1: Digital Marketing Fundamentals (q-m1-1 to q-m1-6)
  // =========================================================================
  {
    id: 'q-m1-1',
    moduleId: 'mod-1',
    type: 'mcq',
    difficulty: 'beginner',
    question:
      'Which statement most accurately distinguishes marketing, advertising, and selling?',
    options: [
      {
        id: 'a',
        text: 'Marketing is only running social media posts, while advertising is sending cold emails.',
      },
      {
        id: 'b',
        text: 'Marketing covers research, positioning, value creation, and relationships; advertising is paid promotion; selling converts interested prospects into buyers.',
      },
      {
        id: 'c',
        text: 'Selling always happens before market research so businesses can confirm what to advertise.',
      },
      {
        id: 'd',
        text: 'Advertising and marketing are identical synonyms used interchangeably across industries.',
      },
    ],
    correctOptionIds: ['b'],
    explanation:
      'Marketing is the end-to-end strategic process of understanding audience needs, positioning a product, pricing, distribution, and retention. Advertising is specifically paid media used to communicate that value, and selling is the direct conversion step.',
    topicTag: 'Marketing Fundamentals',
    points: 10,
  },
  {
    id: 'q-m1-2',
    moduleId: 'mod-1',
    type: 'match',
    difficulty: 'beginner',
    question:
      'Match each media type to its most accurate digital marketing example.',
    matchPairs: [
      { left: 'Owned Media', right: 'Company blog, website, and email newsletter list' },
      { left: 'Paid Media', right: 'Google Search ads and sponsored Meta ad placements' },
      { left: 'Earned Media', right: 'Unsolicited customer reviews and organic press mentions' },
      { left: 'Shared / Social Distribution', right: 'User-generated shares and community reposts' },
    ],
    explanation:
      'Owned media consists of assets your brand controls directly. Paid media buys reach and clicks. Earned media is organic credibility granted by customers, creators, or journalists. User-generated shares amplify visibility across social ecosystems.',
    topicTag: 'Owned, Earned & Paid Media',
    points: 15,
  },
  {
    id: 'q-m1-3',
    moduleId: 'mod-1',
    type: 'true_false',
    difficulty: 'beginner',
    question:
      'True or False: Showing a high-ticket "Buy Now — $2,500 Annual Plan" ad directly to cold audiences who have never heard of your brand usually outperforms an educational mid-funnel offer.',
    correctBoolean: false,
    explanation:
      'False. Cold audiences at the Awareness stage typically lack trust and problem urgency. High-friction conversion CTAs work far better for warm or high-intent prospects (e.g., Search queries or retargeting audiences), while cold audiences respond better to helpful content, proof, or low-friction lead magnets.',
    topicTag: 'Marketing Funnel',
    points: 10,
  },
  {
    id: 'q-m1-4',
    moduleId: 'mod-1',
    type: 'fill_blank',
    difficulty: 'beginner',
    question:
      'The metric calculated as (Total Clicks ÷ Total Impressions) × 100% is known as ________.',
    correctText: 'click-through rate|click through rate|ctr',
    explanation:
      'Click-Through Rate (CTR) = (Clicks ÷ Impressions) × 100%. It measures how compelling and relevant an ad, email link, or organic search snippet is to the people who saw it.',
    topicTag: 'Core Marketing Metrics',
    points: 10,
  },
  {
    id: 'q-m1-5',
    moduleId: 'mod-1',
    type: 'multi_select',
    difficulty: 'intermediate',
    question:
      'Which of the following are bottom-of-funnel business outcome KPIs rather than top-of-funnel vanity metrics? (Select all that apply.)',
    options: [
      { id: 'a', text: 'Customer Acquisition Cost (CAC)' },
      { id: 'b', text: 'Total Social Media Impressions' },
      { id: 'c', text: 'Return on Ad Spend (ROAS)' },
      { id: 'd', text: 'Page Likes and Follower Count' },
      { id: 'e', text: 'Qualified Pipeline Value / Cost Per Acquisition (CPA)' },
    ],
    correctOptionIds: ['a', 'c', 'e'],
    explanation:
      'CAC, ROAS, and CPA/Qualified Pipeline directly measure financial efficiency and revenue generation. Impressions and likes indicate visibility or audience growth at the top of the funnel, not direct profitability.',
    topicTag: 'KPIs vs Vanity Metrics',
    points: 15,
  },
  {
    id: 'q-m1-6',
    moduleId: 'mod-1',
    type: 'scenario',
    difficulty: 'intermediate',
    scenarioContext:
      'A new B2B invoicing SaaS spends $3,000/month promoting a "Book a 45-Minute Sales Demo" ad on Instagram to broad cold audiences. They receive 180,000 impressions, 1,200 clicks, 0 demo bookings, and a 91% non-engaged session rate on the landing page.',
    question:
      'What is the most likely root cause of the zero conversions?',
    options: [
      {
        id: 'a',
        text: 'Impressions are too low for statistical significance.',
      },
      {
        id: 'b',
        text: 'A funnel-stage mismatch: asking cold interruptive social traffic for a high-friction 45-minute demo without first building trust or offering a low-friction value step.',
      },
      {
        id: 'c',
        text: 'Instagram ads can never work for any software product.',
      },
      {
        id: 'd',
        text: 'The logo color on the invoice template should be darker.',
      },
    ],
    correctOptionIds: ['b'],
    explanation:
      'The 0.67% CTR proves people clicked out of curiosity, but asking cold scrolling audiences for a 45-minute sales call creates massive friction. A better flow introduces the pain point via short video, offers a free invoice template or interactive preview, and retargets engaged visitors with a demo CTA.',
    topicTag: 'Funnel Stage Alignment',
    points: 20,
  },

  // =========================================================================
  // MODULE 2: Market Research & Competitor Strategy (q-m2-1 to q-m2-6)
  // =========================================================================
  {
    id: 'q-m2-1',
    moduleId: 'mod-2',
    type: 'mcq',
    difficulty: 'beginner',
    question:
      'What does a score of 100 represent in Google Trends?',
    options: [
      { id: 'a', text: '100,000 exact monthly searches in Google Search.' },
      { id: 'b', text: 'Peak relative search interest for that term within the selected region and timeframe.' },
      { id: 'c', text: 'A guaranteed 100% organic click-through rate for the #1 ranking page.' },
      { id: 'd', text: '100 competing advertisers currently bidding on the keyword.' },
    ],
    correctOptionIds: ['b'],
    explanation:
      'Google Trends displays normalized relative interest on a 0–100 scale, not absolute search volume. A score of 50 means the term had roughly half the relative search interest compared to its peak (100) in that specific location and time window.',
    topicTag: 'Google Trends',
    points: 10,
  },
  {
    id: 'q-m2-2',
    moduleId: 'mod-2',
    type: 'match',
    difficulty: 'beginner',
    question:
      'Match each free market research tool to its primary use case.',
    matchPairs: [
      { left: 'Google Forms', right: 'Collecting primary qualitative and quantitative customer survey responses' },
      { left: 'Meta Ad Library', right: 'Inspecting competitors’ active Facebook & Instagram ad creatives and CTAs' },
      { left: 'Google Ads Transparency Center', right: 'Viewing verified advertisers’ active Search, Display, and Video ads' },
      { left: 'Google Search Operators', right: 'Checking indexed pages, titles, and competitor content footprints via site: or intitle:' },
    ],
    explanation:
      'A complete free research stack combines primary voice-of-customer surveys (Google Forms), creative transparency archives (Meta Ad Library & Google Ads Transparency Center), and SERP intelligence (Search Operators).',
    topicTag: 'Market Research Stack',
    points: 15,
  },
  {
    id: 'q-m2-3',
    moduleId: 'mod-2',
    type: 'true_false',
    difficulty: 'beginner',
    question:
      'True or False: Reading an industry benchmark report published by a third-party research firm is classified as primary market research.',
    correctBoolean: false,
    explanation:
      'False. Published third-party reports, census data, and competitor websites are secondary research (already collected by someone else). Primary research involves collecting fresh first-hand data directly from your audience via surveys, interviews, polls, or usability tests.',
    topicTag: 'Primary vs Secondary Research',
    points: 10,
  },
  {
    id: 'q-m2-4',
    moduleId: 'mod-2',
    type: 'multi_select',
    difficulty: 'intermediate',
    question:
      'Which elements belong in an actionable B2B or B2C Buyer Persona? (Select all that apply.)',
    options: [
      { id: 'a', text: 'Core pain points, friction triggers, and jobs-to-be-done' },
      { id: 'b', text: 'Common buying objections and decision-making criteria' },
      { id: 'c', text: 'Preferred discovery channels and search behaviors' },
      { id: 'd', text: 'Favorite childhood movie regardless of product relevance' },
      { id: 'e', text: 'Desired outcomes / transformation after purchase' },
    ],
    correctOptionIds: ['a', 'b', 'c', 'e'],
    explanation:
      'Effective personas focus on decision drivers: pain points, objections, channels, and desired outcomes. Trivia like favorite movies adds fictional fluff that does not improve targeting, messaging, or creative.',
    topicTag: 'Buyer Personas & ICP',
    points: 15,
  },
  {
    id: 'q-m2-5',
    moduleId: 'mod-2',
    type: 'fill_blank',
    difficulty: 'intermediate',
    question:
      'Which Google search operator lets you quickly list indexed pages belonging to a specific domain (e.g., ________example.com)?',
    correctText: 'site:|site',
    explanation:
      'The `site:` operator (e.g., `site:example.com`) restricts Google Search results to indexed URLs on that domain, making it indispensable for quick competitor audits and technical index checks.',
    topicTag: 'Search Operators',
    points: 10,
  },
  {
    id: 'q-m2-6',
    moduleId: 'mod-2',
    type: 'scenario',
    difficulty: 'intermediate',
    scenarioContext:
      'You are advising a small specialty coffee brand planning to launch a monthly subscription box. They have $0 budget for paid research software and want to validate seasonality, winning competitor messaging angles, and top customer objections before ordering packaging.',
    question:
      'Which sequence of free tools directly answers all three research questions?',
    options: [
      {
        id: 'a',
        text: 'Google Trends for 5-year seasonality, Meta Ad Library for longest-running competitor hooks/offers, and a short Google Forms survey sent to existing coffee buyers for objections.',
      },
      {
        id: 'b',
        text: 'Immediately launching a $5,000 Display campaign with no survey to see what happens.',
      },
      {
        id: 'c',
        text: 'Using PageSpeed Insights to measure competitor roast flavor ratings.',
      },
      {
        id: 'd',
        text: 'Building a Looker Studio dashboard before collecting any data.',
      },
    ],
    correctOptionIds: ['a'],
    explanation:
      'Google Trends reveals seasonal demand spikes (like Q4 gifting), long-running ads in Meta Ad Library signal creatives likely performing well for competitors, and Google Forms captures direct buyer objections (e.g., grind size, shipping frequency, freshness).',
    topicTag: 'Research Workflow',
    points: 20,
  },

  // =========================================================================
  // MODULE 3: Search Engine Optimization (SEO) (q-m3-1 to q-m3-6)
  // =========================================================================
  {
    id: 'q-m3-1',
    moduleId: 'mod-3',
    type: 'mcq',
    difficulty: 'intermediate',
    question:
      'When should you implement a `rel="canonical"` tag instead of a `301` redirect?',
    options: [
      {
        id: 'a',
        text: 'When a page has been permanently deleted and moved to a new URL.',
      },
      {
        id: 'b',
        text: 'When duplicate or near-duplicate URLs (such as filtered or UTM-tagged product views) must remain accessible to users while signaling one preferred URL for search engines to index.',
      },
      {
        id: 'c',
        text: 'When you want to completely block Googlebot from crawling sensitive admin files.',
      },
      {
        id: 'd',
        text: 'When migrating an entire domain from HTTP to HTTPS.',
      },
    ],
    correctOptionIds: ['b'],
    explanation:
      'A `301` redirect permanently sends both users and crawlers to a new URL. A `rel="canonical"` tag keeps duplicate/parameterized pages usable for visitors while providing a strong hint telling Google which URL should consolidate ranking signals and appear in search results.',
    topicTag: 'Canonical vs 301',
    points: 15,
  },
  {
    id: 'q-m3-2',
    moduleId: 'mod-3',
    type: 'match',
    difficulty: 'intermediate',
    question:
      'Match each Core Web Vital metric to what it measures and its "Good" threshold.',
    matchPairs: [
      { left: 'LCP (Largest Contentful Paint)', right: 'Loading speed of the largest visible element — Good: ≤ 2.5 seconds' },
      { left: 'INP (Interaction to Next Paint)', right: 'Page responsiveness to user clicks/taps/keys — Good: ≤ 200 ms' },
      { left: 'CLS (Cumulative Layout Shift)', right: 'Unexpected visual layout movement — Good: ≤ 0.1' },
    ],
    explanation:
      'Google’s three current Core Web Vitals measure Loading (LCP ≤ 2.5s), Interactivity (INP ≤ 200 ms, which replaced FID in March 2024), and Visual Stability (CLS ≤ 0.1).',
    topicTag: 'Core Web Vitals',
    points: 15,
  },
  {
    id: 'q-m3-3',
    moduleId: 'mod-3',
    type: 'true_false',
    difficulty: 'beginner',
    question:
      'True or False: Disallowing a URL in `robots.txt` is the most reliable way to remove a page that is already indexed from Google Search results.',
    correctBoolean: false,
    explanation:
      'False. `robots.txt` controls crawling, not indexing. If other pages link to a disallowed URL, Google can still index it without seeing its content (often showing a bare URL). To de-index a page, allow crawling and serve a `noindex` meta tag or `X-Robots-Tag` header (or require authentication / return 404/410).',
    topicTag: 'Technical SEO',
    points: 10,
  },
  {
    id: 'q-m3-4',
    moduleId: 'mod-3',
    type: 'multi_select',
    difficulty: 'intermediate',
    question:
      'Which technical issues can Screaming Frog SEO Spider (free version up to 500 URLs) identify during a site crawl? (Select all that apply.)',
    options: [
      { id: 'a', text: 'Broken internal links returning 404 status codes' },
      { id: 'b', text: 'Multi-hop redirect chains and 302 temporary redirects' },
      { id: 'c', text: 'Duplicate or missing `<title>` tags and meta descriptions' },
      { id: 'd', text: 'Missing or conflicting canonical tags' },
      { id: 'e', text: 'Your competitors’ private Google Ads credit card billing history' },
    ],
    correctOptionIds: ['a', 'b', 'c', 'd'],
    explanation:
      'Screaming Frog crawls public HTML/HTTP responses to uncover 404s, redirect chains, duplicate/missing titles, meta descriptions, heading hierarchies, alt text, and canonical/directive errors. It cannot access private ad billing data.',
    topicTag: 'Screaming Frog Audit',
    points: 15,
  },
  {
    id: 'q-m3-5',
    moduleId: 'mod-3',
    type: 'fill_blank',
    difficulty: 'intermediate',
    question:
      'The Core Web Vital metric that replaced FID in March 2024 to measure overall page responsiveness to user interactions is called ________.',
    correctText: 'interaction to next paint|inp',
    explanation:
      'Interaction to Next Paint (INP) replaced First Input Delay (FID) as a Core Web Vital in March 2024. It assesses the latency of all click, tap, and keyboard interactions across the entire lifespan of a page visit.',
    topicTag: 'Core Web Vitals',
    points: 10,
  },
  {
    id: 'q-m3-6',
    moduleId: 'mod-3',
    type: 'case_study',
    difficulty: 'advanced',
    scenarioContext:
      'Two weeks after relaunching a 200-page dental clinic website with redesigned URLs (e.g., `/services/implants` changed to `/treatments/dental-implants`), organic clicks dropped 58% in Google Search Console. Crawling the old URLs shows HTTP 404 errors, while the new pages are self-canonicalized and listed in `sitemap.xml`.',
    question:
      'Which prioritized fix will recover the lost organic visibility fastest?',
    options: [
      {
        id: 'a',
        text: 'Add every old 404 URL into `robots.txt` so Google stops noticing them.',
      },
      {
        id: 'b',
        text: 'Map every old URL 1-to-1 to its closest new equivalent using permanent `301` redirects, update internal links directly to the new URLs, and inspect key pages in Search Console.',
      },
      {
        id: 'c',
        text: 'Delete `sitemap.xml` and buy 100 directory backlinks to the homepage.',
      },
      {
        id: 'd',
        text: 'Wait 12 months because Google always keeps 404 pages ranked permanently.',
      },
    ],
    correctOptionIds: ['b'],
    explanation:
      'Changing URL slugs without 1-to-1 `301` redirects severs accumulated backlinks, rankings, and user bookmarks. Mapping old URLs to their exact new counterparts with `301` redirects transfers ranking signals and restores organic traffic quickly while clean internal links avoid redirect hops.',
    topicTag: 'Site Migration & 301s',
    points: 25,
  },

  // =========================================================================
  // MODULE 4: Content Marketing & Copywriting (q-m4-1 to q-m4-5)
  // =========================================================================
  {
    id: 'q-m4-1',
    moduleId: 'mod-4',
    type: 'mcq',
    difficulty: 'beginner',
    question:
      'In copywriting, what does the acronym **PAS** stand for?',
    options: [
      { id: 'a', text: 'Price, Audience, Strategy' },
      { id: 'b', text: 'Problem, Agitate, Solve' },
      { id: 'c', text: 'Plan, Automate, Scale' },
      { id: 'd', text: 'Persona, Angle, Search' },
    ],
    correctOptionIds: ['b'],
    explanation:
      'PAS stands for Problem, Agitate, Solve: name the reader’s exact pain point, intensify the emotional or business cost of ignoring it, and present your product or guide as the clear solution.',
    topicTag: 'Copywriting Frameworks',
    points: 10,
  },
  {
    id: 'q-m4-2',
    moduleId: 'mod-4',
    type: 'match',
    difficulty: 'intermediate',
    question:
      'Match each copywriting framework to its core structural focus.',
    matchPairs: [
      { left: 'AIDA', right: 'Attention → Interest → Desire → Action' },
      { left: 'FAB', right: 'Features → Advantages → Benefits' },
      { left: 'BAB', right: 'Before → After → Bridge' },
      { left: 'PAS', right: 'Problem → Agitate → Solve' },
    ],
    explanation:
      'Different frameworks shine in different placements: AIDA structures landing pages and ads, PAS hooks pain-driven readers, FAB turns specs into outcomes, and BAB illustrates transformation.',
    topicTag: 'Copywriting Frameworks',
    points: 15,
  },
  {
    id: 'q-m4-3',
    moduleId: 'mod-4',
    type: 'true_false',
    difficulty: 'beginner',
    question:
      'True or False: Statistics, legal claims, and citations generated by ChatGPT or Google Gemini should always be verified against primary sources before publishing client content.',
    correctBoolean: true,
    explanation:
      'True. Generative AI models can hallucinate plausible-sounding statistics, outdated policies, or fabricated citations. Fact-checking every claim protects brand credibility, legal compliance, and SEO E-E-A-T.',
    topicTag: 'AI Fact-Checking & Ethics',
    points: 10,
  },
  {
    id: 'q-m4-4',
    moduleId: 'mod-4',
    type: 'multi_select',
    difficulty: 'intermediate',
    question:
      'Which components should a strong SEO Content Brief include before a writer starts drafting? (Select all that apply.)',
    options: [
      { id: 'a', text: 'Target primary keyword, secondary terms, and verified search intent' },
      { id: 'b', text: 'Target persona, funnel stage, and primary call-to-action (CTA)' },
      { id: 'c', text: 'Suggested H2/H3 outline addressing SERP gaps and unique brand expertise' },
      { id: 'd', text: 'Internal linking targets and authoritative sources to verify' },
      { id: 'e', text: 'A requirement to stuff the exact keyword into every single sentence' },
    ],
    correctOptionIds: ['a', 'b', 'c', 'd'],
    explanation:
      'High-performing content briefs align search intent, persona needs, unique E-E-A-T angles, structured headings, internal links, and CTAs. Keyword stuffing harms readability and violates Google spam policies.',
    topicTag: 'Content Briefs',
    points: 15,
  },
  {
    id: 'q-m4-5',
    moduleId: 'mod-4',
    type: 'scenario',
    difficulty: 'intermediate',
    scenarioContext:
      'A B2B cybersecurity blog ranks #3 for "SOC 2 compliance checklist" and gets 4,000 organic visits per month, yet generates almost zero newsletter signups or consultation clicks. Most readers scroll less than 20% down the page and leave after seeing four dense 150-word intro paragraphs explaining what cybersecurity is.',
    question:
      'Which editorial update will most improve engagement and conversions?',
    options: [
      {
        id: 'a',
        text: 'Cut the generic throat-clearing intro, deliver a scannable checklist immediately above the fold, add visual callouts, and place a contextual "Download the Editable Spreadsheet" CTA mid-article.',
      },
      {
        id: 'b',
        text: 'Double the article length with extra definitions of the internet.',
      },
      {
        id: 'c',
        text: 'Add three unclosable pop-ups before the headline loads.',
      },
      {
        id: 'd',
        text: 'Change the font size to 10px so more paragraphs fit on screen.',
      },
    ],
    correctOptionIds: ['a'],
    explanation:
      'Searchers looking for a "checklist" already know what cybersecurity is—they want fast, scannable action steps. Matching intent quickly, improving visual hierarchy, and embedding a relevant lead magnet (editable checklist) converts passive traffic into leads.',
    topicTag: 'Conversion Copywriting',
    points: 20,
  },

  // =========================================================================
  // MODULE 5: Social Media Marketing (q-m5-1 to q-m5-5)
  // =========================================================================
  {
    id: 'q-m5-1',
    moduleId: 'mod-5',
    type: 'mcq',
    difficulty: 'beginner',
    question:
      'Which static image aspect ratio maximizes vertical screen real estate in the standard Instagram feed without being awkwardly cropped?',
    options: [
      { id: 'a', text: '16:9 landscape (1920 × 1080 px)' },
      { id: 'b', text: '4:5 portrait (1080 × 1350 px)' },
      { id: 'c', text: '21:9 ultrawide banner (2560 × 1080 px)' },
      { id: 'd', text: '1:3 panoramic strip' },
    ],
    correctOptionIds: ['b'],
    explanation:
      'The 4:5 portrait aspect ratio (1080 × 1350 px) occupies significantly more vertical space in mobile feeds than square (1:1) or landscape (16:9) posts, improving scroll-stopping visibility and carousel readability.',
    topicTag: 'Platform Specifications',
    points: 10,
  },
  {
    id: 'q-m5-2',
    moduleId: 'mod-5',
    type: 'match',
    difficulty: 'beginner',
    question:
      'Match each social platform to the primary content format or metric most aligned with its strengths.',
    matchPairs: [
      { left: 'YouTube (Long-Form)', right: 'Searchable tutorials measured by thumbnail CTR and average view duration' },
      { left: 'LinkedIn', right: 'B2B thought leadership carousels, frameworks, and professional insights' },
      { left: 'Instagram Reels', right: 'Short vertical discovery video driven by 3-second hook retention and shares' },
      { left: 'Pinterest', right: 'Visual discovery engine driving evergreen outbound website saves and clicks' },
    ],
    explanation:
      'Each platform has distinct user intent and algorithms. Winning social strategies tailor format, pacing, and KPIs natively rather than cross-posting identical assets blindly.',
    topicTag: 'Platform Strategy',
    points: 15,
  },
  {
    id: 'q-m5-3',
    moduleId: 'mod-5',
    type: 'true_false',
    difficulty: 'beginner',
    question:
      'True or False: Posting low-effort content three times a day always outperforms publishing three high-retention, hook-driven posts per week focused on saves and shares.',
    correctBoolean: false,
    explanation:
      'False. Modern social algorithms prioritize viewer satisfaction signals—watch time, completion rate, saves, shares, and meaningful comments—over raw posting volume. Weak filler content lowers average engagement and burns out audiences.',
    topicTag: 'Organic Social Algorithms',
    points: 10,
  },
  {
    id: 'q-m5-4',
    moduleId: 'mod-5',
    type: 'multi_select',
    difficulty: 'intermediate',
    question:
      'Inside YouTube Studio, which metrics help diagnose why a video isn’t getting recommended more widely? (Select all that apply.)',
    options: [
      { id: 'a', text: 'Impressions Click-Through Rate (CTR) on title and thumbnail' },
      { id: 'b', text: 'Audience Retention Curve showing exact 30-second and mid-video drop-offs' },
      { id: 'c', text: 'Average View Duration / Average Percentage Viewed' },
      { id: 'd', text: 'Traffic sources (Browse, Suggested, YouTube Search)' },
      { id: 'e', text: 'Your monitor’s brightness level while uploading' },
    ],
    correctOptionIds: ['a', 'b', 'c', 'd'],
    explanation:
      'YouTube’s recommendation engine heavily weighs thumbnail/title CTR (packaging) and watch time/retention (content satisfaction), segmented by traffic source so you know whether Browse, Suggested, or Search viewers are bouncing.',
    topicTag: 'YouTube Studio Analytics',
    points: 15,
  },
  {
    id: 'q-m5-5',
    moduleId: 'mod-5',
    type: 'scenario',
    difficulty: 'intermediate',
    scenarioContext:
      'A fitness coach’s funny gym meme Reels regularly hit 50,000+ views, yet her DM inquiries and coaching bio-link clicks remain near zero. Her captions say nothing about her coaching program and her bio lacks a clear offer.',
    question:
      'What strategic adjustment fixes the gap between views and leads?',
    options: [
      {
        id: 'a',
        text: 'Stop making all video and only post text quotes.',
      },
      {
        id: 'b',
        text: 'Keep high-reach Reels aligned to the target buyer’s real pain points, add value-driven carousels/stories for trust, clarify the bio value proposition, and include a specific single CTA (e.g., keyword DM or free starter plan).',
      },
      {
        id: 'c',
        text: 'Buy 10,000 fake followers so the profile looks bigger.',
      },
      {
        id: 'd',
        text: 'Turn off comments on every Reel.',
      },
    ],
    correctOptionIds: ['b'],
    explanation:
      'Broad entertainment drives views (reach) from non-buyers. Pairing targeted educational/problem-aware hooks with trust-building content (carousels, testimonials, stories) and a clear bio + frictionless CTA turns attention into qualified inquiries.',
    topicTag: 'Social Funnel & Conversion',
    points: 20,
  },

  // =========================================================================
  // MODULE 6: Google Ads & SEM (q-m6-1 to q-m6-5)
  // =========================================================================
  {
    id: 'q-m6-1',
    moduleId: 'mod-6',
    type: 'mcq',
    difficulty: 'intermediate',
    question:
      'Which three components make up Google Ads Quality Score (1–10 diagnostic rating)?',
    options: [
      {
        id: 'a',
        text: 'Max CPC Bid, Daily Budget, and Account Age',
      },
      {
        id: 'b',
        text: 'Expected Click-Through Rate (CTR), Ad Relevance, and Landing Page Experience',
      },
      {
        id: 'c',
        text: 'Bounce Rate, Follower Count, and Domain Authority',
      },
      {
        id: 'd',
        text: 'Impression Share, Quality Grade, and Brand Sentiment',
      },
    ],
    correctOptionIds: ['b'],
    explanation:
      'Quality Score is a diagnostic tool (1–10) built from three factors: Expected CTR, Ad Relevance, and Landing Page Experience. Improving these boosts ad quality inside Ad Rank and helps lower effective CPCs.',
    topicTag: 'Quality Score',
    points: 15,
  },
  {
    id: 'q-m6-2',
    moduleId: 'mod-6',
    type: 'match',
    difficulty: 'intermediate',
    question:
      'Match each Google Ads keyword match type to how it controls which searches can trigger your ad.',
    matchPairs: [
      { left: 'Exact Match [keyword]', right: 'Searches with the same meaning or intent as the keyword' },
      { left: 'Phrase Match "keyword"', right: 'Searches that include the meaning of the keyword' },
      { left: 'Broad Match keyword', right: 'Searches related to the keyword using signals like recent searches and landing page' },
      { left: 'Negative Keyword -term', right: 'Prevents ads from showing on irrelevant queries (e.g., -free, -jobs)' },
    ],
    explanation:
      'Match types balance control and reach. Exact offers tightest intent, Phrase balances specificity with query variants, Broad relies heavily on Smart Bidding and conversion data, and Negative keywords block wasted spend.',
    topicTag: 'Google Ads Match Types',
    points: 15,
  },
  {
    id: 'q-m6-3',
    moduleId: 'mod-6',
    type: 'true_false',
    difficulty: 'intermediate',
    question:
      'True or False: In Google Ads Search auctions, the advertiser with the highest Max CPC bid always wins Position #1.',
    correctBoolean: false,
    explanation:
      'False. Position is determined by **Ad Rank**, which considers your bid, auction-time ad quality (Expected CTR, Ad Relevance, Landing Page Experience), Ad Rank thresholds, auction competitiveness, search context, and the expected impact of ad assets/formats.',
    topicTag: 'Ad Rank & Auctions',
    points: 10,
  },
  {
    id: 'q-m6-4',
    moduleId: 'mod-6',
    type: 'fill_blank',
    difficulty: 'intermediate',
    question:
      'If a Google Search campaign spends $600 and drives 300 clicks, the resulting metric of $2.00 is called ________.',
    correctText: 'cpc|cost per click|cost-per-click',
    explanation:
      'Cost Per Click (CPC) = Total Ad Spend ÷ Total Clicks. Here, $600 ÷ 300 clicks = $2.00 CPC.',
    topicTag: 'Paid Search Formulas',
    points: 10,
  },
  {
    id: 'q-m6-5',
    moduleId: 'mod-6',
    type: 'case_study',
    difficulty: 'advanced',
    scenarioContext:
      'A local plumbing company runs Broad Match Search ads for "emergency plumber" spending $2,400/month. Metrics: 8.2% CTR, $6.00 CPC (400 clicks), but only 3 phone calls (0.75% conversion rate). Opening the Search Terms report reveals 45% of clicks came from "how to fix leaking pipe diy", "plumbing apprenticeship jobs", and "free plumbing courses".',
    question:
      'What should be your immediate optimization action?',
    options: [
      {
        id: 'a',
        text: 'Increase the daily budget by 50% so Google has more data.',
      },
      {
        id: 'b',
        text: 'Add negative keywords (`diy`, `how to`, `jobs`, `apprenticeship`, `free`, `courses`), shift core terms to Phrase/Exact match until clean conversion tracking matures, and send clicks to a dedicated mobile-first emergency call landing page.',
      },
      {
        id: 'c',
        text: 'Turn off Google Search ads and switch exclusively to Pinterest.',
      },
      {
        id: 'd',
        text: 'Remove call assets and phone numbers from the ad to test brand recall.',
      },
    ],
    correctOptionIds: ['b'],
    explanation:
      'Broad Match without strong Smart Bidding/conversion signals matched informational and job-seeking queries. Blocking wasted spend via negative keywords, tightening match types, and aligning to a fast emergency landing page immediately improves conversion rate and CPA.',
    topicTag: 'Search Terms Optimization',
    points: 25,
  },

  // =========================================================================
  // MODULE 7: Meta Ads & Paid Social (q-m7-1 to q-m7-5)
  // =========================================================================
  {
    id: 'q-m7-1',
    moduleId: 'mod-7',
    type: 'mcq',
    difficulty: 'intermediate',
    question:
      'What is the core difference between a **Custom Audience** and a **Lookalike Audience** in Meta Ads?',
    options: [
      {
        id: 'a',
        text: 'Custom Audiences target cold strangers; Lookalike Audiences only retarget past purchasers.',
      },
      {
        id: 'b',
        text: 'Custom Audiences re-engage warm people who already interacted with your brand or appear in your customer list; Lookalike Audiences find new cold prospects sharing behavioral traits with a source Custom Audience.',
      },
      {
        id: 'c',
        text: 'Lookalike Audiences do not require any source seed data to build.',
      },
      {
        id: 'd',
        text: 'Custom Audiences are only available on Google Ads, never on Meta.',
      },
    ],
    correctOptionIds: ['b'],
    explanation:
      'Custom Audiences use first-party/engagement data (Pixel/CAPI visitors, customer lists, IG/FB engagers, video viewers) for warm retargeting or exclusions. Lookalike Audiences use that seed to prospect new cold audiences similar to your best customers.',
    topicTag: 'Custom vs Lookalike Audiences',
    points: 15,
  },
  {
    id: 'q-m7-2',
    moduleId: 'mod-7',
    type: 'true_false',
    difficulty: 'intermediate',
    question:
      'True or False: When running both the browser-based Meta Pixel and the server-side Conversions API (CAPI) simultaneously, passing a matching `event_id` parameter prevents duplicate event counting via deduplication.',
    correctBoolean: true,
    explanation:
      'True. Running Pixel + CAPI together maximizes event resilience against ad blockers and cookie limits, and sending an identical `event_id` (and event name) lets Meta deduplicate overlapping browser/server events accurately.',
    topicTag: 'Meta CAPI & Deduplication',
    points: 15,
  },
  {
    id: 'q-m7-3',
    moduleId: 'mod-7',
    type: 'fill_blank',
    difficulty: 'intermediate',
    question:
      'If a Meta ad generates 40,000 impressions across 10,000 unique people reached, the resulting average of 4.0 exposures per person is called ________.',
    correctText: 'frequency|ad frequency',
    explanation:
      'Frequency = Impressions ÷ Reach. Here, 40,000 ÷ 10,000 = 4.0. Rising frequency paired with declining CTR and rising CPA is a classic signal of ad fatigue.',
    topicTag: 'Paid Social Metrics',
    points: 10,
  },
  {
    id: 'q-m7-4',
    moduleId: 'mod-7',
    type: 'multi_select',
    difficulty: 'advanced',
    question:
      'Which symptoms and corrective actions apply when diagnosing Meta Ads creative fatigue? (Select all that apply.)',
    options: [
      { id: 'a', text: 'Rising Frequency alongside steadily dropping CTR and increasing CPA' },
      { id: 'b', text: 'Introducing fresh creative concepts, hooks, and formats (UGC, static comparison, founder video)' },
      { id: 'c', text: 'Refreshing only the punctuation mark or duplicating the exact same winning ad 10 times into the same tiny audience' },
      { id: 'd', text: 'Broadening audience constraints to reduce repetitive overlap' },
    ],
    correctOptionIds: ['a', 'b', 'd'],
    explanation:
      'Ad fatigue occurs when the same people see the same ad too often, driving CTR down and CPA up. True fixes include testing genuinely new angles/hooks/formats and reducing audience tightness so Meta’s delivery algorithm finds fresh pockets of buyers.',
    topicTag: 'Creative Fatigue & Testing',
    points: 20,
  },
  {
    id: 'q-m7-5',
    moduleId: 'mod-7',
    type: 'scenario',
    difficulty: 'advanced',
    scenarioContext:
      'A Shopify skincare store notices that browser-only Meta Pixel tracking misses ~28% of purchases made by mobile shoppers using ad blockers or strict browser privacy settings, hurting campaign optimization and Lookalike seed quality.',
    question:
      'What technical upgrade should the marketing team prioritize?',
    options: [
      {
        id: 'a',
        text: 'Disable all conversion tracking and optimize purely for Post Engagement.',
      },
      {
        id: 'b',
        text: 'Implement the Meta Conversions API (CAPI) alongside the Pixel with `event_id` deduplication and hashed customer match parameters (email/phone) to raise Event Match Quality.',
      },
      {
        id: 'c',
        text: 'Switch exclusively to Traffic objective campaigns targeting 18–21-year-olds.',
      },
      {
        id: 'd',
        text: 'Manually paste every customer’s unhashed password into Ads Manager.',
      },
    ],
    correctOptionIds: ['b'],
    explanation:
      'CAPI transmits purchase events directly server-to-server from Shopify to Meta, bypassing many client-side blockers. Deduplication avoids double-counting, and securely hashed first-party match parameters boost Event Match Quality (EMQ) so Meta optimizes for real buyers.',
    topicTag: 'Conversions API (CAPI)',
    points: 20,
  },

  // =========================================================================
  // MODULE 8: Analytics, GA4, Reporting & Sheets (q-m8-1 to q-m8-5)
  // =========================================================================
  {
    id: 'q-m8-1',
    moduleId: 'mod-8',
    type: 'mcq',
    difficulty: 'intermediate',
    question:
      'In Google Analytics 4 (GA4), which three conditions qualify a session as an **Engaged Session** (any ONE is enough)?',
    options: [
      {
        id: 'a',
        text: 'Lasts longer than 10 seconds (default), OR triggers at least 1 Key Event, OR has 2 or more pageviews/screenviews.',
      },
      {
        id: 'b',
        text: 'Scrolls exactly 100%, clicks 3 outbound links, AND completes a purchase.',
      },
      {
        id: 'c',
        text: 'Arrives only from Google Organic Search on a desktop browser.',
      },
      {
        id: 'd',
        text: 'Lasts longer than 5 minutes AND submits two newsletter forms.',
      },
    ],
    correctOptionIds: ['a'],
    explanation:
      'GA4 defines an Engaged Session as any session lasting >10 seconds (configurable up to 60s), recording at least 1 Key Event, or generating 2+ page/screen views. Engagement Rate = Engaged Sessions ÷ Total Sessions.',
    topicTag: 'GA4 Engagement Rate',
    points: 15,
  },
  {
    id: 'q-m8-2',
    moduleId: 'mod-8',
    type: 'match',
    difficulty: 'intermediate',
    question:
      'Match each Google Sheets / Excel formula to its practical marketing reporting task.',
    matchPairs: [
      { left: '=SUMIF(A:A, "Google", C:C)', right: 'Totals total ad spend or revenue only for rows labeled "Google"' },
      { left: '=COUNTIF(B:B, "SQL")', right: 'Counts how many CRM leads reached Sales Qualified Lead status' },
      { left: '=XLOOKUP(A2, E:E, F:F, "Missing")', right: 'Fetches a campaign’s mapped channel or owner flexibly without column-order limits' },
      { left: '=IF(D2>3, "Scale", "Review")', right: 'Flags campaigns automatically based on whether ROAS exceeds 3.0' },
    ],
    explanation:
      '`=SUMIF` aggregates conditional totals, `=COUNTIF` counts conditional rows, `=XLOOKUP` replaces fragile `VLOOKUP` index numbers with exact matching and fallback handling, and `=IF` applies decision thresholds.',
    topicTag: 'Sheets & Excel Formulas',
    points: 15,
  },
  {
    id: 'q-m8-3',
    moduleId: 'mod-8',
    type: 'true_false',
    difficulty: 'intermediate',
    question:
      'True or False: In GA4, if a channel drives 1,000 sessions and 620 are Engaged Sessions (62% Engagement Rate), the GA4 Bounce Rate is 38%.',
    correctBoolean: true,
    explanation:
      'True. In GA4, Bounce Rate is literally the inverse of Engagement Rate (`1 − Engagement Rate`), representing the percentage of sessions that were NOT engaged.',
    topicTag: 'GA4 Metrics',
    points: 10,
  },
  {
    id: 'q-m8-4',
    moduleId: 'mod-8',
    type: 'fill_blank',
    difficulty: 'intermediate',
    question:
      'In March 2024, Google renamed GA4 "Conversions" to ________ to clearly separate behavioral measurement from Google Ads conversions.',
    correctText: 'key event|key events',
    explanation:
      'Google renamed GA4 "Conversions" to **Key Events** in 2024. The term "Conversions" is now reserved for actions imported/measured directly in Google Ads to prevent cross-platform reporting confusion.',
    topicTag: 'GA4 Key Events',
    points: 10,
  },
  {
    id: 'q-m8-5',
    moduleId: 'mod-8',
    type: 'case_study',
    difficulty: 'advanced',
    scenarioContext:
      'After launching an email newsletter, influencer link-in-bio push, and downloadable PDF campaign, a marketer checks GA4 Traffic Acquisition and sees a massive spike in **Direct / (none)** sessions—yet Email and Influencer show almost zero sessions.',
    question:
      'What is the most likely measurement error causing this misattribution?',
    options: [
      {
        id: 'a',
        text: 'Users typed the full URL from memory after seeing the newsletter.',
      },
      {
        id: 'b',
        text: 'Missing UTM parameters (`utm_source`, `utm_medium`, `utm_campaign`) on email, PDF, and influencer links, causing GA4 to lose referrer context and bucket those visits into Direct.',
      },
      {
        id: 'c',
        text: 'Looker Studio deleted all Referral traffic retroactively.',
      },
      {
        id: 'd',
        text: 'Email traffic is prohibited from appearing in GA4.',
      },
    ],
    correctOptionIds: ['b'],
    explanation:
      'Email clients, PDFs, mobile apps, and dark-social shares often strip referrer headers. Without consistent lowercase UTM tags (`utm_source`, `utm_medium`, `utm_campaign`), GA4 classifies those visits as Direct / (none), ruining channel ROI analysis.',
    topicTag: 'UTM Tracking & Attribution',
    points: 25,
  },

  // =========================================================================
  // MODULE 9: Email Marketing & CRM (q-m9-1 to q-m9-4)
  // =========================================================================
  {
    id: 'q-m9-1',
    moduleId: 'mod-9',
    type: 'match',
    difficulty: 'intermediate',
    question:
      'Match each email authentication DNS standard to its exact security role.',
    matchPairs: [
      { left: 'SPF', right: 'Lists authorized sending IP addresses/servers allowed to send mail for your domain' },
      { left: 'DKIM', right: 'Adds a cryptographic digital signature verifying the email wasn’t altered in transit' },
      { left: 'DMARC', right: 'Sets receiver policy (none/quarantine/reject) on SPF/DKIM alignment failures and enables reports' },
    ],
    explanation:
      'SPF authorizes senders, DKIM proves message integrity with public/private key cryptography, and DMARC enforces domain alignment and tells inbox providers how to handle spoofing failures.',
    topicTag: 'SPF, DKIM & DMARC',
    points: 15,
  },
  {
    id: 'q-m9-2',
    moduleId: 'mod-9',
    type: 'mcq',
    difficulty: 'intermediate',
    question:
      'An email campaign delivers 10,000 messages, gets 2,500 unique opens, and 500 unique clicks. What is the **Click-to-Open Rate (CTOR)**—and why is it useful alongside Open Rate?',
    options: [
      {
        id: 'a',
        text: '5% CTOR; it measures deliverability against hard bounces.',
      },
      {
        id: 'b',
        text: '20% CTOR (500 ÷ 2,500); it isolates how persuasive the email body/CTA was among people who actually opened, though Open Rate itself can be inflated by Apple Mail Privacy Protection (MPP).',
      },
      {
        id: 'c',
        text: '25% CTOR (2,500 ÷ 10,000); it measures subject line length.',
      },
      {
        id: 'd',
        text: '50% CTOR; it counts how many subscribers forwarded the email.',
      },
    ],
    correctOptionIds: ['b'],
    explanation:
      'Click Rate = 500 ÷ 10,000 = 5%. Open Rate = 2,500 ÷ 10,000 = 25%. CTOR = Unique Clicks ÷ Unique Opens = 500 ÷ 2,500 = 20%. Always interpret open-dependent metrics cautiously due to Apple MPP pre-loading tracking pixels.',
    topicTag: 'Email Metrics & CTOR',
    points: 15,
  },
  {
    id: 'q-m9-3',
    moduleId: 'mod-9',
    type: 'true_false',
    difficulty: 'beginner',
    question:
      'True or False: Buying a cold list of 50,000 emails and blasting promotional offers with no opt-in is a fast, safe way to improve domain sender reputation in Mailchimp or HubSpot.',
    correctBoolean: false,
    explanation:
      'False. Purchased lists lack consent, trigger spam complaints, hit spam traps, spike hard bounces, violate privacy regulations (GDPR/CAN-SPAM), and can get your domain blacklisted or your ESP account suspended.',
    topicTag: 'Deliverability & Compliance',
    points: 10,
  },
  {
    id: 'q-m9-4',
    moduleId: 'mod-9',
    type: 'scenario',
    difficulty: 'intermediate',
    scenarioContext:
      'A B2B coaching agency generates 120 MQLs/month via Meta Lead Forms synced into HubSpot CRM. Marketing celebrates low Cost Per Lead ($12), yet the sales team closes only 1 deal/month and complains that leads say "I forgot I filled out a form" when called 4 days later.',
    question:
      'Which two CRM/process improvements will most rapidly fix conversion from lead to sale?',
    options: [
      {
        id: 'a',
        text: 'Delete HubSpot deal stages and stop tracking lead sources.',
      },
      {
        id: 'b',
        text: 'Trigger an instant automated welcome email/SMS acknowledging the inquiry and set automated HubSpot tasks/notifications so sales follows up within minutes—plus add one qualifying question to improve intent.',
      },
      {
        id: 'c',
        text: 'Lower the Meta ad budget to $0 and rely only on faxed flyers.',
      },
      {
        id: 'd',
        text: 'Send a 10-page PDF contract before speaking to the lead.',
      },
    ],
    correctOptionIds: ['b'],
    explanation:
      'Speed-to-lead decays dramatically after the first 5–15 minutes—calling 4 days later guarantees cold recall. Combining instant confirmation nurturing, fast CRM assignment SLAs, and light qualification dramatically boosts MQL→SQL and close rates.',
    topicTag: 'CRM & Lead Handoff',
    points: 20,
  },

  // =========================================================================
  // MODULE 10: AI Marketing, Portfolio & Freelancing (q-m10-1 to q-m10-4)
  // =========================================================================
  {
    id: 'q-m10-1',
    moduleId: 'mod-10',
    type: 'mcq',
    difficulty: 'beginner',
    question:
      'Which prompt structure consistently produces higher-quality, usable marketing outputs from generative AI tools like ChatGPT or Gemini?',
    options: [
      {
        id: 'a',
        text: 'A vague one-sentence prompt like "Write an ad for my business."',
      },
      {
        id: 'b',
        text: 'Role/Context + Target Audience + Specific Task + Tone/Constraints + Desired Output Format (e.g., table or 3 variations).',
      },
      {
        id: 'c',
        text: 'Typing the brand name in ALL CAPS five times.',
      },
      {
        id: 'd',
        text: 'Pasting unedited private client passwords and requesting random slogans.',
      },
    ],
    correctOptionIds: ['b'],
    explanation:
      'Specific inputs yield specific outputs. Supplying role, product context, audience pain points, constraints (word count, forbidden clichés), and output structure dramatically cuts editing time and improves brand voice consistency.',
    topicTag: 'AI Prompt Engineering',
    points: 10,
  },
  {
    id: 'q-m10-2',
    moduleId: 'mod-10',
    type: 'multi_select',
    difficulty: 'intermediate',
    question:
      'When presenting self-initiated (simulated) portfolio projects in a digital marketing job interview, which practices earn trust from hiring managers? (Select all that apply.)',
    options: [
      { id: 'a', text: 'Clearly label the project as a simulated case study rather than inventing fake client revenue' },
      { id: 'b', text: 'Walk through real research artifacts (keyword sheets, audit findings, ad copy tests, UTMs)' },
      { id: 'c', text: 'Share one limitation or assumption and what you would test next with a real budget' },
      { id: 'd', text: 'Fabricate screenshots showing $500,000 in live ad spend you never managed' },
    ],
    correctOptionIds: ['a', 'b', 'c'],
    explanation:
      'Hiring managers respect honesty and rigorous process. Showing transparent simulated deliverables, tool fluency, and diagnostic thinking beats fabricated claims that collapse quickly under follow-up interview questions.',
    topicTag: 'Portfolio & Interviews',
    points: 15,
  },
  {
    id: 'q-m10-3',
    moduleId: 'mod-10',
    type: 'true_false',
    difficulty: 'beginner',
    question:
      'True or False: When reporting marketing performance to a business owner or CFO, leading with total impressions and follower count is sufficient to prove positive Return on Investment (ROI).',
    correctBoolean: false,
    explanation:
      'False. Executives evaluate ROI using revenue, gross margin contribution, CAC, qualified pipeline, and payback period. Channel metrics like impressions and followers should appear only as supporting diagnostics explaining what moved the needle.',
    topicTag: 'Client Reporting & Strategy',
    points: 10,
  },
  {
    id: 'q-m10-4',
    moduleId: 'mod-10',
    type: 'scenario',
    difficulty: 'advanced',
    scenarioContext:
      'You are pitching a local dental clinic with a modest $1,200/month total paid media budget. They want to launch Google Search, YouTube brand videos, Meta Awareness, LinkedIn Ads, and TikTok Ads all simultaneously in Month 1.',
    question:
      'What is the most commercially responsible recommendation?',
    options: [
      {
        id: 'a',
        text: 'Split $1,200 equally across all five platforms ($240 each) so the brand is everywhere.',
      },
      {
        id: 'b',
        text: 'Focus budget on the highest-intent local channels first—Google Business Profile + tight-radius Google Search for active dental intent (plus optional small Meta retargeting)—after verifying call/form tracking, before expanding.',
      },
      {
        id: 'c',
        text: 'Put 100% into LinkedIn B2B ads targeting corporate CEOs globally.',
      },
      {
        id: 'd',
        text: 'Refuse to set up conversion tracking so the clinic focuses on impressions.',
      },
    ],
    correctOptionIds: ['b'],
    explanation:
      'Spreading $1,200 across five platforms starves every algorithm of learning data. Local urgent/high-intent services capture fastest ROI via Google Business Profile (free) + localized Google Search ads, measured by tracked calls and booked appointments.',
    topicTag: 'Budget Prioritization',
    points: 20,
  },

  // =========================================================================
  // FINAL EXAM CROSS-MODULE SCENARIO & CASE STUDIES (q-final-1 to q-final-10)
  // =========================================================================
  {
    id: 'q-final-1',
    moduleId: 'mod-1',
    type: 'case_study',
    difficulty: 'advanced',
    scenarioContext:
      'An e-commerce brand sells an ergonomic desk lamp for $100 AOV. Direct product cost (COGS), shipping, and payment processing fees total $60 per order—leaving a $40 gross profit margin (40%). Their agency celebrates achieving a 2.0x ROAS on Meta Ads.',
    question:
      'What is the brand’s true break-even ROAS, and is the 2.0x ROAS campaign profitable?',
    options: [
      { id: 'a', text: 'Break-even ROAS is 1.5x; 2.0x ROAS is strongly profitable.' },
      { id: 'b', text: 'Break-even ROAS is 2.5x (1 ÷ 0.40); at 2.0x ROAS the brand loses $10 gross margin per order before fixed overhead.' },
      { id: 'c', text: 'Break-even ROAS is 4.0x; the brand loses $100 per sale.' },
      { id: 'd', text: 'ROAS cannot be compared against gross profit margin.' },
    ],
    correctOptionIds: ['b'],
    explanation:
      'Break-even ROAS = `1 ÷ Gross Margin %` = `1 ÷ 0.40` = **2.5x**. At 2.0x ROAS ($50 ad spend to earn $100 revenue), deducting $60 COGS/shipping leaves -$10 loss per order. Always tether ROAS targets to real unit economics.',
    topicTag: 'Break-Even ROAS & Unit Economics',
    points: 25,
  },
  {
    id: 'q-final-2',
    moduleId: 'mod-2',
    type: 'scenario',
    difficulty: 'intermediate',
    scenarioContext:
      'A seasonal outdoor gear retailer plans to promote insulated hiking jackets. You need to confirm WHEN demand surges, WHAT offers competitors run during peak season, and WHICH non-brand terms already bring impressions.',
    question:
      'Which combined research workflow produces a complete launch calendar?',
    options: [
      {
        id: 'a',
        text: 'Check 3-year seasonality in Google Trends, inspect competitor promo angles/dates in Meta Ad Library & Ads Transparency Center, and pull page-1/2 query impressions from Google Search Console.',
      },
      {
        id: 'b',
        text: 'Launch campaigns randomly in mid-July because CPCs are lower.',
      },
      {
        id: 'c',
        text: 'Use only Mailchimp bounce reports to estimate outdoor gear demand.',
      },
      {
        id: 'd',
        text: 'Ask an AI chatbot to guess exact competitor profit margins without verifying.',
      },
    ],
    correctOptionIds: ['a'],
    explanation:
      'Combining multi-year Google Trends curves, competitor ad transparency archives, and first-party Search Console queries aligns inventory, creative offers, SEO refreshes, and paid launch timing ahead of peak demand.',
    topicTag: 'Cross-Channel Launch Planning',
    points: 20,
  },
  {
    id: 'q-final-3',
    moduleId: 'mod-3',
    type: 'case_study',
    difficulty: 'advanced',
    scenarioContext:
      'An online shoe store with 300 real product pages discovers Google has indexed 14,500 URLs—almost all duplicate combinations like `/sneakers?color=red&size=9&sort=price-asc`. Organic rankings on core category pages are declining due to crawl bloat and diluted signals.',
    question:
      'What is the cleanest technical SEO strategy to fix faceted filter bloat without breaking customer filtering?',
    options: [
      {
        id: 'a',
        text: 'Remove all size and color filters from the store immediately.',
      },
      {
        id: 'b',
        text: 'Keep high-demand static category pages indexable with self-canonicals, canonicalize or `noindex,follow` low-value sort/multi-parameter URLs (or block endless crawlable combinations thoughtfully), and keep only clean preferred URLs in `sitemap.xml`.',
      },
      {
        id: 'c',
        text: '301-redirect every filtered shoe URL to the homepage.',
      },
      {
        id: 'd',
        text: 'Add every `?sort=` parameter URL into `sitemap.xml` twice.',
      },
    ],
    correctOptionIds: ['b'],
    explanation:
      'Faceted navigation easily creates thousands of near-duplicate URLs. Controlling indexation (canonicals / `noindex,follow` on low-value combos, plus disciplined internal linking and clean sitemaps) preserves UX while consolidating crawl budget and ranking power onto core pages.',
    topicTag: 'Faceted Navigation & Crawl Budget',
    points: 25,
  },
  {
    id: 'q-final-4',
    moduleId: 'mod-4',
    type: 'scenario',
    difficulty: 'intermediate',
    scenarioContext:
      'Your content team invests 25 hours publishing one original, data-backed "2026 Home Solar Buyer’s Guide". Publishing it on the blog and sharing one link on Twitter/X generated minimal traffic.',
    question:
      'Which repurposing workflow extracts maximum multi-channel ROI from that single pillar asset?',
    options: [
      {
        id: 'a',
        text: 'Delete the guide after 7 days if it does not rank #1 immediately.',
      },
      {
        id: 'b',
        text: 'Atomize it into native assets: a LinkedIn carousel of key findings, 3 short-form video hooks (Reels/Shorts), a downloadable PDF checklist lead magnet, a dedicated email newsletter issue with UTM links, and outreach to journalists/blogs citing the original data.',
      },
      {
        id: 'c',
        text: 'Copy-paste the exact 3,500 words into five Instagram photo captions.',
      },
      {
        id: 'd',
        text: 'Post the identical raw link 12 times in one afternoon.',
      },
    ],
    correctOptionIds: ['b'],
    explanation:
      'Content atomization turns high-effort research into native formats tailored to SEO, social discovery, email nurturing, and PR/backlink earning—multiplying reach without repeating the core research.',
    topicTag: 'Content Repurposing Engine',
    points: 20,
  },
  {
    id: 'q-final-5',
    moduleId: 'mod-5',
    type: 'case_study',
    difficulty: 'intermediate',
    scenarioContext:
      'A DTC kitchenware brand grows to 45,000 Instagram followers purely from viral recipe Reels, yet GA4 shows Organic Social contributes less than 1.5% of total website revenue.',
    question:
      'Which metric + content shift transforms this audience into revenue?',
    options: [
      {
        id: 'a',
        text: 'Measure outbound clicks (with UTMs), saves, and email signups; add product-in-use demo stories, shoppable highlights, recipe-to-product landing pages, and a low-friction cookbook email opt-in.',
      },
      {
        id: 'b',
        text: 'Stop measuring GA4 revenue completely and focus on follower count.',
      },
      {
        id: 'c',
        text: 'Switch exclusively to posting black-and-white stock quotes.',
      },
      {
        id: 'd',
        text: 'Remove the website URL from the Instagram bio.',
      },
    ],
    correctOptionIds: ['a'],
    explanation:
      'Top-of-funnel reach without owned-list capture or product bridges stalls revenue. Tracking UTM clicks/email signups and building clear bridges (product demos, Stories links, lead magnet recipe PDF) converts followers into owned subscribers and buyers.',
    topicTag: 'Social-to-Revenue Attribution',
    points: 20,
  },
  {
    id: 'q-final-6',
    moduleId: 'mod-6',
    type: 'case_study',
    difficulty: 'advanced',
    scenarioContext:
      'A Google Ads account runs a Performance Max (PMax) campaign reporting an impressive 7.5x ROAS. However, total business revenue stayed flat month-over-month. Adding brand exclusions and inspecting insights shows 70% of PMax conversions came from users searching the exact brand name already ranked #1 organically.',
    question:
      'What strategic insight explains the flat total revenue?',
    options: [
      {
        id: 'a',
        text: 'Performance Max broke Google Analytics 4 permanently.',
      },
      {
        id: 'b',
        text: 'Branded search cannibalization inflated PMax’s reported ROAS by capturing existing customers/brand demand rather than generating incremental new-customer growth.',
      },
      {
        id: 'c',
        text: 'The website needs a lower LCP score before PMax can target non-brand buyers.',
      },
      {
        id: 'd',
        text: 'The advertiser should double the PMax budget immediately with no brand controls.',
      },
    ],
    correctOptionIds: ['b'],
    explanation:
      'Blended ROAS looks artificially high when automated campaigns lean heavily on branded queries that already convert organically. Separating branded vs non-branded reporting and applying brand exclusions reveals true incremental customer acquisition.',
    topicTag: 'Brand Cannibalization & Incrementality',
    points: 25,
  },
  {
    id: 'q-final-7',
    moduleId: 'mod-7',
    type: 'case_study',
    difficulty: 'advanced',
    scenarioContext:
      'When scaling Meta Ads from $200/day to $1,000/day, an apparel brand’s CPA jumped from $28 to $59 in 10 days. Inspecting Ads Manager reveals 6 overlapping ad sets targeting nearly identical broad interests, 30-day frequency jumped to 5.8 on the single video ad, and CAPI Event Match Quality dropped to 4.1/10.',
    question:
      'Which coordinated turnaround plan addresses all three root causes?',
    options: [
      {
        id: 'a',
        text: 'Consolidate overlapping ad sets to stop auction self-competition and exit learning limited, deploy a fresh batch of diverse creatives to cut fatigue, and repair CAPI hashed match parameters.',
      },
      {
        id: 'b',
        text: 'Split the budget into 30 tiny $33/day ad sets using the same single video.',
      },
      {
        id: 'c',
        text: 'Switch the conversion event from Purchase to Landing Page View.',
      },
      {
        id: 'd',
        text: 'Ignore frequency and cut product prices in half immediately.',
      },
    ],
    correctOptionIds: ['a'],
    explanation:
      'Fragmented ad sets split learning signals and overlap auctions, one stale ad rapidly fatigues at scale, and poor Event Match Quality degrades algorithm targeting. Consolidating structure, refreshing creatives, and strengthening CAPI restores efficient scaling.',
    topicTag: 'Scaling Paid Social Diagnostics',
    points: 25,
  },
  {
    id: 'q-final-8',
    moduleId: 'mod-8',
    type: 'case_study',
    difficulty: 'advanced',
    scenarioContext:
      'In a monthly executive review, Meta Ads Manager claims 180 purchases (7-day click / 1-day view), Google Ads claims 140 purchases, while Shopify/Stripe recorded only 240 actual orders totaling $120,000 revenue on $30,000 total ad spend across all channels.',
    question:
      'Why do platform purchase counts exceed real orders—and what top-line efficiency metric should guide budget allocation?',
    options: [
      {
        id: 'a',
        text: 'Shopify dropped 80 orders; trust the sum of both ad platforms (320 orders).',
      },
      {
        id: 'b',
        text: 'Cross-channel overlap and differing attribution windows (e.g., view-through vs last-click) double-count multi-touch journeys. Pair clean GA4 UTMs (`=XLOOKUP` joined to order revenue) with blended **MER** (Total Revenue ÷ Total Ad Spend = 4.0x).',
      },
      {
        id: 'c',
        text: 'Google Ads only tracks organic clicks, not paid clicks.',
      },
      {
        id: 'd',
        text: 'Delete GA4 and rely strictly on Meta 1-day view estimates.',
      },
    ],
    correctOptionIds: ['b'],
    explanation:
      'When a buyer sees a Meta ad and later clicks a Google Search ad, both platforms take credit under their own rules. Never add platform-reported conversions together. Anchor executives on blended **Marketing Efficiency Ratio (MER)** (`$120,000 ÷ $30,000 = 4.0x`) and actual bank/CRM revenue alongside GA4 attribution views.',
    topicTag: 'Attribution Reconciliation & MER',
    points: 25,
  },
  {
    id: 'q-final-9',
    moduleId: 'mod-9',
    type: 'scenario',
    difficulty: 'advanced',
    scenarioContext:
      'After switching email sending platforms, a brand’s newsletters start landing in Gmail spam folders. Spam complaint rate jumped to 0.45%, DMARC fails alignment, and 35% of the list hasn’t opened or clicked in over 9 months.',
    question:
      'Which immediate remediation sequence restores inbox placement?',
    options: [
      {
        id: 'a',
        text: 'Send twice as many promotional emails tomorrow to push through the spam filter.',
      },
      {
        id: 'b',
        text: 'Fix DNS authentication immediately (verify aligned SPF, DKIM, and DMARC + one-click unsubscribe), pause sends to unengaged 9-month subscribers (sunset/suppress them), and rebuild sender reputation with high-engagement segments first.',
      },
      {
        id: 'c',
        text: 'Hide the unsubscribe link using white text on a white background.',
      },
      {
        id: 'd',
        text: 'Use ALL CAPS and exclamation marks in every subject line.',
      },
    ],
    correctOptionIds: ['b'],
    explanation:
      'Major inbox providers (Gmail/Yahoo) enforce bulk sender authentication (SPF, DKIM, DMARC), easy one-click unsubscribe, and low spam complaint rates (ideally <0.1% and definitely below 0.3%). Suppressing dead contacts and mailing engaged subscribers rapidly repairs domain reputation.',
    topicTag: 'Deliverability Recovery',
    points: 25,
  },
  {
    id: 'q-final-10',
    moduleId: 'mod-10',
    type: 'case_study',
    difficulty: 'advanced',
    scenarioContext:
      'Your 90-day capstone client is a B2B HR software startup with strong blog traffic (45,000 visits/month), healthy social impressions, rising paid CAC ($1,900 vs $1,100 target), a 0.4% website-to-demo conversion rate, and a 6% demo-to-close rate (down from 15%).',
    question:
      'In what order should you sequence your 90-day optimization roadmap for fastest commercial impact?',
    options: [
      {
        id: 'a',
        text: 'Fix measurement & funnel leaks first (Days 1–30: GA4 Key Events, UTMs, CRM speed-to-lead, landing page CRO, pause wasted broad-match spend), test intent-aligned paid/email nurture assets (Days 31–60), then scale winning acquisition channels backed by blended CAC/LTV (Days 61–90).',
      },
      {
        id: 'b',
        text: 'Triple top-of-funnel TikTok awareness ad spend in Week 1 without fixing the 0.4% conversion rate or 6% close rate.',
      },
      {
        id: 'c',
        text: 'Publish 100 unedited AI blog posts targeting unrelated lifestyle keywords.',
      },
      {
        id: 'd',
        text: 'Change the company’s logo font three times across the 90 days.',
      },
    ],
    correctOptionIds: ['a'],
    explanation:
      'Scaling traffic into a leaky bucket multiplies wasted CAC. Fixing measurement integrity, landing-page conversion friction, wasted ad spend, and sales handoff first compounds the ROI of every subsequent SEO, content, email, and paid acquisition dollar.',
    topicTag: '90-Day Full-Funnel Strategy',
    points: 25,
  },
];
