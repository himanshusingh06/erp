import { AppDataSource } from './data-source';
import { SchoolDataRecord } from '../modules/school/entities/school-data-record.entity';
import { schoolSeed } from '../modules/school/school.seed';
import { TaskStatus } from '../modules/tasks/entities/task-status.enum';
import { Task } from '../modules/tasks/entities/task.entity';

type SeedRecord = Pick<SchoolDataRecord, 'module' | 'recordKey' | 'payload'>;

function toPayload(value: unknown): Record<string, unknown> {
  return JSON.parse(JSON.stringify(value)) as Record<string, unknown>;
}

function recordsFromArray(module: string, items: readonly Record<string, unknown>[]): SeedRecord[] {
  return items.map((item, index) => ({
    module,
    recordKey: String(item.id ?? item.admissionNo ?? item.receipt ?? item.name ?? item.title ?? index + 1),
    payload: toPayload(item),
  }));
}

function buildSchoolRecords(): SeedRecord[] {
  return [
    { module: 'profile', recordKey: schoolSeed.profile.code, payload: toPayload(schoolSeed.profile) },
    { module: 'stats', recordKey: 'current', payload: toPayload(schoolSeed.stats) },
    { module: 'settings', recordKey: 'current', payload: toPayload(schoolSeed.settings) },
    ...recordsFromArray('students', schoolSeed.students),
    ...recordsFromArray('staff', schoolSeed.staff),
    ...recordsFromArray('classes', schoolSeed.classes),
    ...recordsFromArray('attendance', schoolSeed.attendance),
    ...recordsFromArray('fees', schoolSeed.fees),
    ...recordsFromArray('exams', schoolSeed.exams),
    ...recordsFromArray('timetable', schoolSeed.timetable),
    ...recordsFromArray('transport', schoolSeed.transport),
    ...recordsFromArray('library', schoolSeed.library),
    ...recordsFromArray('hostel', schoolSeed.hostel),
    ...recordsFromArray('payroll', schoolSeed.payroll),
    ...recordsFromArray('notifications', schoolSeed.notifications),
    ...recordsFromArray('reports', schoolSeed.reports),
  ];
}

async function seed() {
  await AppDataSource.initialize();

  const schoolRepo = AppDataSource.getRepository(SchoolDataRecord);
  const taskRepo = AppDataSource.getRepository(Task);
  const records = buildSchoolRecords();

  for (const record of records) {
    const existing = await schoolRepo.findOne({
      where: { module: record.module, recordKey: record.recordKey },
    });

    await schoolRepo.save(
      existing
        ? schoolRepo.merge(existing, { payload: record.payload })
        : schoolRepo.create(record),
    );
  }

  const taskSeeds = [
    taskRepo.create({
      title: 'Verify Grade 8 attendance',
      description: 'Review today attendance and notify guardians for absentees.',
      status: TaskStatus.IN_PROGRESS,
      dueDate: new Date('2026-08-26T10:00:00+05:30'),
    }),
    taskRepo.create({
      title: 'Publish mid-term timetable',
      description: 'Confirm exam dates and publish timetable to students and parents.',
      status: TaskStatus.TODO,
      dueDate: new Date('2026-09-01T15:00:00+05:30'),
    }),
    taskRepo.create({
      title: 'Close pending fee reminders',
      description: 'Send payment reminders for outstanding Term 2 invoices.',
      status: TaskStatus.TODO,
      dueDate: new Date('2026-08-30T12:00:00+05:30'),
    }),
  ];

  for (const task of taskSeeds) {
    const exists = await taskRepo.findOne({ where: { title: task.title } });
    if (!exists) {
      await taskRepo.save(task);
    }
  }

  await AppDataSource.destroy();
  console.log(`Seeded ${records.length} school records and ${taskSeeds.length} demo tasks.`);
}

seed().catch(async (error) => {
  console.error(error);
  if (AppDataSource.isInitialized) {
    await AppDataSource.destroy();
  }
  process.exit(1);
});
