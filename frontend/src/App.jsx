
import React from 'react';
import { ABTestProvider } from './components/ABTestProvider';
import { ConversionTracker } from './components/ConversionTracker';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { SocialProofBar } from './components/SocialProofBar';
import { UrgencySection } from './components/UrgencySection';
import { GamesSection } from './components/GamesSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { SocialProofSection } from './components/SocialProofSection';
import { FrictionReducerSection } from './components/FrictionReducerSection';
import { FinalCTASection } from './components/FinalCTASection';
import { Footer } from './components/Footer';
import { MobileStickyCTA } from './components/MobileStickyCTA';
import { ExitIntentPopup } from './components/ExitIntentPopup';
import { WhatsAppButton } from './components/WhatsAppButton';

function AppContent() {
  return (
    <div className="min-h-screen bg-zinc-950 text-white font-sans selection:bg-yellow-500 selection:text-white overflow-x-hidden relative">
      {/* Cinematic Overlays (Constant across funnel) */}
      <div className="fixed inset-0 pointer-events-none z-[50] opacity-20 mix-blend-overlay"
        style={{ backgroundImage: 'url("https://www.transparenttextures.com/patterns/stardust.png")' }}>
      </div>
      <div className="fixed inset-0 pointer-events-none z-[40] bg-[radial-gradient(circle_at_center,transparent_40%,rgba(0,0,0,0.8)_100%)]"></div>

      <Header />

      <main>
        <HeroSection />
        <SocialProofBar />
        <UrgencySection />
        <GamesSection />
        <HowItWorksSection />
        <SocialProofSection />
        <FrictionReducerSection />
        <FinalCTASection />
      </main>

      <Footer />

      {/* Conversion Overlays */}
      <MobileStickyCTA />
      <ExitIntentPopup />
      <WhatsAppButton />
    </div>
  );
}

export default function App() {
  return (
    <ABTestProvider>
      <ConversionTracker>
        <AppContent />
      </ConversionTracker>
    </ABTestProvider>
  );
}
