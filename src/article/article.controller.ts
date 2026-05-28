import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Patch,
  Delete,
  UseGuards,
  Request,
  Query,
} from '@nestjs/common';
import { ApiBearerAuth, ApiTags, ApiOperation } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { ArticleService } from './article.service';
import { CreateArticleDto } from './dto/create-article.dto';
import { UpdateArticleDto } from './dto/update-article.dto';
import { PaginationDto } from './dto/pagination.dto';
import { ViewCountService } from './viewCount.service';
@ApiTags('文章')
// @ApiBearerAuth('JWT-auth')
@Controller('article')
export class ArticleController {
  constructor(
    private readonly service: ArticleService,
    private readonly viewCountService: ViewCountService,
  ) {}

  // 创建文章
  @Post()
  @UseGuards(JwtAuthGuard)
  create(@Body() dto: CreateArticleDto, @Request() req) {
    return this.service.create(dto, req.user.userId);
  }

  // 文章列表（带分页）
  @Get()
  @ApiOperation({ summary: '获取文章列表（分页）' })
  findAll(@Query() dto: PaginationDto) {
    return this.service.findAll(dto.page, dto.limit);
  }

  // 单篇详情
  @Get('detail/:id')
  async findOne(@Param('id') id: string) {
    console.log('🔥 findOne 被调用了，id:', id, 'service:', this.viewCountService);
    await this.viewCountService.incr(+id);
    return this.service.findOne(+id);
  }

  // 修改文章（仅作者）
  @Patch(':id')
  @UseGuards(JwtAuthGuard)
  update(
    @Param('id') id: string,
    @Body() dto: UpdateArticleDto,
    @Request() req, // 从请求中获取当前登录用户
  ) {
    // 关键：多传 req.user.userId 给 service
    return this.service.update(+id, dto, req.user.userId);
  }

  // 删除文章（仅作者）
  @Delete(':id')
  @UseGuards(JwtAuthGuard)
  remove(@Param('id') id: string, @Request() req) {
    // 关键：多传 req.user.userId 给 service
    return this.service.remove(+id, req.user.userId);
  }
}
