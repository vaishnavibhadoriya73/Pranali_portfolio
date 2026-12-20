import { useCallback, useEffect, useState } from 'react';
import { Check } from 'lucide-react';
import { About } from './components/About';
import { Achievements } from './components/Achievements';
import { Certifications } from './components/Certifications';
import { Contact } from './components/Contact';
import { Experience } from './components/Experience';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { Projects } from './components/Projects';
import { ResumeModal } from './components/ResumeModal';
import { ScrollProgress } from './components/ScrollProgress';
import { Skills } from './components/Skills';

export default function App() {
  const [resumeOpen, setResumeOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2800);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  return (
    <div className="min-h-screen bg-[#100D19] text-[#F5F3FF]">
      <ScrollProgress />
      <Navbar onOpenResume={() => setResumeOpen(true)} />

      <main>
        <Hero onResumeDownloaded={() => showToast('Downloading Pranali Fande Resume PDF...')} />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Certifications />
        <Achievements />
        <Contact onNotify={showToast} />
      </main>

      <Footer />

      <ResumeModal
        open={resumeOpen}
        onClose={() => setResumeOpen(false)}
        onDownload={() => showToast('Downloading Pranali Fande Resume PDF...')}
      />

      {/* Subtle transient confirmation toast */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 inline-flex items-center gap-2.5 px-5 py-3 rounded-xl bg-[#211B30]/95 backdrop-blur-xl border border-[#D8B4FE]/35 text-sm font-medium text-[#F5F3FF] shadow-2xl whitespace-nowrap"
        >
          <Check className="w-4 h-4 text-[#D8B4FE]" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
