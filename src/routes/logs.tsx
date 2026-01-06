import { useGameStore } from '../store/gameStore';
import { Card } from '../components/ui/Card';
import { BackButton } from '../components/BackButton';

export function LogsComponent() {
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
    Night: 'شب',
    Day: 'روز',
    Setup: 'تنظیمات',
    GameOver: 'پایان بازی',
  };

  return (
    <div className="min-h-screen bg-mafia-dark" dir="rtl">
      <div className="bg-gradient-to-r from-mafia-primary-dark via-mafia-primary to-mafia-primary-light rounded-b-lg mb-6 py-3 sm:py-4 shadow-lg">
        <div className="container mx-auto px-4 flex items-center justify-between">
          <BackButton to="/dashboard" />
          <h1 className="text-base sm:text-xl lg:text-2xl font-bold text-white text-center flex-1 px-2">تاریخچه و لاگ‌های بازی</h1>
          <div className="w-16 sm:w-20"></div>
        </div>
      </div>

      <div className="space-y-6 container mx-auto px-4">
        <Card title="رویدادهای بازی">
          <div className="space-y-3 max-h-[70vh] overflow-y-auto">
            {allEvents.length === 0 ? (
              <p className="text-center text-mafia-muted py-8">هنوز رویدادی ثبت نشده است</p>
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
                        {new Date(event.timestamp).toLocaleString('fa-IR')}
                      </span>
                    </div>
                    <span className="text-xs text-mafia-muted">
                      {event.type === 'action' ? 'عمل' : 'لاگ'}
                    </span>
                  </div>
                  <p className="text-mafia-text">{event.message}</p>
                </div>
              ))
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}
