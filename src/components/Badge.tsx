import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'blue' | 'sky' | 'emerald' | 'amber' | 'rose' | 'indigo' | 'slate' | 'navy';
  size?: 'sm' | 'md';
  className?: string;
}

const variantMap: Record<NonNullable<BadgeProps['variant']>, string> = {
  blue: 'bg-blue-500/12 text-blue-700 dark:text-blue-300 border-blue-500/25',
  sky: 'bg-sky-500/12 text-sky-700 dark:text-sky-300 border-sky-500/25',
  emerald: 'bg-emerald-500/12 text-emerald-700 dark:text-emerald-300 border-emerald-500/25',
  amber: 'bg-amber-500/12 text-amber-700 dark:text-amber-300 border-amber-500/25',
  rose: 'bg-rose-500/12 text-rose-700 dark:text-rose-300 border-rose-500/25',
  indigo: 'bg-indigo-500/12 text-indigo-700 dark:text-indigo-300 border-indigo-500/25',
  slate: 'bg-slate-500/10 text-slate-700 dark:text-slate-300 border-slate-400/25',
  navy: 'bg-[#0a1628] text-white border-[#1b3156]',
};

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'slate',
  size = 'sm',
  className = '',
}) => (
  <span
    className={`inline-flex items-center gap-1 rounded-full border font-medium whitespace-nowrap ${
      size === 'sm' ? 'px-2.5 py-0.5 text-xs' : 'px-3 py-1 text-xs'
    } ${variantMap[variant]} ${className}`}
  >
    {children}
  </span>
);
