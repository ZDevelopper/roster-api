import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, MinLength } from 'class-validator';

export class LoginDto {
  @ApiProperty({ example: 'user@example.com', description: "L'adresse email de l'utilisateur" })
  @IsEmail()
  email!: string;

  @ApiProperty({ example: 'password123', description: 'Le mot de passe' })
  @IsNotEmpty()
  @MinLength(6)
  password!: string;
}