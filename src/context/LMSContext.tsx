import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import {
  AssignmentSubmission,
  LMSState,
  PersonalNote,
  PortfolioProject,
  QuizAttempt,
} from '../types/lms';
import {
  createDefaultState,
  exportLMSStateJson,
  importLMSStateJson,
  loadLMSState,
  saveLMSState,
} from '../services/storage';

interface LMSContextValue {
  state: LMSState;
  setLearnerProfile: (name: string, targetRole: string) => void;
  toggleDarkMode: () => void;
  toggleLessonComplete: (lessonId: string) => void;
  toggleTheoryComplete: (lessonId: string) => void;
  togglePracticalComplete: (lessonId: string) => void;
  setLastVisitedLesson: (lessonId: string) => void;
  toggleBookmarkLesson: (lessonId: string) => void;
  toggleBookmarkTerm: (term: string) => void;
  toggleSavedQuestion: (questionId: string) => void;
  toggleRevisionQuestion: (questionId: string) => void;
  toggleInterviewPracticed: (interviewId: string) => void;
  updateMockInterviewNote: (promptId: string, note: string) => void;
  saveAssignmentSubmission: (assignmentId: string, submission: Partial<AssignmentSubmission>) => void;
  addAssignmentToPortfolio: (assignmentId: string, moduleId: string, title: string, summary: string, tools: string[]) => void;
  updatePortfolioProject: (projectId: string, patch: Partial<PortfolioProject>) => void;
  addPortfolioProject: (project: Omit<PortfolioProject, 'id' | 'updatedAt'>) => void;
  deletePortfolioProject: (projectId: string) => void;
  addPersonalNote: (note: Omit<PersonalNote, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updatePersonalNote: (noteId: string, patch: Partial<PersonalNote>) => void;
  deletePersonalNote: (noteId: string) => void;
  recordQuizAttempt: (attempt: QuizAttempt) => void;
  logStudyMinutes: (minutes: number) => void;
  exportBackup: () => string;
  importBackup: (raw: string) => boolean;
  resetAllProgress: () => void;
}

const LMSContext = createContext<LMSContextValue | null>(null);

export const LMSProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<LMSState>(() => loadLMSState());

  useEffect(() => {
    saveLMSState(state);
  }, [state]);

  useEffect(() => {
    const html = document.documentElement;
    if (state.darkMode) {
      html.classList.add('dark');
    } else {
      html.classList.remove('dark');
    }
  }, [state.darkMode]);

