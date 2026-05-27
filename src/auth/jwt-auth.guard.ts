import { Injectable } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

// JWT 登录守卫：只要加了 @UseGuards(JwtAuthGuard) 必须登录才能访问
@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {}