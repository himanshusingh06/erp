import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { SchoolDataRecord } from './entities/school-data-record.entity';
import { schoolSeed } from './school.seed';

type SchoolSeed = typeof schoolSeed;
type CollectionKey = Exclude<{
  [K in keyof SchoolSeed]: SchoolSeed[K] extends readonly unknown[] ? K : never;
}[keyof SchoolSeed], undefined>;
type SchoolPayload = Record<string, unknown>;

@Injectable()
export class SchoolService {
  constructor(
    @InjectRepository(SchoolDataRecord)
    private readonly schoolDataRepo: Repository<SchoolDataRecord>,
  ) {}

  private async getRecord(module: string, recordKey: string): Promise<SchoolPayload | undefined> {
    const record = await this.schoolDataRepo.findOne({
      where: { module, recordKey },
    });
    return record?.payload;
  }

  private async getRecords(module: CollectionKey): Promise<SchoolPayload[]> {
    const records = await this.schoolDataRepo.find({
      where: { module },
      order: { recordKey: 'ASC' },
    });
    return records.length
      ? records.map((record) => record.payload)
      : [...schoolSeed[module]] as SchoolPayload[];
  }

  async getSeed() {
    const [
      profile,
      stats,
      settings,
      students,
      staff,
      classes,
      attendance,
      fees,
      exams,
      timetable,
      transport,
      library,
      hostel,
      payroll,
      notifications,
      reports,
    ] = await Promise.all([
      this.getProfile(),
      this.getRecord('stats', 'current'),
      this.getRecord('settings', 'current'),
      this.getRecords('students'),
      this.getRecords('staff'),
      this.getRecords('classes'),
      this.getRecords('attendance'),
      this.getRecords('fees'),
      this.getRecords('exams'),
      this.getRecords('timetable'),
      this.getRecords('transport'),
      this.getRecords('library'),
      this.getRecords('hostel'),
      this.getRecords('payroll'),
      this.getRecords('notifications'),
      this.getRecords('reports'),
    ]);

    return {
      profile,
      stats: stats ?? schoolSeed.stats,
      students,
      staff,
      classes,
      attendance,
      fees,
      exams,
      timetable,
      transport,
      library,
      hostel,
      payroll,
      notifications,
      reports,
      settings: settings ?? schoolSeed.settings,
    };
  }

  async getProfile() {
    return (await this.getRecord('profile', schoolSeed.profile.code)) ?? schoolSeed.profile;
  }

  async getDashboard() {
    const [profile, stats, attendance, fees, exams, notifications] = await Promise.all([
      this.getProfile(),
      this.getRecord('stats', 'current'),
      this.getRecords('attendance'),
      this.getRecords('fees'),
      this.getRecords('exams'),
      this.getRecords('notifications'),
    ]);

    return {
      profile,
      stats: stats ?? schoolSeed.stats,
      todaysAttendance: attendance,
      feeSnapshot: fees,
      upcomingExams: exams,
      notifications,
    };
  }

  getCollection(key: CollectionKey) {
    return this.getRecords(key);
  }

  async getStudent(id: string) {
    const students = await this.getRecords('students');
    const student = students.find((item) => item.id === id);
    if (!student) {
      throw new NotFoundException(`Student with id "${id}" not found`);
    }
    return student;
  }
}
