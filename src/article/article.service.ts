import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Article } from './entities/article.entity';
import { CreateArticleDto } from './dto/create-article.dto';

@Injectable()
export class ArticleService {
  constructor(
    @InjectRepository(Article)
    private repo: Repository<Article>,
  ) {}

  create(createDto: CreateArticleDto, userId: number) {
    return this.repo.save({
      ...createDto,
      author: { id: userId },
      category: { id: createDto.categoryId },
    });
  }

  findAll() {
    return this.repo.find({ relations: ['author', 'category', 'comments'] });
  }

  findOne(id: number) {
    return this.repo.findOne({ where: { id }, relations: ['author', 'category', 'comments'] });
  }

  async update(id: number, dto: CreateArticleDto) {
    await this.repo.update(id, dto);
    return this.findOne(id);
  }

  async remove(id: number) {
    await this.repo.delete(id);
    return '删除成功';
  }
}