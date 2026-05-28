import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ArticleService } from './article.service';
import { ArticleController } from './article.controller';
import { article } from './entities/article.entity';
import { ViewCountService } from './viewCount.service';
import { RedisModule } from '../redis/redis.module';
@Module({
  imports: [TypeOrmModule.forFeature([article]), RedisModule],
  controllers: [ArticleController],
  providers: [ArticleService, ViewCountService],
})
export class ArticleModule {}