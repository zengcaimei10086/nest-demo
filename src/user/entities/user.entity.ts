import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany, // 加这个
} from 'typeorm';
import { Article } from '../../article/entities/article.entity'; // 加这个

@Entity('user')
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  username: string;

  @Column({ unique: true })
  email: string;

  @Column()
  password: string;

  // ====================== 加这一段 ======================
  @OneToMany(() => Article, (article) => article.author)
  articles: Article[];
  // ======================================================

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  // 👇 加这一行：角色，默认是普通用户
  @Column({ default: 'user' })
  role: string; // user | admin
}