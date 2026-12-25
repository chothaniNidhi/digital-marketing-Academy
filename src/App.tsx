import React from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { DashboardPage } from './pages/DashboardPage';
import { CourseOverviewPage } from './pages/CourseOverviewPage';
import { RoadmapPage } from './pages/RoadmapPage';
import { ModulesListPage } from './pages/ModulesListPage';
import { ModuleDetailPage } from './pages/ModuleDetailPage';
import { ChapterDetailPage } from './pages/ChapterDetailPage';
import { LessonPage } from './pages/LessonPage';
import { StudyNotesPage } from './pages/StudyNotesPage';
import { ToolsPage } from './pages/ToolsPage';
import { AssignmentsPage } from './pages/AssignmentsPage';
import { WorkspacePage } from './pages/WorkspacePage';
import { QAPage } from './pages/QAPage';
import { QuizzesPage } from './pages/QuizzesPage';
import { ProgressPage } from './pages/ProgressPage';
import { RevisionCentrePage } from './pages/RevisionCentrePage';
import { PortfolioPage } from './pages/PortfolioPage';
import { PortfolioSharePage } from './pages/PortfolioSharePage';
import { InterviewPrepPage } from './pages/InterviewPrepPage';
import { JobReadinessPage } from './pages/JobReadinessPage';
import { PersonalNotesPage } from './pages/PersonalNotesPage';
import { SettingsPage } from './pages/SettingsPage';

export default function App() {
  return (
    <Routes>
      {/* Clean recruiter-facing portfolio view outside LMS sidebar */}
      <Route path="/portfolio/share" element={<PortfolioSharePage />} />

      {/* Main LMS Shell with all 20 required pages */}
      <Route element={<Layout />}>
        <Route index element={<DashboardPage />} />
        <Route path="/overview" element={<CourseOverviewPage />} />
        <Route path="/roadmap" element={<RoadmapPage />} />
        <Route path="/modules" element={<ModulesListPage />} />
        <Route path="/modules/:moduleId" element={<ModuleDetailPage />} />
        <Route path="/modules/:moduleId/chapters/:chapterId" element={<ChapterDetailPage />} />
        <Route path="/lessons/:lessonId" element={<LessonPage />} />
        <Route path="/study-notes" element={<StudyNotesPage />} />
        <Route path="/tools" element={<ToolsPage />} />
        <Route path="/assignments" element={<AssignmentsPage />} />
        <Route path="/workspace" element={<WorkspacePage />} />
        <Route path="/qa" element={<QAPage />} />
        <Route path="/quizzes" element={<QuizzesPage />} />
        <Route path="/progress" element={<ProgressPage />} />
        <Route path="/revision" element={<RevisionCentrePage />} />
        <Route path="/portfolio" element={<PortfolioPage />} />
        <Route path="/interviews" element={<InterviewPrepPage />} />
        <Route path="/readiness" element={<JobReadinessPage />} />
        <Route path="/notes" element={<PersonalNotesPage />} />
        <Route path="/settings" element={<SettingsPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}
