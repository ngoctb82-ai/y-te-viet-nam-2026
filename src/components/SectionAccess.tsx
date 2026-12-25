import { HeartPulse, ShieldCheck, Users } from 'lucide-react';
import { DataRecord, findRecord, formatVietnameseNumber } from '../utils/dataset';
import { useInViewOnce } from '../hooks/useDataMotion';
import { CountUp } from './CountUp';

interface SectionAccessProps {
  records: DataRecord[];
}

export function SectionAccess({ records }: SectionAccessProps) {
  const { ref: cardRef, inView: cardInView } = useInViewOnce<HTMLDivElement>();
  const acc001 = findRecord(records, 'ACC-001');
  const acc002 = findRecord(records, 'ACC-002');
  const pct = acc002?.gia_tri ?? 91.88;
  const pctLabel = formatVietnameseNumber(pct);

  const radius = 56;
  const circumference = 2 * Math.PI * radius;
  const progressArc = (pct / 100) * circumference;

  return (
    <section
      id="tiep-can"
      aria-labelledby="heading-tiep-can"
      className="py-16 md:py-24 border-b border-[#C6DED9] bg-[#DDF2EE] scroll-mt-16"
    >
      <div className="max-w-[1240px] mx-auto px-5 md:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-10 md:mb-12">
          <div className="flex items-center gap-2 text-[12px] text-[#465563] mb-3">
            <span className="inline-flex items-center justify-center w-6 h-6 bg-white border border-[#C6DED9] text-[#138A83] shrink-0">
              <HeartPulse className="w-3.5 h-3.5" aria-hidden="true" />
            </span>
            <span className="font-mono text-[#0F726C] font-medium">02</span>
            <span aria-hidden="true">·</span>
            <span>Tiếp cận dịch vụ</span>
          </div>
          <h2
            id="heading-tiep-can"
            className="font-serif text-[30px] sm:text-[36px] font-semibold leading-[1.18] text-[#173B57]"
          >
            Độ bao phủ khám sức khỏe định kỳ, sàng lọc
          </h2>
        </div>

        {/* Balanced metrics band: Khoảng 93,9 triệu người + radial 91,88% ring + progress bar */}
        <div
          ref={cardRef}
          className={`reveal-item ${cardInView ? 'is-visible' : ''} bg-white border border-[#C6DED9] shadow-[0_1px_3px_rgba(23,59,87,0.06)] p-6 md:p-10`}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Primary KPI: Khoảng 93,9 triệu người */}
            <div className="lg:col-span-5 lg:pr-8 lg:border-r border-[#C6DED9]">
              <div className="w-10 h-10 mb-4 inline-flex items-center justify-center bg-[#DDF2EE] text-[#138A83]">
                <Users className="w-5 h-5" strokeWidth={1.85} aria-hidden="true" />
              </div>
              <div className="flex items-baseline gap-2 flex-wrap">
                <span className="font-serif text-[40px] sm:text-[48px] font-semibold tracking-tight text-[#138A83] leading-none">
                  <CountUp
                    value={(acc001?.gia_tri ?? 93900000) / 1_000_000}
                    active={cardInView}
                    durationMs={1000}
                    decimals={1}
                    prefix="Khoảng "
                    suffix=" triệu"
                  />
                </span>
                <span className="text-[17px] text-[#465563]">người</span>
              </div>
              <p className="mt-3 text-[15px] leading-relaxed text-[#465563]">
                Khoảng 93,9 triệu người được khám sức khỏe định kỳ, khám sàng lọc, tương đương khoảng 91,88% dân số.
              </p>
            </div>

            {/* Radial ring + progress bar for 91,88% */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
              <div className="sm:col-span-5 flex flex-col items-center">
                <svg
                  viewBox="0 0 144 144"
                  className="w-36 h-36"
                  role="img"
                  aria-label={`Vòng tròn tỷ lệ ${pctLabel}% dân số được khám sức khỏe định kỳ, sàng lọc`}
                >
                  <circle
                    cx="72"
                    cy="72"
                    r={radius}
                    fill="none"
                    stroke="#E8EEF0"
                    strokeWidth="14"
                  />
                  <circle
                    cx="72"
                    cy="72"
                    r={radius}
                    fill="none"
                    stroke="#138A83"
                    strokeWidth="14"
                    strokeLinecap="butt"
                    strokeDasharray={`${cardInView ? progressArc : 0} ${circumference}`}
                    strokeDashoffset={0}
                    transform="rotate(-90 72 72)"
                    className="donut-segment"
                  />
                  <text
                    x="72"
                    y="68"
                    textAnchor="middle"
                    className="fill-[#173B57] font-serif text-[21px] font-semibold tabular-nums"
                  >
                    {pctLabel}%
                  </text>
                  <text
                    x="72"
                    y="88"
                    textAnchor="middle"
                    className="fill-[#5E6D7B] font-sans text-[11px]"
                  >
                    dân số
                  </text>
                </svg>
              </div>

              <div className="sm:col-span-7">
                <div className="flex items-center gap-2 mb-3 text-[15px] font-semibold text-[#173B57]">
                  <ShieldCheck className="w-4.5 h-4.5 text-[#138A83] shrink-0" aria-hidden="true" />
                  <span>Tỷ lệ dân số được khám, sàng lọc</span>
                </div>

                <div
                  className="w-full h-9 bg-[#E8EEF0] flex overflow-hidden border border-[#DCE4E8]"
                  role="img"
                  aria-label={`Khoảng ${pctLabel}% dân số được khám sức khỏe định kỳ, sàng lọc trên thang 100%`}
                >
                  <div
                    className={`bar-grow ${cardInView ? 'is-visible' : ''} h-full flex w-full`}
                    style={{ transitionDelay: '120ms' }}
                  >
                    <div
                      className="h-full bg-[#138A83] flex items-center justify-end pr-3"
                      style={{ width: `${pct}%` }}
                    >
                      <span className="font-mono text-[12px] text-white font-medium tabular-nums whitespace-nowrap">
                        Khoảng {pctLabel}%
                      </span>
                    </div>
                    <div
                      className="h-full hatch-gap"
                      style={{ width: `${100 - pct}%` }}
                    />
                  </div>
                </div>

                <div className="mt-2 flex items-center justify-between text-[11px] font-mono text-[#5E6D7B] tabular-nums">
                  <span>0%</span>
                  <span>50%</span>
                  <span>100%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
