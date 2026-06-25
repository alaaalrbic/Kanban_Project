"use client";

import React from "react";
import { Draggable } from "@hello-pangea/dnd";
import { Trash2 } from "lucide-react";
import { Card } from "../dummyData";

interface CardItemProps {
  card: Card;
  index: number;
  onDelete: (cardId: string) => void;
}

export default function CardItem({ card, index, onDelete }: CardItemProps) {
  return (
    <Draggable draggableId={card.id} index={index}>
      {(provided, snapshot) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          className={`card-item ${snapshot.isDragging ? "card-item-dragging" : ""}`}
          data-testid={`card-${card.id}`}
        >
          <div className="card-header">
            <h4 className="card-title">{card.title}</h4>
            <button
              onClick={() => onDelete(card.id)}
              className="card-delete-btn"
              aria-label="Delete Card"
              data-testid={`delete-card-${card.id}`}
            >
              <Trash2 size={16} />
            </button>
          </div>
          {card.details && (
            <p className="card-details">{card.details}</p>
          )}
        </div>
      )}
    </Draggable>
  );
}
