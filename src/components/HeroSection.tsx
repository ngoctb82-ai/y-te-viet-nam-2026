import { useState, useEffect } from 'react';
import { Building2, ClipboardList, Smile, Users, X } from 'lucide-react';
import { DataRecord, findRecord } from '../utils/dataset';
import { useInViewOnce } from '../hooks/useDataMotion';
import { CountUp } from './CountUp';

interface HeroSectionProps {
  records: DataRecord[];
}

interface CoverPhoto {
  src: string;
  alt: string;
  positionClass: string;
  spanClass: string;
  aspectClass: string;
}

const COVER_PHOTOS: CoverPhoto[] = [
  {
    src: '/assets/aistudio/838620484_1104745795621354_2275521517597933235_n_bee30f02.jpg',
    alt: 'Đội ngũ bác sĩ phẫu thuật tập trung cao độ trong ca mổ chuyên sâu',
    positionClass: 'object-center',
    spanClass: 'col-span-12 sm:col-span-7',
    aspectClass: 'aspect-[3/2]',
  },
  {
    src: '/assets/aistudio/1797757704201_5899761460422101918_5899761460422101918_0e1180f8f2e2baa8005694850612b287_d728456c.jpg',
    alt: 'Nhân viên y tế tuyến cơ sở đo huyết áp và khám sức khỏe cho người cao tuổi',
    positionClass: 'object-top',
    spanClass: 'col-span-12 sm:col-span-5',
    aspectClass: 'aspect-[3/2] sm:aspect-auto sm:h-full',
  },
  {
    src: '/assets/aistudio/C2389.00_03_20_29.Still001_a06f4375.jpg',
    alt: 'Hoạt động chuyển giao kỹ thuật và quan sát phẫu thuật vi phẫu tại phòng mổ',
    positionClass: 'object-center',
    spanClass: 'col-span-6 sm:col-span-4',
    aspectClass: 'aspect-[4/3]',
  },
  {
    src: '/assets/aistudio/939721377_2379119225826432_1126987593024861089_n_1b83d967.jpg',
    alt: 'Ê-kíp phẫu thuật phối hợp trong phòng mổ hiện đại',
    positionClass: 'object-top',
    spanClass: 'col-span-6 sm:col-span-4',
    aspectClass: 'aspect-[4/3]',
  },
  {
    src: '/assets/aistudio/hang-ngan-tre-sinh-non-chao-doi-tai-tam-anh_ca52fe85.jpg',
    alt: 'Chăm sóc và nuôi dưỡng trẻ sinh non khỏe mạnh tại bệnh viện',
    positionClass: 'object-center',
    spanClass: 'col-span-12 sm:col-span-4',
    aspectClass: 'aspect-[16/10] sm:aspect-[4/3]',
  },
];

