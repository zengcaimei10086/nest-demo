import { Controller, Post, Body, Get, UseGuards, Delete, Param } from '@nestjs/common';
import { CategoryService } from './category.service';
import { CreateCategoryDto } from './dto/create-category.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { ApiBearerAuth, ApiTags, ApiOperation } from '@nestjs/swagger';

@ApiTags('分类')
@ApiBearerAuth('JWT-auth')
@Controller('category')
export class CategoryController {
  constructor(private readonly service: CategoryService) {}

  @UseGuards(JwtAuthGuard)
  @Post()
  @ApiOperation({ summary: '创建分类（管理员）' })
  create(@Body() dto: CreateCategoryDto) {
    return this.service.create(dto);
  }

  @Get()
  @ApiOperation({ summary: '获取所有分类（管理员）' })
  findAll() {
    return this.service.findAll();
  }

  // 删除分类
  @UseGuards(JwtAuthGuard)
    @Delete(':id')
    @ApiOperation({ summary: '删除分类（管理员）' })
    remove(@Param('id') id: string) {
      return this.service.remove(+id);
    }
}