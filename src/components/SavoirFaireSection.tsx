import { useState } from 'react';
import { SAVOIR_FAIRE_CHAPTERS } from '../data/maisonData';
import { useReveal } from '../hooks/useReveal';
import ResilientImage from './ResilientImage';

interface SavoirFaireSectionProps {
  onOpenBooking: () => void;
}

const MARQUEE_ITEMS = [
  'Maison Đức Hùng',
  'Áo Chần Bông Thủ Công',
  'Áo Dài Di Sản Hà Nội',
  'Hẹn Với Gió Đông 2026',
  'Lụa Tơ Tằm & Nhung The',
  'Private Atelier Từ 1986',
];

export default function SavoirFaireSection({ onOpenBooking }: SavoirFaireSectionProps) {
  const { ref: sectionRef, visible } = useReveal<HTMLElement>(0.1);
  const [activeId, setActiveId] = useState(SAVOIR_FAIRE_CHAPTERS[0].id);
  const current =
    SAVOIR_FAIRE_CHAPTERS.find((item) => item.id === activeId) ||
    SAVOIR_FAIRE_CHAPTERS[0];

  return (
    <section
      ref={sectionRef}
      id="savoir-faire"
      aria-labelledby="savoir-faire-heading"
      className="bg-[#0D0C0C] text-[#F9F7F4]"
    >
      <div
        className={`reveal-base ${
          visible ? 'reveal-visible' : ''
        } max-w-[1440px] mx-auto px-6 lg:px-12 py-20 lg:py-28`}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          {/* Left Column: Editorial Chapter Selector */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <p className="text-[13px] text-white/60 tracking-[0.04em] mb-3">
                Nghệ Thuật Thủ Công · Nhà Thiết Kế – NSƯT Đức Hùng
              </p>
              <h2
                id="savoir-faire-heading"
                className="font-editorial text-[clamp(2.1rem,3.8vw,3.4rem)] leading-[1.08] font-normal text-white text-balance-safe mb-10"
              >
                Bốn Thập Kỷ Kể Chuyện Văn Hóa Bằng Kim Chỉ
              </h2>

              <div
                className="divide-y divide-white/12 border-y border-white/12"
                role="tablist"
                aria-label="Các chương nghệ thuật thủ công"
              >
                {SAVOIR_FAIRE_CHAPTERS.map((chapter) => {
                  const isSelected = chapter.id === current.id;
                  return (
                    <button
                      key={chapter.id}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => setActiveId(chapter.id)}
                      className="w-full text-left py-5 transition-colors duration-300 ease-maison cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
                    >
                      <div className="flex items-baseline justify-between gap-4">
                        <div className="flex items-baseline gap-4">
                          <span
                            className={`text-xs tabular-nums transition-colors duration-300 ${
                              isSelected ? 'text-[#D6A566]' : 'text-white/45'
                            }`}
                          >
                            {chapter.number}.
                          </span>
                          <span
                            className={`font-editorial text-2xl lg:text-[1.7rem] transition-colors duration-300 ${
                              isSelected ? 'text-white' : 'text-white/60 hover:text-white/85'
                            }`}
                          >
                            {chapter.title}
                          </span>
                        </div>
                        <span className="text-xs text-white/45 shrink-0 transition-opacity duration-300">
                          {isSelected ? 'Đang xem' : 'Chi tiết'}
                        </span>
                      </div>

                      <div
                        className={`grid transition-[grid-template-rows,opacity] duration-700 ease-maison ${
                          isSelected
                            ? 'grid-rows-[1fr] opacity-100'
                            : 'grid-rows-[0fr] opacity-0'
                        }`}
                      >
                        <div className="overflow-hidden">
                          <div
                            className={`pl-8 pt-3.5 pr-4 transition-transform duration-700 ease-maison ${
                              isSelected ? 'translate-y-0' : '-translate-y-2'
                            }`}
                          >
                            <p className="text-[13px] text-[#D6A566] mb-2">
                              {chapter.subtitle}
                            </p>
                            <p className="text-[15px] text-white/80 leading-relaxed">
                              {chapter.description}
                            </p>
                          </div>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Chapter Metrics + Bespoke Link */}
            <div className="pt-8 mt-8 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
              <div key={current.id} className="grid grid-cols-2 gap-8 animate-grid-enter">
                <div>
                  <p className="font-editorial text-2xl lg:text-3xl text-white tabular-nums">
                    {current.metricValue}
                  </p>
                  <p className="text-xs text-white/60 mt-1">{current.metricLabel}</p>
                </div>
                <div>
                  <p className="font-editorial text-2xl lg:text-3xl text-white tabular-nums">
                    {current.secondaryValue}
                  </p>
                  <p className="text-xs text-white/60 mt-1">{current.secondaryLabel}</p>
                </div>
              </div>

              <button
                type="button"
                onClick={onOpenBooking}
                className="px-6 py-3 border border-white/30 text-white text-[13px] font-medium hover:bg-white hover:text-[#0D0C0C] active:scale-[0.98] transition-all duration-300 ease-maison whitespace-nowrap shrink-0 self-start sm:self-end cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
              >
                Trải Nghiệm May Đo Riêng
              </button>
            </div>
          </div>

          {/* Right Column: Layered Crossfade Craft Photography */}
          <div className="lg:col-span-6 relative min-h-[420px] lg:min-h-[560px] overflow-hidden bg-[#181615]">
            {SAVOIR_FAIRE_CHAPTERS.map((chapter) => {
              const isCurrent = chapter.id === current.id;
              return (
                <div
                  key={chapter.id}
                  aria-hidden={!isCurrent}
                  className={`absolute inset-0 will-change-transform transition-all duration-[1100ms] ease-maison ${
                    isCurrent
                      ? 'opacity-100 scale-100 translate-y-0 z-10'
                      : 'opacity-0 scale-[1.06] translate-y-2 z-0 pointer-events-none'
                  }`}
                >
                  <ResilientImage
                    src={chapter.image}
                    alt={chapter.imageAlt}
                    fallbackTitle={chapter.title}
                    className="w-full h-full object-cover object-center"
                  />
                </div>
              );
            })}
            <div className="absolute inset-x-0 bottom-0 z-20 p-6 bg-gradient-to-t from-black/80 via-black/30 to-transparent">
              <p
                key={`caption-${current.id}`}
                className="text-xs text-white/80 tabular-nums animate-hero-text"
              >
                Chương {current.number} · {current.title}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Subtle Editorial Marquee Ribbon */}
      <div
        aria-hidden="true"
        className="border-t border-white/12 py-4 overflow-hidden select-none"
      >
        <div className="flex w-max animate-maison-marquee will-change-transform">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center shrink-0">
              {MARQUEE_ITEMS.map((text) => (
                <span
                  key={`${dup}-${text}`}
                  className="inline-flex items-center gap-8 px-6 text-xs tracking-[0.14em] text-white/55 whitespace-nowrap"
                >
                  <span>{text}</span>
                  <span className="text-white/25">·</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
