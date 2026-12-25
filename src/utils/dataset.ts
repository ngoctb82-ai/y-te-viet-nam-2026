export type ValueKind = 'approx' | 'gt' | 'exact' | 'status' | 'qualitative';

export interface DataRecord {
  id: string;
  ten_chi_so: string;
  gia_tri: number | null;
  don_vi: string;
  mo_ta: string;
  nguon: string;
  loai_bieu_do: string;
  noi_dung_tuong_tac: string;
  ghi_chu_gioi_han: string;
  loai_gia_tri: ValueKind;
}

export interface InteractiveSection {
  thu_tu: string;
  phan: string;
  noi_dung_du_lieu: string;
  goi_y_trinh_bay: string;
}

export interface Task2027 {
  id: string;
  nhiem_vu_2027: string;
  mo_ta: string;
  nguon: string;
}

export interface DataQualityNote {
  hang_muc: string;
  quy_tac_su_dung: string;
}

export interface HealthcareDataset {
  title: string;
  source_document: string;
  data: DataRecord[];
  interactive_sections: InteractiveSection[];
  tasks_2027: Task2027[];
  data_quality_notes: DataQualityNote[];
}

export interface FormattedValue {
  headline: string;
  numberOnly: string;
  unitLabel: string;
  qualifierText: string;
}

export interface HospitalShareSummary {
  total: number;
  publicCount: number;
  privateCount: number;
  publicShareApproxPct: number;
  privateShareApproxPct: number;
  isDerivedFromApprox: true;
  disclaimer: string;
}

export interface InstitutionalSummary {
  issuedRecords: DataRecord[];
  pendingRecord: DataRecord | null;
  pmProposalsCount: number;
  mohProposalsCount: number;
  totalIssuedProposalsExcludingPending: number;
}

export const DATASET_URL =
  '/assets/aistudio/du_lieu_interactive_he_thong_kham_chua_benh_2026_61484f41.json';

/**
 * Normalizes non-standard bare NaN tokens (outside JSON string literals) into null
 * so strict JSON.parse succeeds while preserving every valid numeric and text field.
 */
export function sanitizeJsonWithNaN(rawText: string): string {
  let result = '';
  let inString = false;
  let isEscaped = false;
  let i = 0;

  while (i < rawText.length) {
    const char = rawText[i];

    if (inString) {
      result += char;
      if (isEscaped) {
        isEscaped = false;
      } else if (char === '\\') {
        isEscaped = true;
      } else if (char === '"') {
        inString = false;
      }
      i += 1;
      continue;
    }

    if (char === '"') {
      inString = true;
      result += char;
      i += 1;
      continue;
    }

    if (
      rawText.slice(i, i + 3) === 'NaN' &&
      (i === 0 || !/[A-Za-z0-9_$]/.test(rawText[i - 1])) &&
      (i + 3 === rawText.length || !/[A-Za-z0-9_$]/.test(rawText[i + 3]))
    ) {
      result += 'null';
      i += 3;
      continue;
    }

    result += char;
    i += 1;
  }

  return result;
}

export function parseHealthcareDataset(rawText: string): HealthcareDataset {
  const sanitized = sanitizeJsonWithNaN(rawText);
  const parsed = JSON.parse(sanitized) as Partial<HealthcareDataset>;

  if (
    !parsed ||
    typeof parsed.title !== 'string' ||
    typeof parsed.source_document !== 'string' ||
    !Array.isArray(parsed.data) ||
    !Array.isArray(parsed.interactive_sections) ||
    !Array.isArray(parsed.tasks_2027) ||
    !Array.isArray(parsed.data_quality_notes)
  ) {
    throw new Error('Cấu trúc tệp dữ liệu JSON không hợp lệ.');
  }

  const normalizedData: DataRecord[] = parsed.data.map((item) => ({
    ...item,
    gia_tri:
      typeof item.gia_tri === 'number' && Number.isFinite(item.gia_tri)
        ? item.gia_tri
        : null,
  }));

  return {
    title: parsed.title,
    source_document: parsed.source_document,
    data: normalizedData,
    interactive_sections: parsed.interactive_sections,
    tasks_2027: parsed.tasks_2027,
    data_quality_notes: parsed.data_quality_notes,
  };
}

export function findRecord(records: DataRecord[], id: string): DataRecord | undefined {
  return records.find((r) => r.id === id);
}

export function formatVietnameseNumber(value: number): string {
  return new Intl.NumberFormat('vi-VN', {
    maximumFractionDigits: 1,
  }).format(value);
}

