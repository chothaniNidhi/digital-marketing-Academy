import { Module } from '../../types/lms';
import { buildLesson, buildSixCategoryQA } from '../contentHelpers';
import { supEcomGrowth } from './supplementaryPart2';
import { supBrandPsych } from './supplementaryPart3';
import { supCareerAgency } from './supplementaryPart4';

/**
 * Supplementary Digital Marketing Modules (SUP-01 to SUP-04)
 * Clearly separated from the 120-hour core curriculum (`isSupplementary: true`
 * on every Module and every Lesson). Covers all 23 specialized topics with
 * all 21 structured sections, 6-category Q&A, and practical assignments.
 */
export const supplementaryModules: Module[] = [
  // =========================================================================
  // MODULE 11 (SUP-01): Web, WordPress & Conversion Rate Optimization
  // =========================================================================
  {
    id: 'sup-web-cro',
    number: 11,
    code: 'SUP-01',
    title: 'Web, WordPress & Conversion Rate Optimization',
    shortTitle: 'Web, WP & CRO',
    description:
      'Master the marketer-side foundations of websites, WordPress publishing workflows, high-converting landing page optimization, and systematic Conversion Rate Optimization (CRO) experiments.',
    durationHours: 4,
    theoryHours: 1,
    practicalHours: 3,
    difficulty: 'intermediate',
    skillKey: 'cro_web',
    finalDeliverableTitle: 'CRO Audit, Wireframe & WordPress Landing Page Blueprint',
    isSupplementary: true,
    accentColor: '#0EA5E9',
    tools: [
      { name: 'WordPress.org / LocalWP', cost: 'Free', note: 'Build and test WordPress sites locally at zero cost' },
      { name: 'Microsoft Clarity', cost: 'Free', note: 'Heatmaps, session recordings, and rage-click diagnostics' },
      { name: 'Google PageSpeed Insights', cost: 'Free', note: 'Core Web Vitals (LCP, INP, CLS) auditing' },
      { name: 'Figma', cost: 'Freemium', note: 'Landing page wireframing and visual hierarchy planning' },
      { name: 'Google Looker Studio / GA4', cost: 'Free', note: 'Funnel drop-off and conversion tracking' },
    ],
    chapters: [
      {
        id: 'sup-web-cro-ch1',
        moduleId: 'sup-web-cro',
        number: 1,
        title: 'Website & WordPress Foundations',
        description:
          'Understand how domains, DNS, hosting, HTML/CSS structure, Core Web Vitals, and WordPress CMS architecture affect SEO, ad quality scores, and conversions.',
        estimatedHours: 2,
        topicsCovered: ['Website fundamentals for marketers', 'WordPress fundamentals'],
        lessons: [
          buildLesson({
            id: 'sup-web-cro-l1',
            moduleId: 'sup-web-cro',
            chapterId: 'sup-web-cro-ch1',
            title: 'Website fundamentals for marketers',
            durationMinutes: 60,
            level: 'beginner',
            isSupplementary: true,
            introduction:
              'Every paid ad, email, SEO click, and social bio eventually lands on a website. Even if you never become a full-stack developer, understanding Website fundamentals for marketers lets you diagnose slow pages, brief developers accurately, verify tracking pixels, and protect conversion rates.',
            learningObjectives: [
              'Explain how domains, DNS records, web hosting, SSL/TLS, and CDNs cooperate to load a page.',
              'Identify essential HTML/CSS/JS elements marketers touch daily (meta tags, H1–H6, alt text, canonicals, scripts).',
              'Audit page speed and Core Web Vitals (LCP, INP, CLS) using Google PageSpeed Insights.',
              'Spot mobile responsiveness, navigation, and broken-link issues before launching paid campaigns.',
            ],
            meaningAndDefinition:
              'Website fundamentals for marketers refers to the practical architectural, structural, performance, and UX knowledge needed to plan, audit, launch, and optimize marketing websites—bridging business goals and developer execution.',
            detailedExplanation: [
              'When a user clicks your ad, the browser queries DNS (Domain Name System) to translate a domain name (e.g., brightskin.example) into an IP address pointing to a web host or CDN edge server. Over HTTPS (SSL/TLS encryption), the server responds with HTML, CSS, JavaScript, and media assets.',
              'Search engines and ad platforms evaluate the technical health of that response. Slow Time to First Byte (TTFB), unoptimized hero images causing high Largest Contentful Paint (LCP), heavy third-party tracking scripts delaying Interaction to Next Paint (INP), and layout shifts (CLS) directly reduce ad Quality Scores and organic rankings.',
              'Marketers also need fluency in URL architecture (clean slugs, lowercase hyphens, logical subfolders like /services/seo-audit), HTTP status codes (200 OK, 301 permanent redirect, 302 temporary redirect, 404 not found, 500 server error), and responsive breakpoints (mobile-first design).',
            ],
            importantTerminology: [
              { term: 'DNS (Domain Name System)', definition: 'The internet directory translating human-readable domains into server IP addresses.', example: 'Pointing an A record or CNAME record to Shopify or Webflow.' },
              { term: 'SSL/TLS & HTTPS', definition: 'Encryption protocol protecting data between browser and server; required for trust and SEO.', example: 'Padlock icon in browser address bar ensuring safe checkout forms.' },
              { term: 'CDN (Content Delivery Network)', definition: 'Geographically distributed servers caching static assets closer to visitors.', example: 'Cloudflare serving product images from the nearest regional edge node.' },
              { term: 'Core Web Vitals', definition: 'Google UX metrics: LCP (loading <= 2.5s), INP (interactivity <= 200ms), CLS (visual stability <= 0.1).', example: 'Compressing a 2.8 MB hero PNG into a 140 KB WebP to pass LCP.' },
              { term: '301 Redirect', definition: 'Permanent server-side redirect passing SEO link equity from an old URL to a new URL.', example: 'Redirecting /spring-sale to /offers after a seasonal campaign.' },
              { term: 'Responsive Design', definition: 'CSS layout technique adapting pages seamlessly across mobile, tablet, and desktop screens.', example: 'Stacking a 3-column pricing grid into 1 readable column on a 390px phone.' },
            ],
            howItWorks: [
              'Visitor clicks link or types URL → Browser resolves domain via DNS.',
              'TLS handshake establishes encrypted HTTPS connection to CDN or origin server.',
              'Server returns HTML document referencing CSS styles, JavaScript bundles, fonts, and images.',
              'Browser parses DOM, renders above-the-fold content, and fires analytics/marketing tags (GA4, Meta Pixel).',
              'User interacts with navigation, forms, or checkout; Core Web Vitals measure smoothness and responsiveness.',
            ],
            whyBusinessesUseIt: [
              'Faster pages consistently reduce bounce rates and improve paid media return on ad spend (ROAS).',
              'Clean URL hierarchy and HTTPS protect organic search visibility and user trust.',
              'Marketers who speak developer language reduce rework cycles and cut launch delays.',
            ],
            typesAndCategories: [
              { name: 'Static / JAMstack Sites', description: 'Pre-built HTML/CSS/JS served from a CDN; ultra-fast and secure.', example: 'Marketing microsite built with Next.js or Astro hosted on Vercel.' },
              { name: 'CMS-Powered Websites', description: 'Dynamic database-backed sites letting non-coders publish pages.', example: 'Company blog and service pages running on WordPress.' },
              { name: 'Hosted E-Commerce Platforms', description: 'All-in-one SaaS storefronts handling carts, payments, and hosting.', example: 'D2C apparel brand selling via Shopify.' },
              { name: 'No-Code Landing Page Builders', description: 'Drag-and-drop tools focused on rapid campaign iteration.', example: 'Lead-gen funnel pages created in Unbounce, Framer, or Webflow.' },
            ],
            realWorldExamples: [
              { brandOrScenario: 'Lumen Dental Clinic (Simulated)', context: 'Google Ads campaigns suffered a 71% mobile bounce rate with 5.4s LCP from an uncompressed 4 MB homepage video.', outcome: 'Replacing the autoplay video with a 120 KB WebP hero image and simplifying mobile nav cut LCP to 1.9s and raised booking rate from 1.8% to 3.4%.', isSimulated: true },
              { brandOrScenario: 'NorthPeak SaaS Redesign (Simulated)', context: 'Migrated 80 blog URLs without setting 301 redirects, triggering spikes in 404 errors and losing 38% of organic traffic.', outcome: 'Implementing a complete URL redirect map recovered 92% of organic sessions within six weeks.', isSimulated: true },
            ],
            professionalUseCases: [
              'Conducting a pre-launch QA checklist before spending budget on Google or Meta Ads.',
              'Auditing Core Web Vitals and creating prioritized developer tickets in Jira or Asana.',
              'Checking robots.txt, XML sitemap, and canonical tags during site migrations.',
              'Inspecting tracking script execution in Chrome DevTools Network tab.',
            ],
            toolsRequired: [
              { name: 'Google PageSpeed Insights', cost: 'Free', purpose: 'Measure lab and field Core Web Vitals on mobile and desktop.' },
              { name: 'Chrome DevTools', cost: 'Free', purpose: 'Inspect HTML, mobile viewports, console errors, and network requests.' },
              { name: 'Squoosh.app', cost: 'Free', purpose: 'Compress and convert oversized JPG/PNG assets into WebP/AVIF.' },
              { name: 'httpstatus.io', cost: 'Free', purpose: 'Bulk-check HTTP status codes and redirect chains.' },
            ],
            toolTutorials: [
              {
                toolName: 'Google PageSpeed Insights',
                costType: 'Free',
                requiresLiveAccount: false,
                steps: [
                  'Go to pagespeed.web.dev and enter the target URL.',
                  'Wait for analysis and review the Mobile tab first (most ad traffic is mobile).',
                  'Record LCP, INP, CLS, and TTFB in an audit spreadsheet.',
                  'Open the Opportunities section to identify exact image, CSS, or script bottlenecks.',
                  'Repeat on Desktop and export top 3 fixes for the developer brief.',
                ],
                outputPreview: 'Mobile Performance: 58 → Issues: Hero image 2.1 MB (save 1.8s), 3 render-blocking fonts, unused GTM tags.',
              },
              {
                toolName: 'Chrome DevTools Mobile Audit',
                costType: 'Free',
                requiresLiveAccount: false,
                steps: [
                  'Open the page in Google Chrome and press F12 (or Ctrl+Shift+I).',
                  'Click the Toggle Device Toolbar icon and pick iPhone 14 Pro (390x844).',
                  'Inspect above-the-fold clarity: is the headline, value prop, and CTA visible without scrolling?',
                  'Switch to the Network tab, reload, and confirm zero failed (red 404/500) requests.',
                  'Check Console for JavaScript errors that could break forms or analytics tags.',
                ],
                outputPreview: 'Viewport verified at 390px; sticky CTA overlaps cookie banner (flagged high priority); 0 JS errors.',
              },
            ],
            practicalDemonstration: {
              title: 'Pre-Launch Technical & UX Audit for a Service Website',
              scenario: 'A B2B cybersecurity consultancy is spending \$8,000/month sending LinkedIn traffic to its homepage. You must audit website fundamentals before scaling spend.',
              steps: [
                'Run PageSpeed Insights on Mobile and capture baseline LCP/INP/CLS.',
                'Inspect HTTPS status, canonical URL, meta title/description, and single H1 tag.',
                'Check mobile responsiveness at 390px width and test the Contact form end-to-end.',
                'Verify redirect behavior (http → https and www → non-www) produces a single 301 hop.',
                'Rank issues by conversion impact and engineering effort.',
              ],
              sampleOutput: 'Audit Summary: (1) Compress hero PNG 1.9MB→110KB [High Impact/Low Effort], (2) Fix missing tel: link on mobile header [High/Low], (3) Consolidate 2 redirect hops to 1 [Med/Low], (4) Defer non-essential chat widget script [High/Med].',
            },
            handsOnAssignment: {
              title: '10-Point Website Fundamentals Audit Sheet',
              instructions: [
                'Choose any live business website (or your portfolio site).',
                'Audit DNS/HTTPS, URL cleanliness, H1/meta tags, mobile viewport, image weights, and PageSpeed Mobile metrics.',
                'Check at least 5 navigation links and 1 lead form for errors.',
                'Document findings in a table with Issue, Evidence, Business Impact, Recommended Fix, and Priority.',
              ],
              deliverable: '1-page structured Website Fundamentals Audit report (table + top 3 developer tickets).',
              estimatedMinutes: 35,
            },
            expectedPracticalOutput:
              'A clear, evidence-backed 10-point audit translating technical findings into conversion and SEO business impact—ready for a client or developer handoff.',
            commonMistakes: [
              'Reviewing websites only on a wide desktop monitor and ignoring mobile UX.',
              'Uploading 3–5 MB raw stock images directly into CMS media libraries.',
              'Installing ten unvetted tracking scripts and pop-up widgets that tank INP.',
              'Changing URL slugs during a redesign without mapping 301 redirects.',
            ],
            bestPractices: [
              'Audit mobile-first on a throttled connection to mirror real paid social users.',
              'Convert large raster hero images to WebP under 150 KB with explicit width/height attributes.',
              'Maintain one clear H1 per page and descriptive lowercase URL slugs.',
              'Keep a staging checklist verifying forms, thank-you pages, and analytics before launch.',
            ],
            interviewQuestions: [
              { question: 'Why should a digital marketer care about Core Web Vitals?', sampleAnswer: 'Core Web Vitals measure real loading (LCP), responsiveness (INP), and stability (CLS). Poor scores increase bounce rates, hurt ad landing-page experience/Quality Score, and weaken SEO competitiveness.' },
              { question: 'What is the difference between a 301 and a 302 redirect?', sampleAnswer: 'A 301 signals a permanent move and consolidates SEO signals to the new URL, while a 302 is temporary and tells search engines to keep indexing the original URL.' },
            ],
            faqs: [
              { question: 'Do digital marketers need to know how to code?', answer: 'You do not need to build full applications, but reading basic HTML/CSS, inspecting elements in DevTools, and spotting broken tags makes you dramatically more effective.' },
              { question: 'What is an ideal page load time for paid ads?', answer: 'Aim for LCP under 2.5 seconds on mobile; every extra second past 3 seconds significantly erodes conversion rates.' },
            ],
            lessonSummary:
              'Solid website fundamentals—fast HTTPS hosting, clean URLs, compressed media, mobile-first layouts, and passing Core Web Vitals—form the foundation every marketing channel depends on.',
            quickFormulas: [
              { name: 'Bounce Impact Check', formula: 'Lost Leads = Sessions × (New Bounce% − Old Bounce%) × CVR', note: 'Quantify why fixing a slow page pays back engineering hours quickly.' },
            ],
            qaItems: buildSixCategoryQA('sup-web-cro-l1', 'Website fundamentals for marketers', {
              basic: {
                q: 'What is the primary role of DNS in loading a website?',
                a: 'DNS translates a human-readable domain name into the numeric IP address of the web server hosting the site.',
                ex: 'Browsers cannot route requests using words alone, so DNS acts like the internet phonebook connecting domains to servers.',
                rw: 'When launching a campaign microsite on promo.brand.com, the marketer asks IT to add a CNAME DNS record pointing to the landing page builder.',
                why: 'Without accurate DNS records, visitors receive "server IP address could not be found" errors.',
              },
              intermediate: {
                q: 'Which Core Web Vital specifically measures unexpected visual jumping while a page loads?',
                a: 'Cumulative Layout Shift (CLS).',
                ex: 'CLS tracks how much visible content shifts unexpectedly, commonly caused by images missing width/height attributes or late-loading banners.',
                rw: 'A user tries to tap "Add to Cart" but an ad banner loads above it and shifts the button down, causing an accidental click.',
                why: 'Google recommends keeping CLS at or below 0.1 for a stable experience.',
              },
              advanced: {
                q: 'How can third-party marketing pixels indirectly lower Google Ads ROI?',
                a: 'Unoptimized pixels block the main thread, worsen INP and load speed, increase bounce rates, and degrade the Landing Page Experience component of Quality Score.',
                ex: 'Loading dozens of synchronous scripts inside the <head> delays rendering and interactivity on mid-tier mobile devices.',
                rw: 'An e-commerce brand dropped 9 unused legacy pixels in GTM, cutting JS execution by 1.4 seconds and raising mobile checkout conversions by 11%.',
                why: 'Speed and measurement must be balanced via tag governance and asynchronous loading.',
              },
              scenario: {
                q: 'After a site redesign, organic traffic falls 40% overnight and Search Console shows hundreds of 404 errors. What happened and how do you fix it?',
                a: 'Old high-ranking URLs were deleted or renamed without 301 redirects; immediately publish a 1-to-1 301 redirect map from old URLs to the closest new equivalents.',
                ex: 'Without permanent redirects, backlinks and cached search results land on dead 404 pages, losing link equity and frustrating users.',
                rw: 'Map /blog/seo-tips-2025 → /resources/seo-guide using server-side 301 redirects and request re-crawling in Google Search Console.',
                why: '301 redirects preserve user navigation and transfer historical ranking authority.',
              },
              interview: {
                q: 'Walk me through your pre-launch QA checklist before turning on paid traffic to a new website page.',
                a: 'Verify HTTPS, mobile layout at 390px, PageSpeed Core Web Vitals, readable H1/CTA above the fold, working forms + thank-you redirect, zero 404/console errors, and firing analytics/conversion events.',
                ex: 'Catching a broken form or missing pixel before spend begins protects ad budget and optimization algorithms.',
                rw: 'I always submit a real test lead on my phone over cellular data to verify email notifications, CRM sync, and GA4 DebugView.',
                why: 'Hiring managers look for disciplined execution that prevents costly wasted ad spend.',
              },
              faq: {
                q: 'Is HTTPS still optional for small informational websites?',
                a: 'No—browsers flag HTTP sites as "Not Secure," eroding trust and hurting SEO and form conversion rates.',
                ex: 'Free SSL certificates via Let’s Encrypt or Cloudflare make HTTPS standard for every site.',
                rw: 'Even a local bakery menu site uses HTTPS so mobile visitors do not see scary security warnings.',
                why: 'HTTPS encrypts traffic and signals basic credibility.',
              },
            }),
          }),
          buildLesson({
            id: 'sup-web-cro-l2',
            moduleId: 'sup-web-cro',
            chapterId: 'sup-web-cro-ch1',
            title: 'WordPress fundamentals',
            durationMinutes: 60,
            level: 'beginner',
            isSupplementary: true,
            introduction:
              'WordPress powers over 40% of the web. Understanding WordPress fundamentals empowers marketers to publish SEO-ready blog posts, build campaign landing pages, configure plugins safely, and keep sites fast and secure without waiting in developer queues.',
            learningObjectives: [
              'Differentiate WordPress.com (hosted SaaS) from WordPress.org (self-hosted open-source).',
              'Navigate Pages vs Posts, Categories vs Tags, Menus, Media Library, and User Roles.',
              'Configure essential marketing plugins (SEO, caching, forms, security, backups) without plugin bloat.',
              'Build a reusable blog or campaign page workflow using Gutenberg blocks.',
            ],
            meaningAndDefinition:
              'WordPress fundamentals cover installing, structuring, publishing, and maintaining websites using the WordPress Content Management System (CMS)—including themes, block editors, plugins, permalinks, SEO metadata, and safe maintenance practices.',
            detailedExplanation: [
              'WordPress separates content (stored in a MySQL database) from presentation (Themes) and functionality (Plugins). Pages hold evergreen static content such as Home, About, Pricing, and Landing Pages, whereas Posts hold chronological articles organized by Categories and Tags.',
              'A smart marketer configures Permalinks to "Post name" (/%postname%/) immediately so URLs stay clean and keyword-friendly. Avoid changing permalink structures on an established site without redirect planning.',
              'Plugins extend WordPress—adding SEO titles/schema (Rank Math or Yoast), caching (WP Rocket / LiteSpeed Cache), backups (UpdraftPlus), and forms (Fluent Forms / WPForms)—but every extra plugin adds maintenance surface area and potential script weight. Stick to actively updated, well-reviewed plugins and test major updates on a staging environment first.',
            ],
            importantTerminology: [
              { term: 'WordPress.org vs WordPress.com', definition: 'WordPress.org is free self-hosted software with full plugin control; WordPress.com is a managed hosted platform with tiered restrictions.', example: 'Agencies typically choose self-hosted WordPress.org on Cloudways, Kinsta, or SiteGround.' },
              { term: 'Theme', definition: 'Design template controlling typography, layout, headers, and footers without altering core content.', example: 'Lightweight themes like Kadence, GeneratePress, or Astra for fast Core Web Vitals.' },
              { term: 'Plugin', definition: 'Add-on software package adding features like SEO, forms, caching, or WooCommerce.', example: 'Installing Rank Math SEO to manage meta tags and XML sitemaps.' },
              { term: 'Gutenberg (Block Editor)', definition: 'WordPress’s native drag-and-drop block editor for structuring headings, columns, buttons, and media.', example: 'Creating a reusable CTA Banner synced pattern across 40 blog posts.' },
              { term: 'Permalinks', definition: 'The URL structure used for posts and pages across a WordPress site.', example: 'Setting /%postname%/ instead of /?p=123 for SEO readability.' },
              { term: 'Staging Site', definition: 'A private clone of the live site used to safely test theme, plugin, and design updates.', example: 'Updating WooCommerce on staging before pushing to production.' },
            ],
            howItWorks: [
              'Choose domain + managed hosting and install self-hosted WordPress.org (or LocalWP for free practice).',
              'Configure core settings: HTTPS Site URL, Post name permalinks, timezone, and Search Engine Visibility.',
              'Select a lightweight theme, set global brand colors/fonts, and build primary navigation menus.',
              'Install only essential plugins: SEO, Forms, Caching/Performance, Security, and Automated Backups.',
              'Publish Pages/Posts with proper heading hierarchy, compressed WebP images, alt text, and meta tags.',
            ],
            whyBusinessesUseIt: [
              'Total ownership of content, URLs, data, and design with zero vendor lock-in.',
              'Massive ecosystem of SEO, analytics, CRM, and WooCommerce integrations.',
              'Low ongoing publishing cost—marketers can edit copy and launch pages in minutes.',
            ],
            typesAndCategories: [
              { name: 'Content & Blog Sites', description: 'SEO-focused hubs publishing guides, case studies, and resources.', example: 'SaaS inbound blog driving organic MQLs.' },
              { name: 'Lead-Gen Business Sites', description: 'Brochure and service websites capturing form inquiries and bookings.', example: 'Law firm or dental clinic with local landing pages.' },
              { name: 'WooCommerce Stores', description: 'Full e-commerce storefronts powered by the free WooCommerce plugin.', example: 'Specialty coffee brand selling subscriptions.' },
              { name: 'Membership & Course Sites', description: 'Gated portals using LMS or membership plugins.', example: 'Coaching academy hosting paid video lessons.' },
            ],
            realWorldExamples: [
              { brandOrScenario: 'GreenLeaf Landscaping (Simulated)', context: 'Agency rebuilt a bloated 34-plugin page-builder site using Kadence + Gutenberg blocks, trimming active plugins down to 11.', outcome: 'Mobile PageSpeed jumped from 34 to 89 and monthly organic quote requests rose 42%.', isSimulated: true },
              { brandOrScenario: 'Harborview Accounting Blog (Simulated)', context: 'Editors previously pasted unformatted Docs with H1 subheadings and 4 MB JPGs into WordPress posts.', outcome: 'Introducing a 7-step WordPress publishing SOP cut formatting errors to zero and doubled average time on page.', isSimulated: true },
            ],
            professionalUseCases: [
              'Publishing and optimizing weekly SEO blog articles with internal links and schema.',
              'Creating campaign-specific landing pages with hidden header/footer navigation.',
              'Managing Editorial vs Administrator user permissions safely across freelancers.',
              'Integrating WordPress lead forms directly with Mailchimp, Brevo, or HubSpot.',
            ],
            toolsRequired: [
              { name: 'LocalWP', cost: 'Free', purpose: 'Practice building full WordPress sites on your laptop without paying for hosting.' },
              { name: 'Rank Math SEO (or Yoast)', cost: 'Freemium', purpose: 'Edit meta titles, descriptions, OG tags, redirects, and XML sitemaps.' },
              { name: 'UpdraftPlus', cost: 'Freemium', purpose: 'Schedule automated backups before any updates.' },
              { name: 'Fluent Forms / WPForms Lite', cost: 'Freemium', purpose: 'Build contact, quote, and lead-capture forms.' },
            ],
            toolTutorials: [
              {
                toolName: 'LocalWP Sandbox Setup',
                costType: 'Free',
                requiresLiveAccount: false,
                steps: [
                  'Download and install LocalWP (localwp.com) on Windows or macOS.',
                  'Click "+ Create a new site", name it "academy-practice", and choose Preferred PHP/MySQL.',
                  'Set an admin username and strong password, then click Add Site.',
                  'Click WP Admin to log into the dashboard, then Settings → Permalinks → select "Post name" and Save.',
                  'Delete the default "Hello World" post and sample page comments to start clean.',
                ],
                outputPreview: 'Local WordPress site running at http://academy-practice.local with clean /%postname%/ URLs.',
              },
              {
                toolName: 'Rank Math SEO Post Optimization',
                costType: 'Freemium',
                requiresLiveAccount: false,
                steps: [
                  'Install and activate Rank Math via Plugins → Add New.',
                  'Run the Easy Setup wizard and enable XML Sitemap + Redirections modules.',
                  'Open a Post/Page, click the Rank Math score badge, and set your Focus Keyword.',
                  'Write a compelling SEO Title (50–60 chars), slug, and Meta Description (145–160 chars).',
                  'Preview the Social/Open Graph tab so links look sharp when shared on LinkedIn or WhatsApp.',
                ],
                outputPreview: 'SEO snippet optimized, XML sitemap active at /sitemap_index.xml, OG share preview verified.',
              },
            ],
            practicalDemonstration: {
              title: 'Building a Clean Campaign Article Template in Gutenberg',
              scenario: 'Your team publishes two SEO guides per week and needs a repeatable, high-converting WordPress post layout.',
              steps: [
                'Create a Draft post with one clear H1 title and clean slug.',
                'Add a short intro paragraph, a Key Takeaways callout box (Group block), and H2/H3 sections.',
                'Upload compressed WebP images with descriptive alt text and captions.',
                'Insert a reusable Synced Pattern CTA block mid-article and at the bottom.',
                'Assign exactly one primary Category, fill Rank Math metadata, and preview on mobile.',
              ],
              sampleOutput: 'Reusable blog template with structured H2/H3 hierarchy, WebP assets (<100 KB), synced CTA block, and green SEO snippet preview.',
            },
            handsOnAssignment: {
              title: 'WordPress Marketing Launch Checklist & Mini-Site',
              instructions: [
                'Spin up a free practice site using LocalWP (or document a full build plan if unable to install locally).',
                'Create 3 Pages (Home, Services, Contact) and 1 SEO-optimized blog Post using Gutenberg blocks.',
                'Configure clean Permalinks, navigation Menu, Rank Math meta tags, and a working contact form.',
                'Document your plugin stack (max 8 plugins) explaining why each plugin is necessary.',
              ],
              deliverable: 'Screenshots of WP Dashboard, Menu, Published Post, and a 1-page justified plugin stack list.',
              estimatedMinutes: 35,
            },
            expectedPracticalOutput:
              'A clean, lightweight WordPress setup with proper URL structure, accessible blocks, minimal plugin bloat, and documented publishing SOP.',
            commonMistakes: [
              'Installing overlapping plugins (e.g., two SEO plugins or two caching plugins at once).',
              'Granting every writer or intern full Administrator privileges instead of Editor or Author.',
              'Forgetting to uncheck "Discourage search engines from indexing this site" after going live.',
              'Using heavy multipurpose themes and leaving unused plugins deactivated instead of deleting them.',
            ],
            bestPractices: [
              'Keep active plugins lean—audit quarterly and remove anything unused.',
              'Back up files + database automatically before updating WordPress core, themes, or plugins.',
              'Use Role-Based Access Control (Author/Editor/Admin) and enforce 2FA on admin logins.',
              'Create reusable Gutenberg patterns for CTAs, author bios, and FAQs to keep branding consistent.',
            ],
            interviewQuestions: [
              { question: 'What is the difference between WordPress.org and WordPress.com?', sampleAnswer: 'WordPress.org is free open-source software you self-host for full customization, plugin access, and ownership. WordPress.com is a hosted SaaS service with easier setup but tighter restrictions on lower tiers.' },
              { question: 'When should you use a WordPress Page versus a Post?', sampleAnswer: 'Use Pages for evergreen standalone content like Home, Pricing, Contact, or landing pages. Use Posts for chronological, categorized content like blog articles, news, and guides.' },
            ],
            faqs: [
              { question: 'How many WordPress plugins is too many?', answer: 'Quality matters more than raw count, though marketing sites rarely need more than 10–15 well-coded, actively maintained plugins.' },
              { question: 'Are WordPress sites insecure by default?', answer: 'Core WordPress is secure; breaches usually come from outdated plugins, nulled themes, or weak admin passwords.' },
            ],
            lessonSummary:
              'Mastering WordPress fundamentals—clean permalinks, lightweight themes, Gutenberg blocks, disciplined plugins, SEO setup, and safe backups—gives marketers rapid publishing agility without sacrificing speed or security.',
            qaItems: buildSixCategoryQA('sup-web-cro-l2', 'WordPress fundamentals', {
              basic: {
                q: 'What is the key difference between Categories and Tags in WordPress?',
                a: 'Categories are broad hierarchical groupings for your main content pillars; Tags are specific optional labels describing individual details within a post.',
                ex: 'Every post should have one primary Category so site architecture stays tidy, while Tags cross-reference micro-topics.',
                rw: 'A fitness blog uses Category "Nutrition" and Tags like "high-protein", "meal-prep", and "breakfast".',
                why: 'Structured categories strengthen internal linking and avoid duplicate thin archive pages.',
              },
              intermediate: {
                q: 'Why should marketers test major WordPress plugin updates on a staging site first?',
                a: 'Plugin or PHP incompatibilities can break checkout forms, hide CTAs, or crash the live site with a critical error.',
                ex: 'A staging clone lets you verify layout, forms, and tracking tags safely before pushing changes to production.',
                rw: 'Updating a page-builder plugin on staging caught a broken lead form CSS rule before live Google Ads traffic hit it.',
                why: 'Zero-downtime QA protects revenue and ad spend.',
              },
              advanced: {
                q: 'Why do experienced marketers avoid running two SEO plugins or two caching plugins simultaneously?',
                a: 'Overlapping plugins output conflicting meta/canonical tags, duplicate schema, or corrupt cached CSS/JS delivery.',
                ex: 'Duplicate canonical tags confuse search engine crawlers and stacked minification frequently breaks interactive scripts.',
                rw: 'Removing a leftover Yoast plugin while Rank Math was active eliminated duplicate FAQ schema errors in Search Console.',
                why: 'One authoritative plugin per function prevents conflicts and eases debugging.',
              },
              scenario: {
                q: 'A client launched a brand-new WordPress site two weeks ago, yet zero pages appear in Google even though the sitemap is submitted. What single WordPress checkbox do you inspect first?',
                a: 'Settings → Reading → "Discourage search engines from indexing this site."',
                ex: 'Developers often enable this checkbox during staging and forget to uncheck it at launch, adding a sitewide noindex tag.',
                rw: 'Unchecking that setting and requesting indexing in Search Console got 42 service pages indexed within 48 hours.',
                why: 'Always verify robots meta tags and Reading settings in a launch checklist.',
              },
              interview: {
                q: 'How would you keep a WordPress marketing site fast without losing editorial flexibility?',
                a: 'Pair managed hosting with a lightweight block theme (Kadence/GeneratePress), use native Gutenberg reusable blocks, compress uploads to WebP, configure caching/CDN, and enforce strict plugin hygiene.',
                ex: 'This approach eliminates bloated drag-and-drop builder markup while letting marketers publish autonomously.',
                rw: 'Replacing heavy slider and popup plugins with native blocks regularly pushes mobile Core Web Vitals into the green zone.',
                why: 'It demonstrates both technical awareness and business empathy for editorial speed.',
              },
              faq: {
                q: 'Can I build professional WordPress sites with free tools while learning?',
                a: 'Yes—LocalWP lets you build unlimited WordPress sites on your computer for free, complete with themes and plugins.',
                ex: 'You only need paid domain/hosting when publishing live to the public internet.',
                rw: 'Most freelancers prototype client layouts locally in LocalWP before deploying to client hosting.',
                why: 'Zero financial barrier accelerates hands-on mastery.',
              },
            }),
          }),
        ],
      },
      {
        id: 'sup-web-cro-ch2',
        moduleId: 'sup-web-cro',
        number: 2,
        title: 'Landing Pages & Conversion Rate Optimization',
        description:
          'Design focused, distraction-free landing pages and run disciplined CRO research, hypothesis writing, and A/B testing loops.',
        estimatedHours: 2,
        topicsCovered: ['Landing page optimization', 'Conversion Rate Optimization (CRO)'],
        lessons: [
          buildLesson({
            id: 'sup-web-cro-l3',
            moduleId: 'sup-web-cro',
            chapterId: 'sup-web-cro-ch2',
            title: 'Landing page optimization',
            durationMinutes: 60,
            level: 'intermediate',
            isSupplementary: true,
            introduction:
              'Sending expensive ad clicks to a cluttered homepage leaks half your budget. Landing page optimization focuses every headline, visual, proof element, form field, and button around one single visitor action.',
            learningObjectives: [
              'Maintain strong message match between ad creative, search intent, and above-the-fold headline.',
              'Architect a proven high-converting landing page wireframe (Hero → Proof → Benefits → How It Works → Objections/FAQ → Final CTA).',
              'Reduce friction in forms, pricing anchors, and mobile CTAs.',
              'Diagnose leaks using scroll depth, click heatmaps, and attention ratios.',
            ],
            meaningAndDefinition:
              'Landing page optimization is the strategic improvement of page copy, layout, visual hierarchy, social proof, speed, and calls-to-action on a dedicated campaign page to maximize the percentage of visitors who complete a single goal.',
            detailedExplanation: [
              'A homepage serves many audiences (job seekers, press, existing customers, prospects). A dedicated landing page enforces a 1:1 attention ratio—removing top navigation links, unrelated promos, and distracting footer detours so the visitor faces one crystal-clear choice.',
              'Above the fold (the first screen visible without scrolling), visitors decide within 3 seconds: What is this? Is it for me? What do I get? What should I click next? Pair a benefit-led H1 headline, clarifying subheadline, supporting product visual, single high-contrast CTA button, and a micro-trust cue (e.g., "4.9★ from 1,200+ teams" or "No credit card required").',
              'Below the fold, sequence arguments to match buyer psychology: logos/reviews for instant credibility, outcome-focused benefits over raw specs, visual "how it works" in 3 steps, objection-handling FAQs, risk reversal (guarantee/free trial), and a repeated CTA.',
            ],
            importantTerminology: [
              { term: 'Message Match', definition: 'Exact alignment in promise, tone, and keyword between the ad/link clicked and the landing page headline.', example: 'Ad says "Same-Day AC Repair in Austin" → H1 says "Same-Day AC Repair in Austin — 60-Min Dispatch."' },
              { term: 'Above the Fold', definition: 'The visible area of a landing page before any scrolling occurs on desktop or mobile.', example: 'Keeping headline, subheadline, proof badge, and primary CTA visible at 390×844.' },
              { term: 'Attention Ratio', definition: 'Ratio of clickable links on a page to campaign conversion goals; ideal landing page ratio is 1:1.', example: 'Removing 9 header nav links so the sole action is "Book Free Audit."' },
              { term: 'Micro-Copy', definition: 'Short reassurance text placed near forms or buttons to reduce anxiety.', example: '"Takes 30 seconds · We never spam your inbox."' },
              { term: 'Risk Reversal', definition: 'Guarantee or trial terms shifting perceived risk from buyer to seller.', example: '"30-day money-back guarantee, cancel in 1 click."' },
              { term: 'Social Proof', definition: 'Evidence from real peers validating credibility and outcomes.', example: 'Named customer testimonials with headshot, company, and quantified result.' },
            ],
            howItWorks: [
              'Identify the exact traffic source, device split, and user intent (cold social vs high-intent search).',
              'Draft message-matched copy addressing desired outcome, key objection, and risk reversal.',
              'Wireframe visual hierarchy prioritizing scanability (short paragraphs, bullets, clear contrast).',
              'Eliminate navigation leaks, reduce form fields to essentials, and add micro-copy + proof.',
              'Launch, watch session recordings/heatmaps, and iterate on friction zones.',
            ],
            whyBusinessesUseIt: [
              'Doubling landing page conversion rate halves effective Cost Per Lead (CPL) without spending a dollar more on ads.',
              'Stronger message match lifts Google Ads Quality Score and reduces CPC.',
              'Dedicated pages make multi-audience campaign tracking and attribution cleaner.',
            ],
            typesAndCategories: [
              { name: 'Lead Capture (Squeeze) Page', description: 'Short high-focus page trading a lead magnet or quote for contact details.', example: 'Free "2026 PPC Audit Checklist" PDF download.' },
              { name: 'Click-Through Landing Page', description: 'Warms up visitors with story and benefits before sending them to checkout/trial.', example: 'SaaS comparison page linking to /signup.' },
              { name: 'Long-Form Sales Page', description: 'Addresses complex objections for higher-ticket courses, coaching, or B2B offers.', example: '\$1,500 bootcamp page with curriculum, mentors, and FAQs.' },
              { name: 'Local Service Landing Page', description: 'Geo-targeted page featuring click-to-call, map area, reviews, and quick quote form.', example: 'Emergency plumbing page tailored per neighborhood.' },
            ],
            realWorldExamples: [
              { brandOrScenario: 'ClearBook Tax Advisory (Simulated)', context: 'Sent Google Ads traffic for "freelancer tax filing" to a generic homepage; CVR stalled at 2.1% with a 12-field form.', outcome: 'A dedicated message-matched page with a 4-field form, CPA headshot, and trust strip raised CVR to 5.4% and cut CPL by 61%.', isSimulated: true },
              { brandOrScenario: 'PulseFit Studio Pass (Simulated)', context: 'Meta Ads mobile users bounced before seeing the free 7-day pass CTA buried under a tall gallery.', outcome: 'Moving the offer CTA + sticky mobile bottom button above the fold lifted trial bookings by 48%.', isSimulated: true },
            ],
            professionalUseCases: [
              'Building dedicated PPC landing pages per ad group to raise relevance and Quality Score.',
              'Optimizing webinar registration pages to improve show-up intent and completion.',
              'Refreshing underperforming e-commerce collection/product landing pages from paid social.',
              'Creating industry-specific B2B landing pages for LinkedIn ABM campaigns.',
            ],
            toolsRequired: [
              { name: 'Figma', cost: 'Freemium', purpose: 'Wireframe desktop and mobile landing page flows rapidly.' },
              { name: 'Microsoft Clarity', cost: 'Free', purpose: 'Review scroll maps, dead clicks, and mobile recordings.' },
              { name: 'Hemingway Editor', cost: 'Free', purpose: 'Tighten landing page copy for clarity and punchiness.' },
              { name: 'Google Ads / Meta Ad Library', cost: 'Free', purpose: 'Cross-check competitor hooks and message-match patterns.' },
            ],
            toolTutorials: [
              {
                toolName: 'Microsoft Clarity Scroll & Click Audit',
                costType: 'Free',
                requiresLiveAccount: true,
                steps: [
                  'Install the Clarity script (via GTM or WordPress plugin) on the landing page.',
                  'After 200+ visits, open Heatmaps → select Mobile device.',
                  'Check the Scroll tab: note the pixel depth where 50% of visitors stop scrolling.',
                  'Open the Tap/Click tab to spot dead clicks on non-linked badges or images.',
                  'Watch 10 Recordings filtered by "Quick backs" or "Rage clicks" to spot UX frustration.',
                ],
                outputPreview: 'Only 38% reach pricing table; 22% tap static testimonial cards expecting video; CTA contrast score low on mobile.',
              },
            ],
            practicalDemonstration: {
              title: 'Rewriting an Above-the-Fold Hero Section',
              scenario: 'A B2B HR software company uses the vague headline "Reimagine the Future of Work Together" with two equal buttons ("Watch Demo" and "Read Blog").',
              steps: [
                'Replace clever vagueness with specific value: "Run Payroll & Onboarding in 10 Minutes a Week."',
                'Add audience + outcome subheadline: "Built for 10–150 person teams. Zero spreadsheets, automatic tax filings, and 24/7 HR support."',
                'Cut secondary nav/blog distraction; keep one primary button ("Start Free 14-Day Trial") + micro-copy ("No card required").',
                'Add visual UI screenshot and crisp trust bar ("Trusted by 420+ growing teams · 4.8★ on G2").',
              ],
              sampleOutput: 'Attention ratio dropped from 11:1 to 1:1. Clarity 5-second test confirms 9/10 readers immediately understand the offer.',
            },
            handsOnAssignment: {
              title: 'Landing Page Wireframe & Message-Match Rewrite',
              instructions: [
                'Pick a real paid ad from Meta Ad Library or Google Search.',
                'Click through to its landing page and score 5 dimensions (Message Match, Above-the-Fold Clarity, Proof, Friction, Mobile CTA) from 1–5.',
                'Sketch an improved wireframe (in Figma, Canva, or slides) with rewritten H1, subheadline, 3 benefits, proof block, FAQ, and final CTA.',
              ],
              deliverable: 'Annotated wireframe PDF/PNG plus before-and-after hero copy comparison.',
              estimatedMinutes: 35,
            },
            expectedPracticalOutput:
              'A structured landing page blueprint enforcing 1:1 attention ratio, sharp message match, persuasive proof sequence, and friction-free CTA.',
            commonMistakes: [
              'Sending paid campaign clicks straight to the homepage or an unfocused blog post.',
              'Using generic button labels like "Submit" instead of outcome-led labels like "Get My Free Audit."',
              'Asking for phone number, company size, street address, and budget on a cold lead magnet form.',
              'Writing clever slogans that fail the 5-second comprehension test.',
            ],
            bestPractices: [
              'Match ad headline keywords directly inside your landing page H1.',
              'Keep one primary conversion action per page and remove unnecessary outbound nav links.',
              'Place testimonials with real names, photos, and quantified outcomes near decision points.',
              'Always preview the mobile fold and sticky CTA before launching campaigns.',
            ],
            interviewQuestions: [
              { question: 'What is "attention ratio" on a landing page?', sampleAnswer: 'It is the number of clickable links on a page divided by the number of campaign goals. High-converting landing pages aim for 1:1 by removing distracting header menus and unrelated CTAs.' },
              { question: 'If a landing page gets high clicks from ads but low conversions, how do you diagnose it?', sampleAnswer: 'Check message match first, then inspect mobile load speed, Clarity heatmaps/recordings for drop-off depth or broken forms, form field friction, and whether the offer/proof matches user intent.' },
            ],
            faqs: [
              { question: 'Should every landing page be short?', answer: 'No—page length should match commitment and awareness. Low-friction cold lead magnets can be short; expensive or high-trust offers need longer pages to answer objections thoroughly.' },
              { question: 'How many form fields should I ask for?', answer: 'Only ask for fields your sales or onboarding team genuinely uses right away. Every extra optional field tends to trim completion rates.' },
            ],
            lessonSummary:
              'High-converting landing pages strip away distractions, match the visitor’s exact ad promise above the fold, stack credible proof and objection handling, and make completing one clear action effortless.',
            quickFormulas: [
              { name: 'CPL Reduction Impact', formula: 'New CPL = Ad Spend ÷ (Clicks × New CVR)', note: 'Improving CVR from 2% to 4% cuts CPL in half immediately.' },
            ],
            qaItems: buildSixCategoryQA('sup-web-cro-l3', 'Landing page optimization', {
              basic: {
                q: 'What is the main difference between a homepage and a dedicated landing page?',
                a: 'A homepage introduces a brand to multiple audiences with full navigation, while a landing page focuses 100% on one campaign offer and one conversion goal.',
                ex: 'Removing competing navigation paths helps paid visitors stay focused on converting.',
                rw: 'A SaaS firm sends "free ROI calculator" ads to /roi-calculator without top menus rather than its corporate homepage.',
                why: 'Focused attention dramatically increases conversion efficiency.',
              },
              intermediate: {
                q: 'Why does changing a CTA button from "Submit" to "Get My Free Quote" often lift conversions?',
                a: 'Outcome-led first-person copy reinforces what the visitor receives instead of highlighting the effort of sending data.',
                ex: 'Micro-copy framing value reduces perceived friction right at the click moment.',
                rw: 'Pairing "Get My Free Quote" with "No spam · Reply in 2 hours" increased completed inquiries on a contractor site by 19%.',
                why: 'Specific benefit-driven CTAs clarify the exact next step.',
              },
              advanced: {
                q: 'How should landing page structure change when shifting traffic from branded Google Search to cold Meta Ads?',
                a: 'Cold social traffic needs more problem agitation, education, visual storytelling, and trust proof before the CTA, whereas branded high-intent search visitors can move straight to offer and form.',
                ex: 'Intent dictates how much persuasion must happen before asking for the conversion.',
                rw: 'A skincare brand added a 3-step dermatologist explainer above the product grid for Meta Ads traffic while keeping search landing pages direct-to-bundle.',
                why: 'Matching page awareness level to traffic temperature avoids premature asks.',
              },
              scenario: {
                q: 'A heatmap shows 80% of mobile users stop scrolling before your pricing and testimonial section, and conversions are stuck at 1.2%. What do you test first?',
                a: 'Condense the oversized hero, pull a crisp proof strip and value summary into the first two screens, and add a sticky mobile CTA bar.',
                ex: 'If users never see your strongest evidence or CTA, persuasive copy below the fold cannot work.',
                rw: 'Moving a 4.9★ Google review badge and 3 bullet benefits above the fold lifted scroll depth past pricing from 20% to 54%.',
                why: 'Fix visibility and above-the-fold drop-off before tweaking micro-elements.',
              },
              interview: {
                q: 'What makes strong social proof versus weak social proof on a landing page?',
                a: 'Strong proof is specific, attributed, verifiable, and addresses a buyer outcome (name, photo, role, metric). Weak proof is anonymous or generic ("Great service! — John D.").',
                ex: 'Credible specificity makes prospects picture themselves achieving the same result.',
                rw: '"Cut monthly reporting from 12 hours to 45 minutes — Priya Nair, Head of Growth at Kestrel" outperforms vague praise.',
                why: 'Buyers discount generic claims instantly.',
              },
              faq: {
                q: 'Is it okay to repeat the same CTA button multiple times on a long landing page?',
                a: 'Yes—place the primary CTA above the fold, after major proof/benefit blocks, and at the bottom so ready buyers never have to hunt for it.',
                ex: 'Every button should share the exact same goal and label for clarity.',
                rw: 'Long-form course pages typically display 3–4 identical "Enroll Now" CTAs aligned to key persuasion milestones.',
                why: 'Convenience reduces friction at the moment motivation peaks.',
              },
            }),
          }),
          buildLesson({
            id: 'sup-web-cro-l4',
            moduleId: 'sup-web-cro',
            chapterId: 'sup-web-cro-ch2',
            title: 'Conversion Rate Optimization (CRO)',
            durationMinutes: 60,
            level: 'advanced',
            isSupplementary: true,
            introduction:
              'Conversion Rate Optimization (CRO) turns guesswork into repeatable science. Instead of randomly changing button colors, CRO combines quantitative analytics, qualitative user research, prioritized hypotheses, and statistically valid A/B experiments.',
            learningObjectives: [
              'Calculate conversion rates, funnel drop-offs, sample sizes, and minimum detectable effects.',
              'Blend quantitative research (GA4 funnels, cohorts) with qualitative research (heatmaps, surveys, exit polls, session replays).',
              'Write falsifiable CRO hypotheses and prioritize them using the PIE or ICE framework.',
              'Avoid common A/B testing pitfalls like peeking early, low sample sizes, and overlapping tests.',
            ],
            meaningAndDefinition:
              'Conversion Rate Optimization (CRO) is the structured, continuous process of increasing the percentage of website visitors who complete desired actions—by diagnosing friction through research and validating improvements via controlled experiments.',
            detailedExplanation: [
              'The CRO loop follows five disciplined steps: (1) Measure & Research, (2) Identify Insights, (3) Formulate Hypotheses, (4) Prioritize & Run Experiments, (5) Analyze, Document, and Iterate. Skipping research produces "best-practice copying" that frequently fails on your specific audience.',
              'Use GA4 funnel exploration reports to locate WHERE drop-off hurts most (e.g., 68% drop between View Cart and Begin Checkout). Then deploy qualitative tools—Microsoft Clarity recordings, post-purchase surveys, and 1-question exit polls ("What almost stopped you from ordering today?")—to uncover WHY users hesitate.',
              'A rigorous hypothesis follows the format: "Because we observed [evidence], we believe that [specific change] for [audience] will result in [metric impact]. We will measure success by [primary KPI]." Rank ideas using PIE (Potential, Importance, Ease) or ICE (Impact, Confidence, Ease), and run A/B tests for at least 1–2 full business cycles (typically 2–4 weeks) until reaching 95% statistical significance.',
            ],
            importantTerminology: [
              { term: 'Conversion Rate (CVR)', definition: 'Percentage of sessions or users completing the goal action: (Conversions ÷ Total Visitors) × 100.', example: '120 purchases from 4,000 sessions = 3.0% CVR.' },
              { term: 'A/B Testing (Split Testing)', definition: 'Experiment splitting live traffic evenly between Control (A) and Variant (B) to isolate causal impact.', example: 'Testing simplified 1-page checkout (B) against 3-step checkout (A).' },
              { term: 'Multivariate Testing (MVT)', definition: 'Testing multiple combinations of page elements simultaneously; requires very high traffic.', example: 'Testing 2 headlines × 2 hero images (4 combos).' },
              { term: 'Statistical Significance', definition: 'Confidence threshold (commonly 95%) that an observed test lift is real rather than random noise.', example: 'Stopping a test only after hitting full sample size and >= 95% confidence.' },
              { term: 'PIE / ICE Prioritization', definition: 'Scoring frameworks ranking CRO ideas across impact/potential, confidence/importance, and ease.', example: 'High-impact checkout bug scored 9/10 outranks homepage font tweak scored 3/10.' },
              { term: 'Peeking Problem', definition: 'Stopping an A/B test prematurely the moment Variant B spikes ahead, inflating false positives.', example: 'Calling a winner on Day 3 before weekend shoppers arrive.' },
            ],
            howItWorks: [
              'Instrument clean GA4 conversion and funnel events (view_item → add_to_cart → begin_checkout → purchase).',
              'Pinpoint the highest-value leak and collect qualitative clues via recordings, polls, and support chats.',
              'Draft specific, evidence-backed hypotheses and rank them with PIE or ICE.',
              'Check required sample size before launching an A/B split test (run 14+ days minimum).',
              'Analyze results segmented by device/channel, ship true winners, archive learnings, and loop back.',
            ],
            whyBusinessesUseIt: [
              'Compounds the ROI of every acquisition channel simultaneously (SEO, paid, email, social).',
              'Protects brands from expensive redesign mistakes backed only by opinions.',
              'Builds a durable customer-insight library informing ads, pricing, and product roadmaps.',
            ],
            typesAndCategories: [
              { name: 'Macro-Conversion Optimization', description: 'Targets primary revenue goals like purchases, demos, or signed contracts.', example: 'Checkout flow optimization lifting completed orders.' },
              { name: 'Micro-Conversion Optimization', description: 'Improves stepping-stone actions moving prospects closer to buying.', example: 'Lifting quiz completion or newsletter opt-in rates.' },
              { name: 'Qualitative Heuristic Audits', description: 'Structured expert review plus user testing for low-traffic sites unable to A/B test.', example: 'Fixing clear UX blockers when monthly traffic is under 5,000 sessions.' },
              { name: 'Personalization Experiments', description: 'Serving tailored experiences based on device, geography, or returning status.', example: 'Showing free local delivery banner exclusively to metro zip codes.' },
            ],
            realWorldExamples: [
              { brandOrScenario: 'RoastCraft Coffee Subscriptions (Simulated)', context: 'GA4 showed 62% checkout abandonment; exit polls revealed surprise shipping fees and forced account creation.', outcome: 'Adding a flat-shipping progress bar and guest checkout A/B test (24,000 sessions, 97% confidence) lifted checkout CVR by 18.4%.', isSimulated: true },
              { brandOrScenario: 'Low-Traffic B2B Firm (Simulated)', context: 'Only 1,800 visits/month made A/B testing statistically infeasible.', outcome: 'Shifted to qualitative CRO: 8 five-second user tests + call-transcript objections lifted demo bookings from 1.9% to 3.1%.', isSimulated: true },
            ],
            professionalUseCases: [
              'Running monthly experimentation backlogs for high-traffic e-commerce and SaaS growth teams.',
              'Designing post-click experiments to rescue declining paid social ROAS.',
              'Auditing checkout funnels and pricing tables before Peak Q4 / Black Friday traffic.',
              'Presenting win/loss experiment scorecards to leadership.',
            ],
            toolsRequired: [
              { name: 'GA4 Explorations', cost: 'Free', purpose: 'Build step-by-step conversion funnels segmented by device and channel.' },
              { name: 'Microsoft Clarity / Hotjar', cost: 'Freemium', purpose: 'Gather session recordings, heatmaps, and exit polls.' },
              { name: 'Evan Miller Sample Size Calculator', cost: 'Free', purpose: 'Calculate required traffic per variant before testing.' },
              { name: 'VWO / Optimizely / GrowthBook', cost: 'Freemium', purpose: 'Execute and measure split A/B experiments.' },
            ],
            toolTutorials: [
              {
                toolName: 'Pre-Test Sample Size Calculation',
                costType: 'Free',
                requiresLiveAccount: false,
                steps: [
                  'Open Evan Miller’s A/B Sample Size Calculator (or AB Tasty calculator).',
                  'Enter Baseline Conversion Rate (e.g., 3.0% from GA4).',
                  'Set Minimum Detectable Effect (e.g., 20% relative lift → 3.6%) and Statistical Significance (95%).',
                  'Divide total required sample (e.g., ~26,000 visitors across 2 variants) by weekly page sessions.',
                  'If required runtime exceeds 6–8 weeks, switch to bold structural tests or qualitative UX fixes.',
                ],
                outputPreview: 'Baseline 3.0%, MDE 20% relative → 13,200 visitors/variant (~3.5 weeks at 7,500 weekly sessions).',
              },
            ],
            practicalDemonstration: {
              title: 'Drafting & Prioritizing 3 Evidence-Based CRO Hypotheses',
              scenario: 'Checkout funnel shows 55% drop-off at shipping details on mobile; chat logs show repeated questions about return windows.',
              steps: [
                'Synthesize qualitative insight: shoppers hesitate over return risk and mobile typing fatigue.',
                'Write Hypothesis 1: Adding a 30-day free returns badge beside "Place Order" reduces hesitation → +8% checkout completion.',
                'Write Hypothesis 2: Enabling Apple Pay / Google Pay express buttons cuts mobile friction → +12% mobile CVR.',
                'Score both on PIE (Potential, Importance, Ease) and schedule Express Checkout first.',
              ],
              sampleOutput: 'Backlog Ranked: #1 Express Pay (ICE 8.7), #2 Returns Trust Badge (ICE 8.3), #3 Footer Color Change (ICE 2.3 — rejected).',
            },
            handsOnAssignment: {
              title: 'CRO Research & Hypothesis Backlog Document',
              instructions: [
                'Choose one funnel (e.g., product page → cart → checkout, or landing page → demo form).',
                'Document 3 simulated or real data findings (1 funnel drop-off, 1 heatmap insight, 1 customer objection).',
                'Write 3 complete "Because / We believe / We will measure" hypotheses.',
                'Score them using ICE or PIE and estimate test duration using a sample-size calculator.',
              ],
              deliverable: 'Structured CRO Experiment Backlog (table + hypothesis cards + sample-size math).',
              estimatedMinutes: 35,
            },
            expectedPracticalOutput:
              'A research-driven experimentation roadmap backed by proper hypothesis structure, ICE/PIE scoring, and realistic sample-size expectations.',
            commonMistakes: [
              'Calling a test "winner" after 2 days or 50 conversions (peeking fallacy).',
              'Copying random competitor tweaks without diagnosing your own users’ friction.',
              'Testing microscopic button shades when the real leak is shipping costs or unclear pricing.',
              'Running two conflicting experiments on the same funnel step simultaneously.',
            ],
            bestPractices: [
              'Always define ONE primary success metric and guardrail metrics (e.g., refund rate, AOV) before launching.',
              'Run every A/B test across full weekly cycles (minimum 14 days) to balance weekday/weekend behavior.',
              'On low-traffic sites (<5k sessions/month), invest in qualitative interviews, usability tests, and bold offer fixes.',
              'Maintain a shared Experiment Log documenting winners, losers, and inconclusive tests so teams learn.',
            ],
            interviewQuestions: [
              { question: 'What is a well-structured CRO hypothesis?', sampleAnswer: 'It connects evidence to action and measurement: "Because we observed [data/research insight], changing [element] for [segment] should improve [metric] because [psychological reason]."' },
              { question: 'What do you do when a client has too little traffic to reach statistical significance in A/B tests?', sampleAnswer: 'Pivot to qualitative research—session recordings, customer exit surveys, 5-user usability tests, sales-call reviews—and deploy high-confidence structural improvements rather than chasing noisy split tests.' },
            ],
            faqs: [
              { question: 'What is a "good" conversion rate?', answer: 'It varies wildly by industry, price point, and traffic source—e-commerce often averages 1.5–4%, while branded search lead-gen can exceed 10%. Benchmark against your own historical trend first.' },
              { question: 'How do I handle inconclusive ("flat") A/B tests?', answer: 'Document the result honestly—neutral tests still save you from shipping unnecessary complexity and narrow down what truly drives user behavior.' },
            ],
            lessonSummary:
              'CRO replaces opinions with evidence: diagnose WHERE users drop off quantitatively, uncover WHY qualitatively, prioritize bold hypotheses via ICE/PIE, and validate winners with statistical discipline.',
            quickFormulas: [
              { name: 'Conversion Rate (CVR)', formula: 'CVR (%) = (Conversions ÷ Total Visitors or Sessions) × 100', note: 'Always track CVR per device and channel, never only sitewide averages.' },
              { name: 'ICE Score', formula: 'ICE = (Impact + Confidence + Ease) ÷ 3', note: 'Score each dimension 1–10 to rank your CRO backlog objectively.' },
            ],
            qaItems: buildSixCategoryQA('sup-web-cro-l4', 'Conversion Rate Optimization (CRO)', {
              basic: {
                q: 'What does Conversion Rate Optimization (CRO) mean in digital marketing?',
                a: 'CRO is the systematic practice of increasing the percentage of website visitors who complete a desired action such as buying, signing up, or booking a call.',
                ex: 'Instead of paying for more traffic, CRO extracts more value from the visitors you already earn.',
                rw: 'Lifting an e-commerce store’s checkout CVR from 2.0% to 2.5% generates 25% more orders from the exact same ad spend.',
                why: 'Improving efficiency compounds across every traffic channel.',
              },
              intermediate: {
                q: 'Why must CRO combine quantitative data with qualitative research?',
                a: 'Quantitative analytics shows WHERE users drop off, while qualitative tools (recordings, surveys, polls) reveal WHY they hesitated or left.',
                ex: 'Numbers pinpoint the symptom; human feedback explains the root cause.',
                rw: 'GA4 flagged 60% cart abandonment, and a 1-question exit poll revealed shoppers were unsure if returns were free.',
                why: 'Hypotheses grounded in both sources win far more often than guesses.',
              },
              advanced: {
                q: 'What is the "peeking problem" in A/B testing and why is it dangerous?',
                a: 'Checking live test results repeatedly and stopping early when a variant temporarily looks significant dramatically inflates false-positive wins.',
                ex: 'Early variance creates illusory spikes that revert to zero once full weekly traffic stabilizes.',
                rw: 'Stopping a checkout test on Tuesday morning skewed results toward B2B desktop buyers and ignored weekend mobile shoppers.',
                why: 'Pre-committing to sample size and minimum runtime (14+ days) preserves statistical integrity.',
              },
              scenario: {
                q: 'An A/B test increases email signup rate by +22%, yet downstream sales drop by 8%. Should you declare it a win?',
                a: 'No—evaluate the guardrail revenue metric alongside the micro-conversion. Lower-intent offers often attract unengaged leads who hurt downstream sales.',
                ex: 'Optimizing micro-conversions in isolation can distort overall business profitability.',
                rw: 'Changing a popup from "10% Off First Order" to "Enter to Win Free Bundle" spiked emails but cratered actual purchase rate.',
                why: 'Always pair primary test KPIs with downstream revenue or quality guardrails.',
              },
              interview: {
                q: 'Walk me through a prioritization framework you use to decide which CRO test to run next.',
                a: 'I use ICE (Impact, Confidence, Ease) or PIE (Potential, Importance, Ease), scoring each hypothesis 1–10 based on traffic volume, research evidence strength, and dev effort—so high-confidence revenue leaks ship first.',
                ex: 'Structured scoring removes politics and HiPPO (Highest Paid Person’s Opinion) bias.',
                rw: 'Scoring pushed a 1-hour checkout trust fix ahead of a 3-week homepage redesign that had weak supporting data.',
                why: 'Hiring managers want evidence of disciplined prioritization.',
              },
              faq: {
                q: 'Can you run A/B tests on a brand-new site with 500 visitors per month?',
                a: 'No—small sample sizes cannot reach statistical validity within reasonable timeframes. Focus instead on user interviews, heuristic audits, and session replays.',
                ex: 'Use qualitative discovery when traffic is small; layer split testing once volume supports clean math.',
                rw: 'A boutique agency interviewed 6 target clients to overhaul messaging and doubled inquiries before ever running an A/B test.',
                why: 'Matching method to traffic volume avoids misleading test noise.',
              },
            }),
          }),
        ],
      },
    ],
    assignments: [
      {
        id: 'sup-web-cro-a1',
        moduleId: 'sup-web-cro',
        title: 'Full-Stack Web, WordPress & CRO Audit Blueprint',
        objective:
          'Diagnose a real website’s technical fundamentals, propose a clean WordPress publishing/landing structure, wireframe an optimized campaign landing page, and build a prioritized CRO backlog.',
        businessScenario:
          'A regional wellness brand spends \$6,000/month on Meta and Google Ads sending traffic to a slow WordPress homepage with a 1.6% conversion rate. Management asked you for an actionable blueprint to double conversions before scaling budget.',
        skillsToLearn: [
          'Core Web Vitals and HTTPS/mobile auditing',
          'WordPress plugin hygiene and landing page architecture',
          'Message match and landing page wireframing',
          'CRO hypothesis writing and ICE prioritization',
        ],
        requiredTools: [
          { name: 'Google PageSpeed Insights', cost: 'Free', url: 'https://pagespeed.web.dev' },
          { name: 'Chrome DevTools', cost: 'Free' },
          { name: 'Figma or Google Slides', cost: 'Freemium' },
          { name: 'Microsoft Clarity', cost: 'Free', url: 'https://clarity.microsoft.com' },
        ],
        requiredResources: ['Any live local business or D2C website URL', '1 screenshot of a live paid ad from that brand or niche'],
        stepByStepInstructions: [
          'Run a 10-point Website Fundamentals audit (HTTPS, URLs, H1/meta, mobile 390px, PageSpeed Mobile LCP/INP/CLS).',
          'Draft a lean WordPress stack (theme, max 8 plugins, backup/staging rule, user roles).',
          'Wireframe a distraction-free landing page (1:1 attention ratio) matching the selected ad headline.',
          'Write 3 complete CRO hypotheses scored via ICE with a sample-size duration estimate.',
        ],
        expectedOutput: 'Single polished PDF/deck (6–8 slides) ready for a client presentation or portfolio.',
        exampleOutput: 'Executive summary highlighting top 3 quick wins projected to lift CVR from 1.6% → 2.6%, accompanied by annotated desktop/mobile wireframe and ranked CRO table.',
        submissionRequirements: [
          'Mobile PageSpeed baseline numbers + 3 prioritized dev fixes',
          'Annotated landing page wireframe showing message match & above-the-fold CTA',
          'ICE-scored CRO hypothesis table with sample-size calculation',
        ],
        evaluationCriteria: [
          'Technical findings translated into clear business/conversion impact',
          'Landing page obeys 1:1 attention ratio and mobile-first hierarchy',
          'Hypotheses follow evidence → change → expected metric format',
        ],
        evaluationChecklist: [
          'Audited on mobile viewport (390px)',
          'Recommended WordPress plugins show zero overlap/bloat',
          'No generic "Submit" CTA labels in wireframe',
          'Sample size math included for at least 1 A/B test',
        ],
        commonMistakes: [
          'Dumping raw PageSpeed screenshots with zero plain-English interpretation.',
          'Keeping 8+ header navigation links inside a campaign landing page wireframe.',
        ],
        isFinalDeliverable: true,
        estimatedHours: 2,
      },
    ],
    examQuestionIds: [],
  },
  supEcomGrowth,
  supBrandPsych,
  supCareerAgency,
];
