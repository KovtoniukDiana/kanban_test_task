'use client';

import { useEffect } from 'react';
import { useParams } from 'next/navigation';
import { useBoardStore } from '@/store/useBoardStore';
import KanbanBoard from '@/components/KanbanBoard';
import BoardHeader from '@/components/BoardHeader';

export default function BoardPage() {
  const { id } = useParams<{ id: string }>();
  const { board, loading, error, loadBoard } = useBoardStore();

  useEffect(() => {
    if (id) loadBoard(id);
  }, [id, loadBoard]);

  if (loading) return <p className="text-center mt-20">Loading...</p>;
  if (error) return <p className="text-center mt-20 text-error">{error}</p>;
  if (!board) return null;

  return (
    <main className="max-w-6xl mx-auto mt-10 px-4">
      <BoardHeader />
      <KanbanBoard />
    </main>
  );
}
