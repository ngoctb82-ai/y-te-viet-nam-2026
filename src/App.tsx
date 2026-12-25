import { useEffect, useState } from 'react';
import {
  DATASET_URL,
  HealthcareDataset,
  parseHealthcareDataset,
} from './utils/dataset';
import { Header, NAV_SECTIONS } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { SectionScale } from './components/SectionScale';
import { SectionAccess } from './components/SectionAccess';
import { SectionCapacity } from './components/SectionCapacity';
import { SectionDigitalQuality } from './components/SectionDigitalQuality';
import { SectionBottlenecksTasks } from './components/SectionBottlenecksTasks';
import { MethodologyFooter } from './components/MethodologyFooter';
import { CitationDrawer } from './components/CitationDrawer';

export default function App() {
  const [dataset, setDataset] = useState<HealthcareDataset | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [activeSectionId, setActiveSectionId] = useState<string>(NAV_SECTIONS[0].id);
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [drawerOpen, setDrawerOpen] = useState<boolean>(false);

  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      try {
        const res = await fetch(DATASET_URL, { signal: controller.signal });
        if (!res.ok) {
          throw new Error(`Không thể tải tệp dữ liệu nguồn (mã lỗi ${res.status}).`);
        }
        const rawText = await res.text();
        const parsed = parseHealthcareDataset(rawText);
        setDataset(parsed);
      } catch (err) {
        if ((err as Error).name === 'AbortError') return;
        setError(
          err instanceof Error
            ? err.message
            : 'Đã xảy ra lỗi khi đọc tệp dữ liệu nguồn.'
        );
      }
    }

    load();
    return () => controller.abort();
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight > 0) {
        setScrollProgress(Math.max(0, Math.min(1, window.scrollY / docHeight)));
      }

      // Highlight the current section in the sticky navigation bar
      const probeY = window.scrollY + 140;
      let current = NAV_SECTIONS[0].id;
      for (const sec of NAV_SECTIONS) {
        const el = document.getElementById(sec.id);
        if (el && el.offsetTop <= probeY) {
          current = sec.id;
        }
      }
      setActiveSectionId(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [dataset]);

  if (error) {
    return (
      <main className="min-h-screen flex items-center justify-center p-6 bg-[#E4F4F1] text-[#173B57]">
        <div className="max-w-lg w-full bg-white border border-[#C6DED9] shadow-[0_1px_3px_rgba(23,59,87,0.06)] p-8">
          <p className="text-[12px] font-medium text-[#9A6324] mb-2">
            Lỗi tải dữ liệu
          </p>
          <h1 className="font-serif text-[26px] font-semibold mb-3 text-[#173B57]">
            Không thể hiển thị chuyên đề
          </h1>
          <p className="text-[14px] leading-relaxed text-[#465563] mb-6">
            {error}
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="px-4 py-2 text-[14px] font-medium text-white bg-[#138A83] hover:bg-[#0F726C] transition-colors cursor-pointer"
          >
            Tải lại trang
          </button>
        </div>
      </main>
    );
  }

  if (!dataset) {
    return (
      <main className="min-h-screen bg-[#E4F4F1] flex items-center justify-center p-6">
        <div className="max-w-md w-full text-center space-y-3">
          <p className="font-serif text-[22px] text-[#173B57]">
            Hệ thống khám bệnh, chữa bệnh Việt Nam 2026
          </p>
          <p className="text-[14px] text-[#465563]">
            Đang tải dữ liệu gốc và ghi chú kiểm chứng…
          </p>
        </div>
      </main>
    );
  }

  return (
    <div className="min-h-screen bg-[#E4F4F1] text-[#173B57]">
      <Header
        activeSectionId={activeSectionId}
        scrollProgress={scrollProgress}
        onOpenCitations={() => setDrawerOpen(true)}
      />

      <main>
        <HeroSection records={dataset.data} />
        <SectionScale records={dataset.data} />
        <SectionAccess records={dataset.data} />
        <SectionCapacity records={dataset.data} />
        <SectionDigitalQuality records={dataset.data} />
        <SectionBottlenecksTasks
          records={dataset.data}
          tasks={dataset.tasks_2027}
        />
      </main>

      <MethodologyFooter />

      <CitationDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        sourceDocument={dataset.source_document}
        qualityNotes={dataset.data_quality_notes}
        records={dataset.data}
      />
    </div>
  );
}
