import { Injectable, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import Redis from 'ioredis';

@Injectable()
export class RedisService implements OnModuleInit, OnModuleDestroy {
  private client: Redis;

  onModuleInit() {
    this.client = new Redis({
      host: '127.0.0.1',
      port: 6379,
      db: 0,
      // 关键配置，解决小皮面板 Redis 不稳定问题
      retryStrategy: (times) => Math.min(times * 1000, 5000),
      lazyConnect: false,
      connectTimeout: 10000,
      maxRetriesPerRequest: 3,
    });

    // 监听错误，打印详细日志
    this.client.on('error', (err) => {
      console.error('[Redis] 连接错误:', err.message);
    });

    this.client.on('ready', () => {
      console.log('[Redis] 连接成功！');
    });
  }

  async incr(key: string) {
    return this.client.incr(key);
  }

  async keys(pattern: string) {
    return this.client.keys(pattern);
  }

  async mget(keys: string[]) {
    return this.client.mget(keys);
  }

  async del(key: string) {
    return this.client.del(key);
  }

  async onModuleDestroy() {
    await this.client.quit();
  }
}