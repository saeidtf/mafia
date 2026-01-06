import { useEffect } from 'react';
import { Outlet } from '@tanstack/react-router';
import { QueryClientProvider } from '@tanstack/react-query';
import { queryClient } from '../lib/queryClient';
import { useKeyboardShortcuts } from '../hooks/useKeyboardShortcuts';
import { KeyboardShortcuts } from '../components/KeyboardShortcuts';
import { useThemeStore } from '../store/themeStore';
import { useTranslation } from 'react-i18next';

export function RootComponent() {
  useKeyboardShortcuts();
  const { theme } = useThemeStore();
  const { i18n } = useTranslation();

  // Apply theme class
  useEffect(() => {
    const html = document.documentElement;
    html.classList.remove('light', 'dark');
    html.classList.add(theme);
    // Force reflow to ensure styles apply
    void html.offsetHeight;
  }, [theme]);

  // Apply direction and font based on language
  useEffect(() => {
    const dir = i18n.language === 'fa' ? 'rtl' : 'ltr';
    document.documentElement.setAttribute('dir', dir);
    
    if (i18n.language === 'fa') {
      document.documentElement.style.fontFamily = "'Vazirmatn', sans-serif";
    } else {
      document.documentElement.style.fontFamily = "-apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue', sans-serif";
    }
  }, [i18n.language]);

  return (
    <QueryClientProvider client={queryClient}>
      <div className={`min-h-screen bg-mafia-dark dark:bg-mafia-dark light:bg-gray-50 text-mafia-text dark:text-mafia-text light:text-gray-900`}>
        <Outlet />
        <KeyboardShortcuts />
      </div>
    </QueryClientProvider>
  );
}

