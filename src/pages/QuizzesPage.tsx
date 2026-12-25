import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Award, CheckCircle2, Clock, History, Play, RefreshCw, XCircle } from 'lucide-react';
import { QUIZ_BANK } from '../data/quizBank';
import { CORE_MODULES } from '../data/curriculum';
import { useLMS } from '../context/LMSContext';
import { DifficultyLevel, QuizAttempt, QuizQuestion } from '../types/lms';
import { Badge } from '../components/Badge';

type AnswerValue = string | string[] | boolean | Record<string, string>;

function gradeQuestion(q: QuizQuestion, ans: AnswerValue | undefined): boolean {
  if (ans === undefined || ans === null) return false;
  switch (q.type) {
    case 'mcq':
    case 'scenario':
    case 'case_study':
      return typeof ans === 'string' && Boolean(q.correctOptionIds?.includes(ans));
    case 'multi_select': {
      if (!Array.isArray(ans) || !q.correctOptionIds) return false;
      const a = [...ans].sort();
      const b = [...q.correctOptionIds].sort();
      return a.length === b.length && a.every((v, i) => v === b[i]);
    }
    case 'true_false':
      return typeof ans === 'boolean' && ans === q.correctBoolean;
    case 'fill_blank': {
      if (typeof ans !== 'string' || !q.correctText) return false;
      const normalized = ans.trim().toLowerCase();
      const accepted = q.correctText.split('|').map((s) => s.trim().toLowerCase());
      return accepted.some((acc) => normalized === acc || normalized.includes(acc));
    }
    case 'match': {
      if (typeof ans !== 'object' || Array.isArray(ans) || !q.matchPairs) return false;
      return q.matchPairs.every((pair) => (ans as Record<string, string>)[pair.left] === pair.right);
    }
    default:
      return false;
  }
}

