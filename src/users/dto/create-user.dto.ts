import { ApiProperty } from '@nestjs/swagger';
import {
  IsEmail,
  IsString,
  MinLength,
  IsOptional,
  IsDateString,
} from 'class-validator';

export class CreateUserDto {
  @ApiProperty({ example: 'jean.dupont@email.com' })
  @IsEmail({}, { message: 'Email invalide' })
  email!: string;

  @ApiProperty({ example: 'MotDePasse123!', minLength: 8 })
  @IsString()
  @MinLength(8, { message: 'Le mot de passe doit faire au moins 8 caractères' })
  password!: string;

  @ApiProperty({ example: 'Jean' })
  @IsString()
  firstName!: string;

  @ApiProperty({ example: 'Dupont' })
  @IsString()
  lastName!: string;

  @ApiProperty({ example: '1990-01-01' })
  @IsDateString()
  birthDate!: string;

  @ApiProperty({ example: '06 12 34 56 78' })
  @IsOptional()
  @IsString()
  phone!: string;

  @ApiProperty({ example: 'Rue de la Paix' })
  @IsOptional()
  @IsString()
  address!: string;

  @ApiProperty({ example: 'Paris' })
  @IsOptional()
  @IsString()
  city!: string;

  @ApiProperty({ example: '75000' })
  @IsOptional()
  @IsString()
  zipCode!: string;
}
