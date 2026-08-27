import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateCardDto } from './dto/create-card.dto';
import { UpdateCardDto } from './dto/update-card.dto';
import { ReorderCardsDto } from './dto/reorder-cards.dto';

@Injectable()
export class CardsService {
  constructor(private prisma: PrismaService) {}

  private async ensureCardBelongsToBoard(boardId: string, cardId: string) {
    const card = await this.prisma.card.findFirst({
      where: { id: cardId, boardId },
    });
    if (!card) {
      throw new NotFoundException(`Card "${cardId}" not found on board "${boardId}"`);
    }
    return card;
  }

  async create(boardId: string, dto: CreateCardDto) {
    const board = await this.prisma.board.findUnique({
      where: { id: boardId },
    });
    if (!board) throw new NotFoundException(`Board "${boardId}" not found`);

    const last = await this.prisma.card.findFirst({
      where: { boardId, status: dto.status },
      orderBy: { order: 'desc' },
    });

    return this.prisma.card.create({
      data: {
        ...dto,
        boardId,
        order: last ? last.order + 1 : 0,
      },
    });
  }

  async update(boardId: string, cardId: string, dto: UpdateCardDto) {
    await this.ensureCardBelongsToBoard(boardId, cardId);
    return this.prisma.card.update({ where: { id: cardId }, data: dto });
  }

  async remove(boardId: string, cardId: string) {
    await this.ensureCardBelongsToBoard(boardId, cardId);
    return this.prisma.card.delete({ where: { id: cardId } });
  }

  async reorder(boardId: string, dto: ReorderCardsDto) {
    const ids = dto.positions.map((p) => p.id);
    const existingCount = await this.prisma.card.count({
      where: { id: { in: ids }, boardId },
    });

    if (existingCount !== ids.length) {
      throw new NotFoundException('Some cards do not belong to this board');
    }

    await this.prisma.$transaction(
      dto.positions.map((p) =>
        this.prisma.card.update({
          where: { id: p.id },
          data: { status: p.status, order: p.order },
        }),
      ),
    );

    return this.prisma.card.findMany({
      where: { boardId },
      orderBy: { order: 'asc' },
    });
  }
}
