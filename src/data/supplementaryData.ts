export interface AssignmentCase {
  id: 'emergency' | 'stroke' | 'bach-mai' | 'cho-ray' | 'south-coord';
  tabLabel: string;
  regionFocus: 'north' | 'central' | 'south' | 'all';
  title: string;
  summary: string;
  highlights: { label: string; value: string; detail?: string }[];
  bullets: string[];
  caveat: string;
}

export const DECISION_3919_META = {
  decisionCode: 'Quyết định số 3919/QĐ-BYT',
  date: '14/12/2026',
  replaces: 'Thay thế Quyết định số 4026/QĐ-BYT (2010) và Quyết định số 3173/QĐ-BYT (2025)',
  specialtyGroups: 34,
  provinces: 34,
  coordinator: 'Cục Quản lý Khám, chữa bệnh là đầu mối tham mưu, hướng dẫn, điều phối, theo dõi và đánh giá thực hiện.',
  principles: [
    'Phân công dựa trên thế mạnh chuyên môn của từng đơn vị.',
    'Phù hợp nhu cầu thực tế và khả năng tiếp nhận của địa phương.',
    'Phối hợp chặt chẽ, tránh trùng lặp hoặc bỏ sót nhu cầu hỗ trợ.',
  ],
};

export const ASSIGNMENT_CASES: AssignmentCase[] = [
  {
    id: 'emergency',
    tabLabel: 'Cấp cứu, Hồi sức tích cực và Chống độc',
    regionFocus: 'all',
    title: 'Cấp cứu, hồi sức tích cực và chống độc',
    summary:
      '5 bệnh viện trực tiếp phụ trách toàn bộ 34 tỉnh, thành phố.',
    highlights: [
      { label: 'Bệnh viện trực tiếp phụ trách', value: '5 Bệnh viện', detail: 'Phủ 34 tỉnh, thành phố' },
      { label: 'Bệnh viện Bạch Mai và Bệnh viện Chợ Rẫy', value: '26 tỉnh, thành phố', detail: 'Tổng phạm vi đảm nhận' },
    ],
    bullets: [
      'Bệnh viện Bạch Mai và Bệnh viện Chợ Rẫy đảm nhận tổng cộng 26 tỉnh, thành phố.',
      'Có Bệnh viện Đa khoa tỉnh Phú Thọ và Bệnh viện Đà Nẵng được giao trực tiếp phụ trách.',
    ],
    caveat: 'Tài liệu chưa liệt kê đầy đủ danh sách 34 tỉnh, thành phố tương ứng từng bệnh viện.',
  },
  {
    id: 'stroke',
    tabLabel: 'Đột quỵ',
    regionFocus: 'all',
    title: 'Lĩnh vực Đột quỵ',
    summary:
      '6 bệnh viện trực tiếp phụ trách toàn bộ 34 tỉnh, thành phố.',
    highlights: [
      { label: 'Bệnh viện trực tiếp phụ trách', value: '6 Bệnh viện', detail: 'Phủ 34 tỉnh, thành phố' },
      { label: 'Bệnh viện Bạch Mai', value: '16 tỉnh, thành phố' },
      { label: 'Bệnh viện Nhân dân 115', value: '7 tỉnh, thành phố', detail: 'Khu vực phía Nam' },
    ],
    bullets: [
      'Bệnh viện Bạch Mai phụ trách 16 tỉnh, thành phố.',
      'Bệnh viện Nhân dân 115 phụ trách 7 tỉnh, thành phố tại khu vực phía Nam.',
    ],
    caveat: 'Chưa có danh sách tên 11 tỉnh, thành phố còn lại và các bệnh viện khác trong nhóm 6 bệnh viện.',
  },
  {
    id: 'bach-mai',
    tabLabel: 'Bệnh viện Bạch Mai',
    regionFocus: 'north',
    title: 'Phạm vi phân công của Bệnh viện Bạch Mai',
    summary:
      'Chỉ đạo toàn quốc ở 3 lĩnh vực và trực tiếp phụ trách 15 lĩnh vực tại 20 tỉnh, thành phố.',
    highlights: [
      { label: 'Chỉ đạo toàn quốc', value: '3 lĩnh vực', detail: 'Tâm thần, Hóa sinh, Vi sinh và Ký sinh trùng' },
      { label: 'Trực tiếp phụ trách', value: '15 lĩnh vực', detail: 'Tại 20 tỉnh, thành phố' },
      { label: 'Hóa sinh và Vi sinh, Ký sinh trùng', value: '18 tỉnh, thành phố', detail: 'Từ Hà Tĩnh trở ra' },
    ],
    bullets: [
      'Chỉ đạo toàn quốc 3 lĩnh vực: Tâm thần; Hóa sinh; Vi sinh và Ký sinh trùng.',
      'Hóa sinh và Vi sinh, Ký sinh trùng phụ trách 18 tỉnh, thành phố từ Hà Tĩnh trở ra.',
      'Đột quỵ và Nội khoa: mỗi lĩnh vực 16 tỉnh, thành phố.',
      'Cấp cứu, hồi sức tích cực và chống độc: phụ trách tới Thanh Hóa, Nghệ An, Hà Tĩnh.',
      'Cấp cứu và Phục hồi chức năng: mỗi lĩnh vực 15 tỉnh, thành phố.',
    ],
    caveat: 'Không suy rộng tên tỉnh ngoài các mốc địa lý được nêu trong tài liệu.',
  },
  {
    id: 'cho-ray',
    tabLabel: 'Bệnh viện Chợ Rẫy',
    regionFocus: 'south',
    title: 'Phạm vi phân công của Bệnh viện Chợ Rẫy',
    summary:
      'Trực tiếp phụ trách 19 lĩnh vực tại 14 tỉnh, thành phố từ Đà Nẵng trở vào.',
    highlights: [
      { label: 'Trực tiếp phụ trách', value: '19 lĩnh vực', detail: '14 tỉnh, thành phố từ Đà Nẵng trở vào' },
      { label: 'Dược & Dinh dưỡng lâm sàng', value: '14 địa phương', detail: 'Toàn bộ địa bàn phụ trách' },
      { label: 'Cấp cứu, Hồi sức tích cực và Chống độc', value: '11 địa phương' },
    ],
    bullets: [
      'Dược lâm sàng và Dinh dưỡng lâm sàng: tại toàn bộ 14 địa phương.',
      'Cấp cứu, hồi sức tích cực và chống độc: tại 11 địa phương.',
      'Tim mạch, Ung bướu, Ngoại khoa và Gây mê hồi sức: tại 8 địa phương.',
    ],
    caveat: 'Danh sách chi tiết 14 tỉnh, thành phố chưa nêu đầy đủ tên trong tài liệu.',
  },
  {
    id: 'south-coord',
    tabLabel: 'Phối hợp phía Nam',
    regionFocus: 'south',
    title: 'Cơ chế phối hợp tại khu vực phía Nam',
    summary:
      'Phân định rõ vai trò trực tiếp phụ trách và vai trò phối hợp giữa các bệnh viện chuyên sâu.',
    highlights: [
      { label: 'Bệnh viện Từ Dũ', value: 'Sản phụ khoa', detail: 'Từ Đà Nẵng trở vào' },
      { label: '3 Bệnh viện Nhi đồng', value: '11 tỉnh, thành phố', detail: 'Lĩnh vực Nhi khoa' },
      { label: 'Bệnh viện Nhân dân 115', value: '7 tỉnh, thành phố', detail: 'Lĩnh vực Đột quỵ' },
    ],
    bullets: [
      'Tim mạch: Bệnh viện Chợ Rẫy trực tiếp phụ trách; Viện Tim Thành phố Hồ Chí Minh phối hợp.',
      'Mắt, Huyết học và truyền máu, Di truyền và sinh học phân tử, Phục hồi chức năng: bệnh viện chuyên khoa Thành phố Hồ Chí Minh trực tiếp phụ trách; Bệnh viện Chợ Rẫy phối hợp.',
      'Bệnh viện Từ Dũ chỉ đạo chung Sản phụ khoa từ Đà Nẵng trở vào.',
      '3 bệnh viện Nhi đồng phụ trách Nhi khoa tại 11 tỉnh, thành phố.',
      'Bệnh viện Nhân dân 115 phụ trách Đột quỵ tại 7 tỉnh, thành phố.',
    ],
    caveat: 'Giữ nguyên vai trò trực tiếp và phối hợp theo đúng tài liệu, không suy rộng.',
  },
];

