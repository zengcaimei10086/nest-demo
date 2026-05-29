import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { JwtModule } from '@nestjs/jwt'; // 加这个
import { UserService } from './user.service';
import { UserController } from './user.controller';
import { User } from './entities/user.entity';
import { MailModule } from '../mail/mail.module'; // ✅ 导入 MailModule
@Module({
  imports: [
    TypeOrmModule.forFeature([User]),
    // 加这一行！！！
    JwtModule.register({
      secret: 'your-secret-key-here',
      signOptions: { expiresIn: '7d' },
    }),
    MailModule, // ✅ 导入 MailModule
  ],
  controllers: [UserController],
  providers: [UserService],
  exports: [
    UserService,
    TypeOrmModule, // ✅ 必须加这一行！！！
  ],
})
export class UserModule {}