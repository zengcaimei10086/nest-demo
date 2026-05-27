import { ExtractJwt, Strategy } from 'passport-jwt';
import { PassportStrategy } from '@nestjs/passport';
import { Injectable } from '@nestjs/common';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor() {
    super({
      // 从请求头获取 token：Authorization: Bearer xxx
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      // 密钥（和 app.module.ts 保持一致！）
      secretOrKey: 'your-secret-key-here',
    });
  }

  // 校验通过后，自动把用户信息放到 req.user 里
  async validate(payload: any) {
    return { userId: payload.sub, username: payload.username };
  }
}