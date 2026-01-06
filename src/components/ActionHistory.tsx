import { useTranslation } from 'react-i18next';
import { useGameStore } from '../store/gameStore';
import { Card } from './ui/Card';
import { getActionMessage } from '../utils/actionMessages';

export function ActionHistory() {
  const { t, i18n } = useTranslation();
  const { actionHistory, logs, players } = useGameStore();

  const allEvents = [
    ...logs.map((log) => ({
      type: 'log' as const,
      id: log.id,
      message: log.message,
      timestamp: log.timestamp,
      phase: log.phase,
    })),
    ...actionHistory.map((action) => {
      const actorPlayer = players.find((p) => p.id === action.playerId);
      const targetPlayer = action.targetId ? players.find((p) => p.id === action.targetId) : undefined;
      
      const message = getActionMessage(action, actorPlayer, targetPlayer, t, i18n.language);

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
