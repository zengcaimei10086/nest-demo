import { Injectable, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import Redis from 'ioredis';

@Injectable()
export class RedisService implements OnModuleInit, OnModuleDestroy {
  private client: Redis;

  onModuleInit() {
    this.client = new Redis({
      host: '127.0.0.1',
      port: 6379,
      db: 0,

      // 只保留兼容所有版本的配置
      retryStrategy: (times) => Math.min(times * 1000, 5000),
      lazyConnect: false,
      connectTimeout: 10000,
      maxRetriesPerRequest: 3,
    });

    this.client.on('ready', () => {
      console.log('✅ Redis 连接成功！');
    });

    this.client.on('error', (err) => {
      console.error('❌ Redis 连接错误:', err.message);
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

  async quit() {
    await this.client.quit();
  }

  async onModuleDestroy() {
    await this.quit();
  }
  async expire(key: string, seconds: number) {
    return this.client.expire(key, seconds);
  }

  // 存缓存（带过期时间）
  async set(key: string, value: any, seconds?: number) {
    if (seconds) {
      return this.client.set(key, JSON.stringify(value), 'EX', seconds);
    }
    return this.client.set(key, JSON.stringify(value));
  }

  // 取缓存
  async get(key: string) {
    const data = await this.client.get(key);
    if (!data) return null;
    return JSON.parse(data);
  }
}
