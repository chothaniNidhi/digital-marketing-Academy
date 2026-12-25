import { LMSState, PortfolioProject } from '../types/lms';

const STORAGE_KEY = 'dm_academy_lms_state_v1';

export const DEFAULT_PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'pf-1',
    requiredIndex: 1,
    title: 'Digital Marketing Strategy',
    moduleId: 'mod-1',
    objective: 'Build a complete 90-day digital marketing strategy covering goals, audience, channels, funnel, budget split, and KPIs.',
    skillsDemonstrated: ['Strategy Planning', 'Funnel Mapping', 'Channel Selection', 'KPI Definition'],
    toolsUsed: ['Google Sheets', 'Canva', 'Google Docs'],
    workDescription: '',
    attachments: [],
    projectOutcome: '',
    lessonsLearned: '',
    projectType: 'simulated',
    status: 'not_started',
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'pf-2',
    requiredIndex: 2,
    title: 'Market Research Report',
    moduleId: 'mod-2',
    objective: 'Document primary & secondary research, demand trends, and market segmentation for a selected business.',
    skillsDemonstrated: ['Primary Research', 'Trend Analysis', 'Market Segmentation', 'Research Reporting'],
    toolsUsed: ['Google Trends', 'Google Forms', 'Google Sheets'],
    workDescription: '',
    attachments: [],
    projectOutcome: '',
    lessonsLearned: '',
    projectType: 'simulated',
    status: 'not_started',
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'pf-3',
    requiredIndex: 3,
    title: 'Customer Persona',
    moduleId: 'mod-2',
    objective: 'Create two evidence-backed buyer personas with demographics, psychographics, pain points, objections, and buying triggers.',
    skillsDemonstrated: ['Audience Research', 'Persona Building', 'Customer Empathy'],
    toolsUsed: ['Canva', 'Google Docs'],
    workDescription: '',
    attachments: [],
    projectOutcome: '',
    lessonsLearned: '',
    projectType: 'simulated',
    status: 'not_started',
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'pf-4',
    requiredIndex: 4,
    title: 'Competitor Analysis',
    moduleId: 'mod-2',
    objective: 'Compare 5 direct and indirect competitors across website UX, SEO, social content, ad messaging, and SWOT positioning.',
    skillsDemonstrated: ['Competitive Benchmarking', 'SWOT Analysis', 'Ad Library Research'],
    toolsUsed: ['Google Sheets', 'Meta Ad Library', 'Google Ads Transparency Center'],
    workDescription: '',
    attachments: [],
    projectOutcome: '',
    lessonsLearned: '',
    projectType: 'simulated',
    status: 'not_started',
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'pf-5',
    requiredIndex: 5,
    title: 'SEO Audit',
    moduleId: 'mod-3',
    objective: 'Perform a technical, on-page, and content SEO audit with prioritized quick wins and fix recommendations.',
    skillsDemonstrated: ['Technical SEO', 'On-Page Auditing', 'Core Web Vitals Review', 'Prioritization'],
    toolsUsed: ['Google Search Console', 'PageSpeed Insights', 'Screaming Frog (Free)'],
    workDescription: '',
    attachments: [],
    projectOutcome: '',
    lessonsLearned: '',
    projectType: 'simulated',
    status: 'not_started',
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'pf-6',
    requiredIndex: 6,
    title: 'Keyword Research',
    moduleId: 'mod-3',
    objective: 'Compile 30+ researched keywords mapped by search intent, volume tier, difficulty, cluster, and target URL.',
    skillsDemonstrated: ['Keyword Research', 'Intent Classification', 'Keyword Clustering'],
    toolsUsed: ['Google Keyword Planner', 'Google Search', 'Google Sheets'],
    workDescription: '',
    attachments: [],
    projectOutcome: '',
    lessonsLearned: '',
    projectType: 'simulated',
    status: 'not_started',
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'pf-7',
    requiredIndex: 7,
    title: 'Content Marketing Strategy',
    moduleId: 'mod-4',
    objective: 'Develop content pillars, brand voice guide, two SEO blog drafts, landing page copy, and a 30-day editorial calendar.',
    skillsDemonstrated: ['Copywriting', 'AIDA/PAS Frameworks', 'SEO Writing', 'Editorial Planning'],
    toolsUsed: ['Google Docs', 'Grammarly', 'Google Sheets'],
    workDescription: '',
    attachments: [],
    projectOutcome: '',
    lessonsLearned: '',
    projectType: 'simulated',
    status: 'not_started',
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'pf-8',
    requiredIndex: 8,
    title: 'Social Media Campaign',
    moduleId: 'mod-5',
    objective: 'Design a 30-day multi-platform social campaign including post concepts, 5 reel scripts, hashtag sets, and KPI plan.',
    skillsDemonstrated: ['Social Strategy', 'Short-Form Video Planning', 'Community Engagement'],
    toolsUsed: ['Canva', 'Meta Business Suite', 'Google Sheets'],
    workDescription: '',
    attachments: [],
    projectOutcome: '',
    lessonsLearned: '',
    projectType: 'simulated',
    status: 'not_started',
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'pf-9',
    requiredIndex: 9,
    title: 'Google Ads Campaign',
    moduleId: 'mod-6',
    objective: 'Architect a simulated Search campaign with ad groups, match types, negative keywords, 3 RSAs, budget, and conversion plan.',
    skillsDemonstrated: ['Paid Search Structure', 'RSA Copywriting', 'Bidding & Budgeting', 'Negative Keywords'],
    toolsUsed: ['Google Keyword Planner', 'Google Sheets'],
    workDescription: '',
    attachments: [],
    projectOutcome: '',
    lessonsLearned: '',
    projectType: 'simulated',
    status: 'not_started',
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'pf-10',
    requiredIndex: 10,
    title: 'Meta Ads Campaign',
    moduleId: 'mod-7',
    objective: 'Plan a Facebook & Instagram lead-gen campaign including objective, targeting, 5 ad concepts, Pixel events, and A/B test matrix.',
    skillsDemonstrated: ['Meta Funnel Targeting', 'Ad Creative Planning', 'A/B Testing', 'Pixel Planning'],
    toolsUsed: ['Meta Ad Library', 'Canva', 'Google Sheets'],
    workDescription: '',
    attachments: [],
    projectOutcome: '',
    lessonsLearned: '',
    projectType: 'simulated',
    status: 'not_started',
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'pf-11',
    requiredIndex: 11,
    title: 'GA4 Analytics Report',
    moduleId: 'mod-8',
    objective: 'Analyze traffic acquisition, landing pages, and engagement metrics with UTM tracking and Looker Studio dashboard mockups.',
    skillsDemonstrated: ['GA4 Analysis', 'UTM Governance', 'KPI Interpretation', 'Executive Reporting'],
    toolsUsed: ['Google Analytics 4 (Demo)', 'Google Search Console', 'Looker Studio'],
    workDescription: '',
    attachments: [],
    projectOutcome: '',
    lessonsLearned: '',
    projectType: 'simulated',
    status: 'not_started',
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'pf-12',
    requiredIndex: 12,
    title: 'Excel Marketing Report',
    moduleId: 'mod-9',
    objective: 'Build a formula-driven marketing tracker using SUMIF, COUNTIF, XLOOKUP/VLOOKUP, Pivot Tables, and charts.',
    skillsDemonstrated: ['Spreadsheet Automation', 'Data Cleaning', 'Pivot Analysis', 'Visualization'],
    toolsUsed: ['Microsoft Excel', 'Google Sheets'],
    workDescription: '',
    attachments: [],
    projectOutcome: '',
    lessonsLearned: '',
    projectType: 'simulated',
    status: 'not_started',
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'pf-13',
    requiredIndex: 13,
    title: 'Email Marketing Campaign',
    moduleId: 'mod-9',
    objective: 'Create a lead magnet, 3-part welcome sequence, promotional newsletter, segmentation logic, and sample CRM pipeline.',
    skillsDemonstrated: ['Email Automation', 'Copywriting', 'CRM Pipelines', 'Deliverability'],
    toolsUsed: ['Mailchimp (Free)', 'HubSpot CRM (Free)'],
    workDescription: '',
    attachments: [],
    projectOutcome: '',
    lessonsLearned: '',
    projectType: 'simulated',
    status: 'not_started',
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'pf-14',
    requiredIndex: 14,
    title: 'AI Marketing Campaign',
    moduleId: 'mod-10',
    objective: 'Document structured prompt libraries, AI-assisted research/SEO/ad workflows, and a human QA fact-checking rubric.',
    skillsDemonstrated: ['Prompt Engineering', 'AI Workflows', 'Fact-Checking', 'Ethical AI Use'],
    toolsUsed: ['ChatGPT (Free)', 'Gemini', 'Canva AI'],
    workDescription: '',
    attachments: [],
    projectOutcome: '',
    lessonsLearned: '',
    projectType: 'simulated',
    status: 'not_started',
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'pf-15',
    requiredIndex: 15,
    title: 'Final Integrated Digital Marketing Campaign',
    moduleId: 'mod-10',
    objective: 'Synthesize research, SEO, content, social, paid media, email/CRM, analytics, and AI workflows into one capstone pitch deck.',
    skillsDemonstrated: ['Full-Funnel Execution', 'Cross-Channel Integration', 'Stakeholder Presentation'],
    toolsUsed: ['Google Slides', 'Google Sheets', 'Canva', 'GA4 Demo'],
    workDescription: '',
    attachments: [],
    projectOutcome: '',
    lessonsLearned: '',
    projectType: 'simulated',
    status: 'not_started',
    updatedAt: new Date().toISOString(),
  },
];

