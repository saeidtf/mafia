import { useTranslation } from 'react-i18next';
import { useGameStore } from '../store/gameStore';
import { Card } from './ui/Card';
import rolesData from '../config/roles.json';
import { Role } from '../types/role';

export function ActionHistory() {
  const { t, i18n } = useTranslation();
  const { actionHistory, logs, players } = useGameStore();
  const roles = rolesData as Role[];

  // Helper function to get player name by ID
  const getPlayerName = (playerId: string | undefined): string => {
    if (!playerId) return t('common.none');
    const player = players.find((p) => p.id === playerId);
    return player ? player.name : playerId;
  };

  // Helper function to get role name by ID
  const getRoleName = (roleId: string | undefined): string => {
    if (!roleId) return '';
    const role = roles.find((r) => r.id === roleId);
    return role ? t(`roles.${roleId}.name`, { defaultValue: role.name }) : '';
  };

  const allEvents = [
    ...logs.map((log) => ({
      type: 'log' as const,
      id: log.id,
      message: log.message,
      timestamp: log.timestamp,
      phase: log.phase,
    })),
    ...actionHistory.map((action) => {
      const actor = players.find((p) => p.id === action.playerId);
      const actorName = getPlayerName(action.playerId);
      const targetName = getPlayerName(action.targetId);
      const roleName = getRoleName(action.roleId);
      
      // Use verb form of the ability
      const abilityVerb = t(`abilityVerbs.${action.actionType}`, { defaultValue: t(`abilities.${action.actionType}`, { defaultValue: action.actionType }) });
      
      // Format message based on whether there's a target
      let message: string;
      if (action.targetId) {
        // Format: "مافیا نگار را کشت" or "Mafia killed Negar"
        if (i18n.language === 'fa') {
          // Use role name if available, otherwise use player name
          const actorDisplayName = roleName ? roleName : actorName;
          message = `${actorDisplayName} ${targetName} را ${abilityVerb}`;
        } else {
          const actorDisplayName = roleName ? roleName : actorName;
          message = `${actorDisplayName} ${abilityVerb} ${targetName}`;
        }
      } else {
        // Format: "اسنایپر هشدار داد" or "Vigilante alerted"
        if (i18n.language === 'fa') {
          const actorDisplayName = roleName ? roleName : actorName;
          message = `${actorDisplayName} ${abilityVerb}`;
        } else {
          const actorDisplayName = roleName ? roleName : actorName;
          message = `${actorDisplayName} ${abilityVerb}`;
        }
      }
      
      return {
        type: 'action' as const,
        id: action.id,
        message,
        timestamp: action.timestamp,
        phase: 'Night' as const,
      };
    }),
  ].sort((a, b) => b.timestamp - a.timestamp);

  const phaseLabels = {
    Night: t('phases.Night'),
    Day: t('phases.Day'),
    Setup: t('phases.Setup'),
    GameOver: t('phases.GameOver'),
  };

  return (
    <Card title={t('components.actionHistory.title')} className="h-full overflow-y-auto" dir={i18n.language === 'fa' ? 'rtl' : 'ltr'}>
      <div className="space-y-2">
        {allEvents.length === 0 ? (
          <p className="text-mafia-muted text-sm">{t('components.actionHistory.noActions')}</p>
        ) : (
          allEvents.map((event) => (
            <div
              key={event.id}
              className="text-sm p-2 rounded bg-mafia-darker border border-mafia-border"
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs text-mafia-muted">
                  {new Date(event.timestamp).toLocaleTimeString(i18n.language === 'fa' ? 'fa-IR' : 'en-US', {
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </span>
                <span className="text-xs px-2 py-0.5 rounded bg-purple-600/20 text-purple-300">
                  {phaseLabels[event.phase] || event.phase}
                </span>
              </div>
              <p className="text-mafia-text">{event.message}</p>
            </div>
          ))
        )}
      </div>
    </Card>
  );
}
