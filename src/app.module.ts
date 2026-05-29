import { Module, NestModule, MiddlewareConsumer } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UserModule } from './user/user.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { JwtModule } from '@nestjs/jwt';
import { AuthModule } from './auth/auth.module';
import { ArticleModule } from './article/article.module';
import { CategoryModule } from './category/category.module';
import { CommentModule } from './comment/comment.module';
import { UploadModule } from './upload/upload.module';
import { ScheduleModule } from '@nestjs/schedule';
import { RedisModule } from './redis/redis.module';
import { LoggerMiddleware } from './middleware/logger.middleware';
import { BullModule } from '@nestjs/bullmq';
import { MailModule } from './mail/mail.module';
import { TaskService } from './task/task.service';
import { BackupService } from './task/backup.service';
import { CleanService } from './task/clean.service';
import { ConfigModule } from '@nestjs/config';
import { ServeStaticModule } from '@nestjs/serve-static';
import { join } from 'path';
// 根据 NODE_ENV 选文件
const envFilePath = `.env.${process.env.NODE_ENV || 'development'}`;
@Module({
  imports: [
    // 配置静态资源，指向 public 目录
    ServeStaticModule.forRoot({
      rootPath: join(__dirname, '..', 'public'),
    }),
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath, // 动态：.env.development / .env.test / .env.production
    }),
    // MySQL + TypeORM
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: process.env.DB_HOST,
      port: Number(process.env.DB_PORT),
      username: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME, // 先手动建库：nest_db
      entities: [__dirname + '/**/*.entity{.ts,.js}'],
      synchronize: false, // 开发环境 true，自动建表
      logging: true,
    }),

    // JWT 全局配置
    JwtModule.register({
      secret: 'your-secret-key-here', // 生产放环境变量
      signOptions: { expiresIn: '7d' },
    }),
    UserModule,
    AuthModule, // 加这行
    ArticleModule,
    CategoryModule,
    CommentModule,
    UploadModule,
    ScheduleModule.forRoot(),
    RedisModule,
    // 连接 Redis 并开启消息队列
    BullModule.forRoot({
      connection: {
        host: '127.0.0.1',
        port: 6379,
      },
    }),
    MailModule,
  ],
  controllers: [AppController],
  providers: [AppService, TaskService, BackupService, CleanService],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(LoggerMiddleware).forRoutes('*');
  }
}
