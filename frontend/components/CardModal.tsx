'use client';

import { useState } from 'react';
import { useBoardStore } from '@/store/useBoardStore';
import { Card, CardStatus } from '@/types';

type ModalState = { mode: 'create'; status: CardStatus } | { mode: 'edit'; card: Card };

interface Props {
  state: ModalState;
  onClose: () => void;
}

export default function CardModal({ state, onClose }: Props) {
  const { addCard, editCard } = useBoardStore();
  const [title, setTitle] = useState(state.mode === 'edit' ? state.card.title : '');
  const [description, setDescription] = useState(
    state.mode === 'edit' ? state.card.description || '' : '',
  );
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    if (!title.trim()) return;
    setSaving(true);
    try {
      if (state.mode === 'create') {
        await addCard(title.trim(), description.trim(), state.status);
      } else {
        await editCard(state.card.id, { title: title.trim(), description: description.trim() });
      }
      onClose();
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-rose-800/40 flex items-center justify-center z-50 px-4">
      <div className="bg-white rounded-lg p-6 w-full max-w-md">
        <h2 className="font-display text-xl font-semibold text-rose-800 mb-4">
          {state.mode === 'create' ? 'New card' : 'Edit card'}
        </h2>

        <label className="block text-sm font-medium text-rose-800 mb-1">Title</label>
        <input
          className="w-full rounded-md border border-rose-200 px-3 py-2 mb-4 focus:outline-none focus:ring-2 focus:ring-rose-600"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          autoFocus
        />

        <label className="block text-sm font-medium text-rose-800 mb-1">Description</label>
        <textarea
          className="w-full rounded-md border border-rose-200 px-3 py-2 mb-6 focus:outline-none focus:ring-2 focus:ring-rose-600"
          rows={3}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <div className="flex justify-end gap-2">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-md border border-rose-200 text-rose-800 hover:bg-rose-50"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            disabled={saving || !title.trim()}
            className="px-4 py-2 rounded-md bg-rose-600 text-white hover:bg-rose-800 disabled:opacity-50"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}
