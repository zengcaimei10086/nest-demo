import { Module } from '@nestjs/common';
import { TaskService } from './task.service';
import { BackupService } from './backup.service';
import { CleanService } from './clean.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from '../user/entities/user.entity';

@Module({
  imports: [TypeOrmModule.forFeature([User])],
  providers: [TaskService, BackupService, CleanService],
  exports: [TaskService],
})
export class TaskModule {}