export const QuizzesPage: React.FC = () => {
  const { state, recordQuizAttempt } = useLMS();
  const [searchParams] = useSearchParams();

  const [scope, setScope] = useState<'module' | 'chapter' | 'custom' | 'final_exam'>(
    searchParams.get('module') ? 'module' : 'custom'
  );
  const [moduleId, setModuleId] = useState<string>(searchParams.get('module') ?? 'mod-1');
  const [chapterId, setChapterId] = useState<string>('');
  const [difficulty, setDifficulty] = useState<'all' | DifficultyLevel>('all');
  const [durationMins, setDurationMins] = useState<number>(15);

  const [activeQuiz, setActiveQuiz] = useState<{
    title: string;
    questions: QuizQuestion[];
    startedAt: number;
    secondsLeft: number;
  } | null>(null);
  const [answers, setAnswers] = useState<Record<string, AnswerValue>>({});
  const [submittedAttempt, setSubmittedAttempt] = useState<QuizAttempt | null>(null);
  const [reviewQuestions, setReviewQuestions] = useState<QuizQuestion[]>([]);

  const selectedMod = CORE_MODULES.find((m) => m.id === moduleId);

  const candidateCount = useMemo(() => {
    return QUIZ_BANK.filter((q) => {
      if (scope === 'module' && q.moduleId !== moduleId) return false;
      if (scope === 'chapter' && q.chapterId !== chapterId && q.moduleId !== moduleId) return false;
      if (difficulty !== 'all' && q.difficulty !== difficulty) return false;
      return true;
    }).length;
  }, [scope, moduleId, chapterId, difficulty]);

  useEffect(() => {
    if (!activeQuiz) return;
    const id = window.setInterval(() => {
      setActiveQuiz((prev) => {
        if (!prev) return null;
        if (prev.secondsLeft <= 1) {
          handleSubmitQuiz(prev, answers);
          return null;
        }
        return { ...prev, secondsLeft: prev.secondsLeft - 1 };
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [activeQuiz?.startedAt, answers]);

  const startQuiz = () => {
    let pool = QUIZ_BANK.filter((q) => {
      if (scope === 'module' && q.moduleId !== moduleId) return false;
      if (scope === 'chapter') {
        if (q.moduleId !== moduleId) return false;
        if (chapterId && q.chapterId && q.chapterId !== chapterId) return false;
      }
      if (difficulty !== 'all' && q.difficulty !== difficulty) return false;
      return true;
    });
    if (scope === 'final_exam') {
      const finals = QUIZ_BANK.filter((q) => q.id.startsWith('q-final-'));
      const rest = QUIZ_BANK.filter((q) => !q.id.startsWith('q-final-'));
      pool = [...finals, ...rest].slice(0, 25);
    }
    if (pool.length === 0) {
      pool = QUIZ_BANK.filter((q) => q.moduleId === moduleId);
    }
    const questions = scope === 'custom' ? pool.slice(0, 12) : pool;
    const title =
      scope === 'final_exam'
        ? 'Final Comprehensive Examination'
        : scope === 'module'
        ? `${selectedMod?.code ?? 'Module'} Assessment`
        : scope === 'chapter'
        ? `${selectedMod?.code ?? 'Module'} Chapter Quiz`
        : `Custom Practice Quiz (${difficulty})`;

    setSubmittedAttempt(null);
    setReviewQuestions([]);
    setAnswers({});
    setActiveQuiz({
      title,
      questions,
      startedAt: Date.now(),
      secondsLeft: durationMins * 60,
    });
  };

  const handleSubmitQuiz = (
    quizObj: NonNullable<typeof activeQuiz>,
    currentAnswers: Record<string, AnswerValue>
  ) => {
    let correctCount = 0;
    let earnedPoints = 0;
    let totalPoints = 0;
    const weakSet = new Set<string>();

    quizObj.questions.forEach((q) => {
      totalPoints += q.points;
      const ok = gradeQuestion(q, currentAnswers[q.id]);
      if (ok) {
        correctCount++;
        earnedPoints += q.points;
      } else {
        weakSet.add(q.topicTag);
      }
    });

    const attempt: QuizAttempt = {
      id: `qa-${Date.now()}`,
      title: quizObj.title,
      scope,
      moduleId: scope === 'module' || scope === 'chapter' ? moduleId : undefined,
      chapterId: scope === 'chapter' ? chapterId : undefined,
      difficulty,
      startedAt: new Date(quizObj.startedAt).toISOString(),
      completedAt: new Date().toISOString(),
      durationSeconds: Math.round((Date.now() - quizObj.startedAt) / 1000),
      totalQuestions: quizObj.questions.length,
      correctCount,
      scorePercent: totalPoints ? Math.round((earnedPoints / totalPoints) * 100) : 0,
      earnedPoints,
      totalPoints,
      answers: currentAnswers,
      weakTopics: Array.from(weakSet),
    };
    recordQuizAttempt(attempt);
    setReviewQuestions(quizObj.questions);
    setSubmittedAttempt(attempt);
    setActiveQuiz(null);
  };

  const formatTimer = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-2 text-blue-600 text-xs font-bold uppercase tracking-wider">
          <Award className="h-4 w-4" /> Evidence-Based Assessments
        </div>
        <h1 className="mt-1 font-display text-2xl font-extrabold text-primary">Quizzes & Examinations</h1>
        <p className="mt-1 text-sm text-secondary">
          Supports all 7 assessment formats: MCQ, Multi-Select, True/False, Fill in the Blank, Match the Following, Scenarios, and Case Studies.
        </p>
      </div>

      {/* Active Quiz Runner */}
      {activeQuiz && (
        <div className="space-y-5">
          <div className="sticky top-16 z-20 app-card p-4 flex flex-wrap items-center justify-between gap-3 shadow-md">
            <div>
              <div className="font-display text-base font-bold text-primary">{activeQuiz.title}</div>
              <div className="text-xs text-muted">
                Answered {Object.keys(answers).length} / {activeQuiz.questions.length}
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 font-mono text-sm font-bold ${
                activeQuiz.secondsLeft < 60 ? 'bg-rose-500/15 text-rose-600' : 'bg-surface-muted text-primary border border-subtle'
              }`}>
                <Clock className="h-4 w-4" /> {formatTimer(activeQuiz.secondsLeft)}
              </div>
              <button
                onClick={() => handleSubmitQuiz(activeQuiz, answers)}
                className="rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-700"
              >
                Submit Assessment
              </button>
            </div>
          </div>

          {activeQuiz.questions.map((q, idx) => {
            const val = answers[q.id];
            const rightOptions = q.matchPairs ? q.matchPairs.map((p) => p.right).sort() : [];
            return (
              <div key={q.id} className="app-card p-6 space-y-3">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="navy">Q{idx + 1}</Badge>
                  <Badge variant="blue">{q.type.replace('_', ' ')}</Badge>
                  <Badge variant={q.difficulty === 'beginner' ? 'emerald' : q.difficulty === 'intermediate' ? 'amber' : 'rose'}>
                    {q.difficulty}
                  </Badge>
                  <span className="ml-auto text-xs text-muted">{q.points} pts · {q.topicTag}</span>
                </div>

                {q.scenarioContext && (
                  <div className="rounded-xl border border-blue-400/30 bg-blue-500/8 p-3.5 text-xs text-secondary">
                    <strong className="text-primary">Scenario / Case:</strong> {q.scenarioContext}
                  </div>
                )}

                <h3 className="text-sm font-bold text-primary">{q.question}</h3>

                {(q.type === 'mcq' || q.type === 'scenario' || q.type === 'case_study') && q.options && (
                  <div className="space-y-2">
                    {q.options.map((opt) => (
                      <label
                        key={opt.id}
                        className={`flex cursor-pointer items-center gap-2.5 rounded-xl border p-3 text-xs transition ${
                          val === opt.id ? 'border-blue-500 bg-blue-500/10' : 'border-subtle bg-surface-muted hover:border-blue-300'
                        }`}
                      >
                        <input
                          type="radio"
                          name={q.id}
                          checked={val === opt.id}
                          onChange={() => setAnswers((p) => ({ ...p, [q.id]: opt.id }))}
                          className="accent-blue-600"
                        />
                        <span className="text-primary">{opt.text}</span>
                      </label>
                    ))}
                  </div>
                )}

                {q.type === 'multi_select' && q.options && (
                  <div className="space-y-2">
                    <div className="text-[11px] text-muted">Select all correct options:</div>
                    {q.options.map((opt) => {
                      const arr = Array.isArray(val) ? val : [];
                      const checked = arr.includes(opt.id);
                      return (
                        <label
                          key={opt.id}
                          className={`flex cursor-pointer items-center gap-2.5 rounded-xl border p-3 text-xs transition ${
                            checked ? 'border-blue-500 bg-blue-500/10' : 'border-subtle bg-surface-muted'
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => {
                              const next = checked ? arr.filter((x) => x !== opt.id) : [...arr, opt.id];
                              setAnswers((p) => ({ ...p, [q.id]: next }));
                            }}
                            className="accent-blue-600"
                          />
                          <span className="text-primary">{opt.text}</span>
                        </label>
                      );
                    })}
                  </div>
                )}

                {q.type === 'true_false' && (
                  <div className="flex gap-3">
                    {[true, false].map((b) => (
                      <button
                        key={String(b)}
                        onClick={() => setAnswers((p) => ({ ...p, [q.id]: b }))}
                        className={`rounded-xl border px-5 py-2.5 text-xs font-semibold transition ${
                          val === b ? 'border-blue-500 bg-blue-600 text-white' : 'border-subtle bg-surface-muted text-primary'
                        }`}
                      >
                        {b ? 'True' : 'False'}
                      </button>
                    ))}
                  </div>
                )}

                {q.type === 'fill_blank' && (
                  <input
                    value={typeof val === 'string' ? val : ''}
                    onChange={(e) => setAnswers((p) => ({ ...p, [q.id]: e.target.value }))}
                    placeholder="Type your concise answer here..."
                    className="w-full max-w-md rounded-xl border border-subtle bg-surface-muted px-3.5 py-2.5 text-sm text-primary outline-none focus:border-blue-500"
                  />
                )}

                {q.type === 'match' && q.matchPairs && (
                  <div className="space-y-2.5">
                    {q.matchPairs.map((pair) => {
                      const mapVal = (val && typeof val === 'object' && !Array.isArray(val) ? val : {}) as Record<string, string>;
                      return (
                        <div key={pair.left} className="grid grid-cols-1 gap-2 sm:grid-cols-2 items-center rounded-xl border border-subtle bg-surface-muted p-3 text-xs">
                          <span className="font-semibold text-primary">{pair.left}</span>
                          <select
                            value={mapVal[pair.left] ?? ''}
                            onChange={(e) =>
                              setAnswers((p) => ({
                                ...p,
                                [q.id]: { ...mapVal, [pair.left]: e.target.value },
                              }))
                            }
                            className="rounded-lg border border-subtle bg-surface px-2.5 py-1.5 text-xs text-primary"
                          >
                            <option value="">Choose match...</option>
                            {rightOptions.map((ro) => (
                              <option key={ro} value={ro}>{ro}</option>
                            ))}
                          </select>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Results Breakdown */}
      {!activeQuiz && submittedAttempt && (
        <div className="space-y-5">
          <div className="app-card p-6 border-t-4 border-t-blue-600">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <Badge variant={submittedAttempt.scorePercent >= 75 ? 'emerald' : submittedAttempt.scorePercent >= 50 ? 'amber' : 'rose'}>
                  {submittedAttempt.scorePercent >= 75 ? 'Passed with Mastery' : submittedAttempt.scorePercent >= 50 ? 'Developing — Review Weak Topics' : 'Needs Focused Revision'}
                </Badge>
                <h2 className="mt-2 font-display text-2xl font-extrabold text-primary">{submittedAttempt.title}</h2>
                <p className="text-xs text-secondary mt-1">
                  {submittedAttempt.correctCount} / {submittedAttempt.totalQuestions} correct · {submittedAttempt.earnedPoints} / {submittedAttempt.totalPoints} points · {submittedAttempt.durationSeconds}s
                </p>
              </div>
              <div className="text-center rounded-2xl bg-[#0a1628] px-6 py-4 text-white">
                <div className="font-display text-3xl font-extrabold">{submittedAttempt.scorePercent}%</div>
                <div className="text-[11px] text-sky-300">Final Score</div>
              </div>
            </div>

            {submittedAttempt.weakTopics.length > 0 && (
              <div className="mt-4 rounded-xl border border-amber-400/40 bg-amber-500/10 p-3.5 text-xs">
                <strong className="text-amber-800 dark:text-amber-200 flex items-center gap-1.5">
                  <RefreshCw className="h-3.5 w-3.5" /> Recommended Revision Topics:
                </strong>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {submittedAttempt.weakTopics.map((t) => (
                    <Badge key={t} variant="amber">{t}</Badge>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="space-y-3">
            {reviewQuestions.map((q, idx) => {
              const ok = gradeQuestion(q, submittedAttempt.answers[q.id]);
              return (
                <div key={q.id} className={`app-card p-5 border-l-4 ${ok ? 'border-l-emerald-500' : 'border-l-rose-500'}`}>
                  <div className="flex items-center gap-2 text-xs font-bold">
                    {ok ? <CheckCircle2 className="h-4 w-4 text-emerald-500" /> : <XCircle className="h-4 w-4 text-rose-500" />}
                    <span className={ok ? 'text-emerald-700 dark:text-emerald-300' : 'text-rose-700 dark:text-rose-300'}>
                      Q{idx + 1}: {ok ? 'Correct' : 'Incorrect'} ({q.topicTag})
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm font-semibold text-primary">{q.question}</p>
                  <p className="mt-2 text-xs text-secondary leading-relaxed">
                    <strong className="text-primary">Explanation:</strong> {q.explanation}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Setup Builder */}
      {!activeQuiz && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="app-card p-6 lg:col-span-2 space-y-4">
            <h2 className="font-display text-lg font-bold text-primary">Configure Your Quiz or Exam</h2>

            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {[
                { id: 'custom', label: 'Custom Mix' },
                { id: 'module', label: 'Module Exam' },
                { id: 'chapter', label: 'Chapter Quiz' },
                { id: 'final_exam', label: 'Final Exam' },
              ].map((s) => (
                <button
                  key={s.id}
                  onClick={() => setScope(s.id as typeof scope)}
                  className={`rounded-xl border py-2.5 text-xs font-semibold transition ${
                    scope === s.id ? 'border-blue-600 bg-blue-600 text-white' : 'border-subtle bg-surface-muted text-secondary'
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>

            {(scope === 'module' || scope === 'chapter') && (
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold text-secondary">Module</label>
                  <select
                    value={moduleId}
                    onChange={(e) => {
                      setModuleId(e.target.value);
                      setChapterId('');
                    }}
                    className="mt-1 w-full rounded-xl border border-subtle bg-surface-muted px-3 py-2 text-xs text-primary"
                  >
                    {CORE_MODULES.map((m) => (
                      <option key={m.id} value={m.id}>{m.code}: {m.shortTitle}</option>
                    ))}
                  </select>
                </div>
                {scope === 'chapter' && selectedMod && (
                  <div>
                    <label className="text-xs font-semibold text-secondary">Chapter Focus</label>
                    <select
                      value={chapterId}
                      onChange={(e) => setChapterId(e.target.value)}
                      className="mt-1 w-full rounded-xl border border-subtle bg-surface-muted px-3 py-2 text-xs text-primary"
                    >
                      <option value="">All chapters in module</option>
                      {selectedMod.chapters.map((ch) => (
                        <option key={ch.id} value={ch.id}>Ch {ch.number}: {ch.title}</option>
                      ))}
                    </select>
                  </div>
                )}
              </div>
            )}

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label className="text-xs font-semibold text-secondary">Difficulty</label>
                <select
                  value={difficulty}
                  onChange={(e) => setDifficulty(e.target.value as 'all' | DifficultyLevel)}
                  className="mt-1 w-full rounded-xl border border-subtle bg-surface-muted px-3 py-2 text-xs text-primary"
                >
                  <option value="all">All Levels</option>
                  <option value="beginner">Beginner</option>
                  <option value="intermediate">Intermediate</option>
                  <option value="advanced">Advanced</option>
                </select>
              </div>
              <div>
                <label className="text-xs font-semibold text-secondary">Timer Duration (Minutes)</label>
                <select
                  value={durationMins}
                  onChange={(e) => setDurationMins(Number(e.target.value))}
                  className="mt-1 w-full rounded-xl border border-subtle bg-surface-muted px-3 py-2 text-xs text-primary"
                >
                  {[5, 10, 15, 20, 30, 45].map((m) => (
                    <option key={m} value={m}>{m} minutes</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <span className="text-xs text-muted">
                {scope === 'final_exam' ? '25 mixed questions' : `${candidateCount} matching questions in bank`} ({QUIZ_BANK.length} total verified)
              </span>
              <button
                onClick={startQuiz}
                className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
              >
                <Play className="h-4 w-4 fill-current" /> Launch Assessment
              </button>
            </div>
          </div>

          <div className="app-card p-6">
            <h2 className="font-display text-base font-bold text-primary flex items-center gap-2 mb-3">
              <History className="h-4 w-4 text-blue-600" /> Attempt History
            </h2>
            {state.quizAttempts.length === 0 ? (
              <p className="text-xs text-muted">Your past attempts, scores, and weak topics will appear here automatically.</p>
            ) : (
              <div className="space-y-2.5 max-h-80 overflow-y-auto pr-1">
                {state.quizAttempts.map((a) => (
                  <div key={a.id} className="rounded-xl border border-subtle bg-surface-muted p-3 text-xs">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-bold text-primary truncate">{a.title}</span>
                      <Badge variant={a.scorePercent >= 75 ? 'emerald' : a.scorePercent >= 50 ? 'amber' : 'rose'}>
                        {a.scorePercent}%
                      </Badge>
                    </div>
                    <div className="mt-1 text-[11px] text-muted">
                      {a.correctCount}/{a.totalQuestions} · {new Date(a.completedAt).toLocaleDateString()}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
