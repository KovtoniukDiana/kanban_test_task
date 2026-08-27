export type CardStatus = 'TODO' | 'IN_PROGRESS' | 'DONE';

export interface Card {
  id: string;
  boardId: string;
  title: string;
  description: string | null;
  status: CardStatus;
  order: number;
}

export interface Board {
  id: string;
  name: string;
  cards: Card[];
}
