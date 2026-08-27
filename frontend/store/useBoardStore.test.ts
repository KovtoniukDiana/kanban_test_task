import { describe, it, expect, vi, beforeEach } from 'vitest';
import { useBoardStore } from './useBoardStore';
import * as api from '@/lib/api';

vi.mock('@/lib/api');

describe('useBoardStore', () => {
  beforeEach(() => {
    useBoardStore.setState({ board: null, loading: false, error: null });
    vi.clearAllMocks();
  });

  it('loads a board successfully', async () => {
    const mockBoard = {
      id: 'board-1',
      name: 'Test board',
      cards: [],
    };
    vi.mocked(api.getBoard).mockResolvedValue(mockBoard);

    await useBoardStore.getState().loadBoard('board-1');

    expect(useBoardStore.getState().board).toEqual(mockBoard);
    expect(useBoardStore.getState().error).toBeNull();
  });

  it('sets an error when the board is not found', async () => {
    vi.mocked(api.getBoard).mockRejectedValue(new Error('Not found'));

    await useBoardStore.getState().loadBoard('missing-id');

    expect(useBoardStore.getState().board).toBeNull();
    expect(useBoardStore.getState().error).toBe('Board not found');
  });

  it('adds a card to the board', async () => {
    useBoardStore.setState({
      board: { id: 'board-1', name: 'Test board', cards: [] },
    });
    const newCard = {
      id: 'card-1',
      boardId: 'board-1',
      title: 'New task',
      description: '',
      status: 'TODO' as const,
      order: 0,
    };
    vi.mocked(api.createCard).mockResolvedValue(newCard);

    await useBoardStore.getState().addCard('New task', '', 'TODO');

    expect(useBoardStore.getState().board?.cards).toContainEqual(newCard);
  });

  it('removes a card from the board', async () => {
    const existingCard = {
      id: 'card-1',
      boardId: 'board-1',
      title: 'Old task',
      description: '',
      status: 'TODO' as const,
      order: 0,
    };
    useBoardStore.setState({
      board: { id: 'board-1', name: 'Test board', cards: [existingCard] },
    });
    vi.mocked(api.deleteCard).mockResolvedValue(undefined);

    await useBoardStore.getState().removeCard('card-1');

    expect(useBoardStore.getState().board?.cards).toHaveLength(0);
  });
});