import { useGameStore } from '../store/gameStore';
import { getActiveRolesForNight } from '../utils/roleEngine';
import { checkWinConditions } from '../utils/winConditions';
import { processNightPhase, processDayPhase } from '../utils/gameFlow';
import { useNavigate } from '@tanstack/react-router';

export function useGameActions() {
  const navigate = useNavigate();
  const {
    players,
    phase,
    nightActions,
    votes,
    setPhase,
    setPlayerStatus,
    resolveNightAction,
    addLog,
    setWinCondition,
    nextNight,
    nextDay,
  } = useGameStore();

  const startNight = () => {
    nextNight();
    navigate({ to: '/night' });
  };

  const startDay = () => {
    // Process night actions
    if (nightActions.length > 0) {
      const { updatedPlayers, results } = processNightPhase(players, nightActions);
      updatedPlayers.forEach((player) => {
        setPlayerStatus(player.id, player.status);
      });
      results.forEach(({ result }) => {
        addLog({ phase: 'Night', message: result });
      });
    }

    nextDay();
    navigate({ to: '/day' });
  };

  const executePlayer = (playerId: string) => {
    setPlayerStatus(playerId, 'dead');
    const player = players.find((p) => p.id === playerId);
    addLog({
      phase: 'Day',
      message: player ? `بازیکن ${player.name} اعدام شد` : `بازیکن اعدام شد`,
      playerId,
    });

    // Check win conditions
    const updatedPlayers = players.map((p) =>
      p.id === playerId ? { ...p, status: 'dead' as const } : p
    );
    const winCondition = checkWinConditions(updatedPlayers);
    if (winCondition !== 'None') {
      setWinCondition(winCondition);
      setPhase('GameOver');
      navigate({ to: '/game-over' });
    }
  };

  const getActiveRoles = () => {
    return getActiveRolesForNight(players);
  };

  const checkWin = () => {
    const winCondition = checkWinConditions(players);
    if (winCondition !== 'None') {
      setWinCondition(winCondition);
      setPhase('GameOver');
      navigate({ to: '/game-over' });
      return winCondition;
    }
    return null;
  };

  return {
    startNight,
    startDay,
    executePlayer,
    getActiveRoles,
    checkWin,
  };
}

