import { useTranslation } from 'react-i18next';
import { Card } from './ui/Card';
import { Button } from './ui/Button';
import { useUIStore } from '../store/uiStore';

export function KeyboardShortcuts() {
  const { t, i18n } = useTranslation();
  const { showKeyboardShortcuts, setShowKeyboardShortcuts } = useUIStore();

  const shortcuts = [
    { key: 'N', description: t('components.keyboardShortcuts.shortcuts.N') },
    { key: 'D', description: t('components.keyboardShortcuts.shortcuts.D') },
    { key: 'S', description: t('components.keyboardShortcuts.shortcuts.S') },
    { key: 'Space', description: t('components.keyboardShortcuts.shortcuts.Space') },
    { key: 'C', description: t('components.keyboardShortcuts.shortcuts.C') },
    { key: 'E', description: t('components.keyboardShortcuts.shortcuts.E') },
    { key: 'B / Backspace', description: t('components.keyboardShortcuts.shortcuts.B') },
    { key: '?', description: t('components.keyboardShortcuts.shortcuts.?') },
    { key: 'Esc', description: t('components.keyboardShortcuts.shortcuts.Esc') },
    { key: 'Ctrl+S', description: t('components.keyboardShortcuts.shortcuts.Ctrl+S') },
  ];

  if (!showKeyboardShortcuts) {
    return (
      <Button
        variant="ghost"
        size="sm"
        onClick={() => setShowKeyboardShortcuts(true)}
        className="fixed bottom-4 left-4"
        dir={i18n.language === 'fa' ? 'rtl' : 'ltr'}
      >
        ⌨️ {t('components.keyboardShortcuts.button')}
      </Button>
    );
  }

  return (
    <Card
      title={t('components.keyboardShortcuts.title')}
      className="fixed bottom-4 left-4 w-80 z-50"
      dir={i18n.language === 'fa' ? 'rtl' : 'ltr'}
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
{t('common.close')}
      </Button>
    </Card>
  );
}
