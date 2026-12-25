import React, { useState } from 'react';
import { Database, Download, Moon, RotateCcw, Save, Settings, Sun, Upload } from 'lucide-react';
import { useLMS } from '../context/LMSContext';
import { getBackendStatus } from '../services/supabaseAdapter';
import { Badge } from '../components/Badge';

export const SettingsPage: React.FC = () => {
  const { state, setLearnerProfile, toggleDarkMode, exportBackup, importBackup, resetAllProgress } = useLMS();
  const [name, setName] = useState(state.learnerName);
  const [role, setRole] = useState(state.learnerTargetRole);
  const [msg, setMsg] = useState<string | null>(null);
  const backend = getBackendStatus();

  const notify = (m: string) => {
    setMsg(m);
    setTimeout(() => setMsg(null), 3000);
  };

  const handleSaveProfile = () => {
    if (!name.trim()) return;
    setLearnerProfile(name.trim(), role);
    notify('Profile updated and saved locally!');
  };

  const handleExport = () => {
    const json = exportBackup();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `dm-academy-backup-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
    notify('Backup JSON downloaded.');
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const ok = importBackup(String(reader.result ?? ''));
      notify(ok ? 'Backup restored successfully!' : 'Invalid backup JSON file.');
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handleReset = () => {
    if (window.confirm('Reset ALL learning progress, notes, quiz history, assignments, and portfolio drafts? This cannot be undone.')) {
      resetAllProgress();
      setName('Aspiring Digital Marketer');
      setRole('Digital Marketing Intern');
      notify('All local LMS data has been reset.');
    }
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="flex items-end justify-between gap-3">
        <div>
          <div className="flex items-center gap-2 text-blue-600 text-xs font-bold uppercase tracking-wider">
            <Settings className="h-4 w-4" /> Workspace Preferences
          </div>
          <h1 className="mt-1 font-display text-2xl font-extrabold text-primary">Settings & Data Persistence</h1>
          <p className="mt-1 text-sm text-secondary">
            Manage your learner profile, theme appearance, JSON backups, and optional Supabase cloud backend status.
          </p>
        </div>
        {msg && <span className="rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-semibold text-white">{msg}</span>}
      </div>

      {/* Profile */}
      <div className="app-card p-6 space-y-4">
        <h2 className="font-display text-base font-bold text-primary">Learner Profile</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="text-xs font-semibold text-secondary">Display Name (Shown on Portfolio)</label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="mt-1 w-full rounded-xl border border-subtle bg-surface-muted px-3.5 py-2 text-sm text-primary outline-none focus:border-blue-500"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-secondary">Target Role</label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="mt-1 w-full rounded-xl border border-subtle bg-surface-muted px-3.5 py-2 text-sm text-primary outline-none"
            >
              <option>Digital Marketing Intern</option>
              <option>SEO Intern</option>
              <option>Social Media Intern</option>
              <option>Content Marketing Intern</option>
              <option>Junior Digital Marketing Executive</option>
            </select>
          </div>
        </div>
        <button
          onClick={handleSaveProfile}
          className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-700"
        >
          <Save className="h-3.5 w-3.5" /> Save Profile
        </button>
      </div>

      {/* Appearance */}
      <div className="app-card p-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-base font-bold text-primary">Appearance Theme</h2>
          <p className="text-xs text-secondary mt-0.5">
            Switch between Executive Light Surface (with Dark Navy Sidebar) and Full Deep Navy Dark Mode.
          </p>
        </div>
        <button
          onClick={toggleDarkMode}
          className="inline-flex items-center gap-2 rounded-xl border border-subtle bg-surface-muted px-4 py-2.5 text-xs font-semibold text-primary hover:border-blue-400"
        >
          {state.darkMode ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4 text-blue-600" />}
          {state.darkMode ? 'Switch to Light Mode' : 'Switch to Dark Navy Mode'}
        </button>
      </div>

      {/* Storage & Backend */}
      <div className="app-card p-6 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h2 className="font-display text-base font-bold text-primary flex items-center gap-2">
            <Database className="h-4 w-4 text-emerald-600" /> Storage & Cloud Backend Status
          </h2>
          <Badge variant={backend.configured ? 'emerald' : 'amber'}>
            {backend.configured ? 'Supabase Ready' : 'Local-First Mode'}
          </Badge>
        </div>
        <p className="text-xs text-secondary leading-relaxed">{backend.message}</p>
        <div className="rounded-xl bg-surface-muted border border-subtle p-3.5 text-[11px] font-mono text-secondary">
          Optional Cloud Setup: Copy <code>.env.example</code> → <code>.env</code>, run <code>supabase/schema.sql</code> in a free-tier Supabase project, and supply <code>VITE_SUPABASE_URL</code> &amp; <code>VITE_SUPABASE_ANON_KEY</code>.
        </div>
      </div>

      {/* Backup & Restore */}
      <div className="app-card p-6 space-y-4">
        <h2 className="font-display text-base font-bold text-primary">Backup, Restore & Reset</h2>
        <div className="flex flex-wrap gap-3">
          <button
            onClick={handleExport}
            className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-700"
          >
            <Download className="h-3.5 w-3.5" /> Export Progress JSON
          </button>
          <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-subtle bg-surface-muted px-4 py-2 text-xs font-semibold text-primary hover:border-blue-400">
            <Upload className="h-3.5 w-3.5" /> Import Backup JSON
            <input type="file" accept=".json" className="hidden" onChange={handleImport} />
          </label>
          <button
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 rounded-xl border border-rose-400/50 bg-rose-500/10 px-4 py-2 text-xs font-semibold text-rose-700 dark:text-rose-300 hover:bg-rose-500/20 ml-auto"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Reset All Data
          </button>
        </div>
      </div>
    </div>
  );
};
