import { create } from 'zustand';
import { Board, CardStatus } from '@/types';
import * as api from '@/lib/api';

interface BoardState {
  board: Board | null;
  loading: boolean;
  error: string | null;

  loadBoard: (id: string) => Promise<void>;
  clearBoard: () => void;

  renameBoard: (name: string) => Promise<void>;
  deleteBoard: () => Promise<void>;

  addCard: (title: string, description: string, status: CardStatus) => Promise<void>;
  editCard: (cardId: string, data: { title?: string; description?: string }) => Promise<void>;
  removeCard: (cardId: string) => Promise<void>;

  moveCard: (
    cardId: string,
    fromStatus: CardStatus,
    toStatus: CardStatus,
    newIndex: number,
  ) => Promise<void>;
}

export const useBoardStore = create<BoardState>((set, get) => ({
  board: null,
  loading: false,
  error: null,

  loadBoard: async (id: string) => {
    set({ loading: true, error: null });
    try {
      const board = await api.getBoard(id);
      set({ board, loading: false });
    } catch {
      set({ error: 'Board not found', loading: false, board: null });
    }
  },

  clearBoard: () => set({ board: null, error: null }),

  addCard: async (title, description, status) => {
    const board = get().board;
    if (!board) return;
    const newCard = await api.createCard(board.id, { title, description, status });
    set({ board: { ...board, cards: [...board.cards, newCard] } });
  },

  renameBoard: async (name: string) => {
    const board = get().board;
    if (!board) return;
    const updated = await api.updateBoard(board.id, name);
    set({ board: { ...board, name: updated.name } });
  },

  deleteBoard: async () => {
    const board = get().board;
    if (!board) return;
    await api.deleteBoard(board.id);
    set({ board: null });
  },

  editCard: async (cardId, data) => {
    const board = get().board;
    if (!board) return;
    const updated = await api.updateCard(board.id, cardId, data);
    set({
      board: {
        ...board,
        cards: board.cards.map((c) => (c.id === cardId ? updated : c)),
      },
    });
  },

  removeCard: async (cardId) => {
    const board = get().board;
    if (!board) return;
    await api.deleteCard(board.id, cardId);
    set({ board: { ...board, cards: board.cards.filter((c) => c.id !== cardId) } });
  },

  moveCard: async (cardId, fromStatus, toStatus, newIndex) => {
    const board = get().board;
    if (!board) return;

    const cardsInTarget = board.cards
      .filter((c) => c.status === toStatus && c.id !== cardId)
      .sort((a, b) => a.order - b.order);

    cardsInTarget.splice(newIndex, 0, {
      ...board.cards.find((c) => c.id === cardId)!,
      status: toStatus,
    });

    const reordered = cardsInTarget.map((c, index) => ({ ...c, order: index }));

    const otherCards = board.cards.filter((c) => c.status !== toStatus && c.id !== cardId);

    const newCards = [...otherCards, ...reordered];

    set({ board: { ...board, cards: newCards } });

    const positions = reordered.map((c) => ({ id: c.id, status: c.status, order: c.order }));

    try {
      await api.reorderCards(board.id, positions);
    } catch {
      get().loadBoard(board.id);
    }
  },
}));
