import { Player } from '../types/player';
import { NightAction } from '../types/game';
import rolesData from '../config/roles.json';
import { Role } from '../types/role';

/**
 * Translation function type
 */
type TranslateFunction = (key: string, options?: { defaultValue?: string }) => string;

/**
 * Get action message for a night action
 * Uses translations from locales
 */
export function getActionMessage(
  action: NightAction,
  actor: Player | undefined,
  target: Player | undefined,
  t: TranslateFunction,
  language: string = 'fa'
): string {
  if (!actor) return t('common.none', { defaultValue: 'None' });

  const actorRole = rolesData.find((r) => r.id === action.roleId) as Role | undefined;
  const actorRoleName = actorRole
    ? t(`roles.${actorRole.id}.name`, { defaultValue: actorRole.name })
    : actor.name;

  const abilityVerb = t(`abilityVerbs.${action.actionType}`, { defaultValue: action.actionType });
  const targetName = target ? target.name : t('common.none', { defaultValue: 'None' });

  if (action.targetId && target) {
    // Format: "مافیا نگار را کشت" or "Mafia killed Negar"
    if (language === 'fa') {
      return `${actorRoleName} ${targetName} را ${abilityVerb}`;
    } else {
      return `${actorRoleName} ${abilityVerb} ${targetName}`;
    }
  } else {
    // Format: "دکتر هشدار داد" or "Doctor alerted"
    return `${actorRoleName} ${abilityVerb}`;
  }
}

/**
 * Get player name by ID
 */
export function getPlayerName(players: Player[], playerId: string | undefined, t: TranslateFunction): string {
  if (!playerId) return t('common.none', { defaultValue: 'None' });
  const player = players.find((p) => p.id === playerId);
  return player ? player.name : playerId;
}

/**
 * Get role name by ID
 */
export function getRoleName(roleId: string | undefined, t: TranslateFunction): string {
  if (!roleId) return t('common.none', { defaultValue: 'None' });
  const role = rolesData.find((r) => r.id === roleId);
  return role ? t(`roles.${role.id}.name`, { defaultValue: role.name }) : roleId;
}
