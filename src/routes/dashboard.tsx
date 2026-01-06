import { useState, useEffect } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { useTranslation } from 'react-i18next';
import { useGameStore } from '../store/gameStore';
import { Card } from '../components/ui/Card';
import { RoleIcon } from '../components/RoleIcon';

export function DashboardComponent() {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const { players, setPlayerStatus } = useGameStore();
  const [showBackConfirmation, setShowBackConfirmation] = useState(false);

  // Close modal on Escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && showBackConfirmation) {
        setShowBackConfirmation(false);
      }
    };
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [showBackConfirmation]);

  const alivePlayers = players.filter((p) => p.status === 'alive');
  const deadPlayers = players.filter((p) => p.status === 'dead');
  
  const townCount = alivePlayers.filter((p) => p.role?.category === 'Town').length;
  const mafiaCount = alivePlayers.filter((p) => p.role?.category === 'Mafia').length;
  const neutralCount = alivePlayers.filter((p) => p.role?.category === 'Neutral').length;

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
    <div className="min-h-screen bg-mafia-dark dark:bg-mafia-dark light:bg-gray-50" dir={i18n.language === 'fa' ? 'rtl' : 'ltr'}>
      {/* Header */}
      <div className="bg-gradient-to-r from-mafia-primary-dark via-mafia-primary to-mafia-primary-light rounded-b-lg mb-6 py-3 sm:py-4 shadow-lg">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-3">
            <button
              onClick={handleBackClick}
              className={`flex items-center gap-2 px-4 py-2 bg-mafia-card hover:bg-mafia-card-hover border border-mafia-border rounded-lg text-mafia-text transition-all hover:border-mafia-primary shadow-sm text-sm sm:text-base`}
              dir={i18n.language === 'fa' ? 'rtl' : 'ltr'}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              <span>{t('common.back')}</span>
            </button>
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
          </div>
          <div className="hidden sm:flex items-center justify-between text-white text-sm">
            <span>{t('pages.dashboard.alive')}</span>
            <span>{t('pages.dashboard.playerName')}</span>
            <span>{t('pages.dashboard.role')}</span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 space-y-6 pb-32">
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
          <button
            onClick={() => navigate({ to: '/night' })}
            className="bg-gradient-to-r from-purple-700 to-indigo-700 hover:from-purple-600 hover:to-indigo-600 text-white py-5 px-6 rounded-xl shadow-lg hover:shadow-xl transition-all border-2 border-purple-500/30 hover:border-purple-400 cursor-pointer font-semibold text-lg"
          >
            <div className="flex items-center justify-center gap-3">
              <span className="text-2xl">🌙</span>
              <span>{t('pages.dashboard.startNight')}</span>
            </div>
          </button>
          <button
            onClick={() => navigate({ to: '/players' })}
            className="bg-gradient-to-r from-purple-700 to-indigo-700 hover:from-purple-600 hover:to-indigo-600 text-white py-5 px-6 rounded-xl shadow-lg hover:shadow-xl transition-all border-2 border-purple-500/30 hover:border-purple-400 cursor-pointer font-semibold text-lg"
          >
            <div className="flex items-center justify-center gap-3">
              <span className="text-2xl">👤</span>
              <span>{t('pages.dashboard.managePlayers')}</span>
            </div>
          </button>
          <button
            onClick={() => navigate({ to: '/day' })}
            className="bg-gradient-to-r from-mafia-primary-dark to-mafia-primary hover:from-mafia-primary hover:to-mafia-primary-light text-white py-5 px-6 rounded-xl shadow-lg hover:shadow-xl transition-all border-2 border-mafia-primary/30 hover:border-mafia-primary-light cursor-pointer font-semibold text-lg"
          >
            <div className="flex items-center justify-center gap-3">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>{t('pages.dashboard.startDay')}</span>
            </div>
          </button>
          <button
            onClick={() => navigate({ to: '/logs' })}
            className="bg-gradient-to-r from-mafia-primary-dark to-mafia-primary hover:from-mafia-primary hover:to-mafia-primary-light text-white py-5 px-6 rounded-xl shadow-lg hover:shadow-xl transition-all border-2 border-mafia-primary/30 hover:border-mafia-primary-light cursor-pointer font-semibold text-lg"
          >
            <div className="flex items-center justify-center gap-3">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>{t('pages.dashboard.viewLogs')}</span>
            </div>
          </button>
        </div>
      </div>

      {/* Back Confirmation Modal */}
      {showBackConfirmation && (
        <div 
          className="fixed inset-0 bg-black/80 flex items-center justify-center z-[100] p-4" 
          onClick={handleCancelBack}
          dir={i18n.language === 'fa' ? 'rtl' : 'ltr'}
        >
          <div 
            className="bg-gradient-to-br from-mafia-card via-mafia-darker to-mafia-card rounded-lg max-w-md w-full p-6 border-2 border-mafia-warning shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-full bg-mafia-warning/20 flex items-center justify-center flex-shrink-0">
                <svg className="w-6 h-6 text-mafia-warning" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-mafia-text">
                {t('pages.dashboard.backConfirmation.title')}
              </h3>
            </div>
            
            <p className="text-mafia-text mb-6">
              {t('pages.dashboard.backConfirmation.message')}
            </p>

            <div className="flex gap-3">
              <button
                onClick={handleCancelBack}
                style={{
                  color: 'inherit'
                }}
                className="flex-1 py-3 px-4 rounded-lg font-semibold transition-all border-2 shadow-sm
                  bg-white hover:bg-gray-100 text-gray-900 border-gray-300 hover:border-gray-400
                  dark:bg-mafia-card dark:hover:bg-mafia-card-hover dark:text-mafia-text dark:border-mafia-border dark:hover:border-mafia-border-light"
              >
                <span className="text-gray-900 dark:text-mafia-text">{t('common.cancel')}</span>
              </button>
              <button
                onClick={handleConfirmBack}
                className="flex-1 py-3 px-4 rounded-lg font-semibold transition-all border-2 shadow-md !text-white
                  bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 border-orange-500/50 hover:border-orange-600
                  dark:from-mafia-warning dark:to-mafia-accent-dark dark:hover:from-mafia-accent-dark dark:hover:to-mafia-warning dark:border-mafia-warning/50 dark:hover:border-mafia-warning"
              >
                {t('common.confirm')}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

