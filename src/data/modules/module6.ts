import { Module } from '../../types/lms';
import { buildLesson, buildSixCategoryQA } from '../contentHelpers';

export const module6: Module = {
  id: 'mod-6',
  number: 6,
  code: 'MOD-06',
  title: 'Google Ads + Search Advertising',
  shortTitle: 'Google Ads',
  description:
    'Master intent-driven paid search marketing from account architecture and Keyword Planner research to Responsive Search Ads, Smart Bidding, Quality Score, conversion tracking, and search terms optimization. All exercises are designed for zero-spend simulation and campaign planning using free tools—live ad spend is strictly optional.',
  durationHours: 14,
  theoryHours: 3.5,
  practicalHours: 10.5,
  difficulty: 'intermediate',
  skillKey: 'google_ads',
  finalDeliverableTitle: 'Google Ads Campaign',
  accentColor: '#ea580c',
  tools: [
    {
      name: 'Google Ads (Planning / No-Spend Setup)',
      cost: 'Free',
      note: 'Use Expert Mode without billing to access Keyword Planner and practice account navigation. Launching live campaigns is optional.',
    },
    {
      name: 'Google Keyword Planner',
      cost: 'Free',
      note: 'Discover keyword ideas, competition levels, seasonal trends, and estimated top-of-page CPC bid ranges.',
    },
    {
      name: 'Google Ads Transparency Center',
      cost: 'Free',
      note: 'Inspect verified advertisers’ active Search, Display, and Video ads for free with no login required.',
    },
    {
      name: 'Google Sheets / Microsoft Excel',
      cost: 'Freemium',
      note: 'Build keyword sheets, negative lists, ad group hierarchies, RSA character-count checkers, budget forecasts, and simulated reports.',
    },
    {
      name: 'Google Tag Manager & Tag Assistant',
      cost: 'Free',
      note: 'Plan and debug conversion tags, event triggers, and enhanced conversion parameters without modifying live budgets.',
    },
    {
      name: 'Google Analytics 4 (Demo Property)',
      cost: 'Free',
      note: 'Practice reviewing paid search acquisition, landing page engagement, and key events safely using anonymized data.',
    },
    {
      name: 'Google PageSpeed Insights',
      cost: 'Free',
      note: 'Audit mobile load speed and Core Web Vitals to evaluate and improve Landing Page Experience.',
    },
  ],
  chapters: [
    // =========================================================================
    // CHAPTER 1
    // =========================================================================
    {
      id: 'm6-c1',
      moduleId: 'mod-6',
      number: 1,
      title: 'Google Ads Foundations & Account Structure',
      description:
        'Understand how paid search works, why Google Ads captures high-intent demand, and how to architect a scalable Account → Campaign → Ad Group → Keyword & Ad hierarchy without spending a dollar.',
      estimatedHours: 2,
      topicsCovered: [
        'Introduction to Google Ads',
        'Paid Search Marketing (PPC)',
        'Google Ads Account Structure',
        'Campaigns & Campaign Settings',
        'Ad Groups & Tight Theme Grouping',
        'Search Campaigns Architecture',
      ],
      lessons: [
        buildLesson({
          id: 'm6-c1-l1',
          moduleId: 'mod-6',
          chapterId: 'm6-c1',
          title: 'Google Ads Foundations, Paid Search & Scalable Account Structure',
          durationMinutes: 120,
          level: 'intermediate',
          introduction:
            'Every second, millions of people type explicit problems, questions, and buying requests into Google Search. Unlike social ads that interrupt scrolling, Google Search Ads answer active intent at the exact moment a prospect is looking for a solution. In this lesson, you will learn how the Google Ads ecosystem operates and how professionals structure accounts, campaigns, and ad groups so budgets stay controlled and data stays actionable—all practiced in a safe, zero-spend planning environment.',
          learningObjectives: [
            'Explain how paid search (PPC) differs from SEO and interruption-based social advertising.',
            'Navigate the 4-tier Google Ads hierarchy: Account, Campaign, Ad Group, and Keywords/Ads.',
            'Choose appropriate Search campaign settings including goal, network, location, language, and ad schedule.',
            'Design tightly themed ad groups that map cleanly to dedicated landing pages.',
            'Build a complete simulated Google Ads account architecture blueprint without launching paid ads.',
          ],
          meaningAndDefinition:
            'Google Ads is Google’s online advertising platform where businesses bid to display ads across Google Search, YouTube, the Display Network, Gmail, Discover, and Maps. Paid Search (commonly called PPC, or Pay-Per-Click) specifically refers to text-based ads that appear at the top or bottom of Google’s Search Engine Results Page (SERP) when a user enters a query matching an advertiser’s keywords. Advertisers typically pay only when a user clicks an ad, though impression-based options exist for awareness formats.',
          detailedExplanation: [
            'Think of Google Search like a massive digital shopping mall directory where shoppers walk up and say exactly what they need: "emergency plumber near me", "payroll software for small business", or "vegan running shoes size 10". SEO helps your store rank organically in that directory over months, while Paid Search rents prime visibility right at the top immediately—provided your ad is relevant and your bid is competitive.',
            'Every Google Ads account follows a strict nested hierarchy, similar to folders inside folders on your computer: (1) Account Level holds billing, user access, linked tools (GA4, Merchant Center, Search Console), and global conversion settings. (2) Campaign Level controls your daily budget, bidding strategy, geographic targeting, language, networks, and ad schedule. (3) Ad Group Level groups closely related keywords together with ads designed specifically for that theme. (4) Keyword, Ad & Asset Level contains the actual targeting triggers, Responsive Search Ads (RSAs), and supporting assets such as sitelinks and callouts.',
            'Why does structure matter so much? Imagine a dental clinic putting "teeth whitening", "root canal emergency", and "kids braces" inside one single ad group. A searcher looking for an urgent root canal would see a generic ad mentioning whitening specials, lower click-through rate (CTR), weaker Quality Score, higher cost per click (CPC), and wasted budget. Clean separation into distinct campaigns (by service priority, geography, or budget) and tightly themed ad groups (by specific sub-intent) lets every searcher see a mirror reflection of their exact query.',
            'When building a Search campaign, you must also configure Networks carefully. By default, Google often pre-selects "Search Partners" and "Display Network" (Search Network with Display Select). Experienced practitioners almost always uncheck the Display Network on dedicated Search campaigns so pure high-intent search budget is not diluted into lower-intent banner clicks, and they evaluate Search Partners separately once baseline data is gathered.',
            'Note on safe practice: You do NOT need to launch a live paid campaign or spend real money to learn Google Ads architecture. Professionals routinely design entire account builds in Google Sheets, Mind Maps, or Google Ads Editor (offline free desktop software) for client approval before billing is ever turned on. Live ad spend in this module is strictly optional.',
          ],
          importantTerminology: [
            {
              term: 'Paid Search (PPC)',
              definition: 'Search engine advertising where advertisers pay per click to show text ads above or below organic results based on query relevance and auction rank.',
              example: 'Paying when a user clicks an ad triggered by "CRM software pricing".',
            },
            {
              term: 'SERP (Search Engine Results Page)',
              definition: 'The page Google displays after a user searches a query, combining paid ads, local map packs, AI/featured snippets, and organic links.',
              example: 'Up to 4 text ads may appear above organic listings on high-commercial queries.',
            },
            {
              term: 'Campaign',
              definition: 'The structural layer inside Google Ads where you set daily budget, bidding strategy, location targeting, networks, and overall objective.',
              example: 'Campaign: "US | Search | Emergency Plumbing".',
            },
            {
              term: 'Ad Group',
              definition: 'A tightly focused cluster inside a campaign containing closely related keywords and tailored ads that share the same landing page.',
              example: 'Ad Group: "Burst Pipe Repair" separated from "Water Heater Install".',
            },
            {
              term: 'Search Partners & Display Expansion',
              definition: 'Optional secondary networks bundled into Search campaign defaults; Search Partners include non-Google search sites, while Display Expansion places text ads on third-party websites.',
              example: 'Disable Display Expansion inside pure Search campaigns to preserve budget control.',
            },
            {
              term: 'Naming Convention',
              definition: 'A standardized label pattern applied to campaigns and ad groups so teams can filter, analyze, and audit performance instantly.',
              example: 'GEO | Channel | Objective | Service (e.g., IN-BLR | Search | Leads | Dental Implants).',
            },
          ],
          howItWorks: [
            '1. A business defines a clear conversion objective (e.g., phone calls, quote form submissions, online purchases).',
            '2. An advertiser creates a Google Ads account and maps separate Campaigns for distinct budgets, regions, or service lines.',
            '3. Within each Campaign, Ad Groups organize narrow intent clusters so ad headlines mirror keyword phrasing.',
            '4. A user enters a query on Google Search; Google runs an instantaneous real-time auction among eligible ads matching that query.',
            '5. Eligible ads are scored using Ad Rank (bid, expected CTR, ad relevance, landing page experience, assets, and context).',
            '6. Winning ads appear on the SERP; the advertiser is charged only when a user clicks (CPC model), then sends traffic to a relevant landing page.',
          ],
          whyBusinessesUseIt: [
            'Captures bottom-of-funnel, ready-to-buy demand immediately instead of waiting 6–12 months for organic SEO rankings.',
            'Provides granular geographic, device, time-of-day, and query-level control over where every dollar goes.',
            'Delivers transparent, measurable ROI when connected properly to conversion tracking.',
            'Allows rapid testing of new offers, pricing pages, or geographic markets before scaling investment.',
            'Complements SEO by defending brand terms and capturing clicks on competitive commercial queries.',
          ],
          typesAndCategories: [
            {
              name: 'Search Campaigns',
              description: 'Text ads on Google Search results targeting active keyword intent. The backbone of lead generation and direct-response marketing.',
              example: 'A B2B accounting firm targeting "outsourced bookkeeping services".',
            },
            {
              name: 'Brand vs. Non-Brand Search Campaigns',
              description: 'Separating searches that include your company name (Brand) from generic category searches (Non-Brand) to prevent branded efficiency from masking weak acquisition performance.',
              example: 'Campaign A: "Brand - BrightSmile Dental" vs. Campaign B: "Non-Brand - Cosmetic Dentistry".',
            },
            {
              name: 'Display & YouTube Campaigns (Awareness Context)',
              description: 'Visual banner and video campaigns shown while users browse sites or watch videos. Best for awareness and remarketing rather than active search capture.',
              example: 'Showing a short explainer video on YouTube to visitors who viewed pricing.',
            },
            {
              name: 'Shopping & Performance Max (PMax)',
              description: 'Product-feed campaigns for e-commerce (Shopping) and AI-driven cross-channel campaigns (PMax) spanning Search, YouTube, Display, Discover, Gmail, and Maps.',
              example: 'An online shoe store promoting SKU images with live prices on Google Shopping.',
            },
          ],
          realWorldExamples: [
            {
              brandOrScenario: 'Simulated: BrightSmile Dental Studio (Local Lead Gen)',
              context: 'A multi-service dental clinic wants high-value implant and Invisalign inquiries without wasting budget on routine cleaning searches or low-margin emergencies.',
              outcome: 'Simulated blueprint splits budget into 3 separate Search campaigns (Implants, Clear Aligners, Brand Protection) with 2–3 tight ad groups each, disabling Display Expansion and restricting locations to "Presence: People in or regularly in your targeted locations" within an 8 km radius.',
              isSimulated: true,
            },
            {
              brandOrScenario: 'Simulated: TaskFlow CRM (B2B SaaS)',
              context: 'A growing project-management SaaS originally ran all keywords inside one "Software" campaign, making it impossible to prioritize high-converting enterprise queries.',
              outcome: 'Simulated restructuring separates Brand, Category ("team task management software"), Competitor Alternatives, and Role-Specific ("marketing agency workflow tool") campaigns so each receives an independent budget cap and custom landing page.',
              isSimulated: true,
            },
          ],
          professionalUseCases: [
            'Auditing inherited client accounts to split bloated single-campaign setups into controlled budgets.',
            'Drafting pre-launch Google Ads architecture decks for stakeholder approval before spending budget.',
            'Structuring multi-location franchise accounts with standardized naming conventions.',
            'Isolating Brand protection campaigns so agency reports show true net-new acquisition metrics.',
          ],
          toolsRequired: [
            { name: 'Google Ads Interface (No-Spend Mode)', cost: 'Free', purpose: 'Explore Account, Campaign, and Ad Group settings safely without enabling billing.' },
            { name: 'Google Sheets', cost: 'Free', purpose: 'Build and share structured account blueprints with naming conventions and settings.' },
            { name: 'Google Ads Transparency Center', cost: 'Free', purpose: 'Study real verified competitors’ active search messaging and formats.' },
          ],
          toolTutorials: [
            {
              toolName: 'Google Ads Account Blueprint (Google Sheets Simulation)',
              costType: 'Free',
              requiresLiveAccount: false,
              steps: [
                'Create a Google Sheet titled "Module6_Account_Architecture_[Brand]".',
                'Add columns: Campaign Name, Campaign Type, Goal, Daily Budget (Simulated), Bid Strategy, Locations (Presence Only), Networks, Ad Schedule, Ad Group Name, Theme Summary, Target Landing Page URL.',
                'Create at least 1 Brand campaign and 2 Non-Brand Search campaigns using a consistent pipe-separated naming convention.',
                'Map 2–3 tightly themed ad groups under each Non-Brand campaign so every ad group points to the most relevant landing page.',
                'Explicitly note "Display Network: OFF" and "Location Option: Presence Only" inside your campaign settings columns.',
              ],
              outputPreview: 'Sheet tab "Architecture" showing 3 campaigns, 7 ad groups, standardized names, and simulated daily budgets summing to $100/day.',
            },
            {
              toolName: 'Google Ads Transparency Center Competitive Scan',
              costType: 'Free',
              requiresLiveAccount: false,
              steps: [
                'Visit https://adstransparency.google.com/ (no login or billing required).',
                'Search a real brand in your chosen industry and select your target country.',
                'Filter format to "Text" to examine Search ads specifically.',
                'Screenshot or log 3 recurring messaging angles (offers, trust signals, CTAs) into a "Competitor Notes" tab of your Sheet.',
              ],
              outputPreview: 'Logged competitor patterns identifying common headline claims and service angles.',
            },
          ],
          practicalDemonstration: {
            title: 'Simulated Architecture: BrightSmile Dental Studio',
            scenario: 'Designing a clean Search account structure with a simulated monthly planning budget of $1,500 ($50/day) focused on high-margin dental treatments.',
            steps: [
              'Separate campaigns by business priority so high-ticket Dental Implants cannot be starved by high-volume Invisalign clicks.',
              'Create a small Brand Protection campaign (5–10% of budget) so reporting separates loyal searchers from net-new leads.',
              'Turn off Display Expansion and restrict targeting to "Presence" (people physically in/regularly in the clinic service area).',
              'Group each service into focused ad groups with unique landing pages.',
            ],
            sampleOutput: `[SIMULATED ACCOUNT ARCHITECTURE — NO LIVE SPEND]
Account: BrightSmile Dental Studio (Planning Draft)
Global Settings: Time Zone (CST) | Currency (USD) | Auto-Tagging: ON

1. US-ATX | Search | Brand | Leads
   - Budget: $5/day (Simulated) | Networks: Google Search Only
   - Ad Group 1A: Brand Core → / (Homepage)
   - Ad Group 1B: Brand Reviews & Location → /austin-location

2. US-ATX | Search | Non-Brand | Dental Implants
   - Budget: $25/day (Simulated) | Networks: Google Search Only | Location: Presence (8 mi)
   - Ad Group 2A: Single Tooth Implant → /dental-implants
   - Ad Group 2B: Implant Cost & Financing → /implant-pricing

3. US-ATX | Search | Non-Brand | Invisalign
   - Budget: $20/day (Simulated) | Networks: Google Search Only | Location: Presence (8 mi)
   - Ad Group 3A: Invisalign Near Me → /invisalign-austin
   - Ad Group 3B: Invisalign Cost → /invisalign-pricing`,
            note: 'All budget allocations and account parameters above are simulated planning examples; no live ad spend is required.',
          },
          handsOnAssignment: {
            title: 'Draft Your Search Account Architecture Blueprint',
            instructions: [
              'Pick a business (real local brand, e-commerce concept, B2B SaaS, or fictional startup).',
              'Design a 3-campaign Search architecture (1 Brand + 2 Non-Brand service/product campaigns) in Google Sheets.',
              'Add 2–3 tightly themed ad groups under each campaign with mapped landing page paths.',
              'Document campaign settings: Goal, Networks, Location Option (Presence vs. Interest), Language, and Simulated Daily Budget.',
            ],
            deliverable: 'A 1-tab Google Sheet or structured Markdown hierarchy table titled Account Architecture Blueprint.',
            estimatedMinutes: 30,
          },
          expectedPracticalOutput:
            'A clean, standardized 3-campaign Search architecture diagram/spreadsheet with 6–8 tightly themed ad groups, explicit network/location guardrails, and clear landing page mappings—ready for stakeholder review with $0 spent.',
          commonMistakes: [
            'Leaving Display Network expansion enabled on a Search campaign, wasting budget on accidental app/banner clicks.',
            'Mixing Brand and Non-Brand keywords in one campaign, which inflates blended CTR and hides weak prospecting ROI.',
            'Choosing "Presence or interest" location targeting for a local business, causing clicks from out-of-country researchers.',
            'Stuffing 30+ unrelated keywords into one giant "All Services" ad group.',
            'Launching Google Ads using Smart Mode defaults instead of switching to Expert Mode for full structural control.',
          ],
          bestPractices: [
            'Use consistent pipe-separated naming conventions from Day 1 so filtering reports takes seconds.',
            'Split campaigns whenever two product lines need separate budgets, margins, geos, or target CPAs.',
            'Use "Presence: People in or regularly in your targeted locations" for local brick-and-mortar advertisers.',
            'Keep ad groups tightly themed around one clear user intent so ad copy mirrors the search query naturally.',
            'Draft and review entire account builds offline in Google Sheets before ever activating billing.',
          ],
          interviewQuestions: [
            {
              question: 'Why should you separate Brand and Non-Brand search campaigns?',
              sampleAnswer: 'Brand searchers already know your company, so they convert at much higher rates and lower CPCs. Mixing them with Non-Brand keywords masks whether generic acquisition campaigns are actually profitable and lets branded traffic consume budget meant for new customer discovery.',
            },
            {
              question: 'What are the key differences between settings controlled at the Campaign level versus the Ad Group level?',
              sampleAnswer: 'Campaign level controls macro constraints: daily budget, bidding strategy, location targeting, languages, networks, and ad schedules. Ad Group level controls micro relevance: the themed keyword cluster, Responsive Search Ads, and default ad group bid adjustments (in manual setups) or landing page alignment.',
            },
          ],
          faqs: [
            {
              question: 'Do I need to enter a credit card or spend money to practice Google Ads?',
              answer: 'No. You can design complete account structures, keyword plans, ads, negative lists, and budget models using Google Sheets, Google Ads Transparency Center, and planning mode without spending any money. Live spend is strictly optional for learners managing real businesses.',
            },
            {
              question: 'How many ad groups should a Search campaign have?',
              answer: 'There is no fixed quota, but small-to-medium Search campaigns typically perform best with 3–7 tightly themed ad groups so each theme accumulates enough conversion data to optimize reliably without fragmenting budget too thinly.',
            },
          ],
          lessonSummary:
            'Google Ads Search campaigns win by aligning active user intent with structured relevance. By organizing accounts into logical Campaigns (controlling budget, location, and networks) and tightly themed Ad Groups (aligning keywords, ads, and landing pages), marketers avoid wasted spend and establish clean reporting foundations—all testable in simulation before spending a dollar.',
          qaItems: buildSixCategoryQA('m6-c1-l1', 'account-structure', {
            basic: {
              q: 'What is the correct structural hierarchy in Google Ads from highest to lowest level?',
              a: 'Account → Campaign → Ad Group → Keywords, Ads & Assets.',
              ex: 'Billing and global access sit at Account level; budget, location, and bidding sit at Campaign level; intent clusters live inside Ad Groups; and actual ads/keywords trigger at the bottom tier.',
              rw: 'A dental clinic creates one Account, separate Campaigns for Implants and Invisalign, Ad Groups for Cost vs. Near Me, and tailored RSAs/keywords inside each.',
              why: 'This nested structure guarantees budgets, locations, and ad messaging inherit cleanly without cross-contamination.',
            },
            intermediate: {
              q: 'When should you split a new Search Campaign instead of just adding another Ad Group?',
              a: 'Create a new Campaign whenever you need a separate daily budget, bidding target (tCPA/tROAS), geographic location, language, network setting, or ad schedule.',
              ex: 'Because budget and geo-targeting cannot be set at the Ad Group level, anything requiring independent spend control demands its own Campaign.',
              rw: 'If emergency plumbing needs 24/7 scheduling while kitchen remodeling runs only Mon–Fri 9–5, they must be separate campaigns.',
              why: 'Campaign boundaries dictate resource and scheduling controls in Google Ads.',
            },
            advanced: {
              q: 'Why does excessive micro-segmentation (e.g., 50 SKAGs on a small budget) often hurt modern Google Ads accounts?',
              a: 'Modern Smart Bidding relies on consolidated conversion signals per campaign and ad group; extreme fragmentation starves individual ad groups of data and slows machine-learning optimization.',
              ex: 'Single Keyword Ad Groups (SKAGs) worked well in manual-bidding eras, but close variants and automated bidding now favor consolidated, intent-themed ad groups (often called Hagakure or STAG—Single Theme Ad Groups).',
              rw: 'A SaaS spending $1,500/month gets stronger results with 4 clean intent-themed ad groups than 40 single-keyword ad groups earning 2 clicks a month each.',
              why: 'Signal density improves both ad-testing statistical confidence and automated bid accuracy.',
            },
            scenario: {
              q: 'A local bakery in Austin runs a Search campaign and notices 35% of clicks came from users in other countries asking for "cake recipes". Which two Campaign settings should you inspect first?',
              a: 'Location targeting option ("Presence" vs. "Presence or interest") and Networks/negative keywords (plus whether Display Expansion is checked).',
              ex: 'Google defaults to "Presence or interest: People in, regularly in, or who’ve shown interest in your targeted locations", which leaks clicks globally to people merely browsing about Austin.',
              rw: 'Switching to "Presence only" immediately stops out-of-area recipe clicks from draining local catering spend.',
              why: 'Location option settings are one of the highest-impact structural leak checks in local Search accounts.',
            },
            interview: {
              q: 'How does Paid Search (PPC) complement SEO inside a balanced digital marketing strategy?',
              a: 'PPC delivers immediate visibility, rapid message/landing-page testing, and granular control on high-converting terms, while SEO compounds long-term zero-click-cost traffic and brand authority.',
              ex: 'PPC search term data can reveal converting queries to build SEO blog/landing pages around, and SEO helps lower reliance on paid CPCs over time.',
              rw: 'A new startup launches Google Ads for instant lead flow while publishing SEO pages targeting the exact keywords proven to convert.',
              why: 'Treating PPC and SEO as collaborative channels lowers blended customer acquisition cost (CAC).',
            },
            faq: {
              q: 'Should Display Network be left ON when setting up a Search campaign?',
              a: 'Generally no. Turn off "Include Google Display Network" inside Search campaigns and create a separate Display campaign only if you specifically plan visual banner ads with its own budget and KPIs.',
              ex: 'Mixing Display inside Search combines passive browsing behavior with active query intent, distorting CTR and conversion rates.',
              rw: 'Simulated audits frequently reveal 10–25% of Search budgets silently leaking into low-intent Display placements when left checked.',
              why: 'Separating networks preserves budget purity and clean performance analysis.',
            },
          }),
          quickQuizIds: ['q-m6-1'],
        }),
      ],
    },

    // =========================================================================
    // CHAPTER 2
    // =========================================================================
    {
      id: 'm6-c2',
      moduleId: 'mod-6',
      number: 2,
      title: 'Keyword Planner, Match Types & Negative Keywords',
      description:
        'Discover profitable commercial search queries using Google Keyword Planner, control traffic precision with Broad, Phrase, and Exact match types, decode search intent, and shield budgets using negative keywords.',
      estimatedHours: 2.5,
      topicsCovered: [
        'Google Keyword Planner',
        'Keyword Match Types (Broad, Phrase, Exact)',
        'Negative Keywords & Conflict Prevention',
        'Search Intent Classification',
      ],
      lessons: [
        buildLesson({
          id: 'm6-c2-l1',
          moduleId: 'mod-6',
          chapterId: 'm6-c2',
          title: 'Keyword Planner, Match Types, Search Intent & Negative Keywords',
          durationMinutes: 150,
          level: 'intermediate',
          introduction:
            'Keywords are the bridge between what a customer thinks and what your ad promises. Pick the wrong intent or match type and your budget vanishes on job seekers, students, and DIY tutorials. Pick the right commercial terms—backed by smart negative keyword lists—and every click brings a qualified prospect closer to converting. This lesson teaches the complete keyword planning and traffic-filtering workflow.',
          learningObjectives: [
            'Use Google Keyword Planner (free planning access) to discover keyword ideas, competition levels, and top-of-page bid ranges.',
            'Differentiate Broad, Phrase, and Exact match types using modern close-variant behavior.',
            'Classify keywords by the 4 search intents: Navigational, Informational, Commercial Investigation, and Transactional.',
            'Build proactive Negative Keyword lists (Account, Campaign, and Ad Group levels) without accidentally blocking profitable queries.',
          ],
          meaningAndDefinition:
            'Keyword Research for Google Ads is the process of identifying high-intent queries potential buyers type into Search, estimating their demand and CPC ranges, and deciding how strictly Google may match user searches to your chosen keywords (Match Types). Negative Keywords act as exclusion filters that prevent your ads from appearing on irrelevant or unprofitable search terms.',
          detailedExplanation: [
            'Google Keyword Planner offers two core workflows: "Discover new keywords" (seed terms or a website URL to uncover fresh keyword ideas) and "Get search volume and forecasts" (paste a curated list to see historical monthly volume ranges, seasonality, and simulated CPC ranges). Note that accounts without active ad spend display broader volume ranges (like 1K–10K), which are still completely usable for comparative planning.',
            'Match types tell Google how tightly a user’s search query must align with your keyword. Think of them as a fishing net: [Exact Match] is a spear—it matches the same meaning or intent tightly (e.g., [buy running shoes] matches "purchase running shoes" or "running shoes buy"). "Phrase Match" is a medium net—it matches searches that include the meaning of your keyword (e.g., "running shoes for flat feet" matches "best shoes for flat feet running"). Broad Match is a giant trawl net—it matches related searches using signals like landing page content, user history, and other keywords in the ad group.',
            'Important modern nuance: Broad Match performs poorly on brand-new accounts with manual bidding and weak conversion data because Google expands reach aggressively. Professionals typically launch new budgets with Phrase and Exact Match to capture high-intent queries cleanly, and selectively test Broad Match later ONLY when Smart Bidding (Maximize Conversions/tCPA/tROAS) has strong conversion history and thorough negative keyword protection.',
            'Search Intent separates profitable clicks from tire-kickers. Informational ("how to whiten teeth at home") rarely buys immediately; Navigational ("youtube login") seeks a specific site; Commercial Investigation ("best CRM for small teams comparison") evaluates options; and Transactional ("hire bookkeeping agency quote") is ready to act. Paid Search focuses budget heavily on Transactional and high-value Commercial Investigation terms.',
            'Negative Keywords are your primary defense against wasted spend. Adding "free", "jobs", "salary", "course", "DIY", or "template" (when you sell done-for-you services) instantly blocks junk clicks. Negative match types work differently from positive ones: negative keywords do NOT include close variants, plurals, or misspellings automatically! If you add negative exact [job], searches for "jobs" may still show unless you also exclude plural forms.',
          ],
          importantTerminology: [
            {
              term: 'Broad Match',
              definition: 'Default match type with no brackets or quotes. Matches queries related to your keyword meaning, including synonyms and user-context signals.',
              example: 'running shoes → may match "best marathon sneakers" or "trail footwear".',
            },
            {
              term: 'Phrase Match ("keyword")',
              definition: 'Enclosed in quotation marks. Triggers ads on queries that include the meaning of your keyword, allowing additional words before or after.',
              example: '"dental implants" → matches "affordable dental implants austin" but not "toothbrushes".',
            },
            {
              term: 'Exact Match ([keyword])',
              definition: 'Enclosed in square brackets. Triggers ads on queries with the same intent or close meaning as your keyword.',
              example: '[invisalign cost] → matches "cost of invisalign" or "invisalign pricing".',
            },
            {
              term: 'Negative Keyword',
              definition: 'An exclusion word or phrase that prevents your ads from displaying when a search query matches it.',
              example: 'Excluding "jobs", "salary", "free", "pdf", "DIY".',
            },
            {
              term: 'Top-of-Page Bid (Low / High Range)',
              definition: 'Keyword Planner’s historical estimate of what advertisers paid for the lower 20% and upper 80% of top-of-page ad placements.',
              example: 'Low range $3.20 / High range $9.80 indicates strong commercial competition.',
            },
            {
              term: 'Negative Keyword Conflict',
              definition: 'When a negative keyword accidentally blocks one of your own active positive keywords from triggering ads.',
              example: 'Adding negative phrase "cheap" inside a campaign bidding on [cheap flight alerts].',
            },
          ],
          howItWorks: [
            '1. Brainstorm seed keywords covering core services, product categories, problems solved, and buying modifiers ("near me", "pricing", "agency", "quote").',
            '2. Run seeds in Google Keyword Planner filtered to target country/city and language.',
            '3. Classify exported keywords by Search Intent and discard purely DIY/research terms for direct-response campaigns.',
            '4. Assign appropriate match types ([Exact] / "Phrase" first; cautious Broad tests only with Smart Bidding).',
            '5. Build a shared Negative Keyword List covering universal exclusions (jobs, free, internships, DIY, competitor logins) and industry-specific mismatches.',
          ],
          whyBusinessesUseIt: [
            'Prevents 20–40% of typical beginner budgets from leaking into irrelevant searches.',
            'Uncovers high-converting long-tail phrases with lower competition and clearer buyer intent.',
            'Grounds simulated budget forecasts in real historical CPC ranges rather than guesswork.',
            'Aligns keyword intent directly to tailored ad headlines and landing pages.',
          ],
          typesAndCategories: [
            {
              name: 'Transactional Intent Keywords',
              description: 'Explicit buying or booking queries ready for immediate conversion.',
              example: '"book dental implant consultation", [hire seo agency].',
            },
            {
              name: 'Commercial Investigation Keywords',
              description: 'Comparison and evaluation searches close to purchasing.',
              example: '"best accounting software for freelancers", "invisalign vs braces cost".',
            },
            {
              name: 'Informational Intent Keywords',
              description: 'Educational or DIY queries suited for SEO blogs/YouTube rather than expensive cold Search ads.',
              example: '"how do dental implants work", "what is bookkeeping".',
            },
            {
              name: 'Navigational Intent Keywords',
              description: 'Users looking for a specific brand or portal login.',
              example: '"brightsmile login", "quickbooks support phone".',
            },
          ],
          realWorldExamples: [
            {
              brandOrScenario: 'Simulated: BrightSmile Dental Studio',
              context: 'Clinic has a simulated $25/day implant budget and sees broad queries like "free dental school implants" and "dental assistant jobs".',
              outcome: 'Simulated keyword sheet keeps 15 high-intent Phrase/Exact keywords ("dental implant specialist", [dental implant cost austin]) and attaches a 25-word Negative Keyword list blocking "free", "school", "jobs", "salary", "course", "insurance login", and "DIY".',
              isSimulated: true,
            },
            {
              brandOrScenario: 'Simulated: TaskFlow CRM',
              context: 'B2B software selling paid annual subscriptions wants to avoid students searching for free spreadsheet templates.',
              outcome: 'Simulated strategy tags "project tracker template excel" as Informational/Excluded and invests in "agency project management software" and "crm tool free trial" (only if offering a trial).',
              isSimulated: true,
            },
          ],
          professionalUseCases: [
            'Building 30–100+ keyword launch matrices organized into ad groups for new client pitches.',
            'Running monthly Search Term hygiene to add fresh negative keywords from live queries.',
            'Creating reusable industry Negative Keyword Lists (e.g., B2B SaaS Universal Exclusions) across client accounts.',
          ],
          toolsRequired: [
            { name: 'Google Keyword Planner', cost: 'Free', purpose: 'Pull keyword ideas, competition index, and Low/High top-of-page bid estimates.' },
            { name: 'Google Sheets', cost: 'Free', purpose: 'Classify intent, assign match types, group keywords, and manage negative lists.' },
            { name: 'Google Search (Incognito / Autocomplete)', cost: 'Free', purpose: 'Discover real phrasing patterns and People Also Ask modifiers.' },
          ],
          toolTutorials: [
            {
              toolName: 'Google Keyword Planner (Zero-Spend Planning Workflow)',
              costType: 'Free',
              requiresLiveAccount: false,
              steps: [
                'Sign in to Google Ads in Expert Mode (if you prefer not to create an account, practice using Google Autocomplete, Trends, and the simulated sample table below).',
                'Navigate to Tools → Planning → Keyword Planner → Discover new keywords.',
                'Enter 3–5 commercial seed phrases (e.g., "dental implants", "tooth implant cost") and set Location & Language.',
                'Sort results by "Avg. monthly searches" and inspect "Top of page bid (low range)" vs "(high range)".',
                'Download CSV and import into Google Sheets to add columns: Intent, Ad Group, Match Type, Priority (High/Med/Low), and Negative? (Y/N).',
              ],
              outputPreview: 'CSV imported into Google Sheets with columns for Keyword, Volume Range, CPC Low/High, Intent, Match Type, and Ad Group.',
            },
          ],
          practicalDemonstration: {
            title: 'Simulated Keyword & Negative Matrix (BrightSmile Dental)',
            scenario: 'Organizing positive high-intent keywords alongside negative exclusions inside one planning sheet.',
            steps: [
              'Group commercial keywords by service theme and assign Phrase/Exact syntax.',
              'Record simulated historical bid ranges so budgets reflect realistic CPC pressure.',
              'List universal negative keywords carefully without triggering conflicts with positive keywords.',
            ],
            sampleOutput: `[SIMULATED KEYWORD SAMPLE — ILLUSTRATIVE RANGES]
Ad Group: Single Tooth Implant
- [dental implant dentist austin]   | Exact  | Intent: Transactional | Est. CPC Range: $6.50–$14.20
- "dental implants near me"         | Phrase | Intent: Transactional | Est. CPC Range: $5.80–$12.90
- "single tooth implant cost"       | Phrase | Intent: Commercial    | Est. CPC Range: $4.90–$10.40

SHARED NEGATIVE LIST: Universal Exclusions (Simulated)
- Broad/Phrase Exclusions: "free", "cheap", "jobs", "job", "salary", "careers",
  "school", "training", "course", "degree", "DIY", "reddit", "youtube", "images",
  "meaning", "definition", "wikipedia", "internship", "dental school"`,
            note: 'CPC ranges above are simulated planning illustrations only, not live account data.',
          },
          handsOnAssignment: {
            title: 'Build a 30-Keyword Sheet & Negative Keyword List',
            instructions: [
              'Select 30 high-intent keywords for your practice business (10 per ad group across 3 ad groups, or spread cleanly across 2 campaigns).',
              'Assign Match Type ([Exact] or "Phrase"; optionally flag up to 3 Broad Match test candidates for later Smart Bidding phases).',
              'Label Search Intent, simulated monthly volume range, and estimated Low/High CPC.',
              'Create a separate Negative Keywords tab listing at least 20 exclusions grouped into Employment, Education/DIY, Price Mismatch, and Competitor/Irrelevant.',
            ],
            deliverable: 'Google Sheet containing a 30-Keyword Planner Tab and a 20+ Negative Keywords Tab.',
            estimatedMinutes: 45,
          },
          expectedPracticalOutput:
            'A structured 30-keyword workbook with explicit match-type formatting, intent tags, ad group assignments, and a conflict-checked negative keyword library.',
          commonMistakes: [
            'Leaving all keywords in Broad Match on Day 1 without conversion data or negative keywords.',
            'Forgetting singular/plural variants in negative keyword lists (negatives do NOT auto-match close variants).',
            'Bidding heavily on informational keywords like "how to..." inside a tight lead-generation budget.',
            'Using quotation marks or brackets inconsistently (e.g., forgetting closing bracket on Exact Match).',
            'Adding a broad negative word like "cost" that blocks high-converting buyers searching "implant cost quote".',
          ],
          bestPractices: [
            'Launch new campaigns primarily with Exact and Phrase match until conversion tracking feeds reliable signals to Smart Bidding.',
            'Keep a master negative keyword list shared across campaigns (Jobs, Free, Courses, Logins) plus campaign-specific exclusions.',
            'Check for negative keyword conflicts before finalizing any list.',
            'Prioritize commercial modifiers: "pricing", "quote", "near me", "agency", "book", "buy", "consultation".',
          ],
          interviewQuestions: [
            {
              question: 'How do negative match types behave differently from positive match types in Google Ads?',
              sampleAnswer: 'Positive keywords match close variants including plurals, misspellings, and same-meaning paraphrases automatically. Negative keywords do NOT match close variants—so excluding "job" will not block "jobs" or "hiring", requiring marketers to list important singular/plural variations explicitly.',
            },
            {
              question: 'When is it appropriate to enable Broad Match keywords?',
              sampleAnswer: 'Broad Match works best when paired with automated Smart Bidding (Target CPA or Target ROAS), mature conversion tracking history, well-aligned landing pages, and proactive negative keyword governance—rarely on a brand-new low-budget manual campaign.',
            },
          ],
          faqs: [
            {
              question: 'Why does Google Keyword Planner show "1K–10K" instead of exact monthly searches?',
              answer: 'Google reserves granular exact volume numbers for accounts with active historical ad spend. For learners and campaign planners, broad ranges combined with relative competition and CPC bands provide more than enough signal to prioritize keywords.',
            },
            {
              question: 'Can I put the same keyword in Phrase and Exact match inside the same ad group?',
              answer: 'Yes—many marketers keep both [keyword] and "keyword" to observe performance differences, though Google prioritizes identical exact matches over broader matches in auctions automatically.',
            },
          ],
          lessonSummary:
            'Keyword research is about quality of intent, not sheer search volume. Combining Google Keyword Planner estimates, disciplined Phrase/Exact match selection, search intent filtering, and conflict-checked negative keyword lists builds a strong shield against wasted clicks before you ever launch an ad.',
          qaItems: buildSixCategoryQA('m6-c2-l1', 'keywords-match-types', {
            basic: {
              q: 'Which match type offers the tightest control over which search queries trigger your ad?',
              a: 'Exact Match (written inside square brackets, e.g., [buy leather boots]).',
              ex: 'Exact Match restricts triggers to queries that share the exact same intent or meaning as your keyword.',
              rw: 'An advertiser with a strict $20/day budget chooses [emergency plumber austin] so they do not pay for "plumbing career options".',
              why: 'Tighter match types sacrifice maximum reach to protect budget relevance and conversion rate.',
            },
            intermediate: {
              q: 'Why is Phrase Match often favored alongside Exact Match during a new campaign launch?',
              a: 'Phrase Match captures valuable longer-tail modifiers (like city names or specific needs) while still preserving the core meaning of your keyword.',
              ex: 'Phrase "dental implants" catches "dental implants financing options near me" without expanding recklessly into general toothcare.',
              rw: 'During Month 1, Phrase Match helps discover winning real user phrases you can later promote to Exact Match.',
              why: 'It strikes an ideal balance between discovery and relevance when historical account data is thin.',
            },
            advanced: {
              q: 'What happens if you add "free" as a Broad negative keyword to a SaaS campaign targeting "project management free trial"?',
              a: 'You create a negative keyword conflict: the negative "free" blocks your own positive keyword "project management free trial" from ever showing an ad.',
              ex: 'Negative keywords override positive keywords. To block "free download" while allowing "free trial", you must add more specific negative phrases like "free download", "free forever", or "free open source".',
              rw: 'SaaS teams routinely audit negative lists so "free trial" or "free demo" queries remain eligible.',
              why: 'Negative exclusions act as hard filters with zero semantic exception for positive terms.',
            },
            scenario: {
              q: 'Your negative list includes the exact negative [internship]. Later, you see budget wasted on "marketing internships paid". Why did your ad still show?',
              a: 'Negative keywords do not automatically cover plurals or additional words; [internship] only blocks that exact singular query.',
              ex: 'Adding broad/phrase negative "internship" and "internships" closes both singular and plural leaks across queries containing those terms.',
              rw: 'E-commerce teams also exclude both "review" and "reviews" if they want to block purely research queries.',
              why: 'Negative match rules are strictly literal without close-variant matching.',
            },
            interview: {
              q: 'How would you explain the difference between a Keyword and a Search Term to a junior marketer?',
              a: 'A Keyword is what the advertiser puts inside Google Ads to target intent; a Search Term is the actual word-for-word query the user typed into Google.',
              ex: 'One Phrase Match keyword ("running shoes") can trigger dozens of distinct Search Terms ("red running shoes men", "flat foot running shoes").',
              rw: 'Advertisers optimize by checking Search Terms reports to add winning terms as keywords and irrelevant ones as negatives.',
              why: 'Confusing keywords with search terms leads to poor match-type and negative-keyword decisions.',
            },
            faq: {
              q: 'How many keywords should go inside one Ad Group?',
              a: 'Aim for roughly 5–20 closely related keywords sharing the exact same intent and landing page. If a keyword needs a different headline message or URL, move it to its own Ad Group.',
              ex: 'Clean themes keep ad relevance high without artificially inflating the number of ad groups.',
              rw: 'Putting "red running shoes" and "kids soccer cleats" together forces generic ads; splitting them lets each headline shine.',
              why: 'Cohesion matters more than hitting an arbitrary keyword count.',
            },
          }),
          quickQuizIds: ['q-m6-2'],
        }),
      ],
    },

    // =========================================================================
    // CHAPTER 3
    // =========================================================================
    {
      id: 'm6-c3',
      moduleId: 'mod-6',
      number: 3,
      title: 'Responsive Search Ads, Copy & Assets',
      description:
        'Write high-CTR Responsive Search Ads within exact character limits, apply persuasion frameworks tailored to search intent, and maximize SERP real estate using Google Ads Assets (formerly Extensions).',
      estimatedHours: 2.5,
      topicsCovered: [
        'Responsive Search Ads (RSAs)',
        'Search Ad Copywriting Frameworks',
        'Ad Extensions / Ad Assets',
      ],
      lessons: [
        buildLesson({
          id: 'm6-c3-l1',
          moduleId: 'mod-6',
          chapterId: 'm6-c3',
          title: 'Responsive Search Ads (RSAs), Ad Copywriting & Ad Assets',
          durationMinutes: 150,
          level: 'intermediate',
          introduction:
            'Even the sharpest keyword strategy fails if nobody clicks your ad—or if the wrong people click it. On a crowded Google results page, your ad fights alongside 3 competing ads, a map pack, and organic links for attention in less than a second. In this lesson, you will master Responsive Search Ads (RSAs), character-counted persuasive copywriting, and Google Ads Assets (previously called Ad Extensions) that make your listings larger, richer, and more clickable.',
          learningObjectives: [
            'Build compliant Responsive Search Ads using up to 15 Headlines (30 chars max), 4 Descriptions (90 chars max), and 2 Display Paths (15 chars max).',
            'Apply smart pinning rules responsibly without starving Google’s testing combinations.',
            'Write benefit-driven, intent-matching ad copy that pre-qualifies clicks and lifts CTR.',
            'Configure essential Ad Assets including Sitelinks, Callouts, Structured Snippets, Call, Location, Price, and Image assets.',
          ],
          meaningAndDefinition:
            'A Responsive Search Ad (RSA) is Google’s default Search ad format. Instead of writing a static 3-headline ad, you supply up to 15 distinct Headlines (max 30 characters each) and up to 4 Descriptions (max 90 characters each). Google dynamically mixes and matches up to 3 Headlines and 2 Descriptions per auction to show the most relevant combination to each searcher. Ad Assets (formerly called Ad Extensions) are extra snippets of useful information—like extra links, phone numbers, pricing, images, and trust badges—that expand your ad’s visual footprint on the SERP at no extra charge to enable.',
          detailedExplanation: [
            'Great RSA writing is modular thinking. Because Google may pair Headline 4 with Headline 11 and Headline 2, every headline must read cleanly on its own and avoid repeating the exact same phrase 10 times. A proven 15-headline recipe includes: 3–4 Keyword/Intent Mirror headlines (matching the ad group theme), 3–4 Core Benefit/Outcome headlines (why choose you), 2–3 Trust & Proof headlines (ratings, years in business, certifications), 2–3 Offer/Risk-Reversal headlines (free consultation, same-day quote, 30-day warranty), and 2–3 Clear CTA headlines (Book Online Today, Get Instant Pricing).',
            'Pinning lets you lock a headline or description into Position 1, 2, or 3—for example, locking a legal disclaimer or guaranteeing your exact target keyword shows in Position 1. However, over-pinning every slot reduces RSA testing flexibility and can drop Google’s Ad Strength indicator. Treat Ad Strength (Poor → Excellent) as a helpful variety checklist rather than the sole measure of profitability; sometimes a concise, tightly pinned ad converts better than a sprawling "Excellent" ad packed with fluffy phrases.',
            'Character limits are strictly enforced: Headlines = 30 characters (spaces count!), Descriptions = 90 characters, and Display URL Paths = 15 characters each (e.g., brightsmile.com/Dental/Implants). Notice that Display Paths are cosmetic trust signals—they do NOT need to match your actual backend URL path character-for-character, though the root domain must match.',
            'Ad Assets are practically mandatory in modern paid search. Not only do they give searchers faster shortcuts (like jumping directly to "Pricing" or clicking to call), they also directly contribute to Ad Rank ("expected impact of ad extensions/assets and ad formats"). While assets don’t show on every single impression, adding comprehensive account- and campaign-level assets dramatically boosts visual dominance and CTR—with clicks on assets billed at the same CPC as a regular headline click.',
            'Editorial discipline matters: Google rejects ads with excessive capitalization ("BUY NOW"), gimmicky punctuation ("Free!!!"), emojis, clickbait without substance, or unverified claims ("#1 Best" without third-party proof on the landing page).',
          ],
          importantTerminology: [
            {
              term: 'Responsive Search Ad (RSA)',
              definition: 'Google’s flexible Search ad format accepting up to 15 headlines (30 chars) and 4 descriptions (90 chars), dynamically tested across auctions.',
              example: 'Combining "Invisalign Austin Experts" + "4.9★ Rated Clinic" + "Book Free Consultation".',
            },
            {
              term: 'Ad Assets (formerly Extensions)',
              definition: 'Additional clickable or informational modules appended to Search ads (Sitelinks, Callouts, Snippets, Call, Image, Location, Price) that expand SERP space.',
              example: 'Adding 4 Sitelinks like "Pricing", "Before & After", "Book Visit", and "Financing".',
            },
            {
              term: 'Ad Strength',
              definition: 'Google’s diagnostic meter (Poor, Average, Good, Excellent) measuring headline quantity, uniqueness, and keyword coverage.',
              example: 'Helpful for spotting missing variety, though real CTR and conversion rate remain the final judge.',
            },
            {
              term: 'Pinning',
              definition: 'Locking specific RSA headlines or descriptions to fixed positions (Pos 1, 2, or 3) for branding or compliance.',
              example: 'Pinning legal disclosures in Description 2 while leaving Headlines unpinned to test.',
            },
            {
              term: 'Dynamic Keyword Insertion (DKI)',
              definition: 'Advanced syntax ({KeyWord:Default Text}) that automatically inserts the triggering ad group keyword into your headline.',
              example: 'Must be paired with clean ad groups so awkward typos or odd phrasing never slip into ads.',
            },
          ],
          howItWorks: [
            '1. Review the ad group’s core keywords and competitor ads via Google Ads Transparency Center.',
            '2. Draft 12–15 distinct headlines (≤30 chars) covering keywords, benefits, proof, offers, and CTAs.',
            '3. Write 4 unique descriptions (≤90 chars) expanding on value, objection handling, and next steps.',
            '4. Add two relevant 15-char Display Paths mirroring the user’s query.',
            '5. Attach Campaign/Account Assets: minimum 4 Sitelinks (with 2-line descriptions), 4–6 Callouts, 1 Structured Snippet set, plus Call/Location/Image/Lead Form where relevant.',
            '6. Monitor Asset Combination reports later to replace "Low" performing lines after collecting sufficient impressions.',
          ],
          whyBusinessesUseIt: [
            'Higher CTR directly strengthens Expected CTR inside Ad Rank, helping lower CPCs over time.',
            'Pre-qualifies traffic using price ranges, qualifications, or service boundaries (e.g., "For Teams of 10+").',
            'Expands mobile and desktop SERP presence, pushing competing ads lower down the screen.',
            'Tests multiple value propositions automatically without writing dozens of manual ad variants.',
          ],
          typesAndCategories: [
            {
              name: 'Sitelink Assets',
              description: 'Extra clickable links leading to specific pages (Pricing, Reviews, Case Studies, Contact). Include 2 short description lines for maximum desktop expansion.',
              example: 'Sitelink: "Transparent Pricing" → /implant-pricing.',
            },
            {
              name: 'Callout Assets',
              description: 'Short non-clickable 25-char benefit phrases highlighting differentiators.',
              example: '"0% APR Financing", "Same-Week Appointments", "Free 3D Scan".',
            },
            {
              name: 'Structured Snippets',
              description: 'Header + list of specific service types, brands, or features.',
              example: 'Services: Single Implants, All-on-4, Bone Grafting, Bridges.',
            },
            {
              name: 'Call, Location & Image Assets',
              description: 'High-impact functional assets enabling tap-to-call on mobile, Google Business Profile address maps, and square thumbnail visuals next to text ads.',
              example: 'A dental clinic showing its Austin address, click-to-call button, and clean studio photo.',
            },
          ],
          realWorldExamples: [
            {
              brandOrScenario: 'Simulated: BrightSmile Dental — Dental Implants RSA',
              context: 'Searchers comparing implant providers want trust, transparent cost context, and easy booking—not vague slogans.',
              outcome: 'Simulated RSA pairs exact theme headline "Austin Dental Implants" with proof ("4.9★ From 600+ Patients") and risk-reversal ("Free 3D Consultation"), supported by Sitelinks to Pricing, Financing, and Smile Gallery.',
              isSimulated: true,
            },
            {
              brandOrScenario: 'Simulated: TaskFlow CRM — Pre-Qualifying B2B Copy',
              context: 'A $49/seat B2B tool previously attracted solo freelancers looking for free apps.',
              outcome: 'Simulated ad copy replaces "Try TaskFlow Now" with "Built for Teams of 10+" and "Plans From $49/User/Mo", intentionally filtering out unqualified clicks to improve lead-to-close ratio.',
              isSimulated: true,
            },
          ],
          professionalUseCases: [
            'Writing ad copy matrices in Google Sheets with live =LEN() formulas to enforce 30/90-character limits automatically.',
            'Running A/B angle tests (Price Transparency vs. Speed vs. Social Proof) across RSAs inside high-spend ad groups.',
            'Building full Asset Packs (Sitelinks + Callouts + Snippets) during account onboarding to lift SERP real estate instantly.',
          ],
          toolsRequired: [
            { name: 'Google Sheets (=LEN() formula)', cost: 'Free', purpose: 'Draft RSAs with automated 30-char Headline, 90-char Description, and 15-char Path checks.' },
            { name: 'Google Ads Transparency Center', cost: 'Free', purpose: 'Analyze competitor headlines and positioning angles before drafting.' },
            { name: 'Grammarly (Free)', cost: 'Freemium', purpose: 'Catch spelling, clarity, and tone issues before submission.' },
          ],
          toolTutorials: [
            {
              toolName: 'Character-Validated RSA Builder in Google Sheets',
              costType: 'Free',
              requiresLiveAccount: false,
              steps: [
                'Create columns: Asset Type (H1–H15, D1–D4, P1–P2), Draft Text, Char Count (=LEN(B2)), Max Limit, Status (=IF(C2<=D2,"OK","TOO LONG")).',
                'Enter your headlines with a 30-char Max Limit and descriptions with a 90-char Max Limit.',
                'Add a "Category" column tagging each line as Keyword, Benefit, Proof, Offer, or CTA to verify message diversity.',
                'Create a second mini-table for 4 Sitelinks (Title ≤25, Desc1 ≤35, Desc2 ≤35, URL), 6 Callouts (≤25), and 1 Structured Snippet (4+ values ≤25).',
              ],
              outputPreview: 'All 15 headlines marked "OK" (≤30 chars) with balanced coverage across Keyword, Benefit, Proof, Offer, and CTA.',
            },
          ],
          practicalDemonstration: {
            title: 'Simulated RSA + Assets Kit: BrightSmile Dental (Ad Group: Single Tooth Implant)',
            scenario: 'Drafting a compliant, intent-aligned Search ad kit with verified character counts.',
            steps: [
              'Draft diverse modular headlines so any random pair makes grammatical sense.',
              'Write descriptions answering fear/cost objections and ending with a clear action.',
              'Pair with high-utility Sitelinks, Callouts, and Structured Snippets.',
            ],
            sampleOutput: `[SIMULATED RSA COPY KIT — CHAR COUNTS VERIFIED]
Display Path: brightsmile-demo.com/Dental/Implants  (Path1: 6 | Path2: 8)

Sample Headlines (≤30 chars):
H1 (KW):      Austin Dental Implants          (22 chars)
H2 (KW):      Single Tooth Implant Care       (25 chars)
H3 (Benefit): Natural Look & Lasting Fit      (26 chars)
H4 (Proof):   4.9★ Rated Local Specialists    (28 chars)
H5 (Offer):   Free 3D Consultation Scan       (25 chars)
H6 (Offer):   0% Monthly Financing Options    (28 chars)
H7 (CTA):     Book Your Consult Online        (24 chars)
(...expand to 12–15 total in assignment)

Sample Descriptions (≤90 chars):
D1: Restore your smile comfortably. Schedule a free 3D implant scan in Austin today. (80)
D2: Transparent pricing & flexible payment plans. Meet board-certified specialists.  (79)

Assets:
- Sitelinks: Implant Pricing | Smile Gallery | Financing Options | Book Online
- Callouts:  Same-Week Consults | 0% APR Available | Modern 3D Imaging | Gentle Care
- Snippet:   Services → Single Implants, All-on-4, Crowns, Bone Grafting`,
            note: 'Brand details, ratings, and offers above are simulated placeholders for training purposes.',
          },
          handsOnAssignment: {
            title: 'Write 3 Complete Responsive Search Ads + Asset Pack',
            instructions: [
              'Select 3 Ad Groups from your Module 6 architecture blueprint.',
              'Write 1 complete RSA per ad group containing at least 12–15 Headlines (≤30 chars), 4 Descriptions (≤90 chars), and 2 Display Paths (≤15 chars).',
              'Include character-count verification (=LEN() in Sheets or counted explicitly).',
              'Create 4 Sitelinks (with 2-line descriptions), 6 Callouts, and 1 Structured Snippet list.',
            ],
            deliverable: '3 validated RSAs + Ad Assets sheet ready for Google Ads upload.',
            estimatedMinutes: 45,
          },
          expectedPracticalOutput:
            'Three distinct, character-compliant RSAs tailored to separate ad group intents plus a complete Asset Pack that expands SERP visibility.',
          commonMistakes: [
            'Writing 15 headlines that all say the exact same keyword slightly rearranged.',
            'Exceeding 30 characters in headlines or 90 characters in descriptions (causes upload rejection).',
            'Over-pinning every headline position, preventing Google from testing combinations.',
            'Using clickbait CTAs that misalign with the landing page (hurts CVR and Quality Score).',
            'Skipping Sitelinks, Callouts, and Structured Snippets because they feel "optional".',
          ],
          bestPractices: [
            'Mirror the ad group keyword in 2–4 headlines so searchers immediately recognize relevance.',
            'Use numbers, specifics, and pre-qualifiers ("From $X", "For Teams 10+") to earn qualified clicks, not just curious clicks.',
            'Keep Sitelink titles short and distinct with descriptive second lines so desktop ads display expanded cards.',
            'Treat Ad Strength as a structural checklist, but judge copy winners using conversion rate and cost per conversion.',
          ],
          interviewQuestions: [
            {
              question: 'If an RSA has "Good" Ad Strength but low conversion rate, what would you investigate?',
              sampleAnswer: 'Ad Strength only scores headline diversity and keyword coverage—it does not measure persuasion or landing page match. I would inspect Search Terms for intent mismatch, check whether the ad copy over-promises or fails to pre-qualify, review Asset Combination reporting, and audit the landing page experience and offer clarity.',
            },
            {
              question: 'Do advertisers pay extra when a user clicks a Sitelink or Callout instead of the main headline?',
              sampleAnswer: 'No extra fee applies for enabling assets. Clicking a Sitelink or Call button costs the same as clicking the main headline (CPC), and you are charged for at most two clicks per ad impression (e.g., someone clicks a headline and later a sitelink).',
            },
          ],
          faqs: [
            {
              question: 'What happened to Ad Extensions in Google Ads?',
              answer: 'Google rebranded Ad Extensions as "Assets" inside the interface, but they serve the exact same purpose—enhancing Search ads with extra links, callouts, snippets, images, pricing, phone numbers, and locations.',
            },
            {
              question: 'How many RSAs should be active per ad group?',
              answer: 'Typically 1 to 2 RSAs per ad group is ideal for small-to-medium budgets (maximum allowed is 3). Running too many divides impression volume and slows statistical learning.',
            },
          ],
          lessonSummary:
            'Responsive Search Ads blend human persuasion with machine-learning testing. By supplying diverse, modular, character-compliant headlines and descriptions—and reinforcing them with rich Sitelinks, Callouts, Snippets, and visual Assets—you win higher CTR, better pre-qualification, and stronger Ad Rank.',
          qaItems: buildSixCategoryQA('m6-c3-l1', 'rsa-copy-assets', {
            basic: {
              q: 'What are the maximum character limits for Responsive Search Ad Headlines and Descriptions?',
              a: '30 characters per Headline (up to 15 headlines) and 90 characters per Description (up to 4 descriptions).',
              ex: 'Spaces and punctuation count toward the character limit. Display URL Paths allow 15 characters each.',
              rw: 'Using Google Sheets =LEN() guarantees zero truncation or rejection errors when handing ads to clients.',
              why: 'Google enforces exact character constraints so text renders cleanly across mobile and desktop SERPs.',
            },
            intermediate: {
              q: 'Why is including 4 Sitelinks with descriptions and 4+ Callouts considered essential even though Google doesn’t show them every time?',
              a: 'Ad Assets increase SERP visual space, improve CTR, provide faster navigation to high-intent pages, and directly factor into Ad Rank calculations.',
              ex: 'On desktop auctions, expanded Sitelinks with 2-line descriptions can visually double the vertical height of your ad.',
              rw: 'Adding "Pricing" and "Free Demo" sitelinks lets high-intent buyers jump directly to conversion pages in one click.',
              why: 'Larger, more helpful ads push competitors downward and lift Expected CTR.',
            },
            advanced: {
              q: 'When should a performance marketer intentionally pin a headline in an RSA even if Ad Strength drops from "Excellent" to "Average"?',
              a: 'Pin headlines when legal/regulatory disclosures are required, when brand messaging must stay consistent, or when controlled testing proves pinning an exact-intent headline in Position 1 lifts conversion rate.',
              ex: 'Ad Strength evaluates structural flexibility, not business profit. Financial and healthcare advertisers frequently pin mandatory compliance statements.',
              rw: 'A B2B legal firm pins "Business Contract Lawyers" to Position 1 while allowing Positions 2 and 3 to rotate proof and CTA lines.',
              why: 'Real business KPIs (CPA, ROAS, CVR) always outweigh vanity diagnostic scores.',
            },
            scenario: {
              q: 'Your SaaS ad achieves an impressive 8% CTR, yet 70% of demo signups are solo students who cannot afford your $300/month plan. How should you change the ad copy?',
              a: 'Introduce pre-qualifying language in headlines and descriptions—such as pricing minimums ("Plans From $300/Mo") and audience callouts ("Built for 15+ Person Sales Teams").',
              ex: 'Strategic friction filters out unqualified clicks before you pay for them; CTR may drop slightly, but Cost Per Qualified Lead improves dramatically.',
              rw: 'Enterprise software brands state "Enterprise" or seat minimums directly inside ad copy to save thousands in junk clicks.',
              why: 'Not every click is a good click—copy must qualify intent, not maximize curiosity.',
            },
            interview: {
              q: 'Explain the difference between Callout Assets and Structured Snippets.',
              a: 'Callouts highlight standalone value propositions or differentiators (e.g., "Free Shipping", "24/7 Support"), whereas Structured Snippets display a predefined header followed by a categorized list (e.g., "Types: Running, Trail, Stability").',
              ex: 'Both are non-clickable text enhancements that complement clickable Sitelinks.',
              rw: 'A hotel uses Callouts for "Free Breakfast | Ocean Views" and a Structured Snippet "Amenities: Pool, Spa, Gym, Wi-Fi".',
              why: 'Understanding asset types prevents duplicate fluff and maximizes scannability.',
            },
            faq: {
              q: 'Do spaces count toward the 30-character headline limit in Google Ads?',
              a: 'Yes. Every letter, space, symbol, and punctuation mark counts as one character toward the 30-char headline and 90-char description limits.',
              ex: '"Book Free Demo" is 14 characters (including the 2 spaces).',
              rw: 'Counting characters in Google Sheets with =LEN() catches 31-character headlines before upload.',
              why: 'Preventing overflow errors speeds up campaign staging and QA.',
            },
          }),
          quickQuizIds: ['q-m6-3'],
        }),
      ],
    },

    // =========================================================================
    // CHAPTER 4
    // =========================================================================
    {
      id: 'm6-c4',
      moduleId: 'mod-6',
      number: 4,
      title: 'Bidding, Budgets, Ad Rank & Quality Score',
      description:
        'Master the Google Ads auction formula, understand how Quality Score reduces what you actually pay per click, calculate realistic daily/monthly budgets, and choose the right bidding strategy for each campaign stage.',
      estimatedHours: 2.5,
      topicsCovered: [
        'Bidding Strategies (Manual vs. Smart Bidding)',
        'Daily Budgets & Pacing Rules',
        'Ad Rank & Second-Price Auction Mechanics',
        'Quality Score Components & Optimization',
      ],
      lessons: [
        buildLesson({
          id: 'm6-c4-l1',
          moduleId: 'mod-6',
          chapterId: 'm6-c4',
          title: 'Bidding Strategies, Daily Budgets, Ad Rank & Quality Score',
          durationMinutes: 150,
          level: 'intermediate',
          introduction:
            'Many beginners assume the richest company always buys the #1 spot on Google Search. That is false—and that is precisely why small, smart marketers beat giant sloppy competitors every day. Google’s auction rewards relevance through Quality Score and Ad Rank. In this lesson, you will learn how the auction prices every click, how daily budgets pace across a month, and which bidding strategy fits each maturity level.',
          learningObjectives: [
            'Explain the core Ad Rank components and how higher Quality Score lowers actual CPC.',
            'Break down the 3 components of Quality Score (Expected CTR, Ad Relevance, Landing Page Experience).',
            'Calculate monthly maximum charge caps from average daily budgets (Daily Budget × 30.4) and account for up to 2× daily overdelivery.',
            'Select appropriate bidding strategies from Manual CPC and Maximize Clicks to Target CPA (tCPA) and Target ROAS (tROAS).',
          ],
          meaningAndDefinition:
            'Ad Rank is the real-time auction score Google calculates for every eligible ad to decide whether it appears and in what position. Quality Score (rated 1–10 at the keyword level) is a diagnostic estimate of how relevant your ads, keywords, and landing page are compared to competitors. Bidding Strategies tell Google whether you want to control CPC manually or let automated AI adjust bids per auction toward clicks, conversions, or revenue value.',
          detailedExplanation: [
            'A simplified mental model of Ad Rank is: Ad Rank ≈ Max CPC Bid × Quality Score + Expected Impact of Assets (plus auction-time context such as user device, location, time of day, and query intent). Crucially, in Google’s modified second-price auction, you rarely pay your maximum bid! You pay just enough to beat the Ad Rank of the competitor directly beneath you—plus $0.01.',
            'Let’s trace a simulated auction example to see why Quality Score is a financial superpower: Advertiser A bids $4.00 with a Quality Score of 4 (simplified score: 16). Advertiser B bids only $2.50 with a Quality Score of 9 (simplified score: 22.5). Advertiser B WINS the higher slot despite bidding 37% less—and pays roughly (16 ÷ 9) + $0.01 ≈ $1.79 per click! Meanwhile, sloppy Advertiser A needs higher bids just to survive on the page.',
            'Quality Score has three diagnostic pillars, each rated Below Average, Average, or Above Average: (1) Expected CTR (likelihood users click your ad), (2) Ad Relevance (how closely ad copy aligns with the keyword intent), and (3) Landing Page Experience (relevance, speed, mobile usability, transparency, and ease of action on the destination page). Treat Quality Score as a diagnostic compass—if Ad Relevance is Below Average, tighten your ad group and headline copy; if Landing Page Experience lags, improve speed and message match.',
            'Average Daily Budgets are flexible monthly pacing targets, NOT strict daily walls. On high-traffic days, Google can spend up to 2× your average daily budget to capture extra conversions—and throttle back on slower days. However, Google guarantees it will never charge you more than your Average Daily Budget × 30.4 in a full calendar month (e.g., $50/day × 30.4 = $1,520 max monthly charge).',
            'Bidding Strategy progression follows data maturity: Start small/new accounts with Maximize Clicks (with a Max CPC cap) or Manual CPC/Enhanced CPC transitions where supported, OR Maximize Conversions if you have clean tracking and want Google to hunt leads immediately. Once a campaign reliably logs ~15–30+ conversions in 30 days, transition to Target CPA (lead gen) or Target ROAS (e-commerce revenue value) so AI can optimize profitably around real business margins.',
          ],
          importantTerminology: [
            {
              term: 'Ad Rank',
              definition: 'Real-time auction calculation determining ad eligibility and SERP position using bid, ad/landing quality, assets, and context signals.',
              example: 'A lower bid with higher relevance and rich Sitelinks can outrank a higher bid with poor ad quality.',
            },
            {
              term: 'Quality Score (1–10)',
              definition: 'Historical diagnostic rating evaluating Expected CTR, Ad Relevance, and Landing Page Experience relative to other advertisers.',
              example: 'Scores of 7–10 typically indicate strong relevance and lower relative CPCs; 1–4 flag urgent fixes.',
            },
            {
              term: 'Average Daily Budget & 30.4 Rule',
              definition: 'Your target average spend per day. Google may spend up to 2× daily on busy days but caps full-month charges at Daily Budget × 30.4.',
              example: 'A $40/day budget can spend up to $80 in one day, capped at $1,216 over a standard month.',
            },
            {
              term: 'Target CPA (tCPA)',
              definition: 'Smart Bidding strategy that automatically sets auction-time bids to generate as many conversions as possible at or below your target Cost Per Acquisition.',
              example: 'Setting tCPA = $45 tells Google to aim for roughly $45 per lead.',
            },
            {
              term: 'Target ROAS (tROAS)',
              definition: 'Value-based Smart Bidding strategy optimizing bids toward a target Return On Ad Spend percentage when conversion revenue values are tracked.',
              example: 'A 400% tROAS goal targets $4 in tracked revenue for every $1 spent.',
            },
            {
              term: 'Impression Share (Search IS)',
              definition: 'Percentage of eligible impressions your ads actually received. Lost IS (Budget) means you ran out of money; Lost IS (Rank) means bid/quality was too low.',
              example: '60% Search IS with 35% Lost (Budget) signals profitable headroom if you raise daily budget.',
            },
          ],
          howItWorks: [
            '1. Determine affordable Cost Per Acquisition (CPA) from product margin or customer Lifetime Value (LTV).',
            '2. Work backward using Keyword Planner CPC estimates and realistic conversion rate assumptions to estimate required daily budget.',
            '3. Multiply Daily Budget × 30.4 to verify monthly spend exposure never exceeds client comfort.',
            '4. Launch with a learning-appropriate bid strategy (avoid aggressive tight tCPA/tROAS caps with zero historical conversions).',
            '5. Monitor Quality Score columns (Exp. CTR, Ad Relevance, LP Experience) and Search Lost IS (Budget vs. Rank) to steer optimizations.',
          ],
          whyBusinessesUseIt: [
            'Protects profit margins by tying bidding goals directly to CPA or ROAS rather than vanity clicks.',
            'Rewards nimble, relevant advertisers with lower CPCs than lazy high-budget competitors.',
            'Prevents surprise monthly billing spikes through the 30.4× monthly cap.',
            'Uses millions of real-time auction signals (device, time, location, browser, audience) humans could never adjust manually.',
          ],
          typesAndCategories: [
            {
              name: 'Manual CPC',
              description: 'Hands-on maximum bid control per keyword/ad group. Useful for strict micro-budget testing or learning auction dynamics.',
              example: 'Setting $3.50 max CPC on [b2b invoice tool] during a 2-week discovery phase.',
            },
            {
              name: 'Maximize Clicks (with Max CPC Cap)',
              description: 'Automated traffic bidding aiming for the highest click volume within budget while protecting against runaway CPCs.',
              example: 'Capping CPC at $6 so a single competitive click cannot consume a $25/day budget.',
            },
            {
              name: 'Maximize Conversions / Target CPA',
              description: 'Conversion-focused Smart Bidding optimizing for leads, calls, or signups. Add tCPA once sufficient conversion data stabilizes.',
              example: 'Lead-gen dental clinic targeting $60 per booked consultation.',
            },
            {
              name: 'Maximize Conversion Value / Target ROAS',
              description: 'Revenue-focused Smart Bidding ideal for e-commerce stores tracking dynamic order totals.',
              example: 'Online shoe retailer targeting 350% ROAS ($3.50 sales per $1 spend).',
            },
            {
              name: 'Target Impression Share',
              description: 'Visibility bidding aiming to appear at Absolute Top, Top, or Anywhere on the SERP—commonly used for Brand Defense.',
              example: 'Targeting 90% Absolute Top Impression Share on exact brand name queries.',
            },
          ],
          realWorldExamples: [
            {
              brandOrScenario: 'Simulated Auction: High Quality Score vs. High Bid',
              context: 'Two competing Austin clinics enter an auction for [dental implants austin].',
              outcome: 'Simulated math: Clinic A bids $12 with QS 3 (score: 36). Clinic B bids $8 with QS 8 (score: 64). Clinic B takes Position 1 and pays roughly (36 ÷ 8) + $0.01 = $4.51/click—saving over 60% compared to its max bid!',
              isSimulated: true,
            },
            {
              brandOrScenario: 'Simulated Budget Forecast: TaskFlow CRM',
              context: 'SaaS company asks: "What results can we expect from a simulated $1,520/month ($50/day) test budget?"',
              outcome: 'Simulated sheet models Avg. CPC = $5.00 → ~304 clicks/month → at 4% LP conversion rate → ~12 trial signups → Est. CPA = $126.67 (clearly marked as planning assumptions for stress-testing before spend).',
              isSimulated: true,
            },
          ],
          professionalUseCases: [
            'Building pre-launch budget forecast sheets testing Conservative / Base / Optimistic CPC and CVR scenarios.',
            'Diagnosing whether poor visibility stems from budget caps (Lost IS Budget) or weak Ad Rank (Lost IS Rank).',
            'Advising clients on when to graduate from Maximize Clicks to Target CPA safely without choking delivery.',
          ],
          toolsRequired: [
            { name: 'Google Sheets', cost: 'Free', purpose: 'Model simulated auction scores, daily-to-monthly caps, and Conservative/Base/Optimistic budget scenarios.' },
            { name: 'Google Keyword Planner', cost: 'Free', purpose: 'Pull Low/High historical CPC ranges to ground budget forecast inputs.' },
          ],
          toolTutorials: [
            {
              toolName: 'Budget & Bid Forecast Model (Google Sheets)',
              costType: 'Free',
              requiresLiveAccount: false,
              steps: [
                'Create 3 scenario columns: Conservative, Base Case, Optimistic.',
                'Add input rows: Daily Budget ($), Monthly Cap (=Daily*30.4), Simulated Avg. CPC ($), Expected Clicks (=Monthly/CPC), Landing Page CVR (%), Expected Conversions (=Click*CVR), Estimated CPA (=Monthly/Conversions).',
                'Add Revenue inputs for e-commerce/sales: Lead-to-Customer Close Rate (%), Avg. Deal Value ($), Projected Revenue, and Simulated ROAS (=Revenue/Monthly Spend).',
                'Highlight all numbers clearly as "SIMULATED SCENARIO ASSUMPTIONS — NOT GUARANTEED RESULTS".',
              ],
              outputPreview: 'Dynamic 3-scenario forecast table letting stakeholders toggle Daily Budget and watch projected clicks, leads, and CPA update live.',
            },
          ],
          practicalDemonstration: {
            title: 'Simulated Monthly Budget & Quality Score Comparison',
            scenario: 'Comparing how a $50/day simulated budget performs across 3 conversion-rate/CPC assumptions.',
            steps: [
              'Multiply Daily Budget ($50) by 30.4 to establish the monthly cap ($1,520).',
              'Divide Monthly Budget by assumed CPC to estimate monthly click volume.',
              'Apply realistic CVR assumptions to estimate conversions and CPA—never promise exact live figures.',
            ],
            sampleOutput: `[SIMULATED FORECAST — ILLUSTRATIVE PLANNING MODEL ONLY]
Campaign: BrightSmile Dental | Dental Implants | Daily Budget: $50/day | Monthly Cap: $1,520

Metric                      | Conservative | Base Case   | Optimistic
----------------------------|--------------|-------------|------------
Simulated Avg. CPC          | $10.00       | $8.00       | $6.50
Est. Monthly Clicks         | 152          | 190         | 234
Simulated LP Conv. Rate     | 4.0%         | 6.5%        | 9.0%
Est. Monthly Leads          | 6            | 12          | 21
Simulated CPA               | $253.33      | $126.67     | $72.38

Note: Simulated math shows why lifting Quality Score (lowering CPC) and LP CVR
together multiplies lead volume more powerfully than simply raising ad spend.`,
            note: 'All metrics above are simulated planning estimates—never fabricated live results.',
          },
          handsOnAssignment: {
            title: 'Create a Simulated Budget, Bidding & Forecast Sheet',
            instructions: [
              'Build a Google Sheet splitting a simulated monthly budget (e.g., $912 to $3,040/month = $30 to $100/day) across your campaigns.',
              'Include Daily Budget, Max Daily Overdelivery (×2), and Monthly Charging Cap (×30.4).',
              'Add Conservative, Base, and Optimistic forecast columns using formulas for Clicks, Conversions, CPA, and optional ROAS.',
              'Document your recommended Bidding Strategy for Month 1 (Launch) vs. Month 3 (Mature Data) and explain why.',
            ],
            deliverable: 'Interactive Google Sheet titled Simulated Budget & Bidding Forecast.',
            estimatedMinutes: 45,
          },
          expectedPracticalOutput:
            'A formula-driven budget calculator with 30.4× caps, 3 sensitivity scenarios, clearly labeled simulated metrics, and a staged bidding roadmap.',
          commonMistakes: [
            'Multiplying daily budget by 30 instead of 30.4 and panicking when a single day spends 2× the average.',
            'Jumping straight to an unrealistically low Target CPA (e.g., $10 CPA when average CPC is $8), which stops ads from serving entirely.',
            'Obsessing over raising Brand keyword Quality Score from 9 to 10 while ignoring a 3/10 high-spend Non-Brand keyword.',
            'Changing bidding strategies every 48 hours and constantly resetting the learning phase.',
          ],
          bestPractices: [
            'Always label forecasts as simulated scenario ranges—never guarantee fixed clicks or leads before testing.',
            'Check the 3 Quality Score sub-metrics (Exp. CTR, Ad Relevance, LP Experience) separately so fixes target the actual bottleneck.',
            'Set Max CPC limits when running Maximize Clicks to stop outliers from draining small budgets.',
            'Allow ~15–30+ conversions over 30 days (and avoid frequent edits) before relying heavily on tight tCPA/tROAS targets.',
          ],
          interviewQuestions: [
            {
              question: 'If your average daily budget is $100, why did Google spend $185 on Tuesday?',
              sampleAnswer: 'Google allows up to 2× daily overdelivery on high-demand days to capture extra valuable traffic, then pulls back on quieter days. As long as the campaign runs uninterrupted for a full month, total charges will never exceed $100 × 30.4 = $3,040.',
            },
            {
              question: 'A keyword has Quality Score 4/10 with Above Average Ad Relevance, Average Expected CTR, and Below Average Landing Page Experience. What should you fix first?',
              sampleAnswer: 'Focus directly on Landing Page Experience: check mobile load speed via PageSpeed Insights, verify message match with the keyword/ad headline, simplify navigation/forms, and add clear trust signals and transparency details.',
            },
          ],
          faqs: [
            {
              question: 'Does a higher Quality Score guarantee Position 1?',
              answer: 'No. Position depends on total Ad Rank, which combines bid, quality components, assets, and auction context. However, higher Quality Score lets you compete for Position 1 at a dramatically lower CPC than low-quality competitors.',
            },
            {
              question: 'Which bidding strategy is safest for a brand-new small account with zero conversions?',
              answer: 'Maximize Clicks with a sensible Max CPC cap (or Manual CPC where preferred) lets you gather initial clean query data and test landing pages safely while conversion tracking accumulates early conversions.',
            },
          ],
          lessonSummary:
            'Google’s auction is designed to reward helpfulness, not just deep pockets. Improving Quality Score lowers actual CPC, the 30.4× daily budget rule governs monthly spend safety, and staged bidding transitions move campaigns smoothly from data collection to profit-focused automation.',
          qaItems: buildSixCategoryQA('m6-c4-l1', 'bidding-ad-rank-qs', {
            basic: {
              q: 'What are the 3 core components that make up Google Ads Quality Score?',
              a: 'Expected Click-Through Rate (CTR), Ad Relevance, and Landing Page Experience.',
              ex: 'Each component is rated Below Average, Average, or Above Average inside the Google Ads diagnostic columns.',
              rw: 'An ad matching the search query cleanly with a fast, transparent landing page earns 8–10/10.',
              why: 'Google wants searchers to click relevant ads and have a satisfying post-click experience.',
            },
            intermediate: {
              q: 'Using the 30.4 rule, what is the maximum amount Google can charge in a full month if your campaign average daily budget is $75?',
              a: '$2,280 (calculated as $75 × 30.4).',
              ex: 'Even though Google may spend up to $150 (2×) on a single high-traffic day, monthly billing caps strictly at 30.4 times the average daily budget.',
              rw: 'Budget sheets always compute Daily Budget × 30.4 to set accurate client spend expectations.',
              why: '30.4 is the average number of days per month across a year (365 ÷ 12 ≈ 30.4).',
            },
            advanced: {
              q: 'In Google’s second-price auction concept, how can Advertiser B bid less than Advertiser A yet win a higher position and pay less per click?',
              a: 'Because actual CPC depends on the competitor’s Ad Rank directly below divided by your own Quality Score (plus $0.01). Superior Quality Score inflates your Ad Rank while shrinking what you pay.',
              ex: 'Simulated example: A bids $10 × QS 3 = 30. B bids $6 × QS 8 = 48. B ranks higher and pays ≈ (30 ÷ 8) + $0.01 = $3.76.',
              rw: 'This math explains why optimizing ads and landing pages often delivers higher ROI than simply increasing bids.',
              why: 'Google maximizes long-term user satisfaction and total revenue per search by rewarding ad quality.',
            },
            scenario: {
              q: 'Your top-converting Search campaign shows 42% Search Impression Share, 54% Search Lost IS (Budget), and 4% Lost IS (Rank). What does this tell you?',
              a: 'Your ads are competitive on quality and bid, but you are running out of daily budget before the day ends—missing over half of available qualified impressions.',
              ex: 'Assuming current CPA/ROAS meets target, increasing daily budget (rather than raising bids) unlocks profitable extra volume.',
              rw: 'If Lost IS (Rank) were 54% instead, you would improve Quality Score or raise bids before touching budget.',
              why: 'Lost IS cleanly separates money constraints from competitiveness constraints.',
            },
            interview: {
              q: 'What happens if you switch a brand-new campaign with 0 conversions straight to Target CPA set at $15 when your industry CPC is $7?',
              a: 'The campaign will likely underspend or stall completely because Google has no conversion history to estimate likelihood and assumes hitting a $15 CPA (requiring ~47% CVR) is nearly impossible.',
              ex: 'Smart Bidding needs achievable targets aligned with realistic historical conversion rates.',
              rw: 'Professionals gather baseline data via Maximize Clicks/Conversions first before tightening tCPA gradually.',
              why: 'Unrealistic constraints starve machine learning of the auction impressions needed to learn.',
            },
            faq: {
              q: 'Is Quality Score calculated once per account or per keyword?',
              a: 'Quality Score is reported at the keyword level on a 1–10 scale (and calculated fresh in real time for every auction using live context signals).',
              ex: 'A single ad group can contain one keyword rated 9/10 and another rated 5/10.',
              rw: 'Seeing a low score on one keyword often signals it belongs in its own tighter ad group with tailored copy.',
              why: 'Diagnostic granularity lets you pinpoint mismatched keywords precisely.',
            },
          }),
          quickQuizIds: ['q-m6-4'],
        }),
      ],
    },

    // =========================================================================
    // CHAPTER 5
    // =========================================================================
    {
      id: 'm6-c5',
      moduleId: 'mod-6',
      number: 5,
      title: 'Conversion Tracking & Landing Page Experience',
      description:
        'Connect ad clicks to real revenue outcomes through structured conversion tracking plans, audit landing pages for conversion and Quality Score, and master core paid search math (CPC, CPM, CTR, CPA, CVR, ROAS).',
      estimatedHours: 2,
      topicsCovered: [
        'Conversion Tracking Planning & Tagging',
        'Landing Page Experience & Message Match',
        'Core Paid Search Metrics (CPC, CPM, CTR, CPA)',
      ],
      lessons: [
        buildLesson({
          id: 'm6-c5-l1',
          moduleId: 'mod-6',
          chapterId: 'm6-c5',
          title: 'Conversion Tracking, Landing Page Experience & Paid Search Metrics',
          durationMinutes: 120,
          level: 'intermediate',
          introduction:
            'Running Google Ads without conversion tracking is like driving at night with the headlights off—you burn gas (budget) with no clue whether you are heading toward customers or a cliff. Pair broken tracking with a slow, confusing landing page and even the best ad copy fails. In this lesson, you will learn how to architect a clean conversion tracking plan, evaluate Landing Page Experience, and calculate core paid search formulas accurately.',
          learningObjectives: [
            'Distinguish Primary (optimization) vs. Secondary (observation) conversion actions.',
            'Design a complete Conversion Tracking Plan using Google Tag Manager, Google Ads Tag, or GA4 Key Events.',
            'Audit landing pages across message match, speed, mobile UX, trust proof, and frictionless CTAs.',
            'Compute CPC, CPM, CTR, CPA, CVR, and ROAS accurately using simulated campaign datasets.',
          ],
          meaningAndDefinition:
            'Conversion Tracking records meaningful user actions completed after clicking an ad—such as a form submission, phone call, booked calendar slot, or completed purchase. Landing Page Experience evaluates how useful, fast, transparent, and tightly matched the destination webpage is relative to the searcher’s query and ad promise. Paid Search KPIs (CPC, CPM, CTR, CPA) translate raw ad clicks into clear economic unit performance.',
          detailedExplanation: [
            'Never confuse macro conversions with micro actions when choosing Primary vs. Secondary conversions. Primary actions (e.g., Completed Purchase, Qualified Lead Form Thank-You, Booked Consultation Call) directly feed Smart Bidding algorithms. Secondary actions (e.g., Scroll 75%, Viewed Pricing Page, PDF Download) stay in the "All Conversions" column for insight only so Google’s AI does not mistakenly chase cheap page-viewers instead of real buyers.',
            'Modern tracking relies on three clean components: (1) Google Tag / Google Tag Manager (GTM) fires triggers on Thank-You URLs, form-submit events, or tel: clicks. (2) Auto-tagging (GCLID) appends a unique click ID to landing page URLs so Google Ads and GA4 link sessions back to the exact keyword and ad. (3) Enhanced Conversions securely hashes first-party details (like email/phone on a submitted form) to recover attribution when browser cookies expire—respecting regional privacy consent banners (Consent Mode v2 where applicable).',
            'Your Landing Page finishes the promise your ad started. Five pillars define a high-converting Landing Page Experience: (1) Message Match (if the ad says "Free 3D Implant Scan", the hero H1 headline mirrors that exact phrase), (2) Above-the-Fold Clarity (value prop + benefit + CTA visible immediately on mobile without scrolling), (3) Speed & Core Web Vitals (aim for <2.5s LCP tested free via PageSpeed Insights), (4) Trust Proof (reviews, client logos, transparent contact info/privacy policy), and (5) Minimal Friction (short forms, dedicated campaign landing page without distracting header menus).',
            'Every Google Ads marketer must calculate core metrics effortlessly: CTR measures ad engagement; CPC measures cost per click; CPM expresses cost per thousand impressions (useful for display/video comparisons); CPA measures cost per completed lead/sale; CVR measures landing page effectiveness; and ROAS measures top-line revenue efficiency. Memorize these formulas and verify them using the quick-reference card below.',
          ],
          importantTerminology: [
            {
              term: 'Primary vs. Secondary Conversion',
              definition: 'Primary conversions feed Smart Bidding and appear in the main "Conversions" column; Secondary actions stay observational in "All Conversions".',
              example: 'Primary: "Booked Consult Form". Secondary: "Clicked Pricing Tab".',
            },
            {
              term: 'GCLID (Auto-Tagging)',
              definition: 'Google Click Identifier appended automatically to ad destination URLs to link clicks cleanly to conversion events and GA4 sessions.',
              example: 'example.com/demo?gclid=CjwKCA...',
            },
            {
              term: 'Enhanced Conversions',
              definition: 'Privacy-safe feature sending SHA-256 hashed first-party form data (email/phone) to match conversions more accurately across devices and browsers.',
              example: 'Helps recover attribution gaps caused by cookie restrictions.',
            },
            {
              term: 'Message Match',
              definition: 'Visual and copy consistency between the search query, ad headline, and landing page hero headline.',
              example: 'Query "Austin Invisalign" → Ad "Invisalign in Austin" → Page H1 "Certified Invisalign Provider in Austin".',
            },
            {
              term: 'Attribution Model',
              definition: 'Rules determining which ad click receives credit when a user interacts multiple times before converting. Data-Driven Attribution (DDA) is Google’s default.',
              example: 'Sharing credit between an initial Non-Brand search click and a later Brand search click.',
            },
          ],
          howItWorks: [
            '1. Map every valuable post-click action (Form Submit, Call, Purchase, Calendar Booking) inside a Conversion Tracking Plan sheet.',
            '2. Assign Counting Rules: "One" for leads (avoid double-counting repeat form reloads) vs. "Every" for e-commerce purchases.',
            '3. Assign Conversion Value (dynamic revenue for orders, or estimated Lead Value based on Close Rate × Avg. Deal Size).',
            '4. Document GTM Trigger logic (URL path contains `/thank-you`, DOM event `generate_lead`, click on `tel:`) and verify safely in Tag Assistant Preview Mode.',
            '5. Audit the target Landing Page with PageSpeed Insights and a 5-point Message Match / Trust / Mobile UX checklist.',
            '6. Calculate post-click unit economics (CTR, CPC, CPM, CVR, CPA, ROAS) to evaluate whether the funnel is profitable.',
          ],
          whyBusinessesUseIt: [
            'Unlocks automated Smart Bidding (tCPA/tROAS) by feeding Google accurate business outcomes.',
            'Prevents wasting money on high-CTR ads driving clicks to slow or broken landing pages.',
            'Gives stakeholders transparent cost-per-lead and return-on-ad-spend accountability.',
            'Pinpoints exactly whether poor performance comes from the ad (low CTR) or the landing page (low CVR).',
          ],
          typesAndCategories: [
            {
              name: 'Website Form / Thank-You Conversions',
              description: 'Triggered when a user completes a lead, demo, or quote form. Always use Count = "One" for leads.',
              example: 'Event fires on `/thank-you-implant-consult`.',
            },
            {
              name: 'Phone Call Conversions',
              description: 'Tracks direct clicks on mobile Call assets, website forwarding numbers, or `tel:` links exceeding a minimum duration (e.g., 60s).',
              example: 'Counting calls lasting >60 seconds as a qualified local lead.',
            },
            {
              name: 'E-Commerce Purchase Conversions',
              description: 'Tracks completed orders with dynamic transaction value and order ID deduplication. Always use Count = "Every".',
              example: 'Order #1042 sends value $129.00 and currency USD.',
            },
            {
              name: 'Imported Offline / CRM Conversions',
              description: 'Uploading qualified SQL/Closed-Won deals from HubSpot or Salesforce using stored GCLIDs so Smart Bidding optimizes for real buyers, not junk leads.',
              example: 'Distinguishing spam inquiries from $10,000 booked dental treatments.',
            },
          ],
          realWorldExamples: [
            {
              brandOrScenario: 'Simulated: BrightSmile Dental — Fixing Counting & Landing Page Friction',
              context: 'Clinic originally counted homepage page views as Primary conversions and sent ad clicks to a slow generic homepage.',
              outcome: 'Simulated tracking plan switches Primary conversions strictly to `/consult-thank-you` (Count: One) + >60s phone calls, adds a dedicated implant landing page with matched H1 and 3-field form, and improves simulated conversion efficiency substantially.',
              isSimulated: true,
            },
          ],
          professionalUseCases: [
            'Writing developer-ready Measurement / Conversion Tracking Plans prior to launching any client campaign.',
            'Running pre-launch Landing Page UX audits using PageSpeed Insights and mobile viewport checks.',
            'Diagnosing funnel bottlenecks using Paid Search unit-economics math (CTR vs. CVR vs. CPA).',
          ],
          toolsRequired: [
            { name: 'Google Tag Manager (Free)', cost: 'Free', purpose: 'Plan container tags, triggers, and variables cleanly without editing raw site code repeatedly.' },
            { name: 'Google Tag Assistant', cost: 'Free', purpose: 'Verify trigger firing and conversion parameters safely before live launch.' },
            { name: 'Google PageSpeed Insights', cost: 'Free', purpose: 'Audit Core Web Vitals (LCP, INP, CLS) and mobile speed.' },
            { name: 'Google Analytics 4 Demo Account', cost: 'Free', purpose: 'Practice reading acquisition, landing page engagement, and key event reports.' },
          ],
          toolTutorials: [
            {
              toolName: 'Zero-Spend Conversion Tracking Plan (Google Sheets)',
              costType: 'Free',
              requiresLiveAccount: false,
              steps: [
                'Create columns: Conversion Name, Business Goal, Primary/Secondary, Tracking Method (GTM/GA4/Native), Trigger Condition, Counting (One/Every), Lookback Window (e.g., 30d), Value Rule, Enhanced Conversions (Y/N), QA Test Method.',
                'Add 2 Primary actions (e.g., Lead Form Submit + Qualified Call >60s) and 2 Secondary actions (e.g., Pricing Page View + Click-to-Email).',
                'Document how you will test every event inside Tag Assistant Preview Mode without spending ad budget.',
              ],
              outputPreview: 'Developer-ready 4-row Conversion Measurement Blueprint with explicit counting and QA steps.',
            },
            {
              toolName: 'Landing Page Speed & Experience Check',
              costType: 'Free',
              requiresLiveAccount: false,
              steps: [
                'Open https://pagespeed.web.dev/ and test any real target landing page URL (mobile tab first!).',
                'Record Performance Score, LCP (target ≤2.5s), INP (target ≤200ms), and CLS (target ≤0.1).',
                'Score Message Match, Above-the-Fold CTA clarity, Trust Signals, Form Simplicity, and Privacy/Contact visibility (1–5 each).',
              ],
              outputPreview: 'Completed Landing Page Audit Scorecard flagging concrete speed and copy improvements.',
            },
          ],
          practicalDemonstration: {
            title: 'Simulated Metrics Worksheet & Formula Verification',
            scenario: 'Calculating core Paid Search metrics from a clearly labeled simulated weekly campaign snapshot.',
            steps: [
              'Review raw metrics: Spend = $400, Impressions = 10,000, Clicks = 250, Conversions = 15, Simulated Revenue = $1,800.',
              'Calculate CTR, CPC, CPM, CVR, CPA, and ROAS step by step using the exact formulas below.',
            ],
            sampleOutput: `[SIMULATED WEEKLY DATA — ILLUSTRATIVE MATH ONLY]
Raw Inputs: Spend $400 | Impressions 10,000 | Clicks 250 | Conversions 15 | Revenue $1,800

1. CTR  = (250 ÷ 10,000) × 100   = 2.50%
2. CPC  = $400 ÷ 250             = $1.60 per click
3. CPM  = ($400 ÷ 10,000) × 1000 = $40.00 per 1,000 impressions
4. CVR  = (15 ÷ 250) × 100       = 6.00%
5. CPA  = $400 ÷ 15              = $26.67 per conversion
6. ROAS = $1,800 ÷ $400          = 4.50x (450%)`,
            note: 'These numbers are simulated math examples for learning formulas only.',
          },
          handsOnAssignment: {
            title: 'Build a Conversion Tracking & Landing Page Experience Plan',
            instructions: [
              'Draft a Conversion Tracking Plan table specifying 2 Primary and 2 Secondary conversions, GTM/GA4 triggers, Counting (One vs. Every), Values, Attribution (DDA), and QA verification steps.',
              'Evaluate a real or wireframe landing page using a 6-point Experience Scorecard (Message Match, Mobile Speed via PageSpeed Insights, Above-the-Fold CTA, Trust Signals, Form Friction, Privacy/Transparency).',
              'Solve and document 1 simulated KPI table calculating CPC, CPM, CTR, CVR, CPA, and ROAS with live spreadsheet formulas.',
            ],
            deliverable: 'Google Sheet containing Tracking Plan + LP Audit Scorecard + Formula Calculator.',
            estimatedMinutes: 45,
          },
          expectedPracticalOutput:
            'A deployment-ready tracking specification, concrete landing page UX fixes, and an error-free Paid Search metrics calculator.',
          commonMistakes: [
            'Marking "Page View" or "Time on Site > 30s" as a Primary conversion, teaching Google Ads to buy junk traffic.',
            'Using "Every" instead of "One" on lead-gen forms, double-counting accidental page refreshes.',
            'Sending paid Search clicks straight to a cluttered homepage instead of a dedicated, message-matched landing page.',
            'Confusing CPC (Cost Per Click) with CPA (Cost Per Acquisition) when reporting ROI to business owners.',
          ],
          bestPractices: [
            'Verify every conversion trigger in Tag Assistant Preview Mode before turning on real spend.',
            'Use GTM + GA4 Key Events + Google Ads Enhanced Conversions for resilient, deduplicated measurement.',
            'Prioritize mobile Landing Page Experience first—most local Search traffic arrives on smartphones.',
            'Pair quantitative speed data (PageSpeed Insights) with qualitative message-match reviews.',
          ],
          quickFormulas: [
            {
              name: 'CPC (Cost Per Click)',
              formula: 'Total Ad Spend ÷ Total Clicks',
              note: 'Example (simulated): $400 ÷ 250 clicks = $1.60 CPC. Measures average price paid per click.',
            },
            {
              name: 'CPM (Cost Per Mille / 1,000 Impressions)',
              formula: '(Total Ad Spend ÷ Total Impressions) × 1,000',
              note: 'Example (simulated): ($400 ÷ 10,000) × 1,000 = $40.00 CPM. Helpful for comparing visibility cost across channels.',
            },
            {
              name: 'CTR (Click-Through Rate)',
              formula: '(Total Clicks ÷ Total Impressions) × 100',
              note: 'Example (simulated): (250 ÷ 10,000) × 100 = 2.50% CTR. Indicates ad relevance and copy appeal.',
            },
            {
              name: 'CPA (Cost Per Acquisition / Conversion)',
              formula: 'Total Ad Spend ÷ Total Conversions',
              note: 'Example (simulated): $400 ÷ 15 conversions = $26.67 CPA. Core efficiency metric for lead generation.',
            },
            {
              name: 'CVR (Conversion Rate)',
              formula: '(Total Conversions ÷ Total Clicks) × 100',
              note: 'Example (simulated): (15 ÷ 250) × 100 = 6.00% CVR. Reflects landing page quality and intent alignment.',
            },
            {
              name: 'ROAS (Return On Ad Spend)',
              formula: 'Tracked Conversion Revenue ÷ Total Ad Spend',
              note: 'Example (simulated): $1,800 ÷ $400 = 4.5x (450%). Core profitability ratio for e-commerce and valued leads.',
            },
          ],
          interviewQuestions: [
            {
              question: 'Should a lead-generation form conversion use "Count: One" or "Count: Every"? Why?',
              sampleAnswer: 'Always "One". If the same prospect refreshes the thank-you page twice or submits the form twice asking a follow-up question, they are still one unique sales lead. Counting "Every" inflates lead counts and misleads Smart Bidding.',
            },
            {
              question: 'Walk me through diagnosing a campaign that has strong CTR (6%) but terrible CVR (0.4%).',
              sampleAnswer: 'High CTR means the ad earned interest, so the leak occurs post-click or in intent mismatch. I would audit Search Terms to see if clicks came from curious non-buyers, compare ad promise vs. landing page headline (message match), test mobile load speed/forms, verify conversion tag firing isn’t broken, and inspect pricing/trust barriers.',
            },
          ],
          faqs: [
            {
              question: 'Can I set up a Google Ads conversion tracking plan without owning a live website?',
              answer: 'Yes. Professionals draft full Measurement Plans in Google Sheets outlining trigger events, counting rules, primary/secondary designations, and QA checklists before handing them to developers or implementing them inside a demo site/sandbox.',
            },
            {
              question: 'What is the difference between a Conversion and a GA4 Key Event?',
              answer: 'In GA4, important events are called "Key Events". When GA4 is linked to Google Ads, selected Key Events can be imported directly as Google Ads Conversions for bidding and reporting.',
            },
          ],
          lessonSummary:
            'Accurate conversion tracking turns Google Ads into an accountable revenue engine, while Landing Page Experience ensures paid clicks actually convert. Combined with fluent command of CPC, CPM, CTR, CPA, CVR, and ROAS formulas, you can diagnose any funnel leak with confidence.',
          qaItems: buildSixCategoryQA('m6-c5-l1', 'tracking-lp-metrics', {
            basic: {
              q: 'A simulated Search campaign spends $300, receives 200 clicks, and earns 12 leads. What are its CPC and CPA?',
              a: 'CPC = $1.50 ($300 ÷ 200 clicks) and CPA = $25.00 ($300 ÷ 12 leads).',
              ex: 'CPC tracks cost to bring someone to your site; CPA tracks cost to generate an actual conversion action.',
              rw: 'Business owners care far more about CPA ($25/lead) than CPC ($1.50/click) when evaluating profitability.',
              why: 'Unit economics separate traffic price from acquisition cost.',
            },
            intermediate: {
              q: 'What is the difference between Primary and Secondary conversion actions in Google Ads?',
              a: 'Primary actions are used directly by Smart Bidding to optimize bids and appear in the main Conversions column. Secondary actions are observed only in All Conversions without influencing bidding.',
              ex: 'Keeping micro-events (video views, PDF clicks) as Secondary avoids confusing automated bidding.',
              rw: 'A SaaS sets "Demo Request Submitted" as Primary and "Pricing Page Viewed" as Secondary.',
              why: 'Algorithm optimization is only as smart as the goal signal you feed it.',
            },
            advanced: {
              q: 'Why do experienced advertisers import offline CRM conversions (e.g., SQLs or Closed-Won deals) back into Google Ads using GCLID?',
              a: 'Form submissions alone can attract spam or unqualified leads. Importing verified sales outcomes trains Smart Bidding to pursue search queries that produce real revenue rather than cheap junk forms.',
              ex: 'When HubSpot passes back GCLID + deal value, Google learns which keywords attract paying customers.',
              rw: 'A B2B cybersecurity vendor discovers a lower-CTR keyword drives 3× higher closed-deal rate than a flashy high-volume keyword.',
              why: 'Optimizing closer to cash flow aligns marketing automation directly with sales quality.',
            },
            scenario: {
              q: 'Yesterday you received 50 clicks on your ad, 5 people definitely filled out your form (you got 5 emails), yet Google Ads reports 0 conversions. What are the first 3 things you check?',
              a: '1) Check whether the conversion tag/trigger fires properly using Tag Assistant Preview Mode; 2) Verify the Thank-You page URL or form-submit listener wasn’t changed by a developer; 3) Allow for attribution/reporting lag (sometimes several hours) and confirm GCLID auto-tagging isn’t stripped by redirects.',
              ex: 'Broken redirects often strip `?gclid=` query parameters before the landing page reads them.',
              rw: 'Checking Tag Assistant saves days of flying blind after a website redesign.',
              why: 'Confirming measurement integrity must happen before altering bids or pausing keywords.',
            },
            interview: {
              q: 'Why is Message Match critical for both Conversion Rate and Quality Score?',
              a: 'When a landing page headline directly echoes the user’s query and ad promise, visitors immediately feel they are in the right place (lifting CVR) and Google grades Landing Page Experience higher (lowering CPC via Quality Score).',
              ex: 'Query "24/7 emergency dentist" → Ad "24/7 Emergency Dentist" → Hero H1 "Need an Emergency Dentist Right Now? Call Now."',
              rw: 'Replacing generic "Welcome to Our Clinic" homepages with service-specific landing pages is one of the fastest CRO wins.',
              why: 'Continuity eliminates cognitive friction in the first 3 seconds post-click.',
            },
            faq: {
              q: 'Why is CPM still useful to calculate in a Search campaign?',
              a: 'While Search runs primarily on CPC, computing CPM lets you benchmark how expensive it is to earn 1,000 impressions against Display, YouTube, or Meta Ads—especially for Brand Awareness or share-of-voice comparisons.',
              ex: 'Formula: (Spend ÷ Impressions) × 1,000.',
              rw: 'Comparing $35 Search CPM vs. $9 Meta CPM reminds teams that active Search intent costs more per eyeball—and typically converts faster.',
              why: 'Standardized visibility metrics enable fair cross-channel budgeting.',
            },
          }),
          quickQuizIds: ['q-m6-5'],
        }),
      ],
    },

    // =========================================================================
    // CHAPTER 6
    // =========================================================================
    {
      id: 'm6-c6',
      moduleId: 'mod-6',
      number: 6,
      title: 'Campaign Optimization, Search Terms & Reporting',
      description:
        'Audit simulated Search Terms Reports to eliminate wasted spend and harvest winning keywords, follow a disciplined weekly/monthly optimization cadence, and deliver executive-ready Google Ads performance reports.',
      estimatedHours: 2.5,
      topicsCovered: [
        'Campaign Optimization Routines',
        'Search Terms Report Analysis',
        'Google Ads Performance Reporting',
      ],
      lessons: [
        buildLesson({
          id: 'm6-c6-l1',
          moduleId: 'mod-6',
          chapterId: 'm6-c6',
          title: 'Search Terms Reports, Campaign Optimization & Performance Reporting',
          durationMinutes: 150,
          level: 'intermediate',
          introduction:
            'Launching a campaign is only the beginning—real profitability is forged through disciplined post-launch optimization. Every dollar spent produces query data inside the Search Terms Report telling you what customers *actually* typed, which ads resonated, and where money leaked. In this final chapter, you will practice auditing simulated Search Terms datasets, applying repeatable weekly optimization checklists, and writing clear executive campaign reports.',
          learningObjectives: [
            'Analyze a Search Terms Report to separate profitable queries (promote to Exact/Phrase) from irrelevant bleeders (add as Negatives).',
            'Execute a structured weekly, bi-weekly, and monthly Google Ads optimization checklist without knee-jerk over-editing.',
            'Segment performance reports by Device, Location, Time of Day, and Brand vs. Non-Brand for actionable insights.',
            'Assemble a complete Final Simulated Google Ads Campaign Report combining strategy, keywords, RSAs, budget forecast, tracking plan, and optimization roadmap.',
          ],
          meaningAndDefinition:
            'Campaign Optimization is the ongoing, data-driven cycle of removing wasted spend, reinforcing profitable queries/ads/audiences, improving landing pages, and refining bids/budgets. The Search Terms Report reveals the exact word-for-word queries typed by users that triggered your ads and resulted in impressions or clicks. Performance Reporting translates raw campaign metrics into crisp business decisions—answering what happened, why it happened, and what to do next.',
          detailedExplanation: [
            'The Search Terms Report is the single highest-ROI screen in Google Ads for beginners and veterans alike. Remember: you choose Keywords, but users type Search Terms. Every week, sort the report by Spend (Cost) descending and scan for three buckets: (1) Irrelevant / Zero-Intent Queries (add immediately as Negative Keywords with careful singular/plural variants), (2) High-Converting New Queries (promote into Exact or Phrase match keywords—and if they reflect a new theme, create a tailored Ad Group!), and (3) High-Spend / Zero-Conversion Ambiguous Queries (inspect landing page match and wait for statistical significance before pausing).',
            'Avoid "Over-Tweaking Syndrome". Pausing a keyword after 4 clicks with 0 conversions isn’t optimization—it’s impatience! Use statistical judgment: if your baseline CVR is 5% (1 lead per 20 clicks), you shouldn’t panic at 10 clicks without a lead; wait closer to 2×–3× your target CPA in spend (or ~40–60 clicks) unless the search term is clearly irrelevant.',
            'Structure your Optimization Cadence into clean rhythms: Weekly (Search terms hygiene, budget pacing vs. 30.4 cap, broken URLs/disapproved ads, sudden CPA/CTR anomalies); Bi-Weekly/Monthly (RSA asset swaps replacing "Low" performers, device/location/schedule reviews, Quality Score checks, Impression Share Lost Budget vs. Rank audit, landing page CRO testing); Quarterly (Account restructuring check, offline CRM lead-quality audit, seasonal forecast updates).',
            'Executive Performance Reporting should NEVER be a raw screenshot dump of 25 spreadsheet columns. Structure every client or capstone report in 4 clear sections: (1) Executive Summary (Spend, Conversions, CPA/ROAS vs. goal + 3-bullet takeaway), (2) Trend & Channel Breakdown (Brand vs. Non-Brand, Top Campaigns, Device & Geo splits), (3) Key Actions Taken (negatives added, ad tests launched, tracking fixes), and (4) Next 30-Day Priorities (clear hypothesis, owner, and expected impact). Always label mock or practice reports prominently as **SIMULATED**.',
          ],
          importantTerminology: [
            {
              term: 'Search Terms Report',
              definition: 'Google Ads report listing the actual queries users typed that triggered your ads, along with clicks, impressions, cost, and conversions.',
              example: 'Keyword "accounting software" triggered search term "free accounting homework answers" → exclude "homework"!',
            },
            {
              term: 'Keyword Harvesting',
              definition: 'Promoting profitable, high-converting queries discovered in Search Terms directly into Exact or Phrase Match keywords.',
              example: 'Moving "single tooth implant financing austin" from a broad/phrase catch into its own Exact target.',
            },
            {
              term: 'Bid / Segment Analysis',
              definition: 'Breaking data down by Device (Mobile/Desktop), Hour of Day, Day of Week, or Location to spot hidden profitability gaps.',
              example: 'Discovering desktop converts at 2.5× the rate of mobile on complex B2B software trials.',
            },
            {
              term: 'Learning Phase',
              definition: 'Calibration period (typically 5–14 days) after major budget, bidding, or conversion changes while Smart Bidding stabilizes.',
              example: 'Making massive daily edits traps automated strategies inside perpetual learning volatility.',
            },
            {
              term: 'Wasted Spend Ratio',
              definition: 'Percentage of total spend consumed by irrelevant search terms or zero-converting high-cost terms.',
              example: 'Auditing a simulated dataset reveals $185 of $950 (19.5%) leaked onto irrelevant terms.',
            },
          ],
          howItWorks: [
            '1. Export or review the Search Terms Report sorted by Cost (highest first).',
            '2. Flag irrelevant queries → assign Phrase/Exact Negatives (include plural variants!).',
            '3. Flag converting unexpected queries → harvest as positive Exact/Phrase keywords.',
            '4. Segment campaign metrics by Brand vs. Non-Brand, Device, and Location to pinpoint outliers.',
            '5. Check RSA Asset ratings, disapproved ads, landing page errors, and Impression Share Lost (Budget vs. Rank).',
            '6. Summarize findings into a concise 4-part executive report (Summary → Breakdown → Actions → Next Steps).',
          ],
          whyBusinessesUseIt: [
            'Recovers 15–35% of typical ad spend silently leaking into junk search terms.',
            'Compounds ROI month over month as converting queries are harvested and weak messaging is replaced.',
            'Builds stakeholder trust through calm, transparent, insight-first reporting.',
            'Connects paid search insights directly back to SEO, product offers, and landing page improvements.',
          ],
          typesAndCategories: [
            {
              name: 'Weekly Hygiene Checklist',
              description: 'Search terms exclusions, disapprovals, pacing vs. monthly cap, broken URLs, anomaly alerts.',
              example: 'Every Monday: spend 20 minutes checking new search terms and pacing.',
            },
            {
              name: 'Monthly Performance Optimization',
              description: 'RSA asset swaps, device/location/schedule bid adjustments or insights, Impression Share audit, landing page A/B planning.',
              example: 'Replacing bottom-performing RSA descriptions once sufficient impression volume collects.',
            },
            {
              name: 'Executive Client / Portfolio Report',
              description: 'Visual summary answering "Did we hit our business goal, what leaked, what did we fix, and what is next?"',
              example: '2-page PDF / Slide Deck + Google Sheet appendix clearly tagged Simulated or Live.',
            },
          ],
          realWorldExamples: [
            {
              brandOrScenario: 'Simulated Audit: BrightSmile Dental — Search Terms Cleanup',
              context: 'Simulated 30-day dataset shows $1,500 spent with $290 leaking onto queries containing "jobs", "free dental clinic", "school", and "denture glue".',
              outcome: 'Simulated audit blocks all 4 clusters via negatives, reallocates $290 toward high-converting "[dental implant cost austin]" queries, and outlines a 30-day optimization hypothesis.',
              isSimulated: true,
            },
          ],
          professionalUseCases: [
            'Presenting monthly performance decks to founders, CMOs, or freelance retainer clients.',
            'Conducting pre-hire paid search account audits during Google Ads specialist interviews.',
            'Turning search term discoveries into new SEO blog/landing page topics for content teams.',
          ],
          toolsRequired: [
            { name: 'Google Sheets / Microsoft Excel', cost: 'Free', purpose: 'Filter Search Terms exports, flag wasted spend using =SUMIF(), and chart campaign KPIs.' },
            { name: 'Google Looker Studio', cost: 'Free', purpose: 'Optional visual dashboard connected cleanly to Google Sheets exports.' },
            { name: 'Google Slides / Docs', cost: 'Free', purpose: 'Package the executive-ready Final Simulated Google Ads Campaign Report.' },
          ],
          toolTutorials: [
            {
              toolName: 'Search Terms Triage in Google Sheets (Simulated Data)',
              costType: 'Free',
              requiresLiveAccount: false,
              steps: [
                'Paste your simulated Search Terms dataset with columns: Search Term, Match Type, Clicks, Cost, Conversions, Revenue.',
                'Add a "Decision" column with dropdown options: Exclude (Negative), Harvest (Add Keyword), Monitor, Keep.',
                'Add a "Suggested Negative / Target" column capturing exact syntax (e.g., "jobs" or [dental implant financing]).',
                'Use =SUMIF(G2:G100,"Exclude (Negative)",D2:D100) to calculate total recoverable wasted spend automatically.',
              ],
              outputPreview: 'Summary cell quantifying exact simulated dollars flagged for negative exclusion vs. profitable harvesting.',
            },
          ],
          practicalDemonstration: {
            title: 'Simulated Search Terms Audit (BrightSmile Dental)',
            scenario: 'Reviewing 6 representative simulated queries to decide what to exclude, harvest, or keep.',
            steps: [
              'Sort by Cost descending to catch biggest leaks first.',
              'Assign Negatives to off-intent queries and Exact Match additions to high-converting discoveries.',
              'Total up recoverable wasted spend to show impact clearly inside an executive report.',
            ],
            sampleOutput: `[SIMULATED SEARCH TERMS SAMPLE — NOT LIVE ACCOUNT DATA]
Search Term                          | Clicks | Cost   | Conv. | Decision            | Action
-------------------------------------|--------|--------|-------|---------------------|---------------------------
dental implant specialist austin     | 18     | $144   | 3     | Harvest (Exact)     | Add [dental implant specialist austin]
dental school free implants          | 14     | $84    | 0     | Exclude (Negative)  | Add neg: "dental school", "free"
dental assistant jobs near me        | 11     | $55    | 0     | Exclude (Negative)  | Add neg: "jobs", "job", "assistant"
tooth implant financing options      | 9      | $63    | 2     | Harvest (Exact)     | Route to /implant-pricing
best toothpaste for crowns           | 8      | $32    | 0     | Exclude (Negative)  | Add neg: "toothpaste"
single tooth implant cost            | 16     | $128   | 2     | Keep                | Monitor CVR & test Offer headline

Simulated Recoverable Wasted Spend Identified: $171 / $506 (33.8% of sample spend!)`,
            note: 'Every figure above is a simulated training dataset clearly labeled to illustrate audit reasoning.',
          },
          handsOnAssignment: {
            title: 'Assemble Your Final Simulated Google Ads Campaign Report',
            instructions: [
              'Combine your previous Module 6 outputs into one cohesive campaign capstone package (Google Slides/Doc + Sheet links).',
              'Include: Executive Summary (explicitly labeled SIMULATED), Account Architecture, 30 Keywords + 20+ Negatives, 3 RSAs + Assets, Budget & 3-Scenario Forecast, Conversion Tracking Plan, Search Terms Triage Sample, and a 30-60-90 Day Optimization Roadmap.',
              'Add clear "Next 30-Day Recommendations" tied to metrics rather than vague slogans.',
            ],
            deliverable: 'Final Simulated Google Ads Campaign Report (Portfolio-Ready Capstone).',
            estimatedMinutes: 60,
          },
          expectedPracticalOutput:
            'A polished, portfolio-ready Simulated Google Ads Campaign Report proving end-to-end search advertising mastery with zero live spend required.',
          commonMistakes: [
            'Pausing keywords emotionally after 3–5 clicks with zero conversions instead of waiting for meaningful volume.',
            'Adding single-word negative keywords carelessly without checking for conflicts with converting queries.',
            'Sending clients walls of raw spreadsheets instead of concise executive takeaways + next steps.',
            'Presenting simulated or forecast numbers without labeling them transparently as simulated.',
          ],
          bestPractices: [
            'Sort Search Terms Reports by Cost descending first to recover the largest budget leaks quickly.',
            'Separate Brand vs. Non-Brand tables inside every performance report for honest ROI clarity.',
            'Log every major change with date + hypothesis so you can correlate results cleanly 2 weeks later.',
            'Tie every report insight to one concrete decision (Pause, Exclude, Harvest, Test, Scale, or Fix LP).',
          ],
          interviewQuestions: [
            {
              question: 'If you inherit a live Google Ads account wasting money, what do you audit in the first 30 minutes?',
              sampleAnswer: '1) Conversion tracking accuracy (are junk micro-events set as Primary?); 2) Search Terms Report sorted by cost descending for immediate negative exclusions; 3) Campaign Settings (Display Expansion ON? Presence-only geo?); 4) Brand vs. Non-Brand mixing; 5) Budget caps and Lost IS (Budget vs. Rank); and 6) Top landing page speed and message match.',
            },
            {
              question: 'How do you structure a monthly Google Ads report for a non-technical CEO?',
              sampleAnswer: 'Start with business outcomes on Page 1: Spend, Leads/Revenue, CPA/ROAS vs. Target, and 3 plain-English takeaways. Follow with Brand vs. Non-Brand splits, key waste removed/tests run, and concrete priorities for next month—putting granular keyword tables in an appendix.',
            },
          ],
          faqs: [
            {
              question: 'Does Google Ads show 100% of search terms in the Search Terms Report?',
              answer: 'No. Due to privacy thresholds, Google hides low-volume search terms that do not meet anonymity criteria, so the Search Terms Report reflects a large representative subset rather than every single click.',
            },
            {
              question: 'Can I showcase a Simulated Google Ads Campaign Report in my beginner portfolio?',
              answer: 'Yes—employers respect transparent, rigorous simulated strategy and audit decks far more than inflated claims. Always label simulated forecasts clearly as "Simulated Campaign Plan / Mock Audit" and explain your reasoning thoroughly.',
            },
          ],
          lessonSummary:
            'Disciplined optimization transforms average Google Ads builds into compounding profit engines. By triaging Search Terms Reports methodically, following calm weekly/monthly cadences, and communicating clearly through transparent, decision-focused reports, you operate at professional agency standard.',
          qaItems: buildSixCategoryQA('m6-c6-l1', 'optimization-reporting', {
            basic: {
              q: 'What is the primary purpose of reviewing the Search Terms Report weekly?',
              a: 'To see the actual queries triggering your ads so you can exclude irrelevant spend (Negatives) and capture converting queries as dedicated keywords (Harvesting).',
              ex: 'Search Terms shows user reality versus advertiser assumptions.',
              rw: 'Spotting "free template" and "jobs" early prevents hundreds or thousands in wasted spend.',
              why: 'Ongoing query hygiene is the fastest lever to improve Google Ads efficiency.',
            },
            intermediate: {
              q: 'How should you decide whether to pause a keyword that has spent money with 0 conversions?',
              a: 'First verify the search term is relevant and tracking works; then evaluate statistical volume—commonly waiting until spend reaches roughly 2×–3× your target CPA (or adequate click volume based on baseline CVR) before pausing.',
              ex: 'If average CVR is 4% (1 lead per 25 clicks), pausing after 6 clicks risks cutting future winners prematurely.',
              rw: 'Patience prevents erratic shrinking of otherwise healthy campaigns.',
              why: 'Small samples exhibit high random variance; decisions require sufficient data.',
            },
            advanced: {
              q: 'Why should advertisers inspect Impression Share alongside CPA and ROAS before recommending a budget increase?',
              a: 'If CPA/ROAS is profitable and Search Lost IS (Budget) is high, adding budget unlocks real extra conversions. If Search Lost IS (Budget) is near 0%, raising daily budget won’t spend much more—growth requires broader keywords, better Quality Score, or higher bids.',
              ex: 'Impression Share reveals ceiling headroom that CPA alone never shows.',
              rw: 'A profitable campaign with 40% Lost IS (Budget) is an easy scale recommendation; one with 2% Lost IS (Budget) needs keyword expansion.',
              why: 'Scaling decisions must respect available auction demand.',
            },
            scenario: {
              q: 'In a simulated audit of $1,200 spend, 28% went to mobile users converting at 0.5% while desktop converted at 6.2%. What 3 things should you investigate before blindly excluding mobile?',
              a: '1) Check mobile landing page load speed and Core Web Vitals; 2) Test whether the mobile form/CTA button breaks or feels tedious on small screens; 3) Confirm whether mobile searchers prefer calling (is call tracking set up?) rather than filling long forms.',
              ex: 'Poor mobile CVR is often a UX or missing-call-tracking problem, not inherently bad mobile intent.',
              rw: 'Fixing a broken mobile submit button often unlocks huge volume without sacrificing mobile reach.',
              why: 'Diagnose root cause before cutting an entire device segment.',
            },
            interview: {
              q: 'How do you handle a client who demands "guaranteed 100 leads next month" before launching their first Google Ads test?',
              a: 'Be honest and consultative: Google Ads auctions are dynamic, so ethical marketers never guarantee exact lead volume pre-launch. Instead, provide Conservative / Base / Optimistic simulated forecast ranges using Keyword Planner CPC data, define tracking milestones for Month 1 learning, and tie optimization levers to hitting target CPA over time.',
              ex: 'Over-promising guarantees erodes trust the first week a CPC shifts unexpectedly.',
              rw: 'Presenting scenario models positions you as a transparent strategist rather than a hype salesperson.',
              why: 'Credibility and clear expectation-setting retain long-term clients.',
            },
            faq: {
              q: 'Is it okay to use Google Looker Studio to visualize a Google Sheets simulated Google Ads report?',
              a: 'Yes! Connecting Google Sheets directly to Looker Studio (both free) lets you build clean executive scorecards, time-series charts, and campaign tables suitable for impressive portfolio screenshots.',
              ex: 'Ensure charts clearly display "(Simulated Dataset)" in the report subtitle.',
              rw: 'Interactive dashboards stand out sharply in junior performance-marketing job applications.',
              why: 'Clear visual storytelling elevates analytical work.',
            },
          }),
          quickQuizIds: ['q-m6-1', 'q-m6-5'],
        }),
      ],
    },
  ],

  // =========================================================================
  // 8 PRACTICAL ASSIGNMENTS (a-m6-1 through a-m6-8)
  // =========================================================================
  assignments: [
    {
      id: 'a-m6-1',
      moduleId: 'mod-6',
      chapterId: 'm6-c1',
      title: 'Google Ads Campaign Strategy & Goal Brief',
      objective:
        'Define a clear Search advertising strategy covering business goals, target audience intent, geographic scope, USP, offer, and zero-spend planning constraints.',
      businessScenario:
        'You have been hired as a freelance paid search planner to design a simulated Google Ads Search strategy for either BrightSmile Dental Studio (local lead generation), TaskFlow CRM (B2B SaaS), or a brand of your choice.',
      skillsToLearn: [
        'Goal-to-conversion mapping',
        'Paid Search suitability analysis',
        'Brand vs. Non-Brand strategy separation',
        'Geographic & scheduling guardrails',
      ],
      requiredTools: [
        { name: 'Google Docs', cost: 'Free', url: 'https://docs.google.com/' },
        { name: 'Google Ads Transparency Center', cost: 'Free', url: 'https://adstransparency.google.com/' },
      ],
      requiredResources: [
        'Lesson 1.1 Account Structure framework',
        '3 real competitor ads inspected via Google Ads Transparency Center',
      ],
      requiresLiveAccountOrBudget:
        'No live Google Ads account or paid spend required. This is a 100% planning and simulation brief.',
      stepByStepInstructions: [
        'Choose your business, core offer, average customer value, and target primary conversion action.',
        'Define geographic targeting ("Presence only" vs. regional/national), target language, and ideal ad schedule.',
        'Inspect 3 competitors in Google Ads Transparency Center and summarize recurring offers, CTAs, and messaging gaps.',
        'Outline why Brand and Non-Brand Search should remain separated and note Display Network = OFF.',
        'State an acceptable Target CPA range derived from unit economics (marked clearly as simulated planning assumptions).',
      ],
      expectedOutput:
        'A crisp 2-page Google Ads Campaign Strategy Brief with competitive messaging observations and clear campaign guardrails.',
      exampleOutput:
        '[SIMULATED STRATEGY BRIEF] BrightSmile Dental Studio | Goal: Qualified Implant Consults | Geo: 8-mi radius Austin (Presence Only) | Target CPA Planning Range: $110–$140 | Networks: Google Search Only (Display OFF) | Primary Conversion: Thank-You Form + >60s Call.',
      submissionRequirements: [
        'Target business profile, offer, and primary conversion goal',
        'Competitor scan notes (3 ads observed)',
        'Location, network, and scheduling specifications',
        'Simulated Target CPA assumption and rationale',
      ],
      evaluationCriteria: [
        'Clear link between business economics and Search campaign goal',
        'Accurate understanding of Presence-only location targeting and Network isolation',
        'Actionable competitor positioning takeaways',
      ],
      evaluationChecklist: [
        'I clearly separated Brand vs. Non-Brand goals.',
        'I specified Search Network only (Display Expansion OFF).',
        'I defined geographic targeting as "Presence only" where appropriate.',
        'I labeled all numerical targets as simulated planning assumptions.',
      ],
      commonMistakes: [
        'Writing vague goals like "get more traffic" instead of specific conversion actions.',
        'Skipping competitive research before positioning the offer.',
      ],
      estimatedHours: 1,
    },
    {
      id: 'a-m6-2',
      moduleId: 'mod-6',
      chapterId: 'm6-c2',
      title: '30-Keyword Research & Match Type Sheet',
      objective:
        'Build a commercially focused 30-keyword dataset using Keyword Planner ranges, Search Intent classification, and disciplined Exact/Phrase match types.',
      businessScenario:
        'Before structuring ad groups and ads, your planning team needs 30 vetted keywords prioritized by commercial buying intent and estimated CPC ranges.',
      skillsToLearn: [
        'Google Keyword Planner discovery workflow',
        'Search intent tagging',
        'Exact vs. Phrase vs. Broad match selection',
        'CPC range benchmarking',
      ],
      requiredTools: [
        { name: 'Google Keyword Planner', cost: 'Free', url: 'https://ads.google.com/home/tools/keyword-planner/' },
        { name: 'Google Sheets', cost: 'Free', url: 'https://sheets.google.com/' },
      ],
      requiredResources: [
        'Seed keywords from Assignment 1',
        'Lesson 2.1 Match Types & Intent Guide',
      ],
      requiresLiveAccountOrBudget:
        'No paid spend required. Free Expert Mode access (no billing) lets you view volume ranges, or supplement with Google Autocomplete & simulated CPC range estimates clearly noted.',
      stepByStepInstructions: [
        'Generate keyword ideas around 3–4 commercial seed topics aligned to your core services/products.',
        'Filter out informational/DIY/job terms and keep the top 30 commercial/transactional keywords.',
        'Format every keyword using exact Google Ads syntax: [exact match], "phrase match", or plain broad (limit Broad to max 3 marked "Future Smart Bidding Test").',
        'Add columns: Search Intent, Monthly Volume Range, Est. CPC Low/High, Priority (High/Med/Low), and Target Ad Group.',
      ],
      expectedOutput:
        'A clean 30-row Google Sheet with verified syntax, intent classifications, bid range context, and ad group assignments.',
      exampleOutput:
        'Row 1: [dental implant dentist austin] | Exact | Transactional | 100–1K | Low $6.50 / High $14.20 | High | AG-2A Single Tooth Implant (Simulated range if tool unavailable).',
      submissionRequirements: [
        'Minimum 30 unique keywords properly formatted with match-type syntax',
        'Intent tag on every keyword',
        'Source transparency noting real Keyword Planner ranges vs. simulated illustrative estimates',
      ],
      evaluationCriteria: [
        'High ratio of Transactional and Commercial Investigation intent',
        'Correct Exact/Phrase bracket and quote formatting',
        'Logical priority tiers and CPC awareness',
      ],
      evaluationChecklist: [
        'I included exactly 30+ unique commercial keywords.',
        'Every keyword uses proper [Exact] or "Phrase" syntax.',
        'I excluded purely informational "how to" or "free" queries.',
        'I tagged data source/simulated status honestly.',
      ],
      commonMistakes: [
        'Filling the list with informational blog topics instead of buyer-intent searches.',
        'Putting all 30 keywords into Broad Match with zero rationale.',
      ],
      estimatedHours: 1.5,
    },
    {
      id: 'a-m6-3',
      moduleId: 'mod-6',
      chapterId: 'm6-c1',
      title: 'Ad Group Structure & Campaign Hierarchy Map',
      objective:
        'Organize your campaigns and 30 keywords into a tightly themed Account → Campaign → Ad Group → Landing Page hierarchy ready for stakeholder sign-off.',
      businessScenario:
        'Your manager wants to verify that budgets stay protected and every ad group shares a focused theme with a dedicated landing page before approving ad copywriting.',
      skillsToLearn: [
        'Standardized naming conventions',
        'Single-Theme Ad Group (STAG) design',
        'Landing page message-match mapping',
        'Campaign-level setting documentation',
      ],
      requiredTools: [
        { name: 'Google Sheets', cost: 'Free', url: 'https://sheets.google.com/' },
      ],
      requiredResources: [
        '30-keyword sheet from Assignment 2',
        'Campaign Strategy Brief from Assignment 1',
      ],
      requiresLiveAccountOrBudget:
        'No live Google Ads account or spend required. Draft entirely in Google Sheets or a visual diagram.',
      stepByStepInstructions: [
        'Create at least 3 Campaigns (1 Brand + 2 Non-Brand service/product campaigns) using a standardized naming convention (e.g., GEO | Channel | Type | Focus).',
        'Map 2–3 tightly themed Ad Groups under each campaign and assign every keyword from Assignment 2 into its exact home.',
        'Assign a specific target landing page URL slug (real or proposed wireframe path) to each Ad Group.',
        'Document campaign-level settings: Goal, Networks, Location Option, Language, Bidding Phase 1, and Ad Schedule.',
      ],
      expectedOutput:
        'A structured hierarchy sheet (or Mermaid/visual diagram + Sheet) cleanly connecting all 30 keywords to campaigns, ad groups, and landing pages.',
      exampleOutput:
        'US-ATX | Search | Non-Brand | Dental Implants → AG-2A: Single Tooth Implant (6 keywords) → /dental-implants | AG-2B: Implant Cost & Financing (5 keywords) → /implant-pricing.',
      submissionRequirements: [
        '3+ campaigns with standardized naming conventions',
        '6–8 tightly themed ad groups',
        'All 30 keywords cleanly mapped with zero orphans',
        'Dedicated landing page path for every ad group',
      ],
      evaluationCriteria: [
        'Tight semantic cohesion inside each ad group',
        'Logical Brand vs. Non-Brand budget isolation',
        'Clear naming conventions and complete campaign settings',
      ],
      evaluationChecklist: [
        'Every campaign separates budgets/goals cleanly.',
        'No ad group mixes unrelated services or conflicting intents.',
        'Every ad group links to a relevant landing page path.',
        'Consistent pipe-separated naming convention applied.',
      ],
      commonMistakes: [
        'Creating 15 single-keyword ad groups unnecessarily on a small budget.',
        'Routing every single ad group to the generic homepage `/`.',
      ],
      estimatedHours: 1,
    },
    {
      id: 'a-m6-4',
      moduleId: 'mod-6',
      chapterId: 'm6-c3',
      title: 'Write 3 Responsive Search Ads (RSAs) + Assets Kit',
      objective:
        'Produce 3 character-compliant, high-converting RSAs and a full suite of supporting Ad Assets tailored to three distinct ad groups.',
      businessScenario:
        'Using three ad groups from your hierarchy map, write persuasive modular ads that earn qualified clicks and dominate SERP real estate.',
      skillsToLearn: [
        'RSA modular headline/description architecture',
        'Strict character-count validation (=LEN())',
        'Pre-qualifying ad copywriting',
        'Sitelink, Callout & Structured Snippet configuration',
      ],
      requiredTools: [
        { name: 'Google Sheets', cost: 'Free', url: 'https://sheets.google.com/' },
        { name: 'Grammarly (Free)', cost: 'Freemium', url: 'https://www.grammarly.com/' },
      ],
      requiredResources: [
        '3 Ad Groups from Assignment 3',
        'Lesson 3.1 RSA & Assets guide',
      ],
      requiresLiveAccountOrBudget:
        'No live account or spend required. Validate all limits using Google Sheets =LEN() formulas.',
      stepByStepInstructions: [
        'Select 3 distinct Ad Groups (e.g., 1 Brand or Service A, 1 Service B, 1 Pricing/Comparison theme).',
        'For EACH ad group, write 12–15 unique Headlines (≤30 chars), 4 Descriptions (≤90 chars), and 2 Display Paths (≤15 chars).',
        'Include an automated =LEN() character-count column and pass/fail status check formula.',
        'Tag each headline as Keyword, Benefit, Proof, Offer, or CTA to confirm copy diversity.',
        'Create a shared Assets tab with 4 Sitelinks (Title ≤25 + 2 descriptions ≤35), 6 Callouts (≤25), and 1 Structured Snippet (4+ values ≤25).',
      ],
      expectedOutput:
        'A validated 3-RSA + Assets workbook where every single asset passes Google Ads character limits with zero typos.',
      exampleOutput:
        'H1: "Austin Dental Implants" (22/30 OK) | D1: "Restore your smile comfortably. Book a free 3D scan in Austin today." (69/90 OK) | Sitelink: "Implant Pricing" (15/25 OK).',
      submissionRequirements: [
        '3 complete RSAs (12–15 headlines, 4 descriptions, 2 paths each)',
        'Verified character count column for every line',
        'Assets tab with 4 Sitelinks, 6 Callouts, and 1 Structured Snippet',
      ],
      evaluationCriteria: [
        'Zero character-limit violations',
        'Strong message diversity (no 10 repetitive keyword lines)',
        'Clear alignment to each ad group’s intent and pre-qualification',
      ],
      evaluationChecklist: [
        'Every Headline is ≤30 chars and Description is ≤90 chars.',
        'All Display Paths are ≤15 chars.',
        'Copy mixes Keywords, Benefits, Proof, Offers, and CTAs.',
        'Includes 4 Sitelinks with descriptions, 6 Callouts, and 1 Snippet.',
      ],
      commonMistakes: [
        'Forgetting spaces count toward character limits.',
        'Writing vague corporate slogans instead of concrete benefits and CTAs.',
      ],
      estimatedHours: 1.5,
    },
    {
      id: 'a-m6-5',
      moduleId: 'mod-6',
      chapterId: 'm6-c2',
      title: 'Negative Keyword Protection List & Conflict Check',
      objective:
        'Build a proactive, conflict-free Negative Keyword Library organized into reusable universal exclusions and campaign-specific lists.',
      businessScenario:
        'Protect your planned Search budget against classic junk traffic (jobs, DIY, students, unrelated intent) before a single impression runs.',
      skillsToLearn: [
        'Proactive negative keyword categorization',
        'Singular/plural explicit exclusion rules',
        'Conflict checking against active positive keywords',
      ],
      requiredTools: [
        { name: 'Google Sheets', cost: 'Free', url: 'https://sheets.google.com/' },
      ],
      requiredResources: [
        'Positive 30-keyword sheet from Assignment 2',
      ],
      requiresLiveAccountOrBudget:
        'No live account or spend required.',
      stepByStepInstructions: [
        'Create a Universal Exclusions list (≥15 terms) covering Employment (job, jobs, salary, hiring, internship), Education/DIY (free, course, training, tutorial, pdf, DIY), and Research fluff (wikipedia, reddit, meme, images).',
        'Create a Business-Specific Exclusions list (≥10 terms) reflecting mismatched services, competitor login portals, or low-margin items your business does not sell.',
        'Add explicit singular and plural forms where needed (remembering negatives ignore close variants!).',
        'Run a conflict check comparing every negative keyword against your 30 positive keywords and record "No Conflict Verified" for each row.',
      ],
      expectedOutput:
        'A 25+ row Negative Keyword Protection Sheet organized by tier (Shared List vs. Campaign Level) with match types and conflict verification.',
      exampleOutput:
        'Shared List: Universal | "jobs" (Phrase) | Reason: Job seekers | Conflict Check: Clear | Plural Included: "job" & "jobs".',
      submissionRequirements: [
        'Minimum 25 categorized negative keywords',
        'Explicit match types and exclusion rationale',
        'Verified conflict check against Assignment 2 positive keywords',
      ],
      evaluationCriteria: [
        'Realistic coverage of universal and industry-specific waste',
        'Inclusion of critical singular/plural variants',
        'Zero accidental conflicts with positive keywords',
      ],
      evaluationChecklist: [
        'I included both singular and plural forms for key exclusions.',
        'I separated Account/Shared vs. Campaign-specific negatives.',
        'I double-checked against my 30 positive keywords for conflicts.',
      ],
      commonMistakes: [
        'Adding "free" blindly when offering a "free consultation" or "free trial" positive keyword.',
        'Assuming negative [job] blocks "jobs" automatically.',
      ],
      estimatedHours: 1,
    },
    {
      id: 'a-m6-6',
      moduleId: 'mod-6',
      chapterId: 'm6-c4',
      title: 'Simulated Daily Budget, Bidding & Forecast Sheet',
      objective:
        'Build a transparent, formula-driven budget allocation model with 30.4× monthly charging caps, staged bidding selections, and 3 sensitivity scenarios.',
      businessScenario:
        'The founder asks: "If we invest a simulated $1,520/month ($50/day), how should we split it across campaigns and what range of results is realistic?" Build an honest planning calculator without fabricating live guarantees.',
      skillsToLearn: [
        'Average Daily Budget & 30.4× monthly cap math',
        'Conservative / Base / Optimistic scenario modeling',
        'Bidding strategy selection by conversion maturity',
        'CPA & ROAS unit-economics formulas',
      ],
      requiredTools: [
        { name: 'Google Sheets / Microsoft Excel', cost: 'Freemium', url: 'https://sheets.google.com/' },
      ],
      requiredResources: [
        'CPC range estimates from Assignment 2',
        'Lesson 4.1 Budget & Auction formulas',
      ],
      requiresLiveAccountOrBudget:
        'No live spend required. Explicitly label every forecast output as SIMULATED PLANNING MODEL.',
      stepByStepInstructions: [
        'Split a simulated monthly budget (e.g., $912 to $3,040/month) across your Brand and Non-Brand campaigns using % allocation formulas.',
        'Include columns: Daily Budget, Max Daily Overdelivery (=Daily×2), and Max Monthly Charge Cap (=Daily×30.4).',
        'Add a 3-Scenario Forecast table (Conservative, Base Case, Optimistic) with live formulas calculating Clicks, Leads/Orders, CPA, Estimated Revenue, and ROAS.',
        'Add a Bidding Roadmap row specifying Launch Strategy (Month 1) vs. Mature Strategy (Month 3+ after 15–30+ conversions).',
      ],
      expectedOutput:
        'An interactive spreadsheet model with dynamic formulas, clear simulation disclaimers, and justified bidding transitions.',
      exampleOutput:
        '[SIMULATED] $50/day | Monthly Cap: $1,520 | Base Case: $8.00 CPC → 190 clicks → 6.5% CVR → ~12 leads → $126.67 Est. CPA | Launch Bid: Max Clicks ($12 cap) → Phase 2: Target CPA.',
      submissionRequirements: [
        'Campaign budget split totaling 100%',
        'Formula-driven 2× daily and 30.4× monthly cap columns',
        'Conservative / Base / Optimistic scenario model',
        'Clear disclaimer labeling forecasts as simulated',
      ],
      evaluationCriteria: [
        'Accurate spreadsheet formulas (no hardcoded calculated cells)',
        'Correct 30.4× monthly cap calculation',
        'Realistic bidding progression matched to data maturity',
      ],
      evaluationChecklist: [
        'All calculated totals use live spreadsheet formulas.',
        'Monthly cap uses Daily Budget × 30.4.',
        'Forecast clearly warns outputs are simulated scenarios, not guarantees.',
        'Month 1 vs. Month 3 bidding strategies are justified.',
      ],
      commonMistakes: [
        'Presenting a single point estimate ("We will get exactly 42 leads") as guaranteed.',
        'Recommending strict Target CPA on Day 1 with zero conversion history.',
      ],
      estimatedHours: 1.5,
    },
    {
      id: 'a-m6-7',
      moduleId: 'mod-6',
      chapterId: 'm6-c5',
      title: 'Conversion Tracking & Landing Page Experience Plan',
      objective:
        'Design a developer-ready conversion measurement specification, audit a landing page for speed and message match, and verify core paid search KPI math.',
      businessScenario:
        'Before any future paid test runs, your team needs airtight conversion tracking specifications and a prioritized landing page checklist ensuring clicks actually convert.',
      skillsToLearn: [
        'Primary vs. Secondary conversion design',
        'GTM / GA4 trigger & counting specification',
        'PageSpeed Insights Core Web Vitals evaluation',
        'CPC, CPM, CTR, CPA, CVR, and ROAS formula fluency',
      ],
      requiredTools: [
        { name: 'Google Sheets', cost: 'Free', url: 'https://sheets.google.com/' },
        { name: 'Google PageSpeed Insights', cost: 'Free', url: 'https://pagespeed.web.dev/' },
        { name: 'Google Tag Manager / Tag Assistant', cost: 'Free', url: 'https://tagmanager.google.com/' },
      ],
      requiredResources: [
        'Lesson 5.1 quickFormulas and Conversion Plan structure',
      ],
      requiresLiveAccountOrBudget:
        'No live site ownership or paid spend required. Test any public webpage URL inside PageSpeed Insights (or audit a proposed wireframe) and draft tracking triggers on paper/Sheets.',
      stepByStepInstructions: [
        'Create a Tracking Plan table listing 2 Primary conversions (e.g., Form Submit, Call >60s) and 2 Secondary actions (e.g., Pricing Page View, Video Play) with Trigger Logic, Counting Rule (One/Every), Value Rule, Lookback Window, Attribution (DDA), and Enhanced Conversions flag.',
        'Document how each conversion will be QA-tested safely in Tag Assistant Preview Mode.',
        'Run a real public benchmark URL through PageSpeed Insights (mobile tab) and complete a 6-point Landing Page Experience Audit (Speed/CWV, Message Match, Above-the-Fold CTA, Trust Signals, Form Friction, Privacy/Contact Info).',
        'Add a formula-based KPI Calculator tab computing CPC, CPM, CTR, CPA, CVR, and ROAS on one simulated weekly snapshot.',
      ],
      expectedOutput:
        'A 3-part deliverable: Conversion Tracking Spec, Landing Page Experience Scorecard with fixes, and Paid Search KPI Calculator.',
      exampleOutput:
        'Primary Conv: "Consult Thank-You" | Trigger: URL contains `/thank-you` | Count: One | QA: Tag Assistant Preview | Simulated Snapshot: $400 spend, 10,000 impr, 250 clicks, 15 conv → CTR 2.5%, CPC $1.60, CPM $40, CVR 6%, CPA $26.67.',
      submissionRequirements: [
        'Tracking Plan table with 2 Primary & 2 Secondary actions',
        'PageSpeed mobile CWV audit + 6-point Landing Page scorecard',
        'Formula-verified CPC, CPM, CTR, CPA, CVR, ROAS calculator',
      ],
      evaluationCriteria: [
        'Accurate Primary/Secondary classification and One vs. Every counting',
        'Practical, specific Landing Page CRO fixes',
        '100% accurate Paid Search KPI formulas',
      ],
      evaluationChecklist: [
        'Lead forms use Count = One; purchases use Count = Every.',
        'Only real business outcomes are marked Primary.',
        'Message match between RSA headline and LP H1 is explicitly reviewed.',
        'CPC, CPM, CTR, and CPA formulas calculate correctly.',
      ],
      commonMistakes: [
        'Marking routine page views as Primary conversions.',
        'Auditing Desktop speed only while ignoring Mobile PageSpeed scores.',
      ],
      estimatedHours: 1.5,
    },
    {
      id: 'a-m6-8',
      moduleId: 'mod-6',
      chapterId: 'm6-c6',
      title: 'Final Simulated Google Ads Campaign Report',
      objective:
        'Synthesize every Module 6 asset into one cohesive, executive-ready, portfolio-quality Simulated Google Ads Campaign Report—including a Search Terms triage audit and 30-60-90 day optimization plan.',
      businessScenario:
        'Present your complete Google Ads campaign package as if pitching a founder or agency hiring manager. You must demonstrate strategic clarity, technical accuracy, transparent simulated data labeling, and disciplined post-launch optimization thinking.',
      skillsToLearn: [
        'Executive paid search storytelling',
        'Search Terms Report waste analysis & keyword harvesting',
        '30-60-90 day optimization roadmapping',
        'Portfolio packaging & client communication',
      ],
      requiredTools: [
        { name: 'Google Slides / Google Docs', cost: 'Free', url: 'https://docs.google.com/' },
        { name: 'Google Sheets', cost: 'Free', url: 'https://sheets.google.com/' },
        { name: 'Google Looker Studio (Optional)', cost: 'Free', url: 'https://lookerstudio.google.com/' },
      ],
      requiredResources: [
        'Completed outputs from Assignments a-m6-1 through a-m6-7',
        'Simulated Search Terms triage sample from Lesson 6.1',
      ],
      requiresLiveAccountOrBudget:
        'No live campaign or paid ad spend required. Clearly mark the entire deliverable as "SIMULATED CAMPAIGN PLAN & MOCK AUDIT" so readers see honest professional transparency.',
      stepByStepInstructions: [
        'Create a polished 8–12 slide deck (or structured report document) clearly titled "Simulated Google Ads Search Campaign Report — [Brand Name]".',
        'Section 1 (Exec Summary): Business objective, target CPA range, simulated monthly budget ($×30.4 cap), and 3 strategic pillars.',
        'Section 2 (Architecture & Research): Summarize your 3-campaign structure, key sample keywords (highlighting Match Types & Intent), and Negative Keyword safeguards.',
        'Section 3 (Creative & Assets): Showcase your 3 RSAs visually as mock Google SERP previews including Sitelinks, Callouts, and Snippets.',
        'Section 4 (Forecast & Tracking): Present Conservative/Base/Optimistic scenarios, Bidding Roadmap, Primary/Secondary Conversion Plan, and LP Audit highlights.',
        'Section 5 (Simulated Search Terms Audit): Include a 10–15 row simulated Search Terms table demonstrating Negative Exclusions, Keyword Harvesting, and exact recoverable wasted spend (=SUMIF).',
        'Section 6 (30-60-90 Day Optimization Plan): Outline weekly hygiene, monthly testing milestones, KPIs monitored, and scale criteria.',
      ],
      expectedOutput:
        'A portfolio-ready Final Simulated Google Ads Campaign Report (deck/doc + linked Google Sheets workbook) demonstrating complete end-to-end Search advertising competence.',
      exampleOutput:
        '10-slide PDF/Deck + Master Planning Workbook linking Architecture, 30 Keywords, 25+ Negatives, 3 RSAs, Budget Forecast, Tracking Plan, and Simulated Search Terms Audit showing 33.8% simulated waste recovery.',
      submissionRequirements: [
        'Executive Summary with explicit SIMULATED label',
        'Consolidated links/summaries of all 7 prior assignments',
        'Mock SERP previews for at least 3 RSAs with Assets',
        'Simulated Search Terms triage quantifying recoverable wasted spend',
        '30-60-90 day optimization and scaling roadmap',
      ],
      evaluationCriteria: [
        'Strategic coherence across keywords, ads, landing pages, tracking, and budgets',
        'Honest, transparent labeling of all simulated data and assumptions',
        'Executive polish suitable for hiring managers or prospective clients',
        'Sound statistical reasoning inside the Search Terms audit & optimization cadence',
      ],
      evaluationChecklist: [
        'Report title & forecast slides clearly state "SIMULATED".',
        'All 7 prior assignment components are integrated cleanly.',
        'Search Terms triage separates Negatives vs. Harvesting and quantifies waste.',
        'Includes concrete 30-60-90 day optimization actions tied to metrics.',
        'Clean formatting ready to publish inside my LMS Portfolio.',
      ],
      commonMistakes: [
        'Presenting simulated projections as if they were real historical client results.',
        'Dumping raw spreadsheet screenshots without executive summary callouts or next steps.',
        'Leaving inconsistent budgets or mismatched URLs between earlier sheets and the final report.',
      ],
      isFinalDeliverable: true,
      estimatedHours: 1.5,
    },
  ],

  examQuestionIds: ['q-m6-1', 'q-m6-2', 'q-m6-3', 'q-m6-4', 'q-m6-5'],
};
