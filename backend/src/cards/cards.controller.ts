import { Controller, Post, Patch, Delete, Body, Param } from '@nestjs/common';
import { CardsService } from './cards.service';
import { CreateCardDto } from './dto/create-card.dto';
import { UpdateCardDto } from './dto/update-card.dto';
import { ReorderCardsDto } from './dto/reorder-cards.dto';

@Controller('boards/:boardId/cards')
export class CardsController {
  constructor(private readonly cardsService: CardsService) {}

  @Post()
  create(@Param('boardId') boardId: string, @Body() dto: CreateCardDto) {
    return this.cardsService.create(boardId, dto);
  }

  @Patch('reorder')
  reorder(@Param('boardId') boardId: string, @Body() dto: ReorderCardsDto) {
    return this.cardsService.reorder(boardId, dto);
  }

  @Patch(':cardId')
  update(
    @Param('boardId') boardId: string,
    @Param('cardId') cardId: string,
    @Body() dto: UpdateCardDto,
  ) {
    return this.cardsService.update(boardId, cardId, dto);
  }

  @Delete(':cardId')
  remove(@Param('boardId') boardId: string, @Param('cardId') cardId: string) {
    return this.cardsService.remove(boardId, cardId);
  }
}
