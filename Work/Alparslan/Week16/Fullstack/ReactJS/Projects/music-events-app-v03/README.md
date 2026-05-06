# Music Events App

A responsive music events listing application built with **React**, **TypeScript** and **Vite** — showcasing component-driven UI, typed props and custom hooks.

## Features

- Browse a list of upcoming music events
- Filter and display events by category or date
- Fully typed with TypeScript interfaces
- Component-based architecture with reusable UI pieces
- Fast development and build with Vite
- Clean, responsive styling

## Tech Stack

| Technology | Purpose |
|-----------|---------|
| React 19 | UI component library |
| TypeScript | Static typing |
| Vite | Build tool & dev server |
| ESLint | Code quality |

## Project Structure

```
music-events-app/
├── src/
│   ├── main.tsx              # App entry point
│   ├── App.tsx               # Root component
│   ├── types/                # TypeScript interfaces & types
│   ├── components/           # Reusable UI components
│   └── styles/               # Component-level CSS
├── public/
├── index.html
├── package.json
├── vite.config.ts
└── tsconfig.json
```

## Getting Started

```bash
git clone https://github.com/Alpsahin60/music-events-app.git
cd music-events-app
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

### Build for Production

```bash
npm run build
npm run preview
```

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |

## Learning Outcomes

- TypeScript interfaces for typed component props
- React component composition and reuse
- Custom hooks for data and state management
- Vite project setup and configuration
- ESLint integration for code quality

## License

MIT
