import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Bookmark, BookMarked, FilePlus2, Printer, Search, Star } from 'lucide-react';
import { ALL_MODULES, getAllLessons } from '../data/curriculum';
import { useLMS } from '../context/LMSContext';
import { Badge } from '../components/Badge';

export const StudyNotesPage: React.FC = () => {
  const { state, toggleBookmarkLesson, toggleBookmarkTerm, addPersonalNote } = useLMS();
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [moduleFilter, setModuleFilter] = useState('all');
  const [onlyBookmarked, setOnlyBookmarked] = useState(false);
  const [savedMsg, setSavedMsg] = useState<string | null>(null);

  const lessons = useMemo(() => {
    const q = search.trim().toLowerCase();
    return getAllLessons().filter((l) => {
      if (moduleFilter !== 'all' && l.moduleId !== moduleFilter) return false;
      if (onlyBookmarked && !state.bookmarkedLessonIds.includes(l.id)) return false;
      if (!q) return true;
      return (
        l.title.toLowerCase().includes(q) ||
        l.studyNotes.keyTakeaways.some((t) => t.toLowerCase().includes(q)) ||
        l.studyNotes.coreDefinitions.some(
          (d) => d.term.toLowerCase().includes(q) || d.definition.toLowerCase().includes(q)
        )
      );
    });
  }, [search, moduleFilter, onlyBookmarked, state.bookmarkedLessonIds]);

  const createRevisionSummary = (lessonTitle: string, lessonId: string, moduleId: string, takeaways: string[], terms: { term: string; definition: string }[]) => {
    const body = [
      `Key Takeaways:\n${takeaways.map((t) => `- ${t}`).join('\n')}`,
      `\nDefinitions:\n${terms.map((d) => `- ${d.term}: ${d.definition}`).join('\n')}`,
    ].join('\n');
    addPersonalNote({
      lessonId,
      moduleId,
      title: `Revision Summary — ${lessonTitle}`,
      content: body,
      tags: ['Revision Summary'],
      highlightedTerms: terms.map((d) => d.term),
      isRevisionSummary: true,
    });
    setSavedMsg(lessonId);
    setTimeout(() => setSavedMsg(null), 2000);
  };

  return (
    <div className="space-y-6">
      <div className="no-print flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="flex items-center gap-2 text-blue-600 text-xs font-bold uppercase tracking-wider">
            <BookMarked className="h-4 w-4" /> Structured Study Notes
          </div>
          <h1 className="mt-1 font-display text-2xl font-extrabold text-primary">Study Notes & Glossary</h1>
          <p className="mt-1 text-sm text-secondary">
            Review key takeaways, formulas, and definitions across every lesson. Print or save as PDF anytime.
          </p>
        </div>
        <button
          onClick={() => window.print()}
          className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-700"
        >
          <Printer className="h-4 w-4" /> Print / Download PDF
        </button>
      </div>

      {/* Filters */}
      <div className="no-print app-card p-4 flex flex-col gap-3 md:flex-row md:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search notes, takeaways, or marketing terminology..."
            className="w-full rounded-xl border border-subtle bg-surface-muted pl-9 pr-3 py-2 text-sm text-primary outline-none focus:border-blue-500"
          />
        </div>
        <select
          value={moduleFilter}
          onChange={(e) => setModuleFilter(e.target.value)}
          className="rounded-xl border border-subtle bg-surface-muted px-3 py-2 text-xs font-medium text-primary outline-none"
        >
          <option value="all">All Modules</option>
          {ALL_MODULES.map((m) => (
            <option key={m.id} value={m.id}>
              {m.code}: {m.shortTitle}
            </option>
          ))}
        </select>
        <button
          onClick={() => setOnlyBookmarked((b) => !b)}
          className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold ${
            onlyBookmarked ? 'border-amber-400 bg-amber-500/15 text-amber-700 dark:text-amber-300' : 'border-subtle bg-surface-muted text-secondary'
          }`}
        >
          <Bookmark className="h-3.5 w-3.5" /> Bookmarked Only
        </button>
      </div>

      <div className="space-y-4">
        {lessons.length === 0 ? (
          <div className="app-card p-10 text-center text-sm text-muted">
            No study notes match your current filter.
          </div>
        ) : (
          lessons.map((l) => {
            const mod = ALL_MODULES.find((m) => m.id === l.moduleId);
            const bookmarked = state.bookmarkedLessonIds.includes(l.id);
            return (
              <div key={l.id} className="app-card p-6">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2">
                      <Badge variant={mod?.isSupplementary ? 'indigo' : 'blue'}>{mod?.code}</Badge>
                      <Badge variant="slate">{l.level}</Badge>
                    </div>
                    <h2
                      onClick={() => navigate(`/lessons/${l.id}`)}
                      className="mt-2 cursor-pointer font-display text-lg font-bold text-primary hover:text-blue-600"
                    >
                      {l.title}
                    </h2>
                  </div>
                  <div className="no-print flex items-center gap-2">
                    <button
                      onClick={() => createRevisionSummary(l.title, l.id, l.moduleId, l.studyNotes.keyTakeaways, l.studyNotes.coreDefinitions)}
                      className="inline-flex items-center gap-1 rounded-lg border border-subtle bg-surface-muted px-2.5 py-1.5 text-xs font-semibold text-primary hover:border-blue-400"
                    >
                      <FilePlus2 className="h-3.5 w-3.5 text-blue-600" />
                      {savedMsg === l.id ? 'Saved!' : 'Save Revision Summary'}
                    </button>
                    <button
                      onClick={() => toggleBookmarkLesson(l.id)}
                      className={`p-1.5 rounded-lg border border-subtle ${bookmarked ? 'text-amber-500 bg-amber-500/10' : 'text-muted'}`}
                      aria-label="Bookmark lesson note"
                    >
                      <Bookmark className={`h-4 w-4 ${bookmarked ? 'fill-current' : ''}`} />
                    </button>
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-2">
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-muted mb-2">Key Takeaways</h3>
                    <ul className="space-y-1.5 text-xs text-secondary list-disc list-inside">
                      {l.studyNotes.keyTakeaways.map((t, i) => (
                        <li key={i}>{t}</li>
                      ))}
                    </ul>
                    {l.studyNotes.quickFormulas && l.studyNotes.quickFormulas.length > 0 && (
                      <div className="mt-3 space-y-1.5">
                        <h4 className="text-xs font-bold uppercase tracking-wider text-muted">Formulas</h4>
                        {l.studyNotes.quickFormulas.map((f) => (
                          <div key={f.name} className="rounded-lg bg-surface-muted border border-subtle px-3 py-2 text-xs">
                            <span className="font-bold text-primary">{f.name}:</span>{' '}
                            <code className="font-mono text-blue-600 dark:text-sky-400">{f.formula}</code>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-muted mb-2">Highlighted Terminology</h3>
                    <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
                      {l.studyNotes.coreDefinitions.map((d) => {
                        const starred = state.bookmarkedTerms.includes(d.term);
                        return (
                          <div key={d.term} className="rounded-lg border border-subtle bg-surface-muted p-2.5 text-xs">
                            <div className="flex items-center justify-between gap-2">
                              <strong className="text-primary">{d.term}</strong>
                              <button
                                onClick={() => toggleBookmarkTerm(d.term)}
                                className={`no-print ${starred ? 'text-amber-500' : 'text-muted hover:text-amber-500'}`}
                              >
                                <Star className={`h-3.5 w-3.5 ${starred ? 'fill-current' : ''}`} />
                              </button>
                            </div>
                            <p className="mt-0.5 text-secondary">{d.definition}</p>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
