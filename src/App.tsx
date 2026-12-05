import React, { useState, useRef, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ExecutiveBoard } from './components/ExecutiveBoard';
import { DeliberationArena } from './components/DeliberationArena';
import { ComparisonSection } from './components/ComparisonSection';
import { HealthScorecard } from './components/HealthScorecard';
import { RoiCalculator } from './components/RoiCalculator';
import { ArchitectureFeatures } from './components/ArchitectureFeatures';
import { TestimonialsSection } from './components/TestimonialsSection';
import { Pricing } from './components/Pricing';
import { FaqSection } from './components/FaqSection';
import { ConversionCta } from './components/ConversionCta';
import { Footer } from './components/Footer';
import { WaitlistModal } from './components/WaitlistModal';
import { Toast } from './components/Toast';
import { captureUtmParams } from './utils/utm';

export const App: React.FC = () => {
  const [waitlistOpen, setWaitlistOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    // Initial UTM capture & attribution synchronization on mount
    captureUtmParams();

    return () => {
      if (toastTimerRef.current) {
        clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const showToast = (msg: string) => {
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current);
    }
    setToastMessage(msg);
    toastTimerRef.current = setTimeout(() => {
      setToastMessage(null);
      toastTimerRef.current = null;
    }, 4500);
  };

  const handleWaitlistSuccess = (email: string, alreadyRegistered?: boolean) => {
    if (alreadyRegistered) {
      showToast(`${email} recognized. Directing to venture workspace.`);
    } else {
      showToast(`Workspace initialized for ${email}. Directing to setup.`);
    }
  };

  return (
    <div className="min-h-screen bg-[#fafbfc] text-slate-800 relative selection:bg-blue-600 selection:text-white bg-grid-subtle">
      <div className="relative z-10 flex flex-col min-h-screen">
        <Navbar onOpenWaitlist={() => setWaitlistOpen(true)} />
        <main className="flex-1">
          <Hero
            onOpenWaitlist={() => setWaitlistOpen(true)}
            onNotifySuccess={(email, alreadyRegistered) => {
              if (alreadyRegistered) {
                showToast(`${email} recognized. Directing to command center.`);
              } else {
                showToast(`Workspace provisioned for ${email}. Welcome to ProXtart.`);
              }
            }}
          />
          <ExecutiveBoard />
          <DeliberationArena />
          <ComparisonSection onOpenWaitlist={() => setWaitlistOpen(true)} />
          <HealthScorecard />
          <RoiCalculator onOpenWaitlist={() => setWaitlistOpen(true)} />
          <ArchitectureFeatures />
          <TestimonialsSection />
          <Pricing onOpenWaitlist={() => setWaitlistOpen(true)} />
          <FaqSection />
          <ConversionCta
            onOpenWaitlist={() => setWaitlistOpen(true)}
            onShowToast={showToast}
          />
        </main>
        <Footer onOpenWaitlist={() => setWaitlistOpen(true)} />
      </div>

      {/* Global Modals & Notifications */}
      <WaitlistModal
        isOpen={waitlistOpen}
        onClose={() => setWaitlistOpen(false)}
        onSuccess={handleWaitlistSuccess}
      />
      <Toast message={toastMessage} />
    </div>
  );
};

export default App;
