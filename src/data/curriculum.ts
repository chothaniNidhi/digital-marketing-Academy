import { Module, Lesson, PracticalAssignment, QAItem } from '../types/lms';
import { module1 } from './modules/module1';
import { module2 } from './modules/module2';
import { module3 } from './modules/module3';
import { module4 } from './modules/module4';
import { module5 } from './modules/module5';
import { module6 } from './modules/module6';
import { module7 } from './modules/module7';
import { module8 } from './modules/module8';
import { module9 } from './modules/module9';
import { module10 } from './modules/module10';
import { supplementaryModules } from './modules/supplementary';

export const CORE_MODULES: Module[] = [
  module1,
  module2,
  module3,
  module4,
  module5,
  module6,
  module7,
  module8,
  module9,
  module10,
];

export const SUPPLEMENTARY_MODULES: Module[] = supplementaryModules;

export const ALL_MODULES: Module[] = [...CORE_MODULES, ...SUPPLEMENTARY_MODULES];

export const TOTAL_CORE_MODULE_HOURS = CORE_MODULES.reduce((sum, m) => sum + m.durationHours, 0); // 110h
export const PORTFOLIO_CAPSTONE_EXTRA_HOURS = 10; // Remaining 10h for portfolio dev & final practice
export const TOTAL_PROGRAM_HOURS = TOTAL_CORE_MODULE_HOURS + PORTFOLIO_CAPSTONE_EXTRA_HOURS; // 120h
export const TARGET_THEORY_HOURS = 30; // 25% of 120h
export const TARGET_PRACTICAL_HOURS = 90; // 75% of 120h

export function getModuleById(moduleId: string): Module | undefined {
  return ALL_MODULES.find((m) => m.id === moduleId);
}

export function getAllCoreLessons(): Lesson[] {
  return CORE_MODULES.flatMap((m) => m.chapters.flatMap((c) => c.lessons));
}

export function getAllLessons(): Lesson[] {
  return ALL_MODULES.flatMap((m) => m.chapters.flatMap((c) => c.lessons));
}

export function getLessonById(lessonId: string): { lesson: Lesson; module: Module; chapterId: string } | undefined {
  for (const mod of ALL_MODULES) {
    for (const ch of mod.chapters) {
      const lesson = ch.lessons.find((l) => l.id === lessonId);
      if (lesson) {
        return { lesson, module: mod, chapterId: ch.id };
      }
    }
  }
  return undefined;
}

export function getAllAssignments(): (PracticalAssignment & { moduleTitle: string; moduleCode: string })[] {
  return ALL_MODULES.flatMap((m) =>
    m.assignments.map((a) => ({ ...a, moduleTitle: m.shortTitle, moduleCode: m.code }))
  );
}

export function getAllCoreAssignments(): (PracticalAssignment & { moduleTitle: string; moduleCode: string })[] {
  return CORE_MODULES.flatMap((m) =>
    m.assignments.map((a) => ({ ...a, moduleTitle: m.shortTitle, moduleCode: m.code }))
  );
}

export function getAllQAItems(): (QAItem & { moduleTitle: string; lessonTitle?: string })[] {
  return ALL_MODULES.flatMap((m) =>
    m.chapters.flatMap((c) =>
      c.lessons.flatMap((l) =>
        l.qaItems.map((q) => ({ ...q, moduleTitle: m.shortTitle, lessonTitle: l.title }))
      )
    )
  );
}

export function getAllGlossaryTerms(): { term: string; definition: string; example?: string; moduleId: string; lessonId: string }[] {
  const seen = new Set<string>();
  const results: { term: string; definition: string; example?: string; moduleId: string; lessonId: string }[] = [];
  for (const mod of ALL_MODULES) {
    for (const ch of mod.chapters) {
      for (const lesson of ch.lessons) {
        for (const item of lesson.sections.importantTerminology) {
          const key = item.term.toLowerCase();
          if (!seen.has(key)) {
            seen.add(key);
            results.push({ ...item, moduleId: mod.id, lessonId: lesson.id });
          }
        }
      }
    }
  }
  return results;
}