export function formatRecordDisplayValue(record: DataRecord): FormattedValue {
  if (record.loai_gia_tri === 'status') {
    return {
      headline: 'Đang trình',
      numberOnly: '—',
      unitLabel: record.don_vi,
      qualifierText: 'Trạng thái hồ sơ, chưa ban hành',
    };
  }

  if (record.loai_gia_tri === 'qualitative' || record.gia_tri === null) {
    return {
      headline: 'Định tính',
      numberOnly: '—',
      unitLabel: record.don_vi,
      qualifierText: 'Không có số đo định lượng',
    };
  }

  const val = record.gia_tri;
  let numberStr = formatVietnameseNumber(val);
  let unitLabel = record.don_vi;

  if (val >= 1_000_000 && (record.don_vi === 'lượt' || record.don_vi === 'lượt trở lên' || record.don_vi === 'người')) {
    const millions = val / 1_000_000;
    numberStr = `${formatVietnameseNumber(millions)} triệu`;
    unitLabel = record.don_vi === 'lượt trở lên' ? 'lượt' : record.don_vi;
  } else if (record.don_vi === '%' || record.don_vi === '% trở lên') {
    numberStr = `${formatVietnameseNumber(val)}%`;
    unitLabel = record.don_vi === '% trở lên' ? 'trở lên' : 'dân số';
  }

  if (record.loai_gia_tri === 'approx') {
    return {
      headline: `Khoảng ${numberStr}`,
      numberOnly: numberStr,
      unitLabel,
      qualifierText: 'Giá trị xấp xỉ',
    };
  }

  if (record.loai_gia_tri === 'gt') {
    return {
      headline: `Trên ${numberStr}`,
      numberOnly: numberStr,
      unitLabel,
      qualifierText: 'Ngưỡng tối thiểu được nêu',
    };
  }

  return {
    headline: numberStr,
    numberOnly: numberStr,
    unitLabel,
    qualifierText: 'Số liệu nêu trực tiếp',
  };
}

export function computeHospitalShare(records: DataRecord[]): HospitalShareSummary {
  const totalRec = findRecord(records, 'SYS-002');
  const publicRec = findRecord(records, 'SYS-003');
  const privateRec = findRecord(records, 'SYS-004');

  const total = totalRec?.gia_tri ?? 0;
  const publicCount = publicRec?.gia_tri ?? 0;
  const privateCount = privateRec?.gia_tri ?? 0;

  if (total <= 0) {
    return {
      total: 0,
      publicCount,
      privateCount,
      publicShareApproxPct: 0,
      privateShareApproxPct: 0,
      isDerivedFromApprox: true,
      disclaimer:
        'Không đủ cơ sở tính toán cơ cấu từ dữ liệu nguồn.',
    };
  }

  return {
    total,
    publicCount,
    privateCount,
    publicShareApproxPct: Math.round((publicCount / total) * 100),
    privateShareApproxPct: Math.round((privateCount / total) * 100),
    isDerivedFromApprox: true,
    disclaimer:
      'Tỷ trọng 75% công lập và 25% tư nhân chỉ là phép tính xấp xỉ từ các số liệu xấp xỉ (1.200 và 400 trên khoảng 1.600 bệnh viện), không phải tỷ lệ công bố độc lập.',
  };
}

export function computeInstitutionalSummary(records: DataRecord[]): InstitutionalSummary {
  const policyRecords = records.filter((r) => r.id.startsWith('POL-'));
  const pendingRecord = policyRecords.find((r) => r.id === 'POL-006' || r.loai_gia_tri === 'status') ?? null;
  const issuedRecords = policyRecords.filter((r) => r.id !== pendingRecord?.id);

  const pmProposalsCount = findRecord(issuedRecords, 'POL-003')?.gia_tri ?? 0;
  const mohProposalsCount = findRecord(issuedRecords, 'POL-005')?.gia_tri ?? 0;

  return {
    issuedRecords,
    pendingRecord,
    pmProposalsCount,
    mohProposalsCount,
    totalIssuedProposalsExcludingPending: pmProposalsCount + mohProposalsCount,
  };
}

export interface GapTaskRelation {
  gapId: string;
  taskIds: string[];
  rationale: string;
}

