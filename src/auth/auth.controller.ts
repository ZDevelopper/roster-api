import {
  Controller,
  Post,
  Body,
  HttpCode,
  HttpStatus,
  Get,
  UseGuards,
  Req,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import {
  ApiOperation,
  ApiResponse,
  ApiTags,
  ApiBearerAuth,
  ApiParam,
} from '@nestjs/swagger';
import { UsersService } from '../users/users.service';
import { ForgotPasswordDto, ResetPasswordDto } from './dto/forgot-password.dto';
import { LoginDto } from './dto/login.dto';
import { JwtAuthGuard } from './guards/jwt-auth.guard';

@ApiTags('Authentication')
@Controller('auth')
export class AuthController {
  constructor(
    private authService: AuthService,
    private usersService: UsersService,
  ) {}

  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Login' })
  @ApiResponse({ status: 200, description: 'Login successful, return JWT' })
  @Post('login')
  signIn(@Body() signInDto: LoginDto) {
    return this.authService.login(signInDto.email, signInDto.password);
  }

  @Post('forgot-password')
  @ApiOperation({ summary: "Demande de réinitialisation (envoi d'email)" })
  async forgotPassword(@Body() forgotPasswordDto: ForgotPasswordDto) {
    const token = await this.usersService.createForgotPasswordToken(
      forgotPasswordDto.email,
    );

    // TEMPORAIRE : On log le lien dans la console pour tester avant d'avoir Nodemailer
    if (token) {
      console.log(
        `Lien de reset : http://localhost:3000/reset-password?token=${token}`,
      );
    }

    return {
      message: "Si l'email existe, un lien de récupération a été envoyé.",
    };
  }

  @Post('reset-password')
  @ApiOperation({ summary: 'Changement effectif du mot de passe' })
  async resetPassword(@Body() resetPasswordDto: ResetPasswordDto) {
    await this.usersService.resetPassword(
      resetPasswordDto.token,
      resetPasswordDto.password,
    );
    return { message: 'Mot de passe mis à jour avec succès' };
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @Get('me')
  @ApiOperation({ summary: 'Récupérer mon profil, mon rôle et mon club' })
  async getMe(@Req() req) {
    // req.user est rempli par Passport (JwtStrategy)
    return this.usersService.findMe(req.user.id);
  }

  @Post('refresh')
  @ApiOperation({ summary: "Renouveler l'access token via le refresh token" })
  @HttpCode(HttpStatus.OK)
  @ApiParam({ name: 'refreshToken', type: 'string' })
  @ApiResponse({ status: 200, description: 'Renew access token' })
  async refresh(@Body('refreshToken') refreshToken: string) {
    return this.authService.refresh(refreshToken);
  }
}
