import { ApiProperty } from '@nestjs/swagger';
import { IsNumber, IsNotEmpty } from 'class-validator';

export class AddMemberDto {
  @ApiProperty({ example: 3, description: "L'ID du membre à ajouter à l'équipe" })
  @IsNumber()
  @IsNotEmpty()
  memberId!: number;
}