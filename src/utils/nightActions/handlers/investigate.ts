import { ActionHandlerResult, ActionHandlerContext } from '../types';

export function handleInvestigate(context: ActionHandlerContext): ActionHandlerResult {
  const { actor, target, players } = context;
  const updatedPlayers = [...players];

  if (!target) {
    return { updatedPlayers, result: '' };
  }

  const alignment = target.role?.category === 'Mafia' ? 'مافیا' : 'شهروند';
  return {
    updatedPlayers,
    result: `${actor.name} ${target.name} را بررسی کرد: ${alignment}`,
  };
}

