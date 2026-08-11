import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { CloudArchitecture } from './components/CloudArchitecture';
import { SkillsSection } from './components/SkillsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ExperienceTimeline } from './components/ExperienceTimeline';
import { ContactSection } from './components/ContactSection';
import { AiAssistantDrawer } from './components/AiAssistantDrawer';
import { ResumeModal } from './components/ResumeModal';
import { Footer } from './components/Footer';
import { Language } from './types';

export default function App() {
  const [darkMode, setDarkMode] = useState<boolean>(true);
  const [language, setLanguage] = useState<Language>('en');
  const [aiAssistantOpen, setAiAssistantOpen] = useState<boolean>(false);
  const [resumeModalOpen, setResumeModalOpen] = useState<boolean>(false);

  // Sync dark class on root document
  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [darkMode]);

  // Ping backend analytics on page visit
  useEffect(() => {
    fetch('/api/analytics/ping', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ path: window.location.pathname })
    }).catch(() => {});
  }, []);

  return (
    <div className="min-h-screen bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 font-sans selection:bg-blue-500 selection:text-white transition-colors duration-300">
      
      {/* Sticky Navigation Bar */}
      <Navbar
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        language={language}
        setLanguage={setLanguage}
        onOpenAiAssistant={() => setAiAssistantOpen(true)}
        onOpenResumeModal={() => setResumeModalOpen(true)}
      />

      {/* Main Content Sections */}
      <main id="main-content" tabIndex={-1} className="focus:outline-none">
        <Hero
          language={language}
          onOpenResumeModal={() => setResumeModalOpen(true)}
        />

        <SkillsSection language={language} />

        <CloudArchitecture language={language} />

        <ProjectsSection language={language} />

        <ExperienceTimeline language={language} />

        <ContactSection language={language} />
      </main>

      {/* Footer */}
      <Footer language={language} />

      {/* Floating Action Button for AI Assistant */}
      <div className="fixed bottom-6 right-6 z-30">
        <button
          onClick={() => setAiAssistantOpen(true)}
          className="flex items-center gap-2 px-4 py-3 rounded-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-xl shadow-indigo-600/30 hover:scale-105 transition-all focus:outline-none focus:ring-2 focus:ring-indigo-500"
          title="Ask AI Assistant"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-amber-400"></span>
          </span>
          <span>Ask Brian's AI</span>
        </button>
      </div>

      {/* Modals & Drawers */}
      <AiAssistantDrawer
        isOpen={aiAssistantOpen}
        onClose={() => setAiAssistantOpen(false)}
        language={language}
      />

      <ResumeModal
        isOpen={resumeModalOpen}
        onClose={() => setResumeModalOpen(false)}
      />

    </div>
  );
}
