import {
  BadRequestException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateClubDto } from './dto/create-club.dto';
import { UpdateClubDto } from './dto/update-club.dto';
import { Member } from '../members/entities/member.entity';
import { User } from '../users/entities/user.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Club } from './entities/club.entity';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class ClubsService {
  constructor(
    @InjectRepository(Club)
    private readonly clubRepository: Repository<Club>,
    @InjectRepository(Member)
    private readonly memberRepository: Repository<Member>,
  ) {}
  async create(createClubDto: CreateClubDto, user: User) {

    this.checkUserAvailability(user.id);
    const inviteCode = uuidv4().substring(0, 6).toUpperCase();

    // 1. Créer le club
    const newClub = this.clubRepository.create({
      ...createClubDto,
      inviteCode: inviteCode,
    });
    const savedClub = await this.clubRepository.save(newClub);

    // 2. Assigner l'utilisateur comme DIRIGEANT
    const membership = this.memberRepository.create({
      user: user,
      club: savedClub,
      isAdmin: true,
    });
    await this.memberRepository.save(membership);

    return savedClub;
  }

  findAll() {
    return this.clubRepository.find();
  }

  findOne(id: number) {
    return this.clubRepository.findOne({ where: { id } });
  }

  update(id: number, updateClubDto: UpdateClubDto) {
    return `This action updates a #${id} club`;
  }

  remove(id: number) {
    return this.clubRepository.delete({ id });
  }

  async joinByCode(inviteCode: string, user: User) {
    this.checkUserAvailability(user.id);
    // 1. Trouver le club via le code
    const club = await this.clubRepository.findOne({ where: { inviteCode } });
    if (!club) {
      throw new NotFoundException('Code de club invalide');
    }

    // 2. Vérifier si l'utilisateur est déjà membre
    const existingMember = await this.memberRepository.findOne({
      where: { user: { id: user.id }, club: { id: club.id } },
    });
    if (existingMember) {
      throw new BadRequestException('Vous êtes déjà membre de ce club');
    }

    // 3. Créer le lien avec le rôle JOUEUR
    const member = this.memberRepository.create({
      user: user,
      club: club
    });

    return this.memberRepository.save(member);
  }

  async promoteToDirigeant(
    clubId: number,
    targetUserId: number,
    requesterId: number,
  ) {
    // 1. Vérifier que celui qui fait la demande est bien dirigeant de CE club
    const requester = await this.memberRepository.findOne({
      where: {
        club: { id: clubId },
        user: { id: requesterId },
        isAdmin: true,
      },
    });

    if (!requester) {
      throw new ForbiddenException(
        'Seul un dirigeant peut nommer un autre dirigeant.',
      );
    }

    // 2. Trouver le membre à promouvoir
    const memberToPromote = await this.memberRepository.findOne({
      where: { club: { id: clubId }, user: { id: targetUserId } },
    });

    if (!memberToPromote) {
      throw new NotFoundException("Cet utilisateur n'est pas membre du club.");
    }

    // 3. Update le rôle
    memberToPromote.isAdmin = true;
    return this.memberRepository.save(memberToPromote);
  }

  async checkUserAvailability(userId: number) {
    const existingMember = await this.memberRepository.findOne({
      where: { user: { id: userId } },
    });

    if (existingMember) {
      throw new BadRequestException(
        "Vous faites déjà partie d'un club. Quittez-le pour en rejoindre un autre.",
      );
    }
  }
}
