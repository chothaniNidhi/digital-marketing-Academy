import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Circle, Compass } from 'lucide-react';
import { CORE_MODULES, PORTFOLIO_CAPSTONE_EXTRA_HOURS, SUPPLEMENTARY_MODULES } from '../data/curriculum';
import { useLMS } from '../context/LMSContext';
import { Badge } from '../components/Badge';
import { ProgressBar } from '../components/ProgressBar';

export const RoadmapPage: React.FC = () => {
  const { state } = useLMS();
  const navigate = useNavigate();

  const phases = [
    { label: 'Phase 1 · Weeks 1–2', title: 'Strategy, Market Research & Customer Insight', hours: '20h', moduleIds: ['mod-1', 'mod-2'], color: 'blue' as const },
    { label: 'Phase 2 · Weeks 3–5', title: 'Organic Growth: SEO, Copywriting & Social Media', hours: '40h', moduleIds: ['mod-3', 'mod-4', 'mod-5'], color: 'emerald' as const },
    { label: 'Phase 3 · Weeks 6–8', title: 'Paid Acquisition: Google Ads & Meta Ads (Simulated)', hours: '26h', moduleIds: ['mod-6', 'mod-7'], color: 'amber' as const },
    { label: 'Phase 4 · Weeks 9–10', title: 'Analytics, Reporting, Email Marketing & CRM', hours: '18h', moduleIds: ['mod-8', 'mod-9'], color: 'sky' as const },
    { label: 'Phase 5 · Weeks 11–12', title: 'AI Workflows, Capstone & Portfolio Launch', hours: `6h + ${PORTFOLIO_CAPSTONE_EXTRA_HOURS}h`, moduleIds: ['mod-10'], color: 'indigo' as const },
  ];

  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-2 text-blue-600 text-xs font-bold uppercase tracking-wider">
          <Compass className="h-4 w-4" />
          Recommended 12-Week Execution Path
        </div>
        <h1 className="mt-1 font-display text-2xl font-extrabold text-primary">Learning Roadmap (120 Hours)</h1>
        <p className="mt-1 text-sm text-secondary">
          Study ~10 hours/week (2.5h theory + 7.5h practical assignments & tool drills) to become internship-ready in 12 weeks.
        </p>
      </div>

      <div className="space-y-5">
        {phases.map((phase, idx) => {
          const mods = phase.moduleIds.map((id) => CORE_MODULES.find((m) => m.id === id)!).filter(Boolean);
          const allLessons = mods.flatMap((m) => m.chapters.flatMap((c) => c.lessons));
          const doneLessons = allLessons.filter((l) => state.completedLessonIds.includes(l.id)).length;
          const pct = allLessons.length ? Math.round((doneLessons / allLessons.length) * 100) : 0;

          return (
            <div key={phase.label} className="app-card p-6 relative">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between mb-4">
                <div>
                  <div className="flex items-center gap-2">
                    <Badge variant={phase.color}>{phase.label}</Badge>
                    <span className="text-xs font-semibold text-muted">{phase.hours}</span>
                  </div>
                  <h2 className="mt-2 font-display text-lg font-bold text-primary">
                    {idx + 1}. {phase.title}
                  </h2>
                </div>
                <div className="w-full sm:w-52">
                  <ProgressBar value={pct} color={phase.color} showLabel label={`${doneLessons}/${allLessons.length} lessons`} />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
                {mods.map((m) => {
                  const assignDone = m.assignments.filter((a) => {
                    const s = state.assignmentSubmissions[a.id];
                    return s && (s.status === 'completed' || s.status === 'submitted');
                  }).length;
                  const complete = assignDone === m.assignments.length && m.assignments.length > 0;
                  return (
                    <button
                      key={m.id}
                      onClick={() => navigate(`/modules/${m.id}`)}
                      className="rounded-xl border border-subtle bg-surface-muted p-4 text-left transition hover:border-blue-400"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold" style={{ color: m.accentColor }}>{m.code} · {m.durationHours}h</span>
                        {complete ? (
                          <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                        ) : (
                          <Circle className="h-4 w-4 text-muted" />
                        )}
                      </div>
                      <div className="mt-1.5 text-sm font-bold text-primary">{m.shortTitle}</div>
                      <div className="mt-1 text-xs text-muted">
                        {m.chapters.length} chapters · {assignDone}/{m.assignments.length} tasks done
                      </div>
                      <div className="mt-2 text-xs font-semibold text-blue-600 inline-flex items-center gap-1">
                        Open Module <ArrowRight className="h-3 w-3" />
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}

        {/* Bonus Portfolio & Supplementary Step */}
        <div className="app-card p-6 border-dashed border-2 border-indigo-400/50">
          <Badge variant="indigo">Optional After Core 120h · Separate Specialist Tracks</Badge>
          <h2 className="mt-2 font-display text-lg font-bold text-primary">
            Deepen Your Niche with 23 Supplementary Skills
          </h2>
          <p className="mt-1 text-xs text-secondary mb-4">
            Stand out for agency, e-commerce, B2B SaaS, or freelance roles by completing targeted supplementary tracks.
          </p>
          <div className="flex flex-wrap gap-2">
            {SUPPLEMENTARY_MODULES.map((m) => (
              <button
                key={m.id}
                onClick={() => navigate(`/modules/${m.id}`)}
                className="rounded-lg border border-subtle bg-surface-muted px-3 py-2 text-xs font-semibold text-primary hover:border-indigo-400 transition"
              >
                {m.code}: {m.shortTitle} ({m.durationHours}h)
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
