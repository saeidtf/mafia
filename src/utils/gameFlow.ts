import { Player } from '../types/player';
import { processNightPhase } from './nightActions/processNightPhase';
import { checkWinConditions } from './winConditions';

// Re-export processNightPhase for backward compatibility
export { processNightPhase };

export function processDayPhase(
  players: Player[],
  votes: Array<{ voterId: string; targetId: string }>
): { executedPlayer: Player | null; voteCounts: Map<string, number> } {
  const voteCounts = new Map<string, number>();

  // Count votes
  votes.forEach((vote) => {
    const current = voteCounts.get(vote.targetId) || 0;
    voteCounts.set(vote.targetId, current + 1);
  });

  // Find player with most votes
  let maxVotes = 0;
  let executedPlayerId: string | null = null;

  voteCounts.forEach((count, playerId) => {
    if (count > maxVotes) {
      maxVotes = count;
      executedPlayerId = playerId;
    }
  });

  if (executedPlayerId && maxVotes > 0) {
    const executedPlayer = players.find((p) => p.id === executedPlayerId);
    return {
      executedPlayer: executedPlayer || null,
      voteCounts,
    };
  }

  return { executedPlayer: null, voteCounts };
}

export function shouldEndGame(players: Player[]): boolean {
  const winCondition = checkWinConditions(players);
  return winCondition !== 'None';
}

export function getNextPhase(currentPhase: 'Night' | 'Day'): 'Night' | 'Day' {
  return currentPhase === 'Night' ? 'Day' : 'Night';
}
