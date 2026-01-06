import { useGameStore } from '../store/gameStore';
import { Card } from './ui/Card';

const abilityTypeLabels: Record<string, string> = {
  kill: 'کشتن',
  protect: 'محافظت',
  investigate: 'بررسی',
  block: 'مسدود کردن',
  silence: 'ساکت کردن',
  recruit: 'دعوت',
  douse: 'آغشته کردن',
  watch: 'زیر نظر گرفتن',
  track: 'ردیابی',
  transport: 'جابجایی',
  alert: 'هشدار',
  bite: 'گاز گرفتن',
  clean: 'تمیز کردن',
  forge: 'جعل',
  frame: 'تهمت',
  disguise: 'مبدل شدن',
  blackmail: 'اخاذی',
  hypnotize: 'هیپنوتیزم',
  reveal: 'معرفی',
  execute: 'اعدام',
  seance: 'صحبت با مرده',
  revive: 'زنده کردن',
  remember: 'به یاد آوردن',
  vest: 'استفاده از جلیقه',
  infect: 'آلوده کردن',
  none: 'هیچکدام',
};

export function ActionHistory() {
  const { actionHistory, logs } = useGameStore();

  const allEvents = [
    ...logs.map((log) => ({
      type: 'log' as const,
      id: log.id,
      message: log.message,
      timestamp: log.timestamp,
      phase: log.phase,
    })),
    ...actionHistory.map((action) => ({
      type: 'action' as const,
      id: action.id,
      message: `${abilityTypeLabels[action.actionType] || action.actionType} روی ${action.targetId || 'هیچکدام'}`,
      timestamp: action.timestamp,
      phase: 'Night' as const,
    })),
  ].sort((a, b) => b.timestamp - a.timestamp);

  const phaseLabels = {
    Night: 'شب',
    Day: 'روز',
    Setup: 'تنظیمات',
    GameOver: 'پایان بازی',
  };

  return (
    <Card title="تاریخچه اعمال" className="h-full overflow-y-auto" dir="rtl">
      <div className="space-y-2">
        {allEvents.length === 0 ? (
          <p className="text-mafia-muted text-sm">هنوز عملی انجام نشده است</p>
        ) : (
          allEvents.map((event) => (
            <div
              key={event.id}
              className="text-sm p-2 rounded bg-mafia-darker border border-mafia-border"
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs text-mafia-muted">
                  {new Date(event.timestamp).toLocaleTimeString('fa-IR')}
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
