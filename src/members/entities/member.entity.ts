import {
  Entity,
  PrimaryGeneratedColumn,
  ManyToOne,
  Column,
  OneToOne,
  JoinColumn,
  JoinTable,
  ManyToMany,
} from 'typeorm';
import { Club } from '../../clubs/entities/club.entity';
import { User } from '../../users/entities/user.entity';
import { Category } from '../../common/enums/category.enum';
import { Team } from '../../teams/entities/team.entity';

@Entity()
export class Member {
  @PrimaryGeneratedColumn()
  id!: number;

  @OneToOne(() => User, (user) => user.membership)
  @JoinColumn()
  user!: User;

  @ManyToOne(() => Club, (club) => club.members)
  club!: Club;

  @Column({ default: false })
  isAdmin!: boolean;

  @Column({ type: 'enum', enum: Category, nullable: true })
  playerCategory!: Category;

  @ManyToMany(() => Team, (team) => team.members)
  @JoinTable() // Cette ligne crée la table de liaison "member_teams_team"
  teams?: Team[];
}
