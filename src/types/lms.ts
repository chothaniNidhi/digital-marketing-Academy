export type DifficultyLevel = 'beginner' | 'intermediate' | 'advanced';

export type QACategory =
  | 'basic'
  | 'intermediate'
  | 'advanced'
  | 'scenario'
  | 'interview'
  | 'faq';

export type QuizQuestionType =
  | 'mcq'
  | 'multi_select'
  | 'true_false'
  | 'fill_blank'
  | 'match'
  | 'scenario'
  | 'case_study';

export type ToolCostType = 'Free' | 'Freemium' | 'Paid';

export interface TermDefinition {
  term: string;
  definition: string;
  example?: string;
}

export interface ToolTutorial {
  toolName: string;
  costType: ToolCostType;
  requiresLiveAccount: boolean;
  steps: string[];
  outputPreview?: string;
}

export interface QAItem {
  id: string;
  lessonId?: string;
  moduleId: string;
  category: QACategory;
  difficulty: DifficultyLevel;
  question: string;
  answer: string;
  explanation: string;
  realWorldExample: string;
  whyCorrect: string;
  tags?: string[];
}

export interface QuizOption {
  id: string;
  text: string;
}

export interface MatchPair {
  left: string;
  right: string;
}

export interface QuizQuestion {
  id: string;
  moduleId: string;
  chapterId?: string;
  lessonId?: string;
  type: QuizQuestionType;
  difficulty: DifficultyLevel;
  question: string;
  scenarioContext?: string;
  options?: QuizOption[]; // For mcq, multi_select, scenario, case_study
  correctOptionIds?: string[]; // For mcq, multi_select, scenario, case_study
  correctBoolean?: boolean; // For true_false
  correctText?: string; // For fill_blank (case-insensitive check, accepts synonyms separated by |)
  matchPairs?: MatchPair[]; // For match
  explanation: string;
  topicTag: string;
  points: number;
}

export interface StudyNoteSummary {
  keyTakeaways: string[];
  coreDefinitions: TermDefinition[];
  quickFormulas?: { name: string; formula: string; note: string }[];
  checklist: string[];
}

export interface Lesson {
  id: string;
  moduleId: string;
  chapterId: string;
  title: string;
  durationMinutes: number;
  theoryPercent: number; // e.g., 25
  practicalPercent: number; // e.g., 75
  level: DifficultyLevel;
  isSupplementary?: boolean;
  // All 21 structured sections required by the academy specification
  sections: {
    introduction: string;
    learningObjectives: string[];
    meaningAndDefinition: string;
    detailedExplanation: string[];
    importantTerminology: TermDefinition[];
    howItWorks: string[];
    whyBusinessesUseIt: string[];
    typesAndCategories: { name: string; description: string; example: string }[];
    realWorldExamples: { brandOrScenario: string; context: string; outcome: string; isSimulated?: boolean }[];
    professionalUseCases: string[];
    toolsRequired: { name: string; cost: ToolCostType; purpose: string }[];
    stepByStepToolTutorials: ToolTutorial[];
    practicalDemonstration: {
      title: string;
      scenario: string;
      steps: string[];
      sampleOutput: string;
      note?: string;
    };
    handsOnAssignment: {
      title: string;
      instructions: string[];
      deliverable: string;
      estimatedMinutes: number;
    };
    expectedPracticalOutput: string;
    commonMistakes: string[];
    bestPractices: string[];
    interviewQuestions: { question: string; sampleAnswer: string }[];
    faqs: { question: string; answer: string }[];
    lessonSummary: string;
    knowledgeAssessmentIntro: string;
  };
  studyNotes: StudyNoteSummary;
  qaItems: QAItem[];
  quickQuizIds: string[];
}

export interface Chapter {
  id: string;
  moduleId: string;
  number: number;
  title: string;
  description: string;
  estimatedHours: number;
  topicsCovered: string[];
  lessons: Lesson[];
}

