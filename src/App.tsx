import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { SLIDE_TITLES } from './data/presentationData';
import { EASE_SMOOTH } from './components/SlidePrimitives';
import {
  Slide01Cover,
  Slide02Plan,
  Slide03EEI,
  Slide04Anomalies,
  Slide05Concentrations,
  Slide06CarbonBudget,
  Slide07Sectors,
  Slide08Geopolitics,
} from './components/SlidesPart1';
import {
  Slide09Oceans,
  Slide10TippingPoints,
  Slide11HumanImpacts,
  Slide12Solutions,
  Slide13Governance,
  Slide14Conclusion,
  Slide15Closing,
} from './components/SlidesPart2';

export default function App() {
  const [currentSlide, setCurrentSlide] = useState<number>(0);
  const [slideDirection, setSlideDirection] = useState<number>(1);
  const touchStartX = useRef<number | null>(null);

  const totalSlides = SLIDE_TITLES.length;

  const navigateToSlide = useCallback(
    (index: number) => {
      const clamped = Math.max(0, Math.min(totalSlides - 1, index));
      if (clamped === currentSlide) return;
      setSlideDirection(clamped > currentSlide ? 1 : -1);
      setCurrentSlide(clamped);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [totalSlides, currentSlide]
  );

  // Keyboard navigation (Left / Right / PageUp / PageDown)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      ) {
        return;
      }
      if (e.key === 'ArrowRight' || e.key === 'PageDown') {
        e.preventDefault();
        navigateToSlide(currentSlide + 1);
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        navigateToSlide(currentSlide - 1);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [currentSlide, navigateToSlide]);

  const handleTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length === 1) {
      touchStartX.current = e.touches[0].clientX;
    }
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX;
    if (typeof endX !== 'number') return;
    const dx = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(dx) > 48) {
      navigateToSlide(dx < 0 ? currentSlide + 1 : currentSlide - 1);
    }
  };

  const slides: React.ReactNode[] = [
    <Slide01Cover key="s0" />,
    <Slide02Plan key="s1" onNavigateSlide={navigateToSlide} />,
    <Slide03EEI key="s2" />,
    <Slide04Anomalies key="s3" />,
    <Slide05Concentrations key="s4" />,
    <Slide06CarbonBudget key="s5" />,
    <Slide07Sectors key="s6" />,
    <Slide08Geopolitics key="s7" />,
    <Slide09Oceans key="s8" />,
    <Slide10TippingPoints key="s9" />,
    <Slide11HumanImpacts key="s10" />,
    <Slide12Solutions key="s11" />,
    <Slide13Governance key="s12" />,
    <Slide14Conclusion key="s13" />,
    <Slide15Closing key="s14" onNavigateSlide={navigateToSlide} />,
  ];

  return (
    <MotionConfig reducedMotion="user">
      <div
        className="min-h-screen bg-[#EEF2F6] text-[#1E293B] flex flex-col justify-center py-5 sm:py-8 px-3 sm:px-6"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <main className="w-full max-w-[1120px] mx-auto flex flex-col items-center">
          {/* Active Slide Stage */}
          <div className="w-full overflow-hidden">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={currentSlide}
                initial={{ opacity: 0, x: slideDirection * 32 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: slideDirection * -32 }}
                transition={{ duration: 0.28, ease: EASE_SMOOTH }}
                className="w-full"
              >
                {slides[currentSlide]}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Only the 2 slide navigation buttons below */}
          <div className="no-print mt-5 w-full flex items-center justify-between gap-4 rounded-xl border border-[#DCE4EE] bg-white px-4 py-3 shadow-xs">
            <button
              type="button"
              onClick={() => navigateToSlide(currentSlide - 1)}
              disabled={currentSlide === 0}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#D4DDE7] bg-[#F8FAFC] hover:bg-[#EDF5FA] disabled:opacity-40 disabled:pointer-events-none px-4 py-2 text-xs sm:text-sm font-semibold text-[#1E293B] transition-colors cursor-pointer whitespace-nowrap"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Précédent</span>
            </button>

            <span className="text-xs sm:text-sm font-semibold text-[#475569] tabular-nums select-none">
              {currentSlide + 1} / {totalSlides}
            </span>

            <button
              type="button"
              onClick={() => navigateToSlide(currentSlide + 1)}
              disabled={currentSlide === totalSlides - 1}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#1D6F96] hover:bg-[#15597A] disabled:opacity-40 disabled:pointer-events-none px-4 py-2 text-xs sm:text-sm font-semibold text-white transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Suivant</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </main>
      </div>
    </MotionConfig>
  );
}
