import { useState, useEffect, useMemo } from 'react';
import { X, Search } from 'lucide-react';
import {
  DataQualityNote,
  DataRecord,
  formatRecordDisplayValue,
  getQualifierDisplayLabel,
} from '../utils/dataset';

interface CitationDrawerProps {
  open: boolean;
  onClose: () => void;
  sourceDocument: string;
  qualityNotes: DataQualityNote[];
  records: DataRecord[];
}

export function CitationDrawer({
  open,
  onClose,
  sourceDocument,
  qualityNotes,
  records,
}: CitationDrawerProps) {
  const [activeTab, setActiveTab] = useState<'rules' | 'index'>('rules');
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [open, onClose]);

  const filteredRecords = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return records;
    return records.filter(
      (r) =>
        r.id.toLowerCase().includes(trimmed) ||
        r.ten_chi_so.toLowerCase().includes(trimmed) ||
        r.mo_ta.toLowerCase().includes(trimmed) ||
        r.ghi_chu_gioi_han.toLowerCase().includes(trimmed)
    );
  }, [records, query]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="citation-drawer-title"
    >
      <div
        className="fixed inset-0 bg-[#173B57]/35 backdrop-blur-[1px]"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-xl bg-[#F4F7F8] h-full border-l border-[#DCE4E8] flex flex-col">
        <div className="px-6 py-5 border-b border-[#DCE4E8] flex items-start justify-between gap-4 bg-white">
          <div>
            <p className="text-[12px] font-medium text-[#0F726C] mb-1">
              Kiểm chứng dữ liệu nguồn
            </p>
            <h2
              id="citation-drawer-title"
              className="font-serif text-[22px] font-semibold text-[#173B57] leading-snug"
            >
              Ghi chú thống kê & danh mục chỉ số
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng ghi chú dữ liệu"
            className="w-10 h-10 inline-flex items-center justify-center text-[#465563] hover:text-[#173B57] hover:bg-[#F4F7F8] transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="px-6 py-3.5 bg-[#DDF2EE]/45 border-b border-[#C6DED9] text-[13px] leading-relaxed text-[#465563]">
          <span className="font-semibold text-[#173B57]">Tài liệu gốc:</span>{' '}
          {sourceDocument}
        </div>

        <div className="px-6 pt-4 pb-3 border-b border-[#DCE4E8] bg-[#F4F7F8]">
          <div className="inline-flex items-center gap-1 p-1 bg-white border border-[#DCE4E8]">
            <button
              type="button"
              onClick={() => setActiveTab('rules')}
              className={`px-3.5 py-1.5 text-[13px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'rules'
                  ? 'bg-[#138A83] text-white shadow-[0_1px_2px_rgba(23,59,87,0.12)]'
                  : 'text-[#465563] hover:text-[#173B57]'
              }`}
            >
              {qualityNotes.length} quy tắc sử dụng
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('index')}
              className={`px-3.5 py-1.5 text-[13px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'index'
                  ? 'bg-[#138A83] text-white shadow-[0_1px_2px_rgba(23,59,87,0.12)]'
                  : 'text-[#465563] hover:text-[#173B57]'
              }`}
            >
              Toàn bộ {records.length} chỉ số
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {activeTab === 'rules' ? (
            <ol className="divide-y divide-[#DCE4E8]">
              {qualityNotes.map((note, idx) => (
                <li key={note.hang_muc} className="py-4 first:pt-0">
                  <div className="flex items-baseline gap-2.5 mb-1">
                    <span className="font-mono text-[12px] text-[#0F726C] tabular-nums shrink-0">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <h3 className="text-[14px] font-semibold text-[#173B57]">
                      {note.hang_muc}
                    </h3>
                  </div>
                  <p className="pl-7 text-[14px] leading-relaxed text-[#465563]">
                    {note.quy_tac_su_dung}
                  </p>
                </li>
              ))}
            </ol>
          ) : (
            <div>
              <label className="relative block mb-4">
                <span className="sr-only">Tìm kiếm chỉ số</span>
                <Search
                  className="w-4 h-4 text-[#5E6D7B] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Tìm mã chỉ số, tên chỉ số hoặc ghi chú..."
                  className="w-full pl-9 pr-3 py-2 text-[14px] bg-white border border-[#DCE4E8] text-[#173B57] placeholder:text-[#5E6D7B] focus:outline-none focus:border-[#138A83]"
                />
              </label>

              {filteredRecords.length === 0 ? (
                <p className="py-8 text-center text-[14px] text-[#5E6D7B]">
                  Không tìm thấy chỉ số phù hợp với từ khóa “{query}”.
                </p>
              ) : (
                <ul className="divide-y divide-[#DCE4E8]">
                  {filteredRecords.map((rec) => {
                    const fmt = formatRecordDisplayValue(rec);
                    return (
                      <li key={rec.id} className="py-4 first:pt-0">
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[12px] text-[#5E6D7B] mb-1">
                          <span className="font-mono text-[#0F726C]">{rec.id}</span>
                          <span aria-hidden="true">·</span>
                          <span>{getQualifierDisplayLabel(rec.loai_gia_tri)}</span>
                        </div>
                        <div className="flex items-baseline justify-between gap-4">
                          <h3 className="text-[14px] font-semibold text-[#173B57]">
                            {rec.ten_chi_so}
                          </h3>
                          <span className="font-mono text-[13px] font-medium text-[#138A83] tabular-nums shrink-0 text-right">
                            {fmt.headline}
                            {rec.gia_tri !== null &&
                              rec.don_vi !== '%' &&
                              rec.don_vi !== '% trở lên' &&
                              ` ${fmt.unitLabel}`}
                          </span>
                        </div>
                        <p className="text-[13px] leading-relaxed text-[#465563] mt-1">
                          {rec.mo_ta}
                        </p>
                        <p className="text-[12px] leading-relaxed text-[#5E6D7B] mt-1.5">
                          Giới hạn: {rec.ghi_chu_gioi_han}
                        </p>
                        <p className="text-[12px] font-mono text-[#5E6D7B] mt-1">
                          Nguồn: {rec.nguon}
                        </p>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
