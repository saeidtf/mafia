import { Player } from '../../types/player';
import { NightAction } from '../../types/game';

export interface ActionHandlerResult {
  updatedPlayers: Player[];
  result: string;
}

export interface ActionHandlerContext {
  action: NightAction;
  actor: Player;
  target: Player | null;
  players: Player[];
}

