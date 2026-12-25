import React, { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, BookOpen, Clock, Plus } from 'lucide-react';
import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { CORE_MODULES } from '../data/curriculum';
import { useLMS } from '../context/LMSContext';
import { computeProgressSnapshot } from '../utils/analytics';
import { ProgressBar } from '../components/ProgressBar';
import { Badge } from '../components/Badge';

export const ProgressPage: React.FC = () => {
  const { state, logStudyMinutes } = useLMS();
  const navigate = useNavigate();
  const snap = useMemo(() => computeProgressSnapshot(state), [state]);

  const quizTrend = [...state.quizAttempts]
    .reverse()
    .map((q, idx) => ({ label: `#${idx + 1}`, score: q.scorePercent, title: q.title }));

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="flex items-center gap-2 text-blue-600 text-xs font-bold uppercase tracking-wider">
            <BookOpen className="h-4 w-4" /> Performance Analytics
          </div>
          <h1 className="mt-1 font-display text-2xl font-extrabold text-primary">Progress Tracking</h1>
          <p className="mt-1 text-sm text-secondary">
            Track your 120-hour core journey across theory (25%), practical work (75%), assignments, and quiz accuracy.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <div className="app-card px-3.5 py-2 text-xs font-semibold text-primary flex items-center gap-1.5">
            <Clock className="h-4 w-4 text-sky-500" />
            {(state.studyMinutesLogged / 60).toFixed(1)}h self-logged
          </div>
          <button
            onClick={() => logStudyMinutes(30)}
            className="inline-flex items-center gap-1 rounded-xl bg-blue-600 px-3 py-2 text-xs font-semibold text-white hover:bg-blue-700"
          >
            <Plus className="h-3.5 w-3.5" /> Log 30m
          </button>
        </div>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="app-card p-5">
          <ProgressBar value={snap.overallPercent} color="blue" showLabel label="Overall Weighted Course Progress" />
          <p className="mt-2 text-xs text-muted">{snap.estimatedHoursCompleted} / 120 hours estimated complete</p>
        </div>
        <div className="app-card p-5">
          <ProgressBar value={snap.theoryPercent} color="amber" showLabel label="Theory Progress (25% / 30h)" />
          <p className="mt-2 text-xs text-muted">{state.completedTheoryLessonIds.length} lessons read</p>
        </div>
        <div className="app-card p-5">
          <ProgressBar value={snap.practicalPercent} color="emerald" showLabel label="Practical Progress (75% / 90h)" />
          <p className="mt-2 text-xs text-muted">{snap.completedAssignments} / {snap.totalAssignments} assignments done</p>
        </div>
      </div>

      {/* Quiz Trend */}
      <div className="app-card p-6">
        <h2 className="font-display text-base font-bold text-primary mb-3">Quiz & Exam Score Trend</h2>
        {quizTrend.length === 0 ? (
          <p className="text-xs text-muted py-6 text-center">Complete your first quiz to see your score trend graph here.</p>
        ) : (
          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={quizTrend}>
                <XAxis dataKey="label" tick={{ fontSize: 11, fill: '#64748b' }} />
                <YAxis domain={[0, 100]} tick={{ fontSize: 11, fill: '#64748b' }} />
                <Tooltip formatter={(val: number) => [`${val}%`, 'Score']} />
                <Line type="monotone" dataKey="score" stroke="#2563eb" strokeWidth={2.5} dot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>

      {/* Module Table */}
      <div className="app-card p-6">
        <h2 className="font-display text-base font-bold text-primary mb-4">Module-by-Module Breakdown</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-subtle text-muted uppercase">
                <th className="py-2.5 pr-4">Module</th>
                <th className="py-2.5 px-3">Theory Done</th>
                <th className="py-2.5 px-3">Practical Done</th>
                <th className="py-2.5 px-3">Assignments</th>
                <th className="py-2.5 px-3">Best Quiz</th>
                <th className="py-2.5 pl-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-subtle">
              {CORE_MODULES.map((m) => {
                const ls = m.chapters.flatMap((c) => c.lessons);
                const tDone = ls.filter((l) => state.completedTheoryLessonIds.includes(l.id)).length;
                const pDone = ls.filter((l) => state.completedPracticalLessonIds.includes(l.id)).length;
                const aDone = m.assignments.filter((a) => {
                  const s = state.assignmentSubmissions[a.id];
                  return s && (s.status === 'completed' || s.status === 'submitted');
                }).length;
                const qAttempts = state.quizAttempts.filter((q) => q.moduleId === m.id);
                const best = qAttempts.length ? Math.max(...qAttempts.map((q) => q.scorePercent)) : null;

                return (
                  <tr key={m.id} className="hover:bg-surface-muted/50">
                    <td className="py-3 pr-4">
                      <div className="font-semibold text-primary">{m.code}: {m.shortTitle}</div>
                      <div className="text-[11px] text-muted">{m.durationHours}h total</div>
                    </td>
                    <td className="py-3 px-3 text-amber-600 font-medium">{tDone}/{ls.length}</td>
                    <td className="py-3 px-3 text-emerald-600 font-medium">{pDone}/{ls.length}</td>
                    <td className="py-3 px-3 text-primary font-medium">{aDone}/{m.assignments.length}</td>
                    <td className="py-3 px-3">
                      {best === null ? (
                        <span className="text-muted">—</span>
                      ) : (
                        <Badge variant={best >= 75 ? 'emerald' : best >= 50 ? 'amber' : 'rose'}>{best}%</Badge>
                      )}
                    </td>
                    <td className="py-3 pl-3 text-right">
                      <button
                        onClick={() => navigate(`/modules/${m.id}`)}
                        className="inline-flex items-center gap-1 font-semibold text-blue-600 hover:underline"
                      >
                        Open <ArrowRight className="h-3 w-3" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
