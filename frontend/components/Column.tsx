'use client';

import { Droppable } from '@hello-pangea/dnd';
import { Card, CardStatus } from '@/types';
import CardItem from './CardItem';

interface Props {
  status: CardStatus;
  title: string;
  cards: Card[];
  onAddCard: (status: CardStatus) => void;
  onEditCard: (card: Card) => void;
  onDeleteCard: (cardId: string) => void;
}

export default function Column({
  status,
  title,
  cards,
  onAddCard,
  onEditCard,
  onDeleteCard,
}: Props) {
  return (
    <div className="flex-1 min-w-65">
      <div className="relative inline-block bg-rose-600 text-white font-display font-semibold px-4 py-1.5 mb-3">
        {title}
        <span className="absolute -bottom-2 left-0 w-0 h-0 border-t-8 border-t-rose-600 border-r-8 border-r-transparent" />
      </div>

      <Droppable droppableId={status}>
        {(provided, snapshot) => (
          <div
            ref={provided.innerRef}
            {...provided.droppableProps}
            className={`rounded-lg p-3 min-h-100 transition-colors ${
              snapshot.isDraggingOver ? 'bg-rose-200/60' : 'bg-rose-50'
            }`}
          >
            {cards
              .sort((a, b) => a.order - b.order)
              .map((card, index) => (
                <CardItem
                  key={card.id}
                  card={card}
                  index={index}
                  onEdit={onEditCard}
                  onDelete={onDeleteCard}
                />
              ))}
            {provided.placeholder}

            <button
              onClick={() => onAddCard(status)}
              className="w-full mt-1 rounded-md border border-dashed border-rose-200 py-2 text-rose-600 hover:border-rose-600 hover:bg-white transition-colors text-xl"
            >
              +
            </button>
          </div>
        )}
      </Droppable>
    </div>
  );
}
