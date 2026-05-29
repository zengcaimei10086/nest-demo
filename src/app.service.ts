import { Injectable, OnModuleInit } from '@nestjs/common';
import { TaskService } from './task/task.service'; // 你的定时任务服务
import { BackupService } from './task/backup.service'; // 你的备份服务
import { CleanService } from './task/clean.service'; // 你的清理服务

@Injectable()
export class AppService implements OnModuleInit {
  constructor(
    private taskService: TaskService,
    private backupService: BackupService,
    private cleanService: CleanService,
  ) {}
  
  async onModuleInit() {
    // 每天凌晨3点备份
    this.taskService.addCronJob('db-backup', '0 0 3 * * *', () =>
      this.backupService.backup(),
    );

    // 每天凌晨4点清理垃圾数据
    this.taskService.addCronJob('clean-data', '0 0 4 * * *', () =>
      this.cleanService.cleanExpiredUsers(),
    );
  }
  getHello(): string {
    return 'Hello World!';
  }
}
