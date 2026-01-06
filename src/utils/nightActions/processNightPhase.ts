import { Player } from '../../types/player';
import { NightAction } from '../../types/game';
import { getActionHandler } from './handlers';
import { ActionHandlerContext } from './types';

export function processNightPhase(
  players: Player[],
  actions: NightAction[]
): {
  updatedPlayers: Player[];
  results: Array<{ action: NightAction; result: string }>;
} {
  let updatedPlayers = [...players];
  const results: Array<{ action: NightAction; result: string }> = [];

  // Process actions in priority order
  const sortedActions = [...actions].sort((a, b) => {
    const playerA = players.find((p) => p.id === a.playerId);
    const playerB = players.find((p) => p.id === b.playerId);
    const priorityA = playerA?.role?.priority || 999;
    const priorityB = playerB?.role?.priority || 999;
    return priorityA - priorityB;
  });

  for (const action of sortedActions) {
    if (!action.resolved) continue;

    const actor = updatedPlayers.find((p) => p.id === action.playerId);
    if (!actor || !actor.role) continue;

    const ability = actor.role.abilities.night;
    if (!ability) continue;

    // If action requires target but targetId is missing, skip
    if (ability.targetRequired && !action.targetId) continue;

    const target = action.targetId
      ? updatedPlayers.find((p) => p.id === action.targetId)
      : null;

    const handler = getActionHandler(ability.type);
    if (!handler) {
      // Fallback for unknown action types
      const defaultResult = target
        ? `${actor.name} عمل ${ability.type} را روی ${target.name} انجام داد`
        : `${actor.name} عمل ${ability.type} را انجام داد`;
      results.push({ action, result: defaultResult });
      continue;
    }

    const context: ActionHandlerContext = {
      action,
      actor,
      target: target || null,
      players: updatedPlayers,
    };

    const handlerResult = handler(context);
    updatedPlayers = handlerResult.updatedPlayers;

    if (handlerResult.result) {
      results.push({ action, result: handlerResult.result });
    }
  }

  // Reset temporary statuses (protected, blocked, silenced) to alive if they were alive, or keep dead
  updatedPlayers.forEach((player, index) => {
    if (player.status === 'protected' || player.status === 'blocked' || player.status === 'silenced') {
      const originalPlayer = players.find((p) => p.id === player.id);
      const wasDead = originalPlayer?.status === 'dead';
      updatedPlayers[index] = {
        ...player,
        status: wasDead ? 'dead' : 'alive',
      };
    }
  });

  return { updatedPlayers, results };
}

