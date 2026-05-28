import { Injectable, CanActivate, ExecutionContext, HttpException, HttpStatus } from '@nestjs/common';
import { RedisService } from '../redis/redis.service';

@Injectable()
export class LimitGuard implements CanActivate {
  constructor(private readonly redis: RedisService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const req = context.switchToHttp().getRequest();
    const ip = req.ip || req.connection.remoteAddress;
    const key = `limit:${ip}`;

    // 1 分钟内最多 60 次请求
    const limit = 60;
    const expire = 60;

    const count = await this.redis.incr(key);
    if (count === 1) {
      await this.redis.expire(key, expire);
    }

    if (count > limit) {
      // 用 HttpException 直接返回 429 状态码
      throw new HttpException('请求过于频繁，请稍后再试', HttpStatus.TOO_MANY_REQUESTS);
    }

    return true;
  }
}