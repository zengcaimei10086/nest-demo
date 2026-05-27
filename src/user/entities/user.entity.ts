import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany, // 加这个
} from 'typeorm';
import { ArticleEntity } from '../../article/entities/article.entity'; // 加这个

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
  @OneToMany(() => ArticleEntity, (article) => article.author)
  articles: ArticleEntity[];
  // ======================================================

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}