export const TASK_SCOPE_2026 = {
  decision: 'Quyết định số 2709/QĐ-BYT ngày 25/8/2025',
  overviewUnits: 40,
  assignedUnits: 39,
  reportedUnits: 36,
  reportedPct: 92.3,
  reportCutoff: '18/12/2026',
  twoFocuses: 'Chỉ đạo chuyên môn kỹ thuật và Đề án 1816 (chuyển giao kỹ thuật).',
};

export interface MetricItem {
  value: number;
  displayValue?: string;
  unit: string;
  label: string;
  note?: string;
}

export const TRAINING_2026: MetricItem[] = [
  { value: 289, unit: 'hoạt động', label: 'Hoạt động chuyên môn kỹ thuật' },
  { value: 219, unit: 'lớp', label: 'Lớp đào tạo, tập huấn' },
  { value: 10806, unit: 'lượt học viên', label: 'Học viên chuyên môn kỹ thuật' },
  {
    value: 9215,
    unit: 'học viên',
    label: 'Hoàn thành, đạt yêu cầu hoặc cấp chứng chỉ',
    note: 'Bảng tổng hợp ghi số cụ thể 9.215 (bài viết ghi trên 9.215).',
  },
  { value: 1673, unit: 'lượt cơ sở', label: 'Cơ sở tham dự hoạt động chuyên môn kỹ thuật' },
];

