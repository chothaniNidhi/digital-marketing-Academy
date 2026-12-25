import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, BookOpen, Clock, ClipboardCheck, Layers } from 'lucide-react';
import { CORE_MODULES, SUPPLEMENTARY_MODULES } from '../data/curriculum';
import { useLMS } from '../context/LMSContext';
import { Badge } from '../components/Badge';
import { ProgressBar } from '../components/ProgressBar';

export const ModulesListPage: React.FC = () => {
  const { state } = useLMS();
  const navigate = useNavigate();
  const [tab, setTab] = useState<'core' | 'supplementary'>('core');

  const modules = tab === 'core' ? CORE_MODULES : SUPPLEMENTARY_MODULES;

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="flex items-center gap-2 text-blue-600 text-xs font-bold uppercase tracking-wider">
            <Layers className="h-4 w-4" />
            Structured Curriculum
          </div>
          <h1 className="mt-1 font-display text-2xl font-extrabold text-primary">
            Course Modules
          </h1>
          <p className="mt-1 text-sm text-secondary">
            Core 10 modules total 110 hours (+10 hours portfolio development = 120h). Supplementary chapters are labeled separately.
          </p>
        </div>

        <div className="inline-flex rounded-xl border border-subtle bg-surface p-1">
          <button
            onClick={() => setTab('core')}
            className={`rounded-lg px-4 py-2 text-xs font-semibold transition ${
              tab === 'core' ? 'bg-blue-600 text-white' : 'text-secondary hover:text-primary'
            }`}
          >
            Core Course (10 Modules)
          </button>
          <button
            onClick={() => setTab('supplementary')}
            className={`rounded-lg px-4 py-2 text-xs font-semibold transition ${
              tab === 'supplementary' ? 'bg-indigo-600 text-white' : 'text-secondary hover:text-primary'
            }`}
          >
            Supplementary ({SUPPLEMENTARY_MODULES.length} Tracks)
          </button>
        </div>
      </div>

      {tab === 'supplementary' && (
        <div className="rounded-xl border border-indigo-400/40 bg-indigo-500/8 p-4 text-xs text-indigo-800 dark:text-indigo-200">
          <strong>Supplementary Professional Skills:</strong> These 23 bonus topics are clearly separated from the 120-hour core certification path. Study them to specialize in CRO, WordPress, Shopify, Affiliate/Influencer, YouTube SEO, Privacy Compliance, or Freelancing.
        </div>
      )}

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {modules.map((m) => {
          const allLessons = m.chapters.flatMap((c) => c.lessons);
          const doneLessons = allLessons.filter((l) => state.completedLessonIds.includes(l.id)).length;
          const pct = allLessons.length ? Math.round((doneLessons / allLessons.length) * 100) : 0;
          const assignDone = m.assignments.filter((a) => {
            const s = state.assignmentSubmissions[a.id];
            return s && (s.status === 'completed' || s.status === 'submitted');
          }).length;

          return (
            <div
              key={m.id}
              onClick={() => navigate(`/modules/${m.id}`)}
              className="app-card cursor-pointer p-5 transition hover:border-blue-400 hover:shadow-md flex flex-col"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2 flex-wrap">
                  <span
                    className="rounded-lg px-2.5 py-1 text-xs font-bold text-white"
                    style={{ backgroundColor: m.accentColor }}
                  >
                    {m.code}
                  </span>
                  <Badge variant={m.difficulty === 'beginner' ? 'emerald' : m.difficulty === 'intermediate' ? 'blue' : 'amber'}>
                    {m.difficulty}
                  </Badge>
                  {m.isSupplementary && <Badge variant="indigo">Supplementary</Badge>}
                </div>
                <span className="flex items-center gap-1 text-xs font-semibold text-muted whitespace-nowrap">
                  <Clock className="h-3.5 w-3.5" /> {m.durationHours}h
                </span>
              </div>

              <h2 className="mt-3 font-display text-lg font-bold text-primary">{m.title}</h2>
              <p className="mt-1.5 text-xs text-secondary leading-relaxed line-clamp-2">{m.description}</p>

              <div className="mt-4 flex flex-wrap gap-3 text-xs text-muted">
                <span className="flex items-center gap-1">
                  <BookOpen className="h-3.5 w-3.5" /> {m.chapters.length} chapters ({allLessons.length} lessons)
                </span>
                <span className="flex items-center gap-1">
                  <ClipboardCheck className="h-3.5 w-3.5" /> {assignDone}/{m.assignments.length} tasks done
                </span>
              </div>

              <div className="mt-3 flex flex-wrap gap-1.5">
                {m.tools.slice(0, 4).map((t) => (
                  <span
                    key={t.name}
                    className="rounded bg-surface-muted border border-subtle px-2 py-0.5 text-[10px] font-medium text-secondary"
                  >
                    {t.name}
                  </span>
                ))}
              </div>

              <div className="mt-auto pt-4">
                <ProgressBar value={pct} color={pct === 100 ? 'emerald' : 'blue'} showLabel label={`${doneLessons}/${allLessons.length} lessons completed`} />
                <div className="mt-3 flex items-center justify-between text-xs">
                  <span className="text-muted truncate pr-2">
                    Deliverable: <strong className="text-primary">{m.finalDeliverableTitle}</strong>
                  </span>
                  <span className="shrink-0 font-semibold text-blue-600 inline-flex items-center gap-1">
                    Open <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
