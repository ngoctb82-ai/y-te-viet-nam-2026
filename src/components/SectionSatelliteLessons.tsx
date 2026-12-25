import { useState } from 'react';
import { ArrowRight, Target } from 'lucide-react';
import {
  MASTERY_STAGES,
  NEED_SURVEY_STEPS,
  SATELLITE_TARGETS_2030,
} from '../data/supplementaryData';
import { useInViewOnce } from '../hooks/useDataMotion';

type ViewTab = 'satellite-2030' | 'lessons-1816';

export function SectionSatelliteLessons() {
  const [tab, setTab] = useState<ViewTab>('satellite-2030');
  const { ref, inView } = useInViewOnce<HTMLDivElement>();

  return (
    <div
      ref={ref}
      className={`reveal-item ${inView ? 'is-visible' : ''} bg-white border border-[#DCE4E8] shadow-[0_1px_3px_rgba(23,59,87,0.05)] p-6 md:p-8`}
    >
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 pb-6 border-b border-[#E6ECEF]">
        <div className="max-w-2xl">
          <div className="flex flex-wrap items-center gap-x-2 text-[12px] text-[#465563] mb-2">
            <Target className="w-4 h-4 text-[#138A83] shrink-0" aria-hidden="true" />
            <span className="font-mono text-[#0F726C] font-medium">
              {tab === 'satellite-2030' ? 'Mục tiêu giai đoạn 2026–2030' : 'Bài học thực tiễn & quy trình'}
            </span>
          </div>
          <h3 className="font-serif text-[23px] sm:text-[26px] font-semibold text-[#173B57] leading-snug">
            {tab === 'satellite-2030'
              ? 'Đề án phát triển mạng lưới bệnh viện vệ tinh 2026–2030'
              : 'Khảo sát nhu cầu và làm chủ kỹ thuật'}
          </h3>
        </div>

        <div
          role="tablist"
          aria-label="Chọn mục tiêu 2030 hoặc bài học thực tiễn"
          className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#F4F7F8] border border-[#E6ECEF] self-start shrink-0"
        >
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'satellite-2030'}
            onClick={() => setTab('satellite-2030')}
            className={`px-3.5 py-2 text-[12px] font-medium whitespace-nowrap cursor-pointer transition-colors ${
              tab === 'satellite-2030'
                ? 'bg-[#138A83] text-white shadow-[0_1px_2px_rgba(23,59,87,0.12)]'
                : 'text-[#465563] hover:text-[#173B57]'
            }`}
          >
            Mục tiêu đến 2030
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'lessons-1816'}
            onClick={() => setTab('lessons-1816')}
            className={`px-3.5 py-2 text-[12px] font-medium whitespace-nowrap cursor-pointer transition-colors ${
              tab === 'lessons-1816'
                ? 'bg-[#138A83] text-white shadow-[0_1px_2px_rgba(23,59,87,0.12)]'
                : 'text-[#465563] hover:text-[#173B57]'
            }`}
          >
            Khảo sát &amp; Làm chủ kỹ thuật
          </button>
        </div>
      </div>

      {tab === 'satellite-2030' ? (
        <div className="pt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {SATELLITE_TARGETS_2030.map((t) => (
              <div key={t.title} className="p-5 bg-[#DDF2EE]/45 border border-[#C6DED9] flex flex-col">
                <p className="font-serif text-[30px] font-semibold text-[#138A83] leading-none tabular-nums">
                  {t.badge}
                </p>
                <h4 className="mt-2.5 text-[14px] font-semibold text-[#173B57] leading-snug">
                  {t.title}
                </h4>
                <p className="mt-1.5 text-[13px] leading-relaxed text-[#465563]">
                  {t.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="pt-6 space-y-8">
          {/* 1. Need survey flow */}
          <div>
            <h4 className="text-[15px] font-semibold text-[#173B57] mb-3">
              Quy trình khảo sát xuất phát từ nhu cầu thực tế
            </h4>
            <div className="flex flex-col md:flex-row md:items-stretch gap-2">
              {NEED_SURVEY_STEPS.map((step, idx) => (
                <div key={step} className="flex items-center gap-2 flex-1">
                  <div className="flex-1 h-full p-3.5 bg-[#F4F7F8] border border-[#DCE4E8] text-[13px] text-[#173B57] leading-snug">
                    <span className="font-mono text-[11px] text-[#0F726C] block mb-1">
                      0{idx + 1}
                    </span>
                    {step}
                  </div>
                  {idx < NEED_SURVEY_STEPS.length - 1 && (
                    <ArrowRight
                      className="hidden md:block w-4 h-4 text-[#5E6D7B] shrink-0"
                      aria-hidden="true"
                    />
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* 2. Mastery stages */}
          <div className="pt-6 border-t border-[#E6ECEF]">
            <h4 className="text-[15px] font-semibold text-[#173B57] mb-3">
              Làm chủ và duy trì kỹ thuật mới là thước đo hiệu quả
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {MASTERY_STAGES.map((s) => (
                <div key={s.step} className="p-4 bg-[#DDF2EE]/55 border border-[#C6DED9]">
                  <span className="font-mono text-[11px] text-[#0F726C] font-medium">
                    Bước {s.step}
                  </span>
                  <p className="text-[14px] font-semibold text-[#173B57] mt-1 leading-snug">
                    {s.title}
                  </p>
                  <p className="text-[12px] text-[#465563] mt-1 leading-snug">{s.note}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
