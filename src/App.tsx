import React, { useState, useEffect } from 'react';
import { PageRoute } from './types';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { GlobalSearchModal } from './components/GlobalSearchModal';
import { StudentPortalModal } from './components/StudentPortalModal';
import { FacultyPortalModal } from './components/FacultyPortalModal';
import { ApplyModal } from './components/ApplyModal';
import { VirtualTourModal } from './components/VirtualTourModal';

// Pages
import { HomeView } from './pages/HomeView';
import { AboutView } from './pages/AboutView';
import { AcademicsView } from './pages/AcademicsView';
import { AdmissionsView } from './pages/AdmissionsView';
import { CampusLifeView } from './pages/CampusLifeView';
import { ResearchView } from './pages/ResearchView';
import { PeopleView } from './pages/PeopleView';
import { ContactView } from './pages/ContactView';

export default function App() {
  const [currentRoute, setCurrentRoute] = useState<PageRoute>('home');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isStudentPortalOpen, setIsStudentPortalOpen] = useState(false);
  const [isFacultyPortalOpen, setIsFacultyPortalOpen] = useState(false);
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);
  const [isVirtualTourOpen, setIsVirtualTourOpen] = useState(false);

  // Scroll to top whenever route changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentRoute]);

  const handleNavigate = (route: PageRoute) => {
    setCurrentRoute(route);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans selection:bg-[#00b2e2]/30 selection:text-[#0a233f]">
      {/* Global Header & Nav */}
      <Header
        currentRoute={currentRoute}
        onNavigate={handleNavigate}
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenStudentPortal={() => setIsStudentPortalOpen(true)}
        onOpenFacultyPortal={() => setIsFacultyPortalOpen(true)}
        onOpenApplyModal={() => setIsApplyModalOpen(true)}
      />

      {/* Main Content Area */}
      <main className="flex-1">
        {currentRoute === 'home' && (
          <HomeView
            onNavigate={handleNavigate}
            onOpenApplyModal={() => setIsApplyModalOpen(true)}
            onOpenVirtualTour={() => setIsVirtualTourOpen(true)}
          />
        )}

        {currentRoute === 'about' && <AboutView />}

        {currentRoute === 'academics' && (
          <AcademicsView onOpenApplyModal={() => setIsApplyModalOpen(true)} />
        )}

        {currentRoute === 'admissions' && (
          <AdmissionsView
            onOpenApplyModal={() => setIsApplyModalOpen(true)}
            onOpenVirtualTour={() => setIsVirtualTourOpen(true)}
          />
        )}

        {currentRoute === 'campus-life' && <CampusLifeView />}

        {currentRoute === 'research' && <ResearchView />}

        {currentRoute === 'people' && <PeopleView />}

        {currentRoute === 'contact' && <ContactView />}
      </main>

      {/* Global University Footer */}
      <Footer
        onNavigate={handleNavigate}
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenStudentPortal={() => setIsStudentPortalOpen(true)}
        onOpenFacultyPortal={() => setIsFacultyPortalOpen(true)}
        onOpenApplyModal={() => setIsApplyModalOpen(true)}
        onOpenVirtualTour={() => setIsVirtualTourOpen(true)}
      />

      {/* Overlays & Modals */}
      <GlobalSearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onNavigate={(route) => {
          setIsSearchOpen(false);
          handleNavigate(route);
        }}
      />

      <StudentPortalModal
        isOpen={isStudentPortalOpen}
        onClose={() => setIsStudentPortalOpen(false)}
      />

      <FacultyPortalModal
        isOpen={isFacultyPortalOpen}
        onClose={() => setIsFacultyPortalOpen(false)}
      />

      <ApplyModal
        isOpen={isApplyModalOpen}
        onClose={() => setIsApplyModalOpen(false)}
      />

      <VirtualTourModal
        isOpen={isVirtualTourOpen}
        onClose={() => setIsVirtualTourOpen(false)}
      />
    </div>
  );
}
