import { Type } from 'class-transformer';
import { ValidateNested, IsArray, IsString, IsInt, IsEnum, Min } from 'class-validator';
import { CardStatus } from '@prisma/client';

class CardPositionDto {
  @IsString()
  id!: string;

  @IsEnum(CardStatus)
  status!: CardStatus;

  @IsInt()
  @Min(0)
  order!: number;
}

export class ReorderCardsDto {
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CardPositionDto)
  positions!: CardPositionDto[];
}
