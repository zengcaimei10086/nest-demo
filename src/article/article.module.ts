import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ArticleService } from './article.service';
import { ArticleController } from './article.controller';
import { article } from './entities/article.entity';

@Module({
  imports: [TypeOrmModule.forFeature([article])],
  controllers: [ArticleController],
  providers: [ArticleService],
})
export class ArticleModule {}