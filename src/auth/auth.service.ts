import { Injectable, UnauthorizedException } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
  ) {}

  async login(email: string, pass: string) {
    // 1. Chercher l'utilisateur
    const user = await this.usersService.findOneByEmail(email);

    // 2. Comparer les mots de passe
    if (user && (await bcrypt.compare(pass, user.password))) {
      const payload = { sub: user.id, email: user.email };

      // On génère les deux tokens avec des secrets ou des durées différentes
      // Note : signAsync peut prendre un objet d'options en 2ème argument
      const [accessToken, refreshToken] = await Promise.all([
        this.jwtService.signAsync(payload, {
          expiresIn: '1h',
          secret: process.env.JWT_ACCESS_SECRET,
        }),
        this.jwtService.signAsync(payload, {
          expiresIn: '7d',
          secret: process.env.JWT_REFRESH_SECRET,
        }),
      ]);

      return {
        access_token: accessToken,
        refresh_token: refreshToken,
        user: { id: user.id, email: user.email, firstName: user.firstName },
      };
    }

    // 3. Si erreur
    throw new UnauthorizedException('Identifiants invalides');
  }

  async refresh(refreshToken: string) {
    try {
      const payload = this.jwtService.verify(refreshToken, {
        secret: process.env.JWT_REFRESH_SECRET,
      });
      // On génère un nouvel access_token
      const newPayload = { email: payload.email, sub: payload.sub };
      return {
        access_token: this.jwtService.sign(newPayload, {
          expiresIn: '1h',
          secret: process.env.JWT_ACCESS_SECRET,
        }),
      };
    } catch (e) {
      throw new UnauthorizedException('Refresh token invalide ou expiré');
    }
  }
}
