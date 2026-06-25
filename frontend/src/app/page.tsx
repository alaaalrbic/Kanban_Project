"use client";

import React, { useState, useEffect } from "react";
import { DragDropContext, DropResult } from "@hello-pangea/dnd";
import { KanbanSquare } from "lucide-react";
import { INITIAL_DATA, BoardData, Card } from "./dummyData";
import ColumnContainer from "./components/ColumnContainer";
import AddCardModal from "./components/AddCardModal";

export default function Home() {
  const [data, setData] = useState<BoardData>(INITIAL_DATA);
  const [mounted, setMounted] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeColumnId, setActiveColumnId] = useState<string | null>(null);

  // Avoid hydration mismatch with React Beautiful DnD
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "100vh",
        backgroundColor: "var(--color-bg-page)",
        fontFamily: "var(--font-sans)",
        gap: "1rem"
      }}>
        <div className="spinner" />
        <span style={{ color: "var(--color-navy-dark)", fontWeight: 600 }}>Loading board...</span>
      </div>
    );
  }

  const handleDragEnd = (result: DropResult) => {
    const { destination, source, draggableId } = result;

    if (!destination) return;

    if (
      destination.droppableId === source.droppableId &&
      destination.index === source.index
    ) {
      return;
    }

    const startColumn = data.columns[source.droppableId];
    const finishColumn = data.columns[destination.droppableId];

    if (startColumn === finishColumn) {
      const newCardIds = Array.from(startColumn.cardIds);
      newCardIds.splice(source.index, 1);
      newCardIds.splice(destination.index, 0, draggableId);

      const newColumn = {
        ...startColumn,
        cardIds: newCardIds,
      };

      setData({
        ...data,
        columns: {
          ...data.columns,
          [newColumn.id]: newColumn,
        },
      });
      return;
    }

    // Moving from one column to another
    const startCardIds = Array.from(startColumn.cardIds);
    startCardIds.splice(source.index, 1);
    const newStartColumn = {
      ...startColumn,
      cardIds: startCardIds,
    };

    const finishCardIds = Array.from(finishColumn.cardIds);
    finishCardIds.splice(destination.index, 0, draggableId);
    const newFinishColumn = {
      ...finishColumn,
      cardIds: finishCardIds,
    };

    setData({
      ...data,
      columns: {
        ...data.columns,
        [newStartColumn.id]: newStartColumn,
        [newFinishColumn.id]: newFinishColumn,
      },
    });
  };

  const handleRenameColumn = (columnId: string, newTitle: string) => {
    setData({
      ...data,
      columns: {
        ...data.columns,
        [columnId]: {
          ...data.columns[columnId],
          title: newTitle,
        },
      },
    });
  };

  const handleOpenAddCard = (columnId: string) => {
    setActiveColumnId(columnId);
    setIsModalOpen(true);
  };

  const handleAddCardSubmit = (title: string, details: string) => {
    if (!activeColumnId) return;

    const newCardId = `card-${Date.now()}`;
    const newCard: Card = {
      id: newCardId,
      title,
      details,
    };

    const column = data.columns[activeColumnId];
    const newColumn = {
      ...column,
      cardIds: [...column.cardIds, newCardId],
    };

    setData({
      ...data,
      cards: {
        ...data.cards,
        [newCardId]: newCard,
      },
      columns: {
        ...data.columns,
        [activeColumnId]: newColumn,
      },
    });
  };

  const handleDeleteCard = (cardId: string) => {
    // Clone cards
    const newCards = { ...data.cards };
    delete newCards[cardId];

    // Remove from column mappings
    const newColumns = { ...data.columns };
    Object.keys(newColumns).forEach((colId) => {
      newColumns[colId] = {
        ...newColumns[colId],
        cardIds: newColumns[colId].cardIds.filter((id) => id !== cardId),
      };
    });

    setData({
      ...data,
      cards: newCards,
      columns: newColumns,
    });
  };

  const activeColumn = activeColumnId ? data.columns[activeColumnId] : null;

  return (
    <>
      <header className="app-header">
        <div className="header-title-section">
          <h1>
            <KanbanSquare size={26} color="var(--color-blue-primary)" />
            Ant Kanban
            <span className="header-accent-dot" />
          </h1>
          <p>Product Development Board</p>
        </div>
        <div className="header-actions">
          <span style={{ fontSize: "0.875rem", color: "var(--color-gray-text)", fontWeight: 500 }}>
            MVP Release
          </span>
        </div>
      </header>

      <main className="board-main">
        <DragDropContext onDragEnd={handleDragEnd}>
          <div className="board-canvas" data-testid="board-canvas">
            {data.columnOrder.map((columnId) => {
              const column = data.columns[columnId];
              const cards = column.cardIds.map((cardId) => data.cards[cardId]);

              return (
                <ColumnContainer
                  key={column.id}
                  column={column}
                  cards={cards}
                  onRename={handleRenameColumn}
                  onAddCard={handleOpenAddCard}
                  onDeleteCard={handleDeleteCard}
                />
              );
            })}
          </div>
        </DragDropContext>
      </main>

      <AddCardModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setActiveColumnId(null);
        }}
        onSubmit={handleAddCardSubmit}
        columnTitle={activeColumn ? activeColumn.title : ""}
      />
    </>
  );
}
