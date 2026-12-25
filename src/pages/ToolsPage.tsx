import React, { useMemo, useState } from 'react';
import { ExternalLink, Search, Wrench } from 'lucide-react';
import { TOOLS_RESOURCES } from '../data/tools';
import { ALL_MODULES } from '../data/curriculum';
import { Badge } from '../components/Badge';

export const ToolsPage: React.FC = () => {
  const [search, setSearch] = useState('');
  const [costFilter, setCostFilter] = useState<'All' | 'Free' | 'Freemium' | 'Paid'>('All');
  const [categoryFilter, setCategoryFilter] = useState('All');

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(TOOLS_RESOURCES.map((t) => t.category)))],
    []
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return TOOLS_RESOURCES.filter((t) => {
      if (costFilter !== 'All' && t.costType !== costFilter) return false;
      if (categoryFilter !== 'All' && t.category !== categoryFilter) return false;
      if (!q) return true;
      return (
        t.name.toLowerCase().includes(q) ||
        t.description.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q)
      );
    });
  }, [search, costFilter, categoryFilter]);

  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-2 text-blue-600 text-xs font-bold uppercase tracking-wider">
          <Wrench className="h-4 w-4" /> Industry Toolkit
        </div>
        <h1 className="mt-1 font-display text-2xl font-extrabold text-primary">Tools & Resources Directory</h1>
        <p className="mt-1 text-sm text-secondary">
          Every tool taught in the academy is labeled Free, Freemium, or Paid with zero mandatory paid APIs or subscriptions required.
        </p>
      </div>

      <div className="app-card p-4 flex flex-col gap-3 md:flex-row md:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search tools (e.g. GA4, Screaming Frog, Canva, Mailchimp)..."
            className="w-full rounded-xl border border-subtle bg-surface-muted pl-9 pr-3 py-2 text-sm text-primary outline-none focus:border-blue-500"
          />
        </div>
        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="rounded-xl border border-subtle bg-surface-muted px-3 py-2 text-xs font-medium text-primary"
        >
          {categories.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
        <div className="flex gap-1.5">
          {(['All', 'Free', 'Freemium', 'Paid'] as const).map((cost) => (
            <button
              key={cost}
              onClick={() => setCostFilter(cost)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                costFilter === cost
                  ? 'bg-blue-600 text-white'
                  : 'border border-subtle bg-surface-muted text-secondary hover:text-primary'
              }`}
            >
              {cost}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((tool) => (
          <div key={tool.id} className="app-card p-5 flex flex-col">
            <div className="flex items-start justify-between gap-2">
              <Badge variant="slate">{tool.category}</Badge>
              <Badge variant={tool.costType === 'Free' ? 'emerald' : tool.costType === 'Freemium' ? 'amber' : 'rose'}>
                {tool.costType}
              </Badge>
            </div>
            <h2 className="mt-2.5 font-display text-base font-bold text-primary">{tool.name}</h2>
            <p className="mt-1.5 text-xs text-secondary leading-relaxed">{tool.description}</p>

            <div className="mt-3 rounded-xl bg-surface-muted border border-subtle p-3 space-y-1.5 text-[11px]">
              <div><strong className="text-primary">How to start:</strong> <span className="text-secondary">{tool.howToStart}</span></div>
              <div><strong className="text-primary">Free limits:</strong> <span className="text-secondary">{tool.freeTierLimits}</span></div>
            </div>

            <div className="mt-3 flex flex-wrap gap-1">
              {tool.modules.map((mId) => {
                const mod = ALL_MODULES.find((m) => m.id === mId);
                return mod ? (
                  <span key={mId} className="rounded bg-blue-500/10 px-1.5 py-0.5 text-[10px] font-semibold text-blue-700 dark:text-sky-300">
                    {mod.code}
                  </span>
                ) : null;
              })}
            </div>

            <a
              href={tool.officialUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-auto pt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:underline"
            >
              Visit Official Website <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        ))}
      </div>
    </div>
  );
};
