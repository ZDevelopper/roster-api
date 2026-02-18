import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, ManyToMany } from 'typeorm';
import { Club } from '../../clubs/entities/club.entity';
import { Category } from '../../common/enums/category.enum';
import { Member } from '../../members/entities/member.entity';

@Entity()
export class Team {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  name!: string;

  @Column({ type: 'enum', enum: Category })
  category!: Category;

  @ManyToOne(() => Club, (club) => club.teams)
  club!: Club;

  @ManyToMany(() => Member, (member) => member.teams)
  members?: Member[];
}
