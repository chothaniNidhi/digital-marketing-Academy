import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  BookOpen,
  ClipboardCheck,
  FileText,
  HelpCircle,
  Layers,
  Search,
  Wrench,
  X,
  Hash,
} from 'lucide-react';
import {
  ALL_MODULES,
  getAllAssignments,
  getAllGlossaryTerms,
  getAllLessons,
  getAllQAItems,
} from '../data/curriculum';
import { TOOLS_RESOURCES } from '../data/tools';
import { useLMS } from '../context/LMSContext';

interface SearchResult {
  id: string;
  type: 'Module' | 'Chapter' | 'Lesson' | 'Term' | 'Question' | 'Assignment' | 'Tool' | 'Note';
  title: string;
  subtitle: string;
  route: string;
}

interface GlobalSearchModalProps {
  open: boolean;
  onClose: () => void;
}

const iconForType = (type: SearchResult['type']) => {
  switch (type) {
    case 'Module':
      return <Layers className="h-4 w-4 text-blue-500" />;
    case 'Chapter':
      return <BookOpen className="h-4 w-4 text-indigo-500" />;
    case 'Lesson':
      return <BookOpen className="h-4 w-4 text-sky-500" />;
    case 'Term':
      return <Hash className="h-4 w-4 text-emerald-500" />;
    case 'Question':
      return <HelpCircle className="h-4 w-4 text-amber-500" />;
    case 'Assignment':
      return <ClipboardCheck className="h-4 w-4 text-emerald-600" />;
    case 'Tool':
      return <Wrench className="h-4 w-4 text-slate-500" />;
    case 'Note':
      return <FileText className="h-4 w-4 text-violet-500" />;
  }
};

export const GlobalSearchModal: React.FC<GlobalSearchModalProps> = ({ open, onClose }) => {
  const navigate = useNavigate();
  const { state } = useLMS();
  const [query, setQuery] = useState('');
  const [filterType, setFilterType] = useState<string>('All');

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (open) onClose();
      } else if (e.key === 'Escape' && open) {
        onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const index = useMemo<SearchResult[]>(() => {
    const items: SearchResult[] = [];
    for (const m of ALL_MODULES) {
      items.push({
        id: `m-${m.id}`,
        type: 'Module',
        title: `${m.code}: ${m.title}`,
        subtitle: `${m.durationHours}h · ${m.description.slice(0, 90)}...`,
        route: `/modules/${m.id}`,
      });
      for (const ch of m.chapters) {
        items.push({
          id: `c-${ch.id}`,
          type: 'Chapter',
          title: ch.title,
          subtitle: `${m.shortTitle} · ${ch.topicsCovered.slice(0, 4).join(', ')}`,
          route: `/modules/${m.id}/chapters/${ch.id}`,
        });
      }
    }
    for (const l of getAllLessons()) {
      items.push({
        id: `l-${l.id}`,
        type: 'Lesson',
        title: l.title,
        subtitle: `${l.durationMinutes} min · ${l.sections.introduction.slice(0, 90)}...`,
        route: `/lessons/${l.id}`,
      });
    }
    for (const t of getAllGlossaryTerms()) {
      items.push({
        id: `t-${t.term}`,
        type: 'Term',
        title: t.term,
        subtitle: t.definition,
        route: `/lessons/${t.lessonId}`,
      });
    }
    for (const q of getAllQAItems()) {
      items.push({
        id: `q-${q.id}`,
        type: 'Question',
        title: q.question,
        subtitle: `${q.category.toUpperCase()} · ${q.moduleTitle}`,
        route: `/qa?search=${encodeURIComponent(q.question.slice(0, 28))}`,
      });
    }
    for (const a of getAllAssignments()) {
      items.push({
        id: `a-${a.id}`,
        type: 'Assignment',
        title: a.title,
        subtitle: `${a.moduleCode} · ${a.objective.slice(0, 90)}`,
        route: `/workspace?assignment=${a.id}`,
      });
    }
    for (const tool of TOOLS_RESOURCES) {
      items.push({
        id: `tool-${tool.id}`,
        type: 'Tool',
        title: `${tool.name} (${tool.costType})`,
        subtitle: tool.description,
        route: `/tools`,
      });
    }
    for (const note of state.personalNotes) {
      items.push({
        id: `n-${note.id}`,
        type: 'Note',
        title: note.title,
        subtitle: note.content.slice(0, 100),
        route: `/notes`,
      });
    }
    return items;
  }, [state.personalNotes]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return index
      .filter((item) => filterType === 'All' || item.type === filterType)
      .filter(
        (item) =>
          !q ||
          item.title.toLowerCase().includes(q) ||
          item.subtitle.toLowerCase().includes(q) ||
          item.type.toLowerCase().includes(q)
      )
      .slice(0, 40);
  }, [index, query, filterType]);

  if (!open) return null;

  const types = ['All', 'Module', 'Chapter', 'Lesson', 'Term', 'Question', 'Assignment', 'Tool', 'Note'];

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-slate-950/65 p-4 pt-16 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl overflow-hidden rounded-2xl border border-subtle bg-surface shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-subtle px-4 py-3">
          <Search className="h-5 w-5 text-muted" />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search modules, lessons, definitions, Q&A, assignments, tools, notes..."
            className="w-full bg-transparent text-sm text-primary outline-none placeholder:text-muted"
          />
          <button
            onClick={onClose}
            className="rounded-lg p-1 text-muted hover:bg-slate-100 dark:hover:bg-slate-800"
            aria-label="Close search"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex flex-wrap gap-1.5 border-b border-subtle bg-surface-muted px-4 py-2">
          {types.map((t) => (
            <button
              key={t}
              onClick={() => setFilterType(t)}
              className={`rounded-full px-2.5 py-1 text-xs font-medium transition ${
                filterType === t
                  ? 'bg-blue-600 text-white'
                  : 'bg-surface text-secondary hover:text-primary border border-subtle'
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="max-h-96 overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <div className="py-12 text-center text-sm text-muted">
              No results matched "{query}". Try broader terms like "SEO", "GA4", "ROAS", or "funnel".
            </div>
          ) : (
            filtered.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  navigate(item.route);
                  onClose();
                }}
                className="flex w-full items-start gap-3 rounded-xl px-3 py-2.5 text-left transition hover:bg-slate-100 dark:hover:bg-slate-800/70"
              >
                <div className="mt-0.5 rounded-lg border border-subtle bg-surface-muted p-1.5">
                  {iconForType(item.type)}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="truncate text-sm font-semibold text-primary">{item.title}</span>
                    <span className="rounded bg-slate-200/70 dark:bg-slate-700 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-secondary">
                      {item.type}
                    </span>
                  </div>
                  <p className="mt-0.5 line-clamp-1 text-xs text-muted">{item.subtitle}</p>
                </div>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
