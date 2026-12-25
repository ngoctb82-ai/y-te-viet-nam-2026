import { useState } from 'react';
import {
  AlertCircle,
  ChevronDown,
  Compass,
  Database,
  HeartHandshake,
  Microscope,
  Scale,
  SearchCheck,
  ShieldCheck,
} from 'lucide-react';
import {
  DataRecord,
  Task2027,
  getLinkedGapsForTask,
  getLinkedTasksForGap,
} from '../utils/dataset';
import { useInViewOnce } from '../hooks/useDataMotion';

interface SectionBottlenecksTasksProps {
  records: DataRecord[];
  tasks: Task2027[];
}

const TASK_ICONS = [
  Scale,
  ShieldCheck,
  HeartHandshake,
  Microscope,
  Database,
  SearchCheck,
];

export function SectionBottlenecksTasks({
  records,
  tasks,
}: SectionBottlenecksTasksProps) {
  const gapRecords = records.filter((r) => r.loai_gia_tri === 'qualitative');
  const { ref: gapsRef, inView: gapsInView } = useInViewOnce<HTMLDivElement>();
  const { ref: tasksRef, inView: tasksInView } = useInViewOnce<HTMLDivElement>();

  const [selectedGapId, setSelectedGapId] = useState<string | null>(null);
  const [expandedTaskId, setExpandedTaskId] = useState<string | null>(null);

  const highlightedTaskIds = selectedGapId
    ? new Set(getLinkedTasksForGap(selectedGapId))
    : expandedTaskId
      ? new Set([expandedTaskId])
      : new Set<string>();

  const highlightedGapIds = expandedTaskId
    ? new Set(getLinkedGapsForTask(expandedTaskId))
    : selectedGapId
      ? new Set([selectedGapId])
      : new Set<string>();

  const handleSelectGap = (gapId: string) => {
    setExpandedTaskId(null);
    setSelectedGapId((prev) => (prev === gapId ? null : gapId));
  };

  const handleToggleTask = (taskId: string) => {
    setSelectedGapId(null);
    setExpandedTaskId((prev) => (prev === taskId ? null : taskId));
  };

  return (
    <section
      id="diem-nghen-2027"
      aria-labelledby="heading-diem-nghen"
      className="py-16 md:py-24 border-b border-[#C9D9E8] bg-[#F1F6FB] scroll-mt-16"
    >
      <div className="max-w-[1240px] mx-auto px-5 md:px-8">
        <div className="max-w-3xl mb-10 md:mb-12">
          <div className="flex items-center gap-2 text-[12px] text-[#526C85] mb-3">
            <span className="inline-flex items-center justify-center w-6 h-6 bg-[#E3EFFA] text-[#0E5A9E] shrink-0">
              <Compass className="w-3.5 h-3.5" aria-hidden="true" />
            </span>
            <span className="font-mono text-[#0E5A9E] font-medium">05</span>
            <span aria-hidden="true">·</span>
            <span>Những điểm nghẽn và nhiệm vụ năm 2027</span>
          </div>
          <h2
            id="heading-diem-nghen"
            className="font-serif text-[30px] sm:text-[36px] font-semibold leading-[1.18] text-[#102438]"
          >
            Năm điểm nghẽn và sáu nhiệm vụ trọng tâm
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left column: 5 qualitative bottlenecks */}
          <div ref={gapsRef} className="lg:col-span-5 lg:sticky lg:top-24">
            <div className="flex items-baseline justify-between gap-3 pb-3 mb-4 border-b border-[#102438]">
              <h3 className="text-[16px] font-semibold text-[#102438]">
                5 điểm nghẽn
              </h3>
              <span className="text-[12px] text-[#8F3A2E] font-medium whitespace-nowrap">
                Định tính
              </span>
            </div>

            <div className="space-y-2.5">
              {gapRecords.map((gap, idx) => {
                const isSelected = selectedGapId === gap.id;
                const isHighlighted = highlightedGapIds.has(gap.id);
                const isDimmed = (selectedGapId || expandedTaskId) && !isHighlighted;

                return (
                  <div
                    key={gap.id}
                    style={{ transitionDelay: `${idx * 75}ms` }}
                    className={`reveal-item ${gapsInView ? 'is-visible' : ''}`}
                  >
                    <button
                      type="button"
                      onClick={() => handleSelectGap(gap.id)}
                      aria-pressed={isSelected}
                      className={`w-full text-left px-4 py-3.5 border transition-all cursor-pointer flex items-start gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#8F3A2E] ${
                        isSelected
                          ? 'bg-[#F7EBE9]/85 border-[#8F3A2E]'
                          : isHighlighted
                            ? 'bg-[#F7EBE9]/55 border-[#8F3A2E]/60'
                            : 'bg-white border-[#C9D9E8] hover:border-[#8F3A2E]/60'
                      } ${isDimmed ? 'opacity-50' : 'opacity-100'}`}
                    >
                      <AlertCircle
                        className="w-4 h-4 text-[#8F3A2E] shrink-0 mt-0.5"
                        strokeWidth={1.85}
                        aria-hidden="true"
                      />
                      <h4 className="text-[14px] font-semibold text-[#102438] leading-snug">
                        {gap.ten_chi_so}
                      </h4>
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right column: 6 expandable 2027 tasks */}
          <div ref={tasksRef} className="lg:col-span-7">
            <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 pb-3 mb-4 border-b border-[#0E5A9E]">
              <h3 className="text-[16px] font-semibold text-[#102438]">
                6 nhiệm vụ trọng tâm năm 2027
              </h3>
              <span className="text-[12px] text-[#0E5A9E] font-medium whitespace-nowrap shrink-0">
                Nhấn để mở rộng
              </span>
            </div>

            <div className="space-y-3">
              {tasks.map((task, idx) => {
                const isExpanded = expandedTaskId === task.id;
                const isHighlighted = highlightedTaskIds.has(task.id);
                const isDimmed = (selectedGapId || expandedTaskId) && !isHighlighted;
                const Icon = TASK_ICONS[idx % TASK_ICONS.length];
                const linkedGapNames = getLinkedGapsForTask(task.id)
                  .map((gapId) => gapRecords.find((g) => g.id === gapId)?.ten_chi_so)
                  .filter((name): name is string => Boolean(name));

                return (
                  <div
                    key={task.id}
                    style={{ transitionDelay: `${idx * 90}ms` }}
                    className={`reveal-item ${tasksInView ? 'is-visible' : ''}`}
                  >
                    <div
                      className={`border transition-all ${
                        isExpanded
                          ? 'bg-[#E3EFFA]/75 border-[#0E5A9E]'
                          : isHighlighted
                            ? 'bg-[#E3EFFA]/55 border-[#0E5A9E]/75'
                            : 'bg-white border-[#C9D9E8] hover:border-[#0E5A9E]/65'
                      } ${isDimmed ? 'opacity-50' : 'opacity-100'}`}
                    >
                      <button
                        type="button"
                        onClick={() => handleToggleTask(task.id)}
                        aria-expanded={isExpanded}
                        className="w-full text-left p-5 cursor-pointer flex items-start gap-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0E5A9E]"
                      >
                        <span
                          className={`w-9 h-9 inline-flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                            isExpanded || isHighlighted
                              ? 'bg-[#0E5A9E] text-white'
                              : 'bg-[#E3EFFA] text-[#0E5A9E]'
                          }`}
                        >
                          <Icon className="w-4.5 h-4.5" strokeWidth={1.85} aria-hidden="true" />
                        </span>
                        <div className="flex-1 min-w-0">
                          <h4 className="text-[15px] font-semibold text-[#102438] leading-snug">
                            {task.nhiem_vu_2027}
                          </h4>
                          <p className="mt-1.5 text-[13px] leading-relaxed text-[#334E68]">
                            {task.mo_ta}
                          </p>
                        </div>
                        <ChevronDown
                          className={`w-4.5 h-4.5 text-[#526C85] shrink-0 mt-1 transition-transform duration-200 ${
                            isExpanded ? 'rotate-180 text-[#0E5A9E]' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>

                      {isExpanded && (
                        <div className="px-5 pb-5 pt-3 border-t border-[#C9D9E8] ml-[52px] space-y-2.5 text-[13px]">
                          {linkedGapNames.length > 0 && (
                            <div>
                              <p className="text-[12px] font-medium text-[#8F3A2E] mb-1">
                                Điểm nghẽn liên quan:
                              </p>
                              <ul className="space-y-1 text-[#334E68]">
                                {linkedGapNames.map((name) => (
                                  <li key={name} className="leading-snug">
                                    · {name}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}
                          <p className="text-[11px] font-mono text-[#526C85]">
                            Nguồn tham chiếu: {task.nguon}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
