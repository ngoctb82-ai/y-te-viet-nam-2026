import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  sanitizeJsonWithNaN,
  parseHealthcareDataset,
  formatRecordDisplayValue,
  computeHospitalShare,
  computeInstitutionalSummary,
  GAP_TASK_RELATIONS,
  getLinkedTasksForGap,
  getLinkedGapsForTask,
  findRecord,
  ADVANCED_STANDARD_TIERS,
} from './dataset';
import {
  ASSIGNMENT_CASES,
  BACH_MAI_CASE_2026,
  RESULTS_2020_2025,
  SATELLITE_TARGETS_2030,
  TASKS_2027_CMKT,
  TASK_SCOPE_2026,
  TELEHEALTH_2025_2026,
  TRANSFER_2025_2026,
} from '../data/supplementaryData';

const rawJsonPath = path.resolve(
  process.cwd(),
  'public/assets/aistudio/du_lieu_interactive_he_thong_kham_chua_benh_2026_61484f41.json'
);
const rawJsonText = fs.readFileSync(rawJsonPath, 'utf-8');

test('sanitizeJsonWithNaN converts bare NaN tokens without mutating quoted text', () => {
  const sample = '{"label": "Value is NaN here", "gia_tri": NaN, "other": 12}';
  const sanitized = sanitizeJsonWithNaN(sample);
  const parsed = JSON.parse(sanitized) as { label: string; gia_tri: null; other: number };
  assert.equal(parsed.label, 'Value is NaN here');
  assert.equal(parsed.gia_tri, null);
  assert.equal(parsed.other, 12);
});

test('parseHealthcareDataset parses the complete source JSON faithfully', () => {
  const dataset = parseHealthcareDataset(rawJsonText);
  assert.equal(dataset.title, 'Hệ thống khám bệnh, chữa bệnh Việt Nam năm 2026');
  assert.equal(dataset.data.length, 33);
  assert.equal(dataset.interactive_sections.length, 5);
  assert.equal(dataset.tasks_2027.length, 6);
  assert.equal(dataset.data_quality_notes.length, 14);

  const pol006 = findRecord(dataset.data, 'POL-006');
  assert.ok(pol006);
  assert.equal(pol006.gia_tri, null);
  assert.equal(pol006.loai_gia_tri, 'status');

  const qualitativeRecords = dataset.data.filter((d) => d.loai_gia_tri === 'qualitative');
  assert.equal(qualitativeRecords.length, 5);
  qualitativeRecords.forEach((rec) => {
    assert.equal(rec.gia_tri, null);
  });
});

test('formatRecordDisplayValue preserves approx, gt, exact, status, and qualitative phrasing', () => {
  const dataset = parseHealthcareDataset(rawJsonText);

  const sys001 = findRecord(dataset.data, 'SYS-001')!;
  assert.equal(formatRecordDisplayValue(sys001).headline, 'Khoảng 50.000');

  const sys005 = findRecord(dataset.data, 'SYS-005')!;
  assert.equal(formatRecordDisplayValue(sys005).headline, 'Trên 200 triệu');
  assert.equal(formatRecordDisplayValue(sys005).unitLabel, 'lượt');
  assert.ok(!sys005.ten_chi_so.includes('BHYT'));

  const sys006 = findRecord(dataset.data, 'SYS-006')!;
  assert.equal(formatRecordDisplayValue(sys006).headline, 'Trên 20 triệu');

  assert.equal(findRecord(dataset.data, 'SYS-007'), undefined);

  const acc001 = findRecord(dataset.data, 'ACC-001')!;
  assert.equal(formatRecordDisplayValue(acc001).headline, 'Khoảng 93,9 triệu');
  assert.equal(formatRecordDisplayValue(acc001).unitLabel, 'người');
  assert.ok(!acc001.mo_ta.includes('89,3'));

  const acc002 = findRecord(dataset.data, 'ACC-002')!;
  assert.equal(formatRecordDisplayValue(acc002).headline, 'Khoảng 91,88%');

  const tech001 = findRecord(dataset.data, 'TECH-001')!;
  assert.equal(tech001.gia_tri, 40);

  const tech001b = findRecord(dataset.data, 'TECH-001B')!;
  assert.equal(tech001b.gia_tri, 39);

  const tech004 = findRecord(dataset.data, 'TECH-004')!;
  assert.equal(formatRecordDisplayValue(tech004).headline, '1.356');

  const tech005 = findRecord(dataset.data, 'TECH-005')!;
  assert.equal(formatRecordDisplayValue(tech005).headline, '514');

  const tech006 = findRecord(dataset.data, 'TECH-006')!;
  assert.equal(formatRecordDisplayValue(tech006).headline, 'Trên 6.000');

  const qlt001 = findRecord(dataset.data, 'QLT-001')!;
  assert.equal(formatRecordDisplayValue(qlt001).headline, 'Trên 80%');

  const dig001 = findRecord(dataset.data, 'DIG-001')!;
  assert.equal(formatRecordDisplayValue(dig001).headline, '1.284');

  const pol006 = findRecord(dataset.data, 'POL-006')!;
  assert.equal(formatRecordDisplayValue(pol006).headline, 'Đang trình');

  const gap001 = findRecord(dataset.data, 'GAP-001')!;
  assert.equal(formatRecordDisplayValue(gap001).headline, 'Định tính');
});

