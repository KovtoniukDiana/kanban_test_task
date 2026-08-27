'use client';

import { useState } from 'react';
import { DragDropContext, DropResult } from '@hello-pangea/dnd';
import { useBoardStore } from '@/store/useBoardStore';
import { Card, CardStatus } from '@/types';
import Column from './Column';
import CardModal from './CardModal';

const COLUMNS: { status: CardStatus; title: string }[] = [
  { status: 'TODO', title: 'To Do' },
  { status: 'IN_PROGRESS', title: 'In Progress' },
  { status: 'DONE', title: 'Done' },
];

type ModalState = { mode: 'create'; status: CardStatus } | { mode: 'edit'; card: Card } | null;

export default function KanbanBoard() {
  const { board, moveCard, removeCard } = useBoardStore();
  const [modalState, setModalState] = useState<ModalState>(null);

  if (!board) return null;

  const handleDragEnd = (result: DropResult) => {
    const { source, destination, draggableId } = result;
    if (!destination) return;
    if (source.droppableId === destination.droppableId && source.index === destination.index) {
      return;
    }

    moveCard(
      draggableId,
      source.droppableId as CardStatus,
      destination.droppableId as CardStatus,
      destination.index,
    );
  };

  return (
    <>
      <DragDropContext onDragEnd={handleDragEnd}>
        <div className="flex gap-6 overflow-x-auto pb-4">
          {COLUMNS.map(({ status, title }) => (
            <Column
              key={status}
              status={status}
              title={title}
              cards={board.cards.filter((c) => c.status === status)}
              onAddCard={(s) => setModalState({ mode: 'create', status: s })}
              onEditCard={(card) => setModalState({ mode: 'edit', card })}
              onDeleteCard={removeCard}
            />
          ))}
        </div>
      </DragDropContext>

      {modalState && <CardModal state={modalState} onClose={() => setModalState(null)} />}
    </>
  );
}
