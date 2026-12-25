import { useEffect, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { HERO_SLIDES, HERITAGE_METRICS, type LookCategory } from '../data/maisonData';
import ResilientImage from './ResilientImage';

interface HeroCampaignProps {
  onExploreCollection: (category: LookCategory) => void;
}

export default function HeroCampaign({ onExploreCollection }: HeroCampaignProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [parallaxY, setParallaxY] = useState(0);

  const activeSlide = HERO_SLIDES[activeIndex];

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [isPaused, activeIndex]);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let rafId = 0;
    const updateParallax = () => {
      const y = window.scrollY;
      if (y < window.innerHeight * 1.1) {
        setParallaxY(y * 0.14);
      }
      rafId = 0;
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateParallax);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  const handleExplore = () => {
    onExploreCollection(activeSlide.targetCategory);
    const lookbook = document.getElementById('lookbook');
    if (lookbook) {
      lookbook.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="top"
      aria-label="Chiến dịch nổi bật của Nhà Thiết Kế Đức Hùng"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative bg-[#0D0C0C]"
    >
      {/* Full-Viewport Editorial Campaign Stage */}
      <div className="relative min-h-[88vh] lg:min-h-[92vh] w-full overflow-hidden flex items-end">
        <div
          className="absolute inset-0 will-change-transform"
          style={{ transform: `translate3d(0, ${parallaxY}px, 0)` }}
        >
          {HERO_SLIDES.map((slide, idx) => {
            const isActive = idx === activeIndex;
            return (
              <div
                key={slide.id}
                aria-hidden={!isActive}
                className={`absolute inset-0 transition-all duration-[1400ms] ease-maison ${
                  isActive
                    ? 'opacity-100 scale-100 z-10'
                    : 'opacity-0 scale-[1.03] z-0 pointer-events-none'
                }`}
              >
                <ResilientImage
                  src={slide.image}
                  alt={slide.imageAlt}
                  loading={idx === 0 ? 'eager' : 'lazy'}
                  fallbackTitle={slide.title}
                  className={`w-full h-full object-cover will-change-transform ${slide.imagePosition} ${
                    isActive ? 'animate-hero-scale' : ''
                  }`}
                />
                {/* Measured Contrast Scrim for WCAG AA Legibility */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/25" />
                <div className="absolute inset-0 bg-gradient-to-r from-black/65 via-black/20 to-transparent" />
              </div>
            );
          })}
        </div>

        {/* Foreground Editorial Copy */}
        <div className="relative z-20 w-full max-w-[1440px] mx-auto px-6 lg:px-12 pt-32 pb-12 lg:pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div key={activeSlide.id} className="lg:col-span-7 text-white">
              <p className="animate-hero-text text-[13px] text-white/80 tracking-[0.06em] mb-4">
                {activeSlide.season}
              </p>

              <h1
                className="animate-hero-text font-editorial text-[clamp(2.65rem,5.4vw,4.75rem)] leading-[1.03] font-normal tracking-[-0.015em] text-balance-safe max-w-2xl mb-5"
                style={{ animationDelay: '70ms' }}
              >
                {activeSlide.title}
              </h1>

              <p
                className="animate-hero-text text-[15px] lg:text-base text-white/85 leading-relaxed max-w-xl mb-8"
                style={{ animationDelay: '130ms' }}
              >
                {activeSlide.subtitle}
              </p>

              <div
                className="animate-hero-text flex items-center gap-6"
                style={{ animationDelay: '180ms' }}
              >
                <button
                  type="button"
                  onClick={handleExplore}
                  className="group inline-flex items-center gap-3 px-7 py-3.5 bg-white text-[#0D0C0C] text-[13px] font-medium tracking-[0.04em] hover:bg-[#8E1B22] hover:text-white active:scale-[0.98] transition-all duration-200 ease-maison whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                >
                  <span>{activeSlide.ctaLabel}</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 ease-maison group-hover:translate-x-1" />
                </button>
              </div>
            </div>

            {/* Campaign Story Selector (Right Column) */}
            <div className="lg:col-span-5 flex flex-col lg:items-end justify-end gap-5">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Chiến dịch trước"
                  className="w-11 h-11 inline-flex items-center justify-center border border-white/25 text-white hover:bg-white hover:text-[#0D0C0C] active:scale-95 transition-all duration-200 ease-maison cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Chiến dịch tiếp theo"
                  className="w-11 h-11 inline-flex items-center justify-center border border-white/25 text-white hover:bg-white hover:text-[#0D0C0C] active:scale-95 transition-all duration-200 ease-maison cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              <div
                className="w-full lg:max-w-md border-t border-white/20 pt-4 grid grid-cols-3 gap-4"
                role="tablist"
                aria-label="Chọn câu chuyện chiến dịch"
              >
                {HERO_SLIDES.map((slide, idx) => {
                  const selected = idx === activeIndex;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setActiveIndex(idx)}
                      className={`relative text-left pt-2 -mt-[17px] transition-colors duration-300 cursor-pointer focus-visible:outline-2 focus-visible:outline-white ${
                        selected
                          ? 'text-white'
                          : 'text-white/55 hover:text-white/85'
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className="block absolute top-0 left-0 right-0 h-[2px] bg-white/15 overflow-hidden"
                      >
                        {selected && (
                          <span
                            key={`progress-${activeIndex}-${isPaused ? 'p' : 'r'}`}
                            className="block h-full w-full bg-white animate-slide-progress"
                            style={{
                              animationPlayState: isPaused ? 'paused' : 'running',
                            }}
                          />
                        )}
                      </span>
                      <span className="block text-xs tabular-nums mb-1">{slide.index}</span>
                      <span className="block text-xs font-medium truncate">
                        {slide.title}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 4-Column Heritage & Craft Proof Ribbon */}
      <div className="bg-[#F9F7F4] border-b border-[#0D0C0C]/10">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 py-8 lg:py-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-6 gap-x-8">
            {HERITAGE_METRICS.map((item) => (
              <div
                key={item.label}
                className="flex flex-col gap-1 lg:border-r lg:last:border-r-0 lg:border-[#0D0C0C]/10 lg:pr-6"
              >
                <span className="font-editorial text-2xl lg:text-3xl text-[#0D0C0C] tabular-nums">
                  {item.value}
                </span>
                <span className="text-[13px] text-[#5A5651] leading-snug">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
