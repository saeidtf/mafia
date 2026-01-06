import { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from '@tanstack/react-router';

export interface PageHeaderProps {
  title: string | ReactNode;
  gradient?: 'primary' | 'accent' | 'purple' | 'yellow';
  showBackButton?: boolean;
  backTo?: string;
  onBackClick?: () => void;
  showSettingsButton?: boolean;
  customActions?: ReactNode;
  subtitle?: ReactNode;
  className?: string;
}

const gradientClasses = {
  primary: 'bg-gradient-to-r from-mafia-primary-dark via-mafia-primary to-mafia-primary-light',
  accent: 'bg-gradient-to-r from-yellow-700 via-mafia-accent-dark to-mafia-accent',
  purple: 'bg-gradient-to-r from-purple-900 via-mafia-primary-dark to-indigo-900',
  yellow: 'bg-gradient-to-r from-yellow-700 via-mafia-accent-dark to-mafia-accent',
};

export function PageHeader({
  title,
  gradient = 'primary',
  showBackButton = false,
  backTo,
  onBackClick,
  showSettingsButton = false,
  customActions,
  subtitle,
  className = '',
}: PageHeaderProps) {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();

  const handleBackClick = () => {
    if (onBackClick) {
      onBackClick();
    } else if (backTo) {
      navigate({ to: backTo });
    } else {
      window.history.back();
    }
  };

  return (
    <div className={`${gradientClasses[gradient]} rounded-b-lg mb-6 py-3 sm:py-4 shadow-lg ${className}`}>
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-3">
          {showBackButton ? (
            <button
              onClick={handleBackClick}
              className="flex items-center gap-2 px-4 py-2 bg-mafia-card hover:bg-mafia-card-hover border border-mafia-border rounded-lg text-mafia-text transition-all hover:border-mafia-primary shadow-sm text-sm sm:text-base"
              dir={i18n.language === 'fa' ? 'rtl' : 'ltr'}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              <span>{t('common.back')}</span>
            </button>
          ) : (
            <div className="w-16 sm:w-20"></div>
          )}

          <div className="flex-1 text-center px-2">
            {typeof title === 'string' ? (
              <h1 className="text-base sm:text-xl lg:text-2xl font-bold text-white text-center">
                {title}
              </h1>
            ) : (
              title
            )}
          </div>

          <div className="flex items-center gap-2">
            {customActions}
            {showSettingsButton && (
              <button
                onClick={() => navigate({ to: '/settings' })}
                className="text-white hover:text-mafia-accent transition-colors"
                title={t('pages.settings.title')}
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </button>
            )}
            {!showSettingsButton && !customActions && <div className="w-16 sm:w-20"></div>}
          </div>
        </div>
        {subtitle && <div className="mt-2">{subtitle}</div>}
      </div>
    </div>
  );
}