export interface ComparisonMetric {
  id: string;
  label: string;
  unit: string;
  value2025: number;
  value2026: number;
  comparedUnits: number;
  deltaLabel: string;
  deltaPositiveIsGood?: boolean;
  extraNote?: string;
}

export const TELEHEALTH_2025_2026: ComparisonMetric[] = [
  {
    id: 'tele-cases',
    label: 'Ca bệnh được hỗ trợ, hội chẩn',
    unit: 'ca bệnh',
    value2025: 283,
    value2026: 285,
    comparedUnits: 25,
    deltaLabel: '+2 ca',
  },
  {
    id: 'tele-sessions',
    label: 'Phiên hỗ trợ, hội chẩn',
    unit: 'phiên',
    value2025: 194,
    value2026: 192,
    comparedUnits: 23,
    deltaLabel: '-2 phiên',
  },
  {
    id: 'tele-experts',
    label: 'Lượt chuyên gia tham gia',
    unit: 'lượt chuyên gia',
    value2025: 677,
    value2026: 686,
    comparedUnits: 24,
    deltaLabel: '+9 lượt',
  },
  {
    id: 'tele-severe',
    label: 'Ca bệnh nặng điều trị thành công',
    unit: 'ca bệnh',
    value2025: 127,
    value2026: 138,
    comparedUnits: 23,
    deltaLabel: '+11 ca',
  },
  {
    id: 'tele-facilities',
    label: 'Lượt cơ sở được hỗ trợ',
    unit: 'lượt cơ sở',
    value2025: 301,
    value2026: 229,
    comparedUnits: 25,
    deltaLabel: '-72 lượt',
    extraNote: 'Tổng báo cáo năm 2026 ghi nhận 229 lượt cơ sở.',
  },
];

export const ROTATION_2026_TOTAL = {
  reportingUnits: 30,
  staffVisits: 1356,
  rounds: 514,
};

export const ROTATION_2025_2026_COHORT: ComparisonMetric[] = [
  {
    id: 'rot-staff',
    label: 'Lượt cán bộ cử đi luân phiên',
    unit: 'lượt cán bộ',
    value2025: 909,
    value2026: 1348,
    comparedUnits: 29,
    deltaLabel: '+439 lượt',
  },
  {
    id: 'rot-rounds',
    label: 'Đợt luân phiên, chuyển giao kỹ thuật',
    unit: 'đợt',
    value2025: 439,
    value2026: 505,
    comparedUnits: 29,
    deltaLabel: '+66 đợt',
  },
];

export const TRANSFER_2025_2026: ComparisonMetric[] = [
  {
    id: 'tr-packages',
    label: 'Gói kỹ thuật',
    unit: 'gói kỹ thuật',
    value2025: 147,
    value2026: 127,
    comparedUnits: 32,
    deltaLabel: '-13,6%',
  },
  {
    id: 'tr-deployed',
    label: 'Kỹ thuật triển khai',
    unit: 'kỹ thuật',
    value2025: 733,
    value2026: 1050,
    comparedUnits: 32,
    deltaLabel: '+43,2%',
  },
  {
    id: 'tr-success',
    label: 'Kỹ thuật chuyển giao thành công',
    unit: 'kỹ thuật',
    value2025: 393,
    value2026: 568,
    comparedUnits: 26,
    deltaLabel: '+44,5%',
  },
  {
    id: 'tr-trainees',
    label: 'Lượt học viên Đề án 1816',
    unit: 'lượt học viên',
    value2025: 2251,
    value2026: 2504,
    comparedUnits: 32,
    deltaLabel: '+11,2%',
  },
  {
    id: 'tr-facilities',
    label: 'Lượt cơ sở có học viên',
    unit: 'lượt cơ sở',
    value2025: 298,
    value2026: 265,
    comparedUnits: 31,
    deltaLabel: '-11,1%',
  },
];

