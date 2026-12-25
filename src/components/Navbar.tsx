import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  onLockedPage: (pageTitle: string) => void;
}

const NAV_LINKS = [
  'Bộ Sưu Tập',
  'Áo Chần Bông',
  'Áo Dài',
  'Thủ Công',
  'Tạp Chí',
];

export default function Navbar({ onLockedPage }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    let rafId = 0;
    const updateScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 48);
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(maxScroll > 0 ? Math.min(1, Math.max(0, y / maxScroll)) : 0);
      rafId = 0;
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateScroll);
      }
    };

    updateScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const handleSubpageClick = (label: string) => {
    setMobileMenuOpen(false);
    onLockedPage(label);
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-500 ease-maison ${
          scrolled
            ? 'bg-[#F9F7F4]/92 backdrop-blur-md text-[#0D0C0C] border-b border-[#0D0C0C]/10'
            : 'bg-gradient-to-b from-black/55 to-transparent text-white border-b border-white/10'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 h-16 lg:h-20 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="font-editorial text-2xl lg:text-[1.75rem] font-medium tracking-[0.22em] whitespace-nowrap shrink-0 transition-opacity duration-200 hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8E1B22]"
          >
            ĐỨC HÙNG
          </a>

          {/* Zone 2: 5 Concise Single-Line Navigation Links */}
          <nav
            aria-label="Điều hướng chính"
            className="hidden lg:flex items-center gap-8 text-[13px] font-medium tracking-[0.04em]"
          >
            {NAV_LINKS.map((label) => (
              <button
                key={label}
                type="button"
                onClick={() => handleSubpageClick(label)}
                className="group relative py-1 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8E1B22]"
              >
                <span className="transition-opacity duration-200 group-hover:opacity-80">
                  {label}
                </span>
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 bottom-0 h-px origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-maison ${
                    scrolled ? 'bg-[#8E1B22]' : 'bg-white'
                  }`}
                />
              </button>
            ))}
          </nav>

          {/* Zone 3: Single Primary Action */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => handleSubpageClick('Đặt Lịch Hẹn Private Atelier')}
              className={`hidden lg:inline-flex items-center justify-center px-5 py-2.5 text-[13px] font-medium tracking-[0.03em] whitespace-nowrap shrink-0 cursor-pointer transition-all duration-200 ease-maison active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8E1B22] ${
                scrolled
                  ? 'bg-[#0D0C0C] text-white hover:bg-[#8E1B22]'
                  : 'bg-white text-[#0D0C0C] hover:bg-[#F0ECE4]'
              }`}
            >
              Đặt Lịch Hẹn
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Mở menu điều hướng"
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#8E1B22]"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Hairline Scroll Progress Indicator */}
        <div
          aria-hidden="true"
          className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-transparent pointer-events-none"
        >
          <div
            className={`h-full origin-left transition-colors duration-300 ${
              scrolled ? 'bg-[#8E1B22]' : 'bg-white/70'
            }`}
            style={{ transform: `scaleX(${scrollProgress})` }}
          />
        </div>
      </header>

      {/* Mobile Fullscreen Maison Drawer */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#0D0C0C] text-white flex flex-col justify-between p-6 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Menu Maison Đức Hùng"
        >
          <div className="flex items-center justify-between border-b border-white/15 pb-5">
            <span className="font-editorial text-2xl tracking-[0.22em]">ĐỨC HÙNG</span>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Đóng menu"
              className="w-11 h-11 inline-flex items-center justify-center text-white/80 hover:text-white cursor-pointer"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <nav className="flex flex-col gap-6 my-auto">
            {[
              'Bộ Sưu Tập',
              'Áo Chần Bông',
              'Áo Dài Di Sản',
              'Nghệ Thuật Thủ Công',
              'Tạp Chí & Sàn Diễn',
              'Private Atelier Hà Nội',
            ].map((label) => (
              <button
                key={label}
                type="button"
                onClick={() => handleSubpageClick(label)}
                className="text-left font-editorial text-3xl text-white/90 hover:text-white transition-colors cursor-pointer"
              >
                {label}
              </button>
            ))}
          </nav>

          <div className="pt-6 border-t border-white/15">
            <button
              type="button"
              onClick={() => handleSubpageClick('Đặt Lịch Hẹn Private Atelier')}
              className="w-full py-3.5 px-6 bg-white text-[#0D0C0C] text-sm font-medium tracking-wide hover:bg-[#F0ECE4] transition-colors cursor-pointer"
            >
              Đặt Lịch Hẹn Private Atelier
            </button>
          </div>
        </div>
      )}
    </>
  );
}
