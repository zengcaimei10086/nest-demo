import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UserModule } from './user/user.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { JwtModule } from '@nestjs/jwt';
import { AuthModule } from './auth/auth.module';
@Module({
  imports: [
    // MySQL + TypeORM
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'zengcaimei', // 改成你自己的
      password: '123456', // 改成你自己的
      database: 'nest_db', // 先手动建库：nest_db
      entities: [__dirname + '/**/*.entity{.ts,.js}'],
      synchronize: true, // 开发环境 true，自动建表
      logging: false,
    }),

    // JWT 全局配置
    JwtModule.register({
      secret: 'your-secret-key-here', // 生产放环境变量
      signOptions: { expiresIn: '7d' },
    }),
    UserModule,
    AuthModule, // 加这行
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
