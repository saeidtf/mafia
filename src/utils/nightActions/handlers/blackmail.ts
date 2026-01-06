import { ActionHandlerResult, ActionHandlerContext } from '../types';

export function handleBlackmail(context: ActionHandlerContext): ActionHandlerResult {
  const { actor, target, players } = context;
  const updatedPlayers = [...players];

  if (!target) {
    return { updatedPlayers, result: '' };
  }

  const blackmailedIndex = updatedPlayers.findIndex((p) => p.id === target.id);
  if (blackmailedIndex >= 0) {
    updatedPlayers[blackmailedIndex] = {
      ...updatedPlayers[blackmailedIndex],
      status: 'silenced',
    };
    return {
      updatedPlayers,
      result: `${target.name} توسط ${actor.name} اخاذی شد`,
    };
  }

  return { updatedPlayers, result: '' };
}

