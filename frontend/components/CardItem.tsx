'use client';

import { Draggable } from '@hello-pangea/dnd';
import { Card } from '@/types';

interface Props {
  card: Card;
  index: number;
  onEdit: (card: Card) => void;
  onDelete: (cardId: string) => void;
}

export default function CardItem({ card, index, onEdit, onDelete }: Props) {
  return (
    <Draggable draggableId={card.id} index={index}>
      {(provided, snapshot) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          className={`rounded-md border border-rose-200 bg-white p-3 mb-2 shadow-sm ${
            snapshot.isDragging ? 'ring-2 ring-rose-600' : ''
          }`}
        >
          <div className="flex justify-between items-start gap-2">
            <div className="min-w-0">
              <p className="font-medium text-rose-800 truncate">{card.title}</p>
              {card.description && (
                <p className="text-sm text-rose-800/70 mt-1 line-clamp-2">{card.description}</p>
              )}
            </div>
            <div className="flex gap-1 shrink-0">
              <button
                onClick={() => onEdit(card)}
                className="text-rose-600 hover:text-rose-800 text-sm"
                aria-label="Edit card"
              >
                ✎
              </button>
              <button
                onClick={() => onDelete(card.id)}
                className="text-rose-600 hover:text-error text-sm"
                aria-label="Delete card"
              >
                🗑
              </button>
            </div>
          </div>
        </div>
      )}
    </Draggable>
  );
}
