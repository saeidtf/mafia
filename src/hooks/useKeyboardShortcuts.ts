import { useEffect } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { useGameStore } from '../store/gameStore';
import { useGameActions } from './useGameActions';
import { useMusicStore } from '../store/musicStore';
import { useUIStore } from '../store/uiStore';

export function useKeyboardShortcuts() {
  const navigate = useNavigate();
  const {
    phase,
    nightActions,
    resolveNightAction,
    votes,
    clearVotes,
    players,
  } = useGameStore();
  const { startDay, startNight, executePlayer, checkWin } = useGameActions();
  const { setIsPlaying, isPlaying, musicUrl } = useMusicStore();
  const { toggleKeyboardShortcuts } = useUIStore();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't trigger shortcuts when typing in inputs or selects
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement ||
        e.target instanceof HTMLSelectElement ||
        (e.target instanceof HTMLElement && e.target.isContentEditable)
      ) {
        return;
      }

      // ? - Toggle keyboard shortcuts help
      if (e.key === '?' && !e.ctrlKey && !e.metaKey && !e.shiftKey) {
        toggleKeyboardShortcuts();
        return;
      }

      // N - Next action/night
      if ((e.key === 'n' || e.key === 'N') && !e.ctrlKey && !e.metaKey) {
        if (phase === 'Night') {
          const unresolvedAction = nightActions.find((a) => !a.resolved);
          if (unresolvedAction) {
            resolveNightAction(unresolvedAction.id);
          } else {
            startDay();
          }
        } else if (phase === 'Day') {
          startNight();
        }
      }

      // D - Next day (from night)
      if ((e.key === 'd' || e.key === 'D') && !e.ctrlKey && !e.metaKey) {
        if (phase === 'Night') {
          startDay();
        }
      }

      // S - Skip current action
      if ((e.key === 's' || e.key === 'S') && !e.ctrlKey && !e.metaKey) {
        if (phase === 'Night') {
          const unresolvedAction = nightActions.find((a) => !a.resolved);
          if (unresolvedAction) {
            resolveNightAction(unresolvedAction.id);
          }
        }
      }

      // Space - Play/Pause music (only on night page)
      if (e.key === ' ' && phase === 'Night' && musicUrl) {
        e.preventDefault();
        setIsPlaying(!isPlaying);
      }

      // C - Clear votes (only on day page)
      if ((e.key === 'c' || e.key === 'C') && phase === 'Day' && votes.length > 0 && !e.ctrlKey && !e.metaKey) {
        e.preventDefault();
        clearVotes();
      }

      // E - Execute player (only on day page when there's an executed player)
      if ((e.key === 'e' || e.key === 'E') && phase === 'Day') {
        const { processDayPhase } = require('../utils/gameFlow');
        const { executedPlayer } = processDayPhase(players, votes);
        if (executedPlayer) {
          executePlayer(executedPlayer.id);
        }
      }

      // Backspace or B - Go back
      if ((e.key === 'Backspace' || e.key === 'b' || e.key === 'B') && !e.ctrlKey && !e.metaKey) {
        if (window.history.length > 1) {
          navigate({ to: -1 as any });
        }
      }

      // Esc - Close modals or cancel
      if (e.key === 'Escape') {
        // This will be handled by individual components
      }

      // Ctrl+S or Cmd+S - Save (prevent default browser save)
      if ((e.ctrlKey || e.metaKey) && e.key === 's') {
        e.preventDefault();
        // State is auto-saved via Zustand persist
        // Could show a toast notification here
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    phase,
    nightActions,
    votes,
    players,
    navigate,
    resolveNightAction,
    startDay,
    startNight,
    executePlayer,
    checkWin,
    clearVotes,
    setIsPlaying,
    isPlaying,
    musicUrl,
    toggleKeyboardShortcuts,
  ]);
}

