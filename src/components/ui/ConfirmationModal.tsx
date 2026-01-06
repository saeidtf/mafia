import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';

interface ConfirmationModalProps {
  isOpen: boolean;
  title: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  onConfirm: () => void;
  onCancel: () => void;
  variant?: 'warning' | 'danger' | 'info';
}

export function ConfirmationModal({
  isOpen,
  title,
  message,
  confirmText,
  cancelText,
  onConfirm,
  onCancel,
  variant = 'warning',
}: ConfirmationModalProps) {
  const { t, i18n } = useTranslation();

  // Close on Escape key
  useEffect(() => {
    if (!isOpen) return;
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onCancel();
      }
    };
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [isOpen, onCancel]);

  if (!isOpen) return null;

  const variantClasses = {
    warning: 'border-mafia-warning',
    danger: 'border-mafia-danger',
    info: 'border-mafia-info',
  };

  const confirmButtonClasses = {
    warning:
      'bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 border-orange-500/50 hover:border-orange-600 dark:from-mafia-warning dark:to-mafia-accent-dark dark:hover:from-mafia-accent-dark dark:hover:to-mafia-warning dark:border-mafia-warning/50 dark:hover:border-mafia-warning',
    danger:
      'bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 border-red-500/50 hover:border-red-600',
    info:
      'bg-gradient-to-r from-mafia-primary-dark to-mafia-primary hover:from-mafia-primary hover:to-mafia-primary-light border-mafia-primary/50 hover:border-mafia-primary-light',
  };

  return (
    <div
      className="fixed inset-0 bg-black/80 flex items-center justify-center z-[100] p-4"
      onClick={onCancel}
      dir={i18n.language === 'fa' ? 'rtl' : 'ltr'}
    >
      <div
        className={`bg-gradient-to-br from-mafia-card via-mafia-darker to-mafia-card rounded-lg max-w-md w-full p-6 border-2 ${variantClasses[variant]} shadow-2xl`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 mb-4">
          <div
            className={`w-12 h-12 rounded-full ${
              variant === 'warning'
                ? 'bg-mafia-warning/20'
                : variant === 'danger'
                ? 'bg-mafia-danger/20'
                : 'bg-mafia-info/20'
            } flex items-center justify-center flex-shrink-0`}
          >
            <svg
              className={`w-6 h-6 ${
                variant === 'warning'
                  ? 'text-mafia-warning'
                  : variant === 'danger'
                  ? 'text-mafia-danger'
                  : 'text-mafia-info'
              }`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
              />
            </svg>
          </div>
          <h3 className="text-xl font-bold text-mafia-text">{title}</h3>
        </div>

        <p className="text-mafia-text mb-6">{message}</p>

        <div className="flex gap-3">
          <button
            onClick={onCancel}
            style={{
              color: 'inherit',
            }}
            className="flex-1 py-3 px-4 rounded-lg font-semibold transition-all border-2 shadow-sm bg-white hover:bg-gray-100 text-gray-900 border-gray-300 hover:border-gray-400 dark:bg-mafia-card dark:hover:bg-mafia-card-hover dark:text-mafia-text dark:border-mafia-border dark:hover:border-mafia-border-light"
          >
            <span className="text-gray-900 dark:text-mafia-text">
              {cancelText || t('common.cancel')}
            </span>
          </button>
          <button
            onClick={onConfirm}
            className={`flex-1 py-3 px-4 rounded-lg font-semibold transition-all border-2 shadow-md !text-white ${confirmButtonClasses[variant]}`}
          >
            {confirmText || t('common.confirm')}
          </button>
        </div>
      </div>
    </div>
  );
}

