import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello() {
    return `<h2> Welcome to the School ERP API! </h2> <p> Please check /info for more information. </p>`;
  }

  getInfo() {
    return {
      version: '1.0.0',
      name: 'School ERP API',
      description: 'Single-school ERP API with seeded data for local feature testing',
      architecture: 'Single-school deployment',
      stack: ['NestJS', 'TypeScript', 'Optional TypeORM/PostgreSQL'],
      seededEndpoints: [
        '/api/school/profile',
        '/api/school/dashboard',
        '/api/school/students',
        '/api/school/staff',
        '/api/school/classes',
        '/api/school/attendance',
        '/api/school/fees',
        '/api/school/exams',
        '/api/school/timetable',
        '/api/school/transport',
        '/api/school/library',
        '/api/school/hostel',
        '/api/school/payroll',
        '/api/school/notifications',
        '/api/school/reports',
        '/api/school/settings',
      ],
      author: {
        name: 'Biprodas Roy',
        email: 'biprodas.cse@gmail.com'
      },
    };
  }
}
