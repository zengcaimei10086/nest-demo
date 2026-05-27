import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Comment } from './entities/comment.entity';
import { CreateCommentDto } from './dto/create-comment.dto';

@Injectable()
export class CommentService {
  constructor(
    @InjectRepository(Comment)
    private repo: Repository<Comment>,
  ) {}

  create(dto: CreateCommentDto, userId: number) {
    return this.repo.save({
      content: dto.content,
      article: { id: dto.articleId },
      user: { id: userId },
    });
  }
}