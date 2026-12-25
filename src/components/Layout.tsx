import React, { useEffect, useState } from 'react';
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import {
  Award,
  BarChart3,
  BookMarked,
  BookOpen,
  Briefcase,
  ClipboardCheck,
  Compass,
  FileText,
  FolderKanban,
  GraduationCap,
  HelpCircle,
  Home,
  Layers,
  Menu,
  MessageSquare,
  Moon,
  NotebookPen,
  RefreshCw,
  Search,
  Settings,
  Sun,
  Wrench,
  X,
} from 'lucide-react';
import { useLMS } from '../context/LMSContext';
import { GlobalSearchModal } from './GlobalSearchModal';

interface NavGroup {
  label: string;
  items: { to: string; label: string; icon: React.ComponentType<{ className?: string }>; end?: boolean }[];
}

const NAV_GROUPS: NavGroup[] = [
  {
    label: 'Academy Core',
    items: [
      { to: '/', label: 'Dashboard', icon: Home, end: true },
      { to: '/overview', label: 'Course Overview', icon: GraduationCap },
      { to: '/roadmap', label: 'Learning Roadmap', icon: Compass },
      { to: '/modules', label: 'All Modules', icon: Layers },
      { to: '/study-notes', label: 'Study Notes', icon: BookMarked },
      { to: '/tools', label: 'Tools & Resources', icon: Wrench },
    ],
  },
  {
    label: 'Practice & Assessment',
    items: [
      { to: '/assignments', label: 'Practical Assignments', icon: ClipboardCheck },
      { to: '/workspace', label: 'Project Workspace', icon: FolderKanban },
      { to: '/qa', label: 'Q&A Trainer', icon: HelpCircle },
      { to: '/quizzes', label: 'Quizzes & Exams', icon: Award },
    ],
  },
  {
    label: 'Career & Portfolio',
    items: [
      { to: '/portfolio', label: 'Portfolio Builder', icon: Briefcase },
      { to: '/interviews', label: 'Interview Prep', icon: MessageSquare },
      { to: '/readiness', label: 'Job Readiness', icon: BarChart3 },
    ],
  },
  {
    label: 'Tracking & Tools',
    items: [
      { to: '/progress', label: 'Progress Tracking', icon: BookOpen },
      { to: '/revision', label: 'Revision Centre', icon: RefreshCw },
      { to: '/notes', label: 'Personal Notes', icon: NotebookPen },
      { to: '/settings', label: 'Settings', icon: Settings },
    ],
  },
];

export const Layout: React.FC = () => {
  const { state, toggleDarkMode } = useLMS();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    setSidebarOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <div className="min-h-screen flex bg-app text-primary">
      {/* Mobile backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-950/60 backdrop-blur-xs lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Executive Dark Navy Sidebar */}
      <aside
        className={`no-print fixed inset-y-0 left-0 z-50 flex w-68 flex-col bg-[#0a1628] text-slate-200 border-r border-[#1b3156] transition-transform duration-200 lg:static lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between px-5 py-5 border-b border-[#1b3156]">
          <button
            onClick={() => navigate('/')}
            className="flex items-center gap-3 text-left group"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-sky-400 font-display text-sm font-extrabold text-white shadow-lg shadow-blue-900/50">
              DM
            </div>
            <div>
              <div className="font-display text-sm font-bold leading-tight text-white">
                DM Academy
              </div>
              <div className="text-[11px] text-sky-300/80 font-medium">
                120h Career-Ready LMS
              </div>
            </div>
          </button>
          <button
            onClick={() => setSidebarOpen(false)}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-white/10 lg:hidden"
            aria-label="Close sidebar"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-3 py-4 space-y-5">
          {NAV_GROUPS.map((group) => (
            <div key={group.label}>
              <div className="px-3 mb-2 text-[10px] font-semibold uppercase tracking-widest text-slate-400/90">
                {group.label}
              </div>
              <nav className="space-y-0.5">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  return (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      end={item.end}
                      className={({ isActive }) =>
                        `flex items-center gap-2.5 rounded-lg px-3 py-2 text-[13px] font-medium transition ${
                          isActive
                            ? 'bg-blue-600 text-white shadow-sm shadow-blue-950/40'
                            : 'text-slate-300 hover:bg-[#112240] hover:text-white'
                        }`
                      }
                    >
                      <Icon className="h-4 w-4 shrink-0" />
                      <span className="truncate">{item.label}</span>
                    </NavLink>
                  );
                })}
              </nav>
            </div>
          ))}
        </div>

        <div className="border-t border-[#1b3156] p-4">
          <div className="rounded-xl bg-[#112240] border border-[#1f3761] p-3">
            <div className="flex items-center justify-between text-[11px] font-semibold text-sky-300">
              <span>25% Theory / 75% Practice</span>
              <FileText className="h-3.5 w-3.5" />
            </div>
            <p className="mt-1 text-[11px] leading-relaxed text-slate-300">
              Target role: <span className="font-semibold text-white">{state.learnerTargetRole}</span>
            </p>
            <div className="mt-2 text-[10px] text-slate-400">
              Local-First Mode · Data Auto-Saved
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="no-print sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b border-subtle bg-surface/90 px-4 sm:px-6 backdrop-blur-md">
          <div className="flex items-center gap-3 min-w-0">
            <button
              onClick={() => setSidebarOpen(true)}
              className="rounded-lg border border-subtle p-2 text-secondary hover:bg-surface-muted lg:hidden"
              aria-label="Open navigation"
            >
              <Menu className="h-5 w-5" />
            </button>
            <button
              onClick={() => setSearchOpen(true)}
              className="flex items-center gap-2.5 rounded-xl border border-subtle bg-surface-muted px-3.5 py-2 text-sm text-muted transition hover:border-blue-400 sm:w-80 lg:w-96"
            >
              <Search className="h-4 w-4 shrink-0" />
              <span className="truncate text-left flex-1">Search lessons, terms, Q&A, tools...</span>
              <kbd className="hidden sm:inline-flex items-center rounded border border-subtle bg-surface px-1.5 py-0.5 text-[10px] font-mono text-muted">
                Ctrl K
              </kbd>
            </button>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              onClick={toggleDarkMode}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-subtle bg-surface-muted text-secondary transition hover:text-primary"
              title={state.darkMode ? 'Switch to Executive Light Mode' : 'Switch to Deep Navy Dark Mode'}
              aria-label="Toggle theme"
            >
              {state.darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
            <button
              onClick={() => navigate('/settings')}
              className="hidden sm:flex items-center gap-2 rounded-xl border border-subtle bg-surface-muted px-3 py-1.5 text-xs font-semibold text-primary hover:border-blue-400 transition"
            >
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-blue-600 text-[10px] font-bold text-white">
                {state.learnerName.slice(0, 2).toUpperCase()}
              </span>
              <span className="max-w-28 truncate">{state.learnerName}</span>
            </button>
          </div>
        </header>

        <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8 max-w-7xl w-full mx-auto">
          <Outlet />
        </main>
      </div>

      <GlobalSearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
    </div>
  );
};
