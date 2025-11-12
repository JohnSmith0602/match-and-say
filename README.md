# Match and Say - 儿童英语学习游戏平台

A web-based English learning platform for children featuring classic matching games (word-to-image matching) using content from Little Fox story series.

## Features

- 🎮 Gamified learning experience
- 📚 Structured content organization (Series → Stories → Games)
- 🔊 Real-time Text-to-Speech (TTS) for pronunciation
- ⭐ Instant feedback and scoring system
- 👶 Child-friendly interface

## Tech Stack

### Core
- **React 18.3+** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **React Router v6** - Routing

### UI & Styling
- **Tailwind CSS** - Styling framework
- **Framer Motion** - Animations
- **Lucide React** - Icons

### State Management
- **Redux Toolkit** - State management
- **React Redux** - React bindings

### Backend & Data
- **Firebase**
  - Firestore - NoSQL database
  - Storage - Image storage
  - Hosting - Deployment

### Audio
- **Web Speech API (SpeechSynthesis)** - Browser-native TTS

## Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn
- Firebase project (for backend)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd match-and-say
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env
```

Edit `.env` and add your Firebase configuration:
```env
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_storage_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

4. Start the development server:
```bash
npm run dev
```

5. Open your browser and navigate to `http://localhost:5173`

## Project Structure

```
match-and-say/
├── src/
│   ├── components/       # React components
│   │   ├── game/        # Game-related components
│   │   ├── admin/       # Admin panel components
│   │   ├── layout/      # Layout components
│   │   └── ui/          # Shared UI components
│   ├── pages/           # Page components
│   │   └── admin/       # Admin pages
│   ├── store/           # Redux store
│   │   ├── slices/      # Redux slices
│   │   └── thunks/      # Async actions
│   ├── services/        # API services
│   ├── hooks/           # Custom React hooks
│   ├── utils/           # Utility functions
│   ├── types/           # TypeScript types
│   ├── App.tsx          # Main app component
│   └── main.tsx         # Entry point
├── public/              # Static assets
└── index.html          # HTML template
```

## Available Scripts

```bash
# Development
npm run dev          # Start dev server

# Build
npm run build        # Build for production
npm run preview      # Preview production build

# Code Quality
npm run lint         # Run ESLint
npm run format       # Format code with Prettier
```

## Routes

### Public Routes
- `/` - Home page (series list)
- `/series/:seriesId` - Series detail (stories list)
- `/story/:storyId` - Story detail (games list)
- `/game/:gameId` - Game play interface

### Admin Routes
- `/admin` - Admin dashboard
- `/admin/series` - Series management
- `/admin/story/:id` - Story editing
- `/admin/game/:id` - Game editing

## Data Models

### Series
```typescript
interface Series {
  id: string
  name: string
  order: number
  createdAt: Date
  updatedAt: Date
}
```

### Story
```typescript
interface Story {
  id: string
  seriesId: string
  title: string
  order: number
  createdAt: Date
  updatedAt: Date
}
```

### MatchGame
```typescript
interface MatchGame {
  id: string
  storyId: string
  title: string
  steps: MatchStep[]
  totalScore: number
  createdAt: Date
  updatedAt: Date
}
```

### MatchStep
```typescript
interface MatchStep {
  id: string
  stepNumber: number
  words: WordItem[]
  scorePerMatch: number
}

interface WordItem {
  id: string
  word: string
  imageUrl: string
  translation?: string
}
```

## Development Phases

### Phase 1: Basic Infrastructure ✅
- [x] Project initialization (Vite + React + TypeScript)
- [x] Configure Tailwind CSS
- [x] Set up routing structure
- [x] Configure Firebase
- [x] Create basic data models

### Phase 2: Admin Panel (In Progress)
- [ ] Series CRUD functionality
- [ ] Story CRUD functionality
- [ ] Game and step editor
- [ ] Image upload functionality
- [ ] (Optional) Little Fox data import tool

### Phase 3: Core Game Features
- [ ] Game engine logic
- [ ] TTS integration
- [ ] Word and image selection interaction
- [ ] Match checking and scoring
- [ ] Step navigation (prev/next)

### Phase 4: Frontend Pages
- [ ] Home page series list
- [ ] Series detail page
- [ ] Story detail page
- [ ] Game interface UI
- [ ] Animations and transitions

### Phase 5: Optimization & Deployment
- [ ] Performance optimization
- [ ] Responsive design
- [ ] Error handling
- [ ] UX improvements
- [ ] Bug fixes

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

[License information]

## Developer

**David Chan**
**Last Updated**: 2025-11-12
**Version**: 0.1

---

For detailed project architecture and specifications, see [CLAUDE.md](./CLAUDE.md).
