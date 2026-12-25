import { FileText } from 'lucide-react';

export function MethodologyFooter() {
  return (
    <footer className="bg-[#FFFFFF] border-t border-[#DCE4E8] py-8">
      <div className="max-w-[1240px] mx-auto px-5 md:px-8 flex items-center gap-2 text-[13px] text-[#465563]">
        <FileText className="w-4 h-4 text-[#138A83] shrink-0" aria-hidden="true" />
        <p>Nguồn: Cục Quản lý Khám, chữa bệnh - Bộ Y tế</p>
      </div>
    </footer>
  );
}
