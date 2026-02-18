import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, MinLength } from 'class-validator';

export class CreateClubDto {
  @ApiProperty({ 
    example: 'Olympique de Marseille', 
    description: 'Le nom officiel du club' 
  })
  @IsString()
  @IsNotEmpty()
  @MinLength(3)
  name!: string;
}