import { Player } from './player';
import { Role } from './role';

export type GamePhase = 'Setup' | 'Night' | 'Day' | 'GameOver';

export type WinCondition = 'Mafia' | 'Town' | 'Neutral' | 'None';

export interface NightAction {
  id: string;
  playerId: string;
  roleId: string;
  targetId?: string;
  actionType: string;
  timestamp: number;
  resolved: boolean;
}

export interface GameLog {
  id: string;
  phase: GamePhase;
  message: string;
  timestamp: number;
  playerId?: string;
  targetId?: string;
}

export interface Vote {
  voterId: string;
  targetId: string;
}

export interface GameState {
  phase: GamePhase;
  players: Player[];
  nightActions: NightAction[];
  actionHistory: NightAction[];
  votes: Vote[];
  currentNight: number;
  currentDay: number;
  winCondition: WinCondition;
  logs: GameLog[];
  selectedScenario?: string;
}

