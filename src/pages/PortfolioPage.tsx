import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Briefcase, ExternalLink, Eye, Plus, Save, Trash2 } from 'lucide-react';
import { useLMS } from '../context/LMSContext';
import { ALL_MODULES } from '../data/curriculum';
import { Badge } from '../components/Badge';
import { ProgressBar } from '../components/ProgressBar';

export const PortfolioPage: React.FC = () => {
  const { state, updatePortfolioProject, addPortfolioProject, deletePortfolioProject } = useLMS();
  const navigate = useNavigate();
  const [selectedId, setSelectedId] = useState<string>(state.portfolioProjects[0]?.id ?? '');
  const [toast, setToast] = useState<string | null>(null);
  const [newSkill, setNewSkill] = useState('');
  const [newTool, setNewTool] = useState('');

  const active =
    state.portfolioProjects.find((p) => p.id === selectedId) ?? state.portfolioProjects[0];

  const requiredProjects = state.portfolioProjects.filter((p) => p.requiredIndex);
  const publishedCount = requiredProjects.filter(
    (p) => p.status === 'published' || (p.status === 'draft' && p.workDescription.trim().length >= 40)
  ).length;
  const completenessPct = requiredProjects.length
    ? Math.round((publishedCount / requiredProjects.length) * 100)
    : 0;

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2400);
  };

  const handleAddCustom = () => {
    addPortfolioProject({
      title: 'New Custom Marketing Project',
      moduleId: 'mod-10',
      objective: 'Describe the goal and target audience of this project.',
      skillsDemonstrated: ['Campaign Planning'],
      toolsUsed: ['Google Sheets'],
      workDescription: '',
      attachments: [],
      projectOutcome: '',
      lessonsLearned: '',
      projectType: 'simulated',
      status: 'draft',
    });
    showToast('Added custom project slot.');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="flex items-center gap-2 text-indigo-600 text-xs font-bold uppercase tracking-wider">
            <Briefcase className="h-4 w-4" /> Recruiter-Ready Showcase
          </div>
          <h1 className="mt-1 font-display text-2xl font-extrabold text-primary">Portfolio Builder</h1>
          <p className="mt-1 text-sm text-secondary">
            Build all 15 required portfolio deliverables. Clearly mark every project as <strong>Simulated</strong> or <strong>Real</strong>—never fabricate metrics.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {toast && <span className="rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white">{toast}</span>}
          <button
            onClick={handleAddCustom}
            className="inline-flex items-center gap-1.5 rounded-xl border border-subtle bg-surface px-3.5 py-2 text-xs font-semibold text-primary hover:border-blue-400"
          >
            <Plus className="h-3.5 w-3.5" /> Add Custom Project
          </button>
          <button
            onClick={() => navigate('/portfolio/share')}
            className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-700"
          >
            <Eye className="h-3.5 w-3.5" /> Preview Shareable Portfolio
          </button>
        </div>
      </div>

      <div className="app-card p-5">
        <ProgressBar
          value={completenessPct}
          color={completenessPct >= 80 ? 'emerald' : 'indigo'}
          showLabel
          label={`Required Portfolio Completeness (${publishedCount}/${requiredProjects.length} projects documented)`}
        />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Project list */}
        <aside className="app-card p-3 lg:col-span-4 max-h-[75vh] overflow-y-auto space-y-1.5">
          {state.portfolioProjects.map((p) => {
            const isSelected = active?.id === p.id;
            return (
              <button
                key={p.id}
                onClick={() => setSelectedId(p.id)}
                className={`w-full rounded-xl p-3 text-left transition border ${
                  isSelected ? 'border-indigo-500 bg-indigo-500/10' : 'border-transparent hover:bg-surface-muted'
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-[10px] font-bold">
                  <span className="text-indigo-600 dark:text-indigo-400">
                    {p.requiredIndex ? `#${p.requiredIndex}` : 'CUSTOM'} · {p.projectType.toUpperCase()}
                  </span>
                  <Badge
                    variant={p.status === 'published' ? 'emerald' : p.status === 'draft' ? 'amber' : 'slate'}
                    size="sm"
                  >
                    {p.status.replace('_', ' ')}
                  </Badge>
                </div>
                <div className="mt-1 text-xs font-semibold text-primary line-clamp-1">{p.title}</div>
              </button>
            );
          })}
        </aside>

        {/* Project Editor */}
        {active && (
          <section className="app-card p-6 lg:col-span-8 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                {active.requiredIndex && <Badge variant="navy">Required #{active.requiredIndex}</Badge>}
                <Badge variant={active.projectType === 'real' ? 'emerald' : 'amber'}>
                  {active.projectType === 'real' ? 'Real Campaign' : 'Simulated Practice'}
                </Badge>
              </div>
              <div className="flex items-center gap-2">
                <select
                  value={active.projectType}
                  onChange={(e) => updatePortfolioProject(active.id, { projectType: e.target.value as 'simulated' | 'real' })}
                  className="rounded-lg border border-subtle bg-surface-muted px-2.5 py-1.5 text-xs font-semibold text-primary"
                >
                  <option value="simulated">Simulated Project</option>
                  <option value="real">Real Business / Client</option>
                </select>
                <select
                  value={active.status}
                  onChange={(e) => updatePortfolioProject(active.id, { status: e.target.value as 'not_started' | 'draft' | 'published' })}
                  className="rounded-lg border border-subtle bg-surface-muted px-2.5 py-1.5 text-xs font-semibold text-primary"
                >
                  <option value="not_started">Not Started</option>
                  <option value="draft">Draft</option>
                  <option value="published">Published (Visible on Share Page)</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label className="text-xs font-semibold text-secondary">Project Title</label>
                <input
                  value={active.title}
                  onChange={(e) => updatePortfolioProject(active.id, { title: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-subtle bg-surface-muted px-3 py-2 text-sm font-semibold text-primary outline-none focus:border-blue-500"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-secondary">Related Module</label>
                <select
                  value={active.moduleId}
                  onChange={(e) => updatePortfolioProject(active.id, { moduleId: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-subtle bg-surface-muted px-3 py-2 text-xs text-primary"
                >
                  {ALL_MODULES.map((m) => (
                    <option key={m.id} value={m.id}>{m.code}: {m.shortTitle}</option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-secondary">Project Objective</label>
              <textarea
                rows={2}
                value={active.objective}
                onChange={(e) => updatePortfolioProject(active.id, { objective: e.target.value })}
                className="mt-1 w-full rounded-xl border border-subtle bg-surface-muted p-3 text-xs text-primary outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-secondary">Work Description & Approach</label>
              <textarea
                rows={4}
                value={active.workDescription}
                onChange={(e) =>
                  updatePortfolioProject(active.id, {
                    workDescription: e.target.value,
                    status: active.status === 'not_started' && e.target.value.length > 10 ? 'draft' : active.status,
                  })
                }
                placeholder="Explain your research, strategy, frameworks used, deliverables created, and assumptions..."
                className="mt-1 w-full rounded-xl border border-subtle bg-surface-muted p-3 text-sm text-primary outline-none focus:border-blue-500"
              />
            </div>

            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
              <div>
                <label className="text-xs font-semibold text-secondary">Project Outcome (Honest & Verified)</label>
                <textarea
                  rows={3}
                  value={active.projectOutcome}
                  onChange={(e) => updatePortfolioProject(active.id, { projectOutcome: e.target.value })}
                  placeholder="For simulated work, summarize deliverable outputs (e.g. '30 keywords clustered, 3 RSAs drafted') rather than inventing sales numbers."
                  className="mt-1 w-full rounded-xl border border-subtle bg-surface-muted p-3 text-xs text-primary outline-none focus:border-blue-500"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-secondary">Lessons Learned & Next Iteration</label>
                <textarea
                  rows={3}
                  value={active.lessonsLearned}
                  onChange={(e) => updatePortfolioProject(active.id, { lessonsLearned: e.target.value })}
                  placeholder="What surprised you? What would you A/B test next with a live budget?"
                  className="mt-1 w-full rounded-xl border border-subtle bg-surface-muted p-3 text-xs text-primary outline-none focus:border-blue-500"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-secondary">External Showcase Link (Docs, Sheets, Canva, Slide Deck)</label>
              <div className="mt-1 flex gap-2">
                <input
                  value={active.externalLink ?? ''}
                  onChange={(e) => updatePortfolioProject(active.id, { externalLink: e.target.value })}
                  placeholder="https://..."
                  className="flex-1 rounded-xl border border-subtle bg-surface-muted px-3 py-2 text-xs text-primary outline-none focus:border-blue-500"
                />
                {active.externalLink && (
                  <a
                    href={active.externalLink}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 rounded-xl border border-subtle bg-surface-muted px-3 py-2 text-xs font-semibold text-blue-600"
                  >
                    <ExternalLink className="h-3.5 w-3.5" /> Open
                  </a>
                )}
              </div>
            </div>

            {/* Skills & Tools tags */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="text-xs font-semibold text-secondary">Skills Demonstrated</label>
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  {active.skillsDemonstrated.map((sk) => (
                    <button
                      key={sk}
                      onClick={() =>
                        updatePortfolioProject(active.id, {
                          skillsDemonstrated: active.skillsDemonstrated.filter((x) => x !== sk),
                        })
                      }
                      className="rounded-full bg-blue-500/12 border border-blue-500/25 px-2.5 py-0.5 text-[11px] font-medium text-blue-700 dark:text-sky-300"
                      title="Click to remove"
                    >
                      {sk} ×
                    </button>
                  ))}
                </div>
                <div className="mt-2 flex gap-1.5">
                  <input
                    value={newSkill}
                    onChange={(e) => setNewSkill(e.target.value)}
                    placeholder="Add skill..."
                    className="flex-1 rounded-lg border border-subtle bg-surface-muted px-2.5 py-1 text-xs text-primary"
                  />
                  <button
                    onClick={() => {
                      if (!newSkill.trim()) return;
                      updatePortfolioProject(active.id, {
                        skillsDemonstrated: Array.from(new Set([...active.skillsDemonstrated, newSkill.trim()])),
                      });
                      setNewSkill('');
                    }}
                    className="rounded-lg bg-blue-600 px-2.5 py-1 text-xs font-semibold text-white"
                  >
                    Add
                  </button>
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-secondary">Tools Used</label>
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  {active.toolsUsed.map((tl) => (
                    <button
                      key={tl}
                      onClick={() =>
                        updatePortfolioProject(active.id, {
                          toolsUsed: active.toolsUsed.filter((x) => x !== tl),
                        })
                      }
                      className="rounded-full bg-emerald-500/12 border border-emerald-500/25 px-2.5 py-0.5 text-[11px] font-medium text-emerald-700 dark:text-emerald-300"
                      title="Click to remove"
                    >
                      {tl} ×
                    </button>
                  ))}
                </div>
                <div className="mt-2 flex gap-1.5">
                  <input
                    value={newTool}
                    onChange={(e) => setNewTool(e.target.value)}
                    placeholder="Add tool..."
                    className="flex-1 rounded-lg border border-subtle bg-surface-muted px-2.5 py-1 text-xs text-primary"
                  />
                  <button
                    onClick={() => {
                      if (!newTool.trim()) return;
                      updatePortfolioProject(active.id, {
                        toolsUsed: Array.from(new Set([...active.toolsUsed, newTool.trim()])),
                      });
                      setNewTool('');
                    }}
                    className="rounded-lg bg-emerald-600 px-2.5 py-1 text-xs font-semibold text-white"
                  >
                    Add
                  </button>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-subtle pt-4">
              {!active.requiredIndex ? (
                <button
                  onClick={() => {
                    deletePortfolioProject(active.id);
                    showToast('Deleted custom project.');
                  }}
                  className="inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-semibold text-rose-600 hover:bg-rose-500/10"
                >
                  <Trash2 className="h-3.5 w-3.5" /> Delete Custom Project
                </button>
              ) : <div />}

              <div className="flex gap-2">
                <button
                  onClick={() => {
                    updatePortfolioProject(active.id, { status: 'published' });
                    showToast('Project published to your Shareable Portfolio!');
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-700"
                >
                  <Save className="h-3.5 w-3.5" /> Publish Project
                </button>
              </div>
            </div>
          </section>
        )}
      </div>
    </div>
  );
};