export function createDefaultState(): LMSState {
  return {
    learnerName: 'Aspiring Digital Marketer',
    learnerTargetRole: 'Digital Marketing Intern',
    darkMode: false,
    completedLessonIds: [],
    completedTheoryLessonIds: [],
    completedPracticalLessonIds: [],
    bookmarkedLessonIds: [],
    bookmarkedTerms: [],
    savedQuestionIds: [],
    revisionQuestionIds: [],
    practicedInterviewIds: [],
    mockInterviewNotes: {},
    assignmentSubmissions: {},
    portfolioProjects: DEFAULT_PORTFOLIO_PROJECTS,
    personalNotes: [],
    quizAttempts: [],
    lastVisitedLessonId: 'm1-c1-l1',
    studyMinutesLogged: 0,
    updatedAt: new Date().toISOString(),
  };
}

export function loadLMSState(): LMSState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createDefaultState();
    const parsed = JSON.parse(raw) as Partial<LMSState>;
    const defaults = createDefaultState();
    return {
      ...defaults,
      ...parsed,
      portfolioProjects:
        parsed.portfolioProjects && parsed.portfolioProjects.length > 0
          ? parsed.portfolioProjects
          : defaults.portfolioProjects,
    };
  } catch {
    return createDefaultState();
  }
}

export function saveLMSState(state: LMSState): void {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ ...state, updatedAt: new Date().toISOString() })
    );
  } catch (err) {
    console.warn('Could not persist LMS state to localStorage:', err);
  }
}

export function exportLMSStateJson(state: LMSState): string {
  return JSON.stringify(state, null, 2);
}

export function importLMSStateJson(raw: string): LMSState | null {
  try {
    const parsed = JSON.parse(raw) as LMSState;
    if (!parsed || typeof parsed !== 'object' || !Array.isArray(parsed.completedLessonIds)) {
      return null;
    }
    return { ...createDefaultState(), ...parsed };
  } catch {
    return null;
  }
}
