import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Req,
  UseGuards,
} from '@nestjs/common';
import { ClubsService } from './clubs.service';
import { CreateClubDto } from './dto/create-club.dto';
import { UpdateClubDto } from './dto/update-club.dto';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiParam,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@ApiTags('Clubs')
@ApiBearerAuth()
@Controller('clubs')
export class ClubsController {
  constructor(private readonly clubsService: ClubsService) {}

  @ApiOperation({ summary: 'Créer un club' })
  @ApiResponse({ status: 201, description: 'Club créé' })
  @UseGuards(JwtAuthGuard)
  @Post()
  async create(@Body() createClubDto: CreateClubDto, @Req() req) {
    // req.user est rempli automatiquement par le JwtStrategy que nous avons fait plus tôt
    return this.clubsService.create(createClubDto, req.user);
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @Post('join')
  @ApiOperation({ summary: "Rejoindre un club via son code d'invitation" })
  @ApiParam({ name: 'inviteCode', type: String })
  async join(@Body('inviteCode') inviteCode: string, @Req() req) {
    return this.clubsService.joinByCode(inviteCode, req.user);
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @Patch(':id/promote/:userId')
  @ApiOperation({ summary: 'Promouvoir un membre au rang de dirigeant' })
  async promote(
    @Param('id') clubId: number,
    @Param('userId') targetUserId: number,
    @Req() req,
  ) {
    return this.clubsService.promoteToDirigeant(
      clubId,
      targetUserId,
      req.user.id,
    );
  }

  @Get()
  findAll() {
    return this.clubsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.clubsService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateClubDto: UpdateClubDto) {
    return this.clubsService.update(+id, updateClubDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.clubsService.remove(+id);
  }
}
