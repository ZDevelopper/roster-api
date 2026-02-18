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
  UnauthorizedException,
  ParseIntPipe,
} from '@nestjs/common';
import { TeamsService } from './teams.service';
import { CreateTeamDto } from './dto/create-team.dto';
import { UpdateTeamDto } from './dto/update-team.dto';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { AddMemberDto } from './dto/add-member.dto';
import { Team } from './entities/team.entity';

@ApiTags('Teams')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('teams')
export class TeamsController {
  constructor(private readonly teamsService: TeamsService) {}

  @Post()
  @ApiOperation({ summary: 'Créer une nouvelle équipe dans mon club' })
  @ApiResponse({
    status: 201,
    description: "L'équipe a été créée avec succès.",
  })
  @ApiResponse({
    status: 403,
    description: "Interdit : Vous n'êtes pas Admin du club.",
  })
  async create(@Body() createTeamDto: CreateTeamDto, @Req() req) {
    // On passe l'ID de l'utilisateur connecté au service
    return this.teamsService.create(createTeamDto, req.user.id);
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @Patch(':id/members')
  @ApiOperation({ summary: 'Ajouter un joueur à une équipe' })
  @ApiResponse({ status: 200, description: 'Joueur ajouté avec succès' })
  async addMember(
    @Param('id') teamId: number,
    @Body() addMemberDto: AddMemberDto,
    @Req() req,
  ) {
    return this.teamsService.addMember(
      teamId,
      addMemberDto.memberId,
      req.user.id,
    );
  }

  @ApiOperation({
    summary: 'Obtenir les équipes rattachées au membre connecté',
  })
  @ApiResponse({
    status: 200,
    description: 'Liste des équipes récupérée avec succès',
    type: [Team],
  })
  @Get('my-teams/:memberId')
  async getMyTeams(@Param('memberId', ParseIntPipe) memberId: number, @Req() req) {
    return this.teamsService.getMyTeams(memberId, req.user.id);
  }

  @Get()
  findAll() {
    return this.teamsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.teamsService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateTeamDto: UpdateTeamDto) {
    return this.teamsService.update(+id, updateTeamDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.teamsService.remove(+id);
  }
}
