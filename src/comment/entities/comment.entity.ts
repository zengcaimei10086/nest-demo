import { Entity, Column, PrimaryGeneratedColumn, ManyToOne } from 'typeorm';
import { Article } from '../../article/entities/article.entity';
import { User } from '../../user/entities/user.entity';

@Entity()
export class Comment {
  @PrimaryGeneratedColumn()
  id: number;

  @Column('text')
  content: string;

  @ManyToOne(() => Article, (article) => article.comments,{
    onDelete: 'CASCADE' // 👈 关键：删文章 → 自动删评论
  })
  article: Article;

  @ManyToOne(() => User)
  user: User;
}