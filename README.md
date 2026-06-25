# Ant Kanban

A sleek, single-board Kanban project management application built with Next.js. Manage your tasks with drag-and-drop simplicity and a gorgeous UI.

## Features

- Single board with 5 columns (fully renamable)
- Add and delete cards with title and details
- Drag and drop cards between columns
- Pre-populated with dummy data on launch
- No login or backend required

## Tech Stack

- Next.js 16 (App Router, TypeScript)
- @hello-pangea/dnd (drag and drop)
- lucide-react (icons)
- Vanilla CSS (custom design system)
- Vitest + React Testing Library (unit tests)
- Playwright (integration tests)

## Getting Started

### Prerequisites

- Node.js 18 or higher

### Installation

```bash
git clone https://github.com/alaaalrbic/Kanban_Project.git
cd Kanban_Project/frontend
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Running Tests

Unit tests:
```bash
npm run test
```

Integration tests:
```bash
npm run test:e2e
```

## Color Scheme

| Role             | Color     |
|------------------|-----------|
| Accent Yellow    | `#ecad0a` |
| Blue Primary     | `#209dd7` |
| Purple Secondary | `#753991` |
| Dark Navy        | `#032147` |
| Gray Text        | `#888888` |

## License

MIT
