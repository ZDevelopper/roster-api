import { Module } from '@nestjs/common';
import { ClubsService } from './clubs.service';
import { ClubsController } from './clubs.controller';
import { TypeOrmModule } from '@nestjs/typeorm/dist/typeorm.module';
import { Member } from '../members/entities/member.entity';
import { Club } from './entities/club.entity';
import { AuthModule } from '../auth/auth.module';

@Module({
  imports: [TypeOrmModule.forFeature([Club, Member]), AuthModule],
  controllers: [ClubsController],
  providers: [ClubsService],
})
export class ClubsModule {}
