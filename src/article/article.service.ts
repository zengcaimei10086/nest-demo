import {
  Injectable,
  NotFoundException,
  ForbiddenException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { article } from './entities/article.entity';
import { CreateArticleDto } from './dto/create-article.dto';
import { UpdateArticleDto } from './dto/update-article.dto';

@Injectable()
export class ArticleService {
  constructor(
    @InjectRepository(article)
    private readonly articleRepo: Repository<article>,
  ) {}

  // 1. 创建文章
  async create(dto: CreateArticleDto, userId: number) {
    const article = this.articleRepo.create({
      ...dto,
      author: { id: userId }, // 关联当前登录用户为作者
      // 关键：把 categoryId 转成关联对象
      category: { id: dto.categoryId },
    });
    return await this.articleRepo.save(article);
  }

  // 2. 文章列表（分页+倒序）
  async findAll(page = 1, limit = 10) {
    const [list, total] = await this.articleRepo.findAndCount({
      relations: ['author'],
      skip: (page - 1) * limit,
      take: limit,
      order: { createdAt: 'DESC' },
    });
    return {
      list,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  // 3. 单篇详情
  async findOne(id: number) {
    const article = await this.articleRepo.findOne({
      where: { id },
      relations: ['author'],
    });
    if (!article) throw new NotFoundException('文章不存在');
    return article;
  }

  // 4. 修改文章（仅作者）
  async update(id: number, dto: UpdateArticleDto, userId: number) {
    // 先校验是否存在 + 是否是作者
    const article = await this.checkAuthor(id, userId);
    // 合并新数据并保存
    Object.assign(article, dto);
    return await this.articleRepo.save(article);
  }

  // 5. 删除文章（仅作者）
  async remove(id: number, userId: number) {
    await this.checkAuthor(id, userId);
    await this.articleRepo.delete(id);
    return { message: '删除成功' };
  }

  // ✅ 核心：权限校验（是否为作者）
  private async checkAuthor(articleId: number, userId: number) {
    const article = await this.articleRepo.findOne({
      where: { id: articleId },
      relations: ['author'],
    });

    if (!article) throw new NotFoundException('文章不存在');
    if (article.author.id !== userId) {
      throw new ForbiddenException('无权限：只能操作自己的文章');
    }

    return article;
  }
}
