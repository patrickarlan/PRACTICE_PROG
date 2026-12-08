import { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Hero } from '../components/Hero';
import { ProjectsSection } from '../components/ProjectsSection';
import { SkillsSection } from '../components/SkillsSection';
import { ContactSection } from '../components/ContactSection';
import { PORTFOLIO_SLIDES } from '../utils/slides';

interface HomePageProps {
  activeSlide: number;
  onSelectSlide: (index: number) => void;
}

export function HomePage({ activeSlide, onSelectSlide }: HomePageProps) {
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const wheelAccumRef = useRef(0);
  const wheelLockUntilRef = useRef(0);
  const wheelResetTimerRef = useRef<number | null>(null);
  const totalSlides = PORTFOLIO_SLIDES.length;

  useEffect(() => {
    return () => {
      if (wheelResetTimerRef.current !== null) {
        window.clearTimeout(wheelResetTimerRef.current);
      }
    };
  }, []);

  const goPrev = () => {
    onSelectSlide(Math.max(0, activeSlide - 1));
  };

  const goNext = () => {
    onSelectSlide(Math.min(totalSlides - 1, activeSlide + 1));
  };

  // Keyboard Left/Right Arrow navigation between slides
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }

      if (e.key === 'ArrowRight') {
        onSelectSlide(Math.min(totalSlides - 1, activeSlide + 1));
      } else if (e.key === 'ArrowLeft') {
        onSelectSlide(Math.max(0, activeSlide - 1));
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeSlide, onSelectSlide, totalSlides]);

  // Touch horizontal swipe support
  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    const touch = e.touches[0];
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!touchStartRef.current) return;
    const touch = e.changedTouches[0];
    const dx = touch.clientX - touchStartRef.current.x;
    const dy = touch.clientY - touchStartRef.current.y;
    touchStartRef.current = null;

    if (Math.abs(dx) > 75 && Math.abs(dx) > Math.abs(dy) * 1.5) {
      if (dx < 0) {
        goNext();
      } else {
        goPrev();
      }
    }
  };

  // Trackpad two-finger horizontal swipe with accumulated threshold & inertia lock
  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    const now = Date.now();
    if (now < wheelLockUntilRef.current) {
      wheelAccumRef.current = 0;
      return;
    }

    // Ignore minor/diagonal movements so vertical scrolling never slips sideways
    if (Math.abs(e.deltaX) < 12 || Math.abs(e.deltaX) <= Math.abs(e.deltaY) * 2) {
      return;
    }

    wheelAccumRef.current += e.deltaX;

    if (wheelResetTimerRef.current !== null) {
      window.clearTimeout(wheelResetTimerRef.current);
    }
    wheelResetTimerRef.current = window.setTimeout(() => {
      wheelAccumRef.current = 0;
    }, 160);

    if (Math.abs(wheelAccumRef.current) >= 95) {
      const direction = wheelAccumRef.current > 0 ? 1 : -1;
      wheelAccumRef.current = 0;
      wheelLockUntilRef.current = now + 900;

      if (direction > 0) {
        goNext();
      } else {
        goPrev();
      }
    }
  };

  const slides = [
    <Hero key="home" onGetInTouch={() => onSelectSlide(3)} />,
    <ProjectsSection key="projects" />,
    <SkillsSection key="skills" />,
    <ContactSection key="contact" />,
  ];

  return (
    <div
      className="relative h-full w-full overflow-hidden"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onWheel={handleWheel}
    >
      {/* Horizontal PlayStation / Presentation Track */}
      <div
        className="flex h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
        style={{ transform: `translateX(-${activeSlide * 100}%)` }}
      >
        {slides.map((content, index) => {
          const isCurrent = activeSlide === index;
          return (
            <section
              key={PORTFOLIO_SLIDES[index].id}
              aria-hidden={!isCurrent}
              className={`w-full shrink-0 h-full overflow-y-auto flex flex-col pt-16 md:pt-8 pb-28 transition-all duration-500 ${
                isCurrent ? 'opacity-100 scale-100 blur-0' : 'opacity-30 scale-[0.98] blur-[2px]'
              }`}
            >
              {content}
            </section>
          );
        })}
      </div>

      {/* Bottom Floating Slide Dock (Prev / Indicators / Next) */}
      <div className="pointer-events-none fixed bottom-4 inset-x-0 md:bottom-6 md:left-auto md:right-8 md:inset-x-auto z-30 flex justify-center">
        <div className="pointer-events-auto inline-flex items-center gap-2 px-3 py-2 rounded-2xl bg-brand-bg/85 backdrop-blur-xl border border-brand-surface/60 shadow-2xl shadow-black/15">
          <button
            type="button"
            onClick={goPrev}
            disabled={activeSlide === 0}
            aria-label="Previous slide"
            className="p-1.5 rounded-xl text-brand-text hover:text-brand-accent hover:bg-brand-surface/50 disabled:opacity-30 disabled:pointer-events-none transition-all cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <div className="flex items-center gap-1.5 px-1">
            {PORTFOLIO_SLIDES.map((slide, index) => {
              const isActive = activeSlide === index;
              return (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => onSelectSlide(index)}
                  aria-label={`Go to ${slide.label} slide`}
                  aria-current={isActive ? 'step' : undefined}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-all cursor-pointer ${
                    isActive
                      ? 'bg-brand-surface/70 text-brand-accent border border-brand-accent/40 shadow-sm [[data-theme=light]_&]:bg-[#E8F0FE] [[data-theme=light]_&]:border-[#D2E3FC] [[data-theme=light]_&]:text-[#1967D2] [[data-theme=light]_&]:shadow-none'
                      : 'text-brand-text/60 hover:text-brand-text hover:bg-brand-surface/30'
                  }`}
                >
                  <span className="font-mono">{slide.number}</span>
                  <span className="hidden sm:inline">{slide.label}</span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={goNext}
            disabled={activeSlide === totalSlides - 1}
            aria-label="Next slide"
            className="p-1.5 rounded-xl text-brand-text hover:text-brand-accent hover:bg-brand-surface/50 disabled:opacity-30 disabled:pointer-events-none transition-all cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
