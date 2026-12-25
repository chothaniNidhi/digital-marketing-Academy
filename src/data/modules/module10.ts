import { Module } from '../../types/lms';
import { buildLesson, buildSixCategoryQA } from '../contentHelpers';

export const module10: Module = {
  id: 'mod-10',
  number: 10,
  code: 'MOD-10',
  title: 'AI for Digital Marketing + Capstone',
  shortTitle: 'AI & Capstone',
  description:
    'Master generative AI, prompt engineering, AI-assisted market research, SEO workflows, content and ad generation, automation, analytics interpretation, and rigorous human QAâ€”culminating in your portfolio-ready Integrated Digital Marketing Campaign Capstone.',
  durationHours: 6,
  theoryHours: 1.5,
  practicalHours: 4.5,
  difficulty: 'intermediate',
  skillKey: 'ai_tools',
  finalDeliverableTitle: 'Integrated Digital Marketing Campaign',
  accentColor: '#4f46e5',
  tools: [
    {
      name: 'ChatGPT',
      cost: 'Freemium',
      note: 'Ideal for structured prompt workflows, strategy briefs, copy variations, persona synthesis, and spreadsheet analysis.',
    },
    {
      name: 'Google Gemini',
      cost: 'Freemium',
      note: 'Strong for research synthesis, multi-document analysis, Google Workspace integration, and SEO outline generation.',
    },
    {
      name: 'Canva AI',
      cost: 'Freemium',
      note: 'Magic Studio tools for rapid social graphics, ad creative variants, Magic Resize, and AI image generation.',
    },
    {
      name: 'Free AI Workflow Tools',
      cost: 'Free',
      note: 'Combine Google Sheets, Make.com free tier, Zapier free tier, and Notion AI alternatives to automate repeatable marketing tasks.',
    },
  ],
  chapters: [
    {
      id: 'm10-c1',
      moduleId: 'mod-10',
      number: 1,
      title: 'Generative AI & Prompt Engineering',
      description:
        'Understand how generative AI transforms digital marketing execution and learn repeatable prompt engineering frameworks that produce brand-safe, high-converting outputs.',
      estimatedHours: 1,
      topicsCovered: [
        'Introduction to AI in Digital Marketing',
        'Generative AI Fundamentals',
        'Prompt Engineering Frameworks (RTF, CRAFT, Few-Shot, Chain-of-Thought)',
      ],
      lessons: [
        buildLesson({
          id: 'm10-c1-l1',
          moduleId: 'mod-10',
          chapterId: 'm10-c1',
          title: 'Generative AI Foundations & Prompt Engineering Frameworks',
          durationMinutes: 60,
          level: 'intermediate',
          introduction:
            'Artificial intelligence is no longer a futuristic add-on for enterprise teamsâ€”it is the daily co-pilot of modern performance marketers, copywriters, SEO strategists, and analysts. However, generic prompts create generic marketing that audiences ignore. In this lesson, you will learn how generative AI models work under the hood, where they fit inside a real marketing stack, and how to use structured prompt engineering frameworks to turn free tools like ChatGPT and Google Gemini into reliable strategic partners.',
          learningObjectives: [
            'Explain the difference between traditional predictive AI and generative AI across digital marketing workflows.',
            'Identify which marketing tasks should be AI-accelerated versus human-led.',
            'Apply structured prompt engineering frameworks (RTF, CRAFT, and Few-Shot) to consistently generate brand-aligned marketing outputs.',
            'Iterate, constrain, and evaluate AI responses using temperature-aware reasoning and output rubrics.',
          ],
          meaningAndDefinition:
            'Generative AI refers to machine learning models trained on vast corpora of text, images, audio, and code to produce original content that resembles human-created outputs based on probabilistic prediction. Prompt engineering is the structured practice of crafting instructions, context, examples, constraints, and output formats to steer a generative AI model toward accurate, relevant, and usable marketing deliverables.',
          detailedExplanation: [
            'Traditional AI in marketing has existed for over a decadeâ€”think predictive lead scoring, Google Ads Smart Bidding, Meta Advantage+ audience matching, and email send-time optimization. Those systems analyze historical data to predict a single number, class, or bid. Generative AI (Large Language Models like GPT-4o and Gemini, plus diffusion image models) goes further by synthesizing new assets: campaign concepts, landing page wireframes, ad hooks, customer survey summaries, and visual storyboards.',
            'The fundamental mental model for working with an LLM is next-token probability predictionâ€”not factual database retrieval. Because an LLM predicts the most statistically plausible next word given your prompt, vague inputs yield average, clichÃ©-ridden outputs ("unlock your potential," "in todayâ€™s fast-paced digital landscape"). Specificity collapses the probability distribution onto high-value expert language.',
            'To reliably avoid generic outputs, professionals use prompt frameworks rather than one-line questions. The RTF framework (Role, Task, Format) is fast for daily tasks. The CRAFT framework (Context, Role, Action, Format, Tone & Constraints) is ideal for campaign-critical assets where brand voice, audience sophistication, banned words, and channel limits matter.',
            'Advanced workflows layer Few-Shot Prompting (showing 2â€“3 examples of your exact winning copy before asking for new variations) and Chain-of-Thought Prompting (asking the model to analyze the audience pain point, map objections, and only then draft the copy). Together with iterative refinement, these techniques cut blank-page drafting time by 50â€“70% while elevating strategic rigor.',
          ],
          importantTerminology: [
            {
              term: 'Large Language Model (LLM)',
              definition: 'A deep learning model trained on massive text datasets to understand patterns and generate coherent human-like text.',
              example: 'ChatGPT (GPT models) and Google Gemini are LLMs widely used for copywriting, research, and ideation.',
            },
            {
              term: 'Prompt Engineering',
              definition: 'The deliberate design of inputsâ€”including role, context, examples, constraints, and formattingâ€”to guide AI output quality.',
              example: 'Specifying target persona, word count, CTA, and banned clichÃ©s instead of typing "write an Instagram caption."',
            },
            {
              term: 'Few-Shot Prompting',
              definition: 'Providing two or more real examples of desired inputs and outputs inside the prompt so the model mimics style and structure.',
              example: 'Pasting three top-performing email subject lines before asking for ten new variations.',
            },
            {
              term: 'Context Window',
              definition: 'The maximum amount of text (measured in tokens) an AI model can consider in a single conversation or prompt.',
              example: 'Pasting a brand style guide, product sheet, and customer reviews so every answer stays grounded.',
            },
            {
              term: 'Chain-of-Thought (CoT)',
              definition: 'Instructing the AI to reason step-by-step through strategy or logic before producing the final deliverable.',
              example: 'Asking the model to first list 5 buyer objections, then match a proof point to each, before drafting landing page copy.',
            },
            {
              term: 'Hallucination',
              definition: 'A confident, plausible-sounding statement generated by AI that is factually false, outdated, or fabricated.',
              example: 'An AI inventing a fake industry statistic or citing a non-existent research paper.',
            },
          ],
          howItWorks: [
            'Define the marketing goal and audience brief firstâ€”never open an AI tool without knowing the conversion objective.',
            'Select the right framework: RTF for quick drafts, CRAFT for client-facing deliverables, Few-Shot for strict brand voice matching.',
            'Supply source context: product features, ICP pain points, tone rules, platform character limits, and negative constraints ("do not use hype words").',
            'Generate structured outputs (tables, JSON, markdown sections) so copy can be reviewed and pasted into sheets or CMS tools.',
            'Run a two-pass refinement loop: ask the AI to critique its own output against your rubric, then apply human strategic editing.',
          ],
          whyBusinessesUseIt: [
            'Compresses first-draft creation time for campaigns, landing pages, ad tests, and SEO briefs from days to minutes.',
            'Enables small teams and solo freelancers to execute multi-channel creative testing previously reserved for full agencies.',
            'Improves personalization by adapting one core message across multiple buyer personas, funnel stages, and languages.',
            'Standardizes repeatable SOPs via saved prompt libraries that keep junior marketers aligned with brand standards.',
          ],
          typesAndCategories: [
            {
              name: 'Zero-Shot Prompting',
              description: 'Giving a direct instruction with no examples. Best for simple summarization, brainstorming, or formatting.',
              example: 'Summarize these 10 customer support transcripts into the top 3 recurring objections in a bulleted list.',
            },
            {
              name: 'Few-Shot Prompting',
              description: 'Embedding 2â€“5 gold-standard examples so the model captures cadence, length, and brand personality.',
              example: 'Here are 3 LinkedIn hooks that earned >4% CTR. Write 5 more using the same punchy rhythm for our SaaS webinar.',
            },
            {
              name: 'Role & Persona Prompting',
              description: 'Assigning an expert role (or asking the AI to role-play a skeptical customer) to sharpen output perspective.',
              example: 'Act as a skeptical B2B CFO reviewing this pricing page. List every unanswered ROI question.',
            },
            {
              name: 'CRAFT Framework',
              description: 'Context, Role, Action, Format, Tone & Constraintsâ€”the gold standard for campaign-grade deliverables.',
              example: 'Briefing ChatGPT with brand positioning, campaign KPI, audience stage, table format, and banned buzzwords.',
            },
          ],
          realWorldExamples: [
            {
              brandOrScenario: 'Roast & Bloom Specialty Coffee (D2C Subscription)',
              context: 'A small e-commerce coffee brand needed 15 ad angles targeting remote workers tired of bitter instant coffee.',
              outcome: 'By switching from a 1-line prompt to a CRAFT + Few-Shot prompt containing real customer reviews, the team generated 15 segmented hooks in 8 minutes and cut creative briefing time by 60%.',
              isSimulated: true,
            },
            {
              brandOrScenario: 'KestrelHR (B2B SaaS)',
              context: 'The marketing lead built a reusable prompt library for SDR outreach, webinar follow-ups, and LinkedIn carousels anchored to their messaging matrix.',
              outcome: 'All three junior marketers maintained consistent positioning across 4 channels without senior copywriter bottlenecks.',
              isSimulated: true,
            },
          ],
          professionalUseCases: [
            'Building a personal or agency Prompt Library categorized by funnel stage (TOFU, MOFU, BOFU).',
            'Stress-testing landing pages and ad offers by prompting the AI to act as an adversarial target buyer.',
            'Converting one approved founder interview or webinar transcript into 12+ channel-native assets.',
            'Translating technical product specs into benefit-led customer messaging frameworks.',
          ],
          toolsRequired: [
            { name: 'ChatGPT', cost: 'Freemium', purpose: 'Primary LLM workspace for CRAFT prompting, iteration, and reusable custom instructions.' },
            { name: 'Google Gemini', cost: 'Freemium', purpose: 'Secondary LLM for cross-checking drafts, Workspace Docs drafting, and research prompts.' },
            { name: 'Notion or Google Docs', cost: 'Free', purpose: 'Storing and versioning your team prompt library and brand voice guide.' },
          ],
          toolTutorials: [
            {
              toolName: 'ChatGPT',
              costType: 'Freemium',
              requiresLiveAccount: true,
              steps: [
                'Sign in to ChatGPT (free account) and start a dedicated chat titled "Brand Brief â€“ [Client Name]".',
                'Paste your concise Brand Voice Card (who you serve, 3 voice adjectives, 5 banned words, core proof points).',
                'Ask ChatGPT: "Confirm you understand this brand voice by summarizing it in 3 bullets. Wait for my next prompt."',
                'Run a CRAFT prompt asking for a markdown table of 5 value-proposition headlines grouped by buyer pain point.',
                'Follow up with a critique prompt: "Score each headline 1â€“10 on clarity, specificity, and emotional pull. Rewrite any below 8."',
              ],
              outputPreview: '| Pain Point | Headline | Word Count | Clarity Score |\n|---|---|---|---|\n| Bitter afternoon crash | Fresh-roasted focus without the 3 PM jitters | 8 | 9/10 |',
            },
            {
              toolName: 'Google Gemini',
              costType: 'Freemium',
              requiresLiveAccount: true,
              steps: [
                'Open Google Gemini and enable a clean thread for comparative testing.',
                'Paste the exact same CRAFT prompt you ran in ChatGPT to compare framing, tone, and structure.',
                'Ask Gemini to output 3 alternative angles using a different persuasion trigger (social proof, loss aversion, convenience).',
                'Export the best table directly into Google Sheets using the built-in export control.',
              ],
              outputPreview: 'Exported sheet containing 3 persuasion angles Ã— 3 headline variants ready for A/B testing.',
            },
          ],
          practicalDemonstration: {
            title: 'Upgrading a Weak Prompt into a Campaign-Ready CRAFT Prompt',
            scenario: 'Promoting a free 14-day trial of FlowDesk, a simulated project management app built for freelance designers.',
            steps: [
              'Start with the weak prompt: "Write a landing page hero for a project management app." Observe the generic output.',
              'Identify what is missing: target ICP, specific pain (chasing client feedback across WhatsApp and email), proof, CTA, word limit, banned clichÃ©s.',
              'Rewrite using CRAFT: Context (FlowDesk replaces scattered feedback threads), Role (Conversion Copywriter), Action (Write 3 hero headline + subheadline + CTA sets), Format (Markdown table), Tone & Constraints (Clear, warm, no words like "revolutionize," "seamless," or "empower").',
              'Review output and select the sharpest variant for A/B testing.',
            ],
            sampleOutput:
              'Weak Prompt Output:\n"Revolutionize Your Workflow with Seamless Project Management."\n\nCRAFT Prompt Output:\n- Headline: Stop chasing design approvals across five apps.\n- Subheadline: Share mockups, pin client feedback, and track sign-offs in one clean linkâ€”built for solo designers.\n- CTA: Start Free 14-Day Trial (No Card Needed)',
            note: 'Notice how constraints eliminate empty buzzwords and force concrete customer outcomes.',
          },
          handsOnAssignment: {
            title: 'Build a Reusable 5-Prompt Marketing Starter Kit',
            instructions: [
              'Pick one real or simulated business (e.g., local dental clinic, D2C skincare brand, or B2B software tool).',
              'Write a 10-line Brand Context Block covering audience, top 3 pains, core offer, tone, and 5 banned words.',
              'Convert one weak zero-shot prompt into a complete CRAFT prompt and run it in ChatGPT or Gemini.',
              'Run a Few-Shot version of a social hook prompt using 3 sample hooks you write or admire.',
              'Document before-and-after outputs in a clean Google Doc or Notion page.',
            ],
            deliverable: 'A 1â€“2 page Prompt Kit comparing weak vs. CRAFT vs. Few-Shot outputs with your commentary.',
            estimatedMinutes: 25,
          },
          expectedPracticalOutput:
            'A structured Prompt Engineering Starter Kit showing clear quality lift between vague zero-shot prompts and constrained CRAFT / Few-Shot prompts.',
          commonMistakes: [
            'Asking for everything in one massive prompt without specifying audience, stage, or output format.',
            'Accepting the very first AI response instead of running a critique-and-refine pass.',
            'Forgetting negative constraints, resulting in clichÃ© phrases like "game-changer" or "elevate your brand."',
            'Treating an LLM like a search engine for live stats, prices, or competitor updates without verification.',
          ],
          bestPractices: [
            'Maintain a reusable Brand Context Block and paste it at the start of every new campaign thread.',
            'Use structured formats (tables, numbered lists, character-count columns) to speed up team review.',
            'Always run a self-critique step asking the model to identify weak claims, jargon, or fluff.',
            'Compare outputs across at least two models (ChatGPT and Gemini) for high-stakes messaging.',
          ],
          interviewQuestions: [
            {
              question: 'What is the difference between predictive AI and generative AI in digital marketing?',
              sampleAnswer: 'Predictive AI analyzes historical data to forecast outcomes or optimize bids (like Smart Bidding or churn scoring), while generative AI creates new assets such as copy, outlines, visuals, and structured briefs from probabilistic patterns.',
            },
            {
              question: 'Walk me through how you structure a high-performing marketing prompt.',
              sampleAnswer: 'I use CRAFT: Context (brand, ICP, funnel stage), Role (specialist perspective), Action (exact task), Format (table/bullets/char limits), and Tone & Constraints (voice rules and banned clichÃ©s), often paired with 2â€“3 Few-Shot examples.',
            },
          ],
          faqs: [
            {
              question: 'Do I need paid ChatGPT Plus or Gemini Advanced to learn prompt engineering?',
              answer: 'No. Every core prompting frameworkâ€”CRAFT, Few-Shot, Chain-of-Thought, and self-critique loopsâ€”works effectively on the free tiers of ChatGPT and Google Gemini.',
            },
            {
              question: 'Why does the same prompt sometimes give different results?',
              answer: 'Generative models sample probabilistically across likely next tokens. Adding strict context, examples, and formatting rules narrows the variance significantly.',
            },
          ],
          lessonSummary:
            'Generative AI multiplies the speed of strong marketersâ€”it does not replace marketing strategy. Mastering CRAFT, Few-Shot, and Chain-of-Thought prompting transforms generic chat tools into reliable, brand-safe production partners.',
          quickFormulas: [
            {
              name: 'CRAFT Prompt Formula',
              formula: 'Context + Role + Action + Format + Tone & Constraints',
              note: 'Use for campaign assets, landing pages, emails, and client deliverables.',
            },
            {
              name: 'RTF Prompt Formula',
              formula: 'Role + Task + Format',
              note: 'Fast shorthand for internal brainstorming, summaries, and quick variations.',
            },
          ],
          qaItems: buildSixCategoryQA('m10-c1', 'prompt-engineering', {
            basic: {
              q: 'What does the "F" stand for in the RTF prompt framework?',
              a: 'Formatâ€”specifying exactly how the output should be structured (e.g., table, bullets, email, JSON, or word count).',
              ex: 'RTF stands for Role, Task, and Format. Specifying Format prevents walls of unusable text and makes copy immediately actionable.',
              rw: 'Asking for a "markdown table with Column A: Hook, Column B: CTA, Column C: Character Count" lets you paste directly into Google Sheets.',
              why: 'Format removes ambiguity about how the deliverable will be consumed in your workflow.',
            },
            intermediate: {
              q: 'When should you use Few-Shot Prompting instead of Zero-Shot Prompting?',
              a: 'When exact brand voice, cadence, headline rhythm, or specialized output structure matters.',
              ex: 'Zero-shot works for summarizing notes, but Few-Shot embeds 2â€“5 concrete examples so the model mirrors proven patterns rather than guessing.',
              rw: 'Pasting three high-CTR paid social hooks before requesting ten new hooks preserves punchiness and length discipline.',
              why: 'Concrete examples constrain probabilistic output far more reliably than adjectives like "write something catchy."',
            },
            advanced: {
              q: 'Why does Chain-of-Thought prompting improve conversion copywriting?',
              a: 'It forces the model to reason through buyer awareness, objections, and proof points before generating final copy.',
              ex: 'Direct drafting encourages surface-level slogans. Two-step reasoning grounds each headline and section in a specific psychological friction.',
              rw: 'Asking the model to map 5 skeptical buyer objections, attach proof for each, and then draft an FAQ section yields higher-converting landing pages.',
              why: 'Intermediate strategic tokens become context that guides the final copy generation tokens.',
            },
            scenario: {
              q: 'A teammate complains that ChatGPT outputs "robotic, hyped-up copy" for your B2B SaaS brand. What three prompt fixes do you apply?',
              a: 'Add a Brand Context Block with tone rules, specify negative constraints (banned hype words), and include 2â€“3 real human-written Few-Shot samples.',
              ex: 'Generic prompts default to overused internet marketing phrasing. Negative constraints strip clichÃ©s while real samples recalibrate cadence.',
              rw: 'Banning "revolutionize, unleash, seamless, game-changer" and adding two real newsletter intros immediately restores human voice.',
              why: 'All three changes directly narrow the modelâ€™s sampling distribution toward authentic B2B writing.',
            },
            interview: {
              q: 'How do you prevent an AI tool from hallucinating statistics when writing marketing assets?',
              a: 'Instruct it to never invent data, insert explicit [VERIFY STAT] placeholders instead, ground prompts in pasted source data, and manually verify every claim.',
              ex: 'LLMs predict plausible numbers, not verified facts. Explicit placeholder rules plus grounding documents cut hallucination risk dramatically.',
              rw: 'Adding "Only cite figures present in the attached PDF; mark any missing stat as [NEEDS SOURCE]" keeps drafts audit-ready.',
              why: 'Combining prompt constraints with human verification separates professional workflows from risky shortcuts.',
            },
            faq: {
              q: 'Which free AI tool is better for digital marketing: ChatGPT or Google Gemini?',
              a: 'Both excelâ€”use ChatGPT for structured copy iteration and reusable prompts, and Gemini for Google Workspace drafting, research synthesis, and cross-checking.',
              ex: 'No single model wins every task. Using two models to compare angles reduces bias and catches weak arguments.',
              rw: 'Marketers often draft campaign messaging in ChatGPT and refine/export research tables to Sheets via Gemini.',
              why: 'Tool agility beats vendor lock-in because free tiers evolve rapidly.',
            },
          }),
          quickQuizIds: ['q-m10-1'],
        }),
      ],
    },
    {
      id: 'm10-c2',
      moduleId: 'mod-10',
      number: 2,
      title: 'AI-Assisted Market Research & SEO',
      description:
        'Accelerate customer research, competitor positioning audits, keyword clustering, search intent mapping, and SEO content briefs with AI-assisted workflows.',
      estimatedHours: 1,
      topicsCovered: [
        'AI-Assisted Market Research & Voice-of-Customer Synthesis',
        'AI SEO Keyword Clustering & Content Outline Workflows',
      ],
      lessons: [
        buildLesson({
          id: 'm10-c2-l1',
          moduleId: 'mod-10',
          chapterId: 'm10-c2',
          title: 'AI-Assisted Market Research, Personas & SEO Workflows',
          durationMinutes: 60,
          level: 'intermediate',
          introduction:
            'Every winning campaign begins with deep market intelligence: what customers actually complain about, how competitors position themselves, and what searchers truly intend to buy. Traditionally, synthesizing hundreds of reviews or clustering 500 keywords took days of manual spreadsheet work. In this lesson, you will learn how to pair real primary data with ChatGPT and Google Gemini to run lightning-fast market research and build search-intent-driven SEO briefsâ€”without relying on AI-guessed search volumes.',
          learningObjectives: [
            'Synthesize raw customer reviews, surveys, and interview transcripts into structured Voice-of-Customer (VoC) insights using AI.',
            'Build evidence-backed buyer personas and competitor positioning matrices instead of fictional stereotypes.',
            'Cluster raw keyword exports from free SEO tools by topic and search intent.',
            'Generate comprehensive SEO content briefs and outlines grounded in SERP analysis and E-E-A-T principles.',
          ],
          meaningAndDefinition:
            'AI-assisted market research uses LLMs to extract themes, sentiment, objections, and positioning gaps from real human-generated source texts (reviews, forums, call notes, competitor pages). AI SEO workflows use language models to organize verified keyword data into topic clusters, map search intent, identify semantic subtopics, and create structured content outlines that human experts enrich with original insights.',
          detailedExplanation: [
            'The golden rule of AI market research is "Ground First, Synthesize Second." Never ask ChatGPT "Create a buyer persona for yoga moms" from scratchâ€”that produces hollow stereotypes. Instead, collect 20â€“50 real public reviews (Amazon, Google Maps, G2, Reddit threads, or internal sales call transcripts), strip personally identifiable data, and ask the AI to extract exact recurring phrases grouped by Trigger Event, Desired Outcome, Friction/Objection, and Switching Cost.',
            'For competitor positioning analysis, paste the hero copy, pricing tiers, and FAQ sections of 3â€“4 competitors into Gemini or ChatGPT. Ask for a comparison matrix highlighting Value Proposition, Target Segment, Proof Mechanisms, and Messaging Gaps ("white space" no competitor clearly owns). That gap becomes your campaign differentiator.',
            'In SEO, AI is brilliant at language organization and terrible at live quantitative metrics. Always pull real keyword data first using free tools (Google Search Console, Google Keyword Planner, AnswerThePublic, or Google Autosuggest). Then paste your keyword list into ChatGPT/Gemini to group keywords by semantic topic cluster, label search intent (Informational, Commercial Investigation, Transactional, Navigational), and spot cannibalization risks.',
            'Finally, transform your target cluster into an editorial SEO Content Brief: primary keyword, secondary entities, search intent, recommended H1/H2/H3 hierarchy, questions to answer for Featured Snippets/People Also Ask, internal linking targets, and mandatory original expertise prompts ("Insert real pricing example" or "Add founder quote") so the article satisfies Googleâ€™s E-E-A-T guidelines.',
          ],
          importantTerminology: [
            {
              term: 'Voice-of-Customer (VoC)',
              definition: 'The exact words, phrases, frustrations, and desires customers use when describing their problem and your solution.',
              example: 'Review phrase: "I wasted two hours every Friday chasing invoices."',
            },
            {
              term: 'Topic Cluster',
              definition: 'A group of semantically related keywords organized around one core pillar topic and supporting cluster articles.',
              example: 'Pillar: "Email Marketing Guide" supported by "welcome sequence templates" and "email deliverability checklist."',
            },
            {
              term: 'Search Intent',
              definition: 'The underlying goal behind a userâ€™s queryâ€”learning, comparing, buying, or navigating to a specific site.',
              example: '"Best CRM for freelancers" signals Commercial Investigation, not a definition blog post.',
            },
            {
              term: 'E-E-A-T',
              definition: 'Googleâ€™s quality evaluation concepts: Experience, Expertise, Authoritativeness, and Trustworthiness.',
              example: 'Adding first-hand screenshots, real test results, and author credentials to an AI-outlined draft.',
            },
            {
              term: 'Messaging White Space',
              definition: 'A meaningful buyer need or angle that competitors fail to address clearly in their positioning.',
              example: 'All competitors advertise "enterprise features," leaving "zero-setup in 10 minutes" wide open.',
            },
          ],
          howItWorks: [
            'Collect raw, verified source data first: customer reviews, support logs, competitor URLs, or keyword exports.',
            'Anonymize any sensitive customer names, emails, or account IDs before pasting into public AI tools.',
            'Run extraction prompts that preserve verbatim customer quotes alongside summarized themes.',
            'Cluster exported SEO keywords by search intent and assign each cluster to ONE dedicated target URL.',
            'Draft an SEO content brief specifying outline, FAQs, schema suggestions, internal links, and required human proof.',
          ],
          whyBusinessesUseIt: [
            'Turns hours of messy manual review tagging and spreadsheet clustering into structured 10-minute workflows.',
            'Prevents keyword cannibalization by cleanly assigning intents and URLs before writers draft a word.',
            'Anchors ads, landing pages, and blog content in authentic customer language rather than internal jargon.',
            'Produces repeatable, writer-ready SEO briefs that improve ranking consistency and editorial speed.',
          ],
          typesAndCategories: [
            {
              name: 'VoC Sentiment & Theme Mining',
              description: 'Categorizing real reviews or survey answers into pains, triggers, benefits, and objections.',
              example: 'Tagging 40 G2 reviews into a ranked frequency table of top 5 churn triggers.',
            },
            {
              name: 'Competitor Messaging Teardown',
              description: 'Side-by-side analysis of competitor headlines, offers, guarantees, and pricing framing.',
              example: 'Comparing 4 local solar installers to discover none highlight post-installation maintenance timelines.',
            },
            {
              name: 'Keyword Clustering & Intent Mapping',
              description: 'Grouping 50â€“300 verified keywords into unique URL briefs labeled Informational/Commercial/Transactional.',
              example: 'Merging "dog anxiety chews," "calming chews for dogs," and "dog calming treats" into one commercial page.',
            },
            {
              name: 'SEO Content Brief Generation',
              description: 'Creating structured H2/H3 outlines, semantic entities, FAQ blocks, and E-E-A-T prompts.',
              example: 'Building a 1,500-word brief targeting "local SEO checklist for clinics."',
            },
          ],
          realWorldExamples: [
            {
              brandOrScenario: 'ClearPath Dental Studio (Simulated Local Business)',
              context: 'The clinic exported 60 Google reviews (4-star and 5-star plus 10 competitor 2-star reviews) and pulled 45 keywords from Google Keyword Planner.',
              outcome: 'AI synthesis surfaced "transparent upfront pricing" and "anxiety-free explainers" as the #1 gap; restructuring their service pages around those exact clusters increased consultation bookings by an estimated 24% in quarterly projections.',
              isSimulated: true,
            },
            {
              brandOrScenario: 'Northwind Logistics Software',
              context: 'Content team exported 220 queries from Google Search Console showing impressions on positions 8â€“25.',
              outcome: 'Clustering those queries into 6 refresh briefs and adding missing H2 FAQ sections doubled organic CTR on two pillar pages without writing brand-new articles.',
              isSimulated: true,
            },
          ],
          professionalUseCases: [
            'Onboarding a new client quickly with an evidence-backed VoC and Competitor Positioning Snapshot.',
            'Turning Search Console "striking distance" queries into prioritized SEO content refresh briefs.',
            'Building ICP objection matrices to feed directly into landing page FAQs and retargeting ads.',
            'Generating structured content calendars organized by pillar topics and buyer funnel stage.',
          ],
          toolsRequired: [
            { name: 'ChatGPT', cost: 'Freemium', purpose: 'Clustering keyword lists, synthesizing anonymized reviews, and drafting structured SEO briefs.' },
            { name: 'Google Gemini', cost: 'Freemium', purpose: 'Long-context document review, summarizing competitor text, and direct Sheets export.' },
            { name: 'Google Keyword Planner / Search Console', cost: 'Free', purpose: 'Providing real, verified keyword volume, query impressions, and click data.' },
          ],
          toolTutorials: [
            {
              toolName: 'ChatGPT',
              costType: 'Freemium',
              requiresLiveAccount: true,
              steps: [
                'Export 30â€“50 keywords from Google Keyword Planner or collect them manually from Google Autosuggest.',
                'Paste the list into ChatGPT with the prompt: "Group these keywords into topic clusters where every keyword in a cluster can be satisfied by ONE page. Return a table: Cluster Name | Primary Keyword | Supporting Keywords | Search Intent | Recommended Content Type."',
                'Select one high-priority cluster and request a full SEO Content Brief including title tag (â‰¤60 chars), meta description (â‰¤155 chars), H2/H3 outline, 4 PAA FAQs, and 3 human E-E-A-T proof prompts.',
                'Cross-check the outline against the live top 3 Google SERP results to ensure you didnâ€™t miss a key subtopic.',
              ],
              outputPreview: '| Cluster Name | Primary Keyword | Intent | Content Type |\n|---|---|---|---|\n| Pricing Guide | accounting software cost | Commercial | Comparison Page |',
            },
            {
              toolName: 'Google Gemini',
              costType: 'Freemium',
              requiresLiveAccount: true,
              steps: [
                'Collect 20 anonymized customer reviews (positive + negative) for your niche.',
                'Paste them into Gemini with instructions: "Extract ONLY insights explicitly supported by these reviews. Create 4 columns: Theme, Exact Quote, Frequency Count, Marketing Angle Idea."',
                'Verify that every quoted line genuinely exists in your pasted dataset (spot-check 3 quotes).',
                'Export the matrix to Google Sheets to guide headline writing in Module 10 Chapter 3.',
              ],
              outputPreview: 'VoC matrix linking verbatim customer frustration directly to actionable ad and landing page hooks.',
            },
          ],
          practicalDemonstration: {
            title: 'Clustering 12 Raw Keywords into Actionable SEO Briefs',
            scenario: 'An online plant-care shop selling indoor plant kits wants to plan blog and collection pages.',
            steps: [
              'Start with raw keywords: "best indoor plants for low light," "low light houseplants," "monstera yellow leaves," "why are my monstera leaves turning yellow," "buy low light plant bundle," "indoor plant delivery," "how often to water snake plant," "snake plant care guide."',
              'Apply AI clustering prompt labeling Intent and Target URL Type.',
              'Review for cannibalization: ensure both "monstera yellow leaves" queries map to ONE troubleshooting guide rather than two competing posts.',
              'Generate the H2/H3 outline for the top Commercial cluster and flag where real store photos should be inserted.',
            ],
            sampleOutput:
              'Cluster 1 (Commercial Collection): "buy low light plant bundle", "indoor plant delivery" â†’ /collections/low-light-plants\nCluster 2 (Commercial Guide): "best indoor plants for low light", "low light houseplants" â†’ /blog/best-low-light-indoor-plants\nCluster 3 (Informational Fix): "monstera yellow leaves", "why are my monstera leaves turning yellow" â†’ /blog/monstera-yellow-leaves-fix\nCluster 4 (Informational Care): "snake plant care guide", "how often to water snake plant" â†’ /blog/snake-plant-care-guide',
            note: 'Never ask AI to invent monthly search volumes; pair clusters with Google Keyword Planner or Search Console exports.',
          },
          handsOnAssignment: {
            title: 'Create an AI-Synthesized VoC Matrix & 1 Complete SEO Brief',
            instructions: [
              'Gather 15 real public reviews for a product/service category (removing any personal names).',
              'Use Gemini or ChatGPT to generate a 4-column VoC matrix with verbatim quotes.',
              'Collect 15 real keywords via Google Autosuggest or Keyword Planner and cluster them by intent.',
              'Generate one writer-ready SEO Content Brief including H2/H3 headings, meta tags, FAQ questions, and 3 E-E-A-T human-proof prompts.',
            ],
            deliverable: 'Google Sheet or Doc containing the VoC matrix, Keyword Cluster Table, and 1 SEO Content Brief.',
            estimatedMinutes: 25,
          },
          expectedPracticalOutput:
            'A verified, evidence-grounded VoC table, cannibalization-free keyword clusters, and a structured SEO brief ready for drafting.',
          commonMistakes: [
            'Asking AI to estimate keyword search volume or keyword difficulty instead of pulling live tool data.',
            'Generating generic personas with zero real customer reviews, transcripts, or survey data.',
            'Pasting unredacted private customer emails, phone numbers, or confidential client contracts into public LLMs.',
            'Publishing AI-generated SEO outlines without checking live top-ranking SERP pages.',
          ],
          bestPractices: [
            'Separate quantitative data gathering (SEO/analytics tools) from qualitative synthesis (AI LLMs).',
            'Always request exact verbatim quotes alongside summarized themes so insights remain auditable.',
            'Embed explicit [ADD REAL EXAMPLE / DATA / SCREENSHOT] placeholders inside every SEO brief.',
            'Assign exactly one primary URL per search-intent cluster to eliminate internal competition.',
          ],
          interviewQuestions: [
            {
              question: 'Can you trust search volumes or keyword difficulty numbers generated directly by ChatGPT?',
              sampleAnswer: 'No. Base LLMs do not have access to live search engine volume databases and will hallucinate numbers. Always extract quantitative metrics from Google Keyword Planner, Search Console, or SEO tools first, then use AI to cluster and map intent.',
            },
            {
              question: 'How do you make AI-assisted market research genuinely credible for a client?',
              sampleAnswer: 'By grounding the prompt in real anonymized primary sourcesâ€”reviews, support tickets, call transcripts, and competitor copyâ€”and demanding verbatim quote citations rather than letting the model invent hypothetical personas.',
            },
          ],
          faqs: [
            {
              question: 'Is pasting customer data into free AI tools safe for privacy?',
              answer: 'Never paste personally identifiable information (names, emails, addresses) or confidential contracts into free consumer AI plans. Always anonymize datasets and review workspace data-sharing settings.',
            },
            {
              question: 'What is the fastest way to check search intent for a cluster?',
              answer: 'Ask AI for an initial intent hypothesis, then manually Google the primary keyword in an incognito tab to confirm whether the top results are blogs, comparison tables, or product pages.',
            },
          ],
          lessonSummary:
            'AI excels at synthesizing unstructured customer language and structuring keyword data into intent-mapped SEO briefsâ€”as long as real data goes in and live SERP checks validate what comes out.',
          qaItems: buildSixCategoryQA('m10-c2', 'ai-market-research-seo', {
            basic: {
              q: 'What is the safest role for AI in keyword research?',
              a: 'Grouping real exported keywords into semantic topic clusters, labeling search intent, and drafting SEO content outlines.',
              ex: 'AI processes language semantics brilliantly but lacks live access to search volume databases.',
              rw: 'Export 150 queries from Google Search Console, then ask ChatGPT to cluster them into 6 distinct URL briefs.',
              why: 'Pairing verified tool data with LLM language clustering maximizes speed without inventing fake metrics.',
            },
            intermediate: {
              q: 'How do you prevent an AI-generated buyer persona from sounding like a clichÃ©?',
              a: 'Feed it 20â€“50 anonymized real reviews, survey answers, or sales call notes and require verbatim customer quotes for every trait.',
              ex: 'Un-grounded prompts recycle stereotypes ("busy mom Sarah who loves coffee"). Grounded synthesis surfaces genuine buying triggers and objections.',
              rw: 'Mining 30 competitor 2-star reviews reveals exact switching frustrations like "slow onboarding" or "hidden fees."',
              why: 'Real input text anchors the output in verifiable market reality.',
            },
            advanced: {
              q: 'How should an SEO content brief enforce E-E-A-T when writers use AI assistance?',
              a: 'Build mandatory human-proof slots into the briefâ€”such as original screenshots, first-hand test metrics, SME quotes, and unique comparison criteria.',
              ex: 'Pure AI rewrites summarize existing consensus content with zero net-new value. Structured proof slots differentiate the article for users and search engines.',
              rw: 'Adding a brief section: "[SME Input Needed: Share one real client mistake when setting up GA4 tags]" turns a generic guide into authoritative content.',
              why: 'Google rewards demonstrated first-hand experience and original value, not automated paraphrasing.',
            },
            scenario: {
              q: 'Your AI tool grouped "CRM pricing" and "what is a CRM" into the same blog post outline. What went wrong?',
              a: 'It mixed Commercial/Transactional intent with Informational intent, hurting relevance and conversion potential for both queries.',
              ex: 'A beginner searching "what is a CRM" wants an explainer, while someone searching "CRM pricing" wants tier comparisons and CTAs.',
              rw: 'Split them into two pages: an educational guide (/blog/what-is-a-crm) and a pricing comparison page (/pricing), linked internally.',
              why: 'Each distinct search intent deserves a tailored page format matching what live SERPs reward.',
            },
            interview: {
              q: 'Describe your end-to-end AI workflow for auditing a competitorâ€™s positioning.',
              a: 'I capture anonymized hero text, pricing tiers, core features, and top negative reviews for 3 competitors, run a comparison table prompt highlighting claims vs. proof, and identify messaging white space.',
              ex: 'This combines real competitive evidence with rapid pattern recognition in under 20 minutes.',
              rw: 'Spotting that three competitors promote "enterprise security" while none promise "live 15-minute migration support" creates a sharp campaign hook.',
              why: 'It delivers strategic differentiation instead of a shallow feature checklist.',
            },
            faq: {
              q: 'Should I check Googleâ€™s live search results after AI builds an SEO outline?',
              a: 'Yesâ€”always scan the top 3â€“5 ranking pages to confirm content format (listicle vs. guide vs. tool), subtopics covered, and gaps you can outperform.',
              ex: 'SERPs reflect real user satisfaction signals that static LLM knowledge cannot verify.',
              rw: 'If all top results are interactive calculators or step-by-step checklists, a fluffy essay will struggle to rank.',
              why: 'SERP alignment ensures your outline actually matches reader expectations.',
            },
          }),
          quickQuizIds: ['q-m10-2'],
        }),
      ],
    },
    {
      id: 'm10-c3',
      moduleId: 'mod-10',
      number: 3,
      title: 'AI Content, Social Media, Ads & Image Generation',
      description:
        'Build scalable multi-channel production workflows for long-form content, social media calendars, direct-response ad copy, and AI-assisted visual creatives.',
      estimatedHours: 1.5,
      topicsCovered: [
        'AI Content Generation & Repurposing Engines',
        'AI Social Media Planning & Batch Creation',
        'AI Ad Copywriting & Hook Testing Matrices',
        'AI Image Generation & Creative Direction (Canva AI)',
      ],
      lessons: [
        buildLesson({
          id: 'm10-c3-l1',
          moduleId: 'mod-10',
          chapterId: 'm10-c3',
          title: 'Multi-Channel AI Content, Social, Ad Copy & Visual Production',
          durationMinutes: 90,
          level: 'intermediate',
          introduction:
            'Once strategy and research are locked, execution velocity determines how quickly you learn what resonates with your audience. AI lets a lean marketer build a complete 30-day social calendar, test 12 distinct paid ad angles, repurpose one cornerstone asset across four channels, and produce scroll-stopping visual concepts in Canva AIâ€”all inside a single afternoon. The secret is creative direction: treating AI like a tireless junior creative team working under your clear strategic brief.',
          learningObjectives: [
            'Turn one cornerstone asset (blog, video, or brief) into a cohesive multi-channel content batch using a Repurposing Matrix.',
            'Plan a balanced 4-week social media calendar aligned with content pillars and funnel stages.',
            'Write structured direct-response ad copy variations across Meta and Google Search character limits using proven frameworks (PAS, AIDA, BAB).',
            'Craft descriptive visual prompts and apply Canva AI Magic Studio tools to generate on-brand creative variations safely.',
          ],
          meaningAndDefinition:
            'AI-assisted content production is the systematic generation and adaptation of text and visual marketing assetsâ€”blogs, emails, social posts, ad variants, and imagesâ€”from a single approved strategic brief. Instead of generating disconnected one-off posts, marketers orchestrate content engines that maintain consistent positioning while matching native platform formats and creative testing matrices.',
          detailedExplanation: [
            'High-performing content teams use the "Core-to-Spoke" Repurposing Engine: start with one deeply researched, human-reviewed cornerstone piece (like an original SEO article, podcast transcript, or case study). Feed that source text to your LLM and generate spoke assets tailored to each platformâ€™s native behaviorâ€”a 5-slide LinkedIn carousel, a 45-second Reel script with hook/visual cues, an X/Threads breakdown, and a teaser email.',
            'For social media planning, avoid asking for "30 random Instagram post ideas." Anchor the calendar in 3â€“4 Content Pillars (e.g., Education, Proof/Results, Behind-the-Scenes, Direct Offer) mapped across TOFU, MOFU, and BOFU goals. Specify exact column outputs: Day, Pillar, Format, Hook (â‰¤12 words), Caption Draft, Visual Direction, and Single CTA.',
            'In paid advertising, AI shines at hypothesis-driven testing. Rather than asking for "5 Facebook ads," build an Ad Testing Matrix crossing 3 Buyer Angles (pain, aspiration, urgency) with classic direct-response formulas: PAS (Problem-Agitate-Solve), AIDA (Attention-Interest-Desire-Action), and BAB (Before-After-Bridge). Always enforce platform limitsâ€”such as Google Responsive Search Ad limits (30-character headlines, 90-character descriptions) and Meta primary text fold hooks.',
            'For AI image generation and design in Canva AI (Magic Media, Magic Expand, Magic Grab, Magic Resize), write art-direction prompts with five visual elements: Subject, Environment/Background, Lighting & Mood, Composition/Angle, and Style/Color Palette. Keep generated backgrounds clean with negative space so crisp human-designed typography, logos, and product cutouts remain legible and on-brand.',
          ],
          importantTerminology: [
            {
              term: 'Core-to-Spoke Repurposing',
              definition: 'Taking one approved, insight-rich core asset and adapting it into multiple native channel formats.',
              example: 'One 1,200-word SEO guide turned into 1 newsletter, 3 short-form video scripts, and 2 carousels.',
            },
            {
              term: 'PAS Framework',
              definition: 'Problem, Agitate, Solveâ€”a direct-response copywriting structure ideal for paid social and landing sections.',
              example: 'Problem: Cold coffee. Agitate: Wasting $6/day at cafÃ©s. Solve: Insulated brew mug.',
            },
            {
              term: 'Visual Prompt Anatomy',
              definition: 'Structuring image generation prompts with Subject, Setting, Lighting, Composition, and Style/Palette.',
              example: 'Minimalist glass serum bottle on wet travertine stone, soft morning side-light, 4:5 vertical, warm beige palette, negative space on left for text.',
            },
            {
              term: 'Negative Space',
              definition: 'Uncluttered area deliberately reserved in a visual composition for readable headline overlays and CTAs.',
              example: 'Leaving the top third clean sky or solid studio wall inside an ad creative.',
            },
            {
              term: 'Responsive Search Ad (RSA)',
              definition: 'Google Ads format combining up to 15 headlines (â‰¤30 chars) and 4 descriptions (â‰¤90 chars) dynamically.',
              example: 'Using AI to output a character-counted table ensuring every headline fits â‰¤30 characters.',
            },
          ],
          howItWorks: [
            'Lock your approved Offer, ICP Voice-of-Customer phrases, and Content Pillars before generating any creative.',
            'Use a structured table prompt to generate social batches or ad testing matrices obeying strict character limits.',
            'Apply copywriting frameworks (PAS, AIDA, BAB) so every ad variation tests a distinct psychological hypothesis.',
            'Generate clean, text-free background scenes or concept visuals using Canva AI Magic Media with explicit negative space.',
            'Composite crisp brand typography, real product photos, and compliant disclaimers manually inside Canva.',
          ],
          whyBusinessesUseIt: [
            'Multiplies creative test velocity for Meta/Google ads, helping find winning hooks before ad fatigue sets in.',
            'Eliminates inconsistency across channels by deriving every asset from one verified core brief.',
            'Lowers early-stage visual prototyping and stock-photo costs while maintaining clean art direction.',
            'Lets marketers schedule entire monthly social calendars in hours rather than scrambling daily.',
          ],
          typesAndCategories: [
            {
              name: 'Long-Form Content & Blog Drafting',
              description: 'Section-by-section drafting from an approved SEO brief with injected SME insights.',
              example: 'Drafting each H2 independently to preserve depth and reduce repetitive AI filler.',
            },
            {
              name: 'Social Media Batch Calendars',
              description: 'Structured weekly/monthly content grids tied to content pillars, formats, hooks, and CTAs.',
              example: '12 LinkedIn + Instagram posts built from 4 weekly pillar themes.',
            },
            {
              name: 'Performance Ad Copy Matrices',
              description: 'Systematic hook, headline, and body copy variations built to platform character caps.',
              example: '10 Google RSA headlines (â‰¤30 chars) + 4 descriptions (â‰¤90 chars) grouped by intent.',
            },
            {
              name: 'AI Visual & Ad Asset Creation',
              description: 'Generating lifestyle backgrounds, moodboards, and aspect-ratio adaptations via Canva AI.',
              example: 'Producing 1:1 feed, 4:5 portrait, and 9:16 Story variants using Magic Resize and Magic Expand.',
            },
          ],
          realWorldExamples: [
            {
              brandOrScenario: 'Solis Skincare (Simulated D2C Brand)',
              context: 'Needed fresh paid social creatives every two weeks to fight ad fatigue on a small production budget.',
              outcome: 'By pairing Canva AI studio-style backgrounds (with real product bottle cutouts) and a 3Ã—3 PAS/BAB ad copy matrix from ChatGPT, they launched 9 creative tests in one afternoonâ€”doubling creative output at zero extra shoot cost.',
              isSimulated: true,
            },
            {
              brandOrScenario: 'LedgerLite Accounting',
              context: 'Repurposed one approved tax-deadline guide into a 2-week email, LinkedIn carousel, and Google RSA launch bundle.',
              outcome: 'Consistent messaging across search, social, and email improved brand recall and cut production hours from 18 to 5.',
              isSimulated: true,
            },
          ],
          professionalUseCases: [
            'Running weekly paid-social creative sprints producing 6â€“12 testable hook/visual combinations.',
            'Building monthly omnichannel social calendars with ready-to-paste captions and visual notes.',
            'Creating Google Ads RSA headline banks grouped by benefit, proof, urgency, and objection handling.',
            'Designing quick campaign concept mockups in Canva AI for client sign-off before investing in full photo shoots.',
          ],
          toolsRequired: [
            { name: 'ChatGPT', cost: 'Freemium', purpose: 'Generating social batch tables, PAS/AIDA ad matrices, and character-counted Google RSA sets.' },
            { name: 'Google Gemini', cost: 'Freemium', purpose: 'Drafting alternative creative hooks and adapting tone across regions or audiences.' },
            { name: 'Canva AI (Magic Studio)', cost: 'Freemium', purpose: 'Creating AI background visuals, ad layouts, aspect-ratio resizes, and clean brand templates.' },
          ],
          toolTutorials: [
            {
              toolName: 'ChatGPT',
              costType: 'Freemium',
              requiresLiveAccount: true,
              steps: [
                'Paste your VoC hooks and campaign offer summary into ChatGPT.',
                'Prompt for a Google Ads RSA table: "Write 10 headlines (strictly â‰¤30 characters each) and 4 descriptions (strictly â‰¤90 characters each) covering: Keyword Match, Core Benefit, Social Proof, Risk Reversal, and CTA. Include a Character Count column."',
                'Manually verify character counts in Google Sheets using =LEN(A2) because LLMs occasionally miscount characters.',
                'Repeat with a Meta Ads table testing 3 angles (PAS, AIDA, BAB) across Primary Text, Headline, and Link Description.',
              ],
              outputPreview: '| Type | Copy | Char Count |\n|---|---|---|\n| Benefit | Cut Invoicing Time in Half | 26 |',
            },
            {
              toolName: 'Canva AI',
              costType: 'Freemium',
              requiresLiveAccount: true,
              steps: [
                'Create a 1080Ã—1350 (4:5 Instagram/Meta Feed) blank design in Canva.',
                'Open Magic Media â†’ Image and paste a structured 5-part prompt (Subject, Setting, Lighting, Composition with negative space on top, Color Palette). Specify "no text inside image."',
                'Select the cleanest generated background and add your real product photo or clean icon overlay.',
                'Add high-contrast headline text, subheadline, and pill-shaped CTA button aligned to brand fonts.',
                'Duplicate the page and swap the top hook text to produce 3 instant A/B creative variants.',
              ],
              outputPreview: 'Three crisp 4:5 ad creatives sharing one clean visual template with three distinct hook tests.',
            },
          ],
          practicalDemonstration: {
            title: 'From One Core Brief to Ad Matrix + Canva AI Visual Prompt',
            scenario: 'Launching a simulated ergonomic desk lamp ("LumaDesk") for remote software engineers and writers.',
            steps: [
              'Core Offer: Flicker-free warm/cool desk lamp that cuts evening eye strain; 30-day trial.',
              'Ask ChatGPT for 3 Meta ad concepts using PAS, AIDA, and BAB.',
              'Ask ChatGPT for a 5-part Canva AI background prompt leaving dark uncluttered space at top-left for white headline typography.',
              'Verify copy reads naturally aloud and remove any robotic superlatives.',
            ],
            sampleOutput:
              'PAS Ad Hook: "Still squinting at your monitor at 8 PM? Harsh overhead glare silently fuels headaches. Switch to flicker-free desk lighting calibrated for late sessionsâ€”try it risk-free for 30 days."\n\nCanva AI Visual Prompt: "Sleek matte-black minimalist desk lamp casting warm amber light onto a clean walnut desk beside a closed laptop, dusk ambient room lighting, shallow depth of field, clean dark uncluttered negative space in upper left corner for text, architectural product photography style, no text, no logos."',
            note: 'Always instruct image models "no text, no logos" because AI-rendered typography often contains spelling artifactsâ€”add crisp text inside Canva afterward.',
          },
          handsOnAssignment: {
            title: 'Produce a Repurposed Social + Ad Creative Mini-Pack',
            instructions: [
              'Write or paste a 200-word core offer brief for your chosen brand.',
              'Generate a 6-post multi-pillar social media table (Hook, Caption, Format, Visual Note, CTA).',
              'Generate 1 Google Ads RSA set (verify lengths with =LEN()) plus 3 Meta Ad variants (PAS, AIDA, BAB).',
              'Create at least 2 ad visual mockups in Canva (using AI backgrounds + real overlaid typography).',
            ],
            deliverable: 'Google Sheet containing the social calendar + verified ad copy, plus 2 exported PNG ad visuals.',
            estimatedMinutes: 35,
          },
          expectedPracticalOutput:
            'A cohesive, character-verified creative pack combining social posts, multi-framework ad copy, and clean Canva AI visual layouts.',
          commonMistakes: [
            'Trusting LLM character counts blindly for Google Ads RSA limits without checking with =LEN().',
            'Generating text directly inside AI images, causing misspelled letters and blurry logos.',
            'Publishing raw unedited long-form blog posts all at once instead of drafting section by section with human stories.',
            'Producing 10 variations that sound identical instead of testing genuinely distinct angles.',
          ],
          bestPractices: [
            'Always run =LEN() in Google Sheets on ad copy and meta tags before uploading.',
            'Keep AI-generated backgrounds clean and text-free; layer real logos and readable fonts in Canva.',
            'Tag every social post and ad variant with a hypothesis (e.g., "Angle: Time Savings") so analytics tells you WHY a creative won.',
            'Read ad hooks and video scripts out loudâ€”if it sounds unnatural, rewrite it.',
          ],
          interviewQuestions: [
            {
              question: 'How do you ensure AI-generated ad creatives actually help performance instead of creating clutter?',
              sampleAnswer: 'I test structured hypotheses rather than random copyâ€”crossing distinct buyer pain points with PAS, AIDA, and BAB frameworks, verifying platform character caps, pairing clean visuals with readable human-set typography, and tagging each variant by angle for clean A/B reporting.',
            },
            {
              question: 'Why shouldnâ€™t you let an AI image generator render your final ad headline and logo?',
              sampleAnswer: 'Image generators still frequently distort letters, brand marks, and product geometry. Generating a clean background with deliberate negative space and layering crisp vector typography and real logos in Canva ensures brand accuracy and instant headline swapping for A/B tests.',
            },
          ],
          faqs: [
            {
              question: 'Can I use Canva AI-generated images in paid client ads?',
              answer: 'Check the current licensing and commercial usage terms for each tool you use, avoid trademarked character names or celebrity likenesses, and disclose synthetic visuals when platform policies require it (e.g., regulated industries or realistic people).',
            },
            {
              question: 'How do I stop AI social captions from all starting with emojis and "Ready to..."?',
              answer: 'Explicitly add negative constraints ("Do not open with a question, do not start with Ready to, max 1 emoji per caption") and provide 2â€“3 human-written Few-Shot examples.',
            },
          ],
          lessonSummary:
            'AI transforms content and creative production when you act as Creative Director: anchor assets in a core brief, build hypothesis-driven testing matrices, verify character counts programmatically, and layer crisp brand typography in Canva.',
          quickFormulas: [
            {
              name: 'Visual Prompt Formula',
              formula: 'Subject + Environment + Lighting + Composition (Negative Space) + Style/Palette',
              note: 'Always append "no text, no logos" when overlaying typography in Canva.',
            },
            {
              name: 'Spreadsheet Length Check',
              formula: '=LEN(cell)',
              note: 'Mandatory verification for Google Ads RSA (â‰¤30 headline / â‰¤90 description) and SEO meta tags.',
            },
          ],
          qaItems: buildSixCategoryQA('m10-c3', 'ai-content-ads-visuals', {
            basic: {
              q: 'What is the "Core-to-Spoke" AI content repurposing model?',
              a: 'Creating one well-researched, human-reviewed cornerstone asset and using AI to adapt it into native posts across multiple platforms.',
              ex: 'Instead of inventing disconnected daily posts, every social snippet, email, and video script derives from one consistent strategic source.',
              rw: 'One approved 1,000-word client guide becomes a LinkedIn carousel, 3 Reel scripts, a newsletter intro, and 5 tweet insights.',
              why: 'It preserves message consistency while multiplying multi-channel output.',
            },
            intermediate: {
              q: 'Why must marketers verify Google Ads headline lengths with =LEN() after using ChatGPT?',
              a: 'Token-based LLMs do not count individual characters reliably and often produce 32â€“36 character headlines when asked for â‰¤30 characters.',
              ex: 'A 1-character overflow breaks Google Ads uploads and wastes revision time.',
              rw: 'Pasting the AI table into Google Sheets with =LEN(B2) highlights overflows instantly before pasting into Google Ads.',
              why: 'Simple deterministic formulas catch probabilistic model limitations in seconds.',
            },
            advanced: {
              q: 'How should you structure an AI ad-testing matrix so analytics yields clear creative learnings?',
              a: 'Isolate one variable per testâ€”such as keeping the visual identical while crossing 3 distinct psychological angles (e.g., PAS pain, social proof, risk reversal).',
              ex: 'Randomly changing both image and headline across variants makes it impossible to know which element drove CTR or CPA changes.',
              rw: 'Naming variants "M10_Pain_PAS_V1" vs. "M10_Proof_AIDA_V1" lets you diagnose winning messaging angles directly inside Meta Ads Manager.',
              why: 'Controlled creative testing compounds learnings across campaigns.',
            },
            scenario: {
              q: 'A designer generates a full Instagram ad image in an AI tool with baked-in discount text, and "20% OFF" renders slightly warped. How do you fix the workflow?',
              a: 'Regenerate a clean, text-free background reserving negative space, then composite vector typography, brand logo, and offer badge inside Canva.',
              ex: 'Separating visual scene generation from typography also makes future swaps (like changing "20% OFF" to "FREE SHIPPING") take 10 seconds.',
              rw: 'Using Canva AI Magic Media for a studio marble background while setting text in brand font keeps ads razor-sharp and editable.',
              why: 'It guarantees brand legibility and faster A/B iteration.',
            },
            interview: {
              q: 'How do you keep a 30-day AI-assisted social calendar from sounding repetitive and robotic?',
              a: 'Organize around 3â€“4 balanced content pillars, anchor posts in real VoC quotes and brand stories, supply Few-Shot examples, add negative constraints banning AI clichÃ©s, and edit hooks aloud.',
              ex: 'Structure plus real inputs eliminates sameness across the calendar.',
              rw: 'Alternating Education carousels, Customer Proof clips, Behind-the-Scenes notes, and Direct Offers keeps followers engaged.',
              why: 'Variety in format, funnel stage, and human voice sustains organic reach.',
            },
            faq: {
              q: 'Should I generate a full 2,000-word blog post in one single prompt?',
              a: 'No. Draft section by section from an approved SEO outline, inserting real examples, data, and internal links into each section for far deeper quality.',
              ex: 'Single-shot long articles become repetitive, shallow, and filled with fluff.',
              rw: 'Drafting each H2 independently with bullet-point proof notes produces publish-worthy depth.',
              why: 'Granular prompts give you editorial control over structure and factual rigor.',
            },
          }),
          quickQuizIds: ['q-m10-2', 'q-m10-3'],
        }),
      ],
    },
    {
      id: 'm10-c4',
      moduleId: 'mod-10',
      number: 4,
      title: 'AI-Assisted Analytics, Automation & Workflows',
      description:
        'Turn raw campaign spreadsheets into executive insights with AI and connect everyday free marketing tools into reliable automated workflows.',
      estimatedHours: 1.5,
      topicsCovered: [
        'AI-Assisted Analytics & Reporting Interpretation',
        'Marketing Automation Fundamentals',
        'AI Workflow Design & SOP Automation',
      ],
      lessons: [
        buildLesson({
          id: 'm10-c4-l1',
          moduleId: 'mod-10',
          chapterId: 'm10-c4',
          title: 'AI-Assisted Analytics, Marketing Automation & Workflow Design',
          durationMinutes: 90,
          level: 'intermediate',
          introduction:
            'Data is only valuable when it leads to faster, smarter decisions. Yet many marketers drown in CSV exports from GA4, Google Ads, and Meta Adsâ€”or repeat the same manual copy-paste tasks every week. In this lesson, you will learn how to use AI safely to diagnose campaign performance anomalies, translate metrics into plain-English executive summaries, and architect no-code AI workflows that automate repetitive marketing operations using free tools.',
          learningObjectives: [
            'Analyze anonymized campaign CSV exports with AI to identify anomalies, wasted spend, and optimization priorities.',
            'Transform raw KPI tables into concise, action-oriented executive summaries without misstating math.',
            'Design reliable no-code marketing automations using Trigger â†’ AI Processing â†’ Action â†’ Human Approval logic.',
            'Document repeatable AI Standard Operating Procedures (SOPs) using free tiers of Google Sheets, Zapier, or Make.com.',
          ],
          meaningAndDefinition:
            'AI-assisted analytics combines deterministic spreadsheet calculations (CTR, CPC, CPA, ROAS) with LLM reasoning to spot patterns, explain performance shifts, and draft stakeholder recommendations. AI workflow automation connects apps via triggers and actions (such as Form Submission â†’ LLM Categorization â†’ CRM/Sheet Log â†’ Slack/Email Alert) so routine operational work happens automatically with built-in human checkpoints.',
          detailedExplanation: [
            'When using AI for analytics, enforce a strict division of labor: let spreadsheets (Excel/Google Sheets) compute every sum, ratio, and percentage changeâ€”and let the AI interpret those verified numbers. Provide structured columns (Channel, Spend, Impressions, Clicks, Conversions, Revenue, CTR, CPA, ROAS, Period Comparison) and remove sensitive PII before uploading or pasting.',
            'Strong analytical prompts ask the model to act as a Performance Marketing Analyst: "Flag the top 3 anomalies (>15% period-over-period shift), rank campaigns by incremental efficiency, propose 3 testable hypotheses explaining each shift, and draft a 5-bullet executive summary focused on next weekâ€™s budget decisions." Always double-check any math the LLM calculates.',
            'Marketing automation removes repetitive handoffs without sacrificing personalization. Every workflow follows four building blocks: (1) Trigger (e.g., new lead submits form, new 1-star review arrives, weekly CSV uploaded), (2) AI Enrichment/Decision (classify intent, draft personalized reply, summarize sentiment), (3) Action (append row to Sheet, tag CRM lead, create draft email), and (4) Human-in-the-Loop Gate (review before external send for high-risk actions).',
            'Start small with high-ROI, low-risk internal automations first: routing inbound leads with AI summary tags, auto-drafting weekly client report narratives from a Google Sheet, or organizing competitor newsletter alerts into a structured research tracker. Only after validating reliability over several runs should you scale automation volume.',
          ],
          importantTerminology: [
            {
              term: 'Trigger-Action Workflow',
              definition: 'An automated sequence where an event in one app (Trigger) initiates steps in other apps (Actions).',
              example: 'New Google Form lead (Trigger) â†’ AI classifies budget tier â†’ Adds row + priority tag in Google Sheets (Actions).',
            },
            {
              term: 'Human-in-the-Loop (HITL)',
              definition: 'Inserting a mandatory human review step before an AI-generated output reaches customers or live ad budgets.',
              example: 'Saving an AI-written review reply as a Draft instead of auto-publishing it publicly.',
            },
            {
              term: 'Anomaly Detection',
              definition: 'Identifying unusual spikes or drops in metrics (CTR, CPA, bounce rate) that warrant investigation.',
              example: 'Spotting a 38% CPA spike on one ad set caused by frequency exceeding 4.2.',
            },
            {
              term: 'Deterministic vs. Probabilistic Step',
              definition: 'Deterministic steps always produce identical exact results (formulas, filters); probabilistic steps use AI judgment (tone, tagging).',
              example: 'Use =SUM() / =IFERROR() for ROAS math (deterministic) and AI to draft narrative insights (probabilistic).',
            },
            {
              term: 'No-Code Automation Platform',
              definition: 'Visual tools connecting APIs and AI models without writing backend code.',
              example: 'Zapier (free tier) or Make.com (free tier) linking Google Sheets, Gmail, and OpenAI/Gemini steps.',
            },
          ],
          howItWorks: [
            'Clean and compute exact KPIs inside Google Sheets first (CTR, CPC, Conversion Rate, CPA, ROAS).',
            'Anonymize customer identifiers and feed the summary table into ChatGPT or Gemini for pattern diagnosis and narrative drafting.',
            'Map repetitive marketing tasks onto a simple whiteboard flow: Trigger â†’ Filter â†’ AI Step â†’ Action â†’ Human Review.',
            'Prototype the workflow on a free tier (e.g., Google Forms + Sheets + Apps Script / Make.com / Zapier) using test data.',
            'Add error handling and logging (a timestamped "Status" column) so silent failures never break campaigns.',
          ],
          whyBusinessesUseIt: [
            'Reduces weekly campaign reporting assembly time from 3 hours to 20 minutes.',
            'Improves lead response speed by instantly summarizing and routing inbound inquiries.',
            'Catches leaking ad spend and underperforming landing pages earlier through structured anomaly summaries.',
            'Frees senior strategists from manual spreadsheet copying so they can focus on creative testing and growth.',
          ],
          typesAndCategories: [
            {
              name: 'Performance Narrative Reporting',
              description: 'Turning verified weekly KPI tables into crisp client or leadership memos.',
              example: 'Drafting a "What Happened / Why / Next Weekâ€™s Actions" email from GA4 + Ads data.',
            },
            {
              name: 'Lead Triage & Routing Automation',
              description: 'Classifying inbound form inquiries by urgency, service fit, and summary notes.',
              example: 'High-budget B2B inquiries get flagged "P1" with a drafted follow-up email saved in Gmail Drafts.',
            },
            {
              name: 'Content Idea & RSS Intake Pipeline',
              description: 'Auto-summarizing industry articles into a weekly content inspiration sheet.',
              example: 'RSS feed â†’ AI 2-sentence summary + LinkedIn angle â†’ Notion/Sheets backlog.',
            },
            {
              name: 'Customer Feedback Tagging Flow',
              description: 'Categorizing new survey responses or reviews by sentiment and product theme.',
              example: 'Auto-tagging checkout feedback as Shipping, Pricing, UX, or Sizing.',
            },
          ],
          realWorldExamples: [
            {
              brandOrScenario: 'PeakForm Fitness Studio (Simulated)',
              context: 'Weekly Google/Meta ad reporting across 6 campaigns took the coordinator 3 hours every Monday, often leaving owners confused by raw spreadsheets.',
              outcome: 'By keeping KPI formulas locked in Sheets and feeding the verified summary table to Gemini for an executive narrative + anomaly checklist, reporting dropped to 25 minutes and flagged a high-frequency retargeting ad wasting 22% of budget.',
              isSimulated: true,
            },
            {
              brandOrScenario: 'Brightleaf Agency Lead Intake',
              context: 'Small marketing agency received messy contact form messages with mixed budgets and services.',
              outcome: 'A free-tier Form â†’ Sheet â†’ AI Summary & Draft workflow tagged service need (SEO, Ads, Social), scored readiness, and created personalized draft replies for human approvalâ€”cutting average response time from 14 hours to 45 minutes.',
              isSimulated: true,
            },
          ],
          professionalUseCases: [
            'Drafting stakeholder-ready monthly marketing performance reviews from cross-channel dashboards.',
            'Building automated CRM lead-scoring and personalized draft follow-up workflows.',
            'Setting up automated QA checklists for UTMs, naming conventions, and campaign logs.',
            'Documenting agency SOPs so repeatable analytics and reporting tasks run consistently every week.',
          ],
          toolsRequired: [
            { name: 'Google Sheets', cost: 'Free', purpose: 'Deterministic KPI calculations, data cleaning, pivot summaries, and workflow logging.' },
            { name: 'ChatGPT / Google Gemini', cost: 'Freemium', purpose: 'Interpreting verified metric tables, drafting executive summaries, and generating Google Sheets formulas.' },
            { name: 'Make.com or Zapier (Free Tier)', cost: 'Freemium', purpose: 'Connecting triggers, filters, spreadsheets, and email drafts without writing code.' },
          ],
          toolTutorials: [
            {
              toolName: 'Google Sheets + ChatGPT',
              costType: 'Freemium',
              requiresLiveAccount: true,
              steps: [
                'Prepare a clean campaign table in Google Sheets with columns: Campaign, Spend, Clicks, Conversions, Revenue, CTR (=Clicks/Impr), CPA (=Spend/Conv), ROAS (=Rev/Spend).',
                'Copy only the clean aggregated table (no personal user data) into ChatGPT.',
                'Prompt: "Act as a Senior Performance Analyst. Based strictly on these pre-calculated metrics: (1) Flag the top 2 winners and 2 underperformers, (2) Highlight anomalies worth investigating, (3) Draft a 5-bullet executive summary with concrete next-week budget tests. Do NOT invent unprovided metrics."',
                'Spot-check every number cited in the AI summary against your original Google Sheet before sharing.',
              ],
              outputPreview: '5-bullet executive brief recommending reallocating 20% of spend from high-CPA broad campaign to converting high-intent search.',
            },
            {
              toolName: 'Make.com / Zapier Blueprint',
              costType: 'Freemium',
              requiresLiveAccount: true,
              steps: [
                'Create a free Make.com or Zapier account and draft a 3-step blueprint before building: Trigger â†’ Transform â†’ Draft Action.',
                'Example Trigger: "Google Forms â€“ New Response" capturing Lead Name, Company, Goal, and Budget Range.',
                'Middle Step: Map fields to a structured prompt or spreadsheet formula categorizing intent (High / Medium / Low) and summarizing the core pain in 1 sentence.',
                'Action Step: Append the enriched row to Google Sheets and create a Gmail **Draft** (not auto-send) with a personalized reply.',
                'Run 3 synthetic test submissions to confirm formatting, error safety, and human approval flow.',
              ],
              outputPreview: 'Enriched lead row in Sheets + ready-to-review personalized reply inside Gmail Drafts.',
            },
          ],
          practicalDemonstration: {
            title: 'AI Diagnosis of a Simulated 4-Campaign Performance Table',
            scenario: 'Weekly review of â‚¹40,000 ($480 eq.) ad spend across Search and Paid Social.',
            steps: [
              'Verify Sheet formulas: Campaign A (Brand Search): Spend 5,000, Conv 25, CPA 200. Campaign B (Non-Brand Search): Spend 15,000, Conv 15, CPA 1,000. Campaign C (Meta Prospecting Video): Spend 12,000, Conv 10, CPA 1,200, CTR 1.9%. Campaign D (Meta Retargeting Static): Spend 8,000, Conv 4, CPA 2,000, Freq 6.1.',
              'Paste table into AI requesting diagnostics, hypotheses, and one budget experiment.',
              'Verify cited numbers and apply human business context (e.g., Brand Search cannot scale infinitely).',
            ],
            sampleOutput:
              'Key Diagnostic:\n- Campaign D (Retargeting) shows CPA 2,000 with Frequency 6.1 â†’ classic ad fatigue. Refresh creative or cap frequency/lower budget by 35%.\n- Campaign C (Prospecting Video) has strong CTR (1.9%) but high CPA (1,200) â†’ investigate post-click landing page friction, message match, or mobile speed.\n- Campaign A (Brand Search) is efficient (CPA 200) but usually capped by brand demandâ€”protect spend without expecting unlimited scale.\n- Next Experiment: Shift 3,000 from tired retargeting into testing 2 new landing page hero variants for Campaign C.',
            note: 'Notice how human marketing judgment prevents the naive AI mistake of "put 100% of budget into Brand Search."',
          },
          handsOnAssignment: {
            title: 'Design an AI Reporting Summary & Automation Blueprint',
            instructions: [
              'Build a mini 4-row campaign KPI table in Google Sheets with live formulas for CTR, CPA, and ROAS.',
              'Feed the verified table to ChatGPT or Gemini to produce a 5-bullet executive recommendation memo and audit every number.',
              'Draw a 1-page AI Workflow Blueprint (Trigger â†’ Data/Privacy Filter â†’ AI Step â†’ Action â†’ Human Review Gate) for one repeatable marketing task.',
              'List one failure mode for your workflow and the exact safeguard that prevents it.',
            ],
            deliverable: 'Google Sheet with live KPI formulas + AI executive memo + 1-page Automation Workflow Blueprint.',
            estimatedMinutes: 30,
          },
          expectedPracticalOutput:
            'A formula-verified campaign report with accurate AI commentary plus a practical, safeguarded automation blueprint ready for free-tier implementation.',
          commonMistakes: [
            'Asking an LLM to calculate complex ROI/ROAS totals across hundreds of raw rows instead of using spreadsheet formulas.',
            'Auto-sending AI-generated customer emails or public review replies without a Human-in-the-Loop draft gate.',
            'Uploading unredacted customer CRM lists containing emails, phones, or payment data.',
            'Automating a broken or undocumented manual process, which only scales errors faster.',
          ],
          bestPractices: [
            'Keep math deterministic (Sheets/SQL/Looker) and reserve AI for pattern recognition, synthesis, and narrative clarity.',
            'Default external communications to "Save as Draft" or "Slack Review" rather than blind auto-send.',
            'Log every automation run with a timestamp, status, and fallback alert.',
            'Document every workflow with an owner, input format, prompt version, and monthly audit date.',
          ],
          interviewQuestions: [
            {
              question: 'How would you safely use AI to automate weekly client marketing reports?',
              sampleAnswer: 'I keep all KPI calculations deterministic inside Google Sheets or Looker Studio, feed only the pre-calculated, anonymized summary table into an LLM to draft anomaly highlights and action bullets, verify every cited figure, and review strategic recommendations before sending.',
            },
            {
              question: 'What is a Human-in-the-Loop gate, and where is it mandatory in marketing automation?',
              sampleAnswer: 'It is a deliberate manual review checkpoint inside an automated workflow. It is mandatory before sending external customer replies, publishing public social/review responses, launching live ads, or changing campaign budgets.',
            },
          ],
          faqs: [
            {
              question: 'Can I build useful marketing automations on free plans?',
              answer: 'Yes. Google Forms + Google Sheets + free tiers of Zapier or Make.com easily handle lead tagging, draft notifications, content intake trackers, and reporting reminders for small businesses and portfolio projects.',
            },
            {
              question: 'Why shouldnâ€™t I ask AI to "just put all my ad budget into the campaign with the lowest CPA"?',
              answer: 'Often the lowest CPA campaign is Brand Search or small-audience Retargetingâ€”both have hard volume ceilings. Human marketers evaluate marginal returns, funnel role, and incrementality before reallocating budgets.',
            },
          ],
          lessonSummary:
            'Effective AI analytics and automation pair deterministic spreadsheets and human judgment with rapid LLM interpretation and trigger-action workflowsâ€”always protected by Human-in-the-Loop review gates.',
          quickFormulas: [
            {
              name: 'AI Workflow Design Pattern',
              formula: 'Trigger â†’ Anonymize/Filter â†’ AI Step â†’ Action (Draft/Log) â†’ Human Gate',
              note: 'Apply to every automation before activating on live customer touchpoints.',
            },
            {
              name: 'Core Campaign Check Ratios',
              formula: 'CTR = Clicks / Impressions | CPA = Spend / Conversions | ROAS = Revenue / Spend',
              note: 'Always calculate deterministically in Sheets before prompting AI.',
            },
          ],
          qaItems: buildSixCategoryQA('m10-c4', 'ai-analytics-automation', {
            basic: {
              q: 'In an AI analytics workflow, where should ROAS and CPA math be calculated?',
              a: 'Inside deterministic tools like Google Sheets, Excel, or GA4/Looker Studioâ€”not inside free-text LLM prompts.',
              ex: 'LLMs can occasionally miscalculate arithmetic across multi-row tables, whereas spreadsheet formulas are 100% reproducible.',
              rw: 'Use =IFERROR(Revenue/Spend,0) in Sheets first, then paste the verified summary table into ChatGPT for narrative commentary.',
              why: 'Separating exact math from qualitative narrative keeps executive reports trustworthy.',
            },
            intermediate: {
              q: 'What are the four core blocks of a safe AI marketing automation?',
              a: 'Trigger, AI Processing/Enrichment, Action, and Human-in-the-Loop Review Gate.',
              ex: 'Without a review gate, occasional prompt errors or edge-case inputs immediately reach live customers.',
              rw: 'New Lead Form (Trigger) â†’ AI Intent Summary (Process) â†’ Save Row + Create Gmail Draft (Action) â†’ Account Rep Approves & Sends (Human Gate).',
              why: 'It delivers 80%+ time savings while keeping brand safety and judgment intact.',
            },
            advanced: {
              q: 'Your AI analytics summary recommends moving 100% of ad spend into Brand Search because its CPA is 5Ã— lower than Paid Social. Why is that flawed?',
              a: 'Brand Search captures existing demand with a hard volume ceiling and relies on upper-funnel channels like Paid Social to generate branded queries in the first place.',
              ex: 'Optimizing strictly on last-click average CPA starves awareness and shrinks total business revenue over time.',
              rw: 'Reallocating marginally while preserving prospecting spend and testing post-click landing friction balances efficiency and growth.',
              why: 'Strategic incrementality requires human business context beyond surface ratios.',
            },
            scenario: {
              q: 'A small business wants to auto-publish AI-written replies to every Google Maps review immediatelyâ€”including 1-star complaints. What do you advise?',
              a: 'Keep auto-tagging/drafting automated, but require a Human-in-the-Loop approval gate before publishing repliesâ€”especially for negative or sensitive reviews.',
              ex: 'An insensitive, inaccurate, or defensive AI reply on a public 1-star review can escalate reputation damage permanently.',
              rw: 'Route 1â€“3 star reviews into a "Draft Reply â€“ Urgent Review" Slack/email alert so a manager approves empathetic human responses.',
              why: 'High-trust customer touchpoints demand human empathy and accountability.',
            },
            interview: {
              q: 'Give an example of a practical AI workflow you can build using free tools.',
              a: 'An inbound lead intake flow: Google Form triggers a Google Sheet log, a lightweight workflow summarizes the inquiry and assigns priority, and creates a personalized Gmail Draft for quick human sign-off.',
              ex: 'This requires zero paid enterprise stack and solves a universal small-business bottleneck: slow, unorganized lead follow-up.',
              rw: 'Adding a timestamped Status column ensures no lead falls through the cracks.',
              why: 'Employers value practical, low-cost operational wins over abstract buzzwords.',
            },
            faq: {
              q: 'Should you automate a marketing task the very first time you do it?',
              a: 'No. Run the task manually at least 3â€“5 times, document a clear SOP, spot edge cases, and only automate once the process is proven and stable.',
              ex: 'Automating an unclear process creates fast, repeatable mistakes.',
              rw: 'Perfect your weekly reporting sheet template manually before wiring automated summaries.',
              why: 'Process clarity must always precede automation.',
            },
          }),
          quickQuizIds: ['q-m10-3'],
        }),
      ],
    },
    {
      id: 'm10-c5',
      moduleId: 'mod-10',
      number: 5,
      title: 'Fact-Checking, Ethics, Copyright & Quality Control',
      description:
        'Protect brand credibility, legal safety, and search rankings with disciplined AI fact-checking, ethical usage guidelines, copyright awareness, and a human QA gate.',
      estimatedHours: 1,
      topicsCovered: [
        'AI Fact-Checking & Hallucination Verification',
        'Copyright, Privacy & Ethical AI Usage',
        'Human Review & Quality Assurance Checklists',
      ],
      lessons: [
        buildLesson({
          id: 'm10-c5-l1',
          moduleId: 'mod-10',
          chapterId: 'm10-c5',
          title: 'AI Fact-Checking, Ethics, Copyright & Human Quality Control',
          durationMinutes: 60,
          level: 'intermediate',
          introduction:
            'Publishing unreviewed AI content is the fastest way to damage brand trust, trigger ad disapprovals, leak confidential data, or ship factually wrong claims to thousands of customers. What separates top-tier AI-enabled digital marketers from careless prompt-copiers is governance: a repeatable quality-assurance system covering fact-checking, copyright hygiene, data privacy, ethical disclosure, and human editorial polish. This final lesson also prepares you to deliver your portfolio-defining Integrated Digital Marketing Campaign Capstone.',
          learningObjectives: [
            'Run a structured fact-checking pass to catch hallucinations, fabricated citations, outdated stats, and unverified product claims.',
            'Identify key copyright, trademark, privacy, and disclosure risks across AI-generated text and visual assets.',
            'Apply a formal 10-point Human QA Checklist before publishing any AI-assisted marketing asset.',
            'Integrate all Academy skillsâ€”SEO, social, ads, content, email, analytics, and AI governanceâ€”into your Capstone Campaign.',
          ],
          meaningAndDefinition:
            'AI Quality Assurance (QA) and Governance is the systematic human verification process applied to every AI-assisted deliverable before publication. It verifies factual accuracy, legal/copyright safety, data privacy compliance, ethical transparency, brand voice authenticity, and strategic alignment with campaign KPIs.',
          detailedExplanation: [
            'Because LLMs predict plausible phrasing rather than checking truth tables, hallucinations often hide inside authoritative-sounding sentencesâ€”fake survey percentages ("78% of consumers prefer..."), invented case studies, outdated software pricing, or broken URLs. Every statistic, medical/financial claim, competitor comparison, quote, legal rule, and link must be independently verified against primary authoritative sources before going live.',
            'Copyright and trademark considerations require proactive caution. Avoid prompting image or text generators to imitate living artists by name, replicate trademarked brand mascots, copy competitor landing pages verbatim, or generate deceptive celebrity endorsements. Note that across many jurisdictions, purely AI-generated raw outputs may have limited or no copyright protection compared to assets meaningfully shaped, edited, and composed by humansâ€”another reason creative direction and editing matter.',
            'Privacy and confidentiality are non-negotiable professional duties. Never paste client passwords, API keys, unpublished financial statements, contracts, or personally identifiable customer data (names, phone numbers, health info) into free public AI tools whose terms may allow training or human review. Use anonymized placeholders like "[Client A]" or "[Metric X]" instead.',
            'Ethical AI usage means honesty with audiences: avoid fabricating fake customer testimonials, fake product reviews, or misleading "before/after" imagery. When generating photorealistic human visuals or regulated-category claims, follow platform disclosure rules (such as Meta, Google, and YouTube synthetic-content policies). Finish every deliverable with a Human QA Checklist ensuring strategic fit, tone warmth, readability, accessibility (alt text, contrast), and working links/UTMs.',
          ],
          importantTerminology: [
            {
              term: 'Primary Source Verification',
              definition: 'Tracing any statistic, study, or claim directly back to its original authoritative report, official docs, or dataset.',
              example: 'Checking a cited percentage on the actual Pew Research or government report instead of trusting an AI blog summary.',
            },
            {
              term: 'Algorithmic Bias',
              definition: 'Unintended stereotyping or skewed representation inherited from patterns in AI training data.',
              example: 'An image model depicting only one demographic for an executive role unless prompted inclusively.',
            },
            {
              term: 'Synthetic Content Disclosure',
              definition: 'Transparently labeling materially altered or AI-generated realistic media where platform policies or ethics require it.',
              example: 'Enabling Meta/YouTubeâ€™s "Altered or synthetic content" label on a photorealistic AI video.',
            },
            {
              term: 'Data Minimization',
              definition: 'Sharing only the minimal, anonymized information an AI tool needs to complete a task.',
              example: 'Replacing customer emails and full names with "Customer_01" before summarizing survey comments.',
            },
            {
              term: 'Human QA Gate',
              definition: 'The final mandatory editorial, legal, brand, and technical checklist completed by a marketer before launch.',
              example: 'Signing off on fact-checks, links, UTMs, mobile readability, brand voice, and disclosures.',
            },
          ],
          howItWorks: [
            'Highlight every verifiable claim in your AI draft: numbers, percentages, quotes, laws, prices, dates, and URLs.',
            'Verify each highlighted item directly against a primary sourceâ€”or delete/rewrite unsupported claims cleanly.',
            'Audit creative assets for trademark references, competitor copying, bias, fabricated testimonials, and privacy leaks.',
            'Perform a human editorial pass: strengthen originality, add genuine brand proof, vary sentence rhythm, and check readability.',
            'Complete the 10-point Pre-Publish QA Checklist and record a brief Fact-Check Log for client/portfolio deliverables.',
          ],
          whyBusinessesUseIt: [
            'Prevents costly reputational damage, ad-account suspensions, and regulatory complaints from inaccurate claims.',
            'Maintains consumer trust through authentic testimonials, accurate offers, and transparent creative standards.',
            'Differentiates brands in a sea of low-effort AI slop by preserving genuine human voice and verified expertise.',
            'Builds enterprise and agency credibility via documented governance and audit trails.',
          ],
          typesAndCategories: [
            {
              name: 'Factual & Citation Verification',
              description: 'Independently checking every stat, quote, date, price, and external URL inside AI drafts.',
              example: 'Replacing an unverifiable "64% increase" claim with verified internal data or neutral wording.',
            },
            {
              name: 'IP, Copyright & Trademark Hygiene',
              description: 'Screening prompts and outputs against brand imitation, living artist mimicry, and verbatim copying.',
              example: 'Rejecting a logo mockup that looks too close to a famous competitor mark.',
            },
            {
              name: 'Privacy & Confidentiality Guardrails',
              description: 'Redacting PII, API keys, and sensitive client data prior to AI prompting.',
              example: 'Using dummy data in public tool threads and disabling data-training toggles where available.',
            },
            {
              name: 'Editorial & Ethical Authenticity Review',
              description: 'Eliminating fake reviews, bias, robotic tone, and ensuring clear ad/synthetic disclosures.',
              example: 'Adding alt text, verifying WCAG color contrast, and confirming real customer consent on quotes.',
            },
          ],
          realWorldExamples: [
            {
              brandOrScenario: 'Harbor Health Supplements (Simulated)',
              context: 'An intern generated a landing page claiming "clinically proven to double sleep depth in 7 days" with a fictional journal citation.',
              outcome: 'The Human QA Gate caught both the fabricated citation and the non-compliant health claim before launch, preventing a Meta ad account ban and regulatory exposure.',
              isSimulated: true,
            },
            {
              brandOrScenario: 'MetroBuild Consulting Portfolio Audit',
              context: 'A freelancer attached a concise Fact-Check & QA Log table to every AI-assisted SEO draft delivered to the client.',
              outcome: 'Client leadership approved drafts twice as fast and renewed the retainer specifically citing trustworthy editorial rigor.',
              isSimulated: true,
            },
          ],
          professionalUseCases: [
            'Attaching a standardized Fact-Check & QA Log to client SEO drafts, whitepapers, and ad packs.',
            'Writing a one-page internal AI Acceptable Use Policy for small agencies or startups.',
            'Auditing junior marketersâ€™ AI drafts for legal claims, brand tone, bias, and broken links.',
            'Presenting transparent human-directed AI workflows inside job interviews and client proposals.',
          ],
          toolsRequired: [
            { name: 'Google Search / Primary Sources', cost: 'Free', purpose: 'Checking every statistic, pricing figure, policy, and URL directly at its origin.' },
            { name: 'Google Docs / Sheets', cost: 'Free', purpose: 'Maintaining a clean Fact-Check Log and 10-point Pre-Publish QA Checklist.' },
            { name: 'Grammarly / Hemingway (Free)', cost: 'Freemium', purpose: 'Polishing readability, cutting passive fluff, and catching typos missed by quick reviews.' },
          ],
          toolTutorials: [
            {
              toolName: 'Fact-Check Verification Workflow',
              costType: 'Free',
              requiresLiveAccount: false,
              steps: [
                'Paste your finished AI-assisted draft into a Google Doc.',
                'Use yellow highlight on EVERY statistic, percentage, study name, year, price, legal/medical claim, quote, and URL.',
                'Open a 4-column Fact-Check Log table: Claim | AI Draft Source | Verified Primary Source URL | Status (Verified / Revised / Removed).',
                'Search each claim directly (never ask the same LLM "Are you sure?"). If no primary source exists, delete or soften the statement.',
                'Run a second pass reading aloud to catch robotic transitions and confirm authentic brand voice.',
              ],
              outputPreview: '| Claim | Primary Source URL | Status |\n|---|---|---|\n| Email ROI averages... | https://... (Official Report) | Verified â€“ updated year |',
            },
            {
              toolName: '10-Point Human QA Sign-Off',
              costType: 'Free',
              requiresLiveAccount: false,
              steps: [
                'Check 1â€“3 (Accuracy): All stats verified, zero invented testimonials/reviews, all links & CTAs tested live.',
                'Check 4â€“6 (Safety & Ethics): Zero PII/confidential data used, no trademark/competitor copying, required synthetic/ad disclosures applied.',
                'Check 7â€“8 (Brand & Craft): Sounds human aloud, no banned AI clichÃ©s, inclusive & unbiased framing.',
                'Check 9â€“10 (Technical): Character counts verified (=LEN), alt text & contrast checked, UTM tags intact.',
              ],
              outputPreview: '10/10 signed Pre-Publish QA Checklist attached to your final campaign submission.',
            },
          ],
          practicalDemonstration: {
            title: 'Spotting & Fixing Risky Claims in an AI-Generated Ad & Blog Intro',
            scenario: 'Reviewing a raw AI draft for a simulated budgeting app ("PocketWise").',
            steps: [
              'Raw Draft: "Studies show 82% of millennials save $450/month immediately with budgeting apps. As Dr. James Carter from Harvard said, â€˜PocketWise is guaranteed to make you debt-free in 90 days.â€™"',
              'Flag every high-risk element: "82% / $450/month" (unverified stat), "Dr. James Carter from Harvard" (likely hallucinated endorsement), "guaranteed debt-free in 90 days" (unlawful financial guarantee + ad-policy violation).',
              'Rewrite accurately with real offer framing and verifiable product benefits.',
            ],
            sampleOutput:
              'Issues Caught:\n1. Unverified stat (82% / $450) â†’ Removed.\n2. Fabricated quote/authority (Dr. James Carter) â†’ Removed immediately.\n3. Absolute financial guarantee ("debt-free in 90 days") â†’ High legal & ad-ban risk.\n\nQA-Approved Rewrite:\n"Track every recurring subscription and set custom monthly spending alerts in under five minutesâ€”so you always know where your money is going. Try PocketWise free for 14 days."',
            note: 'Note: Never verify an AIâ€™s claim by simply asking the same AI "Is this true?" Always verify against independent primary sources.',
          },
          handsOnAssignment: {
            title: 'Run a Full Fact-Check Log & 10-Point QA Audit',
            instructions: [
              'Take any AI-generated marketing draft (300â€“500 words) from an earlier exercise or generate a fresh industry draft.',
              'Highlight every factual claim, stat, date, quote, and link.',
              'Complete a 4-column Fact-Check Log verifying each item with primary URLs or revising/removing unsupported claims.',
              'Score the asset against the 10-point Human QA Checklist and write a 3-line summary of improvements made.',
            ],
            deliverable: 'Annotated draft + completed Fact-Check Log + signed 10-point QA Checklist.',
            estimatedMinutes: 25,
          },
          expectedPracticalOutput:
            'A publication-safe draft backed by a transparent Fact-Check Log and completed Human QA Checklist demonstrating real editorial governance.',
          commonMistakes: [
            'Asking the same AI chat "Are these stats accurate?" instead of verifying via independent primary sources.',
            'Using AI to invent fake customer testimonials, names, star ratings, or "before/after" images.',
            'Pasting unredacted client secrets, login credentials, or personal customer emails into free public AI prompts.',
            'Assuming that because an AI tool generated an image or text, it is automatically copyright-safe and ad-policy compliant.',
          ],
          bestPractices: [
            'Treat every AI output as a first draft from a fast but overconfident junior internâ€”verify before publishing.',
            'Keep a reusable Fact-Check Log template for high-stakes SEO, whitepaper, and paid-ad deliverables.',
            'Practice strict data minimization: anonymize client and customer details before prompting.',
            'Add authentic human perspective, real screenshots, and transparent disclosures to stand out ethically.',
          ],
          interviewQuestions: [
            {
              question: 'Why is asking ChatGPT "Are you sure this statistic is true?" not real fact-checking?',
              sampleAnswer: 'Because the model has the same underlying probability bias and can either double down on the hallucination or politely retract even a true fact. Real fact-checking always traces the claim back to an independent, authoritative primary source.',
            },
            {
              question: 'What ethical red lines do you enforce when using AI in digital marketing?',
              sampleAnswer: 'Never fabricate reviews or testimonials, never paste confidential or personal customer data into public tools, never impersonate living creators or trademarks, never ship unverified health/financial claims, and disclose synthetic media wherever platform policy or transparency demands it.',
            },
          ],
          faqs: [
            {
              question: 'Does Google penalize content simply for being AI-assisted?',
              answer: 'Googleâ€™s guidance focuses on content quality, helpfulness, and people-first valueâ€”not the tool used. Mass-produced, unverified, spammy content with no original value risks demotion; genuinely helpful, accurate, human-edited content with E-E-A-T performs well.',
            },
            {
              question: 'What should I include in an AI disclosure note for clients or my Capstone portfolio?',
              answer: 'Briefly state which tools assisted with ideation, outlining, or layoutâ€”and document how humans led strategy, verified facts, customized brand voice, and executed final QA.',
            },
          ],
          lessonSummary:
            'Trust is your most valuable marketing asset. By combining primary-source fact-checking, data privacy, copyright hygiene, ethical transparency, and a disciplined 10-point Human QA Gate, you can harness AI at full speed without risking credibility. You are now ready to complete your Integrated Digital Marketing Campaign Capstone!',
          qaItems: buildSixCategoryQA('m10-c5', 'ai-ethics-qa', {
            basic: {
              q: 'What is the #1 rule before publishing any statistic generated by an AI model?',
              a: 'Verify the exact number, year, and context directly against an independent primary sourceâ€”or remove it.',
              ex: 'AI models generate plausible-sounding numbers that are frequently fabricated, outdated, or misattributed.',
              rw: 'Highlighting every percentage and tracing it to the original report URL catches silent hallucinations before launch.',
              why: 'One bogus stat undermines reader trust across an entire campaign.',
            },
            intermediate: {
              q: 'What kind of information should NEVER be pasted into free public AI tools?',
              a: 'Personally identifiable customer data (names, emails, phones), client contracts, passwords/API keys, and confidential unpublished financials.',
              ex: 'Free consumer tiers may store prompts for service improvement or review. Always anonymize inputs via data minimization.',
              rw: 'Replace real emails and client names with "Customer_01" and "Client_A" before summarizing feedback.',
              why: 'Protecting client confidentiality and privacy laws is a baseline professional obligation.',
            },
            advanced: {
              q: 'Why can purely raw AI-generated outputs create copyright and competitive-moat risks for a brand?',
              a: 'Many jurisdictions limit copyright protection for unedited machine-only outputs, outputs can unintentionally echo training patterns/trademarks, and competitors can easily generate identical generic content.',
              ex: 'Meaningful human creative direction, editing, proprietary data, and brand-specific art composition provide stronger legal defensibility and market differentiation.',
              rw: 'Combining real product photography, custom typography, SME insights, and verified internal benchmarks builds assets competitors cannot clone in one prompt.',
              why: 'Human authorship protects both legal defensibility and strategic distinctiveness.',
            },
            scenario: {
              q: 'A teammate suggests generating 10 realistic fake customer testimonials with AI portraits to boost a brand-new landing pageâ€™s conversion rate. How do you respond?',
              a: 'Refuse firmlyâ€”fabricating reviews and fake endorsements is unethical, destroys brand trust, and violates advertising/consumer-protection regulations in most markets.',
              ex: 'Early brands without reviews should use transparent alternatives: founder guarantee, product demo GIFs, verified beta-tester feedback, or free trial offers.',
              rw: 'Launching a "Founding 20 Beta Reviewers" offer earns real, permissioned quotes legally and credibly.',
              why: 'Short-term deception exposes brands to severe fines, bans, and permanent reputational damage.',
            },
            interview: {
              q: 'Walk me through your pre-publish QA checklist for an AI-assisted SEO article or ad campaign.',
              a: 'I audit four pillars: (1) Factual accuracy via primary-source Fact-Check Log, (2) Legal/Privacy/Ethics (no PII, fake reviews, risky claims, or IP issues), (3) Brand craft & inclusivity (human voice, zero clichÃ©s, alt text), and (4) Technical checks (=LEN caps, live links, UTMs).',
              ex: 'A structured 4-pillar checklist is repeatable across teams and shows mature operational ownership.',
              rw: 'Attaching the signed checklist to every client delivery speeds up approval cycles and demonstrates accountability.',
              why: 'Hiring managers look for marketers who pair AI speed with executive-grade risk management.',
            },
            faq: {
              q: 'Is using AI assistance allowed for a real-world portfolio or agency project?',
              a: 'Yesâ€”when disclosed honestly and paired with genuine human strategy, original inputs, verified facts, and thoughtful QA. Employers actively want marketers who know how to govern AI responsibly.',
              ex: 'Showing your prompt architecture, before/after edits, and Fact-Check Log makes your portfolio strongerâ€”not weaker.',
              rw: 'Include a brief "AI & QA Process Note" inside your Capstone deck explaining where AI accelerated execution and where human judgment led.',
              why: 'Responsible AI fluency is now a core hiring differentiator.',
            },
          }),
          quickQuizIds: ['q-m10-4'],
        }),
      ],
    },
  ],
  assignments: [
    {
      id: 'a-m10-1',
      moduleId: 'mod-10',
      chapterId: 'm10-c2',
      title: 'AI-Assisted Content Strategy',
      objective:
        'Build an evidence-grounded content strategy combining Voice-of-Customer synthesis, content pillars, keyword clusters, and a 4-week editorial roadmap.',
      businessScenario:
        'You have joined a growing D2C or B2B brand (your choiceâ€”real or clearly labeled simulated) that publishes random content with no clear funnel strategy. Leadership wants a structured 30-day AI-assisted content strategy backed by real market signals.',
      skillsToLearn: [
        'CRAFT & Few-Shot prompting',
        'Voice-of-Customer (VoC) review synthesis',
        'Topic clustering & search intent mapping',
        'Funnel-balanced content pillar architecture',
      ],
      requiredTools: [
        { name: 'ChatGPT', cost: 'Freemium', url: 'https://chat.openai.com' },
        { name: 'Google Gemini', cost: 'Freemium', url: 'https://gemini.google.com' },
        { name: 'Google Sheets', cost: 'Free', url: 'https://sheets.google.com' },
        { name: 'Google Keyword Planner', cost: 'Free', url: 'https://ads.google.com/home/tools/keyword-planner/' },
      ],
      requiredResources: [
        'Brand Context Block (target audience, offer, voice, 5 banned words)',
        '15â€“20 anonymized real public reviews or forum comments',
        '15â€“25 real keywords from Google Autosuggest / Keyword Planner',
      ],
      stepByStepInstructions: [
        'Write a crisp 10-line Brand Context Block defining target ICP, core offer, brand tone, and 5 banned AI clichÃ© words.',
        'Collect 15â€“20 anonymized real reviews and synthesize them using Gemini or ChatGPT into a VoC matrix (Theme, Exact Quote, Objection/Pain, Content Hook).',
        'Cluster 15â€“25 real keywords by topic cluster and search intent (Informational, Commercial, Transactional) ensuring one primary URL per cluster.',
        'Define 3â€“4 core Content Pillars mapped across TOFU, MOFU, and BOFU goals.',
        'Organize a 4-week Content Strategy Table detailing Week, Channel, Pillar, Topic/Keyword, Format, and Primary KPI.',
        'Include a short "Prompt & Verification Note" showing one prompt used and how you spot-checked insights.',
      ],
      expectedOutput:
        'A polished Google Sheet or PDF Content Strategy containing Brand Context, VoC Matrix, Keyword Clusters, Content Pillars, and a 4-Week Roadmap.',
      exampleOutput:
        'Tabs: (1) Brand Brief & Prompts | (2) VoC Synthesis (15 real quotes) | (3) Keyword Clusters (4 URLs, 0 cannibalization) | (4) 30-Day Funnel Content Plan.',
      submissionRequirements: [
        'Link or exported PDF/CSV of your completed Content Strategy document.',
        'Include at least 1 exact prompt used plus a note verifying quoted VoC snippets.',
        'Clearly label whether the business data is real or simulated.',
      ],
      evaluationCriteria: [
        'Insights grounded in real anonymized input data (no fabricated stats).',
        'Zero search-intent mixing or keyword cannibalization inside clusters.',
        'Clear balance across TOFU, MOFU, and BOFU content pillars.',
        'Actionable, brand-specific roadmap with zero generic AI fluff.',
      ],
      evaluationChecklist: [
        'Brand Context Block includes audience, offer, tone, and 5 banned words',
        'VoC Matrix cites real anonymized quotes accurately',
        'Keyword clusters labeled with intent and assigned 1 URL each',
        '4-week strategy covers at least 3 distinct content pillars',
        'Prompt documentation & sanity check included',
      ],
      commonMistakes: [
        'Asking AI to invent search volumes instead of pulling real tool keywords.',
        'Skipping VoC inputs and producing generic stereotypes.',
        'Over-indexing on TOFU inspirational posts with zero BOFU conversion assets.',
      ],
      estimatedHours: 1,
    },
    {
      id: 'a-m10-2',
      moduleId: 'mod-10',
      chapterId: 'm10-c3',
      title: 'Generate a Multi-Platform Social Content Batch',
      objective:
        'Use the Core-to-Spoke repurposing engine and structured prompts to generate, edit, and organize a cohesive 10-post social media batch across two platforms.',
      businessScenario:
        'Using the brand and content pillars from Assignment 1, your client needs two weeks of ready-to-schedule social content spanning educational, proof, behind-the-scenes, and offer postsâ€”without sounding AI-generated.',
      skillsToLearn: [
        'Core-to-Spoke content repurposing',
        'Few-Shot brand voice calibration',
        'Hook writing & CTA alignment',
        'Visual direction notes for Canva production',
      ],
      requiredTools: [
        { name: 'ChatGPT', cost: 'Freemium', url: 'https://chat.openai.com' },
        { name: 'Canva AI', cost: 'Freemium', url: 'https://www.canva.com' },
        { name: 'Google Sheets', cost: 'Free', url: 'https://sheets.google.com' },
      ],
      requiredResources: [
        '1 approved 200â€“300 word core brief/insight piece',
        '2â€“3 real Few-Shot hook or caption samples',
      ],
      stepByStepInstructions: [
        'Paste your Brand Context Block + 2â€“3 Few-Shot voice examples into ChatGPT.',
        'Generate a 10-post batch (e.g., 5 Instagram + 5 LinkedIn, or 10 platform-specific posts) spanning at least 3 content pillars.',
        'Include columns for Post #, Platform, Pillar, Funnel Stage, Format (Carousel/Reel/Static/Text), Hook (â‰¤12 words), Full Caption, Visual/Canva Brief, Hashtags (3â€“5 relevant), and Single CTA.',
        'Perform a human voice edit on every hook and captionâ€”read aloud and strip robotic openers ("Ready to...", "Unlock...").',
        'Design at least 2 sample visual posts in Canva matching your batch briefs.',
      ],
      expectedOutput:
        'A 10-post ready-to-publish Social Content Batch spreadsheet plus 2 exported Canva sample visuals.',
      exampleOutput:
        '10 tightly edited posts tied to Education, Proof, and Offer pillars, with 2 clean 4:5 carousel/static PNG samples.',
      submissionRequirements: [
        'Spreadsheet link or exported CSV/PDF with all 10 edited social posts.',
        '2 PNG/JPG visual mockups exported from Canva.',
        'Brief note showing 2 specific human edits you made to improve AI drafts.',
      ],
      evaluationCriteria: [
        'Posts feel platform-native and distinctâ€”not copy-pasted duplicates.',
        'Strong, scroll-stopping hooks free from AI clichÃ©s.',
        'Clean, legible Canva visuals with strong contrast and negative space.',
        'Every post carries exactly one clear CTA aligned to funnel stage.',
      ],
      evaluationChecklist: [
        '10 complete posts across chosen platform(s) and 3+ pillars',
        'Few-Shot brand voice prompt applied and documented',
        'Every caption edited aloud for natural human cadence',
        '2 clean Canva visuals exported and attached',
        'Before/after edit examples documented',
      ],
      commonMistakes: [
        'Leaving emojis, hashtags, and "In todayâ€™s world..." filler unedited.',
        'Writing identical LinkedIn and Instagram copy without adapting format or tone.',
        'Putting cramped, low-contrast text over noisy AI backgrounds.',
      ],
      estimatedHours: 0.75,
    },
    {
      id: 'a-m10-3',
      moduleId: 'mod-10',
      chapterId: 'm10-c3',
      title: 'Prepare Multi-Channel Ad Creatives & Copy',
      objective:
        'Create a structured paid-media testing pack featuring character-verified Google Search RSA copy, framework-driven Meta ad copy, and Canva AI ad visuals.',
      businessScenario:
        'Your brand is launching a â‚¹25,000 ($300 eq.) test campaign across Google Search and Meta Ads. You must deliver hypothesis-tagged ad copy and clean creative variants ready for campaign upload.',
      skillsToLearn: [
        'PAS, AIDA, and BAB ad copywriting frameworks',
        'Google Ads RSA character compliance (=LEN)',
        'Structured A/B testing nomenclature',
        'Text-free AI background prompting + Canva typography compositing',
      ],
      requiredTools: [
        { name: 'ChatGPT', cost: 'Freemium', url: 'https://chat.openai.com' },
        { name: 'Canva AI', cost: 'Freemium', url: 'https://www.canva.com' },
        { name: 'Google Sheets', cost: 'Free', url: 'https://sheets.google.com' },
      ],
      requiredResources: [
        'Clear offer details (price, free trial, guarantee, or lead magnet)',
        'Top 3 customer pain points from Assignment 1 VoC matrix',
      ],
      stepByStepInstructions: [
        'Generate 15 Google Ads RSA Headlines (â‰¤30 chars) and 4 Descriptions (â‰¤90 chars) grouped by Benefit, Proof, Keyword Match, Objection, and CTA.',
        'Verify EVERY headline and description inside Google Sheets using =LEN() and fix any overflow until 100% pass.',
        'Write 3 distinct Meta Ad copy variants using PAS, AIDA, and BAB frameworksâ€”tagging each with a clear test hypothesis.',
        'Generate 2â€“3 clean, text-free background visuals in Canva AI Magic Media reserving deliberate negative space.',
        'Layer crisp brand typography, product/visual focus, and pill CTA buttons in Canva across 4:5 (Feed) and 9:16 (Story/Reel) dimensions.',
      ],
      expectedOutput:
        'A verified Paid Ad Copy Matrix (Google RSA + Meta PAS/AIDA/BAB) plus 3 exported Canva ad creatives.',
      exampleOutput:
        'Sheet showing green "=LEN PASS" status on all 19 Google RSA assets, 3 hypothesis-tagged Meta ads, and 3 crisp PNG creatives.',
      submissionRequirements: [
        'Google Sheet/PDF containing Google RSA set with visible =LEN() counts and 3 Meta ad variants.',
        '3 exported ad creative PNGs (include at least one 4:5 and one 9:16 variation).',
        'Include the exact Canva AI image prompt(s) used.',
      ],
      evaluationCriteria: [
        '100% adherence to Google Ads character limits (â‰¤30 / â‰¤90).',
        'Distinct psychological testing angles across PAS, AIDA, and BAB.',
        'Crisp, readable overlaid typographyâ€”zero warped AI-baked text.',
        'Compliant, realistic claims with zero prohibited guarantees.',
      ],
      evaluationChecklist: [
        '15 Google RSA headlines â‰¤30 chars verified via =LEN()',
        '4 Google RSA descriptions â‰¤90 chars verified via =LEN()',
        '3 Meta Ad variants written using PAS, AIDA, and BAB',
        '3 clean Canva ad creatives exported (with negative space + legible CTAs)',
        'Test hypothesis label assigned to every ad variant',
      ],
      commonMistakes: [
        'Trusting ChatGPT character counts without running =LEN().',
        'Baking misspelled ad text directly inside the AI image generator.',
        'Making prohibited superlative or guaranteed-result claims.',
      ],
      estimatedHours: 0.75,
    },
    {
      id: 'a-m10-4',
      moduleId: 'mod-10',
      chapterId: 'm10-c5',
      title: 'Create an SEO Content Draft with Fact-Check Log',
      objective:
        'Produce one high-quality, human-edited SEO article draft built from a structured content briefâ€”backed by a transparent Fact-Check Log and 10-point Human QA Checklist.',
      businessScenario:
        'You are tasked with drafting a flagship blog guide targeting a high-intent keyword cluster from Assignment 1. Before publication, your editor requires verified facts, authentic human polish, and complete on-page SEO metadata.',
      skillsToLearn: [
        'Intent-matched SEO outlining & on-page optimization',
        'Section-by-section AI drafting with E-E-A-T integration',
        'Primary-source fact-checking & hallucination removal',
        'Pre-publish Human QA governance',
      ],
      requiredTools: [
        { name: 'ChatGPT / Google Gemini', cost: 'Freemium', url: 'https://gemini.google.com' },
        { name: 'Google Docs', cost: 'Free', url: 'https://docs.google.com' },
        { name: 'Google Search', cost: 'Free', url: 'https://www.google.com' },
      ],
      requiredResources: [
        '1 target keyword cluster & search intent label from Assignment 1',
        'Top 3 live SERP competitor outlines scanned for subtopic gaps',
      ],
      stepByStepInstructions: [
        'Finalize an SEO Content Brief: Target Keyword, Search Intent, Title Tag (â‰¤60 chars), Meta Description (â‰¤155 chars), URL slug, H1/H2/H3 outline, and 3 FAQ questions.',
        'Draft the article section by section (800â€“1,200 words) using AI as a drafting assistantâ€”never via a single one-shot mega-prompt.',
        'Insert at least 2 original E-E-A-T elements (e.g., practical mini-table, realistic worked example, or specific checklist).',
        'Highlight every factual claim, statistic, date, quote, or link and complete a 4-column Fact-Check Log referencing authoritative primary source URLs (or removing unsupported claims).',
        'Run and sign the 10-point Human QA Checklist covering accuracy, tone, originality, privacy, links, and readability.',
      ],
      expectedOutput:
        'One polished, publish-ready 800â€“1,200 word SEO article draft including metadata, Fact-Check Log, and signed QA Checklist.',
      exampleOutput:
        'Google Doc with SEO Header Card, structured H2/H3 article, embedded comparison table, 5 verified citations in the Fact-Check Log, and 10/10 QA sign-off.',
      submissionRequirements: [
        'Google Doc or PDF link containing Brief + Full SEO Draft + Fact-Check Log + QA Checklist.',
        'Title tag and meta description character counts explicitly confirmed.',
        'At least 1 example documenting a claim revised or removed during fact-checking.',
      ],
      evaluationCriteria: [
        'Strong search-intent alignment and clear H1/H2/H3 hierarchy.',
        'Reads naturally and delivers genuine practical value (low fluff).',
        'Every factual claim verified via primary source URL or cleanly softened/removed.',
        'Complete on-page SEO metadata and signed Human QA Checklist.',
      ],
      evaluationChecklist: [
        'Title Tag â‰¤60 chars, Meta Description â‰¤155 chars, clean URL slug',
        '800â€“1,200 words drafted section-by-section with 2+ original E-E-A-T assets',
        'Every stat/date/claim tracked in 4-column Fact-Check Log',
        'FAQ block answers 3 real searcher questions',
        '10-point Human QA Checklist completed and signed',
      ],
      commonMistakes: [
        'Generating the whole article in one prompt, resulting in shallow repetitive prose.',
        'Leaving unverified percentages or broken links inside the draft.',
        'Keyword stuffing instead of covering entities naturally.',
      ],
      estimatedHours: 1,
    },
    {
      id: 'a-m10-5',
      moduleId: 'mod-10',
      chapterId: 'm10-c5',
      title: 'Final Capstone: Integrated Digital Marketing Campaign',
      objective:
        'Synthesize every core discipline from Modules 1â€“10â€”strategy, personas, SEO, content, social media, paid ads, email, analytics, AI workflows, and QA governanceâ€”into one cohesive, portfolio-ready Integrated Digital Marketing Campaign.',
      businessScenario:
        'You are presenting a complete 30-day multi-channel launch or growth campaign plan to the Founder/CMO of a real or simulated business (clearly labeled). Your deck/dossier must show how every channel connects into a single measurable funnelâ€”from first impression to conversion, retention, and weekly optimization.',
      skillsToLearn: [
        'End-to-end omnichannel campaign architecture',
        'Budget allocation, KPI trees, and UTM tracking hygiene',
        'Coordinated creative execution across SEO, Social, Paid Ads & Email',
        'Responsible AI workflow integration & executive presentation',
      ],
      requiredTools: [
        { name: 'ChatGPT & Google Gemini', cost: 'Freemium', url: 'https://chat.openai.com' },
        { name: 'Canva AI', cost: 'Freemium', url: 'https://www.canva.com' },
        { name: 'Google Sheets & Docs / Slides', cost: 'Free', url: 'https://docs.google.com' },
        { name: 'Free AI Workflow Tools (Zapier/Make)', cost: 'Freemium', url: 'https://www.make.com' },
      ],
      requiredResources: [
        'Completed outputs from Assignments a-m10-1 through a-m10-4 (refined and integrated)',
        'Earlier academy deliverables (funnel concept, landing page wireframe, email flow, GA4/UTM tracking sheet)',
      ],
      requiresLiveAccountOrBudget:
        'No live ad spend required. All campaign budgets, traffic projections, and KPI benchmarks may be clearly labeled simulated assumptions.',
      stepByStepInstructions: [
        'Executive Summary & Business Context (Slides 1â€“2): Define the brand, campaign objective (SMART goal), offer, 30-day timeline, total budget (simulated or real), and target KPIs.',
        'Audience, VoC & Positioning (Slides 3â€“4): Summarize target ICP, key VoC quotes, competitor white space, and core messaging hook.',
        'Integrated Funnel Architecture (Slide 5): Map TOFU â†’ MOFU â†’ BOFU â†’ Retention showing exact channel roles (SEO, Social, Google/Meta Ads, Landing Page, Email) and lead capture offer.',
        'Channel Execution Packs (Slides 6â€“9): Embed highlights from your SEO Content Brief + Draft (a-m10-4), 10-post Social Calendar + Canva samples (a-m10-2), and verified Google RSA + Meta Ads pack + 3 creatives (a-m10-3).',
        'Email Nurture & Landing Page Conversion Plan (Slide 10): Sketch the landing page hero/proof/CTA wireframe and a 3-email automated welcome/nurture sequence.',
        'Analytics, UTM Sheet & KPI Dashboard Plan (Slide 11): Provide standardized UTM naming conventions, event tracking plan (GA4 events), channel budget split, and a Sheets KPI model with formulas.',
        'AI Workflow & Responsible Governance Note (Slide 12): Include one automation blueprint (Trigger â†’ AI â†’ Action â†’ Human Gate), sample prompts, Fact-Check Log summary, and 10-point QA sign-off.',
        '30-Day Execution Roadmap & Optimization Cadence (Slide 13): Detail Week 1â€“4 milestones, A/B testing hypotheses, and risks with mitigation steps.',
      ],
      expectedOutput:
        'A cohesive 12â€“15 slide Capstone Campaign Deck (or structured PDF dossier) plus a linked Campaign Workbook (Google Sheets) containing verified budgets, ad copy, UTMs, and content calendars.',
      exampleOutput:
        'Portfolio-ready "30-Day Integrated Growth Campaign" combining clear funnel strategy, live-formula KPI workbook, verified multi-channel creatives, automation blueprint, and transparent AI QA audit.',
      submissionRequirements: [
        'Complete 12â€“15 slide PDF / Canva / Google Slides Capstone Deck.',
        'Linked Campaign Workbook (Google Sheets) with Budget/KPI formulas, Content Calendar, Ad Copy (=LEN verified), and UTM Tracker.',
        'Explicit Real vs. Simulated data label on assumptions and metrics.',
        'Completed AI Disclosure, Fact-Check Log summary, and 10-point Human QA Checklist.',
        'Toggle "Add to Portfolio" once submitted to publish as your Academy Flagship Project.',
      ],
      evaluationCriteria: [
        'Strategic cohesion: every channel, message, and offer reinforces one SMART campaign goal.',
        'Execution completeness: SEO, Social, Ads, Landing Page, Email, Analytics, and AI Workflows all clearly delivered.',
        'Quantitative rigor: realistic budget splits, clean UTM conventions, and formula-verified KPI tracking.',
        'Governance & polish: zero AI clichÃ©s, verified claims, clean visual hierarchy, and honest real/simulated labeling.',
      ],
      evaluationChecklist: [
        'Executive Summary with SMART goal, timeline, and budget included',
        'Evidence-based ICP, VoC quotes, and competitor white space documented',
        'End-to-end TOFU â†’ MOFU â†’ BOFU â†’ Retention funnel mapped',
        'SEO brief/draft, Social batch, and verified Google/Meta Ad pack integrated',
        'Landing page wireframe + 3-email nurture sequence included',
        'GA4 events, UTM naming table, and Sheets KPI formulas linked',
        'AI Automation Blueprint + Fact-Check Log + 10-pt QA sign-off attached',
        'Real vs. Simulated metrics clearly labeled throughout',
        'Added to Portfolio Hub as your flagship showcase project',
      ],
      commonMistakes: [
        'Submitting disconnected assignments stapled together without a unified message, offer, or funnel.',
        'Leaving unverified placeholder numbers or forgetting to label simulated projections honestly.',
        'Omitting measurement: no UTM tags, no GA4 conversion event list, or broken spreadsheet formulas.',
        'Neglecting visual polishâ€”cluttered slides filled with dense pasted AI paragraphs.',
      ],
      isFinalDeliverable: true,
      estimatedHours: 2,
    },
  ],
  examQuestionIds: ['q-m10-1', 'q-m10-2', 'q-m10-3', 'q-m10-4'],
};
