import React, { useMemo, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import {
  AlertTriangle,
  Briefcase,
  CheckCircle2,
  FolderKanban,
  Link2,
  Paperclip,
  Plus,
  Save,
  Trash2,
} from 'lucide-react';
import { getAllAssignments } from '../data/curriculum';
import { useLMS } from '../context/LMSContext';
import { Badge } from '../components/Badge';

export const WorkspacePage: React.FC = () => {
  const { state, saveAssignmentSubmission, addAssignmentToPortfolio } = useLMS();
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const allAssignments = useMemo(() => getAllAssignments(), []);
  const selectedId = searchParams.get('assignment') ?? allAssignments[0]?.id;
  const active = allAssignments.find((a) => a.id === selectedId) ?? allAssignments[0];

  const [newLink, setNewLink] = useState('');
  const [toast, setToast] = useState<string | null>(null);

  if (!active) {
    return <div className="app-card p-8 text-center text-muted">No assignments found.</div>;
  }

  const sub = state.assignmentSubmissions[active.id] ?? {
    assignmentId: active.id,
    status: 'not_started' as const,
    comments: '',
    externalLinks: [],
    attachments: [],
    checklistState: active.evaluationChecklist.map(() => false),
    draftText: '',
    updatedAt: new Date().toISOString(),
    addedToPortfolio: false,
    projectType: 'simulated' as const,
  };

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2600);
  };

  const handleChecklistToggle = (index: number) => {
    const next = active.evaluationChecklist.map((_, i) =>
      i === index ? !(sub.checklistState[i] ?? false) : Boolean(sub.checklistState[i])
    );
    saveAssignmentSubmission(active.id, {
      checklistState: next,
      status: sub.status === 'not_started' ? 'in_progress' : sub.status,
    });
  };

  const handleAddLink = () => {
    const url = newLink.trim();
    if (!url) return;
    if (!/^https?:\/\//i.test(url)) {
      showToast('Please enter a full URL starting with http:// or https://');
      return;
    }
    saveAssignmentSubmission(active.id, {
      externalLinks: [...sub.externalLinks, url],
      status: sub.status === 'not_started' ? 'in_progress' : sub.status,
    });
    setNewLink('');
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    files.forEach((file) => {
      if (file.size > 1_200_000) {
        saveAssignmentSubmission(active.id, {
          attachments: [...sub.attachments, { name: file.name, type: file.type || 'file', size: file.size }],
        });
        showToast(`Recorded filename "${file.name}" (files > 1.2MB are metadata-only in Local-First mode).`);
        return;
      }
      const reader = new FileReader();
      reader.onload = () => {
        saveAssignmentSubmission(active.id, {
          attachments: [
            ...sub.attachments,
            { name: file.name, type: file.type || 'file', size: file.size, dataUrl: reader.result as string },
          ],
          status: sub.status === 'not_started' ? 'in_progress' : sub.status,
        });
        showToast(`Attached "${file.name}"`);
      };
      reader.readAsDataURL(file);
    });
    e.target.value = '';
  };

  const handleAddToPortfolio = () => {
    addAssignmentToPortfolio(
      active.id,
      active.moduleId,
      active.title,
      sub.draftText || sub.comments || active.objective,
      active.requiredTools.map((t) => t.name)
    );
    showToast('Added project draft to Portfolio Builder!');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="flex items-center gap-2 text-emerald-600 text-xs font-bold uppercase tracking-wider">
            <FolderKanban className="h-4 w-4" /> Hands-On Execution Lab
          </div>
          <h1 className="mt-1 font-display text-2xl font-extrabold text-primary">Practical Project Workspace</h1>
          <p className="mt-1 text-sm text-secondary">
            Follow the 14-point assignment brief, save drafts, attach screenshots/links, check evaluation criteria, and send finished work to your portfolio.
          </p>
        </div>
        {toast && (
          <div className="rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white shadow-lg">
            {toast}
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Assignment Selector Sidebar */}
        <aside className="app-card p-3 lg:col-span-4 max-h-[75vh] overflow-y-auto space-y-1.5">
          <div className="px-2 py-1 text-xs font-bold uppercase tracking-wider text-muted">
            Select Assignment ({allAssignments.length})
          </div>
          {allAssignments.map((a) => {
            const s = state.assignmentSubmissions[a.id]?.status ?? 'not_started';
            const isActive = a.id === active.id;
            return (
              <button
                key={a.id}
                onClick={() => setSearchParams({ assignment: a.id })}
                className={`w-full rounded-xl p-3 text-left transition border ${
                  isActive
                    ? 'border-blue-500 bg-blue-500/10'
                    : 'border-transparent hover:bg-surface-muted'
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-[10px] font-bold">
                  <span className="text-blue-600 dark:text-sky-400">{a.moduleCode}</span>
                  <span className={s === 'completed' || s === 'submitted' ? 'text-emerald-600' : s === 'in_progress' ? 'text-amber-600' : 'text-muted'}>
                    {s.replace('_', ' ')}
                  </span>
                </div>
                <div className="mt-1 text-xs font-semibold text-primary line-clamp-2">{a.title}</div>
              </button>
            );
          })}
        </aside>

        {/* Active Assignment Detail + Submission Editor */}
        <section className="space-y-5 lg:col-span-8">
          <div className="app-card p-6 space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="navy">{active.moduleCode}</Badge>
              {active.isFinalDeliverable && <Badge variant="indigo">Final Deliverable</Badge>}
              <Badge variant={sub.status === 'completed' || sub.status === 'submitted' ? 'emerald' : sub.status === 'in_progress' ? 'amber' : 'slate'}>
                {sub.status.replace('_', ' ')}
              </Badge>
              <span className="ml-auto text-xs text-muted">{active.estimatedHours}h estimated</span>
            </div>

            <h2 className="font-display text-xl font-extrabold text-primary">{active.title}</h2>

            {active.requiresLiveAccountOrBudget && (
              <div className="rounded-xl border border-amber-400/50 bg-amber-500/10 p-3 text-xs text-amber-800 dark:text-amber-200">
                <strong>Account / Budget Note:</strong> {active.requiresLiveAccountOrBudget}
              </div>
            )}

            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
              <div className="rounded-xl border border-subtle bg-surface-muted p-3.5 text-xs">
                <div className="font-bold text-primary">3. Objective</div>
                <p className="mt-1 text-secondary">{active.objective}</p>
              </div>
              <div className="rounded-xl border border-subtle bg-surface-muted p-3.5 text-xs">
                <div className="font-bold text-primary">4. Business Scenario</div>
                <p className="mt-1 text-secondary">{active.businessScenario}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 md:grid-cols-2 text-xs">
              <div>
                <div className="font-bold text-primary mb-1.5">5. Skills to Learn</div>
                <div className="flex flex-wrap gap-1.5">
                  {active.skillsToLearn.map((sk) => (
                    <Badge key={sk} variant="blue">{sk}</Badge>
                  ))}
                </div>
              </div>
              <div>
                <div className="font-bold text-primary mb-1.5">6. Required Tools</div>
                <div className="flex flex-wrap gap-1.5">
                  {active.requiredTools.map((t) => (
                    <Badge key={t.name} variant={t.cost === 'Free' ? 'emerald' : t.cost === 'Freemium' ? 'amber' : 'rose'}>
                      {t.name} ({t.cost})
                    </Badge>
                  ))}
                </div>
              </div>
            </div>

            <div className="text-xs">
              <div className="font-bold text-primary mb-1">7. Required Resources</div>
              <ul className="list-disc list-inside text-secondary space-y-1">
                {active.requiredResources.map((r, i) => <li key={i}>{r}</li>)}
              </ul>
            </div>

            <div className="text-xs">
              <div className="font-bold text-primary mb-1.5">8. Step-by-Step Instructions</div>
              <ol className="list-decimal list-inside text-secondary space-y-1.5">
                {active.stepByStepInstructions.map((s, i) => <li key={i} className="leading-relaxed">{s}</li>)}
              </ol>
            </div>

            <div className="grid grid-cols-1 gap-3 md:grid-cols-2 text-xs">
              <div className="rounded-xl border border-subtle bg-surface-muted p-3.5">
                <div className="font-bold text-primary">9. Expected Output</div>
                <p className="mt-1 text-secondary">{active.expectedOutput}</p>
              </div>
              <div className="rounded-xl bg-[#0a1628] p-3.5 text-emerald-300 font-mono text-[11px] whitespace-pre-wrap">
                <div className="font-sans font-bold text-white mb-1 text-xs">10. Example Output</div>
                {active.exampleOutput}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 md:grid-cols-2 text-xs">
              <div className="rounded-xl border border-subtle bg-surface-muted p-3.5">
                <div className="font-bold text-primary mb-1">11. Submission Requirements</div>
                <ul className="list-disc list-inside text-secondary space-y-1">
                  {active.submissionRequirements.map((r, i) => <li key={i}>{r}</li>)}
                </ul>
              </div>
              <div className="rounded-xl border border-rose-400/40 bg-rose-500/8 p-3.5">
                <div className="font-bold text-rose-700 dark:text-rose-300 mb-1 flex items-center gap-1">
                  <AlertTriangle className="h-3.5 w-3.5" /> 13. Common Mistakes
                </div>
                <ul className="list-disc list-inside text-secondary space-y-1">
                  {active.commonMistakes.map((m, i) => <li key={i}>{m}</li>)}
                </ul>
              </div>
            </div>
          </div>

          {/* Interactive Evaluation Checklist */}
          <div className="app-card p-6">
            <h3 className="font-display text-base font-bold text-primary mb-3">12. Evaluation Checklist (Self-Audit)</h3>
            <div className="space-y-2">
              {active.evaluationChecklist.map((item, i) => (
                <label
                  key={i}
                  className="flex cursor-pointer items-start gap-2.5 rounded-xl border border-subtle bg-surface-muted p-3 text-xs transition hover:border-blue-400"
                >
                  <input
                    type="checkbox"
                    checked={Boolean(sub.checklistState[i])}
                    onChange={() => handleChecklistToggle(i)}
                    className="mt-0.5 h-4 w-4 rounded accent-emerald-600"
                  />
                  <span className={sub.checklistState[i] ? 'line-through text-muted' : 'text-primary'}>{item}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Learner Submission & Draft Editor */}
          <div className="app-card p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-display text-base font-bold text-primary">Your Submission & Work Log</h3>
              <div className="flex items-center gap-2">
                <select
                  value={sub.projectType}
                  onChange={(e) => saveAssignmentSubmission(active.id, { projectType: e.target.value as 'simulated' | 'real' })}
                  className="rounded-lg border border-subtle bg-surface-muted px-2.5 py-1.5 text-xs font-semibold text-primary"
                >
                  <option value="simulated">Simulated Practice Project</option>
                  <option value="real">Real Business / Client Work</option>
                </select>
                <select
                  value={sub.status}
                  onChange={(e) =>
                    saveAssignmentSubmission(active.id, {
                      status: e.target.value as 'not_started' | 'in_progress' | 'submitted' | 'completed',
                    })
                  }
                  className="rounded-lg border border-subtle bg-surface-muted px-2.5 py-1.5 text-xs font-semibold text-primary"
                >
                  <option value="not_started">Not Started</option>
                  <option value="in_progress">In Progress</option>
                  <option value="submitted">Submitted</option>
                  <option value="completed">Completed</option>
                </select>
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-secondary">Draft Work / Executive Summary</label>
              <textarea
                rows={5}
                value={sub.draftText}
                onChange={(e) =>
                  saveAssignmentSubmission(active.id, {
                    draftText: e.target.value,
                    status: sub.status === 'not_started' ? 'in_progress' : sub.status,
                  })
                }
                placeholder="Write your assignment deliverable summary, findings, keyword list notes, ad copy drafts, or strategy outline here..."
                className="mt-1.5 w-full rounded-xl border border-subtle bg-surface-muted p-3 text-sm text-primary outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-secondary">Personal Comments / Lessons Learned</label>
              <textarea
                rows={2}
                value={sub.comments}
                onChange={(e) => saveAssignmentSubmission(active.id, { comments: e.target.value })}
                placeholder="Note challenges, mistakes caught, or what you would improve next time..."
                className="mt-1.5 w-full rounded-xl border border-subtle bg-surface-muted p-3 text-xs text-primary outline-none focus:border-blue-500"
              />
            </div>

            {/* External Links */}
            <div>
              <label className="text-xs font-semibold text-secondary">External Project Links (Google Docs, Sheets, Canva, GitHub)</label>
              <div className="mt-1.5 flex gap-2">
                <input
                  value={newLink}
                  onChange={(e) => setNewLink(e.target.value)}
                  placeholder="https://docs.google.com/..."
                  className="flex-1 rounded-xl border border-subtle bg-surface-muted px-3 py-2 text-xs text-primary outline-none focus:border-blue-500"
                />
                <button
                  onClick={handleAddLink}
                  className="inline-flex items-center gap-1 rounded-xl bg-blue-600 px-3 py-2 text-xs font-semibold text-white hover:bg-blue-700"
                >
                  <Plus className="h-3.5 w-3.5" /> Add Link
                </button>
              </div>
              {sub.externalLinks.length > 0 && (
                <div className="mt-2 space-y-1.5">
                  {sub.externalLinks.map((url, idx) => (
                    <div key={idx} className="flex items-center justify-between gap-2 rounded-lg border border-subtle bg-surface-muted px-3 py-1.5 text-xs">
                      <a href={url} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 truncate text-blue-600 hover:underline">
                        <Link2 className="h-3.5 w-3.5 shrink-0" /> {url}
                      </a>
                      <button
                        onClick={() =>
                          saveAssignmentSubmission(active.id, {
                            externalLinks: sub.externalLinks.filter((_, i) => i !== idx),
                          })
                        }
                        className="text-muted hover:text-rose-500"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Attachments / Screenshots */}
            <div>
              <label className="text-xs font-semibold text-secondary block mb-1.5">Upload Project Files / Screenshots</label>
              <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-dashed border-blue-400/70 bg-blue-500/5 px-4 py-2.5 text-xs font-semibold text-blue-700 dark:text-sky-300 hover:bg-blue-500/10">
                <Paperclip className="h-4 w-4" /> Attach Screenshot / PDF / CSV
                <input type="file" multiple className="hidden" onChange={handleFileUpload} />
              </label>
              {sub.attachments.length > 0 && (
                <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {sub.attachments.map((att, idx) => (
                    <div key={idx} className="flex items-center justify-between gap-2 rounded-lg border border-subtle bg-surface-muted px-3 py-2 text-xs">
                      <span className="truncate text-primary">{att.name}</span>
                      <button
                        onClick={() =>
                          saveAssignmentSubmission(active.id, {
                            attachments: sub.attachments.filter((_, i) => i !== idx),
                          })
                        }
                        className="text-muted hover:text-rose-500"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-subtle pt-4">
              <div className="text-xs text-muted">
                {sub.completedDate ? `Completed on: ${sub.completedDate}` : `Last updated: ${new Date(sub.updatedAt).toLocaleString()}`}
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => {
                    saveAssignmentSubmission(active.id, { status: 'completed', completedDate: new Date().toISOString().split('T')[0] });
                    showToast('Marked assignment as Completed!');
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-700"
                >
                  <CheckCircle2 className="h-3.5 w-3.5" /> Mark Completed
                </button>
                <button
                  onClick={handleAddToPortfolio}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-700"
                >
                  <Briefcase className="h-3.5 w-3.5" /> Add to Portfolio
                </button>
                <button
                  onClick={() => showToast('Draft auto-saved locally!')}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-subtle bg-surface-muted px-3 py-2 text-xs font-semibold text-primary"
                >
                  <Save className="h-3.5 w-3.5" /> Saved
                </button>
              </div>
            </div>
            {sub.addedToPortfolio && (
              <div className="text-xs text-indigo-600 dark:text-indigo-300">
                ✓ Linked to Portfolio Builder.{' '}
                <button onClick={() => navigate('/portfolio')} className="underline font-semibold">
                  Open Portfolio →
                </button>
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
};
