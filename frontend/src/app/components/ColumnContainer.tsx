"use client";

import React from "react";
import { Droppable } from "@hello-pangea/dnd";
import { Plus } from "lucide-react";
import { Column, Card } from "../dummyData";
import CardItem from "./CardItem";

interface ColumnContainerProps {
  column: Column;
  cards: Card[];
  onRename: (columnId: string, newTitle: string) => void;
  onAddCard: (columnId: string) => void;
  onDeleteCard: (cardId: string) => void;
}

export default function ColumnContainer({
  column,
  cards,
  onRename,
  onAddCard,
  onDeleteCard,
}: ColumnContainerProps) {
  return (
    <div className="board-column" data-testid={`column-${column.id}`}>
      <div className="column-header">
        <div className="column-title-wrapper">
          <input
            type="text"
            value={column.title}
            onChange={(e) => onRename(column.id, e.target.value)}
            onBlur={(e) => {
              if (!e.target.value.trim()) {
                onRename(column.id, "Untitled Column");
              }
            }}
            className="column-title-input"
            aria-label={`Rename column ${column.title}`}
            data-testid={`column-title-${column.id}`}
          />
          <span className="column-badge" data-testid={`column-count-${column.id}`}>
            {cards.length}
          </span>
        </div>
        <div className="column-actions">
          <button
            onClick={() => onAddCard(column.id)}
            className="column-action-btn"
            aria-label="Add Card"
            data-testid={`add-card-btn-${column.id}`}
          >
            <Plus size={18} />
          </button>
        </div>
      </div>

      <Droppable droppableId={column.id}>
        {(provided, snapshot) => (
          <div
            ref={provided.innerRef}
            {...provided.droppableProps}
            className={`column-body ${
              snapshot.isDraggingOver ? "column-body-dragging-over" : ""
            }`}
            data-testid={`column-body-${column.id}`}
          >
            {cards.length === 0 ? (
              <div className="column-empty-state">
                <span>No cards yet</span>
              </div>
            ) : (
              cards.map((card, index) => (
                <CardItem
                  key={card.id}
                  card={card}
                  index={index}
                  onDelete={onDeleteCard}
                />
              ))
            )}
            {provided.placeholder}
          </div>
        )}
      </Droppable>
    </div>
  );
}
