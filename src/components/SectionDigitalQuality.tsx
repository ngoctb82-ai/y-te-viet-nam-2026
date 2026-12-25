import {
  BookOpenCheck,
  Database,
  FileHeart,
  FileText,
  Landmark,
  Laptop,
  Scale,
  ScrollText,
  Smile,
  UserCheck,
} from 'lucide-react';
import {
  DataRecord,
  computeInstitutionalSummary,
  findRecord,
  formatRecordDisplayValue,
} from '../utils/dataset';
import { useInViewOnce } from '../hooks/useDataMotion';
import { CountUp } from './CountUp';
import { InfoTooltip } from './InfoTooltip';

interface SectionDigitalQualityProps {
  records: DataRecord[];
}

const DIGITAL_ICONS: Record<string, typeof FileHeart> = {
  'DIG-001': FileHeart,
  'DIG-002': Database,
  'DIG-003': UserCheck,
};

const POLICY_ICONS = [Scale, Landmark, FileText, BookOpenCheck, ScrollText];

export function SectionDigitalQuality({ records }: SectionDigitalQualityProps) {
  const { ref: kpiRef, inView: kpiInView } = useInViewOnce<HTMLDivElement>();
  const { ref: qltRef, inView: qltInView } = useInViewOnce<HTMLDivElement>();
  const { ref: polRef, inView: polInView } = useInViewOnce<HTMLDivElement>();

  const dig001 = findRecord(records, 'DIG-001');
  const dig002 = findRecord(records, 'DIG-002');
  const dig003 = findRecord(records, 'DIG-003');
  const qlt001 = findRecord(records, 'QLT-001');

  const digitalList = [dig001, dig002, dig003].filter((r): r is DataRecord => Boolean(r));
  const inst = computeInstitutionalSummary(records);
  const satisfactionPct = qlt001?.gia_tri ?? 80;

  return (
    <section
      id="chuyen-doi-so"
      aria-labelledby="heading-chuyen-doi-so"
      className="py-16 md:py-24 border-b border-[#DCE4E8] bg-[#FFFFFF] scroll-mt-16"
    >
      <div className="max-w-[1240px] mx-auto px-5 md:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-10 md:mb-12">
          <div className="flex items-center gap-2 text-[12px] text-[#465563] mb-3">
            <span className="inline-flex items-center justify-center w-6 h-6 bg-[#DDF2EE] text-[#138A83] shrink-0">
              <Laptop className="w-3.5 h-3.5" aria-hidden="true" />
            </span>
            <span className="font-mono text-[#0F726C] font-medium">04</span>
            <span aria-hidden="true">·</span>
            <span>Chuyển đổi số và chất lượng phục vụ</span>
          </div>
          <h2
            id="heading-chuyen-doi-so"
            className="font-serif text-[30px] sm:text-[36px] font-semibold leading-[1.18] text-[#173B57]"
          >
            Chuyển đổi số
          </h2>
        </div>

        {/* Three independent Digital KPI cards with Count-up and tooltips */}
        <div
          ref={kpiRef}
          className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5 mb-10"
        >
          {digitalList.map((rec, idx) => {
            const fmt = formatRecordDisplayValue(rec);
            const Icon = DIGITAL_ICONS[rec.id] ?? Database;
            return (
              <div
                key={rec.id}
                style={{ transitionDelay: `${idx * 110}ms` }}
                className={`reveal-item ${kpiInView ? 'is-visible' : ''} flex flex-col h-full text-left p-6 bg-[#DDF2EE]/35 border border-[#C6DED9] shadow-[0_1px_3px_rgba(23,59,87,0.05)]`}
              >
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="w-10 h-10 inline-flex items-center justify-center bg-white border border-[#C6DED9] text-[#138A83]">
                    <Icon className="w-5 h-5" strokeWidth={1.85} aria-hidden="true" />
                  </div>
                  <InfoTooltip
                    align="right"
                    label={`Ghi chú thống kê ${rec.ten_chi_so}`}
                    content={rec.ghi_chu_gioi_han}
                    source={rec.nguon}
                  />
                </div>
                <div className="flex items-baseline gap-2 flex-wrap">
                  <span className="font-serif text-[34px] font-semibold text-[#138A83] leading-none">
                    <CountUp
                      value={rec.gia_tri ?? 0}
                      active={kpiInView}
                      durationMs={1050}
                      delayMs={idx * 110}
                    />
                  </span>
                  <span className="text-[14px] text-[#465563]">{fmt.unitLabel}</span>
                </div>
                <h3 className="mt-3 text-[15px] font-semibold text-[#173B57] leading-snug">
                  {rec.ten_chi_so}
                </h3>
              </div>
            );
          })}
        </div>

        {/* Quality & Satisfaction — single primary KPI location on page */}
        <div
          ref={qltRef}
          className={`reveal-item ${qltInView ? 'is-visible' : ''} bg-white border border-[#DCE4E8] shadow-[0_1px_3px_rgba(23,59,87,0.05)] p-6 md:p-8 mb-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center`}
        >
          <div className="lg:col-span-5">
            <div className="flex items-center justify-between gap-3 mb-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 inline-flex items-center justify-center bg-[#DDF2EE] text-[#138A83] shrink-0">
                  <Smile className="w-5 h-5" strokeWidth={1.85} aria-hidden="true" />
                </div>
                <h3 className="font-serif text-[24px] font-semibold text-[#173B57] leading-tight">
                  Tỷ lệ hài lòng của người bệnh
                </h3>
              </div>
              <InfoTooltip
                align="right"
                label="Lưu ý tỷ lệ hài lòng người bệnh"
                content={qlt001?.ghi_chu_gioi_han ?? 'Chỉ nêu ngưỡng trên 80%; thiếu cỡ mẫu và kỳ khảo sát.'}
                source={qlt001?.nguon}
              />
            </div>
            <div className="mt-3 flex items-baseline gap-2.5 flex-wrap">
              <span className="font-serif text-[44px] font-semibold text-[#138A83] leading-none">
                <CountUp
                  value={satisfactionPct}
                  active={qltInView}
                  durationMs={950}
                  prefix="Trên "
                  suffix="%"
                />
              </span>
            </div>
            <p className="mt-3 text-[14px] leading-relaxed text-[#465563]">
              {qlt001?.mo_ta}
            </p>
          </div>

          <div className="lg:col-span-7">
            <div
              className="w-full h-11 bg-[#E8EEF0] flex overflow-hidden border border-[#DCE4E8]"
              role="img"
              aria-label="Tỷ lệ hài lòng của người bệnh đạt trên 80%"
            >
              <div
                className={`bar-grow ${qltInView ? 'is-visible' : ''} h-full flex w-full`}
                style={{ transitionDelay: '100ms' }}
              >
                <div
                  className="h-full bg-[#138A83] flex items-center justify-end pr-3.5"
                  style={{ width: `${satisfactionPct}%` }}
                >
                  <span className="font-mono text-[13px] text-white tabular-nums">
                    Ngưỡng {satisfactionPct}%
                  </span>
                </div>
                <div
                  className="h-full hatch-open-ended border-l border-dashed border-[#138A83]/60"
                  style={{ width: `${100 - satisfactionPct}%` }}
                />
              </div>
            </div>
            <div className="mt-2.5 flex items-center justify-between text-[11px] font-mono text-[#5E6D7B] tabular-nums">
              <span>0%</span>
              <span>80%</span>
              <span>Biên mở (&gt;80%)</span>
            </div>
          </div>
        </div>

        {/* Institutional Policy Support with sequential reveal & count-up */}
        <div
          ref={polRef}
          className={`reveal-item ${polInView ? 'is-visible' : ''} bg-white border border-[#DCE4E8] shadow-[0_1px_3px_rgba(23,59,87,0.05)] p-6 md:p-8`}
        >
          <div className="pb-5 border-b border-[#E6ECEF] flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2">
            <div>
              <p className="text-[12px] text-[#5E6D7B] mb-1">
                Kết quả hoàn thiện thể chế năm 2026
              </p>
              <h3 className="font-serif text-[22px] sm:text-[24px] font-semibold text-[#173B57]">
                Văn bản quy phạm pháp luật và đề án tham mưu
              </h3>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 divide-y sm:divide-y-0 sm:divide-x divide-[#E6ECEF]">
            {inst.issuedRecords.map((rec, idx) => {
              const Icon = POLICY_ICONS[idx % POLICY_ICONS.length];
              return (
                <div
                  key={rec.id}
                  style={{ transitionDelay: `${idx * 75}ms` }}
                  className={`reveal-item ${polInView ? 'is-visible' : ''} pt-5 sm:px-4 first:sm:pl-0 last:sm:pr-0`}
                >
                  <div className="w-8 h-8 mb-3 inline-flex items-center justify-center bg-[#DDF2EE] text-[#138A83]">
                    <Icon className="w-4 h-4" strokeWidth={1.85} aria-hidden="true" />
                  </div>
                  <div className="flex items-baseline gap-1.5">
                    <span className="font-serif text-[32px] font-semibold text-[#173B57] leading-none">
                      <CountUp
                        value={rec.gia_tri ?? 0}
                        active={polInView}
                        durationMs={700}
                        delayMs={idx * 75}
                      />
                    </span>
                    <span className="text-[13px] text-[#465563]">{rec.don_vi}</span>
                  </div>
                  <p className="mt-2 text-[13px] font-medium text-[#173B57] leading-snug">
                    {rec.ten_chi_so}
                  </p>
                  <p className="mt-1.5 text-[12px] leading-relaxed text-[#5E6D7B]">
                    {rec.mo_ta}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
