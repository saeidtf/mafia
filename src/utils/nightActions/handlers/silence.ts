import { ActionHandlerResult, ActionHandlerContext } from '../types';

export function handleSilence(context: ActionHandlerContext): ActionHandlerResult {
  const { actor, target, players } = context;
  const updatedPlayers = [...players];

  if (!target) {
    return {
      updatedPlayers,
      result: `${actor.name} عمل ساکت کردن را انجام داد اما هدفی انتخاب نشد`,
    };
  }

  const silencedIndex = updatedPlayers.findIndex((p) => p.id === target.id);
  if (silencedIndex >= 0) {
    updatedPlayers[silencedIndex] = {
      ...updatedPlayers[silencedIndex],
      status: 'silenced',
    };
    return {
      updatedPlayers,
      result: `${target.name} توسط ${actor.name} ساکت شد`,
    };
  }

  return { updatedPlayers, result: '' };
}

