import {
  Chapter,
  DifficultyLevel,
  Lesson,
  PracticalAssignment,
  QAItem,
  ToolCostType,
} from '../types/lms';

/**
 * Helper to create deeply structured Lesson objects with all 21 mandatory
 * sections while keeping module files clean, readable, and strictly typed.
 */
export interface LessonSeed {
  id: string;
  moduleId: string;
  chapterId: string;
  title: string;
  durationMinutes: number;
  level: DifficultyLevel;
  isSupplementary?: boolean;
  introduction: string;
  learningObjectives: string[];
  meaningAndDefinition: string;
  detailedExplanation: string[];
  importantTerminology: { term: string; definition: string; example?: string }[];
  howItWorks: string[];
  whyBusinessesUseIt: string[];
  typesAndCategories: { name: string; description: string; example: string }[];
  realWorldExamples: { brandOrScenario: string; context: string; outcome: string; isSimulated?: boolean }[];
  professionalUseCases: string[];
  toolsRequired: { name: string; cost: ToolCostType; purpose: string }[];
  toolTutorials: {
    toolName: string;
    costType: ToolCostType;
    requiresLiveAccount: boolean;
    steps: string[];
    outputPreview?: string;
  }[];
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
  quickFormulas?: { name: string; formula: string; note: string }[];
  qaItems: Omit<QAItem, 'lessonId' | 'moduleId'>[];
  quickQuizIds?: string[];
}

export function buildLesson(seed: LessonSeed): Lesson {
  return {
    id: seed.id,
    moduleId: seed.moduleId,
    chapterId: seed.chapterId,
    title: seed.title,
    durationMinutes: seed.durationMinutes,
    theoryPercent: 25,
    practicalPercent: 75,
    level: seed.level,
    isSupplementary: seed.isSupplementary,
    sections: {
      introduction: seed.introduction,
      learningObjectives: seed.learningObjectives,
      meaningAndDefinition: seed.meaningAndDefinition,
      detailedExplanation: seed.detailedExplanation,
      importantTerminology: seed.importantTerminology,
      howItWorks: seed.howItWorks,
      whyBusinessesUseIt: seed.whyBusinessesUseIt,
      typesAndCategories: seed.typesAndCategories,
      realWorldExamples: seed.realWorldExamples,
      professionalUseCases: seed.professionalUseCases,
      toolsRequired: seed.toolsRequired,
      stepByStepToolTutorials: seed.toolTutorials,
      practicalDemonstration: seed.practicalDemonstration,
      handsOnAssignment: seed.handsOnAssignment,
      expectedPracticalOutput: seed.expectedPracticalOutput,
      commonMistakes: seed.commonMistakes,
      bestPractices: seed.bestPractices,
      interviewQuestions: seed.interviewQuestions,
      faqs: seed.faqs,
      lessonSummary: seed.lessonSummary,
      knowledgeAssessmentIntro: `Test your mastery of "${seed.title}" using the 6-category Q&A trainer below and the interactive module quiz. Remember to attempt each answer before revealing the explanation.`,
    },
    studyNotes: {
      keyTakeaways: seed.learningObjectives.slice(0, 4),
      coreDefinitions: seed.importantTerminology,
      quickFormulas: seed.quickFormulas,
      checklist: [
        `I can define ${seed.title} in plain English.`,
        ...seed.bestPractices.slice(0, 2),
        `I completed the practical task: ${seed.handsOnAssignment.title}.`,
      ],
    },
    qaItems: seed.qaItems.map((q) => ({
      ...q,
      lessonId: seed.id,
      moduleId: seed.moduleId,
    })),
    quickQuizIds: seed.quickQuizIds ?? [],
  };
}

export function buildSixCategoryQA(
  prefix: string,
  topic: string,
  items: {
    basic: { q: string; a: string; ex: string; rw: string; why: string };
    intermediate: { q: string; a: string; ex: string; rw: string; why: string };
    advanced: { q: string; a: string; ex: string; rw: string; why: string };
    scenario: { q: string; a: string; ex: string; rw: string; why: string };
    interview: { q: string; a: string; ex: string; rw: string; why: string };
    faq: { q: string; a: string; ex: string; rw: string; why: string };
  }
): Omit<QAItem, 'lessonId' | 'moduleId'>[] {
  return [
    {
      id: `${prefix}-qa-basic`,
      category: 'basic',
      difficulty: 'beginner',
      question: items.basic.q,
      answer: items.basic.a,
      explanation: items.basic.ex,
      realWorldExample: items.basic.rw,
      whyCorrect: items.basic.why,
      tags: [topic, 'basic'],
    },
    {
      id: `${prefix}-qa-int`,
      category: 'intermediate',
      difficulty: 'intermediate',
      question: items.intermediate.q,
      answer: items.intermediate.a,
      explanation: items.intermediate.ex,
      realWorldExample: items.intermediate.rw,
      whyCorrect: items.intermediate.why,
      tags: [topic, 'intermediate'],
    },
    {
      id: `${prefix}-qa-adv`,
      category: 'advanced',
      difficulty: 'advanced',
      question: items.advanced.q,
      answer: items.advanced.a,
      explanation: items.advanced.ex,
      realWorldExample: items.advanced.rw,
      whyCorrect: items.advanced.why,
      tags: [topic, 'advanced'],
    },
    {
      id: `${prefix}-qa-scen`,
      category: 'scenario',
      difficulty: 'intermediate',
      question: items.scenario.q,
      answer: items.scenario.a,
      explanation: items.scenario.ex,
      realWorldExample: items.scenario.rw,
      whyCorrect: items.scenario.why,
      tags: [topic, 'scenario'],
    },
    {
      id: `${prefix}-qa-iv`,
      category: 'interview',
      difficulty: 'intermediate',
      question: items.interview.q,
      answer: items.interview.a,
      explanation: items.interview.ex,
      realWorldExample: items.interview.rw,
      whyCorrect: items.interview.why,
      tags: [topic, 'interview'],
    },
    {
      id: `${prefix}-qa-faq`,
      category: 'faq',
      difficulty: 'beginner',
      question: items.faq.q,
      answer: items.faq.a,
      explanation: items.faq.ex,
      realWorldExample: items.faq.rw,
      whyCorrect: items.faq.why,
      tags: [topic, 'faq'],
    },
  ];
}

export type { Chapter, PracticalAssignment };
