import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, ExternalLink, Printer, ShieldCheck } from 'lucide-react';
import { useLMS } from '../context/LMSContext';
import { Badge } from '../components/Badge';
import { computeProgressSnapshot } from '../utils/analytics';

export const PortfolioSharePage: React.FC = () => {
  const { state } = useLMS();
  const navigate = useNavigate();
  const snap = computeProgressSnapshot(state);

  const visibleProjects = state.portfolioProjects.filter(
    (p) => p.status === 'published' || (p.status === 'draft' && p.workDescription.trim().length > 0)
  );

  return (
    <div className="min-h-screen bg-app text-primary py-8 px-4 sm:px-8">
      <div className="max-w-5xl mx-auto space-y-8">
        <div className="no-print flex flex-wrap items-center justify-between gap-3">
          <button
            onClick={() => navigate('/portfolio')}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-secondary hover:text-primary"
          >
            <ArrowLeft className="h-4 w-4" /> Back to Portfolio Editor
          </button>
          <button
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-700"
          >
            <Printer className="h-4 w-4" /> Export / Print Portfolio PDF
          </button>
        </div>

        {/* Executive Header */}
        <header className="rounded-2xl bg-gradient-to-br from-[#0a1628] via-[#112240] to-[#1e3a6e] p-8 text-white shadow-xl">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <Badge variant="sky">Digital Marketing Portfolio</Badge>
              <h1 className="mt-3 font-display text-3xl sm:text-4xl font-extrabold">{state.learnerName}</h1>
              <p className="mt-1 text-base text-sky-200 font-medium">Targeting: {state.learnerTargetRole}</p>
              <p className="mt-3 max-w-2xl text-xs text-slate-300 leading-relaxed flex items-start gap-2">
                <ShieldCheck className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>
                  Every project below explicitly indicates whether it is a <strong>Simulated Practice Project</strong> or <strong>Real Business / Client Work</strong>. No metrics or client results are fabricated.
                </span>
              </p>
            </div>
            <div className="grid grid-cols-2 gap-3 text-center">
              <div className="rounded-xl bg-white/10 p-3 border border-white/15">
                <div className="font-display text-2xl font-extrabold">{visibleProjects.length}</div>
                <div className="text-[11px] text-sky-200">Projects</div>
              </div>
              <div className="rounded-xl bg-white/10 p-3 border border-white/15">
                <div className="font-display text-2xl font-extrabold">{snap.readinessScore}%</div>
                <div className="text-[11px] text-emerald-200">Readiness</div>
              </div>
            </div>
          </div>
        </header>

        {/* Project Cards */}
        {visibleProjects.length === 0 ? (
          <div className="app-card p-12 text-center">
            <h2 className="font-display text-lg font-bold text-primary">No published portfolio projects yet</h2>
            <p className="mt-2 text-xs text-secondary">
              Go back to the Portfolio Builder, document your work, and set projects to "Published" or "Draft" to showcase them here.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {visibleProjects.map((p) => (
              <article key={p.id} className="app-card p-6 flex flex-col">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Badge variant={p.projectType === 'real' ? 'emerald' : 'amber'}>
                    {p.projectType === 'real' ? 'Real Campaign' : 'Simulated Project'}
                  </Badge>
                  <Badge variant={p.status === 'published' ? 'blue' : 'slate'}>
                    {p.status}
                  </Badge>
                </div>

                <h2 className="mt-3 font-display text-lg font-bold text-primary">{p.title}</h2>
                <p className="mt-1.5 text-xs text-secondary">{p.objective}</p>

                {p.workDescription && (
                  <p className="mt-3 text-xs text-primary leading-relaxed whitespace-pre-line">
                    {p.workDescription}
                  </p>
                )}

                {p.projectOutcome && (
                  <div className="mt-3 rounded-xl bg-emerald-500/8 border border-emerald-500/25 p-3 text-xs">
                    <strong className="text-emerald-800 dark:text-emerald-300">Outcome:</strong>{' '}
                    <span className="text-secondary">{p.projectOutcome}</span>
                  </div>
                )}

                {p.lessonsLearned && (
                  <p className="mt-2.5 text-[11px] text-muted italic">
                    <strong>Lessons learned:</strong> {p.lessonsLearned}
                  </p>
                )}

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {p.toolsUsed.map((t) => (
                    <span key={t} className="rounded bg-surface-muted border border-subtle px-2 py-0.5 text-[10px] font-medium text-secondary">
                      {t}
                    </span>
                  ))}
                </div>

                {p.externalLink && (
                  <a
                    href={p.externalLink}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-auto pt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:underline"
                  >
                    View Deliverable <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
