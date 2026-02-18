import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { Member } from "../../members/entities/member.entity";
import { Team } from "../../teams/entities/team.entity";

@Entity()
export class Club {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  name!: string;

  @Column({ unique: true })
  inviteCode!: string;

  @OneToMany(() => Member, (member) => member.club)
  members?: Member[];

  @OneToMany(() => Team, (team) => team.club)
  teams?: Team[];
}