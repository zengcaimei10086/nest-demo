import { Entity, Column, PrimaryGeneratedColumn, ManyToOne, OneToMany, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { User } from '../../user/entities/user.entity';
import { Comment } from '../../comment/entities/comment.entity';
import { Category } from '../../category/entities/category.entity';

@Entity()
export class Article {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  title: string;

  // 富文本正文（包含图片img标签）
  @Column({ type: 'text' })
  content: string;

  // 新增：文章封面图URL（选填）
  @Column({ nullable: true })
  coverImg: string;

  @ManyToOne(() => User, (user) => user.articles)
  author: User;

  @ManyToOne(() => Category, (cat) => cat.articles)
  category: Category;

  @OneToMany(() => Comment, (comment) => comment.article)
  comments: Comment[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

   // 新增：阅读量字段，默认 0
  @Column({ default: 0, comment: '文章阅读量' })
  viewCount: number;
}