import { useState, useEffect } from 'react';
import { ArrowDownRight, X } from 'lucide-react';
import { DataRecord } from '../utils/dataset';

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
    src: '/assets/cover/tham-hoi-benh-nhan-noi-tru.jpg',
    alt: 'Thủ tướng Chính phủ cùng lãnh đạo ngành y tế thăm hỏi, động viên bệnh nhân đang điều trị nội trú',
    positionClass: 'object-center',
    spanClass: 'col-span-12 sm:col-span-7',
    aspectClass: 'aspect-[16/10] sm:aspect-[3/2]',
  },
  {
    src: '/assets/cover/khao-sat-xe-cap-cuu.jpg',
    alt: 'Lãnh đạo Bộ Y tế và đoàn công tác khảo sát trang thiết bị hiện đại trên xe cấp cứu chuyên dụng',
    positionClass: 'object-center',
    spanClass: 'col-span-12 sm:col-span-5',
    aspectClass: 'aspect-[3/2] sm:aspect-auto sm:h-full',
  },
  {
    src: '/assets/cover/cap-cuu-115-hai-phong.jpg',
    alt: 'Mạng lưới cấp cứu ngoại viện quốc gia “Vì sự an toàn cộng đồng” – Trung tâm Cấp cứu 115 Hải Phòng',
    positionClass: 'object-center',
    spanClass: 'col-span-6 sm:col-span-4',
    aspectClass: 'aspect-[4/3]',
  },
  {
    src: '/assets/cover/an-toan-nguoi-benh-2026.jpg',
    alt: 'Lễ mít tinh hưởng ứng Ngày An toàn người bệnh thế giới 17/9/2026 – Cam kết hành động vì an toàn người bệnh',
    positionClass: 'object-center',
    spanClass: 'col-span-6 sm:col-span-4',
    aspectClass: 'aspect-[4/3]',
  },
  {
    src: '/assets/cover/tuan-le-khang-thuoc-2026.jpg',
    alt: 'Tuần lễ nâng cao nhận thức về kháng thuốc (18–24/11/2026) – Chương trình Một Sức khỏe (One Health)',
    positionClass: 'object-center',
    spanClass: 'col-span-12 sm:col-span-4',
    aspectClass: 'aspect-[16/10] sm:aspect-[4/3]',
  },
];

const CHAPTER_INDEX = [
  {
    order: '01',
    href: '#quy-mo',
    title: 'Quy mô hệ thống',
    desc: 'Cơ sở, bệnh viện và khối lượng lượt khám',
  },
  {
    order: '02',
    href: '#tiep-can',
    title: 'Tiếp cận dịch vụ',
    desc: 'Độ bao phủ khám định kỳ, sàng lọc',
  },
  {
    order: '03',
    href: '#chuyen-mon',
    title: 'Chỉ đạo chuyên môn kỹ thuật',
    desc: 'Quy trình, mạng lưới và chuyển giao',
  },
  {
    order: '04',
    href: '#chuyen-doi-so',
    title: 'Chuyển đổi số',
    desc: 'Hồ sơ điện tử, dữ liệu và thể chế',
  },
  {
    order: '05',
    href: '#diem-nghen-2027',
    title: 'Nhiệm vụ 2027',
    desc: 'Điểm nghẽn và sáu trọng tâm hành động',
  },
];

export function HeroSection({ records: _records }: HeroSectionProps) {
  const [lightboxPhoto, setLightboxPhoto] = useState<CoverPhoto | null>(null);

  useEffect(() => {
    if (!lightboxPhoto) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxPhoto(null);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxPhoto]);

  return (
    <section
      id="top"
      className="pt-10 pb-12 md:pt-14 md:pb-16 border-b border-[#DCE4E8] bg-[#FFFFFF]"
    >
      <div className="max-w-[1240px] mx-auto px-5 md:px-8">
        {/* Asymmetric cover: Headline left + Documentary collage right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-5 text-left">
            <h1 className="font-serif text-[34px] sm:text-[42px] xl:text-[50px] font-semibold leading-[1.12] tracking-[-0.02em] text-[#173B57]">
              Hệ thống khám bệnh, chữa bệnh Việt Nam 2026
            </h1>
            <p className="font-serif italic text-[19px] sm:text-[22px] xl:text-[24px] leading-[1.38] text-[#138A83] mt-4">
              Từ mở rộng quy mô đến nâng cao chất lượng phục vụ
            </p>
          </div>

          {/* Right: 5-photo documentary collage cluster */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-12 gap-2.5 p-2.5 bg-[#F4F7F8] border border-[#DCE4E8] shadow-[0_1px_4px_rgba(23,59,87,0.05)]">
              {COVER_PHOTOS.map((photo) => (
                <button
                  key={photo.src}
                  type="button"
                  onClick={() => setLightboxPhoto(photo)}
                  aria-label={`Xem lớn: ${photo.alt}`}
                  className={`${photo.spanClass} ${photo.aspectClass} relative overflow-hidden bg-[#E8EEF0] group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#138A83]`}
                >
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    loading="eager"
                    decoding="sync"
                    referrerPolicy="no-referrer"
                    className={`w-full h-full object-cover ${photo.positionClass} transition-transform duration-300 group-hover:scale-[1.03]`}
                  />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* 5-chapter editorial navigation rail (zero duplicated KPI numbers) */}
        <nav
          aria-label="Mục lục khám phá năm phần"
          className="mt-10 md:mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 border border-[#DCE4E8] bg-white divide-y sm:divide-y-0 sm:divide-x divide-[#E6ECEF] shadow-[0_1px_3px_rgba(23,59,87,0.04)]"
        >
          {CHAPTER_INDEX.map((item) => (
            <a
              key={item.order}
              href={item.href}
              className="group flex flex-col justify-between p-5 hover:bg-[#DDF2EE]/45 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#138A83]"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="font-mono text-[11px] font-medium text-[#0F726C]">
                    {item.order}
                  </span>
                  <ArrowDownRight
                    className="w-4 h-4 text-[#5E6D7B] group-hover:text-[#138A83] group-hover:translate-x-0.5 group-hover:translate-y-0.5 transition-all"
                    aria-hidden="true"
                  />
                </div>
                <p className="text-[14px] font-semibold text-[#173B57] group-hover:text-[#138A83] transition-colors leading-snug">
                  {item.title}
                </p>
              </div>
              <p className="mt-2 text-[12px] leading-snug text-[#465563]">
                {item.desc}
              </p>
            </a>
          ))}
        </nav>
      </div>

      {/* Lightbox preview for cover photos */}
      {lightboxPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxPhoto.alt}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-[#173B57]/80 backdrop-blur-[2px]"
          onClick={() => setLightboxPhoto(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-white p-2 border border-[#DCE4E8]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxPhoto(null)}
              aria-label="Đóng ảnh"
              className="absolute top-3 right-3 z-10 w-9 h-9 inline-flex items-center justify-center bg-[#173B57]/80 text-white hover:bg-[#173B57] transition-colors cursor-pointer"
            >
              <X className="w-4.5 h-4.5" />
            </button>
            <img
              src={lightboxPhoto.src}
              alt={lightboxPhoto.alt}
              className="w-full max-h-[80vh] object-contain bg-[#F4F7F8]"
            />
            <p className="px-3 py-2.5 text-[13px] font-serif italic text-[#465563]">
              {lightboxPhoto.alt}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
