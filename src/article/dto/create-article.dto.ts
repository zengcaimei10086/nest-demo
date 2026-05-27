import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsString, IsNumber, IsOptional } from 'class-validator';

export class CreateArticleDto {
  @ApiProperty()
  @IsString()
  title: string;

  @ApiProperty({ description: '富文本正文，可包含图片标签' })
  @IsString()
  content: string;

  @ApiProperty()
  @IsNumber()
  categoryId: number;

  @ApiPropertyOptional({ description: '文章封面图URL' })
  @IsOptional()
  @IsString()
  coverImg?: string;
}