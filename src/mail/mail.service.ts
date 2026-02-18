import { MailerService } from '@nestjs-modules/mailer';
import { Injectable } from '@nestjs/common';

@Injectable()
export class MailService {
  // On injecte le MailerService qui vient du module qu'on a configuré
  constructor(private mailerService: MailerService) {}

  async sendPasswordResetEmail(email: string, token: string) {
    // On définit l'URL qui sera envoyée dans le mail
    // En prod, ce sera l'URL de ton Front-end (ex: https://mon-app.com/reset-password)
    const url = `http://localhost:3000/reset-password?token=${token}`;

    await this.mailerService.sendMail({
      to: email,
      subject: 'Réinitialisation de votre mot de passe - Roster App',
      //template: './forgot-password', // Si tu utilises des templates, sinon utilise 'html'
      html: `
        <div style="font-family: Arial, sans-serif; line-height: 1.6;">
          <h2>Réinitialisation de mot de passe</h2>
          <p>Bonjour,</p>
          <p>Vous avez demandé à réinitialiser votre mot de passe pour votre compte Roster.</p>
          <p>Cliquez sur le bouton ci-dessous pour choisir un nouveau mot de passe :</p>
          <a href="${url}" style="display: inline-block; padding: 10px 20px; background-color: #007bff; color: white; text-decoration: none; border-radius: 5px;">Réinitialiser mon mot de passe</a>
          <p>Ce lien est valide pendant 1 heure.</p>
          <p>Si vous n'avez pas demandé cette modification, vous pouvez ignorer cet e-mail.</p>
        </div>
      `,
    });
  }
}