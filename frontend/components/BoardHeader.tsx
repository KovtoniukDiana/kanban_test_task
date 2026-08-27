'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useBoardStore } from '@/store/useBoardStore';

export default function BoardHeader() {
  const router = useRouter();
  const { board, renameBoard, deleteBoard } = useBoardStore();
  const [editing, setEditing] = useState(false);
  const [value, setValue] = useState(board?.name || '');

  if (!board) return null;

  const startEditing = () => {
    setValue(board.name);
    setEditing(true);
  };

  const save = async () => {
    const trimmed = value.trim();
    setEditing(false);
    if (trimmed && trimmed !== board.name) {
      await renameBoard(trimmed);
    }
  };

  const handleDelete = async () => {
    const confirmed = window.confirm('Delete this board? This cannot be undone.');
    if (!confirmed) return;
    await deleteBoard();
    router.push('/');
  };

  return (
    <div className="flex items-center justify-between mb-8 gap-4">
      {editing ? (
        <input
          className="font-display text-2xl font-semibold text-rose-800 border-b-2 border-rose-600 bg-transparent focus:outline-none"
          value={value}
          autoFocus
          onChange={(e) => setValue(e.target.value)}
          onBlur={save}
          onKeyDown={(e) => {
            if (e.key === 'Enter') save();
            if (e.key === 'Escape') setEditing(false);
          }}
        />
      ) : (
        <h1
          className="font-display text-2xl font-semibold text-rose-800 cursor-pointer hover:text-rose-600"
          onClick={startEditing}
          title="Click to rename"
        >
          {board.name}
        </h1>
      )}

      <button onClick={handleDelete} className="text-sm text-rose-600 hover:text-error shrink-0">
        Delete board
      </button>
    </div>
  );
}
