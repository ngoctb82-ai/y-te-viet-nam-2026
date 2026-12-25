import { useState } from 'react';
import {
  BACH_MAI_CASE_2026,
  ComparisonMetric,
  RESULTS_2020_2025,
  ROTATION_2025_2026_COHORT,
  ROTATION_2026_TOTAL,
  TASK_SCOPE_2026,
  TELEHEALTH_2025_2026,
  TRAINING_2026,
  TRANSFER_2025_2026,
} from '../data/supplementaryData';
import { useInViewOnce } from '../hooks/useDataMotion';
import { CountUp } from './CountUp';
import { InfoTooltip } from './InfoTooltip';
import { formatVietnameseNumber } from '../utils/dataset';

type ExplorerTab = 'training-tele' | 'rotation-transfer' | 'bach-mai' | 'period-2020-2025';

function PairedComparisonList({
  items,
  active,
}: {
  items: ComparisonMetric[];
  active: boolean;
}) {
  return (
    <div className="space-y-4">
      {items.map((item) => {
        const maxVal = Math.max(item.value2025, item.value2026, 1);
        const w25 = (item.value2025 / maxVal) * 100;
        const w26 = (item.value2026 / maxVal) * 100;
        const isUp = item.value2026 >= item.value2025;
        return (
          <div key={item.id} className="p-4 bg-[#F4F7F8] border border-[#DCE4E8]">
            <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2.5">
              <div>
                <p className="text-[14px] font-semibold text-[#173B57] leading-snug">
                  {item.label}
                </p>
                <p className="text-[11px] text-[#5E6D7B] mt-0.5">
                  Nhóm {item.comparedUnits} đơn vị so sánh · Đơn vị: {item.unit}
                </p>
              </div>
              <span
                className={`font-mono text-[12px] font-medium tabular-nums ${
                  isUp ? 'text-[#0F726C]' : 'text-[#9A6324]'
                }`}
              >
                {item.deltaLabel}
              </span>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-3">
                <span className="font-mono text-[11px] text-[#5E6D7B] w-9 shrink-0">2025</span>
                <div className="flex-1 h-4 bg-[#E8EEF0] overflow-hidden">
                  <div
                    className={`bar-grow ${active ? 'is-visible' : ''} h-full bg-[#5B9BD5]`}
                    style={{ width: `${w25}%` }}
                  />
                </div>
                <span className="font-mono text-[12px] text-[#465563] w-14 text-right tabular-nums shrink-0">
                  {formatVietnameseNumber(item.value2025)}
                </span>
              </div>

              <div className="flex items-center gap-3">
                <span className="font-mono text-[11px] font-medium text-[#173B57] w-9 shrink-0">2026</span>
                <div className="flex-1 h-4 bg-[#E8EEF0] overflow-hidden">
                  <div
                    className={`bar-grow ${active ? 'is-visible' : ''} h-full bg-[#138A83]`}
                    style={{ width: `${w26}%`, transitionDelay: '100ms' }}
                  />
                </div>
                <span className="font-mono text-[12px] font-semibold text-[#173B57] w-14 text-right tabular-nums shrink-0">
                  {formatVietnameseNumber(item.value2026)}
                </span>
              </div>
            </div>

            {item.extraNote && (
              <p className="mt-2 text-[11px] text-[#5E6D7B]">{item.extraNote}</p>
            )}
          </div>
        );
      })}
    </div>
  );
}

