import { useEffect, useId, useRef, useState } from 'react';
import { Info } from 'lucide-react';

interface InfoTooltipProps {
  label: string;
  content: string;
  source?: string;
  align?: 'left' | 'right' | 'center';
}

export function InfoTooltip({
  label,
  content,
  source,
  align = 'left',
}: InfoTooltipProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLSpanElement | null>(null);
  const tooltipId = useId();

  useEffect(() => {
    if (!open) return;

    const handleOutside = (e: MouseEvent | TouchEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };

    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('touchstart', handleOutside);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('touchstart', handleOutside);
      document.removeEventListener('keydown', handleKey);
    };
  }, [open]);

  const positionClasses =
    align === 'right'
      ? 'right-0'
      : align === 'center'
        ? 'left-1/2 -translate-x-1/2'
        : 'left-0';

  return (
    <span
      ref={containerRef}
      className="relative inline-flex items-center align-middle"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        aria-label={label}
        aria-expanded={open}
        aria-controls={open ? tooltipId : undefined}
        className="inline-flex items-center justify-center w-6 h-6 text-[#526C85] hover:text-[#0E5A9E] hover:bg-[#E3EFFA] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E5A9E]"
      >
        <Info className="w-3.5 h-3.5" strokeWidth={2} aria-hidden="true" />
      </button>

      {open && (
        <span
          id={tooltipId}
          role="tooltip"
          className={`absolute bottom-full mb-2 z-30 w-64 max-w-[calc(100vw-3rem)] p-3 bg-[#102438] text-white text-[12px] leading-relaxed font-sans font-normal text-left shadow-[0_8px_24px_rgba(16,36,56,0.22)] ${positionClasses}`}
        >
          <span className="block">{content}</span>
          {source && (
            <span className="block mt-1.5 pt-1.5 border-t border-white/15 font-mono text-[10px] text-[#B7D4EE]">
              Nguồn: {source}
            </span>
          )}
        </span>
      )}
    </span>
  );
}
