import { Controller, Get, Param } from '@nestjs/common';
import { SchoolService } from './school.service';

@Controller('school')
export class SchoolController {
  constructor(private readonly schoolService: SchoolService) {}

  @Get('seed')
  getSeed() {
    return this.schoolService.getSeed();
  }

  @Get('profile')
  getProfile() {
    return this.schoolService.getProfile();
  }

  @Get('dashboard')
  getDashboard() {
    return this.schoolService.getDashboard();
  }

  @Get('students')
  getStudents() {
    return this.schoolService.getCollection('students');
  }

  @Get('students/:id')
  getStudent(@Param('id') id: string) {
    return this.schoolService.getStudent(id);
  }

  @Get('staff')
  getStaff() {
    return this.schoolService.getCollection('staff');
  }

  @Get('classes')
  getClasses() {
    return this.schoolService.getCollection('classes');
  }

  @Get('attendance')
  getAttendance() {
    return this.schoolService.getCollection('attendance');
  }

  @Get('fees')
  getFees() {
    return this.schoolService.getCollection('fees');
  }

  @Get('exams')
  getExams() {
    return this.schoolService.getCollection('exams');
  }

  @Get('timetable')
  getTimetable() {
    return this.schoolService.getCollection('timetable');
  }

  @Get('transport')
  getTransport() {
    return this.schoolService.getCollection('transport');
  }

  @Get('library')
  getLibrary() {
    return this.schoolService.getCollection('library');
  }

  @Get('hostel')
  getHostel() {
    return this.schoolService.getCollection('hostel');
  }

  @Get('payroll')
  getPayroll() {
    return this.schoolService.getCollection('payroll');
  }

  @Get('notifications')
  getNotifications() {
    return this.schoolService.getCollection('notifications');
  }

  @Get('reports')
  getReports() {
    return this.schoolService.getCollection('reports');
  }

  @Get('settings')
  async getSettings() {
    return (await this.schoolService.getSeed()).settings;
  }
}
