import { Injectable } from '@nestjs/common';
import { Cron } from '@nestjs/schedule';
import { RedisService } from '../redis/redis.service';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Article } from './entities/article.entity';

@Injectable()
export class ViewCountService {
  constructor(
    private readonly redis: RedisService,
    @InjectRepository(Article)
    private readonly articleRepo: Repository<Article>,
  ) {}

  async incr(articleId: number) {
    const key = `article:view:${articleId}`;
    console.log('📝 准备写入 Redis:', key);
    try {
      const count = await this.redis.incr(key);
      console.log('✅ Redis 写入成功:', key, '当前值:', count);
    } catch (e) {
      console.error('❌ Redis 写入失败:', key, e);
    }
  }

  @Cron('0 */5 * * * *')
  async syncViewCountToDB() {
    console.log('⏰ 同步阅读量...');

    let keys: string[] = [];
    try {
      // 强制断言为 string[]，解决类型报错
      keys = (await this.redis.keys('article:view:*')) as string[];
    } catch (e) {
      console.error('[ViewCount] Redis keys error', e);
      return;
    }

    if (keys.length === 0) {
      console.log('✅ 无阅读量数据需要同步');
      return;
    }

    let values: (string | null)[] = [];
    try {
      values = await this.redis.mget(keys);
    } catch (e) {
      console.error('[ViewCount] Redis mget error', e);
      return;
    }

    for (let i = 0; i < keys.length; i++) {
      const key = keys[i];
      const articleIdStr = key.split(':')[2];
      const viewCount = parseInt(values[i] || '0', 10);

      if (viewCount <= 0) continue;

      try {
        await this.articleRepo.increment(
          { id: Number(articleIdStr) },
          'viewCount',
          viewCount,
        );
        await this.redis.del(key);
      } catch (e) {
        console.error('[ViewCount] sync to DB error', key, viewCount, e);
      }
    }

    console.log('✅ 阅读量同步完成');
  }
}
