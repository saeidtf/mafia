import { Player } from '../types/player';
import { WinCondition } from '../types/game';
import { RoleCategory } from '../types/role';
import { getAlivePlayers } from './playerUtils';

export function checkWinConditions(players: Player[]): WinCondition {
  const alivePlayers = getAlivePlayers(players);
  const mafiaAlive = alivePlayers.filter(
    (p) => p.role?.category === 'Mafia'
  ).length;
  const townAlive = alivePlayers.filter(
    (p) => p.role?.category === 'Town'
  ).length;
  // neutralAlive is calculated but not used in win conditions yet
  // const neutralAlive = alivePlayers.filter(
  //   (p) => p.role?.category === 'Neutral'
  // ).length;

  // Mafia wins if mafia >= town (and no neutrals that need to win)
  if (mafiaAlive >= townAlive && mafiaAlive > 0 && townAlive === 0) {
    return 'Mafia';
  }

  // Town wins if all mafia are dead
  if (mafiaAlive === 0 && townAlive > 0) {
    return 'Town';
  }

  // Check for specific neutral win conditions
  const serialKiller = alivePlayers.find(
    (p) => p.role?.id === 'serial_killer' && p.status === 'alive'
  );
  if (serialKiller && alivePlayers.length === 1) {
    return 'Neutral';
  }

  const jester = players.find(
    (p) => p.role?.id === 'jester' && p.status === 'dead'
  );
  if (jester) {
    // Jester wins if executed - this is handled manually
  }

  return 'None';
}

export function getAlivePlayersByCategory(
  players: Player[],
  category: RoleCategory
): Player[] {
  return players.filter(
    (p) => p.status === 'alive' && p.role?.category === category
  );
}

export function getPlayersWithRole(players: Player[], roleId: string): Player[] {
  const alivePlayers = getAlivePlayers(players);
  return alivePlayers.filter((p) => p.role?.id === roleId);
}

