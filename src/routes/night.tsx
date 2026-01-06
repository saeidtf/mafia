import { useState, useEffect } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { useGameStore } from '../store/gameStore';
import { useGameActions } from '../hooks/useGameActions';
import { useMusicStore } from '../store/musicStore';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { PlayerCard } from '../components/PlayerCard';
import { RoleIcon } from '../components/RoleIcon';
import { ActionHistory } from '../components/ActionHistory';
import { BackButton } from '../components/BackButton';
import { MusicPlayer } from '../components/MusicPlayer';
import { getActiveRolesForNight, requiresTarget } from '../utils/roleEngine';

const abilityTypeLabels: Record<string, string> = {
  kill: 'کشتن',
  protect: 'محافظت',
  investigate: 'بررسی',
  block: 'مسدود کردن',
  silence: 'ساکت کردن',
  recruit: 'دعوت',
  douse: 'آغشته کردن',
  watch: 'زیر نظر گرفتن',
  track: 'ردیابی',
  transport: 'جابجایی',
  alert: 'هشدار',
  bite: 'گاز گرفتن',
  clean: 'تمیز کردن',
  forge: 'جعل',
  frame: 'تهمت',
  disguise: 'مبدل شدن',
  blackmail: 'اخاذی',
  hypnotize: 'هیپنوتیزم',
  reveal: 'معرفی',
  execute: 'اعدام',
  seance: 'صحبت با مرده',
  revive: 'زنده کردن',
  remember: 'به یاد آوردن',
  vest: 'استفاده از جلیقه',
  infect: 'آلوده کردن',
  none: 'هیچکدام',
};

export function NightComponent() {
  const navigate = useNavigate();
  const {
    players,
    phase,
    currentNight,
    nightActions,
    addNightAction,
    resolveNightAction,
    setPlayerStatus,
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
    <div className="min-h-screen bg-mafia-dark" dir="rtl">
      <div className="bg-gradient-to-r from-purple-900 via-mafia-primary-dark to-indigo-900 rounded-b-lg mb-6 py-3 sm:py-4 shadow-lg">
        <div className="container mx-auto px-4 flex items-center justify-between">
          <BackButton to="/dashboard" />
          <h1 className="text-base sm:text-xl lg:text-2xl font-bold text-white text-center flex-1 px-2">شب {currentNight} - پنل کنترل</h1>
          <div className="w-16 sm:w-20"></div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 container mx-auto px-4">
        <div className="lg:col-span-2 space-y-6">
          <Card title="نقش‌های فعال (به ترتیب اولویت)">
            <div className="space-y-4">
              {activeRoles.length === 0 ? (
                <div className="text-center py-8">
                  <p className="text-mafia-muted mb-4">هیچ نقش فعالی برای این شب وجود ندارد</p>
                  <button
                    onClick={handleEndNight}
                    className="bg-gradient-to-r from-mafia-primary-dark to-mafia-primary hover:from-mafia-primary hover:to-mafia-primary-light text-white py-3 px-6 rounded-xl shadow-lg hover:shadow-xl transition-all border-2 border-mafia-primary/30 hover:border-mafia-primary-light cursor-pointer font-semibold text-base flex items-center justify-center gap-3 mx-auto"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                    <span>پایان شب ← شروع روز</span>
                  </button>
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
                              {player.role?.name} - {abilityTypeLabels[player.role?.abilities.night?.type || 'none'] || player.role?.abilities.night?.type}
                            </p>
                          </div>
                        </div>
                        {!hasAction && !isCompleted && (
                          <Button
                            size="sm"
                            onClick={() => handleStartAction(player.id)}
                          >
                            شروع عمل
                          </Button>
                        )}
                        {isCompleted && (
                          <span className="text-sm text-green-400">✓ انجام شد</span>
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
                      رد کردن
                    </Button>
                  </div>
                </div>
              )}

              {unresolvedActions.length === 0 && activeRoles.length > 0 && (
                <div className="mt-6">
                  <button
                    onClick={handleEndNight}
                    className="w-full bg-gradient-to-r from-mafia-primary-dark to-mafia-primary hover:from-mafia-primary hover:to-mafia-primary-light text-white py-5 px-6 rounded-xl shadow-lg hover:shadow-xl transition-all border-2 border-mafia-primary/30 hover:border-mafia-primary-light cursor-pointer font-semibold text-base sm:text-lg flex items-center justify-center gap-3"
                  >
                    <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                    <span>پایان شب ← شروع روز</span>
                  </button>
                </div>
              )}
            </div>
          </Card>
        </div>

        <div className="space-y-6">
          <MusicPlayer />
          <ActionHistory />
        </div>
      </div>
    </div>
  );
}
