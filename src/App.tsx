import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { SearchFilterProvider } from "@/contexts/search-filter-context";
import { MobileNavProvider, MobileNavSheet } from "@/components/layout/mobile-nav-sheet";
import { SidebarNav } from "@/components/layout/sidebar-nav";
import { TopBar } from "@/components/layout/top-bar";
import { Overview } from "@/pages/overview";
import { Resume } from "@/pages/resume";
import { Experience } from "@/pages/experience";
import { Education } from "@/pages/education";
import { Projects } from "@/pages/projects";
import { ProjectDetail } from "@/pages/project-detail";
import { Reading } from "@/pages/reading";
import { Interests } from "@/pages/interests";
import { Media } from "@/pages/media";
import { Photos } from "@/pages/photos";

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function Layout() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  return (
    <div className="relative min-h-screen">
      {/* Full-page landscape: semi-transparent (60%) and frosted (blurred) */}
      <div
        className="fixed inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url(/landscape-bg.png)",
          opacity: 0.6,
          filter: "blur(12px)",
          transform: "scale(1.08)",
        }}
        aria-hidden
      />
      {/* All content on top of the frosted image */}
      <div className="relative z-10 flex min-h-screen flex-col md:flex-row">
        <div className="hidden md:block">
          <SidebarNav
            collapsed={sidebarCollapsed}
            onCollapsedChange={setSidebarCollapsed}
          />
        </div>
        <div className="main-content-bg flex flex-1 flex-col min-w-0">
          <TopBar />
          <main className="flex-1">
            <ScrollToTop />
            <Routes>
              <Route path="/" element={<Overview />} />
              <Route path="/resume" element={<Resume />} />
              <Route path="/experience" element={<Experience />} />
              <Route path="/education" element={<Education />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/projects/:id" element={<ProjectDetail />} />
              <Route path="/reading" element={<Reading />} />
              <Route path="/interests" element={<Interests />} />
              <Route path="/media" element={<Media />} />
              <Route path="/photos" element={<Photos />} />
            </Routes>
          </main>
        </div>
        <MobileNavSheet />
      </div>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <SearchFilterProvider>
        <MobileNavProvider>
          <Layout />
        </MobileNavProvider>
      </SearchFilterProvider>
    </BrowserRouter>
  );
}

export default App;
