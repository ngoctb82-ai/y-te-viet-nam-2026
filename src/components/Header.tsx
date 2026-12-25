import { useState, useEffect } from 'react';
import { Activity, FileText, Menu, X } from 'lucide-react';

export interface NavSection {
  id: string;
  order: string;
  label: string;
}

export const NAV_SECTIONS: NavSection[] = [
  { id: 'quy-mo', order: '01', label: 'Quy mô' },
  { id: 'tiep-can', order: '02', label: 'Tiếp cận' },
  { id: 'chuyen-mon', order: '03', label: 'Chuyên môn' },
  { id: 'chuyen-doi-so', order: '04', label: 'Chuyển đổi số' },
  { id: 'diem-nghen-2027', order: '05', label: 'Nhiệm vụ 2027' },
];

interface HeaderProps {
  activeSectionId: string;
  scrollProgress: number;
  onOpenCitations: () => void;
}

export function Header({ activeSectionId, scrollProgress, onOpenCitations }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  return (
    <header className="sticky top-0 z-40 w-full bg-[#FFFFFF]/95 backdrop-blur-sm border-b border-[#DCE4E8]">
      <div className="max-w-[1240px] mx-auto px-5 md:px-8 h-14 md:h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand mark with Activity icon */}
        <a
          href="#top"
          className="inline-flex items-center gap-2 font-serif text-[17px] md:text-[19px] font-semibold tracking-tight text-[#173B57] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#138A83] focus-visible:ring-offset-2"
        >
          <span className="inline-flex items-center justify-center w-7 h-7 bg-[#173B57] text-white shrink-0">
            <Activity className="w-4 h-4" strokeWidth={2.2} aria-hidden="true" />
          </span>
          <span>Y tế Việt Nam 2026</span>
        </a>

        {/* Zone 2: 5 concise single-line text nav links */}
        <nav
          aria-label="Mục lục 5 phần"
          className="hidden lg:flex items-center gap-6 text-[13px] font-medium"
        >
          {NAV_SECTIONS.map((sec) => {
            const isActive = activeSectionId === sec.id;
            return (
              <a
                key={sec.id}
                href={`#${sec.id}`}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#138A83] focus-visible:ring-offset-2 ${
                  isActive
                    ? 'text-[#0F726C] font-semibold'
                    : 'text-[#465563] hover:text-[#173B57]'
                }`}
              >
                {sec.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute left-0 right-0 bottom-0 h-[1.5px] bg-[#138A83]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action button (desktop) / compact menu toggle (mobile) */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenCitations}
            className="hidden sm:inline-flex items-center justify-center gap-2 px-4 py-2 text-[13px] font-medium text-white bg-[#138A83] hover:bg-[#0F726C] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#138A83] focus-visible:ring-offset-2 cursor-pointer"
          >
            <FileText className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>Ghi chú dữ liệu</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Đóng mục lục' : 'Mở mục lục'}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 text-[#173B57] hover:bg-[#F4F7F8] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#138A83] cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Subtle reading progress rail */}
      <div
        aria-hidden="true"
        className="w-full h-[2px] bg-transparent overflow-hidden"
      >
        <div
          className="h-full bg-[#138A83] origin-left transition-transform duration-150 ease-out"
          style={{ transform: `scaleX(${Math.max(0, Math.min(1, scrollProgress))})` }}
        />
      </div>

      {/* Mobile collapsible navigation drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#DCE4E8] bg-[#FFFFFF] px-5 py-4">
          <nav aria-label="Mục lục di động" className="flex flex-col divide-y divide-[#E6ECEF]">
            {NAV_SECTIONS.map((sec) => {
              const isActive = activeSectionId === sec.id;
              return (
                <a
                  key={sec.id}
                  href={`#${sec.id}`}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-baseline gap-3 py-3 text-[15px] ${
                    isActive ? 'text-[#0F726C] font-semibold' : 'text-[#173B57]'
                  }`}
                >
                  <span className="font-mono text-xs text-[#465563]">{sec.order}</span>
                  <span>{sec.label}</span>
                </a>
              );
            })}
          </nav>
          <div className="pt-4 mt-2 border-t border-[#DCE4E8]">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenCitations();
              }}
              className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 text-[14px] font-medium text-white bg-[#138A83] hover:bg-[#0F726C] transition-colors cursor-pointer"
            >
              <FileText className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Ghi chú dữ liệu &amp; nguồn trích dẫn</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
