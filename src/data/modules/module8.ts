import { Module } from '../../types/lms';
import { buildLesson, buildSixCategoryQA } from '../contentHelpers';

export const module8: Module = {
  id: 'mod-8',
  number: 8,
  code: 'MOD-08',
  title: 'Google Analytics 4 + Search Console + Marketing Analytics',
  shortTitle: 'GA4 & Analytics',
  description:
    'Master data-driven decision-making with Google Analytics 4 (GA4), Google Search Console (GSC), UTM campaign tracking, Google Sheets, and Looker Studio. Learn to move from raw clicks and events to actionable KPIs, clean attribution, executive dashboards, and measurable marketing optimization using free Google tools and the official GA4 Demo Property.',
  durationHours: 12,
  theoryHours: 3,
  practicalHours: 9,
  difficulty: 'intermediate',
  skillKey: 'analytics',
  finalDeliverableTitle: 'Marketing Analytics Report',
  accentColor: '#0891b2',
  tools: [
    {
      name: 'Google Analytics 4 Demo Property',
      cost: 'Free',
      note: 'Practice live reporting on Google Merchandise Store and Flood-It! real ecommerce and app datasets without needing your own traffic.',
    },
    {
      name: 'Google Search Console',
      cost: 'Free',
      note: 'Analyze organic Google Search queries, clicks, impressions, CTR, average position, and indexing diagnostics.',
    },
    {
      name: 'Google Looker Studio',
      cost: 'Free',
      note: 'Build interactive, shareable marketing dashboards connecting GA4, Search Console, and Google Sheets.',
    },
    {
      name: 'Google Sheets',
      cost: 'Free',
      note: 'Create standardized UTM builders, clean exported CSVs, calculate KPIs, and structure reporting tables.',
    },
  ],
  chapters: [
    // =========================================================================
    // CHAPTER 1: Marketing Analytics & Data-Driven Mindset
    // =========================================================================
    {
      id: 'm8-c1',
      moduleId: 'mod-8',
      number: 1,
      title: 'Marketing Analytics & Data-Driven Mindset',
      description:
        'Build the analytical foundation required before opening any reporting tool: analytics fundamentals, separating vanity metrics from business KPIs, and running a repeatable data-driven marketing loop.',
      estimatedHours: 1.5,
      topicsCovered: [
        'Analytics Fundamentals',
        'Data-Driven Marketing',
        'Marketing KPIs',
      ],
      lessons: [
        buildLesson({
          id: 'm8-c1-l1',
          moduleId: 'mod-8',
          chapterId: 'm8-c1',
          title: 'Analytics Fundamentals, Data-Driven Marketing & KPIs',
          durationMinutes: 90,
          level: 'beginner',
          introduction:
            'Every marketing dollar, blog post, email, and ad impression generates behavioral exhaust. Without marketing analytics, teams rely on loudest-voice opinions (HiPPO syndrome) instead of customer evidence. In this foundational lesson, you will learn how analytics converts raw digital interactions into prioritized revenue decisions and how to design a clean KPI hierarchy that aligns marketers with founders and CFOs.',
          learningObjectives: [
            'Explain the four stages of marketing analytics: descriptive, diagnostic, predictive, and prescriptive.',
            'Differentiate vanity metrics, diagnostic metrics, and business-outcome KPIs.',
            'Build a Measurement Plan linking business objectives, strategies, KPIs, and dimensions.',
            'Calculate core acquisition, engagement, conversion, and revenue KPIs in Google Sheets.',
          ],
          meaningAndDefinition:
            'Marketing analytics is the practice of collecting, organizing, measuring, and interpreting customer and campaign data across digital touchpoints to evaluate performance and guide future budget, creative, and channel decisions. Data-driven marketing operationalizes this by turning hypotheses into measurable experiments rather than one-off guesses.',
          detailedExplanation: [
            'Begin with the business question, never with the dashboard. Opening GA4 without a question produces aimless scrolling through charts. Strong analysts always write down the decision at stake first—for example, "Should we shift 20% of our paid social budget into organic SEO content or Google Search ads next quarter?"',
            'Metrics exist in a hierarchy. At the bottom are raw counts and vanity metrics (page views, social likes, raw impressions). In the middle are diagnostic rate metrics (CTR, engagement rate, scroll depth, add-to-cart rate) that explain WHY performance moved. At the top are North Star and business KPIs (qualified leads, customer acquisition cost, ROAS, pipeline revenue, retention rate) tied directly to profit or growth.',
            'Data-driven marketing operates as a continuous five-step loop: Measure (capture accurate events and UTMs) → Analyze (segment to find drivers and anomalies) → Hypothesize (form a testable explanation) → Experiment/Optimize (ship a focused change) → Validate (compare pre/post or A/B results).',
            'Context gives numbers meaning. Saying "We got 4,200 sessions" is meaningless without a benchmark: compared to last month (MoM), same month last year (YoY), target forecast, or channel average. Always pair absolute volume (e.g., sessions) with efficiency/quality rates (e.g., key event rate, revenue per session).',
          ],
          importantTerminology: [
            {
              term: 'KPI (Key Performance Indicator)',
              definition: 'A quantifiable metric directly tied to a critical business objective and assigned a target and timeframe.',
              example: 'Increase organic demo requests from 40/month to 65/month in Q2.',
            },
            {
              term: 'Vanity Metric',
              definition: 'A surface-level number that looks impressive in a slide deck but does not reliably correlate with revenue, leads, or retention.',
              example: '100,000 homepage impressions with zero qualified sign-ups.',
            },
            {
              term: 'Dimension vs. Metric',
              definition: 'A dimension is a descriptive category (text attribute like Channel, Country, or Page Path); a metric is a quantitative measurement (number like Sessions, Revenue, or Engagement Rate).',
              example: 'In "Organic Search generated 1,200 sessions", Organic Search is the dimension and 1,200 sessions is the metric.',
            },
            {
              term: 'Benchmark',
              definition: 'A reference point—historical, target, or industry—used to judge whether a metric is strong, weak, or normal.',
              example: 'Compare November checkout conversion rate against last November to account for seasonality.',
            },
            {
              term: 'Measurement Plan',
              definition: 'A structured document mapping Business Objectives → Marketing Tactics → KPIs → Required GA4 Events & Targets before tracking begins.',
              example: 'A 1-page Google Sheet signed off by marketing and leadership prior to launching a new product.',
            },
          ],
          howItWorks: [
            'Define 1–3 business objectives (e.g., generate qualified B2B leads, grow ecommerce net revenue, improve trial-to-paid conversion).',
            'Map each objective to macro conversions (primary revenue/lead events) and micro conversions (intent signals like pricing-page view, PDF download, or add-to-cart).',
            'Assign each KPI a formula, data source (GA4, GSC, CRM, ad platform), comparison period, owner, and target.',
            'Instrument clean tracking (GA4 events + UTM tags) so dimensions accurately break down performance by channel, device, and landing page.',
            'Review KPIs on a fixed cadence: weekly tactical checks, monthly channel performance reviews, and quarterly strategic attribution reviews.',
          ],
          whyBusinessesUseIt: [
            'Prevents wasted ad spend by quickly exposing high-traffic, low-converting campaigns.',
            'Replaces subjective debates between creative, sales, and leadership with shared evidence.',
            'Surfaces hidden growth levers (such as a single high-converting blog post or mobile checkout drop-off).',
            'Enables defensible ROI reporting so marketing budgets are protected and expanded.',
          ],
          typesAndCategories: [
            {
              name: 'Descriptive Analytics',
              description: 'Answers "What happened?" using historical counts, totals, and trend charts.',
              example: 'Monthly organic traffic rose 18% from 12,000 to 14,160 sessions.',
            },
            {
              name: 'Diagnostic Analytics',
              description: 'Answers "Why did it happen?" via segmentation, comparisons, and funnel inspection.',
              example: 'Organic traffic rose because 3 buying-guide articles jumped from position 8 to position 3 on desktop.',
            },
            {
              name: 'Predictive Analytics',
              description: 'Answers "What is likely to happen next?" using trends, seasonality, or GA4 predictive audiences.',
              example: 'Forecasting holiday revenue or identifying likely 7-day purchasers.',
            },
            {
              name: 'Prescriptive Analytics',
              description: 'Answers "What should we do?" by translating insights into prioritized actions and budget shifts.',
              example: 'Reallocating $2,000/month from broad display ads to high-intent search terms with 3.8x ROAS.',
            },
          ],
          realWorldExamples: [
            {
              brandOrScenario: 'B2B SaaS Demo Funnel Reset',
              context: 'A SaaS team celebrated 40% blog traffic growth for six months, yet SQL pipeline stayed flat.',
              outcome: 'By replacing page-view KPIs with "Pricing Page Rate" and "Demo Key Event Rate by Landing Page", they discovered 72% of traffic came from top-of-funnel student queries. Shifting content to comparison keywords lifted SQLs by 31% in 90 days.',
              isSimulated: true,
            },
            {
              brandOrScenario: 'DTC Apparel Margin Focus',
              context: 'An online clothing store focused solely on Revenue and ROAS, ignoring heavy coupon discounts.',
              outcome: 'Adding Average Order Value (AOV) and Gross Margin Contribution per channel revealed email bundles outperformed paid social discount ads on actual profit.',
              isSimulated: true,
            },
          ],
          professionalUseCases: [
            'Drafting a Measurement Plan during client onboarding at a digital marketing agency.',
            'Running weekly executive scorecards showing only the 5–7 KPIs leadership cares about.',
            'Diagnosing a sudden revenue dip by walking from Impressions → Clicks → Sessions → Add to Cart → Purchase.',
          ],
          toolsRequired: [
            { name: 'Google Sheets', cost: 'Free', purpose: 'Build Measurement Plans, KPI trackers, and formula calculators.' },
            { name: 'Google Analytics 4 Demo Property', cost: 'Free', purpose: 'Explore live dimensions, metrics, and ecommerce funnel KPIs.' },
            { name: 'Google Search Console', cost: 'Free', purpose: 'Supply organic visibility KPIs (clicks, impressions, CTR, position).' },
          ],
          toolTutorials: [
            {
              toolName: 'Google Sheets',
              costType: 'Free',
              requiresLiveAccount: false,
              steps: [
                'Create a new Google Sheet titled "Module 8 - Marketing Measurement Plan & KPI Matrix".',
                'Add columns: Business Objective | Tactic/Channel | Macro/Micro Goal | KPI Name | Formula | Data Source | Current Baseline | Target | Review Cadence.',
                'Add a second tab named "KPI Calculator" with sample rows: Ad Spend, Impressions, Clicks, Sessions, Engaged Sessions, Key Events, Purchases, Revenue.',
                'Enter live formulas: CTR = Clicks/Impressions, CPC = Ad Spend/Clicks, Engagement Rate = Engaged Sessions/Sessions, Conversion Rate = Purchases/Sessions, AOV = Revenue/Purchases, CPA = Ad Spend/Purchases, ROAS = Revenue/Ad Spend.',
                'Apply percentage and currency formatting and freeze the header row for clean readability.',
              ],
              outputPreview: 'A dynamic KPI calculator where changing spend, clicks, or conversion rate instantly updates CPA, AOV, and ROAS.',
            },
          ],
          practicalDemonstration: {
            title: 'From Vanity Metric to Executive KPI Narrative',
            scenario: 'An ecommerce skincare store runs two campaigns in June: Paid Social Video and Non-Brand Search.',
            steps: [
              'List raw data: Paid Social = $3,000 spend, 180,000 impressions, 1,500 clicks, 18 purchases, $1,620 revenue. Search = $3,000 spend, 22,000 impressions, 1,100 clicks, 55 purchases, $4,950 revenue.',
              'Calculate CTR: Paid Social = 0.83%, Search = 5.00%.',
              'Calculate Conversion Rate: Paid Social = 1.20%, Search = 5.00%.',
              'Calculate CPA and ROAS: Paid Social CPA = $166.67 (0.54x ROAS); Search CPA = $54.55 (1.65x ROAS).',
              'Compare context: Paid Social drove 8x more impressions (vanity metric) but 3x less revenue.',
            ],
            sampleOutput:
              'Decision: Do NOT judge Paid Social by impressions. Pause bottom-performing prospecting videos and test retargeting warm Search visitors; shift 40% of spend to high-intent Non-Brand Search while monitoring incremental ROAS over 30 days.',
            note: 'Also verify view-through/assisted contribution before fully killing upper-funnel channels.',
          },
          handsOnAssignment: {
            title: 'Build Your First Marketing Measurement Plan',
            instructions: [
              'Pick a business model (ecommerce store, local clinic, or B2B SaaS).',
              'Write 2 clear business objectives in Google Sheets.',
              'For each objective, map 2 macro KPIs, 2 micro/diagnostic metrics, and 2 dimensions you will segment by.',
              'Add formulas and mark which tool (GA4, GSC, or Ad Platform) supplies each metric.',
            ],
            deliverable: 'A 1-tab Google Sheet Measurement Plan with at least 8 mapped metrics.',
            estimatedMinutes: 30,
          },
          expectedPracticalOutput:
            'A structured Measurement Plan separating business-outcome KPIs from diagnostic indicators, complete with exact formulas, source tools, targets, and review cadence.',
          commonMistakes: [
            'Tracking 40+ metrics on one report with no single North Star or target.',
            'Reporting raw numbers without period-over-period (MoM/YoY) context.',
            'Mixing up dimensions and metrics when building tables or dashboards.',
            'Measuring only last-click sales while completely ignoring upper-funnel awareness indicators.',
          ],
          bestPractices: [
            'Keep executive dashboards to 5–8 KPIs tied directly to revenue, leads, or retention.',
            'Document definitions once inside a shared Measurement Plan so every teammate defines "lead" and "conversion" identically.',
            'Pair volume metrics (sessions, clicks) with quality/efficiency rates (conversion rate, CPA, AOV).',
          ],
          interviewQuestions: [
            {
              question: 'What is the difference between a vanity metric and a KPI?',
              sampleAnswer: 'A KPI is directly tied to a business outcome with a target and owner (e.g., Cost per Qualified Lead or ROAS). A vanity metric shows surface activity—like raw impressions or social likes—that may increase even while revenue stays flat.',
            },
            {
              question: 'Explain the difference between a dimension and a metric with a marketing example.',
              sampleAnswer: 'A dimension is a qualitative attribute you group data by (e.g., Session default channel group, Device category, Landing page). A metric is the numeric value measured for that group (e.g., Sessions, Key events, Total revenue).',
            },
          ],
          faqs: [
            {
              question: 'Are page views and impressions always useless?',
              answer: 'No. They are useful diagnostic context for awareness campaigns or editorial reach, as long as they are not presented as proof of business success on their own.',
            },
            {
              question: 'Which timeframe comparison is best for marketing reports?',
              answer: 'Use Month-over-Month (MoM) for short-term momentum and Year-over-Year (YoY) whenever your industry has seasonal spikes like holidays, tax season, or back-to-school.',
            },
          ],
          lessonSummary:
            'Great marketing analytics starts with a clear business question, a compact KPI hierarchy, and contextual benchmarks. Before touching GA4 or Search Console, define what success looks like, how each metric is calculated, and what decision will change when a number moves.',
          quickFormulas: [
            { name: 'Click-Through Rate (CTR)', formula: '(Clicks ÷ Impressions) × 100', note: 'Measures ad or SERP message relevance.' },
            { name: 'Conversion Rate (CVR)', formula: '(Key Events ÷ Sessions) × 100', note: 'Can also be computed per user.' },
            { name: 'Cost Per Acquisition (CPA)', formula: 'Total Ad Spend ÷ Total Conversions', note: 'Compare against customer LTV.' },
            { name: 'ROAS', formula: 'Attributed Revenue ÷ Ad Spend', note: '3.0x means $3 revenue per $1 spent (not net profit).' },
            { name: 'Average Order Value (AOV)', formula: 'Total Revenue ÷ Total Purchases', note: 'Core ecommerce lever alongside traffic and CVR.' },
          ],
          qaItems: buildSixCategoryQA('m8-c1', 'analytics-fundamentals', {
            basic: {
              q: 'What are the four main types of marketing analytics?',
              a: 'Descriptive, diagnostic, predictive, and prescriptive analytics.',
              ex: 'They progress from reporting what happened, to explaining why it happened, forecasting what happens next, and recommending concrete actions.',
              rw: 'An ecommerce team notices revenue fell (descriptive), finds mobile checkout errors (diagnostic), projects lost Q4 sales (predictive), and prioritizes the bug fix immediately (prescriptive).',
              why: 'Moving up this ladder shifts a marketer from a passive report builder to a strategic growth driver.',
            },
            intermediate: {
              q: 'Why should volume metrics always be paired with rate metrics?',
              a: 'Because volume alone hides efficiency and quality changes.',
              ex: 'Traffic can double while revenue stays flat if low-intent visitors halve your conversion rate.',
              rw: 'A campaign jumping from 1,000 to 5,000 sessions looks great until you notice engagement rate dropped from 62% to 18% and CPA doubled.',
              why: 'Pairing volume and rate reveals whether growth is profitable and scalable.',
            },
            advanced: {
              q: 'How do you handle a stakeholder who insists on reporting raw impressions as the primary campaign KPI?',
              a: 'Agree to include impressions as a reach/diagnostic line item, while anchoring the executive summary on outcome KPIs like incremental revenue, qualified leads, or cost per engaged session.',
              ex: 'Align reporting with funnel stage: impressions indicate awareness delivery, not business profitability.',
              rw: 'For a brand launch, report Reach/Frequency alongside branded search lift and direct site engagement so awareness is evaluated accurately.',
              why: 'Reframing rather than dismissing builds trust and keeps budget decisions tied to real value.',
            },
            scenario: {
              q: 'Your store’s monthly revenue rose 20%, ad spend rose 50%, and sessions rose 25%. Is marketing healthier?',
              a: 'No—efficiency declined because ad spend grew faster than revenue, lowering ROAS and raising CPA.',
              ex: 'Growth without efficiency analysis creates margin erosion. Compute marginal ROAS and check AOV and CVR before scaling further.',
              rw: 'Scaling spend from $10k to $15k while revenue only rises from $40k to $48k yields just $8k incremental revenue on $5k extra spend (1.6x marginal ROAS vs. 4.0x baseline).',
              why: 'Healthy growth tracks profitability and incremental return, not top-line revenue alone.',
            },
            interview: {
              q: 'Walk me through how you build a Measurement Plan for a new client.',
              a: 'Start with business goals, translate them into macro and micro conversions, select KPIs with formulas and benchmarks, map required GA4 events and UTM standards, and agree on review cadence.',
              ex: 'This guarantees every tracked event serves a specific business question before implementation begins.',
              rw: 'For a dental group, the plan maps "New Patients" → "Book Appointment" (macro) and "Click-to-Call / Insurance Page View" (micro), segmented by channel and clinic location.',
              why: 'Interviewers want to see business-first thinking before tool jargon.',
            },
            faq: {
              q: 'Is ROAS the same as ROI?',
              a: 'No. ROAS measures gross revenue per dollar of ad spend; ROI subtracts all costs (COGS, shipping, labor, agency fees, ad spend) to measure net profit return.',
              ex: 'A 2.5x ROAS can actually lose money on a low-margin product with 30% gross margin.',
              rw: 'On a $100 product costing $60 to make and ship, you need at least 2.5x ROAS just to break even on ad spend.',
              why: 'Confusing ROAS with ROI leads to scaling unprofitable campaigns.',
            },
          }),
          quickQuizIds: ['q-m8-1'],
        }),
      ],
    },

    // =========================================================================
    // CHAPTER 2: GA4 Setup, Data Streams & Events
    // =========================================================================
    {
      id: 'm8-c2',
      moduleId: 'mod-8',
      number: 2,
      title: 'GA4 Setup, Data Streams & Events',
      description:
        'Understand how Google Analytics 4 is architected from the ground up: account and property hierarchy, web/app data streams, the event-based data model, enhanced measurement, and marking Key Events (Conversions).',
      estimatedHours: 2,
      topicsCovered: [
        'Intro to GA4',
        'Account & Property Setup',
        'Data Streams',
        'Events & Parameters',
        'Key Events & Conversions',
      ],
      lessons: [
        buildLesson({
          id: 'm8-c2-l1',
          moduleId: 'mod-8',
          chapterId: 'm8-c2',
          title: 'GA4 Architecture: Accounts, Properties, Data Streams & Events',
          durationMinutes: 120,
          level: 'intermediate',
          introduction:
            'Google Analytics 4 (GA4) replaced Universal Analytics in July 2023 with a completely redesigned, privacy-ready, event-based data model. Instead of juggling separate properties for websites and mobile apps or relying on hit types like pageviews vs. events, GA4 unifies every user interaction as an Event carrying descriptive Parameters. In this lesson, you will learn how to structure accounts, configure web data streams, verify events in DebugView, and mark Key Events accurately.',
          learningObjectives: [
            'Explain the difference between GA4’s event-based model and legacy session-based Universal Analytics.',
            'Design a clean hierarchy of Account → Property → Data Streams (Web, iOS, Android).',
            'Distinguish the four event types: Automatically Collected, Enhanced Measurement, Recommended, and Custom events.',
            'Clarify the difference between GA4 Key Events and Google Ads Conversions.',
          ],
          meaningAndDefinition:
            'Google Analytics 4 (GA4) is Google’s free cross-platform analytics platform that tracks user journeys across websites and mobile apps using an event-based data model, built-in machine learning modeling, and customizable reporting. Every interaction—loading a page, scrolling 90%, clicking a link, or completing a purchase—is recorded as an event with contextual key-value parameters.',
          detailedExplanation: [
            'GA4 Account Hierarchy has three clean layers: Account (organization or client level) → Property (a single brand/product dataset containing your reports, users, and integrations) → Data Stream (an individual source sending data into that property, such as Web, iOS app, or Android app). Most small businesses need 1 Account, 1 Property, and 1 Web Data Stream.',
            'A Web Data Stream generates a Measurement ID formatted as `G-XXXXXXXXXX`. You install it via Google Tag Manager (GTM, recommended for scalability) or directly in your CMS/theme head tag (gtag.js). Always check "Enhanced measurement" inside the Web Stream—with one toggle it automatically tracks page views, scrolls (90% depth), outbound clicks, site search, video engagement, file downloads, and form interactions.',
            'Everything is an event, enriched by parameters. For example, a `page_view` event sends parameters like `page_location`, `page_title`, and `page_referrer`. A `purchase` event sends `currency`, `value`, `transaction_id`, and an `items` array. To see custom event parameters inside standard GA4 reports or Explorations, you must register them as Custom Dimensions (or Custom Metrics) in Admin → Custom definitions.',
            'Understanding Key Events vs. Conversions is essential for modern GA4 interviews and audits: Google renamed GA4 "Conversions" to "Key Events" so analytics teams can star important on-site actions (e.g., `generate_lead`, `purchase`, `sign_up`) separately from Google Ads. A Key Event only becomes a "Conversion" inside Google Ads reporting when you link the two accounts and import that key event as an ad bidding goal.',
          ],
          importantTerminology: [
            {
              term: 'Data Stream',
              definition: 'A live connection sending interaction data from a specific platform (Web, iOS, or Android) into a single GA4 property.',
              example: 'Your company website connects through a Web Data Stream with Measurement ID G-ABC1234567.',
            },
            {
              term: 'Measurement ID',
              definition: 'The unique identifier (G-XXXXXXXXXX) assigned to a Web Data Stream to route website hits to the correct GA4 property.',
              example: 'Pasted into the Google Tag inside Google Tag Manager or your Shopify Google & YouTube app.',
            },
            {
              term: 'Enhanced Measurement',
              definition: 'No-code GA4 setting on Web Data Streams that auto-tracks scrolls, outbound clicks, site search, video plays, downloads, and form events.',
              example: 'Tracks `file_download` whenever a visitor clicks a `.pdf` brochure link without writing custom JavaScript.',
            },
            {
              term: 'Event Parameter',
              definition: 'A key-value pair attached to an event that supplies extra context about the interaction.',
              example: 'For `file_download`, parameters include `file_name` ("pricing-guide.pdf") and `file_extension` ("pdf").',
            },
            {
              term: 'Key Event (formerly Conversion)',
              definition: 'Any GA4 event flagged as important to your business outcome (lead, purchase, signup, booking). Exported into Google Ads, it is counted as a Conversion.',
              example: 'Toggling `generate_lead` ON under Admin → Events marks it as a Key Event.',
            },
            {
              term: 'Data Retention',
              definition: 'How long GA4 stores granular event-level data for custom Explorations (default is 2 months; always change to 14 months for free accounts).',
              example: 'Set to 14 months under Admin → Data collection and modification → Data retention.',
            },
          ],
          howItWorks: [
            'Create an Account → Property (choose correct currency & reporting time zone—this affects daily revenue cutoffs).',
            'Add a Web Data Stream with your canonical HTTPS URL and turn on Enhanced Measurement.',
            'Deploy the Google Tag (`G-XXXXXXXXXX`) via Google Tag Manager or CMS integration.',
            'Configure Internal Traffic filtering (exclude office/agency IPs) and verify Unwanted Referrals (e.g., PayPal, Stripe checkout domains so payment gateways don’t steal attribution).',
            'Fire test actions and verify every event and parameter live in Admin → DebugView.',
            'Mark your 1–4 highest-value business events as Key Events and change Data Retention from 2 months to 14 months.',
          ],
          whyBusinessesUseIt: [
            'Free, enterprise-grade web + app measurement under one roof.',
            'Flexible event tracking that adapts to modern SPAs, quizzes, videos, and ecommerce checkouts.',
            'Native integration with Google Ads, Search Console, BigQuery (free daily export), and Looker Studio.',
            'Built-in privacy controls (Consent Mode v2 compatibility, no raw IP storage).',
          ],
          typesAndCategories: [
            {
              name: 'Automatically Collected Events',
              description: 'Captured immediately upon installing GA4 with zero configuration.',
              example: '`first_visit`, `session_start`, `user_engagement`, `page_view`.',
            },
            {
              name: 'Enhanced Measurement Events',
              description: 'Toggle-enabled web interactions inside your Web Data Stream settings.',
              example: '`scroll`, `click` (outbound), `view_search_results`, `file_download`, `video_start`, `form_submit`.',
            },
            {
              name: 'Recommended Events',
              description: 'Google-standardized event names and parameters that unlock native reports and predictive metrics.',
              example: '`view_item`, `add_to_cart`, `begin_checkout`, `purchase`, `generate_lead`, `sign_up`, `login`.',
            },
            {
              name: 'Custom Events',
              description: 'Business-specific snake_case events you create via GTM or GA4 "Create event" rules when no recommended event fits.',
              example: '`pricing_calculator_used`, `whatsapp_button_click`, `book_demo_step_2`.',
            },
          ],
          realWorldExamples: [
            {
              brandOrScenario: 'Google Merchandise Store (GA4 Demo Property)',
              context: 'Google’s official live ecommerce demo property runs GA4 with full recommended ecommerce events.',
              outcome: 'Learners can inspect real `view_item`, `add_to_cart`, `begin_checkout`, and `purchase` events and revenue metrics with zero setup risk.',
            },
            {
              brandOrScenario: 'Fixing Self-Referral / Payment Gateway Attribution Bug',
              context: 'A Shopify/custom store saw `paypal.com / referral` as its #1 revenue channel.',
              outcome: 'Adding `paypal.com` to "List unwanted referrals" inside the Web Data Stream restored true credit to Organic Search and Paid Social campaigns.',
              isSimulated: true,
            },
          ],
          professionalUseCases: [
            'Auditing new client GA4 properties for missing 14-month retention, duplicate page_view tags, or missing unwanted referral exclusions.',
            'Designing a clean snake_case Event Tracking Plan before handing specs to a web developer.',
            'Validating form submission and thank-you-page Key Events in DebugView before launching paid ad campaigns.',
          ],
          toolsRequired: [
            { name: 'Google Analytics 4 Demo Property', cost: 'Free', purpose: 'Inspect Admin settings concepts, event lists, and live ecommerce data.' },
            { name: 'Google Sheets', cost: 'Free', purpose: 'Document your GA4 Event Naming & Parameter Tracking Plan.' },
          ],
          toolTutorials: [
            {
              toolName: 'Google Analytics 4 Demo Property',
              costType: 'Free',
              requiresLiveAccount: false,
              steps: [
                'Search "Google Analytics demo account" and click "Access Demo Account" → select "GA4 - Google Merchandise Store" (requires any free Google login; zero website needed).',
                'Navigate to Reports → Engagement → Events to inspect automatically collected and recommended events.',
                'Click any event (such as `purchase` or `add_to_cart`) to inspect event count, total users, count per user, and total revenue.',
                'Note the `Key events` indicator column and check which actions drive actual business value vs. navigation noise.',
                'Click into Admin (bottom-left gear icon) to observe Account/Property structure, Data Retention, and Custom Definitions (read-only in demo mode).',
              ],
              outputPreview: 'A full inventory of live GA4 events, volumes, user reach, and Key Event flags from the Google Merchandise Store.',
            },
          ],
          practicalDemonstration: {
            title: 'Creating a Clean GA4 Event Spec & Key Event Rules',
            scenario: 'A B2B consulting site wants to track PDF case study downloads, pricing page visits, WhatsApp clicks, and Contact Form submissions.',
            steps: [
              'Check Enhanced Measurement first: `file_download` already captures PDF downloads—no custom code needed.',
              'Map "Contact Form Thank You Page" (`/thank-you`) using GA4 "Create event" rule: match `event_name = page_view` AND `page_location contains /thank-you` → emit recommended event `generate_lead`.',
              'Map "WhatsApp Click" via GTM click trigger → custom snake_case event `whatsapp_click` with parameter `link_placement` (`header` / `footer` / `hero`).',
              'Register `link_placement` as an Event-scoped Custom Dimension so it appears in reports.',
              'Mark `generate_lead` and `whatsapp_click` as Key Events. Do NOT mark `scroll` or `page_view` as Key Events.',
            ],
            sampleOutput:
              'Event Spec: 1 Enhanced (`file_download`), 1 Recommended Key Event (`generate_lead`), 1 Custom Key Event (`whatsapp_click` + param `link_placement`). Clean, minimal, zero duplicate counting.',
          },
          handsOnAssignment: {
            title: 'Audit Events inside the GA4 Demo Property',
            instructions: [
              'Open the GA4 Google Merchandise Store Demo Property.',
              'Go to Reports → Engagement → Events for the last 28 days.',
              'Record the top 10 events by Event Count, plus Total Users and Event Count per User.',
              'Classify each event as Automatic, Enhanced Measurement, Recommended, or Custom, and propose which 3 events should be Key Events.',
            ],
            deliverable: 'A formatted 10-row Event Audit table in Google Sheets with classifications and rationale.',
            estimatedMinutes: 35,
          },
          expectedPracticalOutput:
            'A categorized event audit distinguishing background behavioral signals from true macro Key Events, plus concrete configuration recommendations (14-month retention, referral exclusions).',
          commonMistakes: [
            'Leaving Data Retention at the default 2 months, permanently losing older Exploration data.',
            'Installing the GA4 Google Tag twice (e.g., once in theme code and once in GTM), doubling page views and inflating engagement.',
            'Marking low-intent events like `page_view`, `scroll`, or `session_start` as Key Events, destroying conversion rate accuracy.',
            'Forgetting to register custom event parameters as Custom Dimensions, wondering why they never show up in reports.',
          ],
          bestPractices: [
            'Always use `snake_case` naming (e.g., `book_demo_submit`) and follow Google’s Recommended Event names whenever possible.',
            'Test every new tag using Tag Assistant + GA4 DebugView before publishing.',
            'Check the counting method for Key Events: use "Once per event" for ecommerce `purchase` and "Once per session" for lead forms like `generate_lead` to avoid accidental refreshes inflating leads.',
            'Add payment processors (Stripe, PayPal, Razorpay) to "List unwanted referrals".',
          ],
          interviewQuestions: [
            {
              question: 'How does GA4 differ from Universal Analytics in its data model?',
              sampleAnswer: 'Universal Analytics used a session- and hit-based model with rigid categories (Pageview, Event, Transaction). GA4 uses a flexible, unified event-based model where every interaction is an event with key-value parameters across both web and app streams.',
            },
            {
              question: 'What is the difference between a Key Event and a Conversion in GA4?',
              sampleAnswer: 'A Key Event is any important business action flagged inside GA4 (like `purchase` or `generate_lead`). When GA4 is linked to Google Ads, imported Key Events are labeled and used as Conversions for ad reporting and Smart Bidding.',
            },
          ],
          faqs: [
            {
              question: 'Do I need coding knowledge to set up GA4?',
              answer: 'No. Basic installation and Enhanced Measurement require zero code via WordPress/Shopify integrations or Google Tag Manager. You only need developer help for advanced custom dataLayer pushes like full ecommerce item arrays.',
            },
            {
              question: 'Why does my DebugView show nothing when I click around my website?',
              answer: 'DebugView only displays traffic with debug mode enabled—either through the Google Tag Assistant preview window, the GA Debugger Chrome extension, or the `debug_mode: true` event parameter.',
            },
          ],
          lessonSummary:
            'A trustworthy analytics system starts with clean GA4 plumbing: a single property, properly tagged Web/App data streams, Enhanced Measurement, 14-month data retention, payment-gateway referral exclusions, DebugView verification, and disciplined Key Event selection.',
          quickFormulas: [
            { name: 'Events per Session', formula: 'Total Event Count ÷ Total Sessions', note: 'Measures interaction density.' },
            { name: 'Session Key Event Rate', formula: 'Sessions with Key Event ÷ Total Sessions', note: 'Preferred over Event Count ÷ Sessions when users trigger multiple events.' },
          ],
          qaItems: buildSixCategoryQA('m8-c2', 'ga4-setup-events', {
            basic: {
              q: 'What is the format of a GA4 Web Data Stream Measurement ID?',
              a: 'It starts with `G-` followed by alphanumeric characters (e.g., `G-XXXXXXXXXX`).',
              ex: 'This replaced Universal Analytics Tracking IDs (`UA-XXXXX-Y`).',
              rw: 'When connecting GA4 in Shopify or Google Tag Manager, you paste the `G-` ID from Admin → Data Streams.',
              why: 'Mixing up old UA IDs with GA4 Measurement IDs prevents data from recording.',
            },
            intermediate: {
              q: 'Why should you change a lead-form Key Event counting method to "Once per session"?',
              a: 'To prevent a user who refreshes the Thank You page or submits twice in one visit from inflating lead counts.',
              ex: 'GA4 defaults to "Once per event", which is right for ecommerce `purchase` but can overcount lead forms.',
              rw: 'A prospect clicks "Submit", hits Back, and refreshes `/thank-you`. "Once per session" records 1 qualified lead session instead of 2.',
              why: 'Accurate lead counting protects CPA reporting and Google Ads Smart Bidding.',
            },
            advanced: {
              q: 'Why does a custom event parameter appear in DebugView/Realtime but NOT in standard GA4 reports?',
              a: 'Because you must register it as a Custom Dimension (or Custom Metric) under Admin → Custom definitions for it to populate historical reports and Explorations.',
              ex: 'GA4 collects the raw parameter automatically, but stops it from bloating reporting tables unless explicitly registered.',
              rw: 'After tracking `form_location` inside GTM, you create an Event-scoped Custom Dimension named `Form Location` linked to `form_location`.',
              why: 'Unregistered parameters are invisible in standard UI reporting and cannot be used to segment performance.',
            },
            scenario: {
              q: 'Your ecommerce GA4 shows `checkout.stripe.com / referral` as the top revenue source. What is wrong and how do you fix it?',
              a: 'Stripe is interrupting the original session and triggering a self-referral. Add `stripe.com` to "List unwanted referrals" inside Admin → Data Streams → Configure tag settings.',
              ex: 'When a shopper leaves your domain to pay and returns to `/thank-you`, GA4 wrongly credits the payment gateway unless excluded.',
              rw: 'Excluding PayPal, Stripe, or Razorpay immediately restores credit to the real Organic Search, Email, or Paid Ad session.',
              why: 'Broken attribution leads teams to cut high-performing acquisition channels.',
            },
            interview: {
              q: 'Name three things you always check in the first 10 minutes of a GA4 audit.',
              a: 'Data Retention set to 14 months, duplicate Google Tags causing inflated page views/low bounce rates, Key Event selection & counting method, and unwanted referrals/internal IP filters.',
              ex: 'These four checks catch ~80% of real-world data integrity bugs.',
              rw: 'Finding a 2-month retention limit and duplicate `page_view` firing saves a client from making Q4 decisions on bogus data.',
              why: 'Practical audit checks show immediate job readiness.',
            },
            faq: {
              q: 'What is the maximum number of free GA4 Demo Properties I can access?',
              a: 'Google gives free read-only access to multiple official Demo properties—most famously GA4 Google Merchandise Store (web ecommerce) and GA4 Flood-It! (app + web game).',
              ex: 'You only need a standard Google account; no credit card or website required.',
              rw: 'Job seekers use the Merchandise Store property to practice reports and build analytics portfolio case studies.',
              why: 'It lets you master real-world GA4 complexity risk-free.',
            },
          }),
          quickQuizIds: ['q-m8-2'],
        }),
      ],
    },

    // =========================================================================
    // CHAPTER 3: GA4 Acquisition, Engagement & Audience Reports
    // =========================================================================
    {
      id: 'm8-c3',
      moduleId: 'mod-8',
      number: 3,
      title: 'GA4 Acquisition, Engagement & Audience Reports',
      description:
        'Navigate the core GA4 reporting workspace to answer where visitors come from (User vs. Traffic Acquisition), what keeps them engaged, which landing pages convert or leak users, and which audience segments generate the highest value.',
      estimatedHours: 2.5,
      topicsCovered: [
        'Traffic Acquisition',
        'User Acquisition',
        'Engagement Reports',
        'Landing Page Reports',
        'Audience Reports',
      ],
      lessons: [
        buildLesson({
          id: 'm8-c3-l1',
          moduleId: 'mod-8',
          chapterId: 'm8-c3',
          title: 'Mastering GA4 Acquisition, Engagement, Landing Pages & Audiences',
          durationMinutes: 150,
          level: 'intermediate',
          introduction:
            'Once data flows cleanly into GA4, your job shifts from setup to investigation. Most marketers make the mistake of opening only the Overview snapshot. In this chapter, you will dissect the four reporting engines used daily by analysts: User Acquisition vs. Traffic Acquisition, Engagement & Events, Landing Page performance, and Audience/Demographic segmentation—all directly inside the live GA4 Demo Property.',
          learningObjectives: [
            'Distinguish User Acquisition (first-user scope) from Traffic Acquisition (session scope) and know when to use each.',
            'Interpret Engaged Sessions, Engagement Rate, Average Engagement Time, and GA4 Bounce Rate.',
            'Add Secondary Dimensions and Comparisons to uncover high- and low-converting segments.',
            'Diagnose underperforming landing pages and identify high-value audience cohorts.',
          ],
          meaningAndDefinition:
            'GA4 standard reports are organized around the customer lifecycle: Acquisition (how people find you), Engagement (what they do and which pages they enter), Monetization (revenue/items), and User/Tech/Audiences (who they are and what devices they use). Choosing the right report and scope prevents misattributing revenue or misreading user intent.',
          detailedExplanation: [
            'The single most common GA4 confusion is **User Acquisition vs. Traffic Acquisition**. *User Acquisition* answers "Which channel brought this person to our site for the VERY first time?" (dimensions start with `First user...`). *Traffic Acquisition* answers "Which channel drove THIS specific session—including return visits and purchases?" (dimensions start with `Session...`). Use User Acquisition to evaluate top-of-funnel discovery; use Traffic Acquisition to evaluate campaign and channel session performance.',
            'GA4 modernized bounce rate. A session counts as an **Engaged Session** if ANY of these three things happen: (1) it lasts longer than 10 seconds (configurable up to 60 seconds), (2) it triggers a Key Event, OR (3) it has 2 or more page/screen views. **Engagement Rate** = Engaged Sessions ÷ Total Sessions. **Bounce Rate** in GA4 is simply the inverse: `100% − Engagement Rate`. So a 68% engagement rate equals a 32% bounce rate.',
            'The **Landing Page report** (`Reports → Engagement → Landing page`) shows the FIRST page a visitor entered when their session started. This is critical for CRO and SEO: a page with 5,000 sessions, 35% engagement rate, and 0.1% key event rate is a giant leaky bucket. By adding a secondary dimension like `Session source / medium` or `Device category`, you immediately see whether the problem is mobile UX, slow load speed, or mismatched ad traffic.',
            '**Audience Reports & Tech/Demographics** (`Reports → User`) break performance down by Country, City, Device Category (Mobile/Desktop/Tablet), Browser, OS, New vs. Returning users, and custom Audiences (like "Cart Abandoners" or "Organic Blog Readers"). Always compare Mobile vs. Desktop conversion rates—a massive gap (e.g., 2.8% desktop CVR vs. 0.4% mobile CVR) almost always signals mobile usability friction rather than bad traffic.',
          ],
          importantTerminology: [
            {
              term: 'Engaged Session',
              definition: 'A session that lasts >10 seconds (adjustable), includes 2+ page/screen views, OR triggers at least one Key Event.',
              example: 'A visitor lands on a blog post, reads for 45 seconds, and leaves—still counted as Engaged in GA4.',
            },
            {
              term: 'Engagement Rate & Bounce Rate',
              definition: 'Engagement Rate is % of engaged sessions; Bounce Rate is % of non-engaged sessions (1 − Engagement Rate).',
              example: 'If 620 of 1,000 sessions are engaged, Engagement Rate = 62% and Bounce Rate = 38%.',
            },
            {
              term: 'First User Scope vs. Session Scope',
              definition: 'First User dimensions persist permanently with the user’s very first visit; Session dimensions describe the source of each individual visit.',
              example: 'A buyer discovered via Organic Search (First user) who returns via Email (Session) to buy.',
            },
            {
              term: 'Secondary Dimension',
              definition: 'An additional column added via the blue `+` icon in a GA4 table to slice data across two attributes simultaneously.',
              example: 'Viewing `Landing page` + `Device category` to isolate mobile drop-offs.',
            },
            {
              term: 'Comparison',
              definition: 'A temporary side-by-side filter applied across GA4 reports (up to 4 segments at once) to contrast audiences.',
              example: 'Comparing "Mobile traffic" vs. "Desktop traffic" or "Organic Search" vs. "Paid Search".',
            },
          ],
          howItWorks: [
            'Start with the date selector (top-right): always pick a full-week multiple (e.g., Last 28 days) and toggle "Compare" against the previous period or previous year.',
            'Check **Traffic Acquisition** by switching the primary dimension to `Session source / medium` to diagnose specific platforms (`google / organic`, `google / cpc`, `newsletter / email`).',
            'Cross-check **User Acquisition** to spot channels great at introducing *new* customers who convert later via Direct or Email.',
            'Open **Engagement → Landing page**, sort by Sessions, and scan for pages with high volume but below-average Engagement Rate or Key Event Rate.',
            'Apply a **Comparison** (Mobile vs. Desktop) or inspect **User → Tech details** and **Demographic details** to locate audience and UX opportunities.',
          ],
          whyBusinessesUseIt: [
            'Pinpoints which specific channel/campaign pairs generate revenue vs. empty clicks.',
            'Separates discovery channels (User Acquisition) from closing channels (Traffic Acquisition).',
            'Finds exact landing pages and device combinations leaking paid ad budgets.',
            'Builds high-value audience lists (e.g., Checkout Abandoners) for Google Ads remarketing.',
          ],
          typesAndCategories: [
            {
              name: 'Acquisition Reports',
              description: 'User Acquisition (`First user...`) and Traffic Acquisition (`Session...`) explaining where traffic originates.',
              example: 'Discovering `google / organic` brings 48% of new users while `klaviyo / email` drives the highest session CVR.',
            },
            {
              name: 'Engagement Reports',
              description: 'Overview, Events, Pages & screens, and Landing page—measuring depth, time, and interactions.',
              example: 'Spotting that average engagement time on `/pricing` jumped from 32s to 1m 48s after adding a comparison table.',
            },
            {
              name: 'User Attribute & Audience Reports',
              description: 'Demographics, Tech details, and custom Audiences showing who converts best.',
              example: 'Finding UK Desktop Chrome users convert at 3.4% vs. 0.5% on mobile in-app browsers.',
            },
          ],
          realWorldExamples: [
            {
              brandOrScenario: 'Uncovering a Broken Mobile Landing Page',
              context: 'A Paid Search campaign had strong desktop ROAS (3.9x) but overall ROAS dropped to 1.4x.',
              outcome: 'Adding `Device category` as a secondary dimension on the Landing Page report revealed Mobile accounted for 70% of clicks with a 19% engagement rate due to an oversized cookie banner blocking the CTA.',
              isSimulated: true,
            },
            {
              brandOrScenario: 'Defending Blog SEO’s Assisted Value',
              context: 'Leadership wanted to cut blog budget because `Organic Search` blog posts showed low last-click purchases.',
              outcome: 'User Acquisition showed 54% of first-time purchasers originally discovered the brand via `First user = Organic Search` blog guides before buying later via Direct or Email.',
              isSimulated: true,
            },
          ],
          professionalUseCases: [
            'Running monthly channel deep-dives in Traffic Acquisition using `Session source / medium` and `Session campaign`.',
            'Exporting top 50 Landing Pages into Google Sheets to rank pages by "Traffic Volume × Revenue Opportunity".',
            'Monitoring GA4 `Unassigned` traffic spikes as an early warning system for broken UTM tags or consent bugs.',
          ],
          toolsRequired: [
            { name: 'Google Analytics 4 Demo Property', cost: 'Free', purpose: 'Practice every standard acquisition, engagement, landing page, and audience report on live ecommerce data.' },
            { name: 'Google Sheets', cost: 'Free', purpose: 'Export CSV tables, calculate conversion deltas, and flag anomaly pages.' },
          ],
          toolTutorials: [
            {
              toolName: 'Google Analytics 4 Demo Property',
              costType: 'Free',
              requiresLiveAccount: false,
              steps: [
                'Open GA4 Demo Property → "GA4 - Google Merchandise Store".',
                'Go to Reports → Acquisition → Traffic acquisition. Change the primary dimension dropdown from `Session default channel group` to `Session source / medium`.',
                'Click the blue `+` icon next to the dimension header and add `Device category` as a secondary dimension.',
                'Next, go to Reports → Engagement → Landing page. Click the `Sessions` header to sort descending and inspect `Average engagement time per session`, `Key events`, and `Total revenue`.',
                'Click "Add comparison" at the top of the report, select `Device category = mobile`, and click Apply to compare mobile vs. all users side by side.',
                'Finally, click the Share icon (top-right) → Download File → Download CSV to analyze the table in Google Sheets.',
              ],
              outputPreview: 'Exported CSV tables comparing channel revenue, engagement rate, and mobile vs. desktop landing page performance.',
            },
          ],
          practicalDemonstration: {
            title: 'Channel & Landing Page Triage (2x2 Matrix)',
            scenario: 'Analyzing 5 top channels from Traffic Acquisition to decide next month’s focus.',
            steps: [
              'Export `Session default channel group` with Sessions, Engagement Rate, Average Engagement Time, Key Event Rate, and Revenue.',
              'Calculate sitewide averages (e.g., Engagement Rate = 58%, Key Event Rate = 2.4%).',
              'Segment channels into 4 buckets: Scale (High CVR + Strong Engagement), Fix UX/Offer (High Volume + Low Engagement), Nurture (Strong Engagement + Low Immediate CVR), Pause/Audit (Low Volume/Low Engagement/High Cost).',
              'Cross-check Top 10 Landing Pages inside any "Fix UX/Offer" channel.',
            ],
            sampleOutput:
              'Organic Search (64% Eng, 3.1% CVR) → Scale SEO clusters. Paid Social (31% Eng, 0.4% CVR) → Audit landing page & mobile load speed before adding budget. Email (71% Eng, 5.2% CVR) → Grow subscriber capture.',
          },
          handsOnAssignment: {
            title: 'Demo Property Channel & Device Diagnostic',
            instructions: [
              'In GA4 Google Merchandise Store (last 28 days), compare `First user default channel group` (User Acquisition) vs. `Session default channel group` (Traffic Acquisition).',
              'Record the top 5 sources by Sessions, Engagement Rate, and Revenue.',
              'Check Reports → User → Tech details to compare Desktop vs. Mobile Key Event Rate.',
              'Write a 5-bullet diagnostic summary answering which channel brings new buyers and which device needs UX attention.',
            ],
            deliverable: 'A 1-page comparison table + 5 insight bullets.',
            estimatedMinutes: 40,
          },
          expectedPracticalOutput:
            'A side-by-side User vs. Traffic Acquisition comparison and a device/landing-page breakdown pinpointing concrete optimization priorities.',
          commonMistakes: [
            'Confusing GA4 Bounce Rate with legacy Universal Analytics Bounce Rate (a 1-page 2-minute blog read is ENGAGED in GA4, not a bounce).',
            'Judging Paid Ads exclusively on User Acquisition or Organic SEO exclusively on last-click session purchases.',
            'Ignoring high `(not set)` landing page rows or `Unassigned` channel traffic (signs of missing `session_start` or broken UTMs).',
            'Comparing 28 days containing a holiday sale against a normal 28-day period without noting the anomaly.',
          ],
          bestPractices: [
            'Always switch Traffic Acquisition to `Session source / medium` for granular diagnosis.',
            'Use full-week date ranges (14, 28, or 56 days) so weekday/weekend cycles balance evenly.',
            'Inspect Desktop vs. Mobile separately before declaring any landing page or campaign a failure.',
          ],
          interviewQuestions: [
            {
              question: 'Explain the difference between User Acquisition and Traffic Acquisition in GA4.',
              sampleAnswer: 'User Acquisition is scoped to the user’s VERY first visit (`First user source/medium`), showing which channels introduce new people. Traffic Acquisition is session-scoped (`Session source/medium`), attributing every visit—including returning visits—to the channel that started that session.',
            },
            {
              question: 'How is an Engaged Session defined in GA4?',
              sampleAnswer: 'A session that lasts longer than 10 seconds (configurable up to 60 seconds), triggers at least 1 Key Event, or has 2 or more page/screen views. Engagement Rate is Engaged Sessions ÷ Total Sessions, and Bounce Rate is 1 − Engagement Rate.',
            },
          ],
          faqs: [
            {
              question: 'Why does my Landing Page report show `(not set)`?',
              answer: 'It usually happens when a session times out after 30 minutes and resumes with an event (like `scroll` or `purchase`) without a new `page_view`, or when Consent Mode/tracking misfires.',
            },
            {
              question: 'Why is `Direct` traffic so high in GA4?',
              answer: 'Direct includes true typed URLs/bookmarks PLUS untagged email links, dark social shares (WhatsApp/Slack), PDF links, app-to-web clicks, and missing UTMs.',
            },
          ],
          lessonSummary:
            'Mastering GA4 reports comes down to scope and segmentation: pair User Acquisition (discovery) with Traffic Acquisition (session performance), evaluate quality with Engagement Rate and Average Engagement Time, inspect Landing Pages for leaky buckets, and slice by Device and Audience before drawing conclusions.',
          quickFormulas: [
            { name: 'Engagement Rate', formula: '(Engaged Sessions ÷ Total Sessions) × 100', note: 'Target varies by site type (blogs 50–70%, ecommerce 55–75%).' },
            { name: 'GA4 Bounce Rate', formula: '100% − Engagement Rate', note: 'Exact mathematical inverse of Engagement Rate.' },
            { name: 'Revenue per Session (RPS)', formula: 'Total Revenue ÷ Total Sessions', note: 'Combines conversion rate and AOV into one channel efficiency score.' },
          ],
          qaItems: buildSixCategoryQA('m8-c3', 'ga4-reports', {
            basic: {
              q: 'If a visitor spends 40 seconds reading a single blog article and then closes the tab, is that a bounce in GA4?',
              a: 'No—it counts as an Engaged Session because it lasted longer than the default 10-second threshold.',
              ex: 'Unlike Universal Analytics, GA4 recognizes that single-page readers can still be deeply engaged.',
              rw: 'A user reads your "GA4 Setup Guide" for 3 minutes and bookmarks it. In UA that was a 100% bounce; in GA4 it is a 100% engaged session.',
              why: 'Correctly interpreting Engagement Rate stops teams from panicking over healthy content pages.',
            },
            intermediate: {
              q: 'Which GA4 report shows the exact page where visitors entered the site?',
              a: 'The Landing Page report (`Reports → Engagement → Landing page`).',
              ex: '`Pages and screens` counts ALL page views (including internal clicks), whereas `Landing page` counts only the entry page of each session.',
              rw: 'To optimize your SEO entry experience, analyze `/pricing` inside Landing Page rather than Pages and screens.',
              why: 'Optimizing entry pages directly improves first impressions and campaign ROI.',
            },
            advanced: {
              q: 'Why might Revenue in User Acquisition differ from Revenue in Traffic Acquisition for Organic Search?',
              a: 'Because they use different scopes: User Acquisition gives credit to the FIRST channel that ever acquired the user, while Traffic Acquisition credits the channel that started the purchasing session.',
              ex: 'Both numbers add up to the same sitewide total, just distributed differently across channels.',
              rw: 'A customer discovers you via Organic Search on Monday (`First user`) and returns via Email on Friday (`Session`) to spend $200. Organic gets $200 in User Acquisition; Email gets $200 in Traffic Acquisition.',
              why: 'Knowing scope prevents conflicting numbers between SEO and Email managers.',
            },
            scenario: {
              q: 'A channel has 15,000 sessions, 72% Engagement Rate, but almost zero purchases. What should you inspect first?',
              a: 'Inspect the Landing Pages and Key Events—they may be informational blog pages attracting high-engagement researchers who need a softer micro-conversion (email signup, guide download, retargeting audience).',
              ex: 'High engagement proves relevance; low sales may simply reflect early-stage buyer intent.',
              rw: 'Adding a contextual lead magnet and product comparison CTA on engaged blog posts turns researchers into email subscribers who buy later.',
              why: 'Not every high-engagement channel is designed for immediate first-visit checkout.',
            },
            interview: {
              q: 'If you see a huge spike in `Unassigned` traffic in Traffic Acquisition, what are the top likely causes?',
              a: 'Non-standard or mistyped `utm_medium` values that don’t match GA4 Default Channel Grouping rules, missing `session_start` events, server-side/Measurement Protocol hits missing client IDs, or consent delays.',
              ex: 'For instance, using `utm_medium=insta` instead of `paid_social` or `social` often drops traffic into Unassigned.',
              rw: 'Fixing custom campaign UTMs to match Google’s channel taxonomy immediately clears Unassigned back into Paid Social / Email.',
              why: 'Clean attribution is a core daily responsibility of analytics specialists.',
            },
            faq: {
              q: 'What is a healthy "Revenue per Session" benchmark?',
              a: 'There is no universal number—it depends entirely on your AOV and conversion rate. Track RPS per channel against your own site average to compare efficiency fairly.',
              ex: 'A $1,200 mattress store will have a much higher RPS than a $15 sticker shop.',
              rw: 'If sitewide RPS is $2.10, Email at $4.80 is 2.3x above average while Display at $0.35 lags significantly.',
              why: 'Internal relative benchmarking drives smarter budget decisions than generic web averages.',
            },
          }),
          quickQuizIds: ['q-m8-3'],
        }),
      ],
    },

    // =========================================================================
    // CHAPTER 4: Google Search Console Mastery
    // =========================================================================
    {
      id: 'm8-c4',
      moduleId: 'mod-8',
      number: 4,
      title: 'Google Search Console Mastery',
      description:
        'See what happens BEFORE users click to your website: master Google Search Console (GSC), Search Performance reports, exact search queries, Clicks vs. Impressions, CTR optimization, and Average Position diagnostics.',
      estimatedHours: 2,
      topicsCovered: [
        'GSC Intro',
        'Search Performance Report',
        'Search Queries',
        'Clicks & Impressions',
        'Average Position',
      ],
      lessons: [
        buildLesson({
          id: 'm8-c4-l1',
          moduleId: 'mod-8',
          chapterId: 'm8-c4',
          title: 'Google Search Console: Queries, Clicks, Impressions & Position',
          durationMinutes: 120,
          level: 'intermediate',
          introduction:
            'GA4 only starts measuring AFTER someone lands on your website. Google Search Console (GSC) illuminates the invisible half of SEO: what real people typed into Google, how often your pages appeared on search results, your Click-Through Rate, and your average ranking position. Combined with GA4, GSC turns guesswork SEO into precise revenue-focused optimization.',
          learningObjectives: [
            'Verify property types in GSC (Domain vs. URL Prefix) and link GSC cleanly with GA4.',
            'Analyze the four core Search Performance metrics: Clicks, Impressions, CTR, and Average Position.',
            'Identify "striking-distance" queries (positions 4–15) and "low-CTR title" opportunities.',
            'Explain why GSC Clicks and GA4 Organic Search Sessions rarely match 100%.',
          ],
          meaningAndDefinition:
            'Google Search Console (GSC) is Google’s free webmaster and SEO reporting tool that measures how Google crawls, indexes, and ranks your website in organic Google Search results. Its centerpiece—the Performance report—provides up to 16 months of query, page, country, device, and search appearance data.',
          detailedExplanation: [
            'GSC tracks **what happens on the Google SERP**: an **Impression** counts whenever a link to your URL appears on a user’s search results screen; a **Click** counts when the user clicks that link to visit your site; **CTR** is `Clicks ÷ Impressions × 100`; and **Average Position** is the mean organic rank (1 = top organic slot, 10 ≈ bottom of page 1, 11–20 ≈ page 2). Note that lower position numbers are BETTER.',
            'When setting up GSC, choose a **Domain property** (DNS TXT verification) whenever possible—it aggregates `http`, `https`, `www`, non-`www`, and all subdomains into one unified view. Use a **URL-prefix property** only if you lack DNS access or want to isolate a subfolder like `/blog/`.',
            'The highest-ROI SEO workflow in GSC is mining the **Queries** and **Pages** tabs for two quick-win patterns: (1) **High Impressions + Low CTR** at strong positions (1–5) → rewrite the SEO Title tag and Meta Description to better match search intent and add compelling differentiators; (2) **Striking-Distance Queries** (positions 5–15 with solid impressions) → expand depth, answer related sub-questions, add internal links from strong pages, and align headings to push onto top 3.',
            'Always separate **Branded vs. Non-Branded queries** using the regex filter in GSC. Branded queries (people typing your company name) naturally have very high CTR (30%–70%) and position 1–2, which masks true SEO growth. True acquisition SEO is measured by **Non-Branded Clicks**.',
          ],
          importantTerminology: [
            {
              term: 'Impressions (GSC)',
              definition: 'The number of times a URL from your site appeared in Google Search results for a user query.',
              example: 'Your article appeared on page 1 for "ga4 key events vs conversions" 1,400 times this month.',
            },
            {
              term: 'Clicks (GSC)',
              definition: 'The number of times a user clicked through from a Google organic search result to your site.',
              example: '84 clicks out of 1,400 impressions = 6.0% CTR.',
            },
            {
              term: 'CTR (Click-Through Rate)',
              definition: 'Clicks ÷ Impressions × 100, reflecting how compelling your title, snippet, and rank are.',
              example: 'Position 1 averages much higher CTR than position 8, so evaluate CTR alongside position.',
            },
            {
              term: 'Average Position',
              definition: 'The average organic ranking slot of your URL for selected queries/filters (lower is better; 1 is top).',
              example: 'Moving from position 9.4 to 3.8 can often triple clicks without changing search volume.',
            },
            {
              term: 'Striking-Distance Keyword',
              definition: 'A query ranking in positions 4–15 with meaningful impressions—close enough to reach top 3 with targeted updates.',
              example: 'Refreshing an article stuck at position 8.2 for "crm for small agency".',
            },
          ],
          howItWorks: [
            'Verify ownership in GSC (Domain property via DNS TXT record is recommended).',
            'Submit your `sitemap.xml` and monitor the Page Indexing report for unexpected 404s or `noindex` blocks.',
            'Link GSC to GA4 (`GA4 Admin → Product links → Search Console links`) so `Google organic search queries` and `traffic` appear right inside GA4.',
            'Open Search Results Performance report → set Date to Last 3 months (or Compare Last 28 days YoY) and turn ON all 4 metric toggles: Clicks, Impressions, CTR, Average Position.',
            'Slice by **Queries**, **Pages**, **Countries**, and **Devices**; filter out branded terms to track true non-brand SEO growth.',
          ],
          whyBusinessesUseIt: [
            'Exposes actual keywords people type to find the business (free first-party keyword research).',
            'Diagnoses SEO traffic drops quickly: did *Impressions* drop (ranking/demand issue) or did *CTR* drop (title/SERP feature issue)?',
            'Reveals keyword cannibalization when two pages swap rankings for the same query.',
            'Provides up to 16 months of direct Google search history free of charge.',
          ],
          typesAndCategories: [
            {
              name: 'Low-CTR Quick Wins',
              description: 'Pages ranking positions 1–5 with high impressions but below-benchmark CTR.',
              example: 'Rewriting a dull title tag to include current year, outcome, or free template.',
            },
            {
              name: 'Striking-Distance Content Refreshes',
              description: 'Queries ranking positions 5–15 with steady impression demand.',
              example: 'Adding missing comparison tables, FAQs, and 3–5 internal links to break into top 3.',
            },
            {
              name: 'SERP Drop Diagnostics',
              description: 'Separating Impressions drops (algorithm/rank/seasonality) from CTR drops (AI Overview/ads/competitor titles).',
              example: 'Clicks fell 25% while Average Position stayed 2.1—new SERP shopping ads pushed organic below the fold.',
            },
          ],
          realWorldExamples: [
            {
              brandOrScenario: 'Title Rewrite Lifts Clicks 42% with Zero Backlinks',
              context: 'A SaaS guide ranked at average position 3.4 with 18,000 monthly impressions but only 2.1% CTR (378 clicks).',
              outcome: 'Updating the title from "Guide to Invoices" to "Free Invoice Template for Freelancers (2026 PDF & Google Sheets)" lifted CTR to 3.0% (+162 clicks/month) within 3 weeks.',
              isSimulated: true,
            },
            {
              brandOrScenario: 'Spotting Keyword Cannibalization in GSC',
              context: 'Two overlapping blog posts competed for "email automation tips", hovering around positions 9–14.',
              outcome: 'Filtering the query and clicking the Pages tab exposed both URLs splitting impressions. Consolidating them into one definitive guide pushed position to 4.1.',
              isSimulated: true,
            },
          ],
          professionalUseCases: [
            'Running monthly SEO quick-win sprints exported from GSC Performance into Google Sheets.',
            'Building Branded vs. Non-Branded Organic Clicks scorecards in Looker Studio.',
            'Validating that newly published pages are actually indexed and generating impressions within 2–4 weeks.',
          ],
          toolsRequired: [
            { name: 'Google Search Console', cost: 'Free', purpose: 'Core search performance, query, CTR, and position analysis.' },
            { name: 'Google Sheets', cost: 'Free', purpose: 'Filter, score, and prioritize striking-distance and low-CTR opportunities.' },
            { name: 'Google Analytics 4 Demo Property', cost: 'Free', purpose: 'Cross-reference organic landing pages with post-click engagement & revenue.' },
          ],
          toolTutorials: [
            {
              toolName: 'Google Search Console',
              costType: 'Free',
              requiresLiveAccount: false,
              steps: [
                'Go to search.google.com/search-console (use your own verified site, a client demo, or practice analyzing exported GSC CSVs in Google Sheets).',
                'Open Performance → Search results and enable all four scorecard tiles: Total clicks, Total impressions, Average CTR, and Average position.',
                'Click "+ New" → Query → select "Custom (regex)" to exclude your brand name so you can measure true non-branded demand.',
                'Click the Filter icon on the Queries table → set Position "Greater than 4" AND "Less than 15", then sort by Impressions descending to uncover striking-distance opportunities.',
                'Click any high-impression query, then switch to the "Pages" tab to see exactly which URL ranks for it (and spot cannibalization if 2+ URLs appear).',
                'Click Export (top-right) → Google Sheets to prioritize title/content updates.',
              ],
              outputPreview: 'A prioritized GSC Opportunity Sheet listing Query | Ranking URL | Impressions | Clicks | CTR | Avg Position | Recommended Action.',
            },
          ],
          practicalDemonstration: {
            title: 'Diagnosing a 30% Organic Traffic Drop with GSC',
            scenario: 'An online coaching site notices GA4 Organic Search sessions dropped 30% in August vs. July.',
            steps: [
              'Open GSC Performance and compare Last 28 Days vs. Previous Period.',
              'Case A (Position held 3.1, Impressions steady, CTR fell 5.8% → 4.0%): SERP layout changed (new ads, featured snippet, or competitor titles) → optimize title/snippet/schema.',
              'Case B (Impressions fell 35%, Position slipped 3.1 → 8.7): Ranking drop or content decay → check affected Pages/Queries, review indexing, update content freshness.',
              'Case C (Impressions/Clicks normal in GSC, but GA4 dropped 30%): Tracking bug, cookie consent banner change, or broken GA4 tag on site!',
            ],
            sampleOutput:
              'Never guess why organic traffic dropped. GSC splits every drop into Demand/Ranking (Impressions/Position), Appeal (CTR), or Tracking (GSC vs. GA4 mismatch).',
          },
          handsOnAssignment: {
            title: 'Striking-Distance & Low-CTR Keyword Audit',
            instructions: [
              'Using a verified GSC property or sample GSC query dataset in Google Sheets, evaluate at least 15 organic search queries.',
              'Flag 3 queries with High Impressions + Low CTR (positions 1–5) and write improved SEO Title Tags for each.',
              'Flag 3 striking-distance queries (positions 5–15) and specify exact content/internal-link improvements.',
              'Explain one reason GSC Clicks differ from GA4 Organic Sessions.',
            ],
            deliverable: 'A 1-tab Google Sheet audit with 6 actionable SEO quick wins and rewritten titles.',
            estimatedMinutes: 35,
          },
          expectedPracticalOutput:
            'A concrete SEO quick-win spreadsheet containing query metrics, diagnosed bottlenecks, and rewritten high-CTR titles ready for immediate implementation.',
          commonMistakes: [
            'Celebrating rising Average Position when it only moved because low-volume tail queries stopped getting impressions.',
            'Ignoring Branded vs. Non-Branded separation—making PR spikes look like SEO wins.',
            'Expecting GSC Clicks and GA4 Organic Search Sessions to match identically.',
            'Forgetting to check Mobile vs. Desktop separately (Google indexes mobile-first).',
          ],
          bestPractices: [
            'Link GSC directly to GA4 and Looker Studio for full pre-click → post-click visibility.',
            'Evaluate Average Position alongside Impressions and Clicks (clicks are the real business prize).',
            'Use GSC’s 16-month history for YoY comparisons to avoid seasonal misreads.',
          ],
          interviewQuestions: [
            {
              question: 'Why do Google Search Console Clicks never exactly match GA4 Organic Search Sessions?',
              sampleAnswer: 'They measure differently: GSC tracks server-side clicks straight from Google SERPs, while GA4 relies on client-side JavaScript tags. Gaps come from ad blockers, declined cookie consent, quick bounces before GA4 loads, single users creating multiple sessions after 30 min, time-zone differences (GSC uses PT), and GSC anonymized queries.',
            },
            {
              question: 'How do you find quick-win SEO opportunities in Search Console?',
              sampleAnswer: 'Filter out brand terms, then pull two lists: (1) High-impression queries at positions 1–5 with low CTR (fix title/meta description/rich snippets), and (2) High-impression queries at positions 5–15 (refresh content depth, match intent, add internal links).',
            },
          ],
          faqs: [
            {
              question: 'Is a lower Average Position number better or worse?',
              answer: 'Lower is better. Position 1 is the top organic search result; position 10 is the bottom of page 1; position 15 is mid-page 2.',
            },
            {
              question: 'Why are some queries missing from my GSC export?',
              answer: 'Google hides very rare/low-volume "anonymized" queries for user privacy, so summing individual query rows often falls short of the headline Total Clicks scorecard.',
            },
          ],
          lessonSummary:
            'Google Search Console shows the pre-click world GA4 cannot see: real search queries, impressions, CTR, and average position. Pair GSC’s SERP insights with GA4’s engagement and conversion data to prioritize SEO updates that bring qualified revenue—not just rankings.',
          quickFormulas: [
            { name: 'GSC CTR', formula: '(Total Clicks ÷ Total Impressions) × 100', note: 'Always evaluate relative to Average Position.' },
            { name: 'Estimated Click Uplift', formula: 'Impressions × (Target CTR − Current CTR)', note: 'Great way to prioritize SEO title tests by expected impact.' },
          ],
          qaItems: buildSixCategoryQA('m8-c4', 'google-search-console', {
            basic: {
              q: 'What are the four headline metrics in the Google Search Console Performance report?',
              a: 'Total Clicks, Total Impressions, Average CTR, and Average Position.',
              ex: 'Together they describe how often you appear, how often people click, and how high you rank on Google.',
              rw: 'An SEO specialist checks all four every Monday to separate rank changes from snippet/CTR shifts.',
              why: 'They form the complete pre-click SEO scorecard.',
            },
            intermediate: {
              q: 'Why should you separate Branded and Non-Branded queries in GSC?',
              a: 'Because branded searches (people already knowing your name) skew CTR and position upward, hiding whether SEO is actually acquiring new customers.',
              ex: 'A viral TV ad spikes branded queries without improving organic discoverability for category terms.',
              rw: 'Using a regex exclude filter for the brand name reveals steady +22% non-branded growth for true SEO attribution.',
              why: 'Non-branded clicks measure genuine organic acquisition power.',
            },
            advanced: {
              q: 'A query shows 500 clicks, 10,000 impressions, and Average Position improving from 9.2 to 4.1—yet total impressions dropped from 25,000 to 10,000. How do you interpret this?',
              a: 'A falling impression pool can mechanically improve Average Position (e.g., losing secondary page-2 rankings while keeping top page-1 terms). Always check total Clicks and query-level shifts before celebrating.',
              ex: 'Averages move whenever the denominator changes—even if performance shrank.',
              rw: 'Removing a broad FAQ paragraph dropped low-intent page-2 impressions, making the average look better while clicks stayed flat.',
              why: 'Critical analysts never read Average Position in isolation.',
            },
            scenario: {
              q: 'GSC shows steady Organic Clicks this week, but GA4 shows a sudden 45% drop in Organic Search Sessions. Where is the bug?',
              a: 'On your website tracking—not in SEO rankings. Check if a cookie consent update blocked GA4, if the Google Tag broke during a site deploy, or if a redirect strips tracking parameters.',
              ex: 'Because GSC counts clicks on Google’s servers, it stays unaffected by client-side tag breakage.',
              rw: 'A developer updated the header template and accidentally deleted the GTM snippet—GSC immediately proved rankings were completely fine.',
              why: 'Cross-checking GSC vs. GA4 prevents false SEO emergencies.',
            },
            interview: {
              q: 'What is a "Domain property" vs. a "URL-prefix property" in Search Console?',
              a: 'A Domain property verifies via DNS TXT record and aggregates all subdomains and protocols (`http`/`https`, `www`/non-`www`). A URL-prefix property only tracks the exact protocol/path entered (e.g., `https://example.com/blog/`) and can verify via HTML file, meta tag, or GA4.',
              ex: 'Most teams start with a Domain property for complete coverage.',
              rw: 'A company running `blog.brand.com` and `shop.brand.com` sees combined performance effortlessly in one Domain property.',
              why: 'Proper verification avoids fragmented or missing organic data.',
            },
            faq: {
              q: 'How far back does Google Search Console keep Performance data?',
              a: 'Up to 16 months directly in the UI. To retain data longer, connect GSC to BigQuery bulk export or archive monthly exports in Google Sheets.',
              ex: '16 months lets you run clean Year-over-Year (YoY) comparisons for an entire previous year.',
              rw: 'Agencies archive monthly GSC data in Looker Studio/BigQuery for multi-year client trendlines.',
              why: 'Planning archiving early preserves valuable historical SEO benchmarks.',
            },
          }),
          quickQuizIds: ['q-m8-4'],
        }),
      ],
    },

    // =========================================================================
    // CHAPTER 5: UTM Parameters & Campaign Tracking
    // =========================================================================
    {
      id: 'm8-c5',
      moduleId: 'mod-8',
      number: 5,
      title: 'UTM Parameters & Campaign Tracking',
      description:
        'Eliminate "Direct" and "Unassigned" guesswork forever. Master UTM parameters, GA4 channel grouping alignment, ironclad naming conventions, and building a reusable team UTM Tracking Sheet in Google Sheets.',
      estimatedHours: 1.5,
      topicsCovered: [
        'UTM Parameters',
        'Campaign Tracking',
        'Naming Conventions',
      ],
      lessons: [
        buildLesson({
          id: 'm8-c5-l1',
          moduleId: 'mod-8',
          chapterId: 'm8-c5',
          title: 'UTM Parameters, Campaign Tracking & Governance Naming Conventions',
          durationMinutes: 90,
          level: 'intermediate',
          introduction:
            'Whenever someone clicks a link in an email newsletter, Instagram bio, LinkedIn post, QR code flyer, or partner blog, GA4 often cannot tell where they came from—dumping valuable sales into `Direct / (none)`. UTM parameters are short tags appended to your destination URLs that tell GA4 the exact source, medium, campaign, and creative behind every click.',
          learningObjectives: [
            'Construct clean URLs using the 5 classic UTM parameters (`utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, `utm_content`) and GA4-specific tags.',
            'Align `utm_medium` values with Google’s Default Channel Grouping so traffic never lands in `Unassigned`.',
            'Enforce lowercase, hyphenated team naming conventions to prevent split rows in GA4.',
            'Build an automated UTM Builder & Link Registry inside Google Sheets.',
          ],
          meaningAndDefinition:
            'UTM (Urchin Tracking Module) parameters are query-string key-value pairs added after a `?` in a URL (separated by `&`) that pass explicit campaign attribution metadata into Google Analytics 4 and CRM tools whenever a visitor clicks an external link.',
          detailedExplanation: [
            'Three core parameters are **required** on every tagged link: `utm_source` (WHERE the click originated—e.g., `linkedin`, `newsletter`, `qr_flyer`), `utm_medium` (HOW/TYPE of marketing channel—e.g., `email`, `paid_social`, `organic_social`, `cpc`, `referral`), and `utm_campaign` (WHY/WHICH promotion—e.g., `2026_q2_summer_sale`). Two optional parameters unlock granular optimization: `utm_content` (WHICH creative/CTA/button—e.g., `hero_btn` vs. `footer_link` or `video_a`) and `utm_term` (paid keyword or audience segment—e.g., `retargeting_30d`). GA4 also supports `utm_id` (Campaign ID for cost imports).',
            '**UTMs are case-sensitive in GA4.** `Facebook`, `facebook`, and `fb` show up as THREE separate rows, fragmenting reporting and forcing manual cleanup in Sheets. Establish one ironclad governance rule: always lowercase, no spaces (use hyphens `-` or underscores `_` consistently—never mix both), and use a centralized dropdown list inside a shared Google Sheet.',
            'Align `utm_medium` with GA4’s Default Channel Grouping rules. GA4 classifies `email` into Email, `cpc` / `ppc` / `paidsearch` into Paid Search, `paid_social` / `paidsocial` into Paid Social, `organic_social` / `social` into Organic Social, and `affiliate` into Affiliates. Inventing creative mediums like `utm_medium=insta-boost` or `utm_medium=eblast` drops traffic into the dreaded `Unassigned` bucket!',
            '**Golden Rule: NEVER place UTM parameters on internal links** (links pointing from one page of your own website to another page of your own website). Clicking an internal UTM overwrites the original external source—making a hard-won Google Search buyer suddenly look like they came from `homepage / hero_banner`!',
          ],
          importantTerminology: [
            {
              term: 'utm_source',
              definition: 'Identifies the exact platform, publisher, or referrer sending traffic.',
              example: '`newsletter`, `linkedin`, `youtube`, `partner_techblog`.',
            },
            {
              term: 'utm_medium',
              definition: 'Identifies the marketing channel category (controls GA4 Default Channel Grouping).',
              example: '`email`, `cpc`, `paid_social`, `organic_social`, `offline_qr`.',
            },
            {
              term: 'utm_campaign',
              definition: 'Identifies the specific promotion, launch, or always-on initiative.',
              example: '`2026_05_product_launch`, `evergreen_welcome_flow`.',
            },
            {
              term: 'utm_content',
              definition: 'Differentiates links, ad creatives, or placements pointing to the same URL within one campaign.',
              example: '`carousel_v2`, `header_cta`, `text_link_bottom`.',
            },
            {
              term: 'utm_term',
              definition: 'Tracks search keywords (manual PPC) or target audience segments in social/display campaigns.',
              example: '`crm_software`, `lookalike_1pct`.',
            },
          ],
          howItWorks: [
            'Copy your clean destination URL (e.g., `https://example.com/pricing`).',
            'Select standardized `source`, `medium`, `campaign`, optional `content`, and optional `term` from dropdowns in your UTM Tracking Sheet.',
            'Combine using `?` before the first parameter and `&` between subsequent ones (or automate with Google Sheets formulas + `LOWER()` + `SUBSTITUTE()`).',
            'Shorten ugly links only for offline/social display if needed (ensuring the shortener preserves query strings on redirect).',
            'Verify the tagged link live by clicking it and inspecting `GA4 → Reports → Realtime` or `Traffic Acquisition → Session source / medium`.',
          ],
          whyBusinessesUseIt: [
            'Eliminates dark-social/email blind spots that otherwise pollute `Direct / (none)`.',
            'Enables true A/B creative comparison (`video_hook_a` vs. `static_offer_b`) inside GA4 and CRMs.',
            'Connects offline efforts (event QR codes, print flyers, podcast mentions) to online revenue.',
            'Prevents broken `Unassigned` reporting across multi-person marketing teams.',
          ],
          typesAndCategories: [
            {
              name: 'Auto-Tagging (Google Ads `gclid`)',
              description: 'Automatic encrypted parameter added by Google Ads when linked to GA4—richer and safer than manual UTMs for Google Ads.',
              example: '`?gclid=EAIaIQobCh...` auto-populates campaign, ad group, keyword, and cost.',
            },
            {
              name: 'Manual UTM Tagging',
              description: 'Used everywhere auto-tagging with GA4 doesn’t apply: Email, Meta/LinkedIn/TikTok Ads, Influencers, PR, QR codes, PDFs.',
              example: '`?utm_source=meta&utm_medium=paid_social&utm_campaign=q2_trial&utm_content=reel_03`.',
            },
            {
              name: 'Dynamic Platform Macros',
              description: 'Ad platform tokens that auto-fill campaign/ad IDs without hand-typing every link.',
              example: 'Meta Ads URL parameter string: `utm_source=meta&utm_medium=paid_social&utm_campaign={{campaign.name}}&utm_content={{ad.name}}`.',
            },
          ],
          realWorldExamples: [
            {
              brandOrScenario: 'Cleaning Up a Chaotic Newsletter Team',
              context: 'Three editors tagged links as `Mailchimp`, `email_blast`, and `Newsletter`—splitting one channel across 7 GA4 rows.',
              outcome: 'Adopting a locked Google Sheet dropdown (`utm_source=newsletter`, `utm_medium=email`, `utm_campaign=yyyy_mm_topic`) collapsed 7 messy rows into 1 crisp trackable Email channel.',
              isSimulated: true,
            },
            {
              brandOrScenario: 'Measuring Podcast Sponsor & QR Code ROI',
              context: 'A local fitness studio spent $1,500 on flyers and a neighborhood podcast with zero way to track signups.',
              outcome: 'Printing `utm_source=print_flyer&utm_medium=qr&utm_campaign=summer_pass` vs. `utm_source=local_pod&utm_medium=audio&utm_campaign=summer_pass` showed the podcast produced 4.2x more trial bookings.',
              isSimulated: true,
            },
          ],
          professionalUseCases: [
            'Maintaining a single master UTM Registry Sheet across agency account managers, paid media buyers, and email teams.',
            'Comparing button placement conversions in a single newsletter (`hero_cta` vs. `ps_link`).',
            'Tracking influencer affiliate codes + UTM links simultaneously to measure click-through vs. promo-code sales.',
          ],
          toolsRequired: [
            { name: 'Google Sheets', cost: 'Free', purpose: 'Build a reusable, dropdown-validated UTM Builder & Campaign Registry.' },
            { name: 'Google Analytics 4 Demo Property', cost: 'Free', purpose: 'Inspect how `Session source / medium` and `Session campaign` appear in real reports.' },
          ],
          toolTutorials: [
            {
              toolName: 'Google Sheets',
              costType: 'Free',
              requiresLiveAccount: false,
              steps: [
                'Create a Google Sheet titled "Standardized UTM Builder & Registry".',
                'Create Tab 1 ("Allowed Values") listing approved `utm_source` (`google`, `meta`, `linkedin`, `newsletter`, `youtube`, `partner`, `qr_code`) and GA4-safe `utm_medium` (`cpc`, `paid_social`, `organic_social`, `email`, `referral`, `affiliate`).',
                'Create Tab 2 ("UTM Builder") with columns: Date | Owner | Base URL | Source | Medium | Campaign | Content | Term | Final Tagged URL | Notes.',
                'Add Data Validation dropdowns on Source and Medium referencing Tab 1 to block typos.',
                'In the Final Tagged URL column (say `I2`), enter a formula that cleans spaces/uppercase and appends parameters safely: `=IF(C2="","",C2&IF(ISNUMBER(FIND("?",C2)),"&","?")&"utm_source="&LOWER(SUBSTITUTE(TRIM(D2)," ","_"))&"&utm_medium="&LOWER(SUBSTITUTE(TRIM(E2)," ","_"))&"&utm_campaign="&LOWER(SUBSTITUTE(TRIM(F2)," ","_"))&IF(G2="","","&utm_content="&LOWER(SUBSTITUTE(TRIM(G2)," ","_")))&IF(H2="","","&utm_term="&LOWER(SUBSTITUTE(TRIM(H2)," ","_"))))`.',
              ],
              outputPreview: 'An automated, typo-proof team UTM generator that safely handles existing `?` parameters, strips spaces, and forces lowercase.',
            },
          ],
          practicalDemonstration: {
            title: 'Spotting & Fixing 3 Broken UTM URLs',
            scenario: 'Reviewing URLs prepared by a junior teammate before launching a webinar.',
            steps: [
              'Broken #1 (Internal link): Homepage banner links to `/webinar?utm_source=homepage&utm_medium=banner`. FIX: Remove UTMs completely from internal links!',
              'Broken #2 (Bad delimiter + uppercase): `example.com/webinar?utm_source=LinkedIn?utm_medium=Social Post`. FIX: Use `&` for 2nd parameter, lowercase, no spaces → `example.com/webinar?utm_source=linkedin&utm_medium=organic_social&utm_campaign=2026_q2_webinar`.',
              'Broken #3 (Sensitive PII): `example.com/offer?utm_source=email&utm_content=john.smith@gmail.com`. FIX: NEVER put emails, names, or phone numbers in URLs/UTMs (violates GA4 Terms of Service). Use `subscriber_segment_vip` instead.',
            ],
            sampleOutput:
              'All 3 errors prevented before launch: original attribution preserved, GA4 groups cleanly into Organic Social, and PII privacy compliance maintained.',
          },
          handsOnAssignment: {
            title: 'Build a Live 10-Link Campaign UTM Sheet',
            instructions: [
              'Build the automated UTM Builder sheet using the formula tutorial above with Data Validation dropdowns.',
              'Generate 10 properly tagged URLs spanning at least 4 channels: Email Newsletter, Paid Social (2 ad variants via `utm_content`), Organic Social, Influencer/Partner, and Offline QR code.',
              'Write a 5-bullet Naming Convention Policy box at the top of the sheet so any new teammate can follow it.',
            ],
            deliverable: 'Google Sheet containing Approved Values tab, Formula Builder tab, 10 clean URLs, and Governance rules.',
            estimatedMinutes: 35,
          },
          expectedPracticalOutput:
            'A production-ready UTM Builder workbook that guarantees lowercase, space-free, GA4-channel-aligned campaign URLs across every marketing channel.',
          commonMistakes: [
            'Putting UTM tags on internal website navigation or homepage promo banners (destroys original attribution!).',
            'Mixing uppercase/lowercase (`Email` vs. `email`) or inconsistent names (`fb` vs. `facebook` vs. `meta`), fragmenting tables.',
            'Including personally identifiable information (email address, user name, phone) in UTM parameters—strictly prohibited by GA4.',
            'Using custom `utm_medium` values that fall outside GA4 Default Channel Grouping, spiking `Unassigned`.',
          ],
          bestPractices: [
            'Always keep links lowercase, concise, and human-readable (anyone should understand the campaign 12 months later).',
            'Do NOT manually override Google Ads auto-tagging (`gclid`) with sloppy manual UTMs.',
            'Keep one master UTM Registry Google Sheet so links are reusable, searchable, and never duplicated.',
          ],
          interviewQuestions: [
            {
              question: 'Why should you NEVER put UTM parameters on internal links?',
              sampleAnswer: 'Clicking an internal UTM tag overwrites the visitor’s true external acquisition source and starts a new attributed session in GA4. A customer acquired via Paid Search or SEO would falsely appear as acquired from `homepage / banner`.',
            },
            {
              question: 'What are the three required UTM parameters, and what does `utm_content` track?',
              sampleAnswer: 'The three core parameters are `utm_source` (where the traffic came from), `utm_medium` (channel type like `email` or `paid_social`), and `utm_campaign` (promotion name). `utm_content` differentiates specific creatives, links, or CTA placements within the same campaign—ideal for A/B testing.',
            },
          ],
          faqs: [
            {
              question: 'Should I use hyphens (`-`) or underscores (`_`) in UTMs?',
              answer: 'Both work technically—just pick ONE standard for your entire team (underscores or hyphens) and enforce lowercase via formula. Never allow spaces (`%20`).',
            },
            {
              question: 'Can users see my UTM parameters in the browser bar?',
              answer: 'Yes! Never include confidential notes, internal cost codes, customer names, or emails inside UTMs.',
            },
          ],
          lessonSummary:
            'UTM governance is the cheapest way to upgrade marketing data quality. Use a centralized Google Sheet builder with locked lowercase dropdowns aligned to GA4 Channel Grouping, never tag internal links, and keep PII completely out of URLs.',
          qaItems: buildSixCategoryQA('m8-c5', 'utm-tracking', {
            basic: {
              q: 'Which character starts the UTM query string, and which character separates multiple UTM parameters?',
              a: '`?` starts the query string (unless the URL already has a `?`), and `&` separates each additional parameter.',
              ex: 'Example: `https://site.com/offer?utm_source=meta&utm_medium=paid_social&utm_campaign=launch`.',
              rw: 'Accidentally putting a second `?` instead of `&` breaks parameter parsing so GA4 ignores `utm_medium` and `utm_campaign`.',
              why: 'Valid URL syntax ensures GA4 captures every attribution field cleanly.',
            },
            intermediate: {
              q: 'Which parameter should you use to compare two email CTAs ("Button" vs. "Image") in the same newsletter?',
              a: '`utm_content` (e.g., `hero_button` vs. `product_image`).',
              ex: 'Keep `utm_source`, `utm_medium`, and `utm_campaign` identical so the email stays grouped, and vary only `utm_content`.',
              rw: 'Checking `Session manual ad content` in GA4 proves the plain text P.S. link converted 2.1x higher than the banner image.',
              why: 'Clean `utm_content` tagging unlocks creative-level optimization inside GA4.',
            },
            advanced: {
              q: 'Why does tagging links with `utm_medium=fb_ad` break GA4’s Default Channel Grouping?',
              a: 'GA4 maps channels using strict regex rules (`paid_social`, `paidsocial`, `cpc`, `email`, etc.). Non-matching values like `fb_ad` fall straight into `Unassigned`.',
              ex: 'Even though `Session source / medium` still records `fb_ad`, executive channel rollups break.',
              rw: 'Switching `fb_ad` to `paid_social` automatically routes Meta/TikTok/LinkedIn ad traffic into the Paid Social channel group.',
              why: 'Aligning with Google’s documented channel rules keeps dashboards accurate with zero custom channel hacks.',
            },
            scenario: {
              q: 'After adding UTMs to your homepage hero slider, your Paid Search revenue suddenly dropped 40% while `homepage / slider` soared. What happened?',
              a: 'Internal UTMs overwrote the original session attribution when Paid Search visitors clicked the homepage hero banner.',
              ex: 'GA4 treated the internal click as a brand-new traffic source.',
              rw: 'Removing internal UTMs immediately restored Paid Search credit; use custom click events (e.g., `hero_banner_click`) instead of UTMs to measure internal promos.',
              why: 'Events measure internal clicks; UTMs measure external arrivals.',
            },
            interview: {
              q: 'How do you enforce clean UTM governance across a 10-person marketing team?',
              a: 'Publish a 1-page naming convention guide (all lowercase, no spaces, GA4-aligned mediums) and make everyone generate links from a single Google Sheet builder with Data Validation dropdowns and automatic `LOWER()`/`SUBSTITUTE()` formulas.',
              ex: 'Making the right process the fastest process ensures adoption.',
              rw: 'Everyone pastes a URL, picks dropdowns, and copies a validated link in 10 seconds—zero messy `LinkedIn` vs `linkedin` splits.',
              why: 'Process + tooling scales data cleanliness far better than manual audits.',
            },
            faq: {
              q: 'Should I put UTMs on my Google Ads links?',
              a: 'No for standard Google Ads connected to GA4—leave **auto-tagging (`gclid`)** enabled. Auto-tagging passes richer keyword, ad group, and cost metrics accurately without manual errors.',
              ex: 'Use manual UTMs for non-Google channels (Meta, LinkedIn, Email, PR, Affiliates, QR codes).',
              rw: 'Only add custom UTMs alongside `gclid` if a third-party CRM specifically demands UTM strings.',
              why: 'Auto-tagging reduces manual mistakes and maximizes Google Ads + GA4 integration.',
            },
          }),
          quickQuizIds: ['q-m8-5'],
        }),
      ],
    },

    // =========================================================================
    // CHAPTER 6: Data Interpretation, Dashboards & Optimization
    // =========================================================================
    {
      id: 'm8-c6',
      moduleId: 'mod-8',
      number: 6,
      title: 'Data Interpretation, Dashboards & Optimization',
      description:
        'Turn raw GA4 and Search Console data into persuasive business decisions: statistical & contextual interpretation, storytelling in marketing reports, interactive dashboard design in Google Looker Studio, and iterative optimization loops.',
      estimatedHours: 2.5,
      topicsCovered: [
        'Data Interpretation',
        'Marketing Reporting',
        'Looker Studio Dashboards',
        'Marketing Optimization',
      ],
      lessons: [
        buildLesson({
          id: 'm8-c6-l1',
          moduleId: 'mod-8',
          chapterId: 'm8-c6',
          title: 'Data Interpretation, Looker Studio Dashboards & Optimization',
          durationMinutes: 150,
          level: 'advanced',
          introduction:
            'Nobody pays a marketer simply to export PDFs full of charts. Stakeholders pay for clarity: *What changed? Why did it change? What should we do Monday morning?* In this capstone lesson, you will master structured data interpretation, design clean executive dashboards in Google Looker Studio (free), and convert analytics insights into prioritized, measurable optimization experiments.',
          learningObjectives: [
            'Apply the "What → Why → So What → Now What" framework to every performance report.',
            'Spot common interpretation traps: correlation vs. causation, Simpson’s Paradox, seasonality, and tiny sample sizes.',
            'Design a 1-page interactive Looker Studio dashboard blending GA4, Search Console, and Google Sheets.',
            'Prioritize marketing optimization tests using an ICE (Impact, Confidence, Ease) backlog.',
          ],
          meaningAndDefinition:
            'Data interpretation is the analytical process of extracting accurate meaning, causes, and trade-offs from marketing metrics while accounting for context and statistical limits. Reporting and Looker Studio dashboards package those truths visually so stakeholders can scan health in 30 seconds and act immediately.',
          detailedExplanation: [
            'Every insight you write should follow the **4-Part Insight Framework**: (1) **What** happened (exact metric, delta, timeframe), (2) **Why** it likely happened (segmented evidence from device, channel, query, or landing page), (3) **So What** (estimated business/revenue impact), and (4) **Now What** (specific recommended action with owner and deadline). Replace "Traffic was up 12%" with a decisive 2-sentence action recommendation.',
            'Protect yourself against four classic **interpretation traps**: (a) **Small sample sizes** (1 purchase out of 10 clicks = 10% CVR—meaningless noise!); (b) **Correlation vs. causation** (ice cream sales and sunburns rise together because of summer, not each other); (c) **Seasonality** (comparing January gym signups to November); and (d) **Simpson’s Paradox** (overall CVR drops even though every individual device improved, simply because lower-converting mobile traffic grew share!).',
            '**Google Looker Studio** (formerly Data Studio) is free and connects natively to GA4, Search Console, and Google Sheets. Strong dashboards obey the **Inverted Pyramid layout**: Top row = 4–6 KPI Scorecards with comparison deltas (`↑ 14.2% MoM`) + interactive Date & Channel filter controls. Middle row = 1–2 Trend Time Series charts showing pacing and anomalies. Bottom row = Diagnostic Breakdown tables (Top Channels, Top Landing Pages, Top GSC Non-Brand Queries). Keep 1 audience per page (Executive Overview vs. SEO Deep Dive vs. Paid Acquisition).',
            'Analytics ends only when action begins. Convert your report findings into an **Optimization Backlog** scored on **ICE (Impact × Confidence × Ease, each 1–10)**. Ship the highest-scoring changes first (e.g., rewrite 3 high-impression low-CTR titles, fix mobile checkout button overlap, reallocate 15% of underperforming campaign spend), log the launch date as an annotation, and re-measure after a fair test window.',
          ],
          importantTerminology: [
            {
              term: 'Google Looker Studio',
              definition: 'Google’s free cloud BI and dashboarding tool connecting natively to GA4, GSC, Google Sheets, and BigQuery.',
              example: 'Automating a live weekly client dashboard that updates automatically without manual screenshots.',
            },
            {
              term: 'Simpson’s Paradox',
              definition: 'When an overall average moves in the opposite direction of every underlying segment because the mix/share of segments shifted.',
              example: 'Both desktop CVR and mobile CVR rose slightly, yet sitewide CVR fell because mobile share jumped from 45% to 70%.',
            },
            {
              term: 'Data Blending / Multi-Source View',
              definition: 'Combining metrics from separate connectors (e.g., GSC + GA4 + Google Sheets ad spend) inside one dashboard.',
              example: 'Showing Impressions, Clicks, Sessions, Revenue, and Manual Ad Spend side by side.',
            },
            {
              term: 'ICE Prioritization Score',
              definition: 'A rapid ranking method for optimization ideas averaging Impact, Confidence, and Ease (1–10 each).',
              example: 'Updating a high-traffic page title (I:7, C:9, E:10 → 8.7) beats rebuilding the entire checkout flow (I:9, C:6, E:2 → 5.7) as a quick win.',
            },
            {
              term: 'Annotation / Change Log',
              definition: 'A dated record of marketing changes (site redesign, ad launch, algorithm update, tracking fix) used to explain spikes and drops.',
              example: 'Logging "Mar 12: New cookie banner deployed" explains a 10% drop in recorded sessions instantly.',
            },
          ],
          howItWorks: [
            'Audit data freshness and completeness first (check for broken tags, `Unassigned` spikes, or missing date ranges).',
            'Slice trends by channel, device, landing page, and new/returning to discover the real story beneath headline averages.',
            'Build an interactive Looker Studio layout following the Inverted Pyramid: Filters → KPI Scorecards → Trend Lines → Diagnostic Tables.',
            'Write an Executive Summary slide/text box using **What → Why → So What → Now What** (no more than 5 bullets!).',
            'Turn insights into an ICE-scored Optimization Roadmap with clear owners, launch dates, and success KPIs.',
          ],
          whyBusinessesUseIt: [
            'Saves hours every week by replacing manual slide-deck screenshots with auto-updating Looker Studio dashboards.',
            'Turns passive reporting meetings into decisive resource-allocation sessions.',
            'Protects companies from overreacting to statistical noise or seasonality.',
            'Creates an institutional Change Log that speeds up root-cause debugging.',
          ],
          typesAndCategories: [
            {
              name: 'Executive Snapshot (1 Page)',
              description: '5-second health check for founders/leadership: Revenue/Leads, CAC/CPA, ROAS, Total Sessions, Non-Brand Organic Clicks.',
              example: 'Sent weekly via Looker Studio scheduled email PDF.',
            },
            {
              name: 'Channel & Acquisition View',
              description: 'Deep dive for performance marketers comparing GA4 `Session source / medium`, Key Events, and Google Sheets ad spend.',
              example: 'Used in weekly budget-reallocation standups.',
            },
            {
              name: 'SEO & Content View (GSC + GA4)',
              description: 'Combines GSC Clicks, Impressions, CTR, and Position with GA4 Landing Page engagement and assisted leads.',
              example: 'Tracks non-branded growth and quick-win title experiments.',
            },
          ],
          realWorldExamples: [
            {
              brandOrScenario: 'Avoiding a Premature Campaign Pause',
              context: 'A founder saw a new LinkedIn campaign had 0 conversions after 45 clicks and wanted to pause it immediately.',
              outcome: 'Calculating expected sample size (at 2% CVR, 45 clicks averages <1 conversion) and checking strong `Pricing Page` micro-conversions saved the campaign—by click 250 it delivered 3 enterprise demos worth $36k pipeline.',
              isSimulated: true,
            },
            {
              brandOrScenario: 'Executive Looker Studio Overhaul',
              context: 'An agency sent 14-page monthly PDF dumps that clients never read, leading to churn.',
              outcome: 'Replacing them with a 3-page Looker Studio dashboard (Executive Summary, Channel Performance, SEO + Next Month’s ICE Actions) lifted client retention and cut reporting prep from 6 hours to 30 minutes/month.',
              isSimulated: true,
            },
          ],
          professionalUseCases: [
            'Connecting GA4 Demo Property + sample Google Sheet spend data in Looker Studio for a live portfolio dashboard.',
            'Presenting quarterly business reviews (QBRs) anchored on What → Why → So What → Now What insights.',
            'Running continuous CRO/SEO sprints ranked by ICE score.',
          ],
          toolsRequired: [
            { name: 'Google Looker Studio', cost: 'Free', purpose: 'Build interactive, shareable live dashboards.' },
            { name: 'Google Analytics 4 Demo Property', cost: 'Free', purpose: 'Connect directly as a live data source in Looker Studio.' },
            { name: 'Google Search Console', cost: 'Free', purpose: 'Add pre-click organic query & position visualizations.' },
            { name: 'Google Sheets', cost: 'Free', purpose: 'Store change logs, ad spend inputs, target pacing, and ICE backlogs.' },
          ],
          toolTutorials: [
            {
              toolName: 'Google Looker Studio',
              costType: 'Free',
              requiresLiveAccount: false,
              steps: [
                'Go to lookerstudio.google.com → Create → Report.',
                'Add a Data Source: select the native **Google Analytics** connector → choose your Demo Account (`GA4 - Google Merchandise Store`) or your own property (you can also connect **Search Console** or a **Google Sheet**).',
                'Header Row: Insert a Report Title, a **Date range control** (default Last 28 Days), and a **Drop-down list control** bound to `Session default channel group`.',
                'KPI Row: Insert 5 **Scorecards** (`Sessions`, `Engagement rate`, `Key events`, `Total revenue`, `Average purchase revenue`). In Style/Setup, set Comparison Date Range to `Previous period` so green/red `%` arrows appear automatically.',
                'Middle Row: Insert a **Time series chart** plotting `Sessions` and `Total revenue` by `Date`.',
                'Bottom Row: Insert two **Tables** — (1) `Session source / medium` (metrics: Sessions, Engagement rate, Key events, Revenue) and (2) `Landing page` (sorted by Sessions with Revenue & Key event heatmaps enabled).',
                'Add a concise Text box titled "Executive Takeaways & Next Actions" applying What → Why → So What → Now What.',
              ],
              outputPreview: 'A live, filterable 1-page Marketing Analytics Dashboard connected directly to GA4 data with MoM comparison arrows and channel filtering.',
            },
          ],
          practicalDemonstration: {
            title: 'Turning Raw Charts into an ICE-Scored Action Plan',
            scenario: 'Monthly review of an online education site with GA4 + GSC data.',
            steps: [
              'Finding #1: Blog article `/ga4-guide` gets 8,500 GSC impressions at position 4.2, 1.9% CTR. Rewrite title/meta + add template preview. (Impact 7, Confidence 9, Ease 10 → ICE 8.7).',
              'Finding #2: Mobile `/checkout` CVR is 0.9% vs. 2.7% desktop. Move payment summary higher and enlarge CTA. (Impact 9, Confidence 8, Ease 5 → ICE 7.3).',
              'Finding #3: `Unassigned` channel absorbed 11% of traffic from mistagged social links. Deploy UTM Builder sheet. (Impact 6, Confidence 10, Ease 8 → ICE 8.0).',
              'Schedule all 3 in order, log launch dates in the Change Log, and evaluate uplift after 28 days.',
            ],
            sampleOutput:
              'Top Priority Queue: #1 Rewrite `/ga4-guide` snippet (ICE 8.7), #2 Roll out UTM Sheet governance (ICE 8.0), #3 Mobile checkout CTA UX fix (ICE 7.3).',
          },
          handsOnAssignment: {
            title: 'Sketch & Build Your 1-Page Executive Dashboard Blueprint',
            instructions: [
              'Connect GA4 Demo Property (or a Google Sheet dataset) inside Looker Studio, OR create a clean wireframe mockup in Google Sheets/Slides.',
              'Include 5 KPI scorecards with comparison deltas, 2 trend charts, and 2 diagnostic tables (Channel + Landing Page/GSC).',
              'Add an "Executive Summary" panel with 3 insights using What → Why → So What → Now What.',
              'Attach an ICE-scored list of 3 optimization actions for next month.',
            ],
            deliverable: 'A shareable Looker Studio link (or exported PDF/wireframe) plus a 3-action ICE Optimization Table.',
            estimatedMinutes: 50,
          },
          expectedPracticalOutput:
            'A stakeholder-ready, single-page interactive dashboard plan/prototype paired with narrative insights and a prioritized optimization backlog.',
          commonMistakes: [
            'Cramming 15+ charts, pie charts with 12 slices, and raw vanity counters onto one unreadable dashboard page.',
            'Sending dashboards with zero written interpretation—forcing busy executives to guess what matters.',
            'Declaring A/B tests or ad campaigns "winners/losers" on tiny sample sizes (e.g., 30 clicks).',
            'Failing to log campaign/website changes, causing future analysts to waste hours debugging unexplained spikes.',
          ],
          bestPractices: [
            'Follow the 5-Second Rule: a founder should understand whether marketing is winning or losing within 5 seconds of opening page 1.',
            'Limit color coding strictly: use your brand accent + neutral grays, reserving green/red ONLY for positive/negative performance deltas.',
            'Pair every Looker Studio report with a written What → Why → So What → Now What summary and owner-assigned next steps.',
          ],
          interviewQuestions: [
            {
              question: 'What makes a great Looker Studio marketing dashboard?',
              sampleAnswer: 'Audience focus and visual hierarchy: filters and 4–6 revenue-linked KPI scorecards with comparison deltas at the top, pacing/trend charts in the middle, diagnostic channel/landing-page tables at the bottom, minimal clutter, and a concise written takeaway box recommending next actions.',
            },
            {
              question: 'Explain Simpson’s Paradox in marketing analytics.',
              sampleAnswer: 'It occurs when an aggregated metric moves in the opposite direction of its underlying segments because traffic mix shifted—for example, sitewide CVR dropping even though both desktop and mobile CVRs improved, purely because lower-converting mobile grew from 40% to 75% of total traffic.',
            },
          ],
          faqs: [
            {
              question: 'Is Google Looker Studio really free?',
              answer: 'Yes. Looker Studio and its native Google connectors (GA4, Search Console, Google Sheets, Google Ads, BigQuery) are completely free. Third-party connectors for Meta/LinkedIn/TikTok often carry small subscription fees—or you can export CSVs into free Google Sheets and connect that sheet!',
            },
            {
              question: 'How often should I check my marketing dashboard?',
              answer: 'Check paid campaigns lightly 1–2× per week for anomalies, review channel trends monthly, and run strategic attribution/budget shifts quarterly. Refreshing dashboards hourly fuels knee-jerk decisions on noise.',
            },
          ],
          lessonSummary:
            'True marketing analytics turns data into revenue. Combine clean Looker Studio dashboards (Inverted Pyramid layout), disciplined interpretation (avoiding small-sample and mix-shift traps), crisp narrative summaries (What → Why → So What → Now What), and ICE-prioritized optimization experiments to close the loop.',
          quickFormulas: [
            { name: 'ICE Score', formula: '(Impact + Confidence + Ease) ÷ 3', note: 'Each scored 1–10; ranks optimization ideas objectively.' },
            { name: 'Period-over-Period % Change', formula: '((Current − Previous) ÷ Previous) × 100', note: 'Always pair % change with raw unit change.' },
          ],
          qaItems: buildSixCategoryQA('m8-c6', 'dashboards-optimization', {
            basic: {
              q: 'What are the four parts of an actionable marketing insight statement?',
              a: 'What happened → Why it happened → So What (business impact) → Now What (recommended action).',
              ex: 'Data alone states numbers; insight drives a decision.',
              rw: '"Mobile checkout CVR fell 18% MoM (What) after a sticky popup hid the Pay button (Why), risking ~$4,200/month (So What). Engineering will remove the popup on `/checkout` by Friday (Now What)."',
              why: 'Executives scan for clear actions and dollar impact, not raw chart dumps.',
            },
            intermediate: {
              q: 'What is the Inverted Pyramid layout for a Looker Studio dashboard?',
              a: 'Top row: Date/Channel filters + 4–6 core KPI scorecards with deltas. Middle row: Trend time-series charts. Bottom row: Granular breakdown tables (channels, landing pages, queries).',
              ex: 'Moves naturally from executive summary down to analyst diagnostics.',
              rw: 'A CEO stops after reading the top row; a channel manager scrolls down to inspect landing pages.',
              why: 'One clean page serves multiple decision speeds without visual clutter.',
            },
            advanced: {
              q: 'How can Simpson’s Paradox mislead a marketing manager?',
              a: 'Both Mobile CVR (+0.2%) and Desktop CVR (+0.3%) can improve, yet total Blended CVR drops because low-converting Mobile traffic surged from 45% to 75% of total sessions.',
              ex: 'A shifting traffic mix can make healthy UX improvements look like failures on a blended chart.',
              rw: 'Always segment conversion rate by Device Category and Channel before reverting a recent website redesign.',
              why: 'Segmentation protects against blaming the wrong variable.',
            },
            scenario: {
              q: 'How can you pull Meta Ads spend into a free Looker Studio dashboard alongside GA4 data without paying for a third-party connector?',
              a: 'Export weekly Meta Ads CSV spend/clicks into a Google Sheet, then connect that free Google Sheet to Looker Studio natively alongside GA4 and GSC.',
              ex: 'Google Sheets acts as a zero-cost lightweight data warehouse bridge.',
              rw: 'Blending `Session campaign` revenue from GA4 with `Campaign spend` from Google Sheets yields live ROAS and CPA completely free.',
              why: 'Resourceful analysts solve connector gaps without inflating tool budgets.',
            },
            interview: {
              q: 'Your team has 10 marketing optimization ideas from this month’s GA4 + GSC report. How do you decide what to ship first?',
              a: 'Score every idea on Impact, Confidence, and Ease (ICE, 1–10 each), pick the top 2–3 quick wins with high impact and low effort, log launch dates in a Change Log, and define the target KPI and test window before starting.',
              ex: 'Removes opinion bias and ensures steady weekly learning velocity.',
              rw: 'Rewriting 3 high-impression low-CTR title tags scores higher on Ease and Confidence than a 3-month homepage overhaul.',
              why: 'Structured prioritization separates senior strategists from ad-hoc marketers.',
            },
            faq: {
              q: 'Why shouldn’t I use pie charts with 10+ slices on a dashboard?',
              a: 'Human eyes struggle to compare thin angular wedges accurately. Use a horizontal bar chart or sorted table whenever you have more than 4–5 categories.',
              ex: 'A sorted table also shows exact sessions, conversion rate, and revenue in one glance.',
              rw: 'Switching a 12-channel pie chart to a sorted horizontal bar immediately reveals top 3 revenue drivers.',
              why: 'Chart readability accelerates accurate executive decisions.',
            },
          }),
        }),
      ],
    },
  ],

  // ===========================================================================
  // 7 PRACTICAL ASSIGNMENTS (a-m8-1 through a-m8-7)
  // ===========================================================================
  assignments: [
    {
      id: 'a-m8-1',
      moduleId: 'mod-8',
      chapterId: 'm8-c2',
      title: 'Explore the GA4 Demo Property & Inventory Events',
      objective:
        'Navigate the live GA4 Google Merchandise Store Demo Property comfortably and document its key reports, event types, and Key Events.',
      businessScenario:
        'You have joined an ecommerce growth team as a Junior Marketing Analyst. Before proposing optimizations, your manager asks you to map the current GA4 property structure and identify which tracked events matter for revenue.',
      skillsToLearn: [
        'Navigating GA4 standard reports and Admin hierarchy',
        'Classifying Automatic, Enhanced Measurement, Recommended, and Custom events',
        'Distinguishing vanity events from business-outcome Key Events',
      ],
      requiredTools: [
        { name: 'Google Analytics 4 Demo Property', cost: 'Free', url: 'https://support.google.com/analytics/answer/6367342' },
        { name: 'Google Sheets', cost: 'Free', url: 'https://sheets.google.com' },
      ],
      requiredResources: [
        'Free Google account to access the official GA4 Google Merchandise Store demo property',
        'Blank Google Sheet for your Event Inventory table',
      ],
      requiresLiveAccountOrBudget: 'No website or budget required—uses Google’s free official demo account.',
      stepByStepInstructions: [
        'Open the Google Analytics Demo Account help page and launch "GA4 - Google Merchandise Store".',
        'Set the date range to the last 28 completed days.',
        'Record the headline summary metrics from Reports Snapshot (Users, New Users, Average Engagement Time, Total Revenue).',
        'Open Reports → Engagement → Events and export or transcribe the top 12 events by Event Count.',
        'For each event, record Event Count, Total Users, Event Count per User, and classify it as Automatic, Enhanced Measurement, Recommended, or Custom.',
        'Highlight the 3 events you consider true macro Key Events and write 1 sentence explaining why `page_view` and `scroll` should NOT be marked as Key Events.',
        'Inspect Admin (read-only) and list 3 setup settings you would check on any real client property (e.g., 14-month retention, unwanted referrals, Key Event counting method).',
      ],
      expectedOutput:
        'A clean Google Sheet containing the 28-day property snapshot, a classified 12-row event inventory, Key Event selections, and a 3-point setup audit checklist.',
      exampleOutput:
        'Snapshot: 62,400 Users | $41,820 Revenue. Events: `page_view` (Automatic, 310k), `scroll` (Enhanced, 118k), `view_item` (Recommended, 84k), `add_to_cart` (Recommended, 9.2k), `purchase` (Recommended KEY EVENT, 540).',
      submissionRequirements: [
        'Shareable link or PDF export of the Google Sheet Event Inventory',
        '3-sentence reflection on how GA4’s event-based model differs from session-only analytics',
      ],
      evaluationCriteria: [
        'Accurate classification of event types',
        'Logical selection of macro Key Events vs. micro signals',
        'Clear, complete 28-day baseline snapshot',
      ],
      evaluationChecklist: [
        'Date range explicitly documented (last 28 days)',
        '12+ events captured with Event Count and Total Users',
        '3 macro Key Events justified clearly',
        '3 real-world GA4 audit checks listed',
      ],
      commonMistakes: [
        'Forgetting to record the exact date range used for the export.',
        'Marking high-volume navigation events (`page_view`, `user_engagement`) as Key Events.',
        'Confusing the Universal Analytics demo property concepts with GA4 event structure.',
      ],
      estimatedHours: 1,
    },
    {
      id: 'a-m8-2',
      moduleId: 'mod-8',
      chapterId: 'm8-c3',
      title: 'Analyze Website Traffic Trends & Anomalies',
      objective:
        'Perform a period-over-period traffic and engagement analysis inside GA4 to separate real momentum from weekly cycles and anomalies.',
      businessScenario:
        'Leadership asks: "Did our store actually perform better over the last 28 days compared to the prior 28 days—and which device drove the change?"',
      skillsToLearn: [
        'Running Period-over-Period comparisons in GA4',
        'Calculating % delta for volume AND efficiency metrics',
        'Diagnosing desktop vs. mobile behavioral differences',
      ],
      requiredTools: [
        { name: 'Google Analytics 4 Demo Property', cost: 'Free' },
        { name: 'Google Sheets', cost: 'Free' },
      ],
      requiredResources: [
        'GA4 Google Merchandise Store Demo Property (28-day comparison enabled)',
        'Google Sheets delta calculator template',
      ],
      stepByStepInstructions: [
        'In GA4 Demo Property, select Last 28 Days and toggle ON "Compare → Preceding period".',
        'Capture Current vs. Previous values and % change for: Sessions, Active Users, Engaged Sessions, Engagement Rate, Average Engagement Time, Purchases/Key Events, and Total Revenue.',
        'Calculate Revenue per Session (RPS) and GA4 Bounce Rate (`100% − Engagement Rate`) for both periods in Google Sheets.',
        'Apply a Device Category comparison (`Desktop` vs. `Mobile`) and note engagement rate and conversion rate gaps.',
        'Spot at least 1 spike or dip on the daily trend line and hypothesize what could explain it (weekday/weekend pattern, campaign launch, promo, or tracking issue).',
        'Write a crisp 1-paragraph executive summary using What → Why → So What.',
      ],
      expectedOutput:
        'A comparison table showing Current, Previous, Absolute Delta, and % Delta across 9 metrics, a Device split table, and a 1-paragraph executive takeaway.',
      exampleOutput:
        'Sessions rose +11.4% MoM while Revenue rose +6.2%, lowering RPS from $0.72 to $0.68 (-5.6%) because Mobile traffic share grew +8% while Mobile CVR remained 3x lower than Desktop.',
      submissionRequirements: [
        'Google Sheet or screenshot/table of the 28-day comparison',
        'Written 1-paragraph traffic trend narrative',
      ],
      evaluationCriteria: [
        'Accurate period-over-period % calculations',
        'Inclusion of BOTH volume and efficiency metrics (Engagement Rate, RPS, CVR)',
        'Nuanced device-level observation rather than headline-only summary',
      ],
      evaluationChecklist: [
        'Full 28-day comparison vs. previous 28 days used',
        'GA4 Bounce Rate and RPS calculated accurately',
        'Desktop vs. Mobile differences quantified',
        'At least 1 trend-line anomaly noted',
      ],
      commonMistakes: [
        'Comparing uneven date lengths (e.g., 14 days vs. 30 days) or including an incomplete "today".',
        'Reporting only Sessions while ignoring whether engagement or revenue moved in step.',
        'Forgetting that GA4 Bounce Rate is `1 − Engagement Rate`.',
      ],
      estimatedHours: 1,
    },
    {
      id: 'a-m8-3',
      moduleId: 'mod-8',
      chapterId: 'm8-c3',
      title: 'Identify & Compare Traffic Sources (User vs. Session Acquisition)',
      objective:
        'Distinguish first-touch discovery channels from session-closing channels and classify every traffic source into actionable budget decisions.',
      businessScenario:
        'The Marketing Director wants to know which channels actually discover new customers versus which channels close repeat buyers, so next quarter’s budget isn’t wasted.',
      skillsToLearn: [
        'Comparing User Acquisition (`First user...`) vs. Traffic Acquisition (`Session...`)',
        'Using `Session source / medium` for granular diagnosis',
        'Classifying channels into Scale, Optimize, Nurture, or Audit buckets',
      ],
      requiredTools: [
        { name: 'Google Analytics 4 Demo Property', cost: 'Free' },
        { name: 'Google Sheets', cost: 'Free' },
      ],
      requiredResources: [
        'GA4 Demo Property export of both Acquisition reports (last 28 days)',
      ],
      stepByStepInstructions: [
        'Open Reports → Acquisition → User acquisition and export the top channels (`First user default channel group`).',
        'Open Reports → Acquisition → Traffic acquisition, switch primary dimension to `Session source / medium`, and export the top 10 rows.',
        'Place both views side by side in Google Sheets and calculate Share of Sessions, Share of Revenue, Engagement Rate, and Revenue per Session (RPS) for each.',
        'Highlight any `Direct / (none)` or `Unassigned` rows and explain 2 realistic causes for each.',
        'Classify each of the top 6 sources into one bucket: Scale, Fix UX/Offer, Nurture, or Audit/Pause.',
        'Write 3 specific recommendations detailing how to reallocate effort or budget next month.',
      ],
      expectedOutput:
        'A multi-tab Google Sheet comparing First-User vs. Session acquisition across top sources, complete with RPS scores and a 4-bucket action classification.',
      exampleOutput:
        'Organic Search drives 42% of First Users (strong discovery) with $0.91 RPS → Scale SEO content. Direct represents 28% of sessions (likely dark social/untagged links) → Audit UTMs immediately.',
      submissionRequirements: [
        'Google Sheet with User Acquisition, Traffic Acquisition, and Source Matrix tabs',
        '3 prioritized channel recommendations',
      ],
      evaluationCriteria: [
        'Clear understanding of First-User vs. Session scope',
        'Accurate `Session source / medium` breakdown',
        'Actionable channel recommendations tied to RPS and Engagement Rate',
      ],
      evaluationChecklist: [
        'Both User and Traffic Acquisition reports analyzed',
        'Top 10 `source / medium` rows scored on Engagement & Revenue',
        '`Direct` and/or `Unassigned` risks addressed',
        '3 concrete budget/channel recommendations included',
      ],
      commonMistakes: [
        'Treating `Direct` traffic as 100% loyal customers typing the URL manually.',
        'Judging discovery channels purely by last-session purchases.',
        'Forgetting to change `Session default channel group` to `Session source / medium`.',
      ],
      estimatedHours: 1.5,
    },
    {
      id: 'a-m8-4',
      moduleId: 'mod-8',
      chapterId: 'm8-c3',
      title: 'Analyze Landing Page Performance & Drop-Offs',
      objective:
        'Pinpoint high-traffic, low-converting entry pages in GA4 and pair them with Search Console CTR insights to build prioritized page-level fixes.',
      businessScenario:
        'Traffic is steady, yet revenue growth stalled. Rather than buying more clicks, your team wants to plug the biggest "leaky buckets" among existing entry pages.',
      skillsToLearn: [
        'Auditing the GA4 Landing Page report with secondary dimensions',
        'Spotting high-volume, low-engagement/low-CVR leaky buckets',
        'Connecting pre-click GSC metrics (impressions, CTR, position) to post-click UX fixes',
      ],
      requiredTools: [
        { name: 'Google Analytics 4 Demo Property', cost: 'Free' },
        { name: 'Google Search Console', cost: 'Free' },
        { name: 'Google Sheets', cost: 'Free' },
      ],
      requiredResources: [
        'GA4 Landing Page CSV export (top 20 landing pages, last 28 days)',
        'Optional GSC query data or sample query metrics for cross-reference',
      ],
      stepByStepInstructions: [
        'In GA4 Demo Property, open Reports → Engagement → Landing page (last 28 days).',
        'Export or record the top 20 landing pages including Sessions, Average Engagement Time per Session, Key Events, and Total Revenue.',
        'Add `Device category` as a secondary dimension in GA4 to check whether any top-5 page performs drastically worse on Mobile.',
        'Compute each page’s Revenue per Session (RPS) and Key Event Rate in Google Sheets; compute the median across all 20 pages.',
        'Tag the top 3 **Winner Pages** (high volume + high RPS) and top 3 **Leaky Bucket Pages** (high volume + below-median Engagement/RPS).',
        'For each Leaky Bucket page, prescribe 2 specific UX, CTA, message-match, or GSC Title/CTR improvements.',
      ],
      expectedOutput:
        'A ranked 20-page Landing Page Performance matrix highlighting 3 Winners, 3 Leaky Buckets, mobile discrepancies, and specific optimization hypotheses.',
      exampleOutput:
        'Leaky Bucket: `/sale-clearance` (4,200 sessions, 29s engagement, $0.14 RPS vs. $0.70 median). Mobile CVR is 0.2%. Hypothesis: Add size filters above the fold and shrink promo banner height to lift RPS to $0.35 (+$880/mo).',
      submissionRequirements: [
        'Google Sheet with 20 landing pages, formulas, and Winner/Leaky tags',
        'UX + SEO optimization hypothesis for the top 3 leaky pages',
      ],
      evaluationCriteria: [
        'Correct distinction between Landing Pages (entry) and Pages & Screens (all views)',
        'Data-backed identification of leaky buckets using median/average benchmarks',
        'Specific, testable optimization hypotheses rather than vague advice ("improve UX")',
      ],
      evaluationChecklist: [
        '20 landing pages analyzed with engagement and revenue',
        'Secondary dimension (`Device category`) checked on top pages',
        '3 Winners and 3 Leaky Buckets clearly tagged',
        '2 concrete hypotheses per leaky page',
      ],
      commonMistakes: [
        'Using the `Pages and screens` report instead of `Landing page`.',
        'Flagging tiny pages (e.g., 12 sessions) as leaky buckets—always prioritize high volume × low efficiency.',
        'Suggesting generic fixes like "make it prettier" instead of specific CTA/speed/intent adjustments.',
      ],
      estimatedHours: 1.5,
    },
    {
      id: 'a-m8-5',
      moduleId: 'mod-8',
      chapterId: 'm8-c5',
      title: 'Build a Standardized UTM Tracking Sheet',
      objective:
        'Design an automated, error-proof UTM Builder and Campaign Registry in Google Sheets that enforces team-wide naming conventions aligned with GA4.',
      businessScenario:
        'Your marketing team is launching a Q2 promotional campaign across Email, Meta Ads, LinkedIn Organic, YouTube, an influencer blog, and printed flyers with QR codes. Last quarter, inconsistent tagging caused 19% of traffic to land in `Unassigned`.',
      skillsToLearn: [
        'Designing GA4 Default Channel Grouping-safe UTM taxonomies',
        'Using Google Sheets Data Validation dropdowns and string formulas (`LOWER`, `SUBSTITUTE`, `IF`)',
        'Governance rules (no internal UTMs, no PII, lowercase-only)',
      ],
      requiredTools: [
        { name: 'Google Sheets', cost: 'Free', url: 'https://sheets.google.com' },
      ],
      requiredResources: [
        'Google’s GA4 Default Channel Grouping reference rules',
      ],
      stepByStepInstructions: [
        'Create a Google Sheet titled "Q2 Campaign UTM Builder & Governance Registry".',
        'Build Tab 1 ("Governance & Allowed Values"): define your naming rules (lowercase, underscores/hyphens, no spaces, no internal links, no PII) and list approved dropdown values for `utm_source` and GA4-safe `utm_medium` (`cpc`, `paid_social`, `organic_social`, `email`, `referral`, `affiliate`).',
        'Build Tab 2 ("UTM Builder"): add columns Date, Owner, Channel Label, Base URL, Source (dropdown), Medium (dropdown), Campaign, Content, Term, Final Tagged URL, and Status/Notes.',
        'Write an automated formula in Final Tagged URL that checks whether `?` already exists in the Base URL, strips whitespace, forces lowercase, replaces spaces with underscores, and appends only non-empty optional parameters (`utm_content`, `utm_term`).',
        'Generate 12 ready-to-launch campaign URLs covering: 2 Email newsletter CTAs (comparing hero button vs. footer text link), 3 Paid Social ad creatives, 2 Organic LinkedIn posts, 1 YouTube description link, 2 Partner/Influencer links, and 2 QR code print placements.',
        'Test 2 generated URLs in a browser bar to confirm valid syntax (`?` once, `&` separators, zero spaces).',
      ],
      expectedOutput:
        'A reusable, formula-automated Google Sheets UTM Builder containing 12 clean, channel-aligned URLs and a 1-tab team governance policy.',
      exampleOutput:
        '`https://brand.com/summer-offer?utm_source=newsletter&utm_medium=email&utm_campaign=2026_q2_summer_offer&utm_content=hero_cta`',
      submissionRequirements: [
        'Shareable Google Sheet link (view access) showing live formulas and dropdowns',
        '12 validated campaign links plus completed Governance tab',
      ],
      evaluationCriteria: [
        'Formulas properly handle lowercase conversion, spaces, optional parameters, and existing `?`',
        'All `utm_medium` values cleanly map to GA4 Default Channel Groups',
        'Zero PII, zero internal links, and clear `utm_content` A/B differentiation',
      ],
      evaluationChecklist: [
        'Data Validation dropdowns active on Source & Medium',
        'Live concatenation formula tested with empty and filled optional columns',
        '12 diverse campaign URLs across 5+ channels',
        'No spaces, uppercase letters, or malformed `?`/`&` separators',
      ],
      commonMistakes: [
        'Hardcoding `?` even when a Base URL already contains query parameters.',
        'Using non-standard mediums like `fb_ads` or `e_blast` that dump sessions into `Unassigned`.',
        'Tagging links manually without formulas, inviting human typos.',
      ],
      estimatedHours: 1,
    },
    {
      id: 'a-m8-6',
      moduleId: 'mod-8',
      chapterId: 'm8-c6',
      title: 'Create a Looker Studio Dashboard Plan & Mockup',
      objective:
        'Architect and prototype a clean, executive-ready 1-page Marketing Analytics Dashboard connecting GA4, Search Console, and Google Sheets concepts.',
      businessScenario:
        'Your founder hates wading through 15-page slide decks and asks for a single automated view showing marketing health in under 30 seconds every Monday morning.',
      skillsToLearn: [
        'Applying the Inverted Pyramid dashboard layout',
        'Selecting the right chart type for each analytical question',
        'Connecting GA4 Demo Property (and/or Google Sheets) inside Looker Studio',
      ],
      requiredTools: [
        { name: 'Google Looker Studio', cost: 'Free', url: 'https://lookerstudio.google.com' },
        { name: 'Google Analytics 4 Demo Property', cost: 'Free' },
        { name: 'Google Sheets', cost: 'Free' },
      ],
      requiredResources: [
        'Free Google account for Looker Studio',
        'GA4 Google Merchandise Store connector (or sample Google Sheet dataset)',
      ],
      stepByStepInstructions: [
        'Define the single primary audience (Founder/Executive, SEO Lead, or Paid Media Manager) and write the 5 core questions the dashboard MUST answer.',
        'Create a new Looker Studio report connected to the **GA4 - Google Merchandise Store** demo property (or sketch a detailed annotated wireframe if you prefer building offline first—live Looker Studio link strongly encouraged for your portfolio!).',
        'Top Controls & KPI Row: place a Date Range Control, a Channel Dropdown filter, and 5 Scorecards with `Previous period` comparison arrows (`Sessions`, `Engagement rate`, `Key events`, `Total revenue`, `Revenue per session`).',
        'Middle Trend Row: add a dual-metric Time Series chart (`Sessions` & `Total revenue` over time) and 1 horizontal Bar Chart (`Revenue by Session default channel group`).',
        'Bottom Diagnostic Row: add 2 compact sorted Tables — (1) `Session source / medium` performance table and (2) `Landing page` performance table (plus a planned GSC Non-Brand Queries block).',
        'Add a dedicated "Weekly Insights & Action Log" text panel explaining how the dashboard feeds What → Why → So What → Now What decisions.',
      ],
      expectedOutput:
        'A clean, single-page live Looker Studio dashboard (shareable link or exported PDF) paired with a short Dashboard Spec noting metric formulas, data sources, and refresh cadence.',
      exampleOutput:
        '1-page cyan/slate executive canvas: 5 green/red delta scorecards at top, 28-day revenue trend + channel bars in center, Source/Medium & Landing Page tables at bottom, plus a 3-bullet action box.',
      submissionRequirements: [
        'Shareable Looker Studio URL or PDF export (or high-fidelity annotated wireframe)',
        'Dashboard Specification table mapping each widget → Metric/Dimension → Data Source → Business Question',
      ],
      evaluationCriteria: [
        'Clean Inverted Pyramid hierarchy passing the 5-Second Rule',
        'Proper chart choices (no 10-slice pie charts)',
        'Consistent comparison periods and clutter-free visual styling',
      ],
      evaluationChecklist: [
        'Interactive Date + Channel filters included',
        '5 KPI scorecards with comparison deltas',
        'Trend chart + horizontal bar + 2 diagnostic tables',
        'Dedicated narrative takeaway box included',
      ],
      commonMistakes: [
        'Packing 15 widgets onto a cramped canvas until labels truncate.',
        'Using bright rainbow colors instead of neutral styling + meaningful green/red deltas.',
        'Leaving default ugly widget names (`totalRevenue`) instead of clean human labels (`Total Revenue`).',
      ],
      estimatedHours: 1.5,
    },
    {
      id: 'a-m8-7',
      moduleId: 'mod-8',
      chapterId: 'm8-c6',
      title: 'Final Performance Analysis Report (Marketing Analytics Report)',
      objective:
        'Synthesize GA4 acquisition/engagement/landing-page data, Search Console visibility concepts, UTM governance recommendations, and a Looker Studio dashboard into one executive-ready portfolio deliverable.',
      businessScenario:
        'Acting as the Lead Marketing Analyst for the Google Merchandise Store (or your own verified website/client project), deliver a comprehensive Monthly Performance Analysis Report to the VP of Marketing containing verified metrics, root-cause diagnostics, executive narrative, and an ICE-prioritized 30-day optimization roadmap.',
      skillsToLearn: [
        'End-to-end marketing analytics synthesis across GA4, GSC, UTMs, and Looker Studio',
        'Executive storytelling using What → Why → So What → Now What',
        'Prioritizing growth experiments with ICE scoring and KPI targets',
      ],
      requiredTools: [
        { name: 'Google Analytics 4 Demo Property', cost: 'Free' },
        { name: 'Google Search Console', cost: 'Free' },
        { name: 'Google Looker Studio', cost: 'Free' },
        { name: 'Google Sheets', cost: 'Free' },
      ],
      requiredResources: [
        'Outputs from Assignments a-m8-1 through a-m8-6',
        'Your clean Google Sheet calculations and Looker Studio dashboard link/screenshots',
      ],
      isFinalDeliverable: true,
      stepByStepInstructions: [
        'Page 1 — Executive Summary: State report period (28-day vs. prior 28 days), top 5 KPIs with % deltas, and 3 headline takeaways using **What → Why → So What → Now What**.',
        'Page 2 — Data Health & Measurement Audit: Document GA4 property hygiene checks (Key Events, retention, unwanted referrals) and summarize your standardized UTM Governance rules.',
        'Page 3 — Acquisition & Audience Performance: Compare User vs. Traffic Acquisition (`Session source / medium`), highlight top revenue vs. discovery channels, and note Desktop vs. Mobile performance gaps.',
        'Page 4 — Landing Pages & Search Visibility (GSC): Highlight top 3 Winner vs. 3 Leaky Bucket landing pages, plus 3 striking-distance or low-CTR search query opportunities (live GSC or realistic labeled dataset).',
        'Page 5 — Dashboard Prototype & 30-Day ICE Optimization Roadmap: Embed your Looker Studio dashboard link/visual and present a table of 5 ICE-scored optimization experiments (Action, Owner, Expected Impact, Confidence, Ease, Target KPI, Launch Date, Review Window).',
      ],
      expectedOutput:
        'A polished, portfolio-grade 5-page Marketing Analytics Report (PDF, Slides, or Notion/Doc) ready to present in job interviews or client pitches.',
      exampleOutput:
        'Executive-ready report: "+11.4% sessions but -5.6% RPS due to mobile share shift; 5 ICE-ranked fixes projected to lift monthly revenue by +$4,800 within 30 days."',
      submissionRequirements: [
        '5-page exported PDF or shareable Doc/Slides link of the final Marketing Analytics Report',
        'Embedded links to your supporting Google Sheets (Measurement Plan, UTM Builder, Calculations) and Looker Studio dashboard',
        'Clearly labeled note stating whether data is from the GA4 Demo Property (simulated/demo) or a live property',
      ],
      evaluationCriteria: [
        'Accuracy and internal consistency of all numbers, dates, and formulas across pages',
        'Depth of diagnosis (User vs. Session scope, Device splits, Landing pages, GSC pre-click context)',
        'Clarity and persuasion of What → Why → So What → Now What storytelling',
        'Realism and measurability of the 5-item ICE Optimization Roadmap',
      ],
      evaluationChecklist: [
        'Exact reporting window and comparison period stated on Page 1',
        'All 5 sections complete: Summary, Data/UTM Health, Acquisition/Audience, Landing Pages/GSC, Looker Studio + ICE Roadmap',
        'At least 3 visual charts/screenshots embedded cleanly',
        '5 ICE-scored experiments with owners, target KPIs, and review dates',
        'Demo vs. live data clearly disclosed',
      ],
      commonMistakes: [
        'Submitting raw tables without explaining What → Why → So What → Now What.',
        'Mixing mismatched date ranges between charts (e.g., 7 days on one chart, 28 days on another).',
        'Listing optimization tasks with zero target KPI or success timeline.',
      ],
      estimatedHours: 1.5,
    },
  ],

  examQuestionIds: ['q-m8-1', 'q-m8-2', 'q-m8-3', 'q-m8-4', 'q-m8-5'],
};
