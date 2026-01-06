import { ActionHandlerResult, ActionHandlerContext } from '../types';

export function handleVest(context: ActionHandlerContext): ActionHandlerResult {
  const { actor, players } = context;
  const updatedPlayers = [...players];

  const vestedIndex = updatedPlayers.findIndex((p) => p.id === actor.id);
  if (vestedIndex >= 0) {
    updatedPlayers[vestedIndex] = {
      ...updatedPlayers[vestedIndex],
      status: 'protected',
    };
    return {
      updatedPlayers,
      result: `${actor.name} از جلیقه استفاده کرد`,
    };
  }

  return { updatedPlayers, result: '' };
}

