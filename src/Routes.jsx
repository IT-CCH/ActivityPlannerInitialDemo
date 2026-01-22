import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import AIRecommendations from './pages/ai-recommendations';
import ActivityDetails from './pages/activity-details';
import Dashboard from './pages/dashboard';
import ReportsDashboard from './pages/reports-dashboard';
import ActivityCalendar from './pages/activity-calendar';
import ResidentManagement from './pages/resident-management';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your route here */}
        <Route path="/" element={<ActivityCalendar />} />
        <Route path="/ai-recommendations" element={<AIRecommendations />} />
        <Route path="/activity-details" element={<ActivityDetails />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/reports-dashboard" element={<ReportsDashboard />} />
        <Route path="/activity-calendar" element={<ActivityCalendar />} />
        <Route path="/resident-management" element={<ResidentManagement />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;
