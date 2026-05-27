import { Entity, Column, PrimaryGeneratedColumn, OneToMany } from 'typeorm';
import { article } from '../../article/entities/article.entity';

@Entity()
export class Category {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @OneToMany(() => article, (article) => article.category)
  articles: article[];
}