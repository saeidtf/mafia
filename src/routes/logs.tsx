import { useTranslation } from 'react-i18next';
import { useGameStore } from '../store/gameStore';
import { Card } from '../components/ui/Card';
import { PageLayout } from '../components/layout/PageLayout';

export function LogsComponent() {
  const { t, i18n } = useTranslation();
  const { logs, actionHistory } = useGameStore();

  const allEvents = [
    ...logs.map((log) => ({
      type: 'log' as const,
      id: log.id,
      message: log.message,
      timestamp: log.timestamp,
      phase: log.phase,
      playerId: log.playerId,
      targetId: log.targetId,
    })),
    ...actionHistory.map((action) => ({
      type: 'action' as const,
      id: action.id,
      message: `عمل شب: ${action.actionType}${action.targetId ? ` روی هدف` : ''}`,
      timestamp: action.timestamp,
      phase: 'Night' as const,
      playerId: action.playerId,
      targetId: action.targetId,
    })),
  ].sort((a, b) => a.timestamp - b.timestamp);

  const phaseLabels = {
    Night: t('phases.Night'),
    Day: t('phases.Day'),
    Setup: t('phases.Setup'),
    GameOver: t('phases.GameOver'),
  };

  return (
    <PageLayout
      title={t('pages.logs.title')}
      gradient="primary"
      showBackButton
      backTo="/dashboard"
      containerClassName="space-y-6"
    >
        <Card title={t('pages.logs.gameEvents')}>
          <div className="space-y-3 max-h-[70vh] overflow-y-auto">
            {allEvents.length === 0 ? (
              <p className="text-center text-mafia-muted py-8">{t('pages.logs.noEvents')}</p>
            ) : (
              allEvents.map((event) => (
                <div
                  key={event.id}
                  className="p-4 bg-mafia-darker rounded border border-mafia-border"
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span
                      className={`text-xs px-2 py-1 rounded ${
                        event.phase === 'Night'
                          ? 'bg-purple-600/20 text-purple-300'
                          : event.phase === 'Day'
                          ? 'bg-mafia-accent/20 text-mafia-accent'
                          : 'bg-gray-600/20 text-gray-400'
                      }`}
                      >
                        {phaseLabels[event.phase] || event.phase}
                      </span>
                      <span className="text-xs text-mafia-muted">
                        {new Date(event.timestamp).toLocaleString(i18n.language === 'fa' ? 'fa-IR' : 'en-US')}
                      </span>
                    </div>
                    <span className="text-xs text-mafia-muted">
                      {event.type === 'action' ? t('pages.logs.action') : t('pages.logs.log')}
                    </span>
                  </div>
                  <p className="text-mafia-text">{event.message}</p>
                </div>
              ))
            )}
          </div>
        </Card>
      </PageLayout>
  );
}
