import { Outlet } from '@tanstack/react-router';
import { QueryClientProvider } from '@tanstack/react-query';
import { queryClient } from '../lib/queryClient';
import { useKeyboardShortcuts } from '../hooks/useKeyboardShortcuts';
import { KeyboardShortcuts } from '../components/KeyboardShortcuts';
import { Link } from '@tanstack/react-router';

export function RootComponent() {
  useKeyboardShortcuts();

  return (
    <QueryClientProvider client={queryClient}>
      <div className="min-h-screen bg-mafia-dark text-mafia-text">
        <Outlet />
        <KeyboardShortcuts />
      </div>
    </QueryClientProvider>
  );
}

