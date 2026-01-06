import { useNavigate } from '@tanstack/react-router';
import { useTranslation } from 'react-i18next';
import { useGameStore } from '../store/gameStore';
import { Card } from '../components/ui/Card';
import { PlayerCard } from '../components/PlayerCard';
import { PageLayout } from '../components/layout/PageLayout';
import { GradientButton } from '../components/ui/GradientButton';
import { getAlivePlayers, getDeadPlayers } from '../utils/playerUtils';

export function GameOverComponent() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { players, winCondition, logs, resetGame } = useGameStore();
  
  const alivePlayers = getAlivePlayers(players);
  const deadPlayers = getDeadPlayers(players);

  const handleNewGame = () => {
    resetGame();
    navigate({ to: '/' });
  };

  const winConditionColors = {
    Mafia: 'text-purple-400',
    Town: 'text-mafia-primary-light',
    Neutral: 'text-mafia-accent',
    None: 'text-gray-400',
  };

  const getWinMessage = () => {
    switch (winCondition) {
      case 'Mafia':
        return t('pages.gameOver.mafiaWins');
      case 'Town':
        return t('pages.gameOver.townWins');
      case 'Neutral':
        return t('pages.gameOver.neutralWins');
      default:
        return t('pages.gameOver.none');
    }
  };

  return (
    <PageLayout
      title={t('pages.gameOver.title')}
      gradient="purple"
      showBackButton
      backTo="/dashboard"
      containerClassName="space-y-6"
    >
        <Card>
          <div className="text-center space-y-4">
            <h1 className="text-4xl font-bold">{t('pages.gameOver.gameEnded')}</h1>
            <div className={`text-3xl font-semibold ${winConditionColors[winCondition]}`}>
              {getWinMessage()}
            </div>
          </div>
        </Card>

        <Card title={t('pages.gameOver.finalStatus')}>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {players.map((player) => (
              <PlayerCard key={player.id} player={player} showRole />
            ))}
          </div>
        </Card>

        <Card title={t('pages.gameOver.summary')}>
          <div className="space-y-2">
            <p className="text-mafia-text">
              <strong>{t('pages.gameOver.totalPlayers')}:</strong> {players.length}
            </p>
            <p className="text-mafia-text">
              <strong>{t('pages.gameOver.alive')}:</strong> {alivePlayers.length}
            </p>
            <p className="text-mafia-text">
              <strong>{t('pages.gameOver.dead')}:</strong> {deadPlayers.length}
            </p>
            <p className="text-mafia-text">
              <strong>{t('pages.gameOver.totalEvents')}:</strong> {logs.length}
            </p>
          </div>
        </Card>

        <div className="flex justify-center">
          <GradientButton variant="primary" size="lg" onClick={handleNewGame}>
            {t('pages.gameOver.newGame')}
          </GradientButton>
        </div>
      </PageLayout>
  );
}
