import React, { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Bookmark, RefreshCw, Star } from 'lucide-react';
import { getAllLessons, getAllQAItems } from '../data/curriculum';
import { useLMS } from '../context/LMSContext';
import { computeProgressSnapshot } from '../utils/analytics';
import { Badge } from '../components/Badge';

export const RevisionCentrePage: React.FC = () => {
  const { state, toggleRevisionQuestion, toggleBookmarkTerm } = useLMS();
  const navigate = useNavigate();
  const snap = useMemo(() => computeProgressSnapshot(state), [state]);

  const allQA = useMemo(() => getAllQAItems(), []);
  const allLessons = useMemo(() => getAllLessons(), []);

  const revisionQuestions = allQA.filter((q) => state.revisionQuestionIds.includes(q.id));
  const savedQuestions = allQA.filter((q) => state.savedQuestionIds.includes(q.id));
  const bookmarkedLessons = allLessons.filter((l) => state.bookmarkedLessonIds.includes(l.id));

  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-2 text-amber-600 text-xs font-bold uppercase tracking-wider">
          <RefreshCw className="h-4 w-4" /> Spaced Review Hub
        </div>
        <h1 className="mt-1 font-display text-2xl font-extrabold text-primary">Revision Centre</h1>
        <p className="mt-1 text-sm text-secondary">
          Review weak quiz topics, flagged Q&A cards, starred terminology, and bookmarked lessons in one focused place.
        </p>
      </div>

      {/* Weak Quiz Topics */}
      <div className="app-card p-6 border-l-4 border-l-rose-500">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <h2 className="font-display text-base font-bold text-primary">Weak Topics from Recent Quizzes</h2>
          <button onClick={() => navigate('/quizzes')} className="text-xs font-semibold text-blue-600 hover:underline">
            Retake Quiz →
          </button>
        </div>
        {snap.weakTopics.length === 0 ? (
          <p className="text-xs text-muted">No weak topics flagged yet. Take a module quiz to automatically detect gaps!</p>
        ) : (
          <div className="flex flex-wrap gap-2">
            {snap.weakTopics.map((topic) => (
              <Badge key={topic} variant="rose" size="md">{topic}</Badge>
            ))}
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Flagged Questions */}
        <div className="app-card p-6">
          <h2 className="font-display text-base font-bold text-primary mb-3">
            Marked for Revision ({revisionQuestions.length})
          </h2>
          {revisionQuestions.length === 0 ? (
            <p className="text-xs text-muted">Click "Mark for Revision" inside any lesson or the Q&A Trainer to queue hard questions here.</p>
          ) : (
            <div className="space-y-3 max-h-96 overflow-y-auto pr-1">
              {revisionQuestions.map((q) => (
                <div key={q.id} className="rounded-xl border border-subtle bg-surface-muted p-3.5 text-xs">
                  <div className="flex items-center justify-between gap-2">
                    <Badge variant="amber">{q.moduleTitle}</Badge>
                    <button onClick={() => toggleRevisionQuestion(q.id)} className="text-rose-600 hover:underline">Remove</button>
                  </div>
                  <p className="mt-2 font-semibold text-primary">{q.question}</p>
                  <p className="mt-1.5 text-secondary"><strong>Answer:</strong> {q.answer}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Bookmarked Lessons */}
        <div className="app-card p-6">
          <h2 className="font-display text-base font-bold text-primary flex items-center gap-2 mb-3">
            <Bookmark className="h-4 w-4 text-amber-500" /> Bookmarked Lessons ({bookmarkedLessons.length})
          </h2>
          {bookmarkedLessons.length === 0 ? (
            <p className="text-xs text-muted">Bookmark lessons you want to revisit quickly before interviews or client calls.</p>
          ) : (
            <div className="space-y-2.5">
              {bookmarkedLessons.map((l) => (
                <button
                  key={l.id}
                  onClick={() => navigate(`/lessons/${l.id}`)}
                  className="flex w-full items-center justify-between rounded-xl border border-subtle bg-surface-muted p-3 text-left text-xs hover:border-blue-400"
                >
                  <span className="font-semibold text-primary">{l.title}</span>
                  <ArrowRight className="h-3.5 w-3.5 text-blue-600" />
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Starred Terms + Saved Questions */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="app-card p-6">
          <h2 className="font-display text-base font-bold text-primary flex items-center gap-2 mb-3">
            <Star className="h-4 w-4 text-amber-500 fill-current" /> Highlighted Terminology ({state.bookmarkedTerms.length})
          </h2>
          {state.bookmarkedTerms.length === 0 ? (
            <p className="text-xs text-muted">Star important terms inside any lesson or Study Notes to build your personal glossary.</p>
          ) : (
            <div className="flex flex-wrap gap-2">
              {state.bookmarkedTerms.map((term) => (
                <button
                  key={term}
                  onClick={() => toggleBookmarkTerm(term)}
                  className="rounded-full border border-amber-400/50 bg-amber-500/12 px-3 py-1 text-xs font-semibold text-amber-800 dark:text-amber-200"
                  title="Click to remove"
                >
                  {term} ×
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="app-card p-6">
          <h2 className="font-display text-base font-bold text-primary mb-3">
            Saved Q&A Cards ({savedQuestions.length})
          </h2>
          {savedQuestions.length === 0 ? (
            <p className="text-xs text-muted">Save useful interview or scenario questions for quick recall.</p>
          ) : (
            <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
              {savedQuestions.map((q) => (
                <div key={q.id} className="rounded-lg border border-subtle bg-surface-muted p-3 text-xs">
                  <div className="font-semibold text-primary">{q.question}</div>
                  <div className="mt-1 text-muted">{q.moduleTitle} · {q.category}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
