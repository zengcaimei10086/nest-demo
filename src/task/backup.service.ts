import { Injectable, Logger } from '@nestjs/common';
import * as mysqldump from 'mysqldump';
import * as path from 'path';
import * as fs from 'fs';
import { ConfigService } from '@nestjs/config';
@Injectable()
export class BackupService {
  private readonly logger = new Logger(BackupService.name);
  private readonly backupDir = path.join(__dirname, '../../backups');

  constructor(private configService: ConfigService) {
    if (!fs.existsSync(this.backupDir)) {
      fs.mkdirSync(this.backupDir, { recursive: true });
    }
  }

  async backup() {
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const fileName = `backup-${timestamp}.sql`;
    const filePath = path.join(this.backupDir, fileName);

    try {
      // 提供默认值，类型自动为 string
      const host = this.configService.get<string>('DB_HOST') || 'localhost';
      const user = this.configService.get<string>('DB_USER') || 'root';
      const password = this.configService.get<string>('DB_PASSWORD') || '';
      const database = this.configService.get<string>('DB_NAME') || 'nest_db';
      // 正确调用 mysqldump
      await mysqldump.default({
        connection: {
          host,
          user,
          password,
          database,
        },
        dumpToFile: filePath,
      });
      this.logger.log(`✅ 备份成功：${filePath}`);
    } catch (e) {
      this.logger.error('❌ 备份失败：', e);
    }
  }
}
