import { Entity, Column, PrimaryGeneratedColumn, ManyToOne } from 'typeorm';
import { ArticleEntity } from '../../article/entities/article.entity';
import { User } from '../../user/entities/user.entity';

@Entity()
export class Comment {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  content: string;

  @ManyToOne(() => ArticleEntity, (article) => article.comments)
  article: ArticleEntity;

  @ManyToOne(() => User)
  user: User;
}