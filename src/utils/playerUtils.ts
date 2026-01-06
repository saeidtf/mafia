import { Player } from '../types/player';
import { RoleCategory } from '../types/role';

/**
 * Get all alive players
 */
export function getAlivePlayers(players: Player[]): Player[] {
  return players.filter((p) => p.status === 'alive');
}

/**
 * Get all dead players
 */
export function getDeadPlayers(players: Player[]): Player[] {
  return players.filter((p) => p.status === 'dead');
}

/**
 * Get players by category (Town, Mafia, Neutral)
 */
export function getPlayersByCategory(players: Player[], category: RoleCategory): Player[] {
  return players.filter((p) => p.role?.category === category);
}

/**
 * Get players by status
 */
export function getPlayersByStatus(players: Player[], status: Player['status']): Player[] {
  return players.filter((p) => p.status === status);
}

/**
 * Get players with roles assigned
 */
export function getPlayersWithRoles(players: Player[]): Player[] {
  return players.filter((p) => p.role !== null);
}

/**
 * Get players without roles
 */
export function getPlayersWithoutRoles(players: Player[]): Player[] {
  return players.filter((p) => p.role === null);
}

/**
 * Count players by category
 */
export function countPlayersByCategory(players: Player[]): {
  town: number;
  mafia: number;
  neutral: number;
} {
  return {
    town: getPlayersByCategory(players, 'Town').length,
    mafia: getPlayersByCategory(players, 'Mafia').length,
    neutral: getPlayersByCategory(players, 'Neutral').length,
  };
}

