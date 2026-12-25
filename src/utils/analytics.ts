import {
  CORE_MODULES,
  getAllCoreAssignments,
  getAllCoreLessons,
  PORTFOLIO_CAPSTONE_EXTRA_HOURS,
  TARGET_PRACTICAL_HOURS,
  TARGET_THEORY_HOURS,
  TOTAL_PROGRAM_HOURS,
} from '../data/curriculum';
import { LMSState } from '../types/lms';

export interface SkillReadinessItem {
  skillKey: string;
  label: string;
  score: number; // 0-100
  status: 'strong' | 'developing' | 'needs_work';
  evidenceNote: string;
  moduleId?: string;
}

export interface ProgressSnapshot {
  overallPercent: number;
  theoryPercent: number;
  practicalPercent: number;
  completedLessons: number;
  totalLessons: number;
  completedModules: number;
  totalCoreModules: number;
  estimatedHoursCompleted: number;
  theoryHoursCompleted: number;
  practicalHoursCompleted: number;
  completedAssignments: number;
  totalAssignments: number;
  publishedPortfolioProjects: number;
  totalRequiredPortfolio: number;
  averageQuizScore: number;
  quizAttemptsCount: number;
  interviewPracticedCount: number;
  readinessScore: number;
  readinessLabel: 'Not Ready Yet' | 'Building Foundations' | 'Internship Emerging' | 'Internship Ready' | 'Entry-Level Job Ready';
  skillBreakdown: SkillReadinessItem[];
  weakTopics: string[];
  recommendedNextLessonId: string;
  recommendedNextLessonTitle: string;
  currentModuleId: string;
  currentModuleTitle: string;
}

