import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useGameStore } from '../store/gameStore';
import { useGameActions } from '../hooks/useGameActions';
import { useMusicStore } from '../store/musicStore';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { PlayerCard } from '../components/PlayerCard';
import { RoleIcon } from '../components/RoleIcon';
import { ActionHistory } from '../components/ActionHistory';
import { PageLayout } from '../components/layout/PageLayout';
import { GradientButton } from '../components/ui/GradientButton';
import { MusicPlayer } from '../components/MusicPlayer';
import { getActiveRolesForNight, requiresTarget } from '../utils/roleEngine';

export function NightComponent() {
  const { t } = useTranslation();
  const {
    players,
    currentNight,
    nightActions,
    addNightAction,
    resolveNightAction,
  } = useGameStore();
  const { startDay } = useGameActions();
  const { setIsPlaying } = useMusicStore();
  const [selectedAction, setSelectedAction] = useState<string | null>(null);
  const [selectedTarget, setSelectedTarget] = useState<string | null>(null);

  const activeRoles = getActiveRolesForNight(players);
  const unresolvedActions = nightActions.filter((a) => !a.resolved);
  const currentAction = unresolvedActions.find((a) => 
    selectedAction === a.playerId || !selectedAction
  ) || unresolvedActions[0];
  const currentActor = currentAction
    ? players.find((p) => p.id === currentAction.playerId)
    : null;

  // Auto-resolve actions that don't need targets
  useEffect(() => {
    nightActions.forEach((action) => {
      if (!action.resolved) {
        const actor = players.find((p) => p.id === action.playerId);
        if (actor && actor.role) {
          const needsTarget = requiresTarget(actor.role, 'night');
          if (!needsTarget && !action.targetId) {
            resolveNightAction(action.id);
          }
        }
      }
    });
  }, [nightActions, players, resolveNightAction]);

  const handleStartAction = (playerId: string) => {
    const player = players.find((p) => p.id === playerId);
    if (!player || !player.role) return;

    const needsTarget = requiresTarget(player.role, 'night');
    addNightAction({
      playerId,
      roleId: player.role.id,
      actionType: player.role.abilities.night?.type || 'none',
      resolved: false,
    });
    
    if (needsTarget) {
      setSelectedAction(playerId);
    }
  };

  const handleSelectTarget = (targetId: string) => {
    if (!currentAction) return;
    resolveNightAction(currentAction.id, targetId);
    setSelectedTarget(null);
    setSelectedAction(null);
  };

  const handleSkip = () => {
    if (currentAction) {
      resolveNightAction(currentAction.id);
      setSelectedAction(null);
    }
  };

  const handleEndNight = () => {
    // Stop music when night ends
    setIsPlaying(false);
    startDay();
  };

  // Stop music when component unmounts
  useEffect(() => {
    return () => {
      setIsPlaying(false);
    };
  }, [setIsPlaying]);

  const alivePlayers = players.filter((p) => p.status === 'alive');

  return (
    <PageLayout
      title={`${t('pages.night.nightNumber')} ${currentNight} - ${t('pages.night.title')}`}
      gradient="purple"
      showBackButton
      backTo="/dashboard"
      containerClassName="grid grid-cols-1 lg:grid-cols-3 gap-6"
    >
        <div className="lg:col-span-2 space-y-6">
          <Card title={t('pages.night.activeRoles')}>
            <div className="space-y-4">
              {activeRoles.length === 0 ? (
                <div className="text-center py-8">
                  <p className="text-mafia-muted mb-4">{t('pages.night.noActiveRoles')}</p>
                  <GradientButton
                    variant="primary"
                    size="md"
                    icon={
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                      </svg>
                    }
                    onClick={handleEndNight}
                    className="mx-auto"
                  >
                    {t('pages.night.endNight')}
                  </GradientButton>
                </div>
              ) : (
                <div className="space-y-2">
                  {activeRoles.map((player) => {
                  const hasAction = nightActions.some(
                    (a) => a.playerId === player.id && !a.resolved
                  );
                  const isCompleted = nightActions.some(
                    (a) => a.playerId === player.id && a.resolved
                  );
                  return (
                    <div
                      key={player.id}
                      className={`p-4 rounded border transition-all ${
                        hasAction
                          ? 'border-mafia-primary bg-mafia-primary/20 shadow-md'
                          : isCompleted
                          ? 'border-mafia-success bg-mafia-success/20 opacity-60'
                          : 'border-mafia-border bg-mafia-card hover:bg-mafia-card-hover'
                      }`}
                    >
                      <div className="flex items-center justify-between flex-wrap gap-2">
                        <div className="flex items-center gap-2 sm:gap-3 flex-1 min-w-0">
                          {player.role && <RoleIcon role={player.role} size="sm" />}
                          <div className="min-w-0 flex-1">
                            <p className="font-semibold text-sm sm:text-base truncate">{player.name}</p>
                            <p className="text-xs sm:text-sm text-mafia-muted truncate">
                              {player.role?.name} - {t(`abilities.${player.role?.abilities.night?.type || 'none'}`, { defaultValue: player.role?.abilities.night?.type || 'none' })}
                            </p>
                          </div>
                        </div>
                        {!hasAction && !isCompleted && (
                          <Button
                            size="sm"
                            onClick={() => handleStartAction(player.id)}
                          >
                            {t('pages.night.startAction')}
                          </Button>
                        )}
                        {isCompleted && (
                          <span className="text-sm text-green-400">✓ {t('common.done')}</span>
                        )}
                      </div>
                    </div>
                  );
                })}
                </div>
              )}

              {currentAction && currentActor && (
                <div className="mt-6 p-4 bg-mafia-primary/20 border border-mafia-primary rounded shadow-lg">
                  <h3 className="font-semibold mb-3">
                    {currentActor.name} ({currentActor.role?.name}) - انتخاب هدف
                  </h3>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {alivePlayers
                      .filter((p) => p.id !== currentActor.id)
                      .map((player) => (
                        <PlayerCard
                          key={player.id}
                          player={player}
                          selected={selectedTarget === player.id}
                          onSelect={() => {
                            setSelectedTarget(player.id);
                            handleSelectTarget(player.id);
                          }}
                        />
                      ))}
                  </div>
                  <div className="flex gap-2 mt-4">
                    <Button variant="secondary" onClick={handleSkip}>
                      {t('pages.night.skipAction')}
                    </Button>
                  </div>
                </div>
              )}

              {unresolvedActions.length === 0 && activeRoles.length > 0 && (
                <div className="mt-6">
                  <GradientButton
                    variant="primary"
                    size="lg"
                    icon={
                      <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                      </svg>
                    }
                    onClick={handleEndNight}
                    className="w-full"
                  >
                    {t('pages.night.endNight')}
                  </GradientButton>
                </div>
              )}
            </div>
          </Card>
        </div>

        <div className="space-y-6">
          <MusicPlayer />
          <ActionHistory />
        </div>
      </PageLayout>
  );
}
