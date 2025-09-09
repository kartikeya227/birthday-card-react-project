import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
// Tailwind styles are loaded via src/index.css

// Import all components
import LandingPage from './components/LandingPage/LandingPage';
import StoryPage1 from './components/StoryPage1/StoryPage1';
import StoryPage2 from './components/StoryPage2/StoryPage2';
import StoryPage3 from './components/StoryPage3/StoryPage3';
import StoryPage4 from './components/StoryPage4/StoryPage4';
import StoryPage5 from './components/StoryPage5/StoryPage5';
import StoryPage6 from './components/StoryPage6/StoryPage6';
import StoryPage7 from './components/StoryPage7/StoryPage7';
import StoryPage8 from './components/StoryPage8/StoryPage8';
import StoryPage9 from './components/StoryPage9/StoryPage9';
import StoryPage10 from './components/StoryPage10/StoryPage10';
import StoryPage11 from './components/StoryPage11/StoryPage11';
import StoryPage12 from './components/StoryPage12/StoryPage12';
import StoryPage13 from './components/StoryPage13/StoryPage13';
import StoryPage14 from './components/StoryPage14/StoryPage14';
import StoryPage15 from './components/StoryPage15/StoryPage15';
import FinalPage from './components/FinalPage/FinalPage';

function App() {
  const [currentStep, setCurrentStep] = useState(0);

  const goNext = () => {
    if (currentStep < 16) {
      setCurrentStep(currentStep + 1);
    }
  };

  const goBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const renderCurrentPage = () => {
    const pageProps = { goNext, goBack, currentStep };
    
    switch (currentStep) {
      case 0:
        return <LandingPage key={0} {...pageProps} />;
      case 1:
        return <StoryPage1 key={1} {...pageProps} />;
      case 2:
        return <StoryPage2 key={2} {...pageProps} />;
      case 3:
        return <StoryPage3 key={3} {...pageProps} />;
      case 4:
        return <StoryPage4 key={4} {...pageProps} />;
      case 5:
        return <StoryPage5 key={5} {...pageProps} />;
      case 6:
        return <StoryPage6 key={6} {...pageProps} />;
      case 7:
        return <StoryPage7 key={7} {...pageProps} />;
      case 8:
        return <StoryPage8 key={8} {...pageProps} />;
      case 9:
        return <StoryPage9 key={9} {...pageProps} />;
      case 10:
        return <StoryPage10 key={10} {...pageProps} />;
      case 11:
        return <StoryPage11 key={11} {...pageProps} />;
      case 12:
        return <StoryPage12 key={12} {...pageProps} />;
      case 13:
        return <StoryPage13 key={13} {...pageProps} />;
      case 14:
        return <StoryPage14 key={14} {...pageProps} />;
      case 15:
        return <StoryPage15 key={15} {...pageProps} />;
      case 16:
        return <FinalPage key={16} {...pageProps} />;
      default:
        return <LandingPage {...pageProps} />;
    }
  };

  const yearProgress = useMemo(() => {
    // Equal spacing per story step across the bar; keep labels 2001..2024
    const minYear = 2001;
    const maxYear = 2024;
    const totalStorySteps = 15; // steps 1..15
    const step = Math.max(0, Math.min(16, currentStep));
    let pct;
    if (step <= 0) pct = 0;
    else if (step >= 16) pct = 100;
    else pct = ((step - 1) / (totalStorySteps - 1)) * 100;

    // Visual ticks every 3 steps
    const ticks = [];
    for (let s = 1; s <= totalStorySteps; s += 3) {
      ticks.push({ step: s, left: ((s - 1) / (totalStorySteps - 1)) * 100 });
    }
    // Display-only mapped year
    const displayYear = Math.round(minYear + (pct / 100) * (maxYear - minYear));
    return { pct, year: displayYear, ticks, minYear, maxYear };
  }, [currentStep]);

  const milestones = useMemo(() => (
    [
      { step: 1, label: 'Birth Delhi' },
      { step: 2, label: 'Toddler years' },
      { step: 3, label: 'School Noida' },
      { step: 4, label: 'Family love' },
      { step: 5, label: 'Humor' },
      { step: 6, label: 'Commerce' },
      { step: 7, label: 'Delhi Univ' },
      { step: 8, label: 'College life' },
      { step: 9, label: 'First job' },
      { step: 10, label: 'Auditor' },
      { step: 11, label: 'Inspiration' },
      { step: 12, label: 'MBA prep' },
      { step: 13, label: 'IIM admit' },
      { step: 14, label: 'IIM life' },
      { step: 15, label: 'Alumni' },
    ]
  ), []);

  const maskVariants = {
    initial: { clipPath: 'circle(0% at 50% 50%)' },
    animate: { clipPath: 'circle(150% at 50% 50%)', transition: { duration: 0.6, ease: 'easeInOut' } },
    exit: { clipPath: 'circle(0% at 50% 50%)', transition: { duration: 0.4, ease: 'easeInOut' } },
  };

  return (
    <div className="App min-h-screen bg-gradient-to-br from-pastelPink-100 to-lavender-200 relative">
      {/* Aurora overlay */}
      <div className="aurora-overlay">
        <div className="aurora-blob pink" style={{ top: '-10%', left: '-10%' }} />
        <div className="aurora-blob lavender" style={{ bottom: '-20%', right: '-10%' }} />
        <div className="aurora-blob gold" style={{ top: '30%', right: '20%' }} />
      </div>

      {/* Timeline bar */}
      <div className="timeline-bar px-4" style={{ zIndex: 70 }}>
        <div className="relative" style={{ paddingBottom: 40 }}>
          <div className="timeline-track relative">
            <div className="timeline-fill" style={{ width: `${yearProgress.pct}%` }} />
            <div className="timeline-marker" style={{ left: `${yearProgress.pct}%` }} />
            {yearProgress.ticks.map(t => (
              <div key={t.left} style={{ position: 'absolute', left: `calc(${t.left}% - 1px)`, top: 0, height: '100%', width: '2px', background: 'rgba(0,0,0,0.15)' }} />
            ))}
          </div>
          {/* Milestones - positioned at exact step stops (kept inside date labels) */}
          <div className="relative">
            {milestones.filter(m => currentStep >= m.step).map((m) => {
              const totalStorySteps = 15;
              const pad = 2; // keep away from absolute edges to avoid label overlap
              const base = ((m.step - 1) / (totalStorySteps - 1)) * 100;
              const left = pad + (base * (100 - 2 * pad)) / 100;
              return (
                <motion.button
                  key={m.step}
                  className="timeline-milestone"
                  style={{ left: `${left}%` }}
                  onClick={() => setCurrentStep(m.step)}
                  initial={{ opacity: 0, y: -6, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.25 }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {m.label}
                </motion.button>
              );
            })}
          </div>
        </div>
        <div className="timeline-labels">
          <span>11 Sep {yearProgress.minYear}</span>
          <span>11 Sep {yearProgress.maxYear}</span>
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div key={currentStep} variants={maskVariants} initial="initial" animate="animate" exit="exit">
          {renderCurrentPage()}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

export default App;
