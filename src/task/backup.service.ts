import { Injectable, Logger } from '@nestjs/common';
import * as mysqldump from 'mysqldump';
import * as path from 'path';
import * as fs from 'fs';

@Injectable()
export class BackupService {
  private readonly logger = new Logger(BackupService.name);
  private readonly backupDir = path.join(__dirname, '../../backups');

  constructor() {
    if (!fs.existsSync(this.backupDir)) {
      fs.mkdirSync(this.backupDir, { recursive: true });
    }
  }

  async backup() {
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const fileName = `backup-${timestamp}.sql`;
    const filePath = path.join(this.backupDir, fileName);

    try {
      // 正确调用 mysqldump
      await mysqldump.default({
        connection: {
          host: 'localhost',
          user: 'zengcaimei',
          password: '123456', // 改成你自己的
          database: 'nest_db', // 改成你自己的
        },
        dumpToFile: filePath,
      });
      this.logger.log(`✅ 备份成功：${filePath}`);
    } catch (e) {
      this.logger.error('❌ 备份失败：', e);
    }
  }
}