test('computeHospitalShare marks derived 75/25 split as derived from approx values', () => {
  const dataset = parseHealthcareDataset(rawJsonText);
  const summary = computeHospitalShare(dataset.data);
  assert.equal(summary.total, 1600);
  assert.equal(summary.publicCount, 1200);
  assert.equal(summary.privateCount, 400);
  assert.equal(summary.publicShareApproxPct, 75);
  assert.equal(summary.privateShareApproxPct, 25);
  assert.equal(summary.isDerivedFromApprox, true);
});

test('computeInstitutionalSummary excludes pending POL-006 from issued proposal totals', () => {
  const dataset = parseHealthcareDataset(rawJsonText);
  const inst = computeInstitutionalSummary(dataset.data);
  assert.equal(inst.issuedRecords.length, 5);
  assert.equal(inst.pendingRecord?.id, 'POL-006');
  assert.equal(inst.pmProposalsCount, 3);
  assert.equal(inst.mohProposalsCount, 3);
  assert.equal(inst.totalIssuedProposalsExcludingPending, 6);
});

test('GAP_TASK_RELATIONS reference only valid gap and 2027 task IDs', () => {
  const dataset = parseHealthcareDataset(rawJsonText);
  const gapIds = new Set(dataset.data.filter((r) => r.id.startsWith('GAP-')).map((r) => r.id));
  const taskIds = new Set(dataset.tasks_2027.map((t) => t.id));

  assert.equal(GAP_TASK_RELATIONS.length, gapIds.size);
  for (const rel of GAP_TASK_RELATIONS) {
    assert.ok(gapIds.has(rel.gapId), `Unknown gapId: ${rel.gapId}`);
    assert.ok(rel.taskIds.length > 0, `Gap ${rel.gapId} has no linked tasks`);
    for (const taskId of rel.taskIds) {
      assert.ok(taskIds.has(taskId), `Unknown taskId: ${taskId}`);
    }
  }

  assert.deepEqual(getLinkedTasksForGap('GAP-005'), ['2027-01', '2027-06']);
  assert.ok(getLinkedGapsForTask('2027-03').includes('GAP-002'));
  assert.ok(getLinkedGapsForTask('2027-03').includes('GAP-001'));
});

test('ADVANCED_STANDARD_TIERS matches Decision 3757/QĐ-BYT counts exactly', () => {
  assert.deepEqual(
    ADVANCED_STANDARD_TIERS.map((t) => t.count),
    [3, 8, 112, 2026]
  );
});

test('supplementary data keeps distinct scopes, cohorts, and timeframes', () => {
  assert.equal(TASK_SCOPE_2026.overviewUnits, 40);
  assert.equal(TASK_SCOPE_2026.assignedUnits, 39);
  assert.equal(TASK_SCOPE_2026.reportedUnits, 36);
  assert.equal(TASK_SCOPE_2026.reportedPct, 92.3);
  assert.equal(ASSIGNMENT_CASES.length, 5);
  assert.equal(TELEHEALTH_2025_2026.length, 5);
  assert.equal(TRANSFER_2025_2026.length, 5);
  assert.equal(RESULTS_2020_2025.length, 10);
  assert.equal(SATELLITE_TARGETS_2030.length, 7);
  assert.equal(TASKS_2027_CMKT.length, 7);
  assert.equal(
    BACH_MAI_CASE_2026.traineesSpecialized + BACH_MAI_CASE_2026.traineesBasic,
    BACH_MAI_CASE_2026.traineesTotal
  );
});
