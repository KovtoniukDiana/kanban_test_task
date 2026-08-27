import { Board, Card } from '@/types';

const BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });

  if (!res.ok) {
    const body = await res.json().catch(() => null);
    throw new Error(body?.message || `Request failed: ${res.status}`);
  }

  const text = await res.text();
  return text ? JSON.parse(text) : (undefined as T);
}

export const createBoard = (name: string) =>
  request<Board>('/boards', { method: 'POST', body: JSON.stringify({ name }) });

export const getBoard = (id: string) => request<Board>(`/boards/${id}`);

export const updateBoard = (id: string, name: string) =>
  request<Board>(`/boards/${id}`, { method: 'PATCH', body: JSON.stringify({ name }) });

export const deleteBoard = (id: string) => request<void>(`/boards/${id}`, { method: 'DELETE' });

export const createCard = (
  boardId: string,
  data: { title: string; description?: string; status: string },
) =>
  request<Card>(`/boards/${boardId}/cards`, {
    method: 'POST',
    body: JSON.stringify(data),
  });

export const updateCard = (
  boardId: string,
  cardId: string,
  data: Partial<{ title: string; description: string; status: string }>,
) =>
  request<Card>(`/boards/${boardId}/cards/${cardId}`, {
    method: 'PATCH',
    body: JSON.stringify(data),
  });

export const deleteCard = (boardId: string, cardId: string) =>
  request<void>(`/boards/${boardId}/cards/${cardId}`, { method: 'DELETE' });

export const reorderCards = (
  boardId: string,
  positions: { id: string; status: string; order: number }[],
) =>
  request<Card[]>(`/boards/${boardId}/cards/reorder`, {
    method: 'PATCH',
    body: JSON.stringify({ positions }),
  });
