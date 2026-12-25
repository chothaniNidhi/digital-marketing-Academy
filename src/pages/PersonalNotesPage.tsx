import React, { useMemo, useState } from 'react';
import { NotebookPen, Plus, Printer, Search, Trash2 } from 'lucide-react';
import { useLMS } from '../context/LMSContext';
import { ALL_MODULES } from '../data/curriculum';
import { Badge } from '../components/Badge';

export const PersonalNotesPage: React.FC = () => {
  const { state, addPersonalNote, updatePersonalNote, deletePersonalNote } = useLMS();
  const [search, setSearch] = useState('');
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [moduleId, setModuleId] = useState('mod-1');
  const [tags, setTags] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return state.personalNotes.filter(
      (n) =>
        !q ||
        n.title.toLowerCase().includes(q) ||
        n.content.toLowerCase().includes(q) ||
        n.tags.some((t) => t.toLowerCase().includes(q))
    );
  }, [state.personalNotes, search]);

  const handleSave = () => {
    if (!title.trim() || !content.trim()) return;
    const tagList = tags
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);
    if (editingId) {
      updatePersonalNote(editingId, { title: title.trim(), content: content.trim(), moduleId, tags: tagList });
      setEditingId(null);
    } else {
      addPersonalNote({
        title: title.trim(),
        content: content.trim(),
        moduleId,
        tags: tagList,
        highlightedTerms: [],
      });
    }
    setTitle('');
    setContent('');
    setTags('');
  };

  return (
    <div className="space-y-6">
      <div className="no-print flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="flex items-center gap-2 text-blue-600 text-xs font-bold uppercase tracking-wider">
            <NotebookPen className="h-4 w-4" /> Personal Knowledge Base
          </div>
          <h1 className="mt-1 font-display text-2xl font-extrabold text-primary">Personal Notes</h1>
          <p className="mt-1 text-sm text-secondary">
            Capture insights, campaign ideas, revision summaries, and client pitch notes. Auto-saved locally.
          </p>
        </div>
        <button
          onClick={() => window.print()}
          className="inline-flex items-center gap-1.5 rounded-xl border border-subtle bg-surface px-4 py-2 text-xs font-semibold text-primary hover:border-blue-400"
        >
          <Printer className="h-4 w-4" /> Print All Notes
        </button>
      </div>

      {/* Note Composer */}
      <div className="no-print app-card p-6 space-y-3">
        <h2 className="font-display text-base font-bold text-primary">
          {editingId ? 'Edit Note' : 'Create a New Note'}
        </h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Note title..."
            className="sm:col-span-2 rounded-xl border border-subtle bg-surface-muted px-3.5 py-2 text-sm text-primary outline-none focus:border-blue-500"
          />
          <select
            value={moduleId}
            onChange={(e) => setModuleId(e.target.value)}
            className="rounded-xl border border-subtle bg-surface-muted px-3 py-2 text-xs text-primary"
          >
            {ALL_MODULES.map((m) => (
              <option key={m.id} value={m.id}>{m.code}: {m.shortTitle}</option>
            ))}
          </select>
        </div>
        <textarea
          rows={4}
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Write your notes, checklists, formulas, or ideas..."
          className="w-full rounded-xl border border-subtle bg-surface-muted p-3 text-sm text-primary outline-none focus:border-blue-500"
        />
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <input
            value={tags}
            onChange={(e) => setTags(e.target.value)}
            placeholder="Tags (comma-separated, e.g. SEO, Formulas, Interview)"
            className="sm:w-80 rounded-xl border border-subtle bg-surface-muted px-3 py-2 text-xs text-primary outline-none focus:border-blue-500"
          />
          <div className="flex gap-2">
            {editingId && (
              <button
                onClick={() => {
                  setEditingId(null);
                  setTitle('');
                  setContent('');
                  setTags('');
                }}
                className="rounded-xl border border-subtle px-4 py-2 text-xs font-semibold text-secondary"
              >
                Cancel
              </button>
            )}
            <button
              onClick={handleSave}
              className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-700"
            >
              <Plus className="h-4 w-4" /> {editingId ? 'Update Note' : 'Save Note'}
            </button>
          </div>
        </div>
      </div>

      {/* Search */}
      <div className="no-print relative">
        <Search className="absolute left-3.5 top-2.5 h-4 w-4 text-muted" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search personal notes by title, content, or tags..."
          className="w-full rounded-xl border border-subtle bg-surface pl-10 pr-4 py-2.5 text-sm text-primary outline-none focus:border-blue-500"
        />
      </div>

      {/* Notes Grid */}
      {filtered.length === 0 ? (
        <div className="app-card p-10 text-center text-sm text-muted">
          No notes saved yet. Add one above or capture notes directly inside any lesson!
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {filtered.map((n) => {
            const mod = ALL_MODULES.find((m) => m.id === n.moduleId);
            return (
              <article key={n.id} className="app-card p-5 flex flex-col">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    {mod && <Badge variant="navy">{mod.code}</Badge>}
                    {n.isRevisionSummary && <Badge variant="amber">Revision Summary</Badge>}
                  </div>
                  <div className="no-print flex items-center gap-2 text-xs">
                    <button
                      onClick={() => {
                        setEditingId(n.id);
                        setTitle(n.title);
                        setContent(n.content);
                        setModuleId(n.moduleId ?? 'mod-1');
                        setTags(n.tags.join(', '));
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="text-blue-600 font-semibold hover:underline"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => deletePersonalNote(n.id)}
                      className="text-muted hover:text-rose-500"
                      aria-label="Delete note"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
                <h3 className="mt-2 font-display text-base font-bold text-primary">{n.title}</h3>
                <p className="mt-2 text-xs text-secondary whitespace-pre-wrap leading-relaxed flex-1">
                  {n.content}
                </p>
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-subtle">
                  <div className="flex flex-wrap gap-1">
                    {n.tags.map((t) => (
                      <Badge key={t} variant="blue">{t}</Badge>
                    ))}
                  </div>
                  <span className="text-[10px] text-muted">{new Date(n.updatedAt).toLocaleDateString()}</span>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};
