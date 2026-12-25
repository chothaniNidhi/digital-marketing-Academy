import { Module } from '../../types/lms';
import { buildLesson, buildSixCategoryQA } from '../contentHelpers';

export const module2: Module = {
  id: 'mod-2',
  number: 2,
  code: 'MOD-02',
  title: 'Market Research + Customer and Competitor Analysis',
  shortTitle: 'Market Research',
  description:
    'Learn to turn raw market signals into actionable marketing strategy. Conduct primary and secondary research, segment audiences, build evidence-based customer personas, audit competitor websites, social accounts, and live ad libraries, evaluate demand trends, and deliver a client-ready Market Research and Competitor Analysis Report using 100% free tools.',
  durationHours: 10,
  theoryHours: 2.5,
  practicalHours: 7.5,
  difficulty: 'beginner',
  skillKey: 'market_research',
  finalDeliverableTitle: 'Market Research and Competitor Analysis Report',
  accentColor: '#0284c7',
  tools: [
    {
      name: 'Google Search',
      cost: 'Free',
      note: 'Search operators, People Also Ask, autocomplete mining, and public industry source discovery.',
    },
    {
      name: 'Google Trends',
      cost: 'Free',
      note: 'Relative search interest, seasonality curves, regional demand comparison, and rising queries.',
    },
    {
      name: 'Google Forms',
      cost: 'Free',
      note: 'Primary quantitative surveys and structured qualitative feedback collection.',
    },
    {
      name: 'Google Sheets',
      cost: 'Free',
      note: 'Survey coding, competitor comparison matrices, SWOT scoring, and summary charts.',
    },
    {
      name: 'Google Maps',
      cost: 'Free',
      note: 'Local competitor discovery, review-mining for pain points, hours, and service positioning.',
    },
    {
      name: 'Meta Ad Library',
      cost: 'Free',
      note: 'Public inspection of active Facebook and Instagram ads, hooks, formats, and messaging.',
    },
    {
      name: 'Google Ads Transparency Center',
      cost: 'Free',
      note: 'Public archive of verified advertisersâ€™ active Search, Display, and YouTube ad creatives.',
    },
  ],
  chapters: [
    {
      id: 'm2-c1',
      moduleId: 'mod-2',
      number: 1,
      title: 'Market Research Foundations',
      description:
        'Build a rigorous foundation in why marketers research before spending budget, and learn when to deploy primary vs secondary and qualitative vs quantitative methods.',
      estimatedHours: 1.5,
      topicsCovered: [
        'Introduction to Market Research',
        'Importance of Market Research',
        'Primary Research',
        'Secondary Research',
        'Qualitative Research',
        'Quantitative Research',
      ],
      lessons: [
        buildLesson({
          id: 'm2-c1-l1',
          moduleId: 'mod-2',
          chapterId: 'm2-c1',
          title: 'Research Types, Methods & Evidence-Based Decisions',
          durationMinutes: 90,
          level: 'beginner',
          introduction:
            'Every strong marketing campaign begins long before you open an ads manager or publish a single post. Market research is the discipline of replacing founder assumptions and guesswork with verifiable customer and market evidence. In this lesson, you will master the core research pillarsâ€”primary, secondary, qualitative, and quantitativeâ€”and learn how to design a practical, zero-budget research plan for any business.',
          learningObjectives: [
            'Define market research and explain how it lowers wasted ad spend, weak product positioning, and messaging mismatches.',
            'Differentiate clearly between primary vs secondary research and identify when each method delivers the best ROI.',
            'Distinguish qualitative from quantitative research and combine both in a mixed-methods workflow.',
            'Design a concise, unbiased Google Forms survey and mine public secondary sources with Google Search and Google Maps.',
            'Translate raw research observations into concrete, prioritized marketing decisions.',
          ],
          meaningAndDefinition:
            'Market research is the systematic process of gathering, analyzing, and interpreting information about a target market, its customers, competitors, and demand environment to guide business and marketing decisions. Rather than asking "What creative sounds clever to our team?", market research asks "What problem does our buyer already care enough about to solve, how do they describe it in their own words, and what evidence proves they will act?"',
          detailedExplanation: [
            'Introduction to Market Research: Think of market research as the diagnostic phase before writing a marketing prescription. A doctor runs tests before choosing a treatment; a marketer collects market signals before committing budget to channels, offers, landing pages, or content themes. Research covers four domains: market size and trends, customer needs and objections, competitor strengths and gaps, and channel or pricing fit.',
            'Importance of Market Research: Without research, teams fall prey to confirmation bias (noticing only evidence that supports their idea) and the false-consensus effect (assuming everyone thinks like the founder). Good research clarifies which audience to prioritize, sharpens value propositions, uncovers high-converting customer vocabulary, flags saturated angles to avoid, and establishes baseline hypotheses before launching paid campaigns.',
            'Primary Research: Primary research means collecting brand-new data directly from your target audience for your specific question. Methods include Google Forms surveys, 1-on-1 customer interviews, WhatsApp/email polls, sales-call notes, usability checks, and live landing-page waitlists. It is tailor-made and current, though slower and requiring careful sample design to avoid bias.',
            'Secondary Research: Secondary research (desk research) analyzes data that already exists and was gathered by someone else. Examples include government census data, published industry reports, Google Search results, Google Trends curves, competitor websites, customer reviews on Google Maps or marketplaces, Reddit/forum threads, and academic articles. It is fast, free, and ideal for initial market framing before you spend time designing primary studies.',
            'Qualitative Research: Qualitative research explores the "why," "how," and emotional context behind behavior using non-numeric dataâ€”interview transcripts, open-ended survey responses, Google Maps review text, support tickets, and social comments. Small sample sizes (often 8â€“15 thoughtful interviews or 30â€“50 rich reviews) reveal recurring themes, objections, triggers, and exact phrasing you can mirror in headlines and ads.',
            'Quantitative Research: Quantitative research measures the "what," "how many," and "how often" using structured, numeric dataâ€”multiple-choice survey percentages, Likert-scale ratings (1â€“5), pricing tier selections, review star distributions, and relative search-interest indices. Larger samples improve statistical reliability so you can rank priorities rather than relying on the loudest anecdote.',
          ],
          importantTerminology: [
            {
              term: 'Market Research',
              definition:
                'Systematic collection and interpretation of data about customers, competitors, demand, and market conditions to reduce decision risk.',
              example: 'Running a survey and review audit before launching a new meal-prep subscription.',
            },
            {
              term: 'Primary Research',
              definition:
                'Original, first-hand data collected directly by your team for a specific marketing question.',
              example: 'Interviewing 10 recent buyers about why they switched from a rival brand.',
            },
            {
              term: 'Secondary Research',
              definition:
                'Existing data compiled by third parties and repurposed to understand context, trends, or benchmarks.',
              example: 'Analyzing public Google Maps reviews and industry summaries before running a survey.',
            },
            {
              term: 'Qualitative Research',
              definition:
                'Exploratory, non-numeric research focused on motivations, attitudes, friction points, and buyer language.',
              example: 'Tagging recurring complaints in 40 verified 2-star and 3-star clinic reviews.',
            },
            {
              term: 'Quantitative Research',
              definition:
                'Structured, numeric research that counts, compares, and ranks patterns across a sample.',
              example: 'Finding that 62% of 80 simulated survey respondents chose "fast delivery" over "lowest price."',
            },
            {
              term: 'Confirmation Bias',
              definition:
                'The tendency to seek or emphasize evidence that confirms an existing belief while ignoring contradictory facts.',
              example: 'Asking friends "Would you buy my awesome app?" instead of asking how they currently solve the problem.',
            },
            {
              term: 'Leading Question',
              definition:
                'A survey or interview prompt worded in a way that nudges respondents toward a desired answer.',
              example: '"How frustrated are you with overpriced gyms?" instead of "How satisfied are you with your current fitness routine?"',
            },
            {
              term: 'Mixed-Methods Research',
              definition:
                'Combining qualitative depth with quantitative scale to explain both what is happening and why.',
              example: 'Running interviews to discover top objections, then a survey to measure which objection affects the most buyers.',
            },
          ],
          howItWorks: [
            'Step 1 â€” Define the decision: State one clear business question (e.g., "Which customer segment and offer angle should our local coffee subscription lead with?").',
            'Step 2 â€” Start with secondary desk research: Gather existing facts quickly via Google Search, Google Trends, and Google Maps reviews to avoid re-asking already-public answers.',
            'Step 3 â€” Spot unknowns and form hypotheses: List specific gaps that desk research could not answer (e.g., willingness to pay or switching triggers).',
            'Step 4 â€” Run qualitative discovery: Read customer reviews, forum posts, or run 5â€“10 short interviews to collect real-world phrasing and emotional drivers.',
            'Step 5 â€” Validate quantitatively: Build a short, neutral Google Forms survey (8â€“12 questions, 2â€“3 minutes to complete) to measure how widespread each theme is.',
            'Step 6 â€” Synthesize into action: Organize findings in Google Sheets and translate each top pattern into one concrete messaging, offer, pricing, or channel recommendation.',
          ],
          whyBusinessesUseIt: [
            'Prevents wasting paid media budget on audiences that do not feel urgent pain.',
            'Uncovers exact customer words ("Voice of Customer") that lift ad and landing-page clarity.',
            'Reveals unmet competitor gapsâ€”such as hidden fees, poor support, or inflexible packages.',
            'Provides objective evidence for aligning founders, sales teams, designers, and agencies.',
            'Reduces product-launch failure risk by testing positioning assumptions cheaply first.',
          ],
          typesAndCategories: [
            {
              name: 'Primary â€” Exploratory & Descriptive',
              description: 'First-hand data captured straight from prospects, current buyers, or churned customers.',
              example: '15-minute discovery calls, Google Forms questionnaires, post-purchase "How did you hear about us?" polls.',
            },
            {
              name: 'Secondary â€” Internal & External',
              description: 'Pre-existing internal logs (CRM, support tickets) or public external sources (reports, search results, reviews).',
              example: 'Public marketplace Q&A threads, Google Search results, industry association briefs, Google Trends.',
            },
            {
              name: 'Qualitative â€” Why & How',
              description: 'Open-ended narratives that capture emotions, switching triggers, hesitations, and vocabulary.',
              example: 'Interview transcripts, social comment threads, 1-star to 5-star Google Maps review analysis.',
            },
            {
              name: 'Quantitative â€” How Many & How Much',
              description: 'Closed-ended metrics and distributions that let you rank problems and measure consensus.',
              example: 'Multiple-choice Google Forms tallies, Likert rating averages, price-range bucket distributions.',
            },
          ],
          realWorldExamples: [
            {
              brandOrScenario: 'FreshTiffin Co. (Simulated Local Meal-Prep Brand)',
              context:
                'Before launching Instagram ads, the founder assumed office workers mainly wanted "cheap daily lunches." Desk research on 60 public category reviews plus a simulated Google Forms survey (n = 50 respondents) tested meal priorities.',
              outcome:
                'Illustrative finding: 64% prioritized "consistent hygiene & on-time delivery before 1:00 PM" while only 22% ranked "lowest price" first. Shifting ad copy from "Cheapest lunch box" to "Guaranteed on-time, home-style lunch" aligned directly with buyer anxiety.',
              isSimulated: true,
            },
            {
              brandOrScenario: 'ClearStride Running (Simulated D2C Footwear Concept)',
              context:
                'The team mixed qualitative review mining from running forums with a short preference survey comparing cushioning, durability, and colorways for beginner runners.',
              outcome:
                'Illustrative finding: Qualitative notes repeatedly mentioned "heel pain after 5 km," giving copywriters a specific headline problem statement instead of vague claims like "engineered performance."',
              isSimulated: true,
            },
          ],
          professionalUseCases: [
            'Agency discovery sprint during week 1 of onboarding a new retainer client.',
            'Pre-launch validation for a new e-commerce SKU, online course, or SaaS feature.',
            'Refreshing underperforming landing-page copy by replacing generic slogans with buyer objections.',
            'Evaluating entry into a new city or neighborhood for a local service business.',
            'Preparing executive pitch decks backed by structured evidence rather than opinions.',
          ],
          toolsRequired: [
            { name: 'Google Search', cost: 'Free', purpose: 'Locate public studies, forum discussions, FAQ questions, and category benchmarks.' },
            { name: 'Google Maps', cost: 'Free', purpose: 'Mine real customer reviews of local competitors for recurring praise and complaints.' },
            { name: 'Google Forms', cost: 'Free', purpose: 'Collect primary qualitative and quantitative survey responses with automatic summary charts.' },
            { name: 'Google Sheets', cost: 'Free', purpose: 'Clean survey data, tag qualitative themes, and calculate percentages and rankings.' },
          ],
          toolTutorials: [
            {
              toolName: 'Google Forms',
              costType: 'Free',
              requiresLiveAccount: false,
              steps: [
                'Go to forms.google.com and click Blank form. Title it neutrally (e.g., "Quick Study: How You Choose a Local Coffee Subscription") so it does not reveal your pitch.',
                'Add 1 screening question first to confirm the respondent fits your target market (e.g., "How often do you buy ground or whole-bean coffee?").',
                'Add 5â€“6 quantitative closed-ended questions (multiple choice, checkboxes, or 1â€“5 Linear scale) covering current behavior, top criteria, frequency, and monthly spend range.',
                'Add 2 qualitative open-ended Paragraph questions (e.g., "What frustrates you most about your current option?" and "What almost stopped you from trying a new brand?").',
                'Preview the form to confirm it takes under 3 minutes, avoid leading phrasing, and turn off "Collect email addresses" unless respondents opt in for a follow-up.',
                'Click Responses â†’ Link to Sheets to store every reply in Google Sheets for tagging and pivot-style summaries.',
              ],
              outputPreview:
                'A 9-question unbiased survey capturing both quantitative percentages (e.g., criterion priority rankings) and qualitative Voice-of-Customer quotes linked directly to a Google Sheet.',
            },
            {
              toolName: 'Google Search',
              costType: 'Free',
              requiresLiveAccount: false,
              steps: [
                'Search broad category queries plus buyer-intent modifiers such as "[category] problems", "[category] review", or "[category] vs".',
                'Use exact-match quotes and site filters such as site:reddit.com "[category]" "worth it" or site:reddit.com "[category]" "frustrated" to surface unfiltered qualitative discussions.',
                'Expand 4â€“6 "People Also Ask" questions to capture the exact wording prospects use when researching solutions.',
                'Paste promising URLs and key verbatim quotes into a Google Sheets "Secondary Research Log" with columns: Source, Date, Type (Quant/Qual), Insight, Marketing Implication.',
              ],
              outputPreview:
                'A structured desk-research table containing 15â€“25 sourced insights, common buyer questions, and verbatim language patterns.',
            },
          ],
          practicalDemonstration: {
            title: 'Mixed-Methods Research Mini-Audit (Simulated Brand: Kaveri Cold Brew)',
            scenario:
              'Kaveri Cold Brew is a simulated ready-to-drink coffee startup deciding whether to market itself as a productivity booster for remote workers or a low-sugar gym pre-workout.',
            steps: [
              'Secondary Qualitative Pass: Collected 25 public review comments from the ready-to-drink coffee category (illustrative) and tagged recurring themes in Google Sheets.',
              'Secondary Quantitative Pass: Checked relative query themes on Google Search ("cold brew low sugar" vs "cold brew work focus") to observe phrasing frequency.',
              'Primary Survey Draft: Created an 8-question Google Form with 6 quantitative choice questions and 2 open-ended friction questions.',
              'Illustrative Sample Synthesis (n = 40 simulated responses): 58% drank iced coffee during mid-afternoon work slumps, 28% pre-workout; top complaint was "too sweet / artificial aftertaste" (45%).',
              'Decision Output: Position primary campaign around "Clean afternoon focusâ€”zero syrupy aftertaste" and test gym angle only as a secondary ad set.',
            ],
            sampleOutput:
              'Research Summary Table (Illustrative/Simulated Data)\n- Primary Audience Signal: Remote professionals, mid-afternoon slump (58% of n=40 simulated replies)\n- Top Objection: Overly sweet / artificial aftertaste (45%)\n- Exact Buyer Phrase: "I want real coffee taste without feeling wired and crashing."\n- Recommended Headline Test: "Smooth Afternoon Focus. Zero Syrupy Aftertaste."',
            note: 'All survey percentages in this demonstration are clearly simulated/illustrative examples to model the analytical format without fabricating real company data.',
          },
          handsOnAssignment: {
            title: 'Build a One-Page Research Plan & 8-Question Google Form',
            instructions: [
              'Pick one business idea, local business, or fictional brand you want to use across Module 2.',
              'Write one clear research decision question (what decision will this research help you make?).',
              'Log 5 secondary research insights using Google Search or Google Maps reviews, marking each as Qualitative or Quantitative.',
              'Create an 8-question Google Form containing 1 screener, 5 closed-ended quantitative questions, and 2 open-ended qualitative questions.',
              'Double-check every question to remove leading words and confirm unbiased answer options (always include "Other" or "Not applicable" where logical).',
            ],
            deliverable: 'Link or screenshot of your Google Form plus a 5-row Secondary Research Log in Google Sheets.',
            estimatedMinutes: 35,
          },
          expectedPracticalOutput:
            'A focused research decision statement, a clean 5-row desk-research log citing real public sources, and a shareable, unbiased 8-question Google Form mixing qualitative and quantitative items.',
          commonMistakes: [
            'Asking friends and family leading questions like "Do you think my business idea is good?" instead of exploring past behavior.',
            'Skipping secondary research and wasting hours reinventing information that already exists publicly.',
            'Treating 3 anecdotal comments as proof of what an entire market wants.',
            'Writing overly long surveys (20+ questions) that cause drop-offs and rushed random answers.',
            'Collecting data without writing down what marketing decision each question will influence.',
          ],
          bestPractices: [
            'Always pair secondary desk research first with targeted primary research second.',
            'Ask about past behavior ("When did you last buy X and why?") rather than hypothetical promises ("Would you buy X?").',
            'Keep surveys concise (2â€“3 minutes) and put open-ended questions near the end.',
            'Separate raw facts/quotes from your interpretation inside your spreadsheet.',
            'Tag every insight with its source, date, and confidence level (small sample vs broad pattern).',
          ],
          interviewQuestions: [
            {
              question: 'What is the difference between primary and secondary research, and which do you run first?',
              sampleAnswer:
                'Secondary research analyzes existing third-party data such as public reports, reviews, and search trends, while primary research collects brand-new first-hand data through surveys or interviews. I always start with secondary research because it is fast and freeâ€”it frames the market and prevents me from wasting primary research effort on questions already answered publicly.',
            },
            {
              question: 'Why do experienced marketers combine qualitative and quantitative research?',
              sampleAnswer:
                'Quantitative research tells you how big a pattern is (e.g., 60% drop out because of shipping costs), while qualitative research explains the emotional context and exact words buyers use. Combining both ensures you prioritize the biggest problem and describe it in language that converts.',
            },
          ],
          faqs: [
            {
              question: 'How many survey responses do I need as a beginner project?',
              answer:
                'For a student or early-stage validation study, 20â€“50 honest target-audience responses can reveal strong directional patterns. Always state your sample size transparently and never present a small sample as nationally representative.',
            },
            {
              question: 'Is mining Google Maps reviews primary or secondary research?',
              answer:
                'It is external secondary research because the reviews were already published by customers on a third-party platform. However, the verbatim quotes behave like rich qualitative data.',
            },
          ],
          lessonSummary:
            'Market research replaces expensive guesswork with structured evidence. By starting with free secondary research (Google Search, Google Maps), capturing qualitative "why" insights, validating quantitatively with short unbiased Google Forms surveys, and documenting every source in Google Sheets, marketers make sharper targeting, messaging, and positioning decisions before spending a single rupee or dollar on ads.',
          qaItems: buildSixCategoryQA('m2-c1-l1', 'market-research-foundations', {
            basic: {
              q: 'What is the core difference between qualitative and quantitative market research?',
              a: 'Qualitative research gathers non-numeric insights about motivations, feelings, and reasons ("why"), while quantitative research gathers numeric data that counts and measures patterns ("how many" or "how often").',
              ex: 'An interview quote explaining frustration with slow support is qualitative; finding that 48 of 100 respondents cite support speed as their #1 issue is quantitative.',
              rw: 'Reading 30 Google Maps reviews reveals recurring complaints about parking (qualitative), and tallying them shows 14 of 30 reviews (47%) mention it (quantitative).',
              why: 'Words uncover meaning and nuance; numbers reveal scale and priority.',
            },
            intermediate: {
              q: 'Why should secondary research usually precede primary research in a marketing sprint?',
              a: 'Secondary research is faster and free, establishing industry baseline knowledge so primary surveys and interviews focus exclusively on unresolved strategic questions.',
              ex: 'Without desk research first, teams ask basic questions in interviews that public reports or competitor FAQ pages already answer.',
              rw: 'Before surveying gym members, a marketer audits local pricing pages and Google Maps reviews to narrow the survey to switching triggers.',
              why: 'Sequencing secondary before primary maximizes insight per hour and reduces survey fatigue.',
            },
            advanced: {
              q: 'How does survivorship or selection bias distort a Google Forms survey shared only with a brandâ€™s Instagram followers?',
              a: 'Existing followers already know and like the brand, so their responses overstate brand awareness and satisfaction compared to cold, non-aware prospects in the wider market.',
              ex: 'If you design cold-traffic acquisition ads solely from loyal follower surveys, the messaging may miss skepticism that strangers feel.',
              rw: 'An illustrative coffee brand sees 85% of followers rate its brand name "memorable," yet cold prospects are confused about what makes it different from instant coffee.',
              why: 'A sample must reflect the decision population; loyal fans do not mirror first-time buyers.',
            },
            scenario: {
              q: 'A founder asks you to put "Donâ€™t you agree that organic skincare is safer than chemical brands?" in a validation survey. How do you fix it?',
              a: 'Replace the leading question with a neutral behavior or criteria prompt, such as: "Which factors matter most when choosing a skincare product? (Select up to 3)" with balanced options including price, dermatologist testing, ingredients, and brand reputation.',
              ex: 'Leading prompts trigger acquiescence biasâ€”people agree just to be polite or follow the framing.',
              rw: 'Neutral framing might reveal that "dermatologist tested" actually outranks "organic" for skeptical first-time buyers.',
              why: 'Unbiased wording produces reliable data that wonâ€™t mislead ad copy or positioning.',
            },
            interview: {
              q: 'Walk me through how you would run zero-budget market research for a local business in 48 hours.',
              a: 'Day 1: Audit Google Search queries, People Also Ask, and 3â€“5 local competitorsâ€™ Google Maps reviews to extract qualitative pain points and pricing benchmarks. Day 2: Launch a concise 8-question Google Form shared in relevant local groups, organize insights in Google Sheets, and deliver a prioritized action brief.',
              ex: 'Combining free desk research with fast directional primary validation demonstrates commercial pragmatism.',
              rw: 'For a local dental clinic, review mining often immediately exposes appointment wait times and transparent pricing anxiety.',
              why: 'It proves you can execute mixed-methods research quickly using accessible free tools.',
            },
            faq: {
              q: 'Can small-sample qualitative research still be useful if it isnâ€™t statistically significant?',
              a:
                'Yes. Qualitative research is designed to discover themes, vocabulary, and hypothesesâ€”not to claim exact population percentages. You use it to know what to test and ask next.',
              ex: 'Even 8â€“10 deep interviews frequently surface 80% of the major objections a segment shares.',
              rw: 'Hearing 6 prospects independently use the phrase "hidden renewal fee" immediately flags a pricing-trust fix for your landing page.',
              why: 'Its value lies in diagnostic depth and phrasing, provided you disclose sample limits honestly.',
            },
          }),
          quickQuizIds: ['q-m2-1'],
        }),
      ],
    },
    {
      id: 'm2-c2',
      moduleId: 'mod-2',
      number: 2,
      title: 'Market Segmentation Frameworks',
      description:
        'Move beyond "everyone is our customer" by dividing broad markets into clear, targetable segments using demographic, geographic, psychographic, and behavioural criteria.',
      estimatedHours: 1.5,
      topicsCovered: [
        'Market Segmentation',
        'Demographic Segmentation',
        'Geographic Segmentation',
        'Psychographic Segmentation',
        'Behavioural Segmentation',
      ],
      lessons: [
        buildLesson({
          id: 'm2-c2-l1',
          moduleId: 'mod-2',
          chapterId: 'm2-c2',
          title: 'Demographic, Geographic, Psychographic & Behavioural Segmentation',
          durationMinutes: 90,
          level: 'beginner',
          introduction:
            'When a business says "our target audience is everyone aged 18 to 65," its marketing speaks to no one. Market segmentation breaks a messy, diverse market into smaller, homogeneous groups that share similar characteristics, locations, values, or buying behaviorsâ€”so every campaign feels personally relevant and cost-efficient.',
          learningObjectives: [
            'Explain the strategic purpose of market segmentation and evaluate segments using the MASDA criteria (Measurable, Accessible, Substantial, Differentiable, Actionable).',
            'Apply demographic segmentation accurately without falling into lazy stereotyping.',
            'Deploy geographic segmentation for local businesses, multi-region campaigns, and climate/cultural nuance.',
            'Use psychographic segmentation to connect messaging with lifestyle, values, identity, and attitudes.',
            'Prioritize behavioural segmentation (usage rate, loyalty, benefits sought, buyer readiness) to unlock high-ROI targeting.',
          ],
          meaningAndDefinition:
            'Market segmentation is the process of dividing a broad target market into distinct subsets of consumers who share common needs, attributes, or behaviors and are likely to respond similarly to a specific marketing strategy, offer, or message.',
          detailedExplanation: [
            'Why Segmentation Matters: Customers differ in budgets, urgency, habits, and motivations. One generic ad trying to pitch a college student, a busy parent, and a retired executive simultaneously ends up vague and ignorable. Segmentation lets you pick your highest-value pockets first, tailor creative angles, match media channels, and stop paying to reach poor-fit buyers.',
            'Demographic Segmentation: Groups people by observable population statisticsâ€”age, gender, income bracket, occupation, education, marital status, household size, or life stage. In B2B marketing, the equivalent is firmographics (company size, industry, annual revenue, job title). Demographics are easy to measure and target in ad platforms, but they rarely explain WHY someone buys on their own.',
            'Geographic Segmentation: Divides the market by physical locationâ€”country, state, city, PIN/ZIP code, radius around a store, urban vs suburban vs rural density, climate, or regional language. Essential for brick-and-mortar clinics, restaurants, service areas, shipping-zone optimization, and seasonal products (e.g., winter skincare vs humid-climate skincare).',
            'Psychographic Segmentation: Groups buyers by internal psychological traitsâ€”personality, core values, attitudes, lifestyle, hobbies, political or sustainability beliefs, social status aspirations, and self-image. Two neighbors with identical age and income (demographics) can buy completely different coffee brands because one values convenience while the other values fair-trade craft culture.',
            'Behavioural Segmentation: Groups customers by what they actually DO with respect to your product or categoryâ€”purchase frequency, usage rate (light/medium/heavy users), benefits sought (speed vs prestige vs durability), occasion (festival gifting vs daily routine), brand loyalty status, and buying-journey readiness (unaware, comparing, ready to buy). Behavioural signals are often the strongest predictors of immediate conversion.',
          ],
          importantTerminology: [
            {
              term: 'Market Segment',
              definition: 'A distinct group of buyers sharing common traits who respond similarly to a specific offer or message.',
              example: 'First-time remote software engineers seeking ergonomic home-office chairs under a mid-range budget.',
            },
            {
              term: 'Demographic Segmentation',
              definition: 'Grouping consumers by measurable statistical attributes such as age, income, occupation, education, or family stage.',
              example: 'New parents aged 27â€“36 with dual household income.',
            },
            {
              term: 'Geographic Segmentation',
              definition: 'Grouping consumers by location, radius, region, urbanicity, climate, or regional language.',
              example: 'Residents within a 5 km radius of a physiotherapy clinic.',
            },
            {
              term: 'Psychographic Segmentation',
              definition: 'Grouping consumers by lifestyle, values, beliefs, interests, attitudes, and personality traits.',
              example: 'Eco-conscious minimalists willing to pay slightly more for refillable packaging.',
            },
            {
              term: 'Behavioural Segmentation',
              definition: 'Grouping consumers based on observable actionsâ€”usage rate, benefits sought, loyalty, purchase occasion, or readiness.',
              example: 'Repeat customers who reorder every 30 days vs coupon-only festival shoppers.',
            },
            {
              term: 'STP Framework',
              definition: 'Segmentation (divide market), Targeting (select priority segment), Positioning (craft unique space in their mind).',
              example: 'Dividing runners into beginners, marathoners, and trail runners; targeting beginners; positioning on injury-free comfort.',
            },
            {
              term: 'Firmographics',
              definition: 'The B2B equivalent of demographics: industry, company size, revenue band, location, and decision-maker role.',
              example: 'B2B SaaS firms with 20â€“100 employees and a dedicated marketing manager.',
            },
          ],
          howItWorks: [
            'Step 1 â€” Map the broad category: Define the full market you could theoretically serve.',
            'Step 2 â€” Layer all four lenses: Brainstorm attributes across Demographic, Geographic, Psychographic, and Behavioural axes.',
            'Step 3 â€” Build 3â€“4 distinct segment profiles: Combine variables so each segment feels like a real, coherent group rather than isolated tags.',
            'Step 4 â€” Score segments (MASDA test): Check each segment is Measurable, Accessible (can you reach them via channels?), Substantial (big enough to matter), Differentiable (responds distinctly), and Actionable (you can serve them).',
            'Step 5 â€” Select 1 primary + 1 secondary target: Focus early budget on the highest-fit segment before expanding.',
          ],
          whyBusinessesUseIt: [
            'Increases click-through and conversion rates by matching ad hooks to real segment priorities.',
            'Lowers customer acquisition cost by excluding poor-fit demographics, locations, or low-intent behaviors.',
            'Guides product bundling and pricing tiers (e.g., starter, pro, family, enterprise plans).',
            'Informs channel choiceâ€”knowing whether a segment prefers YouTube tutorials, Google Search, LinkedIn, or local WhatsApp referrals.',
            'Prevents brand dilution when expanding into new regions or price tiers.',
          ],
          typesAndCategories: [
            {
              name: 'Demographic (Who)',
              description: 'Statistical profile: age, income, job role, family status, education.',
              example: 'Freelance designers aged 24â€“38 earning steady project income.',
            },
            {
              name: 'Geographic (Where)',
              description: 'Location, radius, metro vs tier-2/3 cities, climate, language.',
              example: 'Humid coastal metro commuters facing heavy monsoon moisture.',
            },
            {
              name: 'Psychographic (Why)',
              description: 'Values, lifestyle, aspirations, mindset, sustainability or status drivers.',
              example: 'Time-poor wellness enthusiasts who value transparent ingredient labels.',
            },
            {
              name: 'Behavioural (How they act)',
              description: 'Buying frequency, occasion, benefits sought, brand loyalty, stage of awareness.',
              example: 'Cart abandoners comparing warranty terms across 3 brands before buying.',
            },
          ],
          realWorldExamples: [
            {
              brandOrScenario: 'Sunlit Skincare (Simulated D2C Brand)',
              context:
                'Instead of targeting "women aged 18â€“45 interested in skincare," the team combined all four segmentation layers for a lightweight sunscreen launch.',
              outcome:
                'Illustrative segment created: Urban commuters (22â€“34, demographic) in humid metro cities (geographic) who dislike heavy beauty routines and prefer minimalist, science-backed formulas (psychographic) and search for "non-sticky SPF no white cast" before peak summer (behavioural).',
              isSimulated: true,
            },
            {
              brandOrScenario: 'UrbanPaws Clinic (Simulated Local Vet)',
              context:
                'A neighborhood veterinary clinic realized puppy owners and senior-pet owners needed completely different emails, offers, and service reminders.',
              outcome:
                'Illustrative behavioural split: Segment A (new puppy owners, high-frequency vaccination visits) received onboarding checklist emails; Segment B (owners of pets aged 7+) received semi-annual mobility checkup guides.',
              isSimulated: true,
            },
          ],
          professionalUseCases: [
            'Structuring ad-set audiences and tailored creative variations in Meta and Google Ads.',
            'Splitting email/CRM lists into VIP repeat buyers, first-time buyers, and lapsed customers.',
            'Designing good-better-best SaaS or agency service packages by firmographic/behavioural tier.',
            'Localizing landing pages by city, language, or seasonal weather patterns.',
          ],
          toolsRequired: [
            { name: 'Google Sheets', cost: 'Free', purpose: 'Build and score a 4-pillar segmentation matrix using MASDA criteria.' },
            { name: 'Google Trends', cost: 'Free', purpose: 'Compare regional geographic interest across states, cities, and seasonal shifts.' },
            { name: 'Google Search', cost: 'Free', purpose: 'Inspect search modifiers that reveal behavioural benefits sought ("near me", "for beginners", "best budget").' },
          ],
          toolTutorials: [
            {
              toolName: 'Google Sheets',
              costType: 'Free',
              requiresLiveAccount: false,
              steps: [
                'Create columns: Segment Name, Demographic, Geographic, Psychographic, Behavioural, Core Problem, Best Channel, and 5 score columns (Measurable, Accessible, Substantial, Differentiable, Actionable) scored 1â€“5.',
                'Draft 3â€“4 candidate segments for your chosen business so no two segments overlap heavily.',
                'Add a Total Score column using =SUM(I2:M2) to rank segments objectively out of 25.',
                'Highlight the top-scoring row as "Primary Target Segment" and second-highest as "Secondary Expansion Segment."',
                'Add a final column "Sample Headline Hook" to verify each segment demands genuinely different messaging.',
              ],
              outputPreview:
                'A scored Segmentation Matrix objectively ranking 3â€“4 segments out of 25 with distinct channel and headline hooks.',
            },
            {
              toolName: 'Google Trends',
              costType: 'Free',
              requiresLiveAccount: false,
              steps: [
                'Open trends.google.com, enter a product/service term (e.g., "home coffee grinder" or "acne patch"), and select your target country and "Past 12 months."',
                'Scroll to "Interest by subregion" and toggle between Region and City to identify geographic hotspots of relative demand.',
                'Check "Related queries" (toggle Rising vs Top) for behavioural modifiers like occasion, benefit, or user segment ("for beginners", "under 2000").',
                'Record the top 3 geographic regions and 3 behavioural query clues into your Google Sheets matrix.',
              ],
              outputPreview:
                'Geographic demand hotspots plus rising behavioural phrases showing what specific benefits searchers prioritize.',
            },
          ],
          practicalDemonstration: {
            title: '4-Pillar Segmentation Matrix (Simulated: Urban Ergonomic Chair Store)',
            scenario:
              'A simulated online ergonomic furniture store needs to separate buyers so it stops running one generic "Comfortable Office Chair" ad.',
            steps: [
              'Segment 1 â€” "WFH Tech Professionals": Ages 25â€“38, mid-to-high income (Demographic); Tier-1 metro apartments (Geographic); health-conscious, values minimalist desk setups (Psychographic); researches lumbar specs & 5-year warranty before buying (Behavioural).',
              'Segment 2 â€” "Early-Stage Startup Teams": 5â€“30 employee firms, ops managers (Firmographic); startup hub clusters (Geographic); pragmatic, budget-conscious, values durability (Psychographic); requests bulk quotes & GST invoices (Behavioural).',
              'Segment 3 â€” "Exam-Prep Students": Ages 18â€“23, lower budget (Demographic); hostel/home study cities (Geographic); focused on exam marathon stamina (Psychographic); price-sensitive, filters "under budget" and waits for festive sales (Behavioural).',
              'MASDA Scoring (Illustrative): Segment 1 scores 22/25 (primary focus), Segment 2 scores 20/25 (secondary B2B landing page), Segment 3 scores 15/25 (deprioritized due to low margin).',
            ],
            sampleOutput:
              'Priority Ranking (Illustrative)\n1. WFH Tech Professionals â€” 22/25 â†’ Lead hook: "End 8-hour lower-back fatigue with breathable lumbar support."\n2. Startup Ops Teams â€” 20/25 â†’ B2B hook: "Bulk ergonomic setups with GST billing & fast floor delivery."\n3. Exam-Prep Students â€” 15/25 â†’ Hold for festive sale promo.',
            note: 'MASDA scores are illustrative examples showing how a marketer applies structured scoring rather than intuition.',
          },
          handsOnAssignment: {
            title: 'Create a Scored 4-Pillar Segmentation Matrix',
            instructions: [
              'For your Module 2 business, define 3 distinct target segments in Google Sheets.',
              'Fill in Demographic (or Firmographic), Geographic, Psychographic, and Behavioural details for every segment.',
              'Check Google Trends subregion interest to validate at least one geographic insight.',
              'Score each segment 1â€“5 on Measurable, Accessible, Substantial, Differentiable, and Actionable (=SUM formula).',
              'Write one tailored ad headline per segment to prove the segments truly respond to different messages.',
            ],
            deliverable: 'Google Sheet tab titled "Segmentation Matrix" with 3 scored segments and tailored headline hooks.',
            estimatedMinutes: 35,
          },
          expectedPracticalOutput:
            'A completed 3-segment spreadsheet covering all four segmentation types, backed by Google Trends geographic signals and MASDA scoring formulas.',
          commonMistakes: [
            'Relying only on age and gender ("Females 25â€“40") without psychographic or behavioural depth.',
            'Creating segments too tiny or vague to actually reach via marketing channels.',
            'Designing 3 segments whose tailored headlines end up sounding almost identical.',
            'Treating stereotypes as psychographic facts instead of basing traits on review/survey evidence.',
          ],
          bestPractices: [
            'Layer all four segmentation lenses together so each segment feels human and targetable.',
            'Prioritize behavioural traits (benefits sought, urgency, repeat frequency) for faster performance gains.',
            'Revisit and refine segments quarterly using real campaign and customer data.',
            'Focus initial launch resources on one clear primary segment before chasing secondary niches.',
          ],
          interviewQuestions: [
            {
              question: 'Why are demographics alone usually insufficient for high-converting ad messaging?',
              sampleAnswer:
                'Demographics only describe who someone is on paperâ€”not why they buy or what problem hurts today. Two people of the exact same age, city, and income can have completely opposite values, budgets, and buying triggers. Adding psychographic and behavioural layers uncovers motivation and urgency.',
            },
            {
              question: 'Which segmentation type would you prioritize for an email retention campaign, and why?',
              sampleAnswer:
                'Behavioural segmentation. Grouping subscribers by past purchase frequency, product category bought, last order date, and email engagement lets you send timely, relevant replenishment or win-back offers that directly reflect real actions.',
            },
          ],
          faqs: [
            {
              question: 'What is the difference between segmentation and targeting?',
              answer:
                'Segmentation is dividing the whole market into distinct groups; targeting is deciding which of those groups you will actively prioritize and invest budget to win.',
            },
            {
              question: 'How does segmentation work for B2B businesses?',
              answer:
                'B2B replaces personal demographics with firmographics (industry, team size, revenue, location) alongside technographics (software stack used) and behavioural factors (renewal cycle, buying committee role).',
            },
          ],
          lessonSummary:
            'Effective segmentation breaks an unmanageable "everyone" market into sharp, actionable pockets using demographic (who), geographic (where), psychographic (why), and behavioural (how they act) dimensions. Scoring candidate segments with the MASDA framework ensures you target groups that are reachable, distinct, and profitable.',
          qaItems: buildSixCategoryQA('m2-c2-l1', 'market-segmentation', {
            basic: {
              q: 'What are the four primary types of market segmentation?',
              a: 'Demographic (age, income, role), Geographic (location, climate, radius), Psychographic (lifestyle, values, attitudes), and Behavioural (usage rate, benefits sought, loyalty, readiness).',
              ex: 'Together, these four lenses answer who buys, where they are, why they care, and how they act.',
              rw: 'A running shoe store segments by age/income, metro running clubs, injury-prevention mindset, and marathon vs casual weekly mileage.',
              why: 'Covering all four avoids narrow, one-dimensional audience definitions.',
            },
            intermediate: {
              q: 'Why do marketers evaluate segments using the MASDA framework?',
              a: 'MASDA checks whether a segment is Measurable, Accessible, Substantial, Differentiable, and Actionableâ€”ensuring the segment is practically worth targeting with real budget.',
              ex: 'A segment that cannot be reached through any affordable channel fails Accessibility, even if it sounds exciting on paper.',
              rw: 'A niche luxury watch buyer segment may be Substantial in value yet fail Differentiable if two groups respond identically to heritage ads.',
              why: 'It prevents teams from chasing glamorous but unprofitable or unreachable micro-segments.',
            },
            advanced: {
              q: 'Two customers are both 32-year-old software engineers in Bengaluru earning the same salary. One buys instant coffee; the other buys single-origin pour-over gear. Which segmentation lens explains the split?',
              a: 'Psychographic and behavioural segmentation. Their demographics and geography match, yet their lifestyle values (speed vs craft ritual) and benefits sought (caffeine convenience vs flavor exploration) diverge completely.',
              ex: 'Targeting them with identical creative guarantees weak relevance for at least one buyer.',
              rw: 'Ads showcasing "ready in 15 seconds before stand-up" convert the convenience buyer, while "tasting notes & farm transparency" pull the enthusiast.',
              why: 'Identical demographic profiles frequently harbor opposite buying motivations.',
            },
            scenario: {
              q: 'A local physiotherapy clinic in Pune wants to run its first Google/Meta ad campaign with a tight budget. How should it segment first?',
              a: 'Lead with Geographic (3â€“6 km radius around the clinic) plus Behavioural/Need-based (acute back/neck pain from desk jobs vs sports-injury rehab vs post-surgery recovery), rather than wide city-level age targeting.',
              ex: 'Local services lose huge budget when clicks come from prospects unwilling to commute across town.',
              rw: 'Splitting ad copy into "Desk-job lower back relief near Baner" outperforms generic "Best physio in Pune."',
              why: 'Combining tight geography with urgent pain triggers maximizes booking intent per rupee.',
            },
            interview: {
              q: 'Give a B2B example of how you would replace consumer demographics when segmenting an accounting SaaS audience.',
              a: 'Use firmographics (industry vertical, employee count, annual revenue), technographics (currently using spreadsheets vs legacy desktop tools), and behavioural triggers (upcoming tax-audit season, recent funding, or hiring a finance lead).',
              ex: 'Firmographics describe the organization; behavioural triggers pinpoint who needs to buy right now.',
              rw: 'Targeting "15â€“50 person agencies moving off spreadsheets before quarter-end" outperforms "all small business owners."',
              why: 'It shows fluency adapting STP frameworks across both B2C and B2B contexts.',
            },
            faq: {
              q: 'Should a small business target more than one segment at launch?',
              a:
                'Start with one clear primary segment so your product messaging, website hero section, and ad testing stay focused. Expand to a second segment once the first produces consistent traction.',
              ex: 'Splitting a tiny budget across four segments produces too little data per group to learn what works.',
              rw: 'A meal-prep brand wins office commuters first before spinning up a separate fitness-macro plan.',
              why: 'Focus speeds up learning, creative clarity, and conversion optimization.',
            },
          }),
          quickQuizIds: ['q-m2-2'],
        }),
      ],
    },
    {
      id: 'm2-c3',
      moduleId: 'mod-2',
      number: 3,
      title: 'Customer Personas & Buying Psychology',
      description:
        'Transform abstract audience segments into vivid, evidence-backed customer personas grounded in real pain points, core needs, objections, and buying triggers.',
      estimatedHours: 1.5,
      topicsCovered: [
        'Customer Persona Development',
        'Customer Pain Points',
        'Customer Needs & Buying Behaviour',
      ],
      lessons: [
        buildLesson({
          id: 'm2-c3-l1',
          moduleId: 'mod-2',
          chapterId: 'm2-c3',
          title: 'Customer Persona Development, Pain Points & Buying Behaviour',
          durationMinutes: 90,
          level: 'beginner',
          introduction:
            'A spreadsheet row describing "26â€“34 urban salaried buyers" is accurate, yet hard to write persuasive copy for. A customer persona turns real research into a concrete, human profile capturing goals, daily friction, objections, trusted information sources, and exact decision triggersâ€”so every writer, designer, and media buyer imagines the same real person.',
          learningObjectives: [
            'Build structured, evidence-backed customer personas without inventing fictional stereotypes.',
            'Classify customer pain points across four actionable categories: Financial, Productivity/Time, Process/Friction, and Trust/Support.',
            'Map the 5-stage customer buying journey (Problem Recognition â†’ Information Search â†’ Evaluation â†’ Purchase â†’ Post-Purchase).',
            'Identify functional, emotional, and social needs plus the exact objections that delay purchase.',
            'Convert persona insights directly into ad hooks, landing-page FAQs, and content topics.',
          ],
          meaningAndDefinition:
            'A customer persona (buyer persona) is a semi-fictional, research-based archetype representing a key target customer segment. Unlike a made-up fictional character, every goal, frustration, objection, and preferred channel inside a strong persona traces directly back to primary surveys, interviews, CRM logs, or secondary review/forum research.',
          detailedExplanation: [
            'Persona Development (Fact-First Approach): A useful marketing persona includes: a short label (e.g., "Time-Strapped Operations Lead"), realistic context (role, lifestyle, constraints), primary goals, 3â€“5 verified pain points, functional/emotional needs, top objections ("why they hesitate"), buying triggers ("what makes them act this week"), research channels (Google, YouTube, peers, reviews), and verbatim Voice-of-Customer quotes. Keep personas conciseâ€”one crisp page eachâ€”and mark assumed fields clearly as "Hypothesis to validate."',
            'Customer Pain Points (The 4 Buckets): People rarely buy features; they buy relief from friction. Marketers organize pain points into four classic buckets: (1) Financial pain (too expensive, hidden fees, unclear ROI), (2) Productivity/Time pain (manual steps, wasted hours, slow delivery), (3) Process/Friction pain (confusing checkout, hard-to-compare specs, clunky onboarding), and (4) Support/Trust pain (poor customer service, fake reviews, fear of making the wrong choice).',
            'Customer Needs (Functional, Emotional & Social): Beyond the surface task (functional need: "waterproof commuter backpack"), buyers carry emotional needs ("feel calm and organized when caught in rain") and social needs ("look polished walking into a client meeting"). Strong ads speak to the functional proof AND the emotional payoff.',
            'Buying Behaviour & The 5-Stage Decision Journey: Most considered purchases move through: (1) Problem Recognition (a trigger event hitsâ€”laptop dies, skin breaks out, rent rises), (2) Information Search (Google queries, YouTube reviews, asking peers), (3) Evaluation of Alternatives (comparing 2â€“4 competitors on price, proof, warranty, and speed), (4) Purchase Decision (last-mile objection handlingâ€”returns, COD, trial, delivery window), and (5) Post-Purchase Behaviour (relief vs buyerâ€™s remorse, reviews, repeat orders, referrals).',
            'High-Involvement vs Low-Involvement Purchases: Buying chewing gum (habitual, low-involvement) takes 2 seconds; buying a laptop, coaching program, or home solar kit (complex, high-involvement) takes days or weeks of comparison, peer validation, and risk reduction. Match your content and remarketing funnel to the level of risk the buyer feels.',
          ],
          importantTerminology: [
            {
              term: 'Customer Persona',
              definition: 'A research-grounded archetype representing a target segmentâ€™s goals, pain points, objections, triggers, and buying habits.',
              example: '"Riya â€” Busy New Manager" built from 12 customer calls and 35 category reviews.',
            },
            {
              term: 'Pain Point',
              definition: 'A specific, recurring problem, frustration, or risk that motivates a prospect to search for a solution.',
              example: 'Losing 2 hours every Friday reconciling mismatched agency invoices manually.',
            },
            {
              term: 'Buying Trigger',
              definition: 'The specific event or tipping point that turns passive awareness into active shopping today.',
              example: 'Receiving an unexpected server bill spike that pushes a team to search for alternatives.',
            },
            {
              term: 'Purchase Objection',
              definition: 'A lingering doubt, fear, or barrier that keeps a qualified prospect from clicking "Buy" or "Book."',
              example: '"What if the sizing doesnâ€™t fit and return pickup takes weeks?"',
            },
            {
              term: 'Voice of Customer (VoC)',
              definition: 'The exact words, phrases, and metaphors real buyers use in reviews, surveys, calls, and forums.',
              example: '"I donâ€™t want a 12-step skincare routineâ€”just one thing that stops midday oiliness."',
            },
            {
              term: 'Jobs to Be Done (JTBD)',
              definition: 'A lens viewing products as tools customers "hire" to make progress in a specific life or work situation.',
              example: 'Hiring a meal-prep service not just for food, but to reclaim 5 weeknight hours.',
            },
          ],
          howItWorks: [
            'Step 1 â€” Mine evidence first: Pull top recurring themes from your Module 2 secondary research, Google Maps reviews, and Google Forms replies.',
            'Step 2 â€” Sort pain points into the 4 buckets: Financial, Productivity/Time, Process/Friction, and Trust/Support.',
            'Step 3 â€” Identify triggers & objections: Ask "What happened right before they started searching?" and "What almost stopped them?"',
            'Step 4 â€” Map decision stages: List the exact Google searches, review sites, or social channels used during Evaluation.',
            'Step 5 â€” Build 1â€“2 concise persona cards: Label verified insights vs unvalidated hypotheses clearly so your team knows what still needs testing.',
          ],
          whyBusinessesUseIt: [
            'Aligns copywriters, designers, sales reps, and ad buyers around one shared picture of the buyer.',
            'Replaces generic product-feature lists with sharper problem-solution hooks.',
            'Reveals which objections must be answered directly on landing pages (guarantees, FAQs, demos, reviews).',
            'Guides content-calendar ideas mapped to each stage of the buying journey.',
            'Improves ad relevance because creative mirrors actual buyer phrasing.',
          ],
          typesAndCategories: [
            {
              name: 'Financial Pain Points',
              description: 'Cost anxiety, hidden fees, subscription lock-ins, uncertain ROI.',
              example: 'Fear of paying for an annual software plan that the team stops using in 2 months.',
            },
            {
              name: 'Productivity / Time Pain Points',
              description: 'Wasted time, repetitive manual effort, slow turnaround, decision fatigue.',
              example: 'Spending Sunday afternoons prepping meals instead of resting.',
            },
            {
              name: 'Process / Friction Pain Points',
              description: 'Complicated onboarding, confusing comparison charts, hard booking steps.',
              example: 'Having to call a clinic three times just to confirm consultation fees.',
            },
            {
              name: 'Trust / Support Pain Points',
              description: 'Unclear quality, unverified claims, weak after-sales support, hard returns.',
              example: 'Hesitating to buy shoes online because exchange policies look buried in fine print.',
            },
          ],
          realWorldExamples: [
            {
              brandOrScenario: 'Simulated Persona â€” "Aarav, The First-Time Freelance Accountant"',
              context:
                'Illustrative persona built for a fictional B2B invoicing app after tagging category review complaints.',
              outcome:
                'Top pain: Manual follow-ups on overdue client invoices (Time + Cashflow). Top objection: "Will migrating past spreadsheets break my tax records?" Direct website fix: Hero headline focused on automated polite reminders + a "10-minute CSV import checklist" directly beside the signup CTA.',
              isSimulated: true,
            },
            {
              brandOrScenario: 'Simulated Persona â€” "Meera, The Skeptical First-Time Pet Parent"',
              context:
                'Illustrative persona built for a fictional neighborhood veterinary clinic targeting dog owners within 4 km.',
              outcome:
                'Top pain: Contradictory advice on Google/social forums (Trust). Buying trigger: Puppyâ€™s first fever or missed vaccine window. Direct marketing fix: Publish a downloadable "First 90 Days Puppy Care Guide" and show transparent consultation fees upfront on the booking page.',
              isSimulated: true,
            },
          ],
          professionalUseCases: [
            'Writing high-converting landing-page hero copy, objection-handling FAQs, and comparison tables.',
            'Designing lead magnets that solve one urgent pain point for a specific persona.',
            'Briefing creators and video editors on relatable "hook" scenarios for short-form reels/ads.',
            'Training junior sales reps on common objections and buyer decision triggers.',
          ],
          toolsRequired: [
            { name: 'Google Sheets', cost: 'Free', purpose: 'Structure pain-point tagging, VoC quote banks, and persona comparison grids.' },
            { name: 'Google Forms', cost: 'Free', purpose: 'Capture real triggers, objections, and verbatim buyer wording directly.' },
            { name: 'Google Maps', cost: 'Free', purpose: 'Mine 1â€“3 star reviews for friction/trust pains and 5-star reviews for delight drivers.' },
            { name: 'Google Search', cost: 'Free', purpose: 'Inspect "People Also Ask" and "[brand] vs" queries to see Evaluation-stage doubts.' },
          ],
          toolTutorials: [
            {
              toolName: 'Google Maps',
              costType: 'Free',
              requiresLiveAccount: false,
              steps: [
                'Search your business category + target city on maps.google.com and open 3â€“5 established competitors with substantial reviews.',
                'Open the Reviews tab and filter by "Lowest rating" first. Copy recurring concrete complaints (wait times, surprise fees, unhelpful staff, broken promises) into a Google Sheet.',
                'Next filter by "Highest rating" and copy recurring praiseâ€”these reveal the emotional outcomes customers genuinely celebrate.',
                'Tag every copied snippet by Pain Bucket (Financial, Time, Process, Trust) and highlight repeated phrases for your personaâ€™s VoC Quote Bank.',
              ],
              outputPreview:
                'A categorized Voice-of-Customer review bank pinpointing real frustrations to eliminate and delight triggers to emphasize.',
            },
            {
              toolName: 'Google Sheets',
              costType: 'Free',
              requiresLiveAccount: false,
              steps: [
                'Create a clean Persona Card layout using two tabs: "Persona 1 â€” Primary" and "Persona 2 â€” Secondary."',
                'Include fixed blocks: Label & Snapshot, Goals, 4-Bucket Pain Points, Needs (Functional/Emotional/Social), Buying Triggers, Top Objections, Channels Used, 5-Stage Journey Notes, and Verbatim VoC Quotes.',
                'Add a column called "Evidence Source / Status" next to each claim (e.g., "Google Maps reviews" vs "Hypothesis to validate").',
                'Finish each persona card with a "Messaging Takeaway" row listing 2 ad headlines and 1 landing-page FAQ inspired directly by that persona.',
              ],
              outputPreview:
                'Two evidence-tagged, one-page Customer Persona Cards directly actionable by copywriters and media buyers.',
            },
          ],
          practicalDemonstration: {
            title: 'Turning Pain Points into Messaging (Simulated: ClearStride Running)',
            scenario:
              'Convert one verified pain cluster for a simulated beginner-runner persona ("Karan, 29, Desk-Job Runner") into campaign-ready copy.',
            steps: [
              'Observed Complaint (Illustrative): "I quit running after 2 weeks because my knees hurt and I didnâ€™t know which shoe fit my flat feet."',
              'Classify Pain Bucket: Trust/Support (fear of buying the wrong pair) + Physical/Functional friction.',
              'Identify Buying Trigger: Signing up for a company-sponsored 5K charity run 6 weeks away.',
              'Identify Objection: "Online shoe sizing is riskyâ€”what if they pinch on my first jog?"',
              'Translate to Copy: Headline â†’ "Training for your first 5K? Cushioned support built for flat-footed beginners." Risk reversal beside CTA â†’ "30-day outdoor trial run + free size exchange."',
            ],
            sampleOutput:
              'Persona-to-Copy Translation (Illustrative)\n- Pain: Knee soreness & wrong-fit confusion\n- Trigger: Upcoming first 5K event\n- Objection: Online sizing risk\n- Ad Hook: "Your first 5K shouldnâ€™t end with sore knees."\n- Landing-Page Trust Fix: "30-day test-run guarantee + free exchange."',
            note: 'Quotes and persona details are illustrative training examples showing how evidence connects directly to creative assets.',
          },
          handsOnAssignment: {
            title: 'Build 2 Evidence-Tagged Customer Personas',
            instructions: [
              'Collect at least 15 real customer quotes from Google Maps reviews, Reddit/forums, or your Google Form.',
              'Tag each quote by pain-point bucket (Financial, Time, Process, Trust).',
              'Create 2 distinct, one-page persona cards in Google Sheets representing your Primary and Secondary segments.',
              'Complete Goals, Needs (Functional/Emotional/Social), Triggers, Objections, 5-Stage Journey, Channels, and VoC quotes.',
              'Mark every insight as either "Observed (with source)" or "Hypothesis," and write 2 tailored ad hooks per persona.',
            ],
            deliverable: 'Two complete one-page Customer Persona Cards in Google Sheets or Docs with sourced VoC quotes.',
            estimatedMinutes: 40,
          },
          expectedPracticalOutput:
            'Two distinct, non-generic customer personas where every pain point, objection, and buying trigger connects back to documented evidence and translates cleanly into ad hooks.',
          commonMistakes: [
            'Writing irrelevant trivia ("loves golden retrievers and iced lattes") while omitting buying triggers and objections.',
            'Inventing persona traits purely from imagination without labeling them as hypotheses.',
            'Making a persona represent every possible customer instead of one clear segment.',
            'Ignoring objections and focusing only on optimistic reasons people might buy.',
          ],
          bestPractices: [
            'Keep every persona concise (one readable page) so teams actually use it daily.',
            'Include at least 3 verbatim Voice-of-Customer quotes per persona.',
            'Distinguish clearly between Buying Trigger (what starts the search) and Objection (what delays checkout).',
            'Update personas whenever sales calls, chat logs, or post-purchase surveys reveal new patterns.',
          ],
          interviewQuestions: [
            {
              question: 'What is the difference between a target audience segment and a customer persona?',
              sampleAnswer:
                'A segment defines the group using broad parameters like demographics, geography, psychographics, and behavior (e.g., salaried metro professionals who meal-prep). A persona zooms into a vivid, research-backed archetype of that segmentâ€”capturing daily context, exact pain points, buying triggers, objections, and quotes so teams can create empathetic messaging.',
            },
            {
              question: 'How do you make sure a customer persona isnâ€™t just creative fiction?',
              sampleAnswer:
                'I anchor every core fieldâ€”pain points, objections, triggers, and channelsâ€”in real sources like Google Maps review mining, support tickets, interviews, or surveys, and I explicitly flag any unfilled assumptions as "Hypotheses to validate."',
            },
          ],
          faqs: [
            {
              question: 'How many customer personas should a small business start with?',
              answer:
                'Typically 1 to 2 core personas (one primary, one secondary). Having 6+ personas early on dilutes focus and makes messaging inconsistent.',
            },
            {
              question: 'Can B2B companies use customer personas too?',
              answer:
                'Yesâ€”and they often need two: the Champion/End User (who feels the daily workflow pain) and the Economic Buyer (who approves budget, security, and ROI).',
            },
          ],
          lessonSummary:
            'Strong customer personas convert raw market research into practical empathy. By organizing pain points into Financial, Time, Process, and Trust buckets, mapping the 5-stage buying journey, documenting exact Voice-of-Customer quotes, and labeling evidence versus assumptions, you give copywriters and advertisers the exact triggers and objection-busters needed to drive action.',
          qaItems: buildSixCategoryQA('m2-c3-l1', 'personas-buying-psychology', {
            basic: {
              q: 'What are the four classic categories of customer pain points?',
              a: 'Financial (cost/ROI anxiety), Productivity/Time (wasted effort or delays), Process/Friction (confusing buying or onboarding steps), and Support/Trust (uncertainty about reliability or after-sales help).',
              ex: 'Grouping raw complaints into these four buckets helps reveal which issue blocks sales most often.',
              rw: 'A dental clinic seeing complaints about "hidden cleaning charges" is facing a Financial + Trust pain point, solved by transparent upfront fee lists.',
              why: 'Categorized pain points lead directly to tailored value propositions and fixes.',
            },
            intermediate: {
              q: 'How does a buying trigger differ from a purchase objection?',
              a: 'A buying trigger is the event that pushes a prospect to start shopping now, whereas an objection is the doubt or risk that stalls them from finishing the purchase.',
              ex: 'Trigger gets the click; objection-handling gets the conversion.',
              rw: 'Trigger: starting a new hybrid job needing office wear. Objection: "What if the trousers fit awkwardly when bought online?"',
              why: 'Top-of-funnel ads leverage triggers; landing pages and retargeting overcome objections.',
            },
            advanced: {
              q: 'Why do high-involvement purchases require a different content strategy than low-involvement purchases?',
              a: 'High-involvement purchases carry higher financial, social, or functional risk, so buyers spend longer in Information Search and Evaluationâ€”needing comparisons, proof, warranties, and FAQs rather than impulse discount ads alone.',
              ex: 'Rushing a cold prospect straight to a high-ticket checkout often raises bounce rates and ad costs.',
              rw: 'An illustrative coaching program sees stronger lead quality from a transparent syllabus video and FAQ page than from a flashing "Buy Now" discount banner.',
              why: 'Matching funnel friction to perceived buyer risk dramatically improves conversion efficiency.',
            },
            scenario: {
              q: 'A colleague creates a persona saying: "Rohit, 27, loves cricket, drinks chai, uses Instagram." Why is this persona weak for writing a SaaS landing page?',
              a: 'It lists generic lifestyle trivia with zero research backing and omits the crucial marketing drivers: his work pain points, buying triggers, objections, evaluation criteria, and verbatim complaints.',
              ex: 'Knowing Rohit likes chai does not tell a copywriter which headline solves his workflow bottleneck.',
              rw: 'Replacing trivia with "Loses 4 hours/week chasing invoice approvals; fears migration downtime" immediately writes the landing page hero and CTA.',
              why: 'A persona is a decision-making tool, not a character bio.',
            },
            interview: {
              q: 'Walk me through how you would use Voice-of-Customer (VoC) research from a persona to improve a landing page.',
              a: 'I mirror exact recurring buyer complaints in the hero headline and subhead, map benefits to functional + emotional needs, place real proof/reviews beside claims, and turn the top 5 purchase objections into an FAQ and risk-reversal microcopy right near the CTA.',
              ex: 'Using buyer phrasing builds instant "they understand me" rapport without clever jargon.',
              rw: 'Changing "Optimize nutritional cadence" to "Never skip a healthy weekday lunch again" reflects real customer language.',
              why: 'It directly connects qualitative research to measurable conversion-rate improvement.',
            },
            faq: {
              q: 'Should we give personas fictional names and stock photos?',
              a:
                'A short memorable label (e.g., "Riya â€” Busy Studio Owner") helps teams reference the persona quickly in meetings, as long as the substance inside comes from real research rather than stereotypes.',
              ex: 'Skip flashy stock-photo design until the pain points, quotes, and evidence tags are solid.',
              rw: 'Simple Google Sheets or Slides persona cards work far better than pretty PDFs packed with guesses.',
              why: 'Substance and evidence accuracy always outweigh decorative design.',
            },
          }),
          quickQuizIds: ['q-m2-3'],
        }),
      ],
    },
    {
      id: 'm2-c4',
      moduleId: 'mod-2',
      number: 4,
      title: 'Competitor Identification & Website/Social Audits',
      description:
        'Systematically uncover direct and indirect competitors, then dissect their websites, offers, UX, SEO clues, and organic social media playbooks using free tools.',
      estimatedHours: 2.0,
      topicsCovered: [
        'Competitor Identification',
        'Direct vs Indirect Competitors',
        'Competitor Website Analysis',
        'Competitor Social Media Analysis',
      ],
      lessons: [
        buildLesson({
          id: 'm2-c4-l1',
          moduleId: 'mod-2',
          chapterId: 'm2-c4',
          title: 'Identifying Competitors & Auditing Websites and Social Presence',
          durationMinutes: 120,
          level: 'beginner',
          introduction:
            'Your buyers never evaluate your brand in a vacuumâ€”they open four browser tabs, skim two Instagram profiles, and check Google Maps reviews before deciding who earns their trust. This chapter teaches you how to map direct, indirect, and replacement competitors and run disciplined, repeatable website and social media audits without guessing or copying blindly.',
          learningObjectives: [
            'Discover 5+ real competitors quickly using Google Search, Google Maps, and marketplace/social searches.',
            'Differentiate direct, indirect, and status-quo/replacement competitors to uncover hidden rivals.',
            'Execute a structured 10-point Competitor Website Audit covering value proposition, UX, offer/pricing, trust signals, CTAs, and basic SEO structure.',
            'Conduct a Competitor Social Media Audit analyzing content pillars, format mix, posting cadence, hooks, engagement quality, and comment sentiment.',
            'Document strengths, weaknesses, and exploitable market gaps cleanly inside Google Sheets.',
          ],
          meaningAndDefinition:
            'Competitor analysis is the structured evaluation of rival brands competing for the same buyer attention, problem, or wallet shareâ€”designed to benchmark market expectations, spot repeatable best practices, and uncover unserved whitespace where your brand can stand out.',
          detailedExplanation: [
            'Competitor Identification: Donâ€™t rely solely on who the founder *thinks* their rivals are. Search the exact problem queries buyers type into Google ("best home coffee subscription [city]", "physiotherapist near me"), check Google Maps listings in your target area, browse People Also Ask / "[brand] vs" autocomplete suggestions, and review who sponsors or dominates relevant hashtags on Instagram/YouTube.',
            'Direct vs Indirect Competitors (Plus Replacement Options): Direct competitors sell virtually the same product/service to the same target customer (e.g., two specialty coffee bean subscription brands). Indirect competitors solve the SAME core customer problem using a DIFFERENT product or model (e.g., a specialty coffee shop or instant espresso pod brand). Status-quo / replacement options include DIY habits or doing nothing (e.g., making filter coffee at home or drinking tea). Losing sight of indirect rivals causes blind spots in positioning.',
            'Competitor Website Analysis: Inspect every rival site as a skeptical first-time buyer across 10 checkpoints: (1) Above-the-fold clarity (can you tell what they sell, to whom, and why in 5 seconds?), (2) Offer & pricing transparency, (3) Primary CTA clarity and friction, (4) Navigation & mobile friendliness, (5) Trust signals (reviews, case studies, guarantees, certifications, real photos), (6) Messaging tone & objection handling (FAQs, shipping/return clarity), (7) Lead capture (quiz, discount popup, free guide), (8) Content/SEO basics (page title, H1 headline, blog/resource hubs), (9) Checkout/booking smoothness, and (10) Visual differentiation.',
            'Competitor Social Media Analysis: Look past vanity follower counts and examine strategic execution: active platforms, bio clarity & link-in-bio funnel, posting cadence (e.g., posts/week over the last 30 days), content pillars (education, proof/testimonials, behind-the-scenes, entertainment, promotional offers), format mix (Reels/Shorts, carousels, static posts), hook quality in the first 3 seconds, comment sentiment (are people asking price/buying questions or complaining?), and brand response speed.',
          ],
          importantTerminology: [
            {
              term: 'Direct Competitor',
              definition: 'A brand offering a very similar solution to the same target segment at a comparable price band.',
              example: 'Two neighborhood dental clinics both pitching cosmetic aligners to young adults.',
            },
            {
              term: 'Indirect Competitor',
              definition: 'A brand solving the same underlying customer need through a different product, format, or model.',
              example: 'At-home DIY meal kits competing indirectly with ready-to-eat tiffin deliveries.',
            },
            {
              term: 'Status-Quo Alternative',
              definition: 'Doing nothing, improvising manually, or sticking with an entrenched habit instead of buying any solution.',
              example: 'A small business continuing to track client leads in WhatsApp notes instead of buying a CRM.',
            },
            {
              term: 'Above the Fold',
              definition: 'The portion of a webpage visible immediately before scrollingâ€”critical for 5-second clarity.',
              example: 'Hero headline, subheadline, product visual, primary CTA, and trust badge.',
            },
            {
              term: 'Content Pillar',
              definition: 'A core recurring topic theme a brand posts consistently to educate, build trust, or convert its audience.',
              example: 'Tutorial Reels, Customer Transformations, Myth-Busting Carousels, and Product Spotlights.',
            },
            {
              term: 'Engagement Quality',
              definition: 'How meaningful audience interactions are (buying questions, saves, thoughtful replies) beyond raw like totals.',
              example: 'Comments asking "Do you deliver to South Delhi?" signal much higher intent than emoji-only comments.',
            },
          ],
          howItWorks: [
            'Step 1 â€” Discover rivals like a buyer: Search core problem and category queries in Google Search and Google Maps (incognito window recommended for cleaner local/general results).',
            'Step 2 â€” Classify 5â€“8 rivals: Tag each as Direct, Indirect, or Aspirational Benchmark (best-in-class leader outside your budget/city).',
            'Step 3 â€” Audit websites systematically: Open each site on both desktop and mobile view and score all 10 checkpoints consistently in Google Sheets.',
            'Step 4 â€” Audit organic social accounts: Review the last 15â€“20 posts per competitor to map posting cadence, top formats, content pillars, recurring hooks, and comment-section questions.',
            'Step 5 â€” Extract whitespace: Highlight recurring flaws across 3+ rivals (slow responses, confusing pricing, zero proof, stale posting) as your differentiation opportunity.',
          ],
          whyBusinessesUseIt: [
            'Benchmarks "table stakes" expectations so your website never looks noticeably outdated or untrustworthy.',
            'Reveals high-intent buyer questions hiding unanswered inside competitorsâ€™ social comment sections.',
            'Prevents "copycat syndrome" by spotlighting where everyone sounds identical so you can stand out.',
            'Saves testing time by showing which content formats and hooks already earn real discussion in your niche.',
          ],
          typesAndCategories: [
            {
              name: 'Direct Competitors',
              description: 'Same core product/service, same target customer, head-to-head comparison.',
              example: 'Two online GST invoicing tools targeting Indian freelancers.',
            },
            {
              name: 'Indirect Competitors',
              description: 'Different solution addressing the same core job or budget.',
              example: 'Hiring a part-time bookkeeper vs subscribing to invoicing software.',
            },
            {
              name: 'Status Quo / DIY',
              description: 'Manual workaround or inaction that quietly kills deals.',
              example: 'Using free Word/Excel invoice templates manually.',
            },
            {
              name: 'Aspirational / Category Benchmarks',
              description: 'Larger or global leaders admired for stellar UX, storytelling, or community.',
              example: 'Studying a top global D2C brandâ€™s FAQ layout and guarantee framing for inspiration.',
            },
          ],
          realWorldExamples: [
            {
              brandOrScenario: 'Simulated Audit â€” Local Dental Clinic Niche (3 Direct + 2 Indirect)',
              context:
                'An illustrative neighborhood dental clinic audited nearby clinics on Google Maps and their websites/Instagram pages.',
              outcome:
                'Illustrative gap spotted: 4 of 5 direct websites hid consultation pricing behind a "Call Us" form and had zero mobile click-to-WhatsApp button. Adding transparent starting fees, real clinic walkthrough reels, and one-tap booking stood out immediately.',
              isSimulated: true,
            },
            {
              brandOrScenario: 'Simulated Audit â€” D2C Ergonomic Accessories',
              context:
                'Reviewing competitor social comment threads revealed repeated unanswered questions about laptop-stand stability while typing.',
              outcome:
                'Instead of copying rivalsâ€™ glossy studio photos, the brandâ€™s #1 organic reel idea became a raw 15-second "wobble test" addressing that exact unserved objection.',
              isSimulated: true,
            },
          ],
          professionalUseCases: [
            'Pre-redesign UX benchmarking before briefing a website developer or CRO designer.',
            'Building a social media content strategy with realistic pillar mixes and differentiation.',
            'Preparing competitor battlecards so sales reps can handle "Why shouldnâ€™t I pick Brand X?" calmly.',
            'Identifying organic blog/FAQ topics competitors fail to explain clearly.',
          ],
          toolsRequired: [
            { name: 'Google Search', cost: 'Free', purpose: 'Discover organic category leaders, comparison lists, and basic title/meta snippets.' },
            { name: 'Google Maps', cost: 'Free', purpose: 'Find local direct competitors, verify service areas, hours, photos, and public review patterns.' },
            { name: 'Google Sheets', cost: 'Free', purpose: 'House standardized website and social media audit scorecards side by side.' },
          ],
          toolTutorials: [
            {
              toolName: 'Google Search',
              costType: 'Free',
              requiresLiveAccount: false,
              steps: [
                'Open an incognito/private browser window so personal history skews results less.',
                'Search 3 commercial problem queries (e.g., "[service] near me", "best [product] for [audience]", "[competitor] vs").',
                'Record the top non-directory brands appearing in organic results and map packsâ€”these are your search-visibility rivals.',
                'Check each rivalâ€™s clickable Search title tag and meta description to note what promise or keyword they lead with.',
              ],
              outputPreview:
                'A verified list of 5â€“8 search-visible competitors alongside the exact positioning lines they show in Google SERPs.',
            },
            {
              toolName: 'Google Maps',
              costType: 'Free',
              requiresLiveAccount: false,
              steps: [
                'Search your service category + target neighborhood on maps.google.com.',
                'Log the top 5 relevant local listings: Business Name, Website URL, Listed Categories, Review Count & Rating (recorded with audit date), Photos Quality, and Booking/Messaging Link.',
                'Check whether competitors post regular Google Business Profile updates or leave customer Q&A unanswered.',
                'Flag immediate local trust gaps (e.g., missing updated hours, zero interior photos, or unanswered 2-star reviews).',
              ],
              outputPreview:
                'A dated local competitor snapshot comparing Google Maps completeness, review responsiveness, and customer-facing gaps.',
            },
          ],
          practicalDemonstration: {
            title: '10-Point Website & Social Audit Snapshot (Simulated Competitors)',
            scenario:
              'Comparing two fictional meal-prep competitors ("Rival A" and "Rival B") inside a Google Sheets audit scorecard.',
            steps: [
              'Clarity (5-Second Test): Rival A says "Delicious Food Everyday" (vague); Rival B says "Chef-Cooked Office Lunches Delivered by 12:30 PM" (clear).',
              'Pricing & CTA: Rival A hides menu prices until signup; Rival B shows a clean weekly pricing table + "Try 3-Day Trial" button.',
              'Trust & Objections: Neither displays a clear "What if delivery is late?" policyâ€”a clear gap for our client.',
              'Social Media (last 15 posts observed, illustrative): Rival A posts static stock promos 2Ã—/week with almost zero comments; Rival B posts kitchen-hygiene Reels 4Ã—/week with active questions about delivery zones.',
              'Actionable Opportunity: Combine Rival Bâ€™s operational transparency with an explicit on-time guarantee and faster area-checker widget.',
            ],
            sampleOutput:
              'Audit Synthesis (Illustrative/Simulated)\n- Table Stakes Expected: Clear weekly pricing + kitchen hygiene proof.\n- Weak Spot Across Rivals: No on-time delivery guarantee; slow reply to DM/comment area checks.\n- Recommended Angle: "On-time before 1:00 PM or tomorrowâ€™s lunch is free" + instant PIN-code checker.',
            note: 'Rival A and Rival B are simulated placeholder brands to illustrate audit methodology without fabricating live brand metrics.',
          },
          handsOnAssignment: {
            title: 'Audit 5+ Competitors Across Website & Organic Social',
            instructions: [
              'Using Google Search and Google Maps, identify at least 5 real competitors for your chosen business (include at least 3 direct and 1â€“2 indirect).',
              'Audit each competitorâ€™s website across 10 checkpoints (5-sec clarity, offer/pricing, CTA, mobile UX, trust proof, FAQs, lead capture, SEO title/H1, checkout/booking, visual feel).',
              'Audit each competitorâ€™s primary public social account (last 15 posts): cadence, format mix, content pillars, strongest hooks, and recurring comment questions.',
              'Record observations factually (note exact date of audit) in Google Sheetsâ€”never invent missing stats.',
              'Write 3 bullet points summarizing recurring competitor weaknesses you can turn into advantages.',
            ],
            deliverable: 'Google Sheet containing a 5+ competitor list, Website Audit tab, and Social Media Audit tab with audit date.',
            estimatedMinutes: 60,
          },
          expectedPracticalOutput:
            'A factual, dated Google Sheet benchmarking 5+ direct and indirect competitors across website conversion readiness and organic social media execution, ending with 3 concrete gap opportunities.',
          commonMistakes: [
            'Listing only giant household brands instead of realistic rivals competing for the same buyer today.',
            'Ignoring indirect competitors and DIY/status-quo alternatives.',
            'Judging social success purely by follower count instead of content quality and buying-intent comments.',
            'Copying a competitorâ€™s website or ad style without checking whether it actually serves your target persona.',
            'Auditing only on desktop and forgetting mobile viewport usability.',
          ],
          bestPractices: [
            'Always stamp audit sheets with the observation dateâ€”websites, offers, and social feeds evolve rapidly.',
            'Separate factual observation ("No pricing shown on homepage") from strategic interpretation ("Creates hesitation for budget buyers").',
            'Review the comment section on rival postsâ€”it is free qualitative demand research.',
            'Re-check top 3 competitors quarterly, not obsessively every day.',
          ],
          interviewQuestions: [
            {
              question: 'Explain the difference between direct, indirect, and replacement competitors with one example.',
              sampleAnswer:
                'Direct competitors sell the same solution to the same buyer (two specialty coffee bean brands). Indirect competitors solve the same need via a different model (a cafÃ© chain or pod machine). Replacement or status-quo options are manual habits or doing nothing (brewing instant coffee or switching to tea). Auditing all three reveals where customer budget truly leaks.',
            },
            {
              question: 'When auditing a competitorâ€™s social media account, what do you check besides follower count?',
              sampleAnswer:
                'I inspect their bio clarity and funnel link, posting cadence, format mix (Reels, carousels, statics), content pillars, hook structure in the first 3 seconds, visual consistency, response speed, and especially comment sentimentâ€”whether real prospects ask buying questions or flag unresolved complaints.',
            },
          ],
          faqs: [
            {
              question: 'What if a competitorâ€™s social account or website traffic numbers arenâ€™t publicly visible?',
              answer:
                'Never fabricate private metrics like conversion rates or ad revenue. Audit publicly observable signalsâ€”clarity, UX, review count/sentiment, posting cadence, hooks, formats, and public comment threadsâ€”and label estimates honestly if used.',
            },
            {
              question: 'How many competitors should a standard market research report analyze in depth?',
              answer:
                'Identify 5â€“8 competitors broadly, then perform a deep website, social, and ad audit on the top 3â€“5 closest strategic rivals so insights stay sharp rather than overwhelming.',
            },
          ],
          lessonSummary:
            'Smart competitor analysis benchmarks real-world buyer optionsâ€”direct, indirect, and status-quoâ€”rather than obsessing over famous logos. Auditing websites across 10 UX/conversion checkpoints and analyzing social accounts for content pillars, format mix, and comment intent uncovers actionable gaps you can win without copying.',
          qaItems: buildSixCategoryQA('m2-c4-l1', 'competitor-website-social-audit', {
            basic: {
              q: 'What distinguishes a direct competitor from an indirect competitor?',
              a: 'A direct competitor sells a very similar product or service to the same audience, while an indirect competitor solves the same underlying customer need with a different product or approach.',
              ex: 'Understanding both ensures you donâ€™t miss where customers actually spend their money.',
              rw: 'For a tutoring center, another local tutoring center is direct; a recorded online course app or YouTube study playlist is indirect.',
              why: 'Buyers compare solutions to their problem, not strictly identical product labels.',
            },
            intermediate: {
              q: 'What should you evaluate first when running a 5-second test on a competitorâ€™s website?',
              a: 'Above-the-fold clarity: can a new visitor instantly identify what is sold, who it is for, the main benefit, and what primary action (CTA) to click nextâ€”especially on mobile?',
              ex: 'Clever slogans like "Reimagining Tomorrow" usually fail the 5-second clarity test.',
              rw: 'A site stating "Same-day laptop repair in Koramangalaâ€”Get a free quote" beats vague agency jargon immediately.',
              why: 'Visitors decide in seconds whether to stay, scroll, or bounce back to search results.',
            },
            advanced: {
              q: 'Why can high comment-section intent beat raw follower count during a competitor social audit?',
              a: 'Follower totals can be inflated by old giveaways, viral non-buyer content, or paid boosts. Comments asking about pricing, shipping, sizes, or results signal genuine active demand and reveal objections you can address in your own content.',
              ex: 'An account with 8,000 engaged local followers often drives more revenue than one with 80,000 passive meme followers.',
              rw: 'Seeing 20 comments asking "Is this safe for sensitive skin?" under a rivalâ€™s Reel exposes an exact FAQ-style Reel topic for your calendar.',
              why: 'Commercial intent predicts business impact far better than vanity reach metrics.',
            },
            scenario: {
              q: 'During a local clinic website audit, you find 4 out of 5 competitors omit doctor credentials, omit pricing ranges, and require calling a landline to book. What strategy do you recommend?',
              a: 'Turn their shared omissions into your differentiators: publish clear doctor profiles and real clinic photos, display transparent consultation fee ranges, and add instant online/WhatsApp booking on mobile.',
              ex: 'When every competitor shares the same friction point, removing it creates instant trust asymmetry.',
              rw: 'First-time patients feel safer booking a clinic that removes phone-call anxiety and upfront fee surprises.',
              why: 'Competitive whitespace comes from systematically fixing industry-wide annoyances.',
            },
            interview: {
              q: 'If you have to find 5 competitors for a brand-new niche client with zero info provided, how do you locate them quickly?',
              a: 'I search core commercial problem phrases and "[category] near me" on Google Search (incognito) and Google Maps, check "People Also Ask" and "[brand] alternative/vs" autocomplete terms, and inspect relevant hashtags and suggested accounts on Instagram/YouTube.',
              ex: 'This reveals who actually captures buyer attentionâ€”not just who the founder remembers.',
              rw: 'Marketplace category top-sellers and Google Map Pack leaders often expose high-performing local rivals instantly.',
              why: 'Discovering competitors through the buyerâ€™s eyes mirrors the real consideration set.',
            },
            faq: {
              q: 'How often should a marketing team re-audit its competitors?',
              a:
                'Run a deep audit before launch or during annual/quarterly planning, with light monthly check-ins on top 3 rivalsâ€™ promotions, new landing pages, or shifts in messaging.',
              ex: 'Daily competitor stalking creates reactive copycat marketing instead of customer-led strategy.',
              rw: 'A 30-minute monthly review catches seasonal offers without derailing your own testing roadmap.',
              why: 'Periodic benchmarking keeps awareness fresh while protecting original strategic focus.',
            },
          }),
          quickQuizIds: ['q-m2-4'],
        }),
      ],
    },
    {
      id: 'm2-c5',
      moduleId: 'mod-2',
      number: 5,
      title: 'Competitor Advertising, SWOT & Positioning',
      description:
        'Decode rival paid campaigns transparently using Meta Ad Library and Google Ads Transparency Center, synthesize strengths and threats with SWOT, and define a sharp brand positioning statement.',
      estimatedHours: 2.0,
      topicsCovered: [
        'Competitor Ad Analysis (Meta Ad Library & Google Ads Transparency Center)',
        'SWOT Analysis',
        'Brand & Market Positioning',
      ],
      lessons: [
        buildLesson({
          id: 'm2-c5-l1',
          moduleId: 'mod-2',
          chapterId: 'm2-c5',
          title: 'Ad Library Intelligence, SWOT Analysis & Positioning Strategy',
          durationMinutes: 120,
          level: 'intermediate',
          introduction:
            'Paid ads reveal what competitors believe truly drives salesâ€”because brands rarely keep funding losing ads for months. Using two 100% free public toolsâ€”Meta Ad Library and Google Ads Transparency Centerâ€”you can inspect live hooks, formats, offers, and landing-page angles ethically, synthesize everything inside an honest SWOT matrix, and claim a clear market position competitors cannot easily copy.',
          learningObjectives: [
            'Inspect active Facebook and Instagram ads in Meta Ad Library to identify hooks, formats, offers, CTAs, and long-running winners.',
            'Inspect Search, Display, and YouTube ads in Google Ads Transparency Center across verified advertisers and regions.',
            'Recognize public ad-library limits (no exact private spend, CTR, or ROAS data) and never fabricate hidden metrics.',
            'Build an evidence-based SWOT analysis linking internal Strengths/Weaknesses with external Opportunities/Threats into concrete actions.',
            'Write a sharp Positioning Statement and plot a simple 2Ã—2 Positioning Map to spotlight white space.',
          ],
          meaningAndDefinition:
            'Competitor ad analysis examines publicly visible paid creatives to decode rival offers, messaging angles, and funnel destinations. SWOT analysis organizes internal Strengths/Weaknesses alongside external Opportunities/Threats. Market positioning defines the unique, valued space your brand deliberately occupies in the customerâ€™s mind relative to alternatives.',
          detailedExplanation: [
            'Competitor Ad Analysis via Meta Ad Library (Free): Metaâ€™s public transparency portal shows active ads across Facebook, Instagram, Messenger, and Audience Network by country and advertiser (no ad account or paid spy tool needed). Look for: (a) Active Start Dateâ€”ads running continuously for 60â€“90+ days are strong directional clues of effective creative (though not 100% proof of ROAS), (b) Creative Format (UGC video, founder talking-head, product carousel, static comparison chart), (c) First-line Hook & Core Angle (discount, pain point, social proof, urgency, risk-reversal), (d) CTA & Landing Destination (homepage vs dedicated offer landing page vs WhatsApp/lead form).',
            'Competitor Ad Analysis via Google Ads Transparency Center (Free): Googleâ€™s public archive reveals active Text/Search, Image/Display, and Video/YouTube ads for verified advertisers by region and date range. Check how rivals frame Search headlines (price, location, guarantees, "free trial"), whether they run YouTube demos or remarketing banners, and how messaging adapts across geographies.',
            'What Ad Libraries DO NOT Show (Data Integrity Rule): Neither Meta Ad Library nor Google Ads Transparency Center shows exact ad spend, targeting settings, CTR, CPA, or ROAS for normal commercial brands. Treat ad longevity, creative volume, and recurring angles as directional signalsâ€”never invent fabricated spend numbers.',
            'SWOT Analysis (Beyond Generic Bullet Lists): SWOT stands for Strengths (internal advantages you control), Weaknesses (internal limitations/gaps), Opportunities (external market trends, underserved segments, or competitor flaws), and Threats (external risks like stronger rival funding, rising ad costs, or regulatory shifts). A great SWOT goes one step further with TOWS-style action pairingâ€”matching Strengths to Opportunities (growth moves) and fixing Weaknesses that expose you to Threats.',
            'Market & Brand Positioning: Positioning answers one brutal question: "Why should THIS target customer buy from US instead of every other alternative?" A classic positioning statement formula reads: "For [target segment], [Brand] is the [category] that [key differentiated benefit] because [reason to believe/proof]." Plot a 2Ã—2 Positioning Map using two axes buyers genuinely care about (e.g., Price vs Personalization, or Speed vs Craft Quality) to verify you arenâ€™t crowded on top of 4 identical rivals.',
          ],
          importantTerminology: [
            {
              term: 'Meta Ad Library',
              definition: 'Metaâ€™s free public database displaying active ads across Facebook, Instagram, and affiliated placements.',
              example: 'Filtering active ads in India for a competing skincare brand to study video hooks and active offers.',
            },
            {
              term: 'Google Ads Transparency Center',
              definition: 'Googleâ€™s free public archive showing Search, Display, and YouTube ads run by verified advertisers.',
              example: 'Inspecting the headline claims and YouTube video formats used by competing SaaS tools.',
            },
            {
              term: 'Ad Longevity Signal',
              definition: 'The directional heuristic that an ad kept active continuously for many weeks may be performing acceptably for the advertiser.',
              example: 'Flagging a static comparison ad active since 75 days earlier as worth analyzing structurallyâ€”without claiming its exact ROAS.',
            },
            {
              term: 'SWOT Analysis',
              definition: 'A 2Ã—2 strategic matrix mapping internal Strengths/Weaknesses and external Opportunities/Threats.',
              example: 'Strength: direct farm sourcing; Opportunity: rising demand for additive-free food labels.',
            },
            {
              term: 'Market Positioning',
              definition: 'The distinct perception and value space a brand claims in the buyerâ€™s mind relative to competing options.',
              example: 'Positioning as "transparent fixed-fee home repair" rather than "cheapest handyman."',
            },
            {
              term: 'Unique Value Proposition (UVP)',
              definition: 'A concise statement explaining the distinct benefit you deliver, who it serves, and why it beats alternatives.',
              example: '"Fresh cold-pressed coffee concentrated for 15-second morningsâ€”no machine, no bitter aftertaste."',
            },
          ],
          howItWorks: [
            'Step 1 â€” Inspect Meta Ad Library: Search 3â€“5 direct competitors, select target country, filter "Active ads," and log hooks, formats, start dates, CTAs, and landing-page type in Google Sheets.',
            'Step 2 â€” Inspect Google Ads Transparency Center: Search the same advertisers (or category terms), switch between Text, Image, and Video formats, and document headline promises and offers.',
            'Step 3 â€” Spot creative & offer patterns: Note which angles appear everywhere (saturated) vs angles nobody mentions (differentiation space).',
            'Step 4 â€” Draft an evidence-backed SWOT: Populate internal S/W and external O/T using ONLY findings gathered in Chapters 1â€“5 (zero generic filler).',
            'Step 5 â€” Write your Positioning Statement & 2Ã—2 Map: Select two buyer-valued axes, plot competitors realistically, and claim a defensible open corner.',
          ],
          whyBusinessesUseIt: [
            'Gives creative strategists instant clarity on market hooks, proof styles, and funnel formats.',
            'Prevents launching me-too ads that blend seamlessly into every competitorâ€™s feed.',
            'Transforms messy research tabs into one executive-friendly SWOT + Positioning summary.',
            'Sharpens website hero copy, pricing tiers, and brand identity before spending ad budget.',
          ],
          typesAndCategories: [
            {
              name: 'Ad Angle â€” Pain / Problem-Agitate',
              description: 'Opens directly on a frustrating daily symptom before presenting the product.',
              example: '"Still wiping greasy white-cast sunscreen off your collar at 10 AM?"',
            },
            {
              name: 'Ad Angle â€” Proof / Comparison',
              description: 'Uses side-by-side matrices, demos, reviews, or "Us vs Typical Brands" visuals.',
              example: 'Split-screen chart showing ingredients, warranty length, and transparent pricing.',
            },
            {
              name: 'Ad Angle â€” Offer / Risk Reversal',
              description: 'Reduces hesitation with trials, guarantees, bundles, or first-order perks.',
              example: '"Try for 30 nightsâ€”full refund if your sleep doesnâ€™t feel better."',
            },
            {
              name: 'Positioning Axes (2Ã—2 Map)',
              description: 'Two independent dimensions that matter to the target persona.',
              example: 'DIY/Flexible vs Done-For-You, Budget vs Premium, Speed vs Custom Craft.',
            },
          ],
          realWorldExamples: [
            {
              brandOrScenario: 'Simulated Positioning â€” FreshTiffin Co. vs 3 Rivals',
              context:
                'After inspecting illustrative rival ads heavily pushing "â‚¹79 Lunch!" discount hooks, FreshTiffin avoided a low-margin price war.',
              outcome:
                'On a 2Ã—2 map (Price vs Reliability/Hygiene Transparency), the budget corner was crowded. FreshTiffin positioned in "Mid-Price + High Reliability/Transparency" with live kitchen-photo reels and an on-time delivery promise.',
              isSimulated: true,
            },
            {
              brandOrScenario: 'Simulated Ad Library Pattern Audit â€” Online Coaching',
              context:
                'An illustrative audit across Meta Ad Library and Google Ads Transparency Center compared 4 competing exam-prep brands.',
              outcome:
                'Noticeable gap: 3 competitors focused exclusively on celebrity teacher clips and discount countdowns; almost none ran student-day-in-the-life workflow ads or transparent syllabus breakdowns. This uncovered a trust-building ad angle.',
              isSimulated: true,
            },
          ],
          professionalUseCases: [
            'Preparing monthly creative briefs for performance marketers and UGC video creators.',
            'Presenting competitive positioning recommendations to founders and leadership teams.',
            'Auditing why a clientâ€™s paid ads suffer from "banner blindness" in a crowded auction.',
            'Writing the strategic narrative section of a portfolio Market Research Report.',
          ],
          toolsRequired: [
            { name: 'Meta Ad Library', cost: 'Free', purpose: 'Inspect live Facebook/Instagram ads, formats, hooks, start dates, and CTA destinations.' },
            { name: 'Google Ads Transparency Center', cost: 'Free', purpose: 'Inspect active Search, Display, and YouTube ad creatives by advertiser.' },
            { name: 'Google Sheets', cost: 'Free', purpose: 'Build the Competitor Ad Log, Comparison Matrix, and SWOT action table.' },
          ],
          toolTutorials: [
            {
              toolName: 'Meta Ad Library',
              costType: 'Free',
              requiresLiveAccount: false,
              steps: [
                'Visit facebook.com/ads/library (no paid account required).',
                'Select your target Country, choose Ad Category â†’ "All ads," and type a competitorâ€™s brand name or a broad category keyword.',
                'Filter by Status â†’ "Active ads" (and optionally Media Type: Video vs Images) to inspect currently funded creatives.',
                'For 3â€“5 notable ads per competitor, log: Start Date, Format (Video/Static/Carousel), Primary Hook, Offer/Angle, CTA Button, and Destination Type (Product Page, Offer Landing Page, WhatsApp, Lead Form).',
                'Click "See ad details" to inspect multiple text variations or platform placements. Note patternsâ€”do not claim private spend or conversion rates.',
              ],
              outputPreview:
                'A structured Meta Ad Log documenting hooks, formats, active dates, offers, and landing-page funnel types for top competitors.',
            },
            {
              toolName: 'Google Ads Transparency Center',
              costType: 'Free',
              requiresLiveAccount: false,
              steps: [
                'Visit adstransparency.google.com and set the region filter (e.g., India, United States, or Anywhere).',
                'Search a competitorâ€™s brand name or website domain to locate its verified advertiser profile.',
                'Toggle between Format filters: Text (Search headlines/descriptions), Image (Display banners), and Video (YouTube creatives).',
                'Record recurring headline promises (e.g., "Free Consultation," "Same-Day Service," "No Hidden Fees"), visual tones, and the date range last shown.',
                'Compare Text ads against Meta ads to spot cross-channel consistencyâ€”or message mismatches you can outperform.',
              ],
              outputPreview:
                'Cross-channel Google Search, Display, and YouTube creative notes revealing how competitors frame high-intent vs discovery ads.',
            },
          ],
          practicalDemonstration: {
            title: 'From SWOT to Positioning Statement (Simulated: UrbanPaws Clinic)',
            scenario:
              'Synthesize website, review, and ad-library clues into one sharp SWOT + Positioning output for a fictional neighborhood veterinary clinic.',
            steps: [
              'Strength (Internal): Calm, fear-free handling rooms + dedicated WhatsApp follow-up after visits.',
              'Weakness (Internal): Smaller parking space and newer brand with fewer legacy reviews than a 10-year rival.',
              'Opportunity (External): Local Google Maps reviews show pet owners frustrated by rushed 5-minute checkups and unclear vaccine schedules.',
              'Threat (External): Large pet-care chains running heavy first-visit discount ads on Meta and Google.',
              'Positioning Statement: "For first-time and anxious pet parents in Indiranagar, UrbanPaws is the neighborhood veterinary clinic that delivers calm, unhurried care with upfront pricing and post-visit WhatsApp check-insâ€”so you never feel rushed or left guessing after appointments."',
            ],
            sampleOutput:
              'Positioning Map Axes: [Speed/Volume vs Unhurried Personal Care] Ã— [Opaque Pricing vs Upfront Transparent Fees]\n- Big Chains: High Volume + Promo Discounts\n- Old Local Clinics: Medium Care + Opaque Fees\n- UrbanPaws Open Corner: Unhurried Personal Care + Upfront Transparent Fees',
            note: 'Simulated scenario illustrating how internal capabilities and external market gaps fuse into defensible positioning.',
          },
          handsOnAssignment: {
            title: 'Competitor Ad Audit + Comparison Spreadsheet & Positioning Statement',
            instructions: [
              'Inspect 3â€“5 competitors inside Meta Ad Library and Google Ads Transparency Center (document clearly if a competitor has zero active ads on either platformâ€”that is itself a useful finding!).',
              'Log at least 10 total ad observations in Google Sheets (Advertiser, Platform, Format, Active Start Date, Core Hook, Offer/CTA, Funnel Destination, Audit Date).',
              'Complete a 1-page Competitor Comparison Spreadsheet comparing 5+ rivals on Pricing Tier, Primary Offer, Website UX, Social Pillars, Ad Channels Active, Key Strength, and Key Weakness.',
              'Draft an evidence-based SWOT Analysis (3â€“4 specific bullets per quadrant) plus 2 action pairings (e.g., Strength Ã— Opportunity).',
              'Write one clear Positioning Statement using the academy formula and describe your 2Ã—2 Positioning Map axes.',
            ],
            deliverable: 'Google Sheet tabs: "Ad Analysis Log", "Competitor Comparison", "SWOT", and "Positioning Statement".',
            estimatedMinutes: 55,
          },
          expectedPracticalOutput:
            'A transparent ad-intelligence log built solely with free public ad libraries, an objective competitor comparison matrix, a non-generic SWOT table, and a crisp Positioning Statement + 2Ã—2 map concept.',
          commonMistakes: [
            'Guessing or fabricating competitor ad spend, CTR, or ROAS figures not displayed in public ad libraries.',
            'Confusing internal Weaknesses (controllable) with external Threats (outside your direct control) in SWOT.',
            'Writing generic SWOT filler like "Strength: good quality" or "Opportunity: social media growth."',
            'Picking positioning axes where nobody cares (or plotting every competitor in the bottom-left and your brand alone in the top-right without honest proof).',
          ],
          bestPractices: [
            'Note the exact audit date whenever recording active ads, since ad libraries update constantly.',
            'Check whether competitors send paid traffic to dedicated landing pages or drop users on generic homepages.',
            'Tie every SWOT bullet to specific evidence collected from research, reviews, or audits.',
            'Pressure-test your positioning statement: could your biggest competitor slap their logo on the same sentence? If yes, sharpen it!',
          ],
          interviewQuestions: [
            {
              question: 'How do you analyze competitor paid ads with zero paid spy tools?',
              sampleAnswer:
                'I use Meta Ad Library and Google Ads Transparency Centerâ€”both free and public. I filter for active ads in the target region, log creative formats, hooks, offers, CTA destinations, and active start dates (treating long-running ads as directional clues, not guaranteed ROAS proof). I also note advertisers running zero ads as a channel opportunity.',
            },
            {
              question: 'What is the biggest mistake juniors make when presenting a SWOT analysis?',
              sampleAnswer:
                'Writing vague clichÃ©s like "good service" instead of specific evidence-backed bullets, and mixing up internal factors (Strengths/Weaknesses) with external factors (Opportunities/Threats). A strong SWOT pairs bullets directly into strategic next steps.',
            },
          ],
          faqs: [
            {
              question: 'What if a local competitor has no ads in Meta Ad Library or Google Ads Transparency Center?',
              answer:
                'Log "No active ads observed on [date]" explicitly. That tells you they rely on organic/referral trafficâ€”meaning well-targeted paid ads could help you capture demand faster with lower auction competition.',
            },
            {
              question: 'Does Meta Ad Library guarantee a long-running ad is profitable?',
              answer:
                'Noâ€”sometimes small teams forget to pause old posts or prioritize brand awareness. It is a directional signal worth studying, not a mathematical guarantee of ROAS.',
            },
          ],
          lessonSummary:
            'Free transparency tools (Meta Ad Library and Google Ads Transparency Center) decode rival hooks, formats, offers, and landing funnels ethicallyâ€”without fabricating private metrics. Synthesizing every audit inside an evidence-backed SWOT and claiming a distinct corner on a 2Ã—2 Positioning Map turns raw research into winning marketing strategy.',
          quickFormulas: [
            {
              name: 'Positioning Statement Formula',
              formula: 'For [target segment], [Brand] is the [category] that [differentiated benefit] because [proof/reason to believe].',
              note: 'Test whether a direct rival could say the exact same sentence; tighten until uniquely yours.',
            },
          ],
          qaItems: buildSixCategoryQA('m2-c5-l1', 'ad-analysis-swot-positioning', {
            basic: {
              q: 'Which two free official platforms let marketers inspect active competitor ads publicly?',
              a: 'Meta Ad Library (Facebook, Instagram, Messenger, Audience Network) and Google Ads Transparency Center (Google Search text, Display image, and YouTube video ads).',
              ex: 'Both require no paid subscription or active ad spend to browse publicly available creatives.',
              rw: 'Before launching a campaign, a marketer checks both libraries to map rival hooks, offers, and landing-page flows.',
              why: 'They are official, ethical, zero-cost sources of live creative intelligence.',
            },
            intermediate: {
              q: 'In a SWOT analysis, what separates Weaknesses from Threats?',
              a: 'Weaknesses are internal factors your business controls (e.g., tiny review count, slow checkout, limited budget). Threats are external forces outside direct control (e.g., well-funded rivals, rising ad costs, changing regulations).',
              ex: 'Conflating the two leads to fuzzy accountabilityâ€”you fix Weaknesses internally, while you hedge or adapt to Threats.',
              rw: '"Our mobile page loads slowly" is a Weakness; "A national chain cut delivery fees by 30%" is a Threat.',
              why: 'Clean internal vs external separation makes action planning realistic.',
            },
            advanced: {
              q: 'Why must you treat "ad active for 90+ days" in Meta Ad Library cautiously instead of claiming high ROAS?',
              a: 'Ad libraries do not expose spend, audience targeting, CTR, or ROAS for commercial ads. Longevity is a helpful directional clue suggesting continued budget tolerance, yet advertisers occasionally run evergreen awareness ads, boosted posts, or forgotten campaigns.',
              ex: 'Combine longevity with cross-checking whether the advertiser tests multiple variations of the same hook.',
              rw: 'Seeing 6 fresh variations of one "30-day trial" angle signals deeper creative investment than one lone old post.',
              why: 'Intellectual honesty prevents misleading clients with unverified assumptions.',
            },
            scenario: {
              q: 'All 4 competing skincare brands in Meta Ad Library run identical "30% OFF Summer Sale" pink static banners. What should your creative test do first?',
              a: 'Break visual and message pattern-matching: test an educational problem-first video hook (e.g., humidity sweat-test demo) or a transparent comparison chart with a risk-reversal offer, while reserving discount banners strictly for warm retargeting.',
              ex: 'Standing out stops the scroll and avoids conditioning cold buyers to wait for discounts.',
              rw: 'A founder-led "no white cast in 5 seconds" test video looks native and builds proof rather than competing in a discount race.',
              why: 'Ad-library audits shine brightest when they reveal saturated angles to avoid.',
            },
            interview: {
              q: 'Walk me through a crisp brand positioning statement you would write for a new local tutoring brand.',
              a: 'For busy working parents of Class 8â€“10 students, BridgeMath is the neighborhood concept-tutoring studio that builds lasting problem-solving confidenceâ€”because every batch caps at 8 students with weekly WhatsApp progress notes.',
              ex: 'It names the target segment, category, differentiated promise, and verifiable proof ("cap at 8 + weekly notes").',
              rw: 'Directly differentiates against crowded 40-student lecture halls and impersonal pre-recorded apps.',
              why: 'Strong positioning pairs who + benefit + believable proof in one tight sentence.',
            },
            faq: {
              q: 'Can you use Google Ads Transparency Center if you donâ€™t run Google Ads yourself?',
              a:
                'Yes. It is openly accessible in any web browser without billing details or an active advertising account.',
              ex: 'Filter by country and advertiser name/domain to view verified Text, Image, and Video formats immediately.',
              rw: 'Ideal for students, freelancers, and agencies pitching prospective clients before gaining account access.',
              why: 'Zero barriers to entry make it a core tool for market-entry research.',
            },
          }),
          quickQuizIds: ['q-m2-5'],
        }),
      ],
    },
    {
      id: 'm2-c6',
      moduleId: 'mod-2',
      number: 6,
      title: 'Market Trends, Demand Analysis & Research Reporting',
      description:
        'Measure seasonal momentum and rising buyer topics with Google Trends, evaluate demand signals realistically, and assemble a polished executive-ready Market Research & Competitor Analysis Report.',
      estimatedHours: 1.5,
      topicsCovered: [
        'Market Trends',
        'Demand Analysis',
        'Research Reporting',
      ],
      lessons: [
        buildLesson({
          id: 'm2-c6-l1',
          moduleId: 'mod-2',
          chapterId: 'm2-c6',
          title: 'Trend Analysis, Demand Signals & Client-Ready Research Reporting',
          durationMinutes: 90,
          level: 'intermediate',
          introduction:
            'Even a brilliant product struggles if demand is shrinking or launches three months after peak season. In this final chapter, you will use Google Trends and search-intent signals to read seasonality and demand velocity, then package every Module 2 deliverable into a crisp, decision-oriented Market Research and Competitor Analysis Report ready for stakeholders or your portfolio.',
          learningObjectives: [
            'Interpret Google Trends relative search interest (0â€“100 index) accurately without confusing it with absolute search volume.',
            'Spot seasonality peaks, evergreen stability, breakout queries, and declining fads over 12-month and 5-year windows.',
            'Assess demand qualitatively and directionally using search intent modifiers, autocomplete suggestions, Trends comparisons, and competitor ad/review activity.',
            'Structure a clear, persuasive 8-section Market Research & Competitor Analysis Report ending with prioritized 30-day actions.',
          ],
          meaningAndDefinition:
            'Market trend analysis tracks directional shifts in buyer attention, preferences, and category behavior over time. Demand analysis evaluates whether enough active, recurring need existsâ€”and when it peaksâ€”to justify marketing investment. Research reporting transforms raw tables and screenshots into a concise executive narrative linking evidence directly to business decisions.',
          detailedExplanation: [
            'Market Trends (Reading Curves Properly): Google Trends scores relative popularity from 0 to 100 within the selected location and time windowâ€”where 100 is the highest peak for that query in that specific chart, NOT 100 searches or 100,000 searches. Always view BOTH a 12-month window (to see seasonal cycles like festivals, exams, summer, or monsoons) and a 5-year window (to separate long-term structural growth from short-lived viral spikes).',
            'Demand Analysis (Evaluating Commercial Viability): Strong demand shows multiple aligned signals: (1) sustained or rising 5-year Trends momentum, (2) high-intent commercial modifiers in Google Search autocomplete and People Also Ask ("price", "near me", "best for", "review", "vs"), (3) active competitor ad investment spotted in Meta Ad Library / Google Ads Transparency Center, (4) fresh, recent customer reviews on Google Maps or marketplaces, and (5) willingness-to-pay signals from your primary survey.',
            'Distinguishing Fads, Seasonality, and Evergreen Demand: Evergreen needs stay relatively steady year-round (e.g., plumber, dentist, daily coffee); seasonal categories spike predictably (e.g., sunscreen, tax software, festive gift hampers); fads spike sharply and crash back near zero. Marketing calendars, inventory planning, and content publishing must start 4â€“8 weeks BEFORE a seasonal curve climbs.',
            'Research Reporting (The Executive Blueprint): Stakeholders never read 40-tab raw spreadsheetsâ€”they read decisions backed by proof. A client-ready report follows a tight flow: (1) Executive Summary (top 3 insights + headline recommendation), (2) Business Context & Research Scope (objective, tools, dates, sample notes), (3) Market Trends & Demand Signals (annotated Trends charts + seasonality timing), (4) Segmentation & 2 Customer Personas (pain points, triggers, VoC quotes), (5) Competitor Landscape & Audits (comparison matrix, website/social highlights, ad library patterns), (6) SWOT Analysis & Positioning Statement (+ 2Ã—2 map), (7) Strategic Recommendations (prioritized 30/60/90-day actions across messaging, website, content, and ads), and (8) Appendix & Data Limitations (raw sources, sample sizes, explicit disclaimers separating observed data from simulated/directional estimates).',
          ],
          importantTerminology: [
            {
              term: 'Relative Search Interest (0â€“100)',
              definition: 'Google Trendsâ€™ normalized index showing popularity relative to the highest peak in the chosen time and regionâ€”not raw search counts.',
              example: 'A score of 50 means roughly half the peak search interest, not 50 total searches.',
            },
            {
              term: 'Seasonality',
              definition: 'Predictable recurring rises and drops in demand tied to weather, festivals, school calendars, or fiscal years.',
              example: 'Sunscreen and cooling appliances climbing every spring before plateauing in monsoon/winter.',
            },
            {
              term: 'Breakout Query',
              definition: 'A rising Google Trends related query showing massive percentage growth (often marked "Breakout" when >5,000%).',
              example: 'An emerging ingredient or product feature surging quickly from a small baseline.',
            },
            {
              term: 'Evergreen Demand',
              definition: 'Steady, ongoing buyer need that persists throughout the year with minimal seasonal crashes.',
              example: 'Urgent home appliance repair, dental checkups, or accounting compliance.',
            },
            {
              term: 'Executive Summary',
              definition: 'A concise one-page front overview highlighting key findings, market opportunity, and recommended next steps.',
              example: 'Allowing a founder to grasp the strategic conclusion in under 2 minutes before diving into charts.',
            },
          ],
          howItWorks: [
            'Step 1 â€” Compare 2â€“4 category terms in Google Trends: Always compare a target term against a known benchmark phrase to gauge relative scale.',
            'Step 2 â€” Check 5-year THEN 12-month views: 5-year reveals long-term growth vs fad; 12-month reveals exact seasonal launch windows.',
            'Step 3 â€” Cross-check commercial intent signals: Inspect Google Search autocomplete, People Also Ask, Maps review recency, and active ad libraries.',
            'Step 4 â€” Outline your 8-section report: Place the Executive Summary and Action Plan prominentlyâ€”move raw CSV/table logs to the appendix.',
            'Step 5 â€” Label every number transparently: Clearly separate verified public observations, small-sample primary survey findings, and simulated/illustrative benchmarks.',
          ],
          whyBusinessesUseIt: [
            'Times seasonal ad budgets and SEO content 4â€“8 weeks ahead of peak buying waves.',
            'Avoids investing heavy inventory or ad spend in collapsing fads.',
            'Turns scattered analyst notes into one credible deliverable clients and hiring managers love.',
            'Demonstrates commercial judgment by recommending what NOT to do alongside opportunities.',
          ],
          typesAndCategories: [
            {
              name: 'Evergreen Demand Curve',
              description: 'Flat-to-gently-rising interest across all 12 months.',
              example: 'Routine veterinary checkups, B2B payroll tools, everyday essentials.',
            },
            {
              name: 'Seasonal Demand Curve',
              description: 'Sharp, repeatable calendar peaks and troughs every year.',
              example: 'Air coolers (summer), tax-saving guides (quarter/fiscal year end), gifting hampers (festivals).',
            },
            {
              name: 'Structural Growth Trend',
              description: 'Multi-year upward staircase driven by changing habits or technology.',
              example: 'Growing consumer awareness of ingredient transparency or ergonomic home desks.',
            },
            {
              name: 'Short-Lived Fad Spike',
              description: 'Vertical hype jump followed by a rapid drop back near baseline.',
              example: 'Novelty viral snacks or one-season meme gadgets.',
            },
          ],
          realWorldExamples: [
            {
              brandOrScenario: 'Simulated Timing Decision â€” Sunlit Skincare',
              context:
                'An illustrative 5-year Google Trends review for lightweight gel sunscreen showed rising year-over-year demand with predictable annual climb starting late February.',
              outcome:
                'Instead of waiting until scorching May to launch SEO articles and creator seeding, the simulated team began publishing educational Reels and comparison pages in late Januaryâ€”catching buyers as early Information Search began.',
              isSimulated: true,
            },
            {
              brandOrScenario: 'Simulated Portfolio Report â€” Hiring Manager Takeaway',
              context:
                'Two junior applicants submitted market research samples. Candidate A turned in 18 unformatted raw screenshots. Candidate B delivered an 8-section structured report opening with 3 clear insights, sourced comparisons, transparent sample disclaimers, and a 30-day launch plan.',
              outcome:
                'Candidate B immediately demonstrated strategic thinking, data integrity, and stakeholder communicationâ€”the exact qualities agencies hire for.',
              isSimulated: true,
            },
          ],
          professionalUseCases: [
            'Annual/quarterly demand forecasting and seasonal campaign calendar alignment.',
            'Pitch-deck discovery reports presented to prospective agency clients.',
            'Go/no-go market validation briefs before launching a new product line or city.',
            'Flagship portfolio case study showcasing end-to-end digital marketing research fluency.',
          ],
          toolsRequired: [
            { name: 'Google Trends', cost: 'Free', purpose: 'Compare multi-year momentum, seasonal curves, regional hotspots, and rising queries.' },
            { name: 'Google Search', cost: 'Free', purpose: 'Verify commercial intent modifiers, autocomplete suggestions, and People Also Ask depth.' },
            { name: 'Google Sheets', cost: 'Free', purpose: 'Create clean charts, comparison matrices, and appendix tables for report embedding.' },
          ],
          toolTutorials: [
            {
              toolName: 'Google Trends',
              costType: 'Free',
              requiresLiveAccount: false,
              steps: [
                'Go to trends.google.com and enter 2â€“3 related category terms to compare (e.g., "cold brew coffee" vs "instant coffee" or 2 local service phrasings).',
                'Set Location to your target country or state. Inspect "Past 5 years" first to determine whether demand is growing, steady/evergreen, seasonal, or fading.',
                'Switch to "Past 12 months" to pinpoint exact peak months and trough months for campaign scheduling.',
                'Scroll to "Interest by subregion" and "Related queries (Rising)" to capture regional demand cues and emerging subtopics.',
                'Click the Download CSV icon or take clean dated screenshots to embed directly into your final research report.',
              ],
              outputPreview:
                'Dated 5-year and 12-month comparative trend charts plus top 3 rising queries and top 3 regional demand hotspots.',
            },
            {
              toolName: 'Google Sheets',
              costType: 'Free',
              requiresLiveAccount: false,
              steps: [
                'Consolidate all Module 2 tabs into one clean workbook: Overview, Research Log, Segmentation, Personas, Website Audit, Social Audit, Ad Analysis, Comparison Matrix, SWOT, and Trends.',
                'Standardize fonts, header colors, frozen top rows, and column widths so stakeholders can scan effortlessly.',
                'Add one "Key Charts" tab visualizing segment MASDA scores or competitor feature coverage (Insert â†’ Chart).',
                'Include a "Methodology & Limitations" note clearly recording audit dates, sample size (n), and any simulated/illustrative assumptions.',
              ],
              outputPreview:
                'A cohesive, boardroom-clean Google Sheets research workbook ready to link beside your final slide deck or written report.',
            },
          ],
          practicalDemonstration: {
            title: 'Executive Summary Blueprint (Simulated: Kaveri Cold Brew Report)',
            scenario:
              'Model how a 1-page Executive Summary distills 10 hours of research into instant executive clarity.',
            steps: [
              'Objective & Scope: Validate positioning, audience, and launch timing for a simulated ready-to-drink cold brew brand (tools: Google Search, Trends, Forms, Maps, Meta & Google Ad Libraries, Sheets).',
              'Top 3 Findings (Illustrative): (1) Mid-afternoon work-slump focus outranked pre-workout positioning in simulated survey responses (58% vs 28%, n=40); (2) Category reviews heavily complained about overly sweet taste; (3) Rival active ads pushed discount bundles while rarely showing ingredient transparency.',
              'Recommended Position: "Clean afternoon focusâ€”real coffee taste, zero syrupy aftertaste."',
              'First 30-Day Actions: Launch 1 focused landing page answering sweetness/caffeine objections, film 3 taste/ingredient comparison Reels, and start seasonal push 6 weeks prior to peak warm-weather curve.',
              'Disclosure: Survey figures modeled for learning illustration; public ad-library findings contain no private spend/ROAS claims.',
            ],
            sampleOutput:
              'Executive Summary Snapshot (Illustrative)\n- Primary Target: Remote professionals (24â€“36, metro) needing afternoon focus\n- Winning Angle: Smooth, low-sugar real coffee (not sweet dessert syrup)\n- Key Gap: Rivals lead with promos; weak transparent ingredient storytelling\n- Timing: Ramp creator/search content 4â€“6 weeks ahead of summer rise',
            note: 'Demonstrates executive synthesis format; numbers labeled illustrative to uphold strict data integrity.',
          },
          handsOnAssignment: {
            title: 'Trend Brief & Report Outline Assembly',
            instructions: [
              'Run both 5-year and 12-month Google Trends comparisons for 2â€“3 core category terms in your target region.',
              'Document whether demand is Evergreen, Seasonal, Growing, or Decliningâ€”and identify the exact recommended launch window (4â€“8 weeks pre-peak).',
              'Capture 5 rising or autocomplete commercial-intent queries showing how buyers shop.',
              'Draft your 8-section Final Report outline and write a crisp half-page Executive Summary connecting all Module 2 insights into 3 prioritized actions.',
            ],
            deliverable: 'Google Trends screenshots/notes + half-page Executive Summary and complete report outline.',
            estimatedMinutes: 45,
          },
          expectedPracticalOutput:
            'A validated Trend & Demand Analysis brief citing dated Google Trends curves and commercial query modifiers, plus an executive-ready report skeleton synthesizing every Module 2 finding.',
          commonMistakes: [
            'Mistaking Google Trendsâ€™ 0â€“100 relative index for exact monthly search volume counts.',
            'Checking only a 30-day Google Trends window and mistaking a normal dip for a dying market.',
            'Dumping raw audit tables into a report without an Executive Summary or prioritized "So what?" recommendations.',
            'Hiding small sample sizes or failing to disclose simulated/illustrative assumptions clearly.',
          ],
          bestPractices: [
            'Always examine both 5-year (structural trend) and 12-month (seasonality) Trends views.',
            'Lead your final report with decisions and recommendations, not methodology trivia.',
            'Every insight slide should answer: "What did we observe? â†’ Why does it matter? â†’ What action should we take?"',
            'Keep data integrity spotless: date every screenshot and label illustrative numbers clearly.',
          ],
          interviewQuestions: [
            {
              question: 'If a Google Trends graph drops from 100 to 50 between May and November, does that mean the business lost half its customers?',
              sampleAnswer:
                'Not necessarily. Google Trends measures relative normalized search interest where 100 is the highest peak in that window. A drop to 50 could simply reflect normal seasonal cooling (e.g., sunscreen or air coolers) rather than brand failure. Checking a 5-year view separates normal yearly cycles from genuine long-term decline.',
            },
            {
              question: 'How do you structure a market research report so a busy founder actually reads and acts on it?',
              sampleAnswer:
                'Start with a 1-page Executive Summary containing the top 3 insights, strategic position, and prioritized 30-day actions. Follow with concise visual sections covering trends/demand, personas, competitor comparisons, SWOT, and positioning, keeping raw logs and screenshots in the appendix alongside an honest limitations note.',
            },
          ],
          faqs: [
            {
              question: 'Can Google Trends tell me exactly how many people searched a keyword last month?',
              answer:
                'No. Google Trends provides relative interest scores (0â€“100), not absolute monthly volume. Combine it with Google Search autocomplete, active ad libraries, and keyword planners (covered in SEO/Google Ads modules) for fuller demand sizing.',
            },
            {
              question: 'Should my portfolio Market Research Report use PDF slides or a written document?',
              answer:
                'Either works well! A clean 10â€“15 slide presentation (Google Slides exported to PDF) paired with a linked Google Sheets workbook mirrors exactly how agencies present discovery decks to real clients.',
            },
          ],
          lessonSummary:
            'Trend and demand analysis protects timing by separating evergreen need, predictable seasonality, growth waves, and short-lived fads using Google Trends 5-year and 12-month views. Packaging all Module 2 insights into an 8-section executive reportâ€”anchored by transparent evidence and concrete 30-day actionsâ€”completes the transition from raw data collector to strategic marketer.',
          qaItems: buildSixCategoryQA('m2-c6-l1', 'trends-demand-reporting', {
            basic: {
              q: 'What does a score of 100 mean on a Google Trends graph?',
              a: 'It represents the peak relative search popularity for that term within the exact region and time frame selectedâ€”NOT 100 total searches or a fixed volume cap.',
              ex: 'If you extend the date range or switch regions, the scale recalculates relative to the new highest point.',
              rw: 'An air-cooler query hitting 100 in May and 20 in December shows strong seasonal contrast, not "only 20 buyers."',
              why: 'Correctly reading normalized indices prevents major demand-sizing errors.',
            },
            intermediate: {
              q: 'Why should marketers inspect both a 5-year view and a 12-month view on Google Trends?',
              a: 'The 5-year view distinguishes true multi-year growth or decline from short fads, while the 12-month view reveals precise seasonal ramp-up and trough months for campaign timing.',
              ex: 'Looking at only one window risks misreading a seasonal trough as a dead marketâ€”or a hype spike as stable growth.',
              rw: 'Examining 5 years of tax-prep searches shows steady yearly growth with repeatable Januaryâ€“March spikes.',
              why: 'Combining macro trajectory and micro seasonality optimizes both strategy and calendar timing.',
            },
            advanced: {
              q: 'How can you triangulate commercial demand honestly when you only have free tools and no paid market-sizing subscription?',
              a: 'Cross-check 5 directional signals together: Google Trends 5-year stability, high-intent search modifiers ("price", "near me", "best for"), active competitor ads in Meta/Google transparency libraries, recent dated Google Maps review velocity, and directional survey responses.',
              ex: 'One signal alone can mislead; alignment across multiple independent free sources builds solid confidence.',
              rw: 'Steady search trends + active multi-month rival ads + fresh weekly Maps reviews strongly validate ongoing commercial demand.',
              why: 'Triangulation replaces guesswork when exact TAM databases arenâ€™t available.',
            },
            scenario: {
              q: 'Your client sells festive gift hampers peaking every Octoberâ€“November. When should organic SEO content and early market-test ads begin?',
              a: 'Start content publishing and early creative/offer testing 6â€“8 weeks before the Google Trends curve climbs (Augustâ€“early September), so pages index, pixels gather learning data, and warm audiences build before auction costs peak.',
              ex: 'Launching on peak week forces you to pay maximum CPMs with untested creatives and zero warm retargeting pools.',
              rw: 'Early September "corporate gifting guide" search traffic creates warm lists for October conversion campaigns.',
              why: 'Pre-peak readiness captures early planners at far lower acquisition cost.',
            },
            interview: {
              q: 'What makes an Executive Summary in a market research report stand out to a client or hiring manager?',
              a: 'Brevity, evidence, and decisiveness: stating the business question, the top 3 evidence-backed findings, the single recommended target/positioning shift, prioritized 30-day actions, and honest notes on sample limits or data sources.',
              ex: 'Avoid forcing busy decision-makers to dig through raw spreadsheets to find the punchline.',
              rw: 'Opening with "Prioritize reliability messaging over discounts based on review & ad-library gaps" wins immediate executive trust.',
              why: 'Great marketers sell clarity and decisions, not piles of unsorted data.',
            },
            faq: {
              q: 'How should I handle simulated or illustrative numbers inside a student portfolio project?',
              a:
                'Clearly label them as "Simulated / Illustrative Example" in captions and methodology notes. Never present invented revenue, CTR, follower growth, or survey counts as live factual brand results.',
              ex: 'Real public observations (website UX, live ad copy, Google Trends curves) should always be dated and sourced.',
              rw: 'Adding a clean "Data Integrity & Limitations" slide impresses interviewers with professional rigor.',
              why: 'Trust and transparency are non-negotiable traits of credible marketing analysts.',
            },
          }),
          quickQuizIds: ['q-m2-6'],
        }),
      ],
    },
  ],
  assignments: [
    {
      id: 'a-m2-1',
      moduleId: 'mod-2',
      chapterId: 'm2-c1',
      title: 'Select a Business & Define Your Research Scope',
      objective:
        'Choose one real local business, D2C/digital brand, or clearly labeled fictional startup concept to anchor all Module 2 research tasks and define a focused decision question.',
      businessScenario:
        'Before opening any tools, a marketing strategist must clarify what business they are analyzing, what it sells, its target geography, and what single marketing decision the research must solve.',
      skillsToLearn: [
        'Scoping actionable research questions',
        'Distinguishing primary vs secondary data needs',
        'Designing unbiased Google Forms survey items',
      ],
      requiredTools: [
        { name: 'Google Sheets', cost: 'Free', url: 'https://sheets.google.com' },
        { name: 'Google Forms', cost: 'Free', url: 'https://forms.google.com' },
        { name: 'Google Search', cost: 'Free', url: 'https://www.google.com' },
      ],
      requiredResources: ['One chosen real or fictional business concept', 'Blank Google Sheet workbook titled "MOD-02 Market Research"'],
      stepByStepInstructions: [
        'Select one business (e.g., local dental clinic, specialty coffee brand, online tutoring studio, or fictional SaaS concept) and clearly tag whether it is real or simulated.',
        'Create an "Overview" tab in Google Sheets noting: Business Name, Offer/Core Product, Price Tier, Geography, Current Stage, and Primary Marketing Goal.',
        'Write ONE focused research decision question (e.g., "Which customer segment and value proposition should lead our launch campaign?").',
        'List 3 secondary questions you will answer using free desk research and 3 primary questions you would ask prospects.',
        'Draft an unbiased 8-question Google Form (1 screener, 5 quantitative closed-ended, 2 qualitative open-ended) linked to your Sheet.',
      ],
      expectedOutput:
        'Completed "Overview" tab in your Module 2 workbook plus a shareable, unbiased 8-question Google Form ready to collect responses.',
      exampleOutput:
        'Business: FreshTiffin Co. (Simulated) | Geography: Bengaluru IT corridors | Decision Question: Should launch messaging prioritize lowest price, hygiene/nutrition, or guaranteed pre-1:00 PM delivery? | Tools: Google Search, Maps, Forms, Sheets.',
      submissionRequirements: [
        'Business profile overview and clear real vs simulated label',
        'One sharp research decision question',
        'Link or screenshot of the 8-question Google Form',
      ],
      evaluationCriteria: [
        'Research question guides a concrete marketing decision',
        'Zero leading questions inside the Google Form',
        'Balanced mix of quantitative and qualitative questions',
      ],
      evaluationChecklist: [
        'Business name, offer, geography, and price tier are clearly documented.',
        'Decision question is specific and tied to targeting, messaging, or positioning.',
        'Google Form takes under 3 minutes and avoids leading phrasing.',
        'Every question includes logical answer options ("Other" where appropriate).',
      ],
      commonMistakes: [
        'Choosing an overly broad category ("all clothing") instead of a specific business offer.',
        'Writing leading survey prompts that fish for compliments.',
        'Skipping the decision question and collecting random facts with no purpose.',
      ],
      estimatedHours: 0.75,
    },
    {
      id: 'a-m2-2',
      moduleId: 'mod-2',
      chapterId: 'm2-c4',
      title: 'Identify 5+ Direct & Indirect Competitors',
      objective:
        'Build a verified landscape of at least 5 real-world competitors competing for your target buyerâ€™s problem, attention, and wallet share.',
      businessScenario:
        'Stakeholders often name only 1â€“2 famous competitors while ignoring local search-pack rivals and indirect substitutes that quietly steal conversions.',
      skillsToLearn: [
        'Commercial buyer-intent competitor discovery',
        'Direct vs indirect vs status-quo classification',
        'Structured Google Maps & Google Search logging',
      ],
      requiredTools: [
        { name: 'Google Search', cost: 'Free', url: 'https://www.google.com' },
        { name: 'Google Maps', cost: 'Free', url: 'https://maps.google.com' },
        { name: 'Google Sheets', cost: 'Free', url: 'https://sheets.google.com' },
      ],
      requiredResources: ['Module 2 Google Sheet workbook', 'Incognito browser window'],
      stepByStepInstructions: [
        'Open an incognito browser window and search 3 buyer-intent phrases (e.g., "[service] near me", "best [product] for [audience]", "[brand] alternative").',
        'For local businesses, search Google Maps in the target neighborhood and inspect top map-pack listings.',
        'Identify at least 5 competitors: minimum 3 Direct competitors, 1â€“2 Indirect competitors, and note 1 Status-Quo/DIY alternative.',
        'Log each in a "Competitor List" tab with: Name, Type (Direct/Indirect/Status Quo), Website URL, Location/Reach, Primary Offer, Price Positioning, Discovery Source, and Audit Date.',
        'Write a 2-sentence note explaining why each rival matters to your target customer.',
      ],
      expectedOutput:
        'A dated "Competitor List" tab profiling 5+ real competitors plus 1 status-quo alternative with verified URLs and classification rationale.',
      exampleOutput:
        'Rival 1: [Real Local Brand] | Type: Direct | Discovery: Google Maps top 3 | Price Tier: Mid-range | Why relevant: Targets identical neighborhood radius with online booking.',
      submissionRequirements: [
        'Minimum 5 real competitors (3+ direct, 1+ indirect) + 1 status-quo alternative',
        'Exact audit date recorded',
        'Working URLs or Google Maps listing links',
      ],
      evaluationCriteria: [
        'Competitors genuinely serve the same customer problem',
        'Accurate distinction between direct and indirect models',
        'Clean, dated, sourced Google Sheets structure',
      ],
      evaluationChecklist: [
        'At least 5 real competitors are listed with accurate links.',
        'At least 3 are tagged Direct and at least 1 is tagged Indirect.',
        'Status-quo/DIY alternative is clearly noted.',
        'Audit date and discovery source (Search/Maps) are logged.',
      ],
      commonMistakes: [
        'Listing giant international conglomerates unrelated to the actual target buyer.',
        'Forgetting indirect substitutes and DIY habits.',
        'Omitting the observation date or source URL.',
      ],
      estimatedHours: 0.75,
    },
    {
      id: 'a-m2-3',
      moduleId: 'mod-2',
      chapterId: 'm2-c4',
      title: 'Analyze Competitor Websites (10-Point Audit)',
      objective:
        'Audit your 5+ competitorsâ€™ websites across UX, messaging clarity, offers, trust signals, mobile usability, and basic SEO structure to identify concrete conversion gaps.',
      businessScenario:
        'Your website competes tab-by-tab against rival landing pages. Understanding what others communicate wellâ€”and where they create frictionâ€”lets you build a sharper customer experience.',
      skillsToLearn: [
        '5-second above-the-fold clarity evaluation',
        'Conversion UX & trust-signal auditing',
        'Separating factual observations from strategic insights',
      ],
      requiredTools: [
        { name: 'Google Search', cost: 'Free', url: 'https://www.google.com' },
        { name: 'Google Sheets', cost: 'Free', url: 'https://sheets.google.com' },
      ],
      requiredResources: ['Your "Competitor List" tab', 'Desktop browser + mobile phone/responsive inspector'],
      stepByStepInstructions: [
        'Create a "Website Audit" tab in Google Sheets with competitors as columns (or rows) and 10 standardized checkpoints.',
        'Evaluate every site on: (1) 5-Second Headline Clarity, (2) Pricing/Offer Transparency, (3) Primary CTA & Friction, (4) Mobile Usability, (5) Trust Signals (reviews, proof, guarantees), (6) FAQ/Objection Handling, (7) Lead Capture Mechanism, (8) Basic SEO Title/H1 Clarity, (9) Checkout/Booking Flow, and (10) Visual Differentiation.',
        'Record concrete factual notes ("No prices shown; contact form asks 7 fields") alongside a 1â€“5 clarity/UX score.',
        'Check at least 2 screenshots or page views per site on a mobile screen width.',
        'Highlight the top 3 recurring weaknesses visible across 3 or more rivals.',
      ],
      expectedOutput:
        'A completed 10-point Website Audit matrix covering 5 competitors (or 3â€“5 deep sites if an indirect rival has no site) with 3 highlighted gap opportunities.',
      exampleOutput:
        'Observation: 4 of 5 competitors omit return/refund policy near checkout CTA â†’ Opportunity: Add concise "30-day hassle-free exchange" microcopy directly below our primary button.',
      submissionRequirements: [
        '10 checkpoints scored for each audited competitor website',
        'Specific factual notes (no vague "looks good" comments)',
        'Summary of 3 exploitable UX/messaging gaps',
      ],
      evaluationCriteria: [
        'Depth and objectivity of observations',
        'Mobile viewport reviewed alongside desktop',
        'Clear translation of weaknesses into opportunities',
      ],
      evaluationChecklist: [
        'All 10 audit checkpoints are scored consistently.',
        'Facts are separated from subjective taste or guesses.',
        'Mobile experience notes are included.',
        '3 concrete website opportunities are summarized at the bottom.',
      ],
      commonMistakes: [
        'Judging purely by aesthetic colors instead of clarity, trust, and CTA friction.',
        'Writing vague one-word cells like "Okay" or "Good."',
        'Ignoring mobile layouts where most consumer traffic arrives.',
      ],
      estimatedHours: 1.0,
    },
    {
      id: 'a-m2-4',
      moduleId: 'mod-2',
      chapterId: 'm2-c4',
      title: 'Analyze Competitor Social Media Accounts',
      objective:
        'Evaluate organic social execution across your competitorsâ€™ primary channelsâ€”mapping content pillars, formats, posting cadence, hooks, and buying-intent comment signals.',
      businessScenario:
        'Organic social feeds show what brands repeat consistently and which buyer questions spill straight into public comment threads unanswered.',
      skillsToLearn: [
        'Content pillar & format-mix reverse engineering',
        'Hook & bio-funnel auditing',
        'Mining comment sections for qualitative buyer questions',
      ],
      requiredTools: [
        { name: 'Google Sheets', cost: 'Free', url: 'https://sheets.google.com' },
        { name: 'Google Search', cost: 'Free', url: 'https://www.google.com' },
      ],
      requiredResources: ['Competitor public Instagram, YouTube, or LinkedIn URLs', 'Module 2 workbook'],
      stepByStepInstructions: [
        'Create a "Social Audit" tab for 3â€“5 competitorsâ€™ primary active public social profiles.',
        'Record profile basics: Platform, Handle/URL, Bio Clarity, Link-in-Bio Destination, and Audit Date.',
        'Inspect the most recent 15â€“20 posts per account and note: Approximate Posting Cadence (posts/week), Format Mix (% Reels/Video vs Carousel vs Static), and Top Content Pillars (Education, Proof, Behind-the-Scenes, Promo, Entertainment).',
        'Copy 2 strong opening hooks (first line or first 3 seconds) per competitor and describe what makes them stop attention.',
        'Capture 5â€“10 recurring questions or complaints from public comment sections to use later in your personas and content ideas.',
      ],
      expectedOutput:
        'A structured Social Media Audit tab with cadence/format patterns, winning hooks, comment-mined questions, and 3 content-gap ideas for your brand.',
      exampleOutput:
        'Observed Pattern: Rivals post heavily about product features via static flyers; almost zero behind-the-scenes process Reels. Comment question repeated: "Does it work in humid weather?" â†’ Content Gap: 20-sec real humidity test Reel.',
      submissionRequirements: [
        '3â€“5 audited public social accounts with links and audit dates',
        'Format mix, posting cadence, and content pillars documented',
        'At least 5 real comment-section questions or sentiment takeaways',
      ],
      evaluationCriteria: [
        'Focuses on strategic content execution beyond raw follower count',
        'Extracts actionable buyer questions from comments',
        'Honest public observations with zero fabricated reach/engagement estimates',
      ],
      evaluationChecklist: [
        'Last 15â€“20 posts were reviewed for each audited account.',
        'Bio clarity and link-in-bio funnel were assessed.',
        'Format mix and content pillars are summarized clearly.',
        '3 differentiated content ideas stem directly from observed gaps.',
      ],
      commonMistakes: [
        'Ranking social quality solely by total follower count.',
        'Evaluating only 1â€“2 pinned posts instead of a representative recent sample.',
        'Skipping comment sections where real objections hide.',
      ],
      estimatedHours: 1.0,
    },
    {
      id: 'a-m2-5',
      moduleId: 'mod-2',
      chapterId: 'm2-c3',
      title: 'Create 2 Data-Backed Customer Personas',
      objective:
        'Turn segmentation, review mining, comment questions, and survey insights into two concise, actionable one-page customer persona cards.',
      businessScenario:
        'Before writing ads or designing landing pages, creative and media teams need sharp human profiles grounded in observed pain points, triggers, objections, and exact buyer phrasing.',
      skillsToLearn: [
        '4-bucket pain-point categorization',
        'Mapping buying triggers, objections & 5-stage decision journeys',
        'Voice-of-Customer (VoC) quoting and hypothesis labeling',
      ],
      requiredTools: [
        { name: 'Google Maps', cost: 'Free', url: 'https://maps.google.com' },
        { name: 'Google Sheets', cost: 'Free', url: 'https://sheets.google.com' },
        { name: 'Google Forms', cost: 'Free', url: 'https://forms.google.com' },
      ],
      requiredResources: ['At least 15 real quotes from Google Maps reviews, forums, social comments, or surveys'],
      stepByStepInstructions: [
        'First build a short "VoC Quote Bank" (15+ raw quotes from Google Maps reviews, Reddit/forums, competitor comments, or your Google Form) tagged by pain bucket: Financial, Time/Productivity, Process/Friction, or Trust/Support.',
        'Draft Persona 1 (Primary Target Segment) and Persona 2 (Secondary Segment) as clean 1-page profiles in Google Sheets or Docs.',
        'Populate every section: Snapshot & Context, Demographic/Geographic/Psychographic/Behavioural Summary, Goals, 3â€“5 Pain Points (by bucket), Functional/Emotional/Social Needs, Buying Triggers, Top Objections, 5-Stage Journey Channels, and 3 verbatim VoC quotes.',
        'Add an "Evidence Tag" beside each major bullet (Observed Source vs Hypothesis to Validate).',
        'End each persona card with 2 sample ad hooks and 1 landing-page FAQ inspired directly by its quotes.',
      ],
      expectedOutput:
        'Two crisp one-page Customer Persona Cards backed by a 15-quote Voice-of-Customer bank and sample messaging hooks.',
      exampleOutput:
        'Persona 1: "Riya â€” Busy Studio Founder" | Trigger: Lost client lead due to late reply | Pain (Time + Trust): Manual follow-ups | Objection: "Too hard to set up" | VoC Hook: "Stop losing warm inquiries while youâ€™re in client sessions."',
      submissionRequirements: [
        '15+ categorized VoC quotes with source noted',
        '2 distinct one-page persona cards (Primary & Secondary)',
        'Clear distinction between observed evidence and hypotheses',
      ],
      evaluationCriteria: [
        'Zero irrelevant triviaâ€”every field aids marketing decisions',
        'Personas represent genuinely distinct segments/motivations',
        'Hooks and FAQs mirror real buyer language',
      ],
      evaluationChecklist: [
        'Both personas cover all 4 pain buckets, triggers, and objections.',
        'At least 3 verbatim quotes appear on each persona card.',
        'Evidence sources or "Hypothesis" labels are transparent.',
        '2 ad hooks + 1 FAQ directly reflect persona insights.',
      ],
      commonMistakes: [
        'Adding fictional hobbies/trivia while skipping triggers and objections.',
        'Presenting assumptions as verified customer facts.',
        'Making Persona 1 and Persona 2 sound almost identical.',
      ],
      estimatedHours: 1.0,
    },
    {
      id: 'a-m2-6',
      moduleId: 'mod-2',
      chapterId: 'm2-c6',
      title: 'Market Trend & Demand Research Brief',
      objective:
        'Assess category momentum, seasonality, geographic hotspots, and commercial intent using Google Trends and Google Search.',
      businessScenario:
        'A business plans its launch calendar and content roadmap for the next 12 months. You must advise whether demand is evergreen, seasonal, rising, or fadingâ€”and when campaigns should ramp up.',
      skillsToLearn: [
        'Interpreting Google Trends 0â€“100 relative indices properly',
        'Comparing 5-year vs 12-month demand curves',
        'Triangulating commercial intent with autocomplete & People Also Ask',
      ],
      requiredTools: [
        { name: 'Google Trends', cost: 'Free', url: 'https://trends.google.com' },
        { name: 'Google Search', cost: 'Free', url: 'https://www.google.com' },
        { name: 'Google Sheets', cost: 'Free', url: 'https://sheets.google.com' },
      ],
      requiredResources: ['2â€“4 category keyword phrases', 'Module 2 workbook'],
      stepByStepInstructions: [
        'Open Google Trends and compare 2â€“3 core product/service phrases in your target country/region.',
        'Analyze and capture clean screenshots (with date) of BOTH the Past 5 Years view and the Past 12 Months view.',
        'Record the demand pattern classification (Evergreen, Seasonal, Structural Growth, or Fad) and pinpoint peak vs trough months.',
        'Log Top 3â€“5 Geographic Subregions showing highest relative interest and Top 5 Rising/Related Queries.',
        'Run Google Search for those core terms and document 5 commercial-intent autocomplete phrases + 5 People Also Ask questions.',
        'Write a short timing recommendation advising when SEO, creator seeding, and paid ads should start (4â€“8 weeks pre-peak for seasonal niches).',
      ],
      expectedOutput:
        'A dated Trend & Demand Brief containing 5-year and 12-month Google Trends evidence, regional hotspots, 10 search-intent queries, and a seasonal launch-timing recommendation.',
      exampleOutput:
        'Classification: Seasonal + Mild Multi-Year Growth | Peak: Marchâ€“May | Recommended Prep Start: Late January (6â€“8 weeks pre-peak) | Rising Query Pattern: "non-sticky / travel-size."',
      submissionRequirements: [
        'Both 5-year and 12-month Google Trends comparisons (dated screenshots or CSV links)',
        'Regional hotspots and rising queries logged',
        '5 autocomplete + 5 People Also Ask commercial queries + timing recommendation',
      ],
      evaluationCriteria: [
        'Accurate explanation of relative 0â€“100 Trends scoring (no absolute-volume confusion)',
        'Clear link between seasonal curve and recommended launch window',
        'Relevant commercial-intent search insights',
      ],
      evaluationChecklist: [
        'Both 5-year and 12-month windows are analyzed.',
        'Demand type is correctly classified with reasoning.',
        'Geographic hotspots and rising queries are documented.',
        'Explicit disclaimer clarifies Trends reflects relative interest, not raw counts.',
      ],
      commonMistakes: [
        'Claiming a Trends score of "75" means 75,000 searches.',
        'Looking only at the last 30 days to diagnose long-term market health.',
        'Ignoring regional differences when planning local/state ad targeting.',
      ],
      estimatedHours: 0.75,
    },
    {
      id: 'a-m2-7',
      moduleId: 'mod-2',
      chapterId: 'm2-c5',
      title: 'Competitor Comparison Spreadsheet & Ad Library Log',
      objective:
        'Consolidate website, social, offer, and live paid-ad intelligence (Meta Ad Library & Google Ads Transparency Center) into one clean, executive-scannable comparison workbook.',
      businessScenario:
        'Founders need a single side-by-side matrix comparing where each competitor wins, where they run ads, and where open differentiation sitsâ€”without jumping across 30 browser tabs.',
      skillsToLearn: [
        'Inspecting Meta Ad Library & Google Ads Transparency Center ethically',
        'Building clean comparative matrices with scoring formulas',
        'Maintaining data integrity with zero invented private ad metrics',
      ],
      requiredTools: [
        { name: 'Meta Ad Library', cost: 'Free', url: 'https://www.facebook.com/ads/library' },
        { name: 'Google Ads Transparency Center', cost: 'Free', url: 'https://adstransparency.google.com' },
        { name: 'Google Sheets', cost: 'Free', url: 'https://sheets.google.com' },
      ],
      requiredResources: ['Completed Assignments a-m2-2, a-m2-3, and a-m2-4'],
      stepByStepInstructions: [
        'Open Meta Ad Library and Google Ads Transparency Center, search your 5+ competitors by name/domain and target region, and record active ad observations with exact audit dates (explicitly write "No active ads observed" when none appear).',
        'Create an "Ad Analysis Log" logging at least 10 active ads (or all available ads + note if fewer): Advertiser, Platform, Format, Active Start Date, Opening Hook, Core Offer/Angle, CTA, and Landing Destination Type.',
        'Build a master "Competitor Comparison" sheet comparing all 5+ rivals across: Category Type, Price Tier, Primary Offer, Website Clarity (1â€“5), Trust Proof (1â€“5), Mobile Booking/UX (1â€“5), Organic Social Focus, Active Paid Channels, Main Strength, and Main Gap.',
        'Add a =SUM() or =AVERAGE() summary row/column and insert at least 1 clean Google Sheets bar/column chart.',
        'Add a footnote stating clearly that ad libraries do not disclose private spend, CTR, or ROAS.',
      ],
      expectedOutput:
        'A polished, formula-driven Competitor Comparison Spreadsheet paired with a dated 10-entry Ad Analysis Log and 1 visual comparison chart.',
      exampleOutput:
        'Summary Insight: 3 competitors run heavy Meta promo ads dropping traffic on generic homepages; 0 competitors pair dedicated objection-handling landing pages with transparent comparison charts.',
      submissionRequirements: [
        'Dated Meta Ad Library & Google Ads Transparency Center log (10+ observations or honest "no active ads" notes)',
        'Master Competitor Comparison Matrix across 5+ rivals with formulas',
        'At least 1 clean chart + explicit ad-library limits footnote',
      ],
      evaluationCriteria: [
        'Spreadsheet readability, formatting, and formula accuracy',
        'Depth of ad-hook and funnel-destination observations',
        'Strict honestyâ€”zero fabricated spend/CTR/ROAS claims',
      ],
      evaluationChecklist: [
        'Both Meta Ad Library and Google Ads Transparency Center were checked.',
        'Active dates, hooks, formats, and landing destinations are logged.',
        'Comparison matrix includes formulas (=SUM or =AVERAGE) and 1 chart.',
        'Explicit footnote explains public ad-library limitations.',
      ],
      commonMistakes: [
        'Fabricating estimated monthly ad spend or ROAS numbers.',
        'Checking only Meta and skipping Google Ads Transparency Center.',
        'Leaving unformatted walls of text instead of concise, scannable cells.',
      ],
      estimatedHours: 1.0,
    },
    {
      id: 'a-m2-8',
      moduleId: 'mod-2',
      chapterId: 'm2-c6',
      title: 'SWOT Analysis & Final Market Research Report',
      objective:
        'Synthesize every Module 2 insight into a client-ready, portfolio-grade Market Research and Competitor Analysis Report featuring SWOT, Positioning Statement, 2Ã—2 Map, and a prioritized 30-day action plan.',
      businessScenario:
        'This capstone deliverable mirrors a real agency discovery presentation delivered to a founder or hiring manager before launching SEO, social, and paid media campaigns.',
      skillsToLearn: [
        'Evidence-backed SWOT & TOWS action pairing',
        'Sharp market positioning & 2Ã—2 competitive mapping',
        'Executive storytelling & transparent research reporting',
      ],
      requiredTools: [
        { name: 'Google Sheets', cost: 'Free', url: 'https://sheets.google.com' },
        { name: 'Google Trends', cost: 'Free', url: 'https://trends.google.com' },
        { name: 'Meta Ad Library', cost: 'Free', url: 'https://www.facebook.com/ads/library' },
        { name: 'Google Ads Transparency Center', cost: 'Free', url: 'https://adstransparency.google.com' },
      ],
      requiredResources: ['Outputs from Assignments a-m2-1 through a-m2-7', 'Google Slides / Docs (or Canva free) for final PDF presentation'],
      stepByStepInstructions: [
        'Draft an evidence-backed SWOT Matrix (3â€“4 specific bullets per quadrant) referencing exact findings from your audits, reviews, and trendsâ€”strictly separating internal (S/W) from external (O/T).',
        'Add 2 TOWS action pairings (e.g., how a specific Strength captures a specific Opportunity, and how to defend a Weakness against a Threat).',
        'Write your Positioning Statement using: "For [target segment], [Brand] is the [category] that [differentiated benefit] because [proof]."',
        'Sketch a 2Ã—2 Positioning Map using two buyer-valued axes, plotting all 5+ competitors honestly plus your chosen open positioning corner.',
        'Assemble your final 8-section Market Research & Competitor Analysis Report (10â€“15 clean slides or structured doc): (1) Title & Executive Summary, (2) Scope & Methodology/Limitations, (3) Market Trends & Demand Analysis, (4) Segmentation Matrix, (5) 2 Customer Personas & VoC Quotes, (6) Competitor Website/Social/Ad Highlights + Matrix Link, (7) SWOT & Positioning Map, (8) Prioritized 30/60/90-Day Marketing Action Plan.',
        'Review every figure and label any simulated/illustrative assumptions clearly before publishing to your portfolio.',
      ],
      expectedOutput:
        'A polished, portfolio-ready "Market Research and Competitor Analysis Report" (PDF deck or written report) linked to your organized Google Sheets research workbook.',
      exampleOutput:
        '12-slide PDF Discovery Deck opening with a crisp 1-page Executive Summary, visual Google Trends curves, 2 research-backed personas, competitor matrix chart, SWOT + TOWS moves, 2Ã—2 Positioning Map, and 5 prioritized 30-day actions.',
      submissionRequirements: [
        'Final 8-section Market Research & Competitor Analysis Report (PDF/Slides/Doc)',
        'Linked Google Sheets workbook containing all raw tabs from a-m2-1 to a-m2-7',
        'Clear Methodology, Audit Dates & Simulated/Limitations disclosure',
      ],
      evaluationCriteria: [
        'Strategic coherence connecting raw research â†’ insight â†’ positioning â†’ action plan',
        'Evidence-backed SWOT (no vague generic filler)',
        'Differentiated Positioning Statement & honest 2Ã—2 Map',
        'Executive clarity, visual polish, and strict data honesty',
      ],
      evaluationChecklist: [
        'Report opens with a concise, decision-focused Executive Summary.',
        'All 8 required sections are included and flow logically.',
        'SWOT accurately separates internal vs external factors and includes 2 action pairings.',
        'Positioning Statement includes target, category, benefit, and believable proof.',
        'Data limitations, audit dates, and any simulated labels are transparently disclosed.',
        'Prioritized 30-day action plan connects straight back to research findings.',
      ],
      commonMistakes: [
        'Writing a bloated data dump with zero prioritized recommendations.',
        'Leaving SWOT bullets generic or failing to connect findings to the Positioning Statement.',
        'Presenting simulated examples or small surveys without transparent labeling.',
        'Plotting your brand alone in the top-right corner without justifying believable proof.',
      ],
      isFinalDeliverable: true,
      estimatedHours: 1.25,
    },
  ],
  examQuestionIds: ['q-m2-1', 'q-m2-2', 'q-m2-3', 'q-m2-4', 'q-m2-5', 'q-m2-6'],
};
