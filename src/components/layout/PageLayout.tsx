import { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { PageHeader, PageHeaderProps } from './PageHeader';

interface PageLayoutProps extends Omit<PageHeaderProps, 'title'> {
  title: string | ReactNode;
  children: ReactNode;
  containerClassName?: string;
  className?: string;
}

export function PageLayout({
  title,
  children,
  gradient = 'primary',
  showBackButton = false,
  backTo,
  onBackClick,
  showSettingsButton = false,
  customActions,
  subtitle,
  containerClassName = '',
  className = '',
}: PageLayoutProps) {
  const { i18n } = useTranslation();

  return (
    <div
      className={`min-h-screen bg-mafia-dark dark:bg-mafia-dark light:bg-gray-50 ${className}`}
      dir={i18n.language === 'fa' ? 'rtl' : 'ltr'}
    >
      <PageHeader
        title={title}
        gradient={gradient}
        showBackButton={showBackButton}
        backTo={backTo}
        onBackClick={onBackClick}
        showSettingsButton={showSettingsButton}
        customActions={customActions}
        subtitle={subtitle}
      />
      <div className={`container mx-auto px-4 ${containerClassName}`}>{children}</div>
    </div>
  );
}

