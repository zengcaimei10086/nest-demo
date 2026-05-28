import { Controller, Post, Body, UseGuards, Request } from '@nestjs/common';
import { CommentService } from './comment.service';
import { CreateCommentDto } from './dto/create-comment.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { ApiBearerAuth, ApiTags, ApiOperation } from '@nestjs/swagger';

@ApiTags('评论')
@ApiBearerAuth('JWT-auth')
@Controller('comment')
export class CommentController {
  constructor(private readonly service: CommentService) {}

  @UseGuards(JwtAuthGuard)
  @Post()
  @ApiOperation({ summary: '创建评论（用户）' })
  create(@Body() dto: CreateCommentDto, @Request() req) {
    return this.service.create(dto, req.user.userId);
  }
}