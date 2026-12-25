import {
  Award,
  BookOpen,
  ClipboardCheck,
  GraduationCap,
} from 'lucide-react';
import {
  DataRecord,
  findRecord,
} from '../utils/dataset';
import { useInViewOnce } from '../hooks/useDataMotion';
import { CountUp } from './CountUp';
import { VietnamNetworkMap } from './VietnamNetworkMap';
import { SectionSatelliteLessons } from './SectionSatelliteLessons';

interface SectionCapacityProps {
  records: DataRecord[];
}

export function SectionCapacity({ records }: SectionCapacityProps) {
  const { ref: stdRef, inView: stdInView } = useInViewOnce<HTMLDivElement>();
  const { ref: procRef, inView: procInView } = useInViewOnce<HTMLDivElement>();

  const tech006 = findRecord(records, 'TECH-006');

  return (
    <section
      id="chuyen-mon"
      aria-labelledby="heading-chuyen-mon"
      className="py-16 md:py-24 border-b border-[#C6DED9] bg-[#EEF8F6] scroll-mt-16"
    >
      <div className="max-w-[1240px] mx-auto px-5 md:px-8 space-y-10 md:space-y-12">
        {/* Chapter heading */}
        <div className="max-w-3xl">
          <div className="flex items-center gap-2 text-[12px] text-[#465563] mb-3">
            <span className="inline-flex items-center justify-center w-6 h-6 bg-white border border-[#C6DED9] text-[#138A83] shrink-0">
              <GraduationCap className="w-3.5 h-3.5" aria-hidden="true" />
            </span>
            <span className="font-mono text-[#0F726C] font-medium">03</span>
            <span aria-hidden="true">·</span>
            <span>Năng lực chuyên môn</span>
          </div>
          <h2
            id="heading-chuyen-mon"
            className="font-serif text-[30px] sm:text-[36px] font-semibold leading-[1.18] text-[#173B57]"
          >
            Chỉ đạo chuyên môn kỹ thuật
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-[#465563]">
            Chuẩn hóa chất lượng bệnh viện, hoàn thiện quy trình kỹ thuật và tổ chức mạng lưới hỗ trợ toàn quốc.
          </p>
        </div>

        {/* Nội dung 1: Tiêu chuẩn chất lượng nâng cao đối với bệnh viện */}
        <div
          ref={stdRef}
          className={`reveal-item ${stdInView ? 'is-visible' : ''} bg-white border border-[#DCE4E8] shadow-[0_1px_3px_rgba(23,59,87,0.05)] p-6 md:p-8`}
        >
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 pb-6 border-b border-[#E6ECEF]">
            <div className="max-w-3xl">
              <div className="flex items-center gap-2 text-[12px] text-[#465563] mb-2">
                <Award className="w-4 h-4 text-[#138A83] shrink-0" aria-hidden="true" />
                <span className="font-medium text-[#0F726C]">Chuẩn chất lượng bệnh viện</span>
              </div>
              <h3 className="font-serif text-[23px] sm:text-[26px] font-semibold text-[#173B57] leading-snug">
                Tiêu chuẩn chất lượng nâng cao đối với bệnh viện
              </h3>
            </div>
          </div>

          <div className="pt-6 grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
            <div className="p-4 bg-[#DDF2EE]/55 border border-[#C6DED9] text-left">
              <p className="font-serif text-[32px] sm:text-[36px] font-semibold text-[#138A83] leading-none tabular-nums">
                <CountUp value={3} active={stdInView} durationMs={700} prefix="0" />
              </p>
              <p className="text-[14px] font-semibold text-[#173B57] mt-2">phần</p>
              <p className="text-[12px] text-[#5E6D7B] mt-0.5">Khung cấu trúc</p>
            </div>

            <div className="p-4 bg-[#DDF2EE]/55 border border-[#C6DED9] text-left">
              <p className="font-serif text-[32px] sm:text-[36px] font-semibold text-[#138A83] leading-none tabular-nums">
                <CountUp value={8} active={stdInView} durationMs={750} delayMs={80} prefix="0" />
              </p>
              <p className="text-[14px] font-semibold text-[#173B57] mt-2">chương</p>
              <p className="text-[12px] text-[#5E6D7B] mt-0.5">Lĩnh vực chuyên đề</p>
            </div>

            <div className="p-4 bg-[#DDF2EE]/55 border border-[#C6DED9] text-left">
              <p className="font-serif text-[32px] sm:text-[36px] font-semibold text-[#173B57] leading-none tabular-nums">
                <CountUp value={112} active={stdInView} durationMs={850} delayMs={160} />
              </p>
              <p className="text-[14px] font-semibold text-[#173B57] mt-2">tiêu chuẩn</p>
              <p className="text-[12px] text-[#5E6D7B] mt-0.5">Chuẩn mực đánh giá</p>
            </div>

            <div className="p-4 bg-[#DDF2EE]/55 border border-[#C6DED9] text-left">
              <p className="font-serif text-[32px] sm:text-[36px] font-semibold text-[#173B57] leading-none tabular-nums">
                <CountUp value={2026} active={stdInView} durationMs={950} delayMs={240} />
              </p>
              <p className="text-[14px] font-semibold text-[#173B57] mt-2">tiêu chí đánh giá</p>
              <p className="text-[12px] text-[#5E6D7B] mt-0.5">Thang đo chi tiết</p>
            </div>
          </div>
        </div>

        {/* Nội dung 2: Ban hành hơn 6.000 quy trình kỹ thuật */}
        <div
          ref={procRef}
          className={`reveal-item ${procInView ? 'is-visible' : ''} bg-white border border-[#DCE4E8] shadow-[0_1px_3px_rgba(23,59,87,0.05)] p-6 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center`}
        >
          <div className="lg:col-span-5 lg:pr-8 lg:border-r border-[#E6ECEF]">
            <div className="flex items-center justify-between gap-2 mb-3">
              <span className="inline-flex items-center gap-2 text-[12px] font-medium text-[#0F726C]">
                <ClipboardCheck className="w-4 h-4 text-[#138A83] shrink-0" aria-hidden="true" />
                <span>Chuẩn hóa chuyên môn</span>
              </span>
            </div>
            <div className="flex items-baseline gap-2 flex-wrap">
              <span className="font-serif text-[40px] sm:text-[46px] font-semibold text-[#138A83] leading-none">
                <CountUp
                  value={tech006?.gia_tri ?? 6000}
                  active={procInView}
                  durationMs={1050}
                  prefix="Hơn "
                />
              </span>
            </div>
            <p className="mt-2 text-[15px] font-medium text-[#173B57]">
              quy trình kỹ thuật được ban hành
            </p>
          </div>

          <div className="lg:col-span-7">
            <h3 className="font-serif text-[22px] font-semibold text-[#173B57] leading-snug">
              Nền tảng định mức kinh tế - kỹ thuật và giá dịch vụ
            </h3>
            <p className="mt-2.5 text-[14px] leading-relaxed text-[#465563]">
              Ban hành hơn 6.000 quy trình kỹ thuật, làm cơ sở xây dựng định mức kinh tế - kỹ thuật và giá dịch vụ khám bệnh, chữa bệnh.
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[12px] text-[#5E6D7B]">
              <span className="inline-flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5 text-[#138A83]" aria-hidden="true" />
                Chuẩn hóa thực hành chuyên môn
              </span>
              <span aria-hidden="true">·</span>
              <span>Xây dựng định mức kinh tế - kỹ thuật</span>
              <span aria-hidden="true">·</span>
              <span>Cơ sở tính giá dịch vụ</span>
            </div>
          </div>
        </div>

        {/* Layer 3: Mạng lưới chỉ đạo chuyên môn kỹ thuật toàn quốc */}
        <VietnamNetworkMap />

        {/* Layer 4: Mục tiêu 2026-2030 & Bài học thực tiễn */}
        <SectionSatelliteLessons />
      </div>
    </section>
  );
}