export const BACH_MAI_CASE_2026 = {
  techniquesDeployed2026: 515,
  techniquesTransferred2025: 152,
  techniquesTransferred2026: 315,
  receivingUnits: 78,
  traineesTotal: 1120,
  traineeFacilities: 97,
  traineesSpecialized: 746,
  traineesBasic: 374,
};

export const RESULTS_2020_2025: MetricItem[] = [
  { value: 1372, unit: 'hoạt động', label: 'Hoạt động đào tạo, tập huấn' },
  { value: 69395, unit: 'lượt cán bộ', label: 'Cán bộ y tế được đào tạo' },
  { value: 10650, unit: 'lượt đơn vị', label: 'Đơn vị được hỗ trợ đào tạo' },
  { value: 1108, unit: 'buổi', label: 'Hội chẩn trực tuyến Telehealth' },
  { value: 820, unit: 'đoàn', label: 'Khảo sát, giám sát thực địa' },
  { value: 2410, unit: 'lượt cán bộ', label: 'Cán bộ luân phiên hỗ trợ tuyến dưới' },
  { value: 9611, unit: 'ngày công', label: 'Ngày công hỗ trợ chuyên môn' },
  { value: 496, unit: 'gói kỹ thuật', label: 'Gói kỹ thuật được chuyển giao' },
  { value: 3253, unit: 'kỹ thuật', label: 'Kỹ thuật chuyên môn được chuyển giao' },
  { value: 13303, unit: 'học viên', label: 'Học viên được đào tạo tại chỗ' },
];

export interface SatelliteTarget {
  badge: string;
  title: string;
  detail: string;
}

export const SATELLITE_TARGETS_2030: SatelliteTarget[] = [
  {
    badge: '≥ 200',
    title: 'Bệnh viện vệ tinh bổ sung',
    detail: 'Phát triển bổ sung ít nhất 200 bệnh viện vệ tinh tham gia Đề án đến năm 2030.',
  },
  {
    badge: '100%',
    title: 'Tiếp nhận và triển khai kỹ thuật',
    detail: '100% bệnh viện vệ tinh tham gia Đề án tiếp nhận và triển khai được kỹ thuật, gói kỹ thuật chuyển giao theo kế hoạch được phê duyệt.',
  },
  {
    badge: '100%',
    title: 'Đào tạo nhân lực tiếp nhận',
    detail: '100% nhân lực y tế trực tiếp tiếp nhận chuyển giao được đào tạo, đào tạo lại, bồi dưỡng và cập nhật chuyên môn phù hợp.',
  },
  {
    badge: '100%',
    title: 'Nâng cao năng lực cấp cứu & bệnh nặng',
    detail: '100% nhân lực trực tiếp tham gia xử trí cấp cứu, bệnh nặng, bệnh nguy cơ cao theo tiêu chí Đề án được đào tạo, hỗ trợ, giám sát.',
  },
  {
    badge: '≥ 20%',
    title: 'Giảm lượt chuyển cấp không cần thiết',
    detail: 'Giảm ít nhất 20% số lượt người bệnh phải chuyển cấp chuyên môn kỹ thuật cao hơn hoặc cùng cấp.',
  },
  {
    badge: '100%',
    title: 'Cập nhật quản trị & chuyển đổi số',
    detail: '100% bệnh viện vệ tinh được cập nhật kiến thức về quản lý chất lượng, quản lý khám chữa bệnh, công nghệ thông tin và chuyển đổi số.',
  },
  {
    badge: '100%',
    title: 'Kết nối hỗ trợ chuyên môn từ xa',
    detail: '100% bệnh viện hạt nhân và bệnh viện vệ tinh tham gia Đề án triển khai hệ thống kết nối hỗ trợ chuyên môn từ xa.',
  },
];

export const NEED_SURVEY_STEPS = [
  'Dữ liệu người bệnh chuyển đến',
  'Phân tích bệnh và nguyên nhân chuyển',
  'Khảo sát điều kiện tiếp nhận',
  'Chọn kỹ thuật ưu tiên theo địa phương',
  'Lập kế hoạch phối hợp Sở Y tế',
];

