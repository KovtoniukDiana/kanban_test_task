'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import * as api from '@/lib/api';

export default function HomePage() {
  const router = useRouter();
  const [boardId, setBoardId] = useState('');
  const [newBoardName, setNewBoardName] = useState('');
  const [error, setError] = useState('');

  const handleLoad = () => {
    if (!boardId.trim()) return;
    router.push(`/board/${boardId.trim()}`);
  };

  const handleCreate = async () => {
    if (!newBoardName.trim()) return;
    try {
      const board = await api.createBoard(newBoardName.trim());
      router.push(`/board/${board.id}`);
    } catch {
      setError('Could not create the board. Try again.');
    }
  };

  return (
    <main className="max-w-xl mx-auto mt-24 px-4">
      <h1 className="font-display text-4xl font-semibold text-rose-600 mb-10">Task Boards</h1>

      <div className="mb-10">
        <label className="block mb-2 text-sm font-medium text-rose-800">Enter a board ID</label>
        <div className="flex gap-2">
          <input
            className="flex-1 rounded-md border border-rose-200 bg-white px-4 py-2.5 text-rose-800 placeholder-rose-200 focus:outline-none focus:ring-2 focus:ring-rose-600"
            placeholder="Enter a board ID here..."
            value={boardId}
            onChange={(e) => setBoardId(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleLoad()}
          />
          <button
            className="rounded-md bg-rose-600 px-6 py-2.5 font-medium text-white hover:bg-rose-800 transition-colors"
            onClick={handleLoad}
          >
            Load
          </button>
        </div>
      </div>

      <div className="relative pt-8">
        <span className="absolute top-0 left-0 text-xs uppercase tracking-wide text-rose-200">
          or
        </span>
        <label className="block mb-2 text-sm font-medium text-rose-800">Create a new board</label>
        <div className="flex gap-2">
          <input
            className="flex-1 rounded-md border border-rose-200 bg-white px-4 py-2.5 text-rose-800 placeholder-rose-200 focus:outline-none focus:ring-2 focus:ring-rose-600"
            placeholder="Board name..."
            value={newBoardName}
            onChange={(e) => setNewBoardName(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleCreate()}
          />
          <button
            className="rounded-md border border-rose-600 px-6 py-2.5 font-medium text-rose-600 hover:bg-rose-600 hover:text-white transition-colors"
            onClick={handleCreate}
          >
            Create
          </button>
        </div>
      </div>

      {error && <p className="text-error mt-4 text-sm">{error}</p>}
    </main>
  );
}