  const value = useMemo<LMSContextValue>(() => {
    const toggleId = (arr: string[], id: string) =>
      arr.includes(id) ? arr.filter((x) => x !== id) : [...arr, id];

    return {
      state,
      setLearnerProfile: (learnerName, learnerTargetRole) =>
        setState((prev) => ({ ...prev, learnerName, learnerTargetRole })),

      toggleDarkMode: () =>
        setState((prev) => ({ ...prev, darkMode: !prev.darkMode })),

      toggleLessonComplete: (lessonId) =>
        setState((prev) => {
          const isCompleting = !prev.completedLessonIds.includes(lessonId);
          return {
            ...prev,
            completedLessonIds: toggleId(prev.completedLessonIds, lessonId),
            completedTheoryLessonIds: isCompleting
              ? Array.from(new Set([...prev.completedTheoryLessonIds, lessonId]))
              : prev.completedTheoryLessonIds.filter((x) => x !== lessonId),
            completedPracticalLessonIds: isCompleting
              ? Array.from(new Set([...prev.completedPracticalLessonIds, lessonId]))
              : prev.completedPracticalLessonIds.filter((x) => x !== lessonId),
          };
        }),

      toggleTheoryComplete: (lessonId) =>
        setState((prev) => {
          const nextTheory = toggleId(prev.completedTheoryLessonIds, lessonId);
          const bothDone =
            nextTheory.includes(lessonId) &&
            prev.completedPracticalLessonIds.includes(lessonId);
          const nextCompleted = bothDone
            ? Array.from(new Set([...prev.completedLessonIds, lessonId]))
            : prev.completedLessonIds.filter((x) => x !== lessonId);
          return {
            ...prev,
            completedTheoryLessonIds: nextTheory,
            completedLessonIds: nextCompleted,
          };
        }),

      togglePracticalComplete: (lessonId) =>
        setState((prev) => {
          const nextPractical = toggleId(prev.completedPracticalLessonIds, lessonId);
          const bothDone =
            nextPractical.includes(lessonId) &&
            prev.completedTheoryLessonIds.includes(lessonId);
          const nextCompleted = bothDone
            ? Array.from(new Set([...prev.completedLessonIds, lessonId]))
            : prev.completedLessonIds.filter((x) => x !== lessonId);
          return {
            ...prev,
            completedPracticalLessonIds: nextPractical,
            completedLessonIds: nextCompleted,
          };
        }),

      setLastVisitedLesson: (lastVisitedLessonId) =>
        setState((prev) =>
          prev.lastVisitedLessonId === lastVisitedLessonId
            ? prev
            : { ...prev, lastVisitedLessonId }
        ),

      toggleBookmarkLesson: (lessonId) =>
        setState((prev) => ({
          ...prev,
          bookmarkedLessonIds: toggleId(prev.bookmarkedLessonIds, lessonId),
        })),

      toggleBookmarkTerm: (term) =>
        setState((prev) => ({
          ...prev,
          bookmarkedTerms: toggleId(prev.bookmarkedTerms, term),
        })),

      toggleSavedQuestion: (questionId) =>
        setState((prev) => ({
          ...prev,
          savedQuestionIds: toggleId(prev.savedQuestionIds, questionId),
        })),

      toggleRevisionQuestion: (questionId) =>
        setState((prev) => ({
          ...prev,
          revisionQuestionIds: toggleId(prev.revisionQuestionIds, questionId),
        })),

      toggleInterviewPracticed: (interviewId) =>
        setState((prev) => ({
          ...prev,
          practicedInterviewIds: toggleId(prev.practicedInterviewIds, interviewId),
        })),

      updateMockInterviewNote: (promptId, note) =>
        setState((prev) => ({
          ...prev,
          mockInterviewNotes: { ...prev.mockInterviewNotes, [promptId]: note },
        })),

      saveAssignmentSubmission: (assignmentId, patch) =>
        setState((prev) => {
          const existing: AssignmentSubmission = prev.assignmentSubmissions[assignmentId] ?? {
            assignmentId,
            status: 'not_started',
            comments: '',
            externalLinks: [],
            attachments: [],
            checklistState: [],
            draftText: '',
            updatedAt: new Date().toISOString(),
            addedToPortfolio: false,
            projectType: 'simulated',
          };
          const merged: AssignmentSubmission = {
            ...existing,
            ...patch,
            updatedAt: new Date().toISOString(),
          };
          if (merged.status === 'completed' && !merged.completedDate) {
            merged.completedDate = new Date().toISOString().split('T')[0];
          }
          return {
            ...prev,
            assignmentSubmissions: {
              ...prev.assignmentSubmissions,
              [assignmentId]: merged,
            },
          };
        }),

      addAssignmentToPortfolio: (assignmentId, moduleId, title, summary, tools) =>
        setState((prev) => {
          const sub = prev.assignmentSubmissions[assignmentId];
          const existingIdx = prev.portfolioProjects.findIndex(
            (p) =>
              p.moduleId === moduleId &&
              (p.title.toLowerCase().includes(title.toLowerCase().slice(0, 12)) ||
                p.id === `pf-assign-${assignmentId}`)
          );
          const nextPortfolio = [...prev.portfolioProjects];
          if (existingIdx >= 0) {
            const existing = nextPortfolio[existingIdx];
            nextPortfolio[existingIdx] = {
              ...existing,
              workDescription: summary || existing.workDescription,
              toolsUsed: Array.from(new Set([...existing.toolsUsed, ...tools])),
              externalLink: sub?.externalLinks?.[0] || existing.externalLink,
              projectType: sub?.projectType || existing.projectType,
              status: existing.status === 'not_started' ? 'draft' : existing.status,
              updatedAt: new Date().toISOString(),
            };
          } else {
            nextPortfolio.push({
              id: `pf-assign-${assignmentId}`,
              title,
              moduleId,
              objective: summary.slice(0, 220),
              skillsDemonstrated: [],
              toolsUsed: tools,
              workDescription: summary,
              attachments: (sub?.attachments ?? []).map((a) => ({ name: a.name, url: a.dataUrl })),
              projectOutcome: '',
              lessonsLearned: '',
              externalLink: sub?.externalLinks?.[0],
              projectType: sub?.projectType ?? 'simulated',
              status: 'draft',
              updatedAt: new Date().toISOString(),
            });
          }
          return {
            ...prev,
            portfolioProjects: nextPortfolio,
            assignmentSubmissions: {
              ...prev.assignmentSubmissions,
              [assignmentId]: {
                ...(sub ?? {
                  assignmentId,
                  status: 'in_progress',
                  comments: '',
                  externalLinks: [],
                  attachments: [],
                  checklistState: [],
                  draftText: '',
                  updatedAt: new Date().toISOString(),
                  addedToPortfolio: true,
                  projectType: 'simulated',
                }),
                addedToPortfolio: true,
              },
            },
          };
        }),

      updatePortfolioProject: (projectId, patch) =>
        setState((prev) => ({
          ...prev,
          portfolioProjects: prev.portfolioProjects.map((p) =>
            p.id === projectId
              ? { ...p, ...patch, updatedAt: new Date().toISOString() }
              : p
          ),
        })),

      addPortfolioProject: (project) =>
        setState((prev) => ({
          ...prev,
          portfolioProjects: [
            ...prev.portfolioProjects,
            {
              ...project,
              id: `pf-custom-${Date.now()}`,
              updatedAt: new Date().toISOString(),
            },
          ],
        })),

      deletePortfolioProject: (projectId) =>
        setState((prev) => ({
          ...prev,
          portfolioProjects: prev.portfolioProjects.filter((p) => p.id !== projectId),
        })),

      addPersonalNote: (note) =>
        setState((prev) => ({
          ...prev,
          personalNotes: [
            {
              ...note,
              id: `note-${Date.now()}`,
              createdAt: new Date().toISOString(),
              updatedAt: new Date().toISOString(),
            },
            ...prev.personalNotes,
          ],
        })),

      updatePersonalNote: (noteId, patch) =>
        setState((prev) => ({
          ...prev,
          personalNotes: prev.personalNotes.map((n) =>
            n.id === noteId
              ? { ...n, ...patch, updatedAt: new Date().toISOString() }
              : n
          ),
        })),

      deletePersonalNote: (noteId) =>
        setState((prev) => ({
          ...prev,
          personalNotes: prev.personalNotes.filter((n) => n.id !== noteId),
        })),

      recordQuizAttempt: (attempt) =>
        setState((prev) => ({
          ...prev,
          quizAttempts: [attempt, ...prev.quizAttempts],
        })),

      logStudyMinutes: (minutes) =>
        setState((prev) => ({
          ...prev,
          studyMinutesLogged: Math.max(0, prev.studyMinutesLogged + minutes),
        })),

      exportBackup: () => exportLMSStateJson(state),

      importBackup: (raw) => {
        const parsed = importLMSStateJson(raw);
        if (!parsed) return false;
        setState(parsed);
        return true;
      },

      resetAllProgress: () => setState(createDefaultState()),
    };
  }, [state]);

  return <LMSContext.Provider value={value}>{children}</LMSContext.Provider>;
};

export function useLMS(): LMSContextValue {
  const ctx = useContext(LMSContext);
  if (!ctx) throw new Error('useLMS must be used within LMSProvider');
  return ctx;
}
