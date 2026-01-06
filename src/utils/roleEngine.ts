import { Role } from '../types/role';
import { Player } from '../types/player';
import { NightAction } from '../types/game';

export function getActiveRolesForNight(players: Player[]): Player[] {
  return players
    .filter((p) => {
      if (p.status !== 'alive' || !p.role) return false;
      // Check if role has night ability
      return p.role.abilities.night !== undefined;
    })
    .sort((a, b) => {
      // Sort by priority (lower = earlier)
      const priorityA = a.role?.priority || 999;
      const priorityB = b.role?.priority || 999;
      return priorityA - priorityB;
    });
}

export function canRoleAct(role: Role, phase: 'night' | 'day'): boolean {
  if (phase === 'night') {
    return role.abilities.night !== undefined;
  }
  return role.abilities.day !== undefined;
}

export function requiresTarget(role: Role, phase: 'night' | 'day'): boolean {
  const ability = phase === 'night' ? role.abilities.night : role.abilities.day;
  return ability?.targetRequired || false;
}

export function resolveAction(
  action: NightAction,
  players: Player[]
): { success: boolean; message: string; affectedPlayers?: string[] } {
  const actor = players.find((p) => p.id === action.playerId);
  const target = action.targetId
    ? players.find((p) => p.id === action.targetId)
    : null;

  if (!actor || !actor.role) {
    return { success: false, message: 'Actor not found or has no role' };
  }

  const ability = actor.role.abilities.night;
  if (!ability) {
    return { success: false, message: 'Role has no night ability' };
  }

  switch (ability.type) {
    case 'kill':
      if (!target) {
        return { success: false, message: 'Kill requires a target' };
      }
      // Check for protection
      const isProtected = target.status === 'protected';
      if (isProtected) {
        return {
          success: true,
          message: `${target.name} was protected`,
          affectedPlayers: [target.id],
        };
      }
      return {
        success: true,
        message: `${target.name} was killed`,
        affectedPlayers: [target.id],
      };

    case 'protect':
      if (!target) {
        return { success: false, message: 'Protect requires a target' };
      }
      return {
        success: true,
        message: `${target.name} was protected`,
        affectedPlayers: [target.id],
      };

    case 'investigate':
      if (!target) {
        return { success: false, message: 'Investigate requires a target' };
      }
      const alignment =
        target.role?.category === 'Mafia' ? 'Mafia' : 'Not Mafia';
      return {
        success: true,
        message: `${target.name} appears as ${alignment}`,
        affectedPlayers: [actor.id],
      };

    case 'block':
      if (!target) {
        return { success: false, message: 'Block requires a target' };
      }
      return {
        success: true,
        message: `${target.name} was roleblocked`,
        affectedPlayers: [target.id],
      };

    case 'silence':
      if (!target) {
        return { success: false, message: 'Silence requires a target' };
      }
      return {
        success: true,
        message: `${target.name} was silenced`,
        affectedPlayers: [target.id],
      };

    default:
      return {
        success: true,
        message: `${ability.type} action performed`,
        affectedPlayers: target ? [target.id] : [],
      };
  }
}

export function getRolePriority(role: Role): number {
  return role.priority;
}

export function getRolesByCategory(
  roles: Role[],
  category: Role['category']
): Role[] {
  return roles.filter((r) => r.category === category);
}

