import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, BookOpen, CheckCircle2, ClipboardCheck, Clock } from 'lucide-react';
import { getModuleById } from '../data/curriculum';
import { useLMS } from '../context/LMSContext';
import { Badge } from '../components/Badge';

export const ChapterDetailPage: React.FC = () => {
  const { moduleId, chapterId } = useParams();
  const navigate = useNavigate();
  const { state } = useLMS();
  const mod = moduleId ? getModuleById(moduleId) : undefined;
  const chapter = mod?.chapters.find((c) => c.id === chapterId);

  if (!mod || !chapter) {
    return (
      <div className="app-card p-8 text-center">
        <h2 className="font-display text-lg font-bold text-primary">Chapter not found</h2>
        <button onClick={() => navigate('/modules')} className="mt-4 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white">
          Back to Modules
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <button
        onClick={() => navigate(`/modules/${mod.id}`)}
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-secondary hover:text-primary"
      >
        <ArrowLeft className="h-3.5 w-3.5" /> Back to {mod.code}: {mod.shortTitle}
      </button>

      <div className="app-card p-6 sm:p-8">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="blue">{mod.code} · Chapter {chapter.number}</Badge>
          {mod.isSupplementary && <Badge variant="indigo">Supplementary</Badge>}
          <span className="ml-auto flex items-center gap-1 text-xs text-muted">
            <Clock className="h-3.5 w-3.5" /> {chapter.estimatedHours}h estimated
          </span>
        </div>
        <h1 className="mt-3 font-display text-2xl font-extrabold text-primary">{chapter.title}</h1>
        <p className="mt-2 text-sm text-secondary leading-relaxed max-w-3xl">{chapter.description}</p>

        <div className="mt-5">
          <h3 className="text-xs font-bold uppercase tracking-wider text-muted mb-2">Topics Covered</h3>
          <div className="flex flex-wrap gap-2">
            {chapter.topicsCovered.map((topic) => (
              <span key={topic} className="rounded-lg border border-subtle bg-surface-muted px-3 py-1 text-xs font-medium text-primary">
                {topic}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="space-y-3">
        <h2 className="font-display text-lg font-bold text-primary flex items-center gap-2">
          <BookOpen className="h-5 w-5 text-blue-600" /> Lessons in This Chapter
        </h2>
        {chapter.lessons.map((l) => {
          const theoryDone = state.completedTheoryLessonIds.includes(l.id);
          const practicalDone = state.completedPracticalLessonIds.includes(l.id);
          return (
            <div
              key={l.id}
              onClick={() => navigate(`/lessons/${l.id}`)}
              className="app-card cursor-pointer p-5 transition hover:border-blue-400"
            >
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="amber">25% Theory {theoryDone ? '✓' : ''}</Badge>
                    <Badge variant="emerald">75% Practical {practicalDone ? '✓' : ''}</Badge>
                    <span className="text-xs text-muted">{l.durationMinutes} min</span>
                  </div>
                  <h3 className="mt-2 font-display text-base font-bold text-primary">{l.title}</h3>
                  <p className="mt-1 text-xs text-secondary line-clamp-2">{l.sections.introduction}</p>
                </div>
                <button className="shrink-0 inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white">
                  Open Lesson <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
              <div className="mt-3 flex flex-wrap gap-3 text-xs text-muted">
                <span className="flex items-center gap-1"><CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" /> 21 structured sections</span>
                <span className="flex items-center gap-1"><ClipboardCheck className="h-3.5 w-3.5 text-blue-500" /> {l.qaItems.length} Q&A practice cards</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
