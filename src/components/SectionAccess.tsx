import { HeartPulse, ShieldCheck, Users } from 'lucide-react';
import { DataRecord, findRecord, formatRecordDisplayValue } from '../utils/dataset';

interface SectionAccessProps {
  records: DataRecord[];
}

export function SectionAccess({ records }: SectionAccessProps) {
  const acc001 = findRecord(records, 'ACC-001');
  const acc002 = findRecord(records, 'ACC-002');
  const pct = acc002?.gia_tri ?? 87;

  return (
    <section
      id="tiep-can"
      aria-labelledby="heading-tiep-can"
      className="py-16 md:py-24 border-b border-[#C9D9E8] bg-[#E4EEF7]/75 scroll-mt-16"
    >
      <div className="max-w-[1240px] mx-auto px-5 md:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-10 md:mb-12">
          <div className="flex items-center gap-2 text-[12px] text-[#526C85] mb-3">
            <span className="inline-flex items-center justify-center w-6 h-6 bg-white border border-[#C9D9E8] text-[#0E5A9E] shrink-0">
              <HeartPulse className="w-3.5 h-3.5" aria-hidden="true" />
            </span>
            <span className="font-mono text-[#0E5A9E] font-medium">02</span>
            <span aria-hidden="true">·</span>
            <span>Tiếp cận chăm sóc sức khỏe</span>
          </div>
          <h2
            id="heading-tiep-can"
            className="font-serif text-[30px] sm:text-[36px] font-semibold leading-[1.18] text-[#102438]"
          >
            Độ bao phủ khám sức khỏe định kỳ, sàng lọc
          </h2>
        </div>

        {/* Clean 2-column balanced metrics band (no inline body photo) */}
        <div className="bg-white border border-[#C9D9E8] p-6 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Primary KPI */}
          <div className="lg:col-span-5 lg:pr-8 lg:border-r border-[#DCE7F2]">
            <div className="w-10 h-10 mb-4 inline-flex items-center justify-center bg-[#E3EFFA] text-[#0E5A9E]">
              <Users className="w-5 h-5" strokeWidth={1.85} aria-hidden="true" />
            </div>
            <div className="flex items-baseline gap-2 flex-wrap">
              <span className="font-serif text-[40px] sm:text-[48px] font-semibold tracking-tight text-[#102438] tabular-nums leading-none">
                {acc001 ? formatRecordDisplayValue(acc001).headline : 'Khoảng 89,3 triệu'}
              </span>
              <span className="text-[17px] text-[#334E68]">người</span>
            </div>
            <p className="mt-3 text-[15px] leading-relaxed text-[#334E68]">
              {acc001?.mo_ta}
            </p>
          </div>

          {/* Progress bar */}
          <div className="lg:col-span-7">
            <div className="flex items-center justify-between gap-4 mb-4 flex-wrap">
              <span className="inline-flex items-center gap-2 text-[15px] font-semibold text-[#102438]">
                <ShieldCheck className="w-4.5 h-4.5 text-[#0E5A9E] shrink-0" aria-hidden="true" />
                <span>Tỷ lệ dân số được khám sức khỏe, sàng lọc</span>
              </span>
              <span className="font-serif text-[32px] font-semibold text-[#0E5A9E] tabular-nums shrink-0 leading-none">
                Khoảng {pct}%
              </span>
            </div>

            <div
              className="w-full h-11 bg-[#E4EEF7] flex overflow-hidden border border-[#C9D9E8]"
              role="img"
              aria-label="Khoảng 87% dân số được khám sức khỏe định kỳ, sàng lọc trên thang 100%"
            >
              <div
                className="h-full bg-[#0E5A9E] flex items-center justify-end pr-3.5"
                style={{ width: `${pct}%` }}
              >
                <span className="font-mono text-[13px] text-white font-medium tabular-nums">
                  ~{pct}%
                </span>
              </div>
              <div
                className="h-full hatch-gap"
                style={{ width: `${100 - pct}%` }}
              />
            </div>

            <div className="mt-2.5 flex items-center justify-between text-[11px] font-mono text-[#526C85] tabular-nums">
              <span>0%</span>
              <span>50%</span>
              <span>100%</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