export function SectionActivities2026() {
  const [activeTab, setActiveTab] = useState<ExplorerTab>('training-tele');
  const { ref, inView } = useInViewOnce<HTMLDivElement>();

  return (
    <div
      ref={ref}
      className={`reveal-item ${inView ? 'is-visible' : ''} bg-white border border-[#DCE4E8] shadow-[0_1px_3px_rgba(23,59,87,0.05)] p-6 md:p-8`}
    >
      {/* Header + 3 distinct scope numbers (NEVER merged!) */}
      <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6 pb-6 border-b border-[#E6ECEF]">
        <div className="max-w-2xl">
          <h3 className="font-serif text-[23px] sm:text-[26px] font-semibold text-[#173B57] leading-snug">
            Kết quả đào tạo, hội chẩn, luân phiên và chuyển giao kỹ thuật
          </h3>
        </div>

        {/* 3 strictly separated unit counts */}
        <div className="grid grid-cols-3 gap-2 sm:gap-3 shrink-0 w-full lg:w-auto">
          <div className="p-3 bg-[#DDF2EE]/45 border border-[#C6DED9]">
            <div className="flex items-center justify-between gap-1">
              <span className="font-serif text-[24px] sm:text-[26px] font-semibold text-[#138A83] leading-none tabular-nums">
                {TASK_SCOPE_2026.overviewUnits}
              </span>
              <InfoTooltip
                align="right"
                label="Phạm vi 40 đơn vị"
                content="Số lượng bệnh viện, viện trực thuộc Bộ tham gia chỉ đạo chuyên môn (số tổng quan theo bài tham luận). Không gộp với 39 hay 36."
              />
            </div>
            <p className="text-[11px] text-[#465563] mt-1 leading-tight">
              Bệnh viện, viện (tổng quan)
            </p>
          </div>

          <div className="p-3 bg-[#F4F7F8] border border-[#DCE4E8]">
            <div className="flex items-center justify-between gap-1">
              <span className="font-serif text-[24px] sm:text-[26px] font-semibold text-[#173B57] leading-none tabular-nums">
                {TASK_SCOPE_2026.assignedUnits}
              </span>
              <InfoTooltip
                align="right"
                label="Phạm vi 39 đơn vị"
                content="39 đơn vị được giao nhiệm vụ năm 2026 theo Quyết định số 2709/QĐ-BYT ngày 25/8/2025 (Chỉ đạo chuyên môn kỹ thuật và Đề án 1816)."
              />
            </div>
            <p className="text-[11px] text-[#465563] mt-1 leading-tight">
              đơn vị (Quyết định 2709)
            </p>
          </div>

          <div className="p-3 bg-[#F4F7F8] border border-[#DCE4E8]">
            <div className="flex items-center justify-between gap-1">
              <span className="font-serif text-[24px] sm:text-[26px] font-semibold text-[#173B57] leading-none tabular-nums">
                {TASK_SCOPE_2026.reportedUnits}/{TASK_SCOPE_2026.assignedUnits}
              </span>
              <InfoTooltip
                align="right"
                label="Phạm vi 36/39 báo cáo"
                content="Đến ngày 18/12/2026, Cục Quản lý Khám, chữa bệnh nhận báo cáo của 36/39 đơn vị, đạt 92,3%."
              />
            </div>
            <p className="text-[11px] text-[#465563] mt-1 leading-tight">
              đã báo cáo ({TASK_SCOPE_2026.reportedPct.toString().replace('.', ',')}%)
            </p>
          </div>
        </div>
      </div>

      {/* Segmented tabs */}
      <div
        className="pt-5 pb-6 flex flex-wrap gap-2"
        role="tablist"
        aria-label="Chọn nhóm dữ liệu hoạt động"
      >
        {(
          [
            { key: 'training-tele', label: 'Đào tạo & Hội chẩn (2026)' },
            { key: 'rotation-transfer', label: 'Luân phiên & Chuyển giao (2025–2026)' },
            { key: 'bach-mai', label: 'Minh chứng Bệnh viện Bạch Mai (2026)' },
            { key: 'period-2020-2025', label: 'Giai đoạn 2020–2025' },
          ] as const
        ).map((tab) => {
          const active = activeTab === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveTab(tab.key)}
              className={`px-3.5 py-2 text-[12px] font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                active
                  ? 'bg-[#138A83] text-white border-[#138A83] hover:bg-[#0F726C]'
                  : 'bg-[#F4F7F8] text-[#173B57] border-[#DCE4E8] hover:border-[#138A83]'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Tab 1: Training & Telehealth */}
      {activeTab === 'training-tele' && (
        <div className="space-y-8">
          <div>
            <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
              <h4 className="text-[16px] font-semibold text-[#173B57]">
                Đào tạo, tập huấn năm 2026
              </h4>
              <span className="text-[12px] text-[#5E6D7B]">Kỳ số liệu: năm 2026</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
              {TRAINING_2026.map((m, idx) => (
                <div key={m.label} className="p-4 bg-[#F4F7F8] border border-[#DCE4E8]">
                  <p className="font-serif text-[28px] font-semibold text-[#173B57] leading-none">
                    <CountUp value={m.value} active={inView} durationMs={850} delayMs={idx * 60} />
                  </p>
                  <p className="text-[12px] font-medium text-[#0F726C] mt-1.5">{m.unit}</p>
                  <p className="text-[12px] text-[#465563] mt-1.5 leading-snug">{m.label}</p>
                  {m.note && (
                    <p className="text-[11px] text-[#5E6D7B] mt-1.5 leading-snug">{m.note}</p>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="pt-6 border-t border-[#E6ECEF]">
            <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
              <h4 className="text-[16px] font-semibold text-[#173B57]">
                Hội chẩn, hỗ trợ từ xa (2025–2026 theo nhóm đơn vị so sánh)
              </h4>
              <span className="text-[12px] text-[#5E6D7B]">Không cộng gộp các chỉ tiêu</span>
            </div>
            <PairedComparisonList items={TELEHEALTH_2025_2026} active={inView} />
          </div>
        </div>
      )}

      {/* Tab 2: Rotation & Transfer */}
      {activeTab === 'rotation-transfer' && (
        <div className="space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-5 p-5 bg-[#DDF2EE]/45 border border-[#C6DED9] space-y-4">
              <div>
                <p className="text-[12px] font-medium text-[#0F726C] mb-1">
                  Tổng báo cáo năm 2026 ({ROTATION_2026_TOTAL.reportingUnits} đơn vị)
                </p>
                <p className="text-[13px] text-[#465563]">
                  Tách biệt với số liệu nhóm 29 đơn vị so sánh 2025–2026 bên cạnh.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-3 pt-2 border-t border-[#C6DED9]">
                <div>
                  <p className="font-serif text-[32px] font-semibold text-[#138A83] leading-none tabular-nums">
                    {formatVietnameseNumber(ROTATION_2026_TOTAL.staffVisits)}
                  </p>
                  <p className="text-[12px] text-[#0F726C] mt-1 font-medium">lượt cán bộ cử đi</p>
                </div>
                <div>
                  <p className="font-serif text-[32px] font-semibold text-[#173B57] leading-none tabular-nums">
                    {formatVietnameseNumber(ROTATION_2026_TOTAL.rounds)}
                  </p>
                  <p className="text-[12px] text-[#0F726C] mt-1 font-medium">đợt luân phiên</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <p className="text-[13px] font-semibold text-[#173B57] mb-3">
                So sánh 2025–2026 trên cùng nhóm 29 đơn vị
              </p>
              <PairedComparisonList items={ROTATION_2025_2026_COHORT} active={inView} />
            </div>
          </div>

          <div className="pt-6 border-t border-[#E6ECEF]">
            <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
              <h4 className="text-[16px] font-semibold text-[#173B57]">
                Kết quả chuyển giao kỹ thuật (2025–2026 theo nhóm đơn vị có báo cáo)
              </h4>
              <span className="text-[12px] text-[#5E6D7B]">Không suy rộng thành xu hướng toàn quốc</span>
            </div>
            <PairedComparisonList items={TRANSFER_2025_2026} active={inView} />
          </div>
        </div>
      )}

      {/* Tab 3: Bach Mai Case Study */}
      {activeTab === 'bach-mai' && (
        <div className="space-y-6">
          <div className="p-5 bg-[#F4F7F8] border border-[#DCE4E8]">
            <p className="text-[12px] font-medium text-[#0F726C] mb-1">
              Minh chứng điển hình · Năm 2026 (không cộng vào tổng toàn hệ thống)
            </p>
            <h4 className="font-serif text-[22px] font-semibold text-[#173B57]">
              Bệnh viện Bạch Mai trong công tác đào tạo và chuyển giao kỹ thuật
            </h4>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-5 bg-white border border-[#DCE4E8]">
              <p className="font-serif text-[34px] font-semibold text-[#173B57] leading-none tabular-nums">
                {formatVietnameseNumber(BACH_MAI_CASE_2026.techniquesDeployed2026)}
              </p>
              <p className="text-[13px] font-medium text-[#0F726C] mt-1.5">kỹ thuật triển khai</p>
              <p className="text-[12px] text-[#5E6D7B] mt-1">Năm 2026</p>
            </div>
            <div className="p-5 bg-white border border-[#DCE4E8]">
              <p className="font-serif text-[34px] font-semibold text-[#138A83] leading-none tabular-nums">
                {formatVietnameseNumber(BACH_MAI_CASE_2026.techniquesTransferred2026)}
              </p>
              <p className="text-[13px] font-medium text-[#173B57] mt-1.5">
                kỹ thuật chuyển giao thành công
              </p>
              <p className="text-[12px] text-[#5E6D7B] mt-1">
                Cho {BACH_MAI_CASE_2026.receivingUnits} đơn vị (tăng từ {BACH_MAI_CASE_2026.techniquesTransferred2025} năm 2025)
              </p>
            </div>
            <div className="p-5 bg-white border border-[#DCE4E8]">
              <p className="font-serif text-[34px] font-semibold text-[#173B57] leading-none tabular-nums">
                {formatVietnameseNumber(BACH_MAI_CASE_2026.traineesTotal)}
              </p>
              <p className="text-[13px] font-medium text-[#0F726C] mt-1.5">lượt học viên</p>
              <p className="text-[12px] text-[#5E6D7B] mt-1">
                Thuộc {BACH_MAI_CASE_2026.traineeFacilities} cơ sở y tế
              </p>
            </div>
            <div className="p-5 bg-[#F4F7F8] border border-[#DCE4E8] flex flex-col justify-center">
              <p className="text-[12px] font-semibold text-[#173B57] mb-2">
                Cơ cấu lượt học viên (tổng {formatVietnameseNumber(BACH_MAI_CASE_2026.traineesTotal)})
              </p>
              <div className="space-y-1.5 text-[13px] text-[#465563] tabular-nums">
                <p className="flex justify-between">
                  <span>Cấp chuyên sâu</span>
                  <span className="font-mono font-medium text-[#0F726C]">
                    {formatVietnameseNumber(BACH_MAI_CASE_2026.traineesSpecialized)}
                  </span>
                </p>
                <p className="flex justify-between">
                  <span>Cấp cơ bản</span>
                  <span className="font-mono font-medium text-[#173B57]">
                    {formatVietnameseNumber(BACH_MAI_CASE_2026.traineesBasic)}
                  </span>
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 4: 2020-2025 historical aggregate (NEVER labeled 2026!) */}
      {activeTab === 'period-2020-2025' && (
        <div>
          <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
            <h4 className="text-[16px] font-semibold text-[#173B57]">
              Kết quả giai đoạn 2020–2025
            </h4>
            <span className="text-[12px] font-medium text-[#9A6324]">
              Số liệu lũy kế 2020–2025 · Không phải riêng năm 2026
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {RESULTS_2020_2025.map((m) => (
              <div key={m.label} className="p-4 bg-[#F4F7F8] border border-[#DCE4E8]">
                <p className="font-serif text-[26px] font-semibold text-[#173B57] leading-none tabular-nums">
                  {formatVietnameseNumber(m.value)}
                </p>
                <p className="text-[12px] font-medium text-[#0F726C] mt-1.5">{m.unit}</p>
                <p className="text-[12px] text-[#465563] mt-1 leading-snug">{m.label}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
