import React, { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  BookOpen,
  Briefcase,
  CheckCircle2,
  Clock,
  ClipboardCheck,
  Flame,
  Play,
  Target,
  TrendingUp,
} from 'lucide-react';
import {
  Bar,
  BarChart,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { useLMS } from '../context/LMSContext';
import {
  CORE_MODULES,
  getAllCoreAssignments,
  TARGET_PRACTICAL_HOURS,
  TARGET_THEORY_HOURS,
  TOTAL_PROGRAM_HOURS,
} from '../data/curriculum';
import { computeProgressSnapshot } from '../utils/analytics';
import { ProgressBar } from '../components/ProgressBar';
import { Badge } from '../components/Badge';

export const DashboardPage: React.FC = () => {
  const { state } = useLMS();
  const navigate = useNavigate();
  const snap = useMemo(() => computeProgressSnapshot(state), [state]);

  const upcomingAssignments = useMemo(() => {
    return getAllCoreAssignments()
      .filter((a) => {
        const sub = state.assignmentSubmissions[a.id];
        return !sub || (sub.status !== 'completed' && sub.status !== 'submitted');
      })
      .slice(0, 4);
  }, [state.assignmentSubmissions]);

  const recentQuizzes = state.quizAttempts.slice(0, 4);

  const splitData = [
    { name: 'Theory Completed', value: Math.max(snap.theoryHoursCompleted, 0.2), color: '#f59e0b' },
    { name: 'Theory Remaining', value: Math.max(0, TARGET_THEORY_HOURS - snap.theoryHoursCompleted), color: '#fde68a' },
    { name: 'Practical Completed', value: Math.max(snap.practicalHoursCompleted, 0.2), color: '#059669' },
    { name: 'Practical Remaining', value: Math.max(0, TARGET_PRACTICAL_HOURS - snap.practicalHoursCompleted), color: '#a7f3d0' },
  ];

  const skillChartData = snap.skillBreakdown.slice(0, 10).map((s) => ({
    name: s.label.replace('Digital Marketing ', '').replace(' (GA4 & GSC)', '').replace(' & CRM', '').replace(' & Workflows', ''),
    score: s.score,
    color: s.score >= 70 ? '#059669' : s.score >= 35 ? '#2563eb' : '#64748b',
  }));

  const skillsMasteredCount = snap.skillBreakdown.filter((s) => s.score >= 70).length;

  return (
    <div className="space-y-6">
      {/* Welcome Executive Hero */}
      <section className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#0a1628] via-[#112240] to-[#1e3a6e] p-6 sm:p-8 text-white shadow-xl border border-[#1f3a6d]">
        <div className="relative z-10 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-sky-300 border border-white/15">
              <Flame className="h-3.5 w-3.5" />
              <span>25% Theory · 75% Practical · 120-Hour Career Program</span>
            </div>
            <h1 className="mt-4 font-display text-2xl sm:text-3xl font-extrabold tracking-tight">
              Welcome back, {state.learnerName}
            </h1>
            <p className="mt-2 text-sm sm:text-base text-slate-300 leading-relaxed">
              Your target role is <strong className="text-white">{state.learnerTargetRole}</strong>. Build demonstrable skills through step-by-step tool tutorials, real-world assignments, assessments, and 15 portfolio deliverables.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <button
                onClick={() => navigate(`/lessons/${state.lastVisitedLessonId ?? snap.recommendedNextLessonId}`)}
                className="inline-flex items-center gap-2 rounded-xl bg-blue-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-950/50 transition hover:bg-blue-400"
              >
                <Play className="h-4 w-4 fill-current" />
                Continue Learning
              </button>
              <button
                onClick={() => navigate('/portfolio')}
                className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-white/20"
              >
                <Briefcase className="h-4 w-4" />
                Open Portfolio ({snap.publishedPortfolioProjects}/{snap.totalRequiredPortfolio})
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:min-w-[290px]">
            <div className="rounded-xl border border-white/15 bg-white/10 p-4 backdrop-blur-xs">
              <div className="text-[11px] font-medium uppercase tracking-wider text-sky-200">Overall Course</div>
              <div className="mt-1 font-display text-3xl font-extrabold">{snap.overallPercent}%</div>
              <div className="mt-1 text-xs text-slate-300">{snap.estimatedHoursCompleted} / {TOTAL_PROGRAM_HOURS} hrs</div>
            </div>
            <div className="rounded-xl border border-white/15 bg-white/10 p-4 backdrop-blur-xs">
              <div className="text-[11px] font-medium uppercase tracking-wider text-emerald-200">Job Readiness</div>
              <div className="mt-1 font-display text-3xl font-extrabold">{snap.readinessScore}%</div>
              <div className="mt-1 text-xs text-emerald-300 truncate">{snap.readinessLabel}</div>
            </div>
            <div className="rounded-xl border border-white/15 bg-white/10 p-4 backdrop-blur-xs">
              <div className="text-[11px] font-medium uppercase tracking-wider text-amber-200">Theory (25%)</div>
              <div className="mt-1 font-display text-xl font-bold">{snap.theoryPercent}%</div>
              <div className="text-[11px] text-slate-300">{snap.theoryHoursCompleted} / {TARGET_THEORY_HOURS}h</div>
            </div>
            <div className="rounded-xl border border-white/15 bg-white/10 p-4 backdrop-blur-xs">
              <div className="text-[11px] font-medium uppercase tracking-wider text-emerald-200">Practical (75%)</div>
              <div className="mt-1 font-display text-xl font-bold">{snap.practicalPercent}%</div>
              <div className="text-[11px] text-slate-300">{snap.practicalHoursCompleted} / {TARGET_PRACTICAL_HOURS}h</div>
            </div>
          </div>
        </div>
      </section>

      {/* KPI Summary Strip */}
      <section className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div className="app-card p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wide text-muted">Modules Completed</span>
            <BookOpen className="h-4 w-4 text-blue-600" />
          </div>
          <div className="mt-2 font-display text-2xl font-bold text-primary">
            {snap.completedModules} <span className="text-sm font-medium text-muted">/ {snap.totalCoreModules}</span>
          </div>
          <p className="mt-1 text-xs text-secondary truncate">Current: {snap.currentModuleTitle}</p>
        </div>

        <div className="app-card p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wide text-muted">Learning Hours</span>
            <Clock className="h-4 w-4 text-sky-600" />
          </div>
          <div className="mt-2 font-display text-2xl font-bold text-primary">
            {snap.estimatedHoursCompleted}h <span className="text-sm font-medium text-muted">/ {TOTAL_PROGRAM_HOURS}h</span>
          </div>
          <p className="mt-1 text-xs text-secondary">Includes 10h portfolio practice</p>
        </div>

        <div className="app-card p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wide text-muted">Skills Mastered</span>
            <Target className="h-4 w-4 text-emerald-600" />
          </div>
          <div className="mt-2 font-display text-2xl font-bold text-primary">
            {skillsMasteredCount} <span className="text-sm font-medium text-muted">/ {snap.skillBreakdown.length}</span>
          </div>
          <p className="mt-1 text-xs text-secondary">Requires 70%+ evidence score</p>
        </div>

        <div className="app-card p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wide text-muted">Portfolio & Tasks</span>
            <ClipboardCheck className="h-4 w-4 text-indigo-600" />
          </div>
          <div className="mt-2 font-display text-2xl font-bold text-primary">
            {snap.completedAssignments} <span className="text-sm font-medium text-muted">/ {snap.totalAssignments}</span>
          </div>
          <p className="mt-1 text-xs text-secondary">{snap.publishedPortfolioProjects}/{snap.totalRequiredPortfolio} portfolio projects active</p>
        </div>
      </section>

      {/* Recommended Next Lesson Banner */}
      <section className="app-card flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between border-l-4 border-l-blue-600">
        <div>
          <div className="flex items-center gap-2">
            <Badge variant="blue">Recommended Next Lesson</Badge>
            <span className="text-xs text-muted">{snap.completedLessons} of {snap.totalLessons} core lessons complete</span>
          </div>
          <h2 className="mt-2 font-display text-lg font-bold text-primary">
            {snap.recommendedNextLessonTitle}
          </h2>
          <p className="text-xs text-secondary mt-0.5">
            Each lesson separates theory, step-by-step tool tutorials, practical demonstrations, assignments, and 6-category Q&A.
          </p>
        </div>
        <button
          onClick={() => navigate(`/lessons/${snap.recommendedNextLessonId}`)}
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
        >
          Start Lesson <ArrowRight className="h-4 w-4" />
        </button>
      </section>

      {/* Charts Row */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="app-card p-5 lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-display text-base font-bold text-primary">Evidence-Based Skill Readiness</h3>
              <p className="text-xs text-muted">Weighted by practical assignments (50%), quizzes (35%), and lessons (15%)</p>
            </div>
            <button onClick={() => navigate('/readiness')} className="text-xs font-semibold text-blue-600 hover:underline">
              Full Report →
            </button>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={skillChartData} margin={{ top: 8, right: 8, left: -20, bottom: 20 }}>
                <XAxis dataKey="name" tick={{ fontSize: 10, fill: '#64748b' }} angle={-25} textAnchor="end" interval={0} />
                <YAxis domain={[0, 100]} tick={{ fontSize: 11, fill: '#64748b' }} />
                <Tooltip
                  formatter={(v: number) => [`${v}%`, 'Readiness']}
                  contentStyle={{ borderRadius: 10, border: '1px solid #cbd5e1', fontSize: 12 }}
                />
                <Bar dataKey="score" radius={[6, 6, 0, 0]}>
                  {skillChartData.map((entry, idx) => (
                    <Cell key={idx} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="app-card p-5 flex flex-col">
          <h3 className="font-display text-base font-bold text-primary">120h Learning Split</h3>
          <p className="text-xs text-muted mb-2">Target: 30h Theory (25%) · 90h Practical (75%)</p>
          <div className="h-48 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={splitData} dataKey="value" innerRadius={48} outerRadius={72} paddingAngle={2}>
                  {splitData.map((d, i) => (
                    <Cell key={i} fill={d.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(val: number) => [`${val.toFixed(1)}h`, 'Hours']} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-auto space-y-2.5 text-xs">
            <ProgressBar value={snap.theoryPercent} color="amber" showLabel label="Theory Progress (30h target)" />
            <ProgressBar value={snap.practicalPercent} color="emerald" showLabel label="Practical Progress (90h target)" />
          </div>
        </div>
      </section>

      {/* Upcoming Assignments + Recent Quiz Scores */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="app-card p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-display text-base font-bold text-primary flex items-center gap-2">
              <ClipboardCheck className="h-4 w-4 text-emerald-600" />
              Upcoming Practical Assignments
            </h3>
            <button onClick={() => navigate('/assignments')} className="text-xs font-semibold text-blue-600 hover:underline">
              View All
            </button>
          </div>
          <div className="space-y-3">
            {upcomingAssignments.length === 0 ? (
              <div className="rounded-xl bg-emerald-500/10 p-4 text-sm text-emerald-700 dark:text-emerald-300 flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5" />
                Every core practical assignment has been submitted or completed!
              </div>
            ) : (
              upcomingAssignments.map((a) => (
                <div
                  key={a.id}
                  onClick={() => navigate(`/workspace?assignment=${a.id}`)}
                  className="cursor-pointer rounded-xl border border-subtle bg-surface-muted p-3.5 transition hover:border-blue-400"
                >
                  <div className="flex items-center justify-between gap-2">
                    <Badge variant={a.isFinalDeliverable ? 'indigo' : 'blue'}>
                      {a.moduleCode}{a.isFinalDeliverable ? ' · Final Deliverable' : ''}
                    </Badge>
                    <span className="text-[11px] text-muted">{a.estimatedHours}h est.</span>
                  </div>
                  <div className="mt-1.5 text-sm font-semibold text-primary">{a.title}</div>
                  <p className="mt-0.5 text-xs text-muted line-clamp-1">{a.objective}</p>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="app-card p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-display text-base font-bold text-primary flex items-center gap-2">
              <Award className="h-4 w-4 text-amber-500" />
              Recent Quiz & Exam Scores
            </h3>
            <button onClick={() => navigate('/quizzes')} className="text-xs font-semibold text-blue-600 hover:underline">
              Take a Quiz
            </button>
          </div>
          {recentQuizzes.length === 0 ? (
            <div className="rounded-xl border border-dashed border-subtle p-6 text-center">
              <TrendingUp className="mx-auto h-8 w-8 text-muted" />
              <p className="mt-2 text-sm font-semibold text-primary">No quiz attempts yet</p>
              <p className="mt-1 text-xs text-muted">
                Test your knowledge across MCQ, multi-select, fill-in-the-blank, matching, and case study questions.
              </p>
              <button
                onClick={() => navigate('/quizzes')}
                className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-blue-700"
              >
                Start First Quiz
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              {recentQuizzes.map((q) => (
                <div key={q.id} className="flex items-center justify-between rounded-xl border border-subtle bg-surface-muted p-3.5">
                  <div className="min-w-0">
                    <div className="truncate text-sm font-semibold text-primary">{q.title}</div>
                    <div className="text-xs text-muted">
                      {q.correctCount}/{q.totalQuestions} correct · {new Date(q.completedAt).toLocaleDateString()}
                    </div>
                  </div>
                  <Badge variant={q.scorePercent >= 75 ? 'emerald' : q.scorePercent >= 50 ? 'amber' : 'rose'} size="md">
                    {q.scorePercent}%
                  </Badge>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Core Modules Quick Grid */}
      <section className="app-card p-5">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="font-display text-base font-bold text-primary">10 Core Curriculum Modules (110h + 10h Portfolio Practice)</h3>
            <p className="text-xs text-muted">Click any module to open chapters, lessons, tool tutorials, and assignments</p>
          </div>
          <button onClick={() => navigate('/modules')} className="text-xs font-semibold text-blue-600 hover:underline">
            Explore All →
          </button>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {CORE_MODULES.map((m) => {
            const mLessons = m.chapters.flatMap((c) => c.lessons);
            const done = mLessons.filter((l) => state.completedLessonIds.includes(l.id)).length;
            const pct = mLessons.length ? Math.round((done / mLessons.length) * 100) : 0;
            return (
              <button
                key={m.id}
                onClick={() => navigate(`/modules/${m.id}`)}
                className="rounded-xl border border-subtle bg-surface-muted p-3.5 text-left transition hover:border-blue-400 hover:-translate-y-0.5"
              >
                <div className="flex items-center justify-between text-[11px] font-bold">
                  <span style={{ color: m.accentColor }}>{m.code}</span>
                  <span className="text-muted">{m.durationHours}h</span>
                </div>
                <div className="mt-1.5 text-sm font-semibold text-primary line-clamp-2 min-h-[2.5rem]">
                  {m.shortTitle}
                </div>
                <div className="mt-3">
                  <ProgressBar value={pct} color={pct === 100 ? 'emerald' : 'blue'} height="sm" />
                  <div className="mt-1 text-[10px] text-muted">{done}/{mLessons.length} lessons · {pct}%</div>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
};
