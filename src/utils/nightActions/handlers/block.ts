import { ActionHandlerResult, ActionHandlerContext } from '../types';

export function handleBlock(context: ActionHandlerContext): ActionHandlerResult {
  const { actor, target, players } = context;
  const updatedPlayers = [...players];

  if (!target) {
    return {
      updatedPlayers,
      result: `${actor.name} عمل مسدود کردن را انجام داد اما هدفی انتخاب نشد`,
    };
  }

  const blockedIndex = updatedPlayers.findIndex((p) => p.id === target.id);
  if (blockedIndex >= 0) {
    updatedPlayers[blockedIndex] = {
      ...updatedPlayers[blockedIndex],
      status: 'blocked',
    };
    return {
      updatedPlayers,
      result: `${target.name} توسط ${actor.name} مسدود شد`,
    };
  }

  return { updatedPlayers, result: '' };
}