export function computeProgressSnapshot(state: LMSState): ProgressSnapshot {
  const coreLessons = getAllCoreLessons();
  const coreAssignments = getAllCoreAssignments();

  const totalLessons = Math.max(1, coreLessons.length);
  const completedLessons = coreLessons.filter((l) => state.completedLessonIds.includes(l.id)).length;
  const completedTheoryLessons = coreLessons.filter((l) =>
    state.completedTheoryLessonIds.includes(l.id)
  ).length;
  const completedPracticalLessons = coreLessons.filter((l) =>
    state.completedPracticalLessonIds.includes(l.id)
  ).length;

  const totalAssignments = Math.max(1, coreAssignments.length);
  const completedAssignments = coreAssignments.filter((a) => {
    const sub = state.assignmentSubmissions[a.id];
    return sub && (sub.status === 'completed' || sub.status === 'submitted');
  }).length;

  const requiredPortfolio = state.portfolioProjects.filter((p) => p.requiredIndex);
  const totalRequiredPortfolio = Math.max(1, requiredPortfolio.length);
  const publishedPortfolioProjects = requiredPortfolio.filter(
    (p) => p.status === 'published' || (p.status === 'draft' && p.workDescription.trim().length >= 40)
  ).length;

  // Theory progress (25% weight of curriculum): driven by theory lessons read
  const theoryPercent = Math.round((completedTheoryLessons / totalLessons) * 100);

  // Practical progress (75% weight of curriculum): driven by practical lesson checks + assignment completions
  const practicalLessonRatio = completedPracticalLessons / totalLessons;
  const assignmentRatio = completedAssignments / totalAssignments;
  const practicalPercent = Math.round((practicalLessonRatio * 0.4 + assignmentRatio * 0.6) * 100);

  // Overall weighted course progress (25% theory + 75% practical)
  const overallPercent = Math.round(theoryPercent * 0.25 + practicalPercent * 0.75);

  const theoryHoursCompleted = Number(((theoryPercent / 100) * TARGET_THEORY_HOURS).toFixed(1));
  const practicalHoursCompleted = Number(
    ((practicalPercent / 100) * (TARGET_PRACTICAL_HOURS - PORTFOLIO_CAPSTONE_EXTRA_HOURS) +
      (publishedPortfolioProjects / totalRequiredPortfolio) * PORTFOLIO_CAPSTONE_EXTRA_HOURS).toFixed(1)
  );
  const estimatedHoursCompleted = Math.min(
    TOTAL_PROGRAM_HOURS,
    Number((theoryHoursCompleted + practicalHoursCompleted).toFixed(1))
  );

  // Quiz performance
  const quizAttemptsCount = state.quizAttempts.length;
  const averageQuizScore =
    quizAttemptsCount > 0
      ? Math.round(
          state.quizAttempts.reduce((sum, a) => sum + a.scorePercent, 0) / quizAttemptsCount
        )
      : 0;

  // Weak topics frequency across attempts
  const topicCounts: Record<string, number> = {};
  state.quizAttempts.forEach((a) =>
    a.weakTopics.forEach((t) => {
      topicCounts[t] = (topicCounts[t] ?? 0) + 1;
    })
  );
  const weakTopics = Object.entries(topicCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6)
    .map(([topic]) => topic);

  // Completed modules: require >= 70% lessons done AND >= 50% assignments done
  let completedModules = 0;
  let currentModule = CORE_MODULES[0];
  let foundCurrent = false;

  for (const mod of CORE_MODULES) {
    const modLessons = mod.chapters.flatMap((c) => c.lessons);
    const modLessonDone = modLessons.filter((l) => state.completedLessonIds.includes(l.id)).length;
    const modAssignDone = mod.assignments.filter((a) => {
      const s = state.assignmentSubmissions[a.id];
      return s && (s.status === 'completed' || s.status === 'submitted');
    }).length;
    const lRatio = modLessons.length > 0 ? modLessonDone / modLessons.length : 0;
    const aRatio = mod.assignments.length > 0 ? modAssignDone / mod.assignments.length : 0;
    if (lRatio >= 0.7 && aRatio >= 0.5) {
      completedModules++;
    } else if (!foundCurrent) {
      currentModule = mod;
      foundCurrent = true;
    }
  }

  // Next recommended lesson
  const nextUnfinished = coreLessons.find((l) => !state.completedLessonIds.includes(l.id)) ?? coreLessons[0];

  // Evidence-based skill breakdown (13 areas requested in Job Readiness section)
  const moduleScore = (modId: string) => {
    const mod = CORE_MODULES.find((m) => m.id === modId);
    if (!mod) return { score: 0, evidence: 'Module not started' };
    const modLessons = mod.chapters.flatMap((c) => c.lessons);
    const lDone = modLessons.filter((l) => state.completedLessonIds.includes(l.id)).length;
    const aDone = mod.assignments.filter((a) => {
      const s = state.assignmentSubmissions[a.id];
      return s && (s.status === 'completed' || s.status === 'submitted');
    }).length;
    const modQuizzes = state.quizAttempts.filter((q) => q.moduleId === modId);
    const bestQuiz = modQuizzes.length ? Math.max(...modQuizzes.map((q) => q.scorePercent)) : 0;

    // Weight: 50% practical assignments, 35% quiz mastery, 15% lesson completion (never job-ready just from opening!)
    const score = Math.round(
      (mod.assignments.length ? (aDone / mod.assignments.length) * 50 : 0) +
        (bestQuiz / 100) * 35 +
        (modLessons.length ? (lDone / modLessons.length) * 15 : 0)
    );
    return {
      score,
      evidence: `${aDone}/${mod.assignments.length} tasks · Best quiz ${bestQuiz}% · ${lDone}/${modLessons.length} lessons`,
    };
  };

  const toStatus = (score: number): SkillReadinessItem['status'] =>
    score >= 70 ? 'strong' : score >= 35 ? 'developing' : 'needs_work';

  const makeModuleSkill = (skillKey: string, label: string, modId: string): SkillReadinessItem => {
    const res = moduleScore(modId);
    return {
      skillKey,
      label,
      score: res.score,
      status: toStatus(res.score),
      evidenceNote: res.evidence,
      moduleId: modId,
    };
  };

  const emailScore = moduleScore('mod-9');
  const interviewCount = state.practicedInterviewIds.length;
  const communicationScore = Math.min(
    100,
    Math.round((Math.min(interviewCount, 12) / 12) * 60 + (publishedPortfolioProjects / totalRequiredPortfolio) * 40)
  );
  const projectScore = Math.round((completedAssignments / totalAssignments) * 100);

  const skillBreakdown: SkillReadinessItem[] = [
    makeModuleSkill('fundamentals', 'Digital Marketing Fundamentals', 'mod-1'),
    makeModuleSkill('market_research', 'Market Research', 'mod-2'),
    makeModuleSkill('seo', 'SEO', 'mod-3'),
    makeModuleSkill('content', 'Content Creation', 'mod-4'),
    makeModuleSkill('social_media', 'Social Media', 'mod-5'),
    makeModuleSkill('google_ads', 'Google Ads', 'mod-6'),
    makeModuleSkill('meta_ads', 'Meta Ads', 'mod-7'),
    makeModuleSkill('analytics', 'Analytics (GA4 & GSC)', 'mod-8'),
    {
      skillKey: 'excel_reporting',
      label: 'Excel & Reporting',
      score: emailScore.score,
      status: toStatus(emailScore.score),
      evidenceNote: emailScore.evidence,
      moduleId: 'mod-9',
    },
    {
      skillKey: 'email_marketing',
      label: 'Email Marketing & CRM',
      score: emailScore.score,
      status: toStatus(emailScore.score),
      evidenceNote: emailScore.evidence,
      moduleId: 'mod-9',
    },
    makeModuleSkill('ai_tools', 'AI Tools & Workflows', 'mod-10'),
    {
      skillKey: 'communication',
      label: 'Communication & Interviews',
      score: communicationScore,
      status: toStatus(communicationScore),
      evidenceNote: `${interviewCount} interview answers practiced · ${publishedPortfolioProjects} portfolio items documented`,
    },
    {
      skillKey: 'practical_projects',
      label: 'Practical Project Completion',
      score: projectScore,
      status: toStatus(projectScore),
      evidenceNote: `${completedAssignments}/${totalAssignments} practical assignments submitted/completed`,
    },
  ];

  // Overall evidence-based job readiness (strictly requires submissions, quizzes, portfolio, interviews)
  const readinessScore = Math.round(
    (completedAssignments / totalAssignments) * 40 +
      (averageQuizScore / 100) * 25 +
      (publishedPortfolioProjects / totalRequiredPortfolio) * 25 +
      (Math.min(interviewCount, 12) / 12) * 10
  );

  let readinessLabel: ProgressSnapshot['readinessLabel'] = 'Not Ready Yet';
  if (readinessScore >= 80 && completedAssignments >= totalAssignments * 0.7 && publishedPortfolioProjects >= 10) {
    readinessLabel = 'Entry-Level Job Ready';
  } else if (readinessScore >= 60 && completedAssignments >= totalAssignments * 0.4 && publishedPortfolioProjects >= 5) {
    readinessLabel = 'Internship Ready';
  } else if (readinessScore >= 35) {
    readinessLabel = 'Internship Emerging';
  } else if (readinessScore >= 12) {
    readinessLabel = 'Building Foundations';
  }

  return {
    overallPercent,
    theoryPercent,
    practicalPercent,
    completedLessons,
    totalLessons,
    completedModules,
    totalCoreModules: CORE_MODULES.length,
    estimatedHoursCompleted,
    theoryHoursCompleted,
    practicalHoursCompleted,
    completedAssignments,
    totalAssignments,
    publishedPortfolioProjects,
    totalRequiredPortfolio,
    averageQuizScore,
    quizAttemptsCount,
    interviewPracticedCount: interviewCount,
    readinessScore,
    readinessLabel,
    skillBreakdown,
    weakTopics,
    recommendedNextLessonId: nextUnfinished?.id ?? 'm1-c1-l1',
    recommendedNextLessonTitle: nextUnfinished?.title ?? 'Introduction to Marketing',
    currentModuleId: currentModule?.id ?? 'mod-1',
    currentModuleTitle: currentModule?.title ?? 'Digital Marketing Fundamentals',
  };
}
