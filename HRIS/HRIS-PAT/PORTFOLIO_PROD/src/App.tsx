import { useState } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { CursorSpotlight } from './components/CursorSpotlight';
import { Sidebar } from './components/Sidebar';
import { HomePage } from './pages/HomePage';
import { ProjectsPage } from './pages/ProjectsPage';
import { PORTFOLIO_SLIDES } from './utils/slides';

export default function App() {
  const [activeSlide, setActiveSlide] = useState(0);
  const location = useLocation();
  const isArchive = location.pathname === '/projects';
  const currentSlide = PORTFOLIO_SLIDES[activeSlide] ?? PORTFOLIO_SLIDES[0];

  return (
    <div className="relative h-screen w-screen overflow-hidden md:p-2.5 flex [[data-theme=light]_&]:md:bg-[#F1F3F4] selection:bg-brand-muted/30 selection:text-brand-accent">
      <CursorSpotlight />

      {/* macOS-style Window Frame */}
      <div className="relative flex-1 h-full min-w-0 flex flex-col overflow-hidden md:rounded-2xl md:border md:border-brand-surface/55 md:bg-brand-bg/35 md:shadow-2xl md:shadow-black/40 [[data-theme=light]_&]:bg-[#FFFFFF] [[data-theme=light]_&]:md:border-[#DADCE0] [[data-theme=light]_&]:md:shadow-lg">
        {/* Top macOS Window Edge Bar (Desktop) */}
        <div className="hidden md:flex h-9 shrink-0 items-center justify-between px-4 border-b border-brand-surface/40 bg-brand-bg/70 backdrop-blur-md [[data-theme=light]_&]:bg-[#F8F9FA] [[data-theme=light]_&]:border-[#DADCE0]">
          {/* Traffic-Light Window Dots */}
          <div className="flex items-center gap-2" aria-hidden="true">
            <span className="w-3 h-3 rounded-full bg-[#FF5F56] border border-black/10" />
            <span className="w-3 h-3 rounded-full bg-[#FFBD2E] border border-black/10" />
            <span className="w-3 h-3 rounded-full bg-[#27C93F] border border-black/10" />
          </div>

          {/* Centered Window Title Pill */}
          <span className="text-[11px] font-semibold tracking-wide text-brand-muted">
            My React Portfolio
          </span>

          {/* Right Slide / Route Indicator */}
          <span className="text-[11px] font-mono font-semibold text-brand-muted w-16 text-right">
            {isArchive ? 'Archive' : `${currentSlide.number} / 0${PORTFOLIO_SLIDES.length}`}
          </span>
        </div>

        {/* Workspace Body: Collapsible Sidebar + Presentation Stage */}
        <div className="flex flex-1 min-h-0 overflow-hidden">
          <Sidebar activeSlide={activeSlide} onSelectSlide={setActiveSlide} />

          <main className="relative flex-1 h-full min-w-0 overflow-hidden">
            <Routes>
              <Route
                path="/"
                element={
                  <HomePage activeSlide={activeSlide} onSelectSlide={setActiveSlide} />
                }
              />
              <Route path="/projects" element={<ProjectsPage />} />
            </Routes>
          </main>
        </div>
      </div>
    </div>
  );
}
