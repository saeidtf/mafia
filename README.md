# Mafia Game Master Control Panel

A production-ready React + Vite + TypeScript application for managing Mafia games. This application serves as a control panel for the game moderator (God) to fully control and manage a Mafia game played in real life or voice chat.

## Features

- **Complete Role System**: 30+ roles including Mafia, Town, Neutral, and Scenario roles
- **Night/Day Cycle Management**: Full control over game phases with action resolution
- **Player Management**: Add, remove, and manage players with role assignments
- **Vote Tracking**: Comprehensive voting system for day phases
- **Action History**: Complete timeline of all game events
- **Keyboard Shortcuts**: Fast moderation with keyboard controls
- **Dark Theme**: Beautiful dark-themed UI optimized for game moderation
- **State Persistence**: Auto-saves game state to localStorage

## Tech Stack

- **Vite** - Build tooling and dev server
- **React 18** - UI framework
- **TypeScript** - Type safety
- **TanStack Router** - Type-safe file-based routing
- **TanStack React Query** - Data fetching and caching
- **Zustand** - State management with localStorage persistence
- **TailwindCSS** - Styling with dark theme

## Getting Started

### Prerequisites

- Node.js 18+ 
- pnpm (recommended) or npm

### Installation

1. Install dependencies:
```bash
pnpm install
```

2. Start the development server:
```bash
pnpm dev
```

3. Open your browser to `http://localhost:5173`

### Building for Production

```bash
pnpm build
```

The built files will be in the `dist` directory.

## Usage

### Game Setup

1. Navigate to the Setup page (`/`)
2. Add players by entering their names
3. Assign roles to each player
4. Optionally select a predefined scenario
5. Click "Start Game" when ready

### Night Phase

1. Navigate to the Night page (`/night`)
2. Active roles are shown in priority order
3. Click "Start Action" for each role
4. Select targets as needed
5. Use "Skip" to skip actions that don't need targets
6. Click "End Night" when all actions are resolved

### Day Phase

1. Navigate to the Day page (`/day`)
2. Players vote by selecting targets from dropdowns
3. View vote counts in real-time
4. Execute the player with the most votes
5. Click "End Day" to proceed to the next night

### Player Management

- View all players and their status
- Change player status (alive/dead/protected/blocked/silenced)
- Reassign roles if needed

### Logs

- View complete timeline of all game events
- See all actions and logs chronologically

## Keyboard Shortcuts

- `N` - Next action/night
- `D` - Next day
- `S` - Skip current action
- `R` - Redo last action (Ctrl+R)
- `Esc` - Cancel current selection
- `Ctrl+S` - Save game state (auto-saved)

## Role System

The application includes 30+ predefined roles organized by category:

- **Mafia**: Mafia, Godfather, Silencer, Roleblocker, Janitor, Forger, Consigliere, Consort, Framer, Disguiser, Blackmailer, Hypnotist
- **Town**: Detective, Doctor, Vigilante, Mayor, Judge, Bodyguard, Bomb, Hunter, Sheriff, Lookout, Tracker, Spy, Medium, Retributionist, Escort, Transporter, Veteran, Village Idiot, Town Innocent
- **Neutral**: Jester, Serial Killer, Cult Leader, Arsonist, Vampire, Werewolf, Executioner, Survivor, Amnesiac, Guardian Angel, Plaguebearer

Roles are data-driven and defined in `src/config/roles.json`. You can easily add custom roles by extending this file.

## Scenarios

Predefined game scenarios are available in `src/config/scenarios.json`:

- Classic Mafia
- Complex Setup
- Mafia Chaos
- Small Game
- Neutral Chaos

## Project Structure

```
src/
├── assets/           # Icons, images
├── components/       # Reusable UI components
│   ├── ui/          # Base UI components
│   ├── RoleIcon.tsx
│   ├── PlayerCard.tsx
│   ├── ActionHistory.tsx
│   └── KeyboardShortcuts.tsx
├── config/          # Role definitions and game configs
│   ├── roles.json
│   └── scenarios.json
├── routes/          # TanStack Router file-based routes
│   ├── __root.tsx
│   ├── index.tsx
│   ├── night.tsx
│   ├── day.tsx
│   ├── players.tsx
│   ├── logs.tsx
│   └── game-over.tsx
├── store/           # Zustand stores
│   ├── gameStore.ts
│   └── uiStore.ts
├── types/           # TypeScript definitions
├── utils/           # Utility functions
├── hooks/           # Custom React hooks
└── lib/             # Library setup
```

## State Management

Game state is managed with Zustand and automatically persisted to localStorage. The state includes:

- Players and their roles
- Current game phase
- Night actions and history
- Votes
- Game logs
- Win conditions

## License

MIT

## Contributing

This is a personal project, but suggestions and improvements are welcome!

