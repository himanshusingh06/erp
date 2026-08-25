import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SchoolController } from './school.controller';
import { SchoolDataRecord } from './entities/school-data-record.entity';
import { SchoolService } from './school.service';

@Module({
  imports: [TypeOrmModule.forFeature([SchoolDataRecord])],
  controllers: [SchoolController],
  providers: [SchoolService],
  exports: [SchoolService],
})
export class SchoolModule {}