export interface PracticalAssignment {
  id: string;
  moduleId: string;
  chapterId?: string;
  title: string;
  objective: string;
  businessScenario: string;
  skillsToLearn: string[];
  requiredTools: { name: string; cost: ToolCostType; url?: string }[];
  requiredResources: string[];
  requiresLiveAccountOrBudget?: string;
  stepByStepInstructions: string[];
  expectedOutput: string;
  exampleOutput: string;
  submissionRequirements: string[];
  evaluationCriteria: string[];
  evaluationChecklist: string[];
  commonMistakes: string[];
  isFinalDeliverable?: boolean;
  estimatedHours: number;
}

export interface Module {
  id: string;
  number: number;
  code: string;
  title: string;
  shortTitle: string;
  description: string;
  durationHours: number;
  theoryHours: number;
  practicalHours: number;
  difficulty: DifficultyLevel;
  skillKey: string;
  finalDeliverableTitle: string;
  tools: { name: string; cost: ToolCostType; note: string }[];
  chapters: Chapter[];
  assignments: PracticalAssignment[];
  examQuestionIds: string[];
  isSupplementary?: boolean;
  accentColor: string;
}

export interface AssignmentSubmission {
  assignmentId: string;
  status: 'not_started' | 'in_progress' | 'submitted' | 'completed';
  comments: string;
  externalLinks: string[];
  attachments: { name: string; type: string; size: number; dataUrl?: string }[];
  checklistState: boolean[];
  draftText: string;
  completedDate?: string;
  updatedAt: string;
  addedToPortfolio: boolean;
  projectType: 'simulated' | 'real';
}

export interface PortfolioProject {
  id: string;
  requiredIndex?: number;
  title: string;
  moduleId: string;
  objective: string;
  skillsDemonstrated: string[];
  toolsUsed: string[];
  workDescription: string;
  attachments: { name: string; url?: string; caption?: string }[];
  projectOutcome: string;
  lessonsLearned: string;
  externalLink?: string;
  projectType: 'simulated' | 'real';
  status: 'not_started' | 'draft' | 'published';
  updatedAt: string;
}

export interface PersonalNote {
  id: string;
  lessonId?: string;
  moduleId?: string;
  title: string;
  content: string;
  tags: string[];
  highlightedTerms: string[];
  isRevisionSummary?: boolean;
  updatedAt: string;
  createdAt: string;
}

export interface QuizAttempt {
  id: string;
  title: string;
  scope: 'module' | 'chapter' | 'custom' | 'final_exam';
  moduleId?: string;
  chapterId?: string;
  difficulty?: DifficultyLevel | 'all';
  startedAt: string;
  completedAt: string;
  durationSeconds: number;
  totalQuestions: number;
  correctCount: number;
  scorePercent: number;
  earnedPoints: number;
  totalPoints: number;
  answers: Record<string, string | string[] | boolean | Record<string, string>>;
  weakTopics: string[];
}

export interface InterviewQuestionItem {
  id: string;
  category:
    | 'beginner'
    | 'intermediate'
    | 'advanced'
    | 'seo'
    | 'social_media'
    | 'google_ads'
    | 'meta_ads'
    | 'analytics'
    | 'content'
    | 'email'
    | 'scenario'
    | 'client_handling';
  question: string;
  answer: string;
  example: string;
  tip: string;
}

export interface ToolResourceItem {
  id: string;
  name: string;
  category: string;
  costType: ToolCostType;
  modules: string[];
  description: string;
  howToStart: string;
  freeTierLimits: string;
  officialUrl: string;
  requiresCreditCard?: boolean;
}

export interface LMSState {
  learnerName: string;
  learnerTargetRole: string;
  darkMode: boolean;
  completedLessonIds: string[];
  completedTheoryLessonIds: string[];
  completedPracticalLessonIds: string[];
  bookmarkedLessonIds: string[];
  bookmarkedTerms: string[];
  savedQuestionIds: string[];
  revisionQuestionIds: string[];
  practicedInterviewIds: string[];
  mockInterviewNotes: Record<string, string>;
  assignmentSubmissions: Record<string, AssignmentSubmission>;
  portfolioProjects: PortfolioProject[];
  personalNotes: PersonalNote[];
  quizAttempts: QuizAttempt[];
  lastVisitedLessonId?: string;
  studyMinutesLogged: number;
  updatedAt: string;
}
