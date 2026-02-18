import { ApiProperty } from '@nestjs/swagger';
import { IsEnum, IsNotEmpty, IsString, MinLength } from 'class-validator';
import { Category } from '../../common/enums/category.enum';

export class CreateTeamDto {
  @ApiProperty({ 
    example: 'Équipe A', 
    description: 'Le nom de l\'équipe (ex: Équipe 1, Équipe réserve...)' 
  })
  @IsString()
  @IsNotEmpty()
  @MinLength(3)
  name!: string;

  @ApiProperty({ 
    enum: Category, 
    description: 'La catégorie d\'âge de l\'équipe' 
  })
  @IsEnum(Category)
  @IsNotEmpty()
  category!: Category;
}