import { Card } from './ui/Card';
import { Button } from './ui/Button';
import { useUIStore } from '../store/uiStore';

const shortcuts = [
  { key: 'N', description: 'عمل بعدی/شب بعدی/روز بعدی' },
  { key: 'D', description: 'روز بعدی (از صفحه شب)' },
  { key: 'S', description: 'رد کردن عمل فعلی' },
  { key: 'Space', description: 'پخش/توقف موسیقی (صفحه شب)' },
  { key: 'C', description: 'پاک کردن همه رای‌ها (صفحه روز)' },
  { key: 'E', description: 'اعدام بازیکن (صفحه روز)' },
  { key: 'B / Backspace', description: 'بازگشت به صفحه قبلی' },
  { key: '?', description: 'نمایش/مخفی کردن این راهنما' },
  { key: 'Esc', description: 'بستن مودال‌ها' },
  { key: 'Ctrl+S', description: 'ذخیره وضعیت بازی (خودکار)' },
];

export function KeyboardShortcuts() {
  const { showKeyboardShortcuts, setShowKeyboardShortcuts } = useUIStore();

  if (!showKeyboardShortcuts) {
    return (
      <Button
        variant="ghost"
        size="sm"
        onClick={() => setShowKeyboardShortcuts(true)}
        className="fixed bottom-4 left-4"
        dir="rtl"
      >
        ⌨️ میانبرها
      </Button>
    );
  }

  return (
    <Card
      title="میانبرهای صفحه کلید"
      className="fixed bottom-4 left-4 w-80 z-50"
      dir="rtl"
    >
      <div className="space-y-2">
        {shortcuts.map((shortcut) => (
          <div
            key={shortcut.key}
            className="flex items-center justify-between p-2 rounded bg-mafia-darker"
          >
            <span className="text-sm text-mafia-text">{shortcut.description}</span>
            <kbd className="px-2 py-1 text-xs font-semibold text-mafia-text bg-mafia-border border border-mafia-border rounded">
              {shortcut.key}
            </kbd>
          </div>
        ))}
      </div>
      <Button
        variant="ghost"
        size="sm"
        onClick={() => setShowKeyboardShortcuts(false)}
        className="mt-4 w-full"
      >
        بستن
      </Button>
    </Card>
  );
}
