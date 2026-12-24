import { FileText } from 'lucide-react';

export function MethodologyFooter() {
  return (
    <footer className="bg-[#DCEAF7] border-t border-[#C9D9E8] py-8">
      <div className="max-w-[1240px] mx-auto px-5 md:px-8 flex items-center gap-2 text-[13px] text-[#334E68]">
        <FileText className="w-4 h-4 text-[#0E5A9E] shrink-0" aria-hidden="true" />
        <p>Nguồn: Cục Quản lý Khám, chữa bệnh - Bộ Y tế</p>
      </div>
    </footer>
  );
}
