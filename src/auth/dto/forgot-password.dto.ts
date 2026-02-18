import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, IsString, MinLength } from 'class-validator';

export class ForgotPasswordDto {
  @ApiProperty({ example: 'user@example.com', description: "L'adresse email de l'utilisateur" })
  @IsEmail()
  @IsNotEmpty()
  email!: string;
}

export class ResetPasswordDto {
  @ApiProperty({ example: 'un-token-uuid-ici' })
  @IsString()
  @IsNotEmpty()
  token!: string;

  @ApiProperty({ example: 'nouveauPassword123!', minLength: 8 })
  @IsString()
  @MinLength(8)
  password!: string;
}