export const GAP_TASK_RELATIONS: GapTaskRelation[] = [
  {
    gapId: 'GAP-001',
    taskIds: ['2027-03', '2027-04'],
    rationale:
      'Thu hẹp chênh lệch vùng, miền gắn với tổ chức hệ thống đồng bộ, lấy y tế cơ sở làm nền tảng và chuẩn hóa chuyên môn, liên thông kết quả giữa các tuyến.',
  },
  {
    gapId: 'GAP-002',
    taskIds: ['2027-03'],
    rationale:
      'Phát huy vai trò y tế cơ sở thông qua y học gia đình, khám tại nhà, khám từ xa, quản lý sức khỏe sau sàng lọc và cấp cứu ngoại viện.',
  },
  {
    gapId: 'GAP-003',
    taskIds: ['2027-02', '2027-03', '2027-04'],
    rationale:
      'Giảm quá tải cục bộ tại bệnh viện chuyên sâu bằng cách nâng chất lượng thực chất, củng cố tuyến dưới và liên thông xét nghiệm, hạn chế chỉ định trùng lặp.',
  },
  {
    gapId: 'GAP-004',
    taskIds: ['2027-01', '2027-03'],
    rationale:
      'Giải quyết khó khăn về nhân lực cần đi kèm hoàn thiện cơ chế, thể chế và tổ chức hệ thống đồng bộ, nâng cao năng lực đội ngũ.',
  },
  {
    gapId: 'GAP-005',
    taskIds: ['2027-01', '2027-06'],
    rationale:
      'Tháo gỡ vướng mắc về thuốc, thiết bị y tế, tài chính, mua sắm, đấu thầu và thanh toán bảo hiểm y tế gắn trực tiếp với rà soát quy định và tăng cường kiểm tra, giám sát.',
  },
];

export const GAP_005_SUBTOPICS = [
  {
    key: 'thuoc',
    label: 'Thuốc',
    note: 'Nêu là một trong các khó khăn cần tháo gỡ; tài liệu không có số liệu danh mục hoặc mức độ thiếu hụt.',
  },
  {
    key: 'thiet-bi',
    label: 'Thiết bị y tế',
    note: 'Thuộc nhóm khó khăn định tính về bảo đảm điều kiện hoạt động; không kèm chỉ số định lượng.',
  },
  {
    key: 'tai-chinh',
    label: 'Cơ chế tài chính',
    note: 'Gắn với nhiệm vụ 2027-01 về rà soát quy định khám chữa bệnh, tài chính và phân cấp gắn trách nhiệm.',
  },
  {
    key: 'mua-sam',
    label: 'Mua sắm, đấu thầu',
    note: 'Được tham luận liệt kê chung trong nhóm điểm nghẽn vận hành; chưa có số đo mức độ tác động cụ thể.',
  },
  {
    key: 'bhyt',
    label: 'Thanh toán bảo hiểm y tế',
    note: 'Liên kết trực tiếp nhiệm vụ 2027-06: tháo gỡ vướng mắc bảo hiểm y tế, bảo đảm quyền lợi người bệnh và sử dụng quỹ hiệu quả.',
  },
];

export function getLinkedTasksForGap(gapId: string): string[] {
  return GAP_TASK_RELATIONS.find((rel) => rel.gapId === gapId)?.taskIds ?? [];
}

export function getLinkedGapsForTask(taskId: string): string[] {
  return GAP_TASK_RELATIONS.filter((rel) => rel.taskIds.includes(taskId)).map((rel) => rel.gapId);
}

export function getGapRationale(gapId: string): string {
  return GAP_TASK_RELATIONS.find((rel) => rel.gapId === gapId)?.rationale ?? '';
}

export function getQualifierDisplayLabel(kind: ValueKind): string {
  switch (kind) {
    case 'approx':
      return 'Số liệu xấp xỉ';
    case 'gt':
      return 'Ngưỡng tối thiểu';
    case 'exact':
      return 'Số liệu trực tiếp';
    case 'status':
      return 'Trạng thái hồ sơ';
    case 'qualitative':
      return 'Vấn đề định tính';
  }
}

export interface StandardTier {
  id: 'parts' | 'chapters' | 'standards' | 'criteria';
  count: number;
  displayCount: string;
  label: string;
  shortRole: string;
  detail: string;
}

