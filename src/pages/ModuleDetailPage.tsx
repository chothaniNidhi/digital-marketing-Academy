import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Wrench,
} from 'lucide-react';
import { getModuleById } from '../data/curriculum';
import { useLMS } from '../context/LMSContext';
import { Badge } from '../components/Badge';
import { ProgressBar } from '../components/ProgressBar';

export const ModuleDetailPage: React.FC = () => {
  const { moduleId } = useParams();
  const navigate = useNavigate();
  const { state } = useLMS();
  const mod = moduleId ? getModuleById(moduleId) : undefined;

  if (!mod) {
    return (
      <div className="app-card p-8 text-center">
        <h2 className="font-display text-lg font-bold text-primary">Module not found</h2>
        <button onClick={() => navigate('/modules')} className="mt-4 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white">
          Back to Modules
        </button>
      </div>
    );
  }

  const allLessons = mod.chapters.flatMap((c) => c.lessons);
  const doneLessons = allLessons.filter((l) => state.completedLessonIds.includes(l.id)).length;
  const pct = allLessons.length ? Math.round((doneLessons / allLessons.length) * 100) : 0;

  return (
    <div className="space-y-6">
      <button
        onClick={() => navigate('/modules')}
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-secondary hover:text-primary"
      >
        <ArrowLeft className="h-3.5 w-3.5" /> Back to All Modules
      </button>

      {/* Module Hero */}
      <div className="app-card p-6 sm:p-8 border-t-4" style={{ borderTopColor: mod.accentColor }}>
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-lg px-2.5 py-1 text-xs font-bold text-white" style={{ backgroundColor: mod.accentColor }}>
            {mod.code}
          </span>
          <Badge variant={mod.difficulty === 'beginner' ? 'emerald' : mod.difficulty === 'intermediate' ? 'blue' : 'amber'}>
            {mod.difficulty}
          </Badge>
          {mod.isSupplementary && <Badge variant="indigo">Supplementary (Outside 120h Core)</Badge>}
          <span className="ml-auto flex items-center gap-1.5 text-xs font-semibold text-muted">
            <Clock className="h-4 w-4" /> {mod.durationHours}h ({mod.theoryHours}h Theory · {mod.practicalHours}h Practical)
          </span>
        </div>

        <h1 className="mt-3 font-display text-2xl sm:text-3xl font-extrabold text-primary">{mod.title}</h1>
        <p className="mt-2 text-sm text-secondary max-w-3xl leading-relaxed">{mod.description}</p>

        <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="w-full sm:max-w-sm">
            <ProgressBar value={pct} color={pct === 100 ? 'emerald' : 'blue'} showLabel label={`${doneLessons}/${allLessons.length} lessons completed`} />
          </div>
          <div className="flex flex-wrap gap-2.5">
            {allLessons[0] && (
              <button
                onClick={() => navigate(`/lessons/${allLessons[0].id}`)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-700"
              >
                <BookOpen className="h-3.5 w-3.5" /> Start First Lesson
              </button>
            )}
            <button
              onClick={() => navigate(`/quizzes?module=${mod.id}`)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-subtle bg-surface-muted px-4 py-2 text-xs font-semibold text-primary hover:border-blue-400"
            >
              <Award className="h-3.5 w-3.5 text-amber-500" /> Take Module Assessment
            </button>
          </div>
        </div>
      </div>

      {/* Tools Used */}
      <div className="app-card p-5">
        <h2 className="font-display text-sm font-bold text-primary flex items-center gap-2 mb-3">
          <Wrench className="h-4 w-4 text-blue-600" /> Tools Covered in This Module
        </h2>
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {mod.tools.map((tool) => (
            <div key={tool.name} className="rounded-xl border border-subtle bg-surface-muted p-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-primary">{tool.name}</span>
                <Badge variant={tool.cost === 'Free' ? 'emerald' : tool.cost === 'Freemium' ? 'amber' : 'rose'}>
                  {tool.cost}
                </Badge>
              </div>
              <p className="mt-1 text-[11px] text-secondary">{tool.note}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Chapters List */}
      <div className="space-y-3">
        <h2 className="font-display text-lg font-bold text-primary">Chapters & Lessons ({mod.chapters.length})</h2>
        {mod.chapters.map((ch) => {
          const chDone = ch.lessons.filter((l) => state.completedLessonIds.includes(l.id)).length;
          return (
            <div key={ch.id} className="app-card p-5">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-blue-600">Chapter {ch.number}</span>
                    <span className="text-xs text-muted">· {ch.estimatedHours}h est.</span>
                    <Badge variant={chDone === ch.lessons.length ? 'emerald' : 'slate'}>
                      {chDone}/{ch.lessons.length} done
                    </Badge>
                  </div>
                  <h3
                    onClick={() => navigate(`/modules/${mod.id}/chapters/${ch.id}`)}
                    className="mt-1 cursor-pointer font-display text-base font-bold text-primary hover:text-blue-600"
                  >
                    {ch.title}
                  </h3>
                  <p className="mt-1 text-xs text-secondary">{ch.description}</p>
                </div>
                <button
                  onClick={() => navigate(`/modules/${mod.id}/chapters/${ch.id}`)}
                  className="shrink-0 text-xs font-semibold text-blue-600 hover:underline inline-flex items-center gap-1"
                >
                  Chapter Details <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>

              <div className="mt-3 flex flex-wrap gap-1.5">
                {ch.topicsCovered.map((t) => (
                  <span key={t} className="rounded-md bg-surface-muted border border-subtle px-2 py-0.5 text-[11px] text-secondary">
                    {t}
                  </span>
                ))}
              </div>

              <div className="mt-4 divide-y divide-subtle border-t border-subtle">
                {ch.lessons.map((l) => {
                  const done = state.completedLessonIds.includes(l.id);
                  return (
                    <button
                      key={l.id}
                      onClick={() => navigate(`/lessons/${l.id}`)}
                      className="flex w-full items-center justify-between gap-3 py-3 text-left transition hover:text-blue-600"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <CheckCircle2 className={`h-4 w-4 shrink-0 ${done ? 'text-emerald-500' : 'text-slate-300 dark:text-slate-600'}`} />
                        <span className="truncate text-sm font-medium text-primary">{l.title}</span>
                      </div>
                      <div className="flex items-center gap-2 shrink-0 text-xs text-muted">
                        <span>{l.durationMinutes} min</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {/* Practical Assignments */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-lg font-bold text-primary flex items-center gap-2">
            <ClipboardCheck className="h-5 w-5 text-emerald-600" />
            Practical Assignments ({mod.assignments.length})
          </h2>
          <span className="text-xs text-muted">Final Deliverable: <strong className="text-primary">{mod.finalDeliverableTitle}</strong></span>
        </div>
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {mod.assignments.map((a) => {
            const sub = state.assignmentSubmissions[a.id];
            const status = sub?.status ?? 'not_started';
            return (
              <div
                key={a.id}
                onClick={() => navigate(`/workspace?assignment=${a.id}`)}
                className={`cursor-pointer rounded-xl border p-4 transition hover:border-blue-400 ${
                  a.isFinalDeliverable
                    ? 'border-indigo-400/60 bg-indigo-500/5'
                    : 'border-subtle bg-surface'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    {a.isFinalDeliverable && <Badge variant="indigo">Final Deliverable</Badge>}
                    <Badge
                      variant={
                        status === 'completed' || status === 'submitted'
                          ? 'emerald'
                          : status === 'in_progress'
                          ? 'amber'
                          : 'slate'
                      }
                    >
                      {status.replace('_', ' ')}
                    </Badge>
                  </div>
                  <span className="text-[11px] text-muted">{a.estimatedHours}h</span>
                </div>
                <h3 className="mt-2 text-sm font-bold text-primary">{a.title}</h3>
                <p className="mt-1 text-xs text-secondary line-clamp-2">{a.objective}</p>
                <div className="mt-2.5 text-xs font-semibold text-blue-600 inline-flex items-center gap-1">
                  Open in Practical Workspace <ArrowRight className="h-3.5 w-3.5" />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
