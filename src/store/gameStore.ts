import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { GameState } from '../types/game';
import { createPlayerSlice, PlayerSlice } from './slices/playerSlice';
import { createSelectionSlice, SelectionSlice } from './slices/selectionSlice';
import { createNightSlice, NightSlice } from './slices/nightSlice';
import { createDaySlice, DaySlice } from './slices/daySlice';
import { createPhaseSlice, PhaseSlice } from './slices/phaseSlice';
import { createLogSlice, LogSlice } from './slices/logSlice';
import { createGameSlice, GameSlice } from './slices/gameSlice';

interface GameStore
  extends GameState,
    PlayerSlice,
    SelectionSlice,
    NightSlice,
    DaySlice,
    PhaseSlice,
    LogSlice,
    GameSlice {}

const initialState: GameState & { selectedPlayerIds: string[]; selectedRoles: Record<string, { count: number; vigilanteBullets?: number; doctorProtections?: number }>; revealedRoles: string[] } = {
  phase: 'Setup',
  players: [],
  nightActions: [],
  actionHistory: [],
  votes: [],
  currentNight: 0,
  currentDay: 0,
  winCondition: 'None',
  logs: [],
  selectedScenario: undefined,
  selectedPlayerIds: [],
  selectedRoles: {},
  revealedRoles: [],
};

export const useGameStore = create<GameStore>()(
  persist(
    (set, get) => ({
      ...initialState,
      ...createPlayerSlice(set, get),
      ...createSelectionSlice(set),
      ...createNightSlice(set),
      ...createDaySlice(set),
      ...createPhaseSlice(set, get),
      ...createLogSlice(set),
      ...createGameSlice(set, get),
    }),
    {
      name: 'mafia-game-storage',
    }
  )
);
