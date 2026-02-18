import {
  BadRequestException,
  ForbiddenException,
  Inject,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateTeamDto } from './dto/create-team.dto';
import { UpdateTeamDto } from './dto/update-team.dto';
import { Member } from '../members/entities/member.entity';
import { User } from '../users/entities/user.entity';
import { Team } from './entities/team.entity';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class TeamsService {
  constructor(
    @InjectRepository(Team)
    private readonly teamRepository: Repository<Team>,
    @InjectRepository(Member)
    private readonly memberRepository: Repository<Member>,
  ) {}
  async create(createTeamDto: CreateTeamDto, adminUser: User) {
    // 1. On récupère le club de l'admin
    const adminMember = await this.memberRepository.findOne({
      where: { user: { id: adminUser.id }, isAdmin: true },
      relations: ['club'],
    });

    if (!adminMember)
      throw new ForbiddenException('Seul un admin peut créer une équipe');

    // 2. On crée l'équipe liée à ce club
    const team = this.teamRepository.create({
      ...createTeamDto,
      club: adminMember.club,
    });

    return this.teamRepository.save(team);
  }

  async addMember(teamId: number, memberId: number, userId: number) {
    // 1. Récupérer l'équipe avec ses membres actuels et son club
    const team = await this.teamRepository.findOne({
      where: { id: teamId },
      relations: ['members', 'club'],
    });

    if (!team) throw new NotFoundException('Équipe introuvable');

    // 2. Vérifier que celui qui fait l'action est ADMIN du club de l'équipe
    const admin = await this.memberRepository.findOne({
      where: {
        user: { id: userId },
        club: { id: team.club.id },
        isAdmin: true,
      },
    });

    if (!admin)
      throw new ForbiddenException(
        'Seul un admin de ce club peut gérer les équipes',
      );

    // 3. Récupérer le membre à ajouter
    const memberToAdd = await this.memberRepository.findOne({
      where: { id: memberId },
      relations: ['club'],
    });

    if (!memberToAdd) throw new NotFoundException('Membre introuvable');
    if (memberToAdd.club.id !== team.club.id) {
      throw new BadRequestException("Ce joueur n'appartient pas à votre club");
    }

    if (!team.members) {
      team.members = [];
    }

    // 4. Ajouter le membre s'il n'est pas déjà dedans
    const isAlreadyInTeam = team.members.some((m) => m.id === memberId);
    if (!isAlreadyInTeam) {
      team.members.push(memberToAdd);
      return this.teamRepository.save(team);
    }

    return team;
  }

 async getMyTeams(memberId: number, currentUserId: number) {
  // 1. On récupère juste le profil et le club 
  const member = await this.memberRepository.findOne({
    where: { id: memberId },
    relations: ['club', 'user'],
  });

  if (!member) throw new NotFoundException('Membre introuvable');

  if (member.user.id !== currentUserId) {
    throw new ForbiddenException("Vous n'avez pas accès à ce profil");
  }

  // 2. Si Admin : toutes les équipes du club
  if (member.isAdmin) {
    return this.teamRepository.find({ 
      where: { club: { id: member.club.id } } 
    });
  }

  // 3. Si non-admin : seulement ses équipes
  return this.teamRepository.find({
    where: { 
      members: { id: memberId } 
    },
  });
}

  findAll() {
    return `This action returns all teams`;
  }

  findOne(id: number) {
    return `This action returns a #${id} team`;
  }

  update(id: number, updateTeamDto: UpdateTeamDto) {
    return `This action updates a #${id} team`;
  }

  remove(id: number) {
    return `This action removes a #${id} team`;
  }
}
