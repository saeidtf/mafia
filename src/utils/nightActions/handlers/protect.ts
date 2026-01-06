import { ActionHandlerResult, ActionHandlerContext } from '../types';

export function handleProtect(context: ActionHandlerContext): ActionHandlerResult {
  const { actor, target, players } = context;
  const updatedPlayers = [...players];

  if (!target) {
    return {
      updatedPlayers,
      result: `${actor.name} عمل محافظت را انجام داد اما هدفی انتخاب نشد`,
    };
  }

  const targetIndex = updatedPlayers.findIndex((p) => p.id === target.id);
  if (targetIndex >= 0) {
    updatedPlayers[targetIndex] = {
      ...updatedPlayers[targetIndex],
      status: 'protected',
    };
    return {
      updatedPlayers,
      result: `${target.name} توسط ${actor.name} محافظت شد`,
    };
  }

  return { updatedPlayers, result: '' };
}

