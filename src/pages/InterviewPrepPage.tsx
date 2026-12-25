import React, { useMemo, useState } from 'react';
import { CheckCircle2, MessageSquare, Mic, Search } from 'lucide-react';
import { INTERVIEW_CATEGORIES, INTERVIEW_QUESTIONS, MOCK_INTERVIEW_PROMPTS } from '../data/interviewPrep';
import { useLMS } from '../context/LMSContext';
import { Badge } from '../components/Badge';

export const InterviewPrepPage: React.FC = () => {
  const { state, toggleInterviewPracticed, updateMockInterviewNote } = useLMS();
  const [tab, setTab] = useState<'bank' | 'mock'>('bank');
  const [catFilter, setCatFilter] = useState<string>('all');
  const [search, setSearch] = useState('');
  const [openAnswers, setOpenAnswers] = useState<Record<string, boolean>>({});

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return INTERVIEW_QUESTIONS.filter((item) => {
      if (catFilter !== 'all' && item.category !== catFilter) return false;
      if (!q) return true;
      return (
        item.question.toLowerCase().includes(q) ||
        item.answer.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
      );
    });
  }, [catFilter, search]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="flex items-center gap-2 text-blue-600 text-xs font-bold uppercase tracking-wider">
            <MessageSquare className="h-4 w-4" /> Career Preparation
          </div>
          <h1 className="mt-1 font-display text-2xl font-extrabold text-primary">Interview Preparation Hub</h1>
          <p className="mt-1 text-sm text-secondary">
            Master role-specific Q&As across 12 categories and draft your personal answers in the Mock Interview Studio.
          </p>
        </div>

        <div className="inline-flex rounded-xl border border-subtle bg-surface p-1">
          <button
            onClick={() => setTab('bank')}
            className={`rounded-lg px-4 py-2 text-xs font-semibold ${tab === 'bank' ? 'bg-blue-600 text-white' : 'text-secondary'}`}
          >
            Question Bank ({INTERVIEW_QUESTIONS.length})
          </button>
          <button
            onClick={() => setTab('mock')}
            className={`rounded-lg px-4 py-2 text-xs font-semibold inline-flex items-center gap-1.5 ${
              tab === 'mock' ? 'bg-indigo-600 text-white' : 'text-secondary'
            }`}
          >
            <Mic className="h-3.5 w-3.5" /> Mock Interview ({MOCK_INTERVIEW_PROMPTS.length})
          </button>
        </div>
      </div>

      {tab === 'bank' ? (
        <>
          <div className="app-card p-4 space-y-3">
            <div className="relative">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search interview questions (e.g. ROAS, canonical, GA4, client)..."
                className="w-full rounded-xl border border-subtle bg-surface-muted pl-9 pr-3 py-2 text-sm text-primary outline-none focus:border-blue-500"
              />
            </div>
            <div className="flex flex-wrap gap-1.5">
              <button
                onClick={() => setCatFilter('all')}
                className={`rounded-full px-3 py-1 text-xs font-medium ${catFilter === 'all' ? 'bg-blue-600 text-white' : 'border border-subtle bg-surface-muted text-secondary'}`}
              >
                All Categories
              </button>
              {INTERVIEW_CATEGORIES.map((c) => (
                <button
                  key={c.id}
                  onClick={() => setCatFilter(c.id)}
                  className={`rounded-full px-3 py-1 text-xs font-medium ${
                    catFilter === c.id ? 'bg-blue-600 text-white' : 'border border-subtle bg-surface-muted text-secondary'
                  }`}
                >
                  {c.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            {filtered.map((q) => {
              const practiced = state.practicedInterviewIds.includes(q.id);
              const open = !!openAnswers[q.id];
              return (
                <div key={q.id} className="app-card p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <Badge variant="blue" className="capitalize">{q.category.replace('_', ' ')}</Badge>
                    <button
                      onClick={() => toggleInterviewPracticed(q.id)}
                      className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold transition ${
                        practiced
                          ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                          : 'bg-surface-muted text-secondary hover:text-primary border border-subtle'
                      }`}
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      {practiced ? 'Practiced' : 'Mark Practiced'}
                    </button>
                  </div>

                  <h3 className="mt-2.5 font-display text-base font-bold text-primary">{q.question}</h3>

                  <button
                    onClick={() => setOpenAnswers((p) => ({ ...p, [q.id]: !p[q.id] }))}
                    className="mt-3 rounded-lg border border-subtle bg-surface-muted px-3 py-1.5 text-xs font-semibold text-blue-600 hover:border-blue-400"
                  >
                    {open ? 'Hide Model Answer' : 'Show Model Answer & Example'}
                  </button>

                  {open && (
                    <div className="mt-3 space-y-2 rounded-xl border border-emerald-500/30 bg-emerald-500/8 p-4 text-xs">
                      <p className="text-primary leading-relaxed"><strong>Strong Answer:</strong> {q.answer}</p>
                      <p className="text-secondary leading-relaxed"><strong>Example:</strong> {q.example}</p>
                      <p className="text-blue-700 dark:text-sky-300 font-medium"><strong>Interviewer Tip:</strong> {q.tip}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </>
      ) : (
        <div className="space-y-4">
          {MOCK_INTERVIEW_PROMPTS.map((m, idx) => {
            const practiced = state.practicedInterviewIds.includes(m.id);
            const note = state.mockInterviewNotes[m.id] ?? '';
            return (
              <div key={m.id} className="app-card p-6 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Badge variant="indigo">Prompt {idx + 1}</Badge>
                    <Badge variant="slate">{m.framework}</Badge>
                  </div>
                  <button
                    onClick={() => toggleInterviewPracticed(m.id)}
                    className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold ${
                      practiced ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300' : 'border border-subtle bg-surface-muted text-secondary'
                    }`}
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    {practiced ? 'Rehearsed' : 'Mark Rehearsed'}
                  </button>
                </div>

                <h3 className="font-display text-lg font-bold text-primary">"{m.prompt}"</h3>

                <ul className="space-y-1 text-xs text-secondary list-disc list-inside">
                  {m.modelOutline.map((line, i) => (
                    <li key={i}>{line}</li>
                  ))}
                </ul>

                <div>
                  <label className="text-xs font-semibold text-secondary">Your Scripted Answer (Auto-Saved)</label>
                  <textarea
                    rows={4}
                    value={note}
                    onChange={(e) => updateMockInterviewNote(m.id, e.target.value)}
                    placeholder="Draft your spoken response here and practice reading it aloud in 60–90 seconds..."
                    className="mt-1.5 w-full rounded-xl border border-subtle bg-surface-muted p-3 text-sm text-primary outline-none focus:border-blue-500"
                  />
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
