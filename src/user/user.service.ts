// user.service.ts
import {
  Injectable,
  BadRequestException,
  UnauthorizedException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { User } from './entities/user.entity';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { LoginDto } from './dto/login.dto';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User)
    private userRepo: Repository<User>,
    private jwtService: JwtService,
  ) {}

  // 注册
  async register(dto: CreateUserDto) {
    const { username, email, password } = dto;
    const exists = await this.userRepo.findOne({
      where: [{ username }, { email }],
    });
    if (exists) throw new BadRequestException('用户名或邮箱已存在');

    const hash = await bcrypt.hash(password, 10);
    const user = this.userRepo.create({
      username,
      email,
      password: hash,
    });
    await this.userRepo.save(user);
    const { password: _, ...rest } = user;
    return rest;
  }

  // 登录（返回 JWT）
  async login(dto: LoginDto) {
    const { username, password } = dto;
    const user = await this.userRepo.findOne({ where: { username } });
    if (!user) throw new UnauthorizedException('用户不存在');

    const ok = await bcrypt.compare(password, user.password);
    if (!ok) throw new UnauthorizedException('密码错误');

    const payload = { sub: user.id, username: user.username };
    return {
      access_token: this.jwtService.sign(payload),
    };
  }

  // CRUD
  async findAll() {
    const list = await this.userRepo.find();
    return list.map(({ password, ...rest }) => rest);
  }

  async findOne(id: number) {
    const user = await this.userRepo.findOne({ where: { id } });
    if (!user) throw new BadRequestException('用户不存在');
    const { password, ...rest } = user;
    return rest;
  }

  async update(id: number, dto: UpdateUserDto) {
    const user = await this.userRepo.findOne({ where: { id } });
    if (!user) throw new BadRequestException('用户不存在');

    if (dto.password) {
      dto.password = await bcrypt.hash(dto.password, 10);
    }
    await this.userRepo.update(id, dto);
    return this.findOne(id);
  }

  async remove(id: number) {
    await this.userRepo.delete(id);
    return { message: '删除成功' };
  }
}