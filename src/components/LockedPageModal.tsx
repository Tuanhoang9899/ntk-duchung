import { useEffect } from 'react';
import { Lock, X } from 'lucide-react';

interface LockedPageModalProps {
  pageTitle: string | null;
  onClose: () => void;
}

export default function LockedPageModal({
  pageTitle,
  onClose,
}: LockedPageModalProps) {
  useEffect(() => {
    if (!pageTitle) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [pageTitle, onClose]);

  if (!pageTitle) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-6 animate-backdrop-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="locked-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md bg-[#F9F7F4] text-[#0D0C0C] p-8 lg:p-10 border border-[#0D0C0C]/10 animate-modal-in"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Đóng thông báo"
          className="absolute top-4 right-4 w-10 h-10 inline-flex items-center justify-center text-[#5A5651] hover:bg-[#0D0C0C] hover:text-white transition-colors duration-200 cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="w-11 h-11 bg-[#0D0C0C] text-white inline-flex items-center justify-center mb-6">
          <Lock className="w-4 h-4" />
        </div>

        <p className="text-xs text-[#5A5651] mb-2">
          Bản Demo Trang Chủ · NTK Đức Hùng
        </p>

        <h2
          id="locked-modal-title"
          className="font-editorial text-3xl leading-snug text-[#0D0C0C] mb-3 text-balance-safe"
        >
          Trang Đang Tạm Khóa
        </h2>

        <p className="text-[14px] text-[#45413D] leading-relaxed mb-7">
          Mục <span className="font-medium text-[#0D0C0C]">{pageTitle}</span> hiện đang
          được khóa trong phiên bản trình diễn giao diện Trang Chủ. Các trang con sẽ
          được mở sau khi duyệt thiết kế chính.
        </p>

        <button
          type="button"
          onClick={onClose}
          className="w-full py-3 bg-[#0D0C0C] text-white text-[13px] font-medium hover:bg-[#8E1B22] transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8E1B22]"
        >
          Quay Lại Trang Chủ
        </button>
      </div>
    </div>
  );
}
