import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Briefcase, CheckCircle2, Clock, Layers, ShieldCheck, Target } from 'lucide-react';
import {
  CORE_MODULES,
  PORTFOLIO_CAPSTONE_EXTRA_HOURS,
  SUPPLEMENTARY_MODULES,
  TARGET_PRACTICAL_HOURS,
  TARGET_THEORY_HOURS,
  TOTAL_CORE_MODULE_HOURS,
  TOTAL_PROGRAM_HOURS,
} from '../data/curriculum';
import { Badge } from '../components/Badge';

export const CourseOverviewPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="space-y-6">
      <div className="app-card p-6 sm:p-8 bg-gradient-to-br from-[#0a1628] to-[#17305b] text-white border-[#1f3a6d]">
        <Badge variant="sky">Curriculum Architecture</Badge>
        <h1 className="mt-3 font-display text-2xl sm:text-3xl font-extrabold">
          Complete Digital Marketing Academy Overview
        </h1>
        <p className="mt-2 max-w-3xl text-sm text-slate-300 leading-relaxed">
          Engineered as a practical institute—not a passive blog. Progress from absolute beginner fundamentals to internship-ready and entry-level executive competency across 10 core modules, 15 portfolio deliverables, and 23 supplementary specialist topics.
        </p>

        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
          <div className="rounded-xl bg-white/10 p-4 border border-white/15">
            <div className="text-xs text-sky-200">Total Core Target</div>
            <div className="mt-1 font-display text-2xl font-extrabold">{TOTAL_PROGRAM_HOURS} hrs</div>
            <div className="text-[11px] text-slate-300">{TOTAL_CORE_MODULE_HOURS}h modules + {PORTFOLIO_CAPSTONE_EXTRA_HOURS}h portfolio</div>
          </div>
          <div className="rounded-xl bg-white/10 p-4 border border-white/15">
            <div className="text-xs text-amber-200">Theory Share (25%)</div>
            <div className="mt-1 font-display text-2xl font-extrabold">{TARGET_THEORY_HOURS} hrs</div>
            <div className="text-[11px] text-slate-300">Frameworks, glossary & notes</div>
          </div>
          <div className="rounded-xl bg-white/10 p-4 border border-white/15">
            <div className="text-xs text-emerald-200">Practical Share (75%)</div>
            <div className="mt-1 font-display text-2xl font-extrabold">{TARGET_PRACTICAL_HOURS} hrs</div>
            <div className="text-[11px] text-slate-300">Tutorials, audits, labs & portfolio</div>
          </div>
          <div className="rounded-xl bg-white/10 p-4 border border-white/15">
            <div className="text-xs text-indigo-200">Supplementary Track</div>
            <div className="mt-1 font-display text-2xl font-extrabold">{SUPPLEMENTARY_MODULES.length} tracks</div>
            <div className="text-[11px] text-slate-300">23 specialist bonus skills</div>
          </div>
        </div>
      </div>

      {/* Career Roles Prepared For */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {[
          { title: 'Digital Marketing Intern', desc: 'Full-funnel foundations, reporting sheets, Canva creatives, basic SEO & social support.', icon: Target },
          { title: 'SEO / Content / Social Intern', desc: 'Keyword research, on-page audits, Search Console checks, content calendars, Reels scripting.', icon: Layers },
          { title: 'Junior Digital Marketing Executive', desc: 'Google & Meta campaign planning, GA4/UTM tracking, email/CRM workflows, AI QA systems.', icon: Briefcase },
        ].map((r) => (
          <div key={r.title} className="app-card p-5">
            <r.icon className="h-5 w-5 text-blue-600" />
            <h3 className="mt-2 font-display text-base font-bold text-primary">{r.title}</h3>
            <p className="mt-1 text-xs text-secondary leading-relaxed">{r.desc}</p>
          </div>
        ))}
      </div>

      {/* Hour Allocation Breakdown Table */}
      <div className="app-card p-6">
        <h2 className="font-display text-lg font-bold text-primary mb-4">120-Hour Core Curriculum Allocation</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-subtle text-xs uppercase text-muted">
                <th className="py-2.5 pr-4">Module</th>
                <th className="py-2.5 px-3">Total</th>
                <th className="py-2.5 px-3">Theory (25%)</th>
                <th className="py-2.5 px-3">Practical (75%)</th>
                <th className="py-2.5 px-3">Final Deliverable</th>
                <th className="py-2.5 pl-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-subtle">
              {CORE_MODULES.map((m) => (
                <tr key={m.id} className="hover:bg-surface-muted/60">
                  <td className="py-3 pr-4">
                    <div className="font-semibold text-primary">{m.code}: {m.shortTitle}</div>
                    <div className="text-xs text-muted">{m.chapters.length} chapters · {m.assignments.length} assignments</div>
                  </td>
                  <td className="py-3 px-3 font-medium text-primary">{m.durationHours}h</td>
                  <td className="py-3 px-3 text-amber-600 dark:text-amber-400">{m.theoryHours}h</td>
                  <td className="py-3 px-3 text-emerald-600 dark:text-emerald-400">{m.practicalHours}h</td>
                  <td className="py-3 px-3 text-xs text-secondary">{m.finalDeliverableTitle}</td>
                  <td className="py-3 pl-3 text-right">
                    <button
                      onClick={() => navigate(`/modules/${m.id}`)}
                      className="text-xs font-semibold text-blue-600 hover:underline inline-flex items-center gap-1"
                    >
                      Open <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
              <tr className="bg-blue-500/5 font-semibold">
                <td className="py-3 pr-4">
                  <div className="text-primary">PORTFOLIO & FINAL PRACTICE</div>
                  <div className="text-xs font-normal text-muted">Refinement, mock interviews, recruiter share page</div>
                </td>
                <td className="py-3 px-3">{PORTFOLIO_CAPSTONE_EXTRA_HOURS}h</td>
                <td className="py-3 px-3 text-amber-600">0h</td>
                <td className="py-3 px-3 text-emerald-600">{PORTFOLIO_CAPSTONE_EXTRA_HOURS}h</td>
                <td className="py-3 px-3 text-xs text-secondary">15-Project Live Portfolio</td>
                <td className="py-3 pl-3 text-right">
                  <button onClick={() => navigate('/portfolio')} className="text-xs font-semibold text-blue-600 hover:underline">
                    Build →
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Honesty & Quality Commitment */}
      <div className="app-card p-6 border-l-4 border-l-emerald-500">
        <div className="flex items-start gap-3">
          <ShieldCheck className="h-6 w-6 text-emerald-600 shrink-0 mt-0.5" />
          <div>
            <h3 className="font-display text-base font-bold text-primary">Academic Integrity & Tool Transparency</h3>
            <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2 text-xs text-secondary">
              <div className="flex items-start gap-2"><CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" /> Free vs paid tools are explicitly labeled inside every tutorial.</div>
              <div className="flex items-start gap-2"><CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" /> Paid ads modules never force spending money—simulations are included.</div>
              <div className="flex items-start gap-2"><CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" /> Portfolio clearly distinguishes Simulated vs Real campaign work.</div>
              <div className="flex items-start gap-2"><CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" /> Job readiness requires completed assignments, quizzes & portfolio proof.</div>
            </div>
          </div>
        </div>
      </div>

      {/* Supplementary Tracks */}
      <div className="app-card p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <Badge variant="indigo">Supplementary Professional Skills (Separate from 120h Core)</Badge>
            <h2 className="mt-2 font-display text-lg font-bold text-primary">23 Additional Specialist Chapters</h2>
          </div>
          <Clock className="h-5 w-5 text-indigo-500" />
        </div>
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {SUPPLEMENTARY_MODULES.map((m) => (
            <button
              key={m.id}
              onClick={() => navigate(`/modules/${m.id}`)}
              className="rounded-xl border border-subtle bg-surface-muted p-4 text-left hover:border-indigo-400 transition"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400">{m.code}</span>
                <span className="text-xs text-muted">{m.durationHours}h optional</span>
              </div>
              <div className="mt-1 font-display text-sm font-bold text-primary">{m.title}</div>
              <p className="mt-1 text-xs text-secondary line-clamp-2">{m.description}</p>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
