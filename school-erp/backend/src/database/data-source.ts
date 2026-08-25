import 'reflect-metadata';
import { config } from 'dotenv';
import { DataSource } from 'typeorm';
import { SchoolDataRecord } from '../modules/school/entities/school-data-record.entity';
import { Task } from '../modules/tasks/entities/task.entity';

config();

export const AppDataSource = new DataSource({
  type: 'postgres',
  host: process.env.DATABASE_HOST ?? 'localhost',
  port: parseInt(process.env.DATABASE_PORT ?? '5432', 10),
  username: process.env.DATABASE_USERNAME ?? 'postgres',
  password: process.env.DATABASE_PASSWORD ?? '',
  database: process.env.DATABASE_NAME ?? 'school_erp',
  entities: [SchoolDataRecord, Task],
  synchronize: process.env.NODE_ENV !== 'production',
});
