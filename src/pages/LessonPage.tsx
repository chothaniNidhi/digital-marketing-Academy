import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Award,
  Bookmark,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Eye,
  EyeOff,
  HelpCircle,
  Lightbulb,
  NotebookPen,
  Printer,
  RefreshCw,
  Star,
  Wrench,
} from 'lucide-react';
import { getAllLessons, getLessonById } from '../data/curriculum';
import { useLMS } from '../context/LMSContext';
import { Badge } from '../components/Badge';

export const LessonPage: React.FC = () => {
  const { lessonId } = useParams();
  const navigate = useNavigate();
  const {
    state,
    setLastVisitedLesson,
    toggleTheoryComplete,
    togglePracticalComplete,
    toggleLessonComplete,
    toggleBookmarkLesson,
    toggleBookmarkTerm,
    toggleSavedQuestion,
    toggleRevisionQuestion,
    addPersonalNote,
  } = useLMS();

  const [revealedQA, setRevealedQA] = useState<Record<string, boolean>>({});
  const [qaFilter, setQaFilter] = useState<string>('all');
  const [noteDraft, setNoteDraft] = useState('');
  const [noteSavedToast, setNoteSavedToast] = useState(false);

  const found = lessonId ? getLessonById(lessonId) : undefined;
  const allLessons = useMemo(() => getAllLessons(), []);
  const currentIdx = allLessons.findIndex((l) => l.id === lessonId);
  const prevLesson = currentIdx > 0 ? allLessons[currentIdx - 1] : undefined;
  const nextLesson = currentIdx >= 0 && currentIdx < allLessons.length - 1 ? allLessons[currentIdx + 1] : undefined;

  useEffect(() => {
    if (found) {
      setLastVisitedLesson(found.lesson.id);
      setRevealedQA({});
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [lessonId]);

  if (!found) {
    return (
      <div className="app-card p-8 text-center">
        <h2 className="font-display text-lg font-bold text-primary">Lesson not found</h2>
        <button onClick={() => navigate('/modules')} className="mt-4 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white">
          Browse Curriculum
        </button>
      </div>
    );
  }

  const { lesson, module: mod } = found;
  const s = lesson.sections;
  const theoryDone = state.completedTheoryLessonIds.includes(lesson.id);
  const practicalDone = state.completedPracticalLessonIds.includes(lesson.id);
  const lessonDone = state.completedLessonIds.includes(lesson.id);
  const isBookmarked = state.bookmarkedLessonIds.includes(lesson.id);

  const filteredQA =
    qaFilter === 'all' ? lesson.qaItems : lesson.qaItems.filter((q) => q.category === qaFilter);

  const handleSaveQuickNote = () => {
    if (!noteDraft.trim()) return;
    addPersonalNote({
      lessonId: lesson.id,
      moduleId: mod.id,
      title: `Notes: ${lesson.title}`,
      content: noteDraft.trim(),
      tags: [mod.shortTitle, lesson.level],
      highlightedTerms: [],
    });
    setNoteDraft('');
    setNoteSavedToast(true);
    setTimeout(() => setNoteSavedToast(false), 2500);
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Top Action Bar */}
      <div className="no-print flex flex-wrap items-center justify-between gap-3">
        <button
          onClick={() => navigate(`/modules/${mod.id}`)}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-secondary hover:text-primary"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> {mod.code}: {mod.shortTitle}
        </button>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => toggleBookmarkLesson(lesson.id)}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
              isBookmarked
                ? 'border-amber-400 bg-amber-500/12 text-amber-700 dark:text-amber-300'
                : 'border-subtle bg-surface text-secondary hover:text-primary'
            }`}
          >
            <Bookmark className={`h-3.5 w-3.5 ${isBookmarked ? 'fill-current' : ''}`} />
            {isBookmarked ? 'Bookmarked' : 'Bookmark'}
          </button>
          <button
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 rounded-lg border border-subtle bg-surface px-3 py-1.5 text-xs font-semibold text-secondary hover:text-primary"
          >
            <Printer className="h-3.5 w-3.5" /> Print / Save PDF
          </button>
          <button
            onClick={() => toggleLessonComplete(lesson.id)}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
              lessonDone
                ? 'bg-emerald-600 text-white'
                : 'bg-blue-600 text-white hover:bg-blue-700'
            }`}
          >
            <CheckCircle2 className="h-3.5 w-3.5" />
            {lessonDone ? 'Lesson Completed' : 'Mark Lesson Complete'}
          </button>
        </div>
      </div>

      {/* Lesson Hero */}
      <header className="app-card p-6 sm:p-8 border-t-4" style={{ borderTopColor: mod.accentColor }}>
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="navy">{mod.code}</Badge>
          <Badge variant={lesson.level === 'beginner' ? 'emerald' : lesson.level === 'intermediate' ? 'blue' : 'amber'}>
            {lesson.level}
          </Badge>
          <Badge variant="amber">25% Theory</Badge>
          <Badge variant="emerald">75% Practical</Badge>
          {lesson.isSupplementary && <Badge variant="indigo">Supplementary</Badge>}
          <span className="ml-auto text-xs font-semibold text-muted">{lesson.durationMinutes} min</span>
        </div>

        <h1 className="mt-3 font-display text-2xl sm:text-3xl font-extrabold text-primary">{lesson.title}</h1>
        <p className="mt-2.5 text-sm text-secondary leading-relaxed">{s.introduction}</p>

        {/* Explicit Separate Progress Controls */}
        <div className="no-print mt-5 flex flex-wrap gap-3 pt-4 border-t border-subtle">
          <button
            onClick={() => toggleTheoryComplete(lesson.id)}
            className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold transition ${
              theoryDone
                ? 'border-amber-500 bg-amber-500/15 text-amber-800 dark:text-amber-200'
                : 'border-subtle bg-surface-muted text-secondary hover:border-amber-400'
            }`}
          >
            <BookOpen className="h-3.5 w-3.5" />
            {theoryDone ? '✓ Theory Read (25%)' : 'Mark Theory Read (25%)'}
          </button>
          <button
            onClick={() => togglePracticalComplete(lesson.id)}
            className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold transition ${
              practicalDone
                ? 'border-emerald-500 bg-emerald-500/15 text-emerald-800 dark:text-emerald-200'
                : 'border-subtle bg-surface-muted text-secondary hover:border-emerald-400'
            }`}
          >
            <Wrench className="h-3.5 w-3.5" />
            {practicalDone ? '✓ Practical Completed (75%)' : 'Mark Practical Done (75%)'}
          </button>
        </div>
      </header>

      {/* THEORY SECTION BLOCK */}
      <div className="flex items-center gap-2 px-1">
        <span className="h-2.5 w-2.5 rounded-full bg-amber-500" />
        <span className="text-xs font-bold uppercase tracking-widest text-amber-700 dark:text-amber-400">
          Part A · Theory & Conceptual Foundation (25%)
        </span>
      </div>

      {/* 2. Learning Objectives & 3. Meaning */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <section className="app-card p-6">
          <h2 className="font-display text-base font-bold text-primary">2. Learning Objectives</h2>
          <ul className="mt-3 space-y-2 text-sm text-secondary">
            {s.learningObjectives.map((obj, i) => (
              <li key={i} className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 text-blue-600 shrink-0 mt-0.5" />
                <span>{obj}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="app-card p-6 border-l-4 border-l-amber-500">
          <h2 className="font-display text-base font-bold text-primary">3. Meaning & Definition</h2>
          <p className="mt-3 text-sm leading-relaxed text-secondary">{s.meaningAndDefinition}</p>
          {lesson.studyNotes.quickFormulas && lesson.studyNotes.quickFormulas.length > 0 && (
            <div className="mt-4 space-y-2">
              <div className="text-xs font-bold uppercase text-muted">Key Formulas</div>
              {lesson.studyNotes.quickFormulas.map((f) => (
                <div key={f.name} className="rounded-lg bg-surface-muted border border-subtle p-2.5">
                  <div className="text-xs font-bold text-primary">{f.name}</div>
                  <code className="block mt-0.5 text-xs font-mono text-blue-600 dark:text-sky-400">{f.formula}</code>
                  <div className="mt-0.5 text-[11px] text-muted">{f.note}</div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>

      {/* 4. Detailed Explanation */}
      <section className="app-card p-6">
        <h2 className="font-display text-base font-bold text-primary">4. Detailed Explanation</h2>
        <div className="mt-3 space-y-3 text-sm leading-relaxed text-secondary">
          {s.detailedExplanation.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      </section>

      {/* 5. Important Terminology */}
      <section className="app-card p-6">
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-display text-base font-bold text-primary">5. Important Terminology</h2>
          <span className="text-[11px] text-muted">Click the star to save terms to your Revision Centre</span>
        </div>
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {s.importantTerminology.map((t) => {
            const saved = state.bookmarkedTerms.includes(t.term);
            return (
              <div key={t.term} className="rounded-xl border border-subtle bg-surface-muted p-3.5">
                <div className="flex items-start justify-between gap-2">
                  <span className="text-sm font-bold text-primary">{t.term}</span>
                  <button
                    onClick={() => toggleBookmarkTerm(t.term)}
                    className={`no-print p-1 rounded ${saved ? 'text-amber-500' : 'text-muted hover:text-amber-500'}`}
                    title={saved ? 'Remove term bookmark' : 'Highlight & save term'}
                  >
                    <Star className={`h-3.5 w-3.5 ${saved ? 'fill-current' : ''}`} />
                  </button>
                </div>
                <p className="mt-1 text-xs text-secondary leading-relaxed">{t.definition}</p>
                {t.example && <p className="mt-1.5 text-[11px] text-blue-700 dark:text-sky-300 italic">Example: {t.example}</p>}
              </div>
            );
          })}
        </div>
      </section>

      {/* 6. How It Works & 7. Why Businesses Use It */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <section className="app-card p-6">
          <h2 className="font-display text-base font-bold text-primary">6. How It Works</h2>
          <ol className="mt-3 space-y-2.5 text-sm text-secondary list-decimal list-inside">
            {s.howItWorks.map((step, i) => (
              <li key={i} className="leading-relaxed">{step}</li>
            ))}
          </ol>
        </section>

        <section className="app-card p-6">
          <h2 className="font-display text-base font-bold text-primary">7. Why Businesses Use It</h2>
          <ul className="mt-3 space-y-2 text-sm text-secondary">
            {s.whyBusinessesUseIt.map((item, i) => (
              <li key={i} className="flex items-start gap-2">
                <Lightbulb className="h-4 w-4 text-amber-500 shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* 8. Types & Categories */}
      <section className="app-card p-6">
        <h2 className="font-display text-base font-bold text-primary mb-3">8. Types and Categories</h2>
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
          {s.typesAndCategories.map((c) => (
            <div key={c.name} className="rounded-xl border border-subtle bg-surface-muted p-4">
              <div className="text-sm font-bold text-primary">{c.name}</div>
              <p className="mt-1 text-xs text-secondary leading-relaxed">{c.description}</p>
              <div className="mt-2 text-[11px] font-medium text-blue-700 dark:text-sky-300">Example: {c.example}</div>
            </div>
          ))}
        </div>
      </section>

      {/* 9. Real-World Examples & 10. Professional Use Cases */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <section className="app-card p-6 lg:col-span-2">
          <h2 className="font-display text-base font-bold text-primary mb-3">9. Real-World Examples & Scenarios</h2>
          <div className="space-y-3">
            {s.realWorldExamples.map((ex, i) => (
              <div key={i} className="rounded-xl border border-subtle bg-surface-muted p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-bold text-primary">{ex.brandOrScenario}</span>
                  {ex.isSimulated && <Badge variant="amber">Illustrative / Simulated</Badge>}
                </div>
                <p className="mt-1 text-xs text-secondary">{ex.context}</p>
                <p className="mt-1.5 text-xs font-medium text-emerald-700 dark:text-emerald-300">Outcome / Lesson: {ex.outcome}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="app-card p-6">
          <h2 className="font-display text-base font-bold text-primary mb-3">10. Professional Use Cases</h2>
          <ul className="space-y-2 text-xs text-secondary">
            {s.professionalUseCases.map((u, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-blue-600 shrink-0" />
                <span>{u}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* PRACTICAL SECTION BLOCK */}
      <div className="flex items-center gap-2 px-1 pt-2">
        <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
        <span className="text-xs font-bold uppercase tracking-widest text-emerald-700 dark:text-emerald-400">
          Part B · Tools, Tutorials, Demonstrations & Hands-On Practice (75%)
        </span>
      </div>

      {/* 11. Tools Required */}
      <section className="app-card p-6">
        <h2 className="font-display text-base font-bold text-primary mb-3">11. Tools Required (Free vs Paid Transparency)</h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {s.toolsRequired.map((tool) => (
            <div key={tool.name} className="rounded-xl border border-subtle bg-surface-muted p-3.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-bold text-primary">{tool.name}</span>
                <Badge variant={tool.cost === 'Free' ? 'emerald' : tool.cost === 'Freemium' ? 'amber' : 'rose'}>
                  {tool.cost}
                </Badge>
              </div>
              <p className="mt-1 text-xs text-secondary">{tool.purpose}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 12. Step-by-Step Tool Tutorials */}
      <section className="app-card p-6">
        <h2 className="font-display text-base font-bold text-primary mb-4">12. Step-by-Step Tool Tutorials</h2>
        <div className="space-y-4">
          {s.stepByStepToolTutorials.map((tut, idx) => (
            <div key={idx} className="rounded-xl border border-subtle bg-surface-muted p-4">
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span className="text-sm font-bold text-primary">{tut.toolName}</span>
                <Badge variant={tut.costType === 'Free' ? 'emerald' : tut.costType === 'Freemium' ? 'amber' : 'rose'}>
                  {tut.costType}
                </Badge>
                {tut.requiresLiveAccount && <Badge variant="sky">Requires free account or live site</Badge>}
              </div>
              <ol className="space-y-1.5 text-xs text-secondary list-decimal list-inside">
                {tut.steps.map((st, i) => (
                  <li key={i} className="leading-relaxed">{st}</li>
                ))}
              </ol>
              {tut.outputPreview && (
                <pre className="mt-3 overflow-x-auto rounded-lg bg-[#0a1628] p-3 text-[11px] font-mono text-sky-200 whitespace-pre-wrap">
                  {tut.outputPreview}
                </pre>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* 13. Practical Demonstration */}
      <section className="app-card p-6 border-l-4 border-l-emerald-500">
        <Badge variant="emerald">13. Practical Demonstration</Badge>
        <h2 className="mt-2 font-display text-lg font-bold text-primary">{s.practicalDemonstration.title}</h2>
        <p className="mt-1.5 text-xs text-secondary">{s.practicalDemonstration.scenario}</p>
        <ol className="mt-3 space-y-2 text-sm text-secondary list-decimal list-inside">
          {s.practicalDemonstration.steps.map((step, i) => (
            <li key={i}>{step}</li>
          ))}
        </ol>
        <div className="mt-4">
          <div className="text-xs font-bold uppercase text-muted mb-1">Sample Demonstrated Output</div>
          <pre className="overflow-x-auto rounded-xl bg-[#0a1628] p-4 text-xs font-mono text-emerald-300 whitespace-pre-wrap">
            {s.practicalDemonstration.sampleOutput}
          </pre>
        </div>
        {s.practicalDemonstration.note && (
          <p className="mt-2 text-[11px] text-amber-700 dark:text-amber-300 italic">{s.practicalDemonstration.note}</p>
        )}
      </section>

      {/* 14. Hands-on Assignment & 15. Expected Output */}
      <section className="app-card p-6 bg-blue-500/5 border-blue-400/40">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Badge variant="blue">14. Hands-On Assignment</Badge>
          <span className="text-xs font-semibold text-muted">{s.handsOnAssignment.estimatedMinutes} min practical work</span>
        </div>
        <h2 className="mt-2 font-display text-lg font-bold text-primary">{s.handsOnAssignment.title}</h2>
        <ol className="mt-3 space-y-2 text-sm text-secondary list-decimal list-inside">
          {s.handsOnAssignment.instructions.map((inst, i) => (
            <li key={i}>{inst}</li>
          ))}
        </ol>
        <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
          <div className="rounded-xl bg-surface border border-subtle p-3.5">
            <div className="text-xs font-bold text-primary">Deliverable</div>
            <p className="mt-1 text-xs text-secondary">{s.handsOnAssignment.deliverable}</p>
          </div>
          <div className="rounded-xl bg-surface border border-subtle p-3.5">
            <div className="text-xs font-bold text-primary">15. Expected Practical Output</div>
            <p className="mt-1 text-xs text-secondary">{s.expectedPracticalOutput}</p>
          </div>
        </div>
        <div className="no-print mt-4 flex flex-wrap gap-2">
          <button
            onClick={() => navigate('/workspace')}
            className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-700"
          >
            <ClipboardCheck className="h-3.5 w-3.5" /> Record Work in Practical Workspace
          </button>
          <button
            onClick={() => togglePracticalComplete(lesson.id)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-subtle bg-surface px-4 py-2 text-xs font-semibold text-primary hover:border-emerald-500"
          >
            {practicalDone ? '✓ Practical Marked Done' : 'Mark Practical Complete'}
          </button>
        </div>
      </section>

      {/* 16. Common Mistakes & 17. Best Practices */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <section className="app-card p-6 border-l-4 border-l-rose-500">
          <h2 className="font-display text-base font-bold text-primary flex items-center gap-2">
            <AlertTriangle className="h-4 w-4 text-rose-500" /> 16. Common Mistakes
          </h2>
          <ul className="mt-3 space-y-2 text-xs text-secondary">
            {s.commonMistakes.map((m, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="text-rose-500 font-bold">✕</span>
                <span>{m}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="app-card p-6 border-l-4 border-l-emerald-500">
          <h2 className="font-display text-base font-bold text-primary flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-emerald-500" /> 17. Best Practices
          </h2>
          <ul className="mt-3 space-y-2 text-xs text-secondary">
            {s.bestPractices.map((b, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="text-emerald-600 font-bold">✓</span>
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* 18. Interview Questions & 19. FAQs */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <section className="app-card p-6">
          <h2 className="font-display text-base font-bold text-primary mb-3">18. Interview Questions</h2>
          <div className="space-y-3">
            {s.interviewQuestions.map((iv, i) => (
              <details key={i} className="rounded-xl border border-subtle bg-surface-muted p-3.5 group">
                <summary className="cursor-pointer text-xs font-bold text-primary list-none flex items-center justify-between">
                  <span>{iv.question}</span>
                  <span className="text-blue-600 text-[10px] ml-2">Toggle</span>
                </summary>
                <p className="mt-2 text-xs text-secondary leading-relaxed border-t border-subtle pt-2">{iv.sampleAnswer}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="app-card p-6">
          <h2 className="font-display text-base font-bold text-primary mb-3">19. Frequently Asked Questions</h2>
          <div className="space-y-3">
            {s.faqs.map((faq, i) => (
              <div key={i} className="rounded-xl border border-subtle bg-surface-muted p-3.5">
                <div className="text-xs font-bold text-primary">{faq.question}</div>
                <p className="mt-1 text-xs text-secondary leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* 20. Lesson Summary */}
      <section className="app-card p-6 bg-gradient-to-r from-[#0a1628] to-[#162d55] text-white border-[#1f3a6d]">
        <h2 className="font-display text-base font-bold">20. Lesson Summary</h2>
        <p className="mt-2 text-sm text-slate-200 leading-relaxed">{s.lessonSummary}</p>
      </section>

      {/* 21. Knowledge Assessment + Interactive 6-Category Q&A */}
      <section className="app-card p-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-display text-lg font-bold text-primary flex items-center gap-2">
              <HelpCircle className="h-5 w-5 text-blue-600" /> 21. Knowledge Assessment & Lesson Q&A
            </h2>
            <p className="text-xs text-secondary mt-0.5">{s.knowledgeAssessmentIntro}</p>
          </div>
          <button
            onClick={() => navigate(`/quizzes?module=${mod.id}`)}
            className="no-print shrink-0 inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-700"
          >
            <Award className="h-3.5 w-3.5" /> Open Module Quiz
          </button>
        </div>

        <div className="no-print mt-4 flex flex-wrap gap-1.5">
          {['all', 'basic', 'intermediate', 'advanced', 'scenario', 'interview', 'faq'].map((cat) => (
            <button
              key={cat}
              onClick={() => setQaFilter(cat)}
              className={`rounded-full px-3 py-1 text-xs font-medium capitalize transition ${
                qaFilter === cat
                  ? 'bg-blue-600 text-white'
                  : 'border border-subtle bg-surface-muted text-secondary hover:text-primary'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="mt-4 space-y-3">
          {filteredQA.map((q) => {
            const shown = !!revealedQA[q.id];
            const isSaved = state.savedQuestionIds.includes(q.id);
            const isRev = state.revisionQuestionIds.includes(q.id);
            return (
              <div key={q.id} className="rounded-xl border border-subtle bg-surface-muted p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    <Badge variant="blue" className="uppercase">{q.category}</Badge>
                    <Badge variant={q.difficulty === 'beginner' ? 'emerald' : q.difficulty === 'intermediate' ? 'amber' : 'rose'}>
                      {q.difficulty}
                    </Badge>
                  </div>
                  <div className="no-print flex items-center gap-2">
                    <button
                      onClick={() => toggleRevisionQuestion(q.id)}
                      className={`inline-flex items-center gap-1 rounded px-2 py-1 text-[11px] font-medium ${
                        isRev ? 'bg-amber-500/20 text-amber-700 dark:text-amber-300' : 'text-muted hover:text-primary'
                      }`}
                    >
                      <RefreshCw className="h-3 w-3" /> {isRev ? 'Marked for Revision' : 'Revise'}
                    </button>
                    <button
                      onClick={() => toggleSavedQuestion(q.id)}
                      className={`inline-flex items-center gap-1 rounded px-2 py-1 text-[11px] font-medium ${
                        isSaved ? 'bg-blue-500/20 text-blue-700 dark:text-blue-300' : 'text-muted hover:text-primary'
                      }`}
                    >
                      <Bookmark className="h-3 w-3" /> {isSaved ? 'Saved' : 'Save'}
                    </button>
                  </div>
                </div>

                <p className="mt-2.5 text-sm font-semibold text-primary">{q.question}</p>

                <button
                  onClick={() => setRevealedQA((prev) => ({ ...prev, [q.id]: !prev[q.id] }))}
                  className="no-print mt-3 inline-flex items-center gap-1.5 rounded-lg border border-subtle bg-surface px-3 py-1.5 text-xs font-semibold text-blue-600 hover:border-blue-400"
                >
                  {shown ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                  {shown ? 'Hide Answer' : 'Show Answer'}
                </button>

                {shown && (
                  <div className="mt-3 space-y-2 rounded-lg border border-emerald-500/30 bg-emerald-500/8 p-3.5 text-xs">
                    <div><strong className="text-emerald-800 dark:text-emerald-300">Answer:</strong> <span className="text-primary">{q.answer}</span></div>
                    <div><strong className="text-primary">Explanation:</strong> <span className="text-secondary">{q.explanation}</span></div>
                    <div><strong className="text-primary">Real-World Example:</strong> <span className="text-secondary">{q.realWorldExample}</span></div>
                    <div><strong className="text-primary">Why It Is Correct:</strong> <span className="text-secondary">{q.whyCorrect}</span></div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Quick Personal Note Box */}
      <section className="no-print app-card p-6">
        <h3 className="font-display text-sm font-bold text-primary flex items-center gap-2">
          <NotebookPen className="h-4 w-4 text-blue-600" /> Save a Personal Note for This Lesson
        </h3>
        <textarea
          value={noteDraft}
          onChange={(e) => setNoteDraft(e.target.value)}
          rows={3}
          placeholder="Write your takeaway, client idea, formula reminder, or doubt to ask later..."
          className="mt-3 w-full rounded-xl border border-subtle bg-surface-muted p-3 text-sm text-primary outline-none focus:border-blue-500"
        />
        <div className="mt-2.5 flex items-center gap-3">
          <button
            onClick={handleSaveQuickNote}
            className="rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-700"
          >
            Save Note
          </button>
          {noteSavedToast && <span className="text-xs font-semibold text-emerald-600">✓ Saved to Personal Notes!</span>}
        </div>
      </section>

      {/* Previous / Next Lesson Footer */}
      <nav className="no-print flex flex-col gap-3 sm:flex-row sm:justify-between pt-2">
        {prevLesson ? (
          <button
            onClick={() => navigate(`/lessons/${prevLesson.id}`)}
            className="app-card flex items-center gap-3 px-4 py-3 text-left hover:border-blue-400 transition sm:max-w-xs"
          >
            <ArrowLeft className="h-4 w-4 text-blue-600 shrink-0" />
            <div className="min-w-0">
              <div className="text-[10px] uppercase font-bold text-muted">Previous Lesson</div>
              <div className="truncate text-xs font-semibold text-primary">{prevLesson.title}</div>
            </div>
          </button>
        ) : <div />}

        {nextLesson && (
          <button
            onClick={() => navigate(`/lessons/${nextLesson.id}`)}
            className="app-card flex items-center justify-end gap-3 px-4 py-3 text-right hover:border-blue-400 transition sm:max-w-xs ml-auto"
          >
            <div className="min-w-0">
              <div className="text-[10px] uppercase font-bold text-muted">Next Lesson</div>
              <div className="truncate text-xs font-semibold text-primary">{nextLesson.title}</div>
            </div>
            <ArrowRight className="h-4 w-4 text-blue-600 shrink-0" />
          </button>
        )}
      </nav>
    </div>
  );
};
