import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  Eye,
  EyeOff,
  HelpCircle,
  RefreshCw,
  Search,
} from 'lucide-react';
import { ALL_MODULES, getAllQAItems } from '../data/curriculum';
import { useLMS } from '../context/LMSContext';
import { Badge } from '../components/Badge';

export const QAPage: React.FC = () => {
  const { state, toggleSavedQuestion, toggleRevisionQuestion } = useLMS();
  const [searchParams] = useSearchParams();
  const [search, setSearch] = useState(searchParams.get('search') ?? '');
  const [moduleFilter, setModuleFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [viewMode, setViewMode] = useState<'flashcard' | 'list'>('flashcard');
  const [currentIdx, setCurrentIdx] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const [revealedMap, setRevealedMap] = useState<Record<string, boolean>>({});
  const [onlySaved, setOnlySaved] = useState(false);

  const allItems = useMemo(() => getAllQAItems(), []);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return allItems.filter((item) => {
      if (moduleFilter !== 'all' && item.moduleId !== moduleFilter) return false;
      if (categoryFilter !== 'all' && item.category !== categoryFilter) return false;
      if (onlySaved && !state.savedQuestionIds.includes(item.id)) return false;
      if (!q) return true;
      return (
        item.question.toLowerCase().includes(q) ||
        item.answer.toLowerCase().includes(q) ||
        item.moduleTitle.toLowerCase().includes(q)
      );
    });
  }, [allItems, search, moduleFilter, categoryFilter, onlySaved, state.savedQuestionIds]);

  const safeIdx = filtered.length ? Math.min(currentIdx, filtered.length - 1) : 0;
  const active = filtered[safeIdx];

  const categories = ['all', 'basic', 'intermediate', 'advanced', 'scenario', 'interview', 'faq'];

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="flex items-center gap-2 text-amber-600 text-xs font-bold uppercase tracking-wider">
            <HelpCircle className="h-4 w-4" /> Active Recall Learning System
          </div>
          <h1 className="mt-1 font-display text-2xl font-extrabold text-primary">Question & Answer Trainer</h1>
          <p className="mt-1 text-sm text-secondary">
            Answers stay hidden until you choose to reveal them. Practice all 6 categories: Basic, Intermediate, Advanced, Scenario, Interview, and FAQ.
          </p>
        </div>

        <div className="inline-flex rounded-xl border border-subtle bg-surface p-1">
          <button
            onClick={() => setViewMode('flashcard')}
            className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold ${viewMode === 'flashcard' ? 'bg-blue-600 text-white' : 'text-secondary'}`}
          >
            Focus Card
          </button>
          <button
            onClick={() => setViewMode('list')}
            className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold ${viewMode === 'list' ? 'bg-blue-600 text-white' : 'text-secondary'}`}
          >
            Browse List ({filtered.length})
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="app-card p-4 space-y-3">
        <div className="flex flex-col gap-3 md:flex-row">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted" />
            <input
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setCurrentIdx(0);
                setShowAnswer(false);
              }}
              placeholder="Search questions across all modules..."
              className="w-full rounded-xl border border-subtle bg-surface-muted pl-9 pr-3 py-2 text-sm text-primary outline-none focus:border-blue-500"
            />
          </div>
          <select
            value={moduleFilter}
            onChange={(e) => {
              setModuleFilter(e.target.value);
              setCurrentIdx(0);
              setShowAnswer(false);
            }}
            className="rounded-xl border border-subtle bg-surface-muted px-3 py-2 text-xs font-medium text-primary"
          >
            <option value="all">All Modules</option>
            {ALL_MODULES.map((m) => (
              <option key={m.id} value={m.id}>{m.code}: {m.shortTitle}</option>
            ))}
          </select>
          <button
            onClick={() => setOnlySaved((s) => !s)}
            className={`rounded-xl border px-3 py-2 text-xs font-semibold whitespace-nowrap ${
              onlySaved ? 'border-blue-500 bg-blue-500/15 text-blue-700 dark:text-sky-300' : 'border-subtle bg-surface-muted text-secondary'
            }`}
          >
            Saved Only ({state.savedQuestionIds.length})
          </button>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setCategoryFilter(cat);
                setCurrentIdx(0);
                setShowAnswer(false);
              }}
              className={`rounded-full px-3 py-1 text-xs font-medium capitalize transition ${
                categoryFilter === cat
                  ? 'bg-blue-600 text-white'
                  : 'border border-subtle bg-surface-muted text-secondary hover:text-primary'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="app-card p-12 text-center text-sm text-muted">
          No questions matched your filters. Try clearing your search or choosing "All Modules".
        </div>
      ) : viewMode === 'flashcard' && active ? (
        <div className="app-card p-6 sm:p-8 max-w-3xl mx-auto space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="navy">{active.moduleTitle}</Badge>
              <Badge variant="blue" className="uppercase">{active.category}</Badge>
              <Badge variant={active.difficulty === 'beginner' ? 'emerald' : active.difficulty === 'intermediate' ? 'amber' : 'rose'}>
                {active.difficulty}
              </Badge>
            </div>
            <span className="text-xs font-semibold text-muted">
              Question {safeIdx + 1} of {filtered.length}
            </span>
          </div>

          <h2 className="font-display text-lg sm:text-xl font-bold text-primary leading-snug">
            {active.question}
          </h2>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              onClick={() => setShowAnswer((s) => !s)}
              className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-xs font-semibold text-white hover:bg-blue-700"
            >
              {showAnswer ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              {showAnswer ? 'Hide Answer' : 'Show Answer'}
            </button>
            <button
              onClick={() => toggleRevisionQuestion(active.id)}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2.5 text-xs font-semibold ${
                state.revisionQuestionIds.includes(active.id)
                  ? 'border-amber-400 bg-amber-500/15 text-amber-700 dark:text-amber-300'
                  : 'border-subtle bg-surface-muted text-secondary'
              }`}
            >
              <RefreshCw className="h-3.5 w-3.5" />
              {state.revisionQuestionIds.includes(active.id) ? 'Marked for Revision' : 'Mark for Revision'}
            </button>
            <button
              onClick={() => toggleSavedQuestion(active.id)}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2.5 text-xs font-semibold ${
                state.savedQuestionIds.includes(active.id)
                  ? 'border-blue-400 bg-blue-500/15 text-blue-700 dark:text-sky-300'
                  : 'border-subtle bg-surface-muted text-secondary'
              }`}
            >
              <Bookmark className="h-3.5 w-3.5" />
              {state.savedQuestionIds.includes(active.id) ? 'Saved' : 'Save Question'}
            </button>
          </div>

          {showAnswer && (
            <div className="space-y-3 rounded-xl border border-emerald-500/35 bg-emerald-500/8 p-5 text-sm">
              <div><strong className="text-emerald-800 dark:text-emerald-300">Correct Answer:</strong> <p className="mt-1 text-primary">{active.answer}</p></div>
              <div><strong className="text-primary">Detailed Explanation:</strong> <p className="mt-1 text-secondary text-xs leading-relaxed">{active.explanation}</p></div>
              <div><strong className="text-primary">Real-World Example:</strong> <p className="mt-1 text-secondary text-xs leading-relaxed">{active.realWorldExample}</p></div>
              <div><strong className="text-primary">Why It Is Correct:</strong> <p className="mt-1 text-secondary text-xs leading-relaxed">{active.whyCorrect}</p></div>
            </div>
          )}

          <div className="flex items-center justify-between pt-4 border-t border-subtle">
            <button
              disabled={safeIdx === 0}
              onClick={() => {
                setCurrentIdx((i) => Math.max(0, i - 1));
                setShowAnswer(false);
              }}
              className="inline-flex items-center gap-1.5 rounded-xl border border-subtle bg-surface-muted px-4 py-2 text-xs font-semibold text-primary disabled:opacity-40"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Previous Question
            </button>
            <button
              disabled={safeIdx >= filtered.length - 1}
              onClick={() => {
                setCurrentIdx((i) => Math.min(filtered.length - 1, i + 1));
                setShowAnswer(false);
              }}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#0a1628] px-4 py-2 text-xs font-semibold text-white disabled:opacity-40"
            >
              Next Question <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((q) => {
            const shown = !!revealedMap[q.id];
            return (
              <div key={q.id} className="app-card p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    <Badge variant="navy">{q.moduleTitle}</Badge>
                    <Badge variant="blue" className="uppercase">{q.category}</Badge>
                    <Badge variant={q.difficulty === 'beginner' ? 'emerald' : q.difficulty === 'intermediate' ? 'amber' : 'rose'}>
                      {q.difficulty}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-2 text-xs">
                    <button onClick={() => toggleRevisionQuestion(q.id)} className={state.revisionQuestionIds.includes(q.id) ? 'text-amber-600 font-semibold' : 'text-muted hover:text-primary'}>
                      Revise
                    </button>
                    <button onClick={() => toggleSavedQuestion(q.id)} className={state.savedQuestionIds.includes(q.id) ? 'text-blue-600 font-semibold' : 'text-muted hover:text-primary'}>
                      Save
                    </button>
                  </div>
                </div>
                <p className="mt-2.5 text-sm font-semibold text-primary">{q.question}</p>
                <button
                  onClick={() => setRevealedMap((m) => ({ ...m, [q.id]: !m[q.id] }))}
                  className="mt-3 inline-flex items-center gap-1.5 rounded-lg border border-subtle bg-surface-muted px-3 py-1.5 text-xs font-semibold text-blue-600"
                >
                  {shown ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                  {shown ? 'Hide Answer' : 'Show Answer'}
                </button>
                {shown && (
                  <div className="mt-3 space-y-1.5 rounded-xl border border-emerald-500/30 bg-emerald-500/8 p-4 text-xs">
                    <div><strong className="text-emerald-800 dark:text-emerald-300">Answer:</strong> <span className="text-primary">{q.answer}</span></div>
                    <div><strong>Explanation:</strong> <span className="text-secondary">{q.explanation}</span></div>
                    <div><strong>Real-World Example:</strong> <span className="text-secondary">{q.realWorldExample}</span></div>
                    <div><strong>Why Correct:</strong> <span className="text-secondary">{q.whyCorrect}</span></div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