export const MASTERY_STAGES = [
  { step: '01', title: 'Đã đào tạo / chuyển giao', note: 'Hoàn tất chương trình hỗ trợ ban đầu.' },
  { step: '02', title: 'Đã nghiệm thu', note: 'Xác nhận hoàn thành theo đề cương, hợp đồng.' },
  { step: '03', title: 'Làm chủ, thực hiện độc lập', note: 'Cơ sở tiếp nhận tự triển khai kỹ thuật.' },
  { step: '04', title: 'Duy trì thường quy', note: 'Người bệnh được hưởng lợi lâu dài tại địa phương.' },
];

export const TRANSFER_1816_STEPS = [
  'Khảo sát, xác định nhu cầu',
  'Xây dựng đề cương',
  'Ký hợp đồng',
  'Đào tạo lý thuyết, thực hành tại cơ sở tiếp nhận',
  'Nghiệm thu, thanh lý, cấp chứng nhận đủ năng lực',
  'Điều chỉnh phạm vi hoạt động chuyên môn',
];

export const PRACTICAL_CHALLENGES = [
  {
    title: 'Nhân lực và điều kiện tiếp nhận',
    points: [
      'Khó cử người đi học; nhân sự thay đổi sau đào tạo.',
      'Thiếu thiết bị, vật tư; một số kỹ thuật khó duy trì.',
    ],
  },
  {
    title: 'Tổ chức và phối hợp',
    points: [
      'Thời gian triển khai ngắn; chuyên gia vừa làm chuyên môn vừa hỗ trợ địa bàn rộng.',
      'Có cơ sở thống nhất kế hoạch nhưng dừng tiếp nhận; chậm tiến độ.',
    ],
  },
  {
    title: 'Kinh phí và thanh toán',
    points: [
      'Giao nhiệm vụ, kinh phí muộn; vướng giá dịch vụ và thanh toán bảo hiểm y tế.',
      'Cơ sở tiếp nhận khó mua sắm vật tư, bố trí kinh phí.',
    ],
    proposal: 'Đề xuất: giao nhiệm vụ, kinh phí sớm từ đầu năm; có cơ chế động viên cán bộ luân phiên; bổ sung kinh phí.',
  },
];

export interface Task2027CMKT {
  order: string;
  title: string;
  detail: string;
}

export const TASKS_2027_CMKT: Task2027CMKT[] = [
  {
    order: '01',
    title: 'Tổ chức phân công theo Quyết định 3919/QĐ-BYT',
    detail: 'Triển khai hiệu quả phân công chỉ đạo chuyên môn kỹ thuật mới; Cục Quản lý Khám, chữa bệnh hướng dẫn, theo dõi và điều phối.',
  },
  {
    order: '02',
    title: 'Xác định ưu tiên dựa trên nhu cầu thực tế',
    detail: 'Căn cứ mô hình bệnh tật, số liệu chuyển người bệnh, năng lực hiện có, nhân lực và trang thiết bị.',
  },
  {
    order: '03',
    title: 'Chuyển trọng tâm sang làm chủ và duy trì kỹ thuật',
    detail: 'Đánh giá theo kết quả đối với người bệnh; chuyển giao đồng bộ từ khảo sát, chuẩn bị điều kiện, đào tạo, thực hành đến giám sát sau chuyển giao.',
  },
  {
    order: '04',
    title: 'Bảo đảm điều kiện tại địa phương',
    detail: 'Bảo đảm nhân lực, máy móc, thiết bị, thuốc, vật tư, hóa chất và điều kiện chuyên môn cần thiết.',
  },
  {
    order: '05',
    title: 'Kết hợp hỗ trợ trực tiếp với công nghệ',
    detail: 'Phối hợp luân phiên, đào tạo tại chỗ, hướng dẫn thực hành với hội chẩn và đào tạo từ xa.',
  },
  {
    order: '06',
    title: 'Quản lý nguồn lực và trách nhiệm người đứng đầu',
    detail: 'Lập kế hoạch, dự toán từ đầu năm; theo dõi tiến độ nhiệm vụ và kinh phí.',
  },
  {
    order: '07',
    title: 'Hoàn thiện hệ thống thông tin và đánh giá',
    detail: 'Thống nhất kỳ báo cáo, định nghĩa chỉ tiêu, đơn vị tính, mã cơ sở, mã kỹ thuật; liên kết dữ liệu đào tạo, chuyển giao, luân phiên và kết quả tại cơ sở tiếp nhận.',
  },
];

export const GOAL_2027_QUOTE =
  'Nâng cao hiệu quả hệ thống y tế - Giảm chuyển viện không cần thiết – Giảm quá tải bệnh viện, giúp người dân được tiếp cận dịch vụ y tế chất lượng cao ngay tại địa phương';
