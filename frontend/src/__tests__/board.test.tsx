import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { expect, test, vi } from "vitest";
import Home from "../app/page";

// Mock @hello-pangea/dnd to render its children synchronously in JSDOM
vi.mock("@hello-pangea/dnd", () => {
  return {
    DragDropContext: ({ children }: any) => <div data-testid="drag-drop-context">{children}</div>,
    Droppable: ({ children, droppableId }: any) => {
      const provided = {
        innerRef: null,
        droppableProps: { "data-testid": `droppable-${droppableId}` },
        placeholder: <div data-testid={`placeholder-${droppableId}`} />,
      };
      const snapshot = { isDraggingOver: false };
      return children(provided, snapshot);
    },
    Draggable: ({ children, draggableId }: any) => {
      const provided = {
        innerRef: null,
        draggableProps: { "data-testid": `draggable-${draggableId}` },
        dragHandleProps: { "data-testid": `draghandle-${draggableId}` },
      };
      const snapshot = { isDragging: false };
      return children(provided, snapshot);
    },
  };
});

test("renders the Kanban board with 5 columns and default titles", () => {
  render(<Home />);
  
  // Verify columns render
  expect(screen.getByText("Ant Kanban")).toBeInTheDocument();
  
  const col1 = screen.getByDisplayValue("To Do");
  const col2 = screen.getByDisplayValue("In Progress");
  const col3 = screen.getByDisplayValue("In Review");
  const col4 = screen.getByDisplayValue("Testing");
  const col5 = screen.getByDisplayValue("Done");
  
  expect(col1).toBeInTheDocument();
  expect(col2).toBeInTheDocument();
  expect(col3).toBeInTheDocument();
  expect(col4).toBeInTheDocument();
  expect(col5).toBeInTheDocument();
});

test("can rename a column title", () => {
  render(<Home />);
  
  const col1Input = screen.getByDisplayValue("To Do");
  fireEvent.change(col1Input, { target: { value: "Sprint Backlog" } });
  
  expect(screen.getByDisplayValue("Sprint Backlog")).toBeInTheDocument();
});

test("can delete a card", () => {
  render(<Home />);
  
  // Initial card "Research target audience" exists
  expect(screen.getByText("Research target audience")).toBeInTheDocument();
  
  // Delete the card "card-1"
  const deleteBtn = screen.getByTestId("delete-card-card-1");
  fireEvent.click(deleteBtn);
  
  // Verify it is removed
  expect(screen.queryByText("Research target audience")).not.toBeInTheDocument();
});

test("can add a card to a column", () => {
  render(<Home />);
  
  // Click add card on first column ("To Do")
  const addBtn = screen.getByTestId("add-card-btn-col-1");
  fireEvent.click(addBtn);
  
  // Modal should be open. Fill in Title and Details
  const titleInput = screen.getByTestId("new-card-title-input");
  const detailsInput = screen.getByTestId("new-card-details-input");
  const submitBtn = screen.getByTestId("submit-add-card-btn");
  
  fireEvent.change(titleInput, { target: { value: "New Test Task" } });
  fireEvent.change(detailsInput, { target: { value: "Details for testing" } });
  
  fireEvent.click(submitBtn);
  
  // Verify new card exists on board
  expect(screen.getByText("New Test Task")).toBeInTheDocument();
  expect(screen.getByText("Details for testing")).toBeInTheDocument();
});
