import { useState } from 'react';
import { BedDouble, Building2, Hospital, Stethoscope } from 'lucide-react';
import {
  DataRecord,
  computeHospitalShare,
  findRecord,
  formatRecordDisplayValue,
} from '../utils/dataset';
import { useInViewOnce } from '../hooks/useDataMotion';
import { CountUp } from './CountUp';
import { InfoTooltip } from './InfoTooltip';

interface SectionScaleProps {
  records: DataRecord[];
}

type HospitalSelection = 'all' | 'public' | 'private';

export function SectionScale({ records }: SectionScaleProps) {
  const [hospitalView, setHospitalView] = useState<HospitalSelection>('all');
  const { ref: networkRef, inView: networkInView } = useInViewOnce<HTMLDivElement>();
  const { ref: volumeRef, inView: volumeInView } = useInViewOnce<HTMLDivElement>();

  const sys001 = findRecord(records, 'SYS-001');
  const sys002 = findRecord(records, 'SYS-002');
  const sys003 = findRecord(records, 'SYS-003');
  const sys004 = findRecord(records, 'SYS-004');
  const sys005 = findRecord(records, 'SYS-005');
  const sys006 = findRecord(records, 'SYS-006');

  const share = computeHospitalShare(records);

  const activeHospitalRecord =
    hospitalView === 'public'
      ? sys003
      : hospitalView === 'private'
        ? sys004
        : sys002;

  const radius = 68;
  const circumference = 2 * Math.PI * radius;
  const publicStroke = (share.publicShareApproxPct / 100) * circumference;
  const privateStroke = (share.privateShareApproxPct / 100) * circumference;

  return (
    <section
      id="quy-mo"
      aria-labelledby="heading-quy-mo"
      className="py-16 md:py-24 border-b border-[#C6DED9] bg-[#EEF8F6] scroll-mt-16"
    >
      <div className="max-w-[1240px] mx-auto px-5 md:px-8">
        {/* Chapter header */}
        <div className="max-w-3xl mb-10 md:mb-12">
          <div className="flex items-center gap-2 text-[12px] text-[#465563] mb-3">
            <span className="inline-flex items-center justify-center w-6 h-6 bg-white border border-[#C6DED9] text-[#138A83] shrink-0">
              <Building2 className="w-3.5 h-3.5" aria-hidden="true" />
            </span>
            <span className="font-mono text-[#0F726C] font-medium">01</span>
            <span aria-hidden="true">·</span>
            <span>Quy mô hệ thống</span>
          </div>
          <h2
            id="heading-quy-mo"
            className="font-serif text-[30px] sm:text-[36px] font-semibold leading-[1.18] text-[#173B57]"
          >
            Mạng lưới rộng khắp và khối lượng phục vụ lớn
          </h2>
        </div>

        {/* Sub-module A: Cơ sở vs Bệnh viện & Cơ cấu công lập / tư nhân */}
        <div
          ref={networkRef}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch mb-12"
        >
          {/* Left: Scale distinction (~50,000 facilities vs ~1,600 hospitals) */}
          <div
            style={{ transitionDelay: '0ms' }}
            className={`reveal-item ${networkInView ? 'is-visible' : ''} lg:col-span-5 bg-white border border-[#DCE4E8] shadow-[0_1px_3px_rgba(23,59,87,0.05)] p-6 md:p-8 flex flex-col justify-center`}
          >
            <div className="pb-6 border-b border-[#E6ECEF]">
              <div className="flex items-center justify-between gap-2 text-[13px] font-medium text-[#465563]">
                <span className="inline-flex items-center gap-2">
                  <Building2 className="w-4 h-4 text-[#138A83] shrink-0" aria-hidden="true" />
                  <span>Tổng số cơ sở khám bệnh, chữa bệnh</span>
                </span>
                <InfoTooltip
                  align="right"
                  label="Giải thích tổng số cơ sở"
                  content="Bao gồm bệnh viện, phòng khám, trạm y tế và các cơ sở khám, chữa bệnh được cấp phép. Không đồng nhất với số lượng bệnh viện."
                />
              </div>
              <div className="mt-2.5 flex items-baseline gap-2 flex-wrap">
                <span className="font-serif text-[36px] sm:text-[40px] font-semibold text-[#138A83] leading-none">
                  <CountUp
                    value={sys001?.gia_tri ?? 50000}
                    active={networkInView}
                    durationMs={1000}
                    prefix="Khoảng "
                  />
                </span>
                <span className="text-[15px] text-[#465563]">cơ sở</span>
              </div>
            </div>

            <div className="pt-6">
              <div className="flex items-center justify-between gap-2 text-[13px] font-medium text-[#173B57]">
                <span className="inline-flex items-center gap-2">
                  <Hospital className="w-4 h-4 text-[#138A83] shrink-0" aria-hidden="true" />
                  <span>Trong đó có số bệnh viện</span>
                </span>
                <InfoTooltip
                  align="right"
                  label="Giải thích số bệnh viện"
                  content="Khoảng 1.600 bệnh viện nằm trong tổng số khoảng 50.000 cơ sở khám bệnh, chữa bệnh trên cả nước."
                />
              </div>
              <div className="mt-2 flex items-baseline gap-2 flex-wrap">
                <span className="font-serif text-[30px] font-semibold text-[#173B57] leading-none">
                  <CountUp
                    value={sys002?.gia_tri ?? 1600}
                    active={networkInView}
                    durationMs={900}
                    delayMs={180}
                    prefix="Khoảng "
                  />
                </span>
                <span className="text-[14px] text-[#465563]">bệnh viện</span>
              </div>
            </div>
          </div>

          {/* Right: Interactive Hospital Ownership Composition */}
          <div
            style={{ transitionDelay: '140ms' }}
            className={`reveal-item ${networkInView ? 'is-visible' : ''} lg:col-span-7 bg-white border border-[#DCE4E8] shadow-[0_1px_3px_rgba(23,59,87,0.05)] p-6 md:p-8 flex flex-col justify-center`}
          >
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
              <div className="flex items-center gap-2">
                <h3 className="text-[18px] font-semibold text-[#173B57]">
                  Bệnh viện công lập và tư nhân
                </h3>
                <InfoTooltip
                  label="Lưu ý tỷ trọng bệnh viện công và tư"
                  content="Tỷ trọng ước tính 75% công lập và 25% tư nhân được tính từ các số liệu xấp xỉ (1.200 và 400 trên khoảng 1.600 bệnh viện), không phải tỷ lệ công bố độc lập."
                />
              </div>

              <div
                role="group"
                aria-label="Chọn nhóm bệnh viện"
                className="inline-flex items-center gap-1 p-1 bg-[#F4F7F8] border border-[#E6ECEF] self-start shrink-0"
              >
                {(
                  [
                    { key: 'all', label: 'Tất cả' },
                    { key: 'public', label: 'Công lập' },
                    { key: 'private', label: 'Tư nhân' },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setHospitalView(tab.key)}
                    aria-pressed={hospitalView === tab.key}
                    className={`px-3 py-1.5 text-[12px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      hospitalView === tab.key
                        ? 'bg-[#138A83] text-white shadow-[0_1px_2px_rgba(23,59,87,0.12)]'
                        : 'text-[#465563] hover:text-[#173B57]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
              <div className="md:col-span-5 flex flex-col items-center">
                <svg
                  viewBox="0 0 180 180"
                  className="w-44 h-44"
                  role="img"
                  aria-label="Biểu đồ cơ cấu khoảng 1.600 bệnh viện gồm khoảng 1.200 công lập và khoảng 400 tư nhân"
                >
                  <circle
                    cx="90"
                    cy="90"
                    r={radius}
                    fill="none"
                    stroke="#E8EEF0"
                    strokeWidth="22"
                  />
                  <circle
                    cx="90"
                    cy="90"
                    r={radius}
                    fill="none"
                    stroke="#173B57"
                    strokeWidth={hospitalView === 'public' ? 26 : 22}
                    strokeDasharray={`${networkInView ? publicStroke : 0} ${circumference}`}
                    strokeDashoffset={0}
                    transform="rotate(-90 90 90)"
                    opacity={hospitalView === 'private' ? 0.28 : 1}
                    className="donut-segment cursor-pointer"
                    onClick={() => setHospitalView('public')}
                  />
                  <circle
                    cx="90"
                    cy="90"
                    r={radius}
                    fill="none"
                    stroke="#5B9BD5"
                    strokeWidth={hospitalView === 'private' ? 26 : 22}
                    strokeDasharray={`${networkInView ? privateStroke : 0} ${circumference}`}
                    strokeDashoffset={networkInView ? -publicStroke : 0}
                    transform="rotate(-90 90 90)"
                    opacity={hospitalView === 'public' ? 0.28 : 1}
                    className="donut-segment cursor-pointer"
                    style={{ transitionDelay: networkInView ? '180ms' : '0ms' }}
                    onClick={() => setHospitalView('private')}
                  />
                  <text
                    x="90"
                    y="85"
                    textAnchor="middle"
                    className="fill-[#173B57] font-serif text-[22px] font-semibold tabular-nums"
                  >
                    {hospitalView === 'public'
                      ? '~1.200'
                      : hospitalView === 'private'
                        ? '~400'
                        : '~1.600'}
                  </text>
                  <text
                    x="90"
                    y="105"
                    textAnchor="middle"
                    className="fill-[#5E6D7B] font-sans text-[11px]"
                  >
                    {hospitalView === 'public'
                      ? 'công lập (~75%)'
                      : hospitalView === 'private'
                        ? 'tư nhân (~25%)'
                        : 'bệnh viện'}
                  </text>
                </svg>

                <div className="w-full max-w-[260px] mt-4">
                  <div className="h-3 w-full flex overflow-hidden bg-[#E8EEF0]">
                    <div
                      className={`bar-grow ${networkInView ? 'is-visible' : ''} h-full flex w-full`}
                      style={{ transitionDelay: '220ms' }}
                    >
                      <div
                        className="h-full bg-[#173B57] transition-opacity duration-200"
                        style={{
                          width: `${share.publicShareApproxPct}%`,
                          opacity: hospitalView === 'private' ? 0.3 : 1,
                        }}
                      />
                      <div
                        className="h-full bg-[#5B9BD5] transition-opacity duration-200"
                        style={{
                          width: `${share.privateShareApproxPct}%`,
                          opacity: hospitalView === 'public' ? 0.3 : 1,
                        }}
                      />
                    </div>
                  </div>
                  <div className="mt-2.5 space-y-1.5 text-[12px]">
                    <button
                      type="button"
                      onClick={() => setHospitalView('public')}
                      className="w-full flex items-center justify-between text-left hover:text-[#0F726C] cursor-pointer"
                    >
                      <span className="flex items-center gap-2 text-[#173B57]">
                        <span
                          className="w-2.5 h-2.5 bg-[#173B57] inline-block shrink-0"
                          aria-hidden="true"
                        />
                        <span>Công lập</span>
                      </span>
                      <span className="font-mono tabular-nums text-[#465563]">
                        Khoảng 1.200 (~75%)
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setHospitalView('private')}
                      className="w-full flex items-center justify-between text-left hover:text-[#2F6EA8] cursor-pointer"
                    >
                      <span className="flex items-center gap-2 text-[#173B57]">
                        <span
                          className="w-2.5 h-2.5 bg-[#5B9BD5] inline-block shrink-0"
                          aria-hidden="true"
                        />
                        <span>Tư nhân</span>
                      </span>
                      <span className="font-mono tabular-nums text-[#465563]">
                        Khoảng 400 (~25%)
                      </span>
                    </button>
                  </div>
                </div>
              </div>

              <div className="md:col-span-7 border-t md:border-t-0 md:border-l border-[#E6ECEF] pt-5 md:pt-0 md:pl-6 flex flex-col justify-center">
                {activeHospitalRecord && (
                  <>
                    <h4 className="text-[17px] font-semibold text-[#173B57]">
                      {activeHospitalRecord.ten_chi_so}
                    </h4>
                    <div className="mt-2 flex items-baseline gap-2 flex-wrap">
                      <span className="font-serif text-[30px] font-semibold text-[#138A83] tabular-nums">
                        {formatRecordDisplayValue(activeHospitalRecord).headline}
                      </span>
                      <span className="text-[14px] text-[#465563]">bệnh viện</span>
                      {hospitalView === 'public' && (
                        <span className="text-[13px] font-mono text-[#173B57] tabular-nums">
                          (ước tính ~{share.publicShareApproxPct}%)
                        </span>
                      )}
                      {hospitalView === 'private' && (
                        <span className="text-[13px] font-mono text-[#2F6EA8] tabular-nums">
                          (ước tính ~{share.privateShareApproxPct}%)
                        </span>
                      )}
                    </div>
                    <p className="mt-3 text-[14px] leading-relaxed text-[#465563]">
                      {activeHospitalRecord.mo_ta}
                    </p>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Sub-module B: Service Volume strictly in unit "lượt" (NO 90M visits here!) */}
        <div
          ref={volumeRef}
          className={`reveal-item ${volumeInView ? 'is-visible' : ''} bg-white border border-[#DCE4E8] shadow-[0_1px_3px_rgba(23,59,87,0.05)] p-6 md:p-8`}
        >
          <div className="pb-5 border-b border-[#E6ECEF] flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2">
            <h3 className="font-serif text-[22px] sm:text-[24px] font-semibold text-[#173B57]">
              Khối lượng phục vụ khám bệnh, chữa bệnh năm 2026
            </h3>
            <span className="text-[12px] text-[#5E6D7B]">Đơn vị tính: lượt dịch vụ</span>
          </div>

          <div className="pt-7 space-y-8">
            {/* Bar 1: Trên 200 triệu lượt khám bệnh, chữa bệnh ngoại trú */}
            <div>
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2 mb-2.5">
                <span className="inline-flex items-center gap-2 text-[15px] font-semibold text-[#173B57]">
                  <Stethoscope className="w-4 h-4 text-[#138A83] shrink-0" aria-hidden="true" />
                  <span>{sys005?.ten_chi_so}</span>
                  <InfoTooltip
                    label="Lưu ý lượt khám ngoại trú"
                    content="Cụm “trên 200 triệu lượt khám bệnh, chữa bệnh ngoại trú” là cập nhật do ban biên tập cung cấp. Đơn vị là lượt dịch vụ, không đồng nghĩa số người duy nhất."
                    source={sys005?.nguon}
                  />
                </span>
                <div className="flex items-baseline gap-1.5 shrink-0">
                  <span className="font-serif text-[26px] font-semibold text-[#138A83]">
                    <CountUp
                      value={(sys005?.gia_tri ?? 200000000) / 1_000_000}
                      active={volumeInView}
                      durationMs={950}
                      prefix="Trên "
                      suffix=" triệu"
                    />
                  </span>
                  <span className="text-[14px] text-[#465563]">lượt</span>
                </div>
              </div>
              <div className="w-full h-9 bg-[#E8EEF0] overflow-hidden relative flex">
                <div
                  className={`bar-grow ${volumeInView ? 'is-visible' : ''} h-full flex w-full`}
                  role="img"
                  aria-label="Trên 200 triệu lượt khám bệnh, chữa bệnh ngoại trú"
                >
                  <div className="h-full bg-[#138A83]" style={{ width: '92%' }} />
                  <div
                    className="h-full hatch-open-ended border-l border-dashed border-[#138A83]/60"
                    style={{ width: '8%' }}
                    title="Ngưỡng tối thiểu trên 200 triệu lượt"
                  />
                </div>
              </div>
              <p className="mt-2 text-[13px] text-[#465563] leading-relaxed">
                {sys005?.mo_ta}
              </p>
            </div>

            {/* Bar 2: Trên 20 triệu lượt điều trị nội trú */}
            <div>
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2 mb-2.5">
                <span className="inline-flex items-center gap-2 text-[15px] font-semibold text-[#173B57]">
                  <BedDouble className="w-4 h-4 text-[#5B9BD5] shrink-0" aria-hidden="true" />
                  <span>{sys006?.ten_chi_so}</span>
                  <InfoTooltip
                    label="Giải thích lượt điều trị nội trú"
                    content="Số liệu tối thiểu được nêu là trên 20 triệu lượt điều trị nội trú; không chuyển thành con số tuyệt đối chính xác."
                  />
                </span>
                <div className="flex items-baseline gap-1.5 shrink-0">
                  <span className="font-serif text-[26px] font-semibold text-[#173B57]">
                    <CountUp
                      value={(sys006?.gia_tri ?? 20000000) / 1_000_000}
                      active={volumeInView}
                      durationMs={900}
                      delayMs={140}
                      prefix="Trên "
                      suffix=" triệu"
                    />
                  </span>
                  <span className="text-[14px] text-[#465563]">lượt</span>
                </div>
              </div>
              <div className="w-full h-9 bg-[#E8EEF0] overflow-hidden">
                <div
                  className={`bar-grow ${volumeInView ? 'is-visible' : ''} h-full flex w-full`}
                  style={{ transitionDelay: '140ms' }}
                  role="img"
                  aria-label="Trên 20 triệu lượt điều trị nội trú"
                >
                  <div
                    className="h-full bg-[#5B9BD5]"
                    style={{ width: '10%' }}
                    title="20 triệu lượt"
                  />
                  <div
                    className="h-full hatch-open-ended border-r border-dashed border-[#5B9BD5]/60"
                    style={{ width: '5%' }}
                    title="Trên 20 triệu lượt"
                  />
                </div>
              </div>
              <p className="mt-2 text-[13px] text-[#465563] leading-relaxed">
                {sys006?.mo_ta}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
