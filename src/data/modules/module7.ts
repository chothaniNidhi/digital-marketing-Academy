import { Module } from '../../types/lms';
import { buildLesson, buildSixCategoryQA } from '../contentHelpers';

export const module7: Module = {
  id: 'mod-7',
  number: 7,
  code: 'MOD-07',
  title: 'Meta Ads – Facebook and Instagram',
  shortTitle: 'Meta Ads',
  description:
    'Plan, structure, design, track, and analyze full-funnel Facebook and Instagram advertising campaigns inside the Meta ecosystem. No paid ad spend is required—every practical uses campaign planning simulations, spreadsheet calculators, Canva mockups, and the free Meta Ad Library.',
  durationHours: 12,
  theoryHours: 3,
  practicalHours: 9,
  difficulty: 'intermediate',
  skillKey: 'meta_ads',
  finalDeliverableTitle: 'Meta Ads Campaign',
  accentColor: '#2563eb',
  tools: [
    {
      name: 'Meta Business Portfolio (formerly Business Manager)',
      cost: 'Free',
      note: 'Free centralized workspace for managing Pages, Instagram accounts, ad accounts, pixels, and team permissions. No ad spend required to learn the architecture.',
    },
    {
      name: 'Meta Business Suite',
      cost: 'Free',
      note: 'Free day-to-day dashboard for scheduling organic Facebook/Instagram content, managing unified inbox messages, and viewing basic insights.',
    },
    {
      name: 'Meta Ads Manager (Draft / Planning Mode)',
      cost: 'Free',
      note: 'Free interface to inspect objectives, placements, and campaign setups. You do not need to enter a payment method or publish live ads for this module.',
    },
    {
      name: 'Meta Ad Library',
      cost: 'Free',
      note: 'Completely free public transparency tool to inspect active competitor ads, formats, copy hooks, CTAs, and creative longevity across Facebook and Instagram.',
    },
    {
      name: 'Canva',
      cost: 'Freemium',
      note: 'Design static image ads (1:1, 4:5), carousel frames, and Story/Reel mockups (9:16) with safe-zone overlays.',
    },
    {
      name: 'Google Sheets',
      cost: 'Free',
      note: 'Build campaign architecture maps, audience matrices, budget projection sheets, A/B test logs, and performance analysis dashboards.',
    },
  ],
  chapters: [
    // =========================================================================
    // CHAPTER 1: Meta Advertising Ecosystem
    // =========================================================================
    {
      id: 'm7-c1',
      moduleId: 'mod-7',
      number: 1,
      title: 'Meta Advertising Ecosystem',
      description:
        'Understand how paid advertising works across Facebook, Instagram, Messenger, and the Audience Network, and learn the exact roles of Meta Business Suite, Meta Ads Manager, and Meta Business Portfolio.',
      estimatedHours: 1.5,
      topicsCovered: [
        'Introduction to Meta Ads',
        'Meta Business Suite',
        'Meta Ads Manager',
        'Meta Business Portfolio',
      ],
      lessons: [
        buildLesson({
          id: 'm7-c1-l1',
          moduleId: 'mod-7',
          chapterId: 'm7-c1',
          title: 'Navigating the Meta Advertising Ecosystem: Suite, Ads Manager & Portfolio',
          durationMinutes: 90,
          level: 'beginner',
          introduction:
            'Paid launches are NOT required to master Meta Ads. Before spending a single rupee or dollar, professional media buyers understand the architecture connecting organic social profiles to paid ad accounts, tracking assets, and permissions. In this lesson you will map the entire Meta ecosystem and use the free Meta Ad Library to study real active ads.',
          learningObjectives: [
            'Explain how Meta Ads differ from search intent ads like Google Search and why interruption marketing works across Facebook and Instagram.',
            'Distinguish clearly between Meta Business Suite, Meta Ads Manager, and Meta Business Portfolio (formerly Business Manager).',
            'Design a clean asset-ownership hierarchy connecting Pages, Instagram accounts, Ad Accounts, Datasets/Pixels, and Domains.',
            'Use the free Meta Ad Library to audit competitor messaging, formats, and active creative angles without spending money.',
          ],
          meaningAndDefinition:
            'Meta Ads is the unified paid advertising platform that serves ads across Meta technologies—including Facebook, Instagram, Messenger, WhatsApp click-to-chat placements, and third-party apps in the Audience Network—using interest, behavioral, demographic, and first-party data signals combined with automated auction delivery.',
          detailedExplanation: [
            'Unlike Google Search ads—which capture active demand when a user types a query—Meta Ads primarily generate and shape demand through discovery. People scroll Facebook Reels, Instagram Stories, and Feeds for entertainment and connection; winning ads earn attention visually and match the right offer to the right audience slice.',
            'Meta Business Portfolio (formerly called Business Manager) sits at the top of the professional hierarchy. It is the ownership vault that holds your company’s digital assets: Facebook Pages, Instagram professional accounts, Ad Accounts, Datasets (Pixels & Conversions API connections), Commerce Catalogs, verified Domains, and user/partner role permissions.',
            'Meta Business Suite is the operational hub for social media managers and small business owners. It handles organic post/reel scheduling, unified comment and DM inboxes (Facebook + Instagram), content planners, automated replies, and basic organic/boosted post insights.',
            'Meta Ads Manager is the dedicated performance marketing cockpit. While Business Suite offers a simplified "Boost Post" button, Ads Manager unlocks all 6 ODAX campaign objectives, full Advantage+ and manual placement control, granular audience targeting, custom conversions, Conversions API event selection, bidding controls, A/B experiments, and multi-column diagnostic reporting.',
            'Keeping organic management (Suite), asset ownership & security (Portfolio), and paid execution (Ads Manager) mentally and operationally separated prevents costly beginner mistakes—such as running client ads from a personal ad account or letting an agency own your Pixel and historical conversion data.',
          ],
          importantTerminology: [
            {
              term: 'Meta Business Portfolio',
              definition:
                'The top-level organizational container (formerly Business Manager) that securely owns and governs Pages, Instagram accounts, Ad Accounts, Datasets, Domains, and team/partner access.',
              example: 'An agency requests "Partner Access" to a client’s Portfolio instead of asking for their personal Facebook login.',
            },
            {
              term: 'Meta Business Suite',
              definition:
                'A free all-in-one operational workspace for scheduling organic posts/Stories/Reels, answering comments and DMs, and viewing basic cross-platform insights.',
              example: 'A cafe manager schedules 15 monthly Instagram posts and replies to Messenger inquiries from Business Suite.',
            },
            {
              term: 'Meta Ads Manager',
              definition:
                'The advanced campaign creation, optimization, and reporting platform used by media buyers to run full-funnel Facebook and Instagram ad campaigns.',
              example: 'Using Ads Manager to run a Lead Generation campaign optimizing for Instant Form submissions across Reels and Feeds.',
            },
            {
              term: 'Ad Account',
              definition:
                'The billing, currency, time-zone, and campaign-execution container inside a Business Portfolio. Currency and time zone cannot be changed after creation.',
              example: 'Setting up an INR Ad Account in Asia/Kolkata time zone for a Mumbai-based coaching business.',
            },
            {
              term: 'Meta Ad Library',
              definition:
                'A free, public searchable database showing active ads running across Meta technologies (and inactive ads for social/political issues), filterable by country and platform.',
              example: 'Checking which competitor skincare brands have kept the same video ad active for over 90 days.',
            },
            {
              term: 'Ad Auction (Total Value)',
              definition:
                'Meta’s real-time auction formula: Total Value = Advertiser Bid × Estimated Action Rate + Ad Quality. The highest total value—not necessarily the highest bid—wins the impression.',
              example: 'A relevant, engaging reel ad with a lower bid can beat a boring, high-bid banner ad.',
            },
          ],
          howItWorks: [
            '1. Ownership Layer (Business Portfolio): The brand creates a Business Portfolio, enables Two-Factor Authentication (2FA) for all admins, verifies its domain, and connects its Facebook Page, Instagram account, and Ad Account.',
            '2. Organic & Inbox Layer (Business Suite): The social team publishes organic content, nurtures comments/DMs, and builds page/profile engagement audiences that paid ads can later retarget.',
            '3. Paid Execution Layer (Ads Manager): The media buyer creates campaigns using structured objectives, budgets, audiences, placements, and creatives—or drafts them in planning documents when learning without spend.',
            '4. Auction Delivery: Every time an eligible user opens Facebook or Instagram, Meta scores competing ads using Bid, Estimated Action Rate (likelihood that specific person completes the objective), and Ad Quality (positive feedback vs. hides/reports).',
            '5. Learning & Feedback Loop: Performance metrics flow back into Ads Manager and Event Manager so the marketer can diagnose creative fatigue, audience saturation, or landing page friction.',
          ],
          whyBusinessesUseIt: [
            'Unmatched multi-surface reach across Facebook, Instagram, Messenger, and WhatsApp from one platform.',
            'Visual storytelling formats ideal for creating demand when buyers are not yet actively searching on Google.',
            'Deep first-party behavioral signals allowing advertisers to reach high-likelihood buyers and retarget warm engagers.',
            'Transparent free competitive research through the Meta Ad Library before risking any testing budget.',
            'Scalable architecture supporting both solo local businesses and multi-market enterprise portfolios.',
          ],
          typesAndCategories: [
            {
              name: 'Boosted Post (Business Suite)',
              description:
                'Simplified one-click promotion of an existing organic post with limited targeting, optimization, and placement controls.',
              example: 'Quickly amplifying an event announcement to local followers for awareness.',
            },
            {
              name: 'Full Ads Manager Campaign',
              description:
                'Granular campaign architecture with full control over objectives, conversion events, placements, creative testing, and reporting columns.',
              example: 'Scaling a webinar registration funnel optimizing for completed Meta Pixel Lead events.',
            },
            {
              name: 'Business Portfolio Asset Permissions',
              description:
                'Role-based access separating Full Control admins from Partial Access employees and external agency partners.',
              example: 'Granting a freelancer Ad Account campaign access without allowing them to manage billing or remove admins.',
            },
          ],
          realWorldExamples: [
            {
              brandOrScenario: 'BeanCraft Coffee Roasters (Simulated D2C Brand)',
              context:
                'A specialty roaster previously boosted Instagram posts from a personal phone, losing track of receipts and unable to retarget website visitors.',
              outcome:
                'Moved the Page, Instagram account, Ad Account, and Dataset into a dedicated Business Portfolio, separating organic scheduling in Business Suite from Ads Manager campaigns—making permissions safe and enabling proper funnel tracking.',
              isSimulated: true,
            },
            {
              brandOrScenario: 'Competitor Audit via Meta Ad Library',
              context:
                'Before planning a simulated launch for a fitness studio, a junior marketer searches 5 local gyms in the Meta Ad Library (India, Active Ads).',
              outcome:
                'Discovered that 4 of 5 competitors used generic stock gym photos with "Join Now" copy, while the longest-running ad (120+ days) used a 20-second trainer walkthrough video offering a free 3-day pass.',
              isSimulated: true,
            },
          ],
          professionalUseCases: [
            'Onboarding a new agency client using Partner Access requests rather than sharing passwords.',
            'Auditing an inherited Meta account to spot orphaned Pixels, incorrect time zones, or risky admin setups.',
            'Running monthly competitor creative teardowns using the free Meta Ad Library.',
            'Building client-ready onboarding checklists (2FA, domain verification, billing backup, naming conventions).',
          ],
          toolsRequired: [
            { name: 'Meta Business Portfolio', cost: 'Free', purpose: 'Asset governance, roles, and hierarchy planning.' },
            { name: 'Meta Business Suite', cost: 'Free', purpose: 'Organic publishing, inbox management, and basic insights.' },
            { name: 'Meta Ads Manager', cost: 'Free', purpose: 'Campaign planning, interface familiarity, and draft mode.' },
            { name: 'Meta Ad Library', cost: 'Free', purpose: 'Zero-cost competitor creative and messaging research.' },
            { name: 'Google Sheets', cost: 'Free', purpose: 'Documenting asset inventory and competitor audit matrix.' },
          ],
          toolTutorials: [
            {
              toolName: 'Meta Ad Library',
              costType: 'Free',
              requiresLiveAccount: false,
              steps: [
                'Open facebook.com/ads/library in any browser (no login or credit card required).',
                'Select your target country (e.g., India, United States, United Kingdom) and choose "All Ads" as the ad category.',
                'Search a well-known brand or keyword in your niche (e.g., "dental clinic", "online course", "coffee subscription").',
                'Click "Filters" to inspect Platform (Facebook/Instagram), Media Type (Video/Image), and Active Status.',
                'Note the "Started running on" date—ads running 60–90+ days continuously are usually strong performers worth studying (not copying verbatim).',
                'Record hook angle, format, headline/CTA, landing page destination, and offer type in a Google Sheet.',
              ],
              outputPreview:
                'Brand | Ad Start Date | Days Active | Platform | Format | Hook Angle | Offer | CTA | Landing Type',
            },
            {
              toolName: 'Meta Business Suite vs. Ads Manager Navigation Walkthrough',
              costType: 'Free',
              requiresLiveAccount: false,
              steps: [
                'Map your asset checklist on paper or in Sheets before touching settings: Legal Business Name, 2 Backup Admins, Facebook Page, Instagram Business Account, Ad Account Currency & Time Zone, Verified Domain, Dataset/Pixel.',
                'If you have an existing Facebook account, explore business.facebook.com to locate Inbox, Planner, and Insights (Business Suite).',
                'Open the left navigation menu ("All Tools") to see how Business Suite links out to Ads Manager, Events Manager, and Business Settings (Portfolio).',
                'Remember: Never attach a payment method or publish a campaign during practice—only observe the navigation structure and label requirements.',
              ],
              outputPreview:
                'A documented Asset Ownership Diagram showing Portfolio → Assets → People/Partners + Platform Role Matrix.',
            },
          ],
          practicalDemonstration: {
            title: 'Meta Ecosystem Architecture Blueprint for a Dental Clinic',
            scenario:
              'BrightSmile Dental Clinic wants to promote teeth whitening and aligner consultations without exposing the owner’s personal Facebook profile or mixing agency billing.',
            steps: [
              'Place the clinic owner as Primary Admin with 2FA enabled + one trusted clinic manager as Backup Admin inside the Business Portfolio.',
              'Claim the BrightSmile Facebook Page, Instagram Professional Account, Domain (brightsmile.example), Dataset (BrightSmile Pixel), and a dedicated Ad Account (INR, Asia/Kolkata).',
              'Assign the receptionist Partial Access inside Meta Business Suite to reply to Instagram DMs and appointment comments.',
              'Grant the digital marketer Partner Access to the Ad Account and Dataset inside Ads Manager—never billing ownership unless explicitly agreed.',
            ],
            sampleOutput:
              'Portfolio: BrightSmile Dental Holdings\n├── People: Dr. Rao (Full Admin, 2FA), Clinic Manager (Backup Admin, 2FA), Receptionist (Suite Inbox Only)\n├── Partner: Growth Agency (Ad Account + Dataset View/Manage Campaigns)\n└── Assets: FB Page | IG @brightsmile | Ad Account (INR, IST) | Verified Domain | Dataset #BS-01',
            note: 'Planning exercise only—no live payment card or published ad required.',
          },
          handsOnAssignment: {
            title: 'Ecosystem Map & 5-Ad Meta Ad Library Audit',
            instructions: [
              'Pick one brand category (local clinic, D2C skincare, edtech course, coffee brand, or fitness studio).',
              'Create a simple Google Sheet comparing Meta Business Suite vs. Ads Manager vs. Business Portfolio in your own words (3 responsibilities each).',
              'Use the free Meta Ad Library to log 5 active ads from 2–3 real brands in your chosen category.',
              'For each ad, record: Brand, Start Date, Format (Image/Video/Carousel), Platform, Core Hook, Offer, and Call-to-Action button.',
              'Write a 3-sentence takeaway explaining why the longest-running ad likely works.',
            ],
            deliverable: 'Google Sheet containing the Ecosystem Role Matrix + 5-Ad Competitor Audit + 3-sentence insight note.',
            estimatedMinutes: 35,
          },
          expectedPracticalOutput:
            'A structured spreadsheet showing clear separation between Business Suite, Ads Manager, and Business Portfolio alongside 5 documented real-world ads from the Meta Ad Library.',
          commonMistakes: [
            'Asking clients for their personal Facebook email and password instead of using Business Portfolio Partner Access.',
            'Relying only on the "Boost Post" button inside Instagram/Business Suite for lead or sales objectives.',
            'Creating an Ad Account with the wrong currency or time zone (cannot be changed later without creating a new account).',
            'Having only one Portfolio admin—if that account gets locked, the business loses access to its assets.',
          ],
          bestPractices: [
            'Always configure at least two trusted Admins with Two-Factor Authentication (2FA) in every Business Portfolio.',
            'Ensure the client legally owns their Ad Account, Page, Instagram account, Domain, and Dataset/Pixel.',
            'Check the Meta Ad Library monthly for creative fatigue cues and emerging hooks in your vertical.',
            'Use consistent naming conventions for Pages, Ad Accounts, and Campaigns from day one.',
          ],
          interviewQuestions: [
            {
              question: 'What is the difference between Meta Business Suite, Meta Ads Manager, and Meta Business Portfolio?',
              sampleAnswer:
                'Meta Business Portfolio (formerly Business Manager) is the ownership and permissions layer holding Pages, IG accounts, Ad Accounts, and Datasets. Meta Business Suite is the day-to-day organic hub for scheduling content, unified DMs/comments, and basic insights. Meta Ads Manager is the specialized paid media platform for full-funnel objectives, audience targeting, bidding, A/B testing, and granular performance reporting.',
            },
            {
              question: 'Why shouldn’t you just use "Boost Post" instead of Ads Manager?',
              sampleAnswer:
                'Boosting optimizes primarily for easy engagement (likes/comments/profile visits) with stripped-down placement, audience, and tracking choices. Ads Manager gives access to conversion objectives (Leads, Sales), Dataset/CAPI event optimization, custom/lookalike audiences, A/B testing, and detailed diagnostic breakdowns like CPM, CTR (Link Click), CPL, and Frequency.',
            },
          ],
          faqs: [
            {
              question: 'Do I need to spend real money or add a credit card to learn Meta Ads in this module?',
              answer:
                'No. Every lesson, practical assignment, and final project in Module 7 can be completed using campaign planning templates, Google Sheets calculators, Canva creative mockups, and the free public Meta Ad Library.',
            },
            {
              question: 'Is "Meta Business Manager" the same thing as "Meta Business Portfolio"?',
              answer:
                'Yes. Meta rebranded Business Manager to Business Portfolio to reflect that it holds both Facebook and Instagram business assets together, though many marketers still use the two terms interchangeably.',
            },
          ],
          lessonSummary:
            'The Meta advertising ecosystem is built on three distinct layers: Business Portfolio for ownership and security, Business Suite for organic operations and inbox workflows, and Ads Manager for performance campaigns—supported by the free Meta Ad Library for transparent competitive research.',
          quickFormulas: [
            {
              name: 'Ad Auction Total Value',
              formula: 'Total Value = (Advertiser Bid × Estimated Action Rate) + Ad Quality',
              note: 'High relevance and creative engagement can beat higher bids.',
            },
          ],
          qaItems: buildSixCategoryQA('m7-c1', 'meta-ecosystem', {
            basic: {
              q: 'What is the main purpose of Meta Business Portfolio?',
              a: 'It centrally owns and controls access to business assets such as Pages, Instagram accounts, Ad Accounts, Datasets, and Domains.',
              ex: 'Instead of sharing personal passwords, teams assign role-based access inside the Portfolio.',
              rw: 'A D2C brand keeps its Pixel and Ad Account inside its own Portfolio and invites an agency as a Partner.',
              why: 'Portfolio ownership protects the company’s historical data and billing integrity even if staff or agencies change.',
            },
            intermediate: {
              q: 'When would a marketer use Meta Business Suite instead of Ads Manager?',
              a: 'For organic content scheduling, replying to Facebook/Instagram comments and DMs, and checking simple organic insights.',
              ex: 'Business Suite prioritizes community management workflows, while Ads Manager prioritizes auction optimization and tracking.',
              rw: 'A bakery schedules weekly Reel recipes and answers "What time do you close?" DMs in Business Suite while a media buyer manages paid promos in Ads Manager.',
              why: 'Using each tool for its designed strength keeps workflows faster and prevents accidental use of limited boosted-post settings.',
            },
            advanced: {
              q: 'Why can a lower-bid Meta ad still win the auction over a higher-bid competitor?',
              a: 'Because Meta ranks ads by Total Value = (Bid × Estimated Action Rate) + Ad Quality, not bid alone.',
              ex: 'If users are far more likely to click/convert on a native, engaging video ad and rarely hide it, its higher action rate and quality outweigh a slightly lower bid.',
              rw: 'A crisp testimonial Reel beats a cluttered static promo flyer despite bidding 20% less per lead.',
              why: 'Meta protects user experience on Facebook and Instagram by rewarding engaging, relevant ads with cheaper impressions.',
            },
            scenario: {
              q: 'A new freelance client offers to send you their personal Facebook login to run ads. What should you do?',
              a: 'Politely decline the password, help them set up a Business Portfolio with 2 admins + 2FA, and request Partner Access to the Ad Account, Page, IG account, and Dataset.',
              ex: 'Logging into a client’s personal profile from a different IP/location triggers security locks and violates platform best practices.',
              rw: 'Onboarding a clinic properly takes 15 minutes and avoids account restrictions during a peak festive sale.',
              why: 'Asset separation ensures accountability, clean billing ownership, and platform compliance.',
            },
            interview: {
              q: 'How can you research competitor Meta ads for free before launching a campaign?',
              a: 'Use the free Meta Ad Library filtered by country, platform, and active status, paying special attention to ads running longest (60–90+ days).',
              ex: 'Longevity signals that the advertiser is likely getting sustainable returns on that hook or offer.',
              rw: 'Identifying that competitors all lead with discounts reveals an opportunity to differentiate with social proof or guarantees.',
              why: 'The Ad Library provides real-time transparency into active creative strategies with zero ad spend.',
            },
            faq: {
              q: 'Can I change an Ad Account’s currency or time zone after launching campaigns?',
              a: 'No. Currency and time zone are permanently locked once an Ad Account is created; changing them requires creating a brand-new Ad Account.',
              ex: 'Time zone controls when daily budgets reset and how reporting days are sliced.',
              rw: 'Accidentally leaving an Indian client’s account on Pacific Time causes daily budgets to reset mid-afternoon IST.',
              why: 'Double-checking currency and time zone during setup avoids fragmented historical reporting later.',
            },
          }),
          quickQuizIds: ['q-m7-1'],
        }),
      ],
    },

    // =========================================================================
    // CHAPTER 2: Campaign Objectives, Structure & Placements
    // =========================================================================
    {
      id: 'm7-c2',
      moduleId: 'mod-7',
      number: 2,
      title: 'Campaign Objectives, Structure & Placements',
      description:
        'Master Meta’s 3-tier campaign hierarchy, the 6 ODAX campaign objectives, ad set configuration, Advantage+ vs. manual placements, budgets (ABO vs. CBO), scheduling, and bidding strategies.',
      estimatedHours: 2.5,
      topicsCovered: [
        'Campaign Objectives',
        'Campaign Structure',
        'Ad Sets',
        'Placements',
        'Budgets',
        'Scheduling',
        'Bidding',
      ],
      lessons: [
        buildLesson({
          id: 'm7-c2-l1',
          moduleId: 'mod-7',
          chapterId: 'm7-c2',
          title: 'Designing Meta Campaigns: Objectives, 3-Tier Structure, Placements, Budgets & Bidding',
          durationMinutes: 150,
          level: 'intermediate',
          introduction:
            'Every profitable Meta account is built on clean campaign architecture. When marketers choose the wrong objective—like picking Traffic when they actually want Leads—Meta faithfully delivers cheap link clickers who never submit a form. This lesson breaks down the entire Campaign → Ad Set → Ad stack so you can architect disciplined campaign plans on paper before investing a single rupee.',
          learningObjectives: [
            'Match any business goal to the right one of Meta’s 6 ODAX campaign objectives.',
            'Build the 3-tier Campaign → Ad Set → Ad hierarchy using professional naming conventions.',
            'Evaluate Advantage+ Placements vs. Manual Placements and choose the right optimization event at the Ad Set level.',
            'Plan Daily vs. Lifetime budgets, Advantage+ Campaign Budget (CBO) vs. Ad Set Budget (ABO), scheduling, and bid strategies.',
          ],
          meaningAndDefinition:
            'Meta campaign architecture is a 3-level decision framework: the Campaign level sets the business outcome (Objective) and optional consolidated budget (CBO); the Ad Set level defines who sees the ad (Audience), where it appears (Placements), when it runs (Schedule), how much it spends (ABO), and what action to optimize for; and the Ad level contains the creative, copy, headline, CTA, and destination.',
          detailedExplanation: [
            'Meta’s 6 simplified ODAX (Outcome-Driven Ad Experiences) objectives map directly to funnel outcomes: Awareness (reach/recall/video views), Traffic (landing page views/link clicks), Engagement (messages, video views, post interactions), Leads (Instant Forms, website leads, Messenger leads, calls), App Promotion (installs/in-app events), and Sales (website purchases, catalog sales).',
            'Rule #1 of objective selection: Tell Meta the exact outcome you want. Meta’s machine learning optimizes aggressively within the audience pool for people most likely to take that specific action—Traffic finds chronic clickers, Engagement finds serial likers, and Leads/Sales find buyers and form-submitters.',
            'The Ad Set level acts as the strategic engine. Here you select Conversion Location (Website, Instant Forms, Messenger, WhatsApp, Instagram Direct), Performance Goal (e.g., Maximize number of conversions), Audience, Placements (Advantage+ vs. Manual), Schedule (continuous or start/end dates), and Dayparting (ad scheduling—available only with Lifetime budgets).',
            'Placements determine where ads render across Facebook (Feed, Stories, Reels, In-Stream, Search, Marketplace), Instagram (Feed, Stories, Reels, Explore), Messenger (Stories/Inbox), and Audience Network (third-party apps/games). Advantage+ Placements usually yields lower CPMs and better efficiency because the algorithm shifts spend dynamically toward cheaper converting inventory.',
            'Budgeting has two key choices: (1) Daily vs. Lifetime budget—Daily keeps steady average daily spend (allowing slight daily fluctuation up to Meta’s variance cap while hitting the weekly average), whereas Lifetime spreads spend flexibly across a fixed campaign window and unlocks ad scheduling by hour/day. (2) ABO (Ad Set Budget Optimization) vs. CBO / Advantage+ Campaign Budget—ABO gives strict spend control per test audience, while CBO lets Meta dynamically distribute budget toward the highest-performing ad sets.',
            'Bidding strategies balance cost efficiency and delivery volume. "Highest Volume" (default lowest-cost) spends the full budget seeking maximum results. "Cost Per Result Goal" (formerly Cost Cap) aims to keep average cost near a target. "Bid Cap" places a strict ceiling on individual auction bids (advanced, can under-deliver if set too low). "ROAS Goal" optimizes for return on ad spend when purchase values vary.',
          ],
          importantTerminology: [
            {
              term: 'ODAX Objectives',
              definition:
                'Meta’s Outcome-Driven Ad Experiences framework consolidating all campaign goals into 6 objectives: Awareness, Traffic, Engagement, Leads, App Promotion, and Sales.',
              example: 'Choosing "Leads" instead of "Traffic" when the KPI is webinar sign-ups.',
            },
            {
              term: 'ABO (Ad Set Budget Optimization)',
              definition:
                'Setting a dedicated budget on each individual Ad Set so every test audience gets guaranteed delivery.',
              example: 'Allocating ₹500/day each to 3 separate interest ad sets during an initial audience test.',
            },
            {
              term: 'CBO (Advantage+ Campaign Budget)',
              definition:
                'Setting one shared budget at the Campaign level so Meta automatically allocates more spend to top-performing ad sets in real time.',
              example: 'Putting ₹3,000/day at campaign level across proven lookalike and broad ad sets during scaling.',
            },
            {
              term: 'Advantage+ Placements',
              definition:
                'Automatic placement mode allowing Meta’s auction to deliver ads across all eligible Facebook, Instagram, Messenger, and Audience Network surfaces to lower cost per result.',
              example: 'Letting Meta shift more budget into Instagram Reels when Reels CPL beats Feed CPL.',
            },
            {
              term: 'Learning Phase',
              definition:
                'The initial calibration period where Meta’s algorithm explores who converts best—typically stabilizing after ~50 optimization events per ad set within 7 days.',
              example: 'Avoiding daily budget edits or audience tweaks during the first 3–5 days so the ad set exits Learning.',
            },
            {
              term: 'Highest Volume vs. Cost Per Result Goal',
              definition:
                'Highest Volume maximizes conversions for the full budget; Cost Per Result Goal tries to average near a target CPA/CPL even if it slows spend.',
              example: 'Using Highest Volume for initial baseline testing and Cost Cap once historical CPA is well established.',
            },
          ],
          howItWorks: [
            '1. Define the Business Goal & Conversion Event: e.g., Booked Dental Consultation (Website Lead).',
            '2. Campaign Level Setup: Pick the matching ODAX objective (Leads), enable/disable Advantage+ Campaign Budget (CBO vs. ABO), and apply a clear naming convention: `[Objective]_[Funnel]_[Offer]_[Geo]_[Month]`.',
            '3. Ad Set Level Setup: Pick Conversion Location, Performance Goal (e.g., Conversions vs. Landing Page Views), Budget (Daily/Lifetime), Start/End Dates, Audience, and Placements.',
            '4. Ad Level Setup: Attach Facebook Page + Instagram account, creative format, primary text, headline, CTA button, and UTM-tagged URL.',
            '5. Budget Sanity Check: Ensure daily budget × 7 days can realistically generate enough weekly events (aiming near ~50/week for stable learning when budget permits; otherwise consolidate ad sets or test a higher-funnel event temporarily).',
          ],
          whyBusinessesUseIt: [
            'Prevents wasted spend caused by mismatched optimization goals (e.g., getting likes when sales are needed).',
            'Separates strategic controls cleanly so marketers can test one variable at a time (audience vs. creative vs. placement).',
            'Lets Meta’s auction liquidity hunt the cheapest impressions across Reels, Stories, and Feeds automatically.',
            'Creates predictable budget pacing and disciplined reporting via consistent naming conventions.',
          ],
          typesAndCategories: [
            {
              name: 'Awareness & Traffic (Top-of-Funnel)',
              description:
                'Maximize reach, brand recall, video views, or landing page visits when introducing a cold audience to a brand or blog/article.',
              example: 'New cafe grand opening reaching 50,000 locals within 3 km radius.',
            },
            {
              name: 'Engagement & Leads (Middle-of-Funnel)',
              description:
                'Drive DMs (WhatsApp/Instagram/Messenger), post engagement, or prospect sign-ups via Instant Forms or website forms.',
              example: 'Interior design studio capturing home renovation inquiries with an Instant Form.',
            },
            {
              name: 'Sales & App Promotion (Bottom-of-Funnel)',
              description:
                'Optimize for checkout purchases, high-value catalog sales, or app installs/in-app purchases using Pixel/CAPI/SDK data.',
              example: 'Skincare store optimizing for completed website Purchases with dynamic product ads.',
            },
          ],
          realWorldExamples: [
            {
              brandOrScenario: 'SkillSprint Career Academy (Simulated EdTech)',
              context:
                'Initially ran a "Traffic" campaign to a Free Data Analytics Webinar page hoping for cheap leads; got ₹6 link clicks but ₹950 cost per registration.',
              outcome:
                'Switched to a "Leads" campaign optimizing for the Pixel CompleteRegistration event with Advantage+ Placements. CPC rose to ₹18, but landing page conversion jumped 4×—dropping cost per registration to ₹240.',
              isSimulated: true,
            },
            {
              brandOrScenario: 'ABO Testing → CBO Scaling',
              context:
                'A D2C sneaker brand wanted to compare 3 audiences fairly before scaling festive budgets.',
              outcome:
                'Ran 7 days of ABO (₹1,000/day per ad set) so Meta couldn’t starve smaller audiences. Identified the top 2 audiences, paused the weakest, and migrated winners into a CBO scaling campaign at ₹4,000/day.',
              isSimulated: true,
            },
          ],
          professionalUseCases: [
            'Drafting full campaign architecture blueprints for client sign-off before opening Ads Manager.',
            'Calculating minimum viable budgets using target CPA/CPL × 50 weekly events formula.',
            'Diagnosing fragmented "Learning Limited" ad sets caused by splitting a small budget across too many ad sets.',
            'Setting Lifetime Budget dayparting for B2B call-only or restaurant dinner-hour promos.',
          ],
          toolsRequired: [
            { name: 'Meta Ads Manager (Draft/Plan View)', cost: 'Free', purpose: 'Understanding objective, ad set, placement, and bidding fields.' },
            { name: 'Google Sheets', cost: 'Free', purpose: 'Campaign hierarchy sheet, naming convention builder, and budget calculator.' },
            { name: 'Meta Business Help Center Specs', cost: 'Free', purpose: 'Verifying placement rules and objective eligibility.' },
          ],
          toolTutorials: [
            {
              toolName: 'Campaign Architecture & Budget Planner (Google Sheets)',
              costType: 'Free',
              requiresLiveAccount: false,
              steps: [
                'Create columns: Campaign Name | Objective | Budget Type (ABO/CBO) | Daily/Lifetime Budget | Ad Set Name | Audience | Placements | Optimization Event | Bid Strategy | Schedule | Ad Count.',
                'Apply a strict naming formula, e.g., `LEADS_TOF_FreeWebinar_IN_Jan2026` at campaign level and `Broad_22-38_AdvPlus` at ad set level.',
                'Add a Learning Phase check formula: `= (Weekly Budget / Target CPL)` — flag red if fewer than 35–50 estimated weekly conversions per ad set (signal to consolidate ad sets).',
                'Document why each placement group is kept on Advantage+ or manually excluded (e.g., excluding Audience Network for direct-response lead forms prone to accidental clicks).',
              ],
              outputPreview:
                '1 Campaign → 3 ABO Ad Sets (₹1,000/day each) → 3 Ads/Ad Set | Est. CPL: ₹200 | Est. Weekly Leads/Ad Set: 35 | Action: Consolidate to 2 Ad Sets at ₹1,500/day for stronger learning.',
            },
          ],
          practicalDemonstration: {
            title: '3-Tier Architecture for a Local Fitness Studio Grand Opening',
            scenario:
              'PeakForm Fitness has a simulated 30-day launch budget of ₹45,000 (₹1,500/day) to generate 180 free-trial studio bookings (Target CPL ≤ ₹250).',
            steps: [
              'Campaign Level: `LEADS_TOF_FreeTrialPass_Pune5km_Q1` | Objective: Leads | Budget Strategy: CBO (₹1,500/day) after initial validation, or 2 ABO Ad Sets at ₹750/day each.',
              'Ad Set 1 (Broad Local): Adults 21–45, 5 km radius around studio, Advantage+ Placements (review Audience Network separately), Optimization: Instant Form (Higher Intent), Schedule: 30 days.',
              'Ad Set 2 (Engaged/Fitness Interests): Adults 21–45, 5 km radius, Fitness/Yoga/Strength Training interests, same placement and conversion event for clean comparison.',
              'Ad Level (3 Ads per Ad Set): (1) Tour Reel (9:16), (2) Trainer Testimonial Image (4:5), (3) 3-Card Equipment/Class Carousel (1:1).',
              'Bid Strategy: Start on Highest Volume (no cap) to gather real baseline CPL data for the first 7 days before considering a Cost Per Result Goal.',
            ],
            sampleOutput:
              'Monthly Budget: ₹45,000 | Daily: ₹1,500 | Target CPL: ₹250 | Target Leads: 180 (45/week) | Structure: 1 Campaign × 2 Ad Sets × 3 Ads (6 total ad placements in play).',
            note: 'All figures are simulated planning estimates—no real ad spend required.',
          },
          handsOnAssignment: {
            title: 'Complete Meta Campaign Structure Blueprint',
            instructions: [
              'Choose one business goal: local service leads, D2C first-order sales, or webinar registrations.',
              'Draft a 3-tier Campaign → Ad Set → Ad blueprint in Google Sheets covering Objective, Conversion Location, ABO vs. CBO, Daily/Lifetime budget, Schedule, Placements, Optimization Event, and Bid Strategy.',
              'Include exact naming conventions for 1 Campaign, 2–3 Ad Sets, and 3–4 Ads per Ad Set.',
              'Explain in 2–3 sentences why you selected Advantage+ Placements (or excluded any specific placement) and why you chose your bidding strategy.',
            ],
            deliverable: 'Structured Google Sheet Campaign Blueprint + brief strategic rationale.',
            estimatedMinutes: 45,
          },
          expectedPracticalOutput:
            'A clean, client-ready Campaign → Ad Set → Ad plan with aligned ODAX objective, realistic budget consolidation, naming conventions, placement choice, schedule, and bid strategy.',
          commonMistakes: [
            'Choosing the Traffic objective when the business actually needs Leads or Sales.',
            'Splitting a modest ₹1,000/day budget across 8 ad sets, trapping every ad set in "Learning Limited".',
            'Setting an overly aggressive Cost Cap or Bid Cap before knowing the account’s historical baseline CPA.',
            'Forgetting that dayparting (scheduling ads only during specific hours) requires a Lifetime budget, not a Daily budget.',
          ],
          bestPractices: [
            'Keep account structures simplified—fewer, better-funded ad sets give Meta stronger learning signals.',
            'Use consistent naming conventions encoding Objective, Funnel Stage, Offer, Audience, Placement, and Date.',
            'Default to Advantage+ Placements unless you have clear data showing a placement generates spam/junk leads.',
            'Pair Landing Page View optimization (not Link Clicks) whenever you must use the Traffic objective.',
          ],
          interviewQuestions: [
            {
              question: 'When should you use ABO versus CBO (Advantage+ Campaign Budget)?',
              sampleAnswer:
                'Use ABO when you want guaranteed, equal spend control—for example, testing distinct audiences or creatives without letting Meta starve a smaller ad set prematurely. Use CBO when scaling proven ad sets so Meta’s algorithm can dynamically shift budget toward whichever audience or funnel slice delivers the lowest cost per result.',
            },
            {
              question: 'Why does a Traffic campaign often fail to generate sales or leads?',
              sampleAnswer:
                'Meta optimizes specifically for users exhibiting the chosen event behavior. Under Traffic, Meta serves ads to habitual clickers—even if they bounce immediately and never fill out forms or buy. Choosing Leads or Sales steers delivery toward users historically likely to convert.',
            },
          ],
          faqs: [
            {
              question: 'Should I always keep Audience Network turned on?',
              answer:
                'For Awareness or Video Views it can lower CPMs significantly. For direct-response Leads or Sales, review placement breakdowns closely—if Audience Network generates high clicks but poor conversion rates or accidental taps, manually exclude it.',
            },
            {
              question: 'What happens if I make big budget edits during the Learning Phase?',
              answer:
                'Significant edits (like doubling budget abruptly, changing audiences, or swapping optimization events) reset the Learning Phase and temporarily increase CPL/CPA volatility. Scale budgets gradually—roughly 15–25% every few days when stable.',
            },
          ],
          lessonSummary:
            'Strong Meta performance starts before creative design: pick the exact ODAX objective matching your business KPI, consolidate budgets to hit learning stability, align ABO/CBO and bidding to your test vs. scale phase, and let Advantage+ Placements work unless data justifies exclusions.',
          quickFormulas: [
            {
              name: 'Learning Phase Budget Rule of Thumb',
              formula: 'Recommended Weekly Ad Set Budget ≈ 50 × Target CPA (or CPL)',
              note: 'If budget is smaller, consolidate ad sets rather than fragmenting spend.',
            },
            {
              name: 'Estimated Leads',
              formula: 'Estimated Leads = Total Budget ÷ Target CPL',
              note: 'Always run conservative, base, and optimistic CPL scenarios.',
            },
          ],
          qaItems: buildSixCategoryQA('m7-c2', 'meta-structure', {
            basic: {
              q: 'What are the 3 levels of a Meta Ads campaign hierarchy?',
              a: 'Campaign (objective & optional CBO budget), Ad Set (audience, placements, budget/schedule, optimization event), and Ad (creative, copy, CTA, URL).',
              ex: 'Each level serves one clear decision layer so you can test systematically.',
              rw: 'One Leads campaign contains 2 audience ad sets, each running 3 different video/image ads.',
              why: 'Keeping objectives, targeting, and creatives on separate tiers makes troubleshooting straightforward.',
            },
            intermediate: {
              q: 'What is the difference between a Daily Budget and a Lifetime Budget?',
              a: 'A Daily Budget targets an average daily spend continuously until paused; a Lifetime Budget caps total spend across fixed start/end dates and unlocks hourly ad scheduling (dayparting).',
              ex: 'Lifetime budgets let Meta spend heavier on higher-converting days like weekends.',
              rw: 'A restaurant running a Fri–Sun brunch offer uses a Lifetime budget scheduled strictly between 8 AM and 2 PM.',
              why: 'Matching budget pacing type to campaign timing prevents off-hours waste and overspending.',
            },
            advanced: {
              q: 'When is a Cost Per Result Goal (Cost Cap) risky to use?',
              a: 'When launched on a fresh ad account with no baseline data or set unrealistically below true market CPA, which causes severe under-delivery.',
              ex: 'Cost Caps restrict auctions Meta believes will exceed your target average, choking spend if the cap is too tight.',
              rw: 'Setting a ₹80 CPL cap when market CPL averages ₹220 results in only ₹40 spent out of a ₹2,000 daily budget.',
              why: 'Start with Highest Volume to uncover real auction clearing prices before applying efficiency caps.',
            },
            scenario: {
              q: 'A client has ₹1,000/day and wants 6 separate ad sets for different age groups and cities. What would you advise?',
              a: 'Advise consolidating into 1–2 broader ad sets (₹500–₹1,000/day each) so Meta has enough budget and conversion signals to exit Learning Limited.',
              ex: '₹1,000 split 6 ways leaves ₹166/day per ad set—usually less than 1 lead per day.',
              rw: 'Combining cities into one geo ad set lets Meta automatically deliver more impressions where CPL is cheapest.',
              why: 'Consolidation improves statistical signal density and lowers cost per result.',
            },
            interview: {
              q: 'Why is "Landing Page Views" better than "Link Clicks" when running a Traffic campaign?',
              a: 'Link Clicks counts anyone who taps the ad—even accidental taps that close before the page loads—whereas Landing Page Views counts users who actually wait for the Meta Pixel to fire on the destination page.',
              ex: 'Slow mobile pages often show 1,000 Link Clicks but only 550 Landing Page Views.',
              rw: 'Switching to Landing Page Views eliminates low-intent bounce traffic from a blog promotion.',
              why: 'It forces Meta to prioritize visitors who actually arrive and read the destination page.',
            },
            faq: {
              q: 'Do Advantage+ Placements hurt Instagram performance by putting ads on Facebook?',
              a: 'Usually no—Advantage+ Placements allocates budget dynamically wherever the cheapest conversions happen, often lowering overall CPA even if impressions split across both platforms.',
              ex: 'You can inspect the "Breakdown → By Delivery → Placement" report anytime to verify where results actually come from.',
              rw: 'A campaign meant for Instagram discovers that Facebook Reels generates leads 30% cheaper.',
              why: 'Giving Meta extra inventory increases auction flexibility and reduces CPM spikes.',
            },
          }),
          quickQuizIds: ['q-m7-2'],
        }),
      ],
    },

    // =========================================================================
    // CHAPTER 3: Audience Targeting, Custom & Lookalike Audiences
    // =========================================================================
    {
      id: 'm7-c3',
      moduleId: 'mod-7',
      number: 3,
      title: 'Audience Targeting, Custom & Lookalike Audiences',
      description:
        'Design full-funnel audience architectures using Core/Advantage+ targeting, first-party Custom Audiences for retargeting, Lookalike Audiences for prospecting, and smart exclusion logic to eliminate overlap.',
      estimatedHours: 2.0,
      topicsCovered: [
        'Audience Targeting',
        'Custom Audiences',
        'Lookalike Audiences',
      ],
      lessons: [
        buildLesson({
          id: 'm7-c3-l1',
          moduleId: 'mod-7',
          chapterId: 'm7-c3',
          title: 'Meta Audience Architecture: Core, Advantage+, Custom & Lookalike Targeting',
          durationMinutes: 120,
          level: 'intermediate',
          introduction:
            'Showing the right ad to the wrong person burns budget fast—and showing a "Buy Now" discount to someone who already bought annoys customers. In modern Meta Ads, targeting blends algorithmic signals (Advantage+ Audience and Broad targeting) with precision first-party data (Custom and Lookalike Audiences). In this lesson you will build reusable Cold, Warm, and Hot audience plans with zero wasted overlap.',
          learningObjectives: [
            'Differentiate Core/Detailed Targeting, Broad/Advantage+ Audience, Custom Audiences, and Lookalike Audiences.',
            'Map audience segments cleanly to Cold (TOF), Warm (MOF), and Hot (BOF) funnel stages.',
            'Design retargeting windows (7, 30, 90, 180 days) and exclusion rules to stop wasting impressions on existing converters.',
            'Explain why modern creative acts as targeting when using Broad/Advantage+ Audience settings.',
          ],
          meaningAndDefinition:
            'Meta audience targeting defines the eligible pool of Facebook and Instagram users who can enter an ad set’s auction, segmented into Core/Advantage+ audiences (prospecting via location, age, gender, interests, behaviors, or open broad signals), Custom Audiences (retargeting people who already interacted with your business), and Lookalike Audiences (new people statistically similar to your best existing customers or leads).',
          detailedExplanation: [
            'Core / Detailed Targeting allows specifying Demographics (age, gender, location, language, life events), Interests (fitness, digital marketing, home decor), and Behaviors (engaged shoppers, frequent travelers). Note: For regulated Special Ad Categories (Credit, Employment, Housing, Social Issues/Elections), Meta strictly restricts age, gender, zip-code, and Lookalike targeting for fairness compliance.',
            'Advantage+ Audience (and Broad Targeting): Rather than locking Meta into tiny, fragile interest stacks, marketers increasingly provide minimal hard constraints (location, legal age floor, language) and treat detailed interests merely as optional "Audience Suggestions". Meta’s AI uses creative content + Pixel/CAPI conversion feedback to find buyers far more efficiently at scale ("Creative is the new targeting").',
            'Custom Audiences power warm/hot retargeting using first-party sources: (a) Website visitors via Meta Pixel/CAPI (e.g., Viewed Product in last 30 days, Added to Cart in last 14 days), (b) Customer Lists (hashed email/phone CSV uploaded with user consent), (c) Meta Sources (Instagram/Facebook Page engagers, Video Viewers 50%/75%, Lead Form openers who didn’t submit), and (d) App Activity.',
            'Lookalike Audiences (LALs) use a high-quality "Seed" Custom Audience (ideally 1,000+ clean records such as purchasers or qualified leads—never raw website bounces) to find net-new people sharing similar signals. A 1% Lookalike closely resembles the seed (smallest, highest similarity), while 2%–5% or 10% expands reach for scaling.',
            'Exclusions and Frequency Management protect ROI. Always exclude recent purchasers/leads from prospecting and active retargeting campaigns (unless running a deliberate upsell/repeat-order offer). Check "Audience Overlap" so two ad sets aren’t bidding against each other in the same auction and inflating CPMs.',
          ],
          importantTerminology: [
            {
              term: 'Cold / Warm / Hot Audiences',
              definition:
                'Funnel temperature stages: Cold = never heard of you; Warm = engaged with videos/posts/content; Hot = high-intent site visitors, cart abandoners, or form openers.',
              example: 'Educational Reel for Cold, testimonial carousel for Warm, time-limited offer/FAQ ad for Hot.',
            },
            {
              term: 'Advantage+ Audience',
              definition:
                'AI-driven targeting where location/minimum age act as hard controls while interests/demographics act as starting suggestions Meta can expand beyond when conversions are likely.',
              example: 'Giving "Skincare" as a suggestion while allowing Meta to reach buyers outside that interest tag.',
            },
            {
              term: 'Custom Audience',
              definition:
                'A retargeting group built from people who already interacted with your website, customer list, video, Facebook Page, Instagram account, or Instant Form.',
              example: 'Users who watched 50%+ of an explainer video in the past 60 days.',
            },
            {
              term: 'Lookalike Audience (LAL)',
              definition:
                'A prospecting audience Meta generates by modeling new users who match behavioral patterns of a high-value seed Custom Audience (1% = tightest match; up to 10% = broadest).',
              example: '1% Lookalike of top 25% highest-LTV customers in India.',
            },
            {
              term: 'Exclusion Audience',
              definition:
                'A group deliberately removed from seeing an ad set—most commonly past purchasers or submitted leads—to save spend and avoid ad fatigue.',
              example: 'Excluding "Completed Lead Form (Last 30 Days)" from a lead-gen prospecting ad set.',
            },
            {
              term: 'Special Ad Categories',
              definition:
                'Mandatory policy flags for Credit, Employment, Housing, and Social Issues/Politics ads that limit age, gender, postal code, and Lookalike targeting.',
              example: 'Marking a real estate apartment listing ad under the "Housing" category.',
            },
          ],
          howItWorks: [
            '1. Start with Geographic & Compliance Floors: Select exact countries, cities, or km radius (e.g., "People living in or recently in") and declare any Special Ad Category.',
            '2. Build Cold Prospecting Pools (TOF): Compare Broad/Advantage+ Audience vs. themed Interest Clusters vs. 1%–2% Lookalike from high-value seed data.',
            '3. Build Warm Engagement Pools (MOF): Create Custom Audiences of 50% Video Viewers (90 days) and IG/FB Page Engagers (90–180 days).',
            '4. Build Hot Intent Pools (BOF): Create Custom Audiences of Website Visitors (30 days), Pricing/Product Page Viewers (14 days), and Add-to-Cart / Form Openers (7–14 days).',
            '5. Apply Clean Exclusions: Exclude Hot buyers/leads from Cold/Warm, and exclude recent Purchasers (30–180 days depending on repeat-purchase cycle) from acquisition campaigns.',
          ],
          whyBusinessesUseIt: [
            'Stops wasting prospecting spend on irrelevant geographies, wrong age ranges, or existing customers.',
            'Dramatically improves conversion rates by matching message depth to audience familiarity.',
            'Turns low-cost video views and organic Instagram engagement into affordable retargeting pools.',
            'Scales proven customer profiles smoothly using Lookalike modeling and Advantage+ expansion.',
          ],
          typesAndCategories: [
            {
              name: 'Broad / Advantage+ Targeting (Cold)',
              description:
                'Wide targeting constrained mainly by location, age, and language, relying on ad creative hooks and Pixel/CAPI learning.',
              example: 'Women 22–45 in Tier-1 Indian cities seeing a sensitive-skin serum explainer Reel.',
            },
            {
              name: 'Interest & Behavior Stacks (Cold)',
              description:
                'Grouping related interests/behaviors into coherent themes rather than cramming unrelated keywords into one ad set.',
              example: 'Theme A: "Yoga + Pilates + Mindfulness" vs. Theme B: "Gym + Weight Training + Protein".',
            },
            {
              name: 'Custom Retargeting Windows (Warm & Hot)',
              description:
                'Shorter windows (7–14 days) capture urgent intent; longer windows (60–180 days) suit high-consideration items like courses or home renovation.',
              example: '7-day Add-to-Cart retargeting with free-shipping reminder; 90-day Video Viewer nurture.',
            },
          ],
          realWorldExamples: [
            {
              brandOrScenario: 'UrbanLoom Apparel (Simulated E-Commerce)',
              context:
                'All ads previously targeted "Fashion" + "Shopping" interests with zero exclusions, hitting existing buyers 6 times a week with first-order discount codes.',
              outcome:
                'Split audiences into: (1) Cold Broad + 1% Purchaser LAL (excluding 180-day buyers), (2) Warm IG Engagers 90d, and (3) Hot Cart Abandoners 14d (excluding Purchasers). Wasted spend dropped 28% and ROAS improved from 1.9× to 3.1×.',
              isSimulated: true,
            },
            {
              brandOrScenario: 'Local Dental Clinic Geo-Radius',
              context:
                'A clinic only serves patients within 6 km, so running broad citywide ads wasted budget on commuters 25 km away.',
              outcome:
                'Tightened geo-pin to 6 km radius around the clinic address + paired with a warm Custom Audience of patients who opened the Instant Form without submitting.',
              isSimulated: true,
            },
          ],
          professionalUseCases: [
            'Building full-funnel audience planning matrices before campaign launches.',
            'Refreshing hashed customer lists ethically (with explicit marketing consent) for repeat purchases and high-value Lookalike seeds.',
            'Auditing accounts for Audience Overlap and self-bidding across ad sets.',
            'Adjusting targeting cleanly to comply with Meta Special Ad Category rules (real estate, jobs, finance).',
          ],
          toolsRequired: [
            { name: 'Meta Ads Manager (Audiences Section)', cost: 'Free', purpose: 'Understanding Core, Custom, and Lookalike audience options.' },
            { name: 'Google Sheets', cost: 'Free', purpose: 'Designing TOF/MOF/BOF audience targeting matrix and exclusion rules.' },
            { name: 'CRM / Exported Consent List (Mock Data)', cost: 'Free', purpose: 'Practicing customer-list column formatting (email, phone, country).' },
          ],
          toolTutorials: [
            {
              toolName: 'Audience Targeting Matrix Builder (Google Sheets)',
              costType: 'Free',
              requiresLiveAccount: false,
              steps: [
                'Create 4 columns: Funnel Stage (TOF/MOF/BOF) | Audience Name & Type | Inclusion Criteria / Window | Exclusion Rules | Messaging Angle | Est. Audience Size Goal.',
                'Add at least 3 Cold rows (e.g., Broad/Advantage+, Interest Theme Cluster, 1% Lookalike of Purchasers/Leads).',
                'Add 2 Warm rows (e.g., IG/FB Engagers 90d, Video Viewers 50%+ 60d).',
                'Add 2 Hot rows (e.g., Website High-Intent Visitors 30d, Instant Form Openers / Cart Abandoners 14d).',
                'Double-check every row has explicit Exclusions so Hot users never receive Cold ads and Purchasers don’t get first-time offers.',
              ],
              outputPreview:
                'TOF: Broad 25-45 Pune 6km (Excl: Leads 60d) | MOF: IG Engagers 90d (Excl: Leads 60d) | BOF: Form Openers 14d (Excl: Submitted Leads 30d)',
            },
          ],
          practicalDemonstration: {
            title: '3-Stage Audience Plan for GlowRoot Skincare',
            scenario:
              'GlowRoot Skincare sells an organic Vitamin C serum priced at ₹899 and wants a repeatable acquisition + retargeting system.',
            steps: [
              'TOF 1 (Broad/Advantage+): India Tier-1/2 metro cities, Ages 22–44, No interest locks (creative calls out "Dull skin after commute?"). Exclude 90-day Purchasers.',
              'TOF 2 (Seed Lookalike): 1% Lookalike built from highest-value repeat purchasers (LTV seed). Exclude 90-day Purchasers and Broad? Only if running separate ABO tests to observe cleanly.',
              'MOF (Warm Nurture): 50% Video Viewers (60d) + IG/FB Engagers (90d). Message: dermatologist review + before/after timeline.',
              'BOF (Hot Conversion): Add-to-Cart + Initiate Checkout (14d) + Product Page Viewers (7d). Exclude Purchasers (30d). Message: FAQ objections + 30-day money-back guarantee.',
            ],
            sampleOutput:
              'Seed Quality Priority: Purchasers (Best) > Qualified Leads > Add-to-Cart > Video Viewers 75% > All Page Engagers (Weakest).',
          },
          handsOnAssignment: {
            title: 'Cold / Warm / Hot Audience Targeting Plan',
            instructions: [
              'Using the same business from Assignment 1, design a complete 3-stage audience plan in Google Sheets.',
              'Include 2–3 Cold audiences (Broad/Advantage+, themed Interests, and 1 Lookalike with its exact seed source & %), 2 Warm Custom Audiences, and 2 Hot Custom Audiences with specific day windows.',
              'List exact Exclusion rules for every single row.',
              'Match one tailored ad message angle to each funnel stage (e.g., hook, proof, objection-handling).',
            ],
            deliverable: 'Audience Targeting Matrix covering TOF, MOF, BOF, Custom & Lookalike seeds, day windows, and exclusions.',
            estimatedMinutes: 40,
          },
          expectedPracticalOutput:
            'A complete audience targeting plan with zero unaddressed overlap, clear seed-quality logic for Lookalikes, and tailored message angles per funnel stage.',
          commonMistakes: [
            'Building a Lookalike Audience from low-intent seeds like "All Website Visitors" or random giveaway entrants.',
            'Hyper-stacking 25 tiny interests with "Narrow Further" until the audience shrinks to 15,000 people, causing skyrocketing CPMs.',
            'Running Hot retargeting for 180 days on a fast impulse product where buyers decide in 3 days.',
            'Forgetting to exclude existing customers or ignoring Special Ad Category restrictions.',
          ],
          bestPractices: [
            'Let creative copy and visuals qualify your audience when testing Broad or Advantage+ Audience.',
            'Use longer retargeting windows for high-ticket products (courses, B2B, real estate) and shorter windows for impulse buys.',
            'Include customer-list uploads only when data was collected lawfully with clear marketing consent.',
            'Combine small retargeting audiences (e.g., IG Engagers + FB Engagers + Video Viewers) if a business has low monthly traffic so retargeting exits Learning.',
          ],
          interviewQuestions: [
            {
              question: 'What makes a great Lookalike Audience seed?',
              sampleAnswer:
                'Quality matters more than raw size. The best seeds contain people who already delivered the business outcome you want—like repeat purchasers, highest-LTV customers, or sales-qualified leads—ideally at least 1,000 clean records in the same country. Seeding from casual blog readers or giveaway participants teaches Meta to find more freebie-seekers.',
            },
            {
              question: 'What does "Creative is the new targeting" mean in Meta Ads today?',
              sampleAnswer:
                'With privacy limits reducing third-party tracking precision and Advantage+ AI improving, manually slicing tiny interest groups often hurts efficiency. Instead, calling out your exact audience visually and verbally in the first 3 seconds of the ad (e.g., "For busy dentists managing 3 chairs…") attracts the right clicks so Meta’s conversion feedback automatically learns who to serve next.',
            },
          ],
          faqs: [
            {
              question: 'What if a new business has no Pixel data or customer list yet for Lookalikes?',
              answer:
                'Start with Broad/Advantage+ or 1–2 clean Interest themes paired with strong video/carousel creatives. Within 2–4 weeks, build Warm Custom Audiences from 50% Video Viewers and Instagram/Facebook Engagers while collecting website/lead seed data for future Lookalikes.',
            },
            {
              question: 'Is 1% Lookalike always better than 3% or 5%?',
              answer:
                '1% is closest to your seed audience and works well with smaller budgets or tight niche products. As you scale spend and frequency rises, expanding to 2%–5% prevents audience exhaustion.',
            },
          ],
          lessonSummary:
            'Winning Meta targeting layers Broad/Advantage+ prospecting and high-quality Lookalikes at the top of the funnel, Custom engagement/intent pools in the middle and bottom, and strict exclusions across every tier to prevent wasted overlap.',
          qaItems: buildSixCategoryQA('m7-c3', 'meta-audiences', {
            basic: {
              q: 'What is the difference between a Custom Audience and a Lookalike Audience?',
              a: 'A Custom Audience consists of people who already interacted with your business (retargeting); a Lookalike Audience consists of net-new people similar to a chosen seed Custom Audience (prospecting).',
              ex: 'Custom Audiences nurture warm/hot prospects; Lookalikes expand cold reach.',
              rw: 'Uploading 2,000 past buyers creates a Custom Audience; asking Meta for a 1% Lookalike discovers new similar buyers.',
              why: 'They serve opposite funnel stages—re-engaging known contacts vs. acquiring new ones.',
            },
            intermediate: {
              q: 'Why should small retargeting audiences sometimes be combined into one Ad Set?',
              a: 'If a site gets only 300 monthly visitors, separating Cart Abandoners, Pricing Viewers, and IG Engagers creates tiny pools with extreme ad frequency and Learning Limited delivery.',
              ex: 'Combining Warm + Hot into one consolidated retargeting pool keeps CPMs stable and frequency healthy.',
              rw: 'A boutique interior studio bundles IG Engagers (90d) + Site Visitors (60d) + Video Viewers (50%+) into one ₹400/day retargeting ad set.',
              why: 'Healthy audience size gives Meta room to pace frequency and find converters efficiently.',
            },
            advanced: {
              q: 'How do Special Ad Categories change targeting on Meta Ads?',
              a: 'When advertising Credit, Employment, Housing, or Social Issues/Elections, advertisers cannot narrow by age, gender, postal code, detailed demographic exclusions, or standard Lookalikes (only Special Ad Audiences where permitted).',
              ex: 'These restrictions prevent unlawful discrimination in regulated industries.',
              rw: 'A residential apartment developer must run ads to all ages 18–65+ within at least a 15-mile/km-equivalent minimum radius.',
              why: 'Misclassifying a Housing/Job ad to bypass rules can trigger ad rejections or permanent ad-account restriction.',
            },
            scenario: {
              q: 'Your prospecting ad set has Frequency 4.8 over 7 days and rising CPL. What happened and how do you fix it?',
              a: 'The audience pool is too small and experiencing creative/audience fatigue. Expand targeting (broader geo, 3–5% LAL, or Advantage+ Audience) and introduce fresh creative hooks.',
              ex: 'High cold-audience frequency means the same people have seen your ad repeatedly without converting.',
              rw: 'Opening a 250k tight interest stack to 2.5M Broad dropped Frequency from 4.8 to 1.6 and lowered CPL by 34%.',
              why: 'Scaling audience size and refreshing creative prevents saturation spikes.',
            },
            interview: {
              q: 'How do you handle audience exclusions in a full-funnel Meta account?',
              a: 'Exclude recent converters/buyers from acquisition campaigns, exclude Hot intent audiences from Cold prospecting if running dedicated retargeting, and exclude current leads from lead-gen ads for 30–60 days.',
              ex: 'Exclusions protect both brand reputation and budget efficiency.',
              rw: 'Excluding 30-day webinar registrants stopped paying twice to acquire the same attendee.',
              why: 'Without exclusions, prospecting ads skew heavily toward warm users who might have converted anyway.',
            },
            faq: {
              q: 'Can I upload any list of scraped phone numbers or emails as a Custom Audience?',
              a: 'No. Meta requires that you have proper legal permission and consent to use customer contact information for advertising—uploading scraped or purchased lists violates policy and privacy laws.',
              ex: 'Use first-party opted-in CRM records, webinar sign-ups, or consenting purchasers only.',
              rw: 'A clinic uses only patients who ticked marketing opt-in during appointment booking.',
              why: 'Ethical first-party data prevents account bans, spam complaints, and legal liability.',
            },
          }),
          quickQuizIds: ['q-m7-3'],
        }),
      ],
    },

    // =========================================================================
    // CHAPTER 4: Facebook & Instagram Creative Formats
    // =========================================================================
    {
      id: 'm7-c4',
      moduleId: 'mod-7',
      number: 4,
      title: 'Facebook & Instagram Creative Formats',
      description:
        'Plan high-converting ad creatives tailored natively to Facebook and Instagram feeds, Stories, and Reels—mastering image ads, video ads, carousel ads, safe zones, aspect ratios, and copywriting formulas.',
      estimatedHours: 2.5,
      topicsCovered: [
        'Ad Creatives',
        'Facebook Ads',
        'Instagram Ads',
        'Image Ads',
        'Video Ads',
        'Carousel Ads',
      ],
      lessons: [
        buildLesson({
          id: 'm7-c4-l1',
          moduleId: 'mod-7',
          chapterId: 'm7-c4',
          title: 'Designing Scroll-Stopping Facebook & Instagram Ad Creatives (Image, Video & Carousel)',
          durationMinutes: 150,
          level: 'intermediate',
          introduction:
            'In modern Meta advertising, your creative is your biggest performance lever—often accounting for over half of campaign outcome variance. A brilliant bidding strategy cannot save a blurry, text-heavy ad that looks like a boring billboard. In this lesson you will master platform nuances between Facebook and Instagram, aspect ratios, Reels/Story safe zones, hook frameworks, and copy structures for Image, Video, and Carousel ads.',
          learningObjectives: [
            'Tailor creative tone, caption length, and visual pacing for Facebook placements vs. Instagram Feed, Stories, and Reels.',
            'Select the optimal format—Image, Video, or Carousel—based on product complexity and funnel stage.',
            'Apply exact aspect ratios (1:1, 4:5, 9:16) and Story/Reel safe zones so captions and CTAs never cover key text.',
            'Write structured ad copy (Hook → Value/Proof → Offer → CTA) paired with clear headlines and native visual mockups in Canva.',
          ],
          meaningAndDefinition:
            'Ad creative is the complete visual, audio, and written experience a user encounters on Facebook or Instagram—including the media format (image, video, carousel), aspect ratio, primary text, headline, link description, and Call-to-Action button—designed to earn attention, communicate relevance within 3 seconds, and prompt a specific next step.',
          detailedExplanation: [
            'Facebook Ads vs. Instagram Ads: Both run from Ads Manager, yet user behavior differs. Facebook Feed users often tolerate slightly longer storytelling captions, explicit benefit bullets, social proof quotes, and broader 30–60+ demographics. Instagram users scroll faster in a visual-first culture—aesthetics, creator-led UGC videos, bold minimal headlines, and fast-cut 9:16 Reels/Stories perform natively.',
            'Aspect Ratios & Safe Zones: Use 4:5 (1080×1350 px) for Facebook/Instagram Feeds because it claims more vertical screen real estate than 1:1 square—improving thumb-stop rate. Use 1:1 (1080×1080 px) for Carousels. Use 9:16 (1080×1920 px) for Stories & Reels, leaving clear "safe zones" (keep key text/logos out of the top ~14% and bottom ~20–35% where profile icons, captions, and CTA buttons sit).',
            'Image Ads: Fastest to produce and test. Best for crisp offers, side-by-side comparisons ("Us vs. Them"), testimonial screenshots, checklists, and clear product benefits. Rule of thumb: 1 main visual idea + 1 legible headline (3–7 words) + clear focal point.',
            'Video Ads: Dominate attention on Reels, Stories, and Feeds. Follow the Hook-Body-CTA structure: 0–3s visual/verbal pattern interrupt (Hook), 3–15s problem/demo/proof (Body), final 3–5s offer + clear CTA (Close). Always burn in crisp subtitles/captions—many mobile users scroll silently in public.',
            'Carousel Ads: Up to 10 swipeable cards, each with its own headline and URL. Ideal for showing multi-step transformations, product collections, step-by-step tutorials, feature breakdowns, or storytelling arcs where Card 1 hooks the user to swipe.',
            'Ad Copy Anatomy: (1) Primary Text (above media on FB, below on IG)—hook in the first 125 characters before "...See more"; (2) Headline (bold short line next to CTA, 25–40 chars); (3) Description (optional supporting line); (4) CTA Button (Learn More, Book Now, Shop Now, Sign Up, Send WhatsApp Message).',
          ],
          importantTerminology: [
            {
              term: 'Thumb-Stop Rate (Hook Rate)',
              definition:
                'Percentage of impressions that watch at least the first 3 seconds of a video ad (3-Second Video Plays ÷ Impressions). Benchmarks of 25%–35%+ indicate strong hooks.',
              example: 'Testing 3 different opening 3-second clips on the same video body to double Hook Rate.',
            },
            {
              term: 'Hold Rate',
              definition:
                'Percentage of viewers who keep watching deeper into a video (e.g., ThruPlays ÷ 3-Second Video Plays), measuring middle-of-video storytelling quality.',
              example: 'Strong Hook Rate (35%) but weak Hold Rate (10%) tells you the opening grabbed attention but the body dragged.',
            },
            {
              term: 'Safe Zone (9:16)',
              definition:
                'The central area of a vertical Story/Reel canvas free from Meta UI overlays (account handle at top, caption/audio bar/CTA button at bottom, like/comment icons on the right).',
              example: 'Placing subtitles in the lower-middle center instead of the bottom edge of a 1080×1920 Reel.',
            },
            {
              term: 'UGC (User-Generated Content) Ad',
              definition:
                'Native smartphone-style video or photo featuring a real customer or creator demonstrating the product casually—blending organically into Reels and Feeds.',
              example: 'A 25-second unboxing + honest first-impression selfie video outperforming a glossy studio commercial.',
            },
            {
              term: 'Primary Text vs. Headline',
              definition:
                'Primary Text is the main caption (first ~125 chars visible before truncation); Headline is the punchy bold prompt beside the CTA button.',
              example: 'Primary Text tells the mini-story; Headline states "Claim Your Free 3-Day Pass".',
            },
            {
              term: 'Creative Fatigue',
              definition:
                'Performance drop (rising CPA/CPC, falling CTR) occurring when the same audience sees the same ad creative too many times.',
              example: 'Refreshing creative concepts every 2–4 weeks when frequency climbs and CTR dips below baseline.',
            },
          ],
          howItWorks: [
            '1. Audit Creative Angles First: Choose 3–5 distinct angles (Problem/Agitation, Social Proof/Testimonial, Founder Story, Us vs. Them Comparison, Direct Offer/Urgency).',
            '2. Map Format to Placement: Build Feed versions in 4:5 (or 1:1 for Carousel) and Story/Reel versions in 9:16 with UI safe zones respected.',
            '3. Write Modular Copy Pairs: Test 2 short punchy hooks + 1 longer story-driven Primary Text alongside clear Headlines and matching CTA buttons.',
            '4. Add Captions & Contrast: Ensure mobile legibility—high-contrast text, large sans-serif fonts, subtitles on every video, zero cluttered paragraphs inside images.',
            '5. Package Creative Variants: Use Meta’s placement asset customization so Feeds get 4:5 while Reels/Stories receive native 9:16.',
          ],
          whyBusinessesUseIt: [
            'Stops passive scrolling visually without relying solely on discounts.',
            'Allows testing messaging hypotheses rapidly—often unlocking bigger CPA drops than bidding tweaks.',
            'Adapts seamlessly to native consumer behaviors across Facebook Feeds and Instagram Reels.',
            'Carousels and videos educate buyers on complex products before they even click through to the site.',
          ],
          typesAndCategories: [
            {
              name: 'Image Ads (4:5 / 1:1)',
              description:
                'Static high-impact visuals ideal for direct offers, feature callouts, press quotes, customer reviews, and "Us vs. Them" comparison grids.',
              example: 'Split-screen static graphic: "Regular Sunscreen (white cast) vs. DewShield (invisible matte finish)".',
            },
            {
              name: 'Video Ads (Reels / Stories / Feed)',
              description:
                'Motion storytelling (15–45 seconds) for product demos, UGC testimonials, tutorials, and high-energy hooks with captions.',
              example: '20-second Reel: "3 reasons your iced coffee tastes watery—fixed in 10 seconds."',
            },
            {
              name: 'Carousel Ads (1:1 Swipe Deck)',
              description:
                'Up to 10 swipeable cards combining images or short videos to walk users through a story, catalog, or multi-step framework.',
              example: '5-card dental aligner carousel: Card 1 Hook → Card 2 3D Scan → Card 3 Invisible Trays → Card 4 Timeline → Card 5 Book Free Consult.',
            },
          ],
          realWorldExamples: [
            {
              brandOrScenario: 'BeanCraft Coffee Roasters (Simulated D2C)',
              context:
                'Their glossy studio product shot on pure white background got only 0.65% CTR on Instagram Feeds.',
              outcome:
                'Launched 3 native creatives: a 9:16 UGC pour-over Reel, a 4:5 "Café ₹280 vs. Home Brew ₹28" comparison graphic, and a 4-card tasting carousel. CTR rose to 1.9% and Cost Per Purchase dropped 38%.',
              isSimulated: true,
            },
            {
              brandOrScenario: 'Text-Safe Zone Mistake on Stories',
              context:
                'A coaching webinar ad placed the webinar date at the very bottom of a 9:16 image—completely hidden behind Instagram’s "Sign Up" CTA overlay.',
              outcome:
                'Moving key text into the central 60% safe zone raised landing page registration rate by 22%.',
              isSimulated: true,
            },
          ],
          professionalUseCases: [
            'Writing creative briefs for graphic designers, video editors, and UGC creators.',
            'Designing 5-ad creative testing packs (varying hooks, formats, and visual styles) for new campaigns.',
            'Storyboarding 15–30 second Reels/TikTok-style performance videos with shot lists and caption cues.',
            'Auditing competitor hooks in Meta Ad Library to build an inspiration swipe file.',
          ],
          toolsRequired: [
            { name: 'Canva', cost: 'Freemium', purpose: 'Designing 1:1, 4:5, and 9:16 static, carousel, and storyboard mockups.' },
            { name: 'Meta Ad Library', cost: 'Free', purpose: 'Studying active formats, hooks, and CTA choices.' },
            { name: 'CapCut (Optional)', cost: 'Freemium', purpose: 'Basic video trimming and auto-captions if creating mock Reels.' },
            { name: 'Google Docs / Sheets', cost: 'Free', purpose: 'Ad copy sheets (PAS, AIDA, Hook-Body-CTA) and creative briefs.' },
          ],
          toolTutorials: [
            {
              toolName: 'Canva Safe-Zone & Multi-Ratio Ad Design',
              costType: 'Freemium',
              requiresLiveAccount: false,
              steps: [
                'Create custom canvases: `1080×1350` (4:5 Feed), `1080×1080` (1:1 Carousel), and `1080×1920` (9:16 Story/Reel).',
                'On the 9:16 canvas, drag temporary guide rectangles covering the top 250 px and bottom 400 px (plus right 140 px) so you keep text/logos cleanly inside the safe zone; delete the guides before export.',
                'Use max 2 readable fonts, high figure-ground contrast, and 1 focal message per card.',
                'Export PNG mockups and organize them in folders labeled `AD01_4x5_Comparison.png`, `AD02_9x16_HookReel.png`, etc.',
              ],
              outputPreview: 'Clean multi-ratio ad pack free of UI overlap and cluttered body text.',
            },
          ],
          practicalDemonstration: {
            title: 'Copy + Visual Brief for a 3-Format Creative Pack (PeakForm Fitness)',
            scenario:
              'Design one cohesive offer ("Free 3-Day Studio Pass") adapted across Image, Video, and Carousel formats.',
            steps: [
              'Ad 1 (4:5 Image — Comparison): Visual splits "Crowded Gym Waiting Lines" vs. "PeakForm Guided 45-Min Sessions". Headline: "Claim Your Free 3-Day Pass". Primary Text uses PAS (Problem–Agitate–Solution).',
              'Ad 2 (9:16 Video — UGC Hook): 0–3s trainer walks in saying "If you hate crowded 7 PM gyms, watch this." 3–18s quick clips of classes + clean showers. 18–23s on-screen pass offer + CTA arrow pointing inside safe zone.',
              'Ad 3 (1:1 Carousel — 5 Cards): Card 1 "5 Reasons Busy Professionals Stick to PeakForm" → Cards 2–4 benefits/social proof → Card 5 "Book Your Free Trial (Only 20 Spots This Week)".',
            ],
            sampleOutput:
              'Primary Text (First 125 chars): "Tired of paying for a gym you dread walking into? Try 3 guided PeakForm sessions FREE—no card, no awkward sales pitch." | CTA: Sign Up',
          },
          handsOnAssignment: {
            title: 'Creative Format & Copy Matrix',
            instructions: [
              'Pick one offer and draft creative briefs + Canva visual layouts for 3 formats: 1 Static Image (4:5), 1 Video Storyboard (9:16 with 3-second hook + captions), and 1 Carousel (4–5 square 1:1 cards).',
              'Write Primary Text (first 125 chars hook highlighted), Headline (≤ 40 chars), Description, and CTA Button for each format.',
              'Use Meta’s 9:16 safe zone rules and label where Facebook vs. Instagram copy tones differ.',
            ],
            deliverable: '3-format creative mockup pack + structured ad copy sheet.',
            estimatedMinutes: 50,
          },
          expectedPracticalOutput:
            'Scroll-stopping multi-ratio ad mockups paired with structured PAS/AIDA/Hook-Body-CTA copy tailored natively to Facebook and Instagram.',
          commonMistakes: [
            'Reusing landscape 16:9 YouTube banners inside vertical 9:16 Reels, leaving ugly black bars and tiny text.',
            'Putting critical offer details or subtitles underneath Instagram’s caption/CTA overlay.',
            'Writing walls of text inside a single static graphic instead of moving details into the caption or carousel cards.',
            'Testing 5 tiny color tweaks instead of 5 genuinely different messaging angles (e.g., pain point vs. proof vs. comparison).',
          ],
          bestPractices: [
            'Call out the target audience or biggest pain point within the first 3 seconds (video) or 125 characters (text).',
            'Always design mobile-first and preview text legibility at 25% zoom to simulate a phone screen.',
            'Burn readable subtitles into every video ad for sound-off viewers.',
            'Vary creative formats—combine UGC video, crisp comparison graphics, and educational carousels inside one campaign.',
          ],
          interviewQuestions: [
            {
              question: 'If a video ad has a 38% Thumb-Stop Rate but very low CTR and conversions, what does that tell you?',
              sampleAnswer:
                'A 38% Thumb-Stop Rate means the first 3 seconds grabbed attention well, so the hook works. Low CTR/conversions signals a disconnect later—either the body loses relevance (check Hold Rate), the hook was clickbait unrelated to the offer, or the CTA/landing page offer isn’t compelling.',
            },
            {
              question: 'Why do 4:5 creatives usually outperform 16:9 horizontal ads in Feeds?',
              sampleAnswer:
                'On mobile devices, 4:5 occupies significantly more vertical screen space than 16:9—pushing competing posts out of view and increasing scroll-stop time and visual legibility.',
            },
          ],
          faqs: [
            {
              question: 'Is there still a strict "20% text rule" on Meta ad images?',
              answer:
                'Meta removed the hard automatic rejection for exceeding 20% text years ago, but clean, low-text visuals with one crisp focal message still generally earn better delivery, lower CPMs, and higher click-through rates than cluttered flyer-style graphics.',
            },
            {
              question: 'Should Facebook and Instagram always use different ads?',
              answer:
                'You can share core offers inside one campaign using Placement Asset Customization so Feed gets 4:5, Reels/Stories get 9:16, and captions fit naturally—no need to double-build disconnected campaigns unless budgets and creative teams demand it.',
            },
          ],
          lessonSummary:
            'High-performing Meta creatives blend native platform formats (4:5 Feed, 1:1 Carousel, 9:16 Reels/Stories inside safe zones) with sharp 3-second hooks, captions for sound-off viewing, and diverse psychological angles across Image, Video, and Carousel formats.',
          quickFormulas: [
            {
              name: 'Thumb-Stop Rate (Hook Rate)',
              formula: 'Thumb-Stop Rate = (3-Second Video Plays ÷ Impressions) × 100',
              note: 'Strong mobile Reel/Feed hooks often achieve 25%–35%+.',
            },
            {
              name: 'Hold Rate',
              formula: 'Hold Rate = (ThruPlays ÷ 3-Second Video Plays) × 100',
              note: 'Measures how well the body keeps viewers watching past the hook.',
            },
          ],
          qaItems: buildSixCategoryQA('m7-c4', 'meta-creatives', {
            basic: {
              q: 'Which aspect ratios work best for Feed vs. Stories/Reels ads?',
              a: 'Use 4:5 (1080×1350) for Feeds (1:1 for Carousels) and 9:16 (1080×1920) for Stories and Reels.',
              ex: 'Vertical formats occupy maximum mobile screen real estate.',
              rw: 'Switching a landscape banner to 4:5 Feed and 9:16 Reel lifted thumb-stop rate noticeably.',
              why: 'Native ratios look organic to each surface and improve mobile legibility.',
            },
            intermediate: {
              q: 'Why must you design around 9:16 "safe zones" on Instagram Reels and Stories?',
              a: 'Meta overlays account names, audio tags, captions, action icons, and the CTA button on top of the video edges—covering any text placed too close to the top, bottom, or right edge.',
              ex: 'Keep vital text, logos, and prices in the central unobstructed canvas.',
              rw: 'A promo code at the bottom edge got blocked by the "Shop Now" bar until lifted 350 px higher.',
              why: 'Unreadable offers destroy click intent and waste paid impressions.',
            },
            advanced: {
              q: 'When should you refresh a winning ad creative—and how should you iterate it?',
              a: 'Refresh when Frequency climbs and KPIs (CTR, Hook Rate, CPA) degrade over consecutive days. Iterate modularly: keep a winning video body and test 3 new opening hooks, or adapt the winning angle into a carousel/static comparison.',
              ex: 'Concept iteration preserves proven messaging while restoring novelty.',
              rw: 'Testing 3 new first-3-second visual hooks revived a tiring UGC video ad without reshooting the whole testimonial.',
              why: 'Data-led iteration scales winning concepts cheaper than guessing from scratch.',
            },
            scenario: {
              q: 'Your client insists on putting 12 bullet points, 2 phone numbers, and their street address on a single static Instagram graphic. What do you suggest?',
              a: 'Keep one crisp benefit hook on the visual, move the detailed bullet points into the Primary Text or Carousel cards 2–4, and route contact/address actions cleanly to the CTA button/landing page.',
              ex: 'Mobile users scroll past dense flyers in under a second.',
              rw: 'Simplifying a crowded dental poster into a clean "Free Smile Assessment" 4:5 image + bulleted caption doubled CTR.',
              why: 'Visuals earn attention; captions and landing pages close the details.',
            },
            interview: {
              q: 'What makes a high-converting 30-second video ad structure on Meta?',
              a: 'Follow Hook (0–3s pattern interrupt calling out the problem/audience) → Body (3–22s demo, mechanism, social proof, or quick objection fix with burnt-in captions) → CTA (22–30s clear offer + action instruction).',
              ex: 'Sound-off comprehension is mandatory because many mobile viewers browse muted.',
              rw: 'Adding big bold kinetic captions and opening with a relatable mistake cut CPA by 29%.',
              why: 'Each time block fights the scroll reflex and moves viewers cleanly toward the click.',
            },
            faq: {
              q: 'Should every ad test only test button colors or tiny headline words?',
              a: 'No—micro tweaks rarely move the needle on small budgets. Prioritize bold creative concept tests: UGC video vs. comparison graphic vs. testimonial carousel vs. founder story.',
              ex: 'Bigger conceptual swings produce clearer statistical winners faster.',
              rw: 'Swapping "Learn More" to "Book Now" shifted CPL 4%; testing a new UGC problem hook cut CPL 41%.',
              why: 'Messaging angle and visual hook drive far greater variance than minor cosmetic edits.',
            },
          }),
          quickQuizIds: ['q-m7-4'],
        }),
      ],
    },

    // =========================================================================
    // CHAPTER 5: Lead Generation, Meta Pixel & Conversions API
    // =========================================================================
    {
      id: 'm7-c5',
      moduleId: 'mod-7',
      number: 5,
      title: 'Lead Generation, Meta Pixel & Conversions API',
      description:
        'Architect friction-smart lead generation campaigns (Instant Forms, website forms, click-to-message) and understand browser/server tracking with Meta Pixel, Conversions API (CAPI), deduplication, and privacy/consent compliance.',
      estimatedHours: 1.5,
      topicsCovered: [
        'Lead Generation Campaigns',
        'Meta Pixel',
        'Conversions API',
        'Privacy & Consent Notes',
      ],
      lessons: [
        buildLesson({
          id: 'm7-c5-l1',
          moduleId: 'mod-7',
          chapterId: 'm7-c5',
          title: 'Lead Generation Funnels, Meta Pixel, Conversions API & Privacy Compliance',
          durationMinutes: 90,
          level: 'intermediate',
          introduction:
            'Generating leads—and tracking which ad actually drove them—is the backbone of service businesses, B2B teams, real estate, clinics, and high-ticket education. In a privacy-first web impacted by ad blockers and cookie restrictions, relying on browser pixels alone leaves blind spots. Here you will plan high-quality Lead Gen campaigns and map a dual-signal Meta Pixel + Conversions API tracking blueprint responsibly.',
          learningObjectives: [
            'Compare Instant Forms (More Volume vs. Higher Intent vs. Rich Creative), Website Conversion Leads, and Click-to-WhatsApp/Messenger leads.',
            'Explain how Meta Pixel (browser-side) and Conversions API (server-side) work together with event deduplication (`event_id`).',
            'List essential standard funnel events (`ViewContent`, `Lead`, `CompleteRegistration`, `AddToCart`, `InitiateCheckout`, `Purchase`).',
            'Apply privacy & consent fundamentals (cookie banners, opt-in disclosures, hashed data, GDPR / India DPDP Act awareness).',
          ],
          meaningAndDefinition:
            'Lead Generation Campaigns capture prospect contact details (or start direct conversations) for sales follow-up, while Meta Pixel (client-side JavaScript) and Conversions API / CAPI (server-to-server connection) measure user actions reliably across websites and CRMs so Meta can attribute results and optimize delivery while respecting user privacy choices.',
          detailedExplanation: [
            'Lead Generation Conversion Locations: (1) Instant Forms (Native Meta Lead Ads) open directly inside Facebook/Instagram and pre-fill name/email/phone—yielding low CPL and fast mobile UX, though lead quality requires qualifying questions and fast follow-up. (2) Website Leads send traffic to your own landing page for higher education/context and CRM control. (3) Click-to-Message (WhatsApp / Instagram DM / Messenger) sparks real-time conversations ideal for local services and high-trust consultations.',
            'Improving Instant Form Lead Quality: Use "Higher Intent" form type (adds a review/swipe-to-submit step), ask 1–2 qualifying multiple-choice or short-answer questions (e.g., "Budget range?", "Preferred city?", "Timeline to start?"), disable auto-fill where needed, and integrate instant CRM/WhatsApp notifications so sales calls leads within 5–15 minutes ("speed to lead").',
            'Meta Pixel (Browser-Side): A lightweight JavaScript snippet installed on a website (often via Google Tag Manager) that fires Standard Events—`PageView`, `ViewContent`, `Lead`, `CompleteRegistration`, `AddToCart`, `InitiateCheckout`, `Purchase`—back to Meta Events Manager when a browser loads a page or completes a trigger. Limitations: ad blockers, ITP/browser privacy restrictions, and iOS ATT opt-outs can block browser events.',
            'Conversions API (CAPI, Server-Side): Sends matching event data directly from your website server, Shopify/WordPress partner integration, or CRM (e.g., "Lead marked Qualified") to Meta’s servers. Benefits: far more resilient against ad blockers/cookie loss, enables sending offline CRM stages ("Conversion Leads" optimization), and improves Event Match Quality (EMQ).',
            'Deduplication (Crucial!): When you run both Pixel AND CAPI for the same action (recommended dual setup), both send the same `event_name` AND a shared unique `event_id` (plus timestamp window). Meta recognizes they represent one real user action and deduplicates them so a single lead or purchase is never double-counted.',
            'Privacy & Consent Notes: Always honor regional privacy laws (such as GDPR in the EU, CCPA/CPRA in California, and India’s DPDP Act). Show clear cookie/tracking consent banners before firing non-essential Pixel/CAPI tags where required, explain clearly how Instant Form data will be used with a valid Privacy Policy link, hash personal identifiers (SHA-256) before server transmission, and never collect sensitive personal health/financial attributes without strict compliance review.',
          ],
          importantTerminology: [
            {
              term: 'Instant Form (On-Facebook Lead Ad)',
              definition:
                'A fast native mobile form inside Facebook/Instagram that pre-fills profile contact info so users submit leads without leaving the app.',
              example: 'Choosing "Higher Intent" + 2 qualifying questions to filter accidental taps.',
            },
            {
              term: 'Meta Pixel (Dataset)',
              definition:
                'Browser-side JavaScript tracking snippet sending website behavior events (PageView, Lead, Purchase) to Meta Events Manager for measurement, optimization, and retargeting.',
              example: 'Firing the `Lead` standard event strictly on the `/thank-you` confirmation page after form submission.',
            },
            {
              term: 'Conversions API (CAPI)',
              definition:
                'Server-side direct integration transferring web, app, or offline CRM conversion events from your server to Meta without relying solely on browser cookies.',
              example: 'Sending a "Qualified Lead" event from HubSpot/Zoho back to Meta when a prospect answers the sales call.',
            },
            {
              term: 'Event Deduplication (`event_id`)',
              definition:
                'Matching a unique `event_id` + `event_name` across simultaneous Pixel and CAPI calls so Meta counts one conversion instead of two.',
              example: 'Order #9042 passes `event_id: "order_9042"` from both browser Pixel and server CAPI.',
            },
            {
              term: 'Event Match Quality (EMQ)',
              definition:
                'A 1–10 score in Meta Events Manager indicating how accurately hashed customer parameters (email, phone, IP, browser `_fbp`/`_fbc` cookies) match real Meta accounts.',
              example: 'Higher EMQ improves attribution accuracy and retargeting pool sizes.',
            },
            {
              term: 'Speed to Lead',
              definition:
                'How quickly a sales team contacts a newly submitted lead. Contacting within 5–15 minutes dramatically increases qualification and booking rates compared to calling 24 hours later.',
              example: 'Connecting Instant Forms via webhook/Zapier directly to an instant WhatsApp greeting + CRM sheet.',
            },
          ],
          howItWorks: [
            '1. Pick the Right Lead Capture Surface: Instant Form for fast low-friction mobile leads; Website Landing Page for richer persuasion; WhatsApp/DM for conversational local bookings.',
            '2. Design Friction Deliberately: Add 1–2 qualifying questions + Higher Intent review screen on Instant Forms to protect sales team time.',
            '3. Install Tracking Plan (Pixel + CAPI): Map every funnel step to a Standard Event (`PageView` → `ViewContent` → `Lead`), passing `event_id` on both browser and server signals for deduplication.',
            '4. Gate with Consent & Privacy Policy: Configure cookie consent banner / Consent Mode logic so tracking respects user opt-in choices, and link a working Privacy Policy on every Instant Form.',
            '5. Connect CRM Follow-Up: Trigger automated email/WhatsApp confirmation immediately and log "Contacted / Qualified / Closed" stages so lead quality—not just raw CPL—is tracked.',
          ],
          whyBusinessesUseIt: [
            'Turns social scrollers into owned CRM contacts without relying on high-cost search clicks.',
            'Protects attribution accuracy despite browser cookie limits and ad blockers using dual Pixel + CAPI.',
            'Allows Meta to optimize not just for cheap form fills, but for sales-qualified leads via CRM feedback.',
            'Maintains user trust and regulatory compliance through transparent opt-in consent and data hashing.',
          ],
          typesAndCategories: [
            {
              name: 'Instant Form (More Volume vs. Higher Intent)',
              description:
                'Fast native form inside Meta apps; Higher Intent adds a confirmation slide and custom screening questions to reduce accidental submissions.',
              example: 'Real estate lead form asking "Budget Range" and "2 BHK vs. 3 BHK".',
            },
            {
              name: 'Website Landing Page Lead',
              description:
                'Sends clicks to a dedicated landing page tracked via Meta Pixel + CAPI `Lead` event fired on the confirmation page/AJAX success state.',
              example: 'SaaS demo booking page showing case studies and pricing before the form.',
            },
            {
              name: 'Click-to-WhatsApp / Messenger Lead',
              description:
                'Opens a direct chat with a pre-filled starter prompt for rapid human or automated qualification.',
              example: 'Salon campaign asking users to message "HAIR" to claim a weekday slot.',
            },
          ],
          realWorldExamples: [
            {
              brandOrScenario: 'BrightSmile Dental (Simulated Lead Quality Fix)',
              context:
                'Running "More Volume" Instant Forms generated ₹90 leads, but 65% did not pick up or forgot submitting.',
              outcome:
                'Switched to "Higher Intent" form with 2 qualifying questions ("Treatment interest?", "Preferred weekday/weekend slot?") + instant WhatsApp confirmation. CPL rose from ₹90 to ₹175, yet booked consultations jumped 2.4×—slashing Cost Per Booked Appointment by 44%.',
              isSimulated: true,
            },
            {
              brandOrScenario: 'Pixel + CAPI Deduplication Fix',
              context:
                'An edtech checkout fired both browser Pixel and a server plugin without matching `event_id` values.',
              outcome:
                'Events Manager double-counted purchases (showing 2× fake conversions!). Adding a shared `event_id` cleanly deduplicated signals to 100% accurate reporting.',
              isSimulated: true,
            },
          ],
          professionalUseCases: [
            'Writing tracking specification documents for web developers (GTM Pixel tags + CAPI `event_id` spec).',
            'Auditing Instant Form questions and CRM handoff latency when clients complain about "junk leads".',
            'Setting up ethical consent-first lead collection workflows with proper Privacy Policy disclosures.',
            'Mapping offline sales metrics (CPL → Cost Per Qualified Lead → Cost Per Closed Deal) back into reporting sheets.',
          ],
          toolsRequired: [
            { name: 'Meta Events Manager (Conceptual / Test Events)', cost: 'Free', purpose: 'Understanding Datasets, Standard Events, Deduplication, and EMQ.' },
            { name: 'Google Tag Manager (GTM)', cost: 'Free', purpose: 'Standard container tool for planning/deploying browser Pixel triggers with consent rules.' },
            { name: 'Meta Pixel Helper (Chrome Extension)', cost: 'Free', purpose: 'Inspecting publicly visible Pixel fires on live websites for learning.' },
            { name: 'Google Sheets', cost: 'Free', purpose: 'Building Lead-Gen Form Mockups & Pixel/CAPI Tracking Spec tables.' },
          ],
          toolTutorials: [
            {
              toolName: 'Meta Pixel Helper Audit (Zero Spend)',
              costType: 'Free',
              requiresLiveAccount: false,
              steps: [
                'Install the free Meta Pixel Helper browser extension in Chrome/Edge.',
                'Visit 2 public e-commerce or course landing pages that actively advertise on Meta.',
                'Click the extension icon to observe which Standard Events fire on load (`PageView`, `ViewContent`)—notice whether multiple Pixels or warnings appear.',
                'Document how a clean thank-you page event (`Lead`) should only fire AFTER a successful submission, never on the landing page itself.',
              ],
              outputPreview: 'Observation Log: Site A fires `PageView` + `ViewContent` cleanly; warns of duplicate `event_id` absence.',
            },
          ],
          practicalDemonstration: {
            title: 'Dual-Tracking Spec & Instant Form Wireframe (SkillSprint Academy)',
            scenario:
              'SkillSprint wants 150 qualified leads for its Data Analytics Bootcamp using both Instant Forms and a Website Landing Page.',
            steps: [
              'Instant Form Setup (Higher Intent): Headline "Free Career Roadmap + Live Workshop", 2 qualifying questions ("Current status: Student / Working / Career Switcher", "Can attend live weekend sessions?"), auto-filled Name/Email/Phone + Custom Disclaimer linking Privacy Policy.',
              'Website Tracking Spec: Landing Page fires `PageView` + `ViewContent` (`content_name: "DA Bootcamp"`); Form Success Thank-You Page fires `Lead` via both Pixel and CAPI sharing `event_id: "lead_{{uuid}}"`.',
              'Consent Gate: Cookie banner asks opt-in for Marketing Cookies before activating non-essential browser Pixel firing in applicable regions.',
              'CRM Follow-Up SLA: Instant automated WhatsApp welcome + counselor call within 15 minutes; tag Qualified vs. Unqualified weekly.',
            ],
            sampleOutput:
              'Event Map: PageView (Browser+CAPI) → ViewContent (Browser+CAPI) → Lead (Browser+CAPI, shared event_id) | Privacy Policy Linked: Yes | Consent Gate: Active.',
            note: 'Conceptual tracking plan—no live code deployment or paid spend required.',
          },
          handsOnAssignment: {
            title: 'Lead-Gen Form Wireframe + Pixel/CAPI Tracking Plan',
            instructions: [
              'Choose either Instant Form, Website Landing Page, or Click-to-WhatsApp for your target business and justify why.',
              'Draft the exact lead form copy: Intro headline, 2 qualifying questions, contact fields, thank-you screen CTA, and Privacy Policy/consent disclaimer.',
              'Build a simple Tracking Spec table listing 3 Standard Events, trigger conditions, browser (Pixel) vs. server (CAPI) source, shared `event_id` deduplication note, and consent checklist item.',
            ],
            deliverable: 'Lead-Gen Wireframe + Pixel/CAPI Tracking & Privacy Spec Sheet.',
            estimatedMinutes: 35,
          },
          expectedPracticalOutput:
            'A practical lead-generation plan balancing low friction with lead qualification, paired with an accurate deduplicated Pixel + CAPI tracking specification and privacy checklist.',
          commonMistakes: [
            'Optimizing for raw cheap Instant Form CPL while ignoring contact rate and qualified lead rate.',
            'Firing the `Lead` Pixel event on a button click before the user actually completes validation/submits the form.',
            'Running both Pixel and CAPI without matching `event_id` parameters, causing double-counted conversions.',
            'Collecting emails/phones without displaying a clear Privacy Policy link or obtaining proper consent.',
          ],
          bestPractices: [
            'Always evaluate CPL alongside Speed-to-Lead, Contact Rate, and Cost Per Qualified Lead (CPQL).',
            'Use Higher Intent forms + 1–2 smart qualifying questions to dramatically reduce accidental submissions.',
            'Pair Meta Pixel with Conversions API using shared `event_id` deduplication for durable measurement.',
            'Design privacy-first workflows: clear opt-ins, minimal necessary fields, hashed PII, and honor opt-out/consent banner choices.',
          ],
          interviewQuestions: [
            {
              question: 'Why do modern advertisers run Conversions API (CAPI) alongside the Meta Pixel instead of just the Pixel?',
              sampleAnswer:
                'Browser Pixels rely on client-side scripts and cookies that ad blockers, ITP restrictions, and iOS privacy prompts can block—causing signal loss and weaker optimization. CAPI sends events directly server-to-server (including offline CRM stages like Qualified Lead), restoring measurement reliability and boosting Event Match Quality—as long as both signals share an `event_id` for deduplication.',
            },
            {
              question: 'A client says "My Instant Form CPL is ₹70, great—wait, why is no one buying?" How do you fix it?',
              sampleAnswer:
                'Low CPL often hides junk or accidental leads from More Volume pre-filled forms. Add friction strategically using a Higher Intent confirmation screen plus 1–2 qualifying questions, enforce fast follow-up (<15 minutes), and optimize toward Cost Per Qualified Lead or Conversion Leads via CRM feedback instead of raw form fills.',
            },
          ],
          faqs: [
            {
              question: 'Do I have to code CAPI from scratch?',
              answer:
                'Not necessarily. Platforms like Shopify, WooCommerce, WordPress plugins, Zapier, Make, and Stape/Server-Side GTM offer partner CAPI integrations—though developers can implement custom server endpoints for maximum control.',
            },
            {
              question: 'Should I always include a Privacy Policy link on Meta Lead Forms?',
              answer:
                'Yes—Meta legally requires a valid, working Privacy Policy URL on every Instant Form explaining how you store, contact, and protect submitted user details.',
            },
          ],
          lessonSummary:
            'High-ROI lead generation combines intent-qualified forms and rapid sales follow-up with durable dual-signal measurement (Pixel + Conversions API deduplicated via `event_id`) grounded in transparent user consent and privacy compliance.',
          quickFormulas: [
            {
              name: 'Cost Per Qualified Lead (CPQL)',
              formula: 'CPQL = Total Ad Spend ÷ Qualified Leads',
              note: 'A ₹200 lead at 50% qualification (₹400 CPQL) beats a ₹100 lead at 15% qualification (₹667 CPQL).',
            },
          ],
          qaItems: buildSixCategoryQA('m7-c5', 'meta-leads-tracking', {
            basic: {
              q: 'What is the main difference between Meta Pixel and Conversions API?',
              a: 'Meta Pixel tracks events from the user’s web browser (client-side), while Conversions API (CAPI) sends events directly from your website server or CRM (server-side).',
              ex: 'Using both together gives resilient tracking and richer attribution data.',
              rw: 'An e-commerce store sends `Purchase` from both browser JS and Shopify server checkout.',
              why: 'Server-side signals aren’t easily blocked by browser cookie limits or ad blockers.',
            },
            intermediate: {
              q: 'Why is `event_id` required when running both Pixel and CAPI?',
              a: 'So Meta can deduplicate matching browser and server notifications of the same user action, preventing every conversion from being counted twice.',
              ex: 'Both sources send identical `event_name` (e.g., `Purchase`) + identical unique `event_id` (e.g., `ord_123`).',
              rw: 'Adding `event_id` immediately fixed a store’s inflated 2× reported revenue in Events Manager.',
              why: 'Accurate deduplication protects both reporting integrity and Meta’s bidding algorithm.',
            },
            advanced: {
              q: 'What does "Conversion Leads" optimization via CAPI do for a B2B/high-ticket advertiser?',
              a: 'It lets your CRM feed deeper funnel milestones (e.g., Qualified Lead, Booked Call, Closed Won) back to Meta so campaigns optimize for lead quality—not just cheap form fills.',
              ex: 'Meta shifts impressions away from serial form-fillers toward profiles resembling real buyers.',
              rw: 'A real estate firm stops optimizing for raw inquiries and starts optimizing for "Site Visit Scheduled" events.',
              why: 'Aligning ad optimization closer to revenue lowers true customer acquisition cost.',
            },
            scenario: {
              q: 'A local clinic gets 40 Instant Form leads at ₹85 each, but receptionists only call them 48 hours later and 70% don’t answer. Diagnose the problem.',
              a: 'Two issues: slow follow-up ("speed to lead") and likely low-friction accidental forms. Automate instant WhatsApp/SMS replies + call within 15 minutes, and test a Higher Intent form with a scheduling preference question.',
              ex: 'Leads cool off rapidly after scrolling past an ad on mobile.',
              rw: 'Cutting response time from 48 hours to 10 minutes doubled answered calls even before changing ads.',
              why: 'Paid media delivers the opportunity; fast follow-up and qualification convert it.',
            },
            interview: {
              q: 'Which metrics matter beyond CPL when grading a Lead Generation campaign?',
              a: 'Contact Rate, Qualification Rate, Cost Per Qualified Lead (CPQL), Booked Appointment Rate, and ultimately Cost Per Acquisition (CPA) / Closed Revenue.',
              ex: 'Never declare a campaign a "winner" purely on cheapest raw CPL.',
              rw: 'Campaign B had 60% higher CPL than Campaign A, yet closed 3× more paying clients.',
              why: 'Marketing exists to generate qualified pipeline and revenue—not empty spreadsheets.',
            },
            faq: {
              q: 'Do privacy regulations like GDPR or India’s DPDP Act matter when running Meta Ads?',
              a: 'Yes. Businesses must display honest cookie/tracking consent mechanisms where required, collect only needed data with clear purpose notices, include valid Privacy Policy links on lead forms, and never upload unconsented lists.',
              ex: 'Privacy compliance protects both customer trust and ad-account longevity.',
              rw: 'Gating non-essential Pixel firing until user consent aligns analytics with European visitor rights.',
              why: 'Ignoring consent risks legal fines, damaged brand trust, and disabled ad accounts.',
            },
          }),
          quickQuizIds: ['q-m7-5'],
        }),
      ],
    },

    // =========================================================================
    // CHAPTER 6: Performance Analysis, Optimization & A/B Testing
    // =========================================================================
    {
      id: 'm7-c6',
      moduleId: 'mod-7',
      number: 6,
      title: 'Performance Analysis, Optimization & A/B Testing',
      description:
        'Read Meta Ads Manager metrics like a senior media buyer—diagnosing funnel bottlenecks from CPM and CTR through CPC, CPL, CPA, ROAS, and Frequency, running disciplined single-variable A/B tests, and scaling winning campaigns safely.',
      estimatedHours: 2.0,
      topicsCovered: [
        'Campaign Performance Analysis',
        'Ad Optimization',
        'A/B Testing',
      ],
      lessons: [
        buildLesson({
          id: 'm7-c6-l1',
          moduleId: 'mod-7',
          chapterId: 'm7-c6',
          title: 'Diagnosing Meta Performance, Systematic Optimization & Clean A/B Testing',
          durationMinutes: 120,
          level: 'advanced',
          introduction:
            'Launching ads is only 20% of the job; reading the numbers calmly and making the right surgical optimization is what turns average campaigns into profitable growth engines. When CPA rises, beginners panic and pause everything. Professionals follow a diagnostic metric chain—CPM → Hook/CTR → CPC → Landing Page Conversion Rate → CPL/CPA → ROAS—and run clean A/B tests to prove what actually moves results.',
          learningObjectives: [
            'Calculate and interpret core Meta metrics: CPM, CTR (Link Click-Through Rate), CPC, CVR, CPL, CPA, ROAS, Frequency, and Thumb-Stop Rate.',
            'Diagnose exact funnel bottlenecks using the metric diagnostic tree (auction/audience issue vs. creative issue vs. landing page/offer issue).',
            'Execute structured ad optimization actions (when to kill, hold, iterate, or scale gradually by 15–25%).',
            'Design statistically clean single-variable A/B tests with clear hypotheses, primary KPIs, split controls, and sample-size realism.',
          ],
          meaningAndDefinition:
            'Performance analysis and optimization is the iterative cycle of measuring full-funnel Meta metrics against unit-economics targets, isolating the weakest conversion bottleneck, testing one hypothesis-driven change at a time (A/B testing), pausing underperformers after sufficient data, and scaling proven winners smoothly without destabilizing the Learning Phase.',
          detailedExplanation: [
            'Customize Your Reporting Columns: Ignore vanity metrics like Reactions or "CTR (All)" (which includes comments, likes, and profile clicks). Build a saved column preset focused on: Amount Spent | Reach | Frequency | CPM | Hook Rate (custom) | CTR (Link Click-Through Rate) | CPC (Link) | Landing Page Views | Results (Leads/Purchases) | Cost Per Result (CPL/CPA) | Conversion Value | ROAS.',
            'The Diagnostic Funnel Chain: (1) High CPM + rising Frequency → audience too small, intense seasonal competition, or negative ad quality feedback. (2) Normal CPM but low CTR (Link) (<0.8–1.0%) or weak Hook Rate (<20%) → creative/angle/hook isn’t resonating. (3) Strong CTR but high CPA / low CVR → mismatch between ad promise and landing page, slow mobile page load, weak offer, or high friction form. (4) Strong ROAS + low Frequency → candidate to scale!',
            'Kill, Hold, or Scale Decision Rules: Never judge an ad after 3 hours or ₹100 spent. Let ads gather meaningful spend (commonly 1×–2× target CPA per ad or 3–7 days minimum) before making decisions. Pause clear losers spending 1.5–2× target CPA with zero conversions and weak upstream CTR. Hold promising ads still in Learning. Scale winning campaigns gradually (~15–25% every 3–4 days) or duplicate winning concepts into a CBO scaling campaign alongside fresh creatives.',
            'Structured A/B Testing: Meta’s built-in Experiments / A/B Test tool randomly splits your audience into non-overlapping buckets so the exact same person never sees both Version A and Version B—preventing contamination. Rules of clean testing: (1) Change ONLY ONE variable (e.g., Creative A vs. Creative B, OR Audience A vs. Audience B, OR Landing Page A vs. B), (2) Pick ONE primary success metric (e.g., CPL or CPA—not CTR if testing offers), (3) Run for at least 7–14 days with sufficient budget to reach reliable confidence.',
            'Attribution Window Awareness: Meta’s default attribution setting (often 7-day click / 1-day view) counts conversions within 7 days of a click or 1 day of viewing an ad. Always compare Meta Ads Manager figures against Google Analytics 4 (UTM links) and actual backend CRM/store sales to keep blended MER (Marketing Efficiency Ratio = Total Revenue ÷ Total Ad Spend) honest.',
          ],
          importantTerminology: [
            {
              term: 'CPM (Cost Per 1,000 Impressions)',
              definition:
                'How much Meta charges to show your ad 1,000 times. Driven by audience competition, seasonality, geography, and ad quality.',
              example: 'CPM spiking from ₹120 to ₹280 during Diwali peak auction weeks.',
            },
            {
              term: 'CTR (Link Click-Through Rate)',
              definition:
                '(Link Clicks ÷ Impressions) × 100. Unlike "CTR (All)", Link CTR measures only clicks toward your destination.',
              example: 'Healthy direct-response benchmarks often sit around 1.0%–2.5%+ depending on vertical and format.',
            },
            {
              term: 'ROAS (Return on Ad Spend)',
              definition:
                'Attributed Revenue ÷ Ad Spend. Always compare against break-even ROAS (1 ÷ Gross Margin %).',
              example: 'At 50% product gross margin, break-even ROAS is 2.0× (₹2 revenue per ₹1 spent).',
            },
            {
              term: 'Frequency',
              definition:
                'Average number of times each unique person saw your ad (Impressions ÷ Reach).',
              example: 'Cold prospecting above ~3–4 weekly often signals fatigue; retargeting tolerates slightly higher caps.',
            },
            {
              term: 'Attribution Window',
              definition:
                'The time window after an interaction during which Meta credits a conversion to an ad (e.g., 7-day click, 1-day view).',
              example: 'Checking 7-day click-only vs. 1-day view helps verify whether ads drove new demand or overlapped existing brand traffic.',
            },
            {
              term: 'MER (Marketing Efficiency Ratio)',
              definition:
                'Blended business metric: Total Business Revenue ÷ Total Paid Ad Spend across all channels.',
              example: 'Cross-checks Meta’s claimed ROAS against real bank-account revenue.',
            },
          ],
          howItWorks: [
            '1. Check Data Hygiene First: Verify tracking isn’t broken and allow 3–7 days (or 1–2× target CPA) before changing live settings.',
            '2. Read Top-to-Bottom: Compare CPM → Frequency → Thumb-Stop/CTR (Link) → CPC → Landing Page View Rate (LPV ÷ Link Clicks) → CVR → CPL/CPA → ROAS.',
            '3. Isolate the One Biggest Bottleneck: e.g., if LPV ÷ Link Clicks is under 65%, fix slow landing page speed before touching ad creative!',
            '4. Log One Hypothesis Test: "If we replace static flyer A with UGC hook B (keeping audience/budget/landing page identical), CPL will drop ≥ 20% over 7 days."',
            '5. Document Learnings & Scale Winners: Archive losing ads, scale winners steadily (15–25% budget bumps), and queue fresh creatives to beat fatigue.',
          ],
          whyBusinessesUseIt: [
            'Replaces emotional "gut feeling" pauses with calm, repeatable mathematical diagnostics.',
            'Prevents wasting thousands rewriting landing pages when the real bug is weak ad hooks—or vice versa.',
            'Builds an institutional playbook of winning hooks, audiences, and offers specific to the brand.',
            'Protects profitability by tying ROAS/CPA directly to real profit margins and backend CRM sales.',
          ],
          typesAndCategories: [
            {
              name: 'Creative Variable Test',
              description:
                'Same audience, placement, landing page, and budget—testing Video vs. Carousel or Hook A vs. Hook B.',
              example: 'Comparing "Price Discount" vs. "Before/After Transformation" static image ads.',
            },
            {
              name: 'Audience Variable Test',
              description:
                'Same proven creatives and landing page—testing Broad/Advantage+ vs. 1% Purchaser Lookalike vs. Interest stack.',
              example: 'Running a clean 50/50 split test to see if Broad beats Interests over 14 days.',
            },
            {
              name: 'Landing Page / Form Test',
              description:
                'Same ad and audience—sending split traffic to Short Instant Form vs. Higher Intent Form (or Page A vs. Page B).',
              example: 'Testing whether adding video testimonials above the fold raises CVR.',
            },
          ],
          realWorldExamples: [
            {
              brandOrScenario: 'Metric Diagnosis: High CTR, Terrible CPL',
              context:
                'A simulated skincare campaign showed 2.4% CTR (Link), cheap ₹9 CPC, yet ₹780 CPA (target ₹300).',
              outcome:
                'Checking the funnel revealed LPV ÷ Link Clicks was only 54% (slow 7-second page load on mobile) and CVR was 1.1%. Compressing hero images and adding COD/shipping clarity lifted CVR to 3.4%—dropping CPA to ₹265 without changing a single ad.',
              isSimulated: true,
            },
            {
              brandOrScenario: 'Clean A/B Test Saves Budget',
              context:
                'A coaching academy tested two creative styles inside Meta’s A/B Split Test tool for 10 days (₹10,000 total budget, single KPI: Cost Per Lead).',
              outcome:
                'Founder Talking-Head Reel delivered ₹165 CPL vs. Stock Graphic Carousel at ₹310 CPL—clear 47% winner used to guide next month’s entire video budget.',
              isSimulated: true,
            },
          ],
          professionalUseCases: [
            'Writing weekly client performance analysis memos with clear "What happened → Why → Next action".',
            'Building automated Google Sheets dashboards tracking CPL, CPA, ROAS, Frequency, and Break-Even margins.',
            'Designing quarterly creative testing roadmaps and A/B experiment logs.',
            'Reconciling Meta Ads Manager attribution discrepancies against GA4 UTMs and CRM revenue.',
          ],
          toolsRequired: [
            { name: 'Google Sheets', cost: 'Free', purpose: 'KPI calculator, sample campaign analysis sheet, and A/B test log.' },
            { name: 'Meta Ads Manager (Reporting / Experiments Concepts)', cost: 'Free', purpose: 'Custom column setup, breakdowns (Age, Gender, Placement), and split-test rules.' },
            { name: 'Google Analytics 4 (UTM Verification)', cost: 'Free', purpose: 'Cross-checking Meta-driven landing page traffic and engagement.' },
          ],
          toolTutorials: [
            {
              toolName: 'Diagnostic KPI Sheet & Breakdown Analyzer (Google Sheets)',
              costType: 'Free',
              requiresLiveAccount: false,
              steps: [
                'Build a table with columns: Ad/Ad Set | Spend | Impressions | Reach | Link Clicks | LPV | Leads/Orders | Revenue.',
                'Add formula columns: Frequency `=Impressions/Reach`, CPM `=(Spend/Impressions)*1000`, CTR(Link) `=LinkClicks/Impressions`, CPC `=Spend/LinkClicks`, LPV Rate `=LPV/LinkClicks`, CVR `=Leads/LPV`, CPL `=Spend/Leads`, ROAS `=Revenue/Spend`.',
                'Highlight cells conditionally: red for Frequency > 3.5 (cold), LPV Rate < 70%, CTR < 0.8%, or CPL > Target.',
                'Write one specific diagnostic sentence per ad set—e.g., "Kill / Refresh Hook / Fix Mobile Page Speed / Scale +20%".',
              ],
              outputPreview:
                'AdSet B: CPM ₹145 | CTR 2.1% | LPV Rate 58% (RED) | CPL ₹420 → Bottleneck is mobile page load speed, NOT ad creative.',
            },
          ],
          practicalDemonstration: {
            title: 'Analyzing a Sample 3-Ad-Set Campaign (Simulated Data)',
            scenario:
              'Total Spend: ₹30,000 | Target CPL: ≤ ₹250 | Review 3 ad sets over 14 days to recommend next week’s budget reallocation.',
            steps: [
              'Ad Set 1 (Broad Local): Spend ₹10,000 | Impr 80,000 | Reach 42,000 (Freq 1.9) | Link Clicks 1,440 (CTR 1.8%) | LPV 1,224 (85%) | Leads 52 → CPL ₹192 ✅ (WINNER — scale +20–25%).',
              'Ad Set 2 (Interest Stack): Spend ₹10,000 | Impr 60,000 | Reach 16,000 (Freq 3.75) | Link Clicks 390 (CTR 0.65%) | LPV 330 (85%) | Leads 21 → CPL ₹476 ❌ (Small saturated audience + fatigued creative — pause or swap broad/fresh hook).',
              'Ad Set 3 (1% Lookalike): Spend ₹10,000 | Impr 71,400 | Reach 38,000 (Freq 1.88) | Link Clicks 1,285 (CTR 1.8%) | LPV 720 (56%) | Leads 33 → CPL ₹303 ⚠️ (Strong ad hook, weak LPV load rate — fix slow landing page redirect & re-evaluate).',
            ],
            sampleOutput:
              'Recommendation: Reallocate ₹6,000 from paused Ad Set 2 → Boost Ad Set 1 to ₹13,000 (+30% phased gently) & fund a single-variable A/B test of UGC Hook vs. Testimonial Carousel inside Ad Set 1; fix Ad Set 3 URL speed issue immediately.',
          },
          handsOnAssignment: {
            title: 'Diagnostic Analysis & Single-Variable A/B Test Plan',
            instructions: [
              'Build the KPI calculator formulas in Google Sheets using the sample 3-ad-set dataset above (or your own realistic numbers).',
              'Compute CPM, CTR (Link), CPC, LPV Rate, CVR, CPL, and Frequency for each ad set.',
              'Write a 1-page optimization recommendation detailing which ad set to Scale, Fix, or Pause—and why.',
              'Design one clean A/B Test Card specifying: Hypothesis, Single Variable Changed, Control vs. Variant, Primary KPI, Budget, Duration, and Winning Decision Rule.',
            ],
            deliverable: 'Google Sheets Diagnostic Dashboard + Optimization Action Plan + A/B Test Card.',
            estimatedMinutes: 45,
          },
          expectedPracticalOutput:
            'Accurate formula-driven metric calculations, pinpointed funnel bottlenecks, logical budget reallocation recommendations, and a contamination-free A/B test design.',
          commonMistakes: [
            'Optimizing off "CTR (All)" instead of "CTR (Link Click-Through Rate)", mistaking comment engagement for buying intent.',
            'Changing audience, copy, and landing page all at the same time—making A/B test results impossible to attribute.',
            'Judging campaign performance after only 12 hours or ₹200 spent while Meta is still exiting calibration.',
            'Scaling a winning budget 5× overnight, resetting the Learning Phase and spiking CPA.',
          ],
          bestPractices: [
            'Always compute your Break-Even ROAS or Maximum Allowable CPL/CPA from actual profit margins before judging ads.',
            'Fix the upstream bottleneck first: high Frequency → expand audience; low CTR → fix creative; low LPV Rate → fix page speed; low CVR → fix offer/landing page.',
            'Keep an ongoing Experiment Log so failed tests still teach the team what NOT to repeat.',
            'Cross-check Meta-attributed results against GA4 UTM traffic and real backend CRM/Shopify totals weekly.',
          ],
          interviewQuestions: [
            {
              question: 'If CPM is normal and CTR (Link) is strong, but CPA is way too high, where do you investigate first?',
              sampleAnswer:
                'Strong CTR with high CPA indicates the ad did its job getting attention and clicks—so the leak is post-click. I inspect Landing Page View Rate (LPV ÷ Link Clicks) for mobile load speed issues, verify message match between ad promise and headline, check Pixel/CAPI tracking accuracy, and audit form friction, pricing clarity, trust proof, and checkout errors.',
            },
            {
              question: 'How do you scale a profitable Meta ad campaign without breaking performance?',
              sampleAnswer:
                'Scale vertically in gradual increments (~15–25% every 3–4 days) while monitoring Frequency and CPA so you don’t shock the Learning Phase. Simultaneously scale horizontally by duplicating winning angles into fresh creative variants and broader audiences (e.g., Advantage+ / 2–5% Lookalikes).',
            },
          ],
          faqs: [
            {
              question: 'Why do Meta Ads Manager conversions sometimes differ from Google Analytics 4 (GA4)?',
              answer:
                'Meta uses modeled attribution that can credit both 7-day click and 1-day view conversions inside the Meta ecosystem, whereas GA4 relies heavily on last-click/data-driven UTM web sessions and cookie consent. Look at both side-by-side plus real backend CRM/order revenue (MER).',
            },
            {
              question: 'How long should an A/B test run before picking a winner?',
              answer:
                'Typically at least 7–14 full days (covering weekday and weekend behavior) and enough spend to produce statistically meaningful conversions per variant—never call a winner after 3 random leads.',
            },
          ],
          lessonSummary:
            'Disciplined media buyers diagnose performance linearly (CPM → Hook/CTR → CPC → LPV Rate → CVR → CPL/CPA → ROAS), run clean single-variable A/B tests, kill confirmed losers calmly, and scale winners incrementally while cross-checking real backend revenue.',
          quickFormulas: [
            {
              name: 'CPM',
              formula: 'CPM = (Spend ÷ Impressions) × 1,000',
              note: 'Cost per thousand impressions.',
            },
            {
              name: 'CTR (Link)',
              formula: 'CTR (Link) = (Link Clicks ÷ Impressions) × 100',
              note: 'Always prefer Link CTR over CTR (All) for direct response.',
            },
            {
              name: 'LPV Rate',
              formula: 'LPV Rate = (Landing Page Views ÷ Link Clicks) × 100',
              note: 'Under ~70% often warns of slow mobile page load speed.',
            },
            {
              name: 'ROAS & Break-Even ROAS',
              formula: 'ROAS = Revenue ÷ Spend  |  Break-Even ROAS = 1 ÷ Gross Margin %',
              note: 'Example: 40% gross margin requires 2.5× ROAS just to break even.',
            },
            {
              name: 'Frequency',
              formula: 'Frequency = Impressions ÷ Reach',
              note: 'Monitors audience saturation and creative fatigue.',
            },
          ],
          qaItems: buildSixCategoryQA('m7-c6', 'meta-optimization', {
            basic: {
              q: 'What does ROAS stand for and how is it calculated?',
              a: 'Return on Ad Spend = Attributed Revenue ÷ Ad Spend.',
              ex: 'Spending ₹10,000 to generate ₹35,000 in sales yields a 3.5× ROAS.',
              rw: 'Always compare ROAS to your profit margin: 2.0× loses money on a 30% margin product.',
              why: 'ROAS connects media efficiency directly back to top-line revenue return.',
            },
            intermediate: {
              q: 'What is the diagnostic difference between low CTR and low LPV Rate?',
              a: 'Low CTR (Link) means the ad creative/hook failed to earn clicks; low LPV Rate (LPV ÷ Link Clicks) means users clicked the ad but bounced before the website even finished loading.',
              ex: 'CTR diagnoses creative appeal; LPV Rate diagnoses technical speed/redirects.',
              rw: 'Fixing an uncompressed 6 MB hero image raised LPV Rate from 52% to 84% overnight.',
              why: 'Fixing the right step saves huge time compared to rewriting innocent ads.',
            },
            advanced: {
              q: 'Why can two simultaneous manual ad sets contaminate an A/B test?',
              a: 'Because overlapping users can see both Version A and Version B—and Meta’s delivery favors whichever ad gets lucky early clicks—biasing results instead of splitting cleanly.',
              ex: 'Use Meta’s built-in A/B Test tool (random non-overlapping cohorts) whenever making high-stakes comparisons.',
              rw: 'A formal 50/50 split test proved Creative B beat A across equal impressions with zero audience overlap.',
              why: 'Clean randomization separates real causal lift from auction luck.',
            },
            scenario: {
              q: 'A winning D2C campaign at ₹1,000/day hits 4.2× ROAS. The owner immediately bumps it to ₹8,000/day overnight and ROAS crashes to 1.4×. Why?',
              a: 'Jumping budget 8× instantaneously triggers a sharp Learning Phase reset, pushing Meta into lower-intent auctions aggressively to spend the full budget.',
              ex: 'Abrupt budget shocks destroy auction efficiency.',
              rw: 'Stepping budgets up 20% every 3–4 days (₹1,000 → ₹1,200 → ₹1,450…) preserves efficiency while building creative backups.',
              why: 'Gradual scaling gives Meta’s bidding algorithm room to expand steadily.',
            },
            interview: {
              q: 'How do you decide when to pause an underperforming ad vs. giving it more time?',
              a: 'Never kill based on 3 hours of data. Wait until spend reaches ~1×–2× target CPA (or 3–7 days) with healthy delivery. If upstream signals (CTR/Hook/LPV Rate) are weak and zero conversions appear past 1.5–2× target CPA, pause and iterate the weak element.',
              ex: 'Decision rules eliminate panic-editing and protect statistical integrity.',
              rw: 'Documented "Pause if Spend > ₹500 with 0 leads & CTR < 0.7%" rules kept a junior media buyer disciplined during a 10-day launch.',
              why: 'Objective guardrails prevent cutting promising winners too early or funding chronic losers too long.',
            },
            faq: {
              q: 'Why shouldn’t you rely on a single metric like CPC to judge Meta Ads?',
              a: 'Ultra-cheap CPC often comes from accidental taps or low-intent Traffic campaigns that never convert. Always read CPC inside the full chain through CVR, CPL/CPA, and real revenue (ROAS/MER).',
              ex: 'Paying ₹25/click at 10% CVR (₹250 CPA) easily beats ₹6/click at 1% CVR (₹600 CPA).',
              rw: 'A campaign with triple the CPC generated half the Cost Per Lead.',
              why: 'Cheap traffic isn’t cheap if nobody buys or books.',
            },
          }),
          quickQuizIds: ['q-m7-1', 'q-m7-2', 'q-m7-3', 'q-m7-4', 'q-m7-5'],
        }),
      ],
    },
  ],

  // ===========================================================================
  // 7 PRACTICAL ASSIGNMENTS (a-m7-1 through a-m7-7)
  // ===========================================================================
  assignments: [
    {
      id: 'a-m7-1',
      moduleId: 'mod-7',
      chapterId: 'm7-c2',
      title: 'Assignment 1: Full-Funnel Meta Ads Campaign Plan',
      objective:
        'Design a complete, launch-ready Meta Ads campaign blueprint covering business objective, ODAX mapping, 3-tier Campaign → Ad Set → Ad structure, placements, schedule, bidding, and Meta Ad Library competitor research.',
      businessScenario:
        'Choose ONE simulated client (e.g., BrightSmile Dental Clinic, BeanCraft Coffee Roasters, PeakForm Fitness Studio, SkillSprint Career Academy, or your own real/mock business). You have a simulated 30-day planning budget of ₹45,000 ($550 USD equivalent) and zero ad spend required.',
      skillsToLearn: [
        'Selecting the correct ODAX objective and conversion event',
        'Structuring Campaign → Ad Set → Ad tiers with naming conventions',
        'Justifying ABO vs. CBO, Advantage+ Placements, scheduling, and bid strategy',
        'Benchmarking active competitors via the free Meta Ad Library',
      ],
      requiredTools: [
        { name: 'Meta Ad Library', cost: 'Free', url: 'https://www.facebook.com/ads/library' },
        { name: 'Google Sheets', cost: 'Free', url: 'https://sheets.google.com' },
        { name: 'Google Docs', cost: 'Free', url: 'https://docs.google.com' },
      ],
      requiredResources: [
        'Brand profile summary (product/service, price, geography, target customer)',
        '3 active competitor ads captured from Meta Ad Library',
      ],
      requiresLiveAccountOrBudget: 'No paid account or ad spend required—planning simulation only.',
      stepByStepInstructions: [
        'Write a brief 5-line Client Snapshot: product/service, offer, price point, target city/country, and primary business goal.',
        'Use the free Meta Ad Library to record 3 active competitor ads (start date, format, hook, offer, CTA) and summarize 1 strategic gap your brand can own.',
        'Choose the single correct ODAX campaign objective and explain why alternatives (e.g., Traffic or Boost Post) would underperform.',
        'Map the 3-tier structure in Google Sheets: 1–2 Campaigns, 2–3 Ad Sets per campaign (with naming conventions), and 3 Ads per Ad Set.',
        'Specify ABO vs. CBO, Daily vs. Lifetime budget, start/end schedule, Advantage+ vs. Manual Placements, Optimization Event, and Bid Strategy for every tier.',
      ],
      expectedOutput:
        'A structured Google Sheet/Doc Campaign Plan with Client Snapshot, 3-ad Meta Ad Library Audit, and complete 3-tier architecture table.',
      exampleOutput:
        'Campaign: `LEADS_TOF_FreeTrialPass_Pune5km_Q1` | Objective: Leads | Budget: ABO ₹750/day × 2 Ad Sets (₹45,000/mo) | Optimization: Instant Form (Higher Intent) | Placements: Advantage+ | Bid: Highest Volume | Ad Library Insight: 4/5 local gyms use stock photos; opening gap = real trainer video.',
      submissionRequirements: [
        'Share link or PDF/XLSX export of your Campaign Plan spreadsheet',
        'Include 3 logged competitor ads with Meta Ad Library observations',
        'Complete the evaluation checklist before marking Submitted',
      ],
      evaluationCriteria: [
        'ODAX objective strictly matches the business KPI',
        'Consistent, descriptive naming conventions at Campaign, Ad Set, and Ad levels',
        'Realistic budget consolidation (no overly fragmented ad sets)',
        'Clear placement, schedule, and bidding rationale backed by competitor insight',
      ],
      evaluationChecklist: [
        'Client snapshot, offer, and target KPI clearly defined',
        '3 real competitor ads audited using Meta Ad Library',
        'Correct ODAX objective selected and justified',
        'Campaign → Ad Set → Ad table completed with naming conventions',
        'ABO/CBO, Placements, Schedule, and Bid Strategy documented',
      ],
      commonMistakes: [
        'Picking Traffic or Engagement when the real goal is Leads or Sales.',
        'Splitting a modest monthly budget across too many tiny ad sets.',
        'Copying competitor ads verbatim instead of extracting strategic lessons.',
      ],
      estimatedHours: 1.5,
    },
    {
      id: 'a-m7-2',
      moduleId: 'mod-7',
      chapterId: 'm7-c4',
      title: 'Assignment 2: Design 5 Meta Ads Across Image, Video & Carousel Formats',
      objective:
        'Produce a diverse 5-ad creative pack tailored to Facebook and Instagram placements, respecting aspect ratios (4:5, 1:1, 9:16), UI safe zones, and distinct psychological angles.',
      businessScenario:
        'Your simulated client from Assignment 1 needs 5 ready-to-brief creatives before campaign launch—covering static comparison/proof graphics, short-form Reel/Story video storyboards, and a multi-card carousel.',
      skillsToLearn: [
        'Multi-ratio layout design (4:5 Feed, 1:1 Carousel, 9:16 Story/Reel)',
        'Designing safely inside Instagram/Facebook 9:16 UI overlay zones',
        'Diversifying messaging concepts (Hook, Proof, Comparison, Story, Offer)',
        'Visual hierarchy and mobile-first readability',
      ],
      requiredTools: [
        { name: 'Canva', cost: 'Freemium', url: 'https://www.canva.com' },
        { name: 'Meta Ad Library', cost: 'Free', url: 'https://www.facebook.com/ads/library' },
      ],
      requiredResources: [
        'Brand colors/fonts (can be created fresh in Canva)',
        'Offer hook and campaign goal from Assignment 1',
      ],
      requiresLiveAccountOrBudget: 'Free Canva tier is sufficient—no live ad upload required.',
      stepByStepInstructions: [
        'Create Ad 1 — Static Image (4:5, 1080×1350): "Us vs. Them" or Problem/Solution visual comparison.',
        'Create Ad 2 — Static Image (4:5, 1080×1350): Social proof / testimonial quote card with clear star rating or outcome badge.',
        'Create Ad 3 — Carousel (1:1, 1080×1080, 4–5 swipeable cards): Card 1 strong hook → Cards 2–3 key benefits/steps → Card 4 proof → Card 5 CTA offer.',
        'Create Ad 4 — Short Video Storyboard / Reel Mockup (9:16, 1080×1920): Slide frames showing Hook (0–3s), Body Demo (3–18s), CTA (18–25s) with burnt-in caption placement inside safe zones.',
        'Create Ad 5 — Story / Reel Offer Graphic (9:16, 1080×1920): Direct limited-time offer card respecting top/bottom/right safe zones.',
        'Label every file clearly (e.g., `AD01_4x5_Comparison.png`) and preview at phone-screen size to confirm legibility.',
      ],
      expectedOutput:
        '5 distinct ad creative mockups (PNG/PDF deck or Canva share link) covering Image, Carousel, and Video/Story formats across 4:5, 1:1, and 9:16.',
      exampleOutput:
        'AD01 (4:5): "Café ₹280 vs. BeanCraft ₹28" | AD02 (4:5): 5-Star Customer Review Card | AD03 (1:1, 5 cards): Brewing Steps | AD04 (9:16): 20s UGC Pour-Over Storyboard | AD05 (9:16): Starter Pack Free Shipping Story.',
      submissionRequirements: [
        'Upload PNG/PDF deck or view-only Canva link with all 5 ads',
        'Include brief 1-line creative angle label beneath each ad',
      ],
      evaluationCriteria: [
        'Correct aspect ratios used natively for Feed, Carousel, and Stories/Reels',
        'Zero crucial text hidden inside 9:16 safe-zone overlays',
        '5 genuinely distinct messaging angles (not repetitive minor edits)',
        'Crisp mobile typography, contrast, and single clear visual focal point',
      ],
      evaluationChecklist: [
        '2 Static Image ads (4:5) designed with distinct angles',
        '1 Multi-card Carousel (1:1, 4–5 cards) flows smoothly start to CTA',
        '1 Video Storyboard (9:16) includes 0–3s hook, captions, and safe zones',
        '1 Story/Reel Offer ad (9:16) clears top/bottom/right UI zones',
        'Legible at mobile size with consistent brand identity',
      ],
      commonMistakes: [
        'Cramming entire paragraphs into static images.',
        'Designing 16:9 landscape slides for Instagram Reels/Stories.',
        'Placing offer dates or logos right behind the bottom "Sign Up" button zone.',
      ],
      estimatedHours: 2.0,
    },
    {
      id: 'a-m7-3',
      moduleId: 'mod-7',
      chapterId: 'm7-c3',
      title: 'Assignment 3: Audience Targeting Plans (Cold, Warm & Hot)',
      objective:
        'Construct a full-funnel audience targeting matrix featuring Core/Advantage+ prospecting, Lookalike seeds, Custom retargeting windows, and clean exclusion logic.',
      businessScenario:
        'Build the targeting architecture that powers your Assignment 1 client across prospecting (new buyers), warm engagement nurturing, and hot conversion retargeting—without wasting budget on overlap or existing customers.',
      skillsToLearn: [
        'Segmenting Cold (TOF), Warm (MOF), and Hot (BOF) audiences',
        'Choosing strong Lookalike seed sources and percentages',
        'Setting appropriate retargeting day windows (7–180 days)',
        'Designing exclusion rules and checking Special Ad Category compliance',
      ],
      requiredTools: [
        { name: 'Google Sheets', cost: 'Free', url: 'https://sheets.google.com' },
      ],
      requiredResources: ['Client geography, age profile, and offer cycle from Assignment 1'],
      requiresLiveAccountOrBudget: 'No paid account required—spreadsheet strategy deliverable.',
      stepByStepInstructions: [
        'Create a Google Sheet with columns: Funnel Stage | Audience Name | Type (Broad/Interest/LAL/Custom) | Inclusion Rules & Day Window | Exclusions | Special Ad Category Check | Paired Creative/Message Angle.',
        'Draft 3 Cold (TOF) rows: (1) Broad / Advantage+ Audience, (2) 1 themed Interest/Behavior cluster, (3) 1% Lookalike with explicit seed justification.',
        'Draft 2 Warm (MOF) Custom Audience rows (e.g., 50% Video Viewers 60–90d and IG/FB Page Engagers 90–180d).',
        'Draft 2 Hot (BOF) Custom Audience rows (e.g., High-Intent Site Visitors 30d and Cart Abandoners / Form Openers 7–14d).',
        'Specify exact exclusion rules on every row (e.g., excluding 30–180d Purchasers/Submitted Leads) and note any Special Ad Category rules if applicable.',
      ],
      expectedOutput:
        'A clean 7-row full-funnel Audience Targeting Matrix covering inclusions, seed sources, day windows, exclusions, and funnel-matched messaging angles.',
      exampleOutput:
        'TOF-01: Broad Local (Ages 22–44, 6km) | Excl: Leads 60d | Message: Problem-Hook Reel. BOF-01: Form Openers 14d | Excl: Submitted Leads 30d | Message: FAQ + Trust Guarantee.',
      submissionRequirements: [
        'Google Sheets link or exported PDF/XLSX Audience Matrix',
        '3-sentence explanation of why you selected your Lookalike seed and retargeting windows',
      ],
      evaluationCriteria: [
        'Clear TOF → MOF → BOF separation with zero careless audience overlap',
        'High-intent Lookalike seed justification (purchasers/qualified leads vs. bounces)',
        'Accurate exclusion logic protecting ad spend and brand sentiment',
        'Creative/message angles logically match buyer familiarity at each stage',
      ],
      evaluationChecklist: [
        '3 Cold audiences (Broad/Advantage+, Interests, Lookalike) included',
        '2 Warm Custom Audiences with day windows included',
        '2 Hot Custom Audiences with shorter day windows included',
        'Explicit exclusions written for every single row',
        'Consent/Special Ad Category note addressed',
      ],
      commonMistakes: [
        'Building Lookalikes from low-intent audiences like all website bounces.',
        'Forgetting to exclude existing customers or submitted leads.',
        'Hyper-narrowing interest stacks down to unsustainable audience sizes.',
      ],
      estimatedHours: 1.0,
    },
    {
      id: 'a-m7-4',
      moduleId: 'mod-7',
      chapterId: 'm7-c4',
      title: 'Assignment 4: High-Converting Meta Ad Copy Pack',
      objective:
        'Write structured, platform-appropriate Meta ad copy variations for your 5 designed ads—testing distinct copywriting frameworks (PAS, AIDA, Social Proof, Founder Story, Direct Offer) with sharp first-125-character hooks.',
      businessScenario:
        'Good visuals stop the thumb; sharp copy earns the click. Deliver tested copy options for all 5 ads from Assignment 2 so your media buyer can launch modular copy tests immediately.',
      skillsToLearn: [
        'Writing scroll-stopping hooks inside the first 125 characters before truncation',
        'Applying PAS, AIDA, Hook-Body-CTA, and Objection-Handling frameworks',
        'Writing crisp Headlines (≤ 40 chars), Descriptions, and aligned CTA buttons',
        'Adapting caption tone subtly between Facebook Feed and Instagram surfaces',
      ],
      requiredTools: [
        { name: 'Google Docs or Sheets', cost: 'Free', url: 'https://docs.google.com' },
      ],
      requiredResources: ['Your 5 creative mockups from Assignment 2'],
      requiresLiveAccountOrBudget: 'No paid account required.',
      stepByStepInstructions: [
        'Create a structured copy table matching AD01 through AD05 from Assignment 2.',
        'For each ad, write: Copy Framework Used | Primary Text (bold/bracket the opening 125-char hook) | Headline (≤ 40 chars) | Link Description (≤ 30 chars) | CTA Button.',
        'Include 1 alternative hook variation for at least 2 ads to enable immediate hook testing.',
        'Add a 1-line note showing how copy tightens for Instagram Reels/Stories vs. longer Facebook Feed storytelling.',
        'Proofread to verify zero banned/misleading claims (e.g., avoid guaranteed overnight income or unrealistic medical claims).',
      ],
      expectedOutput:
        'A polished Ad Copy Sheet pairing 5+ complete ad copy blocks + 2 alternate hooks directly to your 5 creative assets.',
      exampleOutput:
        'AD01 (PAS) | Hook (112 chars): "Paying ₹280 for lukewarm café lattes every morning? Brew barista-grade iced coffee at home for ₹28 a cup." | Headline: "Try the Roaster Starter Kit" | CTA: Shop Now.',
      submissionRequirements: [
        'Google Sheets/Docs link or PDF export containing all 5 ads’ copy + 2 alternate hooks',
      ],
      evaluationCriteria: [
        'Hooks fit cleanly inside ~125 characters and call out target audience/pain point',
        'Headlines are crisp, benefit-driven, and under 40 characters',
        'CTA buttons accurately match the destination offer (Book Now, Sign Up, Shop Now, Learn More)',
        'Copy stays compliant with Meta ad policies (no unrealistic promises or spammy all-caps)',
      ],
      evaluationChecklist: [
        'Copy written for all 5 ads from Assignment 2',
        'At least 3 different frameworks used (e.g., PAS, AIDA, Social Proof)',
        'First-125-character hooks checked and counted',
        'Headlines ≤ 40 chars + aligned CTA buttons specified',
        '2 alternative test hooks included',
      ],
      commonMistakes: [
        'Burying the main hook/offer after 4 lines of generic company history.',
        'Writing vague headlines like "Welcome to Our Website" instead of clear benefit/action prompts.',
        'Using policy-violating "you-statements" attacking sensitive personal attributes (e.g., health/body shaming).',
      ],
      estimatedHours: 1.0,
    },
    {
      id: 'a-m7-5',
      moduleId: 'mod-7',
      chapterId: 'm7-c2',
      title: 'Assignment 5: Meta Ads Budget Projection & Unit Economics Sheet',
      objective:
        'Build a dynamic Google Sheets budget planner modeling Daily/Monthly spend, ABO/CBO splits, Learning Phase readiness, and Conservative / Base / Optimistic outcome scenarios.',
      businessScenario:
        'A client asks, "If we put ₹45,000 into Meta Ads next month, how many leads/sales can we realistically expect—and how much revenue do we need to break even?" Your spreadsheet answers clearly with formulas, not guesses.',
      skillsToLearn: [
        'Formula-driven forecasting (Impressions, Clicks, Leads/Sales, Revenue, ROAS)',
        'Calculating Break-Even ROAS and Maximum Allowable CPL/CPA',
        'Running Learning Phase budget sufficiency checks (~50 weekly events)',
        'Presenting Conservative, Base, and Optimistic scenarios honestly',
      ],
      requiredTools: [
        { name: 'Google Sheets', cost: 'Free', url: 'https://sheets.google.com' },
      ],
      requiredResources: ['Average order value / customer LTV, gross margin %, and target budget from Assignment 1'],
      requiresLiveAccountOrBudget: 'No paid account required—Google Sheets calculator.',
      stepByStepInstructions: [
        'Create an Inputs block: Total Monthly Budget, Campaign Days (30), Avg. CPM assumption, Expected CTR (Link %), Landing Page/Form CVR %, Average Order/Customer Value, Gross Margin %.',
        'Create dynamic formula outputs: Daily Budget, Est. Impressions, Est. Link Clicks, CPC, Est. Conversions (Leads or Orders), CPL/CPA, Est. Revenue, ROAS, Net Profit after Ad Spend.',
        'Build 3 side-by-side scenario columns: Conservative (higher CPM, lower CVR), Base (realistic benchmark), Optimistic (strong creative/offer).',
        'Add a Funnel Split table allocating % of budget across Cold (TOF 70%), Warm (MOF 15%), and Hot (BOF 15%)—or consolidated structure if budget is small.',
        'Include a Learning Phase Check formula comparing Estimated Weekly Conversions per Ad Set against the 50/week stability benchmark.',
      ],
      expectedOutput:
        'An interactive, formula-powered Google Sheet Budget & Forecast Calculator with 3 scenarios and Break-Even math.',
      exampleOutput:
        'Base Case (₹45,000): CPM ₹150 → 300,000 Impr | CTR 1.4% → 4,200 Clicks (₹10.7 CPC) | CVR 4.5% → 189 Leads | CPL ₹238 | Weekly Leads/Ad Set: ~47 (Healthy learning!).',
      submissionRequirements: [
        'Live view-only Google Sheets link (preserving formulas) or XLSX file',
        'Short 3-sentence executive summary for the client',
      ],
      evaluationCriteria: [
        'All outputs driven dynamically by spreadsheet formulas (zero hard-coded totals)',
        'Realistic benchmark assumptions clearly labeled as estimates',
        'Break-Even CPL/CPA/ROAS calculated correctly from margins',
        'Thoughtful TOF/MOF/BOF budget split and Learning Phase note',
      ],
      evaluationChecklist: [
        'Inputs block cleanly separated from calculated outputs',
        'Conservative, Base, and Optimistic columns working dynamically',
        'Break-Even ROAS or Max Allowable CPL calculated',
        'TOF / MOF / BOF allocation sums to 100%',
        'Learning Phase weekly event check included',
      ],
      commonMistakes: [
        'Hard-coding calculated numbers instead of using formulas.',
        'Promising guaranteed results instead of labeled planning scenarios.',
        'Calculating ROAS profit without subtracting product/service delivery costs (ignoring margin).',
      ],
      estimatedHours: 1.0,
    },
    {
      id: 'a-m7-6',
      moduleId: 'mod-7',
      chapterId: 'm7-c5',
      title: 'Assignment 6: Lead Generation Campaign & Pixel/CAPI Tracking Plan',
      objective:
        'Design an end-to-end lead-capture workflow that balances conversion volume with lead quality, paired with a deduplicated Meta Pixel + Conversions API tracking specification and privacy/consent checklist.',
      businessScenario:
        'Your simulated client wants qualified leads—not empty rows in a spreadsheet. Build the exact form experience, automated follow-up SLA, and browser/server tracking spec your developer and sales team would implement.',
      skillsToLearn: [
        'Choosing Instant Form vs. Website Form vs. Click-to-WhatsApp',
        'Designing Higher Intent qualifying questions & Speed-to-Lead workflows',
        'Drafting deduplicated Pixel + CAPI event specifications (`event_id`)',
        'Applying privacy policy, opt-in consent, and data hashing standards',
      ],
      requiredTools: [
        { name: 'Google Docs or Sheets', cost: 'Free', url: 'https://docs.google.com' },
        { name: 'Meta Pixel Helper (Optional Browser Inspection)', cost: 'Free' },
      ],
      requiredResources: ['Offer details from Assignment 1'],
      requiresLiveAccountOrBudget: 'No live website modification, live Pixel installation, or ad spend required.',
      stepByStepInstructions: [
        'Select your Lead Capture Surface (Instant Form, Website Landing Page, or Click-to-WhatsApp) and explain why it fits your business price/trust level.',
        'Wireframe the exact user flow: Headline, Value bullets, 2 qualifying questions, contact fields, Thank-You confirmation screen + next step CTA.',
        'Create a Pixel + CAPI Tracking Spec table covering at least 4 events (`PageView`, `ViewContent`, `Lead`, `Schedule` or `Purchase`) with Trigger Rule, Source (Browser Pixel / Server CAPI), Parameters (`event_id`, value/currency if applicable), and Deduplication status.',
        'Define the Follow-Up SLA (e.g., instant WhatsApp/email confirmation + call within 15 minutes) and CRM lead stages (`New → Contacted → Qualified → Closed`).',
        'Complete a 4-item Privacy & Consent Checklist (cookie banner opt-in, Privacy Policy URL, hashed PII for CAPI/custom lists, minimal data fields).',
      ],
      expectedOutput:
        'A ready-to-handoff Lead Generation Blueprint covering form wireframe, Pixel+CAPI deduplication spec, CRM follow-up flow, and privacy compliance checklist.',
      exampleOutput:
        'Event: `Lead` | Trigger: Thank-you confirmation after validation | Sources: Pixel + CAPI | Deduplication Key: shared `event_id: "lead_{{uuid}}"` | Follow-Up: Instant auto-WhatsApp + 15-min call SLA.',
      submissionRequirements: [
        'Google Doc/Sheet link or exported PDF containing wireframe, tracking spec table, follow-up flow, and privacy checklist',
      ],
      evaluationCriteria: [
        'Qualifying questions realistically filter low-intent leads without crushing conversion rate',
        'Tracking spec triggers `Lead` only after validated submission (not on page load)',
        'Proper `event_id` deduplication explicitly defined between Pixel and CAPI',
        'Privacy/consent safeguards accurately addressed',
      ],
      evaluationChecklist: [
        'Lead capture surface chosen and justified',
        'Exact form copy + 2 qualifying questions + thank-you CTA written',
        'Pixel + CAPI tracking table includes 4+ events & `event_id` deduplication',
        'Speed-to-Lead follow-up SLA & CRM qualification stages mapped',
        'Privacy Policy & consent checklist completed',
      ],
      commonMistakes: [
        'Firing the `Lead` event on a landing page load instead of confirmation.',
        'Forgetting `event_id` when mapping dual Pixel + CAPI tracking.',
        'Asking 10 intrusive questions on a mobile Instant Form, causing high drop-off.',
      ],
      estimatedHours: 1.0,
    },
    {
      id: 'a-m7-7',
      moduleId: 'mod-7',
      chapterId: 'm7-c6',
      title: 'Final Deliverable: Meta Ads Sample Campaign Analysis & Optimization Deck',
      objective:
        'Deliver your portfolio-ready Module 7 capstone: assemble a cohesive Meta Ads Campaign dossier combining strategy, creatives, audiences, copy, budget forecast, tracking spec, and a diagnostic analysis of a simulated 14-day campaign dataset with a clean A/B test plan.',
      businessScenario:
        'Present your finished campaign package to the client/hiring manager. Included is a simulated 14-day performance report showing 1 winner, 1 fatigued/low-CTR audience, and 1 post-click bottleneck. Diagnose the numbers accurately, recommend next week’s budget reallocation, and propose one clean A/B experiment.',
      skillsToLearn: [
        'Computing and auditing full-funnel Meta KPIs (CPM, CTR Link, CPC, LPV Rate, CVR, CPL/CPA, ROAS, Frequency)',
        'Synthesizing upstream/post-click diagnoses into decisive action plans (Pause / Fix / Scale)',
        'Designing statistically disciplined single-variable A/B tests',
        'Packaging an end-to-end Meta Ads portfolio case study',
      ],
      requiredTools: [
        { name: 'Google Sheets', cost: 'Free', url: 'https://sheets.google.com' },
        { name: 'Google Slides / Canva / Docs', cost: 'Freemium', url: 'https://www.canva.com' },
      ],
      requiredResources: [
        'Outputs from Assignments 1–6 (Campaign Plan, 5 Creatives, Audience Matrix, Ad Copy, Budget Sheet, Tracking Spec)',
        'Sample 14-day 3-ad-set dataset from Chapter 6 Lesson 1 (or your own realistic simulated results)',
      ],
      requiresLiveAccountOrBudget: 'No paid account or real ad spend required—explicitly label case study as Simulated Portfolio Project.',
      stepByStepInstructions: [
        'Compile an Executive Portfolio Deck/Doc linking summaries of Assignments 1–6 (Goal, Ecosystem/Ad Library Insight, 3-Tier Structure, 5 Creative Previews, Audience Matrix, Copy Highlights, Budget Forecast, Lead/Tracking Spec).',
        'Build a 14-day Performance Analysis sheet calculating Frequency, CPM, CTR (Link), CPC, LPV Rate, CVR, CPL (or CPA/ROAS) for all 3 ad sets using live formulas.',
        'Diagnose the exact bottleneck for each ad set (Winner → Scale +15–25% steadily; High Freq/Low CTR → Pause/Refresh Creative; Strong CTR/Low LPV Rate → Fix Landing Page Speed).',
        'Create a Budget Reallocation table showing Before vs. After weekly spend and projected conversion gain.',
        'Design 1 formal single-variable A/B Test Card (Hypothesis, Variable, Control vs. Variant, Primary Metric, Duration, Budget, Decision Rule).',
        'Add a transparent "Simulated Project Disclaimer" and a 3-bullet "What I Learned / Next 30-Day Roadmap" closing slide.',
      ],
      expectedOutput:
        'A portfolio-ready Meta Ads Campaign Case Study combining strategy, 5 visuals, copy, tracking, dynamic KPI performance sheet, optimization recommendations, and an A/B test card.',
      exampleOutput:
        'Slide 1: Campaign Overview | Slides 2–5: Strategy, Audiences, 5 Ads & Copy | Slide 6: Budget & Tracking | Slide 7: 14-Day Diagnostic Sheet (Ad Set 1 CPL ₹192 ✅, Ad Set 2 ₹476 ❌, Ad Set 3 LPV 56% ⚠️) | Slide 8: Reallocation & A/B Test Plan.',
      submissionRequirements: [
        'Portfolio-ready PDF/Deck or Docs+Sheets links',
        'Live formula sheet verifying all KPI calculations',
        'Clearly labeled as "Simulated Meta Ads Campaign Case Study"',
      ],
      evaluationCriteria: [
        'Complete end-to-end integration of strategy, creative, targeting, copy, budget, and tracking',
        '100% accurate KPI formulas and bottleneck diagnosis (no confusion between CTR vs. LPV Rate)',
        'Disciplined scaling/pause decisions aligned to target CPL/CPA and Learning Phase',
        'Clean single-variable A/B test design with clear decision criteria',
      ],
      evaluationChecklist: [
        'Assignments 1–6 summarized cohesively in one portfolio deliverable',
        'All KPI formulas verified (CPM, CTR Link, CPC, LPV Rate, CVR, CPL/CPA, Frequency)',
        'Specific Pause / Fix / Scale recommendation written for every ad set',
        'Reallocation table demonstrates realistic conversion improvement',
        'Single-variable A/B test card fully specified',
        'Project clearly labeled as Simulated',
      ],
      commonMistakes: [
        'Blaming the ad creative when the real leak is a 56% Landing Page View Rate.',
        'Recommending 5× overnight budget increases on the winning ad set.',
        'Mixing multiple changed variables inside the A/B test proposal.',
      ],
      isFinalDeliverable: true,
      estimatedHours: 1.5,
    },
  ],
  examQuestionIds: ['q-m7-1', 'q-m7-2', 'q-m7-3', 'q-m7-4', 'q-m7-5'],
};