export function HeroSection({ records }: HeroSectionProps) {
  const [lightboxPhoto, setLightboxPhoto] = useState<CoverPhoto | null>(null);
  const { ref: kpiRef, inView: kpiInView } = useInViewOnce<HTMLDivElement>({
    threshold: 0.12,
    rootMargin: '0px',
  });

  useEffect(() => {
    if (!lightboxPhoto) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxPhoto(null);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxPhoto]);

  const sys001 = findRecord(records, 'SYS-001');
  const sys005 = findRecord(records, 'SYS-005');
  const acc001 = findRecord(records, 'ACC-001');
  const qlt001 = findRecord(records, 'QLT-001');

  const anchorStats = [
    {
      rec: sys001,
      href: '#quy-mo',
      clarifier: 'Tổng số cơ sở',
      Icon: Building2,
      prefix: 'Khoảng ',
      target: sys001?.gia_tri ?? 50000,
      decimals: 0,
      suffix: '',
      unitLabel: 'cơ sở',
    },
    {
      rec: sys005,
      href: '#quy-mo',
      clarifier: 'Lượt dịch vụ BHYT',
      Icon: ClipboardList,
      prefix: 'Khoảng ',
      target: (sys005?.gia_tri ?? 200000000) / 1_000_000,
      decimals: 0,
      suffix: ' triệu',
      unitLabel: 'lượt',
    },
    {
      rec: acc001,
      href: '#tiep-can',
      clarifier: 'Người được khám định kỳ, sàng lọc (~87% dân số)',
      Icon: Users,
      prefix: 'Khoảng ',
      target: (acc001?.gia_tri ?? 89300000) / 1_000_000,
      decimals: 1,
      suffix: ' triệu',
      unitLabel: 'người',
    },
    {
      rec: qlt001,
      href: '#chuyen-doi-so',
      clarifier: 'Tỷ lệ hài lòng được nêu',
      Icon: Smile,
      prefix: 'Trên ',
      target: qlt001?.gia_tri ?? 80,
      decimals: 0,
      suffix: '%',
      unitLabel: '',
    },
  ].filter((item) => Boolean(item.rec));

  return (
    <section
      id="top"
      className="pt-10 pb-14 md:pt-14 md:pb-20 border-b border-[#C9D9E8] bg-gradient-to-b from-[#DCEAF7] via-[#EBF3FA] to-[#F1F6FB]"
    >
      <div className="max-w-[1240px] mx-auto px-5 md:px-8">
        {/* Asymmetric cover: Headline left + Documentary collage right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left: Cover headline aligned left */}
          <div className="lg:col-span-5 text-left">
            <h1 className="font-serif text-[34px] sm:text-[42px] xl:text-[50px] font-semibold leading-[1.12] tracking-[-0.02em] text-[#102438]">
              Hệ thống khám bệnh, chữa bệnh Việt Nam 2026
            </h1>
            <p className="font-serif italic text-[19px] sm:text-[22px] xl:text-[24px] leading-[1.38] text-[#0E5A9E] mt-4">
              Từ mở rộng quy mô đến nâng cao chất lượng phục vụ
            </p>
          </div>

          {/* Right: 5-photo documentary collage cluster */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-12 gap-2.5 p-2.5 bg-white border border-[#C9D9E8]">
              {COVER_PHOTOS.map((photo) => (
                <button
                  key={photo.src}
                  type="button"
                  onClick={() => setLightboxPhoto(photo)}
                  aria-label={`Xem lớn: ${photo.alt}`}
                  className={`${photo.spanClass} ${photo.aspectClass} relative overflow-hidden bg-[#DCEAF7] group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E5A9E]`}
                >
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    loading="eager"
                    decoding="sync"
                    className={`w-full h-full object-cover ${photo.positionClass} transition-transform duration-300 group-hover:scale-[1.03]`}
                  />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* 4-column headline KPI anchor strip with Count-up */}
        <div
          ref={kpiRef}
          className="mt-10 md:mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-[#C9D9E8] bg-white divide-y sm:divide-y-0 sm:divide-x divide-[#DCE7F2]"
        >
          {anchorStats.map((item, idx) => {
            const Icon = item.Icon;
            const rec = item.rec!;
            return (
              <a
                key={rec.id}
                href={item.href}
                style={{ transitionDelay: `${idx * 85}ms` }}
                className={`reveal-item ${kpiInView ? 'is-visible' : ''} group block p-6 hover:bg-[#E3EFFA]/55 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0E5A9E]`}
              >
                <div className="w-9 h-9 mb-4 inline-flex items-center justify-center bg-[#E3EFFA] text-[#0E5A9E] group-hover:bg-[#0E5A9E] group-hover:text-white transition-colors">
                  <Icon className="w-4.5 h-4.5" strokeWidth={1.85} aria-hidden="true" />
                </div>
                <div className="flex items-baseline gap-1.5 flex-wrap">
                  <span className="font-serif text-[28px] xl:text-[32px] font-semibold tracking-tight text-[#102438] group-hover:text-[#0E5A9E] transition-colors">
                    <CountUp
                      value={item.target}
                      active={kpiInView}
                      durationMs={950}
                      delayMs={idx * 90}
                      decimals={item.decimals}
                      prefix={item.prefix}
                      suffix={item.suffix}
                    />
                  </span>
                  {item.unitLabel && (
                    <span className="text-[14px] text-[#334E68]">{item.unitLabel}</span>
                  )}
                </div>
                <p className="mt-2 text-[13px] leading-snug text-[#526C85]">
                  {item.clarifier}
                </p>
              </a>
            );
          })}
        </div>
      </div>

      {/* Lightbox preview for cover photos */}
      {lightboxPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxPhoto.alt}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-[#102438]/80 backdrop-blur-[2px]"
          onClick={() => setLightboxPhoto(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-white p-2 border border-[#C9D9E8]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxPhoto(null)}
              aria-label="Đóng ảnh"
              className="absolute top-3 right-3 z-10 w-9 h-9 inline-flex items-center justify-center bg-[#102438]/75 text-white hover:bg-[#102438] transition-colors cursor-pointer"
            >
              <X className="w-4.5 h-4.5" />
            </button>
            <img
              src={lightboxPhoto.src}
              alt={lightboxPhoto.alt}
              className="w-full max-h-[80vh] object-contain bg-[#F1F6FB]"
            />
          </div>
        </div>
      )}
    </section>
  );
}
