import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { RouterProvider } from '@tanstack/react-router';
import { router } from './lib/router';
import './index.css';
import './lib/i18n'; // Initialize i18n
import { useThemeStore } from './store/themeStore';

// Initialize theme on app start
const themeStore = useThemeStore.getState();
const html = document.documentElement;
html.classList.remove('light', 'dark');
html.classList.add(themeStore.theme);
// Ensure theme is applied immediately
if (themeStore.theme === 'light') {
  html.style.colorScheme = 'light';
} else {
  html.style.colorScheme = 'dark';
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);

