import { Controller, Post, Body, Get, Param, Patch, Delete, UseGuards } from '@nestjs/common';
import { UserService } from './user.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { LoginDto } from './dto/login.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { AdminGuard } from '../auth/admin.guard'; // 引入
import { MailService } from '../mail/mail.service'; // 👈 引入邮件服务
// 👇 加这一行！
import { ApiBearerAuth, ApiTags, ApiOperation } from '@nestjs/swagger';

// 👇 再加这一行！
@ApiTags('用户')

@ApiBearerAuth('JWT-auth')

@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService, private readonly mailService: MailService,) {}

  // 测试消息队列发送邮件（你要的接口）
  // ==========================================
  @Get('test-mail')
  @ApiOperation({ summary: '测试发送邮件（管理员）' })
  async testMail() {
    return this.mailService.sendMail(
      '1483853871@qq.com',
      '您好',
      '这是异步邮件',
    );
  }

  @Post('register')
  @ApiOperation({ summary: '用户注册' })
  register(@Body() dto: CreateUserDto) {
    return this.userService.register(dto);
  }

  @Post('login')
  @ApiOperation({ summary: '用户登录' })
  login(@Body() dto: LoginDto) {
    return this.userService.login(dto);
  }

  @UseGuards(JwtAuthGuard)
  @Get()
  @ApiOperation({ summary: '获取所有用户（管理员）' })
  findAll() {
    return this.userService.findAll();
  }

  @UseGuards(JwtAuthGuard)
  @Get(':id')
  @ApiOperation({ summary: '获取用户详情（管理员）' })
  findOne(@Param('id') id: string) {
    return this.userService.findOne(+id);
  }

  @UseGuards(JwtAuthGuard)
  @Patch(':id')
  @ApiOperation({ summary: '修改用户（管理员）' })
  update(@Param('id') id: string, @Body() dto: UpdateUserDto) {
    return this.userService.update(+id, dto);
  }

  @UseGuards(JwtAuthGuard, AdminGuard)
  @Delete(':id')
  @ApiOperation({ summary: '删除用户（管理员）' })
  remove(@Param('id') id: string) {
    return this.userService.remove(+id);
  }

  
}