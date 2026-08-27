import { Test, TestingModule } from '@nestjs/testing';
import { NotFoundException } from '@nestjs/common';
import { CardsService } from './cards.service';
import { PrismaService } from '../prisma/prisma.service';

describe('CardsService', () => {
  let service: CardsService;
  let prisma: {
    card: {
      count: jest.Mock;
      findMany: jest.Mock;
      update: jest.Mock;
    };
    $transaction: jest.Mock;
  };

  beforeEach(async () => {
    prisma = {
      card: {
        count: jest.fn(),
        findMany: jest.fn(),
        update: jest.fn(),
      },
      $transaction: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [CardsService, { provide: PrismaService, useValue: prisma }],
    }).compile();

    service = module.get<CardsService>(CardsService);
  });

  describe('reorder', () => {
    const boardId = 'board-1';
    const dto = {
      positions: [
        { id: 'card-1', status: 'IN_PROGRESS' as const, order: 0 },
        { id: 'card-2', status: 'IN_PROGRESS' as const, order: 1 },
      ],
    };

    it('throws NotFoundException if some cards do not belong to the board', async () => {
      prisma.card.count.mockResolvedValue(1); // очікували 2, отримали 1

      await expect(service.reorder(boardId, dto)).rejects.toThrow(NotFoundException);
      expect(prisma.$transaction).not.toHaveBeenCalled();
    });

    it('updates all cards in a transaction and returns the new board state', async () => {
      prisma.card.count.mockResolvedValue(2);
      prisma.$transaction.mockResolvedValue(undefined);
      const updatedCards = [
        { id: 'card-1', status: 'IN_PROGRESS', order: 0 },
        { id: 'card-2', status: 'IN_PROGRESS', order: 1 },
      ];
      prisma.card.findMany.mockResolvedValue(updatedCards);

      const result = await service.reorder(boardId, dto);

      expect(prisma.card.count).toHaveBeenCalledWith({
        where: { id: { in: ['card-1', 'card-2'] }, boardId },
      });
      expect(prisma.$transaction).toHaveBeenCalledTimes(1);
      expect(prisma.card.findMany).toHaveBeenCalledWith({
        where: { boardId },
        orderBy: { order: 'asc' },
      });
      expect(result).toEqual(updatedCards);
    });
  });
});
