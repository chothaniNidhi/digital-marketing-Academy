import { Module } from '../../types/lms';
import { buildLesson, buildSixCategoryQA } from '../contentHelpers';

export const module5: Module = {
  id: 'mod-5',
  number: 5,
  code: 'MOD-05',
  title: 'Social Media Marketing',
  shortTitle: 'Social Media',
  description:
    'Master organic social media strategy across Instagram, Facebook, YouTube, LinkedIn, and Pinterest. Build branded business profiles, design scroll-stopping posts and Reels, engineer 30-day content calendars, decode platform algorithms, manage communities, run influencer collaborations, and report measurable campaign ROI.',
  durationHours: 12,
  theoryHours: 3,
  practicalHours: 9,
  difficulty: 'beginner',
  skillKey: 'social_media',
  finalDeliverableTitle: 'Social Media Marketing Campaign',
  accentColor: '#db2777',
  tools: [
    {
      name: 'Meta Business Suite',
      cost: 'Free',
      note: 'Schedule Facebook and Instagram posts/Reels, manage unified inboxes, and track organic reach and engagement.',
    },
    {
      name: 'Instagram Insights',
      cost: 'Free',
      note: 'Native analytics for reach, non-follower discovery, Reel retention, saves, shares, and audience active hours.',
    },
    {
      name: 'Canva',
      cost: 'Freemium',
      note: 'Design cohesive brand kits, carousels, Stories, Reels covers, YouTube thumbnails, and Pinterest pins.',
    },
    {
      name: 'YouTube Studio',
      cost: 'Free',
      note: 'Upload videos and Shorts, optimize titles/thumbnails, monitor click-through rate (CTR), and analyze retention graphs.',
    },
    {
      name: 'LinkedIn',
      cost: 'Freemium',
      note: 'Build B2B Company Pages, founder thought-leadership profiles, PDF document carousels, and newsletter audiences.',
    },
  ],
  chapters: [
    // =========================================================================
    // CHAPTER 1
    // =========================================================================
    {
      id: 'm5-c1',
      moduleId: 'mod-5',
      number: 1,
      title: 'Social Media Foundations & Major Platforms',
      description:
        'Understand how social media fits into the full-funnel marketing ecosystem, compare major platforms by user intent and demographics, and master Facebook and Instagram fundamentals for business growth.',
      estimatedHours: 2,
      topicsCovered: [
        'Introduction to Social Media Marketing',
        'Social Media Platforms Overview',
        'Facebook Marketing',
        'Instagram Marketing',
      ],
      lessons: [
        buildLesson({
          id: 'm5-c1-l1',
          moduleId: 'mod-5',
          chapterId: 'm5-c1',
          title: 'Social Media Foundations, Platform Selection, Facebook & Instagram',
          durationMinutes: 55,
          level: 'beginner',
          introduction:
            'Social media marketing is far more than posting pretty graphics and chasing likes. Modern brands treat social channels as discovery engines, community hubs, customer-service desks, and direct-response conversion funnels. In this foundational lesson, you will learn how to map social platforms to real business goals, choose the right channel mix without burning out, and apply practical Facebook and Instagram marketing playbooks.',
          learningObjectives: [
            'Explain the role of organic social media across awareness, consideration, conversion, and retention stages.',
            'Compare Facebook, Instagram, YouTube, LinkedIn, and Pinterest by user mindset, core format, and business fit.',
            'Architect a high-converting Facebook business presence combining Pages, Groups, local discovery, and Messenger workflows.',
            'Structure an Instagram strategy built around discovery (Reels), trust (carousels and Stories), and conversion (bio links and DMs).',
            'Select 2 primary platforms for a brand using audience overlap, resource capacity, and content format strength.',
          ],
          meaningAndDefinition:
            'Social Media Marketing (SMM) is the strategic creation, distribution, and management of content and community interactions on social platforms to build brand awareness, drive qualified website or store traffic, generate leads, nurture customer loyalty, and support revenue growth.',
          detailedExplanation: [
            '1. The Four Jobs of Social Media: Every post you publish should perform one of four strategic jobs—Discovery (reaching people who do not know you yet), Nurture (building familiarity, proof, and trust), Conversion (prompting a click, DM, signup, or purchase), or Retention (turning first-time buyers into repeat advocates). Brands that only publish promotional sales posts lose reach because platforms reward content users voluntarily watch, save, share, and discuss.',
            '2. Social Platforms Overview & User Intent: Choosing every platform is the fastest route to mediocre execution. Instead, match platform psychology to your offer: Facebook dominates local communities, 30–65+ demographics, parent groups, and event discovery; Instagram excels at visual lifestyle, D2C ecommerce, creators, hospitality, and short-form video discovery; YouTube serves high-intent search, deep tutorials, and long-term evergreen watch time; LinkedIn owns B2B lead generation, recruiting, SaaS demos, and executive thought leadership; Pinterest acts as a visual planning search engine for home decor, fashion, recipes, weddings, and DIY.',
            '3. Facebook Marketing Essentials: While organic reach on Facebook Pages is relatively modest compared to a decade ago, Facebook remains a powerhouse when you pair a polished Business Page with community Groups, local recommendations, Facebook Live Q&As, Events, and seamless Messenger/WhatsApp click-to-chat inquiry flows. Local clinics, restaurants, real estate agencies, coaching institutes, and home-service businesses routinely generate low-cost leads by staying active inside relevant local Facebook Groups (value first, never spam).',
            '4. Instagram Marketing Essentials: Instagram is an interest-and-relationship hybrid platform. Reels drive top-of-funnel non-follower discovery, Carousels drive high save rates and educational authority, Stories nurture warm followers into DMs and link clicks, and Broadcast Channels or Highlights act as permanent sales decks. The strongest Instagram brands optimize the full journey: Reel hook -> Profile visit -> Clear 3-line bio -> Pinned proof posts -> Story Highlight/Link-in-bio or DM keyword trigger.',
          ],
          importantTerminology: [
            {
              term: 'Organic Social Media',
              definition: 'Unpaid content published on social profiles, Pages, and Groups that relies on relevance, engagement, and algorithmic distribution.',
              example: 'A café posting a behind-the-scenes espresso pouring Reel that reaches 8,400 local viewers with zero ad spend.',
            },
            {
              term: 'Reach vs. Impressions',
              definition: 'Reach counts unique accounts that saw your content; impressions count total times the content appeared on screen (including repeat views).',
              example: 'If 1,000 people watch your Reel twice, Reach is 1,000 and Impressions (views) are 2,000.',
            },
            {
              term: 'Engagement Rate (ER)',
              definition: 'A percentage measuring how actively viewers interact with a post via likes, comments, shares, and saves relative to reach or followers.',
              example: 'A post with 60 interactions and 1,200 reach has a 5.0% engagement rate by reach.',
            },
            {
              term: 'Social Funnel',
              definition: 'A structured content system guiding strangers from top-of-funnel discovery posts to middle-of-funnel nurture and bottom-of-funnel conversion.',
              example: 'Reel (discovery) -> Carousel guide (trust) -> Story testimonial with link sticker (conversion).',
            },
            {
              term: 'Dark Social',
              definition: 'Untrackable sharing via private channels like WhatsApp, Instagram DMs, Slack, and SMS that traditional referral analytics miss.',
              example: 'A buyer discovering a skincare brand because a friend DM’d them a Reel link.',
            },
          ],
          howItWorks: [
            'Step 1 — Define Business Goal: Anchor social activity to a commercial target (e.g., 40 qualified DM inquiries per month or 1,500 monthly site visits).',
            'Step 2 — Map Audience & Platform Fit: Research where your buyers actively spend time, search for answers, and trust recommendations.',
            'Step 3 — Pick Primary + Secondary Channels: Focus 70% of creative energy on 1–2 primary platforms and repurpose lightly to 1 secondary channel.',
            'Step 4 — Align Content Pillars to Funnel Stages: Build 3–5 repeatable themes covering Discovery, Authority/Education, Community/Culture, and Conversion.',
            'Step 5 — Route Attention to an Owned Asset: Convert rented social attention into email subscribers, WhatsApp contacts, booked calls, or ecommerce checkouts.',
          ],
          whyBusinessesUseIt: [
            'Lower barrier to brand discovery compared to expensive cold paid acquisition alone.',
            'Builds social proof—prospects routinely inspect a brand’s Instagram or Facebook Page before buying.',
            'Enables instant two-way customer feedback, product ideation, and reputation management.',
            'Supports retargeting pools for Meta Ads once pixels and engagement audiences are installed.',
          ],
          typesAndCategories: [
            {
              name: 'Facebook Business Ecosystem',
              description: 'Business Pages for legitimacy and reviews, Groups for high-trust community discussions, Marketplace for local commerce, and Events for workshops/webinars.',
              example: 'A dental clinic hosting a free monthly Facebook Live Q&A on aligners inside its local city parent Group.',
            },
            {
              name: 'Instagram Surface Ecosystem',
              description: 'Reels (discovery), Feed Posts & Carousels (saves/authority), Stories (daily warmth/sales), Lives (co-marketing), and DMs/Broadcast Channels (conversion).',
              example: 'A D2C coffee brand pairing 15-second brew-tip Reels with Story polls that drop a weekend promo code via DM.',
            },
            {
              name: 'Owned vs. Rented Channels',
              description: 'Rented channels (social feeds) offer discovery but shift algorithms; owned channels (email/SMS/website) protect long-term revenue.',
              example: 'Offering a free brew ratio PDF via Instagram Story link to build a 3,000-subscriber email list.',
            },
          ],
          realWorldExamples: [
            {
              brandOrScenario: 'Bean & Sprout Roasters (Simulated D2C Coffee Brand)',
              context: 'A specialty roaster selling locally and online needed consistent discovery without spending $2,000/month on cold ads.',
              outcome: 'Focused on Instagram (Reels + Stories) as primary and Facebook Page + local foodie Groups as secondary. Generated 420 profile visits/week and 38 recurring coffee box subscriptions in 90 days.',
              isSimulated: true,
            },
            {
              brandOrScenario: 'Local Home-Service Brand Using Facebook Groups',
              context: 'An AC repair company faced low engagement on standard promo flyers posted to its Facebook Page.',
              outcome: 'Switched to answering maintenance questions inside 6 neighborhood Groups and posting seasonal checklist graphics, resulting in 19 direct Messenger bookings in 30 days.',
              isSimulated: true,
            },
            {
              brandOrScenario: 'Duolingo (Global Brand Observation)',
              context: 'Language app competing in a crowded edtech category where formal ad messaging felt boring to Gen Z and Millennials.',
              outcome: 'Built an unhinged, culturally native mascot strategy on short-form video platforms, driving millions of earned impressions, shares, and brand search lift.',
            },
          ],
          professionalUseCases: [
            'Onboarding a new client and recommending the right 2-channel mix inside a Discovery Proposal.',
            'Converting a stagnant promotional Facebook Page into an inquiry-generating local hub.',
            'Building an Instagram organic funnel for a D2C ecommerce launch, restaurant, coach, or clinic.',
            'Reporting monthly funnel health from reach to clicks/DMs to executive stakeholders.',
          ],
          toolsRequired: [
            { name: 'Meta Business Suite', cost: 'Free', purpose: 'Manage Facebook Page and Instagram account, schedule posts, reply to comments/DMs, and track insights in one dashboard.' },
            { name: 'Instagram Insights', cost: 'Free', purpose: 'Review follower vs. non-follower reach, top content formats, shares, and saves.' },
            { name: 'Canva', cost: 'Freemium', purpose: 'Create correctly sized Facebook cover photos, Instagram feed posts (4:5), carousels, and Story frames.' },
          ],
          toolTutorials: [
            {
              toolName: 'Meta Business Suite',
              costType: 'Free',
              requiresLiveAccount: false,
              steps: [
                'Open business.facebook.com and select your connected Facebook Page and Instagram Professional account.',
                'Click "Create Post" from the Planner tab to preview simultaneous Facebook and Instagram layouts.',
                'Customize the Instagram caption and hashtags separately from Facebook (e.g., clickable URLs work in Facebook posts, whereas Instagram feed captions are non-clickable).',
                'Select "Schedule" and choose peak active hours pulled from Insights rather than guessing.',
                'Open "Inbox" to unify Facebook comments, Instagram comments, Messenger, and IG DMs into one SLA-tracked queue.',
              ],
              outputPreview: 'Scheduled cross-platform post preview + unified inbox with response labels (Lead, Support, Feedback).',
            },
            {
              toolName: 'Instagram Insights',
              costType: 'Free',
              requiresLiveAccount: false,
              steps: [
                'Switch your Instagram account to Business or Creator (Settings > Account type and tools).',
                'Tap "Professional dashboard" > "Account insights" and set the date window to "Last 30 days".',
                'Check "Accounts reached" to inspect the percentage of Non-followers vs. Followers reached.',
                'Open "Content you shared" and sort separately by "Shares" (discovery signal) and "Saves" (authority signal).',
                'Check "Total followers" > "Most active times" to record the top 3 daily posting windows.',
              ],
              outputPreview: 'Snapshot table showing Non-follower Reach %, Top Shared Post, Top Saved Post, and Best Posting Hours.',
            },
          ],
          practicalDemonstration: {
            title: 'Channel Selection Matrix for Bean & Sprout Roasters',
            scenario: 'Bean & Sprout Roasters has 1 part-time marketer (6 hours/week), a $300/month coffee subscription box, and a neighborhood café in Austin.',
            steps: [
              'List all 5 core platforms and score each 1–5 across Audience Presence, Visual Format Fit, Local Discovery, and Team Capacity.',
              'Instagram scores 19/20 (Reels show pour-overs, Stories drive weekend café footfall, DMs handle custom bean recs).',
              'Facebook scores 15/20 (local neighborhood Groups, Page reviews, Events for latte-art workshops).',
              'YouTube scores 10/20 (high search intent for brewing guides, but filming long-form exceeds 6 hrs/week right now—defer to Phase 2).',
              'LinkedIn scores 7/20 (low fit unless launching corporate office coffee plans later).',
              'Assign a 70/30 effort split: 70% Instagram (4–5 posts/week + daily Stories), 30% Facebook (cross-post best assets + 2 Group check-ins/week).',
            ],
            sampleOutput:
              'Primary Channel: Instagram (70% effort — Goal: non-follower Reel reach + DM quiz inquiries)\nSecondary Channel: Facebook (30% effort — Goal: local Group trust + Page reviews + event RSVPs)\nDeferred Channels: YouTube (Phase 2 long-form brew tutorials), LinkedIn (Phase 3 B2B office coffee)',
            note: 'Simulated planning matrix for portfolio practice.',
          },
          handsOnAssignment: {
            title: 'Build a 2-Channel Social Platform Selection Brief',
            instructions: [
              'Pick one brand: a local bakery, a B2B SaaS CRM, an online yoga studio, or your own business.',
              'Create a scoring table rating Facebook, Instagram, YouTube, LinkedIn, and Pinterest from 1–5 on Audience Fit, Format Strength, Discovery Speed, and Production Effort.',
              'Select 1 Primary and 1 Secondary platform and justify why you are intentionally skipping the other three.',
              'Write 3 platform-specific goals (1 Awareness, 1 Engagement/Nurture, 1 Conversion) for the next 90 days.',
            ],
            deliverable: '1-page Platform Selection Matrix PDF or Google Doc with scoring table and 90-day goal breakdown.',
            estimatedMinutes: 30,
          },
          expectedPracticalOutput:
            'A decisive, resource-realistic 1-page channel strategy explaining exactly where the brand will compete, why, and what KPI proves success on Facebook and Instagram.',
          commonMistakes: [
            'Trying to post daily on 5 platforms simultaneously with zero audience customization.',
            'Copy-pasting raw clickable URLs into Instagram feed captions where links do not work.',
            'Posting only product flyers and discount posters on Facebook and wondering why reach drops to zero.',
            'Measuring success strictly by vanity likes instead of shares, saves, profile visits, and DMs.',
          ],
          bestPractices: [
            'Use the 80/20 rule: 80% educational, entertaining, or community-driven value; 20% direct offers.',
            'Treat Facebook Groups as helpful town squares—answer questions thoroughly before mentioning your brand.',
            'Design Instagram feed graphics in 4:5 vertical portrait ratio (1080×1350 px) to occupy maximum screen space.',
            'Always connect social profiles to a clear next step: booking link, lead magnet, WhatsApp chat, or shop page.',
          ],
          interviewQuestions: [
            {
              question: 'How do you decide which social media platforms a new client should focus on?',
              sampleAnswer:
                'I evaluate four filters: where the target buyer already spends attention, whether the brand’s offer suits visual/video/text formats, whether the goal is immediate discovery or high-intent search, and the client’s realistic weekly content capacity. I almost always recommend mastering 1–2 primary channels before expanding.',
            },
            {
              question: 'What is the difference between reach and impressions, and when does each matter?',
              sampleAnswer:
                'Reach counts unique accounts seeing a post; impressions count total views including repeats. Reach measures audience expansion and discovery, while high impressions relative to reach indicate frequency—useful when reinforcing a promo or educational message to warm audiences.',
            },
          ],
          faqs: [
            {
              question: 'Is organic Facebook marketing still worth doing for small businesses?',
              answer:
                'Yes—especially for local businesses, clinics, restaurants, and service providers. While static Page posts get low organic reach, combining active reviews, Messenger inquiry handling, local Facebook Groups, and Facebook Events consistently generates high-trust leads.',
            },
            {
              question: 'Should a brand switch its Instagram account to Business or Creator?',
              answer:
                'Business accounts are ideal for local stores and ecommerce brands needing contact buttons, Meta Ads integration, and scheduling tools. Creator accounts suit educators, influencers, and personal brands needing fuller trending audio access and flexible DM filters.',
            },
          ],
          lessonSummary:
            'Effective social media marketing starts with choosing the right battlegrounds. Match platform psychology to buyer intent, balance content across Discovery/Nurture/Conversion/Retention, maximize Facebook through community and messaging, and build Instagram as a complete discovery-to-DM funnel.',
          quickFormulas: [
            {
              name: 'Engagement Rate by Reach (ERR)',
              formula: '(Likes + Comments + Shares + Saves) ÷ Reach × 100',
              note: 'Most accurate metric for comparing individual posts regardless of follower count.',
            },
            {
              name: 'Profile Conversion Rate',
              formula: 'New Follows ÷ Profile Visits × 100',
              note: 'Healthy benchmark is often 5%–15%; low rates indicate weak bio positioning or grid cohesion.',
            },
          ],
          qaItems: buildSixCategoryQA('m5-c1-l1', 'social-foundations', {
            basic: {
              q: 'What are the four core strategic roles of organic social media content?',
              a: 'Discovery, Nurture, Conversion, and Retention.',
              ex: 'A sustainable content mix moves strangers from first impression to trust, action, and repeat loyalty instead of only pushing sales ads.',
              rw: 'A coffee roaster uses Reels to reach strangers (Discovery), brew tips to build authority (Nurture), Story offers for orders (Conversion), and reposting customer mugs for loyalty (Retention).',
              why: 'Algorithms punish purely promotional feeds, whereas balanced funnels build both reach and revenue.',
            },
            intermediate: {
              q: 'Why do Instagram feed posts perform better at 1080×1350 px (4:5) than 1080×1080 px (1:1)?',
              a: 'A 4:5 vertical image occupies significantly more mobile screen real estate than a square.',
              ex: 'Taking up more vertical space reduces distraction from competing posts above and below in the feed, slowing the scroll and improving dwell time.',
              rw: 'Switching product carousels from square to 4:5 often lifts swipe-through and save rates without changing the copy.',
              why: 'Higher vertical pixel real estate directly increases visual dominance on mobile-first feeds.',
            },
            advanced: {
              q: 'How should a marketer handle dark social attribution when Instagram DMs and WhatsApp shares drive undocumented sales?',
              a: 'Combine UTM-tagged bio links, unique DM keyword promo codes, and post-purchase "How did you hear about us?" survey fields.',
              ex: 'GA4 frequently misattributes dark social visits as Direct traffic. Adding self-reported attribution captures the true discovery source.',
              rw: 'An online coaching brand saw "Direct" traffic spike 40%; a checkout dropdown revealed 62% actually came from a friend sharing their Instagram Reel on WhatsApp.',
              why: 'Last-click analytics alone systematically undervalues organic social sharing.',
            },
            scenario: {
              q: 'A local dental clinic wants to post 3 times a day on Instagram, Facebook, LinkedIn, YouTube, and Pinterest with just 1 intern. What do you recommend?',
              a: 'Consolidate to Instagram (primary) + Facebook (secondary) + local Groups, posting 3–4 quality assets per week with daily Stories.',
              ex: 'Spread-thin multi-platform publishing ruins visual quality, slows response times, and burns out small teams without hitting critical mass on any algorithm.',
              rw: 'Focusing the intern on 3 weekly local Reels, 1 carousel, and Facebook Group Q&A doubled booked consultations within 60 days.',
              why: 'Depth and consistency on 1–2 high-fit channels always beat thin presence on five.',
            },
            interview: {
              q: 'Why is "Shares per Reach" often more valuable than raw "Like count" for top-of-funnel growth?',
              a: 'Shares push content beyond existing followers into private DMs and Stories, signaling strong resonance to the ranking algorithm.',
              ex: 'Likes are low-friction passive approval, while sharing attaches the viewer’s own reputation to the content—a much stronger quality signal.',
              rw: 'A relatable "3 espresso mistakes ruining your morning cup" Reel earned 4× fewer likes than a latte photo but 12× more shares and 5× more non-follower reach.',
              why: 'Shares create organic network multipliers and unlock algorithmic distribution.',
            },
            faq: {
              q: 'Can you include clickable website links inside Instagram feed captions?',
              a: 'No. Instagram feed and Reel captions do not support clickable hyperlinks; direct users to your bio link, Story link sticker, or DM automation.',
              ex: 'Putting raw URLs in captions creates friction because viewers cannot tap them and rarely copy them manually.',
              rw: 'Instead of pasting "https://brand.com/offer", write "Comment GUIDE and we will DM you the link" or "Tap the link in our bio."',
              why: 'Removing friction from the CTA path dramatically increases link clicks.',
            },
          }),
        }),
      ],
    },

    // =========================================================================
    // CHAPTER 2
    // =========================================================================
    {
      id: 'm5-c2',
      moduleId: 'mod-5',
      number: 2,
      title: 'YouTube, LinkedIn & Pinterest Marketing',
      description:
        'Expand beyond Meta platforms by mastering video search and retention on YouTube, B2B authority and pipeline building on LinkedIn, and visual search discovery on Pinterest.',
      estimatedHours: 2,
      topicsCovered: [
        'YouTube Marketing',
        'LinkedIn Marketing',
        'Pinterest Marketing Fundamentals',
      ],
      lessons: [
        buildLesson({
          id: 'm5-c2-l1',
          moduleId: 'mod-5',
          chapterId: 'm5-c2',
          title: 'YouTube, LinkedIn & Pinterest Marketing Playbooks',
          durationMinutes: 55,
          level: 'beginner',
          introduction:
            'Instagram and Facebook excel at interruption-based discovery, but some of the highest-intent buyers live on YouTube (actively searching how to solve problems), LinkedIn (evaluating B2B vendors and career expertise), and Pinterest (planning purchases weeks in advance). In this chapter, you will learn how to build evergreen traffic engines on all three platforms.',
          learningObjectives: [
            'Optimize YouTube videos and Shorts around CTR (title + thumbnail), search keywords, and audience retention.',
            'Design a B2B LinkedIn content system combining founder personal profiles, Company Pages, and document carousels.',
            'Build SEO-friendly Pinterest Boards and Pins that drive compounding outbound website clicks for months.',
            'Repurpose one long-form YouTube or article asset into LinkedIn carousels, Shorts, and Pinterest Pins.',
          ],
          meaningAndDefinition:
            'Search-and-Intent Social Platforms are ecosystems where content lifespan extends from days to months or years—driven by search queries, topical authority, and professional or planning intent rather than purely chronological scrolling.',
          detailedExplanation: [
            '1. YouTube Marketing (Long-Form + Shorts): YouTube is the world’s second-largest search engine and the strongest platform for high-trust education. Every successful video depends on two core levers: Packaging (Title + Thumbnail driving Click-Through Rate, ideally 4%–10% for broad topics) and Retention (hook in the first 15–30 seconds + pattern interrupts every 30–60 seconds keeping Average Percentage Viewed high). Long-form videos answer high-intent searches ("how to choose CRM software"), build deep trust, and generate evergreen leads years later. YouTube Shorts (<60s vertical) widen top-of-funnel channel discovery and can bridge viewers to a related long-form video via the Related Video link.',
            '2. LinkedIn Marketing (B2B Authority & Demand): LinkedIn favors personal voices far more than corporate logos. High-performing B2B brands pair an optimized Company Page (credibility, employee hub, jobs, newsletters) with active founder and team personal profiles publishing thought leadership, contrarian industry insights, teardown case studies, and PDF Document Carousels (swipeable slide decks that drive high dwell time). Avoid dropping outbound links directly in every post body when testing reach—deliver full value natively, place resources thoughtfully in a follow-up link or Featured section, and reply to thoughtful comments within the first 2 hours.',
            '3. Pinterest Marketing Fundamentals (Visual Search Engine): Users visit Pinterest with planning intent—decorating a living room, designing a wedding, finding outfit ideas, or saving recipes. That means Pinterest behaves more like Google Images than Instagram. Success requires keyword-rich Board titles/descriptions, crisp vertical Pins (2:3 ratio, 1000×1500 px) with bold readable text overlays, clear destination URLs linked to useful blog posts or product pages, and consistent fresh Pin designs pointing to your core evergreen URLs. Unlike an Instagram post that peaks in 48 hours, a well-optimized Pin often drives outbound clicks 6–12 months after publishing.',
          ],
          importantTerminology: [
            {
              term: 'Thumbnail CTR (YouTube)',
              definition: 'The percentage of users who click a video after seeing its thumbnail and title impression on YouTube.',
              example: '65 clicks from 1,000 impressions equals a 6.5% Thumbnail CTR.',
            },
            {
              term: 'Average View Duration (AVD)',
              definition: 'The average length of time viewers watch a video before clicking away, heavily weighted by YouTube’s recommendation engine.',
              example: 'An 8-minute tutorial with a 4:20 AVD (54% retention) typically outperforms a 12-minute video with 2:00 AVD.',
            },
            {
              term: 'LinkedIn Document Carousel',
              definition: 'A multi-page PDF uploaded directly to LinkedIn that users swipe through inline without leaving the feed.',
              example: 'A 7-slide PDF titled "How We Cut SaaS Churn by 22% in 90 Days" earning strong dwell time and saves.',
            },
            {
              term: 'Dwell Time',
              definition: 'How long a user pauses on, reads, or swipes through a post—a major ranking factor on LinkedIn and other feeds.',
              example: 'Carousels and structured storytelling posts naturally extend dwell time.',
            },
            {
              term: 'Fresh Pin (Pinterest)',
              definition: 'An image or video Pin creative Pinterest has not seen before, even if it links to an existing blog post or product URL.',
              example: 'Designing 3 different 1000×1500 px cover designs linking to the same "Small Balcony Garden Guide."',
            },
          ],
          howItWorks: [
            'YouTube Workflow: Research buyer search queries -> Draft packaging (title + thumbnail) BEFORE filming -> Script strong 15s hook -> Deliver tight chapters -> Link end screen to next relevant video.',
            'LinkedIn Workflow: Optimize founder Headline + Featured CTA -> Post 3×/week rotating Story, Tactical How-To PDF, and Case Study Proof -> Comment meaningfully on 10 ICP/prospect posts daily.',
            'Pinterest Workflow: Verify website domain -> Build 8–12 keyword-targeted Boards -> Design 2:3 vertical Pins in Canva with high-contrast hook text -> Link each Pin to a fast, mobile-ready landing page.',
          ],
          whyBusinessesUseIt: [
            'Longer content shelf life: YouTube videos and Pinterest Pins compound traffic for months or years.',
            'LinkedIn unlocks direct access to decision-makers (Founders, CMOs, HR Heads) without cold-calling.',
            'High buyer intent reduces ad spend needed to educate skeptical prospects.',
            'Strong cross-channel SEO lift—YouTube videos frequently rank directly inside Google Search results.',
          ],
          typesAndCategories: [
            {
              name: 'YouTube Video Archetypes',
              description: 'How-to tutorials (search), product comparisons (BOFU intent), case study breakdowns (authority), and Shorts (discovery).',
              example: '"Mailchimp vs. Klaviyo for Beginners (2025 Honest Test)" capturing bottom-of-funnel buyers.',
            },
            {
              name: 'LinkedIn Content Formats',
              description: 'Text hook + spacing posts, PDF document carousels, short native videos, polls, newsletters, and Company Page spotlights.',
              example: 'A SaaS founder sharing a 1-page hiring scorecard PDF followed by a subtle soft CTA in the Featured link.',
            },
            {
              name: 'Pinterest Pin Formats',
              description: 'Standard Static Pins (best for outbound clicks), Video Pins (eye-catching motion), and Product/Rich Pins synced to ecommerce.',
              example: 'A pottery store posting a 1000×1500 px Pin titled "Minimalist Ceramic Table Setting Ideas" linking to the dinnerware collection.',
            },
          ],
          realWorldExamples: [
            {
              brandOrScenario: 'FlowDesk CRM (Simulated B2B SaaS)',
              context: 'Needed qualified demo bookings from sales managers without inflating Google Ads CPCs.',
              outcome: 'Published 3 weekly LinkedIn posts from the Head of Growth (including 1 PDF teardown/week) plus 2 monthly YouTube comparison videos. Drove 18 organic demo requests in 60 days.',
              isSimulated: true,
            },
            {
              brandOrScenario: 'KalaCraft Pottery (Simulated Home Decor Brand)',
              context: 'Struggled to sustain blog and product page traffic from Instagram alone.',
              outcome: 'Created 10 keyword-optimized Pinterest Boards and 40 Fresh Pins linking to styling guides and product pages. By month 4, Pinterest accounted for 28% of organic social referral traffic.',
              isSimulated: true,
            },
            {
              brandOrScenario: 'Ahrefs (Global B2B Brand Observation)',
              context: 'SEO SaaS competing in a technical, skeptical software market.',
              outcome: 'Built a practical, no-fluff YouTube tutorial library centered on real SEO workflows featuring their tool organically, turning YouTube into a massive customer acquisition engine.',
            },
          ],
          professionalUseCases: [
            'Launching a B2B founder-led LinkedIn thought leadership program for an agency or SaaS client.',
            'Turning a company’s customer FAQs into a ranked YouTube tutorial playlist that cuts support tickets.',
            'Setting up Pinterest Rich Pins for a Shopify fashion, decor, or food brand targeting Q4 gift traffic.',
            'Building a hub-and-spoke repurposing workflow centered on 1 weekly YouTube video.',
          ],
          toolsRequired: [
            { name: 'YouTube Studio', cost: 'Free', purpose: 'Upload videos/Shorts, add chapters/cards/end screens, test titles, and analyze CTR and retention graphs.' },
            { name: 'LinkedIn', cost: 'Freemium', purpose: 'Optimize profiles/Company Pages, upload PDF carousels, track post impressions, and engage ICP accounts.' },
            { name: 'Canva', cost: 'Freemium', purpose: 'Create 1280×720 YouTube thumbnails, LinkedIn PDF carousels (1080×1350), and 1000×1500 Pinterest Pins.' },
          ],
          toolTutorials: [
            {
              toolName: 'YouTube Studio',
              costType: 'Free',
              requiresLiveAccount: false,
              steps: [
                'Open studio.youtube.com > "Content" > click "Create" > "Upload videos".',
                'Enter a keyword-forward, curiosity-driven Title (under 60 characters so it does not truncate on mobile).',
                'Write the first 2 lines of the Description with primary keywords and your top lead-magnet or product URL.',
                'Add timestamped Chapters starting at `0:00 Intro` to help viewers jump and qualify for Google Key Moments.',
                'Upload a custom 1280×720 thumbnail with 3–4 words max, strong contrast, and one clear visual focal point.',
                'After 7 days, open Analytics > "Engagement" > "Key moments for audience retention" to spot exactly where viewers dropped off.',
              ],
              outputPreview: 'Published video with chapters, end screen, custom thumbnail, and retention diagnostic curve.',
            },
            {
              toolName: 'LinkedIn',
              costType: 'Freemium',
              requiresLiveAccount: false,
              steps: [
                'Switch to your personal profile or Company Page admin view and click "Start a post".',
                'Select "Add a document" to upload a 5–8 slide PDF created in Canva (1080×1350 portrait ratio for mobile legibility).',
                'Give the PDF a punchy Document Title (it appears cleanly above the slide frame).',
                'Write a 2-line opening hook above the "…see more" fold explaining the tangible payoff of swiping.',
                'Add a conversational closing question to spark comments and engage replies during the first 2 hours.',
              ],
              outputPreview: 'Swipeable LinkedIn PDF carousel with optimized hook, clear slide hierarchy, and conversation CTA.',
            },
          ],
          practicalDemonstration: {
            title: 'Multi-Platform Repurposing Blueprint (1 Video -> 3 Search/Authority Assets)',
            scenario: 'Bean & Sprout Roasters records one 7-minute YouTube video: "French Press vs. Pour-Over: Which Brew Method Fits Your Morning?"',
            steps: [
              'YouTube Long-Form: Optimize title ("French Press vs Pour-Over: Taste, Speed & Cost Tested"), custom split-screen thumbnail, 5 chapters, and pinned comment linking to the starter bean pack.',
              'YouTube Shorts (2 clips): Extract two 45-second moments ("Biggest French Press Mistake" and "30-Second Pour-Over Hack") and attach the Related Video link back to the full comparison.',
              'LinkedIn (Corporate Coffee Angle): Repurpose the brew-cost comparison into a 6-slide PDF carousel for founders titled "What Upgrading Office Coffee Really Costs Per Employee."',
              'Pinterest (3 Fresh Pins): Design three 1000×1500 px infographic Pins ("French Press Grind Size Cheat Sheet", "Pour-Over Ratio Guide", "Home Café Comparison Chart") linking to the accompanying blog guide.',
            ],
            sampleOutput:
              '1 Core Recording (7 min)\n├── 1 YouTube Long-Form Video (evergreen search asset)\n├── 2 YouTube Shorts (top-of-funnel discovery)\n├── 1 LinkedIn PDF Carousel (B2B office-coffee authority)\n└── 3 Pinterest Infographic Pins (long-tail outbound traffic)',
            note: 'Simulated repurposing plan demonstrating leverage across platforms.',
          },
          handsOnAssignment: {
            title: 'Design a Cross-Platform Packaging Pack (YouTube + LinkedIn + Pinterest)',
            instructions: [
              'Choose one educational topic relevant to your target brand.',
              'Write 3 YouTube video title options (<60 chars) and sketch/design 1 custom 1280×720 thumbnail concept.',
              'Draft a 6-slide LinkedIn PDF carousel outline (Slide 1 hook through Slide 6 CTA) plus the 2-line post caption.',
              'Write 2 Pinterest Pin SEO titles, keyword-rich descriptions (200 chars), and Board names for the same topic.',
            ],
            deliverable: '3-section Cross-Platform Packaging Doc (or Canva multi-page link) covering YouTube, LinkedIn, and Pinterest.',
            estimatedMinutes: 35,
          },
          expectedPracticalOutput:
            'A reusable packaging pack showing how a single core idea adapts natively to YouTube search/CTR, LinkedIn B2B authority, and Pinterest visual SEO.',
          commonMistakes: [
            'Filming an entire YouTube video before checking whether the topic has search demand or an enticing thumbnail idea.',
            'Posting identical corporate press releases on LinkedIn Company Pages without founder/human perspective.',
            'Uploading horizontal 16:9 graphics to Pinterest where vertical 2:3 Pins dominate feed height and click rate.',
            'Stuffing Pinterest descriptions with spammy hashtag lists instead of natural buyer search keywords.',
          ],
          bestPractices: [
            'Design the YouTube thumbnail and title first—packaging determines whether anyone even sees your great editing.',
            'Keep LinkedIn text paragraphs short (1–2 lines) with clean white space for fast mobile scanning.',
            'Start every Pinterest Pin publishing cadence 45–60 days before seasonal peaks (e.g., holiday gifting in October).',
            'Review YouTube Studio’s retention graph after every upload to cut slow intros in your next video.',
          ],
          interviewQuestions: [
            {
              question: 'If a YouTube video has low views, how do you diagnose whether the issue is packaging or content quality?',
              sampleAnswer:
                'I check Impressions, Thumbnail CTR, and Average Percentage Viewed (retention) inside YouTube Studio. Low impressions point to weak topic demand/SEO; high impressions with low CTR (<3%–4%) point to weak title/thumbnail packaging; strong CTR with sharp early drop-off indicates a slow intro or mismatch between thumbnail promise and content delivery.',
            },
            {
              question: 'Why do personal founder profiles typically outperform Company Pages organically on LinkedIn?',
              sampleAnswer:
                'People follow and trust humans more readily than corporate logos, and LinkedIn’s feed actively favors authentic conversations among individuals. The best strategy uses founder/team profiles for reach and trust while treating the Company Page as a credibility hub and retargeting/hiring anchor.',
            },
          ],
          faqs: [
            {
              question: 'Does Pinterest work for B2B businesses or only lifestyle/ecommerce brands?',
              answer:
                'It is strongest for visual B2C niches (decor, fashion, food, wellness, events, DIY), but B2B niches with visual templates—such as Notion planners, branding agencies, SaaS infographics, and printable checklists—also capture steady organic clicks.',
            },
            {
              question: 'How long should a YouTube video be for marketing?',
              answer:
                'As long as it takes to fully answer the viewer’s question with zero fluff. For tutorials and product comparisons, 6–12 minutes balances depth and retention well; quick single-tip answers perform great as sub-60s Shorts.',
            },
          ],
          lessonSummary:
            'YouTube, LinkedIn, and Pinterest turn social content into compounding discovery assets. Nail packaging and retention on YouTube, combine human voices with PDF carousels on LinkedIn, and treat Pinterest as a vertical visual search engine driving outbound clicks for months.',
          quickFormulas: [
            {
              name: 'YouTube Packaging Score Check',
              formula: 'Thumbnail CTR (%) × Average View Duration (min)',
              note: 'Optimizing BOTH clickability and watch time signals YouTube to push the video to broader home feeds.',
            },
          ],
          qaItems: buildSixCategoryQA('m5-c2-l1', 'yt-li-pin', {
            basic: {
              q: 'What is the recommended aspect ratio for a standard Pinterest Pin?',
              a: '2:3 vertical (1000×1500 pixels).',
              ex: 'Vertical 2:3 Pins fill more vertical screen height on Pinterest’s masonry grid without getting cropped.',
              rw: 'An ecommerce kitchenware brand replaced 1:1 product photos with 1000×1500 px text-overlay Pins and saw outbound click-through rate double.',
              why: 'Pinterest’s visual layout explicitly rewards crisp 2:3 vertical creatives.',
            },
            intermediate: {
              q: 'How do YouTube Shorts and long-form videos complement each other inside a single channel?',
              a: 'Shorts maximize fast non-subscriber discovery, while long-form videos deepen trust, watch time, and high-intent conversions.',
              ex: 'Using YouTube Studio’s "Related Video" link bridges short-form viewers directly into deeper tutorials where buying decisions happen.',
              rw: 'A SaaS channel published 45-second spreadsheet tip Shorts linking to a 10-minute automation tutorial, lifting full-video traffic by 26%.',
              why: 'Combining both formats creates a full-funnel video ecosystem on one channel.',
            },
            advanced: {
              q: 'Why do LinkedIn PDF document carousels often outperform single external-link posts in organic reach?',
              a: 'They keep users on LinkedIn longer (higher dwell time) and invite repeated slide-swipe interactions without triggering outbound-link friction.',
              ex: 'Algorithms reward formats that retain session time on-platform and generate saves/shares.',
              rw: 'A B2B consulting firm converted a blog post into an 8-slide PDF summary and saw 3.8× more impressions and 4× more comments than posting the blog URL alone.',
              why: 'On-platform value consumption creates stronger algorithmic ranking signals than immediate exit clicks.',
            },
            scenario: {
              q: 'Your client’s YouTube video has 22,000 impressions, a 2.1% CTR, and a solid 58% retention rate. What should you fix first?',
              a: 'Update the thumbnail and title (packaging) without re-filming the video.',
              ex: 'High retention proves viewers genuinely enjoy the video once inside; the bottleneck is getting them to click in the first place.',
              rw: 'Simplifying a cluttered thumbnail from 12 words to 3 bold words and adding a curiosity-gap title raised CTR from 2.1% to 5.9% within 10 days.',
              why: 'YouTube impressions + retention diagnose packaging vs. content independently.',
            },
            interview: {
              q: 'How is Pinterest fundamentally different from Instagram for content marketers?',
              a: 'Pinterest is a visual planning search engine driven by evergreen keywords and outbound links, while Instagram is an engagement-driven social feed built around short-lived community updates and DMs.',
              ex: 'Instagram posts typically generate most traffic within 24–72 hours; Pinterest Pins can steadily drive website clicks for 6–12+ months.',
              rw: 'A home-decor brand plans Instagram around weekly behind-the-scenes Stories and Reels, while scheduling seasonal Pinterest Pins 60 days ahead of holidays.',
              why: 'User intent dictates both creative lifecycle and SEO keyword strategy.',
            },
            faq: {
              q: 'Should you delete a poorly performing YouTube video and re-upload it?',
              a: 'Rarely. Instead, test a new title and thumbnail first, wait 1–2 weeks to compare CTR, and review the retention curve to improve your next video.',
              ex: 'Deleting videos wipes accumulated watch history signals and can confuse returning subscribers; re-packaging lets you test hypotheses cleanly.',
              rw: 'Creators routinely revive older tutorial videos simply by refreshing outdated year labels and high-contrast thumbnails.',
              why: 'Iterative packaging optimization preserves channel data and saves production effort.',
            },
          }),
        }),
      ],
    },

    // =========================================================================
    // CHAPTER 3
    // =========================================================================
    {
      id: 'm5-c3',
      moduleId: 'mod-5',
      number: 3,
      title: 'Audience Research, Branding & Profile Setup',
      description:
        'Turn casual profile visitors into followers and leads by conducting deep social audience research, setting up fully optimized business profiles, and building a cohesive visual and verbal brand kit.',
      estimatedHours: 2,
      topicsCovered: [
        'Audience Research for Social Media',
        'Social Media Business Profile Setup',
        'Social Media Branding',
      ],
      lessons: [
        buildLesson({
          id: 'm5-c3-l1',
          moduleId: 'mod-5',
          chapterId: 'm5-c3',
          title: 'Social Audience Research, Profile Optimization & Brand Systems',
          durationMinutes: 50,
          level: 'beginner',
          introduction:
            'Even a viral Reel fails to grow your business if viewers click your profile and feel confused about who you help, what you sell, or why they should follow you. Before designing a single post, professional marketers do two things rigorously: mine real audience language through research, and engineer high-converting branded profiles that look unmistakable in a crowded feed.',
          learningObjectives: [
            'Conduct voice-of-customer social audience research using comments, reviews, Reddit/Quora, and competitor audits.',
            'Build an actionable Social Buyer Persona focused on scroll triggers, objections, and saved-content habits.',
            'Optimize every conversion element of a business profile: handle, searchable name field, 3-line value bio, highlights, pinned posts, and CTA links.',
            'Establish a cohesive Canva social brand kit covering colors, typography, visual templates, and tone of voice.',
          ],
          meaningAndDefinition:
            'Social Media Branding is the consistent visual, verbal, and experiential identity a business projects across social touchpoints—making content instantly recognizable before a viewer even reads the username.',
          detailedExplanation: [
            '1. Audience Research Beyond Age & City: Demographic bullets ("women 25–35 in urban areas") rarely write great hooks. Great social marketers collect psychographic and behavioral insights: What frustrates them daily? What myths do they believe? What exact words do they use when venting in comments or product reviews? What content do they save for later or send to a partner/colleague? Mine Instagram competitor comment sections, YouTube comments, Amazon/Google reviews, Facebook Groups, and Reddit threads to build a living "Voice-of-Customer (VoC) Hook Bank."',
            '2. Social Media Business Profile Setup (The 3-Second Test): A first-time visitor decides whether to follow or bounce within 3 seconds. Every business profile needs: (a) A clean, memorable Handle matching your brand name across platforms; (b) A Keyword-Optimized Name Field (e.g., "Bean & Sprout | Specialty Coffee" instead of repeating just the brand name—this ranks inside Instagram, LinkedIn, and YouTube search); (c) A high-contrast Profile Photo (crisp logo for brands, friendly clear headshot for founders); (d) A 3-Line Value Bio answering Who you help + Outcome/Offer + Social Proof + CTA; (e) Strategic Highlights/Featured sections acting as quick navigation (Start Here, Menu/Pricing, Reviews, FAQs); (f) Three Pinned Posts answering: What do you do? Why trust you? How do I start?',
            '3. Social Media Branding (Consistency Builds Trust): You do not need a fortune to look premium. Define a tight 4-color palette (1 dominant brand color, 1 secondary, 1 high-contrast accent, 1 clean neutral background), 2 readable fonts (1 bold headline display font + 1 clean sans-serif body font), a repeatable set of 4–6 Canva templates (educational carousel, quote/proof card, Reel cover, promo card), and a 3-adjective Brand Voice Matrix (e.g., "Warm, Practical, Unpretentious — never robotic or preachy").',
          ],
          importantTerminology: [
            {
              term: 'Voice of Customer (VoC)',
              definition: 'The exact phrases, questions, complaints, and desires spoken by real target customers in reviews, DMs, and comment threads.',
              example: 'Using "bitter burnt taste in my morning cup" in a Reel hook instead of generic "suboptimal coffee quality."',
            },
            {
              term: 'Searchable Name Field',
              definition: 'The bold display name line on social profiles (distinct from the @handle) indexed heavily by platform search engines.',
              example: '"Aria Patel | B2B SaaS Copywriter" ranks when prospects search "SaaS Copywriter."',
            },
            {
              term: 'Profile Visit-to-Follow Rate',
              definition: 'Percentage of unique profile visitors who tap Follow, measuring how convincingly your bio, pinned posts, and visual grid convert interest.',
              example: '110 new follows from 1,000 profile visits equals an 11% conversion rate.',
            },
            {
              term: 'Pinned Anchor Posts',
              definition: 'The 3 posts pinned at the top of an Instagram grid or featured on LinkedIn/X that introduce the brand, prove credibility, and present an offer.',
              example: 'Pin 1: Brand story | Pin 2: Customer reviews/results | Pin 3: Best-selling offer/How to order.',
            },
            {
              term: 'Brand Voice Matrix',
              definition: 'A compact guide defining how a brand sounds ("We are X, not Y") so captions, DMs, and replies stay cohesive across team members.',
              example: 'We are encouraging and concise—never condescending or jargon-heavy.',
            },
          ],
          howItWorks: [
            'Step 1 — Collect 30+ VoC Quotes: Scan competitor comments, Google reviews, and Facebook Groups to list real questions and pain points.',
            'Step 2 — Draft Your 3-Part Bio: Line 1 (Who + What result), Line 2 (Differentiator or proof), Line 3 (Single clear CTA pointing to link/DM).',
            'Step 3 — Design Brand Kit in Canva: Lock exact hex codes, fonts, logo lockups, and 5 reusable layout templates.',
            'Step 4 — Configure Navigation Assets: Add Story Highlights (4–6 max), contact/location buttons, link-in-bio page, and 3 pinned anchor posts.',
            'Step 5 — Run the 3-Second Stranger Test: Show a friend your profile mockup for 3 seconds and ask what the business sells and who it helps.',
          ],
          whyBusinessesUseIt: [
            'Instantly increases follower conversion rate from every viral post or ad click.',
            'Makes content production 3× faster because designers reuse locked brand templates instead of starting blank.',
            'Signals legitimacy and price justification—polished branding reduces skepticism for higher-ticket offers.',
            'Captures passive in-app search traffic via keyword-rich profile names and bios.',
          ],
          typesAndCategories: [
            {
              name: 'Local Business Profile Setup',
              description: 'Prioritizes city/neighborhood keyword, operating hours, WhatsApp/Call button, Google Maps address, Menu/Services Highlights.',
              example: 'A physiotherapy clinic adding "Austin Sports Physio" in the Name field and a one-tap Book Assessment link.',
            },
            {
              name: 'Ecommerce / D2C Profile Setup',
              description: 'Prioritizes hero product value proposition, shipping/review proof, Shop/Bestsellers Highlights, and bundle/discount link.',
              example: 'Bean & Sprout displaying "Small-Batch Coffee Roasted Mondays | Free US Shipping $40+ | Take the 30s Bean Quiz ↓".',
            },
            {
              name: 'Personal Brand / B2B Founder Setup',
              description: 'Prioritizes clear headshot, niche authority banner (LinkedIn), Featured lead magnet/case study, and relatable tone.',
              example: 'A fractional CFO featuring a 1-page "Cash Flow Checklist" and calendar link directly beneath their LinkedIn About summary.',
            },
          ],
          realWorldExamples: [
            {
              brandOrScenario: 'Bean & Sprout Roasters Profile Makeover (Simulated)',
              context: 'Original bio read "Coffee lovers ☕ | Est. 2021 | Quality beans" with mismatched Canva fonts and zero Highlights.',
              outcome: 'Updated Name field to "Bean & Sprout | Specialty Coffee", added 3-line value bio with quiz link, unified warm-cream/espresso/pink palette, and pinned 3 anchor posts. Profile-to-follow rate rose from 4.2% to 11.4%.',
              isSimulated: true,
            },
            {
              brandOrScenario: 'PeakFit Studio Bio & Highlights Optimization (Simulated)',
              context: 'Local gym getting Reel views from city residents but few trial-class inquiries.',
              outcome: 'Added neighborhood name ("Brooklyn"), "First Class Free" CTA, transparent Pricing Highlight, and Member Results Pin—tripling DM trial requests in 3 weeks.',
              isSimulated: true,
            },
          ],
          professionalUseCases: [
            'Executing a Day-1 Client Onboarding Profile Audit before kicking off a monthly retainer.',
            'Building a shareable Brand Guidelines & Canva Template Kit handed over to junior designers.',
            'Standardizing multi-location franchise social handles, cover banners, and bios.',
          ],
          toolsRequired: [
            { name: 'Canva', cost: 'Freemium', purpose: 'Store brand colors/fonts, design profile avatars, LinkedIn/Facebook banners, Highlight covers, and reusable post templates.' },
            { name: 'Meta Business Suite', cost: 'Free', purpose: 'Configure business contact buttons, hours, website links, Instagram bio sync, and automated greeting messages.' },
            { name: 'LinkedIn', cost: 'Freemium', purpose: 'Optimize headline, banner, About story, Featured CTA cards, and Company Page tagline.' },
          ],
          toolTutorials: [
            {
              toolName: 'Canva',
              costType: 'Freemium',
              requiresLiveAccount: false,
              steps: [
                'Open Canva and go to "Brand" (or create a dedicated "Brand Kit Reference" canvas on the free tier).',
                'Define 4 hex codes: Primary (dominant), Secondary (support), Accent (buttons/highlights), and Neutral (clean readability background).',
                'Pick 2 Google/Canva fonts: 1 bold Display font for headlines and 1 clean Sans-serif for body text (minimum 28–32 pt on 1080px slides).',
                'Create a folder containing 5 master templates: Carousel Cover, Carousel Interior, Single Tip Post, Testimonial Proof Card, and Reel Cover (9:16 with centered 4:5 safe zone).',
                'Export a clean Profile Avatar (1080×1080 px, keep logo inside the center circle safe area) and Highlight Icons using matching line weights.',
              ],
              outputPreview: 'Reusable 5-template social design system + brand hex/font cheat sheet + circle-safe profile avatar.',
            },
            {
              toolName: 'Meta Business Suite',
              costType: 'Free',
              requiresLiveAccount: false,
              steps: [
                'Navigate to "Settings" > "Business assets" and verify your Page category, address, hours, phone/WhatsApp, and website URL.',
                'Add a crisp Facebook cover image (keep key text centered so mobile cropping never cuts off words).',
                'Configure your Page Action Button (e.g., "Send Message", "Book Now", or "Learn More") aligned to your main sales goal.',
                'Open "Inbox" > "Automations" and turn on a friendly Instant Reply + 3 Frequently Asked Questions (Pricing, Hours/Location, How to Order).',
              ],
              outputPreview: 'Verified Facebook & Instagram business settings with instant DM FAQs active.',
            },
          ],
          practicalDemonstration: {
            title: '3-Line Bio & Voice Transformation',
            scenario: 'Rewriting a weak generic bio for Bean & Sprout Roasters using VoC research from 25 customer reviews praising "low bitterness" and "fresh roast dates."',
            steps: [
              'Audit old bio: "Specialty coffee for true lovers ☕ DM for orders." (Problem: vague, no differentiator, no proof, no keyword).',
              'Draft Searchable Name: "Bean & Sprout | Fresh Roasted Coffee".',
              'Line 1 (Value + Pain Solved): "Smooth, zero-bitterness coffee roasted every Monday."',
              'Line 2 (Proof/Location): "4,200+ home brewers • Café in East Austin."',
              'Line 3 (Single CTA): "Find your roast in 30 sec (15% off first bag) ↓"',
              'Pair with 4 Highlights: Start Here | Roast Guide | Café Menu | Reviews.',
            ],
            sampleOutput:
              'Handle: @beanandsproutcoffee\nName: Bean & Sprout | Fresh Roasted Coffee\nBio:\nSmooth, zero-bitterness coffee roasted every Monday.\n4,200+ home brewers • Café in East Austin.\nFind your roast in 30 sec (15% off first bag) ↓\nLink: beanandsprout.com/quiz',
            note: 'Simulated brand example ready for use inside Assignment 1.',
          },
          handsOnAssignment: {
            title: 'Complete a Social Audience VoC Sheet & Profile Blueprint',
            instructions: [
              'Research 10 real customer reviews or public forum comments in your target niche and extract 5 exact pain-point phrases.',
              'Build a 1-page Social Buyer Persona listing Top 3 Goals, Top 3 Objections, Preferred Platforms, and What Makes Them Hit Save.',
              'Write a complete optimized profile blueprint: Handle, Searchable Name, 3-Line Bio, CTA Link, 4 Highlight Titles, and 3 Pinned Post concepts.',
              'Document your Canva Brand Kit: 4 hex colors, 2 fonts, and 3 Brand Voice "We Are / We Are Not" rules.',
            ],
            deliverable: 'Audience Persona + Profile Setup Blueprint + Mini Brand Kit PDF/Doc.',
            estimatedMinutes: 40,
          },
          expectedPracticalOutput:
            'A client-ready profile optimization spec and repeatable visual/verbal brand identity system.',
          commonMistakes: [
            'Leaving the Name field identical to the @handle and wasting searchable keyword real estate.',
            'Using 6 different fonts and random stock colors that make the Instagram grid look unprofessional.',
            'Cramming hashtags and broken emojis into the bio instead of a crisp value statement and single CTA.',
            'Designing Reel covers where the headline sits too high/low and gets cropped in the 4:5 or 1:1 profile grid.',
          ],
          bestPractices: [
            'Keep critical text on Reel covers strictly inside the central 1080×1080/1080×1350 safe zone.',
            'Write bios for the reader ("You get..."), not as an internal mission statement ("We are passionate about...").',
            'Maintain a clean contrast ratio (dark text on light background or vice versa) so mobile viewers read effortlessly in sunlight.',
            'Audit profile links monthly on an actual smartphone to verify fast mobile load speed and zero dead links.',
          ],
          interviewQuestions: [
            {
              question: 'Walk me through the top elements you audit first on an underperforming business Instagram profile.',
              sampleAnswer:
                'I run a 3-second conversion audit: (1) Searchable Name field includes core niche keyword, (2) Profile photo is crisp and recognizable, (3) Bio clearly states who they help, differentiator, proof, and one CTA, (4) Link-in-bio loads quickly and matches current offers, (5) Story Highlights answer FAQs/pricing/reviews, and (6) The 3 pinned posts establish authority, proof, and conversion.',
            },
            {
              question: 'How do you perform quick social audience research without paying for expensive enterprise tools?',
              sampleAnswer:
                'I mine public Voice-of-Customer sources: 2-star to 4-star Amazon/Google reviews for objections, competitor Instagram/YouTube comment sections for unanswered questions, Reddit/Quora threads for authentic phrasing, and Facebook Group search bars for recurring struggles.',
            },
          ],
          faqs: [
            {
              question: 'How many Story Highlights should a business profile keep?',
              answer:
                '4 to 6 well-organized Highlights work best—enough to cover Start Here, Products/Services, Pricing/FAQ, Reviews, and Behind the Scenes without overwhelming mobile visitors into horizontal scrolling fatigue.',
            },
            {
              question: 'Should a brand use its logo or a founder’s face as the profile picture?',
              answer:
                'Registered businesses, restaurants, and ecommerce stores should use a clean, simplified logo mark. Consultants, coaches, creators, and B2B founders perform much better with a bright, clear headshot showing approachable eye contact.',
            },
          ],
          lessonSummary:
            'Strong audience research supplies the exact words that stop the scroll, while a branded, conversion-focused profile turns new attention into loyal followers and leads. Lock your VoC insights, 3-line bio, pinned posts, and Canva brand kit before scaling content production.',
          qaItems: buildSixCategoryQA('m5-c3-l1', 'audience-branding', {
            basic: {
              q: 'What is the purpose of the "Name" field on Instagram and LinkedIn business profiles?',
              a: 'It is searchable by platform algorithms and should pair your brand name with your core niche keyword or location.',
              ex: 'Instead of repeating "Bean & Sprout", using "Bean & Sprout | Specialty Coffee" captures high-intent searchers.',
              rw: 'An Austin bakery added "Austin Custom Cakes" to its Name field and started appearing #2 in local Instagram searches.',
              why: 'Platform search indexes the Name line more strongly than generic bio text.',
            },
            intermediate: {
              q: 'Why should Reel cover text sit strictly inside the center safe zone?',
              a: 'Reels display vertically at 9:16 in the Reels tab but crop down to 4:5 or 1:1 on the main profile grid.',
              ex: 'Text placed near the top or bottom edges gets sliced off on the profile page, creating a sloppy first impression.',
              rw: 'Keeping cover headlines inside the central 1080×1080 area keeps both the Reels feed and main grid clean and readable.',
              why: 'Designing for multi-surface crops protects visual branding consistently.',
            },
            advanced: {
              q: 'How does Voice-of-Customer (VoC) research improve social media conversion beyond demographic targeting?',
              a: 'VoC captures the exact emotional phrasing, objections, and trigger moments that cause buyers to stop scrolling and take action.',
              ex: 'Demographics tell you who someone is; VoC tells you what keeps them awake and what words earn instant trust.',
              rw: 'Replacing "High-quality ergonomic seating" with "Fix lower-back pain after 8-hour Zoom days" lifted Reel watch time and saves by 2.4×.',
              why: 'Mirroring the customer’s inner monologue reduces cognitive friction and boosts relevance.',
            },
            scenario: {
              q: 'A skincare client gets 15,000 profile visits/month from Reels but only 200 new follows (1.3% conversion). What is likely broken?',
              a: 'A disconnect between the viral Reel topic and the profile’s positioning, bio clarity, pinned posts, or visual cohesion.',
              ex: 'When conversion lags far below the 5%–15% benchmark, visitors are intrigued by one video but not convinced the profile consistently serves their problem.',
              rw: 'Refreshing the 3-line bio, pinning 3 skincare routine guides, and removing off-topic memes lifted conversion to 7.8%.',
              why: 'Profile optimization acts as the conversion bottleneck for all top-of-funnel reach.',
            },
            interview: {
              q: 'What makes a great 3-pinned-post strategy on Instagram?',
              a: 'Pin 1 introduces who you are and who you help (Brand Story), Pin 2 delivers undeniable proof (Case Study / Reviews), and Pin 3 presents your top value post or clear offer CTA.',
              ex: 'Together, these three posts answer the buyer’s core questions—Who are you? Can I trust you? How do I buy?—without making them scroll down.',
              rw: 'A fitness studio replaced 3 old holiday posts with Transformation Proof, Start-Here Tour, and Free Trial FAQ—doubling DM bookings.',
              why: 'Strategic pins convert passive curiosity into structured trust.',
            },
            faq: {
              q: 'Do I need Canva Pro to build a clean social media brand kit?',
              a: 'No. Canva’s free tier supports custom hex colors, strong free fonts, folders, and reusable layout templates—just save a master "Brand Kit" slide with your exact colors and fonts to copy into new designs.',
              ex: 'Consistency comes from disciplined reuse of 2 fonts and 4 colors, not expensive software.',
              rw: 'Thousands of agency portfolios launch client brand kits entirely inside Canva Free before upgrading for Background Remover or Magic Resize.',
              why: 'Design restraint outperforms expensive template libraries.',
            },
          }),
        }),
      ],
    },

    // =========================================================================
    // CHAPTER 4
    // =========================================================================
    {
      id: 'm5-c4',
      moduleId: 'mod-5',
      number: 4,
      title: 'Content Formats, Reels, Stories & Captions',
      description:
        'Master the creative building blocks of modern social media: choosing high-performing formats, scripting high-retention Reels/short-form videos, selling naturally through Stories, writing scroll-stopping captions, and applying smart hashtag/SEO strategies.',
      estimatedHours: 2.5,
      topicsCovered: [
        'Content Formats',
        'Reels & Short-Form Video',
        'Stories',
        'Captions',
        'Hashtag Research',
      ],
      lessons: [
        buildLesson({
          id: 'm5-c4-l1',
          moduleId: 'mod-5',
          chapterId: 'm5-c4',
          title: 'Content Formats, Reels, Stories, Captions & Hashtag Strategy',
          durationMinutes: 60,
          level: 'intermediate',
          introduction:
            'Strategy tells you where to show up; creative execution determines whether anyone stops scrolling. This chapter combines the five practical creative levers you will use every single week: matching content formats to goals, scripting viral-ready Reels, running daily Story sequences that sell without feeling pushy, writing magnetic captions, and building a clean hashtag + social SEO keyword stack.',
          learningObjectives: [
            'Match single graphics, carousels, Reels/Shorts, Lives, and Stories to specific funnel outcomes (reach, saves, shares, DMs).',
            'Script high-retention Reels using the Hook–Value–Pattern Interrupt–CTA framework in 15–60 seconds.',
            'Structure 3–5 frame daily Instagram Story sequences that build intimacy and drive link clicks or DM replies.',
            'Write persuasive captions using Hook, Body Clarity, Micro-Story, and a single frictionless CTA.',
            'Build a balanced 3-tier hashtag and social SEO keyword strategy that aids categorization without spam.',
          ],
          meaningAndDefinition:
            'Short-Form Video & Multi-Format Content Design is the practice of packaging one core brand message into platform-native creative structures (vertical video, swipeable carousels, ephemeral Stories, keyword-rich captions) tailored to mobile attention spans and user behavior.',
          detailedExplanation: [
            '1. Matching Content Formats to Metrics: Never pick a format randomly. Use Reels / Shorts / TikTok-style videos for non-follower reach and discovery. Use Educational Carousels (5–10 slides, 1080×1350 px) for saves, bookmarks, and deep authority. Use Single Memes/Relatable Graphics for quick shares and laughs. Use Social Proof Screenshots / Testimonials for bottom-of-funnel reassurance. Use Stories for warm community connection, polls, Q&As, and direct link/DM sales.',
            '2. Reels & Short-Form Video Mastery: The first 1.5–3 seconds determine 70% of a Reel’s success. Always layer a triple hook: Visual Hook (movement, unusual prop, text zoom), Spoken/Text Hook (bold promise, mistake callout, or curiosity gap), and Audio Hook (crisp voiceover or subtle trending music under voice at 5%–10% volume). Structure scripts cleanly: Hook (0–3s) -> Context/Setup (3–7s) -> Fast Value Beats with visual changes every 3–4s (7–35s) -> Loop or Single CTA (last 3s). Always burn clean high-contrast captions on-screen—many users watch muted in public.',
            '3. Stories Strategy (Where Trust Turns Into Cash): Stories live behind your avatar ring, so mostly warm followers see them. Avoid dumping 15 uncontextualized product flyers. Run intentional 3–5 frame arcs: Frame 1 Hook/Poll (easy low-friction tap), Frame 2 Relatable Problem/Behind-the-Scenes, Frame 3 Proof or Mini-Lesson, Frame 4 Clear Offer or CTA with Link Sticker or DM reply prompt. Use interactive stickers (Polls, Quizzes, Question Boxes, Sliders) early in the sequence because taps push your Story bubble back to the front of viewers’ trays.',
            '4. Captions That Read Like Humans: The first ~125 characters sit above the "...more" truncation on Instagram—make them a mini-headline that compels the tap. Structure the body with short 1–2 line paragraphs, numbered bullets for skimmability, natural social SEO keywords woven into sentences, and ONE specific CTA ("Comment BREW for our ratio card" or "Save this for your next grocery run" — never ask viewers to like, comment, share, save, AND click bio all at once).',
            '5. Hashtag Research & Social SEO: Hashtags no longer magically blast weak posts viral, but they still help platforms categorize niche content alongside on-screen text, spoken transcript, and caption keywords. Use a clean, focused stack of 3–8 highly relevant hashtags grouped into 3 tiers: Niche/Category (specific topic), Audience/Problem (who it helps), and Local/Branded (city or signature tag). Never copy-paste banned tags, spammy generic tags like `#love` or `#instagood`, or the exact same block verbatim on every single post.',
          ],
          importantTerminology: [
            {
              term: 'Triple Hook (Short-Form Video)',
              definition: 'Combining a Visual movement hook, an On-Screen Text/Spoken hook, and an Audio hook within the first 2 seconds of a Reel.',
              example: 'Hand pouring ice into espresso (visual) + bold text "STOP buying stale coffee" (text) + crisp upbeat beat drop (audio).',
            },
            {
              term: 'Pattern Interrupt',
              definition: 'A visual or audio shift every 3–5 seconds (angle cut, B-roll, zoom, sound effect, text pop) that resets viewer attention.',
              example: 'Alternating talking-head shots with close-up pour-over shots during a 30-second tutorial.',
            },
            {
              term: 'Story Sequence Arc',
              definition: 'A planned series of 3–5 connected Story frames moving viewers from casual interaction (poll) to curiosity, proof, and action.',
              example: 'Poll ("Iced or hot?") -> Mistake story -> Customer screenshot -> Link sticker to Starter Pack.',
            },
            {
              term: 'Social SEO',
              definition: 'Optimizing natural keywords across spoken audio, on-screen video text, caption copy, alt text, and hashtags so posts appear in platform search.',
              example: 'Saying and typing "best espresso beans for beginners" so Instagram and TikTok index the Reel in search.',
            },
            {
              term: 'Tiered Hashtag Stack',
              definition: 'A structured mix of Niche, Problem/Audience, and Local/Branded tags tailored to the specific post topic.',
              example: '2 broad niche (#specialtycoffee) + 3 specific (#pouroverrecipe #homebaristalife #lowacidcoffee) + 2 local/brand (#austincoffee #beanandsprout).',
            },
          ],
          howItWorks: [
            'Step 1 — Pick the Goal First: Choose reach (Reel), saves (Carousel), shares (Relatable/Meme), or sales/DMs (Story Sequence).',
            'Step 2 — Draft 3 Hook Variations: Spend 50% of your writing time refining the first 2 seconds (Reel) or first line (Carousel/Caption).',
            'Step 3 — Design / Film Native to Mobile: Use 9:16 vertical for Reels/Stories (keeping UI edges clear) and 4:5 portrait for Feed/Carousels.',
            'Step 4 — Layer Readability & Accessibility: Add burned-in captions on videos, 30+ pt headline sizes on slides, and descriptive Alt Text.',
            'Step 5 — Attach 1 CTA + SEO Keyword Stack: Prompt one clear next action and weave natural keywords into caption + 5–8 relevant hashtags.',
          ],
          whyBusinessesUseIt: [
            'Short-form video delivers the highest unpaid reach per dollar of any modern organic channel.',
            'Carousels compound authority because viewers pause, swipe, and save them for repeated reference.',
            'Daily Stories convert warm followers into sales conversations far more effectively than public feed posts.',
            'Clear captions + Social SEO capture long-tail searchers months after a post goes live.',
          ],
          typesAndCategories: [
            {
              name: 'Reel Hook Frameworks',
              description: 'Contrarian ("Stop doing X"), Mistake Callout ("3 mistakes ruining Y"), Step-by-Step ("Do this in 30s"), POV/Relatable, and Before/After.',
              example: '"Stop storing your coffee beans in the fridge—here’s why it kills the flavor."',
            },
            {
              name: 'Carousel Blueprint (7 Slides)',
              description: 'Slide 1 Big Promise Hook -> Slide 2 Context/Problem -> Slides 3–5 Core Tips (1 idea per slide) -> Slide 6 Quick Checklist/Summary -> Slide 7 CTA.',
              example: '"5 Canva Mistakes Making Your Posts Look Cheap (And Exact Fixes)."',
            },
            {
              name: 'Caption Frameworks',
              description: 'PAS (Problem-Agitate-Solve), Mini-Story + Lesson, Listicle Value Summary, and Direct Conversation Starter.',
              example: 'Problem: Flat morning coffee. Agitate: Bitter taste wastes $20 bags. Solve: 1:16 water ratio + save CTA.',
            },
          ],
          realWorldExamples: [
            {
              brandOrScenario: 'Bean & Sprout Roasters "3-Mistake" Reel (Simulated)',
              context: 'Static coffee bag photos averaged 420 reach and 11 likes.',
              outcome: 'Published a 24-second Reel ("3 Mistakes Making Your Home Coffee Bitter") with close-up pour visuals, bold subtitles, and keyword caption. Reached 14,800 accounts (82% non-followers), 610 saves, and 94 profile visits.',
              isSimulated: true,
            },
            {
              brandOrScenario: 'PeakFit Studio Story Sequence (Simulated)',
              context: 'Promoting 5 open spots for a Saturday mobility workshop.',
              outcome: 'Posted a 4-frame sequence (Poll -> Stiff-back clip -> Member quote -> DM keyword "MOVE"). Received 19 DM replies and sold out all 5 spots in 24 hours.',
              isSimulated: true,
            },
          ],
          professionalUseCases: [
            'Batch-scripting 5–10 Reels in a single afternoon for a brand founder or creator shoot day.',
            'Turning blog articles into swipeable 7-slide Canva educational carousels.',
            'Writing launch-week Story sequences that sell out courses, workshops, or limited-edition drops.',
            'Auditing bloated 30-tag spam blocks into clean, searchable Social SEO hashtag sets.',
          ],
          toolsRequired: [
            { name: 'Canva', cost: 'Freemium', purpose: 'Design 4:5 carousel decks, Story backgrounds/frames, and Reel covers with consistent brand fonts and safe zones.' },
            { name: 'Instagram Insights', cost: 'Free', purpose: 'Track Reel average watch time, retention drop-off, saves, shares, Story exit rates, and sticker taps.' },
            { name: 'Meta Business Suite', cost: 'Free', purpose: 'Schedule Reels/feed posts/Stories and review unified hashtag/caption previews.' },
          ],
          toolTutorials: [
            {
              toolName: 'Canva',
              costType: 'Freemium',
              requiresLiveAccount: false,
              steps: [
                'Click "Create a design" > Custom size `1080 × 1350 px` (4:5 portrait) for an Instagram Carousel or single feed graphic.',
                'Turn on File > Settings > "Show rulers and guides" and place clean 80px margins around all edges.',
                'Duplicate page 1 into 6–7 slides; add subtle swipe arrows or page indicators (`1/7`, `2/7`) plus your `@handle` in the footer.',
                'Keep each slide to ONE core idea under 25 words with high visual contrast.',
                'Export as PNG (for Instagram carousels) or PDF Standard (for LinkedIn document carousels).',
              ],
              outputPreview: 'Clean 7-slide swipeable carousel deck with consistent margins, visual rhythm, and strong Slide 7 CTA.',
            },
            {
              toolName: 'Instagram Insights',
              costType: 'Free',
              requiresLiveAccount: false,
              steps: [
                'Open a published Reel and tap "View Insights".',
                'Check "Average watch time" vs. total Reel length—aim for viewers watching >60%–80% on short Reels (<20s).',
                'Compare "Shares" + "Saves" divided by "Plays/Reach" to spot repeatable winning hook formats.',
                'Open any Story frame insight to measure "Forward taps", "Back taps", "Exits", and "Sticker taps" to cut boring frames.',
              ],
              outputPreview: 'Diagnostic checklist identifying best-performing hooks, watch-time gaps, and high-converting Story frames.',
            },
          ],
          practicalDemonstration: {
            title: 'Complete Reel Script + Caption + Hashtag Stack',
            scenario: 'Bean & Sprout Roasters launching a 28-second educational Reel designed for saves and non-follower reach.',
            steps: [
              'Visual Hook (0–2s): Extreme close-up tipping dark burnt beans away from camera.',
              'On-Screen Text & Voice (0–3s): "3 mistakes ruining your morning coffee (most people do #2)."',
              'Beat 1 (3–10s): Cut to kettle — "Boiling water scorches grounds. Wait 45 seconds off boil (~200°F)."',
              'Beat 2 (10–18s): Cut to scale — "Stop eyeballing scoops. Try a 1:16 ratio—18g coffee to 290g water."',
              'Beat 3 (18–25s): Cut to bag in cabinet — "Never store beans in the fridge; moisture kills aroma."',
              'CTA (25–28s): "Save this before tomorrow’s cup and comment RATIO for our free cheat sheet."',
              'Caption Hook + SEO + Tags: Natural keywords in line 1–3 + 6 tiered hashtags.',
            ],
            sampleOutput:
              'Reel Length: 28s | Cuts: 6 (avg 4.6s/shot)\nCaption: Your morning coffee shouldn’t taste bitter. ☕\nFix these 3 quick brew mistakes tomorrow:\n1) Cool boiling water 45 sec (~200°F)\n2) Weigh 18g coffee : 290g water\n3) Keep beans cool & airtight—never refrigerated\n\nSave this for your kitchen counter or comment RATIO and we’ll DM our printable brew guide!\n\n#homebaristatips #pourovercoffee #coffeebrewing #lowacidcoffee #austincoffee #beanandsprout',
            note: 'Simulated production script ready to shoot on a smartphone.',
          },
          handsOnAssignment: {
            title: 'Draft 1 Reel Script + 1 Seven-Slide Carousel + 1 Story Sales Arc',
            instructions: [
              'Choose one educational pain point for your target brand.',
              'Write a 20–35s Reel script table with timestamps, Visual Shot, Spoken Line, On-Screen Text, and CTA.',
              'Outline a 7-slide 4:5 Carousel (max 25 words per slide) + matching Hook-Body-CTA caption.',
              'Build a 4-frame Story Sequence using at least 1 interactive sticker (Poll/Quiz/Question) and 1 Link or DM CTA.',
              'Attach a 6-tag tiered hashtag set (2 niche, 2 audience/problem, 2 local/branded).',
            ],
            deliverable: 'Creative Execution Pack Doc (or Canva preview link + captions).',
            estimatedMinutes: 40,
          },
          expectedPracticalOutput:
            'A shoot-ready creative bundle uniting short-form video scripting, swipeable carousel structure, warm Story selling, persuasive captions, and clean Social SEO.',
          commonMistakes: [
            'Starting Reels with "Hi guys! Welcome back to my page, today I want to talk about…" (guaranteed 60% drop-off).',
            'Cramming 100 words of tiny 14pt text onto a single carousel slide.',
            'Using 30 irrelevant viral hashtags (`#fyp #explore #viral`) that confuse platform categorization.',
            'Putting 4 competing CTAs at the bottom of one caption ("like, share, save, comment AND tap bio!").',
          ],
          bestPractices: [
            'Always keep Reel text overlays out of the bottom 25% (caption overlay) and right 15% (like/share icons).',
            'Write captions at a 6th–8th grade reading level with white space so mobile eyes glide effortlessly.',
            'Film B-roll clips in 10-minute batches every week so editors always have fresh visual overlays.',
            'Save high-converting hooks and competitor Reels into a dedicated "Swipe File" folder for faster brainstorming.',
          ],
          interviewQuestions: [
            {
              question: 'How do you structure a high-retention Reel for a brand that hates dancing on camera?',
              sampleAnswer:
                'Great business Reels rarely need trends or dancing. I use educational or behind-the-scenes frameworks: a 2-second visual + text hook calling out a specific problem, 3 fast value beats with B-roll cuts every 3–4 seconds, burned-in captions for muted viewing, and one clear loop or save/DM CTA. Voiceovers paired with hands-on product clips perform exceptionally well.',
            },
            {
              question: 'Do hashtags still matter on Instagram in modern Social SEO?',
              sampleAnswer:
                'Hashtags are no longer a silver-bullet growth hack, so stuffing 30 generic tags adds clutter without extra reach. Today I treat 3–8 specific tiered hashtags as metadata supporting broader Social SEO—matching natural keywords in the spoken transcript, on-screen text, caption body, and alt text.',
            },
          ],
          faqs: [
            {
              question: 'What is the ideal length for an Instagram Reel?',
              answer:
                'Shorter Reels (7–15s) work brilliantly for quick relatable loops and high completion rates; 20–45s is the sweet spot for punchy tutorials and mistake breakdowns; up to 90s works when storytelling holds strong retention.',
            },
            {
              question: 'Should hashtags go in the caption or the first comment?',
              answer:
                'Either works technically, though placing 3–8 clean niche tags at the bottom of the caption guarantees immediate keyword indexing and avoids cluttering the first comment where audience engagement lives.',
            },
          ],
          lessonSummary:
            'Formats carry distinct jobs: Reels pull in strangers, Carousels earn saves, Stories sell warm followers, and Captions + Social SEO convert clarity into action. Master the 2-second triple hook, short crisp copy, and tiered niche hashtags to outperform louder competitors.',
          quickFormulas: [
            {
              name: 'Story Completion Rate',
              formula: 'Final Frame Views ÷ First Frame Views × 100',
              note: 'Aim for >60%–70% across a 3–5 frame arc; big drops highlight a dull or overly salesy slide.',
            },
            {
              name: 'Save-to-Reach Ratio',
              formula: 'Saves ÷ Reach × 100',
              note: 'Over 1.5%–3% on educational carousels indicates high-utility evergreen content worth repurposing.',
            },
          ],
          qaItems: buildSixCategoryQA('m5-c4-l1', 'formats-reels-captions', {
            basic: {
              q: 'Which Instagram format is strongest for reaching non-followers organically?',
              a: 'Reels (short-form vertical video), especially when paired with shares and strong early watch-time retention.',
              ex: 'Reels are heavily distributed via the Reels tab and Explore interest graph, unlike Stories which mostly show to existing followers.',
              rw: 'A pottery studio’s wheel-throwing timelapse Reel reached 84% non-followers compared to 9% on a static photo.',
              why: 'Reels tap into discovery feeds beyond the current follower base.',
            },
            intermediate: {
              q: 'Why should businesses place on-screen captions on every spoken Reel?',
              a: 'A large share of social users scroll with sound muted on commutes, at work, or in public spaces.',
              ex: 'Without visual captions, muted viewers bounce inside 1–2 seconds—wrecking retention even if the spoken advice is great.',
              rw: 'Adding bold high-contrast burned-in captions lifted average watch time by 38% on a B2B founder’s talking-head series.',
              why: 'Readable visual text retains muted audiences and reinforces Social SEO indexing.',
            },
            advanced: {
              q: 'How does the "Triple Hook" prevent swipe-away in the first 3 seconds of a Reel?',
              a: 'It simultaneously engages sight (movement/framing), reading brain (bold headline text), and hearing (crisp audio/spoken claim).',
              ex: 'Layered sensory stimuli override autopilot thumb scrolling faster than any single static opening frame.',
              rw: 'Cutting a slow logo intro and opening on a dramatic coffee pour + bold "Stop burning your beans" headline jumped 3-second hold rate from 41% to 74%.',
              why: 'Algorithmic distribution strongly gates Reels on early hold/completion signals.',
            },
            scenario: {
              q: 'A client publishes 400-word captions ending with "Like, follow, comment, save, share, and click our link in bio!" Engagement is flat. What do you change?',
              a: 'Tighten the opening 125-character hook, add line-break skimmability, and enforce ONE clear CTA aligned to the post goal.',
              ex: 'Multiple competing asks trigger decision paralysis, causing readers to take zero action.',
              rw: 'Replacing 5 asks with a single "Comment CHECKLIST and we will DM the PDF" boosted comments from 3 to 47.',
              why: 'Single-CTA focus dramatically increases conversion clarity.',
            },
            interview: {
              q: 'How do you design an Instagram Story sequence that sells an offer without feeling spammy?',
              a: 'Use a 4-frame Problem-Value-Proof-CTA arc starting with an interactive sticker (poll/quiz) to invite micro-commitment, sharing quick value or behind-the-scenes context, showing real customer proof, and ending with one low-pressure link or DM trigger.',
              ex: 'Jumping straight to "BUY NOW 20% OFF" triggers instant exits; earning a poll tap first builds momentum and boosts visibility.',
              rw: 'A boutique salon filled 6 weekday bookings in 48 hours using a Poll + Before/After + Client Text + "Reply GLOW" sequence.',
              why: 'Warm storytelling and micro-interactions turn Stories into natural sales conversations.',
            },
            faq: {
              q: 'Are 30 hashtags better than 5 hashtags?',
              a: 'No. Modern platforms rely on natural-language keywords across audio, visual text, and captions. A clean, highly targeted stack of 3–8 hashtags provides clear topic categorization without looking spammy or diluting relevance.',
              ex: 'Adding broad unrelated tags like `#love` or `#happy` sends noisy audience signals to the ranking system.',
              rw: 'Many top marketing teams standardize on 5–7 tiered niche tags matched to the specific post topic.',
              why: 'Relevance beats volume in modern Social SEO.',
            },
          }),
        }),
      ],
    },

    // =========================================================================
    // CHAPTER 5
    // =========================================================================
    {
      id: 'm5-c5',
      moduleId: 'mod-5',
      number: 5,
      title: 'Organic Growth, Algorithms & Community',
      description:
        'Work with platform algorithms instead of fighting them. Learn sustainable organic growth loops, active community management protocols, outbound engagement strategies, and efficient batch scheduling workflows.',
      estimatedHours: 2,
      topicsCovered: [
        'Organic Social Media Growth',
        'Social Media Algorithms',
        'Community Management',
        'Engagement Strategy',
        'Content Scheduling',
      ],
      lessons: [
        buildLesson({
          id: 'm5-c5-l1',
          moduleId: 'mod-5',
          chapterId: 'm5-c5',
          title: 'Organic Growth, Algorithms, Community, Engagement & Scheduling',
          durationMinutes: 55,
          level: 'intermediate',
          introduction:
            'Posting great content and logging off leaves half your organic growth on the table. Social platforms are recommendation engines powered by human signals—watch time, shares, saves, thoughtful comments, and fast conversations. This lesson demystifies how algorithms actually rank content, how to turn passive followers into vocal advocates, and how to batch-schedule a month of posts cleanly without burning out.',
          learningObjectives: [
            'Explain the primary ranking signals social algorithms reward (interest match, retention, shares, saves, meaningful comments, relationship history).',
            'Design repeatable organic growth loops (collaboration posts, shareable pillars, comment-to-DM funnels, evergreen repurposing).',
            'Execute a structured community management SLA handling inquiries, praise, complaints, and trolls professionally.',
            'Run a 20-minute daily outbound engagement strategy targeting buyers, peers, and local/industry hubs.',
            'Set up a batch-creation and scheduling workflow using Meta Business Suite and a 30-day content calendar.',
          ],
          meaningAndDefinition:
            'Organic Growth & Community Management is the ongoing operational system of earning algorithmic distribution through strong audience signals while nurturing real two-way relationships in comments, DMs, and Groups—backed by consistent scheduled publishing.',
          detailedExplanation: [
            '1. How Social Media Algorithms Actually Work: Stop picturing a single secret robot trying to hide your posts. Every major platform runs multiple recommendation systems optimized for one business goal: keeping users happily scrolling longer. Core ranking signals include: (a) Interest & Relationship Graph (who you regularly DM, watch, and reply to), (b) Completion & Dwell Time (did people stay to the end, replay, or swipe all slides?), (c) High-Intent Actions (Shares > Saves > Thoughtful Comments > Likes), and (d) Negative Signals (instant swipe-aways, hides, "not interested", muted accounts).',
            '2. Repeatable Organic Growth Levers: Real growth compounds through repeatable engines, not lucky viral flukes. Combine 4 levers: Content Series (weekly named formats viewers anticipate, e.g., "Brew Fix Fridays"), Collaborations (Instagram Collab posts sharing reach across two complementary audiences), Shareability Hooks (relatable truths, cheat sheets, myth-busting), and Profile/DM Conversion Loops (keyword triggers like "Comment GUIDE" boosting both comment velocity and lead capture).',
            '3. Community Management (Turning Viewers Into Fans): Every comment and DM is a relationship moment. Set clear Response SLAs: warm sales/DM inquiries within 2 business hours; public comments within 24 hours; negative complaints acknowledged calmly in public ("We’re sorry you experienced that—sending you a DM right now to fix this") and resolved privately. Keep a short FAQ Response Bank in Meta Business Suite while personalizing every reply with the commenter’s first name and natural tone.',
            '4. Outbound Engagement Strategy (The 20-Minute Daily Routine): Waiting passively for discovery works slowly for new accounts. Spend 20 focused minutes daily leaving genuine, non-promotional comments (5+ words adding value, never "Nice post!") on 5 complementary creator/partner accounts, 5 ideal customer/prospect posts, and 5 niche/local community threads.',
            '5. Batch Production & Content Scheduling: Consistency beats intensity. Pick 1 weekly or bi-weekly batching window: Monday Ideation/Scripting -> Tuesday Design/Filming -> Wednesday Copy/Alt-Text/Scheduling inside Meta Business Suite -> Daily 15-min live Story + community engagement. Scheduling automates publishing reliability while leaving room for spontaneous reactive trends and real-time replies.',
          ],
          importantTerminology: [
            {
              term: 'Collab Post',
              definition: 'A single Instagram post or Reel co-authored by two accounts that publishes simultaneously to both follower grids and pools engagement.',
              example: 'Bean & Sprout co-authoring a brunch Reel with a local bakery to reach both combined Austin foodie audiences.',
            },
            {
              term: 'Negative Signal',
              definition: 'Actions such as fast swipe-away, unfollowing, muting, hiding, or reporting that tell algorithms to reduce future distribution.',
              example: 'Clickbait hooks that fail to deliver cause rapid exits and suppress subsequent reach.',
            },
            {
              term: 'Response SLA',
              definition: 'Service Level Agreement defining the maximum target time a brand takes to respond to incoming comments and DMs.',
              example: 'DM inquiries answered in <2 hours; public comments replied to within 12–24 hours.',
            },
            {
              term: 'Content Pillar',
              definition: 'One of 3–5 core recurring themes that anchor every post in a calendar to keep branding balanced and ideation fast.',
              example: 'Educate (40%), Behind-the-Scenes/Community (25%), Social Proof (20%), Direct Offer (15%).',
            },
            {
              term: 'Batch Scheduling',
              definition: 'Grouping similar creative tasks (scripting, designing, captioning, scheduling) into dedicated sessions weeks ahead of publish dates.',
              example: 'Scheduling 16 feed posts/Reels inside Meta Business Suite in one 2-hour block on the 25th of each month.',
            },
          ],
          howItWorks: [
            'Algorithm Test Loop: New post tested with small warm batch -> Early hold rate/shares/saves measured -> Strong performers pushed to wider lookalike/non-follower feeds.',
            'Weekly Operating Rhythm: Batch & schedule core feed/Reel posts -> Post fresh interactive Stories live -> Run 20-min outbound engagement -> Reply to comments/DMs within SLA.',
            'Crisis / Troll Protocol: Ignore obvious spam trolls (or hide/block abusive hate speech); address genuine customer complaints empathetically, move to DM, fix issue, follow up publicly when resolved.',
          ],
          whyBusinessesUseIt: [
            'Consistent scheduling eliminates panic-posting and ensures strategic funnel coverage every week.',
            'Active community management increases customer lifetime value (LTV) and turns buyers into repeat referrers.',
            'Collab posts and engagement routines accelerate follower growth without paid ad budgets.',
            'Fast DM responses dramatically increase close rates for service and high-ticket inquiries.',
          ],
          typesAndCategories: [
            {
              name: 'Content Pillar Ratio (Balanced Mix)',
              description: '40% Educational/Value (saves), 25% Entertainment/Culture (shares), 20% Proof/Testimonials (trust), 15% Conversion/Offers (sales).',
              example: 'Out of 20 monthly posts: 8 How-To tips, 5 Reels/memes/BTS, 4 customer reviews/case studies, 3 offers.',
            },
            {
              name: 'Comment Triage Categories',
              description: 'Hot Lead (pricing/link intent), Fan/Praise (gratitude + open question), Constructive Complaint (empathy + DM fix), Spam/Troll (hide/remove).',
              example: 'Comment "How much for the monthly bag?" gets a fast helpful reply + DM link instead of waiting 4 days.',
            },
            {
              name: 'Engagement Routine Targets',
              description: 'Tier 1: Existing engaged followers & DMs. Tier 2: Complementary non-competing partners. Tier 3: High-intent community Groups/hashtags.',
              example: 'Leaving helpful espresso grind tips under local home-cafe creators’ posts.',
            },
          ],
          realWorldExamples: [
            {
              brandOrScenario: 'Bean & Sprout × Eastside Bakery Collab (Simulated)',
              context: 'Both local businesses shared similar Austin morning customers with minimal audience overlap.',
              outcome: 'Published 2 monthly Instagram Collab Reels ("Perfect Pastry + Coffee Pairings"). Added 290 net local followers across 60 days with zero ad spend.',
              isSimulated: true,
            },
            {
              brandOrScenario: 'Turning a 1-Star Public Complaint Into Advocacy (Simulated)',
              context: 'A subscriber commented angrily on an Instagram post that their bag arrived crushed and 3 days late.',
              outcome: 'Brand replied within 22 minutes owning the mistake politely, moved to DM, shipped a replacement free with a handwritten card, and the customer later posted a positive Story shoutout.',
              isSimulated: true,
            },
          ],
          professionalUseCases: [
            'Creating a repeatable SOP for junior community managers handling client DMs and crisis escalations.',
            'Building a monthly batch-production schedule for 4–6 retainer clients simultaneously.',
            'Growing a brand-new 0-follower account through Collab posts and daily 20-min engagement sprints.',
          ],
          toolsRequired: [
            { name: 'Meta Business Suite', cost: 'Free', purpose: 'Visualize monthly calendar in Planner, schedule posts/Reels/Stories, and triage unified comments/DMs with labels.' },
            { name: 'Instagram Insights', cost: 'Free', purpose: 'Check follower most-active days/hours to anchor scheduling windows.' },
            { name: 'Canva', cost: 'Freemium', purpose: 'Batch-duplicate master templates rapidly to populate an entire 30-day calendar.' },
          ],
          toolTutorials: [
            {
              toolName: 'Meta Business Suite',
              costType: 'Free',
              requiresLiveAccount: false,
              steps: [
                'Open "Planner" in Meta Business Suite and toggle to the "Month" view to visualize content pillar balance and gaps.',
                'Click any date slot > "Schedule post" (or "Schedule Reel"), attach final media, paste tailored Facebook/Instagram captions, and verify crops.',
                'Select "Active times" suggestions when picking publish timestamps (cross-check against Instagram Insights).',
                'Open "Inbox" > apply Labels (`Hot Lead`, `Customer Support`, `Resolved`) and save 4 templated replies for pricing, shipping, and booking links.',
              ],
              outputPreview: 'Populated 30-day visual Planner + labeled Inbox triage system with saved reply macros.',
            },
            {
              toolName: 'Canva',
              costType: 'Freemium',
              requiresLiveAccount: false,
              steps: [
                'Open your Master Brand Template folder and duplicate the weekly batch (e.g., 2 Carousels, 1 Quote/Proof, 1 Offer card).',
                'Rename every page clearly using calendar IDs (e.g., `M5_Day01_EduCarousel`, `M5_Day03_ProofCard`).',
                'Swap headlines, icons, and photos strictly inside existing locked text boxes to protect spacing consistency.',
                'Download neatly numbered PNGs in one ZIP archive ready for Meta Business Suite scheduling.',
              ],
              outputPreview: 'Batch-exported asset folder named sequentially by publish date for fast upload.',
            },
          ],
          practicalDemonstration: {
            title: 'One-Week Balanced Posting Rhythm (Sample from 30-Day Calendar)',
            scenario: 'Bean & Sprout Roasters posting 5 feed/Reel assets + 4 Story days per week.',
            steps: [
              'Mon (Education / Carousel): "3 Grind Sizes Explained (Espresso, Pour-Over, French Press)" — Goal: Saves.',
              'Tue (Stories Only — Warm Engagement): Coffee Poll + behind-the-scenes Monday roast clip + Q&A box.',
              'Wed (Discovery / Reel): "Why Supermarket Coffee Tastes Bitter" — Goal: Shares & non-follower reach.',
              'Thu (Community / Collab Reel): Morning pairing with local bakery — Goal: Shared local audience.',
              'Fri (Proof / Single Graphic): 5-star subscriber review screenshot + photo — Goal: Trust.',
              'Sat (Offer / Reel + Story Arc): Weekend Starter Pack reminder with DM keyword "START" — Goal: Conversions.',
              'Sun (Community Rest + Outbound): 20-min replying to DMs, comments, and local Austin foodie threads.',
            ],
            sampleOutput:
              'Weekly Mix Check:\n• Discovery/Reach: 2 Reels (40%)\n• Authority/Saves: 1 Carousel (20%)\n• Trust/Proof: 1 Review Graphic (20%)\n• Direct Offer: 1 Post + Story Arc (20%)\nScheduled in Meta Business Suite; live Replies <2 hrs.',
            note: 'Replicate this balanced rhythm across 4 weeks to form a complete 30-day calendar.',
          },
          handsOnAssignment: {
            title: 'Build a 7-Day Mini Calendar & Community Engagement SOP',
            instructions: [
              'Create a spreadsheet/table with columns: Day, Platform, Format, Content Pillar, Hook/Topic, CTA, Publish Time, Target KPI.',
              'Fill in 7 consecutive days following a balanced pillar ratio (no back-to-back hard sales posts).',
              'Write a 4-scenario Community Response SOP (Hot Lead, Happy Customer, Angry Complaint, Spam Troll) with sample reply templates.',
              'List 5 complementary partner accounts for potential Collab posts.',
            ],
            deliverable: '7-Day Calendar Table + Community Response Playbook + Collab Partner Shortlist.',
            estimatedMinutes: 35,
          },
          expectedPracticalOutput:
            'An executable operational rhythm uniting algorithmic awareness, proactive growth loops, calm community handling, and structured scheduling.',
          commonMistakes: [
            'Scheduling posts and disappearing ("post and ghost") during the crucial first 60 minutes of engagement.',
            'Deleting valid negative customer feedback publicly, which often escalates frustration and damages trust.',
            'Using spammy automated "Great pic! 🔥 Check out my page!" bots that trigger penalties and alienate real humans.',
            'Publishing 5 hard promotional sales posts in a row before delivering any educational or entertaining value.',
          ],
          bestPractices: [
            'Reply to early comments with open-ended follow-up questions to spark real conversation threads.',
            'Does Meta Business Suite penalize scheduling? No—native scheduling via Meta Business Suite is safe and official; quality and audience fit drive reach.',
            'Keep 20% of your calendar flexible so you can jump on timely industry news, customer shoutouts, or trending moments.',
            'Save every glowing DM or comment (with permission) into a "Social Proof Bank" folder for future testimonial graphics.',
          ],
          interviewQuestions: [
            {
              question: 'How would you handle an angry customer leaving a public complaint in an Instagram comment section?',
              sampleAnswer:
                'First, respond calmly and empathetically within the hour—never defensive and never delete genuine criticism. Acknowledge the frustration publicly so other prospects see accountability, then invite them to DM or email with order details to resolve it privately. Once fixed, follow up graciously so the thread closes on a positive note.',
            },
            {
              question: 'Does scheduling tools use hurt organic reach compared to manual native posting?',
              sampleAnswer:
                'No—when using native or official API tools like Meta Business Suite, scheduling itself does not suppress reach. Drops usually happen when marketers "post and ghost" instead of replying promptly, or fail to add trending native audio/stickers manually when relevant.',
            },
          ],
          faqs: [
            {
              question: 'How often should a small business post each week to grow organically?',
              answer:
                'Consistency beats volume. 3 to 5 strong, intentional feed/Reel posts per week paired with daily or 4×/week Stories outperform sporadic bursts of 14 rushed low-quality posts followed by two weeks of silence.',
            },
            {
              question: 'What is the best time to post on social media?',
              answer:
                'Global charts are only starting points. Test 2–3 slots aligned with your audience’s routine (commute, lunch, evening wind-down) and switch to your own account’s "Most Active Times" inside Instagram Insights and Meta Business Suite after 30 days of data.',
            },
          ],
          lessonSummary:
            'Algorithms amplify what real humans finish, share, save, and discuss. Pair high-retention content series and Collab posts with fast, empathetic community management, a 20-minute daily outbound routine, and stress-free Meta Business Suite batch scheduling.',
          qaItems: buildSixCategoryQA('m5-c5-l1', 'growth-algorithms-community', {
            basic: {
              q: 'Name three positive engagement signals algorithms generally weight more heavily than a passive like.',
              a: 'Shares, Saves, and full video Watch Time / Replays (plus meaningful multi-word comments).',
              ex: 'Likes require minimal effort; sharing, saving, and watching to the end prove genuine value and satisfaction.',
              rw: 'An educational coffee ratio carousel received fewer likes than a latte photo but 6× more saves and 3× wider reach.',
              why: 'Algorithms prioritize signals that predict session satisfaction and repeat retention.',
            },
            intermediate: {
              q: 'How does an Instagram Collab post accelerate organic growth for small accounts?',
              a: 'It publishes the exact same post natively to two accounts simultaneously, combining both audiences, likes, comments, and shares on one post.',
              ex: 'Instead of paying for cold discovery ads, you borrow warm trust directly from a complementary non-competing brand.',
              rw: 'A neighborhood yoga studio co-authored a recovery-stretch Reel with a running club and gained 140 local followers in 4 days.',
              why: 'Shared social proof multiplies reach and follower conversion efficiency.',
            },
            advanced: {
              q: 'Explain the "post and ghost" penalty and why the first 30–60 minutes matter operationally.',
              a: 'Replying rapidly to early comments doubles comment count, deepens conversation threads, and signals active community vitality during the initial algorithmic test window.',
              ex: 'Algorithms sample engagement velocity on a small initial slice of followers before deciding whether to widen distribution.',
              rw: 'Spending 15 minutes responding with thoughtful questions immediately after publishing lifted average post reach by 22% for a SaaS page.',
              why: 'Early engagement velocity unlocks broader recommendation pools.',
            },
            scenario: {
              q: 'A customer writes "Scam!! My package never arrived" publicly on your client’s top-performing Reel. What exact sequence do you execute?',
              a: 'Verify order status internally -> Reply publicly within 1 hour with calm empathy and a promise to make it right -> Ask them to check DMs/share order number -> Resolve shipment privately -> Keep thread transparent.',
              ex: 'Deleting real complaints triggers public backlash; calm accountability reassures hundreds of silent prospects reading the comments.',
              rw: 'Fast public ownership plus free overnight reshipment turned a complaint thread into a visible proof point of trustworthy service.',
              why: 'Bystanders judge brands on how they recover from mistakes, not perfection.',
            },
            interview: {
              q: 'How do you maintain high creative quality while running 4 client calendars simultaneously?',
              a: 'Standardize around 3–5 content pillars per client, use locked Canva templates, batch ideation/design/scheduling into dedicated weekly blocks inside Meta Business Suite, and keep 20% of slots agile for timely trends and live community stories.',
              ex: 'Batching eliminates context-switching overhead and guarantees strategic funnel balance weeks in advance.',
              rw: 'Moving from daily scrambling to one monthly 3-hour batch sprint cut production hours by 45% while improving consistency.',
              why: 'Repeatable systems protect both creativity and profit margins.',
            },
            faq: {
              q: 'Is it safe to use automated engagement bots or "follow-for-follow" tactics to jumpstart an account?',
              a: 'No. Both attract uninterested ghost followers who never watch or buy, tanking engagement rates and poisoning algorithmic lookalike signals—plus risking account shadowbans or suspension.',
              ex: '1,000 real local buyers beat 20,000 inactive bot followers every single time.',
              rw: 'Accounts that buy followers routinely watch organic reach collapse under 1% of their total follower count.',
              why: 'Organic algorithms require genuinely interested audience signals to scale.',
            },
          }),
        }),
      ],
    },

    // =========================================================================
    // CHAPTER 6
    // =========================================================================
    {
      id: 'm5-c6',
      moduleId: 'mod-5',
      number: 6,
      title: 'Influencer Collaborations, Analytics & Reporting',
      description:
        'Scale trust through high-ROI micro-influencer collaborations, analyze platform performance without vanity-metric traps, and build clear executive social media reports tying organic effort to real business impact.',
      estimatedHours: 1.5,
      topicsCovered: [
        'Influencer Collaborations',
        'Social Media Analytics',
        'Reporting',
      ],
      lessons: [
        buildLesson({
          id: 'm5-c6-l1',
          moduleId: 'mod-5',
          chapterId: 'm5-c6',
          title: 'Influencer Collaborations, Analytics & Executive Reporting',
          durationMinutes: 45,
          level: 'intermediate',
          introduction:
            'Creators unlock trusted niche audiences faster than building solely from scratch, while rigorous analytics turn creative intuition into boardroom-ready strategy. In this final chapter, you will learn how to vet and brief micro-influencers safely, separate vanity metrics from business KPIs, calculate campaign ROI, and deliver concise monthly reports that keep clients renewing.',
          learningObjectives: [
            'Differentiate nano-, micro-, macro-, and mega-influencers and select high-ROI partners using audience fit and engagement checks.',
            'Write a crisp Influencer Outreach DM + Creative Brief specifying deliverables, key talking points, disclosure tags, and usage rights.',
            'Separate Vanity Metrics from Actionable Business KPIs across awareness, engagement, traffic, and conversion.',
            'Structure a 1-page Monthly Social Media Performance Report translating data into clear "What Worked / What Didn’t / Next Month Plan."',
          ],
          meaningAndDefinition:
            'Influencer Marketing & Social Analytics combine third-party creator trust (borrowed distribution + authentic UGC) with systematic data measurement to evaluate reach, engagement efficiency, referral traffic, leads, and revenue attribution.',
          detailedExplanation: [
            '1. Influencer Collaborations (Trust Over Follower Count): Small and mid-sized brands almost always see better ROI from Nano-influencers (1K–10K followers) and Micro-influencers (10K–100K followers) than expensive celebrities. Why? Tight community trust, affordable gifting/flat fees, higher engagement rates, and hyper-local or niche specificity. Before emailing a creator, vet 4 checks: (a) Audience Fit (real location/interests matching your ICP?), (b) Engagement Authenticity (real human comments vs. bot emojis?), (c) Content Quality & Brand Safety (clean audio/lighting, values match?), and (d) Past Sponsored Frequency (does every post feel like an ad?).',
            '2. Structuring a Winning Collaboration Brief: Never hand creators a rigid word-for-word corporate script—it kills authenticity. Give them a concise 1-page Brief: Goal & Offer, 3 non-negotiable Key Messages, 1–2 Do’s/Don’ts, Deliverable Specs (e.g., 1 Collab Reel + 2 Story frames w/ link sticker), Tracking Asset (unique UTM link or promo code like `SARAH15`), Mandatory FTC/ASA `#ad` or Paid Partnership disclosure, and Organic/Paid Usage Rights (asking if you can repost or run Meta Whitelisting/Spark Ads on winning clips).',
            '3. Social Media Analytics (KPIs vs. Vanity Metrics): A million views from teenagers overseas means nothing to a bakery in Austin. Track a clean 4-layer KPI stack: (1) Reach & Discovery (Unique Reach, Non-Follower Reach %, Profile Visits), (2) Content Quality & Engagement (ERR %, Shares, Saves, Reel Average Watch Time), (3) Traffic & Intent (Link Clicks, UTM Sessions in GA4, DM Keyword Triggers), and (4) Revenue & Outcome (Promo Code Redemptions, Leads/Bookings, Assisted Conversions, Earned Media Value).',
            '4. Executive Reporting (So What? -> Now What?): Stakeholders do not want a 25-slide screenshot dump of raw bar charts. Keep reports action-first: Executive Headline Summary (3 bullets), KPI Scorecard comparing Current Period vs. Previous Period + Target, Top 3 Performing Posts (and WHY they won), Bottom 2 Posts (and WHAT to adjust), Influencer/UGC Highlights, and Next Month’s 3 Test Experiments.',
          ],
          importantTerminology: [
            {
              term: 'Micro-Influencer',
              definition: 'A creator with roughly 10,000–100,000 engaged followers in a focused niche, known for strong community trust and cost-effective ROI.',
              example: 'A local Austin coffee & brunch creator with 18K engaged followers driving packed weekend foot traffic.',
            },
            {
              term: 'UGC (User-Generated Content)',
              definition: 'Authentic photos, testimonials, or unscripted product videos created by customers or creators that brands repurpose on feeds and ads.',
              example: 'A 20-second unbox-and-brew Reel filmed by a customer used across Instagram and Meta Ads.',
            },
            {
              term: 'Usage Rights',
              definition: 'Written permission allowing a brand to repost a creator’s content organically or run paid advertisements behind it for a defined period.',
              example: '90-day organic repost + paid Meta Ads whitelisting rights included inside a creator agreement.',
            },
            {
              term: 'UTM Parameters',
              definition: 'Short query tags appended to URLs (`utm_source`, `utm_medium`, `utm_campaign`) so analytics tools accurately track clicks and conversions per campaign or creator.',
              example: '`beanandsprout.com/quiz?utm_source=instagram&utm_medium=influencer&utm_campaign=sarah_may`',
            },
            {
              term: 'EMV / Promo Attribution',
              definition: 'Measuring influencer effectiveness through direct trackable promo code sales, UTM revenue, or cost-per-thousand impressions (CPM) benchmarked against paid ads.',
              example: 'Paying $250 for a creator Reel earning 18,000 targeted views ($13.89 CPM) plus $780 in code-tracked coffee orders.',
            },
          ],
          howItWorks: [
            'Influencer Workflow: Shortlist 15–20 niche creators -> Audit comments/fake followers -> Send personalized DM/email -> Agree deliverables, fee/gifting, tracking code & usage rights -> Share 1-page creative brief -> Track UTM/code sales + repost UGC.',
            'Monthly Reporting Workflow: Export 30-day data from Meta Business Suite, Instagram Insights, and YouTube Studio/LinkedIn -> Cross-check UTM clicks/leads -> Diagnose top 3 winners & bottom 2 underperformers -> Write 3 concrete test decisions for next month.',
          ],
          whyBusinessesUseIt: [
            'Creator collaborations transfer instant human credibility that branded ads take months to earn.',
            'UGC assets cut studio production costs while often outperforming polished agency ads.',
            'Clean analytics kill wasted formats early and double down on content pillars that drive actual revenue.',
            'Insightful reporting proves marketing value, building long-term client trust and justifying budgets.',
          ],
          typesAndCategories: [
            {
              name: 'Influencer Tiers',
              description: 'Nano (1K–10K: hyper-niche/gifting), Micro (10K–100K: best ROI balance), Macro (100K–1M: broad awareness), Mega (1M+: mass reach).',
              example: 'Partnering with 5 Nano/Micro Austin foodies beats spending the same budget on 1 distant Macro lifestyle account.',
            },
            {
              name: 'Compensation Models',
              description: 'Product Gifting (zero upfront fee, no guaranteed post unless agreed), Flat Fee (guaranteed deliverable), Affiliate/Commission (pay per tracked sale), or Hybrid.',
              example: 'Hybrid deal: Free starter coffee box + $150 flat fee + 15% commission on promo code orders.',
            },
            {
              name: '4-Layer Reporting Scorecard',
              description: 'Discovery (Reach/Non-follower %), Resonance (ERR/Saves/Shares/Watch Time), Traffic (Link Clicks/DMs/UTMs), Outcome (Leads/Orders/Revenue).',
              example: 'Linking an increase in Reel shares (+48%) and Story DM triggers (+31%) directly to 14 new tracked subscriptions.',
            },
          ],
          realWorldExamples: [
            {
              brandOrScenario: 'Bean & Sprout Micro-Influencer Tasting Pack (Simulated)',
              context: 'Goal: acquire first-time Austin coffee subscribers at lower cost than cold Meta Ads.',
              outcome: 'Partnered with 4 local Nano/Micro creators (6K–24K followers; $450 total fees + gifted boxes). Generated 41,200 local views ($10.92 CPM), 29 promo-code orders ($870 immediate revenue), and 4 high-converting UGC Reels reusable for 90 days.',
              isSimulated: true,
            },
            {
              brandOrScenario: 'Executive Monthly Report Saving a Retainer (Simulated)',
              context: 'A SaaS founder questioned LinkedIn marketing ROI because raw follower count only grew by +180 in month 2.',
              outcome: 'Monthly report revealed PDF carousels drove 14,200 impressions to target Sales Managers, 420 UTM site clicks, and 7 demo bookings ($4,200 pipeline)—securing a 6-month renewal.',
              isSimulated: true,
            },
          ],
          professionalUseCases: [
            'Running a product-seeding and Collab Reel campaign for a D2C ecommerce launch.',
            'Auditing fake/inflated creator accounts before approving client sponsorship spend.',
            'Presenting concise monthly social KPI scorecards to CMOs, founders, or small business owners.',
          ],
          toolsRequired: [
            { name: 'Meta Business Suite', cost: 'Free', purpose: 'Export CSV insights for Facebook/Instagram reach, visits, link clicks, and post-level comparisons.' },
            { name: 'Instagram Insights', cost: 'Free', purpose: 'Inspect Reel watch-time retention, non-follower split, shares, saves, and Stories engagement.' },
            { name: 'YouTube Studio', cost: 'Free', purpose: 'Track video CTR, AVD, subscribers gained, and external traffic referrals for cross-channel reports.' },
            { name: 'LinkedIn', cost: 'Freemium', purpose: 'Review impressions, engagement rate, follower demographics, and Company Page clicks.' },
          ],
          toolTutorials: [
            {
              toolName: 'Meta Business Suite',
              costType: 'Free',
              requiresLiveAccount: false,
              steps: [
                'Open "Insights" inside Meta Business Suite and choose the exact 30-day reporting range (compare against previous 30 days).',
                'Record Overview KPIs: Reach, Content Interactions, Link Clicks, Profile Visits, and New Follows for both Facebook and Instagram.',
                'Open "Content" and sort by "Reach", then "Saves/Shares" separately to extract the Top 3 Winners and Bottom 2 Underperformers.',
                'Click "Export Data" (top right) to download a CSV table of post-level metrics for your monthly report spreadsheet.',
              ],
              outputPreview: 'Clean 30-day CSV export + month-over-month scorecard highlighting top formats and drop-offs.',
            },
            {
              toolName: 'YouTube Studio',
              costType: 'Free',
              requiresLiveAccount: false,
              steps: [
                'Open studio.youtube.com > "Analytics" > switch date range to "Last 28 days" (or Custom month).',
                'Record Views, Watch Time (hours), Subscribers, Impressions, Thumbnail CTR, and Average View Duration.',
                'Click "Advanced Mode" to compare performance by Content Type (Long-form vs. Shorts) and Traffic Source (YouTube Search vs. Browse).',
                'Paste the top 3 KPI insights and 1 retention fix directly into your cross-channel executive report.',
              ],
              outputPreview: 'Cross-channel video scorecard distinguishing Search traffic vs. Browse discovery.',
            },
          ],
          practicalDemonstration: {
            title: 'Monthly Social Media Report Snapshot (Bean & Sprout Roasters)',
            scenario: 'End-of-month executive summary prepared for the café owner after 30 days of executing the Module 5 campaign.',
            steps: [
              'Headline Win: Reached 48,600 accounts (+64% MoM) driven by Reels and 4 local micro-influencer Collabs.',
              'KPI Table: Followers +412 (+18%) | Avg ERR 5.8% | Profile Visits 1,840 | Link/Quiz Clicks 312 | DM Keyword Leads 68 | Tracked Subscriptions 29 ($870 rev).',
              'Top 3 Posts: (1) "3 Bitter Coffee Mistakes" Reel (14.8K reach, 610 saves); (2) Bakery Collab Reel (9.4K reach, 92 follows); (3) Grind Size Carousel (5.2K reach, 412 saves).',
              'Bottom 2 Learnings: Generic "Weekend Open!" graphic hit only 390 reach—replace static flyers with people/product Reels.',
              'Next Month Tests: (1) Scale Collab Reels to 3/month, (2) Add Story FAQ sequences every Tuesday/Friday, (3) Launch a recurring "Ask a Roaster" series.',
            ],
            sampleOutput:
              'EXECUTIVE SUMMARY — MONTH 1\nReach: 48,600 (+64%) | ERR: 5.8% | Quiz Clicks: 312 | Tracked Orders: 29 ($870)\nCreator ROI: $450 fee -> 41.2K views ($10.92 CPM) + 4 reusable UGC clips\nPriority Next Month: Double down on "Mistake/How-To" Reels + 3 Local Collabs; retire static promo flyers.',
            note: 'Simulated reporting benchmark ideal for structuring Assignment 7.',
          },
          handsOnAssignment: {
            title: 'Creator Brief + 1-Page Executive KPI Report Template',
            instructions: [
              'Write a 1-page Influencer Outreach Message & Creative Brief for 1 ideal micro-influencer (include Deliverables, 3 Talking Points, Tracking Code/UTM, Disclosure, and Usage Rights).',
              'Build a 4-layer KPI Reporting Table comparing simulated Month 1 vs. Month 2 results (Reach, ERR %, Profile Visits, Clicks/DMs, Tracked Leads/Sales).',
              'Write a crisp 3-bullet "What Worked / What Didn’t / Next Month Plan" executive summary.',
            ],
            deliverable: 'Influencer Brief + Executive Social Report PDF/Doc.',
            estimatedMinutes: 35,
          },
          expectedPracticalOutput:
            'A complete collaboration brief protecting brand ROI plus an action-first monthly reporting deck free of vanity-metric bloat.',
          commonMistakes: [
            'Selecting influencers purely on follower count without checking audience location or comment authenticity.',
            'Forgetting to negotiate written usage rights before gifting/paying, making it illegal to reuse great UGC clips in ads.',
            'Skipping `#ad` / Paid Partnership disclosures, risking regulatory fines and eroding audience trust.',
            'Sending clients raw platform screenshots without explaining why numbers changed or what changes next month.',
          ],
          bestPractices: [
            'Calculate Creator CPM (`Fee ÷ Expected Targeted Views × 1000`) to compare creator deals objectively against paid ads.',
            'Issue unique UTM links AND unique promo codes per creator to capture both click-through and dark-social conversions.',
            'Always highlight 3 insights + 3 concrete actions on page 1 of every monthly report.',
            'Compare Month-over-Month (MoM) trends alongside Content Pillar averages so seasonal swings never cause false panic.',
          ],
          interviewQuestions: [
            {
              question: 'How do you spot fake followers or inflated engagement before hiring an influencer?',
              sampleAnswer:
                'I run four quick checks: (1) Engagement sanity check (abnormally high likes with almost zero comments, or vice versa), (2) Comment quality (generic "Nice!"/"🔥🔥" pod comments vs. specific topic questions), (3) Sudden unexplained follower spike patterns, and (4) Audience demographics—asking for a screenshot of their Instagram Insights top cities and age ranges before signing.',
            },
            {
              question: 'A client says "We got 50,000 views but zero sales—social media doesn’t work!" How do you respond?',
              sampleAnswer:
                'I break down the 4-layer funnel to pinpoint the exact drop-off: Views show discovery worked. Next I check Profile Visit rate (did the Reel hook the right buyer?), Profile-to-Follow/Link CTR (did the bio/offer convince them?), Landing Page/DM conversion (was there friction or pricing mismatch?), and self-reported dark social attribution. Fixing the broken bottleneck unlocks ROI instead of abandoning discovery.',
            },
          ],
          faqs: [
            {
              question: 'How do you calculate Influencer Campaign ROI simply?',
              answer:
                'Direct ROI = `(Tracked Revenue − Total Campaign Cost) ÷ Total Campaign Cost × 100`. For awareness campaigns where direct sales take longer, also compare Influencer CPM (`Cost ÷ Views × 1000`) against your typical Meta Ads CPM plus the saved studio cost of reusable UGC.',
            },
            {
              question: 'Should brands gift products for free or pay micro-influencers a flat fee?',
              answer:
                'Pure gifting works best for Nano-creators (1K–10K) when your product feels exciting and shareable—with no guaranteed script. Whenever you need guaranteed deliverables, specific hooks, deadlines, and ad usage rights, offer a fair flat fee (or hybrid fee + affiliate commission).',
            },
          ],
          lessonSummary:
            'Partnering with vetted micro-influencers borrows trusted niche attention and generates reusable UGC. Pair creator collaborations with a 4-layer analytics scorecard and concise, decision-oriented monthly reports so every campaign clearly proves business value.',
          quickFormulas: [
            {
              name: 'Creator CPM (Cost Per 1,000 Views)',
              formula: 'Total Creator Cost ÷ Targeted Views × 1,000',
              note: 'Compare directly against paid Meta Ads CPM ($8–$20 typical) to evaluate media efficiency.',
            },
            {
              name: 'Campaign ROI (%)',
              formula: '(Attributed Revenue − Campaign Cost) ÷ Campaign Cost × 100',
              note: 'Include product cost, shipping, and creator fees inside Campaign Cost for accurate margin tracking.',
            },
          ],
          qaItems: buildSixCategoryQA('m5-c6-l1', 'influencer-analytics-reporting', {
            basic: {
              q: 'Why do small businesses often achieve higher ROI with micro-influencers than mega-influencers?',
              a: 'Micro-influencers hold higher trust inside focused niches, drive stronger engagement rates, cost far less, and reach tighter target geographies/interests.',
              ex: 'Paying 4 local niche creators typically outperforms blowing the same fee on one unfocused celebrity post.',
              rw: 'An Austin coffee roaster’s $450 micro-creator campaign drove 29 direct box subscriptions, whereas a broad lifestyle shoutout drove almost zero local sales.',
              why: 'Audience relevance and perceived authenticity convert far better than raw follower count.',
            },
            intermediate: {
              q: 'What is the difference between a vanity metric and an actionable business KPI in social media reporting?',
              a: 'Vanity metrics (raw impressions, global likes) look impressive without linking to business decisions; actionable KPIs (non-follower reach %, ERR, saves/shares, UTM clicks, DM leads, tracked sales) show real funnel progress and guide next actions.',
              ex: 'Knowing a post earned 10,000 random views tells you little; knowing it drove 140 Austin profile visits and 19 booking DMs validates ROI.',
              rw: 'A B2B SaaS team shifted executive reporting from "total page likes" to "ICP carousel impressions + UTM demo bookings," immediately earning budget approval.',
              why: 'Business stakeholders invest in pipeline impact, not ego numbers.',
            },
            advanced: {
              q: 'Why must paid and organic usage rights be specified in writing before an influencer campaign launches?',
              a: 'Creators legally own copyright to the videos they film. Without written usage rights, reposting their Reel on your website or running Meta Ads behind it risks copyright disputes and takedowns.',
              ex: 'Securing 90-day paid whitelisting/UGC rights often triples the real ROI of a single creator fee.',
              rw: 'A skincare brand included 6-month paid ad usage rights upfront and scaled one micro-creator’s unboxing clip to $18,000 in profitable Meta Ads sales.',
              why: 'Protecting legal reuse maximizes long-term creative leverage.',
            },
            scenario: {
              q: 'A micro-influencer quotes $500 for 1 Reel. Their last 5 Reels averaged 12,000 views. How do you evaluate if the price is fair?',
              a: 'Calculate estimated CPM (`$500 ÷ 12,000 × 1,000 = $41.67 CPM`), check audience location/comments fit, and negotiate added value (Stories + Collab tag + 90-day UGC usage rights) or lower flat fee + affiliate commission.',
              ex: 'At $41.67 CPM purely for awareness it is steep—adding Story links, reusable ad rights, and a hybrid commission structure transforms unit economics.',
              rw: 'Counter-offering $250 + 15% affiliate code + 90-day usage rights aligned incentives cleanly for both parties.',
              why: 'Quantifying CPM and usage rights turns guesswork into disciplined media buying.',
            },
            interview: {
              q: 'How do you structure a monthly social media report for a busy founder who only has 3 minutes to read it?',
              a: 'Lead with a 1-page Executive Summary: 3 headline wins tied to business outcomes, a clean MoM KPI scorecard (Discovery -> Resonance -> Traffic -> Leads/Sales), Top 3 Winners explaining WHY they won, Bottom 2 Learnings, and 3 exact experiments for next month.',
              ex: 'Putting raw charts first buries the insight; answering "What happened? Why? What changes next?" demonstrates strategic leadership.',
              rw: 'Replacing a 20-page screenshot PDF with a crisp 2-page action report improved client comprehension and retention dramatically.',
              why: 'Clear interpretation makes marketers indispensable partners rather than mere post-schedulers.',
            },
            faq: {
              q: 'Should creators include `#ad` or Paid Partnership labels on gifted or paid collaborations?',
              a: 'Yes. Advertising authorities (like the FTC/ASA/ASCI) mandate clear disclosure of material connections, and transparent creators preserve long-term audience trust better than hidden ads.',
              ex: 'Use the platform’s native "Paid Partnership" tag plus `#ad` or `#gifted` visibly near the start of the caption.',
              rw: 'Major ecommerce brands require disclosure compliance inside every signed creator brief to protect brand reputation.',
              why: 'Transparency safeguards both legal compliance and community credibility.',
            },
          }),
        }),
      ],
    },
  ],

  // ===========================================================================
  // 7 PRACTICAL ASSIGNMENTS (a-m5-1 through a-m5-7)
  // ===========================================================================
  assignments: [
    {
      id: 'a-m5-1',
      moduleId: 'mod-5',
      chapterId: 'm5-c3',
      title: 'Sample Business Profile Setup & Branding Kit',
      objective:
        'Design a fully optimized, conversion-ready social media business profile blueprint and reusable visual/verbal brand kit for a real or simulated business.',
      businessScenario:
        'A local specialty business (such as Bean & Sprout Roasters, a boutique salon, a fitness studio, or a B2B SaaS startup) wants to relaunch its Instagram, Facebook, and LinkedIn presence because current visitors bounce without following or inquiring.',
      skillsToLearn: [
        'Voice-of-customer audience research',
        'Keyword-optimized profile setup (handle, Name field, bio, CTA)',
        'Pinned anchor post strategy & Story Highlight architecture',
        'Canva brand kit documentation (colors, fonts, tone of voice)',
      ],
      requiredTools: [
        { name: 'Canva', cost: 'Freemium', url: 'https://www.canva.com' },
        { name: 'Meta Business Suite', cost: 'Free', url: 'https://business.facebook.com' },
      ],
      requiredResources: [
        'Brand concept brief (or pick Bean & Sprout Roasters)',
        '10 public customer reviews/comments in your chosen niche for VoC phrases',
      ],
      requiresLiveAccountOrBudget: 'No paid budget or live client account required; build a clean portfolio mockup in Canva/Google Docs.',
      stepByStepInstructions: [
        'Collect 5–10 exact customer pain-point phrases from public Google/Amazon reviews or Reddit threads.',
        'Draft a 1-page Social Buyer Persona (Goals, Objections, Primary Platforms, Save Triggers).',
        'Write optimized profile copy: `@handle`, Searchable Name Field, 3-line Value Bio, single CTA + Link destination, and 4–6 Story Highlight titles.',
        'Design a circle-safe Profile Avatar (1080×1080 px) and matching Highlight covers in Canva.',
        'Lock your Social Brand Kit: 4 hex colors (Primary, Secondary, Accent, Neutral), 2 fonts (Headline + Body), and 3 "We Are / We Are Not" voice rules.',
        'Mock up 3 Pinned Anchor Post concepts (Brand Story, Social Proof, Core Offer/Start Here) and assemble everything into one clean presentation PDF or doc.',
      ],
      expectedOutput:
        'A polished 2–4 page Business Profile Blueprint + Visual/Verbal Brand Kit mockup passing the 3-second stranger test.',
      exampleOutput:
        'Name: Bean & Sprout | Fresh Roasted Coffee\nBio: Smooth, zero-bitterness coffee roasted Mondays.\n4,200+ home brewers • East Austin Café\nFind your roast in 30 sec ↓\nPalette: #2D1B14 / #FBF7F2 / #DB2777 / #1F2937 | Fonts: Playfair Display + Inter',
      submissionRequirements: [
        'PDF/Google Doc or shareable Canva link containing Profile Copy, Mockup Visual, Persona, and Brand Kit.',
        'List of at least 5 real VoC phrases that informed the bio/hooks.',
      ],
      evaluationCriteria: [
        'Bio clearly states audience, benefit/differentiator, proof, and single CTA.',
        'Searchable Name field includes a realistic niche or local keyword.',
        'Consistent typography, legible contrast, and restrained 4-color palette.',
        'Circle-safe avatar and coherent Highlight/Pin navigation.',
      ],
      evaluationChecklist: [
        'Buyer persona built with real Voice-of-Customer phrasing',
        'Searchable Name field + 3-line value bio completed',
        '4–6 Story Highlight names and cover icons designed',
        '3 Pinned anchor posts planned (Story, Proof, Offer)',
        'Canva brand kit defines 4 hex codes, 2 fonts, and voice rules',
      ],
      commonMistakes: [
        'Repeating only the brand name inside the searchable Name field.',
        'Using illegible script fonts or overcrowded logos clipped by the circular avatar mask.',
        'Writing a vague self-centered bio ("We are passionate about quality since 2020").',
      ],
      estimatedHours: 1,
    },
    {
      id: 'a-m5-2',
      moduleId: 'mod-5',
      chapterId: 'm5-c4',
      title: '15 Cohesive Social Media Post Designs',
      objective:
        'Design a portfolio-ready batch of 15 on-brand static graphics, carousels, proof cards, and Story/Cover frames inside Canva following strict grid consistency.',
      businessScenario:
        'Your chosen brand needs an entire month’s visual asset library built rapidly using repeatable templates so their feed immediately looks like an established, trustworthy company.',
      skillsToLearn: [
        'Multi-format aspect ratio discipline (4:5 feed, 9:16 Stories/Reel covers, 2:3 Pinterest optional)',
        'Visual hierarchy, whitespace, and mobile-first readability',
        'Template batching and grid balance planning',
      ],
      requiredTools: [
        { name: 'Canva', cost: 'Freemium', url: 'https://www.canva.com' },
      ],
      requiredResources: [
        'Your Brand Kit (colors, fonts, voice rules) from Assignment a-m5-1',
        'Royalty-free photography (Unsplash/Pexels/Canva Free)',
      ],
      stepByStepInstructions: [
        'Create a Canva workspace at `1080 × 1350 px` (4:5 portrait) for feed designs plus `1080 × 1920 px` for Story/Reel covers.',
        'Design 15 distinct assets balanced across pillars: 5 Educational/Tip posts (include at least one 5+ slide carousel counted as 1 asset or clearly numbered), 3 Social Proof/Review cards, 3 Brand/Culture/Quote graphics, 2 Offer/Promo cards, and 2 Reel Cover designs (center safe zone checked).',
        'Apply consistent margins (80px guides), your 4-color palette, and 2 brand fonts across every single frame.',
        'Arrange thumbnails inside a 3-column mock Instagram grid preview slide to check visual breathing room and contrast alternation.',
        'Pair each design with a concise 1–2 line summary caption + target CTA inside your submission notes.',
      ],
      expectedOutput:
        '15 high-resolution PNG designs (or single multi-page Canva deck) plus a 3-column Instagram grid preview confirming visual harmony.',
      exampleOutput:
        'Grid alternates light cream educational tips, dark espresso quote cards, and vibrant lifestyle photography—zero cluttered text walls.',
      submissionRequirements: [
        'Canva view-only share link or ZIP/PDF showcasing all 15 numbered designs.',
        '1 grid-preview mockup showing alternating visual rhythm.',
      ],
      evaluationCriteria: [
        'Exact adherence to locked brand colors and 2-font system.',
        'Readable mobile typography (no cramped small body copy).',
        'Balanced pillar mix (not 15 hard-sell promo flyers).',
        'Clean margins, balanced whitespace, and center-safe Reel covers.',
      ],
      evaluationChecklist: [
        '15 numbered designs completed across all required pillar types',
        'Proper dimensions used (1080×1350 feed, 1080×1920 covers/Stories)',
        'Consistent palette, typography, and margins verified',
        'Reel covers tested for center 1:1 / 4:5 profile crop safety',
        '3-column grid preview included',
      ],
      commonMistakes: [
        'Placing dark text directly over busy photos without a solid card or subtle gradient scrim.',
        'Using more than 3 fonts or introducing random neon colors outside the brand kit.',
        'Designing tiny headlines that become unreadable in a 3-column phone grid.',
      ],
      estimatedHours: 1.5,
    },
    {
      id: 'a-m5-3',
      moduleId: 'mod-5',
      chapterId: 'm5-c4',
      title: 'Plan & Script 5 High-Retention Reels',
      objective:
        'Develop a complete short-form video production sheet containing 5 shoot-ready Reel scripts engineered for strong 2-second triple hooks, pattern interrupts, and clear single CTAs.',
      businessScenario:
        'Your brand’s static graphics maintain warm followers, but non-follower discovery is flat. You have been tasked with planning a 5-Reel test sprint shootable in 90 minutes on a smartphone.',
      skillsToLearn: [
        'Triple hook scripting (Visual + On-Screen Text + Audio)',
        'Fast-paced B-roll and pattern-interrupt pacing',
        'Writing burned-in text captions and natural Social SEO keywords',
        'Designing varied Reel goals (Reach, Saves, Shares, Trust, Conversion)',
      ],
      requiredTools: [
        { name: 'Canva', cost: 'Freemium', url: 'https://www.canva.com' },
        { name: 'Instagram Insights', cost: 'Free' },
      ],
      requiredResources: [
        'VoC hook bank and audience pain points from Assignment a-m5-1',
        'Google Docs / Notion / Sheets script table template',
      ],
      stepByStepInstructions: [
        'Assign 5 distinct Reel frameworks: (1) Mistake/Myth-Busting, (2) Quick Tutorial/How-To, (3) Behind-the-Scenes Process, (4) Relatable POV/Story, and (5) Proof/Offer Demo.',
        'Build a script table for each Reel (`Timestamp | Visual Shot / B-Roll | Spoken Voiceover / Dialogue | On-Screen Hook Text | Audio Cue`).',
        'Keep every Reel between 15 and 45 seconds with visual shot cuts every 3–5 seconds.',
        'Write 2 alternative opening hooks per Reel so the creator can A/B test hooks easily.',
        'Add the full caption (strong <125-char hook, scannable value, ONE CTA), 6 tiered niche hashtags, and shooting props/lighting notes.',
      ],
      expectedOutput:
        'A production-ready 5-Reel Scripting Playbook covering visual shot lists, voiceovers, text overlays, alt hooks, captions, and SEO tags.',
      exampleOutput:
        'Reel #1 (24s — Mistake): 0–2s Close-up pouring scalding water | Text: "STOP doing this to your coffee!" | VO: "Boiling water burns the sweetness..." | CTA: "Comment RATIO for free chart."',
      submissionRequirements: [
        'Structured Doc/Sheet/PDF with all 5 timestamped Reel scripts, alt hooks, captions, and prop checklist.',
      ],
      evaluationCriteria: [
        'Zero slow "Hi guys!" greetings—every Reel opens with an immediate triple hook.',
        'Realistic smartphone-shootable shots with pattern interrupts every 3–5 seconds.',
        'Distinct strategic objective and single clear CTA assigned to each Reel.',
        'Captions formatted with mobile spacing and targeted Social SEO keywords.',
      ],
      evaluationChecklist: [
        '5 distinct Reel archetypes scripted (15–45s each)',
        'Triple hooks written for the opening 0–3 seconds',
        '2 alternative hook lines drafted per script',
        'B-roll shot list & props checklist included',
        'Captions + 1 clear CTA + 5–8 niche hashtags attached to every Reel',
      ],
      commonMistakes: [
        'Writing 2-minute rambling monologues with zero visual changes or B-roll cues.',
        'Using copyrighted trending audio cues without checking Business-account audio eligibility.',
        'Forgetting safe zones for on-screen text overlays.',
      ],
      estimatedHours: 1,
    },
    {
      id: 'a-m5-4',
      moduleId: 'mod-5',
      chapterId: 'm5-c5',
      title: '30-Day Multi-Platform Content Calendar',
      objective:
        'Architect a complete, balanced 30-day social media publishing calendar mapping platforms, formats, content pillars, hooks, CTAs, publish times, and KPI targets.',
      businessScenario:
        'Management wants to eliminate daily "what should we post today?" panic by approving one strategic 30-day calendar inside Google Sheets/Notion ready to load into Meta Business Suite.',
      skillsToLearn: [
        'Content pillar ratio balancing across a full month',
        'Multi-platform adaptation (Primary vs. Secondary channel)',
        'Coordinating Reels, Carousels, Proof, Offers, and Story arcs',
        'Mapping every asset to a primary metric and funnel stage',
      ],
      requiredTools: [
        { name: 'Meta Business Suite', cost: 'Free', url: 'https://business.facebook.com' },
        { name: 'Canva', cost: 'Freemium', url: 'https://www.canva.com' },
      ],
      requiredResources: [
        '15 post designs (`a-m5-2`) and 5 Reel scripts (`a-m5-3`) to plug straight into calendar slots',
      ],
      stepByStepInstructions: [
        'Create a spreadsheet/Notion database with columns: `Day # | Date | Platform | Format | Funnel Stage | Content Pillar | Hook / Topic | Caption Brief | Visual / Asset ID | CTA | Hashtag Set ID | Target KPI | Status`.',
        'Populate 30 consecutive days with at least 16–20 core Feed/Reel/LinkedIn/YouTube posts plus intentional Story-only engagement days (avoid empty unscheduled dead weeks).',
        'Verify balanced pillar ratios: ~40% Educate, ~25% Entertain/BTS/Community, ~20% Proof/Reviews, ~15% Conversion/Offers.',
        'Ensure zero back-to-back hard sales posts; alternate formats visually (Reel -> Carousel -> Proof -> Collab).',
        'Include a 1-page summary tab showing total posts per format, weekly batching schedule, and peak posting times chosen.',
      ],
      expectedOutput:
        'A clean, filterable 30-day calendar ready for client approval and Meta Business Suite scheduling.',
      exampleOutput:
        'Day 01 | IG + FB | Carousel | TOFU | Educate | "3 Grind Sizes Explained" | Asset: M5_C1 | CTA: Save | KPI: Saves/Reach\nDay 02 | IG Stories | 4-Frame Poll Arc | MOFU | Community | ...',
      submissionRequirements: [
        'Link/export (XLSX/CSV/PDF) of the full 30-day calendar + Pillar Breakdown summary tab.',
      ],
      evaluationCriteria: [
        'All 30 days thoughtfully mapped (posts + live Story/community days).',
        'Healthy 80/20 value-to-promotion ratio.',
        'Every entry names a specific format, hook, asset reference, single CTA, and measurable KPI.',
        'Smooth cross-platform adaptation instead of blind copy-paste.',
      ],
      evaluationChecklist: [
        '30-day matrix includes all 13 planning columns',
        'At least 16–20 core feed/Reel/video posts populated',
        'Story sequences & community days woven throughout',
        'Pillar ratio summary confirms ~40/25/20/15 balance',
        'At least 2 Collab/Partner or UGC slots scheduled',
      ],
      commonMistakes: [
        'Listing vague placeholders like "Coffee tip" instead of specific scroll-stopping hooks.',
        'Scheduling 6 promo posts in a single week or clustering all Reels on Mondays only.',
        'Forgetting to assign a unique KPI per post (Reach vs. Saves vs. Clicks vs. DMs).',
      ],
      estimatedHours: 1.5,
    },
    {
      id: 'a-m5-5',
      moduleId: 'mod-5',
      chapterId: 'm5-c4',
      title: 'Tiered Hashtag & Social SEO Keyword Strategy',
      objective:
        'Build a clean, searchable Social SEO keyword bank and 4 reusable tiered hashtag sets tailored to distinct content pillars—eliminating spammy generic tags.',
      businessScenario:
        'Your brand previously copied the same 30 generic hashtags (`#love #instagood #viral #fyp`) on every post, causing poor niche categorization and irrelevant bot comments.',
      skillsToLearn: [
        'Social SEO keyword mapping for captions, alt text, and video speech',
        'Tiered hashtag grouping (Niche, Problem/Audience, Local/Branded)',
        'Rotating sets cleanly to match individual post topics',
      ],
      requiredTools: [
        { name: 'Instagram Insights', cost: 'Free' },
        { name: 'YouTube Studio', cost: 'Free', url: 'https://studio.youtube.com' },
      ],
      requiredResources: [
        'Instagram search bar autocomplete, YouTube search suggestions, and Pinterest search bar (all free)',
      ],
      stepByStepInstructions: [
        'Use Instagram/YouTube/Pinterest search autocomplete to collect 20 high-intent natural keywords buyers actually search in your niche (e.g., "low acid coffee for pour over").',
        'Organize a master Hashtag Library containing 40–50 vetted tags sorted into 4 tiers: Broad Niche, Specific Sub-Niche, Audience/Problem, and Local/Branded (remove spam/banned tags).',
        'Build 4 plug-and-play Post Sets (6–8 hashtags each): Set A (Educational), Set B (Product/Offer), Set C (Local/Community), Set D (Behind-the-Scenes/Brand).',
        'Write 3 sample Alt-Text descriptions and natural keyword-rich opening captions showing how keywords work alongside hashtags.',
      ],
      expectedOutput:
        'A structured Hashtag & Social SEO Playbook containing 20 buyer keywords, 4 categorized tag sets, and 3 sample SEO-optimized captions/alt-texts.',
      exampleOutput:
        'Set A (Educational Brew Tips): #pourovercoffee #homebaristalife #coffeebrewingtips #lowacidcoffee #austincoffee #beanandsprout',
      submissionRequirements: [
        'Spreadsheet or structured PDF containing Search Keyword Bank, Tiered Tag Library, 4 Ready-to-Use Sets, and Alt-Text Examples.',
      ],
      evaluationCriteria: [
        'Zero irrelevant spam tags (`#follow4follow`, `#love`, `#instagood`).',
        'Clean 6–8 tag sizing per reusable set balancing discovery and niche relevance.',
        'Natural-language keywords integrated smoothly inside sample captions and alt text.',
      ],
      evaluationChecklist: [
        '20 autocomplete-validated Social SEO keywords documented',
        'Master hashtag library segmented into 4 clear tiers',
        '4 rotated post-specific hashtag sets (6–8 tags each)',
        '3 sample natural captions + descriptive image alt texts included',
      ],
      commonMistakes: [
        'Picking mega-tags with 50M+ posts exclusively where small brands disappear in 2 seconds.',
        'Pasting the exact same tag block onto unrelated posts (e.g., `#brewguide` on a hiring announcement).',
        'Stuffing keywords unnaturally at the cost of human readability.',
      ],
      estimatedHours: 0.75,
    },
    {
      id: 'a-m5-6',
      moduleId: 'mod-5',
      chapterId: 'm5-c5',
      title: '90-Day Organic Growth & Community Engagement Plan',
      objective:
        'Design an actionable 90-day roadmap combining repeatable growth loops, Collab partnerships, outbound engagement sprints, and a professional community management SLA.',
      businessScenario:
        'Your brand is starting from a modest baseline (e.g., 350 followers, low reach) and needs a realistic, spam-free organic plan to reach 1,500+ targeted followers and steady monthly leads in 90 days.',
      skillsToLearn: [
        'Phased 30-60-90 organic growth goal setting',
        'Repeatable content series & Collab partnership outreach',
        'Daily 20-minute outbound engagement routines',
        'Community management SLAs & crisis/complaint escalation SOPs',
      ],
      requiredTools: [
        { name: 'Meta Business Suite', cost: 'Free', url: 'https://business.facebook.com' },
        { name: 'LinkedIn', cost: 'Freemium', url: 'https://www.linkedin.com' },
      ],
      requiredResources: [
        'List of 10 complementary non-competing local or niche partner accounts/creators',
      ],
      stepByStepInstructions: [
        'Set realistic, non-vanity 90-day KPI targets split across Days 1–30 (Foundation), Days 31–60 (Discovery Acceleration), and Days 61–90 (Conversion Scaling).',
        'Design 2 named recurring content series (e.g., "Mistake Monday", "Founder Friday") and 1 Comment-to-DM lead-magnet loop.',
        'Build a 10-partner Collab/Micro-Influencer Target Sheet noting audience fit, overlap rationale, and 1 personalized Collab pitch DM.',
        'Create a repeatable 20-minute Daily Outbound Engagement Checklist (who to engage, how to write value-first comments).',
        'Write a Community Management SOP with response SLAs and scripted templates for 4 scenarios: Hot Lead, Praise, Public Complaint, and Spam/Troll.',
      ],
      expectedOutput:
        'A comprehensive 90-Day Organic Growth & Community Playbook ready for immediate team execution.',
      exampleOutput:
        'Day 1–30: Fix profile + ship 16 posts + 20m daily engagement -> 12K reach, 20 DMs.\nDay 31–60: Launch 2 Collab Reels + 2 micro-creators -> 28K reach, 45 DMs.\nDay 61–90: Double down on top 2 series + Story sales arcs -> 45K reach, 30 orders.',
      submissionRequirements: [
        'Structured 3–5 page PDF/Doc covering 30-60-90 milestones, recurring series, Collab sheet, daily routine, and SLA/crisis SOP.',
      ],
      evaluationCriteria: [
        'Realistic organic growth milestones (no "100K followers in 30 days" hype).',
        'Clear non-spammy daily engagement routine and genuine Collab outreach pitch.',
        'Empathetic, legally safe complaint/crisis protocol.',
        'Strong bridge between organic engagement and actual lead/sales capture.',
      ],
      evaluationChecklist: [
        '30-60-90 phased roadmap with measurable KPI targets',
        '2 named recurring content series + 1 DM lead-magnet loop defined',
        '10-account Collab/Creator outreach sheet + personalized pitch DM',
        '20-minute daily outbound engagement routine documented',
        '4-scenario Community Response SOP with SLAs completed',
      ],
      commonMistakes: [
        'Suggesting follow-for-follow pods, giveaway spam, or bought followers.',
        'Sending copy-paste generic Collab DMs ("Hey babe collab?").',
        'Leaving response times undefined or advising deletion of genuine customer complaints.',
      ],
      estimatedHours: 1.25,
    },
    {
      id: 'a-m5-7',
      moduleId: 'mod-5',
      chapterId: 'm5-c6',
      title: 'Final Social Media Marketing Campaign Report',
      objective:
        'Assemble all Module 5 deliverables into one cohesive, executive-ready end-to-end Social Media Marketing Campaign Deck demonstrating full-stack mastery from strategy to analytics reporting.',
      businessScenario:
        'You are pitching and presenting a complete flagship Social Media Marketing Campaign for a real or simulated client (Bean & Sprout Roasters, FlowDesk CRM, KalaCraft Pottery, or your own brand) to win a 6-month retainer.',
      skillsToLearn: [
        'End-to-end social campaign synthesis & executive storytelling',
        'Connecting strategy, creative, community, and influencers into one funnel',
        'Presenting a 4-layer analytics scorecard and realistic ROI projections',
        'Translating performance data into concrete next-month experiments',
      ],
      requiredTools: [
        { name: 'Canva', cost: 'Freemium', url: 'https://www.canva.com' },
        { name: 'Meta Business Suite', cost: 'Free', url: 'https://business.facebook.com' },
        { name: 'Instagram Insights', cost: 'Free' },
        { name: 'YouTube Studio', cost: 'Free', url: 'https://studio.youtube.com' },
        { name: 'LinkedIn', cost: 'Freemium', url: 'https://www.linkedin.com' },
      ],
      requiredResources: [
        'Completed outputs from Assignments a-m5-1 through a-m5-6',
        'Realistic simulated benchmark dataset (clearly labeled as Simulated Campaign Projection if no live brand account is used)',
      ],
      isFinalDeliverable: true,
      stepByStepInstructions: [
        'Section 1 — Executive Summary & Objectives: State brand overview, 90-day business goal, target KPIs, and primary/secondary channel choice rationale.',
        'Section 2 — Audience, Branding & Profile Transformation: Include Buyer Persona highlights, before/after bio + Name field, Highlight/Pin structure, and Canva Brand Kit.',
        'Section 3 — Creative Showcase & Reels Strategy: Embed a curated gallery of your 15 designs, 3-column grid mockup, top 2 Reel scripts, and Story sequence arc.',
        'Section 4 — 30-Day Calendar & Hashtag SEO System: Present a clean snapshot + link to your 30-day multi-platform calendar, pillar ratios, and rotated tag sets.',
        'Section 5 — Organic Growth, Community & Influencer Campaign: Summarize the 90-day growth loop, SLA protocol, 1 complete Micro-Influencer Brief, budget/CPM estimate, and tracking UTM/code.',
        'Section 6 — Analytics Scorecard & Executive Report: Build a 4-layer KPI table (Discovery -> Resonance -> Traffic -> Revenue/Leads), diagnose Top 3 Winners & Bottom 2 Learnings, and conclude with 3 prioritized experiments for Month 2.',
      ],
      expectedOutput:
        'A flagship 10–14 slide portfolio presentation deck (PDF/Canva deck) serving as your signature Social Media Marketing Campaign case study.',
      exampleOutput:
        'Clean magenta/neutral agency pitch deck covering Strategy -> Profile Makeover -> 15 Assets & 5 Reels -> 30-Day Calendar -> Creator Brief ($450 budget / $10.92 CPM) -> 4-Layer KPI Scorecard & Next Steps.',
      submissionRequirements: [
        'Single consolidated PDF or shareable Canva presentation deck (10–14 slides).',
        'Clearly label simulated performance metrics as "Simulated Benchmark Data" if no live brand account was used.',
        'Add finished project to your LMS Portfolio Builder as your Module 5 flagship piece.',
      ],
      evaluationCriteria: [
        'Cohesive strategic thread linking audience research -> creative -> growth -> measurable KPIs.',
        'Visual polish, executive readability, and zero text-heavy cluttered slides.',
        'Includes concrete influencer collaboration terms (disclosure, tracking, usage rights).',
        'Data storytelling leads to actionable next-month decisions—not raw vanity charts.',
      ],
      evaluationChecklist: [
        'Executive summary, goals, and 2-channel rationale included',
        'Persona, optimized profile blueprint, and Brand Kit integrated',
        '15 post designs + grid mockup + Reel scripting showcase included',
        '30-day calendar summary + Social SEO/hashtag sets included',
        'Micro-influencer brief (UTM, code, disclosure, rights) included',
        '4-layer KPI scorecard + Top/Bottom insights + 3 Month-2 tests included',
        'Simulated metrics clearly labeled (if applicable)',
      ],
      commonMistakes: [
        'Submitting 6 disconnected loose files without an executive narrative binding them together.',
        'Over-promising unrealistic vanity numbers instead of grounded commercial conversion funnels.',
        'Forgetting UTM links, promo codes, disclosure rules, or usage rights inside the creator campaign section.',
        'Ending the deck abruptly with metrics and zero recommended next actions.',
      ],
      estimatedHours: 2,
    },
  ],
  examQuestionIds: ['q-m5-1', 'q-m5-2', 'q-m5-3', 'q-m5-4', 'q-m5-5'],
};
