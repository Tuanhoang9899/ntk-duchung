import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { COUTURE_LOOKS, type LookCategory } from '../data/maisonData';
import { useReveal } from '../hooks/useReveal';
import ResilientImage from './ResilientImage';

interface LookbookArchiveProps {
  activeCategory: LookCategory;
  onSelectCategory: (category: LookCategory) => void;
  onLockedPage: (pageTitle: string) => void;
}

const FILTER_TABS: { id: LookCategory; label: string }[] = [
  { id: 'all', label: 'Tất Cả' },
  { id: 'chan-bong', label: 'Áo Chần Bông' },
  { id: 'ao-dai', label: 'Áo Dài Di Sản' },
  { id: 'couture', label: 'Haute Couture' },
];

export default function LookbookArchive({
  activeCategory,
  onSelectCategory,
  onLockedPage,
}: LookbookArchiveProps) {
  const { ref: sectionRef, visible } = useReveal<HTMLElement>(0.08);
  const tabListRef = useRef<HTMLDivElement | null>(null);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [indicator, setIndicator] = useState({ left: 0, width: 0, ready: false });

  useEffect(() => {
    const updateIndicator = () => {
      const container = tabListRef.current;
      const activeBtn = tabRefs.current[activeCategory];
      if (!container || !activeBtn) return;
      const containerRect = container.getBoundingClientRect();
      const btnRect = activeBtn.getBoundingClientRect();
      setIndicator({
        left: btnRect.left - containerRect.left + container.scrollLeft,
        width: btnRect.width,
        ready: true,
      });
    };

    updateIndicator();
    window.addEventListener('resize', updateIndicator);
    return () => window.removeEventListener('resize', updateIndicator);
  }, [activeCategory]);

  const filteredLooks =
    activeCategory === 'all'
      ? COUTURE_LOOKS
      : COUTURE_LOOKS.filter((look) => look.category === activeCategory);

  return (
    <section
      ref={sectionRef}
      id="lookbook"
      aria-labelledby="lookbook-heading"
      className="py-20 lg:py-28 bg-[#F9F7F4]"
    >
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        {/* Section Header + Sliding Luxury Filter Tabs */}
        <div
          className={`reveal-base ${
            visible ? 'reveal-visible' : ''
          } flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-[#0D0C0C]/10`}
        >
          <div className="max-w-2xl">
            <p className="text-[13px] text-[#5A5651] mb-3">
              Bộ Sưu Tập Tuyển Chọn · Lưu Trữ Sàn Diễn
            </p>
            <h2
              id="lookbook-heading"
              className="font-editorial text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.08] text-[#0D0C0C] font-normal text-balance-safe"
            >
              Ngôn Ngữ Của Lụa, Nhung &amp; Sắc Màu
            </h2>
          </div>

          <div
            ref={tabListRef}
            className="relative flex items-center gap-1 p-1 bg-[#F0ECE4] self-start lg:self-end overflow-x-auto max-w-full"
            role="tablist"
            aria-label="Lọc thiết kế theo dòng sản phẩm"
          >
            {/* Gliding Active Indicator */}
            <span
              aria-hidden="true"
              className={`absolute top-1 bottom-1 left-0 bg-[#0D0C0C] pointer-events-none will-change-transform ${
                indicator.ready
                  ? 'opacity-100 transition-[transform,width] duration-450 ease-maison'
                  : 'opacity-0'
              }`}
              style={{
                width: `${indicator.width}px`,
                transform: `translate3d(${indicator.left}px, 0, 0)`,
              }}
            />

            {FILTER_TABS.map((tab) => {
              const isActive = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  ref={(el) => {
                    tabRefs.current[tab.id] = el;
                  }}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onSelectCategory(tab.id)}
                  className={`relative z-10 px-4 py-2 text-[13px] font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-300 ease-maison focus-visible:outline-2 focus-visible:outline-[#8E1B22] ${
                    isActive
                      ? 'text-white'
                      : 'text-[#5A5651] hover:text-[#0D0C0C]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Uniform Editorial 3-Column Couture Grid */}
        <div
          key={activeCategory}
          className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12"
        >
          {filteredLooks.map((look, index) => (
            <article
              key={look.id}
              className="group flex flex-col animate-grid-enter"
              style={{ animationDelay: `${index * 75}ms` }}
            >
              <button
                type="button"
                onClick={() => onLockedPage(`${look.lookNumber} · ${look.name}`)}
                className="text-left flex flex-col flex-1 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8E1B22]"
              >
                <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#ECE7DE]">
                  <ResilientImage
                    src={look.image}
                    alt={look.imageAlt}
                    fallbackTitle={look.name}
                    className="w-full h-full object-cover object-top will-change-transform transition-transform duration-[1000ms] ease-maison group-hover:scale-[1.06]"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/12 transition-colors duration-700 ease-maison" />
                  <span className="absolute bottom-4 right-4 w-10 h-10 bg-[#F9F7F4]/95 text-[#0D0C0C] inline-flex items-center justify-center opacity-0 translate-y-3 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-400 ease-maison">
                    <ArrowUpRight className="w-4 h-4 transition-transform duration-400 ease-maison group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>

                {/* Clean Unboxed Metadata — Zero Pill Badges */}
                <div className="pt-5 flex flex-col gap-1.5 transition-transform duration-500 ease-maison group-hover:translate-x-1">
                  <div className="flex items-center gap-2 text-xs text-[#5A5651] tabular-nums">
                    <span>{look.lookNumber}</span>
                    <span aria-hidden="true">·</span>
                    <span>{look.collection}</span>
                    <span aria-hidden="true">·</span>
                    <span>{look.season}</span>
                  </div>

                  <h3 className="font-editorial text-2xl leading-snug text-[#0D0C0C] group-hover:text-[#8E1B22] transition-colors duration-300 ease-maison">
                    {look.name}
                  </h3>

                  <p className="text-[13px] text-[#5A5651] leading-relaxed line-clamp-2">
                    {look.material}
                  </p>
                </div>
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
