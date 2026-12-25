import { type FormEvent } from 'react';
import { ArrowRight } from 'lucide-react';
import { IMAGES } from '../data/maisonData';
import { useReveal } from '../hooks/useReveal';
import ResilientImage from './ResilientImage';

interface AtelierSectionProps {
  onLockedPage: (pageTitle: string) => void;
}

export default function AtelierSection({ onLockedPage }: AtelierSectionProps) {
  const { ref: atelierRef, visible } = useReveal<HTMLElement>(0.1);

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    onLockedPage('Đăng Ký Thư Mời Show Diễn');
  };

  return (
    <>
      {/* Private Atelier Invitation Section */}
      <section
        ref={atelierRef}
        id="atelier"
        aria-labelledby="atelier-heading"
        className="py-20 lg:py-28 bg-[#F0ECE4]"
      >
        <div
          className={`reveal-base ${
            visible ? 'reveal-visible' : ''
          } max-w-[1440px] mx-auto px-6 lg:px-12`}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            <div className="group lg:col-span-6 relative min-h-[380px] overflow-hidden bg-[#181615]">
              <ResilientImage
                src={IMAGES.heroAoDaiDiSan}
                alt="Không gian may đo riêng Private Atelier NTK Đức Hùng tại Hà Nội"
                fallbackTitle="Private Atelier Hà Nội"
                className="w-full h-full object-cover object-center will-change-transform transition-transform duration-700 ease-maison group-hover:scale-[1.03]"
              />
            </div>

            <div className="lg:col-span-6 bg-[#F9F7F4] p-8 lg:p-14 flex flex-col justify-between">
              <div>
                <p className="text-[13px] text-[#5A5651] mb-3">
                  Private Atelier · Bespoke Salon Hà Nội
                </p>
                <h2
                  id="atelier-heading"
                  className="font-editorial text-[clamp(2rem,3.4vw,3.1rem)] leading-[1.1] font-normal text-[#0D0C0C] text-balance-safe mb-5"
                >
                  Đặt Lịch Tư Vấn &amp; May Đo Riêng Cùng NTK Đức Hùng
                </h2>
                <p className="text-[15px] text-[#45413D] leading-relaxed mb-8 max-w-xl">
                  Trải nghiệm không gian riêng tư nơi từng thiết kế Áo Chần Bông, Áo Dài
                  Di Sản và trang phục dạ hội được phác thảo, tuyển chọn chất liệu lụa
                  tơ tằm – nhung the và dựng phom riêng theo số đo của quý khách.
                </p>

                <dl className="border-t border-[#0D0C0C]/10 divide-y divide-[#0D0C0C]/10 text-[13px] mb-9">
                  <div className="py-3.5 flex flex-col sm:flex-row sm:justify-between gap-1">
                    <dt className="text-[#5A5651]">Địa chỉ Salon</dt>
                    <dd className="text-[#0D0C0C] font-medium">
                      Quận Hoàn Kiếm, Hà Nội · Việt Nam
                    </dd>
                  </div>
                  <div className="py-3.5 flex flex-col sm:flex-row sm:justify-between gap-1">
                    <dt className="text-[#5A5651]">Giờ tiếp khách</dt>
                    <dd className="text-[#0D0C0C] tabular-nums">
                      09:30 – 19:00 · Thứ Hai đến Chủ Nhật (Theo lịch hẹn)
                    </dd>
                  </div>
                  <div className="py-3.5 flex flex-col sm:flex-row sm:justify-between gap-1">
                    <dt className="text-[#5A5651]">Dịch vụ chính</dt>
                    <dd className="text-[#0D0C0C]">
                      Áo Chần Bông Bespoke · Áo Dài Lễ Phục · Trang Phục Thảm Đỏ
                    </dd>
                  </div>
                </dl>
              </div>

              <div>
                <button
                  type="button"
                  onClick={() => onLockedPage('Đặt Lịch Hẹn Private Atelier')}
                  className="group inline-flex items-center gap-3 px-7 py-3.5 bg-[#0D0C0C] text-white text-[13px] font-medium hover:bg-[#8E1B22] active:scale-[0.98] transition-all duration-200 ease-maison whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8E1B22]"
                >
                  <span>Đặt Lịch Hẹn Tại Atelier</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 ease-maison group-hover:translate-x-1" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quiet Luxury Maison Footer */}
      <footer className="bg-[#0D0C0C] text-[#F9F7F4] pt-16 pb-12">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-14 border-b border-white/12">
            {/* Brand Column */}
            <div className="lg:col-span-4">
              <a
                href="#top"
                onClick={(e) => {
                  e.preventDefault();
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="font-editorial text-3xl tracking-[0.22em] text-white inline-block mb-4"
              >
                ĐỨC HÙNG
              </a>
              <p className="text-[13px] text-white/65 leading-relaxed max-w-xs">
                Nhà mốt thời trang cao cấp của Nhà Thiết Kế – NSƯT Đức Hùng. Gìn giữ tinh
                hoa Áo Chần Bông và Áo Dài truyền thống Việt Nam từ năm 1986.
              </p>
            </div>

            {/* Navigation Column */}
            <div className="lg:col-span-2">
              <h3 className="font-sans text-xs font-medium text-white/45 mb-4">
                Bộ Sưu Tập
              </h3>
              <ul className="space-y-3 text-[13px] text-white/80">
                {[
                  'Tất Cả Lookbook',
                  'Áo Chần Bông',
                  'Áo Dài Di Sản',
                  'Haute Couture',
                ].map((label) => (
                  <li key={label}>
                    <button
                      type="button"
                      onClick={() => onLockedPage(label)}
                      className="hover:text-white transition-colors cursor-pointer"
                    >
                      {label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Maison Column */}
            <div className="lg:col-span-2">
              <h3 className="font-sans text-xs font-medium text-white/45 mb-4">
                Maison
              </h3>
              <ul className="space-y-3 text-[13px] text-white/80">
                {[
                  'Nghệ Thuật Thủ Công',
                  'Tạp Chí & Sàn Diễn',
                  'Private Atelier Hà Nội',
                  'Đặt Lịch May Đo',
                ].map((label) => (
                  <li key={label}>
                    <button
                      type="button"
                      onClick={() => onLockedPage(label)}
                      className="hover:text-white transition-colors cursor-pointer"
                    >
                      {label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Newsletter Column */}
            <div className="lg:col-span-4">
              <h3 className="font-sans text-xs font-medium text-white/45 mb-4">
                Thư Mời Show Diễn &amp; Bộ Sưu Tập Mới
              </h3>
              <p className="text-[13px] text-white/65 leading-relaxed mb-4">
                Nhận thông báo sớm về các buổi trình diễn mùa mới và lịch mở bán phiên
                bản giới hạn từ Nhà mốt Đức Hùng.
              </p>

              <form onSubmit={handleSubscribe} className="flex gap-2">
                <label htmlFor="maison-newsletter" className="sr-only">
                  Địa chỉ email
                </label>
                <input
                  id="maison-newsletter"
                  type="email"
                  placeholder="Nhập địa chỉ email của bạn"
                  className="flex-1 min-w-0 bg-transparent border border-white/20 px-4 py-2.5 text-[13px] text-white placeholder:text-white/40 focus:outline-none focus:border-white transition-colors"
                />
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-white text-[#0D0C0C] text-[13px] font-medium hover:bg-[#F0ECE4] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Đăng Ký
                </button>
              </form>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-white/45">
            <p>© 2026 NTK Đức Hùng · ntkduchung.com · Hà Nội, Việt Nam.</p>
            <p>Bespoke Haute Couture · Áo Chần Bông · Áo Dài Di Sản</p>
          </div>
        </div>
      </footer>
    </>
  );
}
