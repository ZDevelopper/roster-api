import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, OneToMany, OneToOne } from 'typeorm';
import { Exclude } from 'class-transformer';
import { Member } from '../../members/entities/member.entity';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ nullable: true })
  profilePicture!: string; // Stocke l'URL ou le chemin du fichier

  @Column()
  firstName!: string;

  @Column()
  lastName!: string;

  @Column({ unique: true })
  email!: string;

  @Column({ type: 'date' })
  birthDate!: string;

  @Column()
  @Exclude()
  password!: string;

  @Column({ nullable: true })
  phone!: string;

  @Column({ nullable: true })
  address!: string;

  @Column({ nullable: true })
  city!: string;

  @Column({ nullable: true })
  zipCode!: string;

  @Column({ nullable: true })
  @Exclude()
  resetToken?: string;

  @Column({ type: 'timestamp', nullable: true })
  resetTokenExpires?: Date;

  @CreateDateColumn()
  createdAt!: Date;

  @OneToOne(() => Member, (member) => member.user)
  membership!: Member[];
}