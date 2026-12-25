import { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { ASSIGNMENT_CASES, AssignmentCase, DECISION_3919_META } from '../data/supplementaryData';
import { useInViewOnce } from '../hooks/useDataMotion';
import { CountUp } from './CountUp';
import { InfoTooltip } from './InfoTooltip';

export function VietnamNetworkMap() {
  const { ref, inView } = useInViewOnce<HTMLDivElement>();
  const [selectedCaseId, setSelectedCaseId] = useState<AssignmentCase['id']>('emergency');

  const activeCase =
    ASSIGNMENT_CASES.find((c) => c.id === selectedCaseId) ?? ASSIGNMENT_CASES[0];

  return (
    <div
      ref={ref}
      id="mang-luoi-3919"
      className={`reveal-item ${inView ? 'is-visible' : ''} bg-white border border-[#DCE4E8] shadow-[0_1px_3px_rgba(23,59,87,0.05)] p-6 md:p-8`}
    >
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 pb-6 border-b border-[#E6ECEF]">
        <div className="max-w-2xl">
          <h3 className="font-serif text-[24px] sm:text-[26px] font-semibold text-[#173B57] leading-snug">
            Mạng lưới chỉ đạo chuyên môn kỹ thuật toàn quốc
          </h3>
        </div>

        <div className="flex flex-wrap items-center gap-6 shrink-0 pt-2 lg:pt-0">
          <div>
            <div className="flex items-baseline gap-1.5">
              <span className="font-serif text-[32px] font-semibold text-[#138A83] leading-none">
                <CountUp value={DECISION_3919_META.specialtyGroups} active={inView} durationMs={750} />
              </span>
              <InfoTooltip
                align="right"
                label="Giải thích 34 nhóm chuyên khoa"
                content="34 nhóm chuyên khoa, lĩnh vực chuyên môn được phân công."
              />
            </div>
            <p className="text-[12px] text-[#5E6D7B] mt-1">nhóm chuyên khoa, lĩnh vực</p>
          </div>

          <div className="h-9 w-px bg-[#E6ECEF] hidden sm:block" aria-hidden="true" />

          <div>
            <div className="flex items-baseline gap-1.5">
              <span className="font-serif text-[32px] font-semibold text-[#173B57] leading-none">
                <CountUp value={DECISION_3919_META.provinces} active={inView} durationMs={750} delayMs={100} />
              </span>
              <InfoTooltip
                align="right"
                label="Giải thích phạm vi 34 tỉnh, thành phố"
                content="Phạm vi toàn quốc bao phủ 34 tỉnh, thành phố."
              />
            </div>
            <p className="text-[12px] text-[#5E6D7B] mt-1">tỉnh, thành phố</p>
          </div>
        </div>
      </div>

      {/* Case tabs */}
      <div
        className="pt-6 pb-4 flex flex-wrap gap-2"
        role="tablist"
        aria-label="Phân công chuyên môn kỹ thuật theo lĩnh vực và đơn vị"
      >
        {ASSIGNMENT_CASES.map((item) => {
          const active = selectedCaseId === item.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedCaseId(item.id)}
              className={`px-3.5 py-2 text-[12px] font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                active
                  ? 'bg-[#138A83] text-white border-[#138A83] hover:bg-[#0F726C]'
                  : 'bg-[#F4F7F8] text-[#173B57] border-[#DCE4E8] hover:border-[#138A83] hover:bg-[#DDF2EE]/45'
              }`}
            >
              {item.tabLabel}
            </button>
          );
        })}
      </div>

      {/* Active case detail panel */}
      <div className="p-5 md:p-6 bg-[#F4F7F8] border border-[#E6ECEF]" role="tabpanel">
        <h4 className="font-serif text-[21px] font-semibold text-[#173B57]">
          {activeCase.title}
        </h4>
        <p className="mt-1.5 text-[14px] leading-relaxed text-[#465563] max-w-3xl">
          {activeCase.summary}
        </p>

        <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-3">
          {activeCase.highlights.map((h) => (
            <div key={h.label} className="p-4 bg-white border border-[#DCE4E8]">
              <p className="font-serif text-[24px] font-semibold text-[#138A83] leading-tight tabular-nums">
                {h.value}
              </p>
              <p className="text-[13px] font-medium text-[#173B57] mt-1 leading-snug">
                {h.label}
              </p>
              {h.detail && (
                <p className="text-[12px] text-[#5E6D7B] mt-0.5 leading-snug">
                  {h.detail}
                </p>
              )}
            </div>
          ))}
        </div>

        <ul className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2.5">
          {activeCase.bullets.map((line) => (
            <li
              key={line}
              className="flex items-start gap-2 text-[13px] leading-relaxed text-[#173B57]"
            >
              <CheckCircle2
                className="w-4 h-4 text-[#138A83] shrink-0 mt-0.5"
                strokeWidth={1.85}
                aria-hidden="true"
              />
              <span>{line}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
