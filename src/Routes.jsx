import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import AboutSoulStoryPage from './pages/about-soul-story-spiritual-journey';
import LearningHubWisdomPortal from './pages/learning-hub-wisdom-portal';
import TestimonialsPage from './pages/testimonials-success-energies-gallery';
import CalendarSacredSchedulingPortal from './pages/calendar-sacred-scheduling-portal';
import HomePage from './pages/homepage-chakra-energy-assessment-portal';
import CommunityEnergyCircleShowcase from './pages/community-energy-circle-showcase';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your route here */}
        <Route path="/" element={<AboutSoulStoryPage />} />
        <Route path="/about-soul-story-spiritual-journey" element={<AboutSoulStoryPage />} />
        <Route path="/learning-hub-wisdom-portal" element={<LearningHubWisdomPortal />} />
        <Route path="/testimonials-success-energies-gallery" element={<TestimonialsPage />} />
        <Route path="/calendar-sacred-scheduling-portal" element={<CalendarSacredSchedulingPortal />} />
        <Route path="/homepage-chakra-energy-assessment-portal" element={<HomePage />} />
        <Route path="/community-energy-circle-showcase" element={<CommunityEnergyCircleShowcase />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;