import { useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { useTranslation } from 'react-i18next';
import { useGameStore } from '../store/gameStore';
import { Card } from '../components/ui/Card';
import { RoleIcon } from '../components/RoleIcon';
import { PageLayout } from '../components/layout/PageLayout';
import { ConfirmationModal } from '../components/ui/ConfirmationModal';
import { GradientButton } from '../components/ui/GradientButton';
import { getAlivePlayers, countPlayersByCategory } from '../utils/playerUtils';

export function DashboardComponent() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { players, setPlayerStatus } = useGameStore();
  const [showBackConfirmation, setShowBackConfirmation] = useState(false);

  const alivePlayers = getAlivePlayers(players);
  const { town: townCount, mafia: mafiaCount, neutral: neutralCount } = countPlayersByCategory(alivePlayers);

  const togglePlayerStatus = (playerId: string) => {
    const player = players.find((p) => p.id === playerId);
    if (player) {
      setPlayerStatus(playerId, player.status === 'alive' ? 'dead' : 'alive');
    }
  };

  const handleBackClick = () => {
    setShowBackConfirmation(true);
  };

  const handleConfirmBack = () => {
    setShowBackConfirmation(false);
    navigate({ to: '/select-roles' });
  };

  const handleCancelBack = () => {
    setShowBackConfirmation(false);
  };

  return (
    <>
      <PageLayout
        title={t('pages.dashboard.title')}
        gradient="primary"
        showBackButton
        backTo="/select-roles"
        onBackClick={handleBackClick}
        showSettingsButton
        subtitle={
          <div className="hidden sm:flex items-center justify-between text-white text-sm">
            <span>{t('pages.dashboard.alive')}</span>
            <span>{t('pages.dashboard.playerName')}</span>
            <span>{t('pages.dashboard.role')}</span>
          </div>
        }
        containerClassName="space-y-6 pb-32"
      >
        {/* Player List */}
        <Card className="bg-mafia-darker">
          <div className="space-y-2">
            {players.map((player) => {
              const isAlive = player.status === 'alive';
              return (
                <div
                  key={player.id}
                  className={`flex items-center justify-between p-4 rounded-lg border transition-all ${
                    isAlive
                      ? 'bg-mafia-success/10 border-mafia-success/30 hover:bg-mafia-success/15'
                      : 'bg-mafia-danger/10 border-mafia-danger/30 opacity-60'
                  }`}
                >
                  {/* Status Checkbox */}
                  <button
                    onClick={() => togglePlayerStatus(player.id)}
                    className={`w-6 h-6 rounded border-2 flex items-center justify-center transition-colors ${
                      isAlive
                        ? 'bg-mafia-success border-mafia-success'
                        : 'bg-mafia-danger border-mafia-danger'
                    }`}
                  >
                    {isAlive && (
                      <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    )}
                  </button>

                  {/* Player Name */}
                  <div className="flex-1 text-center px-2">
                    <p className={`font-medium text-sm sm:text-base ${isAlive ? 'text-mafia-text' : 'text-gray-400'}`}>
                      {player.name}
                    </p>
                  </div>

                  {/* Role Icon */}
                  <div className="flex items-center gap-2 flex-shrink-0">
                    {player.role ? (
                      <>
                        <RoleIcon role={player.role} size="sm" />
                        <span className={`text-sm hidden sm:inline ${isAlive ? 'text-mafia-success' : 'text-mafia-danger'}`}>
                          ←
                        </span>
                      </>
                    ) : (
                      <span className="text-gray-500 text-sm">-</span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </Card>

        {/* Statistics */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <Card className="bg-mafia-darker text-center py-4">
            <p className="text-mafia-text font-semibold">{t('pages.dashboard.townCount')} : {townCount}</p>
          </Card>
          <Card className="bg-mafia-darker text-center py-4">
            <p className="text-mafia-text font-semibold">{t('pages.dashboard.mafiaCount')} : {mafiaCount}</p>
          </Card>
          <Card className="bg-mafia-darker text-center py-4">
            <p className="text-mafia-text font-semibold">{t('pages.dashboard.neutralCount')} : {neutralCount}</p>
          </Card>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <GradientButton
            variant="purple"
            size="lg"
            icon={<span className="text-2xl">🌙</span>}
            onClick={() => navigate({ to: '/night' })}
          >
            {t('pages.dashboard.startNight')}
          </GradientButton>
          <GradientButton
            variant="purple"
            size="lg"
            icon={<span className="text-2xl">👤</span>}
            onClick={() => navigate({ to: '/players' })}
          >
            {t('pages.dashboard.managePlayers')}
          </GradientButton>
          <GradientButton
            variant="primary"
            size="lg"
            icon={
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            }
            onClick={() => navigate({ to: '/day' })}
          >
            {t('pages.dashboard.startDay')}
          </GradientButton>
          <GradientButton
            variant="primary"
            size="lg"
            icon={
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            }
            onClick={() => navigate({ to: '/logs' })}
          >
            {t('pages.dashboard.viewLogs')}
          </GradientButton>
        </div>
      </PageLayout>

      <ConfirmationModal
        isOpen={showBackConfirmation}
        title={t('pages.dashboard.backConfirmation.title')}
        message={t('pages.dashboard.backConfirmation.message')}
        onConfirm={handleConfirmBack}
        onCancel={handleCancelBack}
        variant="warning"
      />
    </>
  );
}