export const ADVANCED_STANDARD_TIERS: StandardTier[] = [
  {
    id: 'parts',
    count: 3,
    displayCount: '03',
    label: 'phần',
    shortRole: 'Khung cấu trúc cấp cao',
    detail:
      '03 phần là cấp phân chia cao nhất trong Bộ Tiêu chuẩn chất lượng nâng cao đối với bệnh viện theo Quyết định số 3757/QĐ-BYT. Tài liệu hiện có chưa nêu tên chi tiết từng phần.',
  },
  {
    id: 'chapters',
    count: 8,
    displayCount: '08',
    label: 'chương',
    shortRole: 'Nhóm lĩnh vực chuyên đề',
    detail:
      '08 chương tổ chức các yêu cầu đánh giá nằm trong 03 phần của bộ tiêu chuẩn. Không tự gán tên chương khi chưa có phụ lục gốc của Quyết định số 3757/QĐ-BYT.',
  },
  {
    id: 'standards',
    count: 112,
    displayCount: '112',
    label: 'tiêu chuẩn',
    shortRole: 'Chuẩn mực đánh giá cụ thể',
    detail:
      '112 tiêu chuẩn cụ thể hóa các yêu cầu nâng cao chất lượng bệnh viện thuộc 08 chương. Số liệu phản ánh cấu trúc văn bản đã ban hành.',
  },
  {
    id: 'criteria',
    count: 2026,
    displayCount: '2.026',
    label: 'tiêu chí',
    shortRole: 'Mức đánh giá chi tiết',
    detail:
      '2.026 tiêu chí đánh giá là cấp chi tiết nhất trong bộ tiêu chuẩn theo Quyết định số 3757/QĐ-BYT, dùng để đo lường thực chất chất lượng bệnh viện.',
  },
];

export interface NetworkRoleInfo {
  id: 'directing' | 'receiving';
  title: string;
  summary: string;
  duties: string[];
}

export const DECISION_3919_ROLES: NetworkRoleInfo[] = [
  {
    id: 'directing',
    title: 'Đơn vị chỉ đạo',
    summary:
      'Các bệnh viện, viện có năng lực chuyên sâu thực hiện vai trò hỗ trợ kỹ thuật theo phân công của Quyết định số 3919/QĐ-BYT.',
    duties: [
      'Đào tạo nhân lực chuyên môn cho cơ sở tiếp nhận.',
      'Chuyển giao kỹ thuật theo nhu cầu đã thống nhất.',
      'Hội chẩn chuyên môn hỗ trợ chẩn đoán và điều trị.',
      'Đánh giá kết quả thực hiện sau hỗ trợ, chuyển giao.',
    ],
  },
  {
    id: 'receiving',
    title: 'Đơn vị tiếp nhận',
    summary:
      'Các cơ sở khám bệnh, chữa bệnh tại địa phương tiếp nhận hỗ trợ chuyên môn kỹ thuật và chủ động tổ chức triển khai.',
    duties: [
      'Xác định nhu cầu đào tạo và chuyển giao kỹ thuật thực tế.',
      'Tổ chức triển khai tiếp nhận tại cơ sở.',
      'Duy trì và vận hành kỹ thuật sau khi được chuyển giao.',
    ],
  },
];

export interface RegionSchematic {
  id: 'north' | 'central' | 'south';
  name: string;
  subtitle: string;
  note: string;
}

export const VIETNAM_REGIONS_INFO: RegionSchematic[] = [
  {
    id: 'north',
    name: 'Khu vực phía Bắc',
    subtitle: 'Thuộc phạm vi phân công toàn quốc (34 tỉnh, thành phố)',
    note: 'Quyết định số 3919/QĐ-BYT ngày 14/12/2026 phân công trên 34 tỉnh, thành phố và 34 nhóm chuyên khoa, lĩnh vực chuyên môn. Danh sách từng bệnh viện chỉ đạo và địa phương tiếp nhận chưa được đính kèm trong nguồn hiện tại.',
  },
  {
    id: 'central',
    name: 'Khu vực miền Trung – Tây Nguyên',
    subtitle: 'Thuộc phạm vi phân công toàn quốc (34 tỉnh, thành phố)',
    note: 'Nguyên tắc chung theo Quyết định số 3919/QĐ-BYT: đơn vị chỉ đạo đào tạo, chuyển giao kỹ thuật, hội chẩn và đánh giá kết quả; đơn vị tiếp nhận xác định nhu cầu, tổ chức triển khai và duy trì kỹ thuật.',
  },
  {
    id: 'south',
    name: 'Khu vực phía Nam',
    subtitle: 'Thuộc phạm vi phân công toàn quốc (34 tỉnh, thành phố)',
    note: 'Tệp PowerPoint minh họa trường hợp cụ thể tại khu vực phía Nam chưa được đính kèm. Hệ thống không tự gán tên bệnh viện, vai trò trực tiếp phụ trách hoặc vai trò phối hợp khi chưa có dữ liệu slide gốc.',
  },
];

