import { IsOptional, IsInt, Min, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class PaginationDto {
  @ApiProperty({ description: '页码', required: false, default: 1 })
  @IsOptional()
  @IsInt()
  @Min(1)
  page: number = 1;

  @ApiProperty({ description: '每页条数', required: false, default: 10 })
  @IsOptional()
  @IsInt()
  @Min(1)
  limit: number = 10;

  // 搜索关键词
  @ApiProperty({ description: '搜索标题', required: false })
  @IsOptional()
  @IsString()
  keyword?: string;

  // 排序字段
  @ApiProperty({
    description: '排序字段 createTime | viewCount',
    required: false,
    default: 'createTime',
  })
  @IsOptional()
  @IsString()
  orderBy?: string = 'createTime';

  // 排序方向
  @ApiProperty({
    description: '排序方向 DESC | ASC',
    required: false,
    default: 'DESC',
  })
  @IsOptional()
  @IsString()
  order?: 'ASC' | 'DESC' = 'DESC';
}
