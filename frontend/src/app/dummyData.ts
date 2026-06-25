export interface Card {
  id: string;
  title: string;
  details: string;
}

export interface Column {
  id: string;
  title: string;
  cardIds: string[];
}

export interface BoardData {
  cards: Record<string, Card>;
  columns: Record<string, Column>;
  columnOrder: string[];
}

export const INITIAL_DATA: BoardData = {
  cards: {
    "card-1": {
      id: "card-1",
      title: "Research target audience",
      details: "Conduct user interviews and surveys to define target user personas.",
    },
    "card-2": {
      id: "card-2",
      title: "Design logo and identity",
      details: "Create branding assets, color palette options, and initial logo concepts.",
    },
    "card-3": {
      id: "card-3",
      title: "Scaffold Next.js project",
      details: "Initialize Next.js app, configure path aliases, and install dependencies.",
    },
    "card-4": {
      id: "card-4",
      title: "Create layout wireframes",
      details: "Draft basic layout wireframes for main dashboard and settings pages.",
    },
    "card-5": {
      id: "card-5",
      title: "Write documentation",
      details: "Draft README and guidelines for the development team setup.",
    },
  },
  columns: {
    "col-1": {
      id: "col-1",
      title: "To Do",
      cardIds: ["card-1", "card-2"],
    },
    "col-2": {
      id: "col-2",
      title: "In Progress",
      cardIds: ["card-3"],
    },
    "col-3": {
      id: "col-3",
      title: "In Review",
      cardIds: ["card-4"],
    },
    "col-4": {
      id: "col-4",
      title: "Testing",
      cardIds: [],
    },
    "col-5": {
      id: "col-5",
      title: "Done",
      cardIds: ["card-5"],
    },
  },
  columnOrder: ["col-1", "col-2", "col-3", "col-4", "col-5"],
};
