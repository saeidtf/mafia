import { useTranslation } from 'react-i18next';
import { useNavigate } from '@tanstack/react-router';
import { useThemeStore } from '../store/themeStore';
import { Card } from '../components/ui/Card';
import { BackButton } from '../components/BackButton';
import { Button } from '../components/ui/Button';

export function SettingsComponent() {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const { theme, setTheme, toggleTheme } = useThemeStore();

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
    // Update HTML direction based on language
    document.documentElement.setAttribute('dir', lng === 'fa' ? 'rtl' : 'ltr');
    // Update font family based on language
    if (lng === 'fa') {
      document.documentElement.style.fontFamily = "'Vazirmatn', sans-serif";
    } else {
      document.documentElement.style.fontFamily = "-apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue', sans-serif";
    }
  };

  return (
    <div className="min-h-screen bg-mafia-dark dark:bg-mafia-dark light:bg-gray-50" dir={i18n.language === 'fa' ? 'rtl' : 'ltr'}>
      {/* Header */}
      <div className="bg-gradient-to-r from-mafia-primary-dark via-mafia-primary to-mafia-primary-light rounded-b-lg mb-6 py-3 sm:py-4 shadow-lg">
        <div className="container mx-auto px-4 flex items-center justify-between">
          <BackButton to="/dashboard" />
          <h1 className="text-base sm:text-xl lg:text-2xl font-bold text-white text-center flex-1 px-2">
            {t('pages.settings.title')}
          </h1>
          <div className="w-16 sm:w-20"></div>
        </div>
      </div>

      <div className="container mx-auto px-4 space-y-6 pb-6">
        {/* Language Settings */}
        <Card className="bg-mafia-darker">
          <h2 className="text-xl font-bold text-mafia-text mb-4">{t('pages.settings.language')}</h2>
          <div className="flex gap-4">
            <button
              onClick={() => changeLanguage('fa')}
              className={`flex-1 py-4 px-6 rounded-xl font-semibold text-lg transition-all ${
                i18n.language === 'fa'
                  ? 'bg-gradient-to-r from-mafia-primary-dark to-mafia-primary hover:from-mafia-primary hover:to-mafia-primary-light text-white shadow-lg border-2 border-mafia-primary/50'
                  : 'bg-mafia-card hover:bg-mafia-card-hover text-mafia-text border-2 border-mafia-border opacity-70'
              }`}
            >
              <div className="flex items-center justify-center gap-2">
                <span className="text-2xl">🇮🇷</span>
                <span>{t('pages.settings.persian')}</span>
              </div>
            </button>
            <button
              onClick={() => changeLanguage('en')}
              className={`flex-1 py-4 px-6 rounded-xl font-semibold text-lg transition-all ${
                i18n.language === 'en'
                  ? 'bg-gradient-to-r from-mafia-primary-dark to-mafia-primary hover:from-mafia-primary hover:to-mafia-primary-light text-white shadow-lg border-2 border-mafia-primary/50'
                  : 'bg-mafia-card hover:bg-mafia-card-hover text-mafia-text border-2 border-mafia-border opacity-70'
              }`}
            >
              <div className="flex items-center justify-center gap-2">
                <span className="text-2xl">🇬🇧</span>
                <span>{t('pages.settings.english')}</span>
              </div>
            </button>
          </div>
        </Card>

        {/* Theme Settings */}
        <Card className="bg-mafia-darker">
          <h2 className="text-xl font-bold text-mafia-text mb-4">{t('pages.settings.theme')}</h2>
          <div className="flex gap-4">
            <button
              onClick={() => setTheme('light')}
              className={`flex-1 py-4 px-6 rounded-xl font-semibold text-lg transition-all ${
                theme === 'light'
                  ? 'bg-gradient-to-r from-mafia-primary-dark to-mafia-primary hover:from-mafia-primary hover:to-mafia-primary-light text-white shadow-lg border-2 border-mafia-primary/50'
                  : 'bg-mafia-card hover:bg-mafia-card-hover text-mafia-text border-2 border-mafia-border opacity-70'
              }`}
            >
              <div className="flex items-center justify-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
                <span>{t('pages.settings.light')}</span>
              </div>
            </button>
            <button
              onClick={() => setTheme('dark')}
              className={`flex-1 py-4 px-6 rounded-xl font-semibold text-lg transition-all ${
                theme === 'dark'
                  ? 'bg-gradient-to-r from-mafia-primary-dark to-mafia-primary hover:from-mafia-primary hover:to-mafia-primary-light text-white shadow-lg border-2 border-mafia-primary/50'
                  : 'bg-mafia-card hover:bg-mafia-card-hover text-mafia-text border-2 border-mafia-border opacity-70'
              }`}
            >
              <div className="flex items-center justify-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                </svg>
                <span>{t('pages.settings.dark')}</span>
              </div>
            </button>
          </div>
        </Card>
      </div>
    </div>
  );
}

