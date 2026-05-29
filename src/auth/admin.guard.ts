import { Injectable, CanActivate, ExecutionContext, ForbiddenException, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UserService } from '../user/user.service';

@Injectable()
export class AdminGuard implements CanActivate {
  constructor(
    private jwtService: JwtService,
    private userService: UserService,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const req = context.switchToHttp().getRequest();
    const token = req.headers.authorization?.split(' ')[1];

    if (!token) {
      throw new UnauthorizedException('请先登录');
    }

    try {
      const payload = this.jwtService.verify(token);
      const user = await this.userService.findOne(payload.sub);

      if (!user) {
        throw new UnauthorizedException('用户不存在');
      }

      if (user.role !== 'admin') {
        // 这里直接抛出自定义信息，确保能正常返回
        throw new ForbiddenException('权限不足，仅管理员可操作');
      }

      req.user = user;
      return true;
    } catch (e) {
      if (e instanceof ForbiddenException) {
        // 直接抛出我们的自定义错误
        throw e;
      }
      throw new UnauthorizedException('Token 无效或已过期');
    }
  }
}