import { ActionHandlerResult, ActionHandlerContext } from '../types';

export function handleKill(context: ActionHandlerContext): ActionHandlerResult {
  const { actor, target, players } = context;
  const updatedPlayers = [...players];

  if (!target) {
    return {
      updatedPlayers,
      result: `${actor.name} عمل کشتن را انجام داد اما هدفی انتخاب نشد`,
    };
  }

  if (target.status !== 'protected') {
    const targetIndex = updatedPlayers.findIndex((p) => p.id === target.id);
    if (targetIndex >= 0) {
      updatedPlayers[targetIndex] = {
        ...updatedPlayers[targetIndex],
        status: 'dead',
      };
      return {
        updatedPlayers,
        result: `${target.name} توسط ${actor.name} کشته شد`,
      };
    }
  } else {
    return {
      updatedPlayers,
      result: `${target.name} از حمله ${actor.name} محافظت شد`,
    };
  }

  return { updatedPlayers, result: '' };
}

