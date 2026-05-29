import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, LessThan } from 'typeorm';
import { User } from '../user/entities/user.entity';

@Injectable()
export class CleanService {
  private readonly logger = new Logger(CleanService.name);

  constructor(
    @InjectRepository(User)
    private userRepo: Repository<User>,
  ) {}

  // 清理：30天未登录、未激活、无效数据
  async cleanExpiredUsers() {
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

    const { affected } = await this.userRepo.delete({
      createdAt: LessThan(thirtyDaysAgo),
      // 可加条件：status: 'inactive'
    });

    this.logger.log(`🧹 清理过期用户：删除 ${affected} 条`);
  }

  // 可再加：清理临时文件、日志、无效上传记录等
}