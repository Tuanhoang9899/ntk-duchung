import { ArrowUpRight } from 'lucide-react';
import { JOURNAL_ENTRIES } from '../data/maisonData';
import { useReveal } from '../hooks/useReveal';
import ResilientImage from './ResilientImage';

interface EditorialJournalProps {
  onLockedPage: (pageTitle: string) => void;
}

export default function EditorialJournal({ onLockedPage }: EditorialJournalProps) {
  const { ref: sectionRef, visible } = useReveal<HTMLElement>(0.08);
  const featuredEntry = JOURNAL_ENTRIES.find((item) => item.featured) || JOURNAL_ENTRIES[0];
  const secondaryEntries = JOURNAL_ENTRIES.filter((item) => item.id !== featuredEntry.id);

  return (
    <section
      ref={sectionRef}
      id="journal"
      aria-labelledby="journal-heading"
      className="py-20 lg:py-28 bg-[#F9F7F4] border-b border-[#0D0C0C]/10"
    >
      <div
        className={`reveal-base ${
          visible ? 'reveal-visible' : ''
        } max-w-[1440px] mx-auto px-6 lg:px-12`}
      >
        {/* Vogue-inspired Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#0D0C0C]/15">
          <div>
            <p className="text-[13px] text-[#5A5651] mb-2">
              Tạp Chí &amp; Sàn Diễn · Lưu Trữ Báo Chí
            </p>
            <h2
              id="journal-heading"
              className="font-editorial text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.08] font-normal text-[#0D0C0C]"
            >
              Chuyện Nghề &amp; Dấu Ấn Sàn Diễn
            </h2>
          </div>
          <p className="text-[13px] text-[#5A5651] max-w-sm leading-relaxed">
            Góc nhìn biên tập về các bộ sưu tập trình diễn tại Tuần lễ Thời trang Quốc tế
            Việt Nam và dòng chảy di sản thời trang Hà Nội.
          </p>
        </div>

        {/* Editorial Split: Featured Runway Story + 3 Crisp Press Entries */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Featured Article (Left 7 Cols) */}
          <article className="lg:col-span-7 group">
            <button
              type="button"
              onClick={() => onLockedPage(`Bài Viết · ${featuredEntry.title}`)}
              className="w-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8E1B22]"
            >
              <div className="aspect-[16/10] w-full overflow-hidden bg-[#ECE7DE] mb-6">
                <ResilientImage
                  src={featuredEntry.image}
                  alt={featuredEntry.imageAlt}
                  fallbackTitle={featuredEntry.title}
                  className="w-full h-full object-cover object-top will-change-transform transition-transform duration-700 ease-maison group-hover:scale-[1.04]"
                />
              </div>

              <div className="flex flex-wrap items-center gap-2 text-xs text-[#5A5651] mb-3">
                <span>{featuredEntry.publication}</span>
                <span aria-hidden="true">·</span>
                <span>{featuredEntry.date}</span>
                <span aria-hidden="true">·</span>
                <span>{featuredEntry.readTime}</span>
              </div>

              <h3 className="font-editorial text-3xl lg:text-4xl leading-[1.14] text-[#0D0C0C] group-hover:text-[#8E1B22] transition-colors duration-300 ease-maison mb-4 text-balance-safe">
                {featuredEntry.title}
              </h3>

              <p className="text-[15px] text-[#45413D] leading-relaxed mb-5 max-w-2xl">
                {featuredEntry.excerpt}
              </p>

              <span className="inline-flex items-center gap-2 text-[13px] font-medium text-[#0D0C0C] border-b border-[#0D0C0C] pb-0.5 group-hover:text-[#8E1B22] group-hover:border-[#8E1B22] transition-colors duration-200">
                <span>Đọc bài viết</span>
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 ease-maison group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </button>
          </article>

          {/* Secondary Journal Index (Right 5 Cols) */}
          <div className="lg:col-span-5 divide-y divide-[#0D0C0C]/12 border-t lg:border-t-0 border-[#0D0C0C]/12">
            {secondaryEntries.map((entry) => (
              <article key={entry.id} className="py-7 first:pt-7 lg:first:pt-0 last:pb-0 group">
                <button
                  type="button"
                  onClick={() => onLockedPage(`Bài Viết · ${entry.title}`)}
                  className="w-full text-left grid grid-cols-12 gap-5 items-start cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8E1B22]"
                >
                  <div className="col-span-8 transition-transform duration-300 ease-maison group-hover:translate-x-0.5">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#5A5651] mb-2">
                      <span>{entry.publication}</span>
                      <span aria-hidden="true">·</span>
                      <span>{entry.date}</span>
                    </div>

                    <h3 className="font-editorial text-2xl leading-snug text-[#0D0C0C] group-hover:text-[#8E1B22] transition-colors duration-300 ease-maison mb-2">
                      {entry.title}
                    </h3>

                    <p className="text-[13px] text-[#5A5651] leading-relaxed line-clamp-2">
                      {entry.excerpt}
                    </p>
                  </div>

                  <div className="col-span-4 aspect-[4/5] overflow-hidden bg-[#ECE7DE]">
                    <ResilientImage
                      src={entry.image}
                      alt={entry.imageAlt}
                      fallbackTitle={entry.title}
                      className="w-full h-full object-cover object-top will-change-transform transition-transform duration-700 ease-maison group-hover:scale-[1.06]"
                    />
                  </div>
                </button>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
