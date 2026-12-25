import { Module } from '../../types/lms';
import { buildLesson, buildSixCategoryQA } from '../contentHelpers';

export const module1: Module = {
  id: 'mod-1',
  number: 1,
  code: 'MOD-01',
  title: 'Digital Marketing Fundamentals',
  shortTitle: 'Fundamentals',
  description:
    'Build an unshakeable foundation in core marketing principles, digital channels, the integrated digital ecosystem, marketing funnels, customer journeys, performance metrics, and end-to-end digital marketing strategy.',
  durationHours: 10,
  theoryHours: 2.5,
  practicalHours: 7.5,
  difficulty: 'beginner',
  skillKey: 'fundamentals',
  finalDeliverableTitle: 'Complete Digital Marketing Strategy',
  accentColor: '#2563eb',
  tools: [
    { name: 'Google Docs', cost: 'Free', note: 'Draft personas, messaging frameworks, and the final strategy deck.' },
    { name: 'Google Sheets', cost: 'Free', note: 'Build KPI calculators, channel scorecards, and budget split sheets.' },
    { name: 'diagrams.net (draw.io)', cost: 'Free', note: 'Create ecosystem maps and multi-stage marketing funnel diagrams.' },
    { name: 'Canva', cost: 'Freemium', note: 'Present polished visual journey maps, buyer personas, and pitch decks.' },
    { name: 'Miro', cost: 'Freemium', note: 'Collaborative whiteboard for touchpoint mapping and brainstorming.' },
    { name: 'Google Trends', cost: 'Free', note: 'Check category demand and seasonal interest during strategy planning.' },
  ],
  examQuestionIds: ['q-m1-1', 'q-m1-2', 'q-m1-3', 'q-m1-4', 'q-m1-5', 'q-m1-6'],
  chapters: [
    {
      id: 'm1-c1',
      moduleId: 'mod-1',
      number: 1,
      title: 'Introduction to Marketing',
      description:
        'Understand what marketing truly means beyond advertising, trace how marketing philosophies evolved, master the 4Ps and 7Ps, and compare traditional versus digital marketing.',
      estimatedHours: 0.6,
      topicsCovered: [
        'Meaning and definition of marketing',
        'Importance and business objectives of marketing',
        'Five marketing philosophies',
        'The end-to-end marketing process',
        'The 4Ps and 7Ps marketing mix',
        'Marketing vs Advertising vs Selling',
        'Traditional vs Digital marketing',
      ],
      lessons: [
        buildLesson({
          id: 'm1-c1-l1',
          moduleId: 'mod-1',
          chapterId: 'm1-c1',
          title: 'Core Marketing Principles, Philosophies, and the 7Ps Mix',
          durationMinutes: 35,
          level: 'beginner',
          introduction:
            'Many beginners believe marketing is just posting on Instagram or running ads. In reality, marketing begins long before a single ad goes live: it starts with understanding a human need, crafting an offer that genuinely solves a problem, pricing it fairly, making it easy to buy, and communicating its value clearly. This lesson builds that core business mindset so every digital tool you learn later has a solid strategic purpose.',
          learningObjectives: [
            'Define marketing accurately and distinguish it from advertising and selling.',
            'Explain the five core marketing philosophies and identify which mindset a brand uses.',
            'Apply the 4Ps (product marketing mix) and 7Ps (extended service mix) to any business.',
            'Compare traditional and digital marketing across cost, targeting, measurability, and interactivity.',
          ],
          meaningAndDefinition:
            'According to the American Marketing Association, marketing is the activity, set of institutions, and processes for creating, communicating, delivering, and exchanging offerings that have value for customers, clients, partners, and society at large. In plain English, marketing is everything a business does to discover what people need, design a compelling solution, bring it to their attention, persuade them to choose it, and keep them happy enough to return and recommend it.',
          detailedExplanation: [
            'Marketing serves four primary business objectives: creating awareness so potential buyers know you exist, generating demand and qualified revenue, differentiating your brand from competitors so you do not compete solely on lowest price, and building long-term customer relationships that turn one-time buyers into repeat advocates.',
            'Over the last century, businesses have operated under five marketing philosophies. The Production Concept assumes customers favor widely available, affordable goods (focused on efficiency and scale). The Product Concept assumes buyers always pick the highest-quality or most innovative product (which risks "marketing myopia" if nobody needs those extra features). The Selling Concept assumes customers will not buy unless aggressively persuaded (common in high-pressure sales). The Marketing Concept flips this around: research customer needs first, then build and deliver value better than competitors. Finally, the Societal Marketing Concept balances customer satisfaction, company profit, and long-term social and environmental well-being.',
            'The classic Marketing Process follows five sequential steps: (1) Understand the marketplace and customer needs, (2) Design a customer-driven marketing strategy (choosing target segments and positioning), (3) Construct an integrated marketing program using the 4Ps or 7Ps, (4) Engage customers and build profitable relationships, and (5) Capture value back in the form of sales, loyalty, and customer lifetime value.',
            'To turn strategy into action, marketers use the 4Ps—Product (what you sell and the problem it solves), Price (what customers pay, including discounts and payment terms), Place (where and how customers buy or receive it), and Promotion (how you communicate its value). Service businesses and modern digital brands add three more Ps to form the 7Ps: People (staff, support teams, founders, and creators who shape experience), Process (the smooth steps from discovery to onboarding to support), and Physical Evidence (tangible proof of quality such as websites, reviews, packaging, certificates, and clean storefronts).',
            'Beginners frequently confuse marketing, advertising, and selling. Marketing is the broad umbrella covering research, product positioning, pricing, distribution, promotion, and retention. Advertising is one paid subset of promotion—renting attention on TV, billboards, search engines, or social feeds. Selling is the direct, transactional act of converting an interested prospect into a paying buyer through persuasion, demos, or checkout flows.',
            'Traditional marketing uses offline one-way channels like newspapers, radio, TV, print flyers, billboards, and cold calls. It excels at broad local or mass brand visibility but is expensive, hard to target narrowly, and difficult to measure precisely. Digital marketing uses internet-connected channels such as search engines, websites, social media, email, and online video. It enables two-way interaction, granular audience targeting, flexible budgets, rapid testing, and clear performance measurement.',
          ],
          importantTerminology: [
            {
              term: 'Marketing Mix (4Ps / 7Ps)',
              definition: 'The controllable set of tactical tools—Product, Price, Place, Promotion, plus People, Process, and Physical Evidence—that a business blends to influence buyer demand.',
              example: 'A coffee shop uses eco-friendly cups (Product), combo pricing (Price), Swiggy/Zomato plus walk-in (Place), and Reels (Promotion).',
            },
            {
              term: 'Value Proposition',
              definition: 'A clear statement explaining why a customer should buy from you instead of competitors, emphasizing concrete benefits over vague slogans.',
              example: 'Same-day grocery delivery from local farms with zero packaging plastic.',
            },
            {
              term: 'Marketing Myopia',
              definition: 'Focusing too narrowly on product features instead of the underlying customer need the product fulfills.',
              example: 'Believing a business sells "drill bits" instead of "clean holes in the wall."',
            },
            {
              term: 'Societal Marketing Concept',
              definition: 'A philosophy that aims to satisfy customer needs profitably while also protecting long-term community and environmental interests.',
              example: 'A clothing brand using recycled fabric and transparent fair-wage sourcing.',
            },
            {
              term: 'Physical Evidence',
              definition: 'Tangible or visible clues customers use to judge the trustworthiness and quality of a service before buying.',
              example: 'Verified Google reviews, a fast mobile-friendly website, and clean clinic interiors.',
            },
          ],
          howItWorks: [
            'Step 1 — Research Needs: Observe real customer problems, habits, budgets, and alternatives before designing promotions.',
            'Step 2 — Craft the Offer: Align the Product, Price, and Place so the offering is genuinely attractive and accessible.',
            'Step 3 — Design Service Proof: Strengthen People, Process, and Physical Evidence so buyers feel safe choosing you.',
            'Step 4 — Communicate & Exchange: Deploy Promotion (advertising, content, PR, outreach) to start conversations and close sales.',
            'Step 5 — Deliver & Retain: Fulfill the promise smoothly so satisfied customers buy again and refer peers.',
          ],
          whyBusinessesUseIt: [
            'Avoids wasting ad spend trying to promote a poorly positioned or overpriced product.',
            'Creates clear differentiation in crowded markets where competitors sell similar items.',
            'Aligns product, sales, customer support, and communication teams around one customer promise.',
            'Helps decide when to invest in offline traditional media versus measurable digital channels.',
          ],
          typesAndCategories: [
            {
              name: 'Production & Product Philosophies',
              description: 'Internally focused approaches emphasizing low cost/wide availability or superior craftsmanship and features.',
              example: 'A bulk stationery factory lowering per-unit cost to supply regional schools.',
            },
            {
              name: 'Selling Philosophy',
              description: 'Inside-out approach relying heavily on sales volume and promotional pressure to move existing inventory.',
              example: 'End-of-season clearance pushes or outbound cold-calling for generic insurance plans.',
            },
            {
              name: 'Marketing & Societal Philosophies',
              description: 'Outside-in approaches anchored in customer research, satisfaction, and long-term ethical impact.',
              example: 'A skincare brand formulating fragrance-free sensitive-skin products in refillable bottles.',
            },
            {
              name: 'Traditional vs. Digital Mix',
              description: 'Offline broadcast reach (TV, print, outdoor) contrasted with interactive online channels (search, social, email).',
              example: 'Combining a city billboard launch with geo-targeted Instagram ads and Google Search capture.',
            },
          ],
          realWorldExamples: [
            {
              brandOrScenario: 'GreenLeaf Cold-Pressed Juices (Simulated Local Brand)',
              context: 'A neighborhood juice bar originally ran flyers reading "Best Juices in Town!" and saw almost no repeat buyers.',
              outcome: 'By shifting from the Selling Concept to the Marketing Concept and auditing all 7Ps—adding weekly subscription pricing (Price), WhatsApp pre-ordering (Place/Process), glass bottle returns (Societal value), and verified review cards (Physical Evidence)—the simulated scenario illustrates how aligning fundamentals makes digital ads far more effective.',
              isSimulated: true,
            },
            {
              brandOrScenario: 'PureCare Dental Clinic (Simulated Service Business)',
              context: 'Patients hesitated to book root canal consultations online despite low promotional pricing.',
              outcome: 'Mapping the 7Ps revealed weak Physical Evidence and Process friction. Adding doctor bio videos (People), transparent treatment timelines (Process), and clean booking confirmation emails (Physical Evidence) addressed patient anxiety before raising ad spend.',
              isSimulated: true,
            },
          ],
          professionalUseCases: [
            'Conducting a 7Ps audit when onboarding a new freelance or agency client.',
            'Explaining to small-business owners why ads cannot fix broken pricing or slow checkout processes.',
            'Planning integrated launch campaigns that coordinate offline events with online retargeting.',
          ],
          toolsRequired: [
            { name: 'Google Docs', cost: 'Free', purpose: 'Document the 7Ps marketing mix table and traditional-vs-digital checklist.' },
            { name: 'Google Sheets', cost: 'Free', purpose: 'Build side-by-side comparison matrices and competitor pricing tables.' },
            { name: 'Canva', cost: 'Freemium', purpose: 'Turn your 7Ps audit into a clean one-page client presentation slide.' },
          ],
          toolTutorials: [
            {
              toolName: 'Google Docs',
              costType: 'Free',
              requiresLiveAccount: false,
              steps: [
                'Open docs.google.com and create a blank document titled "[Brand Name] — 7Ps Marketing Audit".',
                'Insert a 3-column, 8-row table with headers: Element (7Ps), Current State, Improvement Opportunity.',
                'Fill in Product, Price, Place, Promotion, People, Process, and Physical Evidence using concrete observations.',
                'Add a short section below comparing two traditional tactics and two digital tactics suited for the brand.',
                'Export as PDF (File → Download → PDF) for easy portfolio sharing.',
              ],
              outputPreview: 'A structured 1-page 7Ps audit table highlighting exact strengths, friction points, and prioritized quick wins.',
            },
          ],
          practicalDemonstration: {
            title: '7Ps Audit for a Simulated Weekend Bakery',
            scenario: 'CrumbCraft Bakery (Simulated) sells sourdough loaves only on weekends and wants more local orders without slashing prices.',
            steps: [
              'Product: Artisan 48-hour fermented sourdough, garlic focaccia, and gluten-friendly oat loaves.',
              'Price: Mid-premium pricing with a 3-loaf monthly bundle discount to stabilize demand.',
              'Place: Walk-in pickup stall, local WhatsApp catalog, and neighborhood café partnerships.',
              'Promotion: Friday baking process Reels, neighborhood flyer inserts (traditional), and Google Business Profile posts (digital).',
              'People: Head baker answering ingredient questions directly in comments and at pickup.',
              'Process: Pre-order cutoff Thursday 6 PM with exact 30-minute pickup slots so loaves never sell out unexpectedly.',
              'Physical Evidence: Clear baking timestamps on kraft paper bags, crisp crumb photos, and customer review highlights.',
            ],
            sampleOutput: 'Resulting strategy shift: Instead of discounting loaves by 20%, CrumbCraft fixes Place/Process friction via pre-order slots and shows fermentation craftsmanship as Physical Evidence.',
            note: 'Simulated educational example built to demonstrate how the 7Ps work together.',
          },
          handsOnAssignment: {
            title: 'Complete a 7Ps & Traditional vs Digital Audit',
            instructions: [
              'Pick one local business you know (or invent a clearly labeled simulated service business).',
              'Write one sentence stating which marketing philosophy it currently follows and why.',
              'Complete a table covering all 7Ps with at least two specific bullet points per P.',
              'List three traditional tactics and three digital tactics the business could combine, noting cost, targeting, and measurability.',
            ],
            deliverable: 'A 1–2 page Google Doc or PDF exported cleanly with the 7Ps table and comparison chart.',
            estimatedMinutes: 25,
          },
          expectedPracticalOutput:
            'A concise audit document proving you can evaluate a real business holistically beyond ads, spotting at least three actionable gaps across Product, Price, Place, Promotion, People, Process, or Physical Evidence.',
          commonMistakes: [
            'Treating marketing and advertising as synonyms and jumping straight into ad creation.',
            'Using only the 4Ps for a service business while ignoring People, Process, and Physical Evidence.',
            'Writing vague filler like "Good quality product" instead of tangible benefits and proof.',
            'Assuming digital marketing always replaces traditional marketing instead of combining them where local reach matters.',
          ],
          bestPractices: [
            'Always audit the 7Ps before recommending a media budget or channel.',
            'Write positioning statements from the customer’s perspective ("Helps busy parents...") rather than the company’s.',
            'Pair offline traditional awareness with trackable digital responses (QR codes, custom URLs, or promo codes).',
            'Revisit pricing and process regularly—small conversion fixes often beat big ad spend increases.',
          ],
          interviewQuestions: [
            {
              question: 'What is the difference between marketing, advertising, and selling?',
              sampleAnswer: 'Marketing is the end-to-end process of researching needs, creating value, pricing, distributing, promoting, and retaining customers. Advertising is a paid promotional tool used to reach an audience. Selling is the direct interaction that converts an interested buyer into a completed transaction.',
            },
            {
              question: 'Why do service businesses rely on the 7Ps instead of only the 4Ps?',
              sampleAnswer: 'Services are intangible, so customers cannot inspect them on a shelf before paying. People (staff expertise), Process (how smooth booking and delivery feel), and Physical Evidence (reviews, website polish, testimonials) give buyers confidence to choose the service.',
            },
          ],
          faqs: [
            {
              question: 'Is traditional marketing dead because of digital marketing?',
              answer: 'No. Outdoor billboards, print packaging, events, and local flyers still build strong trust and broad community familiarity, especially for local retail, real estate, and FMCG brands. Smart marketers blend both based on audience habits and budget.',
            },
            {
              question: 'Which marketing philosophy should a modern beginner practice?',
              answer: 'The Marketing Concept—paired with Societal responsibility whenever relevant. Always start with real audience needs rather than pushing whatever the business already built.',
            },
          ],
          lessonSummary:
            'Marketing is the strategic engine of value creation, communication, delivery, and retention—not merely advertising. By mastering the five marketing philosophies, the 5-step process, the 4Ps/7Ps mix, and how traditional and digital channels complement each other, you gain the business judgment needed to run profitable digital campaigns.',
          qaItems: buildSixCategoryQA('m1-c1-l1', 'marketing-basics', {
            basic: {
              q: 'Which of the following best describes the relationship between marketing and advertising?',
              a: 'Advertising is one paid subset inside the much broader discipline of marketing.',
              ex: 'Marketing includes market research, product design, pricing, distribution, promotion, and retention. Advertising sits strictly under Promotion as paid communication.',
              rw: 'A sneaker brand researching runner foot pain, setting retail pricing, partnering with stores, and running Instagram video ads is doing marketing; the Instagram video ads alone are advertising.',
              why: 'Equating marketing with advertising ignores the foundational decisions that determine whether an ad can actually convert.',
            },
            intermediate: {
              q: 'A local physiotherapy clinic has a great doctor but loses bookings because patients wait hours for WhatsApp replies and cannot find reviews. Which extended Ps are failing?',
              a: 'Process and Physical Evidence.',
              ex: 'Slow WhatsApp confirmation is a Process breakdown (friction in delivery/booking). Missing visible reviews and patient proof is a Physical Evidence gap.',
              rw: 'PureCare Dental (Simulated) fixed booking drop-off by adding instant automated scheduling links and verified patient testimonials on its landing page.',
              why: 'For intangible healthcare services, buyers evaluate trustworthiness through smooth booking workflows and visible credibility cues.',
            },
            advanced: {
              q: 'How can the Product Concept lead a technically brilliant startup into Marketing Myopia?',
              a: 'By obsessing over product specs and features while ignoring what outcome customers actually want to accomplish.',
              ex: 'When teams assume "better specs automatically sell," they stop listening to buyer usability concerns, pricing reality, and emerging alternatives.',
              rw: 'A note-taking app that keeps adding complex coding plugins while everyday users just want fast, clutter-free voice memos may lose market share to simpler rivals.',
              why: 'Customer needs stay relatively stable while technologies change; focusing on the need prevents blind spots.',
            },
            scenario: {
              q: 'A regional furniture store wants to spend 100% of its ₹50,000 launch budget on newspaper inserts because "everyone reads the paper." How should you advise them?',
              a: 'Recommend a hybrid split combining limited local print (with a QR code) and geo-targeted digital ads plus a Google Business Profile.',
              ex: 'Print offers local familiarity, but pure offline spend lacks targeting precision and conversion tracking. Adding QR codes and digital retargeting makes ROI measurable.',
              rw: 'A showroom can print a weekend invite coupon in local papers while running radius-targeted Instagram ads showing sofa sizes and exact WhatsApp inquiry links.',
              why: 'Hybrid allocation protects local trust while unlocking measurability, interactivity, and budget optimization.',
            },
            interview: {
              q: 'Explain the Marketing Mix (7Ps) using an online course platform as an example.',
              a: 'Product: curriculum & projects; Price: subscription or one-time fee; Place: web/mobile LMS; Promotion: SEO, YouTube, ads; People: mentors & support; Process: onboarding & certification workflow; Physical Evidence: sample lessons, syllabus PDF, and student portfolios.',
              ex: 'Walking through all 7Ps logically proves you understand both strategic value creation and operational customer experience.',
              rw: 'Most EdTech learners check syllabus transparency and sample projects (Physical Evidence) before ever entering checkout.',
              why: 'Concrete mapping demonstrates applied understanding instead of textbook memorization.',
            },
            faq: {
              q: 'Does a brand need to pick only one marketing philosophy forever?',
              a: 'Usually no—a brand can apply efficiency from Production while anchoring overall decisions in the Marketing and Societal concepts.',
              ex: 'Operational efficiency keeps prices affordable, while customer-first positioning drives relevance and loyalty.',
              rw: 'A sustainable home-goods company optimizes factory waste (Production) while designing products based on shopper surveys (Marketing) and using biodegradable materials (Societal).',
              why: 'Philosophies describe dominant decision priorities, and strong companies balance efficiency with customer value and ethics.',
            },
          }),
          quickQuizIds: ['q-m1-1'],
        }),
      ],
    },
    {
      id: 'm1-c2',
      moduleId: 'mod-1',
      number: 2,
      title: 'Introduction to Digital Marketing',
      description:
        'Trace the evolution of digital marketing, explore its core benefits and real limitations, distinguish B2B from B2C dynamics, study online buyer psychology, and map career paths.',
      estimatedHours: 0.6,
      topicsCovered: [
        'Meaning of digital marketing',
        'Evolution from Web 1.0 to AI-era marketing',
        'Importance, benefits, and scope',
        'Limitations and privacy challenges',
        'B2B vs B2C digital marketing',
        'Online consumer behaviour',
        'Career opportunities in digital marketing',
      ],
      lessons: [
        buildLesson({
          id: 'm1-c2-l1',
          moduleId: 'mod-1',
          chapterId: 'm1-c2',
          title: 'Evolution, Scope, B2B vs B2C, and Online Consumer Behaviour',
          durationMinutes: 35,
          level: 'beginner',
          introduction:
            'Whenever someone searches Google for a plumber, scrolls past a short product video, reads verified reviews, or opens a back-in-stock email, digital marketing is shaping their choice. In this lesson, you will learn how digital marketing evolved into today’s data-driven ecosystem, where it shines, what challenges practitioners face, how B2B differs from B2C, and what career paths open up once you build hands-on skills.',
          learningObjectives: [
            'Define digital marketing and trace its evolution across major web eras.',
            'Evaluate both advantages and practical limitations (ad fatigue, privacy, algorithm shifts).',
            'Contrast B2B and B2C buying cycles, decision makers, messaging, and channels.',
            'Identify key psychological stages of online consumer behaviour and major career roles.',
          ],
          meaningAndDefinition:
            'Digital marketing is the practice of promoting products, services, or brands through internet-connected digital devices and platforms—including search engines, websites, social media, email, mobile apps, and online video—to attract, engage, convert, and retain audiences using measurable data.',
          detailedExplanation: [
            'Digital marketing evolved through four recognizable waves. Web 1.0 (1990s) brought static brochure websites, early banner ads, and basic email. Web 2.0 (2000s) introduced search engines at scale, blogs, social networks, and two-way user comments. The Mobile & Social Era (2010s) shifted attention to smartphones, short-form video, programmatic ad bidding, influencers, and real-time analytics. Today’s AI & Privacy-First Era emphasizes first-party data, cookieless measurement, automation, conversational search, and personalized customer experiences.',
            'Businesses embrace digital marketing because it delivers global or hyper-local reach, granular targeting (by search intent, location, interest, or behavior), lower entry barriers for small budgets, real-time testing (A/B testing headlines and visuals in hours), and clear attribution linking spending to leads and sales.',
            'Its scope spans almost every modern industry: e-commerce, SaaS, healthcare, real estate, education, hospitality, local services, nonprofits, and personal brands. Applications include brand awareness, lead generation, direct online sales, app installs, customer onboarding, and post-purchase retention.',
            'However, digital marketing is not magic. Real limitations include intense competition and rising ad costs (CPC/CPM inflation), banner blindness and ad fatigue, third-party cookie deprecation and stricter privacy laws (GDPR, DPDP Act, platform tracking limits), unpredictable search/social algorithm changes, and the risk of over-relying on vanity metrics like likes instead of profit.',
            'Comparing B2B (Business-to-Business) vs B2C (Business-to-Consumer) prevents costly strategy mistakes. B2B sells to companies (e.g., accounting software or industrial packaging) using longer sales cycles (weeks to months), multiple decision makers (users, managers, finance, IT), higher ticket values, logic-and-ROI messaging, and channels like LinkedIn, SEO, webinars, and email nurturing. B2C sells to individual consumers (e.g., sneakers or snacks) with shorter cycles, emotional and convenience-driven decisions, lower average order values, and channels like Instagram, YouTube, Search Shopping, and SMS/WhatsApp offers.',
            'Online consumer behaviour follows predictable habits: instant comparison across tabs, heavy reliance on peer reviews and user-generated content, high mobile impatience (slow pages lose visitors rapidly), "zero moment of truth" (researching privately before speaking to a salesperson), and multi-device journeys (discovering on phone, researching reviews on desktop, buying later on phone).',
          ],
          importantTerminology: [
            {
              term: 'Zero Moment of Truth (ZMOT)',
              definition: 'The online research phase when a buyer searches reviews, comparisons, and videos after noticing a stimulus and before making a purchase decision.',
              example: 'Searching "[brand name] review reddit" before paying for a laptop or course.',
            },
            {
              term: 'B2B vs B2C',
              definition: 'Business-to-Business serves organizational buyers through rational, multi-stakeholder processes; Business-to-Consumer serves individual buyers directly.',
              example: 'Selling HR payroll software to CFOs (B2B) vs. selling running shoes to joggers (B2C).',
            },
            {
              term: 'First-Party Data',
              definition: 'Information a business collects directly from its own audience with consent—such as email subscribers, purchase history, and site analytics.',
              example: 'Customer quiz answers submitted on your own website form.',
            },
            {
              term: 'Ad Fatigue',
              definition: 'Declining click-through rates and rising costs caused by showing the same ad creative too often to the same audience.',
              example: 'CTR dropping after a single image ad reaches the same city audience 6 times in a week.',
            },
          ],
          howItWorks: [
            'Discover Need: A consumer realizes a problem or sees an inspiring post online.',
            'Search & Compare: They check Google, YouTube reviews, social comments, and competitor pricing.',
            'Evaluate Trust: They look for transparent policies, ratings, fast mobile UX, and social proof.',
            'Convert or Defer: They buy immediately (common in B2C) or submit a lead form / book a demo (common in B2B).',
            'Review & Share: After delivery, their feedback fuels the next buyer’s ZMOT research.',
          ],
          whyBusinessesUseIt: [
            'Levels the playing field so small startups can outrank giants in niche searches.',
            'Turns marketing spend into a testable feedback loop instead of guesswork.',
            'Captures high-intent demand the exact moment people actively search for solutions.',
            'Builds career versatility across specialist roles (SEO, Paid Ads, Analytics, Content, CRM) and generalist growth roles.',
          ],
          typesAndCategories: [
            {
              name: 'B2B Digital Marketing',
              description: 'Logic, ROI, case studies, LinkedIn, webinars, and email nurturing aimed at buying committees.',
              example: 'CloudTask Pro SaaS (Simulated) publishing a payroll ROI calculator to capture HR demos.',
            },
            {
              name: 'B2C Digital Marketing',
              description: 'Emotion, speed, visual storytelling, social commerce, and frictionless mobile checkout.',
              example: 'DeskNest (Simulated) running Instagram Reels showing back-pain relief for home workers.',
            },
            {
              name: 'Specialist Career Tracks',
              description: 'Deep expertise in one core channel: SEO Specialist, Performance Marketer (Ads), Content Strategist, Email/CRM Manager, Web Analyst.',
              example: 'Managing Google & Meta ad budgets with conversion tracking and ROAS reporting.',
            },
            {
              name: 'Generalist / T-Shaped Tracks',
              description: 'Broad command of all channels paired with 1–2 deep specialties (ideal for Digital Marketing Managers, Founders, Freelancers).',
              example: 'Leading full-funnel growth strategy for a D2C or SaaS startup.',
            },
          ],
          realWorldExamples: [
            {
              brandOrScenario: 'CloudTask Pro SaaS (Simulated B2B)',
              context: 'Tried running flashy Instagram discount ads targeting "everyone 18–45" to sell ₹40,000/year project management software.',
              outcome: 'Almost all clicks were non-buyers. Reframing around B2B buying behavior—LinkedIn thought leadership, high-intent Google search terms, a free comparison PDF, and a guided demo—aligned messaging with actual IT and ops decision makers.',
              isSimulated: true,
            },
            {
              brandOrScenario: 'KalaHandicrafts Studio (Simulated B2C)',
              context: 'Sold hand-painted ceramic mugs online with long technical paragraphs but few photos or customer reviews.',
              outcome: 'Recognizing visual online consumer behavior, they added close-up lifestyle photos, care instructions, delivery timelines, and customer unboxing photos directly on product pages to support buyer confidence.',
              isSimulated: true,
            },
          ],
          professionalUseCases: [
            'Auditing an organization’s B2B vs B2C messaging mismatch before launching paid campaigns.',
            'Designing privacy-compliant first-party email/lead capture flows ahead of third-party cookie loss.',
            'Mapping your personal T-shaped digital marketing career roadmap using skill self-assessments.',
          ],
          toolsRequired: [
            { name: 'Google Trends', cost: 'Free', purpose: 'Observe evolving consumer search interest across regions and time.' },
            { name: 'Google Search (Incognito)', cost: 'Free', purpose: 'Study real ZMOT review, comparison, and "vs" queries buyers type.' },
            { name: 'Google Sheets', cost: 'Free', purpose: 'Build a B2B vs B2C strategy matrix and career skills checklist.' },
          ],
          toolTutorials: [
            {
              toolName: 'Google Trends',
              costType: 'Free',
              requiresLiveAccount: false,
              steps: [
                'Go to trends.google.com and enter a product category (e.g., "ergonomic chair").',
                'Select your target country and set timeframe to "Past 5 years" to spot long-term growth and seasonality.',
                'Scroll to "Related queries" and toggle between "Top" and "Rising" to discover how online buyers phrase searches.',
                'Add a competing category or brand using "+ Compare" to observe relative demand shifts.',
                'Note peak months and rising consumer wording inside your research sheet.',
              ],
              outputPreview: 'A 5-year relative demand index (0–100) chart plus top rising buyer questions.',
            },
          ],
          practicalDemonstration: {
            title: 'B2B vs B2C Side-by-Side Breakdown',
            scenario: 'Compare selling an espresso machine to home coffee lovers (B2C) versus selling commercial machines to café chains (B2B).',
            steps: [
              'Target Audience: Home enthusiast (B2C) vs. Café owner + operations manager + finance approver (B2B).',
              'Buying Cycle: 1–7 days (B2C) vs. 30–120 days (B2B).',
              'Core Message: "Café-grade crema at home in 60 seconds" (B2C) vs. "Consistent output, 3-year warranty, and lower service downtime" (B2B).',
              'Primary Channels: Instagram/YouTube reviews & Google Shopping (B2C) vs. Search SEO, LinkedIn, trade webinars, and spec-sheet downloads (B2B).',
              'Conversion Goal: Direct online checkout (B2C) vs. Quote request / live tasting demo (B2B).',
            ],
            sampleOutput: 'Clear differentiation matrix proving that identical products require completely different digital strategies when sold B2B versus B2C.',
          },
          handsOnAssignment: {
            title: 'Analyze Online Buyer Behaviour & Map Your Career Track',
            instructions: [
              'Choose one B2B product and one B2C product you recently encountered online.',
              'Build a comparison table covering Audience, Cycle Length, Key Motivation, Research Queries (check Google autocomplete), Primary Channels, and Conversion Action.',
              'Identify two digital marketing limitations each brand must plan around (e.g., ad fatigue, privacy, high CPCs).',
              'Write a 4-line personal career note naming your target role (e.g., Performance Marketer, SEO Specialist, or T-Shaped Generalist).',
            ],
            deliverable: 'A 1-page Google Sheet or Doc containing the B2B vs B2C table, risk notes, and personal career focus.',
            estimatedMinutes: 25,
          },
          expectedPracticalOutput:
            'A sharp comparison table demonstrating how consumer psychology shifts between B2B and B2C purchases, paired with realistic awareness of modern digital limitations.',
          commonMistakes: [
            'Assuming every business benefits equally from flashy viral social media trends.',
            'Ignoring privacy compliance and relying solely on third-party platform tracking.',
            'Treating B2B buyers like robots—they still care about trust, reduced career risk, and clear UX.',
            'Trying to master ten unrelated tools deeply at once instead of building a T-shaped foundation.',
          ],
          bestPractices: [
            'Always design mobile-first because the majority of discovery happens on smartphones.',
            'Prioritize first-party data collection (newsletters, communities, CRM) that algorithms cannot take away.',
            'Check real search autocomplete and review sites to capture authentic ZMOT objections.',
            'Pair core fundamentals with hands-on portfolio artifacts regardless of which specialty you pick.',
          ],
          interviewQuestions: [
            {
              question: 'How does a B2B digital marketing strategy differ from a B2C strategy?',
              sampleAnswer: 'B2B involves longer sales cycles, higher prices, and multiple decision makers who prioritize ROI, security, and risk reduction. Channels skew toward LinkedIn, search SEO, case studies, webinars, and email nurturing, with demos or leads as the goal. B2C targets individual buyers with faster, more emotional decisions driven by social media, visual content, reviews, and direct checkout.',
            },
            {
              question: 'What are two major challenges facing digital marketers today?',
              sampleAnswer: 'First, rising competition and ad costs paired with ad fatigue require stronger creative differentiation and conversion optimization. Second, privacy regulations and cookie restrictions limit cross-site tracking, making first-party data and accurate attribution essential.',
            },
          ],
          faqs: [
            {
              question: 'Do I need coding skills to build a career in digital marketing?',
              answer: 'No. Core roles focus on strategy, copywriting, audience psychology, campaign management, and data analysis. Basic familiarity with HTML tags, UTM links, and Google Analytics setup is helpful and easy to learn without being a software engineer.',
            },
            {
              question: 'What does a T-shaped marketer mean?',
              answer: 'The horizontal bar represents broad working knowledge across all digital channels (SEO, ads, content, analytics, email). The vertical stem represents deep mastery in 1–2 specialized areas that make you high-value to employers and clients.',
            },
          ],
          lessonSummary:
            'Digital marketing combines interactive online channels with measurable data to reach modern buyers across Web, mobile, and AI-assisted journeys. Recognizing its real benefits and limitations, distinguishing B2B from B2C psychology, and understanding the Zero Moment of Truth prepare you to select the right strategy—and the right career track.',
          qaItems: buildSixCategoryQA('m1-c2-l1', 'digital-marketing-intro', {
            basic: {
              q: 'What is the main advantage of digital marketing over traditional print or radio advertising?',
              a: 'Precise audience targeting, two-way interaction, flexible budgets, and measurable real-time performance data.',
              ex: 'Instead of paying to reach every reader in a city regardless of interest, digital platforms let you target people actively searching or matching specific interests and track clicks and sales.',
              rw: 'A tiny online tutoring center can spend ₹500/day targeting parents searching for "Class 10 math tutor near me" and measure exact inquiry cost.',
              why: 'Measurability lets marketers test, stop underperforming tactics quickly, and scale what works.',
            },
            intermediate: {
              q: 'What happens during the "Zero Moment of Truth" (ZMOT)?',
              a: 'A prospective buyer independently researches reviews, comparisons, videos, and pricing online before contacting sales or buying.',
              ex: 'Modern consumers rarely walk into a store blind; they validate claims through peers and search results first.',
              rw: 'Before ordering headphones, a shopper checks YouTube sound tests, Amazon verified reviews, and competitor specs.',
              why: 'Brands that supply transparent reviews and clear comparisons win trust before competitors even get a conversation.',
            },
            advanced: {
              q: 'Why is first-party data increasingly critical in today’s privacy-first digital marketing era?',
              a: 'Because browser cookie limits, iOS privacy updates, and data protection laws restrict third-party tracking across platforms.',
              ex: 'Email lists, customer CRM profiles, and consent-based site analytics belong directly to the business and stay resilient through algorithm or tracking shifts.',
              rw: 'An e-commerce brand with 30,000 opted-in newsletter subscribers can launch seasonal collections profitably even when social ad CPMs spike.',
              why: 'Owned consent-based data reduces dependency on volatile third-party ad platforms.',
            },
            scenario: {
              q: 'A B2B cybersecurity vendor says "Let’s run 24-hour flash-sale Instagram Reels to close enterprise contracts." How do you respond?',
              a: 'Explain that enterprise B2B buyers rarely buy high-risk software impulsively; pivot to educational content, LinkedIn targeting, case studies, and demo requests.',
              ex: 'High-ticket security purchases involve IT, legal, and finance sign-off over weeks or months. Flash-sale pressure damages credibility.',
              rw: 'A whitepaper on preventing phishing costs paired with a free vulnerability assessment call fits B2B risk-reduction behavior far better.',
              why: 'Channel and offer must match the buyer’s actual decision cycle and risk level.',
            },
            interview: {
              q: 'Which digital marketing career roles are best suited for analytical thinkers versus creative storytellers?',
              a: 'Analytical thinkers often thrive in Performance Marketing (Paid Ads), Technical SEO, Web Analytics/GA4, and Conversion Rate Optimization. Creative storytellers excel in Content Marketing, Copywriting, Social Media Strategy, Brand/Video Marketing, and Influencer Partnerships.',
              ex: 'Modern teams need both—creatives craft attention-grabbing hooks while analysts measure conversion efficiency and scale winners.',
              rw: 'A strong T-shaped marketer understands basic analytics even when specializing in creative strategy, and vice versa.',
              why: 'Showing awareness of cross-functional roles helps you position your strengths realistically during interviews.',
            },
            faq: {
              q: 'Does Google Trends show exact monthly search volume?',
              a: 'No. Google Trends displays a relative interest index from 0 to 100 normalized for the chosen region and time period.',
              ex: 'A value of 100 represents peak popularity during that range, not 100 searches. Pair Google Trends with Keyword Planner for volume ranges.',
              rw: 'Comparing "raincoat" vs "umbrella" in Trends shows which rises faster in monsoon months, while Keyword Planner estimates monthly search volume.',
              why: 'Preventing metric misinterpretation stops beginners from quoting inaccurate demand numbers to clients.',
            },
          }),
          quickQuizIds: ['q-m1-2'],
        }),
      ],
    },
    {
      id: 'm1-c3',
      moduleId: 'mod-1',
      number: 3,
      title: 'Digital Marketing Channels',
      description:
        'Explore the full landscape of digital channels using the Owned, Earned, Paid, and Organic framework so you know when to deploy Search, Social, Email, Content, Affiliate, Influencer, Mobile, Video, and Display.',
      estimatedHours: 0.7,
      topicsCovered: [
        'Owned, Paid, Earned, and Organic media (POEM)',
        'Search marketing (SEO & SEM)',
        'Social media & Content marketing',
        'Email marketing & Mobile marketing',
        'Affiliate & Influencer marketing',
        'Video & Display advertising',
      ],
      lessons: [
        buildLesson({
          id: 'm1-c3-l1',
          moduleId: 'mod-1',
          chapterId: 'm1-c3',
          title: 'Navigating Owned, Paid, Earned, Organic, and Core Digital Channels',
          durationMinutes: 40,
          level: 'beginner',
          introduction:
            'New marketers often ask, "Should this business do SEO, Instagram Reels, Google Ads, or Email?" The truth is that each channel plays a completely different job—some capture urgent intent, some build trust slowly, and others bring past visitors back. This lesson organizes every major digital channel clearly using the POEM (Paid, Owned, Earned) media framework so you can choose the right mix for any goal.',
          learningObjectives: [
            'Classify any marketing asset into Owned, Earned, Paid, or Organic media.',
            'Explain the core purpose, strength, and limitation of all 9 major digital channels.',
            'Match specific channels to business goals (instant sales vs long-term authority vs retention).',
            'Understand how channels amplify one another instead of competing in silos.',
          ],
          meaningAndDefinition:
            'A digital marketing channel is any online medium or platform used to distribute brand messages, interact with target audiences, and drive measurable business outcomes. Marketers group channels into Owned media (assets you control directly), Paid media (attention you rent with budget), Earned media (organic third-party mentions, shares, and reviews), and Organic efforts (unpaid reach earned through relevance and value rather than ad spend).',
          detailedExplanation: [
            'Think of your media mix as real estate. Owned media is property you own—your website, landing pages, blog, mobile app, and email subscriber list. Nobody changes an algorithm to delete your email list overnight. Paid media is rented billboard space—Google Search Ads, Meta Ads, YouTube Ads, Display banners, and sponsored posts. It delivers instant speed and targeting, but traffic stops the moment you pause spend. Earned media is free publicity others give you—press coverage, organic backlinks, customer reviews, word-of-mouth shares, and user-generated content (UGC). Note that "Organic" describes unpaid traffic from search engines (SEO) or social feeds, overlapping with Owned and Earned media.',
            'Search Marketing combines SEO (Search Engine Optimization—optimizing site content and authority to rank organically) and SEM/PPC (Search Engine Marketing—bidding on keywords for immediate top-of-page visibility). Search excels at capturing high-intent demand because users literally type what they want.',
            'Social Media Marketing builds community, brand personality, and discovery on platforms like Instagram, LinkedIn, Facebook, X, and Pinterest, combining organic storytelling with paid targeting. Content Marketing underpins almost every channel by publishing genuinely helpful articles, guides, checklists, podcasts, and tools that educate buyers and earn trust before asking for a sale.',
            'Email Marketing uses consent-based owned communication for newsletters, welcome series, abandoned-cart recovery, and B2B nurturing—consistently ranking high for ROI when lists are clean and segmented. Mobile Marketing reaches users on smartphones via SMS, WhatsApp Business updates, push notifications, mobile apps, and location-based alerts.',
            'Affiliate Marketing is a performance-based partnership where external publishers, bloggers, or comparison sites promote your product using tracked links and earn a commission per sale or lead. Influencer Marketing collaborates with trusted creators (nano, micro, macro, or mega) to demonstrate products authentically to niche audiences.',
            'Video Marketing uses formats like YouTube tutorials, Reels, Shorts, and product explainers to demonstrate value visually and build emotional connection quickly. Display Advertising places visual banner, responsive, and native ads across websites and apps—ideal for broad brand awareness and retargeting visitors who left without buying.',
          ],
          importantTerminology: [
            {
              term: 'POEM Framework',
              definition: 'A classification system separating digital touchpoints into Paid Media, Owned Media, and Earned Media.',
              example: 'Meta ad (Paid) drives traffic to a landing page (Owned), sparking happy customer shares (Earned).',
            },
            {
              term: 'Pull vs. Push Channels',
              definition: 'Pull channels meet active intent (people searching on Google); Push channels interrupt passive browsing (social feed or display ads).',
              example: 'Google Search is pull; Instagram feed ads are push.',
            },
            {
              term: 'Affiliate Marketing',
              definition: 'A commission-based channel where partners earn a payout only when their tracked referral delivers a sale or qualified action.',
              example: 'A tech reviewer earning 5% commission on laptops purchased via their tracked link.',
            },
            {
              term: 'Display Retargeting',
              definition: 'Showing visual banner or social reminder ads specifically to people who previously visited your website or app.',
              example: 'Seeing an ad for the running shoes you viewed yesterday while reading a news site.',
            },
          ],
          howItWorks: [
            'Attract Attention: Use Paid Social, Video, Display, or Influencer partnerships to introduce the brand to new audiences.',
            'Capture Active Intent: Meet ready-to-buy researchers via Search (SEO & Google Ads) and Affiliate comparison sites.',
            'Host & Educate: Direct all traffic to Owned hubs (website, landing page, blog, interactive guides).',
            'Retain & Re-engage: Convert visitors into subscribers for Email and Mobile (WhatsApp/SMS) follow-up.',
            'Multiply Trust: Turn delighted customers into Earned reviews, referrals, and organic shares.',
          ],
          whyBusinessesUseIt: [
            'Diversifies traffic sources so one algorithm change or ad cost spike cannot collapse revenue.',
            'Pairs fast-acting Paid channels with compounding long-term assets like SEO and Email.',
            'Lets brands choose pull vs. push channels based on whether buyers already know they have a problem.',
          ],
          typesAndCategories: [
            {
              name: 'Owned Media',
              description: 'Website, blog, landing pages, mobile app, email list, and brand community.',
              example: 'A SaaS company’s help center, interactive calculator, and weekly newsletter.',
            },
            {
              name: 'Paid Media',
              description: 'Google Ads, Meta/LinkedIn Ads, YouTube Ads, Display networks, and sponsored influencer posts.',
              example: 'Running Search ads on "best accounting software for freelancers."',
            },
            {
              name: 'Earned Media',
              description: 'PR mentions, Google reviews, organic social shares, Reddit discussions, and editorial backlinks.',
              example: 'Customers posting unboxing stories without being paid.',
            },
            {
              name: 'Organic Media',
              description: 'Unpaid discoverability achieved through relevance—primarily SEO rankings and non-boosted social content.',
              example: 'Ranking #1 on Google for "how to choose running shoes."',
            },
          ],
          realWorldExamples: [
            {
              brandOrScenario: 'BrightPath Online Coding Bootcamp (Simulated)',
              context: 'Relying 100% on paid social ads caused cost per inquiry to double every quarter.',
              outcome: 'Adding Owned assets (free beginner Python blog + email mini-course), Pull Search capture (SEO for coding basics), and Earned proof (alumni LinkedIn project posts) balanced fast paid leads with compounding free inquiries.',
              isSimulated: true,
            },
            {
              brandOrScenario: 'DeskNest Ergonomic Chairs (Simulated)',
              context: 'Strong product quality, but shoppers left without buying after seeing a single product photo.',
              outcome: 'Deploying Video (60-second posture demo), Influencer reviews (ergonomic setup creators), Affiliate inclusion (WFH gear blogs), and Display/Email reminders gave hesitant buyers multi-channel reassurance.',
              isSimulated: true,
            },
          ],
          professionalUseCases: [
            'Building a balanced POEM channel portfolio during annual marketing planning.',
            'Selecting high-intent Search vs. awareness-first Social/Video depending on product novelty.',
            'Evaluating affiliate and micro-influencer partnerships for low-risk performance reach.',
          ],
          toolsRequired: [
            { name: 'Google Sheets', cost: 'Free', purpose: 'Score and compare all 9 channels across Cost, Speed, Intent, and Control.' },
            { name: 'Meta Ad Library', cost: 'Free', purpose: 'Inspect real active paid social and display messaging formats.' },
            { name: 'YouTube', cost: 'Free', purpose: 'Analyze video marketing styles (tutorials, demos, Shorts, testimonials).' },
          ],
          toolTutorials: [
            {
              toolName: 'Meta Ad Library',
              costType: 'Free',
              requiresLiveAccount: false,
              steps: [
                'Visit facebook.com/ads/library (no ad account required).',
                'Select your country and choose "All Ads" from the ad category dropdown.',
                'Search a well-known brand or category keyword (e.g., "online course" or "skincare").',
                'Review active ads launched more than 30 days ago—long-running ads often indicate sustained testing value.',
                'Record 3 observations about creative format (video vs static image), headline hook, and call-to-action.',
              ],
              outputPreview: 'A structured teardown of active paid social and video formats showing how brands blend messaging with destination landing pages.',
            },
          ],
          practicalDemonstration: {
            title: 'Channel Selection Scorecard for a New Product Launch',
            scenario: 'Launch a ₹1,200 posture-correcting laptop stand (Simulated) with a modest starter budget.',
            steps: [
              'Owned Foundation: Clean mobile product page + FAQ + email popup offering a free desk-ergonomics checklist.',
              'High-Intent Search: Basic SEO page targeting "adjustable aluminum laptop stand" + small Google Shopping/Search test.',
              'Social & Video: 30-second Reels/Shorts comparing hunched posture vs elevated screen.',
              'Earned & Creators: Send 5 sample stands to small tech/study micro-creators for honest desk-setup videos.',
              'Retention: Automated email follow-up with setup tips and a referral code.',
            ],
            sampleOutput: 'A balanced 5-channel starter ecosystem that avoids overspending on broad Display banners too early.',
          },
          handsOnAssignment: {
            title: 'Classify & Score All 9 Digital Channels',
            instructions: [
              'Create a spreadsheet listing Search (SEO & SEM), Social Media, Email, Content, Affiliate, Influencer, Mobile, Video, and Display.',
              'Add columns: Media Type (Owned/Paid/Earned/Organic), Pull vs Push, Speed to Results (Fast/Medium/Slow), Cost Profile, and Best Funnel Stage.',
              'Pick one brand you admire and classify 6 of its real online touchpoints into POEM buckets.',
            ],
            deliverable: 'A 9-channel comparison matrix plus a 6-item brand POEM breakdown.',
            estimatedMinutes: 30,
          },
          expectedPracticalOutput:
            'A reusable channel reference sheet that clearly explains when each channel works best, preventing impulsive channel selection.',
          commonMistakes: [
            'Investing heavily in Paid media while having no Owned landing page or Email follow-up.',
            'Expecting slow compounding channels like SEO to deliver immediate sales in week one.',
            'Running cold Display banner ads expecting high direct-response sales instead of awareness/retargeting.',
            'Paying mega-influencers purely for follower count rather than audience fit and authenticity.',
          ],
          bestPractices: [
            'Build an Owned base first (website + analytics + email capture) before scaling Paid spend.',
            'Match Pull channels (Search) to existing demand and Push channels (Social/Video) to new demand creation.',
            'Repurpose one core Content asset into blog, email, short video, and LinkedIn posts.',
            'Treat Earned media (reviews and UGC) as trust multipliers embedded across every channel.',
          ],
          interviewQuestions: [
            {
              question: 'Explain the difference between Owned, Paid, and Earned media with examples.',
              sampleAnswer: 'Owned media consists of channels you fully control, like your website, blog, and email list. Paid media is attention you buy, such as Google Search Ads, Meta Ads, or sponsored influencer posts. Earned media is organic third-party publicity you earn through great value, like customer reviews, press articles, social shares, and organic backlinks.',
            },
            {
              question: 'When would you prioritize SEO over Paid Search, and vice versa?',
              sampleAnswer: 'I prioritize Paid Search when a business needs immediate traffic, wants to test landing page offers quickly, or launches a seasonal promotion. I prioritize SEO for compounding long-term organic traffic, lowering average acquisition cost over time, and owning informational credibility.',
            },
          ],
          faqs: [
            {
              question: 'Is "Organic Social" considered Owned or Earned media?',
              answer: 'It sits in a hybrid spot often called "rented organic." You control what you post, but the social platform controls who actually sees it via its algorithm—which is why moving social followers onto your Owned email list is vital.',
            },
            {
              question: 'What is the difference between Affiliate and Influencer marketing?',
              answer: 'Affiliate marketing focuses on performance commissions paid per tracked sale or lead via special links/codes. Influencer marketing focuses on audience reach, trust, and content creation—often paid via flat fees, gifting, or hybrid fee-plus-commission deals.',
            },
          ],
          lessonSummary:
            'Every digital channel—from Search and Social to Email, Affiliate, Video, and Display—plays a distinct strategic role inside the Owned, Paid, Earned, and Organic ecosystem. Blending fast Paid tests with Owned conversion hubs and Earned trust creates resilient, scalable growth.',
          qaItems: buildSixCategoryQA('m1-c3-l1', 'digital-channels', {
            basic: {
              q: 'Which media category includes a company’s own website and opted-in email subscriber list?',
              a: 'Owned Media.',
              ex: 'Because the brand owns the domain, content, and direct consent-based database, it retains full control without paying per impression to a third-party algorithm.',
              rw: 'Publishing a pricing guide on your domain and emailing subscribers every Tuesday are both Owned media actions.',
              why: 'Control over distribution and audience data defines Owned media.',
            },
            intermediate: {
              q: 'Why is Google Search called a "Pull" channel while Instagram Feed Ads are called a "Push" channel?',
              a: 'Search pulls users who are already actively expressing intent; social feed ads push messages into users’ passive scrolling.',
              ex: 'Intent levels differ dramatically—a searcher typing "emergency AC repair" wants help immediately, while an Instagram scroller might only be mildly curious.',
              rw: 'Use urgent direct offers on Google Search ("Book 60-Min Service") and pattern-interrupt visual storytelling on social feeds.',
              why: 'Matching copy aggressiveness to user intent raises conversion rate and lowers annoyance.',
            },
            advanced: {
              q: 'How does combining Content Marketing, SEO, Email, and Paid Display Retargeting lower overall customer acquisition cost?',
              a: 'Organic SEO content attracts free first-time visitors, email captures those not ready to buy today, and low-cost retargeting gently reminds high-intent readers to return.',
              ex: 'Instead of paying cold-ad prices repeatedly for the same undecided buyer, each channel hands the visitor off smoothly.',
              rw: 'A SaaS reader finds a free template via SEO, joins the newsletter, receives 2 case studies via email, and converts after seeing a retargeting testimonial banner.',
              why: 'Integrated handoffs recover the 95%+ of visitors who rarely purchase on their very first session.',
            },
            scenario: {
              q: 'A new D2C skincare brand has only ₹15,000 for month one and zero website reviews. Should it spend it all on Display banner ads?',
              a: 'No. Allocate funds to product page proof/sampling, a few micro-creators for authentic UGC videos, and narrow high-intent search or social testing.',
              ex: 'Cold Display banners work well for big-brand frequency and retargeting, not for earning first-purchase trust on tiny budgets.',
              rw: 'Gifting product to 10 relevant skincare micro-creators yields Earned proof and reusable video assets for later paid ads.',
              why: 'Early budgets must prioritize trust-building assets and high-intent validation over low-engagement banner impressions.',
            },
            interview: {
              q: 'How would you explain Display advertising’s role to a skeptical founder who says "Nobody clicks banners"?',
              a: 'Display ads rarely drive high last-click sales when used cold, but they deliver affordable brand visibility, support view-through recall, and excel at retargeting warm website visitors.',
              ex: 'Evaluating Display purely on immediate click CTR misses its top-of-funnel and reminder value.',
              rw: 'Retargeting cart abandoners with a simple shipping-reassurance banner often recovers purchases at low CPA.',
              why: 'Judged against the right objective, Display complements high-intent channels effectively.',
            },
            faq: {
              q: 'How many channels should a small business start with?',
              a: 'Master 2–3 core channels well—typically an Owned website/GBP foundation, one primary acquisition channel (Search or Social), and one retention channel (Email or WhatsApp)—before expanding.',
              ex: 'Spreading thin across seven platforms yields weak consistency everywhere.',
              rw: 'A local clinic often thrives with Google Business Profile + Search Ads + automated WhatsApp reminders before touching TikTok or affiliate links.',
              why: 'Focused execution builds real learning and momentum faster than fragmented presence.',
            },
          }),
          quickQuizIds: ['q-m1-3'],
        }),
      ],
    },
    {
      id: 'm1-c4',
      moduleId: 'mod-1',
      number: 4,
      title: 'Digital Marketing Ecosystem',
      description:
        'See how every moving piece—brand, audience, website, search, social, content, ads, email/CRM, analytics, and conversion—connects into one unified revenue system.',
      estimatedHours: 0.7,
      topicsCovered: [
        'Ecosystem structure and flow',
        'Business/brand core and target audience',
        'Website and landing pages',
        'Search engines, social media, and content distribution',
        'Paid advertising, email/CRM, and conversion layer',
        'Analytics and feedback integration',
      ],
      lessons: [
        buildLesson({
          id: 'm1-c4-l1',
          moduleId: 'mod-1',
          chapterId: 'm1-c4',
          title: 'Designing an Integrated Digital Marketing Ecosystem',
          durationMinutes: 40,
          level: 'beginner',
          introduction:
            'Running isolated marketing tactics is like putting gas into a car with disconnected pipes—effort leaks everywhere. Top digital marketers think in systems. An ecosystem shows how your brand, target audience, discovery channels, website, conversion pages, CRM, and analytics talk to each other in a continuous feedback loop.',
          learningObjectives: [
            'Draw the complete structure of a digital marketing ecosystem with clear input/output arrows.',
            'Differentiate the role of a multi-page website versus a focused conversion landing page.',
            'Explain how CRM/email automation and analytics close the growth loop.',
            'Spot broken handoffs ("leaky pipes") in an existing business’s digital presence.',
          ],
          meaningAndDefinition:
            'A digital marketing ecosystem is the interconnected network of digital platforms, owned assets, paid amplifiers, customer databases, and measurement tools that work together to attract target audiences, guide them toward conversion, nurture relationships, and feed performance data back into strategy.',
          detailedExplanation: [
            'Every healthy ecosystem starts at the center with two anchors: the Business/Brand (your positioning, offer, voice, and promise) and the Audience (their problems, search terms, preferred platforms, and objections). Without clarity here, every downstream tool broadcasts the wrong message.',
            'At the core sits your Owned Hub: your main Website (designed for broad navigation, trust, SEO, and education) paired with dedicated Landing Pages (stripped-down, single-goal pages built specifically for ad clicks or lead magnets with zero distracting navigation).',
            'Around that hub sit the Traffic & Distribution Spokes: Search Engines (capturing active queries via SEO & SEM), Social Media Platforms (sparking discovery and dialogue), Content Distribution (blogs, YouTube, podcasts, newsletters, and syndication), and Paid Advertising (accelerating reach and retargeting specific segments).',
            'Next comes the Conversion & Capture Layer—forms, checkout carts, WhatsApp chat buttons, calendar schedulers, or free-trial signups—connected directly to your Email & CRM System. The CRM records every contact’s source, interactions, stage, and purchase history so automated sequences can nurture undecided leads and re-engage existing buyers.',
            'Finally, the Analytics & Tracking Layer (such as Google Analytics 4, Google Search Console, pixel events, and UTM parameters) wraps around the entire ecosystem. It measures where visitors came from, where they stalled, which channels drove real conversions, and how much revenue returned.',
            'Integration is the difference between a messy toolbox and a true ecosystem. When paid ads tag links with UTMs, landing pages fire conversion events, CRM tags the lead source, and analytics reports profit per channel, every team decision becomes clearer and faster.',
          ],
          importantTerminology: [
            {
              term: 'Landing Page',
              definition: 'A standalone web page built around one clear offer and one primary Call to Action (CTA), removing distractions found on general websites.',
              example: 'A webinar signup page with benefit bullets, speaker bio, date, and a single registration form.',
            },
            {
              term: 'CRM (Customer Relationship Management)',
              definition: 'Software that stores contact details, interaction history, lead status, and deal progress to coordinate sales and email follow-ups.',
              example: 'HubSpot Free CRM tracking whether a lead opened a pricing email or booked a call.',
            },
            {
              term: 'UTM Parameters',
              definition: 'Short query tags added to URLs (source, medium, campaign) so analytics tools accurately identify which ad, email, or post drove a visit.',
              example: '?utm_source=instagram&utm_medium=paid_social&utm_campaign=summer_launch',
            },
            {
              term: 'Conversion Event',
              definition: 'Any measurable action that signals meaningful business progress, such as a purchase, form submission, phone click, or newsletter signup.',
              example: 'Firing a "generate_lead" event on the thank-you page after a demo booking.',
            },
          ],
          howItWorks: [
            '1. Brand & Audience feed messaging into Search, Social, Content, and Paid Ads.',
            '2. Every channel routes traffic cleanly (using UTM tags) to a relevant Website page or Landing Page.',
            '3. Visitors complete a Conversion action (buy, book, subscribe, or message).',
            '4. Leads and buyers flow automatically into Email/CRM for onboarding, nurturing, and retention.',
            '5. Analytics tracks every handoff and feeds optimization insights back into Brand, Content, and Ad spend.',
          ],
          whyBusinessesUseIt: [
            'Prevents disconnected silos where social teams chase likes while sales complains about lead quality.',
            'Protects ad budgets by revealing exact pages or emails causing visitor drop-off.',
            'Enables seamless personalization as contacts move from anonymous visitors to repeat advocates.',
          ],
          typesAndCategories: [
            {
              name: 'E-commerce Ecosystem',
              description: 'Centers around product pages, cart checkout, payment gateways, abandoned-cart emails, and Shopping/Social ads.',
              example: 'Instagram Ad → Product Page → Checkout → Post-purchase SMS & Review Request.',
            },
            {
              name: 'Lead-Generation / Service Ecosystem',
              description: 'Centers around landing pages, consultation forms, WhatsApp/call tracking, CRM pipelines, and follow-up email sequences.',
              example: 'Google Search Ad → Service Landing Page → Form → CRM Lead Alert → Discovery Call.',
            },
            {
              name: 'SaaS / Product-Led Ecosystem',
              description: 'Centers around SEO tutorials, free trials, in-app onboarding emails, usage analytics, and upgrade prompts.',
              example: 'YouTube Tutorial → Free Template → Signup → Onboarding Sequence → Paid Plan.',
            },
          ],
          realWorldExamples: [
            {
              brandOrScenario: 'PureCare Dental Clinic (Simulated)',
              context: 'Patients clicked Google Ads leading straight to a cluttered homepage with no mobile click-to-call button and zero tracking.',
              outcome: 'Redesigning the ecosystem—sending ads to a dedicated treatment landing page with booking form + WhatsApp button, syncing leads into a simple Google Sheet/CRM, and adding conversion tracking—revealed which keywords actually generated booked visits.',
              isSimulated: true,
            },
          ],
          professionalUseCases: [
            'Presenting an easy-to-understand ecosystem blueprint during client kickoffs.',
            'Diagnosing why a company has high traffic yet low sales (leaky handoffs).',
            'Specifying tracking and CRM requirements before launching paid ad campaigns.',
          ],
          toolsRequired: [
            { name: 'diagrams.net (draw.io)', cost: 'Free', purpose: 'Drag-and-drop ecosystem architecture diagramming with crisp vector export.' },
            { name: 'Miro', cost: 'Freemium', purpose: 'Collaborative board for sketching ecosystem connections and team feedback.' },
            { name: 'Google Campaign URL Builder', cost: 'Free', purpose: 'Generate clean UTM-tagged links for analytics integration.' },
          ],
          toolTutorials: [
            {
              toolName: 'diagrams.net (draw.io)',
              costType: 'Free',
              requiresLiveAccount: false,
              steps: [
                'Open app.diagrams.net and choose "Create New Diagram" → "Blank Diagram" (no account needed).',
                'Place two central rectangles: "Business / Brand Offer" and "Target Audience" above a bold "Website & Landing Pages" hub.',
                'Left side: add rounded boxes for Traffic Sources (SEO/Search, Social Media, Content, Paid Ads).',
                'Right side: add boxes for Conversion Action, Email & CRM, and Repeat/Referral Loop.',
                'Bottom bar: draw a wide box labeled "Analytics, UTMs & Conversion Tracking" with dashed upward arrows back to every stage.',
                'Color-code Owned, Paid, and Earned nodes, add a legend, and export via File → Export as → PNG.',
              ],
              outputPreview: 'A clear, portfolio-ready system map showing directional traffic flows, conversion capture, CRM nurturing, and analytics feedback.',
            },
          ],
          practicalDemonstration: {
            title: 'Spotting 3 Broken Links in a Simulated Bakery Ecosystem',
            scenario: 'CrumbCraft Bakery (Simulated) posts viral sourdough Reels, links its bio to a broken PDF menu, collects zero customer emails, and uses no analytics.',
            steps: [
              'Break 1 (Destination Friction): Replace PDF menu with a fast mobile landing page featuring live weekend flavors and an order button.',
              'Break 2 (No Retention/CRM): Add an optional Friday drop reminder via email or WhatsApp broadcast list.',
              'Break 3 (Blind Measurement): Add UTM tags to the Instagram bio link so analytics separates Reel visits from Google Maps clicks.',
            ],
            sampleOutput: 'Connecting three missing links converts fleeting social views into repeatable, measurable weekend orders.',
          },
          handsOnAssignment: {
            title: 'Sketch Your First Digital Marketing Ecosystem',
            instructions: [
              'Choose a real or clearly labeled simulated business (e.g., e-commerce, clinic, coaching, or SaaS).',
              'Use diagrams.net or Canva to map Brand, Audience, Website/LP, Search, Social, Content, Ads, Conversion, Email/CRM, and Analytics.',
              'Draw directional arrows showing how visitors move and include one dashed feedback loop from Analytics back to strategy.',
              'Write 3 bullet points identifying where drop-offs would most likely occur if left unmonitored.',
            ],
            deliverable: 'Exported PNG/PDF ecosystem diagram plus a 3-bullet leakage diagnosis.',
            estimatedMinutes: 30,
          },
          expectedPracticalOutput:
            'A clean, logically connected visual ecosystem blueprint with proper legend, directional flow, and explicit CRM and analytics feedback loops.',
          commonMistakes: [
            'Sending paid ad clicks to a generic homepage instead of a matching landing page.',
            'Treating analytics as an optional afterthought installed weeks after spending budget.',
            'Forgetting the Email/CRM layer so every lead requires manual spreadsheet chaos.',
            'Drawing nodes floating randomly with no arrows showing how traffic and data actually move.',
          ],
          bestPractices: [
            'Ensure message match: the headline on your landing page should mirror the exact promise of the ad or link clicked.',
            'Use consistent lowercase UTM naming rules across teams (e.g., `meta`, `google`, `newsletter`).',
            'Keep one unmistakable primary CTA per landing page.',
            'Review the entire ecosystem quarterly as platforms, consumer habits, and offers evolve.',
          ],
          interviewQuestions: [
            {
              question: 'What is the difference between a homepage and a campaign landing page?',
              sampleAnswer: 'A homepage serves many audiences with full navigation covering company info, multiple products, blog links, and careers. A landing page is focused strictly on one campaign offer and one conversion goal, stripping distracting menus to match ad intent and maximize conversions.',
            },
            {
              question: 'Why does every digital ecosystem need a CRM or email layer connected to ads?',
              sampleAnswer: 'Most first-time visitors do not convert immediately. Connecting forms and checkouts to CRM/email lets you tag lead sources, follow up automatically with helpful proof, notify sales quickly, and measure true revenue rather than just raw clicks.',
            },
          ],
          faqs: [
            {
              question: 'Do tiny local businesses really need a CRM?',
              answer: 'Yes, though it does not need to be expensive enterprise software. A structured Google Sheet, HubSpot Free CRM, or WhatsApp Business label workflow prevents forgotten inquiries and shows repeat customers.',
            },
            {
              question: 'What happens if I skip UTM tags?',
              answer: 'Analytics tools often dump email clicks, QR scans, and social referrals into "Direct" or generic buckets, making it impossible to prove which campaigns earned your money.',
            },
          ],
          lessonSummary:
            'A high-performing digital marketing ecosystem unites Brand, Audience, Website/Landing Pages, Traffic Channels, Conversion Flows, Email/CRM, and Analytics into one closed feedback loop. Designing clear connections—and tagging every handoff—turns scattered tactics into reliable growth.',
          qaItems: buildSixCategoryQA('m1-c4-l1', 'digital-ecosystem', {
            basic: {
              q: 'Which component sits at the center of most digital marketing ecosystems as the primary owned destination?',
              a: 'The Website and dedicated Landing Pages.',
              ex: 'Search, social, email, and paid ads act as spokes that direct attention back to an owned hub where you control layout, trust proof, and conversion tracking.',
              rw: 'An Instagram post sparks curiosity, while the product landing page handles sizing, reviews, payment, and pixel tracking.',
              why: 'Owned web hubs unify brand experience and prevent full dependence on third-party social algorithms.',
            },
            intermediate: {
              q: 'Why do marketers add UTM parameters to campaign links?',
              a: 'To tell analytics tools exactly which source, medium, and campaign drove each session and conversion.',
              ex: 'Without UTMs, clicks from email apps, PDFs, or messaging links frequently get misattributed as "Direct" traffic.',
              rw: 'Tagging a newsletter button with `utm_source=newsletter&utm_medium=email` lets GA4 separate email revenue from organic Google visits.',
              why: 'Accurate attribution ensures budget flows to genuine revenue drivers.',
            },
            advanced: {
              q: 'How does "message match" across ecosystem nodes improve paid campaign economics?',
              a: 'When an ad, landing page headline, form CTA, and confirmation email echo the exact same promise, bounce rates drop and Quality Scores/conversion rates rise.',
              ex: 'Consistency reassures the visitor immediately that they landed in the right place.',
              rw: 'An ad offering "Free 15-Minute Tax Check" should land on a page titled "Book Your Free 15-Minute Tax Check"—not a generic accounting homepage.',
              why: 'Higher conversion rate and ad relevance reduce both CPC and CPA simultaneously.',
            },
            scenario: {
              q: 'A coaching business gets 5,000 monthly blog visits and 400 downloads of a free guide, yet sales are near zero. Which ecosystem layer is likely missing?',
              a: 'The Email/CRM nurturing and Conversion follow-up layer.',
              ex: 'Capturing attention without structured welcome emails, case studies, or call-booking nudges leaves warm leads forgotten.',
              rw: 'Adding a 4-part automated email sequence sharing student wins and a low-friction Q&A webinar link bridges education to enrollment.',
              why: 'Traffic and downloads only convert when bridged deliberately into trust-building follow-ups.',
            },
            interview: {
              q: 'Walk me through a complete lead-gen ecosystem for a local B2B interior design firm.',
              a: 'High-intent Google Search and LinkedIn portfolio posts (tagged with UTMs) send prospects to a commercial design landing page featuring past office photos and a quote form. Submissions sync to a free CRM, trigger an instant brochure email and sales alert, and feed closed-deal data back into analytics to refine keywords.',
              ex: 'Clear start-to-finish flow covering acquisition, landing, capture, CRM, and analytics loop.',
              rw: 'Tracking booked site visits instead of raw clicks reveals which city keywords produce profitable contracts.',
              why: 'Demonstrates systems thinking across the entire revenue path.',
            },
            faq: {
              q: 'Is diagrams.net safe and completely free for client ecosystem maps?',
              a: 'Yes. diagrams.net (formerly draw.io) is open-source, free with no forced sign-up, and exports clean PNG, SVG, and PDF files suitable for client presentations.',
              ex: 'You can save diagram files locally or sync directly to Google Drive.',
              rw: 'Many agencies draft technical flows in draw.io before polishing executive slides in Canva.',
              why: 'Zero-cost tools let beginners build agency-level deliverables right away.',
            },
          }),
          quickQuizIds: ['q-m1-4'],
        }),
      ],
    },
    {
      id: 'm1-c5',
      moduleId: 'mod-1',
      number: 5,
      title: 'Marketing Funnel',
      description:
        'Master the full-funnel model from initial Awareness and Interest through Consideration, Intent, Conversion, Retention, Loyalty, and Customer Lifetime Value.',
      estimatedHours: 0.6,
      topicsCovered: [
        'TOFU, MOFU, BOFU, and post-purchase stages',
        'Awareness, Interest, Consideration, Intent, Conversion',
        'Retention, Loyalty, and Advocacy',
        'Customer Lifetime Value (CLV) connection',
        'Diagnosing funnel leakage',
      ],
      lessons: [
        buildLesson({
          id: 'm1-c5-l1',
          moduleId: 'mod-1',
          chapterId: 'm1-c5',
          title: 'Full-Funnel Architecture: From Awareness to Loyalty and CLV',
          durationMinutes: 35,
          level: 'beginner',
          introduction:
            'Asking a total stranger to buy an expensive product the second they meet you rarely works. Just like human relationships, trust grows in stages. The marketing funnel maps how large pools of unaware prospects gradually narrow into curious researchers, serious buyers, repeat customers, and vocal advocates.',
          learningObjectives: [
            'List and define all 7 funnel stages from Awareness through Loyalty/Advocacy.',
            'Align content formats, offers, and CTAs accurately to TOFU, MOFU, and BOFU.',
            'Calculate stage-to-stage conversion rates and spot funnel leakage.',
            'Explain why post-purchase Retention and Loyalty dramatically multiply Customer Lifetime Value (CLV).',
          ],
          meaningAndDefinition:
            'A marketing funnel is a visual and analytical model illustrating the progressive stages prospective customers pass through—from first discovering a problem and brand (Awareness) to evaluating solutions (Interest, Consideration, Intent), purchasing (Conversion), and continuing to buy and refer (Retention and Loyalty).',
          detailedExplanation: [
            'Top of Funnel (TOFU) covers Awareness and Interest. In Awareness, people realize a problem exists or hear your brand name for the first time. Asking for a hard sale here feels pushy; instead, offer relatable educational posts, short videos, checklists, or PR. In Interest, curious visitors engage more closely—watching a full explainer, reading a beginner guide, or following your page.',
            'Middle of Funnel (MOFU) covers Consideration. Prospects actively weigh options, read comparison articles ("Brand A vs Brand B"), watch testimonials, join webinars, or download detailed guides. Your job is to prove expertise, explain differentiation, and lower uncertainty.',
            'Bottom of Funnel (BOFU) covers Intent and Conversion. In Intent, buyers signal readiness—adding items to a cart, viewing pricing pages, requesting a quote, or checking refund policies. In Conversion, they complete the goal action (purchase, deposit, demo signup). Remove friction here: clear pricing, security badges, simple forms, and concise guarantees.',
            'Smart marketers never stop at the checkout page. Modern hourglass/flywheel funnels prioritize Retention (onboarding smoothly, delivering great support, sending helpful post-purchase tips so customers stay active and reorder) and Loyalty (turning happy repeat buyers into enthusiastic advocates who leave reviews, join referral programs, and bring new Awareness prospects for free).',
            'Why does post-purchase matter so much? Acquiring a new customer is almost always far more expensive than retaining an existing one. Higher Retention and repeat purchases boost Customer Lifetime Value (CLV)—the total net profit or revenue a customer generates across their entire relationship with your brand—giving you more breathing room to afford acquisition.',
          ],
          importantTerminology: [
            {
              term: 'TOFU / MOFU / BOFU',
              definition: 'Top, Middle, and Bottom of Funnel—shorthand grouping stages by buyer readiness (Cold awareness → Warm research → Hot decision).',
              example: 'Blog guide (TOFU), case study webinar (MOFU), free trial checkout (BOFU).',
            },
            {
              term: 'Funnel Leakage',
              definition: 'Abnormally steep drop-offs between two consecutive funnel stages caused by friction, weak messaging, or poor targeting.',
              example: '1,000 people clicking "Checkout" but only 40 completing payment due to surprise shipping fees.',
            },
            {
              term: 'Lead Magnet',
              definition: 'A free, high-value resource offered at Interest/Consideration in exchange for an email address or contact info.',
              example: 'A downloadable "Starter SEO Checklist PDF" or interactive budget calculator.',
            },
            {
              term: 'Customer Lifetime Value (CLV)',
              definition: 'Total revenue or gross profit expected from a single customer over their entire buying relationship.',
              example: 'A subscriber paying ₹1,000/month for 10 months generates ₹10,000 in revenue CLV.',
            },
          ],
          howItWorks: [
            '1. Attract broad relevant traffic with problem-focused TOFU hooks.',
            '2. Earn curiosity and email opt-ins via low-risk Interest/Consideration assets.',
            '3. Address objections with MOFU social proof, demos, and comparisons.',
            '4. Convert high-intent BOFU prospects using clear pricing, urgency only when real, and frictionless checkout.',
            '5. Onboard, delight, and retain customers to expand CLV and earn referrals that restart the cycle.',
          ],
          whyBusinessesUseIt: [
            'Matches the right message and CTA to buyer readiness so ads stop feeling spammy.',
            'Turns vague complaints ("marketing isn’t working") into exact stage diagnostics.',
            'Balances short-term sales pressure with long-term compounding retention.',
          ],
          typesAndCategories: [
            {
              name: 'Awareness & Interest (TOFU)',
              description: 'Educate, entertain, and spark recognition of problems and possibilities.',
              example: 'Short Reels, SEO "how-to" posts, podcasts, awareness video ads.',
            },
            {
              name: 'Consideration (MOFU)',
              description: 'Build credibility and help buyers compare approaches objectively.',
              example: 'Comparison tables, webinars, email guides, detailed case studies.',
            },
            {
              name: 'Intent & Conversion (BOFU)',
              description: 'Enable confident action with zero unnecessary friction.',
              example: 'Pricing page, product demos, free shipping cues, abandoned-cart emails, checkout.',
            },
            {
              name: 'Retention & Loyalty (Post-Purchase)',
              description: 'Increase repeat buying frequency, satisfaction, referrals, and CLV.',
              example: 'Onboarding series, VIP rewards, review invitations, referral bonuses.',
            },
          ],
          realWorldExamples: [
            {
              brandOrScenario: 'BrightPath Online Coding Bootcamp (Simulated)',
              context: 'Simulated cohort analysis showed 10,000 ad impressions → 400 clicks → 80 landing page leads → 4 enrolled students.',
              outcome: 'Only 5% of leads converted to enrollment—a clear Consideration/Intent bottleneck. Adding a free weekend live workshop, alumni salary-free project showcases, and 1-on-1 counselor calls lifted clarity before payment, illustrating how fixing the middle beats simply buying more clicks.',
              isSimulated: true,
            },
          ],
          professionalUseCases: [
            'Diagnosing conversion drops by calculating step-by-step funnel ratios.',
            'Structuring Meta and Google ad campaigns cleanly by cold, warm, and hot audiences.',
            'Building automated retention programs for subscription and repeat-purchase brands.',
          ],
          toolsRequired: [
            { name: 'diagrams.net (draw.io)', cost: 'Free', purpose: 'Draw clean tapered funnel and flywheel diagrams.' },
            { name: 'Google Sheets', cost: 'Free', purpose: 'Model hypothetical funnel volume and conversion rates across stages.' },
            { name: 'Canva', cost: 'Freemium', purpose: 'Design executive-friendly visual funnel infographics.' },
          ],
          toolTutorials: [
            {
              toolName: 'Google Sheets',
              costType: 'Free',
              requiresLiveAccount: false,
              steps: [
                'Create columns: Stage, Target Metric, Example Volume, Conversion Rate from Previous Stage, Content/Channel, Primary CTA.',
                'Enter 7 rows: Awareness, Interest, Consideration, Intent, Conversion, Retention, Loyalty.',
                'Add formulas such as `=C3/C2` formatted as Percentage to calculate stage conversion rates automatically.',
                'Highlight the weakest ratio in amber/red to pinpoint the highest-leverage optimization opportunity.',
                'Duplicate the tab to simulate a "What if Conversion rises +1%?" scenario.',
              ],
              outputPreview: 'An interactive funnel calculator illustrating how tiny conversion improvements compound total customers and CLV.',
            },
          ],
          practicalDemonstration: {
            title: 'Full-Funnel Mapping for DeskNest Ergonomic Chairs (Simulated)',
            scenario: 'Map every stage from first scroll to loyal referral.',
            steps: [
              'Awareness: 20-sec Reel showing "3 signs your home chair hurts your lower back."',
              'Interest: Blog checklist "How to Set Up Your Desk at the Right Height."',
              'Consideration: YouTube comparison "Mesh vs Foam Chairs for 8-Hour Workdays" + verified reviews.',
              'Intent: Product page with 30-day home trial, clear dimensions, and EMI pricing + cart reminder email.',
              'Conversion: One-page checkout with clear delivery date and warranty badge.',
              'Retention: Day-7 posture adjustment video email + care guide.',
              'Loyalty: "Share your desk setup & earn ₹500 voucher for you and a friend" referral prompt.',
            ],
            sampleOutput: 'Every stage holds a specific content asset, platform, and gentle next step.',
          },
          handsOnAssignment: {
            title: 'Design a 7-Stage Marketing Funnel Diagram',
            instructions: [
              'Select one business model (e-commerce, SaaS, clinic, or education).',
              'Create a visual diagram containing Awareness, Interest, Consideration, Intent, Conversion, Retention, and Loyalty.',
              'Under each stage, list: 1 User Mindset quote, 1 Channel/Asset, 1 CTA, and 1 KPI.',
              'Include a simulated numerical funnel example (e.g., 10,000 reach → customers → repeat buyers) showing stage drop-offs.',
            ],
            deliverable: 'Exported diagram (PNG/PDF) plus a short note explaining the biggest likely leakage point.',
            estimatedMinutes: 30,
          },
          expectedPracticalOutput:
            'A complete 7-stage funnel showing both acquisition and post-purchase loyalty with realistic stage-specific KPIs and CTAs.',
          commonMistakes: [
            'Asking cold TOFU traffic to "Buy Now" without earning Interest or Consideration.',
            'Ignoring Retention and Loyalty, forcing the brand to chase expensive new buyers forever.',
            'Sending identical retargeting messages to casual blog readers and abandoned-cart buyers.',
            'Using vanity reach numbers to justify poor BOFU conversion rates.',
          ],
          bestPractices: [
            'Always assign one measurable primary KPI to each funnel stage.',
            'Fix leaky bottom stages (checkout friction, broken forms) before pouring more cash into the top.',
            'Use gentle micro-conversions (email signup, quiz, video view) to progress undecided visitors.',
            'Reinvest part of your budget into onboarding and loyalty to compound CLV.',
          ],
          interviewQuestions: [
            {
              question: 'If a client has strong traffic and clicks but very few sales, which funnel stages do you audit first?',
              sampleAnswer: 'I audit the Consideration, Intent, and Conversion stages first—specifically landing page clarity, message match, pricing surprises, mobile speed, trust proof (reviews/guarantees), and checkout form friction—before touching top-of-funnel ad spend.',
            },
            {
              question: 'Why do modern marketers extend the funnel past Conversion into Retention and Loyalty?',
              sampleAnswer: 'Acquiring new customers continuously is expensive. Retaining buyers increases repeat revenue and Customer Lifetime Value (CLV), while loyal customers create free word-of-mouth referrals that lower future acquisition costs.',
            },
          ],
          faqs: [
            {
              question: 'Do customers always move through funnel stages in a neat straight line?',
              answer: 'No. Real buyers jump forward, pause for weeks, loop back to read reviews, or buy on impulse for low-cost items. The funnel is a helpful planning and diagnostic framework, not a rigid law.',
            },
            {
              question: 'Is a Marketing Flywheel different from a Funnel?',
              answer: 'A funnel emphasizes narrowing toward a single sale, whereas a flywheel visualizes how delighted customers spin momentum back into new awareness through referrals and reviews. Including Retention and Loyalty bridges both concepts.',
            },
          ],
          lessonSummary:
            'The marketing funnel organizes growth into clear buyer-readiness stages: Awareness, Interest, Consideration, Intent, Conversion, Retention, and Loyalty. Aligning offers and KPIs to each stage eliminates pushy marketing, isolates conversion leaks, and grows Customer Lifetime Value.',
          qaItems: buildSixCategoryQA('m1-c5-l1', 'marketing-funnel', {
            basic: {
              q: 'Which funnel stage matches a buyer actively reading "Product A vs Product B" reviews?',
              a: 'Consideration (Middle of Funnel / MOFU).',
              ex: 'They already understand their problem and are narrowing down specific solutions.',
              rw: 'Publishing honest comparison charts and verified testimonials serves buyers directly at Consideration.',
              why: 'Evaluation and comparison define the middle of the funnel.',
            },
            intermediate: {
              q: 'If 500 users add items to a cart (Intent) and only 25 finish checkout (Conversion), what is the cart-to-purchase rate?',
              a: '5% (25 ÷ 500 × 100).',
              ex: 'A 95% drop at checkout strongly suggests friction such as hidden shipping fees, forced account creation, or payment errors.',
              rw: 'Testing free-shipping thresholds or guest checkout often unlocks dramatic immediate revenue gains.',
              why: 'Stage ratios tell you exactly where to investigate.',
            },
            advanced: {
              q: 'Why does improving customer Retention by even a small percentage often outperform doubling top-of-funnel ad reach?',
              a: 'Because retained customers convert at much lower marketing cost, lift average CLV, and generate referrals—compounding profit margins without paying cold CPCs repeatedly.',
              ex: 'Doubling leaky top-of-funnel traffic just pours more water into a cracked bucket.',
              rw: 'A meal-plan subscription focusing on Week-2 onboarding emails keeps subscribers renewing for months longer.',
              why: 'Profitable scaling requires sustainable CLV:CAC economics.',
            },
            scenario: {
              q: 'An online course runs cold Instagram ads directly saying "Pay ₹15,000 Today—Enroll Now!" and gets zero sales. What funnel fix would you suggest?',
              a: 'Introduce a low-friction Interest/Consideration bridge—such as a free mini-lesson, syllabus webinar, or starter checklist—before pitching the paid program.',
              ex: 'High-trust or higher-price purchases demand credibility before checkout.',
              rw: 'Inviting cold viewers to a free 45-minute live class converts curious prospects into warm informed buyers.',
              why: 'Lower ask matches cold audience readiness.',
            },
            interview: {
              q: 'Give one concrete content example and one KPI for TOFU, MOFU, and BOFU.',
              a: 'TOFU: Educational short video or blog post (KPI: Reach / Video Views / Organic Traffic). MOFU: Case study or webinar (KPI: Email Leads / Engagement). BOFU: Demo page or limited offer (KPI: Conversion Rate / Purchases / CPA).',
              ex: 'Clean pairing shows strategic discipline rather than mixing metrics blindly.',
              rw: 'Never judge a TOFU awareness video solely on same-day checkout revenue.',
              why: 'Each stage serves a distinct step in building revenue.',
            },
            faq: {
              q: 'Is it okay to use urgency or scarcity at BOFU?',
              a: 'Only when genuine—such as a real cohort start date or limited physical stock. Fake countdown timers destroy long-term brand trust and Loyalty.',
              ex: 'Short-term tricks hurt refund rates and reviews.',
              rw: 'Saying "Cohort closes Sunday 11 PM so live sessions start Monday" is transparent and fair.',
              why: 'Honesty protects post-purchase satisfaction and referrals.',
            },
          }),
          quickQuizIds: ['q-m1-5'],
        }),
      ],
    },
    {
      id: 'm1-c6',
      moduleId: 'mod-1',
      number: 6,
      title: 'Customer Journey',
      description:
        'Step into the buyer’s shoes to map end-to-end stages, digital and offline touchpoints, emotional customer experience (CX), buyer personas, pain points, and decision-making.',
      estimatedHours: 0.6,
      topicsCovered: [
        'Customer journey stages vs funnel view',
        'Omnichannel touchpoints',
        'Customer Experience (CX) and emotions',
        'Building evidence-based buyer personas',
        'Pain points, objections, and decision-making',
      ],
      lessons: [
        buildLesson({
          id: 'm1-c6-l1',
          moduleId: 'mod-1',
          chapterId: 'm1-c6',
          title: 'Customer Journey Mapping, Touchpoints, CX, and Buyer Personas',
          durationMinutes: 35,
          level: 'beginner',
          introduction:
            'While the marketing funnel looks from the *business’s* point of view ("How do we move people down?"), the customer journey looks strictly through the *buyer’s* eyes ("What am I thinking, feeling, clicking, and worrying about right now?"). Combining buyer personas with journey maps uncovers hidden friction that competitors ignore.',
          learningObjectives: [
            'Differentiate a marketing funnel from a customer journey map.',
            'Document every online and offline touchpoint a buyer encounters across journey stages.',
            'Construct a practical, research-backed buyer persona free of useless stereotypes.',
            'Identify emotional pain points and moments of frustration to improve overall CX.',
          ],
          meaningAndDefinition:
            'The customer journey is the complete, non-linear series of interactions, thoughts, emotions, and touchpoints a person experiences with a brand—from first hearing about it, researching options, and buying, through onboarding, customer support, and advocacy. A buyer persona is a semi-fictional profile representing a core target customer segment grounded in real research and behavior.',
          detailedExplanation: [
            'A typical customer journey spans five practical stages: Discovery/Trigger (a life event or frustration starts the search), Research/Evaluation (comparing options, reading reviews, asking friends), Purchase/Decision (overcoming last-minute doubts and completing payment), Onboarding/Experience (receiving the product, setting it up, using it), and Retention/Advocacy (getting support, renewing, reviewing, or switching away).',
            'Touchpoints are every single place where a customer contacts or perceives your brand: a Google search snippet, a friend’s WhatsApp mention, an Instagram Reel, your mobile checkout button, a packaging insert, an automated email receipt, a delivery courier, or a support chat reply. Great Customer Experience (CX) means those touchpoints feel coherent, fast, honest, and reassuring.',
            'Unlike a dry spreadsheet of ages and cities, an actionable Buyer Persona captures *why* someone buys. Useful sections include: Role/Context, Primary Goals, Real Pain Points, Buying Triggers, Common Objections/Fears, Preferred Channels & Formats, Decision Factors (price, speed, trust, aesthetics), and exact phrases they use in reviews or interviews.',
            'Understanding decision-making reveals two critical truths: people justify choices logically (features, price, warranty) but often feel them emotionally (fear of wasting money, desire for confidence, impatience with hassle). Mapping emotions ("Anxious → Curious → Skeptical → Relieved → Proud") highlights exact Moments of Truth where empathy turns hesitation into trust.',
          ],
          importantTerminology: [
            {
              term: 'Touchpoint',
              definition: 'Any interaction point—digital or physical—where a customer encounters or interacts with your brand.',
              example: 'Search result title, unboxing box, refund FAQ page, and post-purchase SMS.',
            },
            {
              term: 'Buyer Persona',
              definition: 'A research-informed profile representing an ideal customer segment’s goals, pain points, behaviors, and objections.',
              example: '"Budget-Conscious Graduate" seeking affordable, job-ready practical skills.',
            },
            {
              term: 'Customer Experience (CX)',
              definition: 'The sum total of a customer’s perceptions and feelings across every interaction with your brand.',
              example: 'Simple checkout + on-time delivery + instant helpful chat = high CX.',
            },
            {
              term: 'Pain Point',
              definition: 'A specific problem, frustration, or risk that motivates a buyer to search for a solution—or stops them from completing a purchase.',
              example: 'Fear of buying shoes online that do not fit and facing difficult returns.',
            },
          ],
          howItWorks: [
            '1. Gather real inputs from Google reviews, Reddit/forums, sales calls, surveys, or support chats (never invent purely from guesswork).',
            '2. Build 1–2 focused Buyer Personas capturing goals, objections, triggers, and channels.',
            '3. Lay out a horizontal Journey Map grid: columns = Journey Stages; rows = Actions, Touchpoints, Thoughts/Questions, Emotion Curve, Pain Points, and Improvement Ideas.',
            '4. Spot the lowest emotional dips (e.g., surprise fees, confusing setup) and turn them into prioritized CX fixes.',
          ],
          whyBusinessesUseIt: [
            'Replaces generic "everyone 18–55" targeting with sharp, empathetic messaging.',
            'Uncovers silent reasons shoppers abandon carts or churn after month one.',
            'Aligns marketing, product, and customer support around improving real human moments.',
          ],
          typesAndCategories: [
            {
              name: 'Current-State Journey Map',
              description: 'Documents what buyers honestly experience today—including flaws, delays, and confusion.',
              example: 'Mapping an existing clinic’s slow phone booking and missing confirmation texts.',
            },
            {
              name: 'Future-State Journey Map',
              description: 'Visualizes the ideal seamless experience a business aims to build next.',
              example: 'Instant mobile booking + automated prep guide + warm check-in follow-up.',
            },
            {
              name: 'Negative Persona (Who NOT to Target)',
              description: 'Defines poor-fit audiences who drain budget, complain frequently, or churn fast.',
              example: 'Excluding "free cracked software" searchers from a paid SaaS campaign.',
            },
          ],
          realWorldExamples: [
            {
              brandOrScenario: 'KalaHandicrafts Studio (Simulated)',
              context: 'Simulated journey review revealed buyers loved browsing ceramic mugs on Instagram but felt anxious at checkout about breakage during shipping.',
              outcome: 'Adding a short 10-second drop-test packing video, clear "Free instant replacement if chipped" promise, and tracking WhatsApp messages lifted shopper reassurance directly at the Purchase touchpoint.',
              isSimulated: true,
            },
          ],
          professionalUseCases: [
            'Writing ad headlines directly from real customer review wording and objections.',
            'Designing high-converting FAQ blocks addressing actual buyer fears.',
            'Reducing customer support tickets by smoothing post-purchase onboarding touchpoints.',
          ],
          toolsRequired: [
            { name: 'Canva', cost: 'Freemium', purpose: 'Clean visual layouts for Buyer Persona cards and horizontal Journey Maps.' },
            { name: 'Miro', cost: 'Freemium', purpose: 'Sticky-note journey mapping workshops with emotion curves.' },
            { name: 'Google Forms', cost: 'Free', purpose: 'Collect short primary research surveys from real users or peers.' },
          ],
          toolTutorials: [
            {
              toolName: 'Canva',
              costType: 'Freemium',
              requiresLiveAccount: true,
              steps: [
                'Open canva.com and search templates for "Customer Journey Map" or "User Persona".',
                'Customize stage columns across the top: Trigger → Research → Evaluation → Purchase → Post-Purchase.',
                'Add horizontal swimlanes for: Buyer Actions, Key Touchpoints, Questions/Objections, Emotion (Emoji/Score 1–5), and Opportunity Fix.',
                'Remove filler template quotes and replace them with realistic, domain-specific insights.',
                'Export as PDF Print or high-res PNG for portfolio submission.',
              ],
              outputPreview: 'A visually scannable single-page persona card or journey board ready for client strategy presentations.',
            },
          ],
          practicalDemonstration: {
            title: 'Buyer Persona Snapshot — "Riya, First-Time Remote Worker" (Simulated)',
            scenario: 'Created for DeskNest Ergonomic Chairs (Simulated).',
            steps: [
              'Context: 26, software QA analyst working 9 hours/day from a bedroom desk.',
              'Trigger: Persistent upper-back stiffness after two months of working from home.',
              'Goals: Comfortable all-day chair under ₹15,000 that fits a compact room and matches simple décor.',
              'Pain Points & Fears: Confusing specs, fear of sweating on fake leather, worried assembly will be hard.',
              'Preferred Channels: YouTube "desk setup" videos, Reddit reviews, Instagram Reels, Google Search.',
              'Winning Reassurance: Breathable mesh demo, 15-minute assembly video, and 30-day return option.',
            ],
            sampleOutput: 'Notice how every persona bullet directly informs copywriting, ad hooks, and landing page sections—zero fluff like "owns a golden retriever."',
          },
          handsOnAssignment: {
            title: 'Build a Persona & 5-Stage Customer Journey Map',
            instructions: [
              'Choose one product or service and read 5–10 real public reviews (e.g., Google Maps or marketplace reviews) to spot authentic praise and complaints.',
              'Draft 1 research-grounded Buyer Persona covering Goals, Pain Points, Objections, Channels, and Decision Triggers.',
              'Map a 5-stage Journey (Discovery, Research, Purchase, Onboarding, Loyalty) showing Actions, Touchpoints, Emotion (1–5), and 1 UX Fix per dip.',
            ],
            deliverable: 'One Persona Card + One Horizontal Journey Map (PDF or PNG).',
            estimatedMinutes: 30,
          },
          expectedPracticalOutput:
            'An empathetic, evidence-based persona and journey map where every listed objection connects to a real marketing or CX improvement.',
          commonMistakes: [
            'Filling personas with irrelevant trivia (favorite movie, pet name) instead of buying motivations and objections.',
            'Mapping only digital ad clicks while ignoring packaging, delivery, invoices, and support replies.',
            'Creating personas entirely from assumptions without checking reviews, forums, or conversations.',
            'Building one vague persona trying to represent completely different segments (e.g., students and enterprise CFOs combined).',
          ],
          bestPractices: [
            'Mine 1-star to 3-star competitor reviews—they reveal exact unmet pain points for free.',
            'Copy actual buyer vocabulary into ad hooks and landing page FAQs.',
            'Limit core focus to 2–3 high-impact personas so messaging remains crisp.',
            'Highlight both emotional dips and "moments of delight" inside your journey map.',
          ],
          interviewQuestions: [
            {
              question: 'How is a customer journey map different from a marketing funnel?',
              sampleAnswer: 'A funnel is company-centric and linear, tracking volume narrowing toward conversion KPIs. A customer journey map is buyer-centric and richer, capturing non-linear touchpoints, emotional highs and lows, questions, and real friction—including post-purchase onboarding and support.',
            },
            {
              question: 'How do you gather data to build a buyer persona on a zero-dollar budget?',
              sampleAnswer: 'I analyze public reviews of competitors (Amazon, Google Maps, G2), browse Reddit/Quora/YouTube comment threads, review Google autocomplete questions, talk to customer-facing sales/support staff, and run brief Google Forms surveys.',
            },
          ],
          faqs: [
            {
              question: 'How many buyer personas should a small brand create?',
              answer: 'Start with 1–2 primary personas representing the majority of profitable revenue, plus optionally 1 negative persona clarifying who to exclude from ads.',
            },
            {
              question: 'Should customer journey maps be updated?',
              answer: 'Yes—review them whenever you launch a new product, change pricing/shipping policies, or notice rising support complaints or drop-offs.',
            },
          ],
          lessonSummary:
            'Customer journey maps and evidence-based buyer personas anchor digital marketing in real human empathy. Mapping every touchpoint, emotional dip, and objection reveals easy wins that boost conversion, trust, and long-term Customer Experience.',
          qaItems: buildSixCategoryQA('m1-c6-l1', 'customer-journey', {
            basic: {
              q: 'Which of the following is the BEST example of a useful buyer persona detail?',
              a: 'Specific fears about hidden delivery charges and returning faulty items online.',
              ex: 'Buying objections directly guide landing page copy, FAQs, and retargeting ads—unlike unrelated demographics.',
              rw: 'Highlighting "Free 14-day pickups" addresses real anxiety directly at checkout.',
              why: 'Actionable personas drive messaging and CX decisions.',
            },
            intermediate: {
              q: 'Are offline interactions like packaging or delivery calls considered customer journey touchpoints?',
              a: 'Yes. Every interaction—digital or physical—shapes overall Customer Experience (CX) and influences reviews and repeat purchases.',
              ex: 'A slow, damaged delivery can erase the goodwill created by brilliant social media ads.',
              rw: 'A crisp care card with a QR setup video inside a parcel turns Unboxing into a loyalty touchpoint.',
              why: 'Buyers experience one unified brand, not separate "online" and "offline" departments.',
            },
            advanced: {
              q: 'What is a "Negative Persona" and how does it improve paid campaign profitability?',
              a: 'A profile of poor-fit prospects (e.g., bargain hunters wanting free work or non-target regions) whom you deliberately exclude from targeting and messaging.',
              ex: 'Filtering poor-fit audiences saves ad spend and keeps sales teams focused on viable buyers.',
              rw: 'A premium coaching program adds negative keywords like "free PDF" and "pirated" to avoid wasted Google Ads clicks.',
              why: 'Profitability comes as much from whom you exclude as whom you target.',
            },
            scenario: {
              q: 'You discover customers love buying a fitness watch online, but 30% leave 2-star reviews saying "app pairing is confusing." Which journey stage is broken?',
              a: 'Onboarding / Post-Purchase Experience.',
              ex: 'Marketing succeeded in conversion, yet confusing first-use setup hurts CX, ratings, and future ZMOT researchers.',
              rw: 'Adding a 60-second QR-linked pairing video on the inner box flap resolves frustration before negative reviews happen.',
              why: 'Fixing post-purchase dips protects both Retention and future Acquisition.',
            },
            interview: {
              q: 'What free sources would you mine first when building a brand-new buyer persona?',
              a: 'Competitor reviews (especially 2- to 4-star detailed reviews), Reddit/community forums, YouTube video comments, Google "People Also Ask" boxes, and brief customer/sales interviews.',
              ex: 'These reveal authentic phrasing, objections, and comparison triggers without paying for market research firms.',
              rw: 'Copying the exact phrase "stops neck pain during long zoom calls" outperforms stiff corporate jargon.',
              why: 'Evidence beats guessing every single time.',
            },
            faq: {
              q: 'Can one product serve two completely different buyer personas?',
              a: 'Yes! For example, noise-canceling headphones serve both frequent business travelers and students studying in noisy dorms—each deserving tailored ad visuals and landing messaging.',
              ex: 'Separate personas prevent muddy messages trying to please everyone at once.',
              rw: 'Show airport calm to travelers and library focus to students.',
              why: 'Segmented relevance consistently lifts click-through and conversion rates.',
            },
          }),
          quickQuizIds: ['q-m1-5'],
        }),
      ],
    },
    {
      id: 'm1-c7',
      moduleId: 'mod-1',
      number: 7,
      title: 'Marketing Objectives and Metrics',
      description:
        'Turn fuzzy goals into exact numbers by mastering Reach, Impressions, Traffic, Leads, Conversions, Engagement, CTR, CPC, CPM, CPA, ROAS, ROI, CAC, and CLV—complete with working formulas.',
      estimatedHours: 0.7,
      topicsCovered: [
        'Awareness, reach, impressions, traffic, leads, conversions, engagement',
        'Efficiency ratios: CTR, CPC, CPM',
        'Acquisition & Profitability: CPA, ROAS, ROI, CAC, CLV',
        'Vanity vs business metrics',
        'Spreadsheet KPI calculation walkthrough',
      ],
      lessons: [
        buildLesson({
          id: 'm1-c7-l1',
          moduleId: 'mod-1',
          chapterId: 'm1-c7',
          title: 'Core Digital Marketing Metrics, Formulas, and KPI Mastery',
          durationMinutes: 40,
          level: 'beginner',
          introduction:
            'If you cannot measure marketing accurately, you cannot improve it—or defend your salary and budget. Employers and clients rarely ask "How many likes did we get?" They ask "What did it cost to earn a customer, and did we make more money than we spent?" This lesson demystifies every foundational metric and formula in plain English with worked calculations.',
          learningObjectives: [
            'Distinguish Reach from Impressions, Traffic from Engagement, and Leads from Conversions.',
            'Calculate CTR, CPC, CPM, CPA, ROAS, ROI, CAC, and CLV accurately without guessing.',
            'Tell the crucial difference between ROAS (revenue return) and ROI (net profit return).',
            'Spot vanity metrics and match every KPI to an actual business objective.',
          ],
          meaningAndDefinition:
            'Marketing metrics are quantitative numbers tracking specific campaign activities (like clicks, views, or spend). Key Performance Indicators (KPIs) are the select few metrics directly tied to a business’s core objectives—such as Cost Per Acquisition (CPA), Return on Ad Spend (ROAS), Customer Acquisition Cost (CAC), and Return on Investment (ROI).',
          detailedExplanation: [
            'Start with Awareness & Visibility metrics. Impressions count the total number of times your ad or post was displayed on a screen (including repeats). Reach counts the number of *unique* people who saw it at least once. Frequency = Impressions ÷ Reach (average views per person). Traffic counts visits/sessions arriving on your website or landing page. Engagement counts active interactions—likes, comments, shares, saves, or clicks on a post.',
            'Next are Action & Outcome metrics. Leads are qualified contact submissions (name, email, phone, demo request) from potential buyers. Conversions are completed goal actions defined by the business—purchases, bookings, trial signups, or paid subscriptions. Conversion Rate (CVR) measures how efficiently traffic turns into conversions.',
            'Efficiency ratios let you compare campaigns of different sizes fairly. Click-Through Rate (CTR) reveals how compelling your ad or snippet is to viewers. Cost Per Mille / Thousand Impressions (CPM) tracks how expensive it is to buy visibility. Cost Per Click (CPC) measures how much you pay for each click arriving at your link.',
            'Acquisition & Profitability metrics determine whether campaigns actually make money. Cost Per Acquisition / Action (CPA) measures ad spend per conversion (lead or order). Return on Ad Spend (ROAS) measures gross revenue generated for every ₹1 or $1 spent on ads—for example, 4x ROAS means ₹4 revenue per ₹1 ad spend. Be careful: ROAS ignores product costs, shipping, agency fees, and overhead! Return on Investment (ROI) includes ALL costs and measures actual *net profit* return. Customer Acquisition Cost (CAC) measures total sales + marketing spend required to win one new paying customer, which must stay meaningfully below Customer Lifetime Value (CLV)—commonly evaluated via the healthy CLV:CAC ratio (often targeted around 3:1 or higher depending on margins).',
          ],
          importantTerminology: [
            {
              term: 'Reach vs. Impressions',
              definition: 'Reach counts unique individuals who saw content; Impressions count total displays including repeated views by the same person.',
              example: '1 person seeing an ad 4 times equals 1 Reach and 4 Impressions.',
            },
            {
              term: 'ROAS vs. ROI',
              definition: 'ROAS divides gross ad revenue by ad spend (ignores product/agency costs). ROI divides net profit by total investment (includes all costs).',
              example: '3x ROAS on a low-margin product (25% margin) can actually produce a negative ROI!',
            },
            {
              term: 'CAC vs. CPA',
              definition: 'CPA tracks ad spend per campaign action (lead, signup, order). CAC tracks total blended sales + marketing cost to acquire one *new paying customer*.',
              example: 'If 10 leads cost ₹100 CPA each (₹1,000 total) and 1 becomes a customer, CAC is ₹1,000.',
            },
            {
              term: 'Vanity Metric',
              definition: 'A surface-level number that looks impressive in screenshots but does not predict leads, profit, or retention.',
              example: '100,000 video views from an unrelated country with zero site visits or orders.',
            },
          ],
          howItWorks: [
            '1. Set the business objective first (Awareness, Leads, Sales, or Retention).',
            '2. Select 1–2 primary North Star KPIs (e.g., CPA, ROAS, CAC) plus 2–3 diagnostic metrics (CTR, CPC, CVR).',
            '3. Track inputs consistently: Impressions, Reach, Clicks, Spend, Conversions, Revenue, Gross Margin, and Repeat Orders.',
            '4. Diagnose backwards from revenue: Low ROAS? Check Conversion Rate and AOV first, then CPC, then CTR and CPM.',
          ],
          whyBusinessesUseIt: [
            'Stops unprofitable campaigns quickly instead of funding vanity impressions.',
            'Proves clear business value in monthly reviews, client reports, and job interviews.',
            'Helps calculate maximum affordable CPC or CPA before spending a single rupee.',
          ],
          typesAndCategories: [
            {
              name: 'Visibility Metrics',
              description: 'Impressions, Reach, Frequency, CPM — measure top-of-funnel exposure.',
              example: 'Awareness launch reaching 50,000 local residents at ₹120 CPM.',
            },
            {
              name: 'Traffic & Engagement Metrics',
              description: 'Clicks, Sessions, Engagement Rate, CTR, CPC — measure creative resonance.',
              example: 'A 2.5% CTR shows stronger ad relevance than a 0.6% CTR.',
            },
            {
              name: 'Conversion & Acquisition Metrics',
              description: 'Leads, Sales, CVR, CPA, CAC — measure efficiency at turning interest into buyers.',
              example: 'Winning paying subscribers at ₹600 CAC.',
            },
            {
              name: 'Profitability & Retention Metrics',
              description: 'ROAS, ROI, CLV, CLV:CAC ratio — measure long-term business sustainability.',
              example: 'Maintaining ₹3,600 CLV against ₹900 CAC (4:1 ratio).',
            },
          ],
          realWorldExamples: [
            {
              brandOrScenario: 'Simulated E-Commerce Campaign Audit',
              context: 'A store celebrates "3x ROAS" after spending ₹10,000 on ads to earn ₹30,000 in sales.',
              outcome: 'Checking full math: Cost of goods + shipping + payment fees totaled ₹22,000 (leaving ₹8,000 gross profit). Subtracting ₹10,000 ad spend leaves **-₹2,000 net loss (-20% ROI)**! That proves why marketers must pair ROAS with profit margins.',
              isSimulated: true,
            },
          ],
          professionalUseCases: [
            'Calculating break-even ROAS before launching Google or Meta ads.',
            'Reporting monthly executive dashboards in Google Sheets or Looker Studio.',
            'Diagnosing whether rising CPA stems from weak ad creative (CTR drop) or weak landing page (CVR drop).',
          ],
          toolsRequired: [
            { name: 'Google Sheets', cost: 'Free', purpose: 'Build an automated formula sheet for CTR, CPC, CPM, CPA, ROAS, ROI, CAC, and CLV.' },
            { name: 'Google Analytics 4 (Demo Account)', cost: 'Free', purpose: 'Explore real-style traffic, engagement, and conversion metrics risk-free.' },
          ],
          toolTutorials: [
            {
              toolName: 'Google Sheets',
              costType: 'Free',
              requiresLiveAccount: false,
              steps: [
                'Create Input cells in Column B: Spend (`B2=20000`), Impressions (`B3=200000`), Reach (`B4=100000`), Clicks (`B5=4000`), Conversions (`B6=80`), Revenue (`B7=80000`), Total Non-Ad Costs (`B8=30000`).',
                'Enter formulas in Column E: CTR `=B5/B3` (format %), CPC `=B2/B5`, CPM `=(B2/B3)*1000`, CPA `=B2/B6`.',
                'Add profitability formulas: ROAS `=B7/B2`, Net Profit `=B7-B2-B8`, ROI `=(B7-(B2+B8))/(B2+B8)` (format %).',
                'Change Clicks or Conversions manually to watch how downstream CPC, CPA, and ROI update live.',
                'Save this tab as your permanent "Digital Marketing KPI Calculator."',
              ],
              outputPreview: 'Instant outputs from the sample numbers: CTR = 2.0%, CPC = ₹5, CPM = ₹100, CPA = ₹250, ROAS = 4.0x, Net Profit = ₹30,000, ROI = 60%.',
            },
          ],
          practicalDemonstration: {
            title: 'Worked Formula Walkthrough (Simulated ₹10,000 Campaign)',
            scenario: 'Spend = ₹10,000 | Impressions = 100,000 | Reach = 50,000 | Clicks = 2,000 | Orders = 40 | Revenue = ₹40,000 | COGS & Shipping = ₹15,000.',
            steps: [
              'Frequency = 100,000 ÷ 50,000 = 2.0 views per person.',
              'CTR = (2,000 ÷ 100,000) × 100 = 2.0%.',
              'CPM = (₹10,000 ÷ 100,000) × 1,000 = ₹100.',
              'CPC = ₹10,000 ÷ 2,000 = ₹5.00.',
              'Conversion Rate = (40 ÷ 2,000) × 100 = 2.0%.',
              'CPA = ₹10,000 ÷ 40 = ₹250 per order.',
              'ROAS = ₹40,000 ÷ ₹10,000 = 4.0x (or 400%).',
              'ROI = ((₹40,000 - ₹25,000) ÷ ₹25,000) × 100 = +60% net profit return.',
            ],
            sampleOutput: 'Every metric connects arithmetically—no mystery formulas!',
            note: 'Simulated numbers created strictly for beginner formula mastery.',
          },
          handsOnAssignment: {
            title: 'Build Your Automated KPI Calculator Sheet',
            instructions: [
              'Open Google Sheets and build input cells for Spend, Impressions, Reach, Clicks, Leads/Orders, Revenue, COGS/Overhead, Average Order Value, Purchase Frequency, and Lifespan.',
              'Write live formulas for Frequency, CTR, CPC, CPM, CVR, CPA, ROAS, ROI, CAC, and CLV.',
              'Create a second scenario showing how doubling Conversion Rate from 1% to 2% halves CPA and lifts ROI.',
            ],
            deliverable: 'Link or CSV/PDF export of your working Google Sheet KPI calculator with both scenarios.',
            estimatedMinutes: 30,
          },
          expectedPracticalOutput:
            'A clean, zero-error calculator proving you understand every core digital metric and can model profit vs. revenue.',
          commonMistakes: [
            'Confusing ROAS (revenue multiplier) with ROI (net profit percentage).',
            'Reporting Impressions when the client asked for unique people reached (Reach).',
            'Optimizing exclusively for lowest CPC—cheap low-intent clicks often produce terrible CPA.',
            'Comparing CTR directly between Search Ads and Display banners without context.',
          ],
          bestPractices: [
            'Always know product gross margin to compute break-even ROAS (`1 ÷ Gross Margin %`).',
            'Track leading indicators (CTR, CPC) alongside lagging business outcomes (CPA, CAC, CLV).',
            'Document exact formula definitions in client dashboards so everyone speaks the same language.',
            'Review trends over meaningful sample sizes instead of panicking over one day’s fluctuation.',
          ],
          interviewQuestions: [
            {
              question: 'Can a campaign have a 3x ROAS and still lose money? Explain.',
              sampleAnswer: 'Yes! ROAS only compares gross revenue to ad spend (₹30,000 ÷ ₹10,000 = 3x). If product cost, packaging, shipping, discounts, and agency fees equal ₹24,000, total costs are ₹34,000—producing a ₹4,000 net loss despite 3x ROAS. That is why profit margin and ROI always matter.',
            },
            {
              question: 'Your ad CTR dropped, but your landing page Conversion Rate stayed strong. What is the likely issue?',
              sampleAnswer: 'The problem lies on the ad side—likely creative fatigue, a weak headline hook, or reaching a less relevant audience—not on the landing page. Refreshing ad visuals and tightening targeting should lift CTR back up.',
            },
          ],
          faqs: [
            {
              question: 'What is a "good" CTR or ROAS?',
              answer: 'There is no universal number—it depends entirely on industry, channel, price point, and profit margin. Search ads often see 3%–8%+ CTR, while Display might sit under 1%. Always compare against your break-even ROAS and past historical benchmarks.',
            },
            {
              question: 'What does "M" stand for in CPM?',
              answer: '"M" stands for *Mille*, the Latin word for thousand—so CPM means Cost Per 1,000 Impressions.',
            },
          ],
          lessonSummary:
            'Mastering digital marketing metrics turns opinion into science. Knowing the exact relationships across Reach, Impressions, Engagement, CTR, CPC, CPM, CPA, ROAS, ROI, CAC, and CLV empowers you to diagnose bottlenecks, defend budgets, and optimize for real net profit.',
          quickFormulas: [
            { name: 'CTR (Click-Through Rate)', formula: '(Clicks ÷ Impressions) × 100', note: 'Measures ad or snippet click appeal as a %.' },
            { name: 'CPC (Cost Per Click)', formula: 'Total Ad Spend ÷ Total Clicks', note: 'Cost paid for each individual click.' },
            { name: 'CPM (Cost Per 1,000 Impressions)', formula: '(Total Ad Spend ÷ Impressions) × 1,000', note: 'M = Mille (Latin for 1,000).' },
            { name: 'CPA (Cost Per Acquisition/Action)', formula: 'Total Ad Spend ÷ Total Conversions', note: 'Ad cost per lead, signup, or order.' },
            { name: 'ROAS (Return on Ad Spend)', formula: 'Gross Revenue from Ads ÷ Ad Spend', note: 'Expressed as a ratio (e.g., 4x) or % (400%). Ignores product costs.' },
            { name: 'ROI (Return on Investment)', formula: '((Revenue − Total Costs) ÷ Total Costs) × 100', note: 'True net profit return including product, shipping, and marketing costs.' },
            { name: 'CAC (Customer Acquisition Cost)', formula: 'Total Sales & Marketing Spend ÷ New Customers', note: 'Blended cost to acquire one paying customer.' },
            { name: 'CLV (Customer Lifetime Value)', formula: 'Avg Order Value × Purchase Frequency × Customer Lifespan', note: 'Total expected revenue (multiply by gross margin % for Profit CLV).' },
          ],
          qaItems: buildSixCategoryQA('m1-c7-l1', 'metrics-kpis', {
            basic: {
              q: 'An ad is shown 50,000 times and receives 1,000 clicks. What is the CTR?',
              a: '2.0%.',
              ex: 'CTR = (Clicks ÷ Impressions) × 100 = (1,000 ÷ 50,000) × 100 = 2.0%.',
              rw: 'Doubling clicks to 2,000 on the same impressions lifts CTR to 4.0%, signaling much stronger creative resonance.',
              why: 'Correct formula application compares clicks against total impressions.',
            },
            intermediate: {
              q: 'A campaign spent ₹12,000, generated 600 clicks, and produced 30 leads. Calculate CPC and CPA.',
              a: 'CPC = ₹20 | CPA = ₹400.',
              ex: 'CPC = ₹12,000 ÷ 600 = ₹20. CPA = ₹12,000 ÷ 30 = ₹400 per lead.',
              rw: 'Comparing ₹400 CPA against the value of a closed client determines whether scaling spend makes sense.',
              why: 'Separating click cost from conversion cost isolates landing page efficiency.',
            },
            advanced: {
              q: 'A D2C brand has a 40% gross margin after product and shipping costs. What is its minimum break-even ROAS?',
              a: '2.5x.',
              ex: 'Break-even ROAS = 1 ÷ Gross Margin = 1 ÷ 0.40 = 2.5x. At 2.5x ROAS, ₹10,000 spend earns ₹25,000 sales × 40% margin = ₹10,000 gross profit (₹0 net).',
              rw: 'Any ROAS above 2.5x generates positive net contribution before fixed overhead.',
              why: 'Without knowing margin, marketers routinely celebrate losing campaigns.',
            },
            scenario: {
              q: 'Campaign A has ₹8 CPC and 0.5% CVR. Campaign B has ₹20 CPC and 4% CVR. Which delivers cheaper CPA?',
              a: 'Campaign B (₹500 CPA vs. Campaign A’s ₹1,600 CPA).',
              ex: 'Campaign A needs 200 clicks per order (200 × ₹8 = ₹1,600). Campaign B needs 25 clicks per order (25 × ₹20 = ₹500).',
              rw: 'Chasing cheap clicks often wastes budget; high-intent clicks convert far more cheaply overall.',
              why: 'CPA balances both traffic cost and conversion intent.',
            },
            interview: {
              q: 'Explain the relationship between CLV and CAC and why investors watch it closely.',
              a: 'CLV represents the value a customer generates over their full relationship; CAC is the total cost to win them. A healthy ratio (often 3:1 or higher for profit-adjusted CLV:CAC) signals a scalable, profitable acquisition engine.',
              ex: 'If CLV is less than CAC (e.g., 0.8:1), the business loses money faster the more it grows.',
              rw: 'Boosting repeat purchases or subscriptions lifts CLV, allowing you to outbid rivals safely on ads.',
              why: 'Unit economics determine long-term business viability.',
            },
            faq: {
              q: 'Is Engagement Rate a vanity metric?',
              a: 'Not always—it is a useful *diagnostic* signal for content quality and top-of-funnel resonance, but it becomes a vanity metric if used alone to judge sales or lead-generation campaigns.',
              ex: 'High saves and shares on educational tutorials often predict strong future brand searches.',
              rw: 'Pair engagement with website clicks, email signups, and conversions.',
              why: 'Context decides whether a metric guides action or merely flatters.',
            },
          }),
          quickQuizIds: ['q-m1-6'],
        }),
      ],
    },
    {
      id: 'm1-c8',
      moduleId: 'mod-1',
      number: 8,
      title: 'Digital Marketing Strategy',
      description:
        'Bring every fundamental together into one cohesive plan: SMART goal setting, audience definition, channel selection, budget planning, campaign roadmap, KPIs, and optimization.',
      estimatedHours: 0.7,
      topicsCovered: [
        'Goal setting and SMART objectives',
        'Audience & positioning alignment',
        'Channel selection & POEM balance',
        'Budget allocation framework',
        'Campaign planning & calendar',
        'KPI selection and governance',
        'End-to-end strategy development',
      ],
      lessons: [
        buildLesson({
          id: 'm1-c8-l1',
          moduleId: 'mod-1',
          chapterId: 'm1-c8',
          title: 'Building a Complete Digital Marketing Strategy from Scratch',
          durationMinutes: 40,
          level: 'beginner',
          introduction:
            'Tactics without strategy are just noisy busywork. A strategy turns your audit, persona, ecosystem, funnel, journey, and KPIs into a single clear roadmap answering five essential questions: Where are we now? Where do we want to go? Who are we serving? How will we win? And how will we measure and optimize along the way?',
          learningObjectives: [
            'Convert vague business wishes into crisp SMART digital marketing objectives.',
            'Select and justify channels based on buyer intent, budget, and timeline.',
            'Apply practical budget-splitting frameworks (such as the 70-20-10 rule and funnel split).',
            'Assemble a complete, executive-ready 90-day digital marketing strategy blueprint.',
          ],
          meaningAndDefinition:
            'A digital marketing strategy is an integrated, time-bound plan that aligns business goals, target buyer personas, core positioning, channel selection, budget allocation, campaign execution, and KPI targets into a disciplined system for measurable growth.',
          detailedExplanation: [
            'Step 1 — Situation Audit & SWOT: Summarize current 7Ps strengths, weaknesses, competitors, and online demand trends before setting targets. Honest baselines prevent unrealistic promises.',
            'Step 2 — SMART Objectives: Replace "Get more followers" or "Increase sales" with Specific, Measurable, Achievable, Relevant, and Time-bound targets. Example: "Generate 150 qualified consultation leads from Google Search & LinkedIn at ≤ ₹500 CPA within 90 days."',
            'Step 3 — Target Audience & Value Proposition: Lock down your primary persona, key pain points, objections, and one crisp reason buyers should choose you over alternatives.',
            'Step 4 — Channel Selection & Funnel Alignment: Choose 2–4 prioritized channels matching Pull vs. Push needs and assign each a clear funnel job (Awareness, Consideration, Conversion, Retention). Resist trying to be everywhere.',
            'Step 5 — Budget Planning: Split budgets deliberately. Two reliable beginner frameworks are: (a) Funnel Split (e.g., 50% high-intent Acquisition/BOFU, 30% Consideration/Content/TOFU, 20% Retargeting & Retention), and (b) the 70-20-10 Innovation Rule (70% proven core channels, 20% promising scaling tests, 10% experimental bets). Always hold a small reserve for refreshing winning creatives.',
            'Step 6 — Campaign Roadmap & Execution Calendar: Break 90 days into phases—Month 1 (Foundation, tracking, landing pages, persona creative launch), Month 2 (Testing hooks, cutting weak placements, email sequences), Month 3 (Scaling winners, retargeting optimization, loyalty loop).',
            'Step 7 — KPI Governance & Review Rhythm: Assign weekly tactical check-ins (CTR, CPC, lead flow, broken links), monthly optimization reviews (CPA, CVR, ROAS, landing tests), and quarterly strategy audits (CAC, CLV, channel mix shifts).',
          ],
          importantTerminology: [
            {
              term: 'SMART Objective',
              definition: 'A goal that is Specific, Measurable, Achievable, Relevant, and Time-bound.',
              example: 'Increase organic blog leads from 20 to 60 per month within 6 months.',
            },
            {
              term: '70-20-10 Budget Rule',
              definition: 'Allocating 70% of marketing budget to proven channels, 20% to emerging scalable channels, and 10% to controlled experiments.',
              example: '70% Google Search/Email, 20% YouTube Shorts, 10% micro-creator affiliate test.',
            },
            {
              term: 'Strategy vs. Tactics',
              definition: 'Strategy is the overarching plan and big choices (who, why, which outcomes). Tactics are specific individual actions (running an Instagram carousel or editing a title tag).',
              example: 'Strategy: Own beginner fitness queries. Tactic: Publish 12 SEO exercise guides.',
            },
            {
              term: 'North Star Metric',
              definition: 'The single core metric best capturing long-term value delivered to customers and business growth.',
              example: 'Active weekly paying teams (SaaS) or qualified booked consultations (clinic).',
            },
          ],
          howItWorks: [
            'Audit → Understand current 7Ps, competitors, and baseline metrics.',
            'Set SMART Goals → Define exact target numbers and deadlines.',
            'Define Persona & Funnel → Connect audience pain points to stage offers.',
            'Select Channels & Budget → Balance Owned/Paid/Earned with 70-20-10 discipline.',
            'Execute 90-Day Roadmap → Launch, measure with clean UTMs/KPIs, optimize weekly, scale winners.',
          ],
          whyBusinessesUseIt: [
            'Eliminates random "shiny object" chasing across new social apps.',
            'Aligns founders, creatives, ad buyers, and sales around shared targets and budgets.',
            'Gives junior marketers an impressive, structured capstone deliverable for interviews and freelance pitches.',
          ],
          typesAndCategories: [
            {
              name: 'Launch Strategy (0 → 1)',
              description: 'Prioritizes validation, high-intent capture, initial reviews, and fast feedback loops.',
              example: '90-day pilot for a new neighborhood café or online course cohort.',
            },
            {
              name: 'Growth & Scale Strategy',
              description: 'Expands proven unit economics into broader awareness, new regions, and automation.',
              example: 'Scaling profitable Search/Meta ads into YouTube video and partnerships.',
            },
            {
              name: 'Retention & Efficiency Strategy',
              description: 'Focuses on improving CVR, email nurturing, repeat orders, and CLV when ad costs spike.',
              example: 'Lifting repeat order rate from 18% to 30% via VIP flows.',
            },
          ],
          realWorldExamples: [
            {
              brandOrScenario: 'GreenLeaf Cold-Pressed Juices (Simulated 90-Day Strategy)',
              context: 'Goal: Grow recurring weekly subscription boxes within a single 5 km neighborhood radius.',
              outcome: 'Simulated 90-day roadmap: Month 1 builds Google Business Profile, mobile subscription landing page, and WhatsApp tracking. Month 2 splits a ₹30,000 test budget (70% radius Meta/Search ads, 20% local fitness micro-creators, 10% QR flyers at gyms). Month 3 evaluates CPA vs. 3-month subscription CLV and launches referral rewards.',
              isSimulated: true,
            },
          ],
          professionalUseCases: [
            'Creating client proposals and discovery-phase roadmaps as a freelancer or agency strategist.',
            'Completing take-home strategy assignments during Digital Marketing Manager interviews.',
            'Running quarterly growth planning reviews inside startups.',
          ],
          toolsRequired: [
            { name: 'Google Docs', cost: 'Free', purpose: 'Assemble the narrative strategy brief, SMART goals, and executive summary.' },
            { name: 'Google Sheets', cost: 'Free', purpose: 'Build budget allocation tables, projected KPI targets, and 90-day timeline.' },
            { name: 'Canva', cost: 'Freemium', purpose: 'Turn your strategy into a polished 8–10 slide client deck.' },
          ],
          toolTutorials: [
            {
              toolName: 'Canva',
              costType: 'Freemium',
              requiresLiveAccount: true,
              steps: [
                'Search Canva for "Minimal Marketing Strategy Presentation" (16:9 slide deck).',
                'Structure 8 concise slides: (1) Cover & Executive Summary, (2) 7Ps Audit, (3) SMART Goals, (4) Buyer Persona, (5) Ecosystem & Funnel, (6) Channel Mix & Budget Split, (7) 90-Day Roadmap, (8) KPI Scorecard & Risks.',
                'Paste your diagrams.net ecosystem and funnel PNGs directly onto Slide 5.',
                'Keep slides visual—short bullets, bold numbers, zero dense walls of paragraphs.',
                'Download as PDF Standard for easy emailing and portfolio uploads.',
              ],
              outputPreview: 'An agency-quality 8-slide Complete Digital Marketing Strategy deck integrating every artifact from Module 1.',
            },
          ],
          practicalDemonstration: {
            title: 'Converting a Weak Goal into a SMART Strategy Line',
            scenario: 'Founder asks: "Help us go viral on Instagram and sell more ergonomic chairs."',
            steps: [
              'Weak Goal: "Post more Reels and increase sales." (Not measurable, no deadline, wrong focus.)',
              'SMART Goal: "Generate 120 online chair orders from Indian WFH professionals at ≤ ₹1,800 CPA and ≥ 3.2x ROAS within 90 days."',
              'Channel Fit: High-intent Google Search (40% budget) + Meta Reels/Retargeting (40% budget) + Email/Content/Reviews (20% budget).',
              'Risk Check: Confirm 30-day return badge, mobile checkout speed, and pixel events BEFORE spending.',
            ],
            sampleOutput: 'A concrete, measurable strategy line any founder or manager can immediately approve or refine.',
          },
          handsOnAssignment: {
            title: 'Draft Your 1-Page Strategy Canvas',
            instructions: [
              'Write 2 SMART objectives for your chosen business (one Acquisition, one Retention/Loyalty).',
              'Allocate a simulated ₹50,000 monthly budget using the 70-20-10 rule across 3–4 chosen channels.',
              'Outline Month 1, Month 2, and Month 3 milestone deliverables.',
              'List your top 5 KPIs with weekly vs. monthly review cadence.',
            ],
            deliverable: 'A 1-page Strategy Canvas ready to expand into Final Deliverable `a-m1-5`.',
            estimatedMinutes: 30,
          },
          expectedPracticalOutput:
            'A disciplined, coherent one-page roadmap linking SMART objectives, persona needs, channel mix, budget math, and realistic KPI governance.',
          commonMistakes: [
            'Writing vague goals without numbers, baselines, or deadlines.',
            'Splitting tiny budgets across six channels so none earns enough data to optimize.',
            'Creating a strategy deck that looks pretty but lacks tracking plans, budgets, or risks.',
            'Never adjusting the plan—treating a 90-day strategy as carved in stone instead of iterative.',
          ],
          bestPractices: [
            'Limit each 90-day strategy to 2–3 core objectives so teams focus.',
            'Always tie channel budgets directly to expected CPA, ROAS, or payback assumptions.',
            'Build Foundation + Tracking in Week 1 before turning on paid media.',
            'Schedule clear review checkpoints so decisions stay evidence-based.',
          ],
          interviewQuestions: [
            {
              question: 'If handed a brand-new product and a ₹1,00,000 starter budget, how would you draft a 90-day strategy?',
              sampleAnswer: 'First, I would audit the 7Ps, competitors, and buyer persona to define 1–2 SMART goals and verify break-even CPA/ROAS. Next, I would build an owned foundation (landing page, analytics, UTMs, email capture). Then I would allocate budget using 70-20-10—prioritizing high-intent Search/Social tests first, retargeting warm visitors, and holding 10% for micro-creator or angle experiments—while reviewing CTR/CVR weekly and CPA/ROAS monthly to scale winners.',
            },
            {
              question: 'How do strategy and tactics differ in daily marketing work?',
              sampleAnswer: 'Strategy sets the overarching direction: who we target, how we position against rivals, which goals matter, and how resources divide. Tactics are the individual executions inside that plan—like writing a Reel script, optimizing a title tag, or launching an A/B headline test.',
            },
          ],
          faqs: [
            {
              question: 'How long should a professional digital marketing strategy document be?',
              answer: 'Concise beats bloated! An executive-ready 8–12 slide deck or 3–5 page structured brief with visuals, budgets, timelines, and KPIs is far more useful than a 60-page textbook nobody reads.',
            },
            {
              question: 'Can a simulated portfolio strategy impress real employers?',
              answer: 'Yes—when clearly labeled as a simulated case study, grounded in real public competitor checks, realistic math, and crisp visuals, hiring managers love seeing structured strategic thinking.',
            },
          ],
          lessonSummary:
            'A complete digital marketing strategy unites everything in Module 1: 7Ps fundamentals, online buyer insights, channel roles, ecosystem connections, funnel stages, journey empathy, and KPI formulas. With SMART objectives, disciplined budgets, and a 90-day roadmap, you are ready to build real portfolio-worthy strategies.',
          qaItems: buildSixCategoryQA('m1-c8-l1', 'digital-strategy', {
            basic: {
              q: 'What does the acronym SMART stand for in goal setting?',
              a: 'Specific, Measurable, Achievable, Relevant, and Time-bound.',
              ex: 'SMART turns vague wishes like "get more traffic" into trackable commitments teams can execute and evaluate.',
              rw: '"Increase qualified website leads from 40 to 100/month within 90 days via SEO and Google Search Ads."',
              why: 'Clear metrics and deadlines eliminate ambiguity during execution.',
            },
            intermediate: {
              q: 'How does the 70-20-10 budget rule reduce marketing risk?',
              a: 'It invests 70% into proven revenue channels, 20% into promising scalable tests, and 10% into controlled experiments.',
              ex: 'This balance keeps revenue stable while still discovering tomorrow’s growth winners.',
              rw: 'An e-commerce team puts 70% in Search/Meta & Email, 20% in YouTube Shorts, and 10% in affiliate creator trials.',
              why: 'Prevents gambling the entire budget on unproven hype while avoiding stagnation.',
            },
            advanced: {
              q: 'What is the difference between a strategy and a channel tactic when troubleshooting stalled growth?',
              a: 'If tactics fail despite strong execution (great ads, fast site, clean CTR), the issue may be strategic—wrong audience, broken positioning, or mismatched channel. If strategy is sound but clicks or UX fail, adjust tactics.',
              ex: 'Rewriting ad copy twenty times cannot fix targeting an audience that does not need the product.',
              rw: 'Switching a B2B software brand from Instagram discounts (wrong strategy) to LinkedIn case studies + Search demos unlocks real pipeline.',
              why: 'Separating strategic errors from tactical tweaks prevents wasted effort.',
            },
            scenario: {
              q: 'A founder hands you ₹30,000/month and insists on running Google Search, Meta, LinkedIn, YouTube, Influencers, and PR simultaneously. What do you recommend?',
              a: 'Respectfully advise narrowing to 2 focused channels (plus owned landing page & email) so each receives enough budget to gather statistically useful learnings.',
              ex: '₹5,000 per channel barely exits ad-platform learning phases and fragments creative quality.',
              rw: 'Running ₹20,000 on Search + ₹10,000 on Retargeting/Social generates actionable conversion insights in 30 days.',
              why: 'Focus beats diluted presence on constrained budgets.',
            },
            interview: {
              q: 'Which sections should every strong 90-day digital marketing strategy include?',
              a: 'Executive Summary, Current Audit (7Ps/competitors), SMART Objectives, Buyer Persona & Positioning, Ecosystem & Funnel Map, Channel & Budget Allocation, 90-Day Execution Roadmap, KPI Scorecard, and Key Risks/Mitigations.',
              ex: 'Covering these pillars proves end-to-end commercial readiness.',
              rw: 'Adding a brief "Assumptions & What We Will Not Do" note immediately signals senior-level judgment.',
              why: 'Shows you connect creative ideas to budgets, timelines, and accountable numbers.',
            },
            faq: {
              q: 'How often should I review and adjust a live strategy?',
              a: 'Monitor tactical campaign health weekly, optimize budgets/creatives monthly, and revisit core strategic assumptions (audience, positioning, annual targets) quarterly.',
              ex: 'Too-frequent strategy pivots stop momentum; never reviewing wastes budget.',
              rw: 'Weekly checks pause broken links; quarterly reviews shift budget toward higher-CLV channels.',
              why: 'Structured cadences combine agility with discipline.',
            },
          }),
          quickQuizIds: ['q-m1-6'],
        }),
      ],
    },
  ],
  assignments: [
    {
      id: 'a-m1-1',
      moduleId: 'mod-1',
      chapterId: 'm1-c4',
      title: 'Digital Marketing Ecosystem Map',
      objective:
        'Design a complete, logically connected visual ecosystem showing how brand, audience, owned web hubs, traffic channels, conversion capture, CRM, and analytics integrate.',
      businessScenario:
        'Select one real local business you know OR one clearly labeled simulated brand (e.g., GreenLeaf Cold-Pressed Juices, PureCare Dental Clinic, or DeskNest Ergonomic Chairs). The owner currently posts randomly on social media and has no clue where leads come from or where visitors drop off.',
      skillsToLearn: [
        'Systems thinking across digital marketing components',
        'Classifying Owned, Paid, Earned, and Organic channels',
        'Mapping directional traffic flows and analytics feedback loops',
      ],
      requiredTools: [
        { name: 'diagrams.net (draw.io)', cost: 'Free', url: 'https://app.diagrams.net/' },
        { name: 'Canva', cost: 'Freemium', url: 'https://www.canva.com/' },
        { name: 'Google Docs', cost: 'Free', url: 'https://docs.google.com/' },
      ],
      requiredResources: [
        'Module 1 Chapter 4 lesson notes',
        'Brand/business website or simulated offer summary',
      ],
      requiresLiveAccountOrBudget: 'No paid account or ad budget required; uses 100% free diagramming tools.',
      stepByStepInstructions: [
        'Choose your business (label clearly as Real or Simulated) and write a 2-sentence overview of its core offer and target buyer.',
        'Open diagrams.net (no sign-up needed) or Canva and create a blank landscape canvas.',
        'Add all mandatory nodes: Business/Brand Core, Target Audience, Website & Dedicated Landing Pages, Search Engines (SEO/SEM), Social Media, Content Distribution, Paid Ads, Conversion Action, Email/CRM, and Analytics/UTM Tracking.',
        'Color-code nodes by Media Type (Owned, Paid, Earned, Organic) and include a clean legend.',
        'Draw directional arrows showing visitor movement, plus dashed feedback arrows from Analytics back to strategy and ads.',
        'Write a short 3-bullet "Leaky Pipe Diagnosis" noting where leads are most likely to drop off and how your ecosystem fixes it.',
      ],
      expectedOutput:
        'A polished, high-resolution PNG/PDF ecosystem diagram accompanied by a brief 3-bullet leakage note.',
      exampleOutput:
        'Example (PureCare Dental — Simulated): Google Search Ads (Paid, UTM-tagged) → Root Canal Landing Page (Owned) → Booking Form / WhatsApp Button (Conversion) → HubSpot Free CRM (Nurturing/Reminders) → Google Analytics 4 (Measures booked inquiries per keyword and feeds winning angles back into Paid/SEO).',
      submissionRequirements: [
        'Exported PNG or PDF of the Ecosystem Map with clear readable labels.',
        'Written 2-sentence brand context + 3-bullet leakage diagnosis.',
        'Legend identifying Owned, Paid, Earned, and Organic nodes.',
      ],
      evaluationCriteria: [
        'Completeness: all core ecosystem elements are present.',
        'Integration: clear directional arrows and analytics feedback loop.',
        'Visual clarity: legible layout suitable for a client presentation.',
      ],
      evaluationChecklist: [
        'All 10 ecosystem nodes are clearly included and labeled.',
        'Color-coded legend distinguishes Owned, Paid, Earned, and Organic elements.',
        'Dedicated Landing Page is distinguished from the general website.',
        'Analytics/UTM feedback loop connects back to acquisition decisions.',
        'Includes 3 specific, realistic drop-off/leakage recommendations.',
      ],
      commonMistakes: [
        'Floating boxes with no directional arrows connecting them.',
        'Omitting the Email/CRM layer or Analytics tracking entirely.',
        'Cluttering the canvas with tiny unreadable fonts or stock decorations.',
      ],
      estimatedHours: 0.75,
    },
    {
      id: 'a-m1-2',
      moduleId: 'mod-1',
      chapterId: 'm1-c5',
      title: 'Marketing Funnel Diagram',
      objective:
        'Build an actionable 7-stage marketing funnel complete with buyer mindset, stage-matched content/channels, CTAs, KPIs, and a simulated numerical conversion flow.',
      businessScenario:
        'Your chosen business wants to stop pitching aggressive "Buy Now!" ads to cold strangers. Design a structured full-funnel blueprint carrying prospects smoothly from first Awareness through post-purchase Loyalty and CLV growth.',
      skillsToLearn: [
        'Mapping TOFU, MOFU, BOFU, and post-purchase stages',
        'Assigning appropriate content formats, offers, and CTAs per stage',
        'Modeling realistic stage-to-stage conversion rates and spotting bottlenecks',
      ],
      requiredTools: [
        { name: 'diagrams.net (draw.io)', cost: 'Free', url: 'https://app.diagrams.net/' },
        { name: 'Google Sheets', cost: 'Free', url: 'https://sheets.google.com/' },
        { name: 'Canva', cost: 'Freemium', url: 'https://www.canva.com/' },
      ],
      requiredResources: [
        'Module 1 Chapter 5 lesson notes',
        'Same real or simulated brand used in Assignment 1',
      ],
      requiresLiveAccountOrBudget: 'No paid tools or live ad accounts required.',
      stepByStepInstructions: [
        'Create a tapered funnel diagram containing all 7 stages: Awareness, Interest, Consideration, Intent, Conversion, Retention, and Loyalty.',
        'For each stage, add 4 structured labels: (a) User Mindset, (b) Channel/Content Asset, (c) Primary CTA, and (d) Core KPI.',
        'Label the macro groups TOFU (Awareness/Interest), MOFU (Consideration), BOFU (Intent/Conversion), and Post-Purchase (Retention/Loyalty).',
        'Build a companion Google Sheet simulation starting with 10,000 targeted Awareness impressions/reach and projecting realistic conversion rates down to Loyalty referrals (clearly marked as Simulated).',
        'Write a 3-line summary identifying which stage transition carries the biggest potential leak and one experiment to improve it.',
      ],
      expectedOutput:
        'A visual 7-stage Marketing Funnel Diagram plus a simulated conversion-math table.',
      exampleOutput:
        'Simulated Bootcamp Funnel: 10,000 Reach → 250 Clicks (2.5% CTR) → 50 Free Workshop Signups (20% Interest CVR) → 35 Live Attendees → 10 Call Bookings → 4 Paid Enrollments → 1 Referral.',
      submissionRequirements: [
        'Visual 7-stage funnel diagram exported as PNG or PDF.',
        'Companion Google Sheet screenshot/link or table with stage conversion formulas.',
        'Short bottleneck diagnosis noting one practical A/B test.',
      ],
      evaluationCriteria: [
        'Logical progression of CTA commitment from gentle (TOFU) to direct (BOFU).',
        'Inclusion of post-purchase Retention and Loyalty tied to CLV.',
        'Accurate percentage calculations in the simulated numerical funnel.',
      ],
      evaluationChecklist: [
        'All 7 stages (Awareness → Loyalty) are explicitly mapped.',
        'Each stage contains Mindset, Asset/Channel, CTA, and KPI.',
        'Simulated conversion numbers are arithmetically accurate and clearly labeled.',
        'TOFU asks are low-friction (no cold "Buy Now!" mismatches).',
        'At least one actionable retention/referral tactic is included.',
      ],
      commonMistakes: [
        'Stopping the funnel at Conversion and forgetting Retention/Loyalty.',
        'Assigning sales-only KPIs (ROAS) to Awareness content without context.',
        'Using unrealistic conversion numbers (e.g., 50% of cold ad viewers buying immediately).',
      ],
      estimatedHours: 0.75,
    },
    {
      id: 'a-m1-3',
      moduleId: 'mod-1',
      chapterId: 'm1-c6',
      title: 'Customer Journey Map',
      objective:
        'Create a buyer-centric horizontal journey map uncovering omnichannel touchpoints, emotional highs and lows, real objections, and prioritized Customer Experience (CX) improvements.',
      businessScenario:
        'Step completely into your customer’s shoes from the moment a problem triggers their search through post-purchase support and advocacy. Your task is to find hidden friction points competitors ignore.',
      skillsToLearn: [
        'Distinguishing buyer-centric journey mapping from company-centric funnels',
        'Integrating digital and offline touchpoints',
        'Extracting actionable CX improvements from emotional dips',
      ],
      requiredTools: [
        { name: 'Canva', cost: 'Freemium', url: 'https://www.canva.com/' },
        { name: 'Miro', cost: 'Freemium', url: 'https://miro.com/' },
        { name: 'Google Search', cost: 'Free', url: 'https://www.google.com/' },
      ],
      requiredResources: [
        '5–10 real public reviews from Google Maps, Amazon, Reddit, or G2 in your chosen niche',
        'Module 1 Chapter 6 lesson notes',
      ],
      requiresLiveAccountOrBudget: 'No paid tools required.',
      stepByStepInstructions: [
        'Read 5–10 public customer reviews in your product/service category and list the top 3 recurring delights and top 3 recurring frustrations.',
        'Build a horizontal grid with 5 columns: Trigger/Discovery, Research/Evaluation, Decision/Purchase, Onboarding/Delivery, and Retention/Advocacy.',
        'Add 6 swimlane rows: Buyer Actions, Touchpoints (include at least 2 offline/post-purchase ones), Thoughts/Questions, Emotion Score (1–5 plotted as a simple curve), Pain Points/Friction, and CX Opportunity Fix.',
        'Populate every cell with specific, concrete phrases grounded in your review research.',
        'Circle the single biggest emotional dip ("Moment of Truth") and write a short 3-sentence action plan to turn it into a strength.',
      ],
      expectedOutput:
        'A polished horizontal Customer Journey Map with an emotion curve and evidence-based CX improvement ideas.',
      exampleOutput:
        'DeskNest (Simulated): At Onboarding, buyer frustration dips to 2/5 due to confusing chair assembly diagrams → CX Fix: Print a QR code on the box opening a 90-second video walkthrough + pre-labeled bolt packets.',
      submissionRequirements: [
        'Exported horizontal Journey Map (PDF or PNG).',
        'Brief list of 3 real review insights that informed the map (source platform noted, no fake quotes).',
        'Highlighted Moment of Truth with a concrete CX solution.',
      ],
      evaluationCriteria: [
        'Empathy and realism: grounded in real category pain points rather than vague slogans.',
        'Omnichannel coverage: spans online discovery AND post-purchase/offline experience.',
        'Actionability: every identified friction point maps to a clear fix.',
      ],
      evaluationChecklist: [
        'Covers all 5 journey stages horizontally.',
        'Includes Actions, Touchpoints, Thoughts, Emotion Curve, Pain Points, and CX Fixes.',
        'Contains at least 2 offline or post-purchase touchpoints.',
        'Emotion curve clearly highlights peaks and dips.',
        'Cites real review themes observed during research.',
      ],
      commonMistakes: [
        'Repeating your funnel diagram using corporate terms instead of buyer emotions and questions.',
        'Stopping the journey at "Clicks Buy" and ignoring delivery, setup, and support.',
        'Inventing generic positive feelings (5/5 everywhere) with zero honest friction.',
      ],
      estimatedHours: 1.0,
    },
    {
      id: 'a-m1-4',
      moduleId: 'mod-1',
      chapterId: 'm1-c6',
      title: 'Buyer Persona Document',
      objective:
        'Develop an evidence-based, visually clean Buyer Persona profile (plus a brief Negative Persona) that directly informs ad copy, channel choices, and landing page messaging.',
      businessScenario:
        'Your brand’s current ads say "Best Quality for Everyone!" and burn money reaching poor-fit scrollers. Create a crisp persona sheet so every future copywriter, designer, and media buyer knows exactly who they are speaking to.',
      skillsToLearn: [
        'Qualitative audience research using free public sources',
        'Separating useful behavioral insights from meaningless stereotypes',
        'Translating pain points and objections into sharp marketing hooks',
      ],
      requiredTools: [
        { name: 'Canva', cost: 'Freemium', url: 'https://www.canva.com/' },
        { name: 'Google Docs', cost: 'Free', url: 'https://docs.google.com/' },
        { name: 'Google Trends', cost: 'Free', url: 'https://trends.google.com/' },
      ],
      requiredResources: [
        'Public review notes and competitor social comments',
        'Module 1 Chapter 6 lesson notes',
      ],
      requiresLiveAccountOrBudget: 'No paid research panels required.',
      stepByStepInstructions: [
        'Name your persona realistically (e.g., "Ananya — Busy Working Parent" or "Vikram — Early-Stage Agency Owner") and label the profile clearly as a representative persona.',
        'Summarize Core Context (role/life stage, daily reality, approximate budget comfort—skip trivia like favorite color).',
        'Detail: Primary Goals (3), Specific Pain Points (3), Buying Triggers (2), Common Objections/Fears (3), Decision Factors, Preferred Channels & Content Formats, and 3 sample phrases representing their search/review language.',
        'Add a compact "Negative Persona" box listing 3 traits of people you should *exclude* from paid targeting.',
        'Write 2 example ad headlines tailored directly to this persona’s strongest pain point and objection.',
      ],
      expectedOutput:
        'A single-page visual Buyer Persona Card plus a mini Negative Persona box and 2 sample ad hooks.',
      exampleOutput:
        'Headline for Ananya (Simulated meal-prep buyer): "Healthy Weekday Dinners in 10 Minutes—Zero Chopping, Cancel Anytime." Addresses both time scarcity and subscription lock-in fear.',
      submissionRequirements: [
        '1-page visual Persona Card (PNG or PDF).',
        'Negative Persona exclusion box (3 traits).',
        '2 persona-aligned headline hooks explaining which objection each answers.',
      ],
      evaluationCriteria: [
        'Actionability: every detail helps write better copy or tighten targeting.',
        'Research grounding: mirrors authentic consumer objections.',
        'Sharp exclusion criteria inside the Negative Persona box.',
      ],
      evaluationChecklist: [
        'Avoids irrelevant filler trivia (pet names, favorite movie, etc.).',
        'Lists clear Goals, Pain Points, Triggers, Objections, and Channels.',
        'Includes a realistic Negative Persona with 3 exclusion traits.',
        'Provides 2 concrete headline hooks tied directly to persona pain points.',
        'Clean, scannable layout exportable for a marketing portfolio.',
      ],
      commonMistakes: [
        'Making personas impossibly broad ("Ages 18–60 who like saving money").',
        'Filling half the page with fictional biography fluff that affects zero marketing decisions.',
        'Forgetting buying objections—knowing *why* people hesitate is often more valuable than knowing their age.',
      ],
      estimatedHours: 0.75,
    },
    {
      id: 'a-m1-5',
      moduleId: 'mod-1',
      chapterId: 'm1-c8',
      title: 'Final Deliverable: Complete Digital Marketing Strategy',
      objective:
        'Synthesize every concept and visual artifact from Module 1 into an executive-ready, portfolio-grade Complete Digital Marketing Strategy deck for a real or clearly labeled simulated business.',
      businessScenario:
        'You have been hired as a Junior Digital Marketing Strategist to present a cohesive 90-day digital growth strategy to a founder with a realistic monthly starter budget (e.g., ₹30,000–₹1,00,000/month or $500–$1,500/month). The founder wants clear priorities, visual diagrams, realistic KPI math, and zero fluff.',
      skillsToLearn: [
        'End-to-end strategic synthesis across all 8 Module 1 chapters',
        'SMART objective setting and 70-20-10 budget allocation',
        'Executive presentation design and transparent KPI forecasting',
      ],
      requiredTools: [
        { name: 'Canva', cost: 'Freemium', url: 'https://www.canva.com/' },
        { name: 'Google Sheets', cost: 'Free', url: 'https://sheets.google.com/' },
        { name: 'Google Docs', cost: 'Free', url: 'https://docs.google.com/' },
        { name: 'diagrams.net (draw.io)', cost: 'Free', url: 'https://app.diagrams.net/' },
      ],
      requiredResources: [
        'Completed Assignments a-m1-1 (Ecosystem), a-m1-2 (Funnel), a-m1-3 (Journey), and a-m1-4 (Persona)',
        'KPI Formula Calculator Sheet from Chapter 7',
      ],
      requiresLiveAccountOrBudget: 'No real ad spend required; all projected budgets and KPI targets should be clearly labeled as Simulated Estimates.',
      stepByStepInstructions: [
        'Assemble an 8–10 slide presentation deck (Canva or Google Slides) or a crisp 5-page PDF strategy report.',
        'Slide 1–2: Executive Summary, Brand Context (Real or Simulated label), and 7Ps Audit highlighting 3 strengths and 3 gaps.',
        'Slide 3: 2–3 SMART Objectives (covering Acquisition and Retention) plus explicit North Star Metric.',
        'Slide 4: Target Buyer Persona Card (from a-m1-4) + Negative Persona + Core Value Proposition statement.',
        'Slide 5–6: Embed your Digital Marketing Ecosystem Map (a-m1-1), 7-Stage Marketing Funnel (a-m1-2), and Customer Journey highlight (a-m1-3).',
        'Slide 7: Channel Mix & Budget Split Table applying the 70-20-10 rule (justify each selected channel and list 2 channels you intentionally skipped).',
        'Slide 8: 90-Day Execution Roadmap broken into Month 1 (Foundation & Tracking), Month 2 (Testing & Iteration), and Month 3 (Scaling & Retention).',
        'Slide 9–10: KPI Scorecard & Simulated Unit Economics (CTR, CPC, CPA, Break-Even ROAS, ROI, CLV:CAC assumptions) plus 3 Key Risks & Mitigation Steps.',
        'Proofread thoroughly, check all formulas in Google Sheets, and export as a clean PDF ready to showcase in your Portfolio Builder.',
      ],
      expectedOutput:
        'An executive-ready 8–10 slide PDF Complete Digital Marketing Strategy uniting 7Ps audit, SMART goals, persona, ecosystem, funnel, journey, budget, 90-day roadmap, and verified KPI math.',
      exampleOutput:
        'A cohesive pitch deck where Slide 3’s SMART lead target mathematically aligns with Slide 7’s ₹50,000 budget and Slide 9’s simulated CPA/ROAS sheet—clearly labeled as a simulated capstone project.',
      submissionRequirements: [
        'Complete 8–10 slide PDF strategy deck (or structured 5-page PDF report).',
        'Link or screenshot of the companion Google Sheets budget & KPI projection tab.',
        'Clear disclaimer labeling simulated projections vs. live historical metrics.',
        'Ready to publish into Portfolio Builder as Project #1.',
      ],
      evaluationCriteria: [
        'Strategic coherence: goals, persona, channels, budget, and KPIs tell one consistent story.',
        'Mathematical accuracy: break-even ROAS, CPA, and 70-20-10 splits add up cleanly.',
        'Presentation polish: scannable executive visuals with embedded custom diagrams.',
        'Honesty & rigor: zero fabricated client results; realistic risks acknowledged.',
      ],
      evaluationChecklist: [
        'Includes Executive Summary and 7Ps Audit.',
        'Defines 2–3 genuinely SMART objectives.',
        'Integrates Ecosystem Map, Funnel Diagram, Journey Map, and Buyer Persona.',
        'Channel budget sums correctly to 100% using 70-20-10 or funnel-split logic.',
        'States 2 channels intentionally skipped with clear reasoning.',
        'Includes Month 1–3 phased 90-day roadmap.',
        'KPI Scorecard includes CTR, CPC, CPA, ROAS, ROI, CAC, and CLV logic.',
        'Clearly labels all projected numbers as Simulated Estimates.',
      ],
      commonMistakes: [
        'Treating the final deck as disconnected homework slides pasted together with mismatched numbers.',
        'Promising guaranteed results ("10x ROAS in 14 days!") instead of honest test-and-learn projections.',
        'Copying walls of paragraph text onto slides instead of structured tables, bullets, and diagrams.',
        'Leaving out risk mitigation and tracking setup (UTMs, GA4, CRM).',
      ],
      isFinalDeliverable: true,
      estimatedHours: 1.75,
    },
  ],
};
