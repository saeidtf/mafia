import { ActionHandlerResult, ActionHandlerContext } from '../types';

export function handleAlert(context: ActionHandlerContext): ActionHandlerResult {
  const { actor, players } = context;
  const updatedPlayers = [...players];

  return {
    updatedPlayers,
    result: `${actor.name} هشدار داد`,
  };
}

