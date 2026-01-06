import { useState, useRef, useEffect } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { useTranslation } from 'react-i18next';
import { useGameStore } from '../store/gameStore';
import { Card } from '../components/ui/Card';
import { PageLayout } from '../components/layout/PageLayout';
import { GradientButton } from '../components/ui/GradientButton';
import { RoleDescriptionModal } from '../components/RoleDescriptionModal';
import { Role } from '../types/role';

const LONG_PRESS_DURATION = 500; // milliseconds

export function RevealRolesComponent() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { players, revealedRoles, revealRole } = useGameStore();
  const [selectedPlayerForReveal, setSelectedPlayerForReveal] = useState<string | null>(null);
  const longPressTimerRef = useRef<number | null>(null);
  const touchStartTimeRef = useRef<number | null>(null);
  const [isMobile, setIsMobile] = useState(false);

  // Detect if device is mobile/touch device
  useEffect(() => {
    const checkMobile = () => {
      const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
      const isSmallScreen = window.matchMedia('(max-width: 768px)').matches;
      setIsMobile(isTouchDevice && isSmallScreen);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const handlePlayerClick = (playerId: string) => {
    const player = players.find((p) => p.id === playerId);
    
    if (!player) {
      console.error('Player not found:', playerId);
      return;
    }
    
    if (!player.role) {
      console.log('Player has no role:', player.name);
      return;
    }
    
    if (revealedRoles.includes(playerId)) {
      console.log('Role already revealed for:', player.name);
      return;
    }
    
    // First set the selected player to show modal immediately
    setSelectedPlayerForReveal(playerId);
    // Then mark as revealed
    revealRole(playerId);
  };

  const handleTouchStart = (playerId: string, e: React.TouchEvent) => {
    if (!isMobile) return;
    
    e.preventDefault();
    touchStartTimeRef.current = Date.now();
    
    longPressTimerRef.current = window.setTimeout(() => {
      handlePlayerClick(playerId);
      // Add haptic feedback if available
      if (navigator.vibrate) {
        navigator.vibrate(50);
      }
    }, LONG_PRESS_DURATION);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (!isMobile) return;
    
    e.preventDefault();
    
    if (longPressTimerRef.current) {
      clearTimeout(longPressTimerRef.current);
      longPressTimerRef.current = null;
    }
    
    touchStartTimeRef.current = null;
  };

  const handleTouchMove = () => {
    if (!isMobile) return;
    
    // Cancel long press if user moves finger
    if (longPressTimerRef.current) {
      clearTimeout(longPressTimerRef.current);
      longPressTimerRef.current = null;
    }
  };

  const handleCloseModal = () => {
    setSelectedPlayerForReveal(null);
  };

  const selectedPlayer = selectedPlayerForReveal
    ? players.find((p) => p.id === selectedPlayerForReveal)
    : null;

  const allRevealed = players.every((p) => !p.role || revealedRoles.includes(p.id));

  return (
    <>
      <PageLayout
        title={t('pages.revealRoles.title')}
        gradient="primary"
        showBackButton
        backTo="/select-roles"
        containerClassName="space-y-6 pb-6"
      >
        <Card className="bg-mafia-darker">
          <div className="space-y-4">
            <div className="text-center mb-6">
              <p className="text-mafia-text text-lg mb-2">
                {isMobile ? t('pages.revealRoles.longPressToReveal') : t('pages.revealRoles.clickToReveal')}
              </p>
              <p className="text-mafia-muted text-sm">
                {t('pages.revealRoles.oneTimeReveal')}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {players.length === 0 ? (
                <div className="col-span-full text-center py-8">
                  <p className="text-mafia-muted">{t('pages.revealRoles.noPlayers')}</p>
                </div>
              ) : (
                players.map((player) => {
                  const isRevealed = revealedRoles.includes(player.id);
                  const hasRole = !!player.role;
                  const canReveal = hasRole && !isRevealed;

                  return (
                    <button
                      key={player.id}
                      onClick={(e) => {
                        if (!isMobile) {
                          e.preventDefault();
                          e.stopPropagation();
                          handlePlayerClick(player.id);
                        }
                      }}
                      onTouchStart={(e) => handleTouchStart(player.id, e)}
                      onTouchEnd={handleTouchEnd}
                      onTouchMove={handleTouchMove}
                      disabled={!canReveal}
                      className={`p-6 rounded-xl border-2 transition-all text-right select-none ${
                        canReveal
                          ? isMobile
                            ? 'bg-gradient-to-br from-mafia-card to-mafia-darker border-mafia-primary active:border-mafia-primary-light active:shadow-lg active:scale-95'
                            : 'bg-gradient-to-br from-mafia-card to-mafia-darker border-mafia-primary hover:border-mafia-primary-light hover:shadow-lg cursor-pointer transform hover:scale-105 active:scale-95'
                          : isRevealed
                          ? 'bg-mafia-success/10 border-mafia-success/30 opacity-60 cursor-not-allowed'
                          : 'bg-mafia-darker border-mafia-border opacity-40 cursor-not-allowed'
                      }`}
                    >
                      <div className="space-y-2">
                        <h3 className="text-xl font-bold text-white">{player.name}</h3>
                        {isRevealed && (
                          <div className="flex items-center justify-center gap-2 text-mafia-success">
                            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                            </svg>
                            <span className="text-sm font-semibold">{t('pages.revealRoles.revealed')}</span>
                          </div>
                        )}
                        {!hasRole && (
                          <p className="text-mafia-muted text-sm">{t('pages.revealRoles.noRole')}</p>
                        )}
                        {canReveal && (
                          <div className="flex items-center justify-center gap-2 text-mafia-primary">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                            </svg>
                            <span className="text-sm font-medium">
                              {isMobile ? t('pages.revealRoles.longPressToRevealAction') : t('pages.revealRoles.clickToRevealAction')}
                            </span>
                          </div>
                        )}
                      </div>
                    </button>
                  );
                })
              )}
            </div>

            {allRevealed && players.length > 0 && (
              <div className="mt-8 text-center">
                <div className="bg-mafia-success/20 border-2 border-mafia-success rounded-xl p-6 mb-4">
                  <div className="flex items-center justify-center gap-3 mb-3">
                    <svg className="w-8 h-8 text-mafia-success" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <h3 className="text-xl font-bold text-mafia-success">
                      {t('pages.revealRoles.allRolesRevealed')}
                    </h3>
                  </div>
                  <p className="text-mafia-text mb-4">
                    {t('pages.revealRoles.goToDashboardPrompt')}
                  </p>
                  <GradientButton
                    variant="primary"
                    size="lg"
                    onClick={() => navigate({ to: '/dashboard' })}
                  >
                    {t('pages.revealRoles.goToDashboardButton')}
                  </GradientButton>
                </div>
              </div>
            )}
          </div>
        </Card>
      </PageLayout>

      {/* Role Reveal Modal */}
      {selectedPlayerForReveal && selectedPlayer?.role && (
        <RoleDescriptionModal
          role={selectedPlayer.role as Role}
          onClose={handleCloseModal}
        />
      )}
    </>
  );
}

