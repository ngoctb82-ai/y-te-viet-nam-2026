import { useState } from 'react';
import { ArrowRight, Building2, GraduationCap, Share2 } from 'lucide-react';
import { DataRecord, findRecord } from '../utils/dataset';

interface SectionCapacityProps {
  records: DataRecord[];
}

type FlowNodeId = 'TECH-001' | 'TECH-002' | 'TECH-003';

export function SectionCapacity({ records }: SectionCapacityProps) {
  const [selectedNode, setSelectedNode] = useState<FlowNodeId>('TECH-001');

  const tech001 = findRecord(records, 'TECH-001');
  const tech002 = findRecord(records, 'TECH-002');
  const tech003 = findRecord(records, 'TECH-003');

  const nodes: {
    id: FlowNodeId;
    metric: string;
    unit: string;
    shortTitle: string;
    description: string;
    Icon: typeof Building2;
  }[] = [
    {
      id: 'TECH-001',
      metric: '40',
      unit: 'đơn vị',
      shortTitle: 'Bệnh viện, viện trực thuộc Bộ',
      description:
        tech001?.mo_ta ??
        '40 bệnh viện, viện trực thuộc Bộ tham gia chỉ đạo chuyên môn.',
      Icon: Building2,
    },
    {
      id: 'TECH-002',
      metric: '158',
      unit: 'nội dung',
      shortTitle: 'Nội dung đào tạo triển khai',
      description:
        tech002?.mo_ta ??
        'Các bệnh viện, viện tham gia triển khai 158 nội dung đào tạo.',
      Icon: GraduationCap,
    },
    {
      id: 'TECH-003',
      metric: '160',
      unit: 'gói kỹ thuật',
      shortTitle: 'Gói kỹ thuật chuyển giao',
      description:
        tech003?.mo_ta ??
        'Các bệnh viện, viện tham gia chuyển giao 160 gói kỹ thuật.',
      Icon: Share2,
    },
  ];

  const activeNode = nodes.find((n) => n.id === selectedNode) ?? nodes[0];

  return (
    <section
      id="chuyen-mon"
      aria-labelledby="heading-chuyen-mon"
      className="py-16 md:py-24 border-b border-[#C9D9E8] bg-[#F1F6FB] scroll-mt-16"
    >
      <div className="max-w-[1240px] mx-auto px-5 md:px-8">
        {/* Chapter heading */}
        <div className="max-w-3xl mb-10 md:mb-12">
          <div className="flex items-center gap-2 text-[12px] text-[#526C85] mb-3">
            <span className="inline-flex items-center justify-center w-6 h-6 bg-[#E3EFFA] text-[#0E5A9E] shrink-0">
              <GraduationCap className="w-3.5 h-3.5" aria-hidden="true" />
            </span>
            <span className="font-mono text-[#0E5A9E] font-medium">03</span>
            <span aria-hidden="true">·</span>
            <span>Năng lực chuyên môn</span>
          </div>
          <h2
            id="heading-chuyen-mon"
            className="font-serif text-[30px] sm:text-[36px] font-semibold leading-[1.18] text-[#102438]"
          >
            Chỉ đạo chuyên môn và luồng chuyển giao kỹ thuật
          </h2>
        </div>

        {/* Three exact KPI cards (distinct units) */}
        <div className="grid grid-cols-1 md:grid-cols-3 border border-[#C9D9E8] bg-white divide-y md:divide-y-0 md:divide-x divide-[#DCE7F2] mb-10">
          {nodes.map((item) => {
            const isSelected = selectedNode === item.id;
            const Icon = item.Icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedNode(item.id)}
                aria-pressed={isSelected}
                className={`text-left p-6 md:p-7 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0E5A9E] ${
                  isSelected ? 'bg-[#E3EFFA]/75' : 'bg-white hover:bg-[#F1F6FB]'
                }`}
              >
                <div
                  className={`w-9 h-9 mb-4 inline-flex items-center justify-center transition-colors ${
                    isSelected
                      ? 'bg-[#0E5A9E] text-white'
                      : 'bg-[#E3EFFA] text-[#0E5A9E]'
                  }`}
                >
                  <Icon className="w-4.5 h-4.5" strokeWidth={1.85} aria-hidden="true" />
                </div>
                <div className="flex items-baseline gap-2 flex-wrap">
                  <span className="font-serif text-[40px] font-semibold text-[#102438] tabular-nums leading-none">
                    {item.metric}
                  </span>
                  <span className="text-[15px] text-[#334E68]">{item.unit}</span>
                </div>
                <p className="mt-3 text-[14px] font-medium text-[#102438]">
                  {item.shortTitle}
                </p>
              </button>
            );
          })}
        </div>

        {/* Full-width Interactive Flow Diagram (no inline body photo) */}
        <div className="bg-white border border-[#C9D9E8] p-6 md:p-8">
          <h3 className="text-[18px] font-semibold text-[#102438] mb-6">
            Từ bệnh viện đầu ngành đến tuyến dưới
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr_auto_1fr] gap-4 items-stretch mb-6">
            <button
              type="button"
              onClick={() => setSelectedNode('TECH-001')}
              aria-pressed={selectedNode === 'TECH-001'}
              className={`p-5 border text-left transition-colors cursor-pointer ${
                selectedNode === 'TECH-001'
                  ? 'bg-[#0E5A9E] text-white border-[#0E5A9E]'
                  : 'bg-[#F1F6FB] text-[#102438] border-[#C9D9E8] hover:border-[#0E5A9E]'
              }`}
            >
              <p
                className={`font-mono text-[11px] mb-1.5 ${
                  selectedNode === 'TECH-001' ? 'text-white/80' : 'text-[#0E5A9E]'
                }`}
              >
                Đầu ngành
              </p>
              <p className="font-serif text-[34px] font-semibold tabular-nums leading-tight">
                40
              </p>
              <p
                className={`text-[13px] mt-1.5 ${
                  selectedNode === 'TECH-001' ? 'text-white/90' : 'text-[#526C85]'
                }`}
              >
                bệnh viện, viện trực thuộc Bộ
              </p>
            </button>

            <div
              className="hidden md:flex items-center justify-center text-[#526C85]"
              aria-hidden="true"
            >
              <ArrowRight className="w-5 h-5" />
            </div>

            <button
              type="button"
              onClick={() => setSelectedNode('TECH-002')}
              aria-pressed={selectedNode === 'TECH-002'}
              className={`p-5 border text-left transition-colors cursor-pointer ${
                selectedNode === 'TECH-002'
                  ? 'bg-[#0E5A9E] text-white border-[#0E5A9E]'
                  : 'bg-[#F1F6FB] text-[#102438] border-[#C9D9E8] hover:border-[#0E5A9E]'
              }`}
            >
              <p
                className={`font-mono text-[11px] mb-1.5 ${
                  selectedNode === 'TECH-002' ? 'text-white/80' : 'text-[#0E5A9E]'
                }`}
              >
                Đào tạo
              </p>
              <p className="font-serif text-[34px] font-semibold tabular-nums leading-tight">
                158
              </p>
              <p
                className={`text-[13px] mt-1.5 ${
                  selectedNode === 'TECH-002' ? 'text-white/90' : 'text-[#526C85]'
                }`}
              >
                nội dung đào tạo
              </p>
            </button>

            <div
              className="hidden md:flex items-center justify-center text-[#526C85]"
              aria-hidden="true"
            >
              <ArrowRight className="w-5 h-5" />
            </div>

            <button
              type="button"
              onClick={() => setSelectedNode('TECH-003')}
              aria-pressed={selectedNode === 'TECH-003'}
              className={`p-5 border text-left transition-colors cursor-pointer ${
                selectedNode === 'TECH-003'
                  ? 'bg-[#0E5A9E] text-white border-[#0E5A9E]'
                  : 'bg-[#F1F6FB] text-[#102438] border-[#C9D9E8] hover:border-[#0E5A9E]'
              }`}
            >
              <p
                className={`font-mono text-[11px] mb-1.5 ${
                  selectedNode === 'TECH-003' ? 'text-white/80' : 'text-[#0E5A9E]'
                }`}
              >
                Chuyển giao
              </p>
              <p className="font-serif text-[34px] font-semibold tabular-nums leading-tight">
                160
              </p>
              <p
                className={`text-[13px] mt-1.5 ${
                  selectedNode === 'TECH-003' ? 'text-white/90' : 'text-[#526C85]'
                }`}
              >
                gói kỹ thuật
              </p>
            </button>
          </div>

          <div className="pt-5 border-t border-[#DCE7F2]">
            <h4 className="text-[16px] font-semibold text-[#102438]">
              {activeNode.shortTitle}
            </h4>
            <p className="mt-1.5 text-[14px] leading-relaxed text-[#334E68]">
              {activeNode.description}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
