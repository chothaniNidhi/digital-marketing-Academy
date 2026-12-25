import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, CheckCircle2, ClipboardCheck, Clock, Search } from 'lucide-react';
import { ALL_MODULES, getAllAssignments } from '../data/curriculum';
import { useLMS } from '../context/LMSContext';
import { Badge } from '../components/Badge';

export const AssignmentsPage: React.FC = () => {
  const { state } = useLMS();
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [moduleFilter, setModuleFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [onlyDeliverables, setOnlyDeliverables] = useState(false);

  const allAssignments = useMemo(() => getAllAssignments(), []);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return allAssignments.filter((a) => {
      const sub = state.assignmentSubmissions[a.id];
      const st = sub?.status ?? 'not_started';
      if (moduleFilter !== 'all' && a.moduleId !== moduleFilter) return false;
      if (statusFilter !== 'all' && st !== statusFilter) return false;
      if (onlyDeliverables && !a.isFinalDeliverable) return false;
      if (!q) return true;
      return (
        a.title.toLowerCase().includes(q) ||
        a.objective.toLowerCase().includes(q) ||
        a.businessScenario.toLowerCase().includes(q)
      );
    });
  }, [allAssignments, state.assignmentSubmissions, search, moduleFilter, statusFilter, onlyDeliverables]);

  const completedCount = allAssignments.filter((a) => {
    const s = state.assignmentSubmissions[a.id]?.status;
    return s === 'completed' || s === 'submitted';
  }).length;

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="flex items-center gap-2 text-emerald-600 text-xs font-bold uppercase tracking-wider">
            <ClipboardCheck className="h-4 w-4" /> 75% Practical Learning
          </div>
          <h1 className="mt-1 font-display text-2xl font-extrabold text-primary">Practical Assignments</h1>
          <p className="mt-1 text-sm text-secondary">
            Real-world business briefs with step-by-step instructions, evaluation checklists, and direct portfolio export.
          </p>
        </div>
        <div className="app-card px-4 py-2.5 flex items-center gap-2 text-xs font-semibold text-primary">
          <CheckCircle2 className="h-4 w-4 text-emerald-500" />
          <span>{completedCount} / {allAssignments.length} Submitted or Completed</span>
        </div>
      </div>

      <div className="app-card p-4 flex flex-col gap-3 md:flex-row md:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search practical assignments..."
            className="w-full rounded-xl border border-subtle bg-surface-muted pl-9 pr-3 py-2 text-sm text-primary outline-none focus:border-blue-500"
          />
        </div>
        <select
          value={moduleFilter}
          onChange={(e) => setModuleFilter(e.target.value)}
          className="rounded-xl border border-subtle bg-surface-muted px-3 py-2 text-xs font-medium text-primary"
        >
          <option value="all">All Modules</option>
          {ALL_MODULES.map((m) => (
            <option key={m.id} value={m.id}>{m.code}: {m.shortTitle}</option>
          ))}
        </select>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="rounded-xl border border-subtle bg-surface-muted px-3 py-2 text-xs font-medium text-primary"
        >
          <option value="all">All Statuses</option>
          <option value="not_started">Not Started</option>
          <option value="in_progress">In Progress</option>
          <option value="submitted">Submitted</option>
          <option value="completed">Completed</option>
        </select>
        <button
          onClick={() => setOnlyDeliverables((d) => !d)}
          className={`rounded-xl border px-3 py-2 text-xs font-semibold whitespace-nowrap ${
            onlyDeliverables ? 'border-indigo-500 bg-indigo-500/15 text-indigo-700 dark:text-indigo-300' : 'border-subtle bg-surface-muted text-secondary'
          }`}
        >
          Final Deliverables Only
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {filtered.map((a) => {
          const sub = state.assignmentSubmissions[a.id];
          const status = sub?.status ?? 'not_started';
          const checkedCount = (sub?.checklistState ?? []).filter(Boolean).length;
          return (
            <div
              key={a.id}
              onClick={() => navigate(`/workspace?assignment=${a.id}`)}
              className={`app-card cursor-pointer p-5 transition hover:border-blue-400 flex flex-col ${
                a.isFinalDeliverable ? 'border-l-4 border-l-indigo-500' : ''
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-1.5">
                  <Badge variant="navy">{a.moduleCode}</Badge>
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
                <span className="flex items-center gap-1 text-xs text-muted">
                  <Clock className="h-3.5 w-3.5" /> {a.estimatedHours}h
                </span>
              </div>

              <h2 className="mt-2.5 font-display text-base font-bold text-primary">{a.title}</h2>
              <p className="mt-1 text-xs text-secondary line-clamp-2">{a.objective}</p>

              <div className="mt-3 flex flex-wrap gap-1.5">
                {a.skillsToLearn.slice(0, 3).map((sk) => (
                  <span key={sk} className="rounded bg-surface-muted border border-subtle px-2 py-0.5 text-[10px] font-medium text-secondary">
                    {sk}
                  </span>
                ))}
              </div>

              <div className="mt-auto pt-4 flex items-center justify-between text-xs border-t border-subtle mt-4">
                <span className="text-muted">Checklist: {checkedCount}/{a.evaluationChecklist.length}</span>
                <span className="font-semibold text-blue-600 inline-flex items-center gap-1">
                  Open Workspace <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
