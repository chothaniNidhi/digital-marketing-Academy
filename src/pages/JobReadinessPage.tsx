import React, { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, BarChart3, CheckCircle2, ShieldAlert, TrendingUp } from 'lucide-react';
import {
  Bar,
  BarChart,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { useLMS } from '../context/LMSContext';
import { computeProgressSnapshot } from '../utils/analytics';
import { Badge } from '../components/Badge';
import { ProgressBar } from '../components/ProgressBar';

export const JobReadinessPage: React.FC = () => {
  const { state } = useLMS();
  const navigate = useNavigate();
  const snap = useMemo(() => computeProgressSnapshot(state), [state]);

  const mastered = snap.skillBreakdown.filter((s) => s.status === 'strong');
  const improving = snap.skillBreakdown.filter((s) => s.status === 'developing');
  const needsWork = snap.skillBreakdown.filter((s) => s.status === 'needs_work');

  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-2 text-emerald-600 text-xs font-bold uppercase tracking-wider">
          <BarChart3 className="h-4 w-4" /> Evidence-Based Evaluation
        </div>
        <h1 className="mt-1 font-display text-2xl font-extrabold text-primary">Job Readiness Dashboard</h1>
        <p className="mt-1 text-sm text-secondary">
          Opening lessons alone will <strong>never</strong> label you job-ready. Readiness strictly weights practical assignments (40%), quiz mastery (25%), portfolio completeness (25%), and interview practice (10%).
        </p>
      </div>

      {/* Main Score Banner */}
      <section className="rounded-2xl bg-gradient-to-br from-[#0a1628] via-[#112240] to-[#1e3a6e] p-6 sm:p-8 text-white shadow-xl flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <Badge variant={snap.readinessScore >= 60 ? 'emerald' : snap.readinessScore >= 35 ? 'amber' : 'rose'}>
            {snap.readinessLabel}
          </Badge>
          <h2 className="mt-3 font-display text-4xl font-extrabold">{snap.readinessScore}% Ready</h2>
          <p className="mt-2 max-w-xl text-xs sm:text-sm text-slate-300 leading-relaxed">
            Internship Ready threshold: ≥60% score with at least 40% practical assignments submitted and 5 documented portfolio projects. Entry-Level Job Ready: ≥80% with 70% assignments and 10+ portfolio projects.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:min-w-[300px]">
          <div className="rounded-xl bg-white/10 p-3.5 border border-white/15">
            <div className="text-[11px] text-sky-200">Assignments Done</div>
            <div className="font-display text-xl font-bold">{snap.completedAssignments} / {snap.totalAssignments}</div>
          </div>
          <div className="rounded-xl bg-white/10 p-3.5 border border-white/15">
            <div className="text-[11px] text-emerald-200">Portfolio Ready</div>
            <div className="font-display text-xl font-bold">{snap.publishedPortfolioProjects} / {snap.totalRequiredPortfolio}</div>
          </div>
          <div className="rounded-xl bg-white/10 p-3.5 border border-white/15">
            <div className="text-[11px] text-amber-200">Avg Quiz Score</div>
            <div className="font-display text-xl font-bold">{snap.averageQuizScore}%</div>
          </div>
          <div className="rounded-xl bg-white/10 p-3.5 border border-white/15">
            <div className="text-[11px] text-indigo-200">Interviews Practiced</div>
            <div className="font-display text-xl font-bold">{snap.interviewPracticedCount}</div>
          </div>
        </div>
      </section>

      {/* Chart */}
      <div className="app-card p-6">
        <h3 className="font-display text-base font-bold text-primary mb-4">13 Employability Skill Dimensions</h3>
        <div className="h-80 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={snap.skillBreakdown} layout="vertical" margin={{ left: 20, right: 20 }}>
              <XAxis type="number" domain={[0, 100]} tick={{ fontSize: 11, fill: '#64748b' }} />
              <YAxis type="category" dataKey="label" width={185} tick={{ fontSize: 11, fill: '#64748b' }} />
              <Tooltip formatter={(val: number) => [`${val}%`, 'Score']} />
              <Bar dataKey="score" radius={[0, 6, 6, 0]}>
                {snap.skillBreakdown.map((entry, idx) => (
                  <Cell key={idx} fill={entry.score >= 70 ? '#059669' : entry.score >= 35 ? '#2563eb' : '#94a3b8'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Grouped Action Breakdown */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <div className="app-card p-5 border-t-4 border-t-emerald-500">
          <h3 className="font-display text-sm font-bold text-primary flex items-center gap-2 mb-3">
            <CheckCircle2 className="h-4 w-4 text-emerald-500" /> Skills Mastered ({mastered.length})
          </h3>
          {mastered.length === 0 ? (
            <p className="text-xs text-muted">Complete assignments and score 70%+ on module assessments to earn mastered badges.</p>
          ) : (
            <div className="space-y-3">
              {mastered.map((s) => (
                <div key={s.skillKey}>
                  <ProgressBar value={s.score} color="emerald" showLabel label={s.label} />
                  <p className="mt-1 text-[10px] text-muted">{s.evidenceNote}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="app-card p-5 border-t-4 border-t-blue-500">
          <h3 className="font-display text-sm font-bold text-primary flex items-center gap-2 mb-3">
            <TrendingUp className="h-4 w-4 text-blue-500" /> Developing ({improving.length})
          </h3>
          {improving.length === 0 ? (
            <p className="text-xs text-muted">No skills currently in the 35–69% developing band.</p>
          ) : (
            <div className="space-y-3">
              {improving.map((s) => (
                <div key={s.skillKey}>
                  <ProgressBar value={s.score} color="blue" showLabel label={s.label} />
                  <p className="mt-1 text-[10px] text-muted">{s.evidenceNote}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="app-card p-5 border-t-4 border-t-amber-500">
          <h3 className="font-display text-sm font-bold text-primary flex items-center gap-2 mb-3">
            <ShieldAlert className="h-4 w-4 text-amber-500" /> Needs Evidence ({needsWork.length})
          </h3>
          <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
            {needsWork.map((s) => (
              <div key={s.skillKey}>
                <ProgressBar value={s.score} color="amber" showLabel label={s.label} />
                <p className="mt-1 text-[10px] text-muted">{s.evidenceNote}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Next Actions */}
      <div className="app-card p-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h3 className="font-display text-base font-bold text-primary">Fastest Way to Raise Your Readiness Score</h3>
          <p className="text-xs text-secondary mt-0.5">
            Submit pending practical assignments, document results in Portfolio Builder, and complete a timed module assessment.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button onClick={() => navigate('/workspace')} className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white">
            Go to Workspace <ArrowRight className="h-3.5 w-3.5" />
          </button>
          <button onClick={() => navigate('/portfolio')} className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white">
            Update Portfolio
          </button>
          <button onClick={() => navigate('/interviews')} className="inline-flex items-center gap-1.5 rounded-xl border border-subtle bg-surface-muted px-4 py-2 text-xs font-semibold text-primary">
            Practice Interviews
          </button>
        </div>
      </div>
    </div>
  